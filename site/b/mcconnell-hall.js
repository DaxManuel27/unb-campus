// McConnell Hall, 1961-65. Sheet: ref/E/mcconnell-hall/sheet.md (roof edges follow the scan, the footprint is about 1 m off)
const T = { mat: 'paint', color: 'trim' }, BR = { mat: 'brick', color: 'wall' }, CC = { mat: 'concrete', color: 'base' }, SH = { mat: 'shingle', color: 'roof' };
const HALL = [[-4.1, -17.45], [2.25, -17.45], [2.35, -18.4], [4.5, -20.7], [8.3, -20.7], [10.5, -18.45], [10.6, -17.4], [13.7, -17.35], [13.7, -6.2], [14.75, -6.2], [14.75, 5.35], [13.6, 5.35], [13.5, 16.95], [10.3, 17], [10.15, 17.75], [8.2, 19.95], [4.4, 19.95], [2.15, 17.85], [2.05, 16.6], [-4.1, 16.6]];
const AR = (...at) => ({ rows: [{ win: 'AR', z: 1, at }] });
export default {
  idx: 58, name: 'McConnell Hall', colors: { wall: '#7b4337', trim: '#e8e3d8', cap: '#9db8a9', base: '#aaa59b', roof: '#35323c', deck: '#57474f' },
  win: { AR: { w: 1.35, h: 4.5, type: 'fixed', shape: 'arch', panes: [4, 9], fw: .08, frame: 'trim', reveal: 'trim', surround: { w: .12, out: .05, mat: 'paint' }, sill: { h: .14, out: .12, mat: 'paint' }, head: { type: 'key', h: .2, color: '#a39a85' } }, sv: { w: 1.1, h: 5.55, type: 'curtain', panes: [3, 8], fin: .06, frame: 'trim', reveal: 'trim' }, mv: { w: 1.7, h: 3.2, type: 'curtain', panes: [4, 5], fin: .06, frame: 'trim', reveal: 'trim' }, dr: { w: 1.7, h: 2.3, type: 'door', leaves: 2, glass: .97, color: 'trim', frame: 'trim', reveal: 'trim' }, R: { w: 1.3, h: 1.7, panes: [4, 2], fw: .09, frame: 'trim', reveal: 'trim', surround: { w: .1, mat: 'paint' }, sill: { h: .12, out: .08, mat: 'paint' } }, SV: { w: 2, h: 2.3, type: 'door', leaves: 2, color: '#6d6a66', frame: 'trim', flush: true } },
  masses: [
    { id: 'hall', poly: HALL, top: 7.6, wall: BR, base: { h: .12, mat: 'concrete', color: 'base' }, cornice: { z: 7.2, h: .48, out: .22, color: 'trim', mat: 'paint', faces: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] }, roof: { type: 'flat', parapet: .2, mat: 'membrane', color: 'deck', cap: 'cap', capH: .03, capOut: .08 }, faces: {
      0: AR(3.2), 2: AR(1.57), 3: AR(1.9), 4: AR(1.57), 7: AR(2.3, 5.6, 8.9), 9: { items: [{ win: 'sv', u: 4.18, z: -.35 }, { win: 'sv', u: 7.38, z: -.35 }, { win: 'mv', u: 5.78, z: 2 }, { win: 'dr', u: 5.78, z: -.35 }] }, 11: AR(2.5, 5.8, 9.1), 14: AR(1.47), 15: AR(1.9), 16: AR(1.54), 18: AR(2.8), 19: { hide: true } } },
    { id: 'range', poly: [[-11.75, -17.6], [-4, -17.6], [-4, 16.55], [-11.75, 16.55]], top: 7.12, wall: BR, bands: [{ z: 6.75, h: .36, out: .14, color: 'trim', mat: 'paint', faces: [3] }], roof: { type: 'gable', axis: 'y', h: 2.75, ridge: -7.85, over: .06, mat: 'shingle' }, faces: { 1: { hide: true }, 0: { rows: [{ win: 'R', z: 3.6, at: [1.7, 6.1] }] }, 2: { rows: [{ win: 'R', z: 3.6, at: [1.7, 6.1] }] }, 3: { rows: [{ win: 'R', z: 4.6, at: [2, 5, 8, 25.2, 28.4, 31.6] }] } } },
    { id: 'wgable', poly: [[-16.05, -6.75], [-8.6, -6.75], [-8.6, 5.45], [-16.05, 5.45]], top: 7.18, wall: BR, bands: [{ z: 6.8, h: .36, out: .14, color: 'trim', mat: 'paint', faces: [0, 2] }], roof: { type: 'gable', axis: 'x', h: 2.1, over: .06, mat: 'shingle' }, faces: { 1: { hide: true }, 3: { items: [{ win: 'SV', u: 6.1, z: 3.85 }, { win: 'R', u: 2.5, z: 4.6 }, { win: 'R', u: 9.7, z: 4.6 }] } } },
    { id: 'plant', poly: [[-8, -6.5], [-.2, -6.5], [-.2, 5.55], [-8, 5.55]], z0: 7, top: 11, wall: { mat: 'panel', color: '#9a8c84' }, roof: { type: 'flat', parapet: .58, mat: 'membrane', color: '#8f8a88', cap: 'trim', capOut: .06 }, faces: { 2: { items: [{ win: { w: .95, h: 2.1, type: 'door', color: '#c9c4bb', frame: 'trim' }, u: 1.6, z: 7.75 }] } } }
  ],
  extra(k) {
    // big framed entrance
    const f = k.on('hall', 9); for (const s of [-1, 1]) { f.slab(5.78 + s * 2.33, -.8, .36, 6.35, 0, .14, T); f.slab(5.78 + s * .95, -.35, .2, 5.55, -.06, .1, T); } f.slab(5.78, 5.2, 5.02, .4, 0, .14, T); f.slab(5.78, 5.6, 5.2, .1, 0, .24, T); f.slab(5.78, 5.7, 5.36, .1, 0, .34, T); f.slab(5.78, 1.93, 1.7, .1, -.05, .08, T);
    f.slab(5.78, -1.2, 4.6, .85, 0, 1.7, CC); for (const u of [3.6, 7.96]) k.beam(f.p(u, .55, .1), f.p(u, .55, 1.65), .05, .05, { mat: 'metal', color: '#3b3d3f', fine: true });
    // ledge, gable-end chimneys, plant
    k.box(.75, .1, 7.38, 2.7, 10.9, .52, { mat: 'membrane', color: 'deck' }); for (const [y, z] of [[-17.25, 11.55], [16.15, 11.45]]) { k.chimney(-8, y, 6.5, 2.4, .95, z - 6.6, { color: '#7d3d34' }); const s = y < 0 ? -17.45 : 16.4, d = .5; for (const [xa, xb] of [[-11.85, -7.85], [-4.1, -7.85]]) { k.beam([xa, s, 7.28], [xb, s, 10.15], d, .3, BR); k.beam([xa, s, 7.46], [xb, s, 10.33], d + .1, .1, CC); } }
    k.hvac(-5.9, -8.55, 8.8, 2.6, 3.6, 1.6, { color: '#8f8a86' }); for (const x of [-7.05, -4.95]) k.box(x, -8.5, 8.6, .16, 3.8, 2.6, { mat: 'panel', color: '#9a8c84' }); k.hvac(-5.6, -5.3, 10.4, 3, 1.4, 1.5); k.cyl(-7, -3, 10.4, .5, 1, { mat: 'metal' });
    // downpipes on the inner corners
    for (const [x, y] of [[13.78, -6.4], [13.68, 5.55], [10.5, 17.08], [10.72, -17.5]]) k.cyl(x, y, -.6, .06, 7.4, { mat: 'metal', color: '#b9b4a8', seg: 8 });
    // walled service yards at both ends of the range
    const wall = (p, z = 3.7) => { for (let i = 0; i + 1 < p.length; i++) { const [a, b] = [p[i], p[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), r = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; k.box(...m, -.8, L + .35, .35, z + .8, { ...BR, rot: r }); k.box(...m, z, L + .47, .47, .12, { ...CC, rot: r }); } };
    wall([[-5.7, 16.9], [-5.45, 24.4], [-11.75, 24.35], [-11.75, 16.8]]); wall([[-11.5, -17.8], [-10.7, -20.35], [-3.85, -20.5], [-3.95, -17.7]]);
  }
};
