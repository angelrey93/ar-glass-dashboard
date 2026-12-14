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
