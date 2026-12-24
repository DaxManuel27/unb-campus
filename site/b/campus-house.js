// Campus House, 1957 president's bungalow. Design: ref/F/campus-house/sheet.md
import { offset } from '../kit.js';
const H = [[-3.18, 8], [-3.87, -.66], [-3.05, -.73], [-3.41, -5.59], [-7.46, -5.11], [-8.09, -13.57], [3.92, -14.63], [5.44, 6.74], [4.61, 6.81], [4.32, 8]], G = [[-3.87, 15.13], [-3.02, 9.98], [-3.16, 8.05], [4.3, 8.05], [3.58, 11.04], [6.82, 11.77], [5.75, 16.94]];
const wall = { mat: 'sidingv', color: 'wall' }, base = { h: .42, mat: 'concrete', color: 'base' }, w = (w, h, c = 1, r = 1) => ({ w, h, type: 'fixed', panes: [c, r], bar: .07, depth: .08, surround: { w: .1, out: .04, mat: 'paint', color: 'trim' }, sill: { h: .06, color: 'trim' } });
export default {
  idx: 167, name: 'Campus House',
  colors: { wall: '#602422', trim: '#d9d7d3', frame: '#dcdad5', base: '#8b8a84', garage: '#5e2424', roof: '#77756f' },
  win: { S: w(.9, .8), P: w(2.8, 1.7, 2), Q: w(1.4, 1.5), O: { w: 2, h: 2.2, type: 'open', depth: .1 }, D: { w: .95, h: 2.1, type: 'door', glass: .6, color: 'trim', surround: { w: .1, mat: 'paint' } } },
  masses: [
    { id: 'house', poly: H, z0: -.8, top: 3.3, wall, base, roof: { type: 'none' }, faces: { 0: { items: [{ win: w(1, .5), u: .55, z: 2.4 }, { win: w(2.4, 1.1, 2), u: 5.8, z: 1.3 }, { win: { w: 2.4, h: .5, type: 'louver', frame: 'trim', depth: .08, sill: false }, u: 5.8, z: .7 }] }, 2: { items: [{ win: 'D', u: 1.6, z: .4 }, { win: 'S', u: .55, z: 1.9 }, { win: 'S', u: 3.1, z: 1.9 }] },
      4: { items: [{ win: w(3.2, 1.05, 3), u: 3.5, z: 1.45 }, { win: { ...w(3.2, .4, 3), sill: false }, u: 3.5, z: 1.0 }] },
      6: { items: [{ win: 'P', u: 4, z: .6 }, { win: 'P', u: 8, z: .6 }, { win: { w: 1.6, h: 2.2, type: 'door', leaves: 2, glass: 1, color: 'trim' }, u: 11.2, z: .15 }, { win: 'Q', u: 13.9, z: .8 }, { win: 'Q', u: 16.4, z: .8 }, { win: 'Q', u: 18.9, z: .8 }] } } },
    { id: 'garage', poly: G, z0: -.8, top: 2.8, wall, base: { ...base, h: .2 }, roof: { type: 'none' }, faces: { 0: { items: [{ win: { w: 1.75, h: 2.55, type: 'open', depth: .12 }, u: 1.68, z: .1 }, { win: { w: 1.85, h: 2.6, type: 'open', depth: .02 }, u: 4.25, z: .12 }] }, 1: { items: [{ win: { w: .66, h: 2.6, type: 'open', depth: .02 }, u: .37, z: .14 }] }, 2: { hide: true }, 6: { items: [{ win: w(1.4, 1.45, 3), u: 7.5, z: 1.3 }] } } }
  ],
  extra(k) {
    const slab = (p, z, over) => { const o = offset(p, over); k.prism(o, z - .3, z - .04, { mat: 'paint', color: 'trim' }); k.prism(offset(p, over - .12), z - .05, z, { mat: 'gravel', color: 'roof' }); k.prism(offset(p, over + .02), z - .07, z - .03, { mat: 'metal', color: '#4a4744' }); }; slab(H, 3.6, .6); slab(G, 3.1, .5);
    const f = k.on('garage', 0); const g = { ...f, p: (u, z, d = 0) => f.p(u, z, d - .05) }; for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) g.slab(1.68 + (c - 1.5) * .435, .1 + r * .51, .4, .47, -.05, .02, { mat: 'paint', color: 'garage' }); g.slab(1.68, .1, 1.75, 2.55, -.06, -.02, { mat: 'paint', color: '#471a1a' });
    for (const u of [.72, 2.64]) f.slab(u, 0, .12, 2.8, 0, .06, { mat: 'paint', color: 'trim' }); f.slab(2.95, 1.75, .38, .5, 0, .04, { mat: 'paint', color: '#2f6650' });
    const e = k.on('house', 2); e.canopy({ u: 1.2, w: 2.6, z: 2.75, out: 1.9, h: .2, posts: 2, postR: .05 }); e.slab(1.6, -.2, 2.6, .55, 0, 1.6, { mat: 'concrete' });
    k.box(1.3, -1.5, 3.4, 1.5, 1, 1.6, { mat: 'brick', color: '#8c3a34' }); k.box(1.3, -1.5, 5, 1.6, 1.1, .1, { mat: 'concrete' }); k.cyl(1, 3, 3.55, .28, .5, { mat: 'paint', color: 'trim' }); k.vent(0, 2.2, 3.6, .3); k.vent(-2, -9, 3.6, .35);
  }
};
