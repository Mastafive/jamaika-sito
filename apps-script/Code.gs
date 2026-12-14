/**
 * JAMAIKA MUSIC BAR — backend del sito (Google Apps Script)
 *
 * Cosa fa:
 *  - Prenotazioni      → scheda "Prenotazioni" + email di avviso a NOTIFICA_A
 *  - Newsletter        → scheda "Newsletter", genera il codice sconto 20% e lo manda per email.
 *                        Se email o cellulare risultano già iscritti, NON genera un nuovo codice.
 *  - Video compleanno  → cartella su Drive per ogni festa con foto/video + info.txt,
 *                        riga nella scheda "Video compleanni" + email di avviso.
 *
 * Installazione: vedi README.md, sezione "Attivare il backend".
 */

const NOTIFICA_A = "info@jamaikamusicbar.com";       // chi riceve gli avvisi
const NOME_LOCALE = "Jamaika Music Bar";
const CARTELLA_VIDEO = "JMB - Video compleanni";      // cartella Drive (creata se non esiste)
const CONSENSO_ = "sì, dal sito (informativa del 14/12/2026)";

/* Tempi di conservazione scritti nell'informativa privacy (privacy.html) */
const GIORNI_NOTE = 7;          // note della prenotazione (allergie) cancellate 7 giorni dopo la serata
const MESI_PRENOTAZIONI = 12;   // righe di prenotazione cancellate dopo 12 mesi
const GIORNI_VIDEO = 30;        // cartelle dei video compleanno nel cestino 30 giorni dopo la festa

function doPost(e) {
  let p = {};
  try {
    p = e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : (e.parameter || {});
  } catch (err) {
    p = e.parameter || {};
  }
  try {
    switch (p.tipo) {
      case "prenotazione": return risposta_(conLock_(() => salvaPrenotazione_(p)));
      case "newsletter":   return risposta_(conLock_(() => salvaIscritto_(p)));
      case "video_inizio": return risposta_(videoInizio_(p));
      case "video_file":   return risposta_(videoFile_(p));
      case "video_fine":   return risposta_(videoFine_(p));
      default:             return risposta_({ ok: false, errore: "tipo sconosciuto" });
    }
  } catch (err) {
    return risposta_({ ok: false, errore: String(err && err.message || err) });
  }
}

function doGet() {
  return risposta_({ ok: true, servizio: "JMB sito" });
}

/* ---------------- PRENOTAZIONI ---------------- */

function salvaPrenotazione_(p) {
  const sh = scheda_("Prenotazioni",
    ["Ricevuta il", "Giorno", "Ora", "Persone", "Serata", "Occasione", "Playlist torta", "Torta portata da loro",
     "Nome", "Cellulare", "Note", "Stato"]);
  sh.appendRow([new Date(), pulisci_(p.data), pulisci_(p.ora), pulisci_(p.persone), pulisci_(p.serata),
    pulisci_(p.occasione), pulisci_(p.playlist), pulisci_(p.torta), pulisci_(p.nome), pulisci_(p.telefono),
    pulisci_(p.note), "Da confermare"]);
  MailApp.sendEmail({
    to: NOTIFICA_A,
    subject: "Nuova prenotazione: " + p.nome + " · " + p.data + " " + p.ora + " · " + p.persone + " pers." +
      (p.occasione ? " · " + p.occasione : ""),
    body: "Giorno: " + p.data + "\nOra: " + p.ora + "\nPersone: " + p.persone +
      (p.serata ? "\nSerata: " + p.serata : "") +
      (p.occasione ? "\nOccasione: " + p.occasione : "") +
      (p.playlist ? "\nPlaylist per la torta: " + p.playlist : "") +
      (p.torta ? "\nLa torta la portano loro" : "") +
      "\nNome: " + p.nome + "\nCellulare: " + p.telefono +
      (p.note ? "\nNote: " + p.note : "") +
      "\n\nRispondi su WhatsApp: https://wa.me/" + telefonoWa_(p.telefono)
  });
  return { ok: true };
}

/* ---------------- NEWSLETTER + SCONTO ---------------- */

