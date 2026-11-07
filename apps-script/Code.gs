/**
 * JAMAIKA MUSIC BAR — raccolta prenotazioni e iscritti newsletter
 *
 * Salva tutto in un Foglio Google con due schede:
 *   "Prenotazioni"  e  "Newsletter"
 * Manda il codice sconto per email a chi si iscrive
 * e un avviso a NOTIFICA_A per ogni nuova prenotazione.
 *
 * Installazione: vedi README.md, sezione "Salvare prenotazioni e iscritti".
 */

const NOTIFICA_A = "info@jamaikamusicbar.com"; // chi riceve l'avviso delle prenotazioni
const NOME_LOCALE = "Jamaika Music Bar";

function doPost(e) {
  const p = (e && e.parameter) || {};
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (p.tipo === "prenotazione") salvaPrenotazione_(p);
    else if (p.tipo === "newsletter") salvaIscritto_(p);
    else return risposta_({ ok: false, errore: "tipo sconosciuto" });
    return risposta_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function salvaPrenotazione_(p) {
  const sh = scheda_("Prenotazioni",
    ["Ricevuta il", "Giorno", "Ora", "Persone", "Serata", "Nome", "Cellulare", "Note", "Stato"]);
  sh.appendRow([new Date(), pulisci_(p.data), pulisci_(p.ora), pulisci_(p.persone), pulisci_(p.serata),
    pulisci_(p.nome), pulisci_(p.telefono), pulisci_(p.note), "Da confermare"]);
  MailApp.sendEmail({
    to: NOTIFICA_A,
    subject: "Nuova prenotazione: " + p.nome + " · " + p.data + " " + p.ora + " · " + p.persone + " pers.",
    body: "Giorno: " + p.data + "\nOra: " + p.ora + "\nPersone: " + p.persone +
      (p.serata ? "\nSerata: " + p.serata : "") + "\nNome: " + p.nome + "\nCellulare: " + p.telefono +
      (p.note ? "\nNote: " + p.note : "") +
      "\n\nRispondi su WhatsApp: https://wa.me/" + String(p.telefono || "").replace(/\D/g, "").replace(/^(?!39)/, "39")
  });
}

function salvaIscritto_(p) {
  const sh = scheda_("Newsletter",
    ["Iscritto il", "Nome", "Email", "Cellulare", "Codice sconto", "Usato il", "Consenso"]);
  const email = pulisci_(p.email).toLowerCase();
  // se l'email è già iscritta non creiamo un secondo codice
  const righe = sh.getDataRange().getValues();
  for (let i = 1; i < righe.length; i++) {
    if (String(righe[i][2]).toLowerCase() === email) {
      inviaCodice_(email, righe[i][1], righe[i][4]);
      return;
    }
  }
  sh.appendRow([new Date(), pulisci_(p.nome), email, pulisci_(p.telefono), pulisci_(p.codice), "", "sì, dal sito"]);
  inviaCodice_(email, p.nome, p.codice);
}

function inviaCodice_(email, nome, codice) {
  MailApp.sendEmail({
    to: email,
    name: NOME_LOCALE,
    subject: "Il tuo 20% al Jamaika: " + codice,
    htmlBody:
      "<p>Ciao " + nome + ",</p>" +
      "<p>ecco il tuo codice: <b style='font-size:22px'>" + codice + "</b></p>" +
      "<p>Vale il 20% di sconto la prima volta che vieni al Jamaika in compagnia (basta anche un solo amico). " +
      "Mostralo in cassa prima di pagare.</p>" +
      "<p>Viale Aldo Moro 8, Pianezza (TO) · WhatsApp 371 380 7368</p>" +
      "<p style='color:#888;font-size:12px'>Per cancellarti rispondi a questa email con \"cancellami\".</p>"
  });
}

function scheda_(nome, intestazioni) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(nome);
  if (!sh) {
    sh = ss.insertSheet(nome);
    sh.appendRow(intestazioni);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, intestazioni.length).setFontWeight("bold");
  }
  return sh;
}

function pulisci_(v) {
  // evita che un testo inizi con = + - @ e venga letto come formula
  const s = String(v == null ? "" : v).slice(0, 500).trim();
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function risposta_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
