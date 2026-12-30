/* Strana "Složite buket": izbor vrsta, boja i hartije, buket raste dok se bira (crta ga buket.js) */
(function () {
  var kut = document.querySelector('[data-buket]'), platno = kut.querySelector('canvas'), redovi = [].slice.call(kut.querySelectorAll('[data-cvet]')), zbir = kut.querySelector('[data-zbir]'), dug = document.querySelector('[data-u-korpu]'), MAX = 45, sastav = {}, hartija = 'krem';
  var B = window.__buket = new Buket(platno, { ugao: 0 });
  var cenaEl = kut.querySelector('[data-cena-uk]'), racun = kut.querySelector('[data-racun]'), dod = [].slice.call(kut.querySelectorAll('[data-dod]')), cena = 0, prikazana = 0, tajmer = 0;
  function slicica(r) { var b = r.querySelector('input:checked'), s = r.querySelector('[data-sl]'), p = 'img/cv/t/' + r.dataset.cvet + (b.dataset.sr ? '-' + Buket.boje[b.dataset.sr] : '') + '.webp'; if (s.getAttribute('src') !== p) s.src = p; }
  function rsd(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '.') + ' RSD'; }
  /* cena: svaka stabljika po svojoj ceni, papir i vezivanje, pa dodaci; menja se odmah, broj samo kratko pretrči */
  function izracunaj(u) {
    cena = 0; racun.textContent = '';
    function red(t, c) { var li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span'); a.textContent = t; b.textContent = rsd(c); li.append(a, b); racun.append(li); cena += c; }
    if (u) {
      redovi.forEach(function (r) { var x = sastav[r.dataset.cvet]; if (x) red(x.n + ' × ' + r.querySelector('b').textContent, x.n * +r.dataset.cena); });
      var h = kut.querySelector('[name=hartija]:checked'); red(kut.querySelector('[data-papir]').textContent + ': ' + h.parentNode.querySelector('span').textContent, +h.dataset.cena);
      dod.forEach(function (d) { if (d.checked) red(d.parentNode.querySelector('b').textContent, +d.dataset.cena); });
    }
    clearInterval(tajmer); var od = prikazana, t0 = performance.now(); if (matchMedia('(prefers-reduced-motion:reduce)').matches || document.hidden) od = cena;
    (function broj() { var t = od === cena ? 1 : Math.min(1, (performance.now() - t0) / 380); prikazana = Math.round((od + (cena - od) * (1 - Math.pow(1 - t, 3))) / 10) * 10; if (t === 1) prikazana = cena; cenaEl.textContent = rsd(prikazana); if (t < 1) { clearTimeout(tajmer); tajmer = setTimeout(broj, 30); } })();
  }
  new MutationObserver(function () { setTimeout(function () { citaj(true); }, 60); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  function citaj(odmah) {
    sastav = {}; var u = 0; redovi.forEach(function (r) { var n = +r.querySelector('output').textContent, b = r.querySelector('input:checked'); u += n; r.classList.toggle('ima', n > 0); r.querySelector('[data-k="-1"]').disabled = !n; if (n) sastav[r.dataset.cvet] = { n: n, i: b.dataset.sr || '' }; slicica(r); });
    hartija = kut.querySelector('[name=hartija]:checked').value; zbir.textContent = u; redovi.forEach(function (r) { r.querySelector('[data-k="1"]').disabled = u >= MAX; }); dug.disabled = !u; dug.classList.remove('jeste'); kut.classList.toggle('prazno', !u); izracunaj(u); if (odmah !== 'cena') B.postavi(sastav, hartija, odmah === true);
  }
  function postavi(s) { redovi.forEach(function (r) { var q = (s[r.dataset.cvet] || '0').split(':'); r.querySelector('output').textContent = q[0]; if (q[1]) r.querySelectorAll('input')[+q[1]].checked = true; }); citaj(); }
  redovi.forEach(function (r) { r.querySelectorAll('[data-k]').forEach(function (b) { b.addEventListener('click', function () { var o = r.querySelector('output'); o.textContent = Math.max(0, +o.textContent + +b.dataset.k); citaj(); }); }); });
  kut.addEventListener('change', function (e) { citaj(e.target.dataset.dod ? 'cena' : 0); });
  kut.querySelectorAll('[data-sastav]').forEach(function (b) { b.addEventListener('click', function () { postavi(JSON.parse(b.dataset.sastav)); }); });
  kut.querySelectorAll('[data-okreni]').forEach(function (b) { b.addEventListener('click', function () { B.ucitajUglove(); B.okreni(+b.dataset.okreni); }); });
  var pg = kut.querySelector('[data-pogled]'); pg.addEventListener('click', function () { pg.setAttribute('aria-pressed', !!B.pogled()); });
  platno.addEventListener('pointerdown', function () { B.ucitajUglove(); kut.classList.add('okretao'); });
  addEventListener('load', function () { setTimeout(function () { if (!(navigator.connection && navigator.connection.saveData)) B.ucitajUglove(); }, 1500); });
  dug.addEventListener('click', function () { var l = {}; for (var k in sastav) l[k] = [sastav[k].n, sastav[k].i]; var K = {}; try { K = JSON.parse(localStorage.getItem('botanika-korpa')) || {}; } catch (x) { } K.moj = { c: l, h: hartija, d: dod.filter(function (d) { return d.checked; }).map(function (d) { return d.dataset.dod; }), cena: cena }; try { K.slika = B.slika(720, '#1d0a16'); localStorage.setItem('botanika-korpa', JSON.stringify(K)); } catch (x) { } dug.classList.add('jeste'); dispatchEvent(new Event('korpa')); });
  /* polazni buket: cvet iz adrese, buket iz korpe ili prvi gotov sastav */
  var q = new URLSearchParams(location.search).get('cvet'), m, s = {}; try { m = JSON.parse(localStorage.getItem('botanika-korpa')).moj; } catch (x) { }
  if (redovi.some(function (r) { return r.dataset.cvet === q; })) { s[q] = '7'; if (['eukaliptus', 'gipsofila', 'ruskus', 'pampas', 'psenica'].indexOf(q) >= 0) s.ranunkulus = '7'; else s.eukaliptus = '4'; postavi(s); }
  else if (m) { var h = kut.querySelector('[name=hartija][value="' + m.h + '"]'); if (h) h.checked = true; dod.forEach(function (d) { d.checked = (m.d || []).indexOf(d.dataset.dod) >= 0; }); redovi.forEach(function (r) { var x = m.c[r.dataset.cvet]; if (x) s[r.dataset.cvet] = x[0] + ':' + Math.max(0, [].slice.call(r.querySelectorAll('input')).findIndex(function (i) { return i.dataset.sr === x[1]; })); }); postavi(s); }
  else postavi(JSON.parse(kut.querySelector('[data-sastav]').dataset.sastav));
  kut.classList.add('spremno');
})();
