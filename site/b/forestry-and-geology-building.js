// Forestry and Geology Building, 1929; top floor 1947-48, south wing 1970. Design: ref/A/forestry-and-geology-building/sheet.md
const ST = { mat: 'ashlar', color: 'stone' }, DK = { mat: 'paint', color: 'corn' }, BR = { mat: 'brick', color: 'wall' }, B2 = { mat: 'brick', color: 'wall2' };
const R = [[4, 2.45], [8.1, 2.3], [11.9, 2.2]], TOP = 15.88, poly = [[-22.7, -7], [-8.3, -7], [-8.3, -2.6], [9.3, -2.6], [9.3, -6.65], [23.2, -6.65], [23.2, 20.74], [13.6, 20.73], [13.6, 17.6], [8.96, 17.58], [8.96, 18.89], [-6.3, 18.88], [-6.3, 17.85], [-10.7, 17.83], [-10.7, 20.88], [-22.66, 20.89], [-22.65, 11.27], [-23.27, 11.27], [-23.25, 4.96], [-22.69, 4.97]];
// groups of sashes between stone mullions: face -> [centre, count, sash width]
const GR = { 5: [[14.1, 3, .82]], 6: [[2.9, 3, .84], [6.7, 3, .84]], 14: [[3.5, 3, .98], [8.4, 3, .98]], 15: [[2.8, 2, .92], [6.9, 2, .92]], 17: [[3.15, 2, .92]], 19: [[2.2, 2, .92], [6.2, 3, .9], [10, 2, .92]] };
const SG = { 4: [6.8, 9.6, 12.3], 5: [1.45, 3.7, 6.1, 8.55, 10.9, 17.8, 20, 22.5, 24.7], 8: [1.25, 3.35], 10: [2.1, 5.1, 7.65, 10.2, 13.1], 12: [1.1, 3.2] };
const BA = { 5: [17.8, 20, 22.5, 24.7], 6: [1.95, 3.4, 5.9, 7.3], 8: [1.25, 3.35], 10: [1.7, 13.4], 12: [1.1, 3.2], 14: [2.85, 4.35, 7.7, 9.2], 15: [2.2, 3.4, 6.3, 7.5], 17: [2.6, 3.7], 19: [1.7, 2.9, 5.6, 6.8, 9.2] };
const bay = (u, n, w) => Array.from({ length: n }, (_, i) => u + (i - (n - 1) / 2) * (w + .2)), faces = {};
for (let f = 0; f < 20; f++) {
  const items = [], rows = []; for (const [u, n, w] of GR[f] || []) for (const [i, [z, h]] of R.entries()) { if (f === 5 && i === 0) continue; for (const [j, x] of bay(u, n, w).entries()) items.push({ win: { w, h: f === 5 && i === 2 && j === 1 ? h + .35 : h, shape: f === 5 && i === 2 && j === 1 ? 'arch' : 'rect', panes: [3, 2], depth: .2, sill: false }, u: x, z }); }
  for (const u of SG[f] || []) for (const [i, [z, h]] of R.entries()) { const ar = i === 0 && [8, 10, 12].includes(f); if (f === 10 && i === 0 && u > 3 && u < 12) continue; items.push({ win: ar ? 'A' : { w: 1.25, h, panes: [3, 2], depth: .2, sill: false }, u, z }); }
  for (const u of BA[f] || []) items.push({ win: f === 19 && u > 8 ? 'BW' : f > 14 ? { win: 'BW', h: 1.85 } : 'B', u, z: f === 19 ? (u > 8 ? 1.05 : .5) : f > 14 ? .5 : f === 5 ? .9 : .75 });
  if (f === 10) items.push({ win: 'D', u: 7.55, z: 1 }, { win: 'SL', u: 9.8, z: 2.2 }); if (f === 19) items.push({ win: { w: .9, h: 1.3, type: 'louver', frame: '#7d3d30', sill: false }, u: 10.35, z: 1.1 }); faces[f] = { rows, items };
}
for (const f of [0, 1, 2, 3]) faces[f] = {};
const hip = (id, p, slope) => ({ id, poly: p, z0: 15, top: TOP, noWalls: true, roof: { type: 'hip', slope, over: .62, fascia: 'corn' } }), gab = (id, p, axis, h) => ({ id, poly: p, z0: 15, top: TOP - .14, noWalls: true, roof: { type: 'gable', axis, h, over: .62, thick: .16, fascia: 'corn' } });
const N3 = at => ({ rows: [4.1, 8.4, 12].map(z => ({ win: 'M', z, at })) });
export default {
  idx: 22, name: 'Forestry and Geology Building', also: [1411],
  colors: { wall: '#9a6450', wall2: '#93553f', stone: '#b5aa92', trim: '#b5aa92', corn: '#37362f', roof: '#57534f', frame: '#e3dfd2', iron: '#1c1c1e' },
  win: {
    A: { w: 1.25, h: 2.5, shape: 'arch', panes: [3, 2], depth: .2, sill: { h: .16, out: .08, ...ST }, surround: { w: .24, ...ST, out: .04 } }, B: { w: 1, h: 1.6, panes: [3, 1], depth: .2, sill: { h: .12, out: .06, ...ST } }, BW: { w: 1, h: 1.3, panes: [3, 1], depth: .2, sill: { h: .12, out: .06, ...ST } },
    D: { w: 2.2, h: 3.6, type: 'door', leaves: 2, transom: .85, color: '#5c4230', depth: .3, surround: { w: .3, ...ST, out: .08 } }, SL: { w: .95, h: 2.6, panes: [2, 2], depth: .2, surround: { w: .2, ...ST, out: .06 } }, M: { w: 1.2, h: 2.3, panes: [4, 2], depth: .16, sill: { h: .16, out: .07, ...ST }, head: { type: 'flat', h: .24, ext: .1, mat: 'brick', color: '#84493a', out: .012 } }
  },
  masses: [
    { id: 'o', poly, top: TOP, wall: BR, bands: [{ z: 2.4, h: .35, out: .09, ...ST, faces: [0, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19] }, { z: 7.05, h: .18, out: .03, ...ST, faces: [6, 7, 8, 9, 10, 11, 12, 13, 14] }, { z: 10.8, h: .18, out: .03, ...ST, faces: [6, 7, 8, 9, 10, 11, 12, 13, 14] }], quoins: { corners: [6, 7, 10, 11, 14, 15], w: .72, hh: .38, z0: -1.6, z1: 14.35, ...ST }, roof: { type: 'none' }, faces },
    hip('rm', [[-22.7, -2.6], [23.2, -2.6], [23.2, 17.6], [-22.7, 17.6]], 28.5), hip('re', [[13.6, -6.65], [23.2, -6.65], [23.2, 20.74], [13.6, 20.74]], 30.4), hip('rw', [[-22.7, -7], [-10.7, -7], [-10.7, 20.89], [-22.7, 20.89]], 30.4),
    hip('sw', [[-22.67, -6.97], [-8.3, -6.97], [-8.3, 13.5], [-22.67, 13.5]], 30.3), hip('se', [[9.3, -6.62], [23.17, -6.62], [23.17, 13.5], [9.3, 13.5]], 30.3),
    gab('rc', [[-6.3, 9], [8.96, 9], [8.96, 18.89], [-6.3, 18.89]], 'y', 2.95), gab('rb', [[-23.26, 4.96], [-17, 4.96], [-17, 11.27], [-23.26, 11.27]], 'x', 1.25), gab('ra', [[17, 4.35], [23.3, 4.35], [23.3, 10.65], [17, 10.65]], 'x', 1.45),
    { id: 'a', poly: [[-21.48, -20.26], [14, -20.26], [14, -6.7], [-21.46, -6.95]], top: 15.15, wall: B2, base: { h: 2, mat: 'concrete', color: '#a3988a' }, roof: { type: 'flat', parapet: .15, cap: '#8f8a80', capH: .1 }, faces: { 0: N3([2.4, 6.6, 10.8, 15, 19.2, 23.4, 27.6, 32.4]), 1: N3([3, 7]), 2: { hide: true }, 3: N3([2.4, 6.1, 9.8]) } },
    { id: 'b', poly: [[-10.7, -7.2], [13.6, -7.2], [13.6, -2.4], [-10.7, -2.4]], z0: 12, top: 15.1, wall: B2, roof: { type: 'flat', parapet: 0, cap: false } },
    { id: 'p', poly: [[-6.2, -11.2], [7.3, -11.2], [7.3, -1.4], [-6.2, -1.4]], z0: 14.8, top: 19.05, wall: { mat: 'metal', color: '#7d7a74' }, roof: { type: 'flat', parapet: .1, cap: '#6f6c66' } }
  ],
  extra(k) {
    // near-black cornice: frieze, bed mould, corona
    const cf = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 0]; k.sweep(poly, [[0, 14.38], [.06, 14.38], [.08, 14.9], [.3, 15.02], [.34, 15.14], [.6, 15.2], [.64, 15.42], [.5, 15.5]], DK, cf);
    // stone dressings round the window groups
    const dress = (f, u, w, z, h, hood, br) => { f.box(u, z - .2, w + .5, .2, .13, ST); for (const s of [-1, 1]) { f.box(u + s * (w / 2 + .09), z, .18, h, .05, ST); f.box(u + s * (w / 2 - .05), z - .42, .2, .22, .1, ST); } f.box(u, z + h, w + .36, hood ? .3 : .22, .05, ST); if (hood) { f.box(u, z + h + .3, w + .56, .1, .16, ST); f.box(u, z + h + .4, w + .7, .08, .24, { ...ST, color: '#8f866f' }); } };
    for (const [i, g] of Object.entries(GR)) { const f = k.on('o', +i); for (const [u, n, w] of g) for (const [r, [z, h]] of R.entries()) { if (+i === 5 && r === 0) continue; dress(f, u, n * w + (n - 1) * .2, z, h, r < 2 && +i < 15); for (let j = 1; j < n; j++) { f.slab(u + (j - n / 2) * (w + .2), z, .2, h, -.2, .03, { mat: 'ashlar', color: '#d9d2be' }); } } }
    for (const [i, us] of Object.entries(SG)) { const f = k.on('o', +i); for (const u of us) for (const [r, [z, h]] of R.entries()) { if (r === 0 && [8, 10, 12].includes(+i)) continue; dress(f, u, 1.25, z, h, r === 1 && +i > 5); } }
    for (const [a, b] of [[0, 6.1], [10.5, 15.26]]) k.on('o', 10).box((a + b) / 2, 2.4, b - a, .35, .09, ST);
    // pediment
    const C = k.on('o', 10), L = C.len, m = L / 2, z0 = 15.5, top = u => TOP - .14 + 2.95 * (1 - Math.abs(u - m) / m);
    k.mesh([C.p(0, z0, .02), C.p(L, z0, .02), C.p(L, top(L), .02), C.p(0, z0, .02), C.p(L, top(L), .02), C.p(m, top(m), .02), C.p(0, z0, .02), C.p(m, top(m), .02), C.p(0, top(0), .02)], BR); C.slab(m, 15.48, L + 1.2, .07, 0, .64, DK);
    for (const s of [-1, 1]) { const q = 2.95 / m, bm = (e, d, w, t, dz) => k.beam(C.p(m + s * (m + e), TOP - e * q + dz, d), C.p(m, TOP + 2.95 + dz, d), w, t, DK); bm(.62, .57, .16, .3, -.08); bm(.4, .3, .5, .2, -.3); bm(.1, .1, .2, .3, -.45); }
    k.cyl(...C.p(m, 16.55, 0), .01, .01); { const c = [m, 16.75], seg = 20; for (let i = 0; i < seg; i++) { const a = i / seg * 6.2832, b = (i + 1) / seg * 6.2832, P = (r, t, d) => C.p(c[0] + Math.cos(t) * r, c[1] + Math.sin(t) * r, d); k.quad(P(.4, a, .14), P(.62, a, .14), P(.62, b, .14), P(.4, b, .14), ST); k.quad(P(.62, a, .14), P(.62, a, 0), P(.62, b, 0), P(.62, b, .14), ST); k.mesh([P(0, a, .1), P(.4, a, .07), P(.4, b, .07)], { ...ST, color: '#a0957d' }); } C.box(m, 16.35, .5, .75, .16, { ...ST, color: '#9c917a' }); for (const [x, z, w, h] of [[-.75, 16.65, .24, .24], [.75, 16.65, .24, .24], [0, 17.35, .26, .22], [0, 15.93, .26, .22]]) C.box(m + x, z, w, h, .16, ST); }
    // tympana of the side gables
    for (const [i, u, c, h, w] of [[17, 3.15, 'wall', 1.25, 3.15], [5, 14.1, '#c9ccc6', 1.45, 3.15]]) { const f = k.on('o', i), d = i === 5 ? .12 : .02; k.mesh([f.p(u - w, z0, d), f.p(u + w, z0, d), f.p(u, TOP - .14 + h, d)], i === 5 ? { mat: 'panel', color: c } : BR); f.slab(u, 15.48, 2 * w + 1.2, .07, 0, .64, DK); for (const s of [-1, 1]) k.beam(f.p(u + s * (w + .62), TOP - .62 * h / w - .1, .58), f.p(u, TOP + h - .1, .58), .16, .28, DK); }
    // portico
    const u = 8.7, zb = 1; C.slab(u, -1.4, 8, 2.4, 0, 1.5, { mat: 'stone', color: '#958d7d' }); C.slab(u, -1.4, 4.6, 2.4, 1.5, 2.3, { mat: 'stone', color: '#958d7d' });
    for (const s of [-1, 1]) { C.slab(u + s * 3.05, -1.4, 1.85, 2.38, 1.2, 2.8, ST); C.slab(u + s * 3.05, .92, 2, .14, 1.15, 2.87, ST); C.columns({ u: [u + s * 2.55, u + s * 3.5], z0: 1.06, z1: 5.15, r: .25, out: 2.35, ...ST }); C.pilasters({ u: [u + s * 3.5], z0: 1, z1: 5.15, r: .24, out: .22, ...ST }); C.slab(u + s * 3.02, 5.15, 1.6, .42, 0, 2.72, ST); }
    C.slab(u, 5.4, 7.6, .75, 0, 2.66, ST); C.slab(u, 6.08, 7.95, .12, 0, 2.85, ST); C.slab(u, 6.2, 8.4, .2, 0, 3.05, ST); C.slab(u, 6.38, 8.4, .04, 0, 3.05, DK); C.slab(u, 6.42, 7.5, .62, .1, 2.6, ST); C.slab(u, 6.42, 2.2, .95, 1.9, 2.7, ST); C.slab(u, 7.35, 2.4, .12, 1.85, 2.78, ST);
    C.text('1929', u, 6.72, .42, { color: '#5e5646', out: 2.7, w: 1.35, font: '700 100px Georgia,serif' }); C.text('FORESTRY   GEOLOGY', u, 5.6, .3, { color: '#8a8069', out: 2.66, w: 4.6, font: '600 100px Georgia,serif' });
    C.steps({ u, w: 4.2, z: zb, rise: 1.5, out: 2.3, run: .34, mat: 'stone', color: '#a39c8d' }); k.cyl(...C.p(u, 4.55, 1.5), .16, .35, { mat: 'paint', color: '#e9e3cf', seg: 8 });
    // east entrance below the tripartite windows, segmental head
    const E = k.on('o', 5), P = { mat: 'panel', color: '#d6d6d0' }; E.slab(14.1, -1.5, 4, 7.8, 0, .9, P); { const w = 2.15, h = .9, n = 12, q = i => { const t = i / n * 2 - 1; return [14.1 + t * w, 6.25 + h * (1 - t * t)]; }; for (let i = 0; i < n; i++) { const a = q(i), b = q(i + 1); k.mesh([E.p(14.1, 6.25, 1), E.p(...a, 1), E.p(...b, 1)].reverse(), P); k.quad(E.p(...a, 1), E.p(...b, 1), E.p(...b, 0), E.p(...a, 0), { mat: 'metal', color: '#b9bab6' }); } }
    const ev = { ...E, p: (a, b, d = 0) => E.p(a, b, d + .92) }; k.opening(ev, { w: 3.3, h: 1.1, type: 'curtain', panes: [6, 1], frame: '#e8e8e4' }, 14.1, 4.9, true); k.opening(ev, { w: 1.9, h: 2.4, type: 'door', leaves: 2, glass: .8, color: '#5f6462' }, 14.1, Math.min(1.35, k.ground(...E.p(14.1, 0, 1.4).slice(0, 2)) + .06), true);
    // ivy on the N half of the E front (2026)
    { const rnd = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); }, G = ['#2f4a1d', '#38551f', '#27401b', '#426027'], ivy = (f, inside, holes, z1) => { const s = .32, ok = (i, j) => { const u = (i + .5) * s, z = (j + .5) * s - .4; return u > 0 && u < f.len && z < z1 && inside(u + (rnd(j, 5) - .5) * .5, z + (rnd(i, 9) - .5) * .6) && !holes.some(([a, b, c, d]) => u > a - .1 && u < b + .1 && z > c - .1 && z < d + .1); }, P = (i, j) => { const n = ok(i, j) && ok(i - 1, j) && ok(i, j - 1) && ok(i - 1, j - 1); return f.p(Math.min(f.len + .1, Math.max(-.05, i * s + (rnd(i, j) - .5) * .2)), Math.min(z1 + .1, j * s - .4 + (rnd(j, i + 3) - .5) * .2), n ? .12 + rnd(i + 7, j) * .2 : .04); };
        for (let i = 0; i * s < f.len; i++) for (let j = 0; j * s - .4 < z1; j++) { if (!ok(i, j)) continue; const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1), o = q => ({ mat: 'shingle', color: G[Math.floor(rnd(i + q, j * 3 + q) * 4)] }); k.mesh([a, b, c], o(0)); k.mesh([a, c, d], o(1));
          for (let q = 0; q < 4; q++) { const u = (i + rnd(i * 5 + q, j)) * s, z = (j + rnd(i, j * 5 + q)) * s - .4, e = .14 + rnd(q, i + j) * .2, w = .09 + rnd(i, q + j) * .07; k.mesh([f.p(u, z - w, e + .06), f.p(u + w, z + w * .3, e), f.p(u, z + w, e - .05), f.p(u, z - w, e + .06), f.p(u, z + w, e - .05), f.p(u - w, z + w * .3, e)], { mat: 'paint', color: G[(i + j + q) % 4], fine: true }); } } };
      ivy(k.on('o', 5), (u, z) => u > 17 && z < 11.6 - Math.max(0, 21 - u) * .9 + Math.sin(u * 1.7) * .7, [17.8, 20, 22.5, 24.7].flatMap(u => [[u - .8, u + .8, 3.8, 6.5], [u - .8, u + .8, 7.9, 10.6], [u - .8, u + .8, 11.7, 14.3], [u - .7, u + .7, .7, 2.6]]), 12.4); }
    // concrete base of the addition rises with the street
    const W = k.on('a', 3); for (const [a, b, z] of [[3.6, 6.2, 2.3], [6.2, 8.8, 2.62], [8.8, 11.2, 2.98], [11.2, 13.3, 3.35]]) W.box((a + b) / 2, 1.9, b - a, z - 1.9, .015, { mat: 'concrete', color: '#a3988a' }); const S = k.on('a', 0); S.box(17.74, 1.9, 35.48, 2.1, .015, { mat: 'concrete', color: '#a3988a' });
    for (const [x, y] of [[-14.5, -9.5], [-11, -9]]) k.hvac(x, y, 15, 1.8, 1.4, 1); k.hvac(8.4, -4.5, 15, 1.6, 3.2, 2.1); k.box(-13.6, -19, 15, 1.4, .9, 1, B2); k.box(-13.3, -17, 15, 1, 1, .6, B2); k.vent(-6.4, 5.6, 20.2, .8); k.vent(13, 5.6, 20.2, .8);
    // boulder with the plaque
    k.lathe(1.2, 43, k.ground(1.2, 43) - .3, [[1.1, 0], [1.15, .5], [.95, 1], [.45, 1.5], [0, 1.6]], { mat: 'stone', color: '#6b675f', seg: 9 });
  }
};
