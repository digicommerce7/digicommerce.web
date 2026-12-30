"use client";import{a as h}from"./chunk-4B3XD7RH.js";import{c as M,d as v,e as w,g as k}from"./chunk-ELNEZCUJ.js";function P(t){if(!t)return{r:255,g:255,b:255};let o=t.trim();if(o[0]==="#"){let e=o.slice(1);e.length===3&&(e=e.split("").map(i=>i+i).join(""));let r=parseInt(e.slice(0,6),16);return{r:r>>16&255,g:r>>8&255,b:r&255}}let f=o.match(/rgba?\(([^)]+)\)/i);if(f){let e=f[1].split(",").map(r=>parseFloat(r));return{r:e[0]||0,g:e[1]||0,b:e[2]||0}}return{r:255,g:255,b:255}}function B(t,o){if(t.length===0)return"rgb(255, 255, 255)";if(t.length===1)return t[0];let f=Math.max(0,Math.min(1,o))*(t.length-1),e=Math.floor(f),r=f-e,i=P(t[e]),m=P(t[Math.min(e+1,t.length-1)]);return`rgb(${Math.round(i.r+(m.r-i.r)*r)}, ${Math.round(i.g+(m.g-i.g)*r)}, ${Math.round(i.b+(m.b-i.b)*r)})`}var E=()=>`character-bg-${k().replace(/:/g,"")}`;function O(t){let[o,f]=M(!1);return v(()=>{let e=t.current;if(!e)return;let r=new IntersectionObserver(([i])=>f(i.isIntersecting),{threshold:0});return r.observe(e),()=>r.disconnect()},[t]),o}function W({speed:t=61,reverse:o=!0,gap:f=10,backgroundColor:e="#000000",style:r,font:i={fontFamily:"Inter",fontWeight:400,fontSize:14,lineHeight:1,letterSpacing:0,textAlign:"left"},gridText:m="Text Wave",colors:x={paletteCount:1,color1:"#FFFFFF",color2:"#FFFFFF",color3:"#FFFFFF",color4:"#FFFFFF",color5:"#FFFFFF"}}){let d=E(),H=(()=>{let s=[];if(x){let n=Math.max(1,Math.min(5,x.paletteCount||1));for(let a=1;a<=n;a++){let g=x[`color${a}`];typeof g=="string"&&g.trim().length>0&&s.push(g.trim())}}return s.length?s:["#FFFFFF"]})(),S=parseFloat(String(i?.fontSize)),c=Math.max(isNaN(S)?14:S,10)+(f||0),[C,I]=M({width:0,height:0}),p=w(null),F=w(null),$=O(p),l=Math.max(1,Math.ceil(C.width/c))+(Math.ceil(C.width/c)%2===1?1:0),b=Math.max(1,Math.ceil(C.height/c)),_=l*b;v(()=>{if(!p.current)return;let s=p.current;I({width:s.offsetWidth,height:s.offsetHeight});let n=new ResizeObserver(a=>{for(let g of a){let u=g.target;I({width:u.offsetWidth,height:u.offsetHeight})}});return n.observe(p.current),()=>n.disconnect()},[c]),v(()=>{if(!$)return;let s,n=0,a=0,g=1e3/30,u=y=>{(!a||y-a>=g)&&(n=(n+10*(o?-1:1))%864e5,F.current&&(F.current.style.setProperty("--t",String(n)),F.current.style.setProperty("--speed-factor",String(t/25))),a=y),s=requestAnimationFrame(u)};return s=requestAnimationFrame(u),()=>cancelAnimationFrame(s)},[t,o,$]);let T=`
@property --t {
  syntax: "<integer>";
  initial-value: 0;
  inherits: true
}

@property --speed-factor {
  syntax: "<number>";
  initial-value: 1;
  inherits: true
}

div.${d}-c {
  position: relative;
  width: fit-content;
  height: fit-content;
  margin: 0 auto;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

div.${d}-l {
  position: absolute;
  --offset-x: calc(var(--x) - 0.5);
  --abs-x: calc(max(var(--offset-x), -1 * var(--offset-x)));
  --offset-y: calc(var(--y) - 0.5);
  --abs-y: calc(max(var(--offset-y), -1 * var(--offset-y)));
  will-change: transform, opacity;

  --l: calc(
      sin(var(--abs-x) / cos(sin(var(--abs-y) * 2 + 60) * 2.5) * 3 - (var(--t) * var(--speed-factor)) / 350)
    );
	color: var(--base-color);
	opacity: max(var(--l), 0.05);

  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  width: ${c}px;
  height: ${c}px;
}`;return h("div",{ref:p,style:{overflow:"hidden",position:"relative",width:"100%",height:"100%",minWidth:0,minHeight:0,backgroundColor:e,...r,...i},children:[h("style",{children:T}),h("div",{ref:F,className:`${d}-c`,style:{"--t":0,width:`${l*c}px`,height:`${b*c}px`,pointerEvents:"none"},children:Array.from({length:_}).map((s,n)=>{let a=n%l*c,g=Math.floor(n/l)*c,u=(n+1)%l/(l+1),y=(b-Math.floor(n/l))/b,R=n%l,V=l>1?R/(l-1):0,z=B(H,V),A=m.split("")[n%Math.max(1,m.length)];return h("div",{className:`${d}-l`,style:{"--x":u,"--y":y,"--base-color":z,left:a,top:g},children:A},n)})})]})}var D={gridText:"Digi Commerce"};function L(t){return h(W,{...D,...t})}export{L as default};
