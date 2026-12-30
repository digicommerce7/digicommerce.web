const btn=document.querySelector('.toggle'),nav=document.getElementById('nav');
const rest=document.querySelectorAll('main,footer');
function set(open){nav.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);btn.textContent=open?'Close':'Menu';rest.forEach(e=>e.inert=open)}
btn.addEventListener('click',()=>set(!nav.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){set(false);btn.focus()}});
matchMedia('(min-width:761px)').addEventListener('change',()=>set(false));
