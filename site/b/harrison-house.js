// Harrison House, 1962, Larson & Larson, mirror twin of Bridges. Sheet: ref/E/harrison-house/sheet.md
// ---- shared "Larson residence" vocabulary (same text in neill, neville, bridges, harrison, mackenzie) ----
const C = { wall: '#7a4639', trim: '#e6e1d6', ped: '#c2baa8', roof: '#3d3b42', base: '#a39e96', stack: '#7d4034', door: '#e9e5da', iron: '#1c1c1e', letter: '#33302d' };
const SUR = { w: .12, out: .05, mat: 'paint' }, SILL = { h: .12, out: .1, mat: 'paint' };
const WIN = {
  W: { w: 1.3, h: 1.65, panes: [4, 2], fw: .1, frame: 'trim', surround: SUR, sill: SILL, reveal: 'trim', depth: .1 }, Wb: { w: 1.3, h: 1.35, panes: [4, 2], fw: .1, frame: 'trim', surround: SUR, sill: false, reveal: 'trim', depth: .1 },
  S: { w: 1.35, h: 3.9, type: 'fixed', shape: 'arch', panes: [4, 9], fw: .1, frame: 'trim', surround: { ...SUR, w: .15 }, sill: SILL, reveal: 'trim' },
  SD: { w: 1, h: 2.15, type: 'door', glass: .5, panes: [3, 3], color: 'door', frame: 'trim', reveal: 'trim' }, MD: { w: 1.05, h: 2.3, type: 'door', glass: .48, panes: [3, 3], color: 'door', frame: 'trim', depth: .18, reveal: 'trim' },
  fan: { w: 1.5, h: .75, type: 'fixed', shape: 'arch', panes: [5, 2], frame: 'trim', surround: { w: .16, out: .05, mat: 'paint' }, sill: { h: .12, out: .06, mat: 'paint' } }
};
const COR = { h: .42, out: .35, color: 'trim', mat: 'paint' }, T = { mat: 'paint', color: 'trim' }, SH = { mat: 'shingle', color: 'roof' };
const cols = (at, zs, win = 'W') => zs.map(z => ({ win, z, at }));
const grow = (p, d) => p.map((q, i) => { const n = p.length, a = p[(i + n - 1) % n], b = p[(i + 1) % n], u = (s, e) => { const l = Math.hypot(e[0] - s[0], e[1] - s[1]) || 1; return [(e[1] - s[1]) / l, -(e[0] - s[0]) / l]; }, m = u(a, q), o = u(q, b), k = Math.max(.3, 1 + m[0] * o[0] + m[1] * o[1]); return [q[0] + (m[0] + o[0]) * d / k, q[1] + (m[1] + o[1]) * d / k]; });
const up = (k, a, b, c, o) => { const n = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); k.mesh(n > 0 ? [a, b, c] : [a, c, b], o); };
// roof along a bent ridge: outer eave O, ridge R, inner eave I are matching point lists; O then I reversed is CCW. hip: ridge start is a hip, not a gable
function ridgeRoof(k, O, R, I, z, h, hip) {
  const n = O.length, G = grow([...O, ...[...I].reverse()], .39), o = G.slice(0, n), i = G.slice(n).reverse(), r = R.map(p => [...p]), ext = (a, b) => { const l = Math.hypot(a[0] - b[0], a[1] - b[1]); a[0] += (a[0] - b[0]) / l * .39; a[1] += (a[1] - b[1]) / l * .39; };
  if (!hip) ext(r[0], r[1]); ext(r[n - 1], r[n - 2]); const e = p => [...p, z + .03], t = p => [...p, z + h];
  for (let j = 0; j + 1 < n; j++) for (const s of [o, i]) { up(k, e(s[j]), e(s[j + 1]), t(r[j + 1]), SH); up(k, e(s[j]), t(r[j + 1]), t(r[j]), SH); }
  if (hip) up(k, e(o[0]), t(r[0]), e(i[0]), SH);
}
// triangular gable on face f: siding, white raking cornice; back > 0 also gives it a cross roof running back
function gable(k, f, u0, u1, z, h, d, { um = (u0 + u1) / 2, fan, back = 0, o = .37, r = .3, col = 'ped', mat = 'siding', eb = .3 } = {}) {
  const p = (u, zz, dd) => f.p(u, zz, d + dd); k.mesh([p(u0, z, .02), p(u1, z, .02), p(um, z + h, .02)], { mat, color: col });
  for (const [s, e] of [[-1, u0], [1, u1]]) { const w = Math.abs(um - e) + o, A = [e + s * o, z + .02], B = [um, z + h + .02], c = [um, z + h - r], D = [e + s * (o - r * w / h), z + .02], q = s < 0 ? [A, D, c, B] : [D, A, B, c], F = q.map(([u, v]) => p(u, v, o)), K = q.map(([u, v]) => p(u, v, .02));
    k.quad(F[0], F[1], F[2], F[3], T); for (let j = 0; j < 4; j++) { const m = (j + 1) % 4; k.quad(K[j], K[m], F[m], F[j], T); }
    if (back) { const a = p(e + s * o, z + .05, o + .02), b = p(um, z + h + .05, o + .02), g = p(um, z + h + .05, -back), y = p(e + s * o, z + .05, eb); up(k, a, b, g, SH); up(k, a, g, y, SH); } }
  if (fan) k.opening({ ...f, p: (u, zz, dd = 0) => f.p(u, zz, dd + d) }, fan === 'louver' ? { ...WIN.fan, type: 'louver' } : 'fan', um, z + (fan === true || fan === 'louver' ? .55 : fan), true);
}
// white door case with broken scroll pediment. w overall width over the pilasters, ph pilaster height, e entablature
function doorCase(k, f, u, z, d, { w = 2.75, ph = 2.75, e = .62, pw = .42, sw = .5, name, dw = 1.05, dh = 2.3, rise = .8 }) {
  const S = (x, zz, W, H, o, O = T) => f.slab(x, zz, W, H, d - .02, d + o, O), hw = w / 2;
  for (const s of [-1, 1]) { S(u + s * (hw - pw / 2), z, pw, ph, .14); S(u + s * (hw - pw / 2), z, pw + .06, .2, .18, { mat: 'concrete', color: 'base' }); S(u + s * (hw - pw / 2), z + ph - .14, pw + .1, .14, .2); const a = dw / 2, b = hw - pw; if (b > a) S(u + s * (a + b) / 2, z, b - a, ph, .06); }
  S(u, z + dh, dw, ph - dh, .06); S(u, z + ph, w, e, .16); S(u, z + ph, w + .06, .07, .2); S(u, z + ph + e, w + .36, .12, .36);
  const Z = z + ph + e + .12, R = hw + .16, N = 7, g = hw * .42; for (const s of [-1, 1]) { const q = i => { const t = i / N; return [u + s * (R - (R - g) * t), Z + rise * Math.sin(t * Math.PI / 2)]; };
    for (let i = 0; i < N; i++) { const a = q(i), b = q(i + 1); k.beam(f.p(a[0], a[1], d + .17), f.p(b[0], b[1], d + .17), .36, .14, T); S((a[0] + b[0]) / 2, Z, Math.abs(a[0] - b[0]) + .01, Math.max(.02, (a[1] + b[1]) / 2 - Z) * (i > N - 3 ? .55 : 1), .1); }
    const c = q(N); k.beam(f.p(c[0], c[1] - .12, d + .02), f.p(c[0], c[1] - .12, d + .33), .22, .22, T); }
  if (name) f.text(name, u, z + ph + .2, .22, { color: 'letter', out: d + .17, font: '600 100px Georgia,serif', w: name.length * .215 });
}
const smallCase = (k, f, u, z, d = 0) => doorCase(k, f, u, z, d, { w: 1.7, ph: 2.3, e: .3, pw: .26, dw: 1, dh: 2.15, rise: .42 });
const lantern = (k, f, u, z, d = 0) => { const O = { mat: 'metal', color: 'iron', fine: true }; f.slab(u, z + .32, .05, .08, d, d + .22, O); f.slab(u, z - .16, .2, .4, d + .1, d + .3, { mat: 'paint', color: '#6d6a5e', fine: true }); f.slab(u, z + .24, .26, .08, d + .07, d + .33, O); f.slab(u, z - .22, .16, .07, d + .12, d + .28, O); };
const plinth = (f, u0, u1, z, d = 0) => f.slab((u0 + u1) / 2, -3, u1 - u0, z + 3, d - .02, d + .04, { mat: 'concrete', color: 'base' });
const stack = (k, x, y, dx, dy, top) => k.chimney(x, y, 10.8, dx, dy, top - 10.92, { color: 'stack', cap: '#6d5a50' });
// front terrace: brick paving, one step, cheek walls with concrete caps
function terrace(k, f, u, z, d, w = 7, run = 2.5) { f.slab(u, z - 2.4, w, 2.36, d - .3, d + run, { mat: 'brick', color: '#94513f' }); f.slab(u, z - 2.4, w, 2.24, d + run, d + run + .4, { mat: 'concrete', color: 'base' }); f.slab(u, z - .1, 3, .1, d - .02, d + .4, { mat: 'concrete', color: 'base' }); for (const s of [-1, 1]) { f.slab(u + s * (w / 2 + .15), z - 2.4, .42, 3, d - .3, d + run, { mat: 'brick', color: 'wall' }); f.slab(u + s * (w / 2 + .15), z + .6, .54, .14, d - .3, d + run + .06, { mat: 'concrete', color: 'base' }); } }
// straight wall with a stair bay: door, steps, gablet
function stairBay(k, f, u, z, eave, { side = 1, h = 1.05, hw = 1.4, back = 2.6, sz } = {}) { smallCase(k, f, u, z); gable(k, f, u - hw, u + hw, eave, h, .02, { back, o: .2, r: .16, col: 'trim', mat: 'siding' });
  const gr = f.ground(u) + .02, rise = Math.max(.17, z - gr); f.steps({ u, w: 1.9, z, rise: Math.min(rise, 2.6), landing: 1, rails: rise > .4, mat: 'concrete', color: 'base' }); }
