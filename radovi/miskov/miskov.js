(function(){
  // mobile menu
  var b=document.querySelector('.burger'),m=document.getElementById('menu');
  if(b&&m){
    b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){m.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus()}});
    m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){m.classList.remove('open');b.setAttribute('aria-expanded','false')})});
  }

  // radno vreme: 0=ned ... 6=sub, intervali u minutima
  var H={1:[[480,960]],2:[[480,720],[1020,1200]],3:[[480,960]],4:[[480,720],[1020,1200]],5:[[480,960]]};
  function now(){
    var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Belgrade',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
    var o={};p.forEach(function(x){o[x.type]=x.value});
    var d={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[o.weekday];
    return {d:d,m:(+o.hour%24)*60+(+o.minute)};
  }
  function fmt(x){return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0')}
  var n=now(),today=H[n.d]||[],open=false,next='';
  today.forEach(function(r){if(n.m>=r[0]&&n.m<r[1]){open=true;next='do '+fmt(r[1])}});
  if(!open){
    var later=today.filter(function(r){return r[0]>n.m})[0];
    if(later){next='otvaramo u '+fmt(later[0])}
    else{for(var i=1;i<8;i++){var dd=(n.d+i)%7;if(H[dd]){next='otvaramo '+['u nedelju','u ponedeljak','u utorak','u sredu','u četvrtak','u petak','u subotu'][dd]+' u '+fmt(H[dd][0][0]);break}}}
  }
  document.querySelectorAll('[data-status]').forEach(function(el){
    el.textContent=(open?'Kancelarija je sada otvorena, ':'Kancelarija je sada zatvorena, ')+next;
    el.classList.toggle('open',open);
  });
  document.querySelectorAll('.hours tr[data-day]').forEach(function(tr){
    if(tr.getAttribute('data-day').split(',').indexOf(String(n.d))>-1)tr.classList.add('today');
  });

  // reveal
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  }else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in')})}

  var y=document.getElementById('y');if(y)y.textContent=new Date().getFullYear();
})();
