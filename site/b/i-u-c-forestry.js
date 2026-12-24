// IUC Forestry, 1976. Design: ref/C/i-u-c-forestry/sheet.md
// tower with chamfered corners and a stepped top: P(d,t) -> plan, d = distance from the slab wall, t = across; prof = [[d,z],...] top of the brick
const tower = (k, P, w, D, ch, prof, z0, { cope = 'cope', glass = '#aab6b3' } = {}) => {
  const W = k.opt({ mat: 'brick', color: 'wall' }), C = k.opt({ mat: 'metal', color: cope }), R = k.opt({ mat: 'seam', color: glass }), H = d => { if (d <= prof[0][0]) return prof[0][1]; for (let i = 1; i < prof.length; i++) if (d <= prof[i][0]) { const [a, y] = prof[i - 1], [b, z] = prof[i]; return y + (z - y) * (d - a) / (b - a); } return prof[prof.length - 1][1]; };
  const ol = (w, D, c) => [[-.6, -w], [D - c, -w], [D, -w + c], [D, w - c], [D - c, w], [-.6, w]], O = ol(w, D, ch), I = ol(w - .3, D - .3, ch - .12), o = P(0, 0), x = P(1, 0), y = P(0, 1), ccw = (x[0] - o[0]) * (y[1] - o[1]) - (x[1] - o[1]) * (y[0] - o[0]) > 0, mix = (a, b, s) => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s];
  for (let i = 0; i < 5; i++) { const a = O[i], b = O[i + 1], S = [0, 1]; for (const [d] of prof) { const s = (d - a[0]) / (b[0] - a[0] || 1e9); if (s > .001 && s < .999) S.push(s); } S.sort((p, q) => p - q);
    for (let j = 0; j + 1 < S.length; j++) { let p = mix(a, b, S[j]), q = mix(a, b, S[j + 1]), u = mix(I[i], I[i + 1], S[j]), v = mix(I[i], I[i + 1], S[j + 1]); if (!ccw) { [p, q] = [q, p]; [u, v] = [v, u]; } const hp = H(p[0]), hq = H(q[0]), V = (r, z) => [...P(...r), z]; k.q4(V(p, z0), V(q, z0), V(q, hq), V(p, hp), W); k.q4(V(v, hq - .5), V(u, hp - .5), V(u, hp), V(v, hq), W); k.hexa([V(p, hp - .02), V(q, hq - .02), V(v, hq - .02), V(u, hp - .02), V(p, hp + .1), V(q, hq + .1), V(v, hq + .1), V(u, hp + .1)], C); } }
  const B = [-.6, ...[...prof.map(p => p[0]), D - ch - .1].filter(d => d > -.6 && d < D - .3).sort((p, q) => p - q), D - .3], hw = d => w - .3 - Math.max(0, d - (D - ch - .1)) * 1.15; for (let i = 0; i + 1 < B.length; i++) { const h = d => H(d) - .4, q = [[B[i], -hw(B[i])], [B[i + 1], -hw(B[i + 1])], [B[i + 1], hw(B[i + 1])], [B[i], hw(B[i])]].map(r => [...P(...r), h(r[0])]); if (!ccw) q.reverse(); k.q4(...q, R); }
};
const rect = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]], R = (win, at, z = [2.3, 6.4, 10.2]) => ({ rows: z.map(q => ({ win, z: q, at })) }), flat = (p, o) => ({ type: 'flat', parapet: p, thick: .4, cap: 'cope', capMat: 'copper', ...o });
export default {
  idx: 76, name: 'I.U.C. Forestry',
  colors: { wall: '#6b4438', trim: '#8d8a86', frame: '#43392f', cope: '#8fae9e', siding: '#4c4944', conc: '#8d8a86' },
  win: { A: { w: 4.1, h: 1.7, type: 'curtain', panes: [4, 1], depth: .2, fin: .05 }, B: { w: 3.9, h: 1.7, type: 'curtain', panes: [4, 1], depth: .2, fin: .05 }, C: { w: 5, h: 1.7, type: 'curtain', panes: [5, 1], depth: .2, fin: .05 }, S: { w: 1.25, h: 1.8, type: 'curtain', panes: [1, 1], depth: .2 }, dock: { w: 2.4, h: 2.5, type: 'louver', color: '#4a3f3c', frame: '#5d4f4a', depth: .15 }, D: { w: 1, h: 2.4, type: 'door', color: '#3d3330', flush: true, depth: .15 }, LV: { w: 3, h: 1.7, type: 'louver', frame: '#3a3834', depth: .06 } },
  masses: [
    { id: 'west', poly: rect(-20.52, -8.06, -10.3, 8.28), top: 14.3, roof: flat(1), faces: { 0: R('A', [2.7, 7.6]), 1: { hide: true }, 2: R('A', [2.5, 7.4]), 3: R('B', [3, 8.2, 13.3]) } },
    { id: 'east', poly: rect(10.4, -8.03, 20.53, 8.32), top: 14.3, roof: flat(1), faces: { 0: R('B', [2.7, 7.6]), 1: R('B', [3, 8.2, 13.3]), 2: R('A', [2.5, 7.4]), 3: { hide: true } } },
    { id: 'mid', poly: rect(-10.35, -8.05, 10.45, 8.3), top: 15.35, roof: flat(.05), faces: { 0: R('C', [7.4, 13.8], [6, 10]), 1: {}, 2: R('C', [7, 13.4]), 3: {} } },
    { id: 'sw', poly: rect(-10.42, -8.07, -5.7, 8.32), z0: 13, top: 17.65, roof: flat(.35) }, { id: 'se', poly: rect(5.6, -8.07, 10.5, 8.34), z0: 13, top: 17.65, roof: flat(.35) },
    { id: 'pw', poly: rect(-14.9, -5.1, -10.3, 5.2), z0: 13, top: 17.5, wall: { mat: 'siding', color: 'siding' }, roof: { type: 'flat', parapet: .15, cap: 'siding' }, faces: { 3: { rows: [{ win: 'LV', z: 14.2, n: 3 }] }, 0: { rows: [{ win: 'LV', z: 14.2, n: 1 }] } } },
    { id: 'pw2', poly: rect(-12.95, -3.6, -8.7, 4.1), z0: 17, top: 19.95, wall: { mat: 'siding', color: 'siding' }, roof: { type: 'flat', parapet: .1, cap: 'siding' } },
    { id: 'pe', poly: rect(10.3, -5.1, 14.8, 5.1), z0: 13, top: 17.6, wall: { mat: 'siding', color: 'siding' }, roof: { type: 'flat', parapet: .25, cap: 'siding' }, faces: { 1: { rows: [{ win: 'LV', z: 14.2, n: 2 }] } } },
    ...[[-6.3, 0], [.25, 6.4]].map(([a, b], i) => ({ id: 'g' + i, poly: rect(-5.65, a, 5.55, b), z0: 15, top: 15.4, wall: { mat: 'panel', color: '#d4dcdb' }, roof: { type: 'gable', axis: 'x', h: 1.75, mat: 'panel', color: '#cfdad9', thick: .05 } })),
    { id: 'dock', poly: rect(-6.45, -11.25, 6.6, -8), top: 5.4, base: { h: 1.3, mat: 'concrete', color: 'conc' }, roof: flat(.12), faces: { 0: { items: [{ win: 'S', u: 2.45, z: 2.2 }, { win: 'S', u: 5.4, z: 2.2 }, { win: 'dock', u: 8.8, z: 1.5 }, { win: 'D', u: .95, z: 1.5 }, { win: 'D', u: 11.9, z: 1.5 }] } } }
  ],
  extra(k) {
    const F = [[-.1, 17.7], [.3, 17.7], [2.9, 15.7], [5.1, 15.55]];
    for (const [x, w, D] of [[-8.35, 2, 5.05], [8.65, 1.98, 4.8]]) tower(k, (d, t) => [x + t, -8.05 - d], w, D, 1.05, F, -2); for (const x of [-8.55, 8.6]) tower(k, (d, t) => [x + t, 8.3 + d], 1.95, 4, .6, [[-.1, 17.6], [.2, 17.5], [2.2, 15.6], [4, 15.5]], -3);
    // greenhouse frame standing behind the front parapet, small plant
    const p = { mat: 'metal', color: '#b7bdba', fine: true }; for (let x = -5; x <= 5.1; x += 1.25) k.beam([x, -7.4, 15.3], [x, -7.4, 16.3], .05, .05, p); for (const z of [15.8, 16.3]) k.beam([-5.2, -7.4, z], [5.2, -7.4, z], .05, .05, p);
    k.box(-14.7, -2.2, 17.4, .9, 1.2, 4, { mat: 'metal', color: '#6b6965' }); k.hvac(-17.5, 0, 13.3, 1.9, 5, 1.2); k.hvac(-7, 3, 17.3, 1.6, 2, 1.9);
    // canopied metal steps to the two dock doors
    const d = k.on('dock', 0), rust = { mat: 'metal', color: '#4b3a33' }; for (const u of [.95, 11.9]) { d.slab(u, 1.38, 1.3, .08, 0, 1, rust); for (let i = 0; i < 7; i++) d.slab(u, 1.38 - (i + 1) * .19, 1.2, .05, 1 + i * .27, 1.28 + i * .27, rust); for (const s of [-.6, .6]) { k.beam(d.p(u + s, 1.38, 1), d.p(u + s, 0, 2.95), .05, .2, rust); k.beam(d.p(u + s, 2.4, .05), d.p(u + s, 2.4, 1), .045, .045, rust); k.beam(d.p(u + s, 2.4, 1), d.p(u + s, 1.05, 2.95), .045, .045, rust); for (const [a, z] of [[1, 1.4], [2.95, 0]]) k.beam(d.p(u + s, z, a), d.p(u + s, z + 1.05, a), .045, .045, rust); } }
    d.slab(8.8, .75, 2.7, .35, 0, .18, { mat: 'paint', color: '#23211f' }); k.on('west', 0).text('28', 1, 5, .4, { color: '#ddd8cc' }); k.on('mid', 0).lamp(3.6, 9.2);
  }
};
