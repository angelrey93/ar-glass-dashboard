const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const src = path.join(root, 'src');
const files = fs.readdirSync(src).filter(f => f.endsWith('.js')).sort();
fs.writeFileSync(path.join(root,'ar-glass-dashboard.js'),files.map(f=>fs.readFileSync(path.join(src,f),'utf8')).join(''));
console.log('Built',files.length,'source modules.');
