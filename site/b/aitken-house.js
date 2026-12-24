// Aitken House, 1958, renovated 2022-23. Sheet: ref/E/aitken-house/sheet.md
// ---- shared by the twins Aitken House and C.C. Jones (1958) ----
const T = { mat: 'paint', color: 'trim' }, GR = { mat: 'stone', color: 'granite' };
const A = { w: 1.38, h: 1.78, panes: [4, 2], fw: .09, frame: 'trim', reveal: 'trim', depth: .1, sill: { h: .13, out: .07, color: 'sill', mat: 'stone' } };
const COR = { z: 10.55, h: .7, out: .3, color: 'trim', mat: 'paint' }, rows = (at, zs) => zs.map(z => ({ win: 'A', z, at }));
// two-storey Doric portico on face f, centre u, floor z .95
function portico(k, f, u, w, us, top, out, name, stepW, nw) {
  const F = .95, c = out - .5, S = (a, z, W, h, d0, d1, o = T) => f.slab(a, z, W, h, d0, d1, o);
  S(u, -.6, w, F + .6, 0, out + .02, GR); for (const x of us) S(x, F, .8, .24, c - .4, c + .4, { mat: 'stone', color: 'plinth' });
  f.columns({ u: us, z0: F + .24, z1: 6.2, r: .31, out: c, ...T }); f.pilasters({ u: [us[0] - .05, us[3] + .05], z0: F, z1: 6.2, r: .3, out: .22, ...T });
  S(u, 6.2, w, .8, 0, out - .12); S(u, 6.36, w + .06, .05, 0, out - .08); S(u, 6.95, w + .35, .14, 0, out + .06); S(u, 7.08, w + .62, .2, 0, out + .2); S(u, 7.27, w + .7, .14, 0, out + .25); S(u, 7.4, w + .5, .05, 0, out + .15, { mat: 'metal', color: 'cap' });
  f.text(name, u, 6.56, .22, { color: '#33302d', out: out - .11, font: '600 100px Georgia,serif', w: nw });
  f.steps({ u, w: stepW, z: F, rise: Math.max(.5, F - f.ground(u) + .05), out: out + .02, run: .36, splay: .5, mat: 'stone', color: 'granite' });
  const iron = { mat: 'metal', color: '#1c1c1e', fine: true }; for (const s of [-1, 1]) { const x = u + s * (stepW / 2 + .05), p = (z, d) => f.p(x, z, d); k.beam(p(F + .95, out - .9), p(F + .95, out), .05, .05, iron); k.beam(p(F + .95, out), p(.95, out + 1.7), .05, .05, iron); k.beam(p(F + .12, out - .9), p(F + .12, out), .03, .03, iron); k.beam(p(F + .12, out), p(.14, out + 1.7), .03, .03, iron); for (let i = 0; i <= 18; i++) { const d = out - .9 + i * 2.6 / 18, z = d < out ? F : F - (d - out) / 1.7 * F; k.beam(p(z, d), p(z + .95, d), .022, .022, iron); } }
}
const lantern = (f, u, z) => { const O = { mat: 'metal', color: '#1c1c1e', fine: true }; f.slab(u, z + .5, .06, .1, 0, .3, O); f.slab(u, z, .28, .46, .14, .42, { mat: 'paint', color: '#7a776b', fine: true }); f.slab(u, z + .46, .36, .1, .1, .46, O); f.slab(u, z - .08, .2, .08, .18, .38, O); for (const s of [-.13, .13]) f.slab(u + s, z, .03, .46, .13, .43, O); };
// ---- end of shared part ----
const Z = [1.3, 4.45, 7.55], X = 6.6, REAR = [1.9, 5.5, 9.1, 12.8, 16.4, 20, 23.6, 27.2, 30.8, 34.4, 38, 41.7];
export default {
  idx: 84, name: 'Aitken House', colors: { wall: '#7c473b', trim: '#e7e3da', sill: '#a9a49a', base: '#a8a49a', roof: '#5a474e', granite: '#9c9b94', plinth: '#6d6c69', cap: '#9fc0b0', door: '#e4e1d8' },
  win: { A, B: { w: 1.2, h: .6, type: 'fixed', panes: [3, 1], frame: 'trim', reveal: 'base', sill: false }, D: { w: 1.8, h: 2.25, type: 'door', leaves: 2, color: 'door', frame: 'trim', depth: .2, reveal: 'trim' }, sd: { w: 1.2, h: 2.25, type: 'fixed', panes: [3, 6], frame: 'trim', depth: .2, reveal: 'trim', sill: false }, pan: { w: 4.4, h: .7, type: 'blind', depth: .12, fill: { mat: 'paint', color: 'trim' }, sill: false }, up: { w: 4.4, h: 2.1, type: 'curtain', panes: [12, 5], bar: .035, frame: 'trim', depth: .2, reveal: 'trim' } },
  masses: [
    { id: 'main', poly: [[-7.5, -18.65], [X, -18.65], [X, 25.2], [-7.5, 25.2]], top: 11.3, wall: { mat: 'brick', color: 'wall' }, base: { h: 1, mat: 'concrete', color: 'base' }, cornice: { ...COR, faces: [1, 2, 3] }, roof: { type: 'flat', parapet: .2, mat: 'membrane', color: 'roof', cap: '#c9d2c9', capH: .06, capOut: .05 }, faces: {
      1: { rows: [...rows([2.05, 5.65, 9.25, 12.85, 33.05, 35.95, 38.85, 41.75], Z), { win: 'B', z: .28, at: [2.05, 5.65, 9.25, 12.85, 33.05, 35.95, 38.85, 41.75] }] },
      2: { rows: rows([4, 10.1], Z) }, 3: { rows: rows(REAR, Z) } } },
    { id: 'bay', poly: [[X - .3, -4], [7.4, -4], [7.4, 12.6], [X - .3, 12.6]], top: 11.35, wall: { mat: 'brick', color: 'wall' }, cornice: { ...COR, faces: [0, 1, 2] }, roof: { type: 'flat', parapet: .2, mat: 'membrane', color: 'roof', cap: '#c9d2c9', capH: .06, capOut: .05 }, faces: { 3: { hide: true }, 1: { rows: [...rows([1.8, 14.8], Z), ...rows([6.2, 10.6], [7.6])], items: [{ win: 'D', u: 8.3, z: .95 }, { win: 'sd', u: 6.7, z: .95 }, { win: 'sd', u: 9.9, z: .95 }, { win: 'pan', u: 8.3, z: 3.2 }, { win: 'up', u: 8.3, z: 3.9 }] } } }
  ],
  extra(k) {
    const f = k.on('bay', 1), g = { trim: 1 }; portico(k, f, 8.3, 7.8, [5, 6.7, 9.9, 11.6], 7.4, 1.85, 'AITKEN HOUSE', 7.6, 2.6);
    f.slab(8.3, 5.98, 4.6, .24, 0, .1, T); for (const s of [-1, 1]) f.slab(8.3 + s * 2.27, .95, .16, 5.1, 0, .1, T); f.slab(8.3, 3.86, 4.5, .1, 0, .16, T);
    f.slab(1, -.4, 1.3, 1.1, 0, .03, { mat: 'concrete', color: 'base' }); f.text('1958', 1, .3, .24, { color: '#5d5a54', out: .035, font: '600 100px Georgia,serif', w: .7 });
    for (const u of [4, 12.6]) lantern(f, u, 3.2);
    k.chimney(-1.6, 2.6, 11.05, .9, .9, 1.15, { color: '#7a3f35' }); k.chimney(-.4, 16, 11.05, .9, .9, 1.05, { color: '#7a3f35' }); for (const [x, y] of [[-.4, -6.9], [0, 9]]) k.cyl(x, y, 11.05, .35, 1, { mat: 'metal', color: '#d6d8d8' });
  }
};
