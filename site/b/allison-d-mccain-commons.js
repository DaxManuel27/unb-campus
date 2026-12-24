// Allison D. McCain Commons, 2025. Design: ref/B/allison-d-mccain-commons/sheet.md
export default {
  idx: 112, name: 'Allison D. McCain Commons',
  colors: { wall: '#24272b', blk: '#1b1d21', frame: '#1b1d21', trim: '#1b1d21', red: '#981f2c', canopy: '#2a2e34', memb: '#6d6f70' },
  masses: [{ id: 'main', poly: 'footprint', top: 13.45, wall: { mat: 'panel', color: 'wall' }, roof: { type: 'flat', parapet: .15, cap: 'blk', capH: .15, capOut: .25, mat: 'membrane', color: 'memb' }, faces: { 0: { hide: true } } }],
  extra(k) {
    const f = k.on('main', 2), blk = { mat: 'metal', color: 'blk' }; let s = 11; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    const pane = (u, z, w, h, out, o = {}) => k.glass(Object.assign((a, b) => f.p(u + a, z + b, out), { n: [f.o[0], f.o[1], 0] }), w, h, [[0, 0], [w, 0], [w, h], [0, h]], { frame: '#1b1d21', tint: '#1d2932', bar: .05, cols: 1, rows: 1, kind: 4, ...o });
    const N = 30, W = f.len / N, op = { tint: '#4a535c', kind: 4 };
    for (let i = 0; i < N; i++) { const u = i * W, mid = (i % 2) * .5; // three storeys, transoms staggered column by column
      for (const [a, b, n] of [[-1.9, 3.3, 2], [3.75, 8.1, 3], [8.55, 13.2, 3]]) { const lv = [a]; for (let j = 1; j < n; j++) lv.push(a + (b - a) * (j / n) + (rnd() - .5) * 1.2); lv.push(b); for (let j = 0; j < n; j++) pane(u, lv[j], W, lv[j + 1] - lv[j], .12, a > 3 && rnd() < .12 ? { ...op, tint: rnd() < .5 ? '#59636c' : '#3d464e' } : {}); }
      for (const z of [3.3, 8.1]) pane(u, z, W, .45, .12, { tint: '#3d444c', kind: 4 }); }
    for (let i = 0; i <= N; i++) f.slab(Math.min(f.len - .04, Math.max(.04, i * W)), -1.9, .07, 15.2, .1, .3, blk); for (const z of [3.28, 3.75, 8.08, 8.55, 13.15]) f.slab(f.len / 2, z, f.len, .07, .1, .22, blk);
    // red portal
    const R = { mat: 'panel', color: 'red' }, a = 12.6, b = 20; f.slab(a + .55, 4.2, 1.1, 9.8, 0, 1.4, R); f.slab(b - .55, 4.2, 1.1, 9.8, 0, 1.4, R); f.slab((a + b) / 2, 12.5, b - a - 2.2, 1.5, -.5, 1.4, R); f.slab((a + b) / 2, 4.2, b - a - 2.2, .3, 0, 1.4, R); for (const u of [a + .55, b - .55]) f.slab(u, 13.4, 1.1, .6, -.5, .02, R);
    for (const u of [a + .55, b - .55]) for (let z = 5.4; z < 12.5; z += 1.4) f.slab(u, z, 1.1, .03, 1.38, 1.408, { mat: 'paint', color: '#6d1c25', fine: true }); for (let u = a + 1.1; u < b; u += 1.3) f.slab(u, 12.5, .03, 1.5, 1.38, 1.408, { mat: 'paint', color: '#6d1c25', fine: true });
    let z = 4.5; for (const h of [2.6, 1.2, 3.6, .6]) { for (let i = 0; i < 4; i++) pane(a + 1.1 + i * 1.3, z, 1.3, h, .9); f.slab((a + b) / 2, z - .03, 5.2, .06, .88, 1, blk); z += h; } for (let i = 0; i < 5; i++) f.slab(a + 1.1 + i * 1.3, 4.5, .07, 8, .88, 1, blk);
    // canopy with the name, doors, forecourt
    f.slab(16.4, 3.3, 10, .9, 0, 2, { mat: 'metal', color: 'canopy' }); f.slab(16.4, 3.27, 9.6, .04, .1, 1.9, { mat: 'wood', color: '#c69a63' }); f.text('ALLISON D. McCAIN COMMONS', 16.4, 3.6, .34, { color: '#f0f0ee', out: 2, w: 7.4 });
    const g = f.ground(16.3), dz = Math.max(g, -.6); for (const u of [15, 17.7]) f.box(u, dz, 2.3, 2.75, .2, { mat: 'metal', color: 'blk' }); const F = { ...f, p: (u, zz, d = 0) => f.p(u, zz, d + .2) }; for (const u of [15, 17.7]) k.opening(F, { w: 2.1, h: 2.65, type: 'door', leaves: 2, glass: 1, color: '#1b1d21', tint: '#22303a' }, u, dz, true);
    f.slab(16.3, dz - 1.4, 11, 1.4, 0, 4.2, { mat: 'concrete' }); f.slab(8.8, dz - 1.4, .35, 1.9, .5, 7, { mat: 'concrete' });
    // skylight curb
    k.box(-.5, 0, 13.2, 9, 5.5, .55, { mat: 'metal', color: '#55595d' }); k.mesh([[-5, -2.75, 13.75], [4, -2.75, 13.75], [3.6, 0, 14.9], [-5, -2.75, 13.75], [3.6, 0, 14.9], [-4.6, 0, 14.9], [4, 2.75, 13.75], [-5, 2.75, 13.75], [-4.6, 0, 14.9], [4, 2.75, 13.75], [-4.6, 0, 14.9], [3.6, 0, 14.9], [4, -2.75, 13.75], [4, 2.75, 13.75], [3.6, 0, 14.9], [-5, 2.75, 13.75], [-5, -2.75, 13.75], [-4.6, 0, 14.9]], { mat: 'metal', color: '#5a6b75' });
    for (let i = 0; i <= 6; i++) for (const q of [-1, 1]) k.beam([-5 + i * 1.5, q * 2.75, 13.78], [-4.6 + i * 8.2 / 6, 0, 14.93], .07, .07, { mat: 'metal', color: '#c4c8ca' });
  }
};
