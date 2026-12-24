// NRC Institute for Information Technology, about 2002. Design: ref/D/national-research-council/sheet.md (walls follow the scan, not the footprint)
const R = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const cornice = { h: .6, out: .45, color: 'trim', mat: 'paint' }, bands = [{ z: 4, h: .25, out: .05, color: 'trim', mat: 'paint' }], roof = { type: 'hip', over: .5, mat: 'seam', color: 'roof' };
// windows in pairs, about 3 m apart
const W = (at, zs = [.9, 5, 9.6]) => zs.map(z => ({ win: 'A', z, at })), run = (a, b) => { const n = Math.floor((b - a - 1.6) / 3), m = (a + b) / 2; return Array.from({ length: n }, (_, i) => m + (i - (n - 1) / 2) * 3); };
export default {
  idx: 27, name: 'National Research Council', also: [1214],
  colors: { wall: '#96503c', trim: '#ebe9e2', roof: '#a5b092', base: '#c9c4b7', frame: '#eceae4', dark: '#2b3034' },
  win: { A: { w: 1.3, h: 1.6, type: 'casement', panes: [2, 2], sill: { h: .14, out: .06 }, head: { h: .2, ext: .05 } }, V: { w: 1.5, h: 11.5, type: 'curtain', panes: [2, 9], frame: '#50565a', tint: '#26303a', sill: false }, E: { w: 5, h: 3.1, type: 'curtain', panes: [5, 2], sill: false }, D: { w: 1.9, h: 2.4, type: 'door', leaves: 2, glass: 1, color: '#d9d9d4' } },
  masses: [
    { id: 'main', poly: R(-12.5, -18, 17.9, 20.2), top: 12.92, base: { h: -.2, mat: 'concrete', color: 'base' }, cornice, bands, roof: { ...roof, h: 8.65 }, faces: { 0: { rows: W([2.5, 27.9]) }, 1: { rows: W([...run(0, 13.2), ...run(24.8, 38.2)]) }, 2: { rows: W([28.1], [-3, .9, 5, 9.6]), items: [{ win: 'V', u: 3.2, z: .5 }] }, 3: { rows: [...W([...run(0, 16), ...run(22, 38.2)])], items: [{ win: 'D', u: 18.2, z: -.35 }, { win: 'A', u: 19, z: 5 }, { win: 'A', u: 19, z: 9.6 }] } } },
    { id: 'wing', poly: R(-7.1, -23.2, 12.8, 24.75), top: 12.92, base: { h: -.2, mat: 'concrete', color: 'base' }, cornice, bands, roof: { ...roof, h: 5.8 }, faces: { 0: { rows: [...W([2.2, 5.2, 14.7, 17.7]), ...W([8.45, 11.45], [5, 9.6])], items: [{ win: 'E', u: 9.7, z: .1 }] }, 1: { rows: W([2.6]) }, 3: { rows: W([2.3], [-3, .9, 5, 9.6]) }, 2: { rows: [...W([2.2, 5.2, 14.7, 17.7], [-3, .9, 5, 9.6]), ...W([8.45, 11.45], [.9, 5, 9.6])], items: [{ win: 'E', u: 9.8, z: -4.6 }] } } },
    { id: 'bump', poly: R(17, -4.2, 18.75, 6), top: 12.85, base: { h: -.2, mat: 'concrete', color: 'base' }, cornice, bands, roof: { type: 'flat', parapet: .1, cap: 'trim', mat: 'membrane' }, faces: { 3: { hide: true }, 1: { rows: W([2.1, 5.1, 8.1]) } } }
  ],
  extra(k) {
    // cross ridge ending in small gablets
    k.mass({ id: 'cross', poly: R(-2.35, -18.2, 8.05, 17.6), z0: 15.2, top: 15.72, wall: { mat: 'seam', color: 'roof' }, roof: { type: 'gable', axis: 'y', h: 3, thick: .06, mat: 'seam', color: 'roof' }, faces: { 1: { hide: true }, 3: { hide: true } } });
    const T = { mat: 'paint', color: 'trim' }, L = { mat: 'louver', color: '#e4e5e2' }, C = { mat: 'concrete', color: 'base' }, X = { mat: 'panel', color: '#a3a5a4' };
    // rooftop units
    for (const [y, dx] of [[4.2, 6], [-2.3, 5]]) { k.box(2.7, y, 19.5, dx, 2, 3.6, { mat: 'panel', color: '#eceeec' }); for (const s of [-1, 1]) { k.box(2.7, y + s * 1.01, 21.7, dx - .6, .04, 1, L); k.cyl(2.7 + s * dx / 4, y, 23.1, .85, 1.1, { mat: 'panel', color: '#f1f2f0', seg: 18 }); k.cyl(2.7 + s * dx / 4, y, 24.2, .7, .04, { mat: 'metal', color: '#6f7375', seg: 18 }); } }
    // plant well on the east slope, drawn as a dark-walled deck with two units
    k.box(15.2, .4, 12.6, 5.4, 9, .16, { mat: 'membrane', color: '#77756e' }); for (const y of [3.5, -2.3]) { k.box(16.2, y, 12.7, 3, 3, 2.7, X); k.cyl(16.2, y, 15.4, 1, .2, { mat: 'metal', color: '#6f7375', seg: 18 }); }
    // barrel canopies
    const can = (id, face, u, w, out, z, h, zg) => { const f = k.on(id, face), n = 10, r = t => h * (1 - (2 * t - 1) ** 2), O = k.opt({ mat: 'seam', color: 'roof' }), U = k.opt(T); for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, x = t => u + (t - .5) * w, P = (t, d, e) => f.p(x(t), z + r(t) + e, d); k.hexa([P(a, out, -.18), P(b, out, -.18), P(b, 0, -.18), P(a, 0, -.18), P(a, out, 0), P(b, out, 0), P(b, 0, 0), P(a, 0, 0)], O); k.hexa([P(a, out + .03, -.25), P(b, out + .03, -.25), P(b, out - .1, -.25), P(a, out - .1, -.25), P(a, out + .03, .03), P(b, out + .03, .03), P(b, out - .1, .03), P(a, out - .1, .03)], U); }
      for (const s of [-1, 1]) { const [px, py] = f.p(u + s * (w / 2 - .25), 0, out - .3), g = k.ground(px, py); k.cyl(px, py, g - .3, .16, z - g + .35, { mat: 'paint', color: 'trim', seg: 12 }); } f.slab(u, zg - .6, w, .6, 0, out, C); };
    can('wing', 0, 9.7, 6, 1.9, 3.5, .7, .1); can('wing', 2, 9.7, 7, 2.3, -.1, .7, -4.6); can('main', 3, 18.2, 4.5, 3.8, 2.4, .5, -.35);
    k.on('wing', 0).window('D', 9.7, .1); k.on('wing', 2).window('D', 9.8, -4.6);
    const c = k.on('main', 2); c.box(4.3, -4, .55, 16, .25, T);
  }
};
