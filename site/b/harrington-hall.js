// Harrington Hall, St. Thomas University residence, mirror twin of Vanier Hall. Design: ref/H/harrington-hall/sheet.md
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
  idx: 61, name: 'Harrington Hall',
  colors: { wall: '#6b3a2f', trim: '#dcd5bd', frame: '#e6e1cf', roof: '#3b3a44', edge: '#b9c1ad', stone: '#8d877c', copper: '#93aa9f', iron: '#1c1c1e' },
  win: { R, L: { ...R, type: 'louver', frame: '#e4dfcd' }, N: { ...R, w: .7, panes: [2, 2] }, B: { ...R, h: 1.45 }, D: { w: 1.08, h: 2.2, type: 'door', glass: .38, color: '#e6e2d6', depth: .08, sill: false }, DP: { w: 1.08, h: 2.15, type: 'door', color: '#e6e2d6', depth: .08 }, blind: { w: 1, h: 1.55, type: 'blind', depth: .06, sill: false } },
  masses: [
    { id: 'b', poly: 'footprint', top: 9.05, wall: { mat: 'brick', color: 'wall' }, base: { h: -1.6, out: .03, mat: 'concrete', color: '#a19c92' }, cornice: { h: .42, out: .26, ...{ color: 'trim' } }, roof: { type: 'none' }, faces: {
      0: { rows: [{ win: 'R', z: 3.95, at: [4.5] }, { win: 'R', z: 7, at: [4.5] }], items: [{ win: 'D', u: 4.5, z: -.2 }] },
      1: { rows: [...rows([1.5]), { win: 'B', z: -1.75, at: [1.5] }] }, 2: {},
      3: { rows: [{ win: 'R', z: .9, at: bays(7, 1.6, 3.25) }, { win: 'R', z: 3.95, at: bays(7, 1.6, 3.25) }, { win: 'R', z: 7, at: bays(7, 1.6, 3.25).filter((_, i) => i !== 3) }, { win: 'B', z: -1.75, at: bays(7, 1.6, 3.25).filter((_, i) => i !== 3) }], items: [{ win: 'L', u: 11.35, z: 7 }, { win: 'D', u: 11.35, z: -2.05, h: 2.15 }] },
      4: { rows: [...rows(bays(17, 1.7, 3.3).filter((_, i) => i !== 8)), { win: 'B', z: -1.75, at: bays(5, 1.7, 3.3) }, { win: 'R', z: 2.6, at: [28.1] }, { win: 'R', z: 5.6, at: [28.1] }], items: [{ win: 'DP', u: 28.1, z: -.45 }] },
      5: { rows: rows(bays(7, 1.5, 3.2)) }, 6: {}, 7: { rows: rows([1.4]) },
      8: { rows: [{ win: 'R', z: 3.95, at: [4.3] }, { win: 'R', z: 7, at: [4.3] }], items: [{ win: 'D', u: 4.3, z: .05 }] },
      9: { rows: [...rows([5.1, 8.2, 11.2]), { win: 'R', z: 2.4, at: [2] }, { win: 'R', z: 5.5, at: [2] }, ...n3.map(z => ({ win: 'N', z, at: [12.8] }))] },
      10: { rows: [{ win: 'R', z: .9, at: bays(10, 1.7, 3.3).filter((_, i) => i !== 5) }, { win: 'R', z: 3.95, at: bays(10, 1.7, 3.3) }, { win: 'R', z: 7, at: bays(10, 1.7, 3.3) }], items: [{ win: 'D', u: 17.2, z: 0 }] },
      11: { rows: [...rows([2.5, 5.5, 8.6]), { win: 'R', z: 2.4, at: [11.7] }, { win: 'R', z: 5.5, at: [11.7] }, ...n3.map(z => ({ win: 'N', z, at: [.65] }))] } } },
    { id: 'bar', poly: [[-9.78, -17.3], [2.13, -17.3], [2.13, 17], [-9.78, 17]], z0: 9, top: 9.05, faces: { 1: { hide: true }, 3: { hide: true } }, roof: { type: 'gable', axis: 'y', h: 2.3, over: .38, fascia: 'edge' } },
    hipR('nw', -9.78, 16.5, 12.94, 28.05, 9.05), hipR('nw2', 5, 16.5, 15.9, 25.45, 9.01), hipR('sw', -9.78, -28.32, 12.66, -16.77, 9.05), hipR('sw2', 5, -25.35, 15.53, -16.77, 9.01)
  ],
  extra(k) {
    const F = i => k.on('b', i); for (const [i, u] of [[0, 4.5], [3, 11.35], [8, 4.3], [10, 16.8], [4, 28.1]]) brow(k, F(i), u);
    hood(k, F(0), 4.5, -.2); hood(k, F(3), 11.35, -2.05, true); hood(k, F(8), 4.3, .05); hood(k, F(4), 28.1, -.45, true);
    F(0).steps({ u: 4.5, w: 2.2, z: -.2, landing: 1.4, rails: true });
    F(3).text('HARRINGTON HALL', 2.6, 2.85, .3, { color: '#cfcfcb', font: '600 100px Georgia,serif' });
    // copper valleys where the wings step
    for (const [a, b] of [[[13.3, 25.8], [8.6, 21.3]], [[13, -25.7], [8.4, -21.2]]]) k.beam([...a, 9.05], [...b, 11.06], .3, .06, { mat: 'copper', color: 'copper' });
    // round porch
    const P = F(10), u = 17.2, r = 2.1, A = (t, q, z) => P.p(u - Math.cos(t) * q, z, Math.sin(t) * q), arc = (r0, z0, r1, z1, o) => { const O = k.opt(o), N = 24; for (let i = 0; i < N; i++) { const a = i / N * Math.PI, b = (i + 1) / N * Math.PI; k.q4(A(a, r0, z0), A(b, r0, z0), A(b, r1, z1), A(a, r1, z1), O); } };
    arc(r + .3, -.4, r + .3, .02, { mat: 'concrete' }); arc(r + .3, .02, 0, .02, { mat: 'concrete' });
    for (const t of [.12, .36, .64, .88].map(v => v * Math.PI)) { const p = A(t, r - .24, 0); k.lathe(p[0], p[1], .02, [[.27, 0], [.27, .1], [.21, .16], [.21, 1], [.18, 2.45], [.19, 2.5], [.26, 2.6], [.26, 2.7]], { ...T, seg: 16 }); }
    arc(0, 2.7, r, 2.7, T); arc(r, 2.7, r, 3.22, T); arc(r, 3.22, r + .16, 3.3, T); arc(r + .16, 3.3, r + .18, 3.46, T); arc(r + .18, 3.46, r + .1, 3.5, { mat: 'copper', color: '#4b5452' }); arc(r + .1, 3.5, r + .02, 3.66, { mat: 'copper', color: '#4b5452' }); arc(r + .02, 3.66, 0, 3.95, { mat: 'copper', color: '#59645f' });
    { const s = 'HARRINGTON HALL'; [...s].forEach((c, i) => { const a = Math.PI / 2 + (i - (s.length - 1) / 2) * .118, d = [Math.cos(a), Math.sin(a)], p = A(a, r + .03, 2.86), x = [P.t[0] * d[1] + P.o[0] * d[0], P.t[1] * d[1] + P.o[1] * d[0]]; if (c !== ' ') k.texts.push({ s: c, h: .22, color: k.color('#3a3733'), font: '600 100px Georgia,serif', a: p, t: x, o: [x[1], -x[0]], align: 'center' }); }); }
    for (const s of [-1, 1]) P.box(u + s * .68, .02, .28, 2.35, .1, T); P.box(u, 2.25, 1.65, .28, .1, T);
    k.chimney(-2.55, 4.35, 10.5, 1.5, 1.5, 1.95, { color: 'wall', cap: '#8f887c' }); for (const y of [17.4, -17.2]) k.vent(-3.8, y, 10.2, 1);
    for (const [x, y, z] of [[-1.9, -20, 11], [1.2, -23.6, 11], [0, 23.5, 11], [-6, 24, 10.8]]) k.cyl(x, y, z - .3, .07, 1, { mat: 'metal', color: '#33363a', seg: 6 });
  }
};
