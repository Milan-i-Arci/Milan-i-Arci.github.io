/* dodir okreće razglednicu */
document.querySelectorAll('.rz').forEach(function (k) { k.addEventListener('click', function () { k.setAttribute('aria-pressed', k.getAttribute('aria-pressed') !== 'true'); }); });
