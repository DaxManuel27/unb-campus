// Covered walkway Harrison-Neville. Sheet: ref/E/unnamed-1385/sheet.md
const X0 = -4.4, X1 = 3.55, T = { mat: 'paint', color: 'trim' };
export default {
  idx: 1385, name: 'Harrison-Neville covered walkway', colors: { trim: '#e6e1d6', wall: '#7a4639', floor: '#c9c2b4' }, masses: [],
  extra(k) {
    const m = (X0 + X1) / 2, L = X1 - X0; k.box(m, 0, 5.55, L, 3.2, .4, T); k.box(m, 0, 5.82, L, 3.36, .13, T); k.box(m, 0, 5.95, L, 3.4, .05, { mat: 'membrane', color: '#b5b6bc' });
    for (const x of [-2.6, 0, 2.6]) for (const y of [-1.25, 1.25]) { k.box(x, y, -.2, .6, .6, 5.75, { mat: 'brick', color: 'wall' }); k.box(x, y, 5.38, .7, .7, .18, T); }
    k.box(m, 0.6, -2, L, 4.6, 2.03, { mat: 'concrete', color: 'floor' });
    // rail on the open side where the ground drops
    const y = 2.8, o = { mat: 'metal', color: '#3a3c3e', fine: true }; for (const h of [.55, 1]) k.beam([X0 + .3, y, h], [X1 - .3, y, h], .05, .05, o); for (let i = 0; i <= 6; i++) { const x = X0 + .3 + (L - .6) * i / 6; k.beam([x, y, 0], [x, y, 1], .05, .05, o); }
  }
};
