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
