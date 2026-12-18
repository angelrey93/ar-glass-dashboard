(() => {
  'use strict';
const tr=globalThis.ARGlassI18n.t;

  const TAG = 'ar-glass-universal-color-editor';
  const validColor = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
  class ColorEditor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML = `
        <style>
          :host{display:block}
          .appearance{display:grid;gap:12px;margin-top:16px}
          h3{margin:0;font-size:16px;font-weight:600}
          .colors{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:12px}
          .picker{display:grid;gap:6px;min-width:0;padding:12px;border:1px solid var(--divider-color,#888);border-radius:12px}
          label{display:grid;gap:8px;font-size:14px}
          input[type=color]{box-sizing:border-box;width:100%;height:44px;padding:3px;cursor:pointer;border:1px solid var(--divider-color,#888);border-radius:8px;background:var(--card-background-color,transparent)}
          .hint{font-size:12px;color:var(--secondary-text-color)}
          button{min-height:36px;border:1px solid var(--divider-color,#888);background:transparent;color:var(--primary-text-color);border-radius:8px;cursor:pointer;padding:6px 10px;font:inherit}
          button:disabled{opacity:.45;cursor:default}
          input:focus-visible,button:focus-visible{outline:2px solid var(--primary-color,#7dd3fc);outline-offset:2px}
        </style>
        <ha-form></ha-form>
        <section class="appearance"><h3 data-ar-text="Aspetto">Aspetto</h3><div class="colors"></div></section>`;
      this.form = this.shadowRoot.querySelector('ha-form');
      this.inputs = new Map();
      this.form.addEventListener('value-changed', event => {
        event.stopPropagation();
        if (!this.definition || !this.config) return;
        const next = {...this.config};
        for (const field of this.definition.schema) delete next[field.name];
        Object.assign(next, event.detail.value || {});
        this.commit(next);
      });
    }
    setDefinition(definition, defaults, resolveSchema) {
      this.definition = {...definition,schema:definition.schema.filter(field => !['accent','surface'].includes(field.name))};
      this.defaults = defaults;
      this.resolveSchema=resolveSchema;
      this.form.schema = this.definition.schema;
      this.form.computeLabel = this.definition.computeLabel;
      this.form.computeHelper = this.definition.computeHelper;
      const container = this.shadowRoot.querySelector('.colors');
      container.replaceChildren();
      this.inputs.clear();
      for (const [key,title] of [['accent',tr(this,"Colore icona")],['surface',tr(this,"Colore sfondo")]]) {
        const box = document.createElement('div');box.className='picker';
        const label = document.createElement('label');label.textContent=title;const caption=document.createElement('span');caption.textContent=title;label.textContent='';label.append(caption);
        const input = document.createElement('input');input.type='color';
        label.append(input);
        const hint = document.createElement('div');hint.className='hint';
        const reset = document.createElement('button');reset.type='button';reset.textContent=tr(this,"Ripristina predefinito");
        input.onchange = () => this.commit({...this.config,[key]:input.value});
        reset.onclick = () => {const next={...this.config};delete next[key];this.commit(next);};
        box.append(label,hint,reset);container.append(box);
        this.inputs.set(key,{input,hint,reset,caption});
      }
      this.update();
    }
    set hass(value) { this.h=value;globalThis.ARGlassI18n.sync(this);this.form.hass = value;this.update(); }
    setConfig(config) { this.config={...config};this.update(); }
    update() {
      if (!this.config || !this.definition) return;
      const schema=this.resolveSchema?this.resolveSchema(this.definition.schema,this.config):this.definition.schema;
      const schemaSignature=JSON.stringify(schema);if(schemaSignature!==this.schemaSignature){this.schemaSignature=schemaSignature;this.form.schema=schema;}
      const data = Object.fromEntries(schema.filter(field => this.config[field.name]!==undefined).map(field => [field.name,this.config[field.name]]));
      const signature = JSON.stringify(data);
      if (signature !== this.formSignature) {
        this.formSignature=signature;
        this.form.data=data;
      }
      const defaults = this.defaults(this.config);
      for (const [key,ui] of this.inputs) {
        ui.caption.textContent=tr(this,key==='accent'?'Colore icona':'Colore sfondo');ui.reset.textContent=tr(this,'Ripristina predefinito');const custom=validColor(this.config[key]);
        ui.input.value=custom?this.config[key]:defaults[key];
        ui.reset.disabled=!custom;
        ui.hint.textContent=custom?tr(this,"Personalizzato"):tr(this,"Predefinito");
      }
    }
    commit(config) {
      this.setConfig(config);
      this.dispatchEvent(new CustomEvent('config-changed',{detail:{config},bubbles:true,composed:true}));
    }
  }
  if (!customElements.get(TAG)) customElements.define(TAG,ColorEditor);
})();
