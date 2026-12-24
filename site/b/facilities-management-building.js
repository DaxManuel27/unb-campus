// Facilities Management Building, 1965. Design: ref/C/facilities-management-building/sheet.md
const rect = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]], E = Array.from({ length: 7 }, (_, k) => 2 + 3.9 * k), dark = p => ({ type: 'flat', parapet: p, cap: '#8d9290', mat: 'membrane', color: '#6f7672' });
export default {
  idx: 18, name: 'Facilities Management Building',
  colors: { wall: '#804a3c', trim: '#ece8dc', frame: '#ece8dc', roof: '#3e4448', stone: '#cfc8b8', conc: '#a59d92' },
  win: {
    F: { w: 1.25, h: 1.9, panes: [4, 2], depth: .12, sill: { h: .15, out: .08, color: 'stone' }, head: { type: 'flat', h: .22, ext: .1, out: .012, mat: 'brick', color: '#6e3c30' } }, G: { w: 1.2, h: 1.9, panes: [3, 2], depth: .12, sill: { h: .15, out: .08, color: 'stone' } }, S: { w: 1.1, h: 1.7, panes: [3, 2], depth: .12, sill: { h: .13, out: .07, color: 'stone' } },
    D: { w: 1.7, h: 2.8, type: 'door', leaves: 2, glass: .45, panes: [2, 2], transom: .45, color: 'trim', depth: .2, surround: { w: .1, mat: 'paint' } }, O: { w: 3, h: 3, type: 'louver', frame: '#b9b6ac', depth: .2 }, M: { w: 1, h: 2.1, type: 'door', color: '#8c8a82', flush: true, depth: .15 }
  },
  masses: [
    { id: 'front', poly: rect(-11.3, -30.55, 18.6, -16.7), top: 8, roof: { type: 'gable', axis: 'x', h: 2.8, over: .35 }, cornice: { h: .42, out: .3, mat: 'paint', faces: [0, 2] }, faces: { 0: { rows: [{ win: 'F', z: 5.3, at: [1.8, 5, 8.2, 11.4, 14, 18.6, 21.8, 25, 28.3] }], items: [{ win: 'D', u: 16, z: 4.44 }] }, 1: { rows: [{ win: 'G', z: 5.3, at: [3.5, 7, 10.4] }] }, 3: { rows: [{ win: 'G', z: 5.3, at: [3.5, 7, 10.4] }] } } },
    { id: 'wing', poly: rect(6.6, -18, 15.9, 14.2), top: 8.15, cornice: { h: .4, out: .28, mat: 'paint', faces: [1, 2] }, roof: { type: 'hip', h: 2.15, over: .3 }, faces: { 1: { rows: [{ win: 'S', z: 5.9, at: E.map(u => u + 1) }, { win: 'S', z: 1.7, at: E.map(u => u + 1) }] }, 2: { rows: [{ win: 'S', z: 5.9, n: 2 }] }, 3: { hide: true } } },
    { id: 'flat', poly: rect(-10.9, -17.5, 7, 13.1), top: 8.5, roof: { type: 'flat', parapet: .12, cap: '#cfd2cc', mat: 'membrane', color: '#cfd2cc' }, faces: { 3: { rows: [{ win: 'S', z: 5.9, at: E }, { win: 'S', z: 1.9, at: E }] }, 2: { rows: [{ win: 'S', z: 5.9, n: 4 }] } } },
    { id: 'garW', poly: rect(-21.3, 12.3, -2.35, 30.72), top: 2.9, roof: dark(.08), faces: { 2: { rows: [{ win: { win: 'O', h: 2.7 }, z: -1.68, at: [2.6, 6.6, 10.6, 14.6] }], items: [{ win: 'M', u: 17.4, z: -1.85 }] } } }, { id: 'garM', poly: rect(-2.4, 13, 4.8, 21.2), top: 2.9, roof: dark(.08) },
    { id: 'garE', poly: rect(-2.4, 21.1, 14.4, 30.55), top: 3.15, roof: dark(.7), faces: { 2: { rows: [{ win: { win: 'O', h: 2.7 }, z: -1.62, at: [4, 8.4, 12.8] }] } } }, { id: 'shop', poly: rect(4.7, 13, 14.95, 21.2), top: 4.6, roof: dark(.08) },
    { id: 'ne', poly: rect(14.3, 20.5, 19.05, 31.05), top: 4.6, roof: dark(.45), faces: { 1: { rows: [{ win: 'S', z: 1, n: 2 }] }, 2: { items: [{ win: { win: 'O', h: 2.6 }, u: 2.4, z: -1.8 }] } } }
  ],
  extra(k) {
    const w = { mat: 'paint', color: 'trim' }, F = k.on('front', 0), cc = { mat: 'concrete', color: 'conc' };
    // concrete base stepping down with the ground
    const step = (f, zz) => { const n = Math.max(1, Math.round(f.len / 2)); for (let i = 0; i < n; i++) { const u = (i + .5) * f.len / n, g = Math.max(f.ground(u - f.len / n / 2 + .1), f.ground(u + f.len / n / 2 - .1)); if (f === F && Math.abs(u - 15.6) < 1.6) continue; f.slab(u, g - 2.5, f.len / n, Math.min(zz ?? 99, Math.round((g + .4) / .2) * .2) - g + 2.5, -.05, .05, cc); } };
    step(F, 4.7); step(k.on('front', 1), 4.7); step(k.on('wing', 1), 1.5); step(k.on('flat', 3), 1.7);
    // porch: two brick piers, white entablature with block frieze, pediment running back into the roof
    const u0 = 15.1; F.slab(u0, 2.5, 4.4, 1.93, 0, 2.1, cc); F.slab(u0, 2.5, 4.9, 1.8, 0, 2.5, cc); for (const s of [-1, 1]) { F.slab(u0 + s * 1.8, 4.3, .55, 3.3, 1.45, 2, { mat: 'brick', color: 'wall' }); F.slab(u0 + s * 1.8, 7.55, .65, .15, 1.4, 2.05, w); }
    F.slab(u0, 7.7, 4.2, .75, .05, 2.05, w); F.slab(u0, 8.4, 4.5, .12, .05, 2.2, w); for (let i = 0; i < 12; i++) F.slab(u0 - 1.93 + i * .35, 8.18, .16, .2, 2.05, 2.12, w);
    k.mass({ id: 'ped', poly: [[1.65, -32.62], [5.95, -32.62], [5.95, -27.6], [1.65, -27.6]], z0: 8.45, top: 8.5, wall: { mat: 'siding', color: 'trim' }, roof: { type: 'gable', axis: 'y', h: .95, over: .2, thick: .12 } });
    // raking cornices and end chimneys
    for (const [i, x] of [[1, 18.6], [3, -11.3]]) for (const [a, b] of [[-30.9, -23.62], [-16.35, -23.62]]) k.beam([x + (i === 1 ? .1 : -.1), a, 7.72], [x + (i === 1 ? .1 : -.1), b, 10.63], .22, .26, w);
    for (const x of [17.75, -10.45]) k.chimney(x, -22.95, 7.5, 1.75, 3.2, 4.85, { color: 'wall' });
    k.hvac(-2, 6.6, 8.35, 3, 3.8, 1.8); for (const [x, y] of [[-6.8, -14], [-5, -13.5], [-1.5, -15], [4.2, -2.4], [-5, -11]]) k.vent(x, y, 8.35, .7); for (const [x, y] of [[-1.3, 23.6], [4, 23.6], [7, 23.6]]) k.vent(x, y, 2.4, .8);
  }
};
