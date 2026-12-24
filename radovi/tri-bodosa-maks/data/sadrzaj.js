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
    { datum: "2026-12-31", radi: "9-1", naziv: "Doček Nove godine", en: "New Year’s Eve", hu: "Szilveszter" },
    { datum: "2027-01-01", radi: "zatvoreno", naziv: "Nova godina", en: "New Year’s Day", hu: "Újév" },
    { datum: "2027-01-07", radi: "zatvoreno", naziv: "Božić", en: "Orthodox Christmas", hu: "Ortodox karácsony" }
  ],

  /* REZERVACIJE: poslednji sto koliko sati pre zatvaranja i koliko dana unapred se prima. */
  rezervacije: { krajPre: 1.5, danaUnapred: 21, najviseGostiju: 40 },

  /* MENI: naziv, opis, cena u dinarima. bezMesa: true dodaje list pored jela.
     slika: ime fotografije iz assets/img (jelo-ime.webp i jelo-ime-s.webp); bez nje jelo stoji samo sa tekstom.
     samoUSali: true znači da se ne može poručiti za poneti. en i hu su prevodi: [naziv, opis]. */
  meni: [
    { grupa: "Za početak", en: "To start", hu: "Előételek és levesek", jela: [
      { naziv: "Goveđa supa sa domaćim rezancima", opis: "Kuva se od jutra, sa korenom peršuna i celera.", cena: 420, slika: "supa",
        en: ["Beef broth with homemade noodles", "Simmered since morning with parsley root and celeriac."], hu: ["Marhahúsleves házi tésztával", "Reggel óta fő, petrezselyemgyökérrel és zellerrel."] },
      { naziv: "Krem čorba od pečuraka", opis: "Gusta, sa svežim začinskim biljem.", cena: 450, slika: "corba", bezMesa: true,
        en: ["Cream of mushroom soup", "Thick and creamy, with fresh herbs."], hu: ["Gombakrémleves", "Sűrű, friss fűszernövényekkel."] },
      { naziv: "Pogačice sa čvarcima i kajmak", opis: "Pečemo ih dvaput dnevno.", cena: 390, slika: "pogacice",
        en: ["Pork crackling scones with kajmak", "Baked twice a day. Kajmak is our rich clotted cream."], hu: ["Tepertős pogácsa kajmakkal", "Naponta kétszer sütjük."] },
      { naziv: "Namaz od kulena i somborski sir", opis: "Uz topao hleb i kiselu papriku.", cena: 890, slika: "daska",
        en: ["Kulen spread and Sombor cheese", "A spread of spicy cured sausage, served with warm bread and pickled peppers."], hu: ["Kulenkrém zombori sajttal", "Meleg kenyérrel és savanyú paprikával."] },
      { naziv: "Pečena paprika sa belim lukom", opis: "Hladna salata, najbolja uz meso.", cena: 320, slika: "paprika", bezMesa: true,
        en: ["Roasted peppers with garlic", "Served cold, best with meat."], hu: ["Sült paprika fokhagymával", "Hidegen tálaljuk, húshoz a legjobb."] }
    ] },
    { grupa: "Glavna jela", en: "Mains", hu: "Főételek", jela: [
      { naziv: "Riblji paprikaš sa domaćim testom", opis: "Šaran i som, ljutinu birate vi.", cena: 1290, slika: "paprikas",
        en: ["Fish paprikash with homemade pasta", "Carp and catfish, as hot as you like it."], hu: ["Halpaprikás házi tésztával", "Ponty és harcsa, kívánság szerint csípősen."] },
      { naziv: "Teleći perkelt", opis: "Dugo krčkan, uz domaći hleb.", cena: 1490, slika: "perkelt",
        en: ["Veal stew", "Slow-cooked, with homemade bread."], hu: ["Borjúpörkölt", "Lassan főzve, házi kenyérrel."] },
      { naziv: "Pačji batak, crveni kupus i višnja", opis: "Pečen polako, dok kožica ne postane hrskava.", cena: 1890, slika: "patka",
        en: ["Duck leg, red cabbage and sour cherry", "Roasted slowly until the skin turns crisp."], hu: ["Kacsacomb, vörös káposzta, meggy", "Lassan sütjük, amíg a bőre ropogós nem lesz."] },
      { naziv: "Punjena paprika", opis: "U sosu od paradajza, uz pire krompir.", cena: 1090, slika: "punjena",
        en: ["Stuffed peppers", "In tomato sauce, with mashed potatoes."], hu: ["Töltött paprika", "Paradicsommártásban, burgonyapürével."] },
      { naziv: "Smuđ, pire od celera i kopar", opis: "Pečen na koži, sa limunovim puterom.", cena: 1990, slika: "smudj",
        en: ["Zander, celeriac purée and dill", "Pan-fried skin-side down, with lemon butter."], hu: ["Süllő, zellerpüré, kapor", "Bőrén sütve, citromos vajjal."] },
      { naziv: "Sataraš sa pečenim kozjim sirom", opis: "Paprika i paradajz iz okoline Sombora.", cena: 990, slika: "sataras", bezMesa: true,
        en: ["Pepper and tomato stew with baked goat’s cheese", "Peppers and tomatoes from around Sombor."], hu: ["Lecsó sült kecskesajttal", "Zombor környéki paprikából és paradicsomból."] },
      { naziv: "Biftek „Tri bođoša“", opis: "Dvesta pedeset grama. Sos služimo odvojeno.", cena: 2790, slika: "biftek",
        en: ["Tri bođoša steak", "250 g. The sauce is served separately."], hu: ["Tri bođoša bifsztek", "25 dkg. A mártást külön tálaljuk."] }
    ] },
    { grupa: "Slatko", en: "Desserts", hu: "Desszertek", jela: [
      { naziv: "Gomboce sa šljivama", opis: "Sa puterom i cimetom, cela šljiva unutra.", cena: 590, slika: "gomboce", bezMesa: true,
        en: ["Plum dumplings", "With butter and cinnamon, a whole plum inside."], hu: ["Szilvás gombóc", "Vajjal és fahéjjal, egész szilvával töltve."] },
      { naziv: "Rezanci sa makom", opis: "Topli, posuti šećerom u prahu.", cena: 490, slika: "rezanci", bezMesa: true,
        en: ["Poppy seed noodles", "Served warm, dusted with icing sugar."], hu: ["Mákos tészta", "Melegen, porcukorral megszórva."] },
      { naziv: "Krempita", opis: "Pečemo je svakog jutra i služimo dok je ima.", cena: 420, slika: "krempita", bezMesa: true,
        en: ["Custard slice", "Baked every morning and served until it runs out."], hu: ["Krémes", "Minden reggel frissen sütjük, amíg el nem fogy."] }
    ] },
    { grupa: "Piće", en: "Drinks", hu: "Italok", jela: [
      { naziv: "Vino sa Fruške gore, čaša 0,15 l", cena: 390, slika: "vinocasa", samoUSali: true,
        en: ["Fruška Gora wine, 0.15 l glass"], hu: ["Fruška gora-i bor, 1,5 dl"] },
      { naziv: "Vino iz Subotice, flaša 0,75 l", cena: 2200, slika: "vinoflasa", samoUSali: true,
        en: ["Subotica wine, 0.75 l bottle"], hu: ["Szabadkai bor, 0,75 l"] },
      { naziv: "Domaća dunjevača, 0,03 l", cena: 250, slika: "dunjevaca", samoUSali: true,
        en: ["Homemade quince brandy, 0.03 l"], hu: ["Házi birspálinka, 3 cl"] },
      { naziv: "Točeno pivo, 0,5 l", cena: 350, slika: "pivo", samoUSali: true,
        en: ["Draught beer, 0.5 l"], hu: ["Csapolt sör, 0,5 l"] },
      { naziv: "Domaći sok od zove, 0,3 l", cena: 240, slika: "zova",
        en: ["Homemade elderflower drink, 0.3 l"], hu: ["Házi bodzaszörp, 3 dl"] },
      { naziv: "Domaća limunada, 0,3 l", cena: 290, slika: "limunada",
        en: ["Homemade lemonade, 0.3 l"], hu: ["Házi limonádé, 3 dl"] },
      { naziv: "Espreso", cena: 190, slika: "espreso",
        en: ["Espresso"], hu: ["Eszpresszó"] }
    ] }
  ]
};
