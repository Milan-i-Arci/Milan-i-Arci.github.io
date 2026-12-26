/* Obilazak: dugmad, tastatura, prevlačenje i adresa (sala.html#sauna) vode kroz deset mesta. */
(function () {
  var S = document.querySelector('[data-setnja]'), L = [].slice.call(S.querySelectorAll('[data-stanica]')), B = [].slice.call(S.querySelectorAll('[data-idi]')), O = S.querySelectorAll('.odsjaj img'), napred = S.querySelector('[data-napred] span'), na = 0, o = 0;
  var h = L.findIndex(function (e) { return '#' + e.id === location.hash; }); if (h > 0) na = h;
  L.forEach(function (e) { e.removeAttribute('id'); }); if (h >= 0) scrollTo(0, 0);
  var P = Pogled(S.querySelector('[data-pogled]'), L[na].dataset.stanica);
  function pokazi(i, prvi) {
    na = (i + L.length) % L.length; var n = L[na].dataset.stanica;
    L.forEach(function (e, k) { e.classList.toggle('tu', k === na); e.inert = k !== na; }); B.forEach(function (b, k) { b.setAttribute('aria-current', k === na); });
    var b = B[na], m = b.parentElement; m.scrollTo({ left: b.offsetLeft - m.clientWidth / 2 + b.offsetWidth / 2, behavior: prvi ? 'auto' : 'smooth' });
    o = 1 - o; O[o].src = 'sala/' + n + '-07.webp'; O[o].className = 'da'; O[1 - o].className = '';
    napred.textContent = na === L.length - 1 ? 'Od početka' : 'Idi dalje'; P.idi(n); P.spremi(L[(na + 1) % L.length].dataset.stanica); if (!prvi) history.replaceState(null, '', '#' + n);
  }
  B.forEach(function (b, i) { b.addEventListener('click', function () { pokazi(i); }); });
  S.querySelector('[data-napred]').addEventListener('click', function () { pokazi(na + 1); }); S.querySelector('[data-nazad]').addEventListener('click', function () { pokazi(na - 1); });
  addEventListener('keydown', function (e) { if (/INPUT|SELECT|TEXTAREA/.test(e.target.nodeName) || e.target.closest('.jezik') || S.getBoundingClientRect().bottom < innerHeight * .4) return; if (e.key === 'ArrowRight') pokazi(na + 1); if (e.key === 'ArrowLeft') pokazi(na - 1); });
  addEventListener('hashchange', function () { var i = L.findIndex(function (e) { return '#' + e.dataset.stanica === location.hash; }); if (i >= 0) pokazi(i); });
  pokazi(na, true);
})();
