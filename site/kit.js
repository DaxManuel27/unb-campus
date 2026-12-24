// Building kit: turns a spec (see KIT.md) into geometry with real openings, frames, roofs and trim.
import * as THREE from 'three';

export const MATS = ['brick', 'rubble', 'stone', 'concrete', 'ashlar', 'stucco', 'shingle', 'slate', 'gravel', 'membrane', 'siding', 'sidingv', 'metal', 'panel', 'paint', 'wood', 'copper', 'block', 'dark', 'louver', 'seam', 'coursed'];
const MI = Object.fromEntries(MATS.map((m, i) => [m, i]));
const COL = { brick: '#8d5140', rubble: '#827968', stone: '#a39a85', concrete: '#a8a59c', ashlar: '#b0a48c', stucco: '#cfcabd', shingle: '#4a4745', slate: '#4a545c', gravel: '#8d8a82', membrane: '#5d5e5f', siding: '#e4e1d8', sidingv: '#c9c5ba', metal: '#8e9294', panel: '#b9b8b3', paint: '#eceae3', wood: '#8a6440', copper: '#7f9a86', block: '#b3afa5', dark: '#141618', louver: '#8b8d8c', seam: '#6b7175', coursed: '#857a69', glass: '#5c7072' };
const EPS = 1e-6, sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = a => Math.hypot(...a);
const area = p => { let s = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) s += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return s / 2; };
const clip = (poly, a, b, c) => { const o = []; for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length], d = a * p[0] + b * p[1] + c, e = a * q[0] + b * q[1] + c; if (d >= -EPS) o.push(p); if ((d > EPS && e < -EPS) || (d < -EPS && e > EPS)) { const t = d / (d - e); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } return o; };
export function offset(poly, d) {                 // d > 0 grows a CCW polygon, mitred
  const n = poly.length, o = [];
  for (let i = 0; i < n; i++) {
    const p = poly[(i + n - 1) % n], q = poly[i], r = poly[(i + 1) % n], a = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, b = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1;
    const n1 = [(q[1] - p[1]) / a, -(q[0] - p[0]) / a], n2 = [(r[1] - q[1]) / b, -(r[0] - q[0]) / b], k = Math.max(.3, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
    o.push([q[0] + (n1[0] + n2[0]) * d / k, q[1] + (n1[1] + n2[1]) * d / k]);
  } return o;
}
const convex = p => { for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], c = p[(i + 2) % p.length]; if ((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) < -.05) return false; } return true; };

class Buf { constructor() { this.p = []; this.n = []; this.c = []; this.m = []; } }
class GBuf { constructor() { this.p = []; this.n = []; this.w = []; this.b = []; this.c = []; this.t = []; } }

