(() => {
'use strict';
const tr=globalThis.ARGlassI18n.t;

const TAG='ar-glass-universal-security', EDITOR='ar-glass-universal-security-editor';
const doors=[];
const motions=[];
const tampers=[];
const defaults={name:'',ring:'',blink:'',ring_camera:'',blink_camera:'',doors,motions,tampers,show_tamper:true,blink_snapshot:false};
const titles={disarmed:'Disattivato',armed_home:'In casa',armed_away:'Fuori casa',armed_night:'Notte',armed_vacation:'Vacanza',armed_custom_bypass:'Personalizzato',arming:'Attivazione in corso',disarming:'Disattivazione in corso',pending:'In attesa',triggered:'ALLARME ATTIVO',unavailable:'Non disponibile',unknown:'Stato sconosciuto'};
const ok=e=>e&&!['unknown','unavailable',''].includes(e.state);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const icon=(name)=>{const n=el('ha-icon');n.setAttribute('icon',name);return n;};
const btn=(label,ic,fn,disabled=false)=>{const b=el('button','action');b.type='button';b.append(icon(ic),el('span','',label));b.disabled=!!disabled;b.addEventListener('click',fn);return b;};
const more=(host,id)=>host.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));
const safeList=(a,fallback)=>Array.isArray(a)?[...new Set(a.filter(x=>typeof x==='string'&&x.startsWith('binary_sensor.')))]:[...fallback];
const cfg=c=>({...defaults,...c,ring:/^alarm_control_panel\.[a-z0-9_]+$/.test(c.ring||'')?c.ring:'',blink:/^alarm_control_panel\.[a-z0-9_]+$/.test(c.blink||'')?c.blink:'',ring_camera:/^camera\.[a-z0-9_]+$/.test(c.ring_camera||'')?c.ring_camera:'',blink_camera:/^camera\.[a-z0-9_]+$/.test(c.blink_camera||'')?c.blink_camera:'',doors:safeList(c.doors,doors),motions:safeList(c.motions,motions),tampers:safeList(c.tampers,tampers)});
const style=`:host{display:block;min-width:0}ha-card{box-sizing:border-box;width:100%;height:auto;min-width:0;padding:16px;border:1px solid #dbeafe30;border-radius:22px;background:linear-gradient(145deg,#293e55,#17283c 85%);color:#f1f5f9;box-shadow:0 6px 20px #0003;backdrop-filter:blur(8px);overflow:hidden}*{box-sizing:border-box}.head,.line,.status{display:flex;align-items:center;gap:10px;min-width:0}.head{margin-bottom:14px}.head ha-icon{--mdc-icon-size:30px;color:#6ee7b7}.title{font-size:19px;font-weight:650;overflow-wrap:anywhere}.sub{color:#b4c3d6;font-size:12px}.panel{padding:12px;background:#ffffff09;border:1px solid #ffffff20;border-radius:16px;margin-top:10px;min-width:0}.status{justify-content:space-between;flex-wrap:wrap;margin:8px 0 12px}.state{font-size:18px;font-weight:650}.actions{display:grid;grid-template-columns:repeat(var(--cols,3),minmax(0,1fr));gap:7px}.action{font:inherit;font-size:12px;line-height:1.2;color:#f1f5f9;background:#ffffff0b;border:1px solid #ffffff24;border-radius:12px;min-width:0;width:100%;height:68px;padding:5px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px;cursor:pointer;text-align:center;overflow-wrap:anywhere}.action ha-icon{--mdc-icon-size:23px;color:#7dd3fc}.action:disabled{opacity:.42;cursor:default}.action.active{border-color:#6ee7b7;background:#6ee7b71a}.action:focus-visible,.line:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}.section{font-size:14px;font-weight:650;margin-bottom:8px}.line{width:100%;text-align:left;background:none;color:inherit;border:0;border-bottom:1px solid #ffffff12;padding:9px 0;font:inherit;cursor:pointer}.line:last-child{border-bottom:0}.line ha-icon{--mdc-icon-size:20px;flex-shrink:0}.label{flex:1;min-width:0;font-size:13px;overflow-wrap:anywhere}.value{font-size:12px;text-align:right;max-width:45%;overflow-wrap:anywhere}.green{color:#6ee7b7}.amber{color:#facc75}.red{color:#f87171}.muted{color:#a7b6c8}.camera{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:8px}.camera .panel{margin:0}.photo{display:block;width:100%;aspect-ratio:16/9;object-fit:contain;background:#101b2b;border-radius:10px;margin:9px 0}.notice{font-size:12px;color:#facc75;white-space:normal;margin-top:8px;overflow-wrap:anywhere}.camera .action{height:56px;margin-top:8px}.name{font-size:14px;font-weight:600;overflow-wrap:anywhere}@container (max-width:260px){.actions{grid-template-columns:1fr}}`;
class Security extends HTMLElement {
 static getConfigElement(){return document.createElement(EDITOR);}
 static getStubConfig(){return {type:'custom:'+TAG,...defaults};}
 constructor(){super();this.attachShadow({mode:'open'});this._busy=new Set();this._msg='';}
 setConfig(c){this._c=cfg(c||{});this._renderRefs=null;this.render();}
 set hass(h){this._h=h;globalThis.ARGlassI18n.sync(this);if(!this._c)return;const c=this._c,ids=[c.ring,c.blink,c.ring_camera,c.blink_camera,...c.doors,...c.motions,...c.tampers];const refs=[this._arLocale,!!h?.services?.blink?.trigger_camera,...ids.map(id=>h?.states?.[id])];if(!this._renderRefs||refs.some((x,n)=>x!==this._renderRefs[n])||refs.length!==this._renderRefs.length){this._renderRefs=refs;this.render();}}
 getCardSize(){return 15;}
 getGridOptions(){return {columns:12,min_columns:6,rows:'auto',min_rows:3};}
 connectedCallback(){this.render();}
 _entity(id){return this._h?.states?.[id];}
 async service(domain,service,id){if(this._busy.has(id)||!this._h?.callService||!ok(this._entity(id)))return;
 const e=this._entity(id),c=this._c;
 if(domain==='alarm_control_panel'){const mode={alarm_arm_home:[1,'armed_home'],alarm_arm_away:[2,'armed_away']}[service];if(!mode||![c.ring,c.blink].includes(id)||!/^alarm_control_panel\.[a-z0-9_]+$/.test(id)||!(Number(e.attributes?.supported_features)&mode[0])||[mode[1],'arming','disarming','pending','triggered'].includes(e.state))return;if(e.attributes?.code_arm_required!==false){more(this,id);return;}if(!window.confirm(tr(this,'Confermi l’attivazione dell’allarme?')))return;}
 else if(domain!=='blink'||service!=='trigger_camera'||id!==c.blink_camera||!c.blink_snapshot||!this._h.services?.blink?.trigger_camera)return;
 this._busy.add(id);this._msg='';this.render();try{await this._h.callService(domain,service,{entity_id:id});this._msg=domain==='blink'?tr(this,"Richiesta foto inviata; la nuova immagine può richiedere tempo."):tr(this,"Comando inviato; attendere lo stato confermato.");}catch(err){this._msg=tr(this,"Comando non riuscito: ")+(err?.message||'errore');}finally{this._busy.delete(id);this.render();}}
 alarm(id,name,isBlink){const p=el('div','panel');const e=this._entity(id);const h=el('div','head');h.append(icon('mdi:shield-home-outline'),el('div','name',name));p.append(h);const state=el('div','status');state.append(el('span','state '+(!ok(e)?'muted':e.state==='triggered'?'red':e.state==='disarmed'?'green':'amber'),titles[e?.state]?tr(this,titles[e.state]):e?.state||tr(this,"Entità assente")));p.append(state);const a=el('div','actions');const feats=Number(e?.attributes?.supported_features)||0;const modes=[];if(feats&1)modes.push([tr(this,"In casa"),'mdi:home','alarm_arm_home','armed_home']);if(feats&2)modes.push([tr(this,"Fuori casa"),'mdi:shield-lock-outline','alarm_arm_away','armed_away']);a.style.setProperty('--cols',String(modes.length+1));for(const [label,ic,svc,target] of modes){const b=btn(label,ic,()=>{if(!ok(this._entity(id)))return;const x=this._entity(id);if(x.attributes?.code_arm_required!==false){more(this,id);return;}this.service('alarm_control_panel',svc,id);},!ok(e)||this._busy.has(id)||e?.state===target||['arming','disarming','pending','triggered'].includes(e?.state));if(e?.state===target)b.classList.add('active');a.append(b);}const dis=btn(tr(this,"Disattiva"),'mdi:shield-off-outline',()=>more(this,id),!ok(e)||e?.state==='disarmed');if(e?.state==='disarmed')dis.classList.add('active');a.append(dis);p.append(a);const detail=btn(tr(this,"Pannello allarme"),'mdi:shield-key-outline',()=>more(this,id),!e);detail.style.height='43px';detail.style.marginTop='8px';p.append(detail);if(!isBlink)p.append(el('div','sub',tr(this,"Disattivazione tramite pannello nativo: il PIN resta gestito da Home Assistant.")));return p;}
 group(name,ids,kind){const p=el('div','panel');p.append(el('div','section',name));for(const id of ids){const e=this._entity(id);const on=e?.state==='on',off=e?.state==='off';const valid=on||off;const label=e?.attributes?.friendly_name||id;const text=!valid?tr(this,"Non disponibile"):kind==='door'?(on?tr(this,"Aperta"):tr(this,"Chiusa")):kind==='motion'?(on?tr(this,"Movimento"):tr(this,"Nessun movimento")):(on?tr(this,"Manomissione"):tr(this,"Regolare"));const color=!valid?'muted':on?(kind==='motion'?'amber':'red'):'green';const b=el('button','line');b.type='button';const i=icon(kind==='door'?(on?'mdi:door-open':'mdi:door-closed'):kind==='motion'?'mdi:motion-sensor':'mdi:shield-alert-outline');i.classList.add(color);b.append(i,el('span','label',label),el('span','value '+color,text));b.addEventListener('click',()=>more(this,id));p.append(b);}if(!ids.length)p.append(el('div','sub',tr(this,"Nessun sensore selezionato")));return p;}
 camera(id,name,blink){const p=el('div','panel');const e=this._entity(id);p.append(el('div','name',name),el('div','sub',!ok(e)?tr(this,"Non disponibile"):blink?tr(this,"Ultima fotografia"):tr(this,"Diretta tramite pannello nativo")));if(blink&&ok(e)){const path=e.attributes?.entity_picture;if(typeof path==='string'&&path.startsWith('/api/camera_proxy/')){if(!this._photo||this._photoPath!==path){this._photo=el('img','photo');this._photo.alt=tr(this,"Ultima fotografia disponibile");this._photo.src=path;this._photoPath=path;const photo=this._photo;photo.addEventListener('error',()=>{photo.hidden=true;});}p.append(this._photo);}}p.append(btn(blink?tr(this,"Apri fotografia"):tr(this,"Apri telecamera"),blink?'mdi:camera':'mdi:video',()=>more(this,id),!e));if(blink&&this._c.blink_snapshot){p.append(btn(tr(this,"Scatta nuova foto"),'mdi:camera-refresh-outline',()=>{if(ok(this._entity(id)))this.service('blink','trigger_camera',id);},!ok(e)||this._busy.has(id)||!this._h?.services?.blink?.trigger_camera));}return p;}
 render(){if(!this._c||!this._h)return;const s=this.shadowRoot;const css=el('style');css.textContent=style;const card=el('ha-card');card.style.containerType='inline-size';const h=el('div','head');const label=el('div');label.append(el('div','title',this._c.name||tr(this,'Sicurezza casa')),el('div','sub','AR Glass Dashboard · '+tr(this,'Centro sicurezza')));h.append(icon('mdi:shield-home-outline'),label);card.append(h);for(const [id,n,b] of [[this._c.ring,tr(this,"Allarme principale"),false],[this._c.blink,tr(this,"Allarme secondario"),true]])if(id)card.append(this.alarm(id,n,b));card.append(this.group(tr(this,"Porte e finestre"),this._c.doors,'door'),this.group(tr(this,"Movimento"),this._c.motions,'motion'));if(this._c.show_tamper)card.append(this.group(tr(this,"Antimanomissione"),this._c.tampers,'tamper'));const cameras=el('div','camera');if(this._c.ring_camera)cameras.append(this.camera(this._c.ring_camera,tr(this,"Telecamera principale"),false));if(this._c.blink_camera)cameras.append(this.camera(this._c.blink_camera,tr(this,"Telecamera secondaria"),true));if(cameras.children.length){const p=el('div','panel');p.append(el('div','section',tr(this,"Telecamere")),cameras);card.append(p);}if(this._msg){const n=el('div','notice',this._msg);n.setAttribute('role','status');card.append(n);}s.replaceChildren(css,card);}
}
class Editor extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});}
 setConfig(c){this._c=cfg(c||{});this.draw();}
 set hass(h){const changed=this._arLocale!==globalThis.ARGlassI18n.language(h);this._h=h;globalThis.ARGlassI18n.sync(this);if((changed||!this.shadowRoot.children.length)&&this._c)this.draw();}
 change(k,v){this._c={...this._c,[k]:v};this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:this._c},bubbles:true,composed:true}));}
 draw(){if(!this._c||!this._h)return;const s=this.shadowRoot;const css=el('style');css.textContent=':host{display:block}label{display:block;margin:10px 0 4px;font-size:13px;font-weight:600}input[type=text],select{box-sizing:border-box;width:100%;padding:10px;border:1px solid var(--divider-color,#888);border-radius:8px;background:var(--card-background-color,#263748);color:var(--primary-text-color,#fff);font:inherit}details{margin:12px 0;border:1px solid var(--divider-color,#888);padding:10px;border-radius:8px}summary{cursor:pointer;font-weight:600} .check{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:400;overflow-wrap:anywhere}.hint{font-size:12px;color:var(--secondary-text-color,#aaa)}';const form=el('div');const input=el('input');input.type='text';input.value=this._c.name||'';input.addEventListener('change',()=>this.change('name',input.value));form.append(el('label','',tr(this,"Nome")),input);const all=Object.values(this._h.states||{});for(const [key,title,domain] of [['ring',tr(this,"Allarme Ring"),'alarm_control_panel.'],['blink',tr(this,"Allarme Blink"),'alarm_control_panel.'],['ring_camera',tr(this,"Telecamera Ring"),'camera.'],['blink_camera',tr(this,"Telecamera Blink"),'camera.']]){const select=el('select');const empty=el('option','',tr(this,"Nessuno"));empty.value='';select.append(empty);const ids=new Set(all.filter(x=>x.entity_id.startsWith(domain)).map(x=>x.entity_id));if(this._c[key])ids.add(this._c[key]);for(const id of [...ids].sort()){const o=el('option','',this._h.states[id]?.attributes?.friendly_name||id);o.value=id;select.append(o);}select.value=this._c[key]||'';select.addEventListener('change',()=>this.change(key,select.value));form.append(el('label','',title),select);}for(const [key,title] of [['show_tamper',tr(this,"Mostra antimanomissione")],['blink_snapshot',tr(this,"Mostra pulsante acquisizione Blink")]]){const label=el('label','check');const ch=el('input');ch.type='checkbox';ch.checked=!!this._c[key];ch.addEventListener('change',()=>this.change(key,ch.checked));label.append(ch,el('span','',title));form.append(label);}for(const [key,title,classes] of [['doors',tr(this,"Porte e finestre"),['door','window','opening']],['motions',tr(this,"Movimento"),['motion','occupancy']],['tampers',tr(this,"Antimanomissione"),['tamper']]]){const d=el('details');d.append(el('summary','',title+tr(this," · seleziona entità")));const ids=new Set([...this._c[key],...all.filter(x=>x.entity_id.startsWith('binary_sensor.')&&classes.includes(x.attributes?.device_class)).map(x=>x.entity_id)]);for(const id of [...ids].sort()){const label=el('label','check');const ch=el('input');ch.type='checkbox';ch.checked=this._c[key].includes(id);ch.addEventListener('change',()=>{const v=new Set(this._c[key]);ch.checked?v.add(id):v.delete(id);this.change(key,[...v]);});label.append(ch,el('span','',(this._h.states[id]?.attributes?.friendly_name||id)+' · '+id));d.append(label);}form.append(d);}form.append(el('p','hint',tr(this,"Nessun PIN viene salvato. I comandi di disattivazione aprono il pannello nativo.")));s.replaceChildren(css,form);}
}
if(!customElements.get(EDITOR))customElements.define(EDITOR,Editor);if(!customElements.get(TAG))customElements.define(TAG,Security);window.customCards=window.customCards||[];if(!window.customCards.some(x=>x.type===TAG))window.customCards.push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Centro sicurezza");},get description(){return tr(null,"Ring, Blink, sensori e telecamere");},preview:true});
})();


