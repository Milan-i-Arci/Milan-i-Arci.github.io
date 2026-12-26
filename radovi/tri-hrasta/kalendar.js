/* Kalendar za rezervaciju: prvi dodir je dolazak, drugi odlazak. Uz to i dugme za pauzu na videu. */
(function () {
  var v = document.querySelector('.uvod video'), pz = document.querySelector('[data-pauza]');
  if (v) {
    var mirno = matchMedia('(prefers-reduced-motion:reduce)').matches || (navigator.connection && navigator.connection.saveData);
    var stanje = function () { pz.classList.toggle('stoji', v.paused); };
    if (mirno) pz.hidden = true; else { v.src = innerWidth < 700 ? v.dataset.mob : innerWidth * (devicePixelRatio || 1) > 2100 ? v.dataset.v : v.dataset.src; v.play().catch(stanje); }
    v.addEventListener('play', stanje); v.addEventListener('pause', stanje);
    pz.addEventListener('click', function () { if (v.paused) { pz.dataset.rucno = ''; v.play().catch(stanje); } else { pz.dataset.rucno = '1'; v.pause(); } });
    new IntersectionObserver(function (l) { if (mirno || pz.dataset.rucno) return; l[l.length - 1].isIntersecting ? v.play().catch(stanje) : v.pause(); }).observe(v);
  }
  var k = document.querySelector('[data-kalendar]'); if (!k) return;
  var danas = new Date(); danas.setHours(12, 0, 0, 0); var prvi = new Date(danas.getFullYear(), danas.getMonth(), 1, 12), pomak = 0, od = null, doo = null, meseci = k.querySelector('.meseci');
  var nazad = k.querySelector('[data-pre]'), napred = k.querySelector('[data-posle]'), H = document.documentElement;
  var isti = function (a, b) { return a && b && a.toDateString() === b.toDateString(); }, zapis = function (d) { return d ? d.getDate() + '.' + (d.getMonth() + 1) + '.' + d.getFullYear() + '.' : ''; };
  var F = function (d, o) { var j = H.lang || 'sr-Latn'; if (j === 'sr') j = 'sr-Latn'; return new Intl.DateTimeFormat(j, o).format(d); };
  function crtaj(fokus) {
    meseci.textContent = '';
    for (var m = 0; m < 2; m++) {
      var p = new Date(prvi.getFullYear(), prvi.getMonth() + pomak + m, 1, 12), o = document.createElement('div'), h = document.createElement('h3'), g = document.createElement('div');
      h.textContent = F(p, { month: 'long', year: 'numeric' }); g.className = 'dani'; o.append(h, g);
      for (var i = 0; i < 7; i++) { var s = document.createElement('span'); s.textContent = F(new Date(2024, 0, 1 + i, 12), { weekday: 'short' }).replace('.', '').slice(0, 3); g.append(s); }
      var poslednji = new Date(p.getFullYear(), p.getMonth() + 1, 0).getDate();
      for (var n = 1; n <= poslednji; n++) {
        var d = new Date(p.getFullYear(), p.getMonth(), n, 12), b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.dataset.d = d.getTime();
        if (n === 1) b.style.gridColumnStart = (d.getDay() + 6) % 7 + 1;
        b.disabled = d < danas && !isti(d, danas); b.setAttribute('aria-label', F(d, { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' }));
        var kraj = isti(d, od) || isti(d, doo); b.setAttribute('aria-pressed', kraj); if (kraj) b.className = isti(d, od) ? (doo ? 'od' : 'od sam') : 'do'; else if (od && doo && d > od && d < doo) b.className = 'izmedju';
        g.append(b); if (fokus && isti(d, fokus)) b.focus();
      }
      meseci.append(o);
    }
    nazad.disabled = pomak === 0; napred.disabled = pomak > 16;
    var noci = od && doo ? Math.round((doo - od) / 864e5) : 0, unos = function (ime, x) { var e = document.querySelector('[name=' + ime + ']'); e.value = x; if (x && e.getAttribute('aria-invalid') === 'true') e.dispatchEvent(new Event('input')); };
    unos('dolazak', zapis(od)); unos('odlazak', zapis(doo)); unos('noci', noci || '');
    document.querySelector('[data-r=od]').textContent = zapis(od) || '…'; document.querySelector('[data-r=do]').textContent = zapis(doo) || '…'; document.querySelector('[data-r=noci]').textContent = noci || '…';
  }
  meseci.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var d = new Date(+b.dataset.d); if (!od || doo || d <= od) { od = d; doo = null; } else doo = d; crtaj(d); });
  meseci.addEventListener('keydown', function (e) {
    var s = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], b = e.target.closest('button'); if (!s || !b) return; e.preventDefault();
    var d = new Date(+b.dataset.d); d.setDate(d.getDate() + s); if (d < danas) return; var x = (d.getFullYear() - prvi.getFullYear()) * 12 + d.getMonth() - prvi.getMonth(); if (x < pomak) pomak = x; if (x > pomak + (innerWidth < 1200 ? 0 : 1)) pomak = x; crtaj(d);
  });
  nazad.addEventListener('click', function () { pomak--; crtaj(); }); napred.addEventListener('click', function () { pomak++; crtaj(); });
  new MutationObserver(function () { crtaj(); }).observe(H, { attributes: true, attributeFilter: ['lang'] });
  document.querySelectorAll('[data-broj]').forEach(function (o) {
    var i = o.querySelector('input'), max = +i.max, min = +i.min;
    o.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () { i.value = Math.max(min, Math.min(max, (+i.value || 0) + +b.dataset.korak)); i.dispatchEvent(new Event('input', { bubbles: true })); }); });
  });
  var os = document.querySelector('[name=osoba]'), r = document.querySelector('[data-r=osoba]'); os.addEventListener('input', function () { r.textContent = os.value || '…'; });
  crtaj();
})();
