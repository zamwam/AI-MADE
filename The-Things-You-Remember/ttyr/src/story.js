// Story manager: chapters, puzzles, set pieces and endings.
import * as THREE from 'three';
import { DOCS, PILLS, BACK_OF_PHOTO, TAPES, ITEMS, FRAGMENTS, CHAPTERS } from './content.js';
import { roomAt } from './config.js';
import { photo } from './textures.js';

const LIGHT_ORDER = ['bedlamp', 'kitchen', 'bathroom', 'living'];
const TAKEABLE = ['battery', 'detector', 'tape1', 'tape2', 'servicenotice', 'drawing', 'herletter', 'phonebill', 'halfphoto', 'herhalf', 'basementkey'];

export class Story {
  constructor(game) {
    this.game = game;
    this.chapter = 1;
    this.flags = {};
    this.taken = [];
    this.lightSeq = [];
    this.objective = '';
    this.timers = { wall: 0, wallLeft: 0, bed: 0, swing: 0, tv: 0, stalk: 40 };
    this.phoneRinging = false;
  }

  serialize() { return { chapter: this.chapter, flags: { ...this.flags }, taken: [...this.taken], objective: this.objective }; }
  restore(s) { this.chapter = s.chapter; this.flags = { ...s.flags }; this.taken = [...s.taken]; this.objective = s.objective; }

  // put the world in agreement with the saved flags
  sync() {
    const { env, lighting, meta } = this.game;
    this.taken.forEach((id) => env.setEnabled(id, false));
    if (this.taken.includes('hallphoto')) env.props.frame_hall.group.visible = false, env.setEnabled('frame_hall', false);
    for (let i = 0; i < 7; i++) if (meta.fragments.includes(i)) env.setEnabled('frag' + i, false);
    if (this.flags.shelf) env.setShelf(true), (env.props.shelf.group.position.z = -1.75);
    if (this.flags.mounted) env.props.detector.visible = true;
    if (this.flags.framed) env.setPhoto('frame_hidden', 'closer');
    lighting.setMode(this.flags.other ? 'other' : this.chapter >= 4 ? 'wrong' : 'normal');
    if (this.chapter >= 6 && !this.flags.answered) this.phoneRinging = true;
    if (this.chapter >= 3) env.props.hallclock.running = false;
  }

  begin() {
    const g = this.game;
    this.setObjective('Read the note on the nightstand.');
    g.journal.add('e_wake', 'events', 'Woke up', 'My own bed. My own room. 11:12, and a headache.', true);
    if (g.meta.plays > 0) {
      g.distortion.persist(['writing', -1.29, 1.6, -6.9, -Math.PI / 2, 'welcome back']);
      g.journal.add('e_again', 'unexplained', 'Again', 'I have not written anything in this journal yet. So why is there a crease where I always open it?', true);
    }
    g.ui.chapterCard(1, CHAPTERS[1]);
  }

  setObjective(text) { this.objective = text; this.game.ui.objective(text); }

  setChapter(n) {
    if (n <= this.chapter) return;
    const g = this.game;
    this.chapter = n;
    g.director.next = g.director.time + 14;
    g.ui.chapterCard(n, CHAPTERS[n]);
    if (n === 2) {
      this.setObjective('The basement door is locked. Somewhere there is a key.');
      g.distortion.persist(['photo', 'frame_hall', 'two']);
      g.journal.add('p_two', 'photographs', 'Hallway photograph', 'I could have sworn I was alone in that picture.', true);
    }
    if (n === 3) {
      this.setObjective('Who is Nora? Find out when the telephone rang.');
      g.distortion.persist(['clock', 'hallclock', 11, 12]);
      g.journal.add('m_only', 'memories', 'About Nora', 'I do not have a sister. I am an only child. I am certain of this.', true);
    }
    if (n === 4) {
      g.lighting.setMode('wrong');
      this.setObjective('Something in the storage room was kept.');
      g.distortion.persist(['photo', 'frame_living', 'two']);
      g.journal.add('m_sister', 'memories', 'About Nora (2)', 'My sister hated the radiator noise. She took three sugars. I have always known this.', true);
    }
    if (n === 5) {
      this.setObjective('The second door in the hidden room should lead outside. It does not.');
      g.journal.add('m_which', 'memories', 'About February', 'I remember finding her. I remember being found.', true);
    }
    if (n === 6) {
      g.lighting.setMode('wrong');
      this.phoneRinging = true; this.timers.bed = 4; this.timers.stalk = 50;
      this.setObjective('The telephone by the bed is ringing. Answer it — or decide what else you believe.');
      g.distortion.persist(['photo', 'frame_bed', 'blank']);
      g.distortion.persist(['photo', 'frame_hall2', 'closer']);
      g.distortion.persist(['chair', 3.55, 0.95]);
    }
    g.after(1, () => g.save.autosave());
  }

  backText() {
    return this.chapter >= 4 ? "you told me you were alone here\n\nSpare key is where we keep cold things." : BACK_OF_PHOTO;
  }

