/* Buket u 3D: cvet po cvet. Latice su izračunate, pa nema modela koji se učitavaju. Crta se samo kad se nešto pomeri. */
import * as T from '../../js/tri-d.js';
const kut = document.querySelector('[data-buket]'), platno = kut.querySelector('canvas'), MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;
let zrno = 11; const rnd = () => (zrno = (zrno * 16807) % 2147483647) / 2147483647, iz = (a, b) => a + rnd() * (b - a);
const PI = Math.PI;

/* jedna latica: ide duž luka od ugla a0 do a1 (0 = pravo gore, PI/2 = vodoravno), širina po obliku, ivice povijene */
function latica(o) {
  const nu = o.nu || 4, nv = o.nv || 5, p = [], b = [], pt = [];
  let r = o.r || .02, h = o.h || 0; const dl = o.l / nv;
  for (let j = 0; j <= nv; j++) {
    const v = j / nv, a = o.a0 + (o.a1 - o.a0) * Math.pow(v, o.p || 1.3); if (j) { r += Math.sin(a) * dl; h += Math.cos(a) * dl; }
    const w = o.w * Math.pow(Math.sin(PI * Math.min(1, .1 + v * (o.vrh || .82))), o.puno || .7), red = [];
    for (let i = 0; i <= nu; i++) {
      const u = i / nu * 2 - 1, R = Math.max(Math.abs(r), .05), obim = o.obavij || 0, t = u * w / R;
      let x = Math.sin(t) * R * obim + u * w * (1 - obim), z = (Math.cos(t) * r) * obim + r * (1 - obim), y = h;
      const c = (o.cup || 0) * u * u * w; z -= Math.cos(a) * c; y += Math.sin(a) * c;
      y += (o.talas || 0) * Math.sin(u * 5 + o.i * 1.7) * v * v * w; y -= (o.brazda || 0) * (1 - Math.abs(u)) * w * v;
      red.push([x, y, z, (o.t0 ?? .55) + ((o.t1 ?? 1) - (o.t0 ?? .55)) * Math.pow(v, .8)]);
    }
    pt.push(red);
  }
  const c = Math.cos(o.ugao), s = Math.sin(o.ugao), dod = q => { p.push(q[0] * c + q[2] * s, q[1], q[2] * c - q[0] * s); b.push(q[3], q[3], q[3]); };
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const A = pt[j][i], B = pt[j][i + 1], C = pt[j + 1][i], D = pt[j + 1][i + 1]; [A, B, C, B, D, C].forEach(dod); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(b, 3));
  return T.mergeVertices ? T.mergeVertices(g) : g;
}
/* glatke normale: isti položaj = ista normala unutar latice */
function glatko(g) {
  g.computeVertexNormals(); const P = g.attributes.position, N = g.attributes.normal, m = new Map(), k = i => Math.round(P.getX(i) * 4000) + '_' + Math.round(P.getY(i) * 4000) + '_' + Math.round(P.getZ(i) * 4000);
  for (let i = 0; i < P.count; i++) { const q = k(i), e = m.get(q) || [0, 0, 0]; e[0] += N.getX(i); e[1] += N.getY(i); e[2] += N.getZ(i); m.set(q, e); }
  for (let i = 0; i < P.count; i++) { const e = m.get(k(i)), l = Math.hypot(...e) || 1; N.setXYZ(i, e[0] / l, e[1] / l, e[2] / l); } return g;
}
const prsten = (n, o, f = 0) => { const r = []; for (let i = 0; i < n; i++) r.push(glatko(latica({ ...o, i, ugao: (i + f) / n * PI * 2 + iz(-.08, .08), l: o.l * iz(.94, 1.06), a1: o.a1 + iz(-.08, .08) }))); return r; };
const obojen = (g, r, gg, b) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([r, gg, b], i * 3); g.setAttribute('color', new T.BufferAttribute(a, 3)); return g; };
const lopta = (r, d = 1) => new T.IcosahedronGeometry(r, d), cev = (a, b, r, r2 = r) => { const v = b.clone().sub(a), l = v.length(), g = new T.CylinderGeometry(r2, r, l, 5, 1, true); g.translate(0, l / 2, 0); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize())); g.translate(a.x, a.y, a.z); return g; };
const V = (x, y, z) => new T.Vector3(x, y, z);

