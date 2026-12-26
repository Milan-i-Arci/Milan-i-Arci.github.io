/* Jezik natpisa na stalku i pločici: isti koji je izabran na sajtu. Promena na glavnoj strani stiže kao događaj storage. */
window.NFC=(function(){
var J=['en','hu','de','ru','sk','ro'];
var T={
'PRISLONITE TELEFON OVDE':['HOLD YOUR PHONE HERE','ÉRINTSE IDE A TELEFONT','HANDY HIER ANHALTEN','ПРИЛОЖИТЕ ТЕЛЕФОН','PRILOŽTE TELEFÓN SEM','APROPIAȚI TELEFONUL AICI'],
'Ocenite nas':['Rate us','Értékeljen','Bewerten Sie uns','Оцените нас','Ohodnoťte nás','Evaluați-ne'],
'na':['on','a','auf','на','na','pe'],
'Google Maps-u':['Google Maps','Google Térképen','Google Maps','Google Картах','Mapách Google','Google Maps'],
'Ili skenirajte QR kod':['Or scan the QR code','Vagy olvassa be a QR-kódot','Oder QR-Code scannen','Или отсканируйте QR-код','Alebo naskenujte QR kód','Sau scanați codul QR'],
'Hvala što ste nas posetili!':['Thank you for visiting!','Köszönjük a látogatást!','Danke für Ihren Besuch!','Спасибо, что зашли!','Ďakujeme za návštevu!','Mulțumim pentru vizită!'],
'Karta: © OpenStreetMap contributors':['Map: © OpenStreetMap contributors','Térkép: © OpenStreetMap contributors','Karte: © OpenStreetMap contributors','Карта: © OpenStreetMap contributors','Mapa: © OpenStreetMap contributors','Hartă: © OpenStreetMap contributors'],
'3D model stalka za recenzije. Prevucite da ga okrenete.':['3D model of the review stand. Drag to turn it.','A véleményező állvány 3D-s modellje. Húzza el a forgatáshoz.','3D-Modell des Bewertungsaufstellers. Zum Drehen ziehen.','3D-модель подставки для отзывов. Проведите, чтобы повернуть.','3D model stojana na recenzie. Potiahnutím ho otočíte.','Model 3D al suportului pentru recenzii. Trageți ca să îl rotiți.'],
'3D model stola: pločica sa QR kodom za meni na ivici i stalak za recenzije u sredini. Prevucite da okrenete.':['3D model of a table: a menu plate with a QR code on the edge and a review stand in the middle. Drag to turn it.','Asztal 3D-s modellje: QR-kódos étlaptábla a szélén, véleményező állvány a közepén. Húzza el a forgatáshoz.','3D-Modell eines Tisches: Schild mit QR-Code für die Speisekarte am Rand, Bewertungsaufsteller in der Mitte. Zum Drehen ziehen.','3D-модель стола: табличка с QR-кодом меню на краю и подставка для отзывов посередине. Проведите, чтобы повернуть.','3D model stola: tabuľka s QR kódom menu na okraji a stojan na recenzie v strede. Potiahnutím ho otočíte.','Model 3D al unei mese: plăcuță cu cod QR pentru meniu pe margine și suport pentru recenzii în mijloc. Trageți ca să îl rotiți.']};
function jezik(){var x='';try{x=localStorage.getItem('jezik')}catch(e){}return J.indexOf(x)>=0?x:'sr'}
var cv=[],st=document.getElementById('st'),opis=st.getAttribute('aria-label'),h=document.createTreeWalker(st,NodeFilter.SHOW_TEXT),n;
while(n=h.nextNode())if(T[n.data.trim()])cv.push([n,n.data]);
function t(s){var i=J.indexOf(jezik()),k=s.trim();return i<0||!T[k]?s:s.replace(k,T[k][i])}
function primeni(){var j=jezik();document.documentElement.lang=j==='sr'?'sr-Latn':j;cv.forEach(function(c){c[0].data=t(c[1])});st.setAttribute('aria-label',t(opis));
  document.querySelectorAll('.card h1').forEach(function(e){e.style.whiteSpace='nowrap';e.style.fontSize=(j==='de'?38:42)+'px'})}
primeni();
var cekaju=[];addEventListener('storage',function(e){if(e.key==='jezik'||e.key===null){primeni();cekaju.forEach(function(f){f()})}});
return{jezik:jezik,nastavak:function(){var j=jezik();return j==='sr'?'':'-'+j},naPromenu:function(f){cekaju.push(f)}}
})();