  quiet() { const p = this.game.player.pos; return this.chapter < 2 ? this.game.director.time < 20 : p.x > 20 || !!this.flags.scripted; }

  read(key, extra = '') {
    const d = DOCS[key], g = this.game;
    g.journal.add('d_' + key, d.cat, d.title, d.text);
    g.ui.document(d.title, d.text + extra);
    this.flags['read_' + key] = true;
  }
  take(id, item = id) {
    this.taken.push(id);
    this.game.env.setEnabled(id, false);
    this.game.inventory.add(item);
  }
  say(text) { this.game.ui.subtitle(text); }

  toggleLight(id, pos) {
    const g = this.game, L = g.lighting;
    const on = !L.isOn(id);
    const allOff = LIGHT_ORDER.every((l) => !L.isOn(l));
    L.set(id, on);
    g.audio.click(pos);
    if (id === 'basement' && on && this.chapter >= 2 && !this.flags.bulb) {
      this.flags.bulb = true;
      g.after(7, () => { L.set('basement', false); g.audio.click({ x: 0, y: -0.5, z: -15 }); g.audio.silence(8); g.after(2.5, () => g.audio.breath({ x: 3, y: -1.6, z: -17 }, 2)); });
    }
    if (!LIGHT_ORDER.includes(id) || this.flags.shelf) return;
    if (!on) this.lightSeq = [];
    else if (allOff) this.lightSeq = [id];
    else this.lightSeq.push(id);
    const good = this.lightSeq.every((l, i) => l === LIGHT_ORDER[i]);
    if (!good) this.lightSeq = [];
    else if (this.flags.tape2 && this.lightSeq.length === 4) this.openShelf();
  }

  openShelf() {
    const g = this.game;
    this.flags.shelf = true;
    g.env.setShelf(true);
    g.audio.silence(6);
    g.audio.creak({ x: 4.3, y: 1, z: -3 }, 4);
    this.say('[In the storage room, something heavy drags across the floor]');
    this.setObjective('The shelf in the storage room has moved.');
    g.journal.add('e_shelf', 'events', 'The lights', 'I turned on four lights in her order. A shelf moved by itself.');
  }

