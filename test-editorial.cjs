const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
class Element{
 constructor(tag='div'){this.tag=tag;this.children=[];this.dataset={};this.events={};this.value='';this.textContent=''}
 append(...items){this.children.push(...items)}
 replaceChildren(...items){this.children=[...items]}
 addEventListener(n,f){this.events[n]=f}
 querySelector(s){return this.children.flatMap(c=>typeof c==='object'?[c,...c.descendants()]:[]).find(c=>c.tag===s||s==='#'+c.id||s==='[data-missing]'&&Object.hasOwn(c.dataset,'missing'))}
 descendants(){return this.children.flatMap(c=>typeof c==='object'?[c,...c.descendants()]:[])}
 querySelectorAll(s){return this.descendants().filter(c=>s==='[data-material]'&&Object.hasOwn(c.dataset,'material'))}
 fire(n){this.events[n]?.()}
}
const planner=new Element(),recipe=new Element('select'),count=new Element('input'),list=new Element(),status=new Element(),reset=new Element('button');
recipe.id='planRecipe';recipe.value='thread';count.id='planCount';count.value='1';list.id='planMaterials';status.id='planStatus';reset.id='planReset';
planner.append(recipe,count,list,status,reset);
const document={querySelector:s=>s==='[data-planner]'?planner:null,createElement:t=>new Element(t)};
vm.runInNewContext(fs.readFileSync(__dirname+'/editorial.js','utf8'),{document});
assert.ok(status.textContent.includes('5'));
count.value='3';count.fire('input');
const input=list.querySelector('input');input.value='8';input.fire('input');
assert.ok(status.textContent.includes('7'));
recipe.value='rope';recipe.fire('change');assert.ok(status.textContent.includes('15'));
reset.fire('click');assert.equal(recipe.value,'thread');assert.equal(count.value,'1');assert.ok(status.textContent.includes('5'));
console.log('OK: cálculo, troca de exemplo e limpeza do planejador verificados.');
