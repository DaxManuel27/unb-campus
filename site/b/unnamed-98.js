// House-scale two-storey block west of Windsor St; no photo, neutral treatment. Design: ref/B/unnamed-98/sheet.md
const row = (at) => ({ rows: [{ win: 'S', z: .9, at }, { win: 'S', z: 4, at }] }), long = Array.from({ length: 9 }, (_, i) => 2.1 + 3.5 * i);
export default {
  idx: 98, name: 'Residential block',
  colors: { wall: '#cbc8bf', trim: '#ecebe5', frame: '#ecebe5', roof: '#5a5a5c', conc: '#a8a59c' },
  win: { S: { w: 1.4, h: 1.2, type: 'casement', panes: [2, 1], depth: .08, surround: { w: .09, out: .04, mat: 'paint' }, sill: { mat: 'paint', h: .08 } } },
  masses: [
    { id: 'main', poly: [[-8, -15.35], [8.2, -15.35], [8.2, 16.7], [-8, 16.7]], top: 7.85, wall: { mat: 'siding', color: 'wall' }, base: { h: .35, mat: 'concrete', color: 'conc' }, roof: { type: 'hip', h: 1.85, over: .4 }, faces: { 0: { rows: [{ win: 'S', z: 5, at: [2.6, 6.3] }, { win: 'S', z: 4, at: [12.5] }, { win: 'S', z: .9, at: [12.5] }] }, 1: row(long), 2: row([2.4, 6.1, 10, 13.8]), 3: row(long) } },
    { id: 'entry', poly: [[-7.6, -17.95], [2.15, -17.95], [2.15, -15.3], [-7.6, -15.3]], top: 4.2, wall: { mat: 'siding', color: 'wall' }, base: { h: .35, mat: 'concrete', color: 'conc' }, roof: { type: 'flat', parapet: .1, cap: 'trim', mat: 'membrane' }, faces: { 2: { hide: true }, 0: { rows: [{ win: 'S', z: 1.1, at: [1.8, 7.9] }], items: [{ win: { w: 1.9, h: 2.3, type: 'door', leaves: 2, glass: .8, color: '#5d6063', depth: .1 }, u: 4.9, z: .15 }] } } }
  ]
};