  use(id) {
    const g = this.game, env = g.env, inv = g.inventory, au = g.audio, F = this.flags;
    if (id.startsWith('door_')) return this.useDoor(id);
    if (id.startsWith('frag')) return this.fragment(+id.slice(4));
    if (id.startsWith('mirror')) {
      if (this.chapter < 2) return this.say('Tired eyes. Your own.');
      g.entity.haunt(9); au.silence(5);
      return this.say(['Your reflection is a fraction late.', 'Look over its shoulder. Do not turn around yet.', 'It blinks while your eyes are open.'][(F.looks = (F.looks || 0) + 1) % 3]);
    }
    const toggle = ['nightdrawer', 'closet', 'medcab', 'cupboard', 'fridge', 'freezer', 'stocab', 'glovebox'];
    if (toggle.includes(id)) {
      env.setOpen(id, !env.props[id].target);
      if (id === 'closet' && env.props[id].target && this.chapter >= 4 && !F.closetSeen) {
        F.closetSeen = true;
        au.silence(5); au.breath({ x: -5.7, y: 1.6, z: -4.2 }, 1.8);
        this.say('[Four coats. You own three. Something in the fourth exhales.]');
      }
      return;
    }
    switch (id) {
      case 'bednote': {
        this.read('bednote', this.chapter >= 3 ? DOCS.bednote.again : g.meta.plays ? '\n\nSmaller, at the edge: "You tried this already."' : '');
        F.note = true;
        if (this.chapter === 1) this.setObjective('Get a glass of water. Check your mail on the computer.');
        this.checkFirst();
        break;
      }
      case 'glass':
        if (!F.glass) { F.glass = true; au.noise({ pos: { x: 2.5, y: 1, z: 5.5 }, type: 'bandpass', freq: 1200, gain: 0.3, attack: 0.2, dur: 1.4 }); this.say('You fill the glass. There is already a lip print on the rim.'); this.checkFirst(); }
        else this.say(this.chapter >= 3 ? 'The glass is full again. It is warm.' : 'Cold water. You drink a little.');
        break;
      case 'computer': g.ui.computer(); break;
      case 'ktap':
        if (inv.has('ice')) {
          inv.remove('ice'); inv.add('basementkey');
          au.noise({ pos: { x: 3, y: 1, z: 5.6 }, type: 'highpass', freq: 1500, gain: 0.2, attack: 0.3, dur: 2.5 });
          this.say('Hot water. The ice gives up the key. Behind the running tap, someone says your name.');
          au.whisper({ x: 1.5, y: 1.6, z: 0 }, 4);
          this.setObjective('Open the basement door at the end of the hall.');
        } else { au.noise({ pos: { x: 3, y: 1, z: 5.6 }, type: 'highpass', freq: 1500, gain: 0.15, attack: 0.3, dur: 1.5 }); this.say('The water runs warm, then very cold.'); }
        break;
      case 'basementkey': this.take('basementkey', 'ice'); this.setObjective('A key, frozen solid. Warm water.'); break;
      case 'battery': case 'detector': case 'halfphoto': case 'herhalf':
        this.take(id);
        g.journal.add('i_' + id, id.includes('photo') || id === 'herhalf' ? 'photographs' : 'discoveries', ITEMS[id].name, ITEMS[id].desc, true);
        if (id === 'herhalf') this.checkLeave();
        break;
      case 'tape1': this.tape1(); break;
      case 'tape2': this.take('tape2'); break;
      case 'servicenotice': case 'herletter': case 'drawing':
        this.take(id); this.read(id);
        if (id === 'herletter') { this.setChapter(5); }
        break;
      case 'phonebill': this.take('phonebill'); this.read('phonebill'); break;
      case 'fridgenote': this.read('fridgenote'); break;
      case 'calendar': this.read('calendar'); break;
      case 'herjournal': this.read('herjournal'); this.checkLeave(); break;
      case 'frame_hall':
        if (this.chapter < 2) { this.say('You at the lake, alone. You remember that day.'); break; }
        this.taken.push('hallphoto'); env.props.frame_hall.group.visible = false; env.setEnabled('frame_hall', false);
        inv.add('hallphoto'); g.ui.inspect('hallphoto');
        break;
      case 'frame_hall2': case 'frame_bed': case 'frame_living': {
        const v = env.props[id].variant;
        const t = { alone: 'You. Nobody else.', two: 'You, and a woman in a red coat. Her hand is on your shoulder.', closer: 'There are three of you now.', blank: 'Her face has been scratched down to white paper.', wrong: 'You are both smiling far too wide.', empty: 'The lake, with nobody at all.', hers: 'She stands beside someone with no face.' }[v];
        g.journal.add(`p_${id}_${v}`, 'photographs', 'A photograph', t, true);
        g.ui.inspectPhoto(v, t);
        break;
      }
      case 'frame_hidden':
        if (F.framed) { this.say('It fits perfectly.'); break; }
        if (this.chapter >= 6 && inv.has('whole')) {
          g.ui.confirm('The empty frame', 'Put the whole photograph in the frame, and scratch out one of the faces — yours?', () => { inv.remove('whole'); F.framed = true; env.setPhoto('frame_hidden', 'hers'); g.after(1.2, () => g.ending('other')); });
        } else this.say(inv.has('whole') ? 'Not yet. You do not know what you are giving up.' : 'A frame cut for one whole photograph.');
        break;
      case 'hallclock': this.useClock(); break;
      case 'livclock': this.say(env.props.livclock.running ? 'It keeps ordinary time.' : 'Stopped at 2:47.'); if (!env.props.livclock.running) g.journal.add('x_247', 'unexplained', '2:47', 'The living room clock stopped at 2:47. I never touched it.'); break;
      case 'herclock': this.say('2:47. The second hand moves, but only backwards.'); break;
      case 'tv': if (this.timers.tv > 0) { this.timers.tv = 0; this.tvOff(); } else if (this.chapter < 2) { au.click(); this.say('Static. No signal.'); au.noise({ pos: { x: -6.6, y: 1, z: 1.6 }, type: 'highpass', freq: 3000, gain: 0.1, dur: 1 }); } else this.tvFeed(14, this.chapter < 3 ? [-1, -1.2, -17] : undefined); break;
      case 'radio': this.setRadio(!this.radio); break;
      case 'recorder': this.recorder(); break;
      case 'phone': this.bedPhone(); break;
      case 'wallphone': this.wallPhone(); break;
      case 'sink': au.noise({ pos: { x: 4.2, y: 1, z: -5.4 }, type: 'highpass', freq: 1400, gain: 0.14, attack: 0.2, dur: 1.8 }); this.say('You splash your face and look up.'); if (this.chapter >= 2) g.after(0.8, () => g.entity.haunt(6)); break;
      case 'bathtub': au.pipes({ x: 4.3, y: 0.6, z: -7.5 }); this.say(this.chapter >= 4 ? 'The water in the tub is exactly body temperature.' : 'The tub is full. You do not remember running it.'); break;
      case 'pills': g.journal.add('d_pills', 'discoveries', 'Sleeping pills', PILLS); g.ui.document('Pill bottle', PILLS); break;
      case 'books': this.say(['A photo album with every page removed.', '"Raising an Only Child." The spine is unbroken.', '"Sisters: A Memoir." Your underlinings.', 'A bookmark: a ticket for two.'][(F.book = (F.book || 0) + 1) % 4]); au.rustle({ x: -4.4, y: 1, z: -2.6 }); break;
      case 'keybowl': this.say(this.chapter >= 3 ? 'Two sets of house keys. One has a red tag.' : 'Your keys. No car key.'); break;
      case 'plates': this.say(this.chapter >= 2 ? 'The second plate is warm.' : 'You set two places. Habit?'); break;
      case 'tools': this.say('A half-finished flue patch: tape, a tin of sealant, never opened.'); break;
      case 'boxes': this.say(this.chapter >= 4 ? 'KEEP. Inside: a red coat, folded, still smelling of rain.' : 'KEEP, in marker. Taped shut.'); break;
      case 'swing': au.creak({ x: -3.9, y: 1.3, z: 11.2 }, 1.4); this.say('Wet rope. The seat is warm.'); this.swingFor(8); break;
      case 'stone': this.say(this.chapter >= 3 ? 'The stone has a name scratched on it. You keep reading it as your own.' : 'A flat stone, stood on end.'); if (this.chapter >= 3) g.journal.add('d_stone', 'discoveries', 'The stone', 'A marker in the yard. The name changes with the angle of the light.'); break;
      case 'win_bed': case 'win_liv': case 'win_kit': this.window(id); break;
      case 'bed':
        if (this.chapter >= 6) g.ui.confirm('Your bed', 'Lie down and let it be an ordinary night again?', () => g.ending('stay'));
        else this.say('You are not tired enough. Or too tired.');
        break;
      case 'cot': this.cot(); break;
      case 'furnace': this.furnace(); break;
      case 'valve':
        if (!F.alarm) this.say(F.read_servicenotice ? 'Not until you are sure. A detector would tell you.' : 'A gas valve. No reason to touch it.');
        else if (!F.valveOff) { F.valveOff = true; au.creak({ x: -1.8, y: -1.8, z: -18.8 }, 1.5); au.stopLoop('furnace'); au.silence(4); this.say('The flame dies. The humming stops. The whispering does not — not yet.'); this.setObjective('Get out into the air. The back door.'); }
        break;
      case 'detector_mount':
        if (inv.has('armed')) {
          inv.remove('armed'); F.mounted = true; env.props.detector.visible = true; env.setEnabled('detector_mount', true);
          g.after(3, () => { F.alarm = true; au.beep({ x: -0.9, y: -1.4, z: -18.8 }, 8); this.say('[The alarm SCREAMS]'); g.journal.add('d_alarm', 'discoveries', 'The alarm', 'The detector went off within seconds. How long have I been breathing this?'); this.setObjective('Shut off the gas valve.'); });
        } else this.say(F.mounted ? 'The green light has turned red.' : inv.has('detector') ? 'The detector fits here, but it has no battery.' : 'A bracket for a detector. Nothing in it.');
        break;
      case 'farDoor': this.enterOther(); break;
      case 'corridorExit': this.leaveOther(); break;
      case 'shelf': this.say(F.shelf ? 'Cold air from behind it.' : F.tape2 ? 'It will not shift. "Dark first. Then the lights."' : 'Too heavy. Something behind it is humming.'); au.knock({ x: 4.5, y: 1, z: -3 }, F.shelf ? 0 : 1); break;
    }
  }

