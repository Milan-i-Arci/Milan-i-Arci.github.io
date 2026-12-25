/* uvodni video: laptop dobija široku, veliki i gusti ekrani širu od 2560 tačaka, telefon uspravnu verziju; pauzira se dugmetom, van ekrana i kad je traženo manje pokreta */
(function () {
  var v = document.querySelector('.uvod video'), pz = document.querySelector('[data-pauza]'); if (!v) return;
  var hoce = !matchMedia('(prefers-reduced-motion:reduce)').matches && !(navigator.connection && navigator.connection.saveData), vidi = true;
  function stanje() { if (hoce && !v.src) v.src = matchMedia('(max-width:820px)').matches ? v.dataset.mob : v.dataset.v && innerWidth * (devicePixelRatio || 1) > 2100 ? v.dataset.v : v.dataset.src; if (hoce && vidi) { var p = v.play(); if (p) p.catch(function () { }); } else v.pause(); if (pz) pz.classList.toggle('stoji', !hoce); }
  if (pz) pz.addEventListener('click', function () { hoce = !hoce; stanje(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (l) { vidi = l[l.length - 1].isIntersecting; stanje(); }).observe(v);
  if (document.readyState === 'complete') stanje(); else addEventListener('load', stanje);
})();
