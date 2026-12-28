// Player controller and camera: movement, collision, gravity, crouch, head bob.
import * as THREE from 'three';
import { CONFIG, groundAt } from './config.js';

const P = CONFIG.player;

export class Player {
  constructor(game, camera) {
    this.game = game; this.camera = camera;
    this.pos = new THREE.Vector3(-4.0, 0, -5.6);
    this.yaw = -Math.PI / 2; this.pitch = 0;
    this.smoothYaw = this.yaw; this.smoothPitch = 0;
    this.vy = 0; this.air = 0; this.eye = P.eye; this.bob = 0; this.keys = new Set();
    this.moved = 0; this.stillFor = 0;
  }
  look(dx, dy) {
    const s = 0.0022 * this.game.settings.sensitivity;
    this.yaw -= dx * s;
    this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch - dy * s));
  }
  teleport(x, z, yaw) {
    this.pos.set(x, groundAt(x, z), z); this.vy = 0; this.air = 0;
    if (yaw !== undefined) this.yaw = this.smoothYaw = yaw;
  }
  forward() { return new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); }

  blocked(x, z) {
    const r = P.radius, feet = this.pos.y + this.air + 0.3, head = this.pos.y + this.air + (this.crouching ? 1.1 : 1.75);
    for (const c of this.game.env.colliders) {
      if (c.off || c.y1 < feet || c.y0 > head) continue;
      const nx = Math.max(c.x0, Math.min(x, c.x1)), nz = Math.max(c.z0, Math.min(z, c.z1));
      if ((x - nx) ** 2 + (z - nz) ** 2 < r * r) return c;
    }
    return null;
  }

  update(dt) {
    const k = this.keys;
    let f = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    let s = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    this.crouching = k.has('ControlLeft') || k.has('ControlRight') || k.has('KeyC');
    const sprint = (k.has('ShiftLeft') || k.has('ShiftRight')) && !this.crouching;
    const speed = this.crouching ? P.crouch : sprint ? P.sprint : P.walk;
    let moved = 0;
    if (f || s) {
      const len = Math.hypot(f, s); f /= len; s /= len;
      const sin = Math.sin(this.yaw), cos = Math.cos(this.yaw);
      const dx = (-sin * f + cos * s) * speed * dt, dz = (-cos * f - sin * s) * speed * dt;
      // axis-separated movement lets the player slide along walls.
      // A collider we already overlap (a door swung shut on us) never traps us.
      const stuck = this.blocked(this.pos.x, this.pos.z);
      for (const [ax, az] of [[dx, 0], [0, dz]]) {
        const hit = this.blocked(this.pos.x + ax, this.pos.z + az);
        if (!hit || hit === stuck) { this.pos.x += ax; this.pos.z += az; moved += Math.hypot(ax, az); }
      }
    }
    // gravity and jump
    const ground = groundAt(this.pos.x, this.pos.z);
    if (k.has('Space') && this.air <= 0.001 && !this.crouching) this.vy = P.jump;
    this.vy -= P.gravity * dt;
    this.air += this.vy * dt;
    if (this.air <= 0) { if (this.vy < -3) this.game.audio.step(this.pos, false, 1.6); this.air = 0; this.vy = 0; }
    this.pos.y += (ground - this.pos.y) * Math.min(1, dt * 14);

    this.moved = moved;
    this.stillFor = moved > 0.001 ? 0 : this.stillFor + dt;
    const before = Math.floor(this.bob / Math.PI);
    if (moved > 0.001 && this.air === 0) {
      this.bob += moved * 4.3;
      if (Math.floor(this.bob / Math.PI) !== before) {
        const hard = this.pos.x > 1.2 && this.pos.z > -1.5;
        this.game.audio.step({ x: this.pos.x, y: this.pos.y, z: this.pos.z }, hard, this.crouching ? 0.25 : sprint ? 1.3 : 0.7);
        this.game.story.onFootstep();
      }
    }
    this.eye += ((this.crouching ? P.crouchEye : P.eye) - this.eye) * Math.min(1, dt * 10);
    const smooth = this.game.settings.motion ? Math.min(1, dt * 22) : 1;
    this.smoothYaw += (this.yaw - this.smoothYaw) * smooth;
    this.smoothPitch += (this.pitch - this.smoothPitch) * smooth;
    const bob = this.game.settings.motion ? Math.sin(this.bob) * 0.028 : 0;
    this.camera.position.set(this.pos.x, this.pos.y + this.eye + this.air + bob, this.pos.z);
    this.camera.rotation.set(this.smoothPitch, this.smoothYaw, 0, 'YXZ');
  }
}