/* svaki cvet: latice (boji ih izabrana boja) i ostalo (svoje boje). v = prečnik glave, z = koliko viri */
const CVET = {
  ruza: { v: .5, z: 0, f: () => [[...prsten(3, { l: .42, w: .17, a0: .12, a1: -.35, r: .05, obavij: 1, h: 0, t0: .35, t1: .72 }), ...prsten(4, { l: .43, w: .22, a0: .3, a1: -.2, r: .09, obavij: 1, t0: .35, t1: .82 }, .4), ...prsten(5, { l: .44, w: .25, a0: .55, a1: .05, r: .1, obavij: .9, t0: .4, t1: .9 }, .2), ...prsten(5, { l: .46, w: .28, a0: .75, a1: .75, r: .1, obavij: .7, p: 2.4, t0: .45 }, .6), ...prsten(6, { l: .5, w: .3, a0: .95, a1: 1.75, r: .09, obavij: .5, p: 3, t0: .5 }, .1)], casica(.13)] },
  bozur: { v: .62, z: 0, f: () => { const l = []; [[5, .1, -.5, .3], [7, .35, -.35, .36], [9, .6, -.1, .42], [10, .85, .3, .46]].forEach(([n, a, b, d], k) => l.push(...prsten(n, { l: d, w: .15, a0: a, a1: b, r: .03 + k * .03, cup: .25, talas: .35, nu: 5, t0: .55, t1: .86 + k * .05 }, k * .37))); l.push(...prsten(8, { l: .56, w: .27, a0: 1.05, a1: .85, r: .1, cup: .4, talas: .12, t0: .6 }, .2), ...prsten(8, { l: .58, w: .28, a0: 1.3, a1: 1.35, r: .1, cup: .3, talas: .12, t0: .6 }, .7)); return [l, casica(.14)]; } },
  ranunkulus: { v: .5, z: .02, f: () => { const l = []; for (let k = 0; k < 7; k++) l.push(...prsten(5 + k, { l: .2 + k * .042, w: .1 + k * .024, a0: .5 + k * .15, a1: -.75 + k * .2, r: .02 + k * .028, obavij: .9, nv: 4, nu: 3, t0: .5, t1: .68 + k * .05 }, k * .43)); return [l, [obojen(lopta(.055).translate(0, .15, 0), .35, .5, .16), ...casica(.12)]]; } },
  lala: { v: .42, z: .1, f: () => [[...prsten(3, { l: .62, w: .21, a0: .95, a1: -.42, r: .03, obavij: .85, p: .7, vrh: .9, nv: 7, t0: .55 }), ...prsten(3, { l: .62, w: .23, a0: 1.05, a1: -.34, r: .035, obavij: .85, p: .7, vrh: .9, nv: 7, t0: .5 }, .5)], []] },
  gerber: { v: .6, z: .04, f: () => [[...prsten(15, { l: .3, w: .045, a0: 1.05, a1: 1.3, r: .1, h: .07, nu: 2, nv: 3, vrh: .8, puno: .4, brazda: .3, t0: .5, t1: .85 }), ...prsten(21, { l: .47, w: .062, a0: 1.25, a1: 1.55, r: .1, h: .05, nu: 2, nv: 4, vrh: .78, puno: .4, brazda: .3, t0: .6 }, .5), ...prsten(21, { l: .5, w: .064, a0: 1.4, a1: 1.68, r: .1, h: .02, nu: 2, nv: 4, vrh: .78, puno: .4, brazda: .3, t0: .5, t1: .92 })], [obojen(new T.SphereGeometry(.15, 14, 6, 0, PI * 2, 0, PI / 2).scale(1, .5, 1).translate(0, .06, 0), .24, .12, .07), ...Array.from({ length: 26 }, (_, i) => obojen(lopta(.02, 0).translate(Math.cos(i / 26 * PI * 2) * .13, .11, Math.sin(i / 26 * PI * 2) * .13), .85, .66, .25)), ...casica(.13)]] },
  anemona: { v: .56, z: .03, f: () => [[...prsten(5, { l: .46, w: .24, a0: 1, a1: .95, r: .05, cup: .35, t0: .62 }), ...prsten(6, { l: .5, w: .25, a0: 1.2, a1: 1.25, r: .05, cup: .3, t0: .6 }, .5)], [obojen(lopta(.085, 2).translate(0, .1, 0), .07, .04, .12), ...Array.from({ length: 34 }, (_, i) => { const a = i * 2.4, r = .12 + (i % 3) * .022; return obojen(lopta(.016, 0).translate(Math.cos(a) * r, .11 - (i % 3) * .01, Math.sin(a) * r), .09, .05, .16); })]] },
  hortenzija: { v: .72, z: 0, f: () => { const l = []; for (let i = 0; i < 62; i++) { const y = 1 - i / 61 * 1.35, r = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996, d = V(Math.cos(a) * r, y, Math.sin(a) * r).normalize(), q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d), t = iz(.78, 1.04); for (let k = 0; k < 4; k++) { const g = latica({ l: .14, w: .068, a0: 1.2, a1: 1.45, r: .008, nu: 2, nv: 3, vrh: .84, i: k, ugao: k * PI / 2 + i, t0: .72 * t, t1: t }); g.applyQuaternion(q); g.translate(d.x * .33, d.y * .3 + .2, d.z * .33); l.push(glatko(g)); } } return [l, casica(.15)]; } },
  ljiljan: { v: .68, z: .1, f: () => [[...prsten(3, { l: .72, w: .13, a0: .35, a1: 2.05, r: .04, cup: .35, p: 1.7, vrh: .92, nv: 8, t0: .72 }), ...prsten(3, { l: .7, w: .17, a0: .3, a1: 1.95, r: .035, cup: .3, p: 1.7, vrh: .9, nv: 8, t0: .72, talas: .1 }, .5)], Array.from({ length: 6 }, (_, i) => { const a = i / 6 * PI * 2, k = V(Math.cos(a) * .16, .52, Math.sin(a) * .16); return [obojen(cev(V(0, .05, 0), k, .008), .62, .74, .4), obojen(new T.CapsuleGeometry(.018, .06, 2, 6).rotateZ(PI / 2).rotateY(-a).translate(k.x, k.y, k.z), .5, .17, .05)]; }).flat()] },
  gipsofila: { v: .34, z: .16, f: () => { const l = [], o = []; for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .08 + (i % 3) * .07, k = V(Math.cos(a) * r, .22 + iz(-.05, .1), Math.sin(a) * r); o.push(obojen(cev(V(0, -.2, 0), k, .006), .42, .55, .3)); for (let j = 0; j < 4; j++) { const p = k.clone().add(V(iz(-.09, .09), iz(-.02, .1), iz(-.09, .09))); o.push(obojen(cev(k, p, .004), .42, .55, .3)); l.push(obojen(lopta(iz(.022, .034), 0).translate(p.x, p.y, p.z), 1, 1, 1)); } } return [l, o]; } },
  eukaliptus: { v: .3, z: .26, f: () => { const l = [], o = [obojen(cev(V(0, -.5, 0), V(.05, .5, 0), .014, .006), .4, .32, .2)]; for (let i = 0; i < 9; i++) { const h = -.3 + i * .095, m = .16 - i * .009; for (const s of [0, PI]) { const g = latica({ l: m * 1.25, w: m * .55, a0: 1, a1: 1.35, r: .015, cup: .25, nu: 3, nv: 4, vrh: .86, puno: .55, i, ugao: i * 1.57 + s + iz(-.2, .2), t0: .75, t1: iz(.9, 1.05) }); g.translate(.05 * (h + .5), h, 0); l.push(glatko(g)); } } return [l, o]; } }
};
function casica(r) { return [0, 1, 2, 3, 4].map(i => { const g = glatko(latica({ l: .2, w: .05, a0: 1.6, a1: 1.25, r: .02, h: -.03, nu: 2, nv: 3, i, ugao: i * PI * 2 / 5 })); return obojen(g, .3, .46, .2); }).concat(obojen(lopta(r * .55, 1).scale(1, .8, 1).translate(0, -.04, 0), .3, .46, .2)); }
const ZELENO = new T.Color(0x5d7f3c);

