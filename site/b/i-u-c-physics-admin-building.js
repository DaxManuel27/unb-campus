// IUC Physics & Administration, 1976, with the observatory dome of 1981. Design: ref/C/i-u-c-physics-admin-building/sheet.md
// tower with chamfered corners and a stepped top: P(d,t) -> plan, d = distance from the slab wall, t = across; prof = [[d,z],...] top of the brick
const tower = (k, P, w, D, ch, prof, z0, { cope = 'cope', glass = '#aab6b3' } = {}) => {
  const W = k.opt({ mat: 'brick', color: 'wall' }), C = k.opt({ mat: 'metal', color: cope }), R = k.opt({ mat: 'seam', color: glass }), H = d => { if (d <= prof[0][0]) return prof[0][1]; for (let i = 1; i < prof.length; i++) if (d <= prof[i][0]) { const [a, y] = prof[i - 1], [b, z] = prof[i]; return y + (z - y) * (d - a) / (b - a); } return prof[prof.length - 1][1]; };
  const ol = (w, D, c) => [[-.6, -w], [D - c, -w], [D, -w + c], [D, w - c], [D - c, w], [-.6, w]], O = ol(w, D, ch), I = ol(w - .3, D - .3, ch - .12), o = P(0, 0), x = P(1, 0), y = P(0, 1), ccw = (x[0] - o[0]) * (y[1] - o[1]) - (x[1] - o[1]) * (y[0] - o[0]) > 0, mix = (a, b, s) => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s];
  for (let i = 0; i < 5; i++) { const a = O[i], b = O[i + 1], S = [0, 1]; for (const [d] of prof) { const s = (d - a[0]) / (b[0] - a[0] || 1e9); if (s > .001 && s < .999) S.push(s); } S.sort((p, q) => p - q);
    for (let j = 0; j + 1 < S.length; j++) { let p = mix(a, b, S[j]), q = mix(a, b, S[j + 1]), u = mix(I[i], I[i + 1], S[j]), v = mix(I[i], I[i + 1], S[j + 1]); if (!ccw) { [p, q] = [q, p]; [u, v] = [v, u]; } const hp = H(p[0]), hq = H(q[0]), V = (r, z) => [...P(...r), z]; k.q4(V(p, z0), V(q, z0), V(q, hq), V(p, hp), W); k.q4(V(v, hq - .5), V(u, hp - .5), V(u, hp), V(v, hq), W); k.hexa([V(p, hp - .02), V(q, hq - .02), V(v, hq - .02), V(u, hp - .02), V(p, hp + .1), V(q, hq + .1), V(v, hq + .1), V(u, hp + .1)], C); } }
  const B = [-.6, ...[...prof.map(p => p[0]), D - ch - .1].filter(d => d > -.6 && d < D - .3).sort((p, q) => p - q), D - .3], hw = d => w - .3 - Math.max(0, d - (D - ch - .1)) * 1.15; for (let i = 0; i + 1 < B.length; i++) { const h = d => H(d) - .4, q = [[B[i], -hw(B[i])], [B[i + 1], -hw(B[i + 1])], [B[i + 1], hw(B[i + 1])], [B[i], hw(B[i])]].map(r => [...P(...r), h(r[0])]); if (!ccw) q.reverse(); k.q4(...q, R); }
};
const rect = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]], L = 57.35, up = at => [{ win: 'A', z: 5.35, at }, { win: 'A', z: 8.9, at }], F7 = Array.from({ length: 7 }, (_, k) => 1.95 + 3.05 * k);
const E = [1.7, 4.8, 7.9, 15.85, 18.9, 21.95, 25, 33.85, 36.9, 39.95, 49.6, 52.65, 55.7], WW = [1.7, 4.8, 7.8, 15.4, 18.45, 21.5, 24.55, 32.3, 35.35, 38.4, 41.2, 49, 52.1, 55.2];
const spine = (id, y0, y1) => ({ id, poly: rect(-11.5, y0 + .06, 10.7, y1 - .06), z0: 11.8, top: 16.15, wall: { mat: 'sidingv', color: 'siding' }, roof: { type: 'flat', parapet: .38, cap: 'cope' } }), spineW = (id, y0, y1) => ({ id, poly: rect(-8.4, y0 - .75, 7.9, y1 + .75), z0: 11.8, top: 16.1, wall: { mat: 'sidingv', color: 'siding' }, roof: { type: 'flat', parapet: .35, cap: 'cope' }, faces: { 0: { rows: [{ win: 'LV', z: 13, at: [4.2, 12] }] }, 2: { rows: [{ win: 'LV', z: 13, at: [4.2, 12] }] } } });
const SP = [[-18.95, -14.65], [-2.65, 1.75], [14.75, 18.95]];
export default {
  idx: 43, name: 'I.U.C. Physics & Administration', also: [1429],
  colors: { wall: '#855343', trim: '#a39c92', frame: '#4a3f36', cope: '#b9c4b8', siding: '#8a7f6e', white: '#e6e6e0', span: '#696151' },
  win: { A: { w: 2.35, h: 1.75, type: 'curtain', panes: [2, 1], depth: .2, fin: .05 }, N: { w: 1.4, h: 1.75, type: 'curtain', panes: [1, 1], depth: .2, fin: .05 }, T: { w: 2.45, h: 5.6, type: 'curtain', panes: [2, 3], spandrel: [1], spandrelColor: '#544d41', depth: .2, fin: .05 }, TN: { w: 1.4, h: 5.6, type: 'curtain', panes: [1, 3], spandrel: [1], spandrelColor: '#544d41', depth: .2, fin: .05 }, D: { w: 1, h: 2.3, type: 'door', color: '#c9c6bb', flush: true, depth: .2 }, AD: { w: 1.1, h: 2.3, type: 'door', glass: .98, color: 'frame', depth: .2 }, LV: { w: 3.2, h: 1.9, type: 'louver', frame: '#6f675a', depth: .08 } },
  masses: [
    { id: 'slab', poly: rect(-11.6, -28.9, 10.75, 28.45), z0: -5, top: 12.6, roof: { type: 'flat', parapet: .55, cap: 'cope' }, faces: {
      0: { rows: [{ win: 'A', z: 5.35, at: F7.filter((_, i) => i !== 4) }, { win: 'A', z: 8.9, at: F7 }], items: [{ win: 'D', u: 14.15, z: 3.52 }] },
      1: { rows: [...up(E), { win: 'N', z: 5.35, at: [42.6] }, { win: 'N', z: 8.9, at: [42.6] }, { win: 'T', z: -2.2, at: [36.9, 39.95, 49.6, 52.65, 55.7] }, { win: 'TN', z: -2.2, at: [42.6] }] },
      2: { rows: [...up(F7), { win: 'T', z: -2.2, at: F7 }] }, 3: { rows: [...up(WW), { win: 'T', z: -2.2, at: [1.7, 4.8, 7.8] }] } } },
    ...SP.map(([a, b], i) => spine('s' + i, a, b)), ...SP.map(([a, b], i) => spineW('w' + i, a, b)),
    { id: 'annex', poly: [[10.6, 1.9], [17.9, 1.9], [20.66, 4.91], [18.87, 6.6], [10.6, 6.55]], z0: -5, top: 4.5, roof: { type: 'flat', parapet: .25, cap: '#d8d6cd' }, faces: { 0: { items: [{ win: 'AD', u: 5.6, z: .05 }] } } }
  ],
  extra(k) {
    const br = { mat: 'metal', color: '#4a3f36', fine: true }, bar = (f, u, z, w) => f.slab(u, z, w - .1, .06, -.2, -.13, br);
    for (const [i, at] of [[0, F7], [1, E], [2, F7], [3, WW]]) { const f = k.on('slab', i); for (const u of at) for (const z of [5.35, 8.9]) if (i || z > 6 || Math.abs(u - 14.15) > .1) bar(f, u, z + .45, 2.35); }
    for (const [i, at] of [[1, [36.9, 39.95, 49.6, 52.65, 55.7]], [2, F7], [3, [1.7, 4.8, 7.8]]]) for (const u of at) { bar(k.on('slab', i), u, -1.75, 2.45); bar(k.on('slab', i), u, 1.95, 2.45); }
    // six towers
    for (const [y, w] of [[-16.75, 2], [-.45, 2.05], [16.85, 1.95]]) { tower(k, (d, t) => [10.8 + d, y + t], w, 3.6, .9, [[-.1, 16.15], [.6, 16.05], [2.5, 14.5], [3.6, 14.45]], -5); tower(k, (d, t) => [-11.6 - d, y + t], w, 3.55, .9, [[-.1, 16.15], [.5, 16.05], [2, 14.45], [3.55, 14.4]], -5); }
    // observatory dome
    const wh = { mat: 'paint', color: 'white' }, [X, Y] = [4.4, -9.2]; k.cyl(X, Y, 12, 1.5, 4.6, { ...wh, seg: 32 }); k.cyl(X, Y, 16.55, 1.6, .18, { ...wh, color: '#d2d2cb', seg: 32 }); k.cyl(X, Y, 14.3, 1.53, .07, { ...wh, color: '#c9c9c2', seg: 32 }); k.lathe(X, Y, 16.7, Array.from({ length: 11 }, (_, i) => [1.5 * Math.cos(i / 10 * Math.PI / 2), 1.5 * Math.sin(i / 10 * Math.PI / 2)]), { ...wh, seg: 32 });
    for (let i = 0; i < 10; i++) { const p = a => [X + 1.53 * Math.cos(a), Y, 16.72 + 1.53 * Math.sin(a)], a = p(i * .17), b = p((i + 1) * .17); k.beam(a, b, .7, .05, { mat: 'paint', color: '#b9bbb8' }); for (const s of [-.37, .37]) k.beam([a[0], Y + s, a[2]], [b[0], Y + s, b[2]], .05, .12, { mat: 'paint', color: '#8f9391' }); }
    // plant, stack, guard rail on the south spine
    k.hvac(4, 5, 12, 2.9, 2.6, 2.3); k.hvac(7.7, 5, 12, 1.7, 2.2, 1.2); k.hvac(-7, 5, 12, 1.8, 2.4, 1.1); k.hvac(-7.6, -12, 12, 4, 2.2, 1.85); k.box(6.6, -16.5, 15.7, 2.6, 2.4, 1.9, { mat: 'metal', color: '#8f8a7e' }); k.cyl(3.2, -4.2, 12, .05, 6.4, { mat: 'metal', color: '#c9cbca' });
    const pr = { mat: 'metal', color: '#7b8183' }, pts = [[4, -18.8, 16.2], [11.2, -18.6, 16.2], [13.4, -18.6, 14.6], [13.4, -14.9, 14.6], [11.2, -14.9, 16.2], [4, -14.8, 16.2]]; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[i + 1]; k.beam(a, [a[0], a[1], a[2] + 1.05], .05, .05, pr); if (b) for (const h of [.55, 1.05]) k.beam([a[0], a[1], a[2] + h], [b[0], b[1], b[2] + h], .05, .05, pr); }
    k.hvac(13.2, 4, 4.25, 1.6, 1.3, .9);
    // hand rail down the bank beside the annex
    const g = (x, y) => k.ground(x, y); for (let y = 7; y < 14; y += 1.4) { const a = [13.3, y, g(13.3, y)], b = [13.3, y + 1.4, g(13.3, y + 1.4)]; k.beam(a, [a[0], a[1], a[2] + 1], .05, .05, { mat: 'metal', color: '#1c1c1e' }); for (const h of [.5, 1]) k.beam([a[0], a[1], a[2] + h], [b[0], b[1], b[2] + h], .05, .05, { mat: 'metal', color: '#1c1c1e' }); }
  }
};
