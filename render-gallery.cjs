const fs=require('node:fs'),path=require('node:path');
const E=require('./explore-engine.js');
class SvgContext {
 constructor(){this.parts=[];this.stack=[];this.matrix=[1,1,0,0];this.fillStyle='#000';this.strokeStyle='#000';this.lineWidth=1;this.globalAlpha=1;this.d=''}
 save(){this.stack.push({matrix:[...this.matrix],fillStyle:this.fillStyle,strokeStyle:this.strokeStyle,lineWidth:this.lineWidth,globalAlpha:this.globalAlpha})}
 restore(){Object.assign(this,this.stack.pop())}
 translate(x,y){const m=this.matrix;m[2]+=m[0]*x;m[3]+=m[1]*y}
 scale(x,y){this.matrix[0]*=x;this.matrix[1]*=y}
 beginPath(){this.d=''}
 moveTo(x,y){this.d+='M'+x+' '+y}
 lineTo(x,y){this.d+='L'+x+' '+y}
 closePath(){this.d+='Z'}
 ellipse(x,y,rx,ry){
  this.d+='M'+(x-rx)+' '+y+'a'+rx+' '+ry+' 0 1 0 '+(rx*2)+' 0a'+rx+' '+ry+' 0 1 0 '+(-rx*2)+' 0Z';
 }
 transform(){const [x,y,a,b]=this.matrix;return 'matrix('+x+' 0 0 '+y+' '+a+' '+b+')'}
 fill(){this.parts.push('<path d="'+this.d+'" fill="'+this.fillStyle+'" opacity="'+this.globalAlpha+'" transform="'+this.transform()+'"/>')}
 stroke(){this.parts.push('<path d="'+this.d+'" fill="none" stroke="'+this.strokeStyle+'" stroke-width="'+this.lineWidth+'" stroke-linejoin="round" opacity="'+this.globalAlpha+'" transform="'+this.transform()+'"/>')}
 drawImage(canvas){this.parts.push('<g transform="'+this.transform()+'">'+canvas.context.parts.join('')+'</g>')}
}
global.document={createElement:()=>{const context=new SvgContext();return {context,getContext:()=>context}}};
for(let i=0;i<E.themes.length;i++){
 const w=E.createWorld(i),base=E.baseCanvas(w),c=new SvgContext(),p=E.pos(w.spawn.x,w.spawn.y);
 c.translate(450-p.x*(900/570),270-p.y*(900/570));c.scale(900/570,900/570);
 E.scene(c,w,base,0,w.spawn);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 510"><rect width="900" height="510" fill="#102332"/>'+c.parts.join('')+'</svg>';
 fs.writeFileSync(path.join(__dirname,'scene-'+i+'.svg'),svg);
}
console.log('Galeria renderizada a partir dos cenários do jogo.');
