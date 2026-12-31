import{r as me,a as Pa,u as Sa,L as _t,M as Ca,X as Ta,A as Aa,P as za,b as Ra,R as Fa,V as Ga,c as _a,d as Ea,e as Na,f as Ia,C as ka,g as Oa,H as ja,h as Ua,i as Pt,N as Ba,j as Da}from"./vendor-BrwRRRRH.js";import{M as Y,O as La,B as re,F as vt,S as ye,U as Xt,V as Q,W as Lt,H as Vt,N as Va,C as Wa,a as ee,b as O,A as $,c as ot,R as Xa,d as Ha,e as Ya,L as qa,f as Qa,g as Za,h as la,i as $a,j as Ka,k as Ja,l as ea,m as ca,P as es,n as ta,o as ts,p as Tt,D as ct,q as f,r as Qe,G as Ce,s as xt,t as ua,u as da,v as ha,w as as,x as aa,y as mt,z as wt,E as St,I as Ht,J as fa,K as Kt,Q as Wt,T as rt,X as pa,Y as ma,Z as wa,_ as Yt,$ as oa,a0 as Et,a1 as Zt,a2 as ss}from"./three-BUbJy9BB.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function a(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(o){if(o.ep)return;o.ep=!0;const n=a(o);fetch(o.href,n)}})();var va={exports:{}},qt={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var os=me,ns=Symbol.for("react.element"),is=Symbol.for("react.fragment"),rs=Object.prototype.hasOwnProperty,ls=os.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,cs={key:!0,ref:!0,__self:!0,__source:!0};function ga(i,e,a){var s,o={},n=null,r=null;a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),e.ref!==void 0&&(r=e.ref);for(s in e)rs.call(e,s)&&!cs.hasOwnProperty(s)&&(o[s]=e[s]);if(i&&i.defaultProps)for(s in e=i.defaultProps,e)o[s]===void 0&&(o[s]=e[s]);return{$$typeof:ns,type:i,key:n,ref:r,props:o,_owner:ls.current}}qt.Fragment=is;qt.jsx=ga;qt.jsxs=ga;va.exports=qt;var d=va.exports,Jt={},na=Pa;Jt.createRoot=na.createRoot,Jt.hydrateRoot=na.hydrateRoot;const Nt="the whole world for my princess",lt=[{id:"envelope-rose",route:"/envelope-rose",title:"lil message for my baby",shortTitle:"lil message for my baby",duration:21,accent:"#e8c16d",secondaryAccent:"#e23a55"},{id:"new-year",route:"/new-year",title:"lil fireworks",shortTitle:"lil fireworks",duration:28,accent:"#ffd875",secondaryAccent:"#3da9ff"},{id:"bouquet",route:"/bouquet",title:"the best for the best",shortTitle:"the best for the best",duration:18,accent:"#e8a2b8",secondaryAccent:"#9fd08a"},{id:"heartbeat",route:"/heartbeat",title:"pulse of love",shortTitle:"pulse of love",duration:20,accent:"#ff3358",secondaryAccent:"#3ea6ff"},{id:"enchanted-rose",route:"/enchanted-rose",title:"flower for my one and only",shortTitle:"flower for my one and only",duration:24,accent:"#f0b865",secondaryAccent:"#d62848"}],us=i=>lt.find(e=>e.id===i)||lt[0],ds=i=>{const e=lt.findIndex(o=>o.id===i),a=lt[(e-1+lt.length)%lt.length],s=lt[(e+1)%lt.length];return{prev:a,next:s}};function hs(){const{pathname:i}=Sa(),[e,a]=me.useState(!1),s=i!=="/";return me.useEffect(()=>{a(!1)},[i]),me.useEffect(()=>{if(!e)return;const o=n=>{n.key==="Escape"&&a(!1)};return window.addEventListener("keydown",o),()=>window.removeEventListener("keydown",o)},[e]),d.jsxs(d.Fragment,{children:[d.jsxs("header",{className:`site-nav ${s?"is-experience":""}`,children:[d.jsxs(_t,{to:"/",className:"nav-brand","aria-label":Nt,children:[d.jsx("span",{className:"nav-brand-dot"}),d.jsx("span",{children:Nt})]}),d.jsx("nav",{className:"nav-links","aria-label":"Menu",children:lt.map(o=>d.jsx(_t,{to:o.route,className:`nav-link ${i===o.route?"is-active":""}`,children:o.shortTitle},o.id))}),d.jsx("button",{type:"button",className:"nav-menu-toggle",onClick:()=>a(!0),"aria-label":"Open menu",children:d.jsx(Ca,{size:18})})]}),d.jsxs("div",{className:`nav-drawer ${e?"is-open":""}`,"aria-hidden":!e,children:[d.jsx("button",{type:"button",className:"nav-drawer-close",onClick:()=>a(!1),"aria-label":"Close menu",children:d.jsx(Ta,{size:20})}),d.jsx(_t,{to:"/",className:`nav-drawer-link ${i==="/"?"is-active":""}`,children:d.jsx("span",{children:Nt})}),lt.map(o=>d.jsx(_t,{to:o.route,className:`nav-drawer-link ${i===o.route?"is-active":""}`,children:d.jsx("span",{children:o.title})},o.id))]})]})}function fs({exhibition:i}){return d.jsx(_t,{to:i.route,className:"gallery-card is-minimal",style:{"--card-accent":i.accent,"--card-glow":`${i.accent}38`},children:d.jsxs("div",{className:"gallery-card-minimal-inner",children:[d.jsx("span",{className:"gallery-card-dot","aria-hidden":"true"}),d.jsx("h2",{className:"gallery-card-title",children:i.title})]})})}function ps(){return d.jsxs("main",{className:"home-page",children:[d.jsx("div",{className:"home-ambient-bg","aria-hidden":"true"}),d.jsx("div",{className:"home-stars","aria-hidden":"true"}),d.jsxs("div",{className:"home-container",children:[d.jsxs("section",{className:"hero",children:[d.jsx("h1",{className:"hero-title",children:Nt}),d.jsx("div",{className:"hero-divider"})]}),d.jsx("section",{className:"gallery-grid","aria-label":Nt,children:lt.map(i=>d.jsx(fs,{exhibition:i},i.id))})]})]})}class ms{constructor(){this.ctx=null,this.masterGain=null,this.enabled=!1,this.activeNodes=[],this.intervalId=null,this.sceneId=null}ensureContext(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=0,this.masterGain.connect(this.ctx.destination)}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0}stopNodes(){this.intervalId&&(clearInterval(this.intervalId),this.intervalId=null);for(const e of this.activeNodes)try{typeof e.stop=="function"&&e.stop(),typeof e.disconnect=="function"&&e.disconnect()}catch{}this.activeNodes=[]}playBell(e,a=2.6,s=.06,o="sine"){if(!this.ctx||!this.enabled)return;const n=this.ctx.currentTime,r=this.ctx.createOscillator(),t=this.ctx.createGain();r.type=o,r.frequency.setValueAtTime(e,n),t.gain.setValueAtTime(1e-4,n),t.gain.exponentialRampToValueAtTime(s,n+.04),t.gain.exponentialRampToValueAtTime(1e-4,n+a),r.connect(t),t.connect(this.masterGain),r.start(n),r.stop(n+a+.05)}startScene(e){if(this.sceneId=e,!this.enabled||!this.ensureContext())return;this.stopNodes();const a=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(a),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),a),this.masterGain.gain.exponentialRampToValueAtTime(.32,a+.8);const s={"envelope-rose":{freqs:[130.81,196,261.63],notes:[523.25,659.25,783.99,987.77,1046.5],tempo:2400},"new-year":{freqs:[110,164.81,220],notes:[440,554.37,659.25,880,987.77],tempo:1850},bouquet:{freqs:[146.83,220,293.66],notes:[587.33,659.25,739.99,880,1174.66],tempo:2100},heartbeat:{freqs:[82.41,123.47,164.81],notes:[329.63,392,493.88,659.25],tempo:1150},"enchanted-rose":{freqs:[123.47,185,246.94],notes:[493.88,622.25,739.99,987.77,1244.51],tempo:2600}},o=s[e]||s["envelope-rose"];for(let r=0;r<o.freqs.length;r++){const t=this.ctx.createOscillator(),l=this.ctx.createBiquadFilter(),y=this.ctx.createGain();t.type=r===0?"sine":"triangle",t.frequency.value=o.freqs[r],l.type="lowpass",l.frequency.value=340+r*110,y.gain.value=r===0?.08:.032,t.connect(l),l.connect(y),y.connect(this.masterGain),t.start(),this.activeNodes.push(t,l,y)}let n=0;this.intervalId=setInterval(()=>{if(!(!this.enabled||!this.ctx)){if(e==="heartbeat")this.playBell(62,.28,.14,"sine"),setTimeout(()=>this.playBell(54,.34,.09,"sine"),210),n%2===0&&this.playBell(o.notes[n%o.notes.length],2.9,.035,"sine");else{const r=o.notes[(n*2+n%3)%o.notes.length];this.playBell(r,3,.045,"sine")}n++}},o.tempo)}toggle(e){if(this.enabled=!this.enabled,this.enabled)this.startScene(e||this.sceneId);else{if(this.ctx&&this.masterGain){const a=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(a),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),a),this.masterGain.gain.exponentialRampToValueAtTime(1e-4,a+.35)}setTimeout(()=>{this.enabled||this.stopNodes()},400)}return this.enabled}stop(){this.stopNodes()}}const Dt=new ms;function ia(i){const e=Math.max(0,Math.floor(i)),a=Math.floor(e/60),s=e%60;return`${a}:${s<10?"0":""}${s}`}function ws({isPlaying:i,currentTime:e,duration:a,soundEnabled:s,isFullscreen:o,accent:n,onPlay:r,onPause:t,onReplay:l,onSeek:y,onToggleSound:w,onToggleFullscreen:g,onBack:N}){const R=me.useRef(null),_=a>0?Math.min(100,Math.max(0,e/a*100)):0,A=x=>{const G=R.current;if(!G||!a)return;const M=G.getBoundingClientRect(),I=Math.max(0,Math.min(1,(x-M.left)/M.width));y(I*a)},U=x=>{var G,M;(M=(G=x.currentTarget).setPointerCapture)==null||M.call(G,x.pointerId),A(x.clientX)},W=x=>{x.buttons!==1&&x.pointerType!=="touch"||A(x.clientX)};return d.jsxs("div",{className:"controls-bar",style:{"--control-accent":n||"#fff0c2"},role:"region","aria-label":"Animation playback controls",children:[d.jsxs("div",{className:"controls-progress-wrap",children:[d.jsx("span",{className:"controls-time",children:ia(e)}),d.jsx("div",{ref:R,className:"controls-scrubber",onPointerDown:U,onPointerMove:W,role:"slider","aria-label":"Animation timeline","aria-valuemin":0,"aria-valuemax":Math.round(a),"aria-valuenow":Math.round(e),tabIndex:0,onKeyDown:x=>{x.key==="ArrowRight"&&y(Math.min(a,e+1.5)),x.key==="ArrowLeft"&&y(Math.max(0,e-1.5))},children:d.jsxs("div",{className:"controls-track",children:[d.jsx("div",{className:"controls-fill",style:{width:`${_}%`}}),d.jsx("div",{className:"controls-thumb",style:{left:`${_}%`}})]})}),d.jsx("span",{className:"controls-time is-end",children:ia(a)})]}),d.jsxs("div",{className:"controls-row",children:[d.jsx("div",{className:"controls-group",children:d.jsxs("button",{type:"button",className:"ctrl-btn",onClick:N,"aria-label":"Back to gallery",children:[d.jsx(Aa,{size:15}),d.jsx("span",{className:"ctrl-label-hide-sm",children:"Gallery"})]})}),d.jsxs("div",{className:"controls-group",children:[d.jsxs("button",{type:"button",className:`ctrl-btn is-primary ${i?"is-active":""}`,onClick:i?t:r,"aria-label":i?"Pause animation":"Play animation",children:[i?d.jsx(za,{size:15}):d.jsx(Ra,{size:15}),d.jsx("span",{children:i?"Pause":"Play"})]}),d.jsxs("button",{type:"button",className:"ctrl-btn",onClick:l,"aria-label":"Replay animation",children:[d.jsx(Fa,{size:15}),d.jsx("span",{className:"ctrl-label-hide-sm",children:"Replay"})]})]}),d.jsxs("div",{className:"controls-group",children:[d.jsx("button",{type:"button",className:`ctrl-btn is-icon-only ${s?"is-active":""}`,onClick:w,"aria-label":s?"Mute sound":"Enable ambient sound",title:s?"Mute sound":"Ambient sound",children:s?d.jsx(Ga,{size:15}):d.jsx(_a,{size:15})}),d.jsx("button",{type:"button",className:"ctrl-btn is-icon-only",onClick:g,"aria-label":o?"Exit fullscreen":"Enter fullscreen",title:o?"Exit fullscreen":"Fullscreen",children:o?d.jsx(Ea,{size:15}):d.jsx(Na,{size:15})})]})]})]})}function vs({visible:i,label:e="Preparing Exhibition"}){return d.jsxs("div",{className:`loading-screen ${i?"":"is-hidden"}`,"aria-hidden":!i,children:[d.jsx("div",{className:"loading-ring"}),d.jsx("p",{className:"loading-label",children:e})]})}function kt({exhibitionId:i,createController:e}){const a=us(i),{prev:s,next:o}=ds(i),n=Ia(),r=me.useRef(null),t=me.useRef(null),l=me.useRef(null),[y,w]=me.useState(!0),[g,N]=me.useState(null),[R,_]=me.useState(!0),[A,U]=me.useState(0),[W,x]=me.useState(Dt.enabled),[G,M]=me.useState(!1);me.useEffect(()=>{w(!0),N(null),U(0),_(!0);const E=t.current;if(!E)return;let te=null;try{te=e(E,{duration:a.duration,onTimeUpdate:be=>U(be),onPlayingChange:be=>_(be)}),l.current=te,Dt.startScene(i);const Z=setTimeout(()=>w(!1),320);return()=>{clearTimeout(Z),te&&typeof te.dispose=="function"&&te.dispose(),l.current=null,Dt.stop()}}catch(Z){console.error("WebGL initialization error:",Z),N("Unable to initialize WebGL."),w(!1);return}},[i,e,a.duration]),me.useEffect(()=>{const E=()=>M(!!document.fullscreenElement);return document.addEventListener("fullscreenchange",E),()=>document.removeEventListener("fullscreenchange",E)},[]);const I=me.useCallback(()=>{var E;(E=l.current)==null||E.play(),_(!0)},[]),k=me.useCallback(()=>{var E;(E=l.current)==null||E.pause(),_(!1)},[]),xe=me.useCallback(()=>{var E;(E=l.current)==null||E.replay(),_(!0),U(0)},[]),Te=me.useCallback(E=>{var te;(te=l.current)==null||te.seek(E),U(E)},[]),C=me.useCallback(()=>{const E=Dt.toggle(i);x(E)},[i]),le=me.useCallback(()=>{var te,Z;const E=r.current;document.fullscreenElement?(Z=document.exitFullscreen)==null||Z.call(document).catch(()=>{}):(te=E==null?void 0:E.requestFullscreen)==null||te.call(E).catch(()=>{})},[]);return d.jsxs("div",{ref:r,className:"experience-shell",children:[d.jsx("div",{ref:t,className:"experience-canvas-mount"}),d.jsx(vs,{visible:y,label:a.title}),g&&d.jsx("div",{className:"experience-webgl-error",children:d.jsx("p",{children:g})}),d.jsx("div",{className:"experience-hud",style:{"--phase-accent":a.accent},children:d.jsx("h1",{className:"experience-hud-title",children:a.title})}),d.jsx("button",{type:"button",className:"experience-nav-hint is-prev",onClick:()=>n(s.route),"aria-label":s.title,title:s.title,children:d.jsx(ka,{size:18})}),d.jsx("button",{type:"button",className:"experience-nav-hint is-next",onClick:()=>n(o.route),"aria-label":o.title,title:o.title,children:d.jsx(Oa,{size:18})}),d.jsx(ws,{isPlaying:R,currentTime:A,duration:a.duration,soundEnabled:W,isFullscreen:G,accent:a.accent,onPlay:I,onPause:k,onReplay:xe,onSeek:Te,onToggleSound:C,onToggleFullscreen:le,onBack:()=>n("/")})]})}const ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class zt{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const gs=new La(-1,1,1,-1,0,1);class ys extends re{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}const xs=new ys;class sa{constructor(e){this._mesh=new Y(xs,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gs)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class bs extends zt{constructor(e,a){super(),this.textureID=a!==void 0?a:"tDiffuse",e instanceof ye?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xt.clone(e.uniforms),this.material=new ye({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new sa(this.material)}render(e,a,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ra extends zt{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,s){const o=e.getContext(),n=e.state;n.buffers.color.setMask(!1),n.buffers.depth.setMask(!1),n.buffers.color.setLocked(!0),n.buffers.depth.setLocked(!0);let r,t;this.inverse?(r=0,t=1):(r=1,t=0),n.buffers.stencil.setTest(!0),n.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),n.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),n.buffers.stencil.setClear(t),n.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),n.buffers.color.setLocked(!1),n.buffers.depth.setLocked(!1),n.buffers.color.setMask(!0),n.buffers.depth.setMask(!0),n.buffers.stencil.setLocked(!1),n.buffers.stencil.setFunc(o.EQUAL,1,4294967295),n.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),n.buffers.stencil.setLocked(!0)}}class Ms extends zt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ps{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const s=e.getSize(new Q);this._width=s.width,this._height=s.height,a=new Lt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vt}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bs(ya),this.copyPass.material.blending=Va,this.clock=new Wa}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let s=!1;for(let o=0,n=this.passes.length;o<n;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),r.needsSwap){if(s){const t=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}ra!==void 0&&(r instanceof ra?s=!0:r instanceof Ms&&(s=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const s=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(s,o),this.renderTarget2.setSize(s,o);for(let n=0;n<this.passes.length;n++)this.passes[n].setSize(s,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ss extends zt{constructor(e,a,s=null,o=null,n=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=s,this.clearColor=o,this.clearAlpha=n,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ee}render(e,a,s){const o=e.autoClear;e.autoClear=!1;let n,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(n=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(n),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=o}}const Cs={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ee(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class At extends zt{constructor(e,a,s,o){super(),this.strength=a!==void 0?a:1,this.radius=s,this.threshold=o,this.resolution=e!==void 0?new Q(e.x,e.y):new Q(256,256),this.clearColor=new ee(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Lt(n,r,{type:Vt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){const N=new Lt(n,r,{type:Vt});N.texture.name="UnrealBloomPass.h"+g,N.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(N);const R=new Lt(n,r,{type:Vt});R.texture.name="UnrealBloomPass.v"+g,R.texture.generateMipmaps=!1,this.renderTargetsVertical.push(R),n=Math.round(n/2),r=Math.round(r/2)}const t=Cs;this.highPassUniforms=Xt.clone(t.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];n=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new Q(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;const y=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=y,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const w=ya;this.copyUniforms=Xt.clone(w.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:w.vertexShader,fragmentShader:w.fragmentShader,blending:$,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ee,this.oldClearAlpha=1,this.basic=new ot,this.fsQuad=new sa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,a){let s=Math.round(e/2),o=Math.round(a/2);this.renderTargetBright.setSize(s,o);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(s,o),this.renderTargetsVertical[n].setSize(s,o),this.separableBlurMaterials[n].uniforms.invSize.value=new Q(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2)}render(e,a,s,o,n){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),n&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let t=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=t.texture,this.separableBlurMaterials[l].uniforms.direction.value=At.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=At.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),t=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){const a=[];for(let s=0;s<e;s++)a.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new ye({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},gaussianCoefficients:{value:a}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new ye({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}At.BlurDirectionX=new Q(1,0);At.BlurDirectionY=new Q(0,1);const Ts={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class As extends zt{constructor(){super();const e=Ts;this.uniforms=Xt.clone(e.uniforms),this.material=new Xa({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new sa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ha.getTransfer(this._outputColorSpace)===Ya&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===la?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ka&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Le=(i,e=0,a=1)=>Math.max(e,Math.min(a,i)),F=(i,e,a)=>Le((i-e)/Math.max(1e-4,a-e),0,1),ne=i=>{const e=Le(i);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},Ie=i=>1-Math.pow(1-Le(i),3),It=i=>1-Math.pow(1-Le(i),4),zs=(i,e=1.70158)=>{const a=Le(i);return 1+(e+1)*Math.pow(a-1,3)+e*Math.pow(a-1,2)},Ot=i=>{let e=i%2147483647;return e<=0&&(e+=2147483646),()=>(e=e*16807%2147483647,(e-1)/2147483646)},Rs=()=>{const i=typeof window<"u"?window.innerWidth:1280,e=typeof navigator<"u"&&navigator.hardwareConcurrency||4,a=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1,s=i<768,o=s||e<=4;return{isMobile:s,isLowEnd:o,reducedMotion:a,particleScale:s?.55:o?.78:1,pixelRatio:Math.min(typeof window<"u"&&window.devicePixelRatio||1,s?1.5:2),bloomScale:s?.5:.75}},Fs=i=>{const e=(i%1+1)%1,a=Math.exp(-Math.pow((e-.14)/.055,2)),s=.62*Math.exp(-Math.pow((e-.34)/.068,2));return Le(a+s,0,1)};function Gs(i){i&&i.traverse(e=>{var a;if(e.geometry&&typeof e.geometry.dispose=="function"&&e.geometry.dispose(),e.material){const s=Array.isArray(e.material)?e.material:[e.material];for(const o of s){if(!o)continue;const n=["map","alphaMap","aoMap","bumpMap","displacementMap","emissiveMap","envMap","lightMap","metalnessMap","normalMap","roughnessMap"];for(const r of n)o[r]&&typeof o[r].dispose=="function"&&o[r].dispose();if(o.uniforms)for(const r of Object.keys(o.uniforms)){const t=(a=o.uniforms[r])==null?void 0:a.value;t&&t.isTexture&&typeof t.dispose=="function"&&t.dispose()}typeof o.dispose=="function"&&o.dispose()}}})}function _s(i,e){if(e&&(e.renderTarget1&&e.renderTarget1.dispose(),e.renderTarget2&&e.renderTarget2.dispose(),e.passes))for(const a of e.passes)a&&typeof a.dispose=="function"&&a.dispose();i&&(i.dispose(),i.domElement&&i.domElement.parentNode&&i.domElement.parentNode.removeChild(i.domElement))}function jt(i,e={}){const{background:a=0,fov:s=44,near:o=.1,far:n=160,bloomStrength:r=.65,bloomRadius:t=.55,bloomThreshold:l=.16,exposure:y=1.08,duration:w=20,loopAtEnd:g=!1,onTimeUpdate:N=()=>{},onPlayingChange:R=()=>{},buildScene:_}=e,A=Rs(),U=Math.max(1,i.clientWidth||window.innerWidth),W=Math.max(1,i.clientHeight||window.innerHeight),x=new Ja({antialias:!A.isMobile,alpha:!1,powerPreference:"high-performance"});x.setPixelRatio(A.pixelRatio),x.setSize(U,W),x.toneMapping=la,x.toneMappingExposure=y,x.outputColorSpace=ea,i.appendChild(x.domElement);const G=new ca;G.background=new ee(a);const M=new es(s,U/W,o,n);M.position.set(0,0,10);const I=new Ps(x),k=new Ss(G,M);I.addPass(k);const xe=new At(new Q(Math.round(U*A.bloomScale),Math.round(W*A.bloomScale)),r,t,l);I.addPass(xe);const Te=new As;I.addPass(Te);const C={dragging:!1,startX:0,startY:0,targetYaw:0,targetPitch:0,yaw:0,pitch:0,parallaxX:0,parallaxY:0},le=q=>{C.dragging=!0,C.startX=q.clientX,C.startY=q.clientY,C.baseYaw=C.targetYaw,C.basePitch=C.targetPitch},E=q=>{const he=q.clientX/Math.max(1,window.innerWidth)*2-1,T=q.clientY/Math.max(1,window.innerHeight)*2-1;if(C.parallaxX=he,C.parallaxY=T,C.dragging){const oe=(q.clientX-C.startX)/Math.max(200,window.innerWidth),Fe=(q.clientY-C.startY)/Math.max(200,window.innerHeight);C.targetYaw=Math.max(-1.45,Math.min(1.45,C.baseYaw+oe*2.4)),C.targetPitch=Math.max(-.55,Math.min(.65,C.basePitch+Fe*1.4))}},te=()=>{C.dragging=!1};x.domElement.addEventListener("pointerdown",le),window.addEventListener("pointermove",E),window.addEventListener("pointerup",te);const Z={scene:G,camera:M,renderer:x,composer:I,bloomPass:xe,profile:A,pointer:C,width:U,height:W,aspect:U/W},be=_(Z),Re=()=>{const q=Math.max(1,i.clientWidth||window.innerWidth),he=Math.max(1,i.clientHeight||window.innerHeight);Z.width=q,Z.height=he,Z.aspect=q/he,M.aspect=q/he,M.updateProjectionMatrix(),x.setSize(q,he),I.setSize(q,he),xe.setSize(Math.round(q*A.bloomScale),Math.round(he*A.bloomScale))};window.addEventListener("resize",Re);let fe=null,ce=performance.now(),B=A.reducedMotion?w*.85:0,Ae=0,se=!0,de=-1,ae=!1;const Ve=q=>{if(ae)return;fe=requestAnimationFrame(Ve);const he=Math.min(.05,Math.max(0,(q-ce)/1e3));ce=q,Ae+=he,se&&(B<w?B=Math.min(w,B+he):g&&(B=0)),C.yaw+=(C.targetYaw-C.yaw)*.06,C.pitch+=(C.targetPitch-C.pitch)*.06,typeof be=="function"&&be(B,Ae,he),I.render(),(Math.abs(B-de)>.08||B===w&&de!==w)&&(de=B,N(B))};return fe=requestAnimationFrame(Ve),{play(){B>=w&&(B=0),se=!0,R(!0)},pause(){se=!1,R(!1)},replay(){B=0,C.targetYaw=0,C.targetPitch=0,se=!0,de=-1,N(0),R(!0)},seek(q){B=Math.max(0,Math.min(w,q)),de=B,N(B)},dispose(){ae=!0,fe&&cancelAnimationFrame(fe),window.removeEventListener("resize",Re),x.domElement.removeEventListener("pointerdown",le),window.removeEventListener("pointermove",E),window.removeEventListener("pointerup",te),Gs(G),_s(x,I)}}}const et=`
  attribute float aSize;
  attribute float aPhase;
  attribute float aAlpha;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uGlobalOpacity;
  uniform float uTurbulence;
  uniform float uSizeScale;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vTwinkle;

  void main() {
    vec3 pos = position;

    float t = uTime * 0.85 + aPhase;
    pos.x += sin(t * 1.13 + pos.y * 1.7) * uTurbulence;
    pos.y += cos(t * 0.91 + pos.x * 1.4) * uTurbulence * 0.85;
    pos.z += sin(t * 0.77 + pos.x * 1.2) * uTurbulence * 0.75;

    float twinkle = 0.62 + 0.38 * sin(uTime * 2.8 + aPhase * 6.2831);
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(1.0, -mvPosition.z);
    gl_PointSize = aSize * uSizeScale * uPixelRatio * (180.0 / dist) * (0.85 + 0.25 * twinkle);
    gl_PointSize = clamp(gl_PointSize, 1.0, 56.0);

    vColor = aColor;
    vAlpha = aAlpha * uGlobalOpacity * twinkle;
    vTwinkle = twinkle;
  }
