(function(root){
'use strict';
const N=24,TW=24,TH=12,OX=(N-1)*TW+48,OY=115,W=OX*2+48,H=OY+(N-1)*TH*2+55;
const themes=[
 {name:'Aurora Grove',ground:'#527b57',detail:'#9bb978',water:'#397d8b',foam:'#9bd7cf',tree:'#327550',leaf:'#77ab65',stone:'#788985',accent:'#85f1c5'},
 {name:'Amber Coast',ground:'#b99560',detail:'#e6c98c',water:'#347f99',foam:'#a3dce1',tree:'#628657',leaf:'#a3ad67',stone:'#a48a72',accent:'#ffd68c'},
 {name:'Astral Ruins',ground:'#696987',detail:'#9d96b3',water:'#505789',foam:'#b5aee9',tree:'#655b86',leaf:'#9f83b5',stone:'#88839c',accent:'#bca9ff'}
];
function hash(x,y,s){let n=(x*374761393+y*668265263+s*1442695041)|0;n=(n^(n>>>13))*1274126177;return ((n^(n>>>16))>>>0)/4294967296}
function shade(hex,n){const v=parseInt(hex.slice(1),16);return 'rgb('+[v>>16,(v>>8)&255,v&255].map(c=>Math.max(0,Math.min(255,Math.round(c*n)))).join(',')+')'}
function pos(x,y){return {x:OX+(x-y)*TW,y:OY+(x+y)*TH}}
function key(x,y){return y*N+x}
function terrain(x,y,s){
 if(s===0)return ((x-5)**2/9+(y-10)**2/14<1 || (x-19)**2+(y-4)**2<7)?'water':'land';
 if(s===1)return x>16+Math.sin(y*.55)*2||y<2?'water':'land';
 return ((x-5)**2/8+(y-17)**2/13<1 || (x-20)**2+(y-5)**2<8)?'water':'land';
}
function neighbors(x,y,walk){
 const out=[];
 for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
  if(!dx&&!dy)continue;
  const a=x+dx,b=y+dy;
  if(!walk(a,b))continue;
  if(dx&&dy&&(!walk(x+dx,y)||!walk(x,y+dy)))continue;
  out.push({x:a,y:b});
 }
 return out;
}
function findPath(world,start,end){
 const walk=world.walk;
 if(!walk(end.x,end.y))return [];
 const todo=[start],prev=new Map([[key(start.x,start.y),null]]);
 for(let i=0;i<todo.length;i++){
  const p=todo[i],k=key(p.x,p.y);
  if(p.x===end.x&&p.y===end.y){
   const result=[];let c=p;
   while(prev.get(key(c.x,c.y))){result.push(c);c=prev.get(key(c.x,c.y))}
   return result.reverse();
  }
  for(const q of neighbors(p.x,p.y,walk)){
   const kq=key(q.x,q.y);
   if(!prev.has(kq)){prev.set(kq,p);todo.push(q)}
  }
 }
 return [];
}
function createWorld(s){
 const theme=themes[s],blocked=new Set(),objects=[];
 const fixed=s===2?[[13,9,'arch'],[8,8,'columns'],[17,15,'columns']]:[[13,9,'arch'],[8,8,'lamp'],[17,15,'lamp']];
 for(const [x,y,type] of fixed){if(terrain(x,y,s)==='land'){objects.push({x,y,type});if(type==='arch'||type==='columns')blocked.add(key(x,y))}}
 for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){
  const k=key(x,y),r=hash(x,y,s+8);
  if(terrain(x,y,s)!=='land'||blocked.has(k)||fixed.some(p=>p[0]===x&&p[1]===y)||Math.abs(x-10)+Math.abs(y-11)<4)continue;
  const type=r<.14?(s===2?'stone':s===1?'palm':'tree'):r<.20?'stone':r<.235?'lamp':null;
  if(type){objects.push({x,y,type});if(type!=='lamp')blocked.add(k)}
 }
 function walk(x,y){return x>0&&y>0&&x<N-1&&y<N-1&&terrain(x,y,s)==='land'&&!blocked.has(key(x,y))}
 const world={s,theme,objects,walk,spawn:{x:10,y:11}};
 const seen=new Set([key(10,11)]),queue=[world.spawn];
 for(let i=0;i<queue.length;i++)for(const q of neighbors(queue[i].x,queue[i].y,walk)){
  const k=key(q.x,q.y);if(!seen.has(k)){seen.add(k);queue.push(q)}
 }
 const used=new Set([key(10,11)]);
 function nearest(x,y){
  const p=queue.filter(q=>!used.has(key(q.x,q.y))).sort((a,b)=>(a.x-x)**2+(a.y-y)**2-((b.x-x)**2+(b.y-y)**2))[0];
  used.add(key(p.x,p.y));return {...p};
 }
 world.items=[[5,5],[9,5],[14,5],[17,8],[16,13],[15,17],[9,18],[5,14]].map(([x,y])=>({...nearest(x,y),found:false}));
 world.portal=nearest(19,19);
 return world;
}
function poly(c,pts,fill,stroke){
 c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();
 if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.stroke()}
}
function ellipse(c,x,y,rx,ry,color){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill()}
function line(c,pts,color,width=1){c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.strokeStyle=color;c.lineWidth=width;c.stroke();c.lineWidth=1}
function ground(c,w){
 const t=w.theme;
 for(let d=0;d<2*N-1;d++)for(let x=0;x<N;x++){
  const y=d-x;if(y<0||y>=N)continue;
  const p=pos(x,y),water=terrain(x,y,w.s)==='water',r=hash(x,y,w.s+1);
  const base=water?t.water:t.ground;
  poly(c,[[p.x,p.y-TH],[p.x+TW,p.y],[p.x,p.y+TH],[p.x-TW,p.y]],shade(base,.88+r*.22),shade(base,.92+r*.13));
  if(water){
   if(r>.45)line(c,[[p.x-10,p.y],[p.x-3,p.y+2],[p.x+8,p.y]],t.foam,.8);
  }else if(r>.42){
   const xx=p.x+(hash(x,y,22)-.5)*19,yy=p.y+(hash(x,y,31)-.5)*8;
   if(w.s===0)line(c,[[xx-3,yy],[xx-4,yy-4],[xx,yy],[xx+2,yy-5]],shade(t.detail,.85),.8);
   else if(w.s===1)ellipse(c,xx,yy,2.5,.7,t.detail);
   else poly(c,[[xx-3,yy],[xx,yy-2],[xx+4,yy],[xx,yy+1]],shade(t.detail,.9));
  }
 }
}
function prop(c,o,t){
 const p=pos(o.x,o.y),x=p.x,y=p.y;
 ellipse(c,x+4,y+3,17,6,'#14263155');
 if(o.type==='tree'||o.type==='palm'){
  line(c,[[x,y],[x-2,y-29]],'#594938',5);
  if(o.type==='palm'){
   for(let i=0;i<7;i++){const a=i*Math.PI*2/7,dx=Math.cos(a)*22,dy=Math.sin(a)*10;
    poly(c,[[x-2,y-29],[x+dx*.55,y-37+dy],[x+dx,y-27+dy],[x+dx*.3,y-29+dy]],i%2?t.leaf:t.tree)}
  }else{
   for(let j=0;j<3;j++){const b=y-13-j*11,r=19-j*3;
    poly(c,[[x-r,b],[x-2,b-24],[x+r,b],[x,b+5]],j===2?t.leaf:t.tree);
    poly(c,[[x-2,b-24],[x+r,b],[x,b+5]],shade(t.tree,.8));
    line(c,[[x-r,b],[x-2,b-24]],t.leaf,1);
   }
  }
 }else if(o.type==='stone'){
  poly(c,[[x-14,y],[x-11,y-10],[x+1,y-17],[x+13,y-10],[x+16,y],[x+2,y+5]],t.stone);
  poly(c,[[x-11,y-10],[x+1,y-17],[x+13,y-10],[x+1,y-6]],shade(t.stone,1.25));
  line(c,[[x+1,y-6],[x+2,y+5]],shade(t.stone,.7));
 }else if(o.type==='lamp'){
  line(c,[[x,y],[x,y-22]],'#816d4c',3);
  poly(c,[[x-5,y-23],[x,y-28],[x+5,y-23],[x+3,y-16],[x-3,y-16]],'#eacb82');
 }else{
  const a=t.stone,wide=o.type==='arch'?19:13;
  for(const dx of [-wide,wide]){
   poly(c,[[x+dx-5,y],[x+dx-5,y-31],[x+dx+3,y-34],[x+dx+7,y-30],[x+dx+7,y-1],[x+dx,y+3]],a);
   line(c,[[x+dx-3,y-26],[x+dx+5,y-27]],shade(a,1.4),2);
  }
  if(o.type==='arch'){
   poly(c,[[x-wide-6,y-29],[x-14,y-39],[x,y-46],[x+14,y-39],[x+wide+7,y-29],[x+wide,y-26],[x,y-37],[x-wide,y-26]],shade(a,1.12));
   poly(c,[[x-4,y-42],[x,y-48],[x+4,y-42],[x,y-35]],t.accent);
  }
 }
}
function collectible(c,p,t,time=0){
 const y=p.y-11+Math.sin(time*2)*2;
 ellipse(c,p.x,p.y,8,3,'#192b3155');
 c.save();c.globalAlpha=.25;ellipse(c,p.x,y,12,9,t.accent);c.restore();
 poly(c,[[p.x,y-11],[p.x+6,y-2],[p.x+2,y+6],[p.x-5,y+1]],t.accent);
 poly(c,[[p.x,y-11],[p.x+1,y],[p.x-5,y+1]],'#f2fff1');
}
function player(c,p,time=0){
 const x=p.x,y=p.y;
 ellipse(c,x+2,y+2,11,4,'#101a2a77');
 const bob=Math.sin(time*8)*.8;
 poly(c,[[x-8,y-3],[x-6,y-18+bob],[x+5,y-18+bob],[x+9,y-3],[x+2,y+1]],'#257e82','#99e3cf');
 poly(c,[[x-5,y-17+bob],[x+4,y-17+bob],[x+4,y-4],[x-3,y-2]],'#4aafa5');
 ellipse(c,x,y-22+bob,5.5,6,'#dfba91');
 poly(c,[[x-6,y-23+bob],[x-4,y-29+bob],[x+2,y-31+bob],[x+6,y-25+bob],[x+3,y-23+bob]],'#24495b','#82c5c0');
}
function baseCanvas(w){
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
 const c=canvas.getContext('2d');ground(c,w);
 for(const o of [...w.objects].sort((a,b)=>a.x+a.y-b.x-b.y))prop(c,o,w.theme);
 return canvas;
}
function portalArt(c,p,t,time,active){
 c.save();c.globalAlpha=active ? .9 : .46;
 ellipse(c,p.x,p.y+2,22,8,t.accent);
 c.beginPath();c.ellipse(p.x,p.y-19,13,21,0,0,Math.PI*2);c.strokeStyle=t.accent;c.lineWidth=3;c.stroke();
 c.beginPath();c.ellipse(p.x,p.y-19,9,17,0,0,Math.PI*2);c.strokeStyle='#e5fff4';c.lineWidth=1;c.stroke();
 if(active){c.globalAlpha=.3+.12*Math.sin(time*3);ellipse(c,p.x,p.y-19,8,15,t.accent)}
 c.restore();
}
function tileAt(x,y){const a=pos(0,0);return {x:Math.round(((x-a.x)/24+(y-a.y)/12)/2),y:Math.round(((y-a.y)/12-(x-a.x)/24)/2)}}
function scene(c,w,base,time=0,avatar=null){
 c.drawImage(base,0,0);
 const portal=pos(w.portal.x,w.portal.y);
 portalArt(c,portal,w.theme,time,w.items.every(i=>i.found));
 for(const item of w.items)if(!item.found)collectible(c,pos(item.x,item.y),w.theme,time);
 if(avatar)player(c,pos(avatar.x,avatar.y),time);
}
function preview(canvas,s){
 const w=createWorld(s),base=baseCanvas(w),c=canvas.getContext('2d');
 const ratio=Math.min(canvas.width/W,canvas.height/H);
 c.fillStyle='#102332';c.fillRect(0,0,canvas.width,canvas.height);
 c.save();c.translate((canvas.width-W*ratio)/2,(canvas.height-H*ratio)/2);c.scale(ratio,ratio);
 scene(c,w,base,0,w.spawn);c.restore();
}
root.ELExplore={themes,createWorld,findPath,pos,tileAt,baseCanvas,scene,preview,W,H};
if(typeof module!=='undefined'&&module.exports)module.exports=root.ELExplore;
})(typeof window!=='undefined'?window:globalThis);

