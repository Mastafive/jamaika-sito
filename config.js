/* CONFIGURAZIONE DEL SITO JMB
   endpoint: URL della Web App di Google Apps Script (vedi apps-script/Code.gs e README).
   Finché è vuoto:
   - le prenotazioni passano solo da WhatsApp;
   - i codici sconto vengono mostrati ma NON controllati contro i doppioni (solo anteprima);
   - il modulo del video di compleanno non può caricare i file. */
window.JMB_CONFIG = {
  endpoint: "",
  whatsapp: "393713807368",
  telefono: "011 966 1892",
  /* RADIO JMB in diretta su Mixcloud Live.
     diretta: "auto" = si accende da sola durante le serate RADIO JMB di serate.js
              true   = forza "In diretta ora" (ricordarsi di rimettere "auto" dopo)
              false  = sempre fuori onda
     inizio/fine: orario predefinito della diretta se la serata non lo indica */
  radio: {
    diretta: "auto",
    inizio: "20:30",
    fine: "01:00"
  },
  /* link diretti alle pagine del Jamaika sulle app di delivery (incollare quelli veri) */
  delivery: {
    glovo: "",
    deliveroo: "",
    justeat: ""
  }
};
