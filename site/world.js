// Terrain, buildings, roads and street furniture. Units are metres; x = east, y = up, z = -north.
import * as THREE from 'three';
import { MATS } from './kit.js';

export const U = 0.05;                       // stored integers are 5 cm units
export const hash = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const col = h => new THREE.Color(h);

/* ---------- terrain ---------- */
export class Terrain {
  constructor(raw, w, h, dom, unit) {
    this.w = w; this.h = h; [this.x0, this.n0, this.W, this.H] = dom;
    const n = w * h, z = this.z = new Float32Array(n);
    for (let j = 0; j < h; j++) {
      let v = 0;
      for (let i = 0; i < w; i++) {
        const k = j * w + i, q = raw[k] | raw[n + k] << 8;
        v += (q >> 1) ^ -(q & 1); z[k] = v * unit;
      }
    }
    this.chunks = [];
  }
  at(x, n) { return this.curbs ? this.raw(x, n) + this.curbs.rise(x, n) : this.raw(x, n); }   // ground height, east / north
  raw(x, n) {                                // the same two triangles per metre that are drawn close up
    const u = Math.min(Math.max(x - this.x0, 0), this.w - 1.001), v = Math.min(Math.max(n - this.n0, 0), this.h - 1.001);
    const i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * this.w + i, z = this.z, p = z[k], q = z[k + this.w + 1];
    return a > b ? p + a * (z[k + 1] - p) + b * (q - z[k + 1]) : p + b * (z[k + this.w] - p) + a * (q - z[k + this.w]);
  }
  slope(x, n, o) { const l = this.raw(x - 1, n), r = this.raw(x + 1, n), d = this.raw(x, n - 1), u = this.raw(x, n + 1), q = Math.hypot(l - r, 2, d - u); o[0] = (l - r) / q; o[1] = 2 / q; o[2] = -(d - u) / q; return o; }
  build(scene, mat) {
    const S = 100;
    for (let j = 0; j < this.H / S; j++) for (let i = 0; i < this.W / S; i++) {
      const m = new THREE.Mesh(this.geo(i * S, j * S, S, 10), mat);
      m.receiveShadow = true; scene.add(m);
      this.chunks.push({ m, i: i * S, j: j * S, S, lod: 10, g: { 10: m.geometry }, x: this.x0 + (i + .5) * S, n: this.n0 + (j + .5) * S });
    }
  }
  geo(ci, cj, S, st) {
    const n = S / st + 1, p = [], nr = [], ix = [], z = this.z, w = this.w, g = new THREE.BufferGeometry();
    const push = (i, j, drop) => {
      const k = j * w + i, l = z[j * w + Math.max(i - 1, 0)], r = z[j * w + Math.min(i + 1, w - 1)], d = z[Math.max(j - 1, 0) * w + i], u = z[Math.min(j + 1, this.h - 1) * w + i];
      p.push(this.x0 + i, z[k] - drop, -(this.n0 + j));
      const q = Math.hypot(l - r, 2, d - u); nr.push((l - r) / q, 2 / q, -(d - u) / q);
    };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) push(ci + i * st, cj + j * st, 0);
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + 1, c = a + n, d = c + 1; ix.push(a, b, d, a, d, c); }
    const ring = [];                         // skirt hides cracks between detail levels
    for (let i = 0; i < n - 1; i++) ring.push([i, 0]);
    for (let j = 0; j < n - 1; j++) ring.push([n - 1, j]);
    for (let i = n - 1; i > 0; i--) ring.push([i, n - 1]);
    for (let j = n - 1; j > 0; j--) ring.push([0, j]);
    const b0 = n * n; ring.forEach(([i, j]) => push(ci + i * st, cj + j * st, 4));
    ring.forEach(([i, j], k) => { const q = ring[(k + 1) % ring.length], a = j * n + i, b = q[1] * n + q[0], c = b0 + k, d = b0 + (k + 1) % ring.length; ix.push(a, c, b, b, c, d); });
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nr, 3)); g.setIndex(ix);
    return g;
  }
  update(x, n) {                             // builds at most two chunks a frame
    let made = 0;
    for (const c of this.chunks) {
      const d = Math.max(Math.abs(c.x - x), Math.abs(c.n - n)) - c.S / 2, l = d < 90 ? 1 : d < 260 ? 2 : d < 700 ? 5 : 10;
      if (l === c.lod) continue;
      if (!c.g[l]) { if (made >= 2) continue; c.g[l] = this.geo(c.i, c.j, c.S, l); made++; }
      c.m.geometry = c.g[l]; c.lod = l;
      if (l > 1 && c.g[1] && d > 200) { c.g[1].dispose(); delete c.g[1]; }
    }
    return made;
  }
}

export const NOISE = `
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}`;

