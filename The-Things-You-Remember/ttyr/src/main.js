// Game engine: renderer, session lifecycle, main loop and input.
import * as THREE from 'three';
import { Environment } from './environment.js';
import { Player } from './player.js';
import { Interaction, Inspector } from './interaction.js';
import { Inventory, Journal } from './inventory.js';
import { Distortion } from './distortion.js';
import { Director } from './director.js';
import { Entity } from './entity.js';
import { AudioManager } from './audio.js';
import { LightingManager } from './lighting.js';
import { Story } from './story.js';
import { SaveManager } from './save.js';
import { UI } from './ui.js';
import { ITEMS, FRAGMENTS } from './content.js';

class Game {
  constructor() {
    this.save = new SaveManager(this);
    this.settings = this.save.loadSettings();
    this.meta = this.save.loadMeta();
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.canvas = this.renderer.domElement;
    document.body.prepend(this.canvas);
    this.audio = new AudioManager();
    this.inspector = new Inspector(this.renderer);
    this.ui = new UI(this, document.getElementById('ui'));
    this.grain = document.getElementById('grain');
    this.timers = [];
    this.playing = false; this.ended = false;
    this.layout = [0, 0, 0, 0, 0, 0, 0];
    this.bind();
    this.toMenu();
    let last = performance.now();
    this.renderer.setAnimationLoop((now) => {
      const dt = Math.min(0.05, Math.max(0, now - last) / 1000); last = now;
      this.frame(dt);
    });
  }

