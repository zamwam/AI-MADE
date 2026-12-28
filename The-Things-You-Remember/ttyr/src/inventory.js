// Inventory, combining, 3D item models, and the evidence journal.
import * as THREE from 'three';
import { ITEMS, RECIPES, DOCS } from './content.js';
import { paper, photo } from './textures.js';

export class Inventory {
  constructor(game) { this.game = game; this.items = []; }
  has(id) { return this.items.includes(id); }
  add(id, quiet) {
    if (this.has(id)) return;
    this.items.push(id);
    if (!quiet) { this.game.ui.toast(`Taken: ${ITEMS[id].name}`); this.game.audio.rustle(); }
  }
  remove(id) { this.items = this.items.filter((i) => i !== id); }
  combine(a, b) {
    const r = RECIPES.find(([x, y]) => (x === a && y === b) || (x === b && y === a));
    if (!r) return null;
    this.remove(a); this.remove(b); this.add(r[2]);
    this.game.story.onCombine(r[2]);
    return r[2];
  }
  // build a model for close inspection
  model(id) {
    const std = (o) => new THREE.MeshStandardMaterial(o);
    const sheet = (front, back, w = 0.6, h = 0.6) => {
      const side = std({ color: 0xcfc8b4 });
      return new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.015), [side, side, side, side, std({ map: front }), std({ map: back })]);
    };
    const doc = ITEMS[id].doc;
    if (doc) return sheet(paper(DOCS[doc].text, { size: 19 }), paper(doc === 'drawing' ? 'it counts too' : '', { size: 30 }), 0.66, 0.66);
    if (id === 'hallphoto') return sheet(photo(this.game.story.chapter >= 4 ? 'closer' : 'two'), paper(this.game.story.backText(), { size: 34, w: 512, h: 384 }), 0.68, 0.51);
    if (id === 'whole') return sheet(photo('closer'), paper('WHICH ONE OF YOU\nIS TELLING IT?', { size: 40, w: 512, h: 384 }), 0.68, 0.51);
    if (id === 'halfphoto') return sheet(photo('alone'), paper('...she says I', { size: 36 }), 0.34, 0.5);
    if (id === 'herhalf') return sheet(photo('hers'), paper('...always forget.', { size: 36 }), 0.34, 0.5);
    const g = new THREE.Group();
    const add = (geo, color, x = 0, y = 0, extra = {}) => { const m = new THREE.Mesh(geo, std({ color, roughness: 0.4, ...extra })); m.position.set(x, y, 0); g.add(m); return m; };
    if (id === 'ice') {
      add(new THREE.BoxGeometry(0.46, 0.34, 0.34), 0xbfe0ea, 0, 0, { transparent: true, opacity: 0.45, roughness: 0.05, depthWrite: false });
      add(new THREE.TorusGeometry(0.06, 0.018, 8, 16), 0xb59a58, -0.08); add(new THREE.BoxGeometry(0.2, 0.03, 0.02), 0xb59a58, 0.07);
    } else if (id === 'basementkey' || id === 'storagekey') {
      add(new THREE.TorusGeometry(0.1, 0.028, 10, 24), 0xb59a58, -0.18, 0, { metalness: 0.7 });
      add(new THREE.BoxGeometry(0.36, 0.045, 0.03), 0xb59a58, 0.09, 0, { metalness: 0.7 });
      add(new THREE.BoxGeometry(0.04, 0.09, 0.03), 0xb59a58, 0.22, -0.06, { metalness: 0.7 });
      const tag = sheet(paper(id === 'storagekey' ? 'KEEP' : 'DOWN', { size: 120 }), paper(id === 'storagekey' ? 'clock time:\nwhen it rang' : "don't", { size: 70 }), 0.18, 0.18);
      tag.position.set(-0.2, -0.22, 0); g.add(tag);
    } else if (id === 'tape1' || id === 'tape2') {
      add(new THREE.BoxGeometry(0.56, 0.36, 0.06), 0x222228);
      const label = sheet(paper(id === 'tape1' ? 'BASEMENT\nFEB' : "when you\ncan't sleep", { size: 80 }), paper('side B:\nerased', { size: 70 }), 0.4, 0.15);
      label.position.set(0, 0.07, 0.03); g.add(label);
      for (const x of [-0.12, 0.12]) add(new THREE.TorusGeometry(0.035, 0.012, 8, 16), 0xdddddd, x, -0.08).position.z = 0.035;
    } else if (id === 'battery') {
      add(new THREE.BoxGeometry(0.22, 0.36, 0.13), 0xc28b22);
      for (const x of [-0.05, 0.05]) add(new THREE.CylinderGeometry(0.028, 0.028, 0.05, 10), 0xcccccc, x, 0.2);
    } else if (id === 'detector' || id === 'armed') {
      add(new THREE.CylinderGeometry(0.28, 0.28, 0.1, 32), 0xe8e4d8).rotation.x = Math.PI / 2;
      add(new THREE.SphereGeometry(0.025, 10, 8), id === 'armed' ? 0x22ff55 : 0x333333, 0.14, 0.1, { emissive: id === 'armed' ? 0x118833 : 0 }).position.z = 0.06;
      const b = sheet(paper('CO ALARM\nDo not remove\nbattery', { size: 56 }), paper(id === 'armed' ? 'OK' : 'EMPTY', { size: 110 }), 0.22, 0.22);
      b.rotation.y = Math.PI; b.position.z = -0.06; g.add(b);
    } else {
      for (let i = 0; i < 5; i++) { const s = add(new THREE.BoxGeometry(0.2, 0.13, 0.008), 0xe2dccb, (i % 3) * 0.17 - 0.17, (i % 2) * 0.14 - 0.07); s.rotation.z = i * 0.7; }
    }
    return g;
  }
}

export const JOURNAL_CATS = { memories: 'Memories', events: 'Events', photographs: 'Photographs', messages: 'Messages', unexplained: 'Unexplained', discoveries: 'Important discoveries' };

export class Journal {
  constructor(game) { this.game = game; this.entries = []; }
  has(id) { return this.entries.some((e) => e.id === id); }
  add(id, cat, title, text, quiet) {
    if (this.has(id)) return false;
    this.entries.push({ id, cat, title, text });
    if (!quiet) this.game.ui.toast('Journal updated');
    return true;
  }
}
