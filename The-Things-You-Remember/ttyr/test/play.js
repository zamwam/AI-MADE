// Automated playthrough: every step aims the real crosshair at the object and uses it.
const open = require('./shot');
(async () => {
  const { browser, page, errors } = await open();
  await page.evaluate(() => {
    const g = __game;
    g.renderer.setAnimationLoop(null);
    const T = (window.T = { log: [] });
    T.adv = (s) => { for (let i = 0; i < s * 20; i++) if (g.playing && !g.ui.blocking) g.update(0.05); };
    T.aim = (id) => {
      const it = g.env.interactables.get(id);
      if (!it) return 'missing';
      if (!it.enabled) return 'disabled';
      g.scene.updateMatrixWorld(true);
      // sample points on the object, then look for a standing spot that can see one
      const pts = [];
      it.mesh.traverse((o) => {
        if (!o.isMesh) return;
        o.geometry.computeBoundingBox();
        const b = o.geometry.boundingBox, a = b.min, z = b.max;
        for (const fx of [0.5, 0.12, 0.88]) for (const fy of [0.5, 0.9, 0.1]) for (const fz of [0.5, 0.95, 0.05])
          pts.push(o.localToWorld(o.position.clone().set(a.x + (z.x - a.x) * fx, a.y + (z.y - a.y) * fy, a.z + (z.z - a.z) * fz)));
      });
      const P = g.player, save = [P.pos.clone(), P.yaw, P.pitch];
      for (const c of [false, true]) for (const r of [0.8, 1.2, 0.55, 1.6, 2.0]) for (let a = 0; a < 24; a++) for (const t of pts.slice(0, 27)) {
        const x = t.x + Math.cos(a * Math.PI / 12) * r, z = t.z + Math.sin(a * Math.PI / 12) * r;
        P.teleport(x, z); P.air = 0;
        if (P.blocked(x, z)) continue;
        const eye = P.pos.y + (c ? 1.02 : 1.62), dx = t.x - x, dz = t.z - z, dy = t.y - eye;
        if (Math.hypot(dx, dy, dz) > 2.25) continue;
        const yaw = Math.atan2(-dx, -dz), pitch = Math.atan2(dy, Math.hypot(dx, dz));
        g.camera.position.set(x, eye, z); g.camera.rotation.set(pitch, yaw, 0, 'YXZ'); g.camera.updateMatrixWorld(true);
        if (g.interaction.find(g.camera) === it) {
          P.yaw = P.smoothYaw = yaw; P.pitch = P.smoothPitch = pitch; P.eye = c ? 1.02 : 1.62;
          g.interaction.current = it;
          return 'ok';
        }
      }
      P.pos.copy(save[0]);
      return 'unreachable';
    };
    T.use = (id) => {
      const r = T.aim(id);
      if (r !== 'ok') { T.log.push(`FAIL ${id}: ${r} (chapter ${g.story.chapter})`); return false; }
      g.interaction.use(); return true;
    };
    T.shut = () => { while (g.ui.stack.length && g.ui.stack.at(-1).closable) g.ui.close(); };
    T.click = (name) => { const b = [...g.ui.layer.querySelectorAll('button')].reverse().find((b) => b.textContent === name); if (!b) { T.log.push('FAIL no button ' + name); return; } b.click(); };
    T.walk = (keys, secs, until) => { g.player.keys = new Set(keys); for (let i = 0; i < secs * 20; i++) { g.update(0.05); if (until && until()) break; } g.player.keys.clear(); };
    T.expect = (cond, msg) => T.log.push((cond ? 'ok   ' : 'FAIL ') + msg);
  });
  const run = async (name, fn) => {
    await page.evaluate(fn).catch((e) => errors.push(name + ': ' + e.message));
    const log = await page.evaluate(() => T.log.splice(0));
    console.log('--- ' + name + '\n' + log.join('\n'));
  };

  await run('chapter 1', () => {
    const g = __game; g.newGame();
    T.use('bednote'); T.shut(); T.use('glass'); T.use('computer'); T.shut(); T.adv(12);
    T.expect(g.story.chapter === 2, 'reached chapter 2');
  });
  await run('chapter 2', () => {
    const g = __game, S = g.story; T.shut();
    T.use('frame_hall'); g.inspector.rotate(262, 0); g.inspector.render(1.7); T.shut();
    T.expect(g.journal.has('p_back'), 'back of photo recorded');
    T.use('freezer'); T.adv(1); T.use('basementkey'); T.use('ktap'); T.expect(g.inventory.has('basementkey'), 'thawed key');
    T.use('door_basement'); T.adv(1.5);
    g.player.teleport(0, -7.2, 0); T.walk(['KeyW'], 6, () => g.player.pos.z < -13);
    T.expect(g.player.pos.z < -13 && g.player.pos.y < -2.9, 'walked down the stairs ' + g.player.pos.z.toFixed(1) + ',' + g.player.pos.y.toFixed(1));
    T.walk(['KeyS'], 8, () => g.player.pos.z > -7);
    T.expect(g.player.pos.z > -7.5 && g.player.pos.y > -0.1, 'walked back up ' + g.player.pos.z.toFixed(1));
    T.use('switch_basement'); T.use('servicenotice'); T.shut(); T.use('tape1'); T.adv(3);
    T.use('recorder'); T.adv(90); T.expect(S.chapter === 3, 'reached chapter 3');
  });
  await run('chapter 3', () => {
    const g = __game, S = g.story; T.shut();
    T.use('phonebill'); T.shut();
    T.use('computer'); T.click('Records'); g.ui.layer.querySelector('input').value = 'Nora'; T.click('Unlock'); T.click('family_record (3).txt'); T.shut();
    T.expect(S.flags.unlocked, 'records unlocked');
    T.use('hallclock'); for (const b of ['Hour +', 'Hour +', 'Hour +', 'Min +10', 'Min +10', 'Min +10', 'Min +1', 'Min +1', 'Min +1', 'Min +1', 'Min +1']) T.click(b); T.click('Close the glass');
    T.expect(g.inventory.has('storagekey'), 'clock solved');
    T.use('door_storage'); T.adv(1.5);
    g.player.teleport(0.3, -3, -Math.PI / 2); T.walk(['KeyW'], 3, () => g.player.pos.x > 2.4);
    T.expect(S.chapter === 4, 'walked into storage, chapter 4');
  });
  await run('chapter 4', () => {
    const g = __game, S = g.story; T.adv(8);
    T.use('stocab'); T.adv(1); T.use('tape2'); T.use('drawing'); T.shut();
    if (!g.env.doors.get('door_storage').open) T.use('door_storage');
    T.adv(1.5); T.use('recorder'); T.adv(100); T.expect(S.flags.tape2, 'heard second tape');
    const sw = { bedlamp: 'lamp_bedlamp', kitchen: 'switch_kitchen', bathroom: 'switch_bathroom', living: 'switch_living' };
    for (const d of ['door_bedroom', 'door_living', 'door_bathroom', 'door_kitchen']) g.env.setDoor(d, true, { quiet: true, instant: true });
    for (const [l, id] of Object.entries(sw)) if (g.lighting.isOn(l)) T.use(id);
    for (const [l, id] of Object.entries(sw)) T.use(id);
    T.expect(S.flags.shelf, 'light sequence opened the shelf');
    T.adv(4);
    g.player.teleport(3.4, -3, -Math.PI / 2); T.walk(['KeyW'], 3, () => g.player.pos.x > 5.5);
    T.expect(g.player.pos.x > 5.4, 'walked into hidden room x=' + g.player.pos.x.toFixed(2));
    T.use('herletter'); T.shut(); T.expect(S.chapter === 5, 'reached chapter 5');
  });
  await run('chapter 5', () => {
    const g = __game, S = g.story; T.adv(2);
    T.use('farDoor'); T.adv(3); T.expect(g.player.pos.x > 30, 'in the long hall');
    g.player.teleport(40, 12, 0); T.walk(['KeyW'], 14);
    T.expect(g.player.pos.z > -8, 'facing forward loops (z=' + g.player.pos.z.toFixed(1) + ')');
    g.player.teleport(40, 12, Math.PI); T.walk(['KeyS'], 22, () => g.player.pos.z < -18);
    T.expect(g.player.pos.z < -17, 'walking backwards arrives (z=' + g.player.pos.z.toFixed(1) + ')');
    T.use('herjournal'); T.shut(); T.use('herhalf'); T.adv(20); T.shut();
    T.expect(S.chapter === 6, 'finale leads to chapter 6');
    T.adv(3);
    T.expect(!!g.meta.snapshots[6], 'chapter snapshot stored');
  });
  await run('save and continue', () => {
    const g = __game; g.save.autosave();
    const before = JSON.stringify([g.story.chapter, g.inventory.items, g.journal.entries.length, g.story.flags.shelf]);
    g.toMenu(); g.continueGame();
    T.expect(JSON.stringify([g.story.chapter, g.inventory.items, g.journal.entries.length, g.story.flags.shelf]) === before, 'state restored ' + before);
    for (let n = 2; n <= 6; n++) { g.loadChapter(n); T.adv(5); T.shut(); T.expect(g.story.chapter === n, 'chapter select ' + n); }
  });
  const ending = (name, body) => run('ending: ' + name, `(() => { const g = __game; g.loadChapter(6); T.shut(); for (const d of g.env.doors.values()) if (d.id !== 'door_back') { d.locked = false; g.env.setDoor(d.id, true, { quiet: true, instant: true }); } ${body}; T.expect(g.ended && g.meta.endings.at(-1) === '${name}', 'ending ${name}'); T.shut(); })()`);
  await ending('call', `T.use('phone'); T.adv(5); T.use('cot'); T.click('Do it'); T.adv(1)`);
  await ending('stay', `T.use('bed'); T.click('Do it'); T.adv(1)`);
  await ending('only', `if (!g.inventory.has('hallphoto')) T.use('frame_hall'); T.shut(); T.use('furnace'); T.click('Do it'); T.adv(5)`);
  await ending('other', `T.use('glovebox'); T.adv(1); T.use('halfphoto'); g.inventory.combine('halfphoto', 'herhalf'); T.expect(g.inventory.has('whole'), 'combined photo'); T.use('frame_hidden'); T.click('Do it'); T.adv(3)`);
  await ending('air', `T.use('nightdrawer'); T.adv(1); T.use('battery'); T.use('detector'); g.inventory.combine('battery', 'detector'); T.use('detector_mount'); T.adv(5); T.use('valve'); T.use('door_back'); T.adv(1.5); g.player.teleport(0, 5, Math.PI); T.walk(['KeyW'], 4, () => g.ended)`);
  await ending('rehearsal', `for (const [a,b] of [['cupboard',0]]) {} for (let i = 0; i < 7; i++) T.use('frag' + i), T.shut(); T.expect(g.meta.fragments.length === 7, 'all scraps'); g.lighting.flashOn = false; g.player.teleport(3.2 - 0.9, -17.2, -1.57); g.player.keys = new Set(['ControlLeft']); T.adv(16); g.player.keys.clear()`);

  await run('reachability sweep, both scrap layouts', () => {
    const g = __game;
    for (const k of [0, 1]) {
      g.meta.fragments = []; g.build([k,k,k,k,k,k,k]); g.playing = false;
      for (const d of g.env.doors.values()) g.env.setDoor(d.id, true, { quiet: true, instant: true });
      for (let i = 0; i < 7; i++) T.expect(T.aim('frag' + i) === 'ok', `layout ${k} scrap ${i}`);
    }
    const inside = ['basementkey', 'tape2', 'battery', 'halfphoto'];
    for (const id of g.env.interactables.keys()) if (!inside.includes(id) && !id.startsWith('frag')) { const r = T.aim(id); if (r !== 'ok') T.log.push(`note ${id}: ${r}`); }
    g.toMenu();
  });
  await run('soak: director and every anomaly', () => {
    const g = __game;
    const spots = [[-3, -5], [0, -2], [3, 0.5], [-5, 3], [2.5, -6], [0, -15], [8, 1], [0, 9], [2.5, -3], [6, -2.5]];
    for (let ch = 1; ch <= 6; ch++) {
      g.newGame(); g.story.chapter = ch; g.story.objective = '';
      let n = 0;
      for (let i = 0; i < 90; i++) { if (i % 9 === 0) { const s = spots[(n++) % spots.length]; g.player.teleport(...s); g.lighting.flashOn = i % 2 === 0; } T.adv(10); g.story.renderTV(); T.shut(); if (!g.playing) g.startPlaying(); }
      const h = g.distortion.history.map((x) => x.id);
      let repeat = 0; h.forEach((id, i) => { if (h.slice(Math.max(0, i - 5), i).includes(id)) repeat++; });
      T.expect(repeat === 0, `chapter ${ch}: ${h.length} anomalies in 15 min, ${new Set(h).size} distinct, sightings ${g.entity.sightings}`);
    }
    g.newGame(); g.story.chapter = 6;
    let ran = 0;
    for (const a of g.distortion.registry) { g.player.teleport(0, -1); g.distortion.run(a); T.adv(3); g.story.frame = 3; g.story.renderTV(); ran++; }
    T.adv(30);
    T.expect(true, ran + ' anomalies forced without throwing');
  });
  await run('guaranteed glimpse, chapters 2-5', () => {
    const g = __game;
    for (let ch = 2; ch <= 5; ch++) {
      g.newGame(); T.shut(); g.story.chapter = ch; g.director.next = 1e9;
      g.player.teleport(0, 3, 0); T.adv(50); T.shut();
      T.expect(g.story.flags['seen' + ch] && g.entity.sightings > 0, `chapter ${ch}: figure appeared in view`);
    }
  });
  console.log('CONSOLE:', [...new Set(errors.filter((e) => !/GL Driver/.test(e)))].slice(0, 15).join('\n') || 'clean');
  await browser.close();
})();
