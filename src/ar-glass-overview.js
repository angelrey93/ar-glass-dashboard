(() => {
const tr=globalThis.ARGlassI18n.t;

  const TAG='ar-glass-universal-overview';
  class Overview extends HTMLElement {
    static getStubConfig(){return {mode:'metric',name:tr(this,"Sensore"),icon:'mdi:chart-line',accent:'#7dd3fc'};}
    static getEditorForm(){return {schema:[
      {name:'mode',selector:{select:{options:[{value:'header',label:tr(this,"Intestazione e meteo")},{value:'room_header',label:tr(this,"Intestazione stanza")},{value:'metric',label:tr(this,"Indicatore")}]}}},
      {name:'name',selector:{text:{}}},{name:'icon',selector:{icon:{}}},{name:'entity',selector:{entity:{}}},
      {name:'accent',selector:{text:{}}},{name:'surface',selector:{text:{}}},{name:'glass',selector:{select:{options:[{value:'soft',label:tr(this,"Leggero")},{value:'classic',label:tr(this,"Classico")},{value:'strong',label:tr(this,"Intenso")}]}}},{name:'subtitle',selector:{text:{}}},{name:'navigation_path',selector:{text:{}}}
    ],computeLabel:f=>tr(this,({mode:'Modalità di visualizzazione',name:'Nome visualizzato',icon:'Icona',entity:'Entità',accent:'Colore icona',surface:'Colore sfondo',glass:'Effetto Glass',subtitle:'Sottotitolo',navigation_path:'Percorso pagina'})[f.name]||f.name)};}
    static getConfigElement(){
      const editor=document.createElement('ar-glass-universal-color-editor');
      editor.setDefinition(this.getEditorForm(),config=>({accent:'#7dd3fc',surface:config.mode==='metric'?'#25384e':'#233b55'}));
      return editor;
    }
    constructor(){
      super();this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML=`<style>
        :host{display:block;min-width:0;container-type:inline-size}[hidden]{display:none!important}ha-card{box-sizing:border-box;color:#f1f5f9;border-radius:21px;border:1px solid rgba(226,232,240,.20);box-shadow:0 6px 20px #0003,inset 0 1px 0 #ffffff1a;backdrop-filter:blur(var(--ar-glass-blur,8px));background:linear-gradient(140deg,var(--ar-glass-surface,rgba(140,179,220,.19)),rgba(18,30,49,.78));padding:13px;min-height:112px;display:flex;gap:10px;align-items:center;cursor:pointer}
        ha-card.header{background:linear-gradient(125deg,var(--ar-glass-surface,rgba(89,148,207,.30)),rgba(15,27,45,.85) 65%,rgba(84,127,164,.20));min-height:84px}
        ha-icon{--mdc-icon-size:34px;color:var(--accent,#7dd3fc);flex-shrink:0}.text{min-width:0;flex:1}.name{font-size:15px;font-weight:650;overflow-wrap:anywhere}.value{font-size:26px;font-weight:700;overflow-wrap:anywhere}.header .name{font-size:clamp(17px,3vw,26px)}.header .value{font-size:12px;color:#b4c3d6;font-weight:normal}.clock{font-size:clamp(22px,4vw,36px);font-weight:700;text-align:right}.weather{font-size:12px;text-align:right;color:#fbbf24;display:flex;align-items:center;justify-content:flex-end;gap:5px}.weather ha-icon{--mdc-icon-size:20px;color:#fbbf24}.room-header .clock{background:#0f172a59;border:1px solid #e2e8f924;border-radius:18px;padding:10px 14px;font-size:clamp(20px,4vw,32px)}
        .right{min-width:0;flex:0 1 auto}.weather{flex-wrap:wrap}.weather span{overflow-wrap:anywhere}
        @container(max-width:370px){ha-card.header{display:grid;grid-template-columns:30px minmax(0,1fr);gap:8px}.header>.right{grid-column:2;display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between}.header .clock{font-size:22px;text-align:left}.header .weather{justify-content:flex-start;text-align:left}.header ha-icon{--mdc-icon-size:26px}.room-header .clock{padding:7px 10px}}
        @container(max-width:220px){ha-card:not(.header){display:grid;grid-template-columns:1fr;gap:5px;padding:11px;align-content:center}.name{font-size:13px}.value{font-size:20px}ha-icon{--mdc-icon-size:25px}}
      </style><ha-card tabindex="0"><ha-icon></ha-icon><div class="text"><div class="name"></div><div class="value"></div></div><div class="right" hidden><div class="clock"></div><div class="weather"><ha-icon id="weather-icon"></ha-icon><span id="weather-text"></span></div></div></ha-card>`;
      this.$=s=>this.shadowRoot.querySelector(s);
      this.$('ha-card').onclick=()=>this.activate();
      this.$('ha-card').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();this.activate();}};
    }
    setConfig(c){this.c=c;this.render();}
    set hass(h){this.h=h;;globalThis.ARGlassI18n.sync(this);this.render();}
    connectedCallback(){this.timer=setInterval(()=>this.render(),15000);}
    disconnectedCallback(){clearInterval(this.timer);}
    render(){
      if(!this.c)return;
      const c=this.c,e=this.h?.states?.[c.entity],a=e?.attributes||{},header=c.mode==='header',roomHeader=c.mode==='room_header';
      this.$('ha-card').classList.toggle('header',header||roomHeader);
      this.$('ha-card').classList.toggle('room-header',roomHeader);
      const surface=/^#[a-f0-9]{6}$/i.test(c.surface||'')?c.surface+({soft:'75',classic:'a8',strong:'dc'}[c.glass]||'a8'):'';
      this.$('ha-card').style.setProperty('--ar-glass-surface',surface);
      this.$('ha-card').style.setProperty('--ar-glass-blur',({soft:4,classic:8,strong:16}[c.glass]||8)+'px');
      this.$('ha-card').style.setProperty('--accent',/^#[a-f0-9]{6}$/i.test(c.accent||'')?c.accent:'#7dd3fc');
      this.$('ha-icon').setAttribute('icon',c.icon||(header?'mdi:home-automation':'mdi:chart-line'));
      const locale=this.h?.locale?.language||this.h?.language||globalThis.navigator?.language||'en',it=locale.toLowerCase().startsWith('it');
      const t=(italian,english)=>it?italian:english;
      this.$('.name').textContent=header?(c.name||t('Seleziona il nome','Choose a name')):(c.name||a.friendly_name||t('Indicatore','Metric'));
      this.$('.right').hidden=!(header||roomHeader);
      const known=e&&!['unknown','unavailable',''].includes(e.state);
      const translated=it?{good:'Buona',medium:'Media',moderate:'Moderata',poor:'Scarsa',bad:'Scarsa',excellent:'Ottima'}:{good:'Good',medium:'Medium',moderate:'Moderate',poor:'Poor',bad:'Poor',excellent:'Excellent'};
      const date=new Date();
      this.$('.value').textContent=roomHeader?(c.subtitle||t('Controlli della stanza','Room controls')):header?date.toLocaleDateString(locale,{weekday:'long',day:'numeric',month:'long'}):known?(translated[e.state]||e.state)+(a.unit_of_measurement?' '+a.unit_of_measurement:''):'—';
      this.$('.clock').textContent=roomHeader?(known?e.state+' '+(a.unit_of_measurement||''):'—'):date.toLocaleTimeString(locale,{hour:'2-digit',minute:'2-digit'});
      const conditions={
        sunny:['mdi:weather-sunny','Soleggiato'],'clear-night':['mdi:weather-night','Sereno'],
        partlycloudy:['mdi:weather-partly-cloudy','Parzialmente nuvoloso'],cloudy:['mdi:weather-cloudy','Nuvoloso'],
        rainy:['mdi:weather-rainy','Pioggia'],pouring:['mdi:weather-pouring','Pioggia intensa'],
        snowy:['mdi:weather-snowy','Neve'],'snowy-rainy':['mdi:weather-snowy-rainy','Nevischio'],
        fog:['mdi:weather-fog','Nebbia'],hail:['mdi:weather-hail','Grandine'],
        lightning:['mdi:weather-lightning','Temporali'],'lightning-rainy':['mdi:weather-lightning-rainy','Temporali e pioggia'],
        windy:['mdi:weather-windy','Vento'],'windy-variant':['mdi:weather-windy-variant','Ventoso'],
        exceptional:['mdi:alert-circle-outline','Meteo eccezionale']
      };
      this.$('.weather').hidden=!header||!known;
      if(header&&known){
        const w=conditions[e.state]||['mdi:weather-cloudy-alert','Meteo non disponibile'];
        const english={sunny:'Sunny','clear-night':'Clear night',partlycloudy:'Partly cloudy',cloudy:'Cloudy',rainy:'Rainy',pouring:'Heavy rain',snowy:'Snowy','snowy-rainy':'Sleet',fog:'Fog',hail:'Hail',lightning:'Thunderstorms','lightning-rainy':'Thunderstorms and rain',windy:'Windy','windy-variant':'Windy',exceptional:'Exceptional weather'};
        const label=it?w[1]:(english[e.state]||'Weather unavailable');
        const temp=Number(a.temperature);
        this.$('#weather-icon').setAttribute('icon',w[0]);
        this.$('#weather-text').textContent=label+(a.temperature!=null&&Number.isFinite(temp)?' · '+temp.toLocaleString(locale,{maximumFractionDigits:1})+' '+(a.temperature_unit||'°C'):'');
      }
    }
    activate(){
      if(/^\/(?!\/)[a-z0-9_/-]+$/i.test(this.c.navigation_path||'')){
        history.pushState(null,'',this.c.navigation_path);window.dispatchEvent(new CustomEvent('location-changed',{detail:{replace:false}}));
      }else if(this.h?.states?.[this.c.entity])this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:this.c.entity},bubbles:true,composed:true}));
    }
    getGridOptions(){return {columns:['header','room_header'].includes(this.c?.mode)?12:6,rows:'auto',min_columns:4};}
  }
  customElements.define(TAG,Overview);
  (window.customCards ||= []).push({type:TAG,get name(){return "AR Glass Dashboard · "+tr(null,"Intestazione e indicatori");}});
})();
