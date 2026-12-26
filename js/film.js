/* Snimak sajta u .film: na telefonu uspravan, na laptopu položen, na izabranom jeziku (maks-laptop.mp4 je srpski, maks-laptop-de.mp4 nemački...). Učitava se tek kad se vidi, a stoji ako je u telefonu isključeno kretanje. */
(function(){
var vs=document.querySelectorAll('video[data-film]');if(!vs.length)return;
var uzak=matchMedia('(max-width:699px)'),mirno=matchMedia('(prefers-reduced-motion: reduce)').matches;
var jezik=window.JZ?JZ.jezik():'sr';
function ime(v){return v.getAttribute('data-film')+(uzak.matches?'-telefon':'-laptop')+(jezik==='sr'?'':'-'+jezik)}
function pusti(v){if(!mirno&&!v.dataset.stoji)v.play().catch(function(){})}
function postavi(v){var n=ime(v),t=v.src?v.currentTime:0;if(v.getAttribute('poster')!==n+'.webp')v.poster=n+'.webp';
  if(v.src&&v.getAttribute('src')!==n+'.mp4'){v.src=n+'.mp4';v.addEventListener('loadedmetadata',function(){v.currentTime=Math.min(t,v.duration||0)},{once:true});pusti(v)}}
function sve(){[].forEach.call(vs,postavi)}
sve();uzak.addEventListener('change',sve);
document.addEventListener('jezik',function(e){jezik=e.detail.jezik;sve()});
if(mirno||!('IntersectionObserver' in window)){[].forEach.call(vs,function(v){v.controls=true;v.src=ime(v)+'.mp4'});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
  if(e.isIntersecting){delete v.dataset.stoji;if(!v.src){v.muted=true;v.src=ime(v)+'.mp4'}pusti(v)}else{v.dataset.stoji=1;if(v.src)v.pause()}})},{threshold:.25});
[].forEach.call(vs,function(v){io.observe(v)});
})();
