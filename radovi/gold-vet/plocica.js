/* 3D pločica za ogrlicu. Crta se samo dok se njiše ili okreće; bez WebGL-a ostaje slika sa imenom preko nje. */
import * as T from './three.js';
const kutija = document.querySelector('[data-plocica]');
if (kutija) pokreni(kutija);

function pokreni(kut) {
  const MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, natpis = kut.querySelector('b');
  const st = Object.assign({ ime: '', oblik: 'krug', zadnja: '' }, window.GV ? GV.s : {});
  const tekst = () => (st.ime || kut.dataset.plocica).toUpperCase();
  natpis.textContent = tekst();
  let r; try { r = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' }); } catch (e) { addEventListener('plocica', e => { Object.assign(st, e.detail); natpis.textContent = tekst(); }); return; }
  const gl = r.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info'), slab = /swiftshader|llvmpipe|basic render|software/i.test(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '');
  let gust = slab ? 1 : Math.min(devicePixelRatio || 1, 2);
  r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.22; 
  /* 3D se crta sa strane, pa prenosi na obično platno: Chrome bez grafičke kartice inače pomera WebGL platno koje je delom zaklonjeno */
  const plat = document.createElement('canvas'), px2 = plat.getContext('2d'); plat.setAttribute('aria-hidden', 'true'); kut.append(plat);
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(20, 1, 1, 40);
  const pm = new T.PMREMGenerator(r); sc.environment = pm.fromScene(new T.RoomEnvironment(), .03).texture;
  const sv = new T.DirectionalLight(0xfff1d0, 1.6); sv.position.set(-3, 4, 6); sc.add(sv);

  /* platna za gravuru */
  const V = 2048, R = 1.36, px = 1024 / (2 * R);
  const Tek = new T.TextureLoader().load('data:image/gif;base64,R0lGODlhAQABAAAAACw=').constructor;
  function strana() {
    const o = {}; for (const k of ['boja', 'dub']) { const c = document.createElement('canvas'); c.width = c.height = V; const t = new Tek(c); if (k === 'boja') t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; o[k] = { c, x: c.getContext('2d'), t }; }
    o.m = new T.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: .24, map: o.boja.t, bumpMap: o.dub.t, bumpScale: 2.2 }); return o;
  }
  const napred = strana(), nazad = strana(), ivica = new T.MeshStandardMaterial({ color: 0xf0ac26, metalness: 1, roughness: .16 }), celik = new T.MeshStandardMaterial({ color: 0xd9dde2, metalness: 1, roughness: .22 });
  const F = () => getComputedStyle(kut).getPropertyValue('--n') || 'sans-serif';
  function sapa(x, X, Y, v) { x.save(); x.translate(X, Y); x.scale(v, v); x.beginPath(); x.ellipse(0, 12, 17, 14, 0, 0, 7); x.fill();[[-20, -6, 7, 10, -.4], [-8, -18, 7.5, 11, -.1], [8, -18, 7.5, 11, .1], [20, -6, 7, 10, .4]].forEach(e => { x.beginPath(); x.ellipse(...e, 0, 7); x.fill(); }); x.restore(); }
  function gravura(s, crtaj) {
    for (const [k, pod, t] of [['boja', '#f0ac26', '#4a2600'], ['dub', '#fff', '#000']]) {
      const { x } = s[k]; x.shadowBlur = 0; x.fillStyle = pod; x.fillRect(0, 0, V, V);
      if (k === 'dub') { x.lineWidth = 1.5; x.strokeStyle = 'rgba(0,0,0,.016)'; for (let i = 0; i < 180; i++) { x.beginPath(); x.arc(V / 2, V / 2, 20 + i * 7.7, 0, 7); x.stroke(); } }
      x.fillStyle = x.strokeStyle = t; x.textAlign = 'center'; x.textBaseline = 'middle'; x.save(); x.translate(V / 2, V / 2); x.scale(V / 1024, V / 1024); crtaj(x); x.restore(); s[k].t.needsUpdate = true;
    }
  }
  function red(x, t, y, sir, max) { let v = max; x.font = `700 ${v}px ${F()}`; const w = x.measureText(t).width; if (w > sir) { v = v * sir / w; x.font = `700 ${v}px ${F()}`; } x.fillText(t, 0, y); }
  const O = {
    krug: { h: 1.07, sir: 1.56, sapa: [0, -.52, 2.6], ime: .02, dno: [.46, 1.1, 58], put(s) { s.absarc(0, 0, 1, Math.PI / 2 - .19, Math.PI / 2 + .19, true); s.absarc(0, 1.05, .2, Math.PI + .34, -.34, true); }, rub(x) { x.beginPath(); x.arc(0, 0, .88 * px, 0, 7); x.stroke(); } },
    kost: { h: .47, sir: 1.7, ime: -.02, dno: null, put(s) { const a = .192, b = .866; s.moveTo(-.488, .4); s.lineTo(-.2, .4); s.absarc(0, .44, .2, Math.PI + .2, -.2, true); s.lineTo(.488, .4); s.absarc(.9, .32, .42, Math.PI - a, -b, true); s.absarc(.9, -.32, .42, b, -Math.PI + a, true); s.lineTo(-.488, -.4); s.absarc(-.9, -.32, .42, -a, Math.PI - b, true); s.absarc(-.9, .32, .42, Math.PI + b, a, true); }, rub() { } },
    srce: { h: .7, sir: 1.5, ime: -.16, dno: [.26, .85, 50], put(s) { s.moveTo(0, -1.05); s.bezierCurveTo(-.42, -.72, -1.15, -.3, -1.15, .32); s.bezierCurveTo(-1.15, 1.02, -.42, 1.12, -.17, .66); s.absarc(0, .7, .19, Math.PI + .2, -.2, true); s.bezierCurveTo(.42, 1.12, 1.15, 1.02, 1.15, .32); s.bezierCurveTo(1.15, -.3, .42, -.72, 0, -1.05); }, rub() { } }
  };
  function graviraj() {
    const o = O[st.oblik] || O.krug;
    gravura(napred, x => { x.lineWidth = 7; o.rub(x); if (o.sapa) sapa(x, o.sapa[0], o.sapa[1] * px, o.sapa[2]); red(x, tekst(), o.ime * px, o.sir * px, 190); if (o.dno) red(x, 'GOLD VET', o.dno[0] * px, o.dno[1] * px, o.dno[2]); });
    const z = (st.zadnja || 'GOLD VET|065 399 3444').split('|');
    gravura(nazad, x => { x.lineWidth = 7; o.rub(x); const d = st.oblik === 'kost' ? .2 : .2, p = (o.dno ? o.ime : 0) * px; red(x, z[0], p - d * px, o.sir * .86 * px, 110); red(x, z[1], p + d * px, o.sir * .92 * px, 120); });
  }
  /* geometrija */
  const vis = new T.Group(), telo = new T.Group(); sc.add(vis); vis.add(telo);
  const torus = (a, b) => { const t = []; for (let i = 0; i <= 14; i++) { const u = i / 14 * Math.PI * 2; t.push(new T.Vector2(a + Math.cos(u) * b, Math.sin(u) * b)); } return new T.LatheGeometry(t, 48); };
  const alka = new T.Mesh(torus(.2, .024), celik); alka.rotation.set(Math.PI / 2, 0, 1.05); alka.position.y = -.17; vis.add(alka);
  let delovi = [];
  function oblikuj() {
    delovi.forEach(m => { telo.remove(m); m.geometry.dispose(); }); delovi = [];
    const o = O[st.oblik] || O.krug, s = new T.Shape(); o.put(s); const rupa = new T.Shape(); rupa.absarc(0, o.h, .088, 0, Math.PI * 2, true); s.holes.push(rupa);
    const g = new T.ExtrudeGeometry(s, { depth: .07, bevelEnabled: true, bevelThickness: .035, bevelSize: .03, bevelSegments: 4, curveSegments: 40 }); g.translate(0, 0, -.035);
    delovi.push(new T.Mesh(g, ivica));
    [[napred.m, 0], [nazad.m, Math.PI]].forEach(([m, u]) => { const p = new T.ShapeGeometry(s, 40), q = p.attributes.position, w = p.attributes.uv; for (let i = 0; i < q.count; i++) w.setXY(i, q.getX(i) / (2 * R) + .5, q.getY(i) / (2 * R) + .5); const k = new T.Mesh(p, m); k.rotation.y = u; k.position.z = u ? -.0712 : .0712; delovi.push(k); });
    delovi.forEach(m => { m.position.y = -o.h - .02; telo.add(m); }); telo.position.y = -.36;
  }
  /* njihanje i okretanje: opruge koje se smire, pa crtanje stane */
  let nj = 0, vnj = 0, ok = 0, vok = 0, cilj = 0, nagib = 0, raf = 0, pre = 0, vuce = false, spor = 0;
  function crtaj() { vis.rotation.z = nj; telo.rotation.y = ok - .3; telo.rotation.x = nagib - .06; alka.rotation.z = 1.05 + ok * .12; r.render(sc, cam); const g = r.domElement; if (plat.width !== g.width || plat.height !== g.height) { plat.width = g.width; plat.height = g.height; } else px2.clearRect(0, 0, g.width, g.height); px2.drawImage(g, 0, 0); }
  /* kad se smiri, nacrta se jednom u duploj gustini, pa su gravura i ivice oštre */
  function ostro() { const g = Math.min(3, Math.max(2, (devicePixelRatio || 1) * 1.5)); r.setPixelRatio(g); crtaj(); r.setPixelRatio(gust); }
  function korak(t) {
    raf = 0; const dt = Math.min(.034, (t - pre) / 1000 || .016); if (slab && t - pre < 30) { raf = requestAnimationFrame(korak); return; }
    if (t - pre > 70 && ++spor === 8 && gust > .7) { gust = Math.max(.7, gust * .7); mera(); } pre = t;
    for (let i = 0; i < 2; i++) { const h = dt / 2; vnj += (-46 * nj - 1.9 * vnj) * h; nj += vnj * h; if (!vuce) { vok += (-30 * (ok - cilj) - 5.2 * vok) * h; ok += vok * h; } }
    nagib += (Math.abs(vnj) * .02 - nagib) * .2; crtaj();
    if (vuce || Math.abs(vnj) + Math.abs(nj) * 5 + Math.abs(vok) + Math.abs(ok - cilj) * 5 > .02) raf = requestAnimationFrame(korak); else { nj = vnj = vok = 0; ok = cilj; ostro(); }
  }
  function budi() { if (!raf) { pre = performance.now() - 16; raf = requestAnimationFrame(korak); } }
  function gurni(a, b) { if (MIRNO) { ok = cilj; ostro(); return; } vnj += a; vok += b || 0; budi(); }
  function mera() { const w = kut.clientWidth, h = kut.clientHeight; if (!w) return; r.setPixelRatio(gust); r.setSize(w, h, false); cam.aspect = w / h; const sirina = 3.3, vis2 = sirina * h / w, d = vis2 / 2 / Math.tan(cam.fov * Math.PI / 360); cam.position.set(0, -vis2 / 2 + .06, d); cam.lookAt(0, -vis2 / 2 + .06, 0); cam.updateProjectionMatrix(); if (raf) crtaj(); else ostro(); }
  /* prevlačenje okreće pločicu; pusti se, pa stane na bližu stranu */
  const c = plat; let x0 = 0, x1 = 0, put = 0;
  c.addEventListener('pointerdown', e => { vuce = true; x0 = x1 = e.clientX; put = 0; c.setPointerCapture(e.pointerId); budi(); });
  c.addEventListener('pointermove', e => { if (!vuce) return; const d = e.clientX - x1; x1 = e.clientX; put += Math.abs(d); ok += d * .013; vok = d * .8; vnj += d * .012; });
  const pusti = () => { if (!vuce) return; vuce = false; cilj = put < 6 ? cilj + Math.PI : Math.round((ok + vok * .12) / Math.PI) * Math.PI; if (MIRNO) { ok = cilj; ostro(); } else budi(); };
  c.addEventListener('pointerup', pusti); c.addEventListener('pointercancel', pusti);
  addEventListener('plocica', e => {
    const n = Object.assign({}, st, e.detail), ob = n.oblik !== st.oblik, im = n.ime !== st.ime, za = n.zadnja !== st.zadnja; Object.assign(st, n); if (!ob && !im && !za && !n.lice) return;
    natpis.textContent = tekst(); if (ob) oblikuj(); graviraj();
    const strana = n.lice === 'nazad' ? 1 : 0; if ((Math.round(cilj / Math.PI) & 1) !== strana) cilj += Math.PI;
    gurni((Math.random() < .5 ? -1 : 1) * (ob ? 1.6 : .7), ob ? 5 : 0);
  });
  const font = document.fonts ? document.fonts.load(`700 60px ${F()}`, 'AŽБ') : Promise.resolve();
  font.catch(() => { }).then(() => { oblikuj(); graviraj(); mera(); kut.classList.add('ima3d'); new ResizeObserver(mera).observe(kut); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); gurni(1.9, 4); } }, { threshold: .3 }).observe(kut); });
  window.PLOCICA = { c, crtaj, gurni, slab };
}
