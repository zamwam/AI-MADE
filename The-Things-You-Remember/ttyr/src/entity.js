// The presence. It has five behaviours that unlock with the story:
// observation -> communication -> interference -> imitation -> confrontation.
import * as THREE from 'three';
import { faceCard } from './textures.js';
import { groundAt } from './config.js';

function figure() {
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0x17141a, roughness: 0.85 });
  const limb = (r0, r1, h, x, y, z = 0, rz = 0) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, 8), skin);
    m.position.set(x, y, z); m.rotation.z = rz; m.castShadow = true; g.add(m); return m;
  };
  for (const s of [-1, 1]) {
    limb(0.05, 0.035, 1.05, s * 0.09, 0.53);
    limb(0.035, 0.02, 0.8, s * 0.24, 1.42, 0, s * 0.07);
    limb(0.02, 0.012, 0.6, s * 0.28, 0.76);
    for (let f = -1; f <= 1; f++) limb(0.007, 0.002, 0.22, s * 0.28 + f * 0.02, 0.36, 0, f * 0.12);
  }
  limb(0.17, 0.09, 0.82, 0, 1.45);
  limb(0.04, 0.05, 0.18, 0, 1.93);
  const head = new THREE.Group(); head.position.set(0, 2.08, 0.01); head.rotation.z = 0.28; g.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), skin); skull.scale.set(0.9, 1.2, 0.9); head.add(skull);
  // the recognisable mark: a scratched-out rectangle of photo paper where a face belongs
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.23), new THREE.MeshStandardMaterial({ map: faceCard(), emissive: 0x8a867c, emissiveIntensity: 0.32 }));
  face.position.z = 0.135; head.add(face);
  g.userData.head = head;
  return g;
}

export class Entity {
  constructor(game) {
    this.game = game;
    this.body = figure(); this.body.visible = false; game.scene.add(this.body);
    this.ghost = figure(); this.ghost.visible = false; game.scene.add(this.ghost);  // mirror / screen only
    this.mirrorUntil = 0; this.time = 0; this.seenFor = 0; this.active = null; this.sightings = 0; this.lastSighting = -999;
  }
  get state() { return ['observation', 'observation', 'communication', 'interference', 'interference', 'imitation', 'confrontation'][this.game.story.chapter]; }

  visibleToPlayer(point) {
    const cam = this.game.camera, to = point.clone().sub(cam.position), dist = to.length();
    to.normalize();
    if (to.dot(cam.getWorldDirection(new THREE.Vector3())) < 0.62) return false;
    const ray = new THREE.Raycaster(cam.position, to, 0, dist - 0.25);
    return ray.intersectObjects(this.game.env.solids, false).length === 0;
  }
  // pick the first candidate spot the player cannot currently see (or can, if wanted)
  spot(points, seen = false) {
    const p = this.game.player.pos;
    return points.map(([x, z]) => new THREE.Vector3(x, groundAt(x, z), z))
      .find((v) => Math.hypot(v.x - p.x, v.z - p.z) > 2.2 && this.visibleToPlayer(v.clone().setY(v.y + 1.5)) === seen);
  }
  appear(at, { hold = 0.55, life = 45, onGone, stalk = false, silent = false } = {}) {
    this.body.position.copy(at); this.body.visible = true; this.body.scale.setScalar(1);
    this.active = { hold, life, onGone, stalk, silent };
    this.seenFor = 0; this.lastSighting = this.time;
  }
  vanish() {
    const a = this.active;
    this.body.visible = false; this.active = null;
    a?.onGone?.();
  }
  // show only inside reflections, placed behind the player
  haunt(seconds) {
    const p = this.game.player, f = p.forward();
    this.ghost.position.set(p.pos.x - f.x * 0.85, p.pos.y, p.pos.z - f.z * 0.85);
    this.ghost.rotation.y = Math.atan2(f.x, f.z);
    this.mirrorUntil = this.time + seconds;
  }
  mirrorPass(on) { this.ghost.visible = on && this.time < this.mirrorUntil; }

  update(dt) {
    this.time += dt;
    const p = this.game.player.pos;
    this.ghost.userData.head.rotation.z = 0.28 + Math.sin(this.time * 0.7) * 0.1;
    const a = this.active;
    if (!a) return;
    const b = this.body.position;
    this.body.rotation.y = Math.atan2(p.x - b.x, p.z - b.z);
    this.body.userData.head.rotation.z = 0.28 + (Math.random() < 0.012 ? 0.9 : 0);
    const seen = this.visibleToPlayer(b.clone().setY(b.y + 1.6));
    const d = Math.hypot(p.x - b.x, p.z - b.z);
    a.life -= dt;
    if (a.stalk) {
      // it only moves when you are not looking, and mirrors you when you are
      if (!seen && d > 1.1) {
        const step = Math.min(d - 1.05, dt * 1.5);
        b.x += ((p.x - b.x) / d) * step; b.z += ((p.z - b.z) / d) * step; b.y = groundAt(b.x, b.z);
        this.stepAcc = (this.stepAcc || 0) + step;
        if (this.stepAcc > 0.75) { this.stepAcc = 0; this.game.audio.step(b, false, 1.5); }
      }
      this.body.scale.y = this.game.player.crouching ? 0.72 : 1;
      if (seen && d < 1.3) { this.seenFor += dt; if (this.seenFor > 1.4) { this.game.story.confronted(); this.vanish(); } }
      return;
    }
    if (seen) {
      if (this.seenFor === 0) { this.sightings++; if (!a.silent) { this.game.audio.silence(5); this.game.audio.heartbeat(); } this.game.director.onSighting(); }
      this.seenFor += dt;
    }
    if (this.seenFor > a.hold || a.life <= 0 || d < 2 || (this.seenFor > 0 && !seen && this.seenFor > 0.12)) this.vanish();
  }
}
