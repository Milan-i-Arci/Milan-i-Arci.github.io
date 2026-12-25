/* Zavesa kabine (nacrtana u traku po traku od fotografije pliša), etikete koje se njišu, otkrivanje slika i "otvoreno sada". Bez spoljnih biblioteka. */
(function () {
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- zavesa ---------- */
  var K = document.querySelector('[data-kabina]'), P = K.querySelector('canvas'), x = P.getContext('2d');
  var izgledi = [].slice.call(K.querySelectorAll('.izgled')), dug = [].slice.call(document.querySelectorAll('.izbor button'));
  var T = new Image(), spremna = false, w, h, sada = 0, zeljen = 0, radi = false, dira = false, o = 0, BR = 34, brz = 1, zbir = 0, kad = 0, preth = 0; /* brz < 1: na slabom računaru zavesa se u pokretu crta sitnije, a kad stane u punoj oštrini */
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ulaz(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function izlaz(t) { return 1 - Math.pow(1 - t, 4); }
  function mera() { w = K.clientWidth; h = K.clientHeight; }
  /* g = koliko je zavesa razmaknuta gore, d = dole (donji kraj kasni za gornjim) */
  function crtaj(g, d, gustina) {
    var pw = Math.round(w * gustina), ph = Math.round(h * gustina);
    if (P.width !== pw || P.height !== ph) { P.width = pw; P.height = ph; }
    x.setTransform(gustina, 0, 0, gustina, 0, 0); x.clearRect(0, 0, w, h);
    var otvor = Math.min(h * .7, w - Math.max(44, w * .12)), sred = w / 2, skup = (w - otvor) / 2;
    var sh = T.height, sw = Math.min(T.width / 2, sred * sh / h * 1.25);
    [0, 1].forEach(function (strana) {
      var eg = lerp(sred + 3, skup, g), ed = lerp(sred + 3, skup * .94, d), zg = 1 - eg / sred, zd = 1 - ed / sred;
      function mesto(u, e, z) { return e * (u + z * .55 * Math.sin(u * 6.283 * 5) / 31.4); }
      /* senka ivice na zadnjem zidu kabine */
      if (g > .02) {
        var s = x.createLinearGradient(0, 0, 46, 0); s.addColorStop(0, 'rgba(42,4,20,.34)'); s.addColorStop(1, 'rgba(42,4,20,0)');
        x.setTransform(strana ? -gustina : gustina, 0, (strana ? -1 : 1) * gustina * (ed - eg) / h, gustina, (strana ? w - eg : eg) * gustina, 0); x.fillStyle = s; x.fillRect(-2, 0, 48, h);
      }
      for (var i = 0; i < BR; i++) {
        var a = i / BR, b = (i + 1) / BR, ag = mesto(a, eg, zg), bg = mesto(b, eg, zg) + .8, ad = mesto(a, ed, zd), smer = strana ? -1 : 1, x0 = strana ? w - ag : ag;
        x.setTransform(smer * gustina, 0, smer * gustina * (ad - ag) / h, gustina, x0 * gustina, 0);
        x.drawImage(T, strana ? T.width - (a * sw) - sw / BR : T.width / 2 - sw + a * sw, 0, sw / BR, sh, 0, 0, bg - ag, h);
        var t = zg * (.5 - .5 * Math.cos(6.283 * (a * 5 + .1))) * .62; if (t > .01) { x.fillStyle = 'rgba(28,1,11,' + t.toFixed(3) + ')'; x.fillRect(0, 0, bg - ag, h); }
      }
    });
    x.setTransform(1, 0, 0, 1, 0, 0);
  }
  /* tkanina se unapred smanji na visinu kabine, da se u pokretu ne preračunava velika fotografija */
  var IZV = null; function tkaj(v) { v = Math.min(Math.round(v), IZV.naturalHeight); if (T.height === v) return; var c = document.createElement('canvas'); c.height = v; c.width = Math.round(IZV.naturalWidth * v / IZV.naturalHeight); c.getContext('2d').drawImage(IZV, 0, 0, c.width, c.height); T = c; }
  function mir() { var r = Math.min(devicePixelRatio || 1, 2); tkaj(h * r); crtaj(o, o, Math.min(devicePixelRatio || 1, 2)); }
  function pokret(od, doo, ms, kriva, kraj) {
    var t0 = null, kasni = .16, r = Math.min(w > 700 ? 1 : 1.5, devicePixelRatio || 1) * brz; tkaj(h * r);
    function k(t) {
      if (t0 === null) t0 = t; else zbir += t - preth; preth = t; kad++; var p = (t - t0) / ms;
      var g = kriva(Math.min(1, p)), d = kriva(Math.max(0, Math.min(1, p - kasni)));
      crtaj(lerp(od, doo, g), lerp(od, doo, d), r);
      if (p < 1 + kasni) requestAnimationFrame(k); else { if (zbir / kad > 30 && brz > .6) brz = .6; zbir = kad = 0; o = doo; mir(); kraj && kraj(); }
    } requestAnimationFrame(k);
  }
  function kadJe(i) { var s = izgledi[i].querySelector('img'); s.loading = 'eager'; return Promise.race([s.decode ? s.decode().catch(function () { }) : Promise.resolve(), new Promise(function (r) { setTimeout(r, 2500); })]); }
  function oznaci(i) { dug.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i); }); }
  function prikazi(i) { izgledi.forEach(function (e, j) { e.classList.toggle('tu', j === i); }); sada = i; }
  function menjaj() {
    if (MIRNO || !spremna) { prikazi(zeljen); return; }
    if (radi || zeljen === sada) return; radi = true;
    var slika = kadJe(zeljen);
    pokret(1, 0, 620, ulaz, function () {
      var cilj = zeljen; Promise.all([slika, kadJe(cilj)]).then(function () { prikazi(cilj); pokret(0, 1, 1150, izlaz, function () { radi = false; menjaj(); }); });
    });
  }
  function izaberi(i) { zeljen = i; oznaci(i); menjaj(); }
  dug.forEach(function (b, i) { b.addEventListener('click', function () { dira = true; izaberi(i); }); });
  mera(); addEventListener('resize', function () { mera(); if (spremna && !radi) mir(); });
  T.onload = function () {
    IZV = T; spremna = true; if (MIRNO) { o = 1; mir(); return; }
    o = 0; radi = true; mir();
    kadJe(0).then(function () { setTimeout(function () { pokret(0, 1, 1500, izlaz, function () { radi = false; menjaj(); krug(); }); }, 350); });
  };
  T.src = 'img/zavesa' + (innerWidth * (devicePixelRatio || 1) > 1300 ? '' : '-m') + '.webp';
  /* sama prođe jednom kroz svih pet izgleda, pa stane; prvi dodir je zaustavlja */
  var vidi = true, n = 0; if (window.IntersectionObserver) new IntersectionObserver(function (l) { vidi = l[0].isIntersecting; }).observe(K);
  function krug() { setTimeout(function () { if (dira) return; if (vidi && !document.hidden) { izaberi(++n % izgledi.length); } if (n < izgledi.length) krug(); }, 5200); }

  /* ime u zaglavlju se pojavi tek kad veliki naslov ode sa ekrana */
  if (window.IntersectionObserver) new IntersectionObserver(function (l) { document.querySelector('.vrh').classList.toggle('naslov-tu', l[0].isIntersecting); }, { rootMargin: '-68px 0px 0px 0px' }).observe(document.querySelector('.uvod h1'));

  /* ---------- etikete se zanjišu od skrolovanja i kad pređete mišem ---------- */
  var S = document.querySelector('[data-sipka]'), E = [].slice.call(S.children).map(function (e, i) { return { e: e, u: 0, v: 0, m: 1 + (i * 37 % 10) / 16 }; }), ide = false, py = scrollY;
  function njisi() { var ziv = false; E.forEach(function (t) { t.v += -t.u * .02 * t.m; t.v *= .972; t.u += t.v; if (Math.abs(t.u) + Math.abs(t.v) > .02) ziv = true; else t.u = t.v = 0; t.e.style.setProperty('--n', t.u.toFixed(2) + 'deg'); }); if (ziv) requestAnimationFrame(njisi); else ide = false; }
  function kreni() { if (!ide) { ide = true; requestAnimationFrame(njisi); } }
  if (!MIRNO) {
    addEventListener('scroll', function () { var d = scrollY - py; py = scrollY; var r = S.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; E.forEach(function (t) { t.v = Math.max(-.7, Math.min(.7, t.v + d * .0035 * t.m)); }); kreni(); }, { passive: true });
    E.forEach(function (t) { t.e.addEventListener('pointerenter', function (ev) { if (ev.pointerType !== 'mouse') return; t.v += ev.movementX < 0 ? .7 : -.7; kreni(); }); });
  }

  /* ---------- slike se otvaraju kao zavesa ---------- */
  if (!MIRNO && window.IntersectionObserver) {
    var io = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { e.target.firstElementChild.classList.add('vidi'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('.proba .slika,.izbliza .a,.izbliza .b').forEach(function (e) { var u = document.createElement('div'); u.className = 'otkrij'; u.style.height = '100%'; while (e.firstChild) u.appendChild(e.firstChild); e.appendChild(u); io.observe(e); });
  }

  /* ---------- "Otvoreno sada" po beogradskom vremenu; radno vreme je u data-radno (0 = nedelja) ---------- */
  var R0 = document.querySelector('[data-radno]'), R = JSON.parse(R0.dataset.radno);
  function osvezi() {
    var d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Belgrade' })), n = d.getHours() * 60 + d.getMinutes();
    var m = function (s) { var p = s.split(':'); return p[0] * 60 + +p[1]; }, r = R[d.getDay()], ot = !!r && n >= m(r[0]) && n < m(r[1]);
    R0.classList.toggle('radi', ot); R0.children[0].hidden = !ot; R0.children[1].hidden = ot;
    document.querySelectorAll('[data-dan]').forEach(function (e) { e.classList.toggle('danas', e.dataset.dan.split(',').indexOf(String(d.getDay())) > -1); });
  }
  osvezi(); setInterval(osvezi, 60000);
})();
