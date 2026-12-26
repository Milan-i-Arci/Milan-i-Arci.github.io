/* Primeri Tri bođoša postoje na svih 7 jezika: veze i slike sa data-jez prate jezik izabran na sajtu.
   Veza: data-primer="maks|pro|osnovni|meni". Slika: img/paketi/korpa.webp je srpska, korpa-de.webp nemačka. */
(function(){
var MENI={sr:'meni',en:'en/menu',hu:'hu/etlap',de:'de/speisekarte',ru:'ru/menu',sk:'sk/menu',ro:'ro/meniu'};
var KUDA={
  maks:function(j){return 'tri-bodosa-maks/'+(j==='sr'?'index':j)},
  osnovni:function(j){return 'tri-bodosa/'+(j==='sr'?'index':j)},
  pro:function(j){return 'tri-bodosa-pro/'+(j==='sr'?'':j+'/')+'index'},
  meni:function(j){return 'tri-bodosa-pro/'+MENI[j]}
};
function primeni(j){
  if(!MENI[j])j='sr';
  [].forEach.call(document.querySelectorAll('[data-primer]'),function(a){a.setAttribute('href','radovi/'+KUDA[a.getAttribute('data-primer')](j)+'.html')});
  [].forEach.call(document.querySelectorAll('img[data-jez]'),function(m){var s=m.getAttribute('data-jez')+(j==='sr'?'':'-'+j)+'.webp';if(m.getAttribute('src')!==s)m.src=s});
}
if(window.JZ)primeni(JZ.jezik());
document.addEventListener('jezik',function(e){primeni(e.detail.jezik)});
})();
