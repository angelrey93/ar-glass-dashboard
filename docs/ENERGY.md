# Energy center / Centro energia — v0.6

## Italiano

Il centro energia è una scheda in sola lettura. Non sostituisce il pannello Energia nativo né crea sensori, tariffe o misuratori. Usa i valori registrati dalle integrazioni di Home Assistant.

### Configurazione
- Nuova dashboard: nella procedura guidata abilita **Energia** e scegli una scheda per oggi, settimana, mese, anno, potenza o storico (facoltativi). I suggerimenti usano nome, periodo e unità di misura; usa la ricerca per nome, dispositivo o area oppure «Mostra tutti i sensori compatibili». Controlla sempre che il sensore rappresenti il periodo corretto: in modalità rapida il pulsante «Usa i suggerimenti per i totali» compila solo i campi con un unico candidato di periodo, senza sovrascrivere valori già selezionati. Controlla il riepilogo; la compatibilità delle unità non garantisce il significato del sensore.
- Dashboard esistente: apri la pagina Energia in modifica. Sostituisci solo la vecchia card riepilogativa degli elettrodomestici con **AR Glass Dashboard · Centro energia**. Non eliminare la dashboard. Conserva gli ID dei sensori già impostati e il percorso della pagina.
- Il wizard e l’editor consentono di scegliere più sensori per dispositivo, distinti per giorno, settimana, mese e anno. Il gruppo potenza per dispositivo è facoltativo. Seleziona un sensore per dispositivo e per unità, evitando doppioni o totali che includono gli stessi consumi.

Esempio YAML (sostituisci gli ID dimostrativi con i tuoi sensori; rimuovi i campi non disponibili):

```yaml
type: custom:ar-glass-universal-energy
name: Centro energia
giorno_kwh: sensor.example_energy_today
giorno_eur: sensor.example_cost_today
settimana_kwh: sensor.example_energy_week
settimana_eur: sensor.example_cost_week
mese_kwh: sensor.example_energy_month
mese_eur: sensor.example_cost_month
anno_kwh: sensor.example_energy_year
anno_eur: sensor.example_cost_year
power_entity: sensor.example_total_power
history_entity: sensor.example_cumulative_energy
device_giorno_entities:
  - sensor.example_fridge_energy_today
  - sensor.example_fridge_cost_today
device_mese_entities:
  - sensor.example_fridge_energy_month
  - sensor.example_fridge_cost_month
device_power_entities:
  - sensor.example_fridge_power
grid_options:
  columns: full
  rows: auto
```

Per le dashboard Sections su tablet, configura la sezione del centro energia con larghezza di due colonne se disponibile; su smartphone la card si adatta alla larghezza disponibile.

### Valori e storico
- Le card Home energia oggi/mese mostrano il costo (se selezionato) altrimenti il consumo; gli importi EUR/€ sono formattati a due decimali dalla v0.6.3. Modificare la scheda Energia non riconfigura automaticamente le singole card Home già esistenti: modificale se necessario.
- Energia: Wh, kWh, MWh convertiti in kWh. Potenza: W o kW convertiti in W. Costi: sensori EUR o €; nessuna stima tariffaria.
- I riepiloghi per periodo sono i valori dei sensori di periodo configurati (non somme dei dispositivi). Le barre per dispositivo sono relative al massimo del gruppo, non percentuali del consumo totale. I sensori senza valori o con unità incompatibili mostrano “—”.
- Lo storico è facoltativo: seleziona un **contatore cumulativo** di energia con `state_class: total_increasing` o `total` e statistiche Recorder disponibili. Le variazioni positive per intervallo arrivano da Recorder; valori nulli o negativi non vengono convertiti in consumo. Non vengono calcolati costi storici dalla tariffa attuale.
- I grafici rappresentano finestre mobili (24 ore, 7 giorni, 30 giorni e 365 giorni), non necessariamente gli stessi intervalli calendariali dei sensori di riepilogo. Intervalli mancanti non sono zero; l'intervallo in corso può essere parziale. Tocca una barra o seleziona un intervallo nel menu per leggerne il valore.
- Se Recorder non dispone delle statistiche o la richiesta fallisce, viene mostrato un messaggio e i valori correnti restano utilizzabili.

## English

The energy center is a read-only card, not a replacement for the native Energy dashboard. It does not create meters, calculate tariffs or change devices.

New dashboards: enable Energy in the wizard and use the period tabs. Suggestions use names, periods and units; search by name, device or area or show all compatible sensors. Verify the period and meaning of each sensor; in Quick setup the explicit suggestion button fills only unique period-total candidates and preserves manual selections. Verify the meaning of each suggested sensor. Select one total per unit and multiple per-device sensors for each period, optional total power and cumulative history meter. Existing dashboards: edit the Energy page, replace only the old aggregate appliance card with `custom:ar-glass-universal-energy`, retaining existing sensor IDs and view path. The YAML example above uses fictional IDs; replace or omit them. The card editor also accepts explicitly selected per-device sensors for each period and optional power sensors.

Home day/month metrics display cost if selected, otherwise consumed energy. EUR overview values are formatted to two decimals since v0.6.3. Existing Home energy metrics and the Energy detail card may need separate entity edits. Energy units Wh/kWh/MWh are normalized to kWh; W/kW to W; cost requires EUR/€. Period totals are read directly from the selected sensors, never inferred from device rankings. Missing and incompatible values are not zero. Device bars compare values within each unit group, not shares of a whole.

Optional history uses Recorder interval changes from a cumulative energy meter with long-term statistics (`state_class: total_increasing` or `total`). The rolling windows (24 hours, 7 days, 30 days, 365 days) may differ from calendar-period sensors. Negative or missing changes are not treated as consumption. Click a bar or select an interval to inspect it. Historical costs are not estimated. Real installation validation remains pending.
