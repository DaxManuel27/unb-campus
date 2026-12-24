// Neill House, 1961, Larson & Larson. Sheet: ref/E/neill-house/sheet.md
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
const E0 = 10.55, Z = [3.1, 5.75, 8.35], SR = '#dcd7cb';
const A = { w: 1.6, h: 2.7, type: 'fixed', shape: 'arch', panes: [4, 5], fw: .1, frame: 'trim', surround: { w: .14, out: .05, mat: 'paint' }, sill: SILL }, BW = { w: 2.3, h: 1.65, type: 'fixed', panes: [6, 4], fw: .09, frame: 'sun', depth: .1, sill: { h: .1, out: .06, mat: 'paint', color: 'sun' } };
const fr = [5.5, 8.9, 12.3, 15.7, 19.1, 22.5, 25.9];
export default {
  idx: 109, name: 'Neill House', colors: { ...C, sun: SR }, win: { ...WIN, A, BW, AD: { w: 1.7, h: 2.7, type: 'door', shape: 'arch', leaves: 2, glass: .45, panes: [2, 3], color: 'door', frame: 'trim', transom: .8, surround: { w: .14, out: .04, mat: 'paint' } } },
  masses: [
    { id: 'main', poly: [[-17.6, -6.4], [14, -6.4], [14, 6.4], [-17.6, 6.4]], top: E0, wall: { mat: 'brick', color: 'wall' }, cornice: COR, roof: { type: 'none' }, faces: {
      0: { rows: [...cols([2.2, 5.6, 9, 12.4, 15.8], Z.slice(0, 1)), ...cols([2.2, 5.6, 9, 12.4, 15.8, 19.2, 22.6, 26, 29.4], Z.slice(1)), ...cols([5.6, 9, 12.4, 15.8], [.45], 'Wb')] },
      1: { rows: cols([2.5, 6.4, 10.3], Z.slice(2)) }, 
      2: { rows: [...cols(fr, Z), ...cols(fr.slice(0, 6), [.45], 'Wb')], items: [{ win: 'S', u: 2.8, z: 4.3 }, { win: 'S', u: 29.1, z: 4.3 }, { win: 'SD', u: 2.8, z: .6 }, { win: 'SD', u: 29.1, z: .8 }] },
      3: { rows: cols([2.3, 10.4], Z), items: [{ win: 'SD', u: 6.35, z: 2.25 }] } } },
    { id: 'sunb', poly: [[13.9, -4.8], [18.35, -4.8], [18.35, 5.35], [13.9, 5.35]], top: 2.1, wall: { mat: 'brick', color: 'wall' }, bands: [{ z: 1.85, h: .25, out: .06, color: '#8f8a80', mat: 'concrete' }], roof: { type: 'none' }, faces: { 0: { items: [{ win: 'A', u: 2.3, z: -.75 }] }, 1: { rows: cols([1.9, 8.2], [-.75], 'A'), items: [{ win: 'AD', u: 5.05, z: -1 }] }, 2: { items: [{ win: 'A', u: 2.1, z: -.75 }] }, 3: { hide: true } } },
    { id: 'sun', poly: [[13.9, -4.75], [18.3, -4.75], [18.3, 5.3], [13.9, 5.3]], z0: 2.05, top: 8.35, wall: { mat: 'paint', color: 'sun' }, cornice: { h: .7, out: .32, color: 'sun', mat: 'paint' }, roof: { type: 'flat', parapet: 0, mat: 'membrane', color: '#c3c4c4', cap: 'sun', capH: .04, capOut: .3 }, faces: { 0: { rows: cols([2.35], [3, 5.85], 'BW') }, 1: { rows: cols([1.8, 5.03, 8.25], [3, 5.85], 'BW') }, 2: { rows: cols([2.05], [3, 5.85], 'BW') }, 3: { hide: true } } }
  ],
  extra(k) {
    ridgeRoof(k, [[-17.6, -6.4], [14, -6.4]], [[-17.6, 0], [14, 0]], [[-17.6, 6.4], [14, 6.4]], E0, 2.95);
    const N = k.on('main', 2), S = k.on('main', 0), e = k.on('main', 1), w = k.on('main', 3), s = k.on('sun', 1);
    gable(k, e, 0, 12.8, E0, 2.95, 0, { fan: 'louver', o: .37 }); gable(k, w, 0, 12.8, E0, 2.95, 0, { fan: 'louver', o: .37 });
    stairBay(k, N, 2.8, .6, E0); stairBay(k, N, 29.1, .8, E0); smallCase(k, w, 6.35, 2.25);
    for (const [f, a, b] of [[S, 0, 31.6], [N, 0, 2.2], [N, 3.4, 28.5], [N, 29.7, 31.6]]) f.slab((a + b) / 2, 2.35, b - a, .2, 0, .04, { mat: 'concrete', color: '#8b857b' });
    stack(k, -13.1, .15, 1.4, 2.9, 15.2); stack(k, 9.2, .3, 1.8, 3.4, 15.5);
    // sunroom frame
    const O = { mat: 'paint', color: 'sun' }; s.pilasters({ u: [.24, 3.42, 6.64, 9.81], z0: 2.1, z1: 7.65, r: .23, out: .14, ...O }); for (const i of [0, 2]) { const f = k.on('sun', i); f.pilasters({ u: i ? [.24, 3.8] : [.6, 4.16], z0: 2.1, z1: 7.65, r: .23, out: .14, ...O }); }
    s.text('NEILL', 5.03, 5.32, .24, { color: 'letter', font: '500 100px Georgia,serif', w: 1.35 }); s.text('HOUSE', 5.03, 4.92, .24, { color: 'letter', font: '500 100px Georgia,serif', w: 1.35 });
    const b = k.on('sunb', 1); b.text('22', 6.45, 1.35, .32, { color: '#e8e6e0' }); for (const u of [3.75, 6.35]) lantern(k, b, u, .95); b.steps({ u: 5.05, w: 2.4, z: -1, rise: .2, landing: 1.2 });
  }
};
