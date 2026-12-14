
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

