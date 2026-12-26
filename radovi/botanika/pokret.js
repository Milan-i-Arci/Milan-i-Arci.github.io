/* Pokret na stranama: uvodni snimak, buket koji raste, harmonika vrsta, izlog i ulazak slika. Prelazi idu po vremenu, pa se uvek završe. */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); };
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, ST = navigator.connection && navigator.connection.saveData;

  /* uvod: pet cvetova po 4,6 sekundi; dodir na ime vodi na trenutak kad se taj cvet otvara */
  var uv = $('.uvod');
  if (uv) (function () {
    var v = $('video', uv), pz = $('[data-pauza]', uv), im = $$('[data-cv]', uv), T = 4.6, sad = -1, hoce = !MIRNO && !ST, vidi = true, mob = matchMedia('(max-width:820px)').matches; if (mob) v.poster = v.dataset.posterMob;
    function stanje() { if (hoce && !v.src) { v.src = mob ? v.dataset.mob : v.dataset.src; v.addEventListener('loadedmetadata', function () { if (v.currentTime < .1) v.currentTime = 3.4; }, { once: true }); } if (hoce && vidi) { var p = v.play(); if (p) p.catch(function () { }); } else v.pause(); pz.classList.toggle('stoji', !hoce); uv.classList.toggle('stoji', !hoce); }
    function koji(i, f) { if (i !== sad) { sad = i; im.forEach(function (b, j) { b.classList.toggle('jeste', j === i); b.setAttribute('aria-pressed', j === i); }); uv.dataset.cvet = i; } if (im[i]) im[i].style.setProperty('--f', f); }
    /* cvet i se otvara u i*T; na telefonu i laptopu isto */
    setInterval(function () { if (!v.src || document.hidden || !vidi) return; var t = v.currentTime / T, i = Math.floor(t) % 5; koji(i, (t % 1).toFixed(3)); }, 120);
    im.forEach(function (b, i) { b.addEventListener('click', function () { if (!v.src) v.src = mob ? v.dataset.mob : v.dataset.src; var ide = function () { v.currentTime = i * T + (hoce ? .12 : 3.4); koji(i, 0); }; v.readyState ? ide() : v.addEventListener('loadedmetadata', ide, { once: true }); }); });
    pz.addEventListener('click', function () { hoce = !hoce; stanje(); });
    new IntersectionObserver(function (l) { vidi = l[l.length - 1].isIntersecting; stanje(); }).observe(uv);
    if (document.readyState === 'complete') stanje(); else addEventListener('load', stanje);
    var vrh = $('.vrh'), pr = function () { vrh.classList.toggle('puno', scrollY > 40); }; addEventListener('scroll', pr, { passive: true }); pr();
  })();

  /* buket raste: svaki korak dodaje svoje cveće */
  var ra = $('[data-raste]');
  if (ra && window.Buket) (function () {
    var KOR = [{ eukaliptus: { n: 7 } }, { eukaliptus: { n: 7 }, bozur: { n: 3, i: 'roze' }, ruza: { n: 4, i: 'crvena' } }, { eukaliptus: { n: 7 }, bozur: { n: 3, i: 'roze' }, ruza: { n: 4, i: 'crvena' }, ranunkulus: { n: 6, i: 'breskva' }, anemona: { n: 4, i: 'bela' } }];
    KOR[3] = Object.assign({ gipsofila: { n: 6, i: 'bela' } }, KOR[2]); KOR[4] = KOR[3];
    var B = new Buket($('canvas', ra), { ugao: 0 }), sad = -1, clanci = $$('[data-korak]', ra), tu = false;
    window.__raste = B; B.postavi({}, 'krem', true);
    function korak(i) { if (i === sad || !tu) return; sad = i; clanci.forEach(function (c, j) { c.classList.toggle('jeste', j === i); }); B.postavi(KOR[i], 'krem'); B.naUgao(i * .22); if (i === 4) B.ucitajUglove(); ra.classList.toggle('kraj', i === 4); }
    function gde() { var naj = 0, sr = innerHeight * (innerWidth > 820 ? .55 : .8); clanci.forEach(function (c, i) { if (c.getBoundingClientRect().top < sr) naj = i; }); korak(naj); }
    new IntersectionObserver(function (l) { tu = l[l.length - 1].isIntersecting; if (tu) gde(); }, { rootMargin: '0px 0px -25% 0px' }).observe(ra); addEventListener('scroll', function () { if (tu) gde(); }, { passive: true });
    $('canvas', ra).addEventListener('pointerdown', function () { B.ucitajUglove(); ra.classList.add('okretao'); });
  })();

  /* deset vrsta */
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
})();
