// Reality distortion manager. A registry of anomalies in five categories:
// A environmental, B visual, C auditory, D narrative, E interactive.
// Each entry: when it may happen (min chapter, where, unseen requirement), how often, and what it does.
import * as THREE from 'three';
import { roomAt } from './config.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

export class Distortion {
  constructor(game) {
    this.game = game;
    this.history = [];   // {id, chapter, room}
    this.moved = [];     // persistent changes, re-applied on load
    this.registry = this.define();
  }
  count(id) { return this.history.filter((h) => h.id === id).length; }

  eligible(a, room) {
    const g = this.game, ch = g.story.chapter;
    if (ch < a.ch || this.count(a.id) >= (a.max ?? 1)) return false;
    if (this.history.slice(-5).some((h) => h.id === a.id)) return false;
    if (a.near && !a.near.includes(room)) return false;
    if (a.away && a.away.includes(room)) return false;
    if (a.unseen && g.entity.visibleToPlayer(V(...a.unseen))) return false;
    if (a.when && !a.when()) return false;
    return true;
  }
  run(a) {
    this.history.push({ id: a.id, chapter: this.game.story.chapter, room: roomAt(this.game.player.pos.x, this.game.player.pos.z) });
    a.run(a.variant?.() ?? 0);
  }
  trigger(id) { const a = this.registry.find((r) => r.id === id); if (a) this.run(a); return !!a; }
  persist(change) { this.moved.push(change); this.apply(change); }
  apply(c) {
    const env = this.game.env;
    if (c[0] === 'photo') env.setPhoto(c[1], c[2]);
    if (c[0] === 'clock') { env.setClock(c[1], c[2], c[3]); env.props[c[1]].running = false; }
    if (c[0] === 'shift') env.props[c[1]].group.position.set(...c[2]);
    if (c[0] === 'tilt') env.props[c[1]].group.rotation.z = c[2];
    if (c[0] === 'chair') this.spawnChair(c[1], c[2]);
    if (c[0] === 'handprint') env.props[c[1]].glass.material.emissive.setHex(0x33425a);
    if (c[0] === 'writing') this.spawnWriting(...c.slice(1));
    if (c[0] === 'light') this.game.lighting.set(c[1], c[2]);
  }
  restore(history, moved) { this.history = history || []; this.moved = []; (moved || []).forEach((c) => this.persist(c)); }

