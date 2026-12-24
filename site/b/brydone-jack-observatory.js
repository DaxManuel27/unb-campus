// William Brydone Jack Observatory, 1851. Design: ref/A/brydone-jack-observatory/sheet.md
const C = [-1.4, -1.37], A = 2.33, oct = (a, n = 8) => Array.from({ length: n }, (_, i) => { const t = (i - .5) * Math.PI / 4, r = a / Math.cos(Math.PI / 8); return [C[0] + Math.cos(t) * r, C[1] + Math.sin(t) * r]; });
const wall = { mat: 'siding', color: 'wall' }, base = { h: .16, mat: 'rubble', color: '#8d8a84' }, tr = { w: .13, out: .03, color: 'trim', mat: 'paint' };
const roof = (axis, h, ridge) => ({ type: 'gable', axis, h, ridge, over: .28, mat: 'seam', thick: .12 });
export default {
  idx: 1276, name: 'William Brydone Jack Observatory',
  colors: { wall: '#e9ebe8', trim: '#f3f3f0', roof: '#93b69c', frame: '#f0f0ec', door: '#35705a', iron: '#222' },
  win: { S: { w: .95, h: 1.5, panes: [3, 2], surround: tr, sill: { color: 'trim', mat: 'paint', out: .07 }, tint: '#4b5a5c' }, D: { w: .84, h: 2.08, type: 'door', color: 'door', flush: true, depth: .1, surround: tr } },
  masses: [
    { id: 'n', poly: [[-3.6, -.15], [1.17, -.15], [1.17, 4.48], [-3.41, 4.46]], top: 3.08, wall, base, roof: roof('y', 1.22, -1.15), faces: { 0: { hide: true }, 1: { items: [{ win: 'S', u: 2.0, z: 1 }] }, 2: {}, 3: { items: [{ win: 'D', u: 4.05, z: .22 }] } } },
    { id: 'e', poly: [[-1.4, -3.32], [4.77, -3.29], [4.74, .78], [-1.4, .77]], top: 3.02, wall, base, roof: roof('x', 1.3, -1.33), faces: { 1: { items: [{ win: 'S', u: 1.9, z: 1.1 }] }, 3: { hide: true } } },
    { id: 't', poly: oct(A), top: 5.42, wall, base, roof: { type: 'pyramid', h: 1.75, over: .48, mat: 'metal', hips: { mat: 'metal', color: '#7fa58b', w: .07 } } }
  ],
  extra(k) {
    const P = { mat: 'paint', color: 'trim' };
    k.prism(oct(.34), 7, 7.25, { mat: 'metal', color: 'roof' }); k.prism(oct(.4), 7.24, 7.31, { mat: 'metal', color: '#7fa58b' });
    // soffit fascia and the little brackets
    k.sweep(oct(A), [[0, 4.92], [.42, 4.92], [.46, 5.1]], P);
    for (let i = 0; i < 8; i++) { const f = k.on('t', i), m = f.len / 2; for (const s of [-.14, .14]) { f.slab(m + s, 4.45, .07, .5, 0, .07, P); f.slab(m + s, 4.83, .07, .1, 0, .4, P); k.beam(f.p(m + s, 4.55, .05), f.p(m + s, 4.85, .32), .06, .06, P); } }
    // corner boards and boxed cornice returns
    const cb = (id, i, u, z0, z1) => k.on(id, i).box(u, z0, .13, z1 - z0, .025, P);
    for (const [id, i, a, b] of [['n', 1, 4.56, 0], ['n', 2, .07, 1], ['n', 2, 4.51, 1], ['n', 3, .07, 0], ['e', 0, 6.1, 0], ['e', 1, .07, 1], ['e', 1, 4, 1], ['e', 2, .07, 0]]) cb(id, i, a, -.9, 3.02);
    for (const [id, i, L] of [['n', 2, 4.58], ['e', 1, 4.07]]) { const f = k.on(id, i); for (const u of [.1, L - .1]) f.slab(u, 2.84, .7, .2, -.02, .29, P); }
    for (const i of [1, 3]) k.on('n', i).box(k.on('n', i).len / 2, 2.86, k.on('n', i).len, .18, .05, P); for (const i of [0, 2]) k.on('e', i).box(3, 2.8, 6, .18, .05, P);
    k.chimney(-1.15, 3.7, 3.9, .55, .55, 1.45, { color: '#7a4a3c', cap: '#6e4438' });
    const w = k.on('n', 3), t = k.on('t', 4); w.steps({ u: 4.05, w: 1.3, z: .2, rise: .15, landing: .5, mat: 'stone', color: '#8d8a84' });
    t.box(.55, 1.4, .46, .66, .04, { mat: 'metal', color: '#6b3a2a' }); t.box(.55, 1.34, .54, .05, .06, P);
  }
};
