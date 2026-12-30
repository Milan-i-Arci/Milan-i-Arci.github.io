/* Lipa: meni i izbor jela, uvodni krug sa jelima, dan u kuhinji, izbor stola */
(function(){
  var $=function(i){return document.getElementById(i)},each=function(l,f){[].forEach.call(l,f)};

  /* ---------- meni: [oznaka, naziv, opis, cena, slika, posno] ---------- */
  var MENU={
    'Supe i čorbe':[
      ['borsch','Boršč sa lepinjicama','Na goveđoj supi, pavlaka',390,'borsch'],
      ['gljive','Krem čorba od pečuraka','Šampinjoni i vrganji, pavlaka, tost',380,'gljive'],
      ['soljanka','Soljanka','Dimljeno meso, kiseli krastavci, masline, limun',430],
      ['uha','Uha, riblja čorba','Šaran i som, krompir, mirođija',440],
      ['sci','Šči od kiselog kupusa','Svinjska rebra, kupus, lovorov list',360],
      ['okroska','Okroška','Hladna čorba za leto: kvas, krastavac, rotkvica, jaje',340]],
    'Predjela':[
      ['rusa','Ruska salata Olivije','Krompir, grašak, šunka, jaje, domaći majonez',340,'rusa'],
      ['shuba','Haringa „pod bundom“','Sa domaćim majonezom',390,'haringa'],
      ['gruzdi','Kisele pečurke','Sa pavlakom i lukom',420,'pecurke'],
      ['krastavci','Kiseli krastavčići','Iz naše tegle, sa mirođijom i belim lukom',220,'krastavci',1],
      ['vinegret','Vinegret','Cvekla, krastavci, kupus',290,'',1],
      ['pihtije','Pihtije sa hrenom','Svinjske i pileće, seku se na kocke',360],
      ['slanina','Slanina na crnom hlebu','Usoljena slanina, beli luk, mladi luk',330],
      ['kavijar','Namaz od plavog patlidžana','Pečen patlidžan, paprika, paradajz, crni hleb',310,'',1]],
    'Testo i palačinke':[
      ['pelmeni','Ručno pravljeni pelmeni','Junetina i svinjetina, supa',490,'pelmeni'],
      ['varvisnja','Vareniki sa višnjama','Slatke knedle, pavlaka, džem od višanja',440,'vareniki'],
      ['ceburek','Čeburek','Prženo testo sa junetinom, ljuti paradajz sos',360,'ceburek'],
      ['blinimeso','Palačinke sa mesom','Mlevena junetina, pavlaka, mirođija',460,'palacinke'],
      ['pelputer','Pelmeni na puteru','Zapečeni u tiganju, sa crnim lukom',520],
      ['varkrompir','Vareniki sa krompirom','Prženi luk, suncokretovo ulje',420,'',1],
      ['blinilosos','Palačinke sa dimljenim lososom','Krem sir, mirođija, limun',690],
      ['blinigljive','Palačinke sa pečurkama','Pečurke i luk u pavlaci',430]],
    'Glavna jela':[
      ['kotlety','Domaće ćufte','Sa pire krompirom',520,'cufte'],
      ['zharkoe','Pečenje u loncu','Svinjetina, krompir, pečurke',590,'pecenje'],
      ['stroganov','Bef Stroganov','Trake junetine u sosu od pavlake, pire krompir',890,'stroganov'],
      ['kijev','Kotlet po kijevski','Pileći file punjen puterom i mirođijom',720,'kijev'],
      ['golubci','Golupci u paradajz sosu','Kupus, mlevena svinjetina i pirinač',540,'sarmice'],
      ['saslik','Šašlik sa žara','Svinjski vrat iz marinade, crveni luk, lepinja',760,'saslik'],
      ['pile','Pile iz peći','Batak i karabatak sa krompirom i belim lukom',640,'pile'],
      ['losos','Losos sa mladim krompirom','Limun, mirođija, puter',1190,'losos'],
      ['draniki','Draniki','Hrskave polpete od rendanog krompira, pavlaka',430,'draniki'],
      ['heljda','Heljda sa pečurkama','Prženi luk, peršun, suncokretovo ulje',390,'',1],
      ['jezik','Goveđi jezik u hrenu','Kuvan, u blagom sosu od hrena, sa krompirom',780],
      ['smudj','Smuđ u testu od piva','Tartar sos, limun, zelena salata',980]],
    'Prilozi':[
      ['lepinjice','Lepinjice sa belim lukom','Četiri komada, tople iz peći',160],
      ['hleb','Crni ražani hleb','Naš hleb, pečen jutros',120,'',1],
      ['pire','Pire krompir','Sa puterom i toplim mlekom',190],
      ['krompir','Krompir iz peći','Sa mirođijom i belim lukom',210,'',1],
      ['heljdap','Kuvana heljda','Sa prženim lukom',190,'',1],
      ['kupus','Kiseli kupus','Šargarepa, brusnica, suncokretovo ulje',180,'',1],
      ['pavlaka','Pavlaka','Mala činija',90],
      ['hren','Ren sa cveklom','Domaći, ljut',90,'',1]],
    'Peciva i deserti':[
      ['pie','Pita sa višnjama','Iz peći, porcija',290,'pita'],
      ['medovik','Medovik','Po porodičnom receptu',320,'medovik'],
      ['syrniki','Sirnjiki','Sa pavlakom i džemom',350,'sirnjiki'],
      ['napoleon','Napoleon','Lisnate kore i krem od vanile',340,'napoleon'],
      ['jabuke','Kolač sa jabukama','Topao, sa cimetom',290,'jabuke'],
      ['piroske','Piroška sa mesom','Meko testo, junetina i luk, komad',170,'piroske'],
      ['pirkupus','Piroška sa kupusom','Meko testo, dinstan kupus, komad',150],
      ['blinidzem','Palačinke sa džemom','Višnja, kajsija ili šljiva',310],
      ['kiselj','Kiselj od šumskog voća','Gust i topao, u šolji',220,'',1]],
    'Pića':[
      ['mors','Sok od brusnice','0,5 l, domaći',220,'brusnica',1],
      ['kompot','Kompot od višanja','0,3 l, ohlađen',190,'kompot',1],
      ['chai','Biljni čaj','Čajnik 0,8 l',290,'caj',1],
      ['lipov','Lipov čaj sa medom','Čajnik 0,8 l',310,'lipovcaj'],
      ['kvas','Kvas','0,5 l, sopstvena fermentacija',190,'',1],
      ['samovar','Crni čaj iz samovara','Šolja, sa limunom ili džemom',160,'',1],
      ['kafa','Domaća kafa','Uz kocku ratluka',150,'',1],
      ['limunada','Limunada sa nanom','0,4 l, ceđen limun',240,'',1],
      ['voda','Mineralna voda','0,25 l, sa mehurićima ili bez',140,'',1],
      ['pivo','Točeno pivo','Svetlo ili tamno, 0,5 l',290,'',1],
      ['vino','Kuvano vino','Crno vino, karanfilić, pomorandža, 0,2 l',310,'',1],
      ['visnjevaca','Liker od višanja','Domaći, 0,03 l',210,'',1]]
  };
  var ALL={},KLJUC=Object.keys(MENU);KLJUC.forEach(function(c){MENU[c].forEach(function(d){ALL[d[0]]=d})});
  var cur='Glavna jela',cart={};
  var rub=function(n){return n.toLocaleString('sr-RS')+' din'};
  var pl=function(n,a,b,c){var m=n%10,h=n%100;return m===1&&h!==11?a:m>=2&&m<=4&&(h<10||h>=20)?b:c};
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}

  KLJUC.forEach(function(k,i){var b=el('button','tab',k);b.type='button';b.id='tab'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls','cards');
    b.onclick=function(){if(cur!==k){cur=k;tabs();cards(true)}
      var t=$('tabs');if(t.scrollWidth>t.clientWidth)t.scrollTo({left:b.offsetLeft-t.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})};
    b.onkeydown=function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();var n=$('tab'+(i+d+KLJUC.length)%KLJUC.length);n.click();n.focus()}};
    $('tabs').appendChild(b)});
  function tabs(){KLJUC.forEach(function(k,i){var b=$('tab'+i);b.setAttribute('aria-selected',k===cur);b.tabIndex=k===cur?0:-1})}
  function naslov(d){var h=el('h3','',d[1]);if(d[5]){h.appendChild(document.createTextNode(' '));h.appendChild(el('span','posno','posno'))}return h}
  function dugme(d){var b=el('button','add','+');b.type='button';b.dataset.id=d[0];b.setAttribute('aria-label','Dodaj: '+d[1]);b.onclick=function(){add(d[0])};return b}
  function cards(novo){var box=$('cards');box.innerHTML='';
    var a=el('div','sa-slikom'+(novo?' ulaz':'')),u=el('ul','redovi');
    MENU[cur].forEach(function(d){
      if(d[4]){var c=el('article','jelo'),t=el('div','t'),n=el('div','dno-j'),im=el('img');im.src='img/j-'+d[4]+'.webp';im.alt='';im.width=680;im.height=510;im.loading='lazy';
        n.appendChild(el('span','price',rub(d[3])));n.appendChild(dugme(d));t.appendChild(naslov(d));t.appendChild(el('p','',d[2]));t.appendChild(n);c.appendChild(im);c.appendChild(t);a.appendChild(c)}
      else{var l=el('li','red'),x=el('div');x.appendChild(naslov(d));x.appendChild(el('p','',d[2]));l.appendChild(x);l.appendChild(el('span','price',rub(d[3])));l.appendChild(dugme(d));u.appendChild(l)}});
    if(a.children.length)box.appendChild(a);else{u.style.marginTop=0;if(novo)u.classList.add('ulaz')}
    if(u.children.length)box.appendChild(u);broj()}
  function broj(){each(document.querySelectorAll('.add'),function(b){var q=cart[b.dataset.id]||0;b.classList.toggle('on',q>0);b.textContent=q||'+'})}
  var tt;
  function add(id){cart[id]=(cart[id]||0)+1;render();var b=$('cartBtn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');
    $('toastT').textContent=ALL[id][1]+' u izboru';var t=$('toast');t.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('show')},2400)}
  function render(){var ul=$('cartList');ul.innerHTML='';var total=0,count=0;
    Object.keys(cart).forEach(function(id){var q=cart[id];if(!q){delete cart[id];return}var d=ALL[id];total+=d[3]*q;count+=q;
      var li=el('li'),k=el('span','q'),m=el('button','','−'),p=el('button','','+');m.type=p.type='button';m.setAttribute('aria-label','Manje');p.setAttribute('aria-label','Više');
      m.onclick=function(){cart[id]--;render()};p.onclick=function(){cart[id]++;render()};
      k.appendChild(m);k.appendChild(el('span','',q+' kom.'));k.appendChild(p);li.appendChild(el('span','',d[1]));li.appendChild(el('b','',rub(d[3]*q)));li.appendChild(k);ul.appendChild(li)});
    $('empty').hidden=count>0;$('total').textContent=rub(total);$('cartCount').textContent=count;
    var uz=$('uzL');uz.innerHTML='';Object.keys(cart).forEach(function(id){uz.appendChild(el('li','',ALL[id][1]+' × '+cart[id]))});$('uz').hidden=!count;$('bOk').hidden=true;broj()}
  $('cartBtn').onclick=function(e){e.preventDefault();$('korpa').scrollIntoView({block:'center',behavior:'smooth'})};
  document.querySelector('#toast a').onclick=$('cartBtn').onclick;

  /* ---------- zaglavlje na telefonu ---------- */
  var bg=$('burger'),nav=$('nav');
  function meni(o){nav.classList.toggle('otv',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Zatvori meni':'Otvori meni')}
  bg.onclick=function(){meni(!nav.classList.contains('otv'))};
  nav.addEventListener('click',function(e){if(e.target.closest('a'))meni(false)});
  addEventListener('keydown',function(e){if(e.key==='Escape')meni(false)});

  /* deo strane koji stoji dok se skroluje kroz N koraka */
  function koraci(sec,N,show){
    function span(){return sec.offsetHeight-innerHeight}
    function on(){var r=sec.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;show(Math.min(N-1,Math.floor(Math.min(1,Math.max(0,-r.top/Math.max(1,span())))*N)))}
    addEventListener('scroll',on,{passive:true});addEventListener('resize',on);on();
    return function(i){i=Math.max(0,Math.min(N-1,i));scrollTo({top:sec.getBoundingClientRect().top+scrollY+span()*(i+.5)/N,behavior:'smooth'})}}

  /* ---------- uvodni krug sa jelima ---------- */
  (function(){
    var sec=$('dishes'),pls=[].slice.call(document.querySelectorAll('#plates .pl')),inf=[].slice.call(document.querySelectorAll('#infos .info')),N=pls.length,ACC=['#F4A79C','#F2D7A0','#EBB9C7','#F0C583','#F3A9C9'],cur=0,arc=sec.querySelector('.arc');
    each(sec.querySelectorAll('[data-price]'),function(e){e.textContent=rub(ALL[e.dataset.price][3])});
    each(sec.querySelectorAll('[data-add]'),function(b){b.onclick=function(){add(b.dataset.add)}});
    arc.style.setProperty('--acc',ACC[0]);
    function show(i){if(i===cur)return;cur=i;pls.forEach(function(p,k){p.className='pl '+(k===i?'cur':k<i?'prev':'next')});
      inf.forEach(function(x,k){x.classList.toggle('cur',k===i);x.setAttribute('aria-hidden',k!==i)});
      arc.style.setProperty('--acc',ACC[i]);arc.style.setProperty('--rot',(i*-48)+'deg');
      each(sec.querySelectorAll('[data-go]'),function(b){b.setAttribute('aria-current',+b.dataset.go===i)})}
    var go=koraci(sec,N,show);
    each(sec.querySelectorAll('[data-go]'),function(b){b.onclick=function(){go(+b.dataset.go)}});
    $('oPrev').onclick=function(){go(cur-1)};$('oNext').onclick=function(){if(cur===N-1)$('menu').scrollIntoView();else go(cur+1)};
    sec.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
    var sx=null;sec.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});sec.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>60)go(cur+(dx<0?1:-1));sx=null},{passive:true});
  })();

  /* ---------- jedan dan u kuhinji ---------- */
  (function(){
    var F=$('dayFoto').children,K=$('koraci').children,S=$('sati').children,BOJA=['#17231C','#1B2B21','#203427','#253D2D','#2A4634','#2F4F3A'],c=-1;
    for(var i=0,s='';i<12;i++)s+='<path d="M60 10v'+(i%3?5:9)+'" stroke-width="'+(i%3?2:4)+'" transform="rotate('+i*30+' 60 60)"/>';$('crtice').innerHTML=s;
    function show(i){if(i===c)return;c=i;each(F,function(f,k){f.classList.toggle('na',k<=i)});each(K,function(f,k){f.classList.toggle('na',k===i)});
      each(S,function(b,k){b.setAttribute('aria-current',k===i)});$('dayStick').style.backgroundColor=BOJA[i];
      $('kSat').style.transform='rotate('+(6+i)*30+'deg)';$('kMin').style.transform='rotate('+i*360+'deg)'}
    show(0);var go=koraci($('day'),6,show);each(S,function(b,k){b.onclick=function(){go(k)}});
  })();

  /* ---------- radno vreme ---------- */
  var sad=new Date(),h=sad.getHours(),RV=[[12,22],[11,23],[11,23],[11,23],[11,23],[11,24],[11,24]],rv=RV[sad.getDay()],on=$('openNow'),radi=h>=rv[0]&&h<rv[1];
  on.classList.toggle('zatv',!radi);on.textContent=radi?'Sada je otvoreno, do '+(rv[1]===24?'00':rv[1])+':00':'Sada je zatvoreno, otvaramo u '+(h<rv[0]?rv:RV[(sad.getDay()+1)%7])[0]+':00';
  [1,2,3,4,5,6,0].forEach(function(d){var l=el('li',d===sad.getDay()?'danas':'');l.appendChild(el('span','',['nedelja','ponedeljak','utorak','sreda','četvrtak','petak','subota'][d]));l.appendChild(el('span','',RV[d][0]+':00 – '+(RV[d][1]===24?'00':RV[d][1])+':00'));$('radno').appendChild(l)});

  /* ---------- izbor stola ----------
     s: broj mesta; k: okrugao, p: pravougaoni (stolice gore i dole), v: veliki (stolice levo i desno).
     Raspored postoji dvaput: širok za računar i visok za telefon. */
  var STO={1:[2,'k'],2:[2,'k'],3:[4,'p'],4:[4,'p'],5:[4,'p'],6:[6,'p'],7:[6,'p'],8:[2,'k'],9:[8,'v'],10:[4,'p'],11:[2,'k']};
  var SIROK={w:900,h:610,ulaz:[400,120],pec:[722,36,142,96],sank:[742,176,122,104],
    m:{1:[108,140],2:[258,140],3:[418,140],4:[584,140],5:[118,318],6:[318,318],7:[540,318],8:[108,490],10:[266,490],11:[602,490],9:[790,440]}};
  var VISOK={w:560,h:850,ulaz:[250,110],pec:[404,36,122,96],sank:[430,176,96,170],
    m:{1:[98,140],2:[250,140],3:[108,300],4:[280,300],5:[108,456],6:[300,456],8:[98,612],7:[276,612],9:[464,560],10:[116,768],11:[450,768]}};
  var TIMES=['12:00','14:00','17:00','18:30','19:00','20:00','21:00'],DN=['ned','pon','uto','sre','čet','pet','sub'];
  var days=[],d0=new Date();d0.setHours(0,0,0,0);
  function prosao(i,t){return i===0&&+t.slice(0,2)*60+ +t.slice(3)<=sad.getHours()*60+sad.getMinutes()+30}
  for(var i=0;i<7;i++){var x=new Date(d0);x.setDate(d0.getDate()+i);days.push(x)}
  var st={day:prosao(0,'21:00')?1:0,time:'19:00',table:null,g:2},uski=matchMedia('(max-width:640px)');
  if(prosao(st.day,st.time))st.time=TIMES.filter(function(t){return !prosao(0,t)})[0];
  function chips(id,items,cb){var b=$(id),f=[].indexOf.call(b.children,document.activeElement);b.innerHTML='';items.forEach(function(it){var c=el('button','chip',it.t);c.type='button';c.disabled=!!it.off;c.setAttribute('aria-pressed',!!it.on);c.onclick=function(){cb(it.v)};b.appendChild(c)});if(f>=0&&b.children[f])b.children[f].focus({preventScroll:true})}
  function r(x,y,w,h,q,f,o){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+q+'" fill="'+f+'"'+(o||'')+'/>'}
  function ci(x,y,q,f,o){return '<circle cx="'+x+'" cy="'+y+'" r="'+q+'" fill="'+f+'"'+(o||'')+'/>'}
  function tx(x,y,s,f,t,o){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+s+'" font-weight="600" fill="'+f+'" font-family="Golos Text,sans-serif"'+(o||'')+'>'+t+'</text>'}
  /* stolica gledana odozgo, naslon okrenut od stola */
  function stolica(x,y,a){return '<g transform="translate('+x+' '+y+') rotate('+a+')">'+r(-13,-12,30,30,8,'#2B1A0E',' opacity=".28"')+r(-15,-15,30,28,8,'#B98350',' stroke="#7A4E28" stroke-width="1.5"')+r(-16,-18,32,8,4,'#7A4E28')+'</g>'}
  function tanjir(x,y){return ci(x,y,9.5,'#fff',' stroke="#C9CDBB" stroke-width="1.2"')+ci(x,y,5.5,'none',' stroke="#DADDCB" stroke-width="1"')}
  function biljka(x,y,q){for(var s=ci(x+4,y+5,q,'#2B1A0E',' opacity=".25"')+ci(x,y,q*.62,'#A5573A'),i=0;i<9;i++)s+='<path d="M0 0C'+q*.5+' '+-q*.42+' '+q*.95+' '+-q*.3+' '+q*1.1+' 0C'+q*.95+' '+q*.3+' '+q*.5+' '+q*.42+' 0 0Z" fill="'+(i%2?'#3F7A5C':'#2F5D46')+'" transform="translate('+x+' '+y+') rotate('+i*40+')"/>';return s}
  function drawPlan(){
    var L=uski.matches?VISOK:SIROK,W=L.w,H=L.h,z='#EFE7D2',s='<defs><pattern id="pod" width="300" height="300" patternUnits="userSpaceOnUse"><image href="img/parket.webp" width="300" height="300"/></pattern><pattern id="kar" width="16" height="16" patternUnits="userSpaceOnUse"><path fill="#C8402E" opacity=".34" d="M0 0h8v16H0z"/><path fill="#C8402E" opacity=".34" d="M0 0h16v8H0z"/></pattern></defs>';
    s+=r(0,0,W,H,20,'#5A4632')+r(14,14,W-28,H-28,8,'url(#pod)')+'<path d="M14 14h'+(W-28)+'v10H14zM14 14h10v'+(H-28)+'H14z" fill="#2B1A0E" opacity=".25"/>';
    for(var p=0,n=uski.matches?2:4,ww=uski.matches?130:120;p<n;p++){var px=46+p*(uski.matches?165:160);s+=r(px,3,ww,10,3,'#CFE6EC')+'<path d="M'+(px+ww/2)+' 3v10" stroke="#5A4632" stroke-width="3"/><path d="M'+px+' 24h'+ww+'l14 44H'+(px-14)+'z" fill="#FFF3C9" opacity=".13"/>'}
    s+=tx(uski.matches?194:266,44,16,'#3A2115','prozori');
    /* peć i šank */
    var e=L.pec,k=L.sank;
    s+=r(e[0]+5,e[1]+6,e[2],e[3],12,'#2B1A0E',' opacity=".3"')+r(e[0],e[1],e[2],e[3],12,z,' stroke="#B5A684" stroke-width="2"')+'<path d="M'+(e[0]+e[2]/2-28)+' '+(e[1]+e[3])+'v-26a28 24 0 0 1 56 0v26z" fill="#3A2115"/><path d="M'+(e[0]+e[2]/2-16)+' '+(e[1]+e[3])+'c-4-14 8-15 7-28 9 6 8 13 12 13 3-1 3-5 2-8 9 8 12 15 9 23z" fill="#F0A13A"/>'+tx(e[0]+e[2]/2,e[1]+26,17,'#4B3A24','peć');
    s+=r(k[0]+5,k[1]+6,k[2],k[3],12,'#2B1A0E',' opacity=".3"')+r(k[0],k[1],k[2],k[3],12,'#6B4527')+r(k[0]+8,k[1]+8,k[2]-16,k[3]-16,8,'#8D5F38')+tx(k[0]+k[2]/2,k[1]+k[3]/2+6,17,'#FFF6DF','šank');
    /* ulaz */
    s+=r(L.ulaz[0],H-14,L.ulaz[1],14,0,'#D8C6A2')+r(L.ulaz[0]+14,H-50,L.ulaz[1]-28,32,4,'#2F5D46')+tx(L.ulaz[0]+L.ulaz[1]/2,H-28,16,'#FFF6DF','ulaz');
    s+=(uski.matches?biljka(516,692,17):biljka(W-44,H-44,22)+biljka(46,H-44,18)+biljka(690,50,15));
    Object.keys(L.m).forEach(function(id){id=+id;var X=L.m[id][0],Y=L.m[id][1],m=STO[id][0],o=STO[id][1],mali=m<st.g,sel=st.table===id,g='',i,q;
      var fk=sel?'#2F5D46':'#FFFDF6',sen=' opacity=".3"',ob=' stroke="'+(sel?'#1E4030':'#D5D3BF')+'" stroke-width="1.5"',tw=0,th=0;
      if(o==='k'){g+=stolica(X-46,Y,-90)+stolica(X+46,Y,90)+ci(X+4,Y+6,35,'#2B1A0E',sen)+ci(X,Y,35,fk,' class="krpa"'+ob);
        if(!sel)g+=ci(X,Y,35,'url(#kar)');g+=tanjir(X-22,Y)+tanjir(X+22,Y)}
      else if(o==='p'){q=m/2;tw=q===2?106:148;th=62;for(i=0;i<q;i++){var dx=(i-(q-1)/2)*46;g+=stolica(X+dx,Y-42,0)+stolica(X+dx,Y+42,180)}
        g+=r(X-tw/2+4,Y-th/2+6,tw,th,8,'#2B1A0E',sen)+r(X-tw/2,Y-th/2,tw,th,8,fk,' class="krpa"'+ob);if(!sel)g+=r(X-tw/2,Y-th/2,tw,th,8,'url(#kar)');
        for(i=0;i<q;i++){dx=(i-(q-1)/2)*46;g+=tanjir(X+dx,Y-19)+tanjir(X+dx,Y+19)}}
      else{tw=74;th=192;for(i=0;i<4;i++){var dy=(i-1.5)*46;g+=stolica(X-48,Y+dy,-90)+stolica(X+48,Y+dy,90)}
        g+=r(X-tw/2+4,Y-th/2+6,tw,th,8,'#2B1A0E',sen)+r(X-tw/2,Y-th/2,tw,th,8,fk,' class="krpa"'+ob);if(!sel)g+=r(X-tw/2,Y-th/2,tw,th,8,'url(#kar)');
        for(i=0;i<4;i++){dy=(i-1.5)*46;g+=tanjir(X-24,Y+dy)+tanjir(X+24,Y+dy)}}
      g+=ci(X,Y,15,sel?'#F4D35E':'#1D2A22')+'<text x="'+X+'" y="'+(Y+6.5)+'" text-anchor="middle" font-size="19" font-weight="700" fill="'+(sel?'#1D2A22':'#fff')+'" font-family="Golos Text,sans-serif">'+id+'</text>';
      var fw=o==='k'?136:o==='p'?tw+8:138,fh=o==='k'?84:o==='p'?128:200;
      s+='<g class="tbl '+(mali?'mali':'slob')+(sel?' sel':'')+'" data-id="'+id+'" tabindex="'+(mali?-1:0)+'" role="button" aria-disabled="'+mali+'" aria-pressed="'+sel+'" aria-label="Sto '+id+', mesta: '+m+(mali?', premali':sel?', izabran':'')+'"'+(mali?' opacity=".5"':'')+'>'+g+r(X-fw/2,Y-fh/2,fw,fh,16,'transparent',' class="fok" stroke="#F4D35E" stroke-width="4" pointer-events="all"')+'</g>'});
    var svg=$('plan'),fo=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#plan .tbl');fo=fo&&fo.dataset.id;
    svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.innerHTML=s;
    each(svg.querySelectorAll('.slob'),function(g){function pick(){st.table=+g.dataset.id;renderBook()}g.addEventListener('click',pick);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick()}})});
    if(fo){var nf=svg.querySelector('.slob[data-id="'+fo+'"]');if(nf)nf.focus({preventScroll:true})}}
  function dan(i){return (i===0?'Danas':i===1?'Sutra':DN[days[i].getDay()])+', '+days[i].getDate()}
  function renderBook(){
    if(st.table&&STO[st.table][0]<st.g)st.table=null;
    $('gN').textContent=st.g;$('gM').disabled=st.g<2;$('gP').disabled=st.g>7;$('bOk').hidden=true;$('bErr').hidden=true;
    chips('days',days.map(function(d,i){return{t:dan(i),v:i,on:i===st.day,off:prosao(i,'21:00')}}),function(v){st.day=v;if(prosao(v,st.time))st.time=TIMES.filter(function(t){return !prosao(v,t)})[0];renderBook()});
    chips('times',TIMES.map(function(t){return{t:t,v:t,on:t===st.time,off:prosao(st.day,t)}}),function(v){st.time=v;renderBook()});
    drawPlan();
    var p=$('picked');p.innerHTML='';
    if(st.table){p.appendChild(el('b','','Sto '+st.table));p.appendChild(el('span','',dan(st.day)+' u '+st.time+(st.table<5?', pored prozora':st.table===9?', pored šanka':'')))}
    else{p.appendChild(el('b','','Vaš sto'));p.appendChild(el('span','','Izaberite sto na planu'))}}
  $('gM').onclick=function(){st.g=Math.max(1,st.g-1);renderBook()};$('gP').onclick=function(){st.g=Math.min(8,st.g+1);renderBook()};
  if(uski.addEventListener)uski.addEventListener('change',drawPlan);
  $('bForm').onsubmit=function(ev){ev.preventDefault();var n=$('bName').value.trim(),ph=$('bPhone').value.replace(/\D/g,''),e=$('bErr'),ok=$('bOk');
    var m=!st.table?'Izaberite sto na planu.':!n?'Unesite ime.':ph.length<9?'Unesite broj telefona.':'';e.hidden=!m;e.textContent=m;ok.hidden=!!m;
    if(m){if(st.table)$(n?'bPhone':'bName').focus();return}
    ok.textContent='Hvala, '+n+'. Javljamo vam da li je sto '+st.table+' slobodan u '+st.time+'. (Demo: upit nije nigde poslat.)'};

  tabs();cards();var pt=$('tab'+KLJUC.indexOf(cur));$('tabs').scrollLeft=pt.offsetLeft-$('tabs').clientWidth/2+pt.offsetWidth/2;render();renderBook();
})();
