// Harriet Irving Library, 1967, Larson & Larson. Design: ref/D/harriet-irving-library/sheet.md
const R = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const cornice = { h: .45, out: .4, color: 'trim', mat: 'paint' }, band = { z: 4.9, h: .35, out: .08, color: 'trim', mat: 'paint' }, base = { h: .25, mat: 'concrete', color: 'base' };
const strip = at => [{ win: 'S', z: 5.8, at }, { win: 'S', z: 9.9, at }];
const F15 = [2, 5.8, 9.6, 13.4, 17.2, 21], F19 = [1.6, 5.8, 9.9, 14.1, 18.2, 22.3].map(u => u + 35.7), FR = [...F15, ...F19];
const F5 = F15.map(u => u + 1), F9 = F15.map(u => u + 36.95), SIDE = [-12.8, -8.9, -5.5, 6.9, 11.1, 14.9], E1 = SIDE.map(y => y + 15.2), W3 = SIDE.map(y => 17.35 - y);
export default {
  idx: 14, name: 'Harriet Irving Library',
  colors: { wall: '#84503f', trim: '#e6e3d8', roof: '#536246', base: '#b9b4a6', frame: '#efece2', door: '#f2f2ee', iron: '#1c1c1e' },
  win: {
    S: { w: 1.36, h: 1.95, reveal: 'trim', panes: [4, 2], fw: .1, sill: { h: .15, out: .08 } },
    A: { w: 2.7, h: 3, type: 'fixed', shape: 'arch', panes: [5, 3], bar: .07, fw: .12, sill: { h: .12 }, depth: .18 },
    O: { w: 1.4, h: 1.4, type: 'fixed', shape: 'round', panes: [4, 4], bar: .045, surround: { w: .15, mat: 'paint', out: .06 } },
    G: { w: 1.4, h: 2.15, reveal: 'trim', panes: [4, 2], fw: .12, head: { h: .3, ext: .2 }, sill: { h: .15 } },
    G2: { w: 1.35, h: 2.1, reveal: 'trim', panes: [4, 2], fw: .12, head: { h: .28, ext: .18 }, sill: { h: .15 } },
    AX: { w: 1.5, h: 2.2, reveal: 'trim', panes: [4, 2], fw: .12, head: { h: .35, ext: .22 }, sill: { h: .15 } },
    T: { w: 1.3, h: 1.6, reveal: 'trim', panes: [4, 2], fw: .12, head: { h: .28, ext: .15 }, sill: { h: .15 } },
    D: { w: 1.2, h: 1.45, panes: [4, 2], fw: .08, sill: false },
    B: { w: 2.4, h: 2.1, type: 'blind', fill: { color: '#754536' }, head: { h: .3, ext: 0 }, sill: { h: .12 } }, L: { w: 1.4, h: 1.8, type: 'louver', head: { h: .28, ext: .15 } },
    door: { w: 1.1, h: 2.3, type: 'door', glass: .5, panes: [3, 3], color: 'door', surround: { w: .15, mat: 'paint' } }, flat: { w: 1.1, h: 2.2, type: 'door', color: 'door', surround: { w: .12, mat: 'paint' } },
    main: { w: 2.7, h: 2.45, type: 'door', leaves: 3, glass: 1, color: 'door', depth: .3 }, circ: { w: .74, h: .74, type: 'fixed', shape: 'round', panes: [1, 1], frame: 'door', surround: { w: .07, out: .05, mat: 'paint' } }
  },
  masses: [
    { id: 'main', poly: R(-32.4, -15.2, 27.75, 17.35), top: 12.8, base, cornice, bands: [band],
      roof: { type: 'profile', mat: 'seam', color: 'roof', profile: [[0, 0], [2.4, 5.6], [2.8, 5.6], [3.7, 3.35], [3.8, 3.3]], deck: { mat: 'gravel', color: '#8d8b84' } },
      faces: {
        0: { rows: [...strip([...F5, ...F9]), { win: 'G', z: .6, at: [5.8, 13.6, 17.4, 21.2].map(u => u + 36.95) }], items: [{ win: 'B', u: 3, z: 2.3 }, { win: 'B', u: 6.8, z: 2.3 }, { win: 'door', u: 10.5, z: 2.5 }, { win: 'door', u: 14.2, z: 1.0 }, { win: 'G2', u: 18.8, z: 1.7 }, { win: 'L', u: 22, z: 1.9 }, { win: 'flat', u: 46.75, z: .1 }, { win: { w: .9, h: 1.1, panes: [2, 2], head: { h: .2 } }, u: 46.75, z: 3.2 }] },
        1: { rows: [...strip(E1), { win: 'G2', z: .7, at: [2.4, 26.4, 30.2] }] },
        2: { rows: [{ win: 'A', z: .45, at: FR }, ...strip(FR)] },
        3: { rows: [...strip(W3), { win: 'G2', z: .7, at: W3 }] } } },
    { id: 'front', poly: R(-7.97, 15, 4.8, 21.3), top: 16.3, base, cornice, bands: [band], roof: { type: 'gable', axis: 'y', h: 1.9, over: .4, thick: .16, mat: 'seam' },
      faces: { 1: { rows: strip([4.3]), items: [{ win: 'O', u: 4.3, z: 13.8 }, { win: 'G2', u: 4.3, z: .8 }] }, 3: { rows: strip([2]), items: [{ win: 'O', u: 2, z: 13.8 }, { win: 'G2', u: 2, z: .8 }] },
        2: { rows: [...strip([2.75, 6.37, 10]), { win: 'O', z: 13.8, at: [2.75, 6.37, 10] }], items: [{ win: 'main', u: 6.37, z: .12 }] } } },
    ...[['east', R(26, -4, 31.5, 5.9), 1, 9.9], ['west', R(-35.1, -4.25, -30.5, 6.04), 3, 10.29]].map(([id, poly, f, l]) => ({ id, poly, top: 15.9, base, cornice, bands: [band], roof: { type: 'gable', axis: 'x', h: 1.6, over: .4, thick: .16, mat: 'seam' },
      faces: { [f]: { rows: [...strip([l / 2 - 1.7, l / 2 + 1.7]), { win: 'T', z: 13.4, at: [l / 2 - 1.7, l / 2 + 1.7] }, ...(f === 3 ? [{ win: 'G2', z: .9, at: [l / 2 - 1.7, l / 2 + 1.7] }] : [])] } } })),
    { id: 'annex', poly: R(27.7, -7.1, 38, 9.13), top: 4.55, base, bands: [{ z: 4.2, h: .4, out: .1, color: 'trim', mat: 'paint' }], roof: { type: 'flat', parapet: .12, thick: .4, cap: 'trim' }, faces: { 0: { rows: [{ win: 'AX', z: .7, at: [2.6, 7.6] }] }, 1: { rows: [{ win: 'AX', z: .7, at: [2, 6.1, 10.2, 14.2] }] }, 2: { rows: [{ win: 'AX', z: .7, at: [2.6, 7.6] }] } } },
    { id: 'arm', poly: R(-8.64, -26.7, 4.55, -14.6), top: 12.8, base: { ...base, h: 1.4 }, cornice: { ...cornice, faces: [1, 3] }, bands: [band], roof: { type: 'none' },
      faces: { 0: { items: [2.8, 6.3, 10].map(z => ({ win: 'G2', u: 6.9, z })) }, 1: { rows: [{ win: 'G2', z: 2.5, at: [3, 7.6] }, { win: 'G2', z: 5.8, at: [3, 7.6] }, { win: 'G2', z: 9.9, at: [3, 7.6] }] }, 3: { rows: [{ win: 'G2', z: 2.5, at: [4.5, 9.1] }, { win: 'G2', z: 5.8, at: [4.5, 9.1] }, { win: 'G2', z: 9.9, at: [4.5, 9.1] }] } } }
  ],
  extra(k) {
    const W = { mat: 'paint', color: 'trim' }, I = { mat: 'metal', color: 'iron' };
    // white panels that tie the two upper storeys together
    const tie = (id, face, us) => { const f = k.on(id, face); for (const u of us) { f.box(u, 7.75, 1.75, 2.0, .05, W); f.box(u, 11.85, 2.05, .38, .07, W); for (const [z, h] of [[5.8, 1.95], [9.75, 2.1]]) for (const s of [-1, 1]) f.box(u + s * .78, z, .2, h, .05, W); } };
    tie('main', 0, [...F5, ...F9]); tie('main', 1, E1); tie('main', 2, FR); tie('main', 3, W3); tie('front', 1, [4.3]); tie('front', 3, [2]); tie('front', 2, [2.75, 6.37, 10]); tie('east', 1, [3.25, 6.65]); tie('west', 3, [3.44, 6.85]);
    // arch rings with keystones, springing band
    const N = k.on('main', 2); for (const u of FR) { N.box(u, 3.4, .38, .6, .14, W); k.ring(N, u - 1.35, .45, k.outline({ w: 2.7, h: 3, shape: 'arch' }), .28, .025, k.opt({ mat: 'brick', color: '#7a4032' }), false, true); }
    for (const A of [F15, F19]) for (let i = 0; i <= A.length; i++) { const a = i ? A[i - 1] + 1.36 : A[0] - 1.36 - .55, b = i < A.length ? A[i] - 1.36 : A[5] + 1.9; N.box((a + b) / 2, 1.95, b - a, .15, .05, W); }
    // dormers
    const dm = (x, y, face) => k.dormer({ x, y, z: 13.15, face, w: 1.75, h: 2.05, depth: 2, win: 'D', wz: .3, roof: 'arch', rise: .42, over: .16, color: 'trim', roofColor: 'trim', roofMat: 'paint' });
    for (const u of FR) dm(27.75 - u, 17.2, '+y'); for (const u of [...F5, ...F9]) dm(u - 32.4, -15.05, '-y'); for (const y of SIDE) { dm(27.6, y, '+x'); dm(-32.25, y, '-x'); }
    for (const y of [-23.6, -19]) { dm(4.45, y, '+x'); dm(-8.54, y, '-x'); }
    // rear arm: gambrel end and steep sides
    const B = { mat: 'brick', color: 'wall' }, S = { mat: 'seam', color: 'roof' }, y0 = -26.7, xl = -8.64, xr = 4.55, n = 1.15;
    k.quad([xl, y0, 12.8], [xr, y0, 12.8], [xr - n, y0, 16.2], [xl + n, y0, 16.2], B);
    k.quad([xr, y0, 12.8], [xr, -13.6, 12.8], [xr - n, -13.6, 16.2], [xr - n, y0, 16.2], S); k.quad([xl, -13.6, 12.8], [xl, y0, 12.8], [xl + n, y0, 16.2], [xl + n, -13.6, 16.2], S); k.quad([xl + n, y0, 16.2], [xr - n, y0, 16.2], [xr - n, -12.3, 16.2], [xl + n, -12.3, 16.2], { mat: 'gravel', color: '#8d8b84' });
    const e = -26.78; k.beam([xl - .2, e, 12.6], [xl + n, e, 16.2], .3, .3, W); k.beam([xr + .2, e, 12.6], [xr - n, e, 16.2], .3, .3, W); k.beam([xl + n - .1, e, 16.2], [xr - n + .1, e, 16.2], .3, .3, W);
    const E = k.on('arm', 0); E.box(.55, 12.35, 1.5, .45, .35, W); E.box(E.len - .55, 12.35, 1.5, .45, .35, W); E.window({ win: 'G2' }, 6.9, 13.4); E.box(6.9, 13.25, 1.6, .15, .08, W); E.box(3.7, 12.3, .4, .3, .3, I);
    k.chimney(1.5, -16, 12.8, 2, 4, 5); k.chimney(.3, -26, 14, 1, .8, 3.1);
    // roof plant
    const P = { mat: 'panel', color: '#59645e' }; k.box(-17.3, 1, 16, 11.6, 16, 3.85, P); k.box(14.25, 1, 16, 11.6, 16, 3.85, P); for (const x of [-10.9, 8]) k.box(x, .7, 16, 1.5, 27.5, 1.5, P); k.box(-1.5, 8, 16, 22, 3, 3.6, P); k.box(-15.8, -6.8, 19.8, 3, 2.4, 1.7, P); k.box(14.7, -6.5, 19.8, 2.6, 2.6, 1.7, P); k.box(17.5, 7.8, 19.8, 2.5, 1.6, 1.4, P); k.box(0, .5, 16, 4.4, 2, 2.6, P); for (const [x, y, h] of [[5, 4, 8.6], [5.8, 3.2, 7]]) k.cyl(x, y, 16, .05, h, { ...I, seg: 6 });
    k.box(36, 3.5, 4.4, 1.8, 1.6, 1.3, { mat: 'panel', color: '#a3a5a4' });
    // entrance
    const F = k.on('front', 2), u0 = 6.37, ST = { mat: 'ashlar', color: 'trim' };
    for (const s of [-1, 1]) { F.box(u0 + s * 1.68, 0, .64, 3.95, .32, ST); F.box(u0 + s * 1.68, 3.6, .74, .18, .38, ST); F.box(u0 + s * 1.68, 0, .74, .35, .38, ST); }
    F.box(u0, 2.55, 2.75, 1.2, .1, ST); F.box(u0, 3.75, 4.0, .75, .34, ST); F.box(u0, 4.5, 4.5, .25, .55, ST); F.box(u0, 4.75, 3.9, .5, .16, ST);
    for (const d of [-.88, 0, .88]) k.opening({ ...F, p: (a, b, o = 0) => F.p(a, b, o + .08) }, 'circ', u0 + d, 2.78, true);
    for (const s of [-1, 1]) { const q = (t, a) => F.p(u0 + s * (2.25 - 1.6 * t), 4.75 + 1.25 * Math.sin(t * 1.45) + a, .28); for (let i = 0; i < 7; i++) { k.beam(q(i / 7, .12), q((i + 1.1) / 7, .12), .56, .26, ST); const [a, b] = [i / 7, (i + 1) / 7], z = q(a, 0)[2]; F.box(u0 + s * (2.25 - 1.6 * (a + b) / 2), 4.7, 1.6 / 7 + .01, z - 4.65, .2, ST); } k.sphere(...F.p(u0 + s * .68, 6.05, .3), .22, ST); } F.box(u0, 5.2, .35, .75, .3, ST); k.sphere(...F.p(u0, 6.1, .15), .2, ST);
    F.text('HARRIET IRVING LIBRARY', 6.37, 12.85, .5, { color: '#f2f0ea', w: 8.6, font: '600 100px Georgia,serif' });
    // shields on the white panels: field in a dark rim, pale charge
    const shield = (u, z, r, out, color) => { const q = [[-.36, .42], [.36, .42], [.36, .02], [.29, -.18], [.16, -.34], [0, -.46], [-.16, -.34], [-.29, -.18], [-.36, .02]].map(([a, b]) => F.p(u + a * r, z + b * r, out)), c = F.p(u, z, out); for (let i = 0; i < 9; i++) k.mesh([c, q[(i + 1) % 9], q[i]], { mat: 'paint', color }); };
    [['#6f6a5c', '#a9a492'], ['#5a2a26', '#8f3a32'], ['#2c5238', '#4a7d58']].forEach(([a, b], i) => { const u = [2.75, 6.37, 10][i]; shield(u, 8.75, 1, .09, a); shield(u, 8.75, .84, .1, b); shield(u, 8.72, .3, .11, '#d8cfae'); });
    // four small keystones on every round window
    for (const [f, us] of [[F, [2.75, 6.37, 10]], [k.on('front', 1), [4.3]], [k.on('front', 3), [2]]]) for (const u of us) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) f.box(u + a * .92, 14.5 + b * .92 - .11, .22, .22, .1, W);
    for (const u of [2.4, 10.4]) for (let j = 0; j < 2; j++) { const c = 1.75 + j * 1.5; for (const [a, b] of [[[-.65, 0], [0, .75]], [[0, .75], [.65, 0]], [[.65, 0], [0, -.75]], [[0, -.75], [-.65, 0]]]) k.beam(F.p(u + a[0], c + a[1], .01), F.p(u + b[0], c + b[1], .01), .1, .06, { mat: 'brick', color: '#6f392c', fine: true }); }
    F.steps({ u: u0, w: 5, z: .12, rise: .34, landing: 2.2, mat: 'concrete' });
    for (const s of [-1, 1]) { const [x, y] = F.p(u0 + s * 3.6, 0, 3), g = k.ground(x, y); k.cyl(x, y, g - .2, .22, .7, { ...I, seg: 10 }); k.cyl(x, y, g, .08, 3.9, { ...I, seg: 8 }); for (const d of [-.45, .45]) { k.beam([x, y, g + 3.6], [x + d, y, g + 3.7], .05, .05, I); k.cyl(x + d, y, g + 3.7, .1, .4, { mat: 'paint', color: '#f0ead4', r2: .17, seg: 8 }); k.cone(x + d, y, g + 4.1, .2, .22, { ...I, seg: 8 }); } }
    N.text('JOHN B. McNAIR LEARNING COMMONS', 10.5, 4.35, .3, { color: '#e4e2da', w: 9, font: '600 100px Georgia,serif' });
    // rear doors, stair and loading canopy
    const Z = k.on('main', 0), C = { mat: 'concrete', color: 'base' }; Z.steps({ u: 10.5, w: 1.6, z: 2.5, landing: 1.5, rails: true, ...C }); Z.steps({ u: 14.2, w: 1.5, z: 1, landing: 1, ...C });
    const L = (u, z, d) => Z.p(u, z, d); k.quad(L(37.6, 2.6, 3.2), L(41, 2.6, 3.2), L(41, 3.4, .05), L(37.6, 3.4, .05), S); Z.slab(39.3, 2.35, 3.4, .25, 3, 3.2, W); for (const [u, d] of [[37.8, 3], [40.8, 3], [40.8, 1.6]]) k.box(...L(u, -.6, d), .14, .14, 3.1, W); k.quad(L(37.6, 3.38, .05), L(41, 3.38, .05), L(41, 2.55, 3.2), L(37.6, 2.55, 3.2), W);
    // front terrace: paving, brick retaining wall, railing
    const tw = (x0, y0, x1, y1) => { const l = Math.hypot(x1 - x0, y1 - y0), r = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI, x = (x0 + x1) / 2, y = (y0 + y1) / 2, g = Math.min(k.ground(x0, y0), k.ground(x1, y1), k.ground(x, y)); k.box(x, y, g - .5, l, .34, .15 - g + .5, { ...B, rot: r }); k.box(x, y, .15, l + .1, .5, .12, { ...C, rot: r }); const q = Math.round(l / 1.8), p = (t, z) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, z]; for (let i = 0; i <= q; i++) k.beam(p(i / q, .27), p(i / q, 1.37), .06, .06, { ...I, fine: true }); for (const z of [.4, 1.37]) k.beam(p(0, z), p(1, z), .05, .05, { ...I, fine: true }); for (let s = .15; s < l; s += .15) k.beam(p(s / l, .4), p(s / l, 1.37), .02, .02, { ...I, fine: true }); };
    tw(27.4, 23.4, 9.5, 23.4); tw(27.4, 17.6, 27.4, 23.4); k.box(18.4, 20.4, -.5, 17.8, 6, .52, { mat: 'brick', color: '#94604c' });
    for (const x of [13, 18, 23]) { const g = .02; k.box(x, 20, g + .7, 1.8, .75, .06, { mat: 'wood', color: '#8a5a35', fine: true }); for (const s of [-1, 1]) { k.box(x, 20 + s * .75, g + .42, 1.8, .28, .05, { mat: 'wood', color: '#8a5a35', fine: true }); k.beam([x + s * .6, 19.3, g], [x + s * .6, 20.3, g + .7], .08, .08, { mat: 'wood', color: '#6d4526', fine: true }); k.beam([x + s * .6, 20.7, g], [x + s * .6, 19.7, g + .7], .08, .08, { mat: 'wood', color: '#6d4526', fine: true }); } }
    // gate piers toward Keirstead
    for (const [x, y] of [[-34.6, 18.6], [-37.4, 18.6]]) { const g = k.ground(x, y); k.box(x, y, g - .4, .7, .7, 2.5, B); k.box(x, y, g + 2.1, .9, .9, .15, C); k.cyl(x, y, g + 2.25, .1, .4, { ...I, seg: 6, r2: .16 }); }
  }
};
