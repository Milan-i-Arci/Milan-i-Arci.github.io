/* Izbor kafe: kesa se okreće prstom, mišem ili dugmadima. 24 slike u krug su unapred napravljene u 3D programu. */
(function () {
  var $ = function (s) { return document.querySelector(s); }, S = $('[data-izbor]'), P = $('[data-postolje]'), C = P.querySelector('canvas'), X = C.getContext('2d'), F = $('[data-kafa]'), N = 24;
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, slike = {}, ugao = 0, cilj = 0, k = 'brazil', stara = null, mes = 1, radi = false, pre = 0;
  function uzmi(k, i) { i = (i % N + N) % N; var p = k + (i < 12 ? '-a' : '-b'), s = slike[p]; if (!s) { s = slike[p] = new Image(); s.onload = function () { s.ok = 1; kreni(); }; s.src = 'kesa/' + p + '.webp'; } return { s: s, ok: s.ok, x: i % 4 * 672, y: Math.floor(i % 12 / 4) * 840 }; }
  function sve(k) { uzmi(k, 0); uzmi(k, 12); }
  function slika(n, pomak) { X.drawImage(n.s, n.x, n.y, 672, 840, pomak, 0, C.width, C.height); }
  function crtaj(k, pomak, a) {
    var f = (ugao % N + N) % N, i = Math.floor(f), d = f - i, A = uzmi(k, i), B = uzmi(k, i + 1); if (!A.ok) return false;
    X.globalAlpha = a; slika(A, pomak); d = Math.max(0, Math.min(1, (d - .3) / .4)); if (d > 0 && B.ok) { X.globalAlpha = a * d; slika(B, pomak); } X.globalAlpha = 1; return true;
  }
  function kadar(t) {
    var dt = Math.min(.05, (t - pre) / 1000 || 0); pre = t; var m = Math.round(cilj), r = m - ugao; ugao = Math.abs(r) < .02 || MIRNO ? m : ugao + r * Math.min(1, dt * 9);
    if (mes < 1) mes = MIRNO ? 1 : Math.min(1, mes + dt / .75);
    X.clearRect(0, 0, C.width, C.height); var e = 1 - Math.pow(1 - mes, 4), ok;
    if (stara && mes < 1) { crtaj(stara, -C.width * 1.05 * e, 1); ok = crtaj(k, C.width * 1.05 * (1 - e), 1); } else ok = crtaj(k, 0, 1);
    if (ok) P.classList.add('gotova'); radi = ugao !== m || mes < 1; if (radi) requestAnimationFrame(kadar);
  }
  function kreni() { if (radi) return; radi = true; pre = performance.now(); requestAnimationFrame(kadar); }
  function vr(n) { return F.querySelector('[name=' + n + ']:checked').value; }
  function cena() { $('[data-cena]').textContent = PONUDA.din(PONUDA.cena(vr('kafa') + '|' + vr('mlevenje') + '|' + vr('tezina'))); }
  function izaberi(n) {
    var p = PONUDA.kafa[n]; if (n !== k) { stara = k; k = n; mes = 0; ugao = 0; cilj = N; }
    sve(n); ['--b', '--t', '--c', '--ct'].forEach(function (v, i) { S.style.setProperty(v, p.b[i]); }); var H = document.querySelector('.vrh'); H.style.setProperty('--gore', p.b[0]); H.classList.toggle('tamno', n === 'domaca');
    $('[data-naziv]').textContent = p.n; $('[data-opis]').textContent = p.o; $('[data-dodato]').textContent = ''; cena(); kreni();
  }
  F.addEventListener('change', function (e) { if (e.target.name === 'kafa') { izaberi(e.target.value); try { history.replaceState(null, '', '#' + e.target.value); } catch (x) { } } else cena(); });
  F.addEventListener('submit', function (e) { e.preventDefault(); window.KORPA.dodaj(vr('kafa') + '|' + vr('mlevenje') + '|' + vr('tezina')); var d = $('[data-dodato]'); d.textContent = ''; setTimeout(function () { d.textContent = 'U korpi je. Birajte dalje ili otvorite korpu.'; }, 30); });
  document.querySelectorAll('[data-caj]').forEach(function (b) { b.addEventListener('click', function () { window.KORPA.dodaj('caj|' + b.dataset.caj); var s = b.querySelector('span'); s.textContent = 'U korpi je'; clearTimeout(b.t); b.t = setTimeout(function () { s.textContent = 'Dodajte'; }, 1600); }); });
  document.querySelectorAll('[data-okreni]').forEach(function (b) { b.addEventListener('click', function () { cilj = Math.round(cilj) + 4 * +b.dataset.okreni; kreni(); }); });
  var x0 = null, c0 = 0; P.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; x0 = e.clientX; c0 = cilj; P.setPointerCapture(e.pointerId); });
  P.addEventListener('pointermove', function (e) { if (x0 === null) return; cilj = c0 + (e.clientX - x0) / P.clientWidth * N * .9; kreni(); });
  ['pointerup', 'pointercancel'].forEach(function (d) { P.addEventListener(d, function () { if (x0 === null) return; x0 = null; cilj = Math.round(cilj); kreni(); }); });
  function izAdrese() { var h = location.hash.slice(1); if (!PONUDA.kafa[h]) return false; F.querySelector('[value=' + h + ']').checked = true; izaberi(h); return true; }
  addEventListener('hashchange', function () { if (izAdrese()) scrollTo({ top: 0 }); });
  if (izAdrese()) { stara = null; mes = 1; ugao = 0; scrollTo(0, 0); } else izaberi('brazil');
  if (!MIRNO) { ugao = -9; cilj = 0; } kreni();
})();
