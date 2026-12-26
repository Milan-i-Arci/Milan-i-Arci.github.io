/* Strana "Složite buket": izbor vrsta, boja i hartije, buket raste dok se bira (crta ga buket.js) */
(function () {
  var kut = document.querySelector('[data-buket]'), platno = kut.querySelector('canvas'), redovi = [].slice.call(kut.querySelectorAll('[data-cvet]')), zbir = kut.querySelector('[data-zbir]'), dug = document.querySelector('[data-u-korpu]'), MAX = 45, sastav = {}, hartija = 'krem';
  var B = window.__buket = new Buket(platno, { ugao: 0 });
  function slicica(r) { var b = r.querySelector('input:checked'), s = r.querySelector('[data-sl]'), v = r.dataset.cvet; if (v !== 'eukaliptus') s.src = 'img/c/' + v + '-' + Buket.boje[b.dataset.sr] + '.webp'; }
  function citaj(odmah) {
    sastav = {}; var u = 0; redovi.forEach(function (r) { var n = +r.querySelector('output').textContent, b = r.querySelector('input:checked'); u += n; r.classList.toggle('ima', n > 0); r.querySelector('[data-k="-1"]').disabled = !n; if (n) sastav[r.dataset.cvet] = { n: n, i: b.dataset.sr || '' }; slicica(r); });
    hartija = kut.querySelector('[name=hartija]:checked').value; zbir.textContent = u; redovi.forEach(function (r) { r.querySelector('[data-k="1"]').disabled = u >= MAX; }); dug.disabled = !u; dug.classList.remove('jeste'); kut.classList.toggle('prazno', !u); B.postavi(sastav, hartija, odmah === true);
  }
  function postavi(s) { redovi.forEach(function (r) { var q = (s[r.dataset.cvet] || '0').split(':'); r.querySelector('output').textContent = q[0]; if (q[1]) r.querySelectorAll('input')[+q[1]].checked = true; }); citaj(); }
  redovi.forEach(function (r) { r.querySelectorAll('[data-k]').forEach(function (b) { b.addEventListener('click', function () { var o = r.querySelector('output'); o.textContent = Math.max(0, +o.textContent + +b.dataset.k); citaj(); }); }); });
  kut.addEventListener('change', citaj);
  kut.querySelectorAll('[data-sastav]').forEach(function (b) { b.addEventListener('click', function () { postavi(JSON.parse(b.dataset.sastav)); }); });
  kut.querySelectorAll('[data-okreni]').forEach(function (b) { b.addEventListener('click', function () { B.ucitajUglove(); B.okreni(+b.dataset.okreni); }); });
  var pg = kut.querySelector('[data-pogled]'); pg.addEventListener('click', function () { pg.setAttribute('aria-pressed', !!B.pogled()); });
  platno.addEventListener('pointerdown', function () { B.ucitajUglove(); kut.classList.add('okretao'); });
  addEventListener('load', function () { setTimeout(function () { if (!(navigator.connection && navigator.connection.saveData)) B.ucitajUglove(); }, 1500); });
  dug.addEventListener('click', function () { var l = {}; for (var k in sastav) l[k] = [sastav[k].n, sastav[k].i]; var K = {}; try { K = JSON.parse(localStorage.getItem('botanika-korpa')) || {}; } catch (x) { } K.moj = { c: l, h: hartija }; try { K.slika = B.slika(720, '#1d0a16'); localStorage.setItem('botanika-korpa', JSON.stringify(K)); } catch (x) { } dug.classList.add('jeste'); dispatchEvent(new Event('korpa')); });
  /* polazni buket: cvet iz adrese, buket iz korpe ili prvi gotov sastav */
  var q = new URLSearchParams(location.search).get('cvet'), m, s = {}; try { m = JSON.parse(localStorage.getItem('botanika-korpa')).moj; } catch (x) { }
  if (redovi.some(function (r) { return r.dataset.cvet === q; })) { s[q] = '7'; if (q === 'eukaliptus' || q === 'gipsofila') s.ranunkulus = '7'; else s.eukaliptus = '4'; postavi(s); }
  else if (m) { var h = kut.querySelector('[name=hartija][value="' + m.h + '"]'); if (h) h.checked = true; redovi.forEach(function (r) { var x = m.c[r.dataset.cvet]; if (x) s[r.dataset.cvet] = x[0] + ':' + Math.max(0, [].slice.call(r.querySelectorAll('input')).findIndex(function (i) { return i.dataset.sr === x[1]; })); }); postavi(s); }
  else postavi(JSON.parse(kut.querySelector('[data-sastav]').dataset.sastav));
  kut.classList.add('spremno');
})();
