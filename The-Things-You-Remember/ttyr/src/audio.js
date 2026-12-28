// Audio manager: every sound is synthesised with the Web Audio API and placed in 3D.
export class AudioManager {
  constructor() { this.ctx = null; this.loops = new Map(); this.ducked = 0; this.listener = { x: 0, y: 1.6, z: 0 }; }

  start(settings) {
    if (this.ctx) { this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const c = (this.ctx = new AC());
    this.master = c.createGain(); this.master.connect(c.destination);
    this.sfx = c.createGain(); this.sfx.connect(this.master);
    this.music = c.createGain(); this.music.connect(this.master);
    this.amb = c.createGain(); this.amb.connect(this.sfx);
    const len = c.sampleRate * 3;
    this.noiseBuf = c.createBuffer(1, len, c.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    let last = 0;
    this.brownBuf = c.createBuffer(1, len, c.sampleRate);
    const b = this.brownBuf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      d[i] = Math.random() * 2 - 1;
      last = (last + 0.02 * d[i]) / 1.02; b[i] = last * 3.5;
    }
    this.apply(settings);
    this.startBed();
  }

  apply(s) {
    if (!this.ctx) return;
    this.master.gain.value = s.master; this.sfx.gain.value = s.effects; this.music.gain.value = s.music;
  }

  suspend(on) { if (this.ctx) on ? this.ctx.suspend() : this.ctx.resume(); }

  panner(pos) {
    const p = this.ctx.createPanner();
    p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = 1.4; p.rolloffFactor = 1.1;
    this.place(p, pos);
    return p;
  }
  place(p, pos) {
    if (p.positionX) { p.positionX.value = pos.x; p.positionY.value = pos.y ?? 1.4; p.positionZ.value = pos.z; }
    else p.setPosition(pos.x, pos.y ?? 1.4, pos.z);
  }

  update(camera, dt) {
    if (!this.ctx) return;
    const l = this.ctx.listener, p = camera.position, e = camera.matrixWorld.elements;
    this.listener = p;
    const f = [-e[8], -e[9], -e[10]], u = [e[4], e[5], e[6]];
    if (l.positionX) {
      l.positionX.value = p.x; l.positionY.value = p.y; l.positionZ.value = p.z;
      l.forwardX.value = f[0]; l.forwardY.value = f[1]; l.forwardZ.value = f[2];
      l.upX.value = u[0]; l.upY.value = u[1]; l.upZ.value = u[2];
    } else { l.setPosition(p.x, p.y, p.z); l.setOrientation(...f, ...u); }
    // deliberate silence
    if (this.ducked > 0) { this.ducked -= dt; this.amb.gain.setTargetAtTime(this.ducked > 0 ? 0.0001 : 1, this.ctx.currentTime, 0.3); }
    for (const [name, lp] of this.loops) {
      if (lp.stopNear && Math.hypot(lp.pos.x - p.x, lp.pos.z - p.z) < lp.stopNear) { this.stopLoop(name); lp.onStop?.(); }
    }
  }

  silence(seconds) { this.ducked = seconds; if (this.ctx) this.amb.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.15); }

