(function(){
  var D=document,H=D.documentElement,L=(H.lang||'sr').slice(0,2);
  /* ---------- radno vreme ---------- */
  var T={
    sr:{open:'Kancelarija je sada otvorena, do ',closedAt:'Kancelarija je sada zatvorena, otvara se u ',closedDay:'Kancelarija je sada zatvorena, otvara se ',tom:'sutra',at:' u ',days:['u nedelju','u ponedeljak','u utorak','u sredu','u četvrtak','u petak','u subotu']},
    hu:{open:'Az iroda most nyitva van, ',openEnd:' óráig',closedAt:'Az iroda most zárva van, nyitás ',closedDay:'Az iroda most zárva van, nyitás ',tom:'holnap',at:' ',days:['vasárnap','hétfőn','kedden','szerdán','csütörtökön','pénteken','szombaton']},
    en:{open:'The office is open now, until ',closedAt:'The office is closed now, opens at ',closedDay:'The office is closed now, opens ',tom:'tomorrow',at:' at ',days:['on Sunday','on Monday','on Tuesday','on Wednesday','on Thursday','on Friday','on Saturday']}
  };
  var t=T[L]||T.sr;
  try{
    var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Belgrade',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),o={};
    p.forEach(function(x){o[x.type]=x.value});
    var d={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[o.weekday],m=(+o.hour%24)*60+(+o.minute);
    var f=function(x){return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0')};
    D.querySelectorAll('[data-hours]').forEach(function(box){
      var Hs=JSON.parse(box.getAttribute('data-hours')),r=Hs[d]||[],txt='',open=false;
      r.forEach(function(s){if(m>=s[0]&&m<s[1]){open=true;txt=t.open+f(s[1])+(t.openEnd||'')}});
      if(!open){var nx=r.filter(function(s){return s[0]>m})[0];
        if(nx)txt=t.closedAt+f(nx[0]);
        else for(var i=1;i<8;i++){var dd=(d+i)%7;if(Hs[dd]){txt=t.closedDay+(i===1?t.tom:t.days[dd])+t.at+f(Hs[dd][0][0]);break}}}
      box.querySelectorAll('[data-status]').forEach(function(s){s.textContent=txt;s.classList.toggle('open',open);s.setAttribute('data-done','1')});
      box.querySelectorAll('tr[data-day]').forEach(function(tr){if(tr.getAttribute('data-day').split(',').indexOf(String(d))>-1)tr.classList.add('today')});
    });
  }catch(e){}
  D.querySelectorAll('[data-year]').forEach(function(y){y.textContent=new Date().getFullYear()});

  /* ---------- meni ---------- */
  var b=D.querySelector('[data-menu]'),n=D.getElementById('nav');
  function closeMenu(){if(b&&n){b.setAttribute('aria-expanded','false');n.classList.remove('open')}}
  if(b&&n){
    b.addEventListener('click',function(){var e=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!e));n.classList.toggle('open',!e)});
    n.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',closeMenu)});
  }

  /* ---------- izbor jezika ---------- */
  D.querySelectorAll('.lsw').forEach(function(w){
    var btn=w.querySelector('.lsw-btn'),menu=w.querySelector('.lsw-menu');
    btn.addEventListener('click',function(e){e.stopPropagation();var ex=btn.getAttribute('aria-expanded')==='true';btn.setAttribute('aria-expanded',String(!ex));menu.hidden=ex});
    D.addEventListener('click',function(e){if(!w.contains(e.target)){btn.setAttribute('aria-expanded','false');menu.hidden=true}});
  });
  D.addEventListener('keydown',function(e){if(e.key==='Escape'){closeMenu();D.querySelectorAll('.lsw-btn').forEach(function(x){x.setAttribute('aria-expanded','false');x.nextElementSibling.hidden=true})}});

  /* ---------- latinica / ćirilica ---------- */
  var DI={'Lj':'Љ','LJ':'Љ','lj':'љ','Nj':'Њ','NJ':'Њ','nj':'њ','Dž':'Џ','DŽ':'Џ','dž':'џ'};
  var MO={a:'а',b:'б',v:'в',g:'г',d:'д','đ':'ђ',e:'е','ž':'ж',z:'з',i:'и',j:'ј',k:'к',l:'л',m:'м',n:'н',o:'о',p:'п',r:'р',s:'с',t:'т','ć':'ћ',u:'у',f:'ф',h:'х',c:'ц','č':'ч','š':'ш'};
  var KEEP=/(Google|SMS|e-mail|vCard|PDF|eUprava|e-Katastar|www\.[^\s]+|[a-z0-9.-]+\.(?:rs|gov\.rs|org|com))/g;
  function tr(s){
    return s.split(KEEP).map(function(part,i){
      if(i%2)return part;
      return part.replace(/Lj|LJ|lj|Nj|NJ|nj|Dž|DŽ|dž|[a-zčćžšđ]/gi,function(c){
        if(DI[c])return DI[c];var lo=c.toLowerCase(),cy=MO[lo];if(!cy)return c;return c===lo?cy:cy.toUpperCase();
      });
    }).join('');
  }
  var orig=new Map();
  function skip(el){
    for(var x=el;x&&x!==D.body;x=x.parentElement){
      if(x.hasAttribute&&(x.hasAttribute('data-no-tr')))return true;
      var lg=x.getAttribute&&x.getAttribute('lang');
      if(lg&&lg.indexOf('sr')!==0)return true;
      if(/^(SCRIPT|STYLE|SVG|CODE)$/i.test(x.tagName))return true;
    }
    return false;
  }
  function setScript(cyr){
    var w=D.createTreeWalker(D.body,NodeFilter.SHOW_TEXT,null);
    var list=[];while(w.nextNode())list.push(w.currentNode);
    list.forEach(function(tn){
      if(!tn.nodeValue.trim())return;
      if(cyr){if(skip(tn.parentElement))return;if(!orig.has(tn))orig.set(tn,tn.nodeValue);tn.nodeValue=tr(orig.get(tn))}
      else if(orig.has(tn)){tn.nodeValue=orig.get(tn)}
    });
    H.lang=cyr?'sr-Cyrl':'sr-Latn';
    D.querySelectorAll('[data-script]').forEach(function(a){a.setAttribute('aria-current',String((a.getAttribute('data-script')==='cyr')===cyr))});
    D.querySelectorAll('.lsw-cur').forEach(function(c){c.textContent=cyr?'ЋИР':'LAT'});
    try{localStorage.setItem('pismo',cyr?'cyr':'lat')}catch(e){}
  }
  if(L==='sr'){
    D.querySelectorAll('[data-script]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();setScript(a.getAttribute('data-script')==='cyr');var bt=a.closest('.lsw').querySelector('.lsw-btn');bt.setAttribute('aria-expanded','false');a.closest('.lsw-menu').hidden=true})});
    var saved=null;try{saved=localStorage.getItem('pismo')}catch(e){}
    if(saved==='cyr'||location.hash==='#cyr')setScript(true);
  }

  /* ---------- harmonike: jedna otvorena u grupi ---------- */
  D.querySelectorAll('[data-acc-group]').forEach(function(g){
    var it=g.querySelectorAll(':scope > details');
    it.forEach(function(dt){dt.addEventListener('toggle',function(){if(dt.open)it.forEach(function(x){if(x!==dt)x.open=false})})});
  });

  /* ---------- kartice (tabs) ---------- */
  D.querySelectorAll('[role="tablist"]').forEach(function(tl){
    var tabs=[].slice.call(tl.querySelectorAll('[role="tab"]'));
    function sel(i,focus){tabs.forEach(function(tb,j){var on=i===j;tb.setAttribute('aria-selected',String(on));tb.tabIndex=on?0:-1;var pn=D.getElementById(tb.getAttribute('aria-controls'));if(pn)pn.hidden=!on});if(focus)tabs[i].focus()}
    tabs.forEach(function(tb,i){tb.addEventListener('click',function(){sel(i)});tb.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();sel((i+1)%tabs.length,true)}if(e.key==='ArrowLeft'){e.preventDefault();sel((i-1+tabs.length)%tabs.length,true)}})});
    sel(0);
  });

  /* ---------- pojmovnik: okretne kartice ---------- */
  D.querySelectorAll('.flip').forEach(function(c){c.addEventListener('click',function(){var on=c.getAttribute('aria-pressed')==='true';c.setAttribute('aria-pressed',String(!on))})});
})();

/* ---------- elementi koji biraju karticu: data-pick="id-kartice" ---------- */
(function(){
  var els=[].slice.call(document.querySelectorAll('[data-pick]'));
  function pick(el){
    var t=document.getElementById(el.getAttribute('data-pick')); if(t) t.click();
    [].forEach.call(el.parentNode.querySelectorAll('[data-pick]'),function(x){ if(x===el) x.setAttribute('aria-current','step'); else x.removeAttribute('aria-current'); });
  }
  els.forEach(function(el){
    if(!el.hasAttribute('tabindex')) el.tabIndex=0;
    el.setAttribute('role','button');
    el.addEventListener('click',function(e){ if(e.target.closest('a'))return; pick(el)});
    el.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(el)} });
  });
  var seen=[];
  els.forEach(function(el){ if(seen.indexOf(el.parentNode)<0){seen.push(el.parentNode); el.setAttribute('aria-current','step');} });
})();
