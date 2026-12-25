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
/* terasa na početnoj: dan ili veče, prema mestu na strani ili dugmetu */
(function () {
  var t = document.querySelector('[data-terasa]'); if (!t) return; var rucno = false, d = t.querySelectorAll('[data-doba]');
  function stavi(v) { t.classList.toggle('mrkne', v); d.forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.doba === 'vece') === v); }); }
  d.forEach(function (b) { b.addEventListener('click', function () { rucno = true; stavi(b.dataset.doba === 'vece'); }); });
  addEventListener('scroll', function () { var r = t.getBoundingClientRect(), p = -r.top / (r.height - innerHeight); if (p < -.6 || p > 1.6) rucno = false; if (!rucno) stavi(p > .5); }, { passive: true });
})();
