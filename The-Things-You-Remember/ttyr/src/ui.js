// UI manager: menus, HUD, documents, computer, clock puzzle, inventory, journal, endings.
import { ITEMS, DOCS, EMAILS, RECORDS, ENDINGS, CHAPTERS, CREDITS, HINTS } from './content.js';
import { JOURNAL_CATS } from './inventory.js';
import { photo, paper } from './textures.js';
import * as THREE from 'three';

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };

export class UI {
  constructor(game, root) {
    this.game = game; this.root = root;
    this.hud = el('div', 'hud');
    this.cross = el('div', 'cross');
    this.promptEl = el('div', 'prompt');
    this.subEl = el('div', 'subs');
    this.toastEl = el('div', 'toast');
    this.objEl = el('div', 'objective');
    this.saveEl = el('div', 'saveicon', '● saved');
    this.lockEl = el('div', 'lockhint', 'Click to look around');
    this.card = el('div', 'card');
    this.fader = el('div', 'fader');
    this.hud.append(this.cross, this.promptEl, this.subEl, this.toastEl, this.objEl, this.saveEl, this.lockEl);
    this.layer = el('div', 'layer');
    root.append(this.hud, this.card, this.fader, this.layer);
    this.stack = []; this.queued = [];
  }

  // ---- HUD ----
  showHud(on) { this.hud.style.display = on ? 'block' : 'none'; }
  prompt(label) {
    const text = label ? (label === 'ANSWER' ? '[E]  Answer' : `[E]  ${label}`) : '';
    if (this.promptEl.textContent !== text) this.promptEl.textContent = text;
    this.cross.classList.toggle('hot', !!label);
  }
  flash(e, ms) { e.classList.add('show'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('show'), ms); }
  subtitle(text) { if (!this.game.settings.subtitles) return; this.subEl.textContent = text; this.flash(this.subEl, 2500 + text.length * 45); }
  toast(text) { this.toastEl.textContent = text; this.flash(this.toastEl, 2400); }
  objective(text) { this.objEl.textContent = text; if (text) this.flash(this.objEl, 7000); }
  saved(ok) { this.saveEl.textContent = ok ? '● saved' : 'Could not save (browser storage is blocked)'; this.flash(this.saveEl, ok ? 1800 : 5000); }
  chapterCard(n, name) { this.card.innerHTML = ''; this.card.append(el('small', '', `CHAPTER ${n}`), el('h2', '', name)); this.flash(this.card, 3800); }
  fade(mid) {
    this.fader.classList.add('on');
    this.game.after(0.6, () => { mid(); this.game.after(0.4, () => this.fader.classList.remove('on')); });
  }

  // ---- panels ----
  get blocking() { return this.stack.length > 0; }
  panel(cls, { closable = true, onClose } = {}) {
    const wrap = el('div', 'panel ' + cls), box = el('div', 'box');
    wrap.append(box);
    this.layer.append(wrap);
    const p = { wrap, box, closable, onClose };
    this.stack.push(p);
    if (this.game.playing) this.game.releaseLock();
    return p;
  }
  button(parent, label, fn, cls = '') {
    const b = el('button', cls, label);
    b.onclick = () => { this.game.audio.click(); fn(); };
    parent.append(b);
    return b;
  }
  close(p = this.stack.at(-1)) {
    if (!p) return;
    this.stack = this.stack.filter((q) => q !== p);
    p.wrap.remove();
    p.onClose?.();
    if (!this.stack.length) {
      if (this.game.playing) this.game.requestLock();
      const q = this.queued; this.queued = []; q.forEach((f) => f());
    }
  }
  closeAll() { this.queued = []; while (this.stack.length) { const p = this.stack.pop(); p.wrap.remove(); p.onClose?.(); } }
  afterPanels(fn) { this.stack.length ? this.queued.push(fn) : fn(); }
  footer(p, label = 'Close  [E]') { const f = el('div', 'row'); this.button(f, label, () => this.close(p)); p.box.append(f); return f; }

  document(title, text) {
    const p = this.panel('doc');
    p.box.append(el('h3', '', title), el('div', 'paper', text));
    this.footer(p);
  }
  confirm(title, text, yes) {
    const p = this.panel('confirm');
    p.box.append(el('h3', '', title), el('p', '', text));
    const row = el('div', 'row');
    this.button(row, 'Do it', () => { this.close(p); yes(); }, 'danger');
    this.button(row, 'Not yet', () => this.close(p));
    p.box.append(row);
  }