function salvaIscritto_(p) {
  const nome = pulisci_(p.nome);
  const email = String(p.email || "").trim().toLowerCase();
  const tel = String(p.telefono || "").trim();
  if (!nome || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || normTel_(tel).length < 9) {
    return { ok: false, errore: "dati mancanti" };
  }
  const sh = scheda_("Newsletter",
    ["Iscritto il", "Nome", "Email", "Cellulare", "Codice sconto", "Usato il", "Consenso", "Chiave email", "Chiave cellulare"]);
  const kEmail = normEmail_(email), kTel = normTel_(tel);

  // stessa email (anche scritta diversa: maiuscole, punti o +alias Gmail) o stesso cellulare → niente nuovo sconto
  const righe = sh.getDataRange().getValues();
  for (let i = 1; i < righe.length; i++) {
    const e2 = String(righe[i][7] || normEmail_(righe[i][2]));
    const t2 = String(righe[i][8] || normTel_(righe[i][3]));
    if ((e2 && e2 === kEmail) || (t2 && t2 === kTel)) {
      sh.appendRow([new Date(), nome, email, "'" + tel, "NEGATO: già iscritto (riga " + (i + 1) + ")", "", CONSENSO_, kEmail, "'" + kTel]);
      return { ok: true, duplicato: true };
    }
  }

  const codice = nuovoCodice_(righe);
  sh.appendRow([new Date(), nome, email, "'" + tel, codice, "", CONSENSO_, kEmail, "'" + kTel]);
  MailApp.sendEmail({
    to: email,
    name: NOME_LOCALE,
    subject: "Il tuo 20% al Jamaika: " + codice,
    htmlBody:
      "<p>Ciao " + nome + ",</p>" +
      "<p>ecco il tuo codice: <b style='font-size:22px'>" + codice + "</b></p>" +
      "<p>Vale il 20% di sconto una sola volta, la prima volta che vieni al Jamaika in compagnia " +
      "(basta anche un solo amico). Mostralo in cassa prima di pagare.</p>" +
      "<p>Via Aldo Moro 8, Pianezza (TO) · WhatsApp 371 380 7368</p>" +
      "<p style='color:#888;font-size:12px'>Ricevi questa email perché ti sei iscritto alla newsletter sul sito del Jamaika. " +
      "Per cancellarti rispondi \"cancellami\" o scrivi a " + NOTIFICA_A + ". Informativa: https://mastafive.github.io/jamaika-sito/privacy.html<br>" +
      "MAS S.r.l. · Via Vela 42, 10128 Torino · P.IVA 11336420010</p>"
  });
  return { ok: true, duplicato: false, codice: codice };
}

function nuovoCodice_(righe) {
  const usati = {};
  righe.forEach(r => usati[r[4]] = true);
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let c;
  do {
    c = "JMB20-";
    for (let i = 0; i < 5; i++) c += a.charAt(Math.floor(Math.random() * a.length));
  } while (usati[c]);
  return c;
}

function normEmail_(v) {
  let e = String(v || "").trim().toLowerCase();
  const at = e.lastIndexOf("@");
  if (at < 1) return e;
  let u = e.slice(0, at), d = e.slice(at + 1);
  if (d === "googlemail.com") d = "gmail.com";
  u = u.split("+")[0];
  if (d === "gmail.com") u = u.replace(/\./g, "");
  return u + "@" + d;
}

function normTel_(v) {
  let t = String(v || "").replace(/\D/g, "");
  t = t.replace(/^0039/, "").replace(/^39(?=3\d{8,9}$)/, "");
  return t.slice(-10);
}

/* ---------------- VIDEO DI COMPLEANNO ---------------- */

function cartellaVideo_() {
  const it = DriveApp.getFoldersByName(CARTELLA_VIDEO);
  return it.hasNext() ? it.next() : DriveApp.createFolder(CARTELLA_VIDEO);
}

