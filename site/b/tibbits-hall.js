// Tibbits Hall, 1970, renovated 2019; the north wing runs on into Lady Dunn Hall. Design: ref/G/tibbits-hall/sheet.md
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], seq = (a, d, n) => Array.from({ length: n }, (_, i) => a + d * i);
const Z4 = [.6, 3.5, 6.4, 9.2], Z3 = Z4.slice(1), rows = (at, zs = Z3, win = 'A') => zs.map(z => ({ win, z, at }));
const cornice = { h: .5, out: .33, color: 'trim', mat: 'paint', z: 11.28 }, gable = { type: 'gable', over: .35, mat: 'shingle', color: 'roof' }, base = { h: 11.0, mat: 'brick', color: 'wall' }, wall = { mat: 'siding', color: 'siding' };
export default {
  idx: 95, name: 'Tibbits Hall',
  colors: { wall: '#6f3a37', trim: '#ddd1bd', siding: '#a8a4a1', roof: '#55525a', frame: '#efece4', door: '#d3c8b0', conc: '#a89e92' },
  win: {
    A: { w: 1.05, h: 1.5, panes: [4, 2], surround: { w: .14, out: .05, mat: 'paint' }, sill: { h: .16, out: .09 } }, G: { w: 1.5, h: 1.8, panes: [4, 2], surround: { w: .15, out: .05, mat: 'paint' }, sill: { h: .16, out: .09 } },
    S: { w: 1.1, h: 4.7, type: 'fixed', shape: 'arch', panes: [3, 7], surround: { w: .16, out: .05, mat: 'paint' }, sill: { h: .16, out: .09 } }, D: { w: 1.1, h: 2.3, type: 'door', glass: .55, color: 'door', frame: 'door', transom: .25 }, D2: { w: 1.9, h: 2.4, type: 'door', leaves: 2, glass: .55, color: 'door', frame: 'door', transom: .3 }
  },
  masses: [
    { id: 'north', poly: rect(-12.97, -1.85, -1.3, 19.13), top: 11.3, wall, base, cornice: { ...cornice, faces: [0, 1, 3] }, roof: { ...gable, axis: 'y', h: 2.45 }, faces: { 2: { hide: true }, 0: { rows: rows([1.9], Z3) }, 1: { rows: [...rows(seq(4.3, 3.05, 5), Z4)] }, 3: { rows: rows([1.3, 4.4, 7.5, 10.6]) } } },
    { id: 'bay', poly: rect(-13.4, 1.1, -8, 7.5), top: 11.2, wall, base, cornice: { ...cornice, z: 11.18, faces: [0, 2, 3] }, roof: { ...gable, axis: 'x', h: .95, over: .33 }, faces: { 1: { hide: true }, 3: { rows: rows([4.95]), items: [{ win: 'S', u: 1.45, z: 6.0 }, { win: 'D', u: 1.75, z: 2.75 }] } } },
    { id: 'south', poly: rect(-9.6, -12.15, 20.15, -.4), top: 9.02, bands: [{ z: 6.0, h: .1, out: .04, color: 'wall', mat: 'brick' }], roof: { type: 'flat', parapet: .15, cap: 'trim', capMat: 'paint', capH: .12, capOut: .08 }, faces: {
      0: { rows: [...rows(seq(1.9, 3.65, 8), [3.5, 6.4], 'G'), { win: 'G', z: .4, at: [16.5, 20.15, 23.8, 27.45] }] }, 1: { rows: rows([2, 9.6], [3.5, 6.4], 'G'), items: [{ win: 'D2', u: 5.9, z: 0 }, { win: 'G', u: 5.9, z: 6.4 }] },
      2: { rows: [...rows(seq(2.2, 3.5, 6), [3.5, 6.4], 'G'), { win: 'G', z: .4, at: seq(2.2, 3.5, 6) }] }, 3: { rows: [{ win: 'G', z: 6.6, at: [3, 6.4, 9.8] }, { win: 'A', z: 3.5, at: [3.4, 9.2] }], items: [{ win: 'D2', u: 6.2, z: 2.72 }] } } },
    { id: 'strip', poly: rect(-6.7, -12, -4.2, -.6), z0: 8.7, top: 10.6, roof: { type: 'flat', parapet: .1, cap: 'trim', capMat: 'paint' } }, { id: 'stair', poly: rect(-2.7, -4.2, 1.8, -.6), z0: 8.7, top: 10.4, roof: { type: 'flat', parapet: .1, cap: 'trim', capMat: 'paint' } }
  ],
  extra(k) {
    const T = { mat: 'paint', color: 'trim' };
    // loggia on the south-west corner
    const col = (x, y, z0, z1) => k.lathe(x, y, z0, [[.4, 0], [.4, .12], [.32, .22], [.28, .36], [.25, z1 - z0 - .35], [.34, z1 - z0 - .2], [.37, z1 - z0]], { ...T, seg: 20 });
    k.prism(rect(-12.8, -12.4, -9.6, -2), .5, 2.68, { mat: 'concrete', color: 'conc' }); for (const y of seq(-11.95, 2.3, 5)) col(-12.35, y, 2.68, 5.2); col(-10.1, -11.95, 2.68, 5.2);
    k.prism(rect(-12.7, -12.35, -9.55, -2.3), 5.2, 5.62, T); k.prism(rect(-12.85, -12.5, -9.5, -2.2), 5.6, 5.75, T); k.prism(rect(-12.6, -12.25, -9.6, -2.4), 5.7, 5.79, { mat: 'membrane' });
    k.on('bay', 3).slab(1.45, 8.2, 1.1, .8, -.12, -.04, T);
    // canopy at the stair bay and the beige shed in front of it
    k.prism(rect(-15.3, 2.8, -13.35, 6.3), 4.7, 5, T); for (const y of [3, 6.1]) k.cyl(-15.1, y, 1.8, .09, 2.95, { ...T, seg: 12 }); k.prism(rect(-15.3, 2.8, -13.35, 6.3), 1.8, 2.74, { mat: 'concrete', color: 'conc' });
    { const x = -17.2, y = 9.6, g = k.ground(x, y); k.box(x, y, g - .3, 1.6, 4, 2.4, { mat: 'sidingv', color: '#b9ab8d' }); k.box(x, y, g + 2.1, 1.8, 4.2, .14, { mat: 'paint', color: '#c9bda3' }); }
    // east porch
    k.prism(rect(20.1, -7.75, 21.75, -4.75), 4.9, 5.35, T); for (const y of [-7.45, -5.05]) col(21.4, y, 0, 4.92); k.prism(rect(20.1, -7.75, 21.75, -4.75), -1, .02, { mat: 'concrete', color: 'conc' });
    k.beam([-13.55, .8, 10.95], [-13.55, 4.3, 12.0], .32, .3, T); k.beam([-13.55, 7.8, 10.95], [-13.55, 4.3, 12.0], .32, .3, T); for (const s of [-1, 1]) k.beam([-7.13 + s * 6.1, -2.02, 11.02], [-7.13, -2.02, 13.6], .34, .34, T);
    k.chimney(-7.2, 5.8, 12.8, 3, 2, 2.8, { color: 'wall' });
    const vent = (x, y, z, face) => k.dormer({ x, y, z, face, w: 1.1, h: .15, depth: 1.5, roof: 'arch', rise: .5, over: .02, color: '#3d3a40', roofColor: '#3d3a40', roofMat: 'metal' }); vent(-10.4, 11.5, 12.45, '-x'); vent(-10.4, 17, 12.45, '-x'); vent(-3.8, 11.5, 12.45, '+x');
  }
};
