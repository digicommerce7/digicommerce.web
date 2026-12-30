const wall=document.querySelector('[data-exp=wall]');
if(wall&&'IntersectionObserver' in window)new IntersectionObserver(([e])=>wall.classList.toggle('off',!e.isIntersecting)).observe(wall);
const box=document.querySelector('[data-exp=process]');
if(box){const panels=[...box.querySelectorAll('.panels .panel')],strip=box.querySelector('.pr-tabs'),ctl=box.querySelector('.pr-ctl'),[prev,next]=ctl.querySelectorAll('button');let cur=0,start=null;
strip.setAttribute('role','tablist');
const tabs=panels.map((p,i)=>{const b=document.createElement('button');b.type='button';b.id='tab-'+(i+1);b.role='tab';b.setAttribute('aria-controls',p.id);b.setAttribute('aria-label',`Stage ${i+1}: ${p.querySelector('h3').textContent}`);b.textContent=String(i+1).padStart(2,'0');b.onclick=()=>go(i);strip.append(b);p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',b.id);return b});
function go(i,focus){cur=Math.max(0,Math.min(7,i));panels.forEach((p,n)=>p.classList.toggle('on',n===cur));tabs.forEach((t,n)=>{t.setAttribute('aria-selected',n===cur);t.tabIndex=n===cur?0:-1});
prev.disabled=cur===0;next.disabled=cur===7;box.style.setProperty('--p',(cur+1)/8);const t=tabs[cur];if(box.classList.contains('ready'))strip.scrollTo({left:t.offsetLeft-strip.clientWidth/2+t.offsetWidth/2});if(focus)t.focus()}
ctl.onclick=e=>{const b=e.target.closest('[data-step]');if(b)go(cur+ +b.dataset.step)};
strip.onkeydown=e=>{const k={ArrowRight:cur+1,ArrowLeft:cur-1,Home:0,End:7}[e.key];if(k!==undefined){e.preventDefault();go((k+8)%8,true)}};
const area=box.querySelector('.panels');area.onpointerdown=e=>{if(e.pointerType!=='mouse')start=[e.clientX,e.clientY]};
area.onpointerup=e=>{if(!start)return;const x=e.clientX-start[0],y=e.clientY-start[1];start=null;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y))go(cur+(x<0?1:-1))};area.onpointercancel=()=>start=null;
box.classList.add('ready');ctl.hidden=false;go(0)}
