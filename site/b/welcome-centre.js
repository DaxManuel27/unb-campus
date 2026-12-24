// Welcome Centre, St. Thomas University. Design: ref/H/welcome-centre/sheet.md
const R = { w: 1.2, h: 1.25, type: 'sash', panes: [3, 1], depth: .1, surround: { w: .08, out: .03 }, sill: { h: .1, out: .06, color: 'trim' } }, rows = (at, z = [1.2, 4.5]) => z.map(z => ({ win: 'R', z, at })), rect = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];
const T = { mat: 'ashlar', color: 'trim' }, fas = { h: .4, out: .26 };
export default {
  idx: 134, name: 'Welcome Centre',
  colors: { wall: '#7c4637', trim: '#e6e3d8', frame: '#ebe9e0', roof: '#434853', iron: '#1c1c1e' },
  win: { R },
  masses: [
    { id: 'bar', poly: rect(-7.65, -11.5, 6.95, .68), top: 6.85, wall: { mat: 'brick' }, cornice: { ...fas, faces: [0, 1, 2, 3] }, roof: { type: 'gable', axis: 'x', h: 2.55, over: .28 }, faces: {
      0: { rows: rows([1.8, 5.3, 8.8, 12.6]) }, 1: { rows: rows([1.15], [4.5]).concat(rows([10.75])), items: [{ win: { w: 1.15, h: 2.3, type: 'door', glass: .8, color: '#3a3f42', depth: .3 }, u: 1.15, z: .1 }] }, 2: { hide: true }, 3: { rows: rows([1.4, 10.8]) } } },
    { id: 'leg', poly: rect(-7.7, -11.2, 5.95, 12.5), top: 6.8, wall: { mat: 'brick' }, cornice: { ...fas, faces: [1, 2, 3] }, roof: { type: 'hip', h: 2.42, over: .28, hips: { mat: 'shingle', color: 'roof', w: .2 } }, faces: { 0: { hide: true }, 1: { rows: rows([13.3, 16.1, 20.6]) }, 2: { rows: rows([1.8, 5.2, 8.6, 11.9]) }, 3: { rows: rows([1.8, 5.2, 8.6, 13.22, 22.62]) } } },
    { id: 'front', poly: rect(5, -9.2, 10.44, -2.07), top: 6.65, wall: { mat: 'brick' }, cornice: { ...fas, h: .5, faces: [0, 1, 2] }, roof: { type: 'gable', axis: 'x', h: 1.55, over: .28 }, faces: { 3: { hide: true }, 0: {}, 2: {}, 1: { items: [
      { win: { w: 3.1, h: 1.55, type: 'fixed', shape: 'arch', panes: [5, 2], bar: .07, depth: .3, sill: false }, u: 3.57, z: 2.95 }, { win: { w: 3.1, h: 2.75, type: 'curtain', panes: [6, 4], depth: .3, tint: '#39424a', frame: 'frame' }, u: 3.57, z: .1 }] } } },
    { id: 'west', poly: rect(-8.6, -9, -7, -1.8), top: 6.6, wall: { mat: 'brick' }, cornice: { ...fas, faces: [0, 2, 3] }, roof: { type: 'gable', axis: 'x', h: 1.9, over: .28 }, faces: { 1: { hide: true }, 0: {}, 2: {}, 3: { rows: rows([1.9, 5.3]) } } }
  ],
  extra(k) {
    const rake = (f, z0, z1, out, w = .4) => { const L = f.len; for (const a of [-.26, L + .26]) k.beam(f.p(a, z0 - .1, out), f.p(L / 2, z1, out), w, .3, T); }, tym = (f, z0, z1, o) => { const L = f.len; k.mesh([f.p(.1, z0, o), f.p(L - .1, z0, o), f.p(L / 2, z1, o)], { mat: 'paint', color: 'trim' }); };
    const B = k.on('bar', 1), F = k.on('front', 1), W = k.on('west', 3), P = k.on('bar', 3); tym(B, 6.85, 9.35, .04); tym(F, 6.65, 8.15, .04); rake(B, 6.85, 9.32, .16); rake(F, 6.65, 8.12, .16); rake(W, 6.6, 8.45, .14); rake(P, 6.85, 9.32, .14);
    // clock
    const u = 3.57, disc = (r, d, c) => { const p = []; for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI, b = (i + 1) / 24 * 2 * Math.PI, C = (t, q) => F.p(u + Math.cos(t) * r, 7.22 + Math.sin(t) * r, q); p.push(F.p(u, 7.22, d), C(a, d), C(b, d)); k.q4(C(a, 0), C(b, 0), C(b, d), C(a, d), k.opt({ mat: 'paint', color: c })); } k.mesh(p, { mat: 'paint', color: c }); };
    disc(.52, .1, '#33363a'); disc(.45, .13, '#f1efe8'); k.beam(F.p(u, 7.22, .15), F.p(u + .1, 7.55, .15), .03, .04, { mat: 'paint', color: '#1b1b1b', fine: true }); k.beam(F.p(u, 7.22, .15), F.p(u + .2, 7.08, .15), .03, .05, { mat: 'paint', color: '#1b1b1b', fine: true });
    for (let i = 0; i < 12; i++) { const a = i / 6 * Math.PI; F.box(u + Math.cos(a) * .38, 7.22 + Math.sin(a) * .38 - .03, .05, .06, .145, { mat: 'paint', color: '#222', fine: true }); }
    // white arched surround on broad pilasters
    const sp = 2.95, arc = (r0, r1, d) => { const O = k.opt(T), N = 24, A = (t, r, q) => F.p(u - Math.cos(t) * r, sp + Math.sin(t) * r, q); for (let i = 0; i < N; i++) { const b = i / N * Math.PI, a = (i + 1) / N * Math.PI; k.q4(A(b, r0, d), A(a, r0, d), A(a, r1, d), A(b, r1, d), O); k.q4(A(a, r1, 0), A(b, r1, 0), A(b, r1, d), A(a, r1, d), O); k.q4(A(b, r0, -.3), A(a, r0, -.3), A(a, r0, d), A(b, r0, d), O); } };
    arc(1.55, 2.5, .14); arc(2.38, 2.6, .24); for (const s of [-1, 1]) { F.box(u + s * 2.03, .1, .96, sp - .1, .14, T); F.box(u + s * 2.03, .1, 1.04, .3, .2, T); F.box(u + s * 2.03, sp - .28, 1.1, .3, .26, T); } F.box(u, 5.2, .36, .55, .32, T); F.slab(u, sp - .12, 3.1, .22, -.3, -.1, T);
    F.window({ w: 1.75, h: 2.15, type: 'door', leaves: 2, glass: .95, color: '#3a3f42', depth: .2 }, u, .1);
    F.slab(u, -.1, 3.4, .5, 1.3, 2.3, { mat: 'brick', color: 'wall' }); F.slab(u, .4, 3, .28, 1.45, 2.15, { mat: 'wood', color: '#5c6b3a' }); F.box(6.35, 1.75, .8, .3, .04, { mat: 'panel', color: '#cfd2d3' });
    B.text('53', 1.15, 2.95, .32, { color: '#e4e0d4' });
    // ridge skylight
    const G = { mat: 'metal', color: '#e6e6e0' }; k.box(4.4, -5.4, 8.6, 4.6, 2.5, .75, G); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const x = 2.55 + i * .925, y0 = -5.4 + s * 1.3, a = [x - .4, y0, 9.38], b = [x + .4, y0, 9.38], c = [x + .4, -5.4, 9.88], d = [x - .4, -5.4, 9.88], O = { mat: 'panel', color: '#93a6ab' }; s < 0 ? k.quad(a, b, c, d, O) : k.quad(b, a, d, c, O); k.beam([x + .46, y0, 9.4], [x + .46, -5.4, 9.92], .09, .06, G); }
    k.beam([2, -5.4, 9.92], [6.7, -5.4, 9.92], .14, .08, G); for (const x of [2.1, 6.7]) k.mesh(x < 3 ? [[x, -4.1, 9.35], [x, -6.7, 9.35], [x, -5.4, 9.88]] : [[x, -6.7, 9.35], [x, -4.1, 9.35], [x, -5.4, 9.88]], G);
  }
};
