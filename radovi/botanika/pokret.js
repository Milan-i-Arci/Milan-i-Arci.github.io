/* Pokret na stranama: uvodni snimak, buket koji raste, harmonika vrsta, izlog i ulazak slika. Prelazi idu po vremenu, pa se uvek završe. */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); };
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, ST = navigator.connection && navigator.connection.saveData;

  /* uvod: pet cvetova po 4,6 sekundi; dodir na ime vodi na trenutak kad se taj cvet otvara */
  var uv = $('.uvod');
  if (uv) (function () {
    var v = $('video', uv), im = $$('[data-cv]', uv), T = 4.6, sad = -1, hoce = !MIRNO && !ST, vidi = true, mob = matchMedia('(max-width:820px)').matches; if (mob) v.poster = v.dataset.posterMob;
    function stanje() { if (hoce && !v.src) { v.src = mob ? v.dataset.mob : v.dataset.src; v.addEventListener('loadedmetadata', function () { if (v.currentTime < .1) v.currentTime = 3.4; }, { once: true }); } if (hoce && vidi) { var p = v.play(); if (p) p.catch(function () { }); } else v.pause(); }
    function koji(i, f) { if (i !== sad) { sad = i; im.forEach(function (b, j) { b.classList.toggle('jeste', j === i); b.setAttribute('aria-pressed', j === i); }); uv.dataset.cvet = i; } if (im[i]) im[i].style.setProperty('--f', f); }
    /* cvet i se otvara u i*T; na telefonu i laptopu isto */
    setInterval(function () { if (!v.src || document.hidden || !vidi) return; var t = v.currentTime / T, i = Math.floor(t) % 5; koji(i, (t % 1).toFixed(3)); }, 120);
    im.forEach(function (b, i) { b.addEventListener('click', function () { if (!v.src) v.src = mob ? v.dataset.mob : v.dataset.src; var ide = function () { v.currentTime = i * T + (hoce ? .12 : 3.4); koji(i, 0); }; v.readyState ? ide() : v.addEventListener('loadedmetadata', ide, { once: true }); }); });
    new IntersectionObserver(function (l) { vidi = l[l.length - 1].isIntersecting; stanje(); }).observe(uv);
    if (document.readyState === 'complete') stanje(); else addEventListener('load', stanje);
    var vrh = $('.vrh'), pr = function () { vrh.classList.toggle('puno', scrollY > 40); }; addEventListener('scroll', pr, { passive: true }); pr();
  })();

  /* buket raste: svaki korak dodaje svoje cveće */
  var ra = $('[data-raste]');
  if (ra && window.Buket) (function () {
    var KOR = [{ eukaliptus: { n: 5 }, ruskus: { n: 5 } }], dodaj = [{ bozur: { n: 3, i: 'roze' } }, { ruza: { n: 6, i: 'breskva' }, ranunkulus: { n: 6, i: 'bela' } }, { gipsofila: { n: 5, i: 'bela' } }, {}];
    dodaj.forEach(function (d) { KOR.push(Object.assign({}, KOR[KOR.length - 1], d)); });
    var B = new Buket($('canvas', ra), { ugao: 0 }), sad = -1, clanci = $$('[data-korak]', ra), tu = false;
    window.__raste = B; B.postavi({}, 'krem', true);
    function korak(i) { if (i === sad || !tu) return; sad = i; clanci.forEach(function (c, j) { c.classList.toggle('jeste', j === i); }); B.postavi(KOR[i], 'krem'); B.naUgao(i * .22); if (i === 4) B.ucitajUglove(); ra.classList.toggle('kraj', i === 4); }
    function gde() { var naj = 0, sr = innerHeight * (innerWidth > 820 ? .55 : .8); clanci.forEach(function (c, i) { if (c.getBoundingClientRect().top < sr) naj = i; }); korak(naj); }
    new IntersectionObserver(function (l) { tu = l[l.length - 1].isIntersecting; if (tu) gde(); }, { rootMargin: '0px 0px -25% 0px' }).observe(ra); addEventListener('scroll', function () { if (tu) gde(); }, { passive: true });
    $('canvas', ra).addEventListener('pointerdown', function () { B.ucitajUglove(); ra.classList.add('okretao'); });
  })();

  /* vrste cveća */
  $$('[data-harm]').forEach(function (h) {
    var a = $$('article', h), otvori = function (x) { a.forEach(function (c) { var j = c === x; c.classList.toggle('jeste', j); $('button', c).setAttribute('aria-expanded', j); $('.h-t', c).inert = !j; }); };
    a.forEach(function (c) { $('.h-t', c).inert = !c.classList.contains('jeste'); $('button', c).addEventListener('click', function () { otvori(c); }); c.addEventListener('click', function (e) { if (!e.target.closest('a') && !c.classList.contains('jeste')) otvori(c); }); });
  });

  /* izlog: sledeća slika se otvara kao cvet, iz sredine */
  $$('[data-izlog]').forEach(function (z) {
    var f = $$('.i-f', z), b = $$('[data-i]', z), sad = 0, red = 2, tajmer = 0, dirano = false;
    function na(i) { if (i === sad) return; f[sad].classList.remove('jeste'); f[sad].tabIndex = -1; b[sad].classList.remove('jeste'); sad = i; var x = f[i]; x.style.zIndex = red++; x.classList.remove('otv'); void x.offsetWidth; x.classList.add('jeste', 'otv'); x.tabIndex = 0; b[i].classList.add('jeste'); }
    b.forEach(function (d, i) { d.addEventListener('click', function () { dirano = true; clearInterval(tajmer); na(i); }); });
    if (!MIRNO) new IntersectionObserver(function (l) { clearInterval(tajmer); if (l[0].isIntersecting && !dirano) tajmer = setInterval(function () { na((sad + 1) % f.length); }, 4800); }, { threshold: .4 }).observe(z);
  });

  /* ulazak: slika se otvori kad stigne na ekran */
  if (!MIRNO && 'IntersectionObserver' in window) { var io = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('tu'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -18% 0px' }); $$('[data-ulaz]').forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight * .8) { e.classList.add('ceka'); io.observe(e); } }); }

  /* iz radionice: redovi slika klize u suprotnim smerovima dok se skroluje */
  var kl = $('[data-klizi]');
  if (kl) (function () {
    var r = $$('.t-r', kl), ceka = false, tu = false;
    function crtaj() { ceka = false; var q = kl.getBoundingClientRect(), t = MIRNO ? .5 : Math.max(0, Math.min(1, (innerHeight - q.top) / (innerHeight + q.height))); r.forEach(function (d, i) { var m = Math.max(0, d.scrollWidth - innerWidth), x = i ? 1 - t : t; d.style.transform = 'translate3d(' + (-m * (.08 + .8 * x)).toFixed(1) + 'px,0,0)'; }); }
    function zovi() { if (tu && !ceka) { ceka = true; requestAnimationFrame(crtaj); } }
    new IntersectionObserver(function (l) { tu = l[l.length - 1].isIntersecting; zovi(); }, { rootMargin: '200px' }).observe(kl); addEventListener('scroll', zovi, { passive: true }); addEventListener('resize', zovi); kl.addEventListener('load', zovi, true);
  })();

  /* izbor po vrsti: svi buketi i galerija */
  function cipovi(kut, f) { $$('.cip button', kut).forEach(function (b) { b.addEventListener('click', function () { $$('.cip button', kut).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); f(b.dataset.f); }); }); }
  function ima(e, f) { return !f || e.dataset.vrsta.split(' ').indexOf(f) >= 0; }
  var kat = $('[data-kat]');
  if (kat) (function () {
    var a = $$('article', kat);
    function slozi(f) {
      var v = a.filter(function (c) { c.hidden = !ima(c, f); c.className = ''; return !c.hidden; }), n = v.length, k = innerWidth > 1100 ? 3 : 2, o = n % k;
      if (o === 1) { if (k === 3 && n > 3) v.slice(-4).forEach(function (c) { c.className = 's3'; }); else v[n - 1].className = 's6'; } else if (o === 2) v.slice(-2).forEach(function (c) { c.className = 's3'; });
    }
    var sad = ''; cipovi($('.svi'), function (f) { sad = f; slozi(f); }); slozi(''); matchMedia('(min-width:1101px)').addEventListener('change', function () { slozi(sad); });
  })();

  /* galerija: redovi iste visine, pune širine, bez praznina */
  var zid = $('[data-zid]');
  if (zid) (function () {
    var a = $$('a', zid), sad = '', sirina = 0; a.forEach(function (x) { x.o = parseFloat(x.style.getPropertyValue('--o')); });
    function slozi(silom) {
      var W = zid.clientWidth; if (W === sirina && !silom) return; sirina = W;
      var v = a.filter(function (x) { var j = ima(x, sad); x.classList.toggle('van', !j); x.tabIndex = j ? 0 : -1; return j; }), g = W < 700 ? 8 : 12, H = W < 700 ? 220 : Math.max(280, W * .235), n = v.length, D = [0], P = [];
      for (var i = 1; i <= n; i++) { D[i] = Infinity; for (var j = i - 1, z = 0; j >= 0 && i - j < 9; j--) { z += v[j].o; var h = (W - g * (i - j - 1)) / z, c = D[j] + Math.pow(Math.log(h / H), 2) + (h > H * 2 ? 9 : 0); if (c < D[i]) { D[i] = c; P[i] = j; } } }
      var red = []; for (i = n; i > 0; i = P[i]) red.unshift([P[i], i]); var y = 0;
      red.forEach(function (r) { var z = 0, x = 0, k; for (k = r[0]; k < r[1]; k++) z += v[k].o; var h = (W - g * (r[1] - r[0] - 1)) / z; for (k = r[0]; k < r[1]; k++) { var s = v[k].style; s.width = h * v[k].o + 'px'; s.height = h + 'px'; s.transform = 'translate(' + x + 'px,' + y + 'px)'; x += h * v[k].o + g; } y += h + g; });
      zid.style.height = y - g + 'px';
    }
    zid.classList.add('slozen'); slozi(); new ResizeObserver(function () { slozi(); }).observe(zid); cipovi(zid.parentElement, function (f) { sad = f; slozi(true); });
  })();

  /* biljke u saksiji: koliko je zemlja suva i da li je vreme za vodu */
  var sk = $('[data-saksija]');
  if (sk) (function () {
    var t = $$('[role=tab]', sk), f = $$('.sa-s', sk), k = $('#dana'), mok = $('.mok', sk), broj = $('[data-dan]', sk), rec = $$('[data-pr]', sk), sad = 0;
    function racun() {
      var d = +k.value, m = +t[sad].dataset.dana, q = d / m, i = q < .4 ? 0 : q < 1 ? 1 : q < 1.5 ? 2 : 3;
      broj.textContent = d; k.style.setProperty('--v', (d - 2) / 28 * 100 + '%'); mok.style.setProperty('--s', (4 + Math.min(1.35, q) * 68).toFixed(1) + '%'); rec.forEach(function (p, j) { p.hidden = j !== i; });
    }
    function na(i, fokus) {
      if (i === sad) return; f.forEach(function (x) { x.classList.remove('pre', 'otv'); }); f[sad].classList.remove('jeste'); f[sad].classList.add('pre'); f[i].classList.add('jeste', 'otv'); sad = i;
      t.forEach(function (x, j) { x.setAttribute('aria-selected', j === i); x.tabIndex = j === i ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = j !== i; }); if (fokus) t[i].focus(); racun();
    }
    t.forEach(function (b, i) { b.addEventListener('click', function () { na(i); }); b.addEventListener('keydown', function (e) { var s = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (s) { e.preventDefault(); na((i + s + t.length) % t.length, true); } }); });
    k.addEventListener('input', racun); racun();
  })();
})();
