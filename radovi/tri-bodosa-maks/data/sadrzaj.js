/* ==========================================================================
   SVE ŠTO SE MENJA NA SAJTU JE U OVOM FAJLU.
   Menjajte samo tekst između navodnika i brojeve. Zareze i zagrade ostavite.
   ========================================================================== */
window.SADRZAJ = {

  naziv: "Tri bođoša",
  telefon: "025 000 333",          // TODO: potvrditi (broj je izmišljen)
  viber: "060 000 0333",           // TODO: potvrditi
  mejl: "sto@tribodosa.rs",        // TODO: potvrditi
  adresa: "Centar Sombora",        // TODO: potvrditi ulicu i broj
  mapa: "Sombor, centar",          // šta se traži na mapi

  /* RADNO VREME: "od-do". Ako radite posle ponoći, pišite na primer "9-1".
     Ako tog dana ne radite, napišite "zatvoreno". */
  radnoVreme: {
    ponedeljak: "9-23",
    utorak: "9-23",
    sreda: "9-23",
    cetvrtak: "9-23",
    petak: "9-24",
    subota: "9-24",
    nedelja: "10-22"
  },

  /* PRAZNICI I IZUZECI: datum je godina-mesec-dan. Važi samo za taj dan. */
  praznici: [                      // TODO: potvrditi
    { datum: "2026-12-31", radi: "9-1", naziv: "Doček Nove godine" },
    { datum: "2027-01-01", radi: "zatvoreno", naziv: "Nova godina" },
    { datum: "2027-01-07", radi: "zatvoreno", naziv: "Božić" }
  ],

  /* MENI: naziv, opis, cena u dinarima. bezMesa: true dodaje list pored jela. */
  meni: [
    { grupa: "Za početak", jela: [
      { naziv: "Goveđa supa sa domaćim rezancima", opis: "Kuva se od jutra, sa korenom peršuna i celera.", cena: 420 },
      { naziv: "Krem čorba od vrganja", opis: "Sa kašikom pavlake i prepečenim hlebom.", cena: 450, bezMesa: true },
      { naziv: "Pogačice sa čvarcima i kajmak", opis: "Pečemo ih dvaput dnevno.", cena: 390 },
      { naziv: "Namaz od kulena i somborski sir", opis: "Uz topao hleb i kiselu papriku.", cena: 890 },
      { naziv: "Pečena paprika sa belim lukom", opis: "Hladna salata, najbolja uz meso.", cena: 320, bezMesa: true }
    ] },
    { grupa: "Glavna jela", jela: [
      { naziv: "Riblji paprikaš sa domaćim testom", opis: "Šaran i som, ljuto po želji.", cena: 1290 },
      { naziv: "Teleći perkelt sa nokedlama", opis: "Dugo krčkan, sa kašikom pavlake.", cena: 1490 },
      { naziv: "Pačji batak, crveni kupus i višnja", opis: "Pečen polako, dok kožica ne postane hrskava.", cena: 1890 },
      { naziv: "Punjena paprika", opis: "U sosu od paradajza, uz pire krompir.", cena: 1090 },
      { naziv: "Smuđ, pire od celera i kopar", opis: "Pečen na koži, sa limunovim puterom.", cena: 1990 },
      { naziv: "Sataraš sa pečenim kozjim sirom", opis: "Paprika i paradajz iz okoline Sombora.", cena: 990, bezMesa: true },
      { naziv: "Biftek „Tri bođoša“", opis: "Dvesta pedeset grama, sa vrganjima i umakom od crnog vina.", cena: 2790 }
    ] },
    { grupa: "Slatko", jela: [
      { naziv: "Gomboce sa šljivama", opis: "Uz sladoled od maka.", cena: 590, bezMesa: true },
      { naziv: "Rezanci sa makom i višnjom", opis: "Topli, sa kašikom meda.", cena: 490, bezMesa: true },
      { naziv: "Krempita", opis: "Peče se svakog jutra, dok traje.", cena: 420, bezMesa: true }
    ] },
    { grupa: "Piće", jela: [
      { naziv: "Vino sa Fruške gore, čaša 0,15 l", cena: 390 },
      { naziv: "Vino iz Subotice, flaša 0,75 l", cena: 2200 },
      { naziv: "Domaća dunjevača, 0,03 l", cena: 250 },
      { naziv: "Točeno pivo, 0,5 l", cena: 350 },
      { naziv: "Domaći sok od zove, 0,3 l", cena: 240 },
      { naziv: "Domaća limunada, 0,3 l", cena: 290 },
      { naziv: "Espreso", cena: 190 }
    ] }
  ]
};
