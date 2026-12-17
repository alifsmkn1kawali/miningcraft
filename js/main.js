import * as THREE from "three";
import { PointerLockControls } from "three/addons/controls/PointerLockControls.js";
import { BLOCKS, HOTBAR_ORDER } from "./blocks.js";
import { Player } from "./player.js";
import { World } from "./world.js";
import { Input } from "./input.js";
import { Inventory } from "./inventory.js";
import { SaveSystem } from "./save.js";

let scene, camera, renderer, controls, raycaster;
let player, world, input, inventory, saveSystem;
let highlightMesh = null;
let lastTime = 0;
let isGameRunning = false;

const CHUNK_SIZE = 8;
const RENDER_DISTANCE = 4;

function isPointerLocked() {
  return document.pointerLockElement === document.body;
}

function init() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x87CEEB);
  scene.fog = new THREE.Fog(0x87CEEB, 10, RENDER_DISTANCE * CHUNK_SIZE * 1.5);

  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  document.body.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
  dirLight.position.set(50, 100, 50);
  scene.add(dirLight);

  controls = new PointerLockControls(camera, document.body);

  const btnStart = document.getElementById("btn-start");
  const startScreen = document.getElementById("start-screen");

  btnStart.addEventListener("click", () => {
    document.body.requestPointerLock().catch((err) => {
      console.warn("Pointer lock gagal:", err);
      alert("Browser tidak mengizinkan kunci mouse. Coba gunakan Chrome/Edge dan klik tombol Mulai lagi.");
    });
  });

  document.addEventListener("pointerlockchange", () => {
    if (isPointerLocked()) {
      startScreen.style.display = "none";
      document.getElementById("hotbar").classList.remove("hidden");
      isGameRunning = true;
      lastTime = performance.now();
      animate(0);
    } else {
      startScreen.style.display = "flex";
      document.getElementById("hotbar").classList.add("hidden");
      document.getElementById("inventory").classList.add("hidden");
      isGameRunning = false;
    }
  });

  document.addEventListener("pointerlockerror", () => {
    alert("Gagal mengunci mouse. Coba klik tombol Mulai sekali lagi.");
  });

  raycaster = new THREE.Raycaster();

  const highlightGeo = new THREE.BoxGeometry(1, 1, 1);
  const highlightMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    wireframe: true,
    transparent: true,
    opacity: 0.5,
  });
  highlightMesh = new THREE.Mesh(highlightGeo, highlightMat);
  highlightMesh.visible = false;
  scene.add(highlightMesh);

  player = new Player(camera);
  world = new World(scene, CHUNK_SIZE, RENDER_DISTANCE);
  input = new Input();
  inventory = new Inventory();
  saveSystem = new SaveSystem();
  saveSystem.bind(player, world, inventory);

  const saved = saveSystem.load();
  if (saved) {
    player.position.set(saved.position.x, saved.position.y, saved.position.z);
    camera.position.copy(player.position);
    inventory.hotbar = saved.hotbar || inventory.hotbar;
    inventory.inventory = saved.inventory || inventory.inventory;
    inventory.selectedSlot = saved.selectedSlot || 0;
    inventory.itemCounts = saved.itemCounts || {};
    world.setModifiedBlocks(saved.modifiedBlocks || {});
  }
  inventory.updateUI();

  window.addEventListener("resize", onWindowResize);
  window.addEventListener("beforeunload", () => saveSystem.save());

  document.addEventListener("keydown", (e) => {
    if (e.code === "KeyE" && isGameRunning) {
      const inv = document.getElementById("inventory");
      inv.classList.toggle("hidden");
      if (!inv.classList.contains("hidden")) {
        document.exitPointerLock();
      }
    }
    if (e.code === "Escape" && isGameRunning) {
      document.exitPointerLock();
    }
  });

  const invClose = document.getElementById("inv-close");
  invClose.addEventListener("click", () => {
    document.getElementById("inventory").classList.add("hidden");
    if (isGameRunning) {
      document.body.requestPointerLock();
    }
  });
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function getInstancePosition(mesh, instanceId) {
  const matrix = new THREE.Matrix4();
  mesh.getMatrixAt(instanceId, matrix);
  const position = new THREE.Vector3();
  matrix.decompose(position, new THREE.Quaternion(), new THREE.Vector3());
  return position;
}

function getLookAtBlock() {
  raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
  const intersects = raycaster.intersectObjects(world.getAllBlockMeshes());

  if (intersects.length > 0) {
    const hit = intersects[0];
    const pos = getInstancePosition(hit.object, hit.instanceId);
    const normal = hit.face.normal.clone();
    const targetPos = pos.clone().add(normal);
    const hitPos = pos.clone();
    return { hitPos, targetPos, normal, object: hit.object };
  }
  return null;
}

function handleInput(delta) {
  if (!isGameRunning) return;

  if (input.justPlaced) {
    input.justPlaced = false;
    const look = getLookAtBlock();
    if (look) {
      const blockName = inventory.getSelectedBlock();
      const blockData = blockName ? Object.values(BLOCKS).find(b => b.name === blockName) : null;
      if (blockData && inventory.hasItem(blockData.name, 1)) {
        world.placeBlock(look.targetPos, blockData.id);
        inventory.removeItem(blockData.name, 1);
        inventory.updateUI();
        saveSystem.scheduleSave();
      }
    }
  }

  if (input.justBroke) {
    input.justBroke = false;
    const look = getLookAtBlock();
    if (look && look.hitPos) {
      const id = world.getBlockAt(look.hitPos.x, look.hitPos.y, look.hitPos.z);
      if (id && id !== 0) {
        world.removeBlock(look.hitPos.x, look.hitPos.y, look.hitPos.z);
        const blockType = Object.values(BLOCKS).find(b => b.id === id);
        if (blockType) {
          inventory.addItem(blockType.name, 1);
          inventory.updateUI();
        }
        saveSystem.scheduleSave();
      }
    }
  }

  for (let i = 0; i < 9; i++) {
    if (input.keys[`digit${i}`]) {
      input.keys[`digit${i}`] = false;
      inventory.selectedSlot = i;
      inventory.updateUI();
      break;
    }
  }
}

function updateHighlight() {
  if (!isGameRunning) return;

  const look = getLookAtBlock();
  if (look) {
    highlightMesh.position.copy(look.targetPos).addScalar(0.5);
    highlightMesh.visible = true;
  } else {
    highlightMesh.visible = false;
  }
}

function animate(time) {
  if (!isGameRunning) return;
  requestAnimationFrame(animate);

  const delta = (time - lastTime) / 1000;
  lastTime = time;

  player.update(delta, isPointerLocked(), input.keys);
  world.update(player.position);

  handleInput(delta);
  updateHighlight();

  renderer.render(scene, camera);
}

init();
