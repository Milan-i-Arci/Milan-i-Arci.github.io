/* Poseta: staza po karti i profilu, radno vreme uživo i najava dolaska sa kartom. Ništa se ne šalje. */
(function () {
  var U = document.querySelector('[data-poseta]'); if (!U) return;
  var $ = function (s, k) { return (k || U).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || U).querySelectorAll(s)); }, D = window.KORPA.din;
  /* --- karta i profil */
  var M = $('[data-mapa]'), put = $('.s1', M), kliz = $('input[type=range]', M), hod = $('.hod', M), igla = $('.igla', M), gde = $('[data-gde]', M), g3 = $('.g3', M), s2 = $('.s2', M), info = $('[data-info]', M);
  var T = put.getAttribute('d').slice(1).split('L').map(function (a) { a = a.split(' '); return [+a[0], +a[1]]; }), V = $('.g2', M).getAttribute('d').slice(1).split('L').map(function (a) { return 560 + (150 - +a.split(' ')[1]) / 138 * 1030; }), KM = 4.1, taknuto = false;
  function mesto(i) {
    var j = Math.min(T.length - 2, Math.floor(i)), f = i - j, x = T[j][0] + (T[j + 1][0] - T[j][0]) * f, y = T[j][1] + (T[j + 1][1] - T[j][1]) * f, v = Math.round(V[j] + (V[j + 1] - V[j]) * f), p = i / (T.length - 1);
    hod.style.left = x / 10 + '%'; hod.style.top = y / 6.98 + '%'; igla.style.left = p * 100 + '%'; igla.style.top = (150 - (v - 560) / 1030 * 138) / 1.6 + '%'; g3.style.clipPath = 'inset(0 ' + (100 - p * 100) + '% 0 0)'; s2.style.strokeDashoffset = 1 - p; s2.style.transition = 'none';
    gde.textContent = (KM * p).toFixed(1).replace('.', ',') + ' km · ' + (v > 999 ? '1.' + String(v % 1000).padStart(3, '0') : v) + ' m'; gde.style.left = Math.max(9, Math.min(91, p * 100)) + '%';
  }
  function pokazi(t) { $$('.tac', M).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.t === t); }); info.hidden = !!t; $$('[data-i]', M).forEach(function (p) { p.hidden = p.dataset.i !== t; }); }
  kliz.addEventListener('input', function () { taknuto = true; mesto(+kliz.value); pokazi(''); });
  $$('.tac', M).forEach(function (b) { b.addEventListener('click', function () { taknuto = true; pokazi(b.dataset.t); var i = b.dataset.t === 'siljak' ? T.length - 1 : 0; if (b.dataset.t !== 'cesma') { kliz.value = i; mesto(i); } }); });
  mesto(0);
  new IntersectionObserver(function (e, o) {
    if (!e[0].isIntersecting) return; o.disconnect(); M.classList.add('tu'); if (matchMedia('(prefers-reduced-motion:reduce)').matches) { mesto(T.length - 1); kliz.value = T.length - 1; return; }
    var t0 = 0; requestAnimationFrame(function k(t) { if (taknuto) return; t0 = t0 || t; var p = Math.min(1, (t - t0) / 4200), q = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; mesto(q * (T.length - 1)); kliz.value = q * (T.length - 1); if (p < 1) requestAnimationFrame(k); });
  }, { threshold: .35 }).observe(M);
  /* --- radno vreme */
  var sad = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Belgrade' }));
  function leto(d) { return d.getMonth() >= 3 && d.getMonth() <= 9; }
  /* 1, 2. i 7. januara radnja ne radi */
  function radi(d) { if (!d.getMonth() && [1, 2, 7].indexOf(d.getDate()) >= 0) return null; return leto(d) ? [9, 19] : d.getDay() === 0 || d.getDay() > 4 ? [10, 16] : null; }
  var r = radi(sad), ot = r && sad.getHours() >= r[0] && sad.getHours() < r[1]; $('[data-sada]').textContent = ot ? 'Otvoreno sada' : 'Sada je zatvoreno'; $('[data-sada]').classList.toggle('ot', !!ot); $('[data-sez="' + (leto(sad) ? 'l' : 'z') + '"]').classList.add('vazi');
  /* --- najava */
  var F = $('[data-zak]'), dani = $('[data-dani]'), sati = $('[data-sati]'), Z = { v: 'caj', c: 0, dan: null, sat: null, n: 2 };
  function jezik() { return document.documentElement.lang || 'sr-Latn'; }
  function fmt(d, o) { try { return new Intl.DateTimeFormat(jezik(), o).format(d); } catch (e) { return new Intl.DateTimeFormat('sr-Latn', o).format(d); } }
  function kljuc(d) { return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); }
  function slobodni() { var o = [], d = new Date(sad.getFullYear(), sad.getMonth(), sad.getDate() + 1), i; for (i = 0; i < 400 && o.length < 10; i++) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i); if (Z.v === 'berba' ? x.getMonth() >= 4 && x.getMonth() <= 8 && x.getDay() === 6 : radi(x)) o.push(x); } return o; }
  function termini(d) { if (Z.v === 'berba') return [9]; var r = radi(d), o = [], h; if (Z.v === 'susara') return r[0] === 9 ? [11, 14, 17] : [11, 14]; for (h = r[0]; h < r[1]; h++) o.push(h); return o; }
  function dugmici(k, l, izabran, na) { k.replaceChildren.apply(k, l.map(function (x) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', x.k === izabran); x.t.forEach(function (t, i) { var s = document.createElement(i === 1 || x.t.length === 1 ? 'b' : 'span'); s.textContent = t; b.append(s); }); b.addEventListener('click', function () { na(x); }); return b; })); }
  function osvezi() {
    var l = slobodni(); if (!l.some(function (d) { return kljuc(d) === (Z.dan && kljuc(Z.dan)); })) Z.dan = l[0]; var t = termini(Z.dan); if (t.indexOf(Z.sat) < 0) Z.sat = t[Math.min(1, t.length - 1)];
    dugmici(dani, l.map(function (d) { return { k: kljuc(d), d: d, t: [fmt(d, { weekday: 'short' }), String(d.getDate()), fmt(d, { month: 'short' })] }; }), kljuc(Z.dan), function (x) { Z.dan = x.d; osvezi(); });
    dugmici(sati, t.map(function (h) { return { k: h, t: [h + ':00'] }; }), Z.sat, function (x) { Z.sat = x.k; osvezi(); });
    $('[data-k-vrsta]').textContent = $('.z-v input:checked', F).closest('.z-v').querySelector('.z-o>b').textContent; $('[data-k-dan]').textContent = fmt(Z.dan, { weekday: 'long', day: 'numeric', month: 'long' }); $('[data-k-sat]').textContent = Z.sat + ':00'; $('[data-k-ljudi]').textContent = $('[data-ljudi]').textContent = Z.n; $('[data-k-cena]').textContent = Z.c ? D(Z.c * Z.n) : 'besplatno'; $('[data-k-ime]').textContent = F.elements['z-ime'].value.trim();
    $('[data-o="-1"]').disabled = Z.n < 2; $('[data-o="1"]').disabled = Z.n > 7;
  }
  $$('.z-v input', F).forEach(function (i) { i.addEventListener('change', function () { Z.v = i.value; Z.c = +i.dataset.c; osvezi(); }); });
  F.addEventListener('click', function (e) { var b = e.target.closest('[data-o]'); if (b) { Z.n = Math.max(1, Math.min(8, Z.n + +b.dataset.o)); osvezi(); } if (e.target.closest('[data-ponovo]')) { $('[data-z-ok]').hidden = true; F.classList.remove('gotova'); $('.z-v input:checked', F).focus(); } });
  var po = $$('.polje input', F); function ok(e) { var v = e.value.trim(), d = !!v && (e.type !== 'tel' || v.replace(/\D/g, '').length >= 6); $('#g-' + e.name).hidden = d; e.setAttribute('aria-invalid', !d); return d; }
  po.forEach(function (e) { e.addEventListener('input', function () { if (e.getAttribute('aria-invalid') === 'true') ok(e); $('[data-k-ime]').textContent = F.elements['z-ime'].value.trim(); }); });
  F.addEventListener('submit', function (e) { e.preventDefault(); var l = po.filter(function (x) { return !ok(x); }); if (l.length) return l[0].focus(); var g = $('[data-z-ok]'); g.hidden = false; F.classList.add('gotova'); g.focus({ preventScroll: true }); $('.karta').scrollIntoView({ block: innerHeight > 700 ? 'center' : 'end', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); });
  document.addEventListener('jezik', osvezi); osvezi();
})();