const scena = new T.Scene(), kam = new T.PerspectiveCamera(26, 1, 1, 60), crtac = new T.WebGLRenderer({ canvas: platno, antialias: true, alpha: true, powerPreference: 'low-power' });
crtac.outputColorSpace = T.SRGBColorSpace; crtac.shadowMap.enabled = true; crtac.shadowMap.type = T.PCFShadowMap; crtac.shadowMap.autoUpdate = false;
const sunce = new T.DirectionalLight(0xfff6ec, 3); sunce.position.set(-4, 9, 6); sunce.castShadow = true; sunce.shadow.mapSize.set(1024, 1024); sunce.shadow.normalBias = .03; sunce.shadow.bias = -.001; Object.assign(sunce.shadow.camera, { left: -3.4, right: 3.4, top: 3.4, bottom: -3.4, near: 1, far: 22 });
scena.add(new T.HemisphereLight(0xffffff, 0xf0d2d8, 2.75), sunce);
const cel = new T.Group(); scena.add(cel);
const mat = c => new T.MeshLambertMaterial({ color: c, vertexColors: true, side: T.DoubleSide });
const spremi = {}; /* oblik svakog cveta pravi se tek kad zatreba */
const oblik = k => spremi[k] || (spremi[k] = (() => { const [l, o] = CVET[k].f(), c = a => { a = a.map(g => { g = g.index ? g.toNonIndexed() : g; for (const q of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(q)) g.deleteAttribute(q); return g; }); return a.length ? T.mergeGeometries(a) : null; }; return { l: c(l), o: c(o) }; })());

