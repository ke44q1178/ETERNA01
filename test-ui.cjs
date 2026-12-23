const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const E=require('./explore-engine.js');
const paint=new Proxy({}, {get:(o,k)=>o[k]||(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
class Node {
 constructor(){this.events={};this.hidden=false;this.value='0';this.dataset={};this.children={};this.textContent=''}
 addEventListener(n,f){this.events[n]=f}
 querySelector(s){return this.children[s]||(this.children[s]=new Node())}
 querySelectorAll(){return []}
 getContext(){return paint}
 getBoundingClientRect(){return {width:900,height:450,left:0,top:0}}
 focus(){} scrollIntoView(){} setAttribute(n,v){this[n]=v} removeAttribute(n){delete this[n]}
 showModal(){this.open=true} close(){this.open=false}
 click(){this.events.click?.({target:this})}
}
const nodes={},get=s=>nodes[s]||(nodes[s]=new Node());
const root=get('#exploreGame'),doc={querySelector:get,createElement:()=>new Node(),addEventListener(){}};
root.querySelector=get;global.document=doc;
const frames=new Map();let id=0;
const ctx={window:{ELExplore:E,devicePixelRatio:1,addEventListener(){}},document:doc,
 requestAnimationFrame:f=>{frames.set(++id,f);return id},cancelAnimationFrame:n=>frames.delete(n)};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(__dirname+'/explore-ui.js','utf8'),ctx);
get('#gameStart').click();assert.equal(get('#gameOverlay').hidden,true);assert.ok(frames.size);
get('#gameCanvas').events.keydown({key:'w',preventDefault(){}});
for(let t=16;t<350;t+=16){const batch=[...frames.values()];frames.clear();batch.forEach(f=>f(t))}
get('#gameCanvas').events.keyup({key:'w'});
get('#gamePause').click();assert.equal(get('#gamePause').textContent,'Continue');
get('#gameScene').value='2';get('#gameScene').events.change();
assert.ok(get('#gameStatus').textContent.includes('crystals'));
get('#gameStart').click();assert.equal(get('#gamePause').textContent,'Pause');
get('#gameReset').click();assert.equal(get('#gameOverlay').hidden,false);
console.log('OK: iniciar, mover, pausar, trocar cenário e reiniciar verificados.');


