/* 3D prikaz imanja. Crta se samo kad se nešto pomeri, pa radi i bez grafičke kartice. */
import * as T from '../../js/tri-d.js';
const G = T.mergeGeometries;
const kut = document.querySelector('[data-imanje]'), platno = kut.querySelector('canvas'), MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* pseudo-slučajni brojevi, da imanje uvek izgleda isto */
let zrno = 7; const rnd = () => (zrno = (zrno * 16807) % 2147483647) / 2147483647, iz = (a, b) => a + rnd() * (b - a);

const DOBA = {
  leto: { trava: 0x6f9440, brdo: 0x4f7a35, crep: 0xa8482c, sindra: 0x6d6257, voda: 0x3fb3c0, list: [0x4c7a2a, 0x6b9a35, 0x3f6b28, 0x86ad43], gustina: 1, nebo: 0xffffff, sunce: 0xfff0cf },
  jesen: { trava: 0x9a9446, brdo: 0x8a7a34, crep: 0xa8482c, sindra: 0x6d6257, voda: 0x3a9ba6, list: [0xc8691f, 0xe0942c, 0xa94a1c, 0xd9ad3a], gustina: .92, nebo: 0xfff0e0, sunce: 0xffd9a0 },
  zima: { trava: 0xc9d4da, brdo: 0xb9c8cf, crep: 0xc9cfd2, sindra: 0xc3cbd0, voda: 0x9fc3cf, list: [0xf2f6f8, 0xffffff, 0xdfe8ec, 0xeef3f5], gustina: .16, nebo: 0xe8f1ff, sunce: 0xf3f4ff }
};

const visina = (x, z) => { const r = Math.hypot(x, z), rub = T.MathUtils.smoothstep(r, 11.5, 17); return rub * (1.1 + Math.sin(x * .42 + 1) * .7 + Math.cos(z * .5 - x * .2) * .6) * (z < 4 ? 1 : .25); };
const scena = new T.Scene(), kam = new T.PerspectiveCamera(30, 1, 1, 120);
const crtac = new T.WebGLRenderer({ canvas: platno, antialias: true, alpha: true, powerPreference: 'low-power' });
crtac.outputColorSpace = T.SRGBColorSpace; crtac.shadowMap.enabled = true; crtac.shadowMap.type = T.PCFShadowMap; crtac.shadowMap.autoUpdate = false;
const nebo = new T.HemisphereLight(0xffffff, 0x8a8a5a, 1.9), sunce = new T.DirectionalLight(0xffffff, 3.1);
sunce.position.set(-14, 19, 11); sunce.castShadow = true; sunce.shadow.mapSize.set(1536, 1536); sunce.shadow.bias = -.0012; sunce.shadow.normalBias = .04;
Object.assign(sunce.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 1, far: 60 }); scena.add(nebo, sunce);

