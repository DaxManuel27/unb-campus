// Kerbs with real height, sidewalk joints and road paint, built in 100 m squares as the walker comes near.
import * as THREE from 'three';
import { U } from './world.js';

const CS = 100;
export class Street {
  constructor(buf, D, T, mobile) {
    this.T = T; this.dom = D.dom; this.mobile = mobile; const [x0, n0, W, H] = D.dom, n = new Uint32Array(buf.buffer, buf.byteOffset, 4), b = new Uint16Array(buf.buffer, buf.byteOffset + 16); let o = 0; const cut = k => b.subarray(o, o += n[k]), runs = cut(0), co = cut(1), jo = cut(2), st = cut(3);
    const N = co.length / 3, X = this.X = new Float32Array(N), Y = this.Y = new Float32Array(N), Z = this.Z = new Float32Array(N); this.end = new Uint8Array(N);
    for (let i = 0; i < N; i++) { X[i] = x0 + co[i * 3] / 65535 * 1900; Y[i] = n0 + co[i * 3 + 1] / 65535 * 1900; Z[i] = co[i * 3 + 2] / 255; }
    let k = 0; for (const l of runs) { k += l; this.end[k - 1] = 1; }
    // which kerb segments lie near each 2 m cell
    this.gw = Math.ceil(W / 2); this.head = new Int32Array(this.gw * Math.ceil(H / 2)).fill(-1); const nx = [], id = [];
    this.cells = new Map(); this.cx = Math.ceil(W / CS); const cell = (x, y) => { const q = Math.floor((x - x0) / CS) + ',' + Math.floor((y - n0) / CS); let c = this.cells.get(q); if (!c) this.cells.set(q, c = { x: x0 + (Math.floor((x - x0) / CS) + .5) * CS, n: n0 + (Math.floor((y - n0) / CS) + .5) * CS, k: [], d: [], g: null }); return c; };
    this.cell = cell;
    for (let i = 0; i < N - 1; i++) {
      if (this.end[i]) continue; cell(X[i], Y[i]).k.push(i);
      const a = Math.max(0, Math.floor((Math.min(X[i], X[i + 1]) - 1.4 - x0) / 2)), c = Math.floor((Math.max(X[i], X[i + 1]) + 1.4 - x0) / 2), d = Math.max(0, Math.floor((Math.min(Y[i], Y[i + 1]) - 1.4 - n0) / 2)), e = Math.floor((Math.max(Y[i], Y[i + 1]) + 1.4 - n0) / 2);
      for (let v = d; v <= e; v++) for (let u = a; u <= c && u < this.gw; u++) { const q = v * this.gw + u; if (q >= this.head.length) continue; nx.push(this.head[q]); id.push(i); this.head[q] = nx.length - 1; }
    }
    this.nx = Int32Array.from(nx); this.id = Int32Array.from(id);
    for (let i = 0; i < jo.length; i += 5) { const x = x0 + jo[i] / 65535 * 1900, y = n0 + jo[i + 1] / 65535 * 1900, a = jo[i + 2] / 65535 * 6.28319, c = Math.cos(a), s = Math.sin(a), l = jo[i + 3] / 1000 - .03, r = jo[i + 4] / 1000 - .03; cell(x, y).d.push([x - c * r, y - s * r, x + c * l, y + s * l, .007, 0]); }
    for (let i = 0; i < st.length; i += 3) { const x = x0 + st[i] / 65535 * 1900, y = n0 + st[i + 1] / 65535 * 1900, a = st[i + 2] / 65535 * 6.28319, c = Math.cos(a) * 2.5, s = Math.sin(a) * 2.5; cell(x, y).d.push([x - c, y - s, x + c, y + s, .05, 1]); }
  }
  // how much the kerb lifts the ground on its outer side
  rise(x, n) {
    const [x0, n0] = this.dom, u = (x - x0) / 2 | 0, v = (n - n0) / 2 | 0; if (u < 0 || v < 0 || u >= this.gw) return 0;
    let e = this.head[v * this.gw + u], best = 9, h = 0; if (e === undefined) return 0;
    for (; e >= 0; e = this.nx[e]) {
      const i = this.id[e], ax = this.X[i], an = this.Y[i], dx = this.X[i + 1] - ax, dn = this.Y[i + 1] - an, L = dx * dx + dn * dn || 1e-6, t = Math.max(0, Math.min(1, ((x - ax) * dx + (n - an) * dn) / L)), ex = x - ax - dx * t, en = n - an - dn * t, d = Math.hypot(ex, en);
      if (d < best) { best = d; h = dx * en - dn * ex > 0 ? 0 : (this.Z[i] + (this.Z[i + 1] - this.Z[i]) * t) * .11 * Math.min(1, Math.max(0, 1 - (d - .16) / 1.15)); }
    }
    return best < 1.31 ? h : 0;
  }
  line(x, n, X, N, w, kind) { this.cell(x, n).d.push([x, n, X, N, w / 2, kind]); }
  start(scene, ground, mats) { this.scene = scene; this.m = [mats.curb, ground, mats.paint]; }
  build(c) {
    const { X, Y, Z, end, T } = this, G = new THREE.Group(), cp = [], cn = [], cu = [], ap = [], an = [], nv = [0, 0, 0], N0 = i => { const p = i && !end[i - 1] ? i - 1 : i, q = end[i] ? i : i + 1, dx = X[q] - X[p], dn = Y[q] - Y[p], l = Math.hypot(dx, dn) || 1; return [dn / l, -dx / l]; };
    const at = (i, [ox, on], d, h) => { const x = X[i] + ox * d, n = Y[i] + on * d; return [x, T.raw(x, n) + h, -n]; };
    let run = 0;
    for (const i of c.k) {
      const a = N0(i), b = N0(i + 1), ha = Z[i] * .11 + .012, hb = Z[i + 1] * .11 + .012, L = Math.hypot(X[i + 1] - X[i], Y[i + 1] - Y[i]); run = i * 1.3 % 97;
      const q = (d0, h0, d1, h1, ny, nz, v0, v1, P, N, uv) => { const A = at(i, a, d0, h0 * ha), B = at(i + 1, b, d0, h0 * hb), C = at(i + 1, b, d1, h1 * hb), E = at(i, a, d1, h1 * ha); P.push(...A, ...C, ...B, ...A, ...E, ...C); for (const o of [a, b, b, a, a, b]) N.push(o[0] * nz, ny, -o[1] * nz); uv.push(run, v0, run + L, v1, run + L, v0, run, v0, run, v1, run + L, v1); };
      q(-.015, -.6, .0, .82, .15, -.98, 0, .1, cp, cn, cu); q(.0, .82, .025, 1, .7, -.7, .1, .13, cp, cn, cu); q(.025, 1, .16, 1, 1, 0, .13, .27, cp, cn, cu);
      for (const [d0, h0, d1, h1] of [[.16, .97, .55, .64], [.55, .64, 1.36, -.12]]) {
        const V = [[i, a, d0, h0 * ha], [i + 1, b, d0, h0 * hb], [i + 1, b, d1, h1 * hb], [i, a, d1, h1 * ha]].map(v => at(...v));
        for (const k of [0, 2, 1, 0, 3, 2]) { ap.push(...V[k]); T.slope(V[k][0], -V[k][2], nv); an.push(...nv); }
      }
    }
    const F = (g, n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k)), add = (g, m, cast) => { const q = new THREE.Mesh(g, m); q.receiveShadow = true; q.castShadow = cast; G.add(q); };
    if (cp.length) { let g = new THREE.BufferGeometry(); F(g, 'position', cp, 3); F(g, 'normal', cn, 3); F(g, 'uv', cu, 2); add(g, this.m[0], false); g = new THREE.BufferGeometry(); F(g, 'position', ap, 3); F(g, 'normal', an, 3); add(g, this.m[1], false); }
    if (c.d.length) {
      const p = [], l = [], nr = [];
      for (const [x, n, X1, N1, hw, kind] of c.d) {
        const L = Math.hypot(X1 - x, N1 - n) || 1, dx = (X1 - x) / L, dn = (N1 - n) / L, w = hw + .03, S = Math.max(1, Math.ceil(L / .9));
        const pt = (s, o) => { const e = x + dx * s - dn * o, f = n + dn * s + dx * o; return [e, T.at(e, f) + .008, -f]; };
        for (let i = 0; i < S; i++) { const s0 = L * i / S, s1 = L * (i + 1) / S, V = [[s0, -w], [s1, -w], [s1, w], [s0, w]]; for (const k of [0, 1, 2, 0, 2, 3]) { const P = pt(...V[k]); p.push(...P); T.slope(P[0], -P[2], nv); nr.push(...nv); l.push(V[k][1], hw, Math.min(V[k][0], 999), kind); } }
      }
      const g = new THREE.BufferGeometry(); F(g, 'position', p, 3); F(g, 'normal', nr, 3); F(g, 'aL', l, 4); add(g, this.m[2], false); G.children.at(-1).renderOrder = 1;
    }
    this.scene.add(G); return G;
  }
  update(x, n, force) {
    const R = this.mobile ? 60 : 130; let made = 0;
    for (const c of this.cells.values()) {
      const d = Math.max(Math.abs(c.x - x), Math.abs(c.n - n)) - CS / 2, near = d < R;
      if (near && !c.g && (force || !made)) { c.g = this.build(c); made++; }
      if (c.g) { c.g.visible = near; if (d > 500) { c.g.traverse(m => m.geometry?.dispose()); this.scene.remove(c.g); c.g = null; } }
    }
  }
}

