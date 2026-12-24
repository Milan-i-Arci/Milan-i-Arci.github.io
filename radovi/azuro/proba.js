/* Provera znanja: osam rečenica. Rezultat se pamti do zatvaranja kartice i prelazi u prijavu. */
(function () {
  var p = document.querySelector('[data-proba]'), t = document.querySelector('[name=test]'), cuva = function (v) { try { if (v === undefined) return sessionStorage.getItem('azuro-test'); sessionStorage.setItem('azuro-test', v); } catch (e) {} };
  if (t) { var r = cuva(); if (r) { t.value = r; var o = document.querySelector('.test'); o.hidden = false; o.querySelector('b').textContent = r; } return; }
  if (!p) return;
  var Q = JSON.parse(p.dataset.proba), rec = p.querySelector('.rec'), odg = p.querySelector('.odg'), dalje = p.querySelector('.dalje'), pit = p.querySelector('.pit'), rez = p.querySelector('.rez'), br = p.querySelector('.br'), i = 0, tacno = 0;
  function pitaj(fokus) {
    var q = Q[i], d = q[0].split('___'); rec.textContent = ''; rec.append(d[0]); var s = document.createElement('span'); s.className = 'rupa'; s.textContent = '   '; rec.append(s, d[1]);
    br.textContent = (i + 1) + ' / ' + Q.length; dalje.hidden = true; odg.textContent = '';
    q[1].forEach(function (x, n) { var b = document.createElement('button'); b.type = 'button'; b.textContent = x; b.addEventListener('click', function () { odgovori(n, b, s); }); odg.append(b); });
    if (fokus) odg.firstChild.focus();
  }
  function odgovori(n, b, s) {
    var ok = n === Q[i][2]; if (ok) tacno++; b.classList.add(ok ? 'da' : 'ne');
    [].forEach.call(odg.children, function (x, k) { x.disabled = true; if (k === Q[i][2]) x.classList.add('da'); });
    s.className = 'rupa ' + (ok ? 'da' : 'ne'); s.textContent = ''; if (!ok) { var l = document.createElement('s'); l.textContent = Q[i][1][n]; s.append(l); } var z = document.createElement('ins'); z.textContent = Q[i][1][Q[i][2]]; s.append(z);
    dalje.hidden = false; dalje.focus();
  }
  function kraj() {
    pit.hidden = true; rez.hidden = false; br.textContent = ''; var v = tacno + ' / ' + Q.length; rez.querySelector('.broj').textContent = v; cuva(v);
    var n = tacno < 4 ? 0 : tacno < 7 ? 1 : 2; rez.querySelectorAll('[data-n]').forEach(function (h) { h.hidden = +h.dataset.n !== n; }); rez.focus();
  }
  dalje.addEventListener('click', function () { i++; i < Q.length ? pitaj(true) : kraj(); });
  p.querySelector('.jos').addEventListener('click', function () { i = tacno = 0; rez.hidden = true; pit.hidden = false; pitaj(true); });
  pitaj();
})();