// layers of tex/ground.webp: 0 lawn, 1 asphalt, 2 cracked asphalt, 3 concrete, 4 gravel, 5 forest floor, 6 soil, 7 snow, 8 shingles
export const LAYERS = `precision highp sampler2DArray;uniform sampler2DArray gA,gN;
vec3 gal(float l,vec2 q){return texture(gA,vec3(q,l)).rgb/.3;}`;
export function groundMaterial(t1, t2, dom, wl, season, G = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, envMapIntensity: .5 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { t1: { value: t1 }, t2: { value: t2 }, t3: { value: G.t3 }, gA: { value: G.a }, gN: { value: G.b }, dom: { value: new THREE.Vector4(...dom) }, wl: { value: wl } }, season);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vW;uniform sampler2D t1,t2,t3;uniform vec4 dom;uniform float wl,uSnow;uniform vec3 uGrassA,uGrassB,uLitter;float wet,gRo;vec3 gNo;${NOISE}
      precision highp sampler2DArray;uniform sampler2DArray gA,gN;vec2 gX,gY;
      // one layer, seen twice at different turns so that the tiling does not show; returns colour (mean 1) and height, adds slope to n
      vec4 lay(float l,vec2 q,float s,float k,inout vec2 n){vec2 u=q/s;vec3 a=textureGrad(gA,vec3(u,l),gX/s,gY/s).rgb,b=textureGrad(gN,vec3(u,l),gX/s,gY/s).rgb;n=b.xy*2.-1.;
        if(k>0.&&k<1.){vec2 v=vec2(u.x*.8-u.y*.6,u.x*.6+u.y*.8)*.79+.37;vec2 gx=vec2(gX.x*.8-gX.y*.6,gX.x*.6+gX.y*.8)*.79/s,gy=vec2(gY.x*.8-gY.y*.6,gY.x*.6+gY.y*.8)*.79/s;
          vec3 a2=textureGrad(gA,vec3(v,l),gx,gy).rgb,b2=textureGrad(gN,vec3(v,l),gx,gy).rgb;vec2 m=b2.xy*2.-1.;m=vec2(m.x*.8-m.y*.6,m.x*.6+m.y*.8);float w=smoothstep(.3,.7,k+(b2.z-b.z)*.35);a=mix(a,a2,w);b.z=mix(b.z,b2.z,w);n=mix(n,m,w);}
        return vec4(a/.3,b.z);}`)
      .replace('#include <color_fragment>', `
      vec2 p=vec2(vW.x,-vW.z),uv=(p-dom.xy)/dom.zw,q=vW.xz;vec3 a=texture2D(t1,uv).rgb,b=texture2D(t2,uv).rgb,k3=texture2D(t3,uv).rgb;gX=dFdx(q);gY=dFdy(q);
      float px=max(length(gX),length(gY)),far=smoothstep(.02,.3,px);
      float n1=fbm(p*.045),n2=fbm(p*.41+9.),n3=vn(p*3.1),k1=vn(p*.23+31.);
      float asp=(a.r-.502)*3.19,pav=(a.g-.502)*3.19;
      vec2 nn=vec2(0.),nt;vec4 t;float ro=1.;
      // lawn
      float wd=smoothstep(.42,.72,b.r+(n2-.5)*.35),bed=smoothstep(.2,.4,b.b)*(1.-smoothstep(.5,.7,b.b)),turf=smoothstep(.3,.7,b.g);
      vec3 c=vec3(0.);float hg=.5;
      float paveIn=max(asp,pav);
      if(paveIn<.25){
        t=lay(0.,q,1.55,k1,nt);hg=t.a;nn=nt*.9;
        float dry=clamp(n1*.75+n2*.45-.12+(a.b-.6)*.4*(1.-turf),0.,1.);
        vec3 tone=mix(uGrassA,uGrassB,dry);c=tone*mix(t.rgb,vec3(1.),.22)*(.9+.22*n3)*(.84+.3*n2);
        c*=mix(1.,.80+.4*vn(p*11.),.6*(1.-far));
        // thin places: soil shows through, more so beside paving
        float bare=smoothstep(.70,.86,n2*.62+vn(p*1.7+5.)*.45)*.55*(1.-turf);bare=max(bare,smoothstep(-.30,-.02,paveIn+(n3-.5)*.22)*.75);
        if(turf>.01){vec3 tf=vec3(.045,.135,.04)*mix(t.rgb,vec3(1.),.5)*(mod(floor(p.x*.17+p.y*.1),2.)*.14+.93);c=mix(c,tf,turf);nn*=1.-.6*turf;}
        if(wd>.01){t=lay(5.,q,2.3,k1,nt);vec3 w=uLitter*mix(vec3(dot(t.rgb,vec3(.33))),t.rgb,.55)*(.75+.5*n2);float e=smoothstep(.25,.75,wd+(t.a-.5)*.5);c=mix(c,w,e);nn=mix(nn,nt,e);}
        float so=max(bed,bare*(1.-wd));
        if(so>.01){t=lay(6.,q,1.9,k1,nt);float e=smoothstep(.25,.75,so+(t.a-hg)*.4);c=mix(c,mix(vec3(.17,.125,.085),vec3(.13,.07,.045),bed)*t.rgb*(.8+.4*n3),e);nn=mix(nn,nt,e);}
      }
      // walks: concrete, asphalt or trodden gravel
      float ragged=(hg-.5)*.07+(n3-.5)*.09,aa=px*.5;
      float mP=smoothstep(-.03-aa,.03+aa,pav-ragged*(1.4-k3.r)),mA=smoothstep(-.02-aa,.02+aa,asp);
      vec3 ac=vec3(0.);float con=smoothstep(.45,.55,k3.r);
      if(max(mA,mP*(1.-con))>.003){
        t=lay(1.,q,2.6,k1,nt);vec2 na=nt*.7;float old=smoothstep(.42,.62,fbm(p*.07+40.));vec4 t2_=lay(2.,q.yx,3.7,.0,nt);
        ac=mix(vec3(.112,.112,.115),vec3(.145,.142,.138),old)*mix(t.rgb,vec3(1.),.25)*(.86+.3*n2);float cr=mix(1.,smoothstep(.05,.5,dot(t2_.rgb,vec3(.33))+.12),.75*smoothstep(.35,.6,n1+.18*old));ac*=mix(cr,1.,far*.6);na+=nt.yx*(1.-cr)*.8;
        ac*=.72+.56*a.b;                              // stains, joints and wheel tracks the scan saw
        vec2 g=vec2(p.x*.83+p.y*.56,-p.x*.56+p.y*.83)/vec2(11.,5.5),id=floor(g),f=fract(g);if(h21(id)>.86){vec2 o=vec2(h21(id+3.),h21(id+7.))*.35+.08,z=o+vec2(.28,.4)*(.5+.5*h21(id+5.));vec2 d2=max(o-f,f-z)*vec2(11.,5.5);float e=max(d2.x,d2.y);float in_=1.-smoothstep(-aa,aa+.01,e);ac=mix(ac,ac*.72,in_);ac*=1.-.35*(1.-smoothstep(.02,.05+aa,abs(e)))*(1.-far);}
        nn=mix(nn,na,max(mA,mP));}
      if(mP>.003){
        vec3 pc=ac*1.12;
        if(con>0.){t=lay(3.,q,2.4,k1,nt);float dirt=smoothstep(.35,.0,pav)*.22+.18*smoothstep(.5,.8,n2);vec3 cc=vec3(.345,.33,.30)*mix(t.rgb,vec3(1.),.5)*(.82+.24*n2+.12*n3)*(1.-dirt)*(.8+.4*a.b);pc=mix(pc,cc,con);nn=mix(nn,nt*.5,mP*con);}
        if(k3.g>.02){t=lay(4.,q,1.3,k1,nt);float e=smoothstep(.2,.7,k3.g+(t.a-.5)*.3);pc=mix(pc,vec3(.30,.27,.225)*t.rgb*(.8+.35*n2),e);nn=mix(nn,nt,mP*e);}
        c=mix(c,pc,mP*(1.-mA));}
      c=mix(c,ac,mA);ro=mix(1.,.86,mA);
      float gut=mA*(1.-smoothstep(.0,.5,asp));c*=1.-.22*gut*(.5+n3);               // grit along the kerb
      float curb=smoothstep(-.17-aa,-.15+aa,asp)*(1.-smoothstep(-.02-aa,.0+aa,asp));c=mix(c,vec3(.36,.35,.32)*(.85+.3*n3),curb*.8);
      c*=1.-.34*k3.b*(1.-uSnow*.5);
      if(uSnow>0.){t=lay(7.,q,3.1,k1,nt);float road=mA,walk=mP*(1.-mA);
        float sn=1.-road*(.80-.35*smoothstep(1.4,.2,asp)-.5*smoothstep(.55,.8,n1+n2*.25))-walk*(.95-.5*smoothstep(.5,.8,n2+n3*.15))*smoothstep(-.12,.12,pav);sn=smoothstep(.30,.62,sn+(n3-.5)*.35-(hg-.5)*.12*(1.-road));sn*=uSnow;
        c=mix(c,vec3(.80,.835,.88)*t.rgb*(.93+.09*n2),sn);nn=mix(nn,nt*.6+vec2(n2-.5,n3-.5)*.12,sn);ro=mix(ro,.75,sn);}
      wet=smoothstep(.72,.95,b.b)*smoothstep(1.4,.5,vW.y-wl);c=mix(c,vec3(.035,.055,.06),wet);
      gNo=vec3(nn.x,0.,-nn.y)*(1.-smoothstep(.02,.35,px))*(1.-wet);gRo=ro;
      diffuseColor.rgb=c;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(gRo,.12,wet);')
      .replace('#include <normal_fragment_maps>', 'normal=normalize(normal+(viewMatrix*vec4(gNo*.85,0.)).xyz);');
  };
  return m;
}

