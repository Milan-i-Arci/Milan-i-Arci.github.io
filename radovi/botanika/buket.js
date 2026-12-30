/* Buket od pravih fotografija cveća, složen u prostoru. Svaki cvet ima mesto na kupoli, a hartija, mašna i
   stabljike su unapred iscrtani iz 36 uglova. Crta se samo kad se nešto pomeri, bez grafičke kartice. */
(function () {
  var PI = Math.PI, VEZ = -1.75, VIS = 4.3, CY = -1, NF = 36, RAD = PI / 180;
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* p = koliko mesta zauzima, d = prečnik, z = koliko viri, g = grana (zelenilo i sitno cveće), f = redosled: veći broj ide bliže sredini */
  var CVET = {
    suncokret: { p: .66, d: 1.12, z: .03, f: 9 }, hortenzija: { p: .74, d: 1.22, z: -.04, f: 8 }, bozur: { p: .62, d: 1.04, z: 0, f: 7 }, dalija: { p: .58, d: 1.0, z: .02, f: 6 }, ljiljan: { p: .66, d: 1.2, z: .1, f: 5.5 },
    gerber: { p: .54, d: .92, z: .05, f: 5 }, ruza: { p: .5, d: .82, z: .02, f: 4 }, anemona: { p: .5, d: .84, z: .06, f: 3.5 }, ranunkulus: { p: .48, d: .82, z: .03, f: 3 }, eustoma: { p: .5, d: .96, z: .07, f: 2.5 }, karanfil: { p: .46, d: .92, z: .04, f: 2 }, lala: { p: .40, d: 1.0, z: .06, f: 1.5 }, hrizantema: { p: .42, d: .68, z: .09, f: 1 },
    gipsofila: { p: .3, d: 1.05, z: .06, g: 1 }, pampas: { p: .3, d: 1.35, z: .12, g: 1 }, psenica: { p: .3, d: 1.4, z: .1, g: 1 }, eukaliptus: { p: .3, d: 1.3, z: 0, g: 2 }, ruskus: { p: .3, d: 1.25, z: 0, g: 2 }
  };
  var BOJA = { crvena: 'crvena', roze: 'roze', breskva: 'breskva', bela: 'bela', 'žuta': 'zuta', bordo: 'bordo', 'ljubičasta': 'ljubicasta', 'narandžasta': 'narandzasta', plava: 'plava', lila: 'lila', pesak: 'pesak' };
  /* Svaki cvet je 3D model iscrtan iz 155 uglova (nagib ka gledaocu x okret oko stabljike), pa se pri okretanju buketa zaista okreće.
     Latice su sive, a boju dobijaju ovde: senka, sredina i svetlo za svaku boju. */
  var RAMPA = {pesak:[[120,92,62],[206,180,146],[246,232,208]],crvena:[[48,0,8],[168,8,26],[232,54,58]],bordo:[[26,0,8],[98,8,30],[168,42,66]],roze:[[150,42,82],[236,128,160],[255,206,218]],breskva:[[178,84,52],[246,176,140],[255,226,204]],bela:[[150,138,118],[240,232,218],[255,253,247]],zuta:[[176,94,0],[246,190,24],[255,232,112]],narandzasta:[[150,40,0],[242,112,28],[255,176,92]],ljubicasta:[[50,22,86],[130,86,176],[198,164,226]],plava:[[44,66,130],[116,146,214],[196,212,246]],lila:[[110,72,130],[194,158,214],[234,214,244]]};
  var ZF = 256, NAG = [1, 6, 10, 14, 16, 18, 18, 18, 18, 18, 18], NAGG = [1, 12, 12, 12, 12, 12, 12], tel = matchMedia('(max-width:820px)').matches, MERA = tel ? .72 : 1;
  function lut(b) { var r = RAMPA[b]; if (!r) return null; var o = new Uint8ClampedArray(768); for (var i = 0; i < 256; i++) { var t = Math.max(0, Math.min(1, (i / 255 - .2) / .66)), k = t < .55 ? t / .55 : (t - .55) / .45, a = t < .55 ? r[0] : r[1], c = t < .55 ? r[1] : r[2]; for (var j = 0; j < 3; j++) o[i * 3 + j] = a[j] + (c[j] - a[j]) * k; } return o; }
  function oboj(d, L) { for (var i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; var r = d[i], g = d[i + 1], b = d[i + 2], mx = r > g ? (r > b ? r : b) : (g > b ? g : b), mn = r < g ? (r < b ? r : b) : (g < b ? g : b), k = (.16 - (mx - mn) / (mx || 1)) * 10; k = k < 0 ? 0 : k > 1 ? 1 : k; if (mx < 56) k *= mx < 26 ? 0 : (mx - 26) / 30; if (k <= 0) continue; var q = ((r + g + b) / 3 | 0) * 3; d[i] = r * 1.12 * (1 - k) + L[q] * k; d[i + 1] = g * 1.12 * (1 - k) + L[q + 1] * k; d[i + 2] = b * 1.12 * (1 - k) + L[q + 2] * k; } }
  var kodRadnika = 'var oboj=' + oboj + ';onmessage=function(e){var m=e.data;fetch(m.u).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return createImageBitmap(b)}).then(function(i){var w=Math.round(i.width*m.m),h=Math.round(i.height*m.m);if(!m.l&&m.m===1){postMessage({k:m.k,b:i},[i]);return}var c=new OffscreenCanvas(w,h),x=c.getContext("2d",{willReadFrequently:true});x.imageSmoothingQuality="high";x.drawImage(i,0,0,w,h);if(m.l){var d=x.getImageData(0,0,w,h);oboj(d.data,m.l);x.putImageData(d,0,0)}var o=c.transferToImageBitmap();postMessage({k:m.k,b:o},[o])}).catch(function(){postMessage({k:m.k})})}';
  var radnik = null, listovi = {}, redL = [], uL = 0; try { if (window.OffscreenCanvas && window.createImageBitmap) radnik = new Worker(URL.createObjectURL(new Blob([kodRadnika], { type: 'text/javascript' }))); } catch (e) { }
  function stigao(k, b) { var l = listovi[k]; uL--; l.b = b; l.ok = !!b; if (!b) l.los = 1; l.ceka.splice(0).forEach(function (f) { f(); }); daljeL(); }
  if (radnik) radnik.onmessage = function (e) { stigao(e.data.k, e.data.b); };
  function daljeL() {
    while (uL < 3 && redL.length) (function (l) {
      uL++; if (radnik) return radnik.postMessage({ k: l.k, u: new URL(l.u, document.baseURI).href, l: l.l, m: MERA });
      var i = new Image(); i.onerror = function () { stigao(l.k, null); }; i.onload = function () { setTimeout(function () { var c = document.createElement('canvas'), w = c.width = Math.round(i.width * MERA), h = c.height = Math.round(i.height * MERA), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0, w, h); if (l.l) { try { var d = x.getImageData(0, 0, w, h); oboj(d.data, l.l); x.putImageData(d, 0, 0); } catch (e) { } } stigao(l.k, c); }, 0); }; i.src = l.u;
    })(redL.shift());
  }
  function list(v, b, n, gotovo, preko) { var k = v + '/' + b + '/' + n, l = listovi[k]; if (!l) { l = listovi[k] = { k: k, u: 'img/cv/' + v + '/' + n + '.webp', l: lut(b), ceka: [] }; if (preko) redL.unshift(l); else redL.push(l); daljeL(); } if (!l.ok && !l.los && gotovo && l.ceka.indexOf(gotovo) < 0) l.ceka.push(gotovo); return l; }
  /* jedan ugao se iseče iz lista samo prvi put: crtanje malog platna je višestruko brže nego isečak velike slike */
  function slicica(l, kd, z) { var f = l.f || (l.f = []), c = f[kd]; if (!c) { c = f[kd] = document.createElement('canvas'); c.width = c.height = Math.floor(z); c.getContext('2d').drawImage(l.b, (kd % 6) * z, (kd / 6 | 0) * z, z, z, 0, 0, c.width, c.height); } return c; }
  function kadar(grana, al, psi) { var K = grana ? 18 : 10, N = grana ? NAGG : NAG, r = Math.max(0, Math.min(N.length - 1, Math.round(al / RAD / K))), n = N[r], i = ((Math.round(psi / (2 * PI) * n) % n) + n) % n, u = 0; for (var j = 0; j < r; j++) u += N[j]; return [u + i, r]; }
  /* Hartija: iseče se samo ispunjeni deo i raspakuje jednom, u pozadini, najviše tri odjednom, da okretanje ne čeka */
  var ISEC = { b18: [110, 80, 580, 686], f18: [118, 148, 572, 618], b68: [110, 44, 580, 597] }, harte = {}, red = [], uTok = 0;
  function dalje() {
    while (uTok < 3 && red.length) (function (h) {
      uTok++; var c = h.c, kraj = function (b) { h.b = b; h.ok = !!b; uTok--; h.cekaju.splice(0).forEach(function (f) { f(); }); dalje(); };
      var stari = function () { var i = new Image(); i.onload = function () { var p = document.createElement('canvas'); p.width = Math.round(c[2] * h.m); p.height = Math.round(c[3] * h.m); p.getContext('2d').drawImage(i, c[0], c[1], c[2], c[3], 0, 0, p.width, p.height); kraj(p); }; i.onerror = function () { kraj(null); }; i.src = h.put; };
      if (window.createImageBitmap && window.fetch) fetch(h.put).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { return createImageBitmap(b, c[0], c[1], c[2], c[3], { resizeWidth: Math.round(c[2] * h.m), resizeHeight: Math.round(c[3] * h.m), resizeQuality: 'high' }); }).then(kraj, stari); else stari();
    })(red.shift());
  }
  function harta(boja, sloj, i, m, gotovo, preko) {
    var k = boja + '/' + sloj + '-' + (i < 10 ? '0' : '') + i, h = harte[k]; if (!h) { h = harte[k] = { put: 'img/h/' + k + '.webp', c: ISEC[sloj], m: m, cekaju: [] }; if (preko) red.unshift(h); else red.push(h); dalje(); }
    if (!h.ok && gotovo && h.cekaju.indexOf(gotovo) < 0) h.cekaju.push(gotovo); return h;
  }
  var SENKA = (function () { var c = document.createElement('canvas'), x = c.getContext('2d'), g; c.width = c.height = 128; g = x.createRadialGradient(64, 64, 20, 64, 64, 64); g.addColorStop(0, 'rgba(18,4,12,.95)'); g.addColorStop(.55, 'rgba(18,4,12,.55)'); g.addColorStop(1, 'rgba(18,4,12,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c; })();
  var STEP = [1, .8, .65];
  function Buket(platno, o) {
    o = o || {}; var X = platno.getContext('2d'), W = 0, H = 0, G = 1, puna = Math.min(devicePixelRatio || 1, 2), stv = [], hart = 'krem', vidi = o.hartija !== false ? 1 : 0;
    var S = { u: o.ugao || .3, n: 0, k: .8, h: vidi }, C = { u: o.ugao || .3, n: 0, k: .8, h: vidi }, traje = 0, zadnje = 0, spor = 0, brz = 0, step = 0, kret = false, oznaka = 0;
    var kreni = function () { if (!traje && W) { traje = 1; zadnje = 0; requestAnimationFrame(korak); } };
    function rnd(i, j) { var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); }

    /* Raspored kao kod cvećara: veliki cvetovi u sredinu, ostali u pravilnim krugovima oko njih, svaka vrsta ravnomerno
       po krugu, sitno cveće između krugova, a zelenilo kao okovratnik po ivici. */
    function rasporedi() {
      var ziv = stv.filter(function (s) { return !s.ode; }), gl = ziv.filter(function (s) { return !CVET[s.v].g; }), si = ziv.filter(function (s) { return CVET[s.v].g === 1; }), ze = ziv.filter(function (s) { return CVET[s.v].g === 2; });
      var n = gl.length, A = 0; gl.forEach(function (s) { A += CVET[s.v].p * CVET[s.v].p; }); A += (si.length + ze.length) * .025;
      var Rk = Math.max(.36, Math.sqrt(A) * (A > 5 ? .545 - Math.min(.1, (A - 5) * .012) : .545)), T = 1.16;
      C.k = Math.max(.62, Math.min(1.45, (Rk + .12) / 1.12)); var dno = VEZ + 1.80 * C.k;
      var naKupoli = function (t, a, iz) { var te = t * T, r = Math.sin(te) * Rk / Math.sin(T), y = dno + (Math.cos(te) - Math.cos(T)) * Rk * 1.1, q = te * .88, nx = Math.sin(q) * Math.cos(a), ny = Math.sin(q) * Math.sin(a), nz = Math.cos(q); return [Math.cos(a) * r + nx * iz, Math.sin(a) * r + ny * iz, y + nz * iz, nx, ny, nz]; };
      /* krugovi: 1, 3 ili više u sredini, pa sve širi */
      var kr = []; if (n && n < 4) kr = [n]; else if (n && n < 9) kr = [1, n - 1]; else if (n && n < 12) kr = [3, n - 3]; else if (n) { var K = n < 21 ? 2 : n < 40 ? 3 : 4, zb = K * (K + 1) / 2, ost = n - 1; kr = [1]; for (var i = 1; i < K; i++) { var q = Math.round((n - 1) * i / zb); kr.push(q); ost -= q; } kr.push(ost); }
      var vr = {}; gl.forEach(function (s) { (vr[s.v] = vr[s.v] || []).push(s); }); var imena = Object.keys(vr).sort(function (a, b) { return CVET[b].f - CVET[a].f; });
      var mesta = kr.map(function (m) { return { m: m, v: [], slob: m }; }), ostalo = {}; imena.forEach(function (v) { ostalo[v] = vr[v].length; });
      /* prvi, najveći cvet: neparan broj dobija sredinu; ako ih je malo, ostanu u unutrašnja dva kruga */
      imena.forEach(function (v, red) {
        var c = ostalo[v], uk = 0, deo; mesta.forEach(function (k) { uk += k.slob; });
        if (mesta.length > 1 && mesta[0].slob && (red === 0 || c <= 3) && (mesta[0].m === 1 ? (c % 2 === 1 || red === imena.length - 1) : c === 3 || red === imena.length - 1 || c >= mesta[0].m + 3)) { var uz = Math.min(c, mesta[0].slob); mesta[0].v.push([v, uz]); mesta[0].slob -= uz; c -= uz; }
        if (red === 0 && c && c <= 6 && mesta.length > 2 && mesta[1].slob >= c) { mesta[1].v.push([v, c]); mesta[1].slob -= c; c = 0; }
        if (!c) return; uk = 0; mesta.forEach(function (k) { uk += k.slob; }); deo = mesta.map(function (k) { return Math.floor(c * k.slob / uk); }); var j = mesta.length, zbir = deo.reduce(function (a, b) { return a + b; }, 0);
        while (zbir < c) { j = (j + mesta.length - 1) % mesta.length; if (deo[j] < mesta[j].slob) { deo[j]++; zbir++; } } deo.forEach(function (d, i) { if (d) { mesta[i].v.push([v, d]); mesta[i].slob -= d; } });
      });
      var rez = [];
      mesta.forEach(function (k, ik) {
        var niz = new Array(k.m).fill(null); var dato = k.v.map(function () { return 0; }); for (var i = 0; i < k.m; i++) { var nj = 0, nd = -9; k.v.forEach(function (x, j) { var d = x[1] * (i + .5 + j * .13) / k.m - dato[j]; if (dato[j] < x[1] && d > nd) { nd = d; nj = j; } }); niz[i] = k.v[nj][0]; dato[nj]++; }
        var sir = niz.map(function (v) { return CVET[v].p; }), S0 = sir.reduce(function (a, b) { return a + b; }, 0), a = ik * .9 + .5, t = kr.length === 1 ? (k.m === 1 ? 0 : .5) : kr[0] === 1 ? ik / (kr.length - 1) * .98 : ik ? 1 : .40;
        niz.forEach(function (v, i) { a += sir[i] / S0 * PI; var s = vr[v].shift(); s.c = naKupoli(t, a, CVET[v].z + (ik % 2 ? .02 : -.02)); a += sir[i] / S0 * PI; }); rez.push(t);
      });
      si.forEach(function (s, i) { var dva = si.length > 5 && kr.length > 1, u = dva && i % 3 === 0, m = dva ? (u ? Math.ceil(si.length / 3) : si.length - Math.ceil(si.length / 3)) : si.length, r = dva ? (u ? i / 3 : i - Math.ceil(i / 3)) : i; s.c = naKupoli(!n ? .5 : u ? .38 : .84, r / m * 2 * PI + (u ? .3 : .9), CVET[s.v].z); });
      ze.forEach(function (s, i) { s.c = naKupoli(n ? 1.02 : .55, (i + .5) / ze.length * PI * 2 + .35, 0); });
      stv.forEach(function (s) { if (s.c && !s.m) { s.m = s.c.slice(); } }); C.R = Rk; C.dno = dno; if (S.R === undefined) { S.R = Rk; S.dno = dno; S.k = C.k; }
    }
    /* s: {vrsta:{n,b}} ; ostaju iste stabljike, dodaju se nove i odlaze višak */
    this.postavi = function (sas, h, odmah) {
      var t = performance.now(), red = 0; if (h) hart = h;
      for (var v in CVET) {
        var z = sas[v] || { n: 0 }, b = CVET[v].g === 2 || v === 'psenica' ? '' : BOJA[z.i] || z.i || 'bela', ima = stv.filter(function (s) { return s.v === v && !s.ode; });
        ima.forEach(function (s) { s.b = b; });
        while (ima.length > z.n) { var o2 = ima.pop(); o2.ode = t; }
        for (var i = ima.length; i < z.n; i++) stv.push({ v: v, b: b, r: ++oznaka, t: odmah || MIRNO ? -1e6 : t + 60 * red++ });
      }
      if (odmah || MIRNO) { stv = stv.filter(function (s) { return !s.ode; }); stv.forEach(function (s) { s.m = null; }); S.R = undefined; }
      rasporedi(); kreni();
    };
    this.papir = function (d) { C.h = d ? 1 : 0; if (MIRNO) S.h = C.h; kreni(); };
    this.okreni = function (d) { C.u += d; if (MIRNO) S.u = C.u; kreni(); }; this.naUgao = function (u) { C.u = u; if (MIRNO) S.u = u; kreni(); };
    this.pogled = function () { C.n = C.n ? 0 : 1; if (MIRNO) S.n = C.n; kreni(); return C.n; };

    function mHarte() { return Math.max(.5, Math.min(1, G * VIS * 1.1 * Math.min(puna, 2) / 800)); }
    function hartija(sloj, alfa) {
      var i = Math.round(S.u / (2 * PI) * NF); i = (i % NF + NF) % NF; var top = S.n;
      [[18, i, 1 - top], [68, i - i % 2, top]].forEach(function (z) { if (z[0] === 68 && sloj === 'f') return;
        if (z[2] < .01) return; var sl = sloj + z[0], im = harta(hart, sl, z[1], mHarte(), kreni, true), kk = z[0] === 68 ? 2 : 1;
        if (!im.ok) { /* dok ugao stiže, najbliži koji je spreman */
          im = null; for (var q = kk; q <= NF / 2 && !im; q += kk) [q, -q].forEach(function (p) { var h = harte[hart + '/' + sl + '-' + ('0' + (z[1] + p + NF) % NF).slice(-2)]; if (!im && h && h.ok) im = h; });
          im = im || zadnja[sl]; if (!im) return;
        } zadnja[sl] = im;
        var el = z[0] * RAD, d = G * VIS * S.k, y0 = (VEZ - CY) * Math.cos(el), c = im.c; /* mesto vezivanja ostaje na istoj tački */
        var x = W / 2 - d / 2, y = PY(VEZ, 0) - (.5 - y0 / VIS) * d; X.globalAlpha = Math.min(1, z[2] * (top > 0 && top < 1 ? 1.5 : 1)) * alfa; X.drawImage(im.b, x + c[0] / 800 * d, y + c[1] / 800 * d, c[2] / 800 * d, c[3] / 800 * d); X.globalAlpha = 1;
      });
    }
    var zadnja = {}, el = 0, ce = 1, se = 0;
    function PY(z, y) { return H * .5 - ((z - CY - S.sy) * ce + y * se) * G; }
    function crtaj(t) {
      var g = platno.width / W; X.setTransform(g, 0, 0, g, 0, 0); X.clearRect(0, 0, W, H); X.imageSmoothingQuality = kret ? 'low' : 'high';
      el = (18 + 50 * S.n) * RAD; ce = Math.cos(el); se = Math.sin(el); var R = S.R || .8, jos = false;
      var vrhY = (S.dno || -.2) + R * 1.0 + (stv.some(function (s) { return CVET[s.v].g; }) ? .62 : .45), dnoY = VEZ - 1.18 * S.k, vis = Math.max(2.6, vrhY - dnoY); S.sy = ((vrhY + dnoY) / 2 - CY) * (1 - S.n) + ((S.dno || -.2) + .35 - CY) * S.n;
      G = Math.min(H / (vis * 1.05), W / (R * 2 + 1.35), H / 3.1); if (S.n > 0) G = G * (1 - S.n) + Math.min(H, W) / (R * 2 + 1.35) * S.n;
      if (S.h > .01) hartija('b', S.h);
      var co = Math.cos(S.u), si = Math.sin(S.u), L = [], dole = stv.some(function (s) { return !s.ode && t > s.t; });
      if (dole) for (var j = 0; j < 12; j++) { var aj = j * PI * 2 / 12 + .3, rr = R * (j % 2 ? .94 : .62), nn = j % 2 ? .82 : .5; L.push({ l: 1, v: 'ruskus', b: '', r: j, m: [Math.cos(aj) * rr, Math.sin(aj) * rr, (S.dno || 0) - .1 + (j % 2 ? 0 : .16), Math.cos(aj) * nn, Math.sin(aj) * nn, Math.sqrt(1 - nn * nn)] }); }
      stv.forEach(function (s) { L.push(s); });
      L.forEach(function (s) { var m = s.m; if (!m) return; s.x = m[0] * co - m[1] * si; s.y = m[0] * si + m[1] * co; s.dub = -s.y * ce + m[2] * se + (s.l ? -.45 : CVET[s.v].g === 2 ? -.34 : CVET[s.v].g ? -.12 : 0); });
      L.sort(function (a, b) { return a.dub - b.dub; });
      L.forEach(function (s) {
        if (!s.m) return; var V = CVET[s.v], m = s.m, f = 1, z = 0;
        if (!s.l) { var p = (t - s.t) / 620; if (p < 0) { jos = true; return; } if (p < 1) { jos = true; var q = 1 - Math.pow(1 - p, 3); f = .35 + .65 * q; z = (1 - q) * 1.0; } if (s.ode) { var e = (t - s.ode) / 320; if (e < 1) jos = true; f *= Math.max(0, 1 - e * .6); z = Math.min(1, e) * .6; } }
        /* osa cveta i njegov okret, sve u odnosu na gledaoca */
        var nd = Math.sqrt(m[3] * m[3] + m[4] * m[4] + m[5] * m[5]) || 1, ax = m[3] / nd, ay = m[4] / nd, az = m[5] / nd, h = Math.sqrt(ax * ax + ay * ay), tx = h > .02 ? -ay / h : 0, ty = h > .02 ? ax / h : 1, sp = rnd(s.r, 5) * 6.283, cs = Math.cos(sp), sn = Math.sin(sp);
        var ex = cs * tx - sn * az * ty, ey = cs * ty + sn * az * tx, ez = sn * (ax * ty - ay * tx); /* cs*tau + sn*(n x tau) */
        var nx = ax * co - ay * si, ny = ax * si + ay * co, vx = ex * co - ey * si, vy = ex * si + ey * co;
        var nt = -ny * ce + az * se, nu = ny * se + az * ce, et = -vy * ce + ez * se, eu = vy * se + ez * ce, al = Math.acos(Math.max(-1, Math.min(1, nt))), ro = Math.atan2(nx, nu), cr = Math.cos(ro), sr = Math.sin(ro), x1 = vx * cr - eu * sr, y1 = vx * sr + eu * cr, psi = Math.atan2(y1 * Math.cos(al) - et * Math.sin(al), x1);
        var ka = kadar(V.g, al, psi), nl = ka[0] / 18 | 0, l = list(s.v, s.b, nl, kreni, !kret), kd = ka[0] % 18; if (!ka[1]) ro -= psi;
        if (l.ok) s.zad = [l, kd]; else { /* dok ugao stiže: najbliži spreman */ if (!s.zad || !s.zad[0].ok || s.zad[0].k.indexOf(s.v + '/' + s.b + '/')) { s.zad = null; for (var o3 = 1; o3 < 9 && !s.zad; o3++) [nl - o3, nl + o3].forEach(function (i) { var w = listovi[s.v + '/' + s.b + '/' + i]; if (!s.zad && w && w.ok) s.zad = [w, kd]; }); } if (!s.zad) return; l = s.zad[0]; kd = s.zad[1]; }
        var c = V.d * (V.g ? 1.7 : 1.22) * (s.l ? .92 : .96 + rnd(s.r, 1) * .08) * G * f, x = W / 2 + (s.x + nx * z) * G, y = PY(m[2] + z * 1.1, s.y), zf = l.b.width / 6;
        /* senka koju cvet baca na ono iza sebe */
        if (!V.g) { X.globalCompositeOperation = 'source-atop'; X.globalAlpha = .44 * f; var ss = c * 1.12; X.drawImage(SENKA, x - ss / 2, y - ss * .44, ss, ss); X.globalCompositeOperation = 'source-over'; }
        X.globalAlpha = Math.min(1, (f - .3) * 2.2); if (s.ode) X.globalAlpha = Math.max(0, 1 - (t - s.ode) / 320);
        X.translate(x, y); X.rotate(ro); X.drawImage(slicica(l, kd, zf), -c / 2, -c / 2, c, c); X.setTransform(g, 0, 0, g, 0, 0);
        if (s.l) { X.globalCompositeOperation = 'source-atop'; X.globalAlpha = .5; X.drawImage(SENKA, x - c * .5, y - c * .5, c, c); X.globalCompositeOperation = 'source-over'; }
        X.globalAlpha = 1;
      });
      if (S.h > .01) hartija('f', S.h); return jos;
    }
    function mera(g) { var w = Math.round(W * g), h = Math.round(H * g); if (platno.width !== w || platno.height !== h) { platno.width = w; platno.height = h; } }
    function korak(t0) {
      var t = performance.now(), pr = zadnje ? t - zadnje : 16, dt = Math.min(60, pr); zadnje = t; var jos = false, w = 1 - Math.pow(.0022, dt / 1000);
      /* spor računar: u pokretu crta grublje, čim stane opet puna oštrina */
      if (pr > 25 && pr < 400) { if (++spor > 2 && step < STEP.length - 1) { step++; spor = 0; } } else if (pr < 19) { spor = Math.max(0, spor - 1); if (++brz > 90 && step) { step--; brz = 0; } } if (pr >= 19) brz = 0;
      if (MIRNO) w = 1; ['u', 'n', 'k', 'h', 'R', 'dno'].forEach(function (a) { var d = C[a] - S[a]; if (Math.abs(d) < .0012) S[a] = C[a]; else { S[a] += d * w; jos = true; } });
      stv = stv.filter(function (s) { return !s.ode || t - s.ode < 330; });
      stv.forEach(function (s) { if (!s.c || s.ode) return; for (var i = 0; i < 6; i++) { var d = s.c[i] - s.m[i]; if (Math.abs(d) < .002) s.m[i] = s.c[i]; else { s.m[i] += d * w; jos = true; } } });
      kret = jos; mera(jos ? puna * STEP[step] : puna); if (crtaj(t)) jos = true;
      if (jos) requestAnimationFrame(korak); else { traje = 0; if (kret || platno.width < Math.round(W * puna) - 1) { kret = false; mera(puna); crtaj(t); } }
    }
    new ResizeObserver(function () { var r = platno.getBoundingClientRect(); if (!r.width || !r.height) return; W = r.width; H = r.height; kreni(); }).observe(platno);
    if (o.prevlacenje !== false) {
      var hv = null, poslednji = 0; platno.addEventListener('pointerdown', function (e) { hv = e.clientX; poslednji = 0; platno.setPointerCapture(e.pointerId); platno.classList.add('drzi'); });
      platno.addEventListener('pointermove', function (e) { if (hv === null) return; poslednji = e.clientX - hv; C.u += poslednji * .009; hv = e.clientX; kreni(); });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { platno.addEventListener(n, function () { if (hv !== null) { C.u += Math.max(-.6, Math.min(.6, poslednji * .04)); kreni(); } hv = null; platno.classList.remove('drzi'); }); });
    }
    /* ostali uglovi hartije stižu tek kad zatrebaju */
    var spremno = {}; this.ucitajUglove = function () { if (!W) return; stv.forEach(function (s) { if (s.ode) return; var g = CVET[s.v].g; (g ? [2, 3, 1, 4] : [4, 5, 3, 6, 2, 7, 1]).forEach(function (n) { list(s.v, s.b, n); }); }); if (spremno[hart]) return; spremno[hart] = 1; var i = Math.round(S.u / (2 * PI) * NF), m = mHarte(); for (var q = 0; q <= NF / 2; q++) [i + q, i - q].forEach(function (a) { a = (a % NF + NF) % NF; ['b18', 'f18'].forEach(function (sl) { harta(hart, sl, a, m); }); }); };
    this.slika = function (v, boja) { kret = false; mera(2); crtaj(1e12); var m = document.createElement('canvas'), s = Math.min(platno.width, platno.height); m.width = m.height = v; var x = m.getContext('2d'); x.fillStyle = boja; x.fillRect(0, 0, v, v); x.drawImage(platno, (platno.width - s) / 2, (platno.height - s) / 2, s, s, 0, 0, v, v); kreni(); return m.toDataURL('image/jpeg', .85); };
    this.gotov = function () { return !traje; };
  }
  window.Buket = Buket; window.Buket.boje = BOJA;
})();