  spawnChair(x, z) {
    const env = this.game.env;
    env.box(0.42, 0.05, 0.42, 0x4a3626, x, 0.45, z); env.box(0.42, 0.55, 0.05, 0x4a3626, x, 0.45, z + 0.2);
    for (const dx of [-0.17, 0.17]) for (const dz of [-0.17, 0.17]) env.box(0.04, 0.45, 0.04, 0x3d2c1f, x + dx, 0, z + dz);
  }
  spawnWriting(x, y, z, ry, text) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128;
    const g = c.getContext('2d'); g.fillStyle = 'rgba(25,8,6,0.9)'; g.font = 'italic 46px Georgia'; g.textAlign = 'center';
    g.fillText(text, 256, 78);
    const t = new THREE.CanvasTexture(c);
    this.game.env.plane(1.5, 0.375, new THREE.MeshStandardMaterial({ map: t, transparent: true }), x, y, z, ry);
  }

  sighting(points, opts) {
    const at = this.game.entity.spot(points, false);
    if (at) this.game.entity.appear(at, opts);
  }

  define() {
    const g = this.game;
    const au = () => g.audio, env = () => g.env;
    const log = (id, title, text) => g.journal.add('x_' + id, 'unexplained', title, text);
    const p = () => g.player.pos;
    const behind = (d, y = 1.3) => { const f = g.player.forward(); return { x: p().x - f.x * d, y: p().y + y, z: p().z - f.z * d }; };
    const rnd = (n) => () => Math.floor(Math.random() * n);

    return [
      // ---- C: auditory ----
      { id: 'steps_hall', cat: 'C', ch: 2, max: 3, away: ['hallway'], variant: rnd(2), run: (v) => au().footsteps(v ? { x: 0, z: -7 } : { x: 0, z: 5 }, v ? { x: 0, z: 2 } : { x: 0, z: -4 }, 8, 0.62, 2.2) },
      { id: 'door_far', cat: 'C', ch: 2, max: 2, run: () => au().slam(p().z < -1 ? { x: 6.5, z: 2 } : { x: -1.2, z: -5.5 }) },
      { id: 'pipes', cat: 'C', ch: 1, max: 4, run: () => au().pipes({ x: 2.5, y: 0.5, z: -7 }) },
      { id: 'voices', cat: 'C', ch: 2, max: 2, away: ['kitchen'], run: () => { au().murmur({ x: 3.6, y: 1.2, z: 2 }, 16, 190); au().murmur({ x: 3.0, y: 1.2, z: 1.4 }, 7, 120); g.ui.subtitle('[Two people talking quietly in the kitchen]'); } },
      { id: 'knock_below', cat: 'C', ch: 2, max: 2, away: ['basement'], run: () => { au().knock({ x: 0, y: -1.5, z: -10 }, 3, 0.7); g.ui.subtitle('[Three knocks, from under the floor]'); } },
      { id: 'knock_closet', cat: 'C', ch: 4, near: ['bedroom'], unseen: [-5.3, 1, -4.2], run: () => { au().knock({ x: -5.6, y: 1.2, z: -4.2 }, 2, 0.3); g.ui.subtitle('[Knocking. From inside the closet.]'); log('closet', 'The closet', 'Something knocked from the inside.'); } },
      { id: 'breath', cat: 'C', ch: 3, max: 3, when: () => g.player.stillFor > 2.5, run: () => { au().silence(6); au().breath(behind(0.55, 1.75), 1.6); g.ui.subtitle('[Breathing, just behind your ear]'); } },
      { id: 'whisper', cat: 'C', ch: 3, max: 3, run: () => { au().whisper(behind(1.4, 1.6), 9); g.ui.subtitle('[A whisper: "...you left it ringing..."]'); } },
      { id: 'silence', cat: 'C', ch: 2, max: 3, run: () => au().silence(14) },
      { id: 'follow_steps', cat: 'C', ch: 3, max: 3, when: () => g.player.stillFor < 0.3, run: () => { g.story.echoArmed = true; } },
      { id: 'lure_basement', cat: 'C', ch: 2, max: 2, away: ['basement'], when: () => g.director.avoids('basement'), run: () => { au().murmur({ x: 2, y: -2, z: -15 }, 10, 230); au().creak({ x: 0, y: -1, z: -10 }, 2); g.ui.subtitle('[Downstairs, someone is humming]'); } },
      { id: 'hum_stops', cat: 'C', ch: 3, max: 2, away: ['bathroom'], run: () => au().loop('humming', { x: 3.8, y: 1.2, z: -6 }, { kind: 'static', gain: 0.07, stopNear: 2.6, onStop: () => au().creak({ x: 3.5, y: 0.6, z: -7.5 }) }) },

      // ---- A: environmental ----
      { id: 'clock_wrong', cat: 'A', ch: 2, unseen: [-2.2, 1.9, -2.9], run: () => this.persist(['clock', 'livclock', 2, 47]) },
      { id: 'light_off', cat: 'A', ch: 2, max: 3, away: ['kitchen'], unseen: [3.8, 2.4, 2.4], when: () => g.lighting.isOn('kitchen') && !(g.story.flags.tape2 && !g.story.flags.shelf), run: () => { g.lighting.set('kitchen', false); au().click({ x: 1.3, y: 1.2, z: 2.3 }); } },
      { id: 'frame_tilt', cat: 'A', ch: 2, unseen: [1.1, 1.55, -0.6], run: () => this.persist(['tilt', 'frame_hall2', 0.13]) },
      { id: 'door_shift', cat: 'A', ch: 2, max: 3, unseen: [-1.2, 1.1, 1], when: () => !env().doors.get('door_living').open, run: () => env().setDoor('door_living', true) },
      { id: 'door_slow', cat: 'A', ch: 3, max: 2, near: ['hallway'], when: () => !env().doors.get('door_bathroom').open, run: () => { const d = env().doors.get('door_bathroom'); d.slow = true; env().setDoor('door_bathroom', true); au().creak(d.pos, 6); g.after(9, () => (d.slow = false)); } },
      { id: 'extra_chair', cat: 'A', ch: 3, away: ['kitchen'], unseen: [3.6, 0.6, 0.9], run: () => { this.persist(['chair', 3.55, 0.95]); au().creak({ x: 3.6, y: 0.2, z: 1 }, 0.5); } },
      { id: 'aged', cat: 'A', ch: 4, away: ['living'], unseen: [-6.9, 1.8, 1.6], run: () => this.persist(['photo', 'frame_living', 'empty']) },

      // ---- B: visual ----
      { id: 'peek_hall', cat: 'B', ch: 2, max: 3, near: ['hallway', 'living', 'kitchen', 'bedroom'], when: () => g.director.sightingReady(), run: () => this.sighting([[0, -7.5], [0.6, 5.3], [0, -10.5]], { hold: 0.45 }) },
      { id: 'yard', cat: 'B', ch: 2, max: 2, near: ['kitchen', 'living'], when: () => g.director.sightingReady(), run: () => this.sighting([[3.2, 7.6], [-4, 7.8]], { hold: 1.3, life: 80, silent: true }) },
      { id: 'mirror', cat: 'B', ch: 2, max: 3, near: ['bathroom', 'herroom'], run: () => { g.entity.haunt(14); log('mirror', 'The mirror', 'In the mirror it stood behind me. The room behind me was empty.'); } },
      { id: 'cellar_figure', cat: 'B', ch: 3, max: 2, near: ['basement'], when: () => g.director.sightingReady(), run: () => this.sighting([[-3, -17.5], [3, -13], [-3.2, -12.8]], { hold: 0.7 }) },
      { id: 'room_figure', cat: 'B', ch: 3, max: 3, when: () => g.director.sightingReady(), run: () => this.sighting([[-5.2, -5.6], [-5.8, 4.8], [5.2, 0], [2.2, -7], [10, -0.8], [0, 4.8], [0, -6.5]], { hold: 0.6 }) },
      { id: 'window_face', cat: 'B', ch: 4, near: ['bedroom', 'living'], when: () => g.director.sightingReady(), run: () => { this.persist(['handprint', p().z < -3 ? 'win_bed' : 'win_liv']); au().knock(p().z < -3 ? { x: -6, z: -6.1 } : { x: -4, z: 6 }, 1); log('window', 'The window', 'One knock on the glass. A pale smear where a hand would be.'); } },
      { id: 'flash_fault', cat: 'B', ch: 3, max: 2, when: () => g.lighting.flashOn, run: () => { g.lighting.flashFault = 1.6; au().silence(7); g.after(1.5, () => { const f = g.player.forward(); const at = g.entity.spot([[p().x + f.x * 3.4, p().z + f.z * 3.4]], true); if (at && !g.player.blocked(at.x, at.z)) g.entity.appear(at, { hold: 0.35, life: 2 }); }); } },
      { id: 'flicker', cat: 'B', ch: 2, max: 5, run: () => g.lighting.flicker(p().z < -3 ? 'hall2' : 'hall', 2.5) },
      { id: 'tv_self', cat: 'B', ch: 3, max: 2, near: ['living'], run: () => g.story.tvFeed(16) },
      { id: 'tv_elsewhere', cat: 'B', ch: 2, away: ['living', 'backyard'], run: () => g.story.tvFeed(40, [-1, -1.2, -17]) },
      { id: 'swing', cat: 'B', ch: 3, max: 2, run: () => g.story.swingFor(30) },

      // ---- D: narrative ----
      { id: 'hall_photo2', cat: 'D', ch: 3, unseen: [1.1, 1.55, -0.6], run: () => this.persist(['photo', 'frame_hall2', 'blank']) },
      { id: 'bed_photo', cat: 'D', ch: 2, unseen: [-3.6, 1.65, -3.1], run: () => this.persist(['photo', 'frame_bed', 'two']) },
      { id: 'bed_photo_b', cat: 'D', ch: 4, unseen: [-3.6, 1.65, -3.1], run: () => this.persist(['photo', 'frame_bed', 'wrong']) },
      { id: 'writing', cat: 'D', ch: 4, unseen: [0, 1.5, 5.9], away: ['hallway'], run: () => { this.persist(['writing', -1.11, 1.15, 4.6, Math.PI / 2, 'you let it ring']); au().rustle({ x: -1, z: 4.6 }); } },
      { id: 'writing_bath', cat: 'D', ch: 5, unseen: [2.8, 1.8, -7.9], run: () => this.persist(['writing', 2.8, 1.6, -7.91, 0, 'that is not how it happened']) },
      { id: 'contradict', cat: 'D', ch: 3, max: 1, run: () => g.journal.add('m_contra', 'memories', 'The lake (again)', 'I remember the lake. I was alone. I remember being glad to be alone.') },

      // ---- E: interactive ----
      { id: 'wallphone_ring', cat: 'E', ch: 3, max: 2, away: ['kitchen'], run: () => g.story.ringWall() },
      { id: 'radio_on', cat: 'E', ch: 3, max: 2, away: ['living'], run: () => { g.story.setRadio(true); } },
      { id: 'drawer_open', cat: 'E', ch: 2, max: 2, away: ['bedroom'], run: () => env().setOpen('nightdrawer', true, true) },
      { id: 'cabinets', cat: 'E', ch: 4, max: 2, near: ['kitchen'], unseen: [4.55, 0.4, 5.2], run: () => { env().setOpen('cupboard', true); env().setOpen('fridge', true); env().setOpen('freezer', true); } },
      { id: 'under_bed', cat: 'E', ch: 5, near: ['bedroom'], run: () => { au().breath({ x: -4.9, y: 0.15, z: -6.6 }, 1.4); au().creak({ x: -4.9, y: 0.3, z: -6.6 }, 1.5); g.ui.subtitle('[Something shifts its weight under the bed]'); } },
    ];
  }
}
