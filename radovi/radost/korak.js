/* Osnovni korak u 3D: dva para cipela na parketu. Modeli su izračunati, zvuk pravi sam pregledač. */
import * as T from '../../js/tri-d.js';
import { ostrina, ravnaSenka, spoji } from '../../js/ostrina.js';
const kut = document.querySelector('[data-korak]'), platno = kut.querySelector('canvas'), MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, PI = Math.PI;
/* onaj ko vodi gleda od nas (-z). n: noga, x/z: gde staje, t: trajanje u otkucajima, b: šta se broji, o: opis za vodi, p: opis za prati */
const L = -.24, R = .24;
const PLES = {
  valcer: { tempo: 88, takt: 3, k: [['L', L, -1, 1, '1', 'n'], ['R', 1.2, -1, 1, '2', 'd'], ['L', .72, -1, 1, '3', 's'], ['R', 1.2, 0, 1, '1', 'z'], ['L', L, 0, 1, '2', 'l'], ['R', R, 0, 1, '3', 's']] },
  cacaca: { tempo: 112, takt: 4, k: [['L', L, -.85, 1, '2', 'n'], ['R', R, .06, 1, '3', 'm'], ['L', -.85, 0, .5, '4', 'l'], ['R', -.38, 0, .5, 'i', 's'], ['L', -1.3, 0, 1, '1', 'l'], ['R', -.82, .85, 1, '2', 'z'], ['L', -1.3, -.06, 1, '3', 'm'], ['R', -.2, 0, .5, '4', 'd'], ['L', -.68, 0, .5, 'i', 's'], ['R', R, 0, 1, '1', 'd']] },
  rumba: { tempo: 96, takt: 4, k: [['L', L, -.9, 2, '1–2', 'n'], ['R', 1.05, -.9, 1, '3', 'd'], ['L', .57, -.9, 1, '4', 's'], ['R', 1.05, 0, 2, '1–2', 'z'], ['L', L, 0, 1, '3', 'l'], ['R', R, 0, 1, '4', 's']] }
};
const RAZMAK = 1.34;