  // build a brand-new world
  build(layout) {
    this.ui.closeAll();
    this.disposeScene();
    for (const name of [...this.audio.loops.keys()]) if (!['wind', 'fridge', 'furnace', 'lampbuzz'].includes(name)) this.audio.stopLoop(name);
    if (this.audio.ctx && !this.audio.loops.has('furnace')) this.audio.loop('furnace', { x: -2.6, y: -2, z: -18 }, { kind: 'rumble', gain: 0.5 });
    this.audio.ducked = 0.01;
    this.timers = []; this.ended = false;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x05070b);
    this.scene.fog = new THREE.FogExp2(0x07080b, 0.035);
    this.camera = new THREE.PerspectiveCamera(72, 1, 0.05, 80);
    this.scene.add(this.camera);
    this.layout = layout || Array.from({ length: 7 }, () => Math.floor(Math.random() * 2));
    this.lighting = new LightingManager(this.scene, this.camera);
    this.story = new Story(this);
    this.inventory = new Inventory(this);
    this.journal = new Journal(this);
    this.entity = new Entity(this);
    this.env = new Environment(this);
    this.env.placeFragments(this.layout);
    this.player = new Player(this, this.camera);
    this.interaction = new Interaction(this);
    this.distortion = new Distortion(this);
    this.director = new Director(this);
    this.applySettings();
    this.resize();
  }
  disposeScene() {
    if (!this.scene) return;
    this.story.tvTarget?.dispose();
    this.env.mirrors.forEach((m) => m.dispose());
    this.scene.traverse((o) => {
      o.geometry?.dispose();
      [].concat(o.material || []).forEach((m) => { m.map?.dispose(); m.dispose(); });
      o.shadow?.map?.dispose();
    });
  }

  toMenu() {
    this.playing = false;
    this.releaseLock();
    this.build();
    this.ui.mainMenu();
    this.menuTime = 0;
  }
  startPlaying() {
    this.audio.start(this.settings);
    this.playing = true;
    this.ui.closeAll();
    this.ui.showHud(true);
    this.requestLock();
  }
  newGame() {
    this.build();
    this.save.clearRun();
    this.startPlaying();
    for (const i of this.meta.fragments) {      // evidence you already found stays found
      this.env.setEnabled('frag' + i, false);
      this.inventory.add('fragments', true);
      this.journal.add('f' + i, 'discoveries', 'Paper scrap', FRAGMENTS[i], true);
    }
    this.story.begin();
    this.save.autosave();
  }
  restoreFrom(s) {
    this.build(s.layout);
    this.startPlaying();
    this.save.apply(s);
    if (this.meta.fragments.length) this.inventory.add('fragments', true);
  }
  continueGame() { const s = this.save.loadRun(); if (s) this.restoreFrom(s); }
  loadChapter(n) { const s = this.meta.snapshots[n]; if (s) { this.restoreFrom(s); this.save.autosave(); } }

  after(seconds, fn) { this.timers.push({ t: seconds, fn }); }

  ending(id) {
    if (this.ended) return;
    this.ended = true; this.playing = false; this.timers = [];
    if (!this.meta.endings.includes(id)) this.meta.endings.push(id);
    else this.meta.endings.push(...this.meta.endings.splice(this.meta.endings.indexOf(id), 1));
    this.meta.plays++;
    this.save.saveMeta();
    this.save.clearRun();
    this.releaseLock();
    this.audio.stopLoop('radio'); this.audio.stopLoop('hiss'); this.audio.stopLoop('tvstatic');
    this.audio.silence(6);
    this.ui.ending(id);
  }

  // ---- settings / window ----
  applySettings() {
    const s = this.settings;
    this.audio.apply(s);
    this.renderer.toneMappingExposure = 1.15 * s.brightness;
    this.lighting?.setShadows(s.quality);
    this.pixelRatio = Math.min(window.devicePixelRatio, s.quality === 'high' ? 1.5 : 1) * s.resolution;
    this.grain.style.display = s.motion ? 'block' : 'none';
    this.resize();
  }
  resize() {
    if (!this.camera) return;
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setPixelRatio(this.pixelRatio || 1);
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }
  async toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else {
        await document.documentElement.requestFullscreen();
        // lets Ctrl+W crouch-walk without closing the tab (Chromium, fullscreen only)
        await navigator.keyboard?.lock?.(['ControlLeft', 'ControlRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD']);
      }
    } catch { this.ui.toast('Fullscreen is not available here.'); }
  }
  requestLock() {
    if (!this.playing) return;
    try { this.canvas.requestPointerLock()?.catch?.(() => {}); } catch { /* needs a click */ }
  }
  releaseLock() { if (document.pointerLockElement) { this.expectUnlock = true; document.exitPointerLock(); } }

  bind() {
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('beforeunload', (e) => { if (this.playing) { e.preventDefault(); e.returnValue = ''; } });
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement) {
        // lock requests resolve late: never keep the cursor captured under a menu
        if (!this.playing || this.ui.blocking) this.releaseLock();
        return;
      }
      if (this.expectUnlock) { this.expectUnlock = false; return; }
      if (this.playing && !this.ui.blocking) this.ui.pause();
    });
    this.canvas.addEventListener('click', () => { if (this.playing && !this.ui.blocking) this.requestLock(); });
    let drag = false;
    window.addEventListener('mousedown', (e) => (drag = e.target.tagName !== 'BUTTON'));
    window.addEventListener('mouseup', () => (drag = false));
    window.addEventListener('mousemove', (e) => {
      if (this.inspector.obj && drag) return this.inspector.rotate(e.movementX, e.movementY);
      if (!this.playing || this.ui.blocking) return;
      if (document.pointerLockElement || drag) this.player.look(e.movementX, e.movementY);
    });
    window.addEventListener('wheel', (e) => this.inspector.wheel(e.deltaY), { passive: true });
    window.addEventListener('keyup', (e) => this.player?.keys.delete(e.code));
    window.addEventListener('blur', () => this.player?.keys.clear());
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' && e.target.type !== 'range' && e.code !== 'Escape') return;
      if (this.playing && (e.code === 'Tab' || e.code === 'Space' || (e.ctrlKey && e.code !== 'F5'))) e.preventDefault();
      if (e.repeat) return;
      const top = this.ui.stack.at(-1);
      if (top) {
        if (top.closable && (e.code === 'Escape' || e.code === 'KeyE' || (e.code === 'Tab' && top.wrap.classList.contains('notebook')))) { e.preventDefault(); this.ui.close(top); }
        return;
      }
      if (!this.playing) return;
      this.player.keys.add(e.code);
      if (e.code === 'KeyE') this.interaction.use();
      if (e.code === 'KeyF') { this.lighting.flashOn = !this.lighting.flashOn; this.audio.click(); }
      if (e.code === 'Tab' || e.code === 'KeyI') this.ui.notebook('inventory');
      if (e.code === 'KeyJ') this.ui.notebook('journal');
      if (e.code === 'Escape' || e.code === 'KeyP') this.ui.pause();
    });
  }

  // ---- loop ----
  update(dt) {
    for (const t of [...this.timers]) {
      if (!this.timers.includes(t)) continue;
      t.t -= dt;
      if (t.t <= 0) { this.timers.splice(this.timers.indexOf(t), 1); t.fn(); }
    }
    this.player.update(dt);
    this.env.update(dt);
    this.story.update(dt);
    if (this.ended) return;
    this.director.update(dt);
    this.entity.update(dt);
    this.camera.updateMatrixWorld();
    this.audio.update(this.camera, dt);
    this.interaction.update(this.camera);
    this.saveClock = (this.saveClock || 0) + dt;
    if (this.saveClock > 45 && !this.entity.active && !this.story.flags.scripted) { this.saveClock = 0; this.save.autosave(); }
  }

  frame(dt) {
    if (this.playing) {
      if (!this.ui.blocking) this.update(dt);
      else this.player.keys.clear();
      this.ui.lockEl.style.display = !document.pointerLockElement && !this.ui.blocking ? 'block' : 'none';
    } else if (!this.ended) {
      // menu backdrop: slow drift down the hallway
      this.menuTime = (this.menuTime || 0) + dt;
      this.camera.position.set(Math.sin(this.menuTime * 0.13) * 0.3, 1.6, 4.6);
      this.camera.rotation.set(-0.04, Math.sin(this.menuTime * 0.09) * 0.13, 0, 'YXZ');
    }
    this.lighting.update(dt, this.camera.position);
    for (const m of this.env.mirrors) m.visible = m.position.distanceTo(this.camera.position) < 6.5;
    if (this.playing) this.story.renderTV();
    this.renderer.render(this.scene, this.camera);
    this.inspector.render(window.innerWidth / window.innerHeight);
    // subtle visual distortion while it is in view
    const warped = this.settings.motion && this.playing && this.entity.active && this.entity.seenFor > 0;
    if (warped !== this.warped) { this.warped = warped; this.canvas.style.filter = warped ? 'saturate(0.35) contrast(1.25) blur(0.6px)' : ''; }
  }
}

window.__game = new Game();
window.__ITEMS = ITEMS;
