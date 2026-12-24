// Sky, trees, shrubs, grass and parked cars.
import * as THREE from 'three';
import * as W from './world.js';
const { hash, U } = W;

export const SEASONS = {
  summer: { grassA: '#3d5226', grassB: '#66753a', litter: '#4a3f28', far: '#2f4a2a', snow: 0, leaves: ['#566b3c', '#627744', '#6d8049', '#5c7040', '#7b8a55'], fog: '#b9cde0', horizon: '#c3d8ea', zenith: '#2f68b8', sun: '#fff1da', power: 4.8, amb: .60 },
  fall: { grassA: '#4f602a', grassB: '#7a7a42', litter: '#8a5a28', far: '#8a5a2c', snow: 0, leaves: ['#c8641e', '#d98f28', '#b23a1c', '#dcae3a', '#8f7a30'], fog: '#cdd5da', horizon: '#d6dde2', zenith: '#3f6fae', sun: '#ffe3bd', power: 4.6, amb: .58 },
  winter: { grassA: '#6d6a48', grassB: '#8c8660', litter: '#5d5140', far: '#6e7078', snow: 1, leaves: ['#77706a', '#827a72', '#6c6661'], fog: '#d3dde8', horizon: '#dde6ee', zenith: '#6f97c6', sun: '#fff0e0', power: 3.0, amb: .54 }
};

/* ---------- pictures ---------- */
const DIR = 'tex/';
async function picture(t, f, max = 0) {
  const b = await (await fetch(DIR + f)).blob(), o = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' };
  let i = await createImageBitmap(b, o);
  if (max && i.width > max) { const k = max / i.width; const j = await createImageBitmap(b, { ...o, resizeWidth: max, resizeHeight: i.height * k | 0, resizeQuality: 'high' }); i.close(); i = j; }
  t.image = i; t.needsUpdate = true; return t;
}
function blank(srgb, aniso = 4, wrap) { const t = new THREE.Texture(); t.flipY = false; t.premultiplyAlpha = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = aniso; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }

/* ---------- sky ---------- */
// Air colour follows the path length through the atmosphere; the clouds are photographed ones laid over it.
const AIR = `uniform vec3 zen,hor,sd;
vec3 air(vec3 v){float y=max(v.y,0.),m=1./(y+.15*pow(93.885-degrees(acos(clamp(y,0.,1.))),-1.253));            // Kasten-Young air mass
  float mu=dot(v,sd),ray=.75*(1.+mu*mu),k=1.-exp(-.16*max(m-1.,0.));vec3 c=zen*mix(1.,ray,.35);
  c=mix(c,hor*vec3(.93,.97,1.),pow(k,1.15)*.97);
  float g=.76,mie=(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5);c+=vec3(1.,.95,.86)*mie*.0065*(1.+1.6*k);                      // haze glow round the sun
  return c*(1.-.10*smoothstep(.0,-1.,mu)*(1.-k));}`;
