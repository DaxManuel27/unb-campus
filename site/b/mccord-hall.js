// McCord Hall: ice house of 1851, adapted 1959. Design: ref/A/mccord-hall/sheet.md
const P = { mat: 'paint', color: 'trim' }, tr = { w: .14, out: .03, ...P }, sill = { ...P, out: .07 };
const door = { w: .8, h: 1.9, type: 'door', color: '#1f4a36', flush: true, depth: .28, surround: tr };
export default {
  idx: 1337, name: 'McCord Hall',
  colors: { wall: '#eceeeb', trim: '#f3f3f0', roof: '#55514c', frame: '#f0f0ec' },
  win: { D: door, W: { w: 1.05, h: 1.4, type: 'fixed', panes: [4, 4], depth: .1, surround: tr, sill }, F: { w: .66, h: .4, type: 'fixed', panes: [3, 1], surround: { ...tr, w: .1 }, sill }, G: { w: .32, h: .85, shape: 'poly', pts: [[0, 0], [.32, 0], [.32, .62], [.16, .85], [0, .62]], type: 'fixed', panes: [1, 2], surround: false, sill } },
  masses: [{
    id: 'm', poly: 'footprint', top: 2.42, wall: { mat: 'siding', color: 'wall' },
    roof: { type: 'gable', axis: 'y', h: 2.4, ridge: .65, top2: .85, over: .33, thick: .14 },
    faces: { 0: { items: [{ win: 'D', u: 1.5, z: .12 }, { win: 'W', u: 3.72, z: .72 }, { win: 'D', u: 6.1, z: .08 }] }, 1: { items: [{ win: 'F', u: 3.3, z: 2.25 }, { win: 'G', u: 3.25, z: 3.45 }] } }
  }],
  extra(k) {
    const W = k.on('m', 0), S = k.on('m', 1), E = k.on('m', 2), N = k.on('m', 3), O = { mat: 'shingle', color: 'roof' };
    // fieldstone under the south gable, corner boards, sills
    S.slab(2.73, -1, 5.18, 2.62, 0, .07, { mat: 'rubble', color: '#c3b69c' }); S.slab(2.67, 1.62, 5.34, .06, 0, .1, P); S.box(.075, -1, .15, 3.42, .09, P); W.box(8.02, -1, .12, 3.4, .03, P); W.box(.06, -1, .12, 3.4, .03, P);
    E.box(.06, -1, .12, 4.2, .03, P); E.box(8.04, -1, .12, 4.2, .03, P); N.box(.06, -1, .12, 4.2, .03, P); N.box(5.33, -1, .12, 3.4, .03, P);
    for (const s of [-1, 1]) { S.box(3.25 + s * .2, 3.45, .08, .62, .03, P); k.beam(S.p(3.25 + s * .22, 4.07, .015), S.p(3.25, 4.38, .015), .03, .09, P); } W.box(4.04, 2.3, 8, .16, .05, P);
    // barge boards
    for (const [f, a] of [[S, 1], [N, -1]]) for (const [x, z] of [[-3.02, 2.12], [3.02, 3.02]]) { const y = a * -4.4, r = [.65, y, 4.86]; k.beam([x, y, z + .02], r, .04, .24, P); }
    // raised box behind the ridge
    k.box(1.75, .35, 3.6, 1.55, 1.5, 1.12, { mat: 'siding', color: 'wall' }); k.box(1.7, .35, 4.72, 1.75, 1.7, .1, O);
    // louvred cupola and spire
    const x = .65, y = .3; k.box(x, y, 4.2, .74, .74, .75, P); k.box(x, y, 4.95, .84, .84, .07, P); k.box(x, y, 5.02, .7, .7, .72, P); k.box(x, y, 5.74, .86, .86, .09, P);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let i = 0; i < 4; i++) { const z = 5.14 + i * .14, w = .48; k.box(x + dx * .352, y + dy * .352, z, dx ? .01 : w, dy ? .01 : w, .07, { mat: 'dark' }); k.box(x + dx * .365, y + dy * .365, z + .07, dx ? .05 : w, dy ? .05 : w, .03, { ...P, fine: true }); }
    k.lathe(x, y, 5.83, [[.72, 0], [.5, .17], [.34, .42], [.2, .75], [.05, 1.15]], { ...O, seg: 4, phase: Math.PI / 4 }); k.cone(x, y, 6.95, .045, .32, P);
    // notice board and name board
    W.box(4.85, 1.2, .55, .62, .06, { mat: 'paint', color: '#27332c' }); W.box(4.85, 1.26, .43, .5, .065, { mat: 'paint', color: '#aebcc0' }); W.box(7.25, 1.55, .85, .2, .03, { mat: 'paint', color: '#e6e6e0' }); W.text('McCORD HALL', 7.25, 1.6, .1, { color: '#333', out: .03, w: .72 });
    for (const u of [1.5, 6.1]) W.slab(u, -.5, 1.05, .6, 0, .35, { mat: 'stone', color: '#8f8b83' });
  }
};
