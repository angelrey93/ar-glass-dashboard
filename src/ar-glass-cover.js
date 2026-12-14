(() => {
const tr=globalThis.ARGlassI18n.t;

  const TAG = 'ar-glass-universal-cover';
  class Cover extends HTMLElement {
    static getStubConfig() { return {entity: ''}; }
    static getConfigForm() {
      return {schema:[
        {name:'entity',required:true,selector:{entity:{filter:{domain:'cover'}}}},
        {name:'name',selector:{text:{}}},
        {name:'icon',selector:{icon:{}}}
      ],computeLabel:f=>tr(this,({entity:'Entità',name:'Nome visualizzato',icon:'Icona'})[f.name]||f.name)};
    }
    constructor(){
      super();
      this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML = `<style>
        :host{display:block;min-width:0}*{box-sizing:border-box}
        ha-card{color:#f4f7fc;background:linear-gradient(145deg,#293d51,#182638);border:1px solid #dbeafe35;border-radius:20px;box-shadow:0 4px 16px #0003,inset 0 1px 0 #ffffff0f;padding:14px;display:grid;gap:12px;backdrop-filter:blur(6px)}
        .header{display:flex;gap:10px;align-items:center}.header ha-icon{color:#7dd3fc}.name{font-weight:650}.state{font-size:12px;color:#b4c3d6}
        .actions{display:flex;gap:8px}button{flex:1;min-height:44px;color:#f1f5f9;border:1px solid #ffffff30;background:#ffffff0b;border-radius:14px;font:inherit;cursor:pointer}button:disabled{opacity:.4;cursor:default}input{width:100%;accent-color:#7dd3fc}.position{display:grid;gap:4px;font-size:13px}[hidden]{display:none!important}
      </style><ha-card><div class="header"><ha-icon id="icon" icon="mdi:blinds"></ha-icon><div><div class="name"></div><div class="state"></div></div></div><div class="actions"><button data-feature="1" data-service="open_cover"><ha-icon icon="mdi:chevron-up"></ha-icon><span data-ar-text="Apri">Apri</span></button><button data-feature="8" data-service="stop_cover"><ha-icon icon="mdi:stop"></ha-icon><span>Stop</span></button><button data-feature="2" data-service="close_cover"><ha-icon icon="mdi:chevron-down"></ha-icon><span data-ar-text="Chiudi">Chiudi</span></button></div><label class="position" hidden><span id="position"></span><input type="range" min="0" max="100" step="1" aria-label="Posizione di apertura" data-ar-aria-label="Posizione di apertura"></label><div class="state" role="status"></div></ha-card>`;
      this.$ = s=>this.shadowRoot.querySelector(s);
      for(const button of this.shadowRoot.querySelectorAll('button'))button.onclick=()=>this.command(button.dataset.service,Number(button.dataset.feature));
      this.$('input').oninput=e=>{this.dragging=true;this.$('#position').textContent=tr(this,"Apertura ")+e.target.value+'%';};
      this.$('input').onchange=e=>{this.dragging=false;this.command('set_cover_position',4,{position:Number(e.target.value)});};
    }
    setConfig(c){this.c=c;this.render();}
    set hass(h){this.h=h;;globalThis.ARGlassI18n.sync(this);this.render();}
    getGridOptions(){return {columns:6,rows:'auto',min_columns:4};}
    render(){
      if(!this.c)return;
      const e=this.h?.states?.[this.c.entity];
      const flags=Number(e?.attributes?.supported_features)||0;
      const live=e&&!['unknown','unavailable'].includes(e.state);
      this.$('.name').textContent=this.c.name||e?.attributes?.friendly_name||tr(this,"Tapparella");
      this.$('#icon').setAttribute('icon',this.c.icon||'mdi:blinds');
      this.$('.state').textContent=({open:tr(this,"Aperta"),closed:tr(this,"Chiusa"),opening:tr(this,"In apertura"),closing:tr(this,"In chiusura")})[e?.state]||tr(this,"Non disponibile");
      const position=e?.attributes?.current_position;
      for(const b of this.shadowRoot.querySelectorAll('button')){
        b.hidden=!(flags&Number(b.dataset.feature));
        b.disabled=!live||this.busy;
      }
      this.$('.position').hidden=!(flags&4);
      this.$('input').disabled=!live||this.busy;
      if(!this.dragging){
        this.$('input').value=Number.isFinite(position)?position:0;
        this.$('#position').textContent=Number.isFinite(position)?tr(this,"Apertura ")+position+'%':tr(this,"Posizione non disponibile");
      }
    }
    async command(service,flag,data={}){
      const e=this.h?.states?.[this.c.entity];
      if(this.busy||!e||!e.entity_id.startsWith('cover.')||['unknown','unavailable'].includes(e.state)||!(e.attributes.supported_features&flag))return;
      this.busy=true;this.render();
      try{await this.h.callService('cover',service,{entity_id:e.entity_id,...data});this.$('[role=status]').textContent='';}
      catch{this.$('[role=status]').textContent=tr(this,"Comando non riuscito.");}
      finally{this.busy=false;this.render();}
    }
  }
  customElements.define(TAG,Cover);
  (window.customCards ||= []).push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Tapparelle");},get description(){return tr(null,"Apertura, stop, chiusura e posizione supportata.");}});
})();