/* cipela: preseci duž stopala, od pete (0) do vrha (1); otvor je tamo gde ulazi noga */
const lerpN = (a, t) => { const n = a.length - 1, i = Math.min(n - 1, Math.floor(t * n)), f = t * n - i, s = f * f * (3 - 2 * f); return a[i] + (a[i + 1] - a[i]) * s; };
function kalup(o, nz = 30, nu = 20) {
  const p = [], q = []; for (let j = 0; j <= nz; j++) { const t = j / nz, kr = Math.sqrt(Math.max(0, 1 - (Math.max(0, (t - .86) / .14)) ** 2)), pe = Math.sqrt(Math.max(0, 1 - (Math.max(0, (.09 - t) / .09)) ** 2)), w = lerpN(o.w, t) * Math.max(.02, Math.min(kr, pe)), h = lerpN(o.h, t) * Math.max(.12, Math.pow(Math.min(kr, 1), .5)), y0 = lerpN(o.y, t), A = PI * lerpN(o.a, t), r = [];
    for (let i = 0; i <= nu; i++) { const u = -A + 2 * A * i / nu, s = Math.sin(u), c = Math.cos(u); r.push([Math.sign(s) * Math.pow(Math.abs(s), .72) * w + lerpN(o.kr || [0, 0], t), y0 + h * (1 - Math.sign(c) * Math.pow(Math.abs(c), .72)) / 2, -(t - .42) * o.l]); } q.push(r); }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nu; i++) p.push(...q[j][i], ...q[j][i + 1], ...q[j + 1][i], ...q[j][i + 1], ...q[j + 1][i + 1], ...q[j + 1][i]);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); return glatko(g);
}
function glatko(g) { g.computeVertexNormals(); const P = g.attributes.position, N = g.attributes.normal, m = new Map(), k = i => Math.round(P.getX(i) * 2e3) + '_' + Math.round(P.getY(i) * 2e3) + '_' + Math.round(P.getZ(i) * 2e3); for (let i = 0; i < P.count; i++) { const e = m.get(k(i)) || [0, 0, 0]; e[0] += N.getX(i); e[1] += N.getY(i); e[2] += N.getZ(i); m.set(k(i), e); } for (let i = 0; i < P.count; i++) { const e = m.get(k(i)), l = Math.hypot(...e) || 1; N.setXYZ(i, e[0] / l, e[1] / l, e[2] / l); } return g; }
/* đon prati oblik kalupa */
const djon = (o, d, y, od = 0, doo = 1, sir = 1.06) => { const s = new T.Shape(), n = 26, ob = t => { const kr = Math.sqrt(Math.max(0, 1 - (Math.max(0, (t - .86) / .14)) ** 2)), pe = Math.sqrt(Math.max(0, 1 - (Math.max(0, (.09 - t) / .09)) ** 2)); return lerpN(o.w, t) * Math.min(kr, pe) * sir; }; for (let i = 0; i <= n; i++) { const t = od + (doo - od) * i / n; s[i ? 'lineTo' : 'moveTo'](ob(t) + lerpN(o.kr, t), (t - .42) * o.l); } for (let i = n; i >= 0; i--) { const t = od + (doo - od) * i / n; s.lineTo(-ob(t) + lerpN(o.kr, t), (t - .42) * o.l); } const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.rotateX(-PI / 2); g.translate(0, y, 0); return g; };
const M = (c, r = .5, m = 0) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m, side: T.DoubleSide });
const mat = { crna: M(0x1b1a1f, .28), djon: M(0x4a3020, .7), unutra: M(0x8a6a4c, .9), pertla: M(0x0c0c0e, .8), crvena: M(0xc4142c, .32), krem: M(0xe9d3b4, .8), kopca: M(0xd9b45a, .3, .8) };
function muska(s) { const g = new T.Group(), o = { l: 1.06, w: [.145, .15, .13, .15, .175, .17, .12], h: [.33, .35, .34, .27, .19, .15, .11], y: [.06, .06, .06, .05, .04, .045, .06], a: [.66, .62, .66, .9, 1, 1, 1], kr: [0, 0, 0, 0, s * .012, s * .02, s * .012] };
  g.add(new T.Mesh(kalup(o), mat.crna), new T.Mesh(djon(o, .035, .02), mat.djon), new T.Mesh(djon(o, .05, 0, 0, .27), mat.pertla)); for (let i = 0; i < 4; i++) { const b = new T.Mesh(new T.CapsuleGeometry(.012, .1, 3, 6), mat.pertla); b.rotation.z = PI / 2; b.position.set(0, .325 - i * .026, -.1 - i * .055); b.rotation.x = .3; g.add(b); }
  const u = new T.Mesh(djon({ ...o, w: o.w.map(x => x * .8) }, .01, .12, .05, .52), mat.unutra); g.add(u); return g; }
function zenska(s) { const g = new T.Group(), o = { l: .92, w: [.095, .1, .085, .1, .132, .125, .07], h: [.25, .23, .13, .09, .1, .125, .075], y: [.42, .4, .29, .13, .04, .03, .035], a: [.6, .56, .5, .5, .58, .98, 1], kr: [0, 0, 0, 0, s * .01, s * .018, s * .01] };
  g.add(new T.Mesh(kalup(o, 34), mat.crvena)); const st = new T.CylinderGeometry(.055, .02, .44, 10); st.translate(0, .21, .345); g.add(new T.Mesh(st, mat.crvena)); const dz = new T.Mesh(new T.CylinderGeometry(.026, .026, .02, 10), mat.pertla); dz.position.set(0, .01, .345); g.add(dz);
  const ul = kalup({ ...o, w: o.w.map(x => x * .86), h: o.h.map(() => .02), y: o.y.map(x => x + .022), a: [1, 1] }, 24, 10); g.add(new T.Mesh(ul, mat.krem));
  const k = new T.CatmullRomCurve3([[-.1, .5, .3], [-.11, .66, .2], [-.07, .73, .07], [0, .74, .03], [.07, .73, .07], [.11, .66, .2], [.1, .5, .3]].map(a => new T.Vector3(...a))); g.add(new T.Mesh(new T.TubeGeometry(k, 24, .014, 6), mat.crvena)); const b = new T.Mesh(new T.SphereGeometry(.024, 8, 6), mat.kopca); b.position.set(s * .1, .69, .14); g.add(b); return g; }

