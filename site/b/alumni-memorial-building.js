// Alumni Memorial Building, 1955. Design: ref/F/alumni-memorial-building/sheet.md
const P = [[-8.55, 19.9], [-8.45, -11.29], [-6.8, -11.3], [-6.8, -18.28], [-5.62, -18.28], [-5.61, -21.11], [6.87, -21.16], [6.84, -12.05], [8.04, -12.1], [8.01, 13.13], [12.56, 13.15], [12.54, 19.9]], ev = (a, s, n) => Array.from({ length: n }, (_, i) => a + i * s);
export default {
  idx: 78, name: 'Alumni Memorial Building',
  colors: { wall: '#8a4a3a', trim: '#e8e6df', frame: '#eceae3', panel: '#dfe0dc', dark: '#3b3d3e', stone: '#a9a69c' },
  win: { S: { w: 2.9, h: 1.6, type: 'open' } },
  masses: [
    { id: 'main', poly: P, z0: -1.5, top: 7, base: { h: .15, mat: 'concrete' }, bands: [{ z: 6.68, h: .32, out: .1, mat: 'paint', color: 'trim' }], roof: { type: 'flat', parapet: .1, cap: 'dark', capH: .06, capOut: .14, mat: 'gravel' },
      faces: { 0: { items: [{ win: { w: 2.8, h: 2.6, type: 'door', leaves: 2, side: .5, transom: .5, glass: 1, color: 'dark' }, u: 10.6, z: 1.95 }] } } },
    { id: 'lift', poly: [[-9, 6.7], [-9, 4], [-5.5, 4], [-5.5, 6.7]], z0: 0, top: 8.7, roof: { type: 'flat', parapet: .1, cap: 'dark' } },
    { id: 'stack', poly: [[-8.88, -6.88], [-8.88, -8.97], [-7, -8.97], [-7, -6.88]], z0: 0, top: 7.02, roof: { type: 'flat', parapet: .05, cap: 'dark' } },
    { id: 'annex', poly: [[-11.95, -11.35], [-11.95, -18.26], [-6.75, -18.28], [-6.75, -11.35]], z0: -1, top: 2.95, bands: [{ z: 2.7, h: .25, out: .06, mat: 'paint', color: 'trim' }], roof: { type: 'flat', parapet: .05, cap: 'dark', mat: 'gravel' }, faces: { 2: { hide: true }, 1: { items: [{ win: { w: 1, h: 2.1, type: 'door', color: 'dark' }, u: 2.4, z: .15 }] } } }
  ],
  extra(k) {
    // 1955 window: narrow light split in two beside one large light, white frame proud of the brick
    const T = { mat: 'paint', color: 'trim' }, lite = (f, u, z, w, h, r = 1) => k.opening(f, { w, h, type: 'fixed', panes: [1, r], sill: false, fw: .05 }, u, z, true);
    const W = (f, u, z, w = 1.95, h = 1.65) => { f.slab(u, z - .1, w + .2, .1, 0, .12, { mat: 'stone', color: 'stone' }); const n = w * .32; lite(f, u - w / 2 + n / 2, z, n, h, 2); lite(f, u + n / 2, z, w - n, h); };
    const box = (f, a, b, z0, z1, o, n) => { const m = (a + b) / 2, w = b - a; f.slab(m, z0, w, .12, 0, o, T); f.slab(m, z1 - .12, w, .12, 0, o, T); for (const s of [a + .06, b - .06]) f.slab(s, z0, .12, z1 - z0, 0, o, T); f.slab(m, z0 + .1, w - .2, .35, 0, .12, T); const q = (w - .5) / n; for (let i = 0; i < n; i++) { lite(f, a + .25 + q * (i + .5), z0 + 1.1, q - .02, z1 - z0 - 1.3); lite(f, a + .25 + q * (i + .5), z0 + .45, q - .02, .63); } };
    const N = k.on('main', 8); box(N, 1.5, 5.6, 3, 6, .45, 4); for (const u of [8.8, 11.8, 14.85, 17.9, 22]) W(N, u, 4.1); for (const u of [8.7, 11.75, 14.8, 17.9]) W(N, u, .7);
    const E = k.on('main', 10); box(E, 1.6, 5, 3.3, 5.8, .35, 3); W(E, 3.3, .7, 2.9, 1.6);
    for (const [i, us] of [[6, ev(1.55, 3, 3)], [5, ev(1.7, 3.05, 4)], [11, ev(2.4, 3.2, 6)]]) for (const u of us) { W(k.on('main', i), u, 4.1); W(k.on('main', i), u, i === 11 && u > 10 ? 1.6 : .8, 1.95, i === 11 && u > 10 ? 1 : 1.65); }
    const R = k.on('main', 0); for (const u of [2, 5, 17.6, 20.6, 23.6]) { W(R, u, 4.1); W(R, u, 2.2, 1.95, 1); }
    // entrance porch in the corner
    k.prism([[7.9, 7.5], [9.2, 7.5], [11.6, 11.2], [11.6, 13.2], [7.9, 13.2]], 3.12, 3.35, T); k.prism([[7.9, 7.4], [9.25, 7.4], [11.7, 11.15], [11.7, 13.2], [7.9, 13.2]], 3.33, 3.41, { mat: 'metal', color: 'dark' }); k.cyl(8.9, 7.8, -.4, .05, 3.6, { ...T, seg: 10 });
    k.prism([[7.9, 8], [9.3, 8], [11.4, 11.2], [11.4, 13.2], [7.9, 13.2]], -1, .02, { mat: 'concrete' }); k.opening(N, { w: 2.8, h: 2.9, type: 'door', leaves: 2, side: .85, transom: .5, glass: 1, color: 'dark', frame: 'dark' }, 22.6, .05, true); k.on('main', 9).slab(1.8, 0, 3.55, 3.1, 0, .07, { mat: 'sidingv', color: 'panel' });
    k.vent(2.5, 2, 6.9, .8); k.vent(3, 11, 6.9, .9); k.vent(-3, 4, 6.9, .6); k.hvac(1, -15, 6.9, 1.6, 1.2, .7);
  }
};
