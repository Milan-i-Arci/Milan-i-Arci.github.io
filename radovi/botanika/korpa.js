/* Korpa: stoji samo u ovom pregledaču. Gotovi buketi + jedan buket složen u 3D. */
(function () {
  var K = {}, $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  function ucitaj() { try { K = JSON.parse(localStorage.getItem('botanika-korpa')) || {}; } catch (e) { K = {}; } K.g = K.g || {}; delete K.g['buket-2']; if (K.moj && !K.moj.cena) { delete K.moj; delete K.slika; } }
  function rsd(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '.') + ' RSD'; }
  function snimi() { try { localStorage.setItem('botanika-korpa', JSON.stringify(K)); } catch (e) { } prikazi(); }
  function prikazi() {
    var n = K.moj ? 1 : 0; Object.keys(K.g).forEach(function (k) { n += K.g[k]; });
    $$('[data-broj-korpe]').forEach(function (b) { b.textContent = n; b.hidden = !n; });
    $$('[data-dodaj]').forEach(function (b) { b.classList.toggle('jeste', !!K.g[b.dataset.dodaj]); });
    var kor = $('[data-korpa]'); if (!kor) return;
    $('[data-prazna]').hidden = n > 0; $('[data-puna]').hidden = $('[data-uz]').hidden = !n; var red = [], uk = 0;
    $$('[data-stavka]').forEach(function (r) { var c = K.g[r.dataset.stavka] || 0; r.hidden = !c; $('[data-stavka="' + r.dataset.stavka + '"] output').textContent = c; if (c) { red.push(c + ' × ' + r.dataset.sr); uk += c * +r.dataset.cena; } });
    var m = $('[data-moj]'); m.hidden = !K.moj;
    if (K.moj) {
      var im = $('[data-moj] img'); uk += K.moj.cena; $('[data-moja-cena]').textContent = rsd(K.moj.cena); im.hidden = !K.slika; if (K.slika) im.src = K.slika; var o = [];
      $$('[data-deo]').forEach(function (d) { var x = K.moj.c[d.dataset.deo]; d.hidden = !x; if (x) { d.querySelector('b').textContent = x[0]; o.push(x[0] + ' × ' + d.dataset.sr + (x[1] ? ' (' + x[1] + ')' : '')); } });
      var dd = []; $$('[data-dodd]').forEach(function (d) { d.hidden = (K.moj.d || []).indexOf(d.dataset.dodd) < 0; if (!d.hidden) dd.push(d.dataset.sr); });
      red.push('buket po izboru: ' + o.join(', ') + ', papir: ' + { krem: 'krem', roze: 'roze', natron: 'natron', crna: 'crni' }[K.moj.h] + (dd.length ? ', uz buket: ' + dd.join(', ') : ''));
    }
    $('[name=buketi]').value = red.join('; '); $('[name=cena]').value = uk ? 'oko ' + rsd(uk) : ''; $('[data-ukupno]').textContent = rsd(uk);
  }
  $$('[data-dodaj]').forEach(function (b) { b.addEventListener('click', function () { K.g[b.dataset.dodaj] = (K.g[b.dataset.dodaj] || 0) + 1; snimi(); }); });
  $$('[data-stavka]').forEach(function (r) { r.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; var k = r.dataset.stavka; K.g[k] = (K.g[k] || 0) + +b.dataset.k; if (K.g[k] <= 0) delete K.g[k]; snimi(); }); });
  var sk = $('[data-skloni]'); if (sk) sk.addEventListener('click', function () { delete K.moj; delete K.slika; snimi(); });
  /* kartica uz buket: tekst se vidi odmah */
  var ka = $('[name=kartica]'), pr = $('[data-kartica]'); if (ka) { var p0 = pr.textContent; ka.addEventListener('input', function () { pr.textContent = ka.value.trim() || p0; pr.classList.toggle('ima', !!ka.value.trim()); }); }
  /* adresa se traži samo za dostavu */
  var na = $('[name=nacin]'), ad = $('.adr'); if (na) { var d = function () { var j = na.value === 'dostava' || na.selectedOptions[0].dataset.sr === 'dostava'; ad.hidden = !j; $('[name=adresa]').required = j; }; na.addEventListener('change', d); d(); }
  addEventListener('korpa', function () { ucitaj(); prikazi(); }); addEventListener('storage', function () { ucitaj(); prikazi(); });
  ucitaj(); prikazi();
})();
