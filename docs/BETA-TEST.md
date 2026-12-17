# Beta testing / Collaudo beta

Do not test on a production/primary panel first. / Non testare subito sul pannello operativo.
Keep a backup; use a separate dashboard. / Conserva un backup; usa una dashboard separata.

| Check / Verifica | Pass criteria / Risultato atteso |
|---|---|
| Marketplace (HA 2026.11+) / HACS (older versions) / Manual | Add repository, install module, reload, open guided setup; no duplicate resource or changes to existing dashboards / Aggiunta repository, installazione modulo, ricarica e avvio procedura guidata; niente risorse duplicate o modifiche alle dashboard esistenti |
| Wizard / Procedura guidata | Areas detected, manual selection works, new dashboard created, existing dashboards untouched / Aree, selezione, creazione senza modificare dashboard esistenti |
| Rooms / Stanze | Each tile opens correct subview; selected entities match / Pagina ed entità corrette |
| Language / Lingua | IT, EN, fallback; custom names preserved / Nomi personalizzati conservati |
| Energy center / Centro energia | Correct kWh, W and EUR units; zero vs unavailable; Recorder data, error and empty states; day/week/month/year device selection / Unità corrette, zero distinto da assente, storico e sensori per periodo |
| Phone and tablet / Telefono e tablet | No overflow, overlapping controls or unreadable text / Nessuna sovrapposizione |
| Read-only first / Sola lettura | Temperature, humidity, power, battery and offline states correct / Valori e stati corretti |
| Non-critical device / Dispositivo non critico | Verify service outcome against native HA controls / Verificare esito con controlli nativi |
| Advanced controls / Comandi avanzati | Verify supported capabilities, confirmations and unavailability one by one / Verificare capacità, conferme e assenze |
| Restart / Riavvio | Dashboard still opens and edits persist / Configurazione persistente |

Report HA version, installation method (Marketplace, HACS or manual), browser/device, card type, language, steps, expected and observed behavior. Redact personal data and never share credentials, private URL, camera images or maps. / Indicare versione HA, metodo di installazione (Marketplace, HACS o manuale), dispositivo/browser, card, lingua, passaggi ed esito. Non condividere dati personali o credenziali.