export async function groundTextures(url, mobile) {
  const load = async (u, srgb, max) => { const b = await createImageBitmap(await (await fetch(url + u)).blob(), { colorSpaceConversion: 'none' }), n = 9, d = Math.min(b.width, max), c = new OffscreenCanvas(d, d * n), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(b, 0, 0, d, d * n); const t = new THREE.DataArrayTexture(new Uint8Array(g.getImageData(0, 0, d, d * n).data.buffer), d, d, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = mobile ? 2 : 8; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true; return t; };
  const [a, b] = await Promise.all([load('tex/ground.webp', true, mobile ? 512 : 1024), load('tex/groundnor.webp', false, mobile ? 256 : 512)]); return { a, b };
}

export function streetMaterials(tex, season, NOISE) {
  const curb = new THREE.MeshStandardMaterial({ roughness: .92, envMapIntensity: .5 });
  curb.onBeforeCompile = s => {
    Object.assign(s.uniforms, season, { gA: { value: tex.a } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vK;varying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=uv;vW=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vK;varying vec3 vW;uniform float uSnow;precision highp sampler2DArray;uniform sampler2DArray gA;${NOISE}`)
      .replace('#include <color_fragment>', `vec3 t=texture(gA,vec3(vW.xz/1.7+vW.y,3.)).rgb/.3;float px=fwidth(vK.x),n=fbm(vW.xz*1.3),j=abs(fract(vK.x/2.5+.5)-.5)*2.5;
      vec3 c=vec3(.36,.345,.31)*mix(vec3(1.),t,.8)*(.75+.4*n);c*=1.-.6*(1.-smoothstep(.004,.012+px,j))*(1.-smoothstep(.02,.1,px));
      c*=mix(.5,1.,smoothstep(.0,.07,vK.y+n*.02));c*=1.-.35*smoothstep(.62,.8,vn(vW.xz*4.))*step(.09,vK.y)*step(vK.y,.15);
      c=mix(c,vec3(.80,.835,.88),uSnow*smoothstep(.09,.13,vK.y)*smoothstep(.3,.45,n));diffuseColor.rgb=c;`);
  };
  // thin lines keep an even weight at any distance: too thin to draw means fainter, not broken
  const paint = new THREE.MeshStandardMaterial({ roughness: .85, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1.5, polygonOffsetUnits: -6, envMapIntensity: .5 });
  paint.onBeforeCompile = s => {
    Object.assign(s.uniforms, season);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aL;varying vec3 vL;flat varying float vKi;varying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL=aL.xyz;vKi=aL.w;vW=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vL;flat varying float vKi;varying vec3 vW;uniform float uSnow;${NOISE}`)
      .replace('#include <color_fragment>', `float px=max(fwidth(vL.x),1e-4),w=max(vL.y,px*.5),al=(1.-smoothstep(w-px*.5,w+px*.5,abs(vL.x)))*min(1.,vL.y/w);
      if(vKi<.5){diffuseColor=vec4(vec3(.10,.09,.075),al*.8*(1.-uSnow*.8)*(1.-smoothstep(25.,75.,length(vViewPosition))));}
      else{float wr=smoothstep(.30,.52,fbm(vW.xz*5.)*.55+vn(vW.xz*37.)*.2+fbm(vW.xz*.4)*.42+(vKi>2.5?.2:0.));diffuseColor=vec4(vKi>1.5&&vKi<2.5?vec3(.62,.40,.07):vec3(.70,.70,.67),al*(.25+.68*wr)*(1.-uSnow*(.25+.7*smoothstep(.4,.55,fbm(vW.xz*.41+9.)))));}`);
  };
  return { curb, paint };
}
