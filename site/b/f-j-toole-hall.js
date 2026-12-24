// F. J. Toole Hall, 1957, rear extension 1970. Design: ref/C/f-j-toole-hall/sheet.md
const rect = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]], X = (at, w = 'W', z = [1.1, 4.9, 8.65]) => ({ rows: z.map(q => ({ win: w, z: q, at })) }), RZ = [4.6, 8.45, 12.2];
const flat = (p, o) => ({ type: 'flat', parapet: p, cap: 'cope', capMat: 'copper', ...o }), oct = (x, y, r) => Array.from({ length: 8 }, (_, i) => [x + r * Math.cos((i + .5) * Math.PI / 4), y + r * Math.sin((i + .5) * Math.PI / 4)]);
const N17 = [1.7, 5, 8.3, 11.6, 14.9, 18.2, 21.5], N29 = [4.5, 7.8, 11.1, 14.4, 17.7, 21].map(u => u + 38);
export default {
  idx: 16, name: 'F. J. Toole Hall',
  colors: { wall: '#6c4538', trim: '#cfc8b8', frame: '#e8e4d8', cope: '#7f9a86', roof: '#4c5252', green: '#3f564b', white: '#e8e6dd', cup: '#dcdac8', iron: '#26282a', stack: '#a2a6a6' },
  win: {
    W: { w: 1.5, h: 1.95, panes: [3, 2], depth: .1, surround: { w: .06, out: .025, color: 'frame', mat: 'paint' } }, N: { w: .95, h: 1.95, panes: [2, 2], depth: .1 }, Q: { w: .8, h: 1.95, panes: [2, 2], depth: .1 }, L: { w: 1.4, h: 1.5, panes: [3, 1], depth: .1 },
    F: { w: 1.45, h: 2.9, type: 'door', leaves: 2, glass: .8, panes: [1, 3], transom: .55, color: 'white', depth: .15, surround: { w: .12, out: .05 } }, G: { w: 1.45, h: 2.7, type: 'door', leaves: 2, glass: .8, panes: [1, 3], transom: .5, color: 'white', depth: .15, surround: { w: .12, out: .05 } },
    R: { w: 1.5, h: 2.75, type: 'door', leaves: 2, glass: .8, panes: [1, 3], transom: .5, color: 'white', depth: .25, surround: { w: .25, out: .07, color: '#6d665c' } }, side: { w: 1, h: 2.1, type: 'door', color: 'white', flush: true, depth: .12 },
    V: { w: 1.2, h: 1.3, type: 'louver', frame: '#8d9088', sill: false, depth: .1, surround: { w: .1, out: .04, color: 'cup', mat: 'paint' } }, T: { w: .46, h: 2.3, type: 'louver', frame: '#6f8f82', sill: false, depth: .08 }
  },
  masses: [
    { id: 'front', poly: rect(-30, 4.9, 30.95, 19.52), top: 12.2, roof: flat(.2), faces: { 1: X([3.5, 7.2, 11]), 3: X([3.5, 7.2, 11]), 2: { rows: [...X(N17).rows, ...X(N29).rows, { win: 'N', z: 4.9, at: [39.3] }, { win: 'N', z: 8.65, at: [39.3] }] } } },
    { id: 'pav', poly: rect(-7.05, 5.2, 7.58, 20.16), top: 13, bands: [{ z: 12.62, h: .3, out: .05, color: '#b9a896', faces: [1, 2, 3] }], roof: flat(.08, { cap: '#b9a896', capMat: 'stone' }), faces: { 2: { rows: [{ win: 'W', z: 8.95, at: [3.58, 7.28, 10.98] }, { win: 'F', z: 4.5, at: [3.58, 7.28, 10.98] }, { win: 'G', z: .05, at: [3.58, 10.98] }] } } },
    { id: 'hip', noWalls: true, poly: rect(-5.6, 6.1, 6.7, 18.9), top: 12.95, roof: { type: 'mansard', h: 2.6, in: 2.9, top: .02, over: .15, hips: { mat: 'copper', w: .12 }, fascia: 'cope' } },
    { id: 'cupBase', poly: rect(-1.3, 10.5, 2.4, 14.2), z0: 15.3, top: 18.65, wall: { mat: 'siding', color: 'cup' }, base: { h: 15.9, mat: 'paint', color: 'cup' }, quoins: false, cornice: { h: .4, out: .3, color: 'cup', mat: 'paint' }, roof: { type: 'none' }, faces: { all: { items: [{ win: 'V', u: 1.85, z: 16.5 }] } } },
    { id: 'lantern', poly: oct(.55, 12.35, 1.08), z0: 19, top: 22.2, wall: { mat: 'paint', color: 'cup' }, cornice: { h: .25, out: .16, color: 'cup', mat: 'paint' }, roof: { type: 'none' }, faces: { all: { rows: [{ win: 'T', z: 19.45, n: 1 }] } } },
    { id: 'link', poly: rect(-14.1, -9.05, 16.2, 4.95), top: 12.1, roof: flat(.8), faces: { 1: X([3, 7, 11], 'W', [4.9, 8.65]), 3: X([3, 7, 11], 'W', [4.9, 8.65]) } },
    { id: 'high', poly: rect(-6.6, -9.1, 7.6, -1.15), z0: 11, top: 15.95, roof: flat(.1) },
    { id: 'w1', poly: rect(-24.55, -9, -14, 5), top: 4.7, roof: flat(.88), faces: { 3: { rows: [{ win: 'L', z: 1.5, n: 4 }] } } }, { id: 'w0', poly: rect(-27.4, 1.3, -24.5, 5), top: 3.1, roof: flat(.1) },
    { id: 'e1', poly: rect(16.1, -8.85, 25.3, 5), top: 4.7, roof: flat(.88), faces: { 1: { rows: [{ win: 'L', z: 2.6, at: [2.2, 5.6, 9, 12] }, { win: 'L', z: .35, at: [5.6, 9, 12] }], items: [{ win: 'side', u: 3, z: 0 }] } } },
    { id: 'strip', poly: rect(-22.1, -22.7, -19.5, -8.95), top: 4.6, roof: flat(.75) },
    { id: 'rear', poly: rect(-19.62, -22.86, 20.7, -9), top: 15.95, roof: flat(.9), faces: { 0: { rows: X([2.4, 6, 9.7, 13.3, 26.9, 30.5, 34.2, 37.8], 'W', RZ).rows }, 1: X([2.7, 6.8, 10.9], 'W', RZ), 3: X([2.7, 6.8, 10.9], 'W', [8.45, 12.2]) } },
    { id: 'pavR', poly: rect(-5.02, -25.82, 5.36, -22), top: 16, roof: flat(.1), faces: { 0: { rows: [{ win: 'W', z: 12.2, at: [2.2, 5.05, 7.9] }, { win: 'W', z: 8.45, at: [2.2, 7.9] }, { win: 'W', z: 4.6, at: [2.2, 7.9] }], items: [{ win: 'R', u: 5.05, z: 3.75 }, { win: { win: 'F', h: 2.6 }, u: 5.05, z: 7.8 }] }, 1: X([1.5], 'Q', [8.45, 12.2]), 3: X([1.9], 'Q', [8.45, 12.2]) } },
    { id: 'm1', noWalls: true, poly: rect(-7.6, -22.3, 10.4, -9.2), top: 15.6, roof: { type: 'mansard', h: 3.5, in: 2.4, top: .02, mat: 'copper', color: 'green', deck: { color: '#8d918f' } } }, { id: 'm2', noWalls: true, poly: rect(-4.95, -25.5, 5.3, -13), top: 15.95, roof: { type: 'mansard', h: 3.2, in: 2.2, top: .02, mat: 'copper', color: 'green', deck: { color: '#8d918f' } } },
    { id: 'tier', poly: rect(-6.6, -18, 8.8, -14.6), z0: 19, top: 20.5, wall: { mat: 'metal', color: '#c3c7c6' }, roof: { type: 'flat', parapet: 0, mat: 'metal', color: '#b7bbba' } }, { id: 'plant', poly: rect(9.8, -19.4, 19.7, -12), z0: 15, top: 18.85, wall: { mat: 'metal', color: '#8b9090' }, roof: { type: 'flat', parapet: 0 } }
  ],
  extra(k) {
    const st = { mat: 'ashlar', color: 'trim' }, ir = { mat: 'metal', color: 'iron', fine: true }, du = { mat: 'metal', color: '#b3b7b5' }, cu = { mat: 'copper', color: '#7fa394' }, br = { mat: 'brick', color: 'wall' };
    k.lathe(.55, 12.35, 18.65, [[2.95, 0], [1.6, .4]], { ...cu, seg: 4, phase: Math.PI / 4 }); k.lathe(.55, 12.35, 22.2, [[1.28, 0], [.75, .3], [.1, .6], [0, .62]], { ...cu, seg: 8, phase: Math.PI / 8 }); k.sphere(.55, 12.35, 22.95, .15, { mat: 'metal', color: '#7a7c70', seg: 10 });
    for (let i = 0; i < 8; i++) { const a = (i + .5) * Math.PI / 4; k.box(.55 + 1.06 * Math.cos(a), 12.35 + 1.06 * Math.sin(a), 19, .17, .17, 3, { mat: 'paint', color: 'cup', rot: i * 45 + 22.5 }); }
    // front: balcony, keystones, lettering, stair hood
    const F = k.on('pav', 2); F.slab(7.28, 4.2, 11, .3, 0, 1, st); F.slab(7.28, 4.05, 10.6, .15, 0, .85, st); F.rail(1.8, 12.76, 4.5, { out: .93, h: .95, color: '#26282a', bars: true }); for (const u of [1.8, 12.76]) { k.beam(F.p(u, 5.45, 0), F.p(u, 5.45, .93), .05, .05, ir); for (let d = .1; d < .9; d += .14) k.beam(F.p(u, 4.5, d), F.p(u, 5.45, d), .018, .018, ir); }
    for (const u of [3.58, 7.28, 10.98]) F.slab(u, 7.5, .24, .42, 0, .09, st); F.text('F. J. TOOLE HALL', 7.28, 11.45, .35, { color: '#b9b5aa', w: 4.2, font: '600 100px Georgia,serif' });
    { const [x0, x1, y0, y1] = [-1.05, 1.7, 20.1, 24.5], z0 = -1.2, za = 3.7, zb = 1; k.hexa([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, za], [x1, y0, za], [x1, y1, zb], [x0, y1, zb]], k.opt(br)); const at = (x, t, d) => [x, y0 + (y1 - y0) * t, za + (zb - za) * t + d], dk = { mat: 'metal', color: '#3a3d3d' };
      for (const x of [x0 + .1, x1 - .1]) k.beam(at(x, .02, .06), at(x, 1, .06), .22, .12, cu); const G = Object.assign((u, v) => at(x1 - .25 - u, .97 - v * .85 / 5.16, .07), { n: [0, .52, .85] }), W = x1 - x0 - .5; k.glass(G, W, 5.16, [[0, 0], [W, 0], [W, 5.16], [0, 5.16]], { cols: 3, rows: 4, frame: '#3a3d3d', bar: .06, tint: '#5c7072' }); k.beam(at(.32, .98, .08), at(.33, .98, .09), W, .1, dk); }
    F.steps({ u: 9.9, w: 2, z: -.02, out: 2.4, rise: 1, mat: 'concrete' }); F.steps({ u: 4.4, w: 2, z: -.02, out: 2.4, rise: 1, mat: 'concrete' });
    const f = k.on('front', 2); f.rail(1, 22.5, -.35, { out: 1.4, h: 1.1, color: '#26282a', bars: true });
    // rear entrance
    const R = k.on('pavR', 0); R.slab(5.05, 7.5, 2.8, .16, 0, .75, st); R.rail(3.7, 6.4, 7.66, { out: .7, h: .95, color: '#26282a', bars: true }); for (const u of [3.7, 6.4]) { k.beam(R.p(u, 8.6, 0), R.p(u, 8.6, .7), .05, .05, ir); k.beam(R.p(u, 7.0, .02), R.p(u, 7.5, .6), .05, .05, ir); } R.slab(5.05, 6.65, 2.1, .28, 0, .14, { mat: 'ashlar', color: '#6d665c' });
    R.text('F. J. TOOLE HALL', 5.05, 11.35, .28, { color: '#b9b5aa', w: 3.6, font: '600 100px Georgia,serif' }); R.steps({ u: 5.05, w: 5.4, z: 3.72, landing: 2.2, rise: .34, mat: 'stone', color: '#b3aca0' }); for (const u of [2.2, 7.9]) { R.slab(u, 3, .35, 1.5, 0, 2.6, br); R.slab(u, 4.5, .45, .1, 0, 2.65, st); }
    // roof plant
    k.box(-27.2, 11, 11.9, 3.2, 9.2, 2.85, { mat: 'panel', color: '#a9adab' }); k.hvac(22.1, 12.2, 12, 6.8, 2.6, 2.6); for (const y of [10.5, 14]) { k.beam([18.6, y, 16.4], [25.6, y, 16.4], .06, .06, du); k.beam([18.6, y, 15.6], [25.6, y, 15.6], .05, .05, du); for (let x = 18.6; x <= 25.7; x += 1.75) k.beam([x, y, 12], [x, y, 16.4], .06, .06, du); } for (const x of [18.6, 25.6]) k.beam([x, 10.5, 16.4], [x, 14, 16.4], .06, .06, du);
    for (const [a, b, c, d, z0, z1] of [[-26, 6.3, -8, 7.6, 13, 14.1], [-13.4, 8, -11.8, 18, 13, 13.9], [-12, 1.1, 12.5, 4.4, 12.6, 13.85], [9.5, 3.6, 11.4, 14.6, 12.8, 13.8], [11.4, 13.5, 18.5, 14.8, 12.8, 13.75], [18.6, 14.8, 24, 18, 12.6, 13.5], [11.4, 6.4, 24, 7.8, 12.8, 13.8], [1, -5.6, 3.8, -3.8, 15.9, 17.3], [-13.5, -8, -7, -6.4, 11.3, 13.1], [11.8, -6, 13.8, -4, 11.3, 12.8]]) k.box((a + c) / 2, (b + d) / 2, z0, c - a, d - b, z1 - z0, du);
    k.box(.1, -10.2, 15.5, 9, 2.1, 3.55, { mat: 'copper', color: 'green' });
    const stack = (x, y, z, r, h) => { const o = { mat: 'metal', color: 'stack' }; k.cyl(x, y, z, r, h * .55, { ...o, seg: 18 }); for (let i = 0; i < 4; i++) k.cyl(x, y, z + h * (.55 + i * .07), r * (i % 2 ? 1 : 1.18), h * .07, { ...o, seg: 18 }); k.cyl(x, y, z + h * .83, r * .85, h * .17, { ...o, seg: 18 }); };
    stack(17.9, -13.7, 18.8, 1.1, 3.6); stack(1.9, -20.5, 19, .5, 2.6); stack(11.5, -16.5, 18.8, .5, 2.2); k.box(7.3, 16, 12.6, 1.3, 2.4, 2.6, { mat: 'metal', color: '#9da1a0' });
    for (const [a, b] of [[[9.9, -19.3], [19.6, -19.3]], [[19.6, -19.3], [19.6, -12.1]], [[19.6, -12.1], [9.9, -12.1]]]) { const n = 5; for (const h of [.55, 1.1]) k.beam([...a, 18.85 + h], [...b, 18.85 + h], .05, .05, du); for (let i = 0; i < n; i++) { const t = i / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; k.beam([x, y, 18.85], [x, y, 19.95], .05, .05, du); } }
    k.on('e1', 1).slab(3, -.6, 1.6, .55, 0, 1, { mat: 'concrete' });
  }
};
