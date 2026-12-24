// Loading, landmarks, walking, collisions, map.
import * as THREE from 'three';
import { Terrain, groundMaterial, backdrop, buildings, furniture, nameSigns, Bag, U, NOISE } from './world.js';
import { loadBuildings } from './kit.js';
import { SEASONS, sky, Trees, Small } from './nature.js';
import { Street, groundTextures, streetMaterials } from './street.js';
import { Post, TONE, sunShadows } from './post.js';

const $ = i => document.getElementById(i), mobile = matchMedia('(pointer:coarse)').matches;
const EXPO = .7, EYE = 1.68, RAD = .35;
let D, T, cam, scene, ren, sun, wide, post, street, trees, small, ground, skyM, season = 'summer', started = false, paused = false;
const P = { x: 0, n: 0, y: 0, vy: 0, yaw: 0, pitch: 0, fly: false, air: false, bob: 0 }, key = {}, stick = { x: 0, y: 0 };
const uni = { uSnow: { value: 0 }, uGrassA: { value: new THREE.Color() }, uGrassB: { value: new THREE.Color() }, uLitter: { value: new THREE.Color() }, uFar: { value: new THREE.Color() } };
const SUN = new THREE.Vector3(.66, .66, .36).normalize();   // a clear morning, sun in the south-east

// the tone curve lives in post.js; the same curve is used when that pass is switched off
sunShadows();
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', TONE + 'vec3 CustomToneMapping(vec3 color){return photoTone(color*toneMappingExposure);}');

/* ---------- loading ---------- */
const FILES = { 'campus.json': 3836000, 'height.json': 1992000, 'ground.webp': 5380000, 'ground2.webp': 743000, 'ground3.webp': 217000, 'extras.bin': 523000 }, got = {};
async function get(f) {
  const r = await fetch(f); if (!r.ok) throw new Error(f + ' ' + r.status);
  if (!r.body) return new Blob([await r.arrayBuffer()]);
  const rd = r.body.getReader(), a = []; for (;;) { const { done, value } = await rd.read(); if (done) break; a.push(value); got[f] = (got[f] || 0) + value.length; const s = Object.entries(FILES).reduce((q, [k, v]) => q + Math.min(got[k] || 0, v), 0) / Object.values(FILES).reduce((q, v) => q + v); $('bar').firstChild.style.width = s * 92 + '%'; }
  return new Blob(a);
}
const img = b => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(b.type ? b : new Blob([b], { type: 'image/webp' })); });
const breathe = () => new Promise(r => setTimeout(r, 0));

let kits = [];
async function boot() {
  const gt = groundTextures('', mobile), [cj, hj, g1, g2, g3, ex] = await Promise.all(Object.keys(FILES).map(get)), inflate = async b => new Uint8Array(await new Response(b.stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
  D = JSON.parse(await cj.text()); const H = JSON.parse(await hj.text());
  const bin = Uint8Array.from(atob(H.z), c => c.charCodeAt(0));
  T = new Terrain(await inflate(new Blob([bin])), H.w, H.h, D.dom, H.unit); street = T.curbs = new Street(await inflate(ex), D, T, mobile);
  let i1 = await img(g1); const i2 = await img(g2), i3 = await img(g3), GT = await gt;
  ren = new THREE.WebGLRenderer({ canvas: $('view'), antialias: true, powerPreference: 'high-performance' });
  ren.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 1.75)); ren.toneMapping = THREE.CustomToneMapping; ren.toneMappingExposure = EXPO; ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap;
  const tex = (i, s) => { if (s) { const c = document.createElement('canvas'); c.width = c.height = s; c.getContext('2d').drawImage(i, 0, 0, s, s); i = c; } const t = new THREE.Texture(i); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.anisotropy = mobile ? 4 : 12; t.needsUpdate = true; return t; };
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(70, 1, .08, 9000); scene.fog = new THREE.FogExp2(0xffffff, .00042);
  skyM = sky(SUN); scene.add(skyM);
  const lamp = (size, S, far, nb, b) => { const l = new THREE.DirectionalLight(0xffffff, 1); l.castShadow = true; l.shadow.mapSize.set(size, size); Object.assign(l.shadow.camera, { left: -S, right: S, top: S, bottom: -S, near: 1, far }); l.shadow.bias = b; l.shadow.normalBias = nb; l.shadow.autoUpdate = false; l.userData.S = S; scene.add(l, l.target); return l; };
  sun = lamp(mobile ? 1024 : 3072, mobile ? 26 : 42, 420, .035, -.0003); wide = lamp(mobile ? 1024 : 3072, mobile ? 120 : 230, 900, .22, -.0005); wide.color.set(0);
  scene.hemi = new THREE.HemisphereLight(0xc4d8f0, 0x8a8268, 1.5); scene.add(scene.hemi);
  if (!mobile) { post = new Post(ren); if (!post.ok) post = null; }
  GT.t3 = tex(i3); const gm = groundMaterial(tex(i1, mobile ? 2048 : 0), tex(i2), D.dom, D.wl, uni, GT); street.start(scene, gm, streetMaterials(GT, uni, NOISE)); T.build(scene, gm); scene.add(backdrop(D.back, D.dom, D.wl, uni)); await breathe();
  kits = await loadBuildings(D, T, scene, uni, mobile, breathe);
  for (const g of kits) footing(g); await breathe();
  buildings(D, scene, uni, SUN, GT); await breathe();
  entrances(); tidy(); const solid = kits[0]?.children.find(m => m.name === 'main')?.material; furniture(D, T, scene, { solid, street }); for (const i of new Set(D.doors0.map(d => d.b))) D.doors = D.doors.filter(q => q.b !== i); D.doors.push(...D.doors0); landmarks(); await breathe();
  const c = document.createElement('canvas'); c.width = c.height = 1900; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i1, 0, 0, 1900, 1900); const px = g.getImageData(0, 0, 1900, 1900).data;
  ground = px; const at = (x, n, k) => px[((Math.min(1899, Math.max(0, n - D.dom[1])) | 0) * 1900 + (Math.min(1899, Math.max(0, x - D.dom[0])) | 0)) * 4 + k];
  D.signs = nameSigns(D, T, scene, solid || new THREE.MeshStandardMaterial({ vertexColors: true }), (x, n, loose) => at(x, n, 0) < 100 && (loose || at(x, n, 1) < 100) && !who2(x, n) && !raised(x, n, 9) && !crowded(x, n));
  trees = new Trees(D, T, scene, ren, mobile); small = new Small(D, T, scene, trees, (x, n) => at(x, n, 0) < 112 && at(x, n, 1) < 112, mobile);
  colliders(); occupancy(); drawMap(); placeList(); setSeason('summer');
  const h = self.claude?.hot, open = d => { if (d?.p) { Object.assign(P, d.p); setSeason(d.s); begin(); } else { goto(D.b.indexOf(find('Sir Howard Douglas Hall')), 20); if (innerWidth > 900) P.yaw += .3; P.pitch = .1; } };   // beside the start panel
  h?.snapshot?.(() => started ? { p: { ...P }, s: season } : {}); h?.ready ? h.ready(open) : open(h?.data);
  addEventListener('resize', size); size(); T.update(P.x, P.n);
  await trees.ready; $('bar').firstChild.style.width = '100%'; $('go').disabled = false; $('go').textContent = 'Start walking'; $('go').focus();
  if (!self.HOLD) requestAnimationFrame(loop);
}
function size() { const w = innerWidth, h = innerHeight; if (!level && !mobile) ren.setPixelRatio(Math.max(.9, Math.min(devicePixelRatio, 1.75, Math.sqrt(6.5e6 / (w * h))))); ren.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 82 : 70; cam.updateProjectionMatrix(); if (!$('map').hidden) drawBig(); }

