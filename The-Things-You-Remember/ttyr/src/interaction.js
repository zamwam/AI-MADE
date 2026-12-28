// Interaction manager (what is under the crosshair) and close-up inspection.
import * as THREE from 'three';
import { CONFIG } from './config.js';

export class Interaction {
  constructor(game) {
    this.game = game;
    this.ray = new THREE.Raycaster();
    this.current = null;
  }
  targets() {
    const env = this.game.env;
    const list = [...env.solids];
    for (const it of env.interactables.values()) if (it.enabled) list.push(it.mesh);
    return list;
  }
  find(camera) {
    this.ray.setFromCamera({ x: 0, y: 0 }, camera);
    this.ray.far = CONFIG.reach;
    for (const hit of this.ray.intersectObjects(this.targets(), true)) {
      let o = hit.object, visible = true, it = null;
      for (let p = o; p; p = p.parent) {
        if (!p.visible) visible = false;
        if (!it && p.userData.interact) it = p.userData.interact;
      }
      if (!visible) continue;
      return it && it.enabled ? it : null;
    }
    return null;
  }
  update(camera) {
    this.current = this.find(camera);
    const label = this.current ? (typeof this.current.label === 'function' ? this.current.label() : this.current.label) : '';
    this.game.ui.prompt(label);
  }
  use() {
    if (!this.current) return;
    this.game.director.noteUse(this.current.id);
    this.current.onUse();
  }
}

// Rotatable close-up view rendered over the game.
export class Inspector {
  constructor(renderer) {
    this.renderer = renderer;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.01, 10);
    this.camera.position.z = 1.15;
    this.scene.add(new THREE.AmbientLight(0xffffff, 1.3));
    const d = new THREE.DirectionalLight(0xffeedd, 1.6); d.position.set(1, 1, 2); this.scene.add(d);
    this.obj = null;
  }
  open(object, onBack) {
    this.close();
    this.obj = object; object.position.y = 0.08; this.scene.add(object);
    this.onBack = onBack; this.zoom = 1.15;
  }
  close() {
    if (!this.obj) return;
    this.scene.remove(this.obj);
    this.obj.traverse((o) => { o.geometry?.dispose(); [].concat(o.material || []).forEach((m) => { m.map?.dispose(); m.dispose(); }); });
    this.obj = null; this.onBack = null;
  }
  rotate(dx, dy) {
    if (!this.obj) return;
    this.obj.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), dx * 0.012);
    this.obj.rotateOnWorldAxis(new THREE.Vector3(1, 0, 0), dy * 0.012);
  }
  wheel(d) { this.zoom = Math.max(0.6, Math.min(1.8, this.zoom + d * 0.001)); }
  // true when the back of the object faces the viewer
  get showingBack() {
    if (!this.obj) return false;
    return new THREE.Vector3(0, 0, 1).applyQuaternion(this.obj.quaternion).z < -0.55;
  }
  render(aspect) {
    if (!this.obj) return;
    this.camera.aspect = aspect; this.camera.position.z = this.zoom / Math.min(1, aspect); this.camera.updateProjectionMatrix();
    if (this.onBack && this.showingBack) { const f = this.onBack; this.onBack = null; f(); }
    const r = this.renderer, auto = r.autoClear;
    r.autoClear = false; r.setRenderTarget(null); r.clearDepth();
    r.render(this.scene, this.camera);
    r.autoClear = auto;
  }
}
