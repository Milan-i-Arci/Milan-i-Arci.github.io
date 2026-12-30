/* Kalendar: prvi dodir je dolazak, drugi odlazak. Isti je na početnoj (brza rezervacija) i na strani Rezervacija,
   a izbor se prenosi kroz adresu: ?od=2027-07-10&do=2027-07-12&osoba=6&s=2 */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); };
  var k = $('[data-kalendar]'); if (!k) return;
  var danas = new Date(); danas.setHours(12, 0, 0, 0); var prvi = new Date(danas.getFullYear(), danas.getMonth(), 1, 12), pomak = 0, od = null, doo = null, meseci = $('.meseci', k);
  var nazad = $('[data-pre]', k), napred = $('[data-posle]', k), H = document.documentElement, brzo = $('[data-brzo]'), forma = $('form[data-upit]');
  var isti = function (a, b) { return a && b && a.toDateString() === b.toDateString(); }, zapis = function (d) { return d ? d.getDate() + '.' + (d.getMonth() + 1) + '.' + d.getFullYear() + '.' : ''; };
  var iso = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  var F = function (d, o) { var j = H.lang || 'sr-Latn'; if (j === 'sr') j = 'sr-Latn'; return new Intl.DateTimeFormat(j, o).format(d); };
  function pisi(e, t) { if (!e || e.textContent === t) return; e.textContent = t; e.classList.remove('novo'); void e.offsetWidth; e.classList.add('novo'); }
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
        var kraj = isti(d, od) || isti(d, doo); b.setAttribute('aria-pressed', !!kraj); if (kraj) b.className = isti(d, od) ? (doo ? 'od' : 'od sam') : 'do'; else if (od && doo && d > od && d < doo) b.className = 'izmedju';
        g.append(b); if (fokus && isti(d, fokus)) b.focus({ preventScroll: true });
      }
      meseci.append(o);
    }
    nazad.disabled = pomak === 0; napred.disabled = pomak > 16;
    var noci = od && doo ? Math.round((doo - od) / 864e5) : 0, praz = forma ? '…' : '';
    pisi($('[data-r=od]'), zapis(od) || praz); pisi($('[data-r=do]'), zapis(doo) || praz); pisi($('[data-r=noci]'), '' + (noci || praz));
    if (forma) {
      var unos = function (ime, x) { var e = $('[name=' + ime + ']', forma); e.value = x; if (x && e.getAttribute('aria-invalid') === 'true') e.dispatchEvent(new Event('input')); };
      unos('dolazak', zapis(od)); unos('odlazak', zapis(doo)); unos('noci', noci || '');
      var koja = window.THSEZONA(od || danas); $$('.ka-sl img').forEach(function (i) { if (i.dataset.d === koja) i.loading = 'eager'; i.classList.toggle('tu', i.dataset.d === koja); });
    }
  }
  meseci.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var d = new Date(+b.dataset.d); if (!od || doo || d <= od) { od = d; doo = null; } else doo = d; crtaj(d); });
  meseci.addEventListener('keydown', function (e) {
    var s = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], b = e.target.closest('button'); if (!s || !b) return; e.preventDefault();
    var d = new Date(+b.dataset.d); d.setDate(d.getDate() + s); if (d < danas && !isti(d, danas)) return; var x = (d.getFullYear() - prvi.getFullYear()) * 12 + d.getMonth() - prvi.getMonth(); if (x < pomak) pomak = x; if (x > pomak + (meseci.children[1].offsetWidth ? 1 : 0)) pomak = x; crtaj(d);
  });
  nazad.addEventListener('click', function () { pomak--; crtaj(); }); napred.addEventListener('click', function () { pomak++; crtaj(); });
  new MutationObserver(function () { crtaj(); }).observe(H, { attributes: true, attributeFilter: ['lang'] });
  $$('[data-broj]').forEach(function (o) {
    var i = $('input', o), max = +i.max, min = +i.min;
    $$('button', o).forEach(function (b) { b.addEventListener('click', function () { i.value = Math.max(min, Math.min(max, (+i.value || 0) + +b.dataset.korak)); i.dispatchEvent(new Event('input', { bubbles: true })); }); });
  });
  var os = $('[name=osoba]'); os.addEventListener('input', function () { pisi($('[data-r=osoba]'), os.value || '…'); });

  if (forma) {
    var q = new URLSearchParams(location.search), dan = function (x) { if (!/^\d{4}-\d\d-\d\d$/.test(x || '')) return null; var d = new Date(x + 'T12:00'); return isNaN(d) || (d < danas && !isti(d, danas)) ? null : d; };
    od = dan(q.get('od')); doo = dan(q.get('do')); if (!od || doo <= od) doo = null;
    if (od) pomak = Math.min(17, (od.getFullYear() - prvi.getFullYear()) * 12 + od.getMonth() - prvi.getMonth());
    var n = +q.get('osoba'); if (n >= 1 && n <= 29) { os.value = Math.round(n); os.dispatchEvent(new Event('input', { bubbles: true })); }
    var s = $('[name=s' + (/^[123]$/.test(q.get('s')) ? q.get('s') : '0') + ']', forma); if (s) s.checked = true;
    $$('[type=checkbox]', forma).forEach(function (e) { e.dispatchEvent(new Event('change')); });
  }
  if (brzo) {
    var pr = $('[data-kal-d]');
    $('[data-otvori-kal]').addEventListener('click', function () { pr.showModal(); });
    $$('[data-zatvori-kal]').forEach(function (b) { b.addEventListener('click', function () { pr.close(); }); });
    pr.addEventListener('click', function (e) { if (e.target === pr) pr.close(); });
    brzo.addEventListener('submit', function (e) {
      e.preventDefault(); var a = new URLSearchParams(); if (od) a.set('od', iso(od)); if (doo) a.set('do', iso(doo)); a.set('osoba', Math.max(1, Math.min(29, +os.value || 4))); location.href = 'rezervacija.html?' + a;
    });
  }
  crtaj();
})();