function setSeason(n) {
  season = n; const S = SEASONS[n], C = c => new THREE.Color(c);
  uni.uSnow.value = S.snow; uni.uGrassA.value.set(S.grassA); uni.uGrassB.value.set(S.grassB); uni.uLitter.value.set(S.litter); uni.uFar.value.set(S.far);
  skyM.userData.u.zen.value.set(S.zenith); skyM.userData.u.hor.value.set(S.horizon); scene.fog.color.set(S.fog); sun.color.set(S.sun); sun.intensity = S.power * 1.25; scene.hemi.intensity = S.amb * 6.1; scene.hemi.color.set(S.snow ? '#c9dbf2' : '#c6d3e8'); scene.hemi.groundColor = C(S.snow ? '#b4bcc8' : '#8d8468'); cen.dirty = true; surround();
  trees.season(S, n); small.season(S); $('bseason').textContent = 'Season: ' + n;
}

let pm; const envs = {};                       // a soft picture of the sky, for reflections and fill light
function surround() {
  if (mobile) return; pm ||= new THREE.PMREMGenerator(ren);
  if (!envs[season]) { const sc = new THREE.Scene(), g = new THREE.Mesh(new THREE.CircleGeometry(60, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: uni.uSnow.value ? '#c9d2de' : '#6d6c55', fog: false })), p = skyM.parent, tm = ren.toneMapping; ren.toneMapping = THREE.NoToneMapping; g.position.y = -2; sc.add(skyM, g); envs[season] = pm.fromScene(sc, .02, .1, 200).texture; ren.toneMapping = tm; p.add(skyM); }
  scene.environment = envs[season]; scene.environmentIntensity = .45;
}

/* ---------- hand-built landmarks on top of the scanned shapes ---------- */
function find(n) { return D.b.find(b => b.n === n); }
function landmarks() {
  const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: .7 }), add = (g, m, x, y, n, ry = 0) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, -n); q.rotation.y = ry; q.castShadow = q.receiveShadow = true; scene.add(q); return q; };
  self.LM?.({ find, add, mat, THREE, Bag, scene, T, D });
  const o = find('Brydone Jack Observatory'); if (o) o.short = 'Observatory';
}

/* ---------- collisions ---------- */
const hashSeg = new Map(), CELL = 8;
function colliders() {
  const put = (x0, n0, x1, n1, s) => { for (let i = Math.floor((Math.min(x0, x1) - 1) / CELL); i <= Math.floor((Math.max(x0, x1) + 1) / CELL); i++) for (let j = Math.floor((Math.min(n0, n1) - 1) / CELL); j <= Math.floor((Math.max(n0, n1) + 1) / CELL); j++) { const k = i * 100003 + j; (hashSeg.get(k) || hashSeg.set(k, []).get(k)).push(s); } };
  for (const b of D.b) for (let i = 0, e = 0; i < b.w.length; i += 12, e++) if (b.e[e] === '1') { const [a, c, d, f, , , t0, t1, , , g0, g1] = b.w.slice(i, i + 12).map(v => v * U); if (Math.max(t0 - g0, t1 - g1) > 1) put(a, c, d, f, [a, c, d, f, Math.max(t0, t1), RAD]); }
  for (let i = 0; i < D.tree.length; i += 5) { if (!D.tree[i + 2]) continue; const x = D.tree[i] / 10, n = D.tree[i + 1] / 10, h = D.tree[i + 3 - 1] / 10; put(x, n, x, n, [x, n, x, n, 1e4, .2 + h * .012]); }
  for (let i = 0; i < D.car.length; i += 3) { const x = D.car[i] * U, n = D.car[i + 1] * U, a = D.car[i + 2] / 100, c = Math.cos(a) * 1.4, s = Math.sin(a) * 1.4; put(x - c, n - s, x + c, n + s, [x - c, n - s, x + c, n + s, T.at(x, n) + 1.4, 1.1]); }
}
function push() {
  for (let it = 0; it < 3; it++) {
    const l = hashSeg.get(Math.floor(P.x / CELL) * 100003 + Math.floor(P.n / CELL)); if (!l) return;
    for (const [ax, an, bx, bn, top, r] of l) { if (P.y > top) continue; const dx = bx - ax, dn = bn - an, L = dx * dx + dn * dn, t = L ? Math.max(0, Math.min(1, ((P.x - ax) * dx + (P.n - an) * dn) / L)) : 0, ex = P.x - ax - dx * t, en = P.n - an - dn * t, d = Math.hypot(ex, en); if (d < r && d > 1e-6) { P.x += ex / d * (r - d); P.n += en / d * (r - d); } }
  }
}
function blocked(x, n, y) {
  for (const [ax, an, bx, bn, top, r] of hashSeg.get(Math.floor(x / CELL) * 100003 + Math.floor(n / CELL)) || []) { if (y > top) continue; const dx = bx - ax, dn = bn - an, L = dx * dx + dn * dn, t = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (n - an) * dn) / L)) : 0; if (Math.hypot(x - ax - dx * t, n - an - dn * t) < r + .6) return true; }
  return false;
}
/* Steps, porches and landings of the hand-made buildings: level surfaces near the ground, kept in 20 cm cells. */
const foot = new Map(), FC = .2, STEP = .45;
function footing(g) {
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (const m of g.children) {
    if (m.name !== 'main' && m.name !== 'fine') continue; const p = m.geometry.attributes.position, N = m.geometry.attributes.normal.array;
    for (let i = 0; i < p.count; i += 3) {
      if (N[i * 3 + 1] < .75) continue; a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
      const t = T.raw((a.x + b.x + c.x) / 3, -(a.z + b.z + c.z) / 3), lo = Math.min(a.y, b.y, c.y); if (lo > t + 6 || Math.max(a.y, b.y, c.y) < t - 3) continue;
      const x0 = Math.min(a.x, b.x, c.x), x1 = Math.max(a.x, b.x, c.x), z0 = Math.min(a.z, b.z, c.z), z1 = Math.max(a.z, b.z, c.z), d = (b.z - c.z) * (a.x - c.x) + (c.x - b.x) * (a.z - c.z); if (Math.abs(d) < 1e-5) continue;
      for (let u = Math.ceil(x0 / FC - .5); (u + .5) * FC <= x1; u++) for (let v = Math.ceil(z0 / FC - .5); (v + .5) * FC <= z1; v++) {
        const X = (u + .5) * FC, Z = (v + .5) * FC, r = ((b.z - c.z) * (X - c.x) + (c.x - b.x) * (Z - c.z)) / d, s = ((c.z - a.z) * (X - c.x) + (a.x - c.x) * (Z - c.z)) / d; if (r < -.001 || s < -.001 || r + s > 1.001) continue;
        const y = r * a.y + s * b.y + (1 - r - s) * c.y, w = T.raw(X, -Z); if (y < w - .05 || y > w + 3.4) continue;
        const k = u * 65536 + v, l = foot.get(k); if (!l) foot.set(k, [y]); else if (!l.some(q => Math.abs(q - y) < .04)) l.push(y);
      }
    }
  }
}
const cellAt = (x, n) => foot.get(Math.floor(x / FC) * 65536 + Math.floor(-n / FC));
function ledge(x, n, y) { const l = cellAt(x, n); if (l) for (const q of l) if (q > y + STEP && q < y + 1.45) return true; return false; }
function floor(x, n, at) {
  let y = T.at(x, n); const l = cellAt(x, n); at ??= y; if (l) for (const q of l) if (q <= at + STEP && q > y) y = q;
  for (const s of D.stairs) { if (Math.abs(s.ax - x) > 40 || Math.abs(s.an - n) > 40) continue; const dx = (s.bx - s.ax) / s.L, dn = (s.bn - s.an) / s.L, t = (x - s.ax) * dx + (n - s.an) * dn, o = Math.abs((x - s.ax) * dn - (n - s.an) * dx); if (t >= -.2 && t <= s.L + .2 && o <= s.w / 2) y = Math.max(y, s.ya + (s.yb - s.ya) * Math.min(1, Math.max(0, t / s.L))); }
  return Math.max(y, D.wl - .4);
}

