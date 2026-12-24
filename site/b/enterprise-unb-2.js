// Enterprise UNB #2. Design: ref/F/enterprise-unb-2/sheet.md
const NE = { frame: 'frame', panes: [1, 4], depth: .14, sill: false }, at = Array.from({ length: 10 }, (_, k) => 3.1 + 1.9 * k);
export default {
  idx: 119, name: 'Enterprise UNB #2',
  colors: { wall: '#8c4f3e', trim: '#8d7a68', base: '#a7a798', frame: '#d8d8d2', panel: '#c3c8cf', cap: '#55524c', roof: '#8d8a82', white: '#dcdeda' },
  win: { N: { ...NE, w: 1.35, h: 1.9 }, L: { ...NE, w: 1.35, h: 1.85 } },
  masses: [
    { id: 'main', poly: [[-9.25, 11.9], [-9.25, -11.6], [9.25, -11.6], [9.25, 11.9]], z0: -2.2, top: 7.35, base: { h: -.25, mat: 'concrete', color: 'base' }, roof: { type: 'flat', parapet: .25, cap: 'cap', capH: .15, capOut: .1, mat: 'gravel' },
      faces: { 2: { rows: [{ win: 'N', z: 4.1, at }, { win: 'L', z: .45, at }] }, 1: { rows: [{ win: 'N', z: 4.1, at: [6.5, 12.4] }, { win: 'L', z: .45, at: [15.5] }] }, 3: { rows: [{ win: 'N', z: 4.1, at: [6.5, 12.4] }, { win: 'L', z: .45, at: [3.3, 6.5] }] },
        0: { items: [{ win: { w: .95, h: 2.4, type: 'door', glass: 1, color: 'white' }, u: 17.95, z: 3.1 }] } } },
    { id: 'pent', poly: [[-4.2, -2.6], [-2, -2.6], [-2, 2.8], [-4.2, 2.8]], z0: 7, top: 8.5, wall: { mat: 'metal', color: '#8b8d8a' }, roof: { type: 'flat', parapet: 0, cap: 'cap' } }
  ],
  extra(k) {
    const f = k.on('main', 2), S = { mat: 'stone', color: 'trim' }; for (const [z, h] of [[4.1, 1.9], [.45, 1.85]]) for (const b of [z - .15, z + h]) f.slab(11.5, b, 18.7, .15, 0, .07, S);
    for (const i of [1, 3]) { const g = k.on('main', i); for (const [z, h, us] of [[4.1, 1.9, [6.5, 12.4]], [.45, 1.85, i > 1 ? [3.3, 6.5] : [15.5]]]) for (const u of us) for (const b of [z - .15, z + h]) g.slab(u, b, 1.7, .15, 0, .06, S); }
    for (const u of [21.5, 22.3]) f.slab(u, 2.6, .4, .16, 0, .04, { mat: 'louver', color: '#4a4a48' });
    const w = k.on('main', 0), P = { mat: 'panel', color: 'panel' }; w.slab(11.1, 3.0, 10.8, 3.25, 0, .05, P); const o = { ...w, p: (a, b, d = 0) => w.p(a, b, d + .05) };
    k.opening(o, { w: 2.2, h: 2.4, type: 'door', leaves: 2, color: 'white', flush: true, glass: 0 }, 7.1, 3.1, true); w.slab(11.1, 6.2, 10.9, .15, 0, .14, { mat: 'metal', color: 'cap' });
    for (const [a, b] of [[8.7, 10.8], [11.5, 13.8], [14.2, 16.5]]) for (let i = 0; i < 3; i++) { const q = (b - a) / 3; k.opening(o, { w: q - .06, h: 1.4, type: 'sash', panes: [1, 1], sill: false }, a + q * (i + .5), 4, true); }
    k.cyl(5, 3, 7.05, .1, 1.6, { mat: 'metal', color: '#b9bcbc', seg: 10 }); k.vent(3, -6, 7.05, .5); k.vent(-5, 7, 7.05, .5);
  }
};
