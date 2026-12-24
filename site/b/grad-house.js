// Grad House (Alden Nowlan House), 1940s. Design: ref/B/grad-house/sheet.md
const H = { hide: true }, R = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], cl = { mat: 'siding', color: 'wall' }, br = { mat: 'siding', color: 'brown' };
export default {
  idx: 825, name: 'Grad House',
  colors: { wall: '#c6cbcd', trim: '#f2f2ee', frame: '#f2f2ee', roof: '#55564f', base: '#b0bac1', brown: '#6b3f33', wood: '#8a7a66' },
  win: { S: { w: 1, h: 1.7, panes: [1, 1], surround: { w: .1, out: .04, mat: 'paint' }, sill: { mat: 'paint' } }, A: { w: .92, h: 1.6, panes: [1, 1], surround: { w: .09, out: .04, mat: 'paint' }, sill: { mat: 'paint' } }, B: { w: .9, h: .5, type: 'fixed', panes: [2, 1], surround: { w: .08, out: .03, mat: 'paint' }, sill: false }, D: { w: .95, h: 2.1, type: 'door', glass: .5, color: '#eceae4', depth: .08, surround: { w: .1, out: .04, mat: 'paint' } } },
  masses: [
    { id: 'main', poly: R(-4.2, -6.6, 4.2, 6.6), top: 3.5, wall: cl, base: { h: .3, mat: 'concrete', color: 'base' }, roof: { type: 'gable', axis: 'y', h: 3.3, over: .35 }, faces: {
      2: { rows: [{ win: 'S', z: .9, at: [2.9, 6] }, { win: 'A', z: 3.9, at: [3.68, 4.72] }, { win: 'B', z: -.55, at: [3] }] }, 0: { rows: [{ win: 'S', z: .9, at: [2.4, 6] }, { win: 'A', z: 3.9, at: [3.68, 4.72] }] }, 1: { rows: [{ win: 'S', z: .9, at: [3.7, 8, 11] }] }, 3: { rows: [{ win: 'S', z: .9, at: [1.8, 8.4] }], items: [{ win: 'D', u: 10.4, z: .75 }] } } },
    { id: 'dormer', poly: R(.5, -.6, 3.6, 3.4), z0: 3.4, top: 5.5, wall: cl, roof: { type: 'shed', dir: '-x', h: 1, over: .15 }, faces: { 3: H, 1: { rows: [{ win: { w: .9, h: .9, panes: [1, 1], surround: { w: .09, out: .04, mat: 'paint' }, sill: false }, z: 4.4, at: [1.1, 2.9] }] } } },
    { id: 'wing', poly: R(2, -4.5, 5.2, -1.2), top: 4.35, wall: cl, base: { h: .3, mat: 'concrete', color: 'base' }, roof: { type: 'gable', axis: 'x', h: .9, over: .3 }, faces: { 3: H, 1: { rows: [{ win: 'S', z: .9, at: [1.65] }] } } },
    { id: 'annex', poly: R(-6.6, -.1, -4.1, 3.1), top: 3.3, wall: br, roof: { type: 'none' }, faces: { 1: H, 2: { rows: [{ win: { w: 1, h: 1.2, panes: [1, 1], surround: { w: .1, out: .04, mat: 'paint' }, sill: { mat: 'paint' } }, z: 1.2, at: [1.35] }] }, 3: { items: [{ win: 'D', u: 1.3, z: .6 }] } } },
    { id: 'aroof', poly: R(-8.1, -.15, -4.15, 3.15), z0: 3.1, top: 3.32, wall: { mat: 'paint', color: '#4b3a33' }, roof: { type: 'gable', axis: 'x', h: 1, over: .3, fascia: '#3f342f' }, faces: { 1: H } }
  ],
  extra(k) {
    const W = { mat: 'wood', color: 'wood' }, g = k.ground(-7.3, 3.6); for (const x of [-4.13, 4.13]) for (const y of [-6.57, 6.57]) k.box(x, y, .3, .2, .12, 3.15, { mat: 'paint', color: 'trim' });
    k.box(-7.35, 1.5, g - .3, 1.5, 3.2, .9 - g, W); for (const y of [0, 3]) k.box(-8, y, g - .3, .13, .13, 3.4 - g, { mat: 'wood', color: '#5a4438' }); const n = Math.max(2, Math.round((.6 - g) / .18)); for (let i = 1; i < n; i++) k.box(-7.35, 3 + i * .29, g - .3, 1.5, .3, .9 - g - i * (.6 - g) / n, W); for (const x of [-8.05, -6.65]) { k.beam([x, 3.1, 1.5], [x, 3.1 + n * .29, g + .9], .07, .1, W); k.box(x, 3.1 + n * .29, g - .2, .09, .09, 1.15, W); }
    k.box(-6.62, 1.5, -1, .06, 3.2, 1.6, { mat: 'brick', color: '#7a3d31' });
    // patio fence with globe lamps and sign
    const z = k.ground(7, 6.6); for (let i = 0; i < 14; i++) k.box(7, 6.6, z + .03 + i * .135, 5.5, .05, .12, { mat: 'wood', color: i % 2 ? '#8a7a66' : '#827360' }); for (const x of [4.35, 6.1, 7.9, 9.7]) k.box(x, 6.55, z - .4, .11, .11, 2.35, W); for (const x of [4.6, 9.5]) k.sphere(x, 6.6, z + 2.15, .17, { mat: 'paint', color: '#f4f3ee' });
    k.box(7, 6.65, z + 1, 1.7, .05, .5, { mat: 'paint', color: '#eef0f0' }); const f = k.on('main', 2); f.text('GRAD HOUSE', -2.8, z + 1.16, .2, { color: '#4a5a66', out: .1, w: 1.4 });
  }
};