/* ---------- moving ---------- */
function step(dt) {
  let f = (key.KeyW || key.ArrowUp ? 1 : 0) - (key.KeyS || key.ArrowDown ? 1 : 0) - stick.y, r = (key.KeyD ? 1 : 0) - (key.KeyA ? 1 : 0) + stick.x;
  P.yaw += ((key.ArrowLeft || key.KeyQ ? 1 : 0) - (key.ArrowRight || key.KeyE ? 1 : 0)) * dt * 1.8;
  const m = Math.hypot(f, r); if (m > 1) { f /= m; r /= m; }
  const run = key.ShiftLeft || key.ShiftRight, v = (P.fly ? 24 : 2.6) * (run ? P.fly ? 3 : 2.7 : 1), s = Math.sin(P.yaw), c = Math.cos(P.yaw), cp = P.fly ? Math.cos(P.pitch) : 1;
  const dx = (-s * f * cp + c * r) * v * dt, dn = (c * f * cp + s * r) * v * dt, k = Math.max(1, Math.ceil(Math.hypot(dx, dn) / .2));
  const [x0, n0, W, H] = D.dom;
  for (let i = 0; i < k; i++) { const ox = P.x, on = P.n; P.x = Math.min(x0 + W - 3, Math.max(x0 + 3, P.x + dx / k)); P.n = Math.min(n0 + H - 3, Math.max(n0 + 3, P.n + dn / k)); if (P.fly) continue; push();
    // a porch or rail too high to step on: slide along it, and never get caught if already inside
    if (ledge(P.x, P.n, P.y) && !ledge(ox, on, P.y)) { if (!ledge(P.x, on, P.y)) P.n = on; else if (!ledge(ox, P.n, P.y)) P.x = ox; else { P.x = ox; P.n = on; } } }
  const g = floor(P.x, P.n, P.y);
  if (P.fly) { P.y = Math.max(g, Math.min(500, P.y + (Math.sin(P.pitch) * f * v + ((key.Space ? 1 : 0) - (key.KeyC ? 1 : 0)) * 14) * dt)); push(); }
  else {
    if (key.Space && !P.air) { P.vy = 4.2; P.air = true; }
    if (P.air || P.y > g + .6) { P.air = true; P.vy -= 9.81 * dt; P.y += P.vy * dt; if (P.y <= g) { P.y = g; P.vy = 0; P.air = false; } } else P.y += (g - P.y) * Math.min(1, dt * 14);
    if (m > .1 && !P.air) P.bob += v * dt;
  }
}
function look() {
  cam.position.set(P.x, P.y + EYE + (P.fly ? 0 : Math.sin(P.bob * 4.2) * .022), -P.n); cam.rotation.set(P.pitch, P.yaw, 0, 'YXZ'); cam.updateMatrixWorld();
  skyM.position.copy(cam.position);
  shade();
}
// Shadows are only redrawn when the area they cover, or the trees in it, have changed.
const cen = { sun: new THREE.Vector3(1e9, 0, 0), wide: new THREE.Vector3(1e9, 0, 0), tree: null, at: -99, dirty: true };
function aim(l, k, x, n, step) {
  const c = cen[k]; if (!cen.dirty && Math.abs(c.x - x) < step && Math.abs(c.z + n) < step) return false;
  c.set(x, T.at(x, n), -n); const q = l.userData.S * 2 / l.shadow.mapSize.x; if (step > 20) { c.x = Math.round(c.x / q) * q; c.z = Math.round(c.z / q) * q; }
  l.target.position.copy(c); l.position.copy(c).addScaledVector(SUN, k === 'sun' ? 200 : 450); return true;
}
function shade() {
  const s = Math.sin(P.yaw), c = Math.cos(P.yaw), up = P.fly ? Math.max(0, P.y - T.at(P.x, P.n)) : 0, S = sun.userData.S, t = trees.last !== cen.tree && tick - cen.at > 5;
  if (aim(sun, 'sun', P.x - s * (S * .62 + up * .5), P.n + c * (S * .62 + up * .5), 2.5) || t) sun.shadow.needsUpdate = true;
  if (aim(wide, 'wide', P.x - s * 110, P.n + c * 110, 45) || t && tick - cen.at > 20) wide.shadow.needsUpdate = true;
  if (sun.shadow.needsUpdate) { if (t) cen.tree = trees.last; cen.at = tick; } cen.dirty = false;
}
let last = 0, tick = 0, slow = 0, level = 0;
function ease(dt) {                          // steps quality down on slower machines
  slow = slow * .97 + dt * .03; if (tick < 150 || slow < .03 || level > 2) return; lower(); }
