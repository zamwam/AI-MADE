// All textures are generated on canvas, so the game ships with no image files.
import * as THREE from 'three';

function canvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  return c;
}
export function tex(c, repeat) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}
function speckle(g, w, h, n, a) {
  for (let i = 0; i < n; i++) {
    const v = Math.random() < 0.5 ? 0 : 255;
    g.fillStyle = `rgba(${v},${v},${v},${Math.random() * a})`;
    g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
}

export const surface = {
  wall: (color) => canvas(256, 256, (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 3500, 0.07);
    for (let x = 0; x < w; x += 32) { g.fillStyle = 'rgba(0,0,0,0.035)'; g.fillRect(x, 0, 2, h); }
    const grd = g.createLinearGradient(0, h * 0.75, 0, h);
    grd.addColorStop(0, 'rgba(30,20,10,0)'); grd.addColorStop(1, 'rgba(30,20,10,0.22)');
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
  }),
  wood: (base) => canvas(512, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 64) {
      g.fillStyle = `rgba(0,0,0,${Math.random() * 0.18})`; g.fillRect(0, y, w, 64);
      g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, y, w, 2); g.fillRect(Math.random() * w, y, 2, 64);
      for (let i = 0; i < 22; i++) {
        g.strokeStyle = `rgba(20,8,0,${0.08 + Math.random() * 0.12})`;
        g.beginPath(); const yy = y + Math.random() * 64; g.moveTo(0, yy);
        g.bezierCurveTo(w / 3, yy + 6 * Math.random() - 3, (2 * w) / 3, yy + 6 * Math.random() - 3, w, yy); g.stroke();
      }
    }
    speckle(g, w, h, 2500, 0.08);
  }),
  tile: (a, b) => canvas(256, 256, (g) => {
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) {
      g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 64, y * 64, 64, 64);
      g.strokeStyle = 'rgba(40,40,35,0.7)'; g.lineWidth = 2; g.strokeRect(x * 64, y * 64, 64, 64);
    }
    speckle(g, 256, 256, 1800, 0.1);
  }),
  concrete: () => canvas(256, 256, (g) => {
    g.fillStyle = '#6b6964'; g.fillRect(0, 0, 256, 256);
    speckle(g, 256, 256, 9000, 0.18);
    for (let i = 0; i < 7; i++) {
      g.strokeStyle = 'rgba(15,12,10,0.45)'; g.beginPath();
      let x = Math.random() * 256, y = Math.random() * 256; g.moveTo(x, y);
      for (let j = 0; j < 8; j++) { x += Math.random() * 30 - 15; y += Math.random() * 30 - 8; g.lineTo(x, y); }
      g.stroke();
    }
  }),
  grass: () => canvas(256, 256, (g) => {
    g.fillStyle = '#34482e'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4000; i++) {
      g.strokeStyle = `rgba(${40 + Math.random() * 40},${60 + Math.random() * 50},30,0.6)`;
      const x = Math.random() * 256, y = Math.random() * 256;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.random() * 4 - 2, y - 3 - Math.random() * 5); g.stroke();
    }
  }),
};

export function wrap(g, text, x, y, maxW, lh) {
  for (const para of String(text).split('\n')) {
    let line = '';
    for (const word of para.split(' ')) {
      const test = line ? line + ' ' + word : word;
      if (g.measureText(test).width > maxW && line) { g.fillText(line, x, y); y += lh; line = word; } else line = test;
    }
    g.fillText(line, x, y); y += lh;
  }
  return y;
}

export function paper(text, { bg = '#d9d2bf', ink = '#22201c', size = 26, w = 512, h = 512, font = 'Georgia, serif' } = {}) {
  return tex(canvas(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 2500, 0.05);
    g.fillStyle = ink; g.font = `${size}px ${font}`; g.textBaseline = 'top';
    wrap(g, text, 34, 40, w - 68, size * 1.35);
  }));
}

