// Aitken University Centre, 1976. Design: ref/G/aitken-centre/sheet.md
const U = [[-16.4, -41.2], [17.2, -41.2], [17.2, -37.8], [23.4, -31.7], [26.7, -31.7], [26.7, 36.7], [23.4, 36.7], [17.2, 42.8], [17.2, 46.4], [-16.4, 46.4], [-16.4, 42.8], [-22.8, 36.7], [-26.1, 36.7], [-26.1, -31.7], [-22.8, -31.7], [-16.4, -37.8]];
const inset = d => U.map(([x, y]) => [x - Math.sign(x) * d, y > 0 ? y - d : y + d]);
const lobe = (id, x0, x1, y0, y1, faces, hide) => ({ id, poly: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], top: 5.25, roof: { type: 'flat', parapet: .06, cap: 'gap', capH: .1, capMat: 'paint', mat: 'membrane' }, faces: { [hide]: { hide: true }, ...faces } });
export default {
  idx: 0, name: 'Aitken University Centre',
  colors: { wall: '#69403a', metal: '#51483f', rib: '#6d6256', shed: '#5a5146', gap: '#4a4039', door: '#33291f', frame: '#33291f', roof: '#8b8b88', trim: '#69403a', white: '#eef0ef' },
  win: {
    L: { w: 1.3, h: 1.3, type: 'louver', frame: '#8f8574', depth: .05 }, D1: { w: .95, h: 2.1, type: 'door', color: '#4d3c2f', flush: true }, D2: { w: 1.8, h: 2.1, type: 'door', leaves: 2, color: 'door', flush: true }, G2: { w: 1.9, h: 2.1, type: 'door', leaves: 2, glass: 1, color: 'door' },
    run: { w: 6.8, h: 2.35, type: 'curtain', panes: [6, 1], depth: .9, bar: .1, tint: '#4a4640' }, front: { w: 2.2, h: 2.4, type: 'curtain', panes: [2, 1], depth: 1.5, bar: .1, tint: '#3c3833' },
    N: { w: .7, h: 1.7, type: 'fixed', sill: false }, B: { w: 4.2, h: 1.7, type: 'fixed', panes: [4, 1], bar: .07, sill: false }, C: { w: 1.1, h: 1.9, type: 'fixed', sill: false }
  },
  masses: [
    { id: 'low', poly: U, top: 4.8, roof: { type: 'flat', parapet: 0, cap: false, mat: 'dark' }, faces: { 4: { rows: [{ win: 'N', z: 1.8, at: [57.35] }, { win: 'B', z: 1.8, at: [61] }, { win: 'C', z: 1.7, at: [65.5] }] }, 6: { items: [{ win: 'G2', u: 7.3, z: -.95 }] }, 12: { rows: [{ win: 'run', z: 2, at: [24.4, 43.8] }] } } },
    { id: 'gap', poly: inset(.55), z0: 4.7, top: 5.7, wall: { mat: 'paint', color: '#2b2520' }, roof: { type: 'none' } },
    { id: 'up', poly: U, z0: 5.6, top: 15.5, wall: { mat: 'siding', color: 'metal' }, roof: { type: 'flat', parapet: .62, mat: 'membrane', color: 'roof', cap: 'gap', capH: .06, capMat: 'paint' }, faces: { all: {}, 7: { rows: [{ win: 'L', z: 8.6, at: [1.9] }, { win: 'L', z: 12, at: [1.9] }] }, 9: { rows: [{ win: 'L', z: 8.6, at: [1.7] }, { win: 'L', z: 12, at: [1.7] }] }, 15: { rows: [{ win: 'L', z: 8.6, at: [1.7] }, { win: 'L', z: 12, at: [1.7] }] }, 1: { rows: [{ win: 'L', z: 8.6, at: [1.7] }, { win: 'L', z: 12, at: [1.7] }] } } },
    { id: 'crown', noWalls: true, poly: [[-25.8, -31.4], [25.9, -31.4], [25.9, 36.4], [-25.8, 36.4]], z0: 14, top: 14.75, roof: { type: 'gable', axis: 'y', h: .5, thick: .16, mat: 'membrane', color: 'roof', fascia: 'roof' } },
    { id: 'crownN', noWalls: true, poly: [[-16.05, 36.3], [16.9, 36.3], [16.9, 46.1], [-16.05, 46.1]], z0: 14, top: 14.92, roof: { type: 'gable', axis: 'y', h: .32, mat: 'membrane', color: 'roof', fascia: 'roof' } },
    { id: 'crownS', noWalls: true, poly: [[-16.05, -40.9], [16.9, -40.9], [16.9, -31.3], [-16.05, -31.3]], z0: 14, top: 14.92, roof: { type: 'gable', axis: 'y', h: .32, mat: 'membrane', color: 'roof', fascia: 'roof' } },
    lobe('w1', -30.9, -26, 16.5, 26.4, { 3: { items: [{ win: 'D1', u: .9, z: 1.9 }] } }, 1), lobe('w2', -30.9, -26, -2.8, 8.2, {}, 1), lobe('w3', -30.9, -26, -22, -11, { 3: { items: [{ win: 'D1', u: 10, z: 1.9 }] } }, 1),
    lobe('e1', 26.6, 31.9, 18.7, 24.8, { 2: { items: [{ win: 'D2', u: 4.1, z: -1.03 }] } }, 3), lobe('e2', 26.6, 31.9, -19.5, -13.5, {}, 3),
    lobe('north', -8.2, 9.5, 46.3, 52.6, { 2: { rows: [{ win: 'front', z: 2, n: 6, m: .55 }] } }, 0),
    { id: 'shed', poly: [[-16.05, -50.5], [26.7, -50.5], [26.7, -41.15], [-16.05, -41.15]], top: 4.68, wall: { mat: 'sidingv', color: 'shed' }, base: { h: .1, mat: 'concrete', color: '#8f9090' }, roof: { type: 'shed', dir: '+y', h: .3, mat: 'membrane', color: '#77756f', over: .12, fascia: 'gap' }, faces: { 2: { hide: true }, 0: { items: [{ win: 'D2', u: 5.5, z: -.05 }, { w: 3.6, h: 4.3, type: 'blind', fill: { mat: 'siding', color: 'white' }, depth: .12, sill: false, u: 10.5, z: -.1 }, { win: 'D2', w: 2, h: 2.4, color: '#24211e', u: 15, z: -.3 }] } } }
  ],
  extra(k) {
    const M = { mat: 'concrete', color: 'gap' }; k.prism(U, 5.52, 5.63, { mat: 'paint', color: 'gap' });
    for (const [i, n] of [[0, 6], [2, 2], [4, 12], [6, 2], [8, 6], [10, 2], [12, 12], [14, 2], [1, 1], [7, 1], [9, 1], [15, 1]]) { const f = k.on('low', i); for (let j = 0; j < n; j++) f.slab((j + .5) * f.len / n, 4.75, 1, .85, -.6, -.06, M); f.slab(f.len / 2, 4.78, f.len, .1, -.5, .02, M); }
    // horizontal ribs of the cladding (cut round the stacked louvres on the short returns)
    for (let i = 0; i < 16; i++) { const f = k.on('up', i), c = { 7: 1.9, 9: 1.7, 15: 1.7, 1: 1.7 }[i]; for (let z = 5.85; z < 15.3; z += .42) { const cut = c && ((z > 8.35 && z < 9.95) || (z > 11.75 && z < 13.35)); for (const [a, b] of cut ? [[0, c - .7], [c + .7, f.len]] : [[0, f.len]]) f.slab((a + b) / 2, z, b - a, .2, 0, .045, { mat: 'paint', color: 'rib' }); } }
    const N = k.on('up', 8), S = k.on('up', 0), L = { color: 'white', out: .1 }, P = { mat: 'paint', color: 'white' };
    N.text('AITKEN CENTRE', 8, 12.6, 1.2, { ...L, w: 10 }); N.slab(25, 8.6, 2.5, 3, 0, .06, P); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) N.slab(24.25 + c * .75, 8.85 + r * .6, .55, .45, .05, .08, { mat: 'paint', color: '#8fa0ac' });
    S.text('AITKEN CENTRE', 1.6, 13.3, .9, { ...L, align: 'left', w: 8 }); S.text('UNIVERSITY OF NEW BRUNSWICK', 1.6, 12.4, .45, { ...L, align: 'left', w: 11 });
    for (const [u, z, a, b, c] of [[10, 8.4, 'CIS MEN\'S', 'HOCKEY', 'CHAMPIONS'], [21, 8.9, 'UNB', 'PROUD', 'HOST']]) { S.slab(u, z, 3.4, 3.5, 0, .06, P); [a, b, c].forEach((t, i) => S.text(t, u, z + 2.6 - i * .95, .5, { color: i === 1 ? '#22262b' : '#b5232c', out: .08, w: t.length > 6 ? 2.9 : 2 })); }
    for (const y of [-22.2, 2.5, 27.3]) k.box(.4, y, 15, 3, 3, 1.8, { mat: 'metal', color: '#8d8e8b' });
    const f = k.on('shed', 0); for (const u of [8.3, 12.7]) { const [x, y] = f.p(u, 0, .9), g = k.ground(x, y); k.cyl(x, y, g - .2, .13, 1.4, { mat: 'paint', color: '#b3262a', seg: 12 }); k.cyl(x, y, g + 1.2, .135, .2, { mat: 'paint', color: '#e2b532', seg: 12 }); }
    k.on('north', 2).slab(8.85, 5.02, 17.9, .3, 0, .12, { mat: 'paint', color: 'gap' }); k.on('low', 6).lamp(7.3, 1.5);
    k.prism([[-8.2, 51], [9.5, 51], [9.5, 53.6], [-8.2, 53.6]], 1, 2, { mat: 'concrete' });
  }
};
