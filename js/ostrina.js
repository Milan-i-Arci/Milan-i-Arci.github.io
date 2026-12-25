/* Oštrina 3D prikaza. Isti kod na jakom i na slabom računaru:
   - dok se pogled pomera, crta se onoliko tačaka koliko računar stigne, da pokret ostane gladak;
   - kad se smiri, slika se u komadima iscrta gušće nego što je ekran, pa su ivice čiste;
   - ako se kamera ne pomera, a pomera se samo predmet, crta se samo deo slike oko njega, u punoj oštrini;
   - bez grafičke kartice, ako strana da funkciju `sloj`, pozadina se iscrta jednom i pamti, a u svakom kadru se crta samo predmet preko nje.
   WebGL platno je sa strane, a na strani je obično platno: tako Chrome bez grafičke kartice ne pomera i ne muti sliku. */
export function ostrina(T, platno, scena, kam, o = {}) {
  const izvor = document.createElement('canvas'); let slab = false;
  { const g = document.createElement('canvas').getContext('webgl2'); if (g) { const d = g.getExtension('WEBGL_debug_renderer_info'); slab = /swiftshader|llvmpipe|basic render|software/i.test(d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER)); const l = g.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); } }
  const crtac = new T.WebGLRenderer({ canvas: izvor, antialias: !slab, alpha: !!o.alpha || !!(slab && o.sloj), powerPreference: slab ? 'low-power' : 'default' }), x = platno.getContext('2d', { alpha: !!o.alpha });
  crtac.setPixelRatio(1);
  const S = slab && o.sloj, poz = S && document.createElement('canvas'), px = S && poz.getContext('2d', { alpha: false }); let pozZnak = '', pozRed = [];
  /* bez grafičke kartice i samo prikazivanje platna košta oko 20 ms, pa crtanju ostaje manje */ const CILJ = !slab ? 26 : S ? 15 : 18, MIN = .5; let W = 0, H = 0, K = 1, q = slab ? .7 : 1, qd = slab ? 1 : 2, cist = '', mir = 0, posao = 0, zadnje = 0, cw = 0, ch = 0;
  const potpis = () => kam.position.toArray().concat(kam.quaternion.toArray(), W, H).map(v => v.toFixed(4)).join();
  /* veličina WebGL platna menja se retko, jer je to skupo */
  function velicina(w, h, smanji) { if (w > cw || h > ch || (smanji && w * h < cw * ch * .6)) { cw = Math.ceil((smanji ? w : Math.max(w, cw)) / 32) * 32; ch = Math.ceil((smanji ? h : Math.max(h, ch)) / 32) * 32; crtac.setSize(cw, ch, false); } }
  /* deo slike (u tačkama ekrana) nacrtan sa s puta više tačaka */
  function deo(X, Y, w, h, s, gde = x) {
    const a = Math.max(1, Math.round(w * s)), b = Math.max(1, Math.round(h * s)); velicina(a, b);
    crtac.setViewport(0, ch - b, a, b); crtac.setScissor(0, ch - b, a, b); crtac.setScissorTest(true);
    kam.setViewOffset(platno.width, platno.height, X, Y, w, h); crtac.render(scena, kam); kam.clearViewOffset();
    if (o.alpha) gde.clearRect(X, Y, w, h); gde.imageSmoothingEnabled = true; gde.imageSmoothingQuality = s > 1 ? 'high' : 'medium'; gde.drawImage(izvor, 0, 0, a, b, X, Y, w, h);
  }
  /* bez grafičke kartice: zapamćena pozadina, pa predmet preko nje */
  const PL = 384;
  function plocice() { const l = []; for (let Y = 0; Y < poz.height; Y += PL) for (let X = 0; X < poz.width; X += PL) l.push([X, Y, Math.min(PL, poz.width - X), Math.min(PL, poz.height - Y)]); return l; }
  function slojevi(d, sp, so, ceo) {
    if (sp) { o.sloj('pozadina'); deo(0, 0, poz.width, poz.height, sp, px); }
    else if (pozRed.length) { const t = pozRed.shift(); o.sloj('pozadina'); deo(...t, 2, px); if (!ceo) x.drawImage(poz, ...t, ...t); }
    if (sp || ceo) x.drawImage(poz, 0, 0); else for (const [X, Y, w, h] of d) x.drawImage(poz, X, Y, w, h, X, Y, w, h);
    o.sloj('predmet'); /* platno taman za najveći deo: Chrome pri svakom prenosu čita celo */ if (!ceo && !sp) velicina(Math.max(...d.map(r => r[2] * so * (r[4] || 1))), Math.max(...d.map(r => r[3] * so * (r[4] || 1))), true); for (const [X, Y, w, h, m = 1] of d) deo(X, Y, w, h, ceo || sp ? so : so * m);
  }
  /* okviri u tačkama platna; bliski se spajaju, a daleki ostaju odvojeni, da se prazan prostor između ne crta */
  function delovi(l) {
    let r = l.map(([X, Y, w, h, m = 1]) => [Math.max(0, Math.floor(X * K)), Math.max(0, Math.floor(Y * K)), Math.min(platno.width, Math.ceil((X + w) * K)), Math.min(platno.height, Math.ceil((Y + h) * K)), m]).filter(a => a[2] > a[0] && a[3] > a[1]);
    const P = a => (a[2] - a[0]) * (a[3] - a[1]), U = (a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3]), Math.max(a[4], b[4])];
    for (let radi = true; radi;) { radi = false; for (let i = 0; i < r.length && !radi; i++) for (let j = i + 1; j < r.length; j++) { const u = U(r[i], r[j]); if (P(u) < (P(r[i]) + P(r[j])) * 1.12) { r[i] = u; r.splice(j, 1); radi = true; break; } } }
    return r.map(a => [a[0], a[1], a[2] - a[0], a[3] - a[1], a[4]]);
  }
  function uci(v, t, a, b) { return Math.max(a, Math.min(b, v * (1 + (Math.sqrt(CILJ / Math.max(4, t)) - 1) * .35))); }
  function stani() { clearTimeout(mir); if (posao) { cancelAnimationFrame(posao); posao = 0; } }
  function izostri() {
    const s = slab ? 2 : Math.min(2, 4096 / Math.max(platno.width, 1)), P = slab ? 448 : 1024, l = []; for (let Y = 0; Y < platno.height; Y += P) for (let X = 0; X < platno.width; X += P) l.push([X, Y, Math.min(P, platno.width - X), Math.min(P, platno.height - Y)]);
    const au = crtac.shadowMap.autoUpdate, znak = potpis(); let i = 0; const red = () => { posao = 0; crtac.shadowMap.autoUpdate = au && !i; deo(...l[i], s); crtac.shadowMap.autoUpdate = au; if (++i < l.length) posao = requestAnimationFrame(red); else cist = znak; }; posao = requestAnimationFrame(red);
  }
  return {
    crtac, slab,
    mera(w, h) { W = w; H = h; K = Math.min(devicePixelRatio || 1, 2); platno.width = Math.round(w * K); platno.height = Math.round(h * K); if (S) { poz.width = platno.width; poz.height = platno.height; pozZnak = ''; } kam.aspect = w / h; kam.updateProjectionMatrix(); cist = ''; },
    /* okvir: [x, y, š, v] u CSS tačkama, deo u kome se nešto pomera, ili spisak takvih delova; bez njega se crta cela slika */
    crtaj(okvir) {
      if (!platno.width) return; stani(); const t0 = performance.now(), razmak = t0 - zadnje; zadnje = t0; const znak = potpis(); let t, d = null;
      if (!S && okvir && !okvir.length) { mir = setTimeout(izostri, 140); return; } if (!S && okvir && okvir[0].length) { const m = (i, f) => f(...okvir.map(i)), X = m(a => a[0], Math.min), Y = m(a => a[1], Math.min); okvir = [X, Y, m(a => a[0] + a[2], Math.max) - X, m(a => a[1] + a[3], Math.max) - Y]; }
      if (S) {
        const C = [[0, 0, platno.width, platno.height]]; let e = C; if (okvir) e = okvir.length && okvir[0].length ? delovi(okvir) : okvir.length ? delovi([okvir]) : [];
        if (!okvir) { slojevi(C, q, Math.max(q, .7)); pozZnak = ''; q = uci(q, performance.now() - t0, MIN, 1); }
        else if (pozZnak !== znak) { slojevi(C, 1, 1); pozZnak = znak; pozRed = plocice(); }
        else if (e.length) { const c = pozRed.length; slojevi(e, 0, qd); if (!c) qd = uci(qd, performance.now() - t0, 1, 2); }
        mir = setTimeout(function dalje() { if (pozZnak !== znak) { slojevi(C, 1, 1); pozZnak = znak; pozRed = plocice(); } const jos = pozRed.length; slojevi(C, 0, jos ? 1 : 2, true); if (jos) mir = setTimeout(dalje, 0); }, 140); return;
      }
      if (okvir && cist !== znak) { deo(0, 0, platno.width, platno.height, 1); cist = znak; return; }
      if (okvir) { const X = Math.max(0, Math.floor(okvir[0] * K)), Y = Math.max(0, Math.floor(okvir[1] * K)); d = [X, Y, Math.min(platno.width, Math.ceil((okvir[0] + okvir[2]) * K)) - X, Math.min(platno.height, Math.ceil((okvir[1] + okvir[3]) * K)) - Y]; if (d[2] < 1 || d[3] < 1) return; velicina(d[2] * qd, d[3] * qd, true); deo(...d, qd); }
      else { deo(0, 0, platno.width, platno.height, q); cist = ''; }
      t = performance.now() - t0; if (razmak < 200) t = Math.max(t, slab ? 0 : razmak - 9);
      if (d) qd = uci(qd, t, .6, 2); else q = uci(q, t, MIN, 1);
      mir = setTimeout(izostri, 140);
    },
    /* odmah cela slika u punoj oštrini (za sličice i korpu) */
    odmah(s = 1) { stani(); deo(0, 0, platno.width, platno.height, s); mir = setTimeout(izostri, 60); },
    get stanje() { return { q, qd, slab, cist: S ? !!pozZnak && !pozRed.length : !!cist, radi: !!posao }; }
  };
}