function lower() {
  level++; tick = 1; slow = 0;
  if (level === 1) ren.setPixelRatio(1); else if (level === 2) { post = null; for (const l of [sun, wide]) { l.shadow.mapSize.set(1536, 1536); l.shadow.map?.dispose(); l.shadow.map = null; } cen.dirty = true; trees.near = 55; } else { ren.setPixelRatio(.75); small.gr.visible = false; } size();
}
function frame(force) { look(); let k = T.update(P.x, P.n); if (force) while (k) k = T.update(P.x, P.n); trees.update(cam, P.x, P.n, force); if (force) sun.shadow.needsUpdate = wide.shadow.needsUpdate = true; street.update(P.x, P.n, force); kits.lod?.(P.x, P.n); for (const p of D.props) p.m.visible = Math.hypot(p.x - P.x, p.n - P.n) < p.far; small.update(P.x, P.n); post ? post.render(scene, cam) : ren.render(scene, cam); }
function loop(t) {
  requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; if (paused) return;
  ease(dt); if (started) step(dt); 
  frame(); if (tick++ % 6 === 0 && started) hud(); if (started) labels();
}
/* ---------- arriving at a building ---------- */
// The hand-made models know their doors; the scan only guesses them. The main one is wide, near the ground and near the building's lettering.
function entrances() {
  D.doors0 = [];
  for (const g of kits) {
    const { slug, doors = [], names = [] } = g.userData, i = D.b.findIndex(b => b.kit && b.slug === slug); if (i < 0) continue; g.userData.i = i; const L = [];
    for (const d of doors) {
      const a = T.at(d.x + d.ox * 3, d.n + d.on * 3), rise = d.y - a; if (rise > 3.2 || rise < -1.2 || who2(d.x + d.ox * 2.5, d.n + d.on * 2.5, D.b[i])) continue;
      const nm = names.reduce((q, t) => t[2].length > 4 ? Math.min(q, Math.hypot(t[0] - d.x, t[1] - d.n)) : q, 99);
      L.push({ x: d.x, n: d.n, y: d.y, ox: d.ox, on: d.on, a: Math.atan2(d.ox, -d.on), w: d.w, b: i, big: 1 + Math.min(d.w, 4) + d.g + (nm < 9 ? 3 : 0) + Math.min(1, Math.max(0, rise)) * .4 });
    }
    const f = FRONT[slug]; if (f) { const q = L.find(d => Math.hypot(d.x - f[0], d.n - f[1]) < 4), a = f[2] * Math.PI / 180; if (q) q.big = 30; else L.push({ x: f[0], n: f[1], ox: Math.sin(a), on: Math.cos(a), a: Math.atan2(Math.sin(a), -Math.cos(a)), w: 4, b: i, big: 30 }); }
    D.doors0.push(...L.sort((a, b) => b.big - a.big));
  }
}
let bGrid;                                    // buildings by 40 m squares
const who2 = (x, n, skip) => {
  if (!bGrid) { bGrid = new Map(); D.b.forEach(b => { if ((b.t - b.g) * U < 2.2 || b.p.length < 6) return; let a = 1e9, c = -1e9, d = 1e9, e = -1e9; for (let k = 0; k < b.p.length; k += 2) { a = Math.min(a, b.p[k]); c = Math.max(c, b.p[k]); d = Math.min(d, b.p[k + 1]); e = Math.max(e, b.p[k + 1]); } for (let i = Math.floor(a * U / 40); i <= c * U / 40; i++) for (let j = Math.floor(d * U / 40); j <= e * U / 40; j++) { const q = i * 1e4 + j; (bGrid.get(q) || bGrid.set(q, []).get(q)).push(b); } }); }
  const l = bGrid.get(Math.floor(x / 40) * 1e4 + Math.floor(n / 40)); if (l) for (const b of l) if (b !== skip && inside(b, x, n)) return true; return false;
};
// height of a hand-made step, porch, wall or low roof above the ground here
const raised = (x, n, max = 3.3) => { const l = cellAt(x, n); let m = 0; if (l) { const g = T.at(x, n); for (const q of l) if (q - g > .12 && q - g < max) m = Math.max(m, q - g); } return m; };

// a tree, bush, lamp or car too close to put a sign here
function crowded(x, n) {
  for (let i = 0; i < D.tree.length; i += 5) if (D.tree[i + 2]) { const dx = D.tree[i] / 10 - x, dn = D.tree[i + 1] / 10 - n; if (Math.abs(dx) < 6 && Math.abs(dn) < 6 && Math.hypot(dx, dn) < (D.tree[i + 4] || D.tree[i + 2] < 70 ? D.tree[i + 3] / 10 * .9 + .4 : 1.2)) return true; }
  for (let i = 0; i < D.shrub.length; i += 3) if (D.shrub[i + 2] && Math.hypot(D.shrub[i] / 10 - x, D.shrub[i + 1] / 10 - n) < .8 + D.shrub[i + 2] * .04) return true;
  for (let i = 0; i < D.lamp.length; i += 2) if (Math.hypot(D.lamp[i] * U - x, D.lamp[i + 1] * U - n) < 1.2) return true;
  for (let i = 0; i < D.car.length; i += 3) if (Math.hypot(D.car[i] * U - x, D.car[i + 1] * U - n) < 2.6) return true;
  return false;
}

