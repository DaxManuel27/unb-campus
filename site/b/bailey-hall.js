// Loring Bailey Hall, 1960, with the C.W. Argue Research Wing, 1973. Design: ref/C/bailey-hall/sheet.md
const P = [[-28.67, 24.65], [-28.95, -25.2], [-13.9, -25.25], [-13.87, -27.69], [-3.61, -27.69], [-3.54, -14.62], [9.7, -14.64], [9.73, -31.71], [26.37, -31.72], [26.36, 32.62], [8.63, 32.43], [8.9, 15.2], [-4.6, 15.2], [-4.32, 27.83], [-13.87, 27.95], [-13.71, 24.81]];
const F3 = at => ({ rows: [{ win: 'W', z: 0, at }, { win: 'W', z: 3.8, at }, { win: 'W', z: 7.5, at }] }), F2 = (at, lo = at) => ({ rows: [{ win: 'A', z: 3.9, at: lo }, { win: 'A', z: 7.6, at }] });
const S8 = [5.9, 9.2, 12.5, 15.8, 19.1, 22.4, 25.7], S12 = [1.6, 4.9, 8.2, 11.5, 14.8, 18.1, 21.4].map(u => u + 37.02), A0 = Array.from({ length: 15 }, (_, k) => 2 + 3.27 * k), rect = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];
export default {
  idx: 11, name: 'Bailey Hall', also: [130],
  colors: { wall: '#855242', trim: '#b8ab90', frame: '#e9e6dc', cope: '#cfc4b8', copper: '#6f9c8c', white: '#e3e6e6', conc: '#a49a8c', iron: '#1c1c1e', roof: '#6f9c8c', glasshouse: '#cdd6d4' },
  win: {
    W: { w: 1.35, h: 2, panes: [3, 2], depth: .1, surround: { w: .08, out: .03, color: 'frame', mat: 'paint' }, sill: { h: .12, out: .07 } }, A: { win: 'W', w: 1.35, h: 2, panes: [4, 2], depth: .1, surround: { w: .08, out: .03, color: 'frame', mat: 'paint' }, sill: { h: .12, out: .07 } },
    LV: { w: 1.35, h: 2, type: 'louver', frame: 'white' }, C: { w: 2, h: 2.05, panes: [4, 2], sill: false, depth: .1 }, S: { w: 1.25, h: 2.05, panes: [3, 2], sill: false, depth: .1 },
    front: { w: 2.2, h: 3.05, type: 'door', leaves: 2, glass: .45, panes: [2, 2], transom: .62, color: 'white', depth: .3 }, argue: { w: 1.9, h: 2.5, type: 'door', leaves: 2, glass: .45, panes: [2, 3], color: 'white', depth: .2, surround: { w: .3, out: .06 } },
    side: { w: 1.8, h: 2.3, type: 'door', leaves: 2, color: 'white', flush: true, depth: .15 }, yard: { w: 1.8, h: 2.8, type: 'door', leaves: 2, transom: .5, color: 'white', flush: true, depth: .15 }, man: { w: 1, h: 2.5, type: 'door', transom: .4, color: 'white', depth: .15 }
  },
  masses: [
    { id: 'main', poly: P, top: 10.8, bands: [{ z: 2.75, h: .35, out: .06, faces: [6, 7, 8, 9, 10] }], roof: { type: 'flat', parapet: .06, cap: 'cope', capMat: 'stone', capH: .12, color: '#8d8078' }, faces: {
      0: { rows: [{ win: 'A', z: 3.9, at: A0.filter((_, i) => i !== 7) }, { win: 'A', z: 7.6, at: A0 }], items: [{ win: 'argue', u: 24.9, z: 3.75 }] },
      1: F2([1.9, 5.65, 9.4, 13.15]), 3: F2([3.3, 7.3]), 4: F2([2.2, 6.5, 10.8]), 5: { rows: [{ win: 'W', z: .1, at: [2.2, 11] }, { win: 'W', z: 3.8, at: [2.2, 6.6, 11] }, { win: 'W', z: 7.5, at: [2.2, 6.6, 11] }], items: [{ win: 'man', u: 6.6, z: .15 }] },
      6: F3([2.2, 6.4, 10.6, 14.8]), 7: F3([2.1, 6.2, 10.4, 14.5]), 8: F3([2.1, ...S8, ...S12, 62.2]), 9: F3([2.2, 6.6, 11.1, 15.5]), 10: F3([1.9, 5.25, 8.6, 11.95, 15.3]),
      11: { rows: [{ win: 'W', z: 0, at: [5.2] }, { win: 'W', z: 3.8, at: [2, 5.2, 8.4, 11.6] }, { win: 'W', z: 7.5, at: [2, 5.2, 8.4, 11.6] }], items: [{ win: 'yard', u: 2, z: -.4 }, { win: 'man', u: 12.2, z: -.2 }] },
      12: { ...F2([1.5, 4.5, 7.6, 10.8], [1.5, 4.5, 7.6]), items: [{ win: 'LV', u: 10.8, z: 3.9 }] }, 13: F2([2.6, 6.8]), 15: { ...F2([2, 5.6, 9.4, 13], [2, 9.4, 13]), items: [{ win: 'side', u: 5.6, z: 2.55 }] } } },
    { id: 'bay', poly: rect(20, -4.42, 27.62, 5.37), top: 12.6, bands: [{ z: 2.75, h: .35, out: .06, faces: [0, 1, 2] }], roof: { type: 'flat', parapet: .4, cap: 'cope', capMat: 'stone', color: '#8d8078' }, faces: { 1: { rows: [{ win: 'C', z: 4.1, at: [4.9] }, { win: 'S', z: 4.1, at: [2.825, 6.975] }, { win: 'C', z: 7.85, at: [4.9] }, { win: 'S', z: 7.85, at: [2.825, 6.975] }], items: [{ win: 'front', u: 4.9, z: -.75 }] } } },
    { id: 'pent', poly: rect(9.1, -7.4, 19.35, 8.1), z0: 10.5, top: 15.15, roof: { type: 'flat', parapet: .1, cap: 'cope', color: '#8d8078' } },
    { id: 'mans', poly: rect(-28.1, -5.4, -14.3, 5), z0: 10.6, top: 10.95, wall: { mat: 'seam', color: 'copper' }, roof: { type: 'mansard', h: 3.45, in: 2, top: .02, mat: 'seam', hips: { mat: 'copper', w: .12 }, deck: { color: '#7c8a84' } } },
    { id: 'mansN', poly: rect(-23.2, 0, -14.35, 7.2), z0: 10.6, top: 10.95, wall: { mat: 'seam', color: 'copper' }, roof: { type: 'mansard', h: 3.15, in: 1.1, top: .02, mat: 'seam', deck: { color: '#7c8a84' } } },
    { id: 'gA', poly: rect(-14, -6.7, -5.9, 15.9), z0: 10.6, top: 13.05, wall: { mat: 'panel', color: 'glasshouse' }, base: { h: 11.5, mat: 'brick', color: 'wall' }, roof: { type: 'gable', axis: 'y', ridge: -10, h: 1.9, mat: 'panel', color: 'glasshouse', over: .05, thick: .06 } },
    { id: 'gC', poly: rect(-1.4, -3.7, 9.2, 4.7), z0: 10.6, top: 12.9, wall: { mat: 'panel', color: 'glasshouse' }, base: { h: 11.5, mat: 'brick', color: 'wall' }, roof: { type: 'gable', axis: 'x', h: 1.9, mat: 'panel', color: 'glasshouse', over: .05, thick: .06 } },
    { id: 'lean', poly: rect(-5.95, -7.4, -1.35, 10), z0: 10.6, top: 12.95, wall: { mat: 'panel', color: '#b9beb9' }, roof: { type: 'shed', dir: '+x', h: .3, mat: 'metal', color: '#b4bab6', thick: .06 } },
    { id: 'leanS', poly: rect(-4.75, -13.8, -.7, -7.35), z0: 10.6, top: 12.95, wall: { mat: 'seam', color: 'copper' }, roof: { type: 'shed', dir: '+x', h: .2, mat: 'seam' } }, { id: 'leanN', poly: rect(-5.9, 9.9, -1.2, 15), z0: 10.6, top: 13.3, wall: { mat: 'panel', color: '#b9beb9' }, roof: { type: 'flat', parapet: 0, mat: 'metal', color: '#a9aeab' } }
  ],
  extra(k) {
    const st = { mat: 'ashlar', color: 'trim' }, cc = { mat: 'concrete', color: 'conc' }, ir = { mat: 'metal', color: 'iron' }, m = i => k.on('main', i);
    // stone panels between the second and third floor windows, joints, base strip
    for (const u of [...S8, ...S12]) m(8).slab(u, 5.9, 1.35, 1.48, -.02, .02, st);
    for (const u of [3.9, 60.4]) m(8).slab(u, -1, .035, 11.7, 0, .012, { mat: 'paint', color: '#4a2f26' }); for (const u of [20, 29.8]) m(0).slab(u, 2.5, .05, 8.3, 0, .015, { mat: 'paint', color: '#3e2a24' });
    for (const [i, a, b, z] of [[8, 0, 27.2, -.3], [8, 37.2, 64.3, -.3], [7, 0, 16.6, -.05], [9, 0, 17.7, -.45], [10, 0, 17.2, -.35], [15, 0, 14.9, 2.35], [0, 0, 49.8, 3.55]]) m(i).slab((a + b) / 2, z - 2.3, b - a, 2.3, -.05, .05, cc);
    // entrance: stone frame round the three-part windows
    const E = k.on('bay', 1), s = (u, z, w, h, o = .08) => E.slab(u, z, w, h, -.02, o, st);
    for (const e of [-1, 1]) { s(4.9 + e * 1.225, 3.1, .45, 6.9, .1); s(4.9 + e * 3, 3.1, .6, 6.9, .1); s(4.9 + e * 2.2, -1.2, 2.2, 3.95); s(4.9 + e * 1.18, -.75, .16, 3.1, .14); }
    s(4.9, 2.3, 2.2, .45); s(4.9, 2.3, 2.6, .17, .16); s(4.9, 2.75, 6.6, .35, .13); s(4.9, 3.1, 5.4, 1, .05); s(4.9, 6.15, 5.4, 1.7, .05); s(4.9, 9.9, 6.6, .55, .1); s(4.9, 10.42, 6.75, .1, .14);
    for (const z of [4.02, 7.77]) s(4.9, z, 5.4, .1, .12);
    for (let i = 0; i < 4; i++) for (const e of [-1, 1]) k.beam(E.p(3.9 + i * .5, e < 0 ? 1.75 : 2.22, -.24), E.p(4.4 + i * .5, e < 0 ? 2.22 : 1.75, -.24), .035, .03, { mat: 'paint', color: 'white', fine: true }); // lattice transom
    E.text('LORING BAILEY HALL', 4.9, 11.1, .33, { color: '#d8cfc6', w: 6.3, font: '600 100px Georgia,serif' }); E.text('10', 7.2, 1.85, .34, { color: '#efece4', out: .09, font: '600 100px Georgia,serif' }); E.slab(7.2, .5, .5, .75, .08, .12, { mat: 'metal', color: '#5b4a38' });
    const g = { mat: 'stone', color: '#a39a8c' }; E.steps({ u: 4.9, w: 6.3, z: -.78, rise: 1.4, landing: 3.1, run: .4, rails: true, ...g }); E.steps({ u: 4.9, w: .2, z: -.785, rise: 1.4, landing: 3.1, run: .4, rails: 'mid', ...g });
    for (const u of [.4, 9.4]) { E.slab(u, -2, 1.7, 1.55, .1, 1.1, g); const [x, y] = E.p(u, 0, .6), z = -.45; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.box(x + a * .11, y + b * .11, z, .03, .03, 2.1, ir); for (let i = 0; i < 6; i++) for (const e of [-1, 1]) k.beam(E.p(u - .11 * e, z + i * .35, .72), E.p(u + .11 * e, z + (i + 1) * .35, .72), .02, .02, { ...ir, fine: true }); k.box(x, y, z + 2.1, .36, .36, .05, ir); k.box(x, y, z + 2.15, .26, .26, .4, { mat: 'paint', color: '#e8e2cf' }); k.lathe(x, y, z + 2.55, [[.26, 0], [0, .26]], { ...ir, seg: 4, phase: Math.PI / 4 }); }
    // Argue wing door
    const A = m(0); A.text('C.W. ARGUE RESEARCH WING', 24.9, 10, .3, { color: '#e2ddd4', w: 5.4, font: '600 100px Georgia,serif' }); A.slab(26.4, 2.6, 6, 1.12, 0, 3, { mat: 'brick', color: 'wall' }); A.steps({ u: 25, w: 3, z: 3.72, out: 3, rise: .35, ...cc }); A.slab(29.55, 2.6, .35, 1.9, 0, 4.6, { mat: 'brick', color: 'wall' }); A.slab(29.55, 4.5, .45, .1, 0, 4.65, cc);
    A.slab(24.9, 7, .1, .1, 0, .6, ir); k.beam(A.p(24.4, 6.85, .1), A.p(25.4, 6.85, .1), .05, .05, ir); A.slab(24.9, 6.6, .3, .42, .4, .7, { mat: 'paint', color: '#d9d2bd' }); A.slab(24.9, 7.0, .4, .06, .35, .75, ir);
    // rear loading platform beside the side door, lamp
    const R = m(15); R.slab(5.2, 1, 4.4, 1.5, 0, 1.8, cc); R.steps({ u: 9.2, w: 3.6, z: 2.5, out: 0, rise: .3, run: 1.6, ...cc }); R.slab(1.3, 1, 3.2, 2.3, 1.5, 1.8, { mat: 'brick', color: 'wall' }); R.lamp(5.6, 5.3); m(11).lamp(2, 2.9); m(11).slab(2.1, -1.2, 3, .82, 0, 1.5, cc);
    // roof plant
    k.box(13.7, 6.1, 15, 5, 5, .95, { mat: 'metal', color: '#8c8f8f' }); k.box(13.6, -1.2, 15, 1.7, 8.5, .8, { mat: 'metal', color: '#9a9d9c' }); k.hvac(17.7, -4, 15.1, 2.2, 2, .9); k.cyl(12.5, -4, 15, .22, 4.4, { mat: 'metal', color: '#9fa3a2' });
    for (const [x, y, z, a, b, h] of [[17, 13, 11.5, 1.5, 8.6, 1.5], [13.1, 21, 10.7, 1.8, 5.5, 2.1], [15.2, 18, 11.5, 4.5, 1.5, 1.4], [21, 22, 10.7, 1.6, 3.4, 1.6], [18.5, 22, 11.3, 5, .8, .8], [18, -28.4, 10.7, 1.2, 1, 1.4]]) k.box(x, y, z, a, b, h, { mat: 'metal', color: '#a7abaa' });
    for (const [x, y] of [[-24, 18], [-10, 25], [-8, -25], [22, -20], [14, -20], [-22, -16], [-9, -16], [2, -9]]) k.vent(x, y, 10.75, .6);
  }
};