export function backdrop(b, dom, wl, season) {
  const g = new THREE.BufferGeometry(), p = [], ix = [], c = [];
  for (let j = 0; j < b.n; j++) for (let i = 0; i < b.n; i++) { const z = b.z[j * b.n + i] / 10; p.push(b.x + i * b.s, z < wl + 1.2 ? wl - 3 : z - 1, -(b.y + j * b.s)); }
  const inD = (x, y) => x > dom[0] - 1 && x < dom[0] + dom[2] + 1 && y > dom[1] - 1 && y < dom[1] + dom[3] + 1;
  for (let j = 0; j < b.n - 1; j++) for (let i = 0; i < b.n - 1; i++) {
    const x = b.x + i * b.s, y = b.y + j * b.s, k = j * b.n + i;
    if (inD(x, y) && inD(x + b.s, y + b.s)) continue;
    ix.push(k, k + 1, k + b.n + 1, k, k + b.n + 1, k + b.n);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ roughness: 1 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, season);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;uniform float uSnow;uniform vec3 uFar;uniform vec3 uGrassB;${NOISE}`)
      .replace('#include <color_fragment>', `if(vW.x>${dom[0].toFixed(1)}&&vW.x<${(dom[0] + dom[2]).toFixed(1)}&&-vW.z>${dom[1].toFixed(1)}&&-vW.z<${(dom[1] + dom[3]).toFixed(1)})discard;vec2 p=vW.xz;float f=smoothstep(.42,.58,fbm(p*.004));diffuseColor.rgb=mix(mix(uGrassB*.8,vec3(.5,.54,.6),uSnow*.8),uFar,f)*(.8+.4*vn(p*.03));`);
  };
  const water = new THREE.Mesh(new THREE.PlaneGeometry(16000, 16000).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x31444c, roughness: .12, metalness: .1 }));
  water.position.y = wl - .05;
  const G = new THREE.Group(); G.add(new THREE.Mesh(g, m), water); return G;
}

/* ---------- buildings ---------- */
// style: 0 Georgian sash, 1 modern paired, 2 glass wall, 3 clapboard house, 4 arena panel, 5 greenhouse, 6 cut stone, 7 tall arched, 8 large panes, 9 narrow slots
const BR = '#80584d', BR2 = '#744e45', BR3 = '#8a6759';
const LOOK = {
  'Sir Howard Douglas Hall': [6, '#b3a88f', '#4d5259'], 'Brydone Jack Observatory': [3, '#e8e2d0', '#5b6a5e'], 'McCord Hall': [6, '#9d927d', '#4a4a48'],
  'Neville Homestead': [3, '#f2f0ea', '#46423f'], 'Annex C': [3, '#8a4438', '#4b4744'], 'Memorial Hall': [7, BR2, '#4b4d52'],
  'Allison D. McCain Commons': [2, '#8d9aa0', '#8b8d8c'], 'Richard J Currie Centre': [8, BR, '#a9aaa6'], 'Faculty of Kinesiology': [8, BR3, '#a9aaa6'],
  'Aitken Centre': [4, '#b5a08c', '#c4c4c0'], 'Harriet Irving Library': [9, BR, '#5a5c5c'], 'Head Hall': [1, BR2, '#8e8c87'], 'Gillin Hall': [8, BR, '#8e8c87'],
  'BMO Centre': [8, '#8f8a80', '#8e8c87'], 'Header House': [5, '#cfd8d4', '#cfd8d4'], 'Biopass': [5, '#cfd8d4', '#cfd8d4'],
  'The Lady Beaverbrook Gymnasium': [7, BR2, '#8e8c87'], 'Lady Beaverbrook Rink': [4, '#b5aa9a', '#b9b9b5'], 'Lady Beaverbrook Residence': [0, BR2, '#4b5550'],
  'The Provincial Archives of New Brunswick': [0, BR2, '#4f5358'], 'College Hill Day Care': [3, '#c9b99a', '#4b4744']
};
['Tilley Hall', 'Carleton Hall', 'Singer Hall', 'MacLaggan Hall', 'F. J. Toole Hall', 'Bailey Hall', 'I.U.C. Physics & Admin Building', 'I.U.C. Forestry', 'I.U.C. Science Library', "Marshall D'Avray Hall", 'Wu Conference Centre', 'Student Union Building', 'New Brunswick Community College Fredericton', 'Information Technology Centre', 'Enterprise UNB #1', 'Enterprise UNB #2', 'South Gymnasium', 'Forestry and Geology Building', 'Facilities Management Building']
  .forEach((n, i) => { LOOK[n] = [1, [BR, BR2, BR3][i % 3], '#8e8c87']; });
const SIDING = ['#e9e6df', '#d8d3c4', '#b9c2c4', '#8fa0a6', '#cdbf9f', '#f1efe9', '#9b6b5a', '#7f8a78', '#c7cbd0', '#a7b4a0', '#8d4b3b', '#d9c9a8'];
const ROOF = ['#3f3d3c', '#4a4644', '#544b45', '#38393b', '#5a5450', '#463f3d'];

export function look(b, i, all) {
  if (b.h && all) return look(all[b.h - 1], b.h - 1);   // porches and links the scan found beside a named building
  if (b.n && LOOK[b.n]) return LOOK[b.n];
  const r = hash(i, 3), r2 = hash(i, 9);
  if (b.s === 'education' || b.n === 'National Research Council') return [0, [BR, BR2, BR3][i % 3], '#56514e'];
  if ((b.a || 0) < 420) return [3, SIDING[r * SIDING.length | 0], ROOF[r2 * ROOF.length | 0]];
  return [1, ['#a99c89', BR3, '#b7b0a3', '#8f8478', BR][r * 5 | 0], '#8e8c87'];
}

export function buildings(data, scene, season, sunDir, GT) {
  const cells = new Map(), P = data.b;
  const cell = (x, n) => { const k = Math.floor(x / 160) + ',' + Math.floor(n / 160); let c = cells.get(k); if (!c) cells.set(k, c = { w: { p: [], n: [], c: [], u: [], g: [], s: [] }, r: { p: [], c: [], s: [] } }); return c; };
  const C = new THREE.Color();
  P.forEach((b, bi) => {
    const [st, wc, rc] = look(b, bi, P), w = b.w, base = b.g * U, h = (b.t - b.g) * U, house = st === 3;
    b.st = st; b.x = 0; b.y = 0; for (let i = 0; i < b.p.length; i += 2) { b.x += b.p[i]; b.y += b.p[i + 1]; } b.x *= 2 * U / b.p.length; b.y *= 2 * U / b.p.length;
    const fh = house ? 2.75 : st === 6 ? 4.3 : st === 7 ? 5 : b.f && b.k ? Math.min(Math.max(h * .82 / b.f, 3.2), 4.1) : 3.6;
    if (b.kit) return;
    const k = cell(b.x, b.y), seed = hash(bi, 1);
    for (let i = 0, e = 0; i < w.length; i += 12, e++) {
      const [ax, an, bx, bn, l0, l1, t0, t1, u0, ln, g0, g1] = w.slice(i, i + 12).map(v => v * U), ext = b.e[e] === '1';
      const l = Math.hypot(bx - ax, bn - an); if (l < .02) continue;
      const nx = (bn - an) / l, nz = (bx - ax) / l, top = Math.min(t0, t1), sl = (g1 - g0) / l, G0 = g0 - sl * u0, G1 = G0 + sl * ln;
      const plant = !ext && Math.max(t0 - l0, t1 - l1) < 3;      // rooftop plant and dormer cheeks
      C.set(plant ? (house ? wc : '#9c9890') : wc);
      const V = [[ax, l0, an, u0], [bx, l1, bn, u0 + l], [bx, t1, bn, u0 + l], [ax, t0, an, u0]];
      for (const q of [0, 1, 2, 0, 2, 3]) {
        const v = V[q]; k.w.p.push(v[0], v[1], -v[2]); k.w.n.push(nx, 0, nz); k.w.c.push(C.r, C.g, C.b);
        k.w.u.push(v[3], Math.max(ln, .1), st === 7 && !plant ? Math.max(3, (top - base) * .97) : fh, top); k.w.g.push(G0, G1, base, plant ? -1 : st); k.w.s.push(seed, ext ? 1 : 0, q === 0 || q === 3 ? t0 : t1);
      }
    }
    C.set(rc);
    for (const [v, t, sl] of b.r) for (const i of t) { k.r.p.push(v[i * 3] * U, v[i * 3 + 2] * U, -v[i * 3 + 1] * U); k.r.c.push(C.r, C.g, C.b); k.r.s.push(sl / 100, st); }
  });
  const wm = wallMaterial(season, sunDir), rm = roofMaterial(season, GT), F = (a, n) => new THREE.Float32BufferAttribute(a, n);
  for (const { w, r } of cells.values()) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', F(w.p, 3)); g.setAttribute('normal', F(w.n, 3)); g.setAttribute('color', F(w.c, 3)); g.setAttribute('aU', F(w.u, 4)); g.setAttribute('aG', F(w.g, 4)); g.setAttribute('aS', F(w.s, 3));
    const q = new THREE.BufferGeometry(); q.setAttribute('position', F(r.p, 3)); q.setAttribute('color', F(r.c, 3)); q.setAttribute('aR', F(r.s, 2)); q.computeVertexNormals();
    for (const m of [new THREE.Mesh(g, wm), new THREE.Mesh(q, rm)]) { m.castShadow = m.receiveShadow = true; scene.add(m); }
  }
}

function wallMaterial(season, sunDir) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .92, side: THREE.DoubleSide, envMapIntensity: 1 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, season);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aU,aG;attribute vec3 aS;varying vec4 vU;varying float vY,vTp;flat varying vec4 vG;flat varying vec2 vS;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvU=aU;vG=aG;vS=aS.xy;vTp=aS.z;vY=position.y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vU;varying float vY,vTp;flat varying vec4 vG;flat varying vec2 vS;uniform float uSnow;float gla,lit,lap;${NOISE}
      float box(vec2 p,vec2 b){vec2 d=abs(p)-b;return max(d.x,d.y);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      gla=0.;lit=0.;lap=0.;
      float u=vU.x,L=vU.y,fh=vU.z,top=vU.w,y=vY,st=vG.w,base=vG.z;int S=int(st+.5);
      float pu=fwidth(u),py=fwidth(y),px=max(pu,py),fine=1.-smoothstep(.008,.03,px);vec3 c=diffuseColor.rgb;
      vec2 q=vec2(u+vS.x*50.,y);float big=fbm(q*.35);
      bool brick=st>-.5&&(S==0||S==1||S==7||S==8||S==9);
      if(brick){float row=floor(y/.076);vec2 bk=vec2(q.x/.225+.5*mod(row,2.),y/.076);vec2 f=fract(bk);
        float mo=1.-smoothstep(0.,.13,min(f.x*3.,min(f.y,1.-f.y))-.02);float r=h21(floor(bk));
        c*=mix(1.,.72+.55*r,fine)*(.86+.28*big);c=mix(c,vec3(.36,.32,.28),mo*.6*fine);}
      else if(S==6&&st>0.){vec2 bk=vec2(q.x/.62+.5*mod(floor(y/.31),2.),y/.31);vec2 f=fract(bk);float r=h21(floor(bk));
        float mo=1.-smoothstep(.0,.05,min(min(f.x,1.-f.x)*2.,min(f.y,1.-f.y)));float fi=1.-smoothstep(.03,.15,px);c*=mix(1.,.74+.5*r,fi)*(.85+.3*fbm(q*1.7));c=mix(c,c*.6,mo*.6*fi);}
      else if(S==3&&st>0.){float bw=vS.x>.7?.19:.125,f=fract(y/bw),id=floor(y/bw),se=h21(vec2(floor((u+h21(vec2(id,vS.x))*3.6)/3.6),id));c*=mix(1.,.62+.40*smoothstep(0.,.13,f),fine)*mix(1.,.95+.09*se,fine);c*=.9+.14*big;c*=1.-.10*smoothstep(.55,.8,fbm(vec2(u*1.9,y*.14)+vS.x*9.));lap=fine*mix(-.20,.0,step(f,.02));
        float cb=vS.y*(1.-smoothstep(.11-px,.11+px,min(u,L-u)));c=mix(c,vec3(.72,.71,.67),cb);lap*=1.-cb;}
      else if(S==4){float f=fract(u/.6);c*=(.9+.12*big)*mix(1.,.86+.14*smoothstep(.0,.1,abs(f-.5)),1.-smoothstep(.05,.3,px));}
      else c*=.85+.25*big;
      if(st>-.5){
        float sp=3.1,ww=1.25,wh=1.85,sill=.95,tr=.11;vec3 trim=vec3(.82,.81,.77);int pane=0;
        if(S==1){sp=2.5;ww=1.75;wh=1.75;sill=1.;tr=.06;trim=vec3(.2,.19,.18);pane=1;}
        else if(S==2){sp=1.6;ww=1.52;wh=fh-.12;sill=.06;tr=.05;trim=vec3(.35,.37,.38);pane=2;}
        else if(S==3){sp=3.3;ww=1.05;wh=1.42;sill=.85;tr=.12;if(vS.x>.35&&vS.x<.6){ww=1.6;wh=1.25;sill=1.;}}
        else if(S==4){sp=9.;ww=2.;wh=1.2;sill=2.2;trim=vec3(.2);pane=1;}
        else if(S==5){sp=1.1;ww=1.04;wh=fh-.06;sill=.03;tr=.03;trim=vec3(.8);pane=2;}
        else if(S==6){sp=3.3;ww=1.2;wh=2.35;sill=1.;tr=.13;}
        else if(S==7){sp=4.2;ww=1.7;wh=fh*.56;sill=fh*.18;tr=.18;trim=vec3(.6,.55,.46);pane=3;}
        else if(S==8){sp=3.9;ww=3.1;wh=fh-1.;sill=.5;tr=.07;trim=vec3(.16);pane=1;}
        else if(S==9){sp=2.1;ww=.75;wh=fh-1.1;sill=.7;tr=.16;trim=vec3(.68,.65,.6);}
        float n=max(floor((L-.5)/sp),(S==2||S==5)?1.:0.);
        if(n>.5){
          float cw=L/n,ci=clamp(floor(u/cw),0.,n-1.),lx=u-(ci+.5)*cw,fl=floor((y-base)/fh),y0=base+fl*fh+sill,ly=y-y0;ww=min(ww,cw-.1);
          float gl=mix(vG.x,vG.y,(ci+.5)/n);
          float hw=ww*.5,hh=wh*.5;vec2 lp=vec2(lx,ly-hh);
          float d=box(lp,vec2(hw,hh));if(S==7){float ay=ly-(wh-hw);if(ay>0.)d=max(length(vec2(lx,ay))-hw,-ly);}
          bool ok=(S==2||S==5)?true:(y0>gl+.25&&y0+wh<top-.25);
          if(ok){
            float aa=max(px*.7,.004),mt=1.-smoothstep(tr-aa,tr+aa,d),mg=1.-smoothstep(-aa,aa,d);
            float sil=(1.-smoothstep(hw+.12-aa,hw+.12+aa,abs(lx)))*(1.-smoothstep(.05-aa,.05+aa,abs(ly+.13)));
            float hd=(S==0||S==7)?(1.-smoothstep(hw+.16-aa,hw+.16+aa,abs(lx)))*(1.-smoothstep(.09-aa,.09+aa,abs(ly-wh-.13))):0.;
            if(S!=2&&S!=5&&S!=1)c=mix(c,vec3(.66,.63,.57),max(sil,hd)*.85);
            if(S==3){float sd=mod(floor(vS.x*97.),3.);if(sd<1.&&ww<1.3){float sx=abs(lx)-hw-.12;float sh=step(.02,sx)*step(sx,.40)*step(abs(lp.y),hh+.05);c=mix(c,mix(vec3(.05,.07,.09),vec3(.12,.045,.04),step(.5,fract(vS.x*13.)))*(.75+.4*step(.4,fract(y/.06))*fine),sh);}}
            c=mix(c,trim,mt);
            float r=h21(vec2(ci+vS.x*91.,fl+3.)),r2=h21(vec2(ci*3.+vS.x*17.,fl));
            float bar=1e3;
            if(S==3){bar=vS.x>.35&&vS.x<.6?abs(lx)-.035:abs(lp.y)-.035;if(vS.x<.35)bar=min(bar,min(abs(lx)-.012,abs(abs(lp.y)-hh*.5)-.012));}
            else if(pane==0){bar=min(abs(lp.y)-.03,abs(lx)-.018);bar=min(bar,abs(abs(lp.y)-hh*.5)-.012);}
            else if(pane==1)bar=min(abs(lx)-.03,abs(ly-wh*.28)-.025);
            else if(pane==2)bar=abs(ly-fh*.62)-.03;
            else bar=min(min(abs(lx)-.04,abs(abs(lx)-hw*.5)-.02),abs(mod(ly,1.05)-.5)-.02);
            float mb=(1.-smoothstep(-aa,aa,bar))*(1.-smoothstep(.02,.35,px));
            vec3 gc=mix(vec3(.035,.045,.05),vec3(.10,.10,.09),r*.6);
            float bl=step(S==2||S==8?.9:.5,r2)*smoothstep(0.,.02,ly/wh-(.35+.6*r));gc=mix(gc,vec3(.42,.40,.35),bl*.75);
            gc*=.45+.55*smoothstep(0.,.22,min(wh-ly,lx+hw));
            c=mix(c,gc,mg);c=mix(c,trim,mb*mg);gla=mg*(1.-mb)*(1.-bl*.6);lit=gla*step(.86,r)*.05;
          }
        }
        if(vS.y>.5&&(S==0||S==6||S==3||S==9)){float k=S==3?.18:.42;float e=1.-smoothstep(k-px,k+px,vTp-y);c=mix(c,vec3(.78,.77,.73)*(S==6?.8:1.),e*(.85+.15*step(.12,vTp-y)));}
        if(vS.y>.5&&S!=2&&S!=5){float gg=mix(vG.x,vG.y,clamp(u/L,0.,1.));float f=1.-smoothstep(.35,.35+px+.01,y-gg);c=mix(c,vec3(.34,.33,.31)*(.8+.3*big),f*.9);}
      }
      c*=.80+.20*smoothstep(0.,1.6,y-mix(vG.x,vG.y,clamp(u/L,0.,1.)));
      diffuseColor.rgb=c;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.93,.07,gla);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=0.;')
      .replace('#include <normal_fragment_maps>', 'normal=normalize(normal+(viewMatrix*vec4(0.,lap*(1.-gla),0.,0.)).xyz);')
      .replace('#include <opaque_fragment>', `
      {vec3 V=normalize(vViewPosition);vec3 R=inverseTransformDirection(reflect(-V,normal),viewMatrix);float f=.16+.84*pow(1.-clamp(dot(V,normal),0.,1.),4.);
      vec3 sk=mix(vec3(.55,.62,.68),vec3(.22,.38,.62),smoothstep(0.,.6,R.y));sk=mix(vec3(.10,.12,.09),sk,smoothstep(-.02,.10,R.y+(fbm(R.xz*9.)-.5)*.16));outgoingLight+=gla*f*sk*1.25+lit*vec3(1.,.75,.4);}
      #include <opaque_fragment>`);
  };
  return m;
}

