// Lady Beaverbrook Gymnasium, 1941, brick wings 1967. Design: ref/F/the-lady-beaverbrook-gymnasium/sheet.md (porch: ref/F/unnamed-1401)
const flat = { type: 'flat', parapet: .12, cap: 'coping', capH: .12, capOut: .08, mat: 'gravel' }, con = { mat: 'concrete', color: 'plinth' }, BR = { mat: 'brick', color: 'wall' }, ST = { mat: 'ashlar', color: 'trim' };
const arches = us => us.map(u => ({ win: 'BA', u, z: 2.2 })), bays = Array.from({ length: 11 }, (_, i) => 4.25 + 2.62 * i), gw = Array.from({ length: 6 }, (_, i) => 5.6 + 4 * i);
export default {
  idx: 5, name: 'Lady Beaverbrook Gymnasium', also: [1401],
  colors: { wall: '#a35a48', ring: '#92503f', trim: '#bfae8f', plinth: '#b3a998', frame: '#e8e6e0', coping: '#4a4d4c', louver: '#2f3438', roof: '#8d8b86', fascia: '#e4e2da', lip: '#59655f', bronze: '#8b887e', block: '#cfc9ae', wood: '#a08a6c', iron: '#1c1c1e' },
  win: {
    BA: { w: 2.2, h: 6.4, type: 'blind', shape: 'arch', depth: .18, sill: false, head: { type: 'arch', h: .24, out: .03, mat: 'brick', color: 'ring' } }, FA: { w: 1.9, h: 7.4, type: 'blind', shape: 'arch', depth: .16, sill: false, surround: { w: .34, out: .07, mat: 'brick', color: 'ring' } },
    PN: { w: 4.6, h: 7.1, type: 'blind', depth: .16, sill: false }, U: { w: 1.15, h: 1.95, panes: [3, 2], sill: { h: .15, out: .08 } }, L: { w: 1.2, h: 1.7, panes: [3, 2], sill: { h: .15, out: .08 } }, R1: { w: 1.2, h: 1.75, panes: [3, 2], sill: { h: .13 } }, R2: { w: 1.2, h: 1.65, panes: [3, 2], sill: { h: .13 } }, BS: { w: 1.3, h: 1.4, panes: [3, 2], sill: { h: .1 } }, G: { w: 1.2, h: 1.4, panes: [3, 2] },
    LV: { w: 1.9, h: 1.8, type: 'louver', frame: 'louver', sill: false }, FD: { w: 1.55, h: 2.55, type: 'door', leaves: 2, glass: 1, transom: .45, color: 'bronze', frame: 'fascia', depth: .2 }, RD: { w: 1.7, h: 2.5, type: 'door', leaves: 2, glass: .6, transom: .4, color: 'frame', surround: { w: .32, out: .12, mat: 'paint', color: 'frame' } }, SD: { w: 1, h: 2.1, type: 'door', color: 'frame', flush: true }
  },
  masses: [
    { id: 'main', poly: [[-20.72, -16.65], [19.75, -16.65], [19.69, 19.42], [-20.8, 19.42], [-20.68, 8.61], [-21.43, 8.59], [-21.43, -5.7], [-20.72, -5.72]], z0: -3.5, top: 13.7, base: { h: -.2, ...con }, bands: [{ z: 10.75, h: .4, out: .05, faces: [3, 4, 5, 6, 7] }, { z: 13.2, h: .5, out: .07, faces: [1, 3, 4, 5, 6, 7] }], roof: { ...flat, parapet: .1, capH: .08 },
      faces: { 0: { rows: [{ win: 'G', z: 11.2, at: gw }] }, 2: { rows: [{ win: 'G', z: 11.2, at: gw.map(u => 40.5 - u) }] },
        3: { items: [{ win: 'PN', u: 7.48, z: 2.4 }] }, 7: { items: [{ win: 'PN', u: 3.6, z: 2.4 }] }, 5: { items: [3.5, 7.4, 11.5].flatMap((u, i) => [{ win: 'FA', u, z: 5.5 - .6 + .05 }, { win: 'FD', u: [3.2, 7.1, 11.1][i], z: 2.4 }]).map(o => o.win === 'FA' ? { win: { win: 'FA', h: 4.85 }, u: o.u, z: 5 } : o) },
        1: { rows: [{ win: 'R1', z: 5.7, at: bays }, { win: 'R2', z: 2.3, at: bays }, { win: 'BS', z: -1.9, at: [4.45, 25.15, 30.45] }], items: [{ win: 'SD', u: 17.75, z: -1.2 }, { win: 'RD', u: 1.4, z: -1 }, { win: 'RD', u: 33.65, z: -1 }] } } },
    { id: 'ridge', poly: [[-13, -16.6], [13, -16.6], [13, 19.35], [-13, 19.35]], z0: 13.3, top: 13.55, roof: { type: 'gable', axis: 'y', h: 1.4, ridge: -1, over: 0, thick: .06, mat: 'membrane', color: 'roof' } },
    { id: 'nwA', poly: [[-25.37, 31.34], [-25.33, 18.33], [-12, 18.33], [-12, 31.4]], z0: -1, top: 10.4, base: { h: 2.2, ...con }, roof: flat, faces: { 0: { items: arches([3.2, 6.55, 10]) }, 1: { items: [{ win: { win: 'G', h: 1.6 }, u: 2.4, z: 6.8 }] }, 3: { items: arches([5.4, 8.75, 12]) } } },
    { id: 'nwB', poly: [[-12.03, 19.3], [21.07, 19.3], [21.07, 30.9], [-12.03, 30.9]], z0: -3.5, top: 9.9, base: { h: -.9, ...con }, roof: flat, faces: { 3: { hide: true }, 1: { rows: [{ win: 'LV', z: 6.8, at: [2.5, 5.2, 7.8, 10.5] }], items: [{ win: { w: 2.1, h: 2.2, type: 'door', leaves: 2, color: '#d9d9d5', flush: true, surround: { w: .25, out: .05, mat: 'concrete' } }, u: 2.6, z: -2.35 }] } } },
    { id: 'nwLow', poly: [[-14.38, 31.35], [-12, 31.35], [-12, 30.85], [21.06, 30.85], [21.06, 46.92], [-14.37, 47]], z0: -3.5, top: 5.9, base: { h: -.9, ...con }, roof: flat, faces: { 0: { hide: true }, 1: { hide: true }, 2: { hide: true } } },
    { id: 'seA', poly: [[-24.58, -16.37], [-24.71, -28.64], [-12, -28.64], [-12, -16.3]], z0: -1, top: 10.4, base: { h: 2.2, ...con }, roof: flat, faces: { 0: { items: arches([2.85, 6.2, 9.65]) }, 1: { items: arches([2.85, 6.2, 9.55]) } } },
    { id: 'seB', poly: [[-12.03, -27.65], [21.75, -27.65], [21.82, -16.6], [-12.03, -16.6]], z0: -3, top: 9.9, base: { h: 0, ...con }, roof: flat, faces: { 3: { hide: true } } },
    { id: 'seLow', poly: [[-12.58, -28.6], [-12.69, -52.12], [8.14, -52.33], [7.76, -40.48], [21.67, -40.55], [21.75, -27.6], [-12, -27.6], [-12, -28.6]], z0: -3, top: 5.9, base: { h: 0, ...con }, roof: flat, faces: { 5: { hide: true }, 6: { hide: true }, 7: { hide: true }, 4: { items: [{ win: { w: 1.8, h: 1, type: 'louver', frame: 'louver', sill: false }, u: 5.7, z: 3.3 }] } } }
  ],
  extra(k) {
    const off = (f, d) => ({ ...f, p: (u, z, e = 0) => f.p(u, z, e + d) }), sl = (f, a, b, z0, z1, o, m, d0 = 0) => f.slab((a + b) / 2, z0, b - a, z1 - z0, d0, o, m);
    const F = k.on('main', 5), A = k.on('main', 3), B = k.on('main', 7), R = k.on('main', 1), IR = { mat: 'metal', color: 'iron', fine: true };
    // front windows, set in the blind arches and brick panels
    for (const u of [3.5, 7.4, 11.5]) { k.opening(off(F, -.16), 'U', u, 6.7, true); sl(F, u - .17, u + .17, 9.75, 10.35, .13, ST); for (const s of [-1, 1]) sl(F, u + s * 1.12 - .2, u + s * 1.12 + .2, 8.75, 8.92, .13, BR); }
    for (const [f, us, g, c] of [[A, [5.95, 9], 2.9, 7.48], [B, [2.05, 5.2], 8.8, 3.6]]) { for (const u of us) { k.opening(off(f, -.16), 'U', u, 6.8, true); k.opening(off(f, -.16), 'L', u, 3.4, true); } for (let i = 0; i < 2; i++) sl(f, c - 2.3, c + 2.3, 9.5 - i * .16, 9.66 - i * .16, -.03 - i * .05, BR, -.16);
      k.opening(f, { w: 1, h: 5.8, type: 'curtain', panes: [4, 24], spandrel: Array.from({ length: 24 }, (_, i) => i), spandrelColor: 'block', frame: '#a59f88', fin: .02 }, g, 3.1, true); sl(f, g - .65, g + .65, 2.95, 3.1, .1, ST); sl(f, 0, f === A ? f.len : f.len, 1, 2.4, .06, con); }
    sl(F, 0, F.len, 1, 2.4, .06, con); for (const i of [4, 6]) { const s = k.on('main', i); sl(s, 0, s.len, 1, 2.4, .06, con); }
    for (const s of [0, 1]) for (let i = 0; i < 16; i++) { const z = 2.5 + i * .67, w = i % 2 ? .4 : .55; if (z < 10.4 || (z > 11.2 && z < 13)) { sl(F, s ? F.len - w : 0, s ? F.len : w, z, z + .5, .07, { mat: 'brick', color: 'ring' }); sl(k.on('main', s ? 6 : 4), s ? 0 : .3, s ? .4 : .71, z, z + .5, .07, { mat: 'brick', color: 'ring' }); } }
    sl(F, 2.1, 12.2, 11.95, 12.95, .1, ST); sl(F, 2.3, 12, 12.1, 12.8, .12, { mat: 'ashlar', color: '#cdbd9d' }); F.text('THE LADY BEAVERBROOK GYMNASIUM', 7.15, 12.27, .4, { color: '#85765c', w: 9.2, out: .125, font: '600 100px Georgia,"Times New Roman",serif' });
    sl(F, 8.05, 9.15, 3.35, 4.5, .08, { mat: 'paint', color: 'frame' }); sl(F, 8.15, 9.05, 3.45, 4.4, .09, { mat: 'paint', color: '#c9c8bf' }); sl(F, 5.4, 5.85, 3.6, 4.1, .05, { mat: 'metal', color: '#5b4630' });
    // porch
    sl(F, .35, 14, 5.05, 5.4, 2.3, { mat: 'paint', color: 'fascia' }); sl(F, .3, 14.05, 5.4, 5.5, 2.36, { mat: 'gravel', color: '#7d8580' }); for (const [a, b, c, d] of [[.27, 14.08, 2.33, 2.38], [.27, .32, 0, 2.38], [14.03, 14.08, 0, 2.38]]) sl(F, a, b, 5.38, 5.52, d, { mat: 'metal', color: 'lip' }, c);
    for (const u of [1.23, 5.13, 9.13, 13.13]) k.box(...F.p(u, 2.35, 1.9), .5, .5, 2.72, BR); F.text('2', 9.13, 4.55, .4, { color: '#f0eee8', out: 2.16 });
    sl(F, .3, 14, 1, 2.38, 2.4, con); sl(F, .3, 14, 1, 2.1, 2.8, con); for (const u of [6.6, 7.2]) k.box(...F.p(u, 2.38, 1.5), .5, .5, 1, { mat: 'metal', color: '#2a2c2d' });
    // timber ramp beside the porch
    const T = { mat: 'wood', color: 'wood' }, V = (u, z, d) => F.p(u, z, d); for (const [a, za, b, zb, d] of [[14, 2.34, 19.5, 2.0, 1.7]]) { k.beam(V(a, za, d), V(b, zb, d), 1.4, .1, T); for (const e of [d - .7, d + .7]) { for (const h of [.35, .65, .95]) k.beam(V(a, za + h, e), V(b, zb + h, e), .05, .12, T); for (let i = 0; i <= 4; i++) { const u = a + (b - a) * i / 4, z = za + (zb - za) * i / 4; k.beam(V(u, 1.3, e), V(u, z + 1, e), .1, .1, T); } } }
    // wings: stone impost bands and keys between and over the blind arches
    for (const [id, i, us] of [['nwA', 0, [3.2, 6.55, 10]], ['nwA', 3, [5.4, 8.75, 12]], ['seA', 0, [2.85, 6.2, 9.65]], ['seA', 1, [2.85, 6.2, 9.55]]]) { const f = k.on(id, i); for (let j = 0; j < 3; j++) { sl(f, us[j] - .18, us[j] + .18, 8.6, 9.15, .07, ST); if (j) sl(f, us[j - 1] + 1.1, us[j] - 1.1, 7.3, 7.6, .04, ST); } }
    // rear (north-east)
    const GB = { type: 'curtain', panes: [5, 32], spandrel: Array.from({ length: 32 }, (_, i) => i), spandrelColor: '#8f9484', frame: '#777b6e', fin: .02, w: 1.4, h: 9 };
    for (const u of [1.4, 33.65]) { k.opening(R, GB, u, 3, true); const W = { mat: 'paint', color: 'frame' }; sl(R, u - 1.3, u + 1.3, 1.82, 2.02, .3, W); for (let i = 0; i < 8; i++) { const a = -1.3 + i * .325, q = x => .62 * Math.sqrt(Math.max(0, 1 - (x / 1.32) ** 2)); k.hexa([R.p(u + a, 2, .24), R.p(u + a + .325, 2, .24), R.p(u + a + .325, 2, 0), R.p(u + a, 2, 0), R.p(u + a, 2.02 + q(a), .24), R.p(u + a + .325, 2.02 + q(a + .325), .24), R.p(u + a + .325, 2.02 + q(a + .325), 0), R.p(u + a, 2.02 + q(a), 0)], k.opt(W)); }
      R.steps({ u, w: 2, z: -1, landing: 1, cheeks: true, rails: true, ...con }); }
    for (const [i, z] of [[2, 5.4], [4, 5.3], [7, 2], [9, 2.05], [3, 2]]) R.slab(bays[i], z + .3, .65, .42, 0, .4, { mat: 'metal', color: '#c7c8c2', fine: true });
    sl(R, 8, 18.6, -1.35, -1.2, 2.5, T); for (const h of [.35, .65, .95]) k.beam(R.p(8, -1.2 + h, 2.45), R.p(18.6, -1.2 + h, 2.45), .05, .12, { ...T, fine: true }); for (let u = 8; u < 18.7; u += 1.75) k.beam(R.p(u, -2.5, 2.45), R.p(u, -.15, 2.45), .1, .1, T); R.slab(13.5, -.9, 1.1, .8, 0, .45, { mat: 'metal', color: '#9da0a0' }); R.slab(15.6, -.2, .7, .6, 0, .4, { mat: 'metal', color: '#b9bbb8' });
    const N = k.on('nwB', 1), M = k.on('nwLow', 3); for (const f of [N, M]) sl(f, 0, f.len, 5.45, 5.85, .06, { mat: 'metal', color: '#59605f' }); N.slab(6, 3.3, .6, .5, 0, .05, { mat: 'louver', color: 'louver' });
    const S = k.on('seB', 1), Q = k.on('seLow', 4); S.slab(2.9, 5.85, 7.6, 3.6, 0, .6, { mat: 'louver', color: 'louver' }); for (let i = 0; i < 4; i++) S.slab(-.1 + i * 2 + .1, 5.85, .12, 3.6, .6, .66, { mat: 'metal', color: '#b0b3b0' }); S.slab(1.5, 3.5, 1.6, 1, 0, .04, { mat: 'louver', color: 'louver' }); k.beam(Q.p(0, 2.8, .1), Q.p(6, 2.8, .1), .1, .1, { mat: 'metal', color: '#7a4a3c' });
    // plinths that follow the falling ground
    const lo = k.on('seLow', 0), l1 = k.on('seLow', 1); sl(lo, 0, lo.len, 0, 2.05, .04, con); sl(l1, 0, 7, 0, 1.75, .04, con); sl(l1, 7, 14, 0, 1.2, .04, con); sl(l1, 14, l1.len, 0, .6, .04, con); const wl = k.on('nwLow', 5), nl = k.on('nwLow', 4); sl(wl, 0, wl.len, -.9, 1, .04, con); sl(nl, 22, nl.len, -.9, .7, .04, con); sl(nl, 10, 22, -.9, -.1, .04, con);
    // ladder, lawn sign, roof plant
    const L = k.on('main', 0); for (const u of [.8, 1.25]) k.beam(L.p(u, 10.1, .2), L.p(u, 14.3, .2), .05, .05, IR); for (let z = 10.4; z < 14; z += .35) k.beam(L.p(.8, z, .2), L.p(1.25, z, .2), .03, .03, IR);
    const g = k.ground(-33, 16); for (const y of [14.85, 17.15]) k.box(-33, y, g - .4, .16, .16, 2.7, { mat: 'paint', color: 'frame' }); k.box(-33, 16, g + .55, .1, 2.2, 1.6, { mat: 'paint', color: 'frame' });
    for (const [x, y, z] of [[0, 25, 9.5], [12, 26, 9.5], [5, -23, 9.5], [-18, 25, 10], [3, 40, 5.5], [0, -40, 5.5]]) k.vent(x, y, z, .7); k.hvac(15, -23, 9.5, 2.4, 2, 1.2);
  }
};
