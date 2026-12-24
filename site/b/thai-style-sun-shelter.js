// Thai-style sun shelter. Design: ref/B/thai-style-sun-shelter/sheet.md
const R = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export default {
  idx: 1345, name: 'Thai-style Sun Shelter', colors: { wall: '#3b2f29', roof: '#5d5358', trim: '#35302f', post: '#3b2f29', pad: '#9a8874' },
  masses: [
    { id: 'skirt', poly: R(-3.6, -2.5, 3.6, 4.1), noWalls: true, top: 2.5, roof: { type: 'profile', profile: [[0, 0], [1.6, .3], [2.2, .55]], mat: 'shingle' } },
    { id: 'upper', poly: R(-2.35, -.35, 2.05, 2.75), z0: 2.6, top: 3.65, wall: { mat: 'wood', color: 'wall' }, roof: { type: 'gable', axis: 'x', h: 1.6, over: .3, thick: .12 } }
  ],
  extra(k) {
    const P = { mat: 'wood', color: 'post' }, z = Math.min(k.ground(-3, -2), k.ground(3, 3.6), 0); k.box(0, .8, z - .3, 8, 7.4, .42 - z, { mat: 'concrete', color: 'pad' }); k.flat(R(-3.6, -2.5, 3.6, 4.1), 2.42, k.opt({ mat: 'wood', color: '#4a3b33' }), [], true); k.sweep(R(-3.6, -2.5, 3.6, 4.1), [[0, 2.36], [.04, 2.36], [.04, 2.56], [0, 2.56]], { mat: 'paint', color: 'trim' });
    for (const x of [-3.2, 0, 3.2]) for (const y of [-2.1, 3.7]) k.box(x, y, 0, .15, .15, 2.45, P); for (const y of [-2.1, 3.7]) k.box(0, y, 2.2, 6.5, .1, .2, P); for (const x of [-3.2, 3.2]) k.box(x, .8, 2.2, .1, 5.9, .2, P);
    for (const [y, s] of [[3.3, 1], [-1.7, -1]]) { k.box(0, y, .5, 5, .42, .07, P); for (const x of [-2.2, 0, 2.2]) k.box(x, y, .1, .1, .36, .42, P); }
    { const g = k.ground(9, -1); k.box(9, -1, g - .2, .07, .07, 1.1, { mat: 'metal', color: '#2b2d2e' }); k.quad([8.6, -1.3, g + .85], [9.4, -1.3, g + .85], [9.4, -.8, g + 1.1], [8.6, -.8, g + 1.1], { mat: 'paint', color: '#4b7fa3' }); k.box(9, -1.05, g + .82, .8, .1, .05, { mat: 'metal', color: '#2b2d2e' }); }
  }
};
