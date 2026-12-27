// Dependency-free localization and generation tests with a minimal DOM mock.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict'), path=require('node:path');
class Element {
 constructor(tag=''){this.tag=tag;this.children=[];this.textContent='';this.style={setProperty(){}};this.classList={toggle(){}};this.nodes=new Map();this.dataset={};}
 attachShadow(){this.shadowRoot=new Element('shadow');return this.shadowRoot;}
 querySelector(k){return this.children.find(c=>c.tag===k)||this.getElementById(k);}
 getElementById(k){if(!this.nodes.has(k))this.nodes.set(k,new Element(k));return this.nodes.get(k);}
 append(...xs){this.children.push(...xs);}
 replaceChildren(...xs){this.children=xs;}
 querySelectorAll(){return [];}
 setAttribute(){}
 addEventListener(){}
 closest(){return this;}
}
const tags=new Map();
const ctx={HTMLElement:Element,document:{createElement:t=>new Element(t),querySelector:()=>({hass:{locale:{language:ctx.navigator.language}}})},customElements:{get:n=>tags.get(n),define:(n,c)=>{assert(!tags.has(n));tags.set(n,c)}},window:{},navigator:{language:'en-US'},location:{pathname:'/ar-glass-setup/home'},console};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../ar-glass-dashboard.js'),'utf8'),ctx);
const Setup=tags.get('ar-glass-universal-setup');
const gather=e=>[e.textContent,...e.children.flatMap(gather)].join(' ');
(async()=>{
 for(const [locale,title,heading,battery,weather,room] of [['it-IT','Configura AR Glass Dashboard','Illuminazione','Centro batterie','Parzialmente nuvoloso','Cucina'],['en-US','Set up AR Glass Dashboard','Lighting','Battery center','Partly cloudy','Kitchen'],['de-DE','Set up AR Glass Dashboard','Lighting','Battery center','Partly cloudy','Kitchen']]){
  ctx.navigator.language=locale;
  const names=ctx.window.customCards.map(c=>c.name);
  assert.equal(names.length,18);
  assert(names.every(n=>n.startsWith('AR Glass Dashboard · ')));
  assert(names.includes(locale.startsWith('it')?'AR Glass Dashboard · Illuminazione':'AR Glass Dashboard · Lighting'));
  const forms=[...tags.entries()].filter(([_,C])=>C.getConfigForm||C.getEditorForm);
  for(const [tag,C] of forms){
   const form=(C.getConfigForm||C.getEditorForm).call(C);
   assert(Array.isArray(form.schema),tag);
   for(const field of form.schema){
    assert(typeof field.name==='string',tag);
    if(form.computeLabel){const value=form.computeLabel(field);assert(value===undefined||typeof value==='string',tag);}
   }
  }
  const entity='switch.demo', sw=new (tags.get('ar-glass-universal-switch'))();
  sw.setConfig({entity,name:'Mio dispositivo'});
  sw.hass={locale:{language:locale},states:{[entity]:{state:'on',attributes:{friendly_name:'Luce utente'}}}};
  assert.equal(sw.shadowRoot.querySelector('.status').textContent,locale.startsWith('it')?'Acceso':'On');
  assert.equal(sw.shadowRoot.querySelector('.name').textContent,'Mio dispositivo');
  const ui=new Setup();
  ui.hass={locale:{language:locale},user:{is_admin:true},states:{'light.demo':{state:'off',attributes:{friendly_name:'Luce utente'}}},callWS:async ({type})=>({
    'config/area_registry/list':[{area_id:'test',name:'Cucina personale'}],
    'config/entity_registry/list':[{entity_id:'light.demo',area_id:'test'}],
    'config/device_registry/list':[],
    'lovelace/dashboards/list':[]
   })[type]||[]};
  await new Promise(r=>setImmediate(r));
  assert.equal(ui.element('h2').textContent,title);
  assert.equal(ui.model.name,locale.startsWith('it')?'La mia Smart Home':'My Smart Home');
  assert.equal(ui.quick,true);
  assert(gather(ui.element('main')).includes(locale.startsWith('it')?'Configurazione rapida':'Quick setup'));
  ui.step=1;ui.render();assert(!gather(ui.element('main')).includes(locale.startsWith('it')?'Profilo grafico':'Graphic profile'));
  assert(!ui.roomFilters.size);
  ui.expandedRoomId='test';ui.render();assert(ui.roomFilters.has('test'));
  ui.quick=false;
  for(let step=0;step<4;step++){
   ui.step=step;ui.render();const main=gather(ui.element('main'));assert(main.length>10);
   if(step===1){assert(main.includes('Cucina personale'));assert(main.includes(locale.startsWith('it')?'1 selezionati':'1 selected'));}
  }
  // Room discovery: assigned devices remain selected; global search can find missing entities.
  const discovery=new Setup();
  discovery.hass={locale:{language:locale},user:{is_admin:true},states:{
    'sensor.frigo':{state:'5',attributes:{friendly_name:'Frigo'}},
    'light.kitchen':{state:'off',attributes:{friendly_name:'Luce cucina'}},
    'switch.oven':{state:'off',attributes:{friendly_name:'Forno'}},
    'light.living':{state:'off',attributes:{friendly_name:'Lampada'}},
    'switch.assigned':{state:'off',attributes:{friendly_name:'Presa cucina'}},
    'light.hidden':{state:'off',attributes:{friendly_name:'Luce nascosta'}}
  },callWS:async ({type})=>({
    'config/area_registry/list':[{area_id:'kitchen',name:'Cucina'},{area_id:'living',name:'Soggiorno'}],
    'config/entity_registry/list':[
      {entity_id:'sensor.frigo',area_id:'kitchen'},
      {entity_id:'light.kitchen'},
      {entity_id:'switch.oven',device_id:'oven'},
      {entity_id:'light.living',area_id:'living'},
      {entity_id:'switch.assigned',device_id:'plug'},
      {entity_id:'light.hidden',hidden_by:'user'}
    ],
    'config/device_registry/list':[{id:'oven',name:'Forno cucina'},{id:'plug',area_id:'kitchen'}],
    'lovelace/dashboards/list':[]
  })[type]||[]};
  await new Promise(r=>setImmediate(r));
  discovery.quick=false;discovery.step=1;discovery.render();
  const kitchen=discovery.model.rooms.find(r=>r.id==='kitchen');
  const filter=discovery.roomFilters.get('kitchen');
  assert.equal(filter.selectedOnly,false);
  assert.deepEqual(Array.from(kitchen.entities),['switch.assigned']);
  const choices=(overrides)=>Array.from(discovery.roomChoices(kitchen,{...filter,...overrides}));
  assert(!choices({}).includes('sensor.frigo'));assert(choices({technical:true}).includes('sensor.frigo'));assert(choices({query:'frigo'}).includes('sensor.frigo'));assert(choices({}).includes('light.kitchen'));assert(!choices({unassigned:false}).includes('light.kitchen'));
  assert.deepEqual(choices({query:'luce cucina'}),['light.kitchen']);
  assert.deepEqual(choices({query:'forno cucina'}),['switch.oven']);
  assert.deepEqual(choices({query:'lampada'}),['light.living']);
  assert(choices({unassigned:true}).includes('switch.oven'));
  assert(!choices({unassigned:true}).includes('light.hidden'));
  assert.deepEqual(choices({query:'forno',selectedOnly:true}),[]);
  assert.deepEqual(choices({query:'forno',category:'light'}),[]);
  assert.deepEqual(Array.from(kitchen.entities),['switch.assigned']);
  // A partial registry response retains areas and visible entities, without auto-selecting unassigned devices.
  const isolated=new Setup();
  const setupOnly={views:[{type:'sections',sections:[{type:'grid',cards:[{type:'heading',heading:'New section'},{type:'custom:ar-glass-universal-setup'}]}]}]};
  assert(Setup.wizardOnly(setupOnly));
  assert(!Setup.wizardOnly({views:[{...setupOnly.views[0],background:'example'}]}));
  assert(!Setup.wizardOnly({views:[{cards:[{type:'custom:ar-glass-universal-setup',mode:'manage'}]}]}));
  assert(!Setup.wizardOnly({views:[{cards:[{type:'heading',heading:'My custom heading'},{type:'custom:ar-glass-universal-setup'}]}]}));
  const setupUrl=ctx.location.pathname.split('/')[1];
  isolated.hass={...discovery.h,callWS:async ({type})=>{
    if(type==='config/device_registry/list')throw Error('registry not available');
    if(type==='lovelace/dashboards/list')return [{url_path:setupUrl,mode:'storage'}];
    if(type==='lovelace/config')return setupOnly;
    return discovery.h.callWS({type});
  }};
  await isolated.startPromise;
  assert.equal(isolated.currentPath,setupUrl);
  assert.equal(isolated.model.destination,'new');
  assert.equal(isolated.discoveryFailed,true);
  const detected=isolated.model.rooms.find(room=>room.id==='living');
  assert(detected.selected);
  assert(isolated.roomChoices(detected,{query:'',unassigned:true}).includes('switch.oven'));
  assert(!detected.entities.includes('switch.oven'));
  assert(!isolated.ids().includes('light.hidden'));
  // Guided energy discovery: units, period, search and multiple device selections.
  Object.assign(discovery.h.states,{
    'sensor.demo_total_day':{state:'3',attributes:{unit_of_measurement:'kWh'}},
    'sensor.demo_fridge_day':{state:'1',attributes:{unit_of_measurement:'Wh'}},
    'sensor.demo_oven_day':{state:'2',attributes:{unit_of_measurement:'kWh'}},
    'sensor.demo_total_month':{state:'10',attributes:{unit_of_measurement:'kWh'}},
    'sensor.demo_tv_month':{state:'3',attributes:{unit_of_measurement:'EUR'}},
    'sensor.demo_watts':{state:'25',attributes:{unit_of_measurement:'W'}},
    'sensor.demo_meter':{state:'400',attributes:{unit_of_measurement:'kWh',state_class:'total_increasing'}}
  });
  const ec=(period,kind,filter={},selected=[],device=false)=>Array.from(discovery.energyCandidates(period,kind,filter,selected,device),x=>x.id);
  assert.deepEqual(ec('giorno','energy'),['sensor.demo_total_day']);
  assert.deepEqual(ec('mese','cost',{},[],true),['sensor.demo_tv_month']);
  assert.deepEqual(ec('giorno','both',{},[],true),['sensor.demo_fridge_day','sensor.demo_oven_day']);
  assert.deepEqual(ec('giorno','energy',{query:'meter'}),['sensor.demo_meter']);
  assert.deepEqual(ec('history','history'),['sensor.demo_meter']);
  assert.deepEqual(ec('power','power',{all:true}),['sensor.demo_watts']);
  assert.deepEqual(ec('giorno','energy',{query:'oven'},['sensor.demo_total_day']),['sensor.demo_total_day','sensor.demo_oven_day']);
  assert.equal(discovery.model.energyDayKwh,undefined);
  discovery.quick=true;discovery.model.features.energy=true;discovery.step=2;discovery.render();
  assert(gather(discovery.element('main')).includes(locale.startsWith('it')?'Riepilogo energia':'Energy summary'));
  assert(!gather(discovery.element('main')).includes(locale.startsWith('it')?'Configura i sensori energetici':'Configure energy sensors'));
  const suggested=discovery.suggestedEnergyTotals();assert(suggested.includes('energyDayKwh'));assert.equal(discovery.model.energyDayKwh,'sensor.demo_total_day');assert.equal(discovery.model.energyMonthKwh,'sensor.demo_total_month');
  discovery.model.energyDayKwh='sensor.demo_oven_day';discovery.suggestedEnergyTotals();assert.equal(discovery.model.energyDayKwh,'sensor.demo_oven_day');
  discovery.model.energyDayKwh=undefined;discovery.model.energyMonthKwh=undefined;discovery.quick=false;
  discovery.model.features.energy=true;discovery.step=2;discovery.render();
  assert(gather(discovery.element('main')).includes(locale.startsWith('it')?'Configura i sensori energetici':'Configure energy sensors'));
  discovery.model.energyDayKwh='sensor.demo_total_day';
  assert(!ec('giorno','both',{all:true},[],true).includes('sensor.demo_total_day'));
  discovery.model.energyDeviceDay=['sensor.demo_fridge_day','sensor.demo_oven_day','sensor.demo_fridge_day','light.demo'];
  discovery.model.energyDeviceMonth=['sensor.demo_tv_month'];
  const dc=Setup.buildConfig(discovery.targetModel(),discovery.h.states);
  const energyCard=dc.views.find(v=>v.path==='energia').sections.flatMap(s=>s.cards).find(c=>c.type==='custom:ar-glass-universal-energy');
  assert.deepEqual(Array.from(energyCard.device_giorno_entities),['sensor.demo_fridge_day','sensor.demo_oven_day']);
  assert.deepEqual(Array.from(energyCard.device_mese_entities),['sensor.demo_tv_month']);
  assert.equal(energyCard.giorno_kwh,'sensor.demo_total_day');
  const cfg=Setup.buildConfig(ui.targetModel(),ui.h.states);
  assert.equal(cfg.views[1].title,'Cucina personale');
  assert.equal(cfg.views[1].path,'cucina-personale');
  assert.equal(cfg.views[1].sections[1].cards[0].heading,heading);
  assert.equal(cfg.views[1].sections[1].cards[1].entity,'light.demo');
  assert.equal(cfg.views[2].title,battery);assert.equal(cfg.views[2].path,'batterie');

  // Energy center: correct unit conversions, zeros, unavailable values and read-only Recorder queries.
  const Energy=tags.get('ar-glass-universal-energy');
  assert.equal(Energy.reading({state:'0',attributes:{unit_of_measurement:'kWh'}},'energy'),0);
  assert.equal(Energy.reading({state:'1250',attributes:{unit_of_measurement:'Wh'}},'energy'),1.25);
  assert.equal(Energy.reading({state:'1.2',attributes:{unit_of_measurement:'kW'}},'power'),1200);
  assert.equal(Energy.reading({state:'3.2',attributes:{unit_of_measurement:'USD'}},'cost'),null);
  assert.equal(Energy.reading({state:'unavailable',attributes:{unit_of_measurement:'EUR'}},'cost'),null);
  const energy=new Energy();const calls=[];let callsService=0;
  energy.setConfig({giorno_kwh:'sensor.day',giorno_eur:'sensor.cost',mese_kwh:'sensor.month',power_entity:'sensor.watts',history_entity:'sensor.meter',device_mese_entities:['sensor.month','sensor.month','sensor.invalid']});
  energy.hass={locale:{language:locale},states:{
    'sensor.day':{state:'0',attributes:{unit_of_measurement:'kWh'}},
    'sensor.cost':{state:'1.25',attributes:{unit_of_measurement:'EUR'}},
    'sensor.month':{state:'22',attributes:{unit_of_measurement:'kWh',friendly_name:'Frigo demo'}},
    'sensor.watts':{state:'0.3',attributes:{unit_of_measurement:'kW'}},
    'sensor.invalid':{state:'unavailable',attributes:{unit_of_measurement:'kWh'}},
    'sensor.meter':{state:'150',attributes:{unit_of_measurement:'kWh',state_class:'total_increasing'}}
  },callWS:async req=>{calls.push(req);return {'sensor.meter':[{start:Date.now()-86400000,change:0},{start:Date.now(),change:1.75},{start:Date.now()-172800000,change:null},{start:Date.now()-259200000,change:-2}]};},callService:async()=>{callsService++;}};
  await new Promise(r=>setImmediate(r));
  assert.equal(energy.$('title').textContent,locale.startsWith('it')?'Centro energia':'Energy center');
  assert.equal(energy.$('powerValue').textContent,'300 W');
  assert.equal(energy._points.filter(p=>p.value===0).length,1);
  assert.equal(energy._points.filter(p=>p.value===null).length,2);
  assert.equal(calls.length,1);assert.equal(calls[0].type,'recorder/statistics_during_period');assert.equal(calls[0].period,'day');
  assert.equal(calls[0].units.energy,'kWh');assert.equal(calls[0].types[0],'change');
  assert(gather(energy.$('devices')).includes('Frigo demo'));assert(gather(energy.$('devices')).includes('—'));
  energy.hass=energy._hass;assert.equal(calls.length,1);
  energy.period='giorno';await energy._load(true);assert.equal(calls.at(-1).period,'hour');
  energy.hass={...energy._hass,callWS:async()=>{throw Error('offline');}};await energy._load(true);assert.equal(energy._status,'error');
  assert.equal(callsService,0);
  const energyCfg=Setup.buildConfig({...ui.targetModel(),features:{...ui.model.features,energy:true},energyDayKwh:'sensor.day',energyMonth:'sensor.cost',energyPower:'sensor.watts',energyHistory:'sensor.meter'},ui.h.states);
  const center=energyCfg.views.find(v=>v.path==='energia').sections[0].cards[0];
  assert.equal(center.type,'custom:ar-glass-universal-energy');assert.equal(center.giorno_kwh,'sensor.day');assert.equal(center.history_entity,'sensor.meter');assert.equal(center.power_entity,'sensor.watts');
  assert.equal(center.grid_options.columns,'full');
  const overview=new (tags.get('ar-glass-universal-overview'))();
  overview.setConfig({mode:'header',entity:'weather.demo'});overview.hass={locale:{language:locale},states:{'weather.demo':{state:'partlycloudy',attributes:{temperature:5}}}};
  assert(overview.$('#weather-text').textContent.startsWith(weather));
  // Monetary display uses locale currency and exactly two decimals; single weather is automatic.
  const Overview=tags.get('ar-glass-universal-overview');
  const money=new Overview();money.setConfig({mode:'metric',entity:'sensor.cost'});
  money.hass={locale:{language:locale},states:{'sensor.cost':{state:'16.4537058824',attributes:{unit_of_measurement:'EUR'}}}};
  assert.equal(money.$('.value').textContent,(16.4537058824).toLocaleString(locale,{style:'currency',currency:'EUR'}));
  overview.setConfig({mode:'header'});assert(overview.$('#weather-text').textContent.startsWith(weather));
  overview.setConfig({mode:'header',weather_auto:false});assert.equal(overview.$('.weather').hidden,true);
  const originalCreate=ctx.document.createElement;ctx.document.createElement=name=>name==='ar-glass-universal-color-editor'?new (tags.get(name))():originalCreate(name);
  const weatherEditor=Overview.getConfigElement();ctx.document.createElement=originalCreate;weatherEditor.setConfig({mode:'header'});assert.equal(weatherEditor.form.schema.find(f=>f.name==='entity').selector.entity.domain,'weather');
  const airStates={
    'sensor.air_quality':{state:'good',attributes:{friendly_name:'Qualità dell’aria',device_class:'enum'}},
    'sensor.indoor_humidity':{state:'56',attributes:{device_class:'humidity',unit_of_measurement:'%'}},
    'sensor.pm2_5':{state:'7',attributes:{device_class:'pm25',unit_of_measurement:'µg/m³'}},
    'sensor.tvoc_level':{state:'low',attributes:{device_class:'enum'}},
    'sensor.battery':{state:'90',attributes:{device_class:'battery',unit_of_measurement:'%'}},
    'sensor.cost':{state:'16.4',attributes:{unit_of_measurement:'EUR'}}
  };
  for(const [key,id] of [['air','sensor.air_quality'],['humidity','sensor.indoor_humidity'],['pm','sensor.pm2_5'],['tvoc','sensor.tvoc_level']]){
    assert.deepEqual(Array.from(ctx.ARGlassAir.candidates(airStates,key)),[id]);
  }
  const AirEditor=tags.get('ar-glass-air-sensor-editor'),editor=new AirEditor();
  editor.setConfig({profile:'air'});editor.hass={states:airStates,locale:{language:locale}};
  assert.equal(editor.schema.find(f=>f.name==='pm_entity').selector.select.options.length,2);
  assert(!editor.schema.find(f=>f.name==='humidity_entity').selector.select.options.some(o=>o.value==='sensor.battery'));
  // Old Home metric with no entity reads the configured air page, without writing config.
  const airMetric=new Overview();let requests=0;
  airMetric.setConfig({mode:'metric',icon:'mdi:air-filter',navigation_path:'/ar-test/aria'});
  airMetric.hass={locale:{language:locale},states:airStates,callWS:async req=>{requests++;assert.equal(req.type,'lovelace/config');assert.equal(req.url_path,'ar-test');return {views:[{path:'aria',sections:[{cards:[{type:'custom:ar-glass-universal-sensor',profile:'air',air_entity:'sensor.air_quality'}]}]}]};}};
  await new Promise(r=>setImmediate(r));
  assert.equal(airMetric.$('.value').textContent,locale.startsWith('it')?'Buona':'Good');assert.equal(requests,1);
  Object.assign(discovery.h.states,airStates);discovery.suggestFeature('air');
  assert.equal(discovery.model.air,'sensor.air_quality');assert.equal(discovery.model.pm,'sensor.pm2_5');
  const airCfg=Setup.buildConfig({...ui.targetModel(),features:{...ui.model.features,air:true},air:undefined,humidity:'sensor.indoor_humidity'},airStates);
  const airHome=airCfg.views[0].sections.flatMap(s=>s.cards);
  assert(airHome.some(c=>c.linked_field==='air_entity'&&c.navigation_path.endsWith('/aria')));
  assert(airHome.some(c=>c.linked_field==='humidity_entity'));
  // Controls on existing Home alarm metrics preserve PIN through the native dialog.
  ctx.CustomEvent=class {constructor(type,opts){this.type=type;this.detail=opts.detail;}};
  const alarm=new Overview(),alarmCalls=[],alarmEvents=[];alarm.dispatchEvent=ev=>alarmEvents.push(ev);
  const alarmId='alarm_control_panel.demo',alarmStates={[alarmId]:{state:'disarmed',attributes:{supported_features:3,code_arm_required:true}}};
  alarm.setConfig({mode:'metric',entity:alarmId,navigation_path:'/ar-test/sicurezza'});
  const ah={locale:{language:locale},states:alarmStates,callService:async(...a)=>alarmCalls.push(a)};alarm.hass=ah;
  assert.equal(alarm.$('.value').textContent,locale.startsWith('it')?'Disattivato':'Disarmed');
  const stop={stopPropagation(){}};let controls=alarm.$('.alarm-actions').children;assert.equal(controls.length,3);assert(controls[2].disabled);
  controls[0].onclick(stop);await new Promise(r=>setImmediate(r));assert.equal(alarmEvents.length,1);assert.equal(alarmCalls.length,0);
  alarmStates[alarmId].attributes.code_arm_required=false;alarm.hass=ah;
  ctx.window.confirm=()=>false;controls[0].onclick(stop);await new Promise(r=>setImmediate(r));assert.equal(alarmCalls.length,0);
  ctx.window.confirm=()=>true;controls[0].onclick(stop);await new Promise(r=>setImmediate(r));assert.equal(alarmCalls.length,1);assert.equal(alarmCalls[0][1],'alarm_arm_home');
  alarmStates[alarmId].state='armed_home';alarm.hass=ah;controls=alarm.$('.alarm-actions').children;assert(!controls[2].disabled);controls[2].onclick(stop);await new Promise(r=>setImmediate(r));assert.equal(alarmEvents.length,2);assert.equal(alarmCalls.length,1);
  // Humidity card always created, and intercom requires explicit configured entities.
  const optionalCfg=Setup.buildConfig({...ui.targetModel(),features:{...ui.model.features,air:true,intercom:true,security:true},humidity:undefined,alarm:alarmId,intercomDing:'binary_sensor.demo_ding',intercomDoor:'button.demo_open_door',intercomStream:'demo-intercom'},airStates);
  const optionalCards=optionalCfg.views[0].sections.flatMap(s=>s.cards);
  const humid=optionalCards.find(c=>c.linked_field==='humidity_entity');assert(humid&&!humid.entity);
  const intercom=optionalCards.find(c=>c.type==='custom:ar-glass-universal-intercom');assert.equal(intercom.ding,'binary_sensor.demo_ding');assert.equal(intercom.door,'button.demo_open_door');assert.equal(intercom.stream,'demo-intercom');
  const emptyIntercom=Setup.buildConfig({...ui.targetModel(),features:{...ui.model.features,intercom:true},intercomDoor:'switch.not_a_button'},airStates).views[0].sections.flatMap(s=>s.cards).find(c=>c.type==='custom:ar-glass-universal-intercom');assert(!emptyIntercom.door);
  Object.assign(discovery.h.states,{'binary_sensor.demo_ding':{state:'off',attributes:{}},'button.demo_open_door':{state:'unknown',attributes:{}},'button.demo_restart':{state:'unknown',attributes:{}}});
  assert.deepEqual(Array.from(discovery.intercomCandidates('ding')),['binary_sensor.demo_ding']);assert.deepEqual(Array.from(discovery.intercomCandidates('door')),['button.demo_open_door']);assert(!discovery.model.intercomDoor);
  const IC=tags.get('ar-glass-universal-intercom'),ic=new IC();ic.update=()=>{};ic.note=()=>{};
  const doorCalls=[];ic._hass={states:{'button.demo_open_door':{state:'unknown'},'switch.bad':{state:'on'}},callService:async(...a)=>doorCalls.push(a)};
  ic.c={door:'button.demo_open_door'};ctx.window.confirm=()=>false;await ic.openDoor();assert.equal(doorCalls.length,0);
  ctx.window.confirm=()=>true;ic.c={door:'switch.bad'};await ic.openDoor();assert.equal(doorCalls.length,0);
  ic.c={door:'button.demo_open_door'};await ic.openDoor();assert.equal(doorCalls.length,1);assert.equal(doorCalls[0][0],'button');assert.equal(doorCalls[0][1],'press');
  // Permanent configuration center: preserve manual additions, stable room paths and conflicts.
  const Manager=ctx.ARGlassManager;
  const original=Setup.buildConfig(ui.targetModel(),ui.h.states);
  const oldSettings=Manager.settingsCard(original);assert.equal(oldSettings.mode,'manage');assert(!oldSettings.managed_baseline.views.some(v=>v.path==='configurazione'));
  const current=Manager.clone(original);
  current.views[0].sections[0].cards.push({type:'markdown',content:'Manual note'});
  current.views.push({title:'Manual page',path:'manual-page',cards:[{type:'markdown',content:'Custom'}]});
  const edited=Manager.clone(oldSettings.managed_model);edited.name='Updated house';edited.rooms[0].name='Renamed room';edited.rooms[0].entities.push('switch.demo');
  const next=Setup.buildConfig(edited,{...ui.h.states,'switch.demo':{state:'off',attributes:{}}});
  const nextSettings=Manager.settingsCard(next);
  const merged=Manager.plan(oldSettings.managed_baseline,current,next,nextSettings);
  assert(merged.views.some(v=>v.path==='manual-page'));assert(merged.views[0].sections[0].cards.some(c=>c.type==='markdown'));
  assert.equal(merged.views[0].sections[0].cards[0].name,'Updated house');
  assert.equal(merged.views.find(v=>v.path==='cucina-personale').title,'Renamed room');
  assert(merged.views.find(v=>v.path==='cucina-personale').sections.flatMap(s=>s.cards).some(c=>c.entity==='switch.demo'));
  const conflict=Manager.clone(current);conflict.views[0].sections[0].cards[0].name='Manual name';
  assert.throws(()=>Manager.plan(oldSettings.managed_baseline,conflict,next,nextSettings));
  const unchanged=Manager.plan(oldSettings.managed_baseline,conflict,original,oldSettings);
  assert.equal(unchanged.views[0].sections[0].cards[0].name,'Manual name');
  const legacy=Manager.clone(original);legacy.views=legacy.views.filter(v=>v.path!=='configurazione');legacy.views.push({path:'configurazione',cards:[{type:'custom:ar-glass-universal-setup',mode:'manage'}]});
  const imported=Manager.infer(legacy,oldSettings.managed_model.path,locale.startsWith('it')?'it':'en');
  assert.equal(imported.rooms[0].pagePath,'cucina-personale');assert(imported.rooms[0].entities.includes('light.demo'));
  const adoption=Setup.buildConfig(imported,ui.h.states);
  const adopted=Manager.plan(Manager.settingsCard(adoption).managed_baseline,legacy,adoption,Manager.settingsCard(adoption));
  assert.equal(Manager.settingsCard(adopted).managed_version,1);
  // Cleaning center settings reach both cards and adopt auxiliary entities configured manually.
  const cleaning=Setup.buildConfig({...ui.targetModel(),features:{...ui.model.features,robot:true},
    robot:'vacuum.demo',robotOptions:{water:'select.water',battery:'sensor.battery',map:'button.invalid'}},ui.h.states);
  const robotCard=cfg=>cfg.views.find(v=>v.path==='pulizia').sections[0].cards[0];
  const robotSummary=cfg=>cfg.views[0].sections.flatMap(s=>s.cards).find(c=>c.entity==='vacuum.demo');
  assert.equal(robotCard(cleaning).water,'select.water');
  assert.equal(robotCard(cleaning).map,undefined);
  assert.equal(robotCard(cleaning).ecovacs_zones,false);
  assert.equal(robotSummary(cleaning).battery,'sensor.battery');
  const robotSettings=Manager.settingsCard(cleaning),robotLive=Manager.clone(cleaning);
  robotCard(robotLive).work_mode='select.mode';
  const robotManager=new Setup();
  const priorPath=ctx.location;
  const robotPath=robotSettings.managed_model.path;
  ctx.location={pathname:'/'+robotPath+'/configurazione'};
  robotManager.setConfig(robotSettings);
  robotManager.hass={...ui.h,user:{is_admin:true},callWS:async req=>{
    if(req.type==='lovelace/dashboards/list')return [{url_path:robotPath,mode:'storage'}];
    if(req.type==='lovelace/config')return Manager.clone(robotLive);
    return ui.h.callWS(req);
  }};
  await robotManager.startPromise;
  assert.equal(robotManager.model.robotOptions.work_mode,'select.mode');
  robotManager.model.robotOptions.active_map='select.map';
  const robotNext=Setup.buildConfig(robotManager.targetModel(),ui.h.states);
  const robotMerged=Manager.plan(robotManager.baseline,robotLive,robotNext,Manager.settingsCard(robotNext));
  assert.equal(robotCard(robotMerged).work_mode,'select.mode');
  assert.equal(robotCard(robotMerged).active_map,'select.map');
  ctx.location=priorPath;
  // Actual managed save targets exactly the existing dashboard and rejects concurrent changes.
  const mgr=new Setup();const previousLocation=ctx.location;const path=oldSettings.managed_model.path;let saves=[],live=Manager.clone(original);
  ctx.location={pathname:'/'+path+'/configurazione',assign(){}};
  mgr.setConfig(oldSettings);mgr.hass={...ui.h,user:{is_admin:true},callWS:async req=>{
    if(req.type==='lovelace/dashboards/list')return [{url_path:path,mode:'storage'}];
    if(req.type==='lovelace/config')return Manager.clone(live);
    if(req.type==='lovelace/config/save'){saves.push(req);live=Manager.clone(req.config);return {};}
    return ui.h.callWS(req);
  }};
  await mgr.startPromise;assert(mgr.ready);assert.equal(mgr.model.rooms[0].name,ui.model.rooms[0].name);
  mgr.model.name='Saved home';const pending=Setup.buildConfig(mgr.targetModel(),mgr.h.states);ctx.window.confirm=()=>true;
  live.views.push({path:'concurrent',cards:[]});await mgr.saveManaged(pending,{disabled:false});assert.equal(saves.length,0);
  live=Manager.clone(original);await mgr.saveManaged(pending,{disabled:false});assert.equal(saves.length,1);assert.equal(saves[0].url_path,path);assert.equal(live.views[0].sections[0].cards[0].name,'Saved home');
  // A renamed Settings URL is accepted; a duplicate management card is rejected.
  const customPath=Manager.clone(original);customPath.views.at(-1).path='impostazioni';
  assert.equal(Manager.settingsEntry(customPath).view.path,'impostazioni');
  const customModel=Manager.clone(oldSettings.managed_model);customModel.settingsPath='impostazioni';customModel.name='New title';
  const customNext=Setup.buildConfig(customModel,ui.h.states);
  const customMerged=Manager.plan(oldSettings.managed_baseline,customPath,customNext,Manager.settingsCard(customNext));
  assert.equal(customMerged.views.at(-1).path,'impostazioni');
  const duplicate=Manager.clone(customPath);duplicate.views.push({path:'another',cards:[{type:'custom:ar-glass-universal-setup',mode:'manage'}]});assert(!Manager.settingsCard(duplicate));
  // Registry refresh proposes devices without changing selected entities or saving.
  const selectedRoom=mgr.model.rooms[0]; const originalEntities=Array.from(selectedRoom.entities);
  mgr.model.knownEntities=['light.demo','light.existing'];
  const scanStates={...mgr.h.states,'light.new':{state:'on',attributes:{}},'light.existing':{state:'off',attributes:{}},'light.diagnostic':{state:'off',attributes:{}},'switch.unassigned':{state:'off',attributes:{}}};
  mgr.hass={...mgr.h,states:scanStates,callWS:async req=>{
    if(req.type==='config/area_registry/list')return [{area_id:selectedRoom.id,name:selectedRoom.name},{area_id:'new-area',name:'New area'}];
    if(req.type==='config/entity_registry/list')return [{entity_id:'light.demo',area_id:selectedRoom.id},{entity_id:'light.new',area_id:selectedRoom.id},{entity_id:'light.existing',area_id:selectedRoom.id},{entity_id:'light.diagnostic',area_id:selectedRoom.id,entity_category:'diagnostic'},{entity_id:'switch.unassigned'}];
    if(req.type==='config/device_registry/list')return [];
    throw Error('Unexpected request');
  }};
  await mgr.refreshDiscovery();
  assert.deepEqual(Array.from(selectedRoom.entities),originalEntities);
  assert.equal(mgr.t('Aggiungi'),locale.startsWith('it')?'Aggiungi':'Add');
  const report=mgr.syncReport(),row=report.rooms.find(x=>x.room.id===selectedRoom.id);
  assert(row.available.some(x=>x.id==='light.new'&&x.fresh));assert(row.available.some(x=>x.id==='light.existing'&&!x.fresh));assert(!row.available.some(x=>x.id==='light.diagnostic'));
  assert(report.unassigned.includes('switch.unassigned'));assert(report.newAreas.some(x=>x.id==='new-area'));
  assert(mgr.addDiscovered(selectedRoom,'light.new'));assert(!mgr.addDiscovered(selectedRoom,'light.new'));assert(!mgr.addDiscovered(selectedRoom,'light.diagnostic'));
  assert.equal(saves.length,1);assert(mgr.targetModel().knownEntities.includes('light.new'));
  mgr.h.states['light.new'].state='unavailable';assert(mgr.syncReport().rooms[0].alerts.some(x=>x.id==='light.new'&&x.issues.includes('Entità non disponibile')));
  delete mgr.h.states['light.new'];assert(mgr.syncReport().rooms[0].alerts.some(x=>x.id==='light.new'&&x.issues.includes('Entità senza stato')));
  assert(selectedRoom.entities.includes('light.new'));
  mgr.h.states['light.new']={state:'on',attributes:{}};
  const moveTarget=mgr.model.rooms.find(r=>r.id==='new-area');moveTarget.selected=true;mgr.areaIndex.set('light.new',moveTarget.id);
  assert(mgr.syncReport().rooms[0].alerts.some(x=>x.id==='light.new'&&x.issues.includes('Area cambiata')));
  assert(mgr.moveDiscovered(selectedRoom,'light.new',moveTarget));assert(!selectedRoom.entities.includes('light.new'));assert(moveTarget.entities.includes('light.new'));assert.equal(saves.length,1);
  // Read-only diagnostics: unique refs, expected button state, missing links and optional setup.
  const auditCfg={views:[{path:'home',title:'Private house',sections:[{cards:[
    {type:'custom:ar-glass-universal-room',controls:['light.demo','light.missing','light.offline'],navigation_path:'/ar-test/broken'},
    {type:'custom:ar-glass-universal-overview',entity:'light.demo'},
    {type:'custom:ar-glass-universal-intercom',ding:'event.ding',door:'button.door'},
    {type:'custom:ar-glass-universal-energy'},
    {type:'custom:ar-glass-universal-unknown',entity:'sensor.bad'},
    {type:'custom:ar-glass-universal-setup',mode:'manage',managed_model:{entities:['sensor.secret']}},
    {type:'markdown',content:'sensor.private'}
  ]}]}]};
  const auditStates={'light.demo':{state:'on'},'light.offline':{state:'unavailable'},'button.door':{state:'unknown'},'event.ding':{state:'unknown'},'sensor.bad':{state:'unknown'}};
  const audit=Manager.audit(auditCfg,auditStates,'ar-test',x=>tags.has(x));
  assert.equal(audit.counts.entities,6);assert.equal(audit.counts.available,3);assert.equal(audit.counts.missing,1);assert.equal(audit.counts.unavailable,1);assert.equal(audit.counts.unknown,1);assert.equal(audit.counts.navigation,1);assert.equal(audit.counts.configuration,1);assert.equal(audit.counts.card,1);
  assert(!JSON.stringify(audit.counts).includes('Private house'));assert(!JSON.stringify(audit.counts).includes('light.'));
  let reads=0;mgr.hass={...mgr.h,states:auditStates,callWS:async req=>{assert.equal(req.type,'lovelace/config');assert.equal(req.url_path,path);reads++;return auditCfg;}};
  mgr.step=0;await mgr.runDiagnostics();assert.equal(reads,1);assert.equal(mgr.diagnosticResult.counts.missing,1);assert.equal(saves.length,1);assert(gather(mgr.element('main')).includes(mgr.t('Copia riepilogo anonimo')));
  // Safety regression: the Security center must match Home confirmation and native PIN rules.
  const sec=new (tags.get('ar-glass-universal-security'))(),secCalls=[],secEvents=[];
  sec.render=()=>{};sec.dispatchEvent=ev=>secEvents.push(ev);
  const secId='alarm_control_panel.test',secState={state:'disarmed',attributes:{supported_features:3,code_arm_required:false}};
  sec.setConfig({ring:secId,blink:'switch.bad',blink_camera:'camera.test',blink_snapshot:true});
  sec.hass={locale:{language:locale},states:{[secId]:secState,'camera.test':{state:'idle'},'alarm_control_panel.other':secState},services:{blink:{trigger_camera:{}}},callService:async(...a)=>secCalls.push(a)};
  ctx.window.confirm=()=>false;await sec.service('alarm_control_panel','alarm_arm_home',secId);assert.equal(secCalls.length,0);
  ctx.window.confirm=()=>true;await sec.service('alarm_control_panel','alarm_arm_home',secId);assert.equal(secCalls.length,1);
  await sec.service('alarm_control_panel','alarm_disarm',secId);await sec.service('alarm_control_panel','alarm_arm_home','alarm_control_panel.other');assert.equal(secCalls.length,1);
  secState.attributes.code_arm_required=true;await sec.service('alarm_control_panel','alarm_arm_away',secId);assert.equal(secEvents.length,1);assert.equal(secCalls.length,1);
  assert.equal(sec._c.blink,'');
  // No dashboard writes without an affirmative admin flag.
  const noAdmin=new Setup();noAdmin.h={user:{is_admin:false},callWS:async()=>{throw Error('unauthorized write');}};noAdmin.currentPath='ar-test';
  await noAdmin.createDashboard({},{});await noAdmin.replaceWizard({},{});
  // Vacuum actions must match current selected entities, capabilities and values.
  const vac=new (tags.get('ar-glass-universal-vacuum'))(),vacCalls=[];vac.render=()=>{};
  vac.setConfig({entity:'vacuum.test',water:'select.water',map:'image.map'});
  vac.h={states:{'vacuum.test':{state:'docked',attributes:{supported_features:8192}},'select.water':{state:'low',attributes:{options:['low','high']}},'image.map':{state:'idle',attributes:{entity_picture:'https://example.invalid/map.svg'}}},callService:async(...a)=>vacCalls.push(a)};
  await vac.service('vacuum','start',{entity_id:'vacuum.test'});assert.equal(vacCalls.length,1);
  await vac.service('vacuum','send_command',{entity_id:'vacuum.test',command:'custom_area'});await vac.service('select','select_option',{entity_id:'select.water',option:'bad'});assert.equal(vacCalls.length,1);
  await vac.service('select','select_option',{entity_id:'select.water',option:'high'});assert.equal(vacCalls.length,2);
  ctx.URL=URL;ctx.location.origin='https://ha.example';ctx.fetch=async()=>{throw Error('external map requested');};
  await assert.rejects(vac.readZoneMap(),e=>!e.message.includes('external map requested'));
  vac.h.states['image.map'].attributes.entity_picture='/api/image_proxy/image.map?token=demo';
  let fetchArgs;ctx.fetch=async(...args)=>{fetchArgs=args;return {ok:true,headers:{get:()=>null},text:async()=>'<svg viewBox="0 0 100 100"/>'};};ctx.DOMParser=class{parseFromString(){return {documentElement:{localName:'svg',getAttribute:()=> '0 0 100 100'}};}};
  await vac.readZoneMap();assert.equal(fetchArgs[0],'/api/image_proxy/image.map?token=demo');assert.equal(fetchArgs[1].redirect,'error');
  // Non-linked metrics have no interval; linked/header intervals are released.
  let timers=0,cleared=0;ctx.setInterval=()=>++timers;ctx.clearInterval=()=>cleared++;
  const metric=new Overview();metric.setConfig({mode:'metric',entity:'sensor.demo'});metric.connectedCallback();assert.equal(timers,0);metric.setConfig({mode:'header'});metric.connectedCallback();assert.equal(timers,1);metric.disconnectedCallback();assert.equal(cleared,1);
  // Floor plan: safe local/HA-upload URLs and adoption of already edited map fields.
  const fp=ctx.ARGlassFloorplan;const imageId='a'.repeat(32);
  const ts={state:'21.2',attributes:{device_class:'temperature',unit_of_measurement:'°C'}};
  assert.equal(fp.roomDestination({entity:'sensor.temp',room_path:'cucina'},ts,'/ar-test/home'),'/ar-test/cucina');
  assert.equal(fp.roomDestination({entity:'light.demo',room_path:'cucina'},ts,'/ar-test/home'),'');
  assert.equal(fp.roomDestination({entity:'sensor.temp',room_path:'https://outside.example'},ts,'/ar-test/home'),'');
  assert.equal(fp.roomDestination({entity:'sensor.temp',room_path:'../settings'},ts,'/ar-test/home'),'');
  const rooms=fp.roomOptionsFromConfig({views:[{path:'home',cards:[{type:'custom:ar-glass-universal-room',name:'Kitchen',navigation_path:'/ar-test/cucina',temperature_entity:'sensor.temp'},{type:'custom:ar-glass-universal-room',name:'Broken',navigation_path:'/ar-test/missing'}]},{path:'cucina'}]},'ar-test');
  assert.equal(rooms.length,1);assert.equal(rooms[0].temperature,'sensor.temp');
  assert.equal(fp.imagePath('/local/ar-floorplan/giorno.webp'),'/local/ar-floorplan/giorno.webp');
  assert.equal(fp.imagePath('media-source://image_upload/'+imageId),'/api/image/serve/'+imageId+'/original');
  assert.equal(fp.imagePath('https://outside.example/map.png'),'');assert.equal(fp.imagePath('/local/%2e%2e/config'),'');assert.equal(fp.point(105),100);assert.equal(fp.point(22.345),22.3);
  const mapModel=Manager.clone(oldSettings.managed_model);mapModel.features.floorplan=true;
  const mapConfig=Setup.buildConfig(mapModel,ui.h.states);
  const savedMap=mapConfig.views[0].sections.flatMap(s=>s.cards).find(c=>c.type==='custom:ar-glass-universal-floorplan');
  savedMap.image='/local/old.webp';savedMap.markers=[{entity:'light.demo',x:20,y:30}];savedMap.custom_setting='keep';
  const mapSetup=new Setup();mapSetup.setConfig(Manager.settingsCard(mapConfig));mapSetup.hass={...ui.h,user:{is_admin:true},callWS:async req=>{
    if(req.type==='lovelace/dashboards/list')return [{url_path:path,mode:'storage'}];
    if(req.type==='lovelace/config')return Manager.clone(mapConfig);
    return ui.h.callWS(req);
  }};await mapSetup.startPromise;assert(mapSetup.ready);assert.equal(mapSetup.model.floorplan.image,'/local/old.webp');
  mapSetup.model.floorplan.markers[0].x=67;
  const mapNext=Setup.buildConfig(mapSetup.targetModel(),ui.h.states);
  const mapMerged=Manager.plan(mapSetup.baseline,mapConfig,mapNext,Manager.settingsCard(mapNext));
  const mergedMap=mapMerged.views[0].sections.flatMap(s=>s.cards).find(c=>c.type==='custom:ar-glass-universal-floorplan');
  assert.equal(mergedMap.image,'/local/old.webp');assert.equal(mergedMap.markers[0].x,67);assert.equal(mergedMap.custom_setting,'keep');
  ctx.location=previousLocation;
  const roomCard=new (tags.get('ar-glass-universal-room'))();roomCard.setConfig({profile:'cucina'});roomCard.hass={locale:{language:locale},states:{}};
  assert.equal(roomCard.$('name').textContent,room);
  roomCard.setConfig({profile:'cucina',temperature_entity:'sensor.temp'});roomCard.hass={locale:{language:locale},states:{'sensor.temp':{state:'72.5',attributes:{unit_of_measurement:'°F'}}}};assert(roomCard.$('temperature').textContent.endsWith(' °F'));
  ui.nameTouched=true;ui.model.name='My custom home';ui.hass={...ui.h,locale:{language:'it'}};assert.equal(ui.model.name,'My custom home');
  console.log('PASS',locale,'18 card metadata;',forms.length,'forms; switch, wizard, room and weather');
 }
})().catch(e=>{console.error(e);process.exitCode=1});
