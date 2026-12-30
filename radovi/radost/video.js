/* uvodni video: laptop dobija široku, veliki i gusti ekrani širu od 2560 tačaka, telefon uspravnu verziju; staje van ekrana, a uz traženo manje pokreta ostaje slika */
(function () {
  var v = document.querySelector('.uvod video'); if (!v) return;
  var hoce = !matchMedia('(prefers-reduced-motion:reduce)').matches && !(navigator.connection && navigator.connection.saveData), vidi = true;
  function stanje() { if (!hoce) return; if (!v.src) v.src = matchMedia('(max-width:820px)').matches ? v.dataset.mob : innerWidth * (devicePixelRatio || 1) > 2100 ? v.dataset.v : v.dataset.src; if (vidi) { var p = v.play(); if (p) p.catch(function () { }); } else v.pause(); }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (l) { vidi = l[l.length - 1].isIntersecting; stanje(); }).observe(v);
  if (document.readyState === 'complete') stanje(); else addEventListener('load', stanje);
})();
