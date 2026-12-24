// Low RPC lab/office block (no photo; scan + sheet). Design: ref/G/unnamed-100/sheet.md
const W = { win: 'W', z: 1.1 };
export default {
  idx: 100, name: 'RPC laboratory block',
  colors: { wall: '#75493c', trim: '#a8a196', cap: '#4a4a48', frame: '#c9cbca', base: '#97928a' },
  win: { W: { w: 1.5, h: 1.4, type: 'casement', panes: [2, 1], sill: { h: .1, out: .05 } }, D: { w: 2, h: 2.5, type: 'door', leaves: 2, glass: 1, color: '#4a4a48', transom: .4, frame: 'cap' }, S: { w: 1, h: 2.4, type: 'curtain', panes: [1, 2], frame: 'cap' } },
  masses: [
    { id: 'main', poly: [[16.7, -7.95], [16.75, 8.35], [-16.65, 8.3], [-16.7, -8.1]], top: 3.88, base: { h: .25, mat: 'concrete', color: 'base' }, roof: { type: 'flat', parapet: .1, cap: 'cap', capH: .15, capMat: 'paint' },
      faces: { 3: { rows: [{ ...W, n: 5, m: .4 }] }, 0: { rows: [{ ...W, n: 5, m: .4 }] }, 1: { rows: [{ ...W, at: [1.6, 6.2] }, { ...W, at: [17, 20.2, 23.4, 26.6, 30.6] }] }, 2: { rows: [{ ...W, n: 5, m: .4 }] } } },
    { id: 'north', poly: [[-11.34, 7], [-6.56, 7], [-6.56, 9.3], [-11.34, 9.3]], top: 4, base: { h: .25, mat: 'concrete', color: 'base' }, roof: { type: 'flat', parapet: .1, cap: 'cap', capH: .15, capMat: 'paint' }, faces: { 0: { hide: true }, 2: { items: [{ win: 'S', u: .85, z: .05 }, { win: 'D', u: 2.4, z: 0 }, { win: 'S', u: 3.95, z: .05 }] } } },
    { id: 'south', poly: [[-6.77, -9.05], [-1.93, -9.05], [-1.93, -7], [-6.77, -7]], top: 4, base: { h: .25, mat: 'concrete', color: 'base' }, roof: { type: 'flat', parapet: .1, cap: 'cap', capH: .15, capMat: 'paint' }, faces: { 2: { hide: true }, 0: { items: [{ win: 'S', u: .85, z: .05 }, { win: 'D', u: 2.4, z: 0 }, { win: 'S', u: 3.95, z: .05 }] } } }
  ],
  extra(k) {
    k.on('north', 2).canopy({ u: 2.4, w: 4, z: 2.75, out: 1, h: .16, color: 'cap' }); k.on('south', 0).canopy({ u: 2.4, w: 4, z: 2.75, out: 1, h: .16, color: 'cap' });
    k.on('north', 2).slab(2.4, -.5, 3, .5, 0, 1.6, { mat: 'concrete' }); k.on('south', 0).slab(2.4, -.55, 3, .55, 0, 1.6, { mat: 'concrete' });
    k.hvac(-6, -2.6, 3.7, 2.5, 3, 1.6); k.hvac(2.7, -2.6, 3.7, 3, 2, 1.5); k.box(-11.8, -4.1, 3.7, 1, 1, 1.2, { mat: 'panel', color: '#a3a5a4' }); k.box(-10, 4, 3.7, 3.5, 2, .5, { mat: 'panel', color: '#b0b1ae' });
    for (const y of [-1.6, 5.4]) k.cyl(-13.4, y, 3.7, .22, 3, { mat: 'metal', seg: 14 });
  }
};
