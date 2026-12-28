# Quick start and configuration / Guida rapida e configurazione

[Italiano](#italiano) · [English](#english) · [Intercom](INTERCOM.md) · [Energy](ENERGY.md)

## Italiano

### Prima configurazione (senza YAML)

1. Installa AR Glass tramite il metodo adatto alla tua versione di Home Assistant, descritto nel [README](../README.md). Accedi come amministratore. Integra i dispositivi in HA prima di procedere; assegna loro le aree in Impostazioni → Aree, etichette e zone / Dispositivi e servizi.
2. Crea una dashboard nuova e vuota, distinta da quella operativa. Aggiungi la scheda **AR Glass Dashboard · Configurazione guidata**. Se serve, usa il tipo manuale `custom:ar-glass-universal-setup` oppure [setup-dashboard.yaml](../setup-dashboard.yaml) solo in una dashboard vuota.
3. **Casa:** modalità rapida predefinita. Imposta nome e scegli il meteo da un'entità `weather.*`. Se ce n'è una sola viene proposta; puoi cambiarla oppure ometterla. La modalità completa espone URL, layout, colori e icone. Se la dashboard contiene altre card, il wizard non la sovrascrive: crea una nuova dashboard.
4. **Stanze:** conferma le aree rilevate e apri solo quelle da modificare. I dispositivi sono raggruppati per dispositivo fisico; le entità tecniche sono nascoste di default. Cerca per nome, area o ID, usa i filtri di categoria e, se necessario, mostra le entità avanzate. Le entità senza area sono visibili nella stanza e si aggiungono manualmente. **Mostra tutte le entità visibili** rimuove i filtri di area e categoria. Verifica eventuali gruppi di luci per evitare doppioni.
5. **Funzioni:** seleziona i centri che desideri. I campi Aria, Sicurezza e Citofono sono subito accessibili; dettagli aggiuntivi sono sotto «Personalizza le funzioni» o nella modalità completa. Puoi cambiare modalità senza perdere le selezioni.
6. **Riepilogo:** controlla le stanze e le funzioni. Lascia **Crea nuova dashboard** per usare la destinazione separata proposta. Se hai preparato una dashboard con la sola scheda di configurazione, puoi sceglierla esplicitamente come destinazione. Se il salvataggio non riesce, il wizard permette di copiare la configurazione per una nuova dashboard.

| Funzione | Cosa selezionare |
|---|---|
| Meteo | Entità `weather.*`, non un sensore di temperatura |
| Qualità dell'aria | Indicatore AQI/qualità, umidità, PM2.5 e TVOC; campi distinti e filtrati. Conferma i candidati. |
| Energia | Totali del periodo per kWh e/o euro, dispositivi opzionali; [guida energia](ENERGY.md). |
| Sicurezza | Un allarme `alarm_control_panel.*` per la card Home. Il centro sicurezza può essere configurato separatamente per gli altri sensori. |
| Citofono | Evento di chiamata o Ding, pulsante di apertura esplicito, audio facoltativo; [guida Ring](INTERCOM.md). |
| Pulizia | Seleziona un robot `vacuum.*`. Apri **Entità del robot** per associare i controlli e i sensori facoltativi. |
| Batterie | Centro automatico, verificare che le entità siano effettive batterie. |
| Planimetria | Facoltativa; carica l'immagine o usa `/local/`, poi scegli e posiziona gli indicatori. [Guida](FLOORPLAN.md). |

Se un dispositivo manca, cerca prima il suo nome in **Impostazioni → Dispositivi e servizi → Entità** di Home Assistant. Se è presente, apri una stanza in AR Glass e cerca per nome o ID. Se non ha un'area, puoi sceglierlo comunque. Le entità disabilitate o nascoste restano escluse. Se un registro non risponde, il configuratore usa quelli che sono disponibili e la ricerca manuale resta attiva.

### Centro pulizia

In **Impostazioni → Funzioni → Robot aspirapolvere**, scegli il robot e apri **Entità del robot**. Associa batteria, modalità di pulizia, quantità d’acqua, passaggi, intervallo di lavaggio, mappa e sensori di manutenzione o statistiche secondo le entità disponibili. L’elenco privilegia il dispositivo selezionato. Se l’integrazione assegna un’entità a un dispositivo diverso, usa **Mostra entità di altri dispositivi**.

Salva da **Riepilogo** per aggiornare una dashboard già gestita. La Home mostra il nome del robot, lo stato e la batteria, se disponibile. Le zone Ecovacs sono facoltative: abilita l’opzione solo per un robot compatibile e verifica che la selezione delle aree corrisponda alla mappa reale.

### Planimetria visuale (v1.0.0-rc.2 e successive)

Nella fase **Funzioni** attiva Planimetria. Carica un'immagine PNG/JPG/GIF dal dispositivo, aggiungi un indicatore, scegli l'entità e tocca la posizione sulla mappa. L'immagine notturna è facoltativa. Puoi usare gli stessi controlli da **Impostazioni → Funzioni** o dall'editor della card Planimetria sulla Home. Le immagini locali già presenti in `/local/` restano compatibili. Dalla rc.3 seleziona un sensore temperatura e la stanza da aprire al tocco; gli altri indicatori mantengono il pannello nativo. Leggi la [guida completa](FLOORPLAN.md) per formati, privacy, salvataggio e risoluzione dei problemi.

### Centro configurazione permanente (v0.7.0)

Le nuove dashboard create con la procedura guidata includono la pagina **Impostazioni**. Aprila come amministratore per modificare nome, meteo, stanze, dispositivi e funzioni senza ricreare la dashboard. Controlla il riepilogo, esporta un backup locale e conferma il salvataggio. Le modifiche manuali compatibili vengono mantenute; in caso di conflitto o modifica concorrente il salvataggio viene bloccato. Rimuovere una stanza o una funzione gestita può rimuovere le relative card/pagine: verifica il riepilogo.

Per una dashboard AR Glass creata prima della v0.7.0, conserva un backup grezzo e aggiungi una nuova vista **Impostazioni** con percorso `configurazione` (dalla v0.8.0 anche un percorso personalizzato). Inserisci una sola card manuale:

```yaml
type: custom:ar-glass-universal-setup
mode: manage
```

Salva la vista, aprila e verifica attentamente le associazioni recuperate. Il recupero riguarda dashboard AR Glass compatibili create dal wizard, non dashboard arbitrarie o YAML-only. Non tutte le personalizzazioni manuali possono essere ricostruite. Per ripristinare il backup usa l'editor della configurazione grezza di Home Assistant sulla medesima dashboard. Il backup contiene configurazione e ID di entità: non condividerlo pubblicamente.

### Sincronizzazione dispositivi (v0.8.0)

1. Apri **Impostazioni → Continua → Stanze** e premi **Cerca nuovi dispositivi**.
2. Espandi il gruppo di una stanza: le proposte sono controlli pertinenti assegnati alla sua area e non già selezionati in altre stanze. Le entità tecniche e nascoste sono escluse. Le aree non incluse e i dispositivi senza area sono segnalati; puoi usare la griglia delle stanze e la ricerca manuale.
3. Premi **Aggiungi** solo per le entità desiderate. Se un'entità già configurata è assente, non disponibile o spostata, verifica la segnalazione: puoi rimuovere un controllo o spostarlo nella nuova stanza già inclusa quando viene proposto. I sensori di temperatura e umidità si modificano nei rispettivi campi della stanza.
4. Vai al riepilogo, esporta un backup e salva. La ricerca non modifica la dashboard o i registri di Home Assistant; le decisioni sono solo modifiche in bozza sino alla conferma.

Le entità non selezionate restano disponibili. Il primo salvataggio con v0.8.0 registra localmente le entità di controllo rilevate; dalla ricerca successiva sono evidenziate le nuove rispetto all'ultimo salvataggio. Un mancato rilevamento non comporta una rimozione automatica. Se i registri non sono accessibili, la sincronizzazione viene sospesa e puoi ripetere la ricerca.

### Diagnostica dashboard (v0.9.0)

Apri **Impostazioni → Casa → Verifica dashboard salvata**. La diagnostica legge la configurazione effettivamente salvata e gli stati delle entità visibili; non invia comandi e non modifica configurazione o registri. Controlla le card AR, le entità associate, i collegamenti interni e i campi principali delle funzioni opzionali. Un'entità assente dagli stati può non essere accessibile o caricata, non necessariamente eliminata. Pulsanti ed eventi con stato `unknown` non sono trattati come guasti. Il controllo non verifica tutte le integrazioni o card esterne, né la reale esecuzione dei comandi.

Espandi le categorie per vedere le segnalazioni locali e **Copia riepilogo anonimo** per ottenere esclusivamente i conteggi. Non inviare screenshot contenenti ID o indirizzi privati. Il risultato riguarda la dashboard salvata, non le modifiche in bozza.

### Collaudo release candidate

Prima di passare alla 1.0 stabile, segui la [checklist](RELEASE-CHECKLIST.md). Per provare una versione diversa da quella già in uso, utilizza preferibilmente un'istanza HA separata: la risorsa JavaScript è condivisa e cambiarla può influire anche sulle dashboard AR Glass operative. Non caricare due versioni dello stesso modulo. Il backup della dashboard contiene ID e configurazione e non va condiviso pubblicamente.

### Dashboard già esistente e aggiornamenti

- Prima di aggiornare, esporta la configurazione grezza della dashboard in un backup locale. Non cancellare quella principale.
- Marketplace: vai in **Impostazioni → Aggiornamenti** e installa la release quando disponibile. Per repository aggiunti da link, mantieni GitHub collegato; il controllo automatico può richiedere fino a 48 ore. HACS: aggiorna dalla scheda del repository. Installazione manuale: sostituisci il JS con quello della release e cambia il parametro versione della risorsa.
- Ricarica completamente il browser (Mac: Command+Shift+R su Firefox; su mobile chiudi e riapri la dashboard). Se una correzione non compare, controlla versione installata e risorse: un solo modulo AR Glass/Universal deve essere caricato. Non eliminare le risorse di altri progetti. Per problemi persistenti riportare i messaggi di console privi di dati sensibili.
- Gli aggiornamenti del codice non aggiungono automaticamente nuove card nelle dashboard già salvate. Le card esistenti si aggiornano; per aggiungere una funzione mancante usa l'editor della Home.
- **Umidità mancante:** aggiungi una scheda manuale con il codice sotto; sostituisci `ar-example` con il percorso reale della tua dashboard. Il centro Aria deve esistere e contenere una card AR Glass con il sensore umidità configurato. La Home legge la configurazione del centro e può aggiornarsi dopo qualche secondo.
- **Citofono mancante:** aggiungi la card e segui la [guida](INTERCOM.md).
- **Allarme non controllabile:** verifica che l'indicatore Home abbia l'entità allarme. I comandi disponibili dipendono dalle capacità dichiarate. Con PIN richiesto si usa il pannello nativo; Disattiva apre sempre il pannello nativo. Non aggirare il PIN.
- **Meteo mancante:** modifica l'intestazione, scegli l'entità meteo; se non esistono entità meteo, configura un'integrazione meteorologica in HA. 
- **Aria “—”:** nella pagina Aria configura l'entità corrispondente; un indicatore Home collegato a quella pagina usa il suo valore. Il dato assente non è zero. Verifica il percorso di navigazione e lo stato dell'entità.
- **Costi con troppi decimali:** dalla v0.6.3 le card riepilogative formattano EUR/€ a due decimali. Verifica versione, cache e unità del sensore.

Esempio per aggiungere Umidità (stesso dashboard e sottopagina Aria):

```yaml
type: custom:ar-glass-universal-overview
mode: metric
name: Umidità
icon: mdi:water-percent
accent: '#7dd3fc'
linked_field: humidity_entity
navigation_path: /ar-example/aria
grid_options:
  columns: 6
  rows: auto
```

Se non usi la pagina Aria, imposta esplicitamente l'entità del sensore con l'editor della card invece di collegarla.

## English

### First setup (no YAML required)

1. Install the JavaScript module as described in the [README](../README.md); sign in to HA as an administrator. Devices must already be integrated; organize their areas in HA.
2. Create a separate empty test dashboard and add **AR Glass Dashboard · Guided setup** (manual type: `custom:ar-glass-universal-setup`). The [setup YAML](../setup-dashboard.yaml) is for an empty dashboard only.
3. **Home:** default Quick setup asks for essential choices; select the home name and `weather.*` entity. A single weather entity is suggested. Full setup adds URL, layout, colors and icons.
4. **Rooms:** confirm detected areas. Open room details only to customize; devices are grouped by physical device and technical entities hidden by default. Search across areas by entity/device name. Unassigned entities are shown for manual selection, and **Show all visible entities** clears area and category filters. Check group-versus-individual controls to avoid duplicates.
5. **Features:** enable only the centers you want. Air, Security and Intercom fields are shown when those centers are enabled. Use Customize features or Full setup for extra options. Switching modes retains choices.
6. **Review:** check selections and create the dashboard. A separate dashboard is the default destination. You can explicitly replace the guided setup card on a dedicated dashboard containing only that card. If saving fails, copy the proposed configuration to a new dashboard.

Air: select distinct air-quality, humidity, PM2.5 and TVOC sensors. Energy: consult [ENERGY.md](ENERGY.md). Security: select an `alarm_control_panel.*`; available modes depend on capabilities, PIN is native and disarm always opens the native panel. Intercom: follow [INTERCOM.md](INTERCOM.md). Cleaning: select a `vacuum.*` and expand **Robot entities** to link the optional battery, cleaning modes, water, pass count, mop interval, maps, maintenance and statistics entities that your integration exposes. Use **Show entities from other devices** if the integration groups them separately. Save from **Review** to update an existing managed dashboard. Enable Ecovacs zones only for a compatible robot and verify the areas on the real map. Batteries: check automatic detection. Floor plan: upload your image and visually place markers; see [guide](FLOORPLAN.md).

If a device is missing, first check **Settings → Devices & services → Entities** in Home Assistant. If the entity exists, open a room in AR Glass and search by name or ID. You can add entities without an area manually. Disabled or hidden entities remain excluded. If a registry is unavailable, the wizard uses the remaining registry data and manual search still works.

### Visual floor plan (v1.0.0-rc.2 and later)

Enable Floor plan in **Features**. Upload a PNG/JPG/GIF image, add an entity marker and tap its position. Night image is optional. The same editor is available in **Settings → Features** and from the Home floor plan card editor. Existing `/local/` images remain supported. Since rc.3, temperature markers can open their selected room. See [full guide](FLOORPLAN.md).

### Permanent configuration center (v0.7.0)

New wizard-generated dashboards include a **Settings** view. As an administrator, edit home details, weather, rooms, devices and features without recreating the dashboard. Review, export a local backup and confirm saving. Compatible manual edits are preserved; conflicting or concurrent edits block saving. Removing managed rooms/features may remove their cards/views.

For a compatible older AR Glass wizard dashboard, back up the raw configuration and add a view named **Settings** with path `configurazione` (custom paths also work since v0.8.0). Add exactly one manual card using the YAML in the Italian section above, save and open the view. Review recovered associations before saving. Arbitrary or YAML-only dashboards are not supported. Some manual customizations cannot be inferred. Restore the backup using HA's raw configuration editor on the same dashboard. Do not share backups publicly; they contain configuration and entity IDs.

### Device synchronization (v0.8.0)

Open **Settings → Continue → Rooms → Find new devices**. Expand a room to review relevant controls assigned to its HA area, not already selected in included rooms. Hidden and technical entities are excluded; excluded areas and unassigned controls are reported. Add only the entities you want. Review missing, unavailable or moved entities; explicitly remove or move controls when offered. Edit dedicated temperature/humidity sensors in the room fields. Review, back up and save. Scanning never writes the HA registry or dashboard. The first v0.8.0 save records locally the detected control IDs; subsequent scans distinguish new entities since that save from other available controls. No automatic removal, and scanning is suspended when registries cannot be read.

### Dashboard diagnostics (v0.9.0)

Open **Settings → Home → Check saved dashboard**. This read-only audit checks saved AR cards, visible entity states, internal links and selected optional configuration fields. It sends no device commands or writes. An entity absent from states may be inaccessible or not loaded, rather than deleted. Unknown button/event states are not considered faults. External cards, integration health and real command execution are outside this check. Expand issue categories locally; **Copy anonymous summary** copies counts only. Avoid sharing screenshots containing private IDs or addresses. Results refer to the saved dashboard, not draft changes.

### Release candidate testing

Follow the [release checklist](RELEASE-CHECKLIST.md) before adopting 1.0 stable. To test a different version while retaining a previously tested release, prefer a separate HA instance: the JS resource is shared by AR Glass dashboards and changing it can affect all existing installations on that instance. Do not load two versions of the module together. Dashboard backups contain entity IDs and configuration; do not share them publicly.

### Updating and editing existing dashboards

- Back up the raw dashboard configuration locally first. Marketplace: Settings → Updates, or the repository page. Custom repositories require a GitHub connection for automatic updates, which can take up to 48 hours. HACS: update from the repository entry. Manual: replace the JS with the release file and change the resource version parameter.
- Fully reload the client (Firefox on Mac: Command+Shift+R); ensure only one AR Glass/Universal module is registered. Do not remove unrelated resources.
- Code updates do not add missing cards to already saved dashboards. Add the Humidity card using the example above (replace the navigation path) or the Intercom card using its editor. If there is no linked Air center, select the humidity entity explicitly instead.
- If the Home alarm has no controls, set its alarm entity; use native PIN and disarm controls. If weather is missing, edit the header and choose a weather entity.
- If Air reads “—”, configure the corresponding sensor on the Air page; a linked Home indicator reads that configuration. Verify the local path and sensor state. Currency overview metrics use two EUR decimals since v0.6.3; if old formatting persists, check the installed version and cache.
- Validate on phone/tablet and on non-critical devices before adopting the beta. See [checklist](BETA-TEST.md).

Official update information: [Home Assistant Marketplace](https://www.home-assistant.io/integrations/marketplace/) · [Marketplace release timing](https://contributors.home-assistant.io/marketplace/guides/releases/).
