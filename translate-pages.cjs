const fs=require('node:fs'),path=require('node:path');
const {translate}=require('./english.cjs');
for(const f of fs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){
 const p=path.join(__dirname,f);
 let html=translate(fs.readFileSync(p,'utf8')).replace('lang="pt-BR"','lang="en"');
 fs.writeFileSync(p,html);
}
