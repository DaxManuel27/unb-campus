// Wilfred Keirstead Hall, 1968, Larson & Larson. Design: ref/D/keirstead-hall/sheet.md
const R = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], K = (a, n) => Array.from({ length: n }, (_, i) => a + 3.25 * i);
const cornice = { h: .5, out: .4, color: 'trim', mat: 'paint' }, roof = { type: 'gable', over: .45, thick: .16, mat: 'seam', color: 'roof' };
const fl = (at, z = 2) => [{ win: 'A', z, at }, { win: 'A', z: 5.5, at }, { win: 'A', z: 9, at }];
export default {
  idx: 72, name: 'Keirstead Hall',
  colors: { wall: '#84503f', trim: '#ece9e0', roof: '#7a8770', base: '#b9b4a6', frame: '#f1eee6', door: '#f0eee6', iron: '#1c1c1e' },
  win: {
    A: { w: 1.36, h: 2.08, reveal: 'trim', panes: [4, 2], fw: .12, sill: { h: .16, out: .08 } }, B: { w: 1.25, h: 2, reveal: 'trim', panes: [4, 2], fw: .12, sill: { h: .14 } },
    F: { w: 1.5, h: .76, type: 'fixed', shape: 'arch', panes: [4, 1], bar: .05, fw: .1, sill: { h: .12 }, head: { type: 'key', h: .14, mat: 'paint' } },
    R: { w: 1.9, h: 3.95, type: 'blind', shape: 'arch', depth: .22, fill: { color: '#754536' }, sill: false }, G: { w: 1.1, h: 2.3, type: 'door', glass: .75, panes: [3, 4], color: 'door', surround: { w: .12, mat: 'paint' } },
    E: { w: 1.6, h: 3, type: 'door', leaves: 2, glass: 1, transom: .5, color: 'door', depth: .2 }
  },
  masses: [
    { id: 'A', poly: R(-27, -6.8, -7.2, 6.75), top: 11.45, cornice, bands: [{ z: 1.2, h: .25, out: .05, color: 'trim', mat: 'paint', faces: [2] }], roof: { ...roof, axis: 'x', h: 2.55 },
      faces: { 0: { rows: [{ win: 'A', z: 1.9, at: K(1.7, 5) }, ...fl(K(1.7, 6)).slice(1)], items: [{ win: 'G', u: 17.95, z: 1.35 }] }, 2: { wall: {}, rows: fl(K(1.7, 6)), items: [{ win: { win: 'G', glass: 0 }, u: 8.1, z: -2.7 }] }, 3: { rows: fl([2.9, 6.75, 10.6]), items: [{ win: 'F', u: 6.775, z: 12.3 }] }, 1: {} } },
    { id: 'B', poly: R(-7.3, -8.3, 22.1, 8.6), top: 11.5, cornice, bands: [{ z: 1.55, h: .25, out: .05, color: 'trim', mat: 'paint', faces: [2] }], roof: { ...roof, axis: 'x', h: 3.25 },
      faces: { 0: { rows: [{ win: 'A', z: 2, at: K(1.6, 9).filter((_, i) => i !== 4) }, ...fl(K(1.6, 9)).slice(1)], items: [{ win: 'E', u: 14.6, z: 1.45 }] }, 1: {}, 3: {}, 2: { rows: [...fl(K(1.7, 9)), { win: 'R', z: -2.6, at: K(1.7, 9) }] } } },
    { id: 'C', poly: R(22, -5.9, 25.8, 5.35), top: 11.5, cornice, bands: [{ z: 1.35, h: .25, out: .05, color: 'trim', mat: 'paint' }], roof: { ...roof, axis: 'x', h: 2.2 },
      faces: { 0: { rows: fl([1.9]) }, 2: { rows: fl([1.9]) }, 1: { rows: [{ win: 'A', z: 2, at: [2.2, 8.9] }, ...fl([2.35, 5.6, 8.85]).slice(1)], items: [{ win: 'E', u: 5.6, z: 1.2 }] } } }
  ],
  extra(k) {
    const W = { mat: 'paint', color: 'trim' }, B = { mat: 'brick', color: 'wall' }, S = { mat: 'seam', color: 'roof' }, ST = { mat: 'ashlar', color: 'trim' }, C = { mat: 'concrete', color: 'base' }, I = { mat: 'metal', color: 'iron' };
    // concrete plinth stepping with the ground
    const pl = (id, face, h) => { const f = k.on(id, face), n = Math.ceil(f.len / 2.2); for (let i = 0; i < n; i++) { const u = (i + .5) * f.len / n, g = f.ground(u); f.box(u, g - 1, f.len / n, 1 + h, .035, C); } };
    pl('A', 0, .3); pl('A', 3, .4); pl('A', 2, .3); pl('B', 0, .25); pl('B', 1, .3); pl('B', 2, .2); pl('B', 3, .3); pl('C', 0, .3); pl('C', 1, .35); pl('C', 2, .35);
    // cross gables with white pediments
    k.mass({ id: 'X', poly: R(2.05, -8.36, 12.55, 8.66), z0: 11.45, top: 11.52, noWalls: true, roof: { ...roof, axis: 'y', h: 2.05 } });
    for (const [y, s] of [[-8.38, 1], [8.68, -1]]) { const a = [2.05, y, 11.5], b = [12.55, y, 11.5], c = [7.3, y, 13.7]; s > 0 ? k.mesh([a, b, c], W) : k.mesh([b, a, c], W); }
    const E = k.on('C', 1); k.mesh([E.p(0, 11.5, .02), E.p(E.len, 11.5, .02), E.p(E.len / 2, 13.68, .02)], W);
    // brick jambs fill of the rear arcade: lower sashes, doors, keystones
    const N = k.on('B', 2); K(1.7, 9).forEach((u, i) => { const g = { ...N, p: (a, b, d = 0) => N.p(a, b, d - .2) }; if (i === 4) k.opening(g, { win: 'G', surround: false }, u, -2.6, true); else { k.opening(g, { win: 'B' }, u, -1.5, true); g.box(u, -1.62, 1.45, .13, .1, W); } k.ring(N, u - .95, -2.6, k.outline({ w: 1.9, h: 3.95, shape: 'arch' }), .22, .02, k.opt({ mat: 'brick', color: '#6f4030' }), false, true); N.box(u, 1.3, .28, .42, .1, W); });
    // white panels under the south pediment
    const F = k.on('B', 0); for (const u of [11.35, 14.6, 17.85]) { F.box(u, 7.55, 1.55, 1.48, .05, W); for (const [z, h] of [[5.4, 2.2], [9, 2.1]]) for (const s of [-1, 1]) F.box(u + s * .75, z, .16, h, .05, W); }
    // entrances
    const seg = (f, u, z, w, h, o) => { const n = 10, y = t => h * (1 - (2 * t - 1) ** 2); for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, x = t => u + (t - .5) * w; k.hexa([f.p(x(a), z, o - .15), f.p(x(b), z, o - .15), f.p(x(b), z, 0), f.p(x(a), z, 0), f.p(x(a), z + y(a), o - .15), f.p(x(b), z + y(b), o - .15), f.p(x(b), z + y(b), 0), f.p(x(a), z + y(a), 0)], k.opt(ST)); k.hexa([f.p(x(a), z + y(a), o), f.p(x(b), z + y(b), o), f.p(x(b), z + y(b), 0), f.p(x(a), z + y(a), 0), f.p(x(a), z + y(a) + .18, o), f.p(x(b), z + y(b) + .18, o), f.p(x(b), z + y(b) + .18, 0), f.p(x(a), z + y(a) + .18, 0)], k.opt(ST)); } };
    const ent = (f, u, z) => { for (const s of [-1, 1]) { f.box(u + s * 1, z, .42, 3.05, .2, ST); f.box(u + s * 1, z, .5, .25, .26, ST); f.box(u + s * 1, z + 2.8, .5, .15, .26, ST); } f.box(u, z + 2.95, 2.5, .35, .22, ST); f.box(u, z + 3.3, 2.95, .14, .42, ST); seg(f, u, z + 3.42, 2.9, .45, .42); for (const s of [-1, 1]) { f.box(u + s * 1.75, z + 1.95, .2, .42, .24, { ...I, fine: true }); f.box(u + s * 1.75, z + 2, .14, .3, .28, { mat: 'paint', color: '#efe6c8', fine: true }); } };
    ent(E, 5.6, 1.2); E.steps({ u: 5.6, w: 2.2, z: 1.2, landing: 1.3, rails: true, ...C }); ent(F, 14.6, 1.45); F.steps({ u: 14.6, w: 2.6, z: 1.45, landing: 1, ...C });
    k.on('A', 0).steps({ u: 17.95, w: 1.5, z: 1.35, landing: .9, ...C });
    const G = k.on('A', 3), tx = { color: '#f2f0ea', font: '600 100px Georgia,serif' }; G.text('WILFRED KEIRSTEAD HALL', 6.75, 8.15, .3, { ...tx, w: 5.6 }); G.text('38', .95, 4.3, .5, { color: '#c9c8c2', font: '600 100px Georgia,serif' }); E.text('WILFRED KEIRSTEAD HALL', 5.6, 8.1, .3, { ...tx, w: 5.6 });
    // chimneys
    for (const [x, h] of [[-6.2, 17.55], [21, 17.45]]) { k.chimney(x, 0, 13.4, 2, 3.6, h - 13.4); for (const s of [-1, 1]) k.box(x, s * 1.81, h - 1.6, .9, .04, 1, { mat: 'louver', color: '#2a2b2b' }); }
    // low wall at the road corner, sign post, court wall
    const wall = (a, b, h) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), rot = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, g = k.ground(x, y); k.box(x, y, g - 1, l, .36, h + 1, { ...B, rot }); k.box(x, y, g + h, l + .08, .5, .16, { ...W, rot }); };
    wall([-26.6, 6.6], [-29.6, 7.6], 1.3); wall([-29.6, 7.6], [-32.6, 8.6], 1.2); { const g = k.ground(-32.9, 8.7); k.box(-32.9, 8.7, g - .5, .75, .75, 2.1, B); k.box(-32.9, 8.7, g + 1.6, .9, .9, .16, W); }
    { const x = -31.6, y = 3.5, g = k.ground(x, y); for (const s of [-1, 1]) k.box(x, y + s * .65, g - .3, .12, .12, 2.6, W); k.box(x, y, g + .9, .1, 1.25, 1.5, { mat: 'paint', color: '#f1f1ee' }); k.box(x, y, g + 2.1, .12, 1.25, .12, { mat: 'paint', color: '#a8322c' }); }
    // rusty steel sculpture beside the path
    { const x = 31, y = 10, g = k.ground(x, y), U = { mat: 'metal', color: '#5a3228' }; k.box(x, y, g - .2, .3, .3, 4, U); for (const [z, d, r] of [[.6, .8, 15], [1.5, .7, 50], [2.3, .9, -20], [3.1, .7, 35]]) k.box(x, y, g + z, d, .3, .5, { ...U, rot: r }); }
  }
};
