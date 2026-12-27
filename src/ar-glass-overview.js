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
