// Gillin Hall, 1988. Design: ref/B/gillin-hall/sheet.md
const H = { hide: true }, G3 = at => [13, 8.9, 4.7].map(z => ({ win: 'G', z, at })), F30 = Array.from({ length: 9 }, (_, i) => 2.53 + 3.05 * i), F28 = Array.from({ length: 8 }, (_, i) => 3.2 + 3.05 * i);
const wide = [{ win: 'W', u: 1.15, z: 13 }, { win: 'W', u: 1.15, z: 8.9 }];
const poly = [[-1.09, 8.64], [-.98, 22.62], [-2.31, 23.61], [-7.52, 23.46], [-7.54, 24.76], [-9, 25.79], [-12.96, 25.86], [-14.72, 24.8], [-14.66, 22.9], [-16.63, 22.86], [-18.17, 22.03], [-18.21, 7.51], [-19.22, 6.85], [-19.17, 4.55], [-20.35, 3.68], [-20.37, 1.51], [-19.19, .79], [-19.13, -5.83], [-18.1, -6.47], [-18.26, -21], [-16.83, -21.87], [-14.68, -21.96], [-14.67, -24.91], [-9.34, -24.98], [-7.68, -23.97], [-7.68, -22.6], [-2.62, -22.71], [-1.08, -21.88], [-1.02, -8.7], [26.9, -8.65], [26.9, 8.55]];
export default {
  idx: 42, name: 'Gillin Hall',
  colors: { wall: '#8a5241', rib: '#6b3b30', cap: '#9c2f35', frame: '#e8e6df', trim: '#8f5c4c', grey: '#d5d7d6', lou: '#6e2f2f', red: '#a2474a', conc: '#a8a59c' },
  win: { G: { w: 1.5, h: 1.75, type: 'fixed', depth: .15, sill: { h: .06, out: .03, color: '#c9c6be' } }, W: { w: 1.9, h: 1.75, type: 'fixed', depth: .15, sill: { h: .06, out: .03, color: '#c9c6be' } }, C: { w: 1.4, h: 1.9, type: 'fixed', depth: .15, sill: false }, V: { w: .55, h: .6, type: 'louver', frame: 'lou', depth: .05, sill: false },
    R: { w: 1, h: 2.2, type: 'door', color: 'red', flush: true, depth: .1 }, R2: { w: 1.9, h: 2.2, type: 'door', leaves: 2, color: 'red', flush: true, depth: .1 } },
  masses: [
    { id: 'main', poly, top: 17.1, roof: { type: 'flat', parapet: 1, cap: 'cap', capH: .16, capOut: .06 }, faces: {
      0: { rows: G3([1.6, 4.6, 7.6, 10.8]), items: [{ win: 'G', u: 2, z: .5 }, { win: { w: 1, h: 2.2, type: 'door', color: '#e4dfd6', flush: true, depth: .1 }, u: 4.7, z: -.9 }, { win: { w: 3.8, h: 3.3, type: 'door', color: '#d3bfae', flush: true, depth: .15 }, u: 8.4, z: -.95 }] },
      2: { rows: [{ win: 'V', z: 1.8, at: [1.5, 2.6, 3.7] }] }, 6: { items: [{ win: 'C', u: 1.03, z: 12.6 }, { win: 'C', u: 1.03, z: 8.5 }, { win: 'C', u: 1.03, z: 4.4 }, { win: { w: 1.05, h: 3, type: 'door', glass: .8, transom: .8, color: 'frame', depth: .12 }, u: 1.03, z: -.85 }] },
      10: { rows: [...G3([1.8, 4.55, 7.3, 10.05, 12.8]), { win: 'G', z: .6, at: [1.8, 4.55] }] }, 12: { items: [...wide, { win: { w: 1.8, h: 2.9, type: 'door', leaves: 2, glass: .8, transom: .6, color: 'frame', depth: .2 }, u: 1.15, z: 3.55 }] },
      18: { rows: G3([1.5, 4.4, 7.3, 10.2, 13.1]) }, 27: { rows: G3([2.2, 5.2, 8.2, 11.2]) }, 28: { rows: [...G3(F28)] },
      30: { rows: [...G3(F30), { win: 'G', z: .6, at: [11.68, 14.73, 17.78, 20.83] }], items: [{ win: 'R2', u: 1.4, z: -.86 }, { win: 'R', u: 8.23, z: -.86 }, { win: { ...{ w: 1.9, h: 2.2, type: 'door', leaves: 2, flush: true, depth: .1 }, color: '#b26d63' }, u: 26.2, z: -.86 }] }
    } },
    { id: 'link', poly: [[26.8, -7.9], [30.25, -7.9], [30.25, 8.4], [26.8, 8.4]], top: 3.9, roof: { parapet: .05, cap: '#d8d6cf', capH: .12, capOut: .08 }, faces: { 1: H, 3: H, 2: { items: [{ win: 'R', u: 1.6, z: -.86 }] } } },
    { id: 'bridge', poly: [[26.8, 1.2], [30.25, 1.2], [30.25, 4.7], [26.8, 4.7]], z0: 3.8, top: 17, wall: { mat: 'panel', color: '#9b9d9c' }, roof: { parapet: .1, cap: '#a5a7a6' }, faces: { 1: H, 3: H } },
    { id: 'pent', poly: [[-12.4, -7.5], [8.4, -7.5], [8.4, 7.5], [-12.4, 7.5]], z0: 16, top: 21.25, wall: { mat: 'siding', v: true, color: 'grey' }, roof: { parapet: .1, cap: '#c4c6c5', mat: 'membrane' }, faces: { 2: { rows: [{ win: { w: 1.2, h: 1.9, type: 'louver', frame: 'lou', depth: .08, sill: false }, z: 18, at: [1.1, 2.5, 3.9, 5.3, 6.7, 8.1, 9.5, 10.9] }] } } }
  ],
  extra(k) {
    const W = { mat: 'paint', color: 'frame', fine: true }, bar = (f, u, z, w) => f.slab(u, z + .45, w, .07, -.15, -.09, W), rib = { mat: 'brick', color: 'rib' };
    for (const [i, at] of [[0, [1.6, 4.6, 7.6, 10.8]], [10, [1.8, 4.55, 7.3, 10.05, 12.8]], [18, [1.5, 4.4, 7.3, 10.2, 13.1]], [27, [2.2, 5.2, 8.2, 11.2]], [28, F28], [30, F30]]) for (const u of at) for (const z of [13, 8.9, 4.7]) bar(k.on('main', i), u, z, 1.5); for (const u of [1.8, 4.55]) bar(k.on('main', 10), u, .6, 1.5); for (const u of [11.68, 14.73, 17.78, 20.83]) bar(k.on('main', 30), u, .6, 1.5); bar(k.on('main', 0), 2, .5, 1.5); for (const z of [13, 8.9]) bar(k.on('main', 12), 1.15, z, 1.9);
    // soldier-brick rib zones
    for (let i = 0; i < 31; i++) { if (i === 29) continue; const f = k.on('main', i); for (const [a, b] of [[15.2, 16.5], [11.2, 12.4], [7.2, 8.3]]) for (let u = .2; u < f.len - .05; u += .3) { if (i === 6 && a !== 15.2) continue; if ((i === 16) && a === 7.2) continue; k.quad(f.p(u - .02, a, .012), f.p(u + .02, a, .012), f.p(u + .02, b, .012), f.p(u - .02, b, .012), { ...rib, fine: true }); } }
    // name slab and entrance
    const n = k.on('main', 16); n.box(3.31, 6.6, 6.1, 1.4, .1, { mat: 'concrete', color: '#a08e78' }); n.text('M. PATRICK GILLIN HALL', 3.31, 7.1, .42, { color: '#d9c79f', out: .1, w: 5.4, font: '600 100px Georgia,serif' }); n.box(3.2, 8.15, 5.4, .95, .06, { mat: 'paint', color: '#d9d8d2' }); n.text('COMPUTER SCIENCE', 3.4, 8.25, .36, { color: '#3a3c40', out: .07, w: 4.3 }); n.text('WELCOME TO', 3.4, 8.75, .2, { color: '#3a3c40', out: .07 });
    const e = k.on('main', 12); e.box(1.15, 6.65, 1.9, .7, .06, { mat: 'paint', color: '#e8e6df' }); e.text('540', 1.15, 6.85, .3, { color: '#3a3c40', out: .07 });
    const c = { mat: 'concrete', color: 'conc' }; k.box(-20.6, 5.9, 2, 2.7, 3.6, 1.5, c); const N = 24, wood = { mat: 'wood', color: '#8d7c66' }; for (let i = 0; i < N; i++) k.box(-20.6, 8 + i * .62, 3.5 - (i + 1) * 4.05 / N - .8, 1.6, .63, .8, c);
    for (const s of [-1, 1]) { const x = -20.6 + s * .85, z = y => 3.5 - (y - 7.7) / 14.9 * 4.05; for (const h of [.95, .5]) k.beam([x, 7.7, z(7.7) + h], [x, 22.6, z(22.6) + h], .09, .11, wood); for (let y = 7.7; y < 22.7; y += 2.12) k.box(x, y, z(y) - .4, .1, .1, 1.4, wood); } k.beam([-21.9, 4.3, 4.45], [-21.9, 7.7, 4.45], .09, .11, wood); for (const y of [4.3, 6, 7.7]) k.box(-21.9, y, 3.3, .1, .1, 1.2, wood);
    // roof
    k.box(11, -3.3, 16, 3, 5.4, 3, { mat: 'panel', color: '#c5c7c6' }); k.box(-5, -19.5, 16, 2.4, 2.2, 3, { mat: 'panel', color: '#c5c7c6' }); k.hvac(2, 3, 21.2, 2.4, 1.6, .9);
    const m = { mat: 'metal', color: '#b0453c', fine: true }; for (const [x, y] of [[8.9, 3.9], [9.4, 3.9], [9.15, 4.35]]) k.beam([x, y, 16.1], [9.15, 4.05, 22.5], .05, .05, m); for (let i = 0; i < 7; i++) k.box(9.15, 4.05, 16.8 + i * .75, .42 - i * .05, .38 - i * .05, .04, m);
    const d = [-14.5, -19]; k.cyl(d[0], d[1], 16.1, .12, 1.2, { mat: 'metal', color: '#d5d5d2' }); { const o = { mat: 'paint', color: '#eceae5' }, C = [d[0], d[1], 17.9], ax = [-.45, -.6, .66], u = [.8, -.6, 0], v = [ax[1] * u[2] - ax[2] * u[1], ax[2] * u[0] - ax[0] * u[2], ax[0] * u[1] - ax[1] * u[0]], P = (r, a) => { const h = r * r * .28; return [0, 1, 2].map(i => C[i] + ax[i] * h + r * (Math.cos(a) * u[i] + Math.sin(a) * v[i])); }; for (let r = 0; r < 3; r++) for (let i = 0; i < 20; i++) { const a = i / 20 * 6.2832, b = (i + 1) / 20 * 6.2832, q = [P(r * .42, a), P((r + 1) * .42, a), P((r + 1) * .42, b), P(r * .42, b)]; k.quad(...q, o); k.quad(...q.reverse(), o); } }
    for (const [u, c2] of [[4.2, '#c9a42c'], [5, '#a33a34'], [5.8, '#c9a42c']]) { const p = k.on('main', 30).p(u, -1.1, 1.4); k.cyl(...p, .1, 1.2, { mat: 'paint', color: c2, seg: 10 }); }
  }
};
