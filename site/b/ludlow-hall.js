// Ludlow Hall (UNB Law), 1968, Larson & Larson; library addition 1984. Design: ref/D/ludlow-hall/sheet.md
const R = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], K = (a, d, n) => Array.from({ length: n }, (_, i) => a + d * i);
const cornice = { h: .5, out: .42, color: 'trim', mat: 'paint' }, roof = { mat: 'seam', color: 'roof', over: .42, thick: .16 }, E = [...K(1.9, 3.45, 5), ...K(32.2, 3.45, 5)];
const lib = (at, zs = [4.4, 8.6]) => zs.map(z => ({ win: 'B', z, at }));
export default {
  idx: 23, name: 'Ludlow Hall',
  colors: { wall: '#84503f', trim: '#ece9e0', roof: '#85917a', stone: '#bdb8ab', frame: '#f1eee6', door: '#d9d8d2', iron: '#1c1c1e', base: '#a9a69b', cap: '#c9c7c0' },
  win: {
    G: { w: 1.36, h: 1.92, reveal: 'trim', panes: [4, 2], fw: .12, sill: { h: .16, out: .08 } }, M: { w: 1.36, h: 2.32, reveal: 'trim', panes: [4, 3], fw: .12, sill: { h: .16, out: .08 } }, U: { w: 1.36, h: 2.12, reveal: 'trim', panes: [4, 2], fw: .12, sill: { h: .16, out: .08 } }, B: { w: 1.36, h: 2.12, reveal: 'trim', panes: [4, 2], fw: .12, sill: { h: .16, out: .08 } },
    A: { w: 1.55, h: 6.1, type: 'fixed', shape: 'arch', panes: [5, 12], bar: .045, fw: .1, depth: .22, sill: { h: .22, out: .12, color: 'stone' }, surround: { w: .2, color: 'stone', out: .05 } }, S: { w: 1.02, h: 1.5, panes: [4, 2], fw: .08, depth: .22, sill: { h: .16, out: .12, color: 'stone' } },
    D: { w: 1.75, h: 2.85, type: 'door', leaves: 2, glass: 1, transom: .5, color: 'door', depth: .25 }, N: { w: 1.1, h: 2.55, type: 'door', glass: 1, transom: .45, color: 'door', frame: 'trim', depth: .22, surround: { w: .28, out: .1, color: 'stone' } }
  },
  masses: [
    { id: 'main', poly: R(2.3, -13.2, 14.8, 34.5), top: 11.85, cornice, roof: { ...roof, type: 'hip', h: 3.5 }, faces: { 0: { items: [{ win: 'U', u: 11.2, z: 8.3 }, { win: 'M', u: 11.2, z: 4 }] }, 1: { rows: [{ win: 'G', z: .25, at: E }, { win: 'M', z: 4, at: E }, { win: 'U', z: 8.3, at: E }] }, 2: { items: [{ win: 'U', u: 1.2, z: 8.3 }, { win: 'M', u: 1.2, z: 4 }, { win: 'G', u: 1.2, z: .25 }] }, 3: {} } },
    { id: 'north', poly: R(3.85, 27, 12.4, 37.6), top: 11.7, cornice, roof: { ...roof, type: 'gable', axis: 'y', h: 2.25 }, faces: { 0: { hide: true }, 1: { items: [{ win: 'U', u: 9, z: 8.3 }, { win: 'M', u: 9, z: 4 }, { win: 'G', u: 9, z: .25 }] }, 2: { items: [{ win: 'U', u: 4.28, z: 8.3 }, { win: 'M', u: 4.28, z: 4.6 }, { win: 'N', u: 4.28, z: -.1 }] }, 3: {} } },
    { id: 'south', poly: R(2.35, -16.45, 12.2, -6), top: 11.65, cornice, roof: { ...roof, type: 'gable', axis: 'y', h: 2.2 }, faces: { 2: { hide: true }, 0: { items: [{ win: 'U', u: 4, z: 8.3 }, { win: 'M', u: 4, z: 4.6 }] }, 1: { items: [{ win: 'U', u: 1.6, z: 8.3 }, { win: 'M', u: 1.6, z: 4 }] }, 3: {} } },
    { id: 'pav', poly: R(9, 4.35, 18.25, 17.2), top: 11.85, base: { h: 4.05, mat: 'ashlar', color: 'stone' }, cornice, quoins: { w: .62, hh: .38, color: 'stone', out: .04, corners: [1, 2] }, roof: { ...roof, type: 'gable', axis: 'x', h: 2.55 }, faces: { 3: { hide: true }, 0: {}, 2: {}, 1: { rows: [{ win: 'A', z: 4.8, at: [3.1, 6.45, 9.8] }, { win: 'S', z: 1.2, at: [2.4, 10.5] }], items: [{ win: 'D', u: 6.45, z: .3 }] } } },
    { id: 'lib', poly: [[-16.05, -34.3], [-11, -34.3], [-11, -37.35], [0, -37.35], [0, -34.3], [2.25, -34.3], [2.25, 1.15], [-16.05, 1.15]], top: 12.95, roof: { type: 'flat', parapet: .12, cap: 'cap' }, faces: { 0: { rows: lib([2.5]) }, 1: {}, 2: { rows: lib([1.9, 5.5, 9.1]) }, 3: {}, 4: {}, 5: { rows: [...lib([1.8, 5.2, 9, 12.4, 15.8])] }, 6: {}, 7: { rows: lib(K(1.8, 3.55, 10)) } } },
    { id: 'back', poly: R(-13.1, 1.05, 2.35, 20.45), top: 12.8, roof: { type: 'flat', parapet: .12, cap: 'cap' }, faces: { 0: { hide: true }, 1: { hide: true }, 2: { rows: lib([4.6, 8.2, 11.8], [.6, 4.4, 8.6]) }, 3: { rows: lib(K(1.7, 3.6, 5), [.6, 4.4, 8.6]) } } },
    { id: 'nw', poly: R(-1.8, 26.3, 2.4, 33.8), top: 11.2, roof: { type: 'flat', parapet: .12, cap: 'cap' }, faces: { 1: { hide: true }, 3: { rows: lib([3.75], [4.4, 8.2]) } } }, { id: 'nwl', poly: R(-2, 20.4, 2.4, 26.35), top: 3.75, roof: { type: 'flat', parapet: .12, cap: 'cap' }, faces: { 1: { hide: true }, 0: { hide: true }, 2: { hide: true }, 3: { rows: lib([3], [.6]) } } }
  ],
  extra(k) {
    const T = { mat: 'paint', color: 'trim' }, ST = { mat: 'ashlar', color: 'stone' }, C = { mat: 'concrete', color: 'base' }, I = { mat: 'metal', color: 'iron' }, B = { mat: 'brick', color: 'wall' }, X = { mat: 'panel', color: '#6d6f6a' };
    // white tympana
    const tym = (f, z, h) => k.mesh([f.p(0, z, .02), f.p(f.len, z, .02), f.p(f.len / 2, z + h, .02)], T), N = k.on('north', 2), S = k.on('south', 0), P = k.on('pav', 1); tym(N, 11.7, 2.24); tym(S, 11.65, 2.19); tym(P, 11.85, 2.54);
    P.window({ w: 1.1, h: 1.1, shape: 'round', type: 'blind', fill: { mat: 'paint', color: '#d5d2c8' }, surround: { w: .16, out: .1, mat: 'paint', color: '#b9b5a8' } }, 6.42, 12.35); P.box(6.42, 12.65, .4, .5, .08, { mat: 'paint', color: '#b9b5a8' });
    // window strips of the nib gables
    for (const [f, u] of [[N, 4.28], [S, 4]]) { f.box(u, 6.92, 1.66, 1.38, .06, T); for (const [a, h] of [[4.45, 2.6], [8.2, 2.35]]) for (const s of [-1, 1]) f.box(u + s * .755, a, .16, h, .06, T); f.box(u, 10.42, 1.66, .14, .06, T); } N.text('LAW', 4.28, 7.68, .34, { color: '#222', out: .07, font: '600 100px Georgia,serif' }); N.text('1892', 4.28, 7.18, .32, { color: '#222', out: .07, font: '600 100px Georgia,serif' });
    N.box(4.28, 3.55, .3, .45, .35, { ...I }); N.box(4.28, 3.62, .2, .3, .38, { mat: 'paint', color: '#efe6c8', fine: true }); N.box(4.28, 2.72, 2, .2, .2, ST);
    // entrance pavilion: springing band, course line, porch
    for (const [a, b] of [[.65, 2.1], [4.1, 5.45], [7.45, 8.8], [10.8, 12.2]]) P.box((a + b) / 2, 10, b - a, .25, .05, ST); for (const u of [3.1, 6.45, 9.8]) P.box(u, 10.85, .32, .5, .12, ST); P.box(P.len / 2, 3.95, P.len, .2, .1, ST); P.box(P.len / 2, 4.1, P.len, .0001, .05, ST);
    for (const s of [-1, 1]) for (const d of [1.35, 2]) { const u = 6.45 + s * d; P.slab(u, .3, .42, 3.6, .55, .97, ST); P.slab(u, .3, .5, .25, .5, 1.02, ST); P.slab(u, 3.68, .5, .2, .5, 1.02, ST); } P.slab(6.45, 3.88, 4.8, .42, 0, 1.15, ST); P.slab(6.45, 5.0, 4.75, .14, .88, 1.13, ST); P.slab(6.45, 4.3, 4.65, .1, .92, 1.1, ST);
    for (let i = 0; i < 15; i++) P.slab(6.45 - 1.82 + i * .26, 4.4, .12, .6, .95, 1.07, { ...ST, fine: true }); for (const s of [-1, 1]) { P.slab(6.45 + s * 2.2, 4.3, .32, .75, .85, 1.15, ST); P.slab(6.45 + s * 2.3, 4.4, .12, .72, 0, .9, ST); }
    P.box(6.45, 3.15, 2.3, .3, .1, ST); P.steps({ u: 6.45, w: 5.2, z: .3, landing: 1.5, rise: .6, run: .38, mat: 'stone', color: 'stone' }); for (const s of [-1, 1]) { const u = 6.45 + s * 3.1; P.slab(u, -.8, .5, 1.5, 0, 3, ST); const [x, y] = P.p(u, 0, 2.6); k.cyl(x, y, .7, .06, 2, { ...I, seg: 6 }); k.cyl(x, y, 2.7, .12, .5, { mat: 'paint', color: '#efe6c8', r2: .19, seg: 8 }); k.cone(x, y, 3.2, .23, .28, { ...I, seg: 8 }); }
    // roof
    k.chimney(7.6, 27.3, 14, 3.5, 2, 4.15, { cap: '#d8d5cb' }); k.chimney(7.6, -7.5, 13, 3.5, 2, 5.15, { cap: '#d8d5cb' }); k.box(4.7, 10.4, 12.5, 5.4, 11.8, 2.25, { mat: 'membrane', color: '#77756e' }); k.box(3.3, -1.5, 12.3, 2, 6, 1, { mat: 'membrane', color: '#77756e' }); k.box(.5, -.6, 12.7, 1.6, 1.6, 3.3, X); k.hvac(-7.5, 2, 12.8, 2.6, 4, 1.2, { color: '#8a8c88' }); k.hvac(0, -6, 12.8, 2, 3, .8); k.hvac(0, -20, 12.8, 1.8, 2.5, .8); k.vent(-6, 18, 12.7, 1.6);
    // white cornice of the older part, plinths
    const L = k.on('lib', 5); L.box(12.6, 11, 10.6, .45, .25, T);
    const pl = (id, face, h, a = 0, b) => { const f = k.on(id, face); b ??= f.len; const q = Math.ceil((b - a) / 2.5); for (let i = 0; i < q; i++) { const u = a + (i + .5) * (b - a) / q; f.box(u, f.ground(u) - 1, (b - a) / q, 1 + h, .03, C); } }; for (const f of [0, 1, 2, 3, 4, 7]) pl('lib', f, .2); pl('lib', 5, .3, 0, 17.8); pl('back', 2, .2, 4.3); pl('back', 3, .2); pl('main', 1, .15, 0, 17.4); pl('main', 1, .15, 30.5); pl('north', 2, .2); pl('north', 1, .2, 7.5); pl('nw', 2, .2); pl('nw', 3, .2);
    N.steps({ u: 4.28, w: 2.2, z: -.1, landing: 1.4, rails: true, mat: 'concrete' });
    // terrace railing on the north, retaining wall on the south
    { const g = k.ground(8, 43); const p = [[14.5, 40.5], [14.5, 43.5], [0, 43.5]]; for (let i = 0; i < 2; i++) { const a = p[i], b = p[i + 1], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.6), q = t => { const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; return [x, y, k.ground(x, y)]; }; for (let j = 0; j < n; j++) { const u = q(j / n), v = q((j + 1) / n); k.beam([u[0], u[1], u[2] - .1], [u[0], u[1], u[2] + 1.05], .05, .05, { ...I, fine: true }); for (const h of [.15, .6, 1.05]) k.beam([u[0], u[1], u[2] + h], [v[0], v[1], v[2] + h], .045, .045, { ...I, fine: true }); } } }
    { const x = 14.8, y = -16.3, g = k.ground(12.8, y); k.box(x, y, -.8, 5, .36, g + 1.6, B); k.box(x, y, g + .8, 5.1, .5, .15, T); }
  }
};
