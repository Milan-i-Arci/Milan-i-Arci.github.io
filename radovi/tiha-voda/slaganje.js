/* Slaganje akvarijuma: veličina, ribe, provera i cena. Izbor stoji u adresi, pa može da se pošalje. */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); }, A = AKVARIJUM($('[data-akv]')), t = 'koren', s = {}, PUN = 1.05;
  function citaj() { var d = location.hash.slice(1).split('&'); s = {}; if (TV.akv(d[0])) t = d[0]; d.slice(1).forEach(function (x) { var p = x.split('='), r = TV.riba(p[0]); if (r) s[r.id] = Math.max(0, Math.min(r.max || 40, parseInt(p[1], 10) || 0)); }); if (!d[1] && !location.hash) s = { neon: 16, rasbora: 10, kongo: 8 }; }
  function upisi() { try { history.replaceState(null, '', '#' + [t].concat(Object.keys(s).filter(function (k) { return s[k]; }).map(function (k) { return k + '=' + s[k]; })).join('&')); } catch (e) { } }
  function pokazi() {
    var ak = TV.akv(t), z = TV.stanje(ak, s), pun = Math.round(z.pun * 100);
    $$('[data-tank]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.tank === t); });
    $$('[data-r]').forEach(function (l) { var r = TV.riba(l.dataset.r), n = s[r.id] || 0, mala = r.min > ak.litara, vise = z.pun + r.l / ak.litara > PUN; l.classList.toggle('ima', n > 0); l.classList.toggle('mala', mala); $('output', l).textContent = n; $('[data-n="-1"]', l).disabled = !n; $('[data-n="1"]', l).disabled = mala || vise || n >= (r.max || 40); $('.zasto', l).textContent = mala ? 'od ' + r.min + ' litara' : r.max && n >= r.max ? 'samo jedna' : vise ? 'nema više mesta' : r.grupa > 1 ? 'od ' + r.grupa + ' zajedno' : 'živi sama'; });
    $('[data-pun]').style.setProperty('--p', Math.min(1, z.pun)); $('[data-pun]').classList.toggle('puno', z.pun > .9); $('[data-pun-t]').textContent = pun + ' %'; $('[data-temp]').textContent = z.t ? z.t[0] === z.t[1] ? z.t[0] + ' °C' : z.t[0] + '–' + z.t[1] + ' °C' : '–'; $('[data-kom]').textContent = z.n; $('[data-cena]').textContent = TV.din(z.cena);
    var p = z.poruke.slice(0, 4); if (!z.n) p = [['mirno', 'Akvarijum je prazan. Izaberite prvu ribu.']]; else if (!p.length) p = [['dobro', z.pun > .9 ? 'Sve se slaže, a akvarijum je pun.' : 'Sve se slaže. Ove ribe mogu zajedno.']];
    var u = $('[data-poruke]'); u.replaceChildren.apply(u, p.map(function (x) { var l = document.createElement('li'); l.className = x[0]; l.textContent = x[1]; return l; }));
    $('[data-ukorpu]').disabled = z.lose || !z.n; $('[data-ispravi]').hidden = !z.lose; upisi();
  }
  $$('[data-tank]').forEach(function (b) { b.addEventListener('click', function () { if (t === b.dataset.tank) return; t = b.dataset.tank; var ak = TV.akv(t); /* višak se skloni kad je novi akvarijum manji */ TV.R.forEach(function (r) { if (r.min > ak.litara) delete s[r.id]; }); while (TV.stanje(ak, s).pun > PUN) { var k = Object.keys(s).sort(function (a, b) { return s[b] * TV.riba(b).l - s[a] * TV.riba(a).l; })[0]; s[k]--; } A.ribe(s, true); A.postavi(t); pokazi(); }); });
  $('[data-spisak]').addEventListener('click', function (e) { var b = e.target.closest('[data-n]'); if (!b) return; var l = b.closest('[data-r]'), r = TV.riba(l.dataset.r), n = s[r.id] || 0, d = +b.dataset.n, ak = TV.akv(t);
    if (d > 0 && !n) { d = r.max ? 1 : r.grupa; while (d > 1 && TV.stanje(ak, s).pun + d * r.l / ak.litara > PUN) d--; } if (d < 0 && n <= r.grupa) d = -n; s[r.id] = Math.max(0, n + d); if (!s[r.id]) delete s[r.id]; A.ribe(s); pokazi(); });
  $('[data-prazni]').addEventListener('click', function () { s = {}; A.ribe(s); pokazi(); });
  $('[data-ukorpu]').addEventListener('click', function () { var k = KORPA.uzmi(); k.a.push({ t: t, s: JSON.parse(JSON.stringify(s)) }); KORPA.stavi(k); KORPA.javi(this); });
  $$('[data-gotov]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); location.hash = a.getAttribute('href').slice(1); }); });
  function ucitaj() { citaj(); A.ribe(s, true); A.postavi(t); pokazi(); } addEventListener('hashchange', ucitaj); ucitaj();
})();
