// Provincial Archives of New Brunswick (Bonar Law-Bennett Building, 1929-31). Design: ref/A/the-provincial-archives-of-new-brunswick/sheet.md
const ST = { mat: 'ashlar', color: 'stone' }, BF = { mat: 'brick', color: 'buff' }, CU = { mat: 'copper', color: 'copper' }, DK = { mat: 'metal', color: '#3b3c38' }, brick = { mat: 'brick', color: 'wall' }, sill = { h: .16, out: .09, ...ST }, arch = { type: 'key', h: .3, ext: .22, ...BF, out: .02 };
const U = [1.75, 4.6, 7.45, 10.3, 13.15], bay = (at, base) => ({ rows: [{ win: 'U', z: 9.0, at }, { win: 'G', z: 5.5, at }, ...(base ? [{ win: 'B', z: 1.45, at }] : [])] });
const wt = { z: 3.55, h: .45, out: .08, ...ST }, wing = (id, poly, top, faces, z0) => ({ id, poly, z0, top, wall: brick, bands: [wt, { z: 10.95, h: .32, out: .07, ...ST }], roof: { type: 'flat', parapet: .15, cap: 'coping', capH: .12, capOut: .08, mat: 'gravel' }, faces });
const rear = n => ({ rows: [{ win: 'R', z: 1.4, n, m: 1, floors: 3, fh: 3.35 }] });
const strips = at => ({ rows: [{ win: 'V', z: 4.2, at }] });
export default {
  idx: 13, name: 'Provincial Archives of New Brunswick',
  colors: { wall: '#8f584a', buff: '#b98f62', stone: '#9b9078', trim: '#9b9078', copper: '#5f8a78', coping: '#7fa0a5', roof: '#4a4845', frame: '#efede6', iron: '#1a1a1c' },
  win: {
    U: { w: 1.2, h: 1.95, panes: [4, 2], depth: .16, sill }, G: { w: 1.2, h: 2.3, panes: [4, 2], depth: .16, sill, head: arch }, B: { w: 1.1, h: 1.4, panes: [4, 2], depth: .16, sill, head: arch },
    PU: { w: 1.3, h: 2.1, panes: [4, 2], depth: .16, sill: { ...sill, h: .2, out: .14 }, surround: { w: .28, ...BF, out: .02 } }, N: { w: 2, h: 4.35, type: 'blind', shape: 'arch', depth: .12, sill: false, surround: { w: .26, ...BF, out: .02 } },
    PA: { w: 1.6, h: 2.3, shape: 'arch', panes: [4, 2], depth: .2, sill, surround: { w: .3, ...ST, out: .08 } }, D: { w: 1.85, h: 2.6, type: 'door', leaves: 2, transom: .5, glass: .72, color: '#111013', frame: '#111013', depth: .3, surround: { w: .28, ...ST, out: .06 } },
    R: { w: 1.2, h: 1.8, panes: [2, 1], depth: .14, sill }, V: { w: .85, h: 9.6, type: 'fixed', panes: [2, 16], frame: '#8b9290', depth: .16, sill, tint: '#5b6a68' }
  },
  masses: [
    wing('s', [[22.5, -24.2], [35.6, -24.2], [35.36, -9.07], [22.5, -9.07]], 12.5, { 0: { ...bay([3.4, 6.6, 9.9]) }, 1: bay(U), 2: { hide: true }, 3: { hide: true } }),
    wing('n', [[21.5, 4.25], [35.16, 4.25], [35.02, 19.6], [21.5, 19.45]], 12.65, { 0: { hide: true }, 1: bay(U, true), 2: bay([1.75, 11.3], true), 3: bay([1.6, 5]) }),
    { id: 'mid', poly: [[22.4, -9.1], [35.2, -9.1], [35.2, 4.3], [22.4, 4.3]], z0: 9, top: 13.4, wall: brick, roof: { type: 'flat', parapet: 0, cap: false }, faces: { all: {} } },
    { id: 'sb', poly: [[18.4, -26.7], [24.2, -26.55], [24.2, -20.1], [18.4, -20.1]], top: 12, wall: brick, bands: [wt], roof: { type: 'flat', parapet: .1, cap: 'coping' }, faces: { 0: bay([1.7, 4.1]), 1: {}, 3: bay([3.2]), 2: { hide: true } } },
    { id: 'nb', poly: [[26, 19.3], [30.7, 19.3], [30.68, 20.95], [26, 20.78]], top: 12.85, wall: brick, bands: [wt], roof: { type: 'flat', parapet: .15, cap: 'coping' }, faces: { 0: { hide: true }, 2: bay([1.4, 3.3], true) } },
    { id: 'nw', poly: [[16.8, 12], [22, 12], [22, 16.65], [16.75, 16.5]], top: 12, wall: brick, bands: [wt], roof: { type: 'flat', parapet: .1, cap: 'coping' }, faces: { 0: { hide: true }, 1: { hide: true }, 2: bay([1.8, 3.9], true), 3: bay([2.2]) } },
    { id: 'c', poly: [[34.95, -9.05], [36.93, -9.05], [36.68, 4.32], [34.95, 4.27]], top: 14, wall: brick, bands: [{ ...wt, faces: [0, 2] }, { z: 12.35, h: .42, out: .06, faces: [0, 1, 2], ...ST }], quoins: { w: .8, hh: .42, out: .05, z0: 1, z1: 12.3, corners: [1, 2], ...ST }, roof: { type: 'flat', parapet: .6, cap: 'coping', capH: .12, capOut: .08 },
      faces: { 1: { rows: [{ win: 'PU', z: 9.45, at: [2.65, 10.75] }, { win: 'N', z: 4.02, at: [2.55, 10.9] }], items: [{ win: 'PA', u: 6.75, z: 9.75 }, { win: 'D', u: 6.75, z: 3.32 }, { win: { w: 1.7, h: .4, type: 'fixed', panes: [3, 1], sill: false, head: arch }, u: 2.65, z: 2.75 }, { win: { w: 1.6, h: .9, type: 'fixed', panes: [6, 3], sill: false, head: arch }, u: 10.85, z: 2.2 }] } } },
    { id: 'st', poly: [[13, -20.3], [23.2, -20.3], [23.2, 3.7], [15, 3.7], [15, -11.8], [13, -11.8]], top: 17.15, wall: brick, bands: [{ z: 15.6, h: .35, out: .06, ...ST }], roof: { type: 'flat', parapet: .15, cap: 'coping' }, faces: { 0: strips([1.4, 3.9]), 2: strips([2.4, 4.6, 6.8]), 3: strips([2, 4.6, 7.2, 9.8, 12.4]), 5: strips([1.6, 4.2, 6.8]) } },
    { id: 'pl', poly: [[23, -9.05], [24.7, -9.05], [24.7, -2.5], [23, -2.5]], z0: 13, top: 16.6, wall: brick, roof: { type: 'flat', parapet: 0, cap: 'coping' } },
    { id: 'pt', poly: [[18.9, -15.1], [21.9, -15.1], [21.9, -11.3], [18.9, -11.3]], z0: 17, top: 18.6, wall: brick, roof: { type: 'flat', parapet: .1, cap: 'coping' } },
    { id: 'r', poly: [[-44.55, -12], [6, -11.2], [5.75, 14.35], [-44.85, 13.55]], top: 11.2, wall: brick, base: { h: .7, mat: 'concrete', color: '#a09b8f' }, roof: { type: 'hip', slope: 21.8, cut: 4.75, over: .3, mat: 'shingle', fascia: '#d8d5cb' }, faces: { 0: rear(15), 1: { rows: [{ win: 'R', z: 1.4, n: 7, m: 1, floors: 3, fh: 3.35 }] }, 2: rear(15), 3: rear(7) } },
    { id: 'ln', poly: [[5.9, -9.3], [15.1, -9.3], [15.1, -5.6], [5.9, -5.6]], top: 4.4, wall: brick, roof: { type: 'flat', parapet: .2, cap: 'coping' }, faces: { 0: { rows: [{ win: 'R', z: 1.6, n: 3 }] }, 2: { rows: [{ win: 'R', z: 1.6, n: 3 }] } } }
  ],
  extra(k) {
    const C = k.on('c', 1), M = 6.75, corn = (poly, z, o, only) => { k.sweep(poly, [[0, z - .62], [o * .25, z - .6], [o * .3, z - .42], [o * .9, z - .36]], DK, only); k.sweep(poly, [[o * .9, z - .36], [o, z - .34], [o, z - .08], [0, z + .06]], CU, only); };
    corn(k.M.s.poly, 11.85, .55, [0, 1]); corn(k.M.n.poly, 11.85, .55, [1, 2]); corn(k.M.c.poly, 13.35, .75, [0, 1, 2]);
    // buff pilasters with stone caps and plinths, recessed aprons under the windows
    const pil = (f, us) => { for (const u of us) { f.box(u, 4.35, .95, 6.3, .15, BF); f.box(u, 3.2, 1.15, 1.2, .24, ST); f.box(u, 10.5, 1.02, .18, .19, ST); f.box(u, 10.68, 1.15, .28, .25, ST); } }, apr = (f, us) => { for (const u of us) { for (const s of [-1, 1]) f.box(u + s * .66, 4.42, .05, .74, .025, brick); f.box(u, 5.12, 1.37, .05, .025, brick); f.box(u, 4.4, 1.37, .05, .025, brick); f.box(u, 4.47, 1.27, .65, .006, { mat: 'brick', color: '#7d4a3e' }); } };
    for (const id of ['s', 'n']) { const f = k.on(id, 1); pil(f, [.52, 3.175, 6.025, 8.875, 11.725, f.len - .55]); apr(f, U); }
    pil(k.on('s', 0), [.6, 4.95, 8.25, 12.5]); pil(k.on('n', 2), [.6, 2.9]);
    // raking parapets beside the pavilion, sloped roof behind the northern one
    const rake = (x0, x1, y0, y1, z0, z1) => { k.mesh([[x1, y0, z0], [x1, y1, z0], [x1, y0, z1]], brick); k.mesh([[x1, y0, z0], [x1, y0, z1], [x1, y1, z0]], brick); k.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z0], [x0, y1, z0], { mat: 'gravel' }); k.quad([x0, y1, z0], [x1, y1, z0], [x1, y0, z1], [x0, y0, z1], { mat: 'gravel' }); k.beam([x1 - .1, y0, z1 + .05], [x1 - .1, y1, z0 + .08], .34, .13, { mat: 'metal', color: 'coping' }); };
    rake(21.6, 35.14, 4.3, 7.5, 12.6, 13.75); rake(34.6, 35.4, -9.1, -11.6, 12.5, 13.7); k.chimney(22.6, 18.6, 12, 1.1, 1.1, 2.2, { color: 'wall' });
    // attic of the pavilion with the motto
    C.slab(M, 13.9, 9.4, .74, -.32, 0, brick); C.slab(M, 14.62, 9.55, .13, -.38, .08, { mat: 'metal', color: 'coping' }); C.box(M, 13.62, 8.3, .72, .05, { mat: 'ashlar', color: '#7d7566' }); C.text('NE DERELINQUAS ME DOMINE', M, 13.82, .36, { color: '#40392f', out: .05, w: 7.5, font: '600 100px Arial,sans-serif' });
    for (const [t, u, w] of [['BONAR LAW', 2.75, 3.1], ['BENNETT', 10.75, 2.4]]) { C.box(u, 11.8, 3.9, .56, .06, ST); C.text(t, u, 11.95, .36, { color: '#554c3d', out: .06, w, font: '600 100px Arial,sans-serif' }); }
    // arched ground floor windows inside their recesses
    for (const u of [2.55, 10.9]) { const g = { ...C, p: (a, z, d = 0) => C.p(a, z, d - .12) }; k.opening(g, { w: 1.35, h: 2.95, shape: 'arch', panes: [4, 2], sill: false }, u, 5.1, true); g.box(u, 4.92, 1.96, .18, .11, ST); C.box(u, 8.35, .24, .72, .12, ST); g.box(u, 4.22, 1.5, .55, .02, { mat: 'brick', color: '#7d4a3e' }); }
    for (const u of [2.65, 10.75]) { C.box(u, 11.5, .24, .34, .1, ST); for (const s of [-.55, .55]) C.box(u + s, 9.1, .16, .2, .12, ST); }
    // central window: columns, blocks, keystone
    C.box(M, 11.95, .32, .9, .2, ST); for (const s of [-1, 1]) { C.box(M + s * 1.62, 11.12, 1.2, .3, .3, ST); C.box(M + s * 1.62, 11.4, 1.38, .14, .4, ST); C.box(M + s * 1.62, 9.3, 1.2, .5, .28, ST); C.columns({ u: [M + s * 1.3, M + s * 1.95], z0: 9.8, z1: 11.12, r: .12, out: .15, ...ST }); }
    C.text('23', 12.05, 6.15, .34, { color: '#eceae4', out: .03, font: '700 100px Arial,sans-serif' });
    for (const [a, b] of [[0, 4.6], [8.9, 13.36]]) C.box((a + b) / 2, 3.55, b - a, .45, .08, ST);
    // portico
    const Z = 3.32, F = { mat: 'stone', color: '#a29a89' }; C.slab(M, 1, 3.1, Z - 1, 0, 2.05, F); C.slab(M, Z, 3, .02, 0, 2, { mat: 'paint', color: '#7e4034' });
    for (const s of [-1, 1]) { const u = M + s * 1.95; C.slab(u, 1, 1.05, 2.25, 0, 2.35, ST); C.slab(u, 3.2, 1.12, .1, 0, 2.4, ST); C.columns({ u, z0: 3.3, z1: 7.15, r: .3, out: 1.9, ...ST }); C.slab(u, 3.3, .72, 3.85, 0, .62, ST); C.slab(u, 6.9, .85, .25, 0, .7, ST); }
    C.slab(M, 7.15, 4.65, .75, 0, 2.25, ST); C.slab(M, 7.72, 4.95, .2, 0, 2.4, ST); C.slab(M, 7.92, 5.5, .3, 0, 2.7, ST); C.slab(M, 8.22, 5.55, .05, 0, 2.72, DK);
    const D2 = { mat: 'ashlar', color: '#80786a' }; C.slab(M, 8.25, 4.75, .55, .1, 2.15, D2); C.slab(M, 8.8, 2.9, .5, 1.55, 2.15, D2); C.slab(M, 9.28, 3.05, .1, 1.5, 2.22, D2); C.slab(M, 8.35, 2.7, .82, 1.6, 2.2, { mat: 'ashlar', color: '#716a5c' }); C.text('ARCHIVES', M, 8.52, .4, { color: '#ecc9b8', out: 2.2, w: 2.35, font: '600 100px Georgia,serif' });
    C.steps({ u: M, w: 2.85, z: Z, rise: .95, run: .32, out: 2.05, rails: true, ...F });
    k.hvac(27.3, -20.3, 12.4, 2.2, 1.8, 1.1); k.vent(26, 10, 12.5, .5);
  }
};
