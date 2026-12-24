// Cellar Pub & Grill = NW wing of the Student Union Building. Sheet: ref/E/cellar-pub-grill/sheet.md
export default {
  idx: 127, name: 'Cellar Pub & Grill', colors: { wall: '#7e4b3d', trim: '#dedcd5', roof: '#57504f', base: '#a39e96', frame: '#ecebe6' },
  win: { W: { w: 1.2, h: 1.5, panes: [3, 2], fw: .09, reveal: 'trim', depth: .1, surround: { w: .1, mat: 'paint' }, sill: { h: .1, out: .08, mat: 'paint' } }, D: { w: 1.8, h: 2.2, type: 'door', leaves: 2, color: '#2c2f31', glass: .5, frame: '#2c2f31' } },
  masses: [{ id: 'wing', poly: [[-6.5, -9.85], [6.6, -9.85], [6.6, 15.1], [-6.5, 15.1]], top: 9.45, wall: { mat: 'brick', color: 'wall' }, cornice: { h: .45, out: .32, color: 'trim', mat: 'paint', faces: [1, 2, 3] }, roof: { type: 'none' }, faces: {
    0: { hide: true }, 1: { rows: [{ win: 'W', z: 1.7, at: [1.3, 4.2, 7.1, 10, 12.9, 15.8, 18.6, 21.4, 23.7] }, { win: 'W', z: 4.6, at: [1.3, 4.2, 7.1, 10, 12.9, 15.8, 18.6, 21.4, 23.7] }, { win: 'W', z: 7.4, at: [1.3, 4.2, 7.1, 10, 12.9, 15.8, 18.6, 21.4, 23.7] }] },
    2: { rows: [{ win: 'W', z: 1.7, at: [2.6, 6.55] }, { win: 'W', z: 4.6, at: [2.6, 6.55, 10.5] }, { win: 'W', z: 7.4, at: [2.6, 6.55, 10.5] }], items: [{ win: 'D', u: 10, z: -.7 }] },
    3: { rows: [{ win: 'W', z: 1.7, at: [1.8, 4.7, 7.6, 10.5] }, { win: 'W', z: 4.6, at: [1.8, 4.7, 7.6, 10.5, 13.4, 16.3, 19.2, 22.1] }, { win: 'W', z: 7.4, at: [1.8, 4.7, 7.6, 10.5, 13.4, 16.3, 19.2, 22.1] }] } } }],
  extra(k) {
    const S = { mat: 'shingle', color: 'roof' }, e = 9.48, R = 12.5, x0 = -6.88, x1 = 6.98, y1 = 15.48, a = [x0, -9.85, e], b = [x1, -9.85, e], c = [x1, y1, e], d = [x0, y1, e], r0 = [.05, -9.85, R], r1 = [.05, 9, R];
    k.quad(b, c, r1, r0, S); k.quad(d, a, r0, r1, S); k.mesh([c, d, r1], S); k.on('wing', 2).canopy({ u: 10, w: 2.4, z: 1.75, out: 1.1, h: .14, color: '#3a3d40' });
  }
};
