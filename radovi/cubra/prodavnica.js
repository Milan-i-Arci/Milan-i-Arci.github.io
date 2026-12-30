/* Vrste: kartice se presele na novo mesto (View Transitions), a bez toga se samo zamene. */
(function () {
  var g = document.querySelector('.pr-mreza'), r = [].slice.call(g.children), d = [].slice.call(document.querySelectorAll('[data-f]')); 
  function red() { var i = 0; r.forEach(function (x) { if (!x.hidden && !x.classList.contains('moja')) { var m = i++ % 8; x.classList.toggle('sir', m === 3 || m === 4); } }); }
  red(); r.forEach(function (x, i) { x.style.viewTransitionName = 'r' + i; });
  d.forEach(function (b) { b.addEventListener('click', function () {
    var f = b.dataset.f, radi = function () { d.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); r.forEach(function (x) { x.hidden = f !== 'sve' && x.dataset.v !== f; }); red(); };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches) document.startViewTransition(radi); else radi();
  }); });
})();