const HARTIJA = { krem: 0xf0e4d2, roze: 0xe9b9c4, natron: 0xb98d5f, crna: 0x2b2427 };
let sastav = {}, hartija = 'krem', ulaz = [];
function hartijaG(R, h) { /* levak od hartije sa preklopom i talasastom ivicom */
  const p = [], n = 60, m = 8, q = []; for (let j = 0; j <= m; j++) { const r = []; for (let i = 0; i <= n; i++) { const a = i / n * (PI * 2 + .7), v = j / m, z = 1 + Math.sin(a * 9) * .035 * v + Math.sin(a * 4 + 1) * .05 * v * v, R1 = (.13 + (R - .13) * Math.pow(v, .82)) * z + i / n * .05; r.push([Math.cos(a) * R1, -h + h * v * (1 + .07 * Math.sin(a * 3) * v + .05 * Math.sin(a * 7) * v), Math.sin(a) * R1]); } q.push(r); }
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const A = q[j][i], B = q[j][i + 1], C = q[j + 1][i], D = q[j + 1][i + 1]; p.push(...A, ...C, ...B, ...B, ...C, ...D); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g;
}
function traka(y) { /* mašna */
  const l = [new T.TorusGeometry(.17, .045, 8, 22).rotateX(PI / 2).scale(1, 1.6, 1)]; for (const s of [-1, 1]) { l.push(new T.TorusGeometry(.17, .035, 6, 18).scale(1.25, .62, 1.7).rotateZ(s * .35).translate(s * .22, .02, .2)); l.push(new T.BoxGeometry(.075, .62, .014).translate(0, -.33, 0).rotateZ(s * .32).translate(s * .04, -.02, .22)); } l.push(new T.SphereGeometry(.06, 10, 8).translate(0, .01, .23));
  const g = T.mergeGeometries(l.map(x => { x = x.toNonIndexed(); x.deleteAttribute('uv'); return x; })); g.translate(0, y, 0); return g;
}
const mPapir = new T.MeshLambertMaterial({ color: HARTIJA.krem, side: T.DoubleSide }), mTraka = new T.MeshLambertMaterial({ color: 0x8c1240 }), mStab = new T.MeshLambertMaterial({ color: ZELENO });

