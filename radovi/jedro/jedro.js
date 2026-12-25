document.documentElement.classList.add('js');
/* terasa na početnoj: dan ili veče, prema mestu na strani ili dugmetu */
(function () {
  var t = document.querySelector('[data-terasa]'); if (!t) return; var rucno = false, d = t.querySelectorAll('[data-doba]');
  function stavi(v) { t.classList.toggle('mrkne', v); d.forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.doba === 'vece') === v); }); }
  d.forEach(function (b) { b.addEventListener('click', function () { rucno = true; stavi(b.dataset.doba === 'vece'); }); });
  addEventListener('scroll', function () { var r = t.getBoundingClientRect(), p = -r.top / (r.height - innerHeight); if (p < -.6 || p > 1.6) rucno = false; if (!rucno) stavi(p > .5); }, { passive: true });
})();
