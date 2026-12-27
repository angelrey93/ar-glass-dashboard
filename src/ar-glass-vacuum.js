(() => {
const tr=globalThis.ARGlassI18n.t;

  const TAG = 'ar-glass-universal-vacuum';
  if (customElements.get(TAG)) return;

  const defaults = {
    name: 'Robot',
    entity: '',
    battery: '',
    water: '',
    map: '',
    filter: '',
    side_brush: '',
    main_brush: '',
    total_jobs: '',
    total_area: '',
    last_area: '',
    last_duration: ''
  };

  const optionalFields = [
    ['battery', 'sensor', 'Batteria'],
    ['work_mode', 'select', 'Modalita di pulizia (opzionale)'],
    ['water', 'select', 'Quantita acqua'],
    ['clean_count', 'number', 'Numero di passaggi'],
    ['mop_interval', 'number', 'Intervallo lavaggio mop (min)'],
    ['advanced', 'switch', 'Modalità avanzata'],
    ['preference', 'switch', 'Preferenze pulizia'],
    ['mop_mounted', 'binary_sensor', 'Mocio montato', 'Mop attached'],
    ['active_map', 'select', 'Mappa attiva', 'Active map'],
    ['map', 'image', 'Mappa'],
    ['filter', 'sensor', 'Filtro'],
    ['side_brush', 'sensor', 'Spazzola laterale'],
    ['main_brush', 'sensor', 'Spazzola principale'],
    ['total_jobs', 'sensor', 'Pulizie totali'],
    ['total_area', 'sensor', 'Superficie totale'],
    ['total_duration', 'sensor', 'Tempo totale', 'Total duration'],
    ['last_area', 'sensor', 'Ultima superficie'],
    ['last_duration', 'sensor', 'Ultima durata']
  ];
  const locale = globalThis.ARGlassI18n;
  const fieldLabel = (scope, [, , label, english]) =>
    english && locale.language(scope) !== 'it' ? english : tr(scope, label);

  /* AR_VACUUM_110 */
  const labels = {
    vacuum: 'Solo aspirazione',
    mop: 'Solo lavaggio',
    vacuum_and_mop: 'Aspirazione e lavaggio',
    mop_after_vacuum: 'Lavaggio dopo aspirazione',
    docked: 'In base',
    cleaning: 'Pulizia in corso',
    returning: 'Rientro alla base',
    paused: 'In pausa',
    idle: 'In attesa',
    error: 'Errore',
    unavailable: 'Non disponibile',
    unknown: 'Sconosciuto',
    quiet: 'Silenziosa',
    normal: 'Normale',
    max: 'Max',
    max_plus: 'Max+',
    low: 'Bassa',
    medium: 'Media',
    high: 'Alta',
    ultrahigh: 'Extra'
  };

  const escape = v => String(v ?? '').replace(
    /[&<>"']/g,
    c => ({
      '&':'&amp;', '<':'&lt;', '>':'&gt;',
      '"':'&quot;', "'":'&#39;'
    }[c])
  );

  // Only HA-hosted map images. Do not fetch arbitrary URLs or follow redirects.
  const localMap=raw=>{try{if(typeof raw!=='string'||!raw)return '';const u=new URL(raw,location.origin);return u.origin===location.origin&&!u.username&&!u.password&&/^\/(?:api\/(?:image_proxy|camera_proxy)|local)\//.test(u.pathname)?u.pathname+u.search:'';}catch{return '';}};
  class ARGlassVacuum extends HTMLElement {

    constructor() {
      super();
      this.attachShadow({mode:'open'});
      this.area = 'auto';
      this.selected = new Set();
      this.expanded = false;
      this.busy = false;
      this.message = '';
      this.zoneGeneration=0;
    }

    resetZone(){
      this.zoneGeneration++;this.zoneAbort?.abort();this.zoneAbort=null;
      if(this.zoneMap?.url)URL.revokeObjectURL(this.zoneMap.url);
      this.zoneMap=null;this.zoneRect=null;this.zoneDragging=false;this.zoneLoading=false;this.zoneChecking=false;
    }

    connectedCallback(){this.render();}
    disconnectedCallback(){this.resetZone();this.signature=null;}

    static getStubConfig() {
      return {...defaults};
    }

    static get options() {
      return optionalFields;
    }

    static optionLabel(scope, field) {
      return fieldLabel(scope, field);
    }

    static statusLabel(scope, state) {
      return Object.hasOwn(labels, state) ? tr(scope, labels[state]) : state || '—';
    }

    static batteryLabel(hass, config) {
      const states = hass?.states || {};
      const battery = states[config.battery];
      const robot = states[config.entity];
      const level = [battery?.state, robot?.attributes?.battery_level].find(value =>
        ['number', 'string'].includes(typeof value) && String(value).trim() !== '' &&
        Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= 100
      );
      return level === undefined ? '' : (Number(level) / 100).toLocaleString(locale.locale(hass), {
        style: 'percent', maximumFractionDigits: 1
      });
    }

    static getConfigForm() {
      const field = (name, domain) => ({
        name,
        selector: {entity:{filter:[{domain}]}}
      });

      return {
        schema: [
          {name:'name', selector:{text:{}}},
          field('entity','vacuum'),
          ...optionalFields.map(([name, domain]) => field(name, domain)),
          {name:'ecovacs_zones', selector:{boolean:{}}}
        ],
        computeLabel: ({name}) => {
          const option = optionalFields.find(([key]) => key === name);
          if (option) return fieldLabel(this, option);
          return tr(this, {
            name: 'Nome', entity: 'Robot aspirapolvere', ecovacs_zones: 'Zone Ecovacs (avanzato)'
          }[name] || name);
        }
      };
    }

    setConfig(config) {
      this.resetZone();
      this.c = {...config};
      if (!this.c.ecovacs_zones) this.area = "auto";
      this.selected.clear();
      this.signature = null;
      this.render();
    }

    set hass(hass) {
      this.h = hass;;globalThis.ARGlassI18n.sync(this);
      if (!this.c) return;

      const signature = this._arLocale+JSON.stringify(
        Object.values(this.c)
          .filter(v => typeof v === 'string')
          .map(v => hass.states[v])
      );

      if (this.zoneDragging) return;

      if (signature !== this.signature) {
        this.signature = signature;
        this.render();
      }
    }

    getCardSize() {
      return 6;
    }

    getGridOptions() {
      return {
        columns:12,
        min_columns:6,
        rows:'auto'
      };
    }

    state(key) {
      return this.h?.states?.[this.c?.[key]];
    }

    value(key) {
      const s = this.state(key);
      if (!s || ['unknown','unavailable'].includes(s.state))
        return tr(this,"N/D");
      return s.state;
    }

    async service(domain, action, data) {
      if (this.busy||!this.h?.callService||!this.c) return;
      const id=data?.entity_id,e=this.h.states?.[id],robot=this.state('entity');
      if(typeof id!=='string'||!id.startsWith(domain+'.')||!e||['unavailable','unknown'].includes(e.state))return;
      if(!robot||!/^vacuum\.[a-z0-9_]+$/.test(this.c.entity||'')||['unknown','unavailable'].includes(robot.state))return;
      if(domain==='vacuum'){
        const flags={start:8192,pause:4,stop:8,return_to_base:16,set_fan_speed:32,send_command:256};
        if(id!==this.c.entity||!Object.hasOwn(flags,action)||!(Number(e.attributes?.supported_features)&flags[action]))return;
        if(action==='set_fan_speed'&&!e.attributes?.fan_speed_list?.includes(data.fan_speed))return;
        if(action==='send_command'&&(!this.c.ecovacs_zones||!['custom_area','spot_area'].includes(data.command)))return;
      }else if(domain==='select'){
        if(action!=='select_option'||![this.c.water,this.c.work_mode,this.c.active_map].includes(id)||!e.attributes?.options?.includes(data.option))return;
      }else if(domain==='number'){
        if(action!=='set_value'||![this.c.clean_count,this.c.mop_interval].includes(id)||!Number.isFinite(data.value)||data.value<Number(e.attributes?.min)||data.value>Number(e.attributes?.max))return;
      }else if(domain==='switch'){
        if(!['turn_on','turn_off'].includes(action)||![this.c.advanced,this.c.preference].includes(id)||!['on','off'].includes(e.state))return;
      }else return;
      this.busy = true;
      this.message = '';
      this.render();

      try {
        await this.h.callService(domain,action,data);
        this.message = tr(this,"Comando inviato");
      } catch (e) {
        this.message = tr(this,"Errore: ") +
          (e.message || String(e));
      } finally {
        this.busy = false;
        this.render();
      }
    }

    vacuum(action,data={}) {
      return this.service('vacuum',action,{
        entity_id:this.c.entity,
        ...data
      });
    }


    /* AR_VACUUM_120 */

    async readZoneMap(signal) {
      const m = this.state('map');
      const url = localMap(m?.attributes?.entity_picture);

      if (!url) throw new Error(tr(this,"Mappa non disponibile"));

      const response = await fetch(url, {
        cache: 'no-store',credentials:'same-origin',redirect:'error',signal
      });

      if (!response.ok)
        throw new Error(tr(this,"Mappa HTTP ") + response.status);

      const limit=8*1024*1024;
      if(Number(response.headers?.get('content-length'))>limit)throw new Error(tr(this,"Mappa troppo grande"));
      const text = await response.text();
      if(text.length>limit)throw new Error(tr(this,"Mappa troppo grande"));

      const svg = new DOMParser()
        .parseFromString(text, 'image/svg+xml')
        .documentElement;

      if (svg.localName !== 'svg')
        throw new Error(tr(this,"Formato mappa non valido"));

      const box = (svg.getAttribute('viewBox') || '')
        .trim().split(/[\s,]+/).map(Number);

      if (box.length !== 4 ||
          !box.every(Number.isFinite) ||
          box[2] <= 0 || box[3] <= 0)
        throw new Error(tr(this,"Calibrazione non disponibile"));

      return {
        box,
        text,
        name: m.attributes.map_name || ''
      };
    }

    async loadZone() {
      if (this.zoneLoading) return;

      const generation=++this.zoneGeneration;this.zoneAbort?.abort();const controller=this.zoneAbort=new AbortController();
      this.zoneLoading = true;
      this.zoneRect = null;
      this.message = '';
      this.render();

      try {
        const map = await this.readZoneMap(controller.signal);
        if(generation!==this.zoneGeneration)return;

        if (this.zoneMap?.url)
          URL.revokeObjectURL(this.zoneMap.url);

        map.url = URL.createObjectURL(
          new Blob([map.text], {
            type: 'image/svg+xml'
          })
        );

        this.zoneMap = map;

      } catch(e) {
        if(generation!==this.zoneGeneration)return;
        if(this.zoneMap?.url)URL.revokeObjectURL(this.zoneMap.url);
        this.zoneMap = null;
        this.message = e.message;
      } finally {
        if(generation===this.zoneGeneration){this.zoneAbort=null;this.zoneLoading = false;this.render();}
      }
    }

    zoneCoordinates() {
      if (!this.zoneRect) return null;

      const [x1,y1,x2,y2] = this.zoneRect;

      if (Math.abs(x2-x1) < 2 ||
          Math.abs(y2-y1) < 2)
        return null;

      return [
        Math.round(Math.min(x1,x2)*50),
        Math.round(Math.min(y1,y2)*-50),
        Math.round(Math.max(x1,x2)*50),
        Math.round(Math.max(y1,y2)*-50)
      ];
    }

    zoneMarkup() {
      if (this.zoneLoading)
        return "<p>"+tr(this,"Caricamento mappa...")+"</p>";

      if (!this.zoneMap)
        return "<button id=\"zone-refresh\">"+tr(this,"Carica mappa")+"</button>";

      const [x,y,w,h] = this.zoneMap.box;

      return `
        <div class="zone-wrap">
          <svg id="zone-svg"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="${x} ${y} ${w} ${h}"
            style="display:block;width:100%;
              max-height:560px;touch-action:none;
              cursor:crosshair;user-select:none">

            <image
              href="${escape(this.zoneMap.url)}"
              x="${x}" y="${y}"
              width="${w}" height="${h}"
              preserveAspectRatio="none"
              pointer-events="none">
            </image>

            <rect x="${x}" y="${y}"
              width="${w}" height="${h}"
              fill="transparent"
              pointer-events="all">
            </rect>

            <rect id="zone-rect"
              fill="#2dd4bf"
              fill-opacity=".38"
              stroke="#5eead4"
              stroke-width="2"
              stroke-dasharray="6 3"
              vector-effect="non-scaling-stroke"
              pointer-events="none">
            </rect>
          </svg>
        </div>

        <small>${tr(this,"Trascina sulla mappa per disegnare la zona.")}</small>

        ${this.zoneRect ? `
          <div style="padding:10px;margin-top:8px;
            border-radius:12px;
            background:rgba(45,212,191,.12);
            color:#5eead4">

            Zona selezionata:
            ${Math.round(Math.abs(
              this.zoneRect[2]-this.zoneRect[0]
            )*5)} ×
            ${Math.round(Math.abs(
              this.zoneRect[3]-this.zoneRect[1]
            )*5)} cm
          </div>
        ` : ''}

        <div class="grid">
          <button id="zone-clear">
            <ha-icon icon="mdi:delete-outline"></ha-icon>${tr(this,"Cancella zona")}</button>

          <button id="zone-refresh">
            <ha-icon icon="mdi:refresh"></ha-icon>${tr(this,"Aggiorna mappa")}</button>
        </div>
      `;
    }

    bindZone(root) {
      const refresh = root.querySelector('#zone-refresh');
      const clear = root.querySelector('#zone-clear');
      const svg = root.querySelector('#zone-svg');
      const rect = root.querySelector('#zone-rect');

      if (refresh) refresh.onclick = () => this.loadZone();

      if (clear) clear.onclick = () => {
        this.zoneRect = null;
        this.render();
      };

      if (!svg || !rect) return;

      const draw = () => {
        if (!this.zoneRect) {
          rect.setAttribute('width', 0);
          rect.setAttribute('height', 0);
          return;
        }

        const [x1,y1,x2,y2] = this.zoneRect;

        rect.setAttribute('x', Math.min(x1,x2));
        rect.setAttribute('y', Math.min(y1,y2));
        rect.setAttribute('width', Math.abs(x2-x1));
        rect.setAttribute('height', Math.abs(y2-y1));
      };

      const point = e => {
        const matrix = svg.getScreenCTM();
        if (!matrix) return null;

        const p = new DOMPoint(
          e.clientX, e.clientY
        ).matrixTransform(matrix.inverse());

        const [x,y,w,h] = this.zoneMap.box;

        return [
          Math.max(x,Math.min(x+w,p.x)),
          Math.max(y,Math.min(y+h,p.y))
        ];
      };

      draw();

      svg.onpointerdown = e => {
        if (this.busy || this.zoneChecking ||
            !e.isPrimary || e.button !== 0) return;

        const p = point(e);
        if (!p) return;

        e.preventDefault();

        svg.setPointerCapture(e.pointerId);
        this.zoneDragging = true;
        this.zoneRect = [...p,...p];
        draw();
      };

      svg.onpointermove = e => {
        if (!this.zoneDragging || !e.isPrimary)
          return;

        const p = point(e);
        if (!p) return;

        this.zoneRect[2] = p[0];
        this.zoneRect[3] = p[1];
        draw();
      };

      svg.onpointerup = e => {
        if (!this.zoneDragging || !e.isPrimary)
          return;

        const p = point(e);

        if (p) {
          this.zoneRect[2] = p[0];
          this.zoneRect[3] = p[1];
        }

        this.zoneDragging = false;

        if (!this.zoneCoordinates())
          this.zoneRect = null;

        this.render();
      };

      svg.onpointercancel = () => {
        this.zoneDragging = false;
        this.zoneRect = null;
        this.render();
      };
    }

    async startZone() {
      if (!this.c?.ecovacs_zones) return;
      const coordinates = this.zoneCoordinates();

      if (!coordinates || this.busy ||
          this.zoneChecking || !this.zoneMap) return;

      const generation=++this.zoneGeneration;this.zoneAbort?.abort();const controller=this.zoneAbort=new AbortController(),zone=this.zoneMap,config=this.c;
      this.zoneChecking = true;
      this.render();

      try {
        const latest = await this.readZoneMap(controller.signal);
        if(generation!==this.zoneGeneration||this.c!==config||this.zoneMap!==zone||JSON.stringify(coordinates)!==JSON.stringify(this.zoneCoordinates()))return;

        if (latest.name !== this.zoneMap.name ||
            JSON.stringify(latest.box) !==
            JSON.stringify(this.zoneMap.box)) {
          this.zoneRect = null;
          throw new Error(
            tr(this,"Mappa cambiata. Aggiornala e seleziona nuovamente la zona.")
          );
        }

        if (this.area !== 'zone') return;

        const robot = this.state('entity');

        if (!robot ||
            ['unknown','unavailable'].includes(robot.state))
          throw new Error(tr(this,"Robot non disponibile"));

        const cleanings = Math.max(1,
          Math.round(Number(this.value('clean_count')) || 1));

        if (!window.confirm(
          tr(this,"Avviare il robot nella zona selezionata?")
        )) return;

        await this.vacuum('send_command',{
          command:'custom_area',
          params:{
            coordinates,
            cleanings
          }
        });

      } catch(e) {
        if(generation===this.zoneGeneration)this.message = e.message;
      } finally {
        if(generation===this.zoneGeneration){this.zoneAbort=null;this.zoneChecking = false;this.render();}
      }
    }

    start() {
      if (this.area !== 'auto' && !this.c.ecovacs_zones) return;
      if (this.area === 'zone') {
        return this.startZone();
      }

      if (this.area === 'auto') {
        return this.vacuum('start');
      }

      const rooms = this.state('entity')
        ?.attributes?.rooms || {};

      const valid = Object.values(rooms).map(String);
      const ids = [...this.selected]
        .filter(id => valid.includes(id));

      if (!ids.length) return;

      return this.vacuum('send_command',{
        command:'spot_area',
        params:{
          rooms:ids.join(','),
          cleanings:Math.max(1,
          Number(this.value('clean_count')) || 1)
        }
      });
    }

    render() {
      if (!this.c || !this.h) return;

      const v = this.state('entity');

      if (!v) {
        this.shadowRoot.innerHTML =
          "<ha-card style=\"padding:16px\">"+tr(this,"Robot non configurato")+"</ha-card>";
        return;
      }

      const a = v.attributes || {};
      const rooms = Object.entries(a.rooms || {});
      const features = Number(a.supported_features || 0);
      const available = !['unknown','unavailable'].includes(v.state);
      const disabled = this.busy || !available;
      const has = flag => Boolean(features & flag);

      const roomNames = {
        soggiorno:'Living Room',
        camera_dei_bambini:tr(this,"Cameretta"),
        camera_da_letto:tr(this,"Camera da letto")
      };

      const roomButtons = rooms.map(([name,id]) => `
        <button data-room="${escape(id)}"
          class="${this.selected.has(String(id))?'active':''}">
          ${escape(roomNames[name] ||
            name.replaceAll('_',' ').replace(/^./,s=>s.toUpperCase()))}
        </button>
      `).join('');

      const options = (values,current) =>
        values.map(x => `
          <option value="${escape(x)}"
            ${x===current?'selected':''}>
            ${escape(labels[x]?tr(this,labels[x]):x)}
          </option>
        `).join('');

      const selector = (key,title) => {
        const s = this.state(key);
        if (!s || !Array.isArray(s.attributes?.options) || !s.attributes.options.length ||
            ['unknown','unavailable'].includes(s.state))
          return '';

        return `
          <label>${title}</label>
          <select data-select="${key}" ${disabled?'disabled':''}>
            ${options(s.attributes.options,s.state)}
          </select>
        `;
      };

      const numberControl = (key,title) => {
        const s = this.state(key);
        if (!s || !Number.isFinite(Number(s.state)))
          return '';

        return `
          <label>${title}</label>
          <input type="number"
            data-number="${key}"
            min="${escape(s.attributes.min)}"
            max="${escape(s.attributes.max)}"
            step="${escape(s.attributes.step || 1)}"
            value="${escape(s.state)}"
            ${disabled?'disabled':''}>
        `;
      };

      const switchControl = (key,title) => {
        const s = this.state(key);
        if (!s || !['on','off'].includes(s.state))
          return '';

        return `
          <button data-switch="${key}"
            class="${s.state==='on'?'active':''}"
            ${disabled?'disabled':''}>
            ${title} · ${s.state==='on'?'ON':'OFF'}
          </button>
        `;
      };

      const modeEntity = this.state('work_mode');

      const modeButtons = modeEntity &&
        ['unknown','unavailable'].includes(modeEntity.state) === false
        ? (modeEntity.attributes.options || []).map(x => `
          <button data-mode="${escape(x)}"
            class="${x===modeEntity.state?'active':''}"
            ${disabled?'disabled':''}>
            <ha-icon icon="${
              x==='vacuum'?'mdi:fan':
              x==='mop'?'mdi:water':
              x==='mop_after_vacuum'?'mdi:swap-horizontal':
              'mdi:water-sync'
            }"></ha-icon>
            ${escape(labels[x]?tr(this,labels[x]):x)}
          </button>
        `).join('') : '';

      const consumable = (key,title) => {
        const raw = this.value(key);
        const val = Number(raw);

        if (!Number.isFinite(val)) return `
          <div class="line"><span>${title}</span>${tr(this,"N/D")}</div>`;

        return `
          <div class="line">
            <span>${title}</span>
            <strong>${val.toFixed(1)}%</strong>
          </div>
          <div class="track">
            <div style="width:${Math.max(0,Math.min(100,val))}%;
              background:${val<30?'#ffcd79':'#83dfb1'}">
            </div>
          </div>
        `;
      };

      const map = localMap(this.state('map')?.attributes?.entity_picture);
      const battery = ARGlassVacuum.batteryLabel(this.h, this.c);
      const mop = this.state('mop_mounted')?.state;
      const activeMapLabel = fieldLabel(this, optionalFields.find(([key]) => key === 'active_map'));

      const stat = (key,title,unit='') => {
        if (!this.c[key]) return '';
        const value = this.value(key);
        const displayUnit = value === tr(this, 'N/D') ? '' : this.state(key)?.attributes?.unit_of_measurement || unit;
        const number = String(value).trim() === '' ? NaN : Number(value);
        const displayValue = Number.isFinite(number)
          ? number.toLocaleString(locale.locale(this), {maximumFractionDigits: 2})
          : value;
        return `<div class="stat"><small>${title}</small><strong>${escape(displayValue)}${displayUnit ? ' ' + escape(displayUnit) : ''}</strong></div>`;
      };
      const advancedControls = [
        switchControl('advanced',tr(this,"Modalità avanzata")),
        switchControl('preference',tr(this,"Preferenze pulizia"))
      ].join('');
      const consumables = [
        ['filter', 'Filtro'], ['side_brush', 'Spazzola laterale'], ['main_brush', 'Spazzola principale']
      ].filter(([key]) => this.c[key]).map(([key, title]) => consumable(key, tr(this, title))).join('');
      const stats = [
        stat('total_jobs',tr(this,"Pulizie totali")),
        stat('total_area',tr(this,"Superficie totale"),'m²'),
        stat('total_duration',fieldLabel(this, optionalFields.find(([key]) => key === 'total_duration'))),
        stat('last_area',tr(this,"Ultima pulizia"),'m²'),
        stat('last_duration',tr(this,"Ultima durata"),'min')
      ].join('');
      const mapSelector = selector('active_map', activeMapLabel);

      const button = (action,title,icon,flag) =>
        has(flag) ? `
          <button data-action="${action}"
            ${disabled?'disabled':''}>
            <ha-icon icon="${icon}"></ha-icon>
            ${title}
          </button>` : '';

      const validSelected = rooms.some(
        ([,id])=>this.selected.has(String(id))
      );

      const startDisabled = disabled ||
        (this.area==='zone'
          ? !has(256) ||
            !this.zoneCoordinates() ||
            this.zoneLoading ||
            this.zoneChecking
          : this.area==='rooms'
            ? !has(256) || !validSelected
            : !has(8192));

      this.shadowRoot.innerHTML = `
        <style>
          :host{display:block;min-width:0}
          ha-card{
            padding:16px;
            border-radius:20px;
            background:linear-gradient(145deg,
              rgba(57,114,163,.38),
              rgba(28,57,86,.85));
            border:1px solid rgba(170,210,240,.3);
            color:var(--primary-text-color);
            box-sizing:border-box;
            backdrop-filter:blur(16px);
          }
          .head,.line{
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:10px;
          }
          .title{font-size:19px;font-weight:700}
          small{opacity:.75;font-size:12px}
          .state{color:#8ce5b5;font-size:13px;margin-top:4px}
          .battery{color:#8ce5b5;font-weight:700}
          .grid{
            display:grid;
            grid-template-columns:repeat(2,minmax(0,1fr));
            gap:8px;
            margin-top:10px;
          }
          .area-grid{
            grid-template-columns:repeat(3,minmax(0,1fr));
          }
          .zone-wrap{
            margin:12px 0;
            border:1px solid rgba(148,185,220,.25);
            border-radius:16px;
            padding:10px;
            background:rgba(0,0,0,.18);
            overflow:hidden;
          }
          .controls{
            display:grid;
            grid-template-columns:repeat(auto-fit,minmax(66px,1fr));
            gap:7px;
            margin-top:14px;
          }
          button,select,input{
            color:inherit;
            font:inherit;
            font-size:12px;
            background:rgba(255,255,255,.07);
            border:1px solid rgba(190,220,245,.22);
            border-radius:12px;
            padding:10px;
            min-height:40px;
            box-sizing:border-box;
          }
          button{cursor:pointer;overflow-wrap:anywhere}
          button.active{
            background:rgba(100,220,170,.15);
            border-color:#83dfb1;
          }
          button:disabled{opacity:.4;cursor:default}
          button ha-icon{display:block;margin:0 auto 5px}
          select,input{width:100%;margin-top:5px}
          select option{background:#20384d;color:white}
          label{display:block;font-size:12px;margin-top:13px}
          .start{background:rgba(60,190,130,.22)}
          .detail{
            margin-top:14px;
            border-top:1px solid rgba(255,255,255,.15);
            padding-top:12px;
          }
          summary{cursor:pointer;text-align:center;padding:8px}
          .track{
            background:rgba(255,255,255,.12);
            height:6px;border-radius:8px;
            overflow:hidden;margin:5px 0 12px;
          }
          .track div{height:100%;border-radius:8px}
          .stat{
            background:rgba(255,255,255,.05);
            border-radius:12px;padding:10px;
          }
          .stat strong{display:block;margin-top:6px}
          img{width:100%;border-radius:12px;margin:12px 0}
          .message{font-size:12px;margin-top:10px}
        </style>

        <ha-card>
          <div class="head">
            <ha-icon icon="mdi:robot-vacuum"
              style="--mdc-icon-size:38px;color:#b9dcff">
            </ha-icon>

            <div style="flex:1">
              <div class="title">${escape(this.c.name ||
                a.friendly_name || 'Robot')}</div>
              <small>AR Glass Dashboard · ${tr(this,"Centro pulizia")}</small>
              <div class="state">
                ${escape(ARGlassVacuum.statusLabel(this, v.state))}
              </div>
            </div>

            ${battery ? `<div class="battery">
              <ha-icon icon="mdi:battery"></ha-icon>
              ${escape(battery)}
            </div>` : ''}
          </div>

          <label>${tr(this,"Area di pulizia")}</label>
          <div class="grid area-grid">
            <button data-area="auto"
              class="${this.area==='auto'?'active':''}">${tr(this,"Automatica")}</button>
            <button data-area="rooms" ${this.c.ecovacs_zones?"":"hidden"}
              class="${this.area==='rooms'?'active':''}">${tr(this,"Stanze")}</button>

            <button data-area="zone" ${this.c.ecovacs_zones?"":"hidden"}
              class="${this.area==='zone'?'active':''}">${tr(this,"Zone")}</button>
          </div>

          ${this.area==='zone'
            ? this.zoneMarkup() : ''}

          ${this.area==='rooms' ? `
            <div class="grid">${roomButtons}</div>
            <small>${this.selected.size} ${tr(this,'stanze selezionate')}</small>
          `:''}

          ${modeButtons ? `
            <label>${tr(this,"Modalità di pulizia")}</label>
            <div class="grid">${modeButtons}</div>
          ` : ''}

          ${numberControl('clean_count',tr(this,"Numero di passaggi"))}
          ${numberControl('mop_interval',tr(this,"Intervallo lavaggio mop (min)"))}

          ${advancedControls ? `<details class="detail">
            <summary>${tr(this,"Impostazioni avanzate")}</summary>
            <div class="grid">${advancedControls}</div>
          </details>` : ''}

          ${has(32) && a.fan_speed_list?.length ? `
            <label>${tr(this,"Potenza aspirazione")}</label>
            <select id="fan" ${disabled?'disabled':''}>
              ${options(a.fan_speed_list,a.fan_speed)}
            </select>
          `:''}

          ${selector('water',tr(this,"Quantita acqua"))}
          ${mop === 'on' || mop === 'off' ? `<div class="line"><span>${fieldLabel(this, optionalFields.find(([key]) => key === 'mop_mounted'))}</span><strong>${mop === 'off' ? 'No' : locale.language(this) === 'it' ? 'Sì' : 'Yes'}</strong></div>` : ''}

          <div class="controls">
            <button id="start" class="start"
              ${startDisabled?'disabled':''}>
              <ha-icon icon="mdi:play"></ha-icon>${tr(this,"Avvia")}</button>
            ${button('pause',tr(this,"Pausa"),'mdi:pause',4)}
            ${button('stop','Stop','mdi:stop',8)}
            ${button('return_to_base',tr(this,"Rientra"),'mdi:home',16)}
          </div>

          ${this.message ? `
            <div class="message" role="status">
              ${escape(this.message)}
            </div>`:''}

          ${map || mapSelector || consumables || stats ? `<details class="detail map-details" ${this.expanded?'open':''}>
            <summary>${tr(this,"Mappa e manutenzione")}</summary>
            ${mapSelector}
            ${map?`<img src="${escape(map)}" alt="${tr(this,'Mappa abitazione')}">`:''}
            ${consumables ? `<h4>${tr(this,"Consumabili")}</h4>${consumables}` : ''}
            ${stats ? `<h4>${tr(this,"Statistiche")}</h4><div class="grid">${stats}</div>` : ''}
          </details>` : ''}
        </ha-card>`;

      const root = this.shadowRoot;

      root.querySelectorAll('[data-area]').forEach(b=>{
        b.onclick=()=>{
          this.area=b.dataset.area;

          if (this.area==='zone') {
            this.loadZone();
          } else {
            this.render();
          }
        };
      });

      root.querySelectorAll('[data-room]').forEach(b=>{
        b.onclick=()=>{
          const id=b.dataset.room;
          if(this.selected.has(id)) this.selected.delete(id);
          else this.selected.add(id);
          this.render();
        };
      });

      root.querySelector('#start').onclick=()=>this.start();

      if (this.area==='zone') this.bindZone(root);

      root.querySelectorAll('[data-action]').forEach(b=>{
        b.onclick=()=>this.vacuum(b.dataset.action);
      });

      const fan=root.querySelector('#fan');
      if(fan) fan.onchange=()=>this.vacuum('set_fan_speed',{
        fan_speed:fan.value
      });

      root.querySelectorAll('[data-select]').forEach(s=>{
        s.onchange=()=>this.service('select','select_option',{
          entity_id:this.c[s.dataset.select],
          option:s.value
        });
      });

      root.querySelectorAll('[data-mode]').forEach(b=>{
        b.onclick=()=>this.service('select','select_option',{
          entity_id:this.c.work_mode,
          option:b.dataset.mode
        });
      });

      root.querySelectorAll('[data-number]').forEach(n=>{
        n.onchange=()=>{
          if (!n.checkValidity() || n.value==='') return;
          const value=Number(n.value);
          if (!Number.isFinite(value)) return;

          this.service('number','set_value',{
            entity_id:this.c[n.dataset.number],
            value
          });
        };
      });

      root.querySelectorAll('[data-switch]').forEach(b=>{
        b.onclick=()=>{
          const key=b.dataset.switch;
          const action=this.state(key)?.state==='on'
            ? 'turn_off':'turn_on';

          this.service('switch',action,{
            entity_id:this.c[key]
          });
        };
      });

      const details=root.querySelector('.map-details');
      if(details) details.ontoggle=()=>{
        if(details.isConnected) this.expanded=details.open;
      };
    }
  }

  customElements.define(TAG,ARGlassVacuum);

  window.customCards=window.customCards||[];
  window.customCards.push({
    type:TAG,
    get name(){return "AR Glass Dashboard · "+tr(null,"Aspirapolvere");},
    get description(){return tr(null,"Robot, stanze, mappa e manutenzione");},
    preview:false
  });

  console.info('AR Glass Vacuum 1.2.1 loaded');
})();

/* AR_VACUUM_121 */
