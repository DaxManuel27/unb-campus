// Residence Administration, 1965. Sheet: ref/E/residence-administration/sheet.md
const T = { mat: 'paint', color: 'trim' }, S = { mat: 'shingle', color: 'roof' }, CU = { mat: 'paint', color: 'cup' };
export default {
  idx: 411, name: 'Residence Administration', colors: { wall: '#754438', trim: '#e6e1d6', roof: '#34323a', cup: '#e9e7e0', cap: '#5d6862', base: '#a39e96' },
  win: { W: { w: 1.25, h: 1.65, panes: [4, 2], fw: .1, frame: 'trim', reveal: 'trim', depth: .1, surround: { w: .1, out: .05, mat: 'paint' }, sill: { h: .12, out: .1, mat: 'paint' } }, G: { w: 1.8, h: 2.35, type: 'door', leaves: 2, glass: .97, color: 'trim', frame: 'trim', reveal: 'trim', surround: { w: .22, out: .08, mat: 'paint' } }, D: { w: 1, h: 2.15, type: 'door', glass: .5, panes: [3, 3], color: '#e9e5da', frame: 'trim', reveal: 'trim', surround: { w: .22, out: .07, mat: 'paint' } } },
  masses: [
    { id: 'main', poly: [[-5.35, -8.95], [4.75, -8.95], [4.75, 8.95], [-5.35, 8.95]], top: 5.62, wall: { mat: 'brick', color: 'wall' }, cornice: { h: .4, out: .46, color: 'trim', mat: 'paint' }, roof: { type: 'none' }, faces: {
      0: { rows: [{ win: 'W', z: 3.55, at: [2.5, 7.5] }, { win: 'W', z: .85, at: [7.5] }] }, 1: { rows: [{ win: 'W', z: 3.55, at: [1.75, 5.35, 8.95, 12.55, 16.15] }, { win: 'W', z: .85, at: [1.75, 5.35, 12.55, 16.15] }], items: [{ win: 'G', u: 8.95, z: -.28 }] },
      2: { rows: [{ win: 'W', z: 3.55, at: [2.5, 7.5] }, { win: 'W', z: .85, at: [2.5, 7.5] }] }, 3: { rows: [{ win: 'W', z: 3.55, at: [1.9, 5.1, 12.8, 16] }] } } },
    { id: 'pav', poly: [[-7.35, -1.85], [-5.2, -1.85], [-5.2, 1.9], [-7.35, 1.9]], top: 5.72, wall: { mat: 'brick', color: 'wall' }, cornice: { h: .38, out: .25, color: 'trim', mat: 'paint', faces: [0, 2, 3] }, roof: { type: 'none' }, faces: { 1: { hide: true }, 3: { items: [{ win: 'D', u: 1.875, z: 2.68 }] } } }
  ],
  extra(k) {
    // hipped roof with a small gable at the head of each end hip
    const e = 5.635, R = 8.22, x0 = -5.86, x1 = 5.26, Y = 9.45, G = 6.05, zg = 7.12, hw = 2.42, quad = (...p) => { const n = (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[1][1] - p[0][1]) * (p[2][0] - p[0][0]); const q = n > 0 ? p : [...p].reverse(); for (let i = 1; i + 1 < q.length; i++) k.mesh([q[0], q[i], q[i + 1]], S); }, X = -.35;
    for (const [x, w] of [[x1, hw], [x0, -hw]]) { quad([x, -Y, e], [x, Y, e], [X + w, G, zg], [X + w, -G, zg]); quad([X + w, -G, zg], [X + w, G, zg], [X, G, R], [X, -G, R]); }
    for (const s of [-1, 1]) { quad([x0, s * Y, e], [x1, s * Y, e], [X + hw, s * G, zg], [X - hw, s * G, zg]); const a = [X - hw, s * G, zg], b = [X + hw, s * G, zg], c = [X, s * G, R]; k.mesh(s < 0 ? [a, b, c] : [b, a, c], { mat: 'siding', color: 'trim' }); for (const p of [a, b]) k.beam([p[0], s * (G + .08), p[2] - .02], [c[0], s * (G + .08), c[2] - .02], .2, .16, T); }
    // SW pavilion pediment
    const f = k.on('pav', 3); f.pediment(1.875, 5.74, 3.75, .82, .12, { ...T, roofColor: 'roof' }); quad([-7.64, -2.15, 5.76], [-3.4, -2.15, 5.76], [-3.4, .02, 6.68], [-7.64, .02, 6.68]); quad([-7.64, 2.2, 5.76], [-3.4, 2.2, 5.76], [-3.4, .02, 6.68], [-7.64, .02, 6.68]);
    f.slab(1.875, 1.6, 2.4, 1.06, 0, 1.2, { mat: 'concrete', color: 'base' });
    // panels under the ground-floor windows, NE hood
    const N = k.on('main', 1); for (const u of [1.75, 5.35, 12.55, 16.15]) N.slab(u, -.15, 1.5, .88, -.02, .04, T); const E = k.on('main', 2), W0 = k.on('main', 0);
    const arc = n => Array.from({ length: n + 1 }, (_, i) => { const t = i / n * 2 - 1; return [8.95 + t * 1.5, 2.78 + .62 * (1 - t * t)]; }), A = arc(12), O = 1.5;
    for (let i = 0; i < 12; i++) { const [a, za] = A[i], [b, zb] = A[i + 1]; k.quad(N.p(a, za + .1, O + .08), N.p(b, zb + .1, O + .08), N.p(b, zb + .1, 0), N.p(a, za + .1, 0), { mat: 'metal', color: '#4a4a4e' }); k.quad(N.p(a, za - .1, O + .08), N.p(b, zb - .1, O + .08), N.p(b, zb + .1, O + .08), N.p(a, za + .1, O + .08), T); k.quad(N.p(a, 2.7, O), N.p(b, 2.7, O), N.p(b, zb, O), N.p(a, za, O), T); }
    N.slab(8.95, 2.6, 3.05, .16, 0, O + .06, T); for (const s of [-1, 1]) { N.slab(8.95 + s * 1.2, 1.75, .16, .85, 0, .16, T); k.beam(N.p(8.95 + s * 1.2, 1.85, .1), N.p(8.95 + s * 1.2, 2.58, 1.2), .12, .14, T); N.lamp(8.95 + s * 1.65, 2.1); } N.slab(8.95, -.75, 2.8, .45, 0, 1.4, { mat: 'concrete', color: 'base' });
    // clock cupola
    const x = -.65, y = .3; k.box(x, y, 7.3, 2, 2, 2.45, CU); k.box(x, y, 7.3, 2.16, 2.16, .62, CU); for (const [z, w, h] of [[9.6, 2.12, .1], [9.7, 2.3, .1], [9.8, 2.42, .09]]) k.box(x, y, z, w, w, h, CU);
    k.lathe(x, y, 9.88, [[1.32, 0], [1.2, .07], [.98, .22], [.86, .45], [.76, .68], [.55, .88], [.25, 1.02], [.12, 1.1], [0, 1.1]], { mat: 'metal', color: 'cap', seg: 28 }); k.sphere(x, y, 11.08, .13, { mat: 'metal', color: 'cap', seg: 12 }); k.cone(x, y, 11.15, .05, .8, { mat: 'metal', color: '#3a3d3f', seg: 8 });
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const t = [-dy, dx], P = (r, a, o) => [x + dx * (1 + o) + t[0] * Math.sin(a) * r, y + dy * (1 + o) + t[1] * Math.sin(a) * r, 8.78 + Math.cos(a) * r], black = { mat: 'metal', color: '#1e1f21' }, M = 28;
      for (let i = 0; i < M; i++) { const a = i / M * Math.PI * 2, b = (i + 1) / M * Math.PI * 2; k.mesh([P(0, 0, .03), P(.56, b, .03), P(.56, a, .03)], { mat: 'paint', color: '#f4f2ea' }); k.quad(P(.55, a, .05), P(.55, b, .05), P(.64, b, .05), P(.64, a, .05), black); }
      for (let i = 0; i < 12; i++) k.beam(P(.42, i * Math.PI / 6, .04), P(.51, i * Math.PI / 6, .04), .045, .02, black); k.beam(P(0, 0, .05), P(.3, 5.24, .05), .05, .02, black); k.beam(P(0, 0, .05), P(.44, 1.05, .05), .035, .02, black); }
  }
};
