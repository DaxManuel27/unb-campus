// Vanier Hall, St. Thomas University residence, mirror twin of Harrington Hall. Design: ref/H/vanier-hall/sheet.md
const SL = 23;
const R = { w: 1, h: 1.55, type: 'sash', panes: [3, 2], depth: .1, surround: { w: .12, out: .03 }, sill: { h: .12, out: .08, color: 'stone' } }, n3 = [.9, 3.95, 7], bays = (n, a, s) => Array.from({ length: n }, (_, i) => +(a + i * s).toFixed(2)), rows = at => n3.map(z => ({ win: 'R', z, at }));
const hipR = (id, x0, y0, x1, y1, top) => ({ id, poly: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], top, noWalls: true, roof: { type: 'hip', slope: SL, over: .38, fascia: 'edge', hips: { mat: 'shingle', color: 'roof', w: .2 } } });
// copper eyebrow: a dark triangle with a roof tapering back into the slope
const brow = (k, f, u) => { const T = Math.tan(SL * Math.PI / 180), P = (a, z, d) => f.p(a, z, -d), l = P(u - 1.35, 9.2, -.02), r = P(u + 1.35, 9.2, -.02), a = P(u, 10.12, -.02), b = P(u, 10.2, 2.35), l2 = P(u - 1.55, 9.16, -.15), r2 = P(u + 1.55, 9.16, -.15), a2 = P(u, 10.2, -.15); k.mesh([l, r, a], { mat: 'louver', color: '#4a4c4c' }); k.mesh([l2, a2, b, a2, r2, b], { mat: 'copper', color: 'copper' }); for (const e of [l2, r2]) k.beam(e, a2, .1, .1, { mat: 'copper', color: 'copper' }); f.box(u, 9.05, 3.1, .08, .4, { mat: 'copper', color: 'copper', in: .3 }); };
// solid with a segmental outline standing on a wall
const seg = (k, f, u, z, w, h, d, o, hole) => { const O = k.opt(o), N = 12, q = Array.from({ length: N + 1 }, (_, i) => { const t = i / N * 2 - 1, r = (w * w / 4 + h * h) / (2 * h); return [u + t * w / 2, z + Math.sqrt(r * r - t * t * w * w / 4) - r + h]; }); for (let i = 0; i < N; i++) { const [a, za] = q[i], [b, zb] = q[i + 1]; k.q4(f.p(a, z, d), f.p(b, z, d), f.p(b, zb, d), f.p(a, za, d), O); k.q4(f.p(a, za, d), f.p(b, zb, d), f.p(b, zb, 0), f.p(a, za, 0), O); if (hole) k.q4(f.p(b, z, d), f.p(a, z, d), f.p(a, z, 0), f.p(b, z, 0), O); } return q; };
const T = { mat: 'ashlar', color: 'trim' };
// panelled door in a pilaster surround with a segmental hood
const hood = (k, f, u, z, lamps) => { for (const s of [-1, 1]) f.box(u + s * .68, z, .28, 2.25, .12, T); f.box(u, z + 2.2, 1.8, .25, .16, T); f.box(u, z + 2.45, 2.05, .12, .4, T); seg(k, f, u, z + 2.55, 1.95, .55, .3, T, true); const q = seg(k, f, u, z + 2.62, 2.15, .62, .02, T); for (let i = 0; i + 1 < q.length; i++) k.beam(f.p(q[i][0], q[i][1] - .03, .22), f.p(q[i + 1][0], q[i + 1][1] - .03, .22), .44, .1, { mat: 'copper', color: '#8f9a98' }); if (lamps) for (const s of [-1, 1]) f.box(u + s * 1.25, z + 1.75, .2, .42, .24, { mat: 'metal', color: '#1c1c1e' }); };
export default {
  idx: 65, name: 'Vanier Hall',
  colors: { wall: '#6b3a2f', trim: '#dcd5bd', frame: '#e6e1cf', roof: '#3f3d47', edge: '#b9c1ad', stone: '#8d877c', copper: '#93aa9f', iron: '#1c1c1e' },
  win: { R, L: { ...R, type: 'louver', frame: '#e4dfcd' }, N: { ...R, w: .7, panes: [2, 2] }, B: { ...R, h: 1.45 }, D: { w: 1.08, h: 2.2, type: 'door', glass: .38, color: '#e6e2d6', depth: .08, sill: false }, DP: { w: 1.08, h: 2.15, type: 'door', color: '#e6e2d6', depth: .08 }, blind: { w: 1, h: 1.55, type: 'blind', depth: .06, sill: false } },
  masses: [
    { id: 'b', poly: 'footprint', top: 9.05, wall: { mat: 'brick', color: 'wall' }, base: { h: -2.2, out: .03, mat: 'concrete', color: '#a19c92' }, cornice: { h: .42, out: .26, ...{ color: 'trim' } }, roof: { type: 'none' }, faces: {
      0: { rows: [{ win: 'R', z: .9, at: bays(7, 1.5, 3.15) }, { win: 'R', z: 3.95, at: bays(7, 1.5, 3.15) }, { win: 'R', z: 7, at: bays(7, 1.5, 3.15).filter((_, i) => i !== 4) }, { win: 'R', z: -2.1, at: bays(7, 1.5, 3.15) }], items: [{ win: 'L', u: 14.1, z: 7 }] },
      1: {}, 2: { rows: [...rows([1.4]), { win: 'B', z: -1.95, at: [1.4] }] },
      3: { rows: [{ win: 'R', z: 3.95, at: [4.45] }, { win: 'R', z: 7, at: [4.45] }], items: [{ win: 'D', u: 4.45, z: 0 }] },
      4: { rows: [...rows([5, 8.1, 11]), { win: 'R', z: 2.4, at: [1.9] }, { win: 'R', z: 5.5, at: [1.9] }, ...n3.map(z => ({ win: 'N', z, at: [12.4] }))] },
      5: { rows: [{ win: 'R', z: .9, at: bays(10, 1.7, 3.3).filter((_, i) => i !== 4 && i !== 5) }, { win: 'R', z: 3.95, at: [1.7, 5, 8.3, 11.4, 14, 16.5, 19.2, 21.9, 24.8, 28.1, 31.4] }, { win: 'R', z: 7, at: [1.7, 5, 8.3, 11.4, 14, 16.5, 19.2, 21.9, 24.8, 28.1, 31.4] }] },
      6: { rows: [...rows([2.2, 5.1, 8]), { win: 'R', z: 2.4, at: [11.1] }, { win: 'R', z: 5.5, at: [11.1] }, ...n3.map(z => ({ win: 'N', z, at: [.6] }))] },
      7: { rows: [{ win: 'R', z: 3.95, at: [4.4] }, { win: 'R', z: 7, at: [4.4] }], items: [{ win: 'D', u: 4.4, z: .1 }] }, 8: { rows: rows([1.6]) }, 9: {},
      10: { rows: rows(bays(7, 1.4, 3.09)) },
      11: { rows: [{ win: 'R', z: .9, at: bays(17, 1.7, 3.3).filter((_, i) => i !== 2 && i !== 8) }, { win: 'R', z: 3.95, at: bays(17, 1.7, 3.3).filter((_, i) => i !== 8) }, { win: 'R', z: 7, at: bays(17, 1.7, 3.3).filter((_, i) => i !== 8) }, { win: 'R', z: -2.1, at: [38, 41.3, 44.6, 47.9, 54.5] }, { win: 'B', z: -1.8, at: [34.7] }, { win: 'R', z: 3.1, at: [28.1] }, { win: 'R', z: 6.1, at: [28.1] }, { win: 'blind', z: 2.6, at: [29.9] }, { win: 'blind', z: 5.7, at: [29.9] }], items: [{ win: 'DP', u: 8.3, z: .05 }, { win: 'D', u: 28.1, z: -.35 }, { win: 'D', u: 51.2, z: -2.7 }] } } },
    { id: 'bar', poly: [[-2.23, -17.4], [9.46, -17.4], [9.46, 16.9], [-2.23, 16.9]], z0: 9, top: 9.05, faces: { 1: { hide: true }, 3: { hide: true } }, roof: { type: 'gable', axis: 'y', h: 2.3, over: .38, fascia: 'edge' } },
    hipR('nw', -12.41, 16.4, 9.49, 27.98, 9.05), hipR('nw2', -15.27, 16.4, -4, 25.26, 9.01), hipR('sw', -11.92, -28.22, 9.44, -16.9, 9.05), hipR('sw2', -15.13, -25.7, -4, -16.9, 9.01),
    // vestibule in the court with the signed door
    { id: 'ves', poly: [[-4.15, -1.45], [-2.1, -1.45], [-2.1, 1.65], [-4.15, 1.65]], top: 2.75, wall: { mat: 'brick', color: 'wall' }, faces: { 1: { hide: true }, 3: { items: [{ win: { w: 1.08, h: 2.15, type: 'door', glass: .42, color: '#e3dcc4', depth: .1 }, u: 1.55, z: .02 }] } }, roof: { type: 'flat', parapet: 0, cap: false } }
  ],
  extra(k) {
    const F = i => k.on('b', i); for (const [i, u] of [[11, 5], [11, 29], [11, 51.2], [3, 4.45], [5, 16.5], [7, 4.4]]) brow(k, F(i), u);
    hood(k, F(3), 4.45, 0); hood(k, F(11), 28.1, -.35, true); hood(k, F(11), 51.2, -2.7, true); hood(k, F(7), 4.4, .1);
    F(3).steps({ u: 4.45, w: 2.4, z: 0, landing: 1.5, rails: true }); F(11).box(24.6, -1, 2.4, 1.75, 1.2, { mat: 'brick', color: 'wall' });
    F(11).box(10, -1, .1, 9.7, .07, { mat: 'metal', color: '#6a4a40' });
    for (const [a, b] of [[[-12.8, 25.6], [-8.1, 21]], [[-12.3, -26.05], [-7.8, -21.4]]]) k.beam([...a, 9.1], [...b, 11.06], .3, .06, { mat: 'copper', color: 'copper' });
    const v = k.on('ves', 3), u = 1.55; for (const s of [-1, 1]) v.box(u + s * .66, .02, .24, 2.35, .08, T); v.box(u, 2.17, 1.56, .22, .08, T); v.box(u, 2.62, 3.5, .16, .2, T); seg(k, v, u, 2.75, 3.3, .68, .04, T); { const c = seg(k, v, u, 2.76, 3.42, .74, -.04, T); for (let i = 0; i + 1 < c.length; i++) { k.beam(v.p(c[i][0], c[i][1], .1), v.p(c[i + 1][0], c[i + 1][1], .1), .3, .13, T); k.q4(v.p(c[i][0], c[i][1] + .07, .25), v.p(c[i + 1][0], c[i + 1][1] + .07, .25), v.p(c[i + 1][0], c[i + 1][1] + .07, -2.05), v.p(c[i][0], c[i][1] + .07, -2.05), k.opt({ mat: 'copper', color: '#6d7774' })); } }
    v.text('VANIER HALL', u, 2.95, .2, { out: .06, color: '#4a4338', font: '600 100px Georgia,serif' }); v.lamp(2.65, 1.95);
    for (const y of [-17.4, 17.4]) k.vent(3.7, y, 10.2, .7); for (const [x, y] of [[3.9, 8], [3.9, -5], [1, -23.4], [-3, 23.2]]) k.cyl(x, y, 10.6, .07, 1.1, { mat: 'metal', color: '#33363a', seg: 6 });
  }
};