function videoInizio_(p) {
  if (!p.festeggiato || !p.data || !p.organizzatore || !p.telefono) return { ok: false, errore: "dati mancanti" };
  const nomeCartella = pulisci_(p.data) + " · " + pulisci_(p.festeggiato) + " (" + pulisci_(p.organizzatore) + ")";
  const cartella = cartellaVideo_().createFolder(nomeCartella);
  const token = Utilities.getUuid();
  cartella.setDescription("token:" + token);
  const info = [
    "VIDEO DI COMPLEANNO — " + NOME_LOCALE,
    "",
    "Festeggiato: " + p.festeggiato + (p.anni ? " (" + p.anni + " anni)" : ""),
    "Giorno della festa: " + p.data,
    "Organizza: " + p.organizzatore + " · " + p.telefono + (p.email ? " · " + p.email : ""),
    "",
    "Soprannomi: " + (p.soprannomi || "-"),
    "Tono del video: " + (p.tono || "-"),
    "Canzone: " + (p.canzone || "-"),
    "",
    "Frasi e dediche:", (p.dediche || "-"),
    "",
    "Aneddoti e passioni:", (p.aneddoti || "-"),
    "",
    "Altro da sapere:", (p.note || "-"),
    "",
    "Consenso persone nelle foto: sì",
    "Pubblicabile sui social del Jamaika: " + (p.social === "sì" ? "sì" : "no"),
    "",
    "Ricevuto il: " + new Date()
  ].join("\n");
  cartella.createFile("info.txt", info, MimeType.PLAIN_TEXT);
  return { ok: true, id: cartella.getId(), token: token };
}

function cartellaConToken_(p) {
  const c = DriveApp.getFolderById(p.id);
  if (c.getDescription() !== "token:" + p.token) throw new Error("token non valido");
  return c;
}

function videoFile_(p) {
  const c = cartellaConToken_(p);
  const nome = String(p.nome || "file").replace(/[\\/:*?"<>|]/g, "_").slice(0, 120);
  const mime = /^(image|video)\//.test(p.mime) ? p.mime : "application/octet-stream";
  c.createFile(Utilities.newBlob(Utilities.base64Decode(p.dati), mime, nome));
  return { ok: true };
}

function videoFine_(p) {
  const c = cartellaConToken_(p);
  const info = c.getFilesByName("info.txt");
  const testo = info.hasNext() ? info.next().getBlob().getDataAsString() : "";
  const riga = (re) => { const m = testo.match(re); return m ? m[1].trim() : ""; };
  const sh = scheda_("Video compleanni",
    ["Ricevuto il", "Giorno festa", "Festeggiato", "Organizza", "Cellulare", "File", "Cartella", "Stato"]);
  sh.appendRow([new Date(), riga(/Giorno della festa: (.*)/), riga(/Festeggiato: (.*)/), riga(/Organizza: ([^·]*)/),
    riga(/Organizza: [^·]*· ([^·\n]*)/), p.totale, c.getUrl(), "Da montare"]);
  c.setDescription("completato");
  MailApp.sendEmail({
    to: NOTIFICA_A,
    subject: "Video compleanno: " + riga(/Festeggiato: (.*)/) + " · festa " + riga(/Giorno della festa: (.*)/),
    body: testo + "\n\nFile ricevuti: " + p.totale + "\nCartella: " + c.getUrl()
  });
  return { ok: true };
}

/* ---------------- UTILITÀ ---------------- */

function conLock_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try { return fn(); } finally { lock.releaseLock(); }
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
  const s = String(v == null ? "" : v).slice(0, 2000).trim();
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function telefonoWa_(t) {
  const n = normTel_(t);
  return n.length === 10 && n[0] === "3" ? "39" + n : n;
}

function risposta_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}


/* ---------------- PULIZIA AUTOMATICA (tempi di conservazione) ----------------
 * Esegui una volta installaPulizia() dall'editor: crea un attivatore che gira ogni notte. */

function installaPulizia() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === "pulizia").forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("pulizia").timeBased().everyDays(1).atHour(5).create();
}

function pulizia() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const oggi = new Date();
  const sh = ss.getSheetByName("Prenotazioni");
  if (sh && sh.getLastRow() > 1) {
    const v = sh.getDataRange().getValues();
    for (let i = v.length - 1; i >= 1; i--) {
      const ricevuta = new Date(v[i][0]);
      const giorno = new Date(String(v[i][1]));
      if (!isNaN(ricevuta) && (oggi - ricevuta) > MESI_PRENOTAZIONI * 30.5 * 864e5) { sh.deleteRow(i + 1); continue; }
      if (!isNaN(giorno) && (oggi - giorno) > GIORNI_NOTE * 864e5 && v[i][10]) sh.getRange(i + 1, 11).setValue("");
    }
  }
  const it = cartellaVideo_().getFolders();
  while (it.hasNext()) {
    const c = it.next();
    const m = c.getName().match(/^(\d{4}-\d{2}-\d{2})/);
    const festa = m ? new Date(m[1]) : c.getDateCreated();
    if ((oggi - festa) > GIORNI_VIDEO * 864e5) c.setTrashed(true);
  }
}
