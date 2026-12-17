import * as THREE from "three";
import { BLOCKS } from "./blocks.js";

const CHUNK_SIZE = 8;

export class World {
  constructor(scene, chunkSize, renderDistance) {
    this.scene = scene;
    this.chunkSize = chunkSize;
    this.renderDistance = renderDistance;
    this.chunks = new Map(); // key: "x,z"
    this.modifiedBlocks = {}; // key: "x,y,z" -> block id
    this.blockMeshes = []; // all InstancedMesh objects for raycaster

    // Simple noise for terrain
    this.seed = Math.random() * 1000;
  }

  hash(x, y, z) {
    return `${x},${y},${z}`;
  }

  chunkKey(cx, cz) {
    return `${cx},${cz}`;
  }

  noise(x, z) {
    // Simple pseudo-noise combining sine waves
    return (
      Math.sin(x * 0.1 + this.seed) * 2 +
      Math.sin(z * 0.1 + this.seed * 0.7) * 2 +
      Math.sin(x * 0.05 + z * 0.05) * 3
    );
  }

  getBlockAt(x, y, z) {
    const key = this.hash(Math.floor(x), Math.floor(y), Math.floor(z));
    if (this.modifiedBlocks[key] !== undefined) return this.modifiedBlocks[key];

    // Procedural generation
    const groundY = Math.floor(this.noise(x, z) + 2);
    if (y === groundY) return BLOCKS.GRASS.id;
    if (y < groundY && y > groundY - 3) return BLOCKS.DIRT.id;
    if (y < groundY - 3 && y > 0) return BLOCKS.STONE.id;
    return 0; // air
  }

  setBlock(x, y, z, id) {
    const key = this.hash(Math.floor(x), Math.floor(y), Math.floor(z));
    if (id === 0) {
      delete this.modifiedBlocks[key];
    } else {
      this.modifiedBlocks[key] = id;
    }
  }

  setModifiedBlocks(blocks) {
    this.modifiedBlocks = blocks;
    this.rebuildAll();
  }

  getAllBlockMeshes() {
    return this.blockMeshes;
  }

  placeBlock(pos, id) {
    const x = Math.floor(pos.x + 0.5);
    const y = Math.floor(pos.y + 0.5);
    const z = Math.floor(pos.z + 0.5);
    this.setBlock(x, y, z, id);
    this.rebuildChunkForPos(x, z);
  }

  removeBlock(x, y, z) {
    this.setBlock(x, y, z, 0);
    this.rebuildChunkForPos(x, z);
  }

  rebuildChunkForPos(x, z) {
    const cx = Math.floor(x / this.chunkSize);
    const cz = Math.floor(z / this.chunkSize);
    this.buildChunk(cx, cz, true);
  }

  rebuildAll() {
    this.clearChunks();
    const centerX = Math.floor(0 / this.chunkSize);
    const centerZ = Math.floor(0 / this.chunkSize);
    for (let cx = centerX - this.renderDistance; cx <= centerX + this.renderDistance; cx++) {
      for (let cz = centerZ - this.renderDistance; cz <= centerZ + this.renderDistance; cz++) {
        this.buildChunk(cx, cz, true);
      }
    }
  }

  update(playerPos) {
    const cx = Math.floor(playerPos.x / this.chunkSize);
    const cz = Math.floor(playerPos.z / this.chunkSize);

    // Load chunks around player
    for (let x = cx - this.renderDistance; x <= cx + this.renderDistance; x++) {
      for (let z = cz - this.renderDistance; z <= cz + this.renderDistance; z++) {
        const key = this.chunkKey(x, z);
        if (!this.chunks.has(key)) {
          this.buildChunk(x, z);
        }
      }
    }

    // Unload far chunks (optional - keep simple for now)
  }

  clearChunks() {
    this.blockMeshes.forEach(m => this.scene.remove(m));
    this.blockMeshes = [];
    this.chunks.clear();
  }

  buildChunk(cx, cz, forceRebuild = false) {
    const key = this.chunkKey(cx, cz);
    if (!forceRebuild && this.chunks.has(key)) return;

    // Remove old meshes for this chunk if rebuilding
    if (forceRebuild) {
      const oldMeshes = this.blockMeshes.filter(m => m.userData.chunkKey === key);
      oldMeshes.forEach(m => {
        this.scene.remove(m);
        const idx = this.blockMeshes.indexOf(m);
        if (idx !== -1) this.blockMeshes.splice(idx, 1);
      });
    }

    const startX = cx * this.chunkSize;
    const startZ = cz * this.chunkSize;

    const blocksByType = {};
    for (let x = 0; x < this.chunkSize; x++) {
      for (let z = 0; z < this.chunkSize; z++) {
        const wx = startX + x;
        const wz = startZ + z;
        const groundY = Math.floor(this.noise(wx, wz) + 2);

        for (let y = 0; y <= groundY + 2; y++) {
          const id = this.getBlockAt(wx, y, wz);
          if (id !== 0) {
            if (!blocksByType[id]) blocksByType[id] = [];
            blocksByType[id].push({ x: wx, y, z: wz });
          }
        }
      }
    }

    for (const [id, instances] of Object.entries(blocksByType)) {
      const blockData = Object.values(BLOCKS).find(b => b.id == id);
      if (!blockData) continue;

      const geometry = new THREE.BoxGeometry(1, 1, 1);
      const material = new THREE.MeshLambertMaterial({ color: blockData.color });
      const mesh = new THREE.InstancedMesh(geometry, material, instances.length);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.userData.chunkKey = key;

      const dummy = new THREE.Object3D();
      instances.forEach((pos, i) => {
        dummy.position.set(pos.x, pos.y, pos.z);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });

      mesh.instanceMatrix.needsUpdate = true;
      this.scene.add(mesh);
      this.blockMeshes.push(mesh);
    }

    this.chunks.set(key, true);
  }
}
