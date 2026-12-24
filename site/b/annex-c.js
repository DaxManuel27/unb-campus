// Annex C, former veterinary laboratory. Design: ref/D/annex-c/sheet.md
const R = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const U0 = [1.7, 3.9, 7, 9.4, 12, 14.5, 17.1], U1 = [2.2, 4.9, 7.8, 10.8, 13, 15.1, 17.5];
export default {
  idx: 370, name: 'Annex C',
  colors: { wall: '#96443a', trim: '#f0eee8', roof: '#2e3231', base: '#dcdbd9', frame: '#f4f2ec', door: '#f0eee8' },
  win: { L: { w: 1.3, h: 1.75, reveal: 'trim', panes: [4, 2], fw: .08, depth: .06, surround: { w: .18, mat: 'paint', out: .05 }, sill: { h: .1, out: .1, mat: 'paint' } }, U: { w: 1.3, h: 1.35, reveal: 'trim', panes: [4, 2], fw: .08, depth: .06, surround: { w: .18, mat: 'paint', out: .05 }, sill: { h: .1, out: .1, mat: 'paint' } },
    B: { w: 1.4, h: .7, type: 'casement', panes: [2, 1], tint: '#2c3a34', frame: '#5d6a60', depth: .15, sill: false }, D: { w: 1, h: 2.05, type: 'door', glass: .45, panes: [3, 2], color: 'door', surround: { w: .16, mat: 'paint', out: .05 } } },
  masses: [
    { id: 'main', poly: R(-4.95, -9.37, 4.85, 9.97), top: 6.6, wall: { mat: 'siding', color: 'wall' }, base: { h: .9, mat: 'concrete', color: 'base' }, cornice: { h: .28, out: .3, color: 'trim', mat: 'paint' }, roof: { type: 'gable', axis: 'y', h: 2.2, over: .38, mat: 'shingle', color: 'roof' },
      faces: { 0: { items: [{ win: 'L', u: 1.3, z: 1.35 }, { win: 'U', u: 1.3, z: 4.65 }, { win: 'L', u: 6, z: 1.35 }, { win: 'U', u: 6, z: 4.65 }] },
        1: { rows: [{ win: 'L', z: 1.45, at: U1 }, { win: 'U', z: 4.65, at: U1 }, { win: 'B', z: .05, at: U1 }] },
        2: { rows: [{ win: 'L', z: 1.35, at: [1.8, 8] }, { win: 'U', z: 4.65, at: [1.8, 5.3, 8] }], items: [{ win: 'D', u: 5.3, z: 1.05 }] },
        3: { rows: [{ win: 'L', z: 1.35, at: U0 }, { win: 'U', z: 4.65, at: U0.slice(1) }] } } },
    { id: 'bump', poly: R(-2.21, -10.6, -.05, -9.3), top: 7.1, wall: { mat: 'siding', color: 'wall' }, base: { h: .5, mat: 'concrete', color: 'base' }, roof: { type: 'flat', parapet: .05, cap: 'trim' } },
    { id: 'shed', poly: R(2.72, -11.3, 4.3, -9.3), top: 1.95, wall: { mat: 'siding', color: 'wall' }, base: { h: .1, mat: 'concrete', color: 'base' }, roof: { type: 'shed', dir: '+y', h: .35, over: .12, mat: 'shingle', color: 'roof' }, faces: { 0: { items: [{ win: { w: .95, h: 1.9, type: 'door', color: 'door' }, u: .79, z: -.05 }] } } }
  ],
  extra(k) {
    const T = { mat: 'paint', color: 'trim' };
    // white foundation is lower on the west side
    const W = k.on('main', 3); W.box(W.len / 2, .32, W.len, .58, .012, { mat: 'siding', color: 'wall' });
    for (const i of [0, 1, 2, 3]) { const f = k.on('main', i), z = i === 3 ? .32 : .9; for (const u of [.075, f.len - .075]) f.box(u, z, .17, 6.5 - z, .035, T); }
    W.box(1.7, 5.3, 1.4, .5, .06, T); W.box(1.7, 5.2, 1.1, .7, .06, T); W.text('13', .75, 3.4, .28, { color: '#f0eee8' });
    // north porch
    const N = k.on('main', 2); N.portico({ u: 5.3, w: 2.7, z0: 1, z1: 3.1, out: 1.65, n: 2, r: .1, ent: .35, over: .12, roof: 'gable', pitch: .65, color: 'trim', roofColor: 'roof', deckMat: 'wood', deckColor: '#8b8880' }); N.steps({ u: 5.3, w: 1.5, z: 1, out: 1.65, mat: 'wood', color: '#8b8880', rails: true, railColor: '#e8e6e0' });
    k.cyl(0, 8.5, 8.7, .28, .75, { mat: 'metal', color: '#2a2c2c', seg: 12 }); k.box(0, -6, 8.3, 1, 1.2, 1.35, { mat: 'metal', color: '#2a2c2c' }); k.cyl(-2.7, .5, 7.7, .05, 1.1, { mat: 'paint', color: '#e8e6e0', seg: 8 });
  }
};
