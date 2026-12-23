const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const files=fs.readdirSync(__dirname).filter(f=>f.endsWith('.html'));
assert.equal(files.length,10);
const titles=new Set();
for(const f of files){
  const html=fs.readFileSync(path.join(__dirname,f),'utf8');
  assert.equal((html.match(/<h1>/g)||[]).length,1,f+' deve ter um H1');
  const title=html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title&&!titles.has(title),f+' deve ter título único');titles.add(title);
  assert.ok(html.includes('name="description"'),f);
  for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const url=m[1];
    if(/^(https?:|#)/.test(url))continue;
    assert.ok(fs.existsSync(path.join(__dirname,url)),f+': '+url);
  }
  assert.ok(!/cripto|crypto|wallet|carteira|bitcoin|nft|saque/i.test(html),f);
}
console.log('OK: 10 páginas, metadados, links locais e conteúdo verificados.');



