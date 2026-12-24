# pravi index.html (meni je i u HTML-u, da se vidi i bez JavaScripta)
import re,json,subprocess
B=open('/tmp/w/build.py').read()
S=json.loads(subprocess.check_output(['node','-e',"global.window={};require('/home/user/maks/sajt/data/sadrzaj.js');console.log(JSON.stringify(window.SADRZAJ))"]))
I=dict(tel='<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>',vib='<path d="M12 3.5c5 0 8.5 2.9 8.5 7.5s-3.500 7.500-8.500 7.500l-3.500 3v-3.600C5.300 16.900 3.500 14.500 3.500 11c0-4.600 3.500-7.500 8.500-7.500z"/>',map='<path d="M12 21s-7-6.200-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11z"/><circle cx="12" cy="10" r="2.500"/>',kal='<rect x="4" y="5.500" width="16" height="14.500" rx="3"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>',strela='<path d="M5 12h14M13 6l6 6-6 6"/>',list='<path d="M5 19C4 10 9 5 19 5c0 10-5 15-14 14zM5 19c3-5 6-8 10-10"/>',glob='<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17"/>')
ik=lambda n,k='':f'<svg viewBox="0 0 24 24" aria-hidden="true"{k}>{I[n]}</svg>'
znak=open('/home/user/Milan-i-Arci.github.io/radovi/tri-bodosa-pro/index.html').read();znak=re.search(r'<svg class="znak".*?</svg>',znak,re.S).group(0)
cena=lambda x:f'{x:,}'.replace(',','.')+' RSD'
meni=''
for g in S['meni']:
    meni+=f'<section><h3>{g["grupa"]}</h3><ul>'+''.join(f'<li><div class="red"><span>{j["naziv"]}'+(f'&nbsp;<span class="bez" title="Bez mesa">{ik("list")}<span class="sr">Bez mesa</span></span>' if j.get('bezMesa') else '')+f'</span><span class="cena">{cena(j["cena"])}</span></div>'+(f'<p>{j["opis"]}</p>' if j.get('opis') else '')+'</li>' for j in g['jela'])+'</ul></section>\n'