/* ---------- the scan against the hand-made models ---------- */
// Trees, cars, railings and steps come from a scan of another summer: take out what now stands in a building, on its steps or across a walk.
function tidy() {
  const solidAt = (x, n) => who2(x, n) || raised(x, n) > 0, thick = (x, n, r) => solidAt(x, n) || solidAt(x + r, n) || solidAt(x - r, n) || solidAt(x, n + r) || solidAt(x, n - r);
  for (let i = 0; i < D.tree.length; i += 5) if (thick(D.tree[i] / 10, D.tree[i + 1] / 10, .3)) D.tree[i + 2] = D.tree[i + 3] = 0;       // zero height: skipped everywhere, the others keep their looks
  for (let i = 0; i < D.shrub.length; i += 3) if (thick(D.shrub[i] / 10, D.shrub[i + 1] / 10, .3)) D.shrub[i + 2] = 0;
  const keep = (a, k, f) => { const o = []; for (let i = 0; i < a.length; i += k) if (f(i)) for (let j = 0; j < k; j++) o.push(a[i + j]); return o; };
  D.bench = keep(D.bench, 2, i => !solidAt(D.bench[i] * U, D.bench[i + 1] * U)); D.lamp = keep(D.lamp, 2, i => !who2(D.lamp[i] * U, D.lamp[i + 1] * U));
  // walls and fences: cut where they run through a building; steps: drop those the models bring themselves
  const cut = L => { const o = []; for (const l of L) { let c = [], was = null; const end = () => { if (c.length > 2) o.push(c); c = []; }; for (let i = 0; i + 3 < l.length; i += 2) { const x = l[i] * U, n = l[i + 1] * U, X = l[i + 2] * U - x, N = l[i + 3] * U - n, m = Math.max(1, Math.ceil(Math.hypot(X, N) / .4)); for (let k = i ? 1 : 0; k <= m; k++) { const e = x + X * k / m, f = n + N * k / m, bad = who2(e, f) || raised(e, f) > 0, v = [e / U, f / U]; if (bad) { if (was) c.push(...was); end(); was = null; } else { if (!c.length || k === m) { c.push(...v); was = null; } else was = v; } } } end(); } return o; };
  D.wall = cut(D.wall); D.fence = cut(D.fence);
  D.step = D.step.filter(l => {
    let hit = 0, all = 0, len = 0; for (let i = 1; i + 3 < l.length; i += 2) len += Math.hypot(l[i + 2] - l[i], l[i + 3] - l[i + 1]); const y0 = T.at(l[1] * U, l[2] * U), y1 = T.at(l.at(-2) * U, l.at(-1) * U); let run = 0;
    for (let i = 1; i + 3 < l.length; i += 2) { const L = Math.hypot(l[i + 2] - l[i], l[i + 3] - l[i + 1]); for (let k = 0; k <= 12; k++) { const x = (l[i] + (l[i + 2] - l[i]) * k / 12) * U, n = (l[i + 1] + (l[i + 3] - l[i + 1]) * k / 12) * U, y = y0 + (y1 - y0) * (run + L * k / 12) / (len || 1), c = cellAt(x, n), g = T.at(x, n); all++; if (who2(x, n) || c?.some(q => q > g + .1 && Math.abs(q - y) < .9)) hit++; } run += L; }
    return hit < all * .42;
  });
  // cars: not on walks or crossings, not half over a kerb, not in walls. A small push first; what still does not fit goes.
  const seg = new Map(), K = (x, n) => Math.floor(x / 10) * 1e4 + Math.floor(n / 10);
  for (const l of D.path) for (let i = 0; i + 3 < l.length; i += 2) { const x = l[i] * U, n = l[i + 1] * U, X = l[i + 2] * U - x, N = l[i + 3] * U - n, m = Math.ceil(Math.hypot(X, N) / .6); for (let k = 0; k <= m; k++) { const a = x + X * k / m, b = n + N * k / m, q = K(a, b); (seg.get(q) || seg.set(q, []).get(q)).push(a, b); } }
  const walk = (x, n) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const l = seg.get(K(x + i * 10, n + j * 10)); if (l) for (let k = 0; k < l.length; k += 2) if (Math.abs(l[k] - x) < 1 && Math.abs(l[k + 1] - n) < 1) return true; } return false; };
  const cars = [], cg = new Map(), nearCar = (x, n) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const q of cg.get(K(x + i * 10, n + j * 10)) || []) if (Math.hypot(q[0] - x, q[1] - n) < 2.3) return true; return false; };
  const fits = (x, n, c, s) => { let lo = 9, hi = -9; for (const u of [1.4, -1.4]) for (const v of [.8, -.8]) { const h = T.curbs.rise(x + c * u - s * v, n + s * u + c * v); lo = Math.min(lo, h); hi = Math.max(hi, h); } if (hi - lo > .045) return false; for (const u of [2.2, 0, -2.2]) for (const v of [.85, -.85]) if (solidAt(x + c * u - s * v, n + s * u + c * v)) return false; return true; };
  const lane = kits.map(g => D.doors0?.find(d => d.b === g.userData.i)).filter(Boolean).map(d => [d.x + d.ox * 6, d.n + d.on * 6]).concat([[93.7, 590.5]]);   // keep the main doors and the Howard Douglas sign free
  const TRY = [[0, 0]]; for (const d of [.3, .6, .9, 1.2, 1.5]) TRY.push([0, d], [0, -d], [d, 0], [-d, 0]);
  for (let i = 0; i < D.car.length; i += 3) {
    const x = D.car[i] * U, n = D.car[i + 1] * U, a = D.car[i + 2] / 100, c = Math.cos(a), s = Math.sin(a); if (walk(x, n) || walk(x + c * 1.6, n + s * 1.6) || walk(x - c * 1.6, n - s * 1.6) || lane.some(([X, N]) => Math.hypot(X - x, N - n) < 6) || D.cross.some(([X, N]) => Math.hypot(X * U - x, N * U - n) < 3.4)) continue;
    for (const [u, v] of TRY) { const X = x + c * u - s * v, N = n + s * u + c * v; if (!fits(X, N, c, s) || (u || v) && nearCar(X, N)) continue; cars.push(X / U, N / U, D.car[i + 2]); const q = K(X, N); (cg.get(q) || cg.set(q, []).get(q)).push([X, N]); break; }
  }
  D.car = cars;
  // nothing grows on the walks, and firs beside them are cut back to the edge
  const path = (x, n, R) => { let m = R; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const l = seg.get(K(x + i * 10, n + j * 10)); if (l) for (let k = 0; k < l.length; k += 2) m = Math.min(m, Math.hypot(l[k] - x, l[k + 1] - n)); } return m; };
  for (let i = 0; i < D.tree.length; i += 5) { if (!D.tree[i + 2]) continue; const d = path(D.tree[i] / 10, D.tree[i + 1] / 10, 9); if (d < .7) D.tree[i + 2] = D.tree[i + 3] = 0; else if (D.tree[i + 4] && d < Math.max(D.tree[i + 3], D.tree[i + 2] * .15) / 10 + .7) { const r = (d - .7) * 10; if (r < D.tree[i + 2] * .13) D.tree[i + 2] = D.tree[i + 3] = 0; else D.tree[i + 3] = r; } }
  for (let i = 0; i < D.shrub.length; i += 3) if (D.shrub[i + 2] && path(D.shrub[i] / 10, D.shrub[i + 1] / 10, 3) < .7 + D.shrub[i + 2] * .025) D.shrub[i + 2] = 0;
  D.bench = keep(D.bench, 2, i => { for (let k = 0; k < i; k += 2) if (Math.hypot(D.bench[k] - D.bench[i], D.bench[k + 1] - D.bench[i + 1]) * U < 2.2) return false; return true; });
}
// how good is the view from (x, n) to a point c metres up at (X, N)? lower is better
function hidden(x, n, X, N) {
  const L = Math.hypot(X - x, N - n) || 1, dx = (X - x) / L, dn = (N - n) / L; let s = 0;
  const near = (px, pn, r, w) => { const t = (px - x) * dx + (pn - n) * dn, o = Math.abs((px - x) * dn - (pn - n) * dx); if (t > -r && t < L - .5) { const c = r + Math.max(0, t) * .12; if (o < c) s += w * (1 - .6 * o / c) * (t < 6 ? 1.6 : 1); } };
  for (let i = 0; i < D.tree.length; i += 5) { const px = D.tree[i] / 10, pn = D.tree[i + 1] / 10; if (Math.abs(px - x) > 40 || Math.abs(pn - n) > 40) continue; const h = D.tree[i + 2] / 10, r = D.tree[i + 3] / 10; if (h) near(px, pn, D.tree[i + 4] ? r * .9 : h < 7 ? r : r * .45, D.tree[i + 4] || h < 7 ? 5 : 2.5); if (Math.hypot(px - x, pn - n) < r) s += D.tree[i + 4] ? 6 : 1.2; }
  for (let i = 0; i < D.shrub.length; i += 3) { const px = D.shrub[i] / 10, pn = D.shrub[i + 1] / 10; if (Math.abs(px - x) < 30 && Math.abs(pn - n) < 30) { const h = D.shrub[i + 2] / 10; if (!h) continue; if (h > .8) near(px, pn, .6 + h * .35, Math.min(5, h * 2)); if (Math.hypot(px - x, pn - n) < 1.2 + h * .4) s += 6; } }
  for (let i = 0; i < D.car.length; i += 3) { const px = D.car[i] * U, pn = D.car[i + 1] * U; if (Math.abs(px - x) < 30 && Math.abs(pn - n) < 30) { near(px, pn, 1.6, 2.5); if (Math.hypot(px - x, pn - n) < 3.4) s += 4; } }
  for (let i = 0; i < D.lamp.length; i += 2) near(D.lamp[i] * U, D.lamp[i + 1] * U, .5, 3);
  for (const q of D.signs || []) { near(q.x, q.y, .9, 3); if (Math.hypot(q.x - x, q.y - n) < 5) s += 2.5; }
  for (let t = 0; t < L - 1.5; t += 1) { const q = x + dx * t, m = n + dn * t; if (who2(q, m, null) && t < L - 2.5) { s += 60; break; } }
  return s;
}
// the public front where the rule above would pick another door: slug: [east, north, bearing the wall faces, distance]
const FRONT = {
  'aitken-centre': [52.3, -56.1, 319, 28], 'new-brunswick-community-college-fredericton': [-105, -69, 179, 24], 'bailey-hall': [192, 497, 50, 20], 'enterprise-unb-1': [358, 324, 49, 16], 'mackenzie-house': [228, 274, 50, 14],
  'margaret-norrie-mccain-hall': [-250, 49, 299, 24], 'holy-cross-house': [-314, 37, 29, 16], 'elizabeth-parr-johnston-residence': [191, 152, 229, 14], 'harrington-hall': [-281, 170, 119, 15]
};
const at0 = { x: 1e9, n: 0, name: '' };       // keep showing the name that was asked for until the visitor walks away
function goto(i, back = 14) {
  const b = D.b[i]; if (!b) return; let best, bs = 1e9; const set = (x, n, yaw, pitch = .06) => { best = [x, n, yaw, pitch]; }, by = FRONT[b.slug], y0 = b.g * U;
  const ok = (x, n) => { const y = T.at(x, n); return y > D.wl + .3 && !blocked(x, n, y) && who(x, n) < 0 && !who2(x, n, null); };
  let L = D.doors.filter(q => q.b === i).slice(0, 8);
  if (by) { const a = by[2] * Math.PI / 180; L = [{ x: by[0], n: by[1], ox: Math.sin(a), on: Math.cos(a), big: 1 }]; back = by[3]; }
  { const top = +(L[0]?.big ?? 0);
    for (const q of L) for (const s of [back, back + 4, back - 4, back + 9, back - 7]) for (const t of [0, .22, -.22, .45, -.45, .7, -.7]) {
      const c = Math.cos(t), g = Math.sin(t), ox = q.ox * c - q.on * g, on = q.ox * g + q.on * c, x = q.x + ox * s, n = q.n + on * s; if (!ok(x, n)) continue;
      const v = hidden(x, n, q.x, q.n) + (top - +q.big) * 2.2 + Math.abs(t) * 3 + Math.abs(s - back) * .22 + Math.max(0, Math.abs(T.at(x, n) - T.at(q.x + q.ox * 2, q.n + q.on * 2)) - 2) * 2; if (v < bs) { bs = v; set(x, n, Math.atan2(ox, -on)); }
    }
    if (!best || bs > 40) {                  // no usable door: stand back where most of the building shows
      let R = 0; for (let k = 0; k < b.p.length; k += 2) R = Math.max(R, Math.hypot(b.p[k] * U - b.x, b.p[k + 1] * U - b.y));
      for (let k = 0; k < 72; k++) { const q = k / 24 * 6.283, e = R + 7 + (k / 24 | 0) * 6, x = b.x + Math.cos(q) * e, n = b.y + Math.sin(q) * e; if (!ok(x, n)) continue; const X = b.x + Math.cos(q) * R * .7, N = b.y + Math.sin(q) * R * .7, v = hidden(x, n, X, N) + Math.max(0, Math.abs(T.at(x, n) - y0) - 2) * 2 + e * .05; if (v < bs) { bs = v; set(x, n, Math.atan2(Math.cos(q), -Math.sin(q))); } }
    }
    best ||= [b.x, b.y, 0, 0];
  }
  [P.x, P.n, P.yaw, P.pitch] = best; P.vy = 0; P.fly = P.air = false; push(); P.y = floor(P.x, P.n); fly(false); at0.x = P.x; at0.n = P.n; at0.name = b.n || '';
}
function fly(v) { P.fly = v; $('bfly').textContent = v ? 'Walk' : 'Fly'; if (v) P.y += 1; $('keys').textContent = v ? 'W A S D to fly, mouse to look, Space up, C down, Shift faster' : 'W A S D to walk, mouse to look, Shift to run, Space to jump'; }

