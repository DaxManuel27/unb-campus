// Bridges House, 1962, Larson & Larson. Sheet: ref/E/bridges-house/sheet.md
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
  idx: 97, name: 'Bridges House', colors: C, win: { ...WIN, L: { w: 1.7, h: 1.9, panes: [4, 2], fw: .1, frame: 'trim', surround: SUR, sill: SILL } },
  masses: [
    { id: 'main', poly: [[-.1, -15.84], [-.08, -5.65], [5.67, .56], [16.06, .63], [15.54, 13.29], [-.74, 13.14], [-13.11, .54], [-13.12, -15.78]], top: E0, wall: { mat: 'brick', color: 'wall' }, cornice: COR, roof: { type: 'none' }, faces: {
      0: { rows: [...cols([4.6, 7.2], Z), ...cols([9.35], Z.slice(1)), ...cols([4.6, 7.2], [B], 'Wb')], items: [{ win: 'S', u: 1.7, z: 4.4 }, { win: 'SD', u: 1.7, z: .1 }] },
      1: { rows: cols([2.2, 6.3], Z.slice(2)) },
      2: { rows: [...cols([1.4], Z.slice(1)), ...cols([3.6, 6.1], Z), ...cols([3.6, 6.1], [B], 'Wb')], items: [{ win: 'S', u: 8.7, z: 4.4 }, { win: 'SD', u: 8.7, z: .1 }] },
      3: { rows: cols([2.4, 10.3], Z), items: [{ win: 'SD', u: 5.2, z: 0 }] },
      4: { rows: [...cols([5.8, 9, 12.2, 15], Z), ...cols([5.8, 9, 12.2], [B], 'Wb')], items: [{ win: 'S', u: 2.65, z: 4.4 }, { win: 'SD', u: 2.65, z: .4 }] },
      5: { rows: cols([1.6, 16], Z) },
      6: { rows: cols([2.2, 5.3, 8.4, 11.5, 14.4], Z) },
      7: { rows: cols([2.4, 10.6], Z.slice(1)) } } },
    { id: 'lounge', poly: [[.63, -4.88], [3.37, -7.45], [6.2, -7.35], [8.25, -5.15], [8.32, -2.73], [5.25, .06], [2, -1.5]], top: 5.7, wall: { mat: 'brick', color: 'wall' }, cornice: { ...COR, h: .4, out: .25 }, roof: { type: 'flat', parapet: .25, mat: 'membrane', color: '#77747a', cap: 'trim' }, faces: { 5: { hide: true }, 6: { hide: true }, 4: { rows: cols([1.75], [2.6], 'L') }, all: { rows: [{ win: 'L', z: 2.6, n: 1 }] } } }
  ],
  extra(k) {
    ridgeRoof(k, [[-13.12, -15.78], [-13.11, .54], [-.74, 13.14], [15.54, 13.29]].reverse(), [[-6.6, -15.8], [-6.6, -2.4], [.9, 6.5], [15.8, 6.75]].reverse(), [[-.1, -15.84], [-.08, -5.65], [5.67, .56], [16.06, .63]].reverse(), E0, 2.9);
    const f = k.on('main', 5), dir = f, a = f.p(3.3, 0, .35), b = f.p(14.3, 0, .35), c = f.p(14.3, 0, -.5), d = f.p(3.3, 0, -.5), xy = p => p.slice(0, 2);
    k.mass({ id: 'bay', poly: [xy(a), xy(b), xy(c), xy(d)], top: E0, wall: { mat: 'brick', color: 'wall' }, cornice: { ...COR, faces: [0, 1, 3] }, roof: { type: 'none' }, faces: { 0: { rows: [...cols([2, 5.5, 9], Z.slice(1)), ...cols([2, 9], Z.slice(0, 1))], items: [{ win: 'MD', u: 5.5, z: 2.05 }] }, 2: { hide: true } } });
    const F = k.on('bay', 0); gable(k, F, 0, 11, E0, 2.9, 0, { fan: true, back: 6.8, o: .37, eb: -.2 });
    doorCase(k, F, 5.5, 2.05, 0, { name: 'BRIDGES' }); lantern(k, F, 3.6, 4.55); lantern(k, F, 7.4, 4.55); F.slab(7.4, 3.45, .5, .4, 0, .03, { mat: 'metal', color: '#3a332c' });
    terrace(k, F, 5.5, 2.05, 0); plinth(F, 0, 11, 2.25); plinth(f, 0, 3.3, 2.25); plinth(f, 14.3, 17.65, 2.25); plinth(k.on('main', 6), 0, 16.3, 2.25);
    for (const [i, h] of [[4, 0], [0, 0], [2, 0]]) plinth(k.on('main', i), 0, k.on('main', i).len, h - .1);
    gable(k, k.on('main', 3), 0, 12.67, E0, 2.9, 0, { um: 6.2, fan: 'louver' }); gable(k, k.on('main', 7), 0, 13, E0, 2.9, 0, { um: 6.52, fan: 'louver' });
    stairBay(k, k.on('main', 4), 2.65, .4, E0); stairBay(k, k.on('main', 0), 1.7, .1, E0); stairBay(k, k.on('main', 2), 8.7, .1, E0); smallCase(k, k.on('main', 3), 5.2, 0);
    stack(k, -6.35, -12.1, 3.3, 1.4, 15.1); stack(k, 11.9, 6.7, 1.8, 3, 15);
  }
};
