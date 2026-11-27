(() => {
 const header=document.querySelector('#nav'), button=header.querySelector('.menu-toggle'), menu=header.querySelector('nav');
 const set=open=>{header.classList.toggle('menu-open',open);button.setAttribute('aria-expanded',String(open));if(open)header.classList.remove('hide');};
 button.addEventListener('click',()=>set(!header.classList.contains('menu-open')));
 menu.addEventListener('click',e=>{if(e.target.closest('a'))set(false);});
 document.addEventListener('click',e=>{if(!header.contains(e.target))set(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('menu-open')){set(false);button.focus();}});
 window.matchMedia('(min-width:1451px)').addEventListener('change',e=>{if(e.matches)set(false);});
})();
