// NBCC Fredericton. Design: ref/G/new-brunswick-community-college-fredericton/sheet.md
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const N5 = [5, 12.5, 22.3, 30.5, 39.15, 47], N1 = [62.7, 69.6], S3 = [3.9, 10.9, 27.75, 35.9, 44.05, 52.2, 60.35, 68.5];
const pairs = (c, d) => c.flatMap(u => [u - d, u + d]);
const roof = { type: 'flat', parapet: .45, cap: 'cap', capMat: 'paint', capH: .1, mat: 'membrane', color: '#8c8c89' }, base = { h: .32, mat: 'block', color: 'block' };
const H = { hide: true };
export default {
  idx: 15, name: 'NBCC Fredericton', also: [1238],
  colors: { wall: '#844d3e', trim: '#d7d3c8', block: '#a99b8a', cap: '#3a3a3c', frame: '#dfe2e3', pent: '#4a453d', canopy: '#8b8f92', glass: '#566a78' },
  win: {
    U: { w: 2.3, h: 2.1, type: 'curtain', panes: [2, 3], bar: .08, tint: 'glass', sill: { h: .1, out: .06 } }, T: { w: 1.8, h: 2.2, type: 'curtain', panes: [2, 3], bar: .08, tint: 'glass' },
    R: { w: 6.4, h: 2.15, type: 'curtain', panes: [5, 2], bar: .08, tint: 'glass' }, R5: { w: 5.5, h: 2, type: 'curtain', panes: [4, 2], bar: .08, tint: 'glass' }, R6: { w: 6.5, h: 2.1, type: 'curtain', panes: [5, 2], bar: .08, tint: 'glass' },
    Q: { w: 1.05, h: 1, type: 'fixed', tint: 'glass', sill: { h: .1, out: .06 } }, E: { w: 8, h: 7.3, type: 'curtain', panes: [6, 6], spandrel: [3], spandrelColor: '#6d777d', bar: .08, tint: 'glass' }, E2: { w: 5, h: 3.4, type: 'curtain', panes: [4, 2], bar: .08, tint: 'glass' },
    P: { w: 6.4, h: 3, type: 'blind', fill: { mat: 'paint', color: '#a3957c' }, depth: 3, reveal: '#8f8573', sill: false }, L: { w: 1.4, h: 6.6, type: 'curtain', panes: [1, 5], tint: 'glass' }
  },
  masses: [
    { id: 'bar', poly: [[-34.3, -20.75], [39.4, -22.1], [39.85, 4.75], [-33.6, 6.35]], top: 8.75, base, roof, faces: {
      0: { rows: [{ win: 'R', z: .85, at: S3 }, { win: 'T', z: 4.7, at: pairs(S3, 1.75) }], items: [{ win: 'E', u: 19.2, z: .75 }] },
      1: { rows: [{ win: 'Q', z: 5.9, at: [6.2, 8.5, 10.4, 13.4, 15, 17, 19.2, 21.2, 22.8] }] },
      2: { rows: [{ win: 'R', z: .85, at: N5 }, { win: 'R5', z: .95, at: N1 }, { win: 'U', z: 4.7, at: [...pairs(N5, 1.95), ...pairs(N1, 1.7)] }] },
      3: { rows: [{ win: 'Q', z: 5.9, at: [3, 5.4, 7.6, 11.6, 13.8, 17.6, 19.8, 22] }, { win: 'R5', z: 1.35, at: [6.2, 20.4] }] } } },
    { id: 'link', poly: rect(-18.9, 5, -10.5, 19.4), top: 8.68, base, roof, faces: { 0: H, 2: H, 1: { rows: [{ win: 'R', z: .85, at: [7] }, { win: 'U', z: 4.7, at: [5, 9] }] }, 3: { rows: [{ win: 'R', z: .85, at: [7.4] }, { win: 'U', z: 4.7, at: [5.4, 9.4] }] } } },
    { id: 'north', poly: [[-22.35, 19.1], [4.65, 18.45], [-2.5, 41.2], [-22.15, 35.3]], top: 8.75, base: { ...base, h: .88 }, roof, faces: {
      0: { rows: [{ win: 'Q', z: 6, at: [14.2, 16.4, 18.6, 22, 24.2] }, { win: 'R5', z: 2, at: [16.5, 23] }] },
      1: { rows: [{ win: 'Q', z: 6, at: [1.6, 3.5, 5.6, 8.4, 10.7, 13.1, 16.4, 18.6, 20.8] }, { win: 'R5', z: 1.95, at: [4] }, { win: 'R6', z: 1.85, at: [11.1] }], items: [{ win: 'P', u: 18.9, z: .95 }] },
      2: { rows: [{ win: 'Q', z: 6, at: [2.6, 4.8, 7, 18] }], items: [{ win: 'E2', u: 12.6, z: .1 }] }, 3: { rows: [{ win: 'Q', z: 6, at: [2, 4.4, 8, 10.4, 14] }, { win: 'R5', z: 1.6, at: [4.6, 11.8] }] } } },
    { id: 'pent', poly: [[-33.1, -12.2], [6, -12.9], [6.02, -13.85], [38.6, -14], [38.75, -4], [-33.05, -1.95]], z0: 8.2, top: 12, wall: { mat: 'paint', color: '#26231f' }, roof: { type: 'flat', parapet: .05, cap: 'cap', capMat: 'paint', capOut: .35, capH: .16, mat: 'membrane', color: '#8c8c89' } },
    { id: 'box', poly: rect(-25.5, -9.3, -20, -6.3), z0: 11.8, top: 13.9, wall: { mat: 'louver', color: 'pent' }, roof: { type: 'flat', parapet: .05, cap: 'cap', capMat: 'paint' } }
  ],
  extra(k) {
    const B = { mat: 'block', color: 'block' }, C = { mat: 'metal', color: 'canopy' }, W = { mat: 'paint', color: '#dfe0dc' };
    // two block bands on the piers between the ground floor ribbons (gaps = [centre, width])
    const piers = (id, i, gaps, zs, a = 0, b = k.on(id, i).len) => { const f = k.on(id, i); let u = a; for (const [c, w] of [...gaps, [b + .5, 1]]) { const e = c - w / 2; if (e - u > .05) for (const [z, h] of zs) f.slab((u + e) / 2, z, e - u + (u === a && a === 0 ? .02 : 0), h, 0, .025, B); u = c + w / 2; } };
    const Z = [[.42, .5], [1.0, .16], [2.45, .62]], ZN = [[1.0, .5], [1.6, .3], [3.32, .62]];
    piers('bar', 0, [...S3.slice(0, 2).map(u => [u, 6.4]), [19.2, 8], ...S3.slice(2).map(u => [u, 6.4])], Z); piers('bar', 2, [...N5.map(u => [u, 6.4]), [55, 9.2], ...N1.map(u => [u, 5.5])], Z); piers('bar', 1, [[14.15, 14.6]], Z); piers('bar', 3, [[6.2, 5.5], [20.4, 5.5]], Z);
    piers('link', 1, [[7, 6.4]], Z); piers('link', 3, [[7.4, 6.4]], Z); piers('north', 1, [[4, 5.5], [11.1, 6.5], [18.9, 6.4]], ZN); piers('north', 0, [[7.5, 9], [16.5, 5.5], [23, 5.5]], ZN); piers('north', 2, [[12.6, 5]], ZN); piers('north', 3, [[4.6, 5.5], [11.8, 5.5]], ZN);
    for (const id of ['bar', 'link', 'north']) for (let i = 0; i < 4; i++) { if ((id === 'link' && i % 2 === 0)) continue; const f = k.on(id, i); if (id === 'bar' && i === 0) { f.slab(7.6, 4.4, 15.2, .08, 0, .035, { mat: 'brick', color: 'wall' }); f.slab(23.2 + (f.len - 23.2) / 2, 4.4, f.len - 23.2, .08, 0, .035, { mat: 'brick', color: 'wall' }); } else f.slab(f.len / 2, 4.4, f.len, .08, 0, .035, { mat: 'brick', color: 'wall' }); }
    // sunshades on the south windows
    const S = k.on('bar', 0); for (const u of pairs(S3, 1.75)) { S.slab(u, 6.35, 2.1, .06, .02, .75, W); for (const s of [-1, 1]) k.beam(S.p(u + s, 6.38, .72), S.p(u + s, 6.95, .02), .04, .04, { ...W, fine: true }); } for (const u of S3) S.slab(u, 3.06, 6.5, .07, 0, .5, W);
    // penthouse: horizontal metal slats
    for (let i = 0; i < 6; i++) { const f = k.on('pent', i); for (let z = 8.9; z < 11.8; z += .36) f.slab(f.len / 2, z, f.len + .1, .2, .02, .1, { mat: 'paint', color: 'pent' }); }
    // recessed corner of the north wing: rail, glazing and door behind
    const E = k.on('north', 1); E.rail(15.8, 22, .95, { out: -.08, h: 1.05, color: '#54585a', bars: true }); { const g = { ...E, p: (u, z, d = 0) => E.p(u, z, d - 2.9) }; k.opening(g, { w: 2.4, h: 2.4, type: 'curtain', panes: [2, 2], tint: 'glass' }, 17.6, .98, true); k.opening(g, { w: 1, h: 2.1, type: 'door', glass: .7, color: '#50463d' }, 20.6, .98, true); }
    // entrances: flat canopies and free-standing brick pylons with block bands
    const pylon = (x0, x1, y0, y1, zs, bz) => { k.prism(rect(x0, y0, x1, y1), zs, 9.9, { mat: 'brick', color: 'wall' }); k.prism(rect(x0 - .05, y0 - .05, x1 + .05, y1 + .05), 9.9, 10, { mat: 'paint', color: 'cap' }); for (const [z, h] of bz) k.prism(rect(x0 - .025, y0 - .025, x1 + .025, y1 + .025), z, z + h, B); };
    pylon(-17.5, -10.1, 39.8, 41.35, -4.5, [[-4.4, 5], [1.2, .55], [2.9, .6]]); pylon(-19.6, -12.1, -26.9, -25.5, -1, [[-.9, 1.9], [1.5, .55], [2.6, .6]]);
    k.prism(rect(-18, 34.5, -11, 39.8), 3.75, 4.1, C); k.prism(rect(-19.4, -25.5, -11.5, -20.9), 3.5, 3.85, C); for (const x of [-18.8, -12.1]) k.cyl(x, -24.9, -.5, .1, 4.1, { ...C, seg: 12 });
    k.prism(rect(-19.4, -25.5, -11.5, -20.9), 0, .72, { mat: 'concrete' }); k.prism(rect(-22, 35, -10.2, 39.8), -3, .08, { mat: 'concrete' });
    for (const u of [17.6, 20.8]) S.window({ w: 1.9, h: 2.2, type: 'door', leaves: 2, glass: 1, color: '#c9cdce' }, u, .76); k.on('north', 2).window({ w: 1.9, h: 2.2, type: 'door', leaves: 2, glass: 1, color: '#c9cdce' }, 12.6, .1);
  }
};
