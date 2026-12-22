(function(){
  var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Belgrade',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),o={};
  p.forEach(function(x){o[x.type]=x.value});
  var d={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[o.weekday],m=(+o.hour%24)*60+(+o.minute);
  var DAYS=['u nedelju','u ponedeljak','u utorak','u sredu','u četvrtak','u petak','u subotu'];
  function f(x){return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0')}
  document.querySelectorAll('[data-hours]').forEach(function(box){
    var H=JSON.parse(box.getAttribute('data-hours')),t=H[d]||[],txt='',open=false;
    t.forEach(function(r){if(m>=r[0]&&m<r[1]){open=true;txt='Kancelarija je sada otvorena, do '+f(r[1])}});
    if(!open){
      var nx=t.filter(function(r){return r[0]>m})[0];
      if(nx)txt='Kancelarija je sada zatvorena, otvara se u '+f(nx[0]);
      else for(var i=1;i<8;i++){var dd=(d+i)%7;if(H[dd]){txt='Kancelarija je sada zatvorena, otvara se '+(i===1?'sutra':DAYS[dd])+' u '+f(H[dd][0][0]);break}}
    }
    box.querySelectorAll('[data-status]').forEach(function(s){s.textContent=txt;s.classList.toggle('open',open)});
    box.querySelectorAll('tr[data-day]').forEach(function(tr){if(tr.getAttribute('data-day').split(',').indexOf(String(d))>-1)tr.classList.add('today')});
  });
  var y=document.getElementById('y');if(y)y.textContent=new Date().getFullYear();
})();
