// Holy Cross House, St. Thomas University. Design: ref/H/holy-cross-house/sheet.md
const R = { w: 1, h: 1.55, type: 'sash', panes: [3, 2], depth: .1, surround: { w: .12, out: .03 }, sill: { h: .12, out: .08, color: 'trim' } }, rect = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]], rows = (at, z) => z.map(z => ({ win: 'R', z, at }));
const W = { mat: 'brick', color: 'wall' }, fas = { h: .45, out: .28 }, flat = { type: 'flat', parapet: .15, mat: 'membrane', color: '#aaa9a2', cap: 'trim', capH: .16, capOut: .1 };
// solid with a segmental outline standing on a wall
const seg = (k, f, u, z, w, h, d, o, hole) => { const O = k.opt(o), N = 12, q = Array.from({ length: N + 1 }, (_, i) => { const t = i / N * 2 - 1, r = (w * w / 4 + h * h) / (2 * h); return [u + t * w / 2, z + Math.sqrt(r * r - t * t * w * w / 4) - r + h]; }); for (let i = 0; i < N; i++) { const [a, za] = q[i], [b, zb] = q[i + 1]; k.q4(f.p(a, z, d), f.p(b, z, d), f.p(b, zb, d), f.p(a, za, d), O); k.q4(f.p(a, za, d), f.p(b, zb, d), f.p(b, zb, 0), f.p(a, za, 0), O); if (hole) k.q4(f.p(b, z, d), f.p(a, z, d), f.p(a, z, 0), f.p(b, z, 0), O); } return q; };
const T = { mat: 'ashlar', color: 'trim' };
// panelled door in a pilaster surround with a segmental hood
const hood = (k, f, u, z, lamps) => { for (const s of [-1, 1]) f.box(u + s * .68, z, .28, 2.25, .12, T); f.box(u, z + 2.2, 1.8, .25, .16, T); f.box(u, z + 2.45, 2.05, .12, .4, T); seg(k, f, u, z + 2.55, 1.95, .55, .3, T, true); const q = seg(k, f, u, z + 2.62, 2.15, .62, .02, T); for (let i = 0; i + 1 < q.length; i++) k.beam(f.p(q[i][0], q[i][1] - .03, .22), f.p(q[i + 1][0], q[i + 1][1] - .03, .22), .44, .1, { mat: 'copper', color: '#8f9a98' }); if (lamps) for (const s of [-1, 1]) f.box(u + s * 1.25, z + 1.75, .2, .42, .24, { mat: 'metal', color: '#1c1c1e' }); };
export default {
  idx: 52, name: 'Holy Cross House',
  colors: { wall: '#6e3c30', trim: '#ddd5ba', frame: '#e6e1cf', roof: '#3f3e47', edge: '#d5d0bb', dome: '#7f927a', door: '#d8cfb0', iron: '#1c1c1e' },
  win: { R, tall: { w: 1.35, h: 3.2, type: 'fixed', panes: [4, 7], depth: .1, surround: { w: .14, out: .03 }, sill: { color: 'trim' } }, D: { w: 1.08, h: 2.15, type: 'door', glass: .4, color: 'door', depth: .08 }, N: { w: 2.5, h: 2.9, type: 'door', leaves: 2, side: .35, transom: .6, glass: .9, color: '#e9e7df', depth: .12, surround: { w: .1 } } },
  masses: [
    { id: 'bar', poly: rect(-14.1, -12.2, 14.98, -.4), top: 8.8, wall: W, cornice: { ...fas, faces: [0, 2] }, roof: { type: 'gable', axis: 'x', h: 2.35, over: .32, fascia: 'edge' }, faces: {
      0: { rows: [...rows([1.6, 4.6, 7.6, 21.2, 24.2, 27.2], [3.7, 6.5]), { win: 'R', z: 3.7, at: [11.6, 17.9] }, { win: 'R', z: 6.5, at: [11.6, 14.55, 17.9] }], items: [{ win: 'D', u: 14.55, z: 2.85 }] },
      1: {}, 2: { rows: rows([1.6, 4.6, 7.6, 21.5, 24.5, 27.5], [.7, 3.6, 6.55]) }, 3: {} } },
    { id: 'chapel', poly: rect(-4.9, -6, 5.55, 12.6), top: 8.8, wall: W, cornice: { ...fas, faces: [1, 2, 3] }, roof: { type: 'gable', axis: 'y', h: 2.2, over: .32, fascia: 'edge' }, faces: { 0: { hide: true }, 1: { rows: [{ win: 'tall', z: 4.6, at: [7.4, 10, 12.6] }] }, 3: { rows: [{ win: 'tall', z: 4.6, at: [6, 8.6, 11.2] }] } } },
    { id: 'ves', poly: rect(-6.69, 8.1, 6.95, 15.85), top: 6.1, wall: W, roof: flat, faces: { 0: {}, 1: { rows: rows([2, 5.6], [.6, 3.3]) }, 3: { rows: rows([2.2, 5.8], [.6, 3.3]) }, 2: { rows: [...rows([1.25, 12.4, 3.95, 9.75], [.6, 3.3])], items: [{ win: 'N', u: 6.85, z: -.2 }] } } },
    { id: 'wpav', poly: rect(-23.2, -12.32, -16.22, -.35), top: 8.75, wall: W, cornice: fas, roof: { type: 'hip', h: 1.55, over: .32, fascia: 'edge', hips: { mat: 'shingle', color: 'roof', w: .2 } }, faces: { 0: { rows: rows([1.8, 5.2], [3.7, 6.5]) }, 1: { rows: rows([9.9], [6.5]) }, 2: { rows: rows([3.5], [6.6]) }, 3: { rows: [...rows([2.5, 5.6], [6.6]), ...rows([9.9], [3.6, 6.6])] } } },
    { id: 'epav', poly: rect(17, -12.15, 24.08, -.95), top: 8.75, wall: W, cornice: fas, roof: { type: 'hip', h: 1.55, over: .32, fascia: 'edge', hips: { mat: 'shingle', color: 'roof', w: .2 } }, faces: { 0: { rows: rows([1.8, 5.2], [3.7, 6.5]) }, 3: { rows: rows([1.4], [6.5]) }, 2: { rows: rows([3.5], [6.6]) }, 1: { rows: [...rows([7.2, 9.6], [6.6]), ...rows([2.3], [3.6, 6.6])] } } },
    { id: 'wneck', poly: rect(-16.3, -11.36, -14, -1.24), top: 8.75, wall: W, roof: flat, faces: { 0: { rows: rows([1.25], [6.4]), items: [{ win: 'D', u: 1.25, z: 2.4 }] }, 1: { hide: true }, 3: { hide: true }, 2: { rows: rows([1.15], [2.9, 5.7]) } } },
    { id: 'eneck', poly: rect(14.9, -11.34, 17.1, -1.35), top: 8.75, wall: W, roof: flat, faces: { 0: { rows: rows([1.1], [6.4]), items: [{ win: 'D', u: 1.1, z: 2.4 }] }, 1: { hide: true }, 3: { hide: true }, 2: { rows: rows([1.05], [2.9, 5.7]) } } },
    { id: 'ww', poly: [[-27.64, -7.68], [-16.4, -7.7], [-16.41, 14.32], [-25, 14.3], [-25.02, 11.48], [-27.66, 11.48]], top: 6.05, wall: W, roof: flat, faces: { 0: { rows: rows([2.2], [3.7]) }, 1: { rows: rows([9.4, 12.8, 16.2, 19.6], [.7, 3.7]) }, 2: { rows: rows([4.3], [4.1]), items: [{ win: 'D', u: 4.3, z: 0 }] }, 3: {}, 4: { rows: rows([1.3], [3.7]) }, 5: { rows: rows([2, 5.7, 9.5, 13.3, 17], [.9, 3.7]) } } },
    { id: 'ew', poly: [[17.4, -7.02], [28.07, -7.04], [28.14, 11.43], [25.09, 11.43], [25.09, 14.19], [17.45, 14.18]], top: 6.05, wall: W, roof: flat, faces: { 0: { rows: rows([8.7], [3.7]) }, 1: { rows: rows([2, 5.6, 9.2, 12.8, 16.4], [.7, 3.7]) }, 2: { rows: rows([1.5], [3.7]) }, 3: {}, 4: { rows: rows([3.8], [4.1]), items: [{ win: 'D', u: 3.8, z: 0 }] }, 5: { rows: rows([2, 5.4, 8.8, 12.2], [.7, 3.7]) } } }
  ],
  extra(k) {
    const S = { mat: 'shingle', color: 'roof' }, B = k.on('bar', 0);
    // gable triangles and raking cornices: brick field on the chapel, cream on the porticos
    const rake = (f, z0, z1, out) => { const L = f.len; for (const a of [-.3, L + .3]) k.beam(f.p(a, z0 - .12, out), f.p(L / 2, z1 - .02, out), .36, .28, T); };
    rake(k.on('chapel', 2), 8.8, 11, .16); rake(k.on('bar', 1), 8.8, 11.15, .14); rake(k.on('bar', 3), 8.8, 11.15, .14);
    // portico roof block on columns: x0..x1, outer edge y, wall side y
    const porch = (id, x0, x1, ya, yb, z, ent, rise, side) => { const m = k.mass({ id, poly: rect(x0, Math.min(ya, yb), x1, Math.max(ya, yb)), z0: z, top: z + ent, wall: T, cornice: { h: .38, out: .3, faces: side ? [1, 2, 3] : [0, 1, 3] }, roof: { type: 'gable', axis: 'y', h: rise, over: .28, fascia: 'edge' } }); k.flat(rect(x0, Math.min(ya, yb), x1, Math.max(ya, yb)), z + .01, k.opt({ mat: 'paint', color: 'trim' }), [], true); const f = k.on(id, side); rake(f, z + ent, z + ent + rise, .16); return f; };
    const N = porch('np', -4.26, 4.47, 19.36, 12.4, 5.4, .85, 1.5, 2), Sp = porch('sp', -4.74, 5.64, -15.52, -7, 8.35, 1, 1.65, 0);
    N.box(4.365, 6.62, .5, .5, .1, T); for (const [a, b] of [[-.4, 0], [.4, 0], [0, -.38], [0, .38]]) N.box(4.365 + a, 6.8 + b, .16, .16, .12, T);
    N.columns({ u: [.42, 2.85, 5.88, 8.31], z0: -.1, z1: 5.42, r: .26, out: -.36, order: 'square', ...T }); N.columns({ u: [.42, 8.31], z0: -.1, z1: 5.42, r: .24, out: -3.35, order: 'square', ...T });
    k.box(.1, 17.6, -.6, 9, 3.7, .5, { mat: 'concrete', color: '#aaa59a' });
    Sp.columns({ u: [.5, 3.63, 6.75, 9.88], z0: 2.7, z1: 8.36, r: .31, out: -.42, order: 'square', ...T }); Sp.columns({ u: [.42, 9.96], z0: 2.7, z1: 8.36, r: .28, out: -3.1, order: 'square', ...T });
    for (const u of [.5, 3.63, 6.75, 9.88]) { Sp.slab(u, 6, .7, .1, -.78, -.06, T); Sp.slab(u, 2.7, .82, .22, -.84, 0, { mat: 'stone', color: '#8f918e' }); }
    k.box(.45, -13.9, 2.1, 10.6, 3.4, .72, { mat: 'concrete', color: '#aaa59a' }); Sp.text('HOLY CROSS HOUSE', 5.19, 8.52, .46, { color: '#39231f', out: .06, font: '600 100px Georgia,serif' });
    hood(k, B, 14.55, 2.85); hood(k, k.on('wneck', 0), 1.25, 2.4); hood(k, k.on('eneck', 0), 1.1, 2.4); hood(k, k.on('ww', 2), 4.3, 0); hood(k, k.on('ew', 4), 3.8, 0);
    // cupola
    const x = .3, y = -6.4, oct = r => Array.from({ length: 8 }, (_, i) => { const a = (i + .5) * Math.PI / 4; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }), G = { mat: 'copper', color: 'dome' };
    k.box(x, y, 10, 2.25, 2.25, 2.35, T); k.box(x, y, 12.35, 2.45, 2.45, .14, T); k.prism(oct(1.16), 12.45, 12.8, T);
    k.mass({ id: 'lan', poly: oct(1.02), z0: 12.7, top: 14.85, wall: T, cornice: { h: .24, out: .16, ...T }, roof: { type: 'none' }, faces: { all: { rows: [{ win: { w: .5, h: 1.45, type: 'fixed', shape: 'arch', panes: [2, 4], depth: .08, sill: false, frame: 'trim' }, z: 12.98, n: 1 }] } } });
    k.lathe(x, y, 14.85, [[1.2, 0], [1.2, .08], [1.02, .14], [1, .5], [.86, .86], [.6, 1.14], [.3, 1.3], [.14, 1.36], [.12, 1.6], [.26, 1.68], [.1, 1.78], [.07, 2]], { ...G, seg: 24 }); k.box(x, y, 16.75, .1, .1, .95, G); k.box(x, y, 17.25, .55, .1, .1, G);
    k.chimney(-13.35, -6.5, 9.5, 1.35, 2.9, 3.35, { color: 'wall' }); k.chimney(14.15, -6.6, 9.5, 1.45, 2.9, 3.35, { color: 'wall' });
    // brick screen walls with piers beside the north portico
    for (const [a, b] of [[7.1, 17.2], [-6.8, -16.2]]) { const n = 4, y = 14.2; k.box((a + b) / 2, y, -1, Math.abs(b - a), .28, 2.2, W); k.box((a + b) / 2, y, 1.2, Math.abs(b - a), .36, .08, { mat: 'concrete' }); for (let i = 1; i < n; i++) { const X = a + (b - a) * i / n; k.box(X, y, -1, .55, .55, 2.6, W); k.box(X, y, 1.6, .66, .66, .1, { mat: 'concrete' }); } }
    for (const [x, y] of [[-20, 6], [-24, 2], [22, 5], [25, 9], [15.9, -6], [15.9, -9]]) k.vent(x, y, Math.abs(x) < 17 ? 8.5 : 5.85, .6);
  }
};
