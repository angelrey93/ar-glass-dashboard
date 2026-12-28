# Beta testing / Collaudo beta

Do not test on a production/primary panel first. / Non testare subito sul pannello operativo.
Keep a backup; use a separate dashboard for first-time setup. On an existing AR Glass installation, prefer a separate HA instance for version testing: updating the shared JavaScript resource can affect all AR Glass dashboards. / Conserva un backup; usa una dashboard separata per la prima configurazione. Se AR Glass è già installata, prova nuove versioni preferibilmente su un'altra istanza HA: il modulo JavaScript è condiviso.

| Check / Verifica | Pass criteria / Risultato atteso |
|---|---|
| Marketplace (HA 2026.11+) / HACS (older versions) / Manual | Add repository, install module, reload, open guided setup; no duplicate resource or changes to existing dashboards / Aggiunta repository, installazione modulo, ricarica e avvio procedura guidata; niente risorse duplicate o modifiche alle dashboard esistenti |
| Wizard / Procedura guidata | Areas detected, manual selection works, new dashboard created, existing dashboards untouched / Aree, selezione, creazione senza modificare dashboard esistenti |
| Quick vs full setup / Modalità rapida e completa | Switch modes without losing selections; weather available in both / Cambio modalità senza perdita delle scelte, meteo presente |
| Rooms / Stanze | Each tile opens correct subview; selected entities match / Pagina ed entità corrette |
| Language / Lingua | IT, EN, fallback; custom names preserved / Nomi personalizzati conservati |
| Energy center / Centro energia | Correct kWh, W and EUR units; zero vs unavailable; Recorder data, error and empty states; day/week/month/year device selection / Unità corrette, zero distinto da assente, storico e sensori per periodo |
| Air and humidity / Aria e umidità | Filtered candidates, linked Home values update after detail page changes; missing data stays unavailable / Sensori pertinenti, valori Home sincronizzati, dati mancanti distinti |
| Weather and monetary metrics / Meteo e costi | Correct weather entity or explicit absence; EUR two decimal places / Entità meteo corretta o assente, euro con due decimali |
| Home alarm / Allarme Home | Supported modes, native PIN/disarm, canceled confirmation sends no command / Modi supportati, PIN e disarmo nativi, nessun comando se annullato |
| Intercom / Citofono | Dedicated Ding or event; audio optional; canceled release sends no command; stop/timeout / Ding o evento specifico, audio facoltativo, annullamento senza comando, fine chiamata. [Guide](INTERCOM.md) |
| Package update / Aggiornamento | Existing cards unchanged in config; no duplicate resources; new missing cards added explicitly / Config esistente preservata, nessuna risorsa doppia, nuove card aggiunte esplicitamente |
| Phone and tablet / Telefono e tablet | No overflow, overlapping controls or unreadable text / Nessuna sovrapposizione |
| Read-only first / Sola lettura | Temperature, humidity, power, battery and offline states correct / Valori e stati corretti |
| Non-critical device / Dispositivo non critico | Verify service outcome against native HA controls / Verificare esito con controlli nativi |
| Advanced controls / Comandi avanzati | Verify supported capabilities, confirmations and unavailability one by one / Verificare capacità, conferme e assenze |
| Permanent settings / Impostazioni permanenti | New wizard includes Settings; rename a room without changing its path; add a device and save without recreation / Pagina Impostazioni, rinomina e aggiunta senza ricreazione |
| Backup and merge / Backup e unione | Export before saving; preserve unrelated custom card/view, reject conflicting and concurrent edits; verify non-admin cannot save / Backup, preservare aggiunte manuali e bloccare conflitti e utenti non amministratori |
| Legacy adoption / Migrazione | Add management card to compatible old dashboard; review recovered selections, save only the test dashboard / Recuperare e verificare le selezioni, salvare solo la dashboard di prova |
| Device synchronization / Sincronizzazione | Scan after adding a new entity or area; distinguish new vs unselected, exclude technical controls, identify missing/unavailable/moved entities, add or move only after explicit choice; no registry writes / Ricerca, nuove entità, segnalazioni e modifiche esplicite; nessuna scrittura nei registri |
| Custom settings path / URL impostazioni | Rename settings URL, then open and save; reject multiple management cards / Rinomina URL, salvataggio, blocco card multiple |
| Diagnostics / Diagnostica | Check saved config, missing/unavailable entities and dangling internal links; anonymous summary contains only counts, no names/IDs/URLs; no commands or writes / Controllo sola lettura, riepilogo anonimo |
| Narrow cards / Card strette | Test long names, monetary values and room temperature at 320, 390, 768 and 1100 px; no horizontal overflow / Verifica su smartphone e tablet, senza sbordamenti |
| Visual floor plan / Planimetria | Upload valid local image, reject invalid/remote paths, visually position markers, preserve existing map on managed save; day/night preview and phone tap / Caricamento, posizionamento, conservazione mappa |
| Temperature map navigation / Temperatura sulla mappa | Select temperature sensor and room, tap opens correct local room; other indicators open native panel / Sensore e stanza, navigazione corretta, altri indicatori invariati |
| Restart / Riavvio | Dashboard still opens and edits persist / Configurazione persistente |

Report HA version, installation method (Marketplace, HACS or manual), browser/device, card type, language, steps, expected and observed behavior. Redact personal data and never share credentials, private URL, camera images or maps. / Indicare versione HA, metodo di installazione (Marketplace, HACS o manuale), dispositivo/browser, card, lingua, passaggi ed esito. Non condividere dati personali o credenziali.
