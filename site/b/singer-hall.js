// Singer Hall, 1987, Mott Myles & Chatwin. Design: ref/D/singer-hall/sheet.md
const P = [[16.85, 20.65], [8.15, 20.61], [8.11, 3.29], [-23.86, 3.27], [-23.85, -8.27], [-14.63, -8.27], [-14.66, -10.84], [5.41, -10.81], [5.38, -9.72], [16.85, -9.74]];
const C4 = [1.7, 4.7, 7.6], C8 = [2.2, 5.6, 9], C6 = Array.from({ length: 7 }, (_, i) => 1.45 + 2.87 * i), C9 = [2.2, 5.3, 8.4, 11.5, 14.6, 22.7, 26, 29.2], C3 = [2.2, 5.7, 9.2];
const rows = (at, zs = [3.85, 7.45]) => zs.map(z => ({ win: 'A', z, at }));
export default {
  idx: 82, name: 'Singer Hall',
  colors: { wall: '#8c5443', trim: '#e9e6dc', roof: '#475239', base: '#a9a69b', frame: '#f1eee6', door: '#f2f0ea', iron: '#1c1c1e', green: '#2f4d42' },
  win: {
    A: { w: 1.34, h: 2.17, reveal: 'trim', panes: [4, 2], fw: .13, sill: { h: .16, out: .08 }, head: { h: .3, ext: .08, mat: 'brick', color: '#7a4536', out: .012 } }, G: { w: 1.34, h: 1.9, reveal: 'trim', panes: [4, 2], fw: .13, sill: { h: .14, out: .08 } }, L: { w: 1.3, h: .9, type: 'casement', panes: [2, 1], reveal: 'trim' }, D: { w: 1.08, h: 1.5, panes: [4, 2], fw: .07, sill: false },
    E: { w: 2.5, h: 2.7, type: 'door', leaves: 2, glass: .8, panes: [2, 4], transom: .5, side: .35, color: 'door', depth: .25 },
    C: { w: 4.2, h: 10.4, type: 'curtain', panes: [5, 15], spandrel: [4, 9], spandrelColor: 'green', bar: .07, depth: .1, fin: .12, reveal: 'trim', surround: { w: .12, mat: 'paint' } }
  },
  masses: [{
    id: 'main', poly: P, top: 10.6, cornice: { h: .4, out: .32, color: 'trim', mat: 'paint', faces: [3, 4, 5, 6, 7, 8, 9] }, roof: { type: 'none' },
    faces: { 0: { hide: true }, 1: { hide: true }, 2: { hide: true }, 3: { rows: [...rows(C3), { win: 'L', z: 2.65, at: [2.2, 5.7] }] }, 4: { rows: rows(C4) }, 8: { rows: rows(C8) }, 6: { rows: [...rows(C6, [7.45]), ...rows(C6.filter((_, i) => i !== 3), [3.85])], items: [{ win: 'E', u: 10.05, z: 2.95 }] }, 9: { rows: [...rows(C9), { win: 'G', z: .2, at: C9 }], items: [{ win: 'C', u: 18.7, z: 0 }] } }
  }],
  extra(k) {
    const T = { mat: 'paint', color: 'trim' }, S = { mat: 'seam', color: 'roof' }, ST = { mat: 'ashlar', color: 'trim' }, B = { mat: 'concrete', color: 'base' }, I = { mat: 'metal', color: 'iron' };
    // mansard along the open sides, straight ends against Tilley
    const Q = [...P.slice(3), [16.85, 20.75]], n = 1.05, seg = Q.slice(1).map((b, i) => { const a = Q[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return { d, p: [a[0] - d[1] * n, a[1] + d[0] * n] }; });
    const X = Q.map((p, i) => { if (!i || i === Q.length - 1) { const s = seg[Math.max(0, i - 1)], q = [p[0] - s.d[1] * n, p[1] + s.d[0] * n]; return q; } const a = seg[i - 1], b = seg[i], c = a.d[0] * b.d[1] - a.d[1] * b.d[0], t = ((b.p[0] - a.p[0]) * b.d[1] - (b.p[1] - a.p[1]) * b.d[0]) / c; return [a.p[0] + a.d[0] * t, a.p[1] + a.d[1] * t]; });
    for (let i = 0; i + 1 < Q.length; i++) { k.quad([...Q[i], 10.6], [...Q[i + 1], 10.6], [...X[i + 1], 13.75], [...X[i], 13.75], S); k.beam([...X[i], 13.77], [...X[i + 1], 13.77], .16, .08, S); }
    k.prism([...X, [8.15, 20.75], [8.11, 3.35]], 13.4, 13.76, { mat: 'membrane', color: '#77756e' });
    const dm = (face, us) => { const f = k.on('main', face), dir = { 3: '-x', 4: '-y', 6: '-y', 8: '-y', 9: '+x' }[face]; for (const u of us) { const [x, y] = f.p(u, 0, -.1); k.dormer({ x, y, z: 10.95, face: dir, w: 1.65, h: 1.95, depth: 1.5, win: 'D', wz: .25, roof: 'arch', rise: .42, over: .16, color: 'trim', roofColor: 'trim', roofMat: 'paint' }); } };
    dm(3, C3); dm(4, C4); dm(6, C6); dm(8, C8); dm(9, [2.2, 5.3, 8.4, 11.5, 14.6, 18.7, 22.7, 26, 29.2]); k.box(9.3, 14.5, 13.5, 1.6, 4, .9, { mat: 'panel', color: '#6b6a64' });
    const pl = (face, h) => { const f = k.on('main', face), q = Math.ceil(f.len / 2.2); for (let i = 0; i < q; i++) { const u = (i + .5) * f.len / q; if (face === 9 && u > 16 && u < 20.5) continue; f.box(u, f.ground(u) - 1, f.len / q, 1 + h, .03, B); } }; for (const i of [3, 4, 5, 6, 7, 8, 9]) pl(i, .15);
    // entrance: pilasters, entablature, solid segmental arch
    const f = k.on('main', 6), u = 10.05, z = 2.95; for (const s of [-1, 1]) { f.box(u + s * 1.5, z - .5, .46, 3.3, .25, ST); f.box(u + s * 1.5, z + 2.65, .56, .15, .32, ST); f.box(u + s * 2.1, 5, .22, .5, .24, { ...I, fine: true }); f.box(u + s * 2.1, 5.08, .15, .32, .28, { mat: 'paint', color: '#efe6c8', fine: true }); }
    f.box(u, z + 2.66, 2.6, .16, .1, ST); f.box(u, z + 2.8, 3.7, .3, .35, ST); const N = 12, r = t => 1.0 * (1 - (2 * t - 1) ** 2); for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N, x = t => u + (t - .5) * 3.8, h = (z0a, z0b, z1a, z1b, o) => k.hexa([f.p(x(a), z0a, o), f.p(x(b), z0b, o), f.p(x(b), z0b, 0), f.p(x(a), z0a, 0), f.p(x(a), z1a, o), f.p(x(b), z1b, o), f.p(x(b), z1b, 0), f.p(x(a), z1a, 0)], k.opt(ST)), q = z + 3.1; h(q, q, q + r(a), q + r(b), .28); h(q + r(a) - .02, q + r(b) - .02, q + r(a) + .2, q + r(b) + .2, .5); }
    f.steps({ u, w: 3.6, z, rise: .17, landing: 1.6, ...B });
    // stair glazing: door, canopy, downpipe
    const e = k.on('main', 9); e.window({ w: 1.7, h: 2.2, type: 'door', leaves: 2, glass: 1, color: 'door' }, 17.5, -.05); e.slab(17.5, 2.3, 2.1, .18, 0, 1.1, T); e.box(16, -.5, .12, 10.7, .12, { mat: 'metal', color: '#3a3230' });
    // benches and sign boards along the front
    const bench = x => { const y = -14.2, g = k.ground(x, y), W = { mat: 'wood', color: '#e9e7e0', fine: true }; k.box(x, y, g + .42, 1.7, .45, .06, W); k.box(x, y + .25, g + .55, 1.7, .05, .4, W); for (const s of [-1, 1]) k.box(x + s * .75, y, g - .1, .07, .45, .55, W); }; bench(-10); bench(1);
    for (const x of [-21, 14]) { const y = -13.5, g = k.ground(x, y); for (const s of [-1, 1]) k.box(x + s * .85, y, g - .3, .1, .1, 2.3, T); k.box(x, y, g + .8, 1.6, .08, 1.1, { mat: 'paint', color: '#f3f3f0' }); }
  }
};
