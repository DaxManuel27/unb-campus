// R.N. Scott Hall (Dominion Entomological Laboratories, 1936, enlarged later). Only the east front is documented. Design: ref/A/rn-scott-hall/sheet.md
const ST = { mat: 'stone', color: 'lime' }, sill = { h: .14, out: .07, ...ST }, U = [1.7, 3.4, 5.1, 8.5, 10.2, 11.9], pair = (us, zs, w = 'S') => ({ rows: zs.map(z => ({ win: w, z, at: us.flatMap(u => [u - .55, u + .55]) })) });
const flat = (id, poly, top, faces, wall = 'add', bz = -.45) => ({ id, poly, top: top + .1, wall: { mat: 'brick', color: wall }, base: { h: bz, mat: 'concrete', color: '#aaa69b' }, roof: { type: 'flat', parapet: .12, cap: 'cop', capH: .12, capOut: .05 }, faces });
const H = (n, z, m) => ({ rows: z.map(q => ({ win: 'H', z: q, n, m })) });
export default {
  idx: 66, name: 'R.N. Scott Hall',
  colors: { wall: '#94705d', add: '#8f5c4c', lime: '#a3a49f', cop: '#9ba3ac', trim: '#a3a49f', frame: '#ecece8' },
  win: { S: { w: .95, h: 1.45, panes: [1, 1], depth: .14, sill }, C: { w: 1, h: 1.5, type: 'casement', panes: [2, 2], depth: .14, sill }, H: { w: 1.5, h: 1.2, type: 'casement', panes: [2, 1], depth: .14, sill: { h: .1, out: .05, mat: 'concrete' } }, D: { w: .95, h: 2.35, type: 'door', glass: .75, transom: .4, color: '#4b4a44', depth: .3 }, G: { w: 1.9, h: 2.4, type: 'door', leaves: 2, glass: .95, color: '#3b4043', depth: .1 }, GW: { w: 1.9, h: 2.4, type: 'curtain', panes: [2, 1], frame: '#3b4043', depth: .1 } },
  masses: [
    flat('a', [[13.52, .33], [26.65, .35], [26.7, 14.01], [13.52, 14.03]], 6.5, { 0: { rows: [{ win: 'S', z: 4.75, at: [6.1, 7.2, 10, 11.1]}] }, 1: { rows: [{ win: 'S', z: 3.5, at: U }, { win: 'S', z: .55, at: U }], items: [{ win: 'C', u: 6.83, z: 3.5 }, { win: 'D', u: 6.83, z: -.05 }] }, 2: pair([2.3, 6.6, 10.9], [3.5, .55]), 3: pair([2.3, 6.8, 10.6], [3.5, .55]) }, 'wall'),
    flat('b', [[-1.83, -10.72], [17.3, -10.7], [17.3, .3], [13.6, .3], [13.6, .55], [-1.83, .54]], 6.4, { 0: H(6, [1.9, 4.45]), 1: {}, 2: {}, 4: { rows: [{ win: 'H', z: 4.3, at: [1.2, 4.2, 7.2, 10.2, 13.2] }, { win: 'H', z: 1, at: [1.2, 4.2, 7.2, 10.2] }] }, 5: {}, 3: {}, 4: {} }),
    flat('c', [[-22.8, -9.48], [-1.7, -9.47], [-1.7, .4], [-4.4, .4], [-4.4, 9.72], [-25.9, 9.7], [-25.9, -1.9], [-22.8, -1.89]], 4.8, { 0: H(7, [1.9]), 1: { hide: true }, 2: {}, 3: H(3, [1.2]), 4: H(7, [1.1]), 5: {}, 6: {}, 7: H(2, [1.5]) }),
    flat('w', [[-30.17, -1.94], [-25.8, -1.92], [-25.8, 9.65], [-30.15, 9.65]], 4.05, { 0: H(1, [1.4]), 1: { hide: true }, 2: H(1, [1.4]), 3: H(4, [1.4]) }),
    flat('d', [[17.2, -9.68], [26.03, -9.67], [26.01, -5.98], [24.26, -4.25], [25.97, -2.58], [17.2, -2.58]], 4, { 0: { rows: [{ win: 'H', z: 1.95, n: 3 }] }, 1: { rows: [{ win: 'H', z: 1.5, n: 1 }] }, 2: { items: [{ win: 'G', u: 1.22, z: .36 }] }, 3: { items: [{ win: 'GW', u: 1.2, z: .5 }] }, 4: { hide: true }, 5: { hide: true } }),
    flat('e', [[17.2, -2.7], [25.97, -2.58], [26.0, .36], [17.2, .36]], 3.3, { 0: {}, 1: { rows: [{ win: 'H', z: 1.1, n: 1 }] }, 2: { hide: true }, 3: { hide: true } })
  ],
  extra(k) {
    const f = k.on('a', 1), T = { color: '#6b6c68', font: '600 100px Arial,sans-serif' }, m = 6.83;
    // limestone frontispiece round the door and the window above
    for (const s of [-1, 1]) f.box(m + s * .755, -.9, .44, 7.55, .1, ST); f.box(m, 2.3, 1.07, 1.06, .1, ST); f.box(m, 5, 1.07, 1.65, .1, ST); for (const s of [-1, 1]) f.box(m + s * .52, 3.36, .06, 1.64, .1, ST); f.box(m, 6.62, 2.05, .12, .14, ST);
    f.text('DOMINION', m, 6.1, .2, { ...T, out: .1, w: 1.1 }); f.text('ENTOMOLOGICAL', m, 5.8, .2, { ...T, out: .1, w: 1.65 }); f.text('LABORATORIES', m, 5.5, .2, { ...T, out: .1, w: 1.5 }); f.text('A.D.', m, 2.95, .18, { ...T, out: .1 }); f.text('1936', m, 2.62, .2, { ...T, out: .1 });
    f.steps({ u: m, w: 2.1, z: -.05, rise: .42, landing: .8, mat: 'stone', color: '#a3a49f' });
    // roof of the 1936 block: glazed lantern, chimney
    k.box(20, 7.5, 6.2, 3.6, 2.6, .55, { mat: 'metal', color: '#4c5a5c' }); { const a = [18.1, 6.1, 6.75], b = [21.9, 6.1, 6.75], c = [21.9, 8.9, 6.75], d = [18.1, 8.9, 6.75], p = [19.3, 7.5, 7.5], q = [20.7, 7.5, 7.5], O = { mat: 'seam', color: '#47586a' }; k.quad(a, b, q, p, O); k.quad(c, d, p, q, O); k.mesh([b, c, q, d, a, p], O); }
    k.chimney(14.1, 5, 6.2, 1, 1, 1.6, { color: 'wall' });
    const G = { mat: 'metal', color: '#8d9294' }; k.box(-.3, -5.2, 6.1, 4, 2.4, 2.25, G); k.box(-.6, -8.5, 6.1, 3, 2.6, 1.45, G); k.box(12.9, -4.2, 6.1, 3.2, 3.4, 1.25, G); k.hvac(4.6, -8.6, 6.1, 1, 1, .7); k.hvac(-15.9, 1.5, 4.5, .9, .9, .8);
    k.on('d', 2).canopy({ u: 1.2, w: 2.4, z: 2.95, out: 1, h: .16, color: '#8d9294' });
  }
};
