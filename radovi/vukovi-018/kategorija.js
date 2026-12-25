/* Kategorija u kik lajtu prema težini (WAKO, seniori) */
(function () {
  var K = { m: [57, 63, 69, 74, 79, 84, 89, 94], z: [50, 55, 60, 65, 70] }, kut = document.querySelector('[data-kat]'); if (!kut) return;
  var kg = kut.querySelector('[name=kg]'), izl = kut.querySelector('output'), lin = kut.querySelector('.skala'), veza = kut.querySelector('[data-uz]'), sk = document.querySelector('[name=kategorija]');
  function r() {
    var p = kut.querySelector('[name=pol]:checked').value, t = +kg.value, L = K[p], i = 0; while (i < L.length && t > L[i]) i++; var ime = i < L.length ? '−' + L[i] + ' kg' : '+' + L[L.length - 1] + ' kg'; izl.textContent = ime; kut.querySelector('[data-kg]').textContent = t;
    lin.replaceChildren.apply(lin, L.concat(['+' + L[L.length - 1]]).map(function (x, j) { var s = document.createElement('i'); s.textContent = typeof x === 'number' ? '−' + x : x; if (j === i) s.className = 'da'; return s; })); if (veza) veza.href = 'prijava.html?kategorija=' + encodeURIComponent((p === 'm' ? 'muškarci ' : 'žene ') + ime);
  }
  kut.addEventListener('input', r); r();
})();
(function () { var q = new URLSearchParams(location.search).get('kategorija'), s = document.querySelector('[name=kategorija]'); if (!q || !s || !/^(muškarci|žene) [−+]\d\d kg$/.test(q)) return; s.value = q; var p = document.querySelector('[data-kat-uz]'); p.hidden = false; p.querySelector('b').textContent = q.replace(/^\S+ /, ''); })();
