// Rear entrance canopy of the Alumni Memorial Building (no photo). Design: ref/F/unnamed-1397/sheet.md
import { offset } from '../kit.js';
const P = [[-3.9, 1.7], [-3.1, -3.5], [2.6, -2.6], [3, 1.2], [1.2, 2.3]];
export default {
  idx: 1397, name: 'Alumni Memorial rear canopy', colors: { trim: '#e8e6df', dark: '#3b3d3e' }, masses: [],
  extra(k) { k.prism(P, 4, 4.24, { mat: 'paint', color: 'trim' }); k.prism(offset(P, .05), 4.22, 4.3, { mat: 'metal', color: 'dark' }); for (const [x, y] of [[-3.65, 1.4], [-2.95, -3.2], [2.3, -2.4]]) k.cyl(x, y, -.6, .06, 4.65, { mat: 'paint', color: 'trim', seg: 10 }); k.prism(offset(P, -.2), -1, .22, { mat: 'concrete' }); }
};
