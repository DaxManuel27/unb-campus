// Magee House, 1970, seven-storey slab in three staggered blocks. Design: ref/G/magee-house/sheet.md (archive photos only)
const FL = 7, FH = 2.7, Z0 = .5;
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const strip = (u, w, z = Z0) => ({ win: w, u, z });
const S27 = [[3, 'N'], [7, 'W'], [10, 'W'], [15, 'N'], [21.5, 'N'], [24, 'W']], S20 = [[3, 'N'], [7, 'W'], [10, 'W'], [14.5, 'N'], [17, 'N']];
const items = l => ({ items: l.map(([u, w]) => strip(u, w)) });
const block = (id, p, faces) => ({ id, poly: p, top: 19.05, base: { h: .25, mat: 'concrete', color: 'foot' }, roof: { type: 'flat', parapet: .15, cap: 'cap', capMat: 'paint', capH: .12 }, faces });
const pan = { type: 'open', depth: .15, sill: false }, STR = FH * 6 + 1.75;
export default {
  idx: 51, name: 'Magee House',
  colors: { wall: '#693f34', spand: '#57483d', frame: '#5d564d', foot: '#9a948a', cap: '#6b655c', roof: '#8d8a82', trim: '#8a8378', steel: '#a9aaa7' },
  win: { W: { w: 2.3, h: STR, ...pan }, N: { w: .9, h: STR, ...pan }, C: { w: 1.2, h: STR, ...pan } },
  masses: [
    // south, middle and north block; the narrow notch between the two halves of every end wall is cut by the poly
    block('s', [[.65, -31.7], [8.02, -31.7], [8.02, -30.72], [10.35, -30.72], [10.35, -31.75], [17.35, -31.75], [17.2, -5.1], [.7, -5.1]], { 2: { items: [strip(1.16, 'C')] }, 5: items(S27), 7: items(S20.map(([u, w]) => [u + 7, w])) }),
    block('m', [[-8.3, -13.5], [-.4, -13.5], [-.4, -12.52], [.9, -12.52], [.9, -5.6], [8.2, -5.6], [8.15, 13.15], [.48, 13.1], [.48, 12.3], [-.85, 12.3], [-.85, 5.2], [-8.3, 5.2]], { 3: { hide: true }, 4: { hide: true }, 5: items(S20), 9: { hide: true }, 10: { hide: true }, 11: items(S20) }),
    block('n', [[-17.3, 4.7], [-.8, 4.7], [-.76, 31.45], [-8.04, 31.5], [-8.04, 30.62], [-10.1, 30.62], [-10.1, 31.45], [-17.22, 31.43]], { 4: { items: [strip(1.03, 'C')] }, 1: items(S20.map(([u, w]) => [u + 7.1, w])), 7: items(S27) }),
    { id: 'pent', poly: rect(-8.7, 6.3, -.5, 12.25), z0: 18.9, top: 23.75, roof: { type: 'flat', parapet: .15, cap: 'cap', capMat: 'paint' } }
  ],
  extra(k) {
    // side strips on the parts of the long walls that are free
    const P = { mat: 'panel', color: 'spand' }, F = { frame: 'frame', sill: false, depth: 0 };
    const fit = (id, i, u, type, fin) => { const f = k.on(id, i), w = { W: 2.3, N: .9, C: 1.2 }[type], g = { ...f, p: (a, b, d = 0) => f.p(a, b, d - .15) };
      for (let n = 0; n < FL; n++) { const z = Z0 + n * FH, lo = type === 'W' ? 3 : 1; k.opening(g, { ...F, w, h: .45, type: 'fixed', panes: [lo, 1], bar: .07 }, u, z, true); k.opening(g, { ...F, w, h: 1.25, type: 'fixed', panes: [1, 1] }, u, z + .5, true); if (n < FL - 1) f.slab(u, z + 1.75, w, FH - 1.75, -.15, -.09, P); }
      if (fin) f.slab(u + w / 2 + .14, -.6, .25, 19.55, 0, .45, { mat: 'brick', color: 'wall' }); };
    for (const [u, t] of S27) { fit('s', 5, u, t, 1); fit('n', 7, u, t, 1); }
    for (const [u, t] of S20) { fit('s', 7, u + 7, t, 1); fit('n', 1, u + 7.1, t, 1); fit('m', 11, u, t, 1); fit('m', 5, u, t, 1); }
    fit('s', 2, 1.16, 'C'); fit('n', 4, 1.03, 'C');
    // entrance, assumed: glazed bay under a flat canopy at the scan bump
    const E = k.on('m', 6); E.canopy({ u: 5, w: 3.8, z: 2.75, out: 1.5, h: .3, color: 'cap', mat: 'paint', posts: 2, postColor: '#4a453e' }); E.slab(5, -.3, 3.6, .4, 0, 1.9, { mat: 'concrete' });
    k.mass({ id: 'vest', poly: rect(1.9, 13, 4.6, 13.5), z0: -.5, top: 2.75, wall: { mat: 'paint', color: 'frame' }, roof: { type: 'flat', parapet: 0, cap: false }, faces: { 0: { hide: true }, 2: { items: [{ win: { w: 2.2, h: 2.4, type: 'door', leaves: 2, glass: 1, color: '#3f3a34', transom: .35 }, u: 1.35, z: .15 }] } } });
    // roof
    k.box(2.4, -2.5, 18.9, 1, 23, 1.15, { mat: 'metal', color: 'steel' }); k.box(4.6, -9, 18.9, 5, 1.2, .9, { mat: 'metal', color: 'steel' }); k.box(11, -27, 18.9, 2, 2, 2, { mat: 'panel', color: 'steel' }); for (const y of [20.5, 24.7]) k.box(-9, y, 18.9, 1.5, 1.2, .9, { mat: 'metal', color: 'steel' }); k.box(-4, -2.2, 18.9, 1.4, 1.4, 2.2, { mat: 'panel', color: 'steel' });
    // antenna mast with cross arms (scan returns to 38 m)
    const m = { mat: 'metal', color: '#b4b6b4' }, L = [[-3.4, 4.1], [-1.9, 4.1], [-2.65, 5.4]]; for (const [x, y] of L) k.cyl(x, y, 18.9, .05, 18.6, { ...m, seg: 6 });
    for (let z = 19.4, i = 0; z < 36.5; z += 1.2, i++) for (let j = 0; j < 3; j++) { const a = L[j], b = L[(j + 1) % 3]; k.beam([...a, z], [...b, z + (i % 2 ? 1.2 : 0)], .04, .04, { ...m, fine: true }); k.beam([...a, z + (i % 2 ? 0 : 1.2)], [...b, z + 1.2], .04, .04, { ...m, fine: true }); }
    for (const z of [34.4, 36.6]) { k.beam([-6, 4.8, z], [.6, 4.8, z], .1, .1, m); k.beam([-2.65, 2.2, z], [-2.65, 7.8, z], .1, .1, m); for (const [x, y] of [[-6, 4.8], [.6, 4.8], [-2.65, 2.2], [-2.65, 7.8]]) k.box(x, y, z - .9, .28, .28, 1.9, { mat: 'paint', color: '#d9dad8' }); }
  }
};
