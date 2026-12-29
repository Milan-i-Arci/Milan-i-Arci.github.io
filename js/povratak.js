/* Dugme „Vrati se na početnu“ na demo sajtovima: vodi na početnu Milan i Arči sa svake podstrane.
   Dovoljan je jedan red pred </body> (broj ../ zavisi od dubine strane):
     <script src="../../js/povratak.js" defer></script>
   Po potrebi na istom redu: data-strana="levo" (samo na širim ekranima), data-z="60", data-dole="24" (razmak od dna u px).
   Traku prikačenu uz dno (Pozovite, Viber, Mapa) samo prepoznaje i staje iznad nje.
   Kad klijent kupi sajt, ovaj red se samo obriše. */
(function(){
var S=document.currentScript;
if(!S||document.getElementById('mia-nazad')||window.top!==window.self)return;
var T={
  sr:['Vrati se na početnu','Vrati se na početnu stranu sajta Milan i Arči'],
  cyr:['Врати се на почетну','Врати се на почетну страну сајта Милан и Арчи'],
  en:['Back to homepage','Back to the Milan and Archie homepage'],
  hu:['Vissza a főoldalra','Vissza a Milán és Arcsi főoldalára'],
  de:['Zurück zur Startseite','Zurück zur Startseite von Milan und Archie'],
  ru:['На главную','На главную страницу сайта «Милан и Арчи»'],
  sk:['Späť na hlavnú stránku','Späť na hlavnú stránku Milan a Arči'],
  ro:['Înapoi la prima pagină','Înapoi la prima pagină Milan și Arci']};
var H=document.documentElement,levo=S.getAttribute('data-strana')==='levo',razmak=S.getAttribute('data-dole');
var c=document.createElement('style');
c.textContent='#mia-nazad{all:initial;box-sizing:border-box;position:fixed;right:max(16px,env(safe-area-inset-right));bottom:calc(var(--mia-dole,16px) + env(safe-area-inset-bottom));z-index:'+(parseInt(S.getAttribute('data-z'),10)||60)+
';display:inline-flex;align-items:center;height:46px;min-width:46px;padding:0 13px;border-radius:23px;background:#1b1a18;color:#fff;box-shadow:0 0 0 1px rgba(255,255,255,.28),0 10px 24px -8px rgba(0,0,0,.5);font:600 15px/1.3 var(--mia-font,system-ui,sans-serif);white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background-color .2s}'+
'#mia-nazad:hover{background:#3a3833}#mia-nazad:focus-visible{outline:3px solid #fff;outline-offset:2px;box-shadow:0 0 0 7px #1b1a18}'+
'#mia-nazad svg{display:block;flex:none;width:20px;height:20px;transition:transform .25s cubic-bezier(.2,.7,.2,1)}#mia-nazad:hover svg{transform:translateX(-2px)}'+
'#mia-nazad span{all:unset;display:block;overflow:hidden;max-width:260px;padding:0 5px 0 8px;opacity:1;transition:max-width .35s cubic-bezier(.2,.7,.2,1),padding .35s cubic-bezier(.2,.7,.2,1),opacity .2s}'+
'#mia-nazad.malo:not(:focus-visible) span{max-width:0;padding:0;opacity:0}'+
'@media(hover:hover){#mia-nazad.malo:hover span{max-width:260px;padding:0 5px 0 8px;opacity:1}}'+
(levo?'@media(min-width:700px){#mia-nazad{right:auto;left:max(16px,env(safe-area-inset-left))}}':'')+
'@media(prefers-reduced-motion:reduce){#mia-nazad,#mia-nazad *{transition:none!important}}@media print{#mia-nazad{display:none}}';
document.head.appendChild(c);
var a=document.createElement('a'),t=document.createElement('span');
a.id='mia-nazad';a.href=new URL('../index.html',S.src).href;
a.setAttribute('data-ne-prevodi','');
a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5M11 5.500 4.500 12l6.500 6.500"/></svg>';
a.appendChild(t);
function jezik(){
  var l=(H.lang||'sr').toLowerCase(),x=T[/cyrl/.test(l)?'cyr':l.slice(0,2)]||T.sr;
  t.textContent=x[0];a.setAttribute('aria-label',x[1]);a.title=x[1];
}
/* traka uz dno ekrana: dugme se podiže iznad nje */
function dno(){
  if(razmak!==null){a.style.setProperty('--mia-dole',parseInt(razmak,10)+'px');return}
  var v=0,h=innerHeight,r=a.getBoundingClientRect();
  [r.left+4,r.right-4,innerWidth/2].forEach(function(x){
    document.elementsFromPoint(x,h-14).forEach(function(e){
      for(;e&&e!==document.body&&e!==H;e=e.parentElement){
        if(e===a)return;
        if(getComputedStyle(e).position==='fixed'){var q=e.getBoundingClientRect();if(q.height<130&&q.bottom>h-30&&q.width>innerWidth*.6)v=Math.max(v,h-q.top);return}
      }})});
  a.style.setProperty('--mia-dole',(v?v+10:16)+'px');
}
/* natpis se vidi na početku i kad se strana vraća naviše; pri čitanju ostaje samo strelica */
var y0=scrollY,ceka=0;
function skrol(){
  var y=scrollY;
  if(Math.abs(y-y0)>8){a.classList.toggle('malo',y>y0&&y>40||y>40&&innerWidth<700);y0=y}
  if(!ceka)ceka=setTimeout(function(){ceka=0;dno()},180);
}
function start(){
  a.style.setProperty('--mia-font',getComputedStyle(document.body).fontFamily);
  jezik();document.body.appendChild(a);dno();setTimeout(dno,900);
  if(innerWidth<700)setTimeout(function(){a.classList.add('malo')},4500);
  new MutationObserver(jezik).observe(H,{attributes:true,attributeFilter:['lang']});
  addEventListener('scroll',skrol,{passive:true});addEventListener('resize',dno);
}
if(document.body&&document.readyState!=='loading')start();else document.addEventListener('DOMContentLoaded',start);
})();
