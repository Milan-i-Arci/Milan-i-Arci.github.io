/* "Otvoreno sada" po beogradskom vremenu; radno vreme je u data-radno (0 = nedelja) */
(function () {
  var e = document.querySelector('[data-radno]'); if (!e) return;
  var R = JSON.parse(e.dataset.radno);
  function osvezi() {
    var d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Belgrade' })), n = d.getHours() * 60 + d.getMinutes();
    var m = function (s) { var p = s.split(':'); return p[0] * 60 + +p[1]; }, r = R[d.getDay()], o = !!r && n >= m(r[0]) && n < m(r[1]);
    e.classList.toggle('radi', o); e.children[0].hidden = !o; e.children[1].hidden = o;
    document.querySelectorAll('[data-dan]').forEach(function (x) { x.style.setProperty('--sad', n >= 720 && n <= 1260 ? (n - 720) / 5.4 : -9); x.classList.toggle('danas', x.dataset.dan.split(',').indexOf(String(d.getDay())) > -1); });
  }
  osvezi(); setInterval(osvezi, 60000);
})();
