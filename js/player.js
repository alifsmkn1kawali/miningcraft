import * as THREE from "three";

export class Player {
  constructor(camera) {
    this.camera = camera;
    this.position = new THREE.Vector3(0, 2, 0);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.speed = 5;
    this.sprintSpeed = 8;
    this.jumpForce = 6;
    this.gravity = 30;
    this.onGround = false;
  }

  update(delta, isLocked, keys) {
    if (!isLocked) return;

    const targetSpeed = keys.shift ? this.sprintSpeed : this.speed;

    this.velocity.x *= 0.9;
    this.velocity.z *= 0.9;

    const forward = new THREE.Vector3();
    this.camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3().crossVectors(this.camera.up, forward).normalize();

    const moveDir = new THREE.Vector3();
    if (keys.w) moveDir.add(forward);
    if (keys.s) moveDir.sub(forward);
    if (keys.a) moveDir.add(right);
    if (keys.d) moveDir.sub(right);

    if (moveDir.length() > 0) {
      moveDir.normalize();
      this.velocity.x += moveDir.x * targetSpeed * 20 * delta;
      this.velocity.z += moveDir.z * targetSpeed * 20 * delta;
    }

    if (keys.space && this.onGround) {
      this.velocity.y = this.jumpForce;
      this.onGround = false;
      keys.space = false;
    }

    this.velocity.y -= this.gravity * delta;

    this.position.x += this.velocity.x * delta;
    this.position.y += this.velocity.y * delta;
    this.position.z += this.velocity.z * delta;

    this.camera.position.copy(this.position).add(new THREE.Vector3(0, 1.6, 0));

    this.onGround = this.velocity.y <= 0 && this.position.y <= 1.0;

    if (this.position.y < 0) {
      this.position.y = 100;
      this.velocity.set(0, 0, 0);
    }
  }
}