/* senka na ravnom podu bez mape senki: isti predmet spljošten po pravcu svetla (za računare bez grafičke kartice) */
export function ravnaSenka(T, scena, predmeti, svetlo, y, jacina) {
  const L = svetlo.position, m = new T.MeshBasicMaterial({ color: 0, transparent: true, opacity: jacina, blending: T.NoBlending ?? 0, depthWrite: false, side: T.DoubleSide }), a = L.x / L.y, b = L.z / L.y;
  const P = new T.Matrix4().set(1, -a, 0, a * y, 0, 0, 0, y + .004, 0, -b, 1, b * y, 0, 0, 0, 1), g = new T.Group(), par = []; m.toneMapped = false; m.fog = false;
  /* senka ne razlikuje materijale, pa se delovi istog predmeta spajaju u jedan */
  if (predmeti.length > 1) { predmeti.forEach(p => { p.updateMatrixWorld(true); const u = p.children[0], naz = u.matrixWorld.clone().invert(), l = []; u.traverse(q => { if (!q.isMesh || !q.castShadow) return; const d = (q.geometry.index ? q.geometry.toNonIndexed() : q.geometry.clone()).applyMatrix4(naz.clone().multiply(q.matrixWorld)); for (const k in d.attributes) if (k !== 'position') d.deleteAttribute(k); l.push(d); }); const k = new T.Mesh(T.mergeGeometries(l), m); k.matrixAutoUpdate = false; k.frustumCulled = false; g.add(k); par.push([k, u, p]); }); }
  else predmeti.forEach(p => { p.updateMatrixWorld(true); p.traverse(q => { if (!q.isMesh || !q.castShadow) return; const k = q.isInstancedMesh ? new T.InstancedMesh(q.geometry, m, q.count) : new T.Mesh(q.geometry, m); if (q.isInstancedMesh) k.instanceMatrix = q.instanceMatrix; k.matrixAutoUpdate = false; k.frustumCulled = false; g.add(k); par.push([k, q, p]); }); });
  scena.add(g); return { g, osvezi() { predmeti.forEach(p => p.updateMatrixWorld(true)); for (const [k, q, p] of par) { k.visible = p.visible; k.matrix.multiplyMatrices(P, q.matrixWorld); k.matrixWorldNeedsUpdate = true; } } };
}

