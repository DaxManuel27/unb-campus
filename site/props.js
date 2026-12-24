// Lamps, benches, signs, fences, walls, steps, hedges, wires and the porches of the houses around campus.
import * as THREE from 'three';
import { MATS } from './kit.js';
import { Bag, hash, U } from './world.js';

const col = h => new THREE.Color(h), MI = Object.fromEntries(MATS.map((m, i) => [m, i]));
/* ---------- small models: y up, x along, z = front ---------- */
class Mold {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = []; this.mat('paint', '#ffffff'); }
  mat(m, c) { this.k = MI[m]; this.q = col(c); return this; }
  v(P, N) { this.p.push(...P); this.n.push(...N); this.c.push(this.q.r, this.q.g, this.q.b); this.m.push(this.k); }
  tri(a, b, c, na, nb = na, nc = na) { this.v(a, na); this.v(b, nb); this.v(c, nc); }
  quad(a, b, c, d, n) { n ||= nrm(a, b, c); this.tri(a, b, c, n); this.tri(a, c, d, n); return this; }
  box(x, y, z, dx, dy, dz) {
    const a = x - dx / 2, b = x + dx / 2, c = y, d = y + dy, e = z - dz / 2, f = z + dz / 2;
    this.quad([a, c, f], [b, c, f], [b, d, f], [a, d, f]); this.quad([b, c, e], [a, c, e], [a, d, e], [b, d, e]); this.quad([b, c, f], [b, c, e], [b, d, e], [b, d, f]); this.quad([a, c, e], [a, c, f], [a, d, f], [a, d, e]); this.quad([a, d, f], [b, d, f], [b, d, e], [a, d, e]); return this;
  }
  lathe(x, y, z, pr, seg = 8, flat = false, turn = 0) {   // pr = [[radius, height], ...] going up
    for (let i = 0; i + 1 < pr.length; i++) { const [r0, h0] = pr[i], [r1, h1] = pr[i + 1], l = Math.hypot(h1 - h0, r0 - r1) || 1, ny = (r0 - r1) / l, nr = (h1 - h0) / l;
      for (let k = 0; k < seg; k++) { const a = turn + k / seg * 6.28319, b = turn + (k + 1) / seg * 6.28319, P = (r, h, t) => [x + Math.cos(t) * r, y + h, z - Math.sin(t) * r], N = t => [Math.cos(t) * nr, ny, -Math.sin(t) * nr], m = (a + b) / 2, na = N(flat ? m : a), nb = N(flat ? m : b); if (r0 > 1e-4) this.tri(P(r0, h0, a), P(r0, h0, b), P(r1, h1, b), na, nb, nb); if (r1 > 1e-4) this.tri(P(r0, h0, a), P(r1, h1, b), P(r1, h1, a), na, nb, na); } }
    return this;
  }
  bar(a, b, r, seg = 5) {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), u = new THREE.Vector3().crossVectors(d, Math.abs(d.y) > .9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).normalize(), w = new THREE.Vector3().crossVectors(d, u);
    for (let k = 0; k < seg; k++) { const N = t => { const c = Math.cos(t), s = Math.sin(t); return [u.x * c + w.x * s, u.y * c + w.y * s, u.z * c + w.z * s]; }, na = N(k / seg * 6.28319), nb = N((k + 1) / seg * 6.28319), P = (q, n) => [q[0] + n[0] * r, q[1] + n[1] * r, q[2] + n[2] * r]; this.tri(P(a, na), P(a, nb), P(b, nb), na, nb, nb); this.tri(P(a, na), P(b, nb), P(b, na), na, nb, na); }
    return this;
  }
  path(pts, r, seg) { for (let i = 0; i + 1 < pts.length; i++) this.bar(pts[i], pts[i + 1], r, seg); return this; }
  geo() { const g = new THREE.BufferGeometry(), F = (a, k) => new THREE.Float32BufferAttribute(a, k); g.setAttribute('position', F(this.p, 3)); g.setAttribute('normal', F(this.n, 3)); g.setAttribute('color', F(this.c, 3)); g.setAttribute('aM', F(this.m, 1)); return g; }
}
const nrm = (a, b, c) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; return n.map(q => q / l); };

