// Biopass: glazed greenhouse corridor between Bailey Hall and IUC Physics. Design: ref/C/biopass/sheet.md
const PATH = [[.98, -14.5], [-1.93, 2.13], [.98, 24.6]], SEC = [[1.9, 2.1], [1.82, 2.45], [1.62, 2.8], [1.3, 3.15], [.8, 3.55], [.2, 3.95]], ALU = { mat: 'metal', color: 'alu' };
export default {
  idx: 496, name: 'Biopass', colors: { wall: '#684338', conc: '#9a948a', alu: '#aab3b4', roof: '#cbd5d6', frame: '#aab3b4' }, masses: [],
  extra(k) {
    // stations along the bent centre line, each with its (mitred) sideways vector
    const dir = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]; }, D = [dir(PATH[0], PATH[1]), dir(PATH[1], PATH[2])], right = d => [d[1], -d[0]], r0 = right(D[0]), r1 = right(D[1]), c = 1 + r0[0] * r1[0] + r0[1] * r1[1], mit = [(r0[0] + r1[0]) / c, (r0[1] + r1[1]) / c], S = [];
    D.forEach((d, j) => { const n = Math.round(d[2] / .95); for (let i = j ? 1 : 0; i <= n; i++) S.push({ x: PATH[j][0] + d[0] * d[2] * i / n, y: PATH[j][1] + d[1] * d[2] * i / n, r: !j && i === n ? mit : right(d) }); });
    const P = (s, o, z) => [s.x + s.r[0] * o, s.y + s.r[1] * o, z], glassAt = PATH[1], door = S.findIndex((s, i) => s.y > glassAt[1] && Math.hypot(s.x - glassAt[0], s.y - glassAt[1]) > 12.2), roof = { mat: 'membrane', color: 'roof' };
    for (let i = 0; i + 1 < S.length; i++) { const a = S[i], b = S[i + 1];
      for (const e of [1, -1]) { const isDoor = e > 0 && (i === door || i === door + 1), Q = (o0, z0, o1, z1, o) => e > 0 ? k.quad(P(a, o0, z0), P(b, o0, z0), P(b, o1, z1), P(a, o1, z1), o) : k.quad(P(b, -o0, z0), P(a, -o0, z0), P(a, -o1, z1), P(b, -o1, z1), o);
        if (!isDoor) { Q(1.95, -1.6, 1.95, .95, { mat: 'brick', color: 'wall' }); Q(1.95, -1.6, 1.97, -.12 + Math.max(k.ground(a.x, a.y), -.4) * .5, { mat: 'concrete', color: 'conc' }); Q(2.02, .93, 2.02, 1.05, { mat: 'concrete', color: 'conc' }); Q(2.02, 1.05, 1.8, 1.06, { mat: 'concrete', color: 'conc' });
          const [p, q] = e > 0 ? [a, b] : [b, a], w = Math.hypot(P(q, e * 1.9, 0)[0] - P(p, e * 1.9, 0)[0], P(q, e * 1.9, 0)[1] - P(p, e * 1.9, 0)[1]), G = Object.assign((u, v) => { const A = P(p, e * 1.9, 1.05), B = P(q, e * 1.9, 1.05), t = u / w; return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, 1.05 + v]; }, { n: [a.r[0] * e, a.r[1] * e, 0] }); k.glass(G, w, 1.05, [[0, 0], [w, 0], [w, 1.05], [0, 1.05]], { frame: '#aab3b4', tint: '#3f5a40' }); k.beam(P(a, e * 1.92, 1.05), P(a, e * 1.92, 2.12), .07, .07, ALU); }
        for (let j = 0; j + 1 < SEC.length; j++) { Q(SEC[j][0], SEC[j][1], SEC[j + 1][0], SEC[j + 1][1], roof); k.beam(P(a, e * SEC[j][0], SEC[j][1] + .02), P(a, e * SEC[j + 1][0], SEC[j + 1][1] + .02), .05, .05, { ...ALU, fine: true }); }
        k.beam(P(a, e * 1.93, 2.1), P(b, e * 1.93, 2.1), .08, .08, ALU); k.beam(P(a, e * 1.3, 3.18), P(b, e * 1.3, 3.18), .05, .05, ALU); }
      k.quad(P(a, .24, 3.96), P(b, .24, 3.96), P(b, 0, 4.04), P(a, 0, 4.04), ALU); k.quad(P(b, -.24, 3.96), P(a, -.24, 3.96), P(a, 0, 4.04), P(b, 0, 4.04), ALU); }
    // door with sidelight, its white frame rises through the eave
    const a = S[door], b = S[door + 2], A = P(a, 2.06, 0), B = P(b, 2.06, 0), L = Math.hypot(B[0] - A[0], B[1] - A[1]), t = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], z = -.4, o = [t[1], -t[0]], pt = (u, v, d = 0) => [A[0] + t[0] * u + o[0] * d, A[1] + t[1] * u + o[1] * d, z + v], wh = { mat: 'paint', color: '#e6e9e8' }, slab = (u, v, w, h, d0, d1) => k.hexa([pt(u, v, d1), pt(u + w, v, d1), pt(u + w, v, d0), pt(u, v, d0), pt(u, v + h, d1), pt(u + w, v + h, d1), pt(u + w, v + h, d0), pt(u, v + h, d0)], k.opt(wh));
    const pane = (u, v, w, h) => k.glass(Object.assign((x, y) => pt(u + x, v + y, .02), { n: [...o, 0] }), w, h, [[0, 0], [w, 0], [w, h], [0, h]], { frame: '#e6e9e8' });
    for (const u of [0, 1.08, L - .1]) slab(u, -.4, .1, 3.2, -.5, .1); slab(0, 2.1, L, .14, -.5, .1); slab(0, 2.7, L, .12, -.9, .12); slab(.1, 0, .98, .95, -.05, .05); slab(1.18, 0, L - 1.28, .9, -.05, .05); pane(.1, .95, .98, 1.15); pane(1.18, .9, L - 1.28, 1.2); pane(.1, 2.24, L - .2, .46); slab(0, -.5, L, .5, -.3, .3);
    // propane tank by the annex corner
    const T = S[S.length - 5], X = P(T, 3.2, 0), g = k.ground(X[0], X[1]); k.cyl(X[0], X[1], g, .32, 1, { ...wh, seg: 16 }); k.sphere(X[0], X[1], g + 1, .32, { ...wh, half: true, squash: .5 });
  }
};
