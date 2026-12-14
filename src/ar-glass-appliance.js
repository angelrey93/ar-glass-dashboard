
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
