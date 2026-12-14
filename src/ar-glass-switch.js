(() => {
const tr=globalThis.ARGlassI18n.t;

  const TAG = 'ar-glass-universal-switch';
  const valid = id => typeof id === 'string' && /^(switch|input_boolean)\.[a-z0-9_]+$/.test(id);
  class ARGlassSwitch extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML = `
        <style>
          :host {display:block; height:100%; min-width:0; color:#f1f5f9;}
          ha-card {box-sizing:border-box; width:100%; height:100%; min-height:82px;
            padding:12px; display:flex; align-items:center; gap:10px;
            background:linear-gradient(145deg,#293d51e8,#182638e8);
            border:1px solid #dbeafe35; border-radius:20px;
            box-shadow:0 4px 14px #0003,inset 0 1px 0 #ffffff12;
            backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px); color:#f1f5f9;}
          ha-card.on {background:linear-gradient(145deg,#29594fe8,#17313be8);}
          ha-card.offline {opacity:.78;}
          .symbol {display:grid; place-items:center; flex:0 0 32px; width:32px; height:32px;
            background:#ffffff0d; border-radius:12px; color:#93b5cf;}
          .on .symbol {color:#6ee7b7; background:#6ee7b71a;}
          ha-icon {--mdc-icon-size:24px; width:24px; height:24px;}
          .text {flex:1; min-width:0;}
          .name {font-size:14px; font-weight:650; line-height:1.25; overflow-wrap:anywhere;}
          .status {font-size:12px; color:#bacbdb; margin-top:4px; line-height:1.3; overflow-wrap:anywhere;}
          .on .status {color:#a7f3d0;}
          .toggle {appearance:none; box-sizing:border-box; border:1px solid #ffffff25;
            background:#53667b; border-radius:999px; width:46px; height:28px; padding:3px;
            display:flex; align-items:center; justify-content:flex-start; flex:0 0 46px; cursor:pointer;}
          .toggle.on {background:#16a34a; justify-content:flex-end;}
          .knob {width:20px; height:20px; border-radius:50%; background:#fff; box-shadow:0 2px 6px #0004;}
          .toggle:disabled {opacity:.55; cursor:default;}
          .toggle:focus-visible {outline:2px solid #7dd3fc; outline-offset:3px;}
          @media(max-width:420px) {ha-card{gap:7px;padding:10px;}.symbol{flex-basis:26px;width:26px;}.name{font-size:13px;}}
        </style>
        <ha-card><div class="symbol"><ha-icon></ha-icon></div><div class="text"><div class="name"></div><div class="status" aria-live="polite"></div></div><button class="toggle" type="button" role="switch" aria-checked="false"><span class="knob"></span></button></ha-card>`;
      this._card = this.shadowRoot.querySelector('ha-card');
      this._button = this.shadowRoot.querySelector('button');
      this._button.addEventListener('click', e => { e.stopPropagation(); this._toggle(); });
    }
    setConfig(config) {
      if (config.entity && !valid(config.entity)) throw new Error(tr(this,"Seleziona un interruttore o un input booleano."));
      this._config = {...config}; this._error = ''; this._render();
    }
    set hass(hass) { this._hass = hass;;globalThis.ARGlassI18n.sync(this); this._render(); }
    set preview(value) { this._preview = !!value; this._render(); }
    get preview() { return this._preview; }
    getCardSize() { return 2; }
    getGridOptions() { return {columns:6, rows:2, min_columns:6, max_columns:12, min_rows:2, max_rows:3}; }
    static getStubConfig(hass, entities, fallback) {
      const safe = id => valid(id) && !/server|network|rete/i.test(id);
      const id = [...(entities || []), ...(fallback || [])].find(safe);
      return {entity:id || '', confirm:false};
    }
    static getConfigForm() {
      return {schema:[
        {name:'entity', required:true, selector:{entity:{domain:['switch','input_boolean']}}},
        {name:'name', selector:{text:{}}},
        {name:'icon', selector:{icon:{}}},
        {name:'confirm', selector:{boolean:{}}}
      ], computeLabel: field => ({entity:tr(this,"Entità"),name:tr(this,"Nome visualizzato"),icon:tr(this,"Icona"),confirm:tr(this,"Richiedi conferma prima del comando")})[field.name],
      computeHelper: field => field.name === 'confirm' ? tr(this,"Richiede una conferma prima di azionare il dispositivo.") : undefined};
    }
    _render() {
      if (!this._config || !this._card) return;
      const id = this._config.entity;
      const s = this._hass?.states?.[id];
      const on = s?.state === 'on', off = s?.state === 'off';
      const available = on || off;
      const name = this._config.name || s?.attributes?.friendly_name || id || tr(this,"Seleziona entità");
      this._card.classList.toggle('on', on);
      this._card.classList.toggle('offline', !available);
      this.shadowRoot.querySelector('ha-icon').setAttribute('icon', this._config.icon || s?.attributes?.icon || 'mdi:power-socket-eu');
      this.shadowRoot.querySelector('.name').textContent = name;
      this.shadowRoot.querySelector('.status').textContent = this._error || (this._busy ? tr(this,"Comando in corso…") : !id ? tr(this,"Configura la scheda") : on ? tr(this,"Acceso") : off ? tr(this,"Spento") : tr(this,"Non disponibile"));
      this._button.classList.toggle('on', on);
      this._button.disabled = !available || !!this._busy || !!this._preview;
      this._button.setAttribute('aria-checked', String(on));
      this._button.setAttribute('aria-label', (on ? tr(this,"Spegni ") : tr(this,"Accendi ")) + name);
    }
    async _toggle() {
      const id = this._config?.entity;
      const state = this._hass?.states?.[id]?.state;
      if (this._preview || this._busy || !valid(id) || !['on','off'].includes(state)) return;
      const protectedDevice = /server/i.test(id);
      if (protectedDevice || this._config.confirm) {
        const warning = protectedDevice && state === 'on' ? tr(this,"Attenzione: potresti interrompere Home Assistant o la connessione del server. Arresta Debian correttamente prima di togliere corrente. Continuare?") : tr(this,"Confermi il comando?");
        if (!window.confirm(warning)) return;
      }
      this._busy = true; this._error = ''; this._render();
      try { await this._hass.callService(id.split('.')[0], state === 'on' ? 'turn_off' : 'turn_on', {entity_id:id}); }
      catch (err) { this._error = tr(this,"Comando non riuscito"); console.warn('[AR Glass]', err); }
      finally { this._busy = false; this._render(); }
    }
  }
  if (!customElements.get(TAG)) customElements.define(TAG, ARGlassSwitch);
  window.customCards = window.customCards || [];
  if (!window.customCards.some(card => card.type === TAG)) window.customCards.push({type:TAG, get name(){return "AR Glass Dashboard · "+tr(null,"Presa e interruttore");}, get description(){return tr(null,"Interruttore Glass con editor visuale e conferma opzionale.");}, preview:false});
})();
