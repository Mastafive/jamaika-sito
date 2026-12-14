# Sito Jamaika Music Bar

Sito statico del Jamaika Music Bar (Via Aldo Moro 8, Pianezza). Niente da installare.

## Cosa c'è dentro

| File | A cosa serve |
| --- | --- |
| `index.html` | Home: serate, sconto 20%, prenotazione tavoli, cosa trovi, orari, privacy |
| `video-compleanno.html` | Modulo per mandare foto, video e info per il video di auguri (non indicizzato) |
| `serate.js` | **Il calendario delle serate.** Il file da aggiornare ogni settimana |
| `config.js` | Indirizzo del backend, numero WhatsApp, link Glovo / Deliveroo / Just Eat |
| `assets/stile.css` | Stile comune alle pagine |
| `assets/` | Logo cercopiteco (SVG nero e bianco, PNG, originale), favicon |
| `apps-script/Code.gs` | Backend su Google: prenotazioni, iscritti, codici sconto, upload foto |

## Aggiornare le serate

Apri `serate.js` su GitHub (matita "Edit"), copia un blocco `{ ... }`, cambia data, titolo e testo, poi "Commit changes". Le serate passate spariscono da sole.

## Link delle app di delivery

In `config.js`, dentro `delivery`, incolla i link delle pagine del Jamaika su Glovo, Deliveroo e Just Eat. Finché sono vuoti, i link portano alla home delle app.

## Attivare il backend (10 minuti, una volta sola)

Serve per salvare prenotazioni e iscritti, controllare i doppioni dello sconto e ricevere le foto dei video di compleanno.

1. Con l'account del locale crea un Foglio Google nuovo, chiamalo "Sito JMB".
2. Menu **Estensioni → Apps Script**. Cancella il contenuto e incolla tutto `apps-script/Code.gs`. Salva.
3. **Esegui il deployment → Nuovo deployment → Tipo: App web**. "Esegui come: Me", "Chi ha accesso: Chiunque". Autorizza (chiede Fogli, Drive e Gmail).
4. Copia l'URL che finisce con `/exec` e incollalo in `config.js` al posto di `endpoint: ""`. Commit.

Dopo ogni modifica a `Code.gs`: **Esegui il deployment → Gestisci deployment → modifica → Nuova versione**, altrimenti resta attiva la vecchia.

### Cosa succede poi

- **Prenotazioni**: scheda "Prenotazioni" (con occasione, playlist per la torta, torta portata da loro) + email a info@jamaikamusicbar.com.
- **Newsletter e sconto**: scheda "Newsletter". Il codice lo genera il backend e arriva per email. Se l'email (anche scritta diversa: maiuscole, punti o `+alias` di Gmail) **o** il cellulare risultano già iscritti, il codice non viene dato: il sito risponde "risulti già iscritto" e nel foglio resta una riga "NEGATO". Quando un cliente usa il codice, scrivi la data in "Usato il".
- **Video di compleanno**: su Drive nasce la cartella "JMB - Video compleanni", con una sottocartella per ogni festa (foto numerate nell'ordine scelto + `info.txt`). Riga nella scheda "Video compleanni" ed email di avviso. Foto ridimensionate a 2200 px dal browser; video fino a 30 MB l'uno, massimo 40 file.

Finché `endpoint` è vuoto: le prenotazioni passano solo da WhatsApp, il codice sconto viene mostrato senza controllo doppioni (va bene solo come anteprima) e il modulo video rimanda a WhatsApp.

## Pubblicare online

Repo privato: GitHub Pages lo pubblica solo con GitHub Pro. Alternative gratuite: rendere il repo pubblico e attivare **Settings → Pages → Branch: main / root**, oppure collegarlo a Netlify o Cloudflare Pages. Poi si punta `jamaikamusicbar.com` lì.

## Obblighi di legge (aggiornato il 14/12/2026)

- Dati societari di MAS S.r.l. nel fondo di ogni pagina (sede legale, REA, capitale, PEC).
- `privacy.html`, `cookie.html`, `accessibilita.html`: se cambiano servizi, tempi o fornitori, aggiornarle insieme.
- Banner cookie in `assets/comune.js`: Metricool e player Mixcloud partono solo con il consenso. Un nuovo servizio esterno va aggiunto lì e nella cookie policy.
- Font serviti da `assets/font/` (niente Google Fonts).
- DJ POINT SHOP: vetrina, il venditore è Music Life. Niente prezzi barrati né percentuali di sconto (art. 17-bis Codice del consumo).
- Backend: dopo l'attivazione, eseguire una volta `installaPulizia()` nell'editor di Apps Script (cancella note, prenotazioni e video secondo i tempi dell'informativa).
