(() => {
'use strict';
const normalize=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const matches=(id,state,key)=>{
  if(!/^sensor\.[a-z0-9_]+$/.test(id)||!state)return false;
  const a=state.attributes||{},cls=a.device_class||'',name=normalize(id+' '+(a.friendly_name||''));
  const unit=String(a.unit_of_measurement||'').trim();
  if(key==='air')return ['aqi','air_quality'].includes(cls)||(/\b(?:aqi|air quality|qualita (?:dell |della )?aria|qualita aria)\b/.test(name)&&!['humidity','temperature','pm25','pm10','volatile_organic_compounds','volatile_organic_compounds_parts'].includes(cls)&&!['%','°C','µg/m³','μg/m³','mg/m³','ppb','ppm'].includes(unit)&&!/\b(?:pm2 5|pm25|pm10|tvoc|voc|humidity|umidita|temperature|temperatura)\b/.test(name));
  if(key==='humidity')return cls==='humidity'||(unit==='%'&&/\b(?:humidity|umidita)\b/.test(name));
  if(key==='pm')return cls==='pm25'||(!cls&&/\b(?:pm2 5|pm25)\b/.test(name));
  if(key==='tvoc')return ['volatile_organic_compounds','volatile_organic_compounds_parts'].includes(cls)||(/\b(?:tvoc|voc|composti organici volatili|volatile organic compounds)\b/.test(name)&&!['temperature','humidity','battery'].includes(cls));
  return false;
};
const candidates=(states,key)=>Object.keys(states||{}).filter(id=>matches(id,states[id],key)).sort((a,b)=>(states[a].attributes?.friendly_name||a).localeCompare(states[b].attributes?.friendly_name||b));
const unique=(states,key)=>{const a=candidates(states,key);return a.length===1?a[0]:'';};
globalThis.ARGlassAir={matches,candidates,unique};
})();