/* svi delovi jednog predmeta koji imaju isti materijal postaju jedan: isti izgled, a mnogo manje posla po kadru */
export function spoji(T, grupa) {
  grupa.updateMatrixWorld(true); const nazad = grupa.matrixWorld.clone().invert(), po = new Map(), stari = [];
  grupa.traverse(m => { if (!m.isMesh || m.isInstancedMesh || Array.isArray(m.material)) return; const k = m.material.uuid + m.castShadow + m.receiveShadow; if (!po.has(k)) po.set(k, []); po.get(k).push(m); });
  for (const l of po.values()) {
    if (l.length < 2) continue;
    const deo = l.map(m => { const M = nazad.clone().multiply(m.matrixWorld), g = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(M); for (const a in g.attributes) if (!(a === 'position' || a === 'normal' || (a === 'uv' && m.material.map))) g.deleteAttribute(a); g.morphAttributes = {};
      if (M.determinant() < 0) for (const a in g.attributes) { const q = g.attributes[a], s = q.itemSize; for (let i = 0; i < q.count; i += 3) for (let c = 0; c < s; c++) { const t = q.array[(i + 1) * s + c]; q.array[(i + 1) * s + c] = q.array[(i + 2) * s + c]; q.array[(i + 2) * s + c] = t; } } return g; });
    const g = T.mergeGeometries(deo); if (!g) continue; const n = new T.Mesh(g, l[0].material); n.castShadow = l[0].castShadow; n.receiveShadow = l[0].receiveShadow; grupa.add(n); stari.push(...l);
  }
  for (const m of stari) { m.parent.remove(m); m.geometry.dispose(); }
  return grupa;
}
