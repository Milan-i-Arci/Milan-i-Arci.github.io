/* Jela koja gost izabere: stoje samo u ovom pregledaču i idu uz najavu ili rezervaciju. Cene su u dinarima, valutu menja jezik.js. */
(function () {
  var J = window.JELA, K = {}, KLJ = window.SPISAK || 'jela', $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); }, MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function din(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' din'; }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }
  function ucitaj() { try { K = JSON.parse(localStorage.getItem(KLJ)) || {}; } catch (e) { K = {}; } Object.keys(K).forEach(function (k) { if (!J[k] || !(K[k] > 0) || K[k] > 99) delete K[k]; }); }
  function snimi() { try { localStorage.setItem(KLJ, JSON.stringify(K)); } catch (e) { } prikazi(); }
  function dugmici(k) { var q = el('div', 'kolj'); [['−', -1, 'Manje'], ['+', 1, 'Više']].forEach(function (d, j) { var z = el('button', '', d[0]); z.type = 'button'; z.setAttribute('aria-label', d[2]); z.addEventListener('click', function () { K[k] += d[1]; if (K[k] < 1) delete K[k]; snimi(); }); if (j) { var o = el('output', '', K[k]); o.setAttribute('data-ne-prevodi', ''); q.append(o); } q.append(z); }); return q; }
  function prikazi() {
    var n = 0, zbir = 0, red = [], L = $('[data-stavke]'), F = $('[data-izabrano]'); Object.keys(K).forEach(function (k) { n += K[k]; zbir += K[k] * J[k][1]; red.push(K[k] + ' × ' + J[k][0]); });
    $$('[data-tas]').forEach(function (b) { b.hidden = !n; $('b', b).textContent = n; }); $$('[data-bez-tasa]').forEach(function (b) { b.hidden = !!n; });
    $$('[data-dodaj]').forEach(function (b) { var k = b.dataset.dodaj; if (b.classList.contains('plus')) { b.classList.toggle('ima', !!K[k]); b.dataset.kom = K[k] || ''; } });
    if (L) { var fok = document.activeElement, ig = L.contains(fok) ? [].indexOf.call(L.querySelectorAll('button'), fok) : -1; L.textContent = ''; Object.keys(K).forEach(function (k) { var r = el('div', 'st-j'), m; if (J[k][2]) { m = new Image(); m.alt = ''; m.src = 'img/' + J[k][2]; } else m = el('i'); r.append(m, el('b', '', J[k][0]), el('span', 'cena', din(K[k] * J[k][1])), dugmici(k)); L.append(r); }); if (ig >= 0) { var bb = L.querySelectorAll('button'); if (bb.length) bb[Math.min(ig, bb.length - 1)].focus(); } $('[data-zbir]').textContent = din(zbir); $('[data-puno]').hidden = !n; $('[data-prazno]').hidden = !!n; }
    if (F) { $('[data-bez-jela]').hidden = !!n; F.hidden = !n; F.textContent = ''; Object.keys(K).forEach(function (k) { var r = el('li'); var a = el('span'); var kom = el('span', '', K[k] + ' × '); kom.setAttribute('data-ne-prevodi', ''); a.append(kom, el('span', '', J[k][0])); r.append(a, el('span', 'cena', din(K[k] * J[k][1]))); F.append(r); }); $('[name=jela]').value = n ? red.join('; ') + '. Ukupno: ' + din(zbir) : ''; }
    document.dispatchEvent(new CustomEvent('spisak', { detail: Object.keys(K) }));
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-dodaj]'), D = $('dialog.spisak'); if (e.target === D) return D.close(); if (e.target.closest('[data-zatvori-spisak]')) return D.close(); if (e.target.closest('[data-tas]')) { D.showModal(); return; } if (!b) return; ucitaj(); K[b.dataset.dodaj] = (K[b.dataset.dodaj] || 0) + 1; snimi();
    if (b.classList.contains('dodaj')) { b.classList.add('jeste'); clearTimeout(b.t); b.t = setTimeout(function () { b.classList.remove('jeste'); }, 1500); }
    var li = b.closest('li'), m = li && $('img', li), c = $$('[data-tas]').filter(function (x) { return x.offsetWidth; })[0]; if (MIRNO || !m || !c || !m.animate || !b.classList.contains('plus')) return;
    var a = m.getBoundingClientRect(), z = c.getBoundingClientRect(), k = m.cloneNode(); k.removeAttribute('srcset'); k.className = 'leti-j'; k.style.left = a.left + 'px'; k.style.top = a.top + 'px'; document.body.append(k);
    k.animate([{ transform: 'none' }, { transform: 'translate(' + (z.left + z.width / 2 - a.left - 30) + 'px,' + (z.top + z.height / 2 - a.top - 30) + 'px) scale(.25)', opacity: .5 }], { duration: 620, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = function () { k.remove(); c.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }], 260); };
  });
  addEventListener('storage', function () { ucitaj(); prikazi(); }); addEventListener('pageshow', function (e) { if (e.persisted) { ucitaj(); prikazi(); } }); ucitaj(); prikazi();
})();
