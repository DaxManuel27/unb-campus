// Lady Beaverbrook Rink, 1955. Design: ref/F/lady-beaverbrook-rink/sheet.md
const blue = { h: 4, mat: 'sidingv', color: 'blue' }, white = { mat: 'panel', color: 'band' }, br = { mat: 'brick', color: 'wall' }, flat = { type: 'flat', parapet: .15, cap: '#cfd3d4', mat: 'gravel' };
const D = { w: 1, h: 2.55, type: 'door', glass: .75, transom: .45, color: 'white', surround: { w: .09, out: .04, mat: 'paint', color: 'white' } }, SD = { w: 1, h: 2.1, type: 'door', color: '#5a5f60', flush: true };
export default {
  idx: 8, name: 'Lady Beaverbrook Rink',
  colors: { wall: '#824a3c', blue: '#3a6c8a', band: '#d5dadb', roof: '#b9bdbf', trim: '#d5dadb', fascia: '#e3e7ea', dark: '#4d5a5c', teal: '#2f86a0', white: '#e8ebec', post: '#7c3030', plat: '#c4c4be', letters: '#2e2624', frame: '#e8ebec', rail: '#d3d6d6' },
  masses: [
    { id: 'hall', poly: [[-16.2, -41.6], [23.1, -41.6], [23.2, 26], [-16.2, 26]], z0: -1.5, top: 5.6, wall: white, base: blue, roof: { type: 'gable', axis: 'y', h: 2.15, ridge: 3, over: .5, mat: 'seam', color: 'roof', fascia: '#cfd4d6' } },
    { id: 'pillar', poly: [[21.9, 21.1], [23.95, 21.1], [23.95, 25.3], [21.9, 25.3]], z0: -1.5, top: 9.1, wall: br, roof: { type: 'flat', parapet: .1, cap: '#4a4340' } },
    { id: 'ent', poly: [[12.6, 24.5], [27.5, 24.5], [27.5, 35.15], [12.6, 35]], z0: -1.5, top: 4.2, wall: { mat: 'sidingv', color: 'dark' }, roof: flat, faces: { 0: { hide: true }, 1: { hide: true }, 2: { wall: br }, 3: { wall: br } } },
    { id: 'north', poly: [[-15.95, 25], [12.65, 25], [12.65, 32.2], [-15.95, 32.1]], z0: -2, top: 5.05, wall: br, roof: flat, faces: { 0: { hide: true }, 2: { items: [{ win: SD, u: 6, z: -.4 }, { win: SD, u: 20, z: -.45 }] } } },
    { id: 'west', poly: [[-32.35, 6.8], [-16.15, 6.8], [-16.15, 34.15], [-32.25, 34.15]], z0: -2.5, top: 2, wall: br, roof: flat, faces: { 1: { hide: true }, 3: { items: [{ win: SD, u: 6, z: -1 }, { win: { ...SD, w: 2.4, h: 2.4 }, u: 17, z: -1 }] } } },
    { id: 'nw', poly: [[-26.4, 33], [-11.7, 32], [-11.75, 37.6], [-26.4, 37.75]], z0: -2.2, top: 2.45, wall: br, roof: flat, faces: { 2: { items: [{ win: SD, u: 4, z: -.6 }] } } },
    { id: 'lean', poly: [[-19, -2], [-16.1, -2], [-16.1, 3], [-19, 3]], z0: -1.5, top: 4.9, wall: { mat: 'sidingv', color: 'blue' }, roof: flat, faces: { 1: { hide: true } } }
  ],
  extra(k) {
    const E = k.on('hall', 1), W = k.on('hall', 3), S = k.on('hall', 0), C = { mat: 'concrete', color: 'plat' };
    for (const f of [E, W, S]) f.slab(f.len / 2, -1, f.len, 1.3, 0, .06, C); for (const u of [49, 33.5, 18, 2.5]) E.slab(u, .3, 3.7, 3.72, 0, .07, br); for (const u of [30, 45.5, 61]) W.slab(u, .3, 3.7, 3.72, 0, .07, br); S.slab(19.5, .3, 3.7, 3.72, 0, .07, br);
    for (const f of [E, W, S]) f.slab(f.len / 2, 4, f.len, .07, 0, .07, { mat: 'metal', color: '#59707c' });
    for (const f of [E, W]) for (let u = .35; u < f.len; u += .5) { const b = f === E ? [49, 33.5, 18, 2.5] : [30, 45.5, 61]; if (!b.some(c => Math.abs(c - u) < 1.95)) f.slab(u, .3, .07, 3.7, 0, .05, { mat: 'metal', color: '#2c5670', fine: true }); }
    const P = k.on('pillar', 1), L = { color: 'letters', font: '700 100px Arial,Helvetica,sans-serif', align: 'left', out: .1 }; P.text('LADY', .85, 8.05, .42, L); P.text('BEAVERBROOK', .85, 7.35, .42, { ...L, w: 2.95 }); P.text('RINK', .85, 6.65, .42, L);
    P.slab(1.45, 3, 1.75, 1, 0, .06, { mat: 'paint', color: '#1f5fae' }); P.slab(1.45, 3.78, 1.75, .22, 0, .065, { mat: 'paint', color: 'white' }); P.slab(1.3, .7, .5, .7, 0, .35, { mat: 'metal', color: '#5a5a55' }); k.beam(P.p(.2, .35, .2), P.p(2.8, .35, .2), .06, .06, { mat: 'paint', color: '#c9a63a', fine: true }); k.cyl(22.2, 24.6, 9, .13, 1.7, { mat: 'metal', color: '#aab0b2', seg: 12 });
    // recessed entrance wall under the canopy: the scan shows the canopy edge at the footprint line, the wall stands back 2 m
    k.mass({ id: 'front', poly: [[20, 25.35], [25.5, 25.35], [25.5, 34.8], [20, 34.8]], z0: -1, top: 3.6, wall: { mat: 'sidingv', color: 'dark' }, roof: { type: 'none' }, faces: { 1: { items: [2.1, 4.5, 6.8].map(u => ({ win: D, u, z: .85 })) }, 2: { wall: br }, 3: { hide: true } } });
    k.box(20, 29.83, 3.55, 15.1, 10.75, .7, { mat: 'metal', color: 'fascia' }); k.box(26.4, 25.1, .8, 1.7, .5, 2.8, { mat: 'panel', color: 'teal' });
    const F = k.on('front', 1); for (const u of [.6, 3.3, 5.7, 8.3]) k.beam(F.p(u, .8, 1.75), F.p(u, 3.6, 1.75), .1, .1, { mat: 'metal', color: 'post' }); for (const u of [3.3, 5.65]) F.lamp(u, 3.35);
    F.slab(4.7, -1, 9.5, 1.85, 0, 3, C); F.steps({ u: 5.6, w: 7, z: .85, out: 3, ...C }); for (const u of [2.2, 4.5, 6.8, 9]) { k.beam(F.p(u, 1.75, 3), F.p(u, 1, 4.4), .05, .05, { mat: 'metal', color: 'rail', fine: true }); for (const [d, z] of [[3, .8], [4.4, 0]]) k.beam(F.p(u, z, d), F.p(u, z + 1, d), .05, .05, { mat: 'metal', color: 'rail', fine: true }); }
    // ramp running left in front of the pillar and back
    const X = u => u - 25.35 + 25.35, ramp = (ua, za, ub, zb, d0, d1) => { const v = (u, z, d) => F.p(X(u), z, d), l = Math.min(ua, ub) === ua ? [ua, za, ub, zb] : [ub, zb, ua, za]; k.hexa([v(l[0], -1, d1), v(l[2], -1, d1), v(l[2], -1, d0), v(l[0], -1, d0), v(l[0], l[1], d1), v(l[2], l[3], d1), v(l[2], l[3], d0), v(l[0], l[1], d0)], k.opt(C)); for (const d of [d0 + .05, d1 - .05]) { for (const h of [.35, .65, .95]) k.beam(v(l[0], l[1] + h, d), v(l[2], l[3] + h, d), .04, .04, { mat: 'metal', color: 'rail', fine: true }); for (let i = 0; i <= 5; i++) { const t = i / 5, u = l[0] + (l[2] - l[0]) * t, z = l[1] + (l[3] - l[1]) * t; k.beam(v(u, z, d), v(u, z + .95, d), .04, .04, { mat: 'metal', color: 'rail', fine: true }); } } };
    ramp(0, .85, -1.4, .85, .4, 4.3); ramp(-1.3, .84, 5.2, .3, 3, 4.3); 
    for (const [x, y, z, a, b, h] of [[-3, 28, 5, 4, 2.6, 2.1], [3, 28, 5, 2.4, 2.4, 1.5], [-21, 11, 1.9, 3, 3, 2.6], [-24, 21, 1.9, 1.5, 3, 2.2], [-21, 31, 1.9, 3, 2, 2.2], [19, 30, 4.25, 1.6, 1.4, .7]]) k.hvac(x, y, z, a, b, h);
    k.box(-28, -5, -.8, 2, 2, 2.6, br);
  }
};
