// Link between Neville House and Aitken House. Sheet: ref/E/unnamed-1378/sheet.md
export default {
  idx: 1378, name: 'Neville-Aitken link', colors: { wall: '#7a4639', trim: '#e6e1d6', base: '#a39e96' },
  win: { A: { w: 1.3, h: 1.65, panes: [4, 2], fw: .1, frame: 'trim', reveal: 'trim', surround: { w: .1, mat: 'paint' } }, G: { w: 2.6, h: 6.2, type: 'curtain', panes: [4, 8], frame: 'trim', reveal: 'trim' }, D: { w: 2.6, h: 2.3, type: 'door', leaves: 2, side: .4, glass: .9, color: 'trim', frame: 'trim', reveal: 'trim' } },
  masses: [{ id: 'link', poly: [[-6.6, -.75], [5.9, -.75], [5.9, 5.7], [-6.6, 5.7]], top: 10.5, wall: { mat: 'brick', color: 'wall' }, roof: { type: 'flat', parapet: .4, mat: 'membrane', color: '#8d8b88', cap: 'trim', capH: .06, capOut: .06 }, faces: { 0: { hide: true }, 1: { items: [{ win: 'D', u: 3.4, z: -.3 }, { win: 'G', u: 3.4, z: 2.15 }] }, 3: { rows: [1.3, 4.4, 7.4].map(z => ({ win: 'A', z, at: [1.7, 4.7] })) } } }]
};