const mat = (b) => new T.MeshLambertMaterial({ color: b, flatShading: true });
const M = { zid: mat(0xf3efe6), crep: mat(0xa8482c), drvo: mat(0x8c5a30), tamno: mat(0x54361f), sindra: mat(0x6d6257), staklo: mat(0x33474f), kamen: mat(0xa9a497), sljunak: mat(0xcabfa6), voda: mat(0x3fb3c0), paluba: mat(0xb57b45), crveno: mat(0xc7462c), plavo: mat(0x2f6fa8), gvozdje: mat(0x3a3f42), kora: mat(0x4d3b2b), trava: mat(0x6f9440), brdo: mat(0x4f7a35), zemlja: mat(0x6a4a30), zuto: mat(0xe3b23a) };
const deo = {}; /* sve što ima isti materijal spaja se u jedan predmet */
const dodaj = (m, g, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) => { g = g.index ? g.toNonIndexed() : g; g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), new T.Vector3(1, 1, 1))); (deo[m] = deo[m] || []).push(g); };
const kutija = (w, h, d) => new T.BoxGeometry(w, h, d), valjak = (a, b, h, n = 8) => new T.CylinderGeometry(a, b, h, n);
/* grupa: pomera i okreće sve što se u njoj doda */
const kod = (x, z, ry, f) => { const c = Math.cos(ry), s = Math.sin(ry), y0 = visina(x, z); f((m, g, px = 0, py = 0, pz = 0, r = 0, rx = 0, rz = 0) => { g = g.index ? g.toNonIndexed() : g; g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, r, rz, 'YXZ'))); dodaj(m, g, x + px * c + pz * s, y0 + py, z - px * s + pz * c, ry); }); };
const krovG = (w, h, d) => { const o = new T.Shape(); o.moveTo(-w / 2, 0); o.lineTo(0, h); o.lineTo(w / 2, 0); o.lineTo(-w / 2, 0); const g = new T.ExtrudeGeometry(o, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };

/* zemljište */
{ const g = new T.CircleGeometry(17, 72); const n = [], P = 18, K = 72; /* prstenovi, da brda imaju oblik */
  for (let i = 0; i < P; i++) for (let j = 0; j < K; j++) { const q = (i, j) => { const r = 17 * i / P, a = j / K * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r; return [x, visina(x, z), z]; }; n.push(...q(i, j), ...q(i + 1, j + 1), ...q(i + 1, j)); if (i) n.push(...q(i, j), ...q(i, j + 1), ...q(i + 1, j + 1)); }
  g.dispose(); const t = new T.BufferGeometry(); t.setAttribute('position', new T.Float32BufferAttribute(n, 3)); t.computeVertexNormals(); const m = new T.Mesh(t, M.trava); m.receiveShadow = true; scena.add(m);
  const r = []; for (let j = 0; j < K; j++) { const q = (j, y) => { const a = j / K * Math.PI * 2, x = Math.cos(a) * 17, z = Math.sin(a) * 17; return [x * (y ? .93 : 1), y || visina(x, z), z * (y ? .93 : 1)]; }; r.push(...q(j, 0), ...q(j + 1, 0), ...q(j, -1.5), ...q(j + 1, 0), ...q(j + 1, -1.5), ...q(j, -1.5)); }
  const s = new T.BufferGeometry(); s.setAttribute('position', new T.Float32BufferAttribute(r, 3)); s.computeVertexNormals(); scena.add(new T.Mesh(s, new T.MeshLambertMaterial({ color: 0x6a4a30, side: T.DoubleSide }))); }

/* dve kuće */
const kuca = (x, z, ry, s) => kod(x, z, ry, d => {
  const w = 3.6 * s, b = 4.8 * s; d('kamen', kutija(w + .1, .5, b + .1), 0, .25, 0); d('zid', kutija(w, 2.6, b), 0, 1.7, 0); d('zid', krovG(w, 1.7 * s, b - .02), 0, 3, 0);
  for (const k of [-1, 1]) { const a = Math.atan2(1.7 * s, w / 2), l = Math.hypot(1.7 * s, w / 2) + .55; d('crep', kutija(l, .16, b + .8), k * (w / 4 + .12), 3 + .85 * s - .02, 0, 0, 0, -k * a);
    for (const c of [-1.5, 0, 1.5]) d('staklo', kutija(.06, .85, .75), k * w / 2, 1.9, c * s); }
  d('staklo', kutija(.75, .85, .06), -.95 * s, 1.9, b / 2); d('tamno', kutija(.85, 1.6, .08), .75 * s, 1.25, b / 2); d('staklo', kutija(.7, .7, .06), 0, 3.6, b / 2);
  d('kamen', kutija(.5, 1.5, .5), .9 * s, 4.5, -1.2 * s); d('paluba', kutija(w, .14, 1.5), 0, .45, b / 2 + .75); for (const k of [-1, 1]) d('drvo', kutija(.14, 2.1, .14), k * (w / 2 - .15), 1.5, b / 2 + 1.35); d('crep', kutija(w + .3, .12, 1.9), 0, 2.62, b / 2 + .8, 0, .16);
});
kuca(-6.4, -4.6, .5, 1.05); kuca(-.6, -7.6, 0, 1);
/* brvnara */
kod(6.4, -5.2, -.55, d => { const w = 3.8, b = 4.4;
  d('kamen', kutija(w + .3, .6, b + .3), 0, .3, 0);
  for (let i = 0; i < 9; i++) { const y = .72 + i * .25; for (const k of [-1, 1]) { d('drvo', valjak(.14, .14, b + .5, 7), k * w / 2, y, 0, 0, Math.PI / 2); d('drvo', valjak(.14, .14, w + .5, 7), 0, y + .12, k * b / 2, Math.PI / 2, 0, Math.PI / 2); } }
  d('tamno', krovG(w, 2, b - .1), 0, 2.95, 0); for (const k of [-1, 1]) d('sindra', kutija(3.35, .16, b + 1.1), k * 1.22, 3.72, 0, 0, 0, -k * .81);
  for (const k of [-1, 1]) { d('tamno', kutija(.8, 1.5, .16), k * 1.1, 1.35, b / 2 + .12); d('staklo', kutija(.5, .6, .16), k * .3, 1.85, b / 2 + .12); d('staklo', kutija(.16, .7, .7), k * (w / 2 + .12), 1.8, .6); }
  d('paluba', kutija(w, .14, 1.4), 0, .6, b / 2 + .7); for (const k of [-1, 0, 1]) d('drvo', valjak(.09, .09, 2.2, 7), k * 1.75, 1.7, b / 2 + 1.25); d('drvo', kutija(w, .1, .08), 0, 1.3, b / 2 + 1.25); d('kamen', kutija(.45, 1.3, .45), -.8, 4.5, -1); });
/* bazen */
kod(1.6, 1.2, .12, d => { d('paluba', kutija(6.4, .24, 4.3), 0, .1, 0); d('kamen', kutija(5, .1, 2.9), 0, .24, 0); d('voda', kutija(4.7, .12, 2.6), 0, .26, 0);
  for (const x of [-2.2, -.9, .4]) { d('zid', kutija(.62, .1, 1.05), x, .42, -1.78, Math.PI / 2); d('zid', kutija(.1, .5, .62), x - .52, .6, -1.78, 0, 0, .5); }
  for (const x of [1.3, 1.7]) { d('gvozdje', valjak(.035, .035, .8, 6), x, .6, 1.5); } d('drvo', valjak(.05, .05, 2, 6), 2.6, 1.2, -1.7); d('crveno', new T.ConeGeometry(1.05, .55, 10), 2.6, 2.3, -1.7); });
/* sauna */
kod(-7.2, 1.6, .9, d => { const v = valjak(1.05, 1.05, 2.7, 18); d('paluba', v, 0, 1.2, 0, 0, Math.PI / 2); for (const k of [-1.05, 0, 1.05]) d('gvozdje', valjak(1.075, 1.075, .1, 18), 0, 1.2, k, 0, Math.PI / 2); d('tamno', kutija(.66, 1.3, .08), 0, 1.05, 1.36); d('staklo', kutija(.34, .5, .1), 0, 1.35, 1.37); d('gvozdje', valjak(.09, .09, 1.1, 8), .3, 2.6, -.8); for (const k of [-.8, .8]) d('tamno', kutija(1.6, .3, .25), 0, .15, k); });
/* dva igrališta */
const igra = (x, z, ry, boja) => kod(x, z, ry, d => { d('sljunak', valjak(1.9, 1.9, .08, 20), 0, .05, 0); for (const a of [-.5, .5]) for (const c of [-.5, .5]) d('drvo', kutija(.12, 2, .12), a - .7, 1, c); d('drvo', kutija(1.15, .1, 1.15), -.7, 1.05, 0); d(boja, new T.ConeGeometry(.95, .8, 4), -.7, 2.4, 0, Math.PI / 4); d('zuto', kutija(1.6, .07, .5), .45, .58, 0, 0, 0, -.68);
  for (const c of [-1.35, 1.35]) for (const k of [-1, 1]) d('drvo', kutija(.09, 1.95, .09), .2 + c * .0 + (c < 0 ? -1.4 : 1.4), .9, 1.35 + k * .36, 0, -k * .38); d('drvo', kutija(2.9, .1, .1), .2, 1.8, 1.35); for (const c of [-.55, .85]) { d(boja, kutija(.5, .06, .22), c, .55, 1.35); for (const k of [-.2, .2]) d('gvozdje', kutija(.025, 1.25, .025), c + k, 1.17, 1.35); } });
igra(-3.2, 6.6, .35, 'crveno'); igra(9.3, .3, -1.1, 'plavo');
/* boćanje */
kod(4.8, 7.4, -.35, d => { d('sljunak', kutija(5.4, .08, 1.9), 0, .05, 0); for (const k of [-1, 1]) { d('drvo', kutija(5.6, .22, .14), 0, .11, k * 1); d('drvo', kutija(.14, .22, 2), k * 2.75, .11, 0); } for (const [a, c] of [[1.3, .2], [1.7, -.3], [.6, .4], [-1.9, 0]]) d('gvozdje', new T.IcosahedronGeometry(.15, 1), a, .23, c); d('zuto', new T.IcosahedronGeometry(.09, 1), 1.5, .17, .1); });
/* bicikli */
kod(-8.6, 6, 1.1, d => { d('drvo', kutija(2.6, .1, .12), 0, .75, 0); for (const k of [-1.2, 1.2]) d('drvo', kutija(.1, .75, .1), k, .37, 0); [-.8, 0, .8].forEach((x, i) => { for (const c of [-.42, .42]) d('gvozdje', new T.TorusGeometry(.32, .035, 6, 16), x, .36, .35 + c, Math.PI / 2); const m = ['crveno', 'plavo', 'zuto'][i]; d(m, kutija(.05, .05, .75), x, .68, .38); d(m, kutija(.05, .5, .05), x, .55, .15, 0, .3); d('gvozdje', kutija(.42, .04, .04), x, .95, .7); d('tamno', kutija(.14, .06, .26), x, .86, .08); }); });
/* staza i ograda */
{ const st = (t) => { for (let i = 0; i <= 26; i++) { const p = t.getPoint(i / 26); dodaj('sljunak', valjak(iz(.42, .56), iz(.42, .56), .07, 7), p.x + iz(-.08, .08), visina(p.x, p.z) + .035, p.z, iz(0, 3)); } }, k = (...a) => new T.CatmullRomCurve3(a.map(([x, z]) => new T.Vector3(x, 0, z)));
  st(k([-4.2, 16], [-5.6, 10], [-3.2, 3.4], [-3.6, -1.2], [-5, -2])); st(k([-3.3, -.6], [-1.6, -2.4], [-.6, -4])); st(k([-1.6, -2.4], [2.2, -2.6], [4.8, -2.8]));
  for (let i = 0; i < 46; i++) { const a = 2.02 + i / 45 * 5.4, x = Math.cos(a) * 15.6, z = Math.sin(a) * 15.6, y = visina(x, z); dodaj('drvo', kutija(.13, 1, .13), x, y + .5, z, -a); if (i < 45) { const b = 2.02 + (i + 1) / 45 * 5.4, x2 = Math.cos(b) * 15.6, z2 = Math.sin(b) * 15.6, y2 = visina(x2, z2), l = Math.hypot(x2 - x, z2 - z, y2 - y); for (const h of [.42, .8]) dodaj('drvo', kutija(l, .08, .06), (x + x2) / 2, (y + y2) / 2 + h, (z + z2) / 2, Math.atan2(-(z2 - z), x2 - x), 0, Math.atan2(y2 - y, Math.hypot(x2 - x, z2 - z))); } } }

/* tri hrasta: grane se račvaju, na krajevima je lišće */
const lisce = [];
const grana = (od, smer, duz, deb, dub) => {
  const kraj = od.clone().addScaledVector(smer, duz), g = new T.CylinderGeometry(deb * .68, deb, duz, dub > 2 ? 9 : 5); g.translate(0, duz / 2, 0); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), smer)); g.translate(od.x, od.y, od.z); (deo.kora = deo.kora || []).push(g.toNonIndexed());
  if (dub <= 1) { for (let i = 0; i < 3; i++) lisce.push([kraj.clone().add(new T.Vector3(iz(-.55, .55), iz(-.3, .5), iz(-.55, .55))), iz(.45, .85)]); if (!dub) return; }
  const n = dub > 2 ? 5 : 3, a0 = iz(0, 6); for (let i = 0; i < n; i++) { const a = a0 + i / n * Math.PI * 2 + iz(-.3, .3), s = new T.Vector3(Math.cos(a), iz(.35, .95), Math.sin(a)).normalize(); s.lerp(smer, dub > 2 ? .22 : .35).normalize(); s.y = Math.max(s.y, .04); grana(kraj, s.normalize(), duz * iz(.62, .84), deb * .6, dub - 1); }
};
for (const [x, z, v] of [[-2.3, -2.2, 1], [10.6, -8.2, .92], [-11.2, -1.8, .95]].slice(0, 3)) grana(new T.Vector3(x, visina(x, z) - .1, z), new T.Vector3(iz(-.05, .05), 1, iz(-.05, .05)).normalize(), 1.9 * v, .42 * v, 3);
for (const k in deo) { const m = new T.Mesh(G(deo[k].map(g => { for (const a of Object.keys(g.attributes)) if (a !== 'position' && a !== 'normal') g.deleteAttribute(a); return g; })), M[k]); m.castShadow = m.receiveShadow = true; scena.add(m); }
const list = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), new T.MeshLambertMaterial({ flatShading: true }), lisce.length); list.castShadow = list.receiveShadow = true; scena.add(list);
const slucaj = lisce.map(() => [rnd(), rnd(), iz(0, 6), iz(.75, 1.05)]);
/* udaljena šuma na brdima */
const suma = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), M.brdo, 70); { const o = new T.Object3D(); let i = 0; while (i < 70) { const a = iz(3.35, 6.1), r = iz(13, 16.6), x = Math.cos(a) * r, z = Math.sin(a) * r, s = iz(.45, 1); if (Math.hypot(x - 10.6, z + 8.2) < 2.6 && s > .6) continue; o.position.set(x, visina(x, z) + s * .6, z); o.scale.set(s, s * 1.15, s); o.rotation.y = iz(0, 6); o.updateMatrix(); suma.setMatrixAt(i++, o.matrix); } suma.castShadow = true; scena.add(suma); }

