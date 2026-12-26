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
  var RAS=[[1,"Ponedeljak",420,"Funkcionalni","Mina","#3f8272"],[1,"Ponedeljak",1080,"Snaga","Vuk","#d8a650"],[1,"Ponedeljak",1170,"Boks","Relja","#141d18"],[2,"Utorak",480,"Mobilnost","Mina","#93a06a"],[2,"Utorak",1080,"Kondicija","Relja","#a8683a"],[2,"Utorak",1170,"Snaga","Vuk","#d8a650"],[3,"Sreda",420,"Funkcionalni","Mina","#3f8272"],[3,"Sreda",1080,"Snaga","Vuk","#d8a650"],[3,"Sreda",1170,"Boks","Relja","#141d18"],[4,"Četvrtak",480,"Mobilnost","Mina","#93a06a"],[4,"Četvrtak",1080,"Kondicija","Relja","#a8683a"],[4,"Četvrtak",1170,"Snaga","Vuk","#d8a650"],[5,"Petak",420,"Funkcionalni","Mina","#3f8272"],[5,"Petak",1080,"Boks","Relja","#141d18"],[5,"Petak",1170,"Mobilnost","Mina","#93a06a"],[6,"Subota",600,"Funkcionalni","Mina","#3f8272"],[6,"Subota",690,"Boks","Relja","#141d18"]];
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

  /* delovi sale: slika prati red preko kog pređe miš ili tastatura */
  var zn=$('.zn');
  zn.forEach(function(z,i){if(!i)z.classList.add('on');
    ['mouseenter','focus'].forEach(function(d){z.addEventListener(d,function(){
      if(z.classList.contains('on'))return;z.parentNode.classList.add('ziv');
      zn.forEach(function(x){x.classList.toggle('pre',x.classList.contains('on'));x.classList.remove('on')});z.classList.add('on')})})});

  /* ploče se okače na šinu kad članarine dođu na ekran; jednom i do kraja */
  var plan=document.querySelector('.plan');
  if(plan&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&plan.getBoundingClientRect().top>innerHeight){
    plan.classList.add('ceka');
    var io=new IntersectionObserver(function(l){if(l[0].isIntersecting){plan.classList.remove('ceka');plan.classList.add('kaci');io.disconnect()}},{rootMargin:'0px 0px -30% 0px'});
    io.observe(plan)}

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

/* --- Naslovi: ako se reč prelomi na pola (duge reči u prevodima), slova se smanje dok ne stane cela */
(function () {
  var RE; try { RE = new RegExp('[\\p{L}]+', 'gu'); } catch (e) { return; }
  function lomi(h) {
    var w = document.createTreeWalker(h, 4), n, m, r = document.createRange();
    while ((n = w.nextNode())) { RE.lastIndex = 0; while ((m = RE.exec(n.data))) {
      if (m[0].length < 6) continue;
      r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      var q = [].filter.call(r.getClientRects(), function (x) { return x.width > 0; });
      if (q.length > 1 && Math.abs(q[0].top - q[q.length - 1].top) > 2) return true;
    } }
    return false;
  }
  function uklopi() {
    [].forEach.call(document.querySelectorAll('h1,h2,h3'), function (h) {
      if (h.dataset.manji) { h.style.fontSize = h.style.maxWidth = ''; delete h.dataset.manji; }
      if (!h.offsetWidth || !lomi(h)) return;
      var g = getComputedStyle(h), f = parseFloat(g.fontSize), k = .96; h.dataset.manji = '1';
      if (g.maxWidth.slice(-2) === 'px') h.style.maxWidth = g.maxWidth;
      do { h.style.fontSize = f * k + 'px'; k -= .04; } while (k > .4 && lomi(h));
    });
  }
  var c = 0, s = innerWidth; function kasnije() { cancelAnimationFrame(c); c = requestAnimationFrame(uklopi); }
  new MutationObserver(kasnije).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  addEventListener('resize', function () { if (innerWidth !== s) { s = innerWidth; kasnije(); } });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(kasnije);
  addEventListener('load', kasnije); kasnije();
})();
