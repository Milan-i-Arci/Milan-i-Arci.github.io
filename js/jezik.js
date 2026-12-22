/* Izbor jezika. Srpski tekst stoji na strani, a prevodi u js/prevodi.js.
   Link sa jezikom: ?lang=en, ?lang=hu, ?lang=de. Izbor se pamti u pregledaču. */
(function(){
var D=window.PREVODI||{},IDX={en:0,hu:1,de:2},HTML={sr:'sr-Latn',en:'en',hu:'hu',de:'de'},
ATTR=['alt','aria-label','title','placeholder'],SEL='[alt],[aria-label],[title],[placeholder]',lang='sr';
var src=new WeakMap(); /* čvor -> {ime: {o: srpski, r: ispisano}} */
function norm(s){return s.trim().replace(/\s+/g,' ')}
function tr(s){
  if(lang==='sr')return s;
  var k=norm(s);if(!k)return s;
  var e=D[k],m,out;
  if(e)out=e[IDX[lang]];
  else if(m=k.match(/^(\d[\d.]*)( din)?$/)){if(!m[2]&&!/^\d{1,3}(\.\d{3})+$/.test(m[1]))return s;out=(lang==='en'?m[1].replace(/\./g,','):m[1])+(m[2]?' RSD':'')}
  else if(m=k.match(/^Sajt (.+) na telefonu$/))out={en:m[1]+': website on a phone',hu:m[1]+': weboldal telefonon',de:m[1]+': Website auf dem Handy'}[lang];
  else return s;
  return s.match(/^\s*/)[0]+out+s.match(/\s*$/)[0];
}
function put(node,name,cur,set,f){
  var m=src.get(node);if(!m)src.set(node,m={});
  var x=m[name];if(!x||x.r!==cur)x=m[name]={o:cur};
  x.r=(f||tr)(x.o);if(x.r!==cur)set(x.r);
}
function text(n){
  var p=n.parentElement;if(!p||p.closest('script,style,.code,.jezik'))return;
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
var pick=document.getElementById('jezik'),code=document.getElementById('jezikKod');
function apply(l,save){
  lang=l;document.documentElement.lang=HTML[l];
  walk(document.body);
  var t=document.querySelector('title');if(t&&t.firstChild)put(t.firstChild,'t',t.firstChild.nodeValue,function(v){t.firstChild.nodeValue=v});
  var d=document.querySelector('meta[name=description]');if(d)put(d,'content',d.content,function(v){d.content=v});
  if(pick)pick.value=l;if(code)code.textContent=l.toUpperCase();
  if(!save)return;
  try{localStorage.setItem('jezik',l)}catch(e){}
  try{var u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.delete('lang');history.replaceState(null,'',u)}}catch(e){}
}
window.prevedi=tr;
var q=(location.search.match(/[?&]lang=(\w\w)/)||[])[1],s=null;try{s=localStorage.getItem('jezik')}catch(e){}
var start=HTML[q]?q:HTML[s]?s:'sr';
if(HTML[q])try{localStorage.setItem('jezik',q)}catch(e){}
if(pick)pick.addEventListener('change',function(){apply(pick.value,true)});
mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR});
apply(start);
})();
