/* Prijava: plesni karnet se popunjava sam dok se bira, a cipele na podu naprave korak za svaki popunjen odgovor. */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); };
  var hod = $('[data-hod]'), toci = $$('.fo');
  toci.forEach(function (fo) {
    var f = $('form', fo), kar = $('[data-karnet]', fo), diralo = new Set();
    /* grupe: polja sa istim nazivom (data-p) su jedan red u karnetu */
    var red = [], G = {}; $$('input:not([type=hidden]),select,textarea', f).forEach(function (e) { var p = e.dataset.p; if (!G[p]) { G[p] = []; red.push(p); } G[p].push(e); });
    function naziv(e) { var o = e.closest('fieldset'), l = o ? $('legend', o) : $('label[for="' + e.id + '"]', f); return l.firstChild.textContent; }
    function vrednost(p) { return G[p].map(function (e) { if (e.type === 'radio' || e.type === 'checkbox') return e.checked ? e.nextElementSibling.textContent : ''; if (e.tagName === 'SELECT') return e.selectedOptions[0].textContent; if (e.type === 'date') return e.value ? e.value.split('-').reverse().map(Number).join('.') + '.' : ''; return e.value.trim(); }).filter(Boolean).join(', '); }
    red.forEach(function (p) { if (p === 'Napomena') return; var li = document.createElement('li'); li.dataset.p = p; li.innerHTML = '<small></small><span data-ne-prevodi></span>'; kar.appendChild(li); });
    function osvezi() {
      var n = 0; $$('li', kar).forEach(function (li) { var p = li.dataset.p, v = diralo.has(p) ? vrednost(p) : '', s = li.lastChild; $('small', li).textContent = naziv(G[p][0]); if (s.textContent !== v) { s.textContent = v; li.classList.remove('pise'); if (v) { void li.offsetWidth; li.classList.add('pise'); } } if (v) n++; });
      if (hod && hod.podijum && !fo.hidden) hod.podijum.do(Math.round(n / $$('li', kar).length * 8));
    }
    f.addEventListener('input', function (e) { if (e.target.dataset.p) diralo.add(e.target.dataset.p); osvezi(); }); fo.osvezi = osvezi; new MutationObserver(osvezi).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); osvezi();
    /* koliko ostaje do svadbe */
    var d = $('[name=datum]', f); if (d) { var rez = $('[data-ostaje]', f), sk = $('[name=ostalo]', f), rac = function () { var n = d.value ? Math.max(0, Math.floor((new Date(d.value + 'T12:00') - Date.now()) / 6048e5)) : null; sk.value = n === null ? '' : n; $('b', rez).textContent = n; $$('[data-r]', rez).forEach(function (p) { var r = p.dataset.r; p.hidden = n === null ? r !== 'prazno' : r !== 'broj' && r !== (n >= 12 ? 'mirno' : n >= 5 ? 'taman' : 'brzo'); }); }; d.addEventListener('input', rac); }
  });
  /* tri toka na istoj strani: bira se jedan, ostali su sklonjeni */
  var tk = $('[data-tokovi]'); if (tk) {
    var izaberi = function (t) { toci.forEach(function (fo) { fo.hidden = fo.dataset.tok !== t; if (!fo.hidden) fo.osvezi(); }); document.body.dataset.tok = t; }, q = new URLSearchParams(location.search).get('sta'); q = { takmicenje: 'deca' }[q] || q;
    var r = $('[value="' + (q || 'odrasli') + '"]', tk) || $('[value=odrasli]', tk); r.checked = true; izaberi(r.value); tk.addEventListener('change', function (e) { izaberi(e.target.value); });
  }
})();
