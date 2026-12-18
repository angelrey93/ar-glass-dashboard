(() => {
'use strict';
const prefix='custom:ar-glass-universal-';
const clone=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
const canonical=v=>v===undefined?'undefined':v===null||typeof v!=='object'?JSON.stringify(v):Array.isArray(v)?'['+v.map(canonical).join(',')+']':'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k])).join(',')+'}';
const equal=(a,b)=>canonical(a)===canonical(b);
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const cards=v=>[...(v?.cards||[]),...(v?.sections||[]).flatMap(s=>s.cards||[])];
const find=(v,suffix,fn=()=>true)=>cards(v).find(c=>c.type===prefix+suffix&&fn(c));
function cardKey(c){
  if(!c||!c.type)return '';
  if(c.type==='heading')return 'heading:'+c.heading;
  if(c.type===prefix+'overview'){
    if(['header','room_header'].includes(c.mode))return c.type+':'+c.mode;
    return c.type+':'+(c.linked_field||c.icon||c.name||'')+':'+(c.navigation_path||'');
  }
  if(c.type===prefix+'room')return c.type+':'+(c.navigation_path||c.name||'');
  if(c.entity)return c.type+':'+c.entity;
  return c.type+':'+(c.profile||c.mode||'');
}
function sectionKey(s){
  const cc=s?.cards||[],first=cc[0];
  if(first?.type==='heading')return 'group:'+first.heading;
  if(cc.some(c=>c.type===prefix+'room'))return 'rooms';
  if(cc.some(c=>c.type===prefix+'overview'&&['header','room_header'].includes(c.mode)))return 'header';
  if(cc.some(c=>c.type===prefix+'overview'&&c.mode==='metric'&&(['mdi:air-filter','mdi:water-percent','mdi:flash','mdi:chart-line'].includes(c.icon)||c.linked_field)))return 'metrics';
  if(cc.some(c=>[prefix+'floorplan',prefix+'battery',prefix+'intercom'].includes(c.type)||c.type===prefix+'overview'&&['mdi:shield-home','mdi:robot-vacuum-variant'].includes(c.icon)))return 'extras';
  return first?cardKey(first):'empty';
}
function merge(base,current,next,path='configuration'){
  if(equal(next,base))return clone(current);
  if(equal(current,base)||equal(current,next))return clone(next);
  if(base===undefined||current===undefined||next===undefined)throw Error(path);
  if(Array.isArray(base)&&Array.isArray(current)&&Array.isArray(next)){
    const key=path.endsWith('.views')?v=>v?.path:path.endsWith('.sections')?sectionKey:path.endsWith('.cards')?cardKey:null;
    if(!key)throw Error(path);
    const maps=[base,current,next].map(a=>{const m=new Map();for(const v of a){const k=key(v);if(!k||m.has(k))throw Error(path);m.set(k,v);}return m;});
    const [b,c,n]=maps, result=[];
    // Preserve the live ordering and manually added elements. Append newly generated elements.
    for(const k of [...new Set([...c.keys(),...n.keys(),...b.keys()])]){
      const v=merge(b.get(k),c.get(k),n.get(k),path+'['+k+']');if(v!==undefined)result.push(v);
    }
    return result;
  }
  if(object(base)&&object(current)&&object(next)){
    const out={};for(const k of new Set([...Object.keys(current),...Object.keys(next),...Object.keys(base)])){
      if(['__proto__','constructor','prototype'].includes(k))throw Error(path);
      const v=merge(base[k],current[k],next[k],path+'.'+k);if(v!==undefined)out[k]=v;
    }return out;
  }
  throw Error(path);
}
function infer(config,path,language='it'){
  const home=config?.views?.find(v=>v.path==='home'),header=find(home,'overview',x=>x.mode==='header');
  const rooms=cards(home).filter(c=>c.type===prefix+'room');
  if(!header||!rooms.length)throw Error('not-generated');
  const model={name:header.name||'Smart Home',path,destination:'current',language,layout:home.max_columns===1?'wide':'balanced',glass:header.glass||'classic',homeAccent:header.accent,homeIcon:header.icon,weather:header.entity||(header.weather_auto===false?'':undefined),rooms:[],features:{air:false,energy:false,floorplan:false,battery:false,robot:false,security:false,intercom:false}};
  for(const [i,r] of rooms.entries()){
    const m=/^\/([a-z0-9-]+)\/([a-z0-9-]+)$/i.exec(r.navigation_path||'');
    if(!m||m[1]!==path||!config.views.some(v=>v.path===m[2]))throw Error('not-generated');
    model.rooms.push({id:'imported-'+i,pagePath:m[2],name:r.name||m[2],selected:true,profile:r.profile||'custom',icon:r.icon||'',accent:r.accent,surface:r.surface,entities:Array.isArray(r.controls)?r.controls:[],temperature:r.temperature_entity||'',humidity:r.humidity_entity||''});
  }
  const v=p=>config.views.find(x=>x.path===p);
  const a=find(v('aria'),'sensor',c=>(c.profile||'air')==='air');if(a){model.features.air=true;for(const [k,f] of [['air','air_entity'],['humidity','humidity_entity'],['pm','pm_entity'],['tvoc','tvoc_entity']])model[k]=a[f];}
  const en=find(v('energia'),'energy');if(en){model.features.energy=true;for(const [k,f] of [['energyDay','giorno_eur'],['energyDayKwh','giorno_kwh'],['energyWeek','settimana_eur'],['energyWeekKwh','settimana_kwh'],['energyMonth','mese_eur'],['energyMonthKwh','mese_kwh'],['energyYear','anno_eur'],['energyYearKwh','anno_kwh'],['energyPower','power_entity'],['energyHistory','history_entity'],['energyDeviceDay','device_giorno_entities'],['energyDeviceWeek','device_settimana_entities'],['energyDeviceMonth','device_mese_entities'],['energyDeviceYear','device_anno_entities'],['energyDevicePower','device_power_entities']])model[k]=en[f];}
  model.features.floorplan=!!find(home,'floorplan');model.features.battery=!!find(home,'battery');
  const vac=find(v('pulizia'),'vacuum');if(vac){model.features.robot=true;model.robot=vac.entity;}
  const sec=find(v('sicurezza'),'security-wide')||find(v('sicurezza'),'security');if(sec){model.features.security=true;model.alarm=sec.ring||find(home,'overview',c=>c.icon==='mdi:shield-home')?.entity;}
  const i=find(home,'intercom');if(i){model.features.intercom=true;model.intercomDing=i.ding;model.intercomDoor=i.door;model.intercomStream=i.stream;}
  return clone(model);
}
function settingsEntry(config){
  const matches=(config?.views||[]).flatMap(view=>cards(view).filter(c=>c.type===prefix+'setup'&&c.mode==='manage').map(card=>({view,card})));
  return matches.length===1&&typeof matches[0].view.path==='string'?matches[0]:null;
}
function settingsCard(config){return settingsEntry(config)?.card||null;}
function plan(base,current,next,setupCard){
  const oldSettings=settingsEntry(current),newSettings=settingsEntry(next);
  if(!oldSettings||!newSettings)throw Error('configurazione');
  const settingsPath=oldSettings.view.path,newPath=newSettings.view.path;
  if((next.views||[]).some(v=>v.path===settingsPath&&v!==newSettings.view))throw Error('configuration.views['+settingsPath+']');
  const live=clone(current);const cfg=clone(live);
  const managed=(x,p)=>({views:(x.views||[]).filter(v=>v.path!==p)});
  const result=merge(base,managed(current,settingsPath),managed(next,newPath));
  const settings=cfg.views.find(v=>v.path===settingsPath);
  for(const a of [settings.cards,...(settings.sections||[]).map(s=>s.cards)].filter(Array.isArray)){
    for(let i=0;i<a.length;i++)if(a[i].type===prefix+'setup'&&a[i].mode==='manage')a[i]={...a[i],...setupCard};
  }
  // Keep the configuration view in its original position.
  const at=live.views.findIndex(v=>v.path===settingsPath);
  cfg.views=result.views;cfg.views.splice(Math.min(at,cfg.views.length),0,settings);
  return cfg;
}
globalThis.ARGlassManager={clone,equal,merge,infer,settingsCard,settingsEntry,plan};
})();
