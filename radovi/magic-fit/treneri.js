/* Izbor trenera menja broj na koji ide poruka. */
(function () {
  var f = document.querySelector('#javi'), K = [].slice.call(f.querySelectorAll('[name=kome]'));
  function m() { f.dataset.tel = K.find(function (e) { return e.checked; }).value; }
  K.forEach(function (e) { e.addEventListener('change', m); }); m();
  [].forEach.call(document.querySelectorAll('[data-trener]'), function (a) { a.addEventListener('click', function () { var e = K.find(function (x) { return x.value === a.dataset.trener; }); e.checked = true; e.dispatchEvent(new Event('change')); }); });
})();
