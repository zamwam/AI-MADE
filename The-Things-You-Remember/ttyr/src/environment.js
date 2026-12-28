// Builds the house: architecture, doors, furniture and every interactive prop.
// Props only announce what was used (game.story.use(id)); the story decides what happens.
import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { CONFIG } from './config.js';
import { surface, tex, paper, photo } from './textures.js';

const H = CONFIG.wallHeight;

export class Environment {
  constructor(game) {
    this.game = game;
    this.scene = game.scene;
    this.colliders = [];
    this.solids = [];          // meshes that block line of sight
    this.interactables = new Map();
    this.doors = new Map();
    this.props = {};
    this.mirrors = [];
    this.matCache = new Map();
    this.build();
  }

  mat(color, rough = 0.8, extra) {
    const key = color + ':' + rough;
    if (extra) return new THREE.MeshStandardMaterial({ color, roughness: rough, ...extra });
    if (!this.matCache.has(key)) this.matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: rough }));
    return this.matCache.get(key);
  }
  texMat(canvasEl, rx, ry, rough = 0.9) {
    return new THREE.MeshStandardMaterial({ map: tex(canvasEl, [rx, ry]), roughness: rough });
  }

  // box centred on x,z with its base at y
  box(w, h, d, material, x, y, z, { solid = false, parent, sight = false, shadow = true } = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof material === 'number' ? this.mat(material) : material);
    m.position.set(x, y + h / 2, z);
    m.castShadow = shadow; m.receiveShadow = true;
    (parent || this.scene).add(m);
    if (solid) this.colliders.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, y0: y, y1: y + h });
    if (sight) this.solids.push(m);
    return m;
  }
  cyl(r, h, material, x, y, z, parent) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 14), typeof material === 'number' ? this.mat(material) : material);
    m.position.set(x, y + h / 2, z); m.castShadow = true; m.receiveShadow = true;
    (parent || this.scene).add(m);
    return m;
  }
  plane(w, h, material, x, y, z, ry = 0, parent) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
    m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true;
    (parent || this.scene).add(m);
    return m;
  }

  // Register something the player can use. `label` may be a function.
  interact(id, mesh, label, onUse) {
    const it = { id, mesh, label, enabled: true, onUse: onUse || (() => this.game.story.use(id)) };
    mesh.userData.interact = it;
    this.interactables.set(id, it);
    return it;
  }
  setEnabled(id, on) {
    const it = this.interactables.get(id);
    if (!it) return;
    it.enabled = on; it.mesh.visible = on;
  }

  // Wall running along x (axis 'x', at z=at) or along z (axis 'z', at x=at).
  wall(axis, at, from, to, colA, colB, openings = [], y0 = 0, y1 = H) {
    const T = 0.16;
    const seg = (a, b, lo, hi) => {
      if (b - a < 0.01 || hi - lo < 0.01) return;
      const len = b - a, mid = (a + b) / 2;
      const ma = this.wallMat(colA, len, hi - lo), mb = this.wallMat(colB, len, hi - lo), trim = this.mat(0x2b2620);
      const mats = axis === 'x' ? [trim, trim, trim, trim, mb, ma] : [mb, ma, trim, trim, trim, trim];
      const geo = axis === 'x' ? [len, hi - lo, T] : [T, hi - lo, len];
      const m = new THREE.Mesh(new THREE.BoxGeometry(...geo), mats);
      m.position.set(axis === 'x' ? mid : at, (lo + hi) / 2, axis === 'x' ? at : mid);
      m.castShadow = true; m.receiveShadow = true;
      this.scene.add(m); this.solids.push(m);
      const w = geo[0] / 2, d = geo[2] / 2;
      this.colliders.push({ x0: m.position.x - w, x1: m.position.x + w, z0: m.position.z - d, z1: m.position.z + d, y0: lo, y1: hi });
    };
    let cur = from;
    for (const o of [...openings].sort((p, q) => p.c - q.c)) {
      seg(cur, o.c - o.w / 2, y0, y1);
      seg(o.c - o.w / 2, o.c + o.w / 2, y0, o.lo ?? y0);
      seg(o.c - o.w / 2, o.c + o.w / 2, o.hi ?? 2.15, y1);
      cur = o.c + o.w / 2;
    }
    seg(cur, to, y0, y1);
  }
  wallMat(color, len, h) {
    const key = `w${color}${Math.round(len)}${Math.round(h)}`;
    if (!this.matCache.has(key)) this.matCache.set(key, this.texMat(surface.wall(color), Math.max(1, len / 2.4), h / H));
    return this.matCache.get(key);
  }

  floor(x0, x1, z0, z1, material, y = 0, ceiling = true) {
    const w = x1 - x0, d = z1 - z0;
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material);
    f.rotation.x = -Math.PI / 2; f.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); f.receiveShadow = true;
    this.scene.add(f);
    if (ceiling) {
      const c = new THREE.Mesh(new THREE.PlaneGeometry(w, d), this.mat(0x9b968c, 1));
      c.rotation.x = Math.PI / 2; c.position.set((x0 + x1) / 2, y + H, (z0 + z1) / 2); c.receiveShadow = true;
      this.scene.add(c);
    }
  }

  door(id, axis, at, c, { w = 1.0, color = '#5a3d28', locked = false, swing = 1, label = 'door' } = {}) {
    const pivot = new THREE.Group();
    const hinge = c - w / 2;
    pivot.position.set(axis === 'x' ? hinge : at, 0, axis === 'x' ? at : hinge);
    this.scene.add(pivot);
    const leaf = new THREE.Mesh(
      new THREE.BoxGeometry(axis === 'x' ? w - 0.03 : 0.07, 2.12, axis === 'x' ? 0.07 : w - 0.03),
      this.texMat(surface.wood(color), 0.6, 1.4, 0.6));
    leaf.position.set(axis === 'x' ? w / 2 : 0, 1.07, axis === 'x' ? 0 : w / 2);
    leaf.castShadow = true; leaf.receiveShadow = true;
    pivot.add(leaf); this.solids.push(leaf);
    for (const s of [-1, 1]) {
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), this.mat(0xb59a58, 0.3));
      knob.position.set(axis === 'x' ? w * 0.34 : s * 0.07, -0.05, axis === 'x' ? s * 0.07 : w * 0.34);
      leaf.add(knob);
    }
    const half = 0.08;
    const col = axis === 'x'
      ? { x0: c - w / 2, x1: c + w / 2, z0: at - half, z1: at + half, y0: 0, y1: 2.15 }
      : { x0: at - half, x1: at + half, z0: c - w / 2, z1: c + w / 2, y0: 0, y1: 2.15 };
    this.colliders.push(col);
    const d = { id, pivot, leaf, col, open: false, locked, swing: axis === 'x' ? -swing : swing, angle: 0, pos: new THREE.Vector3(col.x0 / 2 + col.x1 / 2, 1.1, col.z0 / 2 + col.z1 / 2), label };
    this.doors.set(id, d);
    this.interact(id, leaf, () => `${d.open ? 'Close' : 'Open'} ${label}`);
    return d;
  }
  setDoor(id, open, { quiet = false, instant = false } = {}) {
    const d = this.doors.get(id);
    if (!d || d.open === open) return;
    d.open = open; d.col.off = open;
    if (instant) { d.angle = open ? 1 : 0; d.pivot.rotation.y = d.angle * 1.7 * d.swing; }
    if (!quiet) this.game.audio.creak(d.pos, 0.7);
  }

  // cupboard / drawer fronts
  drawer(id, x, y, z, w, h, depth, dir, color, label) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = dir; this.scene.add(g);
    const slide = new THREE.Group(); g.add(slide);
    const front = this.box(w, h, 0.03, this.mat(color, 0.6), 0, 0, depth / 2, { parent: slide });
    this.box(w - 0.06, 0.02, depth - 0.05, color, 0, 0.02, 0, { parent: slide });
    this.box(0.12, 0.025, 0.03, 0xb59a58, 0, h / 2, depth / 2 + 0.03, { parent: slide });
    const d = { slide, open: 0, target: 0, depth, contents: slide };
    this.props[id] = d;
    this.interact(id, front, () => `${d.target ? 'Close' : 'Open'} ${label}`);
    return d;
  }
  cabinet(id, x, y, z, w, h, dir, color, label) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = dir; this.scene.add(g);
    const pivot = new THREE.Group(); pivot.position.x = -w / 2; g.add(pivot);
    const leaf = this.box(w, h, 0.035, this.mat(color, 0.6), w / 2, 0, 0, { parent: pivot });
    this.box(0.03, 0.14, 0.03, 0xb59a58, w * 0.82, h / 2 - 0.07, 0.035, { parent: pivot });
    const d = { pivot, open: 0, target: 0, group: g };
    this.props[id] = d;
    this.interact(id, leaf, () => `${d.target ? 'Close' : 'Open'} ${label}`);
    return d;
  }
  setOpen(id, on, quiet) {
    const p = this.props[id];
    if (!p) return;
    p.target = on ? 1 : 0;
    if (!quiet) this.game.audio.creak({ x: p.slide?.parent.position.x ?? p.group.position.x, y: 1, z: p.slide?.parent.position.z ?? p.group.position.z }, 0.35);
  }

  // small item lying in the world
  pickup(id, mesh, x, y, z, label, parent) {
    mesh.position.set(x, y, z); mesh.castShadow = true;
    (parent || this.scene).add(mesh);
    // generous invisible hit volume so small things are easy to target
    const hit = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.22), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
    mesh.add(hit);
    this.interact(id, mesh, label);
    return mesh;
  }
  note(id, x, y, z, label, { parent, color = 0xd8d0ba } = {}) {
    return this.pickup(id, new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.008, 0.28), this.mat(color, 0.9)), x, y, z, label, parent);
  }

  frame(id, x, y, z, ry, variant, label, w = 0.5) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; this.scene.add(g);
    const back = this.box(w + 0.07, w * 0.75 + 0.07, 0.035, 0x20160f, 0, -(w * 0.75 + 0.07) / 2, 0, { parent: g });
    const pic = this.plane(w, w * 0.75, new THREE.MeshStandardMaterial({ map: photo(variant), roughness: 0.5 }), 0, 0, 0.022, 0, g);
    const f = { group: g, pic, back, variant };
    this.props[id] = f;
    if (label) this.interact(id, g, label);
    return f;
  }
  setPhoto(id, variant) {
    const f = this.props[id];
    if (!f || f.variant === variant) return;
    f.variant = variant; f.pic.material.map.dispose(); f.pic.material.map = photo(variant);
  }

  clock(id, x, y, z, ry, label) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; this.scene.add(g);
    const face = this.cyl(0.2, 0.05, 0xd8d2c0, 0, 0, 0, g); face.position.set(0, 0, 0); face.rotation.x = Math.PI / 2;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.02, 8, 28), this.mat(0x2a1d12)); rim.position.z = 0.02; g.add(rim);
    const hand = (len, wdt) => { const p = new THREE.Group(); p.position.z = 0.035; this.box(wdt, len, 0.006, 0x111111, 0, -0.01, 0, { parent: p }); g.add(p); return p; };
    const c = { group: g, hour: hand(0.1, 0.018), min: hand(0.16, 0.011), h: 11, m: 12, running: true, acc: 0 };
    this.props[id] = c;
    if (label) this.interact(id, g, label);
    this.setClock(id, 11, 12);
    return c;
  }
  setClock(id, h, m) {
    const c = this.props[id];
    c.h = h; c.m = m;
    c.hour.rotation.z = -((h % 12) + m / 60) * (Math.PI / 6);
    c.min.rotation.z = -m * (Math.PI / 30);
  }

  mirror(x, y, z, ry, w, h) {
    const m = new Reflector(new THREE.PlaneGeometry(w, h), { textureWidth: 512, textureHeight: 768, color: 0x9aa4a4, clipBias: 0.003 });
    m.position.set(x, y, z); m.rotation.y = ry; this.scene.add(m);
    this.mirrors.push(m);
    this.interact('mirror' + this.mirrors.length, m, 'Look into the mirror');
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; this.scene.add(g);
    for (const [bw, bh, bx, by] of [[w + 0.08, 0.04, 0, h / 2], [w + 0.08, 0.04, 0, -h / 2 - 0.04], [0.04, h, -w / 2 - 0.02, -h / 2], [0.04, h, w / 2 + 0.02, -h / 2]])
      this.box(bw, bh, 0.04, 0x3a2a1a, bx, by, 0, { parent: g });
    const render = m.onBeforeRender;
    m.onBeforeRender = (...a) => { this.game.entity.mirrorPass(true); render.apply(m, a); this.game.entity.mirrorPass(false); };
    return m;
  }

  lamp(id, x, y, z, opts) {
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.17, 0.2, 16, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xd9c79c, emissive: 0xffc870, emissiveIntensity: 0.9, side: THREE.DoubleSide }));
    shade.position.set(x, y, z); this.scene.add(shade);
    this.cyl(0.015, 0.25, 0x3a2f22, x, y - 0.3, z); this.cyl(0.08, 0.03, 0x3a2f22, x, y - 0.33, z);
    this.game.lighting.add(id, { x, y: y + 0.02, z, mesh: shade, ...opts });
    this.interact('lamp_' + id, shade, () => `Turn lamp ${this.game.lighting.isOn(id) ? 'off' : 'on'}`, () => this.game.story.toggleLight(id, shade.position));
  }
  ceilingLight(id, x, z, opts, y = H) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 18), new THREE.MeshStandardMaterial({ color: 0xbbb4a0, emissive: 0xffdca8, emissiveIntensity: 0.9 }));
    m.position.set(x, y - 0.03, z); this.scene.add(m);
    this.game.lighting.add(id, { x, y: y - 0.3, z, mesh: m, ...opts });
  }
  switchPlate(light, x, y, z, ry) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; this.scene.add(g);
    this.box(0.11, 0.16, 0.02, 0xe4ded0, 0, -0.08, 0, { parent: g });
    this.box(0.03, 0.06, 0.02, 0x555048, 0, -0.03, 0.015, { parent: g });
    this.interact('switch_' + light, g, () => `Switch light ${this.game.lighting.isOn(light) ? 'off' : 'on'}`, () => this.game.story.toggleLight(light, g.position));
  }

  windowPane(id, x, y, z, ry, w = 1.2, h = 1.0) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; this.scene.add(g);
    const glass = this.plane(w, h, new THREE.MeshStandardMaterial({ color: 0x0b1220, emissive: 0x1a2740, emissiveIntensity: 0.5, roughness: 0.1, metalness: 0.4 }), 0, 0, 0, 0, g);
    for (const [bw, bh, bx, by] of [[w + 0.1, 0.06, 0, h / 2], [w + 0.1, 0.06, 0, -h / 2 - 0.06], [0.06, h, -w / 2, -h / 2], [0.06, h, w / 2, -h / 2], [0.035, h, 0, -h / 2], [w, 0.035, 0, 0]])
      this.box(bw, bh, 0.05, 0xcfc8b8, bx, by, 0.01, { parent: g });
    this.props[id] = { group: g, glass };
    this.interact(id, g, 'Look out of the window');
  }

  simple(id, mesh, label) { this.interact(id, mesh, label); return mesh; }

  // ------------------------------------------------------------------
  build() {
    const M = {
      oak: this.texMat(surface.wood('#6a472c'), 2, 2, 0.65),
      dark: this.texMat(surface.wood('#47301f'), 2, 3, 0.6),
      bath: this.texMat(surface.tile('#8fa3a0', '#c8cfc8'), 2, 2, 0.35),
      kitchen: this.texMat(surface.tile('#7d766a', '#b5ab97'), 3, 4, 0.45),
      concrete: this.texMat(surface.concrete(), 3, 3),
      grass: this.texMat(surface.grass(), 8, 4, 1),
    };
    const C = { bed: '#6f7482', hall: '#9a8c74', living: '#7d6a58', bath: '#8d9e9a', kit: '#a49a7a', sto: '#77705f', gar: '#6a6a66', base: '#5b574f', out: '#3f4448', hid: '#584049' };

    this.floor(-6, -1.2, -8, -3, M.oak);
    this.floor(1.2, 4.5, -8, -4.5, M.bath);
    this.floor(1.2, 4.5, -4.5, -1.5, M.dark);
    this.floor(-7, -1.2, -3, 6, M.oak);
    this.floor(1.2, 6.5, -1.5, 6, M.kitchen);
    this.floor(6.5, 11.5, -1.5, 6, M.concrete);
    this.floor(-1.2, 1.2, -8, 6, M.dark);
    this.floor(4.5, 8, -6, -1.5, M.dark);
    this.floor(-4, 4, -19, -12, M.concrete, -3);
    this.floor(-7, 11.5, 6, 14, M.grass, 0, false);

    // walls (A = face towards +axis side, B = face towards -axis side)
    this.wall('z', -1.2, -8, 6, C.hall, C.bed, [{ c: -5.5, w: 1 }, { c: 1, w: 1 }]);
    this.wall('z', 1.2, -8, 6, C.bath, C.hall, [{ c: -6.2, w: 1 }, { c: -3, w: 1 }, { c: 1.5, w: 1 }]);
    this.wall('x', -8, -6, 4.5, C.bed, C.base, [{ c: 0, w: 1 }]);
    this.wall('x', -3, -7, -1.28, C.living, C.bed);
    this.wall('z', -6, -8, -3, C.bed, C.out);
    this.wall('z', -7, -3, 6, C.living, C.out);
    this.wall('x', 6, -7, 11.5, C.out, C.living, [{ c: 0, w: 1 }]);
    this.wall('x', -4.5, 1.28, 4.5, C.sto, C.bath);
    this.wall('z', 4.5, -8, -4.5, C.out, C.bath);
    this.wall('z', 4.5, -4.5, -1.5, C.hid, C.sto, [{ c: -3, w: 1.1 }]);
    this.wall('x', -1.5, 1.28, 11.5, C.kit, C.sto);
    this.wall('z', 6.5, -1.5, 6, C.gar, C.kit, [{ c: 2, w: 1 }]);
    this.wall('z', 11.5, -1.5, 6, C.out, C.gar);
    this.wall('z', 8, -6, -1.5, C.out, C.hid);
    this.wall('x', -6, 4.5, 8, C.hid, C.out);

    // doors
    this.door('door_bedroom', 'z', -1.2, -5.5, { label: 'bedroom door', swing: -1 });
    this.door('door_living', 'z', -1.2, 1, { label: 'living room door', swing: -1 });
    this.door('door_bathroom', 'z', 1.2, -6.2, { label: 'bathroom door' });
    this.door('door_storage', 'z', 1.2, -3, { label: 'storage room door', locked: true });
    this.door('door_kitchen', 'z', 1.2, 1.5, { label: 'kitchen door' });
    this.door('door_basement', 'x', -8, 0, { label: 'basement door', locked: true, swing: -1, color: '#3b2a1e' });
    this.door('door_back', 'x', 6, 0, { label: 'back door', color: '#48544a', swing: -1 });
    this.door('door_garage', 'z', 6.5, 2, { label: 'garage door', color: '#8a8578' });

    // ---- stairs and basement ----
    for (let i = 0; i < 12; i++) this.box(1.8, 0.25, 0.34, M.dark, 0, -0.25 * (i + 1) - 0.03, -8.17 - i * 0.333);
    this.wall('z', -0.9, -12, -8.08, C.base, C.base, [], -3.1, H);
    this.wall('z', 0.9, -12, -8.08, C.base, C.base, [], -3.1, H);
    this.plane(1.8, 4, this.mat(0x4a463f, 1), 0, H, -10).rotation.x = Math.PI / 2;
    this.wall('x', -12, -4, 4, C.base, C.base, [{ c: 0, w: 1.8, hi: -0.55 }], -3, H);
    this.wall('x', -19, -4, 4, C.base, C.base, [], -3, -0.3);
    this.wall('z', -4, -19, -12, C.base, C.base, [], -3, -0.3);
    this.wall('z', 4, -19, -12, C.base, C.base, [], -3, -0.3);
    const bc = this.plane(8, 7, this.mat(0x4a463f, 1), 0, -0.3, -15.5); bc.rotation.x = Math.PI / 2;
    this.ceilingLight('basement', 0, -15.5, { intensity: 4.5, color: 0xd8d0a8, on: false }, -0.3);
    this.switchPlate('basement', 0.8, 1.25, -8.4, -Math.PI / 2);
    // furnace
    const furnace = this.box(1.1, 1.7, 0.8, 0x6d6f70, -2.6, -3, -18.4, { solid: true });
    this.cyl(0.14, 1, 0x57524a, -2.6, -1.3, -18.5);
    this.box(0.5, 0.35, 0.02, 0x120a06, -2.6, -2.5, -17.99);
    this.props.flame = this.box(0.3, 0.06, 0.01, new THREE.MeshBasicMaterial({ color: 0xff7a1a }), -2.6, -2.4, -17.97);
    this.simple('furnace', furnace, 'Examine the furnace');
    const valve = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 8, 20), this.mat(0xa02a1a, 0.5)); valve.position.set(-1.8, -1.8, -18.85); this.scene.add(valve);
    this.cyl(0.035, 2.6, 0x55504a, -1.8, -3, -18.9);
    this.simple('valve', valve, 'Turn the gas valve');
    const hook = this.box(0.16, 0.16, 0.04, 0x8a857a, -0.9, -1.5, -18.9);
    this.simple('detector_mount', hook, 'Empty detector bracket');
    this.props.detector = this.cyl(0.12, 0.05, 0xe8e4d8, -0.9, -1.42, -18.86); this.props.detector.rotation.x = Math.PI / 2; this.props.detector.visible = false;
    // cot
    this.box(0.9, 0.35, 1.9, 0x3d4230, 3.2, -3, -17.4, { solid: true });
    const blanket = this.box(0.92, 0.09, 1.3, 0x6e2f2a, 3.2, -2.65, -17.15);
    this.box(0.6, 0.12, 0.35, 0xbdb6a4, 3.2, -2.65, -18.1);
    this.simple('cot', blanket, 'Look at the cot');
    this.box(0.5, 0.55, 0.5, 0x4d3824, 2.3, -3, -18.5, { solid: true });
    this.note('tape1', 2.3, -2.44, -18.5, 'Pick up cassette', { color: 0x26262c });
    this.note('servicenotice', -3.3, -1.98, -13.6, 'Take the envelope', { color: 0xc9b98e });
    this.box(0.7, 1, 1.4, 0x574130, -3.5, -3, -13.6, { solid: true });
    for (let i = 0; i < 3; i++) this.box(0.6, 0.45, 0.6, 0x8a6f4a, 3.5, -3 + i * 0.46, -12.6, { solid: i === 0 });

    // ---- bedroom ----
    this.box(1.6, 0.38, 2.1, 0x40332a, -4.9, 0, -6.85, { solid: true });
    const bed = this.box(1.55, 0.18, 1.7, 0x566079, -4.9, 0.38, -6.65);
    this.box(0.6, 0.12, 0.38, 0xd5cfc0, -4.9, 0.4, -7.65);
    this.box(1.7, 0.9, 0.08, 0x2f251e, -4.9, 0, -7.9);
    this.simple('bed', bed, () => (this.game.story.chapter >= 6 ? 'Lie down and sleep' : 'Your bed'));
    this.box(0.55, 0.4, 0.45, 0x3d2c1f, -3.7, 0.16, -7.65, { solid: true });
    this.note('bednote', -3.7, 0.57, -7.55, 'Read the note');
    const phone = this.box(0.2, 0.07, 0.26, 0x141414, -3.52, 0.56, -7.75);
    this.simple('phone', phone, () => (this.game.story.phoneRinging ? 'ANSWER' : 'Telephone'));
    this.drawer('nightdrawer', -3.7, 0.26, -7.65, 0.45, 0.2, 0.45, 0, 0x4a3626, 'drawer');
    this.pickup('battery', new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.11), this.mat(0xc28b22, 0.4)), 0, 0.07, 0.1, 'Take 9V battery', this.props.nightdrawer.contents);
    this.lamp('bedlamp', -3.88, 0.89, -7.75, { intensity: 3.2, color: 0xffb96a, dist: 7 });
    // desk + computer
    this.box(1.3, 0.05, 0.65, 0x4f3a28, -2.2, 0.72, -3.45, { solid: true });
    for (const dx of [-0.6, 0.6]) this.box(0.05, 0.72, 0.55, 0x3c2c1e, -2.2 + dx, 0, -3.45);
    this.box(0.62, 0.4, 0.04, 0x151515, -2.2, 0.85, -3.28);
    this.props.screen = this.plane(0.56, 0.34, new THREE.MeshBasicMaterial({ color: 0x2d4b66 }), -2.2, 1.05, -3.305, Math.PI);
    this.box(0.4, 0.02, 0.14, 0x222222, -2.2, 0.77, -3.6);
    this.simple('computer', this.props.screen, 'Use the computer');
    this.box(0.45, 0.45, 0.45, 0x2c2c30, -2.9, 0, -4.1, { solid: true });
    // closet
    this.box(1.3, 2.1, 0.04, 0x241a12, -5.9, 0, -4.2);
    for (const dz of [-0.65, 0.65]) this.box(0.6, 2.1, 0.05, 0x3d2c1f, -5.62, 0, -4.2 + dz, { solid: true });
    this.box(0.6, 0.05, 1.35, 0x3d2c1f, -5.62, 2.1, -4.2);
    for (let i = 0; i < 4; i++) this.box(0.06, 0.8, 0.22, [0x394b63, 0x55504a, 0x2b2b2b, 0x8a3a30][i], -5.75, 0.85, -4.65 + i * 0.3);
    this.cabinet('closet', -5.3, 0.05, -4.2, 1.2, 2.0, Math.PI / 2, 0x4a3626, 'closet');
    this.colliders.push({ x0: -5.36, x1: -5.24, z0: -4.85, z1: -3.55, y0: 0, y1: 2.1 });
    this.windowPane('win_bed', -5.91, 1.5, -6.1, Math.PI / 2);
    this.switchPlate('bedroom', -1.29, 1.25, -4.75, -Math.PI / 2);
    this.ceilingLight('bedroom', -3.6, -5.5, { intensity: 5, on: false });
    this.frame('frame_bed', -3.6, 1.65, -3.09, Math.PI, 'alone', 'Look at the photograph', 0.4);

    // ---- bathroom ----
    this.box(1.8, 0.55, 0.8, 0xd9d9d2, 3.5, 0, -7.5, { solid: true });
    this.box(1.6, 0.02, 0.62, new THREE.MeshStandardMaterial({ color: 0x35474a, roughness: 0.05 }), 3.5, 0.552, -7.5);
    this.simple('bathtub', this.box(0.06, 0.2, 0.06, 0xb0b0b0, 4.3, 0.55, -7.5), 'The bathtub tap');
    this.box(0.4, 0.42, 0.55, 0xdcdcd4, 1.62, 0, -7.55, { solid: true });
    this.box(0.5, 0.82, 0.62, 0xc9c6bc, 4.1, 0, -5.4, { solid: true });
    const tap = this.box(0.1, 0.09, 0.16, 0xaaaaaa, 4.25, 0.83, -5.4);
    this.simple('sink', tap, 'Wash your face');
    this.mirror(4.405, 1.55, -5.4, -Math.PI / 2, 0.75, 1.0);
    this.cabinet('medcab', 2.5, 1.35, -4.7, 0.5, 0.6, Math.PI, 0xbfc4c0, 'medicine cabinet');
    this.box(0.52, 0.62, 0.02, 0x2a2a2a, 2.5, 1.34, -4.57);
    this.simple('pills', this.cyl(0.035, 0.11, 0xc8661e, 2.6, 1.37, -4.62), 'Read the pill bottle');
    this.switchPlate('bathroom', 1.29, 1.25, -5.3, Math.PI / 2);
    this.ceilingLight('bathroom', 2.8, -6.2, { intensity: 4.2, color: 0xdfeee8, on: false, dist: 6 });

    // ---- hallway ----
    this.clock('hallclock', -1.1, 1.75, -2.1, Math.PI / 2, 'Examine the clock');
    this.frame('frame_hall', -1.095, 1.55, -0.6, Math.PI / 2, 'alone', 'Take down the photograph');
    this.frame('frame_hall2', 1.095, 1.55, -0.6, -Math.PI / 2, 'alone', 'Look at the photograph', 0.4);
    this.box(0.3, 0.75, 0.8, 0x3d2c1f, -0.93, 0, 3.4, { solid: true });
    this.simple('keybowl', this.cyl(0.13, 0.06, 0x6d8a86, -0.93, 0.75, 3.4), 'Key bowl');
    this.switchPlate('hall', 1.11, 1.25, 2.5, -Math.PI / 2);
    this.ceilingLight('hall', 0, -1, { intensity: 3.6, on: true, dist: 9 });
    this.ceilingLight('hall2', 0, -6, { intensity: 2, on: true, dist: 6 });

    // ---- living room ----
    this.box(0.9, 0.42, 2.3, 0x4a3f4f, -3.2, 0, 1.6, { solid: true });
    this.box(0.25, 0.5, 2.3, 0x41384a, -2.85, 0.42, 1.6, { solid: true });
    for (const dz of [-1.1, 1.1]) this.box(0.9, 0.25, 0.18, 0x41384a, -3.2, 0.42, 1.6 + dz);
    this.box(0.6, 0.35, 1.1, 0x4a3626, -4.5, 0, 1.6, { solid: true });
    this.box(0.5, 0.5, 1.5, 0x30241a, -6.65, 0, 1.6, { solid: true });
    this.box(0.12, 0.75, 1.25, 0x0e0e0e, -6.7, 0.55, 1.6);
    this.props.tv = this.plane(1.14, 0.65, new THREE.MeshBasicMaterial({ color: 0x050505 }), -6.63, 0.925, 1.6, Math.PI / 2);
    this.simple('tv', this.props.tv, 'Television');
    this.box(0.35, 0.8, 0.9, 0x3d2c1f, -6.7, 0, -1.6, { solid: true });
    const radio = this.box(0.22, 0.24, 0.42, 0x7a5a36, -6.68, 0.8, -1.8);
    this.simple('radio', radio, 'Radio');
    const rec = this.box(0.24, 0.1, 0.32, 0x333338, -6.68, 0.8, -1.3);
    this.box(0.02, 0.02, 0.08, 0xaa2222, -6.6, 0.9, -1.3);
    this.simple('recorder', rec, 'Cassette recorder');
    this.box(1.6, 1.9, 0.35, 0x2f2218, -4.4, 0, -2.74, { solid: true });
    for (let r = 0; r < 4; r++) for (let i = 0; i < 11; i++) this.box(0.09, 0.3 + ((i * 7 + r) % 3) * 0.03, 0.2, [0x6b2f2a, 0x2f4a5a, 0x7a6a3a, 0x3f5a3f][(i + r) % 4], -5.05 + i * 0.125, 0.12 + r * 0.45, -2.52);
    this.simple('books', this.box(1.5, 0.4, 0.04, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), -4.4, 1.0, -2.4, { shadow: false }), 'Browse the books');
    this.clock('livclock', -2.2, 1.9, -2.9, 0, 'Look at the clock');
    this.frame('frame_living', -6.9, 1.8, 1.6, Math.PI / 2, 'alone', 'Look at the photograph', 0.7);
    this.windowPane('win_liv', -4, 1.5, 5.9, Math.PI, 1.6, 1.1);
    this.lamp('livlamp', -2.3, 1.0, 3.6, { intensity: 4.2, on: false, color: 0xffbb70 });
    this.box(0.5, 0.67, 0.5, 0x3d2c1f, -2.3, 0, 3.6, { solid: true });
    this.switchPlate('living', -1.29, 1.25, 1.75, -Math.PI / 2);
    this.ceilingLight('living', -4.2, 1.2, { intensity: 4.5, on: true });

    // ---- kitchen ----
    this.box(3.2, 0.86, 0.62, 0x6b6253, 3.4, 0, 5.6, { solid: true });
    this.box(3.3, 0.05, 0.68, 0x2c2a28, 3.4, 0.86, 5.58);
    this.box(0.55, 0.02, 0.4, 0x9aa0a0, 3.0, 0.912, 5.55);
    const ktap = this.box(0.05, 0.25, 0.05, 0xb0b0b0, 3.0, 0.91, 5.82);
    this.simple('ktap', ktap, 'Kitchen tap');
    this.simple('glass', this.cyl(0.045, 0.13, new THREE.MeshStandardMaterial({ color: 0xbfe4ee, transparent: true, opacity: 0.55, roughness: 0.1 }), 2.45, 0.91, 5.5), () => (this.game.story.flags.glass ? 'The glass' : 'Fill a glass of water'));
    this.windowPane('win_kit', 3.2, 1.6, 5.9, Math.PI);
    this.cabinet('cupboard', 4.55, 0.08, 5.27, 0.75, 0.72, Math.PI, 0x7a705e, 'cupboard');
    // fridge: hollow shell, freezer on top
    const white = this.mat(0xd8d8d0, 0.35);
    this.box(0.75, 1.85, 0.06, white, 5.95, 0, 5.87);
    for (const dx of [-0.355, 0.355]) this.box(0.04, 1.85, 0.68, white, 5.95 + dx, 0, 5.55);
    for (const y of [0, 1.22, 1.81]) this.box(0.75, 0.04, 0.68, white, 5.95, y, 5.55);
    this.colliders.push({ x0: 5.55, x1: 6.35, z0: 5.15, z1: 5.9, y0: 0, y1: 1.85 });
    this.cabinet('fridge', 5.95, 0.03, 5.17, 0.75, 1.18, Math.PI, 0xd4d4cc, 'refrigerator');
    this.cabinet('freezer', 5.95, 1.25, 5.17, 0.75, 0.57, Math.PI, 0xd4d4cc, 'freezer');
    this.pickup('basementkey', new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.14), new THREE.MeshStandardMaterial({ color: 0xbfe0ea, transparent: true, opacity: 0.75, roughness: 0.1 })), 5.95, 1.31, 5.4, 'Take the block of ice');
    this.note('fridgenote', 5.57, 1.42, 5.3, 'Read the list', {}).rotation.z = Math.PI / 2;
    this.box(1.1, 0.05, 1.5, 0x5a3f2a, 3.6, 0.72, 2.0, { solid: true });
    for (const [dx, dz] of [[-0.48, -0.68], [0.48, -0.68], [-0.48, 0.68], [0.48, 0.68]]) this.box(0.06, 0.72, 0.06, 0x3d2c1f, 3.6 + dx, 0, 2.0 + dz);
    for (const [cx, cz] of [[2.75, 2.0], [4.45, 1.7]]) { this.box(0.42, 0.05, 0.42, 0x4a3626, cx, 0.45, cz); this.box(0.05, 0.5, 0.42, 0x4a3626, cx + (cx < 3.6 ? -0.2 : 0.2), 0.45, cz); this.box(0.36, 0.45, 0.36, 0x2f2218, cx, 0, cz, { solid: true }); }
    this.simple('plates', this.cyl(0.14, 0.02, 0xe4e0d4, 3.3, 0.77, 2.3), 'The second plate');
    this.cyl(0.14, 0.02, 0xe4e0d4, 3.9, 0.77, 1.7);
    this.note('phonebill', 3.7, 0.775, 2.35, 'Read the phone bill', {});
    const wphone = this.box(0.14, 0.28, 0.08, 0x8a2a22, 2.2, 1.25, -1.37);
    this.simple('wallphone', wphone, 'Wall telephone');
    this.note('calendar', 6.4, 1.6, 4.0, 'Read the calendar').rotation.z = Math.PI / 2;
    this.switchPlate('kitchen', 1.29, 1.25, 2.35, Math.PI / 2);
    this.ceilingLight('kitchen', 3.8, 2.4, { intensity: 5, color: 0xfff0d0, on: true });

    // ---- garage ----
    this.box(2.0, 0.55, 3.6, 0x27333d, 9.4, 0.28, 2.3, { solid: true });
    this.box(1.8, 0.55, 1.8, 0x1c262e, 9.4, 0.83, 2.5);
    for (const [dx, dz] of [[-1, -1.3], [1, -1.3], [-1, 1.3], [1, 1.3]]) { const w = this.cyl(0.3, 0.22, 0x0c0c0c, 9.4 + dx, 0, 2.3 + dz); w.rotation.z = Math.PI / 2; w.position.y = 0.3; }
    this.cabinet('glovebox', 8.2, 0.62, 1.2, 0.45, 0.2, -Math.PI / 2, 0x35434f, 'glovebox');
    this.note('halfphoto', 8.3, 0.66, 1.2, 'Take torn photograph').scale.set(0.7, 1, 0.5);
    this.box(0.5, 0.04, 1.8, 0x5a4a34, 11.1, 1.0, -0.4); this.box(0.5, 0.04, 1.8, 0x5a4a34, 11.1, 1.6, -0.4);
    this.pickup('detector', new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 18), this.mat(0xe8e4d8, 0.5)), 11.05, 1.07, -0.2, 'Take CO detector');
    for (let i = 0; i < 3; i++) this.box(0.35, 0.3, 0.4, 0x8a6f4a, 11.05, 1.64, -1 + i * 0.55);
    this.simple('tools', this.box(1.6, 0.9, 0.5, 0x54432e, 7.7, 0, 5.6, { solid: true }), 'Workbench');
    this.ceilingLight('garage', 8.2, 2.2, { intensity: 5, color: 0xcfe0e8, on: false });
    this.switchPlate('garage', 6.59, 1.25, 2.85, Math.PI / 2);

    // ---- storage ----
    this.cabinet('stocab', 3.9, 0.02, -4.02, 0.7, 1.5, 0, 0x5a5348, 'metal cabinet');
    for (const dx of [-0.37, 0.37]) this.box(0.04, 1.55, 0.36, 0x4a443a, 3.9 + dx, 0, -4.22, { solid: true });
    this.box(0.78, 0.04, 0.36, 0x4a443a, 3.9, 1.55, -4.22); this.box(0.74, 0.03, 0.34, 0x4a443a, 3.9, 0.7, -4.22);
    this.note('tape2', 3.9, 0.75, -4.2, 'Pick up cassette', { color: 0x26262c });
    this.box(0.6, 0.55, 0.6, 0x8a6f4a, 2.0, 0, -4.05, { solid: true });
    this.box(0.55, 0.45, 0.55, 0x7a6040, 2.0, 0.56, -4.05);
    this.note('drawing', 2.0, 1.02, -4.05, "Take the child's drawing");
    this.box(0.7, 0.6, 0.6, 0x8a6f4a, 2.1, 0, -1.95, { solid: true });
    this.simple('boxes', this.box(0.65, 0.5, 0.55, 0x9a7c52, 2.1, 0.61, -1.95), 'Box marked KEEP');
    // the shelf hiding the passage
    const shelf = new THREE.Group(); shelf.position.set(4.3, 0, -3); this.scene.add(shelf);
    for (const y of [0.05, 0.7, 1.35, 2.0]) this.box(0.22, 0.05, 1.25, 0x4a3626, 0, y, 0, { parent: shelf });
    for (const z of [-0.6, 0.6]) this.box(0.22, 2.1, 0.05, 0x4a3626, 0, 0, z, { parent: shelf });
    this.box(0.04, 2.1, 1.25, 0x2f2218, 0.09, 0, 0, { parent: shelf });
    for (let i = 0; i < 5; i++) this.box(0.18, 0.2 + (i % 3) * 0.08, 0.16, [0x8a6f4a, 0x55606a, 0x6b4a3a][i % 3], -0.02, i < 3 ? 0.75 : 1.4, -0.4 + (i % 3) * 0.35 + (i > 2 ? 0.2 : 0), { parent: shelf });
    const shelfCol = { x0: 4.18, x1: 4.52, z0: -3.65, z1: -2.35, y0: 0, y1: 2.15 };
    this.colliders.push(shelfCol);
    this.props.shelf = { group: shelf, col: shelfCol, open: false };
    this.interact('shelf', shelf, 'Heavy shelving unit');
    this.ceilingLight('storage', 2.8, -3, { intensity: 3.2, on: false, dist: 5 });
    this.switchPlate('storage', 1.29, 1.25, -2.25, Math.PI / 2);

    // ---- backyard ----
    for (const [x, z, w, d] of [[-7, 10, 0.1, 8], [11.5, 10, 0.1, 8], [2.25, 14, 18.5, 0.1]]) this.box(w, 1.9, d, this.texMat(surface.wood('#3a3128'), 5, 1), x, 0, z, { solid: true, sight: true });
    this.cyl(0.22, 2.6, 0x2c2018, -4.5, 0, 11);
    this.colliders.push({ x0: -4.75, x1: -4.25, z0: 10.75, z1: 11.25, y0: 0, y1: 2.6 });
    for (let i = 0; i < 7; i++) { const b = this.cyl(0.04, 1.4, 0x2c2018, -4.5 + Math.sin(i * 2.4) * 0.45, 2.1 + (i % 3) * 0.3, 11 + Math.cos(i * 2.4) * 0.45); b.rotation.set(Math.cos(i * 2.4) * 0.9, 0, -Math.sin(i * 2.4) * 0.9); }
    this.box(0.02, 1.3, 0.02, 0x777060, -3.9, 1.3, 11.2);
    const swing = this.box(0.45, 0.06, 0.2, 0x5a3f2a, -3.9, 1.25, 11.2); this.props.swing = swing;
    this.simple('swing', swing, 'The swing');
    this.box(0.5, 0.06, 0.35, 0x6b6a64, 4, 0, 11.5);
    this.simple('stone', this.box(0.42, 0.5, 0.12, 0x77756e, 4, 0.06, 11.65, { solid: true }), 'Small flat stone');
    const moon = new THREE.DirectionalLight(0x6a80b0, 0.0); this.scene.add(moon);
    this.game.lighting.add('porch', { x: 0.9, y: 2.3, z: 6.6, color: 0x9ab4e8, intensity: 7, on: true, dist: 14 });
    this.game.lighting.add('moon', { x: -2, y: 3.6, z: 10.8, color: 0x8298d0, intensity: 9, on: true, dist: 16 });

    this.buildHidden();
    this.buildOther(M);
    this.buildFragments();
  }

  buildHidden() {
    this.box(0.8, 0.05, 1.4, 0x3d2c1f, 7.45, 0.7, -3.4, { solid: true });
    this.note('herletter', 7.3, 0.755, -3.0, 'Read the letter');
    this.frame('frame_hidden', 7.89, 1.5, -3.4, -Math.PI / 2, 'empty', 'The empty frame', 0.6);
    this.lamp('hidlamp', 7.55, 1.08, -3.95, { intensity: 3.6, color: 0xc98a9a, on: true, dist: 6 });
    this.box(0.5, 0.45, 0.5, 0x2f2218, 6.6, 0, -3.3);
    const d = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.12, 0.07), this.texMat(surface.wood('#2a1a14'), 0.6, 1.4));
    d.position.set(6.2, 1.06, -5.9); d.castShadow = true; this.scene.add(d);
    this.box(0.07, 0.07, 0.06, 0xb59a58, 6.55, 1.0, -5.84);
    this.simple('farDoor', d, 'A door that cannot fit here');
  }

  buildOther(M) {
    const C = '#8a8474', D = '#566a70';
    // the long hall: x 40, z 14 (entrance) to -16 (her room)
    this.floor(38.8, 41.2, -16, 14, this.texMat(surface.wood('#47301f'), 2, 14));
    this.wall('z', 38.8, -16, 14, C, C);
    this.wall('z', 41.2, -16, 14, C, C);
    this.wall('x', 14, 38.8, 41.2, C, C);
    const doorMat = this.texMat(surface.wood('#5a3d28'), 0.6, 1.4);
    for (let z = 11; z > -15; z -= 4) {
      for (const [x, s] of [[38.9, 1], [41.1, -1]]) {
        this.box(0.05, 2.1, 0.95, doorMat, x, 0, z);
        this.box(0.05, 0.05, 0.05, 0xb59a58, x + s * 0.04, 1.02, z + 0.3);
        this.frame(`cf${z}${s}`, x + s * 0.02, 1.55, z - 2, (s * Math.PI) / 2, 'hers', null, 0.4);
      }
    }
    for (let z = 12, i = 0; z > -16; z -= 4, i++) this.ceilingLight('corr' + i, 40, z, { intensity: 2.6, color: 0xbfe0d8, on: true, dist: 6 });
    this.simple('corridorExit', this.box(1.0, 2.1, 0.08, doorMat, 40, 0, 13.88), 'Go back');
    // her room
    this.floor(37, 43, -22, -16, M.oak);
    this.wall('x', -16, 37, 43, C, D, [{ c: 40, w: 2.4, hi: 2.4 }]);
    this.wall('x', -22, 37, 43, D, C);
    this.wall('z', 37, -22, -16, D, C);
    this.wall('z', 43, -22, -16, C, D);
    this.box(1.6, 0.55, 2.1, 0x6e2f2a, 41.9, 0, -20.8, { solid: true });
    this.box(1.2, 0.05, 0.6, 0x4f3a28, 37.8, 0.72, -20.5, { solid: true });
    this.note('herjournal', 37.8, 0.775, -20.35, "Read her journal");
    this.note('herhalf', 41.6, 0.57, -20.2, 'Take torn photograph').scale.set(0.7, 1, 0.5);
    this.mirror(40, 1.3, -21.9, 0, 0.9, 1.7);
    this.lamp('herlamp', 37.6, 1.1, -20.85, { intensity: 4, color: 0x9fd8d0, on: true });
    this.clock('herclock', 37.1, 1.8, -19, Math.PI / 2, 'Look at the clock');
    this.setClock('herclock', 2, 47);
  }

  // seven hidden scraps; which spot each uses changes between playthroughs
  buildFragments() {
    this.fragmentSpots = [
      [[-5.6, 0.03, -5.25], [-3.0, 0.03, -3.6]],
      [[1.55, 0.03, -6.9], [4.3, 0.03, -6.6]],
      [[-2.45, 0.45, 2.4], [-6.3, 0.03, 4.8]],
      [[6.3, 0.03, -1.3], [1.6, 0.03, -1.1]],
      [[11.0, 0.03, 5.6], [7.1, 0.93, 5.6]],
      [[-3.6, -2.97, -18.6], [3.7, -2.97, -15.2]],
      [[-4.0, 0.03, 11.0], [4.0, 0.58, 11.6]],
    ];
    this.fragments = this.fragmentSpots.map((s, i) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.006, 0.06), this.mat(0xe2dccb, 0.6));
      return this.pickup('frag' + i, m, ...s[0], 'Pick up a paper scrap');
    });
  }

  placeFragments(layout) { layout.forEach((k, i) => this.fragments[i].position.set(...this.fragmentSpots[i][k])); }

  setShelf(open) { this.props.shelf.open = open; this.props.shelf.col.off = open; }

  update(dt) {
    for (const d of this.doors.values()) {
      const t = d.open ? 1 : 0;
      if (d.angle !== t) {
        d.angle += Math.sign(t - d.angle) * Math.min(Math.abs(t - d.angle), dt * (d.slow ? 0.12 : 2.2));
        d.pivot.rotation.y = d.angle * 1.7 * d.swing;
      }
    }
    for (const p of Object.values(this.props)) {
      if (p.target === undefined) continue;
      p.open += (p.target - p.open) * Math.min(1, dt * 7);
      if (p.slide) p.slide.position.z = p.open * p.depth * 0.8;
      if (p.pivot) p.pivot.rotation.y = -p.open * 1.8;
    }
    const s = this.props.shelf, z = s.open ? -1.75 : -3;
    s.group.position.z += (z - s.group.position.z) * Math.min(1, dt * 1.2);
    this.props.flame.visible = !this.game.story.flags.valveOff && Math.random() > 0.05;
    for (const id of ['hallclock', 'livclock']) {
      const c = this.props[id];
      if (!c.running) continue;
      c.acc += dt;
      if (c.acc > 8) { c.acc = 0; this.setClock(id, c.m === 59 ? c.h + 1 : c.h, (c.m + 1) % 60); }
    }
  }
}