  useDoor(id) {
    const g = this.game, d = g.env.doors.get(id);
    if (d.locked) {
      const key = { door_basement: 'basementkey', door_storage: 'storagekey' }[id];
      if (g.inventory.has(key)) {
        d.locked = false; g.inventory.remove(key); g.audio.click(d.pos); this.say('Unlocked.');
        g.env.setDoor(id, true);
        g.journal.add('e_' + id, 'events', 'Unlocked', `Opened the ${d.label}.`, true);
      } else {
        g.audio.knock(d.pos, 2, 0.12); this.say('Locked.');
        if (id === 'door_basement' && this.chapter >= 2 && !this.flags.rattle) { this.flags.rattle = true; g.after(1.6, () => { g.audio.knock({ x: 0, y: 0.6, z: -8.3 }, 2, 0.12); this.say('[The handle moves. From the other side.]'); }); }
      }
      return;
    }
    g.env.setDoor(id, !d.open);
  }

  fragment(i) {
    const g = this.game, m = g.meta;
    if (!m.fragments.includes(i)) m.fragments.push(i);
    g.save.saveMeta();
    g.env.setEnabled('frag' + i, false);
    g.inventory.add('fragments', true);
    g.audio.rustle();
    g.journal.add('f' + i, 'discoveries', 'Paper scrap', FRAGMENTS[i]);
    g.ui.document('Paper scrap', `${FRAGMENTS[i]}\n\n(${m.fragments.length} of 7 found)`);
  }

  checkFirst() {
    const F = this.flags, g = this.game;
    if (this.chapter === 1 && F.note && F.glass && F.mail) {
      g.after(2, () => {
        g.audio.silence(7); g.audio.footsteps({ x: 0, z: -7.4 }, { x: 0, z: -1 }, 7, 0.75, 2.4);
        this.say('[Footsteps in the hallway. You live alone.]');
        g.after(5.5, () => { g.audio.slam({ x: 0, y: 1, z: -8 }); this.setChapter(2); });
      });
    }
  }

