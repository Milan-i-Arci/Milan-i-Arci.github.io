/* Boja svetla i merač vremena. Merač računa po satu, pa je tačan i kad se ekran ugasi. */
(function () {
  var B = document.querySelector('[data-boje]'), d = [].slice.call(B.querySelectorAll('[data-boja]')), sl = [].slice.call(B.querySelectorAll('[data-b]'));
  d.forEach(function (b) { b.addEventListener('click', function () { var x = b.dataset.boja; B.dataset.svetlo = x; d.forEach(function (e) { e.setAttribute('aria-pressed', e === b); }); sl.forEach(function (e) { var ja = e.dataset.b === x; e.toggleAttribute('aria-hidden', false); if (!ja) e.setAttribute('aria-hidden', 'true'); e.classList.toggle('da', ja); }); }); });
  sl[0].classList.add('da');
  var M = document.querySelector('[data-merac]'), $ = function (s) { return M.querySelector(s); }, m = [].slice.call(M.querySelectorAll('[data-minuta]')), c = $('[data-cifre]'), st = $('[data-stanje]'), k = $('[data-kreni] span'), uk = 600, ost = 600, kraj = 0, t = 0, brava = null;
  function pisi(x) { if (st.sr !== x) { st.sr = x; st.textContent = x; } }
  function crtaj() { var s = Math.max(0, Math.ceil(ost)); c.textContent = ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + s % 60).slice(-2); M.style.setProperty('--toplo', (1 - ost / uk).toFixed(4)); }
  function budan(da) { if (da && navigator.wakeLock) navigator.wakeLock.request('screen').then(function (b) { brava = b; if (!t) b.release(); }, function () { }); else if (brava) { brava.release(); brava = null; } }
  function stani() { clearInterval(t); t = 0; budan(false); M.classList.remove('ide'); }
  function tik() { ost = (kraj - Date.now()) / 1000; if (ost <= 0) { ost = 0; stani(); k.textContent = 'Pokreni'; pisi('Gotovo. Izađi, sedi i popij vodu.'); if (navigator.vibrate) navigator.vibrate([300, 150, 300]); } else pisi(ost < 60 ? 'Još malo.' : 'Diši polako.'); crtaj(); }
  function nov(x) { stani(); uk = ost = x; k.textContent = 'Pokreni'; pisi('Spremno kad i ti.'); crtaj(); }
  m.forEach(function (b) { b.addEventListener('click', function () { m.forEach(function (e) { e.setAttribute('aria-pressed', e === b); }); nov(b.dataset.minuta * 60); }); });
  $('[data-kreni]').addEventListener('click', function () { if (t) { stani(); k.textContent = 'Nastavi'; pisi('Pauza.'); return; } if (ost <= 0) ost = uk; kraj = Date.now() + ost * 1000; t = setInterval(tik, 250); budan(true); M.classList.add('ide'); k.textContent = 'Pauziraj'; tik(); });
  $('[data-ponisti]').addEventListener('click', function () { nov(uk); }); crtaj();
})();
