(function(){
'use strict';
const planner=document.querySelector('[data-planner]');
if(planner){
 const recipe=planner.querySelector('#planRecipe'),count=planner.querySelector('#planCount');
 const list=planner.querySelector('#planMaterials'),status=planner.querySelector('#planStatus');
 const recipes={thread:[{name:'Cotton',amount:5}],rope:[{name:'Thread',amount:5}]};
 const owned={};
 function total(){
  const attempts=Math.max(1,Math.min(99,Math.trunc(Number(count.value))||1));
  let missing=0;
  for(const row of list.querySelectorAll('[data-material]')){
   const required=recipes[recipe.value].find(r=>r.name===row.dataset.material).amount*attempts;
   const have=Math.max(0,Math.trunc(Number(row.querySelector('input').value))||0);
   row.querySelector('output').textContent=String(required);
   row.querySelector('[data-missing]').textContent=String(Math.max(0,required-have));
   missing+=Math.max(0,required-have);owned[row.dataset.material]=have;
  }
  status.textContent=missing?'Missing '+missing+' material units.':'Enough materials for the planned attempts.';
 }
 function render(){
  list.replaceChildren();
  for(const material of recipes[recipe.value]){
   const row=document.createElement('div');row.className='materialRow';row.dataset.material=material.name;
   const label=document.createElement('label');label.textContent=material.name+' · I have ';
   const input=document.createElement('input');input.type='number';input.min='0';input.max='999999';input.value=String(owned[material.name]||0);
   label.append(input);row.append(label);
   const info=document.createElement('span');info.append('Required ');
   const out=document.createElement('output');info.append(out,' · Missing ');
   const missing=document.createElement('b');missing.dataset.missing='';info.append(missing);row.append(info);
   input.addEventListener('input',total);list.append(row);
  }
  total();
 }
 recipe.addEventListener('change',render);
 count.addEventListener('input',total);
 count.addEventListener('change',()=>{count.value=String(Math.max(1,Math.min(99,Math.trunc(Number(count.value))||1)));total()});
 planner.querySelector('#planReset').addEventListener('click',()=>{
  for(const k of Object.keys(owned))delete owned[k];
  recipe.value='thread';count.value='1';render();
 });
 render();
}
const checklist=document.querySelector('[data-checklist]');
if(checklist){
 const boxes=[...checklist.querySelectorAll('input')],status=checklist.querySelector('.checkProgress');
 function update(){status.textContent=boxes.filter(b=>b.checked).length+' of '+boxes.length+' steps completed'}
 boxes.forEach(b=>b.addEventListener('change',update));update();
}
})();
