(function(){
 const session=localStorage.getItem('silSession');
 if(!session){location.replace('auth.html?next='+encodeURIComponent(location.pathname.split('/').pop()||'index.html'));return}
 document.addEventListener('DOMContentLoaded',()=>{
   const nav=document.querySelector('.header-inner');
   if(nav){let user={};try{user=JSON.parse(session)}catch(e){}const box=document.createElement('div');box.className='account-chip';box.innerHTML='<span class="account-avatar"></span><span class="account-name"></span><button type="button">Sign out</button>';box.querySelector('.account-avatar').textContent=(user.name||'U').charAt(0).toUpperCase();box.querySelector('.account-name').textContent=user.name||'Member';box.querySelector('button').addEventListener('click',()=>{localStorage.removeItem('silSession');location.href='auth.html'});nav.append(box)}
 });
})();