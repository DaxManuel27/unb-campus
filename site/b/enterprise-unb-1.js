// Enterprise UNB #1, 1954 federal laboratory. Outline from the scan. Design: ref/F/enterprise-unb-1/sheet.md
const run = (a, s, n) => Array.from({ length: n }, (_, k) => a + s * k), NL = run(2.85, 1.57, 15), NR = run(1.0, 1.8, 14), WN = run(.85, 1.95, 14), WS = run(2.4, 1.85, 13), W = { type: 'sash', panes: [1, 1], sill: false, depth: .16 };
const M = [[-9, -35], [.3, -35.4], [.4, -32.6], [7.4, -32.6], [8.8, -6.2], [9.9, -6.2], [10.2, 3.9], [9.5, 3.9], [10.3, 31], [3.1, 31.2], [3.2, 34.4], [-6.4, 34.8], [-6.6, 31.3], [-8.4, 2.6], [-8.6, -5.2], [-9.7, -32.5], [-9, -32.5]];
const ne = at => ({ rows: [{ win: 'N', z: 7.42, at }, { win: 'N', z: 3.9, at }, { win: 'B', z: 1.1, at }] }), sw = at => ({ rows: [{ win: 'R1', z: 2.3, at }, { win: 'R2', z: 6.7, at }] });
const end = (u, w) => ({ rows: [{ win: { win: w }, z: 3.9, at: [u] }, { win: { win: w }, z: 7.45, at: [u] }] }), cb = { mat: 'concrete', color: 'base' };
export default {
  idx: 41, name: 'Enterprise UNB #1',
  colors: { wall: '#8f4e3b', trim: '#b7a88f', base: '#b0a997', pylon: '#b8a890', frame: '#dedbd0', cap: '#4d5a55', copper: '#6e8d7c', white: '#e6e6e2', iron: '#1c1c1e' },
  win: { N: { ...W, w: 1.2, h: 1.48 }, B: { ...W, type: 'casement', w: 1.2, h: .6 }, R1: { ...W, w: 1.25, h: 1.9 }, R2: { ...W, w: 1.25, h: 1.7 }, T: { ...W, w: 1.1, h: 1.6 },
    E1: { w: 1.2, h: 1.5, panes: [1, 1], depth: .16, sill: { h: .16 }, head: { h: .18 } }, E2: { w: 1.9, h: 1.5, panes: [2, 1], depth: .16, sill: { h: .16 }, head: { h: .18 } } },
  masses: [
    { id: 'main', poly: M, z0: -2.4, top: 10.35, base: { h: 1, mat: 'concrete', color: 'base' }, roof: { type: 'flat', parapet: .55, cap: 'cap', capH: .15, capOut: .08, mat: 'gravel' },
      faces: { 3: ne(NL), 7: ne(NR), 4: { hide: true }, 5: { hide: true }, 6: { hide: true }, 8: end(5.9, 'E1'), 10: end(1.6, 'E2'), 0: end(7.7, 'E2'), 2: end(1.3, 'E1'), 12: sw(WN), 13: { hide: true }, 14: sw(WS) } },
    { id: 'pylon', poly: [[4, -6.25], [9.95, -6.25], [10.25, 3.95], [4, 3.95]], z0: -2.4, top: 10.65, base: { h: 1, ...cb }, roof: { type: 'flat', parapet: .5, cap: 'cap', capH: .15, capOut: .08 }, faces: { 3: { hide: true } } },
    { id: 'tower', poly: [[-8.45, 2.65], [-8.65, -5.25], [1, -5.25], [1, 2.65]], z0: -1, top: 14.05, roof: { type: 'flat', parapet: .4, cap: 'cap', capH: .15, capOut: .08 }, faces: { 0: { rows: [{ win: 'T', z: 6.6, at: [2.8, 4.7] }], items: [{ win: { w: .95, h: 2.1, type: 'door', glass: .4, color: 'white' }, u: 1.05, z: 1.9 }, { win: { w: 2.4, h: 2.45, type: 'door', leaves: 2, glass: .25, color: 'white', flush: true }, u: 4, z: 1.9 }] } } }
  ],
  extra(k) {
    const S = { mat: 'stone', color: 'trim' }, C = { mat: 'concrete', color: 'base' }, I = { mat: 'metal', color: 'iron', fine: true };
    const frame = (f, a, b, z, h) => { for (const q of [z - .18, z + h]) f.slab((a + b) / 2, q, b - a + .4, .18, 0, .07, S); for (const u of [a - .1, b + .1]) f.slab(u, z, .2, h, 0, .07, S); };
    for (const [i, at] of [[3, NL], [7, NR]]) for (const [z, h] of [[7.42, 1.48], [3.9, 1.48], [1.1, .6]]) frame(k.on('main', i), at[0] - .6, at[at.length - 1] + .6, z, h);
    for (const [i, at] of [[12, WN], [14, WS]]) for (const [z, h] of [[2.3, 1.9], [6.7, 1.7]]) frame(k.on('main', i), at[0] - .625, at[at.length - 1] + .625, z, h);
    const T = k.on('tower', 0); frame(T, 2.25, 5.25, 6.6, 1.6); for (const i of [8, 10]) { const f = k.on('main', i); f.slab(f.len / 2, 1, f.len, 1.4, 0, .02, C); }
    // stone frontispiece
    const P = k.on('pylon', 1), Y = { mat: 'ashlar', color: 'pylon' }; P.slab(5.3, 1, 5.4, 8.6, 0, .12, Y); for (let i = 0; i < 4; i++) P.slab(2.85 + i * 1.633, 1, .5, 8.25, .1, .55, Y); P.slab(5.3, 9.2, 5.4, .4, 0, .57, Y);
    const q = { ...P, p: (u, z, d = 0) => P.p(u, z, d + .12) }; k.opening(q, { w: .85, h: 4.3, type: 'curtain', panes: [1, 6] }, 5.3, 4.9, true); k.opening(q, { w: 1.05, h: 2.9, type: 'door', glass: .9, transom: .5, color: 'white' }, 5.3, 1, true); P.slab(5.3, 3.95, 1.12, .3, .1, .3, { mat: 'paint', color: 'white' });
    // terrace and steps
    P.slab(5.3, -2.6, 9.4, 3.6, 0, 3, C); for (const [a, b] of [[.7, 4.2], [6.4, 9.9]]) P.slab((a + b) / 2, 1, b - a, .45, 2.75, 3, C); P.steps({ u: 5.3, w: 2.1, z: 1, landing: 0, out: 3, rise: 1 - P.ground(5.3) + .1, cheeks: true, ...C });
    const G = d => k.ground(...P.p(5.3, 0, d).slice(0, 2)); for (let i = 0; i < 14; i++) { const d = 8 + i * .42, z = Math.max(G(d), G(d + .4)) + .08; P.slab(5.3, z - .6, 2, .6, d, d + .42, C); for (const u of [4.15, 6.45]) P.slab(u, z - .6, .3, .85, d, d + .42, C); }
    // chimney, loading dock, ramp
    k.box(-10.35, -32, 0, 1.2, 1.2, 13.9, { mat: 'brick', color: 'wall' }); k.box(-10.35, -32, 13.9, 1.4, 1.4, .2, C);
    T.canopy({ u: 3.7, w: 8.2, z: 4.6, out: 2.65, h: .3, color: 'white' }); T.slab(3.7, 4.86, 8.35, .16, 0, 2.75, { mat: 'copper', color: 'copper' }); T.slab(4.6, .4, 6.6, 1.5, 0, 2.7, C); T.slab(.55, .4, 1.5, 1.5, 0, 1.4, C); for (const u of [.2, 2.9, 5.5, 7.6]) k.cyl(...T.p(u, u < 1 ? 1.2 : 1.9, u < 1 ? 1.25 : 2.5), .07, u < 1 ? 3.4 : 2.7, { mat: 'paint', color: 'white', seg: 10 });
    { const g = T.ground(.6); for (let i = 0; i < 4; i++) T.slab(.55, g - .4, 1.4, 1.9 - g + .4 - (i + 1) * .16, 1.4 + i * .3, 1.7 + i * .3, C); }
    const R = k.on('main', 12), L = R.len, seg = (a, za, b, zb, d0, d1) => { const m = (d0 + d1) / 2; k.beam(R.p(a, za, m), R.p(b, zb, m), d1 - d0, .08, { mat: 'metal', color: '#4a2f29' }); for (const d of [d0, d1]) { for (const h of [.5, .95]) k.beam(R.p(a, za + h, d), R.p(b, zb + h, d), .05, .05, I); for (let i = 0; i <= 5; i++) { const u = a + (b - a) * i / 5, z = za + (zb - za) * i / 5; k.beam(R.p(u, .9, d), R.p(u, z + .95, d), .05, .05, I); } } };
    seg(L - .1, 1.85, L - 9, 1.62, .35, 1.4); seg(L - 9.9, 1.6, L - 9, 1.6, .35, 2.6); seg(L - 9, 1.58, L + .1, 1.33, 1.5, 2.6); 
    for (const [x, y] of [[1, -20], [-2, 12], [3, 22]]) k.vent(x, y, 9.8, .7); k.hvac(-3, -14, 9.8, 1.8, 1.4, .8);
  }
};
