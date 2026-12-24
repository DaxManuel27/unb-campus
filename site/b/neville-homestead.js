// Neville Homestead, farmhouse of 1876, moved 1969. Sheet: ref/E/neville-homestead/sheet.md
const T = { mat: 'paint', color: 'trim' }, X = [[-3.72, -5.32], [4.78, -5.32], [4.78, 5.36], [-3.72, 5.36]];
export default {
  idx: 859, name: 'Neville Homestead', colors: { wall: '#d2cab6', trim: '#d8d0bd', roof: '#4b4249', dark: '#2b2624', base: '#9c978d', frame: '#2b2624' },
  win: { H: { w: 1, h: 1.75, panes: [3, 2], frame: 'dark', surround: { w: .13, out: .05, color: 'dark', mat: 'paint' }, sill: { h: .08, out: .09, color: 'dark', mat: 'paint' }, head: { type: 'hood', h: .14, out: .05, color: 'dark', mat: 'paint' } }, P: { w: 1, h: 1.6, panes: [3, 2], frame: 'dark', surround: { w: .13, out: .05, color: 'dark', mat: 'paint' }, sill: { h: .08, out: .09, color: 'dark', mat: 'paint' } }, D: { w: 1, h: 2.15, type: 'door', glass: .4, color: 'dark', frame: 'dark', surround: { w: .13, out: .05, color: 'dark', mat: 'paint' } } },
  masses: [
    { id: 'house', poly: X, top: 5.28, wall: { mat: 'siding', color: 'wall' }, base: { h: .4, mat: 'concrete', color: 'base' }, roof: { type: 'gable', axis: 'y', h: 3.68, ridge: .72, over: .3, mat: 'shingle' }, faces: {
      0: { rows: [{ win: 'H', z: .8, at: [2.7, 6] }, { win: 'H', z: 4, at: [2.9, 5.9] }] }, 1: { rows: [{ win: 'H', z: .8, at: [2, 5.34, 8.7] }] }, 2: { rows: [{ win: 'H', z: .75, at: [2.5, 5.8] }, { win: 'H', z: 4, at: [2.6, 5.6] }] },
      3: { rows: [{ win: 'P', z: 1.2, at: [1.3, 3.4, 7.4, 9.5] }], items: [{ win: 'D', u: 5.36, z: .72 }] } } },
    { id: 'dormer', poly: [[-3.76, -1.45], [.3, -1.45], [.3, 1.4], [-3.76, 1.4]], z0: 4.6, top: 6.35, wall: { mat: 'siding', color: 'wall' }, roof: { type: 'gable', axis: 'x', h: 2.28, over: .24, mat: 'shingle', thick: .14 }, faces: { 1: { hide: true }, 3: { items: [{ win: 'H', u: 1.425, z: 5.3 }] } } }
  ],
  extra(k) {
    for (const [x, y] of X) k.box(x + (x < 0 ? .06 : -.06), y + (y < 0 ? .06 : -.06), .4, .2, .2, 4.9, T);
    // verandah along the W side
    const f = k.on('house', 3), L = f.len, O = 1.42, S = { mat: 'shingle', color: 'roof' }; f.slab(L / 2, -.6, L, 1.2, 0, 1.25, { mat: 'wood', color: '#8d8573' });
    const q = (u, z, d) => f.p(u, z, d); k.quad(q(-.12, 3.38, O), q(L + .12, 3.38, O), q(L + .12, 4.2, 0), q(-.12, 4.2, 0), S); k.quad(q(-.12, 3.3, O), q(-.12, 4.12, 0), q(L + .12, 4.12, 0), q(L + .12, 3.3, O), T); f.slab(L / 2, 3.24, L + .24, .16, O - .06, O + .01, T); f.slab(L / 2, 3.02, L, .26, 1.08, 1.2, T);
    for (const u of [.1, L]) k.mesh(u < 1 ? [q(u - .1, 3.2, 1.2), q(u - .1, 3.2, 0), q(u - .1, 4.15, 0)] : [q(u, 3.2, 0), q(u, 3.2, 1.2), q(u, 4.15, 0)], T);
    for (let i = 0; i < 6; i++) { const [x, y] = q(.1 + (L - .2) * i / 5, 0, 1.14); k.box(x, y, .6, .14, .14, 2.45, T); k.box(x, y, .6, .2, .2, .22, T); k.box(x, y, 2.78, .24, .24, .16, { mat: 'paint', color: '#efeadd' }); }
    f.steps({ u: 5.36, w: 1.8, z: .6, out: 1.25, mat: 'wood', color: '#8d8573' });
  }
};
