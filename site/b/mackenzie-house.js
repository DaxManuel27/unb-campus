// MacKenzie House, 1965, Larson & Larson. Sheet: ref/E/mackenzie-house/sheet.md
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
const E0 = 10.95, Z = [2.9, 5.85, 8.75], B = .1, ct = [2.2, 5.3, 8.4, 11.5, 14.6];
const roofW = { type: 'gable', axis: 'y', h: 1.4, ridge: -1.9, over: .15, mat: 'shingle' };
export default {
  idx: 71, name: 'MacKenzie House', colors: C, win: { ...WIN, L: { w: 1.5, h: 1.9, panes: [4, 2], fw: .1, frame: 'trim', surround: SUR, sill: SILL } },
  masses: [
    { id: 'main', poly: [[-10.5, 12.4], [-10.7, -16.4], [18.4, -16.4], [18.4, -3.25], [1.85, -3.3], [1.85, 12.4]], top: E0, wall: { mat: 'brick', color: 'wall' }, cornice: COR, roof: { type: 'none' }, faces: {
      0: { rows: [...cols([1.6, 4.7, 7.9, 11.1, 14.3], Z), ...cols([1.6, 4.7], [B], 'Wb')] },
      1: { rows: [...cols([11.3, 13.6, 16.8, 24.1, 27.1], Z), ...cols([13.6, 16.8, 24.1, 27.1], [B], 'Wb')], items: [{ win: 'S', u: 19.75, z: 4.8 }, { win: 'SD', u: 19.75, z: .2 }] },
      2: { rows: [...cols([2.4, 6.55, 10.7], Z), ...cols([2.4, 6.55, 10.7], [B - .3], 'Wb')] },
      3: { rows: [...cols(ct, Z), ...cols(ct, [B - .2], 'Wb')] },
      4: { rows: [...cols([1.7, 4.4, 7.4, 10.4], Z), ...cols([1.7, 4.4, 7.4, 10.4], [B - .3], 'Wb')], items: [{ win: 'S', u: 13.7, z: 4.8 }, { win: 'SD', u: 13.7, z: 0 }] },
      5: { rows: [...cols([10], Z), ...cols([3.2], Z.slice(2))] } } },
    { id: 'se', poly: [[-8.24, -16.3], [-8.19, -23.01], [-6.95, -23.01], [-6.97, -23.65], [-5.28, -25.22], [-3, -24.92], [-1.66, -23.04], [-.49, -23.12], [-.43, -16.3]], top: 6.05, wall: { mat: 'brick', color: 'wall' }, roof: { type: 'flat', parapet: .2, mat: 'membrane', color: '#77747a', cap: 'trim', capH: .06, capOut: .06 }, faces: { 0: { rows: cols([1.8, 4.9], [3.3], 'L') }, 3: { rows: cols([1.15], [3.3], 'L') }, 4: { rows: cols([1.15], [3.3], 'L') }, 5: { rows: cols([1.15], [3.3], 'L') }, 7: { rows: cols([1.9, 4.9], [3.3], 'L') }, 8: { hide: true } } },
    { id: 'nw1', poly: [[-6.1, 24.5], [-6, 12.2], [1.85, 12.2], [1.85, 24.5]], top: 6.15, wall: { mat: 'brick', color: 'wall' }, bands: [{ z: 5.8, h: .33, out: .14, color: 'trim', mat: 'paint' }], roof: roofW, faces: { 0: { rows: [...cols([1.7, 4.7, 7.7, 10.5], [3])] }, 2: { rows: [...cols([1.8, 4.8, 7.8, 10.6], [3]), ...cols([1.8, 4.8, 7.8, 10.6], [-.3], 'Wb')] }, 1: { hide: true }, 3: { hide: true } } },
    { id: 'nw2', poly: [[-6.1, 34.4], [-6.1, 24.45], [1.85, 24.45], [1.85, 34.4]], top: 5.9, wall: { mat: 'brick', color: 'wall' }, bands: [{ z: 5.55, h: .33, out: .14, color: 'trim', mat: 'paint' }], roof: { ...roofW, over: .12 }, faces: { 0: { rows: cols([1.7, 4.8, 7.9], [3]) }, 2: { rows: [...cols([1.8, 4.9, 8], [3]), ...cols([1.8, 4.9, 8], [-.3], 'Wb')] }, 1: { hide: true } } }
  ],
  extra(k) {
    ridgeRoof(k, [[-10.5, 12.4], [-10.7, -16.4], [18.4, -16.4]], [[-4.3, 6.7], [-4.3, -9.9], [18.4, -9.85]], [[1.85, 12.4], [1.85, -3.3], [18.4, -3.25]], E0, 2.68, true);
    const f = k.on('main', 0), g = k.on('main', 1), xy = p => p.slice(0, 2);
    // projecting corner block with the entrance pediment (SW) and a second pediment to the SE
    k.mass({ id: 'bay', poly: [[-11.05, -3.9], [-11.05, -16.75], [-.15, -16.75], [-.15, -16], [-10.3, -16], [-10.3, -3.9]], top: E0, wall: { mat: 'brick', color: 'wall' }, cornice: { ...COR, faces: [0, 1, 2, 5] }, roof: { type: 'none' }, faces: { 0: { rows: [...cols([2.5, 6.1, 9.7], Z.slice(1)), ...cols([2.5, 9.7], Z.slice(0, 1))], items: [{ win: 'MD', u: 6.1, z: 2.05 }] }, 1: { rows: cols([6.75], [8.75]), items: [{ win: 'W', u: 6.75, z: 6.35 }] }, 3: { hide: true }, 4: { hide: true } } });
    const F = k.on('bay', 0), G = k.on('bay', 1); gable(k, F, 0, 12.35, E0, 2.72, 0, { um: 6.1, fan: true, back: 6.9, eb: -.2, col: '#dcd6c8', mat: 'paint' }); gable(k, G, 3.1, 10.9, E0, 1.75, 0, { um: 7, back: 4.6, eb: -.2, col: '#dcd6c8', mat: 'paint' });
    doorCase(k, F, 6.1, 2.05, 0, { name: 'MᶜKENZIE' }); lantern(k, F, 4.1, 4.5); lantern(k, F, 8.1, 4.5); F.slab(8.2, 3.5, .5, .4, 0, .03, { mat: 'metal', color: '#3a332c' }); F.text('43', 8.25, 5.35, .4, { color: '#e8e6e0' });
    F.slab(6.1, .3, 4, 1.65, 0, 1.3, { mat: 'stone', color: '#b3aea4' }); plinth(F, 0, 12.85, 2.2); plinth(k.on('se', 0), 0, 6.7, 2.4); plinth(k.on('se', 3), 0, 2.3, 2.4); plinth(k.on('se', 4), 0, 2.3, 2.2);
    for (const i of [1, 2, 3, 4]) { const m = k.on('main', i); m.slab(m.len / 2, 2.1, m.len, .18, 0, .04, { mat: 'brick', color: '#6f372d' }); }
    gable(k, k.on('main', 2), 0, 13.15, E0, 2.68, 0, { um: 6.55, fan: 'louver' }); stairBay(k, g, 19.75, .2, E0, { h: 1.05, hw: 1.5, back: 2.5 }); stairBay(k, k.on('main', 4), 13.7, 0, E0, { h: 1.05, hw: 1.5, back: 2.5 });
    k.box(-2.1, 23.6, 5, 7.9, 1.1, 2.72, { mat: 'brick', color: 'wall' }); k.box(-2.1, 23.6, 7.7, 8.05, 1.25, .1, { mat: 'concrete', color: 'base' });
    stack(k, -4.25, -11.45, 2.9, 1.3, 15.2); k.chimney(-3.2, -1.2, 12.6, 1, 1, 1.6, { color: 'stack' });
  }
};