DANI=[('ponedeljak','Ponedeljak'),('utorak','Utorak'),('sreda','Sreda'),('cetvrtak','Četvrtak'),('petak','Petak'),('subota','Subota'),('nedelja','Nedelja')]
sati=''.join(f'<div data-dan="{k}"><dt>{n}</dt><dd>{S["radnoVreme"][k].replace("-","–")} h</dd></div>' for k,n in DANI)
BAZA='https://milan-i-arci.github.io/radovi/tri-bodosa-maks/'
ld=dict([('@context','https://schema.org'),('@type','Restaurant')],name='Tri bođoša',url=BAZA,image=BAZA+'assets/img/deljenje.jpg',servesCuisine='Srpska, domaća',priceRange='990–2.790 RSD',telephone='+38125000333',address={'@type':'PostalAddress','addressLocality':'Sombor','addressCountry':'RS'},hasMenu=BAZA+'#meni',openingHoursSpecification=[{'@type':'OpeningHoursSpecification','dayOfWeek':d,'opens':o,'closes':c} for d,o,c in((['Monday','Tuesday','Wednesday','Thursday'],'09:00','23:00'),(['Friday','Saturday'],'09:00','00:00'),(['Sunday'],'10:00','22:00'))])
OZN=['Paprika','Pirinač','Mleveno meso','Sos od paradajza','Pire krompir','Peršun']
KOR=[('Recept je bakin','Punjena paprika kakva se u Somboru jede nedeljom. Kod nas je na meniju svakog dana.'),('Namirnice stižu u sedam','Paprika i paradajz su iz okoline Sombora. Ostalo je sa jutarnje pijace.'),('Svaki sto ima svoj mir','Devedesetak mesta podeljeno je u četiri kutka, pod tri krošnje od mesinga.')]
html=f'''<!DOCTYPE html>
<html lang="sr-Latn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Restoran Tri bođoša, Sombor | Domaća kuhinja</title>
<meta name="description" content="Domaća kuhinja u hladu bođoša, u centru Sombora. Meni sa cenama, radno vreme i rezervacije.">
<link rel="canonical" href="{BAZA}">
<meta name="theme-color" content="#0f2a20">
<meta property="og:type" content="restaurant"><meta property="og:locale" content="sr_RS">
<meta property="og:title" content="Tri bođoša, restoran u Somboru"><meta property="og:description" content="Domaća kuhinja u hladu bođoša.">
<meta property="og:url" content="{BAZA}"><meta property="og:image" content="{BAZA}assets/img/deljenje.jpg">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='9' fill='%230f2a20'/%3E%3Cpath d='M16 26V13M7 25v-8M25 25v-8M8 14a8 7 0 0 1 16 0M3 18a5 5 0 0 1 8 0M21 18a5 5 0 0 1 8 0' fill='none' stroke='%23d9ae62' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="stylesheet" href="assets/css/stil.css">
<script>document.documentElement.classList.add('js');try{{if(localStorage.getItem('tri-bodosa:pismo')==='cir'){{document.documentElement.classList.add('ceka');setTimeout(function(){{document.documentElement.classList.remove('ceka')}},1500)}}}}catch(e){{}}</script>
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>
</head>
<body>
<a class="preskoci" href="#meni">Pređi na meni</a>
<header class="vrh">
  <a class="logo" href="#vrh" aria-label="Tri bođoša, na početak">{znak}<span>Tri bođoša</span></a>
  <p class="radi" aria-live="polite"><i></i><span data-radi>Pon–čet 9–23 h</span></p>
  <nav aria-label="Glavni meni"><a href="#meni">Meni</a><a href="#kontakt">Kontakt</a></nav>
  <details class="jez"><summary aria-label="Pismo">{ik("glob")}<span data-kod>Lat</span></summary><div><button type="button" data-pismo="lat" lang="sr-Latn" data-ostavi>Srpski, latinica</button><button type="button" data-pismo="cir" lang="sr-Cyrl" data-ostavi>Српски, ћирилица</button></div></details>
  <a class="cta" href="#kontakt">Rezervišite sto</a>
</header>
<main id="vrh">
<section class="ulaz" data-ulaz aria-label="Punjena paprika, glavno jelo kuće">
  <div class="scena">
    <div class="sala" data-sala><video muted loop playsinline preload="metadata" poster="assets/img/sala.webp" aria-hidden="true" tabindex="-1"><source src="assets/video/sala.mp4" type="video/mp4"></video></div>
    <div class="zavesa" data-zavesa></div><div class="senka-l" data-senka></div>
    <div class="slike" data-slike role="img" aria-label="Punjena paprika na tanjiru, u sosu od paradajza, sa pire krompirom i peršunom. Dok se strana pomera, jelo se razdvaja na sastojke, a zatim ponovo sklapa.">
      {''.join(f'<picture><source media="(max-aspect-ratio: 9/10)" srcset="assets/img/jelo-{k}-m.webp"><img src="assets/img/jelo-{k}.webp" alt="" {"fetchpriority=high" if k==1 else "loading=lazy"}></picture>' for k in(1,2,3))}
    </div>
    <canvas data-platno aria-hidden="true"></canvas>
    <div class="naslov" data-naslov>
      <h1>Tri bođoša</h1>
      <p class="slogan">Domaća kuhinja u hladu bođoša</p>
      <p class="gde">Restoran u centru Sombora</p>
      <div class="dugmad"><a class="dugme puno" href="#kontakt">{ik("kal")}Rezervišite sto</a><a class="dugme" href="#meni">Pogledajte meni{ik("strela")}</a></div>
    </div>
    <ol class="koraci">{''.join(f'<li data-korak><h2>{a}</h2><p>{b}</p></li>' for a,b in KOR)}</ol>
    <ol class="oznake" aria-label="Sastojci, redom kojim se jelo sprema">{''.join(f'<li data-oznaka="{i+1}"><b>{i+1}</b>{o}</li>' for i,o in enumerate(OZN))}</ol>
    <div class="kraj" data-kraj><h2>Punjena paprika</h2><p>U sosu od paradajza, uz pire krompir. <span class="cena">1.090 RSD</span></p></div>
  </div>
</section>
<section class="papir" id="meni">
  <div class="uvodni"><h2>Meni</h2><p>Glavna jela su od 990 do 2.790 dinara. Ponuda dana zavisi od pijace, pa pitajte konobara.</p></div>
  <div class="karta" data-meni>
{meni}  </div>
</section>
<section class="kontakt" id="kontakt" aria-label="Kontakt">
  <div class="ploca zlatna"><h2>Rezervišite sto</h2>
    <a class="broj" href="tel:+38125000333" data-tel>025 000 333</a>
    <p>Recite nam za koliko osoba, kada dolazite i gde želite da sedite. Sto je rezervisan kad vam potvrdimo.</p>
    <div class="dugmad"><a class="dugme puno" href="tel:+38125000333" data-tel-d>{ik("tel")}Pozovite</a><a class="dugme vib" href="viber://chat?number=%2B381600000333" data-viber>{ik("vib")}Viber</a></div>
  </div>
  <div class="ploca"><h2>Radno vreme</h2><p class="radi"><i></i><span data-radi>Pon–čet 9–23 h</span></p><dl class="sati" data-sati>{sati}</dl><p class="izuzetak" data-izuzetak hidden></p></div>
  <div class="ploca mapa" data-mapa><div><h2>U centru Sombora, ispod tri bođoša</h2><div class="dugmad"><button class="dugme puno" type="button" data-mapa-d>{ik("map")}Prikažite mapu</button><a class="dugme" href="https://www.google.com/maps/dir/?api=1&amp;destination=Sombor%2C%20centar" target="_blank" rel="noopener">Putanja{ik("strela")}</a></div></div></div>
</section>
</main>
<footer><p>Demo projekat, restoran je izmišljen. Prizori jela i sale napravljeni su u 3D-u.</p><p>Dizajn i izrada: <a href="../../index.html">Milan i Arči</a></p></footer>
<div class="traka" aria-label="Brzi kontakt"><a class="dugme puno" href="#kontakt">Rezervišite sto</a><a class="dugme" href="tel:+38125000333">{ik("tel")}Pozovite</a><a class="dugme" href="#meni">Meni</a></div>
<script src="data/sadrzaj.js"></script>
<script src="assets/vendor/gsap.min.js"></script><script src="assets/vendor/ScrollTrigger.min.js"></script><script src="assets/vendor/lenis.min.js"></script>
<script src="assets/js/sajt.js"></script>
</body>
</html>
'''
open('sajt/index.html','w').write(html);print(len(html)//1024,'KB')