/* godišnje doba: boje i lišće prelaze jedno u drugo */
const sad = { trava: new T.Color(DOBA.leto.trava), brdo: new T.Color(DOBA.leto.brdo), crep: new T.Color(DOBA.leto.crep), sindra: new T.Color(DOBA.leto.sindra), voda: new T.Color(DOBA.leto.voda), nebo: new T.Color(DOBA.leto.nebo), sunce: new T.Color(DOBA.leto.sunce), g: 1, list: DOBA.leto.list.map(c => new T.Color(c)) };
const boja = new T.Color(), pom = new T.Object3D();
const oboji = () => { M.trava.color.copy(sad.trava); for (const q of ['brdo', 'crep', 'sindra', 'voda']) M[q].color.copy(sad[q]); nebo.color.copy(sad.nebo); sunce.color.copy(sad.sunce);
  lisce.forEach(([p, r], i) => { const [a, b, u, v] = slucaj[i], s = r * v * Math.max(0, Math.min(1, (sad.g - a) * 7 + .001)) || .0001; pom.position.copy(p); pom.scale.set(s, s * .82, s); pom.rotation.set(u, u * 2, 0); pom.updateMatrix(); list.setMatrixAt(i, pom.matrix); list.setColorAt(i, boja.copy(sad.list[Math.floor(b * 4)])); }); list.instanceMatrix.needsUpdate = true; list.instanceColor.needsUpdate = true; crtac.shadowMap.needsUpdate = true; };