export function sky(sunDir) {
  const tex = blank(false, 2); tex.wrapS = THREE.RepeatWrapping; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  const u = { zen: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sd: { value: sunDir }, tC: { value: tex }, on: { value: 0 }, row: { value: 0 }, disc: { value: 1 } };
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: u,
    vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);gl_Position=p.xyww;}',
    fragmentShader: `varying vec3 d;uniform sampler2D tC;uniform float on,row,disc;${AIR}
      float pick(vec2 q,vec2 gx,vec2 gy,float r){q.y=(clamp(q.y,.002,.998)+r)*.25;return textureGrad(tC,q,gx,gy).r;}
      void main(){vec3 v=normalize(d);vec3 c=air(v);float mu=dot(v,sd);
        float el=asin(clamp(v.y,-1.,1.))*57.29578,es=asin(sd.y)*57.29578,ep=row<.5?47.9:37.9;
        float e=el<es?el*ep/es:90.-(90.-el)*(90.-ep)/(90.-es);                                                // the pictured sun sits on ours
        vec2 a=normalize(v.xz+1e-5),s=normalize(sd.xz);float az=atan(a.x*s.y-a.y*s.x,dot(a,s));
        vec2 q=vec2(.5-az/6.2831853,1.-e/90.),gx=dFdx(q),gy=dFdy(q);gx.x-=floor(gx.x+.5);gy.x-=floor(gy.x+.5);gx.y*=.25;gy.y*=.25;
        float cov=0.,an=acos(clamp(mu,-1.,1.))*57.29578;c=mix(c,vec3(.80,.86,.93),row*.62*exp(-an*an/1800.)*smoothstep(0.,6.,el));   // thin high haze round the autumn sun
        if(on>.5&&el>0.){float l=pow(pick(q,gx,gy,row*2.),2.2)*(2.+row),al=pick(q,gx,gy,row*2.+1.);
          cov=smoothstep(.03,.85,al)*smoothstep(.0,7.,el)*(row<.5?.96:.85-.42*exp(-an*an/1500.));
          vec3 cl=mix(vec3(.56,.64,.76),vec3(1.02,1.,.97),smoothstep(.18,.85,l))*(.40+.62*(row<.5?min(l,1.3):.86*l/(.42+l)));if(row>.5)cl*=.93+.13*smoothstep(.2,.9,al-.55*l+.35);
          cl=mix(cl,air(v)*1.08,.55*exp(-el*.075));c=mix(c,cl,cov);}
        float ang=an;c+=disc*vec3(1.,.95,.86)*(smoothstep(.42,.30,ang)*26.+.5*exp(-ang*1.1)+.10*exp(-ang*.22))*(1.-.75*cov);
        if(v.y<0.)c=mix(hor*.97,hor*.7,smoothstep(0.,-.5,v.y));
        gl_FragColor=vec4(clamp(c,0.,200.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }));
  picture(tex, 'sky.webp', matchMedia('(pointer:coarse)').matches ? 2048 : 0).then(() => { u.on.value = 1; }).catch(() => {});
  m.renderOrder = -10; m.frustumCulled = false; m.userData.u = u; skies.add(u); return m;
}
const skies = new Set();

/* ---------- plant models ---------- */
// Every vertex has a spot in the crown (position, scaled with height and spread) and an offset from it in metres
// (scaled evenly), so leaves and trunks keep their shape on tall, narrow and wide trees alike.
const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), sstep = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
class Geo {
  constructor(h, r) { this.h = h; this.r = r; this.p = []; this.o = []; this.n = []; this.u = []; this.f = []; this.i = []; this.c = 0; }
  v(a, o, n, u, v, x, ao, rn) { this.p.push(a.x / this.r, a.y / this.h, a.z / this.r); this.o.push(o.x, o.y, o.z); this.n.push(n.x, n.y, n.z); this.u.push(u, v); this.f.push(x, ao, rn); return this.c++; }
  build() {
    const g = new THREE.BufferGeometry(), F = (k, a, s) => g.setAttribute(k, new THREE.Float32BufferAttribute(a, s));
    F('position', this.p, 3); F('off', this.o, 3); F('normal', this.n, 3); F('uv', this.u, 2); F('fx', this.f, 3); g.setIndex(this.i); return g;
  }
  // a spray of leaves growing from `b` along `up`; bent along the middle when `fold` is not 0
  card(b, up, face, w, h, tile, ao, rn, cn, fold = 0, flip = false) {
    const y = up.clone().normalize(), x = V().crossVectors(y, face).normalize(); if (!x.lengthSq()) x.set(1, 0, 0); const z = V().crossVectors(x, y), mid = b.clone().addScaledVector(y, h * .5);
    const nn = z.clone(); if (nn.dot(cn) < 0) nn.negate(); nn.multiplyScalar(.42).add(cn).normalize();
    const col = fold ? 3 : 2, row = fold ? 3 : 2, id = [], tx = tile % 4, ty = tile >> 2;
    for (let j = 0; j < row; j++) for (let i = 0; i < col; i++) {
      const s = i / (col - 1), t = j / (row - 1), o = V().addScaledVector(x, (s - .5) * w).addScaledVector(y, (t - .5) * h).addScaledVector(z, fold * (-Math.abs(s - .5) * w * .7 - t * t * h * .35)), n = nn.clone().addScaledVector(x, fold * (s - .5) * .9).normalize();
      const e = .004; id.push(this.v(mid, o, n, (tx + e + (1 - 2 * e) * (flip ? 1 - s : s)) / 4, (ty + 1 - e - (1 - 2 * e) * t) / 4, .25 + .75 * t, ao, rn));
    }
    for (let j = 0; j < row - 1; j++) for (let i = 0; i < col - 1; i++) { const a = id[j * col + i], c = id[(j + 1) * col + i]; this.i.push(a, a + 1, c + 1, a, c + 1, c); }
  }
  // a tapering limb through points [V, radius]
  tube(l, sides, ao = () => 1) {
    let L = 0, prev = null, X = V(1, 0, 0); const rep = Math.max(1, Math.round(l[0][1] * 6.28 / .9));
    l.forEach(([p, r], k) => {
      const d = (k < l.length - 1 ? l[k + 1][0].clone().sub(p) : p.clone().sub(l[k - 1][0])).normalize(); if (k) L += p.distanceTo(l[k - 1][0]);
      const z = V().crossVectors(X, d).normalize(); if (!z.lengthSq()) z.set(0, 0, 1); X = V().crossVectors(d, z).normalize(); const id = [], a0 = ao(p);
      for (let s = 0; s <= sides; s++) { const q = s / sides * 6.2832, n = V().addScaledVector(X, Math.cos(q)).addScaledVector(z, Math.sin(q)); id.push(this.v(p, n.clone().multiplyScalar(r), n, s / sides * rep, L / .9, 0, a0, 0)); }
      if (prev) for (let s = 0; s < sides; s++) this.i.push(prev[s], id[s], id[s + 1], prev[s], id[s + 1], prev[s + 1]); prev = id;
    });
  }
}
const crownN = (T, p) => V(p.x / T.r, (p.y / T.h - T.cy) / T.ry * .8 + .22, p.z / T.r).normalize();
const inner = (T, p) => { const q = Math.hypot(p.x / T.r, (p.y / T.h - T.cy) / T.ry, p.z / T.r); return (.46 + .54 * sstep(.2, .95, q)) * (.84 + .16 * sstep(T.cy - T.ry, T.cy + T.ry * .4, p.y / T.h)); };

// broadleaf trees: limbs grow towards free space inside the crown outline
function broadleaf(T) {
  const R = rng(T.seed), step = T.h * .03, P = [V(0, 0, 0)], par = [-1], kids = [0], base = T.base * T.h; let lx = 0, lz = 0;
  const lead = T.lead * T.h; while (P[P.length - 1].y < lead) { const q = P[P.length - 1]; lx = lx * .8 + (R() - .5) * .10 * step; lz = lz * .8 + (R() - .5) * .10 * step; par.push(P.length - 1); P.push(V(q.x + lx, q.y + step, q.z + lz)); }
  const first = P.findIndex(q => q.y >= base * .82), A = [];
  while (A.length < T.points) { const t = R(), e = T.env(t); if (R() > e * e + .06) continue; const a = R() * 6.2832, b = Math.pow(R(), .42) * e * T.r * (.86 + .2 * Math.sin(a * 3 + T.seed) * Math.sin(a * 2 + t * 5)); A.push([Math.cos(a) * b, base + (T.h * .985 - base) * t, Math.sin(a) * b, 1e9, -1]); }
  let from = first;
  for (let it = 0; it < 140 && A.length; it++) {
    for (const a of A) for (let i = from; i < P.length; i++) { const q = P[i], d = (q.x - a[0]) ** 2 + (q.y - a[1]) ** 2 + (q.z - a[2]) ** 2; if (d < a[3]) { a[3] = d; a[4] = i; } }
    from = P.length; const pull = new Map(), kill = (step * 1.55) ** 2;
    for (let i = A.length - 1; i >= 0; i--) { const a = A[i]; if (a[3] < kill) { A.splice(i, 1); continue; } const q = P[a[4]], l = Math.sqrt(a[3]); let v = pull.get(a[4]); if (!v) pull.set(a[4], v = V()); v.x += (a[0] - q.x) / l; v.y += (a[1] - q.y) / l; v.z += (a[2] - q.z) / l; }
    if (!pull.size) break; let made = 0;
    for (const [i, v] of pull) { if (P.length > 2600) break; v.normalize(); v.y += T.rise; if (par[i] >= 0) v.addScaledVector(V().subVectors(P[i], P[par[i]]).normalize(), .55); v.x += (R() - .5) * .35; v.y += (R() - .5) * .35; v.z += (R() - .5) * .35; const q = P[i].clone().addScaledVector(v.normalize(), step); if (P.some((o, k) => par[k] === i && o.distanceToSquared(q) < step * step * .12)) continue; par.push(i); P.push(q); made++; }
    if (!made) break;
  }
  const n = P.length, rad = new Float32Array(n), ch = Array.from({ length: n }, () => []); for (let i = n - 1; i >= 0; i--) { rad[i] = rad[i] ? Math.pow(rad[i], 1 / 2.35) : .010; if (par[i] >= 0) { rad[par[i]] += Math.pow(rad[i], 2.35); ch[par[i]].push(i); } }
  const k = T.trunk / rad[0], size = r => Math.max(.007, r * (r > .02 ? Math.pow(k, sstep(.012, rad[0] * .8, r)) : 1)), limbs = [];
  const walk = (i, pre) => { const l = pre ? [pre, i] : [i]; let c = i; while (ch[c].length) { let b = ch[c][0]; for (const q of ch[c]) if (rad[q] > rad[b]) b = q; for (const q of ch[c]) if (q !== b) walk(q, c); l.push(b); c = b; } limbs.push(l); }; walk(0);
  const ao = p => inner(T, p), out = [0, 1, 2].map(() => ({ bark: new Geo(T.h, T.r), leaf: new Geo(T.h, T.r) }));
  for (const l of limbs) {
    const r0 = size(rad[l[Math.min(1, l.length - 1)]]), pts = [];
    l.forEach((i, j) => { const thin = r0 < .05 ? 3 : 2; if (j && j < l.length - 1 && j % thin) return; const y = P[i].y, fl = i && l[0] ? 1 : 1 + .55 * Math.exp(-y / .28); pts.push([P[i], (j ? size(rad[i]) : Math.min(size(rad[i]), r0 * 1.1)) * (l[0] === 0 ? fl : 1)]); });
    if (l[0] === 0) pts.splice(1, 0, [P[0].clone().lerp(P[1], .5), pts[0][1] * .78]);
    if (pts.length < 2) continue;
    out[0].bark.tube(pts, r0 > .12 ? 10 : r0 > .05 ? 6 : r0 > .02 ? 4 : 3, ao); if (r0 > .034) out[1].bark.tube(pts.filter((_, j) => j < 2 || j % 2 === 0 || j === pts.length - 1), r0 > .1 ? 6 : 3, ao); if (r0 > .09) out[2].bark.tube(pts.filter((_, j) => j % 3 === 0 || j === pts.length - 1), 3, ao);
  }
  // sprays of leaves on the thin ends
  const ends = []; for (let i = first; i < n; i++) if (size(rad[i]) < T.h * .0034) ends.push(i); let c = 0;
  for (let q = 0; q < T.cards; q++) {
    const i = ends[(q * .618034 % 1) * ends.length | 0], p = P[i].clone(), d = V().subVectors(P[i], P[par[i]]).normalize(), N = crownN(T, p);
    d.addScaledVector(N, .55).add(V((R() - .5) * 1.5, (R() - .5) * 1.1 + T.lift, (R() - .5) * 1.5)).normalize(); const f = V(R() - .5, .25 + R() * .8, R() - .5).addScaledVector(N, .5), s = T.leaf * (.75 + .5 * R()), tl = T.tiles[R() * T.tiles.length | 0], a = ao(p), rn = R(), w = R() > .5; p.addScaledVector(d, -s * .12);
    out[0].leaf.card(p, d, f, s, s, tl, a, rn, N, .45, w); if (q % 2 === 0) out[1].leaf.card(p, d, f, s * 1.36, s * 1.36, tl, a, rn, N, 0, w); if (q % 6 === 0) out[2].leaf.card(p, d, f, s * 2.2, s * 2.2, tl, a, rn, N, 0, w); c++;
  }
  return out;
}
function spruce(T) {
  const R = rng(T.seed), out = [0, 1, 2].map(() => ({ bark: new Geo(T.h, T.r), leaf: new Geo(T.h, T.r) })), ao = p => inner(T, p), tr = [[V(0, 0, 0), T.trunk * 1.5], [V(0, .25, 0), T.trunk * 1.1], [V(0, T.h * .35, 0), T.trunk * .72], [V(0, T.h * .7, 0), T.trunk * .34], [V(0, T.h * .97, 0), .015]];
  out[0].bark.tube(tr, 9, ao); out[1].bark.tube(tr, 5, ao); out[2].bark.tube(tr.filter((_, i) => i !== 1), 3, ao);
  const N = T.cards; let q = 0;
  const put = (p, d, f, w, h, tl, fold) => { const n = crownN(T, p.clone().addScaledVector(d, h * .5)), a = clamp(inner(T, p.clone().addScaledVector(d, h * .55)), .3, 1), rn = R(), z = R() > .5; out[0].leaf.card(p, d, f, w, h, tl, a, rn, n, fold, z); if (q % 5 < 3) out[1].leaf.card(p, d, f, w * 1.25, h * 1.08, tl, a, rn, n, 0, z); if (q % 5 === 0) out[2].leaf.card(p, d, f, w * 1.7, h * 1.2, tl, a, rn, n, 0, z); q++; };
  for (let i = 0; i < N; i++) {
    const t = Math.pow((i + .5) / N, .88), y = T.h * (.045 + .93 * t), a = i * 2.39996 + (R() - .5) * .5, L = (T.r * Math.pow(1 - t, .82) + .16) * (.80 + .32 * R()), dr = -.36 + .78 * t + (R() - .5) * .34, o = V(Math.cos(a), 0, Math.sin(a)), d = o.clone().multiplyScalar(Math.cos(dr)).add(V(0, Math.sin(dr), 0)), side = V(-o.z, 0, o.x), p = V(0, y, 0);
    const c = Math.min(L, 1.5 + L * .2); put(p.clone().addScaledVector(d, L * .02), d, V(R() * .3, 1, R() * .3), c * .85 + .1, c, 4 + (i & 1), .25);
    if (L > 1.1) { const e = d.clone().add(V(0, .16, 0)).normalize(), b = p.clone().addScaledVector(d, L * .48); put(b, e, UP, L * .5 + .15, L * .56, 4 + (i & 1), .3); for (const s of [-1, 1]) put(p.clone().addScaledVector(d, L * (.25 + .15 * R())), e.clone().addScaledVector(side, s * .75).normalize(), UP, L * .42 + .1, L * .52, 5, .3); }
    for (const g of [.18, .5]) put(p.clone().addScaledVector(d, L * g), d.clone().add(V((R() - .5) * .7, -.35 - R() * .5, (R() - .5) * .7)).normalize(), side, .32 + L * .26, .25 + L * .48, 14, 0);
  }
  for (let k = 0; k < 3; k++) put(V(0, T.h * .92, 0), UP, V(Math.cos(k * 1.05), 0, Math.sin(k * 1.05)), .55, T.h * .085, 14, 0);
  return out;
}
function pine(T) {
  const R = rng(T.seed), out = [0, 1, 2].map(() => ({ bark: new Geo(T.h, T.r), leaf: new Geo(T.h, T.r) })), ao = p => inner(T, p), tr = []; let q = 0;
  for (let k = 0; k <= 9; k++) { const t = k / 9, y = k === 1 ? .3 : t * T.h * .97; tr.push([V(Math.sin(t * 5 + T.seed) * .12 * t * 2, y, Math.cos(t * 4) * .10 * t * 2), (T.trunk * Math.pow(1 - t, .85) + .02) * (k ? 1 : 1.45)]); }
  out[0].bark.tube(tr, 10, ao); out[1].bark.tube(tr.filter((_, i) => i % 2 === 0 || i > 8), 6, ao); out[2].bark.tube(tr.filter((_, i) => i % 3 === 0), 3, ao);
  const on = y => { const t = y / (T.h * .97) * 9, i = clamp(t | 0, 0, 8); return tr[i][0].clone().lerp(tr[i + 1][0], t - i); };
  for (let w = 0; w < 15; w++) {
    const t = w / 14, y = T.h * (T.base + (.95 - T.base) * t), n = t > .85 ? 3 : 4 + (R() * 2 | 0), a0 = R() * 6.28;
    for (let b = 0; b < n; b++) {
      const a = a0 + b * 6.2832 / n + (R() - .5) * .7, L = T.r * T.env(t) * (.62 + .5 * R()), o = V(Math.cos(a), 0, Math.sin(a)), l = [], c = on(y + (R() - .5) * .5); let up = .05 + .5 * t;
      for (let s = 0; s <= 4; s++) l.push([c.clone().addScaledVector(o, L * s / 4).add(V((R() - .5) * .12, up * L * s / 4 + (s / 4) ** 2 * L * .16, (R() - .5) * .12)), Math.max(.012, (.02 + L * .016) * (1 - s / 4.6))]);
      out[0].bark.tube(l, 4, ao); if (L > 1.3) out[1].bark.tube([l[0], l[2], l[4]], 3, ao);
      const m = Math.max(3, Math.round(L * 2.9 * T.dense));
      for (let k = 0; k < m; k++) {
        const s = .30 + .72 * (k + R() * .6) / m, j = Math.min(3, s * 4 | 0), p = l[j][0].clone().lerp(l[j + 1][0], Math.min(1, s * 4 - j)), sd = (k & 1 ? 1 : -1) * (1 - s * .55), d = o.clone().add(V(-o.z, 0, o.x).multiplyScalar(sd * .95)).add(V(0, .30 + R() * .5, 0)).normalize(), N = crownN(T, p), z = T.leaf * (.75 + .45 * R()), f = V((R() - .5) * .9, 1, (R() - .5) * .9), a1 = clamp(ao(p) * 1.05, .35, 1), rn = R(), tl = 6 + (R() * 2 | 0);
        out[0].leaf.card(p, d, f, z, z, tl, a1, rn, N, .35, k & 2); if (k % 2 === 0) out[0].leaf.card(p, d.clone().add(V(0, .5, 0)).normalize(), V(-o.z, .2, o.x), z * .8, z * .8, tl, a1, rn, N, 0); if (q % 2 === 0) out[1].leaf.card(p, d, f, z * 1.42, z * 1.35, tl, a1, rn, N, 0); if (q % 5 === 0) out[2].leaf.card(p, d, f, z * 2.1, z * 2.1, tl, a1, rn, N, 0); q++;
      }
    }
  }
  return out;
}
// garden shrubs: a mound of sprays over a few stems
function shrub(T) {
  const R = rng(T.seed), out = [0, 1, 2].map(() => ({ bark: new Geo(T.h, T.r), leaf: new Geo(T.h, T.r) })), ao = p => clamp(inner(T, p), .3, 1);
  for (let k = 0; k < T.stems; k++) { const a = k * 2.4, l = [0, .45, .8].map((t, j) => [V(Math.cos(a) * T.r * (.08 + .5 * t), t * T.h, Math.sin(a) * T.r * (.08 + .5 * t)), .018 - j * .005]); out[0].bark.tube(l, 4, ao); out[1].bark.tube([l[0], l[2]], 3, ao); }
  if (!T.stems) for (const o of out) o.bark.tube([[V(0, 0, 0), .02], [V(0, .2, 0), .015]], 3, ao);
  for (let q = 0; q < T.cards; q++) {
    const t = (q + .5) / T.cards, a = q * 2.39996, w = R(); let p, d;
    if (T.column) { const y = T.h * (.02 + .9 * t), rr = T.r * (w > .3 ? .62 : .3) * Math.pow(1 - t, .45); p = V(Math.cos(a) * rr, y, Math.sin(a) * rr); d = V(Math.cos(a) * .32, 1, Math.sin(a) * .32); }
    else { const v = 1 - t * (T.stems ? 1.72 : 1.3), h = Math.sqrt(Math.max(0, 1 - v * v)), k = w > .25 ? .74 + .12 * R() : .42; p = V(Math.cos(a) * h * T.r * k, T.h * (T.cy + T.ry * v * k), Math.sin(a) * h * T.r * k); p.y = Math.max(p.y, T.h * .02); d = V(Math.cos(a) * h, v * .8 + T.lift, Math.sin(a) * h).add(V((R() - .5) * .7, (R() - .5) * .5, (R() - .5) * .7)); }
    const N = crownN(T, p), f = N.clone().multiplyScalar(T.column ? 1 : .35).add(V((R() - .5) * 1.2, R() * .6, (R() - .5) * 1.2)), s = T.leaf * (.8 + .4 * R()), a1 = ao(p), rn = R(), z = R() > .5; d.normalize(); p.addScaledVector(d, -s * .3);
    out[0].leaf.card(p, d, f, s * (T.wide || 1), s, T.tiles[q % T.tiles.length], a1, rn, N, .3, z); if (q % 5 < 3) out[1].leaf.card(p, d, f, s * 1.25 * (T.wide || 1), s * 1.22, T.tiles[0], a1, rn, N, 0, z); if (q % 5 === 0) out[2].leaf.card(p, d, f, s * 2, s * 1.9, T.tiles[0], a1, rn, N, 0, z);
  }
  return out;
}
const oval = (lo, k = 1) => t => Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(t, lo))), k);
// h, r: model size in metres; cy, ry: middle and half height of the crown; far: shift to the bare-twig picture in winter
const KINDS = [
  { n: 'maple', make: broadleaf, h: 13, r: 5, cy: .59, ry: .41, base: .17, lead: .42, trunk: .24, env: oval(.72, .55), points: 760, rise: .10, lift: .35, cards: 640, leaf: 1.42, tiles: [0, 1], twig: [0, .5], bark: 0, seed: 11 },
  { n: 'maple2', make: broadleaf, h: 15, r: 4.6, cy: .58, ry: .42, base: .15, lead: .55, trunk: .25, env: oval(.8, .6), points: 760, rise: .16, lift: .35, cards: 640, leaf: 1.4, tiles: [1, 0], twig: [0, .5], bark: 0, seed: 29 },
  { n: 'elm', make: broadleaf, h: 18, r: 6, cy: .62, ry: .38, base: .24, lead: .30, trunk: .34, env: t => Math.pow(Math.sin(Math.PI * Math.pow(t, 1.25)), .6) * (.7 + .3 * t), points: 860, rise: .22, lift: .15, cards: 760, leaf: 1.6, tiles: [2, 3], twig: [-.5, .5], bark: 0, seed: 5 },
  { n: 'birch', make: broadleaf, h: 12, r: 2.5, cy: .59, ry: .41, base: .2, lead: .86, trunk: .12, env: oval(.68, .7), points: 480, rise: .2, lift: -.1, cards: 430, leaf: 1.05, tiles: [3], twig: [-.5, .5], bark: 2, seed: 17 },
  { n: 'spruce', make: spruce, h: 15, r: 2.9, cy: .42, ry: .56, trunk: .21, cards: 190, con: 1, bark: 1, seed: 3 },
  { n: 'pine', make: pine, h: 17, r: 3.9, cy: .60, ry: .40, base: .24, trunk: .24, env: t => Math.pow(Math.sin(Math.PI * clamp(.22 + t * .74, 0, 1)), .8), leaf: 1.25, dense: 1.15, con: 1, bark: 1, seed: 8 },
  { n: 'mound', make: shrub, h: 1, r: .8, cy: .42, ry: .56, stems: 0, cards: 100, leaf: .46, lift: .35, tiles: [11, 11], con: 1, bark: 0, seed: 2, low: 1 },
  { n: 'yew', make: shrub, h: 1, r: .9, cy: .38, ry: .58, stems: 0, cards: 110, leaf: .52, wide: .8, lift: .45, tiles: [14, 5], con: 1, bark: 0, seed: 4, low: 1 },
  { n: 'laurel', make: shrub, h: 1.4, r: .95, cy: .46, ry: .54, stems: 5, cards: 125, leaf: .58, lift: .5, tiles: [12, 12], con: 1, bark: 0, seed: 6, low: 1 },
  { n: 'bush', make: shrub, h: 1.6, r: .95, cy: .50, ry: .52, stems: 7, cards: 130, leaf: .62, lift: .6, tiles: [13, 13], twig: [.5, 0], bark: 0, seed: 9, low: 1 },
  { n: 'cedar', make: shrub, h: 3, r: .6, cy: .45, ry: .56, stems: 0, cards: 120, leaf: .8, wide: .8, lift: 1, column: 1, tiles: [10, 10], con: 1, bark: 0, seed: 7, low: 1 }
];
const c3 = l => l.map(c => new THREE.Color(c));
const TINT = {
  summer: [c3(['#42592c', '#4a6230', '#526a35', '#44592f']), c3(['#435a2d', '#4d6531', '#3b522a', '#50673a']), c3(['#4a6031', '#556b38', '#455a2f']), c3(['#5c743f', '#647b46', '#556d3b'])],
  fall: [c3(['#a34a26', '#b0622b', '#94392a', '#b57f35', '#7a7038']), c3(['#b4783a', '#a85630', '#96402e', '#b38f40', '#68703a']), c3(['#a8883e', '#97803c', '#82783c', '#6f7040']), c3(['#bb9d48', '#ad8f42', '#c0a855'])],
  winter: [c3(['#5f5750', '#554d47', '#675e57']), c3(['#5b534d', '#514a45', '#645c56']), c3(['#554d47', '#5f5852']), c3(['#58453f', '#654f48'])]
}, GREEN = { spruce: c3(['#3f5a3c', '#47624a', '#38523a', '#516d58']), pine: c3(['#4b6844', '#557250', '#466340']), mound: c3(['#4b6a2f', '#567535', '#5f7b3a']), yew: c3(['#35502b', '#3d5a2f']), laurel: c3(['#46652f', '#3f5c2c']), cedar: c3(['#46632f', '#4e6b36', '#415c33']) },
  BUSH = { summer: c3(['#516b35', '#486130', '#61763d', '#54663a']), fall: c3(['#98482c', '#a87638', '#83352c', '#8c7c3e']), winter: c3(['#5d5047', '#66584e', '#5e3a32']) };

/* ---------- plant shaders ---------- */
const IGN = 'float wn(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}';
const SUNK = `float sunk(vec3 p,vec3 s){float b=dot(p,s),q=b*b-dot(p,p)+1.;return .10+.90*exp(-1.15*(q>0.?max(0.,sqrt(q)-b):0.));}`;   // light left after crossing the crown
const VPAR = `attribute vec3 off,fx;uniform vec2 uSize,uCrown,uD,uTw;uniform vec3 uSun;uniform float uT,uLod;varying vec3 vK;flat varying vec2 vF;${SUNK}`;
const VPOS = `
  vec3 iS=vec3(1.);mat3 iM=mat3(1.);vec3 iO=vec3(0.);
  #ifdef USE_INSTANCING
    iM=mat3(instanceMatrix);iO=instanceMatrix[3].xyz;iS=vec3(length(iM[0]),length(iM[1]),length(iM[2]));
  #endif
  float iK=clamp(sqrt(iS.x*iS.y/(uSize.x*uSize.y)),.45,1.7);
  vec3 transformed=position+off*iK/iS;`;
const VSWAY = `{
  float hh=position.y*iS.y,ph=dot(iO.xz,vec2(.07,.05)),gu=.55+.45*sin(uT*.35+ph*.6);
  vec3 w=vec3(sin(uT*.9+ph)+.5*sin(uT*2.1+ph*2.3),0.,.6*sin(uT*.8+ph*1.4))*hh*hh*.00016*gu;
  w+=fx.x*(.012+.022*gu)*vec3(sin(uT*2.6+fx.z*37.+hh),.7*sin(uT*3.1+fx.z*51.),cos(uT*2.3+fx.z*23.+hh));
  transformed+=(transpose(iM)*w)/(iS*iS);
  vec3 cp=vec3(position.x,(position.y-uCrown.x)/uCrown.y,position.z)+off*iK/iS*.6,cs=(transpose(iM)*uSun)/(iS*iS);cs.y/=uCrown.y;
  vK=vec3(fx.y,sunk(cp,normalize(cs)),fx.z);
  float ds=distance(cameraPosition,iO),a0=1.-smoothstep(uD.x-3.,uD.x+3.,ds),a1=1.-smoothstep(uD.y-6.,uD.y+6.,ds);vF=uLod<.5?vec2(0.,a0):vec2(a0,a1);}`;
const FPAR = `varying vec3 vK;flat varying vec2 vF;uniform float uSnow;${IGN}`;
const FCUT = `{float g=wn(gl_FragCoord.xy);if(g<vF.x||g>=vF.y||g>smoothstep(.45,1.0,length(vViewPosition)))discard;}`;
// close by the leaf outline is cut sharply; further off the picture's alpha is taken as the share of light it stops
const FALPHA = (tx, uv, dx = `dFdx(${uv})`, dy = `dFdy(${uv})`) => `{vec2 z=vec2(textureSize(${tx},0)),qx=${dx}*z,qy=${dy}*z;float mp=.5*log2(max(dot(qx,qx),dot(qy,qy))),a=diffuseColor.a,fw=max(fwidth(a),.05);
  diffuseColor.a=mix(smoothstep(.42-fw*.5,.42+fw*.5,a),clamp(a*1.25+(wn(gl_FragCoord.xy+vK.z*91.)-.5)*.42*step(.02,a),0.,1.),smoothstep(.8,2.4,mp));if(diffuseColor.a<.12)discard;}`;
// after the lights: own shade inside the crown, light coming through the leaves
const glow = (leaf, far) => {
  const C = THREE.ShaderChunk.lights_fragment_begin, i = C.lastIndexOf('RE_Direct( directLight'); if (i < 0) return C;
  return C.slice(0, i) + `float shd=directLight.color.g/max(directionalLights[0].color.g,1e-4);directLight.color=directionalLights[0].color*mix(shd*mix(1.,vK.y,.45),vK.y*mix(.12,.95,vK.x*vK.x),${far});
    ` + C.slice(i) + `
    {float bk=pow(saturate(dot(geometryViewDir,-directionalLights[0].direction)),3.),thr=.10+.36*saturate(.35-dot(geometryNormal,directionalLights[0].direction))+.85*bk;
    reflectedLight.directDiffuse+=${leaf}*thr*directLight.color*material.diffuseColor*vec3(1.2,1.12,.45)*RECIPROCAL_PI;}`;
};
const AOEND = 'reflectedLight.indirectDiffuse*=vK.x;reflectedLight.indirectSpecular*=vK.x*vK.x;reflectedLight.directSpecular*=vK.x;';
const SNOWY = `{float up=(inverseTransformDirection(normal,viewMatrix)).y,lm=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.84,.90),uSnow*smoothstep(.42,.95,mix(.42,min(up,.8),.4)+wn(floor(gl_FragCoord.xy*.5))*.12+clamp((lm-.02)*4.,0.,.35))*.85);}`;
const patch = (s, at, t) => { if (!s.includes(at)) console.warn('shader chunk missing', at); return s.replace(at, () => t); };

// soft leaf edges write partial alpha; the canvas must stay opaque or the page shows through
const solid = m => Object.assign(m, { alphaToCoverage: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
function plantMaterial(leaf, U_, own) {
  const m = new THREE.MeshStandardMaterial({ roughness: leaf ? .72 : .95, metalness: 0, side: leaf ? THREE.DoubleSide : THREE.FrontSide });
  if (leaf) solid(m);
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U_, own); let v = s.vertexShader, f = s.fragmentShader;
    v = patch(v, '#include <common>', '#include <common>\n' + VPAR); v = patch(v, '#include <begin_vertex>', VPOS + VSWAY);
    v = patch(v, '#include <uv_vertex>', '#include <uv_vertex>\n' + (leaf ? 'vMapUv+=uTw;' : '')); v = patch(v, '#include <fog_vertex>', '#include <fog_vertex>\nif(vF.y<=vF.x)gl_Position=vec4(2.,2.,2.,1.);');
    f = patch(f, '#include <common>', '#include <common>\n' + FPAR);
    if (leaf) {
      f = patch(f, '#include <map_fragment>', FCUT + `vec4 tx=texture2D(map,vMapUv);vec3 al=min(tx.rgb*5.,vec3(3.2));al=mix(vec3(dot(al,vec3(.3,.6,.1))),al,.55);
        diffuseColor.rgb=al*(1.+(vK.z-.5)*vec3(.42,.24,-.10))*(.80+.20*vK.x);diffuseColor.a=tx.a;` + FALPHA('map', 'vMapUv'));
      f = patch(f, '#include <normal_fragment_begin>', 'float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;' + SNOWY);
    } else {
      f = patch(f, '#include <map_fragment>', FCUT + 'vec4 tx=texture2D(map,vMapUv);tx.rgb=mix(vec3(dot(tx.rgb,vec3(.33))),tx.rgb,.62);diffuseColor.rgb*=tx.rgb;');
      f = patch(f, '#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{float up=inverseTransformDirection(normal,viewMatrix).y;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.84,.9),uSnow*smoothstep(.45,.8,up));}');
    }
    f = patch(f, '#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.specularColor*=.35;material.specularF90=.3;');
    f = patch(f, '#include <lights_fragment_begin>', glow(leaf ? '(1.-.8*uSnow)' : '0.', 'smoothstep(48.,82.,length(vViewPosition))'));
    f = patch(f, '#include <lights_fragment_end>', '#include <lights_fragment_end>\n' + AOEND);
    s.vertexShader = v; s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => 'plant' + leaf; return m;
}
function plantDepth(U_, own, leaf) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U_, own);
    s.vertexShader = patch(patch(s.vertexShader, '#include <common>', '#include <common>\nattribute vec3 off;uniform vec2 uSize,uTw;'), '#include <begin_vertex>', VPOS).replace('#include <uv_vertex>', '#include <uv_vertex>\n' + (leaf ? 'vMapUv+=uTw;' : ''));
    if (leaf) s.fragmentShader = patch(s.fragmentShader, '#include <map_fragment>', '#include <map_fragment>\n{vec2 q=vMapUv*vec2(textureSize(map,0)),qx=dFdx(q),qy=dFdy(q);diffuseColor.a*=1.+.12*max(0.,.5*log2(max(dot(qx,qx),dot(qy,qy))));}');
  };
  m.customProgramCacheKey = () => 'plantdepth' + leaf; return m;
}

/* far plants: pictures taken from eight sides and from above, lit by the same rules as the models */
const TW = 192, TH = 256, NA = 8, NB = 4, COLS = NA + NB, EL = .87;
function farMaterial(U_, own) {
  const m = solid(new THREE.MeshStandardMaterial({ roughness: .8, metalness: 0, side: THREE.DoubleSide }));
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U_, own);
    s.vertexShader = patch(patch(s.vertexShader, '#include <common>', `#include <common>
      attribute vec4 iA,iB;attribute vec3 iC;uniform vec4 uBox[${KINDS.length}],uCr[${KINDS.length}];uniform vec2 uDs,uDl;varying vec2 vQ;flat varying vec4 vTl;flat varying vec3 vT,vCs;flat varying vec2 vF,vMx;flat varying mat3 vB;`), '#include <begin_vertex>', `
      int kd=int(iB.z+.5);vec4 bx=uBox[kd],cr=uCr[kd];vec3 o=iA.xyz,dv=cameraPosition-(o+vec3(0.,iA.w*.5,0.));float ds=distance(cameraPosition,o),lh=max(length(dv.xz),1e-3);
      vec3 tw=vec3(dv.x,0.,dv.z)/lh,rt=vec3(tw.z,0.,-tw.x);float el=atan(dv.y,lh),e=smoothstep(.22,.72,el);
      float te=e*${EL.toFixed(2)},ce=cos(te),se=sin(te);vec3 upv=normalize(vec3(-tw.x*se,ce,-tw.z*se)),fw=cross(rt,upv);
      float kr=iB.x/cr.x,kh=iA.w/cr.y,y0=bx.y*kh,y1=bx.z*kh,wr=bx.x*kr;
      float lo=y0*ce-wr*se,hi=y1*ce+wr*se;                       // same framing as the pictures
      vec3 transformed=o+rt*position.x*wr+upv*mix(lo,hi,position.y+.5)+fw*wr*.35*position.y*0.;
      float az=atan(tw.x,tw.z)-iB.y,q=mod(az/6.2831853,1.);
      float fa=q*${NA}.,ia=floor(fa),fb=q*${NB}.,ib=floor(fb);
      vTl=vec4(mod(ia,${NA}.),mod(ia+1.,${NA}.),${NA}.+mod(ib,${NB}.),${NA}.+mod(ib+1.,${NB}.));
      vMx=vec2(e>.5?smoothstep(.3,.7,fb-ib):smoothstep(.3,.7,fa-ia),smoothstep(.35,.65,e));vQ=vec2(position.x*.5+.5,position.y+.5);
      vT=iC;vB=mat3(rt,upv,fw);vCs=vec3(iB.x,cr.w*iA.w,iB.z);vec2 dd=cr.z>.5?uDs:uDl;vF=vec2(1.-smoothstep(dd.y-6.,dd.y+6.,ds),2.);`)
      .replace('#include <fog_vertex>', '#include <fog_vertex>\nif(vF.x>=1.)gl_Position=vec4(2.,2.,2.,1.);');
    let f = s.fragmentShader;
    f = patch(f, '#include <common>', `#include <common>
      varying vec2 vQ;flat varying vec4 vTl;flat varying vec3 vT,vCs;flat varying vec2 vF,vMx;flat varying mat3 vB;uniform sampler2D tAl,tNo;uniform vec3 uSun;uniform float uSnow;uniform float uSn[${KINDS.length}];vec3 vK,wN;${IGN}${SUNK}`);
    f = patch(f, '#include <map_fragment>', `
      float g=wn(gl_FragCoord.xy);if(g<vF.x)discard;float g2=fract(g*7.31+.37),g3=fract(g*3.77+.11);
      float col=g3<vMx.y?(g2<vMx.x?vTl.w:vTl.z):(g2<vMx.x?vTl.y:vTl.x);
      vec2 tq=clamp(vQ,.006,.994),gu=vec2((col+tq.x)/${COLS}.,(vCs.z+tq.y)/${KINDS.length}.),gx=dFdx(vQ)/vec2(${COLS}.,${KINDS.length}.),gy=dFdy(vQ)/vec2(${COLS}.,${KINDS.length}.);
      vec4 ta=textureGrad(tAl,gu,gx,gy),tn=textureGrad(tNo,gu,gx,gy);{float iv=1./max(ta.a,.02);ta.rgb=min(ta.rgb*iv,1.);tn=min(tn*iv,1.);}vec3 n0=vec3(tn.xy*2.-1.,0.);n0.z=sqrt(max(0.,1.-dot(n0,n0)));wN=normalize(vB*n0);
      vec3 al=ta.rgb*ta.rgb;float lf=smoothstep(.3,.7,tn.b);diffuseColor.rgb=mix(al,al*3.2*vT,lf);diffuseColor.a=ta.a;
      vK=vec3(tn.a,sunk(wN*.86,normalize(uSun/vCs.xyx)),fract(vCs.x*3.7+vCs.y));` + FALPHA('tAl', 'gu', 'gx', 'gy'));
    f = patch(f, '#include <normal_fragment_begin>', 'float faceDirection=1.;vec3 normal=normalize((viewMatrix*vec4(wN,0.)).xyz);vec3 nonPerturbedNormal=normal;' + SNOWY.replace('uSnow*', 'uSn[int(vCs.z+.5)]*'));
    f = patch(f, '#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.specularColor*=.35;material.specularF90=.3;');
    f = patch(f, '#include <lights_fragment_begin>', glow('lf*(1.-.8*uSn[int(vCs.z+.5)])', '1.')); f = patch(f, '#include <lights_fragment_end>', '#include <lights_fragment_end>\n' + AOEND);
    s.fragmentShader = f;
  };
  return m;
}
const SHOT = () => new THREE.ShaderMaterial({
  glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { map: { value: null }, uSize: { value: null }, uTw: { value: null }, leaf: { value: 1 }, tone: { value: new THREE.Color() } },
  vertexShader: 'in vec3 off,fx;uniform vec2 uSize,uTw;uniform float leaf;out vec2 q;out vec3 nn,vK;void main(){q=uv+(leaf>.5?uTw:vec2(0.));nn=(viewMatrix*vec4(normal,0.)).xyz;vK=fx;gl_Position=projectionMatrix*viewMatrix*vec4(position*uSize.xyx+off,1.);}',
  fragmentShader: `precision highp float;in vec2 q;in vec3 nn,vK;uniform sampler2D map;uniform float leaf;uniform vec3 tone;layout(location=0)out vec4 A;layout(location=1)out vec4 B;
    void main(){vec4 t=texture(map,q);vec3 c;if(leaf>.5){vec2 z=q*vec2(textureSize(map,0)),x=dFdx(z),y=dFdy(z);float mp=.5*log2(max(dot(x,x),dot(y,y)));if(t.a*(1.+.10*max(0.,mp))<mix(.42,.15+.7*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+vK.z*7.3),smoothstep(.8,2.4,mp)))discard;
      vec3 al=min(t.rgb*5.,vec3(3.2));al=mix(vec3(dot(al,vec3(.3,.6,.1))),al,.55);c=al*(1.+(vK.z-.5)*vec3(.42,.24,-.10))*(.80+.20*vK.y)/3.2;}
      else c=mix(vec3(dot(t.rgb,vec3(.33))),t.rgb,.62)*tone;
      vec3 n=normalize(nn);if(n.z<0.)n=normalize(vec3(n.xy,0.05));A=vec4(sqrt(c),1.);B=vec4(n.xy*.5+.5,leaf,vK.y);}`
});

export class Trees {
  constructor(D, T, scene, renderer, mobile) {
    this.T = T; this.scene = scene; scene.userData.trees = this; this.r = renderer; this.near = mobile ? 55 : 95; this.mobile = mobile; this.N = D.tree.length / 5;
    const sun = [...skies].pop()?.sd.value || V(.66, .66, .36).normalize(), list = [], id = Object.fromEntries(KINDS.map((k, i) => [k.n, i]));
    for (let i = 0; i < this.N; i++) {
      if (!D.tree[i * 5 + 2]) continue;      // taken out by tidy() in main.js
      const [x, n, h, r, con] = [D.tree[i * 5] / 10, D.tree[i * 5 + 1] / 10, D.tree[i * 5 + 2] / 10, D.tree[i * 5 + 3] / 10, D.tree[i * 5 + 4]], a = hash(i, 21), q = r / h;
      const k = con ? (q > .19 && a < .30 ? 'pine' : 'spruce') : q < .235 || h < 15 && a < .13 ? 'birch' : h > 17 && a < .5 ? 'elm' : a < .72 ? 'maple' : 'maple2';
      list.push(x, T.at(x, n) - .06, n, h, con ? Math.max(r, h * .15) : r, id[k], i);
    }
    const lot = new Set(); for (let i = 0; i < D.car.length; i += 3) { const h = D.car[i + 2] / 100, c = Math.cos(h), g = Math.sin(h); for (let p = -2.8; p <= 2.8; p += .7) for (let q = -1.4; q <= 1.4; q += .7) lot.add(Math.floor((D.car[i] * U + c * p - g * q) / 1.6) * 1e5 + Math.floor((D.car[i + 1] * U + g * p + c * q) / 1.6)); }   // nothing grows under parked cars
    const sh = (x, n, h, k, r, i) => lot.has(Math.floor(x / 1.6) * 1e5 + Math.floor(n / 1.6)) || list.push(x, T.at(x, n) - .05, n, h, r, id[k], i);
    for (let i = 0, S = D.shrub.length / 3; i < S; i++) {     // planting beds repeat one kind along a wall, so the choice goes by place
      if (!D.shrub[i * 3 + 2]) continue; const x = D.shrub[i * 3] / 10, n = D.shrub[i * 3 + 1] / 10, h = clamp(D.shrub[i * 3 + 2] / 10, .5, 3), b = hash(Math.floor(x / 11), Math.floor(n / 11)), a = (b + hash(i, 3) * .22) % 1;
      if (h > 2.1 && a < .45) sh(x, n, h * 1.12, 'cedar', .28 * h * .8, i); else if (h > 1.55) sh(x, n, h, a < .3 ? 'laurel' : 'bush', .5 + h * .30, i); else sh(x, n, h, a < .30 ? 'mound' : a < .55 ? 'yew' : a < .75 ? 'laurel' : 'bush', .42 + h * .38, i);
    }
    (D.hedge || []).forEach((l, q) => { for (let i = 0; i + 3 < l.length; i += 2) { const x = l[i] * U, n = l[i + 1] * U, X = l[i + 2] * U - x, Y = l[i + 3] * U - n, L = Math.hypot(X, Y), m = Math.ceil(L / .62); for (let k = 0; k < m; k++) { const t = (k + .5) / m; sh(x + X * t, n + Y * t, 1.32 + hash(k, q) * .1, 'mound', .74, k); } } });
    const M = this.M = list.length / 7, Kn = KINDS.length; this.k = new Uint8Array(M); this.a = new Float32Array(M * 8); this.tint = new Float32Array(M * 3); this.id = new Int32Array(M);
    const num = new Array(Kn).fill(0); for (let i = 0; i < M; i++) { const [x, y, n, h, r, k, s] = list.slice(i * 7, i * 7 + 7), w = hash(s, 5) * 6.2832; this.k[i] = k; this.id[i] = s; num[k]++; this.a.set([x, y, -n, h, r, w, Math.cos(w), Math.sin(w)], i * 8); }
    this.t0 = performance.now(); this.uT = { value: 0 }; this.pics = { leaf: blank(true, mobile ? 2 : 8), b: [0, 1, 2].map(() => blank(true, 4, true)), n: [0, 1, 2].map(() => blank(false, 2, true)) };
    this.dl = { value: new THREE.Vector2() }; this.ds = { value: new THREE.Vector2() }; this.spans();
    const inst = (g, m, c) => { const q = new THREE.InstancedMesh(g, m, c); q.frustumCulled = false; q.castShadow = false; q.count = 0; scene.add(q); return q; };
    const tint = q => { q.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(q.instanceMatrix.count * 3), 3); return q; };
    const ghost = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), ghostLeaf = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, map: this.pics.leaf, alphaTest: .42, side: THREE.DoubleSide });
    this.kinds = KINDS.map((K, i) => {
      const g = K.make(mobile ? { ...K, cards: K.cards * .6 | 0, points: K.points * .6 | 0, leaf: K.leaf * 1.25 } : K).map(o => ({ leaf: o.leaf.build(), bark: o.bark.build() })), c = Math.max(1, num[i]);
      const own = { uSize: { value: new THREE.Vector2(K.r, K.h) }, uCrown: { value: new THREE.Vector2(K.cy, K.ry) }, uTw: { value: new THREE.Vector2() }, uD: K.low ? this.ds : this.dl, uSnow: { value: 0 } }, com = { uSun: { value: sun }, uT: this.uT };
      const mk = (leaf, lod) => { const m = plantMaterial(leaf, com, { ...own, uLod: { value: lod } }); if (leaf) m.map = this.pics.leaf; else { m.map = this.pics.b[K.bark]; m.normalMap = this.pics.n[K.bark]; m.normalScale.set(1.1, -1.1); m.color.set(K.bark === 2 ? '#f4f0ea' : K.con ? '#c9c2ba' : '#cfccc6'); } return m; };
      const lod = [0, 1].map(l => { const n = Math.min(c, K.low ? [500, 1400][l] : [360, 1600][l]), a = tint(inst(g[l].leaf, mk(1, l), n)), b = inst(g[l].bark, mk(0, l), n); b.instanceMatrix = a.instanceMatrix; a.receiveShadow = b.receiveShadow = true; return { leaf: a, bark: b, n: 0, cap: n }; });
      const shade = [0, 1].map(l => { const n = Math.min(c, l ? 3000 : 900), a = inst(g[l + 1].leaf, ghostLeaf, n), b = inst(g[l + 1].bark, ghost, n); b.instanceMatrix = a.instanceMatrix; const s = { leaf: a, bark: b, n: 0, cap: n }; a.customDepthMaterial = plantDepth({}, own, 1); b.customDepthMaterial = plantDepth({}, own, 0);
        for (const q of [a, b]) { q.castShadow = true; q.onBeforeShadow = (r, o, cam, sc) => { q.count = (sc.right > (mobile ? 60 : 100)) === !!l ? s.n : 0; }; q.onAfterShadow = () => { q.count = 0; }; } return s; });
      const bx = V(0, 1e9, -1e9), p = g[0].leaf.attributes.position, o = g[0].leaf.attributes.off; for (let j = 0; j < p.count; j++) { const y = p.getY(j) * K.h + o.getY(j); bx.x = Math.max(bx.x, Math.hypot(p.getX(j) * K.r + o.getX(j), p.getZ(j) * K.r + o.getZ(j))); bx.y = Math.min(bx.y, y); bx.z = Math.max(bx.z, y); } bx.y = Math.min(bx.y, -.05);
      return { K, g, own, lod, shade, bx, num: c };
    });
    // the far plants
    const q = new THREE.InstancedBufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute([-1, -.5, 0, 1, -.5, 0, 1, .5, 0, -1, .5, 0], 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); q.setIndex([0, 1, 2, 0, 2, 3]);
    this.fA = new THREE.InstancedBufferAttribute(new Float32Array(M * 4), 4); this.fB = new THREE.InstancedBufferAttribute(new Float32Array(M * 4), 4); this.fC = new THREE.InstancedBufferAttribute(new Float32Array(M * 3), 3); q.setAttribute('iA', this.fA); q.setAttribute('iB', this.fB); q.setAttribute('iC', this.fC); q.instanceCount = 0;
    this.uSn = { value: new Array(Kn).fill(0) }; const S = mobile ? .5 : 1; this.shot = new THREE.WebGLRenderTarget(COLS * TW * S, Kn * TH * S, { count: 2, samples: 4, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, colorSpace: THREE.NoColorSpace }); this.shot.textures.forEach(t => { t.anisotropy = 1; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; });
    this.far = new THREE.Mesh(q, farMaterial({ uSun: { value: sun }, uDs: this.ds, uDl: this.dl, uBox: { value: this.kinds.map(k => new THREE.Vector4(k.bx.x, k.bx.y, k.bx.z, 0)) }, uCr: { value: KINDS.map(K => new THREE.Vector4(K.r, K.h, K.low ? 1 : 0, K.ry)) } }, { tAl: { value: this.shot.textures[0] }, tNo: { value: this.shot.textures[1] }, uSnow: { value: 0 }, uSn: this.uSn }));
    this.far.frustumCulled = false; scene.add(this.far);
    this.order = new Int32Array(M); this.dist = new Float32Array(M); this.head = new Int32Array(64); this.v = { x: 1e9, y: 0, n: 1e9, d: V(0, 0, 0) }; this.dir = V(0, 0, 0); this.sh = { x: 1e9, n: 1e9 }; this.last = null;
    const P = this.pics, z = mobile ? 512 : 0; this.ready = Promise.all([picture(P.leaf, mobile ? 'leaf1k.webp' : 'leaf.webp'), ...P.b.map((t, i) => picture(t, `bark${i}.webp`, z)), ...P.n.map((t, i) => picture(t, `bark${i}n.webp`, z))]).then(() => { this.loaded = true; if (this.S) this.picture(); }).catch(e => console.warn('plant pictures', e));
  }
  spans() { const n = this.near; this.dl.value.set(this.mobile ? 16 : Math.min(38, n * .42), n); this.ds.value.set(this.mobile ? 8 : 15, n * .55); this.was = n; }
  season(S, name) {
    this.S = S; this.name = name; const q = new THREE.Color(), w = name === 'winter';
    for (let i = 0; i < this.M; i++) {
      const K = KINDS[this.k[i]], s = this.id[i], P = K.n === 'bush' ? BUSH[name] : K.con ? GREEN[K.n] : TINT[name][Math.min(this.k[i], 3)], g = K.low ? hash(Math.floor(this.a[i * 8] / 11), 4) * .7 + hash(s, 8) * .3 : hash(s, 8);
      if (name === 'summer' && K.n === 'maple2' && hash(s, 31) < .16) q.set('#43212a'); else q.copy(P[g * P.length | 0]).lerp(P[hash(s, 12) * P.length | 0], .35 * hash(s, 13)).multiplyScalar(.86 + .30 * hash(s, 2)); if (name === 'fall' && !K.con) { const g = q.r * .3 + q.g * .6 + q.b * .1; q.lerp(new THREE.Color(g, g * .92, g * .75), .22); } if (w && K.con) q.lerp(new THREE.Color(.10, .10, .07), .22); q.toArray(this.tint, i * 3);
    }
    this.kinds.forEach((k, i) => { const t = w && k.K.twig; k.own.uTw.value.set(t ? t[0] : 0, t ? t[1] : 0); k.own.uSnow.value = S.snow * (k.K.con ? .8 : .10); this.uSn.value[i] = k.own.uSnow.value; });
    for (const u of skies) u.row.value = name === 'summer' ? 0 : 1; if (this.loaded) this.picture(); this.v.x = this.sh.x = 1e9;
  }
  // photograph every kind of plant for use far away
  picture() {
    const r = this.r, k = this.shot.width / (COLS * TW), w = TW * k, h = TH * k;
    if (!this.studio) {                      // all pictures in one pass: a layer per kind, a small camera per view
      const sc = new THREE.Scene(), cams = [];
      this.kinds.forEach((K, j) => {
        for (const leaf of [1, 0]) { const m = SHOT(), u = m.uniforms, q = new THREE.Mesh(leaf ? K.g[0].leaf : K.g[0].bark, m); u.map.value = leaf ? this.pics.leaf : this.pics.b[K.K.bark]; u.uSize.value = K.own.uSize.value; u.uTw.value = K.own.uTw.value; u.leaf.value = leaf; u.tone.value.set(K.K.bark === 2 ? '#f4f0ea' : K.K.con ? '#c9c2ba' : '#cfccc6'); q.frustumCulled = false; q.layers.set(j + 1); sc.add(q); }
        for (let c = 0; c < COLS; c++) {
          const a = c < NA ? c / NA * 6.2832 : (c - NA) / NB * 6.2832, e = c < NA ? 0 : EL, W = K.bx.x, ce = Math.cos(e), se = Math.sin(e), D = 60, q = new THREE.OrthographicCamera(-W, W, K.bx.z * ce + W * se, K.bx.y * ce - W * se, 1, 120);
          q.position.set(Math.sin(a) * ce * D, se * D, Math.cos(a) * ce * D); q.lookAt(0, 0, 0); q.updateMatrixWorld(); q.layers.set(j + 1); q.viewport = new THREE.Vector4(c * w, j * h, w, h); cams.push(q);
        }
      });
      const all = new THREE.ArrayCamera(cams); all.layers.enableAll(); this.studio = { sc, all };
    }
    const rt = r.getRenderTarget(), cc = r.getClearColor(new THREE.Color()).clone(), ca = r.getClearAlpha(), tm = r.toneMapping, su = r.shadowMap.enabled;
    r.shadowMap.enabled = false; r.toneMapping = THREE.NoToneMapping; r.setClearColor(0, 0); r.setRenderTarget(this.shot); r.clear(); r.render(this.studio.sc, this.studio.all);
    r.setRenderTarget(rt); r.setClearColor(cc, ca); r.toneMapping = tm; r.shadowMap.enabled = su; this.v.x = this.sh.x = 1e9;
  }
  put(m, j, o) { const e = m.instanceMatrix.array, w = j * 16, a = this.a, h = a[o + 3], r = a[o + 4], c = a[o + 6] * r, s = a[o + 7] * r; e[w] = c; e[w + 1] = 0; e[w + 2] = -s; e[w + 3] = 0; e[w + 4] = 0; e[w + 5] = h; e[w + 6] = 0; e[w + 7] = 0; e[w + 8] = s; e[w + 9] = 0; e[w + 10] = c; e[w + 11] = 0; e[w + 12] = a[o]; e[w + 13] = a[o + 1]; e[w + 14] = a[o + 2]; e[w + 15] = 1; }
  sent(b, n) { b.clearUpdateRanges(); if (n) { b.addUpdateRange(0, n * b.itemSize); b.needsUpdate = true; } }
  update(cam, x, n, force) {
    this.uT.value = (performance.now() - this.t0) / 1000; if (this.near !== this.was) { this.spans(); force = true; }
    const d = this.dir, L = this.v, cy = cam.position.y; cam.getWorldDirection(d);
    if (!force && Math.hypot(L.x - x, L.n - n, L.y - cy) < 3 && d.dot(L.d) > .985) return; L.x = x; L.n = n; L.y = cy; L.d.copy(d);
    const dl = Math.hypot(d.x, d.z) || 1, dx = d.x / dl, dz = d.z / dl, cosL = Math.cos(Math.min(Math.PI, cam.fov * Math.PI / 360 * Math.max(cam.aspect, 1) + .55)), look = Math.abs(d.y) < .75, z0 = -n, a = this.a, H = this.head, dist = this.dist, order = this.order, Q = 63 / 300;
    if (force || Math.hypot(this.sh.x - x, this.sh.n - n) > 10) {   // who throws shadows: independent of where one looks
      this.sh.x = x; this.sh.n = n; for (const k of this.kinds) k.shade[0].n = k.shade[1].n = 0; const R0 = this.mobile ? 85 : 128, R1 = this.mobile ? 180 : 345;
      for (let i = 0; i < this.M; i++) { const o = i * 8, D = Math.hypot(a[o] - x, a[o + 2] - z0), k = this.kinds[this.k[i]], w = k.shade[0], v = k.shade[1]; if (D < R0 && w.n < w.cap) this.put(w.leaf, w.n++, o); if (D < (k.K.low ? 120 : R1) && v.n < v.cap) this.put(v.leaf, v.n++, o); }
      for (const k of this.kinds) for (const s of k.shade) this.sent(s.leaf.instanceMatrix, s.n); this.last = { x, n };
    }
    H.fill(0); let m = 0;                    // near ones first, which saves the graphics card work
    for (let i = 0; i < this.M; i++) { const o = i * 8, X = a[o] - x, Z = a[o + 2] - z0, D2 = X * X + Z * Z; if (D2 > 1600 && look && X * dx + Z * dz < cosL * Math.sqrt(D2)) { dist[i] = -1; continue; } const Y = a[o + 1] - cy, D = Math.sqrt(D2 + Y * Y); if (KINDS[this.k[i]].low && D > 420) { dist[i] = -1; continue; } dist[i] = D; H[Math.min(62, D * Q | 0) + 1]++; m++; }
    for (let b = 1; b < 64; b++) H[b] += H[b - 1]; for (let i = 0; i < this.M; i++) if (dist[i] >= 0) order[H[Math.min(62, dist[i] * Q | 0)]++] = i;
    for (const k of this.kinds) k.lod[0].n = k.lod[1].n = 0; let f = 0; const l0 = this.dl.value, s0 = this.ds.value, A = this.fA.array, B = this.fB.array, C = this.fC.array, t = this.tint;
    for (let q = 0; q < m; q++) {
      const i = order[q], o = i * 8, D = dist[i], k = this.kinds[this.k[i]], u = k.K.low ? s0 : l0; let e = k.lod[0];
      if (D < u.x + 7 && e.n < e.cap) { this.put(e.leaf, e.n, o); const c = e.leaf.instanceColor.array, w = e.n++ * 3; c[w] = t[i * 3]; c[w + 1] = t[i * 3 + 1]; c[w + 2] = t[i * 3 + 2]; }
      e = k.lod[1]; if (D > u.x - 7 && D < u.y + 10 && e.n < e.cap) { this.put(e.leaf, e.n, o); const c = e.leaf.instanceColor.array, w = e.n++ * 3; c[w] = t[i * 3]; c[w + 1] = t[i * 3 + 1]; c[w + 2] = t[i * 3 + 2]; }
      if (D > u.y - 10) { const w = f * 4; A[w] = a[o]; A[w + 1] = a[o + 1]; A[w + 2] = a[o + 2]; A[w + 3] = a[o + 3]; B[w] = a[o + 4]; B[w + 1] = a[o + 5]; B[w + 2] = this.k[i]; C[f * 3] = t[i * 3]; C[f * 3 + 1] = t[i * 3 + 1]; C[f * 3 + 2] = t[i * 3 + 2]; f++; }
    }
    for (const k of this.kinds) for (const e of k.lod) { e.leaf.count = e.bark.count = e.n; e.leaf.visible = e.bark.visible = e.n > 0 && !!this.loaded; this.sent(e.leaf.instanceMatrix, e.n); this.sent(e.leaf.instanceColor, e.n); }
    this.far.geometry.instanceCount = f; this.far.visible = f > 0 && !!this.loaded; this.sent(this.fA, f); this.sent(this.fB, f); this.sent(this.fC, f);
  }
}

/* ---------- cars ---------- */
// x along the car (front at +), y up. Each body is a skin stretched over cross sections; lamps, glass, seams and
// plates are drawn by the shader from the position on the body.
// st: [x, belt height, top height, half width, sill height]; ws/rs: foot and head of the windscreen and rear window
const CARS = [
  { n: 'sedan', L: 4.75, wh: [1.42, -1.36], wr: .33, st: [[-2.37, .74, .80, .74, .36], [-2.33, .90, .97, .82, .28], [-2.05, .94, 1.06, .88, .24], [-1.72, .95, 1.09, .90, .22], [-1.10, .95, 1.36, .915, .2], [-.55, .945, 1.445, .92, .2], [-.05, .94, 1.46, .92, .2], [.32, .93, 1.42, .92, .2], [.78, .92, 1.20, .915, .2], [1.16, .91, 1.02, .91, .2], [1.70, .84, .94, .895, .22], [2.10, .80, .87, .86, .23], [2.30, .73, .78, .80, .25], [2.375, .63, .67, .73, .29]], ws: [1.12, .30], rs: [-1.72, -.98], side: [-1.45, .95], pil: [-.18], doors: [1.02, -.18, -1.12] },
  { n: 'suv', L: 4.6, wh: [1.40, -1.33], wr: .365, st: [[-2.30, .84, .92, .80, .42], [-2.26, 1.02, 1.16, .87, .34], [-2.12, 1.05, 1.42, .905, .28], [-1.90, 1.06, 1.60, .92, .26], [-1.2, 1.05, 1.69, .93, .25], [-.4, 1.04, 1.70, .93, .25], [.15, 1.03, 1.65, .93, .25], [.62, 1.02, 1.42, .93, .25], [1.05, 1.01, 1.13, .925, .25], [1.65, .96, 1.06, .91, .27], [2.05, .93, 1.01, .885, .29], [2.24, .87, .93, .83, .31], [2.30, .78, .82, .77, .35]], ws: [1.02, .14], rs: [-2.24, -1.95], side: [-1.92, .84], pil: [-.12, -1.10], doors: [.95, -.12, -1.02] },
  { n: 'hatch', L: 4.2, wh: [1.30, -1.26], wr: .32, st: [[-2.10, .76, .84, .76, .38], [-2.06, .92, 1.02, .82, .30], [-1.88, .95, 1.24, .865, .25], [-1.55, .955, 1.41, .885, .22], [-.9, .95, 1.49, .895, .2], [-.2, .94, 1.50, .90, .2], [.25, .93, 1.45, .90, .2], [.70, .92, 1.23, .895, .2], [1.08, .91, 1.02, .89, .2], [1.55, .84, .94, .87, .22], [1.90, .79, .86, .84, .24], [2.05, .72, .77, .78, .26], [2.10, .64, .68, .72, .30]], ws: [1.05, .24], rs: [-2.02, -1.52], side: [-1.62, .86], pil: [-.18], doors: [.96, -.18, -1.02] },
  { n: 'pickup', L: 5.7, wh: [1.86, -1.76], wr: .40, st: [[-2.85, 1.05, 1.07, .90, .50], [-2.80, 1.12, 1.14, .945, .44], [-1.6, 1.13, 1.15, .96, .42], [-.92, 1.13, 1.15, .96, .42], [-.86, 1.13, 1.80, .96, .40], [-.45, 1.13, 1.87, .96, .38], [.15, 1.12, 1.88, .96, .38], [.62, 1.12, 1.82, .96, .38], [1.02, 1.11, 1.54, .96, .38], [1.40, 1.10, 1.23, .96, .38], [2.10, 1.08, 1.18, .95, .40], [2.55, 1.06, 1.15, .935, .41], [2.78, 1.02, 1.09, .90, .42], [2.85, .95, .99, .86, .45]], ws: [1.36, .60], rs: [-.93, -.85], side: [-.72, 1.18], pil: [.26], doors: [1.32, .26, -.70] }
];
function carGeo(K, fine) {
  const p = [], b = [], w = [], ix = [], S = K.st, N = fine ? 34 : 15, X = S.map(s => s[0]), at = x => { let i = 0; while (i < S.length - 2 && x > X[i + 1]) i++; const t = clamp((x - X[i]) / (X[i + 1] - X[i]), 0, 1); return S[i].map((v, k) => v + (S[i + 1][k] - v) * t); };
  const xs = [...X]; while (xs.length < N) { let g = 0, a = 0; for (let i = 0; i < xs.length - 1; i++) if (xs[i + 1] - xs[i] > g) { g = xs[i + 1] - xs[i]; a = i; } xs.splice(a + 1, 0, (xs[a] + xs[a + 1]) / 2); }
  const use = fine ? xs : X.filter((_, i) => i % 2 === 0 || i === X.length - 1 || /pickup/.test(K.n) && (i === 3 || i === 4)), rows = fine ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] : [0, 2, 4, 6, 7, 9];
  const ring = x => { const [, bl, tp, hw, sl] = at(x), c = tp - bl, cab = sstep(.10, .34, c), rw = hw * (.80 - .06 * cab); return [[hw * .93, sl], [hw * .975, sl + .10], [hw, sl + (bl - sl) * .52], [hw * .992, bl - .10], [hw * .955, bl], [hw * .955 + (rw - hw * .955) * (cab > .1 ? .52 : .45), bl + c * (cab > .1 ? .55 : .5)], [rw + .015, bl + c * (cab > .1 ? .90 : .82)], [rw - .07, tp - .012 * (1 + cab)], [rw * .5, tp + .012 + .012 * cab], [0, tp + .02 + .014 * cab]].map(q => [x, q[1], q[0], bl, tp]); };
  const V0 = (q, s) => { p.push(q[0], q[1], q[2] * s); b.push(q[3], q[4]); w.push(0); return p.length / 3 - 1; };
  const R = use.map(x => ring(x));
  for (const s of [1, -1]) { const id = R.map(r => rows.map(j => V0(r[j], s))); for (let i = 0; i < id.length - 1; i++) for (let j = 0; j < rows.length - 1; j++) { const a = id[i][j], c = id[i + 1][j], d = id[i + 1][j + 1], e = id[i][j + 1]; s > 0 ? ix.push(a, c, d, a, d, e) : ix.push(a, d, c, a, e, d); } 
    for (const [e, f] of [[0, -1], [R.length - 1, 1]]) { const r = R[e], l = rows.map(j => V0(r[j], s)), m = rows.map(j => V0([r[j][0], r[j][1], 0, r[j][3], r[j][4]], s)); for (let j = 0; j < rows.length - 1; j++) f * s > 0 ? ix.push(l[j], m[j], m[j + 1], l[j], m[j + 1], l[j + 1]) : ix.push(l[j], m[j + 1], m[j], l[j], l[j + 1], m[j + 1]); } }
  let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const n = [...g.attributes.normal.array];
  // weld the shading across the middle line
  for (let i = 0; i < p.length; i += 3) if (Math.abs(p[i + 2]) < 1e-4 && n[i + 1] > .3) { n[i + 2] = 0; const l = Math.hypot(n[i], n[i + 1]); n[i] /= l; n[i + 1] /= l; }
  const add = (geo, kind) => { const q = geo.index ? geo.toNonIndexed() : geo, a = q.attributes.position, m = q.attributes.normal, o = p.length / 3; for (let i = 0; i < a.count; i++) { p.push(a.getX(i), a.getY(i), a.getZ(i)); n.push(m.getX(i), m.getY(i), m.getZ(i)); b.push(0, 0); w.push(kind); ix.push(o + i); } };
  const M = S.map(s => s[3]).reduce((a, c) => Math.max(a, c));
  for (const x of K.wh) for (const s of [1, -1]) { const c = new THREE.CylinderGeometry(K.wr, K.wr, .22, fine ? 26 : 10, 1); c.rotateX(Math.PI / 2); c.translate(x, K.wr, s * (M - .135)); add(c, 1); }
  const box = (x, y, z, l, h, t, k) => { const c = new THREE.BoxGeometry(l, h, t); c.translate(x, y, z); add(c, k); };
  box(0, .5, 0, K.L - .5, .44, 1.16, 2);                                                               // dark underside and wheel wells
  if (fine) for (const s of [1, -1]) box(K.side[1] - .02, at(K.side[1])[1] + .09, s * (M + .07), .13, .13, .2, 3);  // mirrors
  if (K.n === 'pickup') { box(-1.86, 1.155, 0, 1.78, .03, 1.62, 4); }
  g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(b, 2)); g.setAttribute('aW', new THREE.Float32BufferAttribute(w, 1)); g.setIndex(ix); return g;
}
function carMaterial(K, u) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: .4, metalness: 0, clearcoat: 1, clearcoatRoughness: .04 }), f1 = v => v < 0 ? `(${(+v).toFixed(3)})` : (+v).toFixed(3), HL = f1(K.L / 2);
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = patch(patch(s.vertexShader, '#include <common>', '#include <common>\nattribute vec2 aB;attribute float aW;varying vec3 vL,vLn;varying vec2 vB2;flat varying float vWk,vId;'), '#include <begin_vertex>', '#include <begin_vertex>\nvL=position;vLn=normal;vB2=aB;vWk=aW;\n#ifdef USE_INSTANCING\nvId=fract(instanceMatrix[3].x*.37+instanceMatrix[3].z*.71);\n#endif');
    let f = s.fragmentShader;
    f = patch(f, '#include <common>', `#include <common>
      varying vec3 vL,vLn;varying vec2 vB2;flat varying float vWk,vId;uniform float uSnow;uniform vec3 zen,hor;float cR,cC,cM;
      float rb(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
      float hx(float n){return fract(sin(n*91.7)*4375.5);}`);
    f = patch(f, '#include <color_fragment>', `
      vec3 c=vec3(.5);
      #ifdef USE_COLOR
        c=vColor;
      #endif
      float x=vL.x,y=vL.y,z=abs(vL.z),px=max(fwidth(vL.x)+fwidth(vL.y)+fwidth(vL.z),.0004)*.7;cR=.42;cC=1.;cM=0.;
      #define FI(d) (1.-smoothstep(-px,px,d))
      if(vWk<.5){
        float wx=min(length(vec2(x-${f1(K.wh[0])},y-${f1(K.wr)})),length(vec2(x-${f1(K.wh[1])},y-${f1(K.wr)})));
        if(wx<${f1(K.wr + .055)}&&z>.55)discard;
        vec3 trim=vec3(.022);float belt=vB2.x,top=vB2.y,n0=abs(vLn.z);
        float lip=(1.-smoothstep(${f1(K.wr + .085)},${f1(K.wr + .085)}+px,wx))*step(.55,z)*${K.n === 'suv' || K.n === 'pickup' ? '1.' : '0.'};
        float low=1.-smoothstep(${f1(K.st[5][4] + .10)}-px,${f1(K.st[5][4] + .10)}+px,y);float dark=max(lip,low);
        // side windows
        float sideOn=step(.45,n0)*step(belt+.0,y);
        float gx=FI(max(${f1(K.side[0])}+(y-belt)*${K.n === 'pickup' ? '.02' : '.45'}-x,x-(${f1(K.side[1])}-(y-belt)*${f1((K.ws[0] - K.ws[1]) / .5)}))),gy=FI(max(belt+.035-y,y-(top-.085))),pl=1.;
        ${K.pil.map(q => `pl*=smoothstep(.03,.03+px,abs(x-${f1(q)}));`).join('')}
        float fr=sideOn*FI(max(max(${f1(K.side[0])}-.03+(y-belt)*${K.n === 'pickup' ? '.02' : '.45'}-x,x-(${f1(K.side[1])}+.05-(y-belt)*${f1((K.ws[0] - K.ws[1]) / .5)})),max(belt+.012-y,y-(top-.062))));
        float gl=sideOn*gx*gy*pl;dark=max(dark,fr);
        // windscreen and rear window
        float cw=step(n0,.62)*step(belt+.01,y);
        float wsD=max(max(${f1(K.ws[1])}-x,x-${f1(K.ws[0])}),z-(.76-.16*smoothstep(${f1(K.ws[0])},${f1(K.ws[1])},x)));
        float rsD=max(max(${f1(K.rs[0])}-x,x-${f1(K.rs[1])}),z-(.70-.10*smoothstep(${f1(K.rs[0])},${f1(K.rs[1])},x)));
        dark=max(dark,cw*FI(min(wsD,rsD)-.035));gl=max(gl,cw*FI(min(wsD,rsD)));
        ${K.n === 'pickup' ? `{float bw=step(vLn.x,-.4)*step(x,-.80)*step(-1.05,x);float bd=rb(vec2(vL.z,y-1.50),vec2(.66,.20),.05);gl=max(gl,bw*FI(bd));dark=max(dark,bw*FI(bd-.03));}` : ''}
        // seams, handles
        float seam=1e3;${K.doors.map(q => `seam=min(seam,max(abs(x-${f1(q)}-.05*(y-.6)),max(.32-y,y-belt)));`).join('')}
        seam=min(seam,max(abs(y-.36),max(${f1(K.doors[2])}-x,x-${f1(K.doors[0])})));seam=step(.6,n0)*(1.-smoothstep(.003,.004+px,seam))*(.004/(.004+px*.5));
        float hood=step(n0,.7)*step(.5,vLn.y)*(1.-smoothstep(.004,.005+px,min(abs(z-.70)+step(x,${f1(K.ws[0])}),abs(x-${f1(K.L / 2 - .28)})+step(.70,z))))*(.004/(.004+px*.5));
        float hd=step(.6,n0)*min(FI(rb(vec2(x-(${f1(K.doors[1])}+.17),y-(belt-.10)),vec2(.085,.013),.01)),1.);hd=max(hd,step(.6,n0)*FI(rb(vec2(x-(${f1(K.doors[2])}+.17),y-(belt-.09)),vec2(.085,.013),.01)));
        c*=1.-.75*max(seam,hood);c=mix(c,c*.55,hd);
        // the front
        float F=step(${f1(K.L / 2 - .46)},x),B=step(x,${f1(-K.L / 2 + .30)});vec3 led=vec3(0.);
        float yh=${f1(K.st[K.st.length - 1][1] + (K.n === 'pickup' ? -.05 : .015))},hl=F*FI(rb(vec2(z-.61,y-yh-.10*(z-.61)),vec2(.17,${K.n === 'pickup' ? '.075' : '.046'}),.03));
        float gr=F*step(.4,abs(vLn.x))*FI(rb(vec2(vL.z,y-${f1(K.st[K.st.length - 1][1] - (K.n === 'pickup' ? .12 : K.n === 'suv' ? .10 : .07))}),vec2(.42,${{ pickup: '.15', suv: '.095', sedan: '.06', hatch: '.055' }[K.n]}),.04)),g2=F*step(.4,abs(vLn.x))*FI(rb(vec2(vL.z,y-${f1(K.st[K.st.length - 1][4] + .03)}),vec2(.56,.05),.03));
        dark=max(dark,max(gr*(.82+.18*step(.5,fract(y*30.))),g2));
        if(hl>.01){vec2 e=vec2(z-.61,y-yh-.10*(z-.61));float bar=FI(abs(e.y-.022)-.007)*step(abs(e.x),.155),pr=max(FI(length(e-vec2(-.06,-.012))-.022),FI(length(e-vec2(.05,-.012))-.022));vec3 lens=mix(vec3(.10,.105,.11),vec3(.80,.82,.85),max(bar,pr*.8));c=mix(c,lens,hl);cR=mix(cR,.12,hl);}
        // the back
        float yt=${f1((K.st[1][1] + K.st[1][4]) / 2 + (K.n === 'pickup' ? .06 : .16))},tl=B*FI(rb(vec2(z-${K.n === 'pickup' ? '.84' : '.66'},y-yt),${K.n === 'pickup' ? 'vec2(.075,.17)' : K.n === 'suv' ? 'vec2(.17,.10)' : 'vec2(.19,.065)'},.03));
        if(tl>.01){vec3 r=vec3(.42,.012,.012)*(.75+.5*step(.5,fract(y*22.)));r=mix(r,vec3(.7),step(abs(y-yt+.03),.018)*step(z,.66));c=mix(c,r,tl);cR=mix(cR,.15,tl);dark*=1.-tl;}
        vec2 pq=vec2(vL.z,y-${f1(K.n === 'pickup' ? .62 : K.st[1][4] + .36)});float pt=step(x,0.)*step(vLn.x,-.5)*FI(rb(pq,vec2(.152,.076),.012));
        c=mix(c,trim,dark);cR=mix(cR,.75,dark);cC*=1.-.85*dark;
        if(pt>.01){vec2 k=(pq+vec2(.115,.02))/vec2(.0385,.052);float id=floor(k.x),ch=0.;vec2 fk=fract(k);if(id>=0.&&id<6.&&k.y>0.&&k.y<1.){vec2 cl=floor(fk*vec2(3.99,5.));ch=step(cl.x,2.)*step(.42,hx(vId*50.+id*7.+cl.x*3.+cl.y*11.));}
          vec3 q=mix(vec3(.72,.73,.74),vec3(.05,.10,.32),ch*(1.-smoothstep(.004,.012,px)));q=mix(q,vec3(.55,.08,.08),step(.048,pq.y)*step(abs(pq.x),.07));c=mix(c,q,pt);cR=mix(cR,.5,pt);cC*=1.-pt;}
        if(gl>.01){vec3 g=mix(vec3(.010,.013,.015),vec3(.045,.05,.052),smoothstep(belt,top,y)*.6);c=mix(c,g,gl);cR=mix(cR,.05,gl);cC=max(cC,gl);cM=gl;}
        float sn=uSnow*step(.55,vId)*smoothstep(.72,.93,vLn.y)*(1.-.35*gl);c=mix(c,vec3(.78,.82,.88),sn);cR=mix(cR,.95,sn);cC*=1.-sn;
        c=mix(c,c*vec3(.72,.70,.66)+vec3(.012,.011,.010),(1.-smoothstep(.25,.62,y))*.55*(1.-gl));                    // road dirt
      }else if(vWk<1.5){
        float wxs=x>0.?${f1(K.wh[0])}:${f1(K.wh[1])};vec2 q=vec2(x-wxs,y-${f1(K.wr)});float r=length(q)/${f1(K.wr)},a=atan(q.y,q.x)+vId*6.;cC=0.;
        c=vec3(.018);cR=.9;if(abs(vLn.z)>.5){float sp=abs(fract(a/6.2832*${vSpokes(K)}.)-.5)*2.,ho=smoothstep(.30,.42,sp-(.55-r)*.5)*step(.22,r)*step(r,.60);
          vec3 rim=mix(vec3(.42,.43,.45),vec3(.10),step(.72,vId));c=mix(c,rim*(1.-ho*.94),1.-smoothstep(.665,.68,r));if(r<.67){cR=.35;cM=.35*(1.-ho);}c*=1.-.5*step(.84,r)*step(r,.86);if(vL.z*vLn.z<0.)c=vec3(.01);}
      }else if(vWk<2.5||vWk>3.5){c=vec3(vWk>3.?.03:.006);cR=.95;cC=0.;}
      else{c*=.9;if(vLn.x<-.5){c=vec3(.05,.06,.07);cR=.05;}}
      diffuseColor.rgb=c;`);
    f = patch(f, '#include <roughnessmap_fragment>', 'float roughnessFactor=cR;'); f = patch(f, '#include <metalnessmap_fragment>', 'float metalnessFactor=0.;');
    f = patch(f, '#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat*=cC;');
    // what a glossy car shows most: the bright sky low down and the dark line of the horizon
    f = patch(f, '#include <opaque_fragment>', `{vec3 V=normalize(vViewPosition),R=inverseTransformDirection(reflect(-V,normal),viewMatrix);float fr=.04+.96*pow(1.-saturate(dot(V,normal)),5.);
      vec3 sk=mix(hor,zen,pow(saturate(R.y),.45));sk=mix(vec3(.05,.055,.045),sk,smoothstep(-.03,.10,R.y));outgoingLight+=max(cC,cM)*(fr+.035*cM)*sk*.75;}
      #include <opaque_fragment>`);
    s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => 'car' + K.n; return m;
}
const vSpokes = K => ({ sedan: 5, suv: 6, hatch: 7, pickup: 6 }[K.n]);
const PAINT = [['#d6d8d9', 24], ['#0d0e10', 17], ['#3c4146', 15], ['#a4a9ad', 13], ['#6c7175', 7], ['#17305c', 8], ['#7c1216', 8], ['#25507e', 3], ['#23362c', 2], ['#8d8471', 2], ['#4a1f16', 1]], KINDW = [['suv', 40], ['sedan', 24], ['hatch', 15], ['pickup', 21]];
const pick = (l, r) => { r *= l.reduce((s, q) => s + q[1], 0); for (const q of l) if ((r -= q[1]) < 0) return q[0]; return l[0][0]; };

