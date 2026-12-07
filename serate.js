/*
  SERATE — Jamaika Music Bar
  Prese dai post Instagram @jamaikamusicbar e @radiojmb.
  Per aggiungere una serata copia un blocco { ... } e cambia i campi.

  - data: "AAAA-MM-GG"
  - titolo, format ("JMB Selectors", "RADIO JMB", "Evento speciale"...), genere, testo
  - orario: facoltativo, es. "dalle 22:00"
  - link: post Instagram della serata (facoltativo)
  - diretta: solo per RADIO JMB, orario dello stream su Mixcloud Live,
    es. diretta: { inizio: "21:00", fine: "00:30" }. Se manca vale l'orario in config.js
  - grafica: la locandina della serata in assets/serate/, meglio se 16:9 (1920×1080).
    Nome file: AAAA-MM-GG-nome.jpg. Se la grafica è verticale il sito la mette
    comunque in una cornice 16:9 con lo sfondo sfocato.

  Cosa succede da solo, in base alla data:
  - home, elenco "Serate in programma": da oggi in avanti;
  - home, gallery delle locandine: le serate in arrivo + quelle dei 14 giorni passati;
  - dopo 14 giorni la locandina esce dalla gallery e finisce in FOTO → "Serate passate".
*/
window.SERATE = [
  {
    data: "2026-11-07",
    titolo: "DJ Double S",
    format: "JMB Selectors",
    genere: "Hip hop, turntablism",
    testo: "Rino Costante, uno dei DJ e turntablist che hanno fatto la storia dell'hip hop italiano. Piatti, scratch e classici.",
    link: "https://www.instagram.com/jamaikamusicbar/p/DedfhjHgnpg/"
  },
  {
    data: "2026-11-12",
    titolo: "Gabriele Goduti",
    format: "RADIO JMB",
    genere: "Electro, minimal, house",
    diretta: { inizio: "20:30", fine: "01:00" },
    testo: "Secondo appuntamento di RADIO JMB. Torinese, classe 2002, passato dai club della città e dal Futur Festival: groove ipnotici e set costruiti sulla sala.",
    link: "https://www.instagram.com/radiojmb/p/DfPzyurDu2B/"
  },
  {
    data: "2026-11-13",
    titolo: "Big W",
    format: "JMB Selectors",
    genere: "Hip hop, funk",
    testo: "Wojtek Kowalewski: disc jockey, attivista, insegnante. Uno che la cultura hip hop la vive e la insegna da sempre.",
    link: "https://www.instagram.com/jamaikamusicbar/p/DedWs6HgpPr/"
  },
  {
    data: "2026-11-14",
    titolo: "DJ OSS",
    format: "JMB Selectors",
    genere: "Urban, open format",
    testo: "Dagli anni '80 al reggaeton, passando per house, dancehall, moombahton e shatta. Si balla dall'inizio alla fine.",
    grafica: "assets/serate/2026-11-14-dj-oss.jpg"
  },
  {
    data: "2026-11-19",
    titolo: "West Coast Party",
    format: "Evento speciale",
    genere: "G-funk, West Coast",
    orario: "fuori dalle 18 alle 23, dentro fino alle 2",
    testo: "Ospiti i Sa Razza da Iglesias con il nuovo album Islanders Veri: meet & greet, firma copie e ascolto. Fuori: auto custom con Garage Models e Street Racer Turin, food truck e contest cosplay.",
    link: "https://www.instagram.com/jamaikamusicbar/p/DfPxpIVjeE-/"
  },
  {
    data: "2026-11-21",
    titolo: "DJ OSS",
    format: "JMB Selectors",
    genere: "Urban, open format",
    testo: "Dagli anni '80 al reggaeton, passando per house, dancehall, moombahton e shatta. Si balla dall'inizio alla fine.",
    link: "https://www.instagram.com/jamaikamusicbar/p/DfSmLOcAggz/"
  },
  {
    data: "2026-11-27",
    titolo: "DJ Threenotes",
    format: "JMB Selectors",
    genere: "Open hip hop, threestyles",
    orario: "dalle 22:00",
    testo: "Groove da club tra elettronica, funk e ritmi moderni, con le radici ben piantate nell'hip hop.",
    grafica: "assets/serate/2026-11-27-dj-threenotes.jpg"
  },
  {
    data: "2026-12-04",
    titolo: "DJ YNOTGG",
    format: "JMB Selectors",
    genere: "Urban house, elettronica",
    testo: "Dopo anni passati sul dancefloor, Whynotgigi passa dietro la consolle: tech house, elettronica e un pizzico di hip hop, quando i bpm cominciano a salire.",
    grafica: "assets/serate/2026-12-04-ynotgg.jpg",
    link: "https://www.instagram.com/p/DgiRJOZgpf1/"
  },
  {
    data: "2026-12-10",
    titolo: "Ayman",
    format: "RADIO JMB",
    genere: "Deep house, dub techno",
    diretta: { inizio: "20:30", fine: "01:00" },
    testo: "Quarto incontro di RADIO JMB. Fondatore del collettivo Nox Soundsystem e dell'etichetta New Basics Records: deep house calda e dub techno ipnotica, sub-bass e niente compromessi.",
    grafica: "assets/serate/2026-12-10-radio-jmb-ayman.jpg",
    link: "https://www.instagram.com/p/DgYDWiJCDdv/"
  },
  {
    data: "2026-12-11",
    titolo: "Dat Shot: Mene & Kuma",
    format: "JMB Selectors",
    genere: "Reggae, dancehall",
    testo: "Dat Shot in consolle con Mene & Kuma: doppio set reggae e dancehall per il venerdì del Jamaika.",
    grafica: "assets/serate/2026-12-11-dat-shot-mene-kuma.jpg"
  },
  {
    data: "2026-12-12",
    titolo: "DJ Double S",
    format: "JMB Selectors",
    genere: "Hip hop, black music, power funk",
    testo: "Torna Rino Costante, turntablist che ha fatto la storia dell'hip hop italiano. Hip hop, black music e funk pesante.",
    grafica: "assets/serate/2026-12-12-dj-double-s.jpg",
    link: "https://www.instagram.com/p/DgYT-v9gowN/"
  },
  {
    data: "2026-12-20",
    titolo: "DSU Christmas Dinner",
    format: "Evento speciale",
    genere: "DJ set by DJ Donka",
    orario: "dalle 19:30",
    testo: "La cena di Natale di DS University al Jamaika, con il DJ set di DJ Donka.",
    grafica: "assets/serate/2026-12-20-dsu-christmas-dinner.jpg",
    link: "https://www.instagram.com/p/Dge2b_egJBN/"
  }
];
