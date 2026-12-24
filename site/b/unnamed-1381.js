// Enclosed link between IUC Forestry and Forestry & Geology. Design: ref/C/unnamed-1381/sheet.md
const f = { items: [{ win: 'slot', u: 4.2, z: 5 }, { win: 'gap', u: 4.2, z: 0 }] };
export default {
  idx: 1381, name: 'Forestry link', colors: { wall: '#6b4438', trim: '#8d8a86', frame: '#43392f', cope: '#8fae9e' }, win: { slot: { w: .5, h: 2, type: 'fixed', depth: .2, sill: false }, gap: { w: 3.2, h: 3, type: 'open', depth: 1.2 } },
  masses: [{ id: 'link', poly: [[-1.88, -4.4], [1.88, -4.4], [1.88, 4.4], [-1.88, 4.4]], top: 10.85, roof: { type: 'flat', parapet: .72, cap: 'cope', capMat: 'copper' }, faces: { 1: f, 3: f } }]
};
