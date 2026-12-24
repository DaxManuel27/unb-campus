// Cooling tower beside Bailey Hall. Design: ref/C/unnamed-1403/sheet.md
export default {
  idx: 1403, name: 'Cooling tower', colors: { trim: '#b5bfc0', steel: '#94a5ab', pipe: '#a9b1b2', iron: '#1c1c1e' }, masses: [],
  extra(k) {
    const g = { mat: 'metal', color: 'pipe' }, X0 = -1.95, X1 = 1.65, Y0 = -1.95, Y1 = 3.5, cx = (X0 + X1) / 2, cy = (Y0 + Y1) / 2, z = 1.1, H = 3.3, ir = { mat: 'metal', color: 'iron', fine: true }, bar = (a, b, w = .05) => k.beam(a, b, w, w, g);
    k.prism([[-4.2, -2.5], [2.4, -2.5], [2.4, 6.4], [-4.2, 6.4]], -1.6, .3, { mat: 'concrete', color: '#b3ada2' });
    for (const x of [X0 + .15, X1 - .15]) for (const y of [Y0 + .3, cy, Y1 - .3]) k.box(x, y, .3, .25, .25, .8, g); for (const y of [cy - 1, cy + .8]) k.cyl(cx, y, .3, .3, .8, { ...g, seg: 14 }); k.beam([X0 + .3, Y0 + .4, .7], [X0 + .3, Y1 - .4, .7], .3, .3, g);
    k.box(cx, cy, z, X1 - X0, Y1 - Y0, H - .5, { mat: 'seam', color: 'steel' }); k.box(cx, cy, z, X1 - X0 + .08, Y1 - Y0 + .08, .18, g); k.box(cx, cy, z + H - .5, X1 - X0 + .1, Y1 - Y0 + .1, .5, { mat: 'metal', color: '#cfd6d6' }); for (const x of [X0, X1]) for (const y of [Y0, Y1]) k.box(x, y, z, .14, .14, H, g);
    k.box(X0 - .02, cy, z + .3, .06, 1, 2.1, { mat: 'panel', color: '#a9c3cc' }); k.cyl(X0 - .02, cy, z + .8, .01, .01, g); k.quad([X0 - .06, cy + .22, z + .6], [X0 - .06, cy - .22, z + .6], [X0 - .06, cy - .22, z + 1], [X0 - .06, cy + .22, z + 1], { mat: 'paint', color: '#b02a24' });
    for (const y of [cy - 1.3, cy + 1.3]) k.cyl(cx, y, z + H, 1.05, .3, { ...g, seg: 20 });
    const T = z + H, C = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]; for (let i = 0; i < 4; i++) { const a = C[i], b = C[(i + 1) % 4]; for (const h of [.55, 1.1]) bar([...a, T + h], [...b, T + h]); for (const t of [0, .33, .66]) { const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; bar([...p, T], [...p, T + 1.1]); } }
    // galvanised stair tower on the north side
    const y0 = Y1 + .25, y1 = Y1 + 1.6; for (const x of [X0, cx - .2]) for (const y of [y0, y1]) bar([x, y, .3], [x, y, T + .9], .07); for (const h of [2.3, T - .2]) { k.box((X0 + cx - .2) / 2, (y0 + y1) / 2, h, 1.7, 1.4, .06, g); for (const e of [.55, 1.1]) { bar([X0, y0, h + e], [X0, y1, h + e]); bar([X0, y1, h + e], [cx - .2, y1, h + e]); } } for (const [a, b, x] of [[.3, 2.3, X0 + .2], [2.3, T - .2, X0 + .9]]) for (const s of [0, .55]) k.beam([x + s, y1, a], [x + s, y0, b], .05, .16, g); for (let i = 1; i < 9; i++) { k.box(X0 + .47, y1 - (y1 - y0) * i / 9, .3 + 2 * i / 9, .55, .2, .03, g); k.box(X0 + 1.17, y1 - (y1 - y0) * i / 9, 2.3 + 1.9 * i / 9, .55, .2, .03, g); }
    // picket fence round the slab
    const P = [[2.3, 6.3], [-4.1, 6.3], [-4.1, -2.4], [-.2, -2.4]]; for (let i = 0; i < 3; i++) { const a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / .14); for (const h of [.15, 1.1]) k.beam([...a, .3 + h], [...b, .3 + h], .04, .04, ir); for (let j = 0; j <= n; j++) { const x = a[0] + (b[0] - a[0]) * j / n, y = a[1] + (b[1] - a[1]) * j / n, big = j % 14 === 0; k.beam([x, y, .3], [x, y, big ? 1.65 : 1.45], big ? .07 : .02, big ? .07 : .02, ir); } }
  }
};
