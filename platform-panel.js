(function(){
'use strict';
const buttons=[...document.querySelectorAll('[data-platform]')];
const message=document.querySelector('#platformMessage'),selected=document.querySelector('#platformSelected');
if(!message||!selected)return;
buttons.forEach(button=>button.addEventListener('click',()=>{
  if(button.dataset.platform==='Windows'){
    const profile=new URLSearchParams(location.search).get('perfil');
    const params=new URLSearchParams();
    if(['Aurora','Nexus','Eclipse'].includes(profile))params.set('perfil',profile);
    params.set('autoDownload','windows');
    location.assign('downloads.html?'+params+'#plataformas');
    return;
  }
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  selected.textContent='Platform selected · '+button.dataset.platform;
  message.hidden=false;
}));
})();
