// Brian Mulroney Hall, St. Thomas University. Design: ref/H/brian-mulroney-hall/sheet.md
const S = { type: 'sash', depth: .1, surround: { w: .11, out: .03 }, sill: { h: .1, out: .07, color: 'trim' } }, rect = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]], E8 = Array.from({ length: 8 }, (_, i) => 2.05 + i * 3.45);
const T = { mat: 'ashlar', color: 'trim' }, W = { mat: 'brick', color: 'wall' }, P = { mat: 'paint', color: 'trim' }, G = { type: 'gable', mat: 'seam', color: 'roof', over: .4 }, base = { h: 1.2, mat: 'concrete', color: 'conc' }, H = 5.65, EV = 13.8, RY = .3;
const side = at => ({ rows: [{ win: 'S2', z: 2.3, at }, { win: 'S2', z: 6.8, at }] });
export default {
  idx: 56, name: 'Brian Mulroney Hall',
  colors: { wall: '#6d3c32', trim: '#d9cfb4', frame: '#e6dfca', roof: '#8d97a8', conc: '#8f8c86', panel: '#66758a', dome: '#a8705a', iron: '#1c1c1e' },
  win: {
    A: { ...S, w: 1.2, h: 1.3, panes: [3, 1] }, B: { ...S, w: 1.2, h: 2, panes: [3, 2] }, C: { ...S, w: 1.3, h: 2.3, panes: [3, 2] }, S2: { ...S, w: 1.3, h: 1.9, panes: [3, 2] }, NW: { ...S, w: .42, h: 1.9, panes: [1, 2] },
    Q: { w: .8, h: .8, type: 'fixed', depth: .1, surround: { w: .12 }, sill: false }, door: { w: 3.2, h: 2.9, type: 'door', leaves: 2, glass: .97, side: .6, transom: .5, color: '#d8d5cb', depth: .3 },
    glz: { h: 2.3, w: 6.6, type: 'curtain', panes: [6, 3], depth: .3, tint: '#46565c', frame: '#8c9094' }
  },
  masses: [
    { id: 'c', poly: rect(-12.1, -13.9, 12.1, 14.68), top: EV, wall: W, base, bands: [{ z: 12.98, h: .84, out: .05, color: 'trim' }], cornice: { h: .4, out: .38, color: 'trim' }, roof: { type: 'flat', parapet: 0, cap: false, mat: 'membrane', color: '#8b8d90' }, faces: {
      1: { rows: [{ win: 'A', z: 11.2, at: E8 }, { win: 'B', z: 6.4, at: E8 }, { win: 'C', z: 2.1, at: E8.filter((_, i) => i !== 2) }], items: [{ win: 'door', u: 8.95, z: 1.42 }] },
      3: { rows: [{ win: 'A', z: 11.2, at: E8.map(u => u + .3) }, { win: 'B', z: 6.4, at: E8.map(u => u + .3) }, { win: 'C', z: 2.3, at: E8.map(u => u + .3) }] },
      0: { items: [{ win: 'Q', u: 1, z: 12 }, { win: 'Q', u: 23.2, z: 12 }] }, 2: { items: [{ win: 'Q', u: 1, z: 12 }, { win: 'Q', u: 23.2, z: 12 }] } } },
    { id: 'rw', poly: rect(-12.1, -13.9, -3.1, 14.68), z0: EV, top: EV, wall: P, roof: { ...G, axis: 'x', h: H } }, { id: 're', poly: rect(2.85, -13.9, 12.1, 14.68), z0: EV, top: EV, wall: P, roof: { ...G, axis: 'x', h: H } },
    { id: 'rm', poly: rect(-3.2, -6.2, 2.95, 6.8), z0: EV, top: EV + H - 6.5 * H / 14.29 - .04, wall: { mat: 'louver', color: '#565b62' }, roof: { ...G, over: 0, axis: 'x', h: 6.5 * H / 14.29 } },
    { id: 'n', poly: rect(-10.2, 14.5, 10.2, 24.55), top: 10.4, wall: W, base, bands: [{ z: 9.6, h: .82, out: .05, color: 'trim' }], cornice: { h: .4, out: .38, color: 'trim' }, roof: { type: 'flat', parapet: 0, cap: false }, faces: {
      0: { hide: true }, 1: { rows: side([1.8, 5, 8.2]).rows, items: [{ win: { w: 2.6, h: 2.3, type: 'blind', fill: { mat: 'concrete', color: '#5f5c57' }, sill: false, depth: 1.6 }, u: 7.9, z: -2.4 }] }, 3: side([1.8, 5, 8.2]),
      2: { rows: [{ win: 'S2', w: 1.4, z: 2.3, at: [2.35, 18.05] }, { win: 'S2', z: 6.8, at: [2.35, 18.05] }], items: [{ win: { w: 3.8, h: 2.3, type: 'blind', fill: { mat: 'concrete', color: '#5f5c57' }, sill: false, depth: 2.4 }, u: 3.7, z: -2.4 }, { win: 'glz', u: 9.8, z: -2.4 }, { win: { win: 'glz', w: 4.3, panes: [4, 3] }, u: 16.2, z: -2.4 }] } } },
    { id: 's', poly: rect(-10.2, -24.7, 10.2, -13.7), top: 10.4, wall: W, base: { ...base, h: 1.9 }, bands: [{ z: 9.6, h: .82, out: .05, color: 'trim' }], cornice: { h: .4, out: .38, color: 'trim' }, roof: { type: 'flat', parapet: 0, cap: false }, faces: { 2: { hide: true }, 1: side([2, 5.5, 9]), 3: side([2, 5.5, 9]), 0: { rows: [{ win: 'S2', z: 2.5, at: [2.35, 6.2, 10.2, 14.2, 18.05] }, { win: 'S2', z: 6.8, at: [2.35, 6.2, 10.2, 14.2, 18.05] }] } } },
    { id: 'nr', poly: rect(-10.2, 12.9, 10.2, 24.55), z0: 10.4, top: 10.4, wall: P, roof: { ...G, axis: 'y', h: 3.95 }, faces: { 0: { hide: true } } }, { id: 'sr', poly: rect(-10.2, -24.7, 10.2, -12.1), z0: 10.4, top: 10.4, wall: P, roof: { ...G, axis: 'y', h: 3.95 }, faces: { 2: { hide: true } } },
    { id: 'pan', poly: rect(-6.35, 24.3, 5.75, 24.98), z0: 1, top: 9.62, wall: { mat: 'panel', color: 'panel' }, roof: { type: 'flat', parapet: 0, cap: false }, faces: { 0: { hide: true }, 1: {}, 3: {}, 2: { rows: [2.2, 6.75].flatMap(z => [{ win: 'S2', z, at: [1.15, 10.95, 3.2, 5.1, 7, 8.9] }, { win: 'NW', z, at: [4.15, 6.05, 7.95] }]) } } }
  ],
  extra(k) {
    const disc = (f, u, z, r, d, o) => { const O = k.opt(o), n = 28, A = (t, q) => f.p(u + Math.cos(t) * r, z + Math.sin(t) * r, q); for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI; k.tri(f.p(u, z, d), A(a, d), A(b, d), O); k.q4(A(a, 0), A(b, 0), A(b, d), A(a, d), O); } };
    // pediment: frame, thin battens, round louvre
    const ped = (f, L, z0, h, r, zl, m = L / 2) => { for (const a of [-.36, L + .36]) k.beam(f.p(a, z0 - .06, .2), f.p(m, z0 + h, .2), .42, .34, T); const at = u => z0 + h * (1 - Math.abs(u - m) / m); for (let u = 1.6; u < L; u += (L - 3.2) / 16) { const t = at(u) - .45; if (t > z0 + .3) f.box(u, z0, .09, t - z0, .035, P); } for (const s of [0, 1]) { const a = s ? L - .8 : .8; k.beam(f.p(a + (s ? -1 : 1) * .6, z0 + .35, .02), f.p(m, z0 + h - .65, .02), .06, .12, P); } disc(f, m, zl, r + .34, .07, P); disc(f, m, zl, r, .1, { mat: 'louver', color: '#8d7f78' }); };
    const E = { ...k.on('re', 1) }, Wf = k.on('rw', 3), L = E.len; ped(E, L, EV, H, .9, 16.6); ped(Wf, Wf.len, EV, H, .9, 16.6); ped(k.on('nr', 2), 20.4, 10.4, 3.95, .85, 12.2); ped(k.on('sr', 0), 20.4, 10.4, 3.95, .85, 12.2);
    // cream tiles between the top windows
    const F = k.on('c', 1); for (let i = 0; i < 7; i++) { F.box(3.775 + i * 3.45, 11.75, .36, .36, .03, P); k.on('c', 3).box(4.07 + i * 3.45, 11.75, .36, .36, .03, P); }
    // roof wells, plant and standing seams
    k.hvac(-.1, 9, 13.8, 3, 2.3, 2.5, { color: '#c9c0ae' }); k.hvac(-.1, -8.9, 13.8, 3.6, 1.9, 2.3, { color: '#c9c0ae' });
    const sl = H / 14.29, seam = (a, b) => k.beam(a, b, .05, .07, { mat: 'metal', color: '#768092', fine: true });
    for (let x = -12.3; x < 12.4; x += .5) for (const s of [-1, 1]) { const mid = x > -3.4 && x < 3.1; seam([x, .39 + s * (mid ? 6.45 : 14.65), EV + .2 + (mid ? H - 6.45 * sl : -.36 * sl)], [x, .39, EV + H + .2]); }
    for (const [y0, y1, s] of [[24.9, 12.9, -1], [-25, -12.1, 1]]) for (let y = y0; s * (y1 - y) > 0; y += s * .5) { const over = Math.max(0, s > 0 ? (y + 14.25) : (15.05 - y)); for (const q of [-1, 1]) { const lim = over > 0 ? 10.55 * Math.max(0, 1 - (3.45 + over * sl) / 3.95) : 10.55; if (lim > .4) seam([q * lim, y, 14.55 - lim * 3.95 / 10.2], [0, y, 14.55]); } }
    // boxed vents standing on the wing pediments
    for (const y of [22.95, -23.1]) { k.box(0, y, 12.6, 3.5, 3.1, 2.3, P); k.box(0, y, 14.7, 3.8, 3.4, .16, T); k.box(0, y, 14.86, 4, 3.6, .14, T); k.box(0, y, 15, 3.5, 3.1, .5, { mat: 'louver', color: '#a3a7ad' }); k.box(0, y, 15.5, 3.7, 3.3, .12, { mat: 'metal', color: '#a3a7ad' }); }
    // belvedere
    const x = .05, y = .4, zb = 19; k.box(x, y, zb, 3.1, 3.1, .75, P); k.box(x, y, zb + .7, 3.3, 3.3, .12, T); for (const a of [-1, 1]) for (const b of [-1, 1]) { k.box(x + a * 1.25, y + b * 1.25, zb + .8, .24, .24, 1.75, P); k.box(x + a * 1.25, y + b * .72, zb + .8, .16, .16, 1.75, P); k.box(x + a * .72, y + b * 1.25, zb + .8, .16, .16, 1.75, P); }
    k.box(x, y, zb + 2.5, 2.9, 2.9, .3, T); k.box(x, y, zb + 2.78, 3.15, 3.15, .12, T); k.lathe(x, y, zb + 2.9, [[1.42, 0], [1.42, .12], [1.34, .2], [1.3, .45], [1.15, .82], [.88, 1.16], [.5, 1.4], [.12, 1.5], [.1, 1.68], [0, 1.7]], { mat: 'copper', color: 'dome', seg: 28 });
    // curved entrance porch
    const c = 13.4, hw = 7.6, d0 = 1.5, d1 = 3.6, N = 22, dd = u => { const t = (u - c) / hw; return d0 + (d1 - d0) * (1 - t * t); }, U = Array.from({ length: N + 1 }, (_, i) => c - hw + 2 * hw * i / N);
    const band = (z0, z1, g, o, lid = true) => { const O = k.opt(o), q = (u, d, z) => F.p(c + (u - c) * (1 + g / hw), z, d); for (let i = 0; i < N; i++) { const a = U[i], b = U[i + 1], A = dd(a) + g, B = dd(b) + g; k.q4(q(a, A, z0), q(b, B, z0), q(b, B, z1), q(a, A, z1), O); if (lid) { k.q4(q(a, 0, z1), q(a, A, z1), q(b, B, z1), q(b, 0, z1), O); k.q4(q(a, A, z0), q(a, 0, z0), q(b, 0, z0), q(b, B, z0), O); } } for (const [u, s] of [[U[0], 0], [U[N], 1]]) { const v = [q(u, 0, z0), q(u, dd(u) + g, z0), q(u, dd(u) + g, z1), q(u, 0, z1)]; k.q4(...(s ? v.reverse() : v), O); } };
    band(-1.8, 1.28, .3, W); band(1.28, 1.42, .36, { mat: 'concrete', color: '#b5b0a6' }); band(4.95, 5.35, -.05, T); band(5.35, 5.5, .14, T); band(5.5, 5.56, 0, { mat: 'membrane', color: '#9d9c98' });
    for (const u of [6.3, 9.1, 12, 14.8, 17.7, 20.5]) { const p = F.p(u, 0, dd(u) - .32); k.lathe(p[0], p[1], 1.42, [[.32, 0], [.32, .12], [.25, .2], [.25, 1], [.21, 3.3], [.22, 3.36], [.3, 3.45], [.3, 3.55]], { ...T, seg: 18 }); }
    const curveRail = (z, h, a, b, off) => { const m = Math.max(2, Math.round((b - a) / .7)), pt = i => a + (b - a) * i / m; for (let i = 0; i < m; i++) { const p = pt(i), q = pt(i + 1), A = F.p(p, z, dd(p) - off), B = F.p(q, z, dd(q) - off), up = (v, e) => [v[0], v[1], v[2] + e]; k.beam(up(A, h), up(B, h), .1, .09, P); k.beam(up(A, .1), up(B, .1), .07, .07, P); k.beam(up(A, .1), up(B, h), .035, .035, { ...P, fine: true }); k.beam(up(A, h), up(B, .1), .035, .035, { ...P, fine: true }); k.beam(A, up(A, h + .04), .08, .08, P); } };
    curveRail(5.5, .8, 5.9, 20.9, .1); curveRail(1.42, .85, 12.2, 20.4, .32);
    // straight terrace towards the north, with rails
    F.slab(24, -2, 6.2, 3.28, 0, 2.2, { mat: 'brick', color: 'wall' }); F.slab(24, 1.28, 6.3, .14, 0, 2.28, { mat: 'concrete', color: '#b5b0a6' }); for (const u of [21.4, 23, 24.6, 26.2]) { const a = u, b = Math.min(27, u + 1.6); for (const z of [1.55, 2.25]) k.beam(F.p(a, z, 2.1), F.p(b, z, 2.1), .08, .08, P); k.beam(F.p(a, 1.55, 2.1), F.p(b, 2.25, 2.1), .04, .04, P); k.beam(F.p(a, 2.25, 2.1), F.p(b, 1.55, 2.1), .04, .04, P); k.beam(F.p(a, 1.42, 2.1), F.p(a, 2.32, 2.1), .1, .1, P); } k.beam(F.p(27, 1.42, 2.1), F.p(27, 2.32, 2.1), .1, .1, P); for (const z of [1.55, 2.25]) k.beam(F.p(27, z, 2.1), F.p(27, z, .05), .08, .08, P);
    F.steps({ u: 9.2, w: 5, z: 1.42, out: dd(9.2) + .1, rise: .95, run: .36, mat: 'stone', color: '#a59c92', rails: true });
    F.lamp(6.9, 3.6); F.lamp(11.1, 3.6);
  }
};
