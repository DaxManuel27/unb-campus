// Joy W. Kidd House, 1962. Design: ref/G/joy-w-kidd-house/sheet.md
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], seq = (a, d, n) => Array.from({ length: n }, (_, i) => a + d * i);
const Z3 = [.6, 3.5, 6.4], Z4 = [-2.3, ...Z3], rows = (at, zs = Z3, win = 'A') => zs.map(z => ({ win, z, at }));
const corn = { h: .45, out: .36, color: 'trim', mat: 'paint', z: 8.87 }, wall = { mat: 'siding', color: 'gable' }, base = { h: 8.6, mat: 'brick', color: 'wall' };
const block = (id, r, axis, h, faces, o = {}) => ({ id, poly: rect(...r), top: 8.9, wall, base, cornice: corn, roof: { type: 'gable', axis, h, over: .38, mat: 'shingle', color: 'roof' }, faces, ...o });
const H = { hide: true }, flat = { type: 'flat', parapet: .12, cap: 'trim', capMat: 'paint', capH: .1 };
export default {
  idx: 31, name: 'Joy W. Kidd House',
  colors: { wall: '#70403b', trim: '#e4ded2', gable: '#dcd7cc', roof: '#4a4550', frame: '#f0eee8', stone: '#cfc8b8', iron: '#1a1a1c', conc: '#a8a298' },
  win: {
    A: { w: 1.15, h: 1.55, panes: [3, 2], surround: { w: .13, out: .04, color: 'stone' }, sill: { h: .16, out: .09, color: 'stone' } }, P: { w: 1.25, h: 1.5, panes: [3, 2], surround: { w: .12, out: .04, mat: 'paint' }, sill: { h: .12, out: .08 } },
    H: { w: 1.1, h: .55, type: 'louver', shape: 'arch', frame: 'trim', sill: false, surround: { w: .1, out: .04 } },
    R: { w: 2.4, h: 2.2, type: 'fixed', shape: 'segment', rise: .75, panes: [6, 4], depth: .22, sill: false, surround: { w: .22, out: .02, mat: 'brick', color: '#5c332f' } }, RD: { w: 2.4, h: 2.45, type: 'door', shape: 'segment', rise: .75, transom: .55, side: .55, glass: .65, panes: [2, 4], color: 'trim', frame: 'trim', depth: .22, surround: { w: .22, out: .02, mat: 'brick', color: '#5c332f' } }
  },
  masses: [
    block('bar', [-23.5, .35, 27.15, 11.65], 'x', 2.36, { 0: { rows: [...rows([10.2, 13, 15.8, 18.4]), ...rows([33.4, 36.3, 39.2, 49], Z4)] }, 1: { rows: rows([2.2, 5.6, 9.2], Z4) }, 2: { rows: rows([13.2, 15.7, 18.2, 32.1, 34.7, 37.3]) }, 3: { rows: rows([2.2, 5.6, 9.2]) } }),
    block('wwing', [-22.5, 6, -11.3, 26.5], 'y', 2.34, { 0: H, 1: { rows: rows([7.6, 10.8, 14, 17.2]) }, 2: {}, 3: { rows: rows(seq(1.9, 3.05, 5)) } }),
    block('ewing', [15, 6, 26.5, 26.5], 'y', 2.4, { 0: H, 1: { rows: rows(seq(7.3, 3.05, 5), Z4) }, 3: { rows: rows([3.3, 6.5, 9.7, 12.9]) } }),
    block('wend', [-21, 24, -12.8, 28.6], 'y', 1.7, { 0: H, 2: { rows: rows([1.8]), items: [{ win: 'H', u: 4.1, z: 9.3 }] } }, { top: 8.85, cornice: { ...corn, z: 8.82 } }),
    block('eend', [16.5, 24, 24.6, 28.6], 'y', 1.69, { 0: H, 2: { rows: rows([6.3]), items: [{ win: 'H', u: 4.05, z: 9.3 }] } }, { top: 8.85, cornice: { ...corn, z: 8.82 } }),
    block('rear', [-4.05, -33.4, 7.65, 6], 'y', 2.42, { 0: H, 2: H, 1: { rows: rows(seq(4.2, 3.1, 9), Z4) }, 3: { rows: [...rows([8.2, 11.2, 14.2], Z3.slice(0)), ...rows([29.5, 32.5, 35.5], Z3.slice(1))] } }, { cornice: { ...corn, faces: [1, 3] } }),
    block('side', [-16.1, -21.6, 1.8, -10], 'x', 2.42, { 1: H, 0: { rows: rows([1.7, 4.7, 7.9]) }, 2: { rows: rows([7.8, 10.8, 13.8, 16.4]) } }),
    block('sidend', [-19.8, -20.4, -12, -11.7], 'x', 1.72, { 1: H, 0: { rows: rows([1.8]) }, 2: { rows: rows([6]) } }, { top: 8.85, cornice: { ...corn, z: 8.82 } }),
    { id: 'stub', poly: rect(-23.2, -19.9, -19.7, -12.1), top: 8.3, roof: flat, faces: { 1: H, 3: { rows: rows([2, 5.8]) } } },
    { id: 'eastbay', poly: rect(19.4, -3.3, 23.8, .5), top: 10.05, wall, base: { ...base, h: 9.8 }, cornice: { ...corn, z: 10.02 }, roof: { type: 'gable', axis: 'y', h: .45, over: .3, mat: 'shingle', color: 'roof' }, faces: { 2: H, 0: { rows: rows([2.2], Z4) } } },
    { id: 'nlow', poly: rect(-23.4, -3.4, -15, .5), top: 3.2, roof: flat, faces: { 2: H, 0: { rows: [{ win: 'A', z: 1.1, n: 3 }] } } }, { id: 'low2', poly: rect(-6.4, -9.9, -4, .5), top: 3.15, roof: flat, faces: { 1: H, 2: H } }, { id: 'low3', poly: rect(-10.4, -31.6, -4, -21.5), top: 3.2, roof: flat, faces: { 1: H, 2: H, 3: { rows: [{ win: 'A', z: 1, n: 3 }] } } },
    // portico: arcaded ground storey, white back wall, pediment block
    { id: 'arc', poly: rect(-3.35, 11, 7.35, 15.25), top: 3.0, roof: { type: 'flat', parapet: 0, cap: false, mat: 'concrete' }, bands: [{ z: 2.78, h: .24, out: .08, color: 'stone' }], faces: { 0: H, 2: { items: [{ win: 'R', u: 2, z: .15 }, { win: 'RD', u: 5.35, z: .1 }, { win: 'R', u: 8.7, z: .15 }] } } },
    { id: 'back', poly: rect(-3.25, 11, 7.25, 12.85), z0: 2.9, top: 8.1, wall, roof: { type: 'none' }, faces: { 0: H, 2: { rows: rows([2.1, 5.25, 8.4], [3.5, 6.35], 'P') } } },
    { id: 'ped', poly: rect(-3.4, 5, 7.4, 15.1), z0: 8, top: 8.85, wall, base: { h: 8.85, mat: 'paint', color: 'trim' }, cornice: { h: .3, out: .34, color: 'trim', mat: 'paint', z: 8.98, faces: [1, 2, 3] }, roof: { type: 'gable', axis: 'y', h: 1.78, over: .38, mat: 'shingle', color: 'roof' }, faces: { 0: H } }
  ],
  extra(k) {
    const T = { mat: 'paint', color: 'trim' }, I = { mat: 'metal', color: 'iron' }, IF = { ...I, fine: true }, C = 'rgb(208,200,184)';
    const f = k.on('arc', 2), P = k.on('ped', 2), us = [.45, 3.72, 6.98, 10.25];
    k.prism(rect(-3.4, 12.6, 7.4, 15.1), 7.93, 8.03, T);
    for (const u of us) { f.slab(u, 3, .56, 5, -.68, -.12, T); f.slab(u, 3, .72, .25, -.76, -.04, T); f.slab(u, 7.55, .66, .1, -.73, -.07, T); f.slab(u, 7.78, .74, .24, -.77, -.03, T); }
    for (const u of [us[0], us[3]]) f.slab(u, 3, .56, 5, -2.5, -2.25, T);
    // balcony iron
    const rail = (a, b) => { for (const z of [3.12, 3.95]) k.beam(a(0, z), a(1, z), .05, .05, IF); const n = Math.round(b / .14); for (let i = 0; i <= n; i++) k.beam(a(i / n, 3.05), a(i / n, 3.95), .022, .022, IF); for (const s of [.42, .58]) k.beam(a(s, 3.15), a(1 - s, 3.92), .03, .03, IF); };
    for (let i = 0; i < 3; i++) rail((t, z) => f.p(us[i] + .3 + (us[i + 1] - us[i] - .6) * t, z, -.4), 2.67); for (const u of [us[0], us[3]]) rail((t, z) => f.p(u, z, -.7 - 1.6 * t), 1.6);
    P.text('JOY W KIDD HOUSE', 5.4, 8.22, .42, { color: '#b08d57', font: '600 100px Georgia,serif', out: .03, w: 5.4 });
    for (const [x0, x1, y] of [[-3.7, 2, 15.25], [7.7, 2, 15.25]]) k.beam([x0, y, 8.78], [x1, y, 10.55], .42, .3, T);
    for (const [c, w, h, y] of [[-16.9, 4.4, 1.82, 28.75], [20.55, 4.4, 1.82, 28.75]]) for (const s of [-1, 1]) k.beam([c + s * w, y, 8.72], [c, y, 8.72 + h], .34, .3, T);
    // roof
    k.chimney(-11.4, 6, 9.5, 2.6, 2.6, 4.2, { color: 'wall' }); k.chimney(15.6, 6, 9.5, 2, 2.8, 3.5, { color: 'wall' }); k.chimney(-19.2, -15.8, 9.5, 1.6, 1.6, 2.8, { color: 'wall' });
    const vent = (x, y, z, face) => k.dormer({ x, y, z, face, w: 1.1, h: .1, depth: 1.4, roof: 'arch', rise: .48, over: .02, color: '#3d3942', roofColor: '#3d3942', roofMat: 'metal' });
    for (const x of [-7.5, 11]) vent(x, 9.2, 9.95, '+y'); for (const x of [-15, 11.5, 22]) vent(x, 2.8, 9.95, '-y'); for (const y of [15, 22]) { vent(-14, y, 10.05, '+x'); vent(17.8, y, 10.05, '-x'); vent(-19.8, y, 10.05, '-x'); vent(23.6, y, 10.05, '+x'); } for (const y of [-6, -14, -24]) vent(4.8, y, 10.1, '+x');
    // garden wall across the court with the iron arch
    const wallTo = (x0, x1, y) => { const g = Math.min(k.ground(x0, y), k.ground(x1, y)), c = (x0 + x1) / 2, w = x1 - x0, t = Math.max(k.ground(x0, y), k.ground(x1, y)); k.box(c, y, g - .5, w, .5, t - g + .75, { mat: 'concrete', color: 'conc' }); k.box(c, y, t + .25, w, .4, .85, { mat: 'brick', color: 'wall' }); k.box(c, y, t + 1.1, w + .02, .52, .12, { mat: 'concrete', color: C }); };
    wallTo(-11.3, -4.9, 22); wallTo(-4.9, .4, 22); wallTo(3.4, 9, 22); wallTo(9, 15, 22); const g = k.ground(1.9, 22);
    for (const x of [.75, 3.05]) { k.box(x, 22, g - .5, .7, .7, 2.4, { mat: 'brick', color: 'wall' }); k.box(x, 22, g + 1.9, .82, .82, .14, { mat: 'concrete', color: C }); }
    for (const r of [1.15, .9]) for (let i = 0; i < 14; i++) { const p = t => [1.9 + Math.cos(t) * r, 22, g + 2.05 + Math.sin(t) * (r + .05)]; k.beam(p(i / 14 * Math.PI), p((i + 1) / 14 * Math.PI), .05, .05, IF); } for (let i = 1; i < 12; i++) { const t = i / 12 * Math.PI; k.beam([1.9 + Math.cos(t) * .9, 22, g + 2.05 + Math.sin(t) * .95], [1.9 + Math.cos(t + .15) * 1.15, 22, g + 2.05 + Math.sin(t + .15) * 1.2], .03, .03, IF); }
    k.cyl(1.9, 22, g + 3.2, .05, .25, { ...I, seg: 8 }); k.cyl(1.9, 22, g + 3.42, .12, .42, { mat: 'paint', color: '#d9d2bb', r2: .19, seg: 6 }); k.cone(1.9, 22, g + 3.84, .26, .26, { ...I, seg: 6 });
    k.on('arc', 2).text('42', 3.67, 1.6, .45, { color: '#f0eee8' });
    for (let y = 15.2; y < 23; y += .8) k.box(1.9, y + .4, k.ground(1.9, y + .4) - .4, 1.7, .81, .46, { mat: 'concrete' });
  }
};
