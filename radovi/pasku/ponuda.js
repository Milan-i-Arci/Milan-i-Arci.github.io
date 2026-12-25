/* Ponuda: cene za 250 g kafe i 50 g čaja. Ovde se menja kad stigne prava ponuda. */
var PONUDA = {
 "kafa": {
  "brazil": {
   "n": "Brazil",
   "c": 890,
   "o": "Orah i kakao, malo kiseline. Dobra za espreso i za svaki dan.",
   "b": [
    "#dfe22c",
    "#2c140c",
    "#2c140c",
    "#dfe22c"
   ]
  },
  "kolumbija": {
   "n": "Kolumbija",
   "c": 1050,
   "o": "Karamela i crvena jabuka. Podjednako dobra za filter i espreso.",
   "b": [
    "#f2583e",
    "#2c0f0a",
    "#2c0f0a",
    "#fff0e0"
   ]
  },
  "etiopija": {
   "n": "Etiopija",
   "c": 1190,
   "o": "Jasmin i limun, lagana kao čaj. Najlepša je kao filter.",
   "b": [
    "#b7a2f2",
    "#2a1350",
    "#2a1350",
    "#e9e1ff"
   ]
  },
  "domaca": {
   "n": "Domaća",
   "c": 690,
   "o": "Tamnije pržena i sitno mlevena, za džezvu i mnogo pene.",
   "b": [
    "#34180f",
    "#fff3e2",
    "#dfe22c",
    "#2c140c"
   ]
  }
 },
 "caj": {
  "menta": {
   "n": "Menta",
   "c": 220
  },
  "kamilica": {
   "n": "Kamilica",
   "c": 240
  },
  "zeleni": {
   "n": "Zeleni čaj",
   "c": 420
  },
  "crni": {
   "n": "Crni čaj",
   "c": 390
  }
 },
 "puta": {
  "250": 1,
  "500": 1.9,
  "1000": 3.6
 },
 "tezina": {
  "250": "250 g",
  "500": "500 g",
  "1000": "1 kg"
 },
 "mlevenje": {
  "zrno": "U zrnu",
  "dzezva": "Za džezvu",
  "espreso": "Za espreso",
  "moka": "Za moku",
  "filter": "Za filter"
 }
};
PONUDA.cena = function (k) { var p = k.split('|'); return p[0] === 'caj' ? PONUDA.caj[p[1]].c : Math.round(PONUDA.kafa[p[0]].c * PONUDA.puta[p[2]] / 10) * 10; };
PONUDA.din = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' din'; };
