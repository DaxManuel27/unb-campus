// Lady Dunn Hall. Design: ref/G/lady-dunn-hall/sheet.md. Continues south as Tibbits Hall, north as Joy W. Kidd House.
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], seq = (a, d, n) => Array.from({ length: n }, (_, i) => a + d * i);
const Z4 = [.6, 3.5, 6.4, 9.2], Z3 = Z4.slice(1), rows = (at, zs = Z3, win = 'A') => zs.map(z => ({ win, z, at }));
const cornice = { h: .5, out: .33, color: 'trim', mat: 'paint', z: 11.28 }, gable = { type: 'gable', over: .35, mat: 'shingle', color: 'roof' }, base = { h: 11.0, mat: 'brick', color: 'wall' }, wall = { mat: 'siding', color: 'siding' };
export default {
  idx: 70, name: 'Lady Dunn Hall',
  colors: { wall: '#6f3a37', trim: '#ddd1bd', siding: '#a8a4a1', roof: '#55525a', frame: '#efece4', door: '#d3c8b0', cap: '#6f9a8c', conc: '#a89e92', iron: '#1c1c1e' },
  win: {
    A: { w: 1.15, h: 1.55, panes: [4, 2], surround: { w: .14, out: .05, mat: 'paint' }, sill: { h: .16, out: .09 } }, B: { w: 1.45, h: 1.7, panes: [4, 2], surround: { w: .15, out: .05, mat: 'paint' }, sill: { h: .18, out: .1 } },
    F: { w: 1.45, h: 1.55, panes: [4, 2], sill: { h: .1, out: .06 } }, E: { w: 2.7, h: 2.55, type: 'door', leaves: 2, side: .5, glass: .55, panes: [2, 3], color: 'door', frame: 'door', depth: .3 }, D: { w: 1.4, h: 2.3, type: 'door', color: '#e4e2dc', flush: true, depth: .06 }, V: { w: .9, h: .5, type: 'louver', frame: '#b9b2a4', sill: false }
  },
  masses: [
    { id: 'bar', poly: rect(-20.05, -2.85, 30.3, 8.55), top: 11.3, wall, base, cornice, roof: { ...gable, axis: 'x', h: 2.45 }, faces: {
      0: { rows: rows(seq(13.9, 3.05, 12), Z4) }, 1: { rows: rows([2.2, 5.7, 9.2], Z4) },
      2: { rows: [...rows(seq(1.6, 2.9, 6), Z4), ...rows([33.4, 36.3, 48.6]), ...rows([39.5, 42.4, 45.5], Z4.slice(2))] },
      3: { rows: rows([1.55, 9.75], Z3, 'B'), items: [{ win: 'E', u: 5.6, z: 2.85 }] } } },
    { id: 'wing', poly: rect(-19.5, -19.02, -7.8, 2.4), top: 11.3, wall, base, cornice: { ...cornice, faces: [1, 3] }, roof: { ...gable, axis: 'y', h: 2.46 }, faces: { 0: { hide: true }, 2: { hide: true }, 1: { rows: rows([1.7, 4.8, 7.9, 11, 14.1], Z4) }, 3: { rows: rows([6.9, 10, 13.1, 16.2, 19.3]) } } },
    { id: 'bay', poly: [[-19.9, 5.4], [-22.15, 4.13], [-22.15, 1.65], [-19.9, .45]], z0: 5.45, top: 11.38, wall: { mat: 'paint', color: 'trim' }, bands: [{ z: 5.45, h: .12, out: .06 }, { z: 5.92, h: .08, out: .07 }, { z: 6.42, h: .13, out: .1 }, { z: 8.28, h: .08, out: .05 }, { z: 9.12, h: .08, out: .05 }].map(b => ({ ...b, mat: 'paint', faces: [0, 1, 2] })), cornice: { h: .4, out: .25, color: 'trim', mat: 'paint', faces: [0, 1, 2] }, roof: { type: 'none' }, faces: { 3: { hide: true }, all: { rows: [{ win: 'F', z: 6.62, n: 1 }, { win: 'F', z: 9.3, n: 1 }] } } },
    { id: 'annex', poly: rect(-18, 8.5, -11.6, 13.45), top: 5.6, roof: { type: 'flat', parapet: .1, cap: '#3b3a3c', capMat: 'paint', capH: .12, capOut: .15 }, faces: { 0: { hide: true }, 3: { items: [{ win: 'D', u: 1.5, z: 2.86 }, { win: { w: 1.2, h: 2.3, type: 'door', color: '#e4e2dc', flush: true, depth: .06 }, u: 3.9, z: 2.86 }, { win: 'V', u: 2.75, z: 4.7 }] } } }
  ],
  extra(k) {
    const T = { mat: 'paint', color: 'trim' }, I = { mat: 'metal', color: 'iron' };
    // bay: joinery, capital posts, letters, copper cap
    for (const i of [0, 1, 2]) { const f = k.on('bay', i), L = f.len; for (const u of [.1, L - .1]) f.slab(u, 6.5, .2, 4.5, 0, .06, T); f.slab(L / 2, 8.45, L - .7, .58, 0, .03, T); for (const s of [-1, 1]) k.beam(f.p(L / 2 - s * (L / 2 - .4), 8.47, .04), f.p(L / 2 + s * (L / 2 - .4), 9.0, .04), .05, .05, { ...T, fine: true }); const o = { color: '#5e5245', font: '600 100px Georgia,serif', out: .03 }; if (i < 2) { f.text(['LADY', 'DUNN'][i], L / 2, 6.08, .24, o); f.text(['MARY', 'TIBBITS'][i], L / 2, 5.62, .2, o); } }
    k.mesh([[-22.4, 4.3, 11.38], [-22.4, 1.5, 11.38], [-20.1, 2.9, 12.05], [-20, 5.75, 11.38], [-22.4, 4.3, 11.38], [-20.1, 2.9, 12.05], [-22.4, 1.5, 11.38], [-20, .1, 11.38], [-20.1, 2.9, 12.05]], { mat: 'copper', color: 'cap' }); k.lathe(-20.9, 2.9, 11.8, [[.09, 0], [.06, .25], [.17, .45], [.13, .7], [0, .95]], { ...I, seg: 10 });
    k.prism([[-19.9, 5.4], [-22.15, 4.13], [-22.15, 1.65], [-19.9, .45]], 5.38, 5.47, T);
    // porch
    for (const [x, y] of [[-20.4, 4.85], [-21.85, 3.95], [-21.85, 1.85], [-20.4, 1.05]]) { k.lathe(x, y, 2.78, [[.3, 0], [.3, .12], [.24, .2], [.21, .3], [.19, 2.35], [.26, 2.45], [.28, 2.62]], { ...T, seg: 18 }); }
    k.prism([[-20.1, -1.5], [-20.1, 7.3], [-24.5, 7.3], [-24.5, -1.5]], 1.9, 2.72, { mat: 'concrete', color: '#a98275' }); k.prism([[-22.6, .2], [-20.1, .2], [-20.1, 5.7], [-22.6, 5.7]], 2.6, 2.84, { mat: 'concrete', color: 'conc' });
    for (const [y0, y1] of [[7.3, 7.7], [-1.9, -1.5]]) { k.box(-22.3, (y0 + y1) / 2, 1.6, 4.4, .4, 2, { mat: 'brick', color: 'wall' }); k.box(-22.3, (y0 + y1) / 2, 3.6, 4.5, .5, .14, { mat: 'concrete', color: 'conc' }); const y = (y0 + y1) / 2, x = -24.1; k.cyl(x, y, 3.7, .05, 1.9, { ...I, seg: 8 }); k.cyl(x, y, 5.55, .12, .5, { mat: 'paint', color: '#e8e4d4', r2: .2, seg: 6 }); k.cone(x, y, 6.05, .27, .28, { ...I, seg: 6 }); k.cyl(x, y, 5.5, .16, .06, { ...I, seg: 6 }); }
    const W = k.on('bar', 3); W.text('40', 2.62, 5.2, .5, { color: '#eeeae0' }); for (const u of [.33, 11.08]) W.slab(u, 3.7, .45, .8, 0, .05, { mat: 'metal', color: '#4a3c2c' });
    k.on('annex', 3).canopy({ u: 2.5, w: 5, z: 5.3, out: .35, h: .28, color: '#3b3a3c', mat: 'paint' });
    // raking cornices of the two gable ends
    for (const [x, s] of [[-20.05, -1], [30.3, 1]]) for (const [y0, y1] of [[-3.15, 2.85], [8.85, 2.85]]) k.beam([x + s * .17, y0, 11.02], [x + s * .17, y1, 13.6], .34, .34, T);
    // roof
    k.chimney(-13.65, -2.2, 12.5, 3, 2, 3.1, { color: 'wall' }); k.cyl(-9, 1.5, 12.8, .2, 1.9, { mat: 'metal', seg: 12 });
    const vent = (x, y, z, face) => k.dormer({ x, y, z, face, w: 1.1, h: .15, depth: 1.5, roof: 'arch', rise: .5, over: .02, color: '#3d3a40', roofColor: '#3d3a40', roofMat: 'metal' });
    for (const x of [-17, -3, 14, 24]) vent(x, -.6, 12.35, '-y'); for (const x of [-16.5, 16, 25]) vent(x, 6.3, 12.35, '+y'); for (const y of [-8, -15.5]) vent(-16.9, y, 12.5, '-x');
  }
};
