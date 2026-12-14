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