const BLK = '#1b1c1e';
function lampGeo() {                         // the campus standard: black pole and six-sided lantern on a white concrete foot
  const g = new Mold(); g.mat('concrete', '#d3cfc4').lathe(0, -.5, 0, [[.27, 0], [.26, 1.0], [.235, 1.04], [0, 1.045]], 14);
  g.mat('paint', BLK).lathe(0, .54, 0, [[.19, 0], [.19, .06], [.15, .10], [.135, .16], [.12, .62], [.125, .66], [.085, .74], [.08, .80], [.062, .86], [.052, 2.75], [.075, 2.78], [.075, 2.83], [.05, 2.86], [.055, 2.93], [.13, 3.0], [.15, 3.03], [0, 3.031]], 10);
  g.mat('paint', '#f1ecdc').lathe(0, 3.57, 0, [[.125, 0], [.205, .40]], 6, true);
  g.mat('paint', BLK); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28319, c = Math.cos(a), s = -Math.sin(a); g.bar([c * .132, 3.55, s * .132], [c * .215, 3.99, s * .215], .012, 4); }
  g.lathe(0, 3.97, 0, [[.215, 0], [.25, .01], [.25, .035], [.15, .16], [.06, .25], [.045, .28], [.05, .31], [.02, .35], [.012, .45], [0, .5]], 6, true); return g.geo();
}
function benchGeo() {                        // black steel strap bench on a concrete pad
  const g = new Mold(); g.mat('concrete', '#a8a295').box(0, -.12, .05, 2.3, .15, 1.15); g.mat('paint', '#202224');
  for (const x of [-.88, .88]) { g.path([[x, .03, .33], [x, .30, .25], [x, .44, .27], [x, .64, .25], [x, .67, .10], [x, .66, -.22]], .02, 4); g.path([[x, .03, -.36], [x, .32, -.18], [x, .44, -.17], [x, .88, -.34]], .02, 4); g.bar([x, .42, .27], [x, .42, -.17], .018, 4); }
  for (let i = 0; i < 24; i++) { const x = -.86 + i * 1.72 / 23; g.quad([x - .02, .44, .27], [x + .02, .44, .27], [x + .02, .43, -.13], [x - .02, .43, -.13], [0, 1, 0]); g.quad([x - .02, .43, -.13], [x + .02, .43, -.13], [x + .02, .86, -.33], [x - .02, .86, -.33], [0, .42, .9]); g.quad([x + .02, .43, -.14], [x - .02, .43, -.14], [x - .02, .86, -.34], [x + .02, .86, -.34], [0, -.42, -.9]); }
  g.bar([-.88, .44, .28], [.88, .44, .28], .018, 4); g.bar([-.88, .87, -.335], [.88, .87, -.335], .022, 4); g.bar([-.88, .43, -.14], [.88, .43, -.14], .015, 4); return g.geo();
}
function binGeo() { const g = new Mold(); g.mat('concrete', '#a8a295').box(0, -.1, 0, .8, .13, .8); g.mat('paint', '#25282a').lathe(0, .06, 0, [[.25, 0], [.29, .03], [.29, .78], [.31, .80], [.31, .84], [.2, .9], [.13, .9], [.13, .78], [0, .77]], 16); for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283; g.bar([Math.cos(a) * .3, .12, Math.sin(a) * .3], [Math.cos(a) * .3, .82, Math.sin(a) * .3], .012, 3); } return g.geo(); }
function rackGeo() { const g = new Mold(); g.mat('metal', '#a9adaf'); for (let k = -2; k <= 2; k++) { const x = k * .75, p = [[x, -.05, -.38], [x, .62, -.38]]; for (let i = 1; i < 6; i++) { const a = Math.PI * (1 - i / 6); p.push([x, .62 + Math.sin(a) * .22, Math.cos(a) * .38]); } p.push([x, .62, .38], [x, -.05, .38]); g.path(p, .024, 6); g.lathe(x, 0, -.38, [[.07, 0], [.07, .012], [0, .013]], 8); g.lathe(x, 0, .38, [[.07, 0], [.07, .012], [0, .013]], 8); } return g.geo(); }
function lightGeo() { const g = new Mold(); g.mat('concrete', '#b8b3a8').lathe(0, -.4, 0, [[.3, 0], [.3, 1], [0, 1.01]], 12); g.mat('metal', '#9a9ea0').lathe(0, .6, 0, [[.14, 0], [.13, .05], [.10, .1], [.065, 9.2], [0, 9.25]], 8); g.path([[0, 9.5, 0], [.5, 9.95, 0], [1.4, 10.1, 0]], .035, 5); g.mat('paint', '#8f9395').box(1.65, 10.03, 0, .62, .11, .26); g.mat('paint', '#e9e6da').box(1.68, 10.0, 0, .42, .03, .2); return g.geo(); }
function poleGeo() { const g = new Mold(); g.mat('wood', '#6f6254').lathe(0, -.4, 0, [[.17, 0], [.115, 11.1], [0, 11.12]], 9); g.box(0, 9.75, 0, .1, .12, 2.3); g.mat('paint', '#5b625f'); for (const z of [-1.05, -.45, .45, 1.05]) g.lathe(0, 9.87, z, [[.03, 0], [.05, .06], [.02, .14], [0, .15]], 6); g.mat('metal', '#8c9192').lathe(.32, 8.1, 0, [[.05, 0], [.22, .05], [.22, .85], [.1, .95], [0, .96]], 10); return g.geo(); }
function postSign(red) {                     // stop sign, or a bus stop flag
  const g = new Mold(); g.mat('metal', '#a4a8aa').box(0, -.3, 0, .045, 2.9, .035);
  if (red) { const o = [], R = .38; for (let k = 0; k < 8; k++) { const a = (k + .5) / 8 * 6.28319; o.push([Math.cos(a), Math.sin(a)]); } for (const [r, z, c] of [[R, .025, '#e9e7e2'], [R * .93, .029, '#b01a1f']]) { g.mat('paint', c); for (let k = 0; k < 8; k++) { const a = o[k], b = o[(k + 1) % 8]; g.tri([0, 2.25, z], [a[0] * r, 2.25 + a[1] * r, z], [b[0] * r, 2.25 + b[1] * r, z], [0, 0, 1]); } } g.mat('metal', '#a9adaf'); for (let k = 0; k < 8; k++) { const a = o[k], b = o[(k + 1) % 8]; g.tri([0, 2.25, .02], [b[0] * R, 2.25 + b[1] * R, .02], [a[0] * R, 2.25 + a[1] * R, .02], [0, 0, -1]); }
    g.mat('paint', '#f3f1ec'); const s = (x, y, w, h) => g.box(x, y, .03, w, h, .003); for (const [x, L] of [[-.2, 'S'], [-.068, 'T'], [.068, 'O'], [.2, 'P']]) { const t = .025, w = .1, h = .2, y = 2.15; if (L === 'S') { for (const q of [0, .0875, .175]) s(x, y + q, w, t); s(x - w / 2 + t / 2, y + .1, t, .1); s(x + w / 2 - t / 2, y, t, .1); } if (L === 'T') { s(x, y, t, h); s(x, y + h - t, w, t); } if (L === 'O') { s(x - w / 2 + t / 2, y, t, h); s(x + w / 2 - t / 2, y, t, h); s(x, y, w, t); s(x, y + h - t, w, t); } if (L === 'P') { s(x - w / 2 + t / 2, y, t, h); s(x + w / 2 - t / 2, y + .09, t, .11); s(x, y + h - t, w, t); s(x, y + .088, w, t); } } }
  else { g.mat('paint', '#1f4e8c').box(.22, 1.95, 0, .42, .58, .02); g.mat('paint', '#f3f1ec'); for (const z of [.012, -.012]) { g.box(.22, 2.14, z, .26, .2, .004); g.box(.22, 2.0, z, .3, .05, .004); } }
  return g.geo();
}
function shelterGeo() {                      // glass bus shelter, 4 x 1.6 x 2.6 m, dark frame
  const g = new Mold(); g.mat('concrete', '#a8a295').box(0, -.15, 0, 4.6, .19, 2.2); g.mat('metal', '#33373a'); for (const x of [-2, -.67, .67, 2]) g.box(x, .04, -.8, .07, 2.4, .07); for (const x of [-2, 2]) g.box(x, .04, .6, .07, 2.4, .07);
  for (const y of [.12, 2.3]) { g.box(0, y, -.8, 4, .06, .06); for (const x of [-2, 2]) g.box(x, y, -.1, .06, .06, 1.4); } g.box(0, 2.42, -.05, 4.4, .12, 1.9); g.mat('wood', '#7a5b3c').box(0, .46, -.55, 2.4, .05, .35); g.mat('metal', '#33373a').box(-.9, .04, -.55, .05, .42, .3).box(.9, .04, -.55, .05, .42, .3); return g.geo();
}

