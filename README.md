# Sito Jamaika Music Bar

Sito a pagina unica del Jamaika Music Bar (Viale Aldo Moro 8, Pianezza). Niente da installare: sono file statici.

## Cosa c'è dentro

| File | A cosa serve |
| --- | --- |
| `index.html` | Il sito: hero con logo, serate, sconto 20%, prenotazione, cosa trovi, orari, privacy |
| `serate.js` | **Il calendario delle serate.** È l'unico file da toccare ogni settimana |
| `assets/` | Logo cercopiteco (SVG vettoriale nero e bianco, PNG, originale), favicon |
| `apps-script/Code.gs` | Script per salvare prenotazioni e iscritti su un Foglio Google |

## Aggiornare le serate

Apri `serate.js` su GitHub (matita "Edit"), copia un blocco `{ ... }`, cambia data, titolo e testo, poi "Commit changes". Le serate passate spariscono da sole dalla home, quindi non serve cancellarle.

## Salvare prenotazioni e iscritti (5 minuti, una volta sola)

Senza questo passaggio il sito funziona lo stesso: le prenotazioni arrivano su WhatsApp e il codice sconto viene mostrato, ma gli iscritti non vengono salvati da nessuna parte.

1. Con l'account del locale crea un Foglio Google nuovo, chiamalo "Sito JMB".
2. Menu **Estensioni → Apps Script**. Cancella il contenuto e incolla tutto `apps-script/Code.gs`. Salva.
3. **Esegui il deployment → Nuovo deployment → Tipo: App web**. "Esegui come: Me", "Chi ha accesso: Chiunque". Autorizza.
4. Copia l'URL che finisce con `/exec`.
5. In `index.html` cerca `endpoint: ""` e incolla l'URL tra le virgolette. Commit.

Da quel momento: ogni prenotazione finisce nella scheda "Prenotazioni" e arriva un'email a info@jamaikamusicbar.com; ogni iscritto finisce in "Newsletter" e riceve il codice per email. Quando un cliente usa il codice, scrivi la data nella colonna "Usato il".

## Pubblicare online

Il repository è privato: GitHub Pages su repo privato richiede GitHub Pro. Alternative gratuite:

- rendere il repo pubblico e attivare **Settings → Pages → Branch: main / root**;
- oppure collegare il repo a Netlify o Cloudflare Pages (gratis anche da repo privato).

Poi si punta il dominio `jamaikamusicbar.com` al servizio scelto.
