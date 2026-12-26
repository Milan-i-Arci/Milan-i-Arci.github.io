/* Sat, račun po dolasku i tihi snimci. */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); }, MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var S = $('[data-sat]');
  if (S) {
    var r = $('input', S), c = $('.cifre', S), re = $('[data-recenica]', S), D = {}, dirano = false; [].forEach.call(S.querySelectorAll('[data-doba]'), function (e) { D[e.dataset.doba] = e; });
    var st = function (x, a, b) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
    var REC = [[300, 'Otvoreno je. Cela sala samo za tebe.'], [540, 'Otvoreno je. Jutro pre posla.'], [900, 'Otvoreno je. Pauza duža od ručka.'], [1200, 'Otvoreno je. Pravo sa posla.'], [1441, 'Otvoreno je. Dan još nije gotov.']];
    var crtaj = function () {
      var m = +r.value, h = m / 60, dan = st(h, 6.2, 7.6) * (1 - st(h, 18.4, 19.8)), sum = st(h, 4.8, 6) * (1 - st(h, 20.4, 21.8)), t = ('0' + Math.floor(h)).slice(-2) + ':' + ('0' + m % 60).slice(-2);
      c.textContent = t; r.setAttribute('aria-valuetext', t); D.dan.style.opacity = dan; D.sumrak.style.opacity = sum; S.classList.toggle('svetlo', dan > .5); r.style.setProperty('--p', m / 1435 * 100 + '%');
      var x = REC.find(function (q) { return m < q[0]; })[1]; if (re.sr !== x) { re.sr = x; re.textContent = x; }
    };
    var sada = function () { var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Belgrade', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date()); return Math.floor(((+p[0].value % 24) * 60 + +p[2].value) / 5) * 5; };
    var idi = function (do_, ms) { var od = +r.value, t0 = 0; if (MIRNO) { r.value = do_; return crtaj(); } var k = ++idi.k; requestAnimationFrame(function f(t) { if (k !== idi.k) return; if (!t0) t0 = t; var p = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - p, 3); r.value = od + (do_ - od) * e; crtaj(); if (p < 1) requestAnimationFrame(f); }); }; idi.k = 0;
    r.addEventListener('input', function () { idi.k++; dirano = true; crtaj(); });
    $('[data-sada]', S).addEventListener('click', function () { dirano = true; idi(sada(), 1400); });
    crtaj(); var io = new IntersectionObserver(function (l) { if (l[0].isIntersecting) { io.disconnect(); if (!dirano) idi(sada(), 2600); } }, { threshold: .55 }); io.observe(S);
  }
  var d = $('#dolasci');
  if (d) { var f = function () { var n = +d.value; $('[data-dolazaka]').textContent = n; $('[data-po]').textContent = String(Math.round(4000 / n)).replace(/\B(?=(\d{3})+$)/g, '.') + ' din'; d.style.setProperty('--p', (n - 1) / 29 * 100 + '%'); }; d.addEventListener('input', f); f(); }
  /* tihi snimak van uvoda: radi samo dok se vidi */
  [].forEach.call(document.querySelectorAll('[data-mirni]'), function (k) {
    var v = $('video', k), p = $('[data-pauza]', k), stao = false, vidi = false, V = navigator.connection || {}; if (MIRNO || V.saveData) return;
    v.src = matchMedia('(max-width:820px)').matches ? v.dataset.mob : v.dataset.src; v.addEventListener('playing', function () { k.classList.add('snima'); p.hidden = false; }, { once: true });
    var f = function () { if (vidi && !stao && !document.hidden) { var q = v.play(); if (q) q.catch(function () { }); } else v.pause(); };
    p.addEventListener('click', function () { stao = !stao; p.classList.toggle('stoji', stao); f(); }); new IntersectionObserver(function (l) { vidi = l[0].isIntersecting; f(); }).observe(k); document.addEventListener('visibilitychange', f);
  });
})();
