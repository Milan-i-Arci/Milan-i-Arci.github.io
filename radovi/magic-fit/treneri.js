/* Izbor trenera menja broj na koji ide poruka. */
(function () {
  var f = document.querySelector('#javi'), s = f.querySelector('[data-kome]'), T = ['+381638752933', '+381611364658'];
  function m() { f.dataset.tel = T[s.selectedIndex]; }
  s.addEventListener('change', m); m();
  [].forEach.call(document.querySelectorAll('[data-trener]'), function (a) { a.addEventListener('click', function () { s.selectedIndex = T.indexOf(a.dataset.trener); m(); }); });
})();
