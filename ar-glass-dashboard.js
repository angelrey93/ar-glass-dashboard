(() => {
const en={
  "Apri stanza al tocco":"Open room on tap",
  "Pannello entità (predefinito)":"Entity panel (default)",
  "Stanza non rilevata":"Room not detected",
  "Solo gli indicatori di temperatura possono aprire una stanza.":"Only temperature markers can open a room.",
  "Nessuna stanza rilevata. Configura le stanze nella procedura guidata.":"No rooms detected. Configure rooms in guided setup.",
  "Immagini della planimetria":"Floor plan images",
  "Carica una foto o un disegno direttamente in Home Assistant. La mappa notturna è facoltativa.":"Upload a photo or drawing directly to Home Assistant. The night image is optional.",
  "Giorno":"Day",
  "Notte (facoltativa)":"Night (optional)",
  "Carica immagine":"Upload image",
  "Immagine selezionata":"Image selected",
  "Percorso immagine non valido":"Invalid image path",
  "Rimuovi immagine":"Remove image",
  "Usa un percorso esistente":"Use an existing path",
  "Percorso locale immagine":"Local image path",
  "Le immagini restano su Home Assistant: non condividere i loro URL. I percorsi immagine possono essere accessibili a chi conosce il link.":"Images stay on Home Assistant: do not share their URLs. Image paths may be accessible to anyone who knows the link.",
  "Caricamento non disponibile: accedi come amministratore oppure usa un percorso locale.":"Upload unavailable: sign in as an administrator or use a local path.",
  "Posiziona gli indicatori":"Position markers",
  "Aggiungi un indicatore, scegli l’entità e tocca la mappa nel punto desiderato. Tocca un indicatore per spostarlo.":"Add a marker, select its entity, and tap the desired location on the map. Tap a marker to move it.",
  "Carica un’immagine per vedere l’anteprima.":"Upload an image to see the preview.",
  "Immagine non caricata. Verifica il percorso.":"Image could not load. Check the path.",
  "Posizione precisa (facoltativa)":"Precise position (optional)",
  "Scegli PNG, JPG o GIF fino a 9 MB.":"Choose PNG, JPG or GIF up to 9 MB.",
  "Caricamento immagine…":"Uploading image…",
  "Immagine caricata. Salva la dashboard per utilizzarla.":"Image uploaded. Save the dashboard to use it.",
  "Caricamento non riuscito. Usa un percorso /local/ già disponibile.":"Upload failed. Use an existing /local/ path.",
  "Modifica la planimetria esistente direttamente dalla card Home.":"Edit the existing floor plan directly from the Home card.",
  "Inserisci solo il nome dello stream go2rtc.":"Enter only the go2rtc stream name.",
  "Mappa troppo grande":"Map is too large",
  "Impostazioni AR Glass":"AR Glass settings",
  "Confermi l’attivazione dell’allarme?": "Confirm arming the alarm?",
  "Discreta": "Fair",
  "Centro sicurezza": "Security center",
  "Centro pulizia": "Cleaning center",
  "Sottotitolo": "Subtitle",
  "Percorso pagina": "Page path",
  "Zone Ecovacs (avanzato)": "Ecovacs zones (advanced)",
  "stanze selezionate": "rooms selected",
  "Security Center": "Security Center",
  "Cleaning Center": "Cleaning Center",
  "regolari": "normal",
  "anomalie": "alerts",
  "inattivi": "inactive",
  "attivi": "active",
  "chiuse": "closed",
  "aperte": "open",
  "Frigorifero": "Refrigerator",
  "Forno": "Oven",
  "Asciugatrice": "Dryer",
  "TV camera": "Bedroom TV",
  "TV cameretta": "Kids’ room TV",
  "Luce cameretta": "Kids’ room light",
  "Scrivania": "Desk",
  "Compressore": "Compressor",
  "Albero": "Tree",
  "Dispositivo personalizzato": "Custom device",
  "Oggi": "Today",
  "Settimana": "Week",
  "Mese": "Month",
  "Anno": "Year",
  "Alimentazione": "Power",
  "Potenza istantanea": "Instantaneous power",
  "Elettrodomestico": "Appliance",
  "Nome visualizzato (opzionale)": "Display name (optional)",
  "Icona (opzionale)": "Icon (optional)",
  "Energia oggi (kWh)": "Energy today (kWh)",
  "Costo oggi": "Cost today",
  "Energia settimana (kWh)": "Energy this week (kWh)",
  "Costo settimana": "Cost this week",
  "Energia mese (kWh)": "Energy this month (kWh)",
  "Costo mese": "Cost this month",
  "Energia anno (kWh)": "Energy this year (kWh)",
  "Costo anno": "Cost this year",
  "Sensore potenza (sostituisce quello automatico)": "Power sensor (overrides automatic detection)",
  "Mostra interruttore alimentazione": "Show power switch",
  "Entità interruttore (sostituisce quella automatica)": "Switch entity (overrides automatic detection)",
  "Richiedi conferma per il comando": "Require command confirmation",
  "Nascondi potenza istantanea": "Hide instantaneous power",
  "Nascondi settimana": "Hide week",
  "Nascondi anno": "Hide year",
  "Nascondi costi in euro": "Hide costs in euros",
  "Configurazione mancante": "Missing configuration",
  "Profilo non valido": "Invalid profile",
  "Sensore potenza non valido": "Invalid power sensor",
  "Interruttore non valido": "Invalid switch",
  "ATTENZIONE: interrompere alimentazione o rete del server può arrestare Home Assistant e Pi-hole. Arresta Debian correttamente prima di spegnere. Continuare?": "WARNING: cutting server power or network access may stop Home Assistant and Pi-hole. Shut down Debian properly before turning off power. Continue?",
  "Spegnere": "Turn off",
  "Accendere": "Turn on",
  "Stato non confermato dal dispositivo": "State not confirmed by device",
  "Comando non riuscito": "Command failed",
  "Comando non riuscito.": "Command failed.",
  "Comando non riuscito. Riprova.": "Command failed. Try again.",
  "Alimentazione attiva": "Power on",
  "Alimentazione spenta": "Power off",
  "Interruttore non disponibile": "Switch unavailable",
  "Monitoraggio energetico": "Energy monitoring",
  "Spegni alimentazione": "Turn off power",
  "Accendi alimentazione": "Turn on power",
  "Potenza stimata compressore": "Estimated compressor power",
  "Seleziona un interruttore nell’editor.": "Select a switch in the editor.",
  "Seleziona il sensore di potenza corretto nell’editor.": "Select the correct power sensor in the editor.",
  "Spegnimento protetto: arrestare Debian prima di togliere corrente.": "Protected shutdown: shut down Debian before cutting power.",
  "unità assente": "missing unit",
  "sensore assente": "missing sensor",
  "Profilo: ": "Profile: ",
  "In attesa di conferma…": "Awaiting confirmation…",
  "Elettrodomestici": "Appliances",
  "Potenza, consumi e costi per periodo, con interruttore opzionale.": "Power, consumption and costs by period, with optional switch.",
  "Termovalvole": "Radiator thermostats",
  "Sensori temperatura": "Temperature sensors",
  "Sicurezza": "Security",
  "Diagnostica": "Diagnostics",
  "Altri dispositivi": "Other devices",
  "Batteria scarica": "Low battery",
  "Batteria non segnalata scarica": "Battery not reported low",
  "Attivo": "Active",
  "Disattivo": "Inactive",
  "Stato binario · percentuale non disponibile": "Binary state · percentage unavailable",
  "Dato non disponibile": "Data unavailable",
  "Riepilogo compatto": "Compact summary",
  "Centro batterie completo": "Full battery center",
  "Tutta la domotica": "All smart home devices",
  "Solo entità selezionate": "Selected entities only",
  "Nome": "Name",
  "Icona": "Icon",
  "Modalità di visualizzazione": "Display mode",
  "Percorso pagina batterie (per il riepilogo)": "Battery page path (for summary)",
  "Gruppo di dispositivi": "Device group",
  "Soglia di attenzione (≤)": "Warning threshold (≤)",
  "Soglia critica (≤)": "Critical threshold (≤)",
  "Mostra solo problemi e dati mancanti": "Show issues and missing data only",
  "Rileva automaticamente le batterie": "Automatically detect batteries",
  "Aggiungi entità batteria": "Add battery entities",
  "Escludi entità": "Exclude entities",
  "Modalità non valida": "Invalid mode",
  "Inserire un percorso locale valido, es. /ar-glass-universal-lab/batterie": "Enter a valid local path, e.g. /ar-glass-universal-lab/batterie",
  "La soglia critica non può superare quella di attenzione": "Critical threshold cannot exceed warning threshold",
  " critiche": " critical",
  " attenzione": " warning",
  "Da verificare": "Check required",
  "Dati mancanti": "Missing data",
  "Tutte OK": "All OK",
  "Nessun dato": "No data",
  "Apri ": "Open ",
  "Centro batterie": "Battery center",
  "basse": "low",
  "crit.": "crit.",
  " diagnostica · ": " diagnostic · ",
  " mancanti": " missing",
  " dispositivi monitorati": " monitored devices",
  "Buone": "Good",
  "Attenzione": "Warning",
  "Critiche": "Critical",
  "Nessun problema rilevato nei dispositivi selezionati.": "No issues detected in selected devices.",
  "Nessun dispositivo selezionato.": "No devices selected.",
  "Soglie: critica ≤ ": "Thresholds: critical ≤ ",
  "% · attenzione ≤ ": "% · warning ≤ ",
  "%. Diagnostica: ": "%. Diagnostics: ",
  " · dati mancanti: ": " · missing data: ",
  ". Le voci diagnostiche non sono conteggiate nei tre indicatori.": ". Diagnostic items are not included in the three indicators.",
  "Batterie da controllare": "Batteries to check",
  "Riepilogo Classic Glass o centro completo; rilevamento automatico e selezione manuale.": "Classic Glass summary or full center; automatic detection and manual selection.",
  "Aspetto": "Appearance",
  "Colore icona": "Icon color",
  "Colore sfondo": "Background color",
  "Ripristina predefinito": "Reset to default",
  "Personalizzato": "Custom",
  "Predefinito": "Default",
  "Apri": "Open",
  "Chiudi": "Close",
  "Posizione di apertura": "Opening position",
  "Apertura ": "Opening ",
  "Tapparella": "Cover",
  "Aperta": "Open",
  "Chiusa": "Closed",
  "In apertura": "Opening",
  "In chiusura": "Closing",
  "Non disponibile": "Unavailable",
  "Posizione non disponibile": "Position unavailable",
  "Tapparelle": "Covers",
  "Apertura, stop, chiusura e posizione supportata.": "Open, stop, close and supported position.",
  "Raffrescamento": "Cooling",
  "Deumidifica": "Dehumidify",
  "Riscaldamento": "Heating",
  "Ventilazione": "Fan",
  "Automatico": "Auto",
  "Spento": "Off",
  "Automatica": "Auto",
  "Silenziosa": "Quiet",
  "Ferme": "Off",
  "Verticale": "Vertical",
  "Orizzontale": "Horizontal",
  "3D · entrambe": "3D · both",
  "Normale": "Normal",
  "Assenza": "Away",
  "Temperatura desiderata": "Target temperature",
  "Diminuisci temperatura": "Decrease temperature",
  "Aumenta temperatura": "Increase temperature",
  "Annulla": "Cancel",
  "Conferma": "Confirm",
  "Modalità di funzionamento": "Operating mode",
  "Ventola e impostazioni": "Fan and settings",
  "Velocità ventola": "Fan speed",
  "Oscillazione alette": "Swing",
  "Programma": "Preset",
  "Seleziona un climatizzatore climate.": "Select a climate entity.",
  "Seleziona un sensore di temperatura.": "Select a temperature sensor.",
  "Climatizzatore": "Air conditioner",
  "Sensore temperatura ambiente": "Room temperature sensor",
  "Nome visualizzato": "Display name",
  "Opzionale: usa un sensore ambiente separato; altrimenti la temperatura del climatizzatore.": "Optional: use a separate room sensor; otherwise use the air conditioner temperature.",
  "Valore non valido: nessun comando inviato.": "Invalid value: no command sent.",
  "Incremento non valido: nessun comando inviato.": "Invalid step: no command sent.",
  "Valore non confermato da Home Assistant. Riprova o verifica il Daikin.": "Value not confirmed by Home Assistant. Retry or check the Daikin.",
  "Impostazione non confermata da Home Assistant.": "Setting not confirmed by Home Assistant.",
  "Ambiente · ": "Room · ",
  "Climatizzatore spento": "Air conditioner off",
  "Temperatura non regolabile": "Temperature not adjustable",
  "NON DISPONIBILE": "UNAVAILABLE",
  "SPENTO": "OFF",
  "RISCALDAMENTO": "HEATING",
  "IN ATTESA": "IDLE",
  "TERMOVALVOLA": "RADIATOR THERMOSTAT",
  " gradi Celsius": " degrees Celsius",
  "Anteprima · comandi disabilitati": "Preview · controls disabled",
  "Impostazione in corso · ": "Setting · ",
  "Rilascia per impostare · ": "Release to set · ",
  " °C attuali": " °C current",
  "Variazione ampia o temperatura massima: conferma ": "Large change or maximum temperature: confirm ",
  " °C. Nessun nuovo comando inviato.": " °C. No new command sent.",
  "In attesa di conferma HA · ": "Awaiting HA confirmation · ",
  "In attesa di conferma della nuova impostazione": "Awaiting confirmation of new setting",
  "Climatizzatore non disponibile": "Air conditioner unavailable",
  "Seleziona una modalità con temperatura regolabile": "Select a mode with adjustable temperature",
  "Confermato da HA · passo ": "Confirmed by HA · step ",
  "Conferma ": "Confirm ",
  "Climatizzazione": "Climate control",
  "Climatizzatore con selettore circolare, modalità, ventola, alette e programmi.": "Air conditioner with circular control, modes, fan, swing and presets.",
  "Immagine diurna (/local/...)": "Day image (/local/...)",
  "Immagine notturna (facoltativa)": "Night image (optional)",
  "Aggiungi indicatore": "Add marker",
  "Indicatore ": "Marker ",
  "Entità": "Entity",
  "Posizione orizzontale %": "Horizontal position %",
  "Posizione verticale %": "Vertical position %",
  "Mostra valore del sensore": "Show sensor value",
  "Rimuovi indicatore": "Remove marker",
  "Planimetria della casa": "Home floor plan",
  "Configura la tua immagine e gli indicatori.": "Configure your image and markers.",
  "Planimetria": "Floor plan",
  "Immagini personali giorno e notte e indicatori posizionabili.": "Custom day and night images with positionable markers.",
  "Citofono": "Intercom",
  "In attesa": "Idle",
  "Rispondi": "Answer",
  "Termina": "End",
  "Riattiva audio": "Enable audio",
  "Audio bloccato dal browser.": "Audio blocked by the browser.",
  "Conversazione · ": "Call · ",
  "Connessione · ": "Connecting · ",
  "Chiamata in arrivo": "Incoming call",
  "Evento non disponibile": "Event unavailable",
  "Apri Home Assistant in HTTPS per il microfono.": "Open Home Assistant over HTTPS to use the microphone.",
  "WebRTC Camera non caricato: controlla la risorsa.": "WebRTC Camera not loaded: check the resource.",
  "Microfono non autorizzato: ascolto soltanto.": "Microphone not authorized: listen only.",
  "Connessione audio non riuscita.": "Audio connection failed.",
  "Impossibile avviare WebRTC.": "Unable to start WebRTC.",
  "Tempo massimo raggiunto.": "Time limit reached.",
  "Vuoi aprire il porta?": "Do you want to open the door?",
  "Comando di apertura inviato.": "Open command sent.",
  "Apertura non riuscita.": "Opening failed.",
  "Nome stream go2rtc": "go2rtc stream name",
  "Sensore chiamata": "Call sensor",
  "Pulsante apertura": "Open button",
  "Durata massima (15–120 s)": "Maximum duration (15–120 s)",
  "Ring Intercom Audio con comandi compatti": "Ring Intercom audio with compact controls",
  "Rosa": "Pink",
  "Viola": "Purple",
  "Blu": "Blue",
  "Azzurro": "Light blue",
  "Verde": "Green",
  "Ambra": "Amber",
  "Dettagli luce": "Light details",
  "Luminosità": "Brightness",
  "Luminosità percentuale": "Brightness percentage",
  "Temperatura colore": "Color temperature",
  "Temperatura colore in kelvin": "Color temperature in kelvin",
  "Colore luce": "Light color",
  "Scegli un colore": "Choose a color",
  "Seleziona una luce.": "Select a light.",
  "Mostra luminosità": "Show brightness",
  "Mostra temperatura colore": "Show color temperature",
  "Mostra colori": "Show colors",
  "Seleziona luce": "Select light",
  "Comando in corso…": "Command in progress…",
  "Configura la scheda": "Configure the card",
  "Accesa": "On",
  "Spenta": "Off",
  "Acceso": "On",
  "Spegni ": "Turn off ",
  "Accendi ": "Turn on ",
  "Regolando luminosità o colore, la luce si accende.": "Adjusting brightness or color turns the light on.",
  "Illuminazione": "Lighting",
  "Luce Glass con luminosità, colori, temperatura colore ed editor visuale.": "Glass light with brightness, color, color temperature and visual editor.",
  "Dettagli dispositivo": "Device details",
  "Volume": "Volume",
  "Muto": "Mute",
  "Abbassa volume": "Volume down",
  "Alza volume": "Volume up",
  "Sorgente": "Source",
  "Precedente": "Previous",
  "Riproduci": "Play",
  "Pausa": "Pause",
  "Successivo": "Next",
  "Ferma": "Stop",
  "Dispositivo multimediale": "Media device",
  "Mostra comandi riproduzione": "Show playback controls",
  "Seleziona un dispositivo multimediale": "Select a media device",
  "Volume non ancora confermato": "Volume not yet confirmed",
  "In riproduzione": "Playing",
  "In pausa": "Paused",
  "Inattiva": "Idle",
  "Accensione non supportata": "Power on not supported",
  "Spegni": "Turn off",
  "Accendi": "Turn on",
  "Seleziona sorgente": "Select source",
  "In attesa di conferma volume": "Awaiting volume confirmation",
  "Multimedia": "Media",
  "TV e dispositivi multimediali, volume e sorgenti.": "TV and media devices, volume and sources.",
  "Sensore": "Sensor",
  "Intestazione e meteo": "Header and weather",
  "Intestazione stanza": "Room header",
  "Indicatore": "Metric",
  "Leggero": "Light",
  "Classico": "Classic",
  "Intenso": "Strong",
  "Intestazione e indicatori": "Header and metrics",
  "Alla base": "Docked",
  "Pulizia in corso": "Cleaning",
  "Ritorno alla base": "Returning to dock",
  "Errore": "Error",
  "Sconosciuto": "Unknown",
  "Robot aspirapolvere": "Robot vacuum",
  "Sensore batteria": "Battery sensor",
  "Area pulita": "Cleaned area",
  "Durata pulizia": "Cleaning duration",
  "Mappa": "Map",
  "Seleziona un robot": "Select a robot",
  "Comando inviato": "Command sent",
  "N/D": "N/A",
  "Avvia": "Start",
  "Visualizza mappa": "View map",
  "Robot, batteria, mappa e comandi rapidi": "Robot, battery, map and quick controls",
  "Apri stanza": "Open room",
  "Cucina": "Kitchen",
  "Luce": "Light",
  "Camera da letto": "Bedroom",
  "Cameretta": "Kids’ room",
  "Studio": "Office",
  "Corridoio": "Hallway",
  "Stanza": "Room",
  "Nome (opzionale)": "Name (optional)",
  "Percorso pagina stanza (opzionale)": "Room page path (optional)",
  "Umidità (facoltativa)": "Humidity (optional)",
  "Dispositivi della stanza": "Room devices",
  "Sensore temperatura": "Temperature sensor",
  "Termostato": "Thermostat",
  "Luce principale": "Main light",
  "Etichetta inferiore (opzionale)": "Bottom label (optional)",
  "Colore icona HEX (opzionale)": "Icon HEX color (optional)",
  "Colore sfondo HEX (opzionale)": "Background HEX color (optional)",
  "Effetto Glass": "Glass effect",
  "Controllo luce tramite etichetta inferiore": "Control light using bottom label",
  "Nascondi stato luce": "Hide light state",
  "Profilo stanza non valido": "Invalid room profile",
  "Entità non valida: ": "Invalid entity: ",
  "Inserire un percorso locale, es. /ar-glass-universal/living": "Enter a local path, e.g. /ar-glass-universal/living",
  "Colore HEX non valido: ": "Invalid HEX color: ",
  "Stanze": "Rooms",
  "Classic Glass: stanza con dispositivi selezionabili.": "Classic Glass: room with selectable devices.",
  "Sicurezza casa": "Home security",
  "Disattivato": "Disarmed",
  "In casa": "Armed home",
  "Fuori casa": "Armed away",
  "Notte": "Night",
  "Vacanza": "Vacation",
  "Attivazione in corso": "Arming",
  "Disattivazione in corso": "Disarming",
  "ALLARME ATTIVO": "ALARM TRIGGERED",
  "Stato sconosciuto": "Unknown state",
  "Richiesta foto inviata; la nuova immagine può richiedere tempo.": "Snapshot requested; the new image may take time.",
  "Comando inviato; attendere lo stato confermato.": "Command sent; wait for confirmed state.",
  "Comando non riuscito: ": "Command failed: ",
  "Entità assente": "Entity missing",
  "Disattiva": "Disarm",
  "Pannello allarme": "Alarm panel",
  "Disattivazione tramite pannello nativo: il PIN resta gestito da Home Assistant.": "Disarm via the native panel: the PIN remains managed by Home Assistant.",
  "Movimento": "Motion",
  "Nessun movimento": "No motion",
  "Manomissione": "Tamper",
  "Regolare": "Normal",
  "Nessun sensore selezionato": "No sensors selected",
  "Ultima fotografia": "Latest snapshot",
  "Diretta tramite pannello nativo": "Live via native panel",
  "Ultima fotografia disponibile": "Latest available snapshot",
  "Apri fotografia": "Open snapshot",
  "Apri telecamera": "Open camera",
  "Scatta nuova foto": "Take new snapshot",
  "Allarme principale": "Main alarm",
  "Allarme secondario": "Secondary alarm",
  "Porte e finestre": "Doors and windows",
  "Antimanomissione": "Tamper detection",
  "Telecamera principale": "Main camera",
  "Telecamera secondaria": "Secondary camera",
  "Telecamere": "Cameras",
  "Allarme Ring": "Ring alarm",
  "Allarme Blink": "Blink alarm",
  "Telecamera Ring": "Ring camera",
  "Telecamera Blink": "Blink camera",
  "Nessuno": "None",
  "Mostra antimanomissione": "Show tamper detection",
  "Mostra pulsante acquisizione Blink": "Show Blink snapshot button",
  " · seleziona entità": " · select entities",
  "Nessun PIN viene salvato. I comandi di disattivazione aprono il pannello nativo.": "No PIN is stored. Disarm commands open the native panel.",
  "Ring, Blink, sensori e telecamere": "Ring, Blink, sensors and cameras",
  "Non configurati": "Not configured",
  " N/D": " N/A",
  "Apri centro sicurezza →": "Open security center →",
  "Antimanomissione · ": "Tamper detection · ",
  "Qualità dell’aria": "Air quality",
  "Umidità": "Humidity",
  "Buona": "Good",
  "Media": "Medium",
  "Moderata": "Moderate",
  "Scarsa": "Poor",
  "Insalubre": "Unhealthy",
  "Molto scarsa": "Very poor",
  "Ottima": "Excellent",
  "Basso": "Low",
  "Alto": "High",
  "Valore attuale": "Current value",
  "Sensore singolo": "Single sensor",
  "Tipo di scheda": "Card type",
  "Entità (solo sensore singolo)": "Entity (single sensor only)",
  "Qualità dell’aria (sostituzione opzionale)": "Air quality (optional override)",
  "Umidità (sostituzione opzionale)": "Humidity (optional override)",
  "PM2.5 (sostituzione opzionale)": "PM2.5 (optional override)",
  "TVOC (sostituzione opzionale)": "TVOC (optional override)",
  "Entità sensore non valida": "Invalid sensor entity",
  "Monitoraggio ambientale": "Environmental monitoring",
  "Misurazione in tempo reale": "Real-time reading",
  "Seleziona un’entità nell’editor": "Select an entity in the editor",
  "Dati non disponibili: ": "Data unavailable: ",
  "Sensori e qualità dell’aria": "Sensors and air quality",
  "Qualità dell’aria, umidità, PM2.5, TVOC o sensore singolo.": "Air quality, humidity, PM2.5, TVOC or single sensor.",
  "Seleziona un interruttore o un input booleano.": "Select a switch or input boolean.",
  "Richiedi conferma prima del comando": "Require confirmation before command",
  "Richiede una conferma prima di azionare il dispositivo.": "Requires confirmation before operating the device.",
  "Seleziona entità": "Select entity",
  "Attenzione: potresti interrompere Home Assistant o la connessione del server. Arresta Debian correttamente prima di togliere corrente. Continuare?": "Warning: you may interrupt Home Assistant or the server connection. Shut down Debian properly before cutting power. Continue?",
  "Confermi il comando?": "Confirm command?",
  "Presa e interruttore": "Plug and switch",
  "Interruttore Glass con editor visuale e conferma opzionale.": "Glass switch with visual editor and optional confirmation.",
  "Seleziona una termovalvola climate.": "Select a radiator thermostat climate entity.",
  "Termovalvola": "Radiator thermostat",
  "Scegli un sensore ambiente indipendente dalla valvola.": "Choose a room sensor independent of the valve.",
  "Valore non confermato da Home Assistant. Riprova o verifica Yubii.": "Value not confirmed by Home Assistant. Retry or check Yubii.",
  "Termovalvola o limiti non disponibili": "Radiator thermostat or limits unavailable",
  "Termostato circolare": "Circular thermostat",
  "Termovalvola con slider, pulsanti + e −, colori dinamici e sensore ambiente separato.": "Radiator thermostat with slider, + and − buttons, dynamic colors and separate room sensor.",
  "Solo aspirazione": "Vacuum only",
  "Solo lavaggio": "Mop only",
  "Aspirazione e lavaggio": "Vacuum and mop",
  "Lavaggio dopo aspirazione": "Mop after vacuum",
  "In base": "Docked",
  "Rientro alla base": "Returning to dock",
  "Bassa": "Low",
  "Alta": "High",
  "Batteria": "Battery",
  "Quantita acqua": "Water level",
  "Modalita di pulizia (opzionale)": "Cleaning mode (optional)",
  "Filtro": "Filter",
  "Spazzola laterale": "Side brush",
  "Spazzola principale": "Main brush",
  "Pulizie totali": "Total cleanings",
  "Superficie totale": "Total area",
  "Ultima superficie": "Last cleaned area",
  "Ultima durata": "Last duration",
  "Errore: ": "Error: ",
  "Mappa non disponibile": "Map unavailable",
  "Mappa HTTP ": "Map HTTP ",
  "Formato mappa non valido": "Invalid map format",
  "Calibrazione non disponibile": "Calibration unavailable",
  "Caricamento mappa...": "Loading map...",
  "Carica mappa": "Load map",
  "Trascina sulla mappa per disegnare la zona.": "Drag on the map to draw a zone.",
  "Cancella zona": "Clear zone",
  "Aggiorna mappa": "Refresh map",
  "Mappa cambiata. Aggiornala e seleziona nuovamente la zona.": "Map changed. Refresh it and select the zone again.",
  "Robot non disponibile": "Robot unavailable",
  "Avviare il robot nella zona selezionata?": "Start the robot in the selected zone?",
  "Robot non configurato": "Robot not configured",
  "Modalità di pulizia": "Cleaning mode",
  "Numero di passaggi": "Number of passes",
  "Intervallo lavaggio mop (min)": "Mop washing interval (min)",
  "Modalità avanzata": "Advanced mode",
  "Preferenze pulizia": "Cleaning preferences",
  "Potenza aspirazione": "Suction power",
  "Rientra": "Return to dock",
  "Mappa abitazione": "Home map",
  "Ultima pulizia": "Last cleaning",
  "Area di pulizia": "Cleaning area",
  "Zone": "Zones",
  "Impostazioni avanzate": "Advanced settings",
  "Mappa e manutenzione": "Map and maintenance",
  "Consumabili": "Consumables",
  "Statistiche": "Statistics",
  "Aspirapolvere": "Vacuum",
  "Robot, stanze, mappa e manutenzione": "Robot, rooms, map and maintenance",
  "Configurazione guidata": "Guided setup",
  "Crea la tua dashboard con stanze e dispositivi.": "Create your dashboard with rooms and devices."
};
const hassOf=scope=>(scope?.locale||scope?.states)?scope:scope?._hass||scope?._h||scope?.h||globalThis.document?.querySelector?.('home-assistant')?.hass;
const locale=scope=>String(hassOf(scope)?.locale?.language||hassOf(scope)?.language||globalThis.navigator?.language||'en');
const language=scope=>locale(scope).toLowerCase().startsWith('it')?'it':'en';
const t=(scope,key)=>language(scope)==='it'||!Object.hasOwn(en,key)?key:en[key];
const sync=host=>{if(!host?.shadowRoot)return;const lang=language(host);if(host._arLocale===lang)return;host._arLocale=lang;for(const el of host.shadowRoot.querySelectorAll?.('[data-ar-text]')||[])el.textContent=t(host,el.getAttribute('data-ar-text'));for(const attr of ['aria-label','title','placeholder','alt'])for(const el of host.shadowRoot.querySelectorAll?.('[data-ar-'+attr+']')||[])el.setAttribute(attr,t(host,el.getAttribute('data-ar-'+attr)));};
globalThis.ARGlassI18n=Object.freeze({t,locale,language,sync});
})();
(() => {
'use strict';
const normalize=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const matches=(id,state,key)=>{
  if(!/^sensor\.[a-z0-9_]+$/.test(id)||!state)return false;
  const a=state.attributes||{},cls=a.device_class||'',name=normalize(id+' '+(a.friendly_name||''));
  const unit=String(a.unit_of_measurement||'').trim();
  if(key==='air')return ['aqi','air_quality'].includes(cls)||(/\b(?:aqi|air quality|qualita (?:dell |della )?aria|qualita aria)\b/.test(name)&&!['humidity','temperature','pm25','pm10','volatile_organic_compounds','volatile_organic_compounds_parts'].includes(cls)&&!['%','°C','µg/m³','μg/m³','mg/m³','ppb','ppm'].includes(unit)&&!/\b(?:pm2 5|pm25|pm10|tvoc|voc|humidity|umidita|temperature|temperatura)\b/.test(name));
  if(key==='humidity')return cls==='humidity'||(unit==='%'&&/\b(?:humidity|umidita)\b/.test(name));
  if(key==='pm')return cls==='pm25'||(!cls&&/\b(?:pm2 5|pm25)\b/.test(name));
  if(key==='tvoc')return ['volatile_organic_compounds','volatile_organic_compounds_parts'].includes(cls)||(/\b(?:tvoc|voc|composti organici volatili|volatile organic compounds)\b/.test(name)&&!['temperature','humidity','battery'].includes(cls));
  return false;
};
const candidates=(states,key)=>Object.keys(states||{}).filter(id=>matches(id,states[id],key)).sort((a,b)=>(states[a].attributes?.friendly_name||a).localeCompare(states[b].attributes?.friendly_name||b));
const unique=(states,key)=>{const a=candidates(states,key);return a.length===1?a[0]:'';};
globalThis.ARGlassAir={matches,candidates,unique};
})();
(() => {
'use strict';
const prefix='custom:ar-glass-universal-';
const clone=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
const canonical=v=>v===undefined?'undefined':v===null||typeof v!=='object'?JSON.stringify(v):Array.isArray(v)?'['+v.map(canonical).join(',')+']':'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k])).join(',')+'}';
const equal=(a,b)=>canonical(a)===canonical(b);
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const cards=v=>[...(v?.cards||[]),...(v?.sections||[]).flatMap(s=>s.cards||[])];
const find=(v,suffix,fn=()=>true)=>cards(v).find(c=>c.type===prefix+suffix&&fn(c));
function cardKey(c){
  if(!c||!c.type)return '';
  if(c.type==='heading')return 'heading:'+c.heading;
  if(c.type===prefix+'overview'){
    if(['header','room_header'].includes(c.mode))return c.type+':'+c.mode;
    return c.type+':'+(c.linked_field||c.icon||c.name||'')+':'+(c.navigation_path||'');
  }
  if(c.type===prefix+'room')return c.type+':'+(c.navigation_path||c.name||'');
  if(c.entity)return c.type+':'+c.entity;
  return c.type+':'+(c.profile||c.mode||'');
}
function sectionKey(s){
  const cc=s?.cards||[],first=cc[0];
  if(first?.type==='heading')return 'group:'+first.heading;
  if(cc.some(c=>c.type===prefix+'room'))return 'rooms';
  if(cc.some(c=>c.type===prefix+'overview'&&['header','room_header'].includes(c.mode)))return 'header';
  if(cc.some(c=>c.type===prefix+'overview'&&c.mode==='metric'&&(['mdi:air-filter','mdi:water-percent','mdi:flash','mdi:chart-line'].includes(c.icon)||c.linked_field)))return 'metrics';
  if(cc.some(c=>[prefix+'floorplan',prefix+'battery',prefix+'intercom'].includes(c.type)||c.type===prefix+'overview'&&['mdi:shield-home','mdi:robot-vacuum-variant'].includes(c.icon)))return 'extras';
  return first?cardKey(first):'empty';
}
function merge(base,current,next,path='configuration'){
  if(equal(next,base))return clone(current);
  if(equal(current,base)||equal(current,next))return clone(next);
  if(base===undefined||current===undefined||next===undefined)throw Error(path);
  if(Array.isArray(base)&&Array.isArray(current)&&Array.isArray(next)){
    const key=path.endsWith('.views')?v=>v?.path:path.endsWith('.sections')?sectionKey:path.endsWith('.cards')?cardKey:null;
    if(!key)throw Error(path);
    const maps=[base,current,next].map(a=>{const m=new Map();for(const v of a){const k=key(v);if(!k||m.has(k))throw Error(path);m.set(k,v);}return m;});
    const [b,c,n]=maps, result=[];
    // Preserve the live ordering and manually added elements. Append newly generated elements.
    for(const k of [...new Set([...c.keys(),...n.keys(),...b.keys()])]){
      const v=merge(b.get(k),c.get(k),n.get(k),path+'['+k+']');if(v!==undefined)result.push(v);
    }
    return result;
  }
  if(object(base)&&object(current)&&object(next)){
    const out={};for(const k of new Set([...Object.keys(current),...Object.keys(next),...Object.keys(base)])){
      if(['__proto__','constructor','prototype'].includes(k))throw Error(path);
      const v=merge(base[k],current[k],next[k],path+'.'+k);if(v!==undefined)out[k]=v;
    }return out;
  }
  throw Error(path);
}
function infer(config,path,language='it'){
  const home=config?.views?.find(v=>v.path==='home'),header=find(home,'overview',x=>x.mode==='header');
  const rooms=cards(home).filter(c=>c.type===prefix+'room');
  if(!header||!rooms.length)throw Error('not-generated');
  const model={name:header.name||'Smart Home',path,destination:'current',language,layout:home.max_columns===1?'wide':'balanced',glass:header.glass||'classic',homeAccent:header.accent,homeIcon:header.icon,weather:header.entity||(header.weather_auto===false?'':undefined),rooms:[],features:{air:false,energy:false,floorplan:false,battery:false,robot:false,security:false,intercom:false}};
  for(const [i,r] of rooms.entries()){
    const m=/^\/([a-z0-9-]+)\/([a-z0-9-]+)$/i.exec(r.navigation_path||'');
    if(!m||m[1]!==path||!config.views.some(v=>v.path===m[2]))throw Error('not-generated');
    model.rooms.push({id:'imported-'+i,pagePath:m[2],name:r.name||m[2],selected:true,profile:r.profile||'custom',icon:r.icon||'',accent:r.accent,surface:r.surface,entities:Array.isArray(r.controls)?r.controls:[],temperature:r.temperature_entity||'',humidity:r.humidity_entity||''});
  }
  const v=p=>config.views.find(x=>x.path===p);
  const a=find(v('aria'),'sensor',c=>(c.profile||'air')==='air');if(a){model.features.air=true;for(const [k,f] of [['air','air_entity'],['humidity','humidity_entity'],['pm','pm_entity'],['tvoc','tvoc_entity']])model[k]=a[f];}
  const en=find(v('energia'),'energy');if(en){model.features.energy=true;for(const [k,f] of [['energyDay','giorno_eur'],['energyDayKwh','giorno_kwh'],['energyWeek','settimana_eur'],['energyWeekKwh','settimana_kwh'],['energyMonth','mese_eur'],['energyMonthKwh','mese_kwh'],['energyYear','anno_eur'],['energyYearKwh','anno_kwh'],['energyPower','power_entity'],['energyHistory','history_entity'],['energyDeviceDay','device_giorno_entities'],['energyDeviceWeek','device_settimana_entities'],['energyDeviceMonth','device_mese_entities'],['energyDeviceYear','device_anno_entities'],['energyDevicePower','device_power_entities']])model[k]=en[f];}
  model.features.floorplan=!!find(home,'floorplan');model.features.battery=!!find(home,'battery');
  const vac=find(v('pulizia'),'vacuum');if(vac){model.features.robot=true;model.robot=vac.entity;}
  const sec=find(v('sicurezza'),'security-wide')||find(v('sicurezza'),'security');if(sec){model.features.security=true;model.alarm=sec.ring||find(home,'overview',c=>c.icon==='mdi:shield-home')?.entity;}
  const i=find(home,'intercom');if(i){model.features.intercom=true;model.intercomDing=i.ding;model.intercomDoor=i.door;model.intercomStream=i.stream;}
  return clone(model);
}
function settingsEntry(config){
  const matches=(config?.views||[]).flatMap(view=>cards(view).filter(c=>c.type===prefix+'setup'&&c.mode==='manage').map(card=>({view,card})));
  return matches.length===1&&typeof matches[0].view.path==='string'?matches[0]:null;
}
function settingsCard(config){return settingsEntry(config)?.card||null;}
function plan(base,current,next,setupCard){
  const oldSettings=settingsEntry(current),newSettings=settingsEntry(next);
  if(!oldSettings||!newSettings)throw Error('configurazione');
  const settingsPath=oldSettings.view.path,newPath=newSettings.view.path;
  if((next.views||[]).some(v=>v.path===settingsPath&&v!==newSettings.view))throw Error('configuration.views['+settingsPath+']');
  const live=clone(current);const cfg=clone(live);
  const managed=(x,p)=>({views:(x.views||[]).filter(v=>v.path!==p)});
  const result=merge(base,managed(current,settingsPath),managed(next,newPath));
  const settings=cfg.views.find(v=>v.path===settingsPath);
  for(const a of [settings.cards,...(settings.sections||[]).map(s=>s.cards)].filter(Array.isArray)){
    for(let i=0;i<a.length;i++)if(a[i].type===prefix+'setup'&&a[i].mode==='manage')a[i]={...a[i],...setupCard};
  }
  // Keep the configuration view in its original position.
  const at=live.views.findIndex(v=>v.path===settingsPath);
  cfg.views=result.views;cfg.views.splice(Math.min(at,cfg.views.length),0,settings);
  return cfg;
}
// Read-only audit of AR cards in the live dashboard. Never inspect setup snapshots or arbitrary text.
function audit(config,states={},root='',registered=()=>true){
  const views=config?.views||[],paths=new Set(views.map(v=>v.path).filter(Boolean)),refs=new Map(),issues=[];
  let cardCount=0;
  const entityKey=k=>k==='entity'||k.endsWith('_entity')||k.endsWith('_entities')||['entities','controls','ring','ding','door','battery','water','map','filter','side_brush','main_brush','total_jobs','total_area','last_area','last_duration','work_mode','clean_count','mop_interval','advanced','preference','motions','contacts','tampers','cameras','sensors'].includes(k)||/^(giorno|settimana|mese|anno)_(eur|kwh)$/.test(k);
  const add=(id,view)=>{if(typeof id!=='string'||!/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(id))return;if(!refs.has(id))refs.set(id,new Set());refs.get(id).add(view);};
  function inspect(c,v){
    if(!c||typeof c!=='object')return;
    if(typeof c.type==='string'&&c.type.startsWith(prefix)&&c.type!==prefix+'setup'){
      cardCount++;
      const type=c.type.slice(7),title=v.title||v.path||'';
      if(!registered(type))issues.push({kind:'card',view:title,detail:c.type});
      for(const [k,val] of Object.entries(c)){
        if(entityKey(k)){for(const id of Array.isArray(val)?val:[val])add(typeof id==='object'&&id?id.entity:id,title);}
        if(k==='markers'&&Array.isArray(val))for(const marker of val)add(marker?.entity,title);
      }
      const nav=c.navigation_path;
      if(typeof nav==='string'&&nav.startsWith('/'+root+'/')){
        const target=nav.slice(root.length+2).split(/[/?#]/)[0];
        if(target&&!paths.has(target))issues.push({kind:'navigation',view:title,detail:nav});
      }
      const missing=(field,label)=>{if(!c[field])issues.push({kind:'configuration',view:title,detail:label});};
      if(c.type===prefix+'intercom'){missing('ding','Sensore chiamata non configurato');missing('door','Apertura portone non configurata');}
      if(c.type===prefix+'floorplan')missing('image','Immagine planimetria non configurata');
      if(c.type===prefix+'vacuum')missing('entity','Robot non configurato');
      if(c.type===prefix+'energy'&&!Object.keys(c).some(k=>entityKey(k)&&(Array.isArray(c[k])?c[k].length:!!c[k])))issues.push({kind:'configuration',view:title,detail:'Nessun sensore energia configurato'});
      if(c.type===prefix+'sensor'&&c.profile==='air'&&!['air_entity','humidity_entity','pm_entity','tvoc_entity'].some(k=>c[k]))issues.push({kind:'configuration',view:title,detail:'Nessun sensore aria configurato'});
    }
    for(const child of Array.isArray(c.cards)?c.cards:[])inspect(child,v);
    if(c.card)inspect(c.card,v);
  }
  for(const v of views)for(const c of cards(v))inspect(c,v);
  let available=0;
  for(const [id,locations] of refs){
    const state=states[id]?.state;
    const kind=state==null?'missing':state==='unavailable'?'unavailable':(state==='unknown'||state==='')&&!/^(button|event|input_button)\./.test(id)?'unknown':'';
    if(kind)issues.push({kind,view:[...locations].join(', '),detail:id});else available++;
  }
  const counts={views:views.length,cards:cardCount,entities:refs.size,available,missing:0,unavailable:0,unknown:0,card:0,navigation:0,configuration:0};
  for(const issue of issues)counts[issue.kind]++;
  return {counts,issues};
}
globalThis.ARGlassManager={clone,equal,merge,infer,settingsCard,settingsEntry,plan,audit};
})();

(() => {
'use strict';
const tr=globalThis.ARGlassI18n.t;

const TAG='ar-glass-universal-appliance';
const profiles={
 daikin:['Daikin','mdi:air-conditioner','',''],
 frigorifero:['Frigorifero','mdi:fridge-outline','',''],
 forno:['Forno','mdi:stove','',''],
 asciugatrice:['Asciugatrice','mdi:tumble-dryer','',''],
 tv_camera:['TV camera','mdi:television','',''],
 tv_cameretta:['TV cameretta','mdi:television','',''],
 luce_cameretta:['Luce cameretta','mdi:lightbulb-outline','',''],
 scrivania:['Scrivania','mdi:desk-lamp','',''],
 compressore:['Compressore','mdi:air-compressor','',''],
 albero:['Albero','mdi:pine-tree','',''],
 server:['Server','mdi:server','',''],
 custom:['Dispositivo personalizzato','mdi:power-plug','','']
};
const periods=[['giorno','Oggi'],['settimana','Settimana'],['mese','Mese'],['anno','Anno']];
const controlOK=id=>typeof id==='string'&&/^(switch|light)\.[a-z0-9_]+$/.test(id);
const sensorOK=id=>typeof id==='string'&&/^sensor\.[a-z0-9_]+$/.test(id);
const number=v=>v!==null&&v!==undefined&&String(v).trim()!==''&&Number.isFinite(Number(v));
const fmt=(v,min=2,max=min,scope)=>number(v)?Number(v).toLocaleString(globalThis.ARGlassI18n.locale(scope),{minimumFractionDigits:min,maximumFractionDigits:max}):'—';
const profileFor=c=>profiles[c?.profile]||profiles.asciugatrice;
const keyFor=c=>c?.profile||'custom';
const energyId=(c,p,u)=>c?.[p+'_'+u]||'';
const powerId=c=>c?.power_entity||profileFor(c)[2];
const controlId=c=>c?.control_entity||profileFor(c)[3];
function powerReading(e){if(!number(e?.state))return null;const u=e.attributes?.unit_of_measurement;if(u==='W')return Number(e.state);if(u==='kW')return Number(e.state)*1000;return null;}
function energyReading(e,u){
    if(!e || !number(e.state)) return null;
    const unit = String(
        e.attributes?.unit_of_measurement || ''
    ).trim().toLowerCase();

    const expected = u.toLowerCase();

    if(unit === expected ||
       (expected === 'eur' && unit === '€')){
        return Number(e.state);
    }

    return null;
}
const protectedControl=(c,id)=>c?.profile==='server'||/server/i.test(id||'');
class ARGlassAppliance extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});this._busy=false;this._pending=null;this._msg='';this._serial=0;
 this.shadowRoot.innerHTML=`<style>
 :host{display:block;min-width:0;color:#eef4fc;--accent:#7dd3fc}*{box-sizing:border-box}[hidden]{display:none!important}
 ha-card{width:100%;min-width:0;height:auto;padding:14px;border:1px solid #dbeafe30;border-radius:22px;background:linear-gradient(145deg,#293d51e8,#182638ee);color:#eef4fc;box-shadow:0 6px 18px #0003,inset 0 1px 0 #ffffff12;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}ha-card.active{background:linear-gradient(145deg,#244b43e8,#182b3cee);--accent:#6ee7b7}
 .head{display:grid;grid-template-columns:42px minmax(0,1fr) auto;gap:10px;align-items:center}.iconbox{width:42px;height:42px;display:grid;place-items:center;background:#ffffff0d;border-radius:12px;color:var(--accent)}ha-icon{--mdc-icon-size:24px}.name{font-size:15px;font-weight:650;line-height:1.35;overflow-wrap:anywhere}.sub,.label{font-size:12px;color:#c5d3e2;line-height:1.4;overflow-wrap:anywhere}.headtext{min-width:0}.toggle{width:48px;height:28px;border:1px solid #ffffff24;border-radius:20px;padding:3px;background:#526479;display:flex;align-items:center;justify-content:flex-start;cursor:pointer}.toggle.on{justify-content:flex-end;background:#16a34a}.toggle:disabled{opacity:.5;cursor:default}.knob{height:20px;width:20px;border-radius:50%;background:#fff;box-shadow:0 2px 6px #0004;flex:none}.content{display:grid;gap:10px;margin-top:12px}.panel{min-width:0;background:#ffffff08;border:1px solid #ffffff12;border-radius:15px;padding:12px}.power-label{display:flex;align-items:center;gap:7px}.power-label ha-icon{--mdc-icon-size:17px;color:#fbbf24}.big{font-size:clamp(23px,5vw,32px);font-weight:650;line-height:1.2;font-variant-numeric:tabular-nums;margin-top:7px;overflow-wrap:anywhere}.unit{font-size:12px;color:#c5d3e2;font-weight:500}.stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.stat{display:grid;gap:5px;text-align:left;color:inherit;width:100%;font:inherit;cursor:pointer}.stat:disabled{cursor:default}.stat .value{font-size:clamp(16px,3vw,23px);line-height:1.25;font-weight:650;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.cost{font-size:14px;color:#6ee7b7;font-weight:600;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}.status{font-size:11px;color:#facc75;line-height:1.4;overflow-wrap:anywhere}.hint{font-size:11px;color:#b9c9dc;line-height:1.4}.details{font:inherit;text-align:left;background:none;border:0;padding:0;color:inherit;cursor:pointer;width:100%}.details:disabled{cursor:default}.power-button{display:block;width:100%;text-align:left;color:inherit;font:inherit;cursor:pointer}.power-button:disabled{cursor:default}@media(max-width:250px){.stats{grid-template-columns:minmax(0,1fr)}.head{grid-template-columns:34px minmax(0,1fr) auto;gap:6px}.iconbox{width:34px;height:34px}ha-card{padding:10px}}
 </style><ha-card><div class="head"><div class="iconbox"><ha-icon id="icon" icon="mdi:power-plug"></ha-icon></div><div class="headtext"><button class="details" id="details"><div class="name" id="name"></div><div class="sub" id="state"></div></button></div><button id="toggle" class="toggle" role="switch" aria-label="Alimentazione" data-ar-aria-label="Alimentazione" hidden><span class="knob"></span></button></div><div class="content"><button class="panel power-button" id="power"><div class="power-label"><ha-icon icon="mdi:flash"></ha-icon><span class="label" id="powerlabel" data-ar-text="Potenza istantanea">Potenza istantanea</span></div><div class="big"><span id="watts">—</span> <span class="unit">W</span></div></button><div class="stats" id="stats">${periods.map(([p,label])=>`<button id="${p}" class="panel stat"><span class="label">${label}</span><span class="value"><span id="${p}k">—</span> <span class="unit">kWh</span></span><span class="cost" id="${p}e">— €</span></button>`).join('')}</div><div class="hint" id="hint" hidden></div><div id="status" class="status" role="status" hidden></div></div></ha-card>`;
 this.$=id=>this.shadowRoot.getElementById(id);
 this.$('toggle').onclick=()=>this._toggle();
 this.$('details').onclick=()=>this._more(this._detailId());
 this.$('power').onclick=()=>this._more(powerId(this._config));
 for(const [p] of periods)this.$(p).onclick=()=>this._more(energyId(this._config,p,'kwh'));
 }
 static getStubConfig(){return {profile:'asciugatrice',show_switch:false};}
 static getConfigForm(){return {schema:[{name:'profile',required:true,selector:{select:{mode:'dropdown',options:Object.entries(profiles).map(([value,a])=>({value,label:tr(this,a[0])}))}}},{name:'name',selector:{text:{}}},{name:'icon',selector:{icon:{}}},...periods.flatMap(([p])=>['kwh','eur'].map(u=>({name:p+'_'+u,selector:{entity:{domain:'sensor'}}}))),{name:'power_entity',selector:{entity:{domain:'sensor'}}},{name:'show_switch',selector:{boolean:{}}},{name:'control_entity',selector:{entity:{domain:['switch','light']}}},{name:'confirm',selector:{boolean:{}}},{name:'hide_power',selector:{boolean:{}}},{name:'hide_week',selector:{boolean:{}}},{name:'hide_year',selector:{boolean:{}}},{name:'hide_costs',selector:{boolean:{}}}],computeLabel:s=>({profile:tr(this,"Elettrodomestico"),name:tr(this,"Nome visualizzato (opzionale)"),icon:tr(this,"Icona (opzionale)"),giorno_kwh:tr(this,"Energia oggi (kWh)"),giorno_eur:tr(this,"Costo oggi"),settimana_kwh:tr(this,"Energia settimana (kWh)"),settimana_eur:tr(this,"Costo settimana"),mese_kwh:tr(this,"Energia mese (kWh)"),mese_eur:tr(this,"Costo mese"),anno_kwh:tr(this,"Energia anno (kWh)"),anno_eur:tr(this,"Costo anno"),power_entity:tr(this,"Sensore potenza (sostituisce quello automatico)"),show_switch:tr(this,"Mostra interruttore alimentazione"),control_entity:tr(this,"Entità interruttore (sostituisce quella automatica)"),confirm:tr(this,"Richiedi conferma per il comando"),hide_power:tr(this,"Nascondi potenza istantanea"),hide_week:tr(this,"Nascondi settimana"),hide_year:tr(this,"Nascondi anno"),hide_costs:tr(this,"Nascondi costi in euro")})[s.name]||s.name};}
 setConfig(config){if(!config)throw new Error(tr(this,"Configurazione mancante"));const c={profile:'asciugatrice',...config};if(!Object.hasOwn(profiles,c.profile))throw new Error(tr(this,"Profilo non valido"));if(c.power_entity&&!sensorOK(c.power_entity))throw new Error(tr(this,"Sensore potenza non valido"));if(c.control_entity&&!controlOK(c.control_entity))throw new Error(tr(this,"Interruttore non valido"));this._config=c;this._serial++;clearTimeout(this._timer);this._pending=null;this._busy=false;this._msg='';this._render();}
 set hass(hass){this._hass=hass;;globalThis.ARGlassI18n.sync(this);this._render();}
 getCardSize(){return 4;}
 getGridOptions(){return {columns:12,min_columns:6,min_rows:3};}
 _entity(id){return this._hass?.states?.[id];}
 _detailId(){const c=this._config;return (c?.show_switch&&this._entity(controlId(c))?controlId(c):null)||energyId(c,'giorno','kwh');}
 _more(id){if(id&&this._entity(id))this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));}
 async _toggle(){const c=this._config,id=controlId(c),s=this._entity(id);if(!c?.show_switch||!controlOK(id)||!['on','off'].includes(s?.state)||this._busy||this._pending)return;const next=s.state==='on'?'off':'on';if(protectedControl(c,id)&&next==='off'){if(!window.confirm(tr(this,"ATTENZIONE: interrompere alimentazione o rete del server può arrestare Home Assistant e Pi-hole. Arresta Debian correttamente prima di spegnere. Continuare?")))return;}else if(c.confirm&&!window.confirm((next==='off'?tr(this,"Spegnere"):tr(this,"Accendere"))+' '+(c.name||tr(this,profileFor(c)[0]))+'?'))return;
 const serial=++this._serial;this._busy=true;this._pending=next;this._msg='';this._render();try{await this._hass.callService(id.split('.')[0],'turn_'+next,{entity_id:id});if(serial===this._serial&&this._pending!==null){this._timer=setTimeout(()=>{if(serial!==this._serial)return;this._pending=null;this._busy=false;this._msg=tr(this,"Stato non confermato dal dispositivo");this._render();},15000);}}catch(e){if(serial===this._serial){this._pending=null;this._msg=tr(this,"Comando non riuscito");}}finally{if(serial===this._serial){this._busy=false;this._render();}}}
 _render(){const c=this._config;if(!c||!this.$)return;const $=this.$,p=profileFor(c),id=controlId(c),s=this._entity(id),on=s?.state==='on',known=['on','off'].includes(s?.state),show=!!c.show_switch&&controlOK(id);if(this._pending&&s?.state===this._pending){this._pending=null;clearTimeout(this._timer);this._msg='';}this.shadowRoot.querySelector('ha-card').classList.toggle('active',show&&on);$('icon').setAttribute('icon',c.icon||p[1]);$('name').textContent=c.name||tr(this,p[0]);$('state').textContent=show?(known?(on?tr(this,"Alimentazione attiva"):tr(this,"Alimentazione spenta")):tr(this,"Interruttore non disponibile")):tr(this,"Monitoraggio energetico");$('details').disabled=!this._entity(this._detailId());$('toggle').hidden=!show;$('toggle').disabled=!known||this._busy||!!this._pending;$('toggle').classList.toggle('on',on);$('toggle').setAttribute('aria-checked',String(on));$('toggle').title=on?tr(this,"Spegni alimentazione"):tr(this,"Accendi alimentazione");
 const pid=powerId(c),power=powerReading(this._entity(pid));$('power').hidden=!!c.hide_power;$('power').disabled=!this._entity(pid);$('powerlabel').textContent=c.profile==='daikin'&&!c.power_entity?tr(this,"Potenza stimata compressore"):tr(this,"Potenza istantanea");$('watts').textContent=fmt(power,0,1,this);
 for(const [period,label] of periods){$(period).querySelector('.label').textContent=tr(this,label);const e=this._entity(energyId(c,period,'kwh')),cost=this._entity(energyId(c,period,'eur'));$(period).hidden=(period==='settimana'&&!!c.hide_week)||(period==='anno'&&!!c.hide_year);$(period).disabled=!e;$(period+'k').textContent=fmt(energyReading(e,'kWh'),2,3,this);$(period+'e').textContent=fmt(energyReading(cost,'EUR'),2,2,this)+' €';$(period+'e').hidden=!!c.hide_costs;}
 const hint=c.show_switch&&!controlOK(id)?tr(this,"Seleziona un interruttore nell’editor."):c.profile==='scrivania'&&!pid&&!c.hide_power?tr(this,"Seleziona il sensore di potenza corretto nell’editor."):protectedControl(c,id)&&show?tr(this,"Spegnimento protetto: arrestare Debian prima di togliere corrente."):'';
const missing = [];

for(const [period] of periods){
    for(const unit of ['kwh','eur']){
        const id = energyId(c,period,unit);
        const sensor = this._entity(id);
        const expected = unit==='kwh'?'kWh':'EUR';

        if(energyReading(sensor,expected)===null){
            missing.push(
                id + ': ' +
                (sensor
                    ? sensor.state + ' [' +
                      (sensor.attributes?.unit_of_measurement || tr(this,"unità assente")) + ']'
                    : tr(this,"sensore assente"))
            );
        }
    }
}

const diagnostic = missing.length
    ? tr(this,"Profilo: ")+keyFor(c)+' | '+missing.join(' | ')
    : '';

const message = [hint,diagnostic].filter(Boolean).join(' · ');
$('hint').textContent=message;
$('hint').hidden=!message;
$('status').textContent=this._msg||(this._pending?tr(this,"In attesa di conferma…"):'');$('status').hidden=!$('status').textContent;
 }
 disconnectedCallback(){clearTimeout(this._timer);this._serial++;this._busy=false;this._pending=null;}
}
if(!customElements.get(TAG))customElements.define(TAG,ARGlassAppliance);
window.customCards=window.customCards||[];if(!window.customCards.some(c=>c.type===TAG))window.customCards.push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Elettrodomestici");},get description(){return tr(null,"Potenza, consumi e costi per periodo, con interruttore opzionale.");},preview:false});
})();

(() => {
'use strict';
const tr=globalThis.ARGlassI18n.t;

const TAG='ar-glass-universal-battery';
const groups={valves:'Termovalvole',temperature:'Sensori temperatura',security:'Sicurezza',diagnostic:'Diagnostica',extra:'Altri dispositivi'};
const canonical=id=>id;
const valid=id=>typeof id==='string'&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(id);
const numeric=v=>v!==null&&v!==undefined&&typeof v!=='boolean'&&String(v).trim()!==''&&Number.isFinite(Number(v));
const percent=v=>numeric(v)&&Number(v)>=0&&Number(v)<=100?Number(v):null;
const live=e=>e&&e.state!==''&&!['unknown','unavailable'].includes(e.state);
const fmt=(v,scope)=>v.toLocaleString(globalThis.ARGlassI18n.locale(scope),{maximumFractionDigits:1})+'%';
const palette={good:'#6ee7b7',warn:'#facc75',critical:'#f87171',unknown:'#a7b5c8',diagnostic:'#facc75'};
function readings(row,states,warning,critical,scope){
 const e=states[row.id],a=e?.attributes||{};
 let v=null, note='';
 if(live(e)){
  if(row.kind==='attribute')v=percent(a.battery_level??a.batteryLevel);
  else if(['percent','extender'].includes(row.kind))v=String(a.unit_of_measurement||'').trim()==='%'?percent(e.state):null;
  else if(row.kind==='binary'||row.id.startsWith('binary_sensor.')){
   if(['on','off'].includes(e.state))return {value:null,status:row.kind==='binary'?'diagnostic':e.state==='on'?'critical':'good',text:tr(scope,a.device_class==='battery'?(e.state==='on'?'Batteria scarica':'Batteria non segnalata scarica'):(e.state==='on'?'Attivo':'Disattivo')),note:tr(scope,'Stato binario · percentuale non disponibile')};
  }else if(row.kind==='auto'){
   if(String(a.unit_of_measurement||'').trim()==='%'&&(a.device_class==='battery'||/battery|batteria/i.test(row.id)))v=percent(e.state);
   else v=percent(a.battery_level??a.batteryLevel);
  }
 }
 if(v===null)return {value:null,status:'unknown',text:'—',note:note||tr(scope,'Dato non disponibile')};
 return {value:v,status:v<=critical?'critical':v<=warning?'warn':'good',text:fmt(v,scope),note};
}
function rowsFor(c,states){
 const omitted=new Set((Array.isArray(c.exclude_entities)?c.exclude_entities:[]).map(canonical));
 const discovered=Object.entries(states).flatMap(([id,e])=>{
 const a=e.attributes||{};
 const battery=a.device_class==='battery'||(/battery|batteria/i.test(id)&&a.unit_of_measurement==='%');
 const attr=a.battery_level!=null||a.batteryLevel!=null;
 if(!battery&&!attr)return [];
 const group=id.startsWith('climate.')?'valves':a.device_class==='temperature'?'temperature':'extra';
 return [{id,name:a.friendly_name||id,group,kind:id.startsWith('binary_sensor.')?'binary':battery?'auto':'attribute'}];
 });
 const rows=(c.auto_detect===false||c.profile==='extra'?[]:discovered).filter(r=>(c.profile==='all'||r.group===c.profile)&&!omitted.has(r.id));
 const used=new Set(rows.map(r=>r.id));
 for(const input of Array.isArray(c.extra_entities)?c.extra_entities:[]){
  const id=canonical(input);if(!valid(id)||used.has(id)||omitted.has(id))continue;
  const existing=discovered.find(r=>r.id===id);
  rows.push(existing||{id,name:states[id]?.attributes?.friendly_name||id,group:'extra',kind:id.startsWith('binary_sensor.')?'binary':'auto'});used.add(id);
 }
 return rows;
}
const pathOK=p=>typeof p==='string'&&/^\/(?!\/)[a-zA-Z0-9_/-]+$/.test(p);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const icon=(name)=>{const i=el('ha-icon');i.setAttribute('icon',name);return i;};
class ARGlassBattery extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<style>
 :host{display:block;min-width:0;color:#eef4fc}*{box-sizing:border-box}ha-card{width:100%;height:auto;min-width:0;padding:14px;border:1px solid #dbeafe30;border-radius:22px;background:linear-gradient(145deg,#293d51e8,#182638ee);color:#eef4fc;box-shadow:0 6px 18px #0003,inset 0 1px 0 #ffffff12;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);container-type:inline-size}.head{display:grid;grid-template-columns:42px minmax(0,1fr);align-items:center;gap:10px;margin-bottom:12px}.iconbox{width:42px;height:42px;display:grid;place-items:center;background:#ffffff0d;border-radius:12px;color:#6ee7b7}.title{font-weight:650;font-size:16px;overflow-wrap:anywhere}.sub,.label,.note{font-size:12px;color:#c5d3e2;line-height:1.4;overflow-wrap:anywhere}.summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.stat{background:#ffffff08;border:1px solid #ffffff15;border-radius:13px;padding:9px 5px;text-align:center;min-width:0}.count{font-size:24px;font-weight:650;font-variant-numeric:tabular-nums}.group{margin-top:16px}.heading{font-size:14px;font-weight:650;margin-bottom:7px}.list{display:grid;gap:5px}.item{display:grid;grid-template-columns:24px minmax(0,1fr);align-items:center;gap:9px;background:#ffffff06;border:1px solid #ffffff10;border-radius:11px;width:100%;padding:8px;color:inherit;text-align:left;font:inherit;cursor:pointer;min-width:0}.item:disabled{cursor:default}.body{display:grid;gap:5px;min-width:0}.line{display:grid;grid-template-columns:minmax(0,1fr) max-content;gap:7px;align-items:center}.name{font-size:12px;line-height:1.3;overflow-wrap:anywhere}.value{font-size:13px;font-weight:650;font-variant-numeric:tabular-nums;max-width:100%;text-align:right}.bar{height:5px;background:#ffffff14;border-radius:8px;overflow:hidden}.fill{height:100%;border-radius:8px}.note{font-size:11px}.foot{margin-top:10px;font-size:11px;color:#c5d3e2;line-height:1.5}@container(max-width:280px){.summary{grid-template-columns:1fr 1fr 1fr}.stat{padding:7px 3px}.label{font-size:10px}.line{grid-template-columns:minmax(0,1fr)}.value{text-align:left}}button:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}
 ha-card.compact{height:100%;min-height:112px;padding:12px 13px;border-radius:21px;background:linear-gradient(140deg,#203b36a8,rgba(16,26,43,.76) 80%),linear-gradient(160deg,rgba(255,255,255,.12),transparent 50%);border-color:rgba(226,232,240,.20);box-shadow:0 6px 20px #0003,inset 0 1px 0 #ffffff1a;display:grid;align-items:stretch}ha-card.compact .head{display:none}.shortcut{border:0;background:none;color:inherit;font:inherit;width:100%;height:100%;padding:0;text-align:left;display:grid;grid-template-rows:auto 1fr auto auto;gap:3px;cursor:pointer;min-width:0}.shortcut .top{display:grid;grid-template-columns:29px minmax(0,1fr) 15px;align-items:center;gap:5px}.shortcut .top ha-icon{--mdc-icon-size:26px}.shortcut .top .arrow{--mdc-icon-size:15px;color:#94a3b8}.shortcut .status{font-size:12px;font-weight:650;text-align:right;overflow-wrap:anywhere;line-height:1.15}.shortcut .name{font-size:clamp(13px,1.5vw,17px);font-weight:650;line-height:1.25}.shortcut .counts{display:flex;flex-wrap:wrap;gap:2px 7px;font-size:11px;line-height:1.25;font-variant-numeric:tabular-nums}.shortcut .diag{font-size:10px;color:#c5d3e2;line-height:1.2;overflow-wrap:anywhere}.shortcut:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px;border-radius:5px}
 </style><ha-card id="card"><div class="head"><div class="iconbox"><ha-icon id="icon" icon="mdi:battery-charging"></ha-icon></div><div><div id="title" class="title"></div><div id="sub" class="sub"></div></div></div><div id="content"></div></ha-card>`;this.$=id=>this.shadowRoot.getElementById(id);}
 static getStubConfig(){return {profile:'all',warning:50,critical:20,display:'summary',navigation_path:'/ar-glass-universal/batterie',auto_detect:true};}
 static getConfigForm(){return {schema:[{name:'name',selector:{text:{}}},{name:'icon',selector:{icon:{}}},{name:'display',selector:{select:{mode:'dropdown',options:[{value:'summary',label:tr(this,"Riepilogo compatto")},{value:'detail',label:tr(this,"Centro batterie completo")}]}}},{name:'navigation_path',selector:{text:{}}},{name:'profile',selector:{select:{mode:'dropdown',options:[{value:'all',label:tr(this,"Tutta la domotica")},{value:'valves',label:tr(this,groups.valves)},{value:'temperature',label:tr(this,groups.temperature)},{value:'security',label:tr(this,groups.security)},{value:'diagnostic',label:tr(this,groups.diagnostic)},{value:'extra',label:tr(this,"Solo entità selezionate")}]}}},{name:'warning',selector:{number:{min:0,max:100,step:1,mode:'box',unit_of_measurement:'%'}}},{name:'critical',selector:{number:{min:0,max:100,step:1,mode:'box',unit_of_measurement:'%'}}},{name:'only_attention',selector:{boolean:{}}},{name:'auto_detect',selector:{boolean:{}}},{name:'extra_entities',selector:{entity:{multiple:true}}},{name:'exclude_entities',selector:{entity:{multiple:true}}}],computeLabel:s=>({name:tr(this,"Nome"),icon:tr(this,"Icona"),display:tr(this,"Modalità di visualizzazione"),navigation_path:tr(this,"Percorso pagina batterie (per il riepilogo)"),profile:tr(this,"Gruppo di dispositivi"),warning:tr(this,"Soglia di attenzione (≤)"),critical:tr(this,"Soglia critica (≤)"),only_attention:tr(this,"Mostra solo problemi e dati mancanti"),auto_detect:tr(this,"Rileva automaticamente le batterie"),extra_entities:tr(this,"Aggiungi entità batteria"),exclude_entities:tr(this,"Escludi entità")}[s.name]||s.name)};}
 setConfig(config){if(!config)throw new Error(tr(this,"Configurazione mancante"));const c={profile:'all',warning:50,critical:20,display:'detail',navigation_path:'/ar-glass-universal/batterie',auto_detect:true,...config};if(!['summary','detail'].includes(c.display))throw new Error(tr(this,"Modalità non valida"));if(c.display==='summary'&&!pathOK(c.navigation_path))throw new Error(tr(this,"Inserire un percorso locale valido, es. /ar-glass-universal-lab/batterie"));if(!['all',...Object.keys(groups)].includes(c.profile))throw new Error(tr(this,"Profilo non valido"));c.warning=percent(c.warning)??50;c.critical=percent(c.critical)??20;if(c.critical>c.warning)throw new Error(tr(this,"La soglia critica non può superare quella di attenzione"));this._config=c;this._signature=null;this._render();}
 set hass(hass){this._hass=hass;;globalThis.ARGlassI18n.sync(this);this._render();}
 getCardSize(){return this._config?.display==='summary'?2:4;}
 getGridOptions(){return this._config?.display==='summary'?{columns:6,rows:2,min_columns:4,min_rows:2}:{columns:12,min_columns:6,min_rows:3};}
 _more(id){if(this._hass?.states?.[id])this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));}
 _compact(c,rows){
  const counts=Object.fromEntries(['good','warn','critical','diagnostic','unknown'].map(s=>[s,rows.filter(r=>r.status===s).length]));
  const problem=counts.critical?'critical':counts.warn?'warn':counts.diagnostic?'diagnostic':counts.unknown||!rows.length?'unknown':'good';
  const status=counts.critical?counts.critical+tr(this," critiche"):counts.warn?counts.warn+tr(this," attenzione"):counts.diagnostic?tr(this,"Da verificare"):counts.unknown?tr(this,"Dati mancanti"):rows.length?tr(this,"Tutte OK"):tr(this,"Nessun dato");
  const btn=el('button','shortcut');btn.type='button';btn.setAttribute('aria-label',tr(this,"Apri ")+(c.name||tr(this,"Centro batterie")));
  btn.onclick=()=>{history.pushState(null,'',c.navigation_path);window.dispatchEvent(new CustomEvent('location-changed',{detail:{replace:false}}));};
  const top=el('div','top'),ico=icon(c.icon||'mdi:battery-charging');ico.style.color=palette[problem];const label=el('span','status',status);label.style.color=palette[problem];const arrow=icon('mdi:arrow-top-right');arrow.className='arrow';top.append(ico,label,arrow);
  const totals=el('div','counts');for(const [k,text] of [['good','OK'],['warn',tr(this,"basse")],['critical',tr(this,"crit.")]]){const n=el('span','',counts[k]+' '+text);n.style.color=palette[k];totals.append(n);}
  const diag=el('div','diag',counts.diagnostic+tr(this," diagnostica · ")+counts.unknown+tr(this," mancanti"));
  btn.append(top,el('div','name',c.name||tr(this,"Centro batterie")),totals,diag);
  this.$('content').replaceChildren(btn);
 }
 _render(){const c=this._config;if(!c)return;const states=this._hass?.states||{};const rows=rowsFor(c,states).map(r=>({...r,...readings(r,states,c.warning,c.critical,this),exists:!!states[r.id]}));const signature=JSON.stringify([c,rows,this._arLocale]);if(signature===this._signature)return;this._signature=signature;this.$('card').classList.toggle('compact',c.display==='summary');if(c.display==='summary'){this._compact(c,rows);return;}
 this.$('title').textContent=c.name||tr(this,"Centro batterie");this.$('icon').setAttribute('icon',c.icon||'mdi:battery-charging');this.$('sub').textContent=rows.length+tr(this," dispositivi monitorati");
 const content=this.$('content'),fragment=document.createDocumentFragment();const summary=el('div','summary');
 for(const [status,label] of [['good',tr(this,"Buone")],['warn',tr(this,"Attenzione")],['critical',tr(this,"Critiche")]]){const n=el('div','stat');const v=el('div','count',String(rows.filter(r=>r.status===status).length));v.style.color=palette[status];n.append(v,el('div','label',label));summary.append(n);}fragment.append(summary);
 const shown=rows.filter(r=>!c.only_attention||r.status!=='good');
 for(const [group,title] of Object.entries(groups)){const members=shown.filter(r=>r.group===group);if(!members.length)continue;const section=el('section','group');section.dataset.group=group;section.append(el('div','heading',tr(this,title)));const list=el('div','list');for(const r of members){const button=el('button','item');button.type='button';button.disabled=!r.exists;button.onclick=()=>this._more(r.id);const i=icon(r.status==='diagnostic'?'mdi:alert-circle-outline':r.value===null?'mdi:battery-unknown':r.value<=c.critical?'mdi:battery-alert-variant-outline':r.value<=50?'mdi:battery-40':'mdi:battery');i.style.color=palette[r.status];const body=el('div','body');const line=el('div','line');const val=el('span','value',r.text);val.style.color=palette[r.status];line.append(el('span','name',r.name),val);body.append(line);if(r.value!==null){const bar=el('div','bar');const fill=el('div','fill');fill.style.width=r.value+'%';fill.style.background=palette[r.status];bar.append(fill);body.append(bar);}if(r.note)body.append(el('div','note',r.note));button.append(i,body);list.append(button);}section.append(list);fragment.append(section);}
 if(!shown.length)fragment.append(el('div','foot',rows.length?tr(this,"Nessun problema rilevato nei dispositivi selezionati."):tr(this,"Nessun dispositivo selezionato.")));
 const unknown=rows.filter(r=>r.status==='unknown').length,diagnostic=rows.filter(r=>r.status==='diagnostic').length;
 fragment.append(el('div','foot',`${tr(this,"Soglie: critica ≤ ")}${c.critical}${tr(this,"% · attenzione ≤ ")}${c.warning}${tr(this,"%. Diagnostica: ")}${diagnostic}${tr(this," · dati mancanti: ")}${unknown}${tr(this,". Le voci diagnostiche non sono conteggiate nei tre indicatori.")}`));

/* AR_GLASS_GRID_130 */

const groupCards = Array.from(
    fragment.querySelectorAll('section.group')
);

if (groupCards.length) {

    const layout = document.createElement('div');
    layout.style.cssText = `
        display:grid;
        gap:14px;
        width:100%;
        min-width:0;
        box-sizing:border-box;
    `;

    const topGrid = document.createElement('div');
    topGrid.style.cssText = `
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(min(100%,280px),1fr));
        gap:14px;
        align-items:start;
        min-width:0;
    `;

    const attention = rows.filter(r =>
        r.status === 'warn' ||
        r.status === 'critical'
    );

    if (attention.length) {
        const alert = document.createElement('div');
        const critical = attention.some(
            r => r.status === 'critical'
        );

        alert.style.cssText = `
            padding:12px 14px;
            border-radius:14px;
            font-size:13px;
            line-height:1.6;
            background:rgba(255,185,70,.09);
            border:1px solid rgba(255,185,70,.25);
            color:#ffd080;
        `;

        if (critical) {
            alert.style.color = '#ff8585';
            alert.style.background = 'rgba(255,80,80,.09)';
            alert.style.borderColor = 'rgba(255,80,80,.3)';
        }

        const title = document.createElement('strong');
        title.textContent = tr(this,"Batterie da controllare");
        title.style.display = 'block';
        alert.append(title);

        for (const r of attention) {
            const line = document.createElement('div');
            const group = tr(this,groups[r.group] || '');
            line.textContent =
                (group ? group + ' - ' : '') +
                (r.name || r.id) + ': ' +
                (r.value == null ? tr(this,"N/D") : r.value + '%');
            alert.append(line);
        }

        fragment.insertBefore(alert, groupCards[0]);
    }

    fragment.insertBefore(layout, groupCards[0]);

    layout.append(topGrid);

    const wideGroups = [];
    const diagnostics = [];

    for (const group of groupCards) {

        group.style.minWidth = '0';
        group.style.margin = '0';
        group.style.padding = '12px';
        group.style.borderRadius = '16px';
        group.style.background = 'rgba(255,255,255,.025)';
        group.style.border = '1px solid rgba(255,255,255,.08)';
        group.style.boxSizing = 'border-box';

        const heading = group.querySelector('.heading');
        const name = group.dataset.group;

        if (heading) {
            heading.style.fontSize = '14px';
            heading.style.marginBottom = '10px';
        }

        const list = group.querySelector('.list');

        if (name==='valves' || name==='temperature') {

            topGrid.append(group);

        } else {

            if (list) {
                list.style.display = 'grid';
                list.style.gridTemplateColumns =
                    'repeat(auto-fit,minmax(min(100%,max(260px,45%)),1fr))';
                list.style.gap = '8px';
                list.style.alignItems = 'start';
            }

            if (name==='diagnostic') {
                diagnostics.push(group);
            } else {
                wideGroups.push(group);
            }
        }
    }

    if (!topGrid.children.length) {
        topGrid.remove();
    }

    for (const group of wideGroups) {
        layout.append(group);
    }

    for (const group of diagnostics) {
        layout.append(group);
    }
}

content.replaceChildren(fragment);


 }
}
if(!customElements.get(TAG))customElements.define(TAG,ARGlassBattery);
window.customCards=window.customCards||[];if(!window.customCards.some(c=>c.type===TAG))window.customCards.push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Centro batterie");},get description(){return tr(null,"Riepilogo Classic Glass o centro completo; rilevamento automatico e selezione manuale.");},preview:false});
})();

(() => {
  'use strict';
const tr=globalThis.ARGlassI18n.t;

  const TAG = 'ar-glass-universal-color-editor';
  const validColor = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
  class ColorEditor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML = `
        <style>
          :host{display:block}
          .appearance{display:grid;gap:12px;margin-top:16px}
          h3{margin:0;font-size:16px;font-weight:600}
          .colors{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:12px}
          .picker{display:grid;gap:6px;min-width:0;padding:12px;border:1px solid var(--divider-color,#888);border-radius:12px}
          label{display:grid;gap:8px;font-size:14px}
          input[type=color]{box-sizing:border-box;width:100%;height:44px;padding:3px;cursor:pointer;border:1px solid var(--divider-color,#888);border-radius:8px;background:var(--card-background-color,transparent)}
          .hint{font-size:12px;color:var(--secondary-text-color)}
          button{min-height:36px;border:1px solid var(--divider-color,#888);background:transparent;color:var(--primary-text-color);border-radius:8px;cursor:pointer;padding:6px 10px;font:inherit}
          button:disabled{opacity:.45;cursor:default}
          input:focus-visible,button:focus-visible{outline:2px solid var(--primary-color,#7dd3fc);outline-offset:2px}
        </style>
        <ha-form></ha-form>
        <section class="appearance"><h3 data-ar-text="Aspetto">Aspetto</h3><div class="colors"></div></section>`;
      this.form = this.shadowRoot.querySelector('ha-form');
      this.inputs = new Map();
      this.form.addEventListener('value-changed', event => {
        event.stopPropagation();
        if (!this.definition || !this.config) return;
        const next = {...this.config};
        for (const field of this.definition.schema) delete next[field.name];
        Object.assign(next, event.detail.value || {});
        this.commit(next);
      });
    }
    setDefinition(definition, defaults, resolveSchema) {
      this.definition = {...definition,schema:definition.schema.filter(field => !['accent','surface'].includes(field.name))};
      this.defaults = defaults;
      this.resolveSchema=resolveSchema;
      this.form.schema = this.definition.schema;
      this.form.computeLabel = this.definition.computeLabel;
      this.form.computeHelper = this.definition.computeHelper;
      const container = this.shadowRoot.querySelector('.colors');
      container.replaceChildren();
      this.inputs.clear();
      for (const [key,title] of [['accent',tr(this,"Colore icona")],['surface',tr(this,"Colore sfondo")]]) {
        const box = document.createElement('div');box.className='picker';
        const label = document.createElement('label');label.textContent=title;const caption=document.createElement('span');caption.textContent=title;label.textContent='';label.append(caption);
        const input = document.createElement('input');input.type='color';
        label.append(input);
        const hint = document.createElement('div');hint.className='hint';
        const reset = document.createElement('button');reset.type='button';reset.textContent=tr(this,"Ripristina predefinito");
        input.onchange = () => this.commit({...this.config,[key]:input.value});
        reset.onclick = () => {const next={...this.config};delete next[key];this.commit(next);};
        box.append(label,hint,reset);container.append(box);
        this.inputs.set(key,{input,hint,reset,caption});
      }
      this.update();
    }
    set hass(value) { this.h=value;globalThis.ARGlassI18n.sync(this);this.form.hass = value;this.update(); }
    setConfig(config) { this.config={...config};this.update(); }
    update() {
      if (!this.config || !this.definition) return;
      const schema=this.resolveSchema?this.resolveSchema(this.definition.schema,this.config):this.definition.schema;
      const schemaSignature=JSON.stringify(schema);if(schemaSignature!==this.schemaSignature){this.schemaSignature=schemaSignature;this.form.schema=schema;}
      const data = Object.fromEntries(schema.filter(field => this.config[field.name]!==undefined).map(field => [field.name,this.config[field.name]]));
      const signature = JSON.stringify(data);
      if (signature !== this.formSignature) {
        this.formSignature=signature;
        this.form.data=data;
      }
      const defaults = this.defaults(this.config);
      for (const [key,ui] of this.inputs) {
        ui.caption.textContent=tr(this,key==='accent'?'Colore icona':'Colore sfondo');ui.reset.textContent=tr(this,'Ripristina predefinito');const custom=validColor(this.config[key]);
        ui.input.value=custom?this.config[key]:defaults[key];
        ui.reset.disabled=!custom;
        ui.hint.textContent=custom?tr(this,"Personalizzato"):tr(this,"Predefinito");
      }
    }
    commit(config) {
      this.setConfig(config);
      this.dispatchEvent(new CustomEvent('config-changed',{detail:{config},bubbles:true,composed:true}));
    }
  }
  if (!customElements.get(TAG)) customElements.define(TAG,ColorEditor);
})();
(() => {
const tr=globalThis.ARGlassI18n.t;

  const TAG = 'ar-glass-universal-cover';
  class Cover extends HTMLElement {
    static getStubConfig() { return {entity: ''}; }
    static getConfigForm() {
      return {schema:[
        {name:'entity',required:true,selector:{entity:{filter:{domain:'cover'}}}},
        {name:'name',selector:{text:{}}},
        {name:'icon',selector:{icon:{}}}
      ],computeLabel:f=>tr(this,({entity:'Entità',name:'Nome visualizzato',icon:'Icona'})[f.name]||f.name)};
    }
    constructor(){
      super();
      this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML = `<style>
        :host{display:block;min-width:0}*{box-sizing:border-box}
        ha-card{color:#f4f7fc;background:linear-gradient(145deg,#293d51,#182638);border:1px solid #dbeafe35;border-radius:20px;box-shadow:0 4px 16px #0003,inset 0 1px 0 #ffffff0f;padding:14px;display:grid;gap:12px;backdrop-filter:blur(6px)}
        .header{display:flex;gap:10px;align-items:center}.header ha-icon{color:#7dd3fc}.name{font-weight:650}.state{font-size:12px;color:#b4c3d6}
        .actions{display:flex;gap:8px}button{flex:1;min-height:44px;color:#f1f5f9;border:1px solid #ffffff30;background:#ffffff0b;border-radius:14px;font:inherit;cursor:pointer}button:disabled{opacity:.4;cursor:default}input{width:100%;accent-color:#7dd3fc}.position{display:grid;gap:4px;font-size:13px}[hidden]{display:none!important}
      </style><ha-card><div class="header"><ha-icon id="icon" icon="mdi:blinds"></ha-icon><div><div class="name"></div><div class="state"></div></div></div><div class="actions"><button data-feature="1" data-service="open_cover"><ha-icon icon="mdi:chevron-up"></ha-icon><span data-ar-text="Apri">Apri</span></button><button data-feature="8" data-service="stop_cover"><ha-icon icon="mdi:stop"></ha-icon><span>Stop</span></button><button data-feature="2" data-service="close_cover"><ha-icon icon="mdi:chevron-down"></ha-icon><span data-ar-text="Chiudi">Chiudi</span></button></div><label class="position" hidden><span id="position"></span><input type="range" min="0" max="100" step="1" aria-label="Posizione di apertura" data-ar-aria-label="Posizione di apertura"></label><div class="state" role="status"></div></ha-card>`;
      this.$ = s=>this.shadowRoot.querySelector(s);
      for(const button of this.shadowRoot.querySelectorAll('button'))button.onclick=()=>this.command(button.dataset.service,Number(button.dataset.feature));
      this.$('input').oninput=e=>{this.dragging=true;this.$('#position').textContent=tr(this,"Apertura ")+e.target.value+'%';};
      this.$('input').onchange=e=>{this.dragging=false;this.command('set_cover_position',4,{position:Number(e.target.value)});};
    }
    setConfig(c){this.c=c;this.render();}
    set hass(h){this.h=h;;globalThis.ARGlassI18n.sync(this);this.render();}
    getGridOptions(){return {columns:6,rows:'auto',min_columns:4};}
    render(){
      if(!this.c)return;
      const e=this.h?.states?.[this.c.entity];
      const flags=Number(e?.attributes?.supported_features)||0;
      const live=e&&!['unknown','unavailable'].includes(e.state);
      this.$('.name').textContent=this.c.name||e?.attributes?.friendly_name||tr(this,"Tapparella");
      this.$('#icon').setAttribute('icon',this.c.icon||'mdi:blinds');
      this.$('.state').textContent=({open:tr(this,"Aperta"),closed:tr(this,"Chiusa"),opening:tr(this,"In apertura"),closing:tr(this,"In chiusura")})[e?.state]||tr(this,"Non disponibile");
      const position=e?.attributes?.current_position;
      for(const b of this.shadowRoot.querySelectorAll('button')){
        b.hidden=!(flags&Number(b.dataset.feature));
        b.disabled=!live||this.busy;
      }
      this.$('.position').hidden=!(flags&4);
      this.$('input').disabled=!live||this.busy;
      if(!this.dragging){
        this.$('input').value=Number.isFinite(position)?position:0;
        this.$('#position').textContent=Number.isFinite(position)?tr(this,"Apertura ")+position+'%':tr(this,"Posizione non disponibile");
      }
    }
    async command(service,flag,data={}){
      const e=this.h?.states?.[this.c.entity];
      if(this.busy||!e||!e.entity_id.startsWith('cover.')||['unknown','unavailable'].includes(e.state)||!(e.attributes.supported_features&flag))return;
      this.busy=true;this.render();
      try{await this.h.callService('cover',service,{entity_id:e.entity_id,...data});this.$('[role=status]').textContent='';}
      catch{this.$('[role=status]').textContent=tr(this,"Comando non riuscito.");}
      finally{this.busy=false;this.render();}
    }
  }
  customElements.define(TAG,Cover);
  (window.customCards ||= []).push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Tapparelle");},get description(){return tr(null,"Apertura, stop, chiusura e posizione supportata.");}});
})();
(() => {
  'use strict';
const tr=globalThis.ARGlassI18n.t;

  const TAG = 'ar-glass-universal-daikin';
  const MODES=[['cool','Raffrescamento','mdi:snowflake','#60a5fa'],['dry','Deumidifica','mdi:water-percent','#67e8f9'],['heat','Riscaldamento','mdi:fire','#fb923c'],['fan_only','Ventilazione','mdi:fan','#6ee7b7'],['heat_cool','Automatico','mdi:autorenew','#c4b5fd'],['off','Spento','mdi:power','#94a3b8']];
  const labels={Auto:'Automatica',Silence:'Silenziosa',Off:'Ferme',Vertical:'Verticale',Horizontal:'Orizzontale','3D':'3D · entrambe',none:'Normale',away:'Assenza',eco:'Eco',boost:'Boost'};
  const numeric = v => v !== null && v !== undefined && String(v).trim() !== '' && Number.isFinite(Number(v));
  const fmt = (n,scope) => numeric(n) ? Number(n).toLocaleString(globalThis.ARGlassI18n.locale(scope),{minimumFractionDigits:1,maximumFractionDigits:1}) : '—';
  const clamp = (n,l,h) => Math.min(h,Math.max(l,n));
  const tint = n => !numeric(n) ? '#94a3b8' : n<=16 ? '#60a5fa' : n<=19 ? '#67e8f9' : n<=21.5 ? '#facc75' : n<=24 ? '#fb923c' : '#f87171';
  const near = (a,b) => numeric(a)&&numeric(b)&&Math.abs(Number(a)-Number(b))<0.01;
  const climateId = id => typeof id==='string' && /^climate\.[a-z0-9_]+$/.test(id);
  class ARGlassDaikin extends HTMLElement {
    constructor(){
      super(); this.attachShadow({mode:'open'});
      this._draft=null; this._review=null; this._dragging=false; this._scale=null; this._pending=null; this._message=''; this._busy=false; this._serial=0;
      this.shadowRoot.innerHTML=`
        <style>
          :host{display:block;min-width:0;color:#f1f5f9;--accent:#facc75;}
          ha-card{box-sizing:border-box;width:100%;height:auto;min-width:0;padding:16px 16px 12px;border:1px solid #dbeafe30;border-radius:22px;background:linear-gradient(145deg,#293f56e8,#142336ee);box-shadow:0 6px 18px #0003,inset 0 1px 0 #ffffff12;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#f1f5f9;}
          .head{display:flex;align-items:center;gap:8px;min-width:0;}
          .head ha-icon{color:var(--accent);--mdc-icon-size:21px;flex:none;}
          .name{font-weight:650;font-size:15px;flex:1;min-width:0;overflow-wrap:anywhere;}
          .ambient{font-size:12px;color:#c5d5e5;text-align:right;white-space:nowrap;}
          .dial{position:relative;width:min(100%,210px);aspect-ratio:1/1;margin:7px auto -6px;}
          svg{display:block;width:100%;height:100%;overflow:visible;}
          .progress{stroke:var(--accent);transition:stroke .14s,stroke-dasharray .12s;}
          .dialtext{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:3px;pointer-events:none;padding-bottom:7px;}
          .target{font-size:clamp(29px,7vw,43px);font-weight:650;line-height:1.12;letter-spacing:-1.6px;font-variant-numeric:tabular-nums;}
          .subtitle{font-size:11px;color:#d4deeb;}
          .mode{font-size:10px;font-weight:650;letter-spacing:.7px;color:var(--accent);margin-top:5px;text-align:center;}
          .range{display:block;appearance:none;-webkit-appearance:none;width:100%;height:38px;margin:0;background:transparent;cursor:pointer;touch-action:pan-y;box-sizing:border-box;accent-color:var(--accent);}
          .range::-webkit-slider-runnable-track{height:8px;background:linear-gradient(90deg,#60a5fa,#67e8f9,#facc75,#fb923c,#f87171);border-radius:20px;}
          .range::-moz-range-track{height:8px;background:linear-gradient(90deg,#60a5fa,#67e8f9,#facc75,#fb923c,#f87171);border-radius:20px;}
          .range::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;background:var(--accent);border:3px solid #fff;width:26px;height:26px;border-radius:50%;margin-top:-9px;box-shadow:0 2px 8px #0007;}
          .range::-moz-range-thumb{background:var(--accent);border:3px solid #fff;width:20px;height:20px;border-radius:50%;box-shadow:0 2px 8px #0007;}
          .range:disabled{opacity:.42;cursor:default;}.range:focus-visible{outline:2px solid #7dd3fc;outline-offset:3px;border-radius:10px;}
          .controls{display:grid;grid-template-columns:42px minmax(0,1fr) 42px;gap:8px;align-items:center;margin-top:3px;}
          .step{box-sizing:border-box;width:42px;height:42px;padding:0;display:grid;place-items:center;border:1px solid #dbeafe40;border-radius:50%;background:#ffffff12;color:#f1f5f9;font:500 27px/1 system-ui;cursor:pointer;touch-action:manipulation;}
          .step:active{background:#ffffff28;}.step:disabled{opacity:.35;cursor:default;}.step:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px;}
          .review{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px;}.review[hidden]{display:none;}
          .review button{border:1px solid #dbeafe40;border-radius:12px;background:#ffffff12;color:#f1f5f9;padding:9px 13px;font:600 12px system-ui;cursor:pointer;}.review .apply{background:#854d25;border-color:#fdba74;}.review button:disabled{opacity:.4;}
          .limits{display:flex;justify-content:space-between;font-size:11px;color:#b9cadc;}
          .status{min-height:30px;font-size:11px;line-height:1.4;margin-top:8px;color:#c5d5e5;text-align:center;overflow-wrap:anywhere;}.status.wait{color:#fcd38b;}.status.error{color:#fda4af;}
          .mode{display:none}.ambient{white-space:normal;flex:none;max-width:42%;line-height:1.4}.dial{width:min(100%,210px);margin:7px auto 0}.dialtext{padding:0;gap:4px}.target{font-size:clamp(28px,6vw,40px)}.subtitle{font-size:10px;text-align:center;max-width:70%;line-height:1.3}.active-mode{text-align:center;color:var(--accent);font-weight:650;font-size:13px;margin:0 0 8px;min-height:18px}.section-title{font-size:12px;color:#c5d5e5;margin:12px 0 8px;font-weight:650}.modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;align-items:stretch}.mode-btn{box-sizing:border-box;min-width:0;width:100%;height:78px;border:1px solid #ffffff25;border-radius:13px;background:#ffffff09;color:#e5edf5;padding:6px 3px;display:grid;grid-template-rows:26px 30px;align-content:center;justify-items:center;align-items:center;gap:3px;cursor:pointer;touch-action:manipulation}.mode-btn ha-icon{--mdc-icon-size:24px;color:var(--mode-color)}.mode-btn span{display:flex;align-items:center;justify-content:center;text-align:center;font:550 11px/1.2 system-ui;overflow-wrap:anywhere;width:100%;height:30px}.mode-btn[aria-pressed=true]{border-color:var(--mode-color);background:color-mix(in srgb,var(--mode-color) 20%,transparent)}.mode-btn:disabled{opacity:.38;cursor:default}.setting{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:10px;padding:10px 0;border-top:1px solid #ffffff15;font-size:12px}.setting[hidden]{display:none}.setting select{box-sizing:border-box;width:100%;min-width:0;border:1px solid #ffffff25;border-radius:10px;background:#25394d;color:#eef6ff;font:500 13px system-ui;padding:8px 5px}.setting select:disabled{opacity:.45}.setting label{overflow-wrap:anywhere}.controls{grid-template-columns:42px minmax(0,1fr) 42px}.controls[hidden],.limits[hidden]{display:none}.remote{container-type:inline-size}.status{min-height:18px}.range::-webkit-slider-runnable-track{background:linear-gradient(90deg,#ffffff30,var(--accent))}.range::-moz-range-track{background:linear-gradient(90deg,#ffffff30,var(--accent))}@container (max-width: 285px){.modes{grid-template-columns:repeat(2,minmax(0,1fr))}.setting{grid-template-columns:minmax(0,1fr)}.head{flex-wrap:wrap}.ambient{max-width:100%}} 
        </style>
        <ha-card class="remote">
          <div class="head"><ha-icon icon="mdi:air-conditioner"></ha-icon><div class="name"></div><div class="ambient"></div></div>
          <div class="dial"><svg viewBox="0 0 190 190" aria-hidden="true"><circle cx="95" cy="95" r="77" pathLength="100" transform="rotate(135 95 95)" stroke="#ffffff20" stroke-width="12" stroke-linecap="round" stroke-dasharray="75 100" fill="none"/><circle class="progress" cx="95" cy="95" r="77" pathLength="100" transform="rotate(135 95 95)" stroke-width="12" stroke-linecap="round" stroke-dasharray="0 100" fill="none"/></svg><div class="dialtext"><div class="target">—</div><div class="subtitle" data-ar-text="Temperatura desiderata">Temperatura desiderata</div><div class="mode"></div></div></div>
          <div class="active-mode"></div><div class="controls"><button type="button" class="step minus" aria-label="Diminuisci temperatura" data-ar-aria-label="Diminuisci temperatura" disabled>−</button><input class="range" type="range" aria-label="Temperatura desiderata" data-ar-aria-label="Temperatura desiderata" disabled><button type="button" class="step plus" aria-label="Aumenta temperatura" data-ar-aria-label="Aumenta temperatura" disabled>+</button></div><div class="limits"><span class="min">—</span><span class="max">—</span></div><div class="status" role="status" aria-live="polite"></div><div class="review" hidden><button type="button" class="cancel" data-ar-text="Annulla">Annulla</button><button type="button" class="apply" data-ar-text="Conferma">Conferma</button></div>
          <div class="section-title" data-ar-text="Modalità di funzionamento">Modalità di funzionamento</div><div class="modes">${MODES.map(([id,label,icon,color])=>`<button type="button" class="mode-btn" data-mode="${id}" style="--mode-color:${color}" aria-pressed="false" disabled><ha-icon icon="${icon}"></ha-icon><span>${label}</span></button>`).join('')}</div>
          <div class="section-title" data-ar-text="Ventola e impostazioni">Ventola e impostazioni</div>
          <div class="setting" data-field="fan_mode"><label for="fan" data-ar-text="Velocità ventola">Velocità ventola</label><select id="fan" disabled></select></div>
          <div class="setting" data-field="swing_mode"><label for="swing" data-ar-text="Oscillazione alette">Oscillazione alette</label><select id="swing" disabled></select></div>
          <div class="setting" data-field="preset_mode"><label for="preset" data-ar-text="Programma">Programma</label><select id="preset" disabled></select></div>
        </ha-card>`;
      const q = s=>this.shadowRoot.querySelector(s);
      this._els={subtitle:q('.subtitle'),name:q('.name'),ambient:q('.ambient'),target:q('.target'),mode:q('.mode'),progress:q('.progress'),range:q('.range'),minus:q('.minus'),plus:q('.plus'),min:q('.min'),max:q('.max'),status:q('.status'),review:q('.review'),apply:q('.apply'),cancel:q('.cancel')};
      this._stepTimer=null;this._op=null;this._opSerial=0;
      for(const [button,direction] of [[this._els.minus,-1],[this._els.plus,1]]){
        button.addEventListener('click',e=>{e.stopPropagation();this._nudge(direction);});
      }
      this._modeButtons=[...this.shadowRoot.querySelectorAll('.mode-btn')];
      this._settings=[['fan_mode','fan_modes','set_fan_mode'],['swing_mode','swing_modes','set_swing_mode'],['preset_mode','preset_modes','set_preset_mode']].map(([field,list,service])=>({field,list,service,row:q(`[data-field="${field}"]`),select:q(`[data-field="${field}"] select`)}));
      for(const b of this._modeButtons)b.addEventListener('click',e=>{e.stopPropagation();this._command('set_hvac_mode','hvac_mode','hvac_modes',b.dataset.mode);});
      for(const item of this._settings)item.select.addEventListener('change',e=>{e.stopPropagation();this._command(item.service,item.field,item.list,item.select.value);});
      const r=this._els.range;
      this._els.apply.addEventListener('click',e=>{e.stopPropagation();const v=this._review;this._review=null;if(numeric(v))this._commit(v,true);else this._render();});
      this._els.cancel.addEventListener('click',e=>{e.stopPropagation();this._review=null;this._message='';this._render();});
      r.addEventListener('input',e=>{
        e.stopPropagation();if(r.disabled||!this._scale)return;
        const tick=Number(r.value),scale=this._scale;
        if(!Number.isInteger(tick)||tick<0||tick>scale.count)return;
        this._cancelStep();this._review=null;this._dragging=true;
        this._draft=Number((scale.lo+tick*scale.step).toFixed(3));this._message='';this._render();
      });
      r.addEventListener('change',e=>{
        e.stopPropagation();if(!this._dragging)return;
        const value=this._draft;this._dragging=false;this._draft=null;
        if(!r.disabled&&numeric(value))this._commit(value);else this._render();
      });
      const cancelDrag=()=>{if(this._dragging){this._dragging=false;this._draft=null;this._render();}};
      r.addEventListener('pointercancel',cancelDrag);r.addEventListener('blur',cancelDrag);
    }
    setConfig(c){
      if(c.entity && !climateId(c.entity))throw new Error(tr(this,"Seleziona un climatizzatore climate."));
      if(c.room_sensor && !/^sensor\.[a-z0-9_]+$/.test(c.room_sensor))throw new Error(tr(this,"Seleziona un sensore di temperatura."));
      if(this._config?.entity!==c.entity){this._opSerial++;clearTimeout(this._opTimer);this._op=null;this._cancelStep();this._review=null;this._dragging=false;this._scale=null;this._serial++;clearTimeout(this._timer);this._pending=null;this._draft=null;this._busy=false;this._message='';}
      this._config={...c};this._render();
    }
    set hass(h){this._hass=h;;globalThis.ARGlassI18n.sync(this);this._render();}
    set preview(v){this._preview=!!v;this._render();} get preview(){return this._preview;}
    getCardSize(){return 9;}
    getGridOptions(){return {columns:12,rows:'auto',min_columns:6,max_columns:12};}
    static getStubConfig(hass,entities=[],fallback=[]){
      const ids=[...(entities||[]),...(fallback||[]),...Object.keys(hass?.states||{})];
      return {entity:ids.find(id=>climateId(id)&&hass?.states?.[id]?.attributes?.hvac_modes?.includes('cool'))||'',name:tr(hass,"Climatizzatore")};
    }
    static getConfigForm(){return {schema:[
      {name:'entity',required:true,selector:{entity:{domain:'climate'}}},
      {name:'room_sensor',selector:{entity:{domain:'sensor',device_class:'temperature'}}},
      {name:'name',selector:{text:{}}}
    ],computeLabel:f=>({entity:tr(this,"Climatizzatore"),room_sensor:tr(this,"Sensore temperatura ambiente"),name:tr(this,"Nome visualizzato")})[f.name],computeHelper:f=>f.name==='room_sensor'?tr(this,"Opzionale: usa un sensore ambiente separato; altrimenti la temperatura del climatizzatore."):undefined};}
    _state(){
      const e=this._hass?.states?.[this._config?.entity],a=e?.attributes||{};
      const target=numeric(a.temperature)?Number(a.temperature):null;
      const step=numeric(a.target_temp_step)&&Number(a.target_temp_step)>0?Number(a.target_temp_step):1;
      const lo=numeric(a.min_temp)?Number(a.min_temp):null, hi=numeric(a.max_temp)?Number(a.max_temp):null;
      const available=!!e&&!['unknown','unavailable'].includes(e.state);
      const ok=available&&['heat','cool','heat_cool','auto'].includes(e.state)&&Boolean(Number(a.supported_features)&1)&&a.temperature_unit==='°C'&&target!==null&&lo!==null&&hi!==null&&hi>lo&&step>0&&step<=hi-lo;
      return {e,a,target,step,lo,hi,ok,available};
    }
    _cancelStep(){clearTimeout(this._stepTimer);this._stepTimer=null;}
    _nudge(direction){
      const s=this._state();if(this._preview||!s.ok||this._busy||this._op)return;
      const current=this._draft??this._review??this._pending?.target??s.target;
      const tick=clamp(Math.round((current-s.lo)/s.step)+direction,0,Math.floor((s.hi-s.lo)/s.step+1e-8));
      const next=Number((s.lo+tick*s.step).toFixed(3));
      if(near(next,current))return;
      this._cancelStep();this._review=null;this._dragging=false;this._draft=next;this._message='';
      this._stepTimer=setTimeout(()=>{this._stepTimer=null;const value=this._draft;this._draft=null;if(numeric(value))this._commit(value);else this._render();},350);
      this._render();
    }
    _commit(value,approved=false){
      const s=this._state();if(this._preview||!s.ok||this._busy||this._op){this._render();return;}
      if(!numeric(value)||Number(value)<s.lo-0.001||Number(value)>s.hi+0.001){this._message=tr(this,"Valore non valido: nessun comando inviato.");this._render();return;}
      const target=Number((s.lo+Math.round((Number(value)-s.lo)/s.step)*s.step).toFixed(3));
      if(target<s.lo-0.001||target>s.hi+0.001||!near(target,value)){this._message=tr(this,"Incremento non valido: nessun comando inviato.");this._render();return;}
      // Large changes and upward moves to maximum require an explicit separate click.
      if(!approved&&(Math.abs(target-s.target)>2.001||(target>s.target&&target>=s.hi-0.01))){this._review=target;this._message='';this._render();return;}
      this._review=null;
      if(this._pending&&near(target,this._pending.target)){this._render();return;}
      if(!this._pending&&near(target,s.target)){this._render();return;}
      const token=++this._serial;
      clearTimeout(this._timer);this._pending={target,token};this._message='';this._busy=true;this._render();
      this._timer=setTimeout(()=>{if(this._pending?.token===token){this._pending=null;this._busy=false;this._serial++;this._message=tr(this,"Valore non confermato da Home Assistant. Riprova o verifica il Daikin.");this._render();}},45000);
      let request;
      try{request=this._hass.callService('climate','set_temperature',{entity_id:this._config.entity,temperature:target});}
      catch(err){request=Promise.reject(err);}
      Promise.resolve(request).then(()=>{
        if(this._serial!==token)return;this._busy=false;this._render();
      }).catch(()=>{
        if(this._serial!==token)return;this._busy=false;clearTimeout(this._timer);this._pending=null;this._message=tr(this,"Comando non riuscito. Riprova.");this._render();
      });
    }
    _command(service,field,list,value){
      const s=this._state();if(this._preview||!s.available||this._busy||this._pending||this._op||this._draft!==null||this._review!==null||!Array.isArray(s.a[list])||!s.a[list].includes(value)||(field!=='hvac_mode'&&s.e.state==='off')){this._render();return;}
      if((field==='hvac_mode'?s.e.state:s.a[field])===value){this._render();return;}
      const token=++this._opSerial;this._op={field,value,token};this._message='';this._render();
      this._opTimer=setTimeout(()=>{if(this._op?.token===token){this._op=null;this._message=tr(this,"Impostazione non confermata da Home Assistant.");this._render();}},30000);
      Promise.resolve().then(()=>{if(this._op?.token!==token)return;return this._hass.callService('climate',service,{entity_id:this._config.entity,[field]:value});}).catch(()=>{if(this._op?.token===token){clearTimeout(this._opTimer);this._op=null;this._message=tr(this,"Comando non riuscito.");this._render();}});
    }
    _renderRemote(s){
      if(this._op&&s.available&&(this._op.field==='hvac_mode'?s.e.state:s.a[this._op.field])===this._op.value){clearTimeout(this._opTimer);this._op=null;this._message='';}
      const locked=this._preview||!s.available||this._busy||!!this._pending||!!this._op||this._draft!==null||this._review!==null;
      for(const b of this._modeButtons){b.disabled=locked||!s.a.hvac_modes?.includes(b.dataset.mode);b.setAttribute('aria-pressed',String(s.e?.state===b.dataset.mode));}
      for(const b of this._modeButtons){const label=MODES.find(m=>m[0]===b.dataset.mode)?.[1];if(label)b.querySelector('span').textContent=tr(this,label);}
      for(const item of this._settings){const options=Array.isArray(s.a[item.list])?s.a[item.list]:[];item.row.hidden=!options.length;const key=JSON.stringify([options,this._arLocale]);if(item.key!==key){item.key=key;item.select.replaceChildren();const blank=document.createElement('option');blank.value='';blank.textContent='—';item.select.append(blank);for(const v of options){const o=document.createElement('option');o.value=v;o.textContent=labels[v]?tr(this,labels[v]):v;item.select.append(o);}}item.select.value=options.includes(s.a[item.field])?s.a[item.field]:'';item.select.disabled=locked||s.e?.state==='off'||!options.length;}
    }
    _render(){
      if(!this._config||!this._els)return;
      const s=this._state(),el=this._els;
      if(this._pending&&!this._busy&&s.ok&&near(s.target,this._pending.target)){
        clearTimeout(this._timer);this._pending=null;this._message='';
      }
      this._renderRemote(s);
      const val=this._draft??this._review??this._pending?.target??s.target;
      const active=MODES.find(m=>m[0]===s.e?.state);const color=active?.[3]||'#94a3b8';this.style.setProperty('--accent',color);this.shadowRoot.querySelector('.active-mode').textContent=active?tr(this,active[1]):tr(this,"Non disponibile");
      const ambient=this._hass?.states?.[this._config.room_sensor];
      el.name.textContent=this._config.name||s.a.friendly_name||tr(this,"Climatizzatore");
      const room=this._config.room_sensor?ambient?.state:s.a.current_temperature;el.ambient.textContent=tr(this,"Ambiente · ")+(numeric(room)?fmt(room,this)+' °C':'—');
      el.target.textContent=s.ok&&numeric(val)?fmt(val,this)+'°':'—';el.subtitle.textContent=s.ok?tr(this,"Temperatura desiderata"):s.e?.state==='off'?tr(this,"Climatizzatore spento"):tr(this,"Temperatura non regolabile");
      el.mode.textContent=!s.ok?tr(this,"NON DISPONIBILE"):s.e.state==='off'?tr(this,"SPENTO"):s.a.hvac_action==='heating'?tr(this,"RISCALDAMENTO"):s.a.hvac_action==='idle'?tr(this,"IN ATTESA"):tr(this,"TERMOVALVOLA");
      const f=s.ok&&numeric(val)?clamp((val-s.lo)/(s.hi-s.lo),0,1):0;
      el.progress.setAttribute('stroke-dasharray',`${f*75} 100`);el.progress.style.visibility=f>0?'visible':'hidden';
      const r=el.range;r.disabled=!s.ok||this._preview||this._busy||!!this._op;this.shadowRoot.querySelector('.controls').hidden=!s.ok;this.shadowRoot.querySelector('.limits').hidden=!s.ok;
      if(s.ok&&!this._dragging){
        const count=Math.floor((s.hi-s.lo)/s.step+1e-8);
        const scale={lo:s.lo,hi:s.hi,step:s.step,count};
        if(!this._scale||['lo','hi','step','count'].some(k=>this._scale[k]!==scale[k])){
          r.min='0';r.max=String(count);r.step='1';this._scale=scale;
        }
        const tick=String(Math.round(clamp((val-s.lo)/s.step,0,count)));
        if(r.value!==tick)r.value=tick;
      }
      if(s.ok)r.setAttribute('aria-valuetext',fmt(val,this)+tr(this," gradi Celsius"));
      el.minus.disabled=r.disabled||(s.ok&&numeric(val)&&Number(val)<=s.lo);el.plus.disabled=r.disabled||(s.ok&&numeric(val)&&Number(val)>=s.hi);
      el.min.textContent=s.ok?fmt(s.lo,this)+'°':'—';el.max.textContent=s.ok?fmt(s.hi,this)+'°':'—';
      let msg='';let cls='status';
      if(this._preview){msg=tr(this,"Anteprima · comandi disabilitati");}
      else if(this._draft!==null){msg=(this._stepTimer!==null?tr(this,"Impostazione in corso · "):tr(this,"Rilascia per impostare · "))+fmt(s.target,this)+tr(this," °C attuali");cls+=' wait';}
      else if(this._review!==null){msg=tr(this,"Variazione ampia o temperatura massima: conferma ")+fmt(this._review,this)+tr(this," °C. Nessun nuovo comando inviato.");cls+=' wait';}
      else if(this._pending){msg=tr(this,"In attesa di conferma HA · ")+fmt(s.target,this)+tr(this," °C attuali");cls+=' wait';}
      else if(this._op){msg=tr(this,"In attesa di conferma della nuova impostazione");cls+=' wait';}
      else if(this._message){msg=this._message;cls+=' error';}
      else if(!s.available){msg=tr(this,"Climatizzatore non disponibile");cls+=' error';}
      else if(!s.ok){msg=tr(this,"Seleziona una modalità con temperatura regolabile");}
      else{msg=tr(this,"Confermato da HA · passo ")+fmt(s.step,this)+' °C';}
      el.review.hidden=this._review===null||this._preview;
      el.apply.disabled=!s.ok||this._busy||this._preview;
      el.apply.textContent=tr(this,"Conferma ")+fmt(this._review,this)+' °C';
      el.status.className=cls;el.status.textContent=msg;
    }
    disconnectedCallback(){this._opSerial++;clearTimeout(this._opTimer);this._op=null;this._cancelStep();clearTimeout(this._timer);this._serial++;this._busy=false;this._pending=null;this._draft=null;this._review=null;this._dragging=false;}
  }
  if(!customElements.get(TAG))customElements.define(TAG,ARGlassDaikin);
  window.customCards=window.customCards||[];
  if(!window.customCards.some(c=>c.type===TAG))window.customCards.push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Climatizzazione");},get description(){return tr(null,"Climatizzatore con selettore circolare, modalità, ventola, alette e programmi.");},preview:false});
})();
(() => {
'use strict';
const TAG='ar-glass-universal-energy';
const periods=[['giorno','Oggi','Today'],['settimana','Settimana','Week'],['mese','Mese','Month'],['anno','Anno','Year']];
const bounds={giorno:{duration:86400000,period:'hour',title:['Ultime 24 ore','Last 24 hours']},settimana:{duration:7*86400000,period:'day',title:['Ultimi 7 giorni','Last 7 days']},mese:{duration:30*86400000,period:'day',title:['Ultimi 30 giorni','Last 30 days']},anno:{duration:365*86400000,period:'month',title:['Ultimi 365 giorni','Last 365 days']}};
const sensor=id=>typeof id==='string'&&/^sensor\.[a-z0-9_]+$/.test(id);
const list=v=>Array.isArray(v)?[...new Set(v.filter(sensor))].slice(0,100):[];
const finite=v=>v!==null&&v!==undefined&&String(v).trim()!==''&&Number.isFinite(Number(v));
const unit=e=>String(e?.attributes?.unit_of_measurement||'').trim();
const lang=h=>globalThis.ARGlassI18n.language(h);
const tr=(s,it,en)=>lang(s?._hass||s)==='it'?it:en;
const local=s=>s?._hass?.locale?.language||s?._hass?.language||(lang(s?._hass)==='it'?'it-IT':'en-US');
function reading(e,kind){
 if(!finite(e?.state))return null;
 const n=Number(e.state),u=unit(e);
 if(kind==='power')return u==='W'?n:u==='kW'?n*1000:null;
 if(kind==='energy')return u==='kWh'?n:u==='Wh'?n/1000:u==='MWh'?n*1000:null;
 if(kind==='cost')return /^(EUR|€)$/i.test(u)?n:null;
 return null;
}
function historyValid(e){return ['total_increasing','total'].includes(e?.attributes?.state_class)&&['kWh','Wh','MWh'].includes(unit(e));}
function pointsFrom(result,id){
 const rows=Array.isArray(result?.[id])?result[id]:[];
 return rows.flatMap(r=>{
  const time=typeof r.start==='number'?r.start:Date.parse(r.start);
  if(!Number.isFinite(time))return [];
  const v=finite(r.change)&&Number(r.change)>=0?Number(r.change):null;
  return [{time,value:v}];
 }).sort((a,b)=>a.time-b.time).slice(-32);
}
const el=(tag,cls,content)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(content!==undefined)n.textContent=content;return n;};
const icon=(name)=>{const n=el('ha-icon');n.setAttribute('icon',name);return n;};
const configFields=[
 ['name','Nome centro energia','Energy center name'],['power_entity','Potenza totale (W/kW)','Total power (W/kW)'],
 ...periods.flatMap(([p,it,en])=>[[p+'_kwh','Consumo · '+it+' (kWh)','Energy · '+en+' (kWh)'],[p+'_eur','Costo · '+it+' (EUR)','Cost · '+en+' (EUR)']]),
 ['history_entity','Contatore cumulativo per lo storico (kWh)','Cumulative energy meter for history (kWh)'],
 ...periods.map(([p,it,en])=>['device_'+p+'_entities','Sensori per dispositivo · '+it+' (kWh o EUR)','Per-device sensors · '+en+' (kWh or EUR)']),
 ['device_power_entities','Potenza per dispositivo (W/kW)','Per-device power (W/kW)']
];
class ARGlassEnergy extends HTMLElement{
 static getStubConfig(){return {name:tr(null,'Centro energia','Energy center')};}
 static getConfigForm(){return {schema:configFields.map(([name])=>({name,selector:name==='name'?{text:{}}:{entity:{domain:'sensor',...(name.startsWith('device_')?{multiple:true}:{})}}})),computeLabel:field=>{const f=configFields.find(x=>x[0]===field.name);return f?tr(null,f[1],f[2]):field.name;},computeHelper:field=>field.name==='history_entity'?tr(null,'Seleziona un contatore cumulativo con statistiche a lungo termine. Non un valore di potenza.', 'Choose a cumulative meter with long-term statistics, not a power sensor.'):field.name.startsWith('device_')?tr(null,'Seleziona un solo sensore per dispositivo e per unità, relativo al periodo indicato.','Select one sensor per device and unit for the indicated period.'):undefined};}
 static reading(e,kind){return reading(e,kind);}
 static pointsFrom(r,id){return pointsFrom(r,id);}
 constructor(){
  super();this.attachShadow({mode:'open'});this.period='mese';this._seq=0;this._points=[];this._status='idle';
  this.shadowRoot.innerHTML=`<style>
  :host{display:block;min-width:0;color:#eef4fc;container-type:inline-size}*{box-sizing:border-box}[hidden]{display:none!important}
  ha-card{display:block;background:linear-gradient(145deg,#293e55e8,#142336f5 75%);border:1px solid #dbeafe30;border-radius:22px;padding:17px;color:#eef4fc;box-shadow:0 6px 20px #0003,inset 0 1px 0 #ffffff12;backdrop-filter:blur(8px);min-width:0}
  .head{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px}.head ha-icon{--mdc-icon-size:30px;color:#34d399}.head-title{flex:1;min-width:0}.title{font-size:clamp(18px,4cqw,25px);font-weight:700;overflow-wrap:anywhere}.sub,.label,.note{font-size:12px;color:#b4c3d6;line-height:1.45;overflow-wrap:anywhere}.power{padding:9px 13px;border-radius:14px;background:#ffffff0b;border:1px solid #ffffff1a;text-align:right}.power-value{font-size:20px;font-weight:700;color:#6ee7b7;white-space:nowrap}.summary{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.metric{border:1px solid #dbeafe25;background:linear-gradient(145deg,#344b5dc0,#172b3bce);border-radius:16px;padding:12px;min-width:0;text-align:left;color:inherit;font:inherit}.metric ha-icon{--mdc-icon-size:23px;color:#34d399;margin-bottom:7px}.metric .value{font-size:clamp(20px,4cqw,28px);font-weight:700;line-height:1.2;overflow-wrap:anywhere;color:#f1f5f9;font-variant-numeric:tabular-nums;margin:5px 0 0}.metric:disabled{opacity:1;cursor:default}.metric:not(:disabled){cursor:pointer}.tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:17px 0 12px}.tab{font:inherit;font-size:12px;color:#b4c3d6;background:#ffffff0b;border:1px solid #ffffff20;border-radius:12px;padding:11px 3px;cursor:pointer;min-width:0;overflow-wrap:anywhere}.tab.active{background:#34d39925;border-color:#34d39980;color:#b7f7dc;font-weight:700}.panel{background:#12223699;border:1px solid #dbeafe20;border-radius:17px;padding:14px;margin-top:12px;min-width:0}.panel-head{display:flex;align-items:center;gap:8px;justify-content:space-between;margin-bottom:10px}.panel-title{font-size:16px;font-weight:650;min-width:0;overflow-wrap:anywhere}.refresh{display:grid;place-items:center;min-height:36px;width:36px;color:#7dd3fc;background:#ffffff0b;border:1px solid #ffffff20;border-radius:10px;cursor:pointer}.refresh:disabled{opacity:.45}.period-summary{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:10px;color:#c5d3e2;font-size:13px;font-variant-numeric:tabular-nums}.period-summary strong{color:#6ee7b7;font-size:17px}.bars{height:150px;display:grid;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column;align-items:end;gap:3px;padding:8px 0 0;border-bottom:1px solid #ffffff22;background:repeating-linear-gradient(to top,transparent 0,transparent 35px,#ffffff0e 35px,#ffffff0e 36px);position:relative}.bar-col{height:100%;display:flex;align-items:flex-end;justify-content:center;min-width:0;border:0;padding:0;background:transparent;cursor:pointer}.bar-col.active .bar{background:#fbbf24}.interval-select{width:100%;margin-top:5px;border:1px solid #ffffff30;border-radius:10px;padding:8px;color:#eef4fc;background:#20354b;font:inherit;font-size:12px;min-width:0}.interval-selected{font-size:13px;font-weight:650;color:#d9f9ee;overflow-wrap:anywhere;margin-top:8px}.bar{width:85%;max-width:45px;border-radius:5px 5px 0 0;background:linear-gradient(#7dd3fc,#34d399);min-width:1px}.bar.missing{height:10px!important;background:repeating-linear-gradient(45deg,#ffffff22 0 2px,transparent 2px 4px);border:1px dashed #ffffff30}.chart-axis{display:flex;justify-content:space-between;gap:8px;color:#b4c3d6;font-size:11px;margin:7px 0}.group-title{font-size:12px;color:#b4c3d6;margin:10px 0 5px}.device{display:grid;grid-template-columns:minmax(0,1fr) max-content;gap:6px;width:100%;background:transparent;color:inherit;border:0;text-align:left;padding:8px 0;font:inherit;cursor:pointer;align-items:center}.device-name{font-size:13px;overflow-wrap:anywhere}.device-value{font-size:13px;font-weight:650;color:#d9f9ee;white-space:nowrap;font-variant-numeric:tabular-nums}.track{grid-column:1/-1;background:#ffffff12;border-radius:5px;height:7px;overflow:hidden}.fill{height:100%;border-radius:5px;background:#34d399}.unknown{color:#94a3b8}.note{margin:8px 0 0}.status{font-size:13px;color:#b4c3d6;margin:12px 0}.power-panel{margin-top:12px}button:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}
  @container(max-width:680px){.summary{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @container(max-width:350px){ha-card{padding:11px}.metric,.panel{padding:10px}.summary{gap:7px}.metric .value{font-size:20px}.head{gap:8px}.power{text-align:left}.tabs{gap:4px}.tab{font-size:11px}}
  </style><ha-card><div class="head"><ha-icon icon="mdi:flash"></ha-icon><div class="head-title"><div class="title" id="title"></div><div class="sub" id="sub"></div></div><div class="power" id="power"><div class="label" id="powerlabel"></div><div class="power-value" id="powerValue">—</div></div></div><div id="summary" class="summary"></div><div id="tabs" class="tabs" role="group"></div><section class="panel"><div class="panel-head"><div class="panel-title" id="periodTitle"></div></div><div id="periodSummary" class="period-summary"></div><div class="panel-head"><div class="panel-title" id="chartTitle"></div><button id="refresh" class="refresh" type="button"><ha-icon icon="mdi:refresh"></ha-icon></button></div><div id="chart"></div></section><section class="panel"><div class="panel-title" id="devicesTitle"></div><div id="devices"></div></section><section class="panel power-panel" id="powerPanel"><div class="panel-title" id="powerTitle"></div><div id="devicePower"></div></section></ha-card>`;
  this.$=id=>this.shadowRoot.getElementById(id);
  this.$('refresh').onclick=()=>this._load(true);
 }
 setConfig(config){
  if(!config)throw Error(tr(this,'Configurazione mancante','Missing configuration'));
  const c={...config};for(const [key] of configFields){if(key==='name')continue;if(key.startsWith('device_')){c[key]=list(c[key]);continue;}if(c[key]&&!sensor(c[key]))throw Error(tr(this,'Seleziona un sensore valido: ','Select a valid sensor: ')+key);}
  this._config=c;this._renderSignature='';this._seq++;this._historyKey='';this._status='idle';this._points=[];this._render();this._load();
 }
 set hass(h){this._hass=h;this._render();this._load();}
 connectedCallback(){this._render();this._load();}
 disconnectedCallback(){this._seq++;this._historyKey='';this._status='idle';}
 getCardSize(){return 9;}
 getGridOptions(){return {columns:12,rows:'auto',min_columns:6};}
 _t(it,en){return tr(this,it,en);}
 _entity(id){return this._hass?.states?.[id];}
 _fmt(v,kind){if(v===null)return '—';const opts=kind==='cost'?{style:'currency',currency:'EUR'}:{maximumFractionDigits:kind==='power'?1:2,minimumFractionDigits:kind==='energy'?2:0};return Number(v).toLocaleString(local(this),opts)+(kind==='energy'?' kWh':kind==='power'?' W':'');}
 _date(time,kind){if(!Number.isFinite(time))return '—';const tz=this._hass?.config?.time_zone;const opt=kind==='hour'?{hour:'2-digit',minute:'2-digit'}:kind==='month'?{month:'short',year:'2-digit'}:{day:'numeric',month:'short'};try{return new Date(time).toLocaleString(local(this),{...opt,...(tz?{timeZone:tz}:{})});}catch{return new Date(time).toLocaleString(local(this),opt);}}
 _more(id){if(id&&this._entity(id))this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));}
 _metric(p,kind,label,ic){const id=this._config[p+'_'+(kind==='cost'?'eur':'kwh')],b=el('button','metric');b.type='button';b.disabled=!this._entity(id);b.onclick=()=>this._more(id);b.append(icon(ic),el('div','label',label),el('div','value',this._fmt(reading(this._entity(id),kind),kind)));return b;}
 _render(){
  if(!this._config||!this.$)return;const c=this._config,$=this.$,p=periods.find(r=>r[0]===this.period)||periods[2];
  const ids=[...new Set(configFields.flatMap(([k])=>k==='name'?[]:list(Array.isArray(c[k])?c[k]:[c[k]])))];
  const signature=JSON.stringify([this.period,local(this),lang(this._hass),ids.map(id=>{const e=this._entity(id);return [id,e?.state,unit(e),e?.attributes?.friendly_name,e?.attributes?.state_class];})]);
  if(this._renderSignature===signature)return;this._renderSignature=signature;
  $('title').textContent=c.name||this._t('Centro energia','Energy center');$('sub').textContent=this._t('Consumi e costi della casa','Home energy use and costs');
  $('power').hidden=!c.power_entity;$('powerlabel').textContent=this._t('Potenza istantanea','Instantaneous power');$('powerValue').textContent=this._fmt(reading(this._entity(c.power_entity),'power'),'power');
  $('summary').replaceChildren(this._metric('giorno','energy',this._t('Consumo oggi','Energy today'),'mdi:flash'),this._metric('giorno','cost',this._t('Costo oggi','Cost today'),'mdi:currency-eur'),this._metric('mese','energy',this._t('Consumo mese','Energy this month'),'mdi:chart-line'),this._metric('mese','cost',this._t('Costo mese','Cost this month'),'mdi:cash'));
  if(this._tabsLocale!==lang(this._hass)||this._tabsPeriod!==this.period){
   this._tabsLocale=lang(this._hass);this._tabsPeriod=this.period;$('tabs').replaceChildren();
   for(const [key,it,en] of periods){const b=el('button','tab'+(key===this.period?' active':''),this._t(it,en));b.type='button';b.setAttribute('aria-pressed',String(key===this.period));b.onclick=()=>{if(this.period!==key){this.period=key;this._status='idle';this._points=[];this._render();this._load(true);}};$('tabs').append(b);}
  }
  $('periodTitle').textContent=this._t('Periodo: ','Period: ')+this._t(p[1],p[2]);
  const summary=el('div','',this._t('Consumo: ','Energy: '));summary.append(el('strong','',this._fmt(reading(this._entity(c[this.period+'_kwh']),'energy'),'energy')));
  const cost=el('div','',this._t('Costo: ','Cost: '));cost.append(el('strong','',this._fmt(reading(this._entity(c[this.period+'_eur']),'cost'),'cost')));$('periodSummary').replaceChildren(summary,cost);
  $('devicesTitle').textContent=this._t('Consumi per dispositivo','Energy by device');$('powerTitle').textContent=this._t('Potenza per dispositivo','Power by device');$('powerPanel').hidden=!c.device_power_entities?.length;
  this._deviceRows($('devices'),c['device_'+this.period+'_entities'],['energy','cost']);
  this._deviceRows($('devicePower'),c.device_power_entities,['power']);this._renderChart();
 }
 _deviceRows(target,ids,kinds){
  target.replaceChildren();ids=list(ids);if(!ids.length){target.append(el('p','note',this._t('Seleziona i sensori dei dispositivi nell’editor della scheda.','Select device sensors in the card editor.')));return;}
  const groups=new Map(kinds.map(k=>[k,[]]));const unknown=[];
  for(const id of ids){const e=this._entity(id),kind=kinds.find(k=>reading(e,k)!==null);const row={id,name:e?.attributes?.friendly_name||id,value:kind?reading(e,kind):null};if(kind)groups.get(kind).push(row);else unknown.push(row);}
  for(const [kind,rows] of groups){if(!rows.length)continue;target.append(el('div','group-title',kind==='energy'?this._t('Energia (kWh)','Energy (kWh)'):kind==='cost'?this._t('Costi (EUR)','Costs (EUR)'):this._t('Potenza (W)','Power (W)')));rows.sort((a,b)=>b.value-a.value);const max=Math.max(0,...rows.map(r=>r.value));
   for(const r of rows){const b=el('button','device');b.type='button';b.onclick=()=>this._more(r.id);b.append(el('span','device-name',r.name),el('span','device-value',this._fmt(r.value,kind)));const track=el('div','track'),fill=el('div','fill');fill.style.width=(max>0?Math.max(0,r.value)/max*100:0)+'%';track.append(fill);b.append(track);target.append(b);}
  }
  if(unknown.length){target.append(el('div','group-title',this._t('Valori non disponibili o unità incompatibili','Unavailable values or incompatible units')));for(const r of unknown){const b=el('button','device unknown');b.type='button';b.disabled=!this._entity(r.id);b.onclick=()=>this._more(r.id);b.append(el('span','device-name',r.name),el('span','device-value','—'));target.append(b);}}
  if(ids.length)target.append(el('p','note',this._t('Le barre sono relative al valore più alto del gruppo; non rappresentano una quota del totale.','Bars are relative to the highest value in each group, not a share of the total.')));
 }
 _renderChart(){
  const target=this.$('chart'),range=bounds[this.period],h=this._hass,e=this._entity(this._config.history_entity);
  this.$('chartTitle').textContent=this._t(...range.title);this.$('refresh').setAttribute('aria-label',this._t('Aggiorna storico','Refresh history'));this.$('refresh').title=this._t('Aggiorna storico','Refresh history');this.$('refresh').disabled=!h||!historyValid(e)||this._status==='loading';
  target.replaceChildren();
  if(!this._config.history_entity){target.append(el('p','status',this._t('Seleziona un contatore cumulativo nell’editor per visualizzare lo storico.','Select a cumulative energy meter in the card editor to display history.')));return;}
  if(!historyValid(e)){target.append(el('p','status',this._t('Serve un sensore cumulativo (Wh, kWh o MWh) con state_class total o total_increasing.','A cumulative energy sensor (Wh, kWh or MWh) with state_class total or total_increasing is required.')));return;}
  if(this._status==='loading'||this._status==='idle'){target.append(el('p','status',this._t('Caricamento statistiche…','Loading statistics…')));return;}
  if(this._status==='error'||!this._points.some(r=>r.value!==null)){target.append(el('p','status',this._status==='error'?this._t('Statistiche non disponibili. Verifica Recorder e riprova.','Statistics unavailable. Check Recorder and retry.'):this._t('Nessuna statistica disponibile per il periodo.','No statistics available for this period.')));return;}
  const max=Math.max(0,...this._points.map(p=>p.value??0)),bars=el('div','bars');bars.setAttribute('role','group');bars.setAttribute('aria-label',this._points.map(p=>this._date(p.time,range.period)+': '+this._fmt(p.value,'energy')).join('; '));
  const selection=el('select','interval-select'),detail=el('div','interval-selected'),buttons=[];
  selection.setAttribute('aria-label',this._t('Seleziona intervallo storico','Select history interval'));
  const choose=index=>{const p=this._points[index];if(!p)return;selection.value=String(index);detail.textContent=this._date(p.time,range.period)+' · '+this._fmt(p.value,'energy');buttons.forEach((b,i)=>{b.classList.toggle('active',i===index);b.setAttribute('aria-pressed',String(i===index));});};
  this._points.forEach((p,index)=>{const col=el('button','bar-col'),bar=el('div','bar'+(p.value===null?' missing':''));bar.style.height=(p.value===null?5:max>0?Math.max(p.value===0?1:2,p.value/max*100):1)+'%';col.type='button';col.title=this._date(p.time,range.period)+' · '+this._fmt(p.value,'energy');col.setAttribute('aria-label',col.title);col.onclick=()=>choose(index);col.append(bar);bars.append(col);buttons.push(col);const option=el('option','',col.title);option.value=String(index);selection.append(option);});
  selection.onchange=()=>choose(Number(selection.value));choose(this._points.length-1);
  const axis=el('div','chart-axis');axis.append(el('span','',this._date(this._points[0].time,range.period)),el('span','',this._date(this._points.at(-1).time,range.period)));target.append(bars,axis,selection,detail,el('p','note',this._t('Consumi per intervallo dalle statistiche Recorder (kWh). Sono mostrati solo gli intervalli restituiti; i dati assenti non sono zero. Il periodo corrente può essere parziale.','Interval consumption from Recorder statistics (kWh). Only returned intervals are shown; missing data is not zero. The current interval may be partial.')));
 }
 async _load(force=false){
  const c=this._config,h=this._hass,id=c?.history_entity,e=this._entity(id);if(!h||!c||this.isConnected===false||!sensor(id)||!historyValid(e)||typeof h.callWS!=='function'){if(this._historyKey){this._seq++;this._historyKey='';this._points=[];this._status='idle';}return;}
  const key=id+'|'+this.period,now=Date.now();if(!force&&this._historyKey===key&&(this._status==='loading'||now-this._lastRequest<300000))return;
  const seq=++this._seq;this._historyKey=key;this._lastRequest=now;this._status='loading';this._points=[];this._renderChart();const r=bounds[this.period];
  try{const data=await h.callWS({type:'recorder/statistics_during_period',start_time:new Date(now-r.duration).toISOString(),end_time:new Date(now).toISOString(),statistic_ids:[id],period:r.period,types:['change'],units:{energy:'kWh'}});if(seq!==this._seq)return;this._points=pointsFrom(data,id);this._status='ready';}
  catch{if(seq!==this._seq)return;this._points=[];this._status='error';}
  this._renderChart();
 }
}
if(!customElements.get(TAG))customElements.define(TAG,ARGlassEnergy);
window.customCards=window.customCards||[];if(!window.customCards.some(c=>c.type===TAG))window.customCards.push({type:TAG,get name(){return 'AR Glass Dashboard · '+tr(null,'Centro energia','Energy center');},get description(){return tr(null,'Consumi, costi, potenza e statistiche Recorder.','Energy use, cost, power and Recorder statistics.');},preview:false});
})();
(() => {
const tr=globalThis.ARGlassI18n.t;
  const TAG='ar-glass-universal-floorplan';
  const node=(name,text)=>{const e=document.createElement(name);if(text!==undefined)e.textContent=text;return e;};
  const point=v=>Math.round(Math.max(0,Math.min(100,Number.isFinite(Number(v))?Number(v):50))*10)/10;
  const copy=c=>({...c,markers:Array.isArray(c?.markers)?c.markers.filter(m=>m&&typeof m==='object').map(m=>({...m,x:point(m.x),y:point(m.y)})):[]});
  function imagePath(raw){
    if(typeof raw!=='string')return '';
    const p=raw.trim(),media=/^media-source:\/\/image_upload\/([a-f0-9]{32})$/i.exec(p);
    if(media)return '/api/image/serve/'+media[1]+'/original';
    if(/^\/api\/image\/serve\/[a-f0-9]{32}\/original$/i.test(p))return p;
    if(!/^\/local\/[^?#]+$/.test(p))return '';
    try{const d=decodeURIComponent(p);if(/[\\\u0000-\u001f]/.test(d)||d.split('/').some(v=>v==='..'||v==='.')||!/^\/local\/[^/]/.test(d))return '';return p;}catch{return '';}
  }
  const safeSegment=v=>typeof v==='string'&&/^[a-z0-9][a-z0-9_-]*$/i.test(v);
  const dashboardRoot=pathname=>{const root=String(pathname||'').split('/').filter(Boolean)[0];return safeSegment(root)?root:'';};
  const isTemperature=(id,state)=>typeof id==='string'&&/^sensor\.[a-z0-9_]+$/.test(id)&&!!state&&(state.attributes?.device_class==='temperature'||['°C','°F'].includes(state.attributes?.unit_of_measurement));
  function roomDestination(marker,state,pathname){
    const root=dashboardRoot(pathname);return root&&safeSegment(marker?.room_path)&&isTemperature(marker.entity,state)?'/'+root+'/'+marker.room_path:'';
  }
  function roomOptionsFromConfig(config,root){
    if(!safeSegment(root))return [];
    const views=config?.views||[],home=views.find(v=>v.path==='home')||views[0],paths=new Set(views.map(v=>v.path)),out=new Map();
    for(const c of [...(home?.cards||[]),...(home?.sections||[]).flatMap(s=>s.cards||[])]){
      if(c.type!== 'custom:ar-glass-universal-room')continue;
      const parts=String(c.navigation_path||'').split('/');if(parts.length!==3||parts[0]!==''||parts[1]!==root||!safeSegment(parts[2])||!paths.has(parts[2]))continue;
      out.set(parts[2],{path:parts[2],name:c.name||parts[2],temperature:c.temperature_entity||''});
    }
    return [...out.values()];
  }
  class FloorplanEditor extends HTMLElement {
    constructor(){
      super();this.attachShadow({mode:'open'});this.selected=-1;this.preview='image';this.uploading=false;this._rooms=[];
      this.styleNode=node('style',`
      :host{display:block;min-width:0;color:var(--primary-text-color,#f1f5f9)}*{box-sizing:border-box}[hidden]{display:none!important}
      section{display:grid;gap:10px;margin:12px 0;min-width:0}h3,p{margin:0}p,.muted{font-size:13px;line-height:1.45;color:var(--secondary-text-color,#b4c3d6);overflow-wrap:anywhere}
      button,input,select{font:inherit;color:inherit;min-width:0;max-width:100%}button{border:1px solid var(--divider-color,#ffffff30);border-radius:11px;padding:10px;min-height:44px;background:var(--card-background-color,#ffffff0b);cursor:pointer;overflow-wrap:anywhere}button:disabled{opacity:.5;cursor:default}button.active{border-color:#7dd3fc;color:#7dd3fc}button:focus-visible,input:focus-visible,summary:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}
      .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.row>button{flex:1 1 125px}.images{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:8px}.file{border:1px solid var(--divider-color,#ffffff30);border-radius:12px;padding:10px;display:grid;gap:8px}.file input[type=file]{width:100%;font-size:13px}.path{display:grid;gap:6px;margin-top:8px}.path input,.coords input{border:1px solid var(--divider-color,#ffffff30);border-radius:8px;background:var(--card-background-color,#17283c);padding:10px;width:100%}
      .preview{position:relative;width:100%;border-radius:12px;overflow:hidden;background:#132335;min-width:0}.preview img{display:block;width:100%;height:auto}.layer{position:absolute;inset:0}.layer[aria-disabled=false]{cursor:crosshair}.pin{position:absolute;transform:translate(-50%,-50%);flex:none!important;width:32px;height:32px;min-height:32px;padding:0;border-radius:50%;background:#102137;color:#f1f5f9;border:1px solid #ffffff99;box-shadow:0 2px 6px #0007}.pin.active{color:#102137;background:#7dd3fc;border:2px solid white}.pin:focus-visible{outline-offset:1px}.list{display:flex;gap:6px;flex-wrap:wrap}.list button{font-size:13px;min-height:38px;flex:0 1 auto}.coords{display:grid;grid-template-columns:1fr 1fr;gap:8px}.coords label{display:grid;gap:4px;font-size:12px}.status{color:#fbbf24;overflow-wrap:anywhere}.settings{border:1px solid var(--divider-color,#ffffff30);border-radius:12px;padding:10px;min-width:0}.settings ha-form{display:block;min-width:0}.room-choice{display:grid;gap:6px;min-width:0}.room-choice select{width:100%;padding:10px;border:1px solid var(--divider-color,#ffffff30);border-radius:8px;background:var(--card-background-color,#17283c);color:var(--primary-text-color,#f1f5f9)}summary{cursor:pointer;padding:7px 0}.empty{padding:18px;text-align:center}.hint{padding:8px;border-radius:8px;background:#7dd3fc14}
      `);this.shadowRoot.append(this.styleNode);
      this.body=node('section');this.shadowRoot.append(this.body);
    }
    t(key){return tr(this,key);}
    set roomOptions(items){this._roomsProvided=true;this._rooms=Array.isArray(items)?items.filter(r=>safeSegment(r?.path)):[];if(this.c)this.render();}
    set hass(h){const changed=this._arLocale!==globalThis.ARGlassI18n.language(h);const prevAdmin=this.h?.user?.is_admin;this.h=h;globalThis.ARGlassI18n.sync(this);if(this.c&&(changed||prevAdmin!==h?.user?.is_admin))this.render();else if(this.markerForm)this.markerForm.hass=h;this.discoverRooms();}
    async discoverRooms(){
      if(this._roomsProvided||!this.h?.callWS)return;const root=dashboardRoot(globalThis.location?.pathname);
      if(!root||this._roomRequest===root)return;this._roomRequest=root;
      try{const response=await this.h.callWS({type:'lovelace/config',url_path:root});if(this._roomsProvided||this._roomRequest!==root)return;this._rooms=roomOptionsFromConfig(response?.config||response,root);if(this.c)this.render();}catch{/* old or manually configured dashboard: use the guided editor */}
    }
    setConfig(c){this.c=copy(c||{});if(this.selected>=this.c.markers.length)this.selected=this.c.markers.length-1;this.render();}
    save(c,redraw=true){this.c=copy(c);if(this.selected>=this.c.markers.length)this.selected=this.c.markers.length-1;if(redraw)this.render();this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:copy(this.c)},bubbles:true,composed:true}));}
    button(label,fn,active=false){const b=node('button',this.t(label));b.type='button';b.onclick=fn;if(active)b.className='active';return b;}
    async upload(key,file){
      if(!file||this.uploading||this.h?.user?.is_admin!==true||typeof this.h.fetchWithAuth!=='function')return;
      if(!['image/png','image/jpeg','image/gif'].includes(file.type)||file.size>9*1024*1024){this.message=this.t('Scegli PNG, JPG o GIF fino a 9 MB.');this.render();return;}
      this.uploading=true;this.message=this.t('Caricamento immagine…');const previous=this.c[key];this.render();
      try{
        const data=new FormData();data.append('file',file);
        const response=await this.h.fetchWithAuth('/api/image/upload',{method:'POST',body:data});
        if(!response.ok)throw Error('upload');const result=await response.json();
        if(!/^[a-f0-9]{32}$/i.test(result?.id||''))throw Error('id');
        if(this.isConnected===false||this.c[key]!==previous)return;
        this.preview=key;this.message=this.t('Immagine caricata. Salva la dashboard per utilizzarla.');
        this.save({...this.c,[key]:'/api/image/serve/'+result.id+'/original'},false);
      }catch{this.message=this.t('Caricamento non riuscito. Usa un percorso /local/ già disponibile.');}
      finally{this.uploading=false;if(this.isConnected!==false)this.render();}
    }
    move(x,y){if(this.selected<0||!this.c.markers[this.selected])return;const markers=[...this.c.markers];markers[this.selected]={...markers[this.selected],x:point(x),y:point(y)};this.save({...this.c,markers});}
    render(){
      if(!this.c)return;const c=this.c,root=this.body;this.markerForm=null;root.replaceChildren();
      root.append(node('h3',this.t('Immagini della planimetria')),node('p',this.t('Carica una foto o un disegno direttamente in Home Assistant. La mappa notturna è facoltativa.')));
      const images=node('div');images.className='images';
      for(const [key,label] of [['image','Giorno'],['night_image','Notte (facoltativa)']]){
        const box=node('div');box.className='file';box.append(node('strong',this.t(label)));
        const input=node('input');input.type='file';input.accept='image/png,image/jpeg,image/gif';input.setAttribute('aria-label',this.t('Carica immagine')+' · '+this.t(label));
        input.disabled=this.uploading||this.h?.user?.is_admin!==true||typeof this.h?.fetchWithAuth!=='function';
        input.onchange=()=>{const file=input.files?.[0];if(file)this.upload(key,file);};box.append(input);
        if(c[key]){const status=node('p',imagePath(c[key])?this.t('Immagine selezionata'):this.t('Percorso immagine non valido'));box.append(status,this.button('Rimuovi immagine',()=>{this.message='';this.save({...this.c,[key]:''});}));}
        const advanced=node('details');advanced.append(node('summary',this.t('Usa un percorso esistente')));const field=node('label');field.className='path';field.append(node('span',this.t('Percorso locale immagine')));const path=node('input');path.type='text';path.placeholder='/local/ar-floorplan/giorno.webp';path.value=c[key]||'';path.onchange=()=>{const val=path.value.trim();if(val&&!imagePath(val)){this.message=this.t('Percorso immagine non valido');this.render();return;}this.message='';this.preview=key;this.save({...this.c,[key]:val});};field.append(path);advanced.append(field);box.append(advanced);images.append(box);
      }
      root.append(images,node('p',this.t('Le immagini restano su Home Assistant: non condividere i loro URL. I percorsi immagine possono essere accessibili a chi conosce il link.')));
      if(this.h?.user?.is_admin!==true||typeof this.h?.fetchWithAuth!=='function')root.append(node('p',this.t('Caricamento non disponibile: accedi come amministratore oppure usa un percorso locale.')));
      const status=node('p',this.message||'');status.className='status';status.setAttribute('role','status');root.append(status);
      root.append(node('h3',this.t('Posiziona gli indicatori')));
      const tabs=node('div');tabs.className='row';tabs.append(this.button('Giorno',()=>{this.preview='image';this.render();},this.preview==='image'),this.button('Notte (facoltativa)',()=>{this.preview='night_image';this.render();},this.preview==='night_image'));root.append(tabs);
      root.append(node('p',this.t('Aggiungi un indicatore, scegli l’entità e tocca la mappa nel punto desiderato. Tocca un indicatore per spostarlo.')));
      const stage=node('div');stage.className='preview';const path=imagePath(c[this.preview]||c.image);const img=node('img');img.alt=this.t('Planimetria della casa');const layer=node('div');layer.className='layer';layer.setAttribute('aria-disabled',String(this.selected<0));const empty=node('p',this.t('Carica un’immagine per vedere l’anteprima.'));empty.className='empty';img.hidden=true;layer.hidden=true;empty.hidden=false;
      img.onload=()=>{img.hidden=false;layer.hidden=false;empty.hidden=true;};img.onerror=()=>{img.hidden=true;layer.hidden=true;empty.hidden=false;empty.textContent=this.t('Immagine non caricata. Verifica il percorso.');};
      layer.onclick=event=>{if(this.selected<0||event.target!==layer)return;const rect=layer.getBoundingClientRect();if(rect.width&&rect.height)this.move((event.clientX-rect.left)*100/rect.width,(event.clientY-rect.top)*100/rect.height);};
      c.markers.forEach((m,index)=>{const pin=node('button',String(index+1));pin.type='button';pin.className='pin'+(index===this.selected?' active':'');pin.style.left=m.x+'%';pin.style.top=m.y+'%';pin.setAttribute('aria-label',this.t('Indicatore ')+(index+1));pin.onclick=e=>{e.stopPropagation();this.selected=index;this.render();};layer.append(pin);});
      stage.append(img,layer,empty);if(path)img.src=path;root.append(stage);
      const add=this.button('Aggiungi indicatore',()=>{this.selected=c.markers.length;this.save({...c,markers:[...c.markers,{x:50,y:50}]});});root.append(add);
      const list=node('div');list.className='list';c.markers.forEach((m,index)=>{const name=this.h?.states?.[m.entity]?.attributes?.friendly_name||m.entity||this.t('Indicatore ')+(index+1);const b=this.button(name,()=>{this.selected=index;this.render();},this.selected===index);list.append(b);});root.append(list);
      const m=c.markers[this.selected];if(!m)return;
      const panel=node('section');panel.className='settings';panel.append(node('strong',this.t('Indicatore ')+(this.selected+1)));
      const form=this.markerForm=node('ha-form');form.hass=this.h;form.data={...m};form.schema=[{name:'entity',selector:{entity:{}}},{name:'icon',selector:{icon:{}}},{name:'show_value',selector:{boolean:{}}}];form.computeLabel=f=>({entity:this.t('Entità'),icon:this.t('Icona'),show_value:this.t('Mostra valore del sensore')})[f.name];
      form.addEventListener('value-changed',e=>{const markers=[...this.c.markers],old=markers[this.selected];if(!old)return;const updated={...old,...e.detail.value};
        if(updated.entity!==old.entity){delete updated.room_path;const matches=this._rooms.filter(r=>r.temperature===updated.entity);if(isTemperature(updated.entity,this.h?.states?.[updated.entity])&&matches.length===1){updated.room_path=matches[0].path;updated.show_value=true;}}
        if(updated.room_path&&isTemperature(updated.entity,this.h?.states?.[updated.entity]))updated.show_value=true;
        markers[this.selected]=updated;this.save({...this.c,markers});});panel.append(form);
      if(isTemperature(m.entity,this.h?.states?.[m.entity])||safeSegment(m.room_path)){
        const field=node('label');field.className='room-choice';field.append(node('span',this.t('Apri stanza al tocco')));
        const select=node('select');select.className='room-target';select.setAttribute('aria-label',this.t('Apri stanza al tocco'));const none=node('option',this.t('Pannello entità (predefinito)'));none.value='';select.append(none);
        const rooms=[...this._rooms];if(safeSegment(m.room_path)&&!rooms.some(r=>r.path===m.room_path))rooms.push({path:m.room_path,name:m.room_path+' · '+this.t('Stanza non rilevata')});
        for(const room of rooms){const option=node('option',room.name);option.value=room.path;select.append(option);}select.value=safeSegment(m.room_path)?m.room_path:'';
        select.onchange=()=>{const markers=[...this.c.markers],value=select.value,updated={...markers[this.selected]};if(value&&isTemperature(updated.entity,this.h?.states?.[updated.entity])&&rooms.some(r=>r.path===value)){updated.room_path=value;updated.show_value=true;}else delete updated.room_path;markers[this.selected]=updated;this.save({...this.c,markers});};
        field.append(select);panel.append(field,node('p',this.t('Solo gli indicatori di temperatura possono aprire una stanza.')));
        if(!this._rooms.length)panel.append(node('p',this.t('Nessuna stanza rilevata. Configura le stanze nella procedura guidata.')));
      }
      const advanced=node('details');advanced.append(node('summary',this.t('Posizione precisa (facoltativa)')));const coords=node('div');coords.className='coords';
      for(const [k,label] of [['x','Posizione orizzontale %'],['y','Posizione verticale %']]){const l=node('label');l.append(node('span',this.t(label)));const input=node('input');input.type='number';input.min='0';input.max='100';input.step='0.1';input.value=String(m[k]);input.onchange=()=>{if(input.value!=='')this.move(k==='x'?input.value:m.x,k==='y'?input.value:m.y);};l.append(input);coords.append(l);}advanced.append(coords);panel.append(advanced);
      panel.append(this.button('Rimuovi indicatore',()=>{const index=this.selected;this.selected=Math.min(index,c.markers.length-2);this.save({...c,markers:c.markers.filter((_,n)=>n!==index)});}));root.append(panel);
    }
  }
  class Floorplan extends HTMLElement{
    static getStubConfig(){return {image:'',markers:[]};}
    static getConfigElement(){return node(TAG+'-editor');}
    constructor(){
      super();this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML=`<style>
        :host{display:block}[hidden]{display:none!important}ha-card{background:#172a3d;border:1px solid #dbeafe35;border-radius:21px;overflow:hidden;color:#f1f5f9;position:relative}img{width:100%;display:block}button{position:absolute;transform:translate(-50%,-50%);border-radius:999px;color:#f8fafc;background:#0d192ad9;border:1px solid #ebf5ff70;box-shadow:0 2px 6px #0005;min-width:32px;min-height:28px;padding:4px 8px;font:inherit;cursor:pointer;white-space:nowrap;font-size:12px}button.active{color:#fbbf24}button.temperature{font-weight:650;font-variant-numeric:tabular-nums}ha-icon{--mdc-icon-size:20px}.empty{padding:20px;text-align:center}
      </style><ha-card><img alt="Planimetria della casa" data-ar-alt="Planimetria della casa" hidden><div class="empty" data-ar-text="Configura la tua immagine e gli indicatori.">Configura la tua immagine e gli indicatori.</div><div class="markers"></div></ha-card>`;
    }
    setConfig(c){this.c={...c,markers:Array.isArray(c.markers)?c.markers:[]};this._renderRefs=null;this.render();}
    set hass(h){this.h=h;globalThis.ARGlassI18n.sync(this);if(!this.c)return;const refs=[this._arLocale,h?.states?.['sun.sun']?.state,...this.c.markers.map(m=>h?.states?.[m?.entity])];if(!this._renderRefs||refs.length!==this._renderRefs.length||refs.some((x,n)=>x!==this._renderRefs[n])){this._renderRefs=refs;this.render();}}
    render(){
      if(!this.c)return;const c=this.c,root=this.shadowRoot;
      const image=this.h?.states?.['sun.sun']?.state==='below_horizon'&&c.night_image?c.night_image:c.image;
      const path=imagePath(image)||imagePath(c.image),usable=!!path;
      const img=root.querySelector('img'),empty=root.querySelector('.empty');
      img.onload=()=>{if(this._mapPath!==path)return;this._mapLoaded=true;img.hidden=false;empty.hidden=true;root.querySelector('.markers').hidden=false;};
      img.onerror=()=>{if(this._mapPath!==path)return;this._mapLoaded=false;img.hidden=true;empty.hidden=false;empty.textContent=tr(this,'Immagine non caricata. Verifica il percorso.');root.querySelector('.markers').hidden=true;};
      if(this._mapPath!==path){this._mapPath=path;this._mapLoaded=false;img.hidden=true;empty.hidden=false;empty.textContent=tr(this,usable?'Caricamento immagine…':'Configura la tua immagine e gli indicatori.');if(usable)img.src=path;else img.removeAttribute('src');}
      if(!usable){img.hidden=true;empty.hidden=false;empty.textContent=tr(this,'Configura la tua immagine e gli indicatori.');}
      const markers=root.querySelector('.markers');markers.hidden=!usable||img.hidden;markers.replaceChildren();
      if(!usable)return;
      for(const m of c.markers||[]){
        if(!m||typeof m.entity!=='string')continue;
        const e=this.h?.states?.[m.entity];if(!e)continue;
        const b=node('button');b.style.left=point(m.x)+'%';b.style.top=point(m.y)+'%';
        const destination=roomDestination(m,e,globalThis.location?.pathname),temperature=isTemperature(m.entity,e),unit=e.attributes?.unit_of_measurement||'';
        b.title=e.attributes?.friendly_name||m.entity;if(destination)b.title+=' · '+tr(this,'Apri stanza');b.setAttribute('aria-label',b.title);
        if(temperature&&(m.show_value||destination)){const raw=e.state,n=Number(raw);b.textContent=(raw!==''&&Number.isFinite(n)?n.toLocaleString(this.h?.locale?.language||this.h?.language||'en',{maximumFractionDigits:1}):'—')+(unit?' '+unit:'');b.classList.add('temperature');}
        else if(m.show_value)b.textContent=e.state+(unit?' '+unit:'');
        else {const i=node('ha-icon');i.setAttribute('icon',m.icon||e.attributes?.icon||'mdi:circle');b.append(i);}
        b.classList.toggle('active',e.state==='on');
        b.onclick=()=>this.activateMarker(m);
        markers.append(b);
      }
    }
    activateMarker(m){
      const path=roomDestination(m,this.h?.states?.[m.entity],globalThis.location?.pathname);
      if(path){history.pushState(null,'',path);window.dispatchEvent(new CustomEvent('location-changed',{detail:{replace:false}}));}
      else this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:m.entity},bubbles:true,composed:true}));
    }
    getGridOptions(){return {columns:12,rows:'auto',min_columns:6};}
  }
  globalThis.ARGlassFloorplan={imagePath,point,isTemperature,roomDestination,roomOptionsFromConfig};
  customElements.define(TAG+'-editor',FloorplanEditor);
  customElements.define(TAG,Floorplan);
  (window.customCards ||= []).push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Planimetria");},get description(){return tr(null,"Immagini personali giorno e notte e indicatori posizionabili.");}});
})();

(() => {
const tr=globalThis.ARGlassI18n.t;

const defaults = {name:'', stream:'', ding:'', door:'', duration:120};
class ARGlassIntercom extends HTMLElement {
  static getStubConfig(){return {...defaults};}
  static getConfigElement(){return document.createElement('ar-glass-universal-intercom-editor');}
  constructor(){super();this.attachShadow({mode:'open'});this._hide=()=>{if(document.hidden)this.stop();};}
  setConfig(config){this.stop();this.c={...defaults,...config};this.c.duration=Math.max(15,Math.min(120,Number(this.c.duration)||120));this.render();this.update();}
  set hass(h){const changed=this._arLocale!==globalThis.ARGlassI18n.language(h);this._hass=h;globalThis.ARGlassI18n.sync(this);if(changed&&this.c&&!this.player)this.render();if(this.player)this.player.hass=h;this.update();}
  connectedCallback(){document.addEventListener('visibilitychange',this._hide);clearInterval(this.idleTimer);this.idleTimer=setInterval(()=>this.update(),1000);this.update();}
  disconnectedCallback(){document.removeEventListener('visibilitychange',this._hide);clearInterval(this.idleTimer);this.stop();}
  getCardSize(){return 2;}
  getGridOptions(){return {columns:12,rows:2,min_columns:6,min_rows:2};}
  $(id){return this.shadowRoot.getElementById(id);}
  render(){this.shadowRoot.innerHTML=`<style>
    :host{display:block;min-width:0}*{box-sizing:border-box}ha-card{padding:12px;border:1px solid #ffffff25;border-radius:17px;background:linear-gradient(145deg,#293e55,#17283c);color:#f1f5f9;min-width:0;box-shadow:none}.top{display:flex;align-items:center;gap:10px;margin-bottom:10px}.top ha-icon{color:#7dd3fc;--mdc-icon-size:23px}.txt{min-width:0;flex:1}.name{font-size:14px;font-weight:650;overflow-wrap:anywhere}.status{font-size:12px;color:#b8c9da;overflow-wrap:anywhere}.status.ring{color:#facc75}.status.active{color:#6ee7b7}.actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}button{min-width:0;min-height:42px;padding:5px 3px;border:1px solid #ffffff24;border-radius:10px;background:#ffffff0b;color:inherit;display:flex;justify-content:center;align-items:center;gap:5px;font:inherit;font-size:12px;cursor:pointer}button ha-icon{--mdc-icon-size:18px;flex-shrink:0}button span{overflow-wrap:anywhere}button:disabled{opacity:.38;cursor:default}#answer{color:#6ee7b7}#end{color:#fca5a5}#door{color:#7dd3fc}#player{margin-top:5px}#player:empty{display:none}#sound{min-height:32px;margin-top:5px;width:100%}#sound[hidden]{display:none}.note{font-size:11px;color:#facc75;margin-top:6px;overflow-wrap:anywhere}.note:empty{display:none} @media(max-width:340px){button{flex-direction:column;gap:2px}}
    </style><ha-card><div class="top"><ha-icon icon="mdi:phone-in-talk"></ha-icon><div class="txt"><div class="name" id="name"></div><div class="status" id="status">${tr(this,"In attesa")}</div></div></div><div class="actions"><button id="answer"><ha-icon icon="mdi:phone"></ha-icon><span>${tr(this,"Rispondi")}</span></button><button id="end"><ha-icon icon="mdi:phone-hangup"></ha-icon><span>${tr(this,"Termina")}</span></button><button id="door"><ha-icon icon="mdi:door-open"></ha-icon><span>${tr(this,"Apri")}</span></button></div><div id="player"></div><button id="sound" hidden>${tr(this,"Riattiva audio")}</button><div class="note" id="note" role="status"></div></ha-card>`;
    this.$('name').textContent=this.c.name||tr(this,'Citofono');this.$('answer').onclick=()=>this.start();this.$('end').onclick=()=>this.stop();this.$('door').onclick=()=>this.openDoor();this.$('sound').onclick=async()=>{const v=this.player?.video;if(v){try{v.muted=false;await v.play();this.update();}catch{this.note(tr(this,"Audio bloccato dal browser."));}}};
  }
  note(s){if(this.$('note'))this.$('note').textContent=s;}
  update(){if(!this.$('status')||!this.c)return;const s=this._hass?.states||{};const e=s[this.c.ding];const isMqtt=(this.c.ding||'').startsWith('binary_sensor.');
    const timestamp=Date.parse(
      isMqtt?e?.last_changed:(e?.state||'')
    );const age=Date.now()-timestamp;const ringing=isMqtt
      ? e?.state==='on'
      : Number.isFinite(age)&&age>=0&&age<45000;const p=this.player;const connected=p?.pc?.connectionState==='connected'&&p?.video?.srcObject?.getAudioTracks?.().length>0;const status=this.$('status');status.textContent=p?(connected?tr(this,"Conversazione · "):tr(this,"Connessione · "))+Math.max(0,Math.ceil((this.until-Date.now())/1000))+' s':ringing?tr(this,"Chiamata in arrivo"):e&&e.state!=='unavailable'?tr(this,"In attesa"):tr(this,"Evento non disponibile");status.className='status '+(p?'active':ringing?'ring':'');this.$('answer').disabled=!!p||!this._hass||!this.c.stream;this.$('end').disabled=!p;const d=s[this.c.door];this.$('door').disabled=!!this.busy||!/^button\.[a-z0-9_]+$/.test(this.c.door||'')||!d||d.state==='unavailable';this.$('sound').hidden=!(p?.video?.srcObject&&(p.video.muted||p.video.paused));}
  start(){if(this.player||!this._hass||!this.c.stream)return;if(!/^[a-zA-Z0-9_.-]+$/.test(this.c.stream)){this.note(tr(this,"Inserisci solo il nome dello stream go2rtc."));return;}if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){this.note(tr(this,"Apri Home Assistant in HTTPS per il microfono."));return;}if(!customElements.get('webrtc-camera')){this.note(tr(this,"WebRTC Camera non caricato: controlla la risorsa."));return;}this.note('');const p=document.createElement('webrtc-camera');this.tracks=new Set();const tracks=this.tracks;this.player=p;this.until=Date.now()+this.c.duration*1000;
    try{p.setConfig({url:this.c.stream,mode:'webrtc',media:'audio,microphone',background:false,intersection:0,muted:false,ui:false,digital_ptz:false,style:'ha-card {background:transparent!important;border:0!important;box-shadow:none!important;} .player {height:1px!important;background:transparent!important;overflow:hidden;} video {height:1px!important;opacity:0;} .header {position:static!important;font-size:11px;color:var(--secondary-text-color,#b8c9da);overflow-wrap:anywhere;} .mode {pointer-events:none!important;} .status {overflow-wrap:anywhere;}' });
    // Guard a permission request that resolves after the user ends a call.
    p.createOffer=async pc=>{try{const m=await navigator.mediaDevices.getUserMedia({audio:true});for(const t of m.getTracks()){if(this.player!==p||pc.signalingState==='closed'){t.stop();continue;}tracks.add(t);try{pc.addTransceiver(t,{direction:'sendonly'});}catch{t.stop();}}}catch{if(this.player===p)this.note(tr(this,"Microfono non autorizzato: ascolto soltanto."));}if(this.player!==p||pc.signalingState==='closed')return {sdp:''};pc.addTransceiver('audio',{direction:'recvonly'});try{const offer=await pc.createOffer();if(this.player!==p||pc.signalingState==='closed')return {sdp:''};await pc.setLocalDescription(offer);return offer;}catch{if(this.player===p)this.note(tr(this,"Connessione audio non riuscita."));return {sdp:''};}};
    p.hass=this._hass;this.$('player').appendChild(p);this.update();}catch{this.stop(tr(this,"Impossibile avviare WebRTC."));return;}
    this.stopTimer=setTimeout(()=>this.stop(tr(this,"Tempo massimo raggiunto.")),this.c.duration*1000);this.updateTimer=setInterval(()=>{if(Date.now()>=this.until)this.stop(tr(this,"Tempo massimo raggiunto."));else this.update();},500);}
  stop(message=''){clearTimeout(this.stopTimer);clearInterval(this.updateTimer);const p=this.player;this.player=null;if(p){for(const t of this.tracks||[])t.stop();try{p.remove();clearTimeout(p.disconnectTID);clearTimeout(p.reconnectTID);p.ondisconnect?.();}catch{} }this.tracks=null;this.note(message);this.update();}
  async openDoor(){if(this.busy||!this._hass||!/^button\.[a-z0-9_]+$/.test(this.c.door||'')||!this._hass.states[this.c.door]||this._hass.states[this.c.door].state==='unavailable'||!window.confirm(tr(this,"Vuoi aprire il porta?")))return;const door=this.c.door;this.busy=true;this.update();try{if(this.c.door!==door||!this._hass.states[door]||this._hass.states[door].state==='unavailable')return;await this._hass.callService('button','press',{entity_id:door});this.note(tr(this,"Comando di apertura inviato."));}catch{this.note(tr(this,"Apertura non riuscita."));}finally{this.busy=false;this.update();}}
}
class ARGlassIntercomEditor extends HTMLElement{
  constructor(){super();this.attachShadow({mode:'open'});}
  setConfig(c){this.c={...defaults,...c};this.render();}
  set hass(h){const changed=this._arLocale!==globalThis.ARGlassI18n.language(h);this.h=h;globalThis.ARGlassI18n.sync(this);if(changed&&this.c)this.render();if(this.shadowRoot.querySelector('ha-entity-picker'))this.shadowRoot.querySelectorAll('ha-entity-picker').forEach(e=>e.hass=h);else if(this.c)this.render();}
  render(){if(!this.c)return;this.shadowRoot.innerHTML='<style>:host{display:grid;gap:12px}label{display:grid;gap:5px}input{font:inherit;padding:9px;color:var(--primary-text-color);background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:8px}</style>';
    for(const [key,label,domain] of [['name',tr(this,"Nome")],['stream',tr(this,"Nome stream go2rtc")],['ding',tr(this,"Sensore chiamata"),['event','binary_sensor']],['door',tr(this,"Pulsante apertura"),'button'],['duration',tr(this,"Durata massima (15–120 s)")]]){const l=document.createElement('label');l.textContent=label;let e;if(domain&&customElements.get('ha-entity-picker')){e=document.createElement('ha-entity-picker');e.hass=this.h;e.includeDomains=Array.isArray(domain)?domain:[domain];e.value=this.c[key];e.addEventListener('value-changed',ev=>{if(ev.detail&&'value' in ev.detail)this.change(key,ev.detail.value||'');});}else{e=document.createElement('input');e.value=this.c[key];if(key==='duration'){e.type='number';e.min=15;e.max=120;}e.addEventListener('change',()=>this.change(key,key==='duration'?Number(e.value):e.value));}l.appendChild(e);this.shadowRoot.appendChild(l);}}
  change(k,v){this.c={...this.c,[k]:v};this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:this.c},bubbles:true,composed:true}));}
}
if(!customElements.get('ar-glass-universal-intercom-editor'))customElements.define('ar-glass-universal-intercom-editor',ARGlassIntercomEditor);
if(!customElements.get('ar-glass-universal-intercom')){customElements.define('ar-glass-universal-intercom',ARGlassIntercom);window.customCards=window.customCards||[];window.customCards.push({type:'ar-glass-universal-intercom',get name(){return "AR Glass Dashboard · "+tr(null,"Citofono");},get description(){return tr(null,"Ring Intercom Audio con comandi compatti");},preview:false});}
})();


/* AR_INTERCOM_MQTT */
(() => {
  'use strict';
const tr=globalThis.ARGlassI18n.t;

  const TAG = 'ar-glass-universal-light';
  const valid = id => typeof id === 'string' && /^light\.[a-z0-9_]+$/.test(id);
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const finite = n => n != null && Number.isFinite(Number(n));
  const palette = [['Rosa','#f9a8d4'],['Viola','#a78bfa'],['Blu','#60a5fa'],['Azzurro','#67e8f9'],['Verde','#86efac'],['Ambra','#ffbc64']];
  const toRGB = hex => [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  const toHex = rgb => '#'+rgb.slice(0,3).map(n=>clamp(Math.round(Number(n)||0),0,255).toString(16).padStart(2,'0')).join('');
  function capabilities(a={}) {
    const modes=Array.isArray(a.supported_color_modes)?a.supported_color_modes:[];
    return {brightness:modes.some(m=>['brightness','color_temp','hs','xy','rgb','rgbw','rgbww','white'].includes(m)),
      temperature:modes.includes('color_temp'), color:modes.some(m=>['hs','xy','rgb','rgbw','rgbww'].includes(m))};
  }
  class ARGlassLight extends HTMLElement {
    constructor(){
      super(); this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML=`<style>
      :host{display:block;min-width:0;height:100%;color:#f1f5f9}
      [hidden]{display:none!important}
      ha-card{box-sizing:border-box;width:100%;height:100%;min-height:82px;padding:14px;display:flex;flex-direction:column;justify-content:center;gap:12px;overflow:auto;background:linear-gradient(145deg,#293d51e8,#182638e8);border:1px solid #dbeafe35;border-radius:20px;box-shadow:0 4px 14px #0003,inset 0 1px 0 #ffffff12;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#f1f5f9;--glow:#ffd28b}
      ha-card.on{background:linear-gradient(135deg,color-mix(in srgb,var(--glow) 23%,#293d51),#182638f0);border-color:color-mix(in srgb,var(--glow) 45%,#34465b)}
      .head,.line,.palette{display:flex;align-items:center;gap:10px;min-width:0}
      .symbol{display:grid;place-items:center;flex:0 0 36px;width:36px;height:36px;border-radius:13px;background:#ffffff0d;color:#93b5cf;cursor:pointer;border:0;padding:0}
      .on .symbol{color:var(--glow);background:color-mix(in srgb,var(--glow) 15%,transparent)}
      ha-icon{--mdc-icon-size:24px;width:24px;height:24px}
      .text{flex:1;min-width:0}.name{font-size:14px;font-weight:650;line-height:1.3;overflow-wrap:anywhere}.status{font-size:12px;color:#bacbdb;margin-top:3px;line-height:1.4}.on .status{color:#f7e6cb}
      .toggle{appearance:none;box-sizing:border-box;border:1px solid #ffffff25;background:#53667b;border-radius:999px;width:46px;height:28px;padding:3px;display:flex;align-items:center;justify-content:flex-start;flex:0 0 46px;cursor:pointer}.toggle.on{background:var(--glow);justify-content:flex-end}.knob{width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 2px 6px #0004}
      .control{display:flex;flex-direction:column;gap:5px;min-width:0}.line{justify-content:space-between;font-size:12px;color:#c5d3e2}.value{font-weight:650;color:#f8fafc;white-space:nowrap;font-variant-numeric:tabular-nums}
      input[type=range]{appearance:none;-webkit-appearance:none;box-sizing:border-box;width:100%;height:22px;border-radius:999px;margin:0;background:#ffffff18;cursor:pointer;touch-action:pan-y}
      input[type=range]::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:white;box-shadow:0 1px 4px #0008;border:1px solid #ffffff50}
      input[type=range]::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:white;border:1px solid #ffffff50}
      #temperature{background:linear-gradient(90deg,#ffb46b,#fff2ce,#cfe6ff)}
      .palette{justify-content:space-between;gap:5px;flex-wrap:wrap}.swatch{flex:0 0 30px;width:30px;height:30px;border-radius:50%;background:var(--swatch);border:2px solid #ffffff35;cursor:pointer;padding:0;box-sizing:border-box}.swatch.selected{border-color:white;box-shadow:0 0 0 2px #ffffff55}
      .picker{width:32px;height:30px;flex:0 0 32px;padding:0;border:1px solid #ffffff50;border-radius:50%;background:transparent;overflow:hidden;cursor:pointer}.picker::-webkit-color-swatch-wrapper{padding:0}.picker::-webkit-color-swatch{border:none;border-radius:50%}.picker::-moz-color-swatch{border:0;border-radius:50%}
      button:disabled,input:disabled{opacity:.5;cursor:default}button:focus-visible,input:focus-visible{outline:2px solid #7dd3fc;outline-offset:3px}.hint{font-size:11px;color:#bacbdb;line-height:1.3}
      </style><ha-card><div class="head"><button class="symbol" type="button" title="Dettagli luce" data-ar-title="Dettagli luce" aria-label="Dettagli luce" data-ar-aria-label="Dettagli luce"><ha-icon></ha-icon></button><div class="text"><div class="name"></div><div class="status" aria-live="polite"></div></div><button class="toggle" role="switch" aria-checked="false" type="button"><span class="knob"></span></button></div>
      <div class="control" id="brightnessBlock" hidden><div class="line"><span data-ar-text="Luminosità">Luminosità</span><span class="value" id="brightnessValue"></span></div><input id="brightness" type="range" min="1" max="100" step="1" aria-label="Luminosità percentuale" data-ar-aria-label="Luminosità percentuale"></div>
      <div class="control" id="temperatureBlock" hidden><div class="line"><span data-ar-text="Temperatura colore">Temperatura colore</span><span class="value" id="temperatureValue"></span></div><input id="temperature" type="range" min="2000" max="6500" step="1" aria-label="Temperatura colore in kelvin" data-ar-aria-label="Temperatura colore in kelvin"></div>
      <div class="control" id="colorBlock" hidden><div class="line"><span data-ar-text="Colore luce">Colore luce</span><span class="value">RGB</span></div><div class="palette"></div></div><div class="hint" hidden></div></ha-card>`;
      this.$=s=>this.shadowRoot.querySelector(s);
      this._card=this.$('ha-card');this._drag=new Set();
      for(const [name,hex] of palette){const b=document.createElement('button');b.className='swatch';b.type='button';b.title=name;b.setAttribute('aria-label',name);b.style.setProperty('--swatch',hex);b.dataset.hex=hex;b.dataset.arSwatch=name;b.addEventListener('click',e=>{e.stopPropagation();if(this._caps?.color)this._send('turn_on',{rgb_color:toRGB(hex)});});this.$('.palette').append(b);}
      const picker=document.createElement('input');picker.type='color';picker.className='picker';picker.title=tr(this,"Scegli un colore");picker.setAttribute('aria-label',tr(this,"Scegli un colore"));picker.value='#ffd28b';picker.addEventListener('change',()=>{if(this._caps?.color)this._send('turn_on',{rgb_color:toRGB(picker.value)});});this.$('.palette').append(picker);
      this.$('.toggle').addEventListener('click',e=>{e.stopPropagation();this._send(this._state()?.state==='on'?'turn_off':'turn_on');});
      this.$('.symbol').addEventListener('click',e=>{e.stopPropagation();if(this._preview||!valid(this._config?.entity))return;this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:this._config.entity},bubbles:true,composed:true}));});
      for(const id of ['brightness','temperature']){const el=this.$('#'+id);el.addEventListener('input',()=>{this._drag.add(id);this._sliderText(id);});el.addEventListener('change',()=>{const v=Number(el.value);this._drag.delete(id);if(id==='brightness'&&this._caps?.brightness)this._send('turn_on',{brightness_pct:v});if(id==='temperature'&&this._caps?.temperature)this._send('turn_on',{color_temp_kelvin:v});});for(const evt of ['pointercancel','blur'])el.addEventListener(evt,()=>{if(this._drag.delete(id))this._render();});}
    }
    setConfig(config){if(config.entity&&!valid(config.entity))throw Error(tr(this,"Seleziona una luce."));this._config={...config};this._error='';this._drag.clear();this._render();}
    set hass(hass){this._hass=hass;;globalThis.ARGlassI18n.sync(this);this._render();}
    set preview(value){this._preview=!!value;this._render();}get preview(){return this._preview;}
    getCardSize(){return 4;}
    getGridOptions(){return {columns:12,rows:5,min_columns:6,max_columns:12,min_rows:2,max_rows:8};}
    static getStubConfig(hass,entities,fallback){const id=[...(entities||[]),...(fallback||[])].find(valid);return {entity:id||'',show_brightness:true,show_temperature:true,show_color:true};}
    static getConfigForm(){return {schema:[{name:'entity',required:true,selector:{entity:{domain:'light'}}},{name:'name',selector:{text:{}}},{name:'icon',selector:{icon:{}}},{name:'show_brightness',selector:{boolean:{}}},{name:'show_temperature',selector:{boolean:{}}},{name:'show_color',selector:{boolean:{}}}],computeLabel:f=>({entity:tr(this,"Entità"),name:tr(this,"Nome visualizzato"),icon:tr(this,"Icona"),show_brightness:tr(this,"Mostra luminosità"),show_temperature:tr(this,"Mostra temperatura colore"),show_color:tr(this,"Mostra colori")})[f.name]};}
    _state(){return this._hass?.states?.[this._config?.entity];}
    _sliderText(id){const el=this.$('#'+id),v=Number(el.value);this.$('#'+id+'Value').textContent=id==='brightness'?v+'%':v+' K';if(id==='brightness')el.style.background=`linear-gradient(90deg,var(--glow) ${v}%,#ffffff18 ${v}%)`;}
    _render(){if(!this._config||!this._card)return;const s=this._state(),a=s?.attributes||{},on=s?.state==='on',off=s?.state==='off',available=on||off;const c=capabilities(a);this._caps=c;const blocked=!available||!!this._busy||!!this._preview;const name=this._config.name||a.friendly_name||this._config.entity||tr(this,"Seleziona luce");const rgb=Array.isArray(a.rgb_color)&&a.rgb_color.length>=3?toHex(a.rgb_color):null;this._card.classList.toggle('on',on);this._card.style.setProperty('--glow',rgb||'#ffd28b');this.$('ha-icon').setAttribute('icon',this._config.icon||a.icon||'mdi:lightbulb-outline');this.$('.name').textContent=name;this.$('.status').textContent=this._error||(this._busy?tr(this,"Comando in corso…"):!this._config.entity?tr(this,"Configura la scheda"):on?tr(this,"Accesa")+(finite(a.brightness)?' · '+Math.round(a.brightness/255*100)+'%':''):off?tr(this,"Spenta"):tr(this,"Non disponibile"));const t=this.$('.toggle');t.classList.toggle('on',on);t.disabled=blocked;t.setAttribute('aria-checked',String(on));t.setAttribute('aria-label',(on?tr(this,"Spegni "):tr(this,"Accendi "))+name);
      const showB=c.brightness&&this._config.show_brightness!==false,showT=c.temperature&&this._config.show_temperature!==false,showC=c.color&&this._config.show_color!==false;
      this.$('#brightnessBlock').hidden=!showB;this.$('#temperatureBlock').hidden=!showT;this.$('#colorBlock').hidden=!showC;
      const b=this.$('#brightness');b.disabled=blocked;if(!this._drag.has('brightness')){b.value=finite(a.brightness)?clamp(Math.round(a.brightness/255*100),1,100):100;this._sliderText('brightness');if(!finite(a.brightness))this.$('#brightnessValue').textContent='—';}
      const k=this.$('#temperature');k.disabled=blocked;let lo=finite(a.min_color_temp_kelvin)?Math.round(a.min_color_temp_kelvin):2000,hi=finite(a.max_color_temp_kelvin)?Math.round(a.max_color_temp_kelvin):6500;if(lo<1000||hi>20000||lo>=hi){lo=2000;hi=6500;}if(!this._drag.has('temperature')){k.min=lo;k.max=hi;k.value=finite(a.color_temp_kelvin)?clamp(Math.round(a.color_temp_kelvin),lo,hi):Math.round((lo+hi)/2);this._sliderText('temperature');if(!finite(a.color_temp_kelvin))this.$('#temperatureValue').textContent='—';}
      for(const p of this.shadowRoot.querySelectorAll('.swatch')){p.title=tr(this,p.dataset.arSwatch);p.setAttribute('aria-label',p.title);p.disabled=blocked;p.classList.toggle('selected',on&&p.dataset.hex===rgb);}const picker=this.$('.picker');picker.disabled=blocked;if(rgb&&this.shadowRoot.activeElement!==picker)picker.value=rgb;
      this.$('.hint').hidden=!(off&&(showB||showT||showC));this.$('.hint').textContent=tr(this,"Regolando luminosità o colore, la luce si accende.");
    }
    async _send(service,values={}){const id=this._config?.entity;const s=this._state();if(this._preview||this._busy||!valid(id)||!['on','off'].includes(s?.state))return;this._busy=true;this._error='';this._render();try{await this._hass.callService('light',service,{entity_id:id,...values});}catch(err){this._error=tr(this,"Comando non riuscito");console.warn('[AR Glass Light]',err);}finally{this._busy=false;this._render();}}
  }
  if(!customElements.get(TAG))customElements.define(TAG,ARGlassLight);
  window.customCards=window.customCards||[];
  if(!window.customCards.some(card=>card.type===TAG))window.customCards.push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Illuminazione");},get description(){return tr(null,"Luce Glass con luminosità, colori, temperatura colore ed editor visuale.");},preview:false});
})();
(() => {
'use strict';
const tr=globalThis.ARGlassI18n.t;

const TAG='ar-glass-universal-media';
const F={pause:1,volume:4,mute:8,previous:16,next:32,on:128,off:256,step:1024,source:2048,stop:4096,play:16384};
const validId=id=>typeof id==='string'&&/^media_player\.[a-z0-9_]+$/.test(id);
const numeric=v=>v!==null&&v!==undefined&&v!==''&&Number.isFinite(Number(v));
const clamp=v=>Math.max(0,Math.min(100,v));
class ARGlassMedia extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});this._drag=false;this._pending=null;this._busy=false;this._msg='';this._sourcesKey='';this._serial=0;
 this.shadowRoot.innerHTML=`<style>
 :host{display:block;min-width:0;height:100%;color:#eef4fc;--accent:#c4b5fd}*{box-sizing:border-box}[hidden]{display:none!important}ha-card{min-width:0;width:100%;height:auto;padding:14px;border:1px solid #dbeafe30;border-radius:22px;background:linear-gradient(145deg,#293d51e8,#182638ee);color:#eef4fc;box-shadow:0 6px 18px #0003,inset 0 1px 0 #ffffff12;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}ha-card.active{background:linear-gradient(145deg,#393d5be8,#182638ee)}.head{display:grid;grid-template-columns:40px minmax(0,1fr) 42px;align-items:center;gap:10px}.iconbox{width:40px;height:40px;display:grid;place-items:center;background:#ffffff0c;border-radius:12px;color:var(--accent)}ha-icon{--mdc-icon-size:22px}.name{font-size:15px;line-height:1.3;font-weight:650;overflow-wrap:anywhere}.sub{font-size:12px;line-height:1.4;color:#becdde;overflow-wrap:anywhere}.title{min-width:0;cursor:pointer;text-align:left;background:none;border:0;padding:0;color:inherit}.btn{display:grid;place-items:center;width:42px;height:42px;background:#ffffff0b;border:1px solid #ffffff26;border-radius:13px;color:inherit;cursor:pointer;padding:0}.btn.on{color:#86efac;border-color:#86efac65}.btn:disabled{opacity:.42;cursor:default}.body{border-top:1px solid #ffffff15;margin-top:12px;padding-top:12px;display:grid;gap:12px}.volrow{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:9px}.volrow.no-mute{grid-template-columns:minmax(0,1fr)}.label{display:flex;justify-content:space-between;font-size:12px;color:#c5d3e2;gap:8px}.value{color:#f8fafc;font-weight:600;font-variant-numeric:tabular-nums}input[type=range]{width:100%;min-width:0;margin:0;height:34px;accent-color:#c4b5fd;touch-action:pan-y}select{width:100%;min-width:0;height:42px;background:#223248;color:#eef4fc;border:1px solid #ffffff26;border-radius:11px;padding:0 10px;font:inherit;font-size:14px}.src{display:grid;gap:7px}.transport{display:grid;grid-template-columns:repeat(auto-fit,minmax(42px,1fr));gap:7px}.transport .btn{width:100%}.status{font-size:11px;line-height:1.4;color:#facc75;margin-top:9px;overflow-wrap:anywhere}.controls{display:grid;gap:8px}
 </style><ha-card><div class="head"><div class="iconbox"><ha-icon id="icon" icon="mdi:television"></ha-icon></div><button class="title" id="details" aria-label="Dettagli dispositivo" data-ar-aria-label="Dettagli dispositivo"><div class="name" id="name"></div><div class="sub" id="state"></div></button><button class="btn" id="power" aria-label="Alimentazione" data-ar-aria-label="Alimentazione"><ha-icon icon="mdi:power"></ha-icon></button></div><div class="body" id="body"><div class="controls" id="volume"><div class="label"><span data-ar-text="Volume">Volume</span><span class="value" id="value">—</span></div><div class="volrow" id="volrow"><button class="btn" id="mute" aria-label="Muto" data-ar-aria-label="Muto"><ha-icon id="muteicon" icon="mdi:volume-high"></ha-icon></button><input id="range" type="range" min="0" max="100" step="1" aria-label="Volume" data-ar-aria-label="Volume"></div></div><div class="transport" id="steps"><button class="btn" id="down" aria-label="Abbassa volume" data-ar-aria-label="Abbassa volume"><ha-icon icon="mdi:volume-minus"></ha-icon></button><button class="btn" id="up" aria-label="Alza volume" data-ar-aria-label="Alza volume"><ha-icon icon="mdi:volume-plus"></ha-icon></button></div><div class="src" id="source"><div class="label" data-ar-text="Sorgente">Sorgente</div><select id="select" aria-label="Sorgente" data-ar-aria-label="Sorgente"></select></div><div class="transport" id="transport"><button class="btn" id="previous" aria-label="Precedente" data-ar-aria-label="Precedente"><ha-icon icon="mdi:skip-previous"></ha-icon></button><button class="btn" id="play" aria-label="Riproduci" data-ar-aria-label="Riproduci"><ha-icon icon="mdi:play"></ha-icon></button><button class="btn" id="pause" aria-label="Pausa" data-ar-aria-label="Pausa"><ha-icon icon="mdi:pause"></ha-icon></button><button class="btn" id="next" aria-label="Successivo" data-ar-aria-label="Successivo"><ha-icon icon="mdi:skip-next"></ha-icon></button><button class="btn" id="stop" aria-label="Ferma" data-ar-aria-label="Ferma"><ha-icon icon="mdi:stop"></ha-icon></button></div></div><div id="status" class="status" role="status" hidden></div></ha-card>`;
 this.$=id=>this.shadowRoot.getElementById(id);const r=this.$('range');
 this.$('details').onclick=()=>{if(this._config?.entity)this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:this._config.entity},bubbles:true,composed:true}));};
 this.$('power').onclick=()=>{const s=this._state();if(s.active&&s.has(F.off))this._send('turn_off');else if(s.off&&s.has(F.on))this._send('turn_on');};
 this.$('mute').onclick=()=>{const s=this._state();if(s.active&&s.has(F.mute)&&typeof s.a.is_volume_muted==='boolean')this._send('volume_mute',{is_volume_muted:!s.a.is_volume_muted});};
 r.addEventListener('pointerdown',()=>{this._drag=true;});r.addEventListener('input',()=>{this._drag=true;this.$('value').textContent=r.value+'%';});
 r.addEventListener('change',()=>{const s=this._state(),v=Number(r.value);this._drag=false;if(s.active&&s.has(F.volume)&&numeric(s.a.volume_level)&&Number.isFinite(v)&&v>=0&&v<=100)this._send('volume_set',{volume_level:v/100},v);else this._render();});
 r.addEventListener('pointercancel',()=>{this._drag=false;this._render();});r.addEventListener('blur',()=>{if(this._drag){this._drag=false;this._render();}});
 this.$('select').onchange=()=>{const s=this._state(),v=this.$('select').value;if(s.active&&s.has(F.source)&&s.sources.includes(v))this._send('select_source',{source:v});};
 for(const [id,service,flag] of [['down','volume_down',F.step],['up','volume_up',F.step],['previous','media_previous_track',F.previous],['play','media_play',F.play],['pause','media_pause',F.pause],['next','media_next_track',F.next],['stop','media_stop',F.stop]])this.$(id).onclick=()=>{const s=this._state();if(s.active&&s.has(flag))this._send(service);};
 }
 static getStubConfig(hass){const ids=Object.keys(hass?.states||{}).filter(validId);return {entity:ids[0]||'',show_transport:false};}
 static getConfigForm(){return {schema:[{name:'entity',required:true,selector:{entity:{domain:'media_player'}}},{name:'name',selector:{text:{}}},{name:'icon',selector:{icon:{}}},{name:'show_transport',selector:{boolean:{}}}],computeLabel:s=>({entity:tr(this,"Dispositivo multimediale"),name:tr(this,"Nome visualizzato"),icon:tr(this,"Icona"),show_transport:tr(this,"Mostra comandi riproduzione")})[s.name]||s.name};}
 setConfig(config){if(!validId(config?.entity))throw new Error(tr(this,"Seleziona un dispositivo multimediale"));this._config={...config};this._drag=false;this._pending=null;this._busy=false;this._msg='';this._serial++;clearTimeout(this._timer);this._render();}
 set hass(hass){this._hass=hass;;globalThis.ARGlassI18n.sync(this);this._render();}
 getCardSize(){return this._state().active?3:1;}
 getGridOptions(){return {columns:12,min_columns:6,min_rows:2};}
 _state(){const e=this._hass?.states?.[this._config?.entity],a=e?.attributes||{},available=!!e&&!['unknown','unavailable'].includes(e.state),off=available&&e.state==='off';return {e,a,available,off,active:available&&!off&&e.state!=='standby',has:f=>(Number(a.supported_features||0)&f)!==0,sources:Array.isArray(a.source_list)?a.source_list.filter(v=>typeof v==='string'&&v.length):[]};}
 async _send(service,data={},volume=null){if(this._busy||!this._state().available||!this._hass||!this._config)return;const serial=++this._serial;this._busy=true;this._msg='';if(volume!==null)this._pending=volume;this._render();try{await this._hass.callService('media_player',service,{entity_id:this._config.entity,...data});if(serial!==this._serial)return;if(volume!==null&&this._pending!==null){clearTimeout(this._timer);this._timer=setTimeout(()=>{if(serial!==this._serial||this._pending===null)return;this._pending=null;this._msg=tr(this,"Volume non ancora confermato");this._render();},12000);}}catch(e){if(serial===this._serial){this._pending=null;this._msg=tr(this,"Comando non riuscito");}}finally{if(serial===this._serial){this._busy=false;this._render();}}}
 _render(){if(!this._config||!this.$)return;const s=this._state(),$=this.$,a=s.a;this.shadowRoot.querySelector('ha-card').classList.toggle('active',s.active);$('icon').setAttribute('icon',this._config.icon||a.icon||(a.device_class==='speaker'?'mdi:speaker':'mdi:television'));$('name').textContent=this._config.name||a.friendly_name||this._config.entity;$('state').textContent=!s.available?tr(this,"Non disponibile"):s.off?tr(this,"Spenta"):s.active?({playing:tr(this,"In riproduzione"),paused:tr(this,"In pausa"),idle:tr(this,"Inattiva"),on:tr(this,"Accesa")}[s.e.state]||s.e.state)+(a.source?' · '+a.source:''):'Standby';$('power').classList.toggle('on',s.active);$('power').disabled=this._busy||!(s.active&&s.has(F.off)||s.off&&s.has(F.on));$('power').title=s.off&&!s.has(F.on)?tr(this,"Accensione non supportata"):s.active?tr(this,"Spegni"):tr(this,"Accendi");$('power').setAttribute('aria-label',$('power').title);
 const hasVolume=s.has(F.volume)&&numeric(a.volume_level),hasMute=s.has(F.mute)&&typeof a.is_volume_muted==='boolean';$('volume').hidden=!(hasVolume||hasMute);$('range').hidden=!hasVolume;$('range').disabled=this._busy||!s.active;$('mute').hidden=!hasMute;$('mute').disabled=this._busy||!s.active;$('mute').setAttribute('aria-pressed',String(!!a.is_volume_muted));$('muteicon').setAttribute('icon',a.is_volume_muted?'mdi:volume-off':'mdi:volume-high');$('volrow').classList.toggle('no-mute',!hasMute);
 const actual=hasVolume?Math.round(clamp(Number(a.volume_level)*100)):null;if(this._pending!==null&&actual!==null&&Math.abs(actual-this._pending)<=1){clearTimeout(this._timer);this._pending=null;this._msg='';}const value=this._pending??actual;if(!this._drag){if(value!==null)$('range').value=String(value);$('value').textContent=a.is_volume_muted?tr(this,"Muto"):value===null?'—':value+'%';}
 $('steps').hidden=hasVolume||!s.has(F.step);$('up').disabled=$('down').disabled=this._busy||!s.active;
 const sourceVisible=s.has(F.source)&&s.sources.length>0;$('source').hidden=!sourceVisible;const key=JSON.stringify([s.sources,this._arLocale]);if(key!==this._sourcesKey){this._sourcesKey=key;$('select').replaceChildren();const blank=document.createElement('option');blank.value='';blank.textContent=tr(this,"Seleziona sorgente");blank.disabled=true;$('select').append(blank);for(const v of s.sources){const o=document.createElement('option');o.value=v;o.textContent=v;$('select').append(o);}}$('select').value=s.sources.includes(a.source)?a.source:'';$('select').disabled=this._busy||!s.active;
 let transport=false;for(const id of ['previous','play','pause','next','stop']){const visible=!!this._config.show_transport&&s.has(F[id]);$(id).hidden=!visible;$(id).disabled=this._busy||!s.active;transport||=visible;}$('transport').hidden=!transport;$('body').hidden=!s.active||!(hasVolume||hasMute||s.has(F.step)||sourceVisible||transport);$('status').textContent=this._msg||(this._pending!==null?tr(this,"In attesa di conferma volume"):'');$('status').hidden=!$('status').textContent;
 }
 disconnectedCallback(){clearTimeout(this._timer);this._serial++;this._busy=false;this._pending=null;this._drag=false;}
}
if(!customElements.get(TAG))customElements.define(TAG,ARGlassMedia);
window.customCards=window.customCards||[];if(!window.customCards.some(c=>c.type===TAG))window.customCards.push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Multimedia");},get description(){return tr(null,"TV e dispositivi multimediali, volume e sorgenti.");},preview:false});
})();
(() => {
const tr=globalThis.ARGlassI18n.t;

  const TAG='ar-glass-universal-overview';
  const airLink=(c)=>{
    const parts=/^\/([a-z0-9_-]+)\/([a-z0-9_-]+)$/i.exec(c?.navigation_path||'');
    if(c?.mode!=='metric'||!parts)return null;
    const field=c.linked_field||((parts[2]==='aria'&&c.icon==='mdi:air-filter')?'air_entity':'');
    if(!['air_entity','humidity_entity'].includes(field))return null;
    return {root:parts[1],view:parts[2],field};
  };
  const pageCache=new WeakMap();
  function readDashboard(h,root){
    // Share one read-only request between indicators; never write dashboard config.
    const connection=h.connection||h;
    let cache=pageCache.get(connection);if(!cache){cache=new Map();pageCache.set(connection,cache);}
    const old=cache.get(root);if(old&&Date.now()-old.at<10000)return old.promise;
    const promise=Promise.resolve().then(()=>h.callWS({type:'lovelace/config',url_path:root})).then(x=>x?.config||x);
    cache.set(root,{at:Date.now(),promise});
    promise.catch(()=>{if(cache.get(root)?.promise===promise)cache.delete(root);});
    return promise;
  }
  function findAirCard(view){
    const stack=[...(view?.cards||[]),...(view?.sections||[])];
    while(stack.length){const c=stack.shift();if(!c||typeof c!=='object')continue;
      if(c.type==='custom:ar-glass-universal-sensor'&&(c.profile||'air')==='air')return c;
      if(Array.isArray(c.cards))stack.push(...c.cards);
    }
    return null;
  }
  const alarms={disarmed:['Disattivato','Disarmed'],armed_home:['In casa','Home armed'],armed_away:['Fuori casa','Away armed'],armed_night:['Notte','Night armed'],armed_vacation:['Vacanza','Vacation armed'],armed_custom_bypass:['Personalizzato','Custom armed'],arming:['Attivazione in corso','Arming'],disarming:['Disattivazione in corso','Disarming'],pending:['In attesa','Pending'],triggered:['ALLARME ATTIVO','ALARM TRIGGERED'],unavailable:['Non disponibile','Unavailable'],unknown:['Stato sconosciuto','Unknown']};
  const armModes=[{flag:1,svc:'alarm_arm_home',state:'armed_home',label:['In casa','Home']},{flag:2,svc:'alarm_arm_away',state:'armed_away',label:['Fuori casa','Away']}];
  const alarmReady=e=>!!e&&!['unknown','unavailable','','arming','disarming','pending','triggered'].includes(e.state);
  class Overview extends HTMLElement {
    static getStubConfig(){return {mode:'metric',name:tr(this,"Sensore"),icon:'mdi:chart-line',accent:'#7dd3fc'};}
    static getEditorForm(){return {schema:[
      {name:'mode',selector:{select:{options:[{value:'header',label:tr(this,"Intestazione e meteo")},{value:'room_header',label:tr(this,"Intestazione stanza")},{value:'metric',label:tr(this,"Indicatore")}]}}},
      {name:'name',selector:{text:{}}},{name:'icon',selector:{icon:{}}},{name:'entity',selector:{entity:{}}},{name:'battery',selector:{entity:{filter:[{domain:'sensor'}]}}},
      {name:'accent',selector:{text:{}}},{name:'surface',selector:{text:{}}},{name:'glass',selector:{select:{options:[{value:'soft',label:tr(this,"Leggero")},{value:'classic',label:tr(this,"Classico")},{value:'strong',label:tr(this,"Intenso")}]}}},{name:'subtitle',selector:{text:{}}},{name:'navigation_path',selector:{text:{}}}
    ],computeLabel:f=>tr(this,({mode:'Modalità di visualizzazione',name:'Nome visualizzato',icon:'Icona',entity:'Entità',battery:'Batteria',accent:'Colore icona',surface:'Colore sfondo',glass:'Effetto Glass',subtitle:'Sottotitolo',navigation_path:'Percorso pagina'})[f.name]||f.name)};}
    static getConfigElement(){
      const editor=document.createElement('ar-glass-universal-color-editor');
      editor.setDefinition(this.getEditorForm(),config=>({accent:'#7dd3fc',surface:config.mode==='metric'?'#25384e':'#233b55'}),(schema,config)=>schema.filter(f=>f.name!=='battery'||config.mode==='metric'&&typeof config.entity==='string'&&config.entity.startsWith('vacuum.')).map(f=>f.name==='entity'&&config.mode==='header'?{...f,selector:{entity:{domain:'weather'}}}:f));
      return editor;
    }
    constructor(){
      super();this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML=`<style>
        :host{display:block;min-width:0;container-type:inline-size}[hidden]{display:none!important}ha-card{box-sizing:border-box;color:#f1f5f9;border-radius:21px;border:1px solid rgba(226,232,240,.20);box-shadow:0 6px 20px #0003,inset 0 1px 0 #ffffff1a;backdrop-filter:blur(var(--ar-glass-blur,8px));background:linear-gradient(140deg,var(--ar-glass-surface,rgba(140,179,220,.19)),rgba(18,30,49,.78));padding:13px;min-height:112px;display:flex;gap:10px;align-items:center;cursor:pointer}
        ha-card.header{background:linear-gradient(125deg,var(--ar-glass-surface,rgba(89,148,207,.30)),rgba(15,27,45,.85) 65%,rgba(84,127,164,.20));min-height:84px}
        ha-icon{--mdc-icon-size:34px;color:var(--accent,#7dd3fc);flex-shrink:0}.text{min-width:0;flex:1}.name{font-size:15px;font-weight:650;overflow-wrap:anywhere}.value{font-size:clamp(18px,8cqi,26px);font-weight:700;overflow-wrap:anywhere;min-width:0;max-width:100%;font-variant-numeric:tabular-nums}.header .name{font-size:clamp(17px,3vw,26px)}.header .value{font-size:12px;color:#b4c3d6;font-weight:normal}.clock{font-size:clamp(22px,4vw,36px);font-weight:700;text-align:right}.weather{font-size:12px;text-align:right;color:#fbbf24;display:flex;align-items:center;justify-content:flex-end;gap:5px}.weather ha-icon{--mdc-icon-size:20px;color:#fbbf24}.room-header .clock{background:#0f172a59;border:1px solid #e2e8f924;border-radius:18px;padding:10px 14px;font-size:clamp(20px,4vw,32px)}
        ha-card.alarm{display:grid;grid-template-columns:30px minmax(0,1fr);align-content:center;gap:8px}.alarm>.text .value{font-size:clamp(16px,6cqi,23px)}.alarm-actions{grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,65px),1fr));gap:5px}.alarm-actions button{min-height:44px;background:#ffffff0b;border:1px solid #ffffff24;border-radius:10px;color:#f1f5f9;font:inherit;font-size:12px;padding:5px;cursor:pointer;overflow-wrap:anywhere}.alarm-actions button:disabled{opacity:.5;cursor:default}.alarm-actions button.active{border-color:#6ee7b7;color:#6ee7b7}.alarm-actions button:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}.alarm-note{grid-column:1/-1;font-size:11px;color:#facc75;overflow-wrap:anywhere}.alarm-note:empty{display:none}
        .right{min-width:0;flex:0 1 auto}.weather{flex-wrap:wrap}.weather span{overflow-wrap:anywhere}
        @container(max-width:370px){ha-card.header{display:grid;grid-template-columns:30px minmax(0,1fr);gap:8px}.header>.right{grid-column:2;display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between}.header .clock{font-size:22px;text-align:left}.header .weather{justify-content:flex-start;text-align:left}.header ha-icon{--mdc-icon-size:26px}.room-header .clock{padding:7px 10px}}
        @container(max-width:220px){ha-card:not(.header){display:grid;grid-template-columns:minmax(0,1fr);gap:5px;padding:11px;align-content:center}.name{font-size:13px}.value{font-size:clamp(15px,9cqi,20px)}ha-icon{--mdc-icon-size:25px}.alarm-actions{grid-template-columns:repeat(auto-fit,minmax(min(100%,65px),1fr))}}
        ha-card.robot-summary{display:grid;grid-template-columns:30px minmax(0,1fr);align-content:center;gap:7px;background:linear-gradient(140deg,var(--ar-glass-surface,#20584e88),rgba(18,30,49,.92))}
        .robot-summary>.text{grid-column:1/-1}.robot-summary .value{font-size:12px;font-weight:500;color:#b4c3d6}.robot-summary>.robot-meta{display:flex;justify-content:flex-end;align-items:center;gap:4px;min-width:0;color:var(--accent);font-weight:700;font-variant-numeric:tabular-nums}.robot-meta ha-icon{--mdc-icon-size:16px}.robot-summary>ha-icon{--mdc-icon-size:28px}
      </style><ha-card tabindex="0"><ha-icon></ha-icon><div class="robot-meta" hidden><span class="robot-battery"></span><ha-icon class="robot-link" icon="mdi:arrow-top-right" aria-hidden="true"></ha-icon></div><div class="text"><div class="name"></div><div class="value"></div></div><div class="right" hidden><div class="clock"></div><div class="weather"><ha-icon id="weather-icon"></ha-icon><span id="weather-text"></span></div></div><div class="alarm-actions" hidden></div><div class="alarm-note" role="status" hidden></div></ha-card>`;
      this.$=s=>this.shadowRoot.querySelector(s);
      this.$('ha-card').onclick=()=>this.activate();
      this.$('ha-card').onkeydown=e=>{if(e.target===this.$('ha-card')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();this.activate();}};
    }
    setConfig(c){this.c=c;this.linkedId=undefined;this.linkReadAt=0;this.render();this.refreshLinked();if(this.isConnected)this.scheduleRefresh();}
    set hass(h){this.h=h;globalThis.ARGlassI18n.sync(this);this.render();this.refreshLinked();}
    scheduleRefresh(){if(this.timer)clearInterval(this.timer);this.timer=null;if(this.c?.mode==='header'||airLink(this.c))this.timer=setInterval(()=>{if(this.c?.mode==='header')this.render();this.refreshLinked();},15000);}
    connectedCallback(){this.scheduleRefresh();this.refreshLinked();}
    disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=null;}
    refreshLinked(){const link=airLink(this.c),h=this.h;if(!link||!h?.callWS||this.linkPending||Date.now()-(this.linkReadAt||0)<10000)return;
      this.linkReadAt=Date.now();const config=this.c;this.linkPending=true;
      return readDashboard(h,link.root).then(data=>{if(this.c!==config||this.isConnected===false)return;const card=findAirCard(data?.views?.find(v=>v.path===link.view));this.linkedId=card?(card[link.field]||''):undefined;this.render();}).catch(()=>{}).finally(()=>{this.linkPending=false;});
    }
    effectiveEntity(){const c=this.c,states=this.h?.states||{};if(c.mode==='header'){if(typeof c.entity==='string'&&c.entity.startsWith('weather.'))return c.entity;if(c.weather_auto===false)return '';const ids=Object.keys(states).filter(id=>id.startsWith('weather.'));return ids.length===1?ids[0]:'';}
      if(airLink(c)&&this.linkedId!==undefined)return this.linkedId;return c.entity;
    }
    async commandAlarm(mode){
      const id=this.effectiveEntity(),e=this.h?.states?.[id];if(!id?.startsWith('alarm_control_panel.')||!e||this.alarmBusy)return;
      if(mode==='native'){this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));return;}
      if(!alarmReady(e)||mode.state===e.state||!(Number(e.attributes?.supported_features)&mode.flag)||!armModes.includes(mode))return;
      if(e.attributes?.code_arm_required!==false){return this.commandAlarm('native');}
      if(!window.confirm(tr(this,'Confermi l’attivazione dell’allarme?')))return;
      this.alarmBusy=true;this.alarmNote='';this.render();
      try{await this.h.callService('alarm_control_panel',mode.svc,{entity_id:id});this.alarmNote=tr(this,'Comando inviato; attendere lo stato confermato.');}catch{this.alarmNote=tr(this,'Comando non riuscito.');}finally{this.alarmBusy=false;this.render();}
    }
    renderAlarm(e,it){
      const box=this.$('.alarm-actions'),note=this.$('.alarm-note');const alarm=this.c.mode==='metric'&&typeof this.effectiveEntity()==='string'&&this.effectiveEntity().startsWith('alarm_control_panel.');
      this.$('ha-card').classList.toggle('alarm',alarm);box.hidden=!alarm;note.hidden=!alarm;if(!alarm){this.alarmSignature='';box.replaceChildren();return;}
      const labels=alarms[e?.state];this.$('.value').textContent=labels?labels[it?0:1]:'—';note.textContent=this.alarmNote||'';
      const signature=JSON.stringify([this.effectiveEntity(),e?.state,e?.attributes?.supported_features,!!this.alarmBusy,it]);if(signature===this.alarmSignature)return;this.alarmSignature=signature;box.replaceChildren();
      const add=(label,mode,disabled,active)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=!!disabled;b.classList.toggle('active',!!active);b.setAttribute('aria-pressed',String(!!active));b.onclick=ev=>{ev.stopPropagation();this.commandAlarm(mode);};box.append(b);};
      for(const m of armModes)if(Number(e?.attributes?.supported_features)&m.flag)add(m.label[it?0:1],m,!alarmReady(e)||this.alarmBusy||e?.state===m.state,e?.state===m.state);
      add(it?'Disattiva':'Disarm','native',!e||['unknown','unavailable','disarmed','disarming'].includes(e.state)||this.alarmBusy,e?.state==='disarmed');
      if(!armModes.some(m=>Number(e?.attributes?.supported_features)&m.flag))add(it?'Pannello allarme':'Alarm panel','native',!e||['unknown','unavailable'].includes(e.state),false);
    }
    render(){
      if(!this.c)return;
      const c=this.c,e=this.h?.states?.[this.effectiveEntity()],a=e?.attributes||{},header=c.mode==='header',roomHeader=c.mode==='room_header';
      this.$('ha-card').classList.toggle('header',header||roomHeader);
      this.$('ha-card').classList.toggle('room-header',roomHeader);
      const surface=/^#[a-f0-9]{6}$/i.test(c.surface||'')?c.surface+({soft:'75',classic:'a8',strong:'dc'}[c.glass]||'a8'):'';
      this.$('ha-card').style.setProperty('--ar-glass-surface',surface);
      this.$('ha-card').style.setProperty('--ar-glass-blur',({soft:4,classic:8,strong:16}[c.glass]||8)+'px');
      this.$('ha-card').style.setProperty('--accent',/^#[a-f0-9]{6}$/i.test(c.accent||'')?c.accent:'#7dd3fc');
      this.$('ha-icon').setAttribute('icon',c.icon||(header?'mdi:home-automation':'mdi:chart-line'));
      const locale=this.h?.locale?.language||this.h?.language||globalThis.navigator?.language||'en',it=locale.toLowerCase().startsWith('it');
      const t=(italian,english)=>it?italian:english;
      const Vacuum=customElements.get('ar-glass-universal-vacuum');
      const robot=c.mode==='metric'&&typeof c.entity==='string'&&c.entity.startsWith('vacuum.')&&c.icon==='mdi:robot-vacuum-variant';
      this.$('ha-card').classList.toggle('robot-summary',!!robot);
      this.$('.robot-meta').hidden=!robot;
      this.$('.robot-link').hidden=!c.navigation_path;
      this.$('.robot-battery').textContent=robot?Vacuum?.batteryLabel(this.h,c)||'':'';
      const metricName=c.name||a.friendly_name||t('Indicatore','Metric');
      this.$('.name').textContent=header?(c.name||t('Seleziona il nome','Choose a name')):robot?(a.friendly_name||metricName):metricName;
      this.$('.right').hidden=!(header||roomHeader);
      const known=e&&!['unknown','unavailable',''].includes(e.state);
      const translated=it?{good:'Buona',fair:'Discreta',medium:'Media',moderate:'Moderata',poor:'Scarsa',bad:'Scarsa',unhealthy:'Insalubre',very_poor:'Molto scarsa',very_bad:'Molto scarsa',excellent:'Ottima'}:{good:'Good',fair:'Fair',medium:'Medium',moderate:'Moderate',poor:'Poor',bad:'Poor',unhealthy:'Unhealthy',very_poor:'Very poor',very_bad:'Very poor',excellent:'Excellent'};
      const unit=a.unit_of_measurement||'';let formatted=known?(translated[e.state]||e.state)+(unit?' '+unit:''):'—';
      if(known&&String(e.state).trim()!==''&&Number.isFinite(Number(e.state))){const n=Number(e.state);formatted=['EUR','€'].includes(unit)?n.toLocaleString(locale,{style:'currency',currency:'EUR'}):n.toLocaleString(locale,{maximumFractionDigits:2})+(unit?' '+unit:'');}
      const date=new Date();
      this.$('.value').textContent=roomHeader?(c.subtitle||t('Controlli della stanza','Room controls')):header?date.toLocaleDateString(locale,{weekday:'long',day:'numeric',month:'long'}):robot?[Vacuum?.statusLabel(this,e?.state)||formatted, c.name].filter(Boolean).join(' · '):formatted;
      this.renderAlarm(e,it);
      this.$('.clock').textContent=roomHeader?formatted:date.toLocaleTimeString(locale,{hour:'2-digit',minute:'2-digit'});
      const conditions={
        sunny:['mdi:weather-sunny','Soleggiato'],'clear-night':['mdi:weather-night','Sereno'],
        partlycloudy:['mdi:weather-partly-cloudy','Parzialmente nuvoloso'],cloudy:['mdi:weather-cloudy','Nuvoloso'],
        rainy:['mdi:weather-rainy','Pioggia'],pouring:['mdi:weather-pouring','Pioggia intensa'],
        snowy:['mdi:weather-snowy','Neve'],'snowy-rainy':['mdi:weather-snowy-rainy','Nevischio'],
        fog:['mdi:weather-fog','Nebbia'],hail:['mdi:weather-hail','Grandine'],
        lightning:['mdi:weather-lightning','Temporali'],'lightning-rainy':['mdi:weather-lightning-rainy','Temporali e pioggia'],
        windy:['mdi:weather-windy','Vento'],'windy-variant':['mdi:weather-windy-variant','Ventoso'],
        exceptional:['mdi:alert-circle-outline','Meteo eccezionale']
      };
      this.$('.weather').hidden=!header||(!known&&c.weather_auto===false);
      if(header&&!known&&c.weather_auto!==false){this.$('#weather-icon').setAttribute('icon','mdi:weather-cloudy-alert');this.$('#weather-text').textContent=this.effectiveEntity()?t('Meteo non disponibile','Weather unavailable'):t('Seleziona il meteo','Select weather');}
      if(header&&known){
        const w=conditions[e.state]||['mdi:weather-cloudy-alert','Meteo non disponibile'];
        const english={sunny:'Sunny','clear-night':'Clear night',partlycloudy:'Partly cloudy',cloudy:'Cloudy',rainy:'Rainy',pouring:'Heavy rain',snowy:'Snowy','snowy-rainy':'Sleet',fog:'Fog',hail:'Hail',lightning:'Thunderstorms','lightning-rainy':'Thunderstorms and rain',windy:'Windy','windy-variant':'Windy',exceptional:'Exceptional weather'};
        const label=it?w[1]:(english[e.state]||'Weather unavailable');
        const temp=Number(a.temperature);
        this.$('#weather-icon').setAttribute('icon',w[0]);
        this.$('#weather-text').textContent=label+(a.temperature!=null&&Number.isFinite(temp)?' · '+temp.toLocaleString(locale,{maximumFractionDigits:1})+' '+(a.temperature_unit||'°C'):'');
      }
    }
    activate(){
      if(/^\/(?!\/)[a-z0-9_/-]+$/i.test(this.c.navigation_path||'')){
        history.pushState(null,'',this.c.navigation_path);window.dispatchEvent(new CustomEvent('location-changed',{detail:{replace:false}}));
      }else if(this.h?.states?.[this.effectiveEntity()])this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:this.effectiveEntity()},bubbles:true,composed:true}));
    }
    getGridOptions(){return {columns:['header','room_header'].includes(this.c?.mode)?12:6,rows:'auto',min_columns:4};}
  }
  customElements.define(TAG,Overview);
  (window.customCards ||= []).push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Intestazione e indicatori");}});
})();
(() => {
'use strict';
const tr=globalThis.ARGlassI18n.t;


const TAG = 'ar-glass-universal-robot';

const defaults = {
    entity: '',
    name: 'Robot',
    battery: '',
    area: '',
    duration: '',
    map: ''
};

const labels = {
    docked: 'Alla base',
    cleaning: 'Pulizia in corso',
    returning: 'Ritorno alla base',
    paused: 'In pausa',
    idle: 'In attesa',
    error: 'Errore',
    unavailable: 'Non disponibile',
    unknown: 'Sconosciuto'
};

function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
}

function icon(name) {
    const n = el('ha-icon');
    n.setAttribute('icon', name);
    return n;
}

class ARGlassRobot extends HTMLElement {

    constructor() {
        super();
        this.attachShadow({mode:'open'});
        this._busy = false;
        this._message = '';
    }

    static getStubConfig(hass) {
        const states = hass?.states || {};

        if (states[defaults.entity]) {
            return {...defaults};
        }

        return {
            entity: Object.keys(states)
                .find(id => id.startsWith('vacuum.'))
                || defaults.entity
        };
    }

    static getConfigForm() {
        return {
            schema: [
                {name:'entity',required:true,
                 selector:{entity:{domain:'vacuum'}}},
                {name:'name',selector:{text:{}}},
                {name:'battery',
                 selector:{entity:{domain:'sensor'}}},
                {name:'area',
                 selector:{entity:{domain:'sensor'}}},
                {name:'duration',
                 selector:{entity:{domain:'sensor'}}},
                {name:'map',
                 selector:{entity:{domain:'image'}}}
            ],
            computeLabel: s => ({
                entity:tr(this,"Robot aspirapolvere"),
                name:tr(this,"Nome"),
                battery:tr(this,"Sensore batteria"),
                area:tr(this,"Area pulita"),
                duration:tr(this,"Durata pulizia"),
                map:tr(this,"Mappa")
            })[s.name]
        };
    }

    getCardSize() {
        return 4;
    }

    getGridOptions() {
        return {
            columns:12,
            min_columns:6,
            rows:'auto'
        };
    }

    setConfig(c) {
        if (!c.entity) throw new Error(tr(this,"Seleziona un robot"));
        this._c = c;
        this.render();
    }

    set hass(h) {
        this._h = h;;globalThis.ARGlassI18n.sync(this);
        this.render();
    }

    moreInfo(id) {
        if (!this._h.states[id]) return;

        this.dispatchEvent(new CustomEvent(
            'hass-more-info', {
                detail:{entityId:id},
                bubbles:true,
                composed:true
            }
        ));
    }

    async command(service) {
        if (this._busy) return;

        this._busy = true;
        this._message = '';
        this.render();

        try {
            await this._h.callService(
                'vacuum', service,
                {entity_id:this._c.entity}
            );
            this._message = tr(this,"Comando inviato");
        } catch(e) {
            this._message = tr(this,"Comando non riuscito");
        } finally {
            this._busy = false;
            this.render();
        }
    }

    value(id) {
        const s = this._h.states[id];

        if (!s || ['unknown','unavailable']
            .includes(s.state)) return tr(this,"N/D");

        return s.state + (
            s.attributes.unit_of_measurement
            ? ' ' + s.attributes.unit_of_measurement
            : ''
        );
    }

    render() {
        if (!this._h || !this._c) return;

        const c = this._c;
        const v = this._h.states[c.entity];
        const state = v?.state || 'unavailable';

        const available = ![
            'unknown','unavailable'
        ].includes(state);

        const features =
            Number(v?.attributes.supported_features || 0);

        const rawBattery =
            this._h.states[c.battery]?.state
            ?? v?.attributes.battery_level;

        const battery = (
            rawBattery == null || rawBattery === ''
        ) ? NaN : Number(rawBattery);

        const validBattery =
            Number.isFinite(battery) &&
            battery >= 0 && battery <= 100;

        const batteryColor = battery <= 20
            ? '#ff8585' : battery <= 50
            ? '#ffd080' : '#8ce5b5';

        const css = el('style');

        css.textContent = `
        :host{display:block;color:var(--primary-text-color)}
        ha-card{
          padding:14px;
          border-radius:20px;
          background:linear-gradient(145deg,
            rgba(61,131,176,.38),
            rgba(29,70,102,.72));
          border:1px solid rgba(180,220,255,.28);
          box-sizing:border-box;
          display:grid;
          gap:12px;
        }
        .head{display:flex;align-items:center;gap:12px}
        .robot{
          width:48px;height:48px;
          display:grid;place-items:center;
          background:rgba(255,255,255,.09);
          border-radius:50%;
          color:#9bdcff;
          flex-shrink:0;
        }
        .robot ha-icon{--mdc-icon-size:32px}
        .info{flex:1;min-width:0}
        .title{font-size:18px;font-weight:700}
        .sub{font-size:11px;opacity:.75}
        .status{font-size:13px;font-weight:600;margin-top:4px}
        .battery{text-align:right;font-size:16px;font-weight:700}
        .bar{
          height:5px;border-radius:8px;
          background:rgba(255,255,255,.12);
          overflow:hidden;
        }
        .fill{height:100%;border-radius:8px}
        .actions{
          display:grid;
          grid-template-columns:repeat(3,minmax(0,1fr));
          gap:7px;
        }
        button{
          color:inherit;
          font:inherit;
          cursor:pointer;
          border:1px solid rgba(200,225,255,.2);
          border-radius:12px;
          background:rgba(255,255,255,.06);
        }
        .action{
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
          min-height:58px;
          padding:6px 2px;
          gap:6px;
          font-size:11px;
          min-width:0;
        }
        button ha-icon{color:#9bdcff}
        button:disabled{opacity:.35;cursor:default}
        button:active:not(:disabled){
          background:rgba(130,210,255,.22)
        }
        .stats{
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:8px;
        }
        .metric{
          padding:10px;
          border-radius:12px;
          background:rgba(255,255,255,.05);
          border:1px solid rgba(255,255,255,.1);
        }
        .number{font-size:17px;font-weight:700}
        .map{
          display:flex;align-items:center;
          justify-content:center;gap:8px;
          min-height:42px;font-size:12px;
        }
        .message{font-size:11px;text-align:center}
        `;

        const card = el('ha-card');
        const head = el('div','head');

        const robot = el('div','robot');
        robot.append(icon('mdi:robot-vacuum'));

        const info = el('div','info');

        const status = el(
            'div','status',labels[state] ? tr(this,labels[state]) : state
        );

        status.style.color =
            state === 'error' ? '#ff8585' :
            !available ? '#ffd080' :
            state === 'docked' ? '#8ce5b5' : '#9bdcff';

        info.append(
            el('div','title',c.name ||
                v?.attributes.friendly_name || 'Robot'),
            el('div','sub',tr(this,"Robot aspirapolvere")),
            status
        );

        const batt = el(
            'div','battery',
            validBattery ? battery+'%' : tr(this,"N/D")
        );

        batt.style.color =
            validBattery ? batteryColor : '#ffd080';

        head.append(robot,info,batt);
        card.append(head);

        if (validBattery) {
            const bar = el('div','bar');
            const fill = el('div','fill');

            fill.style.width = battery+'%';
            fill.style.background = batteryColor;

            bar.append(fill);
            card.append(bar);
        }

        const actions = el('div','actions');

        for (const [label,ic,service,flag,blocked] of [
            [tr(this,"Avvia"),'mdi:play','start',8192,
                state==='cleaning'],
            [tr(this,"Pausa"),'mdi:pause','pause',4,
                state!=='cleaning'],
            [tr(this,"Alla base"),'mdi:home-map-marker',
                'return_to_base',16,
                ['docked','returning'].includes(state)]
        ]) {
            const b = el('button','action');
            b.type = 'button';

            b.disabled = !available ||
                this._busy || blocked ||
                !(features & flag);

            b.append(icon(ic),el('span','',label));

            b.onclick = () => this.command(service);
            actions.append(b);
        }

        card.append(actions);

        const stats = el('div','stats');

        for (const [label,id] of [
            [tr(this,"Area pulita"),c.area],
            [tr(this,"Durata pulizia"),c.duration]
        ]) {
            if (!id) continue;

            const m = el('div','metric');
            m.append(
                el('div','sub',label),
                el('div','number',this.value(id))
            );
            stats.append(m);
        }

        if (stats.children.length) card.append(stats);

        if (c.map) {
            const b = el('button','map');
            b.type = 'button';

            b.disabled = !this._h.states[c.map] ||
                ['unknown','unavailable'].includes(
                    this._h.states[c.map]?.state);

            b.append(
                icon('mdi:map-outline'),
                el('span','',tr(this,"Visualizza mappa"))
            );

            b.onclick = () => this.moreInfo(c.map);
            card.append(b);
        }

        if (this._message) {
            card.append(el(
                'div','message',this._message
            ));
        }

        this.shadowRoot.replaceChildren(css,card);
    }
}

if (!customElements.get(TAG)) {
    customElements.define(TAG,ARGlassRobot);
}

window.customCards = window.customCards || [];

if (!window.customCards.some(c => c.type === TAG)) {
    window.customCards.push({
        type:TAG,
        get name(){return "AR Glass Dashboard · "+tr(null,"Robot");},
        get description(){return tr(null,"Robot, batteria, mappa e comandi rapidi");},
        preview:false
    });
}

})();
(() => {
'use strict';
const tr=globalThis.ARGlassI18n.t;

const TAG='ar-glass-universal-room';
const rooms={
 living:['Living Room','mdi:sofa','','','','','#fbbf24','#3c3020','Apri stanza'],
 cucina:['Cucina','mdi:stove','','','','','#fb923c','#392a22','Luce'],
 camera:['Camera da letto','mdi:bed-double','','','','','#c4b5fd','#302743','Apri stanza'],
 cameretta:['Cameretta','mdi:bed-single','','','','','#f9a8d4','#39273a','Luce'],
 studio:['Studio','mdi:desk','','','','','#7dd3fc','#20394a','Luce'],
 corridoio:['Corridoio','mdi:door-open','','','','','#6ee7b7','#203b36','Luce'],
 garage:['Garage','mdi:garage','','','','','#a5b4fc','#263047','Apri stanza'],
 custom:['Stanza','mdi:home-outline','','','','','#7dd3fc','#172a3d','Apri stanza']
};
const known=e=>!!e&&!['unknown','unavailable',''].includes(e.state);
const number=v=>v!==null&&v!==undefined&&String(v).trim()!==''&&Number.isFinite(Number(v));
const lang=h=>String(h?.locale?.language||h?.language||globalThis.navigator?.language||'en').toLowerCase().startsWith('it')?'it':'en';
const fmt=(v,h)=>number(v)?Number(v).toLocaleString(h?.locale?.language||h?.language||lang(h),{maximumFractionDigits:1}):'—';
const enNames={living:'Living room',cucina:'Kitchen',camera:'Bedroom',cameretta:'Kids’ room',studio:'Office',corridoio:'Hallway',garage:'Garage',custom:'Room'};
const pathOK=p=>typeof p==='string'&&/^\/(?!\/)[a-zA-Z0-9_/-]+$/.test(p);
const hex=v=>typeof v==='string'&&/^#[a-fA-F0-9]{6}$/.test(v);
class ARGlassRoom extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<style>
 :host{display:block;min-width:0;container-type:inline-size}#controls{display:grid;gap:8px;margin-top:8px}#controls[hidden]{display:none}ha-card{height:auto!important;min-height:112px}*{box-sizing:border-box}[hidden]{display:none!important}
 ha-card{--accent:#7dd3fc;--surface:#172a3d;position:relative;min-width:0;width:100%;height:100%;min-height:112px;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:3px;padding:12px 13px;border:1px solid rgba(226,232,240,.20);border-radius:21px;background:linear-gradient(140deg,var(--surface) 0%,rgba(16,26,43,.76) 80%),linear-gradient(160deg,rgba(255,255,255,.12),transparent 50%);color:#f1f5f9;box-shadow:0 6px 20px rgba(0,0,0,.20),inset 0 1px 0 rgba(255,255,255,.10);backdrop-filter:blur(var(--ar-glass-blur,8px));-webkit-backdrop-filter:blur(var(--ar-glass-blur,8px))}
 ha-card.lit{border-color:var(--accent)}button{font:inherit;color:inherit;min-width:0;cursor:pointer;background:none;border:0;padding:0;text-align:left}button:disabled{cursor:default}button:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:4px}
 .nav{display:grid;grid-template-rows:1fr auto;gap:5px;width:100%;min-width:0}.top{display:grid;grid-template-columns:35px minmax(0,1fr) 15px;align-items:start;gap:5px;min-width:0}.icon{color:var(--accent);--mdc-icon-size:34px;align-self:start}.temperature{font-size:clamp(15px,7cqi,22px);font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap;justify-self:end;line-height:1.35}.arrow{color:#94a3b8;--mdc-icon-size:15px;align-self:start;margin-top:3px}.name{font-size:clamp(13px,1.5vw,17px);font-weight:650;line-height:1.25;min-width:0;overflow-wrap:anywhere}.detail{font-size:12px;color:#b4c3d6;line-height:1.3;min-height:16px;display:flex;align-items:center;gap:4px;width:100%;overflow-wrap:anywhere}.detail span{min-width:0;overflow-wrap:anywhere}.detail.on{color:var(--accent)}.detail.control{cursor:pointer}.detail.control:hover{text-decoration:underline}.detail ha-icon{--mdc-icon-size:13px;flex-shrink:0}.message{font-size:10px;color:#facc75;overflow-wrap:anywhere}.message:empty{display:none}
 @container(max-width:235px){ha-card{padding:10px}.top{grid-template-columns:29px minmax(0,1fr) 14px;gap:3px}.icon{--mdc-icon-size:28px}.temperature{font-size:15px}.name{font-size:14px}.detail{font-size:11px}}
 @container(max-width:175px){.top{grid-template-columns:28px minmax(0,1fr) 12px}.temperature{font-size:14px;grid-row:2;grid-column:1/-1;justify-self:start;white-space:normal;overflow-wrap:anywhere}.arrow{grid-column:3;grid-row:1}ha-card{padding:8px}.name{font-size:13px}.nav,.detail{min-height:28px}}
 </style><ha-card id="card"><button class="nav" id="nav"><span class="top"><ha-icon class="icon" id="icon"></ha-icon><span class="temperature" id="temperature"></span><ha-icon class="arrow" id="arrow" icon="mdi:arrow-top-right"></ha-icon></span><span class="name" id="name"></span></button><button class="detail" id="detail"><span id="detailText"></span><ha-icon id="controlIcon" icon="mdi:lightbulb-outline" hidden></ha-icon></button><div class="message" id="message" role="status"></div></ha-card><section id="controls" hidden></section>`;
 this.$=id=>this.shadowRoot.getElementById(id);this.$('nav').onclick=()=>this.navigate();this.$('detail').onclick=()=>this.canToggle()?this.toggle():this.navigate();}
 static getStubConfig(){return {profile:'custom'};}
 static getEditorForm(){return {schema:[{name:'profile',selector:{select:{mode:'dropdown',options:Object.entries(rooms).map(([value,r])=>({value,label:tr(this,r[0])}))}}},{name:'name',selector:{text:{}}},{name:'icon',selector:{icon:{}}},{name:'navigation_path',selector:{text:{}}},{name:'temperature_entity',selector:{entity:{domain:'sensor'}}},{name:'climate_entity',selector:{entity:{domain:'climate'}}},{name:'light_entity',selector:{entity:{domain:'light'}}},{name:'humidity_entity',selector:{entity:{filter:{domain:'sensor',device_class:'humidity'}}}},{name:'controls',selector:{entity:{multiple:true}}},{name:'detail',selector:{text:{}}},{name:'accent',selector:{text:{}}},{name:'surface',selector:{text:{}}},{name:'glass',selector:{select:{options:[{value:'soft',label:tr(this,"Leggero")},{value:'classic',label:tr(this,"Classico")},{value:'strong',label:tr(this,"Intenso")}]}}},{name:'light_control',selector:{boolean:{}}},{name:'hide_light',selector:{boolean:{}}}],computeLabel:s=>({profile:tr(this,"Stanza"),name:tr(this,"Nome (opzionale)"),icon:tr(this,"Icona (opzionale)"),navigation_path:tr(this,"Percorso pagina stanza (opzionale)"),humidity_entity:tr(this,"Umidità (facoltativa)"),controls:tr(this,"Dispositivi della stanza"),temperature_entity:tr(this,"Sensore temperatura"),climate_entity:tr(this,"Termostato"),light_entity:tr(this,"Luce principale"),detail:tr(this,"Etichetta inferiore (opzionale)"),accent:tr(this,"Colore icona HEX (opzionale)"),surface:tr(this,"Colore sfondo HEX (opzionale)"),glass:tr(this,"Effetto Glass"),light_control:tr(this,"Controllo luce tramite etichetta inferiore"),hide_light:tr(this,"Nascondi stato luce")})[s.name]||s.name};}
 static getConfigElement(){
  const editor=document.createElement('ar-glass-universal-color-editor');
  editor.setDefinition(this.getEditorForm(),config=>{
   const p=rooms[config.profile]||rooms.custom;
   return {accent:p[6],surface:p[7]};
  });
  return editor;
 }
 setConfig(config){const c={profile:'custom',...config};if(!Object.hasOwn(rooms,c.profile))throw Error(tr(this,"Profilo stanza non valido"));for(const [k,d] of [['temperature_entity','sensor'],['climate_entity','climate'],['light_entity','light']])if(c[k]&&!new RegExp('^'+d+'\\.[a-z0-9_]+$').test(c[k]))throw Error(tr(this,"Entità non valida: ")+k);if(c.navigation_path&&!pathOK(c.navigation_path))throw Error(tr(this,"Inserire un percorso locale, es. /ar-glass-universal/living"));for(const k of ['accent','surface'])if(c[k]&&!hex(c[k]))throw Error(tr(this,"Colore HEX non valido: ")+k);this.c=c;this.update();this.syncControls();}
 set hass(h){this.h=h;;globalThis.ARGlassI18n.sync(this);this.update();this.syncControls();}
 getCardSize(){return 2;}
 getGridOptions(){return {columns:6,rows:'auto',min_columns:3,min_rows:2};}
 syncControls(){
  if(!this.c||!this.h)return;
  const panel=this.$('controls');
  panel.hidden=!this.expanded;
  if(!this.expanded)return;
  const ids=[...new Set([...(this.c.controls||[]),this.c.climate_entity,this.c.light_entity].filter(Boolean))];
  const key=JSON.stringify([ids,this.c.temperature_entity]);
  if(key!==this.controlsKey){
   this.controlsKey=key;panel.replaceChildren();
   this.childrenCards=[];
   const build=async()=>{
    for(const id of ids){
     const domain=id.split('.')[0];
     const suffix={light:'light',switch:'switch',input_boolean:'switch',climate:'thermostat',cover:'cover',media_player:'media',sensor:'sensor',binary_sensor:'sensor'}[domain];
     let card;
     if(suffix){
      card=document.createElement('ar-glass-universal-'+suffix);
      card.setConfig({entity:id,profile:'generic',show_brightness:true,show_color:true,show_temperature:true,room_sensor:this.c.temperature_entity});
     }else{
      const helpers=await window.loadCardHelpers();
      card=helpers.createCardElement({type:'tile',entity:id,tap_action:{action:'more-info'}});
     }
     if(this.controlsKey!==key)return;
     card.hass=this.h;this.childrenCards.push(card);panel.append(card);
    }
    if(!ids.length)panel.textContent=this.t('Seleziona i dispositivi nell’editor della stanza.','Select devices in the room editor.');
   };
   build().catch(()=>{if(this.controlsKey===key){panel.textContent=this.t('Impossibile caricare un controllo.','Unable to load a control.');this.controlsKey=null;}});
  }
  for(const card of this.childrenCards||[])card.hass=this.h;
 }

 ids(){const r=rooms[this.c.profile];return {temp:this.c.temperature_entity||r[2],climate:this.c.climate_entity||r[3],light:this.c.light_entity||r[4],path:this.c.navigation_path||''};}
 t(it,en){return lang(this.h)==='it'?it:en;}
 entity(id){return this.h?.states?.[id];}
 navigate(){const p=this.ids().path;if(!pathOK(p)){this.expanded=!this.expanded;this.update();this.syncControls();return;}history.pushState(null,'',p);window.dispatchEvent(new CustomEvent('location-changed',{detail:{replace:false}}));}
 canToggle(){if(!this.c||!this.c.light_control||this.c.hide_light)return false;const l=this.entity(this.ids().light);return known(l)&&['on','off'].includes(l.state);}
 async toggle(){if(!this.canToggle()||this.busy)return;const id=this.ids().light,e=this.entity(id);this.busy=true;this.$('message').textContent='';this.update();try{await this.h.callService('light',e.state==='on'?'turn_off':'turn_on',{entity_id:id});}catch{this.$('message').textContent=this.t('Comando luce non riuscito.','Light command failed.');}finally{this.busy=false;this.update();}}
 update(){if(!this.c||!this.$)return;const c=this.c,r=rooms[c.profile],ids=this.ids(),t=this.entity(ids.temp),l=this.entity(ids.light),card=this.$('card'),detail=this.$('detail');const accent=c.accent||r[6],surface=c.surface||r[7];card.style.setProperty('--accent',accent);card.style.setProperty('--surface',surface+({soft:'75',classic:'a8',strong:'dc'}[c.glass]||'a8'));card.style.setProperty('--ar-glass-blur',({soft:4,classic:8,strong:16}[c.glass]||8)+'px');const displayName=c.name||this.t(r[0],enNames[c.profile]);const on=known(l)&&l.state==='on';card.classList.toggle('lit',on&&!c.hide_light);this.$('name').textContent=displayName;this.$('icon').setAttribute('icon',c.icon||r[1]);this.$('nav').disabled=false;this.$('nav').setAttribute('aria-label',this.t('Apri ','Open ')+displayName);this.$('arrow').hidden=false;this.$('arrow').setAttribute('icon',pathOK(ids.path)?'mdi:arrow-top-right':this.expanded?'mdi:chevron-up':'mdi:chevron-down');this.$('temperature').hidden=!ids.temp;this.$('temperature').textContent=known(t)&&number(t.state)&&['°C','°F'].includes(t.attributes?.unit_of_measurement)?fmt(t.state,this.h)+' '+t.attributes.unit_of_measurement:'—';const humidity=this.entity(c.humidity_entity);const label=(known(humidity)&&number(humidity.state)?fmt(humidity.state,this.h)+'% · ':'')+(c.detail||(c.profile==='camera'&&ids.light?this.t('Luce','Light'):this.t(r[8],r[8]==='Luce'?'Light':'Open room')));const show=!!ids.light&&!c.hide_light;this.$('detailText').textContent=label+(show?(known(l)&&['on','off'].includes(l.state)?' · '+l.state.toUpperCase():this.t(' · Stato n.d.',' · State unavailable')):'');const control=this.canToggle();detail.disabled=control?!!this.busy:false;detail.classList.toggle('on',show&&on);detail.classList.toggle('control',control);this.$('controlIcon').hidden=!control;this.$('controlIcon').setAttribute('icon',on?'mdi:lightbulb-on':'mdi:lightbulb-outline');detail.setAttribute('aria-label',control?(on?this.t('Spegni ','Turn off '):this.t('Accendi ','Turn on '))+label:this.t('Apri ','Open ')+displayName);}
}
if(!customElements.get(TAG))customElements.define(TAG,ARGlassRoom);
window.customCards=window.customCards||[];if(!window.customCards.some(c=>c.type===TAG))window.customCards.push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Stanze");},get description(){return tr(null,"Classic Glass: stanza con dispositivi selezionabili.");},preview:false});
})();
(() => {
'use strict';
const tr=globalThis.ARGlassI18n.t;

const TAG='ar-glass-universal-security', EDITOR='ar-glass-universal-security-editor';
const doors=[];
const motions=[];
const tampers=[];
const defaults={name:'',ring:'',blink:'',ring_camera:'',blink_camera:'',doors,motions,tampers,show_tamper:true,blink_snapshot:false};
const titles={disarmed:'Disattivato',armed_home:'In casa',armed_away:'Fuori casa',armed_night:'Notte',armed_vacation:'Vacanza',armed_custom_bypass:'Personalizzato',arming:'Attivazione in corso',disarming:'Disattivazione in corso',pending:'In attesa',triggered:'ALLARME ATTIVO',unavailable:'Non disponibile',unknown:'Stato sconosciuto'};
const ok=e=>e&&!['unknown','unavailable',''].includes(e.state);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const icon=(name)=>{const n=el('ha-icon');n.setAttribute('icon',name);return n;};
const btn=(label,ic,fn,disabled=false)=>{const b=el('button','action');b.type='button';b.append(icon(ic),el('span','',label));b.disabled=!!disabled;b.addEventListener('click',fn);return b;};
const more=(host,id)=>host.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));
const safeList=(a,fallback)=>Array.isArray(a)?[...new Set(a.filter(x=>typeof x==='string'&&x.startsWith('binary_sensor.')))]:[...fallback];
const cfg=c=>({...defaults,...c,ring:/^alarm_control_panel\.[a-z0-9_]+$/.test(c.ring||'')?c.ring:'',blink:/^alarm_control_panel\.[a-z0-9_]+$/.test(c.blink||'')?c.blink:'',ring_camera:/^camera\.[a-z0-9_]+$/.test(c.ring_camera||'')?c.ring_camera:'',blink_camera:/^camera\.[a-z0-9_]+$/.test(c.blink_camera||'')?c.blink_camera:'',doors:safeList(c.doors,doors),motions:safeList(c.motions,motions),tampers:safeList(c.tampers,tampers)});
const style=`:host{display:block;min-width:0}ha-card{box-sizing:border-box;width:100%;height:auto;min-width:0;padding:16px;border:1px solid #dbeafe30;border-radius:22px;background:linear-gradient(145deg,#293e55,#17283c 85%);color:#f1f5f9;box-shadow:0 6px 20px #0003;backdrop-filter:blur(8px);overflow:hidden}*{box-sizing:border-box}.head,.line,.status{display:flex;align-items:center;gap:10px;min-width:0}.head{margin-bottom:14px}.head ha-icon{--mdc-icon-size:30px;color:#6ee7b7}.title{font-size:19px;font-weight:650;overflow-wrap:anywhere}.sub{color:#b4c3d6;font-size:12px}.panel{padding:12px;background:#ffffff09;border:1px solid #ffffff20;border-radius:16px;margin-top:10px;min-width:0}.status{justify-content:space-between;flex-wrap:wrap;margin:8px 0 12px}.state{font-size:18px;font-weight:650}.actions{display:grid;grid-template-columns:repeat(var(--cols,3),minmax(0,1fr));gap:7px}.action{font:inherit;font-size:12px;line-height:1.2;color:#f1f5f9;background:#ffffff0b;border:1px solid #ffffff24;border-radius:12px;min-width:0;width:100%;height:68px;padding:5px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px;cursor:pointer;text-align:center;overflow-wrap:anywhere}.action ha-icon{--mdc-icon-size:23px;color:#7dd3fc}.action:disabled{opacity:.42;cursor:default}.action.active{border-color:#6ee7b7;background:#6ee7b71a}.action:focus-visible,.line:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}.section{font-size:14px;font-weight:650;margin-bottom:8px}.line{width:100%;text-align:left;background:none;color:inherit;border:0;border-bottom:1px solid #ffffff12;padding:9px 0;font:inherit;cursor:pointer}.line:last-child{border-bottom:0}.line ha-icon{--mdc-icon-size:20px;flex-shrink:0}.label{flex:1;min-width:0;font-size:13px;overflow-wrap:anywhere}.value{font-size:12px;text-align:right;max-width:45%;overflow-wrap:anywhere}.green{color:#6ee7b7}.amber{color:#facc75}.red{color:#f87171}.muted{color:#a7b6c8}.camera{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:8px}.camera .panel{margin:0}.photo{display:block;width:100%;aspect-ratio:16/9;object-fit:contain;background:#101b2b;border-radius:10px;margin:9px 0}.notice{font-size:12px;color:#facc75;white-space:normal;margin-top:8px;overflow-wrap:anywhere}.camera .action{height:56px;margin-top:8px}.name{font-size:14px;font-weight:600;overflow-wrap:anywhere}@container (max-width:260px){.actions{grid-template-columns:1fr}}`;
class Security extends HTMLElement {
 static getConfigElement(){return document.createElement(EDITOR);}
 static getStubConfig(){return {type:'custom:'+TAG,...defaults};}
 constructor(){super();this.attachShadow({mode:'open'});this._busy=new Set();this._msg='';}
 setConfig(c){this._c=cfg(c||{});this._renderRefs=null;this.render();}
 set hass(h){this._h=h;globalThis.ARGlassI18n.sync(this);if(!this._c)return;const c=this._c,ids=[c.ring,c.blink,c.ring_camera,c.blink_camera,...c.doors,...c.motions,...c.tampers];const refs=[this._arLocale,!!h?.services?.blink?.trigger_camera,...ids.map(id=>h?.states?.[id])];if(!this._renderRefs||refs.some((x,n)=>x!==this._renderRefs[n])||refs.length!==this._renderRefs.length){this._renderRefs=refs;this.render();}}
 getCardSize(){return 15;}
 getGridOptions(){return {columns:12,min_columns:6,rows:'auto',min_rows:3};}
 connectedCallback(){this.render();}
 _entity(id){return this._h?.states?.[id];}
 async service(domain,service,id){if(this._busy.has(id)||!this._h?.callService||!ok(this._entity(id)))return;
 const e=this._entity(id),c=this._c;
 if(domain==='alarm_control_panel'){const mode={alarm_arm_home:[1,'armed_home'],alarm_arm_away:[2,'armed_away']}[service];if(!mode||![c.ring,c.blink].includes(id)||!/^alarm_control_panel\.[a-z0-9_]+$/.test(id)||!(Number(e.attributes?.supported_features)&mode[0])||[mode[1],'arming','disarming','pending','triggered'].includes(e.state))return;if(e.attributes?.code_arm_required!==false){more(this,id);return;}if(!window.confirm(tr(this,'Confermi l’attivazione dell’allarme?')))return;}
 else if(domain!=='blink'||service!=='trigger_camera'||id!==c.blink_camera||!c.blink_snapshot||!this._h.services?.blink?.trigger_camera)return;
 this._busy.add(id);this._msg='';this.render();try{await this._h.callService(domain,service,{entity_id:id});this._msg=domain==='blink'?tr(this,"Richiesta foto inviata; la nuova immagine può richiedere tempo."):tr(this,"Comando inviato; attendere lo stato confermato.");}catch(err){this._msg=tr(this,"Comando non riuscito: ")+(err?.message||'errore');}finally{this._busy.delete(id);this.render();}}
 alarm(id,name,isBlink){const p=el('div','panel');const e=this._entity(id);const h=el('div','head');h.append(icon('mdi:shield-home-outline'),el('div','name',name));p.append(h);const state=el('div','status');state.append(el('span','state '+(!ok(e)?'muted':e.state==='triggered'?'red':e.state==='disarmed'?'green':'amber'),titles[e?.state]?tr(this,titles[e.state]):e?.state||tr(this,"Entità assente")));p.append(state);const a=el('div','actions');const feats=Number(e?.attributes?.supported_features)||0;const modes=[];if(feats&1)modes.push([tr(this,"In casa"),'mdi:home','alarm_arm_home','armed_home']);if(feats&2)modes.push([tr(this,"Fuori casa"),'mdi:shield-lock-outline','alarm_arm_away','armed_away']);a.style.setProperty('--cols',String(modes.length+1));for(const [label,ic,svc,target] of modes){const b=btn(label,ic,()=>{if(!ok(this._entity(id)))return;const x=this._entity(id);if(x.attributes?.code_arm_required!==false){more(this,id);return;}this.service('alarm_control_panel',svc,id);},!ok(e)||this._busy.has(id)||e?.state===target||['arming','disarming','pending','triggered'].includes(e?.state));if(e?.state===target)b.classList.add('active');a.append(b);}const dis=btn(tr(this,"Disattiva"),'mdi:shield-off-outline',()=>more(this,id),!ok(e)||e?.state==='disarmed');if(e?.state==='disarmed')dis.classList.add('active');a.append(dis);p.append(a);const detail=btn(tr(this,"Pannello allarme"),'mdi:shield-key-outline',()=>more(this,id),!e);detail.style.height='43px';detail.style.marginTop='8px';p.append(detail);if(!isBlink)p.append(el('div','sub',tr(this,"Disattivazione tramite pannello nativo: il PIN resta gestito da Home Assistant.")));return p;}
 group(name,ids,kind){const p=el('div','panel');p.append(el('div','section',name));for(const id of ids){const e=this._entity(id);const on=e?.state==='on',off=e?.state==='off';const valid=on||off;const label=e?.attributes?.friendly_name||id;const text=!valid?tr(this,"Non disponibile"):kind==='door'?(on?tr(this,"Aperta"):tr(this,"Chiusa")):kind==='motion'?(on?tr(this,"Movimento"):tr(this,"Nessun movimento")):(on?tr(this,"Manomissione"):tr(this,"Regolare"));const color=!valid?'muted':on?(kind==='motion'?'amber':'red'):'green';const b=el('button','line');b.type='button';const i=icon(kind==='door'?(on?'mdi:door-open':'mdi:door-closed'):kind==='motion'?'mdi:motion-sensor':'mdi:shield-alert-outline');i.classList.add(color);b.append(i,el('span','label',label),el('span','value '+color,text));b.addEventListener('click',()=>more(this,id));p.append(b);}if(!ids.length)p.append(el('div','sub',tr(this,"Nessun sensore selezionato")));return p;}
 camera(id,name,blink){const p=el('div','panel');const e=this._entity(id);p.append(el('div','name',name),el('div','sub',!ok(e)?tr(this,"Non disponibile"):blink?tr(this,"Ultima fotografia"):tr(this,"Diretta tramite pannello nativo")));if(blink&&ok(e)){const path=e.attributes?.entity_picture;if(typeof path==='string'&&path.startsWith('/api/camera_proxy/')){if(!this._photo||this._photoPath!==path){this._photo=el('img','photo');this._photo.alt=tr(this,"Ultima fotografia disponibile");this._photo.src=path;this._photoPath=path;const photo=this._photo;photo.addEventListener('error',()=>{photo.hidden=true;});}p.append(this._photo);}}p.append(btn(blink?tr(this,"Apri fotografia"):tr(this,"Apri telecamera"),blink?'mdi:camera':'mdi:video',()=>more(this,id),!e));if(blink&&this._c.blink_snapshot){p.append(btn(tr(this,"Scatta nuova foto"),'mdi:camera-refresh-outline',()=>{if(ok(this._entity(id)))this.service('blink','trigger_camera',id);},!ok(e)||this._busy.has(id)||!this._h?.services?.blink?.trigger_camera));}return p;}
 render(){if(!this._c||!this._h)return;const s=this.shadowRoot;const css=el('style');css.textContent=style;const card=el('ha-card');card.style.containerType='inline-size';const h=el('div','head');const label=el('div');label.append(el('div','title',this._c.name||tr(this,'Sicurezza casa')),el('div','sub','AR Glass Dashboard · '+tr(this,'Centro sicurezza')));h.append(icon('mdi:shield-home-outline'),label);card.append(h);for(const [id,n,b] of [[this._c.ring,tr(this,"Allarme principale"),false],[this._c.blink,tr(this,"Allarme secondario"),true]])if(id)card.append(this.alarm(id,n,b));card.append(this.group(tr(this,"Porte e finestre"),this._c.doors,'door'),this.group(tr(this,"Movimento"),this._c.motions,'motion'));if(this._c.show_tamper)card.append(this.group(tr(this,"Antimanomissione"),this._c.tampers,'tamper'));const cameras=el('div','camera');if(this._c.ring_camera)cameras.append(this.camera(this._c.ring_camera,tr(this,"Telecamera principale"),false));if(this._c.blink_camera)cameras.append(this.camera(this._c.blink_camera,tr(this,"Telecamera secondaria"),true));if(cameras.children.length){const p=el('div','panel');p.append(el('div','section',tr(this,"Telecamere")),cameras);card.append(p);}if(this._msg){const n=el('div','notice',this._msg);n.setAttribute('role','status');card.append(n);}s.replaceChildren(css,card);}
}
class Editor extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});}
 setConfig(c){this._c=cfg(c||{});this.draw();}
 set hass(h){const changed=this._arLocale!==globalThis.ARGlassI18n.language(h);this._h=h;globalThis.ARGlassI18n.sync(this);if((changed||!this.shadowRoot.children.length)&&this._c)this.draw();}
 change(k,v){this._c={...this._c,[k]:v};this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:this._c},bubbles:true,composed:true}));}
 draw(){if(!this._c||!this._h)return;const s=this.shadowRoot;const css=el('style');css.textContent=':host{display:block}label{display:block;margin:10px 0 4px;font-size:13px;font-weight:600}input[type=text],select{box-sizing:border-box;width:100%;padding:10px;border:1px solid var(--divider-color,#888);border-radius:8px;background:var(--card-background-color,#263748);color:var(--primary-text-color,#fff);font:inherit}details{margin:12px 0;border:1px solid var(--divider-color,#888);padding:10px;border-radius:8px}summary{cursor:pointer;font-weight:600} .check{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:400;overflow-wrap:anywhere}.hint{font-size:12px;color:var(--secondary-text-color,#aaa)}';const form=el('div');const input=el('input');input.type='text';input.value=this._c.name||'';input.addEventListener('change',()=>this.change('name',input.value));form.append(el('label','',tr(this,"Nome")),input);const all=Object.values(this._h.states||{});for(const [key,title,domain] of [['ring',tr(this,"Allarme Ring"),'alarm_control_panel.'],['blink',tr(this,"Allarme Blink"),'alarm_control_panel.'],['ring_camera',tr(this,"Telecamera Ring"),'camera.'],['blink_camera',tr(this,"Telecamera Blink"),'camera.']]){const select=el('select');const empty=el('option','',tr(this,"Nessuno"));empty.value='';select.append(empty);const ids=new Set(all.filter(x=>x.entity_id.startsWith(domain)).map(x=>x.entity_id));if(this._c[key])ids.add(this._c[key]);for(const id of [...ids].sort()){const o=el('option','',this._h.states[id]?.attributes?.friendly_name||id);o.value=id;select.append(o);}select.value=this._c[key]||'';select.addEventListener('change',()=>this.change(key,select.value));form.append(el('label','',title),select);}for(const [key,title] of [['show_tamper',tr(this,"Mostra antimanomissione")],['blink_snapshot',tr(this,"Mostra pulsante acquisizione Blink")]]){const label=el('label','check');const ch=el('input');ch.type='checkbox';ch.checked=!!this._c[key];ch.addEventListener('change',()=>this.change(key,ch.checked));label.append(ch,el('span','',title));form.append(label);}for(const [key,title,classes] of [['doors',tr(this,"Porte e finestre"),['door','window','opening']],['motions',tr(this,"Movimento"),['motion','occupancy']],['tampers',tr(this,"Antimanomissione"),['tamper']]]){const d=el('details');d.append(el('summary','',title+tr(this," · seleziona entità")));const ids=new Set([...this._c[key],...all.filter(x=>x.entity_id.startsWith('binary_sensor.')&&classes.includes(x.attributes?.device_class)).map(x=>x.entity_id)]);for(const id of [...ids].sort()){const label=el('label','check');const ch=el('input');ch.type='checkbox';ch.checked=this._c[key].includes(id);ch.addEventListener('change',()=>{const v=new Set(this._c[key]);ch.checked?v.add(id):v.delete(id);this.change(key,[...v]);});label.append(ch,el('span','',(this._h.states[id]?.attributes?.friendly_name||id)+' · '+id));d.append(label);}form.append(d);}form.append(el('p','hint',tr(this,"Nessun PIN viene salvato. I comandi di disattivazione aprono il pannello nativo.")));s.replaceChildren(css,form);}
}
if(!customElements.get(EDITOR))customElements.define(EDITOR,Editor);if(!customElements.get(TAG))customElements.define(TAG,Security);window.customCards=window.customCards||[];if(!window.customCards.some(x=>x.type===TAG))window.customCards.push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Centro sicurezza");},get description(){return tr(null,"Ring, Blink, sensori e telecamere");},preview:true});
})();


/* AR_SECURITY_110 */
(() => {
'use strict';
const tr=globalThis.ARGlassI18n.t;


const Base = customElements.get('ar-glass-universal-security');

if (!Base) throw new Error('Security base missing');

const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
};

function counts(h, ids) {
    const a = {on:0, off:0, unknown:0, total:0};

    for (const id of new Set(
        Array.isArray(ids) ? ids : []
    )) {
        a.total++;
        const state = h?.states?.[id]?.state;

        if (state === 'on') a.on++;
        else if (state === 'off') a.off++;
        else a.unknown++;
    }
    return a;
}

function status(a, on, off, scope) {
    if (!a.total) return tr(scope,'Non configurati');

    return [
        a.on ? a.on+' '+on : '',
        a.off ? a.off+' '+off : '',
        a.unknown ? a.unknown+tr(scope,' N/D') : ''
    ].filter(Boolean).join(' · ');
}

class Quick extends Base {

    getCardSize() { return 5; }

    group() {
        const n = el('div');
        n.hidden = true;
        return n;
    }

    camera() {
        const n = el('div');
        n.hidden = true;
        return n;
    }

    render() {
        super.render();

        const root = this.shadowRoot;
        if (!root || !this._c || !this._h) return;

        const card = root.querySelector('ha-card');
        if (!card) return;

        const css = el('style');

        css.textContent = `
        .panel{
            padding:10px!important;
            margin-bottom:8px!important;
        }
        .action{
            min-height:38px!important;
            padding:6px!important;
            font-size:11px!important;
            gap:4px!important;
        }
        .action ha-icon{
            --mdc-icon-size:20px;
        }
        .ar-sec-overview{
            margin-top:10px;
            padding:10px;
            border:1px solid rgba(255,255,255,.12);
            border-radius:14px;
        }
        .ar-sec-row{
            display:flex;
            justify-content:space-between;
            align-items:center;
            gap:8px;
            padding:7px 0;
            font-size:12px;
        }
        .ar-sec-value{
            text-align:right;
            font-weight:600;
        }
        .ar-sec-link{
            display:block;
            text-align:center;
            padding:12px;
            margin-top:8px;
            border-radius:12px;
            background:rgba(255,255,255,.05);
            border:1px solid rgba(255,255,255,.12);
            color:var(--primary-text-color);
            text-decoration:none;
            font-size:13px;
            font-weight:600;
        }
        `;

        root.append(css);

        const overview = el('div','ar-sec-overview');

        for (const [name,ids,on,off] of [
            [tr(this,"Porte e finestre"),this._c.doors,
             tr(this,'aperte'),tr(this,'chiuse')],
            [tr(this,"Movimento"),this._c.motions,
             tr(this,'attivi'),tr(this,'inattivi')],
            [tr(this,"Antimanomissione"),this._c.tampers,
             tr(this,'anomalie'),tr(this,'regolari')]
        ]) {
            const a = counts(this._h,ids);

            const row = el('div','ar-sec-row');

            const value = el(
                'span','ar-sec-value',
                status(a,on,off,this)
            );

            value.style.color =
                a.on || a.unknown || !a.total
                ? '#ffd080' : '#8ce5b5';

            row.append(el('span','',name),value);
            overview.append(row);
        }

        const link = el(
            'a','ar-sec-link',
            tr(this,"Apri centro sicurezza →")
        );

        link.href = this._c.navigation_path || '/ar-glass-universal/sicurezza';

        card.append(overview,link);
    }
}

class Wide extends Base {

    render() {
        super.render();

        const root = this.shadowRoot;

        if (!root || !this._c || !this._h) return;

        const panels = Array.from(
            root.querySelectorAll('.panel')
        );

        const parents = new Set(
            panels.map(p => p.parentElement)
            .filter(Boolean)
        );

        for (const parent of parents) {
            const children = [...parent.children];

            parent.style.display = 'grid';
            parent.style.gridTemplateColumns =
                'repeat(auto-fit,minmax(min(100%,max(300px,46%)),1fr))';

            parent.style.gap = '12px';
            parent.style.alignItems = 'start';
            parent.style.minWidth = '0';

            for (const child of children) {
                if (!panels.includes(child)) {
                    child.style.gridColumn = '1 / -1';
                }
            }
        }

        for (const p of panels) {
            p.style.margin = '0';
            p.style.minWidth = '0';
            p.style.boxSizing = 'border-box';

            const heading = p.querySelector('.section');
            const title = heading?.textContent || '';

            if (!title.toLowerCase()
                .includes('antimanomissione')) continue;

            const a = counts(this._h,this._c.tampers);
            const warning = a.on || a.unknown || !a.total;

            const details = el('details');

            details.style.cssText = `
                grid-column:1/-1;
                min-width:0;
                padding:12px;
                border-radius:16px;
                border:1px solid rgba(255,255,255,.12);
            `;

            const label = el(
                'summary','',
                tr(this,"Antimanomissione · ") +
                status(a,tr(this,'anomalie'),tr(this,'regolari'))
            );

            label.style.cssText = `
                cursor:pointer;
                font-size:14px;
                font-weight:700;
                color:${warning?'#ffd080':'#8ce5b5'};
            `;

            details.open =
                Boolean(warning || this._arTamperOpen);

            label.addEventListener('click',() => {
                this._arTamperOpen = !details.open;
            });

            p.parentNode.insertBefore(details,p);
            details.append(label,p);

            p.style.marginTop = '12px';
        }

        for (const img of root.querySelectorAll('img')) {
            img.style.maxWidth = '100%';
        }
    }
}

if (!customElements.get('ar-glass-universal-security-quick'))
    customElements.define('ar-glass-universal-security-quick',Quick);

if (!customElements.get('ar-glass-universal-security-wide'))
    customElements.define('ar-glass-universal-security-wide',Wide);

})();


/* AR_SECURITY_111 */
(() => {
const tr=globalThis.ARGlassI18n.t;

    for (const tag of [
        'ar-glass-universal-security-quick',
        'ar-glass-universal-security-wide'
    ]) {
        const Card = customElements.get(tag);
        if (!Card) continue;

        const original = Card.prototype.render;

        Card.prototype.render = function() {
            original.call(this);

            if (!this.shadowRoot) return;

            for (const b of this.shadowRoot
                .querySelectorAll('button')) {

                if (b.textContent.trim() !==
                    'Pannello allarme') continue;

                const rules = {
                    'display': 'flex',
                    'flex-direction': 'row',
                    'align-items': 'center',
                    'justify-content': 'center',
                    'gap': '10px',
                    'min-height': '44px',
                    'height': 'auto',
                    'padding': '10px 14px',
                    'box-sizing': 'border-box',
                    'line-height': '1.4'
                };

                for (const [k,v] of
                    Object.entries(rules)) {
                    b.style.setProperty(k,v,'important');
                }

                const icon = b.querySelector('ha-icon');
                if (icon) {
                    icon.style.flexShrink = '0';
                }
            }
        };
    }
})();

(() => {
'use strict';
const tr=globalThis.ARGlassI18n.t;

const TAG='ar-glass-universal-sensor';
const definitions=[
 ['air_entity','Qualità dell’aria','mdi:air-filter',''],
 ['humidity_entity','Umidità','mdi:water-percent',''],
 ['pm_entity','PM2.5','mdi:blur',''],
 ['tvoc_entity','TVOC','mdi:molecule','']
];
const fieldKeys={air_entity:'air',humidity_entity:'humidity',pm_entity:'pm',tvoc_entity:'tvoc'};
const valid=e=>typeof e==='string'&&/^(sensor|binary_sensor)\.[a-z0-9_]+$/.test(e);
const numeric=v=>v!==null&&v!==undefined&&String(v).trim()!==''&&Number.isFinite(Number(v));
const known=e=>e&&e.state!==''&&!['unknown','unavailable'].includes(e.state);
const words={good:'Buona',medium:'Media',moderate:'Moderata',fair:'Discreta',poor:'Scarsa',bad:'Scarsa',unhealthy:'Insalubre',very_poor:'Molto scarsa',very_bad:'Molto scarsa',excellent:'Ottima',low:'Basso',high:'Alto',normal:'Normale',on:'Attivo',off:'Disattivo'};
const tone={good:'#6ee7b7',excellent:'#6ee7b7',low:'#6ee7b7',normal:'#6ee7b7',medium:'#facc75',moderate:'#facc75',high:'#fca5a5',poor:'#f87171',bad:'#f87171',unhealthy:'#f87171',very_poor:'#f87171'};
const text=(e,scope)=>!known(e)?'—':numeric(e.state)?Number(e.state).toLocaleString(globalThis.ARGlassI18n.locale(scope),{maximumFractionDigits:2}):words[e.state.toLowerCase()]?tr(scope,words[e.state.toLowerCase()]):e.state;
const unit=e=>known(e)?(e.attributes?.unit_of_measurement||''):'';
const color=e=>known(e)?tone[e.state.toLowerCase()]||'#7dd3fc':'#94a3b8';
class ARGlassSensor extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<style>
 :host{display:block;min-width:0;color:#eef4fc}*{box-sizing:border-box}[hidden]{display:none!important}ha-card{width:100%;height:auto;min-width:0;padding:14px;border:1px solid #dbeafe30;border-radius:22px;background:linear-gradient(145deg,#293d51e8,#182638ee);color:#eef4fc;box-shadow:0 6px 18px #0003,inset 0 1px 0 #ffffff12;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);container-type:inline-size}.head{display:grid;grid-template-columns:42px minmax(0,1fr);align-items:center;gap:10px;margin-bottom:12px}.iconbox{width:42px;height:42px;display:grid;place-items:center;background:#ffffff0d;border-radius:12px;color:#7dd3fc}ha-icon{--mdc-icon-size:24px}.name{font-size:15px;font-weight:650;line-height:1.35;overflow-wrap:anywhere}.sub,.label{font-size:12px;color:#c5d3e2;line-height:1.4;overflow-wrap:anywhere}.stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.panel{display:grid;gap:6px;min-width:0;width:100%;text-align:left;background:#ffffff08;border:1px solid #ffffff15;border-radius:15px;padding:12px;color:inherit;font:inherit;cursor:pointer}.panel:disabled{cursor:default}.panel-label{display:flex;align-items:center;gap:7px;min-width:0}.panel-label ha-icon{--mdc-icon-size:17px;flex-shrink:0}.value{font-size:clamp(19px,5cqi,28px);line-height:1.25;font-weight:650;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}.unit{font-size:12px;color:#c5d3e2;overflow-wrap:anywhere}.hint{font-size:11px;color:#c5d3e2;line-height:1.4;margin-top:8px;overflow-wrap:anywhere}.generic{padding:14px}.generic .value{font-size:clamp(24px,8cqi,38px)}@container(max-width:250px){.stats{grid-template-columns:1fr}.panel{padding:10px}}
 </style><ha-card><div class="head"><div class="iconbox"><ha-icon id="icon"></ha-icon></div><div><div id="name" class="name"></div><div id="sub" class="sub"></div></div></div><div class="stats" id="air">${definitions.map(([key,label,icon])=>`<button class="panel" id="${key}" type="button"><span class="panel-label"><ha-icon icon="${icon}"></ha-icon><span class="label">${label}</span></span><span id="${key}_value" class="value">—</span><span id="${key}_unit" class="unit" hidden></span></button>`).join('')}</div><button id="generic" class="panel generic" type="button" hidden><span id="generic_label" class="label" data-ar-text="Valore attuale">Valore attuale</span><span id="generic_value" class="value">—</span><span id="generic_unit" class="unit" hidden></span></button><div id="hint" class="hint" hidden></div></ha-card>`;
 this.$=id=>this.shadowRoot.getElementById(id);
 for(const [key,,,id] of definitions)this.$(key).onclick=()=>this._more(this._config?.[key]||id);
 this.$('generic').onclick=()=>this._more(this._config?.entity);
 }
 static getStubConfig(){return {profile:'air'};}
 static getConfigElement(){return document.createElement('ar-glass-air-sensor-editor');}
 static getConfigForm(){return {schema:[{name:'profile',selector:{select:{mode:'dropdown',options:[{value:'air',label:tr(this,"Qualità dell’aria")},{value:'generic',label:tr(this,"Sensore singolo")}]}}},{name:'name',selector:{text:{}}},{name:'icon',selector:{icon:{}}},{name:'entity',selector:{entity:{domain:['sensor','binary_sensor']}}},...definitions.map(([name])=>({name,selector:{entity:{domain:'sensor'}}}))],computeLabel:s=>({profile:tr(this,"Tipo di scheda"),name:tr(this,"Nome visualizzato (opzionale)"),icon:tr(this,"Icona (opzionale)"),entity:tr(this,"Entità (solo sensore singolo)"),air_entity:tr(this,"Qualità dell’aria (sostituzione opzionale)"),humidity_entity:tr(this,"Umidità (sostituzione opzionale)"),pm_entity:tr(this,"PM2.5 (sostituzione opzionale)"),tvoc_entity:tr(this,"TVOC (sostituzione opzionale)")})[s.name]||s.name};}
 setConfig(config){if(!config)throw new Error(tr(this,"Configurazione mancante"));const c={profile:'air',...config};if(!['air','generic'].includes(c.profile))throw new Error(tr(this,"Profilo non valido"));for(const id of [c.entity,...definitions.map(([k])=>c[k])])if(id&&!valid(id))throw new Error(tr(this,"Entità sensore non valida"));this._config=c;this._render();}
 set hass(hass){this._hass=hass;;globalThis.ARGlassI18n.sync(this);this._render();}
 getCardSize(){return this._config?.profile==='generic'?2:4;}
 getGridOptions(){return {columns:12,min_columns:6,min_rows:2};}
 _entity(id){return this._hass?.states?.[id];}
 _more(id){if(this._entity(id))this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));}
 _value(key,e,c){this.$(key+'_value').textContent=text(e,this);this.$(key+'_value').style.color=c;this.$(key+'_unit').textContent=unit(e);this.$(key+'_unit').hidden=!unit(e);this.$(key).disabled=!e;}
 _render(){const c=this._config;if(!c||!this.$)return;const air=c.profile==='air',e=this._entity(c.entity);this.$('air').hidden=!air;this.$('generic').hidden=air;this.$('name').textContent=c.name||(air?tr(this,"Qualità dell’aria"):e?.attributes?.friendly_name||tr(this,"Sensore"));this.$('sub').textContent=air?tr(this,"Monitoraggio ambientale"):tr(this,"Misurazione in tempo reale");this.$('icon').setAttribute('icon',c.icon||(air?'mdi:air-filter':e?.attributes?.icon||'mdi:gauge'));let missing=[];
 if(air){for(const [key,label,,id] of definitions){const s=this._entity(c[key]||id);const tint=key==='humidity_entity'?'#7dd3fc':key==='pm_entity'?'#a5b4fc':color(s);this._value(key,s,known(s)?tint:'#94a3b8');this.$(key).querySelector('ha-icon').style.color=known(s)?tint:'#94a3b8';this.$(key).querySelector('.label').textContent=tr(this,label);if(!known(s))missing.push(tr(this,label));} }else{this._value('generic',e,color(e));if(!known(e))missing.push(c.entity?tr(this,"Sensore"):tr(this,"Seleziona un’entità nell’editor"));}
 this.$('hint').textContent=missing.length?(air?tr(this,"Dati non disponibili: "):'')+missing.join(' · '):'';this.$('hint').hidden=!missing.length;
 }
}

// A compact editor uses only compatible air sensors. Existing explicit selections
// remain available even if integrations expose incomplete metadata.
class AirSensorEditor extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML='<style>:host{display:block;width:100%;min-width:0}ha-form{display:block;min-width:0;width:100%}</style><ha-form></ha-form>';
 this.form=this.shadowRoot.querySelector('ha-form');
 this.form.addEventListener('value-changed',ev=>{
   ev.stopPropagation();if(!this.config)return;
   const next={...this.config,...ev.detail.value};
   for(const f of this.schema||[])if(!Object.hasOwn(ev.detail.value||{},f.name))delete next[f.name];
   this.setConfig(next);this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:next},bubbles:true,composed:true}));
 });
 }
 setConfig(c){this.config={profile:'air',...c};this.update();}
 set hass(h){this.h=h;this.form.hass=h;globalThis.ARGlassI18n.sync(this);this.update();}
 update(){
   if(!this.config||!this.h)return;
   const def=ARGlassSensor.getConfigForm();
   const states=this.h.states||{},air=this.config.profile!=='generic';
   const schema=def.schema.filter(f=>air?f.name!=='entity':!(f.name in fieldKeys)).map(f=>{
     if(!(f.name in fieldKeys))return f;
     const ids=globalThis.ARGlassAir.candidates(states,fieldKeys[f.name]);
     const selected=this.config[f.name];if(selected&&!ids.includes(selected))ids.unshift(selected);
     return {...f,selector:{select:{mode:'dropdown',options:[{value:'',label:tr(this,'Nessuno')},...ids.map(id=>({value:id,label:(states[id]?.attributes?.friendly_name||id)+' · '+id}))]}}};
   });
   const signature=JSON.stringify(schema);if(signature!==this.signature){this.signature=signature;this.schema=schema;this.form.schema=schema;this.form.computeLabel=def.computeLabel;}
   const data=Object.fromEntries(schema.filter(f=>this.config[f.name]!==undefined).map(f=>[f.name,this.config[f.name]]));
   const ds=JSON.stringify(data);if(ds!==this.dataSignature){this.dataSignature=ds;this.form.data=data;}
 }
}
if(!customElements.get('ar-glass-air-sensor-editor'))customElements.define('ar-glass-air-sensor-editor',AirSensorEditor);

if(!customElements.get(TAG))customElements.define(TAG,ARGlassSensor);
window.customCards=window.customCards||[];if(!window.customCards.some(c=>c.type===TAG))window.customCards.push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Sensori e qualità dell’aria");},get description(){return tr(null,"Qualità dell’aria, umidità, PM2.5, TVOC o sensore singolo.");},preview:false});
})();
(() => {
  'use strict';
const tr=globalThis.ARGlassI18n.t;

  const translations={
  "Entità del robot":"Robot entities",
  "Mostra entità di altri dispositivi":"Show entities from other devices",
  "Collega le entità che la tua integrazione espone per il robot.":"Link the entities your integration exposes for the robot.",
  "Nessuna entità associata alle stanze. Torna a Stanze per aggiungere i dispositivi.":"No entities are assigned to rooms. Go back to Rooms to add devices.",
  "Sostituisci la scheda di configurazione su questa dashboard":"Replace the setup card on this dashboard",
  "Alcuni registri non sono disponibili. Puoi comunque cercare le entità visibili a Home Assistant.":"Some registries are unavailable. You can still search the entities visible to Home Assistant.",
  "Mostra tutte le entità visibili":"Show all visible entities",
  "Sostituire la scheda di configurazione nella dashboard /{path}?":"Replace the setup card in the /{path} dashboard?",
  "Diagnostica dashboard":"Dashboard diagnostics",
  "Verifica dashboard salvata":"Check saved dashboard",
  "Analisi in corso…":"Checking…",
  "Controllo in sola lettura della configurazione salvata e delle entità visibili. Non invia comandi.":"Read-only check of saved configuration and visible entities. No commands are sent.",
  "Verifica non riuscita. Riprova.":"Check failed. Try again.",
  "Pagine":"Views",
  "Card AR":"AR cards",
  "Entità associate":"Linked entities",
  "Entità disponibili":"Available entities",
  "Entità assente dagli stati":"Entity absent from states",
  "Stato sconosciuto":"Unknown state",
  "Card AR non registrata":"AR card not registered",
  "Collegamento interno non valido":"Invalid internal link",
  "Configurazione da completare":"Configuration to review",
  "Nessun problema rilevato nei controlli eseguiti.":"No issues found in the checks performed.",
  "Copia riepilogo anonimo":"Copy anonymous summary",
  "Riepilogo copiato.":"Summary copied.",
  "Il riepilogo contiene solo conteggi, senza nomi, ID o indirizzi.":"Summary contains counts only, without names, IDs or URLs.",
  "Sensore chiamata non configurato":"Doorbell event not configured",
  "Apertura portone non configurata":"Door release not configured",
  "Immagine planimetria non configurata":"Floor plan image not configured",
  "Robot non configurato":"Robot not configured",
  "Nessun sensore energia configurato":"No energy sensor configured",
  "Nessun sensore aria configurato":"No air sensor configured",
  "Esito riferito alla dashboard salvata, non alle modifiche in bozza.":"Results refer to the saved dashboard, not draft changes.",
  "Sposta in {room}":"Move to {room}",
  "Rimuovi dalla stanza":"Remove from room",
  "Aggiungi":"Add",
  "Sincronizzazione dispositivi":"Device synchronization",
  "Ricerca in corso…":"Scanning…",
  "Cerca nuovi dispositivi":"Find new devices",
  "Nessuna modifica automatica: scegli le entità da aggiungere, poi salva nel riepilogo.":"No automatic changes: choose entities to add, then save in the review step.",
  "Registri non disponibili. Ripeti la ricerca prima di sincronizzare.":"Registries unavailable. Scan again before synchronizing.",
  "{n} entità aggiungibili":"{n} available entities",
  "{n} da verificare":"{n} to review",
  "{n} nuove dal salvataggio":"{n} new since last save",
  "Aree non incluse: ":"Excluded areas: ",
  "Selezionale nella griglia delle stanze.":"Select them in the room grid.",
  "{n} entità senza area: cercale nella stanza desiderata.":"{n} unassigned entities: search for them in the desired room.",
  "Nuova":"New",
  "Entità senza stato":"Entity has no state",
  "Entità non trovata":"Entity not found",
  "Entità non disponibile":"Entity unavailable",
  "Area cambiata":"Area changed",
  "Entità aggiunta alle modifiche non salvate.":"Entity added to unsaved changes.",

  "Impostazioni AR Glass":"AR Glass settings",
  "Modifica questa dashboard senza ricrearla.":"Edit this dashboard without recreating it.",
  "Copia backup attuale":"Copy current backup",
  "Scarica backup attuale":"Download current backup",
  "Prima di salvare conserva il backup della dashboard.":"Keep a dashboard backup before saving.",
  "Salva modifiche":"Save changes",
  "Modifica non applicata: conflitto con una personalizzazione esistente.":"Change not applied: conflict with an existing customization.",
  "La dashboard è cambiata nel frattempo. Ricarica la pagina prima di riprovare.":"The dashboard has changed in the meantime. Reload before retrying.",
  "Configurazione salvata.":"Configuration saved.",
  "Confermi il salvataggio delle modifiche a questa dashboard? Le stanze e funzioni rimosse dalla selezione possono essere rimosse dalla dashboard.":"Save changes to this dashboard? Deselected rooms and features may be removed from the dashboard.",
  "Impossibile gestire questa dashboard. Usa la procedura guidata su una dashboard generata da AR Glass o creane una nuova.":"Cannot manage this dashboard. Use an AR Glass-generated dashboard or create a new one.",
  "Gestione disponibile solo per amministratori e dashboard gestite dall’interfaccia.":"Management is available only to administrators and UI-managed dashboards.",
  "Le modifiche manuali non in conflitto e le pagine aggiuntive vengono conservate.":"Non-conflicting manual changes and additional pages are preserved.",
  "Esporta il backup dal pannello prima di confermare.":"Export a backup from the panel before confirming.",
  "Nessuna modifica alla dashboard è stata eseguita.":"No changes were made to the dashboard.",
  "Dashboard esistente rilevata. Verifica le selezioni importate.":"Existing dashboard detected. Review the imported selections.",
  "Impostazioni":"Settings",
  "Nuove aree rilevate non selezionate automaticamente.":"New areas detected but not automatically selected.",
  "Citofono": "Intercom",
  "Sensore chiamata": "Doorbell event",
  "Pulsante apertura portone": "Door release button",
  "Nome stream go2rtc (audio facoltativo)": "go2rtc stream name (optional audio)",
  "Seleziona esplicitamente il pulsante di apertura. L’audio richiede uno stream go2rtc e WebRTC Camera compatibile.": "Explicitly select the door release button. Audio requires a go2rtc stream and compatible WebRTC Camera.",
  "Mostra altri eventi e pulsanti": "Show other events and buttons",
  "Configurazione rapida": "Quick setup",
  "Configurazione completa": "Full setup",
  "Parti dalle impostazioni consigliate. Puoi personalizzare tutto in seguito.": "Start with recommended settings. You can customize everything later.",
  "Cambia le opzioni avanzate quando vuoi, senza perdere le selezioni.": "Change advanced options anytime without losing your selections.",
  "Conferma le stanze rilevate automaticamente. Tocca una stanza solo se vuoi modificarla.": "Confirm the detected rooms. Tap a room only to edit it.",
  "Personalizza le funzioni": "Customize features",
  "Nascondi dettagli": "Hide details",
  "I dettagli dei centri sono facoltativi: puoi configurarli dopo la creazione.": "Center details are optional: you can configure them after creation.",
  "Energia: nessun sensore totale selezionato. Configuralo ora o più avanti.": "Energy: no total sensor selected. Configure it now or later.",
  "Usa i suggerimenti per i totali": "Use suggested totals",
  "Sono stati proposti solo i totali con un unico candidato. Verifica le selezioni.": "Only totals with a single candidate were suggested. Verify the selections.",
  "Sensori totali associati: {n}": "Total sensors assigned: {n}",
  "Seleziona un sensore per ogni dato che vuoi mostrare.": "Select a sensor for each value you want to display.",
  "Riepilogo energia": "Energy summary",
  "Configura ora o in seguito. Nessun dispositivo verrà comandato.": "Configure now or later. No device will be controlled.",
  "Leggero": "Light",
  "Classico": "Classic",
  "Intenso": "Strong",
  "Illuminazione": "Lighting",
  "Dispositivi": "Devices",
  "Tapparelle": "Covers",
  "Multimedia": "Media",
  "Sensori": "Sensors",
  "Pulizia": "Cleaning",
  "Comfort": "Comfort",
  "Altri dispositivi": "Other devices",
  "Inserisci un URL con almeno un trattino.": "Enter a URL with at least one hyphen.",
  "Seleziona almeno una stanza.": "Select at least one room.",
  "Apri stanza": "Open room",
  "Qualità dell’aria": "Air quality",
  "Umidità": "Humidity",
  "Energia oggi": "Energy today",
  "Energia del mese": "Energy this month",
  "Consumi": "Consumption",
  "Energia": "Energy",
  "Centro batterie": "Battery center",
  "Centro pulizia": "Cleaning center",
  "Robot aspirapolvere": "Robot vacuum",
  "Sicurezza": "Security",
  "Centro sicurezza": "Security center",
  "Sicurezza casa": "Home security",
  "Tapparelle e tende": "Covers and blinds",
  "Climatizzazione e riscaldamento": "Cooling and heating",
  "Prese e interruttori": "Plugs and switches",
  "Interruttori virtuali": "Virtual switches",
  "Ventilazione": "Ventilation",
  "Sensori binari": "Binary sensors",
  "Telecamere": "Cameras",
  "Allarmi": "Alarms",
  "Serrature": "Locks",
  "Pulsanti": "Buttons",
  "Valori regolabili": "Adjustable values",
  "Selettori": "Selectors",
  "Soggiorno": "Living room",
  "Cucina": "Kitchen",
  "Camera da letto": "Bedroom",
  "Cameretta": "Kids’ room",
  "Studio": "Office",
  "Corridoio": "Hallway",
  "Garage": "Garage",
  "Personalizzato": "Custom",
  "La mia Smart Home": "My Smart Home",
  "Nuova stanza": "New room",
  "Nessuno": "None",
  "Casa": "Home",
  "Stanze": "Rooms",
  "Funzioni": "Features",
  "Riepilogo": "Review",
  "Caricamento delle stanze e delle entità…": "Loading rooms and entities…",
  "Indietro": "Back",
  "Continua": "Continue",
  "Inserisci il nome e un URL valido con almeno un trattino.": "Enter a name and a valid URL with at least one hyphen.",
  "Seleziona almeno una stanza e assegnale un nome.": "Select at least one room and give it a name.",
  "Configura la tua dashboard personalizzata partendo dalle entità del tuo Home Assistant.": "Build your personalized dashboard from your Home Assistant entities.",
  "Nome della casa": "Home name",
  "Verifica della dashboard corrente…": "Checking the current dashboard…",
  "Destinazione": "Destination",
  "Utilizza questa dashboard": "Use this dashboard",
  "Crea una nuova dashboard": "Create a new dashboard",
  "URL della nuova dashboard": "New dashboard URL",
  "Dashboard corrente: /": "Current dashboard: /",
  "Meteo (facoltativo)": "Weather (optional)",
  "Layout": "Layout",
  "Bilanciato · tablet e desktop": "Balanced · tablet and desktop",
  "Ampio · una colonna": "Wide · single column",
  "Effetto Glass": "Glass effect",
  "Colore icona della Home": "Home icon color",
  "Icona Home (MDI)": "Home icon (MDI)",
  "Aspetto della Smart Home": "Smart Home appearance",
  "Per sostituire direttamente la procedura guidata, aggiungila come unica card in una dashboard vuota. Da qui puoi creare una nuova dashboard.": "To replace the setup wizard directly, add it as the only card on an empty dashboard. From here you can create a new dashboard.",
  "Aggiungi le stanze manualmente.": "Add rooms manually.",
  "Scegli quali stanze includere, poi tocca una stanza per configurare i suoi dispositivi.": "Choose which rooms to include, then tap a room to configure its devices.",
  "Stanze della casa": "Rooms in your home",
  "+ Aggiungi": "+ Add",
  "Includi ": "Include ",
  "Seleziona almeno una stanza per configurarla.": "Select at least one room to configure it.",
  "Nome stanza": "Room name",
  "Profilo grafico": "Visual profile",
  "Temperatura": "Temperature",
  "Icona stanza (MDI)": "Room icon (MDI)",
  "Colore icona": "Icon color",
  "Colore sfondo": "Background color",
  "Ripristina colori del profilo": "Reset profile colors",
  "Aspetto stanza": "Room appearance",
  "Cerca nome o ID entità": "Search name or entity ID",
  "La ricerca include tutta la casa. Le entità di altre aree o senza area richiedono una selezione manuale.": "Search covers the whole home. Entities in other areas or without an area must be selected manually.",
  "Senza area": "No area assigned",
  "Includi dispositivi senza area": "Include devices without an area",
  "Cerca dispositivi": "Search devices",
  "Categoria dispositivi": "Device category",
  "Tutte le categorie": "All categories",
  "Nessun dispositivo selezionato corrisponde ai filtri. Disattiva “Solo selezionati” per cercarne altri.": "No selected devices match the filters. Turn off “Selected only” to find more.",
  "Nessuna entità trovata.": "No entities found.",
  "Solo selezionati": "Selected only",
  "Anche altre aree": "Include other areas",
  "Scegli i centri da aggiungere alla Home. Puoi configurarli anche in seguito.": "Choose the centers to add to Home. You can configure them later.",
  "Planimetria": "Floor plan",
  "Costo oggi": "Cost today",
  "Centro energia": "Energy center",
  "Mostra entità avanzate": "Show advanced entities",
  "Principali dispositivi e sensori ambientali. Cerca o apri le categorie per vedere anche le entità tecniche.": "Main devices and environmental sensors. Search or choose categories to find technical entities too.",
  "Configura i sensori energetici": "Configure energy sensors",
  "Totali della casa": "Home totals",
  "Consumi dei singoli dispositivi": "Individual device consumption",
  "Scegli un solo sensore totale per ogni unità. Seleziona più sensori per il dettaglio dei dispositivi.": "Choose one total sensor per unit. Select multiple sensors for device details.",
  "I suggerimenti si basano su nome, periodo e unità: verifica sempre il significato prima di selezionare.": "Suggestions use name, period and unit; always verify the meaning before selecting.",
  "Oggi": "Today",
  "Settimana": "Week",
  "Mese": "Month",
  "Anno": "Year",
  "Potenza": "Power",
  "Storico": "History",
  "Mostra tutti i sensori compatibili": "Show all compatible sensors",
  "Sensori suggeriti": "Suggested sensors",
  "Altri sensori compatibili": "Other compatible sensors",
  "Nessun suggerimento. Cerca per nome o mostra tutti i sensori compatibili.": "No suggestions. Search by name or show all compatible sensors.",
  "Risultati limitati ai primi 100; usa la ricerca per restringere l’elenco.": "Showing the first 100 results; use search to narrow the list.",
  "Sensori per dispositivo: {n}": "Per-device sensors: {n}",
  "Limite: 100 sensori per gruppo.": "Limit: 100 sensors per group.",
  "Cerca sensore, dispositivo o area": "Search sensor, device or area",
  "Seleziona un contatore cumulativo per Recorder; i valori giornalieri o mensili sono meno adatti.": "Select a cumulative meter for Recorder; daily or monthly values are less suitable.",
  "Potenza totale (W/kW)": "Total power (W/kW)",
  "Contatore cumulativo per lo storico (facoltativo)": "Cumulative meter for history (optional)",
  "Consumo settimana (kWh)": "Weekly energy (kWh)",
  "Costo settimana (EUR)": "Weekly cost (EUR)",
  "Consumo anno (kWh)": "Yearly energy (kWh)",
  "Costo anno (EUR)": "Yearly cost (EUR)",
  "Costo mese": "Cost this month",
  "Energia oggi (kWh)": "Energy today (kWh)",
  "Energia mese (kWh)": "Energy this month (kWh)",
  "Robot": "Robot",
  "Allarme": "Alarm",
  "La procedura guidata verrà sostituita dalle pagine della Smart Home in questa dashboard.": "The setup wizard will be replaced by your Smart Home pages in this dashboard.",
  "Verrà creata una nuova dashboard.": "A new dashboard will be created.",
  "Completa configurazione": "Finish setup",
  "Crea nuova dashboard": "Create dashboard",
  "Per creare la dashboard è necessario un utente amministratore.": "An administrator account is required to create a dashboard.",
  "Copia configurazione": "Copy configuration",
  "Configurazione copiata. Incollala nell’editor grezzo della dashboard di destinazione.": "Configuration copied. Paste it into the raw configuration editor of the destination dashboard.",
  "Seleziona e copia il testo nel campo sottostante.": "Select and copy the text in the field below.",
  "Mostra configurazione": "Show configuration",
  "Completare la configurazione e sostituire la card di configurazione guidata?": "Finish setup and replace the setup wizard card?",
  "Salvataggio della dashboard…": "Saving dashboard…",
  "La dashboard contiene altre card o pagine. Scegli “Crea una nuova dashboard” per conservarle.": "The dashboard contains other cards or views. Choose “Create a new dashboard” to keep them.",
  "Dashboard configurata.": "Dashboard configured.",
  "Salvataggio non riuscito. La configurazione è disponibile da copiare.": "Save failed. You can copy the configuration.",
  "Creazione della dashboard…": "Creating dashboard…",
  "URL già utilizzato. Torna al primo passaggio e scegli un altro URL.": "URL already in use. Return to the first step and choose another URL.",
  "Dashboard creata, ma il salvataggio non è riuscito. Usa “Copia configurazione” e incolla il contenuto nella nuova dashboard. ": "Dashboard created, but saving failed. Use “Copy configuration” and paste it into the new dashboard. ",
  "Dashboard creata. Puoi aprirla dalla barra laterale.": "Dashboard created. Open it from the sidebar.",
  "Apri ": "Open ",
  "Creazione non riuscita. Puoi usare la configurazione da copiare.": "Creation failed. You can copy the configuration instead.",
  "Configura AR Glass Dashboard": "Set up AR Glass Dashboard",
  "{selected} di {total} selezionate": "{selected} of {total} selected",
  "{n} dispositivi": "{n} devices",
  "{n} selezionati": "{n} selected",
  "{n} entità visualizzate": "{n} entities shown",
  "{n} sottopagine": "{n} subviews"
};
  const languageOf=h=>String(h?.locale?.language||h?.language||globalThis.navigator?.language||'en').toLowerCase().startsWith('it')?'it':'en';
  const translate=(language,key,vars={})=>{const value=language==='it'?key:(translations[key]||key);return value.replace(/\{(\w+)\}/g,(_,k)=>String(vars[k]??''));};
  const TAG='ar-glass-universal-setup';
  const prefix='custom:ar-glass-universal-';
  const profiles={
    living:['mdi:sofa','#fbbf24'], cucina:['mdi:stove','#fb923c'],
    camera:['mdi:bed-double','#c4b5fd'], cameretta:['mdi:bed-single','#f9a8d4'],
    studio:['mdi:desk','#7dd3fc'], corridoio:['mdi:door-open','#6ee7b7'],
    garage:['mdi:garage','#a5b4fc'], custom:['mdi:home-outline','#7dd3fc']
  };
  const profileSurfaces={living:'#3c3020',cucina:'#392a22',camera:'#302743',cameretta:'#39273a',studio:'#20394a',corridoio:'#203b36',garage:'#263047',custom:'#172a3d'};
  const color=(value,fallback)=>/^#[a-f0-9]{6}$/i.test(value||'')?value:fallback;
  const glassOptions=[['soft','Leggero'],['classic','Classico'],['strong','Intenso']];
  const profileOf=name=>{
    const n=name.toLowerCase();
    return /soggiorno|living|salone/.test(n)?'living':/cucina|kitchen/.test(n)?'cucina':
      /cameretta|kids.? room|children.?s room|nursery/.test(n)?'cameretta':/camera|bedroom/.test(n)?'camera':
      /studio|office/.test(n)?'studio':/ingresso|corridoio|hall/.test(n)?'corridoio':
      /garage/.test(n)?'garage':'custom';
  };
  const domain=id=>String(id||'').split('.')[0];
  const validId=id=>typeof id==='string'&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(id);
  const slug=name=>String(name).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const grid=(cards,span=1)=>({type:'grid',column_span:span,cards});
  const view=(title,path,sections,subview=true)=>({title,path,type:'sections',max_columns:2,dense_section_placement:false,...(subview?{subview:true}:{}),sections});
  const overview=(name,icon,extra={})=>({type:prefix+'overview',name,icon,mode:'metric',grid_options:{columns:6,rows:'auto'},...extra});
  function deviceCard(id,room,states,t){
    const d=domain(id),a=states[id]?.attributes||{};
    const suffix={light:'light',switch:'switch',input_boolean:'switch',cover:'cover',media_player:'media',sensor:'sensor',binary_sensor:'sensor',vacuum:'robot'}[d];
    let group={light:t('Illuminazione'),switch:t('Dispositivi'),input_boolean:t('Dispositivi'),cover:t('Tapparelle'),media_player:t('Multimedia'),sensor:t('Sensori'),binary_sensor:t('Sensori'),vacuum:t('Pulizia'),climate:'Comfort',fan:'Comfort'}[d]||t('Altri dispositivi');
    if(d==='climate'){
      const card={type:prefix+(a.hvac_modes?.some(m=>['cool','dry','fan_only'].includes(m))?'daikin':'thermostat'),entity:id,grid_options:{columns:'full',rows:'auto'}};
      if(room.temperature)card.room_sensor=room.temperature;
      return [group,card];
    }
    if(!suffix)return [group,{type:'tile',entity:id,grid_options:{columns:6,rows:'auto'},tap_action:{action:'more-info'}}];
    const size=['light','cover','robot'].includes(suffix)?'full':6;
    const card={type:prefix+suffix,entity:id,grid_options:{columns:size,rows:'auto'}};
    if(suffix==='sensor')card.profile='generic';
    if(suffix==='switch')card.confirm=true;
    return [group,card];
  }
  function buildConfig(model,states={}){
    const t=key=>translate(model.language==='en'?'en':'it',key);
    const root=model.path;
    const wideCards=model.layout==='wide';
    const glass=glassOptions.some(([key])=>key===model.glass)?model.glass:'classic';
    const homeAccent=color(model.homeAccent,'#7dd3fc');
    if(!/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(root))throw Error(t('Inserisci un URL con almeno un trattino.'));
    const selected=model.rooms.filter(r=>r.selected&&r.name.trim());
    if(!selected.length)throw Error(t('Seleziona almeno una stanza.'));
    const names=new Set(['home','aria','energia','batterie','pulizia','sicurezza','configurazione']);
    const pages=[],roomCards=[],metrics=[],extras=[];
    for(const room of selected){
      const base=/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(room.pagePath||'')?room.pagePath:slug(room.name)||'stanza';
      let path=base,n=2;
      while(names.has(path))path=base+'-'+n++;
      names.add(path);
      const p=profiles[room.profile]||profiles.custom;
      const ids=[...new Set((room.entities||[]).filter(validId))];
      const firstLight=ids.find(id=>domain(id)==='light');
      const climate=ids.find(id=>domain(id)==='climate');
      const icon=room.icon||p[0],accent=color(room.accent,p[1]);
      const surface=color(room.surface,profileSurfaces[room.profile]||profileSurfaces.custom);
      const compact={type:prefix+'room',profile:room.profile||'custom',name:room.name.trim(),icon,accent,surface,glass,detail:t('Apri stanza'),
        navigation_path:'/'+root+'/'+path,controls:ids,grid_options:{columns:wideCards?'full':6,rows:'auto'}};
      if(room.temperature)compact.temperature_entity=room.temperature;
      if(room.humidity)compact.humidity_entity=room.humidity;
      if(firstLight)compact.light_entity=firstLight;
      if(climate)compact.climate_entity=climate;
      roomCards.push(compact);
      const header=overview(room.name.trim(),icon,{mode:'room_header',accent,surface,glass,grid_options:{columns:'full',rows:'auto'}});
      if(room.temperature)header.entity=room.temperature;
      const groups=new Map();
      for(const id of [...new Set([...ids,room.humidity].filter(validId))]){
        const [group,card]=deviceCard(id,room,states,t);
        if(!groups.has(group))groups.set(group,[]);
        groups.get(group).push(card);
      }
      pages.push(view(room.name.trim(),path,[grid([header],2),...[...groups].map(([heading,cards])=>grid([{type:'heading',heading},...cards])),...(!groups.size?[grid([{type:'heading',heading:t('Dispositivi')}])]:[])]));
    }
    const f=model.features;
    if(f.air){
      metrics.push(overview(t("Qualità dell’aria"),'mdi:air-filter',{...(model.air?{entity:model.air}:{}),linked_field:'air_entity',accent:'#34d399',navigation_path:'/'+root+'/aria'}));
      metrics.push(overview(t('Umidità'),'mdi:water-percent',{...(model.humidity?{entity:model.humidity}:{}),linked_field:'humidity_entity',navigation_path:'/'+root+'/aria'}));
      const card={type:prefix+'sensor',profile:'air',...Object.fromEntries([['air_entity',model.air],['humidity_entity',model.humidity],['pm_entity',model.pm],['tvoc_entity',model.tvoc]].filter(([,id])=>validId(id)))};
      pages.push(view(t("Qualità dell’aria"),'aria',[grid([card])]));
    }
    if(f.energy){
      for(const [name,id,icon] of [[t('Energia oggi'),model.energyDay||model.energyDayKwh,'mdi:flash'],[t('Energia del mese'),model.energyMonth||model.energyMonthKwh,'mdi:chart-line']]){
        metrics.push(overview(name,icon,{...(validId(id)?{entity:id}:{}),accent:'#34d399',navigation_path:'/'+root+'/energia'}));
      }
      const card={type:prefix+'energy',name:t('Centro energia'),grid_options:{columns:'full',rows:'auto'}};
      for(const [key,id] of [['giorno_eur',model.energyDay],['mese_eur',model.energyMonth],['giorno_kwh',model.energyDayKwh],['mese_kwh',model.energyMonthKwh],['settimana_kwh',model.energyWeekKwh],['settimana_eur',model.energyWeek],['anno_kwh',model.energyYearKwh],['anno_eur',model.energyYear],['power_entity',model.energyPower],['history_entity',model.energyHistory]])if(typeof id==='string'&&/^sensor\.[a-z0-9_]+$/.test(id))card[key]=id;
      for(const [key,value] of [['device_giorno_entities',model.energyDeviceDay],['device_settimana_entities',model.energyDeviceWeek],['device_mese_entities',model.energyDeviceMonth],['device_anno_entities',model.energyDeviceYear],['device_power_entities',model.energyDevicePower]]){const ids=sensorList(value);if(ids.length)card[key]=ids;}
      pages.push(view(t('Energia'),'energia',[grid([card],2)]));
    }
    if(f.floorplan)extras.push({type:prefix+'floorplan',image:'',markers:[],...floorplanFields(model.floorplan)});
    if(f.battery){
      extras.push({type:prefix+'battery',profile:'all',display:'summary',auto_detect:true,navigation_path:'/'+root+'/batterie',grid_options:{columns:6,rows:'auto'}});
      pages.push({title:t('Centro batterie'),path:'batterie',subview:true,type:'panel',cards:[{type:prefix+'battery',profile:'all',display:'detail',auto_detect:true,warning:50,critical:20}]});
    }
    if(f.robot){
      const fields=validId(model.robot)&&domain(model.robot)==='vacuum'?{entity:model.robot}:{};
      const options=fields.entity?robotOptions(model.robotOptions):{};
      extras.push(overview(t('Centro pulizia'),'mdi:robot-vacuum-variant',{
        ...fields,...(options.battery?{battery:options.battery}:{}),navigation_path:'/'+root+'/pulizia',accent:'#5eead4'
      }));
      pages.push(view(t('Centro pulizia'),'pulizia',[grid([{
        type:prefix+'vacuum',name:t('Robot aspirapolvere'),...fields,...options,ecovacs_zones:options.ecovacs_zones===true
      }])]));
    }
    if(f.security){
      extras.push(overview(t('Sicurezza'),'mdi:shield-home',{...(validId(model.alarm)?{entity:model.alarm}:{}),navigation_path:'/'+root+'/sicurezza'}));
      pages.push({title:t('Centro sicurezza'),path:'sicurezza',subview:true,type:'panel',cards:[{type:prefix+'security-wide',name:t('Sicurezza casa'),...(validId(model.alarm)?{ring:model.alarm}:{}),blink_snapshot:false}]});
    }
    if(f.intercom){
      const ding=/^(?:binary_sensor|event)\.[a-z0-9_]+$/.test(model.intercomDing||'')?model.intercomDing:'';
      const door=/^button\.[a-z0-9_]+$/.test(model.intercomDoor||'')?model.intercomDoor:'';
      extras.push({type:prefix+'intercom',name:t('Citofono'),...(ding?{ding}:{}),...(door?{door}:{}),...(model.intercomStream?.trim()?{stream:model.intercomStream.trim()}:{}),duration:120,grid_options:{columns:'full',rows:'auto'}});
    }
    const header=overview(model.name.trim()||'Smart Home',model.homeIcon||'mdi:home-automation',{mode:'header',accent:homeAccent,glass,...(validId(model.weather)?{entity:model.weather}:model.weather===''?{weather_auto:false}:{}),grid_options:{columns:'full',rows:'auto'}});
    const sections=[grid([header],2),...(metrics.length?[grid(metrics,2)]:[]),...(extras.length?[grid(extras)]:[]),grid(roomCards,extras.length?1:2)];
    const result={views:[view('Home','home',sections,false),...pages]};
    for(const page of result.views){
      if(page.type!=='sections')continue;
      if(wideCards)page.max_columns=1;
      for(const section of page.sections||[]){
        if(wideCards)section.column_span=1;
        for(const card of section.cards||[]){
          if(card.type===prefix+'overview'||card.type===prefix+'room')card.glass=glass;
          if(wideCards&&card.grid_options)card.grid_options.columns='full';
        }
      }
    }
    return result;
  }

  const Manager=globalThis.ARGlassManager;
  function floorplanFields(c){const out={};for(const k of ['image','night_image','markers'])if(c&&Object.hasOwn(c,k))out[k]=Manager.clone(c[k]);return out;}
  function homeFloorplans(cfg){const h=cfg?.views?.find(v=>v.path==='home');return [...(h?.cards||[]),...(h?.sections||[]).flatMap(s=>s.cards||[])].filter(c=>c.type===prefix+'floorplan');}
  // Adopt only the three editable floorplan fields from the actual saved card.
  // Concurrent changes are still rejected by the normal full-config comparison.
  function adoptFloorplan(model,baseline,live){
    const from=homeFloorplans(live),to=homeFloorplans(baseline);
    if(from.length===1&&to.length===1&&model.features.floorplan){
      model.floorplan=floorplanFields(from[0]);
      for(const k of ['image','night_image','markers']){if(Object.hasOwn(from[0],k))to[0][k]=Manager.clone(from[0][k]);else delete to[0][k];}
      return true;
    }
    return from.length===0&&to.length===0;
  }
  const vacuumClass=()=>customElements.get('ar-glass-universal-vacuum');
  function robotOptions(value){
    const options={};
    for(const [key,d] of vacuumClass()?.options||[]){
      const id=value?.[key];
      if(validId(id)&&domain(id)===d)options[key]=id;
    }
    if(value?.ecovacs_zones===true)options.ecovacs_zones=true;
    return options;
  }
  function robotCards(config){
    const view=config?.views?.find(view=>view.path==='pulizia');
    return [...(view?.cards||[]),...(view?.sections||[]).flatMap(section=>section.cards||[])]
      .filter(card=>card.type===prefix+'vacuum');
  }
  function adoptRobotOptions(model, baseline, current){
    const [before,live]=[robotCards(baseline),robotCards(current)];
    if(!model.features.robot||before.length!==1||live.length!==1||
      before[0].entity!==model.robot||live[0].entity!==model.robot)return;
    const options=robotOptions(live[0]);
    model.robotOptions=options;
    for(const [key] of vacuumClass()?.options||[]){
      if(Object.hasOwn(options,key))before[0][key]=options[key];
      else delete before[0][key];
    }
    if(Object.hasOwn(live[0],'ecovacs_zones'))before[0].ecovacs_zones=options.ecovacs_zones===true;
    else delete before[0].ecovacs_zones;
  }
  function prepareModel(model){
    const m=Manager.clone(model);m.destination='current';
    const used=new Set(['home','aria','energia','batterie','pulizia','sicurezza','configurazione',m.settingsPath].filter(Boolean));
    // Reserve existing paths first; renaming a room does not break its navigation.
    for(const r of m.rooms){if(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.pagePath||'')&&!used.has(r.pagePath))used.add(r.pagePath);else delete r.pagePath;}
    for(const r of m.rooms){if(!r.pagePath){const base=slug(r.name)||'stanza';let p=base,n=2;while(used.has(p))p=base+'-'+n++;used.add(p);r.pagePath=p;}}
    return m;
  }
  function managedConfig(model,states,previous){
    const m=prepareModel(model),base=buildConfig(m,states);
    // Do not change previously generated climate card types just because a device is offline.
    if(previous?.views)for(const v of base.views){const prior=previous.views.find(p=>p.path===v.path);if(!prior)continue;const oldCards=[...(prior.cards||[]),...(prior.sections||[]).flatMap(x=>x.cards||[])];for(const c of [...(v.cards||[]),...(v.sections||[]).flatMap(x=>x.cards||[])])if(c.entity?.startsWith('climate.')&&[prefix+'daikin',prefix+'thermostat'].includes(c.type)){const old=oldCards.find(x=>x.entity===c.entity&&[prefix+'daikin',prefix+'thermostat'].includes(x.type));if(old)c.type=old.type;}}
    const card={type:prefix+'setup',mode:'manage',managed_version:1,managed_model:m,managed_baseline:Manager.clone(base),grid_options:{columns:'full',rows:'auto'}};
    const settings=view(translate(m.language||'it','Impostazioni'),m.settingsPath||'configurazione',[grid([card])],false);
    settings.icon='mdi:cog';settings.max_columns=1;
    return {views:[...base.views,settings]};
  }
  const create=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;};
  function wizardOnly(config){
    const views=config?.views;
    if(!Array.isArray(views)||views.length!==1)return false;
    if(Object.keys(config).some(key=>!['views','title'].includes(key)))return false;
    const view=views[0], sections=view.sections||[];
    if(view.badges?.length||view.header||view.footer||view.background||view.theme||view.visibility?.length)return false;
    if(sections.length>1||sections.some(section=>section.visibility?.length||section.badges?.length))return false;
    const cards=[...(view.cards||[]),...sections.flatMap(section=>section.cards||[])];
    // HA can create this placeholder automatically in a new Sections view.
    const content=cards.filter(card=>card.type!=='heading'||!['New section','Nuova sezione'].includes(card.heading));
    return content.length===1&&content[0].type===prefix+'setup'&&content[0].mode!=='manage';
  }
  const controls=new Set(['light','cover','climate','switch','fan','media_player','vacuum','input_boolean']);
  const energyModes=[
    {key:'giorno',label:'Oggi',totals:[['energyDayKwh','Energia oggi (kWh)','energy'],['energyDay','Costo oggi','cost']],devices:'energyDeviceDay'},
    {key:'settimana',label:'Settimana',totals:[['energyWeekKwh','Consumo settimana (kWh)','energy'],['energyWeek','Costo settimana (EUR)','cost']],devices:'energyDeviceWeek'},
    {key:'mese',label:'Mese',totals:[['energyMonthKwh','Energia mese (kWh)','energy'],['energyMonth','Costo mese (EUR)','cost']],devices:'energyDeviceMonth'},
    {key:'anno',label:'Anno',totals:[['energyYearKwh','Consumo anno (kWh)','energy'],['energyYear','Costo anno (EUR)','cost']],devices:'energyDeviceYear'},
    {key:'power',label:'Potenza',totals:[['energyPower','Potenza totale (W/kW)','power']],devices:'energyDevicePower'},
    {key:'history',label:'Storico',totals:[['energyHistory','Contatore cumulativo per lo storico (facoltativo)','history']]}
  ];
  const normalize=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const periodPatterns={giorno:/\b(?:giorno|giornalier[oa]|oggi|daily|day|today)\b/,settimana:/\b(?:settimana|settimanale|weekly|week)\b/,mese:/\b(?:mese|mensile|monthly|month)\b/,anno:/\b(?:anno|annuale|yearly|year|annual)\b/};
  const sensorList=v=>Array.isArray(v)?[...new Set(v.filter(x=>typeof x==='string'&&/^sensor\.[a-z0-9_]+$/.test(x)))].slice(0,100):[];
  const categories={
    light:'Illuminazione',cover:'Tapparelle e tende',climate:'Climatizzazione e riscaldamento',
    switch:'Prese e interruttori',input_boolean:'Interruttori virtuali',fan:'Ventilazione',
    media_player:'Multimedia',vacuum:'Pulizia',sensor:'Sensori',binary_sensor:'Sensori binari',
    camera:'Telecamere',alarm_control_panel:'Allarmi',lock:'Serrature',button:'Pulsanti',
    number:'Valori regolabili',select:'Selettori'
  };
  const profileNames={living:'Soggiorno',cucina:'Cucina',camera:'Camera da letto',cameretta:'Cameretta',
    studio:'Studio',corridoio:'Corridoio',garage:'Garage',custom:'Personalizzato'};
  class Setup extends HTMLElement {
    static getStubConfig(){return {};}
    static getConfigForm(){return {schema:[{name:'mode',selector:{select:{options:[{value:'new',label:tr(null,'Configurazione guidata')},{value:'manage',label:tr(null,'Impostazioni AR Glass')}]}}}],computeLabel:()=>tr(null,'Modalità di visualizzazione')};}
    static buildConfig(model,states){return managedConfig(model,states);}
    static wizardOnly(config){return wizardOnly(config);}
    static getGridOptions(){return {columns:12,rows:'auto',min_columns:6};}
    constructor(){
      super();this.attachShadow({mode:'open'});
      this.step=0;this.quick=true;this.featureDetails=false;this.expandedRoomId=null;this.pathTouched=false;
      this.model={name:'La mia Smart Home',path:'ar-glass-casa',destination:'new',layout:'balanced',glass:'classic',homeAccent:'#7dd3fc',rooms:[],features:{air:false,energy:false,floorplan:false,battery:true,robot:false,security:false,intercom:false}};
      this.catalog=new Map();this.areaIndex=new Map();this.areaNames=new Map();this.deviceNames=new Map();this.roomFilters=new Map();this.energyTab='giorno';this.energyFilters=new Map();
      this.shadowRoot.innerHTML=`<style>
      :host{display:block;min-width:0;color:#f1f5f9}*{box-sizing:border-box}ha-card{background:linear-gradient(145deg,#293e55,#17283c 85%);color:#f1f5f9;border:1px solid #dbeafe35;border-radius:22px;padding:18px;backdrop-filter:blur(8px);box-shadow:0 6px 20px #0003}
      h2,h3,p{margin:0 0 10px}h2{font-size:22px}h3{font-size:16px}p,.muted{font-size:13px;color:#b4c3d6;line-height:1.5}.steps{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.step{flex:1;min-width:90px;padding:9px 6px;border-radius:12px;background:#ffffff0c;color:#b4c3d6;text-align:center;font-size:12px}.step.current{background:#7dd3fc27;color:#e7f7ff;border:1px solid #7dd3fc66}
      .fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px}label.field{display:grid;gap:6px;font-size:13px;font-weight:600;min-width:0}input:not([type=checkbox]),select,textarea{font:inherit;width:100%;min-width:0;color:#f1f5f9;background:#111d2b;border:1px solid #ffffff30;border-radius:10px;padding:12px}select option{background:#17283c;color:white}input[type=color]{min-height:44px;padding:5px;cursor:pointer}input[type=checkbox]{width:20px;height:20px;accent-color:#60c6fa;flex-shrink:0}
      button{font:inherit;border:1px solid #ffffff30;background:#ffffff0e;color:#f1f5f9;border-radius:12px;min-height:44px;padding:10px 15px;cursor:pointer}button.primary{background:#7dd3fc;color:#0c2538;border-color:#7dd3fc;font-weight:700}button:disabled{opacity:.5;cursor:default}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}
      .actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px;justify-content:space-between}.check{display:flex;gap:9px;align-items:center;padding:8px;min-height:40px;overflow-wrap:anywhere;font-size:13px}.features{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:6px}.status{margin-top:12px;white-space:pre-wrap;font-size:13px;color:#facc75}.summary{line-height:1.8;font-size:14px}.summary strong{color:#7dd3fc}textarea{height:180px;white-space:pre;font-family:monospace;font-size:11px}.spaced{margin-top:12px}a{color:#7dd3fc}.small{padding:6px 10px;font-size:13px} 
      .room-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin:16px 0 10px}.room-toolbar h3{margin:0}.room-toolbar .muted{margin-left:auto}
      .room-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:8px}
      .room-tile{display:flex;align-items:center;gap:2px;min-width:0;border:1px solid #ffffff20;border-radius:14px;background:#ffffff08;padding:6px;--room-accent:#7dd3fc}
      .room-tile.active{border-color:var(--room-accent);background:#ffffff10;box-shadow:inset 0 0 0 1px var(--room-accent)}
      .room-tile.excluded{opacity:.72}.room-open{flex:1;min-width:0;display:flex;align-items:center;text-align:left;gap:8px;border:none;background:transparent;padding:6px}.room-open ha-icon,.panel-head ha-icon{color:var(--room-accent,#7dd3fc);flex-shrink:0;--mdc-icon-size:23px}
      .room-info{display:grid;gap:3px;min-width:0;overflow-wrap:anywhere}.room-info strong{font-size:14px}.room-info small{font-size:11px;color:#b4c3d6}.room-include{display:grid;place-items:center;padding:6px;cursor:pointer}.room-include input{margin:0}
      .room-panel{margin-top:14px;padding:14px;border:1px solid #ffffff25;border-radius:16px;background:#0f1c2c50;min-width:0}.panel-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}.panel-head h3{margin:0;font-size:18px;flex:1;min-width:0;overflow-wrap:anywhere}.selection-count{font-size:12px;color:#7dd3fc;font-weight:650;border-radius:99px;background:#7dd3fc15;padding:6px 9px;white-space:nowrap}
      .room-panel .fields{margin-bottom:18px}.room-panel>.small{margin:0 0 18px}.device-filters{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:8px}.device-toggles{display:flex;flex-wrap:wrap;gap:4px 14px}.device-toggles .check{padding-left:0}
      .device-groups{display:grid;gap:12px;max-height:420px;overflow:auto;padding-right:4px;overscroll-behavior:contain;scrollbar-width:thin}.device-group-title{display:flex;justify-content:space-between;align-items:center;color:#b4c3d6;font-size:12px;margin:2px 0 6px;padding:0 2px}.device-group-title strong{font-weight:650}
      .device-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:6px}.device-option{display:flex;gap:9px;align-items:center;padding:9px;min-height:56px;min-width:0;background:#ffffff09;border:1px solid #ffffff15;border-radius:11px;cursor:pointer}.device-option.picked{border-color:#7dd3fc55;background:#7dd3fc12}.device-option input{margin:0}.device-label{display:grid;gap:3px;min-width:0;overflow-wrap:anywhere}.device-label strong{font-size:13px;font-weight:600}.device-label small{font-size:10px;color:#b4c3d6}.empty-devices{padding:12px;font-size:13px;color:#b4c3d6}
      :host,ha-card,main,.status,.summary,.device-group,.diagnostic-list{min-width:0;max-width:100%;overflow-wrap:anywhere}button{max-width:100%;overflow-wrap:anywhere}.fields,.device-grid,.room-grid{min-width:0}.device-group-title{gap:6px;min-width:0}.device-group-title strong{min-width:0;overflow-wrap:anywhere}.room-toolbar>span{min-width:0;flex:1}.room-toolbar>button{flex-shrink:0}.diagnostic-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,125px),1fr));gap:7px;margin:12px 0}.diagnostic-stat{display:grid;gap:4px;padding:10px;border:1px solid #ffffff24;border-radius:12px;background:#ffffff08;min-width:0}.diagnostic-stat strong{font-size:23px;line-height:1.1;color:#7dd3fc}.diagnostic-stat span{font-size:12px;color:#b4c3d6}.diagnostic-warning strong{color:#fbbf24}.diagnostic-list{border:1px solid #ffffff24;border-radius:10px;margin:6px 0;padding:10px}.diagnostic-list summary{cursor:pointer;min-height:32px}.diagnostic-list p{margin:8px 0 0}
      ha-card{container-type:inline-size}@container(max-width:360px){.device-filters{grid-template-columns:1fr}.fields{grid-template-columns:minmax(0,1fr)}.room-grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr))}.room-panel{padding:10px}.room-toolbar .muted{margin-left:0}.device-groups{max-height:340px}.room-toolbar>button{flex:1 1 100%}.actions>button{flex:1 1 135px}.steps .step{min-width:0;flex:1 1 40%;overflow-wrap:anywhere}.selection-count{white-space:normal}.room-toolbar>.muted{flex:1 1 auto}}
      </style><ha-card><h2>Configura AR Glass Dashboard</h2><div id="steps" class="steps"></div><main></main><div class="status" role="status"></div></ha-card>`;
    }
    setConfig(c={}){const was=this.manage;this.manage=c.mode==='manage';this.cardConfig=c;if(this.manage&&!was&&this.initialized&&!this.manageStarted){this.ready=false;Promise.resolve(this.startPromise).then(()=>this.initManage());}this.render();}
    set hass(h){
      const language=languageOf(h);
      const changed=this.manage?this.uiLanguage!==language:this.model.language!==language;this.uiLanguage=language;
      this.h=h;
      if(changed){
        const previous=this.model.language||'it';
        if(!this.manage){if(this.model.name===translate(previous,'La mia Smart Home')&&!this.nameTouched)this.model.name=translate(language,'La mia Smart Home');this.model.language=language;}
        if(this.initialized&&!this.busy)this.render();
      }
      if(!this.initialized){this.initialized=true;this.render();this.startPromise=this.manage?this.initManage():Promise.all([this.discover(),this.discoverDestination()]);}
    }
    t(key,vars){return translate((this.manage?this.uiLanguage:this.model.language)||'it',key,vars);}
    getGridOptions(){return Setup.getGridOptions();}
    connectedCallback(){this.render();}
    element(q){return this.shadowRoot.querySelector(q);}
    status(text){this.element('.status').textContent=text;}
    targetModel(){
      return {...this.model,path:this.model.destination==='current'?this.currentPath:this.model.path,
        ...(this.discoveryReady&&!this.discoveryFailed?{knownEntities:this.discoveryIds()}: {})};
    }
    async currentConfig(path){
      const result=await this.h.callWS({type:'lovelace/config',url_path:path});
      return result?.config||result;
    }
    async initManage(){
      if(this.manageStarted)return;this.manageStarted=true;this.ready=false;this.render();
      try{
        const path=location.pathname.split('/').filter(Boolean)[0];
        if(!/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(path||'')||this.h?.user?.is_admin!==true)throw Error('admin');
        const list=await this.h.callWS({type:'lovelace/dashboards/list'});
        if(!list.some(d=>d.url_path===path&&(!d.mode||d.mode==='storage')))throw Error('admin');
        const cfg=await this.currentConfig(path),entry=Manager.settingsEntry(cfg),card=entry?.card;
        if(!card)throw Error('not-generated');
        this.currentPath=path;this.loadedConfig=Manager.clone(cfg);
        if(card.managed_model&&card.managed_version===1&&card.managed_baseline?.views){
          this.model=Manager.clone(card.managed_model);this.baseline=Manager.clone(card.managed_baseline);
        }else{
          this.model=Manager.infer(cfg,path,languageOf(this.h));this.model=prepareModel(this.model);this.baseline=buildConfig(this.model,this.h.states||{});this.imported=true;
        }
        if(!Array.isArray(this.model.rooms)||!this.model.features||this.model.path!==path)throw Error('not-generated');
        this.floorplanManaged=adoptFloorplan(this.model,this.baseline,cfg);
        adoptRobotOptions(this.model,this.baseline,cfg);
        this.model.settingsPath=entry.view.path;
        if((this.baseline.views||[]).some(v=>v.path===entry.view.path))throw Error('not-generated');
        this.model.destination='current';this.nameTouched=true;this.pathTouched=true;
        this.manualCount=this.model.rooms.reduce((n,r)=>Math.max(n,Number(/^manual-(\d+)$/.exec(r.id||'')?.[1]||0)),0);
        await this.discover();
      }catch(e){this.manageError=this.t(e.message==='admin'?'Gestione disponibile solo per amministratori e dashboard gestite dall’interfaccia.':'Impossibile gestire questa dashboard. Usa la procedura guidata su una dashboard generata da AR Glass o creane una nuova.');this.render();}
    }
    async discoverDestination(){
      this.destinationLoading=true;
      try{
        const path=location.pathname.split('/').filter(Boolean)[0];
        if(!/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(path||'')||this.h?.user?.is_admin===false)return;
        const dashboards=await this.h.callWS({type:'lovelace/dashboards/list'});
        if(!this.pathTouched){const paths=new Set(dashboards.map(d=>d.url_path));let next='ar-glass-casa',n=2;while(paths.has(next))next='ar-glass-casa-'+n++;this.model.path=next;}
        const dashboard=dashboards.find(d=>d.url_path===path&&(!d.mode||d.mode==='storage'));
        if(!dashboard)return;
        const config=await this.currentConfig(path);
        if(!wizardOnly(config))return;
        this.currentPath=path;
      }catch{/* Manual import or new dashboard remains available. */}
      finally{this.destinationLoading=false;if(this.ready&&this.step===0)this.render();}
    }
    async discover(){
      const h=this.h;
      this.discoveryFailed=false;
      try{
        const requests=['area','entity','device'].map(registry=>Promise.resolve().then(()=>h.callWS({type:'config/'+registry+'_registry/list'})));
        const results=await Promise.allSettled(requests);
        const [areas,entities,devices]=results.map(result=>result.status==='fulfilled'&&Array.isArray(result.value)?result.value:null);
        this.discoveryReady=!!(areas&&entities&&devices);
        this.discoveryFailed=!this.discoveryReady;
        if(areas)this.areaNames=new Map(areas.map(area=>[area.area_id,area.name]));
        if(entities)this.catalog=new Map(entities.map(entity=>[entity.entity_id,entity]));
        if(devices){
          this.deviceNames=new Map(devices.map(device=>[device.id,device.name_by_user||device.name||'']));
          this.deviceAreas=new Map(devices.map(device=>[device.id,device.area_id]));
        }
        this.areaIndex=new Map([...this.catalog.values()].map(entity=>[entity.entity_id,entity.area_id||this.deviceAreas?.get(entity.device_id)||'']));
        for(const area of areas||[]){
          if(this.model.rooms.some(room=>room.id===area.area_id))continue;
          if(this.manage){
            const imported=this.model.rooms.filter(r=>r.id.startsWith('imported-')&&normalize(r.name)===normalize(area.name));
            if(imported.length===1){imported[0].id=area.area_id;continue;}
          }
          const eligible=this.ids().filter(id=>this.areaIndex.get(id)===area.area_id);
          const suggested=eligible.filter(id=>controls.has(domain(id))&&this.roomRecommended(id));
          this.model.rooms.push({id:area.area_id,name:area.name,profile:profileOf(area.name),icon:area.icon||'',selected:!this.manage&&suggested.length>0,entities:suggested,
            temperature:this.suggestTemperature(eligible),
            humidity:eligible.filter(id=>this.roomRecommended(id)&&this.h.states[id]?.attributes?.device_class==='humidity').length===1?eligible.find(id=>this.roomRecommended(id)&&this.h.states[id]?.attributes?.device_class==='humidity'):''});
        }
      }catch{this.discoveryReady=false;this.discoveryFailed=true;}
      if(!this.manage&&!this.model.weather){const weather=this.ids().filter(id=>domain(id)==='weather');if(weather.length===1)this.model.weather=weather[0];}
      this.ready=true;
      if(!this.model.rooms.length)this.addRoom(this.t('Soggiorno'));
      this.render();
    }
    discoveryIds(){
      return this.ids().filter(id=>controls.has(domain(id))&&this.roomRecommended(id));
    }
    syncReport(){
      const selected=this.model.rooms.filter(r=>r.selected);
      const assigned=new Set(selected.flatMap(r=>r.entities));
      const known=Array.isArray(this.model.knownEntities)?new Set(this.model.knownEntities):null;
      const candidates=this.discoveryIds();
      const rooms=selected.map(room=>({
        room,
        available:candidates.filter(id=>!assigned.has(id)&&this.areaIndex.get(id)===room.id).map(id=>({id,fresh:!!known&&!known.has(id)})),
        alerts:[...new Set([...room.entities,room.temperature,room.humidity].filter(Boolean))].flatMap(id=>{
          const state=this.h?.states?.[id]?.state,area=this.areaIndex.get(id);
          const issues=[];
          if(!state)issues.push(this.catalog.has(id)?'Entità senza stato':'Entità non trovata');
          else if(state==='unavailable'||state==='unknown')issues.push('Entità non disponibile');
          if(area&&this.areaNames.has(room.id)&&area!==room.id)issues.push('Area cambiata');
          return issues.length?[{id,issues,area}]:[];
        })
      }));
      return {rooms,unassigned:candidates.filter(id=>!assigned.has(id)&&!this.areaIndex.get(id)),newAreas:this.model.rooms.filter(r=>!r.selected&&this.areaNames.has(r.id)),hasSnapshot:!!known};
    }
    addDiscovered(room,id){
      if(!room.selected||!this.discoveryIds().includes(id)||this.areaIndex.get(id)!==room.id||this.model.rooms.some(r=>r.selected&&r.entities.includes(id)))return false;
      room.entities=[...room.entities,id];return true;
    }
    moveDiscovered(room,id,target){
      if(!room.selected||!target?.selected||target===room||!room.entities.includes(id)||this.areaIndex.get(id)!==target.id||!this.discoveryIds().includes(id))return false;
      if(this.model.rooms.some(r=>r.selected&&r!==room&&r.entities.includes(id)))return false;
      room.entities=room.entities.filter(x=>x!==id);target.entities=[...target.entities,id];return true;
    }
    async refreshDiscovery(){
      if(this.syncing||this.busy)return;
      this.syncing=true;this.render();
      try{await this.discover();}finally{this.syncing=false;this.render();}
    }
    renderDiscovery(main){
      const section=create('section');section.className='room-panel spaced';
      const toolbar=create('div');toolbar.className='room-toolbar';
      toolbar.append(create('h3',this.t('Sincronizzazione dispositivi')));
      const refresh=this.button(this.t(this.syncing?'Ricerca in corso…':'Cerca nuovi dispositivi'),()=>this.refreshDiscovery());refresh.disabled=!!this.syncing;
      toolbar.append(refresh);section.append(toolbar,create('p',this.t('Nessuna modifica automatica: scegli le entità da aggiungere, poi salva nel riepilogo.')));
      if(this.discoveryFailed||!this.discoveryReady){section.append(create('p',this.t('Registri non disponibili. Ripeti la ricerca prima di sincronizzare.')));main.append(section);return;}
      const report=this.syncReport(),available=report.rooms.reduce((n,r)=>n+r.available.length,0),fresh=report.rooms.reduce((n,r)=>n+r.available.filter(a=>a.fresh).length,0),alerts=report.rooms.reduce((n,r)=>n+r.alerts.length,0);
      section.append(create('p',this.t('{n} entità aggiungibili',{n:available})+' · '+this.t('{n} da verificare',{n:alerts})+(report.hasSnapshot?' · '+this.t('{n} nuove dal salvataggio',{n:fresh}):'')));
      if(report.newAreas.length)section.append(create('p',this.t('Aree non incluse: ')+report.newAreas.map(r=>r.name).join(', ')+'. '+this.t('Selezionale nella griglia delle stanze.')));
      if(report.unassigned.length)section.append(create('p',this.t('{n} entità senza area: cercale nella stanza desiderata.',{n:report.unassigned.length})));
      for(const row of report.rooms){
        if(!row.available.length&&!row.alerts.length)continue;
        const group=create('details');group.className='device-group';group.open=this.syncOpenRoom===row.room.id;group.addEventListener('toggle',()=>{if(group.open)this.syncOpenRoom=row.room.id;else if(this.syncOpenRoom===row.room.id)this.syncOpenRoom=null;});
        const summary=create('summary',row.room.name+' · '+row.available.length+' / '+row.alerts.length);summary.style.padding='10px';group.append(summary);
        for(const item of [...row.available].sort((a,b)=>Number(b.fresh)-Number(a.fresh))){
          const line=create('div');line.className='room-toolbar';
          const name=create('span',this.display(item.id)+' · '+item.id+(item.fresh?' · '+this.t('Nuova'):''));name.style.overflowWrap='anywhere';
          const add=this.button(this.t('Aggiungi'),()=>{if(this.addDiscovered(row.room,item.id)){this.syncOpenRoom=row.room.id;this.render();this.status(this.t('Entità aggiunta alle modifiche non salvate.'));}});add.className='small';
          line.append(name,add);group.append(line);
        }
        for(const alert of row.alerts){
          const line=create('div');line.className='device-group';
          line.append(create('p',this.display(alert.id)+' · '+alert.id+' — '+alert.issues.map(x=>this.t(x)).join(', ')+(alert.area?' · '+(this.areaNames.get(alert.area)||alert.area):'')));
          if(row.room.entities.includes(alert.id)){
            const target=this.model.rooms.find(r=>r.selected&&r.id===alert.area&&r!==row.room);
            if(target&&this.discoveryIds().includes(alert.id)&&!this.model.rooms.some(r=>r.selected&&r!==row.room&&r.entities.includes(alert.id))){
              const move=this.button(this.t('Sposta in {room}',{room:target.name}),()=>{if(this.moveDiscovered(row.room,alert.id,target)){this.syncOpenRoom=row.room.id;this.render();}});move.className='small';line.append(move);
            }
            const remove=this.button(this.t('Rimuovi dalla stanza'),()=>{row.room.entities=row.room.entities.filter(id=>id!==alert.id);this.syncOpenRoom=row.room.id;this.render();});remove.className='small';line.append(remove);
          }
          group.append(line);
        }
        section.append(group);
      }
      main.append(section);
    }
    suggestTemperature(ids){
      const ambient=ids.filter(id=>this.roomRecommended(id)&&this.h.states[id]?.attributes?.device_class==='temperature'&&
        !/fridge|freezer|refrigerator|frigorifer|congelat|freez|forno|oven|compressor|cpu|ssd|battery|batteria/i.test(this.display(id)+' '+id));
      return ambient.length===1?ambient[0]:'';
    }
    ids(){
      return Object.keys(this.h?.states||{}).filter(id=>validId(id)&&!this.catalog.get(id)?.hidden_by&&!this.catalog.get(id)?.disabled_by).sort((a,b)=>this.display(a).localeCompare(this.display(b),this.model.language||'it'));
    }
    display(id){return this.h?.states?.[id]?.attributes?.friendly_name||id;}
    areaLabel(id){const area=this.areaIndex.get(id);return area?(this.areaNames.get(area)||area):this.t('Senza area');}
    searchText(id,area=true){
      const e=this.catalog.get(id);return normalize([this.display(id),id,e?.name,e?.original_name,this.deviceNames.get(e?.device_id),...(area?[this.areaLabel(id)]:[])].join(' '));
    }
    roomRecommended(id){
      const d=domain(id),e=this.catalog.get(id),a=this.h?.states?.[id]?.attributes||{};
      if(e?.entity_category==='diagnostic'||e?.entity_category==='config')return false;
      if(controls.has(d)||['camera','alarm_control_panel','lock'].includes(d))return true;
      if(d==='sensor')return ['temperature','humidity','illuminance','pm25','pm10','carbon_dioxide','volatile_organic_compounds','aqi'].includes(a.device_class)&&!/fridge|freezer|refrigerator|frigorifer|congelat|forno|oven|compressor|cpu|ssd|battery|batteria/i.test(this.display(id)+' '+id);
      return d==='binary_sensor'&&['door','window','opening','motion','occupancy','presence','smoke','moisture','gas'].includes(a.device_class);
    }
    roomChoices(room,state){
      const terms=normalize(state.query).split(/\s+/).filter(Boolean);
      return this.ids().filter(id=>{
        const selected=room.entities.includes(id),area=this.areaIndex.get(id);
        if(!(selected||state.all||area===room.id||terms.length||(state.unassigned&&!area)))return false;
        if(state.selectedOnly&&!selected)return false;
        if(state.category&&(state.category==='other'?categories[domain(id)]:domain(id)!==state.category))return false;
        if(!selected&&!state.technical&&!state.category&&!terms.length&&!this.roomRecommended(id))return false;
        return terms.every(term=>this.searchText(id).includes(term));
      });
    }
    addRoom(name=this.t('Nuova stanza')){
      this.manualCount=(this.manualCount||0)+1;
      this.model.rooms.push({id:'manual-'+this.manualCount,name,profile:profileOf(name),selected:true,entities:[],temperature:'',humidity:''});
    }
    field(label,value,change,options){
      const wrap=create('label');wrap.className='field';wrap.append(create('span',label));
      const input=create(options?'select':'input');
      if(options)for(const [v,t] of options){const opt=create('option',t);opt.value=v;input.append(opt);}
      input.value=value||'';
      input.addEventListener(options?'change':'input',()=>change(input.value));
      wrap.append(input);return wrap;
    }
    colorField(label,value,change){
      const field=this.field(label,value,change);
      field.querySelector('input').type='color';
      return field;
    }
    entityField(label,value,change,predicate){
      return this.field(label,value,change,[['',this.t('Nessuno')],...this.ids().filter(predicate).map(id=>[id,this.display(id)+' ('+id+')'])]);
    }
    check(label,checked,change){
      const wrap=create('label');wrap.className='check';
      const input=create('input');input.type='checkbox';input.checked=!!checked;input.onchange=()=>change(input.checked);
      wrap.append(input,create('span',label));return wrap;
    }
    button(text,fn,primary=false){const b=create('button',text);b.type='button';b.className=primary?'primary':'';b.onclick=fn;return b;}
    render(){
      if(!this.shadowRoot)return;
      this.element('h2').textContent=this.t(this.manage?'Impostazioni AR Glass':'Configura AR Glass Dashboard');
      const main=this.element('main'),steps=this.element('#steps');main.replaceChildren();steps.replaceChildren();
      [this.t('Casa'),this.t('Stanze'),this.t('Funzioni'),this.t('Riepilogo')].forEach((s,i)=>{const n=create('div',s);n.className='step'+(i===this.step?' current':'');steps.append(n);});
      if(this.manageError){main.append(create('p',this.manageError));return;}
      if(!this.ready){main.append(create('p',this.t('Caricamento delle stanze e delle entità…')));return;}
      const mode=create('div');mode.className='fields spaced';
      for(const [quick,label] of [[true,'Configurazione rapida'],[false,'Configurazione completa']]){
        const b=this.button(this.t(label),()=>{this.quick=quick;this.render();},this.quick===quick);b.setAttribute('aria-pressed',String(this.quick===quick));mode.append(b);
      }
      main.append(mode,create('p',this.t(this.quick?'Parti dalle impostazioni consigliate. Puoi personalizzare tutto in seguito.':'Cambia le opzioni avanzate quando vuoi, senza perdere le selezioni.')));
      if(this.manage){main.append(create('p',this.t('Modifica questa dashboard senza ricrearla.')));if(this.imported)main.append(create('p',this.t('Dashboard esistente rilevata. Verifica le selezioni importate.')));if(this.step===0){this.renderDiagnostics(main);this.renderBackup(main);}}
      if(this.step===0)this.renderHome(main);
      if(this.step===1)this.renderRooms(main);
      if(this.step===2)this.renderFeatures(main);
      if(this.step===3)this.renderReview(main);
      const actions=create('div');actions.className='actions';
      if(this.step>0)actions.append(this.button(this.t('Indietro'),()=>{if(this.busy)return;this.step--;this.status('');this.render();}));
      if(this.step<3)actions.append(this.button(this.t('Continua'),()=>{
        if(this.step===0&&(!this.model.name.trim()||!/^([a-z0-9]+-)+[a-z0-9]+$/.test(this.targetModel().path))){this.status(this.t('Inserisci il nome e un URL valido con almeno un trattino.'));return;}
        if(this.step===1&&!this.model.rooms.some(r=>r.selected&&r.name.trim())){this.status(this.t('Seleziona almeno una stanza e assegnale un nome.'));return;}
        this.step++;this.status('');this.render();
      },true));
      main.append(actions);
    }
    renderHome(main){
      main.append(create('p',this.t('Configura la tua dashboard personalizzata partendo dalle entità del tuo Home Assistant.')));
      const fields=create('div');fields.className='fields';
      fields.append(this.field(this.t('Nome della casa'),this.model.name,v=>{this.nameTouched=true;this.model.name=v;}));
      if(this.destinationLoading)main.append(create('p',this.t('Verifica della dashboard corrente…')));
      if(this.currentPath&&!this.manage){
        fields.append(this.field(this.t('Destinazione'),this.model.destination,value=>{
          this.model.destination=value;this.render();
        },[['new',this.t('Crea una nuova dashboard')],['current',this.t('Sostituisci la scheda di configurazione su questa dashboard')]]));
      }
      if(this.model.destination==='new'){
        if(!this.quick)fields.append(this.field(this.t('URL della nuova dashboard'),this.model.path,v=>{this.pathTouched=true;this.model.path=v;}));
        else fields.append(create('p','URL: /'+this.model.path));
      }else{
        fields.append(create('p',this.t('Dashboard corrente: /')+this.currentPath));
      }
      fields.append(this.entityField(this.t('Meteo (facoltativo)'),this.model.weather,v=>this.model.weather=v,id=>domain(id)==='weather'));
      main.append(fields);if(this.quick)return;
      const design=create('div');design.className='fields spaced';
      design.append(this.field(this.t('Layout'),this.model.layout,v=>this.model.layout=v,[['balanced',this.t('Bilanciato · tablet e desktop')],['wide',this.t('Ampio · una colonna')]]),
        this.field(this.t('Effetto Glass'),this.model.glass,v=>this.model.glass=v,glassOptions.map(([key,label])=>[key,this.t(label)])),
        this.colorField(this.t('Colore icona della Home'),this.model.homeAccent,v=>this.model.homeAccent=v),
        this.field(this.t('Icona Home (MDI)'),this.model.homeIcon||'mdi:home-automation',v=>this.model.homeIcon=v));
      main.append(create('h3',this.t('Aspetto della Smart Home')),design);
      if(!this.currentPath&&!this.destinationLoading)main.append(create('p',this.t('Per sostituire direttamente la procedura guidata, aggiungila come unica card in una dashboard vuota. Da qui puoi creare una nuova dashboard.')));

    }
    renderRooms(main){
      main.append(create('p',this.discoveryFailed?this.t('Alcuni registri non sono disponibili. Puoi comunque cercare le entità visibili a Home Assistant.'):this.t('Scegli quali stanze includere, poi tocca una stanza per configurare i suoi dispositivi.')));
      const rooms=this.model.rooms;
      const selected=rooms.filter(room=>room.selected);
      const active=selected.find(room=>room.id===this.activeRoomId)||selected[0];
      this.activeRoomId=active?.id;
      const toolbar=create('div');toolbar.className='room-toolbar';
      const heading=create('h3',this.t('Stanze della casa'));
      const total=create('span',this.t('{selected} di {total} selezionate',{selected:selected.length,total:rooms.length}));total.className='muted';
      toolbar.append(heading,total);
      const add=this.button(this.t('+ Aggiungi'),()=>{
        this.addRoom();this.activeRoomId=rooms[rooms.length-1].id;this.expandedRoomId=this.activeRoomId;this.render();
      });
      add.className='small';toolbar.append(add);
      main.append(toolbar);
      if(this.manage)this.renderDiscovery(main);
      const roomGrid=create('div');roomGrid.className='room-grid';
      let activeTitle,activeCount,activeIcon;
      for(const room of rooms){
        const tile=create('div');tile.className='room-tile';
        tile.classList.toggle('active',room===active&&(!this.quick||this.expandedRoomId===room.id));
        tile.classList.toggle('excluded',!room.selected);
        const profile=profiles[room.profile]||profiles.custom;
        tile.style.setProperty('--room-accent',color(room.accent,profile[1]));
        const open=this.button('',()=>{this.activeRoomId=room.id;this.expandedRoomId=this.expandedRoomId===room.id?null:room.id;this.render();});
        open.className='room-open';open.disabled=!room.selected;
        open.setAttribute('aria-pressed',String(room===active&&(!this.quick||this.expandedRoomId===room.id)));
        const icon=create('ha-icon');icon.setAttribute('icon',room.icon||profile[0]);
        const info=create('span');info.className='room-info';
        const title=create('strong',room.name||this.t('Nuova stanza'));
        const count=create('small',this.t('{n} dispositivi',{n:room.entities.length}));
        info.append(title,count);open.append(icon,info);
        const include=this.check('',room.selected,v=>{
          room.selected=v;
          if(v){this.activeRoomId=room.id;if(!room.entities.length)this.expandedRoomId=room.id;}
          this.render();
        });
        include.className='room-include';
        include.querySelector('input').setAttribute('aria-label',this.t('Includi ')+room.name);
        tile.append(open,include);roomGrid.append(tile);
        if(room===active){activeTitle=title;activeCount=count;activeIcon=icon;}
      }
      main.append(roomGrid);
      if(!active){main.append(create('p',this.t('Seleziona almeno una stanza per configurarla.')));return;}

      if(this.quick&&this.expandedRoomId!==active.id)return;
      const panel=create('section');panel.className='room-panel';
      const panelHead=create('div');panelHead.className='panel-head';
      const panelIcon=create('ha-icon');panelIcon.setAttribute('icon',active.icon||(profiles[active.profile]||profiles.custom)[0]);
      const panelTitle=create('h3',active.name||this.t('Nuova stanza'));
      const count=create('span',this.t('{n} selezionati',{n:active.entities.length}));count.className='selection-count';
      panelHead.style.setProperty('--room-accent',color(active.accent,(profiles[active.profile]||profiles.custom)[1]));panelHead.append(panelIcon,panelTitle,count);panel.append(panelHead);
      const fields=create('div');fields.className='fields';
      fields.append(this.field(this.t('Nome stanza'),active.name,v=>{
        active.name=v;activeTitle.textContent=v||this.t('Nuova stanza');panelTitle.textContent=v||this.t('Nuova stanza');
      }),this.field(this.t('Profilo grafico'),active.profile,v=>{
        active.profile=v;
        const nextIcon=active.icon||profiles[v][0];
        activeIcon.setAttribute('icon',nextIcon);panelIcon.setAttribute('icon',nextIcon);
        activeIcon.closest('.room-tile').style.setProperty('--room-accent',color(active.accent,profiles[v][1]));
        panelHead.style.setProperty('--room-accent',color(active.accent,profiles[v][1]));
      },Object.keys(profiles).map(k=>[k,this.t(profileNames[k])])),
      this.entityField(this.t('Temperatura'),active.temperature,v=>active.temperature=v,id=>this.h.states[id]?.attributes?.device_class==='temperature'),
      this.entityField(this.t('Umidità'),active.humidity,v=>active.humidity=v,id=>this.h.states[id]?.attributes?.device_class==='humidity'));
      const appearance=create('div');appearance.className='fields';
      const updateIcon=v=>{
        active.icon=v;const icon=v||profiles[active.profile][0];
        activeIcon.setAttribute('icon',icon);panelIcon.setAttribute('icon',icon);
      };
      const updateAccent=v=>{
        active.accent=v;activeIcon.closest('.room-tile').style.setProperty('--room-accent',v);
        panelHead.style.setProperty('--room-accent',v);
      };
      appearance.append(this.field(this.t('Icona stanza (MDI)'),active.icon||profiles[active.profile][0],updateIcon),
        this.colorField(this.t('Colore icona'),color(active.accent,profiles[active.profile][1]),updateAccent),
        this.colorField(this.t('Colore sfondo'),color(active.surface,profileSurfaces[active.profile]),v=>active.surface=v));
      const reset=this.button(this.t('Ripristina colori del profilo'),()=>{
        delete active.accent;delete active.surface;active.icon='';this.render();
      });reset.className='small';
      panel.append(fields,create('h3',this.t('Aspetto stanza')),appearance,reset,create('h3',this.t('Dispositivi')));

      if(!this.roomFilters.has(active.id))this.roomFilters.set(active.id,{
        all:!this.areaIndex.size||active.id.startsWith('manual-'),
        selectedOnly:false,unassigned:true,technical:false,query:'',category:''
      });
      const state=this.roomFilters.get(active.id);
      const filter=create('input');filter.type='search';filter.placeholder=this.t('Cerca nome o ID entità');filter.setAttribute('aria-label',this.t('Cerca dispositivi'));filter.value=state.query;
      const category=create('select');category.setAttribute('aria-label',this.t('Categoria dispositivi'));
      const options=[['',this.t('Tutte le categorie')],...Object.entries(categories).map(([key,label])=>[key,this.t(label)]),['other',this.t('Altri dispositivi')]];
      for(const [value,label] of options){const opt=create('option',label);opt.value=value;category.append(opt);}
      category.value=state.category;
      const filters=create('div');filters.className='device-filters';filters.append(filter,category);
      const toggles=create('div');toggles.className='device-toggles';
      const list=create('div');list.className='device-groups';
      const results=create('p','');results.className='muted';
      const draw=()=>{
        list.replaceChildren();
        const choices=this.roomChoices(active,state);
        results.textContent=this.t('{n} entità visualizzate',{n:choices.length});
        const grouped=new Map();
        for(const id of choices){
          const device=this.catalog.get(id)?.device_id,deviceName=this.deviceNames.get(device);
          const title=deviceName||this.t(categories[domain(id)]||'Altri dispositivi');
          const key=deviceName?'device:'+device:'category:'+domain(id);
          if(!grouped.has(key))grouped.set(key,{title,ids:[]});
          grouped.get(key).ids.push(id);
        }
        for(const {title,ids} of grouped.values()){
          const section=create('section');section.className='device-group';
          const header=create('div');header.className='device-group-title';header.append(create('strong',title),create('span',String(ids.length)));
          const items=create('div');items.className='device-grid';
          for(const id of ids){
            const row=this.check('',active.entities.includes(id),checked=>{
              active.entities=checked?[...new Set([...active.entities,id])]:active.entities.filter(e=>e!==id);
              count.textContent=this.t('{n} selezionati',{n:active.entities.length});
              activeCount.textContent=this.t('{n} dispositivi',{n:active.entities.length});
              row.classList.toggle('picked',checked);
              if(state.selectedOnly&&!checked)draw();
            });
            row.className='device-option';row.classList.toggle('picked',active.entities.includes(id));
            const name=row.querySelector('span');name.className='device-label';
            name.append(create('strong',this.display(id)),create('small',id+' · '+this.areaLabel(id)));
            items.append(row);
          }
          section.append(header,items);list.append(section);
        }
        if(!choices.length){
          const empty=create('div',state.selectedOnly?this.t('Nessun dispositivo selezionato corrisponde ai filtri. Disattiva “Solo selezionati” per cercarne altri.'):this.t('Nessuna entità trovata.'));empty.className='empty-devices';list.append(empty);
        }
      };
      filter.oninput=()=>{state.query=filter.value;draw();};
      category.onchange=()=>{state.category=category.value;draw();};
      toggles.append(this.check(this.t('Solo selezionati'),state.selectedOnly,v=>{state.selectedOnly=v;draw();}),
        this.check(this.t('Anche altre aree'),state.all,v=>{state.all=v;draw();}),
        this.check(this.t('Includi dispositivi senza area'),state.unassigned,v=>{state.unassigned=v;draw();}),
        this.check(this.t('Mostra entità avanzate'),state.technical,v=>{state.technical=v;draw();}));
      const showAll=this.button(this.t('Mostra tutte le entità visibili'),()=>{
        Object.assign(state,{all:true,technical:true,selectedOnly:false,category:'',query:''});
        this.render();
      });showAll.className='small';
      panel.append(filters,create('p',this.t('La ricerca include tutta la casa. Le entità di altre aree o senza area richiedono una selezione manuale.')),toggles,showAll,results,list);
      main.append(panel);draw();
    }
    energyCandidates(mode,kind,state={},selected=[],device=false){
      const terms=normalize(state.query).split(/\s+/).filter(Boolean);
      const knownTotals=new Set(energyModes.flatMap(m=>m.totals.map(([key])=>this.model[key])).filter(Boolean));
      const picked=new Set(selected);
      const output=[];
      for(const id of this.ids()){
        if(domain(id)!=='sensor')continue;
        const a=this.h?.states?.[id]?.attributes||{},unit=String(a.unit_of_measurement||'').trim();
        const isEnergy=['Wh','kWh','MWh'].includes(unit),isCost=['EUR','€'].includes(unit),isPower=['W','kW'].includes(unit);
        const compatible=kind==='energy'?isEnergy:kind==='cost'?isCost:kind==='power'?isPower:kind==='history'?isEnergy&&['total','total_increasing'].includes(a.state_class):isEnergy||isCost;
        if(!compatible&&!picked.has(id))continue;
        if(device&&knownTotals.has(id)&&!picked.has(id))continue;
        const e=this.catalog.get(id),name=normalize([id,this.display(id),e?.name,e?.original_name].join(' '));
        const total=/\b(?:totale|total|household|whole home|entire home|casa|domestic[oa])\b/.test(name);
        const period=periodPatterns[mode],matched=period?.test(name);
        const suggested=compatible&&(kind==='history'?!Object.values(periodPatterns).some(p=>p.test(name)):mode==='power'?(device?!total:total):matched&&(device?!total:total));
        if(!picked.has(id)&&(!state.all&&!terms.length&&!suggested||!terms.every(term=>this.searchText(id).includes(term))))continue;
        output.push({id,unit,suggested:!!suggested});
      }
      for(const id of picked)if(!output.some(x=>x.id===id))output.push({id,unit:this.h?.states?.[id]?.attributes?.unit_of_measurement||'',suggested:false});
      return output.sort((a,b)=>Number(picked.has(b.id))-Number(picked.has(a.id))||Number(b.suggested)-Number(a.suggested)||this.display(a.id).localeCompare(this.display(b.id),this.model.language||'it'));
    }
    renderEnergy(main){
      const panel=create('div');panel.className='room-panel spaced';
      panel.append(create('h3',this.t('Configura i sensori energetici')),create('p',this.t('Scegli un solo sensore totale per ogni unità. Seleziona più sensori per il dettaglio dei dispositivi.')),create('p',this.t('I suggerimenti si basano su nome, periodo e unità: verifica sempre il significato prima di selezionare.')));
      const tabs=create('div');tabs.className='energy-tabs fields';
      tabs.style.gridTemplateColumns='repeat(auto-fit,minmax(min(100%,95px),1fr))';
      for(const m of energyModes){const b=this.button(this.t(m.label),()=>{this.energyTab=m.key;this.render();},this.energyTab===m.key);b.setAttribute('aria-pressed',String(this.energyTab===m.key));tabs.append(b);}
      panel.append(tabs);
      const mode=energyModes.find(m=>m.key===this.energyTab)||energyModes[0];
      if(!this.energyFilters.has(mode.key))this.energyFilters.set(mode.key,{query:'',all:false});
      const filters=this.energyFilters.get(mode.key);
      const body=create('div');body.className='spaced';
      const labelFor=x=>[this.display(x.id),[this.h?.states?.[x.id]?.state,x.unit].filter(Boolean).join(' '),this.areaLabel(x.id),x.id].filter(Boolean).join(' · ');
      const draw=()=>{
        body.replaceChildren();
        const fields=create('div');fields.className='fields';
        body.append(create('h3',this.t('Totali della casa')));
        let noTotals=false,tooMany=false;
        for(const [key,label,kind] of mode.totals){
          const current=this.model[key]||'';
          const candidates=this.energyCandidates(mode.key,kind,filters,current?[current]:[]);
          if(!candidates.length)noTotals=true;if(candidates.length>100)tooMany=true;
          fields.append(this.field(this.t(label),current,v=>{this.model[key]=v;draw();},[['',this.t('Nessuno')],...candidates.slice(0,100).map(x=>[x.id,labelFor(x)])]));
        }
        body.append(fields);
        if(noTotals)body.append(create('p',this.t('Nessun suggerimento. Cerca per nome o mostra tutti i sensori compatibili.')));
        if(tooMany)body.append(create('p',this.t('Risultati limitati ai primi 100; usa la ricerca per restringere l’elenco.')));
        if(mode.key==='history')body.append(create('p',this.t('Seleziona un contatore cumulativo per Recorder; i valori giornalieri o mensili sono meno adatti.')));
        if(!mode.devices)return;
        body.append(create('h3',this.t('Consumi dei singoli dispositivi')));
        const selected=sensorList(this.model[mode.devices]);
        const candidates=this.energyCandidates(mode.key,mode.key==='power'?'power':'both',filters,selected,true);
        const count=create('p',this.t('Sensori per dispositivo: {n}',{n:selected.length}));
        body.append(count);
        if(!candidates.length){body.append(create('p',this.t('Nessun suggerimento. Cerca per nome o mostra tutti i sensori compatibili.')));return;}
        const list=create('div');list.className='device-groups';
        const limited=candidates.slice(0,100);
        for(const group of [true,false]){
          const rows=limited.filter(x=>x.suggested===group);
          if(!rows.length)continue;
          list.append(create('h3',this.t(group?'Sensori suggeriti':'Altri sensori compatibili')));
          const grid=create('div');grid.className='device-grid';
          for(const row of rows){
            const wrap=create('label');wrap.className='device-option';
            const check=create('input');check.type='checkbox';check.checked=selected.includes(row.id);wrap.classList.toggle('picked',check.checked);
            const desc=create('span');desc.className='device-label';desc.append(create('strong',this.display(row.id)),create('small',[[this.h?.states?.[row.id]?.state,row.unit].filter(Boolean).join(' '),this.areaLabel(row.id),row.id].filter(Boolean).join(' · ')));
            wrap.append(check,desc);grid.append(wrap);
            check.onchange=()=>{
              const entries=new Set(sensorList(this.model[mode.devices]));
              if(check.checked&&entries.size>=100&&!entries.has(row.id)){check.checked=false;this.status(this.t('Limite: 100 sensori per gruppo.'));return;}
              if(check.checked)entries.add(row.id);else entries.delete(row.id);
              this.model[mode.devices]=[...entries];wrap.classList.toggle('picked',check.checked);count.textContent=this.t('Sensori per dispositivo: {n}',{n:entries.size});
            };
          }
          list.append(grid);
        }
        body.append(list);
        if(candidates.length>100)body.append(create('p',this.t('Risultati limitati ai primi 100; usa la ricerca per restringere l’elenco.')));
      };
      const search=this.field(this.t('Cerca sensore, dispositivo o area'),filters.query,v=>{filters.query=v;draw();});
      panel.append(search,this.check(this.t('Mostra tutti i sensori compatibili'),filters.all,v=>{filters.all=v;draw();}),body);
      main.append(panel);draw();
    }
    suggestFeature(key){
      const ids=this.ids(),unique=list=>list.length===1?list[0]:'';
      if(key==='air')for(const field of ['air','humidity','pm','tvoc'])if(this.model[field]===undefined){const list=ids.filter(id=>globalThis.ARGlassAir.matches(id,this.h?.states?.[id],field));if(list.length===1)this.model[field]=list[0];}
      if(key==='robot'&&!this.model.robot)this.selectRobot(unique(ids.filter(id=>domain(id)==='vacuum')));
      if(key==='security'&&!this.model.alarm)this.model.alarm=unique(ids.filter(id=>domain(id)==='alarm_control_panel'));
    }
    selectRobot(id){
      if(this.model.robot===id)return;
      this.model.robot=id;
      this.model.robotOptions={};
      const device=this.catalog.get(id)?.device_id;
      if(!device)return;
      const batteries=this.ids().filter(entity=>domain(entity)==='sensor'&&
        this.catalog.get(entity)?.device_id===device&&this.h.states[entity]?.attributes?.device_class==='battery');
      if(batteries.length===1)this.model.robotOptions.battery=batteries[0];
    }
    renderRobot(main){
      main.append(create('h3',this.t('Centro pulizia')),
        this.entityField(this.t('Robot'),this.model.robot,id=>{this.selectRobot(id);this.render();},id=>domain(id)==='vacuum'));
      const Vacuum=vacuumClass();
      if(!this.model.robot||!Vacuum)return;
      const options=this.model.robotOptions||={};
      const device=this.catalog.get(this.model.robot)?.device_id;
      const box=create('details');box.className='device-group spaced';box.open=!!this.robotDetails;
      box.addEventListener('toggle',()=>{this.robotDetails=box.open;});
      box.append(create('summary',this.t('Entità del robot')),
        create('p',this.t('Collega le entità che la tua integrazione espone per il robot.')));
      if(device)box.append(this.check(this.t('Mostra entità di altri dispositivi'),this.robotShowAll,value=>{
        this.robotShowAll=value;this.robotDetails=true;this.render();
      }));
      const fields=create('div');fields.className='fields spaced';
      for(const field of Vacuum.options){
        const [key,d]=field;
        fields.append(this.entityField(Vacuum.optionLabel(this,field),options[key],id=>{
          if(id)options[key]=id;else delete options[key];
        },id=>domain(id)===d&&(!device||this.robotShowAll||id===options[key]||this.catalog.get(id)?.device_id===device)));
      }
      box.append(fields,this.check(tr(this,'Zone Ecovacs (avanzato)'),options.ecovacs_zones,v=>{options.ecovacs_zones=v;}));
      main.append(box);
    }
    intercomCandidates(kind,all=false){return this.ids().filter(id=>{const d=domain(id);if(kind==='ding'&&!['event','binary_sensor'].includes(d)||kind==='door'&&d!=='button')return false;if(all)return true;const n=normalize(id+' '+this.display(id));return kind==='ding'?/\b(?:ding|doorbell|campanello|citofono|intercom|chiamata|suoneria)\b/.test(n):/\b(?:apri|apertura|unlock|open|release|sblocca|sblocco)\b/.test(n)&&/\b(?:porta|portone|door|gate|ingresso|intercom|citofono|lock)\b/.test(n);});}
    suggestedEnergyTotals(){
      const applied=[];
      for(const mode of energyModes){
        if(!['giorno','settimana','mese','anno'].includes(mode.key))continue;
        for(const [key,label,kind] of mode.totals){
          if(this.model[key])continue;
          const assigned=new Set(energyModes.flatMap(m=>m.totals.map(([k])=>this.model[k])).filter(Boolean));
          const devices=new Set(energyModes.flatMap(m=>sensorList(this.model[m.devices])));
          const matches=this.energyCandidates(mode.key,kind).filter(x=>x.suggested&&!assigned.has(x.id)&&!devices.has(x.id)&&Object.values(periodPatterns).filter(p=>p.test(normalize(x.id+' '+this.display(x.id)))).length===1);
          if(matches.length===1){this.model[key]=matches[0].id;applied.push(key);}
        }
      }
      return applied;
    }
    renderFeatures(main){
      const f=this.model.features;
      main.append(create('p',this.t('Scegli i centri da aggiungere alla Home. Puoi configurarli anche in seguito.')));
      const checks=create('div');checks.className='features';
      for(const [key,label] of [['air',this.t('Qualità dell’aria')],['energy',this.t('Energia')],['floorplan',this.t('Planimetria')],['battery',this.t('Centro batterie')],['robot',this.t('Robot aspirapolvere')],['security',this.t('Sicurezza')],['intercom',this.t('Citofono')]]){
        checks.append(this.check(label,f[key],v=>{f[key]=v;if(v)this.suggestFeature(key);this.render();}));
      }
      main.append(checks);
      if(f.floorplan){
        const section=create('section');section.className='room-panel spaced';
        section.append(create('h3',this.t('Planimetria')));
        if(this.manage&&this.floorplanManaged===false)section.append(create('p',tr(this,'Modifica la planimetria esistente direttamente dalla card Home.')));
        else{
          const editor=create('ar-glass-universal-floorplan-editor');
          const model=prepareModel(this.targetModel());
          editor.roomOptions=model.rooms.filter(r=>r.selected&&r.name.trim()).map(r=>({path:r.pagePath,name:r.name,temperature:r.temperature||''}));
          editor.hass=this.h;editor.setConfig(this.model.floorplan||{image:'',markers:[]});
          editor.addEventListener('config-changed',e=>{e.stopPropagation();this.model.floorplan=floorplanFields(e.detail.config);});
          section.append(editor);
        }
        main.append(section);
      }
      if(f.air){const airFields=create('div');airFields.className='fields spaced';
        for(const [k,label] of [['air',this.t('Qualità dell’aria')],['humidity',this.t('Umidità')],['pm','PM2.5'],['tvoc','TVOC']])airFields.append(this.entityField(label,this.model[k],v=>this.model[k]=v,id=>id===this.model[k]||globalThis.ARGlassAir.matches(id,this.h?.states?.[id],k)));
        main.append(create('h3',this.t('Qualità dell’aria')),airFields);
      }
      if(f.security)main.append(this.entityField(this.t('Allarme'),this.model.alarm,v=>this.model.alarm=v,id=>domain(id)==='alarm_control_panel'));
      if(f.intercom){const intercom=create('div');intercom.className='fields spaced';const dingIds=new Set(this.intercomCandidates('ding',this.intercomShowAll)),doorIds=new Set(this.intercomCandidates('door',this.intercomShowAll));
        intercom.append(this.entityField(this.t('Sensore chiamata'),this.model.intercomDing,v=>this.model.intercomDing=v,id=>id===this.model.intercomDing||dingIds.has(id)),
          this.entityField(this.t('Pulsante apertura portone'),this.model.intercomDoor,v=>this.model.intercomDoor=v,id=>id===this.model.intercomDoor||doorIds.has(id)),
          this.field(this.t('Nome stream go2rtc (audio facoltativo)'),this.model.intercomStream,v=>this.model.intercomStream=v));
        main.append(create('h3',this.t('Citofono')),create('p',this.t('Seleziona esplicitamente il pulsante di apertura. L’audio richiede uno stream go2rtc e WebRTC Camera compatibile.')),intercom,this.check(this.t('Mostra altri eventi e pulsanti'),this.intercomShowAll,v=>{this.intercomShowAll=v;this.render();}));
      }
      if(f.robot)this.renderRobot(main);
      if(this.quick){
        main.append(create('p',this.t('I dettagli dei centri sono facoltativi: puoi configurarli dopo la creazione.')));
        if(f.energy){
          const box=create('section');box.className='room-panel spaced';
          const assigned=energyModes.flatMap(m=>m.totals).filter(([key])=>this.model[key]);
          box.append(create('h3',this.t('Riepilogo energia')),create('p',this.t('Sensori totali associati: {n}',{n:assigned.length})));
          for(const [key,label] of assigned)box.append(create('p',this.t(label)+' · '+this.display(this.model[key])));
          if(!assigned.length)box.append(create('p',this.t('Energia: nessun sensore totale selezionato. Configuralo ora o più avanti.')));
          box.append(this.button(this.t('Usa i suggerimenti per i totali'),()=>{this.suggestedEnergyTotals();this.status(this.t('Sono stati proposti solo i totali con un unico candidato. Verifica le selezioni.'));this.render();}));main.append(box);
        }
        if(f.air||f.energy||f.security){main.append(this.button(this.t(this.featureDetails?'Nascondi dettagli':'Personalizza le funzioni'),()=>{this.featureDetails=!this.featureDetails;this.render();}));if(!this.featureDetails)return;}
      }
      if(f.energy)this.renderEnergy(main);
    }
    renderReview(main){
      let cfg;
      try{cfg=managedConfig(this.targetModel(),this.h?.states||{},this.manage?this.baseline:undefined);}catch(e){main.append(create('p',e.message));return;}
      const summary=create('div');summary.className='summary';
      summary.append(create('h3',this.model.name),create('p','URL: /'+this.targetModel().path),create('p',this.t('{n} sottopagine',{n:cfg.views.length-1})));
      const selectedRooms=this.model.rooms.filter(r=>r.selected&&r.name.trim());
      for(const room of selectedRooms)summary.append(create('div',room.name+' · '+this.t('{n} dispositivi',{n:room.entities.length})));
      if(!selectedRooms.some(room=>room.entities.length||room.temperature||room.humidity)){
        summary.append(create('p',this.t('Nessuna entità associata alle stanze. Torna a Stanze per aggiungere i dispositivi.')));
      }
      if(this.model.features.energy&&!energyModes.some(m=>m.totals.some(([key])=>this.model[key])))summary.append(create('p',this.t('Energia: nessun sensore totale selezionato. Configuralo ora o più avanti.')));
      if(this.manage){this.renderManagedReview(main,summary,cfg);return;}
      const useCurrent=this.model.destination==='current';
      main.append(summary,create('p',useCurrent?this.t('La procedura guidata verrà sostituita dalle pagine della Smart Home in questa dashboard.'):this.t('Verrà creata una nuova dashboard.')));
      const b=this.button(useCurrent?this.t('Completa configurazione'):this.t('Crea nuova dashboard'),()=>useCurrent?this.replaceWizard(cfg,b):this.createDashboard(cfg,b),true);b.disabled=!!this.busy||this.h?.user?.is_admin!==true;
      if(this.h?.user?.is_admin!==true)main.append(create('p',this.t('Per creare la dashboard è necessario un utente amministratore.')));
      const tools=create('div');tools.className='actions';
      const json=JSON.stringify(cfg,null,2);
      const copy=this.button(this.t('Copia configurazione'),async()=>{try{await navigator.clipboard.writeText(json);this.status(this.t('Configurazione copiata. Incollala nell’editor grezzo della dashboard di destinazione.'));}catch{this.status(this.t('Seleziona e copia il testo nel campo sottostante.'));area.hidden=false;area.select();}});
      const show=this.button(this.t('Mostra configurazione'),()=>{area.hidden=!area.hidden;});
      const area=create('textarea');area.value=json;area.readOnly=true;area.hidden=true;
      tools.append(b,copy,show);main.append(tools,area);
    }
    async runDiagnostics(){
      if(this.diagnosticBusy||!this.manage||!this.currentPath||this.h?.user?.is_admin!==true)return;
      this.diagnosticBusy=true;this.diagnosticError=false;this.render();
      try{
        const config=await this.currentConfig(this.currentPath);
        this.diagnosticResult=Manager.audit(config,this.h.states||{},this.currentPath,type=>!!customElements.get(type));
      }catch{this.diagnosticResult=null;this.diagnosticError=true;}
      finally{this.diagnosticBusy=false;this.render();}
    }
    renderDiagnostics(main){
      const section=create('section');section.className='diagnostics room-panel spaced';
      section.append(create('h3',this.t('Diagnostica dashboard')),create('p',this.t('Controllo in sola lettura della configurazione salvata e delle entità visibili. Non invia comandi.')));
      const run=this.button(this.t(this.diagnosticBusy?'Analisi in corso…':'Verifica dashboard salvata'),()=>this.runDiagnostics());run.disabled=!!this.diagnosticBusy;section.append(run);
      if(this.diagnosticError)section.append(create('p',this.t('Verifica non riuscita. Riprova.')));
      if(this.diagnosticResult){
        const {counts,issues}=this.diagnosticResult,labels={missing:'Entità assente dagli stati',unavailable:'Entità non disponibile',unknown:'Stato sconosciuto',card:'Card AR non registrata',navigation:'Collegamento interno non valido',configuration:'Configurazione da completare'};
        const stats=create('div');stats.className='diagnostic-grid';
        for(const [key,label] of [['views','Pagine'],['cards','Card AR'],['entities','Entità associate'],['available','Entità disponibili'],...Object.entries(labels)]){
          const tile=create('div');tile.className='diagnostic-stat';
          if(labels[key]&&counts[key]>0)tile.className+=' diagnostic-warning';
          tile.append(create('strong',String(counts[key])),create('span',this.t(label)));stats.append(tile);
        }
        section.append(stats,create('p',this.t('Esito riferito alla dashboard salvata, non alle modifiche in bozza.')));
        if(!issues.length)section.append(create('p',this.t('Nessun problema rilevato nei controlli eseguiti.')));
        for(const [key,label] of Object.entries(labels)){
          const list=issues.filter(x=>x.kind===key);if(!list.length)continue;
          const details=create('details');details.className='diagnostic-list';
          details.append(create('summary',this.t(label)+' · '+list.length));
          for(const issue of list)details.append(create('p',issue.view+' — '+(key==='configuration'?this.t(issue.detail):issue.detail)));
          section.append(details);
        }
        const payload=JSON.stringify({format:'ar-glass-dashboard-diagnostics',version:1,counts},null,2);
        const area=create('textarea');area.value=payload;area.readOnly=true;area.hidden=true;
        const copy=this.button(this.t('Copia riepilogo anonimo'),async()=>{try{await navigator.clipboard.writeText(payload);this.status(this.t('Riepilogo copiato.'));}catch{area.hidden=false;area.select();}});
        section.append(create('p',this.t('Il riepilogo contiene solo conteggi, senza nomi, ID o indirizzi.')),copy,area);
      }
      main.append(section);
    }
    renderBackup(main){
      if(!this.loadedConfig)return;
      const area=create('textarea');area.value=JSON.stringify(this.loadedConfig,null,2);area.readOnly=true;area.hidden=true;
      const actions=create('div');actions.className='actions';
      actions.append(this.button(this.t('Copia backup attuale'),async()=>{try{await navigator.clipboard.writeText(area.value);this.status(this.t('Configurazione copiata. Incollala nell’editor grezzo della dashboard di destinazione.'));}catch{area.hidden=false;area.select();}}));
      actions.append(this.button(this.t('Scarica backup attuale'),()=>{try{const url=URL.createObjectURL(new Blob([area.value],{type:'application/json'}));const a=create('a');a.href=url;a.download=this.currentPath+'-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}catch{area.hidden=false;area.select();}}));
      main.append(create('p',this.t('Prima di salvare conserva il backup della dashboard.')),actions,area);
    }
    renderManagedReview(main,summary,proposed){
      main.append(summary,create('p',this.t('Le modifiche manuali non in conflitto e le pagine aggiuntive vengono conservate.')));
      this.renderBackup(main);
      try{const card=Manager.settingsCard(proposed);Manager.plan(this.baseline,this.loadedConfig,proposed,card);}
      catch(e){main.append(create('p',this.t('Modifica non applicata: conflitto con una personalizzazione esistente.')+' '+e.message));return;}
      const b=this.button(this.t('Salva modifiche'),()=>this.saveManaged(proposed,b),true);b.disabled=!!this.busy||this.h?.user?.is_admin!==true;
      main.append(b);
    }
    async saveManaged(proposed,button){
      if(!this.manage||!this.currentPath||!this.loadedConfig||this.busy||this.h?.user?.is_admin!==true)return;
      if(location.pathname.split('/').filter(Boolean)[0]!==this.currentPath)return;
      if(!window.confirm(this.t('Confermi il salvataggio delle modifiche a questa dashboard? Le stanze e funzioni rimosse dalla selezione possono essere rimosse dalla dashboard.')))return;
      this.busy=true;button.disabled=true;
      try{
        const latest=await this.currentConfig(this.currentPath);
        if(!Manager.equal(latest,this.loadedConfig)){this.status(this.t('La dashboard è cambiata nel frattempo. Ricarica la pagina prima di riprovare.'));return;}
        const card=Manager.settingsCard(proposed),config=Manager.plan(this.baseline,latest,proposed,card);
        await this.h.callWS({type:'lovelace/config/save',url_path:this.currentPath,config});
        this.status(this.t('Configurazione salvata.'));location.assign('/'+this.currentPath+'/home');
      }catch(e){this.status(this.t('Salvataggio non riuscito. La configurazione è disponibile da copiare.')+' '+(e.message||''));}
      finally{this.busy=false;button.disabled=false;}
    }
    async replaceWizard(config,button){
      if(this.busy||!this.currentPath||this.h?.user?.is_admin!==true)return;
      const path=this.currentPath;
      if(this.model.destination!=='current'||location.pathname.split('/').filter(Boolean)[0]!==path)return;
      if(!window.confirm(this.t('Sostituire la scheda di configurazione nella dashboard /{path}?',{path})))return;
      this.busy=true;button.disabled=true;
      this.status(this.t('Salvataggio della dashboard…'));
      try{
        const before=await this.currentConfig(path);
        if(!wizardOnly(before))throw Error(this.t('La dashboard contiene altre card o pagine. Scegli “Crea una nuova dashboard” per conservarle.'));
        await this.h.callWS({type:'lovelace/config/save',url_path:path,config});
        this.status(this.t('Dashboard configurata.'));
        location.assign('/'+path+'/home');
      }catch(e){this.status(e.message||this.t('Salvataggio non riuscito. La configurazione è disponibile da copiare.'));}
      finally{this.busy=false;button.disabled=false;}
    }
    async createDashboard(config,button){
      if(this.busy||this.h?.user?.is_admin!==true)return;
      this.busy=true;button.disabled=true;const path=this.model.path,title=this.model.name.trim();
      this.status(this.t('Creazione della dashboard…'));
      try{
        const list=await this.h.callWS({type:'lovelace/dashboards/list'});
        if(list.some(d=>d.url_path===path))throw Error(this.t('URL già utilizzato. Torna al primo passaggio e scegli un altro URL.'));
        await this.h.callWS({type:'lovelace/dashboards/create',url_path:path,title,icon:'mdi:home-automation',show_in_sidebar:true,require_admin:false,mode:'storage'});
        try{await this.h.callWS({type:'lovelace/config/save',url_path:path,config});}
        catch(e){throw Error(this.t('Dashboard creata, ma il salvataggio non è riuscito. Usa “Copia configurazione” e incolla il contenuto nella nuova dashboard. ')+(e.message||''));}
        this.status(this.t('Dashboard creata. Puoi aprirla dalla barra laterale.'));
        const link=create('a',this.t('Apri ')+title);link.href='/'+path+'/home';link.className='spaced';this.element('main').append(link);
      }catch(e){this.status(e.message||this.t('Creazione non riuscita. Puoi usare la configurazione da copiare.'));}
      finally{this.busy=false;button.disabled=false;}
    }
  }
  if(!customElements.get(TAG))customElements.define(TAG,Setup);
  (window.customCards||=[]).push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Configurazione guidata");},get description(){return tr(null,"Crea la tua dashboard con stanze e dispositivi.");}});
})();
(() => {
const tr=globalThis.ARGlassI18n.t;

  const TAG = 'ar-glass-universal-switch';
  const valid = id => typeof id === 'string' && /^(switch|input_boolean)\.[a-z0-9_]+$/.test(id);
  class ARGlassSwitch extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML = `
        <style>
          :host {display:block; height:100%; min-width:0; color:#f1f5f9;}
          ha-card {box-sizing:border-box; width:100%; height:100%; min-height:82px;
            padding:12px; display:flex; align-items:center; gap:10px;
            background:linear-gradient(145deg,#293d51e8,#182638e8);
            border:1px solid #dbeafe35; border-radius:20px;
            box-shadow:0 4px 14px #0003,inset 0 1px 0 #ffffff12;
            backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px); color:#f1f5f9;}
          ha-card.on {background:linear-gradient(145deg,#29594fe8,#17313be8);}
          ha-card.offline {opacity:.78;}
          .symbol {display:grid; place-items:center; flex:0 0 32px; width:32px; height:32px;
            background:#ffffff0d; border-radius:12px; color:#93b5cf;}
          .on .symbol {color:#6ee7b7; background:#6ee7b71a;}
          ha-icon {--mdc-icon-size:24px; width:24px; height:24px;}
          .text {flex:1; min-width:0;}
          .name {font-size:14px; font-weight:650; line-height:1.25; overflow-wrap:anywhere;}
          .status {font-size:12px; color:#bacbdb; margin-top:4px; line-height:1.3; overflow-wrap:anywhere;}
          .on .status {color:#a7f3d0;}
          .toggle {appearance:none; box-sizing:border-box; border:1px solid #ffffff25;
            background:#53667b; border-radius:999px; width:46px; height:28px; padding:3px;
            display:flex; align-items:center; justify-content:flex-start; flex:0 0 46px; cursor:pointer;}
          .toggle.on {background:#16a34a; justify-content:flex-end;}
          .knob {width:20px; height:20px; border-radius:50%; background:#fff; box-shadow:0 2px 6px #0004;}
          .toggle:disabled {opacity:.55; cursor:default;}
          .toggle:focus-visible {outline:2px solid #7dd3fc; outline-offset:3px;}
          @media(max-width:420px) {ha-card{gap:7px;padding:10px;}.symbol{flex-basis:26px;width:26px;}.name{font-size:13px;}}
        </style>
        <ha-card><div class="symbol"><ha-icon></ha-icon></div><div class="text"><div class="name"></div><div class="status" aria-live="polite"></div></div><button class="toggle" type="button" role="switch" aria-checked="false"><span class="knob"></span></button></ha-card>`;
      this._card = this.shadowRoot.querySelector('ha-card');
      this._button = this.shadowRoot.querySelector('button');
      this._button.addEventListener('click', e => { e.stopPropagation(); this._toggle(); });
    }
    setConfig(config) {
      if (config.entity && !valid(config.entity)) throw new Error(tr(this,"Seleziona un interruttore o un input booleano."));
      this._config = {...config}; this._error = ''; this._render();
    }
    set hass(hass) { this._hass = hass;;globalThis.ARGlassI18n.sync(this); this._render(); }
    set preview(value) { this._preview = !!value; this._render(); }
    get preview() { return this._preview; }
    getCardSize() { return 2; }
    getGridOptions() { return {columns:6, rows:2, min_columns:6, max_columns:12, min_rows:2, max_rows:3}; }
    static getStubConfig(hass, entities, fallback) {
      const safe = id => valid(id) && !/server|network|rete/i.test(id);
      const id = [...(entities || []), ...(fallback || [])].find(safe);
      return {entity:id || '', confirm:false};
    }
    static getConfigForm() {
      return {schema:[
        {name:'entity', required:true, selector:{entity:{domain:['switch','input_boolean']}}},
        {name:'name', selector:{text:{}}},
        {name:'icon', selector:{icon:{}}},
        {name:'confirm', selector:{boolean:{}}}
      ], computeLabel: field => ({entity:tr(this,"Entità"),name:tr(this,"Nome visualizzato"),icon:tr(this,"Icona"),confirm:tr(this,"Richiedi conferma prima del comando")})[field.name],
      computeHelper: field => field.name === 'confirm' ? tr(this,"Richiede una conferma prima di azionare il dispositivo.") : undefined};
    }
    _render() {
      if (!this._config || !this._card) return;
      const id = this._config.entity;
      const s = this._hass?.states?.[id];
      const on = s?.state === 'on', off = s?.state === 'off';
      const available = on || off;
      const name = this._config.name || s?.attributes?.friendly_name || id || tr(this,"Seleziona entità");
      this._card.classList.toggle('on', on);
      this._card.classList.toggle('offline', !available);
      this.shadowRoot.querySelector('ha-icon').setAttribute('icon', this._config.icon || s?.attributes?.icon || 'mdi:power-socket-eu');
      this.shadowRoot.querySelector('.name').textContent = name;
      this.shadowRoot.querySelector('.status').textContent = this._error || (this._busy ? tr(this,"Comando in corso…") : !id ? tr(this,"Configura la scheda") : on ? tr(this,"Acceso") : off ? tr(this,"Spento") : tr(this,"Non disponibile"));
      this._button.classList.toggle('on', on);
      this._button.disabled = !available || !!this._busy || !!this._preview;
      this._button.setAttribute('aria-checked', String(on));
      this._button.setAttribute('aria-label', (on ? tr(this,"Spegni ") : tr(this,"Accendi ")) + name);
    }
    async _toggle() {
      const id = this._config?.entity;
      const state = this._hass?.states?.[id]?.state;
      if (this._preview || this._busy || !valid(id) || !['on','off'].includes(state)) return;
      const protectedDevice = /server/i.test(id);
      if (protectedDevice || this._config.confirm) {
        const warning = protectedDevice && state === 'on' ? tr(this,"Attenzione: potresti interrompere Home Assistant o la connessione del server. Arresta Debian correttamente prima di togliere corrente. Continuare?") : tr(this,"Confermi il comando?");
        if (!window.confirm(warning)) return;
      }
      this._busy = true; this._error = ''; this._render();
      try { await this._hass.callService(id.split('.')[0], state === 'on' ? 'turn_off' : 'turn_on', {entity_id:id}); }
      catch (err) { this._error = tr(this,"Comando non riuscito"); console.warn('[AR Glass]', err); }
      finally { this._busy = false; this._render(); }
    }
  }
  if (!customElements.get(TAG)) customElements.define(TAG, ARGlassSwitch);
  window.customCards = window.customCards || [];
  if (!window.customCards.some(card => card.type === TAG)) window.customCards.push({type:TAG, get name(){return "AR Glass Dashboard · "+tr(null,"Presa e interruttore");}, get description(){return tr(null,"Interruttore Glass con editor visuale e conferma opzionale.");}, preview:false});
})();
(() => {
  'use strict';
const tr=globalThis.ARGlassI18n.t;

  const TAG = 'ar-glass-universal-thermostat';
  const numeric = v => v !== null && v !== undefined && String(v).trim() !== '' && Number.isFinite(Number(v));
  const fmt = (n,scope) => numeric(n) ? Number(n).toLocaleString(globalThis.ARGlassI18n.locale(scope),{minimumFractionDigits:1,maximumFractionDigits:1}) : '—';
  const clamp = (n,l,h) => Math.min(h,Math.max(l,n));
  const tint = n => !numeric(n) ? '#94a3b8' : n<=16 ? '#60a5fa' : n<=19 ? '#67e8f9' : n<=21.5 ? '#facc75' : n<=24 ? '#fb923c' : '#f87171';
  const near = (a,b) => numeric(a)&&numeric(b)&&Math.abs(Number(a)-Number(b))<0.01;
  const climateId = id => typeof id==='string' && /^climate\.[a-z0-9_]+$/.test(id);
  class ARGlassThermostat extends HTMLElement {
    constructor(){
      super(); this.attachShadow({mode:'open'});
      this._draft=null; this._review=null; this._dragging=false; this._scale=null; this._pending=null; this._message=''; this._busy=false; this._serial=0;
      this.shadowRoot.innerHTML=`
        <style>
          :host{display:block;min-width:0;color:#f1f5f9;--accent:#facc75;}
          ha-card{box-sizing:border-box;width:100%;height:auto;min-width:0;padding:16px 16px 12px;border:1px solid #dbeafe30;border-radius:22px;background:linear-gradient(145deg,#293f56e8,#142336ee);box-shadow:0 6px 18px #0003,inset 0 1px 0 #ffffff12;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#f1f5f9;}
          .head{display:flex;align-items:center;gap:8px;min-width:0;}
          .head ha-icon{color:var(--accent);--mdc-icon-size:21px;flex:none;}
          .name{font-weight:650;font-size:15px;flex:1;min-width:0;overflow-wrap:anywhere;}
          .ambient{font-size:12px;color:#c5d5e5;text-align:right;white-space:nowrap;}
          .dial{position:relative;width:min(100%,210px);aspect-ratio:1/1;margin:7px auto -6px;}
          svg{display:block;width:100%;height:100%;overflow:visible;}
          .progress{stroke:var(--accent);transition:stroke .14s,stroke-dasharray .12s;}
          .dialtext{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:3px;pointer-events:none;padding-bottom:7px;}
          .target{font-size:clamp(29px,7vw,43px);font-weight:650;line-height:1.12;letter-spacing:-1.6px;font-variant-numeric:tabular-nums;}
          .subtitle{font-size:11px;color:#d4deeb;}
          .mode{font-size:10px;font-weight:650;letter-spacing:.7px;color:var(--accent);margin-top:5px;text-align:center;}
          .range{display:block;appearance:none;-webkit-appearance:none;width:100%;height:38px;margin:0;background:transparent;cursor:pointer;touch-action:pan-y;box-sizing:border-box;accent-color:var(--accent);}
          .range::-webkit-slider-runnable-track{height:8px;background:linear-gradient(90deg,#60a5fa,#67e8f9,#facc75,#fb923c,#f87171);border-radius:20px;}
          .range::-moz-range-track{height:8px;background:linear-gradient(90deg,#60a5fa,#67e8f9,#facc75,#fb923c,#f87171);border-radius:20px;}
          .range::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;background:var(--accent);border:3px solid #fff;width:26px;height:26px;border-radius:50%;margin-top:-9px;box-shadow:0 2px 8px #0007;}
          .range::-moz-range-thumb{background:var(--accent);border:3px solid #fff;width:20px;height:20px;border-radius:50%;box-shadow:0 2px 8px #0007;}
          .range:disabled{opacity:.42;cursor:default;}.range:focus-visible{outline:2px solid #7dd3fc;outline-offset:3px;border-radius:10px;}
          .controls{display:grid;grid-template-columns:42px minmax(0,1fr) 42px;gap:8px;align-items:center;margin-top:3px;}
          .step{box-sizing:border-box;width:42px;height:42px;padding:0;display:grid;place-items:center;border:1px solid #dbeafe40;border-radius:50%;background:#ffffff12;color:#f1f5f9;font:500 27px/1 system-ui;cursor:pointer;touch-action:manipulation;}
          .step:active{background:#ffffff28;}.step:disabled{opacity:.35;cursor:default;}.step:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px;}
          .review{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px;}.review[hidden]{display:none;}
          .review button{border:1px solid #dbeafe40;border-radius:12px;background:#ffffff12;color:#f1f5f9;padding:9px 13px;font:600 12px system-ui;cursor:pointer;}.review .apply{background:#854d25;border-color:#fdba74;}.review button:disabled{opacity:.4;}
          .limits{display:flex;justify-content:space-between;font-size:11px;color:#b9cadc;}
          .status{min-height:30px;font-size:11px;line-height:1.4;margin-top:8px;color:#c5d5e5;text-align:center;overflow-wrap:anywhere;}.status.wait{color:#fcd38b;}.status.error{color:#fda4af;}
        </style>
        <ha-card>
          <div class="head"><ha-icon icon="mdi:thermometer"></ha-icon><div class="name"></div><div class="ambient"></div></div>
          <div class="dial"><svg viewBox="0 0 190 190" aria-hidden="true"><circle cx="95" cy="95" r="77" pathLength="100" transform="rotate(135 95 95)" stroke="#ffffff20" stroke-width="12" stroke-linecap="round" stroke-dasharray="75 100" fill="none"/><circle class="progress" cx="95" cy="95" r="77" pathLength="100" transform="rotate(135 95 95)" stroke-width="12" stroke-linecap="round" stroke-dasharray="0 100" fill="none"/></svg><div class="dialtext"><div class="target">—</div><div class="subtitle" data-ar-text="Temperatura desiderata">Temperatura desiderata</div><div class="mode"></div></div></div>
          <div class="controls"><button type="button" class="step minus" aria-label="Diminuisci temperatura" data-ar-aria-label="Diminuisci temperatura" disabled>−</button><input class="range" type="range" aria-label="Temperatura desiderata" data-ar-aria-label="Temperatura desiderata" disabled><button type="button" class="step plus" aria-label="Aumenta temperatura" data-ar-aria-label="Aumenta temperatura" disabled>+</button></div><div class="limits"><span class="min">—</span><span class="max">—</span></div><div class="status" role="status" aria-live="polite"></div><div class="review" hidden><button type="button" class="cancel" data-ar-text="Annulla">Annulla</button><button type="button" class="apply" data-ar-text="Conferma">Conferma</button></div>
        </ha-card>`;
      const q = s=>this.shadowRoot.querySelector(s);
      this._els={name:q('.name'),ambient:q('.ambient'),target:q('.target'),mode:q('.mode'),progress:q('.progress'),range:q('.range'),minus:q('.minus'),plus:q('.plus'),min:q('.min'),max:q('.max'),status:q('.status'),review:q('.review'),apply:q('.apply'),cancel:q('.cancel')};
      this._stepTimer=null;
      for(const [button,direction] of [[this._els.minus,-1],[this._els.plus,1]]){
        button.addEventListener('click',e=>{e.stopPropagation();this._nudge(direction);});
      }
      const r=this._els.range;
      this._els.apply.addEventListener('click',e=>{e.stopPropagation();const v=this._review;this._review=null;if(numeric(v))this._commit(v,true);else this._render();});
      this._els.cancel.addEventListener('click',e=>{e.stopPropagation();this._review=null;this._message='';this._render();});
      r.addEventListener('input',e=>{
        e.stopPropagation();if(r.disabled||!this._scale)return;
        const tick=Number(r.value),scale=this._scale;
        if(!Number.isInteger(tick)||tick<0||tick>scale.count)return;
        this._cancelStep();this._review=null;this._dragging=true;
        this._draft=Number((scale.lo+tick*scale.step).toFixed(3));this._message='';this._render();
      });
      r.addEventListener('change',e=>{
        e.stopPropagation();if(!this._dragging)return;
        const value=this._draft;this._dragging=false;this._draft=null;
        if(!r.disabled&&numeric(value))this._commit(value);else this._render();
      });
      const cancelDrag=()=>{if(this._dragging){this._dragging=false;this._draft=null;this._render();}};
      r.addEventListener('pointercancel',cancelDrag);r.addEventListener('blur',cancelDrag);
    }
    setConfig(c){
      if(c.entity && !climateId(c.entity))throw new Error(tr(this,"Seleziona una termovalvola climate."));
      if(c.room_sensor && !/^sensor\.[a-z0-9_]+$/.test(c.room_sensor))throw new Error(tr(this,"Seleziona un sensore di temperatura."));
      if(this._config?.entity!==c.entity){this._cancelStep();this._review=null;this._dragging=false;this._scale=null;this._serial++;clearTimeout(this._timer);this._pending=null;this._draft=null;this._busy=false;this._message='';}
      this._config={...c};this._render();
    }
    set hass(h){this._hass=h;;globalThis.ARGlassI18n.sync(this);this._render();}
    set preview(v){this._preview=!!v;this._render();} get preview(){return this._preview;}
    getCardSize(){return 5;}
    getGridOptions(){return {columns:12,rows:'auto',min_columns:6,max_columns:12};}
    static getStubConfig(hass,entities=[],fallback=[]){
      const ids=[...(entities||[]),...(fallback||[]),...Object.keys(hass?.states||{})];
      return {entity:ids.find(climateId)||'',name:tr(hass,"Riscaldamento")};
    }
    static getConfigForm(){return {schema:[
      {name:'entity',required:true,selector:{entity:{domain:'climate'}}},
      {name:'temperature_step',selector:{number:{min:0.1,max:5,step:0.1,mode:'box'}}},{name:'room_sensor',selector:{entity:{domain:'sensor',device_class:'temperature'}}},
      {name:'name',selector:{text:{}}}
    ],computeLabel:f=>({entity:tr(this,"Termovalvola"),room_sensor:tr(this,"Sensore temperatura ambiente"),name:tr(this,"Nome visualizzato")})[f.name],computeHelper:f=>f.name==='room_sensor'?tr(this,"Scegli un sensore ambiente indipendente dalla valvola."):undefined};}
    _state(){
      const e=this._hass?.states?.[this._config?.entity],a=e?.attributes||{};
      const target=numeric(a.temperature)?Number(a.temperature):null;
      const step=numeric(this._config?.temperature_step)&&Number(this._config.temperature_step)>0?Number(this._config.temperature_step):(numeric(a.target_temp_step)&&Number(a.target_temp_step)>0?Number(a.target_temp_step):0.5);
      const lo=numeric(a.min_temp)?Number(a.min_temp):null, hi=numeric(a.max_temp)?Number(a.max_temp):null;
      const ok=!!e&&!['unknown','unavailable'].includes(e.state)&&target!==null&&lo!==null&&hi!==null&&hi>lo&&step>0&&step<=hi-lo;
      return {e,a,target,step,lo,hi,ok};
    }
    _cancelStep(){clearTimeout(this._stepTimer);this._stepTimer=null;}
    _nudge(direction){
      const s=this._state();if(this._preview||!s.ok||this._busy)return;
      const current=this._draft??this._review??this._pending?.target??s.target;
      const tick=clamp(Math.round((current-s.lo)/s.step)+direction,0,Math.floor((s.hi-s.lo)/s.step+1e-8));
      const next=Number((s.lo+tick*s.step).toFixed(3));
      if(near(next,current))return;
      this._cancelStep();this._review=null;this._dragging=false;this._draft=next;this._message='';
      this._stepTimer=setTimeout(()=>{this._stepTimer=null;const value=this._draft;this._draft=null;if(numeric(value))this._commit(value);else this._render();},350);
      this._render();
    }
    _commit(value,approved=false){
      const s=this._state();if(this._preview||!s.ok||this._busy){this._render();return;}
      if(!numeric(value)||Number(value)<s.lo-0.001||Number(value)>s.hi+0.001){this._message=tr(this,"Valore non valido: nessun comando inviato.");this._render();return;}
      const target=Number((s.lo+Math.round((Number(value)-s.lo)/s.step)*s.step).toFixed(3));
      if(target<s.lo-0.001||target>s.hi+0.001||!near(target,value)){this._message=tr(this,"Incremento non valido: nessun comando inviato.");this._render();return;}
      // Large changes and upward moves to maximum require an explicit separate click.
      if(!approved&&(Math.abs(target-s.target)>2.001||(target>s.target&&target>=s.hi-0.01))){this._review=target;this._message='';this._render();return;}
      this._review=null;
      if(this._pending&&near(target,this._pending.target)){this._render();return;}
      if(!this._pending&&near(target,s.target)){this._render();return;}
      const token=++this._serial;
      clearTimeout(this._timer);this._pending={target,token};this._message='';this._busy=true;this._render();
      this._timer=setTimeout(()=>{if(this._pending?.token===token){this._pending=null;this._busy=false;this._serial++;this._message=tr(this,"Valore non confermato da Home Assistant. Riprova o verifica Yubii.");this._render();}},45000);
      let request;
      try{request=this._hass.callService('climate','set_temperature',{entity_id:this._config.entity,temperature:target});}
      catch(err){request=Promise.reject(err);}
      Promise.resolve(request).then(()=>{
        if(this._serial!==token)return;this._busy=false;this._render();
      }).catch(()=>{
        if(this._serial!==token)return;this._busy=false;clearTimeout(this._timer);this._pending=null;this._message=tr(this,"Comando non riuscito. Riprova.");this._render();
      });
    }
    _render(){
      if(!this._config||!this._els)return;
      const s=this._state(),el=this._els;
      if(this._pending&&!this._busy&&s.ok&&near(s.target,this._pending.target)){
        clearTimeout(this._timer);this._pending=null;this._message='';
      }
      const val=this._draft??this._review??this._pending?.target??s.target;
      const color=tint(val);this.style.setProperty('--accent',color);
      const ambient=this._hass?.states?.[this._config.room_sensor];
      el.name.textContent=this._config.name||s.a.friendly_name||tr(this,"Riscaldamento");
      el.ambient.textContent=tr(this,"Ambiente · ")+(numeric(ambient?.state)?fmt(ambient.state,this)+' °C':'—');
      el.target.textContent=numeric(val)?fmt(val,this)+'°':'—';
      el.mode.textContent=!s.ok?tr(this,"NON DISPONIBILE"):s.e.state==='off'?tr(this,"SPENTO"):s.a.hvac_action==='heating'?tr(this,"RISCALDAMENTO"):s.a.hvac_action==='idle'?tr(this,"IN ATTESA"):tr(this,"TERMOVALVOLA");
      const f=s.ok&&numeric(val)?clamp((val-s.lo)/(s.hi-s.lo),0,1):0;
      el.progress.setAttribute('stroke-dasharray',`${f*75} 100`);el.progress.style.visibility=f>0?'visible':'hidden';
      const r=el.range;r.disabled=!s.ok||this._preview||this._busy;
      if(s.ok&&!this._dragging){
        const count=Math.floor((s.hi-s.lo)/s.step+1e-8);
        const scale={lo:s.lo,hi:s.hi,step:s.step,count};
        if(!this._scale||['lo','hi','step','count'].some(k=>this._scale[k]!==scale[k])){
          r.min='0';r.max=String(count);r.step='1';this._scale=scale;
        }
        const tick=String(Math.round(clamp((val-s.lo)/s.step,0,count)));
        if(r.value!==tick)r.value=tick;
      }
      if(s.ok)r.setAttribute('aria-valuetext',fmt(val,this)+tr(this," gradi Celsius"));
      el.minus.disabled=r.disabled||(s.ok&&numeric(val)&&Number(val)<=s.lo);el.plus.disabled=r.disabled||(s.ok&&numeric(val)&&Number(val)>=s.hi);
      el.min.textContent=s.ok?fmt(s.lo,this)+'°':'—';el.max.textContent=s.ok?fmt(s.hi,this)+'°':'—';
      let msg='';let cls='status';
      if(this._preview){msg=tr(this,"Anteprima · comandi disabilitati");}
      else if(this._draft!==null){msg=(this._stepTimer!==null?tr(this,"Impostazione in corso · "):tr(this,"Rilascia per impostare · "))+fmt(s.target,this)+tr(this," °C attuali");cls+=' wait';}
      else if(this._review!==null){msg=tr(this,"Variazione ampia o temperatura massima: conferma ")+fmt(this._review,this)+tr(this," °C. Nessun nuovo comando inviato.");cls+=' wait';}
      else if(this._pending){msg=tr(this,"In attesa di conferma HA · ")+fmt(s.target,this)+tr(this," °C attuali");cls+=' wait';}
      else if(this._message){msg=this._message;cls+=' error';}
      else if(!s.ok){msg=tr(this,"Termovalvola o limiti non disponibili");cls+=' error';}
      else{msg=tr(this,"Confermato da HA · passo ")+fmt(s.step,this)+' °C';}
      el.review.hidden=this._review===null||this._preview;
      el.apply.disabled=!s.ok||this._busy||this._preview;
      el.apply.textContent=tr(this,"Conferma ")+fmt(this._review,this)+' °C';
      el.status.className=cls;el.status.textContent=msg;
    }
    disconnectedCallback(){this._cancelStep();clearTimeout(this._timer);this._serial++;this._busy=false;this._pending=null;this._draft=null;this._review=null;this._dragging=false;}
  }
  if(!customElements.get(TAG))customElements.define(TAG,ARGlassThermostat);
  window.customCards=window.customCards||[];
  if(!window.customCards.some(c=>c.type===TAG))window.customCards.push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Termostato circolare");},get description(){return tr(null,"Termovalvola con slider, pulsanti + e −, colori dinamici e sensore ambiente separato.");},preview:false});
})();
(() => {
const tr=globalThis.ARGlassI18n.t;

  const TAG = 'ar-glass-universal-vacuum';
  if (customElements.get(TAG)) return;

  const defaults = {
    name: 'Robot',
    entity: '',
    battery: '',
    water: '',
    map: '',
    filter: '',
    side_brush: '',
    main_brush: '',
    total_jobs: '',
    total_area: '',
    last_area: '',
    last_duration: ''
  };

  const optionalFields = [
    ['battery', 'sensor', 'Batteria'],
    ['work_mode', 'select', 'Modalita di pulizia (opzionale)'],
    ['water', 'select', 'Quantita acqua'],
    ['clean_count', 'number', 'Numero di passaggi'],
    ['mop_interval', 'number', 'Intervallo lavaggio mop (min)'],
    ['advanced', 'switch', 'Modalità avanzata'],
    ['preference', 'switch', 'Preferenze pulizia'],
    ['mop_mounted', 'binary_sensor', 'Mocio montato', 'Mop attached'],
    ['active_map', 'select', 'Mappa attiva', 'Active map'],
    ['map', 'image', 'Mappa'],
    ['filter', 'sensor', 'Filtro'],
    ['side_brush', 'sensor', 'Spazzola laterale'],
    ['main_brush', 'sensor', 'Spazzola principale'],
    ['total_jobs', 'sensor', 'Pulizie totali'],
    ['total_area', 'sensor', 'Superficie totale'],
    ['total_duration', 'sensor', 'Tempo totale', 'Total duration'],
    ['last_area', 'sensor', 'Ultima superficie'],
    ['last_duration', 'sensor', 'Ultima durata']
  ];
  const locale = globalThis.ARGlassI18n;
  const fieldLabel = (scope, [, , label, english]) =>
    english && locale.language(scope) !== 'it' ? english : tr(scope, label);

  /* AR_VACUUM_110 */
  const labels = {
    vacuum: 'Solo aspirazione',
    mop: 'Solo lavaggio',
    vacuum_and_mop: 'Aspirazione e lavaggio',
    mop_after_vacuum: 'Lavaggio dopo aspirazione',
    docked: 'In base',
    cleaning: 'Pulizia in corso',
    returning: 'Rientro alla base',
    paused: 'In pausa',
    idle: 'In attesa',
    error: 'Errore',
    unavailable: 'Non disponibile',
    unknown: 'Sconosciuto',
    quiet: 'Silenziosa',
    normal: 'Normale',
    max: 'Max',
    max_plus: 'Max+',
    low: 'Bassa',
    medium: 'Media',
    high: 'Alta',
    ultrahigh: 'Extra'
  };

  const escape = v => String(v ?? '').replace(
    /[&<>"']/g,
    c => ({
      '&':'&amp;', '<':'&lt;', '>':'&gt;',
      '"':'&quot;', "'":'&#39;'
    }[c])
  );

  // Only HA-hosted map images. Do not fetch arbitrary URLs or follow redirects.
  const localMap=raw=>{try{if(typeof raw!=='string'||!raw)return '';const u=new URL(raw,location.origin);return u.origin===location.origin&&!u.username&&!u.password&&/^\/(?:api\/(?:image_proxy|camera_proxy)|local)\//.test(u.pathname)?u.pathname+u.search:'';}catch{return '';}};
  class ARGlassVacuum extends HTMLElement {

    constructor() {
      super();
      this.attachShadow({mode:'open'});
      this.area = 'auto';
      this.selected = new Set();
      this.expanded = false;
      this.busy = false;
      this.message = '';
      this.zoneGeneration=0;
    }

    resetZone(){
      this.zoneGeneration++;this.zoneAbort?.abort();this.zoneAbort=null;
      if(this.zoneMap?.url)URL.revokeObjectURL(this.zoneMap.url);
      this.zoneMap=null;this.zoneRect=null;this.zoneDragging=false;this.zoneLoading=false;this.zoneChecking=false;
    }

    connectedCallback(){this.render();}
    disconnectedCallback(){this.resetZone();this.signature=null;}

    static getStubConfig() {
      return {...defaults};
    }

    static get options() {
      return optionalFields;
    }

    static optionLabel(scope, field) {
      return fieldLabel(scope, field);
    }

    static statusLabel(scope, state) {
      return Object.hasOwn(labels, state) ? tr(scope, labels[state]) : state || '—';
    }

    static batteryLabel(hass, config) {
      const states = hass?.states || {};
      const battery = states[config.battery];
      const robot = states[config.entity];
      const level = [battery?.state, robot?.attributes?.battery_level].find(value =>
        ['number', 'string'].includes(typeof value) && String(value).trim() !== '' &&
        Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= 100
      );
      return level === undefined ? '' : (Number(level) / 100).toLocaleString(locale.locale(hass), {
        style: 'percent', maximumFractionDigits: 1
      });
    }

    static getConfigForm() {
      const field = (name, domain) => ({
        name,
        selector: {entity:{filter:[{domain}]}}
      });

      return {
        schema: [
          {name:'name', selector:{text:{}}},
          field('entity','vacuum'),
          ...optionalFields.map(([name, domain]) => field(name, domain)),
          {name:'ecovacs_zones', selector:{boolean:{}}}
        ],
        computeLabel: ({name}) => {
          const option = optionalFields.find(([key]) => key === name);
          if (option) return fieldLabel(this, option);
          return tr(this, {
            name: 'Nome', entity: 'Robot aspirapolvere', ecovacs_zones: 'Zone Ecovacs (avanzato)'
          }[name] || name);
        }
      };
    }

    setConfig(config) {
      this.resetZone();
      this.c = {...config};
      if (!this.c.ecovacs_zones) this.area = "auto";
      this.selected.clear();
      this.signature = null;
      this.render();
    }

    set hass(hass) {
      this.h = hass;;globalThis.ARGlassI18n.sync(this);
      if (!this.c) return;

      const signature = this._arLocale+JSON.stringify(
        Object.values(this.c)
          .filter(v => typeof v === 'string')
          .map(v => hass.states[v])
      );

      if (this.zoneDragging) return;

      if (signature !== this.signature) {
        this.signature = signature;
        this.render();
      }
    }

    getCardSize() {
      return 6;
    }

    getGridOptions() {
      return {
        columns:12,
        min_columns:6,
        rows:'auto'
      };
    }

    state(key) {
      return this.h?.states?.[this.c?.[key]];
    }

    value(key) {
      const s = this.state(key);
      if (!s || ['unknown','unavailable'].includes(s.state))
        return tr(this,"N/D");
      return s.state;
    }

    async service(domain, action, data) {
      if (this.busy||!this.h?.callService||!this.c) return;
      const id=data?.entity_id,e=this.h.states?.[id],robot=this.state('entity');
      if(typeof id!=='string'||!id.startsWith(domain+'.')||!e||['unavailable','unknown'].includes(e.state))return;
      if(!robot||!/^vacuum\.[a-z0-9_]+$/.test(this.c.entity||'')||['unknown','unavailable'].includes(robot.state))return;
      if(domain==='vacuum'){
        const flags={start:8192,pause:4,stop:8,return_to_base:16,set_fan_speed:32,send_command:256};
        if(id!==this.c.entity||!Object.hasOwn(flags,action)||!(Number(e.attributes?.supported_features)&flags[action]))return;
        if(action==='set_fan_speed'&&!e.attributes?.fan_speed_list?.includes(data.fan_speed))return;
        if(action==='send_command'&&(!this.c.ecovacs_zones||!['custom_area','spot_area'].includes(data.command)))return;
      }else if(domain==='select'){
        if(action!=='select_option'||![this.c.water,this.c.work_mode,this.c.active_map].includes(id)||!e.attributes?.options?.includes(data.option))return;
      }else if(domain==='number'){
        if(action!=='set_value'||![this.c.clean_count,this.c.mop_interval].includes(id)||!Number.isFinite(data.value)||data.value<Number(e.attributes?.min)||data.value>Number(e.attributes?.max))return;
      }else if(domain==='switch'){
        if(!['turn_on','turn_off'].includes(action)||![this.c.advanced,this.c.preference].includes(id)||!['on','off'].includes(e.state))return;
      }else return;
      this.busy = true;
      this.message = '';
      this.render();

      try {
        await this.h.callService(domain,action,data);
        this.message = tr(this,"Comando inviato");
      } catch (e) {
        this.message = tr(this,"Errore: ") +
          (e.message || String(e));
      } finally {
        this.busy = false;
        this.render();
      }
    }

    vacuum(action,data={}) {
      return this.service('vacuum',action,{
        entity_id:this.c.entity,
        ...data
      });
    }


    /* AR_VACUUM_120 */

    async readZoneMap(signal) {
      const m = this.state('map');
      const url = localMap(m?.attributes?.entity_picture);

      if (!url) throw new Error(tr(this,"Mappa non disponibile"));

      const response = await fetch(url, {
        cache: 'no-store',credentials:'same-origin',redirect:'error',signal
      });

      if (!response.ok)
        throw new Error(tr(this,"Mappa HTTP ") + response.status);

      const limit=8*1024*1024;
      if(Number(response.headers?.get('content-length'))>limit)throw new Error(tr(this,"Mappa troppo grande"));
      const text = await response.text();
      if(text.length>limit)throw new Error(tr(this,"Mappa troppo grande"));

      const svg = new DOMParser()
        .parseFromString(text, 'image/svg+xml')
        .documentElement;

      if (svg.localName !== 'svg')
        throw new Error(tr(this,"Formato mappa non valido"));

      const box = (svg.getAttribute('viewBox') || '')
        .trim().split(/[\s,]+/).map(Number);

      if (box.length !== 4 ||
          !box.every(Number.isFinite) ||
          box[2] <= 0 || box[3] <= 0)
        throw new Error(tr(this,"Calibrazione non disponibile"));

      return {
        box,
        text,
        name: m.attributes.map_name || ''
      };
    }

    async loadZone() {
      if (this.zoneLoading) return;

      const generation=++this.zoneGeneration;this.zoneAbort?.abort();const controller=this.zoneAbort=new AbortController();
      this.zoneLoading = true;
      this.zoneRect = null;
      this.message = '';
      this.render();

      try {
        const map = await this.readZoneMap(controller.signal);
        if(generation!==this.zoneGeneration)return;

        if (this.zoneMap?.url)
          URL.revokeObjectURL(this.zoneMap.url);

        map.url = URL.createObjectURL(
          new Blob([map.text], {
            type: 'image/svg+xml'
          })
        );

        this.zoneMap = map;

      } catch(e) {
        if(generation!==this.zoneGeneration)return;
        if(this.zoneMap?.url)URL.revokeObjectURL(this.zoneMap.url);
        this.zoneMap = null;
        this.message = e.message;
      } finally {
        if(generation===this.zoneGeneration){this.zoneAbort=null;this.zoneLoading = false;this.render();}
      }
    }

    zoneCoordinates() {
      if (!this.zoneRect) return null;

      const [x1,y1,x2,y2] = this.zoneRect;

      if (Math.abs(x2-x1) < 2 ||
          Math.abs(y2-y1) < 2)
        return null;

      return [
        Math.round(Math.min(x1,x2)*50),
        Math.round(Math.min(y1,y2)*-50),
        Math.round(Math.max(x1,x2)*50),
        Math.round(Math.max(y1,y2)*-50)
      ];
    }

    zoneMarkup() {
      if (this.zoneLoading)
        return "<p>"+tr(this,"Caricamento mappa...")+"</p>";

      if (!this.zoneMap)
        return "<button id=\"zone-refresh\">"+tr(this,"Carica mappa")+"</button>";

      const [x,y,w,h] = this.zoneMap.box;

      return `
        <div class="zone-wrap">
          <svg id="zone-svg"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="${x} ${y} ${w} ${h}"
            style="display:block;width:100%;
              max-height:560px;touch-action:none;
              cursor:crosshair;user-select:none">

            <image
              href="${escape(this.zoneMap.url)}"
              x="${x}" y="${y}"
              width="${w}" height="${h}"
              preserveAspectRatio="none"
              pointer-events="none">
            </image>

            <rect x="${x}" y="${y}"
              width="${w}" height="${h}"
              fill="transparent"
              pointer-events="all">
            </rect>

            <rect id="zone-rect"
              fill="#2dd4bf"
              fill-opacity=".38"
              stroke="#5eead4"
              stroke-width="2"
              stroke-dasharray="6 3"
              vector-effect="non-scaling-stroke"
              pointer-events="none">
            </rect>
          </svg>
        </div>

        <small>${tr(this,"Trascina sulla mappa per disegnare la zona.")}</small>

        ${this.zoneRect ? `
          <div style="padding:10px;margin-top:8px;
            border-radius:12px;
            background:rgba(45,212,191,.12);
            color:#5eead4">

            Zona selezionata:
            ${Math.round(Math.abs(
              this.zoneRect[2]-this.zoneRect[0]
            )*5)} ×
            ${Math.round(Math.abs(
              this.zoneRect[3]-this.zoneRect[1]
            )*5)} cm
          </div>
        ` : ''}

        <div class="grid">
          <button id="zone-clear">
            <ha-icon icon="mdi:delete-outline"></ha-icon>${tr(this,"Cancella zona")}</button>

          <button id="zone-refresh">
            <ha-icon icon="mdi:refresh"></ha-icon>${tr(this,"Aggiorna mappa")}</button>
        </div>
      `;
    }

    bindZone(root) {
      const refresh = root.querySelector('#zone-refresh');
      const clear = root.querySelector('#zone-clear');
      const svg = root.querySelector('#zone-svg');
      const rect = root.querySelector('#zone-rect');

      if (refresh) refresh.onclick = () => this.loadZone();

      if (clear) clear.onclick = () => {
        this.zoneRect = null;
        this.render();
      };

      if (!svg || !rect) return;

      const draw = () => {
        if (!this.zoneRect) {
          rect.setAttribute('width', 0);
          rect.setAttribute('height', 0);
          return;
        }

        const [x1,y1,x2,y2] = this.zoneRect;

        rect.setAttribute('x', Math.min(x1,x2));
        rect.setAttribute('y', Math.min(y1,y2));
        rect.setAttribute('width', Math.abs(x2-x1));
        rect.setAttribute('height', Math.abs(y2-y1));
      };

      const point = e => {
        const matrix = svg.getScreenCTM();
        if (!matrix) return null;

        const p = new DOMPoint(
          e.clientX, e.clientY
        ).matrixTransform(matrix.inverse());

        const [x,y,w,h] = this.zoneMap.box;

        return [
          Math.max(x,Math.min(x+w,p.x)),
          Math.max(y,Math.min(y+h,p.y))
        ];
      };

      draw();

      svg.onpointerdown = e => {
        if (this.busy || this.zoneChecking ||
            !e.isPrimary || e.button !== 0) return;

        const p = point(e);
        if (!p) return;

        e.preventDefault();

        svg.setPointerCapture(e.pointerId);
        this.zoneDragging = true;
        this.zoneRect = [...p,...p];
        draw();
      };

      svg.onpointermove = e => {
        if (!this.zoneDragging || !e.isPrimary)
          return;

        const p = point(e);
        if (!p) return;

        this.zoneRect[2] = p[0];
        this.zoneRect[3] = p[1];
        draw();
      };

      svg.onpointerup = e => {
        if (!this.zoneDragging || !e.isPrimary)
          return;

        const p = point(e);

        if (p) {
          this.zoneRect[2] = p[0];
          this.zoneRect[3] = p[1];
        }

        this.zoneDragging = false;

        if (!this.zoneCoordinates())
          this.zoneRect = null;

        this.render();
      };

      svg.onpointercancel = () => {
        this.zoneDragging = false;
        this.zoneRect = null;
        this.render();
      };
    }

    async startZone() {
      if (!this.c?.ecovacs_zones) return;
      const coordinates = this.zoneCoordinates();

      if (!coordinates || this.busy ||
          this.zoneChecking || !this.zoneMap) return;

      const generation=++this.zoneGeneration;this.zoneAbort?.abort();const controller=this.zoneAbort=new AbortController(),zone=this.zoneMap,config=this.c;
      this.zoneChecking = true;
      this.render();

      try {
        const latest = await this.readZoneMap(controller.signal);
        if(generation!==this.zoneGeneration||this.c!==config||this.zoneMap!==zone||JSON.stringify(coordinates)!==JSON.stringify(this.zoneCoordinates()))return;

        if (latest.name !== this.zoneMap.name ||
            JSON.stringify(latest.box) !==
            JSON.stringify(this.zoneMap.box)) {
          this.zoneRect = null;
          throw new Error(
            tr(this,"Mappa cambiata. Aggiornala e seleziona nuovamente la zona.")
          );
        }

        if (this.area !== 'zone') return;

        const robot = this.state('entity');

        if (!robot ||
            ['unknown','unavailable'].includes(robot.state))
          throw new Error(tr(this,"Robot non disponibile"));

        const cleanings = Math.max(1,
          Math.round(Number(this.value('clean_count')) || 1));

        if (!window.confirm(
          tr(this,"Avviare il robot nella zona selezionata?")
        )) return;

        await this.vacuum('send_command',{
          command:'custom_area',
          params:{
            coordinates,
            cleanings
          }
        });

      } catch(e) {
        if(generation===this.zoneGeneration)this.message = e.message;
      } finally {
        if(generation===this.zoneGeneration){this.zoneAbort=null;this.zoneChecking = false;this.render();}
      }
    }

    start() {
      if (this.area !== 'auto' && !this.c.ecovacs_zones) return;
      if (this.area === 'zone') {
        return this.startZone();
      }

      if (this.area === 'auto') {
        return this.vacuum('start');
      }

      const rooms = this.state('entity')
        ?.attributes?.rooms || {};

      const valid = Object.values(rooms).map(String);
      const ids = [...this.selected]
        .filter(id => valid.includes(id));

      if (!ids.length) return;

      return this.vacuum('send_command',{
        command:'spot_area',
        params:{
          rooms:ids.join(','),
          cleanings:Math.max(1,
          Number(this.value('clean_count')) || 1)
        }
      });
    }

    render() {
      if (!this.c || !this.h) return;

      const v = this.state('entity');

      if (!v) {
        this.shadowRoot.innerHTML =
          "<ha-card style=\"padding:16px\">"+tr(this,"Robot non configurato")+"</ha-card>";
        return;
      }

      const a = v.attributes || {};
      const rooms = Object.entries(a.rooms || {});
      const features = Number(a.supported_features || 0);
      const available = !['unknown','unavailable'].includes(v.state);
      const disabled = this.busy || !available;
      const has = flag => Boolean(features & flag);

      const roomNames = {
        soggiorno:'Living Room',
        camera_dei_bambini:tr(this,"Cameretta"),
        camera_da_letto:tr(this,"Camera da letto")
      };

      const roomButtons = rooms.map(([name,id]) => `
        <button data-room="${escape(id)}"
          class="${this.selected.has(String(id))?'active':''}">
          ${escape(roomNames[name] ||
            name.replaceAll('_',' ').replace(/^./,s=>s.toUpperCase()))}
        </button>
      `).join('');

      const options = (values,current) =>
        values.map(x => `
          <option value="${escape(x)}"
            ${x===current?'selected':''}>
            ${escape(labels[x]?tr(this,labels[x]):x)}
          </option>
        `).join('');

      const selector = (key,title) => {
        const s = this.state(key);
        if (!s || !Array.isArray(s.attributes?.options) || !s.attributes.options.length ||
            ['unknown','unavailable'].includes(s.state))
          return '';

        return `
          <label>${title}</label>
          <select data-select="${key}" ${disabled?'disabled':''}>
            ${options(s.attributes.options,s.state)}
          </select>
        `;
      };

      const numberControl = (key,title) => {
        const s = this.state(key);
        if (!s || !Number.isFinite(Number(s.state)))
          return '';

        return `
          <label>${title}</label>
          <input type="number"
            data-number="${key}"
            min="${escape(s.attributes.min)}"
            max="${escape(s.attributes.max)}"
            step="${escape(s.attributes.step || 1)}"
            value="${escape(s.state)}"
            ${disabled?'disabled':''}>
        `;
      };

      const switchControl = (key,title) => {
        const s = this.state(key);
        if (!s || !['on','off'].includes(s.state))
          return '';

        return `
          <button data-switch="${key}"
            class="${s.state==='on'?'active':''}"
            ${disabled?'disabled':''}>
            ${title} · ${s.state==='on'?'ON':'OFF'}
          </button>
        `;
      };

      const modeEntity = this.state('work_mode');

      const modeButtons = modeEntity &&
        ['unknown','unavailable'].includes(modeEntity.state) === false
        ? (modeEntity.attributes.options || []).map(x => `
          <button data-mode="${escape(x)}"
            class="${x===modeEntity.state?'active':''}"
            ${disabled?'disabled':''}>
            <ha-icon icon="${
              x==='vacuum'?'mdi:fan':
              x==='mop'?'mdi:water':
              x==='mop_after_vacuum'?'mdi:swap-horizontal':
              'mdi:water-sync'
            }"></ha-icon>
            ${escape(labels[x]?tr(this,labels[x]):x)}
          </button>
        `).join('') : '';

      const consumable = (key,title) => {
        const raw = this.value(key);
        const val = Number(raw);

        if (!Number.isFinite(val)) return `
          <div class="line"><span>${title}</span>${tr(this,"N/D")}</div>`;

        return `
          <div class="line">
            <span>${title}</span>
            <strong>${val.toFixed(1)}%</strong>
          </div>
          <div class="track">
            <div style="width:${Math.max(0,Math.min(100,val))}%;
              background:${val<30?'#ffcd79':'#83dfb1'}">
            </div>
          </div>
        `;
      };

      const map = localMap(this.state('map')?.attributes?.entity_picture);
      const battery = ARGlassVacuum.batteryLabel(this.h, this.c);
      const mop = this.state('mop_mounted')?.state;
      const activeMapLabel = fieldLabel(this, optionalFields.find(([key]) => key === 'active_map'));

      const stat = (key,title,unit='') => {
        if (!this.c[key]) return '';
        const value = this.value(key);
        const displayUnit = value === tr(this, 'N/D') ? '' : this.state(key)?.attributes?.unit_of_measurement || unit;
        const number = String(value).trim() === '' ? NaN : Number(value);
        const displayValue = Number.isFinite(number)
          ? number.toLocaleString(locale.locale(this), {maximumFractionDigits: 2})
          : value;
        return `<div class="stat"><small>${title}</small><strong>${escape(displayValue)}${displayUnit ? ' ' + escape(displayUnit) : ''}</strong></div>`;
      };
      const advancedControls = [
        switchControl('advanced',tr(this,"Modalità avanzata")),
        switchControl('preference',tr(this,"Preferenze pulizia"))
      ].join('');
      const consumables = [
        ['filter', 'Filtro'], ['side_brush', 'Spazzola laterale'], ['main_brush', 'Spazzola principale']
      ].filter(([key]) => this.c[key]).map(([key, title]) => consumable(key, tr(this, title))).join('');
      const stats = [
        stat('total_jobs',tr(this,"Pulizie totali")),
        stat('total_area',tr(this,"Superficie totale"),'m²'),
        stat('total_duration',fieldLabel(this, optionalFields.find(([key]) => key === 'total_duration'))),
        stat('last_area',tr(this,"Ultima pulizia"),'m²'),
        stat('last_duration',tr(this,"Ultima durata"),'min')
      ].join('');
      const mapSelector = selector('active_map', activeMapLabel);

      const button = (action,title,icon,flag) =>
        has(flag) ? `
          <button data-action="${action}"
            ${disabled?'disabled':''}>
            <ha-icon icon="${icon}"></ha-icon>
            ${title}
          </button>` : '';

      const validSelected = rooms.some(
        ([,id])=>this.selected.has(String(id))
      );

      const startDisabled = disabled ||
        (this.area==='zone'
          ? !has(256) ||
            !this.zoneCoordinates() ||
            this.zoneLoading ||
            this.zoneChecking
          : this.area==='rooms'
            ? !has(256) || !validSelected
            : !has(8192));

      this.shadowRoot.innerHTML = `
        <style>
          :host{display:block;min-width:0}
          ha-card{
            padding:16px;
            border-radius:20px;
            background:linear-gradient(145deg,
              rgba(57,114,163,.38),
              rgba(28,57,86,.85));
            border:1px solid rgba(170,210,240,.3);
            color:var(--primary-text-color);
            box-sizing:border-box;
            backdrop-filter:blur(16px);
          }
          .head,.line{
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:10px;
          }
          .title{font-size:19px;font-weight:700}
          small{opacity:.75;font-size:12px}
          .state{color:#8ce5b5;font-size:13px;margin-top:4px}
          .battery{color:#8ce5b5;font-weight:700}
          .grid{
            display:grid;
            grid-template-columns:repeat(2,minmax(0,1fr));
            gap:8px;
            margin-top:10px;
          }
          .area-grid{
            grid-template-columns:repeat(3,minmax(0,1fr));
          }
          .zone-wrap{
            margin:12px 0;
            border:1px solid rgba(148,185,220,.25);
            border-radius:16px;
            padding:10px;
            background:rgba(0,0,0,.18);
            overflow:hidden;
          }
          .controls{
            display:grid;
            grid-template-columns:repeat(auto-fit,minmax(66px,1fr));
            gap:7px;
            margin-top:14px;
          }
          button,select,input{
            color:inherit;
            font:inherit;
            font-size:12px;
            background:rgba(255,255,255,.07);
            border:1px solid rgba(190,220,245,.22);
            border-radius:12px;
            padding:10px;
            min-height:40px;
            box-sizing:border-box;
          }
          button{cursor:pointer;overflow-wrap:anywhere}
          button.active{
            background:rgba(100,220,170,.15);
            border-color:#83dfb1;
          }
          button:disabled{opacity:.4;cursor:default}
          button ha-icon{display:block;margin:0 auto 5px}
          select,input{width:100%;margin-top:5px}
          select option{background:#20384d;color:white}
          label{display:block;font-size:12px;margin-top:13px}
          .start{background:rgba(60,190,130,.22)}
          .detail{
            margin-top:14px;
            border-top:1px solid rgba(255,255,255,.15);
            padding-top:12px;
          }
          summary{cursor:pointer;text-align:center;padding:8px}
          .track{
            background:rgba(255,255,255,.12);
            height:6px;border-radius:8px;
            overflow:hidden;margin:5px 0 12px;
          }
          .track div{height:100%;border-radius:8px}
          .stat{
            background:rgba(255,255,255,.05);
            border-radius:12px;padding:10px;
          }
          .stat strong{display:block;margin-top:6px}
          img{width:100%;border-radius:12px;margin:12px 0}
          .message{font-size:12px;margin-top:10px}
        </style>

        <ha-card>
          <div class="head">
            <ha-icon icon="mdi:robot-vacuum"
              style="--mdc-icon-size:38px;color:#b9dcff">
            </ha-icon>

            <div style="flex:1">
              <div class="title">${escape(this.c.name ||
                a.friendly_name || 'Robot')}</div>
              <small>AR Glass Dashboard · ${tr(this,"Centro pulizia")}</small>
              <div class="state">
                ${escape(ARGlassVacuum.statusLabel(this, v.state))}
              </div>
            </div>

            ${battery ? `<div class="battery">
              <ha-icon icon="mdi:battery"></ha-icon>
              ${escape(battery)}
            </div>` : ''}
          </div>

          <label>${tr(this,"Area di pulizia")}</label>
          <div class="grid area-grid">
            <button data-area="auto"
              class="${this.area==='auto'?'active':''}">${tr(this,"Automatica")}</button>
            <button data-area="rooms" ${this.c.ecovacs_zones?"":"hidden"}
              class="${this.area==='rooms'?'active':''}">${tr(this,"Stanze")}</button>

            <button data-area="zone" ${this.c.ecovacs_zones?"":"hidden"}
              class="${this.area==='zone'?'active':''}">${tr(this,"Zone")}</button>
          </div>

          ${this.area==='zone'
            ? this.zoneMarkup() : ''}

          ${this.area==='rooms' ? `
            <div class="grid">${roomButtons}</div>
            <small>${this.selected.size} ${tr(this,'stanze selezionate')}</small>
          `:''}

          ${modeButtons ? `
            <label>${tr(this,"Modalità di pulizia")}</label>
            <div class="grid">${modeButtons}</div>
          ` : ''}

          ${numberControl('clean_count',tr(this,"Numero di passaggi"))}
          ${numberControl('mop_interval',tr(this,"Intervallo lavaggio mop (min)"))}

          ${advancedControls ? `<details class="detail">
            <summary>${tr(this,"Impostazioni avanzate")}</summary>
            <div class="grid">${advancedControls}</div>
          </details>` : ''}

          ${has(32) && a.fan_speed_list?.length ? `
            <label>${tr(this,"Potenza aspirazione")}</label>
            <select id="fan" ${disabled?'disabled':''}>
              ${options(a.fan_speed_list,a.fan_speed)}
            </select>
          `:''}

          ${selector('water',tr(this,"Quantita acqua"))}
          ${mop === 'on' || mop === 'off' ? `<div class="line"><span>${fieldLabel(this, optionalFields.find(([key]) => key === 'mop_mounted'))}</span><strong>${mop === 'off' ? 'No' : locale.language(this) === 'it' ? 'Sì' : 'Yes'}</strong></div>` : ''}

          <div class="controls">
            <button id="start" class="start"
              ${startDisabled?'disabled':''}>
              <ha-icon icon="mdi:play"></ha-icon>${tr(this,"Avvia")}</button>
            ${button('pause',tr(this,"Pausa"),'mdi:pause',4)}
            ${button('stop','Stop','mdi:stop',8)}
            ${button('return_to_base',tr(this,"Rientra"),'mdi:home',16)}
          </div>

          ${this.message ? `
            <div class="message" role="status">
              ${escape(this.message)}
            </div>`:''}

          ${map || mapSelector || consumables || stats ? `<details class="detail map-details" ${this.expanded?'open':''}>
            <summary>${tr(this,"Mappa e manutenzione")}</summary>
            ${mapSelector}
            ${map?`<img src="${escape(map)}" alt="${tr(this,'Mappa abitazione')}">`:''}
            ${consumables ? `<h4>${tr(this,"Consumabili")}</h4>${consumables}` : ''}
            ${stats ? `<h4>${tr(this,"Statistiche")}</h4><div class="grid">${stats}</div>` : ''}
          </details>` : ''}
        </ha-card>`;

      const root = this.shadowRoot;

      root.querySelectorAll('[data-area]').forEach(b=>{
        b.onclick=()=>{
          this.area=b.dataset.area;

          if (this.area==='zone') {
            this.loadZone();
          } else {
            this.render();
          }
        };
      });

      root.querySelectorAll('[data-room]').forEach(b=>{
        b.onclick=()=>{
          const id=b.dataset.room;
          if(this.selected.has(id)) this.selected.delete(id);
          else this.selected.add(id);
          this.render();
        };
      });

      root.querySelector('#start').onclick=()=>this.start();

      if (this.area==='zone') this.bindZone(root);

      root.querySelectorAll('[data-action]').forEach(b=>{
        b.onclick=()=>this.vacuum(b.dataset.action);
      });

      const fan=root.querySelector('#fan');
      if(fan) fan.onchange=()=>this.vacuum('set_fan_speed',{
        fan_speed:fan.value
      });

      root.querySelectorAll('[data-select]').forEach(s=>{
        s.onchange=()=>this.service('select','select_option',{
          entity_id:this.c[s.dataset.select],
          option:s.value
        });
      });

      root.querySelectorAll('[data-mode]').forEach(b=>{
        b.onclick=()=>this.service('select','select_option',{
          entity_id:this.c.work_mode,
          option:b.dataset.mode
        });
      });

      root.querySelectorAll('[data-number]').forEach(n=>{
        n.onchange=()=>{
          if (!n.checkValidity() || n.value==='') return;
          const value=Number(n.value);
          if (!Number.isFinite(value)) return;

          this.service('number','set_value',{
            entity_id:this.c[n.dataset.number],
            value
          });
        };
      });

      root.querySelectorAll('[data-switch]').forEach(b=>{
        b.onclick=()=>{
          const key=b.dataset.switch;
          const action=this.state(key)?.state==='on'
            ? 'turn_off':'turn_on';

          this.service('switch',action,{
            entity_id:this.c[key]
          });
        };
      });

      const details=root.querySelector('.map-details');
      if(details) details.ontoggle=()=>{
        if(details.isConnected) this.expanded=details.open;
      };
    }
  }

  customElements.define(TAG,ARGlassVacuum);

  window.customCards=window.customCards||[];
  window.customCards.push({
    type:TAG,
    get name(){return "AR Glass Dashboard · "+tr(null,"Aspirapolvere");},
    get description(){return tr(null,"Robot, stanze, mappa e manutenzione");},
    preview:false
  });

  console.info('AR Glass Vacuum 1.2.1 loaded');
})();

/* AR_VACUUM_121 */
