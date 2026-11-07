/*
  SERATE IN PROGRAMMA — Jamaika Music Bar
  Prese dai post Instagram @jamaikamusicbar e @radiojmb.
  Per aggiungere una serata copia un blocco { ... } e cambia i campi.
  - data: "AAAA-MM-GG" (le serate passate spariscono da sole dalla home)
  - orario: facoltativo, es. "dalle 22:00"
  - format: "JMB Selectors", "RADIO JMB", "Evento speciale"...
  - genere: facoltativo
  - link: post Instagram della serata (facoltativo)
  - diretta: solo per RADIO JMB, orario dello stream su Mixcloud Live,
    es. diretta: { inizio: "21:00", fine: "00:30" }. Se manca vale l'orario in config.js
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
  }
];
