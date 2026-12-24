// Low gabled building across Windsor Street. Massing from the scan, openings conjectural. Design: ref/C/unnamed-117/sheet.md
export default {
  idx: 117, name: 'Windsor Street building', colors: { wall: '#cfcac0', trim: '#f0eee8', frame: '#f0eee8', roof: '#8b908e' },
  win: { W: { w: 1.8, h: 1.2, type: 'casement', panes: [2, 1], sill: false }, D: { w: 1.8, h: 2.2, type: 'door', leaves: 2, glass: .97, color: '#6b7072' }, O: { w: 2.8, h: 2.6, type: 'louver', frame: '#d9d6cc', depth: .15 } },
  masses: [
    { id: 'main', poly: [[-8.5, -11], [10.3, -11], [10.3, 8.3], [4.1, 8.3], [4.1, 10.7], [-10.4, 10.7], [-10.4, -3], [-8.5, -3]], top: 3.3, wall: { mat: 'siding', color: 'wall' }, roof: { type: 'gable', axis: 'y', ridge: -1.2, h: 1.5, top2: -.35, over: .3, mat: 'membrane', thick: .2 }, faces: { 1: { rows: [{ win: 'W', z: 1.1, at: [2.2, 5.6, 13.6, 17] }], items: [{ win: 'D', u: 9.6, z: .05 }] }, 4: { rows: [{ win: 'O', z: -1, at: [3.6, 8.2] }] } } },
    { id: 'lean', poly: [[-12.6, -2.6], [-10.35, -2.6], [-10.35, 1.8], [-12.6, 1.8]], top: 2.65, wall: { mat: 'siding', color: 'wall' }, roof: { type: 'shed', dir: '+x', h: .2, over: .1, mat: 'membrane', thick: .12 } }
  ]
};
