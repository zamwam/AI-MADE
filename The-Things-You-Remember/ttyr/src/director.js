// Psychological horror director. Uses only in-game behaviour: rooms visited, time spent,
// objects used, flashlight habits. It paces events: quiet, then doubt, then a sighting.
import { CONFIG, roomAt, ROOMS } from './config.js';

const D = CONFIG.director;

export class Director {
  constructor(game) { this.game = game; this.reset(); }
  reset(saved) {
    Object.assign(this, { time: 0, next: 25, visits: {}, spent: {}, uses: {}, flashTime: 0, room: 'bedroom', alone: 0, returned: null, beat: 0 }, saved || {});
  }
  serialize() {
    const { time, next, visits, spent, uses, flashTime, room, alone } = this;
    return { time, next, visits, spent, uses, flashTime, room, alone };
  }
  noteUse(id) {
    this.uses[id] = (this.uses[id] || 0) + 1;
    const g = this.game;
    // obsessive re-checking changes the thing being checked, once
    if (g.story.chapter >= 2) {
      if (id === 'frame_hall2' && this.uses[id] === 3) g.distortion.persist(['photo', 'frame_hall2', 'wrong']);
      if (id === 'frame_living' && this.uses[id] === 3) g.distortion.persist(['photo', 'frame_living', 'blank']);
      if (id === 'door_bathroom' && this.uses[id] === 6) { g.audio.knock({ x: 1.3, z: -6.2 }, 1); g.ui.subtitle('[One knock, from the other side]'); }
    }
  }
  avoids(room) { return this.game.story.chapter >= 2 && (this.spent[room] || 0) < 12; }
  sightingReady() { return this.game.entity.time - this.game.entity.lastSighting > D.sightingGap; }
  onSighting() {
    const n = this.game.entity.sightings;
    this.next = Math.max(this.next, this.time + D.calmAfterMajor);
    const room = ROOMS[this.room]?.name.toLowerCase() || 'house';
    this.game.journal.add('sight' + Math.min(n, 4), 'unexplained', ['A shape', 'Again', 'The same height', 'It knows the house'][Math.min(n, 4) - 1],
      [`Someone tall, seen from the ${room}. Gone when I looked properly.`, 'No face. A white rectangle where the face goes.', 'It tilts its head the way I do when I am trying to remember.', 'It is not chasing me. It is waiting for me to get something right.'][Math.min(n, 4) - 1]);
  }

  weight(a, room) {
    let w = 1;
    const n = this.game.distortion.count(a.id);
    w /= 1 + n * 2;
    const last = this.game.distortion.history.at(-1);
    const lastDef = last && this.game.distortion.registry.find((r) => r.id === last.id);
    if (lastDef?.cat === a.cat) w *= 0.25;                      // vary the category
    if (a.ch === this.game.story.chapter) w *= 2.2;              // new chapter, new tricks
    if (a.near?.includes(room)) w *= 2;
    if (room === 'hallway' && (this.visits.hallway || 0) > 6 && ['peek_hall', 'frame_tilt', 'writing', 'door_slow'].includes(a.id)) w *= 2.5;
    if (a.id === 'lure_basement') w *= 3;
    if (a.cat === 'B' && this.sightingReady()) w *= 1.6;
    if (a.id === 'flash_fault' && this.flashTime > this.time * 0.4) w *= 3;
    if (this.alone > 45 && a.cat === 'C') w *= 1.8;
    return w;
  }

  choose() {
    const g = this.game, room = roomAt(g.player.pos.x, g.player.pos.z);
    const list = g.distortion.registry.filter((a) => g.distortion.eligible(a, room));
    if (!list.length) return null;
    const weights = list.map((a) => this.weight(a, room));
    let r = Math.random() * weights.reduce((s, w) => s + w, 0);
    return list.find((a, i) => (r -= weights[i]) <= 0) || list.at(-1);
  }

  update(dt) {
    const g = this.game, p = g.player.pos, room = roomAt(p.x, p.z);
    this.time += dt;
    if (g.lighting.flashOn) this.flashTime += dt;
    this.spent[room] = (this.spent[room] || 0) + dt;
    if (room !== this.room) {
      this.alone = 0;
      // coming back to a familiar room may find it slightly different
      if ((this.visits[room] || 0) >= 2 && g.story.chapter >= 2 && Math.random() < 0.3) this.next = Math.min(this.next, this.time + 3);
      this.visits[room] = (this.visits[room] || 0) + 1;
      this.room = room;
    } else this.alone += dt;
    const ch = g.story.chapter;
    g.audio.setTension(Math.min(1, (ch - 1) / 5 + (g.entity.active ? 0.5 : 0)));
    if (ch >= 4 && this.alone > 20) { this.beat -= dt; if (this.beat <= 0) { this.beat = 1.15; g.audio.heartbeat(0.3); } }
    if (this.time < this.next || g.entity.active || g.story.quiet()) return;
    const a = this.choose();
    const base = D.interval[ch];
    this.next = this.time + (a ? base * (1 + (Math.random() * 2 - 1) * D.jitter) : 8);
    if (a) g.distortion.run(a);
  }
}