const scena = new T.Scene(), kam = new T.PerspectiveCamera(30, 1, .5, 60), ekran = ostrina(T, platno, scena, kam, { sloj: s => sloj(s) }), crtac = ekran.crtac;
crtac.outputColorSpace = T.SRGBColorSpace; crtac.toneMapping = T.NeutralToneMapping; crtac.shadowMap.enabled = true; crtac.shadowMap.type = T.PCFShadowMap; scena.background = new T.Color(0x06282c); scena.fog = new T.Fog(0x06282c, 9, 17);
{ const pm = new T.PMREMGenerator(crtac); scena.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; scena.environmentIntensity = .55;
  /* bez grafičke kartice odsjaj sobe imaju samo cipele, a pod dobija ravno svetlo: isti izgled, a duplo brže */
  if (ekran.slab) { for (const k in mat) { mat[k].envMap = scena.environment; mat[k].envMapIntensity = .5; } scena.environment = null; scena.add(new T.HemisphereLight(0xfff4e8, 0xfff4e8, .5)); } }
const sv = new T.DirectionalLight(0xffe6c4, 3.2); sv.position.set(-3.4, 7, 2.6); sv.castShadow = true; sv.shadow.mapSize.setScalar(ekran.slab ? 1024 : 2048); sv.shadow.normalBias = .02; sv.shadow.bias = -.0008; Object.assign(sv.shadow.camera, { left: -3.4, right: 3.4, top: 3.4, bottom: -3.4, near: 1, far: 16 }); scena.add(sv);
let podG;
/* parket: riblja kost, svaka daščica svoje nijanse */
{ const w = .3, l = 1.2, zrna = [], c = new T.Color(); let z = 5; const rnd = () => (z = (z * 16807) % 2147483647) / 2147483647, o = new T.Object3D();
  for (let a = -40; a < 40; a++) for (let b = -12; b < 13; b++) for (const k of [0, 1]) { const X = a * w + b * l + (k ? l + w / 2 : l / 2), Y = a * w - b * l + (k ? w - l / 2 : w / 2); const px = (X - Y) * .7071, pz = (X + Y) * .7071; if (Math.hypot(px, pz) < 10.5) zrna.push([X, Y, k]); }
  /* godovi drveta: jedna slika od 8 daščica, nacrtana u pregledaču, na svakoj daščici drugi deo */
  const god = document.createElement('canvas'); god.width = 1024; god.height = 1024; { const x = god.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 1024, 1024); for (let r = 0; r < 8; r++) { x.save(); x.beginPath(); x.rect(0, r * 128, 1024, 128); x.clip(); const f = rnd() * 6, cv = rnd() * 900 + 60, cy = r * 128 + 64 + (rnd() - .5) * 60; for (let i = 0; i < 46; i++) { x.strokeStyle = `rgba(70,35,8,${.05 + rnd() * .16})`; x.lineWidth = .8 + rnd() * 2.2; x.beginPath(); for (let X = 0; X <= 1024; X += 16) { const od = (i - 23) * 5.2, g = Math.exp(-((X - cv) ** 2) / 26000) * 26 * Math.sign(od || 1), Y = cy + od + g + Math.sin(X * .006 + f + i * .06) * 7 + Math.sin(X * .021 + i) * 1.1; x[X ? 'lineTo' : 'moveTo'](X, Y); } x.stroke(); } for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(60,28,6,${.08 + rnd() * .2})`; x.fillRect(rnd() * 1024, r * 128 + rnd() * 128, 6 + rnd() * 34, 1); } x.restore(); } }
  const slikaG = new T.CanvasTexture(god); slikaG.colorSpace = T.SRGBColorSpace; slikaG.anisotropy = ekran.slab ? 4 : 16;
  const mp = ekran.slab ? new T.MeshLambertMaterial({ map: slikaG }) : new T.MeshStandardMaterial({ map: slikaG, roughness: .42, envMapIntensity: .5 }), g = new T.Group();
  for (const k of [0, 1]) for (let r = 0; r < 8; r++) { const deo = zrna.filter((q, i) => q[2] === k && (i * 7 + (i >> 3) * 3) % 8 === r), gm = new T.BoxGeometry(1, .05, 1), uv = gm.attributes.uv, ps = gm.attributes.position; for (let i = 0; i < uv.count; i++) { const duz = (k ? ps.getZ(i) : ps.getX(i)) + .5, pop = (k ? ps.getX(i) : ps.getZ(i)) + .5; uv.setXY(i, duz, (r + .04 + pop * .92) / 8); }
    const m = new T.InstancedMesh(gm, mp, deo.length); deo.forEach(([X, Y], i) => { o.position.set(X, -.025, Y); o.scale.set(k ? w - .008 : l - .008, 1, k ? l - .008 : w - .008); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.setHSL(.07 + rnd() * .018, .52 + rnd() * .1, .21 + rnd() * .12)); }); m.receiveShadow = true; g.add(m); } g.rotation.y = PI / 4; scena.add(g); podG = g; }

const noge = {}; for (const [k, f] of [['v', muska], ['p', zenska]]) for (const n of ['L', 'R']) { const g = f(n === 'L' ? 1 : -1); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); spoji(T, g); const o = new T.Group(); o.add(g); if (k === 'p') o.rotation.y = PI; scena.add(o); noge[k + n] = { g: o, u: g }; }
/* bez grafičke kartice: pod se iscrta jednom, a u svakom kadru samo cipele i njihove senke */
let senka = null; if (ekran.slab) { crtac.shadowMap.enabled = false; crtac.setClearColor(0, 0); senka = ravnaSenka(T, scena, Object.values(noge).map(n => n.g), sv, 0, .46); }
const NEBO = scena.background; function sloj(s) { const p = s === 'pozadina'; podG.visible = otisci.visible = p; scena.background = p ? NEBO : null; for (const k in noge) noge[k].u.visible = !p; senka.g.visible = !p; if (!p) senka.osvezi(); }
/* otisci sa brojevima */
const otisci = new T.Group(); scena.add(otisci); const spoj = {};
function broj(t, b) { const q = document.createElement('canvas'); q.width = q.height = 128; const x = q.getContext('2d'); x.fillStyle = b; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fill(); x.fillStyle = '#fff'; x.font = '600 ' + (t.length > 2 ? 50 : 76) + 'px Jost,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 64, 70); const m = new T.CanvasTexture(q); m.colorSpace = T.SRGBColorSpace; return m; }

let ime = 'valcer', uloga = 'oba', gde = 0, faza = 0, ide = false, tempo = 1, ton = null, W = 0, H = 0, traje = false, zad = 0;
const poz = { L: [L, 0], R: [R, 0] }, cilj = { u: .62, n: .72 }; let ugao = .62, nagib = .72;
const brojac = kut.querySelector('[data-broji]'), opisi = [...kut.querySelectorAll('[data-o]')];
function otisak() { while (otisci.children.length) { const m = otisci.children.pop(); m.material.map && m.material.map.dispose(); m.material.dispose(); m.geometry.dispose(); }
  otisci.children.length = 0; if (uloga === 'oba') return; const p = uloga === 'p', vid = {}; PLES[ime].k.forEach(([n, x, z, , b]) => { const kk = x.toFixed(1) + z.toFixed(1); vid[kk] = (vid[kk] || 0) + 1; const m = new T.Mesh(new T.CircleGeometry(.13, 28), new T.MeshBasicMaterial({ map: broj(b, p ? '#a80f24' : '#101015'), transparent: true, toneMapped: false })); m.rotation.x = -PI / 2; m.position.set(x + (vid[kk] - 1) * .3 * (n === 'L' ? -1 : 1), .006, z + (p ? -RAZMAK - .66 : .66)); otisci.add(m); }); }
function natpis() { const k = PLES[ime].k[gde]; brojac.textContent = k[4]; const nV = k[0], nP = nV === 'L' ? 'R' : 'L', sup = { n: 'z', z: 'n', l: 'd', d: 'l', s: 's', m: 'm' }; opisi.forEach(e => { const p = e.dataset.o[0] === 'p', kod = p ? nP + sup[k[5]] : nV + k[5]; e.hidden = e.dataset.o.slice(1) !== kod || (uloga !== 'oba' && uloga !== (p ? 'p' : 'v')); }); }
function postavi(f) { /* f = 0..1 kroz korak koji je u toku */
  const k = PLES[ime].k[gde], n = k[0], od = poz[n], e = Math.min(1, f / (k[3] > 1 ? .62 : .78)), s = e * e * (3 - 2 * e), x = od[0] + (k[1] - od[0]) * s, z = od[1] + (k[2] - od[1]) * s, diz = Math.sin(PI * s);
  for (const m of ['L', 'R']) { const P = m === n ? [x, z] : poz[m], hod = m === n ? diz : 0; const v = noge['v' + m], p = noge['p' + (m === 'L' ? 'R' : 'L')]; v.g.position.set(P[0], hod * .1, P[1]); p.g.position.set(P[0], hod * .1, P[1] - RAZMAK); const smer = Math.sign(k[2] - od[1]) || 0; v.u.rotation.x = -hod * .24 * (smer > 0 ? -.4 : 1); p.u.rotation.x = -hod * .2 * (smer < 0 ? -.4 : 1); }
}
function dalje() { const k = PLES[ime].k[gde]; poz[k[0]] = [k[1], k[2]]; gde = (gde + 1) % PLES[ime].k.length; }
function kucni() { if (!ton) return; const k = PLES[ime].k[gde], jak = k[4][0] === '1', t = ton.currentTime, o = ton.createOscillator(), g = ton.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(jak ? 196 : 392, t); o.frequency.exponentialRampToValueAtTime(jak ? 130 : 330, t + .12); g.gain.setValueAtTime(jak ? .5 : .22, t); g.gain.exponentialRampToValueAtTime(.001, t + (jak ? .32 : .16)); o.connect(g).connect(ton.destination); o.start(t); o.stop(t + .4); }
/* deo ekrana u kome se cipele i njihove senke kreću kroz ceo ples: samo on se ponovo crta */
const tacka = new T.Vector3(); let pros = null;
/* svaka cipela sa senkom ima svoj okvir, prošireno za mesto gde je bila u prethodnom kadru; cipela koja stoji se ne crta ponovo */
for (const k in noge) { const u = noge[k].u, n = [1e9, 1e9, 1e9], x = [-1e9, -1e9, -1e9]; u.traverse(m => { if (!m.isMesh) return; m.updateMatrix(); const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { tacka.fromBufferAttribute(p, i).applyMatrix4(m.matrix); ['x', 'y', 'z'].forEach((o, j) => { n[j] = Math.min(n[j], tacka[o]); x[j] = Math.max(x[j], tacka[o]); }); } });
  noge[k].uglovi = [0, 1, 2, 3, 4, 5, 6, 7].map(i => new T.Vector3(i & 1 ? x[0] : n[0], i & 2 ? x[1] : n[1], i & 4 ? x[2] : n[2])); }
function okvir() { const novi = {}, l = []; kam.updateMatrixWorld();
  for (const k in noge) { const N = noge[k]; if (!N.g.visible) continue; N.g.updateMatrixWorld(true); let a = 1e9, b = 1e9, c = -1e9, d = -1e9; const dodaj = () => { tacka.project(kam); const X = (tacka.x + 1) / 2 * W, Y = (1 - tacka.y) / 2 * H; a = Math.min(a, X); b = Math.min(b, Y); c = Math.max(c, X); d = Math.max(d, Y); };
    for (const t of N.uglovi) { tacka.copy(t).applyMatrix4(N.u.matrixWorld); const h = tacka.y / sv.position.y, x = tacka.x - sv.position.x * h, z = tacka.z - sv.position.z * h; dodaj(); tacka.set(x, 0, z); dodaj(); }
    novi[k] = [a, b, c, d]; const o = pros && pros[k]; if (o) { if (Math.abs(o[0] - a) + Math.abs(o[1] - b) + Math.abs(o[2] - c) + Math.abs(o[3] - d) < .05) { novi[k] = o; continue; } a = Math.min(a, o[0]); b = Math.min(b, o[1]); c = Math.max(c, o[2]); d = Math.max(d, o[3]); } l.push([a - 4, b - 4, c - a + 8, d - b + 8]); }
  const prvi = !pros || Object.keys(pros).length !== Object.keys(novi).length; pros = novi; return prvi ? [0, 0, W, H] : l; }
function slika(mirno) { if (!mirno) pros = null; const usk = kam.aspect < 1, R = usk ? 9.6 : 7.4, cx = .16, cz = -RAZMAK / 2 - .3; kam.position.set(cx + Math.sin(ugao) * Math.cos(nagib) * R, Math.sin(nagib) * R, cz + Math.cos(ugao) * Math.cos(nagib) * R); kam.lookAt(cx, 0, cz); ekran.crtaj(mirno ? okvir() : null); }
let jedan = false;
function kadar(t) {
  const dt = Math.max(0, Math.min(.1, (t - zad) / 1000)); zad = t; let jos = false; for (const [a, b] of [[ugao, 'u'], [nagib, 'n']]) { const d = cilj[b] - a; const k = Math.abs(d) > .001 ? 1 - Math.pow(.87, dt * 60) : 1; if (d) { jos = true; if (b === 'u') ugao = k === 1 ? cilj.u : ugao + d * k; else nagib = k === 1 ? cilj.n : nagib + d * k; } }
  if (ide || jedan) { jos = true; const k = PLES[ime].k[gde]; faza += dt * PLES[ime].tempo * (jedan ? .7 : tempo) / 60 / k[3]; if (faza >= 1) { dalje(); if (jedan) { jedan = false; faza = 0; } else { faza = Math.min(.5, faza - 1); natpis(); kucni(); } } }
  if (vidljiv) { postavi(faza); slika(!hvat && cilj.u === ugao && cilj.n === nagib); } traje = jos && vidljiv; if (traje) requestAnimationFrame(kadar); }
let vidljiv = true; const kreni = () => { if (!traje && W) { traje = true; zad = performance.now(); requestAnimationFrame(kadar); } };
new IntersectionObserver(l => { vidljiv = l[l.length - 1].isIntersecting; if (vidljiv) kreni(); }).observe(platno);
new ResizeObserver(() => { const r = platno.parentElement.getBoundingClientRect(); if (!r.width || !r.height) return; W = r.width; H = r.height; ekran.mera(W, H); kreni(); }).observe(platno.parentElement);
let hvat = null; platno.addEventListener('pointerdown', e => { hvat = [e.clientX, e.clientY]; platno.setPointerCapture(e.pointerId); });
platno.addEventListener('pointermove', e => { if (!hvat) return; cilj.u -= (e.clientX - hvat[0]) * .007; if (e.pointerType === 'mouse') cilj.n = Math.max(.25, Math.min(1.5, cilj.n + (e.clientY - hvat[1]) * .005)); hvat = [e.clientX, e.clientY]; kreni(); });
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) platno.addEventListener(n, () => { hvat = null; });
const igraj = kut.querySelector('[data-igraj]'), stanje = () => { igraj.classList.toggle('ide', ide); igraj.setAttribute('aria-pressed', ide); };
const vrati = () => { gde = 0; faza = 0; jedan = false; poz.L = [L, 0]; poz.R = [R, 0]; otisak(); natpis(); kreni(); };
igraj.addEventListener('click', () => { ide = !ide; jedan = false; stanje(); if (ide) { natpis(); kucni(); } kreni(); });
let prvi = true; kut.querySelector('[data-jedan]').addEventListener('click', () => { ide = false; stanje(); if (jedan) { dalje(); faza = 0; } jedan = true; natpis(); kucni(); kreni(); });
kut.addEventListener('change', e => { const n = e.target.name; if (n === 'ples') { ime = e.target.value; vrati(); } if (n === 'uloga') { uloga = e.target.value; for (const k of ['v', 'p']) for (const m of ['L', 'R']) noge[k + m].g.visible = uloga === 'oba' || uloga === k; otisak(); natpis(); kreni(); } });
kut.querySelector('[data-tempo]').addEventListener('input', e => { tempo = +e.target.value / 100; });
kut.querySelector('[data-zvuk]').addEventListener('click', e => { if (ton) { ton.close(); ton = null; } else ton = new (window.AudioContext || window.webkitAudioContext)(); e.currentTarget.setAttribute('aria-pressed', !!ton); });
kut.querySelectorAll('[data-pogled]').forEach(b => b.addEventListener('click', () => { cilj.n = cilj.n > 1.2 ? .72 : 1.5; if (cilj.n > 1.2) cilj.u = 0; else cilj.u = .62; kreni(); }));
{ const q = new URLSearchParams(location.search).get('ples'); if (PLES[q]) { ime = q; kut.querySelector(`[name=ples][value=${q}]`).checked = true; } }
vrati(); kut.classList.add('spremno'); if (!MIRNO) { ide = true; stanje(); kreni(); }
window.__korak = (f, g) => { ide = false; gde = 0; poz.L = [L, 0]; poz.R = [R, 0]; for (let i = 0; i < g; i++) dalje(); faza = f; ugao = cilj.u; nagib = cilj.n; natpis(); postavi(f); slika(); };
