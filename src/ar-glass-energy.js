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
