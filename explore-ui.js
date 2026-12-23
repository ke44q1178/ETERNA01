(function(){
'use strict';
const E=window.ELExplore,root=document.querySelector('#exploreGame');
if(!E||!root)return;
const $=s=>root.querySelector(s);
const canvas=$('#gameCanvas'),ctx=canvas.getContext('2d');
const start=$('#gameStart'),pause=$('#gamePause'),reset=$('#gameReset'),select=$('#gameScene');
const overlay=$('#gameOverlay'),progress=$('#gameProgress'),status=$('#gameStatus'),nextButton=$('#gameNext');
const keys=new Set(),dirs={up:[-1,-1],down:[1,1],left:[-1,1],right:[1,-1]};
const keyDirs={w:'up',ArrowUp:'up',s:'down',ArrowDown:'down',a:'left',ArrowLeft:'left',d:'right',ArrowRight:'right'};
let world,base,cell,next=null,route=[],fraction=0,running=false,finished=false,raf=0,last=0,view={};
function resize(){
 const rect=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
 if(!rect.width||!rect.height)return;
 canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);
 view.width=rect.width;view.height=rect.height;view.dpr=dpr;
 render(0);
}
function load(s){
 world=E.createWorld(s);base=E.baseCanvas(world);cell={...world.spawn};
 next=null;route=[];fraction=0;finished=false;keys.clear();select.value=String(s);
 nextButton.hidden=true;update('Find the crystals, then visit the portal.');render(0);
}
function update(message){
 const count=world.items.filter(i=>i.found).length;
 progress.textContent=count+' / '+world.items.length+' crystals';
 $('#gameBar').value=count;
 if(message)status.textContent=message;
}
function clamp(v,min,max){return Math.max(min,Math.min(max,v))}
function render(time){
 if(!world||!view.width)return;
 const p=next?{x:cell.x+(next.x-cell.x)*fraction,y:cell.y+(next.y-cell.y)*fraction}:cell;
 const point=E.pos(p.x,p.y),scale=clamp(view.width/720,.72,1.55);
 const ww=view.width/scale,hh=view.height/scale;
 const ox=ww>E.W?(ww-E.W)/2:-clamp(point.x-ww/2,0,E.W-ww);
 const oy=hh>E.H?(hh-E.H)/2:-clamp(point.y-hh*.55,0,E.H-hh);
 view.scale=scale;view.ox=ox;view.oy=oy;
 ctx.setTransform(view.dpr,0,0,view.dpr,0,0);
 ctx.fillStyle='#102332';ctx.fillRect(0,0,view.width,view.height);
 ctx.save();ctx.scale(scale,scale);ctx.translate(ox,oy);
 E.scene(ctx,world,base,time,p);ctx.restore();
}
function directionStep(){
 let dx=0,dy=0;
 for(const dir of keys){const v=dirs[dir];if(v){dx+=v[0];dy+=v[1]}}
 dx=clamp(dx,-1,1);dy=clamp(dy,-1,1);
 if(!dx&&!dy)return null;
 const x=cell.x+dx,y=cell.y+dy;
 if(!world.walk(x,y))return null;
 if(dx&&dy&&(!world.walk(cell.x+dx,cell.y)||!world.walk(cell.x,cell.y+dy)))return null;
 return {x,y};
}
function arrived(){
 const item=world.items.find(i=>!i.found&&i.x===cell.x&&i.y===cell.y);
 if(item){
  item.found=true;
  const all=world.items.every(i=>i.found);
  update(all?'All crystals found. Head to the portal.':'Crystal found.');
 }
 if(world.items.every(i=>i.found)&&cell.x===world.portal.x&&cell.y===world.portal.y){
  finished=true;running=false;keys.clear();route=[];overlay.hidden=true;
  pause.textContent='Continue';nextButton.hidden=false;update('Portal reached. You can explore another scene.');
 }
}
function tick(ms){
 raf=0;if(!running)return;
 const dt=last?Math.min(.06,(ms-last)/1000):0;last=ms;
 if(!next){
  if(keys.size){route=[];next=directionStep()}
  else next=route.shift()||null;
 }
 if(next){
  fraction+=dt*4.2;
  if(fraction>=1){
   cell=next;next=null;fraction=0;arrived();
  }
 }
 render(ms/1000);
 if(running)raf=requestAnimationFrame(tick);
}
function play(){
 if(finished)load(Number(select.value));
 running=true;last=0;overlay.hidden=true;pause.textContent='Pause';
 canvas.focus({preventScroll:true});
 if(!raf)raf=requestAnimationFrame(tick);
}
function stop(){
 running=false;last=0;keys.clear();
 if(raf){cancelAnimationFrame(raf);raf=0}
 pause.textContent='Continue';render(0);
}
start.addEventListener('click',play);
pause.addEventListener('click',()=>{if(running)stop();else play()});
reset.addEventListener('click',()=>{stop();load(Number(select.value));overlay.hidden=false;pause.textContent='Pause'});
select.addEventListener('change',()=>{
 const wasRunning=running;stop();load(Number(select.value));
 overlay.hidden=wasRunning;if(wasRunning)play();else pause.textContent='Pause';
});
nextButton.addEventListener('click',()=>{
 stop();load((Number(select.value)+1)%E.themes.length);play();
});
canvas.addEventListener('keydown',e=>{
 const dir=keyDirs[e.key]||keyDirs[e.key.toLowerCase()];
 if(dir&&running){e.preventDefault();keys.add(dir);route=[]}
});
canvas.addEventListener('keyup',e=>{
 const dir=keyDirs[e.key]||keyDirs[e.key.toLowerCase()];
 if(dir)keys.delete(dir);
});
canvas.addEventListener('blur',()=>keys.clear());
canvas.addEventListener('pointerdown',e=>{
 if(!running)return;
 canvas.focus({preventScroll:true});
 const rect=canvas.getBoundingClientRect();
 const x=(e.clientX-rect.left)/view.scale-view.ox,y=(e.clientY-rect.top)/view.scale-view.oy;
 const dest=E.tileAt(x,y),from=next||cell;
 route=E.findPath(world,from,dest);
});
root.querySelectorAll('[data-dir]').forEach(b=>{
 const dir=b.dataset.dir;
 b.addEventListener('pointerdown',e=>{
  if(!running)return;
  e.preventDefault();canvas.focus({preventScroll:true});keys.add(dir);route=[];
  b.setPointerCapture(e.pointerId);
 });
 const end=()=>keys.delete(dir);
 b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);b.addEventListener('lostpointercapture',end);
 b.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&running){e.preventDefault();keys.add(dir)}});
 b.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')end()});
 b.addEventListener('blur',end);
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)stop()});
load(0);resize();
if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(canvas);
else window.addEventListener('resize',resize);
const gallery=document.querySelector('#sceneGallery'),viewer=document.querySelector('#sceneViewer');
if(gallery&&viewer){
 let selected=0;
 const large=viewer.querySelector('#viewerImage'),title=viewer.querySelector('h2');
 function inspect(s){
  selected=s;title.textContent=E.themes[s].name;large.src='scene-'+s+'.svg';large.alt='Scene of '+E.themes[s].name;
  if(viewer.showModal)viewer.showModal();else viewer.setAttribute('open','');
 }
 function close(){if(viewer.close)viewer.close();else viewer.removeAttribute('open')}
 gallery.querySelectorAll('[data-scene]').forEach(b=>{
  const s=Number(b.dataset.scene);
  b.addEventListener('click',()=>inspect(s));
 });
 viewer.querySelector('[data-close]').addEventListener('click',close);
 viewer.addEventListener('click',e=>{if(e.target===viewer)close()});
 viewer.querySelector('[data-explore]').addEventListener('click',()=>{
  close();stop();load(selected);root.scrollIntoView({behavior:'smooth',block:'start'});play();
 });
}
})();
