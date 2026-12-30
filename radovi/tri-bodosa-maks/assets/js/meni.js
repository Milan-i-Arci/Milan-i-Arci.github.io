/* Tri bođoša, Maks: iscrtava meni iz data/sadrzaj.js. Isti kod pravi i gotove strane, pa se meni vidi i pre nego što se skripta učita. */
(function (W) {
  var LIST = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19C4 10 9 5 19 5c0 10-5 15-14 14zM5 19c3-5 6-8 10-10"/></svg>', PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var T = { sr: ['Dodaj', 'Bez mesa', 'Posno', 'Bez glutena', 'Za decu', 'Uvećajte'], en: ['Add', 'Meat-free', 'Fasting', 'Gluten-free', 'For kids', 'Enlarge'], hu: ['Hozzáadás', 'Húsmentes', 'Böjtös', 'Gluténmentes', 'Gyerekeknek', 'Nagyítás'], de: ['Hinzufügen', 'Ohne Fleisch', 'Fastenspeise', 'Glutenfrei', 'Für Kinder', 'Vergrößern'], ru: ['Добавить', 'Без мяса', 'Постное', 'Без глютена', 'Для детей', 'Увеличить'], sk: ['Pridať', 'Bez mäsa', 'Pôstne', 'Bez lepku', 'Pre deti', 'Zväčšiť'], ro: ['Adaugă', 'Fără carne', 'De post', 'Fără gluten', 'Pentru copii', 'Mărește'] };
  function e(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function ime(j, J) { return J !== 'sr' && Array.isArray(j[J]) && j[J][0] || j.naziv; }
  function opis(j, J) { return J !== 'sr' && Array.isArray(j[J]) ? j[J][1] : j.opis; }
  function novac(x, J) { return String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, J === 'sr' || J === 'de' || J === 'ro' ? '.' : J === 'en' ? ',' : '\u00a0') + '\u00a0RSD'; }
  function oznake(j, J) { var t = T[J], r = []; if (j.posno) r.push(t[2]); else if (j.bezMesa) r.push(t[1]); if (j.bezGlutena) r.push(t[3]); if (j.zaDecu) r.push(t[4]); return r; }
  function jela(D) { var r = []; (D.meni || []).forEach(function (g) { (g && g.jela || []).forEach(function (j) { if (j && j.naziv) r.push(j); }); }); return r; }
  /* puno = strana Meni: krupnije slike, oznake i slika grupe; inače spisak na glavnoj strani */
  function html(D, J, pitajte, puno) {
    var i = -1, t = T[J];
    return (D.meni || []).map(function (g, n) {
      if (!g || !Array.isArray(g.jela)) return ''; var naslov = e(J !== 'sr' && g[J] || g.grupa || ''), prva = g.jela.filter(function (j) { return j && j.slika; })[0], u = g.jela.map(function (j) {
        if (!j || !j.naziv) return ''; i++; var im = e(ime(j, J)).replace(/(\d) (?=(l|dl|cl|л)(?![a-zа-я]))/g, '$1\u00a0'), sl = /^[a-z]+$/.test(j.slika || ''), op = opis(j, J), oz = puno ? oznake(j, J) : [];
        if (j.bezMesa && !puno) im = im.replace(/([^\s-]+)$/, '<span class="uz">$1\u00a0<span class="bez" title="' + t[1] + '">' + LIST + '<span class="sr">' + t[1] + '</span></span></span>');
        var slika = sl ? '<img class="sl" src="assets/img/jelo-' + j.slika + '-s.webp" alt="" width="88" height="88" loading="lazy">' : '';
        if (puno && sl) slika = '<button class="j-sl" type="button" data-jelo-o="' + i + '" aria-label="' + t[5] + ': ' + e(ime(j, J)) + '">' + slika + '</button>';
        return '<li' + (sl ? ' data-sl="' + j.slika + '"' : '') + (puno ? ' data-oz="' + (j.bezMesa ? 'm' : '') + (j.posno ? 'p' : '') + (j.bezGlutena ? 'g' : '') + (j.zaDecu ? 'd' : '') + '"' : '') + '>' + slika + '<div><div class="red"><span>' + im + '</span><span class="cena">' + (j.cena > 0 ? novac(j.cena, J) : pitajte) + '</span></div>' + (op ? '<p>' + e(op) + '</p>' : '') + (oz.length ? '<p class="oz">' + oz.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</p>' : '') + '</div>' + (j.cena > 0 && !j.samoUSali ? '<button class="plus" type="button" data-dodaj="' + i + '" aria-label="' + t[0] + ': ' + e(ime(j, J)) + '">' + PLUS + '</button>' : '') + '</li>';
      }).join('');
      return puno ? '<section class="grupa" id="g' + (n + 1) + '"><div class="g-l"><h2>' + naslov + '</h2>' + (prva ? '<img src="assets/img/jelo-' + (g.naslovna || prva.slika) + '.webp" alt="" width="960" height="1200" loading="lazy">' : '') + '</div><ul>' + u + '</ul></section>' : '<section><h3>' + naslov + '</h3><ul>' + u + '</ul></section>';
    }).join('');
  }
  W.TBM = { html: html, ime: ime, opis: opis, novac: novac, oznake: oznake, jela: jela };
})(typeof window === 'undefined' ? module.exports : window);