`,tt=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vTwinkle;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = exp(-d * d * 28.0);
    float halo = exp(-d * d * 7.0) * 0.55;
    float intensity = core + halo;

    vec3 col = vColor * (0.95 + core * 0.65);
    float alpha = intensity * vAlpha;
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(col, alpha);
  }
`,Es=`
  attribute vec3 aStart;
  attribute vec3 aTarget;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aPhase;
  attribute float aDelay;

  uniform float uTime;
  uniform float uProgress;
  uniform float uDisperse;
  uniform float uPixelRatio;
  uniform float uOpacity;
  uniform float uTurbulence;
  uniform float uSizeScale;

  varying vec3 vColor;
  varying float vAlpha;

  float easeOutCubic(float t) {
    return 1.0 - pow(1.0 - clamp(t, 0.0, 1.0), 3.0);
  }

  void main() {
    float localP = clamp((uProgress - aDelay * 0.45) / max(0.25, 1.0 - aDelay * 0.45), 0.0, 1.0);
    float eased = easeOutCubic(localP);

    vec3 pos = mix(aStart, aTarget, eased);

    // Subtle swirl during assembly
    float swirl = (1.0 - eased) * 1.4;
    float angle = swirl * (aPhase - 0.5) * 4.0;
    float cs = cos(angle);
    float sn = sin(angle);
    pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;

    // Gentle living shimmer
    float shimmer = sin(uTime * 1.7 + aPhase * 12.0);
    pos.x += sin(uTime * 0.9 + aPhase * 18.0 + pos.y * 2.0) * uTurbulence;
    pos.y += cos(uTime * 0.8 + aPhase * 14.0 + pos.x * 2.0) * uTurbulence;

    // Disperse upward like stardust
    if (uDisperse > 0.0) {
      float d = uDisperse * uDisperse;
      pos.y += d * (1.8 + fract(aPhase * 7.3) * 3.8);
      pos.x += sin(aPhase * 31.4 + uTime * 1.4) * d * 2.6;
      pos.z += cos(aPhase * 23.1 + uTime * 1.1) * d * 2.2;
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float twinkle = 0.72 + 0.28 * shimmer;
    float dist = max(1.0, -mvPos.z);
    gl_PointSize = aSize * uSizeScale * uPixelRatio * (190.0 / dist) * (0.9 + 0.2 * twinkle);
    gl_PointSize = clamp(gl_PointSize, 1.0, 48.0);

    vColor = aColor * (0.92 + 0.32 * twinkle);
    vAlpha = uOpacity * clamp(localP * 1.5, 0.0, 1.0) * (1.0 - uDisperse * 0.92) * twinkle;
  }
`,Ns=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float core = exp(-d * d * 32.0);
    float glow = exp(-d * d * 8.0) * 0.5;
    float a = (core + glow) * vAlpha;
    if (a < 0.005) discard;
    gl_FragColor = vec4(vColor + vec3(core * 0.25), a);
  }
