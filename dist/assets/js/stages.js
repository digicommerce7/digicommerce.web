// Central animation manager: limits live WebGL contexts and frees them off screen.
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const low=matchMedia('(max-width: 900px)').matches||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4||!!navigator.connection?.saveData;
let ok=false;const gl=()=>ok;
const PROBE=`const c=new OffscreenCanvas(1,1).getContext('webgl',{failIfMajorPerformanceCaveat:true});const i=c&&c.getExtension('WEBGL_debug_renderer_info');postMessage(!!c&&!/swiftshader|llvmpipe|software/i.test(i?c.getParameter(i.UNMASKED_RENDERER_WEBGL):''));c&&c.getExtension('WEBGL_lose_context')?.loseContext()`;
const onPage=()=>{const c=document.createElement('canvas').getContext('webgl',{failIfMajorPerformanceCaveat:true}),i=c?.getExtension('WEBGL_debug_renderer_info');const r=!!c&&!/swiftshader|llvmpipe|software/i.test(i?c.getParameter(i.UNMASKED_RENDERER_WEBGL):'');c?.getExtension('WEBGL_lose_context')?.loseContext();return r};
const probe=()=>new Promise(done=>{if(!window.OffscreenCanvas||!window.Worker)return done(onPage());try{const u=URL.createObjectURL(new Blob([PROBE])),w=new Worker(u),end=v=>{w.terminate();URL.revokeObjectURL(u);done(v)};w.onmessage=e=>end(e.data);w.onerror=()=>end(onPage())}catch{done(onPage())}});
const PLAY=4500,raf=window.requestAnimationFrame.bind(window);let until=0,timer,seq=0;const held=new Map(),moved=new Map(),caf=window.cancelAnimationFrame.bind(window);
window.requestAnimationFrame=cb=>{if(!until||performance.now()<until||document.querySelector('[data-anim=planet].on,[data-anim=cradle].on'))return raf(cb);held.set(--seq,cb);return seq};
window.cancelAnimationFrame=id=>{if(id<0){held.delete(id);caf(moved.get(id)||0);moved.delete(id)}else caf(id)};
function play(){until=performance.now()+PLAY;held.forEach((cb,id)=>moved.set(id,raf(cb)));held.clear();document.getAnimations().forEach(a=>a.playState==='paused'&&a.play());clearTimeout(timer);
timer=setTimeout(()=>document.querySelectorAll('[data-anim]').forEach(el=>el.getAnimations({subtree:true}).forEach(a=>a.pause())),PLAY)}
addEventListener('resize',()=>{if(document.querySelector('[data-anim].on'))play()},{passive:true});
if(low&&!still){const inner=window.requestAnimationFrame,cancel=window.cancelAnimationFrame,ids=new Map(),last=new WeakMap();let n=1e9;
window.requestAnimationFrame=cb=>{const id=++n,step=t=>{if(t-(last.get(cb)||0)<31){ids.set(id,inner(step));return}last.set(cb,t);ids.delete(id);cb(t)};ids.set(id,inner(step));return id};
window.cancelAnimationFrame=i=>{if(ids.has(i)){cancel(ids.get(i));ids.delete(i)}else cancel(i)}}
const flat=['wave'],state=new Map();let busy=false,again=false;
const start=async()=>{ok=await probe();
if(low)Object.defineProperty(window,'devicePixelRatio',{get:()=>1});
if(!gl())document.documentElement.classList.add('nogl');
const io=new IntersectionObserver(es=>{es.forEach(e=>state.get(e.target).score=e.isIntersecting?e.intersectionRect.height+1+(e.target.dataset.anim==='cradle'?1e5:0):0);sync()},{threshold:[0,.2,.4,.6,.8,1]});
document.querySelectorAll('[data-anim]').forEach(el=>{state.set(el,{score:0,off:null});io.observe(el)});};
if(!still&&'IntersectionObserver' in window){const idle=window.requestIdleCallback||(f=>setTimeout(f,60));const go=()=>idle(start,{timeout:600});document.readyState==='complete'?go():addEventListener('load',go,{once:true})}
document.addEventListener('visibilitychange',()=>sync());
function wanted(){if(document.hidden)return new Set();const seen=[...state].filter(([,s])=>s.score).sort((a,b)=>b[1].score-a[1].score);let n=low?1:2;
return new Set(seen.filter(([el])=>{const a=el.dataset.anim;if(!gl())return false;if(flat.includes(a))return true;return n-->0}).map(([el])=>el))}
async function sync(){if(busy){again=true;return}busy=true;
do{again=false;const want=wanted();
for(const [el,s] of state)if(s.off&&!want.has(el)){s.off();s.off=null;el.classList.remove('on')}
for(const el of want){const s=state.get(el);if(s.off)continue;const host=document.createElement('div');host.className='host';el.append(host);
try{const {mount}=await import('./anim/entry.js');play();const un=await mount(host,el.dataset.anim);play();
s.off=()=>{const cs=[...host.querySelectorAll('canvas')];un();host.remove();if(!flat.includes(el.dataset.anim))cs.forEach(c=>(c.getContext('webgl2')||c.getContext('webgl'))?.getExtension('WEBGL_lose_context')?.loseContext())};el.classList.add('on')}
catch(err){host.remove();console.warn('Animation unavailable',el.dataset.anim,err)}}
}while(again);busy=false}
