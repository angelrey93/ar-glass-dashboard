(() => {
const tr=globalThis.ARGlassI18n.t;
  const TAG='ar-glass-universal-floorplan';
  const node=(name,text)=>{const e=document.createElement(name);if(text!==undefined)e.textContent=text;return e;};
  const point=v=>Math.round(Math.max(0,Math.min(100,Number.isFinite(Number(v))?Number(v):50))*10)/10;
  const copy=c=>({...c,markers:Array.isArray(c?.markers)?c.markers.filter(m=>m&&typeof m==='object').map(m=>({...m,x:point(m.x),y:point(m.y)})):[]});
  function imagePath(raw){
    if(typeof raw!=='string')return '';
    const p=raw.trim(),media=/^media-source:\/\/image_upload\/([a-f0-9]{32})$/i.exec(p);
    if(media)return '/api/image/serve/'+media[1]+'/original';
    if(/^\/api\/image\/serve\/[a-f0-9]{32}\/original$/i.test(p))return p;
    if(!/^\/local\/[^?#]+$/.test(p))return '';
    try{const d=decodeURIComponent(p);if(/[\\\u0000-\u001f]/.test(d)||d.split('/').some(v=>v==='..'||v==='.')||!/^\/local\/[^/]/.test(d))return '';return p;}catch{return '';}
  }
  const safeSegment=v=>typeof v==='string'&&/^[a-z0-9][a-z0-9_-]*$/i.test(v);
  const dashboardRoot=pathname=>{const root=String(pathname||'').split('/').filter(Boolean)[0];return safeSegment(root)?root:'';};
  const isTemperature=(id,state)=>typeof id==='string'&&/^sensor\.[a-z0-9_]+$/.test(id)&&!!state&&(state.attributes?.device_class==='temperature'||['°C','°F'].includes(state.attributes?.unit_of_measurement));
  function roomDestination(marker,state,pathname){
    const root=dashboardRoot(pathname);return root&&safeSegment(marker?.room_path)&&isTemperature(marker.entity,state)?'/'+root+'/'+marker.room_path:'';
  }
  function roomOptionsFromConfig(config,root){
    if(!safeSegment(root))return [];
    const views=config?.views||[],home=views.find(v=>v.path==='home')||views[0],paths=new Set(views.map(v=>v.path)),out=new Map();
    for(const c of [...(home?.cards||[]),...(home?.sections||[]).flatMap(s=>s.cards||[])]){
      if(c.type!== 'custom:ar-glass-universal-room')continue;
      const parts=String(c.navigation_path||'').split('/');if(parts.length!==3||parts[0]!==''||parts[1]!==root||!safeSegment(parts[2])||!paths.has(parts[2]))continue;
      out.set(parts[2],{path:parts[2],name:c.name||parts[2],temperature:c.temperature_entity||''});
    }
    return [...out.values()];
  }
  class FloorplanEditor extends HTMLElement {
    constructor(){
      super();this.attachShadow({mode:'open'});this.selected=-1;this.preview='image';this.uploading=false;this._rooms=[];
      this.styleNode=node('style',`
      :host{display:block;min-width:0;color:var(--primary-text-color,#f1f5f9)}*{box-sizing:border-box}[hidden]{display:none!important}
      section{display:grid;gap:10px;margin:12px 0;min-width:0}h3,p{margin:0}p,.muted{font-size:13px;line-height:1.45;color:var(--secondary-text-color,#b4c3d6);overflow-wrap:anywhere}
      button,input,select{font:inherit;color:inherit;min-width:0;max-width:100%}button{border:1px solid var(--divider-color,#ffffff30);border-radius:11px;padding:10px;min-height:44px;background:var(--card-background-color,#ffffff0b);cursor:pointer;overflow-wrap:anywhere}button:disabled{opacity:.5;cursor:default}button.active{border-color:#7dd3fc;color:#7dd3fc}button:focus-visible,input:focus-visible,summary:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}
      .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.row>button{flex:1 1 125px}.images{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:8px}.file{border:1px solid var(--divider-color,#ffffff30);border-radius:12px;padding:10px;display:grid;gap:8px}.file input[type=file]{width:100%;font-size:13px}.path{display:grid;gap:6px;margin-top:8px}.path input,.coords input{border:1px solid var(--divider-color,#ffffff30);border-radius:8px;background:var(--card-background-color,#17283c);padding:10px;width:100%}
      .preview{position:relative;width:100%;border-radius:12px;overflow:hidden;background:#132335;min-width:0}.preview img{display:block;width:100%;height:auto}.layer{position:absolute;inset:0}.layer[aria-disabled=false]{cursor:crosshair}.pin{position:absolute;transform:translate(-50%,-50%);flex:none!important;width:32px;height:32px;min-height:32px;padding:0;border-radius:50%;background:#102137;color:#f1f5f9;border:1px solid #ffffff99;box-shadow:0 2px 6px #0007}.pin.active{color:#102137;background:#7dd3fc;border:2px solid white}.pin:focus-visible{outline-offset:1px}.list{display:flex;gap:6px;flex-wrap:wrap}.list button{font-size:13px;min-height:38px;flex:0 1 auto}.coords{display:grid;grid-template-columns:1fr 1fr;gap:8px}.coords label{display:grid;gap:4px;font-size:12px}.status{color:#fbbf24;overflow-wrap:anywhere}.settings{border:1px solid var(--divider-color,#ffffff30);border-radius:12px;padding:10px;min-width:0}.settings ha-form{display:block;min-width:0}.room-choice{display:grid;gap:6px;min-width:0}.room-choice select{width:100%;padding:10px;border:1px solid var(--divider-color,#ffffff30);border-radius:8px;background:var(--card-background-color,#17283c);color:var(--primary-text-color,#f1f5f9)}summary{cursor:pointer;padding:7px 0}.empty{padding:18px;text-align:center}.hint{padding:8px;border-radius:8px;background:#7dd3fc14}
      `);this.shadowRoot.append(this.styleNode);
      this.body=node('section');this.shadowRoot.append(this.body);
    }
    t(key){return tr(this,key);}
    set roomOptions(items){this._roomsProvided=true;this._rooms=Array.isArray(items)?items.filter(r=>safeSegment(r?.path)):[];if(this.c)this.render();}
    set hass(h){const changed=this._arLocale!==globalThis.ARGlassI18n.language(h);const prevAdmin=this.h?.user?.is_admin;this.h=h;globalThis.ARGlassI18n.sync(this);if(this.c&&(changed||prevAdmin!==h?.user?.is_admin))this.render();else if(this.markerForm)this.markerForm.hass=h;this.discoverRooms();}
    async discoverRooms(){
      if(this._roomsProvided||!this.h?.callWS)return;const root=dashboardRoot(globalThis.location?.pathname);
      if(!root||this._roomRequest===root)return;this._roomRequest=root;
      try{const response=await this.h.callWS({type:'lovelace/config',url_path:root});if(this._roomsProvided||this._roomRequest!==root)return;this._rooms=roomOptionsFromConfig(response?.config||response,root);if(this.c)this.render();}catch{/* old or manually configured dashboard: use the guided editor */}
    }
    setConfig(c){this.c=copy(c||{});if(this.selected>=this.c.markers.length)this.selected=this.c.markers.length-1;this.render();}
    save(c,redraw=true){this.c=copy(c);if(this.selected>=this.c.markers.length)this.selected=this.c.markers.length-1;if(redraw)this.render();this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:copy(this.c)},bubbles:true,composed:true}));}
    button(label,fn,active=false){const b=node('button',this.t(label));b.type='button';b.onclick=fn;if(active)b.className='active';return b;}
    async upload(key,file){
      if(!file||this.uploading||this.h?.user?.is_admin!==true||typeof this.h.fetchWithAuth!=='function')return;
      if(!['image/png','image/jpeg','image/gif'].includes(file.type)||file.size>9*1024*1024){this.message=this.t('Scegli PNG, JPG o GIF fino a 9 MB.');this.render();return;}
      this.uploading=true;this.message=this.t('Caricamento immagine…');const previous=this.c[key];this.render();
      try{
        const data=new FormData();data.append('file',file);
        const response=await this.h.fetchWithAuth('/api/image/upload',{method:'POST',body:data});
        if(!response.ok)throw Error('upload');const result=await response.json();
        if(!/^[a-f0-9]{32}$/i.test(result?.id||''))throw Error('id');
        if(this.isConnected===false||this.c[key]!==previous)return;
        this.preview=key;this.message=this.t('Immagine caricata. Salva la dashboard per utilizzarla.');
        this.save({...this.c,[key]:'/api/image/serve/'+result.id+'/original'},false);
      }catch{this.message=this.t('Caricamento non riuscito. Usa un percorso /local/ già disponibile.');}
      finally{this.uploading=false;if(this.isConnected!==false)this.render();}
    }
    move(x,y){if(this.selected<0||!this.c.markers[this.selected])return;const markers=[...this.c.markers];markers[this.selected]={...markers[this.selected],x:point(x),y:point(y)};this.save({...this.c,markers});}
    render(){
      if(!this.c)return;const c=this.c,root=this.body;this.markerForm=null;root.replaceChildren();
      root.append(node('h3',this.t('Immagini della planimetria')),node('p',this.t('Carica una foto o un disegno direttamente in Home Assistant. La mappa notturna è facoltativa.')));
      const images=node('div');images.className='images';
      for(const [key,label] of [['image','Giorno'],['night_image','Notte (facoltativa)']]){
        const box=node('div');box.className='file';box.append(node('strong',this.t(label)));
        const input=node('input');input.type='file';input.accept='image/png,image/jpeg,image/gif';input.setAttribute('aria-label',this.t('Carica immagine')+' · '+this.t(label));
        input.disabled=this.uploading||this.h?.user?.is_admin!==true||typeof this.h?.fetchWithAuth!=='function';
        input.onchange=()=>{const file=input.files?.[0];if(file)this.upload(key,file);};box.append(input);
        if(c[key]){const status=node('p',imagePath(c[key])?this.t('Immagine selezionata'):this.t('Percorso immagine non valido'));box.append(status,this.button('Rimuovi immagine',()=>{this.message='';this.save({...this.c,[key]:''});}));}
        const advanced=node('details');advanced.append(node('summary',this.t('Usa un percorso esistente')));const field=node('label');field.className='path';field.append(node('span',this.t('Percorso locale immagine')));const path=node('input');path.type='text';path.placeholder='/local/ar-floorplan/giorno.webp';path.value=c[key]||'';path.onchange=()=>{const val=path.value.trim();if(val&&!imagePath(val)){this.message=this.t('Percorso immagine non valido');this.render();return;}this.message='';this.preview=key;this.save({...this.c,[key]:val});};field.append(path);advanced.append(field);box.append(advanced);images.append(box);
      }
      root.append(images,node('p',this.t('Le immagini restano su Home Assistant: non condividere i loro URL. I percorsi immagine possono essere accessibili a chi conosce il link.')));
      if(this.h?.user?.is_admin!==true||typeof this.h?.fetchWithAuth!=='function')root.append(node('p',this.t('Caricamento non disponibile: accedi come amministratore oppure usa un percorso locale.')));
      const status=node('p',this.message||'');status.className='status';status.setAttribute('role','status');root.append(status);
      root.append(node('h3',this.t('Posiziona gli indicatori')));
      const tabs=node('div');tabs.className='row';tabs.append(this.button('Giorno',()=>{this.preview='image';this.render();},this.preview==='image'),this.button('Notte (facoltativa)',()=>{this.preview='night_image';this.render();},this.preview==='night_image'));root.append(tabs);
      root.append(node('p',this.t('Aggiungi un indicatore, scegli l’entità e tocca la mappa nel punto desiderato. Tocca un indicatore per spostarlo.')));
      const stage=node('div');stage.className='preview';const path=imagePath(c[this.preview]||c.image);const img=node('img');img.alt=this.t('Planimetria della casa');const layer=node('div');layer.className='layer';layer.setAttribute('aria-disabled',String(this.selected<0));const empty=node('p',this.t('Carica un’immagine per vedere l’anteprima.'));empty.className='empty';img.hidden=true;layer.hidden=true;empty.hidden=false;
      img.onload=()=>{img.hidden=false;layer.hidden=false;empty.hidden=true;};img.onerror=()=>{img.hidden=true;layer.hidden=true;empty.hidden=false;empty.textContent=this.t('Immagine non caricata. Verifica il percorso.');};
      layer.onclick=event=>{if(this.selected<0||event.target!==layer)return;const rect=layer.getBoundingClientRect();if(rect.width&&rect.height)this.move((event.clientX-rect.left)*100/rect.width,(event.clientY-rect.top)*100/rect.height);};
      c.markers.forEach((m,index)=>{const pin=node('button',String(index+1));pin.type='button';pin.className='pin'+(index===this.selected?' active':'');pin.style.left=m.x+'%';pin.style.top=m.y+'%';pin.setAttribute('aria-label',this.t('Indicatore ')+(index+1));pin.onclick=e=>{e.stopPropagation();this.selected=index;this.render();};layer.append(pin);});
      stage.append(img,layer,empty);if(path)img.src=path;root.append(stage);
      const add=this.button('Aggiungi indicatore',()=>{this.selected=c.markers.length;this.save({...c,markers:[...c.markers,{x:50,y:50}]});});root.append(add);
      const list=node('div');list.className='list';c.markers.forEach((m,index)=>{const name=this.h?.states?.[m.entity]?.attributes?.friendly_name||m.entity||this.t('Indicatore ')+(index+1);const b=this.button(name,()=>{this.selected=index;this.render();},this.selected===index);list.append(b);});root.append(list);
      const m=c.markers[this.selected];if(!m)return;
      const panel=node('section');panel.className='settings';panel.append(node('strong',this.t('Indicatore ')+(this.selected+1)));
      const form=this.markerForm=node('ha-form');form.hass=this.h;form.data={...m};form.schema=[{name:'entity',selector:{entity:{}}},{name:'icon',selector:{icon:{}}},{name:'show_value',selector:{boolean:{}}}];form.computeLabel=f=>({entity:this.t('Entità'),icon:this.t('Icona'),show_value:this.t('Mostra valore del sensore')})[f.name];
      form.addEventListener('value-changed',e=>{const markers=[...this.c.markers],old=markers[this.selected];if(!old)return;const updated={...old,...e.detail.value};
        if(updated.entity!==old.entity){delete updated.room_path;const matches=this._rooms.filter(r=>r.temperature===updated.entity);if(isTemperature(updated.entity,this.h?.states?.[updated.entity])&&matches.length===1){updated.room_path=matches[0].path;updated.show_value=true;}}
        if(updated.room_path&&isTemperature(updated.entity,this.h?.states?.[updated.entity]))updated.show_value=true;
        markers[this.selected]=updated;this.save({...this.c,markers});});panel.append(form);
      if(isTemperature(m.entity,this.h?.states?.[m.entity])||safeSegment(m.room_path)){
        const field=node('label');field.className='room-choice';field.append(node('span',this.t('Apri stanza al tocco')));
        const select=node('select');select.className='room-target';select.setAttribute('aria-label',this.t('Apri stanza al tocco'));const none=node('option',this.t('Pannello entità (predefinito)'));none.value='';select.append(none);
        const rooms=[...this._rooms];if(safeSegment(m.room_path)&&!rooms.some(r=>r.path===m.room_path))rooms.push({path:m.room_path,name:m.room_path+' · '+this.t('Stanza non rilevata')});
        for(const room of rooms){const option=node('option',room.name);option.value=room.path;select.append(option);}select.value=safeSegment(m.room_path)?m.room_path:'';
        select.onchange=()=>{const markers=[...this.c.markers],value=select.value,updated={...markers[this.selected]};if(value&&isTemperature(updated.entity,this.h?.states?.[updated.entity])&&rooms.some(r=>r.path===value)){updated.room_path=value;updated.show_value=true;}else delete updated.room_path;markers[this.selected]=updated;this.save({...this.c,markers});};
        field.append(select);panel.append(field,node('p',this.t('Solo gli indicatori di temperatura possono aprire una stanza.')));
        if(!this._rooms.length)panel.append(node('p',this.t('Nessuna stanza rilevata. Configura le stanze nella procedura guidata.')));
      }
      const advanced=node('details');advanced.append(node('summary',this.t('Posizione precisa (facoltativa)')));const coords=node('div');coords.className='coords';
      for(const [k,label] of [['x','Posizione orizzontale %'],['y','Posizione verticale %']]){const l=node('label');l.append(node('span',this.t(label)));const input=node('input');input.type='number';input.min='0';input.max='100';input.step='0.1';input.value=String(m[k]);input.onchange=()=>{if(input.value!=='')this.move(k==='x'?input.value:m.x,k==='y'?input.value:m.y);};l.append(input);coords.append(l);}advanced.append(coords);panel.append(advanced);
      panel.append(this.button('Rimuovi indicatore',()=>{const index=this.selected;this.selected=Math.min(index,c.markers.length-2);this.save({...c,markers:c.markers.filter((_,n)=>n!==index)});}));root.append(panel);
    }
  }
  class Floorplan extends HTMLElement{
    static getStubConfig(){return {image:'',markers:[]};}
    static getConfigElement(){return node(TAG+'-editor');}
    constructor(){
      super();this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML=`<style>
        :host{display:block}[hidden]{display:none!important}ha-card{background:#172a3d;border:1px solid #dbeafe35;border-radius:21px;overflow:hidden;color:#f1f5f9;position:relative}img{width:100%;display:block}button{position:absolute;transform:translate(-50%,-50%);border-radius:999px;color:#f8fafc;background:#0d192ad9;border:1px solid #ebf5ff70;box-shadow:0 2px 6px #0005;min-width:32px;min-height:28px;padding:4px 8px;font:inherit;cursor:pointer;white-space:nowrap;font-size:12px}button.active{color:#fbbf24}button.temperature{font-weight:650;font-variant-numeric:tabular-nums}ha-icon{--mdc-icon-size:20px}.empty{padding:20px;text-align:center}
      </style><ha-card><img alt="Planimetria della casa" data-ar-alt="Planimetria della casa" hidden><div class="empty" data-ar-text="Configura la tua immagine e gli indicatori.">Configura la tua immagine e gli indicatori.</div><div class="markers"></div></ha-card>`;
    }
    setConfig(c){this.c={...c,markers:Array.isArray(c.markers)?c.markers:[]};this._renderRefs=null;this.render();}
    set hass(h){this.h=h;globalThis.ARGlassI18n.sync(this);if(!this.c)return;const refs=[this._arLocale,h?.states?.['sun.sun']?.state,...this.c.markers.map(m=>h?.states?.[m?.entity])];if(!this._renderRefs||refs.length!==this._renderRefs.length||refs.some((x,n)=>x!==this._renderRefs[n])){this._renderRefs=refs;this.render();}}
    render(){
      if(!this.c)return;const c=this.c,root=this.shadowRoot;
      const image=this.h?.states?.['sun.sun']?.state==='below_horizon'&&c.night_image?c.night_image:c.image;
      const path=imagePath(image)||imagePath(c.image),usable=!!path;
      const img=root.querySelector('img'),empty=root.querySelector('.empty');
      img.onload=()=>{if(this._mapPath!==path)return;this._mapLoaded=true;img.hidden=false;empty.hidden=true;root.querySelector('.markers').hidden=false;};
      img.onerror=()=>{if(this._mapPath!==path)return;this._mapLoaded=false;img.hidden=true;empty.hidden=false;empty.textContent=tr(this,'Immagine non caricata. Verifica il percorso.');root.querySelector('.markers').hidden=true;};
      if(this._mapPath!==path){this._mapPath=path;this._mapLoaded=false;img.hidden=true;empty.hidden=false;empty.textContent=tr(this,usable?'Caricamento immagine…':'Configura la tua immagine e gli indicatori.');if(usable)img.src=path;else img.removeAttribute('src');}
      if(!usable){img.hidden=true;empty.hidden=false;empty.textContent=tr(this,'Configura la tua immagine e gli indicatori.');}
      const markers=root.querySelector('.markers');markers.hidden=!usable||img.hidden;markers.replaceChildren();
      if(!usable)return;
      for(const m of c.markers||[]){
        if(!m||typeof m.entity!=='string')continue;
        const e=this.h?.states?.[m.entity];if(!e)continue;
        const b=node('button');b.style.left=point(m.x)+'%';b.style.top=point(m.y)+'%';
        const destination=roomDestination(m,e,globalThis.location?.pathname),temperature=isTemperature(m.entity,e),unit=e.attributes?.unit_of_measurement||'';
        b.title=e.attributes?.friendly_name||m.entity;if(destination)b.title+=' · '+tr(this,'Apri stanza');b.setAttribute('aria-label',b.title);
        if(temperature&&(m.show_value||destination)){const raw=e.state,n=Number(raw);b.textContent=(raw!==''&&Number.isFinite(n)?n.toLocaleString(this.h?.locale?.language||this.h?.language||'en',{maximumFractionDigits:1}):'—')+(unit?' '+unit:'');b.classList.add('temperature');}
        else if(m.show_value)b.textContent=e.state+(unit?' '+unit:'');
        else {const i=node('ha-icon');i.setAttribute('icon',m.icon||e.attributes?.icon||'mdi:circle');b.append(i);}
        b.classList.toggle('active',e.state==='on');
        b.onclick=()=>this.activateMarker(m);
        markers.append(b);
      }
    }
    activateMarker(m){
      const path=roomDestination(m,this.h?.states?.[m.entity],globalThis.location?.pathname);
      if(path){history.pushState(null,'',path);window.dispatchEvent(new CustomEvent('location-changed',{detail:{replace:false}}));}
      else this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:m.entity},bubbles:true,composed:true}));
    }
    getGridOptions(){return {columns:12,rows:'auto',min_columns:6};}
  }
  globalThis.ARGlassFloorplan={imagePath,point,isTemperature,roomDestination,roomOptionsFromConfig};
  customElements.define(TAG+'-editor',FloorplanEditor);
  customElements.define(TAG,Floorplan);
  (window.customCards ||= []).push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Planimetria");},get description(){return tr(null,"Immagini personali giorno e notte e indicatori posizionabili.");}});
})();
