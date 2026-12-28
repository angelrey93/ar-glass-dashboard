<div align="center">
  <img src="assets/logo.svg" width="120" alt="AR Glass Dashboard logo">

# AR Glass Dashboard

**Your home. Your style. Your control.**

A glass-style, customizable dashboard and card collection for Home Assistant.

[![Release: v1.0.0-rc.5](https://img.shields.io/badge/release-v1.0.0--rc.5-orange)](https://github.com/angelrey93/ar-glass-dashboard/releases/tag/v1.0.0-rc.5)
![License: MIT](https://img.shields.io/badge/license-MIT-blue)
![Languages: IT EN](https://img.shields.io/badge/languages-IT%20%7C%20EN-7dd3fc)

[English](#english) · [Italiano](#italiano) · [Quick start / Guida rapida](docs/SETUP.md) · [Ring Intercom](docs/INTERCOM.md) · [Energy / Energia](docs/ENERGY.md)
</div>

## At a glance / In breve

**Free, MIT-licensed and independently developed.** AR Glass Dashboard combines a guided setup with 18 custom cards in one JavaScript module. It uses the devices already integrated into Home Assistant rather than a preconfigured household.

**Gratuita, con licenza MIT.** Configurazione guidata, 18 card personalizzate in un unico modulo JavaScript e dispositivi della propria installazione Home Assistant.

- [Latest release candidate v1.0.0-rc.5](https://github.com/angelrey93/ar-glass-dashboard/releases/tag/v1.0.0-rc.5)
- [Install and configure / Installa e configura](docs/SETUP.md)
- [Beta testing / Collaudo beta](docs/BETA-TEST.md) · [Report a bug / Segnala un problema](https://github.com/angelrey93/ar-glass-dashboard/issues/new?template=bug.yml)

> **Testing notice / Avviso:** This is a release candidate, not a fully validated stable release. Use a separate test dashboard on a fresh installation or, for testing upgrades, preferably a separate Home Assistant instance. The JS module is a shared dashboard resource; changing its version can affect existing AR Glass dashboards. / È una release candidate, non una versione stabile collaudata. Usa una dashboard di prova per la prima installazione e preferibilmente un'istanza HA separata per testare gli aggiornamenti: cambiare il modulo condiviso può influire sulle dashboard AR Glass esistenti.

## Dashboard previews / Anteprime della dashboard

The tablet preview is a privacy-edited dashboard screenshot with a fictional eight-area floor plan and demo readings. The smartphone previews are illustrative design mockups with fictional values. None are unmodified live-system screenshots.
L'anteprima iPad è una schermata della dashboard modificata per la privacy, con planimetria fittizia a otto ambienti e letture dimostrative. Le anteprime smartphone sono mockup illustrativi con valori fittizi. Non sono screenshot immutati di un impianto reale.

### Tablet · Home

<img src="assets/previews/tablet-home.webp" alt="AR Glass Dashboard iPad demo: eight room cards, seven temperature markers, fictional floor plan, energy and home controls" width="100%">

### Smartphone · Home & room / Home e stanza

<p align="center">
  <img src="assets/previews/phone-home.webp" alt="Smartphone home overview" width="40%">
  <img src="assets/previews/phone-room.webp" alt="Smartphone room controls: lighting and thermostat" width="40%">
</p>

## English

> **Release candidate [v1.0.0-rc.5](https://github.com/angelrey93/ar-glass-dashboard/releases/tag/v1.0.0-rc.5).** [Automated checks](https://github.com/angelrey93/ar-glass-dashboard/actions/runs/52315811068) passed for the release commit. Complete real-device and multi-household testing is pending. Start with a separate test dashboard and non-critical devices. The project is independent and not affiliated with Home Assistant, its Marketplace or HACS.

### Features

- Guided setup discovers Home Assistant areas and suggests entities, then creates a personalized dashboard with individual room pages.
- Responsive glass cards, configurable names, icons, colors, layouts and visual color pickers.
- Automatic Italian or English from the Home Assistant profile (other languages fall back to English).
- 18 catalog cards: overview, room, setup, light, switch, climate, thermostat, cover, media, appliance, energy center, sensors/air, batteries, floor plan, security, intercom, robot and vacuum.
- No account, subscription, private floor plan or hardcoded household entities required.
- One JavaScript bundle, no Mushroom, Button Card, Card Mod, Layout Card, ApexCharts or Browser Mod required.

### Install using Home Assistant Marketplace (2026.11 and later)

**Recommended for Home Assistant 2026.11 or newer.** HACS is now built into Home Assistant as Marketplace; do not install the old HACS integration on these versions.

1. Sign in to Home Assistant as an administrator and go to **Settings → Marketplace**. Accept the notice if prompted.
2. Select **Add from link** and enter `https://github.com/angelrey93/ar-glass-dashboard`.
3. Connect your GitHub account if prompted, then confirm. Select **Dashboard** if the content type is not detected automatically.
4. Open AR Glass Dashboard in the Marketplace list, select **Install**, review the offered version and confirm. Adding the link alone does not install the package.
5. Reload the browser. The Marketplace installs the JavaScript file and registers its dashboard resource when resources are managed through the UI. For resources managed in YAML, follow the install dialog to add the module yourself.
6. Follow [Guided setup](#guided-setup) to create your dashboard. Installation alone does not create a dashboard or change existing ones.

This project is available as a custom repository, not yet listed in the default Marketplace catalog. A GitHub connection is required to add custom repositories and keep them updated; it is not required for using AR Glass Dashboard itself. Custom-repository version checks can take up to 48 hours. See [the update guide](docs/SETUP.md#updating-and-editing-existing-dashboards). In the absence of a GitHub release, the Marketplace offers the default branch.

[Official Marketplace guide](https://www.home-assistant.io/integrations/marketplace/#custom-repositories)

### Install using HACS (Home Assistant versions before 2026.11)

1. Open HACS, open the three-dot menu and choose **Custom repositories**.
2. Add `https://github.com/angelrey93/ar-glass-dashboard` and select **Dashboard**.
3. Open AR Glass Dashboard, download/install it and reload Home Assistant in the browser.
4. Verify the JavaScript module resource is registered. HACS manages its resource path; do not register a second manual copy.
5. Follow the guided setup below.

This is a custom repository, not a listing in the default HACS catalog. See the [HACS custom repository guide](https://hacs.dev/docs/faq/custom_repositories/).

### Manual installation

1. Download [`ar-glass-dashboard.js` from the published RC5 tag](https://github.com/angelrey93/ar-glass-dashboard/blob/v1.0.0-rc.5/ar-glass-dashboard.js) using the raw/download option (the release has no standalone JS asset).
2. Copy it to `/config/www/ar-glass-dashboard/ar-glass-dashboard.js` on Home Assistant (create the directory if needed).
3. Open **Settings → Dashboards → Resources** (enable advanced mode in your profile if necessary).
4. Add `/local/ar-glass-dashboard/ar-glass-dashboard.js?v=1.0.0-rc.5` as a **JavaScript module**. Reload the browser.
5. Update an older Universal installation by replacing its existing resource rather than loading both bundles. Existing card IDs remain compatible.

### Guided setup

**Start here: [step-by-step quick setup and troubleshooting](docs/SETUP.md).** Use quick setup for the essentials; switch to Full setup for advanced options without losing selections. For Ring Intercom, see the dedicated [Intercom guide](docs/INTERCOM.md), including call detection, door release and optional audio. For energy, see [Energy sensor setup](docs/ENERGY.md).

1. Create a separate, empty dashboard in Home Assistant.
2. Edit it, add a card, and search for **AR Glass Dashboard · Guided setup**. If it is not listed, choose a manual card and enter `type: custom:ar-glass-universal-setup`. Alternatively paste [setup-dashboard.yaml](setup-dashboard.yaml) into the raw dashboard editor. If you are upgrading from Universal or a manual installation, keep only one active Universal/AR Glass Dashboard module resource; do not remove unrelated custom cards.
3. Choose home name, weather entity (optional), appearance and layout.
4. Select rooms, assign devices and choose which optional centers to include.
5. Review the configuration and create the dashboard. An administrator is needed for automatic creation. If the wizard cannot save, copy its generated configuration to a new dashboard using the raw editor.
6. In the Rooms step, search by entity or device name across all areas, including entities without an area. Use the area label to verify the match; only explicitly assigned controls are preselected.
7. Open a room to access its dedicated page. Edit individual cards to select or change their entities. The default new-dashboard path leaves existing dashboard configurations untouched. Review the destination before saving.

Since v0.7.0: the permanent Settings view allows editing generated dashboards, with local backup and conflict detection. Older compatible wizard dashboards can adopt it using the [setup guide](docs/SETUP.md#permanent-configuration-center-v070).

New in v0.8.0: scan Home Assistant areas for eligible unassigned controls, review new discoveries, unavailable or moved entities, and apply selected changes only. See [setup](docs/SETUP.md).

New in v0.9.0: read-only dashboard diagnostics, anonymous aggregate report and improved narrow-card layouts. See [setup](docs/SETUP.md).

New in v1.0.0-rc.1: larger room icons and temperatures, Fahrenheit display support, consistent alarm confirmation, restricted robot map requests and reduced idle rendering. The [release checklist](docs/RELEASE-CHECKLIST.md) distinguishes automated coverage from required real-device testing.

New in v1.0.0-rc.2: native image upload and visual marker placement in the floor plan editor and guided setup. [Floor plan guide](docs/FLOORPLAN.md).

New in v1.0.0-rc.3: temperature markers can open a selected room; other markers keep the native entity panel. [Floor plan guide](docs/FLOORPLAN.md).

New in v1.0.0-rc.4 and rc.5: safer separate-dashboard setup, improved entity discovery including unassigned devices, configurable robot entities and locale-aware cleaning statistics with up to two decimals. See [changelog](CHANGELOG.md).

### Requirements and dependencies

Only Home Assistant and the AR Glass Dashboard JavaScript module are required for the core dashboard. Marketplace (Home Assistant 2026.11+) or HACS (older versions) is recommended for installation; manual installation remains available. The basic cards do not require any additional custom-card libraries. Devices must already be integrated in Home Assistant. The optional audio intercom is the exception: it requires a compatible WebRTC Camera/go2rtc setup and the necessary browser permissions.

### Privacy and user data

- The project does not implement analytics, advertising, telemetry, an AR Glass account, or an AR Glass cloud backend.
- The wizard reads the areas, devices and entities available to the logged-in Home Assistant user and stores the selected dashboard configuration in that user's Home Assistant instance, using its existing authorization. Linked Home air indicators also read their own dashboard configuration; no extra configuration is sent outside Home Assistant. Copying the configuration to the clipboard is a user-initiated action.
- The project package contains generic examples only; there are no personal floor plans, private household entity IDs, private server addresses or embedded credentials.
- Optional integrations can communicate with their own services. Robot map images are restricted to the same Home Assistant origin and recognized image-proxy/local paths; zone-map fetches do not follow redirects. The intercom uses the configured WebRTC stream and requests the microphone only when the call is started; microphone tracks are stopped when the call ends. No additional analytics or export to an AR Glass service is implemented.
- Dashboard access and retention are managed by Home Assistant and its integrations. Do not share private URLs, names, tokens, maps, camera images or unredacted configurations in public GitHub issues.
- This is a source-code review of the beta, not a security certification or a guarantee about third-party integrations.

### Compatibility and safety

- Requires Home Assistant with Sections dashboards and Lovelace resources. No minimum version is claimed until real installations are tested.
- The dedicated energy center accepts existing period energy/cost sensors, optional total power and a cumulative energy meter for Recorder statistics. The wizard filters by period and unit, suggests candidates and supports multiple per-device sensors; selections can also be edited later. See [Energy center configuration and migration](docs/ENERGY.md). Floor plan images can be uploaded directly to Home Assistant or selected using an existing local path; see [Floor plan guide](docs/FLOORPLAN.md).
- Intercom audio requires a compatible configured WebRTC/go2rtc integration with browser permissions and HTTPS. Vendor-specific features need compatible entities; test basic controls first.
- Security actions need compatible alarm entities. PIN entry is delegated to Home Assistant; do not use the beta as the sole security interface.
- Test heating, opening controls and appliance switches carefully. Test with monitoring only before enabling device commands. Back up the dashboard; never install on a primary control panel without validating first.

See [quick start and updates](docs/SETUP.md), [Ring Intercom](docs/INTERCOM.md), [beta test checklist](docs/BETA-TEST.md), [changelog](CHANGELOG.md), and [security policy](SECURITY.md).

## Italiano

> **Release candidate [v1.0.0-rc.5](https://github.com/angelrey93/ar-glass-dashboard/releases/tag/v1.0.0-rc.5).** I [controlli automatici](https://github.com/angelrey93/ar-glass-dashboard/actions/runs/52315811068) sul commit della release sono riusciti. Il collaudo completo su dispositivi reali e abitazioni diverse è ancora da effettuare. Inizia con una dashboard di prova separata e dispositivi non critici. Progetto indipendente, non affiliato a Home Assistant, al suo Marketplace o a HACS.

### Funzioni

- Configurazione guidata con rilevamento delle aree, proposta dei dispositivi e creazione di pagine dedicate alle stanze.
- Interfaccia Glass responsive, nomi, icone, colori, layout e selettori cromatici configurabili.
- Italiano e inglese automatici dal profilo Home Assistant; le altre lingue usano l'inglese.
- 18 card nel catalogo: riepilogo, stanze, configurazione, illuminazione, interruttori, climatizzazione, termostato, tapparelle, multimedia, elettrodomestici, centro energia, sensori/aria, batterie, planimetria, sicurezza, citofono, robot e aspirapolvere.
- Nessun account esterno, abbonamento, planimetria privata o entità fissa richiesta.
- Un solo file JavaScript: non richiede Mushroom, Button Card, Card Mod, Layout Card, ApexCharts o Browser Mod.

### Installazione tramite Marketplace (Home Assistant 2026.11 e successive)

**Metodo consigliato per Home Assistant 2026.11 o successivo.** HACS è ora integrato in Home Assistant come Marketplace: non installare la vecchia integrazione HACS su queste versioni.

1. Accedi a Home Assistant come amministratore e apri **Impostazioni → Marketplace**. Accetta l'avviso se richiesto.
2. Seleziona **Aggiungi da link** e inserisci `https://github.com/angelrey93/ar-glass-dashboard`.
3. Collega il tuo account GitHub se richiesto, quindi conferma. Se il tipo di contenuto non viene riconosciuto automaticamente, seleziona **Dashboard**.
4. Apri AR Glass Dashboard dall'elenco del Marketplace, premi **Installa**, controlla la versione proposta e conferma. Aggiungere il link non significa aver installato il pacchetto.
5. Ricarica il browser. Il Marketplace installa il file JavaScript e registra la risorsa della dashboard quando le risorse sono gestite dall'interfaccia. Se sono gestite tramite YAML, segui le indicazioni della finestra di installazione per aggiungere il modulo.
6. Segui la [Configurazione guidata](#configurazione-guidata) per creare la dashboard. L'installazione da sola non crea una dashboard né modifica quelle esistenti.

Il progetto è disponibile come repository personalizzato, non ancora nel catalogo predefinito del Marketplace. Il collegamento GitHub serve per aggiungere repository personalizzati e mantenerli aggiornati, non per utilizzare AR Glass Dashboard. Il controllo delle nuove versioni dei repository personalizzati può richiedere fino a 48 ore. Vedi la [guida aggiornamenti](docs/SETUP.md#dashboard-già-esistente-e-aggiornamenti). In assenza di una release GitHub, il Marketplace propone il ramo predefinito.

[Guida ufficiale del Marketplace](https://www.home-assistant.io/integrations/marketplace/#custom-repositories)

### Installazione tramite HACS (versioni di Home Assistant precedenti alla 2026.11)

1. Apri HACS, menu con tre puntini, **Repository personalizzati**.
2. Inserisci `https://github.com/angelrey93/ar-glass-dashboard` e seleziona **Dashboard**.
3. Apri AR Glass Dashboard, scaricala/installala e ricarica Home Assistant.
4. Verifica che la risorsa JavaScript sia registrata da HACS. Non aggiungere una seconda copia manuale.
5. Segui la configurazione guidata.

Il progetto è predisposto come repository personalizzato; non è ancora presente nel catalogo HACS predefinito. [Guida ufficiale HACS](https://hacs.dev/docs/faq/custom_repositories/).

### Installazione manuale

1. Scarica [`ar-glass-dashboard.js` dal tag RC5 pubblicato](https://github.com/angelrey93/ar-glass-dashboard/blob/v1.0.0-rc.5/ar-glass-dashboard.js) con l’opzione raw/download (la release non ha un allegato JS separato).
2. Copialo in `/config/www/ar-glass-dashboard/ar-glass-dashboard.js` (crea la cartella se mancante).
3. In Home Assistant apri **Impostazioni → Dashboard → Risorse** (se necessario abilita la modalità avanzata nel profilo).
4. Aggiungi `/local/ar-glass-dashboard/ar-glass-dashboard.js?v=1.0.0-rc.5` come **Modulo JavaScript**. Ricarica il browser.
5. Se possiedi una precedente installazione Universal, sostituisci la risorsa esistente. Gli ID tecnici delle card rimangono compatibili.

### Configurazione guidata

**Inizia da qui: [guida rapida passo per passo e risoluzione problemi](docs/SETUP.md).** La modalità rapida presenta le scelte essenziali; passa a quella completa per le opzioni avanzate senza perdere le selezioni. Per Ring Intercom consulta la [guida dedicata al citofono](docs/INTERCOM.md), con rilevamento chiamate, apertura e audio facoltativo. Per l'energia consulta la [guida ai sensori](docs/ENERGY.md).

1. Crea una dashboard vuota separata.
2. In modifica aggiungi una card e cerca **AR Glass Dashboard · Configurazione guidata**. Se non compare, scegli una scheda manuale e inserisci `type: custom:ar-glass-universal-setup`. In alternativa incolla [setup-dashboard.yaml](setup-dashboard.yaml) nell'editor grezzo della dashboard. Se aggiorni da Universal o da un'installazione manuale, mantieni una sola risorsa attiva del modulo Universal/AR Glass Dashboard; non rimuovere le altre custom card.
3. Imposta nome, meteo (facoltativo), aspetto e layout.
4. Seleziona stanze, dispositivi e centri opzionali. Le entità sono raggruppate per dispositivo fisico; ricerca, categorie e opzione «Mostra entità avanzate» permettono di trovare anche quelle tecniche. In Energia scegli il periodo, i totali e più sensori per dispositivo.
5. Controlla il riepilogo e completa la creazione. La procedura automatica richiede un amministratore. Se il salvataggio fallisce, copia la configurazione proposta in una nuova dashboard.
6. Nella fase Stanze, cerca per nome del dispositivo o dell'entità in tutta la casa, anche senza area. Verifica l'area indicata; vengono preselezionati soltanto i comandi assegnati alla stanza.
7. Tocca una stanza per aprirne la pagina e modifica le singole card per cambiare le entità.

Dalla v0.7.0: la pagina Impostazioni permette di modificare le dashboard generate, con backup locale e rilevamento dei conflitti. Per quelle compatibili già esistenti, consulta la [guida](docs/SETUP.md#centro-configurazione-permanente-v070).

Novità v0.8.0: ricerca di dispositivi per area, verifica delle nuove entità, di quelle non disponibili o spostate e aggiornamento selettivo. Consulta la [guida](docs/SETUP.md).

Novità v0.9.0: diagnostica in sola lettura, riepilogo anonimo aggregato e layout delle card migliorato per schermi stretti. Consulta la [guida](docs/SETUP.md).

Novità v1.0.0-rc.1: icone e temperature delle stanze più grandi, visualizzazione Fahrenheit, conferme allarme uniformi, richieste mappe robot limitate e aggiornamenti grafici ridotti. La [checklist release](docs/RELEASE-CHECKLIST.md) distingue test automatici e prove reali necessarie.

Novità v1.0.0-rc.2: caricamento immagini e posizionamento visuale degli indicatori nell'editor e nella configurazione guidata. [Guida planimetria](docs/FLOORPLAN.md).

Novità v1.0.0-rc.3: gli indicatori temperatura possono aprire la stanza associata; gli altri mantengono il pannello nativo. [Guida planimetria](docs/FLOORPLAN.md).

Novità v1.0.0-rc.4 e rc.5: configurazione con destinazione separata predefinita, ricerca migliorata anche per entità senza area, entità del robot configurabili e statistiche di pulizia con massimo due decimali localizzati. Vedi [changelog](CHANGELOG.md).

### Requisiti e dipendenze

Per la dashboard base servono soltanto Home Assistant e il modulo JavaScript di AR Glass Dashboard. Si consiglia il Marketplace (Home Assistant 2026.11+) oppure HACS (versioni precedenti); resta disponibile l'installazione manuale. Non occorrono altre custom card. I dispositivi devono già essere integrati in Home Assistant. Fa eccezione il citofono audio facoltativo, che richiede WebRTC Camera/go2rtc compatibili e le relative autorizzazioni del browser.

### Privacy e dati utente

- Il progetto non implementa pubblicità, analytics, telemetria, account AR Glass o un servizio cloud AR Glass.
- La configurazione guidata legge le aree, i dispositivi e le entità accessibili all'utente collegato a Home Assistant; salva la configurazione selezionata nella sua istanza, usando le autorizzazioni esistenti. Gli indicatori Aria collegati leggono anche la configurazione della stessa dashboard; non inviano configurazioni a servizi AR Glass. La copia della configurazione negli appunti viene avviata dall'utente.
- Il pacchetto contiene esempi generici: niente planimetrie personali, ID delle entità domestiche private, indirizzi privati del server o credenziali incorporate.
- Le integrazioni facoltative possono comunicare con i propri servizi. Le mappe del robot sono limitate ai percorsi locali o proxy immagini della stessa origine Home Assistant; le richieste della mappa a zone non seguono reindirizzamenti. Il citofono usa lo stream WebRTC configurato e richiede il microfono all'avvio della chiamata; le tracce audio del microfono vengono fermate al termine. Non è implementato un invio aggiuntivo a servizi AR Glass.
- Accessi e conservazione delle configurazioni sono gestiti da Home Assistant e dalle sue integrazioni. Non condividere URL privati, nomi, token, mappe, immagini delle telecamere o configurazioni non anonimizzate nelle issue pubbliche di GitHub.
- Il controllo del codice della beta non costituisce una certificazione di sicurezza né una garanzia relativa alle integrazioni di terzi.

### Compatibilità e sicurezza

- Richiede Home Assistant con dashboard a sezioni e risorse Lovelace. La versione minima non è ancora certificata.
- Il nuovo centro energia usa sensori di consumo/costo per periodo, potenza totale facoltativa e un contatore cumulativo per le statistiche Recorder. Il wizard filtra per periodo e unità, suggerisce i sensori e permette la selezione multipla per dispositivo; le scelte si possono modificare anche nell’editor. [Configurazione e migrazione del centro energia](docs/ENERGY.md). Le immagini della planimetria si possono caricare direttamente in Home Assistant oppure selezionare tramite percorso locale; consulta la [guida planimetria](docs/FLOORPLAN.md).
- Citofono audio: integrazione WebRTC/go2rtc compatibile, HTTPS e permessi del browser. Le funzioni specifiche dei produttori richiedono entità compatibili; prima provare i controlli base.
- PIN e disarmo restano gestiti dal pannello nativo di Home Assistant. Non usare la beta come unica interfaccia di sicurezza.
- Prima verificare la sola visualizzazione e poi i comandi, soprattutto per riscaldamento, aperture e prese. Conservare un backup e non sostituire la dashboard operativa senza collaudo.

[Configurazione e aggiornamenti](docs/SETUP.md) · [Citofono Ring](docs/INTERCOM.md) · [Vedi la checklist di collaudo](docs/BETA-TEST.md) · [Changelog](CHANGELOG.md) · [Sicurezza](SECURITY.md).

## Feedback / Segnalazioni

Please share your Home Assistant version, AR Glass version, installation method, device/browser and reproducible steps. Start with read-only checks and non-critical devices; never share private configuration, credentials or camera footage. [Bug report](https://github.com/angelrey93/ar-glass-dashboard/issues/new?template=bug.yml).

Indica versione Home Assistant e AR Glass, metodo di installazione, dispositivo/browser e passaggi per riprodurre il problema. Prima verifica la sola lettura e dispositivi non critici, senza condividere configurazioni o dati privati.

## Development / Sviluppo

The root bundle is rebuilt from the source files in lexical order:
```sh
node tools/build.cjs
node --check ar-glass-dashboard.js
node tools/test-localization-node.cjs
```

The dependency-free test exercises catalog registration, editor schemas, guided setup, localization, switch state and selected visual states. It does not operate real devices. Optional browser tests: install Playwright with Chromium and run `node tools/test-localization.cjs`.

License: [MIT](LICENSE). Contributions and reproducible beta reports are welcome.

## Support the project / Sostieni il progetto

AR Glass Dashboard is free and open source. If you find it useful and wish to support ongoing development, documentation and testing, you can make a voluntary donation via [PayPal.Me](https://www.paypal.me/reitanoangelo). Donations are entirely optional and do not unlock features, subscriptions or priority support.

AR Glass Dashboard è gratuito e open source. Se desideri sostenere lo sviluppo, la documentazione e i test, puoi effettuare una donazione volontaria tramite [PayPal.Me](https://www.paypal.me/reitanoangelo). Le donazioni sono facoltative e non sbloccano funzionalità, abbonamenti o assistenza prioritaria.

