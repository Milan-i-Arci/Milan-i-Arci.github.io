(function(){
  var EN=!window.JZ&&document.documentElement.lang==='en';
  var b=document.querySelector('.burger'),m=document.getElementById('menu');
  function close(){m.classList.remove('open');b.setAttribute('aria-expanded','false')}
  if(b&&m){
    b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){close();b.focus()}});
    m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close)});
  }
  // scrollspy
  if('IntersectionObserver' in window){
    var links={};document.querySelectorAll('.menu a[href^="#"]').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
    var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){Object.keys(links).forEach(function(k){links[k].classList.toggle('active',k===e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
    Object.keys(links).forEach(function(id){var s=document.getElementById(id);if(s)spy.observe(s)});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  }else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in')})}

  // radno vreme pon–pet 08–16 (Europe/Belgrade)
  var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Belgrade',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),o={};
  p.forEach(function(x){o[x.type]=x.value});
  var d={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[o.weekday],mins=(+o.hour%24)*60+(+o.minute);
  var work=d>=1&&d<=5,open=work&&mins>=480&&mins<960,txt;
  if(open)txt=EN?'Open now, until 16:00':'Sada otvoreno, do 16:00';
  else if(work&&mins<480)txt=EN?'Closed, opens today at 08:00':'Zatvoreno, otvara se danas u 08:00';
  else if(d===5||d===6||d===0)txt=EN?'Closed, opens Monday at 08:00':'Zatvoreno, otvara se u ponedeljak u 08:00';
  else txt=EN?'Closed, opens tomorrow at 08:00':'Zatvoreno, otvara se sutra u 08:00';
  document.querySelectorAll('[data-status]').forEach(function(el){el.textContent=txt;el.classList.toggle('open',open)});
  document.querySelectorAll('.hours [data-day]').forEach(function(el){if(el.getAttribute('data-day').split(',').indexOf(String(d))>-1)el.classList.add('today')});
  var y=document.getElementById('y');if(y)y.textContent=new Date().getFullYear();
})();