function person(g, x, base, s, { shirt, face = 'normal', hair = '#2b1d14', long = false }) {
  g.fillStyle = shirt;
  g.beginPath(); g.moveTo(x - 38 * s, base); g.lineTo(x - 26 * s, base - 95 * s);
  g.quadraticCurveTo(x, base - 112 * s, x + 26 * s, base - 95 * s); g.lineTo(x + 38 * s, base); g.fill();
  const hy = base - 130 * s;
  g.fillStyle = hair; g.beginPath(); g.ellipse(x, hy - 3 * s, 25 * s, 29 * s, 0, 0, 7); g.fill();
  if (long) g.fillRect(x - 25 * s, hy - 5 * s, 50 * s, 42 * s);
  if (face === 'blank') {
    g.fillStyle = '#eeeae0'; g.fillRect(x - 19 * s, hy - 22 * s, 38 * s, 47 * s);
    g.strokeStyle = '#111'; g.lineWidth = 1.5;
    for (let i = 0; i < 40; i++) {
      g.beginPath(); g.moveTo(x - 17 * s + Math.random() * 34 * s, hy - 20 * s + Math.random() * 43 * s);
      g.lineTo(x - 17 * s + Math.random() * 34 * s, hy - 20 * s + Math.random() * 43 * s); g.stroke();
    }
    return;
  }
  g.fillStyle = '#c89f82'; g.beginPath(); g.ellipse(x, hy + 3 * s, 19 * s, 23 * s, 0, 0, 7); g.fill();
  g.fillStyle = '#1a120d';
  g.fillRect(x - 10 * s, hy - 2 * s, 5 * s, 3 * s); g.fillRect(x + 5 * s, hy - 2 * s, 5 * s, 3 * s);
  g.strokeStyle = '#5c2f28'; g.lineWidth = 2 * s; g.beginPath();
  if (face === 'wide') { g.ellipse(x, hy + 15 * s, 5 * s, 9 * s, 0, 0, 7); g.fillStyle = '#100808'; g.fill(); }
  else { g.moveTo(x - 7 * s, hy + 14 * s); g.quadraticCurveTo(x, hy + 18 * s, x + 7 * s, hy + 14 * s); }
  g.stroke();
}

// Family photographs. Variants change who is in them.
export function photo(variant = 'alone') {
  return tex(canvas(384, 288, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#8d9aa0'); sky.addColorStop(0.6, '#b9ae92'); sky.addColorStop(1, '#4d4a34');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    g.fillStyle = '#3f4a46'; g.fillRect(0, 150, w, 40);
    const you = { shirt: '#394b63' }, nora = { shirt: '#8a3a30', long: true };
    if (variant === 'alone') person(g, 140, 288, 1.25, you);
    if (variant === 'two') { person(g, 135, 288, 1.25, you); person(g, 255, 288, 1.1, nora); }
    if (variant === 'closer') { person(g, 135, 288, 1.25, you); person(g, 255, 288, 1.1, nora); person(g, 196, 250, 0.8, { shirt: '#0b0b0b', face: 'blank' }); }
    if (variant === 'blank') { person(g, 135, 288, 1.25, you); person(g, 255, 288, 1.1, { ...nora, face: 'blank' }); }
    if (variant === 'hers') { person(g, 135, 288, 1.25, { ...you, face: 'blank' }); person(g, 255, 288, 1.1, nora); }
    if (variant === 'wrong') { person(g, 135, 288, 1.25, { ...you, face: 'wide' }); person(g, 255, 288, 1.1, { ...nora, face: 'wide' }); }
    if (variant === 'empty') { g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(110, 110, 50, 178); }
    g.fillStyle = 'rgba(120,80,30,0.18)'; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 3000, 0.09);
    g.strokeStyle = '#e6e0d0'; g.lineWidth = 16; g.strokeRect(0, 0, w, h);
  }));
}

export function faceCard() {
  return tex(canvas(128, 160, (g) => {
    g.fillStyle = '#d8d4c8'; g.fillRect(0, 0, 128, 160);
    speckle(g, 128, 160, 900, 0.2);
    g.strokeStyle = 'rgba(8,8,8,0.85)';
    for (let i = 0; i < 130; i++) {
      g.lineWidth = Math.random() * 2;
      g.beginPath(); g.moveTo(20 + Math.random() * 88, 30 + Math.random() * 100);
      g.lineTo(20 + Math.random() * 88, 30 + Math.random() * 100); g.stroke();
    }
  }));
}
