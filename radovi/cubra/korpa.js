/* Korpa i porudžbina. Radnja je izmišljena: obrazac se proveri, ali se ništa ne šalje. */
(function () {
  var K = window.KORPA, $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); }, U = $('[data-korpa]'), moje = $('[data-moje]');
  function crtaj() {
    var k = K.uzmi(), z = 0;
    $$('[data-st]').forEach(function (l) { var n = k.g[l.dataset.st] || 0; l.hidden = !n; $('output', l).textContent = n; $('[data-red]', l).textContent = K.din(n * l.dataset.c); z += n * l.dataset.c; });
    moje.replaceChildren.apply(moje, k.m.map(function (x, i) {
      var l = document.createElement('li'); l.innerHTML = '<img src="img/r-mesavina-s.webp" width="160" height="200" alt=""><div><b data-ne-prevodi></b><small></small></div><div class="kol"><button type="button" data-k="-1" aria-label="Manje">−</button><output data-ne-prevodi></output><button type="button" data-k="1" aria-label="Više">+</button></div><span class="cena"></span>';
      $('b', l).textContent = x.ime; Object.keys(x.s).forEach(function (n, j) { var s = document.createElement('span'), g = document.createElement('span'); s.textContent = n; g.setAttribute('data-ne-prevodi', ''); g.textContent = ' ' + x.s[n] + ' g'; if (j) $('small', l).append(', '); $('small', l).append(s, g); }); $('output', l).textContent = x.n; $('.cena', l).textContent = K.din(x.n * x.c); l.dataset.mi = i; z += x.n * x.c; return l;
    }));
    $('[data-prazna]').hidden = z > 0; $$('[data-puna]').forEach(function (e) { e.hidden = !z; }); U.classList.toggle('prazna', !z); var d = z >= 3000 ? 0 : 390;
    $('[data-zbir]').textContent = K.din(z); $('[data-dost]').textContent = d ? K.din(d) : 'besplatno'; $('[data-uk]').textContent = $('[data-uk2]').textContent = K.din(z + d);
  }
  U.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; var k = K.uzmi(), l = b.closest('li'), d = +b.dataset.k; if (l.dataset.st) { k.g[l.dataset.st] = (k.g[l.dataset.st] || 0) + d; if (k.g[l.dataset.st] < 1) delete k.g[l.dataset.st]; } else { var x = k.m[l.dataset.mi]; x.n += d; if (x.n < 1) k.m.splice(l.dataset.mi, 1); } K.stavi(k); });
  var f = $('form', U), po = $$('input', f);
  function ok(e) { var v = e.value.trim(), d = !!v && (e.type !== 'tel' || v.replace(/\D/g, '').length >= 6); $('#g-' + e.name).hidden = d; e.setAttribute('aria-invalid', !d); return d; }
  po.forEach(function (e) { e.addEventListener('input', function () { if (e.getAttribute('aria-invalid') === 'true') ok(e); }); });
  f.addEventListener('submit', function (e) { e.preventDefault(); var l = po.filter(function (x) { return !ok(x); }); if (l.length) return l[0].focus(); var g = $('[data-gotovo]'); g.hidden = false; g.focus({ preventScroll: true }); nal.classList.add('zig'); nal.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); });
  var nal = $('[data-nalep]'); po.forEach(function (e) { var m = $('[data-n="' + e.name + '"]', nal); function pisi() { m.textContent = e.value.trim(); nal.classList.remove('zig'); } e.addEventListener('input', pisi); pisi(); });
  var dn = new Date(); $('[data-zig]', nal).textContent = dn.getDate() + '. ' + (dn.getMonth() + 1) + '. ' + dn.getFullYear() + '.';
  addEventListener('korpa', crtaj); crtaj();
})();