/* kamera, prevlačenje i oznake */
let ugao = .42, nagib = .5, cilj = { u: ugao, n: nagib, d: 1, x: 0, z: 0 }, dalj = 1, sx = 0, sz = 0, W = 0, H = 0, traje = false, doba = null, t0 = 0;
const oznake = [...kut.querySelectorAll('[data-gde]')].map(e => { const [x, z, y] = e.dataset.gde.split(',').map(Number); return { e, p: new T.Vector3(x, visina(x, z) + y, z) }; }), v = new T.Vector3();
const slikaj = () => { const R = (W / H < 1 ? 74 : W / H < 1.4 ? 54 : W / H < 1.9 ? 45 : 41) * dalj; kam.position.set(sx + Math.sin(ugao) * Math.cos(nagib) * R, Math.sin(nagib) * R + 1, sz + Math.cos(ugao) * Math.cos(nagib) * R); kam.lookAt(sx, .1, sz); crtac.render(scena, kam);
  for (const o of oznake) { v.copy(o.p).project(kam); o.e.style.transform = `translate(${((v.x + 1) / 2 * W).toFixed(1)}px,${((1 - v.y) / 2 * H).toFixed(1)}px)`; } };
const korak = (t) => { let jos = false; const p = (a, b, k = .14) => { const d = b - a; if (Math.abs(d) < .0008) return b; jos = true; return a + d * k; };
  ugao = p(ugao, cilj.u); nagib = p(nagib, cilj.n); dalj = p(dalj, cilj.d); sx = p(sx, cilj.x); sz = p(sz, cilj.z);
  if (doba) { const k = Math.min(1, (t - t0) / 900), e = 1 - (1 - k) ** 3, c = DOBA[doba.ime]; if (k >= 1 || t - doba.zadnje > 60) { doba.zadnje = t; const m = k >= 1 ? 1 : e * .35; for (const q of ['trava', 'brdo', 'crep', 'sindra', 'voda', 'nebo', 'sunce']) sad[q].lerp(boja.setHex(c[q]), m); sad.list.forEach((l, i) => l.lerp(boja.setHex(c.list[i]), m)); sad.g += (c.gustina - sad.g) * m; oboji(); } if (k >= 1) doba = null; else jos = true; }
  slikaj(); traje = jos; if (jos) requestAnimationFrame(korak); };