export class Small {                          // cars and grass, only drawn close by (shrubs live with the trees)
  constructor(D, T, scene, trees, mask, mobile) {
    this.T = T; this.mask = mask; this.mobile = mobile; scene.userData.small = this; const M4 = new THREE.Matrix4(), C = new THREE.Color(), u = { uSnow: { value: 0 }, zen: { value: new THREE.Color() }, hor: { value: new THREE.Color() } }; this.u = u;
    // cars where the laser scan saw cars
    const K = this.K = D.car.length / 3; this.cx = new Float32Array(K); this.cz = new Float32Array(K); this.cy = new Float32Array(K); this.ck = new Uint8Array(K); this.cm = new Float32Array(K * 16); this.cc = new Float32Array(K * 3); const num = [0, 0, 0, 0];
    for (let i = 0; i < K; i++) {
      const x = D.car[i * 3] * U, n = D.car[i * 3 + 1] * U, a = D.car[i * 3 + 2] / 100 + (hash(i, 4) > .5 ? Math.PI : 0), y = T.at(x, n), ca = Math.cos(a), sa = Math.sin(a), f = V(ca * 2, T.at(x + ca * 2, n + sa * 2) - y, -sa * 2).normalize(), s = V(sa, T.at(x + sa, n - ca) - y, ca).normalize(), up = V().crossVectors(s, f).normalize();
      M4.makeBasis(f, up, s.crossVectors(f, up)); M4.setPosition(x, y + .01, -n); const z = .97 + hash(i, 6) * .06; M4.scale(V(z, z, z)); M4.toArray(this.cm, i * 16); C.set(pick(PAINT, hash(i, 7))).multiplyScalar(.9 + .2 * hash(i, 9)).toArray(this.cc, i * 3); this.cx[i] = x; this.cz[i] = -n; this.cy[i] = y; this.ck[i] = CARS.findIndex(c => c.n === pick(KINDW, hash(i, 11))); num[this.ck[i]]++;
    }
    this.cars = []; CARS.forEach((c, k) => { const mat = carMaterial(c, u); [0, 1].forEach(l => { const n = Math.max(1, l ? num[k] : Math.min(num[k], 220)), m = new THREE.InstancedMesh(carGeo(c, !l), mat, n); m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.count = 0; m.userData = { k, l, cap: n, n: 0 }; scene.add(m); this.cars.push(m); }); });
    this.at = { x: 1e9, n: 1e9 };
    // grass blades wrap round the walker: a thick ring close by, a thin one further out
    this.gr = new THREE.Group(); this.gr.userData.S = null; scene.add(this.gr); this.gu = { uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uT: trees.uT };
    const o = { p: [], c: [] }, NB = mobile ? 6 : 10; for (let b = 0; b < NB; b++) { const a = b * 2.4 + hash(b, 2), r = .012 + .085 * Math.sqrt((b + .5) / NB), x = Math.cos(b * 2.39996) * r, z = Math.sin(b * 2.39996) * r, h = .7 + .5 * hash(b, 1), w = .5 + .35 * hash(b, 3), l = .25 + .5 * hash(b, 4); for (const [s, t] of [[-1, 0], [1, 0], [0, 1]]) { o.p.push(x, t * h, z); o.c.push(Math.cos(a) * s * w, Math.sin(a) * s * w, Math.sin(a) * l * t, -Math.cos(a) * l * t); } }
    const mat = this.gm = this.grass(); this.rings = (mobile ? [[3.2, 1500], [8, 1800]] : [[4.5, 15000], [15, 26000]]).map(([R, n], q) => {
      const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(o.p.map((_, i) => +(i % 3 === 1)), 3)); g.setAttribute('bl', new THREE.Float32BufferAttribute(o.c, 4)); const a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iP', a);
      const e = new THREE.InstancedBufferAttribute(new Float32Array(n).fill(R), 1); g.setAttribute('iR', e); g.instanceCount = n; const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.receiveShadow = true; this.gr.add(m); const h = new Float32Array(n * 3); for (let i = 0; i < n; i++) { h[i * 3] = hash(i, 1 + q * 40) * 2 * R; h[i * 3 + 1] = hash(i, 2 + q * 40) * 2 * R; h[i * 3 + 2] = .72 + .55 * hash(i, 4 + q * 40); a.array[i * 4] = 1e7; } return { R, n, a, h };
    }); this.gx = { x: 1e9, n: 1e9 };
  }
  grass() {
    const m = new THREE.MeshStandardMaterial({ roughness: .9, side: THREE.DoubleSide, envMapIntensity: .5 });
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, this.gu);
      s.vertexShader = patch(patch(s.vertexShader, '#include <common>', `#include <common>\nattribute vec4 bl,iP;attribute float iR;uniform vec3 uA,uB;uniform float uT;varying vec3 vG;varying float vH;${W.NOISE}`), '#include <begin_vertex>', `
        vec2 p=vec2(iP.x,-iP.z);float ds=distance(cameraPosition,iP.xyz),k=iP.w*(1.-smoothstep(iR*.62,iR*.98,ds)),an=h21(p*3.7)*6.2832,ca=cos(an),sa=sin(an);
        float H=.052*k,wd=.0034*(1.+ds*.16);mat2 R=mat2(ca,sa,-sa,ca);vec2 q=R*(position.xz+bl.xy*wd*step(.001,k)+bl.zw*H*.9);
        q+=position.y*position.y*.006*vec2(sin(uT*1.7+p.x*.9+p.y*.4),cos(uT*1.4+p.y*.8));
        vec3 transformed=k<.02?vec3(0.,-9.,0.):iP.xyz+vec3(q.x,position.y*H-.004,q.y);
        float n1=fbm(p*.045),n2=fbm(p*.41+9.),n3=vn(p*3.1),dry=clamp(n1*.75+n2*.45-.12,0.,1.);
        vG=mix(uA,uB,clamp(dry+(h21(p*9.1)-.5)*.35,0.,1.))*(.9+.22*n3)*(.84+.3*n2)*(.80+.4*vn(p*11.))*(.85+.35*h21(p*5.3));vH=position.y;`);
      let f = patch(s.fragmentShader, '#include <common>', '#include <common>\nvarying vec3 vG;varying float vH;'); f = patch(f, '#include <color_fragment>', 'diffuseColor.rgb=vG*mix(.62,1.32,vH);');
      f = patch(f, '#include <normal_fragment_begin>', 'float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); s.fragmentShader = f;
    };
    return m;
  }
  season(S) { this.gu.uA.value.set(S.grassA); this.gu.uB.value.set(S.grassB); this.u.uSnow.value = S.snow; this.u.zen.value.set(S.zenith); this.u.hor.value.set(S.horizon); this.snow = S.snow; for (const m of this.gr.children) m.visible = !S.snow; }
  update(x, n) {
    const z = -n; if (Math.hypot(this.at.x - x, this.at.n - n) > 5) {
      this.at.x = x; this.at.n = n; const F = this.mobile ? 22 : 48, R = this.mobile ? 260 : 520; for (const m of this.cars) m.userData.n = 0;
      for (let i = 0; i < this.K; i++) { const D = Math.hypot(this.cx[i] - x, this.cz[i] - z); if (D > R) continue; let m = this.cars[this.ck[i] * 2 + (D < F ? 0 : 1)]; if (m.userData.n >= m.userData.cap) m = this.cars[this.ck[i] * 2 + 1]; const j = m.userData.n++, a = m.instanceMatrix.array, c = m.instanceColor.array; for (let q = 0; q < 16; q++) a[j * 16 + q] = this.cm[i * 16 + q]; c[j * 3] = this.cc[i * 3]; c[j * 3 + 1] = this.cc[i * 3 + 1]; c[j * 3 + 2] = this.cc[i * 3 + 2]; }
      for (const m of this.cars) { const k = m.userData.n; m.count = k; m.visible = k > 0; for (const b of [m.instanceMatrix, m.instanceColor]) { b.clearUpdateRanges(); if (k) { b.addUpdateRange(0, k * b.itemSize); b.needsUpdate = true; } } }
    }
    if (!this.gr.visible || this.snow || Math.hypot(this.gx.x - x, this.gx.n - n) < .3) return; this.gx.x = x; this.gx.n = n;
    for (const { R, n: N, a, h } of this.rings) {
      const e = a.array, w = 2 * R; let ch = false;
      for (let i = 0; i < N; i++) {
        const ox = h[i * 3], on = h[i * 3 + 1], X = ox + Math.floor((x - ox) / w + .5) * w, Y = on + Math.floor((n - on) / w + .5) * w, o = i * 4;
        if (Math.abs(e[o] - X) < .01 && Math.abs(e[o + 2] + Y) < .01) continue; ch = true; e[o] = X; e[o + 2] = -Y; e[o + 1] = this.T.at(X, Y); e[o + 3] = this.mask(X, Y) ? h[i * 3 + 2] : 0;
      }
      if (ch) a.needsUpdate = true;
    }
  }
}