  tape1() {
    const g = this.game;
    this.take('tape1');
    this.setObjective('Play the cassette on the recorder in the living room.');
    this.flags.scripted = true;
    g.after(0.8, () => {
      g.lighting.set('basement', false); g.audio.click(); g.audio.silence(10);
      // it stands at the top of the stairs, between you and the way out
      g.entity.appear(new THREE.Vector3(0, -1.5, -10), { hold: 1.1, life: 40, onGone: () => { g.audio.footsteps({ x: 0, y: 0.2, z: -8 }, { x: 0, z: 3 }, 8, 0.2, 2.5); this.flags.scripted = false; } });
      this.say('[The light dies. Something is on the stairs.]');
    });
    g.after(45, () => (this.flags.scripted = false));
  }

  recorder() {
    const g = this.game, inv = g.inventory, F = this.flags;
    if (this.playingTape) return this.say('The tape is still turning.');
    const id = inv.has('tape1') && !F.tape1 ? 'tape1' : inv.has('tape2') && !F.tape2 ? 'tape2' : null;
    const replay = !id && [F.tape2 && 'tape2', F.tape1 && 'tape1'].find(Boolean);
    const t = id || replay;
    if (!t) return this.say('No cassette.');
    this.playingTape = true;
    const pos = { x: -6.6, y: 1, z: -1.3 };
    g.audio.click(pos);
    g.audio.loop('hiss', pos, { kind: 'static', gain: 0.03 });
    let at = 0.5;
    for (const [line, voice] of TAPES[t].lines) {
      const dur = 2 + line.length * 0.045;
      g.after(at, () => { this.say(line); if (voice) g.audio.murmur(pos, Math.min(20, line.length / 4), line.startsWith('NORA') ? 215 : 135); });
      at += dur;
    }
    g.after(at, () => {
      g.audio.stopLoop('hiss'); g.audio.click(pos); this.playingTape = false;
      F[t] = true;
      g.journal.add('t_' + t, 'messages', TAPES[t].title, TAPES[t].lines.map((l) => l[0]).join('\n'));
      if (!replay && t === 'tape1') {
        g.audio.silence(8);
        g.after(3, () => { g.audio.whisper({ x: 0, y: 1.6, z: 3 }, 3); this.say('[From the hallway, the same voice: "Sam?"]'); this.setChapter(3); });
      }
      if (!replay && t === 'tape2') { this.setObjective('Dark first. Then her order: the lights. (It is in your journal.)'); if (LIGHT_ORDER.every((l, i) => this.lightSeq[i] === l)) this.openShelf(); }
    });
  }

  useClock() {
    const g = this.game, env = g.env;
    if (this.chapter < 3) return this.say('11:12. It has a small door in the back that will not open.');
    if (this.flags.clockSolved) return this.say('The compartment is empty.');
    g.ui.clockPuzzle(env.props.hallclock, (h, m) => {
      env.setClock('hallclock', h, m); g.audio.click({ x: -1.1, y: 1.7, z: -2.1 });
      if (h % 12 !== 2 || m !== 47) return false;
      this.flags.clockSolved = true;
      g.audio.ring({ x: 0, y: -1.5, z: -15 }, 2);
      g.inventory.add('storagekey');
      g.journal.add('e_clock', 'events', 'The clock', 'At 2:47 the back of the clock opened. Below me, a telephone rang twice.');
      this.say('A click. A key drops into your hand. Far below, a telephone rings.');
      this.setObjective('Open the storage room.');
      return true;
    });
  }

  bedPhone() {
    const g = this.game, F = this.flags;
    if (this.chapter >= 6 && this.phoneRinging) {
      this.phoneRinging = false; F.answered = true;
      const pos = { x: -3.5, y: 0.7, z: -7.7 };
      g.audio.silence(12); g.audio.breath(pos, 1.6);
      g.after(3.2, () => { g.audio.murmur(pos, 9, 190); this.say('"Sam? I don\'t feel right. I\'m downstairs."'); g.journal.add('t_call', 'messages', '2:47', 'I answered. She said she did not feel right. She is downstairs.'); this.setObjective('Go to her. The cot in the basement.'); });
      return;
    }
    if (F.answered) return this.say('The line is open. A furnace hums in it.');
    g.audio.click(); this.say('A dial tone. Under it, someone is waiting for you to hang up.');
  }

  ringWall(times = 7) { this.timers.wallLeft = times; this.timers.wall = 0; }
  wallPhone() {
    const g = this.game, pos = { x: 2.2, y: 1.4, z: -1.35 };
    if (this.timers.wallLeft > 0) {
      this.timers.wallLeft = 0;
      g.audio.silence(9); g.audio.breath(pos, 1.8);
      const lines = this.chapter >= 5 ? '"I can see you holding it."' : this.chapter >= 4 ? '"Which one of you is this?"' : '"...why didn\'t you pick up?"';
      g.after(3, () => { g.audio.whisper(pos, 8); this.say(lines); g.journal.add('c' + this.chapter, 'messages', 'A call', `The kitchen phone. Caller display: HOUSE EXTENSION (BASEMENT). ${lines}`); });
      g.after(6, () => { g.audio.knock({ x: 2.6, y: -1, z: -1 }, 3, 0.3); this.say('[Click. Then knocking, directly under your feet.]'); });
    } else { g.audio.click(pos); this.say('No dial tone. The cord is not plugged into anything.'); }
  }