/* ---------- names, map ---------- */
let own;                                      // which building covers each 2 m cell
function occupancy() {
  own = new Int16Array(950 * 950).fill(-1);
  D.b.forEach((b, i) => { let a = 1e9, c = -1e9, d = 1e9, e = -1e9; for (let k = 0; k < b.p.length; k += 2) { const x = b.p[k] * U, n = b.p[k + 1] * U; a = Math.min(a, x); c = Math.max(c, x); d = Math.min(d, n); e = Math.max(e, n); }
    for (let n = Math.floor((d - D.dom[1]) / 2); n <= (e - D.dom[1]) / 2; n++) for (let x = Math.floor((a - D.dom[0]) / 2); x <= (c - D.dom[0]) / 2; x++) if (inside(b, D.dom[0] + x * 2 + 1, D.dom[1] + n * 2 + 1)) own[n * 950 + x] = i; });
}
const who = (x, n) => own[((n - D.dom[1]) / 2 | 0) * 950 + ((x - D.dom[0]) / 2 | 0)] ?? -1;
function seen(b) {                            // is the top of the building in view past other buildings and the hill?
  if (b.vt > tick) return b.vis; b.vt = tick + 12 + (b.a % 9 || 0);
  const y0 = P.y + EYE, dx = b.x - P.x, dn = b.y - P.n, dy = b.t * U - y0, L = Math.hypot(dx, dn), k = Math.ceil(L / 3); b.vis = true;
  for (let i = 1; i < k; i++) { const t = i / k, x = P.x + dx * t, n = P.n + dn * t, y = y0 + dy * t, w = who(x, n); if (w >= 0 && D.b[w] !== b && D.b[w].t * U > y || T.at(x, n) > y) { b.vis = false; break; } }
  return b.vis;
}
const labs = Array.from({ length: 9 }, () => { const e = document.createElement('div'); e.className = 'lab'; e.hidden = true; document.body.append(e); return e; }); let showLab = true, named;
function edge(b) { let m = 1e9; const p = b.p; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { const ax = p[j] * U, an = p[j + 1] * U, dx = p[i] * U - ax, dn = p[i + 1] * U - an, t = Math.max(0, Math.min(1, ((P.x - ax) * dx + (P.n - an) * dn) / (dx * dx + dn * dn || 1))); m = Math.min(m, Math.hypot(P.x - ax - dx * t, P.n - an - dn * t)); } return m; }
function hud() {
  named ||= D.b.filter(b => b.n); let best, bd = 45; for (const b of named) { if (Math.abs(b.x - P.x) > 140 || Math.abs(b.y - P.n) > 140) continue; const d = edge(b); if (d < bd) { bd = d; best = b; } }
  let road = '', rd = 28; for (const r of D.road) if (r[1]) for (let i = 2; i + 3 < r.length; i += 2) { const ax = r[i] * U, an = r[i + 1] * U, dx = r[i + 2] * U - ax, dn = r[i + 3] * U - an, t = Math.max(0, Math.min(1, ((P.x - ax) * dx + (P.n - an) * dn) / (dx * dx + dn * dn || 1))), d = Math.hypot(P.x - ax - dx * t, P.n - an - dn * t); if (d < rd) { rd = d; road = r[1]; } }
  for (const [n, x, y] of D.area) if (Math.hypot(x * U - P.x, y * U - P.n) < Math.min(bd, 30)) best = { n };
  if (at0.name && Math.hypot(at0.x - P.x, at0.n - P.n) < 14) best = { n: at0.name };
  const a = best?.n || road || 'UNB Fredericton', b = best && road ? road : '', w = $('where'); if (w.dataset.t !== a + b) { w.dataset.t = a + b; w.textContent = a; if (b) { const s = document.createElement('span'); s.textContent = 'near ' + b; w.append(s); } }
  mini();
}
const v3 = new THREE.Vector3();
function labels() {
  if (!showLab) return; const l = []; named ||= D.b.filter(b => b.n);
  for (const b of named) { const d = Math.hypot(b.x - P.x, b.y - P.n), lim = P.fly ? 700 : 230; if (d > lim || d < 25) continue; v3.set(b.x, b.t * U + 2, -b.y).project(cam); if (v3.z > 1 || Math.abs(v3.x) > .95 || Math.abs(v3.y) > .95 || !seen(b)) continue; l.push([d, b, (v3.x + 1) / 2 * innerWidth, (1 - v3.y) / 2 * innerHeight]); }
  l.sort((a, b) => a[0] - b[0]); const used = []; let k = 0;
  for (const [d, b, x, y] of l) { if (k >= labs.length) break; if (used.some(([X, Y]) => Math.abs(X - x) < 150 && Math.abs(Y - y) < 28)) continue; used.push([x, y]); const e = labs[k++]; e.hidden = false; const t = `${b.n} · ${Math.round(d)} m`; if (e.textContent !== t) e.textContent = t; e.style.transform = `translate(${Math.min(innerWidth - 90, Math.max(90, x)) | 0}px,${y | 0}px) translate(-50%,-100%)`; }
  for (; k < labs.length; k++) labs[k].hidden = true;
}
let mapC;
function drawMap() {
  mapC = document.createElement('canvas'); mapC.width = mapC.height = 1900; const g = mapC.getContext('2d'), X = v => v * U - D.dom[0], Y = v => 1900 - (v * U - D.dom[1]);
  const im = g.createImageData(1900, 1900), o = im.data;
  for (let j = 0; j < 1900; j++) for (let i = 0; i < 1900; i++) { const s = (j * 1900 + i) * 4, t = ((1899 - j) * 1900 + i) * 4, a = ground[s] > 127, p = ground[s + 1] > 127, w = T.z[j * T.w + i] < D.wl + .15, c = w ? [150, 186, 204] : a ? [255, 255, 255] : p ? [240, 226, 196] : [207, 217, 188]; o[t] = c[0]; o[t + 1] = c[1]; o[t + 2] = c[2]; o[t + 3] = 255; }
  g.putImageData(im, 0, 0); g.fillStyle = '#7d9a5d88'; for (let i = 0; i < D.tree.length; i += 5) { g.beginPath(); g.arc(D.tree[i] / 10 - D.dom[0], 1900 - (D.tree[i + 1] / 10 - D.dom[1]), D.tree[i + 3] / 10, 0, 7); g.fill(); }
  for (const b of D.b) { g.fillStyle = b.n && b.k ? '#b5121b' : '#8d8f8c'; g.beginPath(); for (let i = 0; i < b.p.length; i += 2) g.lineTo(X(b.p[i]), Y(b.p[i + 1])); g.fill(); }
}
const mx = x => x - D.dom[0], my = n => 1900 - (n - D.dom[1]);
function arrow(g, x, y, s) { g.save(); g.translate(x, y); g.rotate(-P.yaw); g.beginPath(); g.moveTo(0, -s); g.lineTo(s * .7, s * .8); g.lineTo(0, s * .4); g.lineTo(-s * .7, s * .8); g.closePath(); g.fillStyle = '#17191b'; g.strokeStyle = '#fff'; g.lineWidth = s * .25; g.stroke(); g.fill(); g.restore(); }
function mini() { const g = $('mini').firstChild.getContext('2d'), R = P.fly ? 260 : 130; g.fillStyle = '#cfd9bc'; g.fillRect(0, 0, 352, 352); g.drawImage(mapC, mx(P.x) - R, my(P.n) - R, 2 * R, 2 * R, 0, 0, 352, 352); arrow(g, 176, 176, 20); }
const M = { s: 1, x: 850, y: 950 };
function drawBig() {
  const c = $('big'), r = devicePixelRatio, w = c.clientWidth, h = c.clientHeight; c.width = w * r; c.height = h * r; const g = c.getContext('2d'); g.scale(r, r); g.fillStyle = '#cfd9bc'; g.fillRect(0, 0, w, h); g.setTransform(r * M.s, 0, 0, r * M.s, r * (w / 2 - M.x * M.s), r * (h / 2 - M.y * M.s)); g.imageSmoothingQuality = 'high'; g.drawImage(mapC, 0, 0); g.setTransform(r, 0, 0, r, 0, 0);
  g.font = '600 13px "Libre Franklin",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; const used = [];
  for (const b of D.b.filter(b => b.n && b.k).sort((a, b) => b.a - a.a)) { const x = w / 2 + (mx(b.x) - M.x) * M.s, y = h / 2 + (my(b.y) - M.y) * M.s, W = g.measureText(b.n).width; if (x < 0 || y < 0 || x > w || y > h || used.some(u => Math.abs(u[0] - x) < (u[2] + W) / 2 + 4 && Math.abs(u[1] - y) < 17)) continue; used.push([x, y, W]); g.lineWidth = 4; g.strokeStyle = '#fff'; g.strokeText(b.n, x, y); g.fillStyle = '#17191b'; g.fillText(b.n, x, y); }
  arrow(g, w / 2 + (mx(P.x) - M.x) * M.s, h / 2 + (my(P.n) - M.y) * M.s, 13);
}
function openMap(v) { $('map').hidden = !v; paused = v; labs.forEach(l => { l.hidden = true; }); if (v) { document.exitPointerLock?.(); M.x = mx(P.x); M.y = my(P.n); M.s = Math.max(1, $('big').clientHeight / 800); drawBig(); if (!mobile) $('find').focus(); } else { last = performance.now(); $('view').focus(); } }
function travel(f) { $('fade').style.opacity = 1; setTimeout(() => { f(); openMap(false); hud(); setTimeout(() => { $('fade').style.opacity = 0; }, 120); }, 250); }
function placeList() {
  const seen = new Set(), L = D.b.map((b, i) => [b.n, i, b.k]).filter(b => b[0] && b[2] && !seen.has(b[0]) && seen.add(b[0])).sort((a, b) => a[0].localeCompare(b[0]));
  const f = () => { const q = $('find').value.trim().toLowerCase(); $('list').replaceChildren(...L.filter(l => l[0].toLowerCase().includes(q)).map(([n, i]) => { const e = document.createElement('button'); e.textContent = n; e.onclick = () => travel(() => goto(i, 14)); return e; })); if (!$('list').children.length) $('list').textContent = 'No building by that name.'; };
  $('find').oninput = f; $('find').onkeydown = e => { if (e.key === 'Enter' && $('find').value.trim()) $('list').querySelector('button')?.click(); }; f();
}