function roofMaterial(season, GT) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, side: THREE.DoubleSide });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, season, { gA: { value: GT.a }, gN: { value: GT.b } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aR;varying vec2 vR;varying vec3 vW;varying vec3 vN2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR=aR;vW=position;vN2=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vR;varying vec3 vW;varying vec3 vN2;uniform float uSnow;precision highp sampler2DArray;uniform sampler2DArray gA,gN;vec3 rN;${NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 c=diffuseColor.rgb;float px=length(fwidth(vW));float n=fbm(vW.xz*.6);vec3 N=normalize(vN2);
      rN=vec3(0.);float fd=1.-smoothstep(.04,.4,px);
      if(vR.x<.07){vec2 q=vW.xz/2.2;c=mix(c,vec3(.27,.265,.25),.35)*(.75+.45*n)*mix(vec3(1.),texture(gA,vec3(q,4.)).rgb/.3,.7);}
      else{vec2 t=normalize(N.xz+1e-4);vec2 q=vec2(dot(vW.xz,vec2(-t.y,t.x)),-vW.y/max(.25,length(N.xz)))/4.;vec3 a=texture(gA,vec3(q,8.)).rgb/.32,b=texture(gN,vec3(q,8.)).rgb*2.-1.;
        c*=1.25*mix(vec3(1.),vec3(dot(a,vec3(.333))),.8)*(.78+.4*n);c*=1.-.2*smoothstep(.55,.8,fbm(vec2(q.x*9.,q.y*.9)));rN=(vec3(-t.y,0.,t.x)*b.x-normalize(vec3(-N.x*N.y,N.x*N.x+N.z*N.z,-N.z*N.y)+1e-5)*-b.y)*.7*fd;}
      c=mix(c,vec3(.82,.86,.92),uSnow*smoothstep(.55,.8,N.y)*smoothstep(.1,.35,n));
      diffuseColor.rgb=c;`).replace('#include <normal_fragment_maps>', 'normal=normalize(normal+(viewMatrix*vec4(rN*(1.-uSnow*.8),0.)).xyz*faceDirection);');
  };
  return m;
}

/* ---------- things standing around ---------- */
export class Bag {                            // collects coloured boxes and quads into a few meshes
  constructor() { this.c = new Map(); this.m = 14; }
  mat(n) { this.m = MATS.indexOf(n); }          // surface for what follows, by its name in kit.js
  k(x, z) { const k = Math.floor(x / 200) + ',' + Math.floor(z / 200); let c = this.c.get(k); if (!c) this.c.set(k, c = { p: [], n: [], c: [], m: [] }); return c; }
  tri(k, a, b, c, q) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const l = Math.hypot(x, y, z) || 1;
    k.p.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) { k.n.push(x / l, y / l, z / l); k.c.push(q.r, q.g, q.b); k.m.push(this.m); }
  }
  quad(k, a, b, c, d, q) { this.tri(k, a, b, c, q); this.tri(k, a, c, d, q); }
  // box centred at x,z, bottom y0a at -dir end and y0b at +dir end; a = heading (rad, east/north), l along heading
  box(x, n, a, l, w, y0a, y0b, h, color, sideways = 0) {
    const q = color.isColor ? color : col(color), ca = Math.cos(a), sa = Math.sin(a), k = this.k(x, -n);
    const P = (s, t, y) => [x + ca * s - sa * t, y, -(n + sa * s + ca * t)], e = l / 2, f = w / 2; const o = sideways;
    const A = P(-e, -f + o, y0a), B = P(e, -f + o, y0b), C = P(e, f + o, y0b), D = P(-e, f + o, y0a), A1 = P(-e, -f + o, y0a + h), B1 = P(e, -f + o, y0b + h), C1 = P(e, f + o, y0b + h), D1 = P(-e, f + o, y0a + h);
    this.quad(k, A, B, B1, A1, q); this.quad(k, B, C, C1, B1, q); this.quad(k, C, D, D1, C1, q); this.quad(k, D, A, A1, D1, q); this.quad(k, A1, B1, C1, D1, q);
  }
  add(scene, mat, shadow = true) {
    const o = [];
    for (const c of this.c.values()) {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(c.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(c.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c.c, 3)); g.setAttribute('aM', new THREE.Float32BufferAttribute(c.m, 1));
      const m = new THREE.Mesh(g, mat); m.castShadow = shadow; m.receiveShadow = true; scene.add(m); o.push(m);
    }
    return o;
  }
}
export { furniture, nameSigns } from './props.js';
