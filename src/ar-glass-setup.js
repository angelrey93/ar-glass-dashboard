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