const kreni = () => { if (!traje) { traje = true; requestAnimationFrame(korak); } };
let prvo = true; const meri = () => { const r = kut.querySelector('.platno').getBoundingClientRect(); if (!r.width || !r.height) return; W = r.width; H = r.height; if (prvo) { prvo = false; if (W < 700) nagib = cilj.n = .74; } crtac.setPixelRatio(Math.min(devicePixelRatio, 1.6)); crtac.setSize(W, H, false); kam.aspect = W / H; kam.updateProjectionMatrix(); kreni(); };
new ResizeObserver(meri).observe(kut.querySelector('.platno'));
let hvat = null; platno.addEventListener('pointerdown', e => { hvat = [e.clientX, e.clientY]; platno.setPointerCapture(e.pointerId); kut.classList.add('vuce'); });
platno.addEventListener('pointermove', e => { if (!hvat) return; cilj.u -= (e.clientX - hvat[0]) * .006; if (e.pointerType === 'mouse') cilj.n = Math.max(.24, Math.min(1.15, cilj.n + (e.clientY - hvat[1]) * .004)); hvat = [e.clientX, e.clientY]; kreni(); });
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) platno.addEventListener(n, () => { hvat = null; kut.classList.remove('vuce'); });
kut.querySelectorAll('[data-okreni]').forEach(b => b.addEventListener('click', () => { cilj.u += +b.dataset.okreni; kreni(); }));
const izaberi = (k) => { kut.querySelectorAll('[data-tacka]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tacka === k)); kut.querySelectorAll('[data-opis]').forEach(p => { p.hidden = p.dataset.opis !== k; });
  const o = oznake.find(o => o.e.dataset.tacka === k); if (o) { cilj.x = o.p.x * .62; cilj.z = o.p.z * .62; cilj.d = .58; } else { cilj.x = cilj.z = 0; cilj.d = 1; } kreni(); };
kut.querySelectorAll('[data-tacka]').forEach(b => b.addEventListener('click', () => izaberi(b.getAttribute('aria-pressed') === 'true' ? 'sve' : b.dataset.tacka)));
document.querySelectorAll('input[name=doba]').forEach(r => r.addEventListener('change', () => { doba = { ime: r.value, zadnje: 0 }; t0 = performance.now(); if (MIRNO) t0 -= 9999; kreni(); }));
{ const d = new URLSearchParams(location.search).get('doba'), r = DOBA[d] && document.querySelector(`input[name=doba][value=${d}]`); if (r) r.checked = true; }
oboji(); { const r = document.querySelector('input[name=doba]:checked'); if (r && r.value !== 'leto') { doba = { ime: r.value, zadnje: 0 }; t0 = performance.now() - 9999; } }
crtac.compileAsync ? crtac.compileAsync(scena, kam).then(() => { meri(); kut.classList.add('spremno'); }) : (meri(), kut.classList.add('spremno'));
