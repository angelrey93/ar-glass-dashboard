// Run with Node.js, Playwright and Chromium installed.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
 try{
 for(const [locale,expected,continueLabel,heading] of [['it-IT','Configura AR Glass Dashboard','Continua','Illuminazione'],['en-US','Set up AR Glass Dashboard','Continue','Lighting'],['de-DE','Set up AR Glass Dashboard','Continue','Lighting']]){
  const page=await browser.newPage({viewport:{width:950,height:850}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.setContent('<ar-glass-universal-setup></ar-glass-universal-setup>');
  await page.addScriptTag({path:path.join(__dirname,'../ar-glass-dashboard.js')});
  await page.evaluate(locale=>{
   const setup=document.querySelector('ar-glass-universal-setup');
   setup.hass={locale:{language:locale},user:{is_admin:true},states:{'light.demo':{state:'off',attributes:{friendly_name:'Luce utente'}},'switch.unassigned':{state:'off',attributes:{friendly_name:'Unassigned plug'}},'sensor.measurement':{state:'5',attributes:{friendly_name:'Measurement'}}},callWS:async ({type})=>({
    'config/area_registry/list':[{area_id:'test',name:'Cucina personale'}],
    'config/entity_registry/list':[{entity_id:'light.demo',area_id:'test'}],
    'config/device_registry/list':[],
    'lovelace/dashboards/list':[]
   })[type]||[]};setup.setConfig({});
  },locale);
  await page.waitForFunction(()=>document.querySelector('ar-glass-universal-setup').ready);
  const setup=page.locator('ar-glass-universal-setup');
  assert.equal(await setup.locator('h2').innerText(),expected);
  await setup.getByRole('button',{name:continueLabel,exact:true}).click();
  assert.equal(await setup.locator('.room-info strong').innerText(),'Cucina personale');
  assert.equal(await setup.locator('.selection-count').count(),0,'Quick setup must keep room details closed');
  await setup.locator('.room-open').click();
  assert.equal(await setup.locator('.selection-count').innerText(),locale.startsWith('it')?'1 selezionati':'1 selected');
  assert.equal(await setup.locator('.device-option').filter({hasText:'Unassigned plug'}).count(),1);
  assert.equal(await setup.locator('.device-option').filter({hasText:'Unassigned plug'}).locator('input').isChecked(),false);
  assert.equal(await setup.locator('.device-option').filter({hasText:'Measurement'}).count(),0);
  await setup.getByRole('button',{name:locale.startsWith('it')?'Mostra tutte le entità visibili':'Show all visible entities',exact:true}).click();
  assert.equal(await setup.locator('.device-option').filter({hasText:'Measurement'}).count(),1);
  await setup.locator('.room-open').click();
  assert.equal(await setup.locator('.selection-count').count(),0);
  await setup.getByRole('button',{name:continueLabel,exact:true}).click();
  await setup.getByRole('button',{name:continueLabel,exact:true}).click();
  const cfg=await page.evaluate(()=>{const e=document.querySelector('ar-glass-universal-setup');return e.constructor.buildConfig(e.targetModel(),e.h.states)});
  assert.equal(cfg.views[1].title,'Cucina personale');
  assert.equal(cfg.views[1].path,'cucina-personale');
  const card=cfg.views[1].sections[1].cards;
  assert.equal(card[0].heading,heading);assert.equal(card[1].entity,'light.demo');
  assert.equal(cfg.views[2].path,'batterie');
  assert.equal(cfg.views[2].title,locale.startsWith('it')?'Centro batterie':'Battery center');
  assert.equal(cfg.views.at(-1).path,'configurazione');
  const managed=await page.evaluate(config=>{
    const m=globalThis.ARGlassManager,s=m.settingsCard(config);
    const current=m.clone(config); current.views[0].sections[0].cards.push({type:'markdown',content:'Manual note'});
    const edited=m.clone(s.managed_model); edited.name='Edited home';
    const setup=document.querySelector('ar-glass-universal-setup');
    const next=setup.constructor.buildConfig(edited,setup.h.states);
    return m.plan(s.managed_baseline,current,next,m.settingsCard(next));
  },cfg);
  assert.equal(managed.views[0].sections[0].cards[0].name,'Edited home');
  assert(managed.views[0].sections[0].cards.some(c=>c.type==='markdown'));
  await page.evaluate(()=>{
    const e=document.querySelector('ar-glass-universal-setup');
    e.manage=true;e.uiLanguage=e.model.language;e.step=1;e.model.knownEntities=['light.demo'];
    e.h.states['light.new']={state:'off',attributes:{friendly_name:'New lamp'}};
    e.catalog.set('light.new',{entity_id:'light.new',area_id:'test'});e.areaIndex.set('light.new','test');e.render();
  });
  const group=setup.locator('details').filter({hasText:'New lamp'});
  await group.locator('summary').click();
  await group.getByRole('button',{name:locale.startsWith('it')?'Aggiungi':'Add',exact:true}).click();
  assert(await setup.evaluate(e=>e.model.rooms[0].entities.includes('light.new')));
  assert.equal(await setup.locator('details').filter({hasText:'New lamp'}).count(),0);
  await page.evaluate(()=>{
    const e=document.querySelector('ar-glass-universal-setup');e.currentPath='ar-test';e.step=0;
    e.h.callWS=async req=>{if(req.type!=='lovelace/config')throw Error('Unexpected request');return {views:[{path:'home',cards:[{type:'custom:ar-glass-universal-overview',name:'Private name',entity:'sensor.missing',navigation_path:'/ar-test/broken'}]}]};};e.render();
  });
  await setup.getByRole('button',{name:locale.startsWith('it')?'Verifica dashboard salvata':'Check saved dashboard',exact:true}).click();
  await setup.locator('.diagnostic-grid').waitFor();
  assert.equal(await setup.locator('.diagnostic-warning').count(),2);
  const anonymous=await setup.locator('.diagnostics textarea').inputValue();assert(!anonymous.includes('sensor.missing'));assert(!anonymous.includes('Private name'));assert(!anonymous.includes('ar-test'));
  await page.evaluate(locale=>{
   const e=document.createElement('ar-glass-universal-overview');document.body.append(e);
   e.setConfig({mode:'header',entity:'weather.demo'});
   e.hass={locale:{language:locale},states:{'weather.demo':{state:'partlycloudy',attributes:{temperature:5}}}};
   const r=document.createElement('ar-glass-universal-room');document.body.append(r);r.setConfig({profile:'cucina'});r.hass={locale:{language:locale},states:{}};
  },locale);
  assert.match(await page.locator('ar-glass-universal-overview').locator('#weather-text').innerText(),locale.startsWith('it')?/Parzialmente nuvoloso/:/Partly cloudy/);
  assert.equal(await page.locator('ar-glass-universal-room').locator('#name').innerText(),locale.startsWith('it')?'Cucina':'Kitchen');
  await page.evaluate(locale=>{
   const states={'sensor.cost':{state:'16.4537058824',attributes:{unit_of_measurement:'EUR'}},'sensor.air_quality':{state:'good',attributes:{friendly_name:'Qualità dell’aria',device_class:'enum'}},'sensor.battery':{state:'80',attributes:{device_class:'battery',unit_of_measurement:'%'}},'sensor.humidity':{state:'56',attributes:{device_class:'humidity',unit_of_measurement:'%'}}};
   const money=document.createElement('ar-glass-universal-overview');money.id='money-metric';money.style.width='220px';document.body.append(money);money.setConfig({mode:'metric',name:'Energy',entity:'sensor.cost'});money.hass={locale:{language:locale},states};
   const air=document.createElement('ar-glass-universal-overview');air.id='air-metric';document.body.append(air);air.setConfig({mode:'metric',icon:'mdi:air-filter',navigation_path:'/ar-test/aria'});air.hass={locale:{language:locale},states,callWS:async()=>({views:[{path:'aria',sections:[{cards:[{type:'custom:ar-glass-universal-sensor',profile:'air',air_entity:'sensor.air_quality'}]}]}]})};
   const editor=document.createElement('ar-glass-air-sensor-editor');editor.id='air-editor';document.body.append(editor);editor.setConfig({profile:'air'});editor.hass={locale:{language:locale},states};
  },locale);
  await page.waitForFunction(()=>document.querySelector('#air-metric').shadowRoot.querySelector('.value').textContent!=='—');
  assert.equal(await page.locator('#air-metric').locator('.value').innerText(),locale.startsWith('it')?'Buona':'Good');
  assert.equal(await page.locator('#money-metric').locator('.value').innerText(),(16.4537058824).toLocaleString(locale,{style:'currency',currency:'EUR'}));
  assert.equal(await page.locator('#air-editor').evaluate(e=>e.schema.find(f=>f.name==='humidity_entity').selector.select.options.length),2);
  await page.evaluate(locale=>{
   const alarm=document.createElement('ar-glass-universal-overview');alarm.id='alarm-metric';alarm.style.width='220px';document.body.append(alarm);alarm.setConfig({mode:'metric',entity:'alarm_control_panel.demo',navigation_path:'/ar-test/sicurezza'});
   alarm.hass={locale:{language:locale},states:{'alarm_control_panel.demo':{state:'disarmed',attributes:{supported_features:3,code_arm_required:true}}},callService:async()=>{throw Error('Unexpected service call');}};
   alarm.addEventListener('hass-more-info',ev=>{alarm.dataset.native=ev.detail.entityId;});
  },locale);
  const alarm=page.locator('#alarm-metric');assert.equal(await alarm.locator('.alarm-actions button').count(),3);
  assert.equal(await alarm.locator('.value').innerText(),locale.startsWith('it')?'Disattivato':'Disarmed');
  await alarm.locator('.alarm-actions button').first().click();assert.equal(await alarm.getAttribute('data-native'),'alarm_control_panel.demo');
  await page.evaluate(locale=>{
   const hass={locale:{language:locale},states:{
     'vacuum.demo':{state:'docked',attributes:{friendly_name:'Ambrogio',battery_level:91,supported_features:8192}},
     'sensor.demo_battery':{state:'100',attributes:{device_class:'battery'}},
     'select.demo_mode':{state:'vacuum',attributes:{options:['vacuum','mop']}},
     'select.demo_water':{state:'low',attributes:{options:['low','high']}},
     'select.demo_map':{state:'floor_1',attributes:{options:['floor_1','floor_2']}},
     'binary_sensor.demo_mop':{state:'on',attributes:{}},
     'sensor.demo_duration':{state:'220.137222222222',attributes:{unit_of_measurement:'h'}},
     'sensor.demo_last_duration':{state:'18.0',attributes:{unit_of_measurement:'min'}}
   }};
   const summary=document.createElement('ar-glass-universal-overview');summary.id='robot-summary';summary.style.width='140px';
   summary.setConfig({mode:'metric',name:'Centro pulizia',icon:'mdi:robot-vacuum-variant',entity:'vacuum.demo',battery:'sensor.demo_battery',navigation_path:'/ar-test/pulizia'});
   summary.hass=hass;document.body.append(summary);
   const vacuum=document.createElement('ar-glass-universal-vacuum');
   vacuum.setConfig({entity:'vacuum.demo',work_mode:'select.demo_mode',water:'select.demo_water',
     active_map:'select.demo_map',mop_mounted:'binary_sensor.demo_mop',total_duration:'sensor.demo_duration',
     last_duration:'sensor.demo_last_duration'});
   vacuum.hass={...hass,callService:async(...args)=>{vacuum.dataset.lastCall=JSON.stringify(args);}};
   document.body.append(vacuum);
  },locale);
  const robot=page.locator('#robot-summary'),vacuum=page.locator('ar-glass-universal-vacuum');
  assert.equal(await robot.locator('.name').innerText(),'Ambrogio');
  assert.equal(await robot.locator('.robot-battery').innerText(),(1).toLocaleString(locale,{style:'percent'}));
  assert((await robot.locator('.value').innerText()).startsWith(locale.startsWith('it')?'In base':'Docked'));
  assert(await robot.evaluate(e=>{const c=e.shadowRoot.querySelector('ha-card');return c.scrollWidth<=c.clientWidth+2;}));
  assert.equal(await vacuum.locator('[data-mode]').count(),2);
  assert.equal(await vacuum.locator('[data-select="water"]').count(),1);
  assert.equal(await vacuum.locator('[data-area="zone"]').isVisible(),false);
  await vacuum.locator('.map-details summary').click();
  assert.deepEqual(await vacuum.locator('.stat strong').allTextContents(),[
    locale.startsWith('it')?'220,14 h':'220.14 h','18 min'
  ]);
  await vacuum.locator('[data-select="active_map"]').selectOption('floor_2');
  await page.waitForFunction(()=>document.querySelector('ar-glass-universal-vacuum').dataset.lastCall);
  assert.deepEqual(JSON.parse(await vacuum.getAttribute('data-last-call')),['select','select_option',{entity_id:'select.demo_map',option:'floor_2'}]);
  // Real browser layout check at phone and tablet widths (optional Playwright test).
  await page.evaluate(locale=>{
   const e=document.createElement('ar-glass-universal-energy');document.body.append(e);
   e.setConfig({giorno_kwh:'sensor.demo_day',power_entity:'sensor.demo_w',history_entity:'sensor.demo_meter',device_mese_entities:['sensor.demo_day']});
   e.hass={locale:{language:locale},states:{'sensor.demo_day':{state:'2.5',attributes:{unit_of_measurement:'kWh',friendly_name:'Device demo'}},'sensor.demo_w':{state:'350',attributes:{unit_of_measurement:'W'}},'sensor.demo_meter':{state:'200',attributes:{unit_of_measurement:'kWh',state_class:'total_increasing'}}},callWS:async()=>({'sensor.demo_meter':[{start:Date.now(),change:2.5}]})};
  },locale);
  for(const width of [390,1100]){
   await page.setViewportSize({width,height:900});
   await page.locator('ar-glass-universal-energy').waitFor();
   const layout=await page.locator('ar-glass-universal-energy').evaluate(e=>({width:e.clientWidth,scroll:e.shadowRoot.querySelector('ha-card').scrollWidth,card:e.shadowRoot.querySelector('ha-card').clientWidth,columns:getComputedStyle(e.shadowRoot.querySelector('.summary')).gridTemplateColumns.split(' ').length}));
   assert(layout.scroll<=layout.card+2,'Energy center horizontal overflow');
   assert.equal(layout.columns,width===390?2:4);
  }
  // Narrow phone cards and configuration panel must not horizontally overflow.
  await page.evaluate(()=>{
    const r=document.querySelector('ar-glass-universal-room');r.id='narrow-room';r.style.width='140px';
    r.setConfig({name:'Nome stanza molto lungo',profile:'cucina',temperature_entity:'sensor.temp'});r.hass={locale:{language:'it'},states:{'sensor.temp':{state:'123.45',attributes:{unit_of_measurement:'°C'}}}};
    const money=document.querySelector('#money-metric');money.style.width='140px';money.hass={locale:{language:'it'},states:{'sensor.cost':{state:'123456789.99',attributes:{unit_of_measurement:'EUR'}}}};
    const h=document.querySelector('ar-glass-universal-overview');h.style.width='290px';
  });
  for(const width of [320,390,768,1100]){
    await page.setViewportSize({width,height:900});
    for(const selector of ['ar-glass-universal-setup','#narrow-room','#money-metric','ar-glass-universal-overview']){
      const layout=await page.locator(selector).first().evaluate(e=>{const c=e.shadowRoot.querySelector('ha-card');return {scroll:c.scrollWidth,client:c.clientWidth};});
      assert(layout.scroll<=layout.client+2,selector+' horizontal overflow at '+width+': '+JSON.stringify(layout));
    }
  }
  // Room icon and temperature remain legible on a narrow phone card and scale up on tablet.
  const narrow=page.locator('#narrow-room');
  assert.equal(await narrow.locator('#icon').evaluate(e=>getComputedStyle(e).getPropertyValue('--mdc-icon-size').trim()),'28px');
  assert.equal(await narrow.locator('#temperature').evaluate(e=>getComputedStyle(e).fontSize),'14px');
  await narrow.evaluate(e=>{e.style.width='310px';});
  assert.equal(await narrow.locator('#icon').evaluate(e=>getComputedStyle(e).getPropertyValue('--mdc-icon-size').trim()),'34px');
  assert.equal(await narrow.locator('#temperature').evaluate(e=>parseFloat(getComputedStyle(e).fontSize))>=19,true);
  // Visual floor plan editor: upload to HA, select a marker and tap the image.
  await page.route('https://ha.example/**',async route=>{
    await route.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR1sAAAAASUVORK5CYII=','base64')});
  });
  await page.evaluate(locale=>{
    const base=document.createElement('base');base.href='https://ha.example/';document.head.append(base);
    const e=document.createElement('ar-glass-universal-floorplan-editor');e.style.width='280px';document.body.append(e);
    e.hass={locale:{language:locale},user:{is_admin:true},states:{'light.demo':{state:'on',attributes:{friendly_name:'Test light'}}},fetchWithAuth:async (url,options)=>{
      e.dataset.upload=url+' '+options.method;return {ok:true,json:async()=>({id:'a'.repeat(32)})};
    }};
    e.setConfig({image:'/local/test.png',markers:[]});
    e.addEventListener('config-changed',ev=>{e.dataset.last=JSON.stringify(ev.detail.config);});
  },locale);
  const editor=page.locator('ar-glass-universal-floorplan-editor').last();
  await editor.getByRole('button',{name:locale.startsWith('it')?'Aggiungi indicatore':'Add marker',exact:true}).click();
  await editor.locator('ha-form').evaluate(e=>e.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{entity:'light.demo'}},bubbles:true,composed:true})));
  await editor.locator('.layer').waitFor({state:'visible'});
  const rect=await editor.locator('.layer').boundingBox();
  await editor.locator('.layer').click({position:{x:rect.width*.25,y:rect.height*.3}});
  let edited=JSON.parse(await editor.getAttribute('data-last'));assert.equal(edited.markers[0].entity,'light.demo');assert(Math.abs(edited.markers[0].x-25)<2);assert(Math.abs(edited.markers[0].y-30)<2);
  await editor.locator('input[type=file]').first().setInputFiles({name:'plan.png',mimeType:'image/png',buffer:Buffer.from([1,2,3])});
  await page.waitForFunction(()=>document.querySelector('ar-glass-universal-floorplan-editor').dataset.upload);
  await page.waitForFunction(()=>JSON.parse(document.querySelector('ar-glass-universal-floorplan-editor').dataset.last).image.startsWith('/api/image/serve/'));
  edited=JSON.parse(await editor.getAttribute('data-last'));assert.equal(edited.image,'/api/image/serve/'+'a'.repeat(32)+'/original');assert.equal(edited.markers.length,1);
  // Link only room temperature markers to existing room paths.
  await editor.evaluate(e=>{e.roomOptions=[{path:'cucina',name:'Kitchen',temperature:'sensor.temp'},{path:'studio',name:'Office',temperature:'sensor.other'}];e.hass={...e.h,states:{...e.h.states,'sensor.temp':{state:'21.5',attributes:{device_class:'temperature',unit_of_measurement:'°C'}}}};});
  await editor.locator('ha-form').evaluate(e=>e.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{entity:'sensor.temp'}},bubbles:true,composed:true})));
  await editor.locator('.room-target').waitFor();
  assert.equal(await editor.locator('.room-target').inputValue(),'cucina');
  await editor.locator('.room-target').selectOption('studio');
  edited=JSON.parse(await editor.getAttribute('data-last'));assert.equal(edited.markers[0].room_path,'studio');assert.equal(edited.markers[0].show_value,true);
  await page.route('https://ha.example/ar-test/home',route=>route.fulfill({status:200,contentType:'text/html',body:'<!doctype html><html><body></body></html>'}));
  await page.goto('https://ha.example/ar-test/home');
  await page.addScriptTag({path:path.join(__dirname,'../ar-glass-dashboard.js')});
  await page.evaluate(locale=>{
    const f=document.createElement('ar-glass-universal-floorplan');f.style.width='280px';document.body.append(f);
    f.setConfig({image:'/local/test.png',markers:[{entity:'sensor.temp',room_path:'cucina',show_value:true,x:25,y:25},{entity:'light.demo',room_path:'studio',x:75,y:75}]});
    f.hass={locale:{language:locale},states:{'sensor.temp':{state:'21.5',attributes:{device_class:'temperature',unit_of_measurement:'°C'}},'light.demo':{state:'on',attributes:{friendly_name:'Test light'}}}};
    f.addEventListener('hass-more-info',e=>f.dataset.more=e.detail.entityId);
  },locale);
  const floor=page.locator('ar-glass-universal-floorplan');
  await floor.locator('.markers button').first().waitFor({state:'visible'});
  await floor.locator('.markers button').first().click();
  assert.equal(new URL(page.url()).pathname,'/ar-test/cucina');
  await floor.locator('.markers button').last().click();
  assert.equal(await floor.getAttribute('data-more'),'light.demo');
  assert.equal(new URL(page.url()).pathname,'/ar-test/cucina');
  assert.deepEqual(errors,[]);
  console.log('PASS',locale);
  await page.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
