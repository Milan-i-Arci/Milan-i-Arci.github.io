/* Do svadbe: koliko nedelja i časova ostaje */
(function () {
  var f = document.querySelector('form[data-upit]'); if (!f) return; var sta = f.querySelector('[name=sta]'), d = f.querySelector('[name=datum]'), kut = document.querySelector('.svadba'), rez = document.querySelector('[data-ostaje]'), sk = f.querySelector('[name=ostalo]');
  var q = new URLSearchParams(location.search).get('sta'); if (q) [].forEach.call(sta.options, function (o) { if (o.dataset.k === q) sta.value = o.value; });
  function racun() {
    var sv = sta.selectedOptions[0].dataset.k === 'svadba'; kut.hidden = !sv; d.required = sv; if (!sv) { d.value = ''; sk.value = ''; rez.hidden = true; return; }
    if (!d.value) { rez.hidden = true; sk.value = ''; return; }
    var n = Math.max(0, Math.floor((new Date(d.value + 'T12:00') - Date.now()) / 6048e5)); rez.hidden = false;
    rez.querySelector('b').textContent = n; [].forEach.call(rez.querySelectorAll('[data-r]'), function (p) { p.hidden = p.dataset.r !== (n >= 12 ? 'mirno' : n >= 5 ? 'taman' : 'brzo'); }); sk.value = n;
  }
  sta.addEventListener('change', racun); d.addEventListener('input', racun); racun();
})();
