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
    { datum: "2026-12-31", radi: "9-1", naziv: "Doček Nove godine", en: "New Year’s Eve", hu: "Szilveszter", de: "Silvester", ru: "Новогодняя ночь", sk: "Silvester", ro: "Revelion" },
    { datum: "2027-01-01", radi: "zatvoreno", naziv: "Nova godina", en: "New Year’s Day", hu: "Újév", de: "Neujahr", ru: "Новый год", sk: "Nový rok", ro: "Anul Nou" },
    { datum: "2027-01-07", radi: "zatvoreno", naziv: "Božić", en: "Orthodox Christmas", hu: "Ortodox karácsony", de: "Orthodoxe Weihnachten", ru: "Православное Рождество", sk: "Pravoslávne Vianoce", ro: "Crăciunul ortodox" }
  ],

  /* REZERVACIJE: poslednji sto koliko sati pre zatvaranja i koliko dana unapred se prima. */
  rezervacije: { krajPre: 1.5, danaUnapred: 21, najviseGostiju: 40 },

  /* MENI: naziv, opis, cena u dinarima. bezMesa: true dodaje list pored jela.
     slika: ime fotografije iz assets/img (jelo-ime.webp i jelo-ime-s.webp); bez nje jelo stoji samo sa tekstom.
     samoUSali: true znači da se ne može poručiti za poneti. en, hu, de, ru, sk i ro su prevodi: [naziv, opis]. */
  meni: [
    { grupa: "Za početak", en: "To start", hu: "Előételek és levesek", de: "Vorspeisen", ru: "Закуски и супы", sk: "Na začiatok", ro: "Pentru început", jela: [
      { naziv: "Goveđa supa sa domaćim rezancima", opis: "Kuva se od jutra, sa korenom peršuna i celera.", cena: 420, slika: "supa",
        en: ["Beef broth with homemade noodles", "Simmered since morning with parsley root and celeriac."], hu: ["Marhahúsleves házi tésztával", "Reggel óta fő, petrezselyemgyökérrel és zellerrel."],
        de: ["Rinderbrühe mit hausgemachten Nudeln", "Köchelt seit dem Morgen, mit Petersilienwurzel und Sellerie."],
        ru: ["Говяжий бульон с домашней лапшой", "Варится с утра, с корнем петрушки и сельдерея."],
        sk: ["Hovädzia polievka s domácimi rezancami", "Varí sa od rána, s koreňom petržlenu a zeleru."],
        ro: ["Supă de vită cu tăiței de casă", "Fierbe de dimineață, cu rădăcină de pătrunjel și țelină."] },
      { naziv: "Krem čorba od pečuraka", opis: "Gusta, sa svežim začinskim biljem.", cena: 450, slika: "corba", bezMesa: true,
        en: ["Cream of mushroom soup", "Thick and creamy, with fresh herbs."], hu: ["Gombakrémleves", "Sűrű, friss fűszernövényekkel."],
        de: ["Champignon-Cremesuppe", "Sämig, mit frischen Kräutern."],
        ru: ["Крем-суп из шампиньонов", "Густой, со свежей зеленью."],
        sk: ["Hubový krém", "Hustý, s čerstvými bylinkami."],
        ro: ["Supă cremă de ciuperci", "Densă, cu ierburi proaspete."] },
      { naziv: "Pogačice sa čvarcima i kajmak", opis: "Pečemo ih dvaput dnevno.", cena: 390, slika: "pogacice",
        en: ["Pork crackling scones with kajmak", "Baked twice a day. Kajmak is our rich clotted cream."], hu: ["Tepertős pogácsa kajmakkal", "Naponta kétszer sütjük."],
        de: ["Grieben-Pogatschen mit Kajmak", "Zweimal täglich frisch gebacken. Kajmak ist unser cremiger Rahm."],
        ru: ["Погачице со шкварками и каймаком", "Печём дважды в день. Каймак — это наши густые сливки."],
        sk: ["Oškvarkové pagáče s kajmakom", "Pečieme ich dvakrát denne. Kajmak je naša hustá smotana."],
        ro: ["Pogăcele cu jumări și caimac", "Le coacem de două ori pe zi. Caimacul este smântâna noastră groasă."] },
      { naziv: "Namaz od kulena i somborski sir", opis: "Uz topao hleb i kiselu papriku.", cena: 890, slika: "daska",
        en: ["Kulen spread and Sombor cheese", "A spread of spicy cured sausage, served with warm bread and pickled peppers."], hu: ["Kulenkrém zombori sajttal", "Meleg kenyérrel és savanyú paprikával."],
        de: ["Kulen-Aufstrich und Käse aus Sombor", "Aufstrich aus pikanter Rohwurst, mit warmem Brot und eingelegter Paprika."],
        ru: ["Намазка из кулена и сомборский сыр", "Намазка из острой вяленой колбасы, с тёплым хлебом и маринованным перцем."],
        sk: ["Kulenová nátierka a somborský syr", "Nátierka z pikantnej klobásy, s teplým chlebom a kyslou paprikou."],
        ro: ["Pastă de kulen și brânză de Sombor", "Pastă din cârnat picant uscat, cu pâine caldă și ardei murați."] },
      { naziv: "Pečena paprika sa belim lukom", opis: "Hladna salata, najbolja uz meso.", cena: 320, slika: "paprika", bezMesa: true,
        en: ["Roasted peppers with garlic", "Served cold, best with meat."], hu: ["Sült paprika fokhagymával", "Hidegen tálaljuk, húshoz a legjobb."],
        de: ["Gebratene Paprika mit Knoblauch", "Kalter Salat, am besten zu Fleisch."],
        ru: ["Печёный перец с чесноком", "Холодный салат, лучше всего к мясу."],
        sk: ["Pečená paprika s cesnakom", "Studený šalát, najlepší k mäsu."],
        ro: ["Ardei copți cu usturoi", "Salată rece, cea mai bună lângă carne."] }
    ] },
    { grupa: "Glavna jela", en: "Mains", hu: "Főételek", de: "Hauptgerichte", ru: "Основные блюда", sk: "Hlavné jedlá", ro: "Feluri principale", jela: [
      { naziv: "Riblji paprikaš sa domaćim testom", opis: "Šaran i som, ljutinu birate vi.", cena: 1290, slika: "paprikas",
        en: ["Fish paprikash with homemade pasta", "Carp and catfish, as hot as you like it."], hu: ["Halpaprikás házi tésztával", "Ponty és harcsa, kívánság szerint csípősen."],
        de: ["Fischpaprikasch mit hausgemachten Nudeln", "Karpfen und Wels, die Schärfe bestimmen Sie."],
        ru: ["Рыбный паприкаш с домашней лапшой", "Карп и сом, остроту выбираете вы."],
        sk: ["Rybací paprikáš s domácimi cestovinami", "Kapor a sumec, štipľavosť si zvolíte vy."],
        ro: ["Papricaș de pește cu paste de casă", "Crap și somn, cât de iute vă place."] },
      { naziv: "Teleći perkelt", opis: "Dugo krčkan, uz domaći hleb.", cena: 1490, slika: "perkelt",
        en: ["Veal stew", "Slow-cooked, with homemade bread."], hu: ["Borjúpörkölt", "Lassan főzve, házi kenyérrel."],
        de: ["Kalbsperkelt", "Lange geschmort, mit hausgemachtem Brot."],
        ru: ["Пёркёльт из телятины", "Долго тушится, с домашним хлебом."],
        sk: ["Teľací perkelt", "Dlho dusený, s domácim chlebom."],
        ro: ["Perkelt de vițel", "Gătit îndelung, cu pâine de casă."] },
      { naziv: "Pačji batak, crveni kupus i višnja", opis: "Pečen polako, dok kožica ne postane hrskava.", cena: 1890, slika: "patka",
        en: ["Duck leg, red cabbage and sour cherry", "Roasted slowly until the skin turns crisp."], hu: ["Kacsacomb, vörös káposzta, meggy", "Lassan sütjük, amíg a bőre ropogós nem lesz."],
        de: ["Entenkeule, Rotkohl und Sauerkirsche", "Langsam gebraten, bis die Haut knusprig ist."],
        ru: ["Утиная ножка, красная капуста и вишня", "Запекается медленно, до хрустящей кожицы."],
        sk: ["Kačacie stehno, červená kapusta a višňa", "Pečené pomaly, kým kožka nie je chrumkavá."],
        ro: ["Pulpă de rață, varză roșie și vișine", "Coaptă încet, până când pielea devine crocantă."] },
      { naziv: "Punjena paprika", opis: "U sosu od paradajza, uz pire krompir.", cena: 1090, slika: "punjena",
        en: ["Stuffed peppers", "In tomato sauce, with mashed potatoes."], hu: ["Töltött paprika", "Paradicsommártásban, burgonyapürével."],
        de: ["Gefüllte Paprika", "In Tomatensoße, mit Kartoffelpüree."],
        ru: ["Фаршированный перец", "В томатном соусе, с картофельным пюре."],
        sk: ["Plnená paprika", "V paradajkovej omáčke, so zemiakovou kašou."],
        ro: ["Ardei umpluți", "În sos de roșii, cu piure de cartofi."] },
      { naziv: "Smuđ, pire od celera i kopar", opis: "Pečen na koži, sa limunovim puterom.", cena: 1990, slika: "smudj",
        en: ["Zander, celeriac purée and dill", "Pan-fried skin-side down, with lemon butter."], hu: ["Süllő, zellerpüré, kapor", "Bőrén sütve, citromos vajjal."],
        de: ["Zander, Selleriepüree und Dill", "Auf der Haut gebraten, mit Zitronenbutter."],
        ru: ["Судак, пюре из сельдерея и укроп", "Обжарен на коже, с лимонным маслом."],
        sk: ["Zubáč, zelerové pyré a kôpor", "Pečený na koži, s citrónovým maslom."],
        ro: ["Șalău, piure de țelină și mărar", "Prăjit pe piele, cu unt cu lămâie."] },
      { naziv: "Sataraš sa pečenim kozjim sirom", opis: "Paprika i paradajz iz okoline Sombora.", cena: 990, slika: "sataras", bezMesa: true,
        en: ["Pepper and tomato stew with baked goat’s cheese", "Peppers and tomatoes from around Sombor."], hu: ["Lecsó sült kecskesajttal", "Zombor környéki paprikából és paradicsomból."],
        de: ["Letscho mit gebackenem Ziegenkäse", "Paprika und Tomaten aus der Umgebung von Sombor."],
        ru: ["Лечо с запечённым козьим сыром", "Перец и помидоры из окрестностей Сомбора."],
        sk: ["Lečo s pečeným kozím syrom", "Paprika a paradajky z okolia Somboru."],
        ro: ["Lecso cu brânză de capră coaptă", "Ardei și roșii din împrejurimile orașului Sombor."] },
      { naziv: "Biftek „Tri bođoša“", opis: "Dvesta pedeset grama. Sos služimo odvojeno.", cena: 2790, slika: "biftek",
        en: ["Tri bođoša steak", "250 g. The sauce is served separately."], hu: ["Tri bođoša bifsztek", "25 dkg. A mártást külön tálaljuk."],
        de: ["Steak „Tri bođoša“", "250 g. Die Soße servieren wir separat."],
        ru: ["Стейк «Tri bođoša»", "250 г. Соус подаём отдельно."],
        sk: ["Steak „Tri bođoša“", "250 g. Omáčku podávame zvlášť."],
        ro: ["Biftec „Tri bođoša”", "250 g. Sosul se servește separat."] }
    ] },
    { grupa: "Slatko", en: "Desserts", hu: "Desszertek", de: "Süßes", ru: "Десерты", sk: "Sladké", ro: "Desert", jela: [
      { naziv: "Gomboce sa šljivama", opis: "Sa puterom i cimetom, cela šljiva unutra.", cena: 590, slika: "gomboce", bezMesa: true,
        en: ["Plum dumplings", "With butter and cinnamon, a whole plum inside."], hu: ["Szilvás gombóc", "Vajjal és fahéjjal, egész szilvával töltve."],
        de: ["Zwetschgenknödel", "Mit Butter und Zimt, innen eine ganze Zwetschge."],
        ru: ["Кнедлики со сливой", "С маслом и корицей, внутри целая слива."],
        sk: ["Slivkové knedle", "S maslom a škoricou, vnútri celá slivka."],
        ro: ["Găluște cu prune", "Cu unt și scorțișoară, cu o prună întreagă înăuntru."] },
      { naziv: "Rezanci sa makom", opis: "Topli, posuti šećerom u prahu.", cena: 490, slika: "rezanci", bezMesa: true,
        en: ["Poppy seed noodles", "Served warm, dusted with icing sugar."], hu: ["Mákos tészta", "Melegen, porcukorral megszórva."],
        de: ["Mohnnudeln", "Warm, mit Puderzucker bestreut."],
        ru: ["Лапша с маком", "Тёплая, посыпана сахарной пудрой."],
        sk: ["Rezance s makom", "Teplé, posypané práškovým cukrom."],
        ro: ["Tăiței cu mac", "Calzi, presărați cu zahăr pudră."] },
      { naziv: "Krempita", opis: "Pečemo je svakog jutra i služimo dok je ima.", cena: 420, slika: "krempita", bezMesa: true,
        en: ["Custard slice", "Baked every morning and served until it runs out."], hu: ["Krémes", "Minden reggel frissen sütjük, amíg el nem fogy."],
        de: ["Cremeschnitte", "Jeden Morgen frisch gebacken, solange der Vorrat reicht."],
        ru: ["Кремпита", "Печём каждое утро и подаём, пока есть."],
        sk: ["Krémeš", "Pečieme ho každé ráno a podávame, kým sa neminie."],
        ro: ["Cremșnit", "Îl coacem în fiecare dimineață și îl servim cât avem."] }
    ] },
    { grupa: "Piće", en: "Drinks", hu: "Italok", de: "Getränke", ru: "Напитки", sk: "Nápoje", ro: "Băuturi", jela: [
      { naziv: "Vino sa Fruške gore, čaša 0,15 l", cena: 390, slika: "vinocasa", samoUSali: true,
        en: ["Fruška Gora wine, 0.15 l glass"], hu: ["Fruška gora-i bor, 1,5 dl"],
        de: ["Wein von der Fruška Gora, Glas 0,15 l"],
        ru: ["Вино с Фрушка-Горы, бокал 0,15 л"],
        sk: ["Víno z Frušky hory, pohár 0,15 l"],
        ro: ["Vin de la Fruška Gora, pahar 0,15 l"] },
      { naziv: "Vino iz Subotice, flaša 0,75 l", cena: 2200, slika: "vinoflasa", samoUSali: true,
        en: ["Subotica wine, 0.75 l bottle"], hu: ["Szabadkai bor, 0,75 l"],
        de: ["Wein aus Subotica, Flasche 0,75 l"],
        ru: ["Вино из Суботицы, бутылка 0,75 л"],
        sk: ["Víno zo Subotice, fľaša 0,75 l"],
        ro: ["Vin din Subotica, sticlă 0,75 l"] },
      { naziv: "Domaća dunjevača, 0,03 l", cena: 250, slika: "dunjevaca", samoUSali: true,
        en: ["Homemade quince brandy, 0.03 l"], hu: ["Házi birspálinka, 3 cl"],
        de: ["Hausgemachter Quittenbrand, 0,03 l"],
        ru: ["Домашняя айвовая ракия, 0,03 л"],
        sk: ["Domáca dulovica, 0,03 l"],
        ro: ["Rachiu de gutui de casă, 0,03 l"] },
      { naziv: "Točeno pivo, 0,5 l", cena: 350, slika: "pivo", samoUSali: true,
        en: ["Draught beer, 0.5 l"], hu: ["Csapolt sör, 0,5 l"],
        de: ["Bier vom Fass, 0,5 l"],
        ru: ["Разливное пиво, 0,5 л"],
        sk: ["Čapované pivo, 0,5 l"],
        ro: ["Bere la halbă, 0,5 l"] },
      { naziv: "Domaći sok od zove, 0,3 l", cena: 240, slika: "zova",
        en: ["Homemade elderflower drink, 0.3 l"], hu: ["Házi bodzaszörp, 3 dl"],
        de: ["Hausgemachter Holundersaft, 0,3 l"],
        ru: ["Домашний напиток из бузины, 0,3 л"],
        sk: ["Domáca bazová šťava, 0,3 l"],
        ro: ["Socată de casă, 0,3 l"] },
      { naziv: "Domaća limunada, 0,3 l", cena: 290, slika: "limunada",
        en: ["Homemade lemonade, 0.3 l"], hu: ["Házi limonádé, 3 dl"],
        de: ["Hausgemachte Limonade, 0,3 l"],
        ru: ["Домашний лимонад, 0,3 л"],
        sk: ["Domáca limonáda, 0,3 l"],
        ro: ["Limonadă de casă, 0,3 l"] },
      { naziv: "Espreso", cena: 190, slika: "espreso",
        en: ["Espresso"], hu: ["Eszpresszó"],
        de: ["Espresso"],
        ru: ["Эспрессо"],
        sk: ["Espresso"],
        ro: ["Espresso"] }
    ] }
  ]
};