`;function bt(i=128,e="#ffffff",a="rgba(255,255,255,0.45)"){const s=document.createElement("canvas");s.width=i,s.height=i;const o=s.getContext("2d"),n=i/2,r=o.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,e),r.addColorStop(.22,a),r.addColorStop(.55,"rgba(255,255,255,0.08)"),r.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=r,o.fillRect(0,0,i,i);const t=new ta(s);return t.needsUpdate=!0,t}function Is(){const i=document.createElement("canvas");i.width=1024,i.height=640;const e=i.getContext("2d"),a=e.createLinearGradient(0,0,0,640);a.addColorStop(0,"#180c12"),a.addColorStop(.5,"#12080d"),a.addColorStop(1,"#1a0c10"),e.fillStyle=a,e.fillRect(0,0,1024,640),e.strokeStyle="rgba(240, 200, 120, 0.55)",e.lineWidth=3,e.strokeRect(28,28,968,584),e.strokeStyle="rgba(240, 200, 120, 0.22)",e.lineWidth=1.5,e.strokeRect(42,42,940,556);const s=[[52,52],[972,52],[52,588],[972,588]];e.fillStyle="rgba(245, 212, 138, 0.72)";for(const[n,r]of s)e.beginPath(),e.arc(n,r,4,0,Math.PI*2),e.fill();e.textAlign="center",e.textBaseline="middle",e.shadowColor="rgba(255, 224, 160, 0.85)",e.shadowBlur=18,e.fillStyle="#fff5e0",e.font='italic 58px "Cormorant Garamond", Georgia, serif',e.fillText("for my princess Zahraa",512,245),e.font='italic 52px "Cormorant Garamond", Georgia, serif',e.fillStyle="#ffdca0",e.fillText("that I love so much",512,365),e.shadowBlur=10,e.strokeStyle="rgba(245, 200, 120, 0.5)",e.lineWidth=1.5,e.beginPath(),e.moveTo(392,468),e.lineTo(492,468),e.moveTo(532,468),e.lineTo(632,468),e.stroke(),e.fillStyle="#ff6b81",e.shadowColor="rgba(255, 70, 100, 0.9)",e.beginPath(),e.arc(512,468,5,0,Math.PI*2),e.fill();const o=new ta(i);return o.colorSpace=ea,o.needsUpdate=!0,o}function ks(i="Happy New Year",e="2027",a=4){const s=document.createElement("canvas");s.width=1400,s.height=560;const o=s.getContext("2d");o.fillStyle="#000000",o.fillRect(0,0,s.width,s.height),o.textAlign="center",o.textBaseline="middle",o.fillStyle="#ffffff",o.font='136px "Great Vibes", "Cormorant Garamond", Georgia, cursive',o.fillText(i,700,155),o.font='700 285px "Cormorant Garamond", Georgia, serif',o.fillText(e,700,385);const n=o.getImageData(0,0,s.width,s.height).data,r=[];for(let t=0;t<s.height;t+=a)for(let l=0;l<s.width;l+=a){const y=(t*s.width+l)*4,w=n[y];if(w>110){const g=t>235;r.push({x:(l-700)/118,y:(280-t)/118,isYear:g,alpha:w/255})}}return r}function Os(i){const e=new ts(i),a=new ca;a.background=new ee("#09060e");const s=[{pos:[6,8,5],scale:[4,6,1],color:"#ffe3b5",intensity:4.5},{pos:[-7,5,4],scale:[3,5,1],color:"#ffb5d8",intensity:3},{pos:[0,10,-4],scale:[8,2,1],color:"#d8b4ff",intensity:2.2},{pos:[0,-3,6],scale:[6,2,1],color:"#ff9b55",intensity:1.5}],o=new Tt(1,1);for(const r of s){const t=new ot({color:new ee(r.color).multiplyScalar(r.intensity),side:ct}),l=new Y(o,t);l.position.set(...r.pos),l.scale.set(...r.scale),l.lookAt(0,0,0),a.add(l)}const n=e.fromScene(a,.04);return e.dispose(),o.dispose(),a.traverse(r=>{r.material&&r.material.dispose()}),n.texture}function js(){const i=document.createElement("canvas");i.width=256,i.height=512;const e=i.getContext("2d");e.fillStyle="#070b18",e.fillRect(0,0,256,512);for(let s=14;s<500;s+=16)for(let o=10;o<246;o+=18){const n=Math.sin(o*12.9898+s*78.233)*43758.5453,r=n-Math.floor(n);if(r>.56){const t=r>.78;e.fillStyle=t?`rgba(255, 222, 150, ${.42+(r-.78)*2.1})`:`rgba(145, 190, 255, ${.28+(r-.56)*1.4})`,e.fillRect(o,s,8,8)}}const a=new ta(i);return a.colorSpace=ea,a.needsUpdate=!0,a}function Us(i,e={}){return jt(i,{background:0,fov:42,bloomStrength:.42,bloomRadius:.46,bloomThreshold:.32,exposure:1.04,duration:e.duration||21,onTimeUpdate:e.onTimeUpdate,onPlayingChange:e.onPlayingChange,buildScene(a){const{scene:s,camera:o,profile:n,pointer:r}=a,t=Ot(202612),l=n.particleScale,y=bt(128,"#ffffff","rgba(255,210,130,0.42)"),w=Math.round(420*l),g=new Float32Array(w*3),N=new Float32Array(w*3),R=new Float32Array(w),_=new Float32Array(w),A=new Float32Array(w);for(let c=0;c<w;c++){g[c*3]=(t()-.5)*18,g[c*3+1]=(t()-.5)*12,g[c*3+2]=-3-t()*8;const m=t()*.65;N[c*3]=1,N[c*3+1]=.86+(1-m)*.12,N[c*3+2]=.55+(1-m)*.4,R[c]=.16+t()*.34,_[c]=t()*6.2831,A[c]=.25+t()*.5}const U=new re;U.setAttribute("position",new f(g,3)),U.setAttribute("aColor",new f(N,3)),U.setAttribute("aSize",new f(R,1)),U.setAttribute("aPhase",new f(_,1)),U.setAttribute("aAlpha",new f(A,1));const W=new ye({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uPixelRatio:{value:n.pixelRatio},uGlobalOpacity:{value:.75},uTurbulence:{value:.08},uSizeScale:{value:1}}});s.add(new Qe(U,W));const x=new Ce;s.add(x);const G=5.4,M=3.35,I=G/2,k=M/2;function xe(c,m={}){const j=c.length,D=new Float32Array(j*3),V=new Float32Array(j*3),z=new Float32Array(j*3),h=new Float32Array(j),p=new Float32Array(j),S=new Float32Array(j),v=new Float32Array(j*3);for(let J=0;J<j;J++){const X=c[J],Se=m.spread??6.5,Xe=1.6+t()*Se,dt=t()*Math.PI*2,$e=Math.acos(2*t()-1);D[J*3]=X.sx??Xe*Math.sin($e)*Math.cos(dt),D[J*3+1]=X.sy??Xe*Math.sin($e)*Math.sin(dt)*.65,D[J*3+2]=X.sz??Xe*Math.cos($e)*.6,V[J*3]=X.x,V[J*3+1]=X.y,V[J*3+2]=X.z,v[J*3]=X.x,v[J*3+1]=X.y,v[J*3+2]=X.z,z[J*3]=X.r,z[J*3+1]=X.g,z[J*3+2]=X.b,h[J]=X.size??.16+t()*.16,p[J]=t(),S[J]=X.delay??t()}const L=new re;L.setAttribute("position",new f(v,3)),L.setAttribute("aStart",new f(D,3)),L.setAttribute("aTarget",new f(V,3)),L.setAttribute("aColor",new f(z,3)),L.setAttribute("aSize",new f(h,1)),L.setAttribute("aPhase",new f(p,1)),L.setAttribute("aDelay",new f(S,1));const H=new ye({vertexShader:Es,fragmentShader:Ns,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uProgress:{value:0},uDisperse:{value:0},uPixelRatio:{value:n.pixelRatio},uOpacity:{value:1},uTurbulence:{value:m.turbulence??.014},uSizeScale:{value:m.sizeScale??1}}});return new Qe(L,H)}const Te=[],C=Math.round(44*Math.sqrt(l)),le=Math.round(74*Math.sqrt(l));for(let c=0;c<=C;c++){const m=c/C,j=-k+m*M;for(let D=0;D<=le;D++){const V=D/le,z=-I+V*G,h=Math.abs(z)/I,p=(j+k)/M,S=p<h*.56,v=V<.025||V>.975||m<.035||m>.965,L=Math.abs(p-(1-h)*.52)<.024||Math.abs(p-h*.56)<.024;if(p>1-h*.52&&!v&&t()>.14)continue;let H=S?.62:.42;L&&(H=1.05),v&&(H=1.25),H*=.78+.22*Math.sin(c*1.65),Te.push({x:z+(t()-.5)*.025,y:j+(t()-.5)*.022,z:v?.04:L?.03:S?.015:-.02,r:Le(.95*H,0,1.3),g:Le(.76*H,0,1.05),b:Le(.38*H,0,.7),size:v?.24:L?.21:.14+t()*.06,delay:Math.hypot(z/I,j/k)*.55})}}const E=xe(Te,{turbulence:.01});x.add(E);const te=new Tt(G-.08,M-.08),Z=new ot({color:2492435,transparent:!0,opacity:0,side:ct}),be=new Y(te,Z);be.position.z=-.08,x.add(be);const Re=new xt({color:16242050,transparent:!0,opacity:0,blending:$}),fe=c=>{const m=new re().setFromPoints(c);return new St(m,Re)},ce=fe([new O(-I,-k,.05),new O(I,-k,.05),new O(I,k,.05),new O(-I,k,.05),new O(-I,-k,.05)]),B=.09,Ae=fe([new O(-I+B,-k+B,.05),new O(I-B,-k+B,.05),new O(I-B,k-B,.05),new O(-I+B,k-B,.05),new O(-I+B,-k+B,.05)]),se=new ua(new re().setFromPoints([new O(-I,-k,.05),new O(-.36,.02,.05),new O(I,-k,.05),new O(.36,.02,.05),new O(-.36,.02,.05),new O(.36,.02,.05)]),Re);x.add(ce,Ae,se);const de=new Ce;de.position.set(0,k,.06),x.add(de);const ae=new da;ae.moveTo(-I,0),ae.lineTo(I,0),ae.lineTo(0,-M*.56),ae.closePath();const Ve=new ha(ae),q=new ot({color:4132385,transparent:!0,opacity:0,side:ct}),he=new Y(Ve,q);he.position.z=-.01,de.add(he);const T=fe([new O(-I,0,.015),new O(0,-M*.56,.015),new O(I,0,.015)]);de.add(T);const oe=[],Fe=Math.round(28*Math.sqrt(l));for(let c=0;c<=Fe;c++){const m=c/Fe,j=I*(1-m),D=-m*M*.56,V=Math.max(2,Math.round(62*(1-m)*Math.sqrt(l)));for(let z=0;z<=V;z++){const h=V===0?.5:z/V,p=-j+h*j*2,S=h<.04||h>.96||m<.04,v=S?1.2:.65+.25*(1-m);oe.push({x:p,y:D,z:.012,r:.98*v,g:.78*v,b:.36*v,size:S?.22:.145,delay:m*.5})}}const _e=xe(oe,{turbulence:.008});de.add(_e);const ie=new Ce;ie.position.set(0,-.22,.12),x.add(ie);const we=new ot({color:10885422,transparent:!0,opacity:0}),Ge=new Y(new as(.36,36),we);ie.add(Ge);const ke=new ot({color:16737917,transparent:!0,opacity:0,blending:$}),ue=new Y(new aa(.32,.38,36),ke);ue.position.z=.01,ie.add(ue);const Ze=new mt({map:y,color:16726876,transparent:!0,opacity:0,blending:$}),pe=new wt(Ze);pe.scale.set(1.7,1.7,1),ie.add(pe);const He=Is(),Ye=new ot({map:He,transparent:!0,opacity:0,side:ct}),at=new Y(new Tt(4.2,2.6),Ye);at.position.set(0,0,-.02),x.add(at);const b=new Ce;b.position.set(0,-.25,0),s.add(b);const ve=[],ge=Math.round(140*l);for(let c=0;c<ge;c++){const m=c/ge,j=-3.1+m*3.15,D=Math.sin(m*2.4)*.14,V=t()*Math.PI*2,z=t()*.085;ve.push({x:D+Math.cos(V)*z,y:j,z:Math.sin(V)*z,r:.25+t()*.18,g:.68+t()*.28,b:.34+t()*.2,size:.18+t()*.08,delay:m*.65})}const je=(c,m,j=1)=>{const D=Math.round(160*l);for(let V=0;V<D;V++){const z=t(),h=(t()-.5)*2,p=Math.sin(z*Math.PI)*.52*j,S=m*(.08+z*1.45*j),v=c+z*.62*j+h*p*.55-z*z*.35,L=Math.sin(z*Math.PI)*.18+h*p*.14,H=Math.abs(h)<.14||Math.abs(h)>.85;ve.push({x:S,y:v,z:L,r:H?.38:.16,g:H?.88:.58+z*.22,b:H?.48:.26,size:H?.17:.13,delay:Le((c+3.1)/3.2+z*.22,0,1)})}};je(-1.65,-1,1),je(-1.18,1,.92);for(const[c,m]of[[-2.25,-1],[-1.9,1],[-.92,-1]])for(let j=0;j<10;j++){const D=j/10;ve.push({x:m*(.07+D*.2),y:c+D*.09,z:.02,r:.72,g:.28,b:.32,size:.12,delay:Le((c+3.1)/3.2,0,1)})}const Ue=xe(ve,{spread:.45,turbulence:.009,sizeScale:1.08});b.add(Ue);const We=[],Ee=[{petals:5,rad:.45,yOff:.42,tilt:.25,pts:380,rim:[1,.78,.82],body:[.95,.18,.28]},{petals:5,rad:.72,yOff:.36,tilt:.38,pts:480,rim:[1,.62,.72],body:[.9,.14,.26]},{petals:6,rad:1.02,yOff:.28,tilt:.52,pts:620,rim:[1,.55,.68],body:[.84,.1,.22]},{petals:6,rad:1.32,yOff:.18,tilt:.68,pts:720,rim:[1,.48,.62],body:[.76,.08,.2]},{petals:7,rad:1.62,yOff:.06,tilt:.82,pts:840,rim:[.98,.42,.56],body:[.68,.07,.18]},{petals:7,rad:1.88,yOff:-.06,tilt:.96,pts:920,rim:[.96,.38,.52],body:[.58,.06,.15]},{petals:8,rad:2.1,yOff:-.18,tilt:1.08,pts:960,rim:[.94,.35,.48],body:[.5,.05,.14]}],K=[];Ee.forEach((c,m)=>{const j=Math.round(c.pts*l);for(let V=0;V<j;V++){const z=t()*Math.PI*2,h=m*.68,p=1+.16*Math.cos(c.petals*(z+h)),S=Math.pow(t(),.46),v=c.rad*p*(.28+.72*S),L=v*Math.cos(z),H=v*Math.sin(z)*.78,J=Math.pow(S,1.55)*(.55-m*.05)+Math.sin(c.petals*(z+h))*.08,X=.78+c.yOff+J-m*.04,Se=.52,Xe=X*Math.cos(Se)-H*Math.sin(Se),dt=X*Math.sin(Se)+H*Math.cos(Se),$e=S>.87,st=$e?c.rim:c.body,Ke=$e?1.2:.45+.65*S;We.push({x:L,y:Xe,z:dt,r:st[0]*Ke,g:st[1]*Ke,b:st[2]*Ke,size:$e?.24:.15+t()*.08,delay:m*.12+t()*.15})}const D=[];for(let V=0;V<=72;V++){const z=V/72*Math.PI*2,h=m*.68,p=1+.16*Math.cos(c.petals*(z+h)),S=c.rad*p,v=S*Math.cos(z),L=S*Math.sin(z)*.78,H=.55-m*.05+Math.sin(c.petals*(z+h))*.08,J=.78+c.yOff+H-m*.04,X=.52;D.push(new O(v,J*Math.cos(X)-L*Math.sin(X),J*Math.sin(X)+L*Math.cos(X)))}K.push(D)});const Me=xe(We,{spread:2.2,turbulence:.014,sizeScale:1.06});b.add(Me);const Be=new xt({color:16739208,transparent:!0,opacity:0,blending:$});K.forEach(c=>{const m=new re().setFromPoints(c);b.add(new St(m,Be))});const Pe=new mt({map:y,color:16720970,transparent:!0,opacity:0,blending:$}),Ne=new wt(Pe);Ne.position.set(0,.72,-.8),Ne.scale.set(6.2,6.2,1),b.add(Ne);const ze=Math.round(140*l),Oe=new Float32Array(ze*3),De=new Float32Array(ze*3),Je=new Float32Array(ze),qe=new Float32Array(ze),ut=new Float32Array(ze);for(let c=0;c<ze;c++){Oe[c*3]=(t()-.5)*6.5,Oe[c*3+1]=-3+t()*6.8,Oe[c*3+2]=(t()-.5)*3.5;const m=t()>.55;De[c*3]=1,De[c*3+1]=m?.8:.25,De[c*3+2]=.38,Je[c]=.14+t()*.22,qe[c]=t()*6.2831,ut[c]=.4+t()*.55}const u=new re;u.setAttribute("position",new f(Oe,3)),u.setAttribute("aColor",new f(De,3)),u.setAttribute("aSize",new f(Je,1)),u.setAttribute("aPhase",new f(qe,1)),u.setAttribute("aAlpha",new f(ut,1));const P=new ye({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uPixelRatio:{value:n.pixelRatio},uGlobalOpacity:{value:0},uTurbulence:{value:.14},uSizeScale:{value:1}}});return b.add(new Qe(u,P)),(c,m)=>{W.uniforms.uTime.value=m;const j=Ie(F(c,.2,4.2)),D=ne(F(c,11.8,14.3)),V=j*(1-D);E.material.uniforms.uTime.value=m,E.material.uniforms.uProgress.value=j,E.material.uniforms.uDisperse.value=D,E.material.uniforms.uOpacity.value=1-D*.9,_e.material.uniforms.uTime.value=m,_e.material.uniforms.uProgress.value=j,_e.material.uniforms.uDisperse.value=D,_e.material.uniforms.uOpacity.value=1-D*.9;const z=ne(F(c,2.2,4.8))*(1-D);Re.opacity=z*.85,Z.opacity=ne(F(c,3,4.8))*(1-D)*.92,q.opacity=ne(F(c,5.5,7.6))*(1-D)*.94;const h=Ie(F(c,3.2,4.6)),p=ne(F(c,5.8,6.8)),S=h*(1-p),v=1+.08*Math.sin(m*4.2);we.opacity=S*.95,ke.opacity=S*.85,Ze.opacity=S*.72,ie.scale.setScalar(v*(.85+.15*h));const L=ne(F(c,6.4,9.2));de.rotation.x=-L*Math.PI*.93;const H=It(F(c,8.2,10.6)),J=ne(F(c,11.9,13.8));at.position.y=-.35+H*1.48,at.position.z=.015+H*.55,Ye.opacity=H*(1-J),at.scale.setScalar(.84+.16*H),x.position.y=Math.sin(m*.9)*.08-L*.52,x.rotation.y=r.yaw*.45+Math.sin(m*.45)*.06,x.rotation.x=r.pitch*.25+(1-V)*.05,x.visible=c<14.8;const X=Ie(F(c,13.3,16.5)),Se=Ie(F(c,14.6,18.8));b.visible=c>12.8,Ue.material.uniforms.uTime.value=m,Ue.material.uniforms.uProgress.value=X,Ue.material.uniforms.uOpacity.value=Le(X*1.25,0,1),Me.material.uniforms.uTime.value=m,Me.material.uniforms.uProgress.value=Se,Me.material.uniforms.uOpacity.value=Le(Se*.78,0,.82),Me.scale.setScalar(.76+.24*Se+Math.sin(m*1.35)*.015*Se),Be.opacity=ne(F(c,16.4,19.2))*.26,Pe.opacity=ne(F(c,15.2,18.5))*(.28+.05*Math.sin(m*1.6)),P.uniforms.uTime.value=m,P.uniforms.uGlobalOpacity.value=ne(F(c,15.8,19))*.85,b.rotation.y=r.yaw*.7+Math.sin(m*.38)*.14,b.rotation.x=r.pitch*.32,b.position.y=-.22+Math.sin(m*.75)*.07;const Xe=a.aspect<.85?11.4:a.aspect<1.2?9.6:8.4;o.position.set(r.parallaxX*.28,r.parallaxY*-.18+.15,Xe-Se*.65),o.lookAt(0,0,0)}}})}function Bs(){const i=me.useCallback((e,a)=>Us(e,a),[]);return d.jsx(kt,{exhibitionId:"envelope-rose",createController:i})}function Ds(i,e=6){const a=document.createElement("canvas");a.width=240,a.height=300;const s=a.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,240,300),s.fillStyle="#fff",s.font='700 240px "Cormorant Garamond", Georgia, serif',s.textAlign="center",s.textBaseline="middle",s.fillText(String(i),120,155);const o=s.getImageData(0,0,240,300).data,n=[];for(let r=0;r<300;r+=e)for(let t=0;t<240;t+=e)o[(r*240+t)*4]>120&&n.push({x:(t-120)/88,y:(150-r)/88});return n}function Ls(i,e={}){return jt(i,{background:132106,fov:46,bloomStrength:.48,bloomRadius:.48,bloomThreshold:.3,exposure:1.05,duration:e.duration||28,onTimeUpdate:e.onTimeUpdate,onPlayingChange:e.onPlayingChange,buildScene(a){const{scene:s,camera:o,profile:n,pointer:r}=a,t=Ot(20270101),l=n.particleScale,y=bt(128,"#fff7dc","rgba(255,205,110,0.42)"),w=bt(128,"#d9f6ff","rgba(40,165,255,0.45)"),g=new Ce;s.add(g);const N=js(),R=new ot({map:N,transparent:!0,opacity:.92}),_=new ot({color:528162,transparent:!0,opacity:.92}),A=-2.85;for(let u=0;u<32;u++){const P=-13.5+u*.88+(t()-.5)*.25,c=.58+t()*.55,m=.55+Math.pow(t(),1.4)*2.15,j=new Y(new Tt(c,m),u%3===0?_:R);j.position.set(P,A+m/2,-2.5-t()*1.4),g.add(j)}const U=new xt({color:16761448,transparent:!0,opacity:.72}),W=-4.2,x=new ua(new re().setFromPoints([new O(W-.36,A,-2.1),new O(W-.36,A+2.4,-2.1),new O(W+.36,A,-2.1),new O(W+.36,A+2.4,-2.1),new O(W-.36,A+2.4,-2.1),new O(W,A+3.15,-2.1),new O(W+.36,A+2.4,-2.1),new O(W,A+3.15,-2.1),new O(W-.22,A+1.85,-2.1),new O(W+.22,A+1.85,-2.1),new O(W-.22,A+2.15,-2.1),new O(W+.22,A+2.15,-2.1)]),U);g.add(x);const G=Math.round(280*l),M=new Float32Array(G*3),I=new Float32Array(G*3),k=new Float32Array(G),xe=new Float32Array(G),Te=new Float32Array(G);for(let u=0;u<G;u++){M[u*3]=(t()-.5)*18,M[u*3+1]=A-.1-t()*1.9,M[u*3+2]=-2;const P=t()>.42;I[u*3]=P?1:.42,I[u*3+1]=P?.78:.65,I[u*3+2]=P?.38:1,k[u]=.24+t()*.3,xe[u]=t()*6.28,Te[u]=.22+t()*.38}const C=new re;C.setAttribute("position",new f(M,3)),C.setAttribute("aColor",new f(I,3)),C.setAttribute("aSize",new f(k,1)),C.setAttribute("aPhase",new f(xe,1)),C.setAttribute("aAlpha",new f(Te,1));const le=new ye({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uPixelRatio:{value:n.pixelRatio},uGlobalOpacity:{value:.75},uTurbulence:{value:.06},uSizeScale:{value:1}}});g.add(new Qe(C,le));const E=Math.round(320*l),te=new Float32Array(E*3),Z=new Float32Array(E*3),be=new Float32Array(E),Re=new Float32Array(E),fe=new Float32Array(E);for(let u=0;u<E;u++)te[u*3]=(t()-.5)*26,te[u*3+1]=-2+t()*14,te[u*3+2]=-10-t()*8,Z[u*3]=.92,Z[u*3+1]=.93,Z[u*3+2]=1,be[u]=.16+t()*.28,Re[u]=t()*6.28,fe[u]=.25+t()*.55;const ce=new re;ce.setAttribute("position",new f(te,3)),ce.setAttribute("aColor",new f(Z,3)),ce.setAttribute("aSize",new f(be,1)),ce.setAttribute("aPhase",new f(Re,1)),ce.setAttribute("aAlpha",new f(fe,1));const B=new ye({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uPixelRatio:{value:n.pixelRatio},uGlobalOpacity:{value:.72},uTurbulence:{value:.02},uSizeScale:{value:1}}});s.add(new Qe(ce,B));const Ae=[3,2,1].map(u=>{const P=Ds(u,7),c=new Float32Array(P.length*3),m=new Float32Array(P.length*3),j=new Float32Array(P.length),D=new Float32Array(P.length),V=new Float32Array(P.length);P.forEach((S,v)=>{c[v*3]=S.x*1.15,c[v*3+1]=S.y*1.15+1,c[v*3+2]=0,m[v*3]=1,m[v*3+1]=.85,m[v*3+2]=.42,j[v]=.24+t()*.1,D[v]=t()*6.28,V[v]=.9});const z=new re;z.setAttribute("position",new f(c,3)),z.setAttribute("aColor",new f(m,3)),z.setAttribute("aSize",new f(j,1)),z.setAttribute("aPhase",new f(D,1)),z.setAttribute("aAlpha",new f(V,1));const h=new ye({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uPixelRatio:{value:n.pixelRatio},uGlobalOpacity:{value:0},uTurbulence:{value:.03},uSizeScale:{value:1}}}),p=new Qe(z,h);return s.add(p),p}),se=new mt({map:y,color:16770204,transparent:!0,opacity:0,blending:$}),de=new wt(se);de.scale.set(1.4,1.4,1),s.add(de);function ae(u){const{cx:P,cy:c,cz:m,rayCount:j,pointsPerRay:D,radius:V,startTime:z,life:h,rainbowCore:p=!1,tint:S=new ee("#ffd97a")}=u,v=Math.round(j*D*l),L=[],H=[],J=new Float32Array(v*3),X=new Float32Array(v*3),Se=new Float32Array(v),Xe=new Float32Array(v),dt=new Float32Array(v),$e=[new ee("#ff4f7a"),new ee("#47c4ff"),new ee("#5ef29b"),new ee("#ffd85c"),new ee("#c27aff"),new ee("#ff8a4d")];for(let ht=0;ht<Math.round(j*l);ht++){const ft=1-ht/Math.max(1,Math.round(j*l)-1)*2,pt=Math.sqrt(Math.max(0,1-ft*ft)),nt=ht*2.39996323,yt=Math.cos(nt)*pt,Qt=Math.sin(nt)*pt,Bt=ft,Rt=(.72+t()*.42)*V,it=p?$e[ht%$e.length]:S;for(let Mt=0;Mt<D;Mt++){const gt=ht*D+Mt;if(gt>=v)break;const Ct=Mt/D;L.push([yt,Bt,Qt,Ct]),H.push(Rt);const Ft=p&&Ct>.55?it:S;X[gt*3]=Ft.r,X[gt*3+1]=Ft.g,X[gt*3+2]=Ft.b,Se[gt]=(.14+(1-Ct)*.22)*(Mt===0?1.55:.85),Xe[gt]=t()*6.28,dt[gt]=1-Ct*.55}}const st=new re;st.setAttribute("position",new f(J,3)),st.setAttribute("aColor",new f(X,3)),st.setAttribute("aSize",new f(Se,1)),st.setAttribute("aPhase",new f(Xe,1)),st.setAttribute("aAlpha",new f(dt,1));const Ke=new ye({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uPixelRatio:{value:n.pixelRatio},uGlobalOpacity:{value:0},uTurbulence:{value:.02},uSizeScale:{value:1}}}),Ut=new Qe(st,Ke);return s.add(Ut),{update(ht,ft){const pt=ht-z;if(pt<0||pt>h){Ke.uniforms.uGlobalOpacity.value=0;return}const nt=pt/h,yt=It(Math.min(1,nt*1.45)),Qt=nt<.12?nt/.12:1-Math.pow((nt-.12)/.88,1.5),Bt=st.attributes.position,Rt=Bt.array;for(let it=0;it<L.length;it++){const[Mt,gt,Ct,Ft]=L[it],Gt=Math.max(0,yt-Ft*.24),Ma=Gt*Gt*1.25;Rt[it*3]=P+Mt*H[it]*Gt,Rt[it*3+1]=c+gt*H[it]*Gt-Ma,Rt[it*3+2]=m+Ct*H[it]*Gt*.72}Bt.needsUpdate=!0,Ke.uniforms.uTime.value=ft,Ke.uniforms.uGlobalOpacity.value=Le(Qt,0,1)}}}const Ve=[ae({cx:0,cy:1.15,cz:-.6,rayCount:150,pointsPerRay:12,radius:4.3,startTime:5.5,life:4.6,rainbowCore:!0,tint:new ee("#ffda82")}),ae({cx:-3.9,cy:1.9,cz:-1.4,rayCount:72,pointsPerRay:7,radius:2.3,startTime:6.7,life:3.4,tint:new ee("#ffd36e")}),ae({cx:3.8,cy:1.65,cz:-1.2,rayCount:72,pointsPerRay:7,radius:2.2,startTime:7.2,life:3.4,tint:new ee("#ff8ea8")}),ae({cx:-2.6,cy:.4,cz:-1.8,rayCount:64,pointsPerRay:6,radius:2,startTime:8.1,life:3.1,tint:new ee("#70d4ff")}),ae({cx:2.7,cy:2.25,cz:-1.6,rayCount:68,pointsPerRay:6,radius:2.15,startTime:8.6,life:3.1,tint:new ee("#ffe59c")}),ae({cx:-4.4,cy:.25,cz:-2.2,rayCount:62,pointsPerRay:6,radius:1.9,startTime:10.6,life:3.2,tint:new ee("#ffba70")}),ae({cx:4.3,cy:.5,cz:-2,rayCount:62,pointsPerRay:6,radius:1.95,startTime:11.1,life:3.2,tint:new ee("#ffe08c")}),ae({cx:.2,cy:2.4,cz:-1.5,rayCount:84,pointsPerRay:7,radius:2.55,startTime:12.1,life:3.5,rainbowCore:!0,tint:new ee("#ffe6a4")})],q=ks("Happy New Year","2027",n.isMobile?6:4),he=new Float32Array(q.length*3),T=new Float32Array(q.length*3),oe=new Float32Array(q.length),Fe=new Float32Array(q.length),_e=new Float32Array(q.length);q.forEach((u,P)=>{he[P*3]=u.x*.96,he[P*3+1]=u.y*.96+.95,he[P*3+2]=.2+(t()-.5)*.14,u.isYear?(T[P*3]=1,T[P*3+1]=.84+t()*.12,T[P*3+2]=.42+t()*.18,oe[P]=.21+t()*.08):(T[P*3]=1,T[P*3+1]=.94,T[P*3+2]=.82,oe[P]=.16+t()*.06),Fe[P]=t()*6.28,_e[P]=.92});const ie=new re;ie.setAttribute("position",new f(he,3)),ie.setAttribute("aColor",new f(T,3)),ie.setAttribute("aSize",new f(oe,1)),ie.setAttribute("aPhase",new f(Fe,1)),ie.setAttribute("aAlpha",new f(_e,1));const we=new ye({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uPixelRatio:{value:n.pixelRatio},uGlobalOpacity:{value:0},uTurbulence:{value:.022},uSizeScale:{value:1}}}),Ge=new Qe(ie,we);s.add(Ge);const ke=Math.round(78*l),ue=new Ce;s.add(ue);const Ze=[];for(let u=0;u<ke;u++){const P=(t()-.5)*14.5,c=1.8+t()*1.6,m=t()*2.2,j=1.2+t()*1.5,D=new re().setFromPoints([new O(0,0,0),new O(0,j,0)]),V=new xt({color:16765557,transparent:!0,opacity:0,blending:$}),z=new St(D,V);z.position.set(P,6,-.5+(t()-.5)*2);const h=new mt({map:y,color:16773312,transparent:!0,opacity:0,blending:$}),p=new wt(h);p.scale.set(.45,.45,1),z.add(p),ue.add(z),Ze.push({line:z,lMat:V,headMat:h,speed:c,delay:m,x:P})}const pe=new Ce;pe.position.set(0,-.1,0),s.add(pe);const He=new ot({color:2787583,transparent:!0,opacity:0,wireframe:!0,blending:$,depthWrite:!1}),Ye=[];for(let u=0;u<6;u++){const P=u/6*Math.PI*2,c=new Ht(1.55,22,18,0,Math.PI*.9,0,Math.PI*.62),m=new Y(c,He);m.rotation.y=P,m.rotation.z=.25,m.scale.set(.95,.62,.52),pe.add(m),Ye.push(m)}const at=new mt({map:w,color:4112127,transparent:!0,opacity:0,blending:$}),b=new wt(at);b.scale.set(4.8,3.6,1),pe.add(b);const ve=new xt({color:4569343,transparent:!0,opacity:0,blending:$}),ge=Math.round(92*l),je=new Float32Array(ge*3),Ue=new Float32Array(ge*3),We=new Float32Array(ge),Ee=new Float32Array(ge),K=new Float32Array(ge);for(let u=0;u<ge;u++){const P=u/ge*Math.PI*2+(t()-.5)*.2,c=u%2===0,m=.45+t()*1.15,j=1.6+t()*2.2,D=[];for(let p=0;p<=12;p++){const S=p/12,v=m+S*(j-m),L=c?S*(2.6+t()*1.3)-Math.pow(S,2)*.4:-S*(3.1+t()*1.2)+Math.sin(S*Math.PI)*.25;D.push(new O(Math.cos(P)*v,L,Math.sin(P)*v))}const V=new re().setFromPoints(D),z=new St(V,ve);pe.add(z);const h=D[D.length-1];je[u*3]=h.x,je[u*3+1]=h.y,je[u*3+2]=h.z,Ue[u*3]=.58,Ue[u*3+1]=.92,Ue[u*3+2]=1,We[u]=.24+t()*.22,Ee[u]=t()*6.28,K[u]=.92}const Me=new re;Me.setAttribute("position",new f(je,3)),Me.setAttribute("aColor",new f(Ue,3)),Me.setAttribute("aSize",new f(We,1)),Me.setAttribute("aPhase",new f(Ee,1)),Me.setAttribute("aAlpha",new f(K,1));const Be=new ye({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uPixelRatio:{value:n.pixelRatio},uGlobalOpacity:{value:0},uTurbulence:{value:.08},uSizeScale:{value:1}}});pe.add(new Qe(Me,Be));const Pe=Math.round(460*l),Ne=new Float32Array(Pe*3),ze=new Float32Array(Pe*3),Oe=new Float32Array(Pe),De=new Float32Array(Pe),Je=new Float32Array(Pe);for(let u=0;u<Pe;u++){const P=t()*Math.PI*2,c=3.2+t()*5.2;Ne[u*3]=Math.cos(P)*c,Ne[u*3+1]=(t()-.5)*7.8,Ne[u*3+2]=-2.2+(t()-.5)*5.2,ze[u*3]=.96,ze[u*3+1]=.14+t()*.18,ze[u*3+2]=.24+t()*.16,Oe[u]=.18+t()*.34,De[u]=t()*6.28,Je[u]=.45+t()*.5}const qe=new re;qe.setAttribute("position",new f(Ne,3)),qe.setAttribute("aColor",new f(ze,3)),qe.setAttribute("aSize",new f(Oe,1)),qe.setAttribute("aPhase",new f(De,1)),qe.setAttribute("aAlpha",new f(Je,1));const ut=new ye({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uPixelRatio:{value:n.pixelRatio},uGlobalOpacity:{value:0},uTurbulence:{value:.18},uSizeScale:{value:1}}});return pe.add(new Qe(qe,ut)),(u,P)=>{B.uniforms.uTime.value=P,le.uniforms.uTime.value=P;const c=1-ne(F(u,16.5,19.2));g.visible=c>.01,R.opacity=.92*c,_.opacity=.92*c,U.opacity=.72*c,le.uniforms.uGlobalOpacity.value=.75*c;const m=[[.15,1.45],[1.45,2.75],[2.75,4]];Ae.forEach((v,L)=>{const[H,J]=m[L],X=Ie(F(u,H,H+.35)),Se=ne(F(u,J-.35,J));v.material.uniforms.uTime.value=P,v.material.uniforms.uGlobalOpacity.value=X*(1-Se),v.scale.setScalar(.88+.16*X)});const j=F(u,3.85,5.5),D=u>=3.85&&u<=5.55;de.visible=D,D&&(de.position.set(0,-2.8+Ie(j)*3.95,-.5),se.opacity=Math.sin(j*Math.PI));for(const v of Ve)v.update(u,P);const V=Ie(F(u,8.8,10.6)),z=ne(F(u,14,15.8));we.uniforms.uTime.value=P,we.uniforms.uGlobalOpacity.value=V*(1-z),Ge.scale.setScalar(.92+.08*V);const h=ne(F(u,13.8,15.2))*(1-ne(F(u,17.6,19.4)));if(ue.visible=h>.01,ue.visible){const v=Math.max(0,u-13.6);for(const L of Ze){const H=(v*L.speed+L.delay)%9.5;L.line.position.y=4.6-H*.95,L.lMat.opacity=.62*h,L.headMat.opacity=.9*h}}const p=It(F(u,17.8,22));if(pe.visible=u>17.5,pe.visible){const v=1+.065*Math.sin(P*1.9);He.opacity=.28*p,at.opacity=.3*p*(.9+.1*Math.sin(P*2.1)),ve.opacity=.5*p,Be.uniforms.uTime.value=P,Be.uniforms.uGlobalOpacity.value=.92*p,ut.uniforms.uTime.value=P,ut.uniforms.uGlobalOpacity.value=.78*p,Ye.forEach((L,H)=>{L.scale.set(.92*v,.58*(1+.08*Math.sin(P*1.8+H*.5)),.52*v)}),pe.rotation.y=P*.14+r.yaw*.8,pe.rotation.x=.22+r.pitch*.32+Math.sin(P*.65)*.08,pe.position.y=Math.sin(P*.9)*.24,pe.scale.setScalar(.55+.45*p)}const S=a.aspect<.85?12.6:a.aspect<1.2?10.6:9.4;o.position.set(r.parallaxX*.35,r.parallaxY*-.18+.25,S-p*.55),o.lookAt(0,.2,0)}}})}function Vs(){const i=me.useCallback((e,a)=>Ls(e,a),[]);return d.jsx(kt,{exhibitionId:"new-year",createController:i})}const xa=`
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vec4 mvPos = viewMatrix * worldPos;
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,ba=`
  uniform vec3 uBaseColor;
  uniform vec3 uEdgeColor;
  uniform vec3 uDeepColor;
  uniform float uGlowIntensity;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uDigitalGrid;

  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec3 N = normalize(vNormalView);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(vViewDir);

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndv, 2.4);

    // Rich tulip/rose gradient from deep base to luminous upper rim
    vec3 col = mix(uDeepColor, uBaseColor, smoothstep(0.05, 0.62, vUv.y));
    col = mix(col, uEdgeColor, smoothstep(0.72, 1.0, vUv.y) * 0.72 + fresnel * 0.55);

    // Subtle soft key light
    vec3 L1 = normalize(vec3(0.45, 0.8, 0.65));
    float diff = max(0.0, dot(N, L1));
    col *= (0.48 + 0.65 * diff);

    // Delicate crystalline/ASCII-inspired luminous dot matrix sheen
    if (uDigitalGrid > 0.01) {
      vec2 grid = fract(vUv * 18.0) - 0.5;
      float dotMask = smoothstep(0.35, 0.08, length(grid));
      float shimmer = 0.5 + 0.5 * sin(uTime * 2.2 + vUv.y * 14.0 + vUv.x * 10.0);
      col += uEdgeColor * dotMask * shimmer * uDigitalGrid * 0.28;
    }

    col += uEdgeColor * fresnel * uGlowIntensity;

    gl_FragColor = vec4(col, uOpacity);
  }
`;function Ws(i=.38,e=.86,a=.24){const n=[],r=[],t=[];for(let y=0;y<=18;y++){const w=y/18,g=Math.sin(Math.pow(w,.72)*Math.PI)*(.95+.14*w),N=Math.sin(w*Math.PI*.96)*a-Math.pow(w,3)*.08,R=Math.pow(w,2.2)*.18;for(let _=0;_<=14;_++){const A=_/14,U=(A-.5)*2,W=U*(i*.5)*g,x=w*e,G=N+U*U*(.14*Math.sin(w*Math.PI))-R*(1-U*U*.4);n.push(W,x,G),r.push(A,w)}}for(let y=0;y<18;y++)for(let w=0;w<14;w++){const g=y*15+w,N=g+1,R=g+15,_=R+1;t.push(g,N,R,N,_,R)}const l=new re;return l.setAttribute("position",new vt(n,3)),l.setAttribute("uv",new vt(r,2)),l.setIndex(t),l.computeVertexNormals(),l}function Xs(i=2,e=.42){const o=[],n=[],r=[];for(let l=0;l<=18;l++){const y=l/18,w=Math.sin(Math.pow(y,.78)*Math.PI),g=Math.pow(y,1.8)*.42;for(let N=0;N<=8;N++){const R=N/8,_=(R-.5)*2,A=_*(e*.5)*w,U=y*i-Math.pow(y,2.4)*.25,W=g+_*_*.08*w;o.push(A,U,W),n.push(R,y)}}for(let l=0;l<18;l++)for(let y=0;y<8;y++){const w=l*9+y,g=w+1,N=w+9,R=N+1;r.push(w,g,N,g,R,N)}const t=new re;return t.setAttribute("position",new vt(o,3)),t.setAttribute("uv",new vt(n,2)),t.setIndex(r),t.computeVertexNormals(),t}function Hs(i,e={}){return jt(i,{background:0,fov:42,bloomStrength:.52,bloomRadius:.48,bloomThreshold:.22,exposure:1.15,duration:e.duration||18,onTimeUpdate:e.onTimeUpdate,onPlayingChange:e.onPlayingChange,buildScene(a){const{scene:s,camera:o,profile:n,pointer:r}=a,t=Ot(202603),l=n.particleScale,y=bt(128,"#fff6fa","rgba(255,195,220,0.34)");s.add(new fa(16183551,.72));const w=new Kt(16774368,1.55);w.position.set(4.5,7.5,6.2),s.add(w);const g=new Kt(13153535,.95);g.position.set(-5,3,-5),s.add(g);const N=new Wt(16758219,1.1,14);N.position.set(0,-1.8,3.2),s.add(N);const R=new mt({map:y,color:13208242,transparent:!0,opacity:0,blending:$}),_=new wt(R);_.position.set(0,.85,-2.2),_.scale.set(9.2,8.8,1),s.add(_);const A=Math.round(52*l),U=new Ce;s.add(U);const W=[];for(let b=0;b<A;b++){const ve=(t()-.5)*12,ge=-1.5+(t()-.5)*4,je=.55+t()*.9,Ue=new re().setFromPoints([new O(0,0,0),new O(0,je,0)]),We=new xt({color:14479103,transparent:!0,opacity:0,blending:$}),Ee=new St(Ue,We);Ee.position.set(ve,5,ge),U.add(Ee),W.push({line:Ee,mat:We,speed:2.4+t()*2.2,offset:t()*6})}const x=new Ce;x.position.set(0,-.3,0),s.add(x);const G=[{base:"#b07de8",edge:"#f0d8ff",deep:"#46226e"},{base:"#f0c44e",edge:"#fff2b8",deep:"#7a520c"},{base:"#e87ea6",edge:"#ffd6e6",deep:"#6e1e3e"},{base:"#ee9664",edge:"#ffe0c7",deep:"#7a3114"},{base:"#f6e7cb",edge:"#ffffff",deep:"#967b56"},{base:"#c48df0",edge:"#f4e0ff",deep:"#4d2875"},{base:"#df5c82",edge:"#ffc9d9",deep:"#5e142c"},{base:"#f4d36a",edge:"#fff6cc",deep:"#7d5b10"}],M=[{x:-1.65,y:2.15,z:-.75,tiltX:-.18,tiltZ:.42,pal:0,s:1.04},{x:-.82,y:2.52,z:-.85,tiltX:-.14,tiltZ:.22,pal:1,s:1.06},{x:0,y:2.66,z:-.9,tiltX:-.12,tiltZ:0,pal:2,s:1.08},{x:.84,y:2.5,z:-.82,tiltX:-.14,tiltZ:-.22,pal:3,s:1.05},{x:1.66,y:2.12,z:-.72,tiltX:-.2,tiltZ:-.44,pal:5,s:1.02},{x:-1.95,y:1.48,z:.05,tiltX:.08,tiltZ:.56,pal:2,s:.98},{x:-1.16,y:1.85,z:.14,tiltX:.1,tiltZ:.3,pal:3,s:1.02},{x:-.36,y:2.02,z:.18,tiltX:.08,tiltZ:.08,pal:4,s:1.05},{x:.42,y:1.98,z:.18,tiltX:.1,tiltZ:-.1,pal:7,s:1.04},{x:1.22,y:1.82,z:.12,tiltX:.08,tiltZ:-.32,pal:0,s:1.01},{x:1.96,y:1.45,z:.02,tiltX:.1,tiltZ:-.58,pal:1,s:.96},{x:-1.18,y:1.18,z:.72,tiltX:.24,tiltZ:.36,pal:4,s:.94},{x:-.38,y:1.32,z:.85,tiltX:.26,tiltZ:.12,pal:6,s:.98},{x:.44,y:1.3,z:.82,tiltX:.24,tiltZ:-.14,pal:2,s:.97},{x:1.22,y:1.14,z:.68,tiltX:.25,tiltZ:-.38,pal:5,s:.93}],I=Ws(.46,.88,.26),k=Xs(2.15,.44),xe=new rt({color:4164676,roughness:.56,metalness:.06}),Te=new rt({color:4955727,roughness:.48,metalness:.04,side:ct}),C=-.95,le=-2.55,E=[];M.forEach((b,ve)=>{const ge=G[b.pal%G.length],je=new pa([new O(b.x*.14,0,b.z*.14),new O(b.x*.16,C-le,b.z*.16),new O(b.x*.66,(C+b.y)*.5-.15-le,b.z*.62),new O(b.x,b.y-le,b.z)]),Ue=new ma(je,20,.042,7,!1),We=new Y(Ue,xe);We.position.y=le,x.add(We);const Ee=new Ce;Ee.position.set(b.x,b.y,b.z),Ee.rotation.set(b.tiltX,t()*Math.PI*2,b.tiltZ),Ee.scale.setScalar(b.s),x.add(Ee);const K=new ye({vertexShader:xa,fragmentShader:ba,side:ct,transparent:!0,uniforms:{uBaseColor:{value:new ee(ge.base)},uEdgeColor:{value:new ee(ge.edge)},uDeepColor:{value:new ee(ge.deep)},uGlowIntensity:{value:.36},uTime:{value:0},uOpacity:{value:0},uDigitalGrid:{value:.32}}}),Me=[];for(let Ne=0;Ne<6;Ne++){const ze=Ne>=3,Oe=Ne%3/3*Math.PI*2+(ze?Math.PI/3:0),De=new Ce;De.rotation.y=Oe;const Je=new Y(I,K);Je.position.z=ze?.12:.08,Je.scale.set(ze?1.04:.92,ze?.98:.94,1),De.add(Je),Ee.add(De),Me.push({pivot:De,isOuter:ze})}const Be=new Y(new Ht(.11,10,10),new ot({color:16770196}));Be.position.y=.24,Ee.add(Be);let Pe=null;(ve%2===0||ve>10)&&(Pe=new Y(k,Te),Pe.position.set(b.x*.22,C+.12,b.z*.22),Pe.rotation.set(b.tiltX*1.4,ve*1.1%(Math.PI*2),b.tiltZ*1.3),Pe.scale.setScalar(.85+t()*.3),x.add(Pe)),E.push({stemMesh:We,head:Ee,petals:Me,pMat:K,leaf:Pe,delay:ve/M.length*2.6,baseTiltX:b.tiltX,baseTiltZ:b.tiltZ,baseScale:b.s})});const te=new Ce;x.add(te);const Z=new wa({color:16051170,roughness:.72,metalness:.02,transparent:!0,opacity:0,side:ct,depthWrite:!1}),be=new Yt(2.35,.42,3.15,28,1,!0),Re=new Y(be,Z);Re.position.y=C+1.32,te.add(Re);const fe=new Yt(.42,.92,1.32,22,1,!0),ce=new Y(fe,Z);ce.position.y=C-.66,te.add(ce);const B=new da;B.moveTo(0,0),B.quadraticCurveTo(1.8,.8,2.55,2.95),B.quadraticCurveTo(.8,3.35,-.4,2.3),B.closePath();const Ae=new ha(B),se=new Y(Ae,Z);se.position.set(-.15,C-.1,-.95),se.rotation.set(.18,.25,.16);const de=new Y(Ae,Z);de.scale.x=-1,de.position.set(.15,C-.1,-.95),de.rotation.set(.18,-.25,-.16),te.add(se,de);const ae=new rt({color:14258086,emissive:3871264,emissiveIntensity:.35,roughness:.36,metalness:.12,transparent:!0,opacity:0}),Ve=new Ce;Ve.position.set(0,C,.44),x.add(Ve);const q=new Y(new oa(.45,.085,14,32),ae);q.rotation.x=Math.PI/2,q.position.set(0,0,-.44),Ve.add(q);const he=new oa(.28,.068,12,24),T=new Y(he,ae);T.position.set(-.34,.04,0),T.scale.set(1.25,.72,.65),T.rotation.z=.25;const oe=new Y(he,ae);oe.position.set(.34,.04,0),oe.scale.set(1.25,.72,.65),oe.rotation.z=-.25;const Fe=new Y(new Ht(.12,16,16),ae);Fe.scale.set(1.1,.9,.8);const _e=new Et(.13,.92,.025),ie=new Y(_e,ae);ie.position.set(-.22,-.46,.02),ie.rotation.z=-.26;const we=new Y(_e,ae);we.position.set(.22,-.46,.02),we.rotation.z=.28,Ve.add(T,oe,Fe,ie,we);const Ge=Math.round(240*l),ke=new Float32Array(Ge*3),ue=new Float32Array(Ge*3),Ze=new Float32Array(Ge),pe=new Float32Array(Ge),He=new Float32Array(Ge);for(let b=0;b<Ge;b++){ke[b*3]=(t()-.5)*8.5,ke[b*3+1]=-2.2+t()*6.8,ke[b*3+2]=(t()-.5)*5;const ve=t();ue[b*3]=1,ue[b*3+1]=ve>.5?.88:.78,ue[b*3+2]=ve>.5?.94:1,Ze[b]=.14+t()*.24,pe[b]=t()*6.28,He[b]=.45+t()*.5}const Ye=new re;Ye.setAttribute("position",new f(ke,3)),Ye.setAttribute("aColor",new f(ue,3)),Ye.setAttribute("aSize",new f(Ze,1)),Ye.setAttribute("aPhase",new f(pe,1)),Ye.setAttribute("aAlpha",new f(He,1));const at=new ye({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uPixelRatio:{value:n.pixelRatio},uGlobalOpacity:{value:.72},uTurbulence:{value:.16},uSizeScale:{value:1}}});return s.add(new Qe(Ye,at)),(b,ve)=>{at.uniforms.uTime.value=ve;const ge=ne(F(b,0,1.2))*(1-ne(F(b,4.8,7.6)));if(U.visible=ge>.01,U.visible)for(const K of W){const Me=(ve*K.speed+K.offset)%10;K.line.position.y=5.2-Me,K.mat.opacity=.45*ge}const je=Ie(F(b,4.9,7.6));Z.opacity=je*.42,te.scale.setScalar(.75+.25*je);const Ue=zs(F(b,5.8,7.8));ae.opacity=Le(Ue,0,1)*.94,Ve.scale.setScalar(Math.max(.001,Ue)),R.opacity=ne(F(b,6.2,11.5))*.36,E.forEach((K,Me)=>{const Be=Ie(F(b,1.6+K.delay*.55,5.2+K.delay*.65));if(K.stemMesh.scale.set(1,Math.max(.001,Be),1),K.stemMesh.visible=Be>.02,K.leaf){const Oe=Ie(F(b,3.4+K.delay*.5,6.4+K.delay*.5));K.leaf.scale.set(Oe,Oe,Oe),K.leaf.visible=Oe>.02}const Pe=Ie(F(b,5.6+K.delay*.85,7.8+K.delay*.85)),Ne=ne(F(b,7.2+K.delay*1.15,11.6+K.delay*1.05));K.pMat.uniforms.uTime.value=ve,K.pMat.uniforms.uOpacity.value=Le(Pe*1.15,0,1),K.head.scale.setScalar(Math.max(.001,K.baseScale*(.28+.72*Pe))),K.head.visible=Pe>.02;const ze=Math.sin(ve*1.1+Me*.75)*.028*Ne;K.head.rotation.z=K.baseTiltZ+ze,K.petals.forEach(({pivot:Oe,isOuter:De})=>{const Je=De?.42:.24,qe=De?.04:-.04;Oe.children[0].rotation.x=-(qe+(Je-qe)*Ne)-ze*.4})});const We=ne(F(b,9,14));x.position.y=-.35+Math.sin(ve*.85)*.12,x.rotation.y=ve*.16*We+r.yaw*1.15,x.rotation.x=.08+r.pitch*.35;const Ee=a.aspect<.85?11.6:a.aspect<1.2?9.6:8.5;o.position.set(r.parallaxX*.26,r.parallaxY*-.15+.45,Ee),o.lookAt(0,.25,0)}}})}function Ys(){const i=me.useCallback((e,a)=>Hs(e,a),[]);return d.jsx(kt,{exhibitionId:"bouquet",createController:i})}const qs=`
  attribute vec3 aColor;
  attribute vec3 aNormalDir;
  attribute float aSize;
  attribute float aPhase;
  attribute float aReveal;
  attribute float aIsVessel;

  uniform float uTime;
  uniform float uBeat;
  uniform float uRevealProgress;
  uniform float uVesselReveal;
  uniform float uPixelRatio;
  uniform float uSizeScale;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float threshold = mix(uRevealProgress, uVesselReveal, aIsVessel);
    float vis = smoothstep(aReveal - 0.12, aReveal + 0.08, threshold);

    vec3 pos = position;

    // Anatomical rhythmic expansion stronger on ventricles than upper vessels
    float pulseStrength = mix(0.085, 0.025, aIsVessel);
    pos += aNormalDir * (uBeat * pulseStrength * (0.65 + 0.35 * sin(aPhase * 6.2831)));

    // Gentle living shimmer
    float drift = mix(0.018, 0.032, aIsVessel);
    pos.x += sin(uTime * 1.4 + aPhase * 17.0 + pos.y * 2.1) * drift;
    pos.y += cos(uTime * 1.2 + aPhase * 13.0 + pos.x * 2.3) * drift;
    pos.z += sin(uTime * 1.1 + aPhase * 19.0) * drift * 0.8;

    // Particles fly gently in before settling
    pos += aNormalDir * (1.0 - vis) * 0.9;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float twinkle = 0.72 + 0.28 * sin(uTime * 3.1 + aPhase * 14.0);
    float dist = max(1.0, -mvPos.z);
    gl_PointSize = aSize * uSizeScale * uPixelRatio * (185.0 / dist) * (0.9 + uBeat * 0.22);
    gl_PointSize = clamp(gl_PointSize, 1.2, 42.0);

    vec3 boost = mix(vec3(1.0, 0.2, 0.28), vec3(0.25, 0.72, 1.0), aIsVessel);
    vColor = aColor * (0.92 + uBeat * 0.36 + 0.16 * twinkle) + boost * uBeat * 0.12;
    vAlpha = vis * (0.72 + 0.28 * twinkle);
  }
`,Qs=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Soft floral-glow dot with controlled additive accumulation so crimson/violet stay rich
    float core = exp(-d * d * 30.0);
    float halo = exp(-d * d * 9.0) * 0.28;
    float alpha = (core + halo) * vAlpha * 0.42;
    if (alpha < 0.008) discard;

    gl_FragColor = vec4(vColor, alpha);
  }
