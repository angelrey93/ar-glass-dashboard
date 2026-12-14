<div align="center">
  <img src="assets/logo.svg" width="120" alt="AR Glass Dashboard logo">

# AR Glass Dashboard

**Your home. Your style. Your control.**

A glass-style, customizable dashboard and card collection for Home Assistant.

![Status: beta](https://img.shields.io/badge/status-public%20beta-orange)
![License: MIT](https://img.shields.io/badge/license-MIT-blue)
![Languages: IT EN](https://img.shields.io/badge/languages-IT%20%7C%20EN-7dd3fc)

[English](#english) · [Italiano](#italiano)
</div>

## English

> **Public beta v0.5.1.** Automated simulated checks passed. The complete real-device and multi-household test is pending. Start with a separate test dashboard and non-critical devices. The project is independent and not affiliated with Home Assistant or HACS.

### Features

- Guided setup discovers Home Assistant areas and suggests entities, then creates a personalized dashboard with individual room pages.
- Responsive glass cards, configurable names, icons, colors, layouts and visual color pickers.
- Automatic Italian or English from the Home Assistant profile (other languages fall back to English).
- 17 catalog cards: overview, room, setup, light, switch, climate, thermostat, cover, media, appliance/energy, sensors/air, batteries, floor plan, security, intercom, robot and vacuum.
- No account, subscription, private floor plan or hardcoded household entities required.
- One JavaScript bundle, no Mushroom, Button Card, Card Mod, Layout Card, ApexCharts or Browser Mod required.

### Install using HACS (custom repository)

1. Open HACS, open the three-dot menu and choose **Custom repositories**.
2. Add `https://github.com/angelrey93/ar-glass-dashboard` and select **Dashboard**.
3. Download AR Glass Dashboard and reload Home Assistant in the browser.
4. Verify the JavaScript module resource is registered. HACS manages its resource path; do not register a second manual copy.
5. Follow the guided setup below.

This is a custom repository, not a listing in the default HACS catalog. See the [HACS custom repository guide](https://hacs.dev/docs/faq/custom_repositories/).

### Manual installation

1. Download `ar-glass-dashboard.js` from the repository.
2. Copy it to `/config/www/ar-glass-dashboard/ar-glass-dashboard.js` on Home Assistant (create the directory if needed).
3. Open **Settings → Dashboards → Resources** (enable advanced mode in your profile if necessary).
4. Add `/local/ar-glass-dashboard/ar-glass-dashboard.js?v=0.5.1` as a **JavaScript module**. Reload the browser.
5. Update an older Universal installation by replacing its existing resource rather than loading both bundles. Existing card IDs remain compatible.

### Guided setup

1. Create a separate, empty dashboard in Home Assistant.
2. Edit it, add a card, and search for **AR Glass Dashboard · Guided setup**. Alternatively paste [setup-dashboard.yaml](setup-dashboard.yaml) into the raw dashboard editor.
3. Choose home name, weather entity (optional), appearance and layout.
4. Select rooms, assign devices and choose which optional centers to include.
5. Review the configuration and create the dashboard. An administrator is needed for automatic creation. If the wizard cannot save, copy its generated configuration to a new dashboard using the raw editor.
6. Open a room to access its dedicated page. Edit individual cards to select or change their entities. Existing dashboards and custom names remain unchanged.

### Requirements and dependencies

Only Home Assistant and the AR Glass Dashboard JavaScript module are required for the core dashboard. HACS is optional (recommended for installation). The basic cards do not require any additional custom-card libraries. Devices must already be integrated in Home Assistant. The optional audio intercom is the exception: it requires a compatible WebRTC Camera/go2rtc setup and the necessary browser permissions.

### Privacy and user data

- The project does not implement analytics, advertising, telemetry, an AR Glass account, or an AR Glass cloud backend.
- The wizard reads the areas, devices and entities available to the logged-in Home Assistant user and stores the selected dashboard configuration in that user's Home Assistant instance, using its existing authorization. Copying the configuration to the clipboard is a user-initiated action.
- The project package contains generic examples only; there are no personal floor plans, private household entity IDs, private server addresses or embedded credentials.
- Optional integrations can communicate with their own services. Robot map images are retrieved from the configured Home Assistant entity's image URL. The intercom uses the configured WebRTC stream and requests the microphone only when the call is started; microphone tracks are stopped when the call ends. No additional analytics or export to an AR Glass service is implemented.
- Dashboard access and retention are managed by Home Assistant and its integrations. Do not share private URLs, names, tokens, maps, camera images or unredacted configurations in public GitHub issues.
- This is a source-code review of the beta, not a security certification or a guarantee about third-party integrations.

### Compatibility and safety

- Requires Home Assistant with Sections dashboards and Lovelace resources. No minimum version is claimed until real installations are tested.
- Energy cost cards require existing kWh and cost sensors. Floor plan images are provided by you; upload them to your own `www` directory.
- Intercom audio requires a compatible configured WebRTC/go2rtc integration with browser permissions and HTTPS. Vendor-specific features need compatible entities; test basic controls first.
- Security actions need compatible alarm entities. PIN entry is delegated to Home Assistant; do not use the beta as the sole security interface.
- Test heating, opening controls and appliance switches carefully. Test with monitoring only before enabling device commands. Back up the dashboard; never install on a primary control panel without validating first.

See [beta test checklist](docs/BETA-TEST.md), [changelog](CHANGELOG.md), and [security policy](SECURITY.md).

## Italiano

> **Beta pubblica v0.5.1.** I controlli automatici simulati sono riusciti. Il collaudo completo su dispositivi reali e abitazioni diverse è ancora da effettuare. Inizia con una dashboard di prova separata e dispositivi non critici. Progetto indipendente, non affiliato a Home Assistant o HACS.

### Funzioni

- Configurazione guidata con rilevamento delle aree, proposta dei dispositivi e creazione di pagine dedicate alle stanze.
- Interfaccia Glass responsive, nomi, icone, colori, layout e selettori cromatici configurabili.
- Italiano e inglese automatici dal profilo Home Assistant; le altre lingue usano l'inglese.
- 17 card nel catalogo: riepilogo, stanze, configurazione, illuminazione, interruttori, climatizzazione, termostato, tapparelle, multimedia, energia, sensori/aria, batterie, planimetria, sicurezza, citofono, robot e aspirapolvere.
- Nessun account esterno, abbonamento, planimetria privata o entità fissa richiesta.
- Un solo file JavaScript: non richiede Mushroom, Button Card, Card Mod, Layout Card, ApexCharts o Browser Mod.

### Installazione tramite HACS (repository personalizzato)

1. Apri HACS, menu con tre puntini, **Repository personalizzati**.
2. Inserisci `https://github.com/angelrey93/ar-glass-dashboard` e seleziona **Dashboard**.
3. Scarica AR Glass Dashboard e ricarica Home Assistant.
4. Verifica che la risorsa JavaScript sia registrata da HACS. Non aggiungere una seconda copia manuale.
5. Segui la configurazione guidata.

Il progetto è predisposto come repository personalizzato; non è ancora presente nel catalogo HACS predefinito. [Guida ufficiale](https://hacs.dev/docs/faq/custom_repositories/).

### Installazione manuale

1. Scarica `ar-glass-dashboard.js` dal repository.
2. Copialo in `/config/www/ar-glass-dashboard/ar-glass-dashboard.js` (crea la cartella se mancante).
3. In Home Assistant apri **Impostazioni → Dashboard → Risorse** (se necessario abilita la modalità avanzata nel profilo).
4. Aggiungi `/local/ar-glass-dashboard/ar-glass-dashboard.js?v=0.5.1` come **Modulo JavaScript**. Ricarica il browser.
5. Se possiedi una precedente installazione Universal, sostituisci la risorsa esistente. Gli ID tecnici delle card rimangono compatibili.

### Configurazione guidata

1. Crea una dashboard vuota separata.
2. In modifica aggiungi una card e cerca **AR Glass Dashboard · Configurazione guidata**. In alternativa incolla [setup-dashboard.yaml](setup-dashboard.yaml) nell'editor grezzo della dashboard.
3. Imposta nome, meteo (facoltativo), aspetto e layout.
4. Seleziona stanze, dispositivi e centri opzionali.
5. Controlla il riepilogo e completa la creazione. La procedura automatica richiede un amministratore. Se il salvataggio fallisce, copia la configurazione proposta in una nuova dashboard.
6. Tocca una stanza per aprirne la pagina e modifica le singole card per cambiare le entità.

### Requisiti e dipendenze

Per la dashboard base servono soltanto Home Assistant e il modulo JavaScript di AR Glass Dashboard. HACS è facoltativo (consigliato per l'installazione). Non occorrono altre custom card. I dispositivi devono già essere integrati in Home Assistant. Fa eccezione il citofono audio facoltativo, che richiede WebRTC Camera/go2rtc compatibili e le relative autorizzazioni del browser.

### Privacy e dati utente

- Il progetto non implementa pubblicità, analytics, telemetria, account AR Glass o un servizio cloud AR Glass.
- La configurazione guidata legge le aree, i dispositivi e le entità accessibili all'utente collegato a Home Assistant; salva la configurazione selezionata nella sua istanza, usando le autorizzazioni esistenti. La copia della configurazione negli appunti viene avviata dall'utente.
- Il pacchetto contiene esempi generici: niente planimetrie personali, ID delle entità domestiche private, indirizzi privati del server o credenziali incorporate.
- Le integrazioni facoltative possono comunicare con i propri servizi. Le mappe del robot sono recuperate dall'URL immagine dell'entità configurata. Il citofono usa lo stream WebRTC configurato e richiede il microfono all'avvio della chiamata; le tracce audio del microfono vengono fermate al termine. Non è implementato un invio aggiuntivo a servizi AR Glass.
- Accessi e conservazione delle configurazioni sono gestiti da Home Assistant e dalle sue integrazioni. Non condividere URL privati, nomi, token, mappe, immagini delle telecamere o configurazioni non anonimizzate nelle issue pubbliche di GitHub.
- Il controllo del codice della beta non costituisce una certificazione di sicurezza né una garanzia relativa alle integrazioni di terzi.

### Compatibilità e sicurezza

- Richiede Home Assistant con dashboard a sezioni e risorse Lovelace. La versione minima non è ancora certificata.
- I costi energetici richiedono sensori kWh ed euro già configurati. Le immagini della planimetria sono fornite dall'utente nella propria cartella `www`.
- Citofono audio: integrazione WebRTC/go2rtc compatibile, HTTPS e permessi del browser. Le funzioni specifiche dei produttori richiedono entità compatibili; prima provare i controlli base.
- PIN e disarmo restano gestiti dal pannello nativo di Home Assistant. Non usare la beta come unica interfaccia di sicurezza.
- Prima verificare la sola visualizzazione e poi i comandi, soprattutto per riscaldamento, aperture e prese. Conservare un backup e non sostituire la dashboard operativa senza collaudo.

[Vedi la checklist di collaudo](docs/BETA-TEST.md) · [Changelog](CHANGELOG.md) · [Sicurezza](SECURITY.md).

## Development / Sviluppo

The root bundle is rebuilt from the source files in lexical order:
```sh
node tools/build.cjs
node --check ar-glass-dashboard.js
node tools/test-localization-node.cjs
```

The dependency-free test exercises catalog registration, editor schemas, guided setup, localization, switch state and selected visual states. It does not operate real devices. Optional browser tests: install Playwright with Chromium and run `node tools/test-localization.cjs`.

License: [MIT](LICENSE). Contributions and reproducible beta reports are welcome. Donations will be configured later.
