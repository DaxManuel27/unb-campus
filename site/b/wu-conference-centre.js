// Wu Conference Centre: 1968 brick bar + 1992 conference block. Design: ref/G/wu-conference-centre/sheet.md
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], seq = (a, d, n) => Array.from({ length: n }, (_, i) => a + d * i);
// metal upper storey: outline at its foot (z 4.7) and at the roof edge (z 8.95)
const LOW = [[-4.2, -7.75], [2.45, -7.75], [2.45, -20.3], [19.7, -20.3], [19.7, -7.75], [26.35, -7.75], [26.35, 14.05], [2.45, 14.05], [2.45, 15.6], [-20.9, 15.6], [-20.9, 6.6], [-4.2, 6.6]];
const TOP = [[-4.2, -7.75], [2.45, -7.75], [2.45, -18.85], [19.7, -18.85], [19.7, -7.75], [25.05, -7.75], [25.05, 14.05], [2.45, 14.05], [2.45, 15.6], [-19.45, 15.6], [-19.45, 6.6], [-4.2, 6.6]];
const H = { hide: true }, low = { type: 'flat', parapet: .05, cap: false, mat: 'membrane' }, terr = { type: 'flat', parapet: 1, cap: 'cap', capMat: 'paint', mat: 'gravel', thick: .35 };
const grp = (us, z) => ({ win: 'T', z, at: us.flatMap(u => [u - 1.3, u, u + 1.3]) });
export default {
  idx: 26, name: 'Wu Conference Centre',
  colors: { wall: '#895140', trim: '#a89c88', metal: '#4b4c4a', cap: '#5a5c5c', frame: '#c9cdd0', glass: '#2c3a48', white: '#eceeee', dormer: '#6b747a', conc: '#b0aca2' },
  win: {
    T: { w: 1, h: 2.2, type: 'fixed', panes: [1, 2], tint: 'glass', sill: { h: .1, out: .05 } }, S: { w: 1.2, h: 1.4, type: 'fixed', panes: [1, 2], tint: 'glass' }, O: { w: 1.4, h: 1.4, type: 'casement', panes: [2, 1], tint: 'glass', sill: { h: .1, out: .05 } },
    D: { w: 1.1, h: 2.1, type: 'door', color: '#5a4030', flush: true }, F: { w: 1.2, h: 2.2, type: 'fixed', panes: [2, 3], frame: 'white', tint: 'glass', sill: false }
  },
  masses: [
    { id: 'east', poly: rect(2.45, -7.65, 26.5, 14.15), top: 4.72, roof: low, faces: { 0: {}, 1: H, 3: H } },
    { id: 'terrE', poly: rect(26, -7.65, 29.4, 14.17), top: 5.2, roof: terr, faces: { 3: H, 1: { rows: [grp([18.3, 5.5], 1.2), { win: 'S', z: -1.2, at: [12, 15.5, 19] }], items: [{ win: 'D', u: 8, z: -2 }] } } },
    { id: 'south', poly: rect(2.45, -20.5, 19.85, -7.6), top: 4.72, roof: low, faces: { 0: H, 2: H, 1: { rows: [grp([6.5], 1.2)] }, 3: { rows: [grp([6.5], 1.4)] } } },
    { id: 'terrS', poly: rect(2.45, -24.35, 19.85, -20), top: 5.2, roof: terr, faces: { 2: H, 0: { rows: [grp([4, 13.4], 1.4)] } } },
    { id: 'mid', poly: rect(-4.25, -7.8, 2.6, 6.6), top: 4.72, roof: low, faces: { 1: H, 2: H, 3: H } },
    { id: 'west', poly: rect(-20.9, 6.5, 2.5, 16.05), top: 4.02, roof: low, faces: { 0: H, 1: H } },
    { id: 'box', poly: rect(-21.2, 9.2, -16.9, 16.5), top: 5.15, roof: { type: 'flat', parapet: .1, cap: 'cap', capMat: 'paint', capH: .06 } },
    { id: 'old', poly: rect(-38.65, -7.6, -4.2, 7.75), top: 7.98, roof: { type: 'flat', parapet: .08, cap: 'cap', capMat: 'paint', capH: .1 }, faces: { 0: { rows: [{ win: 'O', z: 2.7, n: 10, m: .8 }, { win: 'O', z: 5.8, n: 10, m: .8 }] }, 1: H, 2: { rows: [{ win: 'O', z: 2.7, at: seq(19.5, 3.2, 5) }, { win: 'O', z: 5.8, at: seq(19.5, 3.2, 5) }] }, 3: { rows: [{ win: 'O', z: 2.7, at: [2.2, 13] }, { win: 'O', z: 5.8, at: [2.2, 13] }] } } },
    { id: 'stub', poly: rect(-43.35, -1.75, -38.6, 2.6), top: 6.4, roof: { type: 'flat', parapet: .08, cap: 'cap', capMat: 'paint', capH: .1 }, faces: { 1: H, 0: { items: [{ win: 'D', u: 2.4, z: 1.3 }] } } },
    { id: 'cyl', poly: seq(0, Math.PI / 20, 40).map(a => [-1 + 3.06 * Math.cos(a), 16.1 + 3.06 * Math.sin(a)]), top: 10.2, roof: { type: 'flat', parapet: 1.4, cap: 'cap', capMat: 'paint', capH: .08, mat: 'membrane' } },
    { id: 'roof', noWalls: true, poly: TOP, z0: 8, top: 8.92, wall: { mat: 'paint', color: 'metal' }, roof: { type: 'flat', parapet: .28, cap: 'cap', capMat: 'paint', capH: .08, mat: 'gravel' } },
    { id: 'areaway', poly: rect(15.4, -26.2, 21.7, -24.2), top: 2, roof: { type: 'flat', parapet: .05, cap: 'conc', capMat: 'concrete', mat: 'concrete' } }
  ],
  extra(k) {
    const M = { mat: 'seam', color: 'metal' }, B = { mat: 'brick', color: 'wall' }, W = { mat: 'paint', color: 'white' }, FR = { mat: 'paint', color: 'frame' };
    for (let i = 0; i < LOW.length; i++) { if (i === 11) continue; const j = (i + 1) % LOW.length, a = LOW[i], b = LOW[j], c = TOP[j], d = TOP[i]; k.quad([...a, 4.6], [...b, 4.6], [...c, 8.92], [...d, 8.92], M); }
    // north side: upper glass wall and the sloping glass strip under the metal
    const N = k.on('roof', 6); N.window({ w: 6.5, h: 3.2, type: 'curtain', panes: [6, 3], tint: 'glass', bar: .09 }, 19.35, 5.4); N.slab(19.35, 5.3, 6.7, .1, 0, .12, FR); N.slab(19.35, 8.6, 6.7, .1, 0, .12, FR);
    k.quad([-3, 16.06, 4], [-17, 16.06, 4], [-17, 15.6, 4.66], [-3, 15.6, 4.66], { mat: 'metal', color: '#3d4a55' }); for (const x of seq(-17, 1.3, 11)) k.beam([x, 16.09, 4], [x, 15.63, 4.68], .07, .06, FR); for (const [y, z] of [[16.08, 4.02], [15.62, 4.68]]) k.beam([-17, y, z], [-3, y, z], .08, .08, FR);
    k.prism(rect(1.3, 13.6, 2.5, 14.1), -1, 4.7, B);   // closes the slot between the glazed screen and the cylinder
    // entrance canopy with the leaning end wall and its round hole
    k.prism(rect(1.6, 14.1, 9.2, 18.5), 3.1, 4.3, B); k.prism(rect(1.2, 18.1, 9.2, 18.5), 3.1, 4.85, B); k.prism(rect(8.8, 14.1, 9.2, 18.3), 3.1, 4.85, B); k.prism(rect(1.2, 18.05, 9.25, 18.55), 4.85, 4.93, { mat: 'paint', color: 'cap' }); k.prism(rect(1.7, 14.2, 8.7, 18), 3.04, 3.1, { mat: 'paint', color: '#c8c4b8' });
    { const y0 = 17.95, y1 = 18.53, c = [8.75, 1.65], r = .98, P = [[6.6, -1.2], [11, -1.2], [9.22, 4.85], [6.6, 4.85]], out = t => { let best = 1e9; for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4], ex = b[0] - a[0], ez = b[1] - a[1], dx = Math.cos(t), dz = Math.sin(t), D = dx * ez - dz * ex; if (Math.abs(D) < 1e-9) continue; const s = ((a[0] - c[0]) * ez - (a[1] - c[1]) * ex) / D, q = ((a[0] - c[0]) * dz - (a[1] - c[1]) * dx) / D; if (s > 0 && q > -1e-6 && q < 1.000001) best = Math.min(best, s); } return [c[0] + Math.cos(t) * best, c[1] + Math.sin(t) * best]; };
      const T = [...seq(0, Math.PI / 24, 48), ...P.map(p => Math.atan2(p[1] - c[1], p[0] - c[0])).map(a => a < 0 ? a + 2 * Math.PI : a)].sort((a, b) => a - b), ins = t => [c[0] + Math.cos(t) * r, c[1] + Math.sin(t) * r], V = (p, y) => [p[0], y, p[1]], RIM = { mat: 'ashlar', color: '#a88672' };
      T.forEach((t, i) => { const s = T[(i + 1) % T.length], a = ins(t), b = ins(s), A = out(t), D = out(s); k.quad(V(b, y1), V(a, y1), V(A, y1), V(D, y1), B); k.quad(V(a, y0), V(b, y0), V(D, y0), V(A, y0), B); k.quad(V(a, y1), V(b, y1), V(b, y0), V(a, y0), RIM); k.quad(V(A, y0), V(D, y0), V(D, y1), V(A, y1), B); const w = q => [c[0] + Math.cos(q) * (r + .16), c[1] + Math.sin(q) * (r + .16)]; k.quad(V(b, y1 + .02), V(a, y1 + .02), V(w(t), y1 + .02), V(w(s), y1 + .02), RIM); }); }
    const E = k.on('east', 2); E.window({ w: 5.6, h: 3, type: 'curtain', panes: [5, 2], tint: 'glass', bar: .09, frame: 'white' }, 20.9, .02); for (const u of [19.6, 21.7]) E.window({ w: 1.9, h: 2.15, type: 'door', leaves: 2, glass: .8, color: 'white', depth: -.1 }, u, .03);
    k.prism(rect(1.6, 14, 9.2, 19.5), -1, .03, { mat: 'concrete', color: 'conc' });
    { const g = k.on('east', 2), off = 4.35; g.text('Wu Conference Centre', 20.75, 3.92, .4, { color: 'white', out: off + .04, font: '600 100px Georgia,serif' }); for (const [a, b, h] of [[17.5, 17.72, .62], [17.78, 18.05, .8]]) k.mesh([g.p(a, 3.8, off + .05), g.p(b, 3.8, off + .05), g.p(b, 3.8 + h, off + .05)], W); }
    // dormers
    const d = (x, y, face) => k.dormer({ x, y, z: 4.25, face, w: 1.9, h: 2.75, depth: 2.6, win: 'F', wz: .25, roof: 'gable', rise: 1.05, over: .16, mat: 'brick', color: 'wall', roofColor: 'dormer', roofMat: 'seam' });
    for (const y of [-3.9, 1, 5.7, 10.4]) d(27, y, '+x'); for (const x of [5.5, 9.5, 13.3, 17.2]) d(x, -20.85, '-y');
    // pipe rails on the terraces
    const R = { h: .75, color: 'white', out: -.2, mat: 'paint', step: 1.8 }; k.on('terrE', 1).rail(.2, 21.6, 5.2, R); k.on('terrE', 2).rail(.2, 3, 5.2, R); k.on('terrE', 0).rail(0, 3.2, 5.2, R); k.on('terrS', 0).rail(.2, 17.2, 5.2, R); k.on('terrS', 1).rail(.2, 3.6, 5.2, R); k.on('terrS', 3).rail(.6, 4.1, 5.2, R);
    // roof units
    const U = { mat: 'panel', color: '#9a9c9a' }; k.box(1, 7, 8.6, 3, 4.5, 1.1, U); k.hvac(4.7, 1, 8.6, 1.5, 2.5, .9); k.box(-1.2, -2.5, 8.6, 1.4, 1.4, 1.3, U); for (const x of [-18, -14.3]) k.box(x, 4, 7.9, 1.6, 1.6, .8, U); k.cyl(12.9, 10.2, 8.6, .2, 4.2, { mat: 'metal', color: '#4a4745', seg: 12 });
  }
};
