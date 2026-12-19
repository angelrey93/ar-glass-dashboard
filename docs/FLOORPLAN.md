# Planimetria visuale / Visual floor plan

## Italiano

### 1. Configura la mappa
- Nuova dashboard: procedura guidata → **Funzioni → Planimetria**.
- Dashboard AR Glass già creata: **Impostazioni → Funzioni → Planimetria**, oppure modifica la card **Planimetria** sulla Home con la matita di Home Assistant.
- Se il configuratore trova una card non univoca o non gestita, usa l'editor della card Home. Non è necessario ricreare la dashboard.

### 2. Aggiungi le immagini

1. Scegli un file nel campo **Giorno**. Il caricamento usa l'API di Home Assistant, non servizi AR Glass. Formati accettati: PNG, JPEG/JPG e GIF, massimo 9 MB per file (limite prudenziale).
2. Se vuoi, carica **Notte (facoltativa)**: usa la stessa inquadratura e proporzioni della mappa diurna. La mappa notturna viene usata quando `sun.sun` è sotto l'orizzonte; senza mappa notturna resta quella diurna.
3. Per immagini già disponibili, apri **Usa un percorso esistente** e inserisci ad esempio `/local/ar-floorplan/giorno.webp`. I file già presenti sotto `/config/www/` possono essere usati anche in formato WebP. La cartella è relativa alla configurazione HA, non ai Download del computer.
4. Controlla l'anteprima Giorno/Notte. Non sono accettati URL esterni. I riferimenti nativi `media-source://image_upload/ID` e `/api/image/serve/ID/original` sono supportati.

### 3. Indicatori: nessun codice

1. Premi **Aggiungi indicatore**.
2. Scegli l'entità (luce, sensore, clima ecc.) e facoltativamente l'icona. Abilita **Mostra valore del sensore** per visualizzarne lo stato.
3. Tocca o clicca sulla mappa per posizionare l'indicatore. Tocca un indicatore numerato o sceglilo dalla lista per riposizionarlo. Per una regolazione via tastiera usa **Posizione precisa** (X/Y in percentuale).
4. Ripeti per ogni dispositivo. Salva nel riepilogo del wizard o nel normale editor Home Assistant.
5. In visualizzazione, il tocco apre il pannello nativo dell'entità per gli indicatori non associati a una stanza. Nessun comando viene inviato automaticamente.

### Temperatura che apre la stanza (v1.0.0-rc.3)

- Seleziona un sensore di temperatura (classe temperatura o unità °C/°F). Compare **Apri stanza al tocco**. Scegli la stanza; se il sensore corrisponde esattamente a una sola stanza configurata, viene proposta automaticamente.
- Il valore rimane visibile sulla mappa. Toccalo per aprire la pagina della stanza nella stessa dashboard. Seleziona **Pannello entità (predefinito)** per mantenere il comportamento precedente.
- Il collegamento usa il percorso stabile della stanza, non il suo nome. Se elimini una stanza, controlla o rimuovi l'associazione nella mappa. Se il configuratore non rileva stanze, configura prima le stanze o usa Impostazioni → Funzioni.
- Gli altri indicatori continuano ad aprire il pannello nativo; nessuna accensione, spegnimento o modifica di dispositivo viene effettuata.

### Privacy e problemi

Il caricamento richiede un account amministratore e un'installazione con il servizio immagini di Home Assistant disponibile. Se non funziona, usa il percorso locale. Il progetto non invia immagini a servizi esterni; tuttavia i percorsi `/local/` e gli URL delle immagini caricate da Home Assistant possono essere accessibili senza autenticazione a chi conosce l'indirizzo. Non condividere URL, mappe private o backup non anonimizzati, e valuta se caricare una planimetria dettagliata. Un'immagine caricata è archiviata subito in HA; annullare il salvataggio della dashboard o rimuovere l'immagine dalla card non elimina il file caricato. Gestisci eventuali file inutilizzati tramite le funzioni native HA, senza eliminare immagini usate altrove.

Se l'immagine non si carica, verifica il formato/percorso, permessi, dimensione e servizio immagini. Per WebP/HEIC, converti in PNG/JPG prima del caricamento oppure usa un WebP già presente in `/local/`. Se gli indicatori sembrano spostati di notte, usa immagini con identiche proporzioni. Prima di un aggiornamento conserva un backup della dashboard e delle immagini.

## English

Enable **Floor plan** under **Features** during guided setup, or open **Settings → Features → Floor plan** on a managed dashboard. The Home floor plan card editor is also available. If an existing map is not unambiguously managed, edit that card directly.

- Upload a PNG, JPEG or GIF image (up to 9 MB) from your device; optional night image should use identical dimensions/aspect ratio. The image is uploaded to Home Assistant, not an AR Glass server. Alternatively use **Use an existing path**, e.g. `/local/ar-floorplan/day.webp`. Native uploaded-image references are supported. External URLs are rejected.
- Press **Add marker**, choose its entity and optional icon/value, then click or tap the desired position on the preview. Select a numbered pin or list item to move it. **Precise position** provides keyboard-accessible numeric X/Y fields. Save in the wizard review or HA card editor.
- In normal view, unlinked markers open the native entity panel and never send commands. Since v1.0.0-rc.3, temperature sensors (temperature class or °C/°F unit) expose **Open room on tap**. Select a room; a unique matching room sensor is suggested automatically. The live value opens that room in the same dashboard. Choose **Entity panel (default)** to restore native behavior. Links use stable relative room paths; review associations after deleting a room. Other marker types retain the native panel.
- Upload needs an administrator and HA's image service. If unavailable, use a local path. Images served via HA upload/local URLs may be accessible without authentication to anyone who knows the URL. Do not share private floor plans, URLs or unredacted backups. Uploading stores the file immediately; cancelling the dashboard or removing the reference does not delete the uploaded file. Manage unused files via HA, checking other references first.
- If an image fails to load, check format, size, permissions and path. Convert WebP/HEIC to PNG/JPEG for upload, or use a WebP already in `/local/`. Back up your dashboard and images.

Native image upload reference: [Home Assistant frontend](https://github.com/home-assistant/frontend/blob/dev/src/data/image_upload.ts), [image hosting](https://www.home-assistant.io/dashboards/picture/).
