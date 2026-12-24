// Glazed link between the Currie Center and Kinesiology. Design: ref/F/unnamed-637/sheet.md
const cw = (k, f, u0, u1, zs, sp, step, d = 0) => { const n = Math.max(1, Math.round((u1 - u0) / step)), g = { ...f, p: (u, z, e = 0) => f.p(u, z, e + d) }; for (let i = 0; i + 1 < zs.length; i++) k.opening(g, { w: u1 - u0, h: zs[i + 1] - zs[i], type: 'curtain', lit: .1, panes: [n, 1], spandrel: sp.includes(i) ? [0] : [], tint: 'glass', spandrelColor: 'span', frame: 'mull', bar: .02, fin: .1 }, (u0 + u1) / 2, zs[i], true); };
const zs = [-.3, 1.1, 2.5, 3.9, 5.3, 6.7, 8.35], DG = { w: 1.9, h: 2.3, type: 'door', leaves: 2, glass: 1, color: 'mull', frame: 'mull' };
export default {
  idx: 637, name: 'Currie Kinesiology link', colors: { wall: '#a0563f', glass: '#33937a', span: '#2b3440', mull: '#a7a59a', cap: '#9ba29a', canopy: '#7d776c' },
  masses: [{ id: 'm', poly: [[-3.8, -8.7], [3.6, -8.7], [3.6, 4.2], [.8, 4.2], [.8, 12], [-3.8, 12.4]], z0: -6, top: 8.35, roof: { type: 'flat', parapet: .15, cap: 'cap', mat: 'membrane' } }],
  extra(k) {
    const f = k.on('m', 1), b = k.on('m', 3), C = { mat: 'metal', color: 'canopy' }; cw(k, f, 2.6, f.len, zs, [5], 1.1); cw(k, f, 2.6, f.len, [-4.95, -3.9, -2.5, -1.25], [], 1.15); k.opening({ ...f, p: (u, z, d = 0) => f.p(u, z, d + .08) }, DG, 11.6, -4.95, true); const r = k.on('m', 2); cw(k, r, 0, r.len, [-4.95, -2.5, ...zs], [7], 1);
    cw(k, b, 0, b.len, [-4.95, -3.9, -2.5, -1.1, ...zs], [9], 1.15); f.slab(6.4, -1.25, 13, .95, 0, 1.4, C); f.slab(6.4, -1.3, 12.6, .06, 0, 1.3, { mat: 'panel', color: '#b9b5aa' }); for (const u of [4.4, 6.7]) f.slab(u, 1.1, 1.1, .06, 0, .12, { mat: 'metal', color: 'mull' });
    const s = k.on('m', 5), e = s.len; cw(k, s, 1, e - 1, [7.1, 8.35], [], 1.5);
  }
};
