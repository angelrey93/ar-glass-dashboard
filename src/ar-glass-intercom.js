
(() => {
const tr=globalThis.ARGlassI18n.t;

const defaults = {name:'', stream:'', ding:'', door:'', duration:120};
class ARGlassIntercom extends HTMLElement {
  static getStubConfig(){return {...defaults};}
  static getConfigElement(){return document.createElement('ar-glass-universal-intercom-editor');}
  constructor(){super();this.attachShadow({mode:'open'});this._hide=()=>{if(document.hidden)this.stop();};}
  setConfig(config){this.stop();this.c={...defaults,...config};this.c.duration=Math.max(15,Math.min(120,Number(this.c.duration)||120));this.render();this.update();}
  set hass(h){const changed=this._arLocale!==globalThis.ARGlassI18n.language(h);this._hass=h;globalThis.ARGlassI18n.sync(this);if(changed&&this.c&&!this.player)this.render();if(this.player)this.player.hass=h;this.update();}
  connectedCallback(){document.addEventListener('visibilitychange',this._hide);clearInterval(this.idleTimer);this.idleTimer=setInterval(()=>this.update(),1000);this.update();}
  disconnectedCallback(){document.removeEventListener('visibilitychange',this._hide);clearInterval(this.idleTimer);this.stop();}
  getCardSize(){return 2;}
  getGridOptions(){return {columns:12,rows:2,min_columns:6,min_rows:2};}
  $(id){return this.shadowRoot.getElementById(id);}
  render(){this.shadowRoot.innerHTML=`<style>
    :host{display:block;min-width:0}*{box-sizing:border-box}ha-card{padding:12px;border:1px solid #ffffff25;border-radius:17px;background:linear-gradient(145deg,#293e55,#17283c);color:#f1f5f9;min-width:0;box-shadow:none}.top{display:flex;align-items:center;gap:10px;margin-bottom:10px}.top ha-icon{color:#7dd3fc;--mdc-icon-size:23px}.txt{min-width:0;flex:1}.name{font-size:14px;font-weight:650;overflow-wrap:anywhere}.status{font-size:12px;color:#b8c9da;overflow-wrap:anywhere}.status.ring{color:#facc75}.status.active{color:#6ee7b7}.actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}button{min-width:0;min-height:42px;padding:5px 3px;border:1px solid #ffffff24;border-radius:10px;background:#ffffff0b;color:inherit;display:flex;justify-content:center;align-items:center;gap:5px;font:inherit;font-size:12px;cursor:pointer}button ha-icon{--mdc-icon-size:18px;flex-shrink:0}button span{overflow-wrap:anywhere}button:disabled{opacity:.38;cursor:default}#answer{color:#6ee7b7}#end{color:#fca5a5}#door{color:#7dd3fc}#player{margin-top:5px}#player:empty{display:none}#sound{min-height:32px;margin-top:5px;width:100%}#sound[hidden]{display:none}.note{font-size:11px;color:#facc75;margin-top:6px;overflow-wrap:anywhere}.note:empty{display:none} @media(max-width:340px){button{flex-direction:column;gap:2px}}
    </style><ha-card><div class="top"><ha-icon icon="mdi:phone-in-talk"></ha-icon><div class="txt"><div class="name" id="name"></div><div class="status" id="status">${tr(this,"In attesa")}</div></div></div><div class="actions"><button id="answer"><ha-icon icon="mdi:phone"></ha-icon><span>${tr(this,"Rispondi")}</span></button><button id="end"><ha-icon icon="mdi:phone-hangup"></ha-icon><span>${tr(this,"Termina")}</span></button><button id="door"><ha-icon icon="mdi:door-open"></ha-icon><span>${tr(this,"Apri")}</span></button></div><div id="player"></div><button id="sound" hidden>${tr(this,"Riattiva audio")}</button><div class="note" id="note" role="status"></div></ha-card>`;
    this.$('name').textContent=this.c.name||tr(this,'Citofono');this.$('answer').onclick=()=>this.start();this.$('end').onclick=()=>this.stop();this.$('door').onclick=()=>this.openDoor();this.$('sound').onclick=async()=>{const v=this.player?.video;if(v){try{v.muted=false;await v.play();this.update();}catch{this.note(tr(this,"Audio bloccato dal browser."));}}};
  }
  note(s){if(this.$('note'))this.$('note').textContent=s;}
  update(){if(!this.$('status')||!this.c)return;const s=this._hass?.states||{};const e=s[this.c.ding];const isMqtt=(this.c.ding||'').startsWith('binary_sensor.');
    const timestamp=Date.parse(
      isMqtt?e?.last_changed:(e?.state||'')
    );const age=Date.now()-timestamp;const ringing=isMqtt
      ? e?.state==='on'
      : Number.isFinite(age)&&age>=0&&age<45000;const p=this.player;const connected=p?.pc?.connectionState==='connected'&&p?.video?.srcObject?.getAudioTracks?.().length>0;const status=this.$('status');status.textContent=p?(connected?tr(this,"Conversazione · "):tr(this,"Connessione · "))+Math.max(0,Math.ceil((this.until-Date.now())/1000))+' s':ringing?tr(this,"Chiamata in arrivo"):e&&e.state!=='unavailable'?tr(this,"In attesa"):tr(this,"Evento non disponibile");status.className='status '+(p?'active':ringing?'ring':'');this.$('answer').disabled=!!p||!this._hass;this.$('end').disabled=!p;const d=s[this.c.door];this.$('door').disabled=!!this.busy||!d||d.state==='unavailable';this.$('sound').hidden=!(p?.video?.srcObject&&(p.video.muted||p.video.paused));}
  start(){if(this.player||!this._hass||!this.c.stream)return;if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){this.note(tr(this,"Apri Home Assistant in HTTPS per il microfono."));return;}if(!customElements.get('webrtc-camera')){this.note(tr(this,"WebRTC Camera non caricato: controlla la risorsa."));return;}this.note('');const p=document.createElement('webrtc-camera');this.tracks=new Set();const tracks=this.tracks;this.player=p;this.until=Date.now()+this.c.duration*1000;
    try{p.setConfig({url:this.c.stream,mode:'webrtc',media:'audio,microphone',background:false,intersection:0,muted:false,ui:false,digital_ptz:false,style:'ha-card {background:transparent!important;border:0!important;box-shadow:none!important;} .player {height:1px!important;background:transparent!important;overflow:hidden;} video {height:1px!important;opacity:0;} .header {position:static!important;font-size:11px;color:var(--secondary-text-color,#b8c9da);overflow-wrap:anywhere;} .mode {pointer-events:none!important;} .status {overflow-wrap:anywhere;}' });
    // Guard a permission request that resolves after the user ends a call.
    p.createOffer=async pc=>{try{const m=await navigator.mediaDevices.getUserMedia({audio:true});for(const t of m.getTracks()){if(this.player!==p||pc.signalingState==='closed'){t.stop();continue;}tracks.add(t);try{pc.addTransceiver(t,{direction:'sendonly'});}catch{t.stop();}}}catch{if(this.player===p)this.note(tr(this,"Microfono non autorizzato: ascolto soltanto."));}if(this.player!==p||pc.signalingState==='closed')return {sdp:''};pc.addTransceiver('audio',{direction:'recvonly'});try{const offer=await pc.createOffer();if(this.player!==p||pc.signalingState==='closed')return {sdp:''};await pc.setLocalDescription(offer);return offer;}catch{if(this.player===p)this.note(tr(this,"Connessione audio non riuscita."));return {sdp:''};}};
    p.hass=this._hass;this.$('player').appendChild(p);this.update();}catch{this.stop(tr(this,"Impossibile avviare WebRTC."));return;}
    this.stopTimer=setTimeout(()=>this.stop(tr(this,"Tempo massimo raggiunto.")),this.c.duration*1000);this.updateTimer=setInterval(()=>{if(Date.now()>=this.until)this.stop(tr(this,"Tempo massimo raggiunto."));else this.update();},500);}
  stop(message=''){clearTimeout(this.stopTimer);clearInterval(this.updateTimer);const p=this.player;this.player=null;if(p){for(const t of this.tracks||[])t.stop();try{p.remove();clearTimeout(p.disconnectTID);clearTimeout(p.reconnectTID);p.ondisconnect?.();}catch{} }this.tracks=null;this.note(message);this.update();}
  async openDoor(){if(this.busy||!this._hass||!this._hass.states[this.c.door]||!window.confirm(tr(this,"Vuoi aprire il porta?")))return;this.busy=true;this.update();try{await this._hass.callService('button','press',{entity_id:this.c.door});this.note(tr(this,"Comando di apertura inviato."));}catch{this.note(tr(this,"Apertura non riuscita."));}finally{this.busy=false;this.update();}}
}
class ARGlassIntercomEditor extends HTMLElement{
  constructor(){super();this.attachShadow({mode:'open'});}
  setConfig(c){this.c={...defaults,...c};this.render();}
  set hass(h){const changed=this._arLocale!==globalThis.ARGlassI18n.language(h);this.h=h;globalThis.ARGlassI18n.sync(this);if(changed&&this.c)this.render();if(this.shadowRoot.querySelector('ha-entity-picker'))this.shadowRoot.querySelectorAll('ha-entity-picker').forEach(e=>e.hass=h);else if(this.c)this.render();}
  render(){if(!this.c)return;this.shadowRoot.innerHTML='<style>:host{display:grid;gap:12px}label{display:grid;gap:5px}input{font:inherit;padding:9px;color:var(--primary-text-color);background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:8px}</style>';
    for(const [key,label,domain] of [['name',tr(this,"Nome")],['stream',tr(this,"Nome stream go2rtc")],['ding',tr(this,"Sensore chiamata"),['event','binary_sensor']],['door',tr(this,"Pulsante apertura"),'button'],['duration',tr(this,"Durata massima (15–120 s)")]]){const l=document.createElement('label');l.textContent=label;let e;if(domain&&customElements.get('ha-entity-picker')){e=document.createElement('ha-entity-picker');e.hass=this.h;e.includeDomains=Array.isArray(domain)?domain:[domain];e.value=this.c[key];e.addEventListener('value-changed',ev=>{if(ev.detail?.value)this.change(key,ev.detail.value);});}else{e=document.createElement('input');e.value=this.c[key];if(key==='duration'){e.type='number';e.min=15;e.max=120;}e.addEventListener('change',()=>this.change(key,key==='duration'?Number(e.value):e.value));}l.appendChild(e);this.shadowRoot.appendChild(l);}}
  change(k,v){this.c={...this.c,[k]:v};this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:this.c},bubbles:true,composed:true}));}
}
if(!customElements.get('ar-glass-universal-intercom-editor'))customElements.define('ar-glass-universal-intercom-editor',ARGlassIntercomEditor);
if(!customElements.get('ar-glass-universal-intercom')){customElements.define('ar-glass-universal-intercom',ARGlassIntercom);window.customCards=window.customCards||[];window.customCards.push({type:'ar-glass-universal-intercom',get name(){return "AR Glass Dashboard · "+tr(null,"Citofono");},get description(){return tr(null,"Ring Intercom Audio con comandi compatti");},preview:false});}
})();


/* AR_INTERCOM_MQTT */
