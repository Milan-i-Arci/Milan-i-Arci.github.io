/* Legacy: zajednička skripta za svih pet strana */
(function(){
  /* zaglavlje i meni na telefonu */
  var hdr=document.querySelector('.hdr'),nav=document.getElementById('nav'),brg=document.querySelector('.brg');
  function sol(){hdr.classList.toggle('solid',scrollY>40)}
  addEventListener('scroll',sol,{passive:true});sol();
  function meni(da){nav.classList.toggle('on',da);brg.setAttribute('aria-expanded',da)}
  brg.onclick=function(){meni(!nav.classList.contains('on'))};
  document.addEventListener('click',function(e){if(!e.target.closest('.hdr'))meni(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('on')){meni(false);brg.focus()}});

  /* radno vreme i sledeći grupni trening, po beogradskom vremenu */
  var RV={0:[540,840],1:[360,1380],2:[360,1380],3:[360,1380],4:[360,1380],5:[360,1380],6:[480,1200]};
  function sad(){return new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Belgrade'}))}
  var pad=function(n){return String(n).padStart(2,'0')},hm=function(m){return pad(Math.floor(m/60))+':'+pad(m%60)};
  var RAS=[[1,"Ponedeljak",420,"Funkcionalni","Mina"],[1,"Ponedeljak",1080,"Snaga","Vuk"],[1,"Ponedeljak",1170,"Boks","Relja"],[2,"Utorak",480,"Mobilnost","Mina"],[2,"Utorak",1080,"Kondicija","Relja"],[2,"Utorak",1170,"Snaga","Vuk"],[3,"Sreda",420,"Funkcionalni","Mina"],[3,"Sreda",1080,"Snaga","Vuk"],[3,"Sreda",1170,"Boks","Relja"],[4,"Četvrtak",480,"Mobilnost","Mina"],[4,"Četvrtak",1080,"Kondicija","Relja"],[4,"Četvrtak",1170,"Snaga","Vuk"],[5,"Petak",420,"Funkcionalni","Mina"],[5,"Petak",1080,"Boks","Relja"],[5,"Petak",1170,"Mobilnost","Mina"],[6,"Subota",600,"Funkcionalni","Mina"],[6,"Subota",690,"Boks","Relja"]];
  var TR=RAS.map(function(r){return {d:r[0],dan:r[1],m:r[2],n:r[3],k:r[4]}}),bio;
  [].forEach.call(document.querySelectorAll('.ras li'),function(li,i){TR[i].el=li});
  function upis(e,t){if(e&&e.dataset.s!==t){e.dataset.s=t;e.textContent=t}}
  function tick(){var n=sad(),d=n.getDay(),m=n.getHours()*60+n.getMinutes(),o=RV[d],radi=m>=o[0]&&m<o[1];
    var t=radi?'Otvoreno sada · do '+hm(o[1]):'Zatvoreno · otvara se u '+hm(m<o[0]?o[0]:RV[(d+1)%7][0]);
    [].forEach.call(document.querySelectorAll('[data-radi]'),function(e){upis(e,t);e.classList.toggle('ne',!radi)});
    var s0=(d*1440+m)*60+n.getSeconds();TR.forEach(function(r){r.x=(r.d*1440+r.m)*60-s0;if(r.x<=0)r.x+=604800});
    var red=TR.slice().sort(function(a,b){return a.x-b.x}),x=red[0].x,b=document.getElementById('nar');
    TR.forEach(function(r){if(r.el)r.el.classList.toggle('sl',r===red[0])});
    if(b&&bio!==red[0]){bio=red[0];b.innerHTML='';red.slice(0,3).forEach(function(r){var a=document.createElement('article'),q=document.createElement('time'),h=document.createElement('h3'),p=document.createElement('p');q.textContent=r.dan+' · '+hm(r.m);h.textContent=r.n;p.textContent=r.k;p.setAttribute('data-ne-prevodi','');a.appendChild(q);a.appendChild(h);a.appendChild(p);b.appendChild(a)})}
    if(!document.getElementById('cd'))return;
    upis(document.getElementById('sled'),red[0].n+' · počinje za');
    document.getElementById('cd').textContent=Math.floor(x/86400);document.getElementById('ch').textContent=pad(Math.floor(x%86400/3600));document.getElementById('cm').textContent=pad(Math.floor(x%3600/60));document.getElementById('cs').textContent=pad(x%60)}
  tick();setInterval(tick,1000);
  /* raspored: na telefonu jedan dan, na laptopu cela nedelja */
  function dan(k){[].forEach.call(document.querySelectorAll('.dani button'),function(b){b.setAttribute('aria-pressed',b.dataset.d===k)});[].forEach.call(document.querySelectorAll('.ras__d'),function(e){e.classList.toggle('on',e.dataset.d===k)})}
  [].forEach.call(document.querySelectorAll('.dani button'),function(b){b.onclick=function(){dan(b.dataset.d)}});
  var dn=sad().getDay();dan(String(dn||1));
  var red=document.querySelector('[data-r="'+(dn>0&&dn<6?1:dn)+'"]');if(red)red.classList.add('on');

  /* reveal */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
  [].forEach.call(document.querySelectorAll('.rv,.path li'),function(el){io.observe(el)});

  /* članarine: mesečno ili godišnje */
  var fmt=function(n){return n.toLocaleString('sr-RS')+' din'};
  [].forEach.call(document.querySelectorAll('.toggle button'),function(b){b.onclick=function(){var y=b.dataset.p==='y';[].forEach.call(document.querySelectorAll('.toggle button'),function(x){x.setAttribute('aria-pressed',x===b)});
    [].forEach.call(document.querySelectorAll('.price'),function(p){var m=+p.dataset.m;p.innerHTML='';p.appendChild(document.createTextNode(fmt(y?Math.round(m*.8/10)*10:m)));var s=document.createElement('small');s.textContent=y?' / mes. uz godišnje plaćanje':' / mes.';p.appendChild(s)})}});

  /* upit: sajt sastavi poruku, a posetilac je šalje sa svog Vibera ili mejla */
  var f=document.getElementById('form');
  if(f){
    var el=function(i){return document.getElementById(i)},pl=new URLSearchParams(location.search).get('plan'),op=pl&&f.querySelector('option[data-k="'+pl.replace(/[^a-z]/g,'')+'"]');
    if(op)op.selected=true;
    f.addEventListener('submit',function(e){e.preventDefault();
      var n=el('fName').value.trim(),t=el('fTg').value.trim(),z=el('fNote').value.trim(),er=el('fErr'),ok=el('fOk');
      var m=!n?'Kako se zoveš?':t.replace(/\D/g,'').length<6?'Upiši broj telefona da bi trener mogao da ti se javi.':'';
      er.hidden=!m;er.textContent=m;ok.hidden=true;if(m){(n?el('fTg'):el('fName')).focus();return}
      var p='Zdravo! Želim na probni trening.\nIme: '+n+'\nTelefon: '+t+'\nCilj: '+el('fGoal').value+'\nČlanarina: '+el('fPlan').value+(z?'\nNapomena: '+z:'');
      ok.querySelector('pre').textContent=p;ok.hidden=false;ok.focus();el('fKop').textContent='Kopiraj poruku';
      var mejl=e.submitter&&e.submitter.value==='mejl';
      location.href=mejl?'mailto:upit@legacy.example?subject='+encodeURIComponent('Probni trening')+'&body='+encodeURIComponent(p):'viber://chat?number=%2B381600000220&draft='+encodeURIComponent(p)});
    el('fKop').onclick=function(){var b=this,x=f.querySelector('pre').textContent;if(navigator.clipboard)navigator.clipboard.writeText(x).then(function(){b.textContent='Kopirano'})};
  }

  if(!document.getElementById('field'))return;
  /* ---- samo početna ---- */
  /* fields */
  var field=new ZCharge(document.getElementById('field'),{mode:'field'});
  var orb=new ZCharge(document.getElementById('orb'),{mode:'orb',charge:.4});
  var hero=document.querySelector('.hero');
  function sc(){var h=hero.offsetHeight;field.set({scroll:Math.min(1,scrollY/h)});mani()}
  addEventListener('scroll',sc,{passive:true});

  /* manifesto words */
  var m=document.getElementById('mani'),words=[];
  /* rečenica se deli na reči posle prevoda, za svaki jezik iznova */
  var delovi=[].map.call(m.childNodes,function(n){return [n.textContent,n.nodeType===1]});
  function reci(){m.textContent='';words=[];delovi.forEach(function(d){var t=window.prevedi?prevedi(d[0]):d[0],b=m;if(d[1]){b=document.createElement('em');b.className='v';b.style.fontStyle='normal';m.appendChild(b)}
    t.split(/(\s+)/).forEach(function(x){if(!x)return;if(/^\s+$/.test(x)){b.appendChild(document.createTextNode(x));return}var s=document.createElement('span');s.className='w'+(d[1]?' v':'');s.textContent=x;words.push(s);b.appendChild(s)})})}
  reci();document.addEventListener('jezik',function(){reci();mani()});
  function mani(){var r=m.getBoundingClientRect(),p=(innerHeight*.85-r.top)/(r.height+innerHeight*.35);p=Math.max(0,Math.min(1,p));var k=Math.round(p*words.length);words.forEach(function(w,i){w.classList.toggle('on',i<k)})}
  sc();
  /* fit the big word to the row width */
  var mg=document.querySelector('.mega');function fit(){mg.style.fontSize='';var cs=parseFloat(getComputedStyle(mg).fontSize),w=mg.clientWidth,rg=document.createRange();rg.selectNodeContents(mg);var tw=rg.getBoundingClientRect().width;if(tw)mg.style.fontSize=Math.min(cs*w/tw*.97,cs*1.6)+'px'}
  fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);

  /* charge */
  var H2=[['Zagrevanje pre treninga',15],['Trening snage',25],['20 minuta kardija',20],['Istezanje na kraju',10],['Dva litra vode',15],['Najmanje 7 sati sna',15]];
  var on=[0,1],box=document.getElementById('habits');
  function render(){box.innerHTML='';var sum=0;H2.forEach(function(h,i){var a=on.indexOf(i)>-1;if(a)sum+=h[1];var b=document.createElement('button');b.type='button';b.className='habit';b.setAttribute('aria-pressed',a);
      b.innerHTML='<span class="box">'+(a?'✓':'')+'</span><span></span><small>+'+h[1]+'%</small>';b.children[1].textContent=h[0];b.onclick=function(){var k=on.indexOf(i);k>-1?on.splice(k,1):on.push(i);render();var f=box.children[i];f&&f.focus()};box.appendChild(b)});
    sum=Math.min(100,sum);document.getElementById('pct').textContent=sum+'%';orb.set({charge:sum/100});
    document.getElementById('msg').textContent=sum>=100?'Pun dan. Sutra može lakši trening ili odmor.':sum>=60?'Dobar dan. Još par oznaka i biće 100%.':sum>0?'Početak je tu. Sledeći korak je na spisku.':'Označi prvi zadatak i energija kreće naviše.'}
  render();
})();