export class Kit {
  constructor(spec, foot, ground) { this.S = spec; this.foot = foot; this.ground = ground; this.main = new Buf(); this.fine = new Buf(); this.gl = new GBuf(); this.texts = []; this.M = {}; this.warn = []; this.det = 0; this.seed = 1; this.lamps = []; this.doors = []; }
  color(c, d) { const n = this.S.colors || {}; c = n[c] ?? c ?? d; if (typeof c === 'number') c = '#' + c.toString(16).padStart(6, '0'); if (typeof c !== 'string' || !/^#|^rgb/.test(c)) { this.warn.push('unknown colour ' + c); c = '#ff00ff'; } this.C ||= new THREE.Color(); this.C.set(c); return [this.C.r, this.C.g, this.C.b]; }
  opt(o = {}, d = 'paint') { let mat = o.mat || d; if (mat === 'siding' && o.v) mat = 'sidingv'; if (!(mat in MI)) { this.warn.push('unknown material ' + mat); mat = 'paint'; } return { m: MI[mat], c: this.color(o.color, COL[mat]), f: o.fine ?? false }; }
  /* triangles */
  tri(a, b, c, o, na, nb, nc) {
    const n = cross(sub(b, a), sub(c, a)), l = len(n); if (l < 1e-7) return; for (let i = 0; i < 3; i++) n[i] /= l;
    const B = o.f || this.det ? this.fine : this.main; B.p.push(...a, ...b, ...c); B.n.push(...(na || n), ...(nb || n), ...(nc || n)); for (let i = 0; i < 3; i++) { B.c.push(...o.c); B.m.push(o.m); }
  }
  q4(a, b, c, d, o) { this.tri(a, b, c, o); this.tri(a, c, d, o); }
  quad(a, b, c, d, o) { this.q4(a, b, c, d, this.opt(o)); }
  mesh(v, o) { o = this.opt(o); for (let i = 0; i + 2 < v.length; i += 3) this.tri(v[i], v[i + 1], v[i + 2], o); }
  flat(poly, z, o, holes = [], down) {              // horizontal or lifted polygon, z number or function
    const Z = typeof z === 'function' ? z : () => z, V = a => a.map(p => new THREE.Vector2(p[0], p[1])); if (area(poly) < 0) poly = [...poly].reverse(); const all = [...poly, ...holes.flat()];
    for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(V(poly), holes.map(V))) { let t = [all[i], all[j], all[k]]; if (area(t) < 0 !== !!down) t.reverse(); this.tri(...t.map(p => [p[0], p[1], Z(p[0], p[1])]), o); }
  }
  /* solids */
  box(x, y, z, dx, dy, dz, o = {}) { const a = (o.rot || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), P = (i, j, k) => [x + i * dx / 2 * c - j * dy / 2 * s, y + i * dx / 2 * s + j * dy / 2 * c, z + k * dz]; this.hexa([P(-1, -1, 0), P(1, -1, 0), P(1, 1, 0), P(-1, 1, 0), P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1)], this.opt(o)); }
  hexa(v, o) { const [a, b, c, d, e, f, g, h] = v; this.q4(a, b, f, e, o); this.q4(b, c, g, f, o); this.q4(c, d, h, g, o); this.q4(d, a, e, h, o); this.q4(e, f, g, h, o); this.q4(d, c, b, a, o); }
  beam(a, b, w, h, o) { const d = sub(b, a), L = len(d) || 1; let s = cross(d, [0, 0, 1]); if (len(s) < 1e-4 * L) s = [1, 0, 0]; const l = len(s); s = s.map(v => v / l * w / 2); let u = cross(s, d); const m = len(u) || 1; u = u.map(v => v / m * h / 2); const P = (p, i, j) => [p[0] + s[0] * i + u[0] * j, p[1] + s[1] * i + u[1] * j, p[2] + s[2] * i + u[2] * j]; const O = this.opt(o); this.hexa([P(a, -1, -1), P(a, 1, -1), P(b, 1, -1), P(b, -1, -1), P(a, -1, 1), P(a, 1, 1), P(b, 1, 1), P(b, -1, 1)], O); }
  prism(poly, z0, z1, o) { if (area(poly) < 0) poly = [...poly].reverse(); const O = this.opt(o); for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; this.q4([...a, z0], [...b, z0], [...b, z1], [...a, z1], O); } this.flat(poly, z1, O); this.flat(poly, z0, O, [], true); }
  lathe(x, y, z, prof, o = {}) {
    const O = this.opt(o), n = o.seg || 20, A = i => (i % n) / n * Math.PI * 2 + (o.phase || 0);
    for (let k = 0; k + 1 < prof.length; k++) { const [r0, h0] = prof[k], [r1, h1] = prof[k + 1], l = Math.hypot(r1 - r0, h1 - h0) || 1, nr = (h1 - h0) / l, nz = (r0 - r1) / l;
      for (let i = 0; i < n; i++) { const a = A(i), b = A(i + 1), P = (r, h, t) => [x + Math.cos(t) * r, y + Math.sin(t) * r, z + h], N = t => n > 9 ? [Math.cos(t) * nr, Math.sin(t) * nr, nz] : undefined; this.tri(P(r0, h0, a), P(r0, h0, b), P(r1, h1, b), O, N(a), N(b), N(b)); this.tri(P(r0, h0, a), P(r1, h1, b), P(r1, h1, a), O, N(a), N(b), N(a)); } }
  }
  cyl(x, y, z, r, h, o = {}) { this.lathe(x, y, z, [[0, 0], [r, 0], [o.r2 ?? r, h], [0, h]], o); }
  cone(x, y, z, r, h, o) { this.lathe(x, y, z, [[r, 0], [0, h]], o); }
  sphere(x, y, z, r, o = {}) { const p = [], q = o.squash || 1; for (let i = o.half ? 6 : 0; i <= 12; i++) { const t = -Math.PI / 2 + i / 12 * Math.PI; p.push([Math.max(0, Math.cos(t) * r), Math.sin(t) * r * q]); } this.lathe(x, y, z, p, { seg: 24, ...o }); }
  sweep(poly, prof, o, only) {                      // profile [[out, z], ...] run round a polygon; out grows outward, list goes bottom to top
    const n = poly.length, R = prof.map(([d]) => offset(poly, d)), O = o.c ? o : this.opt(o);
    for (let i = 0; i < n; i++) { if (only && !only.includes(i)) continue; const j = (i + 1) % n; let ring = R;
      if (only) { const a = poly[i], b = poly[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l; ring = prof.map(([d], k) => ({ [i]: only.includes((i + n - 1) % n) ? R[k][i] : [a[0] + nx * d, a[1] + ny * d], [j]: only.includes(j) ? R[k][j] : [b[0] + nx * d, b[1] + ny * d] }));
        for (const [e, c] of [[i, (i + n - 1) % n], [j, j]]) if (!only.includes(c)) for (let k = 1; k + 1 < prof.length; k++) { const t = [0, k, k + 1].map(q => [...ring[q][e], prof[q][1]]); this.tri(...t, O); this.tri(...t.reverse(), O); } }
      for (let k = 0; k + 1 < prof.length; k++) this.q4([...ring[k][i], prof[k][1]], [...ring[k][j], prof[k][1]], [...ring[k + 1][j], prof[k + 1][1]], [...ring[k + 1][i], prof[k + 1][1]], O); }
  }
  /* glass pane: a,b bottom corners (left, right seen from outside), up to z heights; pts = outline in (u,z) relative to lower left */
  glass(P, w, h, pts, g) {
    const G = this.gl, seed = (this.seed = (this.seed * 16807) % 2147483647) / 2147483647, T = THREE.ShapeUtils.triangulateShape(pts.map(p => new THREE.Vector2(...p)), []), n = P.n, fc = this.color(g.frame, '#eceae3'), tc = this.color(g.tint, COL.glass);
    for (const t of T) { let q = t.map(i => pts[i]); if (area(q) < 0) q.reverse(); for (const [u, v] of q) { G.p.push(...P(u, v)); G.n.push(...n); G.w.push(u, v, w, h); G.b.push(g.cols || 1, g.rows || 1, g.bar ?? .03, seed); G.c.push(...fc); G.t.push(...tc, (g.kind || 0) + Math.min(.99, g.lit || 0)); } }
  }
  /* ------- masses ------- */
  mass(M) {
    M = { ...M }; const S = this.S; let poly = M.poly === 'footprint' || !M.poly ? this.foot.map(p => [...p]) : M.poly.map(p => [...p]); if (area(poly) < 0) { this.warn.push(`mass ${M.id}: polygon was clockwise, face numbers reversed`); poly.reverse(); }
    const n = poly.length, top = M.top, R = { type: 'flat', ...(M.roof || {}) }, wall = { mat: 'brick', color: 'wall' in (S.colors || {}) ? 'wall' : undefined, ...M.wall };
    let z0 = M.z0; if (z0 === undefined) { z0 = 0; for (const p of poly) z0 = Math.min(z0, this.ground(p[0], p[1])); z0 -= 1; }
    // axis roofs: height as a function of position
    let H = null, creases = null, xs = poly.map(p => p[0]), ys = poly.map(p => p[1]), bb = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    if (['gable', 'shed', 'barrel'].includes(R.type)) {
      const ax = R.type === 'shed' ? (R.dir[1] === 'x' ? 0 : 1) : (R.axis || (bb[2] - bb[0] >= bb[3] - bb[1] ? 'x' : 'y')) === 'x' ? 1 : 0, lo = bb[ax], hi = bb[ax + 2], cr = [], h = R.h;
      if (R.type === 'gable') { const c = R.ridge ?? (lo + hi) / 2; cr.push([lo, 0], [c, h], [hi, 0]); if (R.top2 !== undefined) cr[2][1] = R.top2; }
      else if (R.type === 'shed') cr.push([lo, R.dir[0] === '-' ? h : 0], [hi, R.dir[0] === '-' ? 0 : h]);
      else for (let i = 0; i <= 12; i++) { const t = i / 12 * 2 - 1, w = (hi - lo) / 2, r = (w * w + h * h) / (2 * h); cr.push([(lo + hi) / 2 + t * w, Math.sqrt(Math.max(0, r * r - t * t * w * w)) - (r - h)]); }
      const f = s => { let i = 1; while (i < cr.length - 1 && s > cr[i][0]) i++; const a = cr[i - 1], b = cr[i]; return top + a[1] + (b[1] - a[1]) * (s - a[0]) / (b[0] - a[0]); };
      H = (x, y) => f(ax ? y : x); creases = { ax, s: cr.slice(1, -1).map(c => c[0]) };
    }
    const faces = []; const F = { ...M, poly, top, z0, H, creases, faces, wall }; this.M[M.id || 'm' + Object.keys(this.M).length] = F;
    for (let i = 0; i < n; i++) faces.push(this.face(F, i));
    if (!M.noWalls) for (const f of faces) { const d = M.faces?.[f.i] ?? M.faces?.all; if (d?.hide) continue; this.wallFace(F, f, d || {}); }
    if (M.base?.out) this.sweep(poly, [[0, z0], [M.base.out, z0], [M.base.out, M.base.h], [0, M.base.h + M.base.out * .6]], { mat: 'stone', ...M.base }, M.base.faces);
    for (const b of M.bands || []) this.sweep(poly, [[0, b.z], [b.out ?? .05, b.z], [b.out ?? .05, b.z + b.h], [0, b.z + b.h]], { mat: 'ashlar', color: 'trim', ...b }, b.faces);
    const c = M.cornice; if (c) { const t = c.z ?? top, o = c.out ?? .3, h = c.h ?? .5, O = { mat: 'ashlar', color: 'trim', ...c }; this.sweep(poly, [[0, t - h], [o * .2, t - h], [o * .25, t - h * .55], [o * .6, t - h * .42], [o * .95, t - h * .36], [o, t - h * .1], [o * .9, t], [0, t]], O, c.faces);
      if (c.dentils) { this.det++; const st = c.dentils === true ? .4 : c.dentils; for (const f of faces) { if (c.faces && !c.faces.includes(f.i)) continue; const k = Math.floor(f.len / st); for (let i = 0; i < k; i++) f.box((i + .5) * f.len / k, t - h * .58, st * .5, h * .2, o * .55, O); } this.det--; } }
    if (M.quoins) { const Q = M.quoins, w = Q.w ?? .5, qh = Q.hh ?? .36, qo = Q.out ?? .04, zb = Q.z0 ?? Math.max(z0, M.base?.h ?? -1e9), zt = Q.z1 ?? top - (c?.h ?? 0); for (const f of faces) { const p = faces[(f.i + n - 1) % n], cr = p.t[0] * f.t[1] - p.t[1] * f.t[0]; if (cr < .3 || (Q.corners && !Q.corners.includes(f.i))) continue; let j = 0; for (let z = zb; z + qh <= zt + .01; z += qh, j++) { const a = j % 2 ? w : w * .62, b = j % 2 ? w * .62 : w, O = { mat: 'ashlar', color: 'trim', ...Q }; f.box((a - qo) / 2, z + .012, a + qo, qh - .024, qo, O); p.box(p.len - (b - qo) / 2, z + .012, b + qo, qh - .024, qo, O); } } }
    this.roof(F, R, bb); return F;
  }
  face(F, i) {
    const k = this, a = F.poly[i], b = F.poly[(i + 1) % F.poly.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6, t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o = [t[1], -t[0]];
    const f = { i, len: L, t, o, mass: F, p: (u, z, d = 0) => [a[0] + t[0] * u + o[0] * d, a[1] + t[1] * u + o[1] * d, z] };
    f.ground = u => k.ground(...f.p(u, 0, .6).slice(0, 2));
    f.box = (u, z, w, h, d, opt = {}) => { const e = opt.in ?? 0; k.hexa([f.p(u - w / 2, z, d), f.p(u + w / 2, z, d), f.p(u + w / 2, z, -e), f.p(u - w / 2, z, -e), f.p(u - w / 2, z + h, d), f.p(u + w / 2, z + h, d), f.p(u + w / 2, z + h, -e), f.p(u - w / 2, z + h, -e)], opt.c ? opt : k.opt(opt)); };
    f.slab = (u, z, w, h, d0, d1, opt) => k.hexa([f.p(u - w / 2, z, d1), f.p(u + w / 2, z, d1), f.p(u + w / 2, z, d0), f.p(u - w / 2, z, d0), f.p(u - w / 2, z + h, d1), f.p(u + w / 2, z + h, d1), f.p(u + w / 2, z + h, d0), f.p(u - w / 2, z + h, d0)], opt.c ? opt : k.opt(opt));
    f.window = (w, u, z) => k.opening(f, w, u, z, true);
    f.pediment = (u, z, w, h, d, o = {}) => { const O = k.opt(o), T = k.opt({ color: 'trim', ...o, color: o.trim ?? o.color }), A = f.p(u - w / 2, z, d), B = f.p(u + w / 2, z, d), C = f.p(u, z + h, d), a = f.p(u - w / 2, z, 0), b = f.p(u + w / 2, z, 0), c = f.p(u, z + h, 0), r = .14 * Math.min(1, w / 3), e = .12;
      k.tri(f.p(u - w / 2, z, d - .06), f.p(u + w / 2, z, d - .06), f.p(u, z + h, d - .06), O); const R = k.opt({ mat: 'shingle', ...o, mat: o.roofMat || 'shingle', color: o.roofColor || 'roof' in (k.S.colors || {}) ? o.roofColor || 'roof' : undefined }); const up = p => [p[0], p[1], p[2] + r];
      k.q4(up(B), up(b), up(c), up(C), R); k.q4(up(C), up(c), up(a), up(A), R); f.slab(u, z - r * .5, w + 2 * e, r * 1.2, 0, d + e, T); for (const s of [-1, 1]) { const E = f.p(u + s * (w / 2 + e), z, d + e / 2), G = f.p(u, z + h + e * h / w * 2, d + e / 2); k.beam([E[0], E[1], E[2] + r / 2], [G[0], G[1], G[2] + r / 2], e + .1, r * 1.3, { mat: o.mat || 'paint', color: o.trim ?? o.color }); } };
    f.columns = ({ u, z0, z1, r = .22, out = 1, order = 'doric', ...o }) => { for (const x of [].concat(u)) { const h = z1 - z0, [X, Y] = f.p(x, 0, out), ang = Math.atan2(t[1], t[0]) * 180 / Math.PI, O = { rot: ang, ...o };
      if (order === 'square') { k.box(X, Y, z0, r * 2, r * 2, h, O); k.box(X, Y, z0, r * 2.4, r * 2.4, r * .7, O); k.box(X, Y, z1 - r * .6, r * 2.4, r * 2.4, r * .6, O); continue; }
      if (order === 'round') { k.cyl(X, Y, z0, r, h, { seg: 16, ...O }); continue; }
      k.box(X, Y, z0, r * 2.7, r * 2.7, r * .35, O); k.box(X, Y, z1 - r * .35, r * 2.7, r * 2.7, r * .35, O); const g = [[r * 1.3, r * .35], [r * 1.35, r * .5], [r * 1.2, r * .65], [r, r * .8]]; for (let i = 1; i <= 6; i++) { const q = i / 6; g.push([r * (1 - .16 * q * q), r * .8 + (h - r * 1.9) * q]); } const e = h - r * 1.1; g.push([r * .95, e + r * .1], [r * .88, e + r * .2], [r * 1.2, e + r * .65], [r * 1.3, h - r * .35]); k.lathe(X, Y, z0, g, { seg: 18, ...O });
      if (order === 'ionic') for (const s of [-1, 1]) { const c = f.p(x + s * r * 1.15, z1 - r * .75, out + r * 1.05), d = f.p(x + s * r * 1.15, z1 - r * .75, out - r * 1.05); k.beam(c, d, r * .7, r * .7, O); } } };
    f.pilasters = ({ u, z0, z1, r = .22, out = .1, ...o }) => { for (const x of [].concat(u)) { f.box(x, z0, r * 2, z1 - z0, out, o); f.box(x, z0, r * 2.4, r * .9, out * 1.35, o); f.box(x, z1 - r * .8, r * 2.4, r * .8, out * 1.35, o); } };
    f.rail = (u0, u1, z, { out = .1, h = 1, color = '#1c1c1e', step = 1.4, bars = false, mid = 1, mat = 'metal' } = {}) => { const n = Math.max(1, Math.round(Math.abs(u1 - u0) / step)), o = { mat, color, fine: true }; for (let i = 0; i <= n; i++) k.beam(f.p(u0 + (u1 - u0) * i / n, z, out), f.p(u0 + (u1 - u0) * i / n, z + h, out), .05, .05, o); k.beam(f.p(u0, z + h, out), f.p(u1, z + h, out), .06, .06, o); for (let i = 1; i <= mid; i++) k.beam(f.p(u0, z + h * i / (mid + 1), out), f.p(u1, z + h * i / (mid + 1), out), .03, .03, o); if (bars) for (let s = 0; s < Math.abs(u1 - u0); s += .13) { const x = u0 + s * Math.sign(u1 - u0); k.beam(f.p(x, z, out), f.p(x, z + h, out), .018, .018, o); } };
    f.steps = ({ u, w, z, rise, run = .3, out = 0, landing = 0, rails = false, cheeks = false, mat = 'concrete', color, cheekColor, railColor = '#1c1c1e', splay = 0 }) => { rise ??= Math.max(.15, z - f.ground(u)); const O = { mat, color }, n = Math.max(1, Math.round(rise / .17)), rh = rise / n; if (landing) f.slab(u, z - rise - .5, w, rise + .5, out, out + landing, O); let d = out + landing; for (let i = 1; i < n; i++) { f.slab(u, z - rise - .5, w + splay * i / n, rise + .5 - rh * i, d, d + run, O); d += run; }
      const E = d, zb = z - rise; if (cheeks) for (const s of [-1, 1]) { const x = u + s * (w / 2 + .18), C = { mat, color: cheekColor ?? color }; if (cheeks === 'step') { f.slab(x, zb - .5, .36, rise + .6, out, out + landing + (E - out - landing) * .5, C); f.slab(x, zb - .5, .36, rise * .5 + .6, out + landing + (E - out - landing) * .5, E + .1, C); } else { const O2 = k.opt(C), a = f.p(x - .18, 0, 0), q = (e, zz, dd) => f.p(x + e * .18, zz, dd), L0 = out + landing; f.slab(x, zb - .5, .36, rise + .62, out, L0 + .01, C); k.hexa([q(-1, zb - .5, E + .15), q(1, zb - .5, E + .15), q(1, zb - .5, L0), q(-1, zb - .5, L0), q(-1, zb + .15, E + .15), q(1, zb + .15, E + .15), q(1, z + .12, L0), q(-1, z + .12, L0)], O2); } }
      if (rails) for (const s of rails === 'mid' ? [0] : [-1, 1]) { const x = u + s * (w / 2 + (cheeks ? .18 : -.08)), R = { mat: 'metal', color: railColor, fine: true }, A = out + landing, pt = [[z, A], [zb, E]]; if (landing) { k.beam(f.p(x, z + .95, out), f.p(x, z + .95, A), .05, .05, R); k.beam(f.p(x, z, out + .05), f.p(x, z + .95, out + .05), .05, .05, R); } for (const [zz, dd] of pt) k.beam(f.p(x, zz, dd), f.p(x, zz + .95, dd), .05, .05, R); for (const h of [.95, .5]) k.beam(f.p(x, z + h, A), f.p(x, zb + h, E), .05, .05, R); } return E; };
    f.canopy = ({ u, w, z, out = 1.5, h = .25, color = 'trim', mat = 'metal', posts = 0, postColor, postR = .06, slope = 0, zg }) => { const O = k.opt({ mat, color }); k.hexa([f.p(u - w / 2, z - slope, out), f.p(u + w / 2, z - slope, out), f.p(u + w / 2, z, 0), f.p(u - w / 2, z, 0), f.p(u - w / 2, z + h - slope, out), f.p(u + w / 2, z + h - slope, out), f.p(u + w / 2, z + h, 0), f.p(u - w / 2, z + h, 0)], O); for (let i = 0; i < posts; i++) { const x = posts < 2 ? u : u - w / 2 + .15 + (w - .3) * i / (posts - 1), [X, Y] = f.p(x, 0, out - .15), g = zg ?? k.ground(X, Y); k.cyl(X, Y, g - .3, postR, z - slope - g + .3, { mat: 'metal', color: postColor ?? color, seg: 10 }); } };
    f.portico = ({ u, w, z0, z1, out = 2, n = 2, us, r = .2, roof = 'flat', color = 'trim', mat = 'paint', order = 'doric', ent = .6, over = .2, pitch, roofColor, railing, deck = true, deckMat = 'concrete', deckColor, pilasters = true, rh }) => { const e = r * 1.4, U = us || Array.from({ length: n }, (_, i) => n < 2 ? u : u - w / 2 + e + (w - 2 * e) * i / (n - 1)), O = { mat, color }, g = Math.min(...[0, 1].map(s => k.ground(...f.p(u + (s - .5) * w, 0, out).slice(0, 2)))); if (deck) f.slab(u, Math.min(g, z0) - .5, w, z0 - Math.min(g, z0) + .5, 0, out, { mat: deckMat, color: deckColor }); f.columns({ u: U, z0, z1, r, out: out - e, order, ...O }); if (pilasters) f.pilasters({ u: [U[0], U[U.length - 1]], z0, z1, r: r * .9, out: .1, ...O });
      f.slab(u, z1, w, ent, 0, out, O); f.slab(u, z1 + ent * .72, w + over * 2, ent * .28 + .02, 0, out + over, O); f.slab(u, z1 + ent * .55, w + over, ent * .18, 0, out + over * .5, O); if (roof === 'gable') f.pediment(u, z1 + ent + .05, w + over, pitch ?? (w * .2), out + over * .5, { mat, color, roofColor }); else if (roof === 'hip' || roof === 'shed') { const h = rh ?? .7, z = z1 + ent, a = f.p(u - w / 2 - over, z, out + over), b = f.p(u + w / 2 + over, z, out + over), i = roof === 'hip' ? Math.min(w / 2, out) * .8 : 0, c = f.p(u + w / 2 + over - i, z + h, 0), d = f.p(u - w / 2 - over + i, z + h, 0), R = k.opt({ mat: 'shingle', color: roofColor ?? 'roof' }); k.q4(a, b, c, d, R); k.tri(b, f.p(u + w / 2 + over, z, 0), c, R); k.tri(f.p(u - w / 2 - over, z, 0), a, d, R); } if (railing) { const z = z1 + ent; f.rail(u - w / 2, u + w / 2, z, { out: out - .1, h: .9, color: typeof railing === 'string' ? railing : color, bars: true }); for (const s of [-1, 1]) { const x = u + s * w / 2; k.beam(f.p(x, z + .9, 0), f.p(x, z + .9, out - .1), .06, .06, { ...O, fine: true }); } } };
    f.text = (s, u, z, h, o = {}) => k.texts.push({ s, h, color: k.color(o.color, '#e8e8e8'), font: o.font || '600 100px Arial,Helvetica,sans-serif', a: f.p(u, z, (o.out ?? .03) + .02), t, o: f.o, align: o.align || 'center', w: o.w, rot: o.rot });
    f.lamp = (u, z, o = {}) => { f.box(u, z, .12, .12, .25, { mat: 'metal', color: '#222', fine: true }); f.box(u, z - .3, .2, .34, .32, { mat: 'paint', color: o.color || '#f3ecd8', fine: true }); };
    return f;
  }
  on(id, i) { const m = this.M[id]; if (!m) throw Error('no mass ' + id); const f = m.faces[i]; if (!f) throw Error(`mass ${id} has no face ${i}`); return f; }
  win(w, by) { const W = typeof w === 'string' ? this.S.win?.[w] : w?.win ? { ...this.S.win?.[w.win], ...w } : w; if (!W) { this.warn.push('unknown window ' + w); return { w: 1, h: 1.5, type: 'sash' }; } return W; }
  outline(W) { // opening outline in (u from left, z from bottom)
    const { w, h } = W, p = [[0, 0], [w, 0]], N = 10; if (W.shape === 'round') { const o = []; for (let i = 0; i < 24; i++) o.push([w / 2 + Math.cos(i / 24 * Math.PI * 2) * w / 2, h / 2 + Math.sin(i / 24 * Math.PI * 2) * h / 2]); return o; }
    if (W.shape === 'arch' || W.shape === 'segment') { const r = W.shape === 'arch' ? Math.min(w / 2, h) : Math.min(W.rise ?? w * .16, h); for (let i = 0; i <= N; i++) { const t = i / N * Math.PI; if (W.shape === 'arch') p.push([w / 2 + Math.cos(t) * w / 2, h - r + Math.sin(t) * r]); else { const x = 1 - 2 * i / N; p.push([w / 2 + x * w / 2, h - r + r * (1 - x * x)]); } } return p; }
    if (W.shape === 'poly') return W.pts; p.push([w, h], [0, h]); return p;
  }
  wallFace(F, f, d) {
    const L = f.len, k = this, wall = { ...F.wall, ...(d.wall || {}) }, O = k.opt(wall, 'brick'), base = F.base, BO = base && k.opt({ mat: 'stone', ...base }), holes = [];
    const topAt = u => { if (!F.H) return F.top; const p = f.p(u, 0); return F.H(p[0], p[1]); };
    const add = (w, u, z, item) => { const W = { ...k.win(w), ...(item || {}) }; if (u - W.w / 2 < -.001 || u + W.w / 2 > L + .001) { if (item) k.warn.push(`${F.id}:${f.i} opening at u ${u.toFixed(1)} does not fit (length ${L.toFixed(1)})`); return; } holes.push({ W, u, z }); };
    for (const r of d.rows || []) for (let fl = 0; fl < (r.floors || 1); fl++) { const W = k.win(r.win), z = r.z + fl * (r.fh || 0); let at = r.at; if (r.n) { const m = r.m ?? 0, c = (L - 2 * m) / r.n; if (c < W.w) { if (W.w < L - .3 && r.n > 1) k.warn.push(`${F.id}:${f.i} ${r.n} windows do not fit`); continue; } at = Array.from({ length: r.n }, (_, i) => m + c * (i + .5)); } else if (r.step) { at = []; for (let u = r.from ?? r.step / 2; u <= (r.to ?? L) + 1e-3; u += r.step) at.push(u); } for (const u of at || []) add(r.win, u, z); }
    for (const it of d.items || []) add(it.win ?? it, it.u, it.z, typeof it.win === 'string' ? Object.fromEntries(Object.entries(it).filter(([a]) => !['win', 'u', 'z'].includes(a))) : undefined);
    for (const h of holes) { h.a = Math.max(0, h.u - h.W.w / 2); h.b = Math.min(L, h.u + h.W.w / 2); h.c = h.z; h.d = h.z + h.W.h; const m = topAt(h.u); if (h.d > m + .02) k.warn.push(`${F.id}:${f.i} opening at u ${h.u.toFixed(1)} z ${h.z} rises above the wall top ${m.toFixed(1)}`); }
    for (let i = 0; i < holes.length; i++) for (let j = 0; j < i; j++) { const a = holes[i], b = holes[j]; if (a.a < b.b - .02 && b.a < a.b - .02 && a.c < b.d - .02 && b.c < a.d - .02) k.warn.push(`${F.id}:${f.i} openings overlap near u ${a.u.toFixed(1)} z ${a.z}`); }
    // vertical strips between all hole edges
    let U = [0, L]; for (const h of holes) U.push(h.a, h.b); if (F.creases) for (const s of F.creases.s) { const a = F.poly[f.i][F.creases.ax], t = f.t[F.creases.ax]; if (Math.abs(t) > 1e-3) { const u = (s - a) / t; if (u > 0 && u < L) U.push(u); } }
    U = U.sort((a, b) => a - b).filter((v, i, a) => !i || v - a[i - 1] > 1e-4);
    for (let i = 0; i + 1 < U.length; i++) { const a = U[i], b = U[i + 1], m = (a + b) / 2, iv = holes.filter(h => h.a < m && h.b > m).map(h => [h.c, h.d]).sort((x, y) => x[0] - y[0]), ta = topAt(a + 1e-5), tb = topAt(b - 1e-5); let z = F.z0;
      const put = (lo, hi, last) => { const cut = base && !base.out && lo < base.h ? base.h : null, q = (l, h, o, lst) => { if ((lst ? Math.max(ta, tb) : h) > l + 1e-4) k.q4(f.p(a, l), f.p(b, l), f.p(b, lst ? Math.max(l, tb) : h), f.p(a, lst ? Math.max(l, ta) : h), o); }; if (cut !== null && (last || cut < hi)) { q(lo, cut, BO, false); q(cut, hi, O, last); } else q(lo, hi, cut !== null ? BO : O, last); };
      for (const [c, d2] of iv) { if (c > z + 1e-4) put(z, c, false); z = Math.max(z, d2); } put(z, 0, true); }
    for (const h of holes) this.opening(f, h.W, h.u, h.z, false, base && h.z + h.W.h / 2 < base.h ? { mat: 'stone', ...base } : wall);
  }
  /* one opening. surface: stuck on, without a hole */
  opening(f, w, u, z, surface, wall = {}) {
    const k = this, W = k.win(w), type = W.type || 'sash', ww = W.w, hh = W.h, dep = surface ? -.04 : (W.depth ?? (type === 'curtain' ? .08 : .14)), x0 = u - ww / 2, out = k.outline(W), rect = !W.shape || W.shape === 'rect', O = k.opt({ ...wall, ...(W.reveal ? { color: W.reveal, mat: 'paint' } : {}) }, 'brick');
    const P = (a, b, d) => f.p(x0 + a, z + b, d), fr = k.opt({ mat: 'paint', color: W.frame ?? 'frame' in (k.S.colors || {}) ? W.frame ?? 'frame' : undefined, fine: true });
    if (!surface) { // reveals and, for arches, the wall left above the curve
      const n = out.length, cx = ww / 2, cz = hh / 2; for (let i = 0; i < n; i++) { const a = out[i], b = out[(i + 1) % n]; k.q4(P(a[0], a[1], 0), P(b[0], b[1], 0), P(b[0], b[1], -dep), P(a[0], a[1], -dep), O); }
      if (!rect) { const WO = k.opt(wall, 'brick'), box = [[0, 0], [ww, 0], [ww, hh], [0, hh]]; if (W.shape === 'arch' || W.shape === 'segment') { const c = out.slice(2); for (let i = 0; i + 1 < c.length; i++) { const p = c[i], q = c[i + 1], right = (p[0] + q[0]) / 2 > cx; k.q4(P(...p, 0), P(p[0], hh, 0), P(q[0], hh, 0), P(...q, 0), WO); } } else { const V = a => a.map(p => new THREE.Vector2(...p)), hole = [...out].reverse(), all = [...box, ...hole]; for (const t of THREE.ShapeUtils.triangulateShape(V(box), [V(hole)])) { let q = t.map(i => all[i]); if (area(q) < 0) q.reverse(); k.tri(...q.map(p => P(...p, 0)), WO); } } }
    }
    const G = Object.assign((a, b) => P(a, b, -dep), { n: [f.o[0], f.o[1], 0] }), bar = (a0, b0, a1, b1, d0, d1, o = fr) => k.hexa([P(a0, b0, d1), P(a1, b0, d1), P(a1, b0, d0), P(a0, b0, d0), P(a0, b1, d1), P(a1, b1, d1), P(a1, b1, d0), P(a0, b1, d0)], o);
    const fill = (o, d = -dep) => { for (const t of THREE.ShapeUtils.triangulateShape(out.map(p => new THREE.Vector2(...p)), [])) { let q = t.map(i => out[i]); if (area(q) < 0) q.reverse(); k.tri(...q.map(p => P(...p, d)), o); } };
    const fw = W.fw ?? (type === 'curtain' ? .06 : .07), [pc, pr] = W.panes || (type === 'curtain' ? [Math.max(1, Math.round(ww / 1.3)), Math.max(1, Math.round(hh / 1.5))] : [1, 1]), frm = W.frame ?? ('frame' in (k.S.colors || {}) ? 'frame' : '#eceae3');
    const kind = W.shape === 'arch' ? 2 : W.shape === 'round' ? 3 : 0, base = { frame: frm, tint: W.tint, lit: W.lit, bar: W.bar ?? (type === 'curtain' ? .06 : .028) };
    const outer = () => { const n = out.length; if (rect) { bar(0, 0, fw, hh, -dep, -dep + .05); bar(ww - fw, 0, ww, hh, -dep, -dep + .05); bar(fw, 0, ww - fw, fw, -dep, -dep + .05); bar(fw, hh - fw, ww - fw, hh, -dep, -dep + .05); } else { const c = [ww / 2, (Math.min(...out.map(p => p[1])) + Math.max(...out.map(p => p[1]))) / 2], inn = offset(out, -fw); for (let i = 0; i < n; i++) { const j = (i + 1) % n; k.q4(P(...out[i], -dep + .05), P(...out[j], -dep + .05), P(...inn[j], -dep + .05), P(...inn[i], -dep + .05), fr); k.q4(P(...inn[i], -dep + .05), P(...inn[j], -dep + .05), P(...inn[j], -dep), P(...inn[i], -dep), fr); k.q4(P(...inn[i], -dep), P(...inn[j], -dep), P(...inn[j], -dep + .05), P(...inn[i], -dep + .05), fr); } } };
    if (type === 'open') fill(k.opt({ mat: 'dark' })); else if (type === 'blind') fill(k.opt({ ...wall, ...(W.fill || {}) }, 'brick'));
    else if (type === 'louver') { fill(k.opt({ mat: 'louver', color: W.frame ?? W.color })); outer(); }
    else if (type === 'door') {
      if (hh > 1.7 && W.go !== false) k.doors.push({ p: f.p(u, z, 0), o: f.o, w: ww, h: hh, g: W.glass ?? 0 });   // where visitors arrive
      const tr = W.transom || 0, sd = W.side || 0, dh = hh - tr, n = W.leaves || 1, dw = (ww - 2 * sd) / n, DC = k.opt({ mat: 'paint', color: W.color ?? '#2c3436', fine: false }), g = W.glass ?? 0, r = .07;
      const y0 = -dep; if (tr) { const pts = rect ? [[0, dh], [ww, dh], [ww, hh], [0, hh]] : [[0, dh], [ww, dh], ...out.slice(2).filter(p => p[1] > dh - 1e-6)]; k.glass(Object.assign((a, b) => P(a, b, y0), { n: G.n }), ww, hh, pts, { ...base, cols: W.shape === 'arch' ? 5 : Math.max(1, Math.round(ww / 1)), rows: 1, kind: W.shape === 'arch' ? 2 : 0 }); bar(0, dh - .05, ww, dh + .05, y0, y0 + .08); }
      for (const s of sd ? [0, ww - sd] : []) { k.glass(Object.assign((a, b) => P(s + a, b, y0), { n: G.n }), sd, dh, [[0, 0], [sd, 0], [sd, dh], [0, dh]], { ...base, cols: 1, rows: W.sidePanes || 3 }); bar(s ? s - .04 : sd - .04, 0, s ? s + .04 : sd + .04, dh, y0, y0 + .08); }
      for (let i = 0; i < n; i++) { const a = sd + i * dw, b = a + dw, ins = .11; if (g < .95) { const gh = g ? dh * g : 0, zt = dh - .14; // solid leaf, optional glass at the top
          const lo = g ? Math.max(.2, zt - gh) : dh; const Q = (x, y, X, Y, d) => k.q4(P(x, y, d), P(X, y, d), P(X, Y, d), P(x, Y, d), DC); Q(a, 0, b, g ? lo : dh, y0 + .02); if (g) { Q(a, zt, b, dh, y0 + .02); Q(a, lo, a + ins, zt, y0 + .02); Q(b - ins, lo, b, zt, y0 + .02); k.glass(Object.assign((x, y) => P(a + ins + x, lo + y, y0 + .015), { n: G.n }), dw - 2 * ins, zt - lo, [[0, 0], [dw - 2 * ins, 0], [dw - 2 * ins, zt - lo], [0, zt - lo]], { ...base, cols: W.panes?.[0] || 1, rows: W.panes?.[1] || 1 }); }
          const ph = (g ? lo : dh) - .2, np = g ? 1 : 3, pw = (dw - .36) / 2; if (!W.flush) for (let c = 0; c < 2; c++) for (let r2 = 0; r2 < np; r2++) { const px = a + .12 + c * (pw + .12), py = .15 + r2 * (ph / np); bar(px, py, px + pw, py + ph / np - .12, y0 + .02, y0 + .035, { ...DC, f: true }); } }
        else { k.glass(Object.assign((x, y) => P(a + x, y, y0), { n: G.n }), dw, dh, [[0, 0], [dw, 0], [dw, dh], [0, dh]], { ...base, frame: W.color ?? frm, cols: 1, rows: 1, bar: .05 }); for (const [p, q, s, t] of [[a, 0, a + .09, dh], [b - .09, 0, b, dh], [a, 0, b, .2], [a, dh - .1, b, dh]]) bar(p, q, s, t, y0, y0 + .05, { ...DC, f: true }); }
        const hx = n > 1 ? (i ? a + .1 : b - .1) : b - .1; bar(hx - .015, .85, hx + .015, g >= .95 ? 1.35 : 1.0, y0 + .03, y0 + .1, k.opt({ mat: 'metal', color: '#c9c7bf', fine: true })); }
      outer();
    } else if (type === 'curtain') {
      const rh = hh / pr, sp = W.spandrel || []; for (let r = 0; r < pr;) { const isS = sp.includes(r); let e = r + 1; while (e < pr && sp.includes(e) === isS) e++; const H2 = rh * (e - r), pts = rect || pr > 1 ? [[0, 0], [ww, 0], [ww, H2], [0, H2]] : out; if (!rect) { k.glass(G, ww, hh, out, { ...base, cols: pc, rows: pr, kind }); break; } const z1 = r * rh; k.glass(Object.assign((a, b) => P(a, b + z1, -dep), { n: G.n }), ww, H2, pts, { ...base, tint: isS ? (W.spandrelColor || '#3a4248') : W.tint, cols: pc, rows: e - r, kind: isS ? 4 : 0 }); r = e; }
      const md = W.fin ?? .09; if (rect) { for (let i = 0; i <= pc; i++) { const x = Math.min(ww - .03, Math.max(.03, ww * i / pc)); bar(x - .03, 0, x + .03, hh, -dep, -dep + md); } for (let i = 0; i <= pr; i++) { const y = Math.min(hh - .03, Math.max(.03, rh * i)); bar(0, y - .025, ww, y + .025, -dep, -dep + md * .6); } }
    } else {
      const sash = type === 'sash'; k.glass(G, ww, hh, out, { ...base, cols: pc, rows: sash ? pr * 2 : pr, kind: kind || (sash ? 1 : 0) }); outer(); if (sash) bar(fw, hh * .5 - .03, ww - fw, hh * .5 + .03, -dep, -dep + .06); else if (type === 'casement') for (let i = 1; i < pc; i++) bar(ww * i / pc - .03, fw, ww * i / pc + .03, hh - fw, -dep, -dep + .05);
    }
    // trim on the wall
    if (type !== 'door' && type !== 'curtain' && W.sill !== false && W.shape !== 'round' && (W.sill || !surface)) { const s = { h: .1, out: .06, ...(W.sill || {}) }; bar(-.08, -s.h, ww + .08, 0, -.02, s.out, k.opt({ mat: 'ashlar', color: 'trim' in (k.S.colors || {}) ? 'trim' : '#b5ac9a', ...s })); }
    const S = W.surround; if (S) { const o = S.out ?? .04, sw = S.w ?? .15, SO = k.opt({ mat: 'ashlar', color: 'trim', ...S }); if (rect) { bar(-sw, 0, 0, hh, 0, o, SO); bar(ww, 0, ww + sw, hh, 0, o, SO); if (!W.head) bar(-sw, hh, ww + sw, hh + sw, 0, o, SO); } else k.ring(f, x0, z, out, sw, o, SO, W.shape === 'round'); }
    const T = W.head; if (T) { const HO = k.opt({ mat: 'ashlar', color: 'trim', ...T }), h = T.h ?? .2, o = T.out ?? .03, e = T.ext ?? .12; if (rect) { bar(-e, hh, ww + e, hh + h, 0, o, HO); if (T.type === 'key') bar(ww / 2 - .1, hh - .02, ww / 2 + .1, hh + h + .06, 0, o + .04, HO); if (T.type === 'hood') bar(-e - .1, hh + h, ww + e + .1, hh + h + .09, 0, o + .12, HO); } else if (!S) k.ring(f, x0, z, out, h, o, HO, W.shape === 'round', true); if (T.type === 'key' && !rect) bar(ww / 2 - .1, hh - .02, ww / 2 + .1, hh + h + .05, 0, o + .05, HO); }
    const SH = W.shutters; if (SH) for (const s of [-1, 1]) { const a = s < 0 ? -ww * .45 - .04 : ww + .04; bar(a, 0, a + ww * .45, hh, 0, .04, k.opt({ mat: 'louver', color: SH })); }
  }
  ring(f, x0, z, out, w, o, O, full, headOnly) { const n = out.length, big = offset(out, w), P = (a, d) => f.p(x0 + a[0], z + a[1], d); for (let i = full ? 0 : headOnly ? 2 : 1; i < (full ? n : n); i++) { const j = (i + 1) % n; if (!full && j < 1 && headOnly) continue; if (!full && i === n - 1 && headOnly) continue; const a = out[i], b = out[j], A = [...big[i]], B = [...big[j]]; if (!full) { if (i === 1) A[1] = 0; if (j === 0) B[1] = 0; } this.q4(P(a, o), P(A, o), P(B, o), P(b, o), O); this.q4(P(A, o), P(A, 0), P(B, 0), P(B, o), O); this.q4(P(a, 0), P(a, o), P(b, o), P(b, 0), O); } }
  /* ------- roofs ------- */
  roof(F, R, bb) {
    const k = this, { poly, top } = F, type = R.type, over = R.over ?? 0, has = 'roof' in (k.S.colors || {}), O = k.opt({ mat: type === 'flat' ? 'gravel' : 'shingle', ...(type === 'flat' ? {} : { color: has ? 'roof' : undefined }), ...R }), edge = k.opt({ mat: 'paint', color: R.fascia ?? ('trim' in (k.S.colors || {}) ? 'trim' : '#dedbd2') });
    if (type === 'none') return;
    if (type === 'flat') { const ph = R.parapet ?? .3, z = top - ph, t = R.thick ?? .3; if (ph > .02) { const inn = offset(poly, -t), IO = k.opt({ ...F.wall }); k.flat(inn, z, O); for (let i = 0; i < inn.length; i++) { const a = inn[i], b = inn[(i + 1) % inn.length]; k.q4([...b, z], [...a, z], [...a, top], [...b, top], IO); } } else k.flat(poly, z, O);
      if (R.cap !== false) { const ch = R.capH ?? .1, co = R.capOut ?? .04, C = k.opt({ mat: R.capMat || 'metal', color: R.cap ?? '#b9b8b2' }); k.sweep(poly, [[-t, top - .01], [-t, top + ch], [co, top + ch], [co, top - .06], [0, top - .06]].reverse(), C); } return; }
    if (F.H) { // gable, shed, barrel
      const { ax, s } = F.creases, P = offset(poly, over), th = R.thick ?? .16; let cuts = [-1e6, ...s, 1e6]; const nx = ax ? 0 : 1, ny = ax ? 1 : 0;
      const H = (x, y) => { const v = ax ? y : x; let i = 0; while (v > cuts[i + 1] - 1e-7 && i < cuts.length - 2) i++; return F.H(x, y); };
      for (let i = 0; i + 1 < cuts.length; i++) { let q = clip(clip(P, nx, ny, -cuts[i]), -nx, -ny, cuts[i + 1]); if (q.length < 3) continue; const m = (Math.max(cuts[i], bb[ax]) + Math.min(cuts[i + 1], bb[ax + 2])) / 2, e = .01, h0 = ax ? F.H(0, m) : F.H(m, 0), h1 = ax ? F.H(0, m + e) : F.H(m + e, 0), g = (h1 - h0) / e, Z = (x, y) => h0 + g * ((ax ? y : x) - m); k.flat(q, (x, y) => Z(x, y) + th, O); if (over) k.flat(q, (x, y) => Z(x, y) + .001, edge, [], true);
        for (let j = 0; j < q.length; j++) { const a = q[j], b = q[(j + 1) % q.length]; if (cuts.slice(1, -1).some(c => Math.abs(a[ax] - c) < 1e-5 && Math.abs(b[ax] - c) < 1e-5)) continue; k.q4([...a, Z(...a)], [...b, Z(...b)], [...b, Z(...b) + th], [...a, Z(...a) + th], edge); } } return;
    }
    // hips and profiles measured from the eave inwards
    let inr = 0; if (convex(poly)) { let lo = 0, hi = 200; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; let q = poly; for (let j = 0; j < poly.length && q.length > 2; j++) { const a = poly[j], b = poly[(j + 1) % poly.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 1e-4) continue; q = clip(q, -(b[1] - a[1]) / l, (b[0] - a[0]) / l, ((b[1] - a[1]) * a[0] - (b[0] - a[0]) * a[1]) / l - m); } if (q.length > 2 && area(q) > 1e-6) lo = m; else hi = m; } inr = lo; }
    let prof; if (type === 'pyramid' || type === 'hip') { const s = R.slope ? Math.tan(R.slope * Math.PI / 180) : R.h / (inr || 1); prof = [[0, 0], [inr || R.in || 3, (inr || R.in || 3) * s]]; if (R.cut) prof = [[0, 0], [R.cut / s, R.cut], [inr, R.cut]]; }
    else if (type === 'mansard') { const c = R.curve || 0, i = R.in ?? 1.2; prof = []; const N = c ? 8 : 1; for (let j = 0; j <= N; j++) { const t = j / N; prof.push([i * t, R.h * (t + c * (Math.sin(t * Math.PI / 2) - t))]); } if (R.top) prof.push([inr || i * 2, R.h + R.top]); }
    else if (type === 'dome') { prof = []; for (let j = 0; j <= 10; j++) { const t = 1 - Math.cos(j / 10 * Math.PI / 2); prof.push([t * inr, R.h * Math.sqrt(Math.max(0, 1 - (1 - t) ** 2))]); } }
    else if (type === 'profile') prof = R.profile; else { k.warn.push('unknown roof ' + type); return; }
    if (over) { const s = R.flare ?? (prof[1][1] - prof[0][1]) / (prof[1][0] - prof[0][0]); prof = [[-over, -over * Math.min(s, 1.2)], ...prof]; }
    const Z = d => { let i = 1; while (i < prof.length - 1 && d > prof[i][0]) i++; const a = prof[i - 1], b = prof[i]; return top + a[1] + (b[1] - a[1]) * Math.min(1, (d - a[0]) / (b[0] - a[0] || 1)); }, last = prof[prof.length - 1], TO = R.deck ? k.opt({ mat: 'membrane', ...R.deck }) : O;
    if (convex(poly)) { const P = over ? offset(poly, over) : poly, E = poly.map((a, i) => { const b = poly[(i + 1) % poly.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return l < 1e-4 ? null : [-(b[1] - a[1]) / l, (b[0] - a[0]) / l, ((b[1] - a[1]) * a[0] - (b[0] - a[0]) * a[1]) / l]; }).filter(Boolean);
      E.forEach((e, i) => { let q = P; E.forEach((g, j) => { if (j !== i && q.length > 2) q = clip(q, g[0] - e[0], g[1] - e[1], g[2] - e[2]); }); if (q.length < 3) return; for (let s = 0; s + 1 < prof.length; s++) { if (prof[s + 1][0] - prof[s][0] < 1e-5) continue; let r = clip(q, e[0], e[1], e[2] - prof[s][0]); r = clip(r, -e[0], -e[1], prof[s + 1][0] - e[2]); if (r.length > 2) { const a = prof[s], b = prof[s + 1], g = (b[1] - a[1]) / (b[0] - a[0]); k.flat(r, (x, y) => top + a[1] + g * (e[0] * x + e[1] * y + e[2] - a[0]), O); } } const r = clip(q, e[0], e[1], e[2] - last[0]); if (r.length > 2 && area(r) > 1e-4 && last[0] < inr - 1e-3) k.flat(r, top + last[1], TO); });
    } else { if (type === 'hip' || type === 'pyramid') k.warn.push(`mass ${F.id}: hip roof on a concave outline; split it into rectangles or use profile/mansard`); const rg = prof.map(p => offset(poly, -p[0])); for (let s = 0; s + 1 < prof.length; s++) for (let i = 0; i < poly.length; i++) { const j = (i + 1) % poly.length; k.q4([...rg[s][i], top + prof[s][1]], [...rg[s][j], top + prof[s][1]], [...rg[s + 1][j], top + prof[s + 1][1]], [...rg[s + 1][i], top + prof[s + 1][1]], O); } k.flat(rg[rg.length - 1], top + last[1], TO); }
    if (over) { const z = top + prof[0][1]; k.sweep(poly, [[0, z - .16], [over, z - .16], [over, z + .02], [over - .02, z + .02]], edge); }
    if (R.hips) { /* copper rolls */ const c = R.hips === true ? { mat: 'copper' } : R.hips, rg = prof.map(p => offset(poly, -p[0])); for (let i = 0; i < poly.length; i++) for (let s = 0; s + 1 < prof.length; s++) k.beam([...rg[s][i], top + prof[s][1] + .03], [...rg[s + 1][i], top + prof[s + 1][1] + .03], c.w || .16, .1, c); }
  }
  /* ------- roof furniture ------- */
  dormer({ x, y, z, face, w = 1.4, h = 1.6, depth = 2, win, roof = 'gable', color = 'trim', roofColor, roofMat = 'shingle', mat = 'paint', rise, over = .12, wz = .12 }) {
    const k = this, d = { '+x': [1, 0], '-x': [-1, 0], '+y': [0, 1], '-y': [0, -1] }[face] || [Math.cos(face * Math.PI / 180), Math.sin(face * Math.PI / 180)], t = [-d[1], d[0]], P = (s, o) => [x + t[0] * s + d[0] * o, y + t[1] * s + d[1] * o], poly = [P(-w / 2, 0), P(w / 2, 0), P(w / 2, -depth), P(-w / 2, -depth)];
    const id = '_d' + Object.keys(k.M).length, r = rise ?? (roof === 'gable' ? w * .35 : roof === 'arch' ? w * .28 : .2), W = win ? k.win(win) : null, O = { color: roofColor ?? ('roof' in (k.S.colors || {}) ? 'roof' : undefined), mat: roofMat };
    const F = { id, poly, top: z + h, z0: z - .6, H: null, creases: null, wall: { mat, color }, faces: [] }; k.M[id] = F; for (let i = 0; i < 4; i++) F.faces.push(k.face(F, i)); const f = F.faces[0];
    k.wallFace(F, f, W ? { items: [{ win, u: w / 2, z: z + wz }] } : {}); k.wallFace(F, F.faces[1], {}); k.wallFace(F, F.faces[3], {});
    const T = z + h, N = roof === 'arch' ? 10 : 2, pr = []; for (let i = 0; i <= N; i++) { const s = i / N * 2 - 1; pr.push([s * (w / 2 + over), roof === 'gable' ? r * (1 - Math.abs(s)) : roof === 'arch' ? r * Math.sqrt(Math.max(0, 1 - s * s * .96)) : 0]); }
    const RO = k.opt(O), TO = k.opt({ mat, color }), at = (s, o, zz) => [...P(s, o), zz], sh = roof === 'shed' ? r : 0;
    for (let i = 0; i < N; i++) { const [a, ha] = pr[i], [b, hb] = pr[i + 1], u = .1; k.q4(at(a, over, T + ha + u), at(b, over, T + hb + u), at(b, -depth, T + hb + u + sh), at(a, -depth, T + ha + u + sh), RO); k.q4(at(a, over, T + ha - .02), at(b, over, T + hb - .02), at(b, over, T + hb + u), at(a, over, T + ha + u), TO); k.q4(at(a, 0, T - .01), at(b, 0, T - .01), at(b, 0, T + hb), at(a, 0, T + ha), TO); k.q4(at(b, over, T + hb - .02), at(a, over, T + ha - .02), at(a, -depth, T + ha - .02 + sh), at(b, -depth, T + hb - .02 + sh), TO); }
    for (const s of [-1, 1]) { const a = pr[s < 0 ? 0 : N], q = [at(a[0], over, T + a[1] - .02), at(a[0], -depth, T + a[1] - .02 + sh), at(a[0], -depth, T + a[1] + .1 + sh), at(a[0], over, T + a[1] + .1)]; if (s < 0) q.reverse(); k.q4(...q, TO); } return f;
  }
  chimney(x, y, z, dx, dy, h, { color, cap = '#8f887c', mat = 'brick', pots = 0, rot = 0 } = {}) { this.box(x, y, z, dx, dy, h, { mat, color, rot }); this.box(x, y, z + h - .32, dx + .12, dy + .12, .12, { mat, color, rot }); this.box(x, y, z + h, dx + .16, dy + .16, .12, { mat: 'concrete', color: cap, rot }); for (let i = 0; i < pots; i++) this.cyl(x + (dx > dy ? (i - (pots - 1) / 2) * dx / pots : 0), y + (dx > dy ? 0 : (i - (pots - 1) / 2) * dy / pots), z + h + .12, .12, .4, { mat: 'brick', color: '#9a5a40', seg: 10 }); }
  cupola({ x, y, z, w = 1.5, h = 2, sides = 4, roof = 'cone', rh, color = 'trim', roofColor, roofMat = 'copper', win, vane, base = .5 }) { const n = sides, r = w / 2 / Math.cos(Math.PI / n), P = []; for (let i = 0; i < n; i++) { const a = (i + .5) / n * Math.PI * 2; P.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } const id = '_c' + Object.keys(this.M).length; if (base) this.prism(offset(P, .15), z, z + base, { mat: 'paint', color }); const q = w * Math.tan(Math.PI / n) * .62; this.mass({ id, poly: P, z0: z, top: z + h, wall: { mat: 'paint', color }, cornice: { h: .25, out: .2, color, mat: 'paint' }, roof: { type: 'none' }, faces: { all: { rows: [{ win: win || { w: q, h: (h - base) * .62, type: 'louver', shape: 'arch', frame: color, sill: false }, z: z + base + (h - base) * .12, n: 1 }] } } }); const H = rh ?? w * .8, ro = { mat: roofMat, color: roofColor, seg: n < 7 ? n : 24, phase: Math.PI / n }, R = r + .12; this.lathe(x, y, z + h, roof === 'cone' ? [[R, 0], [0, H]] : roof === 'dome' ? Array.from({ length: 9 }, (_, i) => [R * Math.cos(i / 8 * Math.PI / 2), H * Math.sin(i / 8 * Math.PI / 2)]) : [[R, 0], [R * .98, H * .15], [R * .8, H * .32], [R * .45, H * .5], [R * .2, H * .68], [R * .08, H * .85], [0, H]], ro); if (vane) { this.cyl(x, y, z + h + H - .1, .025, 1.2, { mat: 'metal', color: '#222', seg: 6 }); this.sphere(x, y, z + h + H + .15, .1, { mat: 'metal', color: '#b08d3c' }); this.box(x, y, z + h + H + .8, .7, .03, .16, { mat: 'metal', color: '#222' }); } }
  flagpole(x, y, z, h, { flag, color = '#ecebe6' } = {}) { this.cyl(x, y, z, .06, h, { mat: 'paint', color, r2: .035, seg: 8 }); this.sphere(x, y, z + h, .09, { mat: 'metal', color: '#c8a64a', seg: 10 }); if (flag) { const c = this.opt({ mat: 'paint', color: flag === true ? '#b5121b' : flag }), N = 10, w = 2.4, H = 1.25, p = (i, j) => [x + i / N * w, y + Math.sin(i / N * 7) * .16 * i / N, z + h - .15 - j * H - (i / N) ** 2 * .35]; for (let i = 0; i < N; i++) { this.q4(p(i, 1), p(i + 1, 1), p(i + 1, 0), p(i, 0), c); this.q4(p(i, 0), p(i + 1, 0), p(i + 1, 1), p(i, 1), c); } } }
  vent(x, y, z, s = .4) { this.cyl(x, y, z, s * .4, s, { mat: 'metal', seg: 10 }); this.cyl(x, y, z + s, s * .62, s * .3, { mat: 'metal', seg: 10, r2: s * .3 }); }
  hvac(x, y, z, dx, dy, dz, o = {}) { this.box(x, y, z, dx, dy, dz, { mat: 'panel', color: '#a3a5a4', ...o }); this.box(x, y, z + dz * .25, dx + .04, dy * .8, dz * .5, { mat: 'louver', color: '#83878a', ...o }); if (dx > 2 && dy > 2) for (const s of [-1, 1]) this.cyl(x + s * dx / 4, y, z + dz, Math.min(dx / 5, dy / 3), .18, { mat: 'metal', color: '#6f7375', seg: 16 }); }
}

/* ---------- materials ---------- */
const N3 = `float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.15;}
vec3 skyR(vec3 R){vec3 s=mix(vec3(.62,.69,.75),vec3(.20,.36,.62),smoothstep(0.,.6,R.y));float tr=smoothstep(-.03,.03,R.y-.10-.12*(fbm(vec2(atan(R.z,R.x)*9.,1.))-.4));return mix(vec3(.10,.125,.085),s,tr);}`;
export async function kitTextures(url, mobile) {
  const load = async (u, srgb) => { const b = await createImageBitmap(await (await fetch(u)).blob(), { colorSpaceConversion: 'none' }), S = b.width, n = b.height / S, d = mobile ? 512 : S, c = new OffscreenCanvas(d, d * n), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(b, 0, 0, d, d * n); const t = new THREE.DataArrayTexture(new Uint8Array(g.getImageData(0, 0, d, d * n).data.buffer), d, d, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = mobile ? 2 : 8; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true; return t; };
  const [a, b] = await Promise.all([load(url + 'wall.webp', true), load(url + 'wallnor.webp', false)]); return { a, b };
}
// per material: texture layer (-1 none), size in metres, normal strength, roughness, metalness
const TB = { brick: [0, .98, 1, .92, 0], rubble: [1, 2.5, 1.2, .95, 0], stone: [2, 3, 1, .92, 0], concrete: [3, 2.7, .6, .9, 0], ashlar: [4, 2.5, .35, .88, 0], stucco: [4, 1.4, .8, .95, 0], shingle: [5, 5, 1.1, .95, 0], slate: [6, 3, 1, .7, 0], gravel: [7, 2, .8, 1, 0], membrane: [4, 2.5, .3, .85, 0], siding: [-1, 1, 0, .6, 0], sidingv: [-1, 1, 0, .6, 0], metal: [-1, 1, 0, .42, .55], panel: [-1, 1, 0, .5, 0], paint: [-1, 1, 0, .55, 0], wood: [-1, 1, 0, .7, 0], copper: [4, 2, .2, .6, .15], block: [-1, 1, 0, .93, 0], dark: [-1, 1, 0, 1, 0], louver: [-1, 1, 0, .5, .2], seam: [-1, 1, 0, .6, .1], coursed: [2, 2.2, .7, .94, 0] };
export function kitMaterials(tex, uni) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true }), arr = i => `float[${MATS.length}](${MATS.map(n => TB[n][i].toFixed(3)).join(',')})`;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, uni, { tA: { value: tex.a }, tN: { value: tex.b } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aM;flat varying int vM;varying vec3 vW,vNw;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=int(aM+.5);vW=position;vNw=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      precision highp sampler2DArray;flat varying int vM;varying vec3 vW,vNw;uniform float uSnow;uniform sampler2DArray tA,tN;${N3}
      const float LY[${MATS.length}]=${arr(0)};const float SZ[${MATS.length}]=${arr(1)};const float NS[${MATS.length}]=${arr(2)};const float RO[${MATS.length}]=${arr(3)};const float ME[${MATS.length}]=${arr(4)};
      vec3 kT,kB,kN;vec3 kNor;float kSnow;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      kN=normalize(vNw);bool fl=abs(kN.y)>.93;kT=fl?vec3(1,0,0):normalize(vec3(kN.z,0.,-kN.x));kB=fl?vec3(0,0,-1):cross(kN,kT);vec2 uv=vec2(dot(vW,kT),fl?-vW.z:dot(vW,kB));
      vec3 c=diffuseColor.rgb;vec2 dn=vec2(0.);float px=max(fwidth(uv.x),fwidth(uv.y)),big=fbm(uv*.23+3.),mid=fbm(uv*1.3);int M=vM;
      if(LY[M]>=0.){vec3 q=vec3(uv/SZ[M],LY[M]);q.y=-q.y;vec3 t=texture(tA,q).rgb/.32;vec3 n=texture(tN,q).xyz*2.-1.;t=mix(vec3(1.),t,M==0?.85:M==4||M==5||M==16?.55:M==3?.6:.8);c*=t;dn=n.xy*NS[M];if(M==0)c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.78)*1.25;
        c*=(.86+.28*big)*(.93+.14*mid);
        if(M==21){float rh=.27,ry=uv.y/rh+.35*sin(floor(uv.y/1.35)*2.4),r=floor(ry);vec2 b=vec2(uv.x/(.42+.22*h21(vec2(r,2.)))+h21(vec2(r,7.))*9.,ry),id=floor(b),f=fract(b);float sp=step(.62,h21(id+4.));if(sp>.5){f.x=fract(f.x*2.);id.x+=.5*step(.5,fract(b.x));}
          float w=.5/(sp+1.),e=min(min(f.x,1.-f.x)*w,min(f.y,1.-f.y)*rh),k=1.-smoothstep(.03,.12,px),h=h21(id*1.7);vec3 st=mix(vec3(.70,.70,.74),vec3(1.32,1.22,1.06),h);if(h21(id+9.)>.86)st*=.68;c*=mix(vec3(1.),st,k);c*=mix(1.,.62+.38*smoothstep(.006,.022,e),k);dn+=vec2(f.x<.5?-1.:1.,f.y<.5?-1.:1.)*.28*(1.-smoothstep(.0,.03,e))*k;}}
      else if(M==10||M==11){float a=(M==10?uv.y:uv.x)/(M==10?.125:.25),f=fract(a),k=1.-smoothstep(.02,.07,px);c*=.95+.1*mid;c*=mix(1.,M==10?.72+.28*smoothstep(0.,.14,f):.8+.2*smoothstep(0.,.08,abs(f-.5)),k);if(M==10)dn.y=-.22*k;}
      else if(M==13||M==17){vec2 g=M==13?vec2(1.5,1.2):vec2(.4,.2);vec2 b=uv/g;if(M==17)b.x+=.5*mod(floor(b.y),2.);vec2 f=abs(fract(b)-.5)*g;float e=min(g.x*.5-f.x,g.y*.5-f.y),k=1.-smoothstep(.03,.12,px);c*=mix(1.,.55+.45*smoothstep(.004,.014,e),k)*(.94+.12*big);if(M==17)c*=mix(1.,.9+.2*h21(floor(b)),k);}
      else if(M==15){c*=.75+.5*vn(vec2(uv.x*3.+vn(uv*2.),uv.y*40.))*.6+.1*mid;}
      else if(M==19){float f=fract(uv.y/.11),k=1.-smoothstep(.02,.07,px);c*=mix(.6,mix(.25,1.,smoothstep(.0,.8,f)),k);dn.y=.5*k;}
      else if(M==20){float f=fract(uv.x/.45),k=1.-smoothstep(.03,.12,px),e=smoothstep(.0,.06,abs(f-.5));c*=mix(1.,.7+.3*e,k)*(.93+.14*big);}
      else if(M!=18)c*=.94+.10*mid;
      if(!fl&&M!=18){float st=fbm(vec2(uv.x*1.7,uv.y*.12));c*=1.-.14*smoothstep(.5,.8,st);} // rain streaks
      kNor=normalize(kN+(kT*dn.x+kB*dn.y)*(1.-smoothstep(.05,.3,px)));
      kSnow=uSnow*smoothstep(.5,.8,kN.y)*smoothstep(.12,.32,fbm(vW.xz*.8)+kN.y*.1);c=mix(c,vec3(.84,.88,.93),kSnow);
      diffuseColor.rgb=c;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(RO[vM],.8,kSnow);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=ME[vM]*(1.-kSnow);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif(LY[vM]>=0.||vM==10||vM==19){vec3 q=normalize((viewMatrix*vec4(kNor,0.)).xyz);normal=normalize(mix(q,normal,kSnow));}')
      .replace('#include <opaque_fragment>', `if(ME[vM]>.05||RO[vM]<.6){vec3 V=normalize(vViewPosition),R=inverseTransformDirection(reflect(-V,normal),viewMatrix);float f=ME[vM]*.55+.30*pow(1.-clamp(dot(V,normal),0.,1.),5.);outgoingLight+=f*skyR(R)*mix(vec3(1.),diffuseColor.rgb,ME[vM]);}
      #include <opaque_fragment>`);
  };
  const g = new THREE.MeshStandardMaterial({ roughness: .06 });
  g.onBeforeCompile = s => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aW,aB,aT;attribute vec3 aC;varying vec4 vWn;flat varying vec4 vB,vT;flat varying vec3 vC;varying vec3 vP,vNw;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWn=aW;vB=aB;vT=aT;vC=aC;vP=position;vNw=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vWn;flat varying vec4 vB,vT;flat varying vec3 vC;varying vec3 vP,vNw;${N3} float kG;vec3 kI;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec2 p=vWn.xy,S=vWn.zw;int K=int(floor(vT.w));float lit=fract(vT.w),sd=vB.w,px=max(fwidth(p.x),fwidth(p.y))*.7+.0005,bw=vB.z*.5,fr=.055;
      vec2 cell=S/vB.xy;float hy=S.y-S.x*.5,e;
      if(K==2&&p.y>hy){vec2 q=p-vec2(S.x*.5,hy);float r=length(q);e=S.x*.5-r;float a=atan(q.y,q.x)/3.14159*max(3.,vB.x+1.);e=min(e-fr,min(abs(fract(a+.5)-.5)*3.14159/max(3.,vB.x+1.)*r-bw,abs(r-S.x*.2)-bw));if(r<S.x*.2-bw)e=max(e,r*.0+.05);}
      else if(K==3){vec2 q=p-S*.5;e=S.x*.5-length(q)-fr;if(vB.x>1.5)e=min(e,min(abs(q.x),abs(q.y))-bw);}
      else{vec2 f=p/cell,d=abs(f-floor(f+.5))*cell;vec2 b=min(p,S-p);if(K==2){b.y=p.y;d.y=abs(p.y-hy*floor(p.y/hy*max(1.,vB.y-1.)+.5)/max(1.,vB.y-1.));}e=min(b.x,b.y)-fr;if(vB.x>1.5)e=min(e,d.x-bw);if(vB.y>1.5)e=min(e,d.y-bw);if(K==1)e=min(e,abs(p.y-S.y*.5)-.035);}
      float bar=1.-smoothstep(-px,px,e);if(px>.12)bar=clamp(bar,0.,.45);
      // a room behind the pane
      vec3 N=normalize(vNw),T=vec3(N.z,0.,-N.x),V=normalize(vP-cameraPosition);vec3 rd=vec3(dot(V,T),V.y,-dot(V,N));float W=max(2.6,S.x+.5),D=4.5,H=max(2.8,S.y+.5);vec3 ro=vec3(p.x+(W-S.x)*.5,p.y+.35,0.);ro.y=mod(ro.y,H);ro.x=mod(ro.x,W);
      vec3 inv=1./(abs(rd)+1e-4),t3=vec3((rd.x>0.?W-ro.x:ro.x)*inv.x,(rd.y>0.?H-ro.y:ro.y)*inv.y,D*inv.z);float t=min(t3.x,min(t3.y,t3.z));vec3 h=ro+rd*t;
      vec3 room=mix(vec3(.50,.47,.41),vec3(.40,.44,.46),h21(vec2(sd,3.)));vec3 ic=t==t3.y?(rd.y>0.?vec3(.62)+1.1*step(.8,fract(h.x*.55))*step(.3,fract(h.z*.5)):vec3(.20,.17,.14)):room*(t==t3.z?.55+.35*step(.72,fract(h.x*.31+sd))*step(h.y,2.1):.8);
      ic*=.30*exp(-h.z*.26)+lit*.9;float sh=h21(vec2(sd,9.));float bl=step(.52,sh)*smoothstep(-px,px,p.y-S.y*(1.-(sh-.5)*1.25));if(K==4)bl=0.;
      vec3 cur=vec3(.60,.58,.52)*(.8+.2*smoothstep(.2,.5,fract(p.y/.05)))*(.62+.38*smoothstep(0.,.25,S.y-p.y));ic=mix(ic,cur*.55,bl);
      kI=ic*mix(vec3(1.),vT.rgb*2.2,.6)*(1.-bar);if(K==4)kI=vT.rgb*.22*(1.-bar);kG=1.-bar;
      diffuseColor.rgb=mix(K==4?vT.rgb*.5:vec3(.02),vC,bar);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.5,.06,kG);')
      .replace('#include <opaque_fragment>', `{vec3 V=normalize(vViewPosition);vec3 wob=(vec3(vn(vP.xy*2.+vP.z),vn(vP.zy*2.+5.),0.)-.5)*.02;vec3 R=inverseTransformDirection(reflect(-V,normalize(normal+wob)),viewMatrix);float f=.13+.87*pow(1.-clamp(dot(V,normal),0.,1.),4.5);outgoingLight+=kG*(f*skyR(R)*1.15+kI*(1.-f)*1.1);}
      #include <opaque_fragment>`);
  };
  return { solid: m, glass: g };
}

