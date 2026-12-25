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
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-dodaj]'), D = $('dialog.spisak'); if (e.target === D) return D.close(); if (e.target.closest('[data-zatvori-spisak]')) return D.close(); if (e.target.closest('[data-tas]')) { D.showModal(); return; } if (!b) return; ucitaj(); K[b.dataset.dodaj] = (K[b.dataset.dodaj] || 0) + 1; snimi();
    if (b.classList.contains('dodaj')) { b.classList.add('jeste'); clearTimeout(b.t); b.t = setTimeout(function () { b.classList.remove('jeste'); }, 1500); }
    var li = b.closest('li'), m = li && $('img', li), c = $$('[data-tas]').filter(function (x) { return x.offsetWidth; })[0]; if (MIRNO || !m || !c || !m.animate || !b.classList.contains('plus')) return;
    var a = m.getBoundingClientRect(), z = c.getBoundingClientRect(), k = m.cloneNode(); k.removeAttribute('srcset'); k.className = 'leti-j'; k.style.left = a.left + 'px'; k.style.top = a.top + 'px'; document.body.append(k);
    k.animate([{ transform: 'none' }, { transform: 'translate(' + (z.left + z.width / 2 - a.left - 30) + 'px,' + (z.top + z.height / 2 - a.top - 30) + 'px) scale(.25)', opacity: .5 }], { duration: 620, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = function () { k.remove(); c.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }], 260); };
  });
  addEventListener('storage', function () { ucitaj(); prikazi(); }); addEventListener('pageshow', function (e) { if (e.persisted) { ucitaj(); prikazi(); } }); ucitaj(); prikazi();
  /* velika slika jela uz miša */
  var M = $('[data-karta]'); if (!M || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  var o = el('div', 'uz-mis'), sad = '', x = 0, y = 0, cx = 0, cy = 0, ide = 0, pre = 0; o.setAttribute('aria-hidden', 'true'); document.body.append(o);
  function hod(t) { var dt = Math.min(.05, (t - pre) / 1000 || .016), a = MIRNO ? 1 : 1 - Math.exp(-dt * 16); pre = t; x += (cx - x) * a; y += (cy - y) * a; o.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; ide = sad && Math.abs(cx - x) + Math.abs(cy - y) > .4 ? requestAnimationFrame(hod) : 0; }
  function skloni() { sad = ''; o.classList.remove('tu'); }
  M.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return; var li = e.target.closest('li[data-sl]'); if (!li || e.target.closest('.plus')) return skloni(); var u = li.getBoundingClientRect(); cx = u.left > innerWidth * .45 ? u.left - 306 : u.right + 26; cx = Math.max(10, Math.min(innerWidth - 290, cx)); cy = Math.max(90, Math.min(innerHeight - 362, e.clientY - 175));
    if (li.dataset.sl !== sad) { var nova = !sad; sad = li.dataset.sl; var i = new Image(); i.alt = ''; i.src = 'img/' + sad; if (nova) { x = cx; y = cy; o.textContent = ''; } o.append(i); while (o.children.length > 2) o.firstChild.remove(); o.classList.add('tu'); } if (!ide) { pre = performance.now(); ide = requestAnimationFrame(hod); }
  }); M.addEventListener('pointerleave', skloni); addEventListener('scroll', function () { if (sad) skloni(); }, { passive: true });
})();
