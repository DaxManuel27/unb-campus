// Three-storey brick apartment-type block, Windsor St. Design: ref/B/unnamed-131/sheet.md
const H = { hide: true }, R = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], base = { h: .2, mat: 'concrete', color: 'conc' }, Z = [.9, 3.3, 5.7];
const wingF = { rows: Z.map(z => ({ win: 'L', z, at: [3.25] })) }, main = d => ({ rows: Z.map((z, i) => ({ win: 'S', z, at: i ? [8.15, 11.1, 14.4, 17.35] : [8.15, 17.35] })), items: [{ win: { w: 1.9, h: 2.3, type: 'door', leaves: 2, glass: .7, color: '#e9e6df', depth: .1 }, u: 12.75, z: d }] });
export default {
  idx: 131, name: 'Apartment block, Windsor Street',
  colors: { wall: '#8a5646', white: '#e9e6df', trim: '#e9e6df', frame: '#efede7', roof: '#4c6455', conc: '#c0bdb5' },
  win: { L: { w: 2.4, h: 1, type: 'casement', panes: [3, 1], depth: .08, sill: false }, S: { w: 1.2, h: 1.2, type: 'casement', panes: [2, 1], depth: .12, sill: { color: 'conc' } }, B: { w: 1.6, h: .7, type: 'casement', panes: [2, 1], depth: .1, sill: false } },
  masses: [
    { id: 'main', poly: R(-6.45, -12.7, 6.35, 12.6), top: 7.55, base, roof: { type: 'gable', axis: 'y', h: 2.2, over: .5, thick: .2 }, faces: { 1: main(.45), 3: main(.45) } },
    { id: 'north', poly: R(-8.15, 6.2, 8.3, 12.72), top: 7.55, base, roof: { type: 'gable', axis: 'x', h: 1.05, over: .4, thick: .2 }, faces: { 1: wingF, 3: wingF } },
    { id: 'south', poly: R(-8.1, -12.82, 8.18, -6.65), top: 7.55, base, roof: { type: 'gable', axis: 'x', h: 1.05, over: .4, thick: .2 }, faces: { 1: wingF, 3: wingF } }
  ],
  extra(k) {
    const P = { mat: 'panel', color: 'white' }, V = { mat: 'siding', color: 'white' };
    for (const id of ['north', 'south']) for (const i of [1, 3]) { const f = k.on(id, i), u = 3.25, L = f.len; let z = .2; for (const s of [...Z, 7.52]) { f.box(u, z, 2.6, s - z, .04, P); z = s + 1; } for (const s of [-1, 1]) f.box(u + s * 1.27, .2, .12, 7.3, .07, { mat: 'paint', color: 'white' }); k.mesh([f.p(0, 7.52, .05), f.p(L, 7.52, .05), f.p(L / 2, 8.6, .05)], V); f.box(L / 2, 7.4, L, .16, .1, { mat: 'paint', color: 'white' }); if (id === 'north') f.window('B', u, -1); }
    for (const [i, y] of [[0, -12.7], [2, 12.6]]) { const f = k.on('main', i), L = f.len, o = i ? .15 : .15; k.mesh([f.p(0, 7.55, o), f.p(L, 7.55, o), f.p(L / 2, 9.75, o)], V); f.box(L / 2, 7.42, L, .16, .2, { mat: 'paint', color: 'white' }); }
    for (const i of [1, 3]) { const f = k.on('main', i), g = f.ground(12.7); f.portico({ u: 12.75, w: 4.2, z0: .45, z1: 3.1, out: 1.9, n: 4, r: .11, order: 'square', ent: .45, color: 'white', pilasters: false, roof: 'shed', rh: .35 }); f.steps({ u: 12.75, w: 1.8, z: .45, rise: Math.max(.3, .45 - g), out: 1.9, mat: 'concrete' }); }
    const n = 9; for (let i = 0; i < n; i++) { const y = -4 + i * 1.6, z = k.ground(11.5, y); k.box(11.5, y, z - .3, .2, 1.62, .85, { mat: 'wood', color: '#7d3f32' }); }
  }
};
