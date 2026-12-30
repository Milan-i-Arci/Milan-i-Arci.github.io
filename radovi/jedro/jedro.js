document.documentElement.classList.add('js');
/* terasa na početnoj: dan ili veče, prema mestu na strani ili dugmetu */
(function () {
  var t = document.querySelector('[data-terasa]'); if (!t) return; var rucno = false, d = t.querySelectorAll('[data-doba]');
  function stavi(v) { t.classList.toggle('mrkne', v); d.forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.doba === 'vece') === v); }); }
  d.forEach(function (b) { b.addEventListener('click', function () { rucno = true; stavi(b.dataset.doba === 'vece'); }); });
  addEventListener('scroll', function () { var r = t.getBoundingClientRect(), p = -r.top / (r.height - innerHeight); if (p < -.6 || p > 1.6) rucno = false; if (!rucno) stavi(p > .5); }, { passive: true });
})();
/* gornji meni: na početnoj je proziran preko snimka, a čim krenete naniže dobija podlogu */
(function () {
  var h = document.documentElement, pun = null; function p() { var v = scrollY > 50; if (v !== pun) h.classList.toggle('pun', pun = v); } addEventListener('scroll', p, { passive: true }); p();
})();
/* početna: grupe jela kao kartice; strelice rade sa tastature */
(function () {
  var K = document.querySelector('[data-kartice]'); if (!K) return; var T = [].slice.call(K.querySelectorAll('[role=tab]'));
  function idi(i, f) { T.forEach(function (t, j) { var a = i === j; t.setAttribute('aria-selected', a); t.tabIndex = a ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !a; }); var t = T[i], o = t.parentElement; o.scrollTo({ left: t.offsetLeft - (o.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' }); if (f) t.focus({ preventScroll: true }); }
  T.forEach(function (t, i) { t.addEventListener('click', function () { idi(i); }); t.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); idi((i + d + T.length) % T.length, 1); } }); });
})();
/* jelovnik: traka sa grupama prati mesto na strani */
(function () {
  var N = document.querySelector('[data-po-gr]'); if (!N) return; var A = [].slice.call(N.querySelectorAll('a')), S = A.map(function (a) { return document.querySelector(a.hash); }), sad = -1, o = N.firstElementChild;
  function p() { var g = innerHeight * .4, i = 0; S.forEach(function (s, j) { if (s.getBoundingClientRect().top < g) i = j; }); if (innerHeight + scrollY > document.documentElement.scrollHeight - 200) i = S.length - 1; if (i === sad) return; sad = i; A.forEach(function (a, j) { j === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); o.scrollTo({ left: A[i].offsetLeft - (o.clientWidth - A[i].offsetWidth) / 2, behavior: 'smooth' }); }
  addEventListener('scroll', p, { passive: true }); p();
})();
/* crteži na strani O čardi krenu kad uđu u ekran i uvek se završe */
(function () {
  var L = [].slice.call(document.querySelectorAll('[data-krov],[data-km]')); if (!L.length || !('IntersectionObserver' in window)) return;
  L.forEach(function (e) { e.classList.add('ceka'); }); var io = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('ceka'); e.target.classList.add('krece'); io.unobserve(e.target); } }); }, { threshold: .35 }); L.forEach(function (e) { io.observe(e); });
})();
/* visak na strani Ribe Dunava: pokazuje dokle ste stigli */
(function () {
  var D = document.querySelector('[data-dubina]'); if (!D) return; var s = D.querySelectorAll('.visak b span'), sad = -1;
  function p() { var r = D.getBoundingClientRect(), u = (innerHeight * .5 - r.top) / r.height, i = u < .34 ? 0 : u < .67 ? 1 : 2; if (i !== sad) { sad = i; s.forEach(function (x, j) { x.classList.toggle('tu', i === j); }); } } addEventListener('scroll', p, { passive: true }); p();
})();