const textMat = new Map();
function textMesh(t, W) {
  const c = document.createElement('canvas'), g = c.getContext('2d'); g.font = t.font; const w = Math.ceil(g.measureText(t.s).width) + 12, h = 120; c.width = w; c.height = h; g.font = t.font; g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText(t.s, 6, h / 2 + 4); const x = new THREE.CanvasTexture(c); x.anisotropy = 8;
  const H = t.h / .74 * 1.2, L = t.w ? t.w * w / (w - 12) : w / h * H, s = t.align === 'left' ? 0 : t.align === 'right' ? -L : -L / 2, P = (u, v) => { let a = s + u * L, b = v * H - H * .14; if (t.rot) [a, b] = [-t.rot * b, t.rot * a]; return W([t.a[0] + t.t[0] * a, t.a[1] + t.t[1] * a, t.a[2] + b]); };   // rot 1: reads upwards, -1: downwards
  const q = new THREE.BufferGeometry(), v = [P(0, 0), P(1, 0), P(1, 1), P(0, 1)]; q.setAttribute('position', new THREE.Float32BufferAttribute(v.flat(), 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); q.setIndex([0, 1, 2, 0, 2, 3]); q.computeVertexNormals();
  const m = new THREE.Mesh(q, new THREE.MeshStandardMaterial({ map: x, transparent: true, color: new THREE.Color(...t.color), roughness: .5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.receiveShadow = true; return m;
}

/* place = [idx, cx, cy, angle, base, footprint...] ; ground(E, N) gives terrain height */
export function buildKit(spec, place, groundEN, mats) {
  const [idx, cx, cy, ang, base, ...fp] = place, a = ang * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), foot = []; for (let i = 0; i < fp.length; i += 2) foot.push([fp[i], fp[i + 1]]);
  const EN = (x, y) => [cx + x * co - y * si, cy + x * si + y * co], W = p => { const [e, n] = EN(p[0], p[1]); return [e, p[2] + base, -n]; }, k = new Kit(spec, foot, (x, y) => groundEN(...EN(x, y)) - base);
  for (const m of spec.masses || []) k.mass(m); spec.extra?.(k);
  const G = new THREE.Group(); G.name = spec.name || String(idx); const F = (a, n) => new THREE.Float32BufferAttribute(a, n), geo = B => { const g = new THREE.BufferGeometry(), p = new Float32Array(B.p.length), n = new Float32Array(B.p.length); for (let i = 0; i < p.length; i += 3) { const [x, y, z] = B.p.slice(i, i + 3), [u, v, w] = B.n.slice(i, i + 3); p[i] = cx + x * co - y * si; p[i + 1] = z + base; p[i + 2] = -(cy + x * si + y * co); n[i] = u * co - v * si; n[i + 1] = w; n[i + 2] = -(u * si + v * co); } g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); return g; };
  for (const [n, B] of [['main', k.main], ['fine', k.fine]]) if (B.p.length) { const g = geo(B); g.setAttribute('color', F(B.c, 3)); g.setAttribute('aM', F(B.m, 1)); const m = new THREE.Mesh(g, mats.solid); m.name = n; m.castShadow = n === 'main'; m.receiveShadow = true; G.add(m); if (n === 'fine') G.userData.fine = m; }
  if (k.gl.p.length) { const g = geo(k.gl); g.setAttribute('aW', F(k.gl.w, 4)); g.setAttribute('aB', F(k.gl.b, 4)); g.setAttribute('aC', F(k.gl.c, 3)); g.setAttribute('aT', F(k.gl.t, 4)); const m = new THREE.Mesh(g, mats.glass); m.name = 'glass'; m.receiveShadow = true; G.add(m); }
  for (const t of k.texts) G.add(textMesh(t, W));
  G.userData.doors = k.doors.map(d => { const [e, h, z] = W(d.p); return { x: e, n: -z, y: h, ox: d.o[0] * co - d.o[1] * si, on: d.o[0] * si + d.o[1] * co, w: d.w, h: d.h, g: d.g }; }); G.userData.names = k.texts.map(t => { const [e, , z] = W(t.a); return [e, -z, t.s]; }); G.userData.warn = k.warn; G.userData.c = [cx, cy]; G.userData.r = Math.max(...foot.map(p => Math.hypot(...p))); G.userData.tris = (k.main.p.length + k.fine.p.length + k.gl.p.length) / 9; return G;
}

export async function loadBuildings(D, T, scene, uni, mobile, breathe = () => {}) {
  let ix; try { ix = await (await fetch('b/index.json')).json(); } catch { return []; }
  const [tex, mods] = await Promise.all([kitTextures('tex/', mobile), Promise.all(Object.entries(ix).map(async ([s, p]) => { try { return [s, p, (await import(`./b/${s}.js`)).default]; } catch (e) { console.error(s, e); return null; } }))]);
  const mats = kitMaterials(tex, uni), out = [];
  for (const m of mods) { if (!m) continue; const [slug, place, spec] = m; try { const g = buildKit(spec, place, (e, n) => T.at(e, n), mats); g.userData.slug = slug; scene.add(g); out.push(g); for (const i of [place[0], ...(spec.also || [])]) if (D.b[i]) D.b[i].kit = true; if (D.b[place[0]]) D.b[place[0]].slug = slug; } catch (e) { console.error(slug, e); } await breathe(); }
  out.lod = (x, n) => { for (const g of out) { const u = g.userData, d = Math.hypot(u.c[0] - x, u.c[1] - n) - u.r, near = d < (mobile ? 45 : 110); for (const c of g.children) if (c.name === 'fine' || !c.name) c.visible = near; } };
  return out;
}
