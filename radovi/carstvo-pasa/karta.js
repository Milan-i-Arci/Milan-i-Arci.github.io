/* Karta se jednom sama okrene (mokar pas pa sređen), posle je okreće posetilac. */
(function () {
  var k = document.querySelector('.karta'), n = 0;
  function okreni() { n++; k.style.transform = 'rotate(' + (4 + n * 180) + 'deg)'; }
  k.addEventListener('click', okreni); document.querySelector('.okreni').addEventListener('click', okreni);
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) { var t = setTimeout(okreni, 1700); k.addEventListener('pointerdown', function () { clearTimeout(t); }); }
  else okreni();
})();
