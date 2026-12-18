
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