  // 3D inspection of an inventory item
  inspect(id) {
    const g = this.game, item = ITEMS[id];
    const p = this.panel('inspect', { onClose: () => g.inspector.close() });
    p.box.append(el('h3', '', item.name), el('p', 'hint', item.desc || 'Drag to rotate. Scroll to zoom.'));
    g.inspector.open(g.inventory.model(id), () => {
      if (id === 'hallphoto') {
        g.journal.add('p_back', 'photographs', 'Behind the photograph', g.story.backText());
        if (g.story.chapter === 2) g.story.setObjective('"Where we keep cold things."');
      }
    });
    const row = this.footer(p);
    if (item.doc) this.button(row, 'Read', () => this.document(DOCS[item.doc].title, DOCS[item.doc].text));
  }
  inspectPhoto(variant, text) {
    const g = this.game;
    const p = this.panel('inspect', { onClose: () => g.inspector.close() });
    p.box.append(el('h3', '', 'Photograph'), el('p', 'hint', text));
    const side = new THREE.MeshStandardMaterial({ color: 0x20160f });
    const back = variant === 'closer' || variant === 'wrong' ? 'do not count us' : 'Lake. August.';
    g.inspector.open(new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.51, 0.02),
      [side, side, side, side, new THREE.MeshStandardMaterial({ map: photo(variant) }), new THREE.MeshStandardMaterial({ map: paper(back, { size: 46, w: 512, h: 384 }) })]));
    this.footer(p);
  }

  computer() {
    const g = this.game, F = g.story.flags;
    const p = this.panel('computer');
    const tabs = el('div', 'row'), body = el('div', 'screen');
    p.box.append(el('h3', '', 'SAM-PC'), tabs, body);
    const mail = () => {
      F.mail = true; body.innerHTML = '';
      const list = [...EMAILS];
      if (g.story.chapter >= 3) list.unshift(['House extension', '(no subject)', 'you left it ringing']);
      if (g.meta.plays > 0) list.unshift(['(you)', 'from last time', `You ended it with "${ENDINGS[g.meta.endings.at(-1)]?.title}". It did not stay ended.`]);
      for (const [from, subject, text] of list) { const d = el('details'); d.append(el('summary', '', `${from} — ${subject}`), el('p', '', text)); body.append(d); }
      g.story.checkFirst();
    };
    const files = () => {
      body.innerHTML = '';
      if (!F.unlocked) {
        const input = el('input'); input.placeholder = 'password'; input.autocomplete = 'off';
        const msg = el('p', 'hint', 'Records folder is locked.');
        const row = el('div', 'row');
        const go = () => {
          if (input.value.trim().toLowerCase() === 'nora') { F.unlocked = true; g.journal.add('d_records', 'discoveries', 'Three records', 'Three family records. In one I have no sister. In one I have. In one, I am the one who died.'); files(); } else msg.textContent = 'Incorrect. Hint: you know it. You would rather you did not.';
        };
        input.onkeydown = (e) => { if (e.key === 'Enter') go(); };
        row.append(input); this.button(row, 'Unlock', go);
        body.append(msg, row);
        return;
      }
      const view = el('pre');
      for (const [name, text] of Object.entries(RECORDS)) this.button(body, name, () => {
        view.textContent = text;
        if (name === 'discharge_summary.pdf') g.journal.add('d_medrecord', 'discoveries', DOCS.medrecord.title, text);
      });
      body.append(view);
    };
    this.button(tabs, 'Mail', mail); this.button(tabs, 'Records', files);
    mail();
    this.footer(p, 'Log off');
  }

  clockPuzzle(clock, set) {
    let h = ((clock.h + 11) % 12) + 1, m = clock.m;
    const p = this.panel('clock');
    const face = el('div', 'digits');
    const msg = el('p', 'hint', 'The hands can be moved. Something behind the face is waiting for a particular minute.');
    const show = () => (face.textContent = `${h}:${String(m).padStart(2, '0')}`);
    const row = el('div', 'row');
    const step = (dh, dm) => { h = ((h - 1 + dh + 12) % 12) + 1; m = (m + dm + 60) % 60; show(); };
    this.button(row, 'Hour −', () => step(-1, 0)); this.button(row, 'Hour +', () => step(1, 0));
    this.button(row, 'Min −10', () => step(0, -10)); this.button(row, 'Min −1', () => step(0, -1));
    this.button(row, 'Min +1', () => step(0, 1)); this.button(row, 'Min +10', () => step(0, 10));
    p.box.append(el('h3', '', 'Hallway clock'), face, row, msg);
    const f = this.footer(p, 'Step back');
    this.button(f, 'Close the glass', () => { if (set(h, m)) this.close(p); else msg.textContent = 'Nothing. Somewhere, somebody sighs.'; });
    show();
  }

  // ---- inventory and journal ----
  notebook(tab = 'inventory') {
    const g = this.game;
    const p = this.panel('notebook');
    const tabs = el('div', 'row'), body = el('div', 'body');
    p.box.append(tabs, body);
    let selected = null;
    const inventory = () => {
      body.innerHTML = '';
      if (!g.inventory.items.length) body.append(el('p', 'hint', 'You are not carrying anything.'));
      const cats = {};
      for (const id of g.inventory.items) (cats[ITEMS[id].cat] ||= []).push(id);
      for (const [cat, ids] of Object.entries(cats)) {
        body.append(el('h4', '', cat));
        const row = el('div', 'row');
        for (const id of ids) {
          const label = id === 'fragments' ? `${ITEMS[id].name} (${g.meta.fragments.length}/7)` : ITEMS[id].name;
          this.button(row, label, () => { selected = selected === id ? null : id; inventory(); }, selected === id ? 'sel' : '');
        }
        body.append(row);
      }
      if (selected && g.inventory.has(selected)) {
        const row = el('div', 'row actions');
        this.button(row, 'Examine', () => this.inspect(selected));
        for (const other of g.inventory.items.filter((i) => i !== selected))
          this.button(row, `Combine with ${ITEMS[other].name}`, () => {
            const r = g.inventory.combine(selected, other);
            if (r) { selected = r; inventory(); } else this.toast('Those do not go together.');
          });
        body.append(row);
      }
    };
    const journal = () => {
      body.innerHTML = '';
      body.append(el('p', 'objline', 'Now: ' + g.story.objective));
      const d = el('details'); d.append(el('summary', '', 'I am stuck'), el('p', '', HINTS[g.story.chapter])); body.append(d);
      for (const [cat, name] of Object.entries(JOURNAL_CATS)) {
        const list = g.journal.entries.filter((e) => e.cat === cat);
        if (!list.length) continue;
        body.append(el('h4', '', name));
        for (const e of list) { const x = el('details'); x.append(el('summary', '', e.title), el('p', '', e.text)); body.append(x); }
      }
    };
    this.button(tabs, 'Belongings', inventory); this.button(tabs, 'Journal', journal);
    (tab === 'journal' ? journal : inventory)();
    this.footer(p, 'Close  [Tab]');
  }

  // ---- menus ----
  mainMenu() {
    const g = this.game;
    this.closeAll(); this.showHud(false); this.fader.classList.remove('on'); this.card.classList.remove('show');
    const p = this.panel('menu', { closable: false });
    p.box.append(el('h1', '', 'The Things You Remember'), el('p', 'hint', 'Headphones. Lights off.'));
    const col = el('div', 'col');
    this.button(col, 'New Game', () => {
      if (g.save.hasRun()) this.confirm('New game', 'This replaces your current run. Unlocked chapters and found secrets are kept.', () => g.newGame());
      else g.newGame();
    });
    this.button(col, 'Continue', () => g.continueGame()).disabled = !g.save.hasRun();
    if (Object.keys(g.meta.snapshots).length) this.button(col, 'Chapter Select', () => this.chapters());
    this.button(col, 'Settings', () => this.settings());
    this.button(col, 'Credits', () => this.credits());
    this.button(col, 'Exit', () => this.exit());
    p.box.append(col);
    if (g.meta.endings.length) p.box.append(el('p', 'hint', `Endings remembered: ${g.meta.endings.length} of 6 — ${g.meta.endings.map((e) => ENDINGS[e].title).join(', ')}`));
  }
  chapters() {
    const g = this.game, p = this.panel('menu');
    p.box.append(el('h3', '', 'Chapter Select'));
    const col = el('div', 'col');
    for (const n of Object.keys(g.meta.snapshots).sort()) this.button(col, `${n}. ${CHAPTERS[n]}`, () => g.loadChapter(n));
    p.box.append(col);
    this.footer(p, 'Back');
  }
  credits() { const p = this.panel('menu'); p.box.append(el('div', 'paper dark', CREDITS)); this.footer(p, 'Back'); }
  exit() {
    if (window.opener) window.close();   // browsers only allow closing script-opened tabs
    const p = this.panel('menu gone', { closable: false });
    p.box.append(el('p', '', 'You may close this tab now.'), el('p', 'hint', 'The house will keep your place.'));
    this.footer(p, 'Go back inside');
  }
  settings() {
    const g = this.game, s = g.settings;
    const p = this.panel('settings', { onClose: () => g.save.saveSettings() });
    p.box.append(el('h3', '', 'Settings'));
    const line = (label, control) => { const l = el('label'); l.append(el('span', '', label), control); p.box.append(l); };
    const changed = () => { g.applySettings(); g.save.saveSettings(); };
    const range = (label, key, min, max) => {
      const i = el('input'); i.type = 'range'; i.min = min; i.max = max; i.step = 0.05; i.value = s[key];
      i.oninput = () => { s[key] = +i.value; changed(); };
      line(label, i);
    };
    const select = (label, key, opts) => {
      const i = el('select');
      for (const [v, t] of opts) { const o = el('option', '', t); o.value = v; i.append(o); }
      i.value = String(s[key]);
      i.onchange = () => { s[key] = key === 'resolution' ? +i.value : i.value; changed(); };
      line(label, i);
    };
    const check = (label, key) => { const i = el('input'); i.type = 'checkbox'; i.checked = s[key]; i.onchange = () => { s[key] = i.checked; changed(); }; line(label, i); };
    range('Mouse sensitivity', 'sensitivity', 0.2, 3);
    range('Master volume', 'master', 0, 1);
    range('Music volume', 'music', 0, 1);
    range('Effects volume', 'effects', 0, 1);
    range('Brightness', 'brightness', 0.5, 2);
    select('Graphics quality', 'quality', [['low', 'Low'], ['medium', 'Medium'], ['high', 'High']]);
    select('Resolution', 'resolution', [['0.5', '50%'], ['0.75', '75%'], ['1', '100%']]);
    check('Motion effects', 'motion');
    check('Subtitles', 'subtitles');
    const row = el('div', 'row');
    this.button(row, 'Toggle fullscreen', () => g.toggleFullscreen());
    p.box.append(row);
    this.footer(p, 'Back');
  }
  pause() {
    const g = this.game, p = this.panel('menu pause');
    p.box.append(el('h3', '', 'Paused'), el('p', 'hint', g.story.objective));
    const col = el('div', 'col');
    this.button(col, 'Resume', () => this.close(p));
    this.button(col, 'Save', () => g.save.autosave());
    this.button(col, 'Load last save', () => g.continueGame()).disabled = !g.save.hasRun();
    this.button(col, 'Inventory & Journal', () => this.notebook());
    this.button(col, 'Settings', () => this.settings());
    this.button(col, 'Quit to menu', () => { g.save.autosave(); g.toMenu(); });
    p.box.append(col, el('p', 'hint', 'WASD move · Shift run · Ctrl or C crouch · Space jump · E use · F flashlight · Tab belongings · J journal'));
  }
  ending(id) {
    const g = this.game, e = ENDINGS[id];
    this.closeAll(); this.showHud(false); this.fader.classList.remove('on'); this.card.classList.remove('show');
    const p = this.panel('ending', { closable: false });
    p.box.append(el('small', '', `ENDING ${g.meta.endings.length} of 6 found`), el('h2', '', e.title), el('div', 'endtext', e.text));
    p.box.append(el('p', 'hint', g.meta.fragments.length < 7 ? `${7 - g.meta.fragments.length} scraps of a page are still somewhere in the house.` : 'You have every scrap. Read the last one again.'));
    this.footer(p, 'Return');
    p.onClose = () => g.toMenu();
  }
}