  setRadio(on) {
    const au = this.game.audio, pos = { x: -6.68, y: 1, z: -1.8 };
    this.radio = on; au.click(pos);
    if (!on) return au.stopLoop('radio');
    au.loop('radio', pos, { kind: 'static', gain: 0.09 });
    if (this.chapter >= 2) this.game.after(5, () => { if (!this.radio) return; au.murmur(pos, 14, 130); this.say(this.chapter >= 4 ? 'RADIO: "...found on the cot. The second occupant of the house..."' : 'RADIO: "...overnight low of minus six. Keep your windows... closed. Keep them closed."'); });
  }

  swingFor(s) { this.timers.swing = s; }

  window(id) {
    const g = this.game;
    if (this.chapter < 2) return this.say('Dark yard. The bare tree. The swing.');
    if (this.chapter >= 3 && !this.flags['w' + this.chapter]) {
      this.flags['w' + this.chapter] = true; g.audio.silence(5); g.audio.heartbeat();
      return this.say('Someone very tall is standing under the tree. It is facing the window. You blink. The swing moves.');
    }
    this.say('Your own reflection. It takes a moment to look up.');
  }

  tvFeed(seconds, from) {
    const g = this.game, screen = g.env.props.tv;
    if (!this.tvTarget) {
      this.tvTarget = new THREE.WebGLRenderTarget(256, 144);
      this.tvCam = new THREE.PerspectiveCamera(68, 16 / 9, 0.1, 30);
    }
    this.timers.tv = seconds; this.tvFrom = from || null;
    screen.material.map = this.tvTarget.texture; screen.material.color.setHex(0xa8ffd0); screen.material.needsUpdate = true;
    g.audio.loop('tvstatic', { x: -6.6, y: 1, z: 1.6 }, { kind: 'static', gain: from ? 0.02 : 0.045 });
  }
  tvOff() {
    const screen = this.game.env.props.tv;
    screen.material.map = null; screen.material.color.setHex(0x050505); screen.material.needsUpdate = true;
    this.game.audio.stopLoop('tvstatic');
  }
  renderTV() {
    if (this.timers.tv <= 0 || (this.frame = (this.frame || 0) + 1) % 4) return;
    const g = this.game, p = g.player.pos, cam = this.tvCam, ghost = g.entity.ghost;
    const saved = { pos: ghost.position.clone(), rot: ghost.rotation.y, hemi: g.lighting.hemi.intensity };
    if (this.tvFrom) {
      cam.position.set(...this.tvFrom); cam.position.y = -0.8; cam.position.x = -3.4; cam.position.z = -13; cam.lookAt(2.5, -2.3, -17.5);
      ghost.position.set(2.1, -3, -16.8); ghost.rotation.y = -0.9;
    } else {
      cam.position.set(-6.5, 1.7, 1.6); cam.lookAt(p.x, 1.1, p.z);
      const d = new THREE.Vector3(p.x + 6.5, 0, p.z - 1.6).normalize();
      ghost.position.set(p.x + d.x * 0.7, p.y, p.z + d.z * 0.7 + 0.35); ghost.rotation.y = Math.atan2(-d.x, -d.z);
    }
    // the screen must not be drawn into its own feed
    const screen = g.env.props.tv;
    screen.visible = false; g.env.mirrors.forEach((m) => (m.visible = false));
    ghost.visible = true; g.lighting.hemi.intensity = 1.6;
    g.renderer.setRenderTarget(this.tvTarget); g.renderer.render(g.scene, cam); g.renderer.setRenderTarget(null);
    screen.visible = true; ghost.visible = false; ghost.position.copy(saved.pos); ghost.rotation.y = saved.rot; g.lighting.hemi.intensity = saved.hemi;
  }

  cot() {
    const g = this.game, F = this.flags;
    if (this.chapter >= 6 && F.answered) return g.ui.confirm('The cot', 'Sit with her, this time?', () => g.ending('call'));
    this.say(this.chapter >= 3 ? 'The blanket holds the shape of someone lying on their side.' : 'A cot, made up for a guest.');
  }

  furnace() {
    const g = this.game, inv = g.inventory;
    const thing = inv.has('whole') ? 'whole' : inv.has('hallphoto') ? 'hallphoto' : null;
    if (this.chapter >= 6 && thing) return g.ui.confirm('The furnace', 'Burn the photograph? If she never existed, there is nothing to answer for.', () => { inv.remove(thing); g.audio.noise({ pos: { x: -2.6, y: -2, z: -18 }, freq: 900, gain: 0.6, attack: 0.3, dur: 3 }); g.after(2.5, () => g.ending('only')); });
    this.say(this.flags.valveOff ? 'Cold.' : 'The flue pipe is cracked along its seam. The flame leans toward you.');
  }

