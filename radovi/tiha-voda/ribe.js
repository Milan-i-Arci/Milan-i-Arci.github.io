/* Katalog: filter i prozor sa opisom. Ko sa kim ide računa se po istim pravilima kao u slaganju. */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); }, kar = $$('.roba');
  function f(v) { $$('[data-f]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === v); }); kar.forEach(function (k) { k.hidden = v !== 'sve' && k.dataset.v.split(' ').indexOf(v) < 0; }); }
  $$('[data-f]').forEach(function (b) { b.addEventListener('click', function () { if (document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches) document.startViewTransition(function () { f(b.dataset.f); }); else f(b.dataset.f); }); });
  var D = $('.opis'), sad;
  function otvori(id) {
    var r = TV.riba(id); if (!r) return; sad = r; $('h2', D).textContent = r.ime; $('.lat', D).textContent = r.lat; $('[data-o]', D).textContent = r.o; $('[data-cm]', D).textContent = String(r.cm).replace('.', ',') + ' cm'; $('[data-t]', D).textContent = r.t[0] + '–' + r.t[1] + ' °C'; $('[data-l]', D).textContent = r.min + ' l'; $('[data-g]', D).textContent = r.max ? 'jedna' : 'najmanje ' + r.grupa; $('.cena', D).textContent = TV.din(r.cena);
    var ide = [], ne = []; TV.R.forEach(function (x) { if (x.id === id || TV.beta(x) && TV.beta(r)) return; if (/^skalar.|^diskus2/.test(x.id)) return; (TV.par(r, x) ? ne : ide).push(x.ime); }); if (TV.beta(r)) ne.unshift('Druga beta');
    [['[data-ide]', ide], ['[data-ne]', ne]].forEach(function (p) { var u = $(p[0], D); u.replaceChildren.apply(u, p[1].map(function (t) { var l = document.createElement('li'); l.textContent = t; return l; })); u.parentNode.hidden = !p[1].length; });
    var b = $('[data-dodaj]', D); b.dataset.dodaj = id; b.dataset.kom = r.grupa; b.classList.remove('jeste'); $('.a', b).textContent = r.grupa > 1 ? 'Dodajte ' + r.grupa + ' u korpu' : 'Dodajte u korpu';
    var a = TV.AK.filter(function (x) { return x.litara >= r.min; })[0], v = $('[data-vidi]', D); v.hidden = !a; $('[data-poseban]', D).hidden = !!a; if (a) v.href = 'akvarijum.html#' + a.id + '&' + id + '=' + r.grupa;
    var m = $('.o-voda', D), c = document.createElement('canvas'); m.replaceChildren(c); D.showModal(); var w = Math.min(m.clientWidth * .82, m.clientHeight * .74 * r.r, id === 'neon' || id === 'moss' ? 340 : 620); RIBICA(c, r, w, true); try { history.replaceState(null, '', '#' + id); } catch (e) { }
  }
  document.addEventListener('click', function (e) { var a = e.target.closest('[data-otvori]'); if (a) { e.preventDefault(); otvori(a.dataset.otvori); } });
  $('[data-zatvori]', D).addEventListener('click', function () { D.close(); }); D.addEventListener('click', function (e) { if (e.target === D) D.close(); }); D.addEventListener('close', function () { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { } });
  function hes() { var h = location.hash.slice(1); if (TV.riba(h)) otvori(h); else if ($('[data-f="' + h + '"]')) f(h); } addEventListener('hashchange', hes); hes();
})();
