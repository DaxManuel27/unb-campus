// Sir Leonard Tilley Hall, 1967 + 1970, Larson & Larson. Design: ref/D/tilley-hall/sheet.md
const R = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], K = (a, d, n) => Array.from({ length: n }, (_, i) => a + d * i);
const cornice = { h: .5, out: .4, color: 'trim', mat: 'paint' }, wc = { h: .4, out: .32, color: 'trim', mat: 'paint' }, bands = [{ z: 3.05, h: .25, out: .06, color: 'trim', mat: 'paint' }], roof = { type: 'gable', axis: 'x', over: .4, thick: .16, mat: 'seam', color: 'roof' };
const A = (at, zs = [.3, 4.1, 7.6, 11, 14.2]) => zs.map(z => ({ win: 'A', z, at })), W = at => A(at, [3, 6.6, 10.2]);
const E3 = [1.4, 4.7, 8, 11.3], W15 = [1.7, 5, 8.4, 11.8], G = [17.2, 20.2, 23.2], N8 = K(1.75, 3.2, 9), N6 = K(1.6, 3.25, 6);
export default {
  idx: 25, name: 'Tilley Hall',
  colors: { wall: '#84503f', east: '#935f4d', trim: '#ebe8df', roof: '#56644a', base: '#9a9d92', frame: '#f1eee6', door: '#f0eee6', iron: '#1c1c1e', clad: '#4b4a45' },
  win: {
    A: { w: 1.32, h: 2.02, reveal: 'trim', panes: [4, 2], fw: .12, sill: { h: .16, out: .08 } }, H: { w: 1.3, h: .8, type: 'casement', panes: [2, 1], reveal: 'trim', sill: { h: .1 } }, D: { w: 1.1, h: 1.45, panes: [4, 2], fw: .07, sill: false },
    T: { w: 1.7, h: 6.3, type: 'curtain', panes: [4, 10], bar: .05, depth: .14, reveal: 'trim', surround: { w: .22, mat: 'paint', out: .06 } },
    M: { w: 1.5, h: 2.6, type: 'door', leaves: 2, glass: 1, transom: .5, color: 'door', depth: .2, surround: { w: .3, out: .1 } }, V: { w: 1.75, h: 2.7, type: 'door', leaves: 2, glass: 1, transom: .5, color: '#c9ccca', frame: '#d8dad6', depth: .2 }
  },
  masses: [
    { id: 'slab', poly: R(-23.5, 4.75, 5.3, 21.05), top: 16.75, cornice, bands, roof: { ...roof, h: 3.4 }, faces: { 0: { rows: A([1.6, 4.6]) }, 1: {}, 2: { rows: [...A(N8, [11, 14.2]), ...A(N8.slice(0, 5), [4.1, 7.6]), ...A(N8.slice(0, 4), [.3])] }, 3: { rows: [...A([1.75, 4.95, 8.15, 11.25, 14.35], [4.1, 7.6, 11, 14.2]), ...A([1.75, 4.95, 11.25, 14.35], [.3])] } } },
    { id: 'add', poly: R(5.2, 6.1, 24.8, 19.65), top: 16.55, wall: { color: 'east' }, cornice, bands, roof: { ...roof, h: 2.85 }, faces: { 0: { rows: A([2.6], [6.6, 10.2, 14.2]) }, 3: {}, 1: { rows: [...A([3.7, 6.8, 10]), { win: 'H', z: -1.2, at: [3.7, 6.8, 10] }] }, 2: { rows: [...A(N6, [4.1, 7.6, 11, 14.2]), ...A(N6.slice(1), [.3])], items: [{ win: 'M', u: 1.6, z: -2.6 }] } } },
    { id: 'west', poly: R(-17.3, -24.6, 2, 4.85), top: 13.3, cornice: { ...wc, faces: [3] }, roof: { type: 'none' }, faces: { 0: { hide: true }, 2: { hide: true }, 1: { rows: W([21.2, 24.6, 27.8]) }, 3: { rows: [...W(W15), ...W([27]), { win: 'T', z: 6.6, at: G }, { win: 'H', z: .55, at: [5] }], items: [{ win: 'A', u: 1.7, z: -.6 }] } } },
    { id: 'eastw', poly: R(10, -7.3, 23.35, 6.15), top: 13.3, wall: { color: 'east' }, cornice: { ...wc, faces: [1, 3] }, roof: { type: 'none' }, faces: { 0: { hide: true }, 2: { hide: true }, 1: { rows: W(E3.map(u => u + .3)) }, 3: { rows: W([2, 5.2, 8.4]) } } },
    { id: 'mid', poly: R(1.95, -24.42, 14.6, -7.2), top: 16.5, faces: { 0: { hide: true }, 1: { hide: true }, 3: { hide: true }, 2: { rows: W([6.6, 10.2]) } }, roof: { type: 'none' } },
    { id: 'low', poly: R(2, -7.3, 10, -4.5), top: 5.65, faces: { 0: { hide: true }, 1: { hide: true }, 3: { hide: true } }, roof: { type: 'flat', parapet: .1, cap: 'trim' } },
    { id: 'front', poly: R(-20.25, -20.35, -17.2, -10.75), top: 6.4, bands: [{ z: 6.1, h: .3, out: .08, color: 'trim', mat: 'paint', faces: [0, 2, 3] }], roof: { type: 'flat', parapet: .3, cap: 'trim' }, faces: { 1: { hide: true }, 3: { rows: [{ win: 'M', z: 2.4, at: [2.1, 4.8, 7.5] }] } } },
    { id: 'vest', poly: R(-25.3, 10.93, -23.4, 14.63), top: 2.75, roof: { type: 'barrel', axis: 'x', h: .55, over: .3, thick: .2, mat: 'seam', color: '#d9d4c2', fascia: '#e5dfcd' }, faces: { 1: { hide: true }, 3: { items: [{ win: 'V', u: 1.85, z: -1.1 }] } } }
  ],
  extra(k) {
    const T = { mat: 'paint', color: 'trim' }, S = { mat: 'seam', color: 'roof' }, C = { mat: 'concrete', color: 'base' }, I = { mat: 'metal', color: 'iron' }, X = { mat: 'panel', color: 'clad' }, DK = { mat: 'membrane', color: '#77756e' }, B = { mat: 'brick', color: 'wall' };
    // mansards: steep strips on the open sides, flat deck behind
    const z0 = 13.3, z1 = 16.55, n = 1.1, slope = (x, ya, yb, d) => { const a = [x, ya, z0], b = [x, yb, z0], c = [x + d * n, yb, z1], e = [x + d * n, ya, z1]; d > 0 ? k.quad(b, a, e, c, S) : k.quad(a, b, c, e, S); };
    slope(-17.3, -24.5, 5, 1); slope(23.35, -7.1, 6.3, -1); slope(10, -7.3, 6.3, 1); k.box(-7.1, -9.75, 16.3, 18.3, 29.4, .25, DK); k.box(16.7, -.45, 16.3, 11.2, 13.6, .25, DK); k.box(1.95, -1.3, 13.2, .1, 12.4, 3.35, X);
    const dm = (x, y, face) => k.dormer({ x, y, z: 13.75, face, w: 1.6, h: 1.8, depth: 1.5, win: 'D', wz: .2, roof: 'arch', rise: .38, over: .16, color: 'trim', roofColor: 'trim', roofMat: 'paint' });
    for (const u of [...W15, ...G, 27]) dm(-17.2, 4.85 - u, '-x'); for (const u of E3) dm(23.25, u - 7, '+x');
    // core and plant
    k.box(3.2, -15.85, 16, 22.8, 17.1, 2.2, X); k.box(3.2, -15.85, 18.15, 22.5, 16.8, .08, DK); for (const [x, y, dx, dy, t] of [[3.7, -10.5, 3, 3, 20.6], [10.3, -15, 3, 6, 19.4], [3.7, -20.5, 3, 7, 19.7], [10.5, -11.5, 3.5, 2.2, 19.4]]) k.box(x, y, 18, dx, dy, t - 18, { mat: 'panel', color: '#6b6a64' }); k.box(-4.5, 7.4, 16.4, 13, 5.2, 3.05, X);
    // concrete base that steps with the ground
    const pl = (id, face, h, a = 0, b) => { const f = k.on(id, face); b ??= f.len; const q = Math.ceil((b - a) / 2.2); for (let i = 0; i < q; i++) { const u = a + (i + .5) * (b - a) / q, g = f.ground(u); f.box(u, g - 1, (b - a) / q, 1 + h, .04, C); } };
    pl('slab', 2, .6, 0, 15); pl('slab', 3, .35, 0, 6.4); pl('slab', 3, .35, 10.2, 16.3); pl('slab', 0, .3, 0, 6.1); pl('add', 2, .6, 2.8); pl('add', 1, .4); pl('west', 3, .45, 0, 15.4); pl('west', 3, .3, 25.3); pl('eastw', 1, .4); pl('front', 3, .2);
    const w = k.on('west', 3); w.box(3.4, 2.1, 6.8, .25, .06, T);
    // west door: stone surround, segmental hood, lanterns
    const lamp = (f, u, z) => { f.box(u, z, .22, .5, .24, { ...I, fine: true }); f.box(u, z + .08, .15, .32, .28, { mat: 'paint', color: '#efe6c8', fine: true }); };
    const v = k.on('vest', 3), ST = { mat: 'ashlar', color: 'trim' }; for (const s of [-1, 1]) { v.box(1.85 + s * 1.05, -1.15, .34, 2.95, .1, ST); lamp(v, 1.85 + s * 1.5, .7); } v.box(1.85, 1.6, 2.44, .4, .12, ST); v.box(1.85, 2.45, 4.1, .3, .3, T); v.steps({ u: 1.85, w: 2.6, z: -1.08, rise: .17, landing: 1.2, ...C });
    // main entrance
    const f = k.on('front', 3); f.text('SIR LEONARD TILLEY HALL', 4.8, 5.52, .38, { color: '#dedcd4', w: 7, font: '600 100px Georgia,serif' }); for (const u of [2.1, 4.8, 7.5]) { f.box(u, 5.02, 2.3, .16, .16, ST); }
    f.steps({ u: 4.8, w: 9.4, z: 2.4, landing: 3, rise: .5, ...C }); for (const u of [.2, 9.4]) { const [x, y] = f.p(u, 0, 3.2); k.box(x, y, 1, .8, .8, 2.5, B); k.box(x, y, 3.5, .95, .95, .15, T); k.cyl(x, y, 3.65, .05, 2, { ...I, seg: 6 }); k.cyl(x, y, 5.6, .11, .45, { mat: 'paint', color: '#efe6c8', r2: .17, seg: 8 }); k.cone(x, y, 6.05, .22, .25, { ...I, seg: 8 }); }
    // north door of the addition, flood lights
    const e = k.on('add', 2); e.box(1.6, .1, 2.5, .2, .22, ST); e.steps({ u: 1.6, w: 2.2, z: -2.55, rise: .17, landing: 1, ...C }); k.on('add', 1).box(6.8, 13.4, .4, .3, .3, I);
    // sign post
    { const x = -31.5, y = 6.5, g = k.ground(x, y); for (const s of [-1, 1]) k.box(x, y + s * .75, g - .3, .12, .12, 2.7, T); k.box(x, y, g + .9, .1, 1.45, 1.35, { mat: 'paint', color: '#f3f3f0' }); }
  }
};
