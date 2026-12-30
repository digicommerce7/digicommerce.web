"use client";import{a as ne}from"./chunk-4B3XD7RH.js";import{d as Ee,e as Y}from"./chunk-ELNEZCUJ.js";var R=60,ae=64,Te=10,$e=14,ce=46,je=4,Se=1.7,qe=4.2,Me=3,Ze=58*Math.PI/180,Ve=.02,Ke=.22,Xe=6.5*Math.PI/180,Qe=11*Math.PI/180,Je=.8,et=2,re=Math.PI/180,Pe=new Map;function ie(t,a){if(!t)return a;let m=Pe.get(t);if(m)return m;let r=t.trim(),c=/^var\(\s*--[^,]+,\s*(.+)\)$/.exec(r);if(c&&(r=c[1].trim()),typeof document>"u")return a;let o=document.createElement("canvas");o.width=o.height=1;let e=o.getContext("2d",{willReadFrequently:!0});if(!e||(e.fillStyle="#010203",e.fillStyle=r,e.fillStyle==="#010203"&&r.toLowerCase()!=="#010203"))return a;e.clearRect(0,0,1,1),e.fillRect(0,0,1,1);let i=e.getImageData(0,0,1,1).data,n=[i[0],i[1],i[2],i[3]/255];return Pe.set(t,n),n}var tt=`
precision highp float;
attribute vec3 aP; // x, anchor z, dz
uniform float uCamZ;
uniform vec3 uCam; // x, y (z is uCamZ, applied via the wrap)
uniform vec3 uR0;
uniform vec3 uR1;
uniform vec3 uR2;
uniform vec4 uProj; // fx, fy, A, B
uniform float uAmp;
uniform vec2 uNudge;
varying float vFog;
varying float vDist;

float hash(vec2 c) {
    return fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453);
}
float vnoise(vec2 p, float period) {
    vec2 i = floor(p);
    vec2 f = p - i;
    vec2 u = f * f * (3.0 - 2.0 * f);
    float z0 = mod(i.y, period);
    float z1 = mod(i.y + 1.0, period);
    float a = hash(vec2(i.x, z0));
    float b = hash(vec2(i.x + 1.0, z0));
    float c = hash(vec2(i.x, z1));
    float d = hash(vec2(i.x + 1.0, z1));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float height(float x, float z) {
    // periods: ${R}/6, ${R}/3, ${R}/1.5 \u2014 all whole
    float n = vnoise(vec2(x, z) / 6.0, ${(R/6).toFixed(1)}) * 0.6
            + vnoise(vec2(x, z) / 3.0, ${(R/3).toFixed(1)}) * 0.27
            + vnoise(vec2(x, z) / 1.5, ${(R/1.5).toFixed(1)}) * 0.13;
    float ax = abs(x);
    float side = smoothstep(${Me.toFixed(1)}, ${(Me+13).toFixed(1)}, ax);
    return uAmp * (side * (pow(n, 1.6) * 2.1 + 0.55 * ax / ${ae.toFixed(1)}) + 0.1 * (n - 0.5));
}

void main() {
    float relA = mod(aP.y - uCamZ + ${Te.toFixed(1)}, ${R.toFixed(1)}) - ${Te.toFixed(1)};
    float zr = relA + aP.z;
    float h = height(aP.x, uCamZ + zr);
    vec3 q = vec3(aP.x - uCam.x, h - uCam.y, zr);
    vec3 v = vec3(dot(uR0, q), dot(uR1, q), dot(uR2, q));
    float dist = length(vec2(q.x * 0.55, zr));
    vDist = dist;
    vFog = 1.0 - smoothstep(${$e.toFixed(1)}, ${ce.toFixed(1)}, dist);
    gl_Position = vec4(v.x * uProj.x, v.y * uProj.y, uProj.z * v.z + uProj.w, v.z);
    gl_Position.xy += uNudge * v.z;
}
`,ot=`
precision highp float;
uniform vec4 uColor;
uniform float uSolid; // 1 for the hidden-line fill: opaque until the far edge
varying float vFog;
varying float vDist;
void main() {
    float fillFog = 1.0 - smoothstep(${(ce-5).toFixed(1)}, ${ce.toFixed(1)}, vDist);
    float a = uColor.a * mix(vFog, fillFog, uSolid);
    gl_FragColor = vec4(uColor.rgb, a);
}
`,nt=`
attribute vec3 aP;
void main() { gl_Position = vec4(aP.xy, 0.0, 1.0); }
`,rt=`
precision highp float;
uniform vec2 uRes;    // buffer px
uniform vec3 uUp;     // world-y of the view axes (R0.y, R1.y, R2.y)
uniform vec2 uFocal;  // fx, fy
uniform vec3 uSun;    // centre xy buffer px (y up), radius buffer px
uniform float uBandT;
uniform vec3 uBg;
uniform vec4 uAccent;

void main() {
    vec2 p = gl_FragCoord.xy;
    vec2 ndc = p / uRes * 2.0 - 1.0;
    vec3 ray = vec3(ndc.x / uFocal.x, ndc.y / uFocal.y, 1.0);
    float worldY = dot(uUp, ray) / length(ray);
    // horizon cut, ~1 buffer px soft
    float pxPerRad = uRes.y * 0.5 * uFocal.y;
    float above = clamp(worldY * pxPerRad + 0.5, 0.0, 1.0);

    vec3 col = uBg;
    float R = max(uSun.z, 1.0);
    vec2 dv = p - uSun.xy;
    float d = length(dv);

    // haze: a low wide glow, strongest along the horizon
    float halo = exp(-max(d - R, 0.0) / (R * 0.9)) * 0.16;
    col = mix(col, uAccent.rgb, halo * uAccent.a * (0.35 + 0.65 * above));

    // disc
    float disc = clamp(R - d + 0.5, 0.0, 1.0);
    float yy = (uSun.y - p.y) / R; // -1 top, +1 bottom
    float period = max(R * 0.11, 3.0);
    float s = fract((uSun.y - p.y) / period + uBandT) * period;
    float cut = clamp((yy + 0.3) * 0.5, 0.0, 0.8) * period;
    float band = yy > -0.3 ? clamp(s - cut + 0.5, 0.0, 1.0) : 1.0;
    vec3 sunTop = mix(uAccent.rgb, vec3(1.0, 0.93, 0.78), 0.32);
    vec3 sunCol = mix(sunTop, uAccent.rgb * 0.9, clamp(yy * 0.5 + 0.5, 0.0, 1.0));
    // no horizon cut on the disc: the ground stops short of the horizon, and
    // cutting there left a strip of bare Background under the sun. The
    // hidden-line fill occludes it instead, so it sits behind the ridges.
    col = mix(col, sunCol, disc * band * uAccent.a);

    gl_FragColor = vec4(col, 1.0);
}
`;function _e(t,a,m){let r=t.createShader(a);return r?(t.shaderSource(r,m),t.compileShader(r),t.getShaderParameter(r,t.COMPILE_STATUS)?r:(console.error("WireTerrain shader: "+t.getShaderInfoLog(r)),t.deleteShader(r),null)):null}function Ce(t,a,m){let r=_e(t,t.VERTEX_SHADER,a),c=_e(t,t.FRAGMENT_SHADER,m);if(!r||!c)return null;let o=t.createProgram();return o?(t.attachShader(o,r),t.attachShader(o,c),t.bindAttribLocation(o,0,"aP"),t.linkProgram(o),t.getProgramParameter(o,t.LINK_STATUS)?o:(console.error("WireTerrain link: "+t.getProgramInfoLog(o)),null)):null}function it(t){let a=R/t,m=Math.max(2,2*Math.round(ae/a)),r=new Float32Array(m*t*18),c=new Float32Array(m*t*12),o=0,e=0;for(let i=0;i<t;i++){let n=i*a;for(let s=0;s<m;s++){let u=-ae+(s+.5)*a,x=u+a;r.set([u,n,0,x,n,0,x,n,a,u,n,0,x,n,a,u,n,a],o),o+=18,c.set([u,n,0,x,n,0,u,n,0,u,n,a],e),e+=12}}return{tris:r,lines:c}}var v={background:"#000000",lineColor:"#B12B00",accent:"#FF3C00",density:120,speed:100,relief:100,sunSize:100,cameraHeight:94,hover:200};function at(t){let a=Y(null),m=Y(null),r=Y(t);return r.current=t,Ee(()=>{let c=a.current,o=m.current;if(!c||!o)return;let e=o.getContext("webgl",{antialias:!0,alpha:!1,depth:!0});if(!e)return;let i=Ce(e,tt,ot),n=Ce(e,nt,rt);if(!i||!n)return;let s={camZ:e.getUniformLocation(i,"uCamZ"),cam:e.getUniformLocation(i,"uCam"),r0:e.getUniformLocation(i,"uR0"),r1:e.getUniformLocation(i,"uR1"),r2:e.getUniformLocation(i,"uR2"),proj:e.getUniformLocation(i,"uProj"),amp:e.getUniformLocation(i,"uAmp"),nudge:e.getUniformLocation(i,"uNudge"),color:e.getUniformLocation(i,"uColor"),solid:e.getUniformLocation(i,"uSolid")},u={res:e.getUniformLocation(n,"uRes"),up:e.getUniformLocation(n,"uUp"),focal:e.getUniformLocation(n,"uFocal"),sun:e.getUniformLocation(n,"uSun"),bandT:e.getUniformLocation(n,"uBandT"),bg:e.getUniformLocation(n,"uBg"),accent:e.getUniformLocation(n,"uAccent")},x=[...Object.entries(s).filter(([,l])=>!l).map(([l])=>"terrain."+l),...Object.entries(u).filter(([,l])=>!l).map(([l])=>"sky."+l)];if(x.length){console.error("WireTerrain: uniform location missing: "+x.join(", "));return}let se=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,se),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e.STATIC_DRAW);let ue=e.createBuffer(),fe=e.createBuffer(),le=0,N=0,de=-1;e.enableVertexAttribArray(0),e.depthFunc(e.LEQUAL),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA);let O=0,W=0,_=1,me=()=>{_=Math.min(et,window.devicePixelRatio||1),O=c.offsetWidth||1200,W=c.offsetHeight||800;let l=Math.max(1,Math.round(O*_)),d=Math.max(1,Math.round(W*_));(o.width!==l||o.height!==d)&&(o.width=l,o.height=d)};me();let he=new ResizeObserver(me);he.observe(c);let h={nx:0,ny:0,active:!1,presence:0},f={yaw:0,roll:0,lift:0,init:!1},k=0,F=0,$=0,j=-1,ve=l=>{let d=r.current,C=d.background??v.background,g=ie(C,[232,225,211,1]),B=ie(d.lineColor??v.lineColor,[43,41,38,1]),w=ie(d.accent??v.accent,[200,82,46,1]),q=Math.max(10,Math.min(120,Math.round(d.density??v.density))),Be=Math.max(0,d.speed??v.speed),we=Math.max(0,d.relief??v.relief)/100,Re=Math.max(0,d.sunSize??v.sunSize)/100,Ue=Math.max(.1,(d.cameraHeight??v.cameraHeight)/100)*Se,Z=Math.max(0,d.hover??v.hover)/100;if(q!==de){de=q;let H=it(q);e.bindBuffer(e.ARRAY_BUFFER,ue),e.bufferData(e.ARRAY_BUFFER,H.tris,e.STATIC_DRAW),le=H.tris.length/3,e.bindBuffer(e.ARRAY_BUFFER,fe),e.bufferData(e.ARRAY_BUFFER,H.lines,e.STATIC_DRAW),N=H.lines.length/3}let U=j<0?0:Math.min(.05,Math.max(0,(l-j)/1e3));j=l;let xe=Be/50;k=(k+U*xe*je)%R,F+=U*xe;let ze=1-Math.exp(-U*3);h.presence+=((h.active?1:0)-h.presence)*ze,!h.active&&h.presence<.002&&(h.presence=0);let L=h.presence*Math.min(1,Z),Ie=(Math.sin(F*.21)*3+Math.sin(F*.13+2)*1.5)*re,De=Math.sin(F*.17+1)*1.8*re,Ge=Math.sin(F*.11)*.12,V=Ie*(1-L)+h.nx*Qe*Z*L,Ae=Ge*(1-L)+-h.ny*Je*Z*L,be=De*(1-L)-V*.55*L;f.init||(f.yaw=V,f.roll=be,f.lift=Ae,f.init=!0);let K=1-Math.exp(-U*2.5);f.yaw+=(V-f.yaw)*K,f.roll+=(be-f.roll)*K,f.lift+=(Ae-f.lift)*K;let ye=Math.max(.35,Ue*(1+f.lift)),Fe=Xe+(ye/Se-1)*2.2*re,X=Math.cos(f.yaw),Q=Math.sin(f.yaw),J=Math.cos(Fe),ee=Math.sin(Fe),E=Math.cos(f.roll),T=Math.sin(f.roll),S=[X,0,-Q],M=[ee*Q,J,ee*X],He=[J*Q,-ee,J*X],A=[E*S[0]-T*M[0],E*S[1]-T*M[1],E*S[2]-T*M[2]],b=[T*S[0]+E*M[0],T*S[1]+E*M[1],T*S[2]+E*M[2]],y=He,Ye=O/Math.max(1,W),z=1/Math.tan(Ze/2),te=z/Ye,I=.05,D=200,Ne=(D+I)/(D-I),Oe=-2*D*I/(D-I),p=[0,Ve,1],oe=[A[0]*p[0]+A[1]*p[1]+A[2]*p[2],b[0]*p[0]+b[1]*p[1]+b[2]*p[2],y[0]*p[0]+y[1]*p[1]+y[2]*p[2]],Le=Math.max(.001,oe[2]),G=o.width,P=o.height,We=(oe[0]/Le*te*.5+.5)*G,ke=(oe[1]/Le*z*.5+.5)*P;e.viewport(0,0,G,P),e.clearColor(g[0]/255,g[1]/255,g[2]/255,1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.disable(e.DEPTH_TEST),e.disable(e.BLEND),e.useProgram(n),e.bindBuffer(e.ARRAY_BUFFER,se),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0),e.uniform2f(u.res,G,P),e.uniform3f(u.up,A[1],b[1],y[1]),e.uniform2f(u.focal,te,z),e.uniform3f(u.sun,We,ke,Ke*Re*P),e.uniform1f(u.bandT,F*.12),e.uniform3f(u.bg,g[0]/255,g[1]/255,g[2]/255),e.uniform4f(u.accent,w[0]/255,w[1]/255,w[2]/255,Re>0?w[3]:0),e.drawArrays(e.TRIANGLES,0,3),e.useProgram(i),e.uniform1f(s.camZ,k),e.uniform3f(s.cam,0,ye,0),e.uniform3f(s.r0,A[0],A[1],A[2]),e.uniform3f(s.r1,b[0],b[1],b[2]),e.uniform3f(s.r2,y[0],y[1],y[2]),e.uniform4f(s.proj,te,z,Ne,Oe),e.uniform1f(s.amp,qe*we),e.enable(e.DEPTH_TEST),e.enable(e.BLEND),e.depthMask(!0),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1,1),e.uniform2f(s.nudge,0,0),e.uniform1f(s.solid,1),e.uniform4f(s.color,g[0]/255,g[1]/255,g[2]/255,1),e.bindBuffer(e.ARRAY_BUFFER,ue),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0),e.drawArrays(e.TRIANGLES,0,le),e.disable(e.POLYGON_OFFSET_FILL),e.depthMask(!1),e.uniform1f(s.solid,0),e.uniform4f(s.color,B[0]/255,B[1]/255,B[2]/255,B[3]),e.bindBuffer(e.ARRAY_BUFFER,fe),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0),e.drawArrays(e.LINES,0,N),_>1.25&&(e.uniform2f(s.nudge,2/G,2/P),e.drawArrays(e.LINES,0,N)),e.depthMask(!0),c.style.backgroundColor=C,$=requestAnimationFrame(ve)};$=requestAnimationFrame(ve);let ge=l=>{let d=c.offsetWidth||1,C=c.offsetHeight||1;h.nx=Math.max(-1,Math.min(1,l.offsetX/d*2-1)),h.ny=Math.max(-1,Math.min(1,l.offsetY/C*2-1)),h.active=!0},pe=()=>{h.active=!1};return c.addEventListener("pointermove",ge),c.addEventListener("pointerleave",pe),()=>{cancelAnimationFrame($),he.disconnect(),c.removeEventListener("pointermove",ge),c.removeEventListener("pointerleave",pe)}},[]),ne("div",{ref:a,style:{position:"relative",width:"100%",height:"100%",minWidth:1200,minHeight:800,overflow:"hidden",backgroundColor:t.background??v.background,...t.style},children:ne("canvas",{ref:m,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}})})}export{at as default};
