/* Izbor jezika. Srpski tekst stoji na strani, a prevodi u js/prevodi.js.
   Link sa jezikom: ?lang=en (hu, de, ru, sk, ro). Izbor se pamti u pregledaču. */
(function(){
/* oznaka, naziv, lang atribut; redosled posle srpskog = redosled prevoda u js/prevodi.js */
var JEZICI=[['sr','Srpski','sr-Latn'],['en','English','en'],['hu','Magyar','hu'],['de','Deutsch','de'],['ru','Русский','ru'],['sk','Slovenčina','sk'],['ro','Română','ro']];
var D=window.PREVODI||{},IDX={},HTML={},NAZIV={};
JEZICI.forEach(function(j,i){IDX[j[0]]=i-1;NAZIV[j[0]]=j[1];HTML[j[0]]=j[2]});
var
ATTR=['alt','aria-label','title','placeholder'],SEL='[alt],[aria-label],[title],[placeholder]',lang='sr';
var src=new WeakMap(); /* čvor -> {ime: {o: srpski, r: ispisano}} */
function norm(s){return s.trim().replace(/\s+/g,' ')}
function tr(s){
  if(lang==='sr')return s;
  var k=norm(s);if(!k)return s;
  var e=D[k],m,out;
  if(e)out=e[IDX[lang]];
  else if(m=k.match(/^(\d[\d.]*)( din)?$/)){if(!m[2]&&!/^\d{1,3}(\.\d{3})+$/.test(m[1]))return s;out=m[1].replace(/\./g,lang==='en'?',':/^(hu|ru|sk)$/.test(lang)?'\u00a0':'.')+(m[2]?(lang==='hu'?' dinár':' RSD'):'')}
  else if(m=k.match(/^Sajt (.+) na telefonu$/))out=m[1]+': '+['website on a phone','weboldal telefonon','Website auf dem Handy','сайт на телефоне','web na telefóne','site pe telefon'][IDX[lang]];
  else return s;
  return s.match(/^\s*/)[0]+out+s.match(/\s*$/)[0];
}
function put(node,name,cur,set,f){
  var m=src.get(node);if(!m)src.set(node,m={});
  var x=m[name];if(!x||x.r!==cur)x=m[name]={o:cur};
  x.r=(f||tr)(x.o);if(x.r!==cur)set(x.r);
}
function text(n){
  var p=n.parentElement;if(!p||p.closest('script,style,.code,.jezik__b,.jezik__m'))return;
  put(n,'t',n.nodeValue,function(v){n.nodeValue=v});
}
function attr(el,a){if(el.hasAttribute(a))put(el,a,el.getAttribute(a),function(v){el.setAttribute(a,v)})}
/* gotova poruka u WhatsApp linku */
function wa(h){var i=h.indexOf('?text=');return i<0?h:h.slice(0,i+6)+encodeURIComponent(tr(decodeURIComponent(h.slice(i+6))))}
function walk(root){
  if(root.nodeType===3)return text(root);
  if(root.nodeType!==1)return;
  var w=document.createTreeWalker(root,4),n;while(n=w.nextNode())text(n);
  [root].concat([].slice.call(root.querySelectorAll(SEL))).forEach(function(el){ATTR.forEach(function(a){attr(el,a)})});
  [].forEach.call(root.querySelectorAll('a[href^="https://wa.me/"]'),function(a){put(a,'href',a.getAttribute('href'),function(v){a.setAttribute('href',v)},wa)});
}
var mo=new MutationObserver(function(l){if(lang==='sr')return;l.forEach(function(m){
  if(m.type==='characterData')text(m.target);
  else if(m.type==='attributes')attr(m.target,m.attributeName);
  else [].forEach.call(m.addedNodes,walk)})});
/* padajući meni */
var box=document.getElementById('jezik'),btn=box&&box.querySelector('button'),list,opts=[];
if(box){
  list=document.createElement('ul');list.className='jezik__m';list.id='jezikMeni';list.setAttribute('role','listbox');list.setAttribute('aria-label','Izaberite jezik');list.tabIndex=-1;list.hidden=true;
  JEZICI.forEach(function(j){var li=document.createElement('li');li.id='jezik-'+j[0];li.setAttribute('role','option');li.setAttribute('data-l',j[0]);li.lang=j[2];
    li.innerHTML='<span>'+j[1]+'</span><small aria-hidden="true">'+j[0].toUpperCase()+'</small><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';list.appendChild(li);opts.push(li)});
  box.appendChild(list);btn.setAttribute('aria-controls','jezikMeni');
  var cur=0,t;
  var mark=function(i){cur=(i+opts.length)%opts.length;opts.forEach(function(o,k){o.classList.toggle('on',k===cur)});list.setAttribute('aria-activedescendant',opts[cur].id)};
  var open=function(){clearTimeout(t);list.hidden=false;list.offsetWidth;box.classList.add('open');btn.setAttribute('aria-expanded','true');mark(IDX[lang]+1);list.focus({preventScroll:true})};
  var close=function(back){if(!box.classList.contains('open'))return;box.classList.remove('open');btn.setAttribute('aria-expanded','false');t=setTimeout(function(){list.hidden=true},160);if(back)btn.focus({preventScroll:true})};
  var choose=function(i){apply(JEZICI[i][0],true);close(true)};
  btn.addEventListener('click',function(){box.classList.contains('open')?close(true):open()});
  btn.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open()}});
  list.addEventListener('keydown',function(e){var k=e.key;
    if(k==='ArrowDown')mark(cur+1);else if(k==='ArrowUp')mark(cur-1);else if(k==='Home')mark(0);else if(k==='End')mark(opts.length-1);
    else if(k==='Enter'||k===' ')choose(cur);else if(k==='Escape')close(true);else if(k==='Tab'){close(true);return}
    else{if(k.length===1)for(var n=1;n<=opts.length;n++){var i=(cur+n)%opts.length;if(JEZICI[i][1].toLowerCase().indexOf(k.toLowerCase())===0){mark(i);break}}return}
    e.preventDefault()});
  opts.forEach(function(o,i){o.addEventListener('mousemove',function(){if(cur!==i)mark(i)});o.addEventListener('click',function(){choose(i)})});
  document.addEventListener('pointerdown',function(e){if(!box.contains(e.target))close()});
  box.addEventListener('focusout',function(e){if(e.relatedTarget&&!box.contains(e.relatedTarget))close()});
}
function apply(l,save){
  lang=l;document.documentElement.lang=HTML[l];
  walk(document.body);
  var t=document.querySelector('title');if(t&&t.firstChild)put(t.firstChild,'t',t.firstChild.nodeValue,function(v){t.firstChild.nodeValue=v});
  var d=document.querySelector('meta[name=description]');if(d)put(d,'content',d.content,function(v){d.content=v});
  if(box){box.querySelector('.jezik__n').textContent=NAZIV[l];box.querySelector('.jezik__k').textContent=l.toUpperCase();opts.forEach(function(o){o.setAttribute('aria-selected',String(o.getAttribute('data-l')===l))})}
  if(!save)return;
  try{localStorage.setItem('jezik',l)}catch(e){}
  try{var u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.delete('lang');history.replaceState(null,'',u)}}catch(e){}
}
window.prevedi=tr;
var q=(location.search.match(/[?&]lang=(\w\w)/)||[])[1],s=null;try{s=localStorage.getItem('jezik')}catch(e){}
var start=HTML[q]?q:HTML[s]?s:'sr';
if(HTML[q])try{localStorage.setItem('jezik',q)}catch(e){}
mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR});
apply(start);
})();
