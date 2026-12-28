const open = require('./shot');
(async () => {
  const { browser, page, errors } = await open();
  const S = process.argv[2];
  await page.waitForTimeout(2500);
  await page.screenshot({ path: S + '/menu.png' });
  await page.getByRole('button', { name: 'New Game' }).click();
  await page.waitForTimeout(1500);
  const views = { bed: [-2.2, -4.2, 0.85, -0.25], hall: [0, 4.5, 0, -0.05], kitchen: [1.9, -0.6, -2.55, -0.25], living: [-1.8, 4.6, 0.8, -0.2], bath: [1.8, -6.2, -1.2, -0.15], base: [0, -12.6, 0, -0.1], yard: [0, 7, 3.14, 0], garage: [7, 0, -2.0, -0.2] };
  for (const [n, [x, z, yaw, pitch]] of Object.entries(views)) {
    await page.evaluate(([x, z, yaw, pitch]) => { const g = __game; g.player.teleport(x, z, yaw); g.player.pitch = g.player.smoothPitch = pitch; g.lighting.flashOn = z < -12 || z > 6; g.director.next = 1e9; for (const l of ['bedroom','bathroom','garage','basement','storage','kitchen']) g.lighting.set(l, true); }, [x, z, yaw, pitch]);
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${S}/${n}.png` });
  }
  console.log(errors.slice(0, 10).join('\n') || 'no console errors');
  await browser.close();
})();