`;function Zs(i,e){const a=[{cx:-.28,cy:-.35,cz:-.05,rx:1.05,ry:1.38,rz:.92,tilt:-.34,weight:.32,type:"ventricle"},{cx:-.62,cy:-1.18,cz:.14,rx:.62,ry:.72,rz:.56,tilt:-.45,weight:.14,type:"apex"},{cx:.52,cy:-.25,cz:.22,rx:.95,ry:1.15,rz:.85,tilt:.22,weight:.24,type:"ventricle"},{cx:1.08,cy:.62,cz:.05,rx:.68,ry:.72,rz:.65,tilt:.18,weight:.12,type:"atrium"},{cx:-.92,cy:.78,cz:-.18,rx:.64,ry:.6,rz:.58,tilt:-.25,weight:.1,type:"atrium"},{cx:.05,cy:1.32,cz:-.05,rx:.54,ry:.56,rz:.48,tilt:.06,weight:.05,type:"vessel"},{cx:-.46,cy:1.12,cz:.25,rx:.4,ry:.48,rz:.38,tilt:-.38,weight:.03,type:"vessel"}],s=[];let o=0;for(const M of a)o+=M.weight,s.push(o);const n=new Float32Array(i*3),r=new Float32Array(i*3),t=new Float32Array(i*3),l=new Float32Array(i),y=new Float32Array(i),w=new Float32Array(i),g=new Float32Array(i),N=new ee("#d9112c"),R=new ee("#ff2b4a"),_=new ee("#6b081b"),A=new ee("#b6389c"),U=new ee("#7f4ad9"),W=new ee("#2ca3ff"),x=new ee("#7fe3ff"),G=new ee;for(let M=0;M<i;M++){const I=e()*o;let k=a[0];for(let se=0;se<a.length;se++)if(I<=s[se]){k=a[se];break}const xe=e()>.22?.8+e()*.26:Math.pow(e(),.45)*.85,Te=e()*Math.PI*2,C=2*e()-1,le=Math.sqrt(Math.max(0,1-C*C)),E=le*Math.cos(Te)*k.rx*xe,te=C*k.ry*xe,Z=le*Math.sin(Te)*k.rz*xe,be=Math.cos(k.tilt),Re=Math.sin(k.tilt),fe=k.cx+E*be-te*Re,ce=k.cy+E*Re+te*be,B=k.cz+Z;n[M*3]=fe,n[M*3+1]=ce,n[M*3+2]=B;const Ae=Math.max(.01,Math.hypot(fe,ce,B));if(r[M*3]=fe/Ae,r[M*3+1]=ce/Ae,r[M*3+2]=B/Ae,k.type==="vessel")G.copy(W).lerp(x,e()*.65),g[M]=1;else if(k.type==="atrium")e()>.6?G.copy(U).lerp(A,e()):G.copy(A).lerp(N,e()*.65),g[M]=ce>1.05?.6:.15;else{const se=Math.sin(fe*5.2+ce*4.5+B*3.8)*.5+.5;G.copy(_).lerp(N,.35+se*.55),e()>.72&&G.lerp(R,.65),ce>.35&&G.lerp(A,(ce-.35)*.45),g[M]=0}t[M*3]=G.r,t[M*3+1]=G.g,t[M*3+2]=G.b,l[M]=k.type==="vessel"?.13+e()*.13:.15+e()*.2,y[M]=e(),w[M]=k.type==="vessel"?e()*.45:Math.max(0,Math.min(1,(1.4-ce)/3.1+(e()-.5)*.18))}return{positions:n,normals:r,colors:t,sizes:l,phases:y,reveals:w,isVessel:g}}function $s(i,e={}){return jt(i,{background:0,fov:44,bloomStrength:.38,bloomRadius:.44,bloomThreshold:.34,exposure:1.02,duration:e.duration||20,onTimeUpdate:e.onTimeUpdate,onPlayingChange:e.onPlayingChange,buildScene(a){const{scene:s,camera:o,profile:n,pointer:r}=a,t=Ot(198407),l=n.particleScale,y=bt(128,"#e3f7ff","rgba(40,150,255,0.42)"),w=bt(128,"#ff9aa8","rgba(220,25,60,0.45)"),g=new Ce;g.position.set(0,-.35,0),s.add(g);const N=Math.round(9200*l),R=Zs(N,t),_=new re;_.setAttribute("position",new f(R.positions,3)),_.setAttribute("aNormalDir",new f(R.normals,3)),_.setAttribute("aColor",new f(R.colors,3)),_.setAttribute("aSize",new f(R.sizes,1)),_.setAttribute("aPhase",new f(R.phases,1)),_.setAttribute("aReveal",new f(R.reveals,1)),_.setAttribute("aIsVessel",new f(R.isVessel,1));const A=new ye({vertexShader:qs,fragmentShader:Qs,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uBeat:{value:0},uRevealProgress:{value:0},uVesselReveal:{value:0},uPixelRatio:{value:n.pixelRatio},uSizeScale:{value:1.05}}}),U=new Qe(_,A);g.add(U);const W=new mt({map:w,color:16719429,transparent:!0,opacity:0,blending:$}),x=new wt(W);x.position.set(0,-.1,-.4),x.scale.set(5.4,5.4,1),g.add(x);const G=new mt({map:y,color:4105983,transparent:!0,opacity:0,blending:$}),M=new wt(G);M.position.set(0,1.48,.05),M.scale.set(3.8,2.4,1),g.add(M);const I=new Ce;I.position.set(0,1.38,.05),g.add(I);const k=Math.round(96*l),xe=new xt({color:4570367,transparent:!0,opacity:0,blending:$}),Te=new Float32Array(k*3),C=new Float32Array(k*3),le=new Float32Array(k),E=new Float32Array(k),te=new Float32Array(k);for(let T=0;T<k;T++){const oe=T/k*Math.PI*2+(t()-.5)*.14,Fe=.24+t()*.26,_e=.72+t()*.85,ie=1.05+t()*.92,we=[];for(let Ze=0;Ze<=12;Ze++){const pe=Ze/12,He=Fe+(_e-Fe)*Math.pow(pe,1.18),Ye=pe*ie+Math.sin(pe*Math.PI)*.14;we.push(new O(Math.cos(oe)*He,Ye,Math.sin(oe)*He*.82))}const Ge=new re().setFromPoints(we),ke=new St(Ge,xe);I.add(ke);const ue=we[we.length-1];Te[T*3]=ue.x,Te[T*3+1]=ue.y,Te[T*3+2]=ue.z,C[T*3]=.76,C[T*3+1]=.95,C[T*3+2]=1,le[T]=.2+t()*.22,E[T]=t()*6.28,te[T]=.95}const Z=new re;Z.setAttribute("position",new f(Te,3)),Z.setAttribute("aColor",new f(C,3)),Z.setAttribute("aSize",new f(le,1)),Z.setAttribute("aPhase",new f(E,1)),Z.setAttribute("aAlpha",new f(te,1));const be=new ye({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uPixelRatio:{value:n.pixelRatio},uGlobalOpacity:{value:0},uTurbulence:{value:.04},uSizeScale:{value:1}}});I.add(new Qe(Z,be));const Re=new xt({color:16726872,transparent:!0,opacity:0,blending:$});for(let T=0;T<Math.round(28*l);T++){const oe=T%2===0?-1:1,Fe=oe*(.45+t()*.65),_e=(t()-.5)*.5,ie=[];for(let we=0;we<=10;we++){const Ge=we/10;ie.push(new O(Fe+oe*Ge*(.4+t()*.35),.75+Ge*(1.2+t()*.55),_e+Math.sin(Ge*3)*.1))}g.add(new St(new re().setFromPoints(ie),Re))}const fe=new ot({color:5687551,transparent:!0,opacity:0,blending:$}),ce=new Y(new aa(.18,.34,48),fe);ce.position.set(0,1.38,.2),g.add(ce);const B=Math.round(320*l),Ae=new Float32Array(B*3),se=new Float32Array(B*3),de=new Float32Array(B),ae=new Float32Array(B),Ve=new Float32Array(B);for(let T=0;T<B;T++){Ae[T*3]=(t()-.5)*11,Ae[T*3+1]=(t()-.5)*9,Ae[T*3+2]=(t()-.5)*6;const oe=Ae[T*3+1]>.65||t()>.65;se[T*3]=oe?.32:1,se[T*3+1]=oe?.78:.22,se[T*3+2]=oe?1:.34,de[T]=.14+t()*.26,ae[T]=t()*6.28,Ve[T]=.38+t()*.52}const q=new re;q.setAttribute("position",new f(Ae,3)),q.setAttribute("aColor",new f(se,3)),q.setAttribute("aSize",new f(de,1)),q.setAttribute("aPhase",new f(ae,1)),q.setAttribute("aAlpha",new f(Ve,1));const he=new ye({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uPixelRatio:{value:n.pixelRatio},uGlobalOpacity:{value:.7},uTurbulence:{value:.18},uSizeScale:{value:1}}});return s.add(new Qe(q,he)),(T,oe)=>{he.uniforms.uTime.value=oe,be.uniforms.uTime.value=oe,A.uniforms.uTime.value=oe;const Fe=Ie(F(T,.2,2.2)),_e=ne(F(T,2.4,4.8));fe.opacity=Fe*(1-_e)*.9,ce.scale.setScalar(.5+Fe*2.8);const ie=Ie(F(T,1.4,6.2)),we=ne(F(T,5.2,11.8)),Ge=ne(F(T,9.8,13)),ke=Fs(oe*.92)*Ge;A.uniforms.uVesselReveal.value=ie,A.uniforms.uRevealProgress.value=we,A.uniforms.uBeat.value=ke,xe.opacity=It(F(T,2,6))*(.68+ke*.2),be.uniforms.uGlobalOpacity.value=Ie(F(T,2.6,6.4))*.95,I.scale.setScalar(.35+.65*ie+ke*.045),Re.opacity=ne(F(T,8.2,12.2))*.36,W.opacity=we*(.18+ke*.14),G.opacity=ie*(.28+ke*.1);const ue=ne(F(T,2.8,7.6)),pe=3.2+((a.aspect<.85?10.2:a.aspect<1.2?8.6:7.4)-3.2)*ue,He=1.65-1.45*ue+r.parallaxY*-.18;g.rotation.y=oe*.18*ue+r.yaw*1.1,g.rotation.x=r.pitch*.35,g.position.y=-.35+Math.sin(oe*.9)*.08,o.position.set(r.parallaxX*.28,He,pe),o.lookAt(0,.22-.15*ue,0)}}})}function Ks(){const i=me.useCallback((e,a)=>$s(e,a),[]);return d.jsx(kt,{exhibitionId:"heartbeat",createController:i})}const Js=`
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vLocalPos = position;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,eo=`
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uRimColor;
  uniform vec3 uWarmColor;

  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying vec2 vUv;

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(vViewDir);
    float ndv = abs(dot(N, V));
    float fresnel = pow(1.0 - ndv, 2.7);
    float sharpRim = pow(1.0 - ndv, 5.2);

    // Subtle moving diagonal studio reflection streaks across blown glass
    float sweep1 = sin(vLocalPos.x * 3.1 - vLocalPos.y * 1.15 - uTime * 0.45);
    float highlight1 = smoothstep(0.955, 0.998, sweep1) * (1.0 - ndv * 0.72);

    float sweep2 = cos(vLocalPos.x * 4.5 + vLocalPos.z * 2.2 + 1.2);
    float highlight2 = smoothstep(0.975, 0.999, sweep2) * 0.32;

    // Warm candlelight tint on lower sides of the glass
    float candleSide = smoothstep(0.28, 0.96, abs(vLocalPos.x)) * (1.0 - smoothstep(-0.3, 1.5, vLocalPos.y));
    float bottomFrost = smoothstep(0.18, -0.05, vLocalPos.y) * 0.14;

    vec3 col = mix(uRimColor, vec3(1.0, 0.96, 1.0), sharpRim * 0.65);
    col += uWarmColor * candleSide * 0.42;
    col += vec3(1.0, 0.97, 0.92) * (highlight1 * 0.58 + highlight2 * 0.28);

    float alpha = (0.015 + fresnel * 0.22 + sharpRim * 0.34 + highlight1 * 0.16 + highlight2 * 0.08 + bottomFrost) * uOpacity;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.58));
  }
`,to=`
  uniform float uTime;
  uniform float uSeed;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float sway = pow(uv.y, 1.5);
    pos.x += sin(uTime * 8.2 + uSeed) * 0.022 * sway + sin(uTime * 15.7 + uSeed * 2.1) * 0.009 * sway;
    pos.z += cos(uTime * 6.8 + uSeed * 1.3) * 0.014 * sway;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,ao=`
  uniform float uTime;
  uniform float uIntensity;
  uniform float uSeed;
  varying vec2 vUv;

  void main() {
    vec2 p = vec2(vUv.x - 0.5, vUv.y);
    float width = mix(0.32, 0.02, pow(p.y, 0.92));
    float body = 1.0 - smoothstep(width * 0.35, width, abs(p.x));
    float vertical = smoothstep(0.0, 0.14, p.y) * (1.0 - smoothstep(0.75, 1.0, p.y));
    float flicker = 0.88 + 0.12 * sin(uTime * 18.0 + uSeed * 3.0);

    vec3 baseCol = mix(vec3(0.25, 0.45, 1.0), vec3(1.0, 0.55, 0.12), smoothstep(0.02, 0.25, p.y));
    vec3 tipCol = mix(baseCol, vec3(1.0, 0.95, 0.7), smoothstep(0.18, 0.58, p.y));
    vec3 col = tipCol * (1.5 + (1.0 - abs(p.x) / max(0.01, width)) * 0.8);

    float alpha = body * vertical * flicker * uIntensity;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function $t(i=.54,e=.62,a=.16){const n=[],r=[],t=[];for(let y=0;y<=16;y++){const w=y/16,g=Math.sin(Math.pow(w,.48)*Math.PI*.9)*(.92+.32*w),N=Math.sin(w*Math.PI)*.18,R=Math.pow(Math.max(0,w-.62)/.38,2)*a;for(let _=0;_<=14;_++){const A=_/14,U=(A-.5)*2,W=U*(i*.5)*g,x=w*e-Math.pow(U,2)*.06*w,G=-N+R+U*U*.14*Math.sin(w*Math.PI*.95);n.push(W,x,G),r.push(A,w)}}for(let y=0;y<16;y++)for(let w=0;w<14;w++){const g=y*15+w,N=g+1,R=g+15,_=R+1;t.push(g,N,R,N,_,R)}const l=new re;return l.setAttribute("position",new vt(n,3)),l.setAttribute("uv",new vt(r,2)),l.setIndex(t),l.computeVertexNormals(),l}function so(i=.85,e=.44){const o=[],n=[],r=[];for(let l=0;l<=16;l++){const y=l/16,w=1+.08*Math.sin(y*34),g=Math.sin(Math.pow(y,.72)*Math.PI)*w,N=Math.pow(y,1.8)*.18;for(let R=0;R<=10;R++){const _=R/10,A=(_-.5)*2,U=A*e*.5*g,W=y*i,x=-N+Math.abs(A)*.04*g;o.push(U,W,x),n.push(_,y)}}for(let l=0;l<16;l++)for(let y=0;y<10;y++){const w=l*11+y,g=w+1,N=w+11,R=N+1;r.push(w,g,N,g,R,N)}const t=new re;return t.setAttribute("position",new vt(o,3)),t.setAttribute("uv",new vt(n,2)),t.setIndex(r),t.computeVertexNormals(),t}function oo(i,e={}){return jt(i,{background:262664,fov:42,bloomStrength:.38,bloomRadius:.42,bloomThreshold:.36,exposure:1.06,duration:e.duration||24,onTimeUpdate:e.onTimeUpdate,onPlayingChange:e.onPlayingChange,buildScene(a){const{scene:s,camera:o,renderer:n,profile:r,pointer:t}=a,l=Ot(174005),y=r.particleScale,w=Os(n),g=bt(128,"#ffe7be","rgba(255,160,80,0.45)"),N=bt(128,"#f0c4ff","rgba(165,80,225,0.34)");s.add(new fa(2889262,.52));const R=new Kt(14268671,.55);R.position.set(0,8,4),s.add(R);const _=new Wt(16722256,0,8);_.position.set(0,1.55,1.6),s.add(_);const A=new Wt(16755268,0,9.5);A.position.set(-2.15,.72,.35);const U=new Wt(16755268,0,9.5);U.position.set(2.15,.72,.35),s.add(A,U);const W=new mt({map:N,color:12153062,transparent:!0,opacity:0,blending:$}),x=new wt(W);x.position.set(0,.9,-2.6),x.scale.set(9.2,8.2,1),s.add(x);const G=new Ce;G.position.set(0,-.95,0),s.add(G);const M=[];for(let h=0;h<Math.round(980*y);h++){const p=h%5,S=l()*Math.PI*2,v=(.35+p*.32)*(1+.16*Math.cos((p+4)*S));M.push([Math.cos(S)*v,Math.sin(S)*v+1.05,.65])}const I=new Float32Array(M.length*3),k=new Float32Array(M.length*3),xe=new Float32Array(M.length),Te=new Float32Array(M.length),C=new Float32Array(M.length);M.forEach(([h,p,S],v)=>{I[v*3]=h,I[v*3+1]=p,I[v*3+2]=S,k[v*3]=1,k[v*3+1]=.82,k[v*3+2]=.38,xe[v]=.18+l()*.12,Te[v]=l()*6.28,C[v]=.9});const le=new re;le.setAttribute("position",new f(I,3)),le.setAttribute("aColor",new f(k,3)),le.setAttribute("aSize",new f(xe,1)),le.setAttribute("aPhase",new f(Te,1)),le.setAttribute("aAlpha",new f(C,1));const E=new ye({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uPixelRatio:{value:r.pixelRatio},uGlobalOpacity:{value:0},uTurbulence:{value:.025},uSizeScale:{value:1}}}),te=new Qe(le,E);G.add(te);const Z=new Ce;Z.position.set(0,-.58,0),G.add(Z);const be=new rt({color:6033700,roughness:.68,metalness:.12,transparent:!0,opacity:0}),Re=new rt({color:14271126,roughness:.78,metalness:.06,transparent:!0,opacity:0}),fe=new rt({color:14923876,emissive:4532998,emissiveIntensity:.35,roughness:.32,metalness:.88,transparent:!0,opacity:0}),ce=new Y(new Et(6.6,.24,3.6),be),B=new Y(new Et(6.3,.32,3.35),Re);B.position.y=.22;const Ae=new Y(new Et(6.66,.06,3.66),fe);Ae.position.y=.06,Z.add(ce,B,Ae);const se=new Ce;se.position.set(0,.4,-1.78),Z.add(se);const de=new Y(new Et(6.58,.08,3.56),be);de.position.set(0,0,1.78),se.add(de);const ae=new Ce;ae.position.set(0,-.18,0),G.add(ae);const Ve=[new Q(0,0),new Q(1.75,0),new Q(1.75,.14),new Q(1.62,.24),new Q(1.52,.34),new Q(1.42,.38),new Q(0,.38)],q=new Y(new Zt(Ve,48),fe);ae.add(q);const he=new Ht(.042,10,10),T=24;for(let h=0;h<T;h++){const p=h/T*Math.PI*2,S=new Y(he,fe);S.position.set(Math.cos(p)*1.66,.18,Math.sin(p)*1.66),ae.add(S)}const oe=new rt({color:3869464,roughness:.92,metalness:.04,transparent:!0,opacity:0}),Fe=new Y(new Yt(1.36,1.38,.06,40),oe);Fe.position.y=.39,ae.add(Fe);const _e=new rt({color:16050904,roughness:.55,metalness:.02,transparent:!0,opacity:0}),ie=[],we=[],Ge=[new Q(0,0),new Q(.46,0),new Q(.4,.1),new Q(.18,.24),new Q(.12,.62),new Q(.2,.72),new Q(.11,.85),new Q(.26,.96),new Q(.28,1.04),new Q(0,1.04)],ke=new Zt(Ge,28);[-2.15,2.15].forEach((h,p)=>{const S=new Ce;S.position.set(h,-.18,.15),G.add(S);const v=new Y(ke,fe);S.add(v);const L=new Y(new Yt(.085,.1,.72,16),_e);L.position.y=1.38,S.add(L);const H=new ye({vertexShader:to,fragmentShader:ao,transparent:!0,depthWrite:!1,side:ct,blending:$,uniforms:{uTime:{value:0},uIntensity:{value:0},uSeed:{value:p*3.7+1.2}}});ie.push(H);const J=new Y(new Tt(.28,.56,6,10),H);J.position.y=1.98;const X=new Y(new Tt(.28,.56,6,10),H);X.position.y=1.98,X.rotation.y=Math.PI/2,S.add(J,X);const Se=new mt({map:g,color:16757583,transparent:!0,opacity:0,blending:$}),Xe=new wt(Se);Xe.position.set(0,1.98,0),Xe.scale.set(2.3,2.3,1),S.add(Xe),we.push(Se)});const ue=new Ce;ue.position.set(0,.22,0),G.add(ue);const Ze=new pa([new O(0,0,0),new O(.08,.72,.04),new O(-.06,1.5,-.02),new O(.02,2.28,.02)]),pe=new rt({color:3112250,roughness:.52,metalness:.06}),He=new Y(new ma(Ze,28,.055,8,!1),pe);ue.add(He);const Ye=new rt({color:3509570,roughness:.44,metalness:.05,side:ct}),at=so(.86,.46),ve=[{pos:[.05,.75,.04],rot:[.95,.35,-.85],s:.92},{pos:[.02,1.12,-.02],rot:[.85,-.5,.92],s:1},{pos:[-.04,1.48,.04],rot:[.92,.85,-.78],s:.84},{pos:[0,1.72,-.04],rot:[.82,-2.4,.72],s:.76}].map(h=>{const p=new Y(at,Ye);return p.position.set(...h.pos),p.rotation.set(...h.rot),p.scale.setScalar(h.s),ue.add(p),{mesh:p,baseScale:h.s}}),ge=new Ce;ge.position.set(.02,2.26,.02),ge.rotation.x=.22,ue.add(ge);const je=new ye({vertexShader:xa,fragmentShader:ba,side:ct,transparent:!0,uniforms:{uBaseColor:{value:new ee("#c40c2b")},uEdgeColor:{value:new ee("#ff4064")},uDeepColor:{value:new ee("#2d020b")},uGlowIntensity:{value:.28},uTime:{value:0},uOpacity:{value:0},uDigitalGrid:{value:0}}}),Ue=$t(.62,.72,.16),We=[],Ee=2.39996323,K=34;for(let h=0;h<K;h++){const p=h/(K-1),S=new Ce;S.rotation.y=h*Ee;const v=new Y(Ue,je);v.position.set(0,-.06+(1-p)*.12,.06+p*.3);const L=.42+p*.72;v.scale.set(L*1.05,L*(.98-p*.12),L),S.add(v),ge.add(S),We.push({mesh:v,f:p,targetOpen:.06+p*.72})}const Me=new rt({color:11013672,emissive:3867662,emissiveIntensity:.4,roughness:.55,side:ct,transparent:!0,opacity:0});[{x:-.58,z:.42,ry:.8},{x:.48,z:.55,ry:-.4},{x:.66,z:-.28,ry:2.1},{x:-.34,z:-.62,ry:1.4}].forEach(h=>{const p=new Y($t(.32,.36,.06),Me);p.position.set(h.x,.24,h.z),p.rotation.set(-Math.PI/2+.08,h.ry,.15),ue.add(p)});const Be=new Y($t(.34,.4,.12),Me);ue.add(Be);const Pe=new ot({color:16042349,transparent:!0,opacity:0,wireframe:!0}),Ne=new Y(new aa(.45,.72,24),Pe);Ne.rotation.x=-Math.PI/2,Ne.position.set(0,.055,1.78),se.add(Ne);const ze=[new Q(1.46,0),new Q(1.45,2.38),new Q(1.4,2.75),new Q(1.22,3.12),new Q(.88,3.44),new Q(.45,3.64),new Q(.14,3.7),new Q(.06,3.74),new Q(.21,3.88),new Q(.22,4.02),new Q(.12,4.14),new Q(0,4.17)],Oe=new Zt(ze,52),De=new wa({color:16777215,metalness:.05,roughness:.06,envMap:w,envMapIntensity:1.65,transparent:!0,opacity:0,depthWrite:!1,side:ss}),Je=new Y(Oe,De);Je.position.y=.2,G.add(Je);const qe=new ye({vertexShader:Js,fragmentShader:eo,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uOpacity:{value:0},uRimColor:{value:new ee("#c8d8ff")},uWarmColor:{value:new ee("#ffaa55")}}}),ut=new Y(Oe,qe);ut.position.y=.2,ut.scale.setScalar(1.004),G.add(ut);const u=Math.round(180*y),P=new Float32Array(u*3),c=new Float32Array(u*3),m=new Float32Array(u),j=new Float32Array(u),D=new Float32Array(u);for(let h=0;h<u;h++){const p=l()*Math.PI*2,S=l()*1.18;P[h*3]=Math.cos(p)*S,P[h*3+1]=.45+l()*2.9,P[h*3+2]=Math.sin(p)*S;const v=l()>.52;c[h*3]=1,c[h*3+1]=v?.72:.88,c[h*3+2]=v?.92:.56,m[h]=.1+l()*.18,j[h]=l()*6.28,D[h]=.4+l()*.55}const V=new re;V.setAttribute("position",new f(P,3)),V.setAttribute("aColor",new f(c,3)),V.setAttribute("aSize",new f(m,1)),V.setAttribute("aPhase",new f(j,1)),V.setAttribute("aAlpha",new f(D,1));const z=new ye({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:$,uniforms:{uTime:{value:0},uPixelRatio:{value:r.pixelRatio},uGlobalOpacity:{value:0},uTurbulence:{value:.12},uSizeScale:{value:1}}});return G.add(new Qe(V,z)),(h,p)=>{E.uniforms.uTime.value=p,z.uniforms.uTime.value=p,je.uniforms.uTime.value=p,qe.uniforms.uTime.value=p;const S=Ie(F(h,.2,2)),v=ne(F(h,2.6,4.4));E.uniforms.uGlobalOpacity.value=S*(1-v),te.rotation.z=p*.18;const L=Ie(F(h,2.2,4.6));be.opacity=L*.96,Re.opacity=L*.94;const H=ne(F(h,3.6,6.8));Pe.opacity=L*(1-H)*.72,se.rotation.x=-H*Math.PI*.98,se.visible=H<.98;const J=It(F(h,5.2,7.6));fe.opacity=J*.98,oe.opacity=J*.96,_e.opacity=J*.96,ae.scale.setScalar(.84+.16*J);const X=Ie(F(h,6.4,8.6)),Se=.88+.12*Math.sin(p*14.2)+.06*Math.sin(p*29),Xe=.88+.12*Math.sin(p*12.7+1.4)+.06*Math.sin(p*26);ie[0].uniforms.uTime.value=p,ie[0].uniforms.uIntensity.value=X,ie[1].uniforms.uTime.value=p,ie[1].uniforms.uIntensity.value=X,we[0].opacity=X*.56*Se,we[1].opacity=X*.56*Xe,A.intensity=X*6.4*Se,U.intensity=X*6.4*Xe;const dt=Ie(F(h,8.8,12));He.scale.set(1,Math.max(.001,dt),1),He.visible=dt>.02,ve.forEach(({mesh:ft,baseScale:pt},nt)=>{const yt=Ie(F(h,9.8+nt*.45,12.4+nt*.45));ft.scale.setScalar(Math.max(.001,pt*yt)),ft.visible=yt>.02});const $e=Ie(F(h,11.4,13.6)),st=ne(F(h,12.2,16.5));je.uniforms.uOpacity.value=Le($e*1.15,0,1),ge.scale.setScalar(Math.max(.001,.35+.65*$e)),ge.visible=$e>.02,_.intensity=$e*4.2,We.forEach(({mesh:ft,f:pt,targetOpen:nt})=>{const yt=ne(Le((st-(1-pt)*.25)/.75,0,1));ft.rotation.x=.08+yt*nt}),Me.opacity=ne(F(h,11.6,14.5))*.94;const Ke=(h-15.5)*.16%1;h>15.5?(Be.visible=!0,Be.position.set(.35+Math.sin(Ke*7.2)*.28,2.15-Ke*1.88,.3+Math.cos(Ke*5.8)*.22),Be.rotation.set(Ke*4.2,Ke*3.1,Math.sin(Ke*6)*.5)):Be.visible=!1;const Ut=ne(F(h,15.2,18.8));De.opacity=Ut*.11,qe.uniforms.uOpacity.value=Ut*.72,W.opacity=ne(F(h,13,18.8))*.28,z.uniforms.uGlobalOpacity.value=ne(F(h,14.5,19))*.88,G.rotation.y=t.yaw*1.05+Math.sin(p*.35)*.1,G.rotation.x=t.pitch*.28;const ht=a.aspect<.85?13.6:a.aspect<1.2?9.8:8.6;o.position.set(t.parallaxX*.26,t.parallaxY*-.15+1.05,ht),o.lookAt(0,.55,0)}}})}function no(){const i=me.useCallback((e,a)=>oo(e,a),[]);return d.jsx(kt,{exhibitionId:"enchanted-rose",createController:i})}function io(){return d.jsxs(ja,{children:[d.jsx(hs,{}),d.jsxs(Ua,{children:[d.jsx(Pt,{path:"/",element:d.jsx(ps,{})}),d.jsx(Pt,{path:"/envelope-rose",element:d.jsx(Bs,{})}),d.jsx(Pt,{path:"/new-year",element:d.jsx(Vs,{})}),d.jsx(Pt,{path:"/bouquet",element:d.jsx(Ys,{})}),d.jsx(Pt,{path:"/heartbeat",element:d.jsx(Ks,{})}),d.jsx(Pt,{path:"/enchanted-rose",element:d.jsx(no,{})}),d.jsx(Pt,{path:"*",element:d.jsx(Ba,{to:"/",replace:!0})})]})]})}Jt.createRoot(document.getElementById("root")).render(d.jsx(Da.StrictMode,{children:d.jsx(io,{})}));
