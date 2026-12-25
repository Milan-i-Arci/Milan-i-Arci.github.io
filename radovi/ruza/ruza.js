/* Bio šop Ruža: „otvoreno sada“ po satu u Somboru. 0 = nedelja */
(function () {
  var SATI = { 0: null, 1: [8, 15], 2: [8, 15], 3: [8, 15], 4: [8, 15], 5: [8, 15], 6: [8, 12] };
  var DANI = ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'četvrtak', 'petak', 'subota'], bilo = '';
  function osvezi() {
    var d = {}, s;
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Belgrade', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { d[x.type] = x.value; });
    var dan = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(d.weekday), sat = +d.hour + d.minute / 60, h = SATI[dan], otv = h && sat >= h[0] && sat < h[1];
    if (otv) s = 'Sada otvoreno · radimo do ' + h[1] + 'h';
    else if (h && sat < h[0]) s = 'Sada zatvoreno · otvaramo danas od ' + h[0] + 'h';
    else for (var i = 1; i < 8; i++) { var n = (dan + i) % 7; if (SATI[n]) { s = 'Sada zatvoreno · otvaramo ' + (i === 1 ? 'sutra' : DANI[n]) + ' od ' + SATI[n][0] + 'h'; break; } }
    document.documentElement.classList.toggle('zatvoreno', !otv);
    if (s !== bilo) { bilo = s; document.querySelectorAll('[data-radi]').forEach(function (e) { e.textContent = s; }); }
    document.querySelectorAll('[data-dani]').forEach(function (e) { e.classList.toggle('danas', e.dataset.dani.split(',').indexOf(String(dan)) >= 0); });
  }
  osvezi(); setInterval(osvezi, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) osvezi(); });
})();

/* --- Naslovi: ako se reč prelomi na pola (duge reči u prevodima), slova se smanje dok ne stane cela */
(function () {
  var RE; try { RE = new RegExp('[\\p{L}]+', 'gu'); } catch (e) { return; }
  function lomi(h) {
    var w = document.createTreeWalker(h, 4), n, m, r = document.createRange();
    while ((n = w.nextNode())) { RE.lastIndex = 0; while ((m = RE.exec(n.data))) {
      if (m[0].length < 6) continue;
      r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      var q = [].filter.call(r.getClientRects(), function (x) { return x.width > 0; });
      if (q.length > 1 && Math.abs(q[0].top - q[q.length - 1].top) > 2) return true;
    } }
    return false;
  }
  function uklopi() {
    [].forEach.call(document.querySelectorAll('h1,h2,h3'), function (h) {
      if (h.dataset.manji) { h.style.fontSize = h.style.maxWidth = ''; delete h.dataset.manji; }
      if (!h.offsetWidth || !lomi(h)) return;
      var g = getComputedStyle(h), f = parseFloat(g.fontSize), k = .96; h.dataset.manji = '1';
      if (g.maxWidth.slice(-2) === 'px') h.style.maxWidth = g.maxWidth;
      do { h.style.fontSize = f * k + 'px'; k -= .04; } while (k > .4 && lomi(h));
    });
  }
  var c = 0, s = innerWidth; function kasnije() { cancelAnimationFrame(c); c = requestAnimationFrame(uklopi); }
  new MutationObserver(kasnije).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  addEventListener('resize', function () { if (innerWidth !== s) { s = innerWidth; kasnije(); } });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(kasnije);
  addEventListener('load', kasnije); kasnije();
})();
