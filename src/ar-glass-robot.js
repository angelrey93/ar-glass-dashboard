(() => {
'use strict';
const tr=globalThis.ARGlassI18n.t;


const TAG = 'ar-glass-universal-robot';

const defaults = {
    entity: '',
    name: 'Robot',
    battery: '',
    area: '',
    duration: '',
    map: ''
};

const labels = {
    docked: 'Alla base',
    cleaning: 'Pulizia in corso',
    returning: 'Ritorno alla base',
    paused: 'In pausa',
    idle: 'In attesa',
    error: 'Errore',
    unavailable: 'Non disponibile',
    unknown: 'Sconosciuto'
};

function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
}

function icon(name) {
    const n = el('ha-icon');
    n.setAttribute('icon', name);
    return n;
}

class ARGlassRobot extends HTMLElement {

    constructor() {
        super();
        this.attachShadow({mode:'open'});
        this._busy = false;
        this._message = '';
    }

    static getStubConfig(hass) {
        const states = hass?.states || {};

        if (states[defaults.entity]) {
            return {...defaults};
        }

        return {
            entity: Object.keys(states)
                .find(id => id.startsWith('vacuum.'))
                || defaults.entity
        };
    }

    static getConfigForm() {
        return {
            schema: [
                {name:'entity',required:true,
                 selector:{entity:{domain:'vacuum'}}},
                {name:'name',selector:{text:{}}},
                {name:'battery',
                 selector:{entity:{domain:'sensor'}}},
                {name:'area',
                 selector:{entity:{domain:'sensor'}}},
                {name:'duration',
                 selector:{entity:{domain:'sensor'}}},
                {name:'map',
                 selector:{entity:{domain:'image'}}}
            ],
            computeLabel: s => ({
                entity:tr(this,"Robot aspirapolvere"),
                name:tr(this,"Nome"),
                battery:tr(this,"Sensore batteria"),
                area:tr(this,"Area pulita"),
                duration:tr(this,"Durata pulizia"),
                map:tr(this,"Mappa")
            })[s.name]
        };
    }

    getCardSize() {
        return 4;
    }

    getGridOptions() {
        return {
            columns:12,
            min_columns:6,
            rows:'auto'
        };
    }

    setConfig(c) {
        if (!c.entity) throw new Error(tr(this,"Seleziona un robot"));
        this._c = c;
        this.render();
    }

    set hass(h) {
        this._h = h;;globalThis.ARGlassI18n.sync(this);
        this.render();
    }

    moreInfo(id) {
        if (!this._h.states[id]) return;

        this.dispatchEvent(new CustomEvent(
            'hass-more-info', {
                detail:{entityId:id},
                bubbles:true,
                composed:true
            }
        ));
    }

    async command(service) {
        if (this._busy) return;

        this._busy = true;
        this._message = '';
        this.render();

        try {
            await this._h.callService(
                'vacuum', service,
                {entity_id:this._c.entity}
            );
            this._message = tr(this,"Comando inviato");
        } catch(e) {
            this._message = tr(this,"Comando non riuscito");
        } finally {
            this._busy = false;
            this.render();
        }
    }

    value(id) {
        const s = this._h.states[id];

        if (!s || ['unknown','unavailable']
            .includes(s.state)) return tr(this,"N/D");

        return s.state + (
            s.attributes.unit_of_measurement
            ? ' ' + s.attributes.unit_of_measurement
            : ''
        );
    }

    render() {
        if (!this._h || !this._c) return;

        const c = this._c;
        const v = this._h.states[c.entity];
        const state = v?.state || 'unavailable';

        const available = ![
            'unknown','unavailable'
        ].includes(state);

        const features =
            Number(v?.attributes.supported_features || 0);

        const rawBattery =
            this._h.states[c.battery]?.state
            ?? v?.attributes.battery_level;

        const battery = (
            rawBattery == null || rawBattery === ''
        ) ? NaN : Number(rawBattery);

        const validBattery =
            Number.isFinite(battery) &&
            battery >= 0 && battery <= 100;

        const batteryColor = battery <= 20
            ? '#ff8585' : battery <= 50
            ? '#ffd080' : '#8ce5b5';

        const css = el('style');

        css.textContent = `
        :host{display:block;color:var(--primary-text-color)}
        ha-card{
          padding:14px;
          border-radius:20px;
          background:linear-gradient(145deg,
            rgba(61,131,176,.38),
            rgba(29,70,102,.72));
          border:1px solid rgba(180,220,255,.28);
          box-sizing:border-box;
          display:grid;
          gap:12px;
        }
        .head{display:flex;align-items:center;gap:12px}
        .robot{
          width:48px;height:48px;
          display:grid;place-items:center;
          background:rgba(255,255,255,.09);
          border-radius:50%;
          color:#9bdcff;
          flex-shrink:0;
        }
        .robot ha-icon{--mdc-icon-size:32px}
        .info{flex:1;min-width:0}
        .title{font-size:18px;font-weight:700}
        .sub{font-size:11px;opacity:.75}
        .status{font-size:13px;font-weight:600;margin-top:4px}
        .battery{text-align:right;font-size:16px;font-weight:700}
        .bar{
          height:5px;border-radius:8px;
          background:rgba(255,255,255,.12);
          overflow:hidden;
        }
        .fill{height:100%;border-radius:8px}
        .actions{
          display:grid;
          grid-template-columns:repeat(3,minmax(0,1fr));
          gap:7px;
        }
        button{
          color:inherit;
          font:inherit;
          cursor:pointer;
          border:1px solid rgba(200,225,255,.2);
          border-radius:12px;
          background:rgba(255,255,255,.06);
        }
        .action{
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
          min-height:58px;
          padding:6px 2px;
          gap:6px;
          font-size:11px;
          min-width:0;
        }
        button ha-icon{color:#9bdcff}
        button:disabled{opacity:.35;cursor:default}
        button:active:not(:disabled){
          background:rgba(130,210,255,.22)
        }
        .stats{
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:8px;
        }
        .metric{
          padding:10px;
          border-radius:12px;
          background:rgba(255,255,255,.05);
          border:1px solid rgba(255,255,255,.1);
        }
        .number{font-size:17px;font-weight:700}
        .map{
          display:flex;align-items:center;
          justify-content:center;gap:8px;
          min-height:42px;font-size:12px;
        }
        .message{font-size:11px;text-align:center}
        `;

        const card = el('ha-card');
        const head = el('div','head');

        const robot = el('div','robot');
        robot.append(icon('mdi:robot-vacuum'));

        const info = el('div','info');

        const status = el(
            'div','status',labels[state] ? tr(this,labels[state]) : state
        );

        status.style.color =
            state === 'error' ? '#ff8585' :
            !available ? '#ffd080' :
            state === 'docked' ? '#8ce5b5' : '#9bdcff';

        info.append(
            el('div','title',c.name ||
                v?.attributes.friendly_name || 'Robot'),
            el('div','sub',tr(this,"Robot aspirapolvere")),
            status
        );

        const batt = el(
            'div','battery',
            validBattery ? battery+'%' : tr(this,"N/D")
        );

        batt.style.color =
            validBattery ? batteryColor : '#ffd080';

        head.append(robot,info,batt);
        card.append(head);

        if (validBattery) {
            const bar = el('div','bar');
            const fill = el('div','fill');

            fill.style.width = battery+'%';
            fill.style.background = batteryColor;

            bar.append(fill);
            card.append(bar);
        }

        const actions = el('div','actions');

        for (const [label,ic,service,flag,blocked] of [
            [tr(this,"Avvia"),'mdi:play','start',8192,
                state==='cleaning'],
            [tr(this,"Pausa"),'mdi:pause','pause',4,
                state!=='cleaning'],
            [tr(this,"Alla base"),'mdi:home-map-marker',
                'return_to_base',16,
                ['docked','returning'].includes(state)]
        ]) {
            const b = el('button','action');
            b.type = 'button';

            b.disabled = !available ||
                this._busy || blocked ||
                !(features & flag);

            b.append(icon(ic),el('span','',label));

            b.onclick = () => this.command(service);
            actions.append(b);
        }

        card.append(actions);

        const stats = el('div','stats');

        for (const [label,id] of [
            [tr(this,"Area pulita"),c.area],
            [tr(this,"Durata pulizia"),c.duration]
        ]) {
            if (!id) continue;

            const m = el('div','metric');
            m.append(
                el('div','sub',label),
                el('div','number',this.value(id))
            );
            stats.append(m);
        }

        if (stats.children.length) card.append(stats);

        if (c.map) {
            const b = el('button','map');
            b.type = 'button';

            b.disabled = !this._h.states[c.map] ||
                ['unknown','unavailable'].includes(
                    this._h.states[c.map]?.state);

            b.append(
                icon('mdi:map-outline'),
                el('span','',tr(this,"Visualizza mappa"))
            );

            b.onclick = () => this.moreInfo(c.map);
            card.append(b);
        }

        if (this._message) {
            card.append(el(
                'div','message',this._message
            ));
        }

        this.shadowRoot.replaceChildren(css,card);
    }
}

if (!customElements.get(TAG)) {
    customElements.define(TAG,ARGlassRobot);
}

window.customCards = window.customCards || [];

if (!window.customCards.some(c => c.type === TAG)) {
    window.customCards.push({
        type:TAG,
        get name(){return "AR Glass Dashboard · "+tr(null,"Robot");},
        get description(){return tr(null,"Robot, batteria, mappa e comandi rapidi");},
        preview:false
    });
}

})();
