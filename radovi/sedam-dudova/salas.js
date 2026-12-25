/* Dvorište (doba dana, izbor duda), snimak peći i najava. */
(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, D = $('[data-dvor]'), rucno = false, sad = 0, izbor = $('[name=dud]'), dan = $('[name=datum]'), vreme = $('[name=vreme]');
  /* doba dana: menja se prema mestu na strani ili dugmetu; prelaz ide po vremenu, pa se uvek završi */
  function doba(i) { if (i === sad) return; sad = i; D.dataset.sat = i; $$('[data-doba]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.doba === i); }); }
  $$('[data-doba]').forEach(function (b) { b.addEventListener('click', function () { rucno = true; doba(+b.dataset.doba); }); });
  if (!MIRNO) addEventListener('scroll', function () { var r = D.getBoundingClientRect(), p = -r.top / (r.height - innerHeight); if (p < -.4 || p > 1.4) rucno = false; if (!rucno && p > -.4 && p < 1.4) doba(Math.max(0, Math.min(4, Math.floor(p * 5.2)))); }, { passive: true });
  new IntersectionObserver(function (l, o) { if (l[0].isIntersecting) { o.disconnect(); D.querySelectorAll('img').forEach(function (m) { m.loading = 'eager'; }); } }, { rootMargin: '900px' }).observe(D);
  function dud(n) { $$('[data-dud]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.dud === n); }); $$('[data-dud-opis]').forEach(function (o) { o.hidden = o.dataset.dudOpis !== (+n ? n : '0'); }); }
  $$('[data-dud]').forEach(function (b) { b.addEventListener('click', function () { izbor.value = b.dataset.dud; dud(b.dataset.dud); }); }); izbor.addEventListener('change', function () { dud(izbor.value); });
  /* ponedeljkom je zatvoreno, nedeljom se radi do 17 */
  function proveri() { var d = dan.value ? new Date(dan.value + 'T12:00').getDay() : -1; dan.setCustomValidity(d === 1 ? 'x' : ''); [].forEach.call(vreme.options, function (o) { o.disabled = o.hidden = d === 0 && parseInt(o.value, 10) > 15; }); if (vreme.selectedOptions[0].disabled) vreme.value = '13:00'; }
  ['input', 'change'].forEach(function (e) { dan.addEventListener(e, proveri, true); }); dan.form.addEventListener('submit', proveri, true);
  $$('[data-broj]').forEach(function (o) { var i = o.querySelector('input'); o.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () { i.value = Math.max(+i.min, Math.min(+i.max, (+i.value || 0) + +b.dataset.za)); i.dispatchEvent(new Event('input', { bubbles: true })); }); }); });
  /* snimak peći radi samo dok se vidi */
  $$('[data-film]').forEach(function (v) { if (MIRNO || navigator.connection && navigator.connection.saveData) return; new IntersectionObserver(function (l) { if (!l[l.length - 1].isIntersecting) return v.pause(); if (!v.src) { v.src = matchMedia('(max-width:820px)').matches ? v.dataset.mob : v.dataset.src; v.addEventListener('playing', function () { v.classList.add('ide'); }, { once: true }); } var p = v.play(); if (p) p.catch(function () { }); }, { rootMargin: '200px' }).observe(v); });
})();
