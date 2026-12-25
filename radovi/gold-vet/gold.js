/* Ime i oblik pločice prate posetioca kroz strane dok ne zatvori karticu. Noću (van radnog vremena) sajt je tamnoplav. */
(function () {
  var K = 'goldvet', s = {}; try { s = JSON.parse(sessionStorage.getItem(K)) || {}; } catch (e) {}
  function javi() { try { sessionStorage.setItem(K, JSON.stringify(s)); } catch (e) {} dispatchEvent(new CustomEvent('plocica', { detail: s })); }
  window.GV = { s: s, javi: javi };
  var polje = document.querySelector('[data-ime]');
  if (polje) {
    polje.value = s.ime || '';
    polje.addEventListener('input', function () { s.ime = polje.value.trim().slice(0, 14); javi(); });
    polje.form && !polje.form.dataset.upit && polje.form.addEventListener('submit', function (e) { e.preventDefault(); location.href = 'termin.html'; });
  }
  var ob = [].slice.call(document.querySelectorAll('[data-oblik]'));
  function oznaci() { ob.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.oblik === (s.oblik || 'krug')); }); }
  ob.forEach(function (b) { b.addEventListener('click', function () { s.oblik = b.dataset.oblik; oznaci(); javi(); }); }); oznaci();
  document.querySelectorAll('[data-vrsta]').forEach(function (b, i, l) {
    function o() { l.forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.vrsta === (s.vrsta || 'pas')); }); }
    b.addEventListener('click', function () { s.vrsta = b.dataset.vrsta; o(); javi(); }); o();
  });
  var v = document.querySelector('video[data-video]');
  if (v) {
    var d = document.querySelector('[data-pusti]'), sam = !matchMedia('(prefers-reduced-motion:reduce)').matches, rucno = false;
    v.src = innerWidth * (devicePixelRatio || 1) > 2100 ? v.dataset.v : v.dataset.video;
    var stanje = function () { d.classList.toggle('ide', !v.paused); d.setAttribute('aria-pressed', !v.paused); };
    v.addEventListener('play', stanje); v.addEventListener('pause', stanje);
    d.addEventListener('click', function () { rucno = v.paused ? false : true; v.paused ? v.play() : v.pause(); });
    new IntersectionObserver(function (e) { if (e[0].isIntersecting) { if (sam && !rucno) v.play().catch(function () {}); } else v.pause(); }, { threshold: .35 }).observe(v);
  }
})();
