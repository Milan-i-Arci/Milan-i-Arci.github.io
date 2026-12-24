/* Legacy: zajednička skripta za sve strane */
(function(){
  var $=function(s,r){return [].slice.call((r||document).querySelectorAll(s))},el=function(i){return document.getElementById(i)};
  /* meni na telefonu */
  var nav=el('nav'),brg=document.querySelector('.brg');
  function meni(da){nav.classList.toggle('on',da);brg.setAttribute('aria-expanded',da)}
  brg.onclick=function(){meni(!nav.classList.contains('on'))};
  document.addEventListener('click',function(e){if(!e.target.closest('.hdr'))meni(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('on')){meni(false);brg.focus()}});

  /* radno vreme i sledeći grupni treninzi, po beogradskom vremenu */
  var RV={0:[540,840],1:[360,1380],2:[360,1380],3:[360,1380],4:[360,1380],5:[360,1380],6:[480,1200]};
  var RAS=[[1,"Ponedeljak",420,"Funkcionalni","Mina","#1d4e9e"],[1,"Ponedeljak",1080,"Snaga","Vuk","#c8202b"],[1,"Ponedeljak",1170,"Boks","Relja","#17181b"],[2,"Utorak",480,"Mobilnost","Mina","#1c7f45"],[2,"Utorak",1080,"Kondicija","Relja","#f0b400"],[2,"Utorak",1170,"Snaga","Vuk","#c8202b"],[3,"Sreda",420,"Funkcionalni","Mina","#1d4e9e"],[3,"Sreda",1080,"Snaga","Vuk","#c8202b"],[3,"Sreda",1170,"Boks","Relja","#17181b"],[4,"Četvrtak",480,"Mobilnost","Mina","#1c7f45"],[4,"Četvrtak",1080,"Kondicija","Relja","#f0b400"],[4,"Četvrtak",1170,"Snaga","Vuk","#c8202b"],[5,"Petak",420,"Funkcionalni","Mina","#1d4e9e"],[5,"Petak",1080,"Boks","Relja","#17181b"],[5,"Petak",1170,"Mobilnost","Mina","#1c7f45"],[6,"Subota",600,"Funkcionalni","Mina","#1d4e9e"],[6,"Subota",690,"Boks","Relja","#17181b"]];
  function sad(){return new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Belgrade'}))}
  function hm(m){return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
  function upis(e,t){if(e.dataset.s!==t){e.dataset.s=t;e.textContent=t}}
  var prvi;
  function osvezi(){
    var n=sad(),d=n.getDay(),m=n.getHours()*60+n.getMinutes(),o=RV[d],radi=m>=o[0]&&m<o[1];
    var t=radi?'Otvoreno sada · do '+hm(o[1]):'Zatvoreno · otvara se u '+hm(m<o[0]?o[0]:RV[(d+1)%7][0]);
    $('[data-radi]').forEach(function(e){upis(e,t);e.classList.toggle('ne',!radi)});
    var l=RAS.map(function(r){var x=(r[0]-d)*1440+r[2]-m;return {r:r,x:x<=0?x+10080:x}}).sort(function(a,b){return a.x-b.x});
    var red=el('red'),k=l[0].r.join();
    if(!red||prvi===k+d)return;prvi=k+d;red.innerHTML='';
    l.slice(0,4).forEach(function(q){var r=q.r,za=(r[0]-d+7)%7,a=document.createElement('div');
      [['i',''],['span',za===0&&q.x<1440?'Danas':za===1?'Sutra':r[1]],['time',hm(r[2])],['b',r[3]],['em',r[4]]].forEach(function(p){var e=document.createElement(p[0]);e.textContent=p[1];if(p[0]==='em'||p[0]==='time')e.setAttribute('data-ne-prevodi','');if(p[0]==='i')e.style.setProperty('--b',r[5]);a.appendChild(e)});
      red.appendChild(a)});
  }
  osvezi();setInterval(osvezi,20000);

  /* raspored: na telefonu jedan dan, na laptopu cela nedelja */
  var dn=sad().getDay();
  function dan(k){$('.dani button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.d===k)});$('.ras__d').forEach(function(e){e.classList.toggle('on',e.dataset.d===k)})}
  $('.dani button').forEach(function(b){b.onclick=function(){dan(b.dataset.d)}});dan(String(dn||1));
  $('.ras__d[data-d="'+dn+'"]').forEach(function(e){e.classList.add('dns')});
  $('[data-r="'+(dn>0&&dn<6?1:dn)+'"]').forEach(function(e){e.classList.add('on')});

  /* članarine: mesečno ili godišnje */
  function din(n){return n.toLocaleString('sr-RS')+' din'}
  $('.tog button').forEach(function(b){b.onclick=function(){var y=b.dataset.p==='y';$('.tog button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    $('.cena').forEach(function(p){var m=+p.dataset.m,s=document.createElement('small');p.innerHTML='';p.appendChild(document.createTextNode(din(y?Math.round(m*.8/10)*10:m)));s.textContent=y?' / mes. uz godišnje plaćanje':' / mes.';p.appendChild(s)})}});

  /* upit: sajt sastavi poruku, a posetilac je šalje sa svog Vibera ili mejla */
  var f=el('form');if(!f)return;
  var pl=new URLSearchParams(location.search).get('plan');pl={start:'pre',pun:'dan'}[pl]||pl;
  var op=pl&&f.querySelector('option[data-k="'+pl.replace(/[^a-z]/g,'')+'"]');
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
})();
