// C.C. Jones Student Services Centre, 1958 (Jones House), converted 2008-10. Sheet: ref/E/c-c-jones-student-services-centre/sheet.md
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
const Z = [1.2, 4.4, 7.5], CAP = { type: 'flat', parapet: .4, mat: 'membrane', color: 'roof', cap: 'trim', capH: .04, capOut: .1 }, WL = { mat: 'brick', color: 'wall' }, cope = f => [{ z: 11.42, h: .27, out: .07, color: 'trim', mat: 'paint', faces: f }], REAR = [1.9, 5.8, 9.7, 13.6, 17.5, 21.4, 25.3, 29.2, 33.1, 37, 40.9, 44.8];
export default {
  idx: 77, name: 'C. C. Jones Student Services Centre', colors: { wall: '#7e4836', trim: '#ded9c8', sill: '#a39888', base: '#a8a49a', roof: '#cfcabd', granite: '#97978d', plinth: '#5f6264', cap: '#b9b6a8', green: '#5b9a87', ped: '#b9b1a1', door: '#dfddcd' },
  win: { A, B: { w: 1.2, h: .42, type: 'fixed', panes: [3, 1], frame: 'trim', reveal: 'base', sill: false }, D: { w: 1.9, h: 2.21, type: 'door', leaves: 2, glass: .45, panes: [2, 2], color: 'door', frame: 'trim', depth: .18, reveal: 'trim' }, cs: { w: 1.4, h: 2.21, type: 'curtain', panes: [2, 3], frame: 'trim', depth: .18, reveal: 'trim' }, cu: { w: 4.7, h: 2.94, type: 'curtain', panes: [5, 4], spandrel: [0], spandrelColor: '#1f3a30', frame: 'trim', depth: .18, reveal: 'trim' }, LV: { w: 2.6, h: 1.6, type: 'louver', shape: 'segment', rise: .25, color: '#8d887c', surround: { w: .14, out: .06, mat: 'paint' }, sill: { h: .12, out: .08, mat: 'paint' } }, tall: { w: 1.4, h: 2.6, panes: [4, 3], frame: 'trim', reveal: 'trim' }, sd: { w: 1, h: 2.15, type: 'door', glass: .5, color: 'door', frame: 'trim' } },
  masses: [
    { id: 'main', poly: [[-7, -25.9], [6.5, -25.9], [6.5, 20.8], [-7, 20.8]], top: 11.7, wall: WL, base: { h: .5, mat: 'concrete', color: 'base' }, cornice: COR, bands: cope(), roof: CAP, faces: { 0: { rows: rows([3.6, 9.9], Z) }, 1: { rows: [...rows([1.9, 5.6, 9, 12.7, 33.5, 37.3, 41.1, 44.9], Z), { win: 'B', z: .02, at: [1.9, 5.6, 9, 12.7, 33.5, 37.3, 41.1, 44.9] }] }, 2: { rows: [...rows([3.6, 9.9], Z.slice(1))] }, 3: { rows: rows(REAR, Z) } } },
    { id: 'bay', poly: [[6.2, -11], [7.35, -11], [7.35, 5.5], [6.2, 5.5]], top: 11.72, wall: WL, cornice: { ...COR, faces: [0, 1, 2] }, bands: cope([0, 1, 2]), roof: CAP, faces: { 3: { hide: true }, 1: { rows: [...rows([1.6, 15.2], Z), ...rows([6.6, 10.2], [7.6])], items: [{ win: 'D', u: 8.3, z: .95 }, { win: 'cs', u: 6.65, z: .95 }, { win: 'cs', u: 9.95, z: .95 }, { win: 'cu', u: 8.3, z: 3.16 }] } } },
    { id: 'gab', poly: [[-7.02, -11], [7.36, -11], [7.36, 5.75], [-7.02, 5.75]], z0: 11.6, top: 11.78, wall: { mat: 'siding', color: 'ped' }, roof: { type: 'gable', axis: 'x', h: 3.85, over: .35, thick: .1, mat: 'seam', color: 'green', fascia: 'green' }, faces: { 1: { items: [{ win: 'LV', u: 8.375, z: 12.4 }] }, 3: { items: [{ win: 'LV', u: 8.375, z: 12.4 }] } } },
    { id: 'link', poly: [[-4.95, 20.7], [6.45, 20.7], [6.45, 26.5], [-4.95, 26.5]], top: 4.6, wall: WL, roof: { ...CAP, color: '#8d8a82' }, faces: { 0: { hide: true }, 1: { items: [{ win: 'tall', u: 1.7, z: .6 }, { win: 'sd', u: 4.1, z: -2.35 }] }, 3: { items: [{ win: 'A', u: 2.8, z: 1.3 }] } } }
  ],
  extra(k) {
    const f = k.on('bay', 1); portico(k, f, 8.3, 8, [5.1, 6.6, 10, 11.5], 7.45, 2.15, 'C.C. JONES STUDENT SERVICES CENTRE', 8, 5.6);
    f.slab(8.3, 6.08, 4.9, .14, 0, .08, T); for (const s of [-1, 1]) f.slab(8.3 + s * 2.42, .95, .14, 5.2, 0, .08, T); for (const u of [4.05, 12.55]) lantern(f, u, 3.5); f.text('26', 3.6, 3.05, .35, { color: '#e8e6e0' });
    for (const i of [1, 3]) { const g = k.on('gab', i), L = g.len; for (const s of [-1, 1]) { const p = (u, z, d) => g.p(L / 2 + s * u, z, d), a = p(L / 2 + .3, 11.62, .2), b = p(0, 15.55, .2); k.beam(a, b, .32, .22, T); } g.slab(L / 2, 11.72, L + .3, .1, 0, .3, T); }
    k.hvac(-1.25, 12.1, 11.3, 2.5, 3, 1.7); k.hvac(-1.5, -16.9, 11.3, 2, 2, 1.8, { color: '#b9b5a6' }); for (const [x, y] of [[0, -14.1], [0, 8.9], [1.6, 11]]) k.cyl(x, y, 11.3, .22, .9, { mat: 'metal', color: '#e2e2de' });
  }
};
