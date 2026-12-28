# Release candidate checklist / Checklist release candidate

## v1.0.0-rc.5

The project remains independent and experimental until the real-device checks below are completed. / Il progetto resta indipendente e sperimentale finché non vengono completate le prove reali.

[RC5 release](https://github.com/angelrey93/ar-glass-dashboard/releases/tag/v1.0.0-rc.5) · [Automated workflow run: passed](https://github.com/angelrey93/ar-glass-dashboard/actions/runs/52315811068). These tests do not certify a real HA installation. / I test automatici non certificano un impianto HA reale.

### Code review / Revisione codice

- Verify robot setup, a working battery reading, cleaning options and active map on a real integration. / Verifica configurazione robot, lettura batteria, opzioni di pulizia e mappa attiva su un’integrazione reale.

- Check source-to-bundle reproduction and syntax; run Node and browser regression tests. / Verifica build, sintassi e test.
- Check security center and Home confirmation, native PIN/disarm, valid entity and capability checks, administrator-only wizard writes. / Allarmi, PIN, permessi, rifiuto comandi non validi.
- Check local-only map URLs and cleanup of stale map requests/object URLs; confirm microphone use only on an explicit call and release after ending. / Mappe locali, gestione risorse, microfono.
- Check repeated updates and navigation, idle timers and narrow layouts. / Aggiornamenti ripetuti, navigazione e layout stretti.
- Check that diagnostic exports contain counts only. Treat configuration backups as private. / Diagnostica anonima, backup privati.
- Packaging: module at repository root and valid hacs.json filename; no additional mandatory card library. See [official dashboard packaging](https://contributors.home-assistant.io/marketplace/guides/dashboard/) and [Marketplace release guidance](https://contributors.home-assistant.io/marketplace/guides/releases/).

### Real-device matrix / Matrice prove reali

| Test | Pass criteria / Esito atteso | Status |
|---|---|---|
| Home Assistant Container, existing dashboard | Update retains room paths and manual edits / conservazione | Pending |
| Fresh installation using Marketplace / HACS where applicable | New empty dashboard, guided setup, no duplicate resource / installazione nuova | Pending |
| iOS Safari and Home Assistant app | Home and rooms, 2-column compact cards, no clipped temperature or icon / nessun taglio | Pending |
| iPad portrait and landscape | Controls and dialogs usable / comandi accessibili | Pending |
| Another household / different integrations | Suggested rooms/entities, lights, switches, covers, HVAC, unavailable states / dispositivi diversi | Pending |
| Heating and vacuum | Supported commands only; canceled/invalid action sends nothing; maps and stream cleanup / verifica supervisionata | Pending |
| Security and intercom | Cancel confirmation first; native PIN/disarm; supervised non-critical checks; microphone stops / annullamento e test supervisionati | Pending |
| Floor plan upload and placement | Upload PNG/JPG, verify marker positions after reload and day/night switching; verify existing local image and temperature marker navigation / Caricamento, posizioni, cambio giorno/notte | Pending |
| Energy and diagnostics | Correct sensor units, missing data and anonymized summary / unità e diagnostica | Pending |
| Upgrade and rollback | Backup, install/rollback module, retain dashboard config and native controls / ripristino | Pending |

Record HA version, installation type, browser/OS, result and anonymized diagnostic counts. Automated Chromium checks simulate browsers, not an actual HA/iOS installation. No minimum HA version is certified yet.

### Rollback / Ripristino

A separate dashboard isolates configuration, not the shared JavaScript module. Use a separate HA instance for version comparison when possible. Before changing version, back up raw dashboard configuration locally and record the working resource/version. Reinstall the previous tested version via its installation method (or replace the manual JS module), update the resource cache parameter if manual, reload, and confirm the native HA controls work. Restore the configuration backup through HA's raw editor only if needed. Do not remove unrelated resources or share backup contents.

Una dashboard separata isola la configurazione, non il modulo JavaScript condiviso. Per confrontare versioni usa, quando possibile, un'istanza HA separata. Prima di aggiornare, esporta la configurazione grezza e annota la risorsa/versione funzionante. Reinstalla la versione precedente col metodo usato, ricarica completamente il browser e verifica i controlli nativi. Ripristina la configurazione grezza solo se necessario. Non rimuovere risorse di altri progetti e non condividere il backup.

Do not mark 1.0 stable until the above real-device evidence is adequate. / Non contrassegnare la 1.0 come stabile finché non ci sono prove reali sufficienti.
