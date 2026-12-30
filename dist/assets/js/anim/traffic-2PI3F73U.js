"use client";import{B as L,G as le,H as he,I as j,J as b,a as V,d as re,e as oe,g as P,i as B,j as m,l as F,p as k,q as M,r as ie,s as se,t as W,u as U,w as ae,x as ne,y as N}from"./chunk-3J4LS3I4.js";import{a as z}from"./chunk-4B3XD7RH.js";import{d as q,e as _}from"./chunk-ELNEZCUJ.js";var v=400,ce=0,a={leftLights:["#01A1FF","#0A7BD0","#01A1FF"],rightLights:["#FFFFFF","#CFE9FF","#8FD4FF"],stickColor:"#DADAFA",roadColor:"#080808",lineColor:"#D3D3DE",roadWidth:20,lanes:4,traffic:20,sticks:20,speed:6,trailFade:10,glow:20,fov:160,boostOn:!0,boost:{defaultValue:{fov:150,amount:2},amount:2,fov:150}};function f(i,e,t,o){let r=typeof i=="number"&&isFinite(i)?i:o;return Math.max(e,Math.min(t,r))}function D(i){let e=f(i.traffic,1,20,a.traffic),t=f(i.sticks,1,20,a.sticks),o=i.boost??a.boost,r=f(i.fov,40,160,a.fov);return{roadWidth:f(i.roadWidth,4,20,a.roadWidth),lanes:f(i.lanes,2,4,a.lanes),lightPairs:Math.round(6+e*e*.3),stickCount:Math.max(2,Math.round(5+t*t*.25)),speedScale:f(i.speed,0,20,a.speed)/10,fade:f(i.trailFade,0,20,a.trailFade)/20,glow:f(i.glow,0,20,a.glow)/10,fov:r,boostSpeed:i.boostOn?f(o.amount??2,0,10,2):0,boostFov:i.boostOn?f(o.fov??150,40,200,150):r}}var g=(i,e)=>Math.random()*(e-i)+i,fe=i=>i[Math.floor(Math.random()*i.length)];function ue(i,e,t=.1,o=.001){let r=(e-i)*t;return Math.abs(r)<o&&(r=e-i),r}var O=i=>Math.sin(i)*.5+.5;function me(){let i={uFreq:new b(new m(3,6,10)),uAmp:new b(new m(30,30,20))};return{uniforms:i,glsl:`
            uniform vec3 uAmp;
            uniform vec3 uFreq;
            #define PI 3.14159265358979
            float nsin(float val){ return sin(val) * 0.5 + 0.5; }
            vec3 getDistortion(float progress){
                float movementProgressFix = 0.02;
                return vec3(
                    cos(progress * PI * uFreq.x + uTime) * uAmp.x - cos(movementProgressFix * PI * uFreq.x + uTime) * uAmp.x,
                    nsin(progress * PI * uFreq.y + uTime) * uAmp.y - nsin(movementProgressFix * PI * uFreq.y + uTime) * uAmp.y,
                    nsin(progress * PI * uFreq.z + uTime) * uAmp.z - nsin(movementProgressFix * PI * uFreq.z + uTime) * uAmp.z
                );
            }
        `,camera:(e,t)=>{let o=i.uFreq.value,r=i.uAmp.value,s=.02;return new m(Math.cos(e*Math.PI*o.x+t)*r.x-Math.cos(s*Math.PI*o.x+t)*r.x,O(e*Math.PI*o.y+t)*r.y-O(s*Math.PI*o.y+t)*r.y,O(e*Math.PI*o.z+t)*r.z-O(s*Math.PI*o.z+t)*r.z).multiply(new m(2,2,2)).add(new m(0,0,-5))}}}var G="#include <getDistortion_vertex>",Y=U.fog_pars_vertex,K=U.fog_vertex,Z=U.fog_pars_fragment,Q=U.fog_fragment,ve=`
    #define USE_FOG
    ${Y}
    attribute vec3 aOffset;
    attribute vec3 aMetrics;
    attribute vec3 aColor;

    uniform float uTravelLength;
    uniform float uTime;
    uniform float uSpeedScale;

    varying vec2 vUv;
    varying vec3 vColor;
    ${G}

    void main() {
        vec3 transformed = position.xyz;
        float radius = aMetrics.r;
        float trailLength = aMetrics.g;
        float speed = aMetrics.b;

        transformed.xy *= radius;
        transformed.z *= trailLength;

        // Its own length is added back, so a trail is entirely past the far end
        // before the modulo snaps it around to the near end.
        transformed.z += trailLength - mod(uTime * speed * uSpeedScale + aOffset.z, uTravelLength);
        transformed.xy += aOffset.xy;

        float progress = abs(transformed.z / uTravelLength);
        transformed.xyz += getDistortion(progress);

        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.);
        gl_Position = projectionMatrix * mvPosition;
        vUv = uv;
        vColor = aColor;
        ${K}
    }
`,ge=`
    #define USE_FOG
    ${Z}
    varying vec3 vColor;
    varying vec2 vUv;
    uniform vec2 uFade;

    void main() {
        vec3 color = vec3(vColor);
        // uFade runs the opposite way for the two carriageways, so a trail
        // always tapers behind its light and never in front of it.
        float alpha = smoothstep(uFade.x, uFade.y, vUv.x);
        gl_FragColor = vec4(color, alpha);
        if (gl_FragColor.a < 0.0001) discard;
        ${Q}
    }
`,pe=`
    #define USE_FOG
    ${Y}
    attribute float aOffset;
    attribute vec3 aColor;
    attribute vec2 aMetrics;

    uniform float uTravelLength;
    uniform float uTime;
    uniform float uSpeedScale;

    varying vec3 vColor;

    mat4 rotationY(in float angle) {
        return mat4(cos(angle), 0, sin(angle), 0,
                    0, 1.0, 0, 0,
                    -sin(angle), 0, cos(angle), 0,
                    0, 0, 0, 1);
    }

    ${G}

    void main(){
        vec3 transformed = position.xyz;
        float stickWidth = aMetrics.x;
        float stickHeight = aMetrics.y;

        transformed.xy *= vec2(stickWidth, stickHeight);
        float travel = mod(uTime * 120. * uSpeedScale + aOffset, uTravelLength);

        // Turned edge-on to the road so the quad reads as a thin post.
        transformed = (rotationY(3.14 / 2.) * vec4(transformed, 1.)).xyz;
        transformed.z += -uTravelLength + travel;

        float progress = abs(transformed.z / uTravelLength);
        transformed.xyz += getDistortion(progress);

        // Lifted by half its height so the post stands on the ground rather
        // than being buried to its middle.
        transformed.y += stickHeight / 2.;
        transformed.x += -stickWidth / 2.;

        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.);
        gl_Position = projectionMatrix * mvPosition;
        vColor = aColor;
        ${K}
    }
`,Ee=`
    #define USE_FOG
    ${Z}
    varying vec3 vColor;
    void main(){
        gl_FragColor = vec4(vec3(vColor), 1.);
        ${Q}
    }
`,Te=`
    #define USE_FOG
    ${Y}
    uniform float uTime;
    uniform float uTravelLength;
    varying vec2 vUv;
    ${G}

    void main() {
        vec3 transformed = position.xyz;
        // The plane is authored flat and rotated afterwards, so its own Y is the
        // road's depth and the distortion's X/Y land on the plane's X/Z.
        vec3 distortion = getDistortion((transformed.y + uTravelLength / 2.) / uTravelLength);
        transformed.x += distortion.x;
        transformed.z += distortion.y;
        transformed.y += -1. * distortion.z;

        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.);
        gl_Position = projectionMatrix * mvPosition;
        vUv = uv;
        ${K}
    }
`,be=`
    uniform float uLanes;
    uniform vec3 uBrokenLinesColor;
    uniform vec3 uShoulderLinesColor;
    uniform float uShoulderLinesWidthPercentage;
    uniform float uBrokenLinesWidthPercentage;
    uniform float uBrokenLinesLengthPercentage;
    uniform float uSpeedScale;
    highp float random(vec2 co) {
        highp float a = 12.9898;
        highp float b = 78.233;
        highp float c = 43758.5453;
        highp float dt = dot(co.xy, vec2(a, b));
        highp float sn = mod(dt, 3.14);
        return fract(sin(sn) * c);
    }
`,Re=`
    uv.y = mod(uv.y + uTime * 0.1 * uSpeedScale, 1.);
    float brokenLineWidth = 1. / uLanes * uBrokenLinesWidthPercentage;
    float laneEmptySpace = 1. - uBrokenLinesLengthPercentage;

    float brokenLines = step(1. - brokenLineWidth * uLanes, fract(uv.x * uLanes)) * step(laneEmptySpace, fract(uv.y * 100.));
    // The outermost lane has no lane to its right, so its dashes are dropped.
    brokenLines *= step(uv.x * uLanes, uLanes - 1.);
    color = mix(color, uBrokenLinesColor, brokenLines);

    float shoulderLinesWidth = 1. / uLanes * uShoulderLinesWidthPercentage;
    float shoulderLines = step(1. - shoulderLinesWidth, uv.x) + step(uv.x, shoulderLinesWidth);
    color = mix(color, uShoulderLinesColor, shoulderLines);

    // Coarse across the road, very fine along it: asphalt grain, not snow.
    vec2 noiseFreq = vec2(4., 7000.);
    float roadNoise = random(floor(uv * noiseFreq) / noiseFreq) * 0.02 - 0.01;
    color += roadNoise;
`,Se=`
    #define USE_FOG
    varying vec2 vUv;
    uniform vec3 uColor;
    uniform float uTime;
    #include <roadMarkings_vars>
    ${Z}
    void main() {
        vec2 uv = vUv;
        vec3 color = vec3(uColor);
        #include <roadMarkings_fragment>
        gl_FragColor = vec4(color, 1.);
        ${Q}
    }
`,we=Se.replace("#include <roadMarkings_fragment>",Re).replace("#include <roadMarkings_vars>",be),$=`
    varying vec2 vUv;
    void main() {
        vUv = uv;
        // Already in clip space; no camera object is involved.
        gl_Position = vec4(position.xy, 0.0, 1.0);
    }
`,Ce=`
    uniform sampler2D tScene;
    uniform float uThreshold;
    varying vec2 vUv;
    void main() {
        vec4 c = texture2D(tScene, vUv);
        float luma = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
        // Hard knee: the trails are already far brighter than the asphalt, and a
        // soft knee only smears the road's grain into the glow.
        gl_FragColor = vec4(c.rgb * step(uThreshold, luma), 1.0);
    }
`,Fe=`
    uniform sampler2D tSource;
    uniform vec2 uDirection;
    varying vec2 vUv;
    void main() {
        // Nine-tap gaussian, separable: two passes cost what one 2D pass would
        // spend on a fifth of the kernel.
        float weights[5];
        weights[0] = 0.2270270270;
        weights[1] = 0.1945945946;
        weights[2] = 0.1216216216;
        weights[3] = 0.0540540541;
        weights[4] = 0.0162162162;
        vec3 sum = texture2D(tSource, vUv).rgb * weights[0];
        for (int i = 1; i < 5; i++) {
            vec2 offset = uDirection * float(i);
            sum += texture2D(tSource, vUv + offset).rgb * weights[i];
            sum += texture2D(tSource, vUv - offset).rgb * weights[i];
        }
        gl_FragColor = vec4(sum, 1.0);
    }
`,Me=`
    uniform sampler2D tScene;
    uniform sampler2D tBloom;
    uniform float uStrength;
    varying vec2 vUv;
    vec3 linearToSRGB(vec3 c) {
        vec3 lo = c * 12.92;
        vec3 hi = 1.055 * pow(max(c, vec3(0.0)), vec3(0.4166666)) - 0.055;
        return mix(lo, hi, step(vec3(0.0031308), c));
    }
    void main() {
        vec4 base = texture2D(tScene, vUv);
        vec3 bloom = texture2D(tBloom, vUv).rgb * uStrength;
        vec3 lit = base.rgb + bloom;
        // Glow spilling into the empty sky has to carry its own alpha, or the
        // halo above the horizon is multiplied away against the frame behind it.
        float alpha = clamp(base.a + max(bloom.r, max(bloom.g, bloom.b)), 0.0, 1.0);
        // A raw ShaderMaterial drawing to the screen gets no colour-space chunk
        // from three, so the encode is done by hand here.
        gl_FragColor = vec4(linearToSRGB(lit), alpha);
    }
`,X=class{container;cfg;renderer;scene=new N;camera;fog;fogUniforms;distortion;uTime=new b(0);uSpeedScale=new b(1);uTravelLength=new b(v);uLeftFade=new b(new P(0,.6));uRightFade=new b(new P(1,.4));roadUniforms=[];meshes=[];quadCamera=new ie;quadScene=new N;quad;rtScene;rtBlurA;rtBlurB;brightMat;blurMat;compositeMat;width=1;height=1;frameId=0;lastT=0;elapsed=0;timeOffset=0;speedUp=0;speedUpTarget=0;fovTarget;disposed=!1;lookTarget=new m;onDown;onUp;constructor(e,t){this.container=e,this.cfg=t;let o=D(t);this.renderer=new ae({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=re;let r=this.renderer.domElement;r.style.position="absolute",r.style.inset="0",r.style.width="100%",r.style.height="100%",r.style.display="block",e.appendChild(r),this.camera=new se(o.fov,1,.1,1e4),this.camera.position.set(0,8,-5),this.fovTarget=o.fov,this.fog=new ne(new F(ce),v*.2,v*500),this.scene.fog=this.fog,this.fogUniforms={fogColor:{value:this.fog.color},fogNear:{value:this.fog.near},fogFar:{value:this.fog.far}},this.brightMat=new M({vertexShader:$,fragmentShader:Ce,uniforms:{tScene:{value:null},uThreshold:{value:.2}},depthTest:!1,depthWrite:!1}),this.blurMat=new M({vertexShader:$,fragmentShader:Fe,uniforms:{tSource:{value:null},uDirection:{value:new P}},depthTest:!1,depthWrite:!1}),this.compositeMat=new M({vertexShader:$,fragmentShader:Me,uniforms:{tScene:{value:null},tBloom:{value:null},uStrength:{value:o.glow}},transparent:!0,depthTest:!1,depthWrite:!1}),this.quad=new k(new W(2,2),this.brightMat),this.quad.frustumCulled=!1,this.quadScene.add(this.quad);let s={colorSpace:oe};this.rtScene=new B(1,1,s),this.rtBlurA=new B(1,1,s),this.rtBlurB=new B(1,1,s),this.build(),this.onDown=()=>{let n=D(this.cfg);this.speedUpTarget=n.boostSpeed,this.fovTarget=n.boostFov},this.onUp=()=>{let n=D(this.cfg);this.speedUpTarget=0,this.fovTarget=n.fov},e.addEventListener("pointerdown",this.onDown),e.addEventListener("pointerleave",this.onUp),e.addEventListener("pointercancel",this.onUp),window.addEventListener("pointerup",this.onUp)}withDistortion(e){let t=this.distortion.glsl;return e.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace(G,t)},e}build(){let e=D(this.cfg);this.distortion=me(),this.uSpeedScale.value=e.speedScale,this.uLeftFade.value.set(0,1-e.fade),this.uRightFade.value.set(1,0+e.fade),this.roadUniforms=[],this.buildPlane(e,-1),this.buildPlane(e,1),this.buildCarLights(e,this.cfg.leftLights,60,80,this.uLeftFade).position.setX(-e.roadWidth/2),this.buildCarLights(e,this.cfg.rightLights,-120,-160,this.uRightFade).position.setX(e.roadWidth/2),this.buildSticks(e,-1),this.buildSticks(e,1)}add(e){return e.frustumCulled=!1,this.scene.add(e),this.meshes.push(e),e}buildCarLights(e,t,o,r,s){let n=new le(new m(0,0,0),new m(0,0,-1)),l=new he(n,40,1,8,!1),h=new j;h.index=l.index,h.attributes=l.attributes;let p=e.lightPairs;h.instanceCount=p*2;let u=e.roadWidth/e.lanes,R=(t&&t.length?t:a.leftLights).map(E=>new F(E)),d=[],S=[],w=[];for(let E=0;E<p;E++){let C=g(.05,.14),H=g(v*.05,v*.15),c=g(o,r),T=E%e.lanes,x=g(.3,.5)*u,J=T*u-e.roadWidth/2+u/2+g(-.2,.2)*u,ee=g(.05,1)+C*1.3,te=-g(0,v);d.push(J-x/2,ee,te),d.push(J+x/2,ee,te),S.push(C,H,c),S.push(C,H,c);let y=fe(R);w.push(y.r,y.g,y.b),w.push(y.r,y.g,y.b)}h.setAttribute("aOffset",new L(new Float32Array(d),3,!1)),h.setAttribute("aMetrics",new L(new Float32Array(S),3,!1)),h.setAttribute("aColor",new L(new Float32Array(w),3,!1));let I=this.withDistortion(new M({vertexShader:ve,fragmentShader:ge,transparent:!0,uniforms:Object.assign({uTime:this.uTime,uTravelLength:this.uTravelLength,uSpeedScale:this.uSpeedScale,uFade:s},this.fogUniforms,this.distortion.uniforms)}));return this.add(new k(h,I))}buildSticks(e,t){let o=new W(1,1),r=new j;r.index=o.index,r.attributes=o.attributes;let s=e.stickCount;r.instanceCount=s;let n=v/(s-1),l=new F(this.cfg.stickColor||a.stickColor),h=[],p=[],u=[];for(let d=0;d<s;d++)h.push((d-1)*n*2+n*Math.random()),p.push(l.r,l.g,l.b),u.push(g(.12,.5),g(1.3,1.7));r.setAttribute("aOffset",new L(new Float32Array(h),1,!1)),r.setAttribute("aColor",new L(new Float32Array(p),3,!1)),r.setAttribute("aMetrics",new L(new Float32Array(u),2,!1));let A=this.withDistortion(new M({vertexShader:pe,fragmentShader:Ee,side:V,uniforms:Object.assign({uTime:this.uTime,uTravelLength:this.uTravelLength,uSpeedScale:this.uSpeedScale},this.fogUniforms,this.distortion.uniforms)})),R=this.add(new k(r,A));return R.position.setX(t<0?-e.roadWidth:e.roadWidth+.5),R}buildPlane(e,t){let o=new W(e.roadWidth,v,20,100),r={uTravelLength:this.uTravelLength,uColor:{value:new F(this.cfg.roadColor)},uTime:this.uTime,uLanes:{value:e.lanes},uBrokenLinesColor:{value:new F(this.cfg.lineColor)},uShoulderLinesColor:{value:new F(this.cfg.lineColor)},uShoulderLinesWidthPercentage:{value:.05},uBrokenLinesLengthPercentage:{value:.5},uBrokenLinesWidthPercentage:{value:.1},uSpeedScale:this.uSpeedScale};this.roadUniforms.push(r);let s=this.withDistortion(new M({vertexShader:Te,fragmentShader:we,side:V,uniforms:Object.assign(r,this.fogUniforms,this.distortion.uniforms)})),n=new k(o,s);return n.rotation.x=-Math.PI/2,n.position.z=-v/2,n.position.x+=e.roadWidth/2*t,this.add(n)}teardown(){for(let e of this.meshes)this.scene.remove(e),e.geometry.dispose(),e.material.dispose();this.meshes=[]}start(){this.lastT=performance.now();let e=()=>{this.disposed||(this.step(),this.frameId=requestAnimationFrame(e))};this.frameId=requestAnimationFrame(e)}setSize(e,t){if(this.disposed)return;this.width=Math.max(1,e),this.height=Math.max(1,t),this.renderer.setSize(this.width,this.height,!1);let o=this.renderer.getPixelRatio(),r=Math.max(1,Math.floor(this.width*o)),s=Math.max(1,Math.floor(this.height*o));this.rtScene.setSize(r,s),this.rtBlurA.setSize(Math.max(1,r>>1),Math.max(1,s>>1)),this.rtBlurB.setSize(Math.max(1,r>>1),Math.max(1,s>>1)),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix()}updateConfig(e){if(this.disposed)return;let t=this.cfg;this.cfg=e;let o=D(e);if(e.roadWidth!==t.roadWidth||e.lanes!==t.lanes||e.traffic!==t.traffic||e.sticks!==t.sticks||e.stickColor!==t.stickColor||e.leftLights?.join(",")!==t.leftLights?.join(",")||e.rightLights?.join(",")!==t.rightLights?.join(","))this.teardown(),this.build();else{this.uSpeedScale.value=o.speedScale,this.uLeftFade.value.set(0,1-o.fade),this.uRightFade.value.set(1,0+o.fade);for(let s of this.roadUniforms)s.uColor.value.set(e.roadColor),s.uBrokenLinesColor.value.set(e.lineColor),s.uShoulderLinesColor.value.set(e.lineColor)}this.compositeMat.uniforms.uStrength.value=o.glow,e.fov!==t.fov&&this.speedUpTarget===0&&(this.fovTarget=o.fov,this.camera.fov=o.fov,this.camera.updateProjectionMatrix())}step(){let e=performance.now(),t=(e-this.lastT)/1e3;this.lastT=e,(!isFinite(t)||t<0)&&(t=0),t>.05&&(t=.05),this.elapsed+=t;let o=Math.exp(-(-60*Math.log2(1-.1))*t);this.speedUp+=ue(this.speedUp,this.speedUpTarget,o,1e-5),this.timeOffset+=this.speedUp*t;let r=this.elapsed+this.timeOffset;this.uTime.value=r;let s=!1,n=ue(this.camera.fov,this.fovTarget,o);if(n!==0&&(this.camera.fov+=n*t*6,s=!0),this.distortion.camera){let l=this.distortion.camera(.025,r);this.lookTarget.set(this.camera.position.x+l.x,this.camera.position.y+l.y,this.camera.position.z+l.z),this.camera.lookAt(this.lookTarget),s=!0}s&&this.camera.updateProjectionMatrix(),this.render()}render(){let e=this.renderer;if(e.setRenderTarget(this.rtScene),e.clear(),e.render(this.scene,this.camera),this.compositeMat.uniforms.uStrength.value>.001){this.quad.material=this.brightMat,this.brightMat.uniforms.tScene.value=this.rtScene.texture,e.setRenderTarget(this.rtBlurA),e.render(this.quadScene,this.quadCamera);let o=1.5/this.rtBlurA.width,r=1.5/this.rtBlurA.height;this.quad.material=this.blurMat,this.blurMat.uniforms.tSource.value=this.rtBlurA.texture,this.blurMat.uniforms.uDirection.value.set(o,0),e.setRenderTarget(this.rtBlurB),e.render(this.quadScene,this.quadCamera),this.blurMat.uniforms.tSource.value=this.rtBlurB.texture,this.blurMat.uniforms.uDirection.value.set(0,r),e.setRenderTarget(this.rtBlurA),e.render(this.quadScene,this.quadCamera)}this.quad.material=this.compositeMat,this.compositeMat.uniforms.tScene.value=this.rtScene.texture,this.compositeMat.uniforms.tBloom.value=this.rtBlurA.texture,e.setRenderTarget(null),e.clear(),e.render(this.quadScene,this.quadCamera)}dispose(){this.disposed=!0,cancelAnimationFrame(this.frameId),this.container.removeEventListener("pointerdown",this.onDown),this.container.removeEventListener("pointerleave",this.onUp),this.container.removeEventListener("pointercancel",this.onUp),window.removeEventListener("pointerup",this.onUp),this.teardown(),this.quad.geometry.dispose(),this.brightMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.rtScene.dispose(),this.rtBlurA.dispose(),this.rtBlurB.dispose(),this.renderer.dispose();let e=this.renderer.domElement;e.parentNode===this.container&&this.container.removeChild(e)}};function Le(i){let{leftLights:e=["#01A1FF","#0A7BD0","#01A1FF"],rightLights:t=["#DADAFA","#CFE9FF","#8FD4FF"],stickColor:o=a.stickColor,roadColor:r=a.roadColor,lineColor:s=a.lineColor,roadWidth:n=a.roadWidth,lanes:l=a.lanes,traffic:h=a.traffic,sticks:p=a.sticks,speed:u=a.speed,trailFade:A=a.trailFade,glow:R=a.glow,fov:d=a.fov,boostOn:S=a.boostOn,boost:w,style:I}=i,E=_(null),C=_(null),H=_(null);return H.current={leftLights:e,rightLights:t,stickColor:o,roadColor:r,lineColor:s,roadWidth:n,lanes:l,traffic:h,sticks:p,speed:u,trailFade:A,glow:R,fov:d,boostOn:S,boost:w},q(()=>{let c=E.current;if(!c)return;let T;try{T=new X(c,H.current)}catch{return}C.current=T,T.setSize(c.clientWidth,c.clientHeight),T.start();let x=new ResizeObserver(()=>{T.setSize(c.clientWidth,c.clientHeight)});return x.observe(c),()=>{x.disconnect(),T.dispose(),C.current=null}},[]),q(()=>{C.current?.updateConfig(H.current)},[e?.join?.(","),t?.join?.(","),o,r,s,n,l,h,p,u,A,R,d,S,w?.amount,w?.fov]),z("div",{ref:E,role:"img","aria-label":"A night highway seen from a moving car, streaked with head and tail lights",style:{position:"relative",width:"100%",height:"100%",minWidth:120,minHeight:120,overflow:"hidden",cursor:S?"pointer":"default",...I}})}de.displayName="Traffic Wave";var He={stickColor:"#DADAFA",roadColor:"#080808",lineColor:"#D3D3DE",lanes:4,roadWidth:20,traffic:20,sticks:20,speed:6,trailFade:10,glow:20,fov:160,boostOn:!0};function de(i){return z(Le,{...He,...i})}export{de as default};
