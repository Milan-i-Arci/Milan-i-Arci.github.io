/* Buket od pravih fotografija cveća, složen u prostoru. Svaki cvet ima mesto na kupoli, a hartija, mašna i
   stabljike su unapred iscrtani iz 36 uglova. Crta se samo kad se nešto pomeri, bez grafičke kartice. */
(function () {
  var PI = Math.PI, VEZ = -1.75, VIS = 4.3, CY = -1, NF = 36, RAD = PI / 180;
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* p = koliko mesta zauzima, d = veličina fotografije, z = koliko viri, s = spljošti kad je sa strane, m = uspravan cvet */
  var CVET = {
    ruza: { p: .5, d: .86, z: .02 }, ranunkulus: { p: .48, d: .80, z: .03 }, bozur: { p: .64, d: 1.10, z: 0 }, lala: { p: .42, d: 1.06, z: .1, m: 1 },
    gerber: { p: .56, d: .94, z: .06 }, anemona: { p: .52, d: .85, z: .07 }, hortenzija: { p: .74, d: 1.30, z: -.02 }, ljiljan: { p: .66, d: 1.22, z: .13 },
    gipsofila: { p: .3, d: 1.0, z: .3, m: 1 }, eukaliptus: { p: .3, d: 1.5, z: .3, m: 1 }
  };
  var BOJA = { crvena: 'crvena', roze: 'roze', breskva: 'breskva', bela: 'bela', 'žuta': 'zuta', bordo: 'bordo', 'ljubičasta': 'ljubicasta', 'narandžasta': 'narandzasta', plava: 'plava' };
  var slike = {};
  function slika(put, gotovo) {
    var s = slike[put]; if (!s) { s = slike[put] = new Image(); s.decoding = 'async'; s.cekaju = []; s.onload = function () { var ima = function () { s.ok = true; s.cekaju.splice(0).forEach(function (f) { f(); }); }; s.decode ? s.decode().then(ima, ima) : ima(); }; s.src = put; }
    if (!s.ok && gotovo && s.cekaju.indexOf(gotovo) < 0) s.cekaju.push(gotovo); return s;
  }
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
  /* cvet umanjen na veličinu u kojoj se crta: jednom, pa se posle samo prepisuje */
  function umanji(im, sir) {
    var c = Math.ceil(Math.log(sir / 24) / .16), w = Math.round(24 * Math.exp(c * .16)); if (w >= im.width * .92) return im;
    var m = im.mali || (im.mali = {}); if (m[w]) return m[w]; var p = document.createElement('canvas'); p.width = w; p.height = Math.round(im.height * w / im.width); var x = p.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, p.width, p.height); return (m[w] = p);
  }
  var STEP = [1, .8, .65, .52];
  function Buket(platno, o) {
    o = o || {}; var X = platno.getContext('2d'), W = 0, H = 0, G = 1, puna = Math.min(devicePixelRatio || 1, 2), stv = [], hart = 'krem', vidi = o.hartija !== false ? 1 : 0;
    var S = { u: o.ugao || .3, n: 0, k: .8, h: vidi }, C = { u: o.ugao || .3, n: 0, k: .8, h: vidi }, traje = 0, zadnje = 0, spor = 0, brz = 0, step = 0, kret = false, oznaka = 0;
    var kreni = function () { if (!traje && W) { traje = 1; zadnje = 0; requestAnimationFrame(korak); } };
    function sprajt(st) { var ime = st.v === 'eukaliptus' ? 'eukaliptus-' + (1 + st.r % 2) : st.v + '-' + st.b; return slika('img/c/' + ime + '.webp', kreni); }
    function rnd(i, j) { var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); }

    /* raspored: iste vrste se ne dodiruju, zelenilo i gipsofila idu između i po ivici */
    function rasporedi() {
      var gl = stv.filter(function (s) { return s.v !== 'gipsofila' && s.v !== 'eukaliptus' && !s.ode; }), sp = stv.filter(function (s) { return (s.v === 'gipsofila' || s.v === 'eukaliptus') && !s.ode; });
      var n = gl.length, A = 0; gl.forEach(function (s) { A += CVET[s.v].p * CVET[s.v].p; }); A += sp.length * .03;
      var Rk = Math.max(.36, Math.sqrt(A) * (A > 5 ? .56 - Math.min(.1, (A - 5) * .012) : .56)), T = 1.18, br = {}, uk = {}, st = [];
      C.k = Math.max(.62, Math.min(1.45, (Rk + .12) / 1.12)); var dno = VEZ + 1.70 * C.k;
      var naKupoli = function (t, a, iz) { var te = t * T, r = Math.sin(te) * Rk / Math.sin(T), y = dno + (Math.cos(te) - Math.cos(T)) * Rk * .95, nx = Math.sin(te * .82) * Math.cos(a), ny = Math.sin(te * .82) * Math.sin(a), nz = Math.cos(te * .82); return [Math.cos(a) * r + nx * iz, Math.sin(a) * r + ny * iz, y + nz * iz, nx, ny, nz]; };
      gl.forEach(function (s) { (br[s.v] = br[s.v] || []).push(s); }); for (var k in br) uk[k] = br[k].length;
      for (var i = 0; i < n; i++) {
        var te = n === 1 ? 0 : Math.sqrt((i + .3) / n) * (n < 4 ? .75 : 1), a = i * 2.39996 + .6, q = naKupoli(te, a, 0), naj = null, nv = -1e9;
        for (var v in br) if (br[v].length) { var oc = br[v].length / uk[v] * .5 + CVET[v].p * .1; st.forEach(function (z) { if (z[0] === v) { var d = (z[1] - q[0]) * (z[1] - q[0]) + (z[2] - q[1]) * (z[2] - q[1]) + (z[3] - q[2]) * (z[3] - q[2]); oc -= Math.exp(-d / .5); } }); if (oc > nv) { nv = oc; naj = v; } }
        var s = br[naj].shift(); s.c = naKupoli(te, a, CVET[naj].z + rnd(i, 2) * .07 - .02); st.push([naj, q[0], q[1], q[2]]);
      }
      var ie = 0, ig = 0, ne = sp.filter(function (s) { return s.v === 'eukaliptus'; }).length, ng = sp.length - ne;
      sp.forEach(function (s) { if (s.v === 'eukaliptus') { s.c = naKupoli(n ? .98 : .55, (ie + .5) / ne * PI * 2 + .35, .12); ie++; } else { s.c = naKupoli(n ? .35 + .6 * Math.sqrt((ig + .5) / ng) : .5, ig * 2.39996 + 1.4, .2); ig++; } });
      stv.forEach(function (s) { if (s.c && !s.m) { s.m = s.c.slice(); } }); C.R = Rk; C.dno = dno; if (S.R === undefined) { S.R = Rk; S.dno = dno; S.k = C.k; }
    }
    /* s: {vrsta:{n,b}} ; ostaju iste stabljike, dodaju se nove i odlaze višak */
    this.postavi = function (sas, h, odmah) {
      var t = performance.now(), red = 0; if (h) hart = h;
      for (var v in CVET) {
        var z = sas[v] || { n: 0 }, b = BOJA[z.i] || z.i || 'bela', ima = stv.filter(function (s) { return s.v === v && !s.ode; });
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
      var vrhY = (S.dno || -.2) + R * .95 + (stv.some(function (s) { return s.v === 'eukaliptus'; }) ? .72 : .45), dnoY = VEZ - 1.18 * S.k, vis = Math.max(2.6, vrhY - dnoY); S.sy = ((vrhY + dnoY) / 2 - CY) * (1 - S.n) + ((S.dno || -.2) + .35 - CY) * S.n;
      G = Math.min(H / (vis * 1.05), W / (R * 2 + 1.35), H / 3.1); if (S.n > 0) G = G * (1 - S.n) + Math.min(H, W) / (R * 2 + 1.35) * S.n;
      if (S.h > .01) hartija('b', S.h);
      var co = Math.cos(S.u), si = Math.sin(S.u), L = [], dole = stv.some(function (s) { return !s.ode && t > s.t; });
      if (dole) for (var j = 0; j < 14; j++) { var aj = j * PI * 2 / 14 + .3, rr = R * (j % 2 ? .98 : .74); L.push({ l: 1, r: j, m: [Math.cos(aj) * rr, Math.sin(aj) * rr, (S.dno || 0) - .06 + (j % 2 ? 0 : .12), Math.cos(aj) * .8, Math.sin(aj) * .8, .5] }); }
      stv.forEach(function (s) { L.push(s); });
      L.forEach(function (s) { var m = s.m; if (!m) return; s.x = m[0] * co - m[1] * si; s.y = m[0] * si + m[1] * co; s.nx = m[3] * co - m[4] * si; s.ny = m[3] * si + m[4] * co; s.dub = -s.y * ce + m[2] * se + (s.l ? -.5 : 0) + (s.v === 'eukaliptus' ? -.35 : 0); });
      L.sort(function (a, b) { return a.dub - b.dub; });
      L.forEach(function (s) {
        if (!s.m) return; var im = s.l ? slika('img/c/list.webp', kreni) : sprajt(s); if (!im.ok) return;
        var f = 1, z = 0; if (!s.l) { var p = (t - s.t) / 620; if (p < 0) { jos = true; return; } if (p < 1) { jos = true; var q = 1 - Math.pow(1 - p, 3); f = q * (1 + .12 * Math.sin(p * PI)); z = (1 - q) * .75; } if (s.ode) { var e = (t - s.ode) / 320; if (e < 1) jos = true; f *= Math.max(0, 1 - e); z = Math.min(1, e) * .4; } }
        var c = CVET[s.v] || { d: .85 }, d = c.d * (s.l ? 1 : .94 + rnd(s.r, 1) * .12) * G, k = d / (s.v === 'eukaliptus' ? 926 : s.v === 'gipsofila' ? 682 : s.v === 'lala' ? 682 : s.l ? 402 : Math.max(im.width, im.height));
        var x = W / 2 + (s.x + s.nx * z) * G, y = PY(s.m[2] + z * 1.1, s.y), gore = s.m[5] * ce + s.ny * se, ka = -s.ny * ce + s.m[5] * se, nag = Math.atan2(s.nx, Math.max(.25, gore));
        var iw = im.width, ih = im.height; im = umanji(im, iw * k * g); X.save(); X.translate(x, y); X.globalAlpha = Math.min(1, f * 1.4);
        if (c.m || s.l) { X.rotate((s.l ? PI + Math.atan2(s.nx, gore) : nag * .95) + (rnd(s.r, 4) - .5) * .3); X.scale(rnd(s.r, 3) > .5 ? 1 : -1, 1); k *= f; if (s.v === 'eukaliptus') X.drawImage(im, -iw * k / 2, -ih * k * .62, iw * k, ih * k); else if (s.v === 'lala' && S.n < .5) X.drawImage(im, -iw * k / 2, -ih * k * .40, iw * k, ih * k); else X.drawImage(im, -iw * k / 2, -ih * k * .5, iw * k, ih * k); }
        else { /* glava cveta: nagne se ka spolja i skrati kad gleda u stranu */
          var pr = Math.atan2(s.nx, gore), sk = .72 + .28 * Math.max(0, Math.min(1, ka * 1.35)); X.rotate(pr); X.scale(1, sk); X.rotate(-pr + nag * .55 + (rnd(s.r, 4) - .5) * .5); X.scale(rnd(s.r, 3) > .5 ? 1 : -1, 1); k *= f; X.drawImage(im, -iw * k / 2, -ih * k / 2, iw * k, ih * k); }
        X.restore();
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
    var spremno = {}; this.ucitajUglove = function () { if (spremno[hart] || !W) return; spremno[hart] = 1; var i = Math.round(S.u / (2 * PI) * NF), m = mHarte(); for (var q = 0; q <= NF / 2; q++) [i + q, i - q].forEach(function (a) { a = (a % NF + NF) % NF; ['b18', 'f18'].forEach(function (sl) { harta(hart, sl, a, m); }); }); };
    this.slika = function (v, boja) { kret = false; mera(2); crtaj(1e12); var m = document.createElement('canvas'), s = Math.min(platno.width, platno.height); m.width = m.height = v; var x = m.getContext('2d'); x.fillStyle = boja; x.fillRect(0, 0, v, v); x.drawImage(platno, (platno.width - s) / 2, (platno.height - s) / 2, s, s, 0, 0, v, v); kreni(); return m.toDataURL('image/jpeg', .85); };
    this.gotov = function () { return !traje; };
  }
  window.Buket = Buket; window.Buket.boje = BOJA;
})();
