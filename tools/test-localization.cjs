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
   setup.hass={locale:{language:locale},user:{is_admin:true},states:{'light.demo':{state:'off',attributes:{friendly_name:'Luce utente'}}},callWS:async ({type})=>({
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
  assert.equal(await setup.locator('.selection-count').innerText(),locale.startsWith('it')?'1 selezionati':'1 selected');
  await setup.getByRole('button',{name:continueLabel,exact:true}).click();
  await setup.getByRole('button',{name:continueLabel,exact:true}).click();
  const cfg=await page.evaluate(()=>{const e=document.querySelector('ar-glass-universal-setup');return e.constructor.buildConfig(e.targetModel(),e.h.states)});
  assert.equal(cfg.views[1].title,'Cucina personale');
  assert.equal(cfg.views[1].path,'cucina-personale');
  const card=cfg.views[1].sections[1].cards;
  assert.equal(card[0].heading,heading);assert.equal(card[1].entity,'light.demo');
  assert.equal(cfg.views[2].path,'batterie');
  assert.equal(cfg.views[2].title,locale.startsWith('it')?'Centro batterie':'Battery center');
  await page.evaluate(locale=>{
   const e=document.createElement('ar-glass-universal-overview');document.body.append(e);
   e.setConfig({mode:'header',entity:'weather.demo'});
   e.hass={locale:{language:locale},states:{'weather.demo':{state:'partlycloudy',attributes:{temperature:5}}}};
   const r=document.createElement('ar-glass-universal-room');document.body.append(r);r.setConfig({profile:'cucina'});r.hass={locale:{language:locale},states:{}};
  },locale);
  assert.match(await page.locator('ar-glass-universal-overview').locator('#weather-text').innerText(),locale.startsWith('it')?/Parzialmente nuvoloso/:/Partly cloudy/);
  assert.equal(await page.locator('ar-glass-universal-room').locator('#name').innerText(),locale.startsWith('it')?'Cucina':'Kitchen');
  assert.deepEqual(errors,[]);
  console.log('PASS',locale);
  await page.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