/* ---------- fences: posts, rails and a see-through mesh ---------- */
function linkMaterial() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.strokeStyle = '#fff'; g.lineWidth = 5; for (const o of [-128, 0, 128]) { g.beginPath(); g.moveTo(o - 4, -4); g.lineTo(o + 132, 132); g.moveTo(o + 132, -4); g.lineTo(o - 4, 132); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return new THREE.MeshStandardMaterial({ color: 0x9aa0a0, alphaMap: t, transparent: true, depthWrite: false, side: 2, roughness: .6 });
}
const nearest = (L, x, n) => {               // closest point on a list of polylines
  let b = 1e9, r = null; for (const l of L) for (let i = 0; i + 3 < l.length; i += 2) { const ax = l[i] * U, an = l[i + 1] * U; if (Math.abs(ax - x) > 160 || Math.abs(an - n) > 160) continue; const dx = l[i + 2] * U - ax, dn = l[i + 3] * U - an, t = Math.max(0, Math.min(1, ((x - ax) * dx + (n - an) * dn) / (dx * dx + dn * dn || 1))), X = ax + dx * t, N = an + dn * t, d = Math.hypot(X - x, N - n); if (d < b) { b = d; r = { x: X, n: N, d, a: Math.atan2(dn, dx) }; } } return r; };

