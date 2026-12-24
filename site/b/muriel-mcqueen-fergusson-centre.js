// Muriel McQueen Fergusson Centre, 1998. Design: ref/B/muriel-mcqueen-fergusson-centre/sheet.md
const H = { hide: true }, R = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], clap = { mat: 'siding', color: 'clap' }, br = { mat: 'brick', color: 'wall' }, G = (axis, h, o = {}) => ({ type: 'gable', axis, h, over: .5, thick: .3, ...o });
const up = (...at) => ({ win: 'C', z: 3.7, at }), lo = (...at) => ({ win: 'C', z: .55, at }), bd = { z: 3, h: .28, out: .04, mat: 'paint', color: 'trim' };
const front = { wall: br, rows: [{ win: 'W', z: .3, at: [2.25, 5.65] }, { win: 'W', z: 3.5, at: [2.25, 5.65] }], items: [{ win: { w: 1.1, h: 2, type: 'fixed', shape: 'arch', panes: [2, 2], surround: { w: .13, out: .05 }, sill: { h: .13, out: .06 } }, u: 3.94, z: 6.55 }, { win: 'P', u: 2.8, z: 6.55 }, { win: 'P', u: 5.08, z: 6.55 }] };
export default {
  idx: 158, name: 'Muriel McQueen Fergusson Centre',
  colors: { wall: '#7e4335', clap: '#8d969b', trim: '#dfd6bf', roof: '#38373b', frame: '#e6e2d6', white: '#eceae2', block: '#a3927a' },
  win: { W: { w: 2.4, h: 1.9, type: 'casement', panes: [3, 2], tint: '#2d3a40', depth: .1, surround: { w: .13, out: .05, mat: 'paint' }, sill: { h: .13, out: .06, mat: 'paint' } }, C: { w: 1.6, h: 1.9, type: 'casement', panes: [2, 2], tint: '#2d3a40', depth: .08, surround: { w: .13, out: .05, mat: 'paint' }, sill: { h: .13, out: .06, mat: 'paint' } }, P: { w: .85, h: 1.1, type: 'fixed', panes: [2, 1], tint: '#2d3a40', surround: { w: .13, out: .05, mat: 'paint' }, sill: { h: .13, out: .06, mat: 'paint' } } },
  masses: [
    { id: 'main', poly: R(-8.22, -8, 4.1, -2.85), top: 6.3, wall: clap, bands: [{ ...bd, faces: [3] }], roof: { type: 'none' }, faces: { 1: H, 3: { rows: [up(.95, 3.65), { win: { win: 'C', h: 1.55 }, z: 1.3, at: [.95, 3.65] }] }, 0: { rows: [up(2.1, 10.2)] } } },
    { id: 'east', poly: R(-3, -7.95, 8.7, 6.8), top: 6.15, wall: clap, roof: { type: 'hip', slope: 45, cut: 4.55, over: .5, deck: { mat: 'shingle', color: 'roof' } }, faces: { 3: H, 0: { rows: [up(7.9, 10.2)] }, 1: { rows: [up(2), { win: { win: 'C', h: 1.55 }, z: .95, at: [2] }] }, 2: { rows: [up(7.3), lo(7.3)] } } },
    { id: 'cross', poly: R(-8.62, -2.29, 9, 5.6), top: 6.25, wall: br, bands: [{ z: 3.1, h: .1, out: .02, color: 'wall', mat: 'brick', faces: [] }], roof: G('x', 3.35), faces: { 1: front, 3: front } },
    { id: 'nw', poly: R(-6.1, 3, -.5, 8.9), top: 7.7, wall: clap, bands: [{ ...bd, faces: [1, 2, 3] }], roof: { type: 'none' }, faces: { 0: H, 1: { rows: [up(5), lo(5)] }, 2: { rows: [up(1.1), lo(1.1)] }, 3: { rows: [up(1.4), lo(1.4)], items: [{ win: { w: 1.1, h: 2.3, type: 'door', glass: .8, color: 'white', depth: .08 }, u: 2.8, z: -.05 }] } } },
    { id: 'bay', poly: R(-6.1, 8.8, -2.65, 10.85), top: 5.7, wall: clap, bands: [{ ...bd, faces: [1, 2, 3] }], roof: { type: 'shed', dir: '-y', h: .6, over: .3 }, faces: { 0: H, 2: { rows: [up(1.72).at ? { win: 'C', z: 3.6, at: [1.72] } : {}, lo(1.72)] } } },
    { id: 'ne', poly: R(3.38, 0, 8.45, 8.65), top: 6.3, wall: clap, bands: [{ ...bd, faces: [1, 2, 3] }], roof: { type: 'hip', slope: 42, over: .4 }, faces: { 0: H, 2: { rows: [up(1.4, 3.7), lo(1.4, 3.7)] }, 1: { rows: [up(7), lo(7)] } } },
    { id: 'porch', poly: R(-3.9, -9.9, -.13, -7.9), top: 6.3, wall: clap, roof: { type: 'none' }, faces: { 2: H, 0: { items: [{ win: { w: 1.9, h: 2.3, type: 'door', leaves: 2, glass: .8, transom: .25, color: 'white', depth: .08 }, u: 1.9, z: 3.15 }] }, 3: { items: [{ win: 'C', u: 1, z: 3.95 }] } } },
    { id: 'porchroof', poly: R(-3.95, -11.2, -.08, -7.9), z0: 6.05, top: 6.35, wall: { mat: 'paint', color: 'trim' }, roof: G('y', 1.05, { over: .35, thick: .2 }), faces: { 2: H } },
    { id: 'entry', poly: R(8.6, -3.7, 9.75, -2.25), top: 6, wall: clap, roof: { type: 'shed', dir: '-x', h: .35, over: .2 }, faces: { 3: H, 1: { items: [{ win: { w: 1, h: 2.2, type: 'door', glass: .6, color: 'white', depth: .08 }, u: .72, z: -.12 }] } } }
  ],
  extra(k) {
    const T = { mat: 'paint', color: 'trim' }, W = { mat: 'paint', color: 'white' }; for (const y of [-2.4, -5.6]) k.dormer({ x: -4.7, y, z: 9.88, face: '-x', w: 1.2, h: .06, depth: .9, roof: 'gable', rise: .62, over: .05, color: 'trim', roofColor: 'trim', roofMat: 'paint' });
    // main and north-west roofs as measured: one west slope, clipped south gable, hipped north ends, plateau joined to the main ridge
    const S = k.opt({ mat: 'shingle', color: 'roof' }), F = k.opt(T), west = x => .909 * x + 14.07, east = x => 10.327 - .909 * x;
    const slope = (q, Z, eaves = []) => { k.flat(q, Z, S); if (eaves.length) k.flat(q, (x, y) => Z(x, y) - .3, F, [], true); for (const i of eaves) { const a = q[i], b = q[(i + 1) % q.length], za = Z(...a), zb = Z(...b); k.q4([...a, za - .3], [...b, zb - .3], [...b, zb], [...a, za], F); } };
    slope([[-8.72, -8.5], [-3.38, -8.5], [-2.06, -7.3], [-2.06, .75], [-3.44, 2.01], [-3.44, 5.96], [-7.23, 9.4], [-8.55, 9.4], [-8.55, 1.65], [-7.6, 1.65], [-7.6, -2.35], [-8.72, -2.35]], west, [0, 6, 7, 11]);
    slope([[-.74, -8.5], [4.6, -8.5], [4.6, -7.6], [-.35, -3.2], [-.35, 2.3], [-2.06, .75], [-2.06, -7.3]], east, [0]); slope([[-3.38, -8.5], [-.74, -8.5], [-2.06, -7.3]], (x, y) => 19.5 + y, [0]);
    slope([[-3.44, 2.01], [-.1, 5.35], [-.1, 9.3], [-3.44, 5.96]], x => 7.5 - x, [1]); slope([[-3.44, 5.96], [-.1, 9.3], [-.1, 9.4], [-7.23, 9.4]], (x, y) => 16.9 - y, [2]);
    slope([[-2.06, .75], [-.41, 2.25], [1.55, 2.25], [-.1, 3.9], [-.82, 4.63], [-3.44, 2.01]], (x, y) => 12.95 - y); slope([[-.41, -3.4], [1.55, -3.4], [1.55, 2.25], [-.41, 2.25]], () => 10.7); slope([[-.41, -3.4], [.618, -4.33], [1.55, -3.4]], (x, y) => 14.1 + y);
    k.quad([-8.22, -8, 6.3], [4.1, -8, 6.3], [-1.29, -8, 11.2], [-2.83, -8, 11.2], clap); k.mesh([[-6.1, 8.88, 6.2], [-8.1, 8.88, 6.2], [-8.1, 8.88, 6.4], [-6.1, 8.88, 6.2], [-8.1, 8.88, 6.4], [-6.7, 8.88, 7.68], [-6.1, 8.88, 6.2], [-6.7, 8.88, 7.68], [-6.1, 8.88, 7.7]], T);
    // corner boards
    for (const [x, y] of [[-8.2, -7.98], [8.68, -7.93], [-.52, 8.88], [-6.08, 10.83], [-2.67, 10.83], [3.4, 8.63], [8.43, 8.63], [-3.88, -9.88], [-.15, -9.88]]) k.box(x, y, Math.min(k.ground(x, y), 3) - .4, .16, .16, (y < -9 ? 6.2 : y > 10 ? 5.7 : y > 8.6 && x < 0 ? 7.6 : 5.95) - Math.min(k.ground(x, y), 3) + .4, T);
    // recessed two-level porch by the entrance
    k.box(-7.1, 7.3, 6.15, 2.05, 3.3, .1, W); k.box(-7.1, 7.3, 2.75, 2.05, 3.3, .3, T); k.box(-7.1, 7.3, -.5, 2.1, 3.3, .5, { mat: 'concrete' }); for (const y of [5.85, 8.8]) k.box(-8, y, -.4, .2, .2, 6.6, W); const I = { mat: 'metal', color: '#e4e1d8', fine: true };
    const rail = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (const h of [.12, 1]) k.beam([...a, 3.05 + h], [...b, 3.05 + h], .06, .06, I); for (let i = 1; i < l / .15; i++) { const t = i * .15 / l; k.box(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 3.17, .03, .03, .88, I); } }; rail([-8, 5.85], [-8, 8.8]); rail([-8, 8.8], [-6.15, 8.8]);
    // south porch: columns and slab
    k.box(-2, -10.6, 2.4, 3.9, 1.5, .72, { mat: 'concrete' }); k.box(-2, -9.6, 6, 3.8, 3.2, .06, W); for (const x of [-3.7, -.35]) k.cyl(x, -10.95, 3.1, .13, 3, W);
    k.box(-8.65, 1.72, 2.2, .05, .5, .6, { mat: 'paint', color: '#e6e4dc' });
    // block retaining walls
    for (const [a, b, h] of [[[-8.6, -8.4], [-13, -9.4], 1.3], [[-13, -9.4], [-18, -11.4], 1.1], [[-11, -10.6], [-18, -13.6], 1]]) { const n = 5; for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, l = Math.hypot(b[0] - a[0], b[1] - a[1]) / n, z = k.ground(x, y); k.box(x, y, z - .5, l, .4, h * .55 + .5, { mat: 'block', color: 'block', rot: Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.296 }); } }
  }
};