  // ---- primitives ----
  noise({ pos, type = 'lowpass', freq = 800, q = 1, gain = 0.3, attack = 0.005, dur = 0.2, delay = 0, brown = false, out, sweep }) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + delay;
    const src = c.createBufferSource(); src.buffer = brown ? this.brownBuf : this.noiseBuf;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(dur, attack + 0.01));
    src.connect(f).connect(g);
    let tail = g;
    if (pos) { tail = this.panner(pos); g.connect(tail); }
    tail.connect(out || this.sfx);
    src.start(t, Math.random() * 2); src.stop(t + dur + 0.05);
  }
  tone({ pos, type = 'sine', freq = 440, to, gain = 0.2, attack = 0.01, dur = 0.3, delay = 0, out }) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + delay;
    const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(dur, attack + 0.01));
    o.connect(g);
    let tail = g;
    if (pos) { tail = this.panner(pos); g.connect(tail); }
    tail.connect(out || this.sfx);
    o.start(t); o.stop(t + dur + 0.05);
  }

  // ---- named sounds ----
  step(pos, hard, vol = 1, delay = 0) {
    this.noise({ pos, freq: hard ? 900 : 420, gain: 0.22 * vol, dur: 0.09, delay });
    this.noise({ pos, freq: 140, gain: 0.35 * vol, dur: 0.12, delay, brown: true });
  }
  footsteps(from, to, n = 5, gap = 0.55, vol = 1.4) {
    for (let i = 0; i < n; i++) {
      const k = n > 1 ? i / (n - 1) : 0;
      this.step({ x: from.x + (to.x - from.x) * k, y: from.y ?? 0.2, z: from.z + (to.z - from.z) * k }, false, vol, i * gap);
    }
  }
  creak(pos, dur = 1.1) {
    for (let i = 0; i < 9; i++) this.tone({ pos, type: 'sawtooth', freq: 70 + Math.random() * 90, to: 55, gain: 0.05, dur: 0.12, delay: (i / 9) * dur * (0.7 + Math.random() * 0.5) });
  }
  knock(pos, n = 3, gap = 0.45) {
    for (let i = 0; i < n; i++) { this.tone({ pos, freq: 130, to: 60, gain: 0.7, dur: 0.16, delay: i * gap }); this.noise({ pos, freq: 500, gain: 0.3, dur: 0.06, delay: i * gap }); }
  }
  slam(pos) { this.noise({ pos, freq: 240, gain: 0.9, dur: 0.6, brown: true }); this.tone({ pos, freq: 80, to: 30, gain: 0.6, dur: 0.5 }); }
  click(pos) { this.noise({ pos, type: 'highpass', freq: 2500, gain: 0.18, dur: 0.03 }); }
  rustle(pos) { this.noise({ pos, type: 'bandpass', freq: 2600, q: 0.6, gain: 0.12, attack: 0.1, dur: 0.5 }); }
  pipes(pos) { for (let i = 0; i < 4; i++) this.tone({ pos, type: 'triangle', freq: 190 + Math.random() * 30, to: 150, gain: 0.3, dur: 0.25, delay: i * (0.3 + Math.random() * 0.4) }); }
  breath(pos, vol = 1) {
    this.noise({ pos, type: 'bandpass', freq: 500, q: 1.4, gain: 0.2 * vol, attack: 0.7, dur: 1.3 });
    this.noise({ pos, type: 'bandpass', freq: 330, q: 1.6, gain: 0.26 * vol, attack: 0.3, dur: 1.6, delay: 1.5 });
  }
  whisper(pos, syllables = 7) {
    let t = 0;
    for (let i = 0; i < syllables; i++) {
      const d = 0.09 + Math.random() * 0.18;
      this.noise({ pos, type: 'bandpass', freq: 1500 + Math.random() * 2200, q: 5, gain: 0.3, attack: d * 0.4, dur: d, delay: t });
      t += d + Math.random() * 0.09;
    }
  }
  murmur(pos, syllables = 12, pitch = 150) {
    let t = 0;
    for (let i = 0; i < syllables; i++) {
      const d = 0.1 + Math.random() * 0.16;
      const f = pitch * (0.85 + Math.random() * 0.35);
      this.tone({ pos, type: 'sawtooth', freq: f, to: f * 0.9, gain: 0.035, attack: 0.04, dur: d, delay: t });
      this.noise({ pos, type: 'bandpass', freq: 420 + Math.random() * 500, q: 4, gain: 0.14, attack: 0.04, dur: d, delay: t });
      t += d * (i % 5 === 4 ? 2.4 : 1.05);
    }
  }
  ring(pos, times = 1) {
    for (let r = 0; r < times; r++) for (let i = 0; i < 16; i++) {
      const delay = r * 2.6 + i * 0.05;
      this.tone({ pos, type: 'square', freq: i % 2 ? 1180 : 1400, gain: 0.06, dur: 0.05, delay });
    }
  }
  beep(pos, n = 3) { for (let i = 0; i < n; i++) this.tone({ pos, type: 'square', freq: 3100, gain: 0.14, dur: 0.22, delay: i * 0.38 }); }
  heartbeat(vol = 1) { this.tone({ freq: 55, to: 35, gain: 0.5 * vol, dur: 0.18 }); this.tone({ freq: 48, to: 32, gain: 0.35 * vol, dur: 0.2, delay: 0.26 }); }
  swell() {
    for (const f of [41, 43.6, 61.7]) this.tone({ type: 'sawtooth', freq: f, gain: 0.09, attack: 2.2, dur: 4.5, out: this.music });
    this.noise({ type: 'bandpass', freq: 200, sweep: 3200, q: 8, gain: 0.08, attack: 2.4, dur: 3, out: this.music });
  }

  // ---- loops ----
  loop(name, pos, { kind = 'hum', gain = 0.1, stopNear = 0, onStop, out } = {}) {
    if (!this.ctx || this.loops.has(name)) return;
    const c = this.ctx, g = c.createGain(), nodes = [];
    g.gain.value = gain;
    if (kind === 'hum') {
      for (const [f, a] of [[60, 1], [120, 0.5], [2400, 0.02]]) {
        const o = c.createOscillator(), og = c.createGain(); o.frequency.value = f; og.gain.value = a; o.connect(og).connect(g); nodes.push(o);
      }
    } else {
      const s = c.createBufferSource(); s.buffer = kind === 'rumble' ? this.brownBuf : this.noiseBuf; s.loop = true;
      const f = c.createBiquadFilter();
      f.type = kind === 'static' ? 'bandpass' : 'lowpass';
      f.frequency.value = kind === 'static' ? 2200 : kind === 'wind' ? 380 : 160;
      f.Q.value = kind === 'wind' ? 3 : 0.7;
      s.connect(f).connect(g); nodes.push(s);
      if (kind === 'wind' || kind === 'static') {
        const lfo = c.createOscillator(), lg = c.createGain();
        lfo.frequency.value = kind === 'wind' ? 0.11 : 1.7; lg.gain.value = kind === 'wind' ? 180 : 900;
        lfo.connect(lg).connect(f.frequency); nodes.push(lfo);
      }
    }
    let tail = g;
    if (pos) { tail = this.panner(pos); g.connect(tail); }
    tail.connect(out || this.amb);
    nodes.forEach((n) => n.start());
    this.loops.set(name, { nodes, g, pos, stopNear, onStop });
  }
  stopLoop(name) {
    const l = this.loops.get(name); if (!l) return;
    l.g.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
    l.nodes.forEach((n) => n.stop(this.ctx.currentTime + 0.4));
    this.loops.delete(name);
  }
  startBed() {
    this.loop('wind', { x: -7.5, y: 2, z: 8 }, { kind: 'wind', gain: 0.35 });
    this.loop('fridge', { x: 5.9, y: 1, z: 5.4 }, { kind: 'hum', gain: 0.05 });
    this.loop('furnace', { x: -2.6, y: -2, z: -18 }, { kind: 'rumble', gain: 0.5 });
    this.loop('lampbuzz', { x: 0, y: 2.6, z: -1 }, { kind: 'hum', gain: 0.012 });
  }
  setTension(level) {
    if (!this.ctx) return;
    if (!this.drone) {
      const c = this.ctx, g = c.createGain(); g.gain.value = 0; g.connect(this.music);
      for (const f of [36.7, 37.3, 55.1]) { const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.connect(g); o.start(); }
      this.drone = g;
    }
    this.drone.gain.setTargetAtTime(level * 0.09, this.ctx.currentTime, 6);
  }
}