export function furniture(D, T, scene, o = {}) {
  const b = new Bag(), at = (x, n) => T.at(x, n), solid = o.solid || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 }), leaf = o.leaf || solid, rk = i => MI[i], roads = D.road.map(r => r.slice(2)); D.props = [];
  const list = (a, f) => { const l = []; for (let i = 0; i < a.length; i += 2) l.push(f(a[i] * U, a[i + 1] * U, i / 2)); return l.filter(Boolean); };
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  const put = (geo, l, far, mat = solid) => {
    const by = new Map(); for (const q of l) { const k = Math.floor(q[0] / 220) + ',' + Math.floor(q[1] / 220); (by.get(k) || by.set(k, []).get(k)).push(q); }
    for (const c of by.values()) { const m = new THREE.InstancedMesh(geo, mat, c.length); let x = 0, n = 0; c.forEach(([X, N, a], i) => { x += X / c.length; n += N / c.length; M4.compose(new THREE.Vector3(X, at(X, N), -N), Q.setFromAxisAngle(up, a), new THREE.Vector3(1, 1, 1)); m.setMatrixAt(i, M4); }); m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); scene.add(m); D.props.push({ m, x, n, far: far + m.boundingSphere.radius }); }
  };
  put(lampGeo(), list(D.lamp, (x, n, i) => [x, n, hash(i) * 6]), 420); put(benchGeo(), list(D.bench, (x, n, i) => { const p = nearest(D.path, x, n); return [x, n, p && p.d < 12 && p.d > .3 ? Math.atan2(p.n - n, p.x - x) + Math.PI / 2 : hash(i) * 6.28]; }), 160);
  put(binGeo(), list(D.bin, (x, n) => [x, n, 0]), 140); put(rackGeo(), list(D.rack, (x, n) => { let a = 0, d = 20; for (const w of D.b) if (Math.abs(w.x - x) < 90 && Math.abs(w.y - n) < 90) for (let i = 0; i < w.w.length; i += 12) { const [ax, an, bx, bn] = w.w.slice(i, i + 4).map(v => v * U), L = Math.hypot(bx - ax, bn - an); if (L < 3) continue; const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (n - an) * (bn - an)) / (L * L))), e = Math.hypot(ax + (bx - ax) * t - x, an + (bn - an) * t - n); if (e < d) { d = e; a = Math.atan2(bn - an, bx - ax); } } return [x, n, a]; }), 160);
  put(lightGeo(), list(D.light, (x, n) => { const p = nearest(roads, x, n); return [x, n, p ? Math.atan2(p.n - n, p.x - x) : 0]; }), 700);
  const road = (x, n) => { const p = nearest(roads, x, n); return p || { x, n, a: 0, d: 0 }; };
  put(poleGeo(), list(D.pole, (x, n) => [x, n, road(x, n).a]), 600);
  const itc = D.b.find(q => q.n === 'Information Technology Centre'), sh = [], bus = list(D.bus, (x, n) => { const p = road(x, n), e = Math.hypot(x - p.x, n - p.n) || 1, w = Math.max(e, 4.4); let X = p.x + (x - p.x) / e * w, N = p.n + (n - p.n) / e * w; if (e < .4) { X = p.x - Math.sin(p.a) * w; N = p.n + Math.cos(p.a) * w; } const a = Math.atan2(p.n - N, p.x - X); if (itc && !itc.kit && Math.hypot(X - itc.x, N - itc.y) < 60 && !sh.length) sh.push([X - Math.cos(a) * 1.6 + Math.sin(a) * 3.4, N - Math.sin(a) * 1.6 - Math.cos(a) * 3.4, a + Math.PI / 2]); return [X, N, a]; });
  put(postSign(false), bus, 220); if (sh.length) put(shelterGeo(), sh, 400);
  put(postSign(true), list(D.stop, (x, n) => { const p = road(x, n); return [p.x - Math.sin(p.a) * 5.2, p.n + Math.cos(p.a) * 5.2, p.a + Math.PI / 2]; }), 220);
  // wires between neighbouring utility poles
  { const P = list(D.pole, (x, n) => [x, n, road(x, n).a]), v = [], done = new Set(); P.forEach((p, i) => { P.map((q, j) => [Math.hypot(p[0] - q[0], p[1] - q[1]), j]).filter(q => q[0] > 8 && q[0] < 62).sort((a, c) => a[0] - c[0]).slice(0, 2).forEach(([, j]) => { const k = Math.min(i, j) + ',' + Math.max(i, j); if (done.has(k)) return; done.add(k); const q = P[j], ya = at(p[0], p[1]), yb = at(q[0], q[1]), f = Math.cos(p[2] - q[2]) < 0 ? -1 : 1; for (const [o1, h, sag] of [[-1.05, 9.98, .7], [.45, 9.98, .7], [1.05, 9.98, .7], [0, 7.4, .9]]) for (let s = 0; s < 8; s++) for (const t of [s / 8, (s + 1) / 8]) { const e = (a, w) => [a[0] - Math.sin(a[2]) * o1 * w, a[1] + Math.cos(a[2]) * o1 * w], A = e(p, 1), B = e(q, f); v.push(A[0] + (B[0] - A[0]) * t, ya + (yb - ya) * t + h - 4 * sag * t * (1 - t), -(A[1] + (B[1] - A[1]) * t)); } }); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); scene.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x1c1d1f, transparent: true, opacity: .55 }))); }

  const run = (l, f, step = 1e9) => { let s = 0; for (let i = 0; i + 3 < l.length; i += 2) { const [x, n, X, N] = l.slice(i, i + 4).map(v => v * U), L = Math.hypot(X - x, N - n), k = Math.max(1, Math.round(L / step)); if (L > .05) for (let j = 0; j < k; j++) { const a = j / k, c = (j + 1) / k, x0 = x + (X - x) * a, n0 = n + (N - n) * a, x1 = x + (X - x) * c, n1 = n + (N - n) * c; f((x0 + x1) / 2, (n0 + n1) / 2, Math.atan2(N - n, X - x), L / k, at(x0, n0), at(x1, n1), x0, n0, s); s += L / k; } } };
  const lp = [], lu = [];
  D.fence.forEach(l => { b.mat('metal'); const G = '#8f9496'; run(l, (x, n, a, L, y0, y1, px, pn, s) => { b.box(px, pn, a, .055, .055, y0 - .2, y0 - .2, 1.62, G); b.box(x, n, a, L, .035, y0 + 1.36, y1 + 1.36, .035, G); const c = Math.cos(a) * L / 2, q = Math.sin(a) * L / 2, A = [x - c, y0 + .04, -(n - q)], B = [x + c, y1 + .04, -(n + q)], h = 1.34; lp.push(...A, ...B, B[0], B[1] + h, B[2], ...A, B[0], B[1] + h, B[2], A[0], A[1] + h, A[2]); const u0 = s / .07, u1 = (s + L) / .07, v = h / .07; lu.push(u0, 0, u1, 0, u1, v, u0, 0, u1, v, u0, v); }, 2.6); });
  if (lp.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(lu, 2)); g.computeVertexNormals(); scene.add(new THREE.Mesh(g, linkMaterial())); }
  // retaining and garden walls: stone or block under a concrete cap, tall enough for the higher side
  D.wall.forEach((l, i) => { const st = hash(i, 4) > .35 ? ['coursed', '#a3947f'] : ['block', '#9d9a92']; run(l, (x, n, a, L, y0, y1) => { const sx = Math.sin(a) * .9, sn = -Math.cos(a) * .9, hi = (x, n, y) => Math.max(y + .38, at(x + sx, n + sn) + .16, at(x - sx, n - sn) + .16), c = Math.cos(a) * L / 2, s = Math.sin(a) * L / 2, t0 = hi(x - c, n - s, y0), t1 = hi(x + c, n + s, y1); b.mat(st[0]); b.box(x, n, a, L + .04, .34, t0 - 2.2, t1 - 2.2, 2.2, st[1]); b.mat('concrete'); b.box(x, n, a, L + .1, .44, t0, t1, .09, '#b9b4a8'); }, 3); });

  // doors on the scanned shapes that have no hand-made model
  D.doors = []; const W = '#e8e6e0', dc = col('#1d2529');
  for (let i = 0; i < D.door.length; i += 5) {
    const x = D.door[i] * U, n = D.door[i + 1] * U, a = D.door[i + 2] / 100, bi = D.door[i + 4], big = D.b[bi].st !== 3 && D.door[i + 3] * U > 3.4, w = big ? 2.1 : 1.1, ox = Math.sin(a), on = -Math.cos(a), y = at(x + ox * .6, n + on * .6);
    D.doors.push({ x, n, a, ox, on, b: bi, big }); if (D.b[bi].kit) continue;
    const at2 = (d, s) => [x + ox * d + Math.cos(a) * s, n + on * d + Math.sin(a) * s];
    b.mat('paint'); b.box(...at2(.05, 0), a, w + .36, .22, y - .5, y - .5, 3.0, W); b.box(...at2(.12, 0), a, w, .14, y, y, 2.3, dc);
    if (big) { b.box(...at2(.16, 0), a, .09, .14, y, y, 2.3, W); b.box(...at2(.75, 0), a, w + 1, 1.5, y + 2.44, y + 2.44, .16, W); }
    for (const s of big ? [-.14, .14] : [.38]) b.box(...at2(.24, s), a, .04, .05, y + .85, y + .85, .5, '#c9ccce');
    b.mat('concrete'); b.box(...at2(.8, 0), a, w + .9, 1.5, y - .5, y - .5, .56, '#a39f96');
  }
  // stairs: real treads between the surveyed ends, a proud nosing on each, railings with posts and a middle rail
  D.stairs = [];
  D.step.forEach(l => {
    const w = l[0] * U; const p = []; for (let i = 1; i < l.length; i += 2) p.push([l[i] * U, l[i + 1] * U]);
    let len = 0; const cum = [0]; for (let i = 1; i < p.length; i++) cum.push(len += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    if (len < .6) return;
    const y0 = at(...p[0]), y1 = at(...p[p.length - 1]), rise = y1 - y0, n = Math.max(1, Math.round(Math.abs(rise) / .16));
    if (Math.abs(rise) < .25) return;
    for (let i = 1; i < p.length; i++) {
      const [ax, an] = p[i - 1], [bx, bn] = p[i], L = cum[i] - cum[i - 1]; if (L < .05) continue;
      const a = Math.atan2(bn - an, bx - ax), s0 = cum[i - 1] / len, s1 = cum[i] / len, d = rise > 0 ? -1 : 1;
      D.stairs.push({ ax, an, bx, bn, L, w, ya: y0 + rise * s0, yb: y0 + rise * s1 });
      b.mat('concrete');
      for (let k = 0; k < n; k++) {
        const t0 = Math.max(k / n, s0), t1 = Math.min((k + 1) / n, s1); if (t1 <= t0) continue;
        const m = ((t0 + t1) / 2 - s0) / (s1 - s0), y = y0 + rise * (rise > 0 ? k + 1 : k) / n, X = ax + (bx - ax) * m, N = an + (bn - an) * m, D1 = (t1 - t0) * len;
        b.box(X, N, a, D1 + .02, w, y - .9, y - .9, .86, '#a39e93'); b.box(X + Math.cos(a) * d * .02, N + Math.sin(a) * d * .02, a, D1 + .05, w + .02, y - .04, y - .04, .04, '#b8b3a7');
        b.box(X + Math.cos(a) * d * (D1 / 2 - .01), N + Math.sin(a) * d * (D1 / 2 - .01), a, .05, w - .1, y, y, .004, '#6d6a63');
      }
      b.mat('paint');
      for (const o of [-w / 2 - .04, w / 2 + .04]) { for (const [h, r] of [[.92, .045], [.5, .025]]) b.box((ax + bx) / 2, (an + bn) / 2, a, L + (h > .9 ? .3 : 0), r, y0 + rise * s0 + h, y0 + rise * s1 + h, r, BLK, o); const c = Math.max(1, Math.round(L / 1.5)); for (let k = 0; k <= c; k++) { const e = .01 + .98 * k / c, y = y0 + rise * (s0 + (s1 - s0) * e); b.box(ax + (bx - ax) * e, an + (bn - an) * e, a, .045, .045, y - .2, y - .2, 1.13, BLK, o); } }
    }
  });
  porches(D, T, b, roads);
  b.add(scene, solid).forEach(m => { m.geometry.computeBoundingSphere(); const c = m.geometry.boundingSphere; D.props.push({ m, x: c.center.x, n: -c.center.z, far: 620 + c.radius }); });
  hedges(D, T, scene, leaf, run);

  // paint on the road, drawn by street.js as the walker comes near
  const S = o.street; if (!S) return; const long = (x, n, X, N, w, k) => { const L = Math.hypot(X - x, N - n), c = Math.max(1, Math.ceil(L / 25)); for (let i = 0; i < c; i++) S.line(x + (X - x) * i / c, n + (N - n) * i / c, x + (X - x) * (i + 1) / c, n + (N - n) * (i + 1) / c, w, k); };
  D.cross.forEach(([x, n, a]) => { x *= U; n *= U; a /= 100; const c = Math.cos(a), s = Math.sin(a); for (let k = -3; k <= 3; k++) { const X = x - s * k * .95, N = n + c * k * .95; long(X - c * 1.4, N - s * 1.4, X + c * 1.4, N + s * 1.4, .5, 1); } });
  { const [fx, fn, a, fl, fw] = D.field, L = Math.min(100.6, fl - 4), Wd = Math.min(59.4, fw - 3), ez = Math.min(18.3, (fl - 2 - L) / 2), c = Math.cos(a), s = Math.sin(a), at2 = (u, v) => [fx + c * u - s * v, fn + s * u + c * v], ln = (u, v, U2, V2, w = .12) => long(...at2(u, v), ...at2(U2, V2), w, 3);
    for (let i = -11; i <= 11; i++) ln(L * i / 22, -Wd / 2, L * i / 22, Wd / 2); for (const v of [-1, 1]) ln(-L / 2 - ez, v * Wd / 2, L / 2 + ez, v * Wd / 2, .3); for (const u of [-1, 1]) ln(u * (L / 2 + ez), -Wd / 2, u * (L / 2 + ez), Wd / 2, .3); }
  D.road.forEach(r => { if (!['primary', 'secondary', 'tertiary'].includes(r[0])) return; for (let i = 2; i + 3 < r.length; i += 2) long(r[i] * U, r[i + 1] * U, r[i + 2] * U, r[i + 3] * U, .12, 2); });
}