/* AR_SECURITY_110 */
(() => {
'use strict';
const tr=globalThis.ARGlassI18n.t;


const Base = customElements.get('ar-glass-universal-security');

if (!Base) throw new Error('Security base missing');

const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
};

function counts(h, ids) {
    const a = {on:0, off:0, unknown:0, total:0};

    for (const id of new Set(
        Array.isArray(ids) ? ids : []
    )) {
        a.total++;
        const state = h?.states?.[id]?.state;

        if (state === 'on') a.on++;
        else if (state === 'off') a.off++;
        else a.unknown++;
    }
    return a;
}

function status(a, on, off, scope) {
    if (!a.total) return tr(scope,'Non configurati');

    return [
        a.on ? a.on+' '+on : '',
        a.off ? a.off+' '+off : '',
        a.unknown ? a.unknown+tr(scope,' N/D') : ''
    ].filter(Boolean).join(' · ');
}

class Quick extends Base {

    getCardSize() { return 5; }

    group() {
        const n = el('div');
        n.hidden = true;
        return n;
    }

    camera() {
        const n = el('div');
        n.hidden = true;
        return n;
    }

    render() {
        super.render();

        const root = this.shadowRoot;
        if (!root || !this._c || !this._h) return;

        const card = root.querySelector('ha-card');
        if (!card) return;

        const css = el('style');

        css.textContent = `
        .panel{
            padding:10px!important;
            margin-bottom:8px!important;
        }
        .action{
            min-height:38px!important;
            padding:6px!important;
            font-size:11px!important;
            gap:4px!important;
        }
        .action ha-icon{
            --mdc-icon-size:20px;
        }
        .ar-sec-overview{
            margin-top:10px;
            padding:10px;
            border:1px solid rgba(255,255,255,.12);
            border-radius:14px;
        }
        .ar-sec-row{
            display:flex;
            justify-content:space-between;
            align-items:center;
            gap:8px;
            padding:7px 0;
            font-size:12px;
        }
        .ar-sec-value{
            text-align:right;
            font-weight:600;
        }
        .ar-sec-link{
            display:block;
            text-align:center;
            padding:12px;
            margin-top:8px;
            border-radius:12px;
            background:rgba(255,255,255,.05);
            border:1px solid rgba(255,255,255,.12);
            color:var(--primary-text-color);
            text-decoration:none;
            font-size:13px;
            font-weight:600;
        }
        `;

        root.append(css);

        const overview = el('div','ar-sec-overview');

        for (const [name,ids,on,off] of [
            [tr(this,"Porte e finestre"),this._c.doors,
             tr(this,'aperte'),tr(this,'chiuse')],
            [tr(this,"Movimento"),this._c.motions,
             tr(this,'attivi'),tr(this,'inattivi')],
            [tr(this,"Antimanomissione"),this._c.tampers,
             tr(this,'anomalie'),tr(this,'regolari')]
        ]) {
            const a = counts(this._h,ids);

            const row = el('div','ar-sec-row');

            const value = el(
                'span','ar-sec-value',
                status(a,on,off,this)
            );

            value.style.color =
                a.on || a.unknown || !a.total
                ? '#ffd080' : '#8ce5b5';

            row.append(el('span','',name),value);
            overview.append(row);
        }

        const link = el(
            'a','ar-sec-link',
            tr(this,"Apri centro sicurezza →")
        );

        link.href = this._c.navigation_path || '/ar-glass-universal/sicurezza';

        card.append(overview,link);
    }
}

class Wide extends Base {

    render() {
        super.render();

        const root = this.shadowRoot;

        if (!root || !this._c || !this._h) return;

        const panels = Array.from(
            root.querySelectorAll('.panel')
        );

        const parents = new Set(
            panels.map(p => p.parentElement)
            .filter(Boolean)
        );

        for (const parent of parents) {
            const children = [...parent.children];

            parent.style.display = 'grid';
            parent.style.gridTemplateColumns =
                'repeat(auto-fit,minmax(min(100%,max(300px,46%)),1fr))';

            parent.style.gap = '12px';
            parent.style.alignItems = 'start';
            parent.style.minWidth = '0';

            for (const child of children) {
                if (!panels.includes(child)) {
                    child.style.gridColumn = '1 / -1';
                }
            }
        }

        for (const p of panels) {
            p.style.margin = '0';
            p.style.minWidth = '0';
            p.style.boxSizing = 'border-box';

            const heading = p.querySelector('.section');
            const title = heading?.textContent || '';

            if (!title.toLowerCase()
                .includes('antimanomissione')) continue;

            const a = counts(this._h,this._c.tampers);
            const warning = a.on || a.unknown || !a.total;

            const details = el('details');

            details.style.cssText = `
                grid-column:1/-1;
                min-width:0;
                padding:12px;
                border-radius:16px;
                border:1px solid rgba(255,255,255,.12);
            `;

            const label = el(
                'summary','',
                tr(this,"Antimanomissione · ") +
                status(a,tr(this,'anomalie'),tr(this,'regolari'))
            );

            label.style.cssText = `
                cursor:pointer;
                font-size:14px;
                font-weight:700;
                color:${warning?'#ffd080':'#8ce5b5'};
            `;

            details.open =
                Boolean(warning || this._arTamperOpen);

            label.addEventListener('click',() => {
                this._arTamperOpen = !details.open;
            });

            p.parentNode.insertBefore(details,p);
            details.append(label,p);

            p.style.marginTop = '12px';
        }

        for (const img of root.querySelectorAll('img')) {
            img.style.maxWidth = '100%';
        }
    }
}

if (!customElements.get('ar-glass-universal-security-quick'))
    customElements.define('ar-glass-universal-security-quick',Quick);

if (!customElements.get('ar-glass-universal-security-wide'))
    customElements.define('ar-glass-universal-security-wide',Wide);

})();


/* AR_SECURITY_111 */
(() => {
const tr=globalThis.ARGlassI18n.t;

    for (const tag of [
        'ar-glass-universal-security-quick',
        'ar-glass-universal-security-wide'
    ]) {
        const Card = customElements.get(tag);
        if (!Card) continue;

        const original = Card.prototype.render;

        Card.prototype.render = function() {
            original.call(this);

            if (!this.shadowRoot) return;

            for (const b of this.shadowRoot
                .querySelectorAll('button')) {

                if (b.textContent.trim() !==
                    'Pannello allarme') continue;

                const rules = {
                    'display': 'flex',
                    'flex-direction': 'row',
                    'align-items': 'center',
                    'justify-content': 'center',
                    'gap': '10px',
                    'min-height': '44px',
                    'height': 'auto',
                    'padding': '10px 14px',
                    'box-sizing': 'border-box',
                    'line-height': '1.4'
                };

                for (const [k,v] of
                    Object.entries(rules)) {
                    b.style.setProperty(k,v,'important');
                }

                const icon = b.querySelector('ha-icon');
                if (icon) {
                    icon.style.flexShrink = '0';
                }
            }
        };
    }
})();
