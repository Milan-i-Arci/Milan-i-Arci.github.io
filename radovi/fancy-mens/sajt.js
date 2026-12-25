/* Slike koje se otkrivaju u prugama, krojački metar koji klizi sa skrolovanjem i "otvoreno sada". Bez spoljnih biblioteka. */
(function () {
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- pruge ---------- */
  /* češalj od N zubaca kao jedan poligon; sir = koliki deo pruge je otvoren (0 do 1) */
  function cesalj(N, sir) {
    var t = ['0% 0%'], k = 100 / N;
    for (var i = 0; i < N; i++) { var a = i * k, b = a + k * sir + (sir === 1 ? .05 : 0); t.push(a + '% 0%', a + '% 100%', b + '% 100%', b + '% 0%'); }
    return 'polygon(' + t.join(',') + ')';
  }
  if (!MIRNO && window.IntersectionObserver) {
    var io = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { otvori(e.target.firstElementChild); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -14% 0px' });
    var otvori = function (s) { requestAnimationFrame(function () { requestAnimationFrame(function () { s.classList.add('vidi'); }); }); setTimeout(function () { s.classList.add('gotovo'); }, 1500); };
    document.querySelectorAll('.slika').forEach(function (d) {
      var s = d.querySelector('img'), n = Math.max(7, Math.min(26, Math.round(d.clientWidth / 48)));
      s.style.setProperty('--od', cesalj(n, 0)); s.style.setProperty('--do', cesalj(n, 1)); s.classList.add('pruge');
      if (d.parentNode.className === 'uvod' && d.getBoundingClientRect().top < innerHeight) { var ide = false, k = function () { if (!ide) { ide = true; setTimeout(function () { otvori(s); }, d.classList.contains('u2') ? 260 : 0); } }; s.complete ? k() : s.addEventListener('load', k); setTimeout(k, 2500); }
      else io.observe(d);
    });
  }

  /* ---------- metar ---------- */
  var M = document.querySelector('[data-metar]'), tr = M.firstElementChild, ceka = false;
  function metar() { ceka = false; var r = M.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; var p = 1 - r.top / innerHeight, put = tr.scrollWidth - M.clientWidth; tr.style.setProperty('--x', -Math.round(Math.max(0, Math.min(1, p)) * put * .62 + put * .04) + 'px'); }
  if (!MIRNO) addEventListener('scroll', function () { if (!ceka) { ceka = true; requestAnimationFrame(metar); } }, { passive: true });
  metar();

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
