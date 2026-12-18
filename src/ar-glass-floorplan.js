(() => {
const tr=globalThis.ARGlassI18n.t;

  const TAG='ar-glass-universal-floorplan';
  const node=(name,text)=>{const e=document.createElement(name);if(text!==undefined)e.textContent=text;return e;};
  class FloorplanEditor extends HTMLElement {
    constructor(){
      super();this.attachShadow({mode:'open'});
      this.form=node('ha-form');
      this.form.schema=[{name:'image',selector:{text:{}}},{name:'night_image',selector:{text:{}}}];
      this.form.computeLabel=f=>({image:tr(this,"Immagine diurna (/local/...)"),night_image:tr(this,"Immagine notturna (facoltativa)")})[f.name];
      this.form.addEventListener('value-changed',e=>this.save({...this.c,...e.detail.value}));
      this.list=node('section');
      const add=node('button',tr(this,"Aggiungi indicatore"));add.setAttribute('data-ar-text','Aggiungi indicatore');add.onclick=()=>this.save({...this.c,markers:[...(this.c.markers||[]),{x:50,y:50}]});
      const style=node('style','section{display:grid;gap:10px;margin:12px 0}fieldset{border:1px solid var(--divider-color);border-radius:10px}button{padding:10px;color:inherit;background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:9px;cursor:pointer}');
      this.shadowRoot.append(style,this.form,this.list,add);
    }
    set hass(h){const changed=this._arLocale!==globalThis.ARGlassI18n.language(h);this.h=h;globalThis.ARGlassI18n.sync(this);if(changed&&this.c)this.setConfig(this.c);this.form.hass=h;for(const f of this.list.querySelectorAll('ha-form'))f.hass=h;}
    setConfig(c){
      this.c=c;this.form.data={image:c.image||'',night_image:c.night_image||''};
      this.list.replaceChildren();
      (c.markers||[]).forEach((marker,i)=>{
        const group=node('fieldset');group.append(node('legend',tr(this,"Indicatore ")+(i+1)));
        const form=node('ha-form');form.hass=this.h;form.data=marker;
        form.schema=[{name:'entity',selector:{entity:{}}},{name:'icon',selector:{icon:{}}},{name:'x',selector:{number:{min:0,max:100,step:0.5,mode:'box'}}},{name:'y',selector:{number:{min:0,max:100,step:0.5,mode:'box'}}},{name:'show_value',selector:{boolean:{}}}];
        form.computeLabel=f=>({entity:tr(this,"Entità"),icon:tr(this,"Icona"),x:tr(this,"Posizione orizzontale %"),y:tr(this,"Posizione verticale %"),show_value:tr(this,"Mostra valore del sensore")})[f.name];
        form.addEventListener('value-changed',e=>{const markers=[...this.c.markers];markers[i]=e.detail.value;this.save({...this.c,markers});});
        const remove=node('button',tr(this,"Rimuovi indicatore"));remove.onclick=()=>this.save({...this.c,markers:this.c.markers.filter((_,index)=>index!==i)});
        group.append(form,remove);this.list.append(group);
      });
    }
    save(c){this.setConfig(c);this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:c},bubbles:true,composed:true}));}
  }
  class Floorplan extends HTMLElement{
    static getStubConfig(){return {image:'',markers:[]};}
    static getConfigElement(){return node(TAG+'-editor');}
    constructor(){
      super();this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML=`<style>
        :host{display:block}[hidden]{display:none!important}ha-card{background:#172a3d;border:1px solid #dbeafe35;border-radius:21px;overflow:hidden;color:#f1f5f9;position:relative}img{width:100%;display:block}button{position:absolute;transform:translate(-50%,-50%);border-radius:999px;color:#f8fafc;background:#0d192ad9;border:1px solid #ebf5ff70;box-shadow:0 2px 6px #0005;min-width:32px;min-height:28px;padding:4px 8px;font:inherit;cursor:pointer;white-space:nowrap;font-size:12px}button.active{color:#fbbf24}ha-icon{--mdc-icon-size:20px}.empty{padding:20px;text-align:center}
      </style><ha-card><img alt="Planimetria della casa" data-ar-alt="Planimetria della casa" hidden><div class="empty" data-ar-text="Configura la tua immagine e gli indicatori.">Configura la tua immagine e gli indicatori.</div><div class="markers"></div></ha-card>`;
    }
    setConfig(c){this.c={...c,markers:Array.isArray(c.markers)?c.markers:[]};this._renderRefs=null;this.render();}
    set hass(h){this.h=h;globalThis.ARGlassI18n.sync(this);if(!this.c)return;const refs=[this._arLocale,h?.states?.['sun.sun']?.state,...this.c.markers.map(m=>h?.states?.[m?.entity])];if(!this._renderRefs||refs.length!==this._renderRefs.length||refs.some((x,n)=>x!==this._renderRefs[n])){this._renderRefs=refs;this.render();}}
    render(){
      if(!this.c)return;const c=this.c,root=this.shadowRoot;
      const image=this.h?.states?.['sun.sun']?.state==='below_horizon'&&c.night_image?c.night_image:c.image;
      const usable=typeof image==='string'&&/^\/local\//.test(image);
      const img=root.querySelector('img');img.hidden=!usable;root.querySelector('.empty').hidden=usable;
      if(usable&&img.getAttribute('src')!==image)img.src=image;
      const markers=root.querySelector('.markers');markers.replaceChildren();
      if(!usable)return;
      for(const m of c.markers||[]){
        if(!m||typeof m.entity!=='string')continue;
        const e=this.h?.states?.[m.entity];if(!e)continue;
        const b=node('button');b.style.left=Math.max(0,Math.min(100,Number(m.x)||0))+'%';b.style.top=Math.max(0,Math.min(100,Number(m.y)||0))+'%';
        b.title=e.attributes?.friendly_name||m.entity;b.setAttribute('aria-label',b.title);
        if(m.show_value)b.textContent=e.state+(e.attributes?.unit_of_measurement?' '+e.attributes.unit_of_measurement:'');
        else {const i=node('ha-icon');i.setAttribute('icon',m.icon||e.attributes?.icon||'mdi:circle');b.append(i);}
        b.classList.toggle('active',e.state==='on');
        b.onclick=()=>this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:m.entity},bubbles:true,composed:true}));
        markers.append(b);
      }
    }
    getGridOptions(){return {columns:12,rows:'auto',min_columns:6};}
  }
  customElements.define(TAG+'-editor',FloorplanEditor);
  customElements.define(TAG,Floorplan);
  (window.customCards ||= []).push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Planimetria");},get description(){return tr(null,"Immagini personali giorno e notte e indicatori posizionabili.");}});
})();
