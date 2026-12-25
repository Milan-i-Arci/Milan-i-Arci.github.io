document.documentElement.classList.add('js');
/* uvodni video: laptop dobija široku, veliki i gusti ekrani širu od 2560 tačaka, telefon uspravnu verziju; pauzira se dugmetom, van ekrana i kad je traženo manje pokreta */
(function () {
  var v = document.querySelector('.uvod video'), pz = document.querySelector('[data-pauza]'); if (!v) return;
  var hoce = !matchMedia('(prefers-reduced-motion:reduce)').matches && !(navigator.connection && navigator.connection.saveData), vidi = true;
  function stanje() { if (hoce && !v.src) v.src = matchMedia('(max-width:820px)').matches ? v.dataset.mob : v.dataset.v && innerWidth * (devicePixelRatio || 1) > 2100 ? v.dataset.v : v.dataset.src; if (hoce && vidi) { var p = v.play(); if (p) p.catch(function () { }); } else v.pause(); if (pz) pz.classList.toggle('stoji', !hoce); }
  if (pz) pz.addEventListener('click', function () { hoce = !hoce; stanje(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (l) { vidi = l[l.length - 1].isIntersecting; stanje(); }).observe(v);
  if (document.readyState === 'complete') stanje(); else addEventListener('load', stanje);
})();
/* klizač: zrno i cela sekcija menjaju boju sa stepenom prženja */
(function () {
  var s = document.querySelector('[data-przenje]'), u = document.getElementById('tamno'), B = JSON.parse(s.dataset.przenje), z = s.querySelector('.zrno');
  function stavi() { var i = +u.value, b = B[i]; ['--b', '--t', '--z', '--l'].forEach(function (p, k) { s.style.setProperty(p, b[k]); }); z.style.transform = 'rotate(' + (i - 1) * 34 + 'deg)'; s.querySelectorAll('[data-nivo]').forEach(function (d) { d.hidden = +d.dataset.nivo !== i; }); }
  u.addEventListener('input', stavi); stavi();
})();
