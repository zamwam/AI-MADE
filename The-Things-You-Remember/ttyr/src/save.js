// Save manager (localStorage). Three records: the current run, meta progress
// that survives across playthroughs, and settings.
import { CONFIG } from './config.js';

const K = { run: 'ttyr.run.v1', meta: 'ttyr.meta.v1', settings: 'ttyr.settings.v1' };

const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };

export class SaveManager {
  constructor(game) { this.game = game; }
  loadSettings() { return { ...CONFIG.defaults, ...(read(K.settings) || {}) }; }
  saveSettings() { write(K.settings, this.game.settings); }
  loadMeta() { return { plays: 0, endings: [], fragments: [], snapshots: {}, ...(read(K.meta) || {}) }; }
  saveMeta() { write(K.meta, this.game.meta); }
  hasRun() { const r = read(K.run); return !!(r && r.v === 1 && r.story); }
  loadRun() { return read(K.run); }
  clearRun() { try { localStorage.removeItem(K.run); } catch { /* storage unavailable */ } }

  snapshot() {
    const g = this.game;
    const doors = {}, lights = {};
    for (const d of g.env.doors.values()) doors[d.id] = [d.open, d.locked];
    for (const f of g.lighting.fixtures.values()) lights[f.id] = f.on;
    return {
      v: 1,
      story: g.story.serialize(),
      player: { x: g.player.pos.x, z: g.player.pos.z, yaw: g.player.yaw, flash: g.lighting.flashOn },
      items: [...g.inventory.items],
      journal: g.journal.entries.map((e) => ({ ...e })),
      director: JSON.parse(JSON.stringify(g.director.serialize())),
      history: [...g.distortion.history],
      moved: [...g.distortion.moved],
      doors, lights,
      layout: [...g.layout],
    };
  }

  autosave() {
    const g = this.game;
    if (!g.playing || g.ended) return;
    const s = this.snapshot();
    const ok = write(K.run, s);
    if (s.story.chapter > 1 && !g.meta.snapshots[s.story.chapter]) g.meta.snapshots[s.story.chapter] = s;
    this.saveMeta();
    g.ui.saved(ok);
  }

  // apply a snapshot to a freshly built world
  apply(s) {
    const g = this.game;
    g.story.restore(s.story);
    g.inventory.items = [...s.items];
    g.journal.entries = s.journal.map((e) => ({ ...e }));
    g.director.reset(s.director);
    g.director.next = g.director.time + 20;
    g.distortion.restore([...s.history], s.moved);
    for (const [id, [open, locked]] of Object.entries(s.doors)) {
      const d = g.env.doors.get(id);
      d.locked = locked; g.env.setDoor(id, open, { quiet: true, instant: true });
    }
    for (const [id, on] of Object.entries(s.lights)) g.lighting.set(id, on);
    g.lighting.flashOn = !!s.player.flash;
    g.player.teleport(s.player.x, s.player.z, s.player.yaw);

    // finish anything that was mid-sequence when saved
    const F = g.story.flags;
    delete F.scripted; delete F.leaving; delete F.secretDone; delete F.stalked;
    if (F.mounted) F.alarm = true;
    g.story.sync();
    if (F.other && s.player.z <= -16) g.player.teleport(40, -17, 0);
    g.ui.objective(g.story.objective);
    g.story.checkFirst();
    g.story.checkLeave();
  }
}