function slozi() {
  while (cel.children.length) { const c = cel.children.pop(); if (c.dispose) c.dispose(); if (c.userData.svoje) c.geometry.dispose(); } cel.children.length = 0; zrno = 11;
  const glave = [], sporo = []; for (const k in sastav) for (let i = 0; i < sastav[k].n; i++) (k === 'gipsofila' || k === 'eukaliptus' ? sporo : glave).push(k);
  /* cvetovi iste vrste ne stoje jedan do drugog: ređaju se naizmenično */
  const po = {}; glave.forEach(k => (po[k] = po[k] || []).push(k)); const vr = Object.values(po).map(a => a.map((k, i) => [k, (i + .5) / a.length + CVET[k].v * .01])).flat().sort((a, b) => a[1] - b[1]).map(a => a[0]);
  const n = vr.length, A = Math.max(.001, vr.reduce((s, k) => s + CVET[k].v ** 2, 0)), Rk = Math.max(.42, Math.sqrt(A) * .62), VEZ = V(0, -1.75, 0), mesta = {};
  const dod = (k, p, d, s) => (mesta[k] = mesta[k] || []).push([p, d, s]);
  const naKupoli = (t, a, izd) => { const te = t * 1.12, R = Rk / Math.sin(1.12), y = Math.cos(te) * R - Math.cos(1.12) * R; const p = V(Math.sin(te) * Math.cos(a) * R, y, Math.sin(te) * Math.sin(a) * R), d = p.clone().sub(V(0, -1.5 - Rk * .2, 0)).normalize(); d.lerp(p.clone().setY(p.y + .55).normalize(), .45).normalize(); return [p.addScaledVector(d, izd), d]; };
  const ost = {}; vr.forEach(k => { ost[k] = (ost[k] || 0) + 1; }); const uk = { ...ost }, stoje = [];
  for (let i = 0; i < n; i++) { /* na svako mesto ide vrsta koje ima najviše preostalo, a u blizini je nema */
    const te = n === 1 ? 0 : Math.sqrt((i + .35) / n), a = i * 2.39996, q = naKupoli(te, a, 0)[0];
    const k = Object.keys(ost).filter(k => ost[k]).map(k => [k, ost[k] / uk[k] * .5 - stoje.reduce((s, [j, p]) => s + (j === k ? Math.exp(-(p.distanceTo(q) ** 2) / .5) : 0), 0)]).sort((x, y) => y[1] - x[1])[0][0];
    ost[k]--; stoje.push([k, q]); const [p, d] = naKupoli(te, a, CVET[k].z + iz(-.03, .05)); dod(k, p, d, iz(.92, 1.06)); }
  sporo.forEach((k, i) => { const e = k === 'eukaliptus', [p, d] = naKupoli(n ? (e ? 1.02 : Math.sqrt((i + .6) / sporo.length) * .98) : Math.sqrt((i + .4) / sporo.length), i * 2.39996 + (e ? .5 : 1.3), e ? .1 : .14); dod(k, p, d, iz(.95, 1.2)); });
  const o = new T.Object3D(), st = [];
  for (const k in mesta) { const G = oblik(k), M = mesta[k]; for (const [g, c] of [[G.l, sastav[k].b], [G.o, '#ffffff']]) { if (!g) continue; const m = new T.InstancedMesh(g, mat(c), M.length); M.forEach(([p, d, s], i) => { o.position.copy(p); o.quaternion.setFromUnitVectors(V(0, 1, 0), d); o.rotateY(i * 1.9); o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = m.receiveShadow = true; m.userData.cvet = k; cel.add(m); }
    for (const [p, d] of M) { const a = Math.atan2(p.z, p.x), kraj = V(-Math.cos(a) * iz(.03, .24), -2.75 + iz(-.1, .1), -Math.sin(a) * iz(.03, .24)); st.push(cev(p.clone().addScaledVector(d, -.03), VEZ.clone().add(V(Math.cos(a) * .05, 0, Math.sin(a) * .05)), .02), cev(VEZ, kraj, .021)); } }
  if (st.length) { const m = new T.Mesh(T.mergeGeometries(st), mStab); m.castShadow = true; m.userData.svoje = 1; cel.add(m); }
  if (n + sporo.length) { const h = new T.Mesh(hartijaG(Rk * 1.2 + .12, 1.75), mPapir); h.position.y = -.08; h.castShadow = h.receiveShadow = true; h.userData.svoje = 1; const t = new T.Mesh(traka(-1.72), mTraka); t.castShadow = true; t.userData.svoje = 1; t.scale.setScalar(1.05); cel.add(h, t); }
  mPapir.color.setHex(HARTIJA[hartija]); cilj.R = Rk; crtac.shadowMap.needsUpdate = true; kreni();
}

let ugao = .5, nagib = .42, Rs = 1, W = 0, H = 0, traje = false, skok = 0; const cilj = { u: .5, n: .42, R: 1 };
function korak(t) { let jos = false; const p = (a, b, k = .13) => { const d = b - a; if (Math.abs(d) < .0008) return b; jos = true; return a + d * k; }; ugao = p(ugao, cilj.u); nagib = p(nagib, cilj.n); Rs = p(Rs, cilj.R);
  if (skok) { const k = Math.min(1, (t - skok) / 420); cel.scale.setScalar(1 + Math.sin(k * PI) * .035); if (k < 1) jos = true; else { skok = 0; cel.scale.setScalar(1); } }
  const vis = 3.3 + Rs * 1.15, sir = Rs * 2.9 + .5, tan = Math.tan(13 * PI / 180), R = Math.max(vis / 2 / tan, sir / 2 / tan / kam.aspect) * 1.06 + Rs * .5, cy = -1.1 + Rs * .3; kam.position.set(Math.sin(ugao) * Math.cos(nagib) * R, cy + Math.sin(nagib) * R, Math.cos(ugao) * Math.cos(nagib) * R); kam.lookAt(0, cy, 0); crtac.render(scena, kam); traje = jos; if (jos) requestAnimationFrame(korak); }
const kreni = () => { if (!traje && W) { traje = true; requestAnimationFrame(korak); } };
new ResizeObserver(() => { const r = platno.parentElement.getBoundingClientRect(); if (!r.width || !r.height) return; W = r.width; H = r.height; crtac.setPixelRatio(Math.min(devicePixelRatio, 1.75)); crtac.setSize(W, H, false); kam.aspect = W / H; kam.updateProjectionMatrix(); kreni(); }).observe(platno.parentElement);
let hvat = null; platno.addEventListener('pointerdown', e => { hvat = [e.clientX, e.clientY]; platno.setPointerCapture(e.pointerId); });
platno.addEventListener('pointermove', e => { if (!hvat) return; cilj.u -= (e.clientX - hvat[0]) * .008; if (e.pointerType === 'mouse') cilj.n = Math.max(.02, Math.min(1.35, cilj.n + (e.clientY - hvat[1]) * .005)); hvat = [e.clientX, e.clientY]; kreni(); });
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) platno.addEventListener(n, () => { hvat = null; });
kut.querySelectorAll('[data-okreni]').forEach(b => b.addEventListener('click', () => { cilj.u += +b.dataset.okreni; kreni(); }));
kut.querySelectorAll('[data-pogled]').forEach(b => b.addEventListener('click', () => { const g = cilj.n < .9; cilj.n = g ? 1.35 : .42; kreni(); }));

/* izbor: broj, boja, hartija, gotovi sastavi */
const redovi = [...kut.querySelectorAll('[data-cvet]')], zbir = kut.querySelector('[data-zbir]'), MAX = 45;
const citaj = () => { sastav = {}; let u = 0; redovi.forEach(r => { const n = +r.querySelector('output').textContent, b = r.querySelector('input:checked'); u += n; r.classList.toggle('ima', n > 0); r.querySelector('[data-k="-1"]').disabled = !n; if (n) sastav[r.dataset.cvet] = { n, b: b.value, i: b.dataset.sr || '' }; });
  hartija = kut.querySelector('[name=hartija]:checked').value; zbir.textContent = u; redovi.forEach(r => { r.querySelector('[data-k="1"]').disabled = u >= MAX; }); const d = document.querySelector('[data-u-korpu]'); d.disabled = !u; d.classList.remove('jeste'); kut.classList.toggle('prazno', !u);
  if (!MIRNO) skok = performance.now(); slozi(); };
const postavi = s => { redovi.forEach(r => { const [n, b] = (s[r.dataset.cvet] || '0').split(':'); r.querySelector('output').textContent = n; if (b) r.querySelectorAll('input')[+b].checked = true; }); citaj(); };
redovi.forEach(r => { r.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { const o = r.querySelector('output'); o.textContent = Math.max(0, +o.textContent + +b.dataset.k); citaj(); })); });
kut.addEventListener('change', citaj);
kut.querySelectorAll('[data-sastav]').forEach(b => b.addEventListener('click', () => postavi(JSON.parse(b.dataset.sastav))));
document.querySelector('[data-u-korpu]').addEventListener('click', e => { const l = {}; for (const k in sastav) l[k] = [sastav[k].n, sastav[k].i]; let K = {}; try { K = JSON.parse(localStorage.getItem('botanika-korpa')) || {}; } catch (x) { } K.moj = { c: l, h: hartija }; try { K.slika = crtaj(); localStorage.setItem('botanika-korpa', JSON.stringify(K)); } catch (x) { } e.currentTarget.classList.add('jeste'); dispatchEvent(new Event('korpa')); });
/* mala slika buketa za porudžbinu */
const crtaj = () => { crtac.render(scena, kam); const m = document.createElement('canvas'), v = 360, s = Math.min(platno.width, platno.height); m.width = m.height = v; const x = m.getContext('2d'); x.fillStyle = '#f5edef'; x.fillRect(0, 0, v, v); x.drawImage(platno, (platno.width - s) / 2, (platno.height - s) / 2, s, s, 0, 0, v, v); return m.toDataURL('image/jpeg', .82); };
{ const q = new URLSearchParams(location.search).get('cvet'); if (CVET[q]) postavi({ [q]: '7', ...(q === 'eukaliptus' || q === 'gipsofila' ? { ranunkulus: '7' } : { eukaliptus: '4' }) }); else { let m; try { m = JSON.parse(localStorage.getItem('botanika-korpa')).moj; } catch (x) { } /* buket iz korpe se nastavlja tamo gde je stao */
    if (m) { const h = kut.querySelector(`[name=hartija][value="${m.h}"]`); if (h) h.checked = true; const s = {}; redovi.forEach(r => { const x = m.c[r.dataset.cvet]; if (x) s[r.dataset.cvet] = x[0] + ':' + Math.max(0, [...r.querySelectorAll('input')].findIndex(i => i.dataset.sr === x[1])); }); postavi(s); } else postavi(JSON.parse(kut.querySelector('[data-sastav]').dataset.sastav)); } }
kut.classList.add('spremno'); window.__slika = crtaj;
