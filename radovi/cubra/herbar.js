/* Herbar: izbor meseca i list biljke preko celog ekrana. */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); }, bi = [].slice.call(document.querySelectorAll('.bilj')), du = [].slice.call(document.querySelectorAll('[data-m]')), sta = $('[data-sta]'), sve = sta.textContent, D = $('.hd'), gde = 0;
  du.forEach(function (b) { b.addEventListener('click', function () {
    var m = +b.dataset.m, n = 0; du.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    bi.forEach(function (x) { var da = !m || m >= +x.dataset.od && m <= +x.dataset.do || x.id === 'glog' && m === 5; x.classList.toggle('nije', !da); if (da) n++; });
    sta.textContent = !m ? sve : !n ? 'Tada planina miruje. Sušeno bilje je u radnji, a beremo ponovo u aprilu.' : n === 1 ? 'Tada beremo jednu biljku. Dodirnite je.' : 'Tada beremo ovoliko biljaka: ' + n + '. Dodirnite neku.';
  }); });
  function prikazi(i) { gde = (i + bi.length) % bi.length; var b = bi[gde], m = $('img', b).cloneNode(); m.sizes = '(max-width:820px) 100vw, 55vw'; m.loading = 'eager'; m.alt = $('img', b).alt; $('.hd-s').replaceChildren(m); var t = $('.bt', b).cloneNode(true); t.style.display = 'block'; $('.hd-t').replaceChildren(t); $('.hd-t').scrollTop = D.scrollTop = 0; history.replaceState(null, '', '#' + b.id); }
  function otvori(i) { if (!D.open) { D.showModal(); document.documentElement.style.overflow = 'hidden'; } prikazi(i); }
  bi.forEach(function (b, i) { $('.bs', b).addEventListener('click', function () { otvori(i); }); });
  $('.zat').addEventListener('click', function () { D.close(); }); D.addEventListener('close', function () { document.documentElement.style.overflow = ''; history.replaceState(null, '', location.pathname + location.search); $('.bs', bi[gde]).focus(); });
  $('[data-l]', D).addEventListener('click', function () { prikazi(gde - 1); }); $('[data-d]', D).addEventListener('click', function () { prikazi(gde + 1); });
  D.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') prikazi(gde - 1); if (e.key === 'ArrowRight') prikazi(gde + 1); });
  function izAdrese() { var i = bi.findIndex(function (b) { return '#' + b.id === location.hash; }); if (i >= 0) otvori(i); } addEventListener('hashchange', izAdrese); izAdrese();
})();
