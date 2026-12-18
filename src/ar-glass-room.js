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
