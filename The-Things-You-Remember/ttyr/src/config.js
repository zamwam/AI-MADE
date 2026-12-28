// Tunable options. Change these to adjust pacing and difficulty.
export const CONFIG = {
  player: { radius: 0.27, eye: 1.62, crouchEye: 1.02, walk: 2.1, sprint: 3.7, crouch: 1.05, gravity: 14, jump: 4.2 },
  reach: 2.3,
  wallHeight: 2.7,
  director: {
    // seconds between anomalies, per chapter (index 0 unused). Lower = more frequent.
    interval: [0, 999, 38, 30, 24, 22, 26],
    jitter: 0.4,          // +/- fraction of randomness on the interval
    calmAfterMajor: 45,   // enforced quiet after a big event
    sightingGap: 80,      // minimum seconds between figure sightings
  },
  defaults: {
    sensitivity: 1, master: 0.9, music: 0.6, effects: 0.9, brightness: 1,
    quality: 'high', motion: true, subtitles: true, resolution: 1,
  },
};

// x0,x1,z0,z1 bounds used for room tracking
export const ROOMS = {
  bedroom:  { name: 'Bedroom',      b: [-6, -1.2, -8, -3] },
  bathroom: { name: 'Bathroom',     b: [1.2, 4.5, -8, -4.5] },
  storage:  { name: 'Storage room', b: [1.2, 4.5, -4.5, -1.5] },
  living:   { name: 'Living room',  b: [-7, -1.2, -3, 6] },
  kitchen:  { name: 'Kitchen',      b: [1.2, 6.5, -1.5, 6] },
  garage:   { name: 'Garage',       b: [6.5, 11.5, -1.5, 6] },
  hallway:  { name: 'Hallway',      b: [-1.2, 1.2, -8, 6] },
  basement: { name: 'Basement',     b: [-4, 4, -19, -8] },
  backyard: { name: 'Backyard',     b: [-7, 11.5, 6, 14] },
  hidden:   { name: 'The other room', b: [4.5, 8, -6, -1.5] },
  corridor: { name: 'The long hall', b: [38.8, 41.2, -16, 14] },
  herroom:  { name: 'Her room',     b: [37, 43, -22, -16] },
};

export function roomAt(x, z) {
  for (const [id, r] of Object.entries(ROOMS)) {
    const [x0, x1, z0, z1] = r.b;
    if (x >= x0 && x <= x1 && z >= z0 && z <= z1) return id;
  }
  return 'hallway';
}

export const groundAt = (x, z) => {
  if (x > 20 || z >= -8 || Math.abs(x) > 4.2) return 0;
  return z > -12 ? (-3 * (-8 - z)) / 4 : -3;
};
