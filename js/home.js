(() => {
 const toggle=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'✕':'☰';});}
 const dropdowns=[...document.querySelectorAll('.nav-dropdown')];
 const closeAll=(except)=>dropdowns.forEach(d=>{if(d!==except){d.classList.remove('open');d.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded','false');}});
 dropdowns.forEach(d=>{const trigger=d.querySelector('.dropdown-trigger');if(!trigger)return;
 trigger.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const open=!d.classList.contains('open');closeAll(d);d.classList.toggle('open',open);trigger.setAttribute('aria-expanded',String(open));});
 d.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches){closeAll(d);d.classList.add('open');trigger.setAttribute('aria-expanded','true');}});
 d.addEventListener('mouseleave',()=>{if(matchMedia('(hover:hover)').matches){d.classList.remove('open');trigger.setAttribute('aria-expanded','false');}});
 d.querySelectorAll('.dropdown-menu a').forEach(a=>a.addEventListener('click',()=>{d.classList.remove('open');trigger.setAttribute('aria-expanded','false');}));
 });
 document.addEventListener('click',()=>closeAll());
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll();});
 try{const done=JSON.parse(localStorage.getItem('seleniumqa_completed_scenarios_v1')||'[]');const n=Math.min(done.length,60),pct=Math.round(n/60*100);const a=document.getElementById('homeDone'),b=document.getElementById('homePct'),c=document.getElementById('homeProgressFill');if(a)a.textContent=n+' / 60';if(b)b.textContent=pct+'% completed';if(c)c.style.width=pct+'%';}catch(e){}
 const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
