(function(){
  document.documentElement.classList.add('js');
  const toggle=document.querySelector('.menuToggle');
  const nav=document.querySelector('#mainNav');
  if(!toggle||!nav)return;
  function setOpen(open){
    toggle.setAttribute('aria-expanded',String(open));
    nav.classList.toggle('isOpen',open);
  }
  toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){
      setOpen(false);toggle.focus();
    }
  });
  nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false)});
})();