function hedges(D, T, scene, mat, run) {     // clipped hedges with an uneven leafy surface
  const p = [], n = [], c = [], ix = [], q = new THREE.Color();
  D.hedge.forEach(l => run(l, (x, N, a, L) => {
    const ca = Math.cos(a), sa = Math.sin(a), pr = [[-.45, -.1], [-.5, .45], [-.46, .95], [-.3, 1.18], [0, 1.22], [.3, 1.18], [.46, .95], [.5, .45], [.45, -.1]], b0 = p.length / 3, m = pr.length, S = Math.max(2, Math.ceil(L / .35));
    for (let i = 0; i <= S; i++) { const s = (i / S - .5) * (L + .3), X = x + ca * s, Y = N + sa * s, y = T.at(X, Y), e = i === 0 || i === S ? .72 : 1; pr.forEach(([w, h], k) => { const f = hash(Math.round((X + k * 7) * 9), Math.round(Y * 9)), r = (w + (f - .5) * .12) * e; p.push(X - sa * r, y + h * (.97 + .07 * f) * (e < 1 ? .97 : 1), -(Y + ca * r)); const g = [w * 2, k > 2 && k < 6 ? 1 : .15], d = Math.hypot(...g); n.push(-sa * g[0] / d, g[1] / d, -ca * g[0] / d); q.set('#3f5a2b').multiplyScalar(.55 + .5 * f * Math.min(1, .4 + h)); c.push(q.r, q.g, q.b); }); }
    for (let i = 0; i < S; i++) for (let k = 0; k < m - 1; k++) { const A = b0 + i * m + k, B = A + 1, C = A + m, E = C + 1; ix.push(A, C, E, A, E, B); }
    for (const [i, f] of [[0, 1], [S, 0]]) for (let k = 1; k < m - 1; k++) { const A = b0 + i * m, B = A + k, C = B + 1; f ? ix.push(A, B, C) : ix.push(A, C, B); }
  }));
  if (!p.length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; scene.add(m);
}

/* Houses around campus: a front door on the street side with steps and a porch, and sometimes a chimney. */
function porches(D, T, b, roads) {
  const doorC = ['#6b2f2a', '#2d3b4a', '#e9e6df', '#33473a', '#4b3a2e', '#e9e6df'].map(col), white = col('#e6e3dc');
  D.b.forEach((B, bi) => {
    if (B.st !== 3 || B.kit || B.h || (B.a || 0) < 55) return; const w = B.w; let best, bs = -1e9;
    const rd = nearest(roads, B.x, B.y); if (!rd || rd.d > 70) return;
    for (let i = 0, e = 0; i < w.length; i += 12, e++) { if (B.e[e] !== '1') continue; const [ax, an, bx, bn, l0, l1, t0, t1, , , g0, g1] = w.slice(i, i + 12).map(v => v * U), L = Math.hypot(bx - ax, bn - an); if (L < 4.2 || Math.min(t0, t1) - Math.max(g0, g1) < 2.7) continue; const ox = (bn - an) / L, on = -(bx - ax) / L, mx = (ax + bx) / 2, mn = (an + bn) / 2, dx = rd.x - mx, dn = rd.n - mn, dl = Math.hypot(dx, dn) || 1, s = (ox * dx + on * dn) / dl * 10 + Math.min(L, 9) * .5; if (s > bs) { bs = s; best = { ax, an, bx, bn, L, ox, on, top: Math.min(t0, t1) }; } }
    if (!best || bs < 6) return; const { ax, an, bx, bn, L, ox, on, top } = best, cw = L / Math.max(1, Math.floor((L - .5) / 3.3)), nw = Math.round(L / cw), u = nw > 1 ? cw * Math.round(nw / 2) : L / 2, a = Math.atan2(bn - an, bx - ax), ca = Math.cos(a), sa = Math.sin(a), P = (s, d) => [ax + ca * (u + s) + ox * d, an + sa * (u + s) + on * d];
    const g = T.at(...P(0, 1.2)), y = Math.max(B.g * U + .35, g + .18), h = y - g; if (h > 1.9 || top - y < 2.35) return; const r = hash(bi, 21), wide = r > .55 && L > 6.5 ? Math.min(L - .4, 2 * Math.min(u, L - u) - .3, 7) : 2.2, dp = wide > 3 ? 1.9 : 1.35, q = (d, s, l, t, y0, H, c) => b.box(...P(s, d), a, l, t, y0, y0, H, c);
    for (const [d, s] of [[dp + .8, 0], [dp, wide / 2], [dp, -wide / 2]]) if (Math.abs(T.at(...P(s, d)) - g) > 1.1) return;
    b.mat('paint'); q(.04, 0, 1.34, .14, y - .02, 2.28, white); q(.09, 0, .92, .1, y, 2.06, doorC[hash(bi, 22) * 6 | 0]); q(.15, 0, .5, .02, y + 1.25, .6, '#2b343a'); q(.17, .36, .05, .05, y + .98, .06, '#b9a36a');
    b.mat('wood'); q(dp / 2, 0, wide, dp, y - .16, .14, '#8b8378'); b.mat('paint'); q(dp - .03, 0, wide, .05, g - .3, h + .14, r > .7 ? white : '#7f7a70');
    const n = Math.max(1, Math.round(h / .18)); b.mat(hash(bi, 23) > .5 ? 'concrete' : 'wood'); for (let k = 0; k < n; k++) q(dp + .14 + k * .28, 0, 1.3, .3, g - .4, h + .4 - h * (k + 1) / (n + 1), '#a19b90');
    b.mat('paint'); const ph = Math.min(2.5, top - y - .25), hasRoof = r > .25; const posts = wide > 3 ? [-wide / 2 + .1, -wide / 6, wide / 6, wide / 2 - .1] : [-wide / 2 + .1, wide / 2 - .1];
    if (hasRoof) { for (const s of posts) q(dp - .12, s, .11, .11, y, ph, white); q(dp - .12, 0, wide, .14, y + ph - .16, .18, white);
      b.mat('shingle'); const k = b.k(...(p => [p[0], -p[1]])(P(0, 0))), R = (s, d, Y) => { const p = P(s, d); return [p[0], Y, -p[1]]; }, e = wide / 2 + .2, rc = col('#4a4543'), z0 = y + ph + .02, z1 = Math.min(z0 + .45, top + .1); b.quad(k, R(-e, dp + .22, z0), R(e, dp + .22, z0), R(e, 0, z1), R(-e, 0, z1), rc); b.mat('paint'); b.quad(k, R(e, dp + .22, z0 - .1), R(-e, dp + .22, z0 - .1), R(-e, 0, z0 - .1), R(e, 0, z0 - .1), white); b.quad(k, R(-e, dp + .22, z0 - .1), R(e, dp + .22, z0 - .1), R(e, dp + .22, z0), R(-e, dp + .22, z0), white); for (const [s, f] of [[e, 1], [-e, 0]]) { const A = R(s, dp + .22, z0 - .1), C = R(s, 0, z0 - .1), E = R(s, 0, z1), G = R(s, dp + .22, z0); f ? b.quad(k, A, C, E, G, white) : b.quad(k, C, A, G, E, white); } }
    if (h > .45 || wide > 3) { b.mat('paint'); for (const sd of [-1, 1]) { const s0 = .72, s1 = wide / 2 - .1; if (s1 - s0 > .25) { for (const z of [.12, .84]) q(dp - .12, sd * (s0 + s1) / 2, s1 - s0, .05, y + z, .06, white); const c = Math.floor((s1 - s0) / .16); for (let k = 0; k <= c; k++) q(dp - .12, sd * (s0 + (s1 - s0) * k / c), .03, .03, y + .15, .72, white); } b.box(...P(sd * (wide / 2 - .1), dp / 2), a + Math.PI / 2, dp - .2, .05, y + .84, y + .84, .06, white); } }
    if (hash(bi, 25) > .6) { b.mat('brick'); b.box(B.x + ca * 1.2, B.y + sa * 1.2, a, .75, .55, B.t * U - 2.5, B.t * U - 2.5, 3.0, '#8a5a4b'); b.mat('concrete'); b.box(B.x + ca * 1.2, B.y + sa * 1.2, a, .85, .65, B.t * U + .5, B.t * U + .5, .08, '#a8a398'); }
  });
}

/* ---------- white name boards ---------- */
const STU = /George Martin|McCain Hall|Harrington|Dunn Hall|Mulroney|Holy Cross|Vanier|Keefe|Rigby|Edmund Casey|Chatham/, OTHER = /Community College|Archives|National Research|Hospital|School|Church/;
const OWN = new Set(['Sir Howard Douglas Hall', 'Keirstead Hall', 'Information Technology Centre', 'Grad House', "Marshall D'Avray Hall"]);   // their models bring their own board
function wrap(g, t, w) { const o = []; let l = ''; for (const q of t.split(' ')) { const n = l ? l + ' ' + q : q; if (g.measureText(n).width > w && l) { o.push(l); l = q; } else l = n; } o.push(l); return o; }
export function nameSigns(D, T, scene, solid, free) {
  const seen = new Set(), S = []; for (const d of [...D.doors].sort((a, b) => b.big - a.big)) {
    const b = D.b[d.b]; if (!b.n || !b.k || seen.has(d.b)) continue; seen.add(d.b); b.door = d; let q = null; if (b.kit && OWN.has(b.n)) continue;
    for (const [o, s] of [[3.2, 3.6], [3.2, -3.6], [4.5, 4.5], [4.5, -4.5], [6, 4], [6, -4], [2.6, 6], [2.6, -6], [8, 5], [8, -5], [11, 4], [11, -4], [6, 9], [6, -9]]) { const e = Math.sign(s) * Math.max(0, (d.w || 2) - 2) / 2, x = d.x + d.ox * o + Math.cos(d.a) * (s + e), n = d.n + d.on * o + Math.sin(d.a) * (s + e); if (free(x, n) && free(x + Math.cos(d.a) * .8, n + Math.sin(d.a) * .8) && free(x - Math.cos(d.a) * .8, n - Math.sin(d.a) * .8)) { q = [x, n]; break; } }
    if (!q) out: for (const o of [2, 3.5, 5, 7, 9, 12]) for (const s of [3, -3, 4.5, -4.5, 6, -6, 8, -8, 11, -11]) { const x = d.x + d.ox * o + Math.cos(d.a) * s, n = d.n + d.on * o + Math.sin(d.a) * s; if ([-.8, 0, .8].every(t => free(x + Math.cos(d.a) * t, n + Math.sin(d.a) * t, true))) { q = [x, n]; break out; } }
    if (!q) continue; S.push({ n: b.n, x: q[0], y: q[1], a: Math.atan2(d.ox, -d.on) }); }
  if (!S.length) return; const cw = 340, ch = 288, C = 12, R = Math.ceil(S.length / C), c = document.createElement('canvas'); c.width = 4096; c.height = Math.max(512, 2 ** Math.ceil(Math.log2(R * ch))); const g = c.getContext('2d'); g.fillStyle = '#f0eeea'; g.fillRect(0, 0, c.width, c.height); g.textAlign = 'center'; g.textBaseline = 'middle';
  const wp = [], wu = [], wn = [], post = new Mold(); 
  S.forEach((s, i) => {
    const X = i % C * cw, Y = Math.floor(i / C) * ch, m = X + cw / 2, stu = STU.test(s.n), other = OTHER.test(s.n), red = stu ? '#1f5a3c' : other ? '#27435e' : '#b3202a'; let y = Y + 112;
    if (!stu && !other) { g.save(); g.translate(m, Y + 48); g.fillStyle = red; g.beginPath(); g.moveTo(-19, -26); g.lineTo(19, -26); g.lineTo(19, 4); g.quadraticCurveTo(17, 22, 0, 31); g.quadraticCurveTo(-17, 22, -19, 4); g.fill(); g.fillStyle = '#f0eeea'; g.fillRect(-15, -9, 30, 4); g.fillRect(-9, -21, 18, 8); g.beginPath(); g.moveTo(-10, 0); g.lineTo(10, 0); g.lineTo(0, 20); g.fill(); g.restore(); } else y = Y + 88;
    let z = 38, L; do { g.font = `700 ${z}px "Libre Franklin",Arial`; L = wrap(g, s.n, cw - 44); } while ((L.length > 2 || L.some(t => g.measureText(t).width > cw - 40)) && --z > 20);
    g.fillStyle = red; for (const t of L) { g.fillText(t, m, y); y += z * 1.12; } g.fillStyle = '#8d8d89'; g.fillRect(X + 34, y - z * .35, cw - 68, 2); y += 16; g.fillStyle = '#4b4d50'; g.font = '500 19px "Libre Franklin",Arial'; g.fillText(stu ? 'St. Thomas University' : other ? '' : 'University of New Brunswick', m, y + 4);
    // panel with a gently arched top between two capped posts
    const ca = Math.cos(s.a), sa = Math.sin(s.a), gy = T.at(s.x, s.y), W3 = (x, h, z) => [s.x + ca * x + sa * z, gy + h, -(s.y) - sa * x + ca * z], K = 8, w = .72, y0 = .85, top = t => 1.98 + .13 * (1 - (2 * t - 1) ** 2);
    const f = (a, b, d, e, m2, col2) => { post.mat(m2, col2); post.quad(a, b, d, e); };
    for (const sd of [1, -1]) for (let k = 0; k < K; k++) { const t0 = k / K, t1 = (k + 1) / K, z1 = sd * .035, q = [[t0, 0], [t1, 0], [t1, 1], [t0, 1]].map(([t, v]) => { const h = v ? top(t) : y0; return { P: W3(sd * (t * 2 - 1) * w, h, z1), u: (X + 4 + t * (cw - 8)) / c.width, v: 1 - (Y + 4 + (1 - (h - y0) / 1.26) * (ch - 8)) / c.height }; }); for (const j of [0, 1, 2, 0, 2, 3]) { wp.push(...q[j].P); wu.push(q[j].u, q[j].v); wn.push(sa * sd, 0, ca * sd); } if (sd > 0) f(W3((t0 * 2 - 1) * w, top(t0), .035), W3((t1 * 2 - 1) * w, top(t1), .035), W3((t1 * 2 - 1) * w, top(t1), -.035), W3((t0 * 2 - 1) * w, top(t0), -.035), 'paint', '#efede8'); }
    const bx = (x, y1, hw, H, hd, colr) => { const e = [[-1, 1], [1, 1], [1, -1], [-1, -1]]; for (let k = 0; k < 4; k++) { const [a, b] = e[k], [p, q] = e[(k + 1) % 4]; f(W3(x + a * hw, y1, b * hd), W3(x + p * hw, y1, q * hd), W3(x + p * hw, y1 + H, q * hd), W3(x + a * hw, y1 + H, b * hd), 'paint', colr); } f(W3(x - hw, y1 + H, hd), W3(x + hw, y1 + H, hd), W3(x + hw, y1 + H, -hd), W3(x - hw, y1 + H, -hd), 'paint', colr); };
    for (const x of [-w - .05, w + .05]) { bx(x, -.4, .06, 2.5, .06, '#efede8'); bx(x, 2.1, .075, .03, .075, '#efede8'); } bx(0, y0 - .07, w, .07, .045, '#efede8');
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(wp, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(wn, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(wu, 2));
  for (const m of [new THREE.Mesh(q, new THREE.MeshStandardMaterial({ map: t, roughness: .6 })), new THREE.Mesh(post.geo(), solid)]) { m.castShadow = m.receiveShadow = true; scene.add(m); }
  return S;
}
