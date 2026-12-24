// Marshall d'Avray Hall, 1964. Design: ref/G/marshall-d-avray-hall/sheet.md. Outline follows the scan (the map footprint is shifted 2-4 m).
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], seq = (a, d, n) => Array.from({ length: n }, (_, i) => a + d * i);
const OUT = [[-3.8, -51.6], [7.7, -49.6], [31.6, -49.6], [31.6, -29.3], [10.6, -29.1], [10.6, 32.3], [31.6, 32.4], [31.6, 52.7], [8.7, 52.7], [-5.8, 55.7], [-21.9, 62.2], [-24.3, 61.7], [-24.9, 59.2], [-28.3, 59.7], [-30.8, 52.4], [-28.3, 51.7], [-30.3, 43.4], [-7.9, 35.4], [-5.8, 32.7], [-5.8, -30.1], [-9.9, -32.8], [-30.8, -39.8], [-28.4, -48.3], [-30.8, -48.8], [-28.8, -56.1], [-25.4, -55.6], [-24.3, -58.6]];
const FL = [[.15, 2.3], [3.8, 2.3], [7.7, 1.9]], FW = [[1.3, .95], [3.8, 2.3], [7.7, 1.9]];   // sill and height per floor; FW where the ground is higher (west)
// g: window groups [u0,u1] of three bays between stone strips; s: single sashes; w: high ground; c: spandrel colour
const D = {
  0: { g: [[.6, 7.1]], s: [8.8, 10.5], c: 'white' }, 1: { g: [[.8, 7.4], [17, 23.6]], s: seq(8.8, 1.7, 5), c: 'white' }, 26: { g: [[.8, 7.4], [14.8, 21.2]], s: seq(8.9, 1.7, 4), c: 'white' },
  3: { g: [[3.2, 10.2], [13.9, 20.7]], s: [12], c: 'tan' }, 5: { g: [[.3, 7.1], [10.8, 17.8]], s: [9], c: 'tan' }, 4: { g: [[1.4, 8.4], [12.6, 20.1], [41.2, 48.7], [52.9, 59.9]], s: [10.5, 22, 39.3, 50.8], c: 'tan' },
  7: { g: [[1, 7.6]], s: seq(9.4, 1.75, 7), c: 'white' }, 8: { g: [[1, 7.6]], s: [9.6, 11.3, 13], c: 'white' }, 9: { g: [[2, 8.4], [10.6, 16.8]], s: [], c: 'white' },
  16: { g: [[.8, 7.4], [16.4, 23]], s: seq(9, 1.7, 4), c: 'white', w: 1 }, 18: { g: [[1.2, 8], [9, 15.8], [45, 51.8], [52.8, 59.6]], s: [17.4], c: 'white', w: 1 }, 20: { g: [[.8, 7.4], [14.6, 21.2]], s: [9.2, 11, 12.8], c: 'white', w: 1 }
};
const bays = ([a, b]) => { const w = b - a - .7, m = w * .42, e = (w - m) / 2; return [[a + e / 2, e, 2], [a + e + .35 + m / 2, m, 3], [b - e / 2, e, 2]]; };
const faces = Object.fromEntries(Object.entries(D).map(([i, d]) => [i, { rows: [], items: (d.w ? FW : FL).flatMap(([z, h]) => [...d.g.flatMap(bays).map(([u, w, n]) => ({ win: { win: 'G', w: w - .1, h, panes: [n, 1] }, u, z })), ...d.s.map(u => ({ win: { win: 'S', h }, u, z }))]) }]));
const PY = [-4.8, -1.7, 1.5, 4.7, 7.9], PB = [25.85, 29, 32.2, 35.4];
faces[4].items.push(...PB.flatMap((u, i) => [i % 3 ? { win: 'PD', u, z: .02 } : { win: 'P', u, z: .5 }, { win: 'P', u, z: 3.95 }, { win: 'P', u, z: 7.7 }]));
const END = { items: [{ win: 'ED', u: 10.15, z: -.35 }, { win: 'E3', u: 10.15, z: 4.2 }, { win: 'E3', u: 10.15, z: 7.4 }] };
faces[2] = END; faces[6] = END;
faces[13] = { items: [{ win: 'K', u: 5.8, z: 4.2 }, { win: 'K', u: 5.8, z: 7.4 }, { win: 'L', w: 5, u: 3.8, z: .45 }] }; faces[15] = { items: [{ win: 'L', w: 6.6, u: 4, z: .6 }] };
faces[21] = { items: [{ win: 'K', u: 1.8, z: 4.2 }, { win: 'K', u: 1.8, z: 7.4 }] }; faces[23] = { items: [{ win: 'K', u: 2.6, z: 7.4 }, { win: 'K', u: 2.6, z: 4.2 }, { win: 'WD', u: 2.6, z: 1.25 }] };
export default {
  idx: 2, name: "Marshall d'Avray Hall", also: [1387, 1087, 816],
  colors: { wall: '#7d4438', trim: '#cfc6b4', tan: '#a98a77', white: '#dfded8', frame: '#ece8df', cap: '#dedacf', canopy: '#c9c0a8', plinth: '#a29b8d', grey: '#545e67', clad: '#e6e8e8', iron: '#1e1e20' },
  win: {
    G: { type: 'sash', bar: .11, fw: .08, sill: { h: .08, out: .05, color: 'frame' } }, S: { w: 1, h: 2, type: 'sash', surround: { w: .09, out: .04, color: 'frame', mat: 'paint' }, sill: { h: .1, out: .07 } },
    P: { w: 2.3, h: 1.8, type: 'sash', panes: [2, 1], bar: .1, sill: { h: .1, out: .07 } }, PD: { w: 2.3, h: 2.6, type: 'door', leaves: 2, glass: 1, color: '#c9c8c2', transom: .5 }, ED: { w: 2.6, h: 2.95, type: 'door', leaves: 2, glass: .8, side: .45, transom: .75, color: '#d8d8d4', sidePanes: 2 }, E3: { w: 2.6, h: 1.9, type: 'sash', panes: [3, 1], bar: .1, sill: { h: .1, out: .06 } },
    K: { w: 1.2, h: 1.7, type: 'sash', panes: [2, 1], bar: .09, surround: { w: .08, out: .03, color: 'frame', mat: 'paint' } }, L: { w: 5, h: 2.4, type: 'curtain', panes: [4, 1], frame: '#4a4a48' }, WD: { w: 1.8, h: 2.3, type: 'door', leaves: 2, glass: .8, color: '#e6e6e2' },
    A: { w: 1.8, h: 1, type: 'casement', panes: [2, 1], surround: { w: .08, out: .03, color: 'frame', mat: 'paint' } }, AD: { w: .9, h: 2.2, type: 'door', color: '#e2e2de', flush: true }, M: { w: .7, h: .6, type: 'fixed', frame: '#3b3d3f', sill: false }, V: { w: 1.6, h: 1.4, type: 'louver', frame: '#8a8379', sill: false }
  },
  masses: [
    { id: 'main', poly: OUT, top: 10.18, base: { h: .02, mat: 'concrete', color: 'plinth' }, bands: [{ z: 9.98, h: .2, out: .05, color: 'cap', mat: 'paint' }], roof: { type: 'flat', parapet: .1, cap: 'cap', capMat: 'paint', capH: .1, capOut: .09 }, faces },
    { id: 'block', poly: rect(-9.8, -11.6, 2.6, 14.7), top: 14.85, bands: [{ z: 14.6, h: .25, out: .05, color: 'cap', mat: 'paint' }], roof: { type: 'flat', parapet: .12, cap: 'cap', capMat: 'paint', capOut: .09 }, faces: { 3: { wall: { mat: 'sidingv', color: 'clad' }, rows: [{ win: 'M', z: 6, at: seq(11.4, 2.3, 5) }, { win: 'M', z: 8.8, at: seq(11.4, 2.3, 5) }, { win: 'M', z: 11.8, at: [16.2, 18.5] }] }, 1: { rows: [{ win: { w: 1, h: .8, type: 'louver', frame: '#8a8379', sill: false }, z: 12.9, at: [3.2, 7.2, 23] }] } } },
    { id: 'annex', poly: rect(-17.8, -9.6, -9.75, 13), top: 4.25, bands: [{ z: 4.0, h: .25, out: .04, color: 'cap', mat: 'paint' }], roof: { type: 'flat', parapet: .85, cap: 'cap', capMat: 'paint', capOut: .08 }, faces: { 1: { hide: true }, 3: { rows: [{ win: 'A', z: 1.9, at: seq(3.6, 3.08, 6) }], items: [{ win: 'AD', u: .95, z: .95 }, { win: 'AD', u: 21.7, z: 1.05 }] } } },
    { id: 'link', poly: rect(-9.7, -11.5, -5.7, -9.5), top: 4.25, roof: { type: 'flat', parapet: .1, cap: 'cap', capMat: 'paint' }, faces: { 1: { hide: true }, 2: { hide: true } } }
  ],
  extra(k) {
    const S = { mat: 'ashlar', color: 'trim' }, I = { mat: 'metal', color: 'iron', fine: true }, C = { mat: 'concrete', color: 'plinth' }, W = { mat: 'paint', color: 'frame' };
    // stone strips and spandrel panels of the window groups
    for (const [i, d] of Object.entries(D)) { const f = k.on('main', +i), Z = d.w ? FW : FL, P = { mat: d.c === 'tan' ? 'stucco' : 'paint', color: d.c }; for (const g of d.g) { const b = bays(g); for (const u of [b[0][0] + b[0][1] / 2 + .175, b[2][0] - b[2][1] / 2 - .175]) f.slab(u, -1.2, .35, 11.3, 0, .12, S); for (const [u, w] of b) { f.slab(u, Z[0][0] + Z[0][1], w, Z[1][0] - Z[0][0] - Z[0][1] - .08, 0, .035, P); f.slab(u, 6.1, w, 1.52, 0, .035, P); f.slab(u, 9.6, w, .38, 0, .035, { ...W, color: 'cap' }); for (const s of [-1, 1]) for (const [z, h] of Z) f.slab(u + s * (w / 2 - .025), z, .05, h, 0, .035, W); } } }
    // stair bays at the wing ends
    for (const i of [2, 6]) { const f = k.on('main', i), u = 10.15, P = { mat: 'stucco', color: 'tan' }; for (const s of [-1, 1]) f.slab(u + s * 1.56, -1.3, .5, 11.75, 0, .32, S); f.slab(u, 2.62, 2.62, 1.48, 0, .04, P); f.slab(u, 6.12, 2.62, 1.18, 0, .04, P); f.slab(u, 9.32, 2.62, .86, 0, .06, S); f.slab(u, 2.72, 4.2, .1, 0, 1, { mat: 'metal', color: '#7d776c' }); f.slab(u, -1.4, 4.4, 1.04, 0, 1.7, C); f.slab(u + 3.1, .75, 1, .8, .02, .08, { mat: 'paint', color: '#eef0ee' }); }
    // east portico
    const f = k.on('main', 4), up = PY.map(y => y + 29.1), P = { mat: 'stucco', color: 'tan' };
    { let u = 24.2; for (const c of [...PB, 38.45]) { f.slab((u + c - 1.15) / 2, -.6, c - 1.15 - u, 10.55, 0, .04, P); u = c + 1.15; } PB.forEach((c, i) => { const t0 = i % 3 ? 2.62 : 2.3; if (t0 < 2.5) f.slab(c, -.6, 2.3, 1.0, 0, .04, P); f.slab(c, t0, 2.3, 3.85 - t0, 0, .04, P); f.slab(c, 5.75, 2.3, 1.85, 0, .04, P); f.slab(c, 9.5, 2.3, .45, 0, .04, S); }); }
    for (const u of up) { const o = u === up[0] || u === up[4]; f.slab(u, -1.6, .6, o ? 9.05 : 8, 1.15, o ? 2.13 : 2.05, S); f.slab(u, -.6, .6, 11.65, 0, .42, S); f.slab(u, 11.05, .46, .18, .05, .36, S); if (o) f.slab(u, 7.45, .5, .12, 1.2, 2, S); }
    f.slab(30.65, 6.35, 13.2, .3, 0, 1.6, S); for (const [a, b] of [[24.3, 24.0], [37, 37.3]]) f.slab((a + b) / 2, 6.35, .35, 1.1, .3, 1.6, S); f.slab(30.65, 6.35, 12.8, 1.1, 1.5, 2.07, S);
    f.text("MARSHALL D'AVRAY HALL", 30.65, 6.72, .34, { color: '#3a352f', out: 2.08, w: 5.6, font: '600 100px Georgia,serif' }); f.rail(24.2, 37.1, 7.45, { out: 1.8, h: .85, color: '#3b3b3c', step: 1.6 });
    f.slab(30.65, -2.6, 14.4, 2.6, 0, 4.2, C); f.slab(30.65, -.02, 14.6, .1, 0, 4.3, { ...C, color: '#b3aca0' });
    // flights of steps down the lawn
    const flight = (u, w, d0, z0, n) => { let d = d0, z = z0; for (let i = 0; i < n; i++) { const [x, y] = f.p(u, 0, d + .2); f.slab(u, z - 1.6, w, 1.6, d, d + .36, C); if (z < k.ground(x, y)) break; d += .35; z -= .165; } for (const s of [0]) { k.beam(f.p(u + s, z0 + .95, d0), f.p(u + s, z + .95, d), .05, .05, I); for (const [q, r] of [[z0, d0], [z, d]]) k.beam(f.p(u + s, q - .2, r), f.p(u + s, q + .95, r), .05, .05, I); } return [d, z]; };
    flight(28.4, 2.6, 4.2, .05, 12); flight(35.6, 2.4, 4.2, .05, 12);
    { const u = 33, d = 8, [x, y] = f.p(u, 0, d), g = k.ground(x, y); for (const s of [-1, 1]) f.slab(u + s * 1.15, g - .3, .12, 2.5, d - .06, d + .06, { mat: 'paint', color: '#f0f0ec' }); f.slab(u, g + .85, 2.2, 1.15, d - .04, d + .04, { mat: 'paint', color: '#f0f0ec' }); f.text("MARSHALL D'AVRAY HALL", u, g + 1.45, .15, { color: '#7b2f2b', out: d + .05, w: 1.8 }); }
    for (const y of [0, 4.7]) k.flagpole(10.9, y, 10.1, 4.2);
    // block: cladding fields, louvres, ladder
    const B = k.on('block', 3), br = { mat: 'brick', color: 'wall' }; B.slab(2, -1, 4, 15.6, 0, .1, br); B.slab(24.3, -1, 4, 15.6, 0, .1, br); B.slab(7.1, 4.4, 6.2, 10.2, 0, .06, { mat: 'sidingv', color: 'grey' }); for (const u of [2.3, 23.6]) B.window('V', u, 12.9);
    { const e = k.on('block', 1); for (const s of [-.22, .22]) k.beam(e.p(18 + s, 10.1, .15), e.p(18 + s, 15.7, .15), .05, .05, { mat: 'metal', color: '#77797a' }); for (let z = 10.4; z < 15.6; z += .32) k.beam(e.p(17.78, z, .15), e.p(18.22, z, .15), .035, .035, { mat: 'metal', color: '#77797a', fine: true }); }
    // north-west porte-cochere
    const cn = { mat: 'paint', color: 'canopy' }, slab = p => { k.prism(p, 2.9, 3.38, cn); const c = p.reduce((a, q) => [a[0] + q[0] / p.length, a[1] + q[1] / p.length], [0, 0]); k.prism(p.map(q => [c[0] + (q[0] - c[0]) * .97, c[1] + (q[1] - c[1]) * .97]), 3.36, 3.43, { mat: 'membrane' }); };
    slab([[-38.4, 42.4], [-30.7, 39.5], [-29, 44.6], [-28.2, 51.4], [-30.2, 53.6], [-34.1, 55]]); slab([[-32.4, 54.3], [-30.1, 53.5], [-27.8, 59.6], [-24.3, 59.4], [-23.4, 62.9], [-25.5, 63.7]]);
    for (const [x, y] of [[-37.9, 42.7], [-36.6, 46.4], [-35.3, 50.1], [-34, 54], [-31.2, 40.2], [-34.5, 41.5], [-31.6, 53.7], [-28.9, 58.2], [-25.4, 63]]) { const g = k.ground(x, y); k.box(x, y, g - .5, .6, .6, .7, { mat: 'concrete', color: '#b8b1a2', rot: 20 }); k.cyl(x, y, g + .15, .17, 2.78 - g, { mat: 'paint', color: '#eeeeea', seg: 14 }); }
    k.box(-31.5, 49.7, 3.4, 2.7, 3, 2.55, { mat: 'panel', color: '#cdbf9e' }); k.box(-31.5, 49.7, 4.3, 2.75, 2.4, 1.3, { mat: 'louver', color: '#b8a988' });
    // roofs: units, and the guard rail that runs round the south wing (scan)
    const U = { mat: 'panel', color: '#a3a5a4' }; k.box(-1.8, 39.5, 10, 3, 3, 1.35, U); k.box(3.6, 45.2, 10, 1.4, 1.4, 1.3, U); k.box(17.5, 44, 10, 3, 1, .7, U); k.box(-2.3, -34.8, 10, 6, 3.4, 1, U); k.box(17.2, -41, 10, 7, 4, 1.1, U); k.box(25.5, -43, 10, 3, 5, .9, U); k.box(1.5, -44, 10, 2.4, 1.2, 1.1, U);
    const G = { mat: 'metal', color: '#b9bcbc', fine: true }, ring = [[30.3, -30.6], [30.3, -48.3], [7.9, -48.3], [-3.5, -50.3], [-23.4, -57], [-28, -54.6], [-27, -46.8], [-29.2, -40.8], [-9.4, -34.1], [-4.6, -30.8], [-4.6, -13]], ring2 = [[8.4, 14], [8.4, -30.6], [30.3, -30.6]];
    for (const R of [ring, ring2]) for (let i = 0; i + 1 < R.length; i++) { const a = R[i], b = R[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 2.4); for (const z of [10.65, 11.2]) k.beam([...a, z], [...b, z], .05, .05, G); for (let j = 0; j < n; j++) { const t = j / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; k.beam([x, y, 10.05], [x, y, 11.2], .05, .05, G); } }
    // south-west door: ramp rail and sign
    const w = k.on('main', 23); w.slab(2.6, .2, 3.4, 1.03, 0, 1.6, C); w.rail(.9, 4.3, 1.23, { out: 1.5, color: '#d9dad8' }); w.slab(4.7, 2.5, 1.1, .7, .02, .07, { mat: 'paint', color: '#eef0ee' });
  }
};
