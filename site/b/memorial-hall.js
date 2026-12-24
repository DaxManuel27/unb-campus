// Memorial Hall, 1923-24. Design: ref/A/memorial-hall/sheet.md. Eave heights follow the scan (roof edge 11.2 at 0.7 m out).
const SL = .575, TOP = 11.3, W = { mat: 'paint', color: 'white' }, ST = { mat: 'stone', color: 'stone' }, sill = { h: .16, out: .08, mat: 'stone', color: 'sill' }, lint = { type: 'flat', h: .34, ext: .22, mat: 'stone', color: 'stone' };
const three = (at, base = at) => ({ rows: [{ win: 'G', z: 3.42, at }, { win: 'U', z: 7.5, at }, { win: 'B', z: .3, at: base }] });
const poly = [[-16.37, 14.92], [-16.37, -6.15], [-6.9, -6.15], [-6.9, -21.3], [7, -21.3], [7, -6], [16.4, -6], [16.4, 14.97], [6.87, 14.95], [6.87, 13.05], [-6.67, 13.05], [-6.67, 14.93]];
const arch = (w, h, n = 14) => { const p = [[0, 0], [w, 0]]; for (let i = 0; i <= n; i++) { const t = i / n * Math.PI; p.push([w / 2 + Math.cos(t) * w / 2, h - w / 2 + Math.sin(t) * w / 2]); } return p; };
const roof = { mat: 'shingle', color: 'roof', over: .6, fascia: 'white' };
export default {
  idx: 68, name: 'Memorial Hall',
  colors: { wall: '#9c6450', white: '#ece8dd', trim: '#ece8dd', stone: '#b3a58f', sill: '#77695a', roof: '#4c463f', base: '#c6c5c1', frame: '#efece4', iron: '#1c1c1e', rust: '#6e4a40' },
  win: {
    G: { w: 1.2, h: 2.5, panes: [3, 2], depth: .16, sill, head: lint }, U: { w: 1.15, h: 2.2, panes: [3, 2], depth: .16, sill }, B: { w: 1.1, h: 1.35, panes: [3, 1], depth: .18, sill: false },
    A: { w: 1.05, h: 2.4, shape: 'arch', panes: [3, 2], depth: .16, sill, surround: { w: .28, mat: 'stone', color: 'stone', out: .03 } }, T: { w: 1.9, h: 2.3, type: 'casement', panes: [3, 3], depth: .14, sill, surround: { w: .28, mat: 'stone', color: 'stone' } },
    D: { w: 2, h: 3.1, type: 'door', shape: 'arch', transom: 1, leaves: 2, glass: .62, color: '#6b4429', depth: .35, surround: { w: .42, out: .07, mat: 'stone', color: 'stone' } },
    L: { w: 1.35, h: 4.2, shape: 'poly', pts: arch(1.35, 4.2), type: 'fixed', panes: [3, 7], frame: '#8f958f', depth: .22, sill, tint: '#4a5450', bar: .02 }, S3: { w: 2, h: 3.7, shape: 'poly', pts: arch(2, 3.7), type: 'fixed', panes: [4, 6], depth: .22, sill, tint: '#46504e', bar: .02 },
    SB: { w: .85, h: .75, panes: [3, 1], depth: .16, sill: false }
  },
  masses: [
    { id: 'w', poly, top: TOP, wall: { mat: 'brick', color: 'wall' }, base: { h: 1.87, mat: 'paint', color: 'base' }, bands: [{ z: 1.87, h: .27, out: .04, mat: 'stone', color: 'sill' }, { z: 9.88, h: .16, out: .06, mat: 'paint', color: 'white' }, { z: 10.04, h: .56, out: .03, mat: 'paint', color: 'white' }],
      cornice: { z: 10.97, h: .62, out: .6, mat: 'paint', color: 'white', dentils: .52 }, roof: { type: 'none' },
      faces: {
        0: three([3.8, 8.1, 10.8, 13.4, 15.9, 18.4]), 1: three([2.3, 4.8, 7.3], [2.3, 4.8]), 2: { rows: [{ win: 'L', z: 4.9, at: [5.1, 8.75] }] }, 4: { rows: [{ win: 'L', z: 4.9, at: [6.5, 10.15, 13.8] }] },
        3: { rows: [{ win: 'SB', z: .85, at: [1.65, 4.65, 9.15, 12.15] }, { win: 'G', z: 3.4, at: [1.85, 12.1] }], items: [{ win: 'S3', u: 7.05, z: 5.5 }, { win: { w: .98, h: 2.05, type: 'door', color: '#c9c8c2', flush: true, depth: .1, head: lint }, u: 7.1, z: .6 }] },
        5: { rows: [{ win: 'G', z: 3.42, at: [6.3] }, { win: 'U', z: 7.5, at: [6.3] }, { win: 'B', z: .5, at: [2.7, 6.3] }] },
        6: three([2.5, 5, 7.5, 10.1, 12.8, 17.2], [2.5, 4.5, 10.1, 12.8, 17.4]), 7: three([2.3, 4.76, 7.22]), 11: three([2.4, 4.85, 7.3]),
        9: { rows: [{ win: 'A', z: 3.45, at: [2.15, 11.4] }, { win: 'U', z: 7.5, at: [2.15, 11.4] }, { win: 'B', z: .3, at: [2.15, 11.4] }], items: [{ win: 'D', u: 6.77, z: 2.1 }, { win: 'T', u: 6.77, z: 7.4 }] }
      } },
    { id: 'rm', poly: [[-16.37, -6.12], [16.4, -6.12], [16.4, 13.05], [-16.37, 13.05]], z0: 11, top: TOP, noWalls: true, roof: { type: 'hip', slope: 29.9, cut: 4.88, ...roof } },
    { id: 'rs', poly: [[-6.9, -21.3], [7, -21.3], [7, 8], [-6.9, 8]], z0: 11, top: TOP - .02, noWalls: true, roof: { type: 'hip', slope: 29.7, ...roof } },
    { id: 'rw', poly: [[-16.37, 4.2], [-6.67, 4.2], [-6.67, 14.93], [-16.37, 14.93]], z0: 11, top: TOP - .13, noWalls: true, roof: { type: 'gable', axis: 'y', h: 4.85 * SL, thick: .16, ...roof } },
    { id: 're', poly: [[6.87, 4.2], [16.4, 4.2], [16.4, 14.96], [6.87, 14.96]], z0: 11, top: TOP - .13, noWalls: true, roof: { type: 'gable', axis: 'y', h: 4.77 * SL, thick: .16, ...roof } }
  ],
  extra(k) {
    const N = k.on('w', 9), PE = k.on('w', 7), PW = k.on('w', 11), S = k.on('w', 3), E = k.on('w', 6), WW = k.on('w', 0), A = k.on('w', 1), BR = { mat: 'brick', color: '#8d5644' };
    // brick quoins at the pavilion corners and beside the centre window
    const Q = (f, us, z0 = 2.16, z1 = 9.85) => { for (const u of us) for (let z = z0; z + .4 < z1; z += .5) f.box(u, z + .03, .62, .44, .045, BR); };
    Q(PE, [.31, PE.len - .31]); Q(PW, [.31, PW.len - .31]); Q(E, [E.len - .31]); Q(WW, [.31]); Q(k.on('w', 8), [.31]); Q(k.on('w', 10), [k.on('w', 10).len - .31]); Q(N, [4.75, 8.8], 7.3);
    // pediments
    for (const f of [PE, PW]) {
      const L = f.len, m = L / 2, z0 = 10.95, h = m * SL, P = (u, z, d) => f.p(u, z, d), top = u => TOP + (m - Math.abs(u - m)) * SL - .14;
      k.mesh([P(-.05, z0, .02), P(L + .05, z0, .02), P(L + .05, top(L), .02), P(-.05, z0, .02), P(L + .05, top(L), .02), P(m, top(m), .02), P(-.05, z0, .02), P(m, top(m), .02), P(-.05, top(0), .02)], W);
      k.mesh([P(m - 2.45, z0 + .3, .05), P(m + 2.45, z0 + .3, .05), P(m, z0 + .3 + 2.45 * SL, .05)], { mat: 'brick', color: 'wall' }); f.slab(m, z0 + .12, 5.3, .14, 0, .16, W);
      for (const s of [-1, 1]) {
        const bm = (a, za, b, zb, d, w, t) => k.beam(P(m + s * a, za, d), P(m + s * b, zb, d), w, t, W), e = m + .6; bm(e, TOP - .6 * SL - .1, 0, TOP + h + .0, .52, .2, .24); bm(e - .1, TOP - .6 * SL - .3, 0, TOP + h - .24, .3, .3, .16); bm(2.62, z0 + .27, 0, z0 + .36 + 2.62 * SL, .07, .06, .16);
        for (let i = 0; i < 11; i++) { const x = .3 + i * .44; k.beam(P(m + s * x, TOP + h - x * SL - .33, .04), P(m + s * x, TOP + h - x * SL - .33, .4), .2, .14, { ...W, fine: true }); }
      }
      f.slab(m, 10.94, L + 1.2, .05, 0, .6, W);
    }
    // segmental pediment over the centre
    const c = 6.77, r0 = 3.02, H = 1.62, arc = (w, h, z, n = 18) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n * 2 - 1, R = (w * w + h * h) / (2 * h); return [c + t * w, z + Math.sqrt(R * R - t * t * w * w) - (R - h)]; });
    const o = arc(r0, H, 11.02), i1 = arc(r0 - .32, H - .32, 11.02), i2 = arc(r0 - .75, H - .72, 11.02), R = { mat: 'metal', color: '#a7a69f' };
    for (let i = 0; i < o.length - 1; i++) { const q = (a, b, d0, d1, O) => k.quad(N.p(...a[i], d1), N.p(...a[i + 1], d1), N.p(...b[i + 1], d0), N.p(...b[i], d0), O); q(i1, o, .62, .62, W); q(o, o, -4.6, .62, R); q(i2, i1, .3, .3, W); k.quad(N.p(...i2[i], .3), N.p(...i2[i], .06), N.p(...i2[i + 1], .06), N.p(...i2[i + 1], .3), W); k.quad(N.p(...i1[i], .62), N.p(...i1[i], .3), N.p(...i1[i + 1], .3), N.p(...i1[i + 1], .62), W); k.mesh([N.p(c, 11, .06), N.p(...i2[i], .06), N.p(...i2[i + 1], .06)].map((v, j, a) => a[j ? 3 - j : 0]), W); if (i) k.beam(N.p(i2[i][0] * .4 + i1[i][0] * .6, i2[i][1] * .4 + i1[i][1] * .6, .3), N.p(i2[i][0] * .4 + i1[i][0] * .6, i2[i][1] * .4 + i1[i][1] * .6, .5), .15, .13, { ...W, fine: true }); }
    k.mesh([N.p(o[0][0], 11.02, .06), N.p(o[18][0], 11.02, .06), N.p(o[18][0], 11.02, .62), N.p(o[0][0], 11.02, .06), N.p(o[18][0], 11.02, .62), N.p(o[0][0], 11.02, .62)], W);
    k.lathe(...N.p(c, 12.6, .3), [[.2, 0], [.12, .1], [.1, .2], [.2, .32], [.14, .45], [.05, .5], [.03, .8], [0, 1.05]], { ...W, seg: 10 });
    N.box(c, 9.74, 5.5, .62, .09, W); N.text('MEMORIAL HALL', c, 9.86, .4, { color: '#3a3a3a', out: .09, w: 5, font: '700 100px Georgia,serif' });
    // portico: three columns at each front corner, balustrade
    N.portico({ u: c, w: 5.7, z0: 2.1, z1: 5.5, out: 2.95, us: [c - 2.45, c - 1.75, c + 1.75, c + 2.45], r: .21, ent: .95, over: .42, color: 'white', deckMat: 'paint', deckColor: 'base', pilasters: false });
    N.columns({ u: [c - 2.45, c + 2.45], z0: 2.1, z1: 5.5, r: .21, out: 1.96, ...W }); N.pilasters({ u: [c - 2.45, c + 2.45], z0: 2.1, z1: 5.5, r: .2, out: .22, ...W }); N.slab(c, 2.04, 5.8, .08, 0, 3, { mat: 'concrete', color: '#aaa89f' });
    for (let u = c - 2.75; u <= c + 2.76; u += .16) N.slab(u, 5.96, .08, .09, 2.95, 3.06, { ...W, fine: true }); for (const s of [-1, 1]) for (let d = .1; d < 2.9; d += .16) k.box(...N.p(c + s * 2.9, 5.96, d), .1, .08, .09, { ...W, fine: true });
    const pd = (u, d, a, b) => { k.box(...N.p(u, 6.46, d), a, b, .62, W); k.box(...N.p(u, 7.08, d), a + .12, b + .12, .1, W); }; for (const s of [-1, 1]) { pd(c + s * 2.2, 2.4, 1.05, .75); pd(c + s * 2.5, .2, .45, .4); N.slab(c + s * 2.5, 7.0, .22, .11, .4, 2.05, W); N.slab(c + s * 2.5, 6.46, .22, .08, .4, 2.05, W); for (let d = .55; d < 2; d += .23) k.cyl(...N.p(c + s * 2.5, 6.54, d), .04, .46, { ...W, r2: .075, seg: 6, fine: true }); }
    N.slab(c, 7.0, 3.5, .11, 2.3, 2.52, W); N.slab(c, 6.46, 3.5, .08, 2.3, 2.52, W); for (let u = c - 1.55; u < c + 1.6; u += .24) k.cyl(...N.p(u, 6.54, 2.41), .04, .46, { ...W, r2: .075, seg: 6, fine: true });
    N.lamp(c + 1.75, 4.5, {}); N.box(c + 1.75, 3.4, .35, .5, .04, { mat: 'metal', color: '#3b4a3c' });
    const e = N.steps({ u: c, w: 3.6, z: 2.1, rise: 2.2, run: .34, out: 2.95, cheeks: 'step', rails: true, mat: 'concrete', color: '#b9b8b0', cheekColor: '#c6c5c1' }), IR = { mat: 'metal', color: 'iron', fine: true };
    for (const [z, d] of [[2.1, 2.95], [1, 4.8], [-.1, e]]) k.beam(N.p(c, z, d), N.p(c, z + .95, d), .05, .05, IR); for (const h of [.95, .2]) k.beam(N.p(c, 2.1 + h, 2.95), N.p(c, h - .1, e), .05, .05, IR);
    for (const u of [c - 1.9, c, c + 1.9]) for (let d = 3.1; d < e; d += .16) { const z = 2.1 - 2.2 * (d - 2.95) / (e - 2.95); k.beam(N.p(u, z + .2, d), N.p(u, z + .95, d), .018, .018, IR); }
    // ramp along the west pavilion
    const RA = { mat: 'concrete', color: '#b3afa4' }, X0 = -15.2, X1 = -2.77, Y0 = 15.2, Y1 = 16.7, zr = x => .35 + (x - X0) / (X1 - X0) * 1.7, V = (x, y, z) => [x, y, z];
    k.hexa([V(X0, Y0, -.8), V(X1, Y0, -.8), V(X1, Y1, -.8), V(X0, Y1, -.8), V(X0, Y0, zr(X0)), V(X1, Y0, zr(X1)), V(X1, Y1, zr(X1)), V(X0, Y1, zr(X0))], k.opt(RA)); k.hexa([V(X0, Y1, -.8), V(X1, Y1, -.8), V(X1, Y1 + .22, -.8), V(X0, Y1 + .22, -.8), V(X0, Y1, zr(X0) + .16), V(X1, Y1, zr(X1) + .1), V(X1, Y1 + .22, zr(X1) + .1), V(X0, Y1 + .22, zr(X0) + .16)], k.opt(RA));
    for (const h of [.95, .15]) k.beam([X0, Y1 + .1, zr(X0) + .1 + h], [X1, Y1 + .1, zr(X1) + .1 + h], .05, .05, IR); for (let x = X0; x < X1; x += .16) k.beam([x, Y1 + .1, zr(x) + .1], [x, Y1 + .1, zr(x) + 1.05], .018, .018, IR);
    k.quad([-7.4, 16.94, .75], [-8, 16.94, .75], [-8, 16.94, 1.25], [-7.4, 16.94, 1.25], { mat: 'paint', color: '#2b6cb0' });
    k.on('w', 11).box(9.3, 2.2, .75, .55, .06, ST); k.on('w', 11).text('1923', 9.3, 2.35, .22, { color: '#5b5147', out: .06, font: '600 100px Georgia,serif' });
    // tracery in the auditorium windows
    const trac = (f, u, z, w, h, n, O) => { const r = w / 2, zs = z + h - r, d = -.14, at = i => u - r + w * i / n; for (let i = 1; i < n; i++) k.beam(f.p(at(i), z, d), f.p(at(i), zs, d), .07, .07, O); for (let i = 0; i <= n; i++) for (const s of [-1, 1]) { let a = null; for (let j = 0; j <= 10; j++) { const t = j / 10 * Math.PI / 2, x = at(i) + s * r * (1 - Math.cos(t)), y = zs + r * Math.sin(t), ok = Math.hypot(x - u, y - zs) <= r + .01; if (a && ok) k.beam(f.p(a[0], a[1], d), f.p(x, y, d), .06, .06, O); a = ok ? [x, y] : null; } } };
    const G = { mat: 'paint', color: '#8f958f', fine: true }; for (const u of [5.1, 8.75]) trac(k.on('w', 2), u, 4.9, 1.35, 4.2, 3, G); for (const u of [6.5, 10.15, 13.8]) trac(k.on('w', 4), u, 4.9, 1.35, 4.2, 3, G); trac(S, 7.05, 5.5, 2, 3.7, 4, { mat: 'paint', color: '#cdccc2', fine: true });
    const ring = (f, u, z, w, h) => k.ring(f, u - w / 2, z, k.outline({ w, h, shape: 'arch' }), .3, .035, k.opt(BR), false, true); for (const u of [5.1, 8.75]) ring(k.on('w', 2), u, 4.9, 1.35, 4.2); for (const u of [6.5, 10.15, 13.8]) ring(k.on('w', 4), u, 4.9, 1.35, 4.2); ring(S, 7.05, 5.5, 2, 3.7);
    // blank panels on the south front
    for (const u of [4.1, 9.85]) { S.box(u, 2.9, 1.56, 5.75, .07, { mat: 'panel', color: '#c5b9ae' }); }
    S.box(12.9, 10.05, .4, .3, .25, { mat: 'metal', color: '#4a4a48' });
    // east vestibule, ladder, vent
    const VS = { mat: 'paint', color: '#dedcd6' }, u0 = 6.95; E.slab(u0, -.6, 3.3, 3, 0, 2, VS); { const a = (u, z, d) => E.p(u, z, d), z1 = 2.4, z2 = 2.85; k.hexa([a(u0 - 1.8, z1, 2.15), a(u0 + 1.8, z1, 2.15), a(u0 + 1.8, z1 + .25, 0), a(u0 - 1.8, z1 + .25, 0), a(u0 - 1.8, z1 + .12, 2.15), a(u0 + 1.8, z1 + .12, 2.15), a(u0 + 1.8, z2, 0), a(u0 - 1.8, z2, 0)], k.opt({ mat: 'metal', color: '#c9c8c3' })); }
    const vf = { ...E, p: (u, z, d = 0) => E.p(u, z, d + 2) }; k.opening(vf, { w: 1.75, h: 2.05, type: 'door', leaves: 2, glass: .42, panes: [1, 1], color: '#d9d7d1', frame: 'white', flush: true }, u0, -.02, true);
    for (const s of [-.95, .95]) k.cyl(...E.p(u0 + s, -.2, 2.9), .07, 1.2, { mat: 'paint', color: '#1f4a3c', seg: 8 });
    for (const s of [-.2, .2]) k.beam(E.p(8.75 + s, 2.9, .15), E.p(8.75 + s, 8.6, .15), .04, .04, { mat: 'metal', color: 'rust', fine: true }); for (let z = 3; z < 8.6; z += .32) k.beam(E.p(8.55, z, .15), E.p(8.95, z, .15), .03, .03, { mat: 'metal', color: 'rust', fine: true }); E.box(19.6, .75, .7, .6, .04, { mat: 'louver', color: '#77756f' });
    // west: corner vestibule and steel fire escape
    const VB = { mat: 'concrete', color: '#c1c0bb' }; k.box(-7.85, -7, -.5, 1.9, 1.7, 3, VB); k.box(-7.85, -7, 2.5, 2.1, 1.9, .14, { mat: 'metal', color: '#9d9c97' }); const vw = { ...k.on('w', 2), p: (u, z, d = 0) => k.on('w', 2).p(u, z, d + 1.9) }; k.opening(vw, { w: 1.3, h: 2.05, type: 'door', leaves: 2, glass: .7, color: '#d9d7d1', flush: true }, .86, .25, true);
    for (let i = 0; i < 4; i++) k.box(-9.1 - i * .3, -6.75, -.4, .3, 1.1, 1.1 - i * .2, VB);
    const F = { mat: 'metal', color: 'rust' }, fl = (u1, z1, u2, z2, d0) => { for (const d of [d0, d0 + .75]) { k.beam(WW.p(u1, z1, d), WW.p(u2, z2, d), .05, .22, F); for (const h of [.55, 1]) k.beam(WW.p(u1, z1 + h, d), WW.p(u2, z2 + h, d), .04, .04, F); for (let i = 0; i <= 4; i++) { const t = i / 4, a = u1 + (u2 - u1) * t, b = z1 + (z2 - z1) * t; k.beam(WW.p(a, b, d), WW.p(a, b + 1, d), .04, .04, F); } } const n = Math.round(Math.abs(z1 - z2) / .2); for (let i = 1; i < n; i++) { const t = i / n; WW.slab(u1 + (u2 - u1) * t, z1 + (z2 - z1) * t, .26, .04, d0, d0 + .75, F); } };
    const land = (a, b, z, d) => { WW.slab((a + b) / 2, z - .1, b - a, .1, .05, d, F); WW.rail(a, b, z, { out: d, h: 1, color: 'rust', mid: 1 }); for (const u of [a + .05, b - .05]) k.beam(WW.p(u, -.4, d), WW.p(u, z, d), .09, .09, F); };
    land(7.4, 9.4, 7.4, 1.7); fl(9.4, 7.4, 13.3, 3.35, .15); land(13.3, 14.7, 3.35, 1.8); fl(13.3, 3.35, 9.9, -.05, .95);
    // roof: ventilator cupola, chimneys, scuttle
    k.cupola({ x: .15, y: 3.1, z: 15.9, w: 1.75, h: 2.25, sides: 8, base: .5, roof: 'none', color: 'white' }); const oc = { seg: 8, phase: Math.PI / 8 }; k.lathe(.15, 3.1, 18.05, [[.98, 0], [1.05, .12], [1.42, .22], [1.45, .42], [1.2, .5]], { ...W, ...oc }); k.lathe(.15, 3.1, 18.53, [[1.3, 0], [.85, .22], [.6, .6], [.3, 1.1], [.04, 1.65]], { mat: 'shingle', color: '#8d8478', ...oc }); k.sphere(.15, 3.1, 20.2, .07, { ...W, seg: 8 });
    k.chimney(7.45, -5.1, 11.6, 1, 1, 5.75, { color: '#8a4a3a', cap: '#6d645a' }); k.chimney(7, 2.2, 15, .85, .85, 1.95, { color: '#8a4a3a', cap: '#6d645a' }); k.box(.05, -7.05, 14.6, 1.6, 1.6, 1.75, { mat: 'shingle', color: 'roof' }); k.vent(4.2, -14.6, 12.6, .5);
    // notice board in front of the east pavilion
    k.box(5.3, 17.5, .5, 1.25, .1, 1.45, { mat: 'paint', color: '#27405a' }); for (const s of [-.7, .7]) k.box(5.3 + s, 17.5, -.5, .1, .14, 2.6, W); k.box(5.3, 17.5, 2, 1.5, .16, .1, W);
  }
};