// ---- end of shared part ----
const E0 = 10.55, Z = [2.8, 5.6, 8.35], B = .1;
export default {
  idx: 87, name: 'Harrison House', colors: C, win: { ...WIN, L: { w: 1.7, h: 1.9, panes: [4, 2], fw: .1, frame: 'trim', surround: SUR, sill: SILL } },
  masses: [
    { id: 'main', poly: [[-0.19, 1.28], [-1.35, 10.95], [-10.89, 10.96], [-12.34, 9.24], [-12.12, -4.96], [0.61, -16.66], [16.63, -16.24], [16.68, -3.94], [5.24, -4.33]], top: E0, wall: { mat: 'brick', color: 'wall' }, cornice: COR, roof: { type: 'none' }, faces: {
      0: { rows: [...cols([1.8, 4.8, 7.8], Z), ...cols([4.8, 7.8], [B], 'Wb')] },
      1: { rows: cols([2.4, 7.2], Z.slice(1)) },
      3: { rows: cols([1.6, 4.3, 7, 9.7, 12.4], Z) },
      4: { rows: cols([1.5, 15.8], Z) },
      5: { rows: [...cols([2.6, 5.9, 9.2], Z), ...cols([2.6, 5.9, 9.2], [B], 'Wb')], items: [{ win: 'S', u: 12.7, z: 4.4 }, { win: 'SD', u: 12.7, z: .3 }] },
      6: { rows: cols([2.2, 10.1], Z), items: [{ win: 'SD', u: 6.3, z: -.5 }] },
      7: { rows: [...cols([2.2, 5.6, 9], Z), ...cols([2.2, 5.6, 9], [B], 'Wb')] } } },
    { id: 'wing', poly: [[-.8, 25], [-8.3, 24.9], [-8.32, 20], [-8.35, 10.8], [-.85, 10.8]], top: 5.75, wall: { mat: 'brick', color: 'wall' }, cornice: { ...COR, h: .4, out: .25, faces: [0, 1, 2, 4] }, roof: { type: 'flat', parapet: .33, mat: 'membrane', color: '#77747a', cap: 'trim' }, faces: { 0: { items: [{ win: 'SD', u: 3.6, z: 1.3 }] }, 1: { items: [{ win: 'W', u: 2.5, z: 2.9 }] }, 2: { rows: cols([1.6, 4.5, 7.4], [2.9]) }, 3: { hide: true }, 4: { rows: cols([2, 5, 8, 11.6], [2.9]) } } },
    { id: 'lounge', poly: [[5.32, -4.11], [8.11, -.97], [7.99, 1.51], [5.37, 4.07], [2.82, 4.02], [.16, 1.28], [-.8, .6], [4.2, -5.2]], top: 5.7, wall: { mat: 'brick', color: 'wall' }, cornice: { ...COR, h: .4, out: .25 }, roof: { type: 'flat', parapet: .25, mat: 'membrane', color: '#77747a', cap: 'trim' }, faces: { 5: { hide: true }, 6: { hide: true }, 7: { hide: true }, 0: { rows: cols([2.4], [2.6], 'L') }, all: { rows: [{ win: 'L', z: 2.6, n: 1 }] } } }
  ],
  extra(k) {
    ridgeRoof(k, [[-10.89, 10.96], [-12.34, 9.24], [-12.12, -4.96], [0.61, -16.66], [16.63, -16.24]], [[-6.15, 10.96], [-6.15, 9.24], [-6.15, -2.3], [2, -10], [16.63, -10.08]], [[-1.35, 10.95], [-1.15, 9.24], [-0.19, 1.28], [5.24, -4.33], [16.68, -3.94]], E0, 2.88);
    const f = k.on('main', 4), xy = p => p.slice(0, 2);
    k.mass({ id: 'bay', poly: [f.p(3.1, 0, .35), f.p(14.1, 0, .35), f.p(14.1, 0, -.5), f.p(3.1, 0, -.5)].map(xy), top: E0, wall: { mat: 'brick', color: 'wall' }, cornice: { ...COR, faces: [0, 1, 3] }, roof: { type: 'none' }, faces: { 0: { rows: [...cols([2, 5.5, 9], Z.slice(1)), ...cols([2, 9], Z.slice(0, 1))], items: [{ win: 'MD', u: 5.5, z: 1.8 }] }, 2: { hide: true } } });
    const F = k.on('bay', 0); gable(k, F, 0, 11, E0, 2.88, 0, { fan: true, back: 6.6, eb: -.2 });
    doorCase(k, F, 5.5, 1.8, 0, { name: 'HARRISON' }); lantern(k, F, 3.6, 4.3); lantern(k, F, 7.4, 4.3); F.slab(7.4, 3.25, .5, .4, 0, .03, { mat: 'metal', color: '#3a332c' });
    terrace(k, F, 5.5, 1.8, 0); plinth(F, 0, 11, 2); plinth(f, 0, 3.1, 2); plinth(f, 14.1, 17.29, 2); plinth(k.on('main', 3), 0, 14.2, 2.1);
    for (const i of [5, 0, 7]) plinth(k.on('main', i), 0, k.on('main', i).len, -.1);
    gable(k, k.on('main', 6), 0, 12.3, E0, 2.88, 0, { um: 6.15, fan: 'louver' }); gable(k, k.on('main', 1), 0, 9.54, E0, 2.88, 0, { um: 5.1, fan: 'louver' });
    stairBay(k, k.on('main', 5), 12.7, .3, E0, { hw: 1.3 }); smallCase(k, k.on('main', 6), 6.3, -.5);
    stack(k, -6.55, 7.8, 2.9, 1.6, 15.2); stack(k, 12.5, -9.95, 1.8, 3.3, 15.1);
  }
};
