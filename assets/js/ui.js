const BACK=[[/Talk/,'Tell us your goal'],[/View Our Projects/,'Seven concepts'],[/Explore/,'See what’s included'],[/Discuss/,'Ask us about it'],[/Start on/,'Share your idea'],[/Message us/,'We’re ready to listen'],[/Continue/,'Review, then send'],[/Send/,'We’ll read it'],[/About the/,'Meet the people'],[/homepage/i,'Start again here'],[/Next/,'One stage on']];
// Cube Flip and Orbit Border buttons (vanilla ports), plus the hide-on-scroll header.
document.querySelectorAll('.button:not(.ghost)').forEach(b=>{const t=b.innerHTML;b.innerHTML=`<span class="cube"><span>${t}</span><span aria-hidden="true">${(BACK.find(([r])=>r.test(b.textContent))||[0,'Open this'])[1]}</span></span>`;b.classList.add('flip');new ResizeObserver(([e])=>b.style.setProperty('--z',e.borderBoxSize[0].blockSize/2+'px')).observe(b.firstChild)});
const head=document.querySelector('.head');let last=scrollY;
addEventListener('scroll',()=>{const y=Math.max(0,scrollY),d=y-last;if(y<80){head.classList.remove('away','stuck');last=y;return}head.classList.add('stuck');if(Math.abs(d)<8)return;head.classList.toggle('away',d>0&&!head.querySelector('nav.open'));last=y},{passive:true});
// Endless CSS motion only runs while visible.
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)));document.querySelectorAll('.platforms,.vfoot-stage').forEach(x=>io.observe(x))}
document.querySelectorAll('.vfoot-bottom span').forEach(e=>e.textContent=e.textContent.replace(/\d{4}/,new Date().getFullYear()));
