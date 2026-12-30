import {createElement} from 'react'; import {createRoot} from 'react-dom/client';
const N='#021A3D',B='#01A1FF',W='#FFFFFF';
const A:any={
neon:[()=>import('./neon'),{background:'#000000',color:B,colorA:B,colorB:W}],
nacre:[()=>import('./nacre'),{background:'#000000',colors:[W,'#BFE6FF',B,'#0A6FD0','#05377C',B,W]}],
cradle:[()=>import('./cradle'),{background:'#021A3D',baseColor:'#05377C',accentColor:'#FFFFFF',distance:8}],
planet:[()=>import('./planet'),{...(matchMedia('(max-width:900px)').matches?{body:{strings:28,rays:100,sunAngle:-118}}:{}),background:'#000000',colors:{strings:B,corona:B,sun:W,glow:'rgba(1,161,255,.35)',planet:'#05377C',sparks:W,surgeA:B,surgeB:W}}],
wave:[()=>import('./wave'),{backgroundColor:'#000000',color:W}],
tornado:[()=>import('./tornado'),{background:'#000000'}],
terrain:[()=>import('./terrain'),{background:'#000000',lineColor:B,accent:'#05377C'}],
helix:[()=>import('./helix'),{background:'#000000',baseColor:'#05377C',hover:{colors:['#05377C',B,W,B]}}],
traffic:[()=>import('./traffic'),{roadColor:'#05377C',stickColor:B,lineColor:W}]};
export async function mount(el:HTMLElement,name:string){const [load,props]=A[name];const C=(await load()).default;const r=createRoot(el);r.render(createElement(C,{...props,style:{width:'100%',height:'100%'}}));return()=>r.unmount()}
