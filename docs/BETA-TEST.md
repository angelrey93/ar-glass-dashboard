# Beta testing / Collaudo beta

Do not test on a production/primary panel first. / Non testare subito sul pannello operativo.
Keep a backup; use a separate dashboard. / Conserva un backup; usa una dashboard separata.

| Check / Verifica | Pass criteria / Risultato atteso |
|---|---|
| Install and reload / Installazione e ricarica | All card types register; no duplicate resource / Nessuna risorsa duplicata |
| Wizard / Procedura guidata | Areas detected, manual selection works, new dashboard created, existing dashboards untouched / Aree, selezione, creazione senza modificare dashboard esistenti |
| Rooms / Stanze | Each tile opens correct subview; selected entities match / Pagina ed entità corrette |
| Language / Lingua | IT, EN, fallback; custom names preserved / Nomi personalizzati conservati |
| Phone and tablet / Telefono e tablet | No overflow, overlapping controls or unreadable text / Nessuna sovrapposizione |
| Read-only first / Sola lettura | Temperature, humidity, power, battery and offline states correct / Valori e stati corretti |
| Non-critical device / Dispositivo non critico | Verify service outcome against native HA controls / Verificare esito con controlli nativi |
| Advanced controls / Comandi avanzati | Verify supported capabilities, confirmations and unavailability one by one / Verificare capacità, conferme e assenze |
| Restart / Riavvio | Dashboard still opens and edits persist / Configurazione persistente |

Report HA version, browser/device, card type, language, steps, expected and observed behavior. Redact personal data and never share credentials, private URL, camera images or maps. / Indicare versione HA, dispositivo/browser, card, lingua, passaggi ed esito. Non condividere dati personali o credenziali.
