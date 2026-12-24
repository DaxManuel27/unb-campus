// J.B. O'Keefe Fitness Centre, St. Thomas University. Design: ref/H/j-b-o-keefe-fitness-centre/sheet.md
const rect = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]], T = { mat: 'paint', color: 'trim' }, W = { mat: 'brick', color: 'wall' }, M = { mat: 'seam', color: 'roof' }, RF = { mat: 'seam', color: 'roof', fascia: 'roof' };
const C = { type: 'curtain', bar: .07, depth: .16, tint: '#48575a', sill: false };
export default {
  idx: 62, name: "J.B. O'Keefe Fitness Centre",
  colors: { wall: '#74412f', trim: '#cfc9b0', frame: '#e9e8e2', roof: '#93ab9b', conc: '#b9b8ae', steel: '#8d9094', iron: '#1c1c1e' },
  win: { big: { ...C, w: 3.1, h: 3.5, panes: [5, 5] }, lean: { ...C, w: 2.1, h: 1.45, panes: [5, 3] }, leanS: { ...C, w: 1.7, h: 1.45, panes: [4, 3] }, side: { ...C, w: 2.5, h: 2.3, panes: [4, 4] }, nar: { ...C, w: .9, h: 1.9, panes: [1, 3] },
    door: { w: 1.05, h: 2.15, type: 'door', color: '#dfe0d8', flush: true }, green: { w: 1.1, h: 2.2, type: 'door', color: '#9fb8a8', flush: true }, ent: { w: 2.9, h: 2.75, type: 'door', leaves: 2, side: .55, glass: .97, color: '#cfd0cc', depth: .7 }, blk: { ...C, w: 1.4, h: 2.6, panes: [7, 13], frame: '#8d9a95', tint: '#7f908c', depth: .06 } },
  masses: [
    { id: 'w', poly: rect(-17.3, -14.2, -.85, 8.15), top: 6.2, wall: W, roof: { type: 'shed', dir: '+x', h: 5.35, over: .15, ...RF }, faces: { 0: {}, 1: { wall: M }, 2: { wall: M }, 3: { items: [{ win: 'green', u: 7.5, z: .6 }] } } },
    { id: 'wl', poly: rect(-17.3, 8, -2.5, 9.05), top: 3.9, wall: W, roof: { type: 'shed', dir: '+x', h: 4.85, over: .1, ...RF }, faces: { 0: { hide: true }, 1: { hide: true } } },
    { id: 'e', poly: [[1.6, -13.32], [17.55, -13.3], [17.55, 9.3], [1.6, 9.3]], top: 3.95, wall: W, roof: { type: 'shed', dir: '-x', h: 5.25, over: .15, ...RF }, faces: { 3: { hide: true }, 0: {}, 2: { items: [{ win: 'nar', u: .75, z: .5 }, { win: 'blk', u: 2.35, z: 0 }] }, 1: { rows: [{ win: 'side', z: .6, at: [12.2, 17.6] }, { win: 'nar', z: .6, at: [21.2] }], items: [{ win: { win: 'side', h: 1.5, panes: [4, 3] }, u: 5, z: 1.7 }, { win: 'door', u: 14.7, z: .1 }] } } },
    { id: 'box', poly: rect(-.9, -14.17, 5.25, -6.45), z0: 1, top: 10.35, wall: W, roof: { type: 'shed', dir: '-x', h: 1.85, over: .12, ...RF }, faces: { 0: {}, 1: { wall: M, rows: [{ win: { w: .75, h: .75, type: 'louver', frame: '#7e857f', depth: .05, sill: false }, z: 9.1, at: [2.6, 5] }] }, 2: { wall: M }, 3: { wall: M } } },
    { id: 'pav', poly: rect(-8.3, 8.2, 8.4, 14.8), top: 6.15, wall: W, cornice: { h: .4, out: .4, color: 'trim', mat: 'paint', faces: [1, 2, 3] }, roof: { type: 'gable', axis: 'y', h: 2.55, over: .42, ...RF }, faces: { 0: { hide: true }, 1: {}, 3: {}, 2: { rows: [{ win: 'big', z: .5, at: [3.95, 12.75] }], items: [{ win: 'ent', u: 8.35, z: -.15 }, { win: { w: 2, h: 1.02, type: 'fixed', shape: 'arch', panes: [5, 1], bar: .05, depth: .1, sill: false }, u: 8.35, z: 3.35 }] } } },
    { id: 'lw', poly: rect(-14.06, 9, -8.2, 14.78), top: 3.2, wall: W, roof: { type: 'none' }, faces: { 0: { hide: true }, 1: { hide: true }, 3: {}, 2: { rows: [{ win: 'leanS', z: .98, at: [1.6, 4.1] }] } } },
    { id: 'le', poly: rect(8.3, 9, 14.13, 14.78), top: 3.2, wall: W, roof: { type: 'none' }, faces: { 0: { hide: true }, 3: { hide: true }, 1: { items: [{ win: 'leanS', u: 3.2, z: .98 }] }, 2: { rows: [{ win: 'lean', z: .98, at: [1.7, 4.3] }] } } }
  ],
  extra(k) {
    const F = k.on('pav', 2), L = F.len, m = L / 2;
    // cream frieze and pediment
    F.slab(m, 4.6, L + .1, 1.3, 0, .05, T); for (const f of [1, 3]) k.on('pav', f).slab(3.3, 4.6, 6.6, 1.3, 0, .05, T); F.slab(m, 4.5, L + .2, .12, 0, .1, T);
    k.mesh([F.p(.1, 6.15, .05), F.p(L - .1, 6.15, .05), F.p(m, 8.62, .05)], T); for (const a of [-.4, L + .4]) k.beam(F.p(a, 6.05, .22), F.p(m, 8.65, .22), .44, .34, T);
    const disc = (r, d, c) => { const p = [], n = 24; for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, A = (t, q) => F.p(m + Math.cos(t) * r, 7.25 + Math.sin(t) * r, q); p.push(F.p(m, 7.25, d), A(a, d), A(b, d)); k.q4(A(a, 0), A(b, 0), A(b, d), A(a, d), k.opt({ mat: 'paint', color: c })); } k.mesh(p, { mat: 'paint', color: c }); }; disc(.55, .14, '#e6e4da');
    F.text("J.B. O'KEEFE FITNESS CENTRE", m, 5.12, .4, { color: '#8e9190', out: .08, font: '600 100px Georgia,serif' });
    F.text('65', 1.5, 3.85, .4, { color: '#c9c4b5', out: .03 });
    // entrance: cream panel round the fanlight, flat steel canopy
    for (const s of [-1, 1]) F.box(m + s * 1.32, 3.1, .5, 1.5, .06, T); F.box(m, 4.42, 2.3, .2, .06, T); F.box(m, 3.05, 2.3, .28, .06, T);
    F.slab(m, 2.72, 4.2, .3, 0, 1.4, { mat: 'metal', color: 'steel' }); F.slab(m, 2.66, 4.1, .08, .05, 1.35, { mat: 'panel', color: '#e2e2de' }); for (const s of [-1, 1]) k.beam(F.p(m + s * 1.8, 3, 1.3), F.p(m + s * 1.8, 4.1, .05), .05, .05, { mat: 'metal', color: 'steel' });
    for (const u of [1.7, 6.1, 10.6, 15.1]) k.sphere(...F.p(u, 3.3, .02), .26, { mat: 'paint', color: '#ecebe4', squash: .55, seg: 14 });
    // metal cladding band on the west wall, deep fascias
    const Wf = k.on('w', 3); Wf.slab(Wf.len / 2, 3.9, Wf.len, 2.35, 0, .12, M); const e = k.on('e', 1); e.slab(e.len / 2, 3.35, e.len + .2, .6, 0, .2, M);
    for (const [id, f] of [['lw', 2], ['lw', 3], ['le', 2], ['le', 1]]) { const q = k.on(id, f); q.slab(q.len / 2, 2.72, q.len + .1, .46, 0, .22, M); }
    { const R = { mat: 'seam', color: 'roof' }, h = d => 3.2 + d * .3; for (const q of [-1, 1]) { const a = [q * 14.3 + .03, 15, h(0)], b = [q * 14.3 + .03, 9, h(0)], c = [q * 8.3 + .05, 9, h(6)], d = [q * 8.3 + .05, 15, h(0)]; k.mesh(q < 0 ? [a, b, c, d, a, c] : [b, a, c, a, d, c], R); k.beam(a, c, .12, .08, { mat: 'metal', color: '#7f978a' }); for (let i = 1; i < 13; i++) { const t = i / 13, X = a[0] + (c[0] - a[0]) * t, Y = 15 - 6 * t; k.beam([a[0], Y, h(0) + .02], [X, Y, h(6 * t) + .02], .05, .07, { mat: 'metal', color: '#7f978a', fine: true }); k.beam([X, 15, h(0) + .02], [X, Y, h(6 * t) + .02], .05, .07, { mat: 'metal', color: '#7f978a', fine: true }); } } }
    // pale panels under the windows
    { const pn = (id, f, u, w, z0, z1, c = 'conc') => k.on(id, f).slab(u, z0, w, z1 - z0, 0, .02, { mat: 'concrete', color: c }); for (const u of [1.6, 4.1]) pn('lw', 2, u, 1.7, -.4, .97); for (const u of [1.7, 4.3]) pn('le', 2, u, 2.1, -.4, .97); pn('le', 1, 3.2, 1.7, -.4, .97); for (const u of [3.95, 12.75]) pn('pav', 2, u, 3.1, -.4, .49); for (const u of [12.2, 17.6]) pn('e', 1, u, 2.5, -.4, .59, '#dcdbd3'); pn('e', 1, 21.2, .9, -.4, .59, '#dcdbd3'); }
    Wf.box(9.6, 1.4, .7, 1, .25, { mat: 'panel', color: '#c8cbc9' });
    // standing seams
    const s = (a, b) => k.beam(a, b, .05, .07, { mat: 'metal', color: '#7f978a', fine: true }), sl = 5.35 / 16.45, se = 5.25 / 15.95;
    for (let y = -14.1; y < 8.2; y += .45) s([-17.45, y, 6.38 - .15 * sl], [-.9, y, 11.73]); for (let y = -13.2; y < 9.3; y += .45) s([17.7, y, 4.13 - .15 * se], [y < -6.4 ? 5.3 : 1.7, y, y < -6.4 ? 4.13 + 12.25 * se : 9.35]);
    for (let y = -14; y < -6.4; y += .45) s([-.85, y, 12.38], [5.3, y, 10.53]); for (let y = 9.6; y < 15.2; y += .45) for (const q of [-1, 1]) s([.05 + q * 8.7, y, 6.23], [.05, y, 8.89]);
    k.on('box', 1).slab(.43, 0, .88, 7.9, 0, .04, W);   // brick return below the metal box, where the east hall steps back
    // brick towers with cream caps
    for (const [x0, y0, x1, y1, z0, z1] of [[-1.75, -14.25, 1.55, -11.75, 1, 13.4], [-2.6, 6.75, 2.35, 9.5, 5, 11.75]]) { k.box((x0 + x1) / 2, (y0 + y1) / 2, z0, x1 - x0, y1 - y0, z1 - z0, W); k.box((x0 + x1) / 2, (y0 + y1) / 2, z1, x1 - x0 + .3, y1 - y0 + .3, .22, T); }
    // glazed ridge monitor and the small glass box north of the tower
    const G = { depth: 0, sill: false, frame: 'frame', type: 'curtain', bar: .06, tint: '#7b8e90' }, g = (poly, face, w, h, panes, z) => { const f = k.face({ poly, faces: [] }, face); k.opening(f, { ...G, w, h, panes }, f.len / 2, z, true); };
    const P1 = rect(-.85, -6.4, 1.6, 6.75); k.prism(P1, 9, 9.35, { mat: 'paint', color: 'frame' }); g(P1, 1, 13.1, 1.15, [9, 2], 9.3);
    { const O = { mat: 'panel', color: '#a9b8b8' }; k.quad([-.85, -6.4, 11.25], [1.65, -6.4, 10.5], [1.65, 6.75, 10.5], [-.85, 6.75, 11.25], O); for (let i = 0; i <= 9; i++) { const y = -6.35 + i * 1.45; k.beam([-.85, y, 11.3], [1.7, y, 10.54], .12, .12, { mat: 'paint', color: 'frame' }); } for (const [x, z] of [[1.66, 10.5], [.4, 10.9], [-.8, 11.25]]) k.beam([x, -6.4, z], [x, 6.75, z], .1, .12, { mat: 'paint', color: 'frame' }); }
    const P2 = rect(-1.7, 9.4, 1.6, 11.6); k.prism(P2, 7.8, 8.6, { mat: 'paint', color: 'frame' }); g(P2, 1, 2.2, 1.6, [3, 2], 8.55); g(P2, 2, 3.3, 1.6, [4, 2], 8.55); g(P2, 3, 2.2, 1.6, [3, 2], 8.55); k.prism(rect(-1.8, 9.3, 1.7, 11.7), 10.12, 10.3, { mat: 'paint', color: 'frame' });
    k.vent(8.5, 2, 6.9, .5);
  }
};
