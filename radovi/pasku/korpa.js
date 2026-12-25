/* Korpa: stoji samo u ovom pregledaču. Ključ stavke: kafa|mlevenje|težina ili caj|vrsta. */
(function () {
  var K = {}, $ = function (s) { return document.querySelector(s); };
  function ucitaj() { try { K = JSON.parse(localStorage.getItem('pasku-korpa')) || {}; } catch (e) { K = {}; } if (window.PONUDA) Object.keys(K).forEach(function (k) { try { if (!(PONUDA.cena(k) > 0) || !(K[k] > 0)) delete K[k]; } catch (e) { delete K[k]; } }); }
  function snimi() { try { localStorage.setItem('pasku-korpa', JSON.stringify(K)); } catch (e) { } prikazi(); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }
  function prikazi() {
    var n = 0, zbir = 0, red = []; Object.keys(K).forEach(function (k) { n += K[k]; });
    var b = $('[data-broj-korpe]'); if (b.textContent !== String(n)) { b.classList.remove('skok'); b.offsetWidth; b.classList.add('skok'); } b.textContent = n; b.hidden = !n;
    var L = $('[data-stavke]'); if (!L) return; L.textContent = '';
    Object.keys(K).forEach(function (k) {
      var p = k.split('|'), caj = p[0] === 'caj', x = caj ? PONUDA.caj[p[1]] : PONUDA.kafa[p[0]], c = PONUDA.cena(k) * K[k], r = el('div', 'st'), i = el('i'), o = el('div', 'op'); zbir += c;
      i.style.setProperty('--b', caj ? '#cfe0b4' : x.b[0]); var m = new Image(); m.alt = ''; m.src = caj ? 'img/caj-m.webp' : 'kesa/' + p[0] + '-00.webp'; i.append(m);
      r.append(i, el('h3', '', x.n), el('b', '', PONUDA.din(c)));
      if (caj) o.append(el('span', '', '50 g')); else { o.append(el('span', '', PONUDA.mlevenje[p[1]]), ', ', el('span', '', PONUDA.tezina[p[2]])); }
      var q = el('div', 'kol'); [['−', -1, 'Manje'], ['+', 1, 'Više']].forEach(function (d, j) { var z = el('button', '', d[0]); z.type = 'button'; z.setAttribute('aria-label', d[2]); z.addEventListener('click', function () { K[k] += d[1]; if (K[k] < 1) delete K[k]; snimi(); }); if (j) { var u = el('output', '', K[k]); u.setAttribute('data-ne-prevodi', ''); q.append(u); } q.append(z); });
      r.append(o, q); L.append(r); red.push(K[k] + ' × ' + x.n + (caj ? ' 50 g' : ' (' + PONUDA.mlevenje[p[1]].toLowerCase() + ', ' + PONUDA.tezina[p[2]] + ')'));
    });
    $('[data-prazna]').hidden = n > 0; $('[data-puna]').hidden = $('form[data-upit]').hidden = !n; $('[data-ukupno]').textContent = PONUDA.din(zbir); $('[name=stavke]').value = red.join('; ') + '. Ukupno: ' + PONUDA.din(zbir);
  }
  window.KORPA = { dodaj: function (k) { ucitaj(); K[k] = (K[k] || 0) + 1; snimi(); } };
  var na = $('[name=nacin]'); if (na) { var d = function () { var j = na.value === 'posta'; $('[data-adr]').hidden = !j; $('[name=adresa]').required = j; if (!j) $('[name=adresa]').value = ''; }; na.addEventListener('change', d); d(); }
  addEventListener('storage', function () { ucitaj(); prikazi(); }); addEventListener('pageshow', function (e) { if (e.persisted) { ucitaj(); prikazi(); } }); ucitaj(); prikazi();
})();