  onCombine(result) {
    const g = this.game;
    if (result === 'armed') g.journal.add('i_armed', 'discoveries', 'Detector', 'Battery fitted. It belongs on the bracket by the furnace.');
    if (result === 'whole') g.journal.add('p_whole', 'photographs', 'Whole photograph', 'Two halves, kept in two places. Joined, there is a third figure in the seam. There is an empty frame somewhere.');
  }

  // ---- the other version ----
  enterOther() {
    const g = this.game;
    if (this.chapter < 5) return this.say('There is nothing behind this wall but the garden. It will not open yet.');
    g.ui.fade(() => {
      this.flags.other = true;
      g.player.teleport(40, 12.6, 0);
      g.lighting.setMode('other'); g.audio.silence(9); g.audio.creak({ x: 40, y: 1, z: 13 }, 2);
      this.loops = 0;
      if (!this.flags.hallSeen) { this.flags.hallSeen = true; this.say('A hall of your own front door, over and over. Every photograph is wrong.'); g.journal.add('e_hall', 'events', 'The long hall', 'It is longer than the house.'); }
    });
  }
  leaveOther() {
    const g = this.game;
    g.ui.fade(() => { this.flags.other = false; g.player.teleport(6.2, -5.0, Math.PI); g.lighting.setMode('wrong'); g.audio.slam({ x: 6.2, y: 1, z: -5.9 }); });
  }
  checkLeave() {
    const g = this.game;
    if (this.chapter !== 5 || !this.flags.read_herjournal || !this.taken.includes('herhalf') || this.flags.leaving) return;
    this.flags.leaving = true;
    // the finale of the other version: lights die one by one, then it is in the room
    g.ui.afterPanels(() => {
      g.audio.silence(16);
      let t = 1;
      for (let i = 7; i >= 0; i--, t += 0.55) g.after(t, () => { g.lighting.set('corr' + i, false); g.audio.click({ x: 40, y: 2.4, z: 12 - i * 4 }); });
      g.after(t + 1, () => { g.lighting.set('herlamp', false); g.audio.breath({ x: g.player.pos.x, y: 1.7, z: g.player.pos.z + 0.6 }, 2.2); this.say('"Tell it again."'); });
      g.after(t + 4.5, () => {
        const p = g.player.pos, f = g.player.forward();
        g.lighting.flashOn = true; g.lighting.flashFault = 0;
        g.entity.appear(new THREE.Vector3(p.x + f.x * 0.95, p.y, p.z + f.z * 0.95), { hold: 9, life: 9, silent: true });
        g.entity.body.position.y = p.y - 0.42; g.entity.active.hold = 99; g.entity.active.near = true;
        g.audio.swell(); g.audio.slam(p);
      });
      g.after(t + 5.6, () => g.ui.fade(() => {
        g.entity.vanish(); this.flags.other = false; this.flags.leaving = false;
        g.lighting.set('herlamp', true); for (let i = 0; i < 8; i++) g.lighting.set('corr' + i, true);
        g.player.teleport(-3.6, -5.5, -Math.PI / 2);
        this.setChapter(6);
      }));
    });
  }

  confronted() {
    const g = this.game;
    g.audio.swell(); g.audio.heartbeat(2);
    g.ui.fade(() => {
      if (g.player.pos.x > 20) g.player.teleport(40, 12.6, 0);
      else g.player.teleport(-3.6, -5.5, -Math.PI / 2);
      this.say('"Not like that. Tell it again."');
      g.journal.add('x_close', 'unexplained', 'Close', 'It put its face to mine. Under the scratches, I think, is mine.');
    });
  }

  onFootstep() { if (this.echoArmed) this.echoSteps = (this.echoSteps || 0) + 1; }

