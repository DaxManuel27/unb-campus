// Edmund Casey Hall, St. Thomas University. Design: ref/H/edmund-casey-hall/sheet.md
const C = { w: 1.25, h: 1.8, type: 'sash', panes: [3, 2], depth: .1, surround: { w: .11, out: .03 }, sill: { h: .12, out: .08, color: 'stone' } }, ZZ = [3.2, 6.9, 10.7], rows = (at, z = ZZ, win = 'C') => z.map(z => ({ win, z, at })), rect = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];
const T = { mat: 'ashlar', color: 'trim' }, W = { mat: 'brick', color: 'wall' }, N = { mat: 'brick', color: 'north' }, flat = { type: 'flat', parapet: .35, mat: 'gravel', color: '#6f685f', cap: '#dcdcd6', capH: .14, capOut: .08 };
export default {
  idx: 50, name: 'Edmund Casey Hall',
  colors: { wall: '#6e3c2f', north: '#69352b', trim: '#dcd5bd', frame: '#e8e3d3', roof: '#71867a', slate: '#3b4256', stone: '#8d877c', white: '#dfe0da', iron: '#1c1c1e' },
  win: {
    C, Cn: { ...C, w: .95, panes: [2, 2] }, S: { w: .95, h: 5, type: 'curtain', panes: [1, 4], spandrel: [1, 2], spandrelColor: '#dfe0da', depth: .14, tint: '#3e474c', frame: '#d9d8cf' },
    WW: { w: 1.55, h: 1.5, type: 'curtain', panes: [1, 3], spandrel: [0], spandrelColor: '#dfe0da', depth: .14, tint: '#3e474c', frame: '#cfcec6' }, NN: { w: .75, h: 1.5, type: 'fixed', depth: .14, frame: '#cfcec6', sill: false },
    tur: { w: .95, h: 1.8, type: 'fixed', panes: [1, 2], depth: .14, frame: '#45423f', sill: false }, turA: { w: .95, h: 1.8, type: 'fixed', shape: 'arch', panes: [1, 2], depth: .14, frame: '#45423f', sill: false }
  },
  masses: [
    { id: 'main', poly: [[-2.54, -29.93], [10.05, -29.86], [10.86, 12.05], [-2.5, 12.05]], top: 13.5, wall: W, cornice: { h: .55, out: .34 }, roof: { type: 'hip', h: 2.95, over: .38, mat: 'seam', color: 'roof' }, faces: {
      0: { rows: [...rows([2.5, 9.7], [3.2], 'Cn'), ...rows([2.5, 6.1, 9.7], [6.9, 10.7], 'Cn')], items: [{ win: { w: 1.05, h: 2.35, type: 'door', color: '#e2ddcb', depth: .12, transom: .3 }, u: 6.1, z: 2.1 }] },
      1: { rows: [...rows([1.9, 5.3, 8.7, 12.1]), ...rows([30, 33.4, 36.8, 40], ZZ), { win: 'C', z: -.35, at: [36.8, 40] }] }, 2: {}, 3: { rows: [...rows([1.8, 4.8], [7.4, 10.7]), ...rows([30, 34, 38.5], [7.4, 10.7])] } } },
    { id: 'pav', poly: rect(3, -15.95, 11.77, -1.67), top: 13.45, wall: W, cornice: { h: .55, out: .34, faces: [0, 1, 2] }, roof: { type: 'gable', axis: 'x', h: 2.75, over: .38, mat: 'seam', color: 'roof' }, faces: { 0: {}, 2: {}, 3: { hide: true }, 1: { rows: [...rows([1.95, 12.3], [3.2]), ...rows([1.95, 5.4, 8.9, 12.3], [6.9, 10.7])], items: [{ win: { w: 1.7, h: 3.1, type: 'door', leaves: 2, glass: .97, transom: .85, shape: 'arch', color: '#2c2f31', depth: .25 }, u: 7.15, z: 1.35 }] } } },
    { id: 'attic', poly: rect(-2.35, -16, 3.9, -1.55), z0: 12, top: 16.35, wall: { mat: 'seam', color: 'roof' }, roof: { ...flat, parapet: .1, mat: 'membrane', color: '#7d8a83', cap: 'roof' } },
    { id: 'north', poly: [[-3.7, 12.1], [10.95, 12.1], [12.3, 16.28], [12.28, 18.16], [16.89, 18.2], [18.05, 19.3], [18.11, 24.25], [17.07, 25.5], [2.8, 25.48], [1.34, 27.07], [-3.7, 27]], top: 13, wall: N, roof: flat, faces: {
      0: {}, 1: { hide: true }, 2: { items: [{ win: { w: 1.5, h: 12.6, type: 'curtain', panes: [2, 9], depth: .2, tint: '#2f373c', frame: '#3b3d3f' }, u: .95, z: -.3 }] }, 3: {}, 4: {}, 5: { rows: [{ win: 'WW', z: -.8, at: [1.35] }, { win: 'WW', z: 2.5, at: [1.35] }, { win: 'WW', z: 5.8, at: [1.35] }, { win: 'WW', z: 9.2, at: [1.35] }, { win: 'NN', z: -.75, at: [3.3] }, { win: 'NN', z: 2.55, at: [3.3] }, { win: 'NN', z: 5.85, at: [3.3] }, { win: 'NN', z: 9.25, at: [3.3] }] },
      7: { rows: [{ win: 'S', z: 6.9, at: [2, 5.4, 8.8, 12.2] }, { win: 'S', z: -1.1, at: [2, 5.4, 8.8, 12.2] }] }, 8: {}, 9: { rows: [{ win: 'S', z: 6.9, at: [2.2] }, { win: 'S', z: -1.1, at: [2.2] }] }, 10: { rows: [{ win: 'S', z: 6.9, at: [3, 6.4] }] } } },
    { id: 'turret', poly: [[10.6, 12.03], [13.95, 12.05], [14.95, 13.35], [14.96, 15.3], [13.88, 16.3], [10.9, 16.28]], top: 11.9, wall: N, roof: flat, faces: { 2: { items: [{ win: 'tur', u: .97, z: .6 }, { win: 'tur', u: .97, z: 4.8 }, { win: 'turA', u: .97, z: 9 }] }, 5: { hide: true } } },
    { id: 'low', poly: [[-3.6, 27], [-9.91, 26.95], [-10.9, 26.06], [-11.19, 20.29], [-10, 19.07], [-3.6, 19.06]], top: 6.1, wall: N, roof: flat, faces: { 0: { rows: [{ win: 'S', z: -1.1, at: [1.2, 4.6] }] }, 2: { rows: [{ win: 'S', z: -.4, h: 4.6, at: [1.6, 4.3] }] }, 5: { hide: true } } },
    { id: 'notch', poly: [[-3.6, 19.1], [-5.99, 19.1], [-5.99, 13.69], [-4.85, 12.66], [-3.6, 12.66]], top: 2.1, wall: N, roof: flat, faces: { 4: { hide: true }, 0: { hide: true } } },
    { id: 'link', poly: [[-16.57, -1.6], [-2.45, -1.6], [-2.45, 5.76], [-11.18, 5.83], [-11.15, 8.25], [-16.57, 8.34]], top: 6.65, wall: W, roof: { ...flat, mat: 'membrane', color: '#a5a49e' }, faces: { 0: { hide: true }, 1: { hide: true }, 2: { rows: rows([1.6, 4.4, 7.2], [.9, 3.9]) }, 3: {}, 4: { rows: rows([1.5, 3.9], [.9, 3.9]) }, 5: { rows: rows([1.8, 5, 8.2], [.9, 3.9]) } } },
    { id: 'mans', poly: [[-16.65, -16.06], [-2.5, -16.06], [-2.5, -1.52], [-17.23, -1.52], [-17.25, -6.22], [-19.09, -6.21], [-19.11, -13.08], [-16.62, -13.13]], top: 11.4, wall: W, cornice: { h: .35, out: .2 }, roof: { type: 'mansard', h: 2.5, in: .8, mat: 'slate', color: 'slate', deck: { color: '#a5a49e' } }, faces: {
      0: { rows: rows([1.8, 4.6, 7.4], [1, 4.6, 8.1]) }, 1: { hide: true }, 2: { rows: rows([1.8, 4.1, 6.4, 8.7, 11, 13.3], [8]) }, 3: { rows: rows([1.4, 3.4], [1, 4.6, 8.1]) }, 4: {}, 5: { rows: rows([1.8, 5.1], [1, 4.6, 8.1]) }, 6: {}, 7: { rows: rows([1.5], [4.6, 8.1]) } } },
    { id: 's1', poly: rect(-5.8, -16.85, -2.5, -15.9), top: 4.4, wall: W, roof: flat }, { id: 's2', poly: rect(-4.59, -26.7, -2.4, -21.2), top: 5.6, wall: W, roof: flat, faces: { 3: { rows: rows([2.7], [3]) } } }
  ],
  extra(k) {
    const P = k.on('pav', 1), L = P.len; k.mesh([P.p(.1, 13.45, .04), P.p(L - .1, 13.45, .04), P.p(L / 2, 16.15, .04)], { mat: 'paint', color: 'trim' }); for (const a of [-.34, L + .34]) k.beam(P.p(a, 13.32, .2), P.p(L / 2, 16.12, .2), .4, .32, T);
    // arched white entrance
    const u = 7.15, z = 1.35, sp = z + 2.25, arc = (r0, r1, d) => { const O = k.opt(T), n = 20, A = (t, r, q) => P.p(u - Math.cos(t) * r, sp + Math.sin(t) * r, q); for (let i = 0; i < n; i++) { const b = i / n * Math.PI, a = (i + 1) / n * Math.PI; k.q4(A(b, r0, d), A(a, r0, d), A(a, r1, d), A(b, r1, d), O); k.q4(A(a, r1, 0), A(b, r1, 0), A(b, r1, d), A(a, r1, d), O); k.q4(A(b, r0, -.2), A(a, r0, -.2), A(a, r0, d), A(b, r0, d), O); } };
    arc(.85, 1.35, .14); arc(1.27, 1.45, .3); for (const s of [-1, 1]) { P.box(u + s * 1.1, z, .5, 2.25, .14, T); P.box(u + s * 1.12, sp - .16, .62, .2, .3, T); P.box(u + s * 1.12, z, .6, .3, .2, T); } P.slab(u, z + 2.12, 1.7, .95, -.24, -.12, { mat: 'paint', color: 'trim' });
    P.text('EDMUND CASEY HALL', u, 9.55, .36, { color: '#2e2926', font: '600 100px Georgia,serif' });
    // side door on the south end
    const S = k.on('main', 0); for (const s of [-1, 1]) S.box(6.1 + s * .66, 2.1, .26, 2.5, .1, T); S.box(6.1, 4.45, 1.6, .3, .12, T); S.pediment(6.1, 4.75, 1.7, .4, .25, { mat: 'ashlar', color: 'trim', roofMat: 'copper', roofColor: 'roof' }); S.lamp(6.1, 5.75);
    k.on('main', 1).text('51', 1.9 - 1.15, 9.5, .36, { color: '#d8d6ce' });
    // copper seams
    const seam = (a, b) => k.beam(a, b, .05, .07, { mat: 'metal', color: '#62766b', fine: true }), sl = 2.95 / 6.42, x0 = -2.52, x1 = 10.45, y0 = -29.9, y1 = 12.05, top = 13.54;
    for (let y = y0 + .3; y < y1; y += .55) { const d = Math.min(6.42, y - y0, y1 - y), xe = 10.05 + (y - y0) / 41.95 * .81; if (y < -16.3 || y > -1.3) seam([xe + .35, y, top - .12], [xe - d, y, top + d * sl]); if (y < -16.2 || y > -1.4) seam([x0 - .35, y, top - .12], [x0 + d, y, top + d * sl]); }
    for (let x = x0 + .3; x < x1; x += .55) { const d = Math.min(x - x0, x1 - x, 6.42); seam([x, y0 - .35, top - .12], [x, y0 + d, top + d * sl]); seam([x, y1, top], [x, y1 - d, top + d * sl]); }
    for (let x = 12.1; x > 4.6; x -= .55) for (const s of [-1, 1]) { const t = Math.max(0, (10.45 - x) * sl / 2.75); if (t < .97) seam([x, -8.81 + s * 7.45 * (1 - t), 13.52 + 2.75 * t], [x, -8.81, 16.38]); }
    k.chimney(3.8, -23.5, 14.5, 3.3, 1.7, 4.15, { color: 'wall', cap: '#c9b9a0' }); k.chimney(4, 6.8, 14.5, 3, 1.5, 4.05, { color: 'wall', cap: '#c9b9a0' });
    // round-headed dormers in the slate
    const d = (x, y, face) => k.dormer({ x, y, z: 11.55, face, w: 1.35, h: 1.55, depth: 1.3, win: { w: 1.05, h: 1.5, shape: 'arch', type: 'sash', panes: [2, 2], depth: .06, sill: false, frame: '#4b5262' }, wz: .02, roof: 'arch', rise: .55, over: .12, color: 'trim', roofColor: '#cfc7b0', roofMat: 'copper' });
    for (const x of [-4.4, -6.7, -9, -11.3, -13.6, -15.8]) d(x, -1.6, '+y'); for (const x of [-14.8, -12, -9.2]) d(x, -15.95, '-y'); for (const y of [-8, -11.3]) d(-19, y, '-x');
    k.box(-14.5, -11, 13.8, 1.6, 1.8, .7, { mat: 'panel' }); k.vent(-10.5, -6, 13.8, .8); k.hvac(-6, -5, 13.8, 1.6, 1.1, .6);
  }
};
