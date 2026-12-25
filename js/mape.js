/* Scena na mapi (Pre / Posle) i poređenje fotografija. Bez skripte se vidi stanje „Posle“. */
(function(){
var mirno=matchMedia('(prefers-reduced-motion: reduce)').matches,IO='IntersectionObserver' in window;
[].forEach.call(document.querySelectorAll('.sc'),function(s){
  var d=s.querySelectorAll('[data-st]'),bira=false,cek;if(!d.length)return;
  function st(p){s.classList.toggle('je-posle',p);[].forEach.call(d,function(b){b.setAttribute('aria-pressed',String((b.getAttribute('data-st')==='posle')===p))})}
  [].forEach.call(d,function(b){b.addEventListener('click',function(){bira=true;clearTimeout(cek);st(b.getAttribute('data-st')==='posle')})});
  if(mirno||!IO)return;
  st(false);
  var io=new IntersectionObserver(function(e){clearTimeout(cek);if(e[e.length-1].intersectionRatio<.55)return;
    cek=setTimeout(function(){if(!bira)st(true);io.disconnect()},1700)},{threshold:.6});
  io.observe(s.querySelector('.tl'));
});
[].forEach.call(document.querySelectorAll('.ub'),function(u){
  var r=u.querySelector('input'),dir=false;
  function p(v){u.style.setProperty('--p',v+'%')}
  r.addEventListener('input',function(){dir=true;p(r.value)});p(r.value);
  if(mirno||!IO)return;
  var io=new IntersectionObserver(function(e){if(e[e.length-1].intersectionRatio<.5)return;io.disconnect();
    var t0=0;requestAnimationFrame(function k(t){if(dir)return;t0=t0||t;var x=Math.min(1,(t-t0)/1500),y=1-Math.pow(1-x,3);r.value=88-38*y;p(88-38*y);if(x<1)requestAnimationFrame(k)})},{threshold:.55});
  io.observe(u);
});
})();