  update(dt) {
    const g = this.game, T = this.timers, p = g.player.pos, room = roomAt(p.x, p.z);
    if (room === 'storage' && this.chapter === 3) {
      this.setChapter(4);
      g.after(1.5, () => { g.env.setDoor('door_storage', false, { quiet: true, instant: true }); g.audio.slam({ x: 1.2, y: 1, z: -3 }); g.audio.silence(9); g.after(3, () => { g.audio.knock({ x: 1.3, y: 1.4, z: -3 }, 3, 0.9); this.say('[Three slow knocks on the door you came through]'); }); });
    }
    if (this.echoArmed && this.echoSteps > 4 && g.player.stillFor > 0.2) {
      const f = g.player.forward();
      for (let i = 0; i < 2; i++) g.audio.step({ x: p.x - f.x * (2 - i * 0.5), y: p.y, z: p.z - f.z * (2 - i * 0.5) }, false, 1.7, i * 0.55);
      this.echoArmed = false; this.echoSteps = 0;
    }
    // the long hall only lets you arrive if you are looking back
    if (p.x > 20 && p.z > -15) {
      const facingAhead = g.player.forward().z < 0.35;
      if (p.z < -2 && facingAhead && g.player.moved > 0 && !this.flags.leaving) {
        g.player.pos.z += 8; g.player.camera.position.z += 8;
        this.loops = (this.loops || 0) + 1;
        if (this.loops === 2) this.say('That was the same door.');
        if (this.loops === 4) this.say('Her voice: "Never walk facing where you\'re going."');
        if (this.loops % 3 === 0) g.audio.footsteps({ x: 40, z: p.z + 7 }, { x: 40, z: p.z + 2 }, 4, 0.4, 2);
      }
      if (p.z < 3 && !facingAhead && !g.entity.active && !this.flags.stalked && this.chapter === 5) {
        this.flags.stalked = true;
        g.entity.appear(new THREE.Vector3(40, 0, 13), { stalk: true, life: 999 });
        g.audio.silence(6); g.audio.heartbeat(1.2);
      }
    }
    if (p.x > 20 && p.z <= -15 && g.entity.active?.stalk) g.entity.vanish();
    if (g.entity.active?.stalk && p.x < 20 && p.z > 20) g.entity.vanish();
    // chapter 6: it no longer keeps its distance
    if (this.chapter >= 6 && !g.entity.active && p.x < 20 && !this.flags.secretDone) {
      T.stalk -= dt;
      if (T.stalk <= 0) {
        T.stalk = 75;
        const at = g.entity.spot([[0, -7.5], [0, 5.3], [-6, 5], [5.8, 0], [-3, -17.5], [-5.4, -3.6]], false);
        if (at) { g.entity.appear(at, { stalk: true, life: 999 }); this.stalkTime = 25; }
      }
    }
    if (g.entity.active?.stalk && this.chapter >= 6 && !this.flags.secretDone && (this.stalkTime -= dt) <= 0) g.entity.vanish();
    this.secret(dt, p);
    this.glimpse(dt, p);
    if (this.flags.valveOff && room === 'backyard' && p.z > 7) g.ending('air');

    if (T.wallLeft > 0) { T.wall -= dt; if (T.wall <= 0) { T.wall = 3.4; T.wallLeft--; g.audio.ring({ x: 2.2, y: 1.4, z: -1.35 }); if (T.wallLeft === 5) this.say('[The kitchen telephone is ringing]'); } }
    if (this.phoneRinging) { T.bed -= dt; if (T.bed <= 0) { T.bed = 5.5; g.audio.ring({ x: -3.5, y: 0.7, z: -7.7 }); } }
    if (T.swing > 0) { T.swing -= dt; const s = g.env.props.swing; s.position.z = 11.2 + Math.sin(g.director.time * 2.2) * 0.3 * Math.min(1, T.swing / 4); }
    if (T.tv > 0) { T.tv -= dt; if (T.tv <= 0) this.tvOff(); }
  }

  // one guaranteed, direct sighting per chapter: far off, in plain view, then gone
  glimpse(dt, p) {
    const g = this.game, ch = this.chapter;
    if (ch < 2 || ch > 5 || this.flags['seen' + ch] || this.flags.scripted || g.entity.active || p.x > 20) return;
    this.glimpseT = (this.glimpseT || 0) + dt;
    if (this.glimpseT < 40) return;
    const far = [[0, -7.3], [0, 5.3], [-6.2, 5], [-2, -2.3], [5.8, 4.6], [10.6, -0.8], [-3.5, -17.6], [3.5, -18], [0, 8.6], [-5.5, 12], [-5.4, -3.6], [3.8, -6]]
      .filter(([x, z]) => Math.hypot(x - p.x, z - p.z) > 3.6);
    const at = g.entity.spot(far, true);
    if (!at) return;
    this.glimpseT = 0; this.flags['seen' + ch] = true;
    g.entity.appear(at, { hold: 0.8, life: 3 });
  }

  // secret ending: all scraps, sit where it happened, light out, be still
  secret(dt, p) {
    const g = this.game;
    const ok = this.chapter >= 6 && g.meta.fragments.length >= 7 && Math.hypot(p.x - 3.2, p.z + 17.2) < 2 && p.y < -2.5 && !g.lighting.flashOn && g.player.crouching && g.player.stillFor > 0.5;
    if (!ok) { this.secretT = 0; return; }
    this.secretT = (this.secretT || 0) + dt;
    if (this.secretT > 1 && !this.flags.secretDone) {
      this.flags.secretDone = true;
      g.entity.vanish(); g.audio.silence(20); g.audio.breath({ x: 2.4, y: -1.5, z: -16 }, 2);
      g.entity.appear(new THREE.Vector3(1.6, -3, -15.6), { hold: 999, life: 999, silent: true });
      g.entity.active.near = true;
      g.after(3, () => this.say('"You came and sat down."'));
      g.after(7, () => { g.audio.murmur({ x: 1.6, y: -1.4, z: -15.6 }, 16, 110); this.say('"Here is everything you gave me."'); });
      g.after(11.5, () => g.ending('rehearsal'));
    }
  }
}
