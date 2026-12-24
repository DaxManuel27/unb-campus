// Low flat-roofed university building between R.N. Scott Hall and MacLaggan Hall. No photo: massing from the scan, neutral neighbours' materials.
const poly = [[-17.4, 14.39], [-17.42, -15.3], [16.06, -15.27], [16.27, 14.48]], S = (z, from, to, step = 3.2) => ({ win: 'W', z, from, to, step });
export default {
  idx: 63, name: 'unnamed 63',
  colors: { wall: '#8d5d4e', cop: '#d9d8d3', trim: '#b9b4a8', frame: '#565b5c', conc: '#a8a59c' },
  win: { W: { w: 2.2, h: 1.2, type: 'casement', panes: [2, 1], depth: .14, sill: { h: .1, out: .05, mat: 'concrete', color: 'conc' } }, D: { w: 1.9, h: 2.4, type: 'door', leaves: 2, glass: .95, color: '#3b4043' }, C: { w: 2.6, h: 2.9, type: 'curtain', panes: [2, 2], frame: '#4a4f50' } },
  masses: [
    { id: 'm', poly, top: 4.55, wall: { mat: 'brick', color: 'wall' }, base: { h: -1.85, mat: 'concrete', color: 'conc' }, roof: { type: 'flat', parapet: .06, cap: 'cop', capH: .14, capOut: .06, mat: 'membrane' }, faces: { 0: { rows: [S(1.6, 2.1, 27), S(-1.4, 2.1, 9)] }, 1: { rows: [S(1.9, 2.2, 31)] }, 2: { rows: [S(1.9, 2.4, 5)], items: [{ win: 'W', u: 27.1, z: 1.6 }] }, 3: { rows: [S(1.6, 2.2, 31), S(-1.4, 11.8, 31)] } } },
    { id: 'e', poly: [[15.9, -7.96], [16.81, -7.95], [16.87, 8.95], [15.9, 8.94]], top: 5.5, wall: { mat: 'brick', color: 'wall' }, base: { h: .75, mat: 'concrete', color: 'conc' }, roof: { type: 'flat', parapet: .15, cap: 'cop', capH: .14, capOut: .06 }, faces: { 1: { items: [{ win: 'D', u: 8.45, z: .72 }], rows: [{ win: 'C', z: 1, at: [2.2, 5.3, 11.6, 14.7] }] }, 3: {}, 0: {}, 2: {} } }
  ],
  extra(k) { const E = k.on('e', 1); E.canopy({ u: 8.45, w: 3, z: 3.2, out: 1.3, h: .2, color: '#8d9294' }); E.slab(8.45, .1, 3, .6, 0, 1.4, { mat: 'concrete', color: 'conc' }); k.hvac(4, -4, 4.3, 1.4, 1.4, .75); }
};
