// Elizabeth Parr-Johnston Residence, 2006. Design: ref/G/elizabeth-parr-johnston-residence/sheet.md
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], seq = (a, d, n) => Array.from({ length: n }, (_, i) => a + d * i);
const Z = [2.7, 5.8, 9, 12], row = (win, at, dz = 0) => Z.map(z => ({ win, z: z + dz, at })), pair = us => us.flatMap(u => [u - .62, u + .62]);
const end = c => ({ rows: [...row('C', [c]), ...row('N', [c - 2.5, c + 2.5], .45), { win: 'CB', z: .15, at: [c] }, { win: 'NB', z: .15, at: [c - 2.5, c + 2.5] }] });
const F5 = seq(3.2, 6.45, 10), F1 = seq(4.6, 6.4, 8), S2 = [2.8, 10.7, 15.7, 24.4], P2 = [6.8, 19.85];
export default {
  idx: 28, name: 'Elizabeth Parr-Johnston Residence',
  colors: { wall: '#8f5140', trim: '#c4b68d', block: '#b3a269', frame: '#eeefec', roof: '#33312f', fascia: '#44493f', timber: '#e6e3d6' },
  win: {
    A: { w: 1, h: 1.45, panes: [3, 1], surround: { w: .09, out: .02 }, sill: { h: .12, out: .05 } }, C: { w: 1.25, h: 1.45, panes: [3, 1], surround: { w: .1, out: .02 }, sill: { h: .12, out: .05 } }, N: { w: .6, h: .85, type: 'fixed', panes: [2, 2], surround: { w: .09, out: .02 }, sill: { h: .12, out: .05 } },
    CB: { w: 1.25, h: .85, type: 'casement', panes: [2, 1], surround: { w: .1, out: .02 }, sill: false }, NB: { w: .55, h: .85, type: 'fixed', surround: { w: .09, out: .02 }, sill: false }, B: { w: 1, h: 1.2, panes: [3, 1], surround: { w: .09, out: .02 }, sill: false }, D: { w: 1, h: 2.1, type: 'door', glass: .8, color: '#dfe1de' }, D2: { w: 1.8, h: 2.2, type: 'door', leaves: 2, glass: .85, color: '#dfe1de' }
  },
  masses: [
    { id: 'long', poly: rect(-1.9, -27.07, 14.75, 41.5), top: 14.12, roof: { type: 'none' }, faces: {
      0: { rows: [...row('A', [3, ...pair([7.6]), 12.4]), ...row('N', [14.9], .45), { win: 'B', z: .2, at: [9.8, 13.4] }] },
      1: { rows: [...row('A', pair(F5)), ...row('N', F5.map(u => u + 2.9), .45), { win: 'B', z: .2, at: pair(F5) }] }, 2: end(8.33),
      3: { rows: [...row('A', pair(F1.slice(0, 7))), ...row('A', pair(F1.slice(7))).slice(1), ...row('N', F1.map(u => u - 3), .45)], items: [{ win: 'D', u: 2.9, z: .55 }, { win: 'D', u: 50.9, z: 1.98 }] } } },
    { id: 'west', poly: rect(-28.75, -27.07, -1.9, -10.45), top: 14.12, roof: { type: 'none' }, faces: { 1: { hide: true }, 0: { rows: [...row('A', [3, ...pair([8.3, 21.3]), 13, 17.4, 25.6])] }, 2: { rows: [...row('A', [...S2, ...pair(P2)])] }, 3: { rows: [...row('C', [8.27]), ...row('N', [5.77, 10.77], .45)] } } },
    { id: 'gn', poly: rect(3.3, 36, 9.55, 41.52), z0: 13.6, top: 14.12, roof: { type: 'gable', axis: 'y', h: .95, over: .5, mat: 'shingle', color: 'roof', fascia: 'fascia' }, faces: { 0: { hide: true } } },
    { id: 'gw', poly: rect(-28.77, -21.8, -23.5, -15.65), z0: 13.6, top: 14.12, roof: { type: 'gable', axis: 'x', h: .95, over: .5, mat: 'shingle', color: 'roof', fascia: 'fascia' }, faces: { 1: { hide: true } } }
  ],
  extra(k) {
    const B = { mat: 'block', color: 'block' }, F = { mat: 'paint', color: 'fascia' }, W = { mat: 'paint', color: 'timber' }, S = { mat: 'ashlar', color: 'trim' };
    // split-block base, cut round the openings below 2.1
    const course = (f, holes, a0 = -.04, b1 = f.len + .04, top = 2.1) => { const U = [a0, b1, ...holes.flatMap(h => [h[0] - h[1] / 2, h[0] + h[1] / 2])].sort((a, b) => a - b); for (let i = 0; i + 1 < U.length; i++) { const a = U[i], b = U[i + 1], m = (a + b) / 2; if (b - a < .01) continue; const h = holes.find(h => Math.abs(h[0] - m) < h[1] / 2); if (!h) f.slab(m, -1.4, b - a, top + 1.4, 0, .05, B); else { if (h[2] > -1) f.slab(m, -1.4, b - a, h[2] + 1.4, 0, .05, B); if (h[3] < top) f.slab(m, h[3], b - a, top - h[3], 0, .05, B); } } };
    const L = i => k.on('long', i), V = i => k.on('west', i), low = u => [u, 1.18, .1, 1.5];
    course(L(2), [], -.04, 5.35); course(L(2), [], 11.3); course(L(1), pair(F5).map(low)); course(L(0), [9.8, 13.4].map(low), 0); course(L(3), [[2.9, 1, -9, 2.65], [50.9, 1, -9, 4.1]], -.04, 51.9); course(V(0), []); course(V(2), []); course(V(3), [], -.04, 5.3); course(V(3), [], 11.2);
    // corner blocks at the floor lines
    for (const z of [5.05, 8.2, 11.3]) { for (const u of [.22, 16.43]) L(2).slab(u, z, .5, .36, 0, .05, S); L(3).slab(.22, z, .5, .36, 0, .05, S); L(1).slab(L(1).len - .22, z, .5, .36, 0, .05, S); for (const u of [.22, 16.33]) V(3).slab(u, z, .5, .36, 0, .05, S); V(2).slab(V(2).len - .22, z, .5, .36, 0, .05, S); }
    // deep soffit box under the eaves
    const O = k.opt({ mat: 'shingle', color: 'roof' }), sl = .325, o1 = .47;
    // hip roofs with the eave cut open where the end gables break through; d = distance from the wall line, (lo, hi) = notch
    const eave = (f, a, b) => f.slab((a + b) / 2, 13.66, b - a, .33, -.05, o1 - .02, F), hip = (P, d) => k.flat(P, (x, y) => 14.12 + .02 + sl * d(x, y), O);
    { const [x0, y0, x1, y1, m] = [-1.9 - o1, -27.07 - o1, 14.75 + o1, 41.5 + o1, 8.325 + o1], c = (x0 + x1) / 2; hip([[x0, y0], [x1, y0], [c, y0 + m]], (x, y) => y + 27.07); hip([[x1, y0], [x1, y1], [c, y1 - m], [c, y0 + m]], x => 14.75 - x); hip([[x0, y1], [x0, y0], [c, y0 + m], [c, y1 - m]], x => x + 1.9);
      hip([[x1, y1], [9.9, y1], [9.9, 41.45], [2.95, 41.45], [2.95, y1], [x0, y1], [c, y1 - m]], (x, y) => 41.5 - y); const e = o1 - .02; eave(L(0), -e, L(0).len + e); eave(L(1), 0, L(1).len); eave(L(3), 0, L(3).len); eave(L(2), -e, 4.85); eave(L(2), 11.8, L(2).len + e); }
    { const x0 = -28.75 - o1, y0 = -27 - o1, y1 = -10.45 + o1, m = (y1 - y0) / 2, c = (y0 + y1) / 2; hip([[x0, y0], [6.4, y0], [6.4, c], [x0 + m, c]], (x, y) => y + 27); hip([[6.4, y1], [x0, y1], [x0 + m, c], [6.4, c]], (x, y) => -10.45 - y); hip([[x0, y1], [x0, -15.3], [-28.7, -15.3], [-28.7, -22.15], [x0, -22.15], [x0, y0], [x0 + m, c]], x => x + 28.75);
      const e = o1 - .02; eave(V(0), 0, V(0).len); eave(V(2), 0, V(2).len); eave(V(3), -e, 4.85); eave(V(3), 11.7, V(3).len + e); }
    const N = L(2), o = { color: '#ece9df', font: '600 100px Georgia,serif' }; N.text('ELIZABETH PARR - JOHNSTON RESIDENCE', 7.8, 7.95, .3, { ...o, w: 8 }); N.text('34', 15.4, 5.6, .35, o); N.lamp(8.33, 2.55);
    // white timber porches
    const porch = (f, u, w, out, g, zt) => { for (const s of [-1, 1]) { const x = u + s * w / 2; for (const d of [.25, out]) k.beam(f.p(x, g - .4, d), f.p(x, zt - .7, d), .16, .16, W); k.beam(f.p(x, zt - .62, 0), f.p(x, zt - .62, out + .35), .14, .2, W); k.beam(f.p(x, zt - 1.4, out), f.p(x - s * .6, zt - .7, out), .1, .1, W); k.beam(f.p(x, zt - 1.4, out), f.p(x, zt - .7, out - .6), .1, .1, W); k.quad(...(s < 0 ? [f.p(u, zt, 0), f.p(x - .25, zt - .5, 0), f.p(x - .25, zt - .5, out + .4), f.p(u, zt, out + .4)] : [f.p(u, zt, out + .4), f.p(x + .25, zt - .5, out + .4), f.p(x + .25, zt - .5, 0), f.p(u, zt, 0)]), { mat: 'paint', color: '#d9dcd9' }); k.beam(f.p(x + s * .25, zt - .56, out + .3), f.p(u, zt - .06, out + .3), .1, .16, W); }
      k.beam(f.p(u - w / 2, zt - .62, out), f.p(u + w / 2, zt - .62, out), .14, .2, W); k.beam(f.p(u, zt - .6, out), f.p(u, zt - .1, out), .1, .1, W); f.slab(u, g - .6, w + .3, .64, 0, out + .3, { mat: 'concrete' }); };
    porch(L(3), 2.9, 2.2, 1.5, .5, 3.6); porch(L(3), 50.6, 2, 1.5, 1.93, 4.75); porch(V(3), 8.27, 3, 1.5, 1.75, 4.9);
    k.on('west', 3).window({ w: 1.8, h: 2.2, type: 'door', leaves: 2, glass: .85, color: '#dfe1de' }, 8.27, 1.8);
  }
};
