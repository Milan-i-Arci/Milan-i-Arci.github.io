/* Upit: tema i vrsta životinje biraju se dodirom. Poruka ide na Viber ili SMS, a ambulanta odgovara. */
(function () {
  var f = document.querySelector('form[data-upit]'), u = f.elements.usluga, vr = f.elements.vrsta;
  [].forEach.call(f.querySelectorAll('[data-usluga]'), function (b) {
    b.addEventListener('click', function () { [].forEach.call(f.querySelectorAll('[data-usluga]'), function (x) { x.setAttribute('aria-pressed', x === b); }); u.value = b.dataset.usluga; u.dispatchEvent(new Event('input')); });
    if (location.hash.slice(3) === b.id.slice(2)) b.click();
  });
  function v() { vr.value = GV.s.vrsta === 'macka' ? 'mačka' : GV.s.vrsta === 'drugo' ? 'druga životinja' : 'pas'; } v(); addEventListener('plocica', v);
  f.addEventListener('submit', function () { var g = [].filter.call(f.querySelectorAll('.izbor .greska'), function (x) { return !x.hidden; })[0]; if (g) g.closest('.izbor').scrollIntoView({ block: 'center' }); });
})();
