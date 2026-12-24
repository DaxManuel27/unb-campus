// Apartment building west of the Provincial Archives. No photo: massing and roof from the scan, everything else neutral.
const W = (n, m, zs) => ({ rows: zs.map(z => ({ win: 'W', z, n, m })) }), Z = [1.6, 4.4, 7.2];
export default {
  idx: 110, name: 'unnamed 110',
  colors: { wall: '#cfc9ba', trim: '#e6e3da', roof: '#4b4743', frame: '#efeee9', conc: '#a5a198' },
  win: { W: { w: 1.25, h: 1.4, panes: [1, 1], depth: .08, surround: { w: .1, mat: 'paint', out: .025 }, sill: { h: .08, out: .05, mat: 'paint' } }, B: { w: 1.1, h: .7, type: 'fixed', panes: [2, 1], depth: .1, sill: false }, D: { w: 1.7, h: 2.15, type: 'door', leaves: 2, glass: .7, color: '#5b5f60' } },
  masses: [{ id: 'm', poly: 'footprint', top: 9.62, wall: { mat: 'siding', color: 'wall' }, base: { h: .95, mat: 'concrete', color: 'conc' }, bands: [{ z: .92, h: .12, out: .04, mat: 'paint' }], roof: { type: 'none' }, faces: { 0: W(7, 1, Z), 1: W(3, 1, Z), 2: { rows: [{ win: 'W', z: 1.6, at: [2.7, 6.1, 9.5, 16.3, 19.7, 23.1] }, { win: 'W', z: 4.4, at: [2.7, 6.1, 9.5, 16.3, 19.7, 23.1] }, { win: 'W', z: 7.2, n: 7, m: 1 }] }, 3: { rows: [...W(3, 1, Z).rows, { win: 'B', z: -.4, n: 3, m: 1 }] } } }],
  extra(k) {
    // low ridge along y with steep end hips, as scanned
    const a = 9.55, y0 = -13.2, y1 = 13.25, z = 9.62, A = [-a, y0, z], B = [a, y0, z], C = [a, y1, z], D = [-a, y1, z], P = [.05, -10.35, 12.45], Q = [.05, 10.45, 12.45], R = { mat: 'shingle', color: 'roof' };
    k.quad(B, C, Q, P, R); k.quad(D, A, P, Q, R); k.mesh([A, B, P, C, D, Q], R); k.box(0, (y0 + y1) / 2, z - .2, 2 * a, y1 - y0, .2, { mat: 'paint', color: 'trim' });
    // east porch
    const E = k.on('m', 2), u = 12.9; k.mass({ id: 'p', poly: [[8.5, -1.55], [10.25, -1.55], [10.25, 1.55], [8.5, 1.55]], top: 4.1, wall: { mat: 'siding', color: 'wall' }, base: { h: .1, mat: 'concrete', color: 'conc' }, roof: { type: 'gable', axis: 'x', h: .85, over: .25 }, faces: { 1: { items: [{ win: 'D', u: 1.55, z: .1 }] }, 3: { hide: true } } });
    k.on('p', 1).steps({ u: 1.55, w: 2, z: .1, landing: .9 }); k.vent(-2, 5, 11.7, .5); k.vent(2, -5, 11.7, .5);
  }
};
