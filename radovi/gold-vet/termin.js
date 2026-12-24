/* Zakazivanje: usluga, dan i sat samo u radno vreme ambulante. Zahtev ide na Viber ili SMS, a ambulanta ga potvrđuje. */
(function () {
  var f = document.querySelector('form[data-upit]'), R = JSON.parse(f.dataset.termini), KR = ['ned', 'pon', 'uto', 'sre', 'čet', 'pet', 'sub'];
  var dani = document.querySelector('[data-dani]'), sati = document.querySelector('[data-sati]'), rez = document.querySelector('[data-rezime]');
  var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Belgrade', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; });
  var sad = p.hour + p.minute / 60, izb = {};
  function upisi(n, v) { var e = f.elements[n]; e.value = v; e.dispatchEvent(new Event('input')); }
  function jedan(k, b) { [].forEach.call(k.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b); }); }
  function el(t, c, k) { var e = document.createElement(t); if (c) e.className = c; if (k != null) e.textContent = k; return e; }
  function sat(h) { return Math.floor(h) + ':' + (h % 1 ? '30' : '00'); }
  function slobodni(d, i) { var o = []; (R[d.getDay()] || []).forEach(function (r) { for (var h = r[0]; h < r[1]; h += .5) if (i || h > sad + .5) o.push(h); }); return o; }
  function pokazi() {
    var r = [izb.usluga, izb.dan, izb.sat]; rez.hidden = !r.some(Boolean);
    rez.querySelector('[data-r=usluga]').textContent = izb.usluga || ''; rez.querySelector('[data-r=kad]').textContent = [izb.dan, izb.sat && izb.sat + ' h'].filter(Boolean).join(', ');
    if (izb.dan && izb.sat) { GV.s.zadnja = izb.dan.toUpperCase() + '|' + izb.sat + ' H'; GV.s.lice = 'nazad'; GV.javi(); GV.s.lice = ''; GV.s.zadnja = ''; }
  }
  function nacrtajSate(d, i) {
    sati.textContent = ''; upisi('sat', ''); izb.sat = '';
    slobodni(d, i).forEach(function (h) { var b = el('button', '', sat(h)); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.setAttribute('data-ne-prevodi', ''); b.addEventListener('click', function () { jedan(sati, b); izb.sat = sat(h); upisi('sat', izb.sat + ' h'); pokazi(); }); sati.append(b); });
  }
  var prvi = true;
  for (var i = 0; i < 15; i++) (function (i) {
    var d = new Date(p.year, p.month - 1, p.day + i); if (!slobodni(d, i).length) return;
    var b = el('button'), dat = d.getDate() + '.' + (d.getMonth() + 1) + '.'; b.type = 'button'; b.append(el('span', '', i === 0 ? 'danas' : i === 1 ? 'sutra' : KR[d.getDay()])); var s = el('b', '', dat); s.setAttribute('data-ne-prevodi', ''); b.append(s); b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { jedan(dani, b); izb.dan = KR[d.getDay()] + ' ' + dat; upisi('dan', izb.dan + d.getFullYear() + '.'); nacrtajSate(d, i); pokazi(); });
    dani.append(b); if (prvi) { prvi = false; b.click(); }
  })(i);
  [].forEach.call(document.querySelectorAll('[data-usluga]'), function (b) {
    b.addEventListener('click', function () { jedan(b.parentElement, b); izb.usluga = b.dataset.usluga; upisi('usluga', izb.usluga); pokazi(); });
    if (location.hash.slice(1) === b.id.slice(2)) b.click();
  });
  var vr = f.elements.vrsta; function v() { vr.value = GV.s.vrsta === 'macka' ? 'mačka' : GV.s.vrsta === 'drugo' ? 'druga životinja' : 'pas'; } v(); addEventListener('plocica', v);
  /* prvo polje za izbor koje nedostaje dođe u ekran */
  f.addEventListener('submit', function () { var g = [].filter.call(f.querySelectorAll('.izbor .greska'), function (x) { return !x.hidden; })[0]; if (g) g.closest('.izbor').scrollIntoView({ block: 'center' }); });
})();
