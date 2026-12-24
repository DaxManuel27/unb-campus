// Thomas Carleton Hall, 1960, Larson & Larson. Design: ref/D/carleton-hall/sheet.md
const R = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], K = (a, d, n) => Array.from({ length: n }, (_, i) => a + d * i);
const cornice = { h: .4, out: .35, color: 'trim', mat: 'paint' }, roof = { type: 'gable', over: .4, thick: .16, mat: 'seam', color: 'roof' }, bnd = f => [{ z: 2.55, h: .25, out: .06, color: 'trim', mat: 'paint', faces: f }];
const N = K(1.85, 3.5, 9), S2 = K(1.6, 2.9, 5).map(u => u + 11.1), W17 = K(1.5, 2.9, 10), E1 = K(1, 3.35, 9), BAY = K(1.75, 3.47, 10);
export default {
  idx: 44, name: 'Carleton Hall',
  colors: { wall: '#84503f', trim: '#ebe8df', roof: '#778a69', stone: '#cfc9b8', frame: '#f1eee6', door: '#f0eee6', iron: '#1c1c1e', sun: '#6b4a40', base: '#a9a69b' },
  win: {
    A: { w: 1.34, h: 2.08, reveal: 'trim', panes: [4, 3], fw: .11, sill: { h: .12, mat: 'brick', color: '#6f4030' }, head: { h: .32, ext: .12, mat: 'brick', color: '#754535', out: .012 } }, G: { w: 1.24, h: 1.55, reveal: 'trim', panes: [4, 3], fw: .11, sill: { h: .12, mat: 'brick', color: '#6f4030' } },
    W: { w: 1.26, h: 1.9, reveal: 'trim', panes: [4, 3], fw: .11, sill: { h: .14, out: .07 } }, S: { w: 1.28, h: 1.65, reveal: 'trim', panes: [4, 2], fw: .11, sill: { h: .14, out: .07 } }, S0: { w: 1.15, h: 1.15, reveal: 'trim', panes: [4, 1], fw: .1, sill: { h: .12 } }, T: { w: 1.32, h: 2.22, reveal: 'trim', panes: [4, 3], fw: .11, sill: { h: .14, out: .07 } }, U: { w: .9, h: 1.6, reveal: 'trim', panes: [3, 2], fw: .1, sill: { h: .12 } },
    V: { w: .7, h: .9, type: 'louver', frame: '#3a3532', sill: false }, C: { w: 2.75, h: 1.25, type: 'curtain', panes: [5, 2], bar: .06, reveal: 'trim' }, D: { w: 1.05, h: 2.45, type: 'door', glass: .5, panes: [2, 3], color: 'door', surround: { w: .14, mat: 'paint' } },
    P: { w: 1.5, h: 2.1, type: 'door', leaves: 2, glass: .5, panes: [2, 3], color: 'door', depth: .2 }, P0: { w: 1.75, h: 2.05, type: 'door', leaves: 2, glass: .5, panes: [2, 2], color: '#3b3732' }, X: { w: 1.85, h: 3.2, type: 'fixed', shape: 'arch', panes: [5, 7], bar: .05, fw: .1, tint: '#4b5a4c', surround: { w: .15, mat: 'paint' }, sill: { h: .15 } }, Q: { w: 1.8, h: 2.1, type: 'door', leaves: 2, glass: .4, panes: [2, 3], color: 'door', surround: { w: .38, out: .1, mat: 'paint' } }
  },
  masses: [
    { id: 'main', poly: R(-10.95, 2.3, 20.4, 18.4), top: 9.35, cornice, bands: bnd([1, 2, 3]), roof: { ...roof, axis: 'x', h: 3.45 }, faces: {
      0: { rows: [{ win: 'S', z: 3.6, at: S2 }, { win: 'S', z: 6.75, at: S2 }, { win: 'S0', z: .4, at: S2 }] }, 1: { rows: [{ win: 'V', z: 9.8, at: [4.6, 11.5] }] }, 3: { rows: [{ win: 'V', z: 9.8, at: [4.6, 11.5] }] },
      2: { rows: [{ win: 'G', z: .45, at: N.filter((_, i) => i !== 4) }, { win: 'A', z: 3.35, at: N.filter((_, i) => i !== 4) }, { win: 'A', z: 6.75, at: N }], items: [{ win: 'P', u: 15.85, z: 2.7 }] } } },
    { id: 'west', poly: R(-20.4, 2.35, -11.1, 17.2), top: 5.95, cornice, roof: { ...roof, axis: 'x', h: 3.05 }, faces: { 0: { rows: [{ win: 'T', z: 2.6, at: [1.8, 4.6] }] }, 1: { hide: true }, 2: { rows: [{ win: 'T', z: 2.6, at: [1.6, 4.5, 7.4] }] }, 3: { rows: [{ win: 'T', z: 2.6, at: [2.4, 5.8, 9.1, 12.5] }], items: [{ win: 'U', u: 7.43, z: 6.5 }] } } },
    { id: 'east', poly: R(20.3, 2.05, 29.85, 17), top: 5.95, cornice, roof: { ...roof, axis: 'x', h: 3.05 }, faces: { 0: { rows: [{ win: 'T', z: 2.6, at: [1.8, 4.7, 7.7] }] }, 3: { hide: true }, 2: { rows: [{ win: 'T', z: 2.6, at: [2, 4.9, 7.8] }] }, 1: { rows: [{ win: 'T', z: 2.6, at: [2.4, 5.8, 9.1, 12.5] }], items: [{ win: 'U', u: 7.47, z: 6.5 }] } } },
    { id: 'south', poly: R(-14.9, -32.6, -1.9, -3.3), top: 9.25, cornice: { ...cornice, faces: [1, 2, 3] }, roof: { ...roof, axis: 'y', h: 2.85, over: .3 }, faces: { 0: { hide: true }, 2: {}, 1: { rows: [{ win: 'S', z: 3.9, at: E1 }, { win: 'S', z: 6.75, at: E1 }] }, 3: { rows: [{ win: 'W', z: .45, at: W17 }, { win: 'W', z: 3.6, at: W17 }, { win: 'W', z: 6.75, at: W17 }] } } },
    { id: 'link', poly: R(-10.5, -3.4, -1.95, 2.4), top: 9.3, cornice: { ...cornice, faces: [1, 3] }, roof: { type: 'flat', parapet: .1, cap: 'trim' }, faces: { 0: { hide: true }, 2: { hide: true }, 1: { rows: [{ win: 'S', z: 3.9, at: [1.95] }, { win: 'S', z: 6.75, at: [1.95] }] }, 3: {} } },
    { id: 'low', poly: R(-14.3, -3.35, -10.4, 2.4), top: 6.2, cornice: { ...cornice, h: .3, out: .15, faces: [3] }, roof: { type: 'flat', parapet: .1, cap: 'trim' }, faces: { 0: { hide: true }, 1: { hide: true }, 2: { hide: true }, 3: { items: [{ win: 'S', u: 2, z: 3.6 }, { win: 'S', u: 4.4, z: 3.6 }, { win: { win: 'D', leaves: 2, w: 1.4 }, u: 3.2, z: .1 }] } } },
    { id: 'sun', poly: R(-1.95, -32.5, .3, 2.32), top: 3.1, bands: [{ z: 2.72, h: .4, out: .1, color: 'trim', mat: 'paint', faces: [1] }], roof: { type: 'shed', dir: '-x', h: .45, over: .12, thick: .12, mat: 'seam', color: 'sun' }, faces: { 0: { hide: true }, 2: { hide: true }, 3: { hide: true }, 1: { rows: [{ win: 'C', z: 1.4, at: BAY.filter((_, i) => i !== 1 && i !== 8) }], items: [{ win: 'D', u: BAY[1], z: .1 }, { win: 'D', u: BAY[8], z: .1 }] } } },
    { id: 'stair', poly: R(15, .9, 20.3, 6), top: 9.35, cornice, roof: { ...roof, axis: 'y', h: 1.05, over: .3 }, faces: { 0: { items: [{ win: 'X', u: 2.65, z: 5.2 }, { win: 'Q', u: 2.65, z: .02 }] }, 1: {}, 3: {}, 2: { hide: true } } }
  ],
  extra(k) {
    const T = { mat: 'paint', color: 'trim' }, ST = { mat: 'ashlar', color: 'stone' }, C = { mat: 'concrete', color: 'base' }, I = { mat: 'metal', color: 'iron' }, IF = { ...I, fine: true };
    // north pediment
    k.mass({ id: 'ped', poly: R(-.7, 9, 9.9, 18.44), z0: 9.3, top: 9.37, noWalls: true, roof: { ...roof, axis: 'y', h: 2.35, over: .42 } }); k.mesh([[9.9, 18.5, 9.35], [-.7, 18.5, 9.35], [4.6, 18.5, 11.7]], T);
    const F = k.on('main', 2), c = 15.85, W2 = { mat: 'ashlar', color: '#d0c9b8' };
    // coat of arms with palms
    F.box(c, 10.25, .62, .75, .16, W2); F.box(c, 10.1, .42, .2, .16, W2); F.box(c, 10.32, .46, .55, .19, { mat: 'paint', color: '#e4e3de' }); k.beam(F.p(c - .22, 10.8, .2), F.p(c + .22, 10.38, .2), .14, .04, { mat: 'paint', color: '#26262a' });
    for (const s of [-1, 1]) { k.beam(F.p(c + s * .42, 10.15, .1), F.p(c + s * .48, 11.0, .1), .2, .16, W2); k.beam(F.p(c + s * .48, 11, .1), F.p(c + s * .1, 11.15, .1), .18, .16, W2); for (let i = 0; i < 6; i++) k.beam(F.p(c + s * .35, 9.95 + i * .05, .08), F.p(c + s * (1.75 - i * .1), 9.8 + i * .13, .1), .09, .1, { ...W2, fine: true }); }
    // portico: stone box with the lower door, landing, side stairs
    const z = 2.7; F.slab(c, -.5, 4.4, z + .32, 0, 1.75, ST); F.slab(c, z - .18, 4.6, .18, 0, 1.88, ST); { const g = { ...F, p: (a, b, d = 0) => F.p(a, b, d + 1.72) }; k.opening(g, { win: 'P0' }, c, .02, true); g.box(c + 1.45, .95, .65, .9, .08, { mat: 'metal', color: '#4a3b28' }); }
    for (const s of [-1, 1]) { for (let i = 1; i <= 8; i++) F.slab(c + s * (2.2 + .3 * (i - .5)), -.5, .31, z - .169 * i + .5, .25, 1.75, ST); const u = c + s * 5.15; F.slab(u, -.5, 1.1, 1.85, .25, 1.75, ST); for (let i = 1; i < 8; i++) F.slab(u, -.5, 1.1, 1.85 - .169 * i, 1.75 + .3 * (i - 1), 1.75 + .3 * i, ST);
      const r = (a, b) => { k.beam(a, b, .05, .05, IF); const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / .3)); for (let i = 0; i <= n; i++) { const t = i / n, p = a.map((v, j) => v + (b[j] - v) * t); k.beam([p[0], p[1], p[2] - .9], p, .025, .025, IF); } };
      r(F.p(c + s * 2.2, z + .95, 1.7), F.p(c + s * 4.6, z - .4, 1.7)); r(F.p(c + s * 5.7, 2.3, .3), F.p(c + s * 5.7, 2.3, 1.7)); r(F.p(c + s * 5.7, 2.3, 1.75), F.p(c + s * 5.7, 1, 3.8)); r(F.p(c + s * 4.6, 2.3, 1.75), F.p(c + s * 4.6, 1, 3.8)); if (s > 0) r(F.p(c - 2.2, z + .95, 1.75), F.p(c + 2.2, z + .95, 1.75));
      k.beam(F.p(c + s * 2.1, z, 1.65), F.p(c + s * 2.1, z + 2.6, 1.65), .07, .07, I); k.cyl(...F.p(c + s * 2.1, z + 2.6, 1.65), .13, .5, { mat: 'paint', color: '#efe6c8', r2: .2, seg: 8 }); k.cone(...F.p(c + s * 2.1, z + 3.1, 1.65), .24, .3, { ...I, seg: 8 }); }
    F.columns({ u: [c - 1.2, c + 1.2], z0: z, z1: 5.6, r: .24, out: .75, color: 'stone', mat: 'ashlar' }); F.pilasters({ u: [c - 1.2, c + 1.2], z0: z, z1: 5.6, r: .22, out: .12, color: 'stone', mat: 'ashlar' });
    F.box(c, 4.82, 1.9, .8, .1, ST); ['THOMAS', 'CARLETON', 'HALL'].forEach((t, i) => F.text(t, c, 5.38 - i * .23, .13, { color: '#5b5548', out: .1, font: '600 100px Georgia,serif' }));
    F.slab(c, 5.6, 3.0, .5, 0, 1, ST); F.slab(c, 6.1, 3.4, .2, 0, 1.2, ST); for (const s of [-1, 1]) F.slab(c + s * 1.2, 5.68, .38, .36, 1, 1.05, W2);
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const p = t => F.p(c + s * (1.75 - 1.15 * t), 6.3 + .75 * Math.sin(t * 1.35), .55); k.beam(p(i / 6), p((i + 1.1) / 6), 1.15, .2, ST); }
    // stair bay: segmental pediment, number, louvre
    const B = k.on('stair', 0); for (let i = 0; i < 8; i++) { const y = t => .42 * (1 - (2 * t - 1) ** 2), a = i / 8, b = (i + 1) / 8, x = t => 2.65 + (t - .5) * 2.8; k.beam(B.p(x(a), 2.65 + y(a), .15), B.p(x(b), 2.65 + y(b), .15), .32, .14, T); B.box(x((a + b) / 2), 2.45, .36, .2 + y((a + b) / 2), .12, T); } B.box(2.65, 2.42, 2.8, .16, .25, T);
    B.text('19', 2.65, 4.4, .4, { color: '#f0eee6' }); { const O = { mat: 'paint', color: 'trim' }; k.mesh([B.p(.1, 9.37, .03), B.p(B.len - .1, 9.37, .03), B.p(B.len / 2, 10.36, .03)], O); k.mesh([B.p(1.9, 9.5, .06), B.p(3.4, 9.5, .06), B.p(2.65, 9.95, .06)], { mat: 'louver', color: '#2b2b2b' }); }
    // sunroom panels below the glazing, window frames
    const U = k.on('sun', 1); BAY.forEach((u, i) => { if (i === 1 || i === 8) for (const s of [-1, 1]) U.box(u + s * 1.0, .1, .6, 2.5, .03, T); else { U.box(u, .1, 2.95, 1.25, .04, T); U.box(u, 2.62, 2.95, .12, .04, T); } });
    // small pedimented door in the west corner
    const L = k.on('low', 3); L.pediment(3.2, 2.7, 2, .6, .5, { color: 'trim', roofMat: 'paint', roofColor: 'trim' });
    // chimneys
    for (const [x, s] of [[-9.6, 1], [19.4, 1]]) { k.chimney(x, 9.9, 9, 2, 4, 5.7, { cap: '#d8d5cb' }); for (const q of [-1, 1]) for (const y of [9, 10.8]) k.box(x + q * 1.01, y, 13.1, .04, .8, .95, { mat: 'louver', color: '#2a2b2b' }); } k.chimney(-8.8, -4.3, 9, 3, 1.5, 4.7, { cap: '#d8d5cb' });
    const pl = (id, face, h) => { const f = k.on(id, face), q = Math.ceil(f.len / 2.5); for (let i = 0; i < q; i++) { const u = (i + .5) * f.len / q; f.box(u, f.ground(u) - 1, f.len / q, 1 + h, .03, C); } }; for (const [a, b] of [['main', 2], ['main', 0], ['west', 0], ['west', 2], ['west', 3], ['east', 0], ['east', 1], ['east', 2], ['south', 3]]) pl(a, b, .15);
  }
};
