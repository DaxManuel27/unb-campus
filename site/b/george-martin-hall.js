// George Martin Hall, St. Thomas University. Design: ref/H/george-martin-hall/sheet.md
const S = { type: 'sash', panes: [3, 2], depth: .1, surround: { w: .11, out: .03 }, sill: { h: .12, out: .09, color: 'belt' } };
const FR = [1.9, 5.3, 8.7, 11.9, 28.4, 31.9, 35.3, 38.6];                       // bays of the two front wings along one wall
export default {
  idx: 34, name: 'George Martin Hall',
  colors: { wall: '#6b3a2f', trim: '#dcd5bd', frame: '#e4dec9', roof: '#71867a', spire: '#566a60', belt: '#8b7a68', panel: '#d2d1c6', iron: '#1d1d1f', green: '#0f5c45', deck: '#a39a8c' },
  win: {
    A: { ...S, w: 1.3, h: 2 }, C: { ...S, w: 1.3, h: 1.8 }, P: { ...S, w: 1.2, h: 1.7 }, N: { ...S, w: .9, h: 1.7 }, H: { ...S, w: 1.4, h: 2.2 }, H2: { ...S, w: 1.2, h: 2.2 },
    arch: { w: 1.7, h: 4.3, type: 'fixed', shape: 'arch', panes: [5, 7], depth: .16, surround: { w: .14 }, sill: { color: 'trim' } },
    archDoor: { w: 1.7, h: 4.7, type: 'door', shape: 'arch', transom: 2.4, leaves: 2, glass: .75, color: 'frame', depth: .16, surround: { w: .14 } },
    glaz: { w: 2.45, h: 6.3, type: 'curtain', panes: [4, 6], depth: .16, tint: '#46545c' }, glazC: { w: 2.45, h: 3.8, type: 'curtain', panes: [4, 4], depth: .16, tint: '#46545c' },
    front: { w: 2.45, h: 2.45, type: 'door', leaves: 2, side: .28, glass: .97, color: '#dcdcd6', depth: .16 },
    louv: { w: 1.4, h: 1.1, type: 'louver', frame: '#8f9291', sill: false }, rear: { w: 1.1, h: 2.3, type: 'door', glass: .97, color: '#2f3436', depth: .3 },
    lan: { w: 1.1, h: 2.5, type: 'fixed', panes: [2, 2], bar: .05, depth: .1, sill: false, surround: { w: .08, out: .02 } }, plain: { w: 1, h: 2.1, type: 'door', color: 'frame', glass: .3 }
  },
  masses: [
    { id: 'main', poly: [[-20.2, 8.2], [20.35, 8.2], [20.35, 23.92], [-20.2, 23.92]], top: 11.45, wall: { mat: 'brick', color: 'wall' }, cornice: { h: .5, out: .36, faces: [0, 2] }, bands: [{ z: 8.72, h: .16, out: .05, color: 'belt', faces: [2] }],
      roof: { type: 'gable', axis: 'x', h: 3.7, over: .4, mat: 'seam', color: 'roof' },
      faces: {
        0: { rows: [{ win: 'C', z: 9.1, at: [2, 5.4, 8.8, 31.9, 35.2, 38.5] }, { win: 'C', z: 5.1, at: [2, 5.4, 8.8, 31.9, 35.2] }, { win: 'C', z: 1.2, at: [2, 5.4, 8.8, 31.9, 35.2, 38.5] }], items: [{ win: 'arch', u: 38.4, z: 4.2, h: 3.2 }] },
        1: { rows: [{ win: 'N', z: 1.6, at: [6.8, 11.6] }, { win: 'N', z: 5.1, at: [6.8] }, { win: 'N', z: 9, at: [6.8] }] },
        2: { rows: [{ win: 'A', z: 1.2, at: FR }, { win: 'A', z: 4.9, at: FR }, { win: 'C', z: 9.1, at: FR }] },
        3: { rows: [{ win: 'N', z: 1.6, at: [4.2, 9] }, { win: 'N', z: 5.1, at: [9] }, { win: 'N', z: 9, at: [9] }] }
      } },
    { id: 'pav', poly: [[-6.33, 18.9], [6.16, 18.9], [6.16, 25.3], [-6.33, 25.3]], top: 11.4, wall: { mat: 'brick', color: 'wall' }, cornice: { h: .55, out: .36, faces: [2] }, roof: { type: 'gable', axis: 'y', h: 2.25, over: .4, mat: 'seam', color: 'roof' },
      faces: { 0: { hide: true }, 1: {}, 3: {}, 2: { rows: [{ win: 'P', z: 9.15, at: [2.6, 5.56, 6.94, 9.9] }, { win: 'glaz', z: .3, at: [2.9, 9.6] }], items: [{ win: 'front', u: 6.25, z: .3 }, { win: 'glazC', u: 6.25, z: 2.8 }] } } },
    { id: 'hall', poly: [[-6.4, -25], [7.15, -25], [7.15, 8.5], [-6.4, 8.5]], top: 12, z0: 3, wall: { mat: 'brick', color: 'wall' }, roof: { type: 'flat', parapet: .12, mat: 'membrane', color: '#a9a8a3', cap: '#3b3b3d', capH: .12, capOut: .08 },
      faces: { 0: { items: [{ win: 'rear', u: 6.75, z: 4.2 }], rows: [{ win: { ...S, w: 1.5, h: 2.2 }, z: 4.9, at: [2.3, 11.25] }, { win: 'louv', z: 9.2, at: [2.3, 6.75, 11.25] }] }, 2: { hide: true },
        1: { rows: [{ win: 'H2', z: 4.95, at: [2.2, 5.6] }, { win: 'arch', z: 4.75, at: [15.2, 18.9, 22.6, 26.3] }], items: [{ win: 'archDoor', u: 11.5, z: 4.22 }] },
        3: { rows: [{ win: 'H2', z: 4.95, at: [31.3, 27.9] }, { win: 'arch', z: 4.75, at: [18.3, 14.6, 10.9, 7.2] }], items: [{ win: 'archDoor', u: 22, z: 4.22 }] } } },
    { id: 'terr', poly: [[-9.68, 8.2], [-9.7, -8.76], [-17.24, -8.81], [-17.26, -16.44], [-12.74, -16.43], [-12.74, -28.59], [13.36, -28.51], [13.36, -16.46], [18.02, -16.49], [18.06, -8.38], [9.62, -8.36], [9.65, 8.2]], top: 4.2, wall: { mat: 'brick', color: 'wall' }, roof: { type: 'flat', parapet: 0, mat: 'concrete', color: 'deck', cap: 'trim', capH: .08 },
      faces: { 10: { items: [{ win: 'plain', u: 14.6, z: .05 }], rows: [{ win: { ...S, w: 1, h: 1.4 }, z: 1.5, at: [3, 7, 11] }] }, 0: { rows: [{ win: { ...S, w: 1, h: 1.4 }, z: 1.5, at: [4, 8.5, 13] }] } } }
  ],
  extra(k) {
    const cream = { mat: 'paint', color: 'trim' };
    // white panels that tie the lower two window rows together
    const F = k.on('main', 2); for (const u of FR) F.box(u, 3.32, 1.52, 1.47, .035, { mat: 'panel', color: 'panel' });
    // raking cornices on the brick gables
    for (const [f, s] of [[1, 1], [3, -1]]) { const e = k.on('main', f), L = e.len; for (const a of [0, L]) k.beam(e.p(a, 11.32, .2), e.p(L / 2, 15.02, .2), .4, .34, { mat: 'ashlar', color: 'trim' }); }
    // standing seams
    const seam = (a, b) => k.beam(a, b, .05, .07, { mat: 'metal', color: '#62766b', fine: true }), sl = 3.7 / 7.86;
    for (let x = -20.4; x < 20.7; x += .55) { seam([x, 7.85, 11.49], [x, 16.06, 15.33]); const w = Math.abs(x + .08); if (w > 6.6) seam([x, 24.27, 11.49], [x, 16.06, 15.33]); else seam([x, 23.92 - (2.25 * (1 - w / 6.25)) / sl, 11.65 + 2.25 * (1 - w / 6.25)], [x, 16.06, 15.33]); }
    for (let y = 25.6; y > 19.4; y -= .55) for (const s of [-1, 1]) { const t = Math.max(0, (23.92 - y) * sl / 2.25); if (t < .95) seam([-.085 + s * 6.6 * (1 - t), y, 11.45 + 2.25 * t], [-.085, y, 13.84]); }
    // pediment
    const P = k.on('pav', 2), L = P.len, tri = (d, z0, z1, m) => k.mesh([P.p(m, z0, d), P.p(L - m, z0, d), P.p(L / 2, z1, d)], cream); tri(.05, 11.4, 13.6, .1);
    for (const a of [-.35, L + .35]) k.beam(P.p(a, 11.3, .22), P.p(L / 2, 13.55, .22), .36, .3, { mat: 'ashlar', color: 'trim' });
    const gold = { mat: 'paint', color: '#a78f4c', fine: true }; const oval = (z, a, b, d) => { const E = t => P.p(L / 2 + Math.cos(t) * a, z + Math.sin(t) * b, d), v = []; for (let i = 0; i < 20; i++) v.push(P.p(L / 2, z, d), E(i / 10 * Math.PI), E((i + 1) / 10 * Math.PI)); k.mesh(v, gold); }; oval(12.32, .52, .56, .12); oval(12.93, .2, .22, .13); P.box(L / 2, 12.16, .34, .34, .15, { mat: 'paint', color: 'green', fine: true });
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.beam(P.p(L / 2 + s * .4, 11.98 + i * .07, .09), P.p(L / 2 + s * (1.45 - i * .2), 12.06 + i * .15, .09), .05, .12, gold);
    // portico
    P.portico({ u: 6.25, w: 11.1, z0: .3, z1: 6.75, out: 2.2, us: [1.2, 4.57, 7.93, 11.3], r: .39, ent: 1.55, color: 'trim', mat: 'ashlar', over: .35, deckMat: 'concrete', deckColor: '#b3ada2' });
    P.text('GEORGE MARTIN HALL', 6.25, 7.2, .3, { out: 2.2, color: '#a39d88', font: '600 100px Georgia,serif' });
    const Z = 8.3, O = { mat: 'ashlar', color: 'trim' }, bal = (a, b) => { const v = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...v), ang = Math.atan2(v[1], v[0]) * 180 / Math.PI, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; k.box(m[0], m[1], Z + .02, l, .26, .16, { ...O, rot: ang }); k.box(m[0], m[1], Z + .86, l, .28, .15, { ...O, rot: ang }); const n = Math.round(l / .34); for (let i = 0; i < n; i++) { const t = (i + .5) / n; k.lathe(a[0] + v[0] * t, a[1] + v[1] * t, Z + .18, [[.06, 0], [.1, .2], [.05, .45], [.08, .68]], { ...O, seg: 6 }); } };
    const c = (u, d) => P.p(u, 0, d).slice(0, 2), A = c(.95, 0), B = c(.95, 2.1), C = c(11.55, 2.1), D = c(11.55, 0); bal(A, B); bal(B, C); bal(C, D); for (const q of [B, C, c(4.57, 2.1), c(7.93, 2.1)]) k.box(q[0], q[1], Z, .36, .36, 1.04, O);
    // banners in the outer bays
    for (const [u, t] of [[2.88, 'St. Thomas UNIVERSITY'], [9.6, 'Welcome Back']]) { P.slab(u, 1.6, 1.95, 4.7, 1.62, 1.66, { mat: 'paint', color: 'green' }); const o = { out: 1.68, color: '#f4f3ea', font: '600 100px Georgia,serif' }; if (t[0] === 'S') { P.text('St. Thomas', u + .02, 3.45, .36, { ...o, rot: -1, w: 2.8 }); P.text('UNIVERSITY', u - .5, 3.45, .27, { ...o, rot: -1, w: 2.8 }); P.slab(u - .02, 5, .85, .65, 1.66, 1.675, { mat: 'paint', color: '#d9b13f', fine: true }); } else { P.text('Welcome', u - .06, 4, .38, { ...o, rot: 1, w: 2.8 }); P.text('Back', u + .58, 4, .38, { ...o, rot: 1, w: 1.4, font: '400 100px Georgia,serif' }); } }
    // steeple
    const x = .3, y = 16.3, T = { mat: 'ashlar', color: 'trim' };
    k.mass({ id: 'st', poly: [[x - 2.5, y - 2.5], [x + 2.5, y - 2.5], [x + 2.5, y + 2.5], [x - 2.5, y + 2.5]], z0: 13, top: 18.3, wall: T, quoins: { w: .6, hh: .42, out: .05, color: 'trim' }, cornice: { h: .4, out: .4, ...T }, roof: { type: 'hip', cut: .25, slope: 20, mat: 'copper', color: 'roof' }, faces: { all: { items: [{ win: { w: 1.35, h: 1.35, shape: 'round', type: 'louver', frame: '#54585e', surround: { w: .2, out: .06 } }, u: 2.5, z: 15.9 }] } } });
    for (let i = 0; i < 4; i++) { const f = k.on('st', i); for (const [du, dz] of [[0, .92], [0, -.92], [.92, 0], [-.92, 0]]) f.box(2.5 + du, 16.575 + dz - .13, .24, .26, .1, T); }
    const R = 2.1 / Math.cos(Math.PI / 8), oct = r => Array.from({ length: 8 }, (_, i) => { const a = (i + .5) * Math.PI / 4; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; });
    k.prism(oct(R + .12), 18.4, 19.1, T); k.mass({ id: 'lan', poly: oct(R), z0: 18.4, top: 22.5, wall: T, cornice: { h: .4, out: .3, ...T }, bands: [{ z: 19.1, h: .1, out: .08, ...T }], roof: { type: 'none' }, faces: { all: { rows: [{ win: 'lan', z: 19.3, n: 1 }] } } });
    for (let i = 0; i < 8; i++) { const f = k.on('lan', i); for (const u of [.12, f.len - .12]) f.box(u, 19.2, .22, 2.9, .06, T); }
    k.lathe(x, y, 22.5, [[2.62, -.05], [2.62, .05], [2.1, .75], [1.75, 1.7], [1.5, 2.6], [.95, 5.6], [.4, 8.8], [.12, 10.3]], { mat: 'copper', color: 'spire', seg: 8, phase: Math.PI / 8 });
    const G = { mat: 'metal', color: '#c2a14a' }; k.sphere(x, y, 32.95, .24, { ...G, seg: 12 }); k.box(x, y, 33.1, .07, .07, 1.15, G); k.box(x, y, 33.75, .6, .07, .07, G);
    for (const cx of [-19.55, 19.2]) k.chimney(cx, 16.2, 13.5, 1.3, 3.2, 3.2, { color: 'wall', cap: '#c9b9a0' });
    // dining hall entrance
    const H = k.on('hall', 0), U = 6.75; for (const s of [-1, 1]) { H.box(U + s * .93, 4.2, .5, 2.75, .32, T); H.box(U + s * .93, 6.8, .62, .16, .4, T); } H.box(U, 6.5, 1.4, .45, .1, T); H.box(U, 6.95, 2.55, .35, .36, T);
    { const f = H, r = .62; k.ring(f, U - r, 7.02, k.outline({ shape: 'arch', w: 2 * r, h: .75 }), .16, .34, k.opt(T)); H.pediment(U, 7.3, 2.75, .95, .42, { mat: 'ashlar', color: 'trim', roofMat: 'copper', roofColor: 'roof' }); }
    H.lamp(4.3, 6.9, {}); H.lamp(9.2, 6.9, {});
    // terrace balustrade: posts, crossed metal panels, flower boxes
    for (const [i, u0, u1] of [[0, .3, 16.6], [1, .4, 7.5], [2, .1, 7.6], [3, .1, 4.4], [4, .1, 12.1], [5, .1, 11.2], [5, 14.6, 26], [6, .1, 12], [7, .1, 4.6], [8, .1, 8.1], [9, .1, 8.2], [10, .3, 16.5]]) {
      const f = k.on('terr', i), n = Math.max(1, Math.round((u1 - u0) / 2.4)); for (let j = 0; j <= n; j++) { const u = u0 + (u1 - u0) * j / n; f.slab(u, 4.2, .36, 1.1, -.42, -.06, T); if (j < n) { const v = u + (u1 - u0) / n, m = { mat: 'metal', color: '#b9b6a8', fine: true }; for (const z of [4.4, 4.95]) k.beam(f.p(u, z, -.24), f.p(v, z, -.24), .05, .05, m); k.beam(f.p(u, 4.4, -.24), f.p(v, 4.95, -.24), .035, .035, m); k.beam(f.p(u, 4.95, -.24), f.p(v, 4.4, -.24), .035, .035, m); f.slab((u + v) / 2, 5.02, (v - u) - .5, .2, -.42, -.08, { mat: 'wood', color: '#6d6a58' }); } }
    }
    // pergola at the south-east corner
    const W = { mat: 'paint', color: '#e8e5da' }; for (const px of [9.2, 13.1, 17.7]) for (const py of [-16.1, -9]) k.box(px, py, 4.2, .2, .2, 1.4, W); for (const py of [-16.1, -9]) k.box(13.45, py, 5.55, 9.2, .14, .22, W); for (let i = 0; i < 8; i++) k.box(9.4 + i * 1.18, -12.55, 5.75, .1, 8, .16, W);
    for (const [a, b, h] of [[-4, -22.2, 1.2], [-1.5, -23, 1.3]]) k.hvac(a, b, 11.88, 1.3, 1.3, h); for (const [a, b] of [[-3, -19.6], [2.6, -20.3]]) { k.hvac(a, b, 11.88, 2.4, .9, .6, { color: '#e6e6e2' }); } k.vent(4.6, -23.5, 11.88, .8);
  }
};
