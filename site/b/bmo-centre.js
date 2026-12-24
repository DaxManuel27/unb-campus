// BMO Centre, Chapman Field clubhouse, 2011. Design: ref/G/bmo-centre/sheet.md
const roof = { mat: 'shingle', color: 'roof', over: .5, thick: .18, fascia: 'white' };
export default {
  idx: 103, name: 'BMO Centre',
  colors: { wall: '#6a4642', grey: '#77746f', siding: '#aeb5b8', bay: '#b3b7b9', roof: '#474b53', white: '#eceeee', trim: '#eceeee', frame: '#eceeee', blue: '#1f7fc4' },
  win: {
    G: { w: .9, h: .75, type: 'blind', fill: { mat: 'louver', color: '#54504e' }, depth: .06, sill: false }, W: { w: .9, h: .75, type: 'casement', panes: [2, 1], sill: false, surround: { w: .08, out: .03, mat: 'paint' } },
    D: { w: .95, h: 2.1, type: 'door', color: '#a9afb2', flush: true, frame: 'siding' }, DD: { w: 1.8, h: 2.1, type: 'door', leaves: 2, color: '#d5d9da', flush: true, glass: .35 }, R: { w: 1.1, h: 2.3, type: 'blind', fill: { mat: 'paint', color: '#7f8588' }, sill: false, depth: .3 }, L: { w: .6, h: .6, type: 'louver', frame: 'white' }
  },
  masses: [
    { id: 'main', poly: [[-15.6, -4.95], [16, -4.95], [16, 6.85], [-15.6, 6.85]], top: 3.32, wall: { mat: 'siding', color: 'siding' }, base: { h: 2.72, mat: 'block', color: 'wall' }, roof: { type: 'gable', axis: 'x', h: 2.62, ...roof }, faces: {
      0: { rows: [{ win: 'G', z: 1.5, at: [2.6, 5.9] }, { win: 'W', z: 1.55, at: [21.5, 24.5, 26.7, 29.7] }], items: [{ win: 'D', u: 10.6, z: .2 }] },
      1: { items: [{ win: 'D', u: 5.9, z: -.15 }, { win: 'L', u: 5.9, z: 4.7 }] }, 2: { rows: [{ win: 'W', z: 1.55, at: [2.6, 6, 9.4, 21.6, 25, 28.4] }] }, 3: { items: [{ win: 'R', u: 5.9, z: 0 }, { win: 'L', u: 5.9, z: 4.55 }] } } },
    { id: 'cross', poly: [[-3.35, -5.75], [1.85, -5.75], [1.85, 7.05], [-3.35, 7.05]], top: 3.22, wall: { mat: 'siding', color: 'siding' }, base: { h: 2.72, mat: 'paint', color: 'bay' }, roof: { type: 'gable', axis: 'y', h: 1.02, ...roof }, faces: { 0: { items: [{ win: 'DD', u: 1.3, z: .2 }, { win: 'DD', u: 3.9, z: .2 }] }, 2: { items: [{ win: 'D', u: 2.6, z: -.05 }] } } }
  ],
  extra(k) {
    const G = { mat: 'block', color: 'grey' }, T = { mat: 'paint', color: 'white' };
    const course = (id, i, gaps, z1 = 1.02) => { const f = k.on(id, i); let a = -.02; for (const [g, w] of [...gaps, [f.len + .02 + .5, 1]]) { const b = g - w / 2; if (b > a) f.slab((a + b) / 2, -1.2, b - a, z1 + 1.2, 0, .025, G); a = g + w / 2; } };
    course('main', 0, [[10.6, 1.05], [14.85, 5.3]]); course('main', 1, [[5.9, 1.05]]); course('main', 3, [[5.9, 1.1]]); course('main', 2, [[16.75, 5.3]]);
    // sign on the field gable and on the west end
    const sign = (f, u, z, h) => { const o = { color: 'blue', font: '700 100px Georgia,serif', out: .06 }; f.text('BMO', u - h * .95, z, h, { ...o, align: 'right' }); f.text('CENTRE', u + h * .95, z, h, { ...o, align: 'left' }); const [x, y] = f.p(u, 0, .03), c = 24, R = h * .72; const pts = r => Array.from({ length: c }, (_, i) => [u + Math.cos(i / c * 6.2832) * r, z + h * .5 + Math.sin(i / c * 6.2832) * r]), a = pts(R), v = []; for (let i = 0; i < c; i++) v.push(f.p(u, z + h * .5, .07), f.p(...a[i], .07), f.p(...a[(i + 1) % c], .07)); k.mesh(v, { mat: 'paint', color: '#d8262c' }); f.text('M', u, z + h * .22, h * .62, { color: '#ffffff', out: .08, font: '900 100px Arial' }); };
    const S = k.on('cross', 0), E = k.on('main', 3); S.slab(2.6, 2.66, 5.2, .1, 0, .06, T); sign(S, 2.2, 2.82, .38); sign(E, 5.7, 3.42, .5); E.slab(5.9, 2.7, 11.8, .06, 0, .05, T); k.on('main', 1).slab(5.9, 2.7, 11.8, .06, 0, .05, T);
    k.prism([[-15.98, -7.5], [-5.3, -7.5], [-5.3, -9], [2.45, -9], [2.45, -7.3], [13.4, -7.3], [13.4, -5], [-15.98, -5]], -.4, .2, { mat: 'concrete', color: '#aaa79f' });
    for (const x of [-5, 4]) k.cyl(x, -1.6, 4.4, .07, 1.2, { mat: 'metal', seg: 8 });
  }
};