/* ---------- input ---------- */
function begin() { started = true; $('start').hidden = true; $('hud').hidden = false; $('stick').hidden = !mobile; $('keys').hidden = mobile; setTimeout(() => { $('keys').hidden = true; }, 14000); $('view').focus(); }
function lock() { if (mobile) return; try { const p = $('view').requestPointerLock?.(); p?.catch?.(() => {}); } catch { /* dragging still works */ } }
$('go').onclick = () => { begin(); lock(); };
$('bmap').onclick = $('mini').onclick = () => openMap(true); $('close').onclick = () => openMap(false);
$('bseason').onclick = () => { const k = Object.keys(SEASONS); setSeason(k[(k.indexOf(season) + 1) % 3]); };
$('bfly').onclick = () => { fly(!P.fly); $('view').focus(); };
$('blab').onclick = () => { showLab = !showLab; labs.forEach(l => { l.hidden = true; }); $('blab').textContent = showLab ? 'Hide names' : 'Show names'; };
$('bfull').onclick = () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}); };
addEventListener('keydown', e => {
  if (!started || e.target.tagName === 'INPUT') { if (e.code === 'Escape' && !$('map').hidden) openMap(false); return; }
  if (e.code === 'KeyM') { e.preventDefault(); return openMap($('map').hidden); } if (e.code === 'Escape' && paused) return openMap(false); if (paused || e.ctrlKey || e.metaKey) return;
  if (e.target.tagName === 'BUTTON' && e.code === 'Space') return;
  key[e.code] = true; if (e.code === 'KeyF' && !e.repeat) fly(!P.fly); if (/Space|Arrow/.test(e.code)) e.preventDefault();
});
addEventListener('keyup', e => { key[e.code] = false; }); addEventListener('blur', () => { for (const k in key) key[k] = false; });
const turn = (x, y, s) => { P.yaw -= x * s; P.pitch = Math.max(-1.5, Math.min(1.5, P.pitch - y * s)); };
addEventListener('mousemove', e => { if (document.pointerLockElement && started && !paused) turn(e.movementX, e.movementY, .0021); });
const V = $('view'); let drag = null;
V.addEventListener('pointerdown', e => { if (!started) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; if (document.pointerLockElement) return; try { V.setPointerCapture(e.pointerId); } catch { /* the pointer is already gone */ } if (e.pointerType === 'mouse') lock(); });
V.addEventListener('pointermove', e => { if (!drag || drag.id !== e.pointerId || document.pointerLockElement) return; turn(e.clientX - drag.x, e.clientY - drag.y, .0045); drag.x = e.clientX; drag.y = e.clientY; });
for (const t of ['pointerup', 'pointercancel']) V.addEventListener(t, () => { drag = null; });
{ const s = $('stick'), k = s.firstChild, mv = e => { const r = s.getBoundingClientRect(); let x = (e.clientX - r.left - 64) / 46, y = (e.clientY - r.top - 64) / 46; const m = Math.max(1, Math.hypot(x, y)); x /= m; y /= m; stick.x = x * 1; stick.y = y * 1; key.ShiftLeft = m > 1.9; k.style.transform = `translate(${x * 40}px,${y * 40}px)`; }; let on = false;
  s.onpointerdown = e => { on = true; s.setPointerCapture(e.pointerId); mv(e); }; s.onpointermove = e => on && mv(e); s.onpointerup = s.onpointercancel = () => { on = false; stick.x = stick.y = 0; key.ShiftLeft = false; k.style.transform = ''; }; }
{ const c = $('big'); let d = null; const pts = new Map();
  c.onpointerdown = e => { pts.set(e.pointerId, [e.clientX, e.clientY]); d = { x: e.clientX, y: e.clientY, m: 0 }; c.setPointerCapture(e.pointerId); };
  c.onpointermove = e => { if (!pts.has(e.pointerId)) return; const q = pts.get(e.pointerId); if (pts.size === 2) { const o = [...pts].find(([i]) => i !== e.pointerId)[1], a = Math.hypot(q[0] - o[0], q[1] - o[1]), b = Math.hypot(e.clientX - o[0], e.clientY - o[1]); M.s = Math.min(6, Math.max(.3, M.s * b / a)); d.m = 99; } else { M.x -= (e.clientX - q[0]) / M.s; M.y -= (e.clientY - q[1]) / M.s; d.m += Math.abs(e.clientX - q[0]) + Math.abs(e.clientY - q[1]); } pts.set(e.pointerId, [e.clientX, e.clientY]); drawBig(); };
  c.onpointerup = e => { pts.delete(e.pointerId); if (d && d.m < 6) { const r = c.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) / M.s + M.x + D.dom[0], n = 1900 - ((e.clientY - r.top - r.height / 2) / M.s + M.y) + D.dom[1]; travel(() => jump(x, n)); } d = null; }; c.onpointercancel = e => pts.delete(e.pointerId);
  c.addEventListener('wheel', e => { e.preventDefault(); M.s = Math.min(6, Math.max(.3, M.s * Math.exp(-e.deltaY * .0015))); drawBig(); }, { passive: false }); }
