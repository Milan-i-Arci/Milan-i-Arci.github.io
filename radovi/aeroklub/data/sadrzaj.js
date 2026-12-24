/* =====================================================================
   AEROKLUB „SOMBOR" – SADRŽAJ SAJTA
   ---------------------------------------------------------------------
   Ovo je JEDINI fajl koji treba menjati za redovne mesečne izmene.
   Detaljno uputstvo: UPUTSTVO.md (u glavnom folderu sajta).

   PRAVILA (pročitaj pre izmene):
   1. Tekst se piše između navodnika: "ovako". Ako ti treba navodnik
      unutar teksta, koristi „ovakve" (srpske) navodnike.
   2. Posle svake stavke u listi ide zarez. Posle poslednje ne mora.
   3. Datumi se pišu u obliku "GGGG-MM-DD", npr. "2027-04-17".
   4. Prevodi: polje može biti običan tekst ("...") ili objekat
      { sr: "...", en: "...", hu: "...", pl: "...", de: "..." }.
      Ako prevod fali, sajt prikazuje engleski, pa srpski.
   5. Ćirilicu NE treba pisati – sajt je pravi sam iz latinice.
   6. Posle izmene otvori index.html u pregledaču i proveri.
   ===================================================================== */

window.AKS = {

  /* ------------------------------------------------------------------
     OSNOVNI PODACI I PODEŠAVANJA
     ------------------------------------------------------------------ */
  klub: {
    naziv: "Aeroklub „Sombor”",
    osnovan: 1946,                       // modelarska sekcija, kraj 1946.
    adresa: "Venac vojvode Živojina Mišića 14",
    grad: "25000 Sombor, Srbija",
    telefon: "+381 63 516 611",          // Stevan Janović
    telefonPrikaz: "063/516-611",
    telefon2Prikaz: "025/424-190",       // TODO: potvrditi da je broj aktuelan
    email: "somboraeroklub@gmail.com",
    racun: "325-9500600021460-78 (OTP banka)",
    pib: "",                             // TODO: upisati PIB kad stigne
    maticniBroj: "",                     // TODO: upisati matični broj
    clanarina: 1000,                     // RSD mesečno
    termini: {
      sr: "Modelarska sekcija se sastaje svake subote uveče u sedištu kluba, Venac vojvode Živojina Mišića 14.",
      en: "The aeromodelling section meets every Saturday evening at the club, Venac vojvode Živojina Mišića 14.",
      hu: "A modellező szakosztály minden szombat este a klub székhelyén találkozik: Venac vojvode Živojina Mišića 14.",
      pl: "Sekcja modelarska spotyka się w każdą sobotę wieczorem w siedzibie klubu, Venac vojvode Živojina Mišića 14.",
      de: "Die Modellflugabteilung trifft sich jeden Samstagabend im Vereinssitz, Venac vojvode Živojina Mišića 14."
    },
    drustveneMreze: {                    // upiši pun link, prazno = ne prikazuje se
      facebook: "",
      instagram: "",
      youtube: ""
    },
    // Adresa za slanje prijava (Web3Forms / Formspree). Prazno = prijava
    // se šalje preko e-pošte posetioca. Vidi UPUTSTVO.md, deo „Forma”.
    formaEndpoint: "",
    formaKljuc: "",                      // access_key za Web3Forms
    // Koordinate za prognozu vetra (Sombor)
    lat: 45.7742, lon: 19.1122
  },

  /* ------------------------------------------------------------------
     LJUDI (rukovodstvo i kontakt osobe)
     Prikazuju se samo osobe koje imaju upisano ime. Uloga bez imena
     (predsednik, sekretar) pojavljuje se na sajtu čim upišeš ime.
     ------------------------------------------------------------------ */
  ljudi: [
    { ime: "Stevan Janović",
      uloga: { sr: "Zastupnik kluba · direktor takmičenja", en: "Club representative · contest director", hu: "Klubképviselő · versenyigazgató", pl: "Przedstawiciel klubu · dyrektor zawodów", de: "Vereinsvertreter · Wettbewerbsleiter" },
      opis: { sr: "Takmičar u klasama F1C, F1E i F1N, osvajač ekipnog srebra u F1C na Evropskom prvenstvu 2018.", en: "Competes in F1C, F1E and F1N; F1C team silver medallist at the 2018 European Championships.", hu: "F1C, F1E és F1N versenyző; 2018-as Európa-bajnoki csapatezüst F1C-ben.", pl: "Zawodnik w klasach F1C, F1E i F1N; drużynowe srebro F1C na Mistrzostwach Europy 2018.", de: "Startet in F1C, F1E und F1N; Mannschaftssilber F1C bei der Europameisterschaft 2018." },
      telefon: "063/516-611", email: "somboraeroklub@gmail.com", potvrdjeno: true, foto: "" },
    { ime: "Svetozar Jovin",
      uloga: { sr: "Instruktor modelarske sekcije", en: "Aeromodelling instructor", hu: "Modellező oktató", pl: "Instruktor modelarstwa", de: "Modellbau-Ausbilder" },
      opis: { sr: "Dugogodišnji takmičar u F1C i F1N, učesnik svetskih prvenstava 1995. i 2007.", en: "Long-time F1C and F1N competitor, at the World Championships in 1995 and 2007.", hu: "Régóta versenyez F1C és F1N kategóriában; világbajnoki résztvevő 1995-ben és 2007-ben.", pl: "Wieloletni zawodnik F1C i F1N, uczestnik mistrzostw świata w 1995 i 2007 r.", de: "Langjähriger F1C- und F1N-Pilot, WM-Teilnehmer 1995 und 2007." },
      telefon: "", email: "", potvrdjeno: false, foto: "" },
    { ime: "",
      uloga: { sr: "Predsednik kluba", en: "Club president", hu: "Elnök", pl: "Prezes klubu", de: "Vorsitzender" },
      opis: "", telefon: "", email: "", potvrdjeno: false, foto: "" },
    { ime: "",
      uloga: { sr: "Sekretar kluba", en: "Club secretary", hu: "Titkár", pl: "Sekretarz klubu", de: "Sekretär" },
      opis: "", telefon: "", email: "", potvrdjeno: false, foto: "" }
  ],

  /* ------------------------------------------------------------------
     TAKMIČENJA / DOGAĐAJI
     tip: "hala" | "teren" | "rc" | "ostalo"
     status: "najava" | "okvirno" | "odrzano"
     Za okvirni termin bez tačnog dana stavi datum "GGGG-MM" (npr. "2027-04").
     ------------------------------------------------------------------ */
  takmicenja: [
    { id: "backa-indoor-2027",
      naziv: { sr: "XII Bačka Indoor Open Kup F1N", en: "12th Bačka Indoor Open Cup F1N", hu: "XII. Bácska Indoor Open Kupa F1N", pl: "XII Bačka Indoor Open Cup F1N", de: "XII. Bačka Indoor Open Cup F1N" },
      datum: "2027-04", status: "okvirno", tip: "hala", klase: ["F1N", "F1T"],
      mesto: "Sportska hala „Mostonga”, Apatinski put 80, Sombor",
      opis: { sr: "Okvirni termin po ustaljenom rasporedu (april). Tačan datum i raspis objavljujemo čim budu potvrđeni.", en: "Provisional slot based on the usual schedule (April). Exact date and invitation will be published once confirmed.", hu: "Előzetes időpont a szokásos menetrend alapján (április). A pontos dátumot és a kiírást a megerősítés után közöljük.", pl: "Termin wstępny według zwykłego harmonogramu (kwiecień). Dokładna data i regulamin po potwierdzeniu.", de: "Vorläufiger Termin nach üblichem Plan (April). Genaues Datum und Ausschreibung folgen nach Bestätigung." },
      link: "" },

    { id: "sombor-open-2026",
      naziv: { sr: "4. Sombor Open F1N i F1T + Otvoreno državno prvenstvo Srbije F1N", en: "4th Sombor Open F1N & F1T + Serbian Open National Championship F1N" },
      datum: "2026-12-05", status: "odrzano", tip: "hala", klase: ["F1N", "F1T"],
      mesto: "Sportska hala Ruski Krstur, Rusinska 63",
      opis: { sr: "Revijalno takmičenje u okviru Otvorenog državnog prvenstva Srbije. F1N: 3 runde po 3 leta (09:15–12:15), F1T: 3 runde po 3 leta (13:00–16:30). Bez sportske licence za Sombor Open. Ručak i piće uključeni.", en: "Open event held alongside the Serbian Open National Championship. F1N: 3 rounds of 3 flights (09:15–12:15), F1T: 3 rounds of 3 flights (13:00–16:30). No sporting licence needed for the Sombor Open. Lunch and a drink included." },
      kotizacija: { sr: "Seniori 2.000 RSD (20 €), juniori i žene 1.800 RSD (15 €). Učesnici državnog prvenstva ne plaćaju Sombor Open.", en: "Seniors 2,000 RSD (€20), juniors and women 1,800 RSD (€15). National Championship entrants do not pay for the Sombor Open." },
      link: "https://www.aeroklubsombor.com/index.php?view=article&id=192:raspis-4-sombor-open-f1n-i-f1t-2026&catid=8" },

    { id: "backa-kup-30-2026",
      naziv: { sr: "30. Bačka kup – Otvoreno prvenstvo Vojvodine", en: "30th Bačka Cup – Vojvodina Open Championship", hu: "30. Bácska Kupa – Vajdasági nyílt bajnokság", pl: "30. Puchar Baczki – Otwarte Mistrzostwa Wojwodiny", de: "30. Bačka-Cup – Offene Meisterschaft der Vojvodina" },
      datum: "2026-06-27", status: "odrzano", tip: "teren", klase: ["F1A", "F1B", "F1C", "F1H"],
      mesto: "Modelarski teren „Rančevo”, kod Sombora",
      opis: { sr: "Jubilarno 30. izdanje. 35 takmičara iz Mađarske, Hrvatske, Bosne i Hercegovine i Srbije, uz temperature do 40 °C.", en: "The 30th edition. 35 competitors from Hungary, Croatia, Bosnia and Herzegovina and Serbia, in temperatures up to 40 °C.", hu: "A 30. jubileumi kiadás. 35 versenyző Magyarországról, Horvátországból, Bosznia-Hercegovinából és Szerbiából, 40 °C-os hőségben.", pl: "Jubileuszowa 30. edycja. 35 zawodników z Węgier, Chorwacji, Bośni i Hercegowiny oraz Serbii, przy temperaturze do 40 °C.", de: "Die 30. Ausgabe. 35 Teilnehmer aus Ungarn, Kroatien, Bosnien und Herzegowina und Serbien bei bis zu 40 °C." },
      link: "https://www.zenit.ba/zenicki-modelari-ponovo-briljirali-u-somboru-foto/" },

    { id: "f3l-2026",
      naziv: { sr: "2. Bačka F3L Open Cup", en: "2nd Bačka F3L Open Cup" },
      datum: "2026-05-31", status: "odrzano", tip: "rc", klase: ["F3L"],
      mesto: "Teren Bilić – Rančevo",
      opis: { sr: "14 takmičara iz Srbije, Hrvatske i Švajcarske. Ivan Đeorgijevski (AK Sombor) osvojio je bronzu.", en: "14 competitors from Serbia, Croatia and Switzerland. Ivan Đeorgijevski (AK Sombor) took bronze." },
      link: "https://somborsport.org/index.php/2026/06/02/djeorgijevski-zapazen-na-takmicenjima-u-somboru/" },

    { id: "f3k-2026",
      naziv: { sr: "3. Bačka F3K Open", en: "3rd Bačka F3K Open" },
      datum: "2026-05-30", status: "odrzano", tip: "rc", klase: ["F3K"],
      mesto: "Teren Bilić – Rančevo",
      opis: { sr: "15 takmičara iz Srbije, Hrvatske i Švajcarske, među njima dvojica hrvatskih svetskih prvaka. Ivan Đeorgijevski peti.", en: "15 competitors from Serbia, Croatia and Switzerland, including two Croatian world champions. Ivan Đeorgijevski finished 5th." },
      link: "https://somborsport.org/index.php/2026/06/02/djeorgijevski-zapazen-na-takmicenjima-u-somboru/" },

    { id: "backa-indoor-2026",
      naziv: { sr: "XI Bačka Indoor Open Kup F1N – FAI Svetski kup", en: "11th Bačka Indoor Open Cup F1N – FAI World Cup", hu: "XI. Bácska Indoor Open Kupa F1N – FAI Világkupa", pl: "XI Bačka Indoor Open Cup F1N – Puchar Świata FAI", de: "XI. Bačka Indoor Open Cup F1N – FAI-Weltcup" },
      datum: "2026-04-19", status: "odrzano", tip: "hala", klase: ["F1N", "F1T"],
      mesto: "Sportska hala „Mostonga”, Apatinski put 80, Sombor",
      opis: { sr: "Kolo FAI Svetskog kupa i Otvoreno prvenstvo Vojvodine u F1N i F1N-150. Više od 60 takmičara iz Srbije, Mađarske, Hrvatske, Slovenije i BiH. FAI žiri: D. Orsovai (HUN), A. Šikić (CRO), S. Janović (SRB).", en: "FAI World Cup round and Vojvodina Open Championship in F1N and F1N-150. More than 60 competitors from Serbia, Hungary, Croatia, Slovenia and Bosnia and Herzegovina.", hu: "FAI Világkupa-forduló és Vajdasági nyílt bajnokság F1N és F1N-150 kategóriában. Több mint 60 versenyző Szerbiából, Magyarországról, Horvátországból, Szlovéniából és Bosznia-Hercegovinából.", pl: "Runda Pucharu Świata FAI i Otwarte Mistrzostwa Wojwodiny w F1N i F1N-150. Ponad 60 zawodników z Serbii, Węgier, Chorwacji, Słowenii oraz Bośni i Hercegowiny.", de: "FAI-Weltcuplauf und Offene Meisterschaft der Vojvodina in F1N und F1N-150. Über 60 Teilnehmer aus Serbien, Ungarn, Kroatien, Slowenien sowie Bosnien und Herzegowina." },
      kotizacija: { sr: "25 € (juniori 20 €), uključeni ručak, osveženje i slatkiši.", en: "€25 (juniors €20), lunch, refreshments and sweets included." },
      link: "https://www.aeroklubsombor.com/index.php?view=article&id=191:bilten-za-xi-bačka-indoor-open-kup-f1n-fai-world-cup&catid=8" },

    { id: "backa-kup-29-2025",
      naziv: { sr: "29. Bačka kup – 1. kolo Lige Srbije", en: "29th Bačka Cup – Serbian League round 1" },
      datum: "2025-05-24", status: "odrzano", tip: "teren", klase: ["F1A", "F1B", "F1C", "F1H"],
      mesto: "Sombor",
      opis: { sr: "22 takmičara iz Mađarske, Hrvatske i Srbije, uprkos jakom vetru. U F1C Stevan Janović drugi, Darko Raić treći.", en: "22 competitors from Hungary, Croatia and Serbia despite strong wind. In F1C Stevan Janović 2nd, Darko Raić 3rd." },
      link: "https://somborsport.org/index.php/2025/05/28/sombor-bio-domacin-29-backa-kupa/" }
  ],

  /* ------------------------------------------------------------------
     REZULTATI
     nivo: "SP" (svetsko), "EP" (evropsko), "SK" (FAI svetski kup),
           "MT" (međunarodno), "DP" (državno / savez), "PR" (priznanje)
     ------------------------------------------------------------------ */
  rezultati: [
    { god: 2026, takmicenje: "Državno prvenstvo Srbije F1ABC, Sombor", nivo: "DP", klasa: "F1A", ime: "Darko Raić", plasman: "3.", izvor: "" },
    { god: 2026, takmicenje: "Državno prvenstvo Srbije F1ABC, Sombor", nivo: "DP", klasa: "F1A", ime: "Vladimir Miljuš", plasman: "7.", izvor: "" },
    { god: 2026, takmicenje: "Državno prvenstvo Srbije F1ABC, Sombor – juniori", nivo: "DP", klasa: "F1A", ime: "Filip Hajošević", plasman: "1.", izvor: "" },
    { god: 2026, takmicenje: "Državno prvenstvo Srbije F1ABC, Sombor", nivo: "DP", klasa: "F1B", ime: "Toma Simin", plasman: "3.", izvor: "" },
    { god: 2026, takmicenje: "Državno prvenstvo Srbije F1ABC, Sombor", nivo: "DP", klasa: "F1C", ime: "Darko Raić", plasman: "2.", izvor: "" },
    { god: 2026, takmicenje: "Državno prvenstvo Srbije F1ABC, Sombor", nivo: "DP", klasa: "F1C", ime: "Stevan Janović", plasman: "3.", izvor: "" },
    { god: 2026, takmicenje: "Državno prvenstvo Srbije F1ABC, Sombor", nivo: "DP", klasa: "F1C", ime: "Svetozar Jovin", plasman: "5.", izvor: "" },
    { god: 2026, takmicenje: "Državno prvenstvo Srbije F1ABC, Sombor", nivo: "DP", klasa: "F1C", ime: "Franja Bači", plasman: "6.", izvor: "" },
    { god: 2026, takmicenje: "30. Bačka kup, Sombor – juniori", nivo: "MT", klasa: "F1A", ime: "Filip Hajošević", plasman: "1.", izvor: "" },
    { god: 2026, takmicenje: "30. Bačka kup, Sombor – juniori", nivo: "MT", klasa: "F1A", ime: "Vukašin Bogovac", plasman: "4.", izvor: "" },
    { god: 2026, takmicenje: "30. Bačka kup, Sombor", nivo: "MT", klasa: "F1A", ime: "Filip Hajošević", plasman: "4.", izvor: "" },
    { god: 2026, takmicenje: "30. Bačka kup, Sombor", nivo: "MT", klasa: "F1A", ime: "Vukašin Bogovac", plasman: "7.", izvor: "" },
    { god: 2026, takmicenje: "30. Bačka kup, Sombor", nivo: "MT", klasa: "F1A", ime: "Vladimir Miljuš", plasman: "8.", izvor: "" },
    { god: 2026, takmicenje: "30. Bačka kup, Sombor", nivo: "MT", klasa: "F1B", ime: "Toma Simin", plasman: "5.", izvor: "" },
    { god: 2026, takmicenje: "30. Bačka kup, Sombor", nivo: "MT", klasa: "F1C", ime: "Darko Raić", plasman: "2.", izvor: "" },
    { god: 2026, takmicenje: "30. Bačka kup, Sombor", nivo: "MT", klasa: "F1C", ime: "Svetozar Jovin", plasman: "5.", izvor: "" },
    { god: 2026, takmicenje: "30. Bačka kup, Sombor", nivo: "MT", klasa: "F1C", ime: "Stevan Janović", plasman: "6.", izvor: "" },
    { god: 2026, takmicenje: "30. Bačka kup, Sombor", nivo: "MT", klasa: "F1C", ime: "Franja Bači", plasman: "7.", izvor: "" },
    { god: 2026, takmicenje: "FAI Svetski kup F1C – ukupni poredak (stanje 1. maj 2026)", nivo: "SK", klasa: "F1C", ime: "Darko Raić", plasman: "3.", izvor: "https://www.freeflightnews.org.uk/wcup/WC26/WCP26F1.HTM" },
    { god: 2026, takmicenje: "2. Bačka F3L Open Cup, Sombor", nivo: "MT", klasa: "F3L", ime: "Ivan Đeorgijevski", plasman: "3.", izvor: "https://somborsport.org/index.php/2026/06/02/djeorgijevski-zapazen-na-takmicenjima-u-somboru/" },
    { god: 2026, takmicenje: "2. Bačka F3L Open Cup, Sombor", nivo: "MT", klasa: "F3L", ime: "Lazo Đeorgijevski", plasman: "13.", izvor: "" },
    { god: 2026, takmicenje: "3. Bačka F3K Open, Sombor", nivo: "MT", klasa: "F3K", ime: "Ivan Đeorgijevski", plasman: "5.", izvor: "" },
    { god: 2025, takmicenje: "29. Bačka kup, Sombor", nivo: "MT", klasa: "F1C", ime: "Stevan Janović", plasman: "2.", izvor: "https://somborsport.org/index.php/2025/05/28/sombor-bio-domacin-29-backa-kupa/" },
    { god: 2025, takmicenje: "29. Bačka kup, Sombor", nivo: "MT", klasa: "F1C", ime: "Darko Raić", plasman: "3.", izvor: "" },
    { god: 2022, takmicenje: "Priznanja VSS – najbolji junior u modelarstvu, plaketa „Zlatni orao”", nivo: "PR", klasa: "—", ime: "Stefan Nastasić", plasman: "1.", izvor: "" },
    { god: 2022, takmicenje: "Priznanja VSS – seniori, modelarstvo", nivo: "PR", klasa: "—", ime: "Darko Raić", plasman: "2.", izvor: "" },
    { god: 2020, takmicenje: "11. Međunarodni Indoor Open kup, Nova Pazova", nivo: "MT", klasa: "F1N-150", ime: "Stevan Janović", plasman: "1.", izvor: "" },
    { god: 2020, takmicenje: "11. Međunarodni Indoor Open kup, Nova Pazova", nivo: "MT", klasa: "F1N-150", ime: "Svetozar Jovin", plasman: "3.", izvor: "" },
    { god: 2020, takmicenje: "11. Međunarodni Indoor Open kup, Nova Pazova", nivo: "MT", klasa: "F1N", ime: "Stevan Janović", plasman: "3.", izvor: "" },
    { god: 2020, takmicenje: "13. Međunarodni Indoor Open, Darda (HR)", nivo: "MT", klasa: "Indoor", ime: "Svetozar Jovin", plasman: "3.", izvor: "" },
    { god: 2019, takmicenje: "Državno prvenstvo Srbije", nivo: "DP", klasa: "F1N", ime: "Stefan Nastasić", plasman: "1.", izvor: "" },
    { god: 2019, takmicenje: "Liga Srbije – ukupno, juniori", nivo: "DP", klasa: "—", ime: "Stefan Nastasić", plasman: "1.", izvor: "" },
    { god: 2019, takmicenje: "Liga Srbije – ukupno, juniori", nivo: "DP", klasa: "—", ime: "Ivona Živković", plasman: "2.", izvor: "" },
    { god: 2018, takmicenje: "Evropsko prvenstvo, Szentes (HU) – ekipno", nivo: "EP", klasa: "F1C", ime: "Stevan Janović (sa B. Bijelićem i Ž. Kovačkim)", plasman: "2.", izvor: "https://www.rts.rs/lat/vesti/srbija-danas/3215227/srpski-vazduhoplovni-modelari---prvaci-evrope.html" },
    { god: 2018, takmicenje: "Sezona 2018 – seniori", nivo: "DP", klasa: "F1C", ime: "Stevan Janović", plasman: "1.", izvor: "https://somborsport.org/index.php/2018/12/06/izvanredni-uspesi-somborskih-vazduhoplovnih-sportista/" },
    { god: 2018, takmicenje: "Sezona 2018 – juniori", nivo: "DP", klasa: "F1H", ime: "Stefan Nastasić", plasman: "1.", izvor: "" },
    { god: 2018, takmicenje: "Sezona 2018 – juniori", nivo: "DP", klasa: "F1H", ime: "Vladimir Volić", plasman: "2.", izvor: "" },
    { god: 2018, takmicenje: "Open Indoor kup, Valpovo (HR) – juniori", nivo: "MT", klasa: "F1N-150", ime: "Ivona Živković", plasman: "1.", izvor: "" },
    { god: 2018, takmicenje: "Državno prvenstvo – rally, vremenska tačnost", nivo: "DP", klasa: "Motorno", ime: "Nenad Stanojlović i Nenad Stojanović", plasman: "3.", izvor: "" },
    { god: 2018, takmicenje: "Otvoreno prvenstvo Osijeka – padobranstvo, žene, tačnost 1.000 m", nivo: "MT", klasa: "Padobranstvo", ime: "Ina Ditel", plasman: "1.", izvor: "" },
    { god: 2018, takmicenje: "Otvoreno prvenstvo Osijeka – padobranstvo, ekipno (9 ekipa)", nivo: "MT", klasa: "Padobranstvo", ime: "Ekipa AK Sombor", plasman: "2.", izvor: "" },
    { god: 2012, takmicenje: "Evropsko prvenstvo, Rumunija", nivo: "EP", klasa: "F1E", ime: "Stevan Janović", plasman: "4.", izvor: "" },
    { god: 2011, takmicenje: "Evropsko prvenstvo za juniore, Slovenija – ekipno", nivo: "EP", klasa: "F1B", ime: "Nikola Đorđević", plasman: "1.", izvor: "" },
    { god: 2011, takmicenje: "Evropsko prvenstvo za juniore, Slovenija", nivo: "EP", klasa: "F1B", ime: "Nikola Đorđević", plasman: "5.", izvor: "" },
    { god: 2011, takmicenje: "Priznanja VSS – najbolji u figurativnim skokovima, „Zlatni orao”", nivo: "PR", klasa: "Padobranstvo", ime: "Slobodan Terzić", plasman: "1.", izvor: "" },
    { god: 2009, takmicenje: "Svetsko prvenstvo, Hrvatska", nivo: "SP", klasa: "F1A", ime: "Nikola Đorđević", plasman: "31.", izvor: "" },
    { god: 2009, takmicenje: "Svetsko prvenstvo, Hrvatska", nivo: "SP", klasa: "F1C", ime: "Stevan Janović", plasman: "53.", izvor: "" },
    { god: 2008, takmicenje: "Evropsko prvenstvo, Rhön (DE)", nivo: "EP", klasa: "F1E", ime: "Stevan Janović", plasman: "31.", izvor: "" },
    { god: 2008, takmicenje: "Evropsko prvenstvo, Bugarska", nivo: "EP", klasa: "F1C", ime: "Stevan Janović", plasman: "55.", izvor: "" },
    { god: 2007, takmicenje: "Svetsko prvenstvo, Odesa (UA)", nivo: "SP", klasa: "F1C", ime: "Stevan Janović", plasman: "65.", izvor: "" },
    { god: 2007, takmicenje: "Svetsko prvenstvo, Odesa (UA)", nivo: "SP", klasa: "F1C", ime: "Svetozar Jovin", plasman: "70.", izvor: "" },
    { god: 1995, takmicenje: "Svetsko prvenstvo, Dömsöd (HU)", nivo: "SP", klasa: "F1C", ime: "Svetozar Jovin", plasman: "37.", izvor: "" },
    { god: 1990, takmicenje: "Juniorsko prvenstvo, Prijedor – figurativni skokovi", nivo: "DP", klasa: "Padobranstvo", ime: "Robert Matarić", plasman: "2.", izvor: "" },
    { god: 1989, takmicenje: "Juniorsko prvenstvo, Osijek – figurativni skokovi", nivo: "DP", klasa: "Padobranstvo", ime: "Robert Matarić", plasman: "1.", izvor: "" }
  ],

  /* ------------------------------------------------------------------
     VESTI (najnovija ide prva – redosled nije bitan, sajt sortira)
     ------------------------------------------------------------------ */
  vesti: [
    { datum: "2026-06-28", kategorija: "rezultat",
      naslov: { sr: "Filip Hajošević juniorski prvak Srbije, Somborcima pet medalja", en: "Filip Hajošević is Serbian junior champion, five medals for Sombor" },
      tekst: { sr: "Dan posle Bačka kupa, na terenu Bilić – Rančevo održano je i Državno prvenstvo Srbije u klasama F1A, F1B i F1C. Filip Hajošević postao je juniorski državni prvak u jedrilicama, gde je Darko Raić osvojio bronzu u generalnom plasmanu. Toma Simin bio je treći u gumenjacima, a među motornim modelima Raić je uzeo srebro, Stevan Janović bronzu, dok su Svetozar Jovin i Franja Bači zauzeli peto i šesto mesto. Dan ranije, na Bačka kupu, Hajošević je pobedio među juniorima, a Raić bio drugi u F1C. Prema pisanju Somborskih novina.", en: "The day after the Bačka Cup, the Bilić – Rančevo field hosted the Serbian National Championship in F1A, F1B and F1C. Filip Hajošević became junior national champion in gliders, where Darko Raić took overall bronze. Toma Simin was third in rubber-powered models, and in the power class Raić won silver and Stevan Janović bronze, with Svetozar Jovin fifth and Franja Bači sixth. A day earlier, at the Bačka Cup, Hajošević won the junior ranking and Raić was second in F1C. As reported by Somborske novine." } },
    { datum: "2026-06-27", kategorija: "takmicenje",
      naslov: { sr: "Jubilarni 30. Bačka kup na Rančevu", en: "Jubilee 30th Bačka Cup at Rančevo", hu: "Jubileumi 30. Bácska Kupa Rančevón", pl: "Jubileuszowy 30. Puchar Baczki w Rančevie", de: "Jubiläums-Bačka-Cup Nr. 30 in Rančevo" },
      tekst: { sr: "Na modelarskom terenu „Rančevo” kod Sombora održan je 30. međunarodni Bačka kup, ujedno Otvoreno prvenstvo Vojvodine u klasama F1A, F1B, F1C i F1H. Nastupilo je 35 takmičara iz Mađarske, Hrvatske, Bosne i Hercegovine i Srbije, a takmičilo se po vrućini do 40 °C. Organizatori su bili Vazduhoplovni savez Srbije, Vazduhoplovni savez Vojvodine i Aeroklub Sombor.", en: "The 30th international Bačka Cup, also the Vojvodina Open Championship in F1A, F1B, F1C and F1H, was held at the Rančevo flying field near Sombor. 35 competitors from Hungary, Croatia, Bosnia and Herzegovina and Serbia flew in heat of up to 40 °C. Organised by the Aeronautical Association of Serbia, the Aeronautical Association of Vojvodina and Aeroklub Sombor." } },
    { datum: "2026-06-02", kategorija: "rezultat",
      naslov: { sr: "Ivan Đeorgijevski bronzani na Bačka F3L Open kupu", en: "Bronze for Ivan Đeorgijevski at the Bačka F3L Open Cup", hu: "Bronz Ivan Đeorgijevskinek a Bácska F3L Open Kupán", pl: "Brąz Ivana Đeorgijevskiego w Bačka F3L Open Cup", de: "Bronze für Ivan Đeorgijevski beim Bačka F3L Open Cup" },
      tekst: { sr: "Krajem maja na terenu Bilić – Rančevo održana su dva takmičenja RC jedrilica. Na 3. Bačka F3K Openu (15 takmičara iz Srbije, Hrvatske i Švajcarske) Ivan Đeorgijevski bio je peti, a dan kasnije na 2. Bačka F3L Open kupu osvojio je bronzu. Lazo Đeorgijevski zauzeo je 13. mesto.", en: "Two RC glider contests were held at the Bilić – Rančevo field in late May. At the 3rd Bačka F3K Open (15 pilots from Serbia, Croatia and Switzerland) Ivan Đeorgijevski finished 5th, and the next day he took bronze at the 2nd Bačka F3L Open Cup. Lazo Đeorgijevski was 13th." } },
    { datum: "2026-04-19", kategorija: "takmicenje",
      naslov: { sr: "Više od 60 takmičara na XI Bačka Indoor Open kupu", en: "60+ competitors at the 11th Bačka Indoor Open Cup", hu: "Több mint 60 versenyző a XI. Bácska Indoor Open Kupán", pl: "Ponad 60 zawodników na XI Bačka Indoor Open Cup", de: "Über 60 Teilnehmer beim XI. Bačka Indoor Open Cup" },
      tekst: { sr: "Hala „Mostonga” bila je domaćin kola FAI Svetskog kupa u klasi F1N i Otvorenog prvenstva Vojvodine u F1N i F1N-150. Nastupilo je više od 60 takmičara iz Srbije, Mađarske, Hrvatske, Slovenije i Bosne i Hercegovine.", en: "The Mostonga hall hosted an FAI World Cup round in F1N and the Vojvodina Open Championship in F1N and F1N-150, with more than 60 competitors from Serbia, Hungary, Croatia, Slovenia and Bosnia and Herzegovina." } },
    { datum: "2025-05-28", kategorija: "rezultat",
      naslov: { sr: "29. Bačka kup: Janović i Raić na postolju u F1C", en: "29th Bačka Cup: Janović and Raić on the F1C podium" },
      tekst: { sr: "Prvo kolo Lige Srbije u klasama F1A, F1B, F1C i F1H okupilo je 22 takmičara iz Mađarske, Hrvatske i Srbije. Uprkos jakom vetru odleteno je šest serija. U F1C Stevan Janović bio je drugi, a Darko Raić treći.", en: "Round one of the Serbian League in F1A, F1B, F1C and F1H brought together 22 competitors from Hungary, Croatia and Serbia. Six rounds were flown despite strong wind. In F1C Stevan Janović was 2nd and Darko Raić 3rd." } },
    { datum: "2022-02-24", kategorija: "priznanje",
      naslov: { sr: "Stefan Nastasić dobitnik „Zlatnog orla”", en: "Stefan Nastasić wins the Golden Eagle" },
      tekst: { sr: "Na svečanosti Vazduhoplovnog saveza Srbije u Domu vazduhoplovaca u Beogradu, Stefan Nastasić primio je plaketu „Zlatni orao” kao najbolji junior u vazduhoplovnom modelarstvu. Darko Raić zauzeo je drugo mesto među seniorima.", en: "At the Aeronautical Association of Serbia ceremony in Belgrade, Stefan Nastasić received the Golden Eagle plaque as the best junior in aeromodelling. Darko Raić was second among seniors." } },
    { datum: "2018-07-30", kategorija: "rezultat",
      naslov: { sr: "Evropsko prvenstvo: ekipno srebro u F1C za Stevana Janovića", en: "European Championships: F1C team silver for Stevan Janović" },
      tekst: { sr: "Na Evropskom prvenstvu u slobodnom letu u Mađarskoj (195 takmičara iz 27 zemalja) reprezentacija Srbije bila je najuspešnija. Stevan Janović je sa Brankom Bijelićem i Živom Kovačkim osvojio ekipno srebro u klasi F1C, šest poena iza Ukrajine.", en: "At the Free Flight European Championships in Hungary (195 competitors from 27 countries) Serbia was the most successful team. Stevan Janović, with Branko Bijelić and Živa Kovački, won F1C team silver, six points behind Ukraine." } }
  ],

  /* ------------------------------------------------------------------
     DOKUMENTI
     kategorija: "akta" | "takmicenja" | "pravila" | "obrasci"
     url: putanja do fajla u folderu dokumenti/ ili pun link.
     Prazan url = prikazuje se „uskoro”.
     ------------------------------------------------------------------ */
  dokumenti: [
    { naziv: "Statut Aerokluba „Sombor” (2016)", kategorija: "akta", tip: "PDF", datum: "2016-10-16",
      url: "https://www.aeroklubsombor.com/DOCS/StatutAeroklubaSombor.pdf" },  // posle prelaska: "dokumenti/StatutAeroklubaSombor.pdf"
    { naziv: "Raspis: 4. Sombor Open F1N i F1T 2026", kategorija: "takmicenja", tip: "WEB", datum: "",
      url: "https://www.aeroklubsombor.com/index.php?view=article&id=192:raspis-4-sombor-open-f1n-i-f1t-2026&catid=8" },
    { naziv: "Bilten: XI Bačka Indoor Open Kup F1N – FAI World Cup 2026", kategorija: "takmicenja", tip: "WEB", datum: "",
      url: "https://www.aeroklubsombor.com/index.php?view=article&id=191:bilten-za-xi-bačka-indoor-open-kup-f1n-fai-world-cup&catid=8" },
    { naziv: "FAI Sporting Code, Section 4, Volume F1 – Free Flight (2026)", kategorija: "pravila", tip: "PDF", datum: "",
      url: "https://cia.fai.org/sites/default/files/document/file/SC4_volume_CIAM_F1_FreeFlight_2026.pdf" },
    { naziv: "Direktorat civilnog vazduhoplovstva – propisi (dronovi i bespilotni vazduhoplovi)", kategorija: "pravila", tip: "WEB", datum: "",
      url: "https://cad.gov.rs/" },
    { naziv: "Pristupnica za članstvo", kategorija: "obrasci", tip: "PDF", datum: "", url: "" },
    { naziv: "Pravilnik o članarini", kategorija: "akta", tip: "PDF", datum: "", url: "" },
    { naziv: "Saglasnost roditelja za maloletne članove", kategorija: "obrasci", tip: "PDF", datum: "", url: "" },
    { naziv: "Kalendar takmičenja 2027", kategorija: "takmicenja", tip: "PDF", datum: "", url: "" }
  ],

  /* ------------------------------------------------------------------
     GALERIJA
     Fotografije stavi u folder assets/img/galerija/ i dodaj red:
     { slika: "assets/img/galerija/ime.jpg", kategorija: "modelari", opis: "..." }
     kategorija: "modelari" | "jedrilicari" | "padobranci" | "piloti" | "takmicenja"
     ------------------------------------------------------------------ */
  galerija: [
    // Dok je ova lista prazna, sajt prikazuje ilustrativne fotografije ispod.
  ],
  galerijaIlustracije: [                 // Unsplash; nestaju čim gore dodaš prvu pravu sliku
    { slika: "assets/img/foto/radionica.webp", opis: { sr: "Radni sto modelara", en: "A modeller's workbench", hu: "Modellező munkaasztal", pl: "Stół modelarza", de: "Werkbank eines Modellbauers" } },
    { slika: "assets/img/foto/rc.webp", opis: { sr: "RC jedrilica u letu", en: "RC glider in flight", hu: "RC vitorlázó repülés közben", pl: "Szybowiec RC w locie", de: "RC-Segler im Flug" } },
    { slika: "assets/img/foto/teren.webp", opis: { sr: "Na putu do starta", en: "On the way to the launch", hu: "Útban a starthoz", pl: "W drodze na start", de: "Auf dem Weg zum Start" } },
    { slika: "assets/img/foto/gradnja.webp", opis: { sr: "Gradnja od letvica", en: "Building from strip wood", hu: "Építés lécekből", pl: "Budowa z listewek", de: "Bauen aus Leisten" } },
    { slika: "assets/img/foto/start.webp", opis: { sr: "Lansiranje iz ruke", en: "Hand launch", hu: "Kézi indítás", pl: "Start z ręki", de: "Handstart" } }
  ],
  galerijaAlbumi: [
    { naziv: { sr: "Modelari", en: "Aeromodellers", hu: "Modellezők", pl: "Modelarze", de: "Modellflieger" }, url: "https://drive.google.com/drive/folders/1Kp1-bOaOBWq5ccFOd4gmdNNX05U8BOUr" },
    { naziv: { sr: "Jedriličari", en: "Glider pilots", hu: "Vitorlázók", pl: "Szybownicy", de: "Segelflieger" }, url: "https://drive.google.com/drive/folders/1kHR63i6P-Gib8ctNSmWGC6dlOwQCky3O" },
    { naziv: { sr: "Padobranci", en: "Parachutists", hu: "Ejtőernyősök", pl: "Spadochroniarze", de: "Fallschirmspringer" }, url: "https://drive.google.com/drive/folders/1VTtxoeBSdUZnGmC9BDrtbolcbZwSo_iZ" },
    { naziv: { sr: "Piloti", en: "Pilots", hu: "Pilóták", pl: "Piloci", de: "Piloten" }, url: "https://drive.google.com/drive/folders/1XplSF6_ElZZ--4I28SZm58E-hmk6srE_" }
  ],

  /* ------------------------------------------------------------------
     ISTORIJA (vremenska linija)
     visina: 0–1, koliko visoko ide kriva (0 = na zemlji, 1 = najviše)
     prekid: true -> kriva pre te godine silazi na zemlju
     era: "pocetak" (1946–1969) | "obnova" (1970–1998) | "novo" (1999–danas)
     ------------------------------------------------------------------ */
  istorija: [
    { god: "1946", visina: 0.06, era: "pocetak", t: {
      sr: "Krajem godine pri Narodnoj tehnici u Somboru osnovana je modelarska sekcija, koju vodi ing. Branko Mijić. Odatle sve počinje.",
      en: "At the end of the year an aeromodelling section is founded within Narodna tehnika in Sombor, led by engineer Branko Mijić. This is where it all begins.",
      hu: "Az év végén a zombori Narodna tehnika keretében megalakul a modellező szakosztály Branko Mijić mérnök vezetésével. Itt kezdődik minden.",
      pl: "Pod koniec roku przy Narodnej tehnice w Somborze powstaje sekcja modelarska prowadzona przez inż. Branka Mijicia. Tu wszystko się zaczyna.",
      de: "Ende des Jahres entsteht bei der Narodna tehnika in Sombor eine Modellflugabteilung unter Leitung von Ing. Branko Mijić. Hier beginnt alles." } },
    { god: "1947", visina: 0.2, era: "pocetak", t: {
      sr: "U novembru na Jarošu poleće prva jedrilica, „Vrabac”. Prvi let izvodi Slobodan Ilkić.",
      en: "In November the first glider, the “Vrabac” (Sparrow), takes off at Jaroš. Slobodan Ilkić makes the first flight.",
      hu: "Novemberben Jarošon felszáll az első vitorlázó, a „Vrabac” (Veréb). Az első repülést Slobodan Ilkić hajtja végre.",
      pl: "W listopadzie na Jarošu startuje pierwszy szybowiec „Vrabac” (Wróbel). Pierwszy lot wykonuje Slobodan Ilkić.",
      de: "Im November hebt in Jaroš das erste Segelflugzeug ab, der „Vrabac“ (Spatz). Den ersten Flug macht Slobodan Ilkić." } },
    { god: "1948", visina: 0.34, era: "pocetak", t: {
      sr: "Osnovan je aeroklub „Mlada krila” i stiže prvi motorni avion, Polikarpov PO-2.",
      en: "Aero club “Mlada krila” (Young Wings) is founded and the first powered aircraft, a Polikarpov Po-2, arrives.",
      hu: "Megalakul a „Mlada krila” (Ifjú szárnyak) aeroklub, és megérkezik az első motoros repülőgép, egy Polikarpov Po-2.",
      pl: "Powstaje aeroklub „Mlada krila” (Młode skrzydła) i przybywa pierwszy samolot silnikowy, Polikarpow Po-2.",
      de: "Der Aeroklub „Mlada krila“ (Junge Flügel) wird gegründet, das erste Motorflugzeug, eine Polikarpow Po-2, trifft ein." } },
    { god: "1949", visina: 0.46, era: "pocetak", t: {
      sr: "Prvi padobranski skok i prvi jedriličarski kurs na dvosedu „Roda”. Pokreću se padobranska i pilotska sekcija.",
      en: "First parachute jump and first gliding course on the two-seat “Roda”. Parachuting and pilot sections start.",
      hu: "Első ejtőernyős ugrás és első vitorlázórepülő-tanfolyam a kétüléses „Roda” géppel. Elindul az ejtőernyős és a pilóta szakosztály.",
      pl: "Pierwszy skok spadochronowy i pierwszy kurs szybowcowy na dwumiejscowym „Roda”. Startują sekcje spadochronowa i pilotażowa.",
      de: "Erster Fallschirmsprung und erster Segelflugkurs auf dem Doppelsitzer „Roda“. Fallschirm- und Pilotensektion starten." } },
    { god: "1956", visina: 0.6, era: "pocetak", t: {
      sr: "Mladi član Srđan Pelagić osvaja jednu od deset prvih nagrada na međunarodnom konkursu o letu na Mesec (1.750 radova iz više od 20 zemalja).",
      en: "Young member Srđan Pelagić wins one of ten first prizes in an international essay contest on flying to the Moon (1,750 entries from 20+ countries).",
      hu: "A fiatal Srđan Pelagić elnyeri a tíz első díj egyikét egy nemzetközi, Holdra utazásról szóló pályázaton (1750 pályamű, több mint 20 ország).",
      pl: "Młody członek Srđan Pelagić zdobywa jedną z dziesięciu pierwszych nagród w międzynarodowym konkursie o locie na Księżyc (1750 prac z ponad 20 krajów).",
      de: "Das junge Mitglied Srđan Pelagić gewinnt einen von zehn ersten Preisen eines internationalen Aufsatzwettbewerbs über den Flug zum Mond (1.750 Beiträge aus über 20 Ländern)." } },
    { god: "1959", visina: 0.64, era: "pocetak", t: {
      sr: "Školska sekcija kao saveznu nagradu osvaja školski avion Aero-3.",
      en: "The school section wins an Aero-3 trainer aircraft as a federal prize.",
      hu: "Az iskolai szakosztály szövetségi díjként egy Aero-3 kiképző repülőgépet nyer.",
      pl: "Sekcja szkolna zdobywa jako nagrodę federalną samolot szkolny Aero-3.",
      de: "Die Schulsektion gewinnt als Bundespreis ein Schulflugzeug Aero-3." } },
    { god: "1964", visina: 0.8, era: "pocetak", t: {
      sr: "Raketni modelari iz Sombora na „Zvezdanoj olimpijadi” u Beogradu lansiraju raketu do oko 2.000 m.",
      en: "Sombor's rocket modellers launch a rocket to about 2,000 m at the “Star Olympiad” in Belgrade.",
      hu: "A zombori rakétamodellezők a belgrádi „Csillagolimpián” körülbelül 2000 méterig juttatnak fel egy rakétát.",
      pl: "Rakietowi modelarze z Somboru wystrzeliwują rakietę na około 2000 m podczas „Gwiezdnej olimpiady” w Belgradzie.",
      de: "Somborer Raketenmodellbauer schießen bei der „Sternenolympiade“ in Belgrad eine Rakete auf etwa 2.000 m." } },
    { god: "1967", visina: 0.74, era: "pocetak", t: {
      sr: "Srđan Pelagić drugi u Poljskoj u klasi raketoplana i postavlja jugoslovenski rekord u trajanju leta.",
      en: "Srđan Pelagić takes second place in Poland in the rocket-glider class and sets a Yugoslav flight-duration record.",
      hu: "Srđan Pelagić második Lengyelországban rakétás vitorlázó kategóriában, és jugoszláv időtartamrekordot állít fel.",
      pl: "Srđan Pelagić zajmuje drugie miejsce w Polsce w klasie rakietoplanów i ustanawia jugosłowiański rekord długości lotu.",
      de: "Srđan Pelagić wird in Polen Zweiter in der Raketengleiter-Klasse und stellt einen jugoslawischen Flugdauerrekord auf." } },
    { god: "1970", visina: 0.14, prekid: true, era: "obnova", t: {
      sr: "Posle gašenja 1969, 21. maja osnovana je „Vazduhoplovna organizacija 21. maj” Sombor. Predsednik Tomaž Baraga, sekretar Andrija Šil.",
      en: "After closure in 1969, “Aviation Organisation 21 May” Sombor is founded on 21 May. President Tomaž Baraga, secretary Andrija Šil.",
      hu: "Az 1969-es megszűnés után május 21-én megalakul a zombori „Május 21. Repülőszervezet”. Elnök Tomaž Baraga, titkár Andrija Šil.",
      pl: "Po likwidacji w 1969 r., 21 maja powstaje „Organizacja Lotnicza 21 Maja” Sombor. Prezes Tomaž Baraga, sekretarz Andrija Šil.",
      de: "Nach der Auflösung 1969 wird am 21. Mai die „Luftfahrtorganisation 21. Mai“ Sombor gegründet. Vorsitz Tomaž Baraga, Sekretär Andrija Šil." } },
    { god: "1977–1992", visina: 0.8, era: "obnova", t: {
      sr: "Klub je pokrajinski centar za osnovnu obuku pilota Vojvodine – obučeno je oko 110 pilota.",
      en: "The club serves as Vojvodina's centre for basic pilot training – about 110 pilots are trained.",
      hu: "A klub Vajdaság alapfokú pilótaképző központja – mintegy 110 pilótát képeznek ki.",
      pl: "Klub jest wojewódzkim ośrodkiem podstawowego szkolenia pilotów Wojwodiny – wyszkolono około 110 pilotów.",
      de: "Der Verein ist das Grundschulungszentrum für Piloten der Vojvodina – rund 110 Piloten werden ausgebildet." } },
    { god: "1981–1982", visina: 0.92, era: "obnova", t: {
      sr: "Stižu dva nova aviona UTVA-75 (YU-DGU i YU-DJT), a 1982. iz Poljske i PZL Wilga 35A.",
      en: "Two new UTVA-75 aircraft arrive (YU-DGU and YU-DJT), and in 1982 a PZL Wilga 35A from Poland.",
      hu: "Két új UTVA-75 érkezik (YU-DGU és YU-DJT), 1982-ben pedig egy PZL Wilga 35A Lengyelországból.",
      pl: "Przybywają dwa nowe samoloty UTVA-75 (YU-DGU i YU-DJT), a w 1982 r. PZL Wilga 35A z Polski.",
      de: "Zwei neue UTVA-75 kommen (YU-DGU und YU-DJT), 1982 dazu eine PZL Wilga 35A aus Polen." } },
    { god: "1995", visina: 0.72, era: "obnova", t: {
      sr: "Svetozar Jovin nastupa na Svetskom prvenstvu u Dömsödu (Mađarska) u klasi F1C.",
      en: "Svetozar Jovin competes at the World Championships in Dömsöd (Hungary) in F1C.",
      hu: "Svetozar Jovin F1C kategóriában indul a dömsödi világbajnokságon.",
      pl: "Svetozar Jovin startuje w mistrzostwach świata w Dömsöd (Węgry) w klasie F1C.",
      de: "Svetozar Jovin startet bei der Weltmeisterschaft in Dömsöd (Ungarn) in F1C." } },
    { god: "1998", visina: 0.62, era: "obnova", t: {
      sr: "13. novembra klub je registrovan pod današnjim imenom – Aeroklub „Sombor”.",
      en: "On 13 November the club is registered under its present name – Aeroklub “Sombor”.",
      hu: "November 13-án a klubot mai nevén jegyzik be – Aeroklub „Sombor”.",
      pl: "13 listopada klub zostaje zarejestrowany pod obecną nazwą – Aeroklub „Sombor”.",
      de: "Am 13. November wird der Verein unter seinem heutigen Namen eingetragen – Aeroklub „Sombor“." } },
    { god: "1999", visina: 0.1, era: "novo", t: {
      sr: "U bombardovanju su u hangaru uništeni Wilga YU-DGW i UTVA-75 YU-DJT. Klub ostaje bez aviona, ali ne i bez volje.",
      en: "The Wilga YU-DGW and UTVA-75 YU-DJT are destroyed in their hangar during the bombing. The club loses its aircraft, but not its spirit.",
      hu: "A bombázásban a hangárban megsemmisül a Wilga YU-DGW és az UTVA-75 YU-DJT. A klub repülőgép nélkül marad, de a lelkesedése megmarad.",
      pl: "Podczas bombardowania w hangarze zniszczone zostają Wilga YU-DGW i UTVA-75 YU-DJT. Klub traci samoloty, ale nie zapał.",
      de: "Bei der Bombardierung werden die Wilga YU-DGW und die UTVA-75 YU-DJT im Hangar zerstört. Der Verein verliert seine Flugzeuge, nicht aber seinen Mut." } },
    { god: "2000–2002", visina: 0.34, era: "novo", t: {
      sr: "Novi dom na aerodromu Stapar, UTVA-75 YU-DFM od Vazduhoplovnog saveza i novi hangar sa dva aneksa.",
      en: "A new home at Stapar airfield, a UTVA-75 (YU-DFM) from the national federation and a new hangar with two annexes.",
      hu: "Új otthon a sztapári repülőtéren, egy UTVA-75 (YU-DFM) a szövetségtől és új hangár két melléképülettel.",
      pl: "Nowy dom na lotnisku Stapar, UTVA-75 (YU-DFM) od związku i nowy hangar z dwoma aneksami.",
      de: "Ein neues Zuhause auf dem Flugplatz Stapar, eine UTVA-75 (YU-DFM) vom Verband und ein neuer Hangar mit zwei Anbauten." } },
    { god: "2011", visina: 0.74, era: "novo", t: {
      sr: "Nikola Đorđević donosi ekipno zlato sa Evropskog prvenstva za juniore u Sloveniji (F1B). Slobodan Terzić dobija „Zlatnog orla”.",
      en: "Nikola Đorđević brings home team gold from the Junior European Championships in Slovenia (F1B). Slobodan Terzić receives the Golden Eagle.",
      hu: "Nikola Đorđević csapataranyat hoz a szlovéniai ifjúsági Európa-bajnokságról (F1B). Slobodan Terzić megkapja az „Aranysas” díjat.",
      pl: "Nikola Đorđević przywozi drużynowe złoto z Mistrzostw Europy Juniorów w Słowenii (F1B). Slobodan Terzić otrzymuje „Złotego Orła”.",
      de: "Nikola Đorđević holt Mannschaftsgold bei der Junioren-EM in Slowenien (F1B). Slobodan Terzić erhält den „Goldenen Adler“." } },
    { god: "2012", visina: 0.68, era: "novo", t: {
      sr: "Stevan Janović četvrti na Evropskom prvenstvu u Rumuniji (F1E). Posle prodaje Stapara, član kluba gradi novi ultralaki teren.",
      en: "Stevan Janović finishes 4th at the European Championships in Romania (F1E). After Stapar is sold, a member builds a new ultralight strip.",
      hu: "Stevan Janović negyedik a romániai Európa-bajnokságon (F1E). Sztapár eladása után egy klubtag új ultrakönnyű pályát épít.",
      pl: "Stevan Janović czwarty na Mistrzostwach Europy w Rumunii (F1E). Po sprzedaży Staparu członek klubu buduje nowe lądowisko UL.",
      de: "Stevan Janović wird Vierter bei der EM in Rumänien (F1E). Nach dem Verkauf von Stapar baut ein Mitglied eine neue UL-Piste." } },
    { god: "2018", visina: 0.88, era: "novo", t: {
      sr: "Evropsko prvenstvo u Mađarskoj: Srbija najbolja reprezentacija, Stevan Janović ekipno srebro u F1C.",
      en: "European Championships in Hungary: Serbia is the best team, Stevan Janović wins F1C team silver.",
      hu: "Európa-bajnokság Magyarországon: Szerbia a legjobb válogatott, Stevan Janović csapatezüstöt nyer F1C-ben.",
      pl: "Mistrzostwa Europy na Węgrzech: Serbia najlepszą drużyną, Stevan Janović ze srebrem drużynowym w F1C.",
      de: "Europameisterschaft in Ungarn: Serbien ist bestes Team, Stevan Janović holt Mannschaftssilber in F1C." } },
    { god: "2022", visina: 0.8, era: "novo", t: {
      sr: "Stefan Nastasić dobija plaketu „Zlatni orao” kao najbolji junior u vazduhoplovnom modelarstvu Srbije.",
      en: "Stefan Nastasić receives the Golden Eagle plaque as Serbia's best junior aeromodeller.",
      hu: "Stefan Nastasić megkapja az „Aranysas” plakettet mint Szerbia legjobb ifjúsági modellezője.",
      pl: "Stefan Nastasić otrzymuje plakietę „Złoty Orzeł” jako najlepszy junior modelarstwa w Serbii.",
      de: "Stefan Nastasić erhält die Plakette „Goldener Adler“ als bester Junior im Modellflug Serbiens." } },
    { god: "2026", visina: 0.97, era: "novo", t: {
      sr: "80 godina od prve modelarske sekcije. Jubilarni 30. Bačka kup, XI Bačka Indoor kao kolo FAI Svetskog kupa i 4. Sombor Open.",
      en: "80 years since the first aeromodelling section. The 30th Bačka Cup, the 11th Bačka Indoor as an FAI World Cup round, and the 4th Sombor Open.",
      hu: "80 év az első modellező szakosztály óta. A 30. Bácska Kupa, a XI. Bácska Indoor FAI Világkupa-fordulóként és a 4. Sombor Open.",
      pl: "80 lat od pierwszej sekcji modelarskiej. 30. Puchar Baczki, XI Bačka Indoor jako runda Pucharu Świata FAI i 4. Sombor Open.",
      de: "80 Jahre seit der ersten Modellflugabteilung. Der 30. Bačka-Cup, der XI. Bačka Indoor als FAI-Weltcuplauf und der 4. Sombor Open." } }
  ]
};
