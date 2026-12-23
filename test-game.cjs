const assert=require('node:assert/strict'),fs=require('node:fs');
const E=require('./explore-engine.js');
const context=new Proxy({}, {get:(o,k)=>o[k]||(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
global.document={createElement:()=>({width:0,height:0,getContext:()=>context})};
for(let s=0;s<E.themes.length;s++){
 const w=E.createWorld(s);
 assert.equal(w.items.length,8);
 for(const target of [...w.items,w.portal]){
  const route=E.findPath(w,w.spawn,target);
  assert.ok(route.length>0,w.theme.name+' tem destino inacessível');
  assert.deepEqual(route.at(-1),{x:target.x,y:target.y});
  assert.ok(route.every(p=>w.walk(p.x,p.y)));
 }
 const base=E.baseCanvas(w);
 E.scene(context,w,base,1,w.spawn);
 E.preview({width:600,height:340,getContext:()=>context},s);
 const p=E.pos(w.spawn.x,w.spawn.y);
 assert.deepEqual(E.tileAt(p.x,p.y),w.spawn);
}
for(const f of ['index.html','jogar.html']){
 const html=fs.readFileSync(__dirname+'/'+f,'utf8');
 for(const id of ['jogar','gameCanvas','gameStart','gameScene','galeria','sceneGallery','sceneViewer'])
  assert.ok(html.includes('id="'+id+'"'),f+': '+id);
 assert.ok(html.includes('explore-engine.js'));
 assert.ok(html.includes('explore-ui.js'));
}
console.log('OK: três cenários, caminhos, renderização e páginas de jogo verificados.');