function inside(b, x, n) { let c = false; const p = b.p; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { const yi = p[i + 1] * U, yj = p[j + 1] * U; if (yi > n !== yj > n && x < (p[j] - p[i]) * U * (n - yi) / (yj - yi) + p[i] * U) c = !c; } return c; }
function jump(x, n) { const [x0, n0, W, H] = D.dom; x = Math.min(x0 + W - 5, Math.max(x0 + 5, x)); n = Math.min(n0 + H - 5, Math.max(n0 + 5, n)); const i = D.b.findIndex(b => Math.abs(b.x - x) < 150 && inside(b, x, n)); if (i >= 0) return goto(i, 14); at0.name = ''; P.x = x; P.n = n; P.fly = false; P.vy = 0; push(); P.y = floor(P.x, P.n); fly(false); }

self.DBG = { lower, foot, floor, get kits() { return kits; }, P, key, step, frame, goto, setSeason, jump, begin, hud, labels, get D() { return D; }, get T() { return T; }, get ren() { return ren; }, get scene() { return scene; }, get post() { return post; }, inside, openMap, fly };
boot().catch(e => { console.error(e); $('go').textContent = 'Could not load the campus'; const p = document.createElement('p'); p.textContent = 'This needs a browser with WebGL. Try reloading, or open it in a current version of Chrome, Edge, Safari or Firefox.'; $('go').after(p); });
