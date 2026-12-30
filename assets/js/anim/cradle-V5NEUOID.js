"use client";import{a as U}from"./chunk-4B3XD7RH.js";import{d as ee,e as x}from"./chunk-ELNEZCUJ.js";var N=Math.PI*2,Re=2,Fe=45*Math.PI/180,ve=.1,Ee=200,te=5,Le=1,ne=32,Pe=2,ge=4,Ce=3,Be=.55,he=4,re=N/he;function ie(e,t){if(!e)return t;let r=String(e).trim(),n=/^var\(\s*--[^,]+,\s*(.+)\)\s*$/i.exec(r);if(n&&(r=n[1].trim()),r.charAt(0)==="#"){let d=r.slice(1);if((d.length===3||d.length===4)&&(d=d.charAt(0)+d.charAt(0)+d.charAt(1)+d.charAt(1)+d.charAt(2)+d.charAt(2)),d.length<6)return t;let A=parseInt(d.slice(0,6),16);return isFinite(A)?[(A>>16&255)/255,(A>>8&255)/255,(A&255)/255]:t}let s=/^(rgba?|hsla?)\(([^)]+)\)\s*$/i.exec(r);if(!s)return t;let o=s[2].split(/[\s,/]+/).filter(d=>d.length>0);if(o.length<3)return t;if(s[1].charAt(0).toLowerCase()==="r"){let d=v=>v.indexOf("%")>=0?parseFloat(v)/100*255:parseFloat(v),A=d(o[0]),L=d(o[1]),P=d(o[2]);return!isFinite(A)||!isFinite(L)||!isFinite(P)?t:[A/255,L/255,P/255]}let f=parseFloat(o[0]);o[0].indexOf("turn")>=0?f*=360:o[0].indexOf("rad")>=0&&(f*=180/Math.PI);let m=parseFloat(o[1])/100,u=parseFloat(o[2])/100;if(!isFinite(f)||!isFinite(m)||!isFinite(u))return t;let a=(1-Math.abs(2*u-1))*m,h=(f%360+360)%360/60,c=a*(1-Math.abs(h%2-1)),p=0,i=0,l=0;h<1?(p=a,i=c):h<2?(p=c,i=a):h<3?(i=a,l=c):h<4?(i=c,l=a):h<5?(p=c,l=a):(p=a,l=c);let b=u-a/2;return[p+b,i+b,l+b]}function F(){let e=new Float32Array(16);return e[0]=e[5]=e[10]=e[15]=1,e}function oe(e){return e.fill(0),e[0]=e[5]=e[10]=e[15]=1,e}function se(e,t,r){for(let n=0;n<4;n++){let s=t[n*4],o=t[n*4+1],f=t[n*4+2],m=t[n*4+3];r[n*4]=e[0]*s+e[4]*o+e[8]*f+e[12]*m,r[n*4+1]=e[1]*s+e[5]*o+e[9]*f+e[13]*m,r[n*4+2]=e[2]*s+e[6]*o+e[10]*f+e[14]*m,r[n*4+3]=e[3]*s+e[7]*o+e[11]*f+e[15]*m}return r}var Oe=F(),Ye=F();function ce(e,t,r,n){e[12]=e[0]*t+e[4]*r+e[8]*n+e[12],e[13]=e[1]*t+e[5]*r+e[9]*n+e[13],e[14]=e[2]*t+e[6]*r+e[10]*n+e[14],e[15]=e[3]*t+e[7]*r+e[11]*n+e[15]}function ae(e,t){for(let r=0;r<12;r++)e[r]*=t}function we(e,t,r,n,s){let o=1/Math.tan(t/2);return e.fill(0),e[0]=o/r,e[5]=o,e[10]=(s+n)/(n-s),e[11]=-1,e[14]=2*s*n/(n-s),e}function xe(e,t){let r=e[0],n=e[1],s=e[2],o=e[4],f=e[5],m=e[6],u=e[8],a=e[9],h=e[10],c=f*h-a*m,p=-(n*h-a*s),i=n*m-f*s,l=r*c+o*p+u*i;if(!l){t[0]=r,t[1]=n,t[2]=s,t[3]=o,t[4]=f,t[5]=m,t[6]=u,t[7]=a,t[8]=h;return}let b=1/l;t[0]=c*b,t[1]=-(o*h-u*m)*b,t[2]=(o*a-u*f)*b,t[3]=p*b,t[4]=(r*h-u*s)*b,t[5]=-(r*a-u*n)*b,t[6]=i*b,t[7]=-(r*m-o*s)*b,t[8]=(r*f-o*n)*b}function _e(e,t,r){return{pos:new Float32Array(e),nrm:new Float32Array(t),idx:new Uint16Array(r)}}function Se(e,t,r){let n=[],s=[],o=[],f=[],m=0;for(let u=0;u<=r;u++){let a=[],h=u/r;for(let c=0;c<=t;c++){let p=c/t,i=-e*Math.cos(p*N)*Math.sin(h*Math.PI),l=e*Math.cos(h*Math.PI),b=e*Math.sin(p*N)*Math.sin(h*Math.PI);n.push(i,l,b),s.push(i/e,l/e,b/e),a.push(m++)}f.push(a)}for(let u=0;u<r;u++)for(let a=0;a<t;a++){let h=f[u][a+1],c=f[u][a],p=f[u+1][a],i=f[u+1][a+1];u!==0&&o.push(h,c,i),u!==r-1&&o.push(c,p,i)}return _e(n,s,o)}var Te=`
precision highp float;

attribute vec3 aPos;
attribute vec3 aNrm;

uniform mat4 uMVP;
uniform mat3 uNM;

varying vec3 vN;

void main() {
    vN = uNM * aNrm;
    gl_Position = uMVP * vec4(aPos, 1.0);
}
`,Ge=`
precision highp float;

varying vec3 vN;

uniform vec3 uBase;
uniform vec3 uAcc;

// Fitted highlight directions of the reference's chrome matcap.
const vec3 KEY  = vec3(-0.4364, 0.4601, 0.7733);
const vec3 FILL = vec3( 0.7831, 0.1309, 0.6080);

void main() {
    vec3 n = normalize(vN);
    // three's DoubleSide flips the normal on a back face, and the reference
    // draws the open tube and the extruded wedges that way. On a CLOSED solid
    // no back face ever wins the depth test, so this changes nothing there \u2014
    // but every builder's winding has to be right for it (see 'geometry').
    if (!gl_FrontFacing) n = -n;
    float k = max(dot(n, KEY), 0.0);
    float f = max(dot(n, FILL), 0.0);
    // Facing ratio: 1 at the silhouette, 0 dead-on.
    float graze = 1.0 - clamp(abs(n.z), 0.0, 1.0);

    vec3 c = uBase * (0.08 + 0.62 * pow(k, 2.0));
    c += uAcc * 0.80 * pow(k, 9.0);
    c += uAcc * 0.35 * pow(f, 6.0);
    // The matcap's bright top edge: grazing, and weighted upwards.
    c += uAcc * 0.32 * pow(graze, 3.0) * (0.40 + 0.60 * max(n.y, 0.0));

    gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}
`;function ue(e,t,r){let n=e.createShader(t);return n?(e.shaderSource(n,r),e.compileShader(n),e.getShaderParameter(n,e.COMPILE_STATUS)?n:(console.error("shader: "+e.getShaderInfoLog(n)),e.deleteShader(n),null)):null}function ye(e){let t=ue(e,e.VERTEX_SHADER,Te),r=ue(e,e.FRAGMENT_SHADER,Ge);if(!t||!r)return null;let n=e.createProgram();return n?(e.attachShader(n,t),e.attachShader(n,r),e.linkProgram(n),e.deleteShader(t),e.deleteShader(r),e.getProgramParameter(n,e.LINK_STATUS)?n:(console.error("link: "+e.getProgramInfoLog(n)),null)):null}function Ue(e,t){let r=e.createBuffer(),n=e.createBuffer(),s=e.createBuffer();return!r||!n||!s?null:(e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t.pos,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,t.nrm,e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,s),e.bufferData(e.ELEMENT_ARRAY_BUFFER,t.idx,e.STATIC_DRAW),{pos:r,nrm:n,idx:s,count:t.idx.length})}function Ne(e,t){e.deleteBuffer(t.pos),e.deleteBuffer(t.nrm),e.deleteBuffer(t.idx)}function Ie(e,t,r,n){e.bindBuffer(e.ARRAY_BUFFER,t.pos),e.vertexAttribPointer(r,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,t.nrm),e.vertexAttribPointer(n,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.idx)}var fe={ballSize:100,spacing:100,swing:100};function De(e){let{background:t="#0C0C0C",baseColor:r="#444444",accentColor:n="#FFFFFF",speed:s=50,distance:o=20,cradle:f,style:m}=e,u=x(null),a=x(null),h=x({base:[0,0,0],acc:[0,0,0],speed:50,distance:9,cradle:fe});return h.current={base:ie(r,[.56,.6,.65]),acc:ie(n,[1,1,1]),speed:s,distance:o,cradle:{...fe,...f}},ee(()=>{let c=a.current,p=u.current;if(!c||!p)return;let i=c.getContext("webgl",{antialias:!0,alpha:!0,premultipliedAlpha:!0,depth:!0});if(!i)return;let l=ye(i);if(!l)return;i.useProgram(l);let b=i.getAttribLocation(l,"aPos"),d=i.getAttribLocation(l,"aNrm");i.enableVertexAttribArray(b),i.enableVertexAttribArray(d);let A=i.getUniformLocation(l,"uMVP"),L=i.getUniformLocation(l,"uNM"),P=i.getUniformLocation(l,"uBase"),v=i.getUniformLocation(l,"uAcc");if(!A||!L||!P||!v){console.error("NewtonCradle: uniform location missing");return}i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),i.clearColor(0,0,0,0);let _=Ue(i,Se(Le,ne,ne));if(!_)return;let I=0,D=0,S=1,W=()=>{S=Math.min(window.devicePixelRatio||1,Re),I=c.clientWidth||p.clientWidth||0,D=c.clientHeight||p.clientHeight||0;let M=Math.max(1,Math.round(I*S)),g=Math.max(1,Math.round(D*S));(c.width!==M||c.height!==g)&&(c.width=M,c.height=g),i.viewport(0,0,M,g)};W();let O=new ResizeObserver(W);O.observe(c);let Y=F(),T=F(),k=F(),E=F(),H=F(),V=new Float32Array(9),G=0,z=performance.now(),B=0,le=M=>{se(k,E,H),xe(E,V),i.uniformMatrix4fv(A,!1,H),i.uniformMatrix3fv(L,!1,V),Ie(i,M,b,d),i.drawElements(i.TRIANGLES,M.count,i.UNSIGNED_SHORT,0)},K=M=>{G=requestAnimationFrame(K);let g=Math.min(.05,Math.max(0,(M-z)/1e3));z=M;let R=h.current,de=R.cradle.ballSize/100,be=Pe*(R.cradle.spacing/100),me=R.cradle.swing/100;B+=g*(R.speed/50),B>re&&(B-=re);let pe=c.width,Ae=c.height,q=pe/Ae;we(Y,Fe,q,ve,Ee);let Me=R.distance/Math.min(1,q);oe(T),ce(T,0,0,-Me),se(Y,T,k),i.uniform3fv(P,R.base),i.uniform3fv(v,R.acc),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT);let w=Math.sin(B*he)*me,Q=Math.min(0,w*.5),y=Math.max(0,w*.5),X=[Q,(w+Q)*.05,y*.05,(w+y)*.05,y];for(let C=0;C<te;C++){let $=(C-(te-1)/2)*be,Z=-ge,j=Math.cos(X[C]),J=Math.sin(X[C]);oe(E),ae(E,Be),ce(E,$*j-Z*J,$*J+Z*j+Ce,0),ae(E,de),le(_)}};return G=requestAnimationFrame(K),()=>{cancelAnimationFrame(G),O.disconnect(),Ne(i,_),i.deleteProgram(l)}},[]),U("div",{ref:u,style:{minWidth:0,minHeight:0,width:"100%",height:"100%",position:"relative",overflow:"hidden",background:t,...m},children:U("canvas",{ref:a,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}})})}export{De as default};
