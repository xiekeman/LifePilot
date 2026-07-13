(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function e(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(o){if(o.ep)return;o.ep=!0;const l=e(o);fetch(o.href,l)}})();/**
* @vue/shared v3.5.39
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function m0(t){const a=Object.create(null);for(const e of t.split(","))a[e]=1;return e=>e in a}const P1={},ma=[],$t=()=>{},Wl=()=>!1,v2=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),f2=t=>t.startsWith("onUpdate:"),X1=Object.assign,y0=(t,a)=>{const e=t.indexOf(a);e>-1&&t.splice(e,1)},Tc=Object.prototype.hasOwnProperty,$1=(t,a)=>Tc.call(t,a),m1=Array.isArray,ya=t=>Za(t)==="[object Map]",Gl=t=>Za(t)==="[object Set]",F0=t=>Za(t)==="[object Date]",x1=t=>typeof t=="function",R1=t=>typeof t=="string",mt=t=>typeof t=="symbol",L1=t=>t!==null&&typeof t=="object",Kl=t=>(L1(t)||x1(t))&&x1(t.then)&&x1(t.catch),Xl=Object.prototype.toString,Za=t=>Xl.call(t),Pc=t=>Za(t).slice(8,-1),Jl=t=>Za(t)==="[object Object]",m2=t=>R1(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,$a=m0(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),y2=t=>{const a=Object.create(null);return e=>a[e]||(a[e]=t(e))},Dc=/-\w/g,ct=y2(t=>t.replace(Dc,a=>a.slice(1).toUpperCase())),Oc=/\B([A-Z])/g,Jt=y2(t=>t.replace(Oc,"-$1").toLowerCase()),g2=y2(t=>t.charAt(0).toUpperCase()+t.slice(1)),P2=y2(t=>t?`on${g2(t)}`:""),Vt=(t,a)=>!Object.is(t,a),t2=(t,...a)=>{for(let e=0;e<t.length;e++)t[e](...a)},Yl=(t,a,e,n=!1)=>{Object.defineProperty(t,a,{configurable:!0,enumerable:!1,writable:n,value:e})},g0=t=>{const a=parseFloat(t);return isNaN(a)?t:a},zc=t=>{const a=R1(t)?Number(t):NaN;return isNaN(a)?t:a};let q0;const x2=()=>q0||(q0=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function f1(t){if(m1(t)){const a={};for(let e=0;e<t.length;e++){const n=t[e],o=R1(n)?Bc(n):f1(n);if(o)for(const l in o)a[l]=o[l]}return a}else if(R1(t)||L1(t))return t}const Rc=/;(?![^(]*\))/g,Ic=/:([^]+)/,Ec=/\/\*[^]*?\*\//g;function Bc(t){const a={};return t.replace(Ec,"").split(Rc).forEach(e=>{if(e){const n=e.split(Ic);n.length>1&&(a[n[0].trim()]=n[1].trim())}}),a}function V1(t){let a="";if(R1(t))a=t;else if(m1(t))for(let e=0;e<t.length;e++){const n=V1(t[e]);n&&(a+=n+" ")}else if(L1(t))for(const e in t)t[e]&&(a+=e+" ");return a.trim()}const Fc="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",qc=m0(Fc);function Ql(t){return!!t||t===""}function Uc(t,a){if(t.length!==a.length)return!1;let e=!0;for(let n=0;e&&n<t.length;n++)e=x0(t[n],a[n]);return e}function x0(t,a){if(t===a)return!0;let e=F0(t),n=F0(a);if(e||n)return e&&n?t.getTime()===a.getTime():!1;if(e=mt(t),n=mt(a),e||n)return t===a;if(e=m1(t),n=m1(a),e||n)return e&&n?Uc(t,a):!1;if(e=L1(t),n=L1(a),e||n){if(!e||!n)return!1;const o=Object.keys(t).length,l=Object.keys(a).length;if(o!==l)return!1;for(const i in t){const c=t.hasOwnProperty(i),h=a.hasOwnProperty(i);if(c&&!h||!c&&h||!x0(t[i],a[i]))return!1}}return String(t)===String(a)}const ti=t=>!!(t&&t.__v_isRef===!0),H=t=>R1(t)?t:t==null?"":m1(t)||L1(t)&&(t.toString===Xl||!x1(t.toString))?ti(t)?H(t.value):JSON.stringify(t,ai,2):String(t),ai=(t,a)=>ti(a)?ai(t,a.value):ya(a)?{[`Map(${a.size})`]:[...a.entries()].reduce((e,[n,o],l)=>(e[D2(n,l)+" =>"]=o,e),{})}:Gl(a)?{[`Set(${a.size})`]:[...a.values()].map(e=>D2(e))}:mt(a)?D2(a):L1(a)&&!m1(a)&&!Jl(a)?String(a):a,D2=(t,a="")=>{var e;return mt(t)?`Symbol(${(e=t.description)!=null?e:a})`:t};/**
* @vue/reactivity v3.5.39
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let G1;class ei{constructor(a=!1){this.detached=a,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!a&&G1&&(G1.active?(this.parent=G1,this.index=(G1.scopes||(G1.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let a,e;if(this.scopes)for(a=0,e=this.scopes.length;a<e;a++)this.scopes[a].pause();for(a=0,e=this.effects.length;a<e;a++)this.effects[a].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let a,e;if(this.scopes)for(a=0,e=this.scopes.length;a<e;a++)this.scopes[a].resume();for(a=0,e=this.effects.length;a<e;a++)this.effects[a].resume()}}run(a){if(this._active){const e=G1;try{return G1=this,a()}finally{G1=e}}}on(){++this._on===1&&(this.prevScope=G1,G1=this)}off(){if(this._on>0&&--this._on===0){if(G1===this)G1=this.prevScope;else{let a=G1;for(;a;){if(a.prevScope===this){a.prevScope=this.prevScope;break}a=a.prevScope}}this.prevScope=void 0}}stop(a){if(this._active){this._active=!1;let e,n;for(e=0,n=this.effects.length;e<n;e++)this.effects[e].stop();for(this.effects.length=0,e=0,n=this.cleanups.length;e<n;e++)this.cleanups[e]();if(this.cleanups.length=0,this.scopes){for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!a){const o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}}function si(t){return new ei(t)}function ni(){return G1}function Nc(t,a=!1){G1&&G1.cleanups.push(t)}let O1;const O2=new WeakSet;class oi{constructor(a){this.fn=a,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,G1&&(G1.active?G1.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,O2.has(this)&&(O2.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||ii(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,U0(this),ci(this);const a=O1,e=gt;O1=this,gt=!0;try{return this.fn()}finally{hi(this),O1=a,gt=e,this.flags&=-3}}stop(){if(this.flags&1){for(let a=this.deps;a;a=a.nextDep)w0(a);this.deps=this.depsTail=void 0,U0(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?O2.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){s0(this)&&this.run()}get dirty(){return s0(this)}}let li=0,La,Ta;function ii(t,a=!1){if(t.flags|=8,a){t.next=Ta,Ta=t;return}t.next=La,La=t}function b0(){li++}function k0(){if(--li>0)return;if(Ta){let a=Ta;for(Ta=void 0;a;){const e=a.next;a.next=void 0,a.flags&=-9,a=e}}let t;for(;La;){let a=La;for(La=void 0;a;){const e=a.next;if(a.next=void 0,a.flags&=-9,a.flags&1)try{a.trigger()}catch(n){t||(t=n)}a=e}}if(t)throw t}function ci(t){for(let a=t.deps;a;a=a.nextDep)a.version=-1,a.prevActiveLink=a.dep.activeLink,a.dep.activeLink=a}function hi(t){let a,e=t.depsTail,n=e;for(;n;){const o=n.prevDep;n.version===-1?(n===e&&(e=o),w0(n),Zc(n)):a=n,n.dep.activeLink=n.prevActiveLink,n.prevActiveLink=void 0,n=o}t.deps=a,t.depsTail=e}function s0(t){for(let a=t.deps;a;a=a.nextDep)if(a.dep.version!==a.version||a.dep.computed&&(ri(a.dep.computed)||a.dep.version!==a.version))return!0;return!!t._dirty}function ri(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Ea)||(t.globalVersion=Ea,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!s0(t))))return;t.flags|=2;const a=t.dep,e=O1,n=gt;O1=t,gt=!0;try{ci(t);const o=t.fn(t._value);(a.version===0||Vt(o,t._value))&&(t.flags|=128,t._value=o,a.version++)}catch(o){throw a.version++,o}finally{O1=e,gt=n,hi(t),t.flags&=-3}}function w0(t,a=!1){const{dep:e,prevSub:n,nextSub:o}=t;if(n&&(n.nextSub=o,t.prevSub=void 0),o&&(o.prevSub=n,t.nextSub=void 0),e.subs===t&&(e.subs=n,!n&&e.computed)){e.computed.flags&=-5;for(let l=e.computed.deps;l;l=l.nextDep)w0(l,!0)}!a&&!--e.sc&&e.map&&e.map.delete(e.key)}function Zc(t){const{prevDep:a,nextDep:e}=t;a&&(a.nextDep=e,t.prevDep=void 0),e&&(e.prevDep=a,t.nextDep=void 0)}let gt=!0;const di=[];function Tt(){di.push(gt),gt=!1}function Pt(){const t=di.pop();gt=t===void 0?!0:t}function U0(t){const{cleanup:a}=t;if(t.cleanup=void 0,a){const e=O1;O1=void 0;try{a()}finally{O1=e}}}let Ea=0,jc=class{constructor(a,e){this.sub=a,this.dep=e,this.version=e.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}};class A0{constructor(a){this.computed=a,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(a){if(!O1||!gt||O1===this.computed)return;let e=this.activeLink;if(e===void 0||e.sub!==O1)e=this.activeLink=new jc(O1,this),O1.deps?(e.prevDep=O1.depsTail,O1.depsTail.nextDep=e,O1.depsTail=e):O1.deps=O1.depsTail=e,pi(e);else if(e.version===-1&&(e.version=this.version,e.nextDep)){const n=e.nextDep;n.prevDep=e.prevDep,e.prevDep&&(e.prevDep.nextDep=n),e.prevDep=O1.depsTail,e.nextDep=void 0,O1.depsTail.nextDep=e,O1.depsTail=e,O1.deps===e&&(O1.deps=n)}return e}trigger(a){this.version++,Ea++,this.notify(a)}notify(a){b0();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{k0()}}}function pi(t){if(t.dep.sc++,t.sub.flags&4){const a=t.dep.computed;if(a&&!t.dep.subs){a.flags|=20;for(let n=a.deps;n;n=n.nextDep)pi(n)}const e=t.dep.subs;e!==t&&(t.prevSub=e,e&&(e.nextSub=t)),t.dep.subs=t}}const s2=new WeakMap,na=Symbol(""),n0=Symbol(""),Ba=Symbol("");function at(t,a,e){if(gt&&O1){let n=s2.get(t);n||s2.set(t,n=new Map);let o=n.get(e);o||(n.set(e,o=new A0),o.map=n,o.key=e),o.track()}}function Et(t,a,e,n,o,l){const i=s2.get(t);if(!i){Ea++;return}const c=h=>{h&&h.trigger()};if(b0(),a==="clear")i.forEach(c);else{const h=m1(t),d=h&&m2(e);if(h&&e==="length"){const r=Number(n);i.forEach((u,v)=>{(v==="length"||v===Ba||!mt(v)&&v>=r)&&c(u)})}else switch((e!==void 0||i.has(void 0))&&c(i.get(e)),d&&c(i.get(Ba)),a){case"add":h?d&&c(i.get("length")):(c(i.get(na)),ya(t)&&c(i.get(n0)));break;case"delete":h||(c(i.get(na)),ya(t)&&c(i.get(n0)));break;case"set":ya(t)&&c(i.get(na));break}}k0()}function Wc(t,a){const e=s2.get(t);return e&&e.get(a)}function ua(t){const a=S1(t);return a===t?a:(at(a,"iterate",Ba),ut(t)?a:a.map(bt))}function b2(t){return at(t=S1(t),"iterate",Ba),t}function _t(t,a){return qt(t)?ka(Ft(t)?bt(a):a):bt(a)}const Gc={__proto__:null,[Symbol.iterator](){return z2(this,Symbol.iterator,t=>_t(this,t))},concat(...t){return ua(this).concat(...t.map(a=>m1(a)?ua(a):a))},entries(){return z2(this,"entries",t=>(t[1]=_t(this,t[1]),t))},every(t,a){return zt(this,"every",t,a,void 0,arguments)},filter(t,a){return zt(this,"filter",t,a,e=>e.map(n=>_t(this,n)),arguments)},find(t,a){return zt(this,"find",t,a,e=>_t(this,e),arguments)},findIndex(t,a){return zt(this,"findIndex",t,a,void 0,arguments)},findLast(t,a){return zt(this,"findLast",t,a,e=>_t(this,e),arguments)},findLastIndex(t,a){return zt(this,"findLastIndex",t,a,void 0,arguments)},forEach(t,a){return zt(this,"forEach",t,a,void 0,arguments)},includes(...t){return R2(this,"includes",t)},indexOf(...t){return R2(this,"indexOf",t)},join(t){return ua(this).join(t)},lastIndexOf(...t){return R2(this,"lastIndexOf",t)},map(t,a){return zt(this,"map",t,a,void 0,arguments)},pop(){return Ca(this,"pop")},push(...t){return Ca(this,"push",t)},reduce(t,...a){return N0(this,"reduce",t,a)},reduceRight(t,...a){return N0(this,"reduceRight",t,a)},shift(){return Ca(this,"shift")},some(t,a){return zt(this,"some",t,a,void 0,arguments)},splice(...t){return Ca(this,"splice",t)},toReversed(){return ua(this).toReversed()},toSorted(t){return ua(this).toSorted(t)},toSpliced(...t){return ua(this).toSpliced(...t)},unshift(...t){return Ca(this,"unshift",t)},values(){return z2(this,"values",t=>_t(this,t))}};function z2(t,a,e){const n=b2(t),o=n[a]();return n!==t&&!ut(t)&&(o._next=o.next,o.next=()=>{const l=o._next();return l.done||(l.value=e(l.value)),l}),o}const Kc=Array.prototype;function zt(t,a,e,n,o,l){const i=b2(t),c=i!==t&&!ut(t),h=i[a];if(h!==Kc[a]){const u=h.apply(t,l);return c?bt(u):u}let d=e;i!==t&&(c?d=function(u,v){return e.call(this,_t(t,u),v,t)}:e.length>2&&(d=function(u,v){return e.call(this,u,v,t)}));const r=h.call(i,d,n);return c&&o?o(r):r}function N0(t,a,e,n){const o=b2(t),l=o!==t&&!ut(t);let i=e,c=!1;o!==t&&(l?(c=n.length===0,i=function(d,r,u){return c&&(c=!1,d=_t(t,d)),e.call(this,d,_t(t,r),u,t)}):e.length>3&&(i=function(d,r,u){return e.call(this,d,r,u,t)}));const h=o[a](i,...n);return c?_t(t,h):h}function R2(t,a,e){const n=S1(t);at(n,"iterate",Ba);const o=n[a](...e);return(o===-1||o===!1)&&k2(e[0])?(e[0]=S1(e[0]),n[a](...e)):o}function Ca(t,a,e=[]){Tt(),b0();const n=S1(t)[a].apply(t,e);return k0(),Pt(),n}const Xc=m0("__proto__,__v_isRef,__isVue"),ui=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(mt));function Jc(t){mt(t)||(t=String(t));const a=S1(this);return at(a,"has",t),a.hasOwnProperty(t)}class Mi{constructor(a=!1,e=!1){this._isReadonly=a,this._isShallow=e}get(a,e,n){if(e==="__v_skip")return a.__v_skip;const o=this._isReadonly,l=this._isShallow;if(e==="__v_isReactive")return!o;if(e==="__v_isReadonly")return o;if(e==="__v_isShallow")return l;if(e==="__v_raw")return n===(o?l?ih:yi:l?mi:fi).get(a)||Object.getPrototypeOf(a)===Object.getPrototypeOf(n)?a:void 0;const i=m1(a);if(!o){let h;if(i&&(h=Gc[e]))return h;if(e==="hasOwnProperty")return Jc}const c=Reflect.get(a,e,F1(a)?a:n);if((mt(e)?ui.has(e):Xc(e))||(o||at(a,"get",e),l))return c;if(F1(c)){const h=i&&m2(e)?c:c.value;return o&&L1(h)?l0(h):h}return L1(c)?o?l0(c):da(c):c}}class vi extends Mi{constructor(a=!1){super(!1,a)}set(a,e,n,o){let l=a[e];const i=m1(a)&&m2(e);if(!this._isShallow){const d=qt(l);if(!ut(n)&&!qt(n)&&(l=S1(l),n=S1(n)),!i&&F1(l)&&!F1(n))return d||(l.value=n),!0}const c=i?Number(e)<a.length:$1(a,e),h=Reflect.set(a,e,n,F1(a)?a:o);return a===S1(o)&&h&&(c?Vt(n,l)&&Et(a,"set",e,n):Et(a,"add",e,n)),h}deleteProperty(a,e){const n=$1(a,e);a[e];const o=Reflect.deleteProperty(a,e);return o&&n&&Et(a,"delete",e,void 0),o}has(a,e){const n=Reflect.has(a,e);return(!mt(e)||!ui.has(e))&&at(a,"has",e),n}ownKeys(a){return at(a,"iterate",m1(a)?"length":na),Reflect.ownKeys(a)}}class Yc extends Mi{constructor(a=!1){super(!0,a)}set(a,e){return!0}deleteProperty(a,e){return!0}}const Qc=new vi,th=new Yc,ah=new vi(!0);const o0=t=>t,Ka=t=>Reflect.getPrototypeOf(t);function eh(t,a,e){return function(...n){const o=this.__v_raw,l=S1(o),i=ya(l),c=t==="entries"||t===Symbol.iterator&&i,h=t==="keys"&&i,d=o[t](...n),r=e?o0:a?ka:bt;return!a&&at(l,"iterate",h?n0:na),X1(Object.create(d),{next(){const{value:u,done:v}=d.next();return v?{value:u,done:v}:{value:c?[r(u[0]),r(u[1])]:r(u),done:v}}})}}function Xa(t){return function(...a){return t==="delete"?!1:t==="clear"?void 0:this}}function sh(t,a){const e={get(o){const l=this.__v_raw,i=S1(l),c=S1(o);t||(Vt(o,c)&&at(i,"get",o),at(i,"get",c));const{has:h}=Ka(i),d=a?o0:t?ka:bt;if(h.call(i,o))return d(l.get(o));if(h.call(i,c))return d(l.get(c));l!==i&&l.get(o)},get size(){const o=this.__v_raw;return!t&&at(S1(o),"iterate",na),o.size},has(o){const l=this.__v_raw,i=S1(l),c=S1(o);return t||(Vt(o,c)&&at(i,"has",o),at(i,"has",c)),o===c?l.has(o):l.has(o)||l.has(c)},forEach(o,l){const i=this,c=i.__v_raw,h=S1(c),d=a?o0:t?ka:bt;return!t&&at(h,"iterate",na),c.forEach((r,u)=>o.call(l,d(r),d(u),i))}};return X1(e,t?{add:Xa("add"),set:Xa("set"),delete:Xa("delete"),clear:Xa("clear")}:{add(o){const l=S1(this),i=Ka(l),c=S1(o),h=!a&&!ut(o)&&!qt(o)?c:o;return i.has.call(l,h)||Vt(o,h)&&i.has.call(l,o)||Vt(c,h)&&i.has.call(l,c)||(l.add(h),Et(l,"add",h,h)),this},set(o,l){!a&&!ut(l)&&!qt(l)&&(l=S1(l));const i=S1(this),{has:c,get:h}=Ka(i);let d=c.call(i,o);d||(o=S1(o),d=c.call(i,o));const r=h.call(i,o);return i.set(o,l),d?Vt(l,r)&&Et(i,"set",o,l):Et(i,"add",o,l),this},delete(o){const l=S1(this),{has:i,get:c}=Ka(l);let h=i.call(l,o);h||(o=S1(o),h=i.call(l,o)),c&&c.call(l,o);const d=l.delete(o);return h&&Et(l,"delete",o,void 0),d},clear(){const o=S1(this),l=o.size!==0,i=o.clear();return l&&Et(o,"clear",void 0,void 0),i}}),["keys","values","entries",Symbol.iterator].forEach(o=>{e[o]=eh(o,t,a)}),e}function C0(t,a){const e=sh(t,a);return(n,o,l)=>o==="__v_isReactive"?!t:o==="__v_isReadonly"?t:o==="__v_raw"?n:Reflect.get($1(e,o)&&o in n?e:n,o,l)}const nh={get:C0(!1,!1)},oh={get:C0(!1,!0)},lh={get:C0(!0,!1)};const fi=new WeakMap,mi=new WeakMap,yi=new WeakMap,ih=new WeakMap;function ch(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function da(t){return qt(t)?t:H0(t,!1,Qc,nh,fi)}function hh(t){return H0(t,!1,ah,oh,mi)}function l0(t){return H0(t,!0,th,lh,yi)}function H0(t,a,e,n,o){if(!L1(t)||t.__v_raw&&!(a&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const l=o.get(t);if(l)return l;const i=ch(Pc(t));if(i===0)return t;const c=new Proxy(t,i===2?n:e);return o.set(t,c),c}function Ft(t){return qt(t)?Ft(t.__v_raw):!!(t&&t.__v_isReactive)}function qt(t){return!!(t&&t.__v_isReadonly)}function ut(t){return!!(t&&t.__v_isShallow)}function k2(t){return t?!!t.__v_raw:!1}function S1(t){const a=t&&t.__v_raw;return a?S1(a):t}function _0(t){return!$1(t,"__v_skip")&&Object.isExtensible(t)&&Yl(t,"__v_skip",!0),t}const bt=t=>L1(t)?da(t):t,ka=t=>L1(t)?l0(t):t;function F1(t){return t?t.__v_isRef===!0:!1}function c1(t){return rh(t,!1)}function rh(t,a){return F1(t)?t:new dh(t,a)}class dh{constructor(a,e){this.dep=new A0,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=e?a:S1(a),this._value=e?a:bt(a),this.__v_isShallow=e}get value(){return this.dep.track(),this._value}set value(a){const e=this._rawValue,n=this.__v_isShallow||ut(a)||qt(a);a=n?a:S1(a),Vt(a,e)&&(this._rawValue=a,this._value=n?a:bt(a),this.dep.trigger())}}function p1(t){return F1(t)?t.value:t}const ph={get:(t,a,e)=>a==="__v_raw"?t:p1(Reflect.get(t,a,e)),set:(t,a,e,n)=>{const o=t[a];return F1(o)&&!F1(e)?(o.value=e,!0):Reflect.set(t,a,e,n)}};function gi(t){return Ft(t)?t:new Proxy(t,ph)}function uh(t){const a=m1(t)?new Array(t.length):{};for(const e in t)a[e]=vh(t,e);return a}class Mh{constructor(a,e,n){this._object=a,this._defaultValue=n,this.__v_isRef=!0,this._value=void 0,this._key=mt(e)?e:String(e),this._raw=S1(a);let o=!0,l=a;if(!m1(a)||mt(this._key)||!m2(this._key))do o=!k2(l)||ut(l);while(o&&(l=l.__v_raw));this._shallow=o}get value(){let a=this._object[this._key];return this._shallow&&(a=p1(a)),this._value=a===void 0?this._defaultValue:a}set value(a){if(this._shallow&&F1(this._raw[this._key])){const e=this._object[this._key];if(F1(e)){e.value=a;return}}this._object[this._key]=a}get dep(){return Wc(this._raw,this._key)}}function vh(t,a,e){return new Mh(t,a,e)}class fh{constructor(a,e,n){this.fn=a,this.setter=e,this._value=void 0,this.dep=new A0(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Ea-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!e,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&O1!==this)return ii(this,!0),!0}get value(){const a=this.dep.track();return ri(this),a&&(a.version=this.dep.version),this._value}set value(a){this.setter&&this.setter(a)}}function mh(t,a,e=!1){let n,o;return x1(t)?n=t:(n=t.get,o=t.set),new fh(n,o,e)}const Ja={},n2=new WeakMap;let ea;function yh(t,a=!1,e=ea){if(e){let n=n2.get(e);n||n2.set(e,n=[]),n.push(t)}}function gh(t,a,e=P1){const{immediate:n,deep:o,once:l,scheduler:i,augmentJob:c,call:h}=e,d=A=>o?A:ut(A)||o===!1||o===0?Bt(A,1):Bt(A);let r,u,v,x,O=!1,z=!1;if(F1(t)?(u=()=>t.value,O=ut(t)):Ft(t)?(u=()=>d(t),O=!0):m1(t)?(z=!0,O=t.some(A=>Ft(A)||ut(A)),u=()=>t.map(A=>{if(F1(A))return A.value;if(Ft(A))return d(A);if(x1(A))return h?h(A,2):A()})):x1(t)?a?u=h?()=>h(t,2):t:u=()=>{if(v){Tt();try{v()}finally{Pt()}}const A=ea;ea=r;try{return h?h(t,3,[x]):t(x)}finally{ea=A}}:u=$t,a&&o){const A=u,q=o===!0?1/0:o;u=()=>Bt(A(),q)}const E=ni(),i1=()=>{r.stop(),E&&E.active&&y0(E.effects,r)};if(l&&a){const A=a;a=(...q)=>{const Z=A(...q);return i1(),Z}}let K=z?new Array(t.length).fill(Ja):Ja;const e1=A=>{if(!(!(r.flags&1)||!r.dirty&&!A))if(a){const q=r.run();if(A||o||O||(z?q.some((Z,s1)=>Vt(Z,K[s1])):Vt(q,K))){v&&v();const Z=ea;ea=r;try{const s1=[q,K===Ja?void 0:z&&K[0]===Ja?[]:K,x];K=q,h?h(a,3,s1):a(...s1)}finally{ea=Z}}}else r.run()};return c&&c(e1),r=new oi(u),r.scheduler=i?()=>i(e1,!1):e1,x=A=>yh(A,!1,r),v=r.onStop=()=>{const A=n2.get(r);if(A){if(h)h(A,4);else for(const q of A)q();n2.delete(r)}},a?n?e1(!0):K=r.run():i?i(e1.bind(null,!0),!0):r.run(),i1.pause=r.pause.bind(r),i1.resume=r.resume.bind(r),i1.stop=i1,i1}function Bt(t,a=1/0,e){if(a<=0||!L1(t)||t.__v_skip||(e=e||new Map,(e.get(t)||0)>=a))return t;if(e.set(t,a),a--,F1(t))Bt(t.value,a,e);else if(m1(t))for(let n=0;n<t.length;n++)Bt(t[n],a,e);else if(Gl(t)||ya(t))t.forEach(n=>{Bt(n,a,e)});else if(Jl(t)){for(const n in t)Bt(t[n],a,e);for(const n of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,n)&&Bt(t[n],a,e)}return t}/**
* @vue/runtime-core v3.5.39
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ja(t,a,e,n){try{return n?t(...n):t()}catch(o){w2(o,a,e)}}function yt(t,a,e,n){if(x1(t)){const o=ja(t,a,e,n);return o&&Kl(o)&&o.catch(l=>{w2(l,a,e)}),o}if(m1(t)){const o=[];for(let l=0;l<t.length;l++)o.push(yt(t[l],a,e,n));return o}}function w2(t,a,e,n=!0){const o=a?a.vnode:null,{errorHandler:l,throwUnhandledErrorInProduction:i}=a&&a.appContext.config||P1;if(a){let c=a.parent;const h=a.proxy,d=`https://vuejs.org/error-reference/#runtime-${e}`;for(;c;){const r=c.ec;if(r){for(let u=0;u<r.length;u++)if(r[u](t,h,d)===!1)return}c=c.parent}if(l){Tt(),ja(l,null,10,[t,h,d]),Pt();return}}xh(t,e,o,n,i)}function xh(t,a,e,n=!0,o=!1){if(o)throw t;console.error(t)}const lt=[];let Ht=-1;const ga=[];let Kt=null,va=0;const xi=Promise.resolve();let o2=null;function xt(t){const a=o2||xi;return t?a.then(this?t.bind(this):t):a}function bh(t){let a=Ht+1,e=lt.length;for(;a<e;){const n=a+e>>>1,o=lt[n],l=Fa(o);l<t||l===t&&o.flags&2?a=n+1:e=n}return a}function S0(t){if(!(t.flags&1)){const a=Fa(t),e=lt[lt.length-1];!e||!(t.flags&2)&&a>=Fa(e)?lt.push(t):lt.splice(bh(a),0,t),t.flags|=1,bi()}}function bi(){o2||(o2=xi.then(wi))}function kh(t){m1(t)?ga.push(...t):Kt&&t.id===-1?Kt.splice(va+1,0,t):t.flags&1||(ga.push(t),t.flags|=1),bi()}function Z0(t,a,e=Ht+1){for(;e<lt.length;e++){const n=lt[e];if(n&&n.flags&2){if(t&&n.id!==t.uid)continue;lt.splice(e,1),e--,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function ki(t){if(ga.length){const a=[...new Set(ga)].sort((e,n)=>Fa(e)-Fa(n));if(ga.length=0,Kt){Kt.push(...a);return}for(Kt=a,va=0;va<Kt.length;va++){const e=Kt[va];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}Kt=null,va=0}}const Fa=t=>t.id==null?t.flags&2?-1:1/0:t.id;function wi(t){try{for(Ht=0;Ht<lt.length;Ht++){const a=lt[Ht];a&&!(a.flags&8)&&(a.flags&4&&(a.flags&=-2),ja(a,a.i,a.i?15:14),a.flags&4||(a.flags&=-2))}}finally{for(;Ht<lt.length;Ht++){const a=lt[Ht];a&&(a.flags&=-2)}Ht=-1,lt.length=0,ki(),o2=null,(lt.length||ga.length)&&wi()}}let dt=null,Ai=null;function l2(t){const a=dt;return dt=t,Ai=t&&t.type.__scopeId||null,a}function ft(t,a=dt,e){if(!a||t._n)return t;const n=(...o)=>{n._d&&h2(-1);const l=l2(a);let i;try{i=t(...o)}finally{l2(l),n._d&&h2(1)}return i};return n._n=!0,n._c=!0,n._d=!0,n}function ia(t,a){if(dt===null)return t;const e=V2(dt),n=t.dirs||(t.dirs=[]);for(let o=0;o<a.length;o++){let[l,i,c,h=P1]=a[o];l&&(x1(l)&&(l={mounted:l,updated:l}),l.deep&&Bt(i),n.push({dir:l,instance:e,value:i,oldValue:void 0,arg:c,modifiers:h}))}return t}function Qt(t,a,e,n){const o=t.dirs,l=a&&a.dirs;for(let i=0;i<o.length;i++){const c=o[i];l&&(c.oldValue=l[i].value);let h=c.dir[n];h&&(Tt(),yt(h,e,8,[t.el,c,t,a]),Pt())}}function wh(t,a){if(et){let e=et.provides;const n=et.parent&&et.parent.provides;n===e&&(e=et.provides=Object.create(n)),e[t]=a}}function Pa(t,a,e=!1){const n=S2();if(n||oa){let o=oa?oa._context.provides:n?n.parent==null||n.ce?n.vnode.appContext&&n.vnode.appContext.provides:n.parent.provides:void 0;if(o&&t in o)return o[t];if(arguments.length>1)return e&&x1(a)?a.call(n&&n.proxy):a}}function Ah(){return!!(S2()||oa)}const Ch=Symbol.for("v-scx"),Hh=()=>Pa(Ch);function K1(t,a,e){return Ci(t,a,e)}function Ci(t,a,e=P1){const{immediate:n,deep:o,flush:l,once:i}=e,c=X1({},e),h=a&&n||!a&&l!=="post";let d;if(Na){if(l==="sync"){const x=Hh();d=x.__watcherHandles||(x.__watcherHandles=[])}else if(!h){const x=()=>{};return x.stop=$t,x.resume=$t,x.pause=$t,x}}const r=et;c.call=(x,O,z)=>yt(x,r,O,z);let u=!1;l==="post"?c.scheduler=x=>{rt(x,r&&r.suspense)}:l!=="sync"&&(u=!0,c.scheduler=(x,O)=>{O?x():S0(x)}),c.augmentJob=x=>{a&&(x.flags|=4),u&&(x.flags|=2,r&&(x.id=r.uid,x.i=r))};const v=gh(t,a,c);return Na&&(d?d.push(v):h&&v()),v}function _h(t,a,e){const n=this.proxy,o=R1(t)?t.includes(".")?Hi(n,t):()=>n[t]:t.bind(n,n);let l;x1(a)?l=a:(l=a.handler,e=a);const i=Wa(this),c=Ci(o,l.bind(n),e);return i(),c}function Hi(t,a){const e=a.split(".");return()=>{let n=t;for(let o=0;o<e.length&&n;o++)n=n[e[o]];return n}}const Sh=Symbol("_vte"),_i=t=>t.__isTeleport,vt=Symbol("_leaveCb"),Ha=Symbol("_enterCb");function Si(){const t={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return ht(()=>{t.isMounted=!0}),zi(()=>{t.isUnmounting=!0}),t}const Mt=[Function,Array],Vi={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Mt,onEnter:Mt,onAfterEnter:Mt,onEnterCancelled:Mt,onBeforeLeave:Mt,onLeave:Mt,onAfterLeave:Mt,onLeaveCancelled:Mt,onBeforeAppear:Mt,onAppear:Mt,onAfterAppear:Mt,onAppearCancelled:Mt},$i=t=>{const a=t.subTree;return a.component?$i(a.component):a},Vh={name:"BaseTransition",props:Vi,setup(t,{slots:a}){const e=S2(),n=Si();return()=>{const o=a.default&&V0(a.default(),!0),l=o&&o.length?Li(o):e.subTree?W():void 0;if(!l)return;const i=S1(t),{mode:c}=i;if(n.isLeaving)return I2(l);const h=j0(l);if(!h)return I2(l);let d=qa(h,i,n,e,u=>d=u);h.type!==it&&ca(h,d);let r=e.subTree&&j0(e.subTree);if(r&&r.type!==it&&!sa(r,h)&&$i(e).type!==it){let u=qa(r,i,n,e);if(ca(r,u),c==="out-in"&&h.type!==it)return n.isLeaving=!0,u.afterLeave=()=>{n.isLeaving=!1,e.job.flags&8||e.update(),delete u.afterLeave,r=void 0},I2(l);c==="in-out"&&h.type!==it?u.delayLeave=(v,x,O)=>{const z=Ti(n,r);z[String(r.key)]=r,v[vt]=()=>{x(),v[vt]=void 0,delete d.delayedLeave,r=void 0},d.delayedLeave=()=>{O(),delete d.delayedLeave,r=void 0}}:r=void 0}else r&&(r=void 0);return l}}};function Li(t){let a=t[0];if(t.length>1){for(const e of t)if(e.type!==it){a=e;break}}return a}const $h=Vh;function Ti(t,a){const{leavingVNodes:e}=t;let n=e.get(a.type);return n||(n=Object.create(null),e.set(a.type,n)),n}function qa(t,a,e,n,o){const{appear:l,mode:i,persisted:c=!1,onBeforeEnter:h,onEnter:d,onAfterEnter:r,onEnterCancelled:u,onBeforeLeave:v,onLeave:x,onAfterLeave:O,onLeaveCancelled:z,onBeforeAppear:E,onAppear:i1,onAfterAppear:K,onAppearCancelled:e1}=a,A=String(t.key),q=Ti(e,t),Z=(S,U)=>{S&&yt(S,n,9,U)},s1=(S,U)=>{const T=U[1];Z(S,U),m1(S)?S.every(b=>b.length<=1)&&T():S.length<=1&&T()},N={mode:i,persisted:c,beforeEnter(S){let U=h;if(!e.isMounted)if(l)U=E||h;else return;S[vt]&&S[vt](!0);const T=q[A];T&&sa(t,T)&&T.el[vt]&&T.el[vt](),Z(U,[S])},enter(S){if(q[A]===t)return;let U=d,T=r,b=u;if(!e.isMounted)if(l)U=i1||d,T=K||r,b=e1||u;else return;let B=!1;S[Ha]=m=>{B||(B=!0,m?Z(b,[S]):Z(T,[S]),N.delayedLeave&&N.delayedLeave(),S[Ha]=void 0)};const w=S[Ha].bind(null,!1);U?s1(U,[S,w]):w()},leave(S,U){const T=String(t.key);if(S[Ha]&&S[Ha](!0),e.isUnmounting)return U();Z(v,[S]);let b=!1;S[vt]=w=>{b||(b=!0,U(),w?Z(z,[S]):Z(O,[S]),S[vt]=void 0,q[T]===t&&delete q[T])};const B=S[vt].bind(null,!1);q[T]=t,x?s1(x,[S,B]):B()},clone(S){const U=qa(S,a,e,n,o);return o&&o(U),U}};return N}function I2(t){if(A2(t))return t=Xt(t),t.children=null,t}function j0(t){if(!A2(t))return _i(t.type)&&t.children?Li(t.children):t;if(t.component)return t.component.subTree;const{shapeFlag:a,children:e}=t;if(e){if(a&16)return e[0];if(a&32&&x1(e.default))return e.default()}}function ca(t,a){t.shapeFlag&6&&t.component?(t.transition=a,ca(t.component.subTree,a)):t.shapeFlag&128?(t.ssContent.transition=a.clone(t.ssContent),t.ssFallback.transition=a.clone(t.ssFallback)):t.transition=a}function V0(t,a=!1,e){let n=[],o=0;for(let l=0;l<t.length;l++){let i=t[l];const c=e==null?i.key:String(e)+String(i.key!=null?i.key:l);i.type===u1?(i.patchFlag&128&&o++,n=n.concat(V0(i.children,a,c))):(a||i.type!==it)&&n.push(c!=null?Xt(i,{key:c}):i)}if(o>1)for(let l=0;l<n.length;l++)n[l].patchFlag=-2;return n}function Pi(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function W0(t,a){let e;return!!((e=Object.getOwnPropertyDescriptor(t,a))&&!e.configurable)}const i2=new WeakMap;function Da(t,a,e,n,o=!1){if(m1(t)){t.forEach((z,E)=>Da(z,a&&(m1(a)?a[E]:a),e,n,o));return}if(Oa(n)&&!o){n.shapeFlag&512&&n.type.__asyncResolved&&n.component.subTree.component&&Da(t,a,e,n.component.subTree);return}const l=n.shapeFlag&4?V2(n.component):n.el,i=o?null:l,{i:c,r:h}=t,d=a&&a.r,r=c.refs===P1?c.refs={}:c.refs,u=c.setupState,v=S1(u),x=u===P1?Wl:z=>W0(r,z)?!1:$1(v,z),O=(z,E)=>!(E&&W0(r,E));if(d!=null&&d!==h){if(G0(a),R1(d))r[d]=null,x(d)&&(u[d]=null);else if(F1(d)){const z=a;O(d,z.k)&&(d.value=null),z.k&&(r[z.k]=null)}}if(x1(h)){Tt();try{ja(h,c,12,[i,r])}finally{Pt()}}else{const z=R1(h),E=F1(h);if(z||E){const i1=()=>{if(t.f){const K=z?x(h)?u[h]:r[h]:O()||!t.k?h.value:r[t.k];if(o)m1(K)&&y0(K,l);else if(m1(K))K.includes(l)||K.push(l);else if(z)r[h]=[l],x(h)&&(u[h]=r[h]);else{const e1=[l];O(h,t.k)&&(h.value=e1),t.k&&(r[t.k]=e1)}}else z?(r[h]=i,x(h)&&(u[h]=i)):E&&(O(h,t.k)&&(h.value=i),t.k&&(r[t.k]=i))};if(i){const K=()=>{i1(),i2.delete(t)};K.id=-1,i2.set(t,K),rt(K,e)}else G0(t),i1()}}}function G0(t){const a=i2.get(t);a&&(a.flags|=8,i2.delete(t))}x2().requestIdleCallback;x2().cancelIdleCallback;const Oa=t=>!!t.type.__asyncLoader,A2=t=>t.type.__isKeepAlive;function Lh(t,a){Di(t,"a",a)}function Th(t,a){Di(t,"da",a)}function Di(t,a,e=et){const n=t.__wdc||(t.__wdc=()=>{let o=e;for(;o;){if(o.isDeactivated)return;o=o.parent}return t()});if(C2(a,n,e),e){let o=e.parent;for(;o&&o.parent;)A2(o.parent.vnode)&&Ph(n,a,e,o),o=o.parent}}function Ph(t,a,e,n){const o=C2(a,t,n,!0);kt(()=>{y0(n[a],o)},e)}function C2(t,a,e=et,n=!1){if(e){const o=e[t]||(e[t]=[]),l=a.__weh||(a.__weh=(...i)=>{Tt();const c=Wa(e),h=yt(a,e,t,i);return c(),Pt(),h});return n?o.unshift(l):o.push(l),l}}const Ut=t=>(a,e=et)=>{(!Na||t==="sp")&&C2(t,(...n)=>a(...n),e)},Dh=Ut("bm"),ht=Ut("m"),Oh=Ut("bu"),Oi=Ut("u"),zi=Ut("bum"),kt=Ut("um"),zh=Ut("sp"),Rh=Ut("rtg"),Ih=Ut("rtc");function Eh(t,a=et){C2("ec",t,a)}const Bh="components",Ri=Symbol.for("v-ndc");function Fh(t){return R1(t)?qh(Bh,t,!1)||t:t||Ri}function qh(t,a,e=!0,n=!1){const o=dt||et;if(o){const l=o.type;{const c=Hr(l,!1);if(c&&(c===a||c===ct(a)||c===g2(ct(a))))return l}const i=K0(o[t]||l[t],a)||K0(o.appContext[t],a);return!i&&n?l:i}}function K0(t,a){return t&&(t[a]||t[ct(a)]||t[g2(ct(a))])}function g1(t,a,e,n){let o;const l=e,i=m1(t);if(i||R1(t)){const c=i&&Ft(t);let h=!1,d=!1;c&&(h=!ut(t),d=qt(t),t=b2(t)),o=new Array(t.length);for(let r=0,u=t.length;r<u;r++)o[r]=a(h?d?ka(bt(t[r])):bt(t[r]):t[r],r,void 0,l)}else if(typeof t=="number"){o=new Array(t);for(let c=0;c<t;c++)o[c]=a(c+1,c,void 0,l)}else if(L1(t))if(t[Symbol.iterator])o=Array.from(t,(c,h)=>a(c,h,void 0,l));else{const c=Object.keys(t);o=new Array(c.length);for(let h=0,d=c.length;h<d;h++){const r=c[h];o[h]=a(t[r],r,h,l)}}else o=[];return o}const i0=t=>t?sc(t)?V2(t):i0(t.parent):null,za=X1(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>i0(t.parent),$root:t=>i0(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>Ei(t),$forceUpdate:t=>t.f||(t.f=()=>{S0(t.update)}),$nextTick:t=>t.n||(t.n=xt.bind(t.proxy)),$watch:t=>_h.bind(t)}),E2=(t,a)=>t!==P1&&!t.__isScriptSetup&&$1(t,a),Uh={get({_:t},a){if(a==="__v_skip")return!0;const{ctx:e,setupState:n,data:o,props:l,accessCache:i,type:c,appContext:h}=t;if(a[0]!=="$"){const v=i[a];if(v!==void 0)switch(v){case 1:return n[a];case 2:return o[a];case 4:return e[a];case 3:return l[a]}else{if(E2(n,a))return i[a]=1,n[a];if(o!==P1&&$1(o,a))return i[a]=2,o[a];if($1(l,a))return i[a]=3,l[a];if(e!==P1&&$1(e,a))return i[a]=4,e[a];c0&&(i[a]=0)}}const d=za[a];let r,u;if(d)return a==="$attrs"&&at(t.attrs,"get",""),d(t);if((r=c.__cssModules)&&(r=r[a]))return r;if(e!==P1&&$1(e,a))return i[a]=4,e[a];if(u=h.config.globalProperties,$1(u,a))return u[a]},set({_:t},a,e){const{data:n,setupState:o,ctx:l}=t;return E2(o,a)?(o[a]=e,!0):n!==P1&&$1(n,a)?(n[a]=e,!0):$1(t.props,a)||a[0]==="$"&&a.slice(1)in t?!1:(l[a]=e,!0)},has({_:{data:t,setupState:a,accessCache:e,ctx:n,appContext:o,props:l,type:i}},c){let h;return!!(e[c]||t!==P1&&c[0]!=="$"&&$1(t,c)||E2(a,c)||$1(l,c)||$1(n,c)||$1(za,c)||$1(o.config.globalProperties,c)||(h=i.__cssModules)&&h[c])},defineProperty(t,a,e){return e.get!=null?t._.accessCache[a]=0:$1(e,"value")&&this.set(t,a,e.value,null),Reflect.defineProperty(t,a,e)}};function X0(t){return m1(t)?t.reduce((a,e)=>(a[e]=null,a),{}):t}let c0=!0;function Nh(t){const a=Ei(t),e=t.proxy,n=t.ctx;c0=!1,a.beforeCreate&&J0(a.beforeCreate,t,"bc");const{data:o,computed:l,methods:i,watch:c,provide:h,inject:d,created:r,beforeMount:u,mounted:v,beforeUpdate:x,updated:O,activated:z,deactivated:E,beforeDestroy:i1,beforeUnmount:K,destroyed:e1,unmounted:A,render:q,renderTracked:Z,renderTriggered:s1,errorCaptured:N,serverPrefetch:S,expose:U,inheritAttrs:T,components:b,directives:B,filters:w}=a;if(d&&Zh(d,n,null),i)for(const o1 in i){const C=i[o1];x1(C)&&(n[o1]=C.bind(e))}if(o){const o1=o.call(e,e);L1(o1)&&(t.data=da(o1))}if(c0=!0,l)for(const o1 in l){const C=l[o1],F=x1(C)?C.bind(e,e):x1(C.get)?C.get.bind(e,e):$t,G=!x1(C)&&x1(C.set)?C.set.bind(e):$t,n1=Q({get:F,set:G});Object.defineProperty(n,o1,{enumerable:!0,configurable:!0,get:()=>n1.value,set:J=>n1.value=J})}if(c)for(const o1 in c)Ii(c[o1],n,e,o1);if(h){const o1=x1(h)?h.call(e):h;Reflect.ownKeys(o1).forEach(C=>{wh(C,o1[C])})}r&&J0(r,t,"c");function _(o1,C){m1(C)?C.forEach(F=>o1(F.bind(e))):C&&o1(C.bind(e))}if(_(Dh,u),_(ht,v),_(Oh,x),_(Oi,O),_(Lh,z),_(Th,E),_(Eh,N),_(Ih,Z),_(Rh,s1),_(zi,K),_(kt,A),_(zh,S),m1(U))if(U.length){const o1=t.exposed||(t.exposed={});U.forEach(C=>{Object.defineProperty(o1,C,{get:()=>e[C],set:F=>e[C]=F,enumerable:!0})})}else t.exposed||(t.exposed={});q&&t.render===$t&&(t.render=q),T!=null&&(t.inheritAttrs=T),b&&(t.components=b),B&&(t.directives=B),S&&Pi(t)}function Zh(t,a,e=$t){m1(t)&&(t=h0(t));for(const n in t){const o=t[n];let l;L1(o)?"default"in o?l=Pa(o.from||n,o.default,!0):l=Pa(o.from||n):l=Pa(o),F1(l)?Object.defineProperty(a,n,{enumerable:!0,configurable:!0,get:()=>l.value,set:i=>l.value=i}):a[n]=l}}function J0(t,a,e){yt(m1(t)?t.map(n=>n.bind(a.proxy)):t.bind(a.proxy),a,e)}function Ii(t,a,e,n){let o=n.includes(".")?Hi(e,n):()=>e[n];if(R1(t)){const l=a[t];x1(l)&&K1(o,l)}else if(x1(t))K1(o,t.bind(e));else if(L1(t))if(m1(t))t.forEach(l=>Ii(l,a,e,n));else{const l=x1(t.handler)?t.handler.bind(e):a[t.handler];x1(l)&&K1(o,l,t)}}function Ei(t){const a=t.type,{mixins:e,extends:n}=a,{mixins:o,optionsCache:l,config:{optionMergeStrategies:i}}=t.appContext,c=l.get(a);let h;return c?h=c:!o.length&&!e&&!n?h=a:(h={},o.length&&o.forEach(d=>c2(h,d,i,!0)),c2(h,a,i)),L1(a)&&l.set(a,h),h}function c2(t,a,e,n=!1){const{mixins:o,extends:l}=a;l&&c2(t,l,e,!0),o&&o.forEach(i=>c2(t,i,e,!0));for(const i in a)if(!(n&&i==="expose")){const c=jh[i]||e&&e[i];t[i]=c?c(t[i],a[i]):a[i]}return t}const jh={data:Y0,props:Q0,emits:Q0,methods:Sa,computed:Sa,beforeCreate:ot,created:ot,beforeMount:ot,mounted:ot,beforeUpdate:ot,updated:ot,beforeDestroy:ot,beforeUnmount:ot,destroyed:ot,unmounted:ot,activated:ot,deactivated:ot,errorCaptured:ot,serverPrefetch:ot,components:Sa,directives:Sa,watch:Gh,provide:Y0,inject:Wh};function Y0(t,a){return a?t?function(){return X1(x1(t)?t.call(this,this):t,x1(a)?a.call(this,this):a)}:a:t}function Wh(t,a){return Sa(h0(t),h0(a))}function h0(t){if(m1(t)){const a={};for(let e=0;e<t.length;e++)a[t[e]]=t[e];return a}return t}function ot(t,a){return t?[...new Set([].concat(t,a))]:a}function Sa(t,a){return t?X1(Object.create(null),t,a):a}function Q0(t,a){return t?m1(t)&&m1(a)?[...new Set([...t,...a])]:X1(Object.create(null),X0(t),X0(a??{})):a}function Gh(t,a){if(!t)return a;if(!a)return t;const e=X1(Object.create(null),t);for(const n in a)e[n]=ot(t[n],a[n]);return e}function Bi(){return{app:null,config:{isNativeTag:Wl,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Kh=0;function Xh(t,a){return function(n,o=null){x1(n)||(n=X1({},n)),o!=null&&!L1(o)&&(o=null);const l=Bi(),i=new WeakSet,c=[];let h=!1;const d=l.app={_uid:Kh++,_component:n,_props:o,_container:null,_context:l,_instance:null,version:Vr,get config(){return l.config},set config(r){},use(r,...u){return i.has(r)||(r&&x1(r.install)?(i.add(r),r.install(d,...u)):x1(r)&&(i.add(r),r(d,...u))),d},mixin(r){return l.mixins.includes(r)||l.mixins.push(r),d},component(r,u){return u?(l.components[r]=u,d):l.components[r]},directive(r,u){return u?(l.directives[r]=u,d):l.directives[r]},mount(r,u,v){if(!h){const x=d._ceVNode||H1(n,o);return x.appContext=l,v===!0?v="svg":v===!1&&(v=void 0),t(x,r,v),h=!0,d._container=r,r.__vue_app__=d,V2(x.component)}},onUnmount(r){c.push(r)},unmount(){h&&(yt(c,d._instance,16),t(null,d._container),delete d._container.__vue_app__)},provide(r,u){return l.provides[r]=u,d},runWithContext(r){const u=oa;oa=d;try{return r()}finally{oa=u}}};return d}}let oa=null;const Jh=(t,a)=>a==="modelValue"||a==="model-value"?t.modelModifiers:t[`${a}Modifiers`]||t[`${ct(a)}Modifiers`]||t[`${Jt(a)}Modifiers`];function Yh(t,a,...e){if(t.isUnmounted)return;const n=t.vnode.props||P1;let o=e;const l=a.startsWith("update:"),i=l&&Jh(n,a.slice(7));i&&(i.trim&&(o=e.map(r=>R1(r)?r.trim():r)),i.number&&(o=e.map(g0)));let c,h=n[c=P2(a)]||n[c=P2(ct(a))];!h&&l&&(h=n[c=P2(Jt(a))]),h&&yt(h,t,6,o);const d=n[c+"Once"];if(d){if(!t.emitted)t.emitted={};else if(t.emitted[c])return;t.emitted[c]=!0,yt(d,t,6,o)}}const Qh=new WeakMap;function Fi(t,a,e=!1){const n=e?Qh:a.emitsCache,o=n.get(t);if(o!==void 0)return o;const l=t.emits;let i={},c=!1;if(!x1(t)){const h=d=>{const r=Fi(d,a,!0);r&&(c=!0,X1(i,r))};!e&&a.mixins.length&&a.mixins.forEach(h),t.extends&&h(t.extends),t.mixins&&t.mixins.forEach(h)}return!l&&!c?(L1(t)&&n.set(t,null),null):(m1(l)?l.forEach(h=>i[h]=null):X1(i,l),L1(t)&&n.set(t,i),i)}function H2(t,a){return!t||!v2(a)?!1:(a=a.slice(2),a=a==="Once"?a:a.replace(/Once$/,""),$1(t,a[0].toLowerCase()+a.slice(1))||$1(t,Jt(a))||$1(t,a))}function te(t){const{type:a,vnode:e,proxy:n,withProxy:o,propsOptions:[l],slots:i,attrs:c,emit:h,render:d,renderCache:r,props:u,data:v,setupState:x,ctx:O,inheritAttrs:z}=t,E=l2(t);let i1,K;try{if(e.shapeFlag&4){const A=o||n,q=A;i1=St(d.call(q,A,r,u,x,v,O)),K=c}else{const A=a;i1=St(A.length>1?A(u,{attrs:c,slots:i,emit:h}):A(u,null)),K=a.props?c:tr(c)}}catch(A){Ra.length=0,w2(A,t,1),i1=H1(it)}let e1=i1;if(K&&z!==!1){const A=Object.keys(K),{shapeFlag:q}=e1;A.length&&q&7&&(l&&A.some(f2)&&(K=ar(K,l)),e1=Xt(e1,K,!1,!0))}return e.dirs&&(e1=Xt(e1,null,!1,!0),e1.dirs=e1.dirs?e1.dirs.concat(e.dirs):e.dirs),e.transition&&ca(e1,e.transition),i1=e1,l2(E),i1}const tr=t=>{let a;for(const e in t)(e==="class"||e==="style"||v2(e))&&((a||(a={}))[e]=t[e]);return a},ar=(t,a)=>{const e={};for(const n in t)(!f2(n)||!(n.slice(9)in a))&&(e[n]=t[n]);return e};function er(t,a,e){const{props:n,children:o,component:l}=t,{props:i,children:c,patchFlag:h}=a,d=l.emitsOptions;if(a.dirs||a.transition)return!0;if(e&&h>=0){if(h&1024)return!0;if(h&16)return n?ae(n,i,d):!!i;if(h&8){const r=a.dynamicProps;for(let u=0;u<r.length;u++){const v=r[u];if(qi(i,n,v)&&!H2(d,v))return!0}}}else return(o||c)&&(!c||!c.$stable)?!0:n===i?!1:n?i?ae(n,i,d):!0:!!i;return!1}function ae(t,a,e){const n=Object.keys(a);if(n.length!==Object.keys(t).length)return!0;for(let o=0;o<n.length;o++){const l=n[o];if(qi(a,t,l)&&!H2(e,l))return!0}return!1}function qi(t,a,e){const n=t[e],o=a[e];return e==="style"&&L1(n)&&L1(o)?!x0(n,o):n!==o}function sr({vnode:t,parent:a,suspense:e},n){for(;a;){const o=a.subTree;if(o.suspense&&o.suspense.activeBranch===t&&(o.suspense.vnode.el=o.el=n,t=o),o===t)(t=a.vnode).el=n,a=a.parent;else break}e&&e.activeBranch===t&&(e.vnode.el=n)}const Ui={},Ni=()=>Object.create(Ui),Zi=t=>Object.getPrototypeOf(t)===Ui;function nr(t,a,e,n=!1){const o={},l=Ni();t.propsDefaults=Object.create(null),ji(t,a,o,l);for(const i in t.propsOptions[0])i in o||(o[i]=void 0);e?t.props=n?o:hh(o):t.type.props?t.props=o:t.props=l,t.attrs=l}function or(t,a,e,n){const{props:o,attrs:l,vnode:{patchFlag:i}}=t,c=S1(o),[h]=t.propsOptions;let d=!1;if((n||i>0)&&!(i&16)){if(i&8){const r=t.vnode.dynamicProps;for(let u=0;u<r.length;u++){let v=r[u];if(H2(t.emitsOptions,v))continue;const x=a[v];if(h)if($1(l,v))x!==l[v]&&(l[v]=x,d=!0);else{const O=ct(v);o[O]=r0(h,c,O,x,t,!1)}else x!==l[v]&&(l[v]=x,d=!0)}}}else{ji(t,a,o,l)&&(d=!0);let r;for(const u in c)(!a||!$1(a,u)&&((r=Jt(u))===u||!$1(a,r)))&&(h?e&&(e[u]!==void 0||e[r]!==void 0)&&(o[u]=r0(h,c,u,void 0,t,!0)):delete o[u]);if(l!==c)for(const u in l)(!a||!$1(a,u))&&(delete l[u],d=!0)}d&&Et(t.attrs,"set","")}function ji(t,a,e,n){const[o,l]=t.propsOptions;let i=!1,c;if(a)for(let h in a){if($a(h))continue;const d=a[h];let r;o&&$1(o,r=ct(h))?!l||!l.includes(r)?e[r]=d:(c||(c={}))[r]=d:H2(t.emitsOptions,h)||(!(h in n)||d!==n[h])&&(n[h]=d,i=!0)}if(l){const h=S1(e),d=c||P1;for(let r=0;r<l.length;r++){const u=l[r];e[u]=r0(o,h,u,d[u],t,!$1(d,u))}}return i}function r0(t,a,e,n,o,l){const i=t[e];if(i!=null){const c=$1(i,"default");if(c&&n===void 0){const h=i.default;if(i.type!==Function&&!i.skipFactory&&x1(h)){const{propsDefaults:d}=o;if(e in d)n=d[e];else{const r=Wa(o);n=d[e]=h.call(null,a),r()}}else n=h;o.ce&&o.ce._setProp(e,n)}i[0]&&(l&&!c?n=!1:i[1]&&(n===""||n===Jt(e))&&(n=!0))}return n}const lr=new WeakMap;function Wi(t,a,e=!1){const n=e?lr:a.propsCache,o=n.get(t);if(o)return o;const l=t.props,i={},c=[];let h=!1;if(!x1(t)){const r=u=>{h=!0;const[v,x]=Wi(u,a,!0);X1(i,v),x&&c.push(...x)};!e&&a.mixins.length&&a.mixins.forEach(r),t.extends&&r(t.extends),t.mixins&&t.mixins.forEach(r)}if(!l&&!h)return L1(t)&&n.set(t,ma),ma;if(m1(l))for(let r=0;r<l.length;r++){const u=ct(l[r]);ee(u)&&(i[u]=P1)}else if(l)for(const r in l){const u=ct(r);if(ee(u)){const v=l[r],x=i[u]=m1(v)||x1(v)?{type:v}:X1({},v),O=x.type;let z=!1,E=!0;if(m1(O))for(let i1=0;i1<O.length;++i1){const K=O[i1],e1=x1(K)&&K.name;if(e1==="Boolean"){z=!0;break}else e1==="String"&&(E=!1)}else z=x1(O)&&O.name==="Boolean";x[0]=z,x[1]=E,(z||$1(x,"default"))&&c.push(u)}}const d=[i,c];return L1(t)&&n.set(t,d),d}function ee(t){return t[0]!=="$"&&!$a(t)}const $0=t=>t==="_"||t==="_ctx"||t==="$stable",L0=t=>m1(t)?t.map(St):[St(t)],ir=(t,a,e)=>{if(a._n)return a;const n=ft((...o)=>L0(a(...o)),e);return n._c=!1,n},Gi=(t,a,e)=>{const n=t._ctx;for(const o in t){if($0(o))continue;const l=t[o];if(x1(l))a[o]=ir(o,l,n);else if(l!=null){const i=L0(l);a[o]=()=>i}}},Ki=(t,a)=>{const e=L0(a);t.slots.default=()=>e},Xi=(t,a,e)=>{for(const n in a)(e||!$0(n))&&(t[n]=a[n])},cr=(t,a,e)=>{const n=t.slots=Ni();if(t.vnode.shapeFlag&32){const o=a._;o?(Xi(n,a,e),e&&Yl(n,"_",o,!0)):Gi(a,n)}else a&&Ki(t,a)},hr=(t,a,e)=>{const{vnode:n,slots:o}=t;let l=!0,i=P1;if(n.shapeFlag&32){const c=a._;c?e&&c===1?l=!1:Xi(o,a,e):(l=!a.$stable,Gi(a,o)),i=a}else a&&(Ki(t,a),i={default:1});if(l)for(const c in o)!$0(c)&&i[c]==null&&delete o[c]},rt=Mr;function rr(t){return dr(t)}function dr(t,a){const e=x2();e.__VUE__=!0;const{insert:n,remove:o,patchProp:l,createElement:i,createText:c,createComment:h,setText:d,setElementText:r,parentNode:u,nextSibling:v,setScopeId:x=$t,insertStaticContent:O}=t,z=(y,k,R,X=null,j=null,Y=null,d1=void 0,h1=null,V=!!k.dynamicChildren)=>{if(y===k)return;y&&!sa(y,k)&&(X=A1(y),J(y,j,Y,!0),y=null),k.patchFlag===-2&&(V=!1,k.dynamicChildren=null);const{type:g,ref:D,shapeFlag:t1}=k;switch(g){case _2:E(y,k,R,X);break;case it:i1(y,k,R,X);break;case a2:y==null&&K(k,R,X,d1);break;case u1:b(y,k,R,X,j,Y,d1,h1,V);break;default:t1&1?q(y,k,R,X,j,Y,d1,h1,V):t1&6?B(y,k,R,X,j,Y,d1,h1,V):(t1&64||t1&128)&&g.process(y,k,R,X,j,Y,d1,h1,V,q1)}D!=null&&j?Da(D,y&&y.ref,Y,k||y,!k):D==null&&y&&y.ref!=null&&Da(y.ref,null,Y,y,!0)},E=(y,k,R,X)=>{if(y==null)n(k.el=c(k.children),R,X);else{const j=k.el=y.el;k.children!==y.children&&d(j,k.children)}},i1=(y,k,R,X)=>{y==null?n(k.el=h(k.children||""),R,X):k.el=y.el},K=(y,k,R,X)=>{[y.el,y.anchor]=O(y.children,k,R,X,y.el,y.anchor)},e1=({el:y,anchor:k},R,X)=>{let j;for(;y&&y!==k;)j=v(y),n(y,R,X),y=j;n(k,R,X)},A=({el:y,anchor:k})=>{let R;for(;y&&y!==k;)R=v(y),o(y),y=R;o(k)},q=(y,k,R,X,j,Y,d1,h1,V)=>{if(k.type==="svg"?d1="svg":k.type==="math"&&(d1="mathml"),y==null)Z(k,R,X,j,Y,d1,h1,V);else{const g=y.el&&y.el._isVueCE?y.el:null;try{g&&g._beginPatch(),S(y,k,j,Y,d1,h1,V)}finally{g&&g._endPatch()}}},Z=(y,k,R,X,j,Y,d1,h1)=>{let V,g;const{props:D,shapeFlag:t1,transition:$,dirs:p}=y;if(V=y.el=i(y.type,Y,D&&D.is,D),t1&8?r(V,y.children):t1&16&&N(y.children,V,null,X,j,B2(y,Y),d1,h1),p&&Qt(y,null,X,"created"),s1(V,y,y.scopeId,d1,X),D){for(const M1 in D)M1!=="value"&&!$a(M1)&&l(V,M1,null,D[M1],Y,X);"value"in D&&l(V,"value",null,D.value,Y),(g=D.onVnodeBeforeMount)&&At(g,X,y)}p&&Qt(y,null,X,"beforeMount");const L=pr(j,$);L&&$.beforeEnter(V),n(V,k,R),((g=D&&D.onVnodeMounted)||L||p)&&rt(()=>{try{g&&At(g,X,y),L&&$.enter(V),p&&Qt(y,null,X,"mounted")}finally{}},j)},s1=(y,k,R,X,j)=>{if(R&&x(y,R),X)for(let Y=0;Y<X.length;Y++)x(y,X[Y]);if(j){let Y=j.subTree;if(k===Y||tc(Y.type)&&(Y.ssContent===k||Y.ssFallback===k)){const d1=j.vnode;s1(y,d1,d1.scopeId,d1.slotScopeIds,j.parent)}}},N=(y,k,R,X,j,Y,d1,h1,V=0)=>{for(let g=V;g<y.length;g++){const D=y[g]=h1?It(y[g]):St(y[g]);z(null,D,k,R,X,j,Y,d1,h1)}},S=(y,k,R,X,j,Y,d1)=>{const h1=k.el=y.el;let{patchFlag:V,dynamicChildren:g,dirs:D}=k;V|=y.patchFlag&16;const t1=y.props||P1,$=k.props||P1;let p;if(R&&ta(R,!1),(p=$.onVnodeBeforeUpdate)&&At(p,R,k,y),D&&Qt(k,y,R,"beforeUpdate"),R&&ta(R,!0),g&&(!y.dynamicChildren||y.dynamicChildren.length!==g.length)&&(V=0,d1=!1,g=null),(t1.innerHTML&&$.innerHTML==null||t1.textContent&&$.textContent==null)&&r(h1,""),g?U(y.dynamicChildren,g,h1,R,X,B2(k,j),Y):d1||C(y,k,h1,null,R,X,B2(k,j),Y,!1),V>0){if(V&16)T(h1,t1,$,R,j);else if(V&2&&t1.class!==$.class&&l(h1,"class",null,$.class,j),V&4&&l(h1,"style",t1.style,$.style,j),V&8){const L=k.dynamicProps;for(let M1=0;M1<L.length;M1++){const y1=L[M1],C1=t1[y1],T1=$[y1];(T1!==C1||y1==="value")&&l(h1,y1,C1,T1,j,R)}}V&1&&y.children!==k.children&&r(h1,k.children)}else!d1&&g==null&&T(h1,t1,$,R,j);((p=$.onVnodeUpdated)||D)&&rt(()=>{p&&At(p,R,k,y),D&&Qt(k,y,R,"updated")},X)},U=(y,k,R,X,j,Y,d1)=>{for(let h1=0;h1<k.length;h1++){const V=y[h1],g=k[h1],D=V.el&&(V.type===u1||!sa(V,g)||V.shapeFlag&198)?u(V.el):R;z(V,g,D,null,X,j,Y,d1,!0)}},T=(y,k,R,X,j)=>{if(k!==R){if(k!==P1)for(const Y in k)!$a(Y)&&!(Y in R)&&l(y,Y,k[Y],null,j,X);for(const Y in R){if($a(Y))continue;const d1=R[Y],h1=k[Y];d1!==h1&&Y!=="value"&&l(y,Y,h1,d1,j,X)}"value"in R&&l(y,"value",k.value,R.value,j)}},b=(y,k,R,X,j,Y,d1,h1,V)=>{const g=k.el=y?y.el:c(""),D=k.anchor=y?y.anchor:c("");let{patchFlag:t1,dynamicChildren:$,slotScopeIds:p}=k;p&&(h1=h1?h1.concat(p):p),y==null?(n(g,R,X),n(D,R,X),N(k.children||[],R,D,j,Y,d1,h1,V)):t1>0&&t1&64&&$&&y.dynamicChildren&&y.dynamicChildren.length===$.length?(U(y.dynamicChildren,$,R,j,Y,d1,h1),(k.key!=null||j&&k===j.subTree)&&Ji(y,k,!0)):C(y,k,R,D,j,Y,d1,h1,V)},B=(y,k,R,X,j,Y,d1,h1,V)=>{k.slotScopeIds=h1,y==null?k.shapeFlag&512?j.ctx.activate(k,R,X,d1,V):w(k,R,X,j,Y,d1,V):m(y,k,V)},w=(y,k,R,X,j,Y,d1)=>{const h1=y.component=br(y,X,j);if(A2(y)&&(h1.ctx.renderer=q1),kr(h1,!1,d1),h1.asyncDep){if(j&&j.registerDep(h1,_,d1),!y.el){const V=h1.subTree=H1(it);i1(null,V,k,R),y.placeholder=V.el}}else _(h1,y,k,R,j,Y,d1)},m=(y,k,R)=>{const X=k.component=y.component;if(er(y,k,R))if(X.asyncDep&&!X.asyncResolved){o1(X,k,R);return}else X.next=k,X.update();else k.el=y.el,X.vnode=k},_=(y,k,R,X,j,Y,d1)=>{const h1=()=>{if(y.isMounted){let{next:t1,bu:$,u:p,parent:L,vnode:M1}=y;{const U1=Yi(y);if(U1){t1&&(t1.el=M1.el,o1(y,t1,d1)),U1.asyncDep.then(()=>{rt(()=>{y.isUnmounted||g()},j)});return}}let y1=t1,C1;ta(y,!1),t1?(t1.el=M1.el,o1(y,t1,d1)):t1=M1,$&&t2($),(C1=t1.props&&t1.props.onVnodeBeforeUpdate)&&At(C1,L,t1,M1),ta(y,!0);const T1=te(y),I1=y.subTree;y.subTree=T1,z(I1,T1,u(I1.el),A1(I1),y,j,Y),t1.el=T1.el,y1===null&&sr(y,T1.el),p&&rt(p,j),(C1=t1.props&&t1.props.onVnodeUpdated)&&rt(()=>At(C1,L,t1,M1),j)}else{let t1;const{el:$,props:p}=k,{bm:L,m:M1,parent:y1,root:C1,type:T1}=y,I1=Oa(k);ta(y,!1),L&&t2(L),!I1&&(t1=p&&p.onVnodeBeforeMount)&&At(t1,y1,k),ta(y,!0);{C1.ce&&C1.ce._hasShadowRoot()&&C1.ce._injectChildStyle(T1,y.parent?y.parent.type:void 0);const U1=y.subTree=te(y);z(null,U1,R,X,y,j,Y),k.el=U1.el}if(M1&&rt(M1,j),!I1&&(t1=p&&p.onVnodeMounted)){const U1=k;rt(()=>At(t1,y1,U1),j)}(k.shapeFlag&256||y1&&Oa(y1.vnode)&&y1.vnode.shapeFlag&256)&&y.a&&rt(y.a,j),y.isMounted=!0,k=R=X=null}};y.scope.on();const V=y.effect=new oi(h1);y.scope.off();const g=y.update=V.run.bind(V),D=y.job=V.runIfDirty.bind(V);D.i=y,D.id=y.uid,V.scheduler=()=>S0(D),ta(y,!0),g()},o1=(y,k,R)=>{k.component=y;const X=y.vnode.props;y.vnode=k,y.next=null,or(y,k.props,X,R),hr(y,k.children,R),Tt(),Z0(y),Pt()},C=(y,k,R,X,j,Y,d1,h1,V=!1)=>{const g=y&&y.children,D=y?y.shapeFlag:0,t1=k.children,{patchFlag:$,shapeFlag:p}=k;if($>0){if($&128){G(g,t1,R,X,j,Y,d1,h1,V);return}else if($&256){F(g,t1,R,X,j,Y,d1,h1,V);return}}p&8?(D&16&&_1(g,j,Y),t1!==g&&r(R,t1)):D&16?p&16?G(g,t1,R,X,j,Y,d1,h1,V):_1(g,j,Y,!0):(D&8&&r(R,""),p&16&&N(t1,R,X,j,Y,d1,h1,V))},F=(y,k,R,X,j,Y,d1,h1,V)=>{y=y||ma,k=k||ma;const g=y.length,D=k.length,t1=Math.min(g,D);let $;for($=0;$<t1;$++){const p=k[$]=V?It(k[$]):St(k[$]);z(y[$],p,R,null,j,Y,d1,h1,V)}g>D?_1(y,j,Y,!0,!1,t1):N(k,R,X,j,Y,d1,h1,V,t1)},G=(y,k,R,X,j,Y,d1,h1,V)=>{let g=0;const D=k.length;let t1=y.length-1,$=D-1;for(;g<=t1&&g<=$;){const p=y[g],L=k[g]=V?It(k[g]):St(k[g]);if(sa(p,L))z(p,L,R,null,j,Y,d1,h1,V);else break;g++}for(;g<=t1&&g<=$;){const p=y[t1],L=k[$]=V?It(k[$]):St(k[$]);if(sa(p,L))z(p,L,R,null,j,Y,d1,h1,V);else break;t1--,$--}if(g>t1){if(g<=$){const p=$+1,L=p<D?k[p].el:X;for(;g<=$;)z(null,k[g]=V?It(k[g]):St(k[g]),R,L,j,Y,d1,h1,V),g++}}else if(g>$)for(;g<=t1;)J(y[g],j,Y,!0),g++;else{const p=g,L=g,M1=new Map;for(g=L;g<=$;g++){const z1=k[g]=V?It(k[g]):St(k[g]);z1.key!=null&&M1.set(z1.key,g)}let y1,C1=0;const T1=$-L+1;let I1=!1,U1=0;const Y1=new Array(T1);for(g=0;g<T1;g++)Y1[g]=0;for(g=p;g<=t1;g++){const z1=y[g];if(C1>=T1){J(z1,j,Y,!0);continue}let E1;if(z1.key!=null)E1=M1.get(z1.key);else for(y1=L;y1<=$;y1++)if(Y1[y1-L]===0&&sa(z1,k[y1])){E1=y1;break}E1===void 0?J(z1,j,Y,!0):(Y1[E1-L]=g+1,E1>=U1?U1=E1:I1=!0,z(z1,k[E1],R,null,j,Y,d1,h1,V),C1++)}const wt=I1?ur(Y1):ma;for(y1=wt.length-1,g=T1-1;g>=0;g--){const z1=L+g,E1=k[z1],Yt=k[z1+1],Zt=z1+1<D?Yt.el||Qi(Yt):X;Y1[g]===0?z(null,E1,R,Zt,j,Y,d1,h1,V):I1&&(y1<0||g!==wt[y1]?n1(E1,R,Zt,2):y1--)}}},n1=(y,k,R,X,j=null)=>{const{el:Y,type:d1,transition:h1,children:V,shapeFlag:g}=y;if(g&6){n1(y.component.subTree,k,R,X);return}if(g&128){y.suspense.move(k,R,X);return}if(g&64){d1.move(y,k,R,q1);return}if(d1===u1){n(Y,k,R);for(let t1=0;t1<V.length;t1++)n1(V[t1],k,R,X);n(y.anchor,k,R);return}if(d1===a2){e1(y,k,R);return}if(X!==2&&g&1&&h1)if(X===0)h1.persisted&&!Y[vt]?n(Y,k,R):(h1.beforeEnter(Y),n(Y,k,R),rt(()=>h1.enter(Y),j));else{const{leave:t1,delayLeave:$,afterLeave:p}=h1,L=()=>{y.ctx.isUnmounted?o(Y):n(Y,k,R)},M1=()=>{const y1=Y._isLeaving||!!Y[vt];Y._isLeaving&&Y[vt](!0),h1.persisted&&!y1?L():t1(Y,()=>{L(),p&&p()})};$?$(Y,L,M1):M1()}else n(Y,k,R)},J=(y,k,R,X=!1,j=!1)=>{const{type:Y,props:d1,ref:h1,children:V,dynamicChildren:g,shapeFlag:D,patchFlag:t1,dirs:$,cacheIndex:p,memo:L}=y;if(t1===-2&&(j=!1),h1!=null&&(Tt(),Da(h1,null,R,y,!0),Pt()),p!=null&&(k.renderCache[p]=void 0),D&256){k.ctx.deactivate(y);return}const M1=D&1&&$,y1=!Oa(y);let C1;if(y1&&(C1=d1&&d1.onVnodeBeforeUnmount)&&At(C1,k,y),D&6)b1(y.component,R,X);else{if(D&128){y.suspense.unmount(R,X);return}M1&&Qt(y,null,k,"beforeUnmount"),D&64?y.type.remove(y,k,R,q1,X):g&&!g.hasOnce&&(Y!==u1||t1>0&&t1&64)?_1(g,k,R,!1,!0):(Y===u1&&t1&384||!j&&D&16)&&_1(V,k,R),X&&P(y)}const T1=L!=null&&p==null;(y1&&(C1=d1&&d1.onVnodeUnmounted)||M1||T1)&&rt(()=>{C1&&At(C1,k,y),M1&&Qt(y,null,k,"unmounted"),T1&&(y.el=null)},R)},P=y=>{const{type:k,el:R,anchor:X,transition:j}=y;if(k===u1){r1(R,X);return}if(k===a2){A(y);return}const Y=()=>{o(R),j&&!j.persisted&&j.afterLeave&&j.afterLeave()};if(y.shapeFlag&1&&j&&!j.persisted){const{leave:d1,delayLeave:h1}=j,V=()=>d1(R,Y);h1?h1(y.el,Y,V):V()}else Y()},r1=(y,k)=>{let R;for(;y!==k;)R=v(y),o(y),y=R;o(k)},b1=(y,k,R)=>{const{bum:X,scope:j,job:Y,subTree:d1,um:h1,m:V,a:g}=y;se(V),se(g),X&&t2(X),j.stop(),Y&&(Y.flags|=8,J(d1,y,k,R)),h1&&rt(h1,k),rt(()=>{y.isUnmounted=!0},k)},_1=(y,k,R,X=!1,j=!1,Y=0)=>{for(let d1=Y;d1<y.length;d1++)J(y[d1],k,R,X,j)},A1=y=>{if(y.shapeFlag&6)return A1(y.component.subTree);if(y.shapeFlag&128)return y.suspense.next();const k=v(y.anchor||y.el),R=k&&k[Sh];return R?v(R):k};let j1=!1;const W1=(y,k,R)=>{let X;y==null?k._vnode&&(J(k._vnode,null,null,!0),X=k._vnode.component):z(k._vnode||null,y,k,null,null,null,R),k._vnode=y,j1||(j1=!0,Z0(X),ki(),j1=!1)},q1={p:z,um:J,m:n1,r:P,mt:w,mc:N,pc:C,pbc:U,n:A1,o:t};return{render:W1,hydrate:void 0,createApp:Xh(W1)}}function B2({type:t,props:a},e){return e==="svg"&&t==="foreignObject"||e==="mathml"&&t==="annotation-xml"&&a&&a.encoding&&a.encoding.includes("html")?void 0:e}function ta({effect:t,job:a},e){e?(t.flags|=32,a.flags|=4):(t.flags&=-33,a.flags&=-5)}function pr(t,a){return(!t||t&&!t.pendingBranch)&&a&&!a.persisted}function Ji(t,a,e=!1){const n=t.children,o=a.children;if(m1(n)&&m1(o))for(let l=0;l<n.length;l++){const i=n[l];let c=o[l];c.shapeFlag&1&&!c.dynamicChildren&&((c.patchFlag<=0||c.patchFlag===32)&&(c=o[l]=It(o[l]),c.el=i.el),!e&&c.patchFlag!==-2&&Ji(i,c)),c.type===_2&&(c.patchFlag===-1&&(c=o[l]=It(c)),c.el=i.el),c.type===it&&!c.el&&(c.el=i.el)}}function ur(t){const a=t.slice(),e=[0];let n,o,l,i,c;const h=t.length;for(n=0;n<h;n++){const d=t[n];if(d!==0){if(o=e[e.length-1],t[o]<d){a[n]=o,e.push(n);continue}for(l=0,i=e.length-1;l<i;)c=l+i>>1,t[e[c]]<d?l=c+1:i=c;d<t[e[l]]&&(l>0&&(a[n]=e[l-1]),e[l]=n)}}for(l=e.length,i=e[l-1];l-- >0;)e[l]=i,i=a[i];return e}function Yi(t){const a=t.subTree.component;if(a)return a.asyncDep&&!a.asyncResolved?a:Yi(a)}function se(t){if(t)for(let a=0;a<t.length;a++)t[a].flags|=8}function Qi(t){if(t.placeholder)return t.placeholder;const a=t.component;return a?Qi(a.subTree):null}const tc=t=>t.__isSuspense;function Mr(t,a){a&&a.pendingBranch?m1(t)?a.effects.push(...t):a.effects.push(t):kh(t)}const u1=Symbol.for("v-fgt"),_2=Symbol.for("v-txt"),it=Symbol.for("v-cmt"),a2=Symbol.for("v-stc"),Ra=[];let pt=null;function M(t=!1){Ra.push(pt=t?null:[])}function vr(){Ra.pop(),pt=Ra[Ra.length-1]||null}let Ua=1;function h2(t,a=!1){Ua+=t,t<0&&pt&&a&&(pt.hasOnce=!0)}function ac(t){return t.dynamicChildren=Ua>0?pt||ma:null,vr(),Ua>0&&pt&&pt.push(t),t}function f(t,a,e,n,o,l){return ac(s(t,a,e,n,o,l,!0))}function Nt(t,a,e,n,o){return ac(H1(t,a,e,n,o,!0))}function r2(t){return t?t.__v_isVNode===!0:!1}function sa(t,a){return t.type===a.type&&t.key===a.key}const ec=({key:t})=>t??null,e2=({ref:t,ref_key:a,ref_for:e})=>(typeof t=="number"&&(t=""+t),t!=null?R1(t)||F1(t)||x1(t)?{i:dt,r:t,k:a,f:!!e}:t:null);function s(t,a=null,e=null,n=0,o=null,l=t===u1?0:1,i=!1,c=!1){const h={__v_isVNode:!0,__v_skip:!0,type:t,props:a,key:a&&ec(a),ref:a&&e2(a),scopeId:Ai,slotScopeIds:null,children:e,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:l,patchFlag:n,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:dt};return c?(d2(h,e),l&128&&t.normalize(h)):e&&(h.shapeFlag|=R1(e)?8:16),Ua>0&&!i&&pt&&(h.patchFlag>0||l&6)&&h.patchFlag!==32&&pt.push(h),h}const H1=fr;function fr(t,a=null,e=null,n=0,o=null,l=!1){if((!t||t===Ri)&&(t=it),r2(t)){const c=Xt(t,a,!0);return e&&d2(c,e),Ua>0&&!l&&pt&&(c.shapeFlag&6?pt[pt.indexOf(t)]=c:pt.push(c)),c.patchFlag=-2,c}if(_r(t)&&(t=t.__vccOpts),a){a=mr(a);let{class:c,style:h}=a;c&&!R1(c)&&(a.class=V1(c)),L1(h)&&(k2(h)&&!m1(h)&&(h=X1({},h)),a.style=f1(h))}const i=R1(t)?1:tc(t)?128:_i(t)?64:L1(t)?4:x1(t)?2:0;return s(t,a,e,n,o,i,l,!0)}function mr(t){return t?k2(t)||Zi(t)?X1({},t):t:null}function Xt(t,a,e=!1,n=!1){const{props:o,ref:l,patchFlag:i,children:c,transition:h}=t,d=a?yr(o||{},a):o,r={__v_isVNode:!0,__v_skip:!0,type:t.type,props:d,key:d&&ec(d),ref:a&&a.ref?e&&l?m1(l)?l.concat(e2(a)):[l,e2(a)]:e2(a):l,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:c,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:a&&t.type!==u1?i===-1?16:i|16:i,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:h,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Xt(t.ssContent),ssFallback:t.ssFallback&&Xt(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce};return h&&n&&ca(r,h.clone(r)),r}function J1(t=" ",a=0){return H1(_2,null,t,a)}function tt(t,a){const e=H1(a2,null,t);return e.staticCount=a,e}function W(t="",a=!1){return a?(M(),Nt(it,null,t)):H1(it,null,t)}function St(t){return t==null||typeof t=="boolean"?H1(it):m1(t)?H1(u1,null,t.slice()):r2(t)?It(t):H1(_2,null,String(t))}function It(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Xt(t)}function d2(t,a){let e=0;const{shapeFlag:n}=t;if(a==null)a=null;else if(m1(a))e=16;else if(typeof a=="object")if(n&65){const o=a.default;o&&(o._c&&(o._d=!1),d2(t,o()),o._c&&(o._d=!0));return}else{e=32;const o=a._;!o&&!Zi(a)?a._ctx=dt:o===3&&dt&&(dt.slots._===1?a._=1:(a._=2,t.patchFlag|=1024))}else if(x1(a)){if(n&65){d2(t,{default:a});return}a={default:a,_ctx:dt},e=32}else a=String(a),n&64?(e=16,a=[J1(a)]):e=8;t.children=a,t.shapeFlag|=e}function yr(...t){const a={};for(let e=0;e<t.length;e++){const n=t[e];for(const o in n)if(o==="class")a.class!==n.class&&(a.class=V1([a.class,n.class]));else if(o==="style")a.style=f1([a.style,n.style]);else if(v2(o)){const l=a[o],i=n[o];i&&l!==i&&!(m1(l)&&l.includes(i))?a[o]=l?[].concat(l,i):i:i==null&&l==null&&!f2(o)&&(a[o]=i)}else o!==""&&(a[o]=n[o])}return a}function At(t,a,e,n=null){yt(t,a,7,[e,n])}const gr=Bi();let xr=0;function br(t,a,e){const n=t.type,o=(a?a.appContext:t.appContext)||gr,l={uid:xr++,vnode:t,type:n,parent:a,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new ei(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:a?a.provides:Object.create(o.provides),ids:a?a.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Wi(n,o),emitsOptions:Fi(n,o),emit:null,emitted:null,propsDefaults:P1,inheritAttrs:n.inheritAttrs,ctx:P1,data:P1,props:P1,attrs:P1,slots:P1,refs:P1,setupState:P1,setupContext:null,suspense:e,suspenseId:e?e.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return l.ctx={_:l},l.root=a?a.root:l,l.emit=Yh.bind(null,l),t.ce&&t.ce(l),l}let et=null;const S2=()=>et||dt;let p2,d0;{const t=x2(),a=(e,n)=>{let o;return(o=t[e])||(o=t[e]=[]),o.push(n),l=>{o.length>1?o.forEach(i=>i(l)):o[0](l)}};p2=a("__VUE_INSTANCE_SETTERS__",e=>et=e),d0=a("__VUE_SSR_SETTERS__",e=>Na=e)}const Wa=t=>{const a=et;return p2(t),t.scope.on(),()=>{t.scope.off(),p2(a)}},ne=()=>{et&&et.scope.off(),p2(null)};function sc(t){return t.vnode.shapeFlag&4}let Na=!1;function kr(t,a=!1,e=!1){a&&d0(a);const{props:n,children:o}=t.vnode,l=sc(t);nr(t,n,l,a),cr(t,o,e||a);const i=l?wr(t,a):void 0;return a&&d0(!1),i}function wr(t,a){const e=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,Uh);const{setup:n}=e;if(n){Tt();const o=t.setupContext=n.length>1?Cr(t):null,l=Wa(t),i=ja(n,t,0,[t.props,o]),c=Kl(i);if(Pt(),l(),(c||t.sp)&&!Oa(t)&&Pi(t),c){if(i.then(ne,ne),a)return i.then(h=>{oe(t,h)}).catch(h=>{w2(h,t,0)});t.asyncDep=i}else oe(t,i)}else nc(t)}function oe(t,a,e){x1(a)?t.type.__ssrInlineRender?t.ssrRender=a:t.render=a:L1(a)&&(t.setupState=gi(a)),nc(t)}function nc(t,a,e){const n=t.type;t.render||(t.render=n.render||$t);{const o=Wa(t);Tt();try{Nh(t)}finally{Pt(),o()}}}const Ar={get(t,a){return at(t,"get",""),t[a]}};function Cr(t){const a=e=>{t.exposed=e||{}};return{attrs:new Proxy(t.attrs,Ar),slots:t.slots,emit:t.emit,expose:a}}function V2(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(gi(_0(t.exposed)),{get(a,e){if(e in a)return a[e];if(e in za)return za[e](t)},has(a,e){return e in a||e in za}})):t.proxy}function Hr(t,a=!0){return x1(t)?t.displayName||t.name:t.name||a&&t.__name}function _r(t){return x1(t)&&"__vccOpts"in t}const Q=(t,a)=>mh(t,a,Na);function Sr(t,a,e){try{h2(-1);const n=arguments.length;return n===2?L1(a)&&!m1(a)?r2(a)?H1(t,null,[a]):H1(t,a):H1(t,null,a):(n>3?e=Array.prototype.slice.call(arguments,2):n===3&&r2(e)&&(e=[e]),H1(t,a,e))}finally{h2(1)}}const Vr="3.5.39";/**
* @vue/runtime-dom v3.5.39
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let p0;const le=typeof window<"u"&&window.trustedTypes;if(le)try{p0=le.createPolicy("vue",{createHTML:t=>t})}catch{}const oc=p0?t=>p0.createHTML(t):t=>t,$r="http://www.w3.org/2000/svg",Lr="http://www.w3.org/1998/Math/MathML",Rt=typeof document<"u"?document:null,ie=Rt&&Rt.createElement("template"),Tr={insert:(t,a,e)=>{a.insertBefore(t,e||null)},remove:t=>{const a=t.parentNode;a&&a.removeChild(t)},createElement:(t,a,e,n)=>{const o=a==="svg"?Rt.createElementNS($r,t):a==="mathml"?Rt.createElementNS(Lr,t):e?Rt.createElement(t,{is:e}):Rt.createElement(t);return t==="select"&&n&&n.multiple!=null&&o.setAttribute("multiple",n.multiple),o},createText:t=>Rt.createTextNode(t),createComment:t=>Rt.createComment(t),setText:(t,a)=>{t.nodeValue=a},setElementText:(t,a)=>{t.textContent=a},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>Rt.querySelector(t),setScopeId(t,a){t.setAttribute(a,"")},insertStaticContent(t,a,e,n,o,l){const i=e?e.previousSibling:a.lastChild;if(o&&(o===l||o.nextSibling))for(;a.insertBefore(o.cloneNode(!0),e),!(o===l||!(o=o.nextSibling)););else{ie.innerHTML=oc(n==="svg"?`<svg>${t}</svg>`:n==="mathml"?`<math>${t}</math>`:t);const c=ie.content;if(n==="svg"||n==="mathml"){const h=c.firstChild;for(;h.firstChild;)c.appendChild(h.firstChild);c.removeChild(h)}a.insertBefore(c,e)}return[i?i.nextSibling:a.firstChild,e?e.previousSibling:a.lastChild]}},jt="transition",_a="animation",wa=Symbol("_vtc"),lc={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},ic=X1({},Vi,lc),Pr=t=>(t.displayName="Transition",t.props=ic,t),Lt=Pr((t,{slots:a})=>Sr($h,cc(t),a)),aa=(t,a=[])=>{m1(t)?t.forEach(e=>e(...a)):t&&t(...a)},ce=t=>t?m1(t)?t.some(a=>a.length>1):t.length>1:!1;function cc(t){const a={};for(const b in t)b in lc||(a[b]=t[b]);if(t.css===!1)return a;const{name:e="v",type:n,duration:o,enterFromClass:l=`${e}-enter-from`,enterActiveClass:i=`${e}-enter-active`,enterToClass:c=`${e}-enter-to`,appearFromClass:h=l,appearActiveClass:d=i,appearToClass:r=c,leaveFromClass:u=`${e}-leave-from`,leaveActiveClass:v=`${e}-leave-active`,leaveToClass:x=`${e}-leave-to`}=t,O=Dr(o),z=O&&O[0],E=O&&O[1],{onBeforeEnter:i1,onEnter:K,onEnterCancelled:e1,onLeave:A,onLeaveCancelled:q,onBeforeAppear:Z=i1,onAppear:s1=K,onAppearCancelled:N=e1}=a,S=(b,B,w,m)=>{b._enterCancelled=m,Wt(b,B?r:c),Wt(b,B?d:i),w&&w()},U=(b,B)=>{b._isLeaving=!1,Wt(b,u),Wt(b,x),Wt(b,v),B&&B()},T=b=>(B,w)=>{const m=b?s1:K,_=()=>S(B,b,w);aa(m,[B,_]),he(()=>{Wt(B,b?h:l),Ct(B,b?r:c),ce(m)||re(B,n,z,_)})};return X1(a,{onBeforeEnter(b){aa(i1,[b]),Ct(b,l),Ct(b,i)},onBeforeAppear(b){aa(Z,[b]),Ct(b,h),Ct(b,d)},onEnter:T(!1),onAppear:T(!0),onLeave(b,B){b._isLeaving=!0;const w=()=>U(b,B);Ct(b,u),b._enterCancelled?(Ct(b,v),u0(b)):(u0(b),Ct(b,v)),he(()=>{b._isLeaving&&(Wt(b,u),Ct(b,x),ce(A)||re(b,n,E,w))}),aa(A,[b,w])},onEnterCancelled(b){S(b,!1,void 0,!0),aa(e1,[b])},onAppearCancelled(b){S(b,!0,void 0,!0),aa(N,[b])},onLeaveCancelled(b){U(b),aa(q,[b])}})}function Dr(t){if(t==null)return null;if(L1(t))return[F2(t.enter),F2(t.leave)];{const a=F2(t);return[a,a]}}function F2(t){return zc(t)}function Ct(t,a){a.split(/\s+/).forEach(e=>e&&t.classList.add(e)),(t[wa]||(t[wa]=new Set)).add(a)}function Wt(t,a){a.split(/\s+/).forEach(n=>n&&t.classList.remove(n));const e=t[wa];e&&(e.delete(a),e.size||(t[wa]=void 0))}function he(t){requestAnimationFrame(()=>{requestAnimationFrame(t)})}let Or=0;function re(t,a,e,n){const o=t._endId=++Or,l=()=>{o===t._endId&&n()};if(e!=null)return setTimeout(l,e);const{type:i,timeout:c,propCount:h}=hc(t,a);if(!i)return n();const d=i+"end";let r=0;const u=()=>{t.removeEventListener(d,v),l()},v=x=>{x.target===t&&++r>=h&&u()};setTimeout(()=>{r<h&&u()},c+1),t.addEventListener(d,v)}function hc(t,a){const e=window.getComputedStyle(t),n=O=>(e[O]||"").split(", "),o=n(`${jt}Delay`),l=n(`${jt}Duration`),i=de(o,l),c=n(`${_a}Delay`),h=n(`${_a}Duration`),d=de(c,h);let r=null,u=0,v=0;a===jt?i>0&&(r=jt,u=i,v=l.length):a===_a?d>0&&(r=_a,u=d,v=h.length):(u=Math.max(i,d),r=u>0?i>d?jt:_a:null,v=r?r===jt?l.length:h.length:0);const x=r===jt&&/\b(?:transform|all)(?:,|$)/.test(n(`${jt}Property`).toString());return{type:r,timeout:u,propCount:v,hasTransform:x}}function de(t,a){for(;t.length<a.length;)t=t.concat(t);return Math.max(...a.map((e,n)=>pe(e)+pe(t[n])))}function pe(t){return t==="auto"?0:Number(t.slice(0,-1).replace(",","."))*1e3}function u0(t){return(t?t.ownerDocument:document).body.offsetHeight}function zr(t,a,e){const n=t[wa];n&&(a=(a?[a,...n]:[...n]).join(" ")),a==null?t.removeAttribute("class"):e?t.setAttribute("class",a):t.className=a}const ue=Symbol("_vod"),rc=Symbol("_vsh"),Rr=Symbol(""),Ir=/(?:^|;)\s*display\s*:/;function Er(t,a,e){const n=t.style,o=R1(e);let l=!1;if(e&&!o){if(a)if(R1(a))for(const i of a.split(";")){const c=i.slice(0,i.indexOf(":")).trim();e[c]==null&&Va(n,c,"")}else for(const i in a)e[i]==null&&Va(n,i,"");for(const i in e){i==="display"&&(l=!0);const c=e[i];c!=null?Fr(t,i,!R1(a)&&a?a[i]:void 0,c)||Va(n,i,c):Va(n,i,"")}}else if(o){if(a!==e){const i=n[Rr];i&&(e+=";"+i),n.cssText=e,l=Ir.test(e)}}else a&&t.removeAttribute("style");ue in t&&(t[ue]=l?n.display:"",t[rc]&&(n.display="none"))}const Me=/\s*!important$/;function Va(t,a,e){if(m1(e))e.forEach(n=>Va(t,a,n));else if(e==null&&(e=""),a.startsWith("--"))t.setProperty(a,e);else{const n=Br(t,a);Me.test(e)?t.setProperty(Jt(n),e.replace(Me,""),"important"):t[n]=e}}const ve=["Webkit","Moz","ms"],q2={};function Br(t,a){const e=q2[a];if(e)return e;let n=ct(a);if(n!=="filter"&&n in t)return q2[a]=n;n=g2(n);for(let o=0;o<ve.length;o++){const l=ve[o]+n;if(l in t)return q2[a]=l}return a}function Fr(t,a,e,n){return t.tagName==="TEXTAREA"&&(a==="width"||a==="height")&&R1(n)&&e===n}const fe="http://www.w3.org/1999/xlink";function me(t,a,e,n,o,l=qc(a)){n&&a.startsWith("xlink:")?e==null?t.removeAttributeNS(fe,a.slice(6,a.length)):t.setAttributeNS(fe,a,e):e==null||l&&!Ql(e)?t.removeAttribute(a):t.setAttribute(a,l?"":mt(e)?String(e):e)}function ye(t,a,e,n,o){if(a==="innerHTML"||a==="textContent"){e!=null&&(t[a]=a==="innerHTML"?oc(e):e);return}const l=t.tagName;if(a==="value"&&l!=="PROGRESS"&&!l.includes("-")){const c=l==="OPTION"?t.getAttribute("value")||"":t.value,h=e==null?t.type==="checkbox"?"on":"":String(e);(c!==h||!("_value"in t))&&(t.value=h),e==null&&t.removeAttribute(a),t._value=e;return}let i=!1;if(e===""||e==null){const c=typeof t[a];c==="boolean"?e=Ql(e):e==null&&c==="string"?(e="",i=!0):c==="number"&&(e=0,i=!0)}try{t[a]=e}catch{}i&&t.removeAttribute(o||a)}function fa(t,a,e,n){t.addEventListener(a,e,n)}function qr(t,a,e,n){t.removeEventListener(a,e,n)}const ge=Symbol("_vei");function Ur(t,a,e,n,o=null){const l=t[ge]||(t[ge]={}),i=l[a];if(n&&i)i.value=n;else{const[c,h]=jr(a);if(n){const d=l[a]=Kr(n,o);fa(t,c,d,h)}else i&&(qr(t,c,i,h),l[a]=void 0)}}const Nr=/(Once|Passive|Capture)$/,Zr=/^on:?(?:Once|Passive|Capture)$/;function jr(t){let a,e;for(;(e=t.match(Nr))&&!Zr.test(t);)a||(a={}),t=t.slice(0,t.length-e[1].length),a[e[1].toLowerCase()]=!0;return[t[2]===":"?t.slice(3):Jt(t.slice(2)),a]}let U2=0;const Wr=Promise.resolve(),Gr=()=>U2||(Wr.then(()=>U2=0),U2=Date.now());function Kr(t,a){const e=n=>{if(!n._vts)n._vts=Date.now();else if(n._vts<=e.attached)return;const o=e.value;if(m1(o)){const l=n.stopImmediatePropagation;n.stopImmediatePropagation=()=>{l.call(n),n._stopped=!0};const i=o.slice(),c=[n];for(let h=0;h<i.length&&!n._stopped;h++){const d=i[h];d&&yt(d,a,5,c)}}else yt(o,a,5,[n])};return e.value=t,e.attached=Gr(),e}const xe=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,Xr=(t,a,e,n,o,l)=>{const i=o==="svg";a==="class"?zr(t,n,i):a==="style"?Er(t,e,n):v2(a)?f2(a)||Ur(t,a,e,n,l):(a[0]==="."?(a=a.slice(1),!0):a[0]==="^"?(a=a.slice(1),!1):Jr(t,a,n,i))?(ye(t,a,n),!t.tagName.includes("-")&&(a==="value"||a==="checked"||a==="selected")&&me(t,a,n,i,l,a!=="value")):t._isVueCE&&(Yr(t,a)||t._def.__asyncLoader&&(/[A-Z]/.test(a)||!R1(n)))?ye(t,ct(a),n,l,a):(a==="true-value"?t._trueValue=n:a==="false-value"&&(t._falseValue=n),me(t,a,n,i))};function Jr(t,a,e,n){if(n)return!!(a==="innerHTML"||a==="textContent"||a in t&&xe(a)&&x1(e));if(a==="spellcheck"||a==="draggable"||a==="translate"||a==="autocorrect"||a==="sandbox"&&t.tagName==="IFRAME"||a==="form"||a==="list"&&t.tagName==="INPUT"||a==="type"&&t.tagName==="TEXTAREA")return!1;if(a==="width"||a==="height"){const o=t.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return xe(a)&&R1(e)?!1:a in t}function Yr(t,a){const e=t._def.props;if(!e)return!1;const n=ct(a);return Array.isArray(e)?e.some(o=>ct(o)===n):Object.keys(e).some(o=>ct(o)===n)}const dc=new WeakMap,pc=new WeakMap,u2=Symbol("_moveCb"),be=Symbol("_enterCb"),Qr=t=>(delete t.props.mode,t),td=Qr({name:"TransitionGroup",props:X1({},ic,{tag:String,moveClass:String}),setup(t,{slots:a}){const e=S2(),n=Si();let o,l;return Oi(()=>{if(!o.length)return;const i=t.moveClass||`${t.name||"v"}-move`;if(!od(o[0].el,e.vnode.el,i)){o=[];return}o.forEach(ed),o.forEach(sd);const c=o.filter(nd);u0(e.vnode.el),c.forEach(h=>{const d=h.el,r=d.style;Ct(d,i),r.transform=r.webkitTransform=r.transitionDuration="";const u=d[u2]=v=>{v&&v.target!==d||(!v||v.propertyName.endsWith("transform"))&&(d.removeEventListener("transitionend",u),d[u2]=null,Wt(d,i))};d.addEventListener("transitionend",u)}),o=[]}),()=>{const i=S1(t),c=cc(i);let h=i.tag||u1;if(o=[],l)for(let d=0;d<l.length;d++){const r=l[d];r.el&&r.el instanceof Element&&!r.el[rc]&&(o.push(r),ca(r,qa(r,c,n,e)),dc.set(r,uc(r.el)))}l=a.default?V0(a.default()):[];for(let d=0;d<l.length;d++){const r=l[d];r.key!=null&&ca(r,qa(r,c,n,e))}return H1(h,null,l)}}}),ad=td;function ed(t){const a=t.el;a[u2]&&a[u2](),a[be]&&a[be]()}function sd(t){pc.set(t,uc(t.el))}function nd(t){const a=dc.get(t),e=pc.get(t),n=a.left-e.left,o=a.top-e.top;if(n||o){const l=t.el,i=l.style,c=l.getBoundingClientRect();let h=1,d=1;return l.offsetWidth&&(h=c.width/l.offsetWidth),l.offsetHeight&&(d=c.height/l.offsetHeight),(!Number.isFinite(h)||h===0)&&(h=1),(!Number.isFinite(d)||d===0)&&(d=1),Math.abs(h-1)<.01&&(h=1),Math.abs(d-1)<.01&&(d=1),i.transform=i.webkitTransform=`translate(${n/h}px,${o/d}px)`,i.transitionDuration="0s",t}}function uc(t){const a=t.getBoundingClientRect();return{left:a.left,top:a.top}}function od(t,a,e){const n=t.cloneNode(),o=t[wa];o&&o.forEach(c=>{c.split(/\s+/).forEach(h=>h&&n.classList.remove(h))}),e.split(/\s+/).forEach(c=>c&&n.classList.add(c)),n.style.display="none";const l=a.nodeType===1?a:a.parentNode;l.appendChild(n);const{hasTransform:i}=hc(n);return l.removeChild(n),i}const ke=t=>{const a=t.props["onUpdate:modelValue"]||!1;return m1(a)?e=>t2(a,e):a};function ld(t){t.target.composing=!0}function we(t){const a=t.target;a.composing&&(a.composing=!1,a.dispatchEvent(new Event("input")))}const N2=Symbol("_assign");function Ae(t,a,e){return a&&(t=t.trim()),e&&(t=g0(t)),t}const ha={created(t,{modifiers:{lazy:a,trim:e,number:n}},o){t[N2]=ke(o);const l=n||o.props&&o.props.type==="number";fa(t,a?"change":"input",i=>{i.target.composing||t[N2](Ae(t.value,e,l))}),(e||l)&&fa(t,"change",()=>{t.value=Ae(t.value,e,l)}),a||(fa(t,"compositionstart",ld),fa(t,"compositionend",we),fa(t,"change",we))},mounted(t,{value:a}){t.value=a??""},beforeUpdate(t,{value:a,oldValue:e,modifiers:{lazy:n,trim:o,number:l}},i){if(t[N2]=ke(i),t.composing)return;const c=(l||t.type==="number")&&!/^0\d/.test(t.value)?g0(t.value):t.value,h=a??"";if(c===h)return;const d=t.getRootNode();(d instanceof Document||d instanceof ShadowRoot)&&d.activeElement===t&&t.type!=="range"&&(n&&a===e||o&&t.value.trim()===h)||(t.value=h)}},id=["ctrl","shift","alt","meta"],cd={stop:t=>t.stopPropagation(),prevent:t=>t.preventDefault(),self:t=>t.target!==t.currentTarget,ctrl:t=>!t.ctrlKey,shift:t=>!t.shiftKey,alt:t=>!t.altKey,meta:t=>!t.metaKey,left:t=>"button"in t&&t.button!==0,middle:t=>"button"in t&&t.button!==1,right:t=>"button"in t&&t.button!==2,exact:(t,a)=>id.some(e=>t[`${e}Key`]&&!a.includes(e))},N1=(t,a)=>{if(!t)return t;const e=t._withMods||(t._withMods={}),n=a.join(".");return e[n]||(e[n]=(o,...l)=>{for(let i=0;i<a.length;i++){const c=cd[a[i]];if(c&&c(o,a))return}return t(o,...l)})},hd={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},rd=(t,a)=>{const e=t._withKeys||(t._withKeys={}),n=a.join(".");return e[n]||(e[n]=o=>{if(!("key"in o))return;const l=Jt(o.key);if(a.some(i=>i===l||hd[i]===l))return t(o)})},dd=X1({patchProp:Xr},Tr);let Ce;function pd(){return Ce||(Ce=rr(dd))}const ud=(...t)=>{const a=pd().createApp(...t),{mount:e}=a;return a.mount=n=>{const o=vd(n);if(!o)return;const l=a._component;!x1(l)&&!l.render&&!l.template&&(l.template=o.innerHTML),o.nodeType===1&&(o.textContent="");const i=e(o,!1,Md(o));return o instanceof Element&&(o.removeAttribute("v-cloak"),o.setAttribute("data-v-app","")),i},a};function Md(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function vd(t){return R1(t)?document.querySelector(t):t}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let Mc;const $2=t=>Mc=t,vc=Symbol();function M0(t){return t&&typeof t=="object"&&Object.prototype.toString.call(t)==="[object Object]"&&typeof t.toJSON!="function"}var Ia;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(Ia||(Ia={}));function fd(){const t=si(!0),a=t.run(()=>c1({}));let e=[],n=[];const o=_0({install(l){$2(o),o._a=l,l.provide(vc,o),l.config.globalProperties.$pinia=o,n.forEach(i=>e.push(i)),n=[]},use(l){return this._a?e.push(l):n.push(l),this},_p:e,_a:null,_e:t,_s:new Map,state:a});return o}const fc=()=>{};function He(t,a,e,n=fc){t.push(a);const o=()=>{const l=t.indexOf(a);l>-1&&(t.splice(l,1),n())};return!e&&ni()&&Nc(o),o}function Ma(t,...a){t.slice().forEach(e=>{e(...a)})}const md=t=>t(),_e=Symbol(),Z2=Symbol();function v0(t,a){t instanceof Map&&a instanceof Map?a.forEach((e,n)=>t.set(n,e)):t instanceof Set&&a instanceof Set&&a.forEach(t.add,t);for(const e in a){if(!a.hasOwnProperty(e))continue;const n=a[e],o=t[e];M0(o)&&M0(n)&&t.hasOwnProperty(e)&&!F1(n)&&!Ft(n)?t[e]=v0(o,n):t[e]=n}return t}const yd=Symbol();function gd(t){return!M0(t)||!t.hasOwnProperty(yd)}const{assign:Gt}=Object;function xd(t){return!!(F1(t)&&t.effect)}function bd(t,a,e,n){const{state:o,actions:l,getters:i}=a,c=e.state.value[t];let h;function d(){c||(e.state.value[t]=o?o():{});const r=uh(e.state.value[t]);return Gt(r,l,Object.keys(i||{}).reduce((u,v)=>(u[v]=_0(Q(()=>{$2(e);const x=e._s.get(t);return i[v].call(x,x)})),u),{}))}return h=mc(t,d,a,e,n,!0),h}function mc(t,a,e={},n,o,l){let i;const c=Gt({actions:{}},e),h={deep:!0};let d,r,u=[],v=[],x;const O=n.state.value[t];!l&&!O&&(n.state.value[t]={});let z;function E(N){let S;d=r=!1,typeof N=="function"?(N(n.state.value[t]),S={type:Ia.patchFunction,storeId:t,events:x}):(v0(n.state.value[t],N),S={type:Ia.patchObject,payload:N,storeId:t,events:x});const U=z=Symbol();xt().then(()=>{z===U&&(d=!0)}),r=!0,Ma(u,S,n.state.value[t])}const i1=l?function(){const{state:S}=e,U=S?S():{};this.$patch(T=>{Gt(T,U)})}:fc;function K(){i.stop(),u=[],v=[],n._s.delete(t)}const e1=(N,S="")=>{if(_e in N)return N[Z2]=S,N;const U=function(){$2(n);const T=Array.from(arguments),b=[],B=[];function w(o1){b.push(o1)}function m(o1){B.push(o1)}Ma(v,{args:T,name:U[Z2],store:q,after:w,onError:m});let _;try{_=N.apply(this&&this.$id===t?this:q,T)}catch(o1){throw Ma(B,o1),o1}return _ instanceof Promise?_.then(o1=>(Ma(b,o1),o1)).catch(o1=>(Ma(B,o1),Promise.reject(o1))):(Ma(b,_),_)};return U[_e]=!0,U[Z2]=S,U},A={_p:n,$id:t,$onAction:He.bind(null,v),$patch:E,$reset:i1,$subscribe(N,S={}){const U=He(u,N,S.detached,()=>T()),T=i.run(()=>K1(()=>n.state.value[t],b=>{(S.flush==="sync"?r:d)&&N({storeId:t,type:Ia.direct,events:x},b)},Gt({},h,S)));return U},$dispose:K},q=da(A);n._s.set(t,q);const s1=(n._a&&n._a.runWithContext||md)(()=>n._e.run(()=>(i=si()).run(()=>a({action:e1}))));for(const N in s1){const S=s1[N];if(F1(S)&&!xd(S)||Ft(S))l||(O&&gd(S)&&(F1(S)?S.value=O[N]:v0(S,O[N])),n.state.value[t][N]=S);else if(typeof S=="function"){const U=e1(S,N);s1[N]=U,c.actions[N]=S}}return Gt(q,s1),Gt(S1(q),s1),Object.defineProperty(q,"$state",{get:()=>n.state.value[t],set:N=>{E(S=>{Gt(S,N)})}}),n._p.forEach(N=>{Gt(q,i.run(()=>N({store:q,app:n._a,pinia:n,options:c})))}),O&&l&&e.hydrate&&e.hydrate(q.$state,O),d=!0,r=!0,q}/*! #__NO_SIDE_EFFECTS__ */function L2(t,a,e){let n,o;const l=typeof a=="function";typeof t=="string"?(n=t,o=l?e:a):(o=t,n=t.id);function i(c,h){const d=Ah();return c=c||(d?Pa(vc,null):null),c&&$2(c),c=Mc,c._s.has(n)||(l?mc(n,a,o,c):bd(n,o,c)),c._s.get(n)}return i.$id=n,i}const T0="lifepilot-state-v1",kd=["onboarded","identityTags","user","plans","activePlanId","chatMessages","reflections","ui","aiConfig","notifications","errorLog"];function wd(t){try{const a={};for(const e of kd)t[e]!==void 0&&(a[e]=t[e]);return localStorage.setItem(T0,JSON.stringify(a)),!0}catch(a){return console.error("[saveState] 持久化失败:",a),!1}}function Ad(){try{const t=localStorage.getItem(T0);return t?JSON.parse(t):null}catch(t){return console.error("[loadState] 解析失败:",t),null}}function Se(){try{localStorage.removeItem(T0)}catch(t){console.error("[clearStorage] 清除失败:",t)}}function Ya(t,a,e){t.errorLog||(t.errorLog=[]),t.errorLog.unshift({source:a,message:(e==null?void 0:e.message)||String(e),stack:(e==null?void 0:e.stack)||"",time:new Date().toISOString()}),t.errorLog.length>50&&(t.errorLog.length=50)}function Z1(t=new Date){const a=new Date(t),e=a.getFullYear(),n=String(a.getMonth()+1).padStart(2,"0"),o=String(a.getDate()).padStart(2,"0");return`${e}-${n}-${o}`}function Ve(){const t=new Date;return t.setDate(t.getDate()-1),Z1(t)}function la(t,a){const e=new Date(t),n=new Date(a);e.setHours(0,0,0,0),n.setHours(0,0,0,0);const o=n.getTime()-e.getTime();return Math.round(o/(1e3*60*60*24))}const Cd={30:4,60:9,90:13};function Hd(t,a=3){const e=Math.floor(t/a),n=t%a,o=[];let l=1;for(let i=0;i<a;i++){const c=e+(i<n?1:0);o.push({start:l,end:l+c-1}),l+=c}return o}function _d(t,a,e){if(e<=1)return t.start===t.end?`第${t.start}周`:`第${t.start}-${t.end}周`;const n=t.end-t.start+1,o=t.start+Math.floor(a*n/e),l=t.start+Math.floor((a+1)*n/e)-1;return o>=l?`第${o}周`:`第${o}-${l}周`}const M2={career:{name:"职业转型计划",subtitle:"从认知盘点到行动冲刺，稳步完成转型",icon:"briefcase",accent:"var(--color-primary)",iconBg:"var(--color-primary-100)",iconColor:"var(--color-primary)",chipBg:"var(--color-primary-100)",chipColor:"var(--color-primary-600)",phases:[{name:"认知盘点",milestones:[{title:"自我盘点",desc:"厘清现状与转型动机，建立清晰起点",subTasks:[{title:"梳理当前职业技能矩阵",hint:"列出你擅长与生疏的技能各 5 项"},{title:"写下转型动机清单",hint:"回答：为什么是现在？最想改变什么？"},{title:"访谈 1 位目标行业从业者",hint:"15 分钟即可，重点问日常与门槛"},{title:"列出 3 个候选转型方向",hint:"每个方向写一句话可行性评估"}]},{title:"方向确认",desc:"在候选方向中选定主攻目标",subTasks:[{title:"对比 3 个方向的可行性",hint:"从兴趣、能力、市场三维度打分"},{title:"选定 1 个主攻方向",hint:"写下你的决定与理由"},{title:"制定转型成功标准",hint:"3 个月后达到什么状态算成功？"},{title:"与家人沟通转型计划",hint:"分享你的方向与时间表"}]}]},{name:"能力构建",milestones:[{title:"技能差距分析",desc:"识别目标岗位所需能力与自身差距",subTasks:[{title:"列出目标岗位核心技能",hint:"从招聘 JD 中提取高频要求"},{title:"评估自身差距",hint:"按已具备/部分具备/不具备分类"},{title:"选定 2 项优先补齐技能",hint:"选影响最大、最难速成的"},{title:"报名相关课程或社群",hint:"至少加入 1 个学习载体"}]},{title:"学习与实践",desc:"在真实场景中打磨新能力",subTasks:[{title:"完成第一模块学习",hint:"按课程节奏推进，不跳跃"},{title:"产出 1 个实践作品",hint:"可展示的小项目或案例"},{title:"获取行业反馈",hint:"找 2 位前辈点评你的作品"},{title:"迭代优化作品",hint:"根据反馈做一轮改进"}]}]},{name:"行动冲刺",milestones:[{title:"求职准备",desc:"完成简历、作品集与人脉储备",subTasks:[{title:"优化简历",hint:"针对目标岗位重写经历描述"},{title:"准备作品集",hint:"整理 2-3 个代表作品"},{title:"模拟面试 3 次",hint:"找朋友或对镜练习"},{title:"拓展 10 位行业人脉",hint:"通过活动或社群主动连接"}]},{title:"投递冲刺",desc:"持续投递并复盘迭代",subTasks:[{title:"本周投递 5 个岗位",hint:"保证数量而非完美"},{title:"跟进面试反馈",hint:"主动询问结果与建议"},{title:"复盘每次面试",hint:"记录答得不好的问题"},{title:"调整求职策略",hint:"根据反馈优化方向"}]}]}]},health:{name:"健康习惯计划",subtitle:"从启动期到习惯化，让运动成为日常",icon:"dumbbell",accent:"var(--state-success)",iconBg:"rgba(90,143,92,0.1)",iconColor:"var(--state-success)",chipBg:"rgba(90,143,92,0.1)",chipColor:"var(--state-success)",phases:[{name:"启动期",milestones:[{title:"建立基线",desc:"了解当前身体状态与目标差距",subTasks:[{title:"记录 3 天饮食与运动",hint:"不评判，只记录"},{title:"测量基础数据",hint:"体重、腰围、睡眠时长"},{title:"设定可量化目标",hint:"如每周运动 3 次、每次 30 分钟"},{title:"准备运动装备",hint:"降低开始的摩擦力"}]},{title:"微习惯启动",desc:"从最小行动开始建立惯性",subTasks:[{title:"完成首次 10 分钟运动",hint:"散步、拉伸均可"},{title:"固定运动时间段",hint:"选一个不易被打扰的时段"},{title:"记录今日运动感受",hint:"一句话即可"},{title:"寻找运动伙伴",hint:"互相督促更易坚持"}]}]},{name:"巩固期",milestones:[{title:"提升强度",desc:"逐步增加运动量与多样性",subTasks:[{title:"本周运动 3 次",hint:"每次至少 20 分钟"},{title:"尝试 1 种新运动",hint:"避免单调带来的倦怠"},{title:"调整饮食结构",hint:"增加蛋白质与蔬菜"},{title:"记录本周数据变化",hint:"对比基线看趋势"}]},{title:"克服瓶颈",desc:"应对倦怠与平台期",subTasks:[{title:"识别倦怠信号",hint:"是身体疲劳还是心理厌倦？"},{title:"调整训练计划",hint:"适当降强度或换形式"},{title:"复盘本月坚持情况",hint:"完成率与中断原因"},{title:"设置阶段性奖励",hint:"坚持 1 个月给自己一个小奖励"}]}]},{name:"习惯化",milestones:[{title:"内化为日常",desc:"让运动成为不需要意志力的本能",subTasks:[{title:"连续 7 天主动运动",hint:"不依赖提醒也能开始"},{title:"建立运动身份认同",hint:"「我是一个运动者」"},{title:"影响 1 位朋友开始运动",hint:"输出是最好的巩固"},{title:"制定下个季度目标",hint:"从习惯升级为进阶"}]}]}]},learning:{name:"学习进阶计划",subtitle:"从基础建立到项目输出，掌握一项新技能",icon:"book-open",accent:"var(--state-info)",iconBg:"rgba(90,127,181,0.1)",iconColor:"var(--state-info)",chipBg:"rgba(90,127,181,0.1)",chipColor:"var(--state-info)",phases:[{name:"基础建立",milestones:[{title:"领域认知",desc:"建立对该技能的整体地图",subTasks:[{title:"收集 3 份优质学习资料",hint:"书籍、课程、文档各一"},{title:"绘制技能知识图谱",hint:"列出核心概念与分支"},{title:"设定学习成功标准",hint:"能独立完成什么算学会？"},{title:"规划每日学习时段",hint:"至少 30 分钟专注时间"}]},{title:"核心概念入门",desc:"掌握最关键的 20% 知识",subTasks:[{title:"完成第一份资料学习",hint:"边学边做笔记"},{title:"用自己的话复述核心概念",hint:"费曼学习法"},{title:"完成 3 个基础练习",hint:"动手而非只看"},{title:"记录不懂的问题清单",hint:"留待后续深挖"}]}]},{name:"深入实践",milestones:[{title:"项目化练习",desc:"在完整项目中应用所学",subTasks:[{title:"选定 1 个实践项目",hint:"难度略高于当前水平"},{title:"拆解项目为可执行步骤",hint:"每步可在 1-2 小时内完成"},{title:"完成项目第一个里程碑",hint:"看到阶段性产出"},{title:"查阅文档解决 3 个问题",hint:"培养独立排障能力"}]},{title:"查漏补缺",desc:"针对薄弱环节强化",subTasks:[{title:"回顾不懂的问题清单",hint:"逐一攻克或求助"},{title:"学习 1 个进阶主题",hint:"超越基础的部分"},{title:"向他人讲解你的项目",hint:"输出检验理解深度"},{title:"迭代优化项目",hint:"根据反馈或反思改进"}]}]},{name:"项目输出",milestones:[{title:"完成作品",desc:"产出可展示的学习成果",subTasks:[{title:"完成项目最终版本",hint:"达到可用状态"},{title:"撰写项目说明文档",hint:"让别人能看懂"},{title:"发布到公开平台",hint:"GitHub、博客或社区"},{title:"复盘整个学习过程",hint:"总结方法论与不足"}]}]}]},habit:{name:"习惯养成计划",subtitle:"通过提示、行动、奖励循环稳固新习惯",icon:"target",accent:"var(--color-primary-600)",iconBg:"var(--color-primary-100)",iconColor:"var(--color-primary-600)",chipBg:"var(--color-primary-100)",chipColor:"var(--color-primary-600)",phases:[{name:"提示设计",milestones:[{title:"习惯定义",desc:"明确要养成的具体行为",subTasks:[{title:"写下要养成的习惯",hint:"越具体越好，如「每天阅读 15 分钟」"},{title:"明确触发场景",hint:"什么时间、什么地点、在什么之后"},{title:"设定 21 天目标",hint:"习惯初步形成的基础周期"},{title:"准备记录工具",hint:"打卡表或习惯追踪 App"}]},{title:"环境设计",desc:"让好习惯容易开始",subTasks:[{title:"设计提示物",hint:"便签、闹钟或视觉提醒"},{title:"降低启动摩擦",hint:"把所需物品放在触手可及处"},{title:"移除阻碍因素",hint:"识别并消除干扰"},{title:"绑定已有习惯",hint:"在刷牙后立即执行"}]}]},{name:"行动固化",milestones:[{title:"稳定执行",desc:"在大多数日子里完成习惯",subTasks:[{title:"连续打卡 7 天",hint:"不追求完美，只追求连续"},{title:"记录中断原因",hint:"客观分析而非自责"},{title:"调整习惯难度",hint:"太易则无聊，太难则放弃"},{title:"本周完成率达 80%",hint:"允许 1 天弹性"}]},{title:"应对中断",desc:"建立不连续中断的机制",subTasks:[{title:"制定「绝不错过两次」原则",hint:"中断后第二天必须恢复"},{title:"设计备用方案",hint:"忙碌时的简化版习惯"},{title:"复盘本月习惯曲线",hint:"观察波动规律"},{title:"调整触发场景",hint:"若原提示无效则更换"}]}]},{name:"奖励循环",milestones:[{title:"正向强化",desc:"让习惯带来即时满足感",subTasks:[{title:"设计即时奖励",hint:"完成后给自己一个小确幸"},{title:"可视化累积进度",hint:"打卡日历或进度条"},{title:"庆祝阶段性里程碑",hint:"满 21 天给自己一个奖励"},{title:"内化身份认同",hint:"「我是一个读书的人」"}]}]}]},relation:{name:"关系经营计划",subtitle:"从自我觉察到深度经营，建立高质量连接",icon:"users",accent:"var(--state-warning)",iconBg:"rgba(196,154,42,0.1)",iconColor:"var(--state-warning)",chipBg:"rgba(196,154,42,0.1)",chipColor:"var(--state-warning)",phases:[{name:"自我觉察",milestones:[{title:"关系地图",desc:"梳理当前重要关系网络",subTasks:[{title:"列出 5 段重要关系",hint:"家人、伴侣、朋友、同事"},{title:"评估每段关系现状",hint:"亲密度、满意度打分"},{title:"识别想改善的关系",hint:"选 1-2 段重点经营"},{title:"写下对每段关系的期待",hint:"你希望它变成什么样？"}]},{title:"沟通模式觉察",desc:"了解自己在关系中的习惯",subTasks:[{title:"记录 3 次重要对话",hint:"观察自己的回应方式"},{title:"识别自己的沟通盲点",hint:"回避、指责、讨好？"},{title:"写下你想改变的点",hint:"具体到行为层面"},{title:"阅读 1 本关系类书籍",hint:"如《非暴力沟通》"}]}]},{name:"主动连接",milestones:[{title:"重启连接",desc:"主动联系久未互动的重要人",subTasks:[{title:"本周主动联系 1 位重要的人",hint:"一条消息或一个电话"},{title:"安排 1 次深度对话",hint:"面对面或长语音"},{title:"练习倾听不评判",hint:"只听和复述，不给建议"},{title:"表达一次真诚感谢",hint:"具体说出对方做了什么"}]},{title:"质量提升",desc:"让每次互动更有深度",subTasks:[{title:"准备 3 个深度问题",hint:"超越寒暄的话题"},{title:"本周完成 1 次深度交流",hint:"至少 30 分钟专注对话"},{title:"记录对方的重要信息",hint:"喜好、近况、困扰"},{title:"复盘对话中的感受",hint:"哪里顺畅、哪里卡顿"}]}]},{name:"深度经营",milestones:[{title:"持续投入",desc:"建立长期可持续的关系节奏",subTasks:[{title:"建立定期联系节奏",hint:"每周/每月固定频率"},{title:"记住 3 个重要日期",hint:"生日、纪念日"},{title:"在对方需要时主动出现",hint:"提供具体而非空泛的支持"},{title:"复盘关系改善情况",hint:"对比起始状态"}]}]}]},emotion:{name:"情绪调适计划",subtitle:"从识别到稳定，建立内在情绪韧性",icon:"heart",accent:"var(--state-error)",iconBg:"rgba(181,67,58,0.1)",iconColor:"var(--state-error)",chipBg:"rgba(181,67,58,0.1)",chipColor:"var(--state-error)",phases:[{name:"情绪识别",milestones:[{title:"情绪日记",desc:"建立对自身情绪的觉察力",subTasks:[{title:"每日记录 3 次情绪",hint:"事件 + 情绪词 + 强度"},{title:"扩充情绪词汇库",hint:"区分焦虑、沮丧、失落的不同"},{title:"识别情绪触发点",hint:"什么场景容易引发波动？"},{title:"观察身体信号",hint:"情绪来临前身体有什么反应？"}]},{title:"模式发现",desc:"看见重复出现的情绪规律",subTasks:[{title:"复盘一周情绪日记",hint:"找出高频情绪与触发场景"},{title:"标记 3 个情绪雷区",hint:"反复让你失控的情况"},{title:"识别应对模式",hint:"你通常如何反应？压抑、爆发？"},{title:"写下想改变的反应",hint:"希望下次如何应对"}]}]},{name:"应对工具",milestones:[{title:"建立工具箱",desc:"收集并练习有效的调节方法",subTasks:[{title:"学习 1 种呼吸法",hint:"如 4-7-8 呼吸或箱式呼吸"},{title:"练习正念冥想 10 分钟",hint:"每天一次，持续一周"},{title:"建立情绪暂停规则",hint:"强烈情绪时先离开 6 分钟"},{title:"准备自我安抚清单",hint:"列出 5 件能让你平静的事"}]},{title:"实战应用",desc:"在真实情境中调用工具",subTasks:[{title:"本周应对 1 次情绪波动",hint:"尝试使用新工具"},{title:"记录工具使用效果",hint:"什么有效、什么无效"},{title:"调整你的工具组合",hint:"保留最适合你的 2-3 个"},{title:"复盘应对过程中的成长",hint:"哪怕只进步一点点"}]}]},{name:"内在稳定",milestones:[{title:"韧性建设",desc:"从被动应对到主动稳定",subTasks:[{title:"建立每日情绪保养仪式",hint:"如晨间冥想或睡前复盘"},{title:"识别并接纳情绪",hint:"不再评判自己的感受"},{title:"建立支持系统",hint:"知道在低谷时可以找谁"},{title:"复盘整个调适之旅",hint:"写下你最大的变化"}]}]}]}};Object.keys(M2).map(t=>({key:t,...M2[t]}));function Sd(t,a,e,n={}){const o=M2[t]||M2.career,l=Cd[a],i=a,c=Z1(),h=n.id||`plan-${Date.now()}-${Math.random().toString(36).slice(2,8)}`,d=[];o.phases.forEach((z,E)=>{(z.milestones||[]).forEach((i1,K)=>{d.push({phaseIdx:E,msIdx:K,phase:z,ms:i1})})});const r=d.length,u=Math.ceil(i/r),v=Hd(l,o.phases.length);let x=0;const O=o.phases.map((z,E)=>{const i1=v[E],K=z.milestones.map((e1,A)=>{const q=E===0&&A===0,Z=_d(i1,A,z.milestones.length),s1=e1.subTasks||[],N=[],S=Math.min(u,i-x);for(let U=0;U<S;U++){const T=x+U+1,b=s1[U%s1.length]||{title:`第${T}天任务`,hint:""},B=q&&U===0;N.push({id:`${h}-p${E}-m${A}-s${U}`,title:b.title,hint:b.hint||"",dayLabel:`第${T}天`,dayOffset:T,status:B?"active":"locked",completedAt:null})}return x+=S,{weekLabel:Z,title:e1.title,desc:e1.desc||"",status:q?"active":"locked",subTasks:N}});return{name:z.name,milestones:K}});return{id:h,name:n.name||o.name,subtitle:o.subtitle,icon:o.icon,accent:o.accent,iconBg:o.iconBg,iconColor:o.iconColor,chipBg:o.chipBg,chipColor:o.chipColor,totalWeeks:l,currentWeek:1,progressPercent:0,startDate:c,phases:O,status:"active",archived:!1,meta:{goal:t,goalText:n.goalText||"",duration:a,intensity:e,startDate:c,createdAt:Date.now(),lastAdvancedDate:c}}}const B1={common:{label:"普通",color:"var(--color-neutral-500)",glow:"rgba(107, 114, 128, 0.3)",score:10},rare:{label:"稀有",color:"var(--color-primary)",glow:"rgba(196, 101, 42, 0.4)",score:25},epic:{label:"史诗",color:"#7C5BD9",glow:"rgba(124, 91, 217, 0.4)",score:60},legendary:{label:"传说",color:"#D4A24C",glow:"rgba(212, 162, 76, 0.5)",score:150}},Vd={all:{label:"全部",icon:"grid"},checkin:{label:"打卡",icon:"check-circle"},persistence:{label:"坚持",icon:"flame"},explore:{label:"探索",icon:"compass"},growth:{label:"成长",icon:"trending-up"},data:{label:"数据",icon:"bar-chart-2"}},Aa=[{id:"first_complete",name:"首次完成",desc:"完成第一个任务",icon:"check-circle",rarity:"common",category:"checkin",chain:"complete_chain",chainOrder:1,unlocked:!1,progress:null,hidden:!1},{id:"streak_3",name:"初见成效",desc:"连续打卡 3 天",icon:"sparkles",rarity:"common",category:"persistence",chain:"streak_chain",chainOrder:1,unlocked:!1,progress:"X/3",hidden:!1},{id:"streak_7",name:"一周不辍",desc:"连续打卡 7 天",icon:"flame",rarity:"rare",category:"persistence",chain:"streak_chain",chainOrder:2,unlocked:!1,progress:"X/7",hidden:!1},{id:"streak_30",name:"月度坚守",desc:"连续打卡 30 天",icon:"award",rarity:"epic",category:"persistence",chain:"streak_chain",chainOrder:3,unlocked:!1,progress:"X/30",hidden:!1},{id:"streak_100",name:"百日不拔",desc:"连续打卡 100 天",icon:"crown",rarity:"legendary",category:"persistence",chain:"streak_chain",chainOrder:4,unlocked:!1,progress:"X/100",hidden:!1},{id:"early_bird",name:"早起鸟",desc:"在早上 8 点前完成任务",icon:"sunrise",rarity:"rare",category:"growth",chain:null,chainOrder:0,unlocked:!1,progress:"X/1",hidden:!1},{id:"night_owl",name:"夜猫子",desc:"在晚上 22 点后完成任务",icon:"moon",rarity:"rare",category:"growth",chain:null,chainOrder:0,unlocked:!1,progress:"X/1",hidden:!1},{id:"reflector",name:"反思者",desc:"提交 3 次反思",icon:"book-heart",rarity:"rare",category:"growth",chain:"reflect_chain",chainOrder:1,unlocked:!1,progress:"X/3",hidden:!1},{id:"master_reflector",name:"深思者",desc:"提交 10 次反思",icon:"feather",rarity:"epic",category:"growth",chain:"reflect_chain",chainOrder:2,unlocked:!1,progress:"X/10",hidden:!1},{id:"milestone_first",name:"首座里程碑",desc:"完成第一个里程碑",icon:"flag",rarity:"common",category:"growth",chain:"milestone_chain",chainOrder:1,unlocked:!1,progress:"X/1",hidden:!1},{id:"milestone_5",name:"五座里程碑",desc:"完成 5 个里程碑",icon:"trophy",rarity:"epic",category:"growth",chain:"milestone_chain",chainOrder:2,unlocked:!1,progress:"X/5",hidden:!1},{id:"plan_complete",name:"计划通关",desc:"完成一整个计划",icon:"party-popper",rarity:"legendary",category:"growth",chain:null,chainOrder:0,unlocked:!1,progress:"X/1",hidden:!1},{id:"multi_plan",name:"多线作战",desc:"同时进行 2 个计划",icon:"layers",rarity:"rare",category:"explore",chain:null,chainOrder:0,unlocked:!1,progress:"X/2",hidden:!1},{id:"direction_master",name:"方向大师",desc:"创建 3 个计划",icon:"compass",rarity:"rare",category:"explore",chain:"plan_count_chain",chainOrder:1,unlocked:!1,progress:"X/3",hidden:!1},{id:"explorer",name:"探索家",desc:"使用过 3 种不同计划模板",icon:"map",rarity:"epic",category:"explore",chain:null,chainOrder:0,unlocked:!1,progress:"X/3",hidden:!1},{id:"dark_mode",name:"暗夜行者",desc:"启用深色模式",icon:"moon-star",rarity:"common",category:"explore",chain:null,chainOrder:0,unlocked:!1,progress:null,hidden:!1},{id:"data_export",name:"数据管家",desc:"导出过一次数据",icon:"download",rarity:"common",category:"explore",chain:null,chainOrder:0,unlocked:!1,progress:null,hidden:!1},{id:"tasks_10",name:"十项达成",desc:"累计完成 10 个任务",icon:"list-checks",rarity:"common",category:"data",chain:"tasks_chain",chainOrder:1,unlocked:!1,progress:"X/10",hidden:!1},{id:"tasks_50",name:"五十件精进",desc:"累计完成 50 个任务",icon:"check-square",rarity:"rare",category:"data",chain:"tasks_chain",chainOrder:2,unlocked:!1,progress:"X/50",hidden:!1},{id:"tasks_100",name:"百次精进",desc:"累计完成 100 个任务",icon:"medal",rarity:"epic",category:"data",chain:"tasks_chain",chainOrder:3,unlocked:!1,progress:"X/100",hidden:!1},{id:"midnight",name:"午夜奋进",desc:"在凌晨 0-3 点完成任务",icon:"ghost",rarity:"epic",category:"checkin",chain:null,chainOrder:0,unlocked:!1,progress:null,hidden:!0},{id:"streak_broken",name:"跌倒再起",desc:"中断打卡后重新开始",icon:"refresh-cw",rarity:"rare",category:"persistence",chain:null,chainOrder:0,unlocked:!1,progress:null,hidden:!0},{id:"weekend_warrior",name:"周末战士",desc:"在周六日连续打卡",icon:"calendar-heart",rarity:"rare",category:"persistence",chain:null,chainOrder:0,unlocked:!1,progress:"X/2",hidden:!0}],f0=[{minScore:0,title:"初出茅庐",icon:"sprout"},{minScore:50,title:"小有所成",icon:"leaf"},{minScore:150,title:"渐入佳境",icon:"trending-up"},{minScore:300,title:"独当一面",icon:"shield"},{minScore:500,title:"登峰造极",icon:"mountain"},{minScore:800,title:"传奇引航员",icon:"crown"}];function yc(t){let a=f0[0];for(const e of f0)t>=e.minScore&&(a=e);return a}function gc(t){for(const a of f0)if(t<a.minScore)return a;return null}function xa(t,a){const e=t.plans||[];let n=0;for(const o of e)for(const l of o.phases||[])for(const i of l.milestones||[])for(const c of i.subTasks||[])a(c,i,l,o),c.status==="done"&&n++;return n}function xc(t){return xa(t,()=>{})}function bc(t){let a=0;for(const e of t.plans||[])for(const n of e.phases||[])for(const o of n.milestones||[])o.status==="done"&&a++;return a}function kc(t){const a=new Set;for(const e of t.plans||[])e.templateKey?a.add(e.templateKey):e.category&&a.add(e.category);return a.size}function wc(t){return(t.plans||[]).filter(a=>a.status==="completed"||a.archived===!0&&a.progressPercent>=100).length}function $d(t,a){const e=xc(a),n=bc(a);switch(t){case"first_complete":return e>=1;case"streak_3":return!!(a.user&&a.user.streak>=3);case"streak_7":return!!(a.user&&a.user.streak>=7);case"streak_30":return!!(a.user&&a.user.streak>=30);case"streak_100":return!!(a.user&&a.user.streak>=100);case"early_bird":{let o=!1;return xa(a,l=>{l.status!=="done"||!l.completedAt||new Date(l.completedAt).getHours()<8&&(o=!0)}),o}case"night_owl":{let o=!1;return xa(a,l=>{if(l.status!=="done"||!l.completedAt)return;new Date(l.completedAt).getHours()>=22&&(o=!0)}),o}case"reflector":return Array.isArray(a.reflections)&&a.reflections.length>=3;case"master_reflector":return Array.isArray(a.reflections)&&a.reflections.length>=10;case"milestone_first":return n>=1;case"milestone_5":return n>=5;case"plan_complete":return wc(a)>=1;case"multi_plan":return(a.plans||[]).filter(o=>!o.archived&&o.status==="active").length>=2;case"direction_master":return(a.plans||[]).length>=3;case"explorer":return kc(a)>=3;case"dark_mode":return!!(a.ui&&a.ui.theme==="dark");case"data_export":return!!(a.ui&&a.ui.hasExported);case"tasks_10":return e>=10;case"tasks_50":return e>=50;case"tasks_100":return e>=100;case"midnight":{let o=!1;return xa(a,l=>{if(l.status!=="done"||!l.completedAt)return;const i=new Date(l.completedAt).getHours();i>=0&&i<3&&(o=!0)}),o}case"streak_broken":return!!(a.user&&a.user.streakBrokenCount>0&&a.user.streak>0);case"weekend_warrior":{const o=a.user&&a.user.checkinDates;if(!o||!Array.isArray(o))return!1;const l=o.some(c=>new Date(c).getDay()===6),i=o.some(c=>new Date(c).getDay()===0);return l&&i}default:return!1}}function Ld(t,a){const e=xc(a),n=bc(a),o=a.user&&a.user.streak||0,l=a.reflections&&a.reflections.length||0,i=a.plans&&a.plans.length||0;switch(t){case"streak_3":return`${Math.min(o,3)}/3`;case"streak_7":return`${Math.min(o,7)}/7`;case"streak_30":return`${Math.min(o,30)}/30`;case"streak_100":return`${Math.min(o,100)}/100`;case"early_bird":{let c=!1;return xa(a,h=>{h.status==="done"&&h.completedAt&&new Date(h.completedAt).getHours()<8&&(c=!0)}),`${c?1:0}/1`}case"night_owl":{let c=!1;return xa(a,h=>{h.status==="done"&&h.completedAt&&new Date(h.completedAt).getHours()>=22&&(c=!0)}),`${c?1:0}/1`}case"reflector":return`${Math.min(l,3)}/3`;case"master_reflector":return`${Math.min(l,10)}/10`;case"milestone_first":return`${Math.min(n,1)}/1`;case"milestone_5":return`${Math.min(n,5)}/5`;case"plan_complete":return`${Math.min(wc(a),1)}/1`;case"multi_plan":{const c=(a.plans||[]).filter(h=>!h.archived&&h.status==="active").length;return`${Math.min(c,2)}/2`}case"direction_master":return`${Math.min(i,3)}/3`;case"explorer":return`${Math.min(kc(a),3)}/3`;case"tasks_10":return`${Math.min(e,10)}/10`;case"tasks_50":return`${Math.min(e,50)}/50`;case"tasks_100":return`${Math.min(e,100)}/100`;case"weekend_warrior":{const c=a.user&&a.user.checkinDates;if(!c)return"0/2";const h=new Set(c.map(r=>new Date(r).getDay()));let d=0;return h.has(6)&&d++,h.has(0)&&d++,`${d}/2`}default:return null}}function P0(t){if(!t)return[];if(!Array.isArray(t.achievements))t.achievements=Aa.map(e=>({...e}));else for(const e of Aa)t.achievements.find(n=>n.id===e.id)||t.achievements.push({...e});const a=[];for(const e of t.achievements)if(!e.unlocked)if($d(e.id,t)){e.unlocked=!0,e.progress=null,e.unlockedAt=Date.now();const n=B1[e.rarity]||B1.common;e.score=n.score,a.push({...e})}else e.progress!==null&&(e.progress=Ld(e.id,t));return t.achievementScore=t.achievements.filter(e=>e.unlocked).reduce((e,n)=>e+(n.score||0),0),a}function Ac(t,a=2){return!t||!Array.isArray(t.achievements)?[]:t.achievements.filter(n=>!n.unlocked&&!n.hidden).map(n=>{let o=0;if(typeof n.progress=="string"){const l=n.progress.match(/^(\d+)\s*\/\s*(\d+)$/);if(l){const i=parseInt(l[1],10),c=parseInt(l[2],10);o=c>0?i/c:0}}return{...n,progressNum:o}}).sort((n,o)=>o.progressNum-n.progressNum).slice(0,a)}function $e(){return{onboarded:!1,identityTags:[],user:null,activePlanId:null,plans:[],chatMessages:[],reflections:[],ui:{dark:!1,fontSize:"standard"},aiConfig:{provider:"openai",apiKey:"",baseUrl:"",model:"",enabled:!1},notifications:{enabled:!1,permission:"default",reminderTime:"09:00",streakAlert:!0,lastReminderDate:null},errorLog:[]}}const st=L2("app",()=>{const t=da($e()),a=c1("home"),e=c1(null),n=c1([]),o=c1([]),l=c1(!1),i=Q(()=>t.plans.find(C=>C.id===t.activePlanId)||null),c=Q(()=>t.plans.filter(C=>!C.archived)),h=Q(()=>t.plans.filter(C=>C.archived));function d(){try{const C=new URLSearchParams(window.location.search);if(C.get("fresh")==="1"){Se();return}if(C.get("demo")==="1"){r();return}const F=Ad();F&&typeof F=="object"&&Object.keys(F).forEach(G=>{G in t&&(t[G]=F[G])})}catch(C){Ya(t,"loadFromStorage",C)}}function r(){t.onboarded=!0,t.identityTags=["career","learner"],t.user={name:"示例用户",streak:3,totalCheckIns:5,lastCheckInDate:Z1(),joinedAt:Date.now()-7*24*60*60*1e3};const C=Sd("career",30,"standard",{name:"示例：职业转型 30 天"}),F=C.phases&&C.phases[0],G=F&&F.milestones&&F.milestones[0];G&&G.subTasks&&G.subTasks[0]&&(G.subTasks[0].status="done",G.subTasks[0].completedAt=Date.now()-2*24*60*60*1e3,G.subTasks[1]&&(G.subTasks[1].status="active"),C.todayTaskTitle=G.subTasks[1]?G.subTasks[1].title:G.subTasks[0].title),C.progressPercent=8,t.plans=[C],t.activePlanId=C.id,u()}function u(){try{wd(t)}catch(C){Ya(t,"persist",C)}}function v(){try{Se();const C=$e();Object.keys(C).forEach(F=>{t[F]=JSON.parse(JSON.stringify(C[F]))}),a.value="home",e.value=null,n.value=[]}catch(C){Ya(t,"resetApp",C)}}function x(C){a.value!==C&&(e.value=a.value,a.value=C)}function O(){if(!e.value)return;const C=a.value;a.value=e.value,e.value=C}function z(C){t.activePlanId=C,u()}function E(C){t.plans.push(C),t.activePlanId=C.id,u()}function i1(){t.ui.dark=!t.ui.dark,t.ui.theme=t.ui.dark?"dark":"light",u(),A()}function K(C){["small","standard","large"].includes(C)&&(t.ui.fontSize=C,u())}function e1(C,F="default"){const G=Date.now()+Math.random();n.value.push({id:G,text:C,type:F,visible:!0}),setTimeout(()=>{const n1=n.value.find(J=>J.id===G);n1&&(n1.visible=!1),setTimeout(()=>{n.value=n.value.filter(J=>J.id!==G)},300)},2500)}function A(){const C=P0(t);C.length>0&&(u(),o.value.push(...C),l.value=!0)}function q(){o.value.shift(),o.value.length===0&&(l.value=!1)}function Z(C,F){Ya(t,C,F),u()}function s1(C,F){const G=t.plans.find(n1=>n1.id===C);G&&(G.name=F,u())}function N(C){const F=t.plans.find(G=>G.id===C);if(F){if(F.archived=!0,t.activePlanId===C){const G=t.plans.find(n1=>!n1.archived);t.activePlanId=G?G.id:null}u()}}function S(C){const F=t.plans.find(G=>G.id===C);F&&(F.archived=!1,u())}function U(C){const F=t.plans.findIndex(G=>G.id===C);if(F!==-1){if(t.plans.splice(F,1),t.activePlanId===C){const G=t.plans.find(n1=>!n1.archived);t.activePlanId=G?G.id:t.plans[0]?t.plans[0].id:null}u()}}function T(C,F){const G=t.plans.findIndex(P=>P.id===C);if(G===-1)return;const n1=F==="up"||F===-1?G-1:G+1;if(n1<0||n1>=t.plans.length)return;const[J]=t.plans.splice(G,1);t.plans.splice(n1,0,J),u()}function b(C){const F=t.plans.findIndex(G=>G.id===C.id);F!==-1&&(t.plans[F]=C,u())}function B(C,F,G,n1){var r1,b1,_1;const J=t.plans.find(A1=>A1.id===C);if(!J)return;const P=(_1=(b1=(r1=J.phases)==null?void 0:r1[F])==null?void 0:b1.milestones)==null?void 0:_1[G];P&&(P.subTasks=P.subTasks||[],P.subTasks.push(n1),u())}function w(C,F,G,n1){var r1,b1,_1;const J=t.plans.find(A1=>A1.id===C);if(!J)return;const P=(_1=(b1=(r1=J.phases)==null?void 0:r1[F])==null?void 0:b1.milestones)==null?void 0:_1[G];!P||!P.subTasks||(P.subTasks.splice(n1,1),u())}function m(C,F,G,n1,J){var b1,_1,A1,j1,W1;const P=t.plans.find(q1=>q1.id===C);if(!P)return;const r1=(W1=(j1=(A1=(_1=(b1=P.phases)==null?void 0:b1[F])==null?void 0:_1.milestones)==null?void 0:A1[G])==null?void 0:j1.subTasks)==null?void 0:W1[n1];r1&&(r1.title=J,u())}function _(){try{const C=JSON.stringify(t,null,2),F=new Blob([C],{type:"application/json"}),G=URL.createObjectURL(F),n1=document.createElement("a");return n1.href=G,n1.download=`lifepilot-backup-${Z1()}.json`,document.body.appendChild(n1),n1.click(),document.body.removeChild(n1),URL.revokeObjectURL(G),t.ui||(t.ui={}),t.ui.hasExported=!0,e1("数据已导出","success"),A(),!0}catch(C){return Z("exportData",C),e1("导出失败","error"),!1}}function o1(C){try{const F=typeof C=="string"?JSON.parse(C):C;if(!F||typeof F!="object")throw new Error("无效的数据格式");if(!("plans"in F)||!Array.isArray(F.plans))throw new Error("缺少 plans 数组");if(!("user"in F))throw new Error("缺少 user 字段");return t.onboarded=F.onboarded!==void 0?!!F.onboarded:t.onboarded,t.identityTags=Array.isArray(F.identityTags)?F.identityTags:[],t.user=F.user||null,t.activePlanId=F.activePlanId||null,t.plans=F.plans,t.chatMessages=Array.isArray(F.chatMessages)?F.chatMessages:[],t.reflections=Array.isArray(F.reflections)?F.reflections:[],t.ui=F.ui||{dark:!1},F.aiConfig&&(t.aiConfig=F.aiConfig),F.notifications&&(t.notifications=F.notifications),t.errorLog=Array.isArray(F.errorLog)?F.errorLog:[],u(),e1("数据已导入","success"),!0}catch(F){return Z("importData",F),e1("导入失败："+(F.message||"未知错误"),"error"),!1}}return{state:t,currentScreen:a,previousScreen:e,toasts:n,achievementQueue:o,showAchievementOverlay:l,activePlan:i,activePlans:c,archivedPlans:h,loadFromStorage:d,loadDemoData:r,persist:u,resetApp:v,goTo:x,goBack:O,switchPlan:z,addPlan:E,toggleDark:i1,setFontSize:K,toast:e1,logError:Z,renamePlan:s1,archivePlan:N,unarchivePlan:S,deletePlan:U,movePlanPriority:T,updatePlan:b,addTaskToMilestone:B,deleteTask:w,updateTaskTitle:m,exportData:_,importData:o1,checkAndUnlockAchievements:A,dismissAchievement:q}}),D0=L2("notifications",()=>{const t=st();let a=null;function e(){const u=t.state.plans||[];let v=!1;for(const x of u)if(!x.archived){for(const O of x.phases||[])for(const z of O.milestones||[])if(z.status==="active"){for(const E of z.subTasks||[])if((E.status==="active"||E.status==="locked")&&(v=!0,E.status==="active"))return!1}}return v}function n(){const u=t.state.plans||[],v=new Array(24).fill(0);let x=0;for(const E of u)for(const i1 of E.phases||[])for(const K of i1.milestones||[])for(const e1 of K.subTasks||[])if(e1.status==="done"&&e1.completedAt){const A=new Date(e1.completedAt).getHours();v[A]++,x++}if(x<3)return null;let O=9,z=0;for(let E=6;E<=23;E++)v[E]>z&&(z=v[E],O=E);return O}function o(){const u=t.state.notifications;if((u==null?void 0:u.smartReminderEnabled)===!1){const[x]=((u==null?void 0:u.reminderTime)||"09:00").split(":").map(Number);return x||9}const v=n();return v!==null?v:9}function l(u,v){try{if(typeof Notification>"u"||Notification.permission!=="granted")return;const x=new Notification(u,{body:v,icon:"/icon.svg",badge:"/icon.svg",tag:"lifepilot-reminder"});x.onclick=()=>{window.focus(),x.close()}}catch(x){t.logError("notification",x)}}function i(){var u;try{const v=t.state.notifications;if(!v||!v.enabled||v.permission!=="granted")return;const x=new Date,O=x.getHours(),z=x.getHours()*60+x.getMinutes(),E=Z1(),i1=v.lastReminderDate||"",[K,e1]=i1.split("|"),A=E,q=e(),Z=o();if(O>=Z&&e1!=="golden"&&K!==A){if(q){if(v.streakAlert){const N=((u=t.state.user)==null?void 0:u.streak)||0;l("今日任务已完成 ✅",`继续保持！当前连续打卡 ${N} 天，你正在变得更好`)}}else{const N=n()!==null?"这是你常打卡的时段":"";l("今日任务提醒 ⏰",N?`你还有未完成的任务。${N}，趁现在完成吧！`:"你还有未完成的任务，点击查看今日微步骤")}v.lastReminderDate=`${A}|golden`,t.persist();return}O>=21&&e1!=="fallback"&&!q&&(!(K===A&&e1==="golden")||e1!=="fallback")&&(l("今日任务还没完成 🌙","今天还剩一点任务，现在完成还能延续打卡 streak！"),v.lastReminderDate=`${A}|fallback`,t.persist())}catch(v){t.logError("checkAndNotify",v)}}async function c(){try{if(typeof Notification>"u")return t.state.notifications.permission="denied","denied";const u=await Notification.requestPermission();return t.state.notifications.permission=u,t.persist(),u}catch(u){return t.logError("requestPermission",u),"denied"}}function h(){try{if(typeof Notification>"u"){t.toast("当前浏览器不支持通知","error");return}if(Notification.permission!=="granted"){t.toast("请先授予通知权限","info");return}const u=o(),v=n();let x="通知功能正常工作！";v!==null&&(x=`通知功能正常！你的黄金打卡时段是 ${v}:00 左右`),l("LifePilot 测试通知 🔔",x)}catch(u){t.logError("testNotification",u)}}function d(){a||(a=setInterval(()=>{i()},6e4),i())}function r(){a&&(clearInterval(a),a=null)}return{hasTodayCompletedTasks:e,getGoldenHour:n,getSmartReminderHour:o,sendNotification:l,checkAndNotify:i,requestPermission:c,testNotification:h,startScheduler:d,stopScheduler:r}});function T2(){const t=st();function a(){const d=t.state.plans||[];let r=!1;const u=Z1();for(const v of d){if(v.archived)continue;v.meta||(v.meta={}),v.meta.startDate||(v.meta.startDate=v.startDate||u,r=!0);let x=!1;for(const A of v.phases||[]){for(const q of A.milestones||[]){for(const Z of q.subTasks||[])if(typeof Z.dayOffset!="number"||Z.dayOffset<1){x=!0;break}if(x)break}if(x)break}if(x){let A=0;for(const q of v.phases||[])for(const Z of q.milestones||[])for(const s1 of Z.subTasks||[])A++,(typeof s1.dayOffset!="number"||s1.dayOffset<1)&&(s1.dayOffset=A);r=!0}const O=la(v.meta.startDate,u);if(O<0)continue;const z=O+1,E=v.meta.duration||30,i1=Math.min(z,E),K=Math.floor(O/7)+1,e1=v.totalWeeks||K;v.currentWeek=Math.min(K,e1),e(v,i1),l(v),r=!0}return r&&t.persist(),r}function e(d,r){if(!d||!d.phases)return;let u=!1;for(const x of d.phases)if(x.milestones)for(const O of x.milestones){if(!O.subTasks||O.subTasks.length===0)continue;let z=!1,E=!0;for(const i1 of O.subTasks)i1.status!=="done"&&(i1.dayOffset<=r?(i1.status="active",z=!0,E=!1):(i1.status="locked",E=!1));z?(O.status="active",u=!0):E?O.status="done":O.status="locked"}if(!u){const x=d.phases.some(z=>{var E;return(E=z.milestones)==null?void 0:E.some(i1=>{var K;return((K=i1.subTasks)==null?void 0:K.length)>0})}),O=d.phases.every(z=>{var E;return(E=z.milestones)==null?void 0:E.every(i1=>{var K;return(K=i1.subTasks)==null?void 0:K.every(e1=>e1.status==="done")})});x&&O&&(d.archived=!0,d.completedAt=Date.now())}const v=h(d);d.todayTaskTitle=v?v.title:"今日已完成"}function n(){const d=t.state.user;if(!d||!d.lastCheckInDate)return!1;const r=Z1(),u=Ve();return d.lastCheckInDate!==r&&d.lastCheckInDate!==u?(d.streak=0,t.persist(),!0):!1}function o(){const d=t.state.user;if(!d)return;const r=Z1();d.lastCheckInDate!==r&&(d.lastCheckInDate===Ve()?d.streak=(d.streak||0)+1:d.streak=1,d.totalCheckIns=(d.totalCheckIns||0)+1,d.lastCheckInDate=r,t.persist())}function l(d){if(!d||!d.phases)return;let r=0,u=0;for(const v of d.phases)for(const x of v.milestones||[])for(const O of x.subTasks||[])r++,O.status==="done"&&u++;d.progressPercent=r>0?Math.round(u/r*100):0}function i(d){if(!d||!d.meta||!d.meta.startDate)return[];const r=Math.max(1,la(d.meta.startDate,Z1())+1),u=[];for(const v of d.phases||[])for(const x of v.milestones||[])for(const O of x.subTasks||[])O.dayOffset===r&&u.push({...O,milestoneTitle:x.title});return u}function c(d){return!d||!d.meta||!d.meta.startDate?1:Math.max(1,la(d.meta.startDate,Z1())+1)}function h(d){for(const r of d.phases||[])for(const u of r.milestones||[])for(const v of u.subTasks||[])if(v.status==="active")return v;return null}return{advanceAllPlans:a,checkStreakReset:n,updateStreakOnComplete:o,updatePlanProgress:l,unlockTasksByDate:e,getTodayTasks:i,getTodayOffset:c}}function Td(){const t=c1(typeof navigator<"u"?navigator.onLine:!0),a=c1("unknown");function e(){t.value=navigator.onLine}function n(){const l=navigator.connection||navigator.mozConnection||navigator.webkitConnection;l&&l.effectiveType&&(a.value=l.effectiveType)}function o(l,i="default"){st().toast(l,i)}return ht(()=>{window.addEventListener("online",e),window.addEventListener("offline",e),navigator.connection&&(navigator.connection.addEventListener("change",n),n())}),kt(()=>{window.removeEventListener("online",e),window.removeEventListener("offline",e),navigator.connection&&navigator.connection.removeEventListener("change",n)}),{isOnline:t,connectionType:a,showToast:o}}function pa(){const t=typeof navigator<"u"&&"vibrate"in navigator;function a(d){if(t)try{navigator.vibrate(d)}catch{}}function e(){a(10)}function n(){a(20)}function o(){a([15,40,25])}function l(){a(80)}function i(){a([30,30,30,30,30])}function c(){a([20,60,20,60,40,80,60])}function h(){a(0)}return{supported:t,vibrate:a,light:e,select:n,success:o,warning:l,error:i,achievement:c,cancel:h}}function O0(t={}){const{onRefresh:a,threshold:e=70,maxPull:n=100}=t,o=c1(!1),l=c1(0),i=c1(!1),c=c1(!1);let h=0,d=null;function r(E){d=E,d&&(d.addEventListener("touchstart",v,{passive:!0}),d.addEventListener("touchmove",x,{passive:!1}),d.addEventListener("touchend",O,{passive:!0}))}function u(){d&&(d.removeEventListener("touchstart",v),d.removeEventListener("touchmove",x),d.removeEventListener("touchend",O),d=null)}function v(E){i.value||!d||d.scrollTop>0||(h=E.touches[0].clientY,o.value=!0)}function x(E){if(!o.value||i.value)return;const K=E.touches[0].clientY-h;if(K<=0){l.value=0,c.value=!1;return}const e1=Math.min(n,K*.5);l.value=e1,c.value=e1>=e,e1>4&&d.scrollTop<=0&&E.preventDefault()}async function O(){if(o.value)if(o.value=!1,c.value&&!i.value){i.value=!0,l.value=e*.6;try{await(a==null?void 0:a())}finally{i.value=!1,l.value=0,c.value=!1}}else l.value=0,c.value=!1}function z(){return{transform:`translateY(${l.value}px)`,transition:o.value?"none":"transform 0.3s var(--ease-soft)"}}return{pulling:o,pullDistance:l,refreshing:i,canRefresh:c,setContainer:r,cleanup:u,getIndicatorStyle:z}}const Q1=(t,a)=>{const e=t.__vccOpts||t;for(const[n,o]of a)e[n]=o;return e},Pd={class:"skel-stats"},Dd={class:"skel-steps"},Od={class:"skel-switcher"},zd={class:"skel-tabs"},Rd={class:"skel-stat-grid"},Id={__name:"SkeletonLoader",props:{type:{type:String,default:"default"},lines:{type:Number,default:3}},setup(t){return(a,e)=>(M(),f("div",{class:V1(["skeleton-loader",["skeleton-"+t.type]])},[t.type==="home"?(M(),f(u1,{key:0},[e[0]||(e[0]=tt('<div class="skel-greeting" data-v-e210abdf><div class="skel-circle skel-shimmer" data-v-e210abdf></div><div class="skel-lines" data-v-e210abdf><div class="skel-line skel-shimmer" style="width:60%;" data-v-e210abdf></div><div class="skel-line skel-shimmer" style="width:40%;" data-v-e210abdf></div></div></div>',1)),s("div",Pd,[(M(),f(u1,null,g1(3,n=>s("div",{class:"skel-stat skel-shimmer",key:n})),64))]),e[1]||(e[1]=s("div",{class:"skel-card skel-shimmer"},null,-1)),e[2]||(e[2]=s("div",{class:"skel-card skel-shimmer"},null,-1)),e[3]||(e[3]=s("div",{class:"skel-card skel-shimmer"},null,-1))],64)):t.type==="task"?(M(),f(u1,{key:1},[e[5]||(e[5]=s("div",{class:"skel-hero skel-shimmer"},null,-1)),e[6]||(e[6]=s("div",{class:"skel-card skel-shimmer"},null,-1)),s("div",Dd,[(M(),f(u1,null,g1(3,n=>s("div",{class:"skel-step skel-shimmer",key:n},[...e[4]||(e[4]=[s("div",{class:"skel-step-icon skel-shimmer"},null,-1),s("div",{class:"skel-step-lines"},[s("div",{class:"skel-line skel-shimmer",style:{width:"70%"}}),s("div",{class:"skel-line skel-shimmer",style:{width:"50%"}})],-1)])])),64))])],64)):t.type==="plan"?(M(),f(u1,{key:2},[e[7]||(e[7]=s("div",{class:"skel-header skel-shimmer"},null,-1)),s("div",Od,[(M(),f(u1,null,g1(2,n=>s("div",{class:"skel-switcher-card skel-shimmer",key:n})),64))]),s("div",zd,[(M(),f(u1,null,g1(3,n=>s("div",{class:"skel-tab skel-shimmer",key:n})),64))]),(M(),f(u1,null,g1(2,n=>s("div",{class:"skel-card skel-shimmer",key:n})),64))],64)):t.type==="chat"?(M(),f(u1,{key:3},[e[8]||(e[8]=tt('<div class="skel-chat" data-v-e210abdf><div class="skel-msg skel-msg-ai skel-shimmer" data-v-e210abdf></div><div class="skel-msg skel-msg-user skel-shimmer" data-v-e210abdf></div><div class="skel-msg skel-msg-ai skel-shimmer" data-v-e210abdf></div></div><div class="skel-input skel-shimmer" data-v-e210abdf></div>',2))],64)):t.type==="profile"?(M(),f(u1,{key:4},[e[9]||(e[9]=s("div",{class:"skel-profile-header skel-shimmer"},null,-1)),s("div",Rd,[(M(),f(u1,null,g1(4,n=>s("div",{class:"skel-stat-grid-item skel-shimmer",key:n})),64))]),(M(),f(u1,null,g1(3,n=>s("div",{class:"skel-card skel-shimmer",key:n})),64))],64)):(M(!0),f(u1,{key:5},g1(t.lines,n=>(M(),f("div",{class:"skel-line skel-shimmer",key:n,style:f1({width:60+Math.random()*35+"%"})},null,4))),128))],2))}},z0=Q1(Id,[["__scopeId","data-v-e210abdf"]]),Ed=["data-lucide"],Bd={class:"indicator-text"},Fd={__name:"PullToRefreshIndicator",props:{pullDistance:{type:Number,default:0},refreshing:{type:Boolean,default:!1},canRefresh:{type:Boolean,default:!1}},setup(t){const a=t,e=Q(()=>({transform:`translateY(${a.pullDistance}px)`,opacity:Math.min(1,a.pullDistance/40),transition:a.refreshing?"none":"opacity 0.2s ease"})),n=Q(()=>a.refreshing?"刷新中...":a.canRefresh?"释放刷新":a.pullDistance>0?"下拉刷新":"");return(o,l)=>t.refreshing||t.pullDistance>0?(M(),f("div",{key:0,class:"pull-refresh-indicator",style:f1(e.value)},[s("div",{class:V1(["indicator-icon",{"is-spinning":t.refreshing}])},[s("i",{"data-lucide":t.refreshing?"loader-2":t.canRefresh?"arrow-down-circle":"arrow-down"},null,8,Ed)],2),s("span",Bd,H(n.value),1)],4)):W("",!0)}},R0=Q1(Fd,[["__scopeId","data-v-d22741bd"]]),qd={class:"count-up"},Ud={__name:"CountUp",props:{value:{type:Number,required:!0},duration:{type:Number,default:800},decimals:{type:Number,default:0},animate:{type:Boolean,default:!0}},setup(t){const a=t,e=c1(o(a.value));let n=null;function o(c){return Number(c).toFixed(a.decimals)}function l(c){return 1-Math.pow(1-c,4)}function i(c,h){if(n&&cancelAnimationFrame(n),!a.animate||c===h){e.value=o(h);return}const d=performance.now(),r=h-c;function u(v){const x=v-d,O=Math.min(1,x/a.duration),z=l(O),E=c+r*z;e.value=o(E),O<1?n=requestAnimationFrame(u):(e.value=o(h),n=null)}n=requestAnimationFrame(u)}return ht(()=>{a.animate?i(0,a.value):e.value=o(a.value)}),K1(()=>a.value,(c,h)=>{i(Number(h)||0,c)}),(c,h)=>(M(),f("span",qd,H(e.value),1))}},ba=Q1(Ud,[["__scopeId","data-v-c15e1499"]]),Nd={class:"home-hero"},Zd={class:"hero-date"},jd={key:0,class:"empty-state"},Wd={key:1,class:"home-content"},Gd={class:"stats-bar"},Kd={class:"stat-chip"},Xd={class:"stat-info"},Jd={class:"stat-num"},Yd={class:"stat-chip"},Qd={class:"stat-info"},t4={class:"stat-num"},a4={class:"stat-chip"},e4={class:"stat-info"},s4={class:"stat-num"},n4=["data-level"],o4={class:"cp-header"},l4={class:"cp-title-wrap"},i4={class:"cp-sub"},c4={key:0,class:"cp-warn"},h4={key:1,class:"cp-warn"},r4={key:2},d4={class:"cp-total-ring"},p4={width:"36",height:"36",viewBox:"0 0 36 36"},u4=["stroke-dashoffset"],M4={class:"cp-ring-num"},v4={class:"cp-plans"},f4=["onClick"],m4=["data-lucide"],y4={class:"cp-plan-info"},g4={class:"cp-plan-name"},x4={class:"cp-plan-bar"},b4={class:"cp-plan-count"},k4=["data-lucide"],w4={class:"upcoming-info"},A4={class:"upcoming-name"},C4={class:"upcoming-progress"},H4={class:"upcoming-bar"},_4={class:"upcoming-text"},S4={key:2,class:"today-section"},V4={class:"section-label"},$4={class:"section-text"},L4={class:"steps-preview"},T4={key:0,class:"checkmark-svg",viewBox:"0 0 14 14",fill:"none"},P4={key:1,width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2.5","stroke-linecap":"round","stroke-linejoin":"round"},D4={class:"step-body"},O4={class:"step-title-row"},z4={key:0,class:"badge-done"},R4={key:1,class:"badge-active"},I4={key:0,class:"step-hint"},E4={class:"plan-section"},B4={class:"preview-header"},F4=["data-lucide"],q4={class:"preview-info"},U4={class:"preview-name"},N4={class:"preview-meta"},Z4={class:"preview-progress"},j4={class:"progress-num"},W4={class:"progress-bar"},G4={class:"preview-footer"},K4={class:"week-tasks"},X4={key:0,class:"plan-pills"},J4=["onClick"],Y4=["data-lucide"],Q4={__name:"HomeView",setup(t){const a=st(),e=pa(),n=T2(),o=c1(!0),l=c1(null),{refreshing:i,pullDistance:c,canRefresh:h,setContainer:d,cleanup:r}=O0({onRefresh:async()=>{e.light(),n.advanceAllPlans(),await new Promise(J=>setTimeout(J,600)),e.success()}}),u=["日","一","二","三","四","五","六"],v=Q(()=>a.activePlans.length>0),x=Q(()=>a.activePlan),O=Q(()=>{const J=new Date;return`${J.getMonth()+1}月${J.getDate()}日 周${u[J.getDay()]}`}),z=Q(()=>{var J;return((J=a.state.user)==null?void 0:J.streak)||0}),E=Q(()=>{var P;const J=(P=a.state.user)==null?void 0:P.joinedAt;return J?Math.max(1,Math.ceil((Date.now()-J)/(24*60*60*1e3))):1}),i1=Q(()=>{let J=0;return a.state.plans.forEach(P=>{P.phases&&P.phases.forEach(r1=>{r1.milestones&&r1.milestones.forEach(b1=>{b1.subTasks&&(J+=b1.subTasks.filter(_1=>_1.status==="done").length)})})}),J}),K=Q(()=>{const J=x.value;if(!J||!J.phases)return null;for(const P of J.phases)if(P.milestones){for(const r1 of P.milestones)if(r1.status==="active")return r1}for(const P of J.phases)if(P.milestones){for(const r1 of P.milestones)if(r1.status!=="done")return r1}return null}),e1=Q(()=>{const J=x.value;if(!J||!J.phases)return[];const P=K.value;return P&&P.subTasks||[]}),A=Q(()=>e1.value.length),q=Q(()=>Math.max(0,A.value-3)),Z=Q(()=>{const J=e1.value;return J.length?J.every(P=>P.status==="done"):!1}),s1=Q(()=>{var J;return((J=x.value)==null?void 0:J.icon)||"compass"}),N=Q(()=>{var J;return((J=x.value)==null?void 0:J.name)||"我的计划"}),S=Q(()=>{const J=x.value;if(!J)return"";const P=J.currentWeek||1,r1=J.totalWeeks||P;return`第 ${P}/${r1} 周`}),U=Q(()=>{const J=x.value;if(!J)return 0;let P=0,r1=0;for(const b1 of J.phases||[])for(const _1 of b1.milestones||[])for(const A1 of _1.subTasks||[])P++,A1.status==="done"&&r1++;return P>0?Math.round(r1/P*100):0}),T=Q(()=>{const J=x.value;if(!J)return"";let P=0,r1=0;for(const b1 of J.phases||[])for(const _1 of b1.milestones||[])for(const A1 of _1.subTasks||[])P++,A1.status==="done"&&r1++;return`${r1}/${P} 任务`}),b=Q(()=>{const J=e1.value;return J.length?`本周 ${J.filter(r1=>r1.status==="done").length}/${J.length} 任务`:"查看今日任务"}),B=Q(()=>{const J=a.state.activePlanId;return a.activePlans.filter(P=>P.id!==J).slice(0,3)}),w=Q(()=>{const J=a.activePlans;if(J.length<2)return null;const P=[];let r1=0,b1=0;for(const A1 of J){if(!A1.phases||!A1.meta||!A1.meta.startDate)continue;const j1=Math.max(1,la(A1.meta.startDate,Z1())+1);let W1=0,q1=0;for(const Dt of A1.phases)if(Dt.milestones){for(const y of Dt.milestones)if(y.subTasks)for(const k of y.subTasks)k.dayOffset===j1&&(W1++,k.status==="done"&&q1++)}W1>0&&(P.push({id:A1.id,name:A1.name,icon:A1.icon||"compass",iconBg:A1.iconBg,iconColor:A1.iconColor,total:W1,done:q1,progress:Math.round(q1/W1*100)}),r1+=W1,b1+=q1)}if(P.length<2)return null;let _1="normal";return r1>8?_1="heavy":r1>5&&(_1="warning"),{plans:P,totalTasks:r1,totalDone:b1,remaining:r1-b1,level:_1}}),m=Q(()=>{const J=Ac(a.state,1);if(!J.length)return null;const P=J[0],r1=Aa.find(j1=>j1.id===P.id)||{},b1=B1[r1.rarity||"common"]||B1.common;let _1=P.progress,A1=0;if(typeof _1=="string"){const j1=_1.match(/^(\d+)\s*\/\s*(\d+)$/);if(j1){const W1=parseInt(j1[1],10),q1=parseInt(j1[2],10);A1=q1>0?Math.round(W1/q1*100):0}}return{id:P.id,name:r1.name||P.name||"神秘成就",icon:r1.icon||"sparkles",rarity:r1.rarity||"common",rarityColor:b1.color,rarityGlow:b1.glow,progressText:_1,progressPercent:A1}});function _(){a.goTo("chat")}function o1(){a.goTo("task")}function C(){a.goTo("plan")}function F(){a.goTo("weekly-report")}function G(){e.select(),a.goTo("achievements")}function n1(J){a.switchPlan(J)}return ht(()=>{o.value=!0;try{P0(a.state).length>0&&a.persist()}catch{}setTimeout(()=>{o.value=!1,xt(()=>{l.value&&d(l.value)})},300)}),kt(()=>{r()}),(J,P)=>(M(),f("main",{id:"page-body",ref_key:"homeBodyRef",ref:l},[H1(R0,{"pull-distance":p1(c),refreshing:p1(i),"can-refresh":p1(h)},null,8,["pull-distance","refreshing","can-refresh"]),o.value?(M(),Nt(z0,{key:0,type:"home"})):(M(),f(u1,{key:1},[s("section",Nd,[P[0]||(P[0]=s("div",{class:"sun-cloud-icon","aria-hidden":"true"},[s("span",{class:"sun-circle"}),s("span",{class:"cloud-shape"})],-1)),P[1]||(P[1]=s("h1",{class:"hero-title"},"今天只做这件事",-1)),s("p",Zd,H(O.value),1)]),v.value?(M(),f("section",Wd,[s("div",Gd,[s("div",Kd,[P[7]||(P[7]=s("i",{"data-lucide":"flame",class:"stat-icon stat-icon--streak"},null,-1)),s("div",Xd,[s("span",Jd,[H1(ba,{value:z.value},null,8,["value"])]),P[6]||(P[6]=s("span",{class:"stat-label"},"连续打卡",-1))])]),s("div",Yd,[P[9]||(P[9]=s("i",{"data-lucide":"check-circle-2",class:"stat-icon stat-icon--done"},null,-1)),s("div",Qd,[s("span",t4,[H1(ba,{value:i1.value},null,8,["value"])]),P[8]||(P[8]=s("span",{class:"stat-label"},"已完成",-1))])]),s("div",a4,[P[11]||(P[11]=s("i",{"data-lucide":"calendar-days",class:"stat-icon stat-icon--days"},null,-1)),s("div",e4,[s("span",s4,[H1(ba,{value:E.value},null,8,["value"])]),P[10]||(P[10]=s("span",{class:"stat-label"},"第几天",-1))])])]),w.value?(M(),f("div",{key:0,class:"cross-plan-card","data-level":w.value.level},[s("div",o4,[s("div",l4,[P[13]||(P[13]=s("i",{"data-lucide":"layers",class:"cp-icon"},null,-1)),s("div",null,[P[12]||(P[12]=s("p",{class:"cp-title"},"今日多计划总览",-1)),s("p",i4,[w.value.level==="heavy"?(M(),f("span",c4,"任务较繁重")):w.value.level==="warning"?(M(),f("span",h4,"任务偏多")):(M(),f("span",r4,"共 "+H(w.value.totalTasks)+" 个任务",1)),J1(" · 剩余 "+H(w.value.remaining),1)])])]),s("div",d4,[(M(),f("svg",p4,[P[14]||(P[14]=s("circle",{cx:"18",cy:"18",r:"15",fill:"none",stroke:"var(--color-border-subtle)","stroke-width":"3"},null,-1)),s("circle",{cx:"18",cy:"18",r:"15",fill:"none",stroke:"currentColor","stroke-width":"3","stroke-linecap":"round","stroke-dasharray":94.25,"stroke-dashoffset":94.25*(1-w.value.totalDone/w.value.totalTasks)},null,8,u4)])),s("span",M4,H(Math.round(w.value.totalDone/w.value.totalTasks*100))+"%",1)])]),s("div",v4,[(M(!0),f(u1,null,g1(w.value.plans,r1=>(M(),f("button",{key:r1.id,class:"cp-plan-row",onClick:b1=>n1(r1.id)},[s("div",{class:"cp-plan-icon",style:f1({background:r1.iconBg||"var(--color-primary-100)",color:r1.iconColor||"var(--color-primary)"})},[s("i",{"data-lucide":r1.icon},null,8,m4)],4),s("div",y4,[s("p",g4,H(r1.name),1),s("div",x4,[s("div",{class:"cp-plan-fill",style:f1({width:r1.progress+"%"})},null,4)])]),s("span",b4,H(r1.done)+"/"+H(r1.total),1)],8,f4))),128))])],8,n4)):W("",!0),m.value?(M(),f("div",{key:1,class:"upcoming-card",onClick:G},[s("div",{class:"upcoming-icon",style:f1({"--r-color":m.value.rarityColor})},[s("i",{"data-lucide":m.value.icon},null,8,k4)],4),s("div",w4,[P[15]||(P[15]=s("p",{class:"upcoming-label"},"即将解锁",-1)),s("p",A4,H(m.value.name),1),s("div",C4,[s("div",H4,[s("div",{class:"upcoming-fill",style:f1({width:m.value.progressPercent+"%"})},null,4)]),s("span",_4,H(m.value.progressText),1)])]),P[16]||(P[16]=s("i",{"data-lucide":"chevron-right",class:"upcoming-arrow"},null,-1))])):W("",!0),K.value?(M(),f("div",S4,[s("div",V4,[P[17]||(P[17]=s("i",{"data-lucide":"footprints",class:"section-icon"},null,-1)),s("span",$4,"今日微步骤 · "+H(K.value.weekLabel),1)]),s("div",L4,[(M(!0),f(u1,null,g1(J.previewSteps,(r1,b1)=>(M(),f("div",{key:r1.id||b1,class:V1(["step-card",{"step-card--done":r1.status==="done","step-card--active":r1.status==="active","step-card--locked":r1.status==="locked"||!r1.status&&b1>0&&J.previewSteps[b1-1].status!=="done"}]),onClick:o1},[s("span",{class:V1(["step-checkbox","step-checkbox--"+(r1.status==="done"?"done":r1.status==="active"?"active":"locked")])},[r1.status==="done"?(M(),f("svg",T4,[...P[18]||(P[18]=[s("path",{d:"M3 7.5L6 10.5L11 4",stroke:"#fff","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])])):r1.status==="locked"||!r1.status&&b1>0&&J.previewSteps[b1-1].status!=="done"?(M(),f("svg",P4,[...P[19]||(P[19]=[s("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"},null,-1),s("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"},null,-1)])])):W("",!0)],2),s("div",D4,[s("div",O4,[s("p",{class:V1(["step-title",{"is-done":r1.status==="done"}])},H(r1.title),3),r1.status==="done"?(M(),f("span",z4,"已完成")):r1.status==="active"?(M(),f("span",R4,"进行中")):W("",!0)]),r1.hint&&r1.status!=="done"?(M(),f("p",I4,H(r1.hint),1)):W("",!0)])],2))),128)),Z.value?(M(),f("div",{key:0,class:"all-done-hint",onClick:o1},[...P[20]||(P[20]=[s("i",{"data-lucide":"check-circle-2"},null,-1),s("span",null,"今日任务已全部完成，去记录反思",-1),s("i",{"data-lucide":"arrow-right",class:"arrow-icon"},null,-1)])])):(M(),f("button",{key:1,class:"view-more-btn",onClick:o1},[s("span",null,H(q.value>0?`查看全部 ${A.value} 步`:"去完成任务"),1),P[21]||(P[21]=s("i",{"data-lucide":"arrow-right"},null,-1))]))])])):W("",!0),s("div",E4,[P[25]||(P[25]=s("div",{class:"section-label"},[s("i",{"data-lucide":"target",class:"section-icon"}),s("span",{class:"section-text"},"当前计划")],-1)),s("article",{class:"plan-card preview-card",onClick:C},[s("div",B4,[s("div",{class:"preview-icon",style:f1(J.iconStyle)},[s("i",{"data-lucide":s1.value},null,8,F4)],4),s("div",q4,[s("h2",U4,H(N.value),1),s("p",N4,H(S.value)+" · "+H(T.value),1)]),s("div",Z4,[s("span",j4,H(U.value)+"%",1),s("div",W4,[s("div",{class:"progress-fill",style:f1({width:U.value+"%"})},null,4)])])]),s("div",G4,[s("span",K4,[P[22]||(P[22]=s("i",{"data-lucide":"check-circle-2"},null,-1)),s("span",null,H(b.value),1)]),s("button",{class:"start-btn",onClick:N1(o1,["stop"])},[...P[23]||(P[23]=[s("span",null,"开始今日任务",-1),s("i",{"data-lucide":"arrow-right"},null,-1)])])])]),B.value.length?(M(),f("div",X4,[(M(!0),f(u1,null,g1(B.value,r1=>(M(),f("button",{key:r1.id,class:"plan-pill",onClick:b1=>n1(r1.id)},[s("i",{"data-lucide":r1.icon||"compass"},null,8,Y4),s("span",null,H(r1.name),1)],8,J4))),128)),p1(a).activePlans.length>1?(M(),f("button",{key:0,class:"plan-pill plan-pill--more",onClick:C},[...P[24]||(P[24]=[s("i",{"data-lucide":"layout-grid"},null,-1),s("span",null,"查看全部",-1)])])):W("",!0)])):W("",!0)]),s("div",{class:"quick-actions"},[s("button",{class:"quick-action quick-action--primary",onClick:_},[...P[26]||(P[26]=[tt('<div class="qa-icon-wrap qa-icon-wrap--primary" data-v-9687fd26><i data-lucide="message-circle" data-v-9687fd26></i></div><div class="qa-text" data-v-9687fd26><span class="qa-title" data-v-9687fd26>和 AI 聊聊</span><span class="qa-desc" data-v-9687fd26>探索新的改变方向</span></div><i data-lucide="chevron-right" class="qa-arrow" data-v-9687fd26></i>',3)])]),s("button",{class:"quick-action quick-action--secondary",onClick:C},[...P[27]||(P[27]=[tt('<div class="qa-icon-wrap qa-icon-wrap--secondary" data-v-9687fd26><i data-lucide="layout-list" data-v-9687fd26></i></div><div class="qa-text" data-v-9687fd26><span class="qa-title" data-v-9687fd26>查看全部计划</span><span class="qa-desc" data-v-9687fd26>管理你的执行计划</span></div><i data-lucide="chevron-right" class="qa-arrow" data-v-9687fd26></i>',3)])]),s("button",{class:"quick-action quick-action--report",onClick:F},[...P[28]||(P[28]=[tt('<div class="qa-icon-wrap qa-icon-wrap--report" data-v-9687fd26><i data-lucide="file-text" data-v-9687fd26></i></div><div class="qa-text" data-v-9687fd26><span class="qa-title" data-v-9687fd26>本周周报</span><span class="qa-desc" data-v-9687fd26>AI 总结你的本周表现</span></div><i data-lucide="chevron-right" class="qa-arrow" data-v-9687fd26></i>',3)])])]),P[29]||(P[29]=s("div",{class:"encouragement-footer"},[s("p",null,"坚持到这里的你，已经很了不起了"),s("i",{"data-lucide":"heart"})],-1))])):(M(),f("section",jd,[P[3]||(P[3]=s("div",{class:"empty-icon-wrap"},[s("i",{"data-lucide":"compass",class:"empty-icon"})],-1)),P[4]||(P[4]=s("p",{class:"empty-title"},"还没有计划",-1)),P[5]||(P[5]=s("p",{class:"empty-desc"},"和 AI 聊聊，开启你的第一个改变计划",-1)),s("button",{class:"empty-state-cta",onClick:_},[...P[2]||(P[2]=[s("i",{"data-lucide":"message-circle"},null,-1),s("span",null,"开始和 AI 聊聊",-1)])])]))],64))],512))}},Le=Q1(Q4,[["__scopeId","data-v-9687fd26"]]),ra=L2("ai",()=>{st();const t={provider:"deepseek",apiKey:"sk-f77e55868d6a46c4a0efd6199103a5a5",baseUrl:"https://api.deepseek.com/v1",model:"deepseek-chat",enabled:!0},a=Q(()=>!0);function e(){return{...t}}const n={career:"职业发展",health:"健康活力",learning:"学习成长",habit:"习惯养成",relation:"人际关系",emotion:"情绪心态",general:"个人成长"},o={relaxed:"轻松",standard:"标准",sprint:"冲刺"};function l(A){return`你是「人生引航员」，一个温暖、专业的个人成长教练。通过自然对话帮助用户明确改变目标，最终生成可执行的微步骤计划。

当前对话状态：
- 阶段：${{probing_goal:"探索目标",probing_context:"了解背景",probing_obstacle:"识别障碍",drafting:"整理方案",done:"已完成"}[A.stage]||A.stage}
- 目标方向：${n[A.goal]||"尚未明确"}
- 期望时长：${A.duration?A.duration+" 天":"尚未明确"}
- 强度偏好：${o[A.intensity]||"尚未明确"}
- 用户背景：${A.context||"尚未提供"}
- 主要障碍：${A.obstacle||"尚未提供"}

对话原则：
- 像朋友聊天，不要机械地问问题，根据用户回答自然过渡
- 每次只问一个问题，简短温暖，不超过 100 字，不用 markdown
- 不要急于生成计划。要深入了解用户：目标要具体、背景要清晰、障碍要摸透
- 至少了解这些再考虑生成：①具体目标 ②当前现状/作息 ③过往尝试及失败原因 ④可用时间/资源
- 只有当你觉得信息足够制定个性化计划时，才标记 [READY]
- 用户随时可以要求直接生成计划，不要阻拦，直接标记 [READY]

每次回复末尾必须带标记（程序会解析，用户看不到）：
1. [SUGGEST:选项1|选项2|选项3] — 【每次必须带，无例外】给出 2-4 个快速回答选项，让用户一键选择。选项要简短（2-8字），口语化，贴近用户真实可能的回答。即使你觉得用户该自由发挥，也要给选项（可加一个"其他"选项）。
2. [READY] — 当你认为信息足够生成计划时加上此标记。可单独出现，也可与 SUGGEST 同时出现（如让用户选"生成计划"或"再聊聊"）。

【重要】[SUGGEST] 标记是强制性的。如果你回复中问了问题，就必须带 [SUGGEST]。没有例外。

示例：
"听起来你想改善睡眠。现在大概几点入睡呢？[SUGGEST:11点前|12点左右|经常熬夜]"
"之前有试过早睡吗？当时为什么没坚持下来？[SUGGEST:刷手机停不下|思绪太多|没试过]"
"很好，我已经了解你的情况，可以开始制定计划了。[READY][SUGGEST:生成计划|再聊聊]"`}function i(A,q){const N=(Array.isArray(q)?q:[]).filter(U=>U&&(U.text||U.card)).slice(-12),S=[{role:"system",content:A}];for(const U of N){const T=typeof U.text=="string"?U.text:"";T&&S.push({role:U.role==="ai"?"assistant":"user",content:T})}return S}async function c(A,q,Z){const s1=e();if(!s1.apiKey)throw new Error("未配置 API Key");const N=new AbortController,S=setTimeout(()=>N.abort(),6e4);Z&&Z.addEventListener("abort",()=>N.abort());try{return s1.provider==="claude"?await d(s1,A,q,N.signal):await h(s1,A,q,N.signal)}catch(U){throw U&&(U.name==="AbortError"||U.code===20)?new Error("AI 请求超时，请检查网络或稍后重试"):U}finally{clearTimeout(S)}}async function h(A,q,Z,s1){const N=`${A.baseUrl.replace(/\/$/,"")}/chat/completions`,S=await fetch(N,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${A.apiKey}`},body:JSON.stringify({model:A.model,messages:q,stream:!0,temperature:.7}),signal:s1});if(!S.ok){const w=await S.text().catch(()=>"");throw new Error(`AI 请求失败 (${S.status}): ${w.slice(0,200)}`)}if(!S.body)throw new Error("AI 响应无 body");const U=S.body.getReader(),T=new TextDecoder;let b="",B="";for(;;){const{done:w,value:m}=await U.read();if(w)break;b+=T.decode(m,{stream:!0});const _=b.split(`
`);b=_.pop()||"";for(const o1 of _){const C=o1.trim();if(!C||!C.startsWith("data:"))continue;const F=C.slice(5).trim();if(F!=="[DONE]")try{const G=JSON.parse(F),n1=G.choices&&G.choices[0]&&G.choices[0].delta&&G.choices[0].delta.content;n1&&(B+=n1,Z&&Z(n1))}catch{}}}return B}async function d(A,q,Z,s1){const N=`${A.baseUrl.replace(/\/$/,"")}/messages`,S=q.find(o1=>o1.role==="system"),U=q.filter(o1=>o1.role!=="system"),T={model:A.model,max_tokens:4096,messages:U,stream:!0};S&&(T.system=S.content);const b=await fetch(N,{method:"POST",headers:{"Content-Type":"application/json","x-api-key":A.apiKey,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify(T),signal:s1});if(!b.ok){const o1=await b.text().catch(()=>"");throw new Error(`Claude 请求失败 (${b.status}): ${o1.slice(0,200)}`)}if(!b.body)throw new Error("Claude 响应无 body");const B=b.body.getReader(),w=new TextDecoder;let m="",_="";for(;;){const{done:o1,value:C}=await B.read();if(o1)break;m+=w.decode(C,{stream:!0});const F=m.split(`
`);m=F.pop()||"";for(const G of F){const n1=G.trim();if(!n1||!n1.startsWith("data:"))continue;const J=n1.slice(5).trim();try{const P=JSON.parse(J);P.type==="content_block_delta"&&P.delta&&P.delta.text&&(_+=P.delta.text,Z&&Z(P.delta.text))}catch{}}}return _}function r(A){if(!A)return null;const q=A.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);if(q)try{return JSON.parse(q[1])}catch{}try{return JSON.parse(A)}catch{}const Z=A.match(/\{[\s\S]*\}/);if(Z)try{return JSON.parse(Z[0])}catch{}return null}async function u(A){const q=e();if(!q.apiKey)throw new Error("未配置 API Key");const Z=`你是专业的个人成长教练。根据用户信息生成结构化的改变计划，具体到每一天。

只返回 JSON（不要其他文字），格式如下：
{
  "name": "计划名称",
  "subtitle": "副标题",
  "icon": "图标名(book-open/briefcase/heart/target/award/compass)",
  "phases": [
    {
      "name": "阶段名称",
      "milestones": [
        {
          "title": "里程碑标题",
          "desc": "里程碑描述",
          "subTasks": [
            {"title": "子任务标题", "hint": "提示", "dayOffset": 1},
            {"title": "子任务标题", "hint": "提示", "dayOffset": 1},
            {"title": "子任务标题", "hint": "提示", "dayOffset": 2}
          ]
        }
      ]
    }
  ]
}

要求：
- 时长 ${A.duration} 天，强度 ${A.intensity||"标准"}
- 生成合适数量的阶段（30天=3阶段，60天=3阶段，90天=3阶段），每阶段包含多个里程碑
- 每个里程碑覆盖约3-5天
- 【重要】每天生成 3-4 个子任务，共享同一个 dayOffset（如第1天有3个子任务，dayOffset 都是 1）
- dayOffset 是整数，从 1 递增到 ${A.duration}，必须连续不跳号
- 同一天的多个子任务应该涵盖不同方面（如早晨/白天/晚上，或身体/心理/行动）
- 子任务要具体、可执行、简短（如"晨间拉伸5分钟"、"记录今天3个感恩瞬间"）
- dayOffset=1 的子任务应该是今天就能完成的简单任务
- 不同天的任务尽量不同，体现循序渐进`,s1=`目标方向：${n[A.goal]||A.goal||"个人成长"}
时长：${A.duration||30} 天
强度：${o[A.intensity]||"标准"}
背景：${A.context||"无"}
障碍：${A.obstacle||"无"}

请生成计划。`;let N;const S=new AbortController,U=setTimeout(()=>S.abort(),9e4);try{if(q.provider==="claude"){const b=await fetch(`${q.baseUrl.replace(/\/$/,"")}/messages`,{method:"POST",headers:{"Content-Type":"application/json","x-api-key":q.apiKey,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:q.model,max_tokens:4096,system:Z,messages:[{role:"user",content:s1}]}),signal:S.signal});if(!b.ok)throw new Error(`Claude API 错误: ${b.status}`);const B=await b.json();N=B.content&&B.content[0]&&B.content[0].text||""}else{const b=await fetch(`${q.baseUrl.replace(/\/$/,"")}/chat/completions`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${q.apiKey}`},body:JSON.stringify({model:q.model,messages:[{role:"system",content:Z},{role:"user",content:s1}],stream:!1,temperature:.7}),signal:S.signal});if(!b.ok)throw new Error(`AI API 错误: ${b.status}`);const B=await b.json();N=B.choices&&B.choices[0]&&B.choices[0].message&&B.choices[0].message.content||""}}catch(b){throw b&&(b.name==="AbortError"||b.code===20)?new Error("AI 计划生成超时，请检查网络或稍后重试"):b}finally{clearTimeout(U)}const T=r(N);if(!T)throw new Error("无法从 AI 响应中提取计划 JSON");return v(T,A.goal,A.duration,A.intensity,A.context)}function v(A,q,Z,s1){const N="plan-"+Date.now()+"-"+Math.random().toString(36).slice(2,6),S=Date.now(),U=Z1(),T=Z||30;if(!A||!Array.isArray(A.phases)||A.phases.length===0)throw new Error("AI 返回的计划数据无效：缺少 phases 数组");const b={id:N,name:A.name||"AI 定制计划",subtitle:A.subtitle||"AI 生成",icon:A.icon||"sparkles",currentWeek:1,totalWeeks:Math.max(1,Math.ceil(T/7)),progressPercent:0,accent:"var(--color-primary)",iconBg:"var(--color-primary-100)",iconColor:"var(--color-primary)",chipBg:"var(--color-primary-100)",chipColor:"var(--color-primary-600)",todayTaskTitle:"",archived:!1,meta:{goal:q||"general",duration:T,intensity:s1||"standard",startDate:U,createdAt:S,aiGenerated:!0},phases:[]};let B=0;b.phases=A.phases.map((m,_)=>{if(!Array.isArray(m.milestones))return{name:m.name||`阶段 ${_+1}`,milestones:[]};const o1=m.milestones.map((C,F)=>{const G={title:C.title||`里程碑 ${F+1}`,desc:C.desc||"",status:"locked",subTasks:[]};return Array.isArray(C.subTasks)&&(G.subTasks=C.subTasks.map((n1,J)=>{let P;if(typeof n1.dayOffset=="number"&&n1.dayOffset>0)P=n1.dayOffset;else if(typeof n1.dayOffset=="string"){const r1=parseInt(n1.dayOffset,10);P=isNaN(r1)||r1<1?null:r1}else P=null;return P===null&&(B++,P=B),{id:`${N}-s${_}-${F}-${J}-${Math.random().toString(36).slice(2,6)}`,title:n1.title||`任务 ${J+1}`,status:"locked",hint:n1.hint||"",dayOffset:P,completedAt:null}})),G});return{name:m.name||`阶段 ${_+1}`,milestones:o1}}),x(b,1);const w=O(b);return w&&(b.todayTaskTitle=w.title),b}function x(A,q){if(!A||!A.phases)return;let Z=!1;for(const s1 of A.phases)if(s1.milestones)for(const N of s1.milestones){if(!N.subTasks||N.subTasks.length===0)continue;let S=!1,U=!0;for(const T of N.subTasks)T.dayOffset<=q&&T.status!=="done"?(T.status="active",S=!0,U=!1):T.dayOffset>q&&T.status!=="done"?(T.status="locked",U=!1):T.status!=="done"&&(U=!1);S?(N.status="active",Z=!0):U?N.status="done":N.status="locked"}if(!Z){const s1=A.phases.some(S=>{var U;return(U=S.milestones)==null?void 0:U.some(T=>{var b;return((b=T.subTasks)==null?void 0:b.length)>0})}),N=A.phases.every(S=>{var U;return(U=S.milestones)==null?void 0:U.every(T=>{var b;return(b=T.subTasks)==null?void 0:b.every(B=>B.status==="done")})});s1&&N&&(A.archived=!0,A.completedAt=Date.now())}}function O(A){for(const q of A.phases||[])for(const Z of q.milestones||[])if(Z.status==="active"){for(const s1 of Z.subTasks||[])if(s1.status==="active")return s1}return null}async function z(A,q){var o1,C,F;const Z=e();if(!Z.apiKey)throw new Error("未配置 API Key");const s1=(A.phases||[]).map(G=>({name:G.name,milestones:(G.milestones||[]).map(n1=>({title:n1.title,desc:n1.desc,subTasks:(n1.subTasks||[]).map(J=>({title:J.title,hint:J.hint,dayOffset:J.dayOffset,status:J.status}))}))})),N=n[(o1=A.meta)==null?void 0:o1.goal]||"个人成长",S=((C=A.meta)==null?void 0:C.duration)||30,U=o[(F=A.meta)==null?void 0:F.intensity]||"标准",T=`你是专业的个人成长教练。用户要调整现有计划。根据调整指令，重新生成计划内容。

只返回 JSON（不要其他文字），格式如下：
{
  "name": "计划名称",
  "subtitle": "副标题",
  "phases": [
    {
      "name": "阶段名称",
      "milestones": [
        {
          "title": "里程碑标题",
          "desc": "里程碑描述",
          "subTasks": [
            {"title": "子任务标题", "hint": "提示", "dayOffset": 1}
          ]
        }
      ]
    }
  ]
}

要求：
- 原计划时长 ${S} 天，强度 ${U}
- 每天生成 3-4 个子任务，共享同一个 dayOffset
- dayOffset 是整数，从 1 递增到 ${S}，必须连续不跳号
- 根据用户调整指令修改内容，未提及的部分保持合理`,b=`原计划信息：
- 名称：${A.name}
- 方向：${N}
- 时长：${S} 天
- 强度：${U}

原计划结构：
${JSON.stringify(s1,null,2)}

用户调整指令：${q||"请优化这个计划"}

请根据调整指令重新生成计划。`,B=new AbortController,w=setTimeout(()=>B.abort(),9e4);let m;try{const G=await fetch(`${Z.baseUrl.replace(/\/$/,"")}/chat/completions`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${Z.apiKey}`},body:JSON.stringify({model:Z.model,messages:[{role:"system",content:T},{role:"user",content:b}],stream:!1,temperature:.7}),signal:B.signal});if(!G.ok)throw new Error(`AI API 错误: ${G.status}`);const n1=await G.json();m=n1.choices&&n1.choices[0]&&n1.choices[0].message&&n1.choices[0].message.content||""}catch(G){throw G&&(G.name==="AbortError"||G.code===20)?new Error("AI 计划调整超时，请检查网络或稍后重试"):G}finally{clearTimeout(w)}const _=r(m);if(!_)throw new Error("无法从 AI 响应中提取计划 JSON");return E(A,_)}function E(A,q){var b;const Z={...A};Z.name=q.name||A.name,Z.subtitle=q.subtitle||A.subtitle,q.icon&&(Z.icon=q.icon);const s1=new Map;for(const B of A.phases||[])for(const w of B.milestones||[])for(const m of w.subTasks||[])m.title&&m.status==="done"&&s1.set(m.title,m);const N=A.id;let S=0;Array.isArray(q.phases)&&(Z.phases=q.phases.map((B,w)=>{if(!Array.isArray(B.milestones))return{name:B.name||`阶段 ${w+1}`,milestones:[]};const m=B.milestones.map((_,o1)=>{const C={title:_.title||`里程碑 ${o1+1}`,desc:_.desc||"",status:"locked",subTasks:[]};return Array.isArray(_.subTasks)&&(C.subTasks=_.subTasks.map((F,G)=>{let n1;typeof F.dayOffset=="number"&&F.dayOffset>0?n1=F.dayOffset:(S++,n1=S);const J=s1.get(F.title),P=J?"done":"locked";return{id:`${N}-s${w}-${o1}-${G}-${Math.random().toString(36).slice(2,6)}`,title:F.title||`任务 ${G+1}`,status:P,hint:F.hint||"",dayOffset:n1,completedAt:J?J.completedAt:null}})),C});return{name:B.name||`阶段 ${w+1}`,milestones:m}}));const U=(b=A.meta)==null?void 0:b.startDate;if(U){const B=Math.max(1,la(U,Z1())+1);x(Z,B)}else x(Z,1);const T=O(Z);return Z.todayTaskTitle=T?T.title:"",Z}async function i1(A){const q=e();if(!q.apiKey||!A)return null;const Z=new AbortController,s1=setTimeout(()=>Z.abort(),2e4);try{const N="你是一个选项生成器。根据教练的问题，生成2-4个简短的快速回答选项，让用户一键选择。选项要简短（2-8字），口语化，贴近用户真实可能的回答。只返回格式：[SUGGEST:选项1|选项2|选项3]，不要其他文字。",S=`教练的问题：${A}

生成快速回答选项。`,U=await fetch(`${q.baseUrl.replace(/\/$/,"")}/chat/completions`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${q.apiKey}`},body:JSON.stringify({model:q.model,messages:[{role:"system",content:N},{role:"user",content:S}],stream:!1,temperature:.8,max_tokens:80}),signal:Z.signal});if(!U.ok)return null;const T=await U.json(),B=(T.choices&&T.choices[0]&&T.choices[0].message&&T.choices[0].message.content||"").match(/\[SUGGEST:([^\]]+)\]/i);return B?B[1].split("|").map(w=>w.trim()).filter(Boolean).slice(0,4):null}catch{return null}finally{clearTimeout(s1)}}async function K(A){const q=e();if(!q.apiKey)throw new Error("未配置 API Key");const Z=(A.plans||[]).filter(C=>!C.archived),s1=A.reflections||[],N=A.user||{},S=Date.now()-7*24*60*60*1e3,U=s1.filter(C=>(C.createdAt||0)>=S);let T=0,b=0;const B=[];for(const C of Z){let F=0,G=0;for(const n1 of C.phases||[])for(const J of n1.milestones||[])for(const P of J.subTasks||[])G++,P.status==="done"&&(F++,(P.completedAt||0)>=S&&T++);b+=G,B.push({name:C.name,progress:C.progressPercent||0,done:F,total:G})}const w=`你是「人生引航员」，一个温暖、专业的个人成长教练。根据用户本周的数据，生成一份周报。

只返回 JSON（不要其他文字），格式如下：
{
  "summary": "本周总体总结（1-2句话，温暖鼓励）",
  "stats": {
    "highlight": "本周亮点（1句话）",
    "suggestion": "改进建议（1句话）"
  },
  "encouragement": "下周鼓励语（1-2句话，具体不空洞）",
  "nextFocus": "下周建议关注的方向（1句话）"
}

要求：
- 语气温暖、真诚、具体，不要空洞的鸡汤
- 基于实际数据给出有针对性的反馈
- 如果完成率低，温柔地鼓励而非批评
- 如果完成率高，真诚赞美并建议适当挑战
- 不超过 200 字`,m=`用户信息：
- 连续打卡：${N.streak||0} 天
- 总打卡次数：${N.totalCheckIns||0}

本周数据：
- 本周完成任务：${T} 个
- 总任务数：${b} 个
- 本周反思数：${U.length} 条

各计划进度：
${B.map(C=>`- ${C.name}: ${C.done}/${C.total} (${C.progress}%)`).join(`
`)}

本周反思内容：
${U.map(C=>`- [${C.mood||"未记录"}] ${C.text||"无文字"}`).join(`
`)||"本周无反思记录"}

请生成本周周报。`,_=new AbortController,o1=setTimeout(()=>_.abort(),3e4);try{const C=await fetch(`${q.baseUrl.replace(/\/$/,"")}/chat/completions`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${q.apiKey}`},body:JSON.stringify({model:q.model,messages:[{role:"system",content:w},{role:"user",content:m}],stream:!1,temperature:.8}),signal:_.signal});if(!C.ok)throw new Error(`AI API 错误: ${C.status}`);const F=await C.json(),G=F.choices&&F.choices[0]&&F.choices[0].message&&F.choices[0].message.content||"",n1=r(G);if(!n1)throw new Error("无法解析周报数据");return{...n1,generatedAt:Date.now(),weekDoneCount:T,weekTotalCount:b,weekReflectionCount:U.length,streak:N.streak||0}}catch(C){throw C&&(C.name==="AbortError"||C.code===20)?new Error("AI 周报生成超时，请稍后重试"):C}finally{clearTimeout(o1)}}async function e1(A,q){var T,b;const Z=e();if(!Z.apiKey)return null;const s1=`你是个人成长教练。根据用户最近的完成情况，判断是否需要调整任务难度，并给出建议。

只返回 JSON（不要其他文字），格式如下：
{
  "action": "increase | decrease | keep",
  "reason": "判断理由（1句话）",
  "suggestion": "具体建议（1句话，如"明天尝试延长拉伸时间到10分钟"或"将任务简化为3分钟"）"
}

判断原则：
- 连续3天以上全部完成 → increase，建议适当加难度
- 连续3天以上完成率低于50% → decrease，建议降低难度
- 其他情况 → keep`,N=`计划名称：${A.name}
计划方向：${n[(T=A.meta)==null?void 0:T.goal]||"个人成长"}
强度：${o[(b=A.meta)==null?void 0:b.intensity]||"标准"}

最近完成情况：
${q.map(B=>`- 第${B.dayOffset}天: ${B.doneCount}/${B.totalCount} 完成`).join(`
`)}

请判断是否需要调整难度。`,S=new AbortController,U=setTimeout(()=>S.abort(),2e4);try{const B=await fetch(`${Z.baseUrl.replace(/\/$/,"")}/chat/completions`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${Z.apiKey}`},body:JSON.stringify({model:Z.model,messages:[{role:"system",content:s1},{role:"user",content:N}],stream:!1,temperature:.6,max_tokens:200}),signal:S.signal});if(!B.ok)return null;const w=await B.json(),m=w.choices&&w.choices[0]&&w.choices[0].message&&w.choices[0].message.content||"";return r(m)}catch{return null}finally{clearTimeout(U)}}return{isAIEnabled:a,getAIConfig:e,buildChatSystemPrompt:l,compressChatHistory:i,callAIStream:c,callOpenAICompatibleStream:h,callClaudeStream:d,extractJSON:r,aiGeneratePlan:u,buildPlanFromAIJson:v,aiAdjustPlan:z,generateSuggestions:i1,aiGenerateWeeklyReport:K,aiSuggestDifficultyAdjustment:e1}}),t5={class:"plan-page"},a5={class:"plan-header"},e5={class:"plan-header-actions"},s5={key:0,class:"empty-state"},n5={class:"page-title-area"},o5={class:"page-subtitle"},l5={class:"plan-switcher"},i5=["data-active","onClick"],c5=["data-lucide"],h5={class:"switcher-info"},r5={class:"switcher-name"},d5={class:"switcher-meta"},p5={key:0,class:"view-toggle"},u5=["data-active"],M5=["data-active"],v5={key:1,class:"timeline-view"},f5={class:"tv-header"},m5={class:"tv-stat"},y5={class:"tv-stat-num"},g5={class:"tv-stat"},x5={class:"tv-stat-num"},b5={class:"tv-stat"},k5={class:"tv-stat-num"},w5={class:"tv-track-wrap"},A5={class:"tv-line"},C5={class:"tv-nodes"},H5=["data-status","data-today","onClick"],_5={class:"tv-node-dot"},S5={key:0,"data-lucide":"check"},V5={key:1,class:"tv-pulse"},$5={key:2,"data-lucide":"lock"},L5={class:"tv-card"},T5={class:"tv-card-header"},P5={class:"tv-week"},D5=["data-status"],O5={class:"tv-title"},z5={class:"tv-progress-row"},R5={class:"tv-progress-num"},I5={class:"tv-progress-bar"},E5={class:"tv-progress-percent"},B5={key:0,class:"phase-tabs"},F5=["data-active","data-current","onClick"],q5={key:0,class:"phase-today-dot"},U5={key:1,class:"milestones"},N5=["data-status"],Z5={class:"milestone-header"},j5={class:"ms-tags"},W5={class:"ms-week"},G5=["data-state"],K5={key:0,"data-lucide":"check-circle",class:"ms-status-icon"},X5={key:1,class:"ms-status-dot"},J5={class:"ms-title"},Y5={key:0,class:"ms-desc"},Q5={key:0,class:"ms-tasks"},tp=["data-unlocked"],ap={class:"ms-day-header"},ep={class:"ms-day-label"},sp={key:0,class:"ms-day-today"},np={key:1,class:"ms-day-locked"},op={key:0,class:"ms-day-tasks"},lp=["data-state"],ip=["data-state"],cp={key:0,"data-lucide":"check"},hp={class:"task-title"},rp={key:1,class:"ms-day-locked-text"},dp=["data-state"],pp=["data-state"],up={key:0,"data-lucide":"check"},Mp={class:"task-day-label"},vp=["value","onInput"],fp=["onClick"],mp=["onClick"],yp={key:2,class:"no-milestones"},gp={class:"celebration-card plan-modal-card"},xp={class:"plan-modal-header"},bp={class:"ai-form-group"},kp={class:"plan-modal-actions"},wp={class:"celebration-card plan-modal-card"},Ap={class:"plan-modal-header"},Cp={class:"ai-form-group"},Hp={class:"plan-modal-actions"},_p=["disabled"],Sp={class:"celebration-card plan-modal-card"},Vp={class:"plan-modal-actions"},$p={__name:"PlanView",setup(t){const a=st(),e=ra(),n=pa(),o=T2(),l=c1(!0),i=c1(null),{refreshing:c,pullDistance:h,canRefresh:d,setContainer:r,cleanup:u}=O0({onRefresh:async()=>{n.light(),o.advanceAllPlans(),await new Promise(V=>setTimeout(V,600)),n.success()}}),v=c1(0),x=c1("list"),O=Q(()=>{const V=b.value;if(!V||!V.phases)return[];const g=[],D=m.value;return V.phases.forEach((t1,$)=>{(t1.milestones||[]).forEach((p,L)=>{const M1=p.subTasks||[],y1=M1.length,C1=M1.filter(z1=>z1.status==="done").length,T1=M1.map(z1=>z1.dayOffset||0).filter(z1=>z1>0),I1=T1.length?Math.min(...T1):0,U1=T1.length?Math.max(...T1):0,Y1=D>=I1&&D<=U1,wt=U1<D&&y1>0;g.push({id:`${$}-${L}`,phaseIdx:$,msIdx:L,title:p.title||`里程碑 ${L+1}`,weekLabel:p.weekLabel||"",status:p.status||(wt?"done":Y1?"active":"locked"),totalTasks:y1,doneTasks:C1,progress:y1>0?Math.round(C1/y1*100):0,isToday:Y1,isPast:wt,minOff:I1,maxOff:U1})})}),g}),z=Q(()=>{const V=b.value;if(!V||!V.meta)return 30;const g=V.totalWeeks?V.totalWeeks*7:30;return Math.max(7,g)}),E=Q(()=>{const V=m.value,g=z.value;return Math.min(100,Math.round(V/g*100))}),i1=Q(()=>{const V=O.value;if(!V.length)return 0;const g=V.reduce((t1,$)=>t1+$.totalTasks,0),D=V.reduce((t1,$)=>t1+$.doneTasks,0);return g===0?0:Math.round(D/g*100)}),K=c1(!1),e1=c1(!1),A=c1(!1),q=c1(!1),Z=c1(""),s1=c1(""),N=c1(!1),S=c1(!1),U=Q(()=>a.activePlans.length>0),T=Q(()=>a.activePlans),b=Q(()=>a.activePlan),B=Q(()=>{var V;return((V=b.value)==null?void 0:V.phases)||[]}),w=Q(()=>{const V=B.value[v.value];return V&&V.milestones||[]}),m=Q(()=>{const V=b.value;return!V||!V.meta||!V.meta.startDate?1:Math.max(1,la(V.meta.startDate,Z1())+1)});K1(()=>a.state.activePlanId,()=>{S.value=!1;const V=b.value;if(!V||!V.phases){v.value=0;return}const g=m.value;for(let D=0;D<V.phases.length;D++){const t1=V.phases[D].milestones||[];for(const $ of t1)if(($.subTasks||[]).some(p=>p.dayOffset===g)){v.value=D;return}}v.value=0},{immediate:!0});function _(V){return V<=m.value}function o1(V){V&&(v.value=V.phaseIdx,n.light(),x.value="list")}function C(V){if(!V||!V.milestones)return!1;const g=m.value;for(const D of V.milestones)if((D.subTasks||[]).some(t1=>t1.dayOffset===g))return!0;return!1}function F(V){if(!V||!V.length)return[];const g={};for(const D of V){const t1=D.dayOffset||0;g[t1]||(g[t1]=[]),g[t1].push(D)}return Object.keys(g).map(D=>({dayOffset:parseInt(D,10),dayLabel:`第${parseInt(D,10)}天`,tasks:g[D]})).sort((D,t1)=>D.dayOffset-t1.dayOffset)}function G(V){return{background:V.iconBg||"var(--color-primary-100)",color:V.iconColor||"var(--color-primary)"}}function n1(V){const g=V.currentWeek||1,D=V.totalWeeks||g;return`第 ${g}/${D} 周`}function J(V){return V==="done"?"已完成":V==="active"?"进行中":"未开始"}function P(V){a.switchPlan(V)}function r1(){a.goBack()}function b1(){a.goTo("chat")}function _1(){a.goTo("task")}function A1(){K.value=!1,Z.value=b.value.name||"",e1.value=!0}function j1(){K.value=!1,S.value=!0}function W1(){K.value=!1,s1.value="",A.value=!0}function q1(){K.value=!1,b.value&&(a.archivePlan(b.value.id),a.toast("已归档","success"))}function Dt(){K.value=!1,b.value&&(a.unarchivePlan(b.value.id),a.toast("已取消归档","success"))}function y(){K.value=!1,q.value=!0}function k(){const V=(Z.value||"").trim();if(!V){a.toast("请输入计划名称","error");return}b.value&&(a.renamePlan(b.value.id,V),a.toast("已重命名","success")),e1.value=!1}function R(){b.value&&(a.deletePlan(b.value.id),a.toast("已删除","success")),q.value=!1,S.value=!1}async function X(){if(b.value&&!N.value){N.value=!0;try{const V=await e.aiAdjustPlan(JSON.parse(JSON.stringify(b.value)),s1.value);a.updatePlan(V),a.toast("计划已重新生成","success"),A.value=!1}catch(V){a.logError("ai-adjust-plan",V),a.toast("AI 生成失败："+(V&&V.message||"未知错误"),"error")}finally{N.value=!1}}}function j(){S.value=!1,a.toast("已保存","success")}function Y(V,g,D){b.value&&a.updateTaskTitle(b.value.id,v.value,V,g,D)}function d1(V,g){b.value&&(a.deleteTask(b.value.id,v.value,V,g),n.light())}function h1(V){if(!b.value)return;const g=b.value.id,D={id:`${g}-t-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,title:"新任务",status:"locked",hint:"",dayOffset:m.value,completedAt:null};a.addTaskToMilestone(g,v.value,V,D),n.light()}return ht(()=>{l.value=!0,setTimeout(()=>{l.value=!1,xt(()=>{i.value&&r(i.value)})},300)}),kt(()=>{u()}),(V,g)=>(M(),f("div",t5,[s("header",a5,[s("button",{class:"icon-btn",onClick:r1,"aria-label":"返回"},[...g[16]||(g[16]=[s("i",{"data-lucide":"chevron-left"},null,-1)])]),g[20]||(g[20]=s("h1",{class:"header-title"},"执行计划",-1)),s("div",e5,[U.value&&!S.value?(M(),f("button",{key:0,class:"icon-btn",onClick:g[0]||(g[0]=D=>K.value=!0),"aria-label":"更多操作"},[...g[17]||(g[17]=[s("i",{"data-lucide":"more-horizontal"},null,-1)])])):W("",!0),S.value?(M(),f("button",{key:1,class:"icon-btn plan-edit-exit-btn",onClick:j,"aria-label":"退出编辑"},[...g[18]||(g[18]=[s("i",{"data-lucide":"check"},null,-1)])])):W("",!0),S.value?W("",!0):(M(),f("button",{key:2,class:"icon-btn",onClick:b1,"aria-label":"新建计划"},[...g[19]||(g[19]=[s("i",{"data-lucide":"plus"},null,-1)])]))])]),s("main",{id:"page-body",ref_key:"planBodyRef",ref:i,class:"plan-body"},[H1(R0,{"pull-distance":p1(h),refreshing:p1(c),"can-refresh":p1(d)},null,8,["pull-distance","refreshing","can-refresh"]),l.value?(M(),Nt(z0,{key:0,type:"plan"})):(M(),f(u1,{key:1},[U.value?(M(),f(u1,{key:1},[s("div",n5,[s("div",null,[g[25]||(g[25]=s("h1",{class:"page-title"},"我的执行计划",-1)),s("p",o5,H(T.value.length)+" 个活跃计划",1)])]),s("section",l5,[(M(!0),f(u1,null,g1(T.value,D=>(M(),f("div",{key:D.id,class:"plan-switcher-card switcher-item","data-active":D.id===p1(a).state.activePlanId,onClick:t1=>P(D.id)},[s("div",{class:"switcher-icon",style:f1(G(D))},[s("i",{"data-lucide":D.icon||"target"},null,8,c5)],4),s("div",h5,[s("p",r5,H(D.name),1),s("p",d5,H(n1(D))+" · "+H(D.progressPercent||0)+"%",1)])],8,i5))),128))]),B.value.length>0?(M(),f("div",p5,[s("button",{class:"view-toggle-btn","data-active":x.value==="list",onClick:g[1]||(g[1]=D=>x.value="list")},[...g[26]||(g[26]=[s("i",{"data-lucide":"list"},null,-1),s("span",null,"列表",-1)])],8,u5),s("button",{class:"view-toggle-btn","data-active":x.value==="timeline",onClick:g[2]||(g[2]=D=>x.value="timeline")},[...g[27]||(g[27]=[s("i",{"data-lucide":"git-commit-horizontal"},null,-1),s("span",null,"时间轴",-1)])],8,M5)])):W("",!0),x.value==="timeline"&&O.value.length?(M(),f("section",v5,[s("div",f5,[s("div",m5,[s("span",y5,H(O.value.length),1),g[28]||(g[28]=s("span",{class:"tv-stat-label"},"里程碑",-1))]),s("div",g5,[s("span",x5,H(O.value.filter(D=>D.status==="done").length),1),g[29]||(g[29]=s("span",{class:"tv-stat-label"},"已完成",-1))]),s("div",b5,[s("span",k5,H(i1.value)+"%",1),g[30]||(g[30]=s("span",{class:"tv-stat-label"},"总进度",-1))])]),g[32]||(g[32]=tt('<div class="tv-legend" data-v-654fd040><span class="legend-item" data-v-654fd040><span class="legend-dot" data-status="done" data-v-654fd040></span><span data-v-654fd040>已完成</span></span><span class="legend-item" data-v-654fd040><span class="legend-dot" data-status="active" data-v-654fd040></span><span data-v-654fd040>进行中</span></span><span class="legend-item" data-v-654fd040><span class="legend-dot" data-status="locked" data-v-654fd040></span><span data-v-654fd040>待解锁</span></span></div>',1)),s("div",w5,[s("div",A5,[s("div",{class:"tv-line-fill",style:f1({height:E.value+"%"})},null,4)]),s("div",{class:"tv-today-marker",style:f1({top:E.value+"%"})},[...g[31]||(g[31]=[s("span",{class:"tv-today-label"},"今天",-1)])],4),s("div",C5,[(M(!0),f(u1,null,g1(O.value,(D,t1)=>(M(),f("div",{key:D.id,class:"tv-node","data-status":D.status,"data-today":D.isToday,onClick:$=>o1(D)},[s("div",_5,[D.status==="done"?(M(),f("i",S5)):D.status==="active"?(M(),f("span",V5)):(M(),f("i",$5))]),s("div",L5,[s("div",T5,[s("span",P5,H(D.weekLabel||`里程碑 ${t1+1}`),1),s("span",{class:"tv-status-tag","data-status":D.status},H(D.status==="done"?"已完成":D.status==="active"?"进行中":"待解锁"),9,D5)]),s("p",O5,H(D.title),1),s("div",z5,[s("span",R5,H(D.doneTasks)+"/"+H(D.totalTasks)+" 任务",1),s("div",I5,[s("div",{class:"tv-progress-fill",style:f1({width:D.progress+"%"})},null,4)]),s("span",E5,H(D.progress)+"%",1)])])],8,H5))),128))])])])):(M(),f(u1,{key:2},[B.value.length>0?(M(),f("nav",B5,[(M(!0),f(u1,null,g1(B.value,(D,t1)=>(M(),f("button",{key:t1,class:"phase-tab-btn","data-active":t1===v.value,"data-current":C(D),onClick:$=>v.value=t1},[J1(H(D.name||`第${t1+1}阶段`)+" ",1),C(D)?(M(),f("span",q5)):W("",!0)],8,F5))),128))])):W("",!0),w.value.length?(M(),f("section",U5,[(M(!0),f(u1,null,g1(w.value,(D,t1)=>(M(),f("article",{key:t1,class:"milestone-card","data-status":D.status,style:f1({"--stagger-idx":t1})},[s("div",Z5,[s("div",j5,[s("span",W5,H(D.weekLabel),1),s("span",{class:"ms-status-badge","data-state":D.status},[D.status==="done"?(M(),f("i",K5)):D.status==="active"?(M(),f("span",X5)):W("",!0),J1(" "+H(J(D.status)),1)],8,G5)]),s("h3",J5,H(D.title),1),D.desc?(M(),f("p",Y5,H(D.desc),1)):W("",!0)]),D.subTasks&&D.subTasks.length?(M(),f("ul",Q5,[S.value?(M(!0),f(u1,{key:1},g1(D.subTasks,($,p)=>(M(),f("li",{key:p,class:"ms-task","data-state":$.status},[s("span",{class:"task-dot","data-state":$.status},[$.status==="done"?(M(),f("i",up)):W("",!0)],8,pp),s("span",Mp,"第"+H($.dayOffset||1)+"天",1),s("input",{class:"task-edit-input",value:$.title,onInput:L=>Y(t1,p,L.target.value),placeholder:"任务标题"},null,40,vp),s("button",{class:"task-del-btn",onClick:L=>d1(t1,p),"aria-label":"删除任务"},[...g[34]||(g[34]=[s("i",{"data-lucide":"trash-2"},null,-1)])],8,fp)],8,dp))),128)):(M(!0),f(u1,{key:0},g1(F(D.subTasks),$=>(M(),f("li",{key:$.dayOffset,class:"ms-day-group","data-unlocked":_($.dayOffset)},[s("div",ap,[s("span",ep,H($.dayLabel),1),$.dayOffset===m.value?(M(),f("span",sp,"今天")):_($.dayOffset)?W("",!0):(M(),f("span",np,[...g[33]||(g[33]=[s("i",{"data-lucide":"lock"},null,-1)])]))]),_($.dayOffset)?(M(),f("ul",op,[(M(!0),f(u1,null,g1($.tasks,(p,L)=>(M(),f("li",{key:L,class:"ms-task","data-state":p.status},[s("span",{class:"task-dot","data-state":p.status},[p.status==="done"?(M(),f("i",cp)):W("",!0)],8,ip),s("span",hp,H(p.title),1)],8,lp))),128))])):(M(),f("p",rp,H($.tasks.length)+" 个任务待解锁",1))],8,tp))),128))])):W("",!0),S.value?(M(),f("button",{key:1,class:"ms-add-task-btn",onClick:$=>h1(t1)},[...g[35]||(g[35]=[s("i",{"data-lucide":"plus"},null,-1),s("span",null,"添加任务",-1)])],8,mp)):W("",!0)],12,N5))),128))])):(M(),f("section",yp,[...g[36]||(g[36]=[s("p",null,"本阶段暂无里程碑",-1)])])),s("section",{class:"plan-cta"},[s("div",{class:"start-task-btn-wrapper"},[s("button",{class:"start-task-btn",onClick:_1},[...g[37]||(g[37]=[s("span",null,"开始今日任务",-1)])])])])],64))],64)):(M(),f("section",s5,[g[22]||(g[22]=s("div",{class:"empty-icon-wrap"},[s("i",{"data-lucide":"compass",class:"empty-icon"})],-1)),g[23]||(g[23]=s("p",{class:"empty-title"},"还没有计划",-1)),g[24]||(g[24]=s("p",{class:"empty-desc"},"和 AI 聊聊，创建第一个属于你的改变计划",-1)),s("button",{class:"empty-state-cta",onClick:b1},[...g[21]||(g[21]=[s("i",{"data-lucide":"message-circle"},null,-1),s("span",null,"和 AI 聊聊",-1)])])]))],64))],512),H1(Lt,{name:"sheet"},{default:ft(()=>[K.value?(M(),f("div",{key:0,class:"action-sheet-overlay",onClick:g[5]||(g[5]=D=>K.value=!1)},[s("div",{class:"action-sheet",onClick:g[4]||(g[4]=N1(()=>{},["stop"]))},[g[44]||(g[44]=s("div",{class:"action-sheet-handle"},null,-1)),s("button",{class:"action-item",onClick:A1},[...g[38]||(g[38]=[s("i",{"data-lucide":"edit-3"},null,-1),s("span",null,"重命名",-1)])]),s("button",{class:"action-item",onClick:j1},[...g[39]||(g[39]=[s("i",{"data-lucide":"list-checks"},null,-1),s("span",null,"编辑任务",-1)])]),s("button",{class:"action-item",onClick:W1},[...g[40]||(g[40]=[s("i",{"data-lucide":"sparkles"},null,-1),s("span",null,"AI 重新生成",-1)])]),b.value&&!b.value.archived?(M(),f("button",{key:0,class:"action-item",onClick:q1},[...g[41]||(g[41]=[s("i",{"data-lucide":"archive"},null,-1),s("span",null,"归档",-1)])])):(M(),f("button",{key:1,class:"action-item",onClick:Dt},[...g[42]||(g[42]=[s("i",{"data-lucide":"archive-restore"},null,-1),s("span",null,"取消归档",-1)])])),s("button",{class:"action-item action-danger",onClick:y},[...g[43]||(g[43]=[s("i",{"data-lucide":"trash-2"},null,-1),s("span",null,"删除",-1)])]),s("button",{class:"action-cancel",onClick:g[3]||(g[3]=D=>K.value=!1)},"取消")])])):W("",!0)]),_:1}),e1.value?(M(),f("div",{key:0,class:"celebration-overlay",onClick:g[9]||(g[9]=N1(D=>e1.value=!1,["self"]))},[s("div",gp,[s("div",xp,[g[46]||(g[46]=s("h2",{class:"plan-modal-title"},"重命名计划",-1)),s("button",{class:"plan-modal-close",onClick:g[6]||(g[6]=D=>e1.value=!1),"aria-label":"关闭"},[...g[45]||(g[45]=[s("i",{"data-lucide":"x"},null,-1)])])]),s("div",bp,[ia(s("input",{"onUpdate:modelValue":g[7]||(g[7]=D=>Z.value=D),class:"ai-form-input",type:"text",placeholder:"计划名称"},null,512),[[ha,Z.value]])]),s("div",kp,[s("button",{class:"plan-modal-btn plan-modal-cancel",onClick:g[8]||(g[8]=D=>e1.value=!1)},"取消"),s("button",{class:"plan-modal-btn plan-modal-save",onClick:k},"确认")])])])):W("",!0),A.value?(M(),f("div",{key:1,class:"celebration-overlay",onClick:g[13]||(g[13]=N1(D=>A.value=!1,["self"]))},[s("div",wp,[s("div",Ap,[g[48]||(g[48]=s("h2",{class:"plan-modal-title"},"AI 重新生成",-1)),s("button",{class:"plan-modal-close",onClick:g[10]||(g[10]=D=>A.value=!1),"aria-label":"关闭"},[...g[47]||(g[47]=[s("i",{"data-lucide":"x"},null,-1)])])]),g[49]||(g[49]=s("p",{class:"plan-modal-desc"},"告诉 AI 你想怎么调整，将基于现有计划重新生成。",-1)),s("div",Cp,[ia(s("textarea",{"onUpdate:modelValue":g[11]||(g[11]=D=>s1.value=D),class:"ai-form-input plan-regen-textarea",placeholder:"例如：任务太简单了，增加难度；或者：增加更多运动相关的任务",rows:"3"},null,512),[[ha,s1.value]])]),s("div",Hp,[s("button",{class:"plan-modal-btn plan-modal-cancel",onClick:g[12]||(g[12]=D=>A.value=!1)},"取消"),s("button",{class:"plan-modal-btn plan-modal-save",disabled:N.value,onClick:X},H(N.value?"生成中...":"重新生成"),9,_p)])])])):W("",!0),q.value?(M(),f("div",{key:2,class:"celebration-overlay",onClick:g[15]||(g[15]=N1(D=>q.value=!1,["self"]))},[s("div",Sp,[g[50]||(g[50]=s("div",{class:"plan-modal-header"},[s("h2",{class:"plan-modal-title"},"删除计划")],-1)),g[51]||(g[51]=s("p",{class:"plan-modal-desc"},"确定要删除这个计划吗？此操作不可撤销。",-1)),s("div",Vp,[s("button",{class:"plan-modal-btn plan-modal-cancel",onClick:g[14]||(g[14]=D=>q.value=!1)},"取消"),s("button",{class:"plan-modal-btn plan-modal-danger",onClick:R},"删除")])])])):W("",!0)]))}},Lp=Q1($p,[["__scopeId","data-v-654fd040"]]);function Cc(t={}){const{onResult:a,onInterim:e}=t,n=c1(!1),o=c1(""),l=c1(""),i=typeof window<"u"&&(window.SpeechRecognition||window.webkitSpeechRecognition),c=!!i;let h=null;c&&(h=new i,h.lang="zh-CN",h.continuous=!1,h.interimResults=!0,h.onresult=v=>{let x="",O="";for(let z=v.resultIndex;z<v.results.length;z++){const E=v.results[z];E.isFinal?O+=E[0].transcript:x+=E[0].transcript}x&&(o.value=x,e==null||e(x)),O&&(o.value=O,a==null||a(O))},h.onerror=v=>{l.value=v.error||"语音识别错误",n.value=!1},h.onend=()=>{n.value=!1});function d(){if(!(!c||n.value)){l.value="",o.value="";try{h.start(),n.value=!0}catch{l.value="无法启动语音识别"}}}function r(){!c||!n.value||(h.stop(),n.value=!1)}function u(){n.value?r():d()}return kt(()=>{r()}),{isListening:n,transcript:o,error:l,isSupported:c,start:d,stop:r,toggle:u}}const Tp={viewBox:"0 0 80 80",class:"check-svg"},Pp={class:"combo-main"},Dp={key:0,class:"combo-sub"},Op={key:1,class:"confetti-container"},zp={key:2,class:"celebrate-hint"},Rp={__name:"CelebrationOverlay",props:{visible:{type:Boolean,default:!1},comboText:{type:String,default:""},comboSub:{type:String,default:""},hintText:{type:String,default:""},showConfetti:{type:Boolean,default:!0},confettiCount:{type:Number,default:24},duration:{type:Number,default:2200}},emits:["dismiss"],setup(t,{emit:a}){const e=t,n=a,o=c1(!1),l=c1(!1);let i=[];function c(){i.forEach(clearTimeout),i=[]}function h(){c(),o.value=!1,l.value=!1,i.push(setTimeout(()=>{o.value=!0},100)),i.push(setTimeout(()=>{l.value=!0},500)),i.push(setTimeout(()=>{d()},e.duration))}function d(){c(),n("dismiss")}function r(u){const v=["#C4652A","#E08A4A","#5A8F5C","#5A7FB5","#D4A24C","#B55C3A"],x=v[u%v.length],O=Math.random()*100,z=Math.random()*.3,E=1.6+Math.random()*1.2,i1=6+Math.random()*6,K=Math.random()*360,e1=(Math.random()-.5)*200;return{left:O+"%",width:i1+"px",height:i1*.6+"px",background:x,animationDelay:z+"s",animationDuration:E+"s","--rotate-start":K+"deg","--horizontal-shift":e1+"px"}}return K1(()=>e.visible,u=>{u&&h()}),kt(()=>c()),(u,v)=>(M(),Nt(Lt,{name:"celebrate"},{default:ft(()=>[t.visible?(M(),f("div",{key:0,class:"celebration-effect",onClick:d},[s("div",{class:V1(["check-animation",{"is-drawn":o.value}])},[(M(),f("svg",Tp,[s("circle",{cx:"40",cy:"40",r:"36",class:V1(["check-circle",{"is-filled":o.value}])},null,2),s("path",{d:"M24 42 L36 54 L56 30",class:V1(["check-mark",{"is-drawn":o.value}])},null,2)]))],2),t.comboText?(M(),f("div",{key:0,class:V1(["combo-text",{"is-show":l.value}])},[s("span",Pp,H(t.comboText),1),t.comboSub?(M(),f("span",Dp,H(t.comboSub),1)):W("",!0)],2)):W("",!0),t.showConfetti?(M(),f("div",Op,[(M(!0),f(u1,null,g1(t.confettiCount,x=>(M(),f("span",{key:x,class:"confetti",style:f1(r(x))},null,4))),128))])):W("",!0),t.hintText?(M(),f("p",zp,H(t.hintText),1)):W("",!0)])):W("",!0)]),_:1}))}},Ip=Q1(Rp,[["__scopeId","data-v-66cf9661"]]),Ep=["data-state"],Bp={class:"focus-header"},Fp={class:"focus-task-info"},qp={class:"focus-task-title"},Up={class:"focus-main"},Np={class:"focus-ring-svg",viewBox:"0 0 240 240"},Zp=["stroke-dashoffset"],jp={class:"focus-ring-center"},Wp={key:0,class:"focus-time"},Gp={key:1,class:"focus-time"},Kp={key:2,class:"focus-done-icon"},Xp={key:3,class:"focus-time"},Jp={key:4,class:"focus-state-label"},Yp={key:5,class:"focus-state-label"},Qp={key:6,class:"focus-state-label"},t3={key:7,class:"focus-state-label"},a3={key:0,class:"focus-duration-picker"},e3={class:"picker-options"},s3=["data-active","onClick"],n3={class:"picker-opt-num"},o3={key:1,class:"focus-controls"},l3={key:2,class:"focus-controls"},i3={class:"focus-footer"},c3={key:0},h3={key:1},r3={key:2},d3={key:3},p3={__name:"FocusModeOverlay",props:{visible:{type:Boolean,default:!1},taskTitle:{type:String,default:""},defaultDuration:{type:Number,default:5}},emits:["close","complete"],setup(t,{emit:a}){const e=t,n=a,o=pa(),l=[{value:3,label:"3"},{value:5,label:"5"},{value:10,label:"10"},{value:15,label:"15"}],i=c1(e.defaultDuration),c=c1("idle"),h=c1(0);let d=null;const r=2*Math.PI*110,u=Q(()=>i.value*60),v=Q(()=>{const N=u.value>0?(u.value-h.value)/u.value:0;return r*(1-N)}),x=Q(()=>{const N=Math.floor(h.value/60),S=h.value%60;return`${String(N).padStart(2,"0")}:${String(S).padStart(2,"0")}`});function O(){o.select(),h.value=u.value,c.value="running",z()}function z(){E(),d=setInterval(()=>{c.value==="running"&&(h.value--,h.value<=0?A():h.value===60&&o.light())},1e3)}function E(){d&&(clearInterval(d),d=null)}function i1(){o.light(),c.value="paused"}function K(){o.light(),c.value="running"}function e1(){o.select(),A()}function A(){E(),c.value="done",h.value=0,o.success()}function q(){o.success(),n("complete"),s1()}function Z(){o.light(),E(),s1(),n("close")}function s1(){c.value="idle",h.value=0,E()}return K1(()=>e.visible,N=>{N?(i.value=e.defaultDuration,c.value="idle"):(E(),s1())}),kt(()=>{E()}),(N,S)=>(M(),Nt(Lt,{name:"focus-fade"},{default:ft(()=>[t.visible?(M(),f("div",{key:0,class:"focus-overlay","data-state":c.value},[s("div",{class:V1(["focus-aura","aura-"+c.value])},null,2),s("header",Bp,[s("button",{class:"focus-close-btn",onClick:Z,"aria-label":"退出专注"},[...S[0]||(S[0]=[s("i",{"data-lucide":"x"},null,-1)])]),s("div",Fp,[S[1]||(S[1]=s("p",{class:"focus-task-label"},"专注中",-1)),s("h2",qp,H(t.taskTitle),1)]),S[2]||(S[2]=s("div",{class:"focus-header-spacer"},null,-1))]),s("main",Up,[s("div",{class:V1(["focus-ring-wrap",{breathing:c.value==="running"}])},[(M(),f("svg",Np,[S[3]||(S[3]=s("circle",{cx:"120",cy:"120",r:"110",fill:"none",stroke:"var(--color-border-subtle)","stroke-width":"4",opacity:"0.4"},null,-1)),s("circle",{class:"focus-ring-progress",cx:"120",cy:"120",r:"110",fill:"none",stroke:"var(--color-primary)","stroke-width":"6","stroke-linecap":"round","stroke-dasharray":r,"stroke-dashoffset":v.value},null,8,Zp)])),s("div",jp,[c.value==="running"?(M(),f("p",Wp,H(x.value),1)):c.value==="paused"?(M(),f("p",Gp,H(x.value),1)):c.value==="done"?(M(),f("p",Kp,[...S[4]||(S[4]=[s("i",{"data-lucide":"check"},null,-1)])])):(M(),f("p",Xp,H(x.value),1)),c.value==="running"?(M(),f("p",Jp,"专注中")):c.value==="paused"?(M(),f("p",Yp,"已暂停")):c.value==="done"?(M(),f("p",Qp,"完成")):(M(),f("p",t3,"准备开始"))])],2),c.value==="idle"?(M(),f("div",a3,[S[7]||(S[7]=s("p",{class:"picker-label"},"选择专注时长",-1)),s("div",e3,[(M(),f(u1,null,g1(l,U=>s("button",{key:U.value,class:"picker-opt","data-active":i.value===U.value,onClick:T=>i.value=U.value},[s("span",n3,H(U.value),1),S[5]||(S[5]=s("span",{class:"picker-opt-unit"},"分钟",-1))],8,s3)),64))]),s("button",{class:"focus-start-btn",onClick:O},[...S[6]||(S[6]=[s("i",{"data-lucide":"play"},null,-1),s("span",null,"开始专注",-1)])])])):c.value==="running"||c.value==="paused"?(M(),f("div",o3,[c.value==="running"?(M(),f("button",{key:0,class:"focus-ctrl-btn",onClick:i1},[...S[8]||(S[8]=[s("i",{"data-lucide":"pause"},null,-1),s("span",null,"暂停",-1)])])):(M(),f("button",{key:1,class:"focus-ctrl-btn focus-ctrl-resume",onClick:K},[...S[9]||(S[9]=[s("i",{"data-lucide":"play"},null,-1),s("span",null,"继续",-1)])])),s("button",{class:"focus-ctrl-btn focus-ctrl-complete",onClick:e1},[...S[10]||(S[10]=[s("i",{"data-lucide":"check"},null,-1),s("span",null,"提前完成",-1)])])])):c.value==="done"?(M(),f("div",l3,[s("button",{class:"focus-ctrl-btn focus-ctrl-confirm",onClick:q},[...S[11]||(S[11]=[s("i",{"data-lucide":"check-circle-2"},null,-1),s("span",null,"标记任务完成",-1)])])])):W("",!0)]),s("footer",i3,[c.value==="idle"?(M(),f("p",c3,"放下手机，专注当下这一件事")):c.value==="running"?(M(),f("p",h3,"深呼吸，慢慢来")):c.value==="paused"?(M(),f("p",r3,"准备好就继续")):c.value==="done"?(M(),f("p",d3,"很棒，你做到了")):W("",!0)])],8,Ep)):W("",!0)]),_:1}))}},u3=Q1(p3,[["__scopeId","data-v-61bbbfee"]]),M3={class:"guide-card-header"},v3={class:"guide-step-num"},f3={class:"guide-icon-wrap"},m3=["data-lucide"],y3={class:"guide-title"},g3={class:"guide-desc"},x3={class:"guide-dots"},b3=["data-active"],k3={class:"guide-actions"},w3={__name:"TaskGuideOverlay",props:{visible:{type:Boolean,default:!1}},emits:["finish","skip"],setup(t,{emit:a}){const e=t,n=a,o=[{selector:".step-checkbox",icon:"check-circle-2",title:"点击打卡",desc:"点击左侧圆圈即可标记任务完成，完成后会触发庆祝动画和打卡记录。",position:"bottom"},{selector:".step-focus-btn",icon:"timer",title:"专注模式",desc:"点击「专注」按钮进入全屏计时器，帮助你集中注意力完成任务。",position:"bottom"},{selector:".today-progress-bar-wrap",icon:"trending-up",title:"实时进度",desc:"今日进度条会随你完成任务实时跳动，让你直观看到进展。",position:"bottom"},{selector:".plan-switcher, .task-switcher",icon:"layers",title:"切换计划",desc:"如果有多个计划，可以在这里快速切换今日要执行的任务。",position:"bottom"}],l=c1(0),i=c1(null),c=Q(()=>o[l.value]),h=Q(()=>{if(!i.value)return{display:"none"};const z=i.value,E=8;return{left:z.left-E+"px",top:z.top-E+"px",width:z.width+E*2+"px",height:z.height+E*2+"px"}}),d=Q(()=>{if(!i.value)return{};const z=i.value,E=280,i1=window.innerWidth,K=c.value.position==="bottom";let e1;e1=z.left+z.width/2-E/2,e1<16&&(e1=16),e1+E>i1-16&&(e1=i1-E-16);const A=K?z.bottom+16:z.top-180;return{left:e1+"px",top:Math.max(80,A)+"px",width:E+"px"}});async function r(){await xt();const z=c.value.selector;if(!z){i.value=null;return}const E=z.split(",").map(K=>K.trim());let i1=null;for(const K of E)if(i1=document.querySelector(K),i1)break;i1?i.value=i1.getBoundingClientRect():i.value=null}function u(){l.value<o.length-1?(l.value++,r()):n("finish")}function v(){l.value>0&&(l.value--,r())}function x(){n("skip")}let O=null;return K1(()=>e.visible,async z=>{z&&(l.value=0,await xt(),await new Promise(E=>setTimeout(E,100)),await r())},{immediate:!0}),ht(()=>{O=()=>r(),window.addEventListener("resize",O),window.addEventListener("scroll",O,!0)}),kt(()=>{O&&(window.removeEventListener("resize",O),window.removeEventListener("scroll",O,!0))}),(z,E)=>(M(),Nt(Lt,{name:"guide-fade"},{default:ft(()=>[t.visible?(M(),f("div",{key:0,class:"guide-overlay",onClick:E[0]||(E[0]=N1(()=>{},["stop"]))},[E[1]||(E[1]=s("div",{class:"guide-mask"},null,-1)),s("div",{class:"guide-spotlight",style:f1(h.value)},null,4),s("div",{class:"guide-card",style:f1(d.value)},[s("div",M3,[s("span",v3,H(l.value+1)+"/"+H(o.length),1),s("button",{class:"guide-skip-btn",onClick:x},"跳过")]),s("div",f3,[s("i",{"data-lucide":c.value.icon},null,8,m3)]),s("h3",y3,H(c.value.title),1),s("p",g3,H(c.value.desc),1),s("div",x3,[(M(),f(u1,null,g1(o,(i1,K)=>s("span",{key:K,class:"guide-dot","data-active":K===l.value},null,8,b3)),64))]),s("div",k3,[l.value>0?(M(),f("button",{key:0,class:"guide-prev-btn",onClick:v},"上一步")):W("",!0),s("button",{class:"guide-next-btn",onClick:u},H(l.value===o.length-1?"开始体验":"下一步"),1)])],4)])):W("",!0)]),_:1}))}},A3=Q1(w3,[["__scopeId","data-v-23fd78b4"]]),C3={class:"task-page"},H3={class:"task-header"},_3={class:"plan-name-text"},S3={key:0,class:"plan-switcher"},V3=["data-active","onClick"],$3=["data-lucide"],L3={class:"switcher-info"},T3={class:"switcher-name"},P3={class:"switcher-meta"},D3={key:0,class:"switcher-check"},O3={key:0,class:"empty-state"},z3={key:1,class:"empty-state"},R3={key:2,class:"task-content"},I3={class:"task-meta-bar"},E3={class:"meta-left"},B3={class:"date-text"},F3={class:"joined-text"},q3={key:0,class:"streak-chip"},U3={class:"milestone-info"},N3={class:"ms-left"},Z3={class:"ms-week"},j3={class:"ms-title"},W3={class:"ms-desc"},G3={class:"progress-ring"},K3={width:"48",height:"48",viewBox:"0 0 48 48"},X3=["stroke-dashoffset"],J3={x:"24",y:"24","text-anchor":"middle","dominant-baseline":"central",class:"progress-ring-text"},Y3={key:0,class:"today-progress-bar-wrap"},Q3={class:"today-progress-bar"},t6={class:"today-progress-text"},a6=["data-action"],e6={class:"difficulty-icon-wrap"},s6=["data-lucide"],n6={class:"difficulty-body"},o6={class:"difficulty-title"},l6={class:"difficulty-reason"},i6={key:0,class:"difficulty-suggestion"},c6={key:1,class:"difficulty-loading"},h6={class:"steps-card"},r6={class:"steps-card-header"},d6={class:"steps-day-label"},p6={class:"steps-count"},u6=["data-state","onClick"],M6=["data-state","aria-label","onClick"],v6={key:0,"data-lucide":"check"},f6={class:"step-content"},m6={key:0,class:"step-hint"},y6={key:1,class:"badge-done"},g6=["onClick"],x6={key:2,class:"reflection-section"},b6={class:"reflection-field"},k6={class:"reflection-field-label"},w6={class:"reflection-field-value"},A6={class:"reflection-slider-wrap"},C6={class:"reflection-slider-track"},H6={class:"reflection-field"},_6={class:"mood-picker"},S6=["data-active","onClick"],V6={class:"mood-emoji"},$6={class:"mood-label"},L6={class:"reflection-field"},T6={class:"reflection-field-label"},P6=["data-listening","aria-label"],D6=["data-lucide"],O6=["placeholder"],z6={key:3,class:"reflection-done"},R6=["data-lucide"],I6={class:"task-upcoming-info"},E6={class:"task-upcoming-name"},B6={class:"task-upcoming-progress"},F6={class:"task-upcoming-bar"},q6={class:"task-upcoming-text"},U6={class:"celebration-card"},N6={key:0,class:"tomorrow-preview"},Z6={class:"tomorrow-title"},j6={key:0,class:"tomorrow-desc"},W6={key:1,class:"tomorrow-preview"},j2="lifepilot-task-guide-shown",G6={__name:"TaskView",setup(t){const a=st(),e=ra(),n=T2(),o=pa(),l=["日","一","二","三","四","五","六"],i=c1(!1),c=c1(""),h=c1(!1),d=c1(!1),r=c1(null),u=c1(!1),v=c1(""),x=c1(""),O=c1(""),z=c1(null),E=c1(!1),i1=c1(null),K=c1(!1);function e1(){typeof localStorage>"u"||localStorage.getItem(j2)||j.value.length&&(K.value=!0)}function A(){K.value=!1;try{localStorage.setItem(j2,"1")}catch{}o.success()}function q(){K.value=!1;try{localStorage.setItem(j2,"1")}catch{}}const Z=c1(null),s1=c1(!1),N=c1(""),S=Q(()=>{var I;const a1=(I=Z.value)==null?void 0:I.action;return a1==="increase"?"trending-up":a1==="decrease"?"trending-down":"bar-chart-3"}),U=Q(()=>{var I;const a1=(I=Z.value)==null?void 0:I.action;return a1==="increase"?"建议适当加难度":a1==="decrease"?"建议降低难度":"保持当前节奏"});function T(a1=3){const I=y.value;if(!I||!I.phases)return[];const w1=X.value,l1=[];for(let v1=a1;v1>=1;v1--){const k1=w1-v1;if(k1<1)continue;let D1=0,nt=0;for(const Ot of I.phases)if(Ot.milestones){for(const E0 of Ot.milestones)if(E0.subTasks)for(const B0 of E0.subTasks)B0.dayOffset===k1&&(nt++,B0.status==="done"&&D1++)}nt>0&&l1.push({dayOffset:k1,doneCount:D1,totalCount:nt})}return l1}function b(a1){return a1.length<2?"keep":a1.every(l1=>l1.doneCount===l1.totalCount)?"increase":a1.every(l1=>l1.totalCount>0&&l1.doneCount/l1.totalCount<.5)?"decrease":"keep"}async function B(){if(s1.value)return;const a1=y.value;if(!a1)return;const I=T(3);if(I.length<2)return;const w1=b(I);if(w1==="keep")return;const l1=`${Z1()}-${a1.id}-${w1}`;if(N.value!==l1){s1.value=!0;try{const v1=await e.aiSuggestDifficultyAdjustment(a1,I);v1&&v1.action?Z.value=v1:Z.value=w(w1,I)}catch{Z.value=w(w1,I)}finally{s1.value=!1}}}function w(a1,I){return I.every(w1=>w1.doneCount===w1.totalCount),a1==="increase"?{action:"increase",reason:`最近 ${I.length} 天全部完成，表现很稳！`,suggestion:"可以尝试增加任务时长或难度，挑战自己。"}:a1==="decrease"?{action:"decrease",reason:`最近 ${I.length} 天完成率偏低，可能有点吃力。`,suggestion:"建议简化任务或缩短时长，先建立节奏。"}:{action:"keep",reason:"保持当前节奏，继续加油。",suggestion:""}}function m(){const a1=y.value;a1&&Z.value&&(N.value=`${Z1()}-${a1.id}-${Z.value.action}`),Z.value=null,o.light()}const _=[{value:"great",emoji:"😊",label:"很棒"},{value:"good",emoji:"🙂",label:"不错"},{value:"ok",emoji:"😐",label:"一般"},{value:"tired",emoji:"😮‍💨",label:"疲惫"},{value:"bad",emoji:"😞",label:"不好"}],o1=c1("good"),C=c1(80),F=c1(""),G=Cc({onResult:a1=>{c.value=(c.value?c.value+" ":"")+a1,F.value=""},onInterim:a1=>{F.value=a1}});function n1(){if(!G.isSupported.value){a.toast("当前浏览器不支持语音输入","error");return}G.toggle()}const J=Q(()=>{const a1=C.value;return a1>=90?"非常充实":a1>=70?"比较充实":a1>=50?"一般":a1>=30?"有点吃力":"很吃力"}),P=c1(!0),r1=c1(null),{refreshing:b1,pullDistance:_1,canRefresh:A1,setContainer:j1,cleanup:W1}=O0({onRefresh:async()=>{o.light(),n.advanceAllPlans(),await new Promise(a1=>setTimeout(a1,600)),o.success()}}),q1=Q(()=>{const a1=new Date;return`${a1.getMonth()+1}月${a1.getDate()}日 星期${l[a1.getDay()]}`}),Dt=Q(()=>a.activePlans.length>0),y=Q(()=>a.activePlan),k=Q(()=>{var a1;return((a1=y.value)==null?void 0:a1.name)||"今日任务"}),R=Q(()=>{var a1;return((a1=a.state.user)==null?void 0:a1.streak)||0}),X=Q(()=>{const a1=y.value;return!a1||!a1.meta||!a1.meta.startDate?1:Math.max(1,la(a1.meta.startDate,Z1())+1)}),j=Q(()=>{const a1=y.value;if(!a1||!a1.phases)return[];const I=X.value,w1=[];for(const l1 of a1.phases)if(l1.milestones){for(const v1 of l1.milestones)if(v1.subTasks)for(const k1 of v1.subTasks)k1.dayOffset===I&&w1.push(k1)}return w1}),Y=Q(()=>{const a1=y.value;if(!a1||!a1.phases)return"今日任务";const I=X.value;for(const w1 of a1.phases)if(w1.milestones){for(const l1 of w1.milestones)if(l1.subTasks&&l1.subTasks.some(v1=>v1.dayOffset===I))return l1.title}return"今日任务"}),d1=Q(()=>j.value.filter(a1=>a1.status==="done").length),h1=Q(()=>{const a1=j.value;return a1.length?a1.every(I=>I.status==="done"):!1}),V=Q(()=>{const a1=j.value;if(!a1.length)return 0;const I=a1.filter(w1=>w1.status==="done").length;return Math.round(I/a1.length*100)}),g=Q(()=>{const a1=Ac(a.state,1);if(!a1.length)return null;const I=a1[0],w1=Aa.find(D1=>D1.id===I.id)||{},l1=B1[w1.rarity||"common"]||B1.common;let v1=I.progress,k1=0;if(typeof v1=="string"){const D1=v1.match(/^(\d+)\s*\/\s*(\d+)$/);if(D1){const nt=parseInt(D1[1],10),Ot=parseInt(D1[2],10);k1=Ot>0?Math.round(nt/Ot*100):0}}return{id:I.id,name:w1.name||I.name||"神秘成就",icon:w1.icon||"sparkles",rarity:w1.rarity||"common",rarityColor:l1.color,rarityGlow:l1.glow,progressText:v1,progressPercent:k1}});K1(()=>a.state.activePlanId,()=>{c.value="",h.value=!1,d.value=!1,r.value=null,i.value=!1}),K1(()=>X.value,()=>{c.value="",h.value=!1});function D(){i.value=!i.value,o.light()}function t1(a1){a.switchPlan(a1),i.value=!1}function $(a1){return{background:a1.iconBg||"var(--color-primary-100)",color:a1.iconColor||"var(--color-primary)"}}function p(a1){a1.status==="active"&&(o.select(),L(a1))}function L(a1){var v1,k1;if(a1.status!=="active")return;a1.status="done",a1.completedAt=Date.now(),z.value=a1.id,setTimeout(()=>{z.value===a1.id&&(z.value=null)},600);const I=((v1=a.state.user)==null?void 0:v1.streak)||0;n.updateStreakOnComplete();const w1=((k1=a.state.user)==null?void 0:k1.streak)||0,l1=y.value;if(l1){n.updatePlanProgress(l1);const D1=j.value.filter(nt=>nt.status==="active");D1.length>0?l1.todayTaskTitle=D1[0].title:h1.value&&(l1.todayTaskTitle="今日已完成")}a.persist(),C1(w1,I),setTimeout(()=>{a.checkAndUnlockAchievements()},1200)}function M1(a1){o.select(),i1.value=a1,E.value=!0}function y1(){const a1=i1.value;E.value=!1,i1.value=null,a1&&a1.status==="active"&&L(a1)}function C1(a1,I){a1>I?(v.value=`第 ${a1} 天！`,x.value="连续打卡",O.value="继续保持，你很棒",o.success()):(v.value="完成！",x.value="又迈出一步",O.value="",o.light()),u.value=!0}function T1(){u.value=!1}function I1(){var I,w1;if(!h1.value)return;o.success(),a.state.reflections.push({text:c.value.trim(),mood:o1.value,completion:C.value,planId:a.state.activePlanId,planName:(I=y.value)==null?void 0:I.name,dayOffset:X.value,date:Z1(),createdAt:Date.now()}),a.persist(),h.value=!0,d.value=!0;const a1=y.value;if(a1){const l1=X.value+1;for(const v1 of a1.phases||[])for(const k1 of v1.milestones||[])if((w1=k1.subTasks)!=null&&w1.some(D1=>D1.dayOffset===l1)){r.value={title:k1.title,desc:k1.desc};break}}setTimeout(()=>{a.checkAndUnlockAchievements()},800)}function U1(){var I;if(!h1.value)return;o.light(),h.value=!0,d.value=!0;const a1=y.value;if(a1){const w1=X.value+1;for(const l1 of a1.phases||[])for(const v1 of l1.milestones||[])if((I=v1.subTasks)!=null&&I.some(k1=>k1.dayOffset===w1)){r.value={title:v1.title,desc:v1.desc};break}}}function Y1(){d.value=!1}function wt(){a.goBack()}function z1(){a.goTo("home")}function E1(){a.goTo("chat")}function Yt(){a.goTo("plan")}function Zt(){o.select(),a.goTo("achievements")}return ht(()=>{P.value=!0,setTimeout(()=>{P.value=!1,xt(()=>{r1.value&&j1(r1.value),setTimeout(()=>{B()},800),setTimeout(()=>{e1()},1200)})},300)}),kt(()=>{W1()}),(a1,I)=>{var w1;return M(),f("div",C3,[s("header",H3,[s("button",{class:"icon-btn",onClick:wt,"aria-label":"返回"},[...I[3]||(I[3]=[s("i",{"data-lucide":"chevron-left"},null,-1)])]),s("button",{class:"plan-name-btn",onClick:D},[s("span",_3,H(k.value),1),s("i",{"data-lucide":"chevron-down",class:V1({rotated:i.value})},null,2)]),s("button",{class:"icon-btn",onClick:z1,"aria-label":"关闭"},[...I[4]||(I[4]=[s("i",{"data-lucide":"x"},null,-1)])])]),s("main",{id:"page-body",ref_key:"taskBodyRef",ref:r1,class:"task-body"},[H1(R0,{"pull-distance":p1(_1),refreshing:p1(b1),"can-refresh":p1(A1)},null,8,["pull-distance","refreshing","can-refresh"]),P.value?(M(),Nt(z0,{key:0,type:"task"})):(M(),f(u1,{key:1},[H1(Lt,{name:"switcher"},{default:ft(()=>[i.value?(M(),f("section",S3,[(M(!0),f(u1,null,g1(a1.activePlans,l1=>(M(),f("div",{key:l1.id,class:"plan-switcher-card switcher-item","data-active":l1.id===p1(a).state.activePlanId,onClick:v1=>t1(l1.id)},[s("div",{class:"switcher-icon",style:f1($(l1))},[s("i",{"data-lucide":l1.icon||"target"},null,8,$3)],4),s("div",L3,[s("p",T3,H(l1.name),1),s("p",P3,H(l1.progressPercent||0)+"%",1)]),l1.id===p1(a).state.activePlanId?(M(),f("span",D3,[...I[5]||(I[5]=[s("i",{"data-lucide":"check"},null,-1)])])):W("",!0)],8,V3))),128))])):W("",!0)]),_:1}),Dt.value?j.value.length===0?(M(),f("section",z3,[I[11]||(I[11]=s("div",{class:"empty-icon-wrap"},[s("i",{"data-lucide":"trophy",class:"empty-icon"})],-1)),I[12]||(I[12]=s("p",{class:"empty-title"},"今日任务已全部完成",-1)),I[13]||(I[13]=s("p",{class:"empty-desc"},"今天没有更多任务了，继续保持",-1)),s("button",{class:"empty-state-cta",onClick:E1},[...I[10]||(I[10]=[s("i",{"data-lucide":"message-circle"},null,-1),s("span",null,"和 AI 聊聊下一步",-1)])])])):(M(),f("section",R3,[s("div",I3,[s("div",E3,[s("p",B3,H(q1.value),1),s("p",F3,[I[14]||(I[14]=J1("计划第 ",-1)),H1(ba,{value:X.value,duration:600},null,8,["value"]),I[15]||(I[15]=J1(" 天",-1))])]),R.value>0?(M(),f("span",q3,[I[18]||(I[18]=s("i",{"data-lucide":"flame"},null,-1)),s("span",null,[I[16]||(I[16]=J1("连续 ",-1)),H1(ba,{value:R.value,duration:600},null,8,["value"]),I[17]||(I[17]=J1(" 天",-1))])])):W("",!0)]),s("div",U3,[s("div",N3,[s("span",Z3,"第 "+H(X.value)+" 天",1),s("h2",j3,H(Y.value),1),s("p",W3,H(d1.value)+"/"+H(j.value.length)+" 个子任务已完成",1)]),s("div",G3,[(M(),f("svg",K3,[I[19]||(I[19]=s("circle",{cx:"24",cy:"24",r:"20",fill:"none",stroke:"var(--color-border-subtle)","stroke-width":"3"},null,-1)),s("circle",{class:"progress-ring-circle",cx:"24",cy:"24",r:"20",fill:"none",stroke:"var(--color-primary)","stroke-width":"3","stroke-linecap":"round","stroke-dasharray":125.66,"stroke-dashoffset":125.66*(1-V.value/100)},null,8,X3),s("text",J3,H(V.value)+"%",1)]))])]),j.value.length?(M(),f("div",Y3,[s("div",Q3,[s("div",{class:"today-progress-fill",style:f1({width:V.value+"%"})},null,4)]),s("span",t6,H(d1.value)+"/"+H(j.value.length),1)])):W("",!0),H1(Lt,{name:"diff-fade"},{default:ft(()=>[Z.value?(M(),f("div",{key:0,class:"difficulty-card","data-action":Z.value.action},[s("div",e6,[s("i",{"data-lucide":S.value},null,8,s6)]),s("div",n6,[s("p",o6,H(U.value),1),s("p",l6,H(Z.value.reason),1),Z.value.suggestion?(M(),f("p",i6,[I[20]||(I[20]=s("i",{"data-lucide":"lightbulb",class:"diff-tip-icon"},null,-1)),s("span",null,H(Z.value.suggestion),1)])):W("",!0)]),s("button",{class:"difficulty-close",onClick:m,"aria-label":"关闭"},[...I[21]||(I[21]=[s("i",{"data-lucide":"x"},null,-1)])])],8,a6)):W("",!0)]),_:1}),s1.value?(M(),f("div",c6,[...I[22]||(I[22]=[s("div",{class:"diff-spinner"},null,-1),s("span",null,"正在分析最近完成情况...",-1)])])):W("",!0),s("div",h6,[s("div",r6,[s("span",d6,"第 "+H(X.value)+" 天的子任务",1),s("span",p6,H(d1.value)+"/"+H(j.value.length),1)]),(M(!0),f(u1,null,g1(j.value,(l1,v1)=>(M(),f("div",{key:l1.id||v1,class:V1(["step-card",{"step-card--ticking":z.value===l1.id}]),"data-state":l1.status,style:f1({"--stagger-idx":v1}),onClick:k1=>p(l1)},[s("button",{class:"step-checkbox","data-state":l1.status,"aria-label":l1.title,onClick:N1(k1=>p(l1),["stop"])},[l1.status==="done"?(M(),f("i",v6)):W("",!0)],8,M6),s("div",f6,[s("p",{class:V1(["step-title",{"is-done":l1.status==="done"}])},H(l1.title),3),l1.hint?(M(),f("p",m6,H(l1.hint),1)):W("",!0),l1.status==="done"?(M(),f("span",y6,"已完成")):W("",!0)]),l1.status==="active"?(M(),f("button",{key:0,class:"step-focus-btn",onClick:N1(k1=>M1(l1),["stop"]),"aria-label":"开始专注"},[...I[23]||(I[23]=[s("i",{"data-lucide":"timer"},null,-1),s("span",null,"专注",-1)])],8,g6)):W("",!0)],14,u6))),128))]),h1.value&&!h.value?(M(),f("section",x6,[I[30]||(I[30]=tt('<div class="reflection-glow" data-v-991702c7></div><div class="reflection-header" data-v-991702c7><div class="reflection-icon-wrap" data-v-991702c7><i data-lucide="check-circle-2" class="reflection-icon" data-v-991702c7></i></div><div data-v-991702c7><p class="reflection-title" data-v-991702c7>今日全部完成</p><p class="reflection-sub" data-v-991702c7>记录今天的感受，让成长有迹可循</p></div></div>',2)),s("div",b6,[s("label",k6,[I[24]||(I[24]=J1(" 完成感受 ",-1)),s("span",w6,H(J.value),1)]),s("div",A6,[ia(s("input",{"onUpdate:modelValue":I[0]||(I[0]=l1=>C.value=l1),type:"range",min:"0",max:"100",step:"10",class:"reflection-slider"},null,512),[[ha,C.value,void 0,{number:!0}]]),s("div",C6,[s("div",{class:"reflection-slider-fill",style:f1({width:C.value+"%"})},null,4)])])]),s("div",H6,[I[25]||(I[25]=s("label",{class:"reflection-field-label"},"今日情绪",-1)),s("div",_6,[(M(),f(u1,null,g1(_,l1=>s("button",{key:l1.value,class:"mood-opt","data-active":o1.value===l1.value,onClick:v1=>o1.value=l1.value},[s("span",V6,H(l1.emoji),1),s("span",$6,H(l1.label),1)],8,S6)),64))])]),s("div",L6,[s("label",T6,[I[26]||(I[26]=J1(" 一句话收获 ",-1)),I[27]||(I[27]=s("span",{class:"reflection-optional"},"（可选）",-1)),p1(G).isSupported.value?(M(),f("button",{key:0,class:"reflection-voice-btn","data-listening":p1(G).isListening.value,onClick:n1,"aria-label":p1(G).isListening.value?"停止语音输入":"语音输入"},[s("i",{"data-lucide":p1(G).isListening.value?"mic-off":"mic"},null,8,D6)],8,P6)):W("",!0)]),ia(s("textarea",{"onUpdate:modelValue":I[1]||(I[1]=l1=>c.value=l1),class:"reflection-input",placeholder:p1(G).isListening.value?F.value||"正在聆听...":"今天的收获、挑战或感悟...",rows:"2",maxlength:"100"},null,8,O6),[[ha,c.value]])]),s("div",{class:"reflection-actions"},[s("button",{class:"skip-reflection-btn",onClick:U1},[...I[28]||(I[28]=[s("span",null,"跳过",-1)])]),s("button",{class:"submit-reflection-btn",onClick:I1},[...I[29]||(I[29]=[s("i",{"data-lucide":"send"},null,-1),s("span",null,"提交反思",-1)])])])])):h.value&&!d.value?(M(),f("section",z6,[...I[31]||(I[31]=[s("i",{"data-lucide":"check-circle-2"},null,-1),s("p",null,"今日任务已完成，继续加油",-1)])])):W("",!0),s("div",{class:"quick-actions"},[s("button",{class:"quick-action quick-action--primary",onClick:E1},[...I[32]||(I[32]=[s("i",{"data-lucide":"message-circle"},null,-1),s("span",null,"和 AI 聊聊",-1)])]),s("button",{class:"quick-action quick-action--secondary",onClick:Yt},[...I[33]||(I[33]=[s("i",{"data-lucide":"layout-list"},null,-1),s("span",null,"查看计划",-1)])])]),g.value?(M(),f("div",{key:4,class:"task-upcoming-card",onClick:Zt},[s("div",{class:"task-upcoming-icon",style:f1({"--r-color":g.value.rarityColor})},[s("i",{"data-lucide":g.value.icon},null,8,R6)],4),s("div",I6,[I[34]||(I[34]=s("p",{class:"task-upcoming-label"},[s("i",{"data-lucide":"sparkles"}),s("span",null,"即将解锁")],-1)),s("p",E6,H(g.value.name),1),s("div",B6,[s("div",F6,[s("div",{class:"task-upcoming-fill",style:f1({width:g.value.progressPercent+"%"})},null,4)]),s("span",q6,H(g.value.progressText),1)])]),I[35]||(I[35]=s("i",{"data-lucide":"chevron-right",class:"task-upcoming-arrow"},null,-1))])):W("",!0)])):(M(),f("section",O3,[I[7]||(I[7]=s("div",{class:"empty-icon-wrap"},[s("i",{"data-lucide":"compass",class:"empty-icon"})],-1)),I[8]||(I[8]=s("p",{class:"empty-title"},"还没有计划",-1)),I[9]||(I[9]=s("p",{class:"empty-desc"},"和 AI 聊聊，开启你的第一个改变计划",-1)),s("button",{class:"empty-state-cta",onClick:E1},[...I[6]||(I[6]=[s("i",{"data-lucide":"message-circle"},null,-1),s("span",null,"开始和 AI 聊聊",-1)])])]))],64))],512),H1(u3,{visible:E.value,"task-title":((w1=i1.value)==null?void 0:w1.title)||"","default-duration":5,onClose:I[2]||(I[2]=l1=>E.value=!1),onComplete:y1},null,8,["visible","task-title"]),H1(A3,{visible:K.value,onFinish:A,onSkip:q},null,8,["visible"]),H1(Ip,{visible:u.value,"combo-text":v.value,"combo-sub":x.value,"hint-text":O.value,onDismiss:T1},null,8,["visible","combo-text","combo-sub","hint-text"]),H1(Lt,{name:"fade"},{default:ft(()=>[d.value?(M(),f("div",{key:0,class:"celebration-overlay",onClick:N1(Y1,["self"])},[s("div",U6,[I[39]||(I[39]=s("div",{class:"celebration-emoji"},[s("i",{"data-lucide":"party-popper"})],-1)),I[40]||(I[40]=s("h3",{class:"celebration-title"},"太棒了！",-1)),I[41]||(I[41]=s("p",{class:"celebration-desc"},"今日任务全部完成，又向前迈进了一步",-1)),r.value?(M(),f("div",N6,[I[36]||(I[36]=s("p",{class:"tomorrow-label"},"明日预告",-1)),s("p",Z6,H(r.value.title),1),r.value.desc?(M(),f("p",j6,H(r.value.desc),1)):W("",!0)])):(M(),f("div",W6,[...I[37]||(I[37]=[s("p",{class:"tomorrow-label"},"明日预告",-1),s("p",{class:"tomorrow-title"},"本计划已全部完成",-1),s("p",{class:"tomorrow-desc"},"期待你开启下一段旅程",-1)])])),s("button",{class:"celebration-close-btn",onClick:Y1},[...I[38]||(I[38]=[s("span",null,"继续探索",-1),s("i",{"data-lucide":"arrow-right"},null,-1)])])])])):W("",!0)]),_:1})])}}},K6=Q1(G6,[["__scopeId","data-v-991702c7"]]);function X6(){const t=c1(null),a=c1(!1),e=Q(()=>!!t.value&&!a.value);function n(){typeof window>"u"||(window.addEventListener("beforeinstallprompt",l=>{l.preventDefault(),t.value=l}),window.addEventListener("appinstalled",()=>{t.value=null,a.value=!0}),window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches&&(a.value=!0),window.navigator&&window.navigator.standalone===!0&&(a.value=!0))}async function o(){if(!t.value)return!1;try{t.value.prompt();const{outcome:l}=await t.value.userChoice;return t.value=null,l==="accepted"}catch{return t.value=null,!1}}return ht(()=>n()),{isInstallable:e,isInstalled:a,installApp:o}}const J6={id:"page-body",class:"profile-shell"},Y6={class:"profile-user-card"},Q6={class:"profile-avatar"},t8={class:"profile-user-name"},a8={key:0,class:"profile-tags"},e8={class:"stats-grid"},s8={class:"stat-card"},n8={class:"stat-value"},o8={class:"stat-card"},l8={class:"stat-value"},i8={class:"stat-card"},c8={class:"stat-value"},h8={class:"stat-card"},r8={class:"stat-value"},d8={class:"profile-section"},p8={class:"ach-section-head"},u8={class:"ach-section-head-left"},M8={key:0,class:"ach-mini-title"},v8=["data-lucide"],f8={key:0,class:"ach-score-line"},m8={class:"ach-score-line-num"},y8={class:"ach-score-line-bar"},g8={class:"ach-score-line-text"},x8={key:1,class:"ach-score-line ach-score-line--max"},b8={class:"ach-score-line-num"},k8={key:2,class:"achievement-row no-scrollbar"},w8=["onClick"],A8=["data-lucide"],C8={key:0,class:"badge-check"},H8={class:"badge-label"},_8={class:"achievement-detail-header"},S8=["data-lucide"],V8={class:"achievement-detail-name"},$8={class:"achievement-detail-status"},L8={key:0,class:"achievement-detail-time"},T8={class:"achievement-detail-desc"},P8={key:0,class:"achievement-detail-progress"},D8={class:"achievement-detail-progress-bar"},O8={class:"achievement-detail-progress-text"},z8={class:"profile-section"},R8={class:"settings-groups"},I8={class:"settings-group"},E8={class:"settings-group-card"},B8={class:"settings-value"},F8={class:"settings-chevron"},q8=["data-lucide"],U8={key:0,class:"plan-menu"},N8={key:0,class:"plan-menu-empty"},Z8={class:"plan-menu-item-info"},j8={class:"plan-menu-item-name"},W8={key:0,class:"plan-menu-item-tag"},G8={class:"plan-menu-item-actions"},K8=["onClick"],X8=["onClick"],J8=["onClick"],Y8=["disabled","onClick"],Q8=["disabled","onClick"],tu=["onClick"],au={class:"settings-group"},eu={class:"settings-group-card"},su={class:"settings-value"},nu={class:"settings-group"},ou={class:"settings-group-card"},lu={class:"settings-icon"},iu=["data-lucide"],cu=["data-on"],hu={class:"settings-group"},ru={class:"settings-group-card"},du={class:"settings-item settings-item--font-size"},pu={class:"font-size-segment"},uu=["data-active"],Mu=["data-active"],vu=["data-active"],fu={class:"settings-group"},mu={class:"settings-group-card"},yu={class:"celebration-card celebration-card--stats"},gu={class:"modal-header"},xu={class:"stats-hero"},bu={class:"stats-hero-main"},ku={class:"stats-hero-num"},wu={viewBox:"0 0 80 80",class:"ring-svg"},Au=["stroke-dashoffset"],Cu={class:"ring-text"},Hu={class:"ring-percent"},_u={class:"stats-overview-grid"},Su={class:"stats-overview-item"},Vu={class:"stats-overview-value"},$u={class:"stats-overview-item"},Lu={class:"stats-overview-value"},Tu={class:"stats-overview-item"},Pu={class:"stats-overview-value"},Du={class:"stats-overview-item"},Ou={class:"stats-overview-value"},zu={class:"stats-section"},Ru={class:"stats-detail-list"},Iu={class:"stats-detail-row"},Eu={class:"stats-detail-value"},Bu={class:"stats-detail-row"},Fu={class:"stats-detail-value"},qu={class:"stats-detail-row"},Uu={class:"stats-detail-value"},Nu={class:"stats-detail-row"},Zu={class:"stats-detail-value"},ju={class:"stats-detail-row"},Wu={class:"stats-detail-value"},Gu={key:0,class:"stats-detail-row stats-detail-row--highlight"},Ku={class:"stats-detail-value"},Xu={class:"stats-section"},Ju={class:"stats-bar-chart"},Yu={key:0,class:"stats-bar-count"},Qu={class:"stats-bar-label"},t7={class:"stats-section"},a7={class:"stats-heatmap"},e7=["title"],s7={class:"heatmap-day"},n7={key:0,class:"stats-section"},o7={class:"stats-plan-list"},l7={class:"stats-plan-card-head"},i7=["data-lucide"],c7={class:"stats-plan-name"},h7={key:0,class:"stats-plan-tag"},r7={class:"stats-plan-percent"},d7={class:"stats-plan-bar"},p7={class:"stats-plan-card-foot"},u7={class:"celebration-card"},M7={class:"modal-header"},v7={class:"modal-actions modal-actions--column"},f7={class:"celebration-card celebration-card--diag"},m7={class:"modal-header"},y7={key:0,class:"diag-empty"},g7={key:1,class:"diag-list"},x7={class:"diag-item-source"},b7={class:"diag-item-msg"},k7={class:"diag-item-time"},w7={class:"celebration-card"},A7={class:"modal-header"},C7={class:"ai-form-group"},H7={class:"modal-actions"},_7={class:"celebration-card"},S7={class:"modal-actions"},V7={class:"celebration-card"},$7={class:"modal-actions"},L7={class:"celebration-card"},T7={class:"modal-actions"},P7=34,D7={__name:"ProfileView",setup(t){const a=st(),e=pa(),{isInstallable:n,installApp:o}=X6(),l=c1(null),i=c1(!1),c=c1(null),h=c1(""),d=c1(null),r=c1(""),u=c1(null),v=Q(()=>{const $=a.state.user;return $&&$.name||"探索者"}),x=Q(()=>{const $=a.state.user;return!$||!$.joinedAt?0:Math.max(0,Math.floor((Date.now()-$.joinedAt)/(1e3*60*60*24)))}),O=Q(()=>{const $=a.state.notifications||{};return!!$.enabled&&$.permission==="granted"}),z=Q(()=>a.state.plans||[]),E=Q(()=>z.value.length),i1=Q(()=>s1.value.filter($=>$.unlocked)),K=Q(()=>a.state.identityTags||[]);function e1($){return{career:"职场人",learner:"学习者",health:"健康派",habit:"习惯控",relation:"社交家",emotion:"感性人"}[$]||$}const A=Q(()=>{var $;return(($=a.state.user)==null?void 0:$.streak)||0}),q=Q(()=>{var $;return(($=a.state.user)==null?void 0:$.totalCheckIns)||0}),Z=Q(()=>a.activePlans.length),s1=Q(()=>{const $=a.state.achievements||[];return Aa.map(p=>{const L=$.find(I1=>I1.id===p.id)||{},M1=B1[p.rarity]||B1.common,y1=!!L.unlocked;let C1=null,T1=0;if(!y1&&typeof L.progress=="string"){const I1=L.progress.match(/^(\d+)\s*\/\s*(\d+)$/);if(I1){const U1=parseInt(I1[1],10),Y1=parseInt(I1[2],10);C1=`${U1}/${Y1}`,T1=Y1>0?Math.round(U1/Y1*100):0}}return{id:p.id,name:p.name,label:p.name,icon:p.icon,desc:p.desc,rarity:p.rarity,rarityColor:M1.color,rarityGlow:M1.glow,rarityLabel:M1.label,score:M1.score,category:p.category,hidden:p.hidden,chain:p.chain,chainOrder:p.chainOrder,unlocked:y1,unlockedAt:L.unlockedAt||null,progressText:C1,progressPercent:T1}})}),N=Q(()=>s1.value.length),S=Q(()=>s1.value.filter($=>$.unlocked).length),U=Q(()=>a.state.achievementScore||0),T=Q(()=>yc(U.value)),b=Q(()=>gc(U.value)),B=Q(()=>{if(!b.value)return 100;const $=T.value.minScore||0,p=b.value.minScore;return p<=$?100:Math.min(100,Math.round((U.value-$)/(p-$)*100))}),w=Q(()=>{const $=s1.value.filter(p=>p.unlocked);return $.sort((p,L)=>(L.unlockedAt||0)-(p.unlockedAt||0)),$.slice(0,8)}),m=c1(null);function _($){var p;e.light(),m.value=((p=m.value)==null?void 0:p.id)===$.id?null:$}function o1(){e.select(),a.goTo("achievements")}function C($){if(!$)return"";const p=Date.now()-$,L=Math.floor(p/6e4),M1=Math.floor(p/36e5),y1=Math.floor(p/864e5);if(L<1)return"刚刚";if(L<60)return`${L}分钟前`;if(M1<24)return`${M1}小时前`;if(y1<30)return`${y1}天前`;const C1=new Date($);return`${C1.getMonth()+1}月${C1.getDate()}日`}function F($){e.select();const p=`我在 LifePilot 解锁了「${$.name}」成就（${$.rarityLabel}），+${$.score} 积分！`;navigator.share?navigator.share({title:"LifePilot 成就",text:p}).catch(()=>{}):navigator.clipboard?navigator.clipboard.writeText(p).then(()=>{a.toast("成就已复制到剪贴板","success")}).catch(()=>{a.toast("分享失败","error")}):a.toast("当前环境不支持分享","info")}const G=Q(()=>a.state.errorLog||[]),n1=Q(()=>{const $=a.state.plans||[];let p=0,L=0;const M1={};for(const l1 of $)for(const v1 of l1.phases||[])for(const k1 of v1.milestones||[])for(const D1 of k1.subTasks||[])if(p++,D1.status==="done"&&(L++,D1.completedAt)){const nt=Z1(new Date(D1.completedAt));M1[nt]=(M1[nt]||0)+1}const y1=p>0?Math.round(L/p*100):0,C1=a.state.user&&a.state.user.streak||0,T1=a.state.user&&a.state.user.totalCheckIns||0,I1=(a.state.reflections||[]).length,U1=$.filter(l1=>!l1.archived).length,Y1=$.filter(l1=>l1.archived).length,wt=[];let z1=0;for(let l1=6;l1>=0;l1--){const v1=new Date;v1.setDate(v1.getDate()-l1);const k1=Z1(v1),D1=M1[k1]||0;z1+=D1;const nt=["日","一","二","三","四","五","六"][v1.getDay()];wt.push({date:k1,count:D1,weekday:nt,isToday:l1===0})}let E1=0;if(Object.keys(M1).length>0){const l1=Object.keys(M1).sort();let v1=1;for(let k1=1;k1<l1.length;k1++){const D1=new Date(l1[k1-1]),Ot=(new Date(l1[k1])-D1)/(1e3*60*60*24);Math.round(Ot)===1?v1++:(v1>E1&&(E1=v1),v1=1)}v1>E1&&(E1=v1)}C1>E1&&(E1=C1);let Yt=null,Zt=0;for(const[l1,v1]of Object.entries(M1))v1>Zt&&(Zt=v1,Yt=l1);const a1=x.value>0?(L/x.value).toFixed(1):"0.0",I=$.map(l1=>{let v1=0,k1=0;for(const D1 of l1.phases||[])for(const nt of D1.milestones||[])for(const Ot of nt.subTasks||[])v1++,Ot.status==="done"&&k1++;return{id:l1.id,name:l1.name,icon:l1.icon||"compass",percent:v1>0?Math.round(k1/v1*100):l1.progressPercent||0,archived:l1.archived,doneCount:k1,totalCount:v1}}),w1=[];for(let l1=29;l1>=0;l1--){const v1=new Date;v1.setDate(v1.getDate()-l1);const k1=Z1(v1),D1=M1[k1]||0;w1.push({date:k1,count:D1,day:v1.getDate()})}return{joinedDays:x.value,totalPlans:$.length,activePlansCount:U1,archivedPlansCount:Y1,completionRate:y1,currentStreak:C1,longestStreak:E1,totalTasks:p,completedTasks:L,totalCheckIns:T1,totalReflections:I1,weeklyData:wt,weekTotal:z1,avgPerDay:a1,bestDay:Yt,bestDayCount:Zt,planProgress:I,heatmapData:w1,heatmapMax:Math.max(1,...Object.values(M1||{0:0}))}}),J=Q(()=>(n1.value.weeklyData||[]).reduce((p,L)=>Math.max(p,L.count),0)),P=2*Math.PI*P7,r1=Q(()=>{const $=Math.max(0,Math.min(100,n1.value.completionRate||0));return P*(1-$/100)}),b1=Q(()=>({"--ring-color":n1.value.completionRate>=80?"var(--state-success)":n1.value.completionRate>=40?"var(--color-primary)":"var(--color-primary-300)"}));function _1($){return $===0?"heatmap-cell--0":$===1?"heatmap-cell--1":$<=3?"heatmap-cell--2":$<=5?"heatmap-cell--3":"heatmap-cell--4"}function A1(){a.goTo("home")}function j1(){a.goTo("notif-settings")}function W1(){a.exportData()}function q1(){c.value&&c.value.click()}function Dt($){const p=$.target.files&&$.target.files[0];if(!p)return;const L=new FileReader;L.onload=M1=>{h.value=String(M1.target.result||""),l.value="import"},L.onerror=()=>{a.toast("读取文件失败","error")},L.readAsText(p),$.target.value=""}function y(){if(!h.value)return;a.importData(h.value)&&(l.value=null,h.value="")}function k(){i.value=!i.value}function R($){const p=a.state.plans.find(L=>L.id===$);p&&(d.value=$,r.value=p.name,l.value="rename")}function X(){!d.value||!r.value.trim()||(a.renamePlan(d.value,r.value.trim()),a.toast("已重命名","success"),l.value=null,d.value=null,r.value="")}function j($){a.archivePlan($),a.toast("已归档","success")}function Y($){a.unarchivePlan($),a.toast("已取消归档","success")}function d1($){a.movePlanPriority($,"up")}function h1($){a.movePlanPriority($,"down")}function V($){u.value=$,l.value="delete"}function g(){u.value&&(a.deletePlan(u.value),a.toast("已删除","success"),l.value=null,u.value=null)}function D(){a.resetApp(),a.toast("应用已重置","success"),l.value=null,a.goTo("onboarding")}async function t1(){await o()?a.toast("已添加到主屏幕","success"):a.toast("安装被取消","info")}return ht(()=>{P0(a.state).length>0&&a.persist()}),($,p)=>(M(),f("main",J6,[s("header",{class:"profile-header"},[p[28]||(p[28]=s("h1",{class:"profile-header-title"},"个人中心",-1)),s("button",{class:"profile-close-btn",onClick:A1,"aria-label":"关闭"},[...p[27]||(p[27]=[s("i",{"data-lucide":"x"},null,-1)])])]),s("section",Y6,[s("div",Q6,H(v.value.charAt(0)),1),s("div",t8,H(v.value),1),K.value.length?(M(),f("div",a8,[(M(!0),f(u1,null,g1(K.value,L=>(M(),f("span",{class:"profile-tag",key:L},H(e1(L)),1))),128))])):W("",!0)]),s("div",e8,[s("div",s8,[s("div",n8,[J1(H(A.value),1),p[29]||(p[29]=s("span",{class:"stat-unit"},"天",-1))]),p[30]||(p[30]=s("div",{class:"stat-label"},"连续打卡",-1))]),s("div",o8,[s("div",l8,[J1(H(q.value),1),p[31]||(p[31]=s("span",{class:"stat-unit"},"次",-1))]),p[32]||(p[32]=s("div",{class:"stat-label"},"完成步骤",-1))]),s("div",i8,[s("div",c8,[J1(H(Z.value),1),p[33]||(p[33]=s("span",{class:"stat-unit"},"个",-1))]),p[34]||(p[34]=s("div",{class:"stat-label"},"活跃计划",-1))]),s("div",h8,[s("div",r8,[J1(H(x.value),1),p[35]||(p[35]=s("span",{class:"stat-unit"},"天",-1))]),p[36]||(p[36]=s("div",{class:"stat-label"},"加入天数",-1))])]),s("section",d8,[s("div",p8,[s("div",u8,[p[37]||(p[37]=s("span",{class:"profile-section-title"},"成就",-1)),T.value?(M(),f("span",M8,[s("i",{"data-lucide":T.value.icon},null,8,v8),s("span",null,H(T.value.title),1)])):W("",!0)]),s("button",{class:"ach-view-all",onClick:o1},[s("span",null,H(S.value)+"/"+H(N.value),1),p[38]||(p[38]=s("i",{"data-lucide":"chevron-right"},null,-1))])]),b.value?(M(),f("div",f8,[s("span",m8,[J1(H(U.value),1),p[39]||(p[39]=s("i",{"data-lucide":"star"},null,-1))]),s("div",y8,[s("div",{class:"ach-score-line-fill",style:f1({width:B.value+"%"})},null,4)]),s("span",g8,"距「"+H(b.value.title)+"」"+H(b.value.minScore-U.value)+"分",1)])):U.value>0?(M(),f("div",x8,[s("span",b8,[J1(H(U.value),1),p[40]||(p[40]=s("i",{"data-lucide":"star"},null,-1))]),p[41]||(p[41]=s("span",{class:"ach-score-line-text ach-score-line-max-text"},"已达最高称号",-1))])):W("",!0),i1.value.length?(M(),f("div",k8,[(M(!0),f(u1,null,g1(w.value,L=>(M(),f("div",{key:L.id,class:V1(["badge-item",["rarity-"+L.rarity,{"is-locked":!L.unlocked,"is-selected":m.value&&m.value.id===L.id}]]),style:f1({"--r-color":L.rarityColor,"--r-glow":L.rarityGlow}),onClick:M1=>_(L)},[s("div",{class:V1(["badge-circle",["rarity-"+L.rarity,{"is-locked":!L.unlocked}]])},[s("i",{"data-lucide":L.unlocked?L.icon:L.hidden?"help-circle":L.icon},null,8,A8),L.unlocked?(M(),f("span",C8,[...p[42]||(p[42]=[s("i",{"data-lucide":"check"},null,-1)])])):W("",!0)],2),s("span",H8,H(L.unlocked?L.name:L.hidden?"???":L.name),1),L.unlocked?(M(),f("span",{key:0,class:"badge-score",style:f1({color:L.rarityColor})},"+"+H(L.score),5)):W("",!0)],14,w8))),128)),s("button",{class:"badge-item badge-more",onClick:o1},[...p[43]||(p[43]=[s("div",{class:"badge-circle badge-more-circle"},[s("i",{"data-lucide":"layout-grid"})],-1),s("span",{class:"badge-label"},"查看全部",-1)])])])):(M(),f("div",{key:3,class:"ach-empty-row",onClick:o1},[...p[44]||(p[44]=[tt('<div class="ach-empty-icon" data-v-c4b9271e><i data-lucide="trophy" data-v-c4b9271e></i></div><div class="ach-empty-text" data-v-c4b9271e><p class="ach-empty-title" data-v-c4b9271e>还没有解锁成就</p><p class="ach-empty-desc" data-v-c4b9271e>完成任务即可解锁第一个成就</p></div><i data-lucide="chevron-right" class="ach-empty-arrow" data-v-c4b9271e></i>',3)])])),m.value?(M(),f("div",{key:4,class:V1(["achievement-detail","rarity-"+m.value.rarity]),style:f1({"--r-color":m.value.rarityColor,"--r-glow":m.value.rarityGlow})},[s("div",_8,[s("div",{class:V1(["achievement-detail-icon",{"is-locked":!m.value.unlocked}]),style:f1({background:m.value.unlocked?m.value.rarityColor:"var(--color-neutral-200)"})},[s("i",{"data-lucide":m.value.unlocked?m.value.icon:m.value.hidden?"help-circle":m.value.icon},null,8,S8)],6),s("div",null,[s("p",V8,H(m.value.unlocked?m.value.name:m.value.hidden?"神秘成就":m.value.name),1),s("p",$8,[s("span",{class:"achievement-detail-rarity",style:f1({background:m.value.rarityColor})},H(m.value.rarityLabel),5),s("span",null,H(m.value.unlocked?"已解锁":"未解锁"),1),m.value.unlocked&&m.value.unlockedAt?(M(),f("span",L8,H(C(m.value.unlockedAt)),1)):W("",!0)])])]),s("p",T8,H(m.value.hidden&&!m.value.unlocked?"这是一枚隐藏成就，达成条件后会自动解锁":m.value.desc),1),!m.value.unlocked&&m.value.progressText?(M(),f("div",P8,[s("div",D8,[s("div",{class:"achievement-detail-progress-fill",style:f1({width:m.value.progressPercent+"%"})},null,4)]),s("span",O8,H(m.value.progressText),1)])):W("",!0),m.value.unlocked?(M(),f("button",{key:1,class:"achievement-detail-share",onClick:p[0]||(p[0]=L=>F(m.value))},[...p[45]||(p[45]=[s("i",{"data-lucide":"share-2"},null,-1),s("span",null,"分享",-1)])])):W("",!0),s("button",{class:"achievement-detail-wall",onClick:o1},[...p[46]||(p[46]=[s("span",null,"查看成就墙",-1),s("i",{"data-lucide":"arrow-right"},null,-1)])])],6)):W("",!0)]),s("section",z8,[p[73]||(p[73]=s("div",{class:"profile-section-title"},"设置",-1)),s("div",R8,[s("div",I8,[p[55]||(p[55]=s("p",{class:"settings-group-title"},"计划",-1)),s("div",E8,[s("div",{class:"settings-item",onClick:k},[p[47]||(p[47]=s("span",{class:"settings-icon"},[s("i",{"data-lucide":"list"})],-1)),p[48]||(p[48]=s("span",{class:"settings-label"},"计划管理",-1)),s("span",B8,H(E.value)+" 个",1),s("span",F8,[s("i",{"data-lucide":i.value?"chevron-up":"chevron-down"},null,8,q8)])]),i.value?(M(),f("div",U8,[z.value.length===0?(M(),f("div",N8," 暂无计划 ")):W("",!0),(M(!0),f(u1,null,g1(z.value,(L,M1)=>(M(),f("div",{key:L.id,class:"plan-menu-item"},[s("div",Z8,[s("span",j8,H(L.name),1),L.archived?(M(),f("span",W8,"已归档")):W("",!0)]),s("div",G8,[s("button",{class:"plan-menu-btn",onClick:y1=>R(L.id),"aria-label":"重命名"},[...p[49]||(p[49]=[s("i",{"data-lucide":"edit-2"},null,-1)])],8,K8),L.archived?(M(),f("button",{key:1,class:"plan-menu-btn",onClick:y1=>Y(L.id),"aria-label":"取消归档"},[...p[51]||(p[51]=[s("i",{"data-lucide":"archive-restore"},null,-1)])],8,J8)):(M(),f("button",{key:0,class:"plan-menu-btn",onClick:y1=>j(L.id),"aria-label":"归档"},[...p[50]||(p[50]=[s("i",{"data-lucide":"archive"},null,-1)])],8,X8)),s("button",{class:"plan-menu-btn",disabled:M1===0,onClick:y1=>d1(L.id),"aria-label":"上移"},[...p[52]||(p[52]=[s("i",{"data-lucide":"chevron-up"},null,-1)])],8,Y8),s("button",{class:"plan-menu-btn",disabled:M1===z.value.length-1,onClick:y1=>h1(L.id),"aria-label":"下移"},[...p[53]||(p[53]=[s("i",{"data-lucide":"chevron-down"},null,-1)])],8,Q8),s("button",{class:"plan-menu-btn plan-menu-btn--danger",onClick:y1=>V(L.id),"aria-label":"删除"},[...p[54]||(p[54]=[s("i",{"data-lucide":"trash-2"},null,-1)])],8,tu)])]))),128))])):W("",!0)])]),s("div",au,[p[59]||(p[59]=s("p",{class:"settings-group-title"},"智能助手",-1)),s("div",eu,[s("div",{class:"settings-item",onClick:j1},[p[56]||(p[56]=s("span",{class:"settings-icon"},[s("i",{"data-lucide":"bell"})],-1)),p[57]||(p[57]=s("span",{class:"settings-label"},"通知提醒",-1)),s("span",su,H(O.value?"已启用":"未启用"),1),p[58]||(p[58]=s("span",{class:"settings-chevron"},[s("i",{"data-lucide":"chevron-right"})],-1))])])]),s("div",nu,[p[61]||(p[61]=s("p",{class:"settings-group-title"},"外观",-1)),s("div",ou,[s("div",{class:"settings-item",onClick:p[2]||(p[2]=L=>p1(a).toggleDark())},[s("span",lu,[s("i",{"data-lucide":p1(a).state.ui.dark?"moon":"sun"},null,8,iu)]),p[60]||(p[60]=s("span",{class:"settings-label"},"深色模式",-1)),s("button",{class:"ai-toggle","data-on":p1(a).state.ui.dark,onClick:p[1]||(p[1]=N1(L=>p1(a).toggleDark(),["stop"])),"aria-label":"切换深色模式"},null,8,cu)])])]),s("div",hu,[p[64]||(p[64]=s("p",{class:"settings-group-title"},"显示设置",-1)),s("div",ru,[s("div",du,[p[62]||(p[62]=s("span",{class:"settings-icon"},[s("i",{"data-lucide":"type"})],-1)),p[63]||(p[63]=s("span",{class:"settings-label"},"字号",-1)),s("div",pu,[s("button",{class:"font-size-btn","data-active":(p1(a).state.ui.fontSize||"standard")==="small",onClick:p[3]||(p[3]=N1(L=>p1(a).setFontSize("small"),["stop"])),"aria-label":"小号字体"},"小",8,uu),s("button",{class:"font-size-btn","data-active":(p1(a).state.ui.fontSize||"standard")==="standard",onClick:p[4]||(p[4]=N1(L=>p1(a).setFontSize("standard"),["stop"])),"aria-label":"标准字体"},"标准",8,Mu),s("button",{class:"font-size-btn","data-active":(p1(a).state.ui.fontSize||"standard")==="large",onClick:p[5]||(p[5]=N1(L=>p1(a).setFontSize("large"),["stop"])),"aria-label":"大号字体"},"大",8,vu)])])])]),s("div",{class:"settings-group"},[p[67]||(p[67]=s("p",{class:"settings-group-title"},"数据管理",-1)),s("div",{class:"settings-group-card"},[s("div",{class:"settings-item",onClick:W1},[...p[65]||(p[65]=[tt('<span class="settings-icon" data-v-c4b9271e><i data-lucide="download-cloud" data-v-c4b9271e></i></span><span class="settings-label" data-v-c4b9271e>导出数据</span><span class="settings-chevron" data-v-c4b9271e><i data-lucide="chevron-right" data-v-c4b9271e></i></span>',3)])]),s("div",{class:"settings-item",onClick:q1},[...p[66]||(p[66]=[tt('<span class="settings-icon" data-v-c4b9271e><i data-lucide="upload-cloud" data-v-c4b9271e></i></span><span class="settings-label" data-v-c4b9271e>导入数据</span><span class="settings-chevron" data-v-c4b9271e><i data-lucide="chevron-right" data-v-c4b9271e></i></span>',3)])])])]),s("div",fu,[p[72]||(p[72]=s("p",{class:"settings-group-title"},"关于",-1)),s("div",mu,[s("div",{class:"settings-item",onClick:p[6]||(p[6]=L=>l.value="stats")},[...p[68]||(p[68]=[tt('<span class="settings-icon" data-v-c4b9271e><i data-lucide="bar-chart-2" data-v-c4b9271e></i></span><span class="settings-label" data-v-c4b9271e>使用统计</span><span class="settings-chevron" data-v-c4b9271e><i data-lucide="chevron-right" data-v-c4b9271e></i></span>',3)])]),p1(n)?(M(),f("div",{key:0,class:"settings-item",onClick:t1},[...p[69]||(p[69]=[tt('<span class="settings-icon" data-v-c4b9271e><i data-lucide="download" data-v-c4b9271e></i></span><span class="settings-label" data-v-c4b9271e>添加到主屏幕</span><span class="settings-chevron" data-v-c4b9271e><i data-lucide="chevron-right" data-v-c4b9271e></i></span>',3)])])):W("",!0),s("div",{class:"settings-item",onClick:p[7]||(p[7]=L=>l.value="about")},[...p[70]||(p[70]=[tt('<span class="settings-icon" data-v-c4b9271e><i data-lucide="info" data-v-c4b9271e></i></span><span class="settings-label" data-v-c4b9271e>关于 LifePilot</span><span class="settings-chevron" data-v-c4b9271e><i data-lucide="chevron-right" data-v-c4b9271e></i></span>',3)])]),s("div",{class:"settings-item settings-item--danger",onClick:p[8]||(p[8]=L=>l.value="reset")},[...p[71]||(p[71]=[tt('<span class="settings-icon settings-icon--danger" data-v-c4b9271e><i data-lucide="rotate-ccw" data-v-c4b9271e></i></span><span class="settings-label settings-label--danger" data-v-c4b9271e>重置应用</span><span class="settings-chevron" data-v-c4b9271e><i data-lucide="chevron-right" data-v-c4b9271e></i></span>',3)])])])])])]),s("input",{ref_key:"fileInputRef",ref:c,type:"file",accept:".json",style:{display:"none"},onChange:Dt},null,544),l.value==="stats"?(M(),f("div",{key:0,class:"celebration-overlay",onClick:p[10]||(p[10]=N1(L=>l.value=null,["self"]))},[s("div",yu,[s("div",gu,[p[75]||(p[75]=s("h2",{class:"modal-title"},"使用统计",-1)),s("button",{class:"modal-close-btn",onClick:p[9]||(p[9]=L=>l.value=null),"aria-label":"关闭"},[...p[74]||(p[74]=[s("i",{"data-lucide":"x"},null,-1)])])]),s("div",xu,[s("div",bu,[s("span",ku,H(n1.value.completedTasks),1),p[76]||(p[76]=s("span",{class:"stats-hero-label"},"已完成任务",-1))]),s("div",{class:"stats-hero-ring",style:f1(b1.value)},[(M(),f("svg",wu,[p[77]||(p[77]=s("circle",{cx:"40",cy:"40",r:"34",class:"ring-track"},null,-1)),s("circle",{cx:"40",cy:"40",r:"34",class:"ring-progress","stroke-dasharray":P,"stroke-dashoffset":r1.value},null,8,Au)])),s("div",Cu,[s("span",Hu,H(n1.value.completionRate)+"%",1),p[78]||(p[78]=s("span",{class:"ring-label"},"完成率",-1))])],4)]),s("div",_u,[s("div",Su,[p[79]||(p[79]=s("i",{"data-lucide":"calendar-days",class:"stats-overview-icon"},null,-1)),s("span",Vu,H(n1.value.joinedDays),1),p[80]||(p[80]=s("span",{class:"stats-overview-label"},"加入天数",-1))]),s("div",$u,[p[81]||(p[81]=s("i",{"data-lucide":"flame",class:"stats-overview-icon"},null,-1)),s("span",Lu,H(n1.value.currentStreak),1),p[82]||(p[82]=s("span",{class:"stats-overview-label"},"连续打卡",-1))]),s("div",Tu,[p[83]||(p[83]=s("i",{"data-lucide":"trophy",class:"stats-overview-icon"},null,-1)),s("span",Pu,H(n1.value.longestStreak),1),p[84]||(p[84]=s("span",{class:"stats-overview-label"},"最长记录",-1))]),s("div",Du,[p[85]||(p[85]=s("i",{"data-lucide":"target",class:"stats-overview-icon"},null,-1)),s("span",Ou,H(n1.value.activePlansCount),1),p[86]||(p[86]=s("span",{class:"stats-overview-label"},"活跃计划",-1))])]),s("div",zu,[p[93]||(p[93]=s("div",{class:"stats-section-title"},[s("i",{"data-lucide":"bar-chart-2"}),s("span",null,"详细数据")],-1)),s("div",Ru,[s("div",Iu,[p[87]||(p[87]=s("span",{class:"stats-detail-label"},"总任务数",-1)),s("span",Eu,H(n1.value.totalTasks),1)]),s("div",Bu,[p[88]||(p[88]=s("span",{class:"stats-detail-label"},"总打卡次数",-1)),s("span",Fu,H(n1.value.totalCheckIns),1)]),s("div",qu,[p[89]||(p[89]=s("span",{class:"stats-detail-label"},"反思记录",-1)),s("span",Uu,H(n1.value.totalReflections),1)]),s("div",Nu,[p[90]||(p[90]=s("span",{class:"stats-detail-label"},"日均完成",-1)),s("span",Zu,H(n1.value.avgPerDay),1)]),s("div",ju,[p[91]||(p[91]=s("span",{class:"stats-detail-label"},"本周完成",-1)),s("span",Wu,H(n1.value.weekTotal),1)]),n1.value.bestDay?(M(),f("div",Gu,[p[92]||(p[92]=s("span",{class:"stats-detail-label"},[s("i",{"data-lucide":"star"}),J1(" 最佳表现日 ")],-1)),s("span",Ku,H(n1.value.bestDay)+" · "+H(n1.value.bestDayCount)+" 项",1)])):W("",!0)])]),s("div",Xu,[p[94]||(p[94]=s("div",{class:"stats-section-title"},[s("i",{"data-lucide":"trending-up"}),s("span",null,"近 7 天活动")],-1)),s("div",Ju,[(M(!0),f(u1,null,g1(n1.value.weeklyData,(L,M1)=>(M(),f("div",{key:M1,class:V1(["stats-bar-col",{"is-today":L.isToday,"is-empty":L.count===0}])},[L.count>0?(M(),f("span",Yu,H(L.count),1)):W("",!0),s("div",{class:"stats-bar",style:f1({height:Math.max(4,L.count/Math.max(1,J.value)*64)+"px"})},null,4),s("span",Qu,H(L.weekday),1)],2))),128))])]),s("div",t7,[p[95]||(p[95]=s("div",{class:"stats-section-title"},[s("i",{"data-lucide":"grid"}),s("span",null,"近 30 天热力图")],-1)),s("div",a7,[(M(!0),f(u1,null,g1(n1.value.heatmapData,(L,M1)=>(M(),f("div",{key:M1,class:V1(["heatmap-cell",_1(L.count)]),title:L.date+": "+L.count+" 项"},[s("span",s7,H(L.day),1)],10,e7))),128))]),p[96]||(p[96]=tt('<div class="heatmap-legend" data-v-c4b9271e><span data-v-c4b9271e>少</span><div class="heatmap-legend-cells" data-v-c4b9271e><span class="heatmap-cell heatmap-cell--0" data-v-c4b9271e></span><span class="heatmap-cell heatmap-cell--1" data-v-c4b9271e></span><span class="heatmap-cell heatmap-cell--2" data-v-c4b9271e></span><span class="heatmap-cell heatmap-cell--3" data-v-c4b9271e></span><span class="heatmap-cell heatmap-cell--4" data-v-c4b9271e></span></div><span data-v-c4b9271e>多</span></div>',1))]),n1.value.planProgress.length>0?(M(),f("div",n7,[p[97]||(p[97]=s("div",{class:"stats-section-title"},[s("i",{"data-lucide":"list"}),s("span",null,"计划进度")],-1)),s("div",o7,[(M(!0),f(u1,null,g1(n1.value.planProgress,L=>(M(),f("div",{key:L.id,class:V1(["stats-plan-card",{"is-archived":L.archived}])},[s("div",l7,[s("i",{"data-lucide":L.icon,class:"stats-plan-icon"},null,8,i7),s("span",c7,H(L.name),1),L.archived?(M(),f("span",h7,"归档")):W("",!0),s("span",r7,H(L.percent)+"%",1)]),s("div",d7,[s("div",{class:"stats-plan-bar-fill",style:f1({width:L.percent+"%"})},null,4)]),s("div",p7,[s("span",null,H(L.doneCount)+"/"+H(L.totalCount)+" 任务",1)])],2))),128))])])):W("",!0)])])):W("",!0),l.value==="about"?(M(),f("div",{key:1,class:"celebration-overlay",onClick:p[14]||(p[14]=N1(L=>l.value=null,["self"]))},[s("div",u7,[s("div",M7,[p[99]||(p[99]=s("h2",{class:"modal-title"},"关于 LifePilot",-1)),s("button",{class:"modal-close-btn",onClick:p[11]||(p[11]=L=>l.value=null),"aria-label":"关闭"},[...p[98]||(p[98]=[s("i",{"data-lucide":"x"},null,-1)])])]),p[102]||(p[102]=s("div",{class:"about-logo"},[s("i",{"data-lucide":"compass"})],-1)),p[103]||(p[103]=s("p",{class:"about-desc"}," LifePilot 是你的个人成长引航员。通过对话帮你把模糊的改变意愿，拆解成每天可以做到的微步骤，陪伴你从一小步走向更好的自己。 ",-1)),s("div",v7,[s("button",{class:"modal-secondary-btn",onClick:p[12]||(p[12]=L=>l.value="stats")},[...p[100]||(p[100]=[s("i",{"data-lucide":"bar-chart-2"},null,-1),s("span",null,"使用统计",-1)])]),s("button",{class:"modal-secondary-btn",onClick:p[13]||(p[13]=L=>l.value="diag")},[...p[101]||(p[101]=[s("i",{"data-lucide":"stethoscope"},null,-1),s("span",null,"诊断信息",-1)])])])])])):W("",!0),l.value==="diag"?(M(),f("div",{key:2,class:"celebration-overlay",onClick:p[16]||(p[16]=N1(L=>l.value=null,["self"]))},[s("div",f7,[s("div",m7,[p[105]||(p[105]=s("h2",{class:"modal-title"},"诊断信息",-1)),s("button",{class:"modal-close-btn",onClick:p[15]||(p[15]=L=>l.value=null),"aria-label":"关闭"},[...p[104]||(p[104]=[s("i",{"data-lucide":"x"},null,-1)])])]),G.value.length===0?(M(),f("div",y7,[...p[106]||(p[106]=[s("i",{"data-lucide":"check-circle"},null,-1),s("span",null,"暂无错误记录",-1)])])):(M(),f("div",g7,[(M(!0),f(u1,null,g1(G.value,(L,M1)=>(M(),f("div",{key:M1,class:"diag-item"},[s("div",x7,H(L.source),1),s("div",b7,H(L.message),1),s("div",k7,H(L.time),1)]))),128))]))])])):W("",!0),l.value==="rename"?(M(),f("div",{key:3,class:"celebration-overlay",onClick:p[20]||(p[20]=N1(L=>l.value=null,["self"]))},[s("div",w7,[s("div",A7,[p[108]||(p[108]=s("h2",{class:"modal-title"},"重命名计划",-1)),s("button",{class:"modal-close-btn",onClick:p[17]||(p[17]=L=>l.value=null),"aria-label":"关闭"},[...p[107]||(p[107]=[s("i",{"data-lucide":"x"},null,-1)])])]),s("div",C7,[ia(s("input",{"onUpdate:modelValue":p[18]||(p[18]=L=>r.value=L),class:"ai-form-input",type:"text",placeholder:"计划名称"},null,512),[[ha,r.value]])]),s("div",H7,[s("button",{class:"modal-cancel-btn",onClick:p[19]||(p[19]=L=>l.value=null)},"取消"),s("button",{class:"modal-save-btn",onClick:X},"确认")])])])):W("",!0),l.value==="delete"?(M(),f("div",{key:4,class:"celebration-overlay",onClick:p[22]||(p[22]=N1(L=>l.value=null,["self"]))},[s("div",_7,[p[109]||(p[109]=s("div",{class:"modal-header"},[s("h2",{class:"modal-title"},"删除计划")],-1)),p[110]||(p[110]=s("p",{class:"modal-confirm-text"},"确定要删除这个计划吗？此操作不可撤销。",-1)),s("div",S7,[s("button",{class:"modal-cancel-btn",onClick:p[21]||(p[21]=L=>l.value=null)},"取消"),s("button",{class:"modal-danger-btn",onClick:g},"删除")])])])):W("",!0),l.value==="import"?(M(),f("div",{key:5,class:"celebration-overlay",onClick:p[24]||(p[24]=N1(L=>l.value=null,["self"]))},[s("div",V7,[p[111]||(p[111]=s("div",{class:"modal-header"},[s("h2",{class:"modal-title"},"导入数据")],-1)),p[112]||(p[112]=s("p",{class:"modal-confirm-text"},"导入将覆盖当前所有数据，确定继续吗？",-1)),s("div",$7,[s("button",{class:"modal-cancel-btn",onClick:p[23]||(p[23]=L=>l.value=null)},"取消"),s("button",{class:"modal-save-btn",onClick:y},"导入")])])])):W("",!0),l.value==="reset"?(M(),f("div",{key:6,class:"celebration-overlay",onClick:p[26]||(p[26]=N1(L=>l.value=null,["self"]))},[s("div",L7,[p[113]||(p[113]=s("div",{class:"modal-header"},[s("h2",{class:"modal-title"},"重置应用")],-1)),p[114]||(p[114]=s("p",{class:"modal-confirm-text"},"这将清除所有数据并恢复到初始状态，确定继续吗？",-1)),s("div",T7,[s("button",{class:"modal-cancel-btn",onClick:p[25]||(p[25]=L=>l.value=null)},"取消"),s("button",{class:"modal-danger-btn",onClick:D},"重置")])])])):W("",!0)]))}},O7=Q1(D7,[["__scopeId","data-v-c4b9271e"]]),z7={career:["工作","职业","求职","简历","面试","跳槽","转行","晋升","职场","薪资","升职","打工","副业","事业"],health:["健康","锻炼","跑步","健身","减肥","减脂","早睡","早起","睡眠","饮食","运动","暴饮暴食","熬夜","体能"],learning:["学习","编程","英语","读书","写作","技能","课程","语言","算法","考研","知识","看书","背单词"],habit:["习惯","自律","晨起","冥想","日记","打卡","专注","时间管理","拖延","坚持"],relation:["关系","恋爱","家人","朋友","沟通","婚姻","社交","亲情","爱情","同事关系"],emotion:["情绪","焦虑","压力","抑郁","心态","放松","心情","内耗","烦躁","自卑","自信"]},R7=["迷茫","不知道","不清楚","没想好","随便","都可以","不确定","再说","看看"];function Te(){return{career:"职业发展",health:"健康活力",learning:"学习成长",habit:"习惯养成",relation:"人际关系",emotion:"情绪心态",general:"个人成长"}}const Hc=L2("chat",()=>{const t=st(),a=da({stage:"probing_goal",goal:null,goalRaw:"",duration:null,intensity:null,context:"",obstacle:"",turnCount:0}),e=c1(Array.isArray(t.state.chatMessages)?t.state.chatMessages:[]);K1(()=>t.state.chatMessages,T=>{Array.isArray(T)&&T!==e.value&&(e.value=T)},{flush:"sync"});const n=c1(""),o=c1(!1),l=c1(!1),i=c1(!1),c=c1(null),h=c1(null);let d=null;function r(T){if(!T)return null;for(const[b,B]of Object.entries(z7))for(const w of B)if(T.includes(w))return b;return null}function u(T){if(!T)return null;if(/30\s*天|4\s*周|一个月|1个月|一月/.test(T))return 30;if(/60\s*天|8\s*周|两个月|2个月|二月/.test(T))return 60;if(/90\s*天|12\s*周|三个月|3个月|三月/.test(T))return 90;const b=T.match(/(\d+)\s*天/);if(b){const B=parseInt(b[1],10);if(B>0)return B}return null}function v(T){return T?/轻松|缓和|温和|慢慢|渐进|简单/.test(T)?"relaxed":/冲刺|高强度|严格|挑战|密集|魔鬼|强化/.test(T)?"sprint":/标准|普通|正常|适中/.test(T)?"standard":null:null}function x(T){return T?R7.some(b=>T.includes(b)):!0}const O=["生成计划","直接生成","开始生成","可以了","够了","就这样","生成吧","制定计划","出计划","帮我生成","开始吧"];function z(T){return T?O.some(b=>T.includes(b)):!1}function E(T){let b=T||"",B=!1,w=null;/\[READY\]/i.test(b)&&(B=!0,b=b.replace(/\[READY\]/gi,""));const m=b.match(/\[SUGGEST:([^\]]+)\]/i);return m&&(w=m[1].split("|").map(_=>_.trim()).filter(Boolean),b=b.replace(/\[SUGGEST:[^\]]+\]/gi,"")),b=b.trim(),{text:b,ready:B,suggestions:w}}function i1(T){const b=a.stage;if(z(T))return a.duration||(a.duration=30),a.intensity||(a.intensity="standard"),a.stage="drafting",!0;if(b==="probing_goal"){const B=r(T);if(B){a.goal=B,a.goalRaw=T;const w=u(T);w&&(a.duration=w);const m=v(T);return m&&(a.intensity=m),a.stage="probing_context",!0}if(!x(T)){a.goal="general",a.goalRaw=T;const w=u(T);w&&(a.duration=w);const m=v(T);return m&&(a.intensity=m),a.stage="probing_context",!0}return!1}if(b==="probing_context"){if(a.context=a.context?a.context+"；"+T:T,!a.duration){const B=u(T);B&&(a.duration=B)}if(!a.intensity){const B=v(T);B&&(a.intensity=B)}return a.stage==="probing_context"&&(a.stage="probing_obstacle"),!0}return b==="probing_obstacle"?(a.obstacle=a.obstacle?a.obstacle+"；"+T:T,a.duration||(a.duration=30),a.intensity||(a.intensity="standard"),!0):!1}function K(T){const b=a.stage,B=Te();return b==="probing_goal"?x(T)?{role:"ai",text:"没关系，改变从觉察开始。你最近最常想的事情是什么？工作、健康、学习、关系，还是情绪？"}:{role:"ai",text:"我感受到了你的想法。能具体说说你想在哪个方面有所改变吗？比如职业、健康、学习、习惯、人际关系或情绪心态？"}:b==="probing_context"?{role:"ai",text:`好的，${B[a.goal]||"你的目标"}是个很棒的方向。能多告诉我一些你的现状吗？比如你的背景、目前的情况。`}:b==="probing_obstacle"?{role:"ai",text:"谢谢分享。在追求这个目标的过程中，你觉得最大的障碍或挑战是什么？"}:b==="drafting"||b==="done"?{role:"ai",card:e1()}:{role:"ai",text:"我理解了。"}}function e1(){const b=Te()[a.goal]||"个人成长",B=a.duration?`${a.duration} 天`:"30 天",w={relaxed:"轻松",standard:"标准",sprint:"冲刺"}[a.intensity]||"标准",m=a.duration===90?3:a.duration===60?2:1,_=[];for(let C=0;C<m;C++)_.push(`第${C+1}阶段`);return{type:"summary",html:`<div class="draft-summary">
      <h4>你的改变计划</h4>
      <div class="summary-row"><span>方向</span><strong>${b}</strong></div>
      <div class="summary-row"><span>时长</span><strong>${B}</strong></div>
      <div class="summary-row"><span>强度</span><strong>${w}</strong></div>
      <div class="summary-row"><span>阶段</span><strong>${_.join(" → ")}</strong></div>
      ${a.context?`<div class="summary-row"><span>背景</span><strong>${a.context}</strong></div>`:""}
      ${a.obstacle?`<div class="summary-row"><span>障碍</span><strong>${a.obstacle}</strong></div>`:""}
    </div>`}}async function A(T){const b=(T||"").trim();if(!b)return;c.value=null,Array.isArray(t.state.chatMessages)&&t.state.chatMessages!==e.value&&(e.value=t.state.chatMessages),e.value.push({role:"user",text:b,time:Date.now()}),n.value="",a.turnCount++,i1(b);const B=ra();let w=null;l.value=!0;const m={role:"ai",text:"",time:Date.now(),streaming:!0};e.value.push(m),d=new AbortController;let _=null,o1=!1;try{const C=B.buildChatSystemPrompt(a),F=e.value.slice(0,-1);_=B.compressChatHistory(C,F),h.value=_,w=await B.callAIStream(_,n1=>{m.text+=n1},d.signal);const G=E(w||"");m.text=G.text,m.streaming=!1,G.suggestions&&G.suggestions.length?m.suggestions=G.suggestions:/[？?]/.test(G.text)&&(o1=!0),G.ready&&a.stage!=="drafting"&&a.stage!=="done"&&(a.duration||(a.duration=30),a.intensity||(a.intensity="standard"),a.stage="drafting")}catch(C){const F=e.value.indexOf(m);F!==-1&&e.value.splice(F,1),w=null,c.value=C&&C.message||"AI 调用失败，请重试",t.logError("ai-stream",C)}finally{d=null,l.value=!1}if(o1&&m.text){const C=m.text;B.generateSuggestions(C).then(F=>{if(F&&F.length){const G=e.value.indexOf(m);G!==-1&&(e.value[G].suggestions=F,t.state.chatMessages=e.value,t.persist())}}).catch(()=>{})}t.state.chatMessages=e.value,t.persist()}async function q(){if(!h.value)return;const T=ra();c.value=null,l.value=!0;const b={role:"ai",text:"",time:Date.now(),streaming:!0};e.value.push(b),d=new AbortController;let B=!1;try{const w=await T.callAIStream(h.value,_=>{b.text+=_},d.signal),m=E(w||"");b.text=m.text,b.streaming=!1,m.suggestions&&m.suggestions.length?b.suggestions=m.suggestions:/[？?]/.test(m.text)&&(B=!0),m.ready&&a.stage!=="drafting"&&a.stage!=="done"&&(a.duration||(a.duration=30),a.intensity||(a.intensity="standard"),a.stage="drafting")}catch(w){const m=e.value.indexOf(b);m!==-1&&e.value.splice(m,1),c.value=w&&w.message||"AI 调用失败，请重试",t.logError("ai-stream-retry",w)}finally{d=null,l.value=!1}if(B&&b.text){const w=b.text;T.generateSuggestions(w).then(m=>{if(m&&m.length){const _=e.value.indexOf(b);_!==-1&&(e.value[_].suggestions=m,t.state.chatMessages=e.value,t.persist())}}).catch(()=>{})}t.state.chatMessages=e.value,t.persist()}function Z(){c.value=null}function s1(T){typeof T=="string"&&T.trim()&&A(T)}function N(){d&&(d.abort(),d=null),l.value=!1}function S(){a.stage="probing_goal",a.goal=null,a.goalRaw="",a.duration=null,a.intensity=null,a.context="",a.obstacle="",a.turnCount=0}function U(){e.value=[],t.state.chatMessages=[],c.value=null,l.value=!1,i.value=!1,h.value=null,d&&(d.abort(),d=null),S(),t.persist()}return{dialog:a,chatMessages:e,chatInput:n,aiTyping:o,aiStreaming:l,generatingPlan:i,aiError:c,lastAIMessages:h,detectGoal:r,detectDuration:u,detectIntensity:v,isVague:x,wantsGenerate:z,parseAIMarkers:E,generateReply:K,draftingSummary:e1,sendUserMessage:A,sendPrompt:s1,stopStreaming:N,resetDialog:S,startNewChat:U,retryLastAI:q,clearAIError:Z}}),I7={class:"chat-shell"},E7={class:"chat-header"},B7={class:"chat-header-actions"},F7={key:0,class:"dialog-progress"},q7={class:"dialog-progress-stage"},U7={class:"dialog-progress-label"},N7={class:"dialog-progress-bar"},Z7={key:0,class:"chat-time-sep"},j7={key:1,class:"chat-row chat-row-user"},W7={class:"chat-bubble-user"},G7={key:2,class:"chat-row chat-row-ai"},K7={class:"chat-ai-content"},X7={key:0,class:"chat-bubble-ai"},J7={key:0,class:"ai-streaming-indicator"},Y7={key:1,class:"chat-suggestions"},Q7=["disabled","onClick"],t9={key:2,class:"chat-prompts-card"},a9={class:"chat-prompts-body"},e9={class:"chat-prompts"},s9=["disabled","onClick"],n9={key:3,class:"chat-plan-ready"},o9=["innerHTML"],l9=["innerHTML"],i9=["disabled"],c9=["data-lucide"],h9={key:2,class:"chat-plan-error"},r9=["disabled"],d9={key:4,class:"chat-plan-done"},p9={key:0,class:"chat-error-card"},u9={class:"chat-error-msg"},M9=["disabled"],v9={class:"chat-input-bar"},f9={class:"chat-input-wrap"},m9=["placeholder","disabled"],y9=["data-listening","aria-label"],g9=["data-lucide"],x9=["disabled"],b9={__name:"ChatView",setup(t){const a=st(),e=Hc(),n=ra(),o=Cc({onResult:w=>{e.chatInput=(e.chatInput?e.chatInput+" ":"")+w},onInterim:w=>{l.value=w}}),l=c1("");function i(){if(!o.isSupported.value){a.toast("当前浏览器不支持语音输入","error");return}o.toggle()}const c=c1(null),h=c1(null),d=["我想改善作息，养成早起习惯","想在 30 天内提升英语口语","想缓解工作压力和焦虑","想开始健身减肥"],r=Q(()=>({probing_goal:"了解方向",probing_context:"了解背景",probing_obstacle:"了解障碍",drafting:"准备生成",done:"已完成"})[e.dialog.stage]||"了解方向"),u=Q(()=>{const w=e.dialog;if(w.stage==="done")return 100;if(w.stage==="drafting")return 90;let m=10;return w.goal&&(m+=25),w.context&&(m+=25),w.obstacle&&(m+=25),m}),v=Q(()=>(a.state.plans||[]).some(w=>!w.archived)),x=Q(()=>{if(e.aiStreaming)return"AI 正在回复...";if(e.aiTyping)return"AI 正在输入...";if(e.generatingPlan)return"正在生成计划...";const w=e.dialog.stage;return w==="probing_goal"?"说说你想改变什么...":w==="probing_context"?"分享一些你的现状...":w==="probing_obstacle"?"你觉得最大的障碍是...":w==="drafting"?"点击上方按钮生成计划，或继续聊聊":w==="done"?"计划已生成，继续聊聊？":"输入消息..."}),O=Q(()=>!e.aiStreaming&&!e.generatingPlan&&(e.chatInput||"").trim().length>0),z=Q(()=>{try{const w=e.draftingSummary();return w&&w.html||""}catch{return""}});function E(){a.goTo("home")}function i1(){e.startNewChat();const w=Date.now(),m=new Date().toLocaleDateString("zh-CN",{month:"long",day:"numeric"});e.chatMessages.push({role:"time",text:m,time:w},{role:"ai",text:"你好！我是 LifePilot 引航员。改变从一小步开始——你想从哪个方向开始？",card:"prompts",time:w+1}),a.state.chatMessages=e.chatMessages,a.persist()}function K(){a.goTo("plan")}function e1(){a.goTo("task")}function A(){e.chatInput=""}async function q(){if(!O.value)return;const w=e.chatInput;await e.sendUserMessage(w),N(),B()}async function Z(w){e.aiStreaming||e.generatingPlan||typeof w!="string"||!w.trim()||(await e.sendUserMessage(w),N(),B())}function s1(){e.stopStreaming()}function N(){if(e.dialog.stage!=="drafting"||(e.chatMessages||[]).some(_=>_.card==="plan-ready"||_.card&&_.card.type==="summary"))return;const m=e.draftingSummary();e.chatMessages.push({role:"ai",text:"我已经整理好了你的改变方向。点击下方按钮，让我为你生成一个可执行的计划。",card:m,time:Date.now()}),a.state.chatMessages=e.chatMessages,a.persist()}function S(){b()}async function U(){await e.retryLastAI(),B()}const T=c1(!1);async function b(){if(!e.generatingPlan){e.generatingPlan=!0,T.value=!1;try{const w=e.dialog;let m=null;try{m=await n.aiGeneratePlan(w)}catch(_){a.logError("ai-generate-plan",_),T.value=!0,m=null}if(!m)return;a.addPlan(m),e.chatMessages.push({role:"ai",text:"",card:"plan-done",time:Date.now()}),a.state.chatMessages=e.chatMessages,a.persist(),e.dialog.stage="done",a.toast("计划已生成！","success"),await xt(),B()}catch(w){a.logError("confirmGeneratePlan",w),T.value=!0}finally{e.generatingPlan=!1}}}function B(){xt(()=>{const w=c.value;w&&(w.scrollTop=w.scrollHeight)})}return K1(()=>e.chatMessages&&e.chatMessages.length,()=>B()),K1(()=>{const w=e.chatMessages||[],m=w[w.length-1];return m&&m.text?m.text.length:0},()=>B()),K1(()=>e.aiError,()=>B()),ht(()=>{if(!e.chatMessages||e.chatMessages.length===0){const w=Date.now(),m=new Date().toLocaleDateString("zh-CN",{month:"long",day:"numeric"});e.chatMessages.push({role:"time",text:m,time:w},{role:"ai",text:"你好！我是 LifePilot 引航员。改变从一小步开始——你想从哪个方向开始？",card:"prompts",time:w+1}),a.state.chatMessages=e.chatMessages,a.persist()}xt(()=>B())}),(w,m)=>(M(),f("div",I7,[s("header",E7,[s("button",{class:"chat-back-btn",onClick:E,"aria-label":"返回"},[...m[1]||(m[1]=[s("i",{"data-lucide":"arrow-left"},null,-1)])]),m[5]||(m[5]=s("div",{class:"chat-title"},[s("span",{class:"chat-title-avatar"},[s("i",{"data-lucide":"compass"})]),s("span",{class:"chat-title-text"},"LifePilot")],-1)),s("div",B7,[p1(e).chatMessages.length>0&&!p1(e).aiStreaming?(M(),f("button",{key:0,class:"chat-header-btn chat-new-btn",onClick:i1,"aria-label":"新建会话"},[...m[2]||(m[2]=[s("i",{"data-lucide":"plus"},null,-1),s("span",null,"新会话",-1)])])):W("",!0),v.value&&!p1(e).aiStreaming?(M(),f("button",{key:1,class:"chat-header-btn chat-view-plan-btn",onClick:K},[...m[3]||(m[3]=[s("span",null,"查看计划",-1)])])):W("",!0),p1(e).aiStreaming?(M(),f("button",{key:2,class:"chat-header-btn chat-stop-btn",onClick:s1},[...m[4]||(m[4]=[s("i",{"data-lucide":"square"},null,-1),s("span",null,"停止",-1)])])):W("",!0)])]),p1(e).dialog.stage!=="done"?(M(),f("div",F7,[s("div",q7,[s("span",U7,H(r.value),1)]),s("div",N7,[s("div",{class:"dialog-progress-fill",style:f1({width:u.value+"%"})},null,4)])])):W("",!0),s("main",{id:"page-body",class:"chat-body",ref_key:"chatBodyRef",ref:c},[(M(!0),f(u1,null,g1(p1(e).chatMessages,(_,o1)=>(M(),f(u1,{key:o1},[_.role==="time"?(M(),f("div",Z7,[s("span",null,H(_.text),1)])):_.role==="user"?(M(),f("div",j7,[s("div",W7,H(_.text),1)])):(M(),f("div",G7,[m[15]||(m[15]=s("div",{class:"chat-avatar"},[s("i",{"data-lucide":"compass"})],-1)),s("div",K7,[_.text?(M(),f("div",X7,[s("span",null,H(_.text),1),_.streaming?(M(),f("span",J7,[...m[6]||(m[6]=[s("span",{class:"ai-streaming-dot"},null,-1),s("span",{class:"ai-streaming-dot"},null,-1),s("span",{class:"ai-streaming-dot"},null,-1)])])):W("",!0)])):W("",!0),!_.streaming&&_.suggestions&&_.suggestions.length?(M(),f("div",Y7,[(M(!0),f(u1,null,g1(_.suggestions,C=>(M(),f("button",{key:C,class:"chat-suggestion-btn",disabled:p1(e).aiStreaming||p1(e).generatingPlan,onClick:F=>Z(C)},H(C),9,Q7))),128))])):W("",!0),_.card==="prompts"?(M(),f("div",t9,[m[8]||(m[8]=s("div",{class:"chat-prompts-accent"},null,-1)),s("div",a9,[m[7]||(m[7]=s("div",{class:"chat-prompts-header"},[s("span",{class:"chat-prompts-avatar"},[s("i",{"data-lucide":"compass"})]),s("span",{class:"chat-prompts-label"},"LifePilot 分析")],-1)),s("div",e9,[(M(),f(u1,null,g1(d,C=>s("button",{key:C,class:"chat-prompt-btn",disabled:p1(e).aiStreaming||p1(e).generatingPlan,onClick:F=>Z(C)},H(C),9,s9)),64))])])])):_.card==="plan-ready"||_.card&&_.card.type==="summary"?(M(),f("div",n9,[_.card&&_.card.html?(M(),f("div",{key:0,class:"chat-card-html",innerHTML:_.card.html},null,8,o9)):(M(),f("div",{key:1,class:"chat-card-html",innerHTML:z.value},null,8,l9)),s("button",{class:"chat-plan-btn",disabled:p1(e).generatingPlan,onClick:S},[s("i",{"data-lucide":p1(e).generatingPlan?"loader":"sparkles"},null,8,c9),s("span",null,H(p1(e).generatingPlan?"正在生成...":"生成我的执行计划"),1)],8,i9),T.value?(M(),f("div",h9,[m[10]||(m[10]=s("div",{class:"chat-plan-error-header"},[s("i",{"data-lucide":"alert-circle"}),s("span",null,"计划生成失败")],-1)),m[11]||(m[11]=s("p",{class:"chat-plan-error-msg"},"AI 服务暂时不可用，请重试或检查网络连接。",-1)),s("button",{class:"chat-plan-error-retry",disabled:p1(e).generatingPlan,onClick:S},[...m[9]||(m[9]=[s("i",{"data-lucide":"rotate-ccw"},null,-1),s("span",null,"重试生成",-1)])],8,r9)])):W("",!0)])):_.card==="plan-done"?(M(),f("div",d9,[m[14]||(m[14]=s("div",{class:"chat-plan-done-msg"},[s("i",{"data-lucide":"party-popper"}),s("span",null,"你的计划已生成！开始行动吧。")],-1)),s("button",{class:"chat-jump-btn",onClick:K},[...m[12]||(m[12]=[s("span",{class:"chat-jump-label"},[s("i",{"data-lucide":"list"}),s("span",null,"查看完整计划")],-1),s("i",{"data-lucide":"chevron-right"},null,-1)])]),s("button",{class:"chat-jump-btn",onClick:e1},[...m[13]||(m[13]=[s("span",{class:"chat-jump-label"},[s("i",{"data-lucide":"check-square"}),s("span",null,"开始今日任务")],-1),s("i",{"data-lucide":"chevron-right"},null,-1)])])])):W("",!0)])]))],64))),128)),p1(e).aiError?(M(),f("div",p9,[m[17]||(m[17]=s("div",{class:"chat-error-header"},[s("i",{"data-lucide":"alert-circle"}),s("span",null,"AI 回复失败")],-1)),s("div",u9,H(p1(e).aiError),1),s("button",{class:"chat-error-retry",disabled:p1(e).aiStreaming,onClick:U},[...m[16]||(m[16]=[s("i",{"data-lucide":"rotate-ccw"},null,-1),s("span",null,"重试",-1)])],8,M9)])):W("",!0)],512),s("div",v9,[s("div",f9,[ia(s("input",{ref_key:"inputRef",ref:h,"onUpdate:modelValue":m[0]||(m[0]=_=>p1(e).chatInput=_),class:"chat-input-field",placeholder:p1(o).isListening.value?l.value||"正在聆听...":x.value,disabled:p1(e).aiStreaming||p1(e).generatingPlan,onKeydown:rd(q,["enter"])},null,40,m9),[[ha,p1(e).chatInput]]),p1(e).chatInput?(M(),f("button",{key:0,class:"chat-clear-btn",onClick:A,"aria-label":"清空"},[...m[18]||(m[18]=[s("i",{"data-lucide":"x"},null,-1)])])):W("",!0)]),s("button",{class:"chat-voice-btn","data-listening":p1(o).isListening.value,onClick:i,"aria-label":p1(o).isListening.value?"停止语音输入":"语音输入"},[s("i",{"data-lucide":p1(o).isListening.value?"mic-off":"mic"},null,8,g9)],8,y9),s("button",{class:"chat-send-btn",disabled:!O.value,onClick:q,"aria-label":"发送"},[...m[19]||(m[19]=[s("i",{"data-lucide":"arrow-up"},null,-1)])],8,x9)])]))}},k9=Q1(b9,[["__scopeId","data-v-3b2e5c0b"]]),Pe=[{key:"career",label:"职场转型者",desc:"想换工作或转型",icon:"briefcase",bg:"var(--color-primary-100)",color:"var(--color-primary)"},{key:"fitness",label:"健身爱好者",desc:"想养成运动习惯",icon:"dumbbell",bg:"rgba(90,143,92,0.1)",color:"var(--state-success)"},{key:"learner",label:"终身学习者",desc:"想学一项新技能",icon:"book-open",bg:"rgba(90,127,181,0.1)",color:"var(--state-info)"},{key:"startup",label:"创业者",desc:"在打磨一个想法",icon:"rocket",bg:"var(--color-primary-100)",color:"var(--color-primary-600)"},{key:"mind",label:"情绪探索者",desc:"想调整作息或情绪",icon:"heart",bg:"rgba(181,67,58,0.1)",color:"var(--state-error)"},{key:"relation",label:"关系经营",desc:"想经营重要关系",icon:"users",bg:"rgba(196,154,42,0.1)",color:"var(--state-warning)"}],w9={class:"onboarding-shell"},A9={class:"onboarding-steps"},C9={key:0,class:"onboarding-welcome"},H9={class:"onboarding-actions"},_9={key:1,class:"onboarding-identity"},S9={class:"identity-grid"},V9=["data-selected","onClick"],$9=["data-lucide"],L9={class:"identity-card-label"},T9={class:"identity-card-desc"},P9={key:0,class:"identity-card-check"},D9={class:"onboarding-selected-count"},O9={class:"onboarding-actions"},z9=["disabled"],R9={key:2,class:"onboarding-summary"},I9={class:"onboarding-tags"},E9=["data-lucide"],B9={class:"onboarding-actions"},F9={__name:"OnboardingView",setup(t){const a=st(),e=c1(1),n=c1([]);function o(d){return n.value.includes(d)}function l(d){return Pe.find(r=>r.key===d)||{label:d,icon:"user",bg:"",color:""}}function i(d){const r=n.value.indexOf(d);if(r===-1){if(n.value.length>=3){a.toast("最多选择 3 个身份","info");return}n.value.push(d)}else n.value.splice(r,1)}function c(){a.state.onboarded=!0,a.state.user={name:"探索者",streak:0,totalCheckIns:0,lastCheckInDate:null,joinedAt:Date.now()},a.state.identityTags=[...n.value],a.persist(),a.goTo("home")}function h(){a.loadDemoData(),a.toast("示例数据已加载","success"),a.goTo("home")}return(d,r)=>(M(),f("div",w9,[s("div",A9,[(M(),f(u1,null,g1(3,u=>s("span",{key:u,class:V1(["onboarding-dot",{"is-active":e.value>=u,"is-current":e.value===u}])},null,2)),64))]),e.value===1?(M(),f("div",C9,[r[6]||(r[6]=tt('<div class="onboarding-logo" data-v-2f3654f4><i data-lucide="compass" data-v-2f3654f4></i></div><h1 class="onboarding-title" data-v-2f3654f4>LifePilot</h1><p class="onboarding-tagline" data-v-2f3654f4>从一小步开始，遇见更好的自己</p><p class="onboarding-desc" data-v-2f3654f4> LifePilot 是你的个人成长引航员。通过对话，帮你把模糊的改变意愿，拆解成每天可以做到的微步骤。 </p>',4)),s("div",H9,[s("button",{class:"onboarding-primary-btn",onClick:r[0]||(r[0]=u=>e.value=2)},[...r[4]||(r[4]=[s("span",null,"开始使用",-1),s("i",{"data-lucide":"arrow-right"},null,-1)])]),s("button",{class:"onboarding-secondary-btn",onClick:h},[...r[5]||(r[5]=[s("i",{"data-lucide":"sparkles"},null,-1),s("span",null,"先看看示例数据",-1)])])])])):e.value===2?(M(),f("div",_9,[r[10]||(r[10]=s("h2",{class:"onboarding-section-title"},"你选择的身份",-1)),r[11]||(r[11]=s("p",{class:"onboarding-section-desc"},"选择 1-3 个最贴近你的身份，帮助我更好地理解你",-1)),s("div",S9,[(M(!0),f(u1,null,g1(p1(Pe),u=>(M(),f("button",{key:u.key,class:V1(["identity-card",{"identity-card--selected":o(u.key)}]),"data-selected":o(u.key),onClick:v=>i(u.key)},[s("div",{class:"identity-card-icon",style:f1({background:u.bg,color:u.color})},[s("i",{"data-lucide":u.icon},null,8,$9)],4),s("div",L9,H(u.label),1),s("div",T9,H(u.desc),1),o(u.key)?(M(),f("span",P9,[...r[7]||(r[7]=[s("i",{"data-lucide":"check"},null,-1)])])):W("",!0)],10,V9))),128))]),s("div",D9," 已选 "+H(n.value.length)+" / 3 ",1),s("div",O9,[s("button",{class:"onboarding-back-btn",onClick:r[1]||(r[1]=u=>e.value=1)},[...r[8]||(r[8]=[s("i",{"data-lucide":"arrow-left"},null,-1),s("span",null,"上一步",-1)])]),s("button",{class:"onboarding-primary-btn",disabled:n.value.length===0,onClick:r[2]||(r[2]=u=>e.value=3)},[...r[9]||(r[9]=[s("span",null,"下一步",-1),s("i",{"data-lucide":"arrow-right"},null,-1)])],8,z9)])])):(M(),f("div",R9,[r[14]||(r[14]=s("div",{class:"onboarding-logo onboarding-logo--small"},[s("i",{"data-lucide":"compass"})],-1)),r[15]||(r[15]=s("h2",{class:"onboarding-section-title"},"准备好了吗？",-1)),r[16]||(r[16]=s("p",{class:"onboarding-section-desc"},"你选择的身份：",-1)),s("div",I9,[(M(!0),f(u1,null,g1(n.value,u=>(M(),f("span",{key:u,class:"onboarding-tag",style:f1({background:l(u).bg,color:l(u).color})},[s("i",{"data-lucide":l(u).icon},null,8,E9),s("span",null,H(l(u).label),1)],4))),128))]),r[17]||(r[17]=s("p",{class:"onboarding-summary-desc"}," 接下来，我会通过对话了解你的目标，并为你生成一个可执行的微步骤计划。让我们开始吧！ ",-1)),s("div",B9,[s("button",{class:"onboarding-back-btn",onClick:r[3]||(r[3]=u=>e.value=2)},[...r[12]||(r[12]=[s("i",{"data-lucide":"arrow-left"},null,-1),s("span",null,"上一步",-1)])]),s("button",{class:"onboarding-primary-btn",onClick:c},[...r[13]||(r[13]=[s("span",null,"开始使用 LifePilot",-1),s("i",{"data-lucide":"arrow-right"},null,-1)])])])]))]))}},q9=Q1(F9,[["__scopeId","data-v-2f3654f4"]]),U9={class:"settings-page"},N9={id:"page-body",class:"settings-body"},Z9={class:"ai-form-group"},j9={class:"notif-permission-row"},W9=["data-lucide"],G9={key:0,class:"form-hint-block"},K9={class:"ai-form-group"},X9={class:"time-input-row"},J9={class:"ai-form-row ai-form-row--card"},Y9=["data-on"],Q9={class:"ai-form-row ai-form-row--card"},tM=["data-on"],aM=["disabled"],eM={class:"settings-status-card"},sM=["data-lucide"],nM={class:"status-text"},oM={class:"status-desc"},lM={__name:"NotificationsView",setup(t){const a=st(),e=D0(),n=da({enabled:!1,reminderTime:"09:00",streakAlert:!0}),o=Q(()=>{const v=a.state.notifications||{};return!!v.enabled&&v.permission==="granted"}),l=Q(()=>a.state.notifications&&a.state.notifications.permission||"default"),i=Q(()=>({granted:"已授予",denied:"已拒绝",default:"未授权"})[l.value]||"未授权"),c=Q(()=>"notif-permission--"+l.value);ht(()=>{const v=a.state.notifications||{};n.enabled=!!v.enabled,n.reminderTime=v.reminderTime||"09:00",n.streakAlert=v.streakAlert!==!1});async function h(){await e.requestPermission()==="granted"?a.toast("通知权限已授予","success"):a.toast("通知权限被拒绝","error")}function d(){e.testNotification()}function r(){a.goBack()}function u(){const v=a.state.notifications||{};a.state.notifications={...v,enabled:n.enabled,reminderTime:n.reminderTime,streakAlert:n.streakAlert},a.persist(),n.enabled&&a.state.notifications.permission==="granted"?e.startScheduler():e.stopScheduler(),a.toast("通知设置已保存","success"),a.goBack()}return(v,x)=>(M(),f("div",U9,[s("header",{class:"settings-header"},[s("button",{class:"icon-btn",onClick:r,"aria-label":"返回"},[...x[3]||(x[3]=[s("i",{"data-lucide":"chevron-left"},null,-1)])]),x[4]||(x[4]=s("h1",{class:"header-title"},"通知提醒",-1)),x[5]||(x[5]=s("span",{class:"header-placeholder"},null,-1))]),s("main",N9,[s("div",Z9,[x[7]||(x[7]=s("label",{class:"ai-form-label"},"权限状态",-1)),s("div",j9,[s("span",{class:V1(["notif-permission-status",c.value])},[s("i",{"data-lucide":l.value==="granted"?"check-circle-2":l.value==="denied"?"x-circle":"bell"},null,8,W9),s("span",null,H(i.value),1)],2),l.value!=="granted"?(M(),f("button",{key:0,class:"modal-save-btn modal-save-btn--sm",onClick:h},[...x[6]||(x[6]=[s("i",{"data-lucide":"bell"},null,-1),s("span",null,"授予权限",-1)])])):W("",!0)]),l.value==="denied"?(M(),f("p",G9," 浏览器已拒绝通知权限。请在浏览器设置中手动允许此站点发送通知。 ")):W("",!0)]),s("div",K9,[x[9]||(x[9]=s("label",{class:"ai-form-label"},"每日提醒时间",-1)),s("div",X9,[x[8]||(x[8]=s("i",{"data-lucide":"clock",class:"time-icon"},null,-1)),ia(s("input",{"onUpdate:modelValue":x[0]||(x[0]=O=>n.reminderTime=O),class:"ai-form-input time-input",type:"time"},null,512),[[ha,n.reminderTime]])]),x[10]||(x[10]=s("p",{class:"form-hint-block"},"每天此时若仍有未完成任务，将收到提醒",-1))]),s("div",J9,[x[11]||(x[11]=s("div",{class:"ai-form-row-text"},[s("span",{class:"ai-form-label"},"Streak 中断提醒"),s("span",{class:"ai-form-hint"},"连续打卡即将中断时提醒你")],-1)),s("button",{class:"ai-toggle","data-on":n.streakAlert,onClick:x[1]||(x[1]=O=>n.streakAlert=!n.streakAlert),"aria-label":"切换 streak 提醒"},null,8,Y9)]),s("div",Q9,[x[12]||(x[12]=s("div",{class:"ai-form-row-text"},[s("span",{class:"ai-form-label"},"启用通知"),s("span",{class:"ai-form-hint"},"总开关：开启后才会发送任何通知")],-1)),s("button",{class:"ai-toggle","data-on":n.enabled,onClick:x[2]||(x[2]=O=>n.enabled=!n.enabled),"aria-label":"切换启用通知"},null,8,tM)]),s("button",{class:"ai-test-btn",disabled:l.value!=="granted",onClick:d},[...x[13]||(x[13]=[s("i",{"data-lucide":"bell-ring"},null,-1),s("span",null,"发送测试通知",-1)])],8,aM),s("div",eM,[s("i",{"data-lucide":o.value?"bell":"bell-off",class:V1(["status-icon",{"status-icon--on":o.value}])},null,10,sM),s("div",nM,[x[14]||(x[14]=s("span",{class:"status-title"},"当前状态",-1)),s("span",oM,H(o.value?"已启用 · "+n.reminderTime:"未启用"),1)])]),x[15]||(x[15]=s("div",{class:"settings-info-card"},[s("div",{class:"info-card-title"},[s("i",{"data-lucide":"info"}),s("span",null,"通知功能说明")]),s("ul",{class:"info-card-list"},[s("li",null,"每日提醒：到设定时间若仍有未完成任务，会收到通知"),s("li",null,"Streak 提醒：连续打卡即将中断时提醒你坚持"),s("li",null,"需保持浏览器开启才能收到通知"),s("li",null,"添加到主屏幕后体验更佳")])],-1))]),s("section",{class:"settings-cta"},[s("div",{class:"settings-cta-inner"},[s("button",{class:"settings-save-btn",onClick:u},[...x[16]||(x[16]=[s("i",{"data-lucide":"check"},null,-1),s("span",null,"保存设置",-1)])])])])]))}},iM=Q1(lM,[["__scopeId","data-v-c170199c"]]),cM={class:"ach-page"},hM={class:"ach-header"},rM={id:"page-body",class:"ach-body"},dM={class:"ach-title-badge"},pM={class:"ach-title-icon"},uM=["data-lucide"],MM={class:"ach-title-info"},vM={class:"ach-title-name"},fM={class:"ach-score-row"},mM={class:"ach-score-block"},yM={class:"ach-score-num"},gM={key:0,class:"ach-next-progress"},xM={class:"ach-next-bar"},bM={class:"ach-next-text"},kM={key:1,class:"ach-next-progress"},wM={class:"ach-rarity-stats"},AM={class:"rarity-stat-icon"},CM=["data-lucide"],HM={class:"rarity-stat-info"},_M={class:"rarity-stat-count"},SM={class:"rarity-stat-total"},VM={class:"rarity-stat-label"},$M={class:"ach-overall"},LM={class:"ach-overall-header"},TM={class:"ach-overall-text"},PM={class:"ach-overall-percent"},DM={class:"ach-overall-bar"},OM={class:"ach-tabs no-scrollbar"},zM=["data-active","onClick"],RM=["data-lucide"],IM={key:0,class:"ach-tab-count"},EM={class:"ach-grid"},BM=["onClick"],FM={class:"ach-card-badge"},qM={key:0,class:"ach-card-ring"},UM={class:"ach-card-icon"},NM=["data-lucide"],ZM={key:1,class:"ach-card-check"},jM={class:"ach-card-info"},WM={class:"ach-card-name"},GM={class:"ach-card-desc"},KM={key:0,class:"ach-card-progress"},XM={class:"ach-card-progress-bar"},JM={class:"ach-card-progress-text"},YM={key:1,class:"ach-card-unlocked"},QM={class:"ach-detail-badge"},tv=["data-lucide"],av={class:"ach-detail-name"},ev={class:"ach-detail-desc"},sv={key:0,class:"ach-detail-meta"},nv={class:"ach-detail-meta-item"},ov={key:0,class:"ach-detail-meta-item"},lv={key:1,class:"ach-detail-progress"},iv={class:"ach-detail-progress-bar"},cv={class:"ach-detail-progress-text"},hv={__name:"AchievementsView",setup(t){const a=st(),e=pa(),n=c1("all"),o=c1(null),l=[{key:"all",label:"全部",icon:"grid"},{key:"checkin",label:"打卡",icon:"check-circle"},{key:"persistence",label:"坚持",icon:"flame"},{key:"growth",label:"成长",icon:"trending-up"},{key:"explore",label:"探索",icon:"compass"},{key:"data",label:"数据",icon:"bar-chart-2"}],i=Q(()=>{const w=a.state.achievements||[];return Aa.map(m=>{const _=w.find(o1=>o1.id===m.id);return _?{...m,..._,rarity:m.rarity,category:m.category,chain:m.chain,chainOrder:m.chainOrder,hidden:m.hidden,icon:m.icon,name:m.name,desc:m.desc}:{...m}})}),c=Q(()=>a.state.achievementScore||0),h=Q(()=>{const w=yc(c.value);return{...w,color:Z(w.title)}}),d=Q(()=>gc(c.value)),r=Q(()=>{if(!d.value)return 100;const w=h.value.minScore||0,m=d.value.minScore;return m<=w?100:Math.min(100,Math.round((c.value-w)/(m-w)*100))}),u=Q(()=>i.value.length),v=Q(()=>i.value.filter(w=>w.unlocked).length),x=Q(()=>u.value===0?0:Math.round(v.value/u.value*100)),O=Q(()=>{const w=["common","rare","epic","legendary"],m={common:"circle",rare:"star",epic:"gem",legendary:"crown"};return w.map(_=>{const o1=i.value.filter(C=>C.rarity===_);return{key:_,label:B1[_].label,icon:m[_],color:B1[_].color,glow:B1[_].glow,total:o1.length,unlocked:o1.filter(C=>C.unlocked).length}})}),z=Q(()=>n.value==="all"?i.value:i.value.filter(w=>w.category===n.value));function E(w){return i.value.filter(m=>m.category===w).length}function i1(w){return(B1[w]||B1.common).color}function K(w){return(B1[w]||B1.common).glow}function e1(w){return(B1[w]||B1.common).score}function A(w){return(B1[w]||B1.common).label}function q(w){return(Vd[w]||{label:w}).label}function Z(w){return{初出茅庐:"var(--color-text-secondary)",小有所成:"var(--state-success)",渐入佳境:"var(--color-primary)",独当一面:"#7C5BD9",登峰造极:"#D4A24C",传奇引航员:"#D4A24C"}[w]||"var(--color-primary)"}function s1(w){if(!w.progressText)return 0;const m=String(w.progressText).match(/^(\d+)\s*\/\s*(\d+)$/);if(!m)return 0;const _=parseInt(m[1],10),o1=parseInt(m[2],10);return o1>0?Math.round(_/o1*100):0}function N(w){return!w.unlocked||!w.unlockedAt?!1:Date.now()-w.unlockedAt<24*60*60*1e3}function S(w){if(!w)return"";const m=Date.now()-w,_=Math.floor(m/6e4),o1=Math.floor(m/36e5),C=Math.floor(m/864e5);if(_<1)return"刚刚";if(_<60)return`${_}分钟前`;if(o1<24)return`${o1}小时前`;if(C<30)return`${C}天前`;const F=new Date(w);return`${F.getMonth()+1}月${F.getDate()}日`}function U(w){e.light(),o.value=w}function T(w){e.select();const m=`我在 LifePilot 解锁了「${w.name}」成就（${A(w.rarity)}），+${e1(w.rarity)} 积分！`;navigator.share?navigator.share({title:"LifePilot 成就",text:m}).catch(()=>{}):navigator.clipboard?navigator.clipboard.writeText(m).then(()=>{a.toast("成就已复制到剪贴板","success")}).catch(()=>{a.toast("分享失败","error")}):a.toast("当前环境不支持分享","info")}function b(){e.select();const w=`我在 LifePilot 已解锁 ${v.value}/${u.value} 个成就，累计 ${c.value} 积分，称号「${h.value.title}」！`;navigator.share?navigator.share({title:"LifePilot 成就墙",text:w}).catch(()=>{}):navigator.clipboard?navigator.clipboard.writeText(w).then(()=>{a.toast("成就已复制到剪贴板","success")}).catch(()=>{a.toast("分享失败","error")}):a.toast("当前环境不支持分享","info")}function B(){a.goBack()}return ht(()=>{e.light()}),(w,m)=>(M(),f("div",cM,[s("header",hM,[s("button",{class:"ach-back-btn",onClick:B,"aria-label":"返回"},[...m[3]||(m[3]=[s("i",{"data-lucide":"chevron-left"},null,-1)])]),m[5]||(m[5]=s("h1",{class:"ach-header-title"},"成就墙",-1)),v.value>0?(M(),f("button",{key:0,class:"ach-share-btn",onClick:b,"aria-label":"分享"},[...m[4]||(m[4]=[s("i",{"data-lucide":"share-2"},null,-1)])])):W("",!0)]),s("main",rM,[s("section",{class:"ach-hero",style:f1({"--title-color":h.value.color})},[m[9]||(m[9]=s("div",{class:"ach-hero-glow"},null,-1)),s("div",dM,[s("div",pM,[s("i",{"data-lucide":h.value.icon},null,8,uM)]),s("div",MM,[m[6]||(m[6]=s("p",{class:"ach-title-label"},"当前称号",-1)),s("p",vM,H(h.value.title),1)])]),s("div",fM,[s("div",mM,[s("span",yM,[H1(ba,{value:c.value,duration:800},null,8,["value"])]),m[7]||(m[7]=s("span",{class:"ach-score-label"},"成就积分",-1))]),d.value?(M(),f("div",gM,[s("div",xM,[s("div",{class:"ach-next-fill",style:f1({width:r.value+"%"})},null,4)]),s("p",bM," 距「"+H(d.value.title)+"」还差 "+H(d.value.minScore-c.value)+" 分 ",1)])):(M(),f("div",kM,[...m[8]||(m[8]=[s("p",{class:"ach-next-text ach-next-max"},"已达最高称号",-1)])]))])],4),s("section",wM,[(M(!0),f(u1,null,g1(O.value,_=>(M(),f("div",{key:_.key,class:V1(["rarity-stat","rarity-"+_.key]),style:f1({"--r-color":_.color,"--r-glow":_.glow})},[s("div",AM,[s("i",{"data-lucide":_.icon},null,8,CM)]),s("div",HM,[s("span",_M,[J1(H(_.unlocked),1),s("span",SM,"/"+H(_.total),1)]),s("span",VM,H(_.label),1)])],6))),128))]),s("section",$M,[s("div",LM,[s("span",TM,"已解锁 "+H(v.value)+"/"+H(u.value),1),s("span",PM,H(x.value)+"%",1)]),s("div",DM,[s("div",{class:"ach-overall-fill",style:f1({width:x.value+"%"})},null,4)])]),s("section",OM,[(M(),f(u1,null,g1(l,_=>s("button",{key:_.key,class:"ach-tab","data-active":n.value===_.key,onClick:o1=>n.value=_.key},[s("i",{"data-lucide":_.icon},null,8,RM),s("span",null,H(_.label),1),_.key!=="all"?(M(),f("span",IM,H(E(_.key)),1)):W("",!0)],8,zM)),64))]),s("section",EM,[(M(!0),f(u1,null,g1(z.value,(_,o1)=>(M(),f("div",{key:_.id,class:V1(["ach-card",["rarity-"+_.rarity,{"is-locked":!_.unlocked,"is-hidden":_.hidden&&!_.unlocked,"is-newly":N(_)}]]),style:f1({"--r-color":i1(_.rarity),"--r-glow":K(_.rarity),"--stagger-idx":o1}),onClick:C=>U(_)},[m[13]||(m[13]=s("div",{class:"ach-card-rarity-bar"},null,-1)),s("div",FM,[_.unlocked?(M(),f("div",qM)):W("",!0),s("div",UM,[s("i",{"data-lucide":_.unlocked?_.icon:_.hidden?"help-circle":_.icon},null,8,NM)]),_.unlocked?(M(),f("span",ZM,[...m[10]||(m[10]=[s("i",{"data-lucide":"check"},null,-1)])])):W("",!0)]),s("div",jM,[s("p",WM,H(_.unlocked?_.name:_.hidden?"???":_.name),1),s("p",GM,H(_.hidden&&!_.unlocked?"隐藏成就，待你发现":_.desc),1)]),!_.unlocked&&_.progressText?(M(),f("div",KM,[s("div",XM,[s("div",{class:"ach-card-progress-fill",style:f1({width:s1(_)+"%"})},null,4)]),s("span",JM,H(_.progressText),1)])):W("",!0),_.unlocked&&_.unlockedAt?(M(),f("div",YM,[m[11]||(m[11]=s("i",{"data-lucide":"clock"},null,-1)),s("span",null,H(S(_.unlockedAt)),1)])):W("",!0),_.unlocked?(M(),f("div",{key:2,class:"ach-card-score",style:f1({color:i1(_.rarity)})},[m[12]||(m[12]=s("i",{"data-lucide":"star"},null,-1)),s("span",null,"+"+H(e1(_.rarity)),1)],4)):W("",!0)],14,BM))),128))]),m[14]||(m[14]=s("div",{class:"ach-footer-hint"},[s("i",{"data-lucide":"sparkles"}),s("span",null,"完成更多任务，解锁稀有成就")],-1))]),H1(Lt,{name:"fade"},{default:ft(()=>[o.value?(M(),f("div",{key:0,class:"celebration-overlay",onClick:m[2]||(m[2]=N1(_=>o.value=null,["self"]))},[s("div",{class:V1(["ach-detail-card","rarity-"+o.value.rarity]),style:f1({"--r-color":i1(o.value.rarity),"--r-glow":K(o.value.rarity)})},[s("button",{class:"ach-detail-close",onClick:m[0]||(m[0]=_=>o.value=null),"aria-label":"关闭"},[...m[15]||(m[15]=[s("i",{"data-lucide":"x"},null,-1)])]),s("div",{class:"ach-detail-rarity-tag",style:f1({background:i1(o.value.rarity)})},H(A(o.value.rarity))+" · "+H(q(o.value.category)),5),s("div",QM,[m[16]||(m[16]=s("div",{class:"ach-detail-ring"},null,-1)),s("div",{class:"ach-detail-icon",style:f1({background:o.value.unlocked?i1(o.value.rarity):"var(--color-neutral-300)"})},[s("i",{"data-lucide":o.value.unlocked?o.value.icon:o.value.hidden?"help-circle":o.value.icon},null,8,tv)],4)]),s("h2",av,H(o.value.unlocked?o.value.name:o.value.hidden?"神秘成就":o.value.name),1),s("p",ev,H(o.value.hidden&&!o.value.unlocked?"这是一枚隐藏成就，达成条件后会自动解锁":o.value.desc),1),o.value.unlocked?(M(),f("div",sv,[s("div",nv,[m[17]||(m[17]=s("i",{"data-lucide":"star"},null,-1)),s("span",null,"+"+H(e1(o.value.rarity))+" 积分",1)]),o.value.unlockedAt?(M(),f("div",ov,[m[18]||(m[18]=s("i",{"data-lucide":"clock"},null,-1)),s("span",null,H(S(o.value.unlockedAt))+"解锁",1)])):W("",!0)])):W("",!0),!o.value.unlocked&&o.value.progressText?(M(),f("div",lv,[s("div",iv,[s("div",{class:"ach-detail-progress-fill",style:f1({width:s1(o.value)+"%"})},null,4)]),s("span",cv,H(o.value.progressText),1)])):W("",!0),o.value.unlocked?(M(),f("button",{key:2,class:"ach-detail-share",onClick:m[1]||(m[1]=_=>T(o.value))},[...m[19]||(m[19]=[s("i",{"data-lucide":"share-2"},null,-1),s("span",null,"分享这个成就",-1)])])):W("",!0)],6)])):W("",!0)]),_:1})]))}},rv=Q1(hv,[["__scopeId","data-v-716e8f65"]]),dv={class:"report-page"},pv={class:"report-header"},uv=["disabled"],Mv=["data-lucide"],vv={id:"page-body",class:"report-body"},fv={key:0,class:"report-loading"},mv={key:1,class:"report-error"},yv={class:"error-msg"},gv={class:"report-hero"},xv={class:"hero-date"},bv={class:"report-stats"},kv={class:"stat-card"},wv={class:"stat-info"},Av={class:"stat-num"},Cv={class:"stat-card"},Hv={class:"stat-info"},_v={class:"stat-num"},Sv={class:"stat-card"},Vv={class:"stat-info"},$v={class:"stat-num"},Lv={key:0,class:"report-section"},Tv={class:"section-card"},Pv={class:"report-text"},Dv={key:1,class:"report-section"},Ov={class:"highlight-suggestion"},zv={key:0,class:"highlight-card"},Rv={class:"hs-content"},Iv={class:"hs-text"},Ev={key:1,class:"highlight-card"},Bv={class:"hs-content"},Fv={class:"hs-text"},qv={key:2,class:"report-section"},Uv={class:"encourage-card"},Nv={class:"report-text"},Zv={key:3,class:"report-section"},jv={class:"focus-card"},Wv={class:"report-text"},Gv={key:3,class:"report-empty"},Kv={__name:"WeeklyReportView",setup(t){const a=st(),e=ra(),n=pa(),o=c1(null),l=c1(!1),i=c1(""),c=Q(()=>{var v;if(!((v=o.value)!=null&&v.generatedAt))return"";const u=new Date(o.value.generatedAt);return`${u.getMonth()+1}月${u.getDate()}日`});async function h(){if(!l.value){if(!a.state.plans||a.state.plans.length===0){a.toast("还没有计划，无法生成周报","info");return}l.value=!0,i.value="",n.light();try{const u=await e.aiGenerateWeeklyReport(a.state);o.value=u,n.success(),a.state.ui||(a.state.ui={}),a.state.ui.lastWeeklyReport=u,a.persist()}catch(u){a.logError("weekly-report",u),i.value=u.message||"生成失败，请稍后重试",n.error()}finally{l.value=!1}}}function d(){a.goBack()}function r(){a.goTo("task")}return ht(()=>{var v,x;const u=(v=a.state.ui)==null?void 0:v.lastWeeklyReport;if(u){const O=Date.now()-6048e5;if(u.generatedAt&&u.generatedAt>O){o.value=u;return}}((x=a.state.plans)==null?void 0:x.length)>0&&h()}),(u,v)=>(M(),f("div",dv,[s("header",pv,[s("button",{class:"icon-btn",onClick:d,"aria-label":"返回"},[...v[0]||(v[0]=[s("i",{"data-lucide":"chevron-left"},null,-1)])]),v[1]||(v[1]=s("h1",{class:"header-title"},"本周周报",-1)),s("button",{class:"icon-btn",onClick:h,disabled:l.value,"aria-label":"刷新"},[s("i",{"data-lucide":l.value?"loader":"refresh-cw"},null,8,Mv)],8,uv)]),s("main",vv,[l.value&&!o.value?(M(),f("div",fv,[...v[2]||(v[2]=[s("div",{class:"loading-ring"},[s("i",{"data-lucide":"loader"})],-1),s("p",{class:"loading-text"},"AI 正在分析本周数据...",-1),s("p",{class:"loading-sub"},"生成个性化周报需要几秒钟",-1)])])):i.value&&!o.value?(M(),f("div",mv,[v[4]||(v[4]=s("div",{class:"error-icon-wrap"},[s("i",{"data-lucide":"alert-circle"})],-1)),v[5]||(v[5]=s("p",{class:"error-title"},"周报生成失败",-1)),s("p",yv,H(i.value),1),s("button",{class:"error-retry-btn",onClick:h},[...v[3]||(v[3]=[s("i",{"data-lucide":"rotate-ccw"},null,-1),s("span",null,"重试",-1)])])])):o.value?(M(),f(u1,{key:2},[s("section",gv,[v[6]||(v[6]=s("div",{class:"hero-aura"},null,-1)),v[7]||(v[7]=s("div",{class:"hero-icon-wrap"},[s("i",{"data-lucide":"sparkles"})],-1)),v[8]||(v[8]=s("p",{class:"hero-label"},"AI 周报",-1)),s("p",xv,H(c.value),1)]),s("section",bv,[s("div",kv,[v[10]||(v[10]=s("div",{class:"stat-icon stat-icon--done"},[s("i",{"data-lucide":"check-circle-2"})],-1)),s("div",wv,[s("span",Av,H(o.value.weekDoneCount||0),1),v[9]||(v[9]=s("span",{class:"stat-label"},"本周完成",-1))])]),s("div",Cv,[v[12]||(v[12]=s("div",{class:"stat-icon stat-icon--streak"},[s("i",{"data-lucide":"flame"})],-1)),s("div",Hv,[s("span",_v,H(o.value.streak||0),1),v[11]||(v[11]=s("span",{class:"stat-label"},"连续打卡",-1))])]),s("div",Sv,[v[14]||(v[14]=s("div",{class:"stat-icon stat-icon--reflection"},[s("i",{"data-lucide":"book-open"})],-1)),s("div",Vv,[s("span",$v,H(o.value.weekReflectionCount||0),1),v[13]||(v[13]=s("span",{class:"stat-label"},"本周反思",-1))])])]),o.value.summary?(M(),f("section",Lv,[v[15]||(v[15]=s("div",{class:"section-header"},[s("i",{"data-lucide":"message-square"}),s("h2",{class:"section-title"},"本周总结")],-1)),s("div",Tv,[s("p",Pv,H(o.value.summary),1)])])):W("",!0),o.value.stats?(M(),f("section",Dv,[s("div",Ov,[o.value.stats.highlight?(M(),f("div",zv,[v[17]||(v[17]=s("div",{class:"hs-icon hs-icon--highlight"},[s("i",{"data-lucide":"star"})],-1)),s("div",Rv,[v[16]||(v[16]=s("p",{class:"hs-label"},"本周亮点",-1)),s("p",Iv,H(o.value.stats.highlight),1)])])):W("",!0),o.value.stats.suggestion?(M(),f("div",Ev,[v[19]||(v[19]=s("div",{class:"hs-icon hs-icon--suggestion"},[s("i",{"data-lucide":"lightbulb"})],-1)),s("div",Bv,[v[18]||(v[18]=s("p",{class:"hs-label"},"改进建议",-1)),s("p",Fv,H(o.value.stats.suggestion),1)])])):W("",!0)])])):W("",!0),o.value.encouragement?(M(),f("section",qv,[v[20]||(v[20]=s("div",{class:"section-header"},[s("i",{"data-lucide":"heart"}),s("h2",{class:"section-title"},"下周鼓励")],-1)),s("div",Uv,[s("p",Nv,H(o.value.encouragement),1)])])):W("",!0),o.value.nextFocus?(M(),f("section",Zv,[v[22]||(v[22]=s("div",{class:"section-header"},[s("i",{"data-lucide":"compass"}),s("h2",{class:"section-title"},"下周关注")],-1)),s("div",jv,[v[21]||(v[21]=s("div",{class:"focus-icon"},[s("i",{"data-lucide":"target"})],-1)),s("p",Wv,H(o.value.nextFocus),1)])])):W("",!0),s("div",{class:"report-actions"},[s("button",{class:"report-action-btn",onClick:r},[...v[23]||(v[23]=[s("i",{"data-lucide":"check-square"},null,-1),s("span",null,"去完成今日任务",-1)])])])],64)):(M(),f("div",Gv,[v[25]||(v[25]=s("div",{class:"empty-icon-wrap"},[s("i",{"data-lucide":"file-text"})],-1)),v[26]||(v[26]=s("p",{class:"empty-title"},"还没有周报",-1)),v[27]||(v[27]=s("p",{class:"empty-desc"},"坚持几天后，AI 会为你生成本周总结",-1)),s("button",{class:"empty-cta",onClick:h},[...v[24]||(v[24]=[s("i",{"data-lucide":"sparkles"},null,-1),s("span",null,"生成本周周报",-1)])])]))])]))}},Xv=Q1(Kv,[["__scopeId","data-v-82ae9356"]]),Jv={key:0,class:"ach-particles"},Yv={class:"ach-rarity-text"},Qv={class:"ach-badge-wrap"},tf=["data-lucide"],af={key:0,class:"ach-shine"},ef={class:"ach-info"},sf={class:"ach-name"},nf={class:"ach-desc"},of={key:0,class:"ach-queue-hint"},De=20,lf={__name:"AchievementUnlockOverlay",props:{visible:{type:Boolean,default:!1},queue:{type:Array,default:()=>[]}},emits:["dismiss"],setup(t,{emit:a}){const e=t,n=a,o=Q(()=>e.queue[0]||null),l=Q(()=>o.value&&B1[o.value.rarity]||B1.common),i=c1(!1),c=c1(!1),h=c1(!1);let d=[];function r(){d.forEach(clearTimeout),d=[]}function u(){r(),i.value=!1,c.value=!1,h.value=!1,d.push(setTimeout(()=>{c.value=!0},100)),d.push(setTimeout(()=>{i.value=!0},300)),d.push(setTimeout(()=>{h.value=!0},800))}function v(){r(),n("dismiss")}function x(O){const z=["#C4652A","#E08A4A","#D4A24C","#7C5BD9","#5A8F5C"],E=z[O%z.length],i1=O/De*Math.PI*2,K=100+Math.random()*80,e1=Math.cos(i1)*K,A=Math.sin(i1)*K,q=Math.random()*.3,Z=1.2+Math.random()*.8,s1=4+Math.random()*6;return{background:E,width:s1+"px",height:s1+"px",animationDelay:q+"s",animationDuration:Z+"s","--tx":e1+"px","--ty":A+"px"}}return K1(()=>e.visible,O=>{O&&u()}),K1(()=>e.queue[0],O=>{O&&e.visible&&u()}),kt(()=>r()),(O,z)=>(M(),Nt(Lt,{name:"ach-unlock"},{default:ft(()=>[t.visible&&o.value?(M(),f("div",{key:0,class:"ach-overlay",onClick:v},[s("div",{class:"ach-bg-glow",style:f1({"--glow-color":l.value.glow})},null,4),c.value?(M(),f("div",Jv,[(M(),f(u1,null,g1(De,E=>s("span",{key:E,class:"ach-particle",style:f1(x(E))},null,4)),64))])):W("",!0),s("div",{class:V1(["ach-card",["rarity-"+o.value.rarity,{"is-revealed":i.value}]])},[s("div",{class:"ach-rarity-banner",style:f1({"--rarity-color":l.value.color})},[s("span",Yv,H(l.value.label)+"成就",1)],4),s("div",Qv,[s("div",{class:"ach-badge-ring",style:f1({"--ring-color":l.value.color,"--ring-glow":l.value.glow})},null,4),s("div",{class:"ach-badge",style:f1({background:l.value.color})},[s("i",{"data-lucide":o.value.icon},null,8,tf)],4),h.value?(M(),f("div",af)):W("",!0)]),s("div",ef,[z[0]||(z[0]=s("p",{class:"ach-label"},"成就解锁",-1)),s("h2",sf,H(o.value.name),1),s("p",nf,H(o.value.desc),1)]),s("div",{class:"ach-score-reward",style:f1({"--rarity-color":l.value.color})},[z[1]||(z[1]=s("i",{"data-lucide":"star"},null,-1)),s("span",null,"+"+H(l.value.score)+" 积分",1)],4),t.queue.length>1?(M(),f("div",of," 还有 "+H(t.queue.length-1)+" 个成就待展示 ",1)):W("",!0),z[2]||(z[2]=s("p",{class:"ach-tap-hint"},"点击任意位置继续",-1))],2)])):W("",!0)]),_:1}))}},cf=Q1(lf,[["__scopeId","data-v-02191fd9"]]),hf=["data-theme","data-font-size"],rf={key:0,class:"offline-banner",role:"status","aria-live":"polite"},df={key:1,class:"tab-bar",role:"tablist","aria-label":"Main navigation"},pf=["data-tab-key","data-active","aria-selected","onClick"],uf=["innerHTML"],Mf={class:"tab-label"},vf={class:"toast-container"},ff=["data-type"],mf={key:0,"data-lucide":"check-circle-2",class:"toast-icon"},yf={key:1,"data-lucide":"alert-circle",class:"toast-icon"},gf={key:2,"data-lucide":"info",class:"toast-icon"},xf={class:"toast-text"},bf={__name:"App",setup(t){const a=st(),e=D0(),n=T2(),{isOnline:o}=Td();K1(o,d=>{d?a.toast("网络已恢复","success"):a.toast("网络已断开，部分功能不可用","error")});const l=[{key:"home",label:"首页",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'},{key:"plan",label:"规划",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'},{key:"task",label:"任务",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>'},{key:"profile",label:"我的",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'}],i={home:Le,plan:Lp,task:K6,profile:O7,chat:k9,onboarding:q9,"notif-settings":iM,achievements:rv,"weekly-report":Xv},c=["chat","onboarding","notif-settings","achievements","weekly-report"],h=Q(()=>i[a.currentScreen]||Le);return K1(()=>a.currentScreen,d=>{if(!a.state.onboarded&&!c.includes(d)){a.currentScreen="onboarding";return}xt(()=>{const r=document.querySelector(".app-shell > main#page-body, .chat-body, .onboarding-shell, .settings-page > .settings-body");r&&(r.scrollTop=0)})},{immediate:!0}),ht(()=>{var d,r;!a.state.onboarded&&a.currentScreen!=="onboarding"&&(a.currentScreen="onboarding"),n.advanceAllPlans(),n.checkStreakReset(),(d=a.state.notifications)!=null&&d.enabled&&((r=a.state.notifications)==null?void 0:r.permission)==="granted"&&e.startScheduler()}),(d,r)=>(M(),f("div",{class:V1(["app-shell",{"has-input-bar":p1(a).currentScreen==="chat"}]),"data-theme":p1(a).state.ui.dark?"dark":"light","data-font-size":p1(a).state.ui.fontSize||"standard"},[p1(o)?W("",!0):(M(),f("div",rf," 当前处于离线模式 ")),H1(Lt,{name:"page",mode:"out-in"},{default:ft(()=>[(M(),Nt(Fh(h.value),{key:p1(a).currentScreen}))]),_:1}),p1(a).state.onboarded&&!c.includes(p1(a).currentScreen)?(M(),f("nav",df,[(M(),f(u1,null,g1(l,u=>s("button",{key:u.key,class:"tab-item","data-tab-key":u.key,"data-active":p1(a).currentScreen===u.key,"aria-selected":p1(a).currentScreen===u.key,onClick:v=>p1(a).goTo(u.key),role:"tab"},[s("span",{class:"tab-icon","aria-hidden":"true",innerHTML:u.icon},null,8,uf),s("span",Mf,H(u.label),1)],8,pf)),64))])):W("",!0),s("div",vf,[H1(ad,{name:"toast"},{default:ft(()=>[(M(!0),f(u1,null,g1(p1(a).toasts,u=>(M(),f("div",{key:u.id,class:"toast","data-type":u.type||"default"},[u.type==="success"?(M(),f("i",mf)):u.type==="error"?(M(),f("i",yf)):u.type==="info"?(M(),f("i",gf)):W("",!0),s("span",xf,H(u.text),1)],8,ff))),128))]),_:1})]),H1(cf,{visible:p1(a).showAchievementOverlay,queue:p1(a).achievementQueue,onDismiss:p1(a).dismissAchievement},null,8,["visible","queue","onDismiss"])],10,hf))}},kf=Q1(bf,[["__scopeId","data-v-ffdb6035"]]);/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _c={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sc=([t,a,e])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",t);return Object.keys(a).forEach(o=>{n.setAttribute(o,String(a[o]))}),e!=null&&e.length&&e.forEach(o=>{const l=Sc(o);n.appendChild(l)}),n},wf=(t,a={})=>{const e="svg",n={..._c,...a};return Sc([e,n,t])};/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Af=t=>{for(const a in t)if(a.startsWith("aria-")||a==="role"||a==="title")return!0;return!1};/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cf=(...t)=>t.filter((a,e,n)=>!!a&&a.trim()!==""&&n.indexOf(a)===e).join(" ").trim();/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hf=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,e,n)=>n?n.toUpperCase():e.toLowerCase());/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _f=t=>{const a=Hf(t);return a.charAt(0).toUpperCase()+a.slice(1)};/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sf=t=>Array.from(t.attributes).reduce((a,e)=>(a[e.name]=e.value,a),{}),Oe=t=>typeof t=="string"?t:!t||!t.class?"":t.class&&typeof t.class=="string"?t.class.split(" "):t.class&&Array.isArray(t.class)?t.class:"",ze=(t,{nameAttr:a,icons:e,attrs:n})=>{var O;const o=t.getAttribute(a);if(o==null)return;const l=_f(o),i=e[l];if(!i)return console.warn(`${t.outerHTML} icon name was not found in the provided icons object.`);const c=Sf(t),h=Af(c)?{}:{"aria-hidden":"true"},d={..._c,"data-lucide":o,...h,...n,...c},r=Oe(c),u=Oe(n),v=Cf("lucide",`lucide-${o}`,...r,...u);v&&Object.assign(d,{class:v});const x=wf(i,d);return(O=t.parentNode)==null?void 0:O.replaceChild(x,t)};/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vf=[["path",{d:"m14 12 4 4 4-4"}],["path",{d:"M18 16V7"}],["path",{d:"m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16"}],["path",{d:"M3.304 13h6.392"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $f=[["path",{d:"m14 11 4-4 4 4"}],["path",{d:"M18 16V7"}],["path",{d:"m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16"}],["path",{d:"M3.304 13h6.392"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lf=[["path",{d:"m15 16 2.536-7.328a1.02 1.02 1 0 1 1.928 0L22 16"}],["path",{d:"M15.697 14h5.606"}],["path",{d:"m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16"}],["path",{d:"M3.304 13h6.392"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tf=[["circle",{cx:"16",cy:"4",r:"1"}],["path",{d:"m18 19 1-7-6 1"}],["path",{d:"m5 8 3-3 5.5 3-2.36 3.5"}],["path",{d:"M4.24 14.5a5 5 0 0 0 6.88 6"}],["path",{d:"M13.76 17.5a5 5 0 0 0-6.88-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pf=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Df=[["path",{d:"M10 13H6"}],["path",{d:"M10 15v-4a2 2 0 0 0-4 0v4"}],["path",{d:"M14 14.5a.5.5 0 0 0 .5.5h1a2.5 2.5 0 0 0 2.5-2.5v-1A2.5 2.5 0 0 0 15.5 9h-1a.5.5 0 0 0-.5.5z"}],["rect",{x:"2",y:"5",width:"20",height:"14",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Of=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zf=[["path",{d:"M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1"}],["path",{d:"m12 15 5 6H7Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Re=[["circle",{cx:"12",cy:"13",r:"8"}],["path",{d:"M5 3 2 6"}],["path",{d:"m22 6-3-3"}],["path",{d:"M6.38 18.7 4 21"}],["path",{d:"M17.64 18.67 20 21"}],["path",{d:"m9 13 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=[["circle",{cx:"12",cy:"13",r:"8"}],["path",{d:"M5 3 2 6"}],["path",{d:"m22 6-3-3"}],["path",{d:"M6.38 18.7 4 21"}],["path",{d:"M17.64 18.67 20 21"}],["path",{d:"M9 13h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rf=[["path",{d:"M6.87 6.87a8 8 0 1 0 11.26 11.26"}],["path",{d:"M19.9 14.25a8 8 0 0 0-9.15-9.15"}],["path",{d:"m22 6-3-3"}],["path",{d:"M6.26 18.67 4 21"}],["path",{d:"m2 2 20 20"}],["path",{d:"M4 4 2 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee=[["circle",{cx:"12",cy:"13",r:"8"}],["path",{d:"M5 3 2 6"}],["path",{d:"m22 6-3-3"}],["path",{d:"M6.38 18.7 4 21"}],["path",{d:"M17.64 18.67 20 21"}],["path",{d:"M12 10v6"}],["path",{d:"M9 13h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const If=[["circle",{cx:"12",cy:"13",r:"8"}],["path",{d:"M12 9v4l2 2"}],["path",{d:"M5 3 2 6"}],["path",{d:"m22 6-3-3"}],["path",{d:"M6.38 18.7 4 21"}],["path",{d:"M17.64 18.67 20 21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ef=[["path",{d:"M11 21c0-2.5 2-2.5 2-5"}],["path",{d:"M16 21c0-2.5 2-2.5 2-5"}],["path",{d:"m19 8-.8 3a1.25 1.25 0 0 1-1.2 1H7a1.25 1.25 0 0 1-1.2-1L5 8"}],["path",{d:"M21 3a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a1 1 0 0 1 1-1z"}],["path",{d:"M6 21c0-2.5 2-2.5 2-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bf=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["polyline",{points:"11 3 11 11 14 8 17 11 17 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ff=[["path",{d:"M2 12h20"}],["path",{d:"M10 16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4"}],["path",{d:"M10 8V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4"}],["path",{d:"M20 16v1a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1"}],["path",{d:"M14 8V7c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2v1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qf=[["path",{d:"M12 2v20"}],["path",{d:"M8 10H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h4"}],["path",{d:"M16 10h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4"}],["path",{d:"M8 20H7a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h1"}],["path",{d:"M16 14h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uf=[["rect",{width:"6",height:"16",x:"4",y:"2",rx:"2"}],["rect",{width:"6",height:"9",x:"14",y:"9",rx:"2"}],["path",{d:"M22 22H2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nf=[["rect",{width:"16",height:"6",x:"2",y:"4",rx:"2"}],["rect",{width:"9",height:"6",x:"9",y:"14",rx:"2"}],["path",{d:"M22 22V2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zf=[["rect",{width:"6",height:"14",x:"4",y:"5",rx:"2"}],["rect",{width:"6",height:"10",x:"14",y:"7",rx:"2"}],["path",{d:"M17 22v-5"}],["path",{d:"M17 7V2"}],["path",{d:"M7 22v-3"}],["path",{d:"M7 5V2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jf=[["rect",{width:"6",height:"14",x:"4",y:"5",rx:"2"}],["rect",{width:"6",height:"10",x:"14",y:"7",rx:"2"}],["path",{d:"M10 2v20"}],["path",{d:"M20 2v20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wf=[["rect",{width:"6",height:"14",x:"4",y:"5",rx:"2"}],["rect",{width:"6",height:"10",x:"14",y:"7",rx:"2"}],["path",{d:"M4 2v20"}],["path",{d:"M14 2v20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gf=[["rect",{width:"6",height:"14",x:"2",y:"5",rx:"2"}],["rect",{width:"6",height:"10",x:"16",y:"7",rx:"2"}],["path",{d:"M12 2v20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kf=[["rect",{width:"6",height:"14",x:"2",y:"5",rx:"2"}],["rect",{width:"6",height:"10",x:"12",y:"7",rx:"2"}],["path",{d:"M22 2v20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xf=[["rect",{width:"6",height:"14",x:"6",y:"5",rx:"2"}],["rect",{width:"6",height:"10",x:"16",y:"7",rx:"2"}],["path",{d:"M2 2v20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jf=[["rect",{width:"6",height:"10",x:"9",y:"7",rx:"2"}],["path",{d:"M4 22V2"}],["path",{d:"M20 22V2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yf=[["rect",{width:"6",height:"14",x:"3",y:"5",rx:"2"}],["rect",{width:"6",height:"10",x:"15",y:"7",rx:"2"}],["path",{d:"M3 2v20"}],["path",{d:"M21 2v20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qf=[["rect",{width:"6",height:"16",x:"4",y:"6",rx:"2"}],["rect",{width:"6",height:"9",x:"14",y:"6",rx:"2"}],["path",{d:"M22 2H2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tm=[["rect",{width:"9",height:"6",x:"6",y:"14",rx:"2"}],["rect",{width:"16",height:"6",x:"6",y:"4",rx:"2"}],["path",{d:"M2 2v20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const am=[["path",{d:"M22 17h-3"}],["path",{d:"M22 7h-5"}],["path",{d:"M5 17H2"}],["path",{d:"M7 7H2"}],["rect",{x:"5",y:"14",width:"14",height:"6",rx:"2"}],["rect",{x:"7",y:"4",width:"10",height:"6",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const em=[["rect",{width:"14",height:"6",x:"5",y:"14",rx:"2"}],["rect",{width:"10",height:"6",x:"7",y:"4",rx:"2"}],["path",{d:"M2 20h20"}],["path",{d:"M2 10h20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sm=[["rect",{width:"14",height:"6",x:"5",y:"14",rx:"2"}],["rect",{width:"10",height:"6",x:"7",y:"4",rx:"2"}],["path",{d:"M2 14h20"}],["path",{d:"M2 4h20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nm=[["rect",{width:"14",height:"6",x:"5",y:"16",rx:"2"}],["rect",{width:"10",height:"6",x:"7",y:"2",rx:"2"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const om=[["rect",{width:"14",height:"6",x:"5",y:"12",rx:"2"}],["rect",{width:"10",height:"6",x:"7",y:"2",rx:"2"}],["path",{d:"M2 22h20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lm=[["rect",{width:"14",height:"6",x:"5",y:"16",rx:"2"}],["rect",{width:"10",height:"6",x:"7",y:"6",rx:"2"}],["path",{d:"M2 2h20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const im=[["rect",{width:"10",height:"6",x:"7",y:"9",rx:"2"}],["path",{d:"M22 20H2"}],["path",{d:"M22 4H2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cm=[["rect",{width:"14",height:"6",x:"5",y:"15",rx:"2"}],["rect",{width:"10",height:"6",x:"7",y:"3",rx:"2"}],["path",{d:"M2 21h20"}],["path",{d:"M2 3h20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hm=[["path",{d:"M16 12h3"}],["path",{d:"M17.5 12a8 8 0 0 1-8 8A4.5 4.5 0 0 1 5 15.5c0-6 8-4 8-8.5a3 3 0 1 0-6 0c0 3 2.5 8.5 12 13"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rm=[["path",{d:"M10 10H6"}],["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14"}],["path",{d:"M8 8v4"}],["path",{d:"M9 18h6"}],["circle",{cx:"17",cy:"18",r:"2"}],["circle",{cx:"7",cy:"18",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dm=[["path",{d:"M10 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5"}],["path",{d:"M22 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pm=[["path",{d:"M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8"}],["path",{d:"M10 5H8a2 2 0 0 0 0 4h.68"}],["path",{d:"M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8"}],["path",{d:"M14 5h2a2 2 0 0 1 0 4h-.68"}],["path",{d:"M18 22H6"}],["path",{d:"M9 2h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const um=[["path",{d:"M12 6v16"}],["path",{d:"m19 13 2-1a9 9 0 0 1-18 0l2 1"}],["path",{d:"M9 11h6"}],["circle",{cx:"12",cy:"4",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mm=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 15h8"}],["path",{d:"M8 9h2"}],["path",{d:"M14 9h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vm=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M16 16s-1.5-2-4-2-4 2-4 2"}],["path",{d:"M7.5 8 10 9"}],["path",{d:"m14 9 2.5-1"}],["path",{d:"M9 10h.01"}],["path",{d:"M15 10h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fm=[["path",{d:"M2 12 7 2"}],["path",{d:"m7 12 5-10"}],["path",{d:"m12 12 5-10"}],["path",{d:"m17 12 5-10"}],["path",{d:"M4.5 7h15"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mm=[["path",{d:"M7 10H6a4 4 0 0 1-4-4 1 1 0 0 1 1-1h4"}],["path",{d:"M7 5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1 7 7 0 0 1-7 7H8a1 1 0 0 1-1-1z"}],["path",{d:"M9 12v5"}],["path",{d:"M15 12v5"}],["path",{d:"M5 20a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3 1 1 0 0 1-1 1H6a1 1 0 0 1-1-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ym=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gm=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M6 8h.01"}],["path",{d:"M10 8h.01"}],["path",{d:"M14 8h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xm=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bm=[["path",{d:"M12 6.528V3a1 1 0 0 1 1-1h0"}],["path",{d:"M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const km=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h2"}],["path",{d:"M20 8v11a2 2 0 0 1-2 2h-2"}],["path",{d:"m9 15 3-3 3 3"}],["path",{d:"M12 12v9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wm=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"m9.5 17 5-5"}],["path",{d:"m9.5 12 5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Am=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"M10 12h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cm=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hm=[["path",{d:"M14 8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-6.939 6.939a1.207 1.207 0 0 1-1.708 0l-6.94-6.94a.707.707 0 0 1 .5-1.206H8a1 1 0 0 0 1-1V9a1 1 0 0 1 1-1z"}],["path",{d:"M9 4h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _m=[["path",{d:"M13 9a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707l6.94 6.94a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h2a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z"}],["path",{d:"M20 9v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sm=[["path",{d:"M9 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-7.086 7.086a1 1 0 0 1-1.414 0l-7.086-7.086a.707.707 0 0 1 .5-1.207H8a1 1 0 0 0 1-1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vm=[["path",{d:"M10.793 19.793a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-6a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $m=[["path",{d:"M11 9a1 1 0 0 0 1-1V4.707a.707.707 0 0 1 1.207-.5l6.94 6.94a1.207 1.207 0 0 1 0 1.707l-6.94 6.94a.707.707 0 0 1-1.207-.5V16a1 1 0 0 0-1-1H9a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M4 9v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lm=[["path",{d:"M13.207 19.793a.707.707 0 0 1-1.207-.5V16a1 1 0 0 0-1-1H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1V4.707a.707.707 0 0 1 1.207-.5l6.94 6.94a1.207 1.207 0 0 1 0 1.707z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tm=[["path",{d:"M14 16a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-6.939-6.939a1.207 1.207 0 0 0-1.708 0l-6.94 6.94a.707.707 0 0 0 .5 1.206H8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1z"}],["path",{d:"M9 20h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pm=[["path",{d:"M9 19a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-6a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-7.086-7.086a1 1 0 0 0-1.414 0l-7.086 7.086a.707.707 0 0 0 .5 1.207H8a1 1 0 0 1 1 1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dm=[["path",{d:"m3 16 4 4 4-4"}],["path",{d:"M7 20V4"}],["rect",{x:"15",y:"4",width:"4",height:"6",ry:"2"}],["path",{d:"M17 20v-6h-2"}],["path",{d:"M15 20h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Om=[["path",{d:"m3 16 4 4 4-4"}],["path",{d:"M7 20V4"}],["path",{d:"M17 10V4h-2"}],["path",{d:"M15 10h4"}],["rect",{x:"15",y:"14",width:"4",height:"6",ry:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Be=[["path",{d:"m3 16 4 4 4-4"}],["path",{d:"M7 20V4"}],["path",{d:"M20 8h-5"}],["path",{d:"M15 10V6.5a2.5 2.5 0 0 1 5 0V10"}],["path",{d:"M15 14h5l-5 6h5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zm=[["path",{d:"M19 3H5"}],["path",{d:"M12 21V7"}],["path",{d:"m6 15 6 6 6-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rm=[["path",{d:"M17 7 7 17"}],["path",{d:"M17 17H7V7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Im=[["path",{d:"m3 16 4 4 4-4"}],["path",{d:"M7 20V4"}],["path",{d:"M11 4h4"}],["path",{d:"M11 8h7"}],["path",{d:"M11 12h10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=[["path",{d:"m7 7 10 10"}],["path",{d:"M17 7v10H7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bm=[["path",{d:"M12 2v14"}],["path",{d:"m19 9-7 7-7-7"}],["circle",{cx:"12",cy:"21",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fm=[["path",{d:"M12 17V3"}],["path",{d:"m6 11 6 6 6-6"}],["path",{d:"M19 21H5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qm=[["path",{d:"m3 16 4 4 4-4"}],["path",{d:"M7 20V4"}],["path",{d:"m21 8-4-4-4 4"}],["path",{d:"M17 4v16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fe=[["path",{d:"m3 16 4 4 4-4"}],["path",{d:"M7 20V4"}],["path",{d:"M11 4h10"}],["path",{d:"M11 8h7"}],["path",{d:"M11 12h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qe=[["path",{d:"m3 16 4 4 4-4"}],["path",{d:"M7 4v16"}],["path",{d:"M15 4h5l-5 6h5"}],["path",{d:"M15 20v-3.5a2.5 2.5 0 0 1 5 0V20"}],["path",{d:"M20 18h-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Um=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nm=[["path",{d:"M8 3 4 7l4 4"}],["path",{d:"M4 7h16"}],["path",{d:"m16 21 4-4-4-4"}],["path",{d:"M20 17H4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zm=[["path",{d:"m9 6-6 6 6 6"}],["path",{d:"M3 12h14"}],["path",{d:"M21 19V5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jm=[["path",{d:"M3 19V5"}],["path",{d:"m13 6-6 6 6 6"}],["path",{d:"M7 12h14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wm=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gm=[["path",{d:"M3 5v14"}],["path",{d:"M21 12H7"}],["path",{d:"m15 18 6-6-6-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Km=[["path",{d:"m16 3 4 4-4 4"}],["path",{d:"M20 7H4"}],["path",{d:"m8 21-4-4 4-4"}],["path",{d:"M4 17h16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xm=[["path",{d:"M17 12H3"}],["path",{d:"m11 18 6-6-6-6"}],["path",{d:"M21 5v14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jm=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ym=[["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}],["rect",{x:"15",y:"4",width:"4",height:"6",ry:"2"}],["path",{d:"M17 20v-6h-2"}],["path",{d:"M15 20h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qm=[["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}],["path",{d:"M17 10V4h-2"}],["path",{d:"M15 10h4"}],["rect",{x:"15",y:"14",width:"4",height:"6",ry:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ue=[["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}],["path",{d:"M20 8h-5"}],["path",{d:"M15 10V6.5a2.5 2.5 0 0 1 5 0V10"}],["path",{d:"M15 14h5l-5 6h5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=[["path",{d:"m21 16-4 4-4-4"}],["path",{d:"M17 20V4"}],["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=[["path",{d:"m5 9 7-7 7 7"}],["path",{d:"M12 16V2"}],["circle",{cx:"12",cy:"21",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=[["path",{d:"m18 9-6-6-6 6"}],["path",{d:"M12 3v14"}],["path",{d:"M5 21h14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=[["path",{d:"M7 17V7h10"}],["path",{d:"M17 17 7 7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ne=[["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}],["path",{d:"M11 12h4"}],["path",{d:"M11 16h7"}],["path",{d:"M11 20h10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=[["path",{d:"M5 3h14"}],["path",{d:"m18 13-6-6-6 6"}],["path",{d:"M12 7v14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=[["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}],["path",{d:"M11 12h10"}],["path",{d:"M11 16h7"}],["path",{d:"M11 20h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ze=[["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}],["path",{d:"M15 4h5l-5 6h5"}],["path",{d:"M15 20v-3.5a2.5 2.5 0 0 1 5 0V20"}],["path",{d:"M20 18h-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=[["path",{d:"m4 6 3-3 3 3"}],["path",{d:"M7 17V3"}],["path",{d:"m14 6 3-3 3 3"}],["path",{d:"M17 17V3"}],["path",{d:"M4 21h16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=[["path",{d:"M12 6v12"}],["path",{d:"M17.196 9 6.804 15"}],["path",{d:"m6.804 9 10.392 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ry=[["path",{d:"M12.983 21.186a1 1 0 0 1-1.966 0 10 10 0 0 0-8.203-8.203 1 1 0 0 1 0-1.966 10 10 0 0 0 8.203-8.203 1 1 0 0 1 1.966 0 10 10 0 0 0 8.203 8.203 1 1 0 0 1 0 1.966 10 10 0 0 0-8.203 8.203"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=[["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"}],["path",{d:"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const py=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const My=[["path",{d:"M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vy=[["path",{d:"m14 12-8.381 8.38a1 1 0 0 1-3.001-3L11 9"}],["path",{d:"M15 15.5a.5.5 0 0 0 .5.5A6.5 6.5 0 0 0 22 9.5a.5.5 0 0 0-.5-.5h-1.672a2 2 0 0 1-1.414-.586l-5.062-5.062a1.205 1.205 0 0 0-1.704 0L9.352 5.648a1.205 1.205 0 0 0 0 1.704l5.062 5.062A2 2 0 0 1 15 13.828z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"}],["circle",{cx:"12",cy:"8",r:"6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je=[["path",{d:"M13.5 10.5 15 9"}],["path",{d:"M4 4v15a1 1 0 0 0 1 1h15"}],["path",{d:"M4.293 19.707 6 18"}],["path",{d:"m9 15 1.5-1.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const my=[["path",{d:"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"}],["path",{d:"M15 12h.01"}],["path",{d:"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"}],["path",{d:"M9 12h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yy=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gy=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xy=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M12 7v10"}],["path",{d:"M15.4 10a4 4 0 1 0 0 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const by=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"}],["path",{d:"M12 18V6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ky=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M7 12h5"}],["path",{d:"M15 9.4a4 4 0 1 0 0 5.2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const We=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wy=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M8 8h8"}],["path",{d:"M8 12h8"}],["path",{d:"m13 17-5-1h1a4 4 0 0 0 0-8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ay=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["line",{x1:"12",x2:"12",y1:"16",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"8",y2:"8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cy=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"m9 8 3 3v7"}],["path",{d:"m12 11 3-3"}],["path",{d:"M9 12h6"}],["path",{d:"M9 16h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hy=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _y=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"m15 9-6 6"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 15h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sy=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["line",{x1:"12",x2:"12",y1:"8",y2:"16"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vy=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M8 12h4"}],["path",{d:"M10 16V9.5a2.5 2.5 0 0 1 5 0"}],["path",{d:"M8 16h7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ge=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["line",{x1:"12",x2:"12.01",y1:"17",y2:"17"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M9 16h5"}],["path",{d:"M9 12h5a2 2 0 1 0 0-4h-3v9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M11 17V8h4"}],["path",{d:"M11 12h3"}],["path",{d:"M9 16h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ty=[["path",{d:"M11 7v10a5 5 0 0 0 5-5"}],["path",{d:"m15 8-6 3"}],["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["line",{x1:"15",x2:"9",y1:"9",y2:"15"}],["line",{x1:"9",x2:"15",y1:"9",y2:"15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dy=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oy=[["path",{d:"M22 18H6a2 2 0 0 1-2-2V7a2 2 0 0 0-2-2"}],["path",{d:"M17 14V4a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2v10"}],["rect",{width:"13",height:"8",x:"8",y:"6",rx:"1"}],["circle",{cx:"18",cy:"20",r:"2"}],["circle",{cx:"9",cy:"20",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zy=[["path",{d:"M12 16v1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v1"}],["path",{d:"M12 6a2 2 0 0 1 2 2"}],["path",{d:"M18 8c0 4-3.5 8-6 8s-6-4-6-8a6 6 0 0 1 12 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ry=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M4.929 4.929 19.07 19.071"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iy=[["path",{d:"M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5"}],["path",{d:"M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ey=[["path",{d:"M10 10.01h.01"}],["path",{d:"M10 14.01h.01"}],["path",{d:"M14 10.01h.01"}],["path",{d:"M14 14.01h.01"}],["path",{d:"M18 6v12"}],["path",{d:"M6 6v12"}],["rect",{x:"2",y:"6",width:"20",height:"12",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const By=[["path",{d:"M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5"}],["path",{d:"m16 19 3 3 3-3"}],["path",{d:"M18 12h.01"}],["path",{d:"M19 16v6"}],["path",{d:"M6 12h.01"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fy=[["path",{d:"M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5"}],["path",{d:"M18 12h.01"}],["path",{d:"M19 22v-6"}],["path",{d:"m22 19-3-3-3 3"}],["path",{d:"M6 12h.01"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qy=[["path",{d:"M11.748 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4.875"}],["path",{d:"m16 19 2 2 4-4"}],["path",{d:"M18 12h.01"}],["path",{d:"M6 12h.01"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uy=[["path",{d:"M13 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5"}],["path",{d:"m17 17 5 5"}],["path",{d:"M18 12h.01"}],["path",{d:"m22 17-5 5"}],["path",{d:"M6 12h.01"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M6 12h.01M18 12h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=[["path",{d:"M3 5v14"}],["path",{d:"M8 5v14"}],["path",{d:"M12 5v14"}],["path",{d:"M17 5v14"}],["path",{d:"M21 5v14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jy=[["path",{d:"M10 3a41 41 0 0 0 0 18"}],["path",{d:"M14 3a41 41 0 0 1 0 18"}],["path",{d:"M17 3a2 2 0 0 1 1.68.92 15.25 15.25 0 0 1 0 16.16A2 2 0 0 1 17 21H7a2 2 0 0 1-1.68-.92 15.25 15.25 0 0 1 0-16.16A2 2 0 0 1 7 3z"}],["path",{d:"M3.84 17h16.32"}],["path",{d:"M3.84 7h16.32"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wy=[["path",{d:"M4 20h16"}],["path",{d:"m6 16 6-12 6 12"}],["path",{d:"M8 12h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gy=[["path",{d:"M10 4 8 6"}],["path",{d:"M17 19v2"}],["path",{d:"M2 12h20"}],["path",{d:"M7 19v2"}],["path",{d:"M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ky=[["path",{d:"m11 7-3 5h4l-3 5"}],["path",{d:"M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935"}],["path",{d:"M22 14v-4"}],["path",{d:"M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=[["path",{d:"M10 10v4"}],["path",{d:"M14 10v4"}],["path",{d:"M22 14v-4"}],["path",{d:"M6 10v4"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=[["path",{d:"M22 14v-4"}],["path",{d:"M6 14v-4"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yy=[["path",{d:"M10 9v6"}],["path",{d:"M12.543 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3.605"}],["path",{d:"M22 14v-4"}],["path",{d:"M7 12h6"}],["path",{d:"M7.606 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.606"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qy=[["path",{d:"M10 14v-4"}],["path",{d:"M22 14v-4"}],["path",{d:"M6 14v-4"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=[["path",{d:"M10 17h.01"}],["path",{d:"M10 7v6"}],["path",{d:"M14 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"}],["path",{d:"M22 14v-4"}],["path",{d:"M6 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=[["path",{d:"M 22 14 L 22 10"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eg=[["path",{d:"M4.5 3h15"}],["path",{d:"M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3"}],["path",{d:"M6 14h12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=[["path",{d:"M9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22a13.96 13.96 0 0 0 9.9-4.1"}],["path",{d:"M10.75 5.093A6 6 0 0 1 22 8c0 2.411-.61 4.68-1.683 6.66"}],["path",{d:"M5.341 10.62a4 4 0 0 0 6.487 1.208M10.62 5.341a4.015 4.015 0 0 1 2.039 2.04"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng=[["path",{d:"M10.165 6.598C9.954 7.478 9.64 8.36 9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402Z"}],["path",{d:"M5.341 10.62a4 4 0 1 0 5.279-5.28"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=[["path",{d:"M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8"}],["path",{d:"M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}],["path",{d:"M3 18h18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg=[["path",{d:"M11.771 6.109a2.5 2.5 0 0 1 3.12 3.12"}],["path",{d:"M17.852 12.185a6.5 6.5 0 0 0-9.035-9.04"}],["path",{d:"M18.013 18.013C15.029 20.349 10.831 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5"}],["path",{d:"m18.5 6 2.19 4.5a6.48 6.48 0 0 1-.139 4.393"}],["path",{d:"m2 2 20 20"}],["path",{d:"M6.355 6.37a7 7 0 0 0-.075.23c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c3.356 0 6.993-1.267 9.85-3.151"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=[["path",{d:"M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3"}],["path",{d:"m18.5 6 2.19 4.5a6.48 6.48 0 0 1-2.29 7.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5"}],["circle",{cx:"12.5",cy:"8.5",r:"2.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=[["path",{d:"M13 13v5"}],["path",{d:"M17 11.47V8"}],["path",{d:"M17 11h1a3 3 0 0 1 2.745 4.211"}],["path",{d:"m2 2 20 20"}],["path",{d:"M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3"}],["path",{d:"M7.536 7.535C6.766 7.649 6.154 8 5.5 8a2.5 2.5 0 0 1-1.768-4.268"}],["path",{d:"M8.727 3.204C9.306 2.767 9.885 2 11 2c1.56 0 2 1.5 3 1.5s1.72-.5 2.5-.5a1 1 0 1 1 0 5c-.78 0-1.5-.5-2.5-.5a3.149 3.149 0 0 0-.842.12"}],["path",{d:"M9 14.6V18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=[["path",{d:"M17 11h1a3 3 0 0 1 0 6h-1"}],["path",{d:"M9 12v6"}],["path",{d:"M13 12v6"}],["path",{d:"M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5Z"}],["path",{d:"M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M11.68 2.009A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.824-.85-1.678-1.731-2.21-3.348"}],["circle",{cx:"18",cy:"5",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"m15 8 2 2 4-4"}],["path",{d:"M16.8607 4.4824A6 6 0 0 0 6 8C6 12.499 4.589 13.956 3.262 15.326"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17H20A1 1 0 0 0 20.74 15.327C20.209 14.779 19.665 14.218 19.203 13.454"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=[["path",{d:"M18.518 17.347A7 7 0 0 1 14 19"}],["path",{d:"M18.8 4A11 11 0 0 1 20 9"}],["path",{d:"M9 9h.01"}],["circle",{cx:"20",cy:"16",r:"2"}],["circle",{cx:"9",cy:"9",r:"7"}],["rect",{x:"4",y:"16",width:"10",height:"6",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M15 8h6"}],["path",{d:"M16.243 3.757A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673A9.4 9.4 0 0 1 18.667 12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M15 8h6"}],["path",{d:"M18 5v6"}],["path",{d:"M20.002 14.464a9 9 0 0 0 .738.863A1 1 0 0 1 20 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 8.75-5.332"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ke=[["rect",{width:"13",height:"7",x:"3",y:"3",rx:"1"}],["path",{d:"m22 15-3-3 3-3"}],["rect",{width:"13",height:"7",x:"3",y:"14",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xe=[["rect",{width:"13",height:"7",x:"8",y:"3",rx:"1"}],["path",{d:"m2 9 3 3-3 3"}],["rect",{width:"13",height:"7",x:"8",y:"14",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=[["rect",{width:"7",height:"13",x:"3",y:"8",rx:"1"}],["path",{d:"m15 2-3 3-3-3"}],["rect",{width:"7",height:"13",x:"14",y:"8",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=[["rect",{width:"7",height:"13",x:"3",y:"3",rx:"1"}],["path",{d:"m9 22 3-3 3 3"}],["rect",{width:"7",height:"13",x:"14",y:"3",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kg=[["path",{d:"M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7-4.077 0-8.153-.82-10.371-2.462-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1"}],["path",{d:"M15 14a5 5 0 0 0-7.584 2"}],["path",{d:"M9.964 6.825C8.019 7.977 9.5 13 8 15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=[["rect",{x:"14",y:"14",width:"4",height:"6",rx:"2"}],["rect",{x:"6",y:"4",width:"4",height:"6",rx:"2"}],["path",{d:"M6 20h4"}],["path",{d:"M14 10h4"}],["path",{d:"M6 14h2v6"}],["path",{d:"M14 4h2v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ag=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cg=[["path",{d:"M10 10h4"}],["path",{d:"M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"}],["path",{d:"M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"}],["path",{d:"M 22 16 L 2 16"}],["path",{d:"M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"}],["path",{d:"M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hg=[["circle",{cx:"12",cy:"11.9",r:"2"}],["path",{d:"M6.7 3.4c-.9 2.5 0 5.2 2.2 6.7C6.5 9 3.7 9.6 2 11.6"}],["path",{d:"m8.9 10.1 1.4.8"}],["path",{d:"M17.3 3.4c.9 2.5 0 5.2-2.2 6.7 2.4-1.2 5.2-.6 6.9 1.5"}],["path",{d:"m15.1 10.1-1.4.8"}],["path",{d:"M16.7 20.8c-2.6-.4-4.6-2.6-4.7-5.3-.2 2.6-2.1 4.8-4.7 5.2"}],["path",{d:"M12 13.9v1.6"}],["path",{d:"M13.5 5.4c-1-.2-2-.2-3 0"}],["path",{d:"M17 16.4c.7-.7 1.2-1.6 1.5-2.5"}],["path",{d:"M5.5 13.9c.3.9.8 1.8 1.5 2.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _g=[["path",{d:"M16 7h.01"}],["path",{d:"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"}],["path",{d:"m20 7 2 .5-2 .5"}],["path",{d:"M10 18v3"}],["path",{d:"M14 17.75V21"}],["path",{d:"M7 18a6 6 0 0 0 3.84-10.61"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=[["path",{d:"M11.767 19.089c4.924.868 6.14-6.025 1.216-6.894m-1.216 6.894L5.86 18.047m5.908 1.042-.347 1.97m1.563-8.864c4.924.869 6.14-6.025 1.215-6.893m-1.215 6.893-3.94-.694m5.155-6.2L8.29 4.26m5.908 1.042.348-1.97M7.48 20.364l3.126-17.727"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg=[["path",{d:"M12 18v4"}],["path",{d:"m17 18 1.956-11.468"}],["path",{d:"m3 8 7.82-5.615a2 2 0 0 1 2.36 0L21 8"}],["path",{d:"M4 18h16"}],["path",{d:"M7 18 5.044 6.532"}],["circle",{cx:"12",cy:"10",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $g=[["circle",{cx:"9",cy:"9",r:"7"}],["circle",{cx:"15",cy:"15",r:"7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lg=[["path",{d:"M8 14a2 2 0 0 0-1.963 1.615l-1.018 5.193A1 1 0 0 0 6 22h12a1 1 0 0 0 .981-1.192l-1.018-5.193A2 2 0 0 0 16 14z"}],["path",{d:"m17 2-1 12"}],["path",{d:"M8.006 14 7 2"}],["path",{d:"M7.565 8.787A5 5 0 0 0 12 8a5 5 0 0 1 4.56-.75"}],["path",{d:"M19 2H5a2 2 0 0 0-2 2v5a2 2 0 0 0 .688 1.5"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tg=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pg=[["path",{d:"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"}],["rect",{x:"14",y:"2",width:"8",height:"8",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dg=[["path",{d:"m7 7 10 10-5 5V2l5 5L7 17"}],["line",{x1:"18",x2:"21",y1:"12",y2:"12"}],["line",{x1:"3",x2:"6",y1:"12",y2:"12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Og=[["path",{d:"m17 17-5 5V12l-5 5"}],["path",{d:"m2 2 20 20"}],["path",{d:"M14.5 9.5 17 7l-5-5v4.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg=[["path",{d:"m7 7 10 10-5 5V2l5 5L7 17"}],["path",{d:"M20.83 14.83a4 4 0 0 0 0-5.66"}],["path",{d:"M18 12h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rg=[["path",{d:"m7 7 10 10-5 5V2l5 5L7 17"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ig=[["path",{d:"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eg=[["circle",{cx:"11",cy:"13",r:"9"}],["path",{d:"M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95"}],["path",{d:"m22 2-1.5 1.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bg=[["path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"}],["circle",{cx:"12",cy:"12",r:"4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fg=[["path",{d:"M14 4.5a1 1 0 0 1 5 0 .5.5 0 0 0 .5.5 1 1 0 0 1 0 5c-.81 0-1.8-.7-2.5 0l-1.958 1.957a.15.15 0 0 1-.252-.072l-.493-2.07a.15.15 0 0 0-.111-.112l-2.072-.494a.15.15 0 0 1-.072-.252L14 7c.7-.7 0-1.69 0-2.5"}],["path",{d:"m16 20-1-2"}],["path",{d:"m20 16-2-1"}],["path",{d:"m4 8 2 1"}],["path",{d:"m8 4 1 2"}],["path",{d:"M9.698 14.19a.15.15 0 0 0 .112.112l2.074.489a.15.15 0 0 1 .072.252L10 17c-.7.7 0 1.69 0 2.5a1 1 0 0 1-5 0 .495.495 0 0 0-.5-.5 1 1 0 0 1 0-5c.81 0 1.8.7 2.5 0l1.956-1.957a.15.15 0 0 1 .252.072z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qg=[["path",{d:"M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ug=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"m8 13 4-7 4 7"}],["path",{d:"M9.1 11h5.7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ng=[["path",{d:"M12 13h.01"}],["path",{d:"M12 6v3"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zg=[["path",{d:"M12 6v7"}],["path",{d:"M16 8v3"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M8 8v3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"m9 9.5 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Je=[["path",{d:"M12 17h1.5"}],["path",{d:"M12 22h1.5"}],["path",{d:"M12 2h1.5"}],["path",{d:"M17.5 22H19a1 1 0 0 0 1-1"}],["path",{d:"M17.5 2H19a1 1 0 0 1 1 1v1.5"}],["path",{d:"M20 14v3h-2.5"}],["path",{d:"M20 8.5V10"}],["path",{d:"M4 10V8.5"}],["path",{d:"M4 19.5V14"}],["path",{d:"M4 4.5A2.5 2.5 0 0 1 6.5 2H8"}],["path",{d:"M8 22H6.5a1 1 0 0 1 0-5H8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wg=[["path",{d:"M5 7a2 2 0 0 0-2 2v11"}],["path",{d:"M5.803 18H5a2 2 0 0 0 0 4h9.5a.5.5 0 0 0 .5-.5V21"}],["path",{d:"M9 15V4a2 2 0 0 1 2-2h9.5a.5.5 0 0 1 .5.5v14a.5.5 0 0 1-.5.5H11a2 2 0 0 1 0-4h10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gg=[["path",{d:"M12 13V7"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"m9 10 3 3 3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kg=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M8 12v-2a4 4 0 0 1 8 0v2"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"9",cy:"12",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xg=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jg=[["path",{d:"m20 13.7-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["circle",{cx:"10",cy:"8",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yg=[["path",{d:"M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15"}],["path",{d:"M17 2v6"}],["path",{d:"M17 4h2"}],["path",{d:"M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["circle",{cx:"17",cy:"10",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qg=[["path",{d:"M18 6V4a2 2 0 1 0-4 0v2"}],["path",{d:"M20 15v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10"}],["rect",{x:"12",y:"6",width:"8",height:"5",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tx=[["path",{d:"M10 2v8l3-3 3 3V2"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ax=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M9 10h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ex=[["path",{d:"M12 7v14"}],["path",{d:"M16 12h2"}],["path",{d:"M16 8h2"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}],["path",{d:"M6 12h2"}],["path",{d:"M6 8h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sx=[["path",{d:"M12 21V7"}],["path",{d:"m16 12 2 2 4-4"}],["path",{d:"M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nx=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ox=[["path",{d:"M12 7v6"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M9 10h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lx=[["path",{d:"M11 22H5.5a1 1 0 0 1 0-5h4.501"}],["path",{d:"m21 22-1.879-1.878"}],["path",{d:"M3 19.5v-15A2.5 2.5 0 0 1 5.5 2H18a1 1 0 0 1 1 1v8"}],["circle",{cx:"17",cy:"18",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ix=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M8 11h8"}],["path",{d:"M8 7h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cx=[["path",{d:"M10 13h4"}],["path",{d:"M12 6v7"}],["path",{d:"M16 8V6H8v2"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hx=[["path",{d:"M12 13V7"}],["path",{d:"M18 2h1a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2"}],["path",{d:"m9 10 3-3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rx=[["path",{d:"M12 13V7"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"m9 10 3-3 3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dx=[["path",{d:"M15 13a3 3 0 1 0-6 0"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["circle",{cx:"12",cy:"8",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const px=[["path",{d:"m14.5 7-5 5"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"m9.5 7 5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ux=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mx=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}],["path",{d:"m9 10 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vx=[["path",{d:"M15 10H9"}],["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fx=[["path",{d:"M19 19v1a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.656 3H17a2 2 0 0 1 2 2v8.344"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mx=[["path",{d:"M12 7v6"}],["path",{d:"M15 10H9"}],["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yx=[["path",{d:"m14.5 7.5-5 5"}],["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}],["path",{d:"m9.5 7.5 5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gx=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xx=[["path",{d:"M12 6V2H8"}],["path",{d:"M15 11v2"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 16a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"}],["path",{d:"M9 11v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bx=[["path",{d:"M4 9V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M8 8v1"}],["path",{d:"M12 8v1"}],["path",{d:"M16 8v1"}],["rect",{width:"20",height:"12",x:"2",y:"9",rx:"2"}],["circle",{cx:"8",cy:"15",r:"2"}],["circle",{cx:"16",cy:"15",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kx=[["path",{d:"M12 8V4H8"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2"}],["path",{d:"M2 14h2"}],["path",{d:"M20 14h2"}],["path",{d:"M15 13v2"}],["path",{d:"M9 13v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wx=[["path",{d:"M13.67 8H18a2 2 0 0 1 2 2v4.33"}],["path",{d:"M2 14h2"}],["path",{d:"M20 14h2"}],["path",{d:"M22 22 2 2"}],["path",{d:"M8 8H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 1.414-.586"}],["path",{d:"M9 13v2"}],["path",{d:"M9.67 4H12v2.33"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ax=[["path",{d:"M10 3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a6 6 0 0 0 1.2 3.6l.6.8A6 6 0 0 1 17 13v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-8a6 6 0 0 1 1.2-3.6l.6-.8A6 6 0 0 0 10 5z"}],["path",{d:"M17 13h-4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cx=[["path",{d:"M17 3h4v4"}],["path",{d:"M18.575 11.082a13 13 0 0 1 1.048 9.027 1.17 1.17 0 0 1-1.914.597L14 17"}],["path",{d:"M7 10 3.29 6.29a1.17 1.17 0 0 1 .6-1.91 13 13 0 0 1 9.03 1.05"}],["path",{d:"M7 14a1.7 1.7 0 0 0-1.207.5l-2.646 2.646A.5.5 0 0 0 3.5 18H5a1 1 0 0 1 1 1v1.5a.5.5 0 0 0 .854.354L9.5 18.207A1.7 1.7 0 0 0 10 17v-2a1 1 0 0 0-1-1z"}],["path",{d:"M9.707 14.293 21 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hx=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _x=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sx=[["path",{d:"M16 3h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-3"}],["path",{d:"M8 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ye=[["path",{d:"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"}],["path",{d:"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vx=[["path",{d:"m10.852 14.772-.383.923"}],["path",{d:"m10.852 9.228-.383-.923"}],["path",{d:"m13.148 14.772.382.924"}],["path",{d:"m13.531 8.305-.383.923"}],["path",{d:"m14.772 10.852.923-.383"}],["path",{d:"m14.772 13.148.923.383"}],["path",{d:"M17.598 6.5A3 3 0 1 0 12 5a3 3 0 0 0-5.63-1.446 3 3 0 0 0-.368 1.571 4 4 0 0 0-2.525 5.771"}],["path",{d:"M17.998 5.125a4 4 0 0 1 2.525 5.771"}],["path",{d:"M19.505 10.294a4 4 0 0 1-1.5 7.706"}],["path",{d:"M4.032 17.483A4 4 0 0 0 11.464 20c.18-.311.892-.311 1.072 0a4 4 0 0 0 7.432-2.516"}],["path",{d:"M4.5 10.291A4 4 0 0 0 6 18"}],["path",{d:"M6.002 5.125a3 3 0 0 0 .4 1.375"}],["path",{d:"m9.228 10.852-.923-.383"}],["path",{d:"m9.228 13.148-.923.383"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"}],["path",{d:"M9 13a4.5 4.5 0 0 0 3-4"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516"}],["path",{d:"M12 13h4"}],["path",{d:"M12 18h6a2 2 0 0 1 2 2v1"}],["path",{d:"M12 8h8"}],["path",{d:"M16 8V5a2 2 0 0 1 2-2"}],["circle",{cx:"16",cy:"13",r:".5"}],["circle",{cx:"18",cy:"3",r:".5"}],["circle",{cx:"20",cy:"21",r:".5"}],["circle",{cx:"20",cy:"8",r:".5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lx=[["path",{d:"M12 18V5"}],["path",{d:"M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"}],["path",{d:"M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"}],["path",{d:"M17.997 5.125a4 4 0 0 1 2.526 5.77"}],["path",{d:"M18 18a4 4 0 0 0 2-7.464"}],["path",{d:"M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"}],["path",{d:"M6 18a4 4 0 0 1-2-7.464"}],["path",{d:"M6.003 5.125a4 4 0 0 0-2.526 5.77"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tx=[["path",{d:"M16 3v2.107"}],["path",{d:"M17 9c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 22 17a5 5 0 0 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C13 11.5 16 9 17 9"}],["path",{d:"M21 8.274V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.938"}],["path",{d:"M3 15h5.253"}],["path",{d:"M3 9h8.228"}],["path",{d:"M8 15v6"}],["path",{d:"M8 3v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Px=[["path",{d:"M12 9v1.258"}],["path",{d:"M16 3v5.46"}],["path",{d:"M21 9.118V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.75"}],["path",{d:"M22 17.5c0 2.499-1.75 3.749-3.83 4.474a.5.5 0 0 1-.335-.005c-2.085-.72-3.835-1.97-3.835-4.47V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z"}],["path",{d:"M3 15h7"}],["path",{d:"M3 9h12.142"}],["path",{d:"M8 15v6"}],["path",{d:"M8 3v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dx=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 9v6"}],["path",{d:"M16 15v6"}],["path",{d:"M16 3v6"}],["path",{d:"M3 15h18"}],["path",{d:"M3 9h18"}],["path",{d:"M8 15v6"}],["path",{d:"M8 3v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ox=[["path",{d:"M12 12h.01"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zx=[["path",{d:"M10 20v2"}],["path",{d:"M14 20v2"}],["path",{d:"M18 20v2"}],["path",{d:"M21 20H3"}],["path",{d:"M6 20v2"}],["path",{d:"M8 16V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12"}],["rect",{x:"4",y:"6",width:"16",height:"10",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rx=[["path",{d:"M12 11v4"}],["path",{d:"M14 13h-4"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"}],["path",{d:"M18 6v14"}],["path",{d:"M6 6v14"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ix=[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=[["rect",{x:"8",y:"8",width:"8",height:"8",rx:"2"}],["path",{d:"M4 10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2"}],["path",{d:"M14 20a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bx=[["path",{d:"M10 13a3 3 0 0 1-2.121-5.121"}],["path",{d:"M15.606 14.204c-3.5 1.5-5.899 4.503-8.899 7.503A1 1 0 0 1 6 22c-2 0-4-2-4-4a1 1 0 0 1 .293-.707c1.911-1.911 3.823-3.578 5.347-5.441"}],["path",{d:"M16.573 14.737A4 4 0 0 1 14 11"}],["path",{d:"M7.14 10.907a4 4 0 1 1 2.756-7.43A4 4 0 0 1 16.7 4.48a2 2 0 0 1 2.82 2.82 4 4 0 0 1 1.002 6.805A4 4 0 1 1 13 16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fx=[["path",{d:"m16 22-1-4"}],["path",{d:"M19 14a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1"}],["path",{d:"M19 14H5l-1.973 6.767A1 1 0 0 0 4 22h16a1 1 0 0 0 .973-1.233z"}],["path",{d:"m8 22 1-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=[["path",{d:"m11 10 3 3"}],["path",{d:"M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z"}],["path",{d:"M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=[["path",{d:"M12 20v-8"}],["path",{d:"M12.656 7H14a4 4 0 0 1 4 4v1.344"}],["path",{d:"M14.12 3.88 16 2"}],["path",{d:"M17.123 17.123A6 6 0 0 1 6 14v-3a4 4 0 0 1 1.72-3.287"}],["path",{d:"m2 2 20 20"}],["path",{d:"M21 5a4 4 0 0 1-3.55 3.97"}],["path",{d:"M22 13h-3.344"}],["path",{d:"M3 21a4 4 0 0 1 3.81-4"}],["path",{d:"M3 5a4 4 0 0 0 3.55 3.97"}],["path",{d:"M6 13H2"}],["path",{d:"m8 2 1.88 1.88"}],["path",{d:"M9.712 4.06A3 3 0 0 1 15 6v1.13"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nx=[["path",{d:"M7.001 15.085A1.5 1.5 0 0 1 9 16.5"}],["circle",{cx:"18.5",cy:"8.5",r:"3.5"}],["circle",{cx:"7.5",cy:"16.5",r:"5.5"}],["circle",{cx:"7.5",cy:"4.5",r:"2.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zx=[["path",{d:"M10 19.655A6 6 0 0 1 6 14v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 3.97"}],["path",{d:"M14 15.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z"}],["path",{d:"M14.12 3.88 16 2"}],["path",{d:"M21 5a4 4 0 0 1-3.55 3.97"}],["path",{d:"M3 21a4 4 0 0 1 3.81-4"}],["path",{d:"M3 5a4 4 0 0 0 3.55 3.97"}],["path",{d:"M6 13H2"}],["path",{d:"m8 2 1.88 1.88"}],["path",{d:"M9 7.13V6a3 3 0 1 1 6 0v1.13"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jx=[["path",{d:"M12 20v-9"}],["path",{d:"M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z"}],["path",{d:"M14.12 3.88 16 2"}],["path",{d:"M21 21a4 4 0 0 0-3.81-4"}],["path",{d:"M21 5a4 4 0 0 1-3.55 3.97"}],["path",{d:"M22 13h-4"}],["path",{d:"M3 21a4 4 0 0 1 3.81-4"}],["path",{d:"M3 5a4 4 0 0 0 3.55 3.97"}],["path",{d:"M6 13H2"}],["path",{d:"m8 2 1.88 1.88"}],["path",{d:"M9 7.13V6a3 3 0 1 1 6 0v1.13"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gx=[["path",{d:"M12 10h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M12 6h.01"}],["path",{d:"M16 10h.01"}],["path",{d:"M16 14h.01"}],["path",{d:"M16 6h.01"}],["path",{d:"M8 10h.01"}],["path",{d:"M8 14h.01"}],["path",{d:"M8 6h.01"}],["path",{d:"M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kx=[["path",{d:"M4 6 2 7"}],["path",{d:"M10 6h4"}],["path",{d:"m22 7-2-1"}],["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M6 19v2"}],["path",{d:"M18 21v-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xx=[["path",{d:"M8 6v6"}],["path",{d:"M15 6v6"}],["path",{d:"M2 12h19.6"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"}],["circle",{cx:"7",cy:"18",r:"2"}],["path",{d:"M9 18h5"}],["circle",{cx:"16",cy:"18",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jx=[["path",{d:"M10 3h.01"}],["path",{d:"M14 2h.01"}],["path",{d:"m2 9 20-5"}],["path",{d:"M12 12V6.5"}],["rect",{width:"16",height:"10",x:"4",y:"12",rx:"3"}],["path",{d:"M9 12v5"}],["path",{d:"M15 12v5"}],["path",{d:"M4 17h16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yx=[["path",{d:"M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"}],["path",{d:"M17 21v-2"}],["path",{d:"M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"}],["path",{d:"M21 21v-2"}],["path",{d:"M3 5V3"}],["path",{d:"M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"}],["path",{d:"M7 5V3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qx=[["path",{d:"M16 13H3"}],["path",{d:"M16 17H3"}],["path",{d:"m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6"}],["circle",{cx:"9",cy:"7",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["path",{d:"M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"}],["path",{d:"M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"}],["path",{d:"M2 21h20"}],["path",{d:"M7 8v3"}],["path",{d:"M12 8v3"}],["path",{d:"M17 8v3"}],["path",{d:"M7 4h.01"}],["path",{d:"M12 4h.01"}],["path",{d:"M17 4h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18"}],["path",{d:"M16 10h.01"}],["path",{d:"M12 10h.01"}],["path",{d:"M8 10h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M8 18h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["path",{d:"M11 14h1v4"}],["path",{d:"M16 2v4"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}],["rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["path",{d:"m14 18 4 4 4-4"}],["path",{d:"M16 2v4"}],["path",{d:"M18 14v8"}],["path",{d:"M21 11.354V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.343"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["path",{d:"m14 18 4-4 4 4"}],["path",{d:"M16 2v4"}],["path",{d:"M18 22v-8"}],["path",{d:"M21 11.343V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"m9 16 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M16 14v2.2l1.6 1"}],["path",{d:"M16 2v4"}],["path",{d:"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"}],["path",{d:"M3 10h5"}],["path",{d:"M8 2v4"}],["circle",{cx:"16",cy:"16",r:"6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["path",{d:"M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"}],["path",{d:"M3 10h18"}],["path",{d:"m16 20 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["path",{d:"m15.228 16.852-.923-.383"}],["path",{d:"m15.228 19.148-.923.383"}],["path",{d:"M16 2v4"}],["path",{d:"m16.47 14.305.382.923"}],["path",{d:"m16.852 20.772-.383.924"}],["path",{d:"m19.148 15.228.383-.923"}],["path",{d:"m19.53 21.696-.382-.924"}],["path",{d:"m20.772 16.852.924-.383"}],["path",{d:"m20.772 19.148.924.383"}],["path",{d:"M21 10.592V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}],["circle",{cx:"18",cy:"18",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M16 14h.01"}],["path",{d:"M8 18h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M16 18h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"M12.127 22H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.125"}],["path",{d:"M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"}],["path",{d:"M16 2v4"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M3 20a2 2 0 0 0 2 2h10a2.4 2.4 0 0 0 1.706-.706l3.588-3.588A2.4 2.4 0 0 0 21 16V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"}],["path",{d:"M15 22v-5a1 1 0 0 1 1-1h5"}],["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["path",{d:"M3 10h18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"M10 16h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["path",{d:"M16 19h6"}],["path",{d:"M16 2v4"}],["path",{d:"M21 15V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"M4.2 4.2A2 2 0 0 0 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.82-1.18"}],["path",{d:"M21 15.5V6a2 2 0 0 0-2-2H9.5"}],["path",{d:"M16 2v4"}],["path",{d:"M3 10h7"}],["path",{d:"M21 10h-5.5"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"M10 16h4"}],["path",{d:"M12 14v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"M16 19h6"}],["path",{d:"M16 2v4"}],["path",{d:"M19 16v6"}],["path",{d:"M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M16 2v4"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}],["path",{d:"M17 14h-6"}],["path",{d:"M13 18H7"}],["path",{d:"M7 14h.01"}],["path",{d:"M17 18h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"M16 2v4"}],["path",{d:"M21 11.75V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.25"}],["path",{d:"m22 22-1.875-1.875"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}],["circle",{cx:"18",cy:"18",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["path",{d:"M11 10v4h4"}],["path",{d:"m11 14 1.535-1.605a5 5 0 0 1 8 1.5"}],["path",{d:"M16 2v4"}],["path",{d:"m21 18-1.535 1.605a5 5 0 0 1-8-1.5"}],["path",{d:"M21 22v-4h-4"}],["path",{d:"M21 8.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4.3"}],["path",{d:"M3 10h4"}],["path",{d:"M8 2v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["path",{d:"M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"}],["path",{d:"M3 10h18"}],["path",{d:"m17 22 5-5"}],["path",{d:"m17 17 5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"m14 14-4 4"}],["path",{d:"m10 14 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M12 2v2"}],["path",{d:"M15.726 21.01A2 2 0 0 1 14 22H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2"}],["path",{d:"M18 2v2"}],["path",{d:"M2 13h2"}],["path",{d:"M8 8h14"}],["rect",{x:"8",y:"3",width:"14",height:"14",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M14.564 14.558a3 3 0 1 1-4.122-4.121"}],["path",{d:"m2 2 20 20"}],["path",{d:"M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175"}],["path",{d:"M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"m10.8 5 2.111 4.223"}],["path",{d:"M17.75 7 15 2.1"}],["path",{d:"m4.874 14.647 2.12 4.24"}],["path",{d:"M5.7 21a2 2 0 0 1-3.5-2l8.6-14a6 6 0 0 1 10.4 6 2 2 0 1 1-3.464-2 2 2 0 1 0-3.464-2z"}],["path",{d:"m7.906 9.712 2.005 4.411"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"M10 10v7.9"}],["path",{d:"M11.802 6.145a5 5 0 0 1 6.053 6.053"}],["path",{d:"M14 6.1v2.243"}],["path",{d:"m15.5 15.571-.964.964a5 5 0 0 1-7.071 0 5 5 0 0 1 0-7.07l.964-.965"}],["path",{d:"M16 7V3a1 1 0 0 1 1.707-.707 2.5 2.5 0 0 0 2.152.717 1 1 0 0 1 1.131 1.131 2.5 2.5 0 0 0 .717 2.152A1 1 0 0 1 21 8h-4"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8 17v4a1 1 0 0 1-1.707.707 2.5 2.5 0 0 0-2.152-.717 1 1 0 0 1-1.131-1.131 2.5 2.5 0 0 0-.717-2.152A1 1 0 0 1 3 16h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M10 7v10.9"}],["path",{d:"M14 6.1V17"}],["path",{d:"M16 7V3a1 1 0 0 1 1.707-.707 2.5 2.5 0 0 0 2.152.717 1 1 0 0 1 1.131 1.131 2.5 2.5 0 0 0 .717 2.152A1 1 0 0 1 21 8h-4"}],["path",{d:"M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07 5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07"}],["path",{d:"M8 17v4a1 1 0 0 1-1.707.707 2.5 2.5 0 0 0-2.152-.717 1 1 0 0 1-1.131-1.131 2.5 2.5 0 0 0-.717-2.152A1 1 0 0 1 3 16h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"M12 22v-4c1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5"}],["path",{d:"M13.988 8.327C13.902 6.054 13.365 3.82 12 2a9.3 9.3 0 0 0-1.445 2.9"}],["path",{d:"M17.375 11.725C18.882 10.53 21 7.841 21 6c-2.324 0-5.08 1.296-6.662 2.684"}],["path",{d:"m2 2 20 20"}],["path",{d:"M21.024 15.378A15 15 0 0 0 22 15c-.426-1.279-2.67-2.557-4.25-2.907"}],["path",{d:"M6.995 6.992C5.714 6.4 4.29 6 3 6c0 2 2.5 5 4 6-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"M10.5 5H19a2 2 0 0 1 2 2v8.5"}],["path",{d:"M17 11h-.5"}],["path",{d:"M19 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2"}],["path",{d:"m2 2 20 20"}],["path",{d:"M7 11h4"}],["path",{d:"M7 15h2.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"M12 22v-4"}],["path",{d:"M7 12c-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3 1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5 0 0 2.5.5 6-1-.5-1.5-3.5-3-5-3 1.5-1 4-4 4-6-2.5 0-5.5 1.5-7 3 0-2.5-.5-5-2-7-1.5 2-2 4.5-2 7-1.5-1.5-4.5-3-7-3 0 2 2.5 5 4 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qe=[["rect",{width:"18",height:"14",x:"3",y:"5",rx:"2",ry:"2"}],["path",{d:"M7 15h4M15 15h2M7 11h2M13 11h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"}],["path",{d:"M7 14h.01"}],["path",{d:"M17 14h.01"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"M10 2h4"}],["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"}],["path",{d:"M7 14h.01"}],["path",{d:"M17 14h.01"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2"}],["path",{d:"M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2"}],["path",{d:"M22 17v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9"}],["circle",{cx:"8",cy:"19",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M12 14v4"}],["path",{d:"M14.172 2a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 20 7.828V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"}],["path",{d:"M8 14h8"}],["rect",{x:"8",y:"10",width:"8",height:"8",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"M15 16a1 1 0 0 0-7-7q-4 4-5.987 12.385a.5.5 0 0 0 .602.602Q11 20 15 16l-3-3"}],["path",{d:"M15 9q4 4 7 0-3-4-7 0 4-4 0-7-4 3 0 7"}],["path",{d:"m8 15-2.58-2.58"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"M10 9v7"}],["path",{d:"M14 6v10"}],["circle",{cx:"17.5",cy:"12.5",r:"3.5"}],["circle",{cx:"6.5",cy:"12.5",r:"3.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16"}],["path",{d:"M22 9v7"}],["path",{d:"M3.304 13h6.392"}],["circle",{cx:"18.5",cy:"12.5",r:"3.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M15 11h4.5a1 1 0 0 1 0 5h-4a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h3a1 1 0 0 1 0 5"}],["path",{d:"m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16"}],["path",{d:"M3.304 13h6.392"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"}],["path",{d:"M2 12a9 9 0 0 1 8 8"}],["path",{d:"M2 16a5 5 0 0 1 4 4"}],["line",{x1:"2",x2:"2.01",y1:"20",y2:"20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["circle",{cx:"8",cy:"10",r:"2"}],["path",{d:"M8 12h8"}],["circle",{cx:"16",cy:"10",r:"2"}],["path",{d:"m6 20 .7-2.9A1.4 1.4 0 0 1 8.1 16h7.8a1.4 1.4 0 0 1 1.4 1l.7 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M10 5V3"}],["path",{d:"M14 5V3"}],["path",{d:"M15 21v-3a3 3 0 0 0-6 0v3"}],["path",{d:"M18 3v8"}],["path",{d:"M18 5H6"}],["path",{d:"M22 11H2"}],["path",{d:"M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9"}],["path",{d:"M6 3v8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z"}],["path",{d:"M8 14v.5"}],["path",{d:"M16 14v.5"}],["path",{d:"M11.25 16.25h1.5L12 17l-.75-.75Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"m12.309 6.652 4.797 2.401a1 1 0 0 1 .447 1.341l-.501 1.001.605.605h2.725a1 1 0 0 1 .894 1.447l-.724 1.448"}],["path",{d:"m15.166 15.166-.719 1.439a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.9 2.9 0 0 1 .873-1.037"}],["path",{d:"M2 19h3.76a2 2 0 0 0 1.8-1.1l1.441-2.902"}],["path",{d:"m2 2 20 20"}],["path",{d:"M2 21v-4"}],["path",{d:"M7 9h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97"}],["path",{d:"M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z"}],["path",{d:"M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15"}],["path",{d:"M2 21v-4"}],["path",{d:"M7 9h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ts=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M7 11.207a.5.5 0 0 1 .146-.353l2-2a.5.5 0 0 1 .708 0l3.292 3.292a.5.5 0 0 0 .708 0l4.292-4.292a.5.5 0 0 1 .854.353V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M7 11h8"}],["path",{d:"M7 16h3"}],["path",{d:"M7 6h12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const as=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["rect",{x:"7",y:"13",width:"9",height:"4",rx:"1"}],["rect",{x:"7",y:"5",width:"12",height:"4",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M7 11h8"}],["path",{d:"M7 16h12"}],["path",{d:"M7 6h3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M11 13v4"}],["path",{d:"M15 5v4"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["rect",{x:"7",y:"13",width:"9",height:"4",rx:"1"}],["rect",{x:"7",y:"5",width:"12",height:"4",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const es=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M7 16h8"}],["path",{d:"M7 11h12"}],["path",{d:"M7 6h3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ss=[["path",{d:"M9 5v4"}],["rect",{width:"4",height:"6",x:"7",y:"9",rx:"1"}],["path",{d:"M9 15v2"}],["path",{d:"M17 3v2"}],["rect",{width:"4",height:"8",x:"15",y:"5",rx:"1"}],["path",{d:"M17 13v3"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ns=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["rect",{x:"15",y:"5",width:"4",height:"12",rx:"1"}],["rect",{x:"7",y:"8",width:"4",height:"9",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"M13 17V9"}],["path",{d:"M18 17v-3"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M8 17V5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const os=[["path",{d:"M13 17V9"}],["path",{d:"M18 17V5"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M8 17v-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M11 13H7"}],["path",{d:"M19 9h-4"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["rect",{x:"15",y:"5",width:"4",height:"12",rx:"1"}],["rect",{x:"7",y:"8",width:"4",height:"9",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ls=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M10 6h8"}],["path",{d:"M12 16h6"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M8 11h7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const is=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"m19 9-5 5-4-4-3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"m13.11 7.664 1.78 2.672"}],["path",{d:"m14.162 12.788-3.324 1.424"}],["path",{d:"m20 4-6.06 1.515"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["circle",{cx:"12",cy:"6",r:"2"}],["circle",{cx:"16",cy:"12",r:"2"}],["circle",{cx:"9",cy:"15",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tk=[["path",{d:"M5 21V3"}],["path",{d:"M12 21V9"}],["path",{d:"M19 21v-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cs=[["path",{d:"M5 21v-6"}],["path",{d:"M12 21V9"}],["path",{d:"M19 21V3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hs=[["path",{d:"M5 21v-6"}],["path",{d:"M12 21V3"}],["path",{d:"M19 21V9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rs=[["path",{d:"M6 5h12"}],["path",{d:"M4 12h10"}],["path",{d:"M12 19h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ak=[["path",{d:"M12 16v5"}],["path",{d:"M16 14.639V21"}],["path",{d:"M20 10.656V21"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18.463V21"}],["path",{d:"M8 14.656V21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ds=[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ps=[["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor"}],["circle",{cx:"18.5",cy:"5.5",r:".5",fill:"currentColor"}],["circle",{cx:"11.5",cy:"11.5",r:".5",fill:"currentColor"}],["circle",{cx:"7.5",cy:"16.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"14.5",r:".5",fill:"currentColor"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ek=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sk=[["path",{d:"M18 6 7 17l-5-5"}],["path",{d:"m22 10-7.5 7.5L13 16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nk=[["path",{d:"M20 4L9 15"}],["path",{d:"M21 19L3 19"}],["path",{d:"M9 15L4 10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ok=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lk=[["path",{d:"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z"}],["path",{d:"M6 17h12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ik=[["path",{d:"M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z"}],["path",{d:"M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z"}],["path",{d:"M7 14c3.22-2.91 4.29-8.75 5-12 1.66 2.38 4.94 9 5 12"}],["path",{d:"M22 9c-4.29 0-7.14-2.33-10-7 5.71 0 10 4.67 10 7Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ck=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"M15 18c1.5-.615 3-2.461 3-4.923C18 8.769 14.5 4.462 12 2 9.5 4.462 6 8.77 6 13.077 6 15.539 7.5 17.385 9 18"}],["path",{d:"m16 7-2.5 2.5"}],["path",{d:"M9 2h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hk=[["path",{d:"M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"}],["path",{d:"m6.7 18-1-1C4.35 15.682 3 14.09 3 12a5 5 0 0 1 4.95-5c1.584 0 2.7.455 4.05 1.818C13.35 7.455 14.466 7 16.05 7A5 5 0 0 1 21 12c0 2.082-1.359 3.673-2.7 5l-1 1"}],["path",{d:"M10 4h4"}],["path",{d:"M12 2v6.818"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rk=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"M16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456"}],["path",{d:"m15 5 1.425-1.425"}],["path",{d:"m17 8 1.53-1.53"}],["path",{d:"M9.713 12.185 7 18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dk=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"m14.5 10 1.5 8"}],["path",{d:"M7 10h10"}],["path",{d:"m8 18 1.5-8"}],["circle",{cx:"12",cy:"6",r:"4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pk=[["path",{d:"M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"}],["path",{d:"m12.474 5.943 1.567 5.34a1 1 0 0 0 1.75.328l2.616-3.402"}],["path",{d:"m20 9-3 9"}],["path",{d:"m5.594 8.209 2.615 3.403a1 1 0 0 0 1.75-.329l1.567-5.34"}],["path",{d:"M7 18 4 9"}],["circle",{cx:"12",cy:"4",r:"2"}],["circle",{cx:"20",cy:"7",r:"2"}],["circle",{cx:"4",cy:"7",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uk=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"m17 18-1-9"}],["path",{d:"M6 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2"}],["path",{d:"M6 4h12"}],["path",{d:"m7 18 1-9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mk=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vk=[["path",{d:"m17 18-6-6 6-6"}],["path",{d:"M7 6v12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fk=[["path",{d:"m7 18 6-6-6-6"}],["path",{d:"M17 6v12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mk=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yk=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gk=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xk=[["path",{d:"m7 20 5-5 5 5"}],["path",{d:"m7 4 5 5 5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bk=[["path",{d:"m7 6 5 5 5-5"}],["path",{d:"m7 13 5 5 5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kk=[["path",{d:"M12 12h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"m17 7 5 5-5 5"}],["path",{d:"m7 7-5 5 5 5"}],["path",{d:"M8 12h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wk=[["path",{d:"m9 7-5 5 5 5"}],["path",{d:"m15 7 5 5-5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ak=[["path",{d:"m11 17-5-5 5-5"}],["path",{d:"m18 17-5-5 5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ck=[["path",{d:"m20 17-5-5 5-5"}],["path",{d:"m4 17 5-5-5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hk=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _k=[["path",{d:"m7 15 5 5 5-5"}],["path",{d:"m7 9 5-5 5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sk=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vk=[["path",{d:"M10 9h4"}],["path",{d:"M12 7v5"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9"}],["path",{d:"M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $k=[["path",{d:"M12 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h13"}],["path",{d:"M18 8c0-2.5-2-2.5-2-5"}],["path",{d:"m2 2 20 20"}],["path",{d:"M21 12a1 1 0 0 1 1 1v2a1 1 0 0 1-.5.866"}],["path",{d:"M22 8c0-2.5-2-2.5-2-5"}],["path",{d:"M7 12v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lk=[["path",{d:"M17 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14"}],["path",{d:"M18 8c0-2.5-2-2.5-2-5"}],["path",{d:"M21 16a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M22 8c0-2.5-2-2.5-2-5"}],["path",{d:"M7 12v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const us=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ms=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 8v8"}],["path",{d:"m8 12 4 4 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vs=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m12 8-4 4 4 4"}],["path",{d:"M16 12H8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fs=[["path",{d:"M12 22a10 10 0 1 1 10-10"}],["path",{d:"M22 22 12 12"}],["path",{d:"M22 16v6h-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ms=[["path",{d:"M2 12a10 10 0 1 1 10 10"}],["path",{d:"m2 22 10-10"}],["path",{d:"M8 22H2v-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ys=[["path",{d:"M2 8V2h6"}],["path",{d:"m2 2 10 10"}],["path",{d:"M12 2A10 10 0 1 1 2 12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gs=[["path",{d:"M22 12A10 10 0 1 1 12 2"}],["path",{d:"M22 2 12 12"}],["path",{d:"M16 2h6v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xs=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m12 16 4-4-4-4"}],["path",{d:"M8 12h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bs=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16 12-4-4-4 4"}],["path",{d:"M12 16V8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ks=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335"}],["path",{d:"m9 11 3 3L22 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ws=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const As=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16 10-4 4-4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cs=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14 16-4-4 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hs=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m10 8 4 4-4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _s=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m8 14 4-4 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tk=[["path",{d:"M10.1 2.182a10 10 0 0 1 3.8 0"}],["path",{d:"M13.9 21.818a10 10 0 0 1-3.8 0"}],["path",{d:"M17.609 3.721a10 10 0 0 1 2.69 2.7"}],["path",{d:"M2.182 13.9a10 10 0 0 1 0-3.8"}],["path",{d:"M20.279 17.609a10 10 0 0 1-2.7 2.69"}],["path",{d:"M21.818 10.1a10 10 0 0 1 0 3.8"}],["path",{d:"M3.721 6.391a10 10 0 0 1 2.7-2.69"}],["path",{d:"M6.391 20.279a10 10 0 0 1-2.69-2.7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ss=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"16",y2:"16"}],["line",{x1:"12",x2:"12",y1:"8",y2:"8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pk=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"}],["path",{d:"M12 18V6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dk=[["path",{d:"M10.1 2.18a9.93 9.93 0 0 1 3.8 0"}],["path",{d:"M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7"}],["path",{d:"M21.82 10.1a9.93 9.93 0 0 1 0 3.8"}],["path",{d:"M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69"}],["path",{d:"M13.9 21.82a9.94 9.94 0 0 1-3.8 0"}],["path",{d:"M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7"}],["path",{d:"M2.18 13.9a9.93 9.93 0 0 1 0-3.8"}],["path",{d:"M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ok=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zk=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M17 12h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M7 12h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rk=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M7 10h10"}],["path",{d:"M7 14h10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ik=[["path",{d:"M15 9.4a4 4 0 1 0 0 5.2"}],["path",{d:"M7 12h5"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ek=[["path",{d:"M12 2a10 10 0 0 1 7.38 16.75"}],["path",{d:"m16 12-4-4-4 4"}],["path",{d:"M12 16V8"}],["path",{d:"M2.5 8.875a10 10 0 0 0-.5 3"}],["path",{d:"M2.83 16a10 10 0 0 0 2.43 3.4"}],["path",{d:"M4.636 5.235a10 10 0 0 1 .891-.857"}],["path",{d:"M8.644 21.42a10 10 0 0 0 7.631-.38"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bk=[["path",{d:"M12 2a10 10 0 0 1 7.38 16.75"}],["path",{d:"M12 8v8"}],["path",{d:"M16 12H8"}],["path",{d:"M2.5 8.875a10 10 0 0 0-.5 3"}],["path",{d:"M2.83 16a10 10 0 0 0 2.43 3.4"}],["path",{d:"M4.636 5.235a10 10 0 0 1 .891-.857"}],["path",{d:"M8.644 21.42a10 10 0 0 0 7.631-.38"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vs=[["path",{d:"M15.6 2.7a10 10 0 1 0 5.7 5.7"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M13.4 10.6 19 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $s=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 12h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fk=[["path",{d:"m2 2 20 20"}],["path",{d:"M8.35 2.69A10 10 0 0 1 21.3 15.65"}],["path",{d:"M19.08 19.08A10 10 0 1 1 4.92 4.92"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ls=[["path",{d:"M12.656 7H13a3 3 0 0 1 2.984 3.307"}],["path",{d:"M13 13H9"}],["path",{d:"M19.071 19.071A1 1 0 0 1 4.93 4.93"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.357 2.687a10 10 0 0 1 12.956 12.956"}],["path",{d:"M9 17V9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ts=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 17V7h4a3 3 0 0 1 0 6H9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ps=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"10",x2:"10",y1:"15",y2:"9"}],["line",{x1:"14",x2:"14",y1:"15",y2:"9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ds=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m15 9-6 6"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 15h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Os=[["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qk=[["circle",{cx:"12",cy:"19",r:"2"}],["circle",{cx:"12",cy:"5",r:"2"}],["circle",{cx:"16",cy:"12",r:"2"}],["circle",{cx:"20",cy:"19",r:"2"}],["circle",{cx:"4",cy:"19",r:"2"}],["circle",{cx:"8",cy:"12",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zs=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 12h8"}],["path",{d:"M12 8v8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uk=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M10 16V9.5a1 1 0 0 1 5 0"}],["path",{d:"M8 12h4"}],["path",{d:"M8 16h7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rs=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 7v4"}],["path",{d:"M7.998 9.003a5 5 0 1 0 8-.005"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W2=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Is=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M22 2 2 22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nk=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"9",x2:"15",y1:"15",y2:"9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zk=[["circle",{cx:"12",cy:"12",r:"6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jk=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Es=[["circle",{cx:"12",cy:"12",r:"10"}],["rect",{x:"9",y:"9",width:"6",height:"6",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bs=[["path",{d:"M17.925 20.056a6 6 0 0 0-11.851.001"}],["circle",{cx:"12",cy:"11",r:"4"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fs=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qs=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m15 9-6 6"}],["path",{d:"m9 9 6 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wk=[["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gk=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M11 9h4a2 2 0 0 0 2-2V3"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"M7 21v-4a2 2 0 0 1 2-2h4"}],["circle",{cx:"15",cy:"15",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kk=[["path",{d:"M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z"}],["path",{d:"M19.65 15.66A8 8 0 0 1 8.35 4.34"}],["path",{d:"m14 10-5.5 5.5"}],["path",{d:"M14 17.85V10H6.15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xk=[["path",{d:"m12.296 3.464 3.02 3.956"}],["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"m6.18 5.276 3.1 3.899"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jk=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"m9 14 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yk=[["path",{d:"M16 14v2.2l1.6 1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v.832"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2"}],["circle",{cx:"16",cy:"16",r:"6"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qk=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v4"}],["path",{d:"M21 14H11"}],["path",{d:"m15 10-4 4 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tw=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aw=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M9 14h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ew=[["path",{d:"M11 14h10"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v1.344"}],["path",{d:"m17 18 4-4-4-4"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Us=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5"}],["path",{d:"M16 4h2a2 2 0 0 1 1.73 1"}],["path",{d:"M8 18h1"}],["path",{d:"M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ns=[["path",{d:"M16 4h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21.34 15.664a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}],["path",{d:"M8 22H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sw=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M9 14h6"}],["path",{d:"M12 17v-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nw=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M9 12v-1h6v1"}],["path",{d:"M11 17h2"}],["path",{d:"M12 11v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ow=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"m15 11-6 6"}],["path",{d:"m9 11 6 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lw=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l2-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l-2-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l-4-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l2 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l-2 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l-4 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6H8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gw=[["path",{d:"M12 6v6l4 2"}],["path",{d:"M20 12v5"}],["path",{d:"M20 21h.01"}],["path",{d:"M21.25 8.2A10 10 0 1 0 16 21.16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xw=[["path",{d:"M12 6v6l2 1"}],["path",{d:"M12.337 21.994a10 10 0 1 1 9.588-8.767"}],["path",{d:"m14 18 4 4 4-4"}],["path",{d:"M18 14v8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bw=[["path",{d:"M12 6v6l1.5.8"}],["path",{d:"M12.338 21.994a10 10 0 1 1 9.587-8.767"}],["path",{d:"M14 18h8"}],["path",{d:"m18 22-4-4 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=[["path",{d:"M12 6v6l2 1"}],["path",{d:"M13.5 21.885A10 10 0 1 1 22 12"}],["path",{d:"M14 18h8"}],["path",{d:"m18 22 4-4-4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ww=[["path",{d:"M12 6v6l1.56.78"}],["path",{d:"M13.227 21.925a10 10 0 1 1 8.767-9.588"}],["path",{d:"m14 18 4-4 4 4"}],["path",{d:"M18 22v-8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aw=[["path",{d:"M12 6v6l4 2"}],["path",{d:"M22 12a10 10 0 1 0-11 9.95"}],["path",{d:"m22 16-5.5 5.5L14 19"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cw=[["path",{d:"M12 2a10 10 0 0 1 7.38 16.75"}],["path",{d:"M12 6v6l4 2"}],["path",{d:"M2.5 8.875a10 10 0 0 0-.5 3"}],["path",{d:"M2.83 16a10 10 0 0 0 2.43 3.4"}],["path",{d:"M4.636 5.235a10 10 0 0 1 .891-.857"}],["path",{d:"M8.644 21.42a10 10 0 0 0 7.631-.38"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hw=[["path",{d:"M12 6v6l3.644 1.822"}],["path",{d:"M16 19h6"}],["path",{d:"M19 16v6"}],["path",{d:"M21.92 13.267a10 10 0 1 0-8.653 8.653"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _w=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sw=[["path",{d:"M10 9.17a3 3 0 1 0 0 5.66"}],["path",{d:"M17 9.17a3 3 0 1 0 0 5.66"}],["rect",{x:"2",y:"5",width:"20",height:"14",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vw=[["path",{d:"M12 12v4"}],["path",{d:"M12 20h.01"}],["path",{d:"M8.128 16.949A7 7 0 1 1 15.71 8h1.79a1 1 0 0 1 0 9h-1.642"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $w=[["path",{d:"M21 15.251A4.5 4.5 0 0 0 17.5 8h-1.79A7 7 0 1 0 3 13.607"}],["path",{d:"M7 11v4h4"}],["path",{d:"M8 19a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5 4.82 4.82 0 0 0-3.41 1.41L7 15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lw=[["path",{d:"m17 15-5.5 5.5L9 18"}],["path",{d:"M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tw=[["path",{d:"m10.852 19.772-.383.924"}],["path",{d:"m13.148 14.228.383-.923"}],["path",{d:"M13.148 19.772a3 3 0 1 0-2.296-5.544l-.383-.923"}],["path",{d:"m13.53 20.696-.382-.924a3 3 0 1 1-2.296-5.544"}],["path",{d:"m14.772 15.852.923-.383"}],["path",{d:"m14.772 18.148.923.383"}],["path",{d:"M4.2 15.1a7 7 0 1 1 9.93-9.858A7 7 0 0 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.2"}],["path",{d:"m9.228 15.852-.923-.383"}],["path",{d:"m9.228 18.148-.923.383"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zs=[["path",{d:"M12 13v8l-4-4"}],["path",{d:"m12 21 4-4"}],["path",{d:"M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 19v1"}],["path",{d:"M8 14v1"}],["path",{d:"M16 19v1"}],["path",{d:"M16 14v1"}],["path",{d:"M12 21v1"}],["path",{d:"M12 16v1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ow=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v2"}],["path",{d:"M8 14v2"}],["path",{d:"M16 20h.01"}],["path",{d:"M8 20h.01"}],["path",{d:"M12 16v2"}],["path",{d:"M12 22h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rw=[["path",{d:"M11 20v2"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}],["path",{d:"M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24"}],["path",{d:"M7 19v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iw=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ew=[["path",{d:"M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057"}],["path",{d:"M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"m9.2 22 3-7"}],["path",{d:"m9 13-3 7"}],["path",{d:"m17 13-3 7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uw=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24"}],["path",{d:"M11 20v2"}],["path",{d:"M7 19v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nw=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zw=[["path",{d:"m17 18-1.535 1.605a5 5 0 0 1-8-1.5"}],["path",{d:"M17 22v-4h-4"}],["path",{d:"M20.996 15.251A4.5 4.5 0 0 0 17.495 8h-1.79a7 7 0 1 0-12.709 5.607"}],["path",{d:"M7 10v4h4"}],["path",{d:"m7 14 1.535-1.605a5 5 0 0 1 8 1.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const js=[["path",{d:"M12 13v8"}],["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"m8 17 4-4 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ww=[["path",{d:"M17.5 12a1 1 0 1 1 0 9H9.006a7 7 0 1 1 6.702-9z"}],["path",{d:"M21.832 9A3 3 0 0 0 19 7h-2.207a5.5 5.5 0 0 0-10.72.61"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gw=[["path",{d:"M16.17 7.83 2 22"}],["path",{d:"M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12"}],["path",{d:"m7.83 7.83 8.34 8.34"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kw=[["path",{d:"M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z"}],["path",{d:"M12 17.66L12 22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ws=[["path",{d:"m18 16 4-4-4-4"}],["path",{d:"m6 8-4 4 4 4"}],["path",{d:"m14.5 4-5 16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xw=[["path",{d:"m16 18 6-6-6-6"}],["path",{d:"m8 6-6 6 6 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=[["path",{d:"M11 10.27 7 3.34"}],["path",{d:"m11 13.73-4 6.93"}],["path",{d:"M12 22v-2"}],["path",{d:"M12 2v2"}],["path",{d:"M14 12h8"}],["path",{d:"m17 20.66-1-1.73"}],["path",{d:"m17 3.34-1 1.73"}],["path",{d:"M2 12h2"}],["path",{d:"m20.66 17-1.73-1"}],["path",{d:"m20.66 7-1.73 1"}],["path",{d:"m3.34 17 1.73-1"}],["path",{d:"m3.34 7 1.73 1"}],["circle",{cx:"12",cy:"12",r:"2"}],["circle",{cx:"12",cy:"12",r:"8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yw=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qw=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48"}],["path",{d:"M15 6h1v4"}],["path",{d:"m6.134 14.768.866-.5 2 3.464"}],["circle",{cx:"16",cy:"8",r:"6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gs=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 3v18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G2=[["path",{d:"M10.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.5"}],["path",{d:"m14.3 19.6 1-.4"}],["path",{d:"M15 3v7.5"}],["path",{d:"m15.2 16.9-.9-.3"}],["path",{d:"m16.6 21.7.3-.9"}],["path",{d:"m16.8 15.3-.4-1"}],["path",{d:"m19.1 15.2.3-.9"}],["path",{d:"m19.6 21.7-.4-1"}],["path",{d:"m20.7 16.8 1-.4"}],["path",{d:"m21.7 19.4-.9-.3"}],["path",{d:"M9 3v18"}],["circle",{cx:"18",cy:"18",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ks=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 3v18"}],["path",{d:"M15 3v18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tA=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7.5 3v18"}],["path",{d:"M12 3v18"}],["path",{d:"M16.5 3v18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aA=[["path",{d:"M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"m7 15 3 3"}],["path",{d:"m7 21 3-3H5a2 2 0 0 1-2-2v-2"}],["rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"}],["rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eA=[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sA=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nA=[["path",{d:"M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"}],["path",{d:"M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z"}],["path",{d:"M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z"}],["path",{d:"M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oA=[["rect",{width:"14",height:"8",x:"5",y:"2",rx:"2"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6 18h2"}],["path",{d:"M12 18h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lA=[["path",{d:"M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"}],["path",{d:"M20 16a8 8 0 1 0-16 0"}],["path",{d:"M12 4v4"}],["path",{d:"M10 4h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iA=[["rect",{x:"2",y:"6",width:"20",height:"8",rx:"1"}],["path",{d:"M17 14v7"}],["path",{d:"M7 14v7"}],["path",{d:"M17 3v3"}],["path",{d:"M7 3v3"}],["path",{d:"M10 14 2.3 6.3"}],["path",{d:"m14 6 7.7 7.7"}],["path",{d:"m8 6 8 8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cA=[["path",{d:"m20.9 18.55-8-15.98a1 1 0 0 0-1.8 0l-8 15.98"}],["ellipse",{cx:"12",cy:"19",rx:"9",ry:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hA=[["path",{d:"M16 2v2"}],["path",{d:"M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"}],["path",{d:"M8 2v2"}],["circle",{cx:"12",cy:"11",r:"3"}],["rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xs=[["path",{d:"M16 2v2"}],["path",{d:"M17.915 22a6 6 0 0 0-12 0"}],["path",{d:"M8 2v2"}],["circle",{cx:"12",cy:"12",r:"4"}],["rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rA=[["path",{d:"M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z"}],["path",{d:"M10 21.9V14L2.1 9.1"}],["path",{d:"m10 14 11.9-6.9"}],["path",{d:"M14 19.8v-8.1"}],["path",{d:"M18 17.5V9.4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dA=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 18a6 6 0 0 0 0-12v12z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pA=[["path",{d:"M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"}],["path",{d:"M8.5 8.5v.01"}],["path",{d:"M16 15.5v.01"}],["path",{d:"M12 12v.01"}],["path",{d:"M11 17v.01"}],["path",{d:"M7 14v.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uA=[["path",{d:"M2 12h20"}],["path",{d:"M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"m4 8 16-4"}],["path",{d:"m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MA=[["path",{d:"m12 15 2 2 4-4"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vA=[["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fA=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mA=[["line",{x1:"12",x2:"18",y1:"18",y2:"12"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yA=[["line",{x1:"12",x2:"18",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"18",y2:"12"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gA=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xA=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.17 14.83a4 4 0 1 0 0-5.66"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bA=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M14.83 14.83a4 4 0 1 1 0-5.66"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kA=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4"}],["path",{d:"m9 10-5 5 5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wA=[["path",{d:"m15 10 5 5-5 5"}],["path",{d:"M4 4v7a4 4 0 0 0 4 4h12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AA=[["path",{d:"m14 15-5 5-5-5"}],["path",{d:"M20 4h-7a4 4 0 0 0-4 4v12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CA=[["path",{d:"M14 9 9 4 4 9"}],["path",{d:"M20 20h-7a4 4 0 0 1-4-4V4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HA=[["path",{d:"m10 15 5 5 5-5"}],["path",{d:"M4 4h7a4 4 0 0 1 4 4v12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _A=[["path",{d:"m10 9 5-5 5 5"}],["path",{d:"M4 20h7a4 4 0 0 0 4-4V4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SA=[["path",{d:"M20 20v-7a4 4 0 0 0-4-4H4"}],["path",{d:"M9 14 4 9l5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VA=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $A=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M4 20v-7a4 4 0 0 1 4-4h12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LA=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M10 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1"}],["path",{d:"M17 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TA=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PA=[["path",{d:"M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97 11 11 0 0 1 .132-6.487"}],["path",{d:"M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352 11 11 0 0 0-6.486.132"}],["path",{d:"M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42"}],["path",{d:"M5 18a3 4 0 0 0 3 4 2 2 0 0 0 2-2 10 10 0 0 1 1.42-5.14"}],["path",{d:"M8.709 2.554a10 10 0 0 0-6.155 6.155 1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DA=[["path",{d:"M6 2v14a2 2 0 0 0 2 2h14"}],["path",{d:"M18 22V8a2 2 0 0 0-2-2H2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OA=[["path",{d:"M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zA=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"}],["path",{d:"M5 21h14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RA=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IA=[["path",{d:"M10 22v-8"}],["path",{d:"M2.336 8.89 10 14l11.715-7.029"}],["path",{d:"M22 14a2 2 0 0 1-.971 1.715l-10 6a2 2 0 0 1-2.138-.05l-6-4A2 2 0 0 1 2 16v-6a2 2 0 0 1 .971-1.715l10-6a2 2 0 0 1 2.138.05l6 4A2 2 0 0 1 22 8z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EA=[["circle",{cx:"12",cy:"12",r:"8"}],["line",{x1:"3",x2:"6",y1:"3",y2:"6"}],["line",{x1:"21",x2:"18",y1:"3",y2:"6"}],["line",{x1:"3",x2:"6",y1:"21",y2:"18"}],["line",{x1:"21",x2:"18",y1:"21",y2:"18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BA=[["path",{d:"m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8"}],["path",{d:"M5 8h14"}],["path",{d:"M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0"}],["path",{d:"m12 8 1-6h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FA=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}],["path",{d:"M3 5v14a9 3 0 0 0 18 0V5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qA=[["path",{d:"M11 11.31c1.17.56 1.54 1.69 3.5 1.69 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"M11.75 18c.35.5 1.45 1 2.75 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["path",{d:"M2 6h4"}],["path",{d:"M7 3a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1L10 4a1 1 0 0 0-1-1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UA=[["path",{d:"m16 19 3 3 3-3"}],["path",{d:"M19 16v6"}],["path",{d:"M21 12.536V5"}],["path",{d:"M3 12A9 3 0 0 0 15.182 14.806"}],["path",{d:"M3 5V19A9 3 0 0 0 13.318 21.968"}],["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NA=[["path",{d:"M19 22v-6"}],["path",{d:"M21 12.536V5"}],["path",{d:"m22 19-3-3-3 3"}],["path",{d:"M3 12A9 3 0 0 0 14.457 14.886"}],["path",{d:"M3 5V19A9 3 0 0 0 13.318 21.968"}],["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZA=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}],["path",{d:"M3 12a9 3 0 0 0 5 2.69"}],["path",{d:"M21 9.3V5"}],["path",{d:"M3 5v14a9 3 0 0 0 6.47 2.88"}],["path",{d:"M12 12v4h4"}],["path",{d:"M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jA=[["path",{d:"m16 19 2 2 4-4"}],["path",{d:"M21 13.127V5"}],["path",{d:"M3 12A9 3 0 0 0 21 12"}],["path",{d:"M3 5V19A9 3 0 0 0 13.318 21.968"}],["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WA=[["path",{d:"M21 15V5"}],["path",{d:"M22 19h-6"}],["path",{d:"M3 12A9 3 0 0 0 21 12"}],["path",{d:"M3 5V19A9 3 0 0 0 13.318 21.968"}],["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GA=[["path",{d:"M19 16v6"}],["path",{d:"M21 12.536V5"}],["path",{d:"M22 19h-6"}],["path",{d:"M3 12A9 3 0 0 0 15.1824 14.8061"}],["path",{d:"M3 5V19A9 3 0 0 0 13.318 21.968"}],["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KA=[["path",{d:"M21 11.693V5"}],["path",{d:"m22 22-1.875-1.875"}],["path",{d:"M3 12a9 3 0 0 0 8.697 2.998"}],["path",{d:"M3 5v14a9 3 0 0 0 9.28 2.999"}],["circle",{cx:"18",cy:"18",r:"3"}],["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XA=[["path",{d:"m17 17 5 5"}],["path",{d:"M19.323 13.744A9 3 0 0 0 21 12"}],["path",{d:"M21 13.127V5"}],["path",{d:"m22 17-5 5"}],["path",{d:"M3 12A9 3 0 0 0 13.563 14.954"}],["path",{d:"M3 5V19A9 3 0 0 0 13 21.981"}],["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JA=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}],["path",{d:"M3 5V19A9 3 0 0 0 15 21.84"}],["path",{d:"M21 5V8"}],["path",{d:"M21 12L18 17H22L19 22"}],["path",{d:"M3 12A9 3 0 0 0 14.59 14.87"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YA=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5"}],["path",{d:"M3 12A9 3 0 0 0 21 12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QA=[["path",{d:"M10 18h10"}],["path",{d:"m17 21 3-3-3-3"}],["path",{d:"M3 11h.01"}],["rect",{x:"15",y:"3",width:"5",height:"8",rx:"2.5"}],["rect",{x:"6",y:"3",width:"5",height:"8",rx:"2.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tC=[["path",{d:"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"}],["path",{d:"m12 9 6 6"}],["path",{d:"m18 9-6 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aC=[["path",{d:"m13 21-3-3 3-3"}],["path",{d:"M20 18H10"}],["path",{d:"M3 11h.01"}],["rect",{x:"6",y:"3",width:"5",height:"8",rx:"2.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eC=[["path",{d:"M10.162 3.167A10 10 0 0 0 2 13a2 2 0 0 0 4 0v-1a2 2 0 0 1 4 0v4a2 2 0 0 0 4 0v-4a2 2 0 0 1 4 0v1a2 2 0 0 0 4-.006 10 10 0 0 0-8.161-9.826"}],["path",{d:"M20.804 14.869a9 9 0 0 1-17.608 0"}],["circle",{cx:"12",cy:"4",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sC=[["circle",{cx:"19",cy:"19",r:"2"}],["circle",{cx:"5",cy:"5",r:"2"}],["path",{d:"M6.48 3.66a10 10 0 0 1 13.86 13.86"}],["path",{d:"m6.41 6.41 11.18 11.18"}],["path",{d:"M3.66 6.48a10 10 0 0 0 13.86 13.86"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nC=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z"}],["path",{d:"M8 12h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Js=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"}],["path",{d:"M9.2 9.2h.01"}],["path",{d:"m14.5 9.5-5 5"}],["path",{d:"M14.7 14.8h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oC=[["path",{d:"M12 8v8"}],["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z"}],["path",{d:"M8 12h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lC=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iC=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"M12 12h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cC=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"M15 9h.01"}],["path",{d:"M9 15h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hC=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"M16 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M8 16h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rC=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"M16 8h.01"}],["path",{d:"M8 8h.01"}],["path",{d:"M8 16h.01"}],["path",{d:"M16 16h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dC=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"M16 8h.01"}],["path",{d:"M8 8h.01"}],["path",{d:"M8 16h.01"}],["path",{d:"M16 16h.01"}],["path",{d:"M12 12h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pC=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"M16 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M16 16h.01"}],["path",{d:"M8 8h.01"}],["path",{d:"M8 12h.01"}],["path",{d:"M8 16h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uC=[["path",{d:"M12 3v14"}],["path",{d:"M5 10h14"}],["path",{d:"M5 21h14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MC=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 14h.01"}],["path",{d:"M15 6h.01"}],["path",{d:"M18 9h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vC=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 12h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fC=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mC=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["circle",{cx:"12",cy:"12",r:"5"}],["path",{d:"M12 12h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yC=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gC=[["path",{d:"M15 2c-1.35 1.5-2.092 3-2.5 4.5L14 8"}],["path",{d:"m17 6-2.891-2.891"}],["path",{d:"M2 15c3.333-3 6.667-3 10-3"}],["path",{d:"m2 2 20 20"}],["path",{d:"m20 9 .891.891"}],["path",{d:"M22 9c-1.5 1.35-3 2.092-4.5 2.5l-1-1"}],["path",{d:"M3.109 14.109 4 15"}],["path",{d:"m6.5 12.5 1 1"}],["path",{d:"m7 18 2.891 2.891"}],["path",{d:"M9 22c1.35-1.5 2.092-3 2.5-4.5L10 16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xC=[["path",{d:"m10 16 1.5 1.5"}],["path",{d:"m14 8-1.5-1.5"}],["path",{d:"M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"}],["path",{d:"m16.5 10.5 1 1"}],["path",{d:"m17 6-2.891-2.891"}],["path",{d:"M2 15c6.667-6 13.333 0 20-6"}],["path",{d:"m20 9 .891.891"}],["path",{d:"M3.109 14.109 4 15"}],["path",{d:"m6.5 12.5 1 1"}],["path",{d:"m7 18 2.891 2.891"}],["path",{d:"M9 22c1.798-1.998 2.518-3.995 2.807-5.993"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bC=[["circle",{cx:"12",cy:"6",r:"1"}],["line",{x1:"5",x2:"19",y1:"12",y2:"12"}],["circle",{cx:"12",cy:"18",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kC=[["path",{d:"M2 8h20"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M6 16h12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wC=[["path",{d:"M11.25 16.25h1.5L12 17z"}],["path",{d:"M16 14v.5"}],["path",{d:"M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309"}],["path",{d:"M8 14v.5"}],["path",{d:"M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AC=[["line",{x1:"12",x2:"12",y1:"2",y2:"22"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CC=[["path",{d:"M20.5 10a2.5 2.5 0 0 1-2.4-3H18a2.95 2.95 0 0 1-2.6-4.4 10 10 0 1 0 6.3 7.1c-.3.2-.8.3-1.2.3"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HC=[["path",{d:"M10 12h.01"}],["path",{d:"M18 9V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h8"}],["path",{d:"M20 17v-2a2 2 0 1 0-4 0v2"}],["rect",{x:"14",y:"17",width:"8",height:"5",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _C=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SC=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VC=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $C=[["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LC=[["path",{d:"m12.99 6.74 1.93 3.44"}],["path",{d:"M19.136 12a10 10 0 0 1-14.271 0"}],["path",{d:"m21 21-2.16-3.84"}],["path",{d:"m3 21 8.02-14.26"}],["circle",{cx:"12",cy:"5",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TC=[["path",{d:"M10 11h.01"}],["path",{d:"M14 6h.01"}],["path",{d:"M18 6h.01"}],["path",{d:"M6.5 13.1h.01"}],["path",{d:"M22 5c0 9-4 12-6 12s-6-3-6-12c0-2 2-3 6-3s6 1 6 3"}],["path",{d:"M17.4 9.9c-.8.8-2 .8-2.8 0"}],["path",{d:"M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7"}],["path",{d:"M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PC=[["path",{d:"M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z"}],["path",{d:"M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8"}],["path",{d:"M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3"}],["path",{d:"M18 6h4"}],["path",{d:"m5 10-2 8"}],["path",{d:"m7 18 2-8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DC=[["path",{d:"M10 10 7 7"}],["path",{d:"m10 14-3 3"}],["path",{d:"m14 10 3-3"}],["path",{d:"m14 14 3 3"}],["path",{d:"M14.205 4.139a4 4 0 1 1 5.439 5.863"}],["path",{d:"M19.637 14a4 4 0 1 1-5.432 5.868"}],["path",{d:"M4.367 10a4 4 0 1 1 5.438-5.862"}],["path",{d:"M9.795 19.862a4 4 0 1 1-5.429-5.873"}],["rect",{x:"10",y:"8",width:"4",height:"8",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OC=[["path",{d:"M18.715 13.186C18.29 11.858 17.384 10.607 16 9.5c-2-1.6-3.5-4-4-6.5a10.7 10.7 0 0 1-.884 2.586"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.795 8.797A11 11 0 0 1 8 9.5C6 11.1 5 13 5 15a7 7 0 0 0 13.222 3.208"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zC=[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RC=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IC=[["path",{d:"m2 2 8 8"}],["path",{d:"m22 2-8 8"}],["ellipse",{cx:"12",cy:"9",rx:"10",ry:"5"}],["path",{d:"M7 13.4v7.9"}],["path",{d:"M12 14v8"}],["path",{d:"M17 13.4v7.9"}],["path",{d:"M2 9v8a10 5 0 0 0 20 0V9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EC=[["path",{d:"M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23"}],["path",{d:"m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BC=[["path",{d:"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"}],["path",{d:"m2.5 21.5 1.4-1.4"}],["path",{d:"m20.1 3.9 1.4-1.4"}],["path",{d:"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"}],["path",{d:"m9.6 14.4 4.8-4.8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FC=[["path",{d:"M6 18.5a3.5 3.5 0 1 0 7 0c0-1.57.92-2.52 2.04-3.46"}],["path",{d:"M6 8.5c0-.75.13-1.47.36-2.14"}],["path",{d:"M8.8 3.15A6.5 6.5 0 0 1 19 8.5c0 1.63-.44 2.81-1.09 3.76"}],["path",{d:"M12.5 6A2.5 2.5 0 0 1 15 8.5M10 13a2 2 0 0 0 1.82-1.18"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qC=[["path",{d:"M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"}],["path",{d:"M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UC=[["path",{d:"M7 3.34V5a3 3 0 0 0 3 3"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M12 2a10 10 0 1 0 9.54 13"}],["path",{d:"M20 6V4a2 2 0 1 0-4 0v2"}],["rect",{width:"8",height:"5",x:"14",y:"6",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ys=[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NC=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a7 7 0 1 0 10 10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZC=[["circle",{cx:"11.5",cy:"12.5",r:"3.5"}],["path",{d:"M3 8c0-3.5 2.5-6 6.5-6 5 0 4.83 3 7.5 5s5 2 5 6c0 4.5-2.5 6.5-7 6.5-2.5 0-2.5 2.5-6 2.5s-7-2-7-5.5c0-3 1.5-3 1.5-5C3.5 10 3 9 3 8Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jC=[["path",{d:"m2 2 20 20"}],["path",{d:"M20 14.347V14c0-6-4-12-8-12-1.078 0-2.157.436-3.157 1.19"}],["path",{d:"M6.206 6.21C4.871 8.4 4 11.2 4 14a8 8 0 0 0 14.568 4.568"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WC=[["ellipse",{cx:"12",cy:"12",rx:"10",ry:"6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GC=[["path",{d:"M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qs=[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"12",cy:"5",r:"1"}],["circle",{cx:"12",cy:"19",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tn=[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KC=[["path",{d:"M5 15a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0"}],["path",{d:"M5 9a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XC=[["line",{x1:"5",x2:"19",y1:"9",y2:"9"}],["line",{x1:"5",x2:"19",y1:"15",y2:"15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JC=[["line",{x1:"5",x2:"19",y1:"9",y2:"9"}],["line",{x1:"5",x2:"19",y1:"15",y2:"15"}],["line",{x1:"19",x2:"5",y1:"5",y2:"19"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YC=[["path",{d:"m15 20 3-3h2a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2l3 3z"}],["path",{d:"M6 8v1"}],["path",{d:"M10 8v1"}],["path",{d:"M14 8v1"}],["path",{d:"M18 8v1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QC=[["path",{d:"M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"}],["path",{d:"m5.082 11.09 8.828 8.828"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tH=[["path",{d:"M4 10h12"}],["path",{d:"M4 14h9"}],["path",{d:"M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aH=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eH=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sH=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nH=[["path",{d:"m15 18-.722-3.25"}],["path",{d:"M2 8a10.645 10.645 0 0 0 20 0"}],["path",{d:"m20 15-1.726-2.05"}],["path",{d:"m4 15 1.726-2.05"}],["path",{d:"m9 18 .722-3.25"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oH=[["path",{d:"M13.054 18.946a11 11 0 0 1-2.11 0"}],["path",{d:"M13.054 5.054a11 11 0 0 0-2.11-.001"}],["path",{d:"M17.072 6.274a11 11 0 0 1 1.753 1.173"}],["path",{d:"M18.825 16.552a11 11 0 0 1-1.753 1.174"}],["path",{d:"M2.514 13.303a11 11 0 0 1-.452-.954 1 1 0 0 1 0-.697 11 11 0 0 1 .45-.955"}],["path",{d:"M21.485 10.697a11 11 0 0 1 .453.955 1 1 0 0 1 0 .697 11 11 0 0 1-.453.954"}],["path",{d:"M5.173 7.448a11 11 0 0 1 1.753-1.174"}],["path",{d:"M6.926 17.726a11 11 0 0 1-1.753-1.174"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lH=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iH=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cH=[["path",{d:"M12 16h.01"}],["path",{d:"M16 16h.01"}],["path",{d:"M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"}],["path",{d:"M8 16h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hH=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rH=[["path",{d:"M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z"}],["path",{d:"M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dH=[["path",{d:"M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"}],["path",{d:"M16 8 2 22"}],["path",{d:"M17.5 15H9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pH=[["path",{d:"M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}],["path",{d:"M6 8h4"}],["path",{d:"M6 18h4"}],["path",{d:"m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}],["path",{d:"M14 8h4"}],["path",{d:"M14 18h4"}],["path",{d:"m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uH=[["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M12 2v4"}],["path",{d:"m6.8 15-3.5 2"}],["path",{d:"m20.7 7-3.5 2"}],["path",{d:"M6.8 9 3.3 7"}],["path",{d:"m20.7 17-3.5-2"}],["path",{d:"m9 22 3-8 3 8"}],["path",{d:"M8 22h8"}],["path",{d:"M18 18.7a9 9 0 1 0-12 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MH=[["path",{d:"M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 12v-1"}],["path",{d:"M8 18v-2"}],["path",{d:"M8 7V6"}],["circle",{cx:"8",cy:"20",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const an=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m8 18 4-4"}],["path",{d:"M8 10v8h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const en=[["path",{d:"M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.3"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m7.69 16.479 1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88"}],["circle",{cx:"6",cy:"14",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vH=[["path",{d:"M14.5 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.8"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M11.7 14.2 7 17l-4.7-2.8"}],["path",{d:"M3 13.1a2 2 0 0 0-.999 1.76v3.24a2 2 0 0 0 .969 1.78L6 21.7a2 2 0 0 0 2.03.01L11 19.9a2 2 0 0 0 1-1.76V14.9a2 2 0 0 0-.97-1.78L8 11.3a2 2 0 0 0-2.03-.01z"}],["path",{d:"M7 17v5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sn=[["path",{d:"M14 22h4a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M5 14a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1 1 1 0 0 1 1 1v2a1 1 0 0 0 1 1"}],["path",{d:"M9 22a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-2a1 1 0 0 0-1-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nn=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const on=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 18v-2"}],["path",{d:"M12 18v-4"}],["path",{d:"M16 18v-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ln=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 18v-1"}],["path",{d:"M12 18v-6"}],["path",{d:"M16 18v-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cn=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m16 13-3.5 3.5-2-2L8 17"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hn=[["path",{d:"M15.941 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.512"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M4.017 11.512a6 6 0 1 0 8.466 8.475"}],["path",{d:"M9 16a1 1 0 0 1-1-1v-4c0-.552.45-1.008.995-.917a6 6 0 0 1 4.922 4.922c.091.544-.365.995-.917.995z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m9 15 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rn=[["path",{d:"M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m14 20 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mH=[["path",{d:"M16 22h2a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v2.85"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 14v2.2l1.6 1"}],["circle",{cx:"8",cy:"16",r:"6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dn=[["path",{d:"M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m5 16-3 3 3 3"}],["path",{d:"m9 22 3-3-3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 12.5 8 15l2 2.5"}],["path",{d:"m14 12.5 2 2.5-2 2.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pn=[["path",{d:"M15 8a1 1 0 0 1-1-1V2a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8z"}],["path",{d:"M20 8v12a2 2 0 0 1-2 2h-4.182"}],["path",{d:"m3.305 19.53.923-.382"}],["path",{d:"M4 10.592V4a2 2 0 0 1 2-2h8"}],["path",{d:"m4.228 16.852-.924-.383"}],["path",{d:"m5.852 15.228-.383-.923"}],["path",{d:"m5.852 20.772-.383.924"}],["path",{d:"m8.148 15.228.383-.923"}],["path",{d:"m8.53 21.696-.382-.924"}],["path",{d:"m9.773 16.852.922-.383"}],["path",{d:"m9.773 19.148.922.383"}],["circle",{cx:"7",cy:"18",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M9 10h6"}],["path",{d:"M12 13V7"}],["path",{d:"M9 17h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xH=[["path",{d:"M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 16h2v6"}],["path",{d:"M10 22h4"}],["rect",{x:"2",y:"16",width:"4",height:"6",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 18v-6"}],["path",{d:"m9 15 3 3 3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const un=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K2=[["path",{d:"M4 6.835V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-.343"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M2 19a2 2 0 0 1 4 0v1a2 2 0 0 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 0 1-4 0v-1a2 2 0 0 1 4 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kH=[["path",{d:"M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v7"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M3.62 18.8A2.25 2.25 0 1 1 7 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a1 1 0 0 1-1.507 0z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["circle",{cx:"10",cy:"12",r:"2"}],["path",{d:"m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AH=[["path",{d:"M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M2 15h10"}],["path",{d:"m9 18 3-3-3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mn=[["path",{d:"M4 9.8V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M9 17v-2a2 2 0 0 0-4 0v2"}],["rect",{width:"8",height:"5",x:"3",y:"17",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vn=[["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M4 12v6"}],["path",{d:"M4 14h2"}],["path",{d:"M9.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fn=[["path",{d:"M20 14V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M14 18h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CH=[["path",{d:"M11.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v10.35"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 20v-7l3 1.474"}],["circle",{cx:"6",cy:"20",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M9 15h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _H=[["path",{d:"M4.226 20.925A2 2 0 0 0 6 22h12a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.127"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m5 11-3 3"}],["path",{d:"m5 17-3-3h10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mn=[["path",{d:"M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z"}],["path",{d:"M14.487 7.858A1 1 0 0 1 14 7V2"}],["path",{d:"M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516"}],["path",{d:"M8 18h1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yn=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M15.033 13.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56v-4.704a.645.645 0 0 1 .967-.56z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gn=[["path",{d:"M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xn=[["path",{d:"M11.35 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5.35"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M14 19h6"}],["path",{d:"M17 16v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M9 15h6"}],["path",{d:"M12 18v-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bn=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M12 17h.01"}],["path",{d:"M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VH=[["path",{d:"M20 10V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h4.35"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M16 14a2 2 0 0 0-2 2"}],["path",{d:"M16 22a2 2 0 0 1-2-2"}],["path",{d:"M20 14a2 2 0 0 1 2 2"}],["path",{d:"M20 22a2 2 0 0 0 2-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kn=[["path",{d:"M11.1 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.589 3.588A2.4 2.4 0 0 1 20 8v3.25"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m21 22-2.88-2.88"}],["circle",{cx:"16",cy:"17",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $H=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["circle",{cx:"11.5",cy:"14.5",r:"2.5"}],["path",{d:"M13.3 16.3 15 18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wn=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 15h.01"}],["path",{d:"M11.5 13.5a2.5 2.5 0 0 1 0 3"}],["path",{d:"M15 12a5 5 0 0 1 0 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 12h8"}],["path",{d:"M10 11v2"}],["path",{d:"M8 17h8"}],["path",{d:"M14 16v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 13h2"}],["path",{d:"M14 13h2"}],["path",{d:"M8 17h2"}],["path",{d:"M14 17h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PH=[["path",{d:"M11 21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1"}],["path",{d:"M16 16a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1"}],["path",{d:"M21 6a2 2 0 0 0-.586-1.414l-2-2A2 2 0 0 0 17 2h-3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m8 16 2-2-2-2"}],["path",{d:"M12 18h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OH=[["path",{d:"M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m10 18 3-3-3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const An=[["path",{d:"M12 22h6a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M3 16v-1.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 .5.5V16"}],["path",{d:"M6 22h2"}],["path",{d:"M7 14v8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M11 18h2"}],["path",{d:"M12 12v6"}],["path",{d:"M9 13v-.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 12v6"}],["path",{d:"m15 15-3-3-3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M16 22a4 4 0 0 0-8 0"}],["circle",{cx:"12",cy:"15",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cn=[["path",{d:"M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m10 17.843 3.033-1.755a.64.64 0 0 1 .967.56v4.704a.65.65 0 0 1-.967.56L10 20.157"}],["rect",{width:"7",height:"6",x:"3",y:"16",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BH=[["path",{d:"M4 11.55V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-1.95"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 15a5 5 0 0 1 0 6"}],["path",{d:"M8 14.502a.5.5 0 0 0-.826-.381l-1.893 1.631a1 1 0 0 1-.651.243H3.5a.5.5 0 0 0-.5.501v3.006a.5.5 0 0 0 .5.501h1.129a1 1 0 0 1 .652.243l1.893 1.633a.5.5 0 0 0 .826-.38z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hn=[["path",{d:"M11 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m15 17 5 5"}],["path",{d:"m20 17-5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m14.5 12.5-5 5"}],["path",{d:"m9.5 12.5 5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UH=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NH=[["path",{d:"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"}],["path",{d:"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z"}],["path",{d:"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _n=[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02"}],["path",{d:"M2 12a10 10 0 0 1 18-6"}],["path",{d:"M2 16h.01"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZH=[["path",{d:"M15 6.5V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.5"}],["path",{d:"M9 18h8"}],["path",{d:"M18 3h-3"}],["path",{d:"M11 3a6 6 0 0 0-6 6v11"}],["path",{d:"M5 13h4"}],["path",{d:"M17 10a4 4 0 0 0-8 0v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jH=[["path",{d:"M18 12.47v.03m0-.5v.47m-.475 5.056A6.744 6.744 0 0 1 15 18c-3.56 0-7.56-2.53-8.5-6 .348-1.28 1.114-2.433 2.121-3.38m3.444-2.088A8.802 8.802 0 0 1 15 6c3.56 0 6.06 2.54 7 6-.309 1.14-.786 2.177-1.413 3.058"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33m7.48-4.372A9.77 9.77 0 0 1 16 6.07m0 11.86a9.77 9.77 0 0 1-1.728-3.618"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98M8.53 3h5.27a2 2 0 0 1 1.98 1.67l.23 1.4M2 2l20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WH=[["path",{d:"M2 16s9-15 20-4C11 23 2 8 2 8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GH=[["path",{d:"M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"}],["path",{d:"M18 12v.5"}],["path",{d:"M16 17.93a9.77 9.77 0 0 1 0-11.86"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"}],["path",{d:"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KH=[["path",{d:"m17.586 11.414-5.93 5.93a1 1 0 0 1-8-8l3.137-3.137a.707.707 0 0 1 1.207.5V10"}],["path",{d:"M20.414 8.586 22 7"}],["circle",{cx:"19",cy:"10",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XH=[["path",{d:"M4 11h1"}],["path",{d:"M8 15a2 2 0 0 1-4 0V3a1 1 0 0 1 1-1h.5C14 2 20 9 20 18v4"}],["circle",{cx:"18",cy:"18",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JH=[["path",{d:"M16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}],["path",{d:"m2 2 20 20"}],["path",{d:"M4 22V4"}],["path",{d:"M7.656 2H8c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10.347"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YH=[["path",{d:"M18 22V2.8a.8.8 0 0 0-1.17-.71L5.45 7.78a.8.8 0 0 0 0 1.44L18 15.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QH=[["path",{d:"M6 22V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t_=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a_=[["path",{d:"M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C8 4.5 11 2 12 2Z"}],["path",{d:"m5 22 14-4"}],["path",{d:"m5 18 14 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e_=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s_=[["path",{d:"M11.652 6H18"}],["path",{d:"M12 13v1"}],["path",{d:"M16 16v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V6"}],["path",{d:"m2 2 20 20"}],["path",{d:"M7.649 2H17a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8a4 4 0 0 0-.55 1.007"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n_=[["path",{d:"M12 13v1"}],["path",{d:"M17 2a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8A4 4 0 0 0 16 12v8a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V3a1 1 0 0 1 1-1z"}],["path",{d:"M6 6h12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o_=[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"}],["path",{d:"M6.453 15h11.094"}],["path",{d:"M8.5 2h7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l_=[["path",{d:"M10 2v2.343"}],["path",{d:"M14 2v6.343"}],["path",{d:"m2 2 20 20"}],["path",{d:"M20 20a2 2 0 0 1-2 2H6a2 2 0 0 1-1.755-2.96l5.227-9.563"}],["path",{d:"M6.453 15H15"}],["path",{d:"M8.5 2h7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i_=[["path",{d:"M10 2v6.292a7 7 0 1 0 4 0V2"}],["path",{d:"M5 15h14"}],["path",{d:"M8.5 2h7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c_=[["path",{d:"m3 7 5 5-5 5V7"}],["path",{d:"m21 7-5 5 5 5V7"}],["path",{d:"M12 20v2"}],["path",{d:"M12 14v2"}],["path",{d:"M12 8v2"}],["path",{d:"M12 2v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h_=[["path",{d:"m17 3-5 5-5-5h10"}],["path",{d:"m17 21-5-5-5 5h10"}],["path",{d:"M4 12H2"}],["path",{d:"M10 12H8"}],["path",{d:"M16 12h-2"}],["path",{d:"M22 12h-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r_=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d_=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5"}],["path",{d:"M12 7.5V9"}],["path",{d:"M7.5 12H9"}],["path",{d:"M16.5 12H15"}],["path",{d:"M12 16.5V15"}],["path",{d:"m8 8 1.88 1.88"}],["path",{d:"M14.12 9.88 16 8"}],["path",{d:"m8 16 1.88-1.88"}],["path",{d:"M14.12 14.12 16 16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p_=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u_=[["path",{d:"M2 12h6"}],["path",{d:"M22 12h-6"}],["path",{d:"M12 2v2"}],["path",{d:"M12 8v2"}],["path",{d:"M12 14v2"}],["path",{d:"M12 20v2"}],["path",{d:"m19 9-3 3 3 3"}],["path",{d:"m5 15 3-3-3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M_=[["path",{d:"M12 22v-6"}],["path",{d:"M12 8V2"}],["path",{d:"M4 12H2"}],["path",{d:"M10 12H8"}],["path",{d:"M16 12h-2"}],["path",{d:"M22 12h-2"}],["path",{d:"m15 19-3-3-3 3"}],["path",{d:"m15 5-3 3-3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v_=[["circle",{cx:"15",cy:"19",r:"2"}],["path",{d:"M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1"}],["path",{d:"M15 11v-1"}],["path",{d:"M15 17v-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f_=[["path",{d:"M12 6v8l3-3 3 3V6"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m_=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"m9 13 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_=[["path",{d:"M16 14v2.2l1.6 1"}],["path",{d:"M7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2"}],["circle",{cx:"16",cy:"16",r:"6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g_=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"M2 10h20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x_=[["path",{d:"M10 10.5 8 13l2 2.5"}],["path",{d:"m14 10.5 2 2.5-2 2.5"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sn=[["path",{d:"M10.3 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.98a2 2 0 0 1 1.69.9l.66 1.2A2 2 0 0 0 12 6h8a2 2 0 0 1 2 2v3.3"}],["path",{d:"m14.305 19.53.923-.382"}],["path",{d:"m15.228 16.852-.923-.383"}],["path",{d:"m16.852 15.228-.383-.923"}],["path",{d:"m16.852 20.772-.383.924"}],["path",{d:"m19.148 15.228.383-.923"}],["path",{d:"m19.53 21.696-.382-.924"}],["path",{d:"m20.772 16.852.924-.383"}],["path",{d:"m20.772 19.148.924.383"}],["circle",{cx:"18",cy:"18",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=[["path",{d:"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"}],["circle",{cx:"12",cy:"13",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"M12 10v6"}],["path",{d:"m15 13-3 3-3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w_=[["path",{d:"M18 19a5 5 0 0 1-5-5v8"}],["path",{d:"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"}],["circle",{cx:"13",cy:"12",r:"2"}],["circle",{cx:"20",cy:"19",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A_=[["circle",{cx:"12",cy:"13",r:"2"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"M14 13h3"}],["path",{d:"M7 13h3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C_=[["path",{d:"M10.638 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.417"}],["path",{d:"M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=[["path",{d:"M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1"}],["path",{d:"M2 13h10"}],["path",{d:"m9 16 3-3-3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const __=[["path",{d:"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"}],["path",{d:"M8 10v4"}],["path",{d:"M12 10v2"}],["path",{d:"M16 10v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S_=[["path",{d:"M13 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.36"}],["path",{d:"M19 12v6"}],["path",{d:"M19 14h2"}],["circle",{cx:"19",cy:"20",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_=[["rect",{width:"8",height:"5",x:"14",y:"17",rx:"1"}],["path",{d:"M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5"}],["path",{d:"M20 17v-2a2 2 0 1 0-4 0v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=[["path",{d:"M9 13h6"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=[["path",{d:"m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2"}],["circle",{cx:"14",cy:"15",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T_=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P_=[["path",{d:"M2 7.5V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-1.5"}],["path",{d:"M2 13h10"}],["path",{d:"m5 10-3 3 3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vn=[["path",{d:"M2 11.5V5a2 2 0 0 1 2-2h3.9c.7 0 1.3.3 1.7.9l.8 1.2c.4.6 1 .9 1.7.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9.5"}],["path",{d:"M11.378 13.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D_=[["path",{d:"M12 10v6"}],["path",{d:"M9 13h6"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O_=[["path",{d:"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"}],["circle",{cx:"12",cy:"13",r:"2"}],["path",{d:"M12 15v5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z_=[["circle",{cx:"11.5",cy:"12.5",r:"2.5"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"M13.3 14.3 15 16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R_=[["path",{d:"M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1"}],["path",{d:"m21 21-1.9-1.9"}],["circle",{cx:"17",cy:"17",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I_=[["path",{d:"M2 9.35V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7"}],["path",{d:"m8 16 3-3-3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E_=[["path",{d:"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5"}],["path",{d:"M12 10v4h4"}],["path",{d:"m12 14 1.535-1.605a5 5 0 0 1 8 1.5"}],["path",{d:"M22 22v-4h-4"}],["path",{d:"m22 18-1.535 1.605a5 5 0 0 1-8-1.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B_=[["path",{d:"M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"}],["path",{d:"M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"}],["path",{d:"M3 5a2 2 0 0 0 2 2h3"}],["path",{d:"M3 3v13a2 2 0 0 0 2 2h3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F_=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"M12 10v6"}],["path",{d:"m9 13 3-3 3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U_=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"m9.5 10.5 5 5"}],["path",{d:"m14.5 10.5-5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=[["path",{d:"M20 5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z"}],["path",{d:"M3 8.268a2 2 0 0 0-1 1.738V19a2 2 0 0 0 2 2h11a2 2 0 0 0 1.732-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=[["path",{d:"M12 12H5a2 2 0 0 0-2 2v5"}],["path",{d:"M15 19h7"}],["path",{d:"M16 19V2"}],["path",{d:"M6 12V7a2 2 0 0 1 2-2h2.172a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 16 10.828"}],["path",{d:"M7 19h4"}],["circle",{cx:"13",cy:"19",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=[["path",{d:"M4 14h6"}],["path",{d:"M4 2h10"}],["rect",{x:"4",y:"18",width:"16",height:"4",rx:"1"}],["rect",{x:"4",y:"6",width:"16",height:"4",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=[["path",{d:"m15 17 5-5-5-5"}],["path",{d:"M4 18v-2a4 4 0 0 1 4-4h12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M16 16s-1.5-2-4-2-4 2-4 2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["rect",{width:"10",height:"8",x:"7",y:"8",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=[["path",{d:"M13.354 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l1.218-1.348"}],["path",{d:"M16 6h6"}],["path",{d:"M19 3v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 9h11"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $n=[["path",{d:"M12.531 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l.427-.473"}],["path",{d:"m16.5 3.5 5 5"}],["path",{d:"m21.5 3.5-5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ln=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M2 7v10"}],["path",{d:"M6 5v14"}],["rect",{width:"12",height:"18",x:"10",y:"3",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M2 3v18"}],["rect",{width:"12",height:"18",x:"6",y:"3",rx:"2"}],["path",{d:"M22 3v18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["rect",{width:"18",height:"14",x:"3",y:"3",rx:"2"}],["path",{d:"M4 21h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 21h1"}],["path",{d:"M19 21h1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M7 2h10"}],["path",{d:"M5 6h14"}],["rect",{width:"18",height:"12",x:"3",y:"10",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M3 2h18"}],["rect",{width:"18",height:"12",x:"3",y:"6",rx:"2"}],["path",{d:"M3 22h18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M11.146 15.854a1.207 1.207 0 0 1 1.708 0l1.56 1.56A2 2 0 0 1 15 18.828V21a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2.172a2 2 0 0 1 .586-1.414z"}],["path",{d:"M18.828 15a2 2 0 0 1-1.414-.586l-1.56-1.56a1.207 1.207 0 0 1 0-1.708l1.56-1.56A2 2 0 0 1 18.828 9H21a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1z"}],["path",{d:"M6.586 14.414A2 2 0 0 1 5.172 15H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2.172a2 2 0 0 1 1.414.586l1.56 1.56a1.207 1.207 0 0 1 0 1.708z"}],["path",{d:"M9 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.172a2 2 0 0 1-.586 1.414l-1.56 1.56a1.207 1.207 0 0 1-1.708 0l-1.56-1.56A2 2 0 0 1 9 5.172z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["line",{x1:"6",x2:"10",y1:"12",y2:"12"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"15",x2:"15.01",y1:"13",y2:"13"}],["line",{x1:"18",x2:"18.01",y1:"11",y2:"11"}],["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381"}],["path",{d:"m16 16 6-6"}],["path",{d:"m21.5 10.5-8-8"}],["path",{d:"m8 8 6-6"}],["path",{d:"m8.5 7.5 8 8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M9 10h.01"}],["path",{d:"M15 10h.01"}],["path",{d:"M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"M11.5 21a7.5 7.5 0 1 1 7.35-9"}],["path",{d:"M13 12V3"}],["path",{d:"M4 21h16"}],["path",{d:"M9 12V3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M12 7v14"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M15 6a9 9 0 0 0-9 9V3"}],["path",{d:"M21 18h-6"}],["circle",{cx:"18",cy:"6",r:"3"}],["circle",{cx:"6",cy:"18",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["path",{d:"M6 3v12"}],["path",{d:"M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"}],["path",{d:"M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"}],["path",{d:"M15 6a9 9 0 0 0-9 9"}],["path",{d:"M18 15v6"}],["path",{d:"M21 18h-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M15 6a9 9 0 0 0-9 9V3"}],["circle",{cx:"18",cy:"6",r:"3"}],["circle",{cx:"6",cy:"18",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tn=[["circle",{cx:"12",cy:"12",r:"3"}],["line",{x1:"3",x2:"9",y1:"12",y2:"12"}],["line",{x1:"15",x2:"21",y1:"12",y2:"12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["path",{d:"M12 3v6"}],["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M12 15v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["circle",{cx:"5",cy:"6",r:"3"}],["path",{d:"M12 6h5a2 2 0 0 1 2 2v7"}],["path",{d:"m15 9-3-3 3-3"}],["circle",{cx:"19",cy:"18",r:"3"}],["path",{d:"M12 18H7a2 2 0 0 1-2-2V9"}],["path",{d:"m9 15 3 3-3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["circle",{cx:"18",cy:"18",r:"3"}],["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7"}],["path",{d:"M11 18H8a2 2 0 0 1-2-2V9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["circle",{cx:"12",cy:"18",r:"3"}],["circle",{cx:"6",cy:"6",r:"3"}],["circle",{cx:"18",cy:"6",r:"3"}],["path",{d:"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"}],["path",{d:"M12 12v3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["circle",{cx:"5",cy:"6",r:"3"}],["path",{d:"M5 9v6"}],["circle",{cx:"5",cy:"18",r:"3"}],["path",{d:"M12 3v18"}],["circle",{cx:"19",cy:"6",r:"3"}],["path",{d:"M16 15.7A9 9 0 0 0 19 9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["circle",{cx:"18",cy:"18",r:"3"}],["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M6 21V9a9 9 0 0 0 9 9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M12 6h4a2 2 0 0 1 2 2v7"}],["path",{d:"M6 12v9"}],["path",{d:"M9 3 3 9"}],["path",{d:"M9 9 3 3"}],["circle",{cx:"18",cy:"18",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["circle",{cx:"5",cy:"6",r:"3"}],["path",{d:"M5 9v12"}],["circle",{cx:"19",cy:"18",r:"3"}],["path",{d:"m15 9-3-3 3-3"}],["path",{d:"M12 6h5a2 2 0 0 1 2 2v7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M6 9v12"}],["path",{d:"m21 3-6 6"}],["path",{d:"m21 9-6-6"}],["path",{d:"M18 11.5V15"}],["circle",{cx:"18",cy:"18",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["circle",{cx:"5",cy:"6",r:"3"}],["path",{d:"M5 9v12"}],["path",{d:"m15 9-3-3 3-3"}],["path",{d:"M12 6h5a2 2 0 0 1 2 2v3"}],["path",{d:"M19 15v6"}],["path",{d:"M22 18h-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M6 9v12"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v3"}],["path",{d:"M18 15v6"}],["path",{d:"M21 18h-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["circle",{cx:"18",cy:"18",r:"3"}],["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M18 6V5"}],["path",{d:"M18 11v-1"}],["line",{x1:"6",x2:"6",y1:"9",y2:"21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["circle",{cx:"18",cy:"18",r:"3"}],["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7"}],["line",{x1:"6",x2:"6",y1:"9",y2:"21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z"}],["path",{d:"M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["circle",{cx:"6",cy:"15",r:"4"}],["circle",{cx:"18",cy:"15",r:"4"}],["path",{d:"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M2.5 13 5 7c.7-1.3 1.4-2 3-2"}],["path",{d:"M21.5 13 19 7c-.7-1.3-1.5-2-3-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["path",{d:"m15 6 2 2 4-4"}],["path",{d:"M2 12h20A10 10 0 1 1 12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 4-10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20 10 10 0 1 0 9.542 13"}],["path",{d:"M2 12h8.5"}],["path",{d:"M20 6V4a2 2 0 1 0-4 0v2"}],["rect",{width:"8",height:"5",x:"14",y:"6",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["path",{d:"M10.114 4.462A14.5 14.5 0 0 1 12 2a10 10 0 0 1 9.313 13.643"}],["path",{d:"M15.557 15.556A14.5 14.5 0 0 1 12 22 10 10 0 0 1 4.929 4.929"}],["path",{d:"M15.892 10.234A14.5 14.5 0 0 0 12 2a10 10 0 0 0-3.643.687"}],["path",{d:"M17.656 12H22"}],["path",{d:"M19.071 19.071A10 10 0 0 1 12 22 14.5 14.5 0 0 1 8.44 8.45"}],["path",{d:"M2 12h10"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"m16 3 5 5"}],["path",{d:"M2 12h20A10 10 0 1 1 12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 4-10"}],["path",{d:"m21 3-5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"M12 13V2l8 4-8 4"}],["path",{d:"M20.561 10.222a9 9 0 1 1-12.55-5.29"}],["path",{d:"M8.002 9.997a5 5 0 1 0 8.9 2.02"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M2 17h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H2"}],["path",{d:"M2 21V3"}],["path",{d:"M7 17v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3"}],["circle",{cx:"16",cy:"11",r:"2"}],["circle",{cx:"8",cy:"11",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"}],["path",{d:"M22 10v6"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"M22 5V2l-5.89 5.89"}],["circle",{cx:"16.6",cy:"15.89",r:"3"}],["circle",{cx:"8.11",cy:"7.4",r:"3"}],["circle",{cx:"12.35",cy:"11.65",r:"3"}],["circle",{cx:"13.91",cy:"5.85",r:"3"}],["circle",{cx:"18.15",cy:"10.09",r:"3"}],["circle",{cx:"6.56",cy:"13.2",r:"3"}],["circle",{cx:"10.8",cy:"17.44",r:"3"}],["circle",{cx:"5",cy:"19",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pn=[["path",{d:"M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3"}],["path",{d:"m16 19 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dn=[["path",{d:"M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3"}],["path",{d:"M16 19h6"}],["path",{d:"M19 22v-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const On=[["path",{d:"M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3"}],["path",{d:"m16 16 5 5"}],["path",{d:"m16 21 5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zn=[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M15 3v18"}],["path",{d:"M3 12h18"}],["path",{d:"M9 3v18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X2=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}],["path",{d:"M9 3v18"}],["path",{d:"M15 3v18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qS=[["circle",{cx:"12",cy:"9",r:"1"}],["circle",{cx:"19",cy:"9",r:"1"}],["circle",{cx:"5",cy:"9",r:"1"}],["circle",{cx:"12",cy:"15",r:"1"}],["circle",{cx:"19",cy:"15",r:"1"}],["circle",{cx:"5",cy:"15",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["circle",{cx:"9",cy:"12",r:"1"}],["circle",{cx:"9",cy:"5",r:"1"}],["circle",{cx:"9",cy:"19",r:"1"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"15",cy:"5",r:"1"}],["circle",{cx:"15",cy:"19",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["circle",{cx:"12",cy:"5",r:"1"}],["circle",{cx:"19",cy:"5",r:"1"}],["circle",{cx:"5",cy:"5",r:"1"}],["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}],["circle",{cx:"12",cy:"19",r:"1"}],["circle",{cx:"19",cy:"19",r:"1"}],["circle",{cx:"5",cy:"19",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZS=[["path",{d:"M3 7V5c0-1.1.9-2 2-2h2"}],["path",{d:"M17 3h2c1.1 0 2 .9 2 2v2"}],["path",{d:"M21 17v2c0 1.1-.9 2-2 2h-2"}],["path",{d:"M7 21H5c-1.1 0-2-.9-2-2v-2"}],["rect",{width:"7",height:"5",x:"7",y:"7",rx:"1"}],["rect",{width:"7",height:"5",x:"10",y:"12",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jS=[["path",{d:"m11.9 12.1 4.514-4.514"}],["path",{d:"M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z"}],["path",{d:"m6 16 2 2"}],["path",{d:"M8.23 9.85A3 3 0 0 1 11 8a5 5 0 0 1 5 5 3 3 0 0 1-1.85 2.77l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4 6 6 0 0 1-6-6 4 4 0 0 1 4-4 2 2 0 0 0 1.85-1.23z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["path",{d:"M13.144 21.144A7.274 10.445 45 1 0 2.856 10.856"}],["path",{d:"M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288"}],["path",{d:"M16.565 10.435 18.6 8.4a2.501 2.501 0 1 0 1.65-4.65 2.5 2.5 0 1 0-4.66 1.66l-2.024 2.025"}],["path",{d:"m8.5 16.5-1-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"}],["path",{d:"m18 15 4-4"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=[["path",{d:"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"}],["path",{d:"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"}],["path",{d:"m2 16 6 6"}],["circle",{cx:"16",cy:"9",r:"2.9"}],["circle",{cx:"6",cy:"5",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["path",{d:"M12 16H4a2 2 0 1 1 0-4h16a2 2 0 1 1 0 4h-4.25"}],["path",{d:"M5 12a2 2 0 0 1-2-2 9 7 0 0 1 18 0 2 2 0 0 1-2 2"}],["path",{d:"M5 16a2 2 0 0 0-2 2 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 2 2 0 0 0-2-2q0 0 0 0"}],["path",{d:"m6.67 12 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JS=[["path",{d:"M12.035 17.012a3 3 0 0 0-3-3l-.311-.002a.72.72 0 0 1-.505-1.229l1.195-1.195A2 2 0 0 1 10.828 11H12a2 2 0 0 0 0-4H9.243a3 3 0 0 0-2.122.879l-2.707 2.707A4.83 4.83 0 0 0 3 14a8 8 0 0 0 8 8h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v2a2 2 0 1 0 4 0"}],["path",{d:"M13.888 9.662A2 2 0 0 0 17 8V5A2 2 0 1 0 13 5"}],["path",{d:"M9 5A2 2 0 1 0 5 5V10"}],["path",{d:"M9 7V4A2 2 0 1 1 13 4V7.268"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rn=[["path",{d:"M18 11.5V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4"}],["path",{d:"M14 10V8a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 9.9V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v5"}],["path",{d:"M6 14a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8 2 2 0 1 1 4 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=[["path",{d:"M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"}],["path",{d:"m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95"}],["path",{d:"m2 15 6 6"}],["path",{d:"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const In=[["path",{d:"M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14"}],["path",{d:"m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"}],["path",{d:"m2 13 6 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QS=[["path",{d:"M18 12.5V10a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4"}],["path",{d:"M14 11V9a2 2 0 1 0-4 0v2"}],["path",{d:"M10 10.5V5a2 2 0 1 0-4 0v9"}],["path",{d:"m7 15-1.76-1.76a2 2 0 0 0-2.83 2.82l3.6 3.6C7.5 21.14 9.2 22 12 22h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tV=[["path",{d:"M12 3V2"}],["path",{d:"m15.4 17.4 3.2-2.8a2 2 0 1 1 2.8 2.9l-3.6 3.3c-.7.8-1.7 1.2-2.8 1.2h-4c-1.1 0-2.1-.4-2.8-1.2l-1.302-1.464A1 1 0 0 0 6.151 19H5"}],["path",{d:"M2 14h12a2 2 0 0 1 0 4h-2"}],["path",{d:"M4 10h16"}],["path",{d:"M5 10a7 7 0 0 1 14 0"}],["path",{d:"M5 14v6a1 1 0 0 1-1 1H2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aV=[["path",{d:"M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z"}],["path",{d:"M8 11V6a4 4 0 0 1 8 0v5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eV=[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"}],["path",{d:"m21 3 1 11h-2"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"}],["path",{d:"M3 4h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sV=[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nV=[["path",{d:"M12 2v8"}],["path",{d:"m16 6-4 4-4-4"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 18h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oV=[["path",{d:"m16 6-4-4-4 4"}],["path",{d:"M12 2v8"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 18h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lV=[["path",{d:"M10 16h.01"}],["path",{d:"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}],["path",{d:"M21.946 12.013H2.054"}],["path",{d:"M6 16h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iV=[["path",{d:"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"}],["path",{d:"M14 6a6 6 0 0 1 6 6v3"}],["path",{d:"M4 15v-3a6 6 0 0 1 6-6"}],["rect",{x:"2",y:"15",width:"20",height:"4",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cV=[["line",{x1:"4",x2:"20",y1:"9",y2:"9"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hV=[["path",{d:"M14 18a2 2 0 0 0-4 0"}],["path",{d:"m19 11-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11"}],["path",{d:"M2 11h20"}],["circle",{cx:"17",cy:"18",r:"3"}],["circle",{cx:"7",cy:"18",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rV=[["path",{d:"m5.2 6.2 1.4 1.4"}],["path",{d:"M2 13h2"}],["path",{d:"M20 13h2"}],["path",{d:"m17.4 7.6 1.4-1.4"}],["path",{d:"M22 17H2"}],["path",{d:"M22 21H2"}],["path",{d:"M16 13a4 4 0 0 0-8 0"}],["path",{d:"M12 5V2.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dV=[["path",{d:"M10 12H6"}],["path",{d:"M10 15V9"}],["path",{d:"M14 14.5a.5.5 0 0 0 .5.5h1a2.5 2.5 0 0 0 2.5-2.5v-1A2.5 2.5 0 0 0 15.5 9h-1a.5.5 0 0 0-.5.5z"}],["path",{d:"M6 15V9"}],["rect",{x:"2",y:"5",width:"20",height:"14",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pV=[["path",{d:"M22 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h1l2 2h12l2-2h1a1 1 0 0 0 1-1Z"}],["path",{d:"M7.5 12h9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uV=[["path",{d:"M4 12h8"}],["path",{d:"M4 18V6"}],["path",{d:"M12 18V6"}],["path",{d:"m17 12 3-2v8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MV=[["path",{d:"M4 12h8"}],["path",{d:"M4 18V6"}],["path",{d:"M12 18V6"}],["path",{d:"M21 18h-4c0-4 4-3 4-6 0-1.5-2-2.5-4-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vV=[["path",{d:"M4 12h8"}],["path",{d:"M4 18V6"}],["path",{d:"M12 18V6"}],["path",{d:"M17.5 10.5c1.7-1 3.5 0 3.5 1.5a2 2 0 0 1-2 2"}],["path",{d:"M17 17.5c2 1.5 4 .3 4-1.5a2 2 0 0 0-2-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fV=[["path",{d:"M12 18V6"}],["path",{d:"M17 10v3a1 1 0 0 0 1 1h3"}],["path",{d:"M21 10v8"}],["path",{d:"M4 12h8"}],["path",{d:"M4 18V6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mV=[["path",{d:"M4 12h8"}],["path",{d:"M4 18V6"}],["path",{d:"M12 18V6"}],["path",{d:"M17 13v-3h4"}],["path",{d:"M17 17.7c.4.2.8.3 1.3.3 1.5 0 2.7-1.1 2.7-2.5S19.8 13 18.3 13H17"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yV=[["path",{d:"M4 12h8"}],["path",{d:"M4 18V6"}],["path",{d:"M12 18V6"}],["circle",{cx:"19",cy:"16",r:"2"}],["path",{d:"M20 10c-2 2-3 3.5-3 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gV=[["path",{d:"M6 12h12"}],["path",{d:"M6 20V4"}],["path",{d:"M18 20V4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xV=[["path",{d:"M21 14h-1.343"}],["path",{d:"M9.128 3.47A9 9 0 0 1 21 12v3.343"}],["path",{d:"m2 2 20 20"}],["path",{d:"M20.414 20.414A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3"}],["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bV=[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kV=[["path",{d:"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"}],["path",{d:"M21 16v2a4 4 0 0 1-4 4h-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wV=[["path",{d:"M12.409 5.824c-.702.792-1.15 1.496-1.415 2.166l2.153 2.156a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 15"}],["path",{d:"M13.508 20.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.677.6.6 0 0 0 .818.001A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AV=[["path",{d:"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CV=[["path",{d:"m14.876 18.99-1.368 1.323a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.244 1.572"}],["path",{d:"M15 15h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HV=[["path",{d:"M10.5 4.893a5.5 5.5 0 0 1 1.091.931.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 1.872-1.002 3.356-2.187 4.655"}],["path",{d:"m16.967 16.967-3.459 3.346a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 2.747-4.761"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _V=[["path",{d:"m14.479 19.374-.971.939a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.219 1.49"}],["path",{d:"M15 15h6"}],["path",{d:"M18 12v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SV=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}],["path",{d:"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VV=[["path",{d:"m15.5 12.5 5 5"}],["path",{d:"m20.5 12.5-5 5"}],["path",{d:"M21.955 8.774a5.5 5.5 0 0 0-9.546-2.95.6.6 0 0 1-.818 0A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.508 5.332a2 2 0 0 0 2.57.352"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $V=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LV=[["path",{d:"M11 8c2-3-2-3 0-6"}],["path",{d:"M15.5 8c2-3-2-3 0-6"}],["path",{d:"M6 10h.01"}],["path",{d:"M6 14h.01"}],["path",{d:"M10 16v-4"}],["path",{d:"M14 16v-4"}],["path",{d:"M18 16v-4"}],["path",{d:"M20 6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3"}],["path",{d:"M5 20v2"}],["path",{d:"M19 20v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TV=[["path",{d:"M11 17v4"}],["path",{d:"M14 3v8a2 2 0 0 0 2 2h5.865"}],["path",{d:"M17 17v4"}],["path",{d:"M18 17a4 4 0 0 0 4-4 8 6 0 0 0-8-6 6 5 0 0 0-6 5v3a2 2 0 0 0 2 2z"}],["path",{d:"M2 10v5"}],["path",{d:"M6 3h16"}],["path",{d:"M7 21h14"}],["path",{d:"M8 13H2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PV=[["path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DV=[["path",{d:"m9 11-6 6v3h9l3-3"}],["path",{d:"m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OV=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zV=[["path",{d:"M10.82 16.12c1.69.6 3.91.79 5.18.85.28.01.53-.09.7-.27"}],["path",{d:"M11.14 20.57c.52.24 2.44 1.12 4.08 1.37.46.06.86-.25.9-.71.12-1.52-.3-3.43-.5-4.28"}],["path",{d:"M16.13 21.05c1.65.63 3.68.84 4.87.91a.9.9 0 0 0 .7-.26"}],["path",{d:"M17.99 5.52a20.83 20.83 0 0 1 3.15 4.5.8.8 0 0 1-.68 1.13c-1.17.1-2.5.02-3.9-.25"}],["path",{d:"M20.57 11.14c.24.52 1.12 2.44 1.37 4.08.04.3-.08.59-.31.75"}],["path",{d:"M4.93 4.93a10 10 0 0 0-.67 13.4c.35.43.96.4 1.17-.12.69-1.71 1.07-5.07 1.07-6.71 1.34.45 3.1.9 4.88.62a.85.85 0 0 0 .48-.24"}],["path",{d:"M5.52 17.99c1.05.95 2.91 2.42 4.5 3.15a.8.8 0 0 0 1.13-.68c.2-2.34-.33-5.3-1.57-8.28"}],["path",{d:"M8.35 2.68a10 10 0 0 1 9.98 1.58c.43.35.4.96-.12 1.17-1.5.6-4.3.98-6.07 1.05"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RV=[["path",{d:"M10.82 16.12c1.69.6 3.91.79 5.18.85.55.03 1-.42.97-.97-.06-1.27-.26-3.5-.85-5.18"}],["path",{d:"M11.5 6.5c1.64 0 5-.38 6.71-1.07.52-.2.55-.82.12-1.17A10 10 0 0 0 4.26 18.33c.35.43.96.4 1.17-.12.69-1.71 1.07-5.07 1.07-6.71 1.34.45 3.1.9 4.88.62a.88.88 0 0 0 .73-.74c.3-2.14-.15-3.5-.61-4.88"}],["path",{d:"M15.62 16.95c.2.85.62 2.76.5 4.28a.77.77 0 0 1-.9.7 16.64 16.64 0 0 1-4.08-1.36"}],["path",{d:"M16.13 21.05c1.65.63 3.68.84 4.87.91a.9.9 0 0 0 .96-.96 17.68 17.68 0 0 0-.9-4.87"}],["path",{d:"M16.94 15.62c.86.2 2.77.62 4.29.5a.77.77 0 0 0 .7-.9 16.64 16.64 0 0 0-1.36-4.08"}],["path",{d:"M17.99 5.52a20.82 20.82 0 0 1 3.15 4.5.8.8 0 0 1-.68 1.13c-2.33.2-5.3-.32-8.27-1.57"}],["path",{d:"M4.93 4.93 3 3a.7.7 0 0 1 0-1"}],["path",{d:"M9.58 12.18c1.24 2.98 1.77 5.95 1.57 8.28a.8.8 0 0 1-1.13.68 20.82 20.82 0 0 1-4.5-3.15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IV=[["path",{d:"M12 7v4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M14 9h-4"}],["path",{d:"M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2"}],["path",{d:"M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EV=[["path",{d:"M10 22v-6.57"}],["path",{d:"M12 11h.01"}],["path",{d:"M12 7h.01"}],["path",{d:"M14 15.43V22"}],["path",{d:"M15 16a5 5 0 0 0-6 0"}],["path",{d:"M16 11h.01"}],["path",{d:"M16 7h.01"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 7h.01"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BV=[["path",{d:"M5 22h14"}],["path",{d:"M5 2h14"}],["path",{d:"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"}],["path",{d:"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FV=[["path",{d:"M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qV=[["path",{d:"M12.35 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v2.35"}],["path",{d:"M14.8 12.4A1 1 0 0 0 14 12h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M15 18h6"}],["path",{d:"M18 15v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UV=[["path",{d:"M10 12V8.964"}],["path",{d:"M14 12V8.964"}],["path",{d:"M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z"}],["path",{d:"M8.5 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NV=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const En=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bn=[["path",{d:"M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6m-4 4h8m-4-3v3M5.14 11a3.5 3.5 0 1 1 6.71 0"}],["path",{d:"M12.14 11a3.5 3.5 0 1 1 6.71 0"}],["path",{d:"M15.5 6.5a3.5 3.5 0 1 0-7 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fn=[["path",{d:"m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11"}],["path",{d:"M17 7A5 5 0 0 0 7 7"}],["path",{d:"M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZV=[["path",{d:"M13.5 8h-3"}],["path",{d:"m15 2-1 2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3"}],["path",{d:"M16.899 22A5 5 0 0 0 7.1 22"}],["path",{d:"m9 2 3 6"}],["circle",{cx:"12",cy:"15",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jV=[["path",{d:"M16 10h2"}],["path",{d:"M16 14h2"}],["path",{d:"M6.17 15a3 3 0 0 1 5.66 0"}],["circle",{cx:"9",cy:"11",r:"2"}],["rect",{x:"2",y:"5",width:"20",height:"14",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WV=[["path",{d:"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"}],["path",{d:"m14 19 3 3v-5.5"}],["path",{d:"m17 22 3-3"}],["circle",{cx:"9",cy:"9",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GV=[["path",{d:"M21 9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"}],["line",{x1:"16",x2:"22",y1:"5",y2:"5"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KV=[["line",{x1:"2",x2:"22",y1:"2",y2:"22"}],["path",{d:"M10.41 10.41a2 2 0 1 1-2.83-2.83"}],["line",{x1:"13.5",x2:"6",y1:"13.5",y2:"21"}],["line",{x1:"18",x2:"21",y1:"12",y2:"15"}],["path",{d:"M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59"}],["path",{d:"M21 15V5a2 2 0 0 0-2-2H9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XV=[["path",{d:"M15 15.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z"}],["path",{d:"M21 12.17V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"}],["path",{d:"m6 21 5-5"}],["circle",{cx:"9",cy:"9",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JV=[["path",{d:"M16 5h6"}],["path",{d:"M19 2v6"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}],["circle",{cx:"9",cy:"9",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YV=[["path",{d:"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"}],["path",{d:"m14 19.5 3-3 3 3"}],["path",{d:"M17 22v-5.5"}],["circle",{cx:"9",cy:"9",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QV=[["path",{d:"M16 3h5v5"}],["path",{d:"M17 21h2a2 2 0 0 0 2-2"}],["path",{d:"M21 12v3"}],["path",{d:"m21 3-5 5"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2"}],["path",{d:"m5 21 4.144-4.144a1.21 1.21 0 0 1 1.712 0L13 19"}],["path",{d:"M9 3h3"}],["rect",{x:"3",y:"11",width:"10",height:"10",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t$=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a$=[["path",{d:"m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"}],["path",{d:"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"}],["circle",{cx:"13",cy:"7",r:"1",fill:"currentColor"}],["rect",{x:"8",y:"2",width:"14",height:"14",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e$=[["path",{d:"M12 3v12"}],["path",{d:"m8 11 4 4 4-4"}],["path",{d:"M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s$=[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n$=[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o$=[["path",{d:"M6 3h12"}],["path",{d:"M6 8h12"}],["path",{d:"m6 13 8.5 8"}],["path",{d:"M6 13h3"}],["path",{d:"M9 13c6.667 0 6.667-10 0-10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l$=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i$=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 7h.01"}],["path",{d:"M17 7h.01"}],["path",{d:"M7 17h.01"}],["path",{d:"M17 17h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c$=[["line",{x1:"19",x2:"10",y1:"4",y2:"4"}],["line",{x1:"14",x2:"5",y1:"20",y2:"20"}],["line",{x1:"15",x2:"9",y1:"4",y2:"20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h$=[["path",{d:"m16 14 4 4-4 4"}],["path",{d:"M20 10a8 8 0 1 0-8 8h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r$=[["path",{d:"M4 10a8 8 0 1 1 8 8H4"}],["path",{d:"m8 22-4-4 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d$=[["path",{d:"M12 9.5V21m0-11.5L6 3m6 6.5L18 3"}],["path",{d:"M6 15h12"}],["path",{d:"M6 11h12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p$=[["path",{d:"M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2Z"}],["path",{d:"M6 15v-2"}],["path",{d:"M12 15V9"}],["circle",{cx:"12",cy:"6",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u$=[["path",{d:"M5 3v14"}],["path",{d:"M12 3v8"}],["path",{d:"M19 3v18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M$=[["path",{d:"M18 17a1 1 0 0 0-1 1v1a2 2 0 1 0 2-2z"}],["path",{d:"M20.97 3.61a.45.45 0 0 0-.58-.58C10.2 6.6 6.6 10.2 3.03 20.39a.45.45 0 0 0 .58.58C13.8 17.4 17.4 13.8 20.97 3.61"}],["path",{d:"m6.707 6.707 10.586 10.586"}],["path",{d:"M7 5a2 2 0 1 0-2 2h1a1 1 0 0 0 1-1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v$=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f$=[["path",{d:"M12.4 2.7a2.5 2.5 0 0 1 3.4 0l5.5 5.5a2.5 2.5 0 0 1 0 3.4l-3.7 3.7a2.5 2.5 0 0 1-3.4 0L8.7 9.8a2.5 2.5 0 0 1 0-3.4z"}],["path",{d:"m14 7 3 3"}],["path",{d:"m9.4 10.6-6.814 6.814A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m$=[["path",{d:"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"}],["path",{d:"m21 2-9.6 9.6"}],["circle",{cx:"7.5",cy:"15.5",r:"5.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y$=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M6 8h4"}],["path",{d:"M14 8h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M2 12h20"}],["path",{d:"M6 12v4"}],["path",{d:"M10 12v4"}],["path",{d:"M14 12v4"}],["path",{d:"M18 12v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g$=[["path",{d:"M 20 4 A2 2 0 0 1 22 6"}],["path",{d:"M 22 6 L 22 16.41"}],["path",{d:"M 7 16 L 16 16"}],["path",{d:"M 9.69 4 L 20 4"}],["path",{d:"M14 8h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"m2 2 20 20"}],["path",{d:"M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2"}],["path",{d:"M6 8h.01"}],["path",{d:"M8 12h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x$=[["path",{d:"M10 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M14 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M6 8h.01"}],["path",{d:"M7 16h10"}],["path",{d:"M8 12h.01"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b$=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k$=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w$=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A$=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C$=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H$=[["path",{d:"m12 8 6-3-6-3v10"}],["path",{d:"m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12"}],["path",{d:"m6.49 12.85 11.02 6.3"}],["path",{d:"M17.51 12.85 6.5 19.15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _$=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S$=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V$=[["path",{d:"m5 8 6 6"}],["path",{d:"m4 14 6-6 2-3"}],["path",{d:"M2 5h12"}],["path",{d:"M7 2h1"}],["path",{d:"m22 22-5-10-5 10"}],["path",{d:"M14 18h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $$=[["path",{d:"M2 20h20"}],["path",{d:"m9 10 2 2 4-4"}],["rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qn=[["rect",{width:"18",height:"12",x:"3",y:"4",rx:"2",ry:"2"}],["line",{x1:"2",x2:"22",y1:"20",y2:"20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L$=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T$=[["path",{d:"M7 22a5 5 0 0 1-2-4"}],["path",{d:"M7 16.93c.96.43 1.96.74 2.99.91"}],["path",{d:"M3.34 14A6.8 6.8 0 0 1 2 10c0-4.42 4.48-8 10-8s10 3.58 10 8a7.19 7.19 0 0 1-.33 2"}],["path",{d:"M5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"}],["path",{d:"M14.33 22h-.09a.35.35 0 0 1-.24-.32v-10a.34.34 0 0 1 .33-.34c.08 0 .15.03.21.08l7.34 6a.33.33 0 0 1-.21.59h-4.49l-2.57 3.85a.35.35 0 0 1-.28.14z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P$=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M18 13a6 6 0 0 1-6 5 6 6 0 0 1-6-5h12Z"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D$=[["path",{d:"M3.704 14.467a10 8 0 1 1 3.115 2.375"}],["path",{d:"M7 22a5 5 0 0 1-2-3.994"}],["circle",{cx:"5",cy:"16",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O$=[["path",{d:"M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74z"}],["path",{d:"m20 14.285 1.5.845a1 1 0 0 1 0 1.74L13 21.74a2 2 0 0 1-2 0l-8.5-4.87a1 1 0 0 1 0-1.74l1.5-.845"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z$=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 .83.18 2 2 0 0 0 .83-.18l8.58-3.9a1 1 0 0 0 0-1.832z"}],["path",{d:"M16 17h6"}],["path",{d:"M2.003 11.995a1 1 0 0 0 .597.915l8.58 3.91a2 2 0 0 0 .83.18"}],["path",{d:"M2.003 16.995a1 1 0 0 0 .597.915l8.58 3.91a2 2 0 0 0 .83.18 2 2 0 0 0 .83-.18l2.11-.96"}],["path",{d:"M22.018 12.004a1 1 0 0 1-.598.916l-.177.08"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R$=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 .83.18 2 2 0 0 0 .83-.18l8.58-3.9a1 1 0 0 0 0-1.831z"}],["path",{d:"M16 17h6"}],["path",{d:"M19 14v6"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 .825.178"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l2.116-.962"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Un=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I$=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E$=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B$=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}],["path",{d:"M14 4h7"}],["path",{d:"M14 9h7"}],["path",{d:"M14 15h7"}],["path",{d:"M14 20h7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F$=[["rect",{width:"7",height:"18",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q$=[["rect",{width:"18",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U$=[["rect",{width:"18",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"9",height:"7",x:"3",y:"14",rx:"1"}],["rect",{width:"5",height:"7",x:"16",y:"14",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N$=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z$=[["path",{d:"M2 22c1.25-.987 2.27-1.975 3.9-2.2a5.56 5.56 0 0 1 3.8 1.5 4 4 0 0 0 6.187-2.353 3.5 3.5 0 0 0 3.69-5.116A3.5 3.5 0 0 0 20.95 8 3.5 3.5 0 1 0 16 3.05a3.5 3.5 0 0 0-5.831 1.373 3.5 3.5 0 0 0-5.116 3.69 4 4 0 0 0-2.348 6.155C3.499 15.42 4.409 16.712 4.2 18.1 3.926 19.743 3.014 20.732 2 22"}],["path",{d:"M2 22 17 7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j$=[["path",{d:"M16 12h3a2 2 0 0 0 1.902-1.38l1.056-3.333A1 1 0 0 0 21 6H3a1 1 0 0 0-.958 1.287l1.056 3.334A2 2 0 0 0 5 12h3"}],["path",{d:"M18 6V3a1 1 0 0 0-1-1h-3"}],["rect",{width:"8",height:"12",x:"8",y:"10",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W$=[["path",{d:"M7 2a1 1 0 0 0-.8 1.6 14 14 0 0 1 0 16.8A1 1 0 0 0 7 22h10a1 1 0 0 0 .8-1.6 14 14 0 0 1 0-16.8A1 1 0 0 0 17 2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G$=[["path",{d:"M13.433 2a1 1 0 0 1 .824.448 18 18 0 0 1 0 19.104 1 1 0 0 1-.824.448h-2.866a1 1 0 0 1-.824-.448 18 18 0 0 1 0-19.104A1 1 0 0 1 10.567 2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K$=[["rect",{width:"8",height:"18",x:"3",y:"3",rx:"1"}],["path",{d:"M7 3v18"}],["path",{d:"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X$=[["path",{d:"m16 6 4 14"}],["path",{d:"M12 6v14"}],["path",{d:"M8 8v12"}],["path",{d:"M4 4v16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J$=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m4.93 4.93 4.24 4.24"}],["path",{d:"m14.83 9.17 4.24-4.24"}],["path",{d:"m14.83 14.83 4.24 4.24"}],["path",{d:"m9.17 14.83-4.24 4.24"}],["circle",{cx:"12",cy:"12",r:"4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y$=[["path",{d:"M14 12h2v8"}],["path",{d:"M14 20h4"}],["path",{d:"M6 12h4"}],["path",{d:"M6 20h4"}],["path",{d:"M8 20V8a4 4 0 0 1 7.464-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q$=[["path",{d:"M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5"}],["path",{d:"m2 2 20 20"}],["path",{d:"M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tL=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aL=[["path",{d:"M 3 12 L 15 12"}],["circle",{cx:"18",cy:"12",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eL=[["path",{d:"M7 3.5c5-2 7 2.5 3 4C1.5 10 2 15 5 16c5 2 9-10 14-7s.5 13.5-4 12c-5-2.5.5-11 6-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sL=[["path",{d:"M11 5h2"}],["path",{d:"M15 12h6"}],["path",{d:"M19 5h2"}],["path",{d:"M3 12h6"}],["path",{d:"M3 19h18"}],["path",{d:"M3 5h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nL=[["path",{d:"M9 17H7A5 5 0 0 1 7 7"}],["path",{d:"M15 7h2a5 5 0 0 1 4 8"}],["line",{x1:"8",x2:"12",y1:"12",y2:"12"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oL=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lL=[["path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"}],["path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iL=[["path",{d:"M16 5H3"}],["path",{d:"M16 12H3"}],["path",{d:"M11 19H3"}],["path",{d:"m15 18 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cL=[["path",{d:"M13 5h8"}],["path",{d:"M13 12h8"}],["path",{d:"M13 19h8"}],["path",{d:"m3 17 2 2 4-4"}],["path",{d:"m3 7 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hL=[["path",{d:"M3 5h8"}],["path",{d:"M3 12h8"}],["path",{d:"M3 19h8"}],["path",{d:"m15 5 3 3 3-3"}],["path",{d:"m15 19 3-3 3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rL=[["path",{d:"M3 5h8"}],["path",{d:"M3 12h8"}],["path",{d:"M3 19h8"}],["path",{d:"m15 8 3-3 3 3"}],["path",{d:"m15 16 3 3 3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dL=[["path",{d:"M10 5h11"}],["path",{d:"M10 12h11"}],["path",{d:"M10 19h11"}],["path",{d:"m3 10 3-3-3-3"}],["path",{d:"m3 20 3-3-3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pL=[["path",{d:"M16 5H3"}],["path",{d:"M16 12H3"}],["path",{d:"M9 19H3"}],["path",{d:"m16 16-3 3 3 3"}],["path",{d:"M21 5v12a2 2 0 0 1-2 2h-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uL=[["path",{d:"M12 5H2"}],["path",{d:"M6 12h12"}],["path",{d:"M9 19h6"}],["path",{d:"M16 5h6"}],["path",{d:"M19 8V2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ML=[["path",{d:"M2 5h20"}],["path",{d:"M6 12h12"}],["path",{d:"M9 19h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J2=[["path",{d:"M21 5H11"}],["path",{d:"M21 12H11"}],["path",{d:"M21 19H11"}],["path",{d:"m7 8-4 4 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y2=[["path",{d:"M21 5H11"}],["path",{d:"M21 12H11"}],["path",{d:"M21 19H11"}],["path",{d:"m3 8 4 4-4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vL=[["path",{d:"M16 5H3"}],["path",{d:"M11 12H3"}],["path",{d:"M16 19H3"}],["path",{d:"M21 12h-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fL=[["path",{d:"M16 5H3"}],["path",{d:"M11 12H3"}],["path",{d:"M11 19H3"}],["path",{d:"M21 16V5"}],["circle",{cx:"18",cy:"16",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mL=[["path",{d:"M11 5h10"}],["path",{d:"M11 12h10"}],["path",{d:"M11 19h10"}],["path",{d:"M4 4h1v5"}],["path",{d:"M4 9h2"}],["path",{d:"M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yL=[["path",{d:"M16 5H3"}],["path",{d:"M11 12H3"}],["path",{d:"M16 19H3"}],["path",{d:"M18 9v6"}],["path",{d:"M21 12h-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gL=[["path",{d:"M21 5H3"}],["path",{d:"M7 12H3"}],["path",{d:"M7 19H3"}],["path",{d:"M12 18a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L11 14"}],["path",{d:"M11 10v4h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xL=[["path",{d:"M3 19h18"}],["path",{d:"M15 12H3"}],["path",{d:"M9 5H3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bL=[["path",{d:"M3 5h6"}],["path",{d:"M3 12h13"}],["path",{d:"M3 19h13"}],["path",{d:"m16 8-3-3 3-3"}],["path",{d:"M21 19V7a2 2 0 0 0-2-2h-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kL=[["path",{d:"M15 12H3"}],["path",{d:"M3 5h18"}],["path",{d:"M9 19H3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wL=[["path",{d:"M13 5h8"}],["path",{d:"M13 12h8"}],["path",{d:"M13 19h8"}],["path",{d:"m3 17 2 2 4-4"}],["rect",{x:"3",y:"4",width:"6",height:"6",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AL=[["path",{d:"M8 5h13"}],["path",{d:"M13 12h8"}],["path",{d:"M13 19h8"}],["path",{d:"M3 10a2 2 0 0 0 2 2h3"}],["path",{d:"M3 5v12a2 2 0 0 0 2 2h3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CL=[["path",{d:"M21 5H3"}],["path",{d:"M10 12H3"}],["path",{d:"M10 19H3"}],["path",{d:"M15 12.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HL=[["path",{d:"M16 5H3"}],["path",{d:"M11 12H3"}],["path",{d:"M16 19H3"}],["path",{d:"m15.5 9.5 5 5"}],["path",{d:"m20.5 9.5-5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _L=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nn=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SL=[["path",{d:"M22 12a1 1 0 0 1-10 0 1 1 0 0 0-10 0"}],["path",{d:"M7 20.7a1 1 0 1 1 5-8.7 1 1 0 1 0 5-8.6"}],["path",{d:"M7 3.3a1 1 0 1 1 5 8.6 1 1 0 1 0 5 8.6"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VL=[["path",{d:"M12 2v4"}],["path",{d:"m16.2 7.8 2.9-2.9"}],["path",{d:"M18 12h4"}],["path",{d:"m16.2 16.2 2.9 2.9"}],["path",{d:"M12 18v4"}],["path",{d:"m4.9 19.1 2.9-2.9"}],["path",{d:"M2 12h4"}],["path",{d:"m4.9 4.9 2.9 2.9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $L=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LL=[["path",{d:"M12 19v3"}],["path",{d:"M12 2v3"}],["path",{d:"M18.89 13.24a7 7 0 0 0-8.13-8.13"}],["path",{d:"M19 12h3"}],["path",{d:"M2 12h3"}],["path",{d:"m2 2 20 20"}],["path",{d:"M7.05 7.05a7 7 0 0 0 9.9 9.9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TL=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zn=[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{width:"18",height:"12",x:"3",y:"10",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 9.33-2.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PL=[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jn=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DL=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OL=[["path",{d:"m10 17 5-5-5-5"}],["path",{d:"M15 12H3"}],["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zL=[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RL=[["path",{d:"M3 5h1"}],["path",{d:"M3 12h1"}],["path",{d:"M3 19h1"}],["path",{d:"M8 5h1"}],["path",{d:"M8 12h1"}],["path",{d:"M8 19h1"}],["path",{d:"M13 5h8"}],["path",{d:"M13 12h8"}],["path",{d:"M13 19h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IL=[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}],["path",{d:"M11 11a2 2 0 0 0 4 0 4 4 0 0 0-8 0 6 6 0 0 0 12 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EL=[["path",{d:"M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2"}],["path",{d:"M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14"}],["path",{d:"M10 20h4"}],["circle",{cx:"16",cy:"20",r:"2"}],["circle",{cx:"8",cy:"20",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BL=[["path",{d:"m12 15 4 4"}],["path",{d:"M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z"}],["path",{d:"m5 8 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FL=[["path",{d:"M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}],["path",{d:"m16 19 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qL=[["path",{d:"M22 15V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}],["path",{d:"M16 19h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UL=[["path",{d:"M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z"}],["path",{d:"m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NL=[["path",{d:"M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}],["path",{d:"M19 16v6"}],["path",{d:"M16 19h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZL=[["path",{d:"M22 12.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7.5"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}],["path",{d:"M18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"}],["circle",{cx:"18",cy:"18",r:"3"}],["path",{d:"m22 22-1.5-1.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wn=[["path",{d:"M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}],["path",{d:"M18 15.28c.2-.4.5-.8.9-1a2.1 2.1 0 0 1 2.6.4c.3.4.5.8.5 1.3 0 1.3-2 2-2 2"}],["path",{d:"M20 22v.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jL=[["path",{d:"M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h9"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}],["path",{d:"m17 17 4 4"}],["path",{d:"m21 17-4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WL=[["path",{d:"M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}],["path",{d:"M20 14v4"}],["path",{d:"M20 22v.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GL=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KL=[["path",{d:"M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4v8Z"}],["polyline",{points:"15,9 18,9 18,11"}],["path",{d:"M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2"}],["line",{x1:"6",x2:"7",y1:"10",y2:"10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XL=[["path",{d:"M17 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 1-1.732"}],["path",{d:"m22 5.5-6.419 4.179a2 2 0 0 1-2.162 0L7 5.5"}],["rect",{x:"7",y:"3",width:"15",height:"12",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JL=[["path",{d:"m11 19-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V14"}],["path",{d:"M15 5.764V14"}],["path",{d:"M21 18h-6"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YL=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["path",{d:"m9 10 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QL=[["path",{d:"M19.43 12.935c.357-.967.57-1.955.57-2.935a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32.197 32.197 0 0 0 .813-.728"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"m16 18 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tT=[["path",{d:"M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z"}],["path",{d:"M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2"}],["path",{d:"M18 22v-3"}],["circle",{cx:"10",cy:"10",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aT=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["path",{d:"M9 10h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eT=[["path",{d:"M18.977 14C19.6 12.701 20 11.343 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"M16 18h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sT=[["path",{d:"M12.75 7.09a3 3 0 0 1 2.16 2.16"}],["path",{d:"M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533"}],["path",{d:"M9.13 9.13a3 3 0 0 0 3.74 3.74"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gn=[["path",{d:"M17.97 9.304A8 8 0 0 0 2 10c0 4.69 4.887 9.562 7.022 11.468"}],["path",{d:"M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}],["circle",{cx:"10",cy:"10",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nT=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["path",{d:"M12 7v6"}],["path",{d:"M9 10h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oT=[["path",{d:"M19.914 11.105A7.298 7.298 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"M16 18h6"}],["path",{d:"M19 15v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lT=[["path",{d:"M 12.248 21.969 a 1 1 0 0 1 -0.849 -0.17 C 9.539 20.193 4 14.993 4 10 a 8 8 0 0 1 16 0 C 20 10.42 19.961 10.841 19.888 11.262"}],["path",{d:"m22 22-1.88-1.88"}],["circle",{cx:"12",cy:"10",r:"3"}],["circle",{cx:"18",cy:"18",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iT=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["path",{d:"m14.5 7.5-5 5"}],["path",{d:"m9.5 7.5 5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cT=[["path",{d:"M19.752 11.901A7.78 7.78 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 19 19 0 0 0 .09-.077"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"m21.5 15.5-5 5"}],["path",{d:"m21.5 20.5-5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hT=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rT=[["path",{d:"M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dT=[["path",{d:"m11 19-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V12"}],["path",{d:"M15 5.764V12"}],["path",{d:"M18 15v6"}],["path",{d:"M21 18h-6"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pT=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uT=[["path",{d:"m14 6 4 4"}],["path",{d:"M17 3h4v4"}],["path",{d:"m21 3-7.75 7.75"}],["circle",{cx:"9",cy:"15",r:"6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MT=[["path",{d:"M16 3h5v5"}],["path",{d:"m21 3-6.75 6.75"}],["circle",{cx:"10",cy:"14",r:"6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vT=[["path",{d:"M12 12 4.207 4.207A.707.707 0 0 1 4.707 3h14.586a.707.707 0 0 1 .5 1.207z"}],["path",{d:"M12 12v10"}],["path",{d:"M7 22h10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fT=[["path",{d:"M15 3h6v6"}],["path",{d:"m21 3-7 7"}],["path",{d:"m3 21 7-7"}],["path",{d:"M9 21H3v-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mT=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yT=[["path",{d:"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"}],["path",{d:"M11 12 5.12 2.2"}],["path",{d:"m13 12 5.88-9.8"}],["path",{d:"M8 7h8"}],["circle",{cx:"12",cy:"17",r:"5"}],["path",{d:"M12 18v-2h-.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gT=[["path",{d:"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"}],["path",{d:"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"}],["path",{d:"M8 6v8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xT=[["path",{d:"M11.636 6A13 13 0 0 0 19.4 3.2 1 1 0 0 1 21 4v11.344"}],["path",{d:"M14.378 14.357A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1"}],["path",{d:"m2 2 20 20"}],["path",{d:"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"}],["path",{d:"M8 8v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bT=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"8",x2:"16",y1:"15",y2:"15"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kT=[["path",{d:"M12 12v-2"}],["path",{d:"M12 18v-2"}],["path",{d:"M16 12v-2"}],["path",{d:"M16 18v-2"}],["path",{d:"M2 11h1.5"}],["path",{d:"M20 18v-2"}],["path",{d:"M20.5 11H22"}],["path",{d:"M4 18v-2"}],["path",{d:"M8 12v-2"}],["path",{d:"M8 18v-2"}],["rect",{x:"2",y:"6",width:"20",height:"10",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wT=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AT=[["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22"}],["path",{d:"m20 22-5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CT=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HT=[["path",{d:"m10 9-3 3 3 3"}],["path",{d:"m14 15 3-3-3-3"}],["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _T=[["path",{d:"M10.1 2.182a10 10 0 0 1 3.8 0"}],["path",{d:"M13.9 21.818a10 10 0 0 1-3.8 0"}],["path",{d:"M17.609 3.72a10 10 0 0 1 2.69 2.7"}],["path",{d:"M2.182 13.9a10 10 0 0 1 0-3.8"}],["path",{d:"M20.28 17.61a10 10 0 0 1-2.7 2.69"}],["path",{d:"M21.818 10.1a10 10 0 0 1 0 3.8"}],["path",{d:"M3.721 6.391a10 10 0 0 1 2.7-2.69"}],["path",{d:"m6.163 21.117-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ST=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VT=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"M8 12h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M16 12h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $T=[["path",{d:"m2 2 20 20"}],["path",{d:"M4.93 4.929a10 10 0 0 0-1.938 11.412 2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 0 0 11.302-1.989"}],["path",{d:"M8.35 2.69A10 10 0 0 1 21.3 15.65"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LT=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"M8 12h8"}],["path",{d:"M12 8v8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kn=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TT=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"m10 15-3-3 3-3"}],["path",{d:"M7 12h8a2 2 0 0 1 2 2v1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PT=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"m15 9-6 6"}],["path",{d:"m9 9 6 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DT=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OT=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zT=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"m9 11 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RT=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"m10 8-3 3 3 3"}],["path",{d:"m14 14 3-3-3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IT=[["path",{d:"M14 3h2"}],["path",{d:"M16 19h-2"}],["path",{d:"M2 12v-2"}],["path",{d:"M2 16v5.286a.71.71 0 0 0 1.212.502l1.149-1.149"}],["path",{d:"M20 19a2 2 0 0 0 2-2v-1"}],["path",{d:"M22 10v2"}],["path",{d:"M22 6V5a2 2 0 0 0-2-2"}],["path",{d:"M4 3a2 2 0 0 0-2 2v1"}],["path",{d:"M8 19h2"}],["path",{d:"M8 3h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ET=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M10 15h4"}],["path",{d:"M10 9h4"}],["path",{d:"M12 7v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BT=[["path",{d:"M12.7 3H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2-2v-4.7"}],["circle",{cx:"19",cy:"6",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FT=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314 1 1 0 0 0 .783-.004 1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5 2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qT=[["path",{d:"M22 8.5V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H10"}],["path",{d:"M20 15v-2a2 2 0 0 0-4 0v2"}],["rect",{x:"14",y:"15",width:"8",height:"5",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UT=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M12 11h.01"}],["path",{d:"M16 11h.01"}],["path",{d:"M8 11h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NT=[["path",{d:"M19 19H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 1.184-1.826"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.656 3H20a2 2 0 0 1 2 2v11.344"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZT=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M12 8v6"}],["path",{d:"M9 11h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jT=[["path",{d:"M14 14a2 2 0 0 0 2-2V8h-2"}],["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M8 14a2 2 0 0 0 2-2V8H8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WT=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"m10 8-3 3 3 3"}],["path",{d:"M17 14v-1a2 2 0 0 0-2-2H7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GT=[["path",{d:"M12 3H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2-2v-4"}],["path",{d:"M16 3h6v6"}],["path",{d:"m16 9 6-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KT=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XT=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M12 15h.01"}],["path",{d:"M12 7v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JT=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"m14.5 8.5-5 5"}],["path",{d:"m9.5 8.5 5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YT=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QT=[["path",{d:"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}],["path",{d:"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tP=[["path",{d:"M12 11.4V9.1"}],["path",{d:"m12 17 6.59-6.59"}],["path",{d:"m15.05 5.7-.218-.691a3 3 0 0 0-5.663 0L4.418 19.695A1 1 0 0 0 5.37 21h13.253a1 1 0 0 0 .951-1.31L18.45 16.2"}],["circle",{cx:"20",cy:"9",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aP=[["path",{d:"M12 19v3"}],["path",{d:"M15 9.34V5a3 3 0 0 0-5.68-1.33"}],["path",{d:"M16.95 16.95A7 7 0 0 1 5 12v-2"}],["path",{d:"M18.89 13.23A7 7 0 0 0 19 12v-2"}],["path",{d:"m2 2 20 20"}],["path",{d:"M9 9v3a3 3 0 0 0 5.12 2.12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xn=[["path",{d:"m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12"}],["path",{d:"M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5"}],["circle",{cx:"16",cy:"7",r:"5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eP=[["path",{d:"M12 19v3"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sP=[["path",{d:"M6 18h8"}],["path",{d:"M3 22h18"}],["path",{d:"M14 22a7 7 0 1 0 0-14h-1"}],["path",{d:"M9 14h2"}],["path",{d:"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"}],["path",{d:"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nP=[["rect",{width:"20",height:"15",x:"2",y:"4",rx:"2"}],["rect",{width:"8",height:"7",x:"6",y:"8",rx:"1"}],["path",{d:"M18 8v7"}],["path",{d:"M6 19v2"}],["path",{d:"M18 19v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oP=[["path",{d:"M10 12h4"}],["path",{d:"M10 17h4"}],["path",{d:"M10 7h4"}],["path",{d:"M18 12h2"}],["path",{d:"M18 18h2"}],["path",{d:"M18 6h2"}],["path",{d:"M4 12h2"}],["path",{d:"M4 18h2"}],["path",{d:"M4 6h2"}],["rect",{x:"6",y:"2",width:"12",height:"20",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lP=[["path",{d:"M12 13v8"}],["path",{d:"M12 3v3"}],["path",{d:"M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iP=[["path",{d:"M8 2h8"}],["path",{d:"M9 2v1.343M15 2v2.789a4 4 0 0 0 .672 2.219l.656.984a4 4 0 0 1 .672 2.22v1.131M7.8 7.8l-.128.192A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3"}],["path",{d:"M7 15a6.47 6.47 0 0 1 5 0 6.472 6.472 0 0 0 3.435.435"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cP=[["path",{d:"M8 2h8"}],["path",{d:"M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2"}],["path",{d:"M7 15a6.472 6.472 0 0 1 5 0 6.47 6.47 0 0 0 5 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hP=[["path",{d:"m14 10 7-7"}],["path",{d:"M20 10h-6V4"}],["path",{d:"m3 21 7-7"}],["path",{d:"M4 14h6v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rP=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dP=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pP=[["path",{d:"M11 6 8 9"}],["path",{d:"m16 7-8 8"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uP=[["path",{d:"M10 6.6 8.6 8"}],["path",{d:"M12 18v4"}],["path",{d:"M15 7.5 9.5 13"}],["path",{d:"M7 22h10"}],["circle",{cx:"12",cy:"10",r:"8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MP=[["path",{d:"m9 10 2 2 4-4"}],["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vP=[["path",{d:"M11 13a3 3 0 1 1 2.83-4H14a2 2 0 0 1 0 4z"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fP=[["path",{d:"M12 17v4"}],["path",{d:"m14.305 7.53.923-.382"}],["path",{d:"m15.228 4.852-.923-.383"}],["path",{d:"m16.852 3.228-.383-.924"}],["path",{d:"m16.852 8.772-.383.923"}],["path",{d:"m19.148 3.228.383-.924"}],["path",{d:"m19.53 9.696-.382-.924"}],["path",{d:"m20.772 4.852.924-.383"}],["path",{d:"m20.772 7.148.924.383"}],["path",{d:"M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"}],["path",{d:"M8 21h8"}],["circle",{cx:"18",cy:"6",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mP=[["path",{d:"M12 17v4"}],["path",{d:"M22 12.307V15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.693"}],["path",{d:"M8 21h8"}],["circle",{cx:"19",cy:"6",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yP=[["path",{d:"M12 13V7"}],["path",{d:"m15 10-3 3-3-3"}],["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gP=[["path",{d:"M12 17v4"}],["path",{d:"M17 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 1.184-1.826"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8 21h8"}],["path",{d:"M8.656 3H20a2 2 0 0 1 2 2v10a2 2 0 0 1-.293 1.042"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xP=[["path",{d:"M10 13V7"}],["path",{d:"M14 13V7"}],["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bP=[["path",{d:"M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kP=[["path",{d:"M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8"}],["path",{d:"M10 19v-3.96 3.15"}],["path",{d:"M7 19h5"}],["rect",{width:"6",height:"10",x:"16",y:"12",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wP=[["path",{d:"M5.5 20H8"}],["path",{d:"M17 9h.01"}],["rect",{width:"10",height:"16",x:"12",y:"4",rx:"2"}],["path",{d:"M8 6H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h4"}],["circle",{cx:"17",cy:"15",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AP=[["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}],["rect",{x:"9",y:"7",width:"6",height:"6",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CP=[["path",{d:"m9 10 3-3 3 3"}],["path",{d:"M12 13V7"}],["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HP=[["path",{d:"m14.5 12.5-5-5"}],["path",{d:"m9.5 12.5 5-5"}],["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _P=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SP=[["path",{d:"M18 5h4"}],["path",{d:"M20 3v4"}],["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VP=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $P=[["path",{d:"m18 14-1-3"}],["path",{d:"m3 9 6 2a2 2 0 0 1 2-2h2a2 2 0 0 1 1.99 1.81"}],["path",{d:"M8 17h3a1 1 0 0 0 1-1 6 6 0 0 1 6-6 1 1 0 0 0 1-1v-.75A5 5 0 0 0 17 5"}],["circle",{cx:"19",cy:"17",r:"3"}],["circle",{cx:"5",cy:"17",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LP=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TP=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}],["path",{d:"M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PP=[["path",{d:"M12 7.318V10"}],["path",{d:"M5 10v5a7 7 0 0 0 14 0V9c0-3.527-2.608-6.515-6-7"}],["circle",{cx:"7",cy:"4",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DP=[["path",{d:"M12 6v.343"}],["path",{d:"M18.218 18.218A7 7 0 0 1 5 15V9a7 7 0 0 1 .782-3.218"}],["path",{d:"M19 13.343V9A7 7 0 0 0 8.56 2.902"}],["path",{d:"M22 22 2 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OP=[["path",{d:"m15.55 8.45 5.138 2.087a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063L8.45 15.551"}],["path",{d:"M22 2 2 22"}],["path",{d:"m6.816 11.528-2.779-6.84a.495.495 0 0 1 .651-.651l6.84 2.779"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zP=[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RP=[["path",{d:"M2.034 2.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.944L8.204 7.545a1 1 0 0 0-.66.66l-1.066 3.443a.5.5 0 0 1-.944.033z"}],["circle",{cx:"16",cy:"16",r:"6"}],["path",{d:"m11.8 11.8 8.4 8.4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IP=[["path",{d:"M14 4.1 12 6"}],["path",{d:"m5.1 8-2.9-.8"}],["path",{d:"m6 12-1.9 2"}],["path",{d:"M7.2 2.2 8 5.1"}],["path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EP=[["path",{d:"M12.586 12.586 19 19"}],["path",{d:"M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.999a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BP=[["path",{d:"M12 7.318V10"}],["path",{d:"M19 10v5a7 7 0 0 1-14 0V9c0-3.527 2.608-6.515 6-7"}],["circle",{cx:"17",cy:"4",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FP=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jn=[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qP=[["path",{d:"M19 13v6h-6"}],["path",{d:"M5 11V5h6"}],["path",{d:"m5 5 14 14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UP=[["path",{d:"M11 19H5v-6"}],["path",{d:"M13 5h6v6"}],["path",{d:"M19 5 5 19"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NP=[["path",{d:"M11 19H5V13"}],["path",{d:"M19 5L5 19"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZP=[["path",{d:"M19 13V19H13"}],["path",{d:"M5 5L19 19"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jP=[["path",{d:"M8 18L12 22L16 18"}],["path",{d:"M12 2V22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WP=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GP=[["path",{d:"M6 8L2 12L6 16"}],["path",{d:"M2 12H22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KP=[["path",{d:"M18 8L22 12L18 16"}],["path",{d:"M2 12H22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XP=[["path",{d:"M5 11V5H11"}],["path",{d:"M5 5L19 19"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JP=[["path",{d:"M13 5H19V11"}],["path",{d:"M19 5L5 19"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YP=[["path",{d:"M8 6L12 2L16 6"}],["path",{d:"M12 2V22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QP=[["path",{d:"M12 2v20"}],["path",{d:"m8 18 4 4 4-4"}],["path",{d:"m8 6 4-4 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tD=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aD=[["circle",{cx:"8",cy:"18",r:"4"}],["path",{d:"M12 18V2l7 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eD=[["circle",{cx:"12",cy:"18",r:"4"}],["path",{d:"M16 18V2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sD=[["path",{d:"M9 18V5l12-2v13"}],["path",{d:"m9 9 12-2"}],["circle",{cx:"6",cy:"18",r:"3"}],["circle",{cx:"18",cy:"16",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nD=[["path",{d:"M9 18V5l12-2v13"}],["circle",{cx:"6",cy:"18",r:"3"}],["circle",{cx:"18",cy:"16",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oD=[["path",{d:"M9.31 9.31 5 21l7-4 7 4-1.17-3.17"}],["path",{d:"M14.53 8.88 12 2l-1.17 3.17"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lD=[["polygon",{points:"12 2 19 21 12 17 5 21 12 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iD=[["path",{d:"M8.43 8.43 3 11l8 2 2 8 2.57-5.43"}],["path",{d:"M17.39 11.73 22 2l-9.73 4.61"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cD=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hD=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rD=[["path",{d:"M15 18h-5"}],["path",{d:"M18 14h-8"}],["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"}],["rect",{width:"8",height:"4",x:"10",y:"6",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dD=[["path",{d:"M6 8.32a7.43 7.43 0 0 1 0 7.36"}],["path",{d:"M9.46 6.21a11.76 11.76 0 0 1 0 11.58"}],["path",{d:"M12.91 4.1a15.91 15.91 0 0 1 .01 15.8"}],["path",{d:"M16.37 2a20.16 20.16 0 0 1 0 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pD=[["path",{d:"M12 2v10"}],["path",{d:"m8.5 4 7 4"}],["path",{d:"m8.5 8 7-4"}],["circle",{cx:"12",cy:"17",r:"5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uD=[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"}],["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MD=[["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M15 2v20"}],["path",{d:"M15 7h5"}],["path",{d:"M15 12h5"}],["path",{d:"M15 17h5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vD=[["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M9.5 8h5"}],["path",{d:"M9.5 12H16"}],["path",{d:"M9.5 16H14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fD=[["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M16 2v20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mD=[["path",{d:"M8 2v4"}],["path",{d:"M12 2v4"}],["path",{d:"M16 2v4"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v2"}],["path",{d:"M20 12v2"}],["path",{d:"M20 18v2a2 2 0 0 1-2 2h-1"}],["path",{d:"M13 22h-2"}],["path",{d:"M7 22H6a2 2 0 0 1-2-2v-2"}],["path",{d:"M4 14v-2"}],["path",{d:"M4 8V6a2 2 0 0 1 2-2h2"}],["path",{d:"M8 10h6"}],["path",{d:"M8 14h8"}],["path",{d:"M8 18h5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yD=[["path",{d:"M12 4V2"}],["path",{d:"M5 10v4a7.004 7.004 0 0 0 5.277 6.787c.412.104.802.292 1.102.592L12 22l.621-.621c.3-.3.69-.488 1.102-.592a7.01 7.01 0 0 0 4.125-2.939"}],["path",{d:"M19 10v3.343"}],["path",{d:"M12 12c-1.349-.573-1.905-1.005-2.5-2-.546.902-1.048 1.353-2.5 2-1.018-.644-1.46-1.08-2-2-1.028.71-1.69.918-3 1 1.081-1.048 1.757-2.03 2-3 .194-.776.84-1.551 1.79-2.21m11.654 5.997c.887-.457 1.28-.891 1.556-1.787 1.032.916 1.683 1.157 3 1-1.297-1.036-1.758-2.03-2-3-.5-2-4-4-8-4-.74 0-1.461.068-2.15.192"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gD=[["path",{d:"M12 4V2"}],["path",{d:"M5 10v4a7.004 7.004 0 0 0 5.277 6.787c.412.104.802.292 1.102.592L12 22l.621-.621c.3-.3.69-.488 1.102-.592A7.003 7.003 0 0 0 19 14v-4"}],["path",{d:"M12 4C8 4 4.5 6 4 8c-.243.97-.919 1.952-2 3 1.31-.082 1.972-.29 3-1 .54.92.982 1.356 2 2 1.452-.647 1.954-1.098 2.5-2 .595.995 1.151 1.427 2.5 2 1.31-.621 1.862-1.058 2.5-2 .629.977 1.162 1.423 2.5 2 1.209-.548 1.68-.967 2-2 1.032.916 1.683 1.157 3 1-1.297-1.036-1.758-2.03-2-3-.5-2-4-4-8-4Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xD=[["path",{d:"M8 2v4"}],["path",{d:"M12 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"16",height:"18",x:"4",y:"4",rx:"2"}],["path",{d:"M8 10h6"}],["path",{d:"M8 14h8"}],["path",{d:"M8 18h5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yn=[["path",{d:"M12 16h.01"}],["path",{d:"M12 8v4"}],["path",{d:"M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bD=[["path",{d:"M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"}],["path",{d:"M8 12h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qn=[["path",{d:"M10 15V9"}],["path",{d:"M14 15V9"}],["path",{d:"M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const to=[["path",{d:"m15 9-6 6"}],["path",{d:"M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"}],["path",{d:"m9 9 6 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kD=[["path",{d:"M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wD=[["path",{d:"M3 20h4.5a.5.5 0 0 0 .5-.5v-.282a.52.52 0 0 0-.247-.437 8 8 0 1 1 8.494-.001.52.52 0 0 0-.247.438v.282a.5.5 0 0 0 .5.5H21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AD=[["path",{d:"M14 3h7"}],["path",{d:"M3 3h5.28a1 1 0 0 1 .948.684l5.544 16.632a1 1 0 0 0 .949.684H21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CD=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HD=[["path",{d:"M12 12V4a1 1 0 0 1 1-1h6.297a1 1 0 0 1 .651 1.759l-4.696 4.025"}],["path",{d:"m12 21-7.414-7.414A2 2 0 0 1 4 12.172V6.415a1.002 1.002 0 0 1 1.707-.707L20 20.009"}],["path",{d:"m12.214 3.381 8.414 14.966a1 1 0 0 1-.167 1.199l-1.168 1.163a1 1 0 0 1-.706.291H6.351a1 1 0 0 1-.625-.219L3.25 18.8a1 1 0 0 1 .631-1.781l4.165.027"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _D=[["path",{d:"M12 3v6"}],["path",{d:"M16.76 3a2 2 0 0 1 1.8 1.1l2.23 4.479a2 2 0 0 1 .21.891V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.472a2 2 0 0 1 .211-.894L5.45 4.1A2 2 0 0 1 7.24 3z"}],["path",{d:"M3.054 9.013h17.893"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SD=[["path",{d:"M12 22V12"}],["path",{d:"m16 17 2 2 4-4"}],["path",{d:"M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753"}],["path",{d:"M3.29 7 12 12l8.71-5"}],["path",{d:"m7.5 4.27 8.997 5.148"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VD=[["path",{d:"M12 22V12"}],["path",{d:"M16 17h6"}],["path",{d:"M21 13V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955"}],["path",{d:"M3.29 7 12 12l8.71-5"}],["path",{d:"m7.5 4.27 8.997 5.148"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $D=[["path",{d:"M12 22v-9"}],["path",{d:"M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z"}],["path",{d:"M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13"}],["path",{d:"M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LD=[["path",{d:"M12 22V12"}],["path",{d:"M16 17h6"}],["path",{d:"M19 14v6"}],["path",{d:"M21 10.535V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955"}],["path",{d:"M3.29 7 12 12l8.71-5"}],["path",{d:"m7.5 4.27 8.997 5.148"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TD=[["path",{d:"M12 22V12"}],["path",{d:"M20.27 18.27 22 20"}],["path",{d:"M21 10.498V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.98-.559"}],["path",{d:"M3.29 7 12 12l8.71-5"}],["path",{d:"m7.5 4.27 8.997 5.148"}],["circle",{cx:"18.5",cy:"16.5",r:"2.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PD=[["path",{d:"M12 22V12"}],["path",{d:"m16.5 14.5 5 5"}],["path",{d:"m16.5 19.5 5-5"}],["path",{d:"M21 10.5V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.13-.074"}],["path",{d:"M3.29 7 12 12l8.71-5"}],["path",{d:"m7.5 4.27 8.997 5.148"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DD=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"}],["path",{d:"M12 22V12"}],["polyline",{points:"3.29 7 12 12 20.71 7"}],["path",{d:"m7.5 4.27 9 5.15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OD=[["path",{d:"M11 7 6 2"}],["path",{d:"M18.992 12H2.041"}],["path",{d:"M21.145 18.38A3.34 3.34 0 0 1 20 16.5a3.3 3.3 0 0 1-1.145 1.88c-.575.46-.855 1.02-.855 1.595A2 2 0 0 0 20 22a2 2 0 0 0 2-2.025c0-.58-.285-1.13-.855-1.595"}],["path",{d:"m8.5 4.5 2.148-2.148a1.205 1.205 0 0 1 1.704 0l7.296 7.296a1.205 1.205 0 0 1 0 1.704l-7.592 7.592a3.615 3.615 0 0 1-5.112 0l-3.888-3.888a3.615 3.615 0 0 1 0-5.112L5.67 7.33"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zD=[["rect",{width:"16",height:"6",x:"2",y:"2",rx:"2"}],["path",{d:"M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"}],["rect",{width:"4",height:"6",x:"8",y:"16",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ao=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v4"}],["path",{d:"M17 2a1 1 0 0 1 1 1v9H6V3a1 1 0 0 1 1-1z"}],["path",{d:"M6 12a1 1 0 0 0-1 1v1a2 2 0 0 0 2 2h2a1 1 0 0 1 1 1v2.9a2 2 0 1 0 4 0V17a1 1 0 0 1 1-1h2a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RD=[["path",{d:"m14.622 17.897-10.68-2.913"}],["path",{d:"M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z"}],["path",{d:"M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ID=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ED=[["path",{d:"M11.25 17.25h1.5L12 18z"}],["path",{d:"m15 12 2 2"}],["path",{d:"M18 6.5a.5.5 0 0 0-.5-.5"}],["path",{d:"M20.69 9.67a4.5 4.5 0 1 0-7.04-5.5 8.35 8.35 0 0 0-3.3 0 4.5 4.5 0 1 0-7.04 5.5C2.49 11.2 2 12.88 2 14.5 2 19.47 6.48 22 12 22s10-2.53 10-7.5c0-1.62-.48-3.3-1.3-4.83"}],["path",{d:"M6 6.5a.495.495 0 0 1 .5-.5"}],["path",{d:"m9 12-2 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BD=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 15h18"}],["path",{d:"m15 8-3 3-3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 15h1"}],["path",{d:"M19 15h2"}],["path",{d:"M3 15h2"}],["path",{d:"M9 15h1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FD=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 15h18"}],["path",{d:"m9 10 3-3 3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qD=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 15h18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const so=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 3v18"}],["path",{d:"m16 15-3-3 3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const no=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 14v1"}],["path",{d:"M9 19v2"}],["path",{d:"M9 3v2"}],["path",{d:"M9 9v1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 3v18"}],["path",{d:"m14 9 3 3-3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UD=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 3v18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ND=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}],["path",{d:"m8 9 3 3-3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const io=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 14v1"}],["path",{d:"M15 19v2"}],["path",{d:"M15 3v2"}],["path",{d:"M15 9v1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZD=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}],["path",{d:"m10 15-3-3 3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jD=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WD=[["path",{d:"M14 15h1"}],["path",{d:"M14 9h1"}],["path",{d:"M19 15h2"}],["path",{d:"M19 9h2"}],["path",{d:"M3 15h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 15h1"}],["path",{d:"M9 9h1"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GD=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"m9 16 3-3 3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const co=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KD=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"m15 14-3 3-3-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XD=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JD=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 3v18"}],["path",{d:"M9 15h12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YD=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 15h12"}],["path",{d:"M15 3v18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ho=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M9 21V9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QD=[["path",{d:"M5.364 3.848C4 6 3 9.652 3 12.652V19a2 2 0 002 2h14a2 2 0 002-2v-5c0-2.334-1.816-4.668-2.622-7.002"}],["path",{d:"M7 3h11.379a2 2 0 011.789 1.106l.723 1.447A1 1 0 0119.997 7h-8.525a2 2 0 01-1.789-1.106L8.79 4.105a2 2 0 10-3.579 1.789l2.261 4.522A5 5 0 018 12.652V21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tO=[["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aO=[["path",{d:"M12.5 11.134 18.196 21"}],["path",{d:"M20.425 5.299a10 10 0 0 0-16.941 9.78c.183.563.843.774 1.355.478L20.16 6.711c.512-.296.66-.973.264-1.413"}],["path",{d:"M21 21H3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eO=[["path",{d:"M8 21s-4-3-4-9 4-9 4-9"}],["path",{d:"M16 3s4 3 4 9-4 9-4 9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sO=[["path",{d:"M11 15h2"}],["path",{d:"M12 12v3"}],["path",{d:"M12 19v3"}],["path",{d:"M15.282 19a1 1 0 0 0 .948-.68l2.37-6.988a7 7 0 1 0-13.2 0l2.37 6.988a1 1 0 0 0 .948.68z"}],["path",{d:"M9 9a3 3 0 1 1 6 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nO=[["path",{d:"M5.8 11.3 2 22l10.7-3.79"}],["path",{d:"M4 3h.01"}],["path",{d:"M22 8h.01"}],["path",{d:"M15 2h.01"}],["path",{d:"M22 20h.01"}],["path",{d:"m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"}],["path",{d:"m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"}],["path",{d:"m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"}],["path",{d:"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oO=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lO=[["circle",{cx:"11",cy:"4",r:"2"}],["circle",{cx:"18",cy:"8",r:"2"}],["circle",{cx:"20",cy:"16",r:"2"}],["path",{d:"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iO=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2"}],["path",{d:"M15 14h.01"}],["path",{d:"M9 6h6"}],["path",{d:"M9 10h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ro=[["path",{d:"M13 21h8"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cO=[["path",{d:"m10 10-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982"}],["path",{d:"m12.829 7.172 4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hO=[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"}],["path",{d:"m2.3 2.3 7.286 7.286"}],["circle",{cx:"11",cy:"11",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const po=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rO=[["path",{d:"M13 21h8"}],["path",{d:"m15 5 4 4"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dO=[["path",{d:"m10 10-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982"}],["path",{d:"m12.829 7.172 4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353"}],["path",{d:"m15 5 4 4"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pO=[["path",{d:"M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"}],["path",{d:"m8 6 2-2"}],["path",{d:"m18 16 2-2"}],["path",{d:"m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uO=[["path",{d:"M10 3H8"}],["path",{d:"m15.007 5.008 3.987 3.986"}],["path",{d:"M20 15v4"}],["path",{d:"M21.174 6.813a2.82 2.82 0 0 0-3.986-3.987L3.842 16.175a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"M22 17h-4"}],["path",{d:"M4 5v4"}],["path",{d:"M6 7H2"}],["path",{d:"M9 2v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MO=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vO=[["path",{d:"M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fO=[["line",{x1:"19",x2:"5",y1:"5",y2:"19"}],["circle",{cx:"6.5",cy:"6.5",r:"2.5"}],["circle",{cx:"17.5",cy:"17.5",r:"2.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mO=[["path",{d:"M12 2v20"}],["circle",{cx:"12",cy:"12",r:"7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yO=[["circle",{cx:"12",cy:"5",r:"1"}],["path",{d:"m9 20 3-6 3 6"}],["path",{d:"m6 8 6 2 6-2"}],["path",{d:"M12 10v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gO=[["path",{d:"M20 11H4"}],["path",{d:"M20 7H4"}],["path",{d:"M7 21V4a1 1 0 0 1 1-1h4a1 1 0 0 1 0 12H7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xO=[["path",{d:"M13 2a9 9 0 0 1 9 9"}],["path",{d:"M13 6a5 5 0 0 1 5 5"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bO=[["path",{d:"M14 6h8"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kO=[["path",{d:"M16 2v6h6"}],["path",{d:"m22 2-6 6"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wO=[["path",{d:"m16 2 6 6"}],["path",{d:"m22 2-6 6"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AO=[["path",{d:"M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272"}],["path",{d:"M22 2 2 22"}],["path",{d:"M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CO=[["path",{d:"m16 8 6-6"}],["path",{d:"M22 8V2h-6"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HO=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _O=[["line",{x1:"9",x2:"9",y1:"4",y2:"20"}],["path",{d:"M4 7c0-1.7 1.3-3 3-3h13"}],["path",{d:"M18 20c-1.7 0-3-1.3-3-3V4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SO=[["path",{d:"M18.5 8c-1.4 0-2.6-.8-3.2-2A6.87 6.87 0 0 0 2 9v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8.5C22 9.6 20.4 8 18.5 8"}],["path",{d:"M2 14h20"}],["path",{d:"M6 14v4"}],["path",{d:"M10 14v4"}],["path",{d:"M14 14v4"}],["path",{d:"M18 14v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VO=[["path",{d:"m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999"}],["path",{d:"M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024"}],["path",{d:"M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069"}],["path",{d:"M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $O=[["path",{d:"M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4"}],["rect",{width:"10",height:"7",x:"12",y:"13",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LO=[["path",{d:"M2 10h6V4"}],["path",{d:"m2 4 6 6"}],["path",{d:"M21 10V7a2 2 0 0 0-2-2h-7"}],["path",{d:"M3 14v2a2 2 0 0 0 2 2h3"}],["rect",{x:"12",y:"14",width:"10",height:"7",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TO=[["path",{d:"M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z"}],["path",{d:"M16 10h.01"}],["path",{d:"M2 8v1a2 2 0 0 0 2 2h1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PO=[["path",{d:"M14 3v11"}],["path",{d:"M14 9h-3a3 3 0 0 1 0-6h9"}],["path",{d:"M18 3v11"}],["path",{d:"M22 18H2l4-4"}],["path",{d:"m6 22-4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DO=[["path",{d:"M10 3v11"}],["path",{d:"M10 9H7a1 1 0 0 1 0-6h8"}],["path",{d:"M14 3v11"}],["path",{d:"m18 14 4 4H2"}],["path",{d:"m22 18-4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OO=[["path",{d:"M13 4v16"}],["path",{d:"M17 4v16"}],["path",{d:"M19 4H9.5a4.5 4.5 0 0 0 0 9H13"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zO=[["path",{d:"M18 11h-4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h4"}],["path",{d:"M6 7v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7"}],["rect",{width:"16",height:"5",x:"4",y:"2",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RO=[["path",{d:"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"}],["path",{d:"m8.5 8.5 7 7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IO=[["path",{d:"M12 17v5"}],["path",{d:"M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89"}],["path",{d:"m2 2 20 20"}],["path",{d:"M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EO=[["path",{d:"M12 17v5"}],["path",{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BO=[["path",{d:"m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12"}],["path",{d:"m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z"}],["path",{d:"m2 22 .414-.414"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FO=[["path",{d:"m12 14-1 1"}],["path",{d:"m13.75 18.25-1.25 1.42"}],["path",{d:"M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12"}],["path",{d:"M18.8 9.3a1 1 0 0 0 2.1 7.7"}],["path",{d:"M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qO=[["path",{d:"M2 22h20"}],["path",{d:"M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UO=[["path",{d:"M2 22h20"}],["path",{d:"M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NO=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZO=[["path",{d:"m10.215 4.56 9.79 5.71a2 2 0 0 1 .003 3.458l-.393.23"}],["path",{d:"m16.042 16.042-8.034 4.686A2 2 0 0 1 5 19V5"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jO=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WO=[["path",{d:"M9 2v6"}],["path",{d:"M15 2v6"}],["path",{d:"M12 17v5"}],["path",{d:"M5 8h14"}],["path",{d:"M6 11V8h12v3a6 6 0 1 1-12 0Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uo=[["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"}],["path",{d:"m2 22 3-3"}],["path",{d:"M7.5 13.5 10 11"}],["path",{d:"M10.5 16.5 13 14"}],["path",{d:"m18 3-4 4h6l-4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GO=[["path",{d:"M12 22v-5"}],["path",{d:"M15 8V2"}],["path",{d:"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z"}],["path",{d:"M9 8V2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KO=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XO=[["path",{d:"M3 2v1c0 1 2 1 2 2S3 6 3 7s2 1 2 2-2 1-2 2 2 1 2 2"}],["path",{d:"M18 6h.01"}],["path",{d:"M6 18h.01"}],["path",{d:"M20.83 8.83a4 4 0 0 0-5.66-5.66l-12 12a4 4 0 1 0 5.66 5.66Z"}],["path",{d:"M18 11.66V22a4 4 0 0 0 4-4V6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JO=[["path",{d:"M13 17a1 1 0 1 0-2 0l.5 4.5a0.5 0.5 0 0 0 1 0z",fill:"currentColor"}],["path",{d:"M16.85 18.58a9 9 0 1 0-9.7 0"}],["path",{d:"M8 14a5 5 0 1 1 8 0"}],["circle",{cx:"12",cy:"11",r:"1",fill:"currentColor"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YO=[["path",{d:"M12 6V2h-1"}],["path",{d:"M9 15a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1"}],["path",{d:"M9 21V11a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QO=[["path",{d:"M10 4.5V4a2 2 0 0 0-2.41-1.957"}],["path",{d:"M13.9 8.4a2 2 0 0 0-1.26-1.295"}],["path",{d:"M21.7 16.2A8 8 0 0 0 22 14v-3a2 2 0 1 0-4 0v-1a2 2 0 0 0-3.63-1.158"}],["path",{d:"m7 15-1.8-1.8a2 2 0 0 0-2.79 2.86L6 19.7a7.74 7.74 0 0 0 6 2.3h2a8 8 0 0 0 5.657-2.343"}],["path",{d:"M6 6v8"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tz=[["path",{d:"M22 14a8 8 0 0 1-8 8"}],["path",{d:"M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1"}],["path",{d:"M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10"}],["path",{d:"M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const az=[["path",{d:"M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0 0 4"}],["path",{d:"M10 22 9 8"}],["path",{d:"m14 22 1-14"}],["path",{d:"M20 8c.5 0 .9.4.8 1l-2.6 12c-.1.5-.7 1-1.2 1H7c-.6 0-1.1-.4-1.2-1L3.2 9c-.1-.6.3-1 .8-1Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ez=[["path",{d:"M18.6 14.4c.8-.8.8-2 0-2.8l-8.1-8.1a4.95 4.95 0 1 0-7.1 7.1l8.1 8.1c.9.7 2.1.7 2.9-.1Z"}],["path",{d:"m22 22-5.5-5.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sz=[["path",{d:"M18 7c0-5.333-8-5.333-8 0"}],["path",{d:"M10 7v14"}],["path",{d:"M6 21h12"}],["path",{d:"M6 13h10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nz=[["path",{d:"M18.36 6.64A9 9 0 0 1 20.77 15"}],["path",{d:"M6.16 6.16a9 9 0 1 0 12.68 12.68"}],["path",{d:"M12 2v4"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oz=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lz=[["path",{d:"M13.5 22H7a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v.5"}],["path",{d:"m16 19 2 2 4-4"}],["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iz=[["path",{d:"M2 3h20"}],["path",{d:"M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"}],["path",{d:"m7 21 5-5 5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cz=[["path",{d:"M12.531 22H7a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h6.377"}],["path",{d:"m16.5 16.5 5 5"}],["path",{d:"m16.5 21.5 5-5"}],["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.5"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hz=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rz=[["path",{d:"M5 7 3 5"}],["path",{d:"M9 6V3"}],["path",{d:"m13 7 2-2"}],["circle",{cx:"9",cy:"13",r:"3"}],["path",{d:"M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17"}],["path",{d:"M16 16h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dz=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M12 9v11"}],["path",{d:"M2 9h13a2 2 0 0 1 2 2v9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pz=[["path",{d:"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uz=[["path",{d:"M2.5 16.88a1 1 0 0 1-.32-1.43l9-13.02a1 1 0 0 1 1.64 0l9 13.01a1 1 0 0 1-.32 1.44l-8.51 4.86a2 2 0 0 1-1.98 0Z"}],["path",{d:"M12 2v20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mz=[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3"}],["path",{d:"M21 21v.01"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7"}],["path",{d:"M3 12h.01"}],["path",{d:"M12 3h.01"}],["path",{d:"M12 16v.01"}],["path",{d:"M16 12h1"}],["path",{d:"M21 12v.01"}],["path",{d:"M12 21v-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vz=[["path",{d:"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"}],["path",{d:"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fz=[["path",{d:"M13 16a3 3 0 0 1 2.24 5"}],["path",{d:"M18 12h.01"}],["path",{d:"M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3"}],["path",{d:"M20 8.54V4a2 2 0 1 0-4 0v3"}],["path",{d:"M7.612 12.524a3 3 0 1 0-1.6 4.3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mz=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yz=[["path",{d:"M12 12h.01"}],["path",{d:"M14 15.4641a4 4 0 0 1-4 0L7.52786 19.74597 A 1 1 0 0 0 7.99303 21.16211 10 10 0 0 0 16.00697 21.16211 1 1 0 0 0 16.47214 19.74597z"}],["path",{d:"M16 12a4 4 0 0 0-2-3.464l2.472-4.282a1 1 0 0 1 1.46-.305 10 10 0 0 1 4.006 6.94A1 1 0 0 1 21 12z"}],["path",{d:"M8 12a4 4 0 0 1 2-3.464L7.528 4.254a1 1 0 0 0-1.46-.305 10 10 0 0 0-4.006 6.94A1 1 0 0 0 3 12z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gz=[["path",{d:"M3 12h3.28a1 1 0 0 1 .948.684l2.298 7.934a.5.5 0 0 0 .96-.044L13.82 4.771A1 1 0 0 1 14.792 4H21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xz=[["path",{d:"M13.414 13.414a2 2 0 1 1-2.828-2.828"}],["path",{d:"M16.247 7.761a6 6 0 0 1 1.744 4.572"}],["path",{d:"M19.075 4.933a10 10 0 0 1 2.234 10.72"}],["path",{d:"m2 2 20 20"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bz=[["path",{d:"M5 16v2"}],["path",{d:"M19 16v2"}],["rect",{width:"20",height:"8",x:"2",y:"8",rx:"2"}],["path",{d:"M18 12h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kz=[["path",{d:"M4.9 16.1C1 12.2 1 5.8 4.9 1.9"}],["path",{d:"M7.8 4.7a6.14 6.14 0 0 0-.8 7.5"}],["circle",{cx:"12",cy:"9",r:"2"}],["path",{d:"M16.2 4.8c2 2 2.26 5.11.8 7.47"}],["path",{d:"M19.1 1.9a9.96 9.96 0 0 1 0 14.1"}],["path",{d:"M9.5 18h5"}],["path",{d:"m8 22 4-11 4 11"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wz=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Az=[["path",{d:"M20.34 17.52a10 10 0 1 0-2.82 2.82"}],["circle",{cx:"19",cy:"19",r:"2"}],["path",{d:"m13.41 13.41 4.18 4.18"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cz=[["path",{d:"M22 17a10 10 0 0 0-20 0"}],["path",{d:"M6 17a6 6 0 0 1 12 0"}],["path",{d:"M10 17a2 2 0 0 1 4 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hz=[["path",{d:"M13 22H4a2 2 0 0 1 0-4h12"}],["path",{d:"M13.236 18a3 3 0 0 0-2.2-5"}],["path",{d:"M16 9h.01"}],["path",{d:"M16.82 3.94a3 3 0 1 1 3.237 4.868l1.815 2.587a1.5 1.5 0 0 1-1.5 2.1l-2.872-.453a3 3 0 0 0-3.5 3"}],["path",{d:"M17 4.988a3 3 0 1 0-5.2 2.052A7 7 0 0 0 4 14.015 4 4 0 0 0 8 18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _z=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2"}],["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sz=[["path",{d:"M12 7v10"}],["path",{d:"M14.828 14.829a4 4 0 0 1-5.656 0 4 4 0 0 1 0-5.657 4 4 0 0 1 5.656 0"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vz=[["path",{d:"M15.828 14.829a4 4 0 0 1-5.656 0 4 4 0 0 1 0-5.657 4 4 0 0 1 5.656 0"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}],["path",{d:"M8 12h5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $z=[["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}],["path",{d:"M8 11h8"}],["path",{d:"M8 7h8"}],["path",{d:"M9 7a4 4 0 0 1 0 8H8l3 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lz=[["path",{d:"m12 10 3-3"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}],["path",{d:"m9 7 3 3v7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tz=[["path",{d:"M10 17V9.5a1 1 0 0 1 5 0"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}],["path",{d:"M8 13h5"}],["path",{d:"M8 17h7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pz=[["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}],["path",{d:"M8 11h5a2 2 0 0 0 0-4h-3v10"}],["path",{d:"M8 15h5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dz=[["path",{d:"M10 11h4"}],["path",{d:"M10 17V7h5"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}],["path",{d:"M8 15h5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oz=[["path",{d:"M13 16H8"}],["path",{d:"M14 8H8"}],["path",{d:"M16 12H8"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zz=[["path",{d:"M10 7v10a5 5 0 0 0 5-5"}],["path",{d:"m14 8-6 3"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rz=[["path",{d:"M12 17V7"}],["path",{d:"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iz=[["path",{d:"M14 4v16H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"}],["circle",{cx:"14",cy:"12",r:"8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mo=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}],["path",{d:"M12 12h.01"}],["path",{d:"M17 12h.01"}],["path",{d:"M7 12h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ez=[["path",{d:"M20 6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-1.6-.8l-1.6-2.13a1 1 0 0 0-1.6 0L9.6 17.2A2 2 0 0 1 8 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bz=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fz=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qz=[["path",{d:"M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"}],["path",{d:"M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"}],["path",{d:"m14 16-3 3 3 3"}],["path",{d:"M8.293 13.596 7.196 9.5 3.1 10.598"}],["path",{d:"m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"}],["path",{d:"m13.378 9.633 4.096 1.098 1.097-4.096"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uz=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nz=[["path",{d:"M21 7v6h-6"}],["path",{d:"M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zz=[["circle",{cx:"12",cy:"17",r:"1"}],["path",{d:"M21 7v6h-6"}],["path",{d:"M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jz=[["path",{d:"M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"}],["path",{d:"M16 16h5v5"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wz=[["path",{d:"M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"}],["path",{d:"M16 16h5v5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gz=[["path",{d:"M21 8L18.74 5.74A9.75 9.75 0 0 0 12 3C11 3 10.03 3.16 9.13 3.47"}],["path",{d:"M8 16H3v5"}],["path",{d:"M3 12C3 9.51 4 7.26 5.64 5.64"}],["path",{d:"m3 16 2.26 2.26A9.75 9.75 0 0 0 12 21c2.49 0 4.74-1 6.36-2.64"}],["path",{d:"M21 12c0 1-.16 1.97-.47 2.87"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M22 22 2 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kz=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xz=[["path",{d:"M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6Z"}],["path",{d:"M5 10h14"}],["path",{d:"M15 7v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jz=[["path",{d:"M17 3v10"}],["path",{d:"m12.67 5.5 8.66 5"}],["path",{d:"m12.67 10.5 8.66-5"}],["path",{d:"M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yz=[["path",{d:"M4 7V4h16v3"}],["path",{d:"M5 20h6"}],["path",{d:"M13 4 8 20"}],["path",{d:"m15 15 5 5"}],["path",{d:"m20 15-5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qz=[["path",{d:"m17 2 4 4-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{d:"m7 22-4-4 4-4"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3"}],["path",{d:"M11 10h1v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tR=[["path",{d:"m2 9 3-3 3 3"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6"}],["path",{d:"m22 15-3 3-3-3"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aR=[["path",{d:"M11.656 6H21l-4-4"}],["path",{d:"M17.898 17.898A4 4 0 0 1 17 18H3l4-4"}],["path",{d:"m2 2 20 20"}],["path",{d:"M21 13v1a4 4 0 0 1-.171 1.159"}],["path",{d:"m21 6-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 3.102-3.898"}],["path",{d:"m7 22-4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eR=[["path",{d:"m17 2 4 4-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{d:"m7 22-4-4 4-4"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sR=[["path",{d:"M14 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"M14 4a1 1 0 0 1 1-1"}],["path",{d:"M15 10a1 1 0 0 1-1-1"}],["path",{d:"M19 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"M21 4a1 1 0 0 0-1-1"}],["path",{d:"M21 9a1 1 0 0 1-1 1"}],["path",{d:"m3 7 3 3 3-3"}],["path",{d:"M6 10V5a2 2 0 0 1 2-2h2"}],["rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nR=[["path",{d:"m12 17-5-5 5-5"}],["path",{d:"M22 18v-2a4 4 0 0 0-4-4H7"}],["path",{d:"m7 17-5-5 5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oR=[["path",{d:"M14 4a1 1 0 0 1 1-1"}],["path",{d:"M15 10a1 1 0 0 1-1-1"}],["path",{d:"M21 4a1 1 0 0 0-1-1"}],["path",{d:"M21 9a1 1 0 0 1-1 1"}],["path",{d:"m3 7 3 3 3-3"}],["path",{d:"M6 10V5a2 2 0 0 1 2-2h2"}],["rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lR=[["path",{d:"M20 18v-2a4 4 0 0 0-4-4H4"}],["path",{d:"m9 17-5-5 5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iR=[["path",{d:"M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z"}],["path",{d:"M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cR=[["path",{d:"M12 17v4"}],["path",{d:"M12 5V3"}],["path",{d:"M12 9v3"}],["path",{d:"M2.077 18.449A2 2 0 0 0 4 21h16a2 2 0 0 0 1.924-2.55l-4-14A2 2 0 0 0 16 3H8a2 2 0 0 0-1.924 1.45z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hR=[["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"}],["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"}],["path",{d:"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rR=[["path",{d:"M12 11.22C11 9.997 10 9 10 8a2 2 0 0 1 4 0c0 1-.998 2.002-2.01 3.22"}],["path",{d:"m12 18 2.57-3.5"}],["path",{d:"M6.243 9.016a7 7 0 0 1 11.507-.009"}],["path",{d:"M9.35 14.53 12 11.22"}],["path",{d:"M9.35 14.53C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.22-1.778 5.235-3.43 7.5l3.557 4.527a1 1 0 0 1-.203 1.43l-1.894 1.36a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.39.213l-1.865-1.353a1 1 0 0 1-.203-1.422z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dR=[["path",{d:"m15 13 3.708 7.416"}],["path",{d:"M3 19a15 15 0 0 0 18 0"}],["path",{d:"m3 2 3.21 9.633A2 2 0 0 0 8.109 13H18"}],["path",{d:"m9 13-3.708 7.416"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pR=[["path",{d:"M6 19V5"}],["path",{d:"M10 19V6.8"}],["path",{d:"M14 19v-7.8"}],["path",{d:"M18 5v4"}],["path",{d:"M18 19v-6"}],["path",{d:"M22 19V9"}],["path",{d:"M2 19V9a4 4 0 0 1 4-4c2 0 4 1.33 6 4s4 4 6 4a4 4 0 1 0-3-6.65"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uR=[["path",{d:"M17 10h-1a4 4 0 1 1 4-4v.534"}],["path",{d:"M17 6h1a4 4 0 0 1 1.42 7.74l-2.29.87a6 6 0 0 1-5.339-10.68l2.069-1.31"}],["path",{d:"M4.5 17c2.8-.5 4.4 0 5.5.8s1.8 2.2 2.3 3.7c-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2"}],["path",{d:"M9.77 12C4 15 2 22 2 22"}],["circle",{cx:"17",cy:"8",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vo=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.47214 7.52786 A 5 10 0 1 0 13 21.79796"}],["path",{d:"M21.79796 11 A 10 5 0 1 0 19 15.57071"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MR=[["path",{d:"M12 7v6"}],["path",{d:"M12 9h2"}],["path",{d:"M3 12a9 9 0 1 0 9-9 9.74 9.74 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["circle",{cx:"12",cy:"15",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vR=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fR=[["path",{d:"M20 9V7a2 2 0 0 0-2-2h-6"}],["path",{d:"m15 2-3 3 3 3"}],["path",{d:"M20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mR=[["path",{d:"M12 5H6a2 2 0 0 0-2 2v3"}],["path",{d:"m9 8 3-3-3-3"}],["path",{d:"M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yR=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gR=[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5c.4 0 .9-.1 1.3-.2"}],["path",{d:"M5.2 5.2A3.5 3.53 0 0 0 6.5 12H12"}],["path",{d:"m2 2 20 20"}],["path",{d:"M21 15.3a3.5 3.5 0 0 0-3.3-3.3"}],["path",{d:"M15 5h-4.3"}],["circle",{cx:"18",cy:"5",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xR=[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bR=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 12h18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M21 9H3"}],["path",{d:"M21 15H3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kR=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M21 7.5H3"}],["path",{d:"M21 12H3"}],["path",{d:"M21 16.5H3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wR=[["path",{d:"M4 11a9 9 0 0 1 9 9"}],["path",{d:"M4 4a16 16 0 0 1 16 16"}],["circle",{cx:"5",cy:"19",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AR=[["path",{d:"M10 15v-3"}],["path",{d:"M14 15v-3"}],["path",{d:"M18 15v-3"}],["path",{d:"M2 8V4"}],["path",{d:"M22 6H2"}],["path",{d:"M22 8V4"}],["path",{d:"M6 15v-3"}],["rect",{x:"2",y:"12",width:"20",height:"8",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CR=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HR=[["path",{d:"M6 11h8a4 4 0 0 0 0-8H9v18"}],["path",{d:"M6 15h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _R=[["path",{d:"M10 2v15"}],["path",{d:"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z"}],["path",{d:"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SR=[["path",{d:"M7 21h10"}],["path",{d:"M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"}],["path",{d:"M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1"}],["path",{d:"m13 12 4-4"}],["path",{d:"M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VR=[["path",{d:"m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777"}],["path",{d:"M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25"}],["path",{d:"M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9"}],["path",{d:"m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2"}],["rect",{width:"20",height:"4",x:"2",y:"11",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $R=[["path",{d:"M4 10a7.31 7.31 0 0 0 10 10Z"}],["path",{d:"m9 15 3-3"}],["path",{d:"M17 13a6 6 0 0 0-6-6"}],["path",{d:"M21 13A10 10 0 0 0 11 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LR=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5"}],["path",{d:"M16.5 7.5 19 5"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5"}],["path",{d:"M9 21a6 6 0 0 0-6-6"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TR=[["path",{d:"m20 19.5-5.5 1.2"}],["path",{d:"M14.5 4v11.22a1 1 0 0 0 1.242.97L20 15.2"}],["path",{d:"m2.978 19.351 5.549-1.363A2 2 0 0 0 10 16V2"}],["path",{d:"M20 10 4 13.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PR=[["path",{d:"M10 2v3a1 1 0 0 0 1 1h5"}],["path",{d:"M18 18v-6a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6"}],["path",{d:"M18 22H4a2 2 0 0 1-2-2V6"}],["path",{d:"M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DR=[["path",{d:"M12.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4v4.35"}],["path",{d:"m16 19 2 2 4-4"}],["path",{d:"M17 15.13V14a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OR=[["path",{d:"M13.33 13H8a1 1 0 00-1 1v7"}],["path",{d:"M14.363 17.634a2 2 0 00-.506.854l-.837 2.87a.5.5 0 00.62.62l2.87-.837a2 2 0 00.854-.506l4.013-4.009a1 1 0 10-3.004-3.004z"}],["path",{d:"M7 3v4a1 1 0 001 1h7"}],["path",{d:"M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h10.2a2 2 0 011.4.6l3.8 3.8a2 2 0 01.6 1.4v.3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zR=[["path",{d:"M13 13H8a1 1 0 0 0-1 1v7"}],["path",{d:"M14 8h1"}],["path",{d:"M17 21v-4"}],["path",{d:"m2 2 20 20"}],["path",{d:"M20.41 20.41A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .59-1.41"}],["path",{d:"M29.5 11.5s5 5 4 5"}],["path",{d:"M9 3h6.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RR=[["path",{d:"M12.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V12"}],["path",{d:"M16 13H8a1 1 0 0 0-1 1v7"}],["path",{d:"M19 22v-6"}],["path",{d:"M22 19h-6"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yo=[["path",{d:"M5 7v11a1 1 0 0 0 1 1h11"}],["path",{d:"M5.293 18.707 11 13"}],["circle",{cx:"19",cy:"19",r:"2"}],["circle",{cx:"5",cy:"5",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IR=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ER=[["path",{d:"M12 3v18"}],["path",{d:"m19 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"}],["path",{d:"m5 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M7 21h10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BR=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M8 7v10"}],["path",{d:"M12 7v10"}],["path",{d:"M17 7v10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FR=[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}],["path",{d:"M14 15H9v-5"}],["path",{d:"M16 3h5v5"}],["path",{d:"M21 3 9 15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qR=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UR=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 9h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NR=[["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 4.172 4.306l-3.447 3.62a1 1 0 0 1-1.449 0z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZR=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 12h10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jR=[["path",{d:"M17 12v4a1 1 0 0 1-1 1h-4"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M17 8V7"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M7 17h.01"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["rect",{x:"7",y:"7",width:"5",height:"5",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WR=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 8h8"}],["path",{d:"M7 12h10"}],["path",{d:"M7 16h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GR=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"m16 16-1.9-1.9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KR=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XR=[["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M18 4.933V21"}],["path",{d:"m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6"}],["path",{d:"m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11"}],["path",{d:"M6 4.933V21"}],["circle",{cx:"12",cy:"9",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JR=[["path",{d:"M5.42 9.42 8 12"}],["circle",{cx:"4",cy:"8",r:"2"}],["path",{d:"m14 6-8.58 8.58"}],["circle",{cx:"4",cy:"16",r:"2"}],["path",{d:"M10.8 14.8 14 18"}],["path",{d:"M16 12h-2"}],["path",{d:"M22 12h-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YR=[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M8.12 8.12 12 12"}],["path",{d:"M20 4 8.12 15.88"}],["circle",{cx:"6",cy:"18",r:"3"}],["path",{d:"M14.8 14.8 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QR=[["path",{d:"M21 4h-3.5l2 11.05"}],["path",{d:"M6.95 17h5.142c.523 0 .95-.406 1.063-.916a6.5 6.5 0 0 1 5.345-5.009"}],["circle",{cx:"19.5",cy:"17.5",r:"2.5"}],["circle",{cx:"4.5",cy:"17.5",r:"2.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tI=[["path",{d:"M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3"}],["path",{d:"M8 21h8"}],["path",{d:"M12 17v4"}],["path",{d:"m22 3-5 5"}],["path",{d:"m17 3 5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aI=[["path",{d:"M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3"}],["path",{d:"M8 21h8"}],["path",{d:"M12 17v4"}],["path",{d:"m17 8 5-5"}],["path",{d:"M17 3h5v5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eI=[["path",{d:"M15 12h-5"}],["path",{d:"M15 8h-5"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sI=[["path",{d:"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nI=[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}],["path",{d:"M11 7v4"}],["path",{d:"M11 15h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oI=[["path",{d:"m8 11 2 2 4-4"}],["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lI=[["path",{d:"m13 13.5 2-2.5-2-2.5"}],["path",{d:"m21 21-4.3-4.3"}],["path",{d:"M9 8.5 7 11l2 2.5"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iI=[["path",{d:"m13.5 8.5-5 5"}],["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cI=[["path",{d:"m13.5 8.5-5 5"}],["path",{d:"m8.5 8.5 5 5"}],["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hI=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rI=[["path",{d:"M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0"}],["path",{d:"M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const go=[["path",{d:"M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z"}],["path",{d:"M6 12h16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dI=[["rect",{x:"14",y:"14",width:"8",height:"8",rx:"2"}],["rect",{x:"2",y:"2",width:"8",height:"8",rx:"2"}],["path",{d:"M7 14v1a2 2 0 0 0 2 2h1"}],["path",{d:"M14 7h1a2 2 0 0 1 2 2v1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pI=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{d:"m21.854 2.147-10.94 10.939"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uI=[["path",{d:"m16 16-4 4-4-4"}],["path",{d:"M3 12h18"}],["path",{d:"m8 8 4-4 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MI=[["path",{d:"M12 3v18"}],["path",{d:"m16 16 4-4-4-4"}],["path",{d:"m8 8-4 4 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vI=[["path",{d:"m10.852 14.772-.383.923"}],["path",{d:"M13.148 14.772a3 3 0 1 0-2.296-5.544l-.383-.923"}],["path",{d:"m13.148 9.228.383-.923"}],["path",{d:"m13.53 15.696-.382-.924a3 3 0 1 1-2.296-5.544"}],["path",{d:"m14.772 10.852.923-.383"}],["path",{d:"m14.772 13.148.923.383"}],["path",{d:"M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5"}],["path",{d:"M4.5 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5"}],["path",{d:"M6 18h.01"}],["path",{d:"M6 6h.01"}],["path",{d:"m9.228 10.852-.923-.383"}],["path",{d:"m9.228 13.148-.923.383"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fI=[["path",{d:"M6 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 6h.01"}],["path",{d:"M6 18h.01"}],["path",{d:"m13 6-4 6h6l-4 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mI=[["path",{d:"M7 2h13a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5"}],["path",{d:"M10 10 2.5 2.5C2 2 2 2.5 2 5v3a2 2 0 0 0 2 2h6z"}],["path",{d:"M22 17v-1a2 2 0 0 0-2-2h-1"}],["path",{d:"M4 14a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16.5l1-.5.5.5-8-8H4z"}],["path",{d:"M6 18h.01"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yI=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gI=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xI=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bI=[["path",{d:"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"}],["rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"}],["circle",{cx:"17.5",cy:"17.5",r:"3.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kI=[["path",{d:"M12 2v13"}],["path",{d:"m16 6-4-4-4 4"}],["path",{d:"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wI=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AI=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["line",{x1:"3",x2:"21",y1:"9",y2:"9"}],["line",{x1:"3",x2:"21",y1:"15",y2:"15"}],["line",{x1:"9",x2:"9",y1:"9",y2:"21"}],["line",{x1:"15",x2:"15",y1:"9",y2:"21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CI=[["path",{d:"M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HI=[["path",{d:"M12 12V9a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"}],["path",{d:"M16 20v-3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"}],["path",{d:"M20 22V2"}],["path",{d:"M4 12h16"}],["path",{d:"M4 20h16"}],["path",{d:"M4 2v20"}],["path",{d:"M4 4h16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _I=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SI=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m4.243 5.21 14.39 12.472"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VI=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $I=[["path",{d:"M11 22c-3.806-1.45-7-3.966-7-9V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v4"}],["path",{d:"M14.923 16.547 14 16.164"}],["path",{d:"m14.923 18.843-.923.383"}],["path",{d:"M16.547 14.923 16.164 14"}],["path",{d:"m16.547 20.467-.383.924"}],["path",{d:"m18.843 14.923.383-.923"}],["path",{d:"m19.225 21.391-.382-.924"}],["path",{d:"m20.467 16.547.923-.383"}],["path",{d:"m20.467 18.843.923.383"}],["circle",{cx:"17.695",cy:"17.695",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LI=[["path",{d:"m10.929 14.467-.383.924"}],["path",{d:"M10.929 8.923 10.546 8"}],["path",{d:"M13.225 8.923 13.608 8"}],["path",{d:"m13.607 15.391-.382-.924"}],["path",{d:"m14.849 10.547.923-.383"}],["path",{d:"m14.849 12.843.923.383"}],["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9.305 10.547-.923-.383"}],["path",{d:"m9.305 12.843-.923.383"}],["circle",{cx:"12.077",cy:"11.695",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TI=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M8 12h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M16 12h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PI=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 22V2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DI=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M9 12h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OI=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M9 12h6"}],["path",{d:"M12 9v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zI=[["path",{d:"m2 2 20 20"}],["path",{d:"M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71"}],["path",{d:"M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xo=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RI=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M6.376 18.91a6 6 0 0 1 11.249.003"}],["circle",{cx:"12",cy:"11",r:"4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bo=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m14.5 9.5-5 5"}],["path",{d:"m9.5 9.5 5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const II=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EI=[["circle",{cx:"12",cy:"12",r:"8"}],["path",{d:"M12 2v7.5"}],["path",{d:"m19 5-5.23 5.23"}],["path",{d:"M22 12h-7.5"}],["path",{d:"m19 19-5.23-5.23"}],["path",{d:"M12 14.5V22"}],["path",{d:"M10.23 13.77 5 19"}],["path",{d:"M9.5 12H2"}],["path",{d:"M10.23 10.23 5 5"}],["circle",{cx:"12",cy:"12",r:"2.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BI=[["path",{d:"M12 10.189V14"}],["path",{d:"M12 2v3"}],["path",{d:"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FI=[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qI=[["path",{d:"M16 10a4 4 0 0 1-8 0"}],["path",{d:"M3.103 6.034h17.794"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UI=[["path",{d:"m15 11-1 9"}],["path",{d:"m19 11-4-7"}],["path",{d:"M2 11h20"}],["path",{d:"m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"}],["path",{d:"M4.5 15.5h15"}],["path",{d:"m5 11 4-7"}],["path",{d:"m9 11 1 9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NI=[["path",{d:"M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z"}],["path",{d:"M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z"}],["path",{d:"m9 15 7.879-7.878"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZI=[["path",{d:"m4 4 2.5 2.5"}],["path",{d:"M13.5 6.5a4.95 4.95 0 0 0-7 7"}],["path",{d:"M15 5 5 15"}],["path",{d:"M14 17v.01"}],["path",{d:"M10 16v.01"}],["path",{d:"M13 13v.01"}],["path",{d:"M16 10v.01"}],["path",{d:"M11 20v.01"}],["path",{d:"M17 14v.01"}],["path",{d:"M20 11v.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jI=[["circle",{cx:"8",cy:"21",r:"1"}],["circle",{cx:"19",cy:"21",r:"1"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WI=[["path",{d:"M4 13V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 22v-5"}],["path",{d:"M14 19v-2"}],["path",{d:"M18 20v-3"}],["path",{d:"M2 13h20"}],["path",{d:"M6 20v-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GI=[["path",{d:"M11 12h.01"}],["path",{d:"M13 22c.5-.5 1.12-1 2.5-1-1.38 0-2-.5-2.5-1"}],["path",{d:"M14 2a3.28 3.28 0 0 1-3.227 1.798l-6.17-.561A2.387 2.387 0 1 0 4.387 8H15.5a1 1 0 0 1 0 13 1 1 0 0 0 0-5H12a7 7 0 0 1-7-7V8"}],["path",{d:"M14 8a8.5 8.5 0 0 1 0 8"}],["path",{d:"M16 16c2 0 4.5-4 4-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KI=[["path",{d:"M12 22v-5.172a2 2 0 0 0-.586-1.414L9.5 13.5"}],["path",{d:"M14.5 14.5 12 17"}],["path",{d:"M17 8.8A6 6 0 0 1 13.8 20H10A6.5 6.5 0 0 1 7 8a5 5 0 0 1 10 0z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XI=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JI=[["path",{d:"m15 15 6 6m-6-6v4.8m0-4.8h4.8"}],["path",{d:"M9 19.8V15m0 0H4.2M9 15l-6 6"}],["path",{d:"M15 4.2V9m0 0h4.8M15 9l6-6"}],["path",{d:"M9 4.2V9m0 0H4.2M9 9 3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YI=[["path",{d:"M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QI=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}],["path",{d:"M12 20v-8"}],["path",{d:"M17 20V8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aE=[["path",{d:"M2 20h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eE=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}],["path",{d:"M12 20v-8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}],["path",{d:"M12 20v-8"}],["path",{d:"M17 20V8"}],["path",{d:"M22 4v16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nE=[["path",{d:"m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284"}],["path",{d:"M3 21h18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oE=[["path",{d:"M10 9H4L2 7l2-2h6"}],["path",{d:"M14 5h6l2 2-2 2h-6"}],["path",{d:"M10 22V4a2 2 0 1 1 4 0v18"}],["path",{d:"M8 22h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lE=[["path",{d:"M12 13v8"}],["path",{d:"M12 3v3"}],["path",{d:"M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iE=[["path",{d:"M7 18v-6a5 5 0 1 1 10 0v6"}],["path",{d:"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"}],["path",{d:"M21 12h1"}],["path",{d:"M18.5 4.5 18 5"}],["path",{d:"M2 12h1"}],["path",{d:"M12 2v1"}],["path",{d:"m4.929 4.929.707.707"}],["path",{d:"M12 12v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cE=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hE=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rE=[["path",{d:"m12.5 17-.5-1-.5 1h1z"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"9",cy:"12",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=[["path",{d:"M22 2 2 22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=[["path",{d:"M11 16.586V19a1 1 0 0 1-1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uE=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ko=[["path",{d:"M10 8h4"}],["path",{d:"M12 21v-9"}],["path",{d:"M12 8V3"}],["path",{d:"M17 16h4"}],["path",{d:"M19 12V3"}],["path",{d:"M19 21v-5"}],["path",{d:"M3 14h4"}],["path",{d:"M5 10V3"}],["path",{d:"M5 21v-7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ME=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12.667 8 10 12h4l-2.667 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vE=[["rect",{width:"7",height:"12",x:"2",y:"6",rx:"1"}],["path",{d:"M13 8.32a7.43 7.43 0 0 1 0 7.36"}],["path",{d:"M16.46 6.21a11.76 11.76 0 0 1 0 11.58"}],["path",{d:"M19.91 4.1a15.91 15.91 0 0 1 .01 15.8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fE=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mE=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yE=[["path",{d:"M22 11v1a10 10 0 1 1-9-10"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}],["path",{d:"M16 5h6"}],["path",{d:"M19 2v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gE=[["path",{d:"M2 13a6 6 0 1 0 12 0 4 4 0 1 0-8 0 2 2 0 0 0 4 0"}],["circle",{cx:"10",cy:"13",r:"8"}],["path",{d:"M2 21h12c4.4 0 8-3.6 8-8V7a2 2 0 1 0-4 0v6"}],["path",{d:"M18 3 19.1 5.2"}],["path",{d:"M22 3 20.9 5.2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xE=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bE=[["path",{d:"M10.5 2v4"}],["path",{d:"M14 2H7a2 2 0 0 0-2 2"}],["path",{d:"M19.29 14.76A6.67 6.67 0 0 1 17 11a6.6 6.6 0 0 1-2.29 3.76c-1.15.92-1.71 2.04-1.71 3.19 0 2.22 1.8 4.05 4 4.05s4-1.83 4-4.05c0-1.16-.57-2.26-1.71-3.19"}],["path",{d:"M9.607 21H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h7V7a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kE=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wE=[["path",{d:"M11 2h2"}],["path",{d:"m14.28 14-4.56 8"}],["path",{d:"m21 22-1.558-4H4.558"}],["path",{d:"M3 10v2"}],["path",{d:"M6.245 15.04A2 2 0 0 1 8 14h12a1 1 0 0 1 .864 1.505l-3.11 5.457A2 2 0 0 1 16 22H4a1 1 0 0 1-.863-1.506z"}],["path",{d:"M7 2a4 4 0 0 1-4 4"}],["path",{d:"m8.66 7.66 1.41 1.41"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AE=[["path",{d:"M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"}],["path",{d:"M7 21h10"}],["path",{d:"M19.5 12 22 6"}],["path",{d:"M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62"}],["path",{d:"M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62"}],["path",{d:"M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CE=[["path",{d:"M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HE=[["path",{d:"M12 18v4"}],["path",{d:"M2 14.499a5.5 5.5 0 0 0 9.591 3.675.6.6 0 0 1 .818.001A5.5 5.5 0 0 0 22 14.5c0-2.29-1.5-4-3-5.5l-5.492-5.312a2 2 0 0 0-3-.02L5 8.999c-1.5 1.5-3 3.2-3 5.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _E=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wo=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SE=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VE=[["path",{d:"M8.8 20v-4.1l1.9.2a2.3 2.3 0 0 0 2.164-2.1V8.3A5.37 5.37 0 0 0 2 8.25c0 2.8.656 3.054 1 4.55a5.77 5.77 0 0 1 .029 2.758L2 20"}],["path",{d:"M19.8 17.8a7.5 7.5 0 0 0 .003-10.603"}],["path",{d:"M17 15a3.5 3.5 0 0 0-.025-4.975"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $E=[["path",{d:"m6 16 6-12 6 12"}],["path",{d:"M8 12h8"}],["path",{d:"M4 21c1.1 0 1.1-1 2.3-1s1.1 1 2.3 1c1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LE=[["path",{d:"m6 16 6-12 6 12"}],["path",{d:"M8 12h8"}],["path",{d:"m16 20 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TE=[["path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{d:"M5 17A12 12 0 0 1 17 5"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PE=[["path",{d:"M16 3h5v5"}],["path",{d:"M8 3H3v5"}],["path",{d:"M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"}],["path",{d:"m15 9 6-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DE=[["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M5 17A12 12 0 0 1 17 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OE=[["path",{d:"M17 13.44 4.442 17.082A2 2 0 0 0 4.982 21H19a2 2 0 0 0 .558-3.921l-1.115-.32A2 2 0 0 1 17 14.837V7.66"}],["path",{d:"m7 10.56 12.558-3.642A2 2 0 0 0 19.018 3H5a2 2 0 0 0-.558 3.921l1.115.32A2 2 0 0 1 7 9.163v7.178"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zE=[["path",{d:"m15 10.42 4.8-5.07"}],["path",{d:"M19 18h3"}],["path",{d:"M9.5 22 21.414 9.415A2 2 0 0 0 21.2 6.4l-5.61-4.208A1 1 0 0 0 14 3v2a2 2 0 0 1-1.394 1.906L8.677 8.053A1 1 0 0 0 8 9c-.155 6.393-2.082 9-4 9a2 2 0 0 0 0 4h14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RE=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IE=[["path",{d:"M3 3h.01"}],["path",{d:"M7 5h.01"}],["path",{d:"M11 7h.01"}],["path",{d:"M3 7h.01"}],["path",{d:"M7 9h.01"}],["path",{d:"M3 11h.01"}],["rect",{width:"4",height:"4",x:"15",y:"5"}],["path",{d:"m19 9 2 2v10c0 .6-.4 1-1 1h-6c-.6 0-1-.4-1-1V11l2-2"}],["path",{d:"m13 14 8-2"}],["path",{d:"m13 19 8-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EE=[["path",{d:"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3"}],["path",{d:"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4"}],["path",{d:"M5 21h14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ao=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M17 12h-2l-2 5-2-10-2 5H7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Co=[["path",{d:"M15 15H9l6-6"}],["path",{d:"M9 15V9"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ho=[["path",{d:"M15 15 9 9"}],["path",{d:"M9 15h6V9"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _o=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 8v8"}],["path",{d:"m8 12 4 4 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const So=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m12 8-4 4 4 4"}],["path",{d:"M16 12H8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vo=[["path",{d:"M13 21h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6"}],["path",{d:"m3 21 9-9"}],["path",{d:"M9 21H3v-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $o=[["path",{d:"M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"}],["path",{d:"m21 21-9-9"}],["path",{d:"M21 15v6h-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lo=[["path",{d:"M13 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6"}],["path",{d:"m3 3 9 9"}],["path",{d:"M3 9V3h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const To=[["path",{d:"M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6"}],["path",{d:"m21 3-9 9"}],["path",{d:"M15 3h6v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BE=[["path",{d:"m10 16 4-4-4-4"}],["path",{d:"M3 12h11"}],["path",{d:"M3 8V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FE=[["path",{d:"M10 12h11"}],["path",{d:"m17 16 4-4-4-4"}],["path",{d:"M21 6.344V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-1.344"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Po=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M8 12h8"}],["path",{d:"m12 16 4-4-4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Do=[["path",{d:"M15 15 9 9"}],["path",{d:"M9 15V9h6"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m16 12-4-4-4 4"}],["path",{d:"M12 16V8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zo=[["path",{d:"M15 15V9H9"}],["path",{d:"m9 15 6-6"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ro=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 8v8"}],["path",{d:"m8.5 14 7-4"}],["path",{d:"m8.5 10 7 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Io=[["line",{x1:"5",y1:"3",x2:"19",y2:"3"}],["line",{x1:"3",y1:"5",x2:"3",y2:"19"}],["line",{x1:"21",y1:"5",x2:"21",y2:"19"}],["line",{x1:"9",y1:"21",x2:"10",y2:"21"}],["line",{x1:"14",y1:"21",x2:"15",y2:"21"}],["path",{d:"M 3 5 A2 2 0 0 1 5 3"}],["path",{d:"M 19 3 A2 2 0 0 1 21 5"}],["path",{d:"M 5 21 A2 2 0 0 1 3 19"}],["path",{d:"M 21 19 A2 2 0 0 1 19 21"}],["circle",{cx:"8.5",cy:"8.5",r:"1.5"}],["line",{x1:"9.56066",y1:"9.56066",x2:"12",y2:"12"}],["line",{x1:"17",y1:"17",x2:"14.82",y2:"14.82"}],["circle",{cx:"8.5",cy:"15.5",r:"1.5"}],["line",{x1:"9.56066",y1:"14.43934",x2:"17",y2:"7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eo=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h3"}],["path",{d:"M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3"}],["path",{d:"M12 20v2"}],["path",{d:"M12 14v2"}],["path",{d:"M12 8v2"}],["path",{d:"M12 2v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bo=[["path",{d:"M21 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3"}],["path",{d:"M4 12H2"}],["path",{d:"M10 12H8"}],["path",{d:"M16 12h-2"}],["path",{d:"M22 12h-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q2=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 8h7"}],["path",{d:"M8 12h6"}],["path",{d:"M11 16h5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fo=[["path",{d:"M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344"}],["path",{d:"m9 11 3 3L22 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m16 10-4 4-4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const No=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m14 16-4-4 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m10 8 4 4-4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jo=[["path",{d:"m10 9-3 3 3 3"}],["path",{d:"m14 15 3-3-3-3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m8 14 4-4 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qE=[["path",{d:"M10 9.5 8 12l2 2.5"}],["path",{d:"M14 21h1"}],["path",{d:"m14 9.5 2 2.5-2 2.5"}],["path",{d:"M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2"}],["path",{d:"M9 21h1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UE=[["path",{d:"M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2"}],["path",{d:"M9 21h1"}],["path",{d:"M14 21h1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Go=[["path",{d:"M8 7v7"}],["path",{d:"M12 7v4"}],["path",{d:"M16 7v9"}],["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M9 3h1"}],["path",{d:"M14 3h1"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 9v1"}],["path",{d:"M21 14v1"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M14 21h1"}],["path",{d:"M9 21h1"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M3 14v1"}],["path",{d:"M3 9v1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ko=[["path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h2"}],["path",{d:"M14 3h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v2"}],["path",{d:"M3 14v1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t0=[["path",{d:"M14 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 14v1"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M3 9v1"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M7 12h10"}],["path",{d:"M7 16h6"}],["path",{d:"M7 8h8"}],["path",{d:"M9 21h1"}],["path",{d:"M9 3h1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NE=[["path",{d:"M14 21h1"}],["path",{d:"M21 14v1"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2"}],["path",{d:"M3 9v1"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 21h1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xo=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"16",y2:"16"}],["line",{x1:"12",x2:"12",y1:"8",y2:"8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 10h10"}],["path",{d:"M7 14h10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tl=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3"}],["path",{d:"M9 11.2h5.7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const al=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M8 7v7"}],["path",{d:"M12 7v4"}],["path",{d:"M16 7v9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const el=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 7v10"}],["path",{d:"M11 7v10"}],["path",{d:"m15 7 2 10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sl=[["path",{d:"M8 16V8.5a.5.5 0 0 1 .9-.3l2.7 3.599a.5.5 0 0 0 .8 0l2.7-3.6a.5.5 0 0 1 .9.3V16"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nl=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 8h10"}],["path",{d:"M7 12h10"}],["path",{d:"M7 16h10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ol=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M8 12h8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ll=[["path",{d:"M3.6 3.6A2 2 0 0 1 5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-.59 1.41"}],["path",{d:"M3 8.7V19a2 2 0 0 0 2 2h10.3"}],["path",{d:"m2 2 20 20"}],["path",{d:"M13 13a3 3 0 1 0 0-6H9v2"}],["path",{d:"M9 17v-2.3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const il=[["path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{d:"M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cl=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 17V7h4a3 3 0 0 1 0 6H9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZE=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["line",{x1:"10",x2:"10",y1:"15",y2:"9"}],["line",{x1:"14",x2:"14",y1:"15",y2:"9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qa=[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}],["path",{d:"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hl=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m15 9-6 6"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 15h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rl=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 7h10"}],["path",{d:"M10 7v10"}],["path",{d:"M16 17a2 2 0 0 1-2-2V7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dl=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 12H9.5a2.5 2.5 0 0 1 0-5H17"}],["path",{d:"M12 7v10"}],["path",{d:"M16 7v10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pl=[["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ul=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M8 12h8"}],["path",{d:"M12 8v8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ml=[["path",{d:"M12 7v4"}],["path",{d:"M7.998 9.003a5 5 0 1 0 8-.005"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jE=[["path",{d:"M21 11a8 8 0 0 0-8-8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WE=[["path",{d:"M7 12h2l2 5 2-10h4"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vl=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["circle",{cx:"8.5",cy:"8.5",r:"1.5"}],["line",{x1:"9.56066",y1:"9.56066",x2:"12",y2:"12"}],["line",{x1:"17",y1:"17",x2:"14.82",y2:"14.82"}],["circle",{cx:"8.5",cy:"15.5",r:"1.5"}],["line",{x1:"9.56066",y1:"14.43934",x2:"17",y2:"7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fl=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M16 8.9V7H8l4 5-4 5h8v-1.9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ml=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["line",{x1:"9",x2:"15",y1:"15",y2:"9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yl=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gl=[["path",{d:"M5 8V5c0-1 1-2 2-2h10c1 0 2 1 2 2v3"}],["path",{d:"M19 16v3c0 1-1 2-2 2H7c-1 0-2-1-2-2v-3"}],["line",{x1:"4",x2:"20",y1:"12",y2:"12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GE=[["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KE=[["path",{d:"M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2"}],["path",{d:"M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2"}],["rect",{width:"8",height:"8",x:"14",y:"14",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XE=[["path",{d:"M11.035 7.69a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JE=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["rect",{x:"9",y:"9",width:"6",height:"6",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xl=[["path",{d:"m7 11 2-2-2-2"}],["path",{d:"M11 13h4"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bl=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kl=[["path",{d:"M18 21a6 6 0 0 0-12 0"}],["circle",{cx:"12",cy:"11",r:"4"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wl=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"m15 9-6 6"}],["path",{d:"m9 9 6 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YE=[["path",{d:"M16 12v2a2 2 0 0 1-2 2H9a1 1 0 0 0-1 1v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h0"}],["path",{d:"M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3a1 1 0 0 1-1 1h-5a2 2 0 0 0-2 2v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QE=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tB=[["path",{d:"M10 22a2 2 0 0 1-2-2"}],["path",{d:"M14 2a2 2 0 0 1 2 2"}],["path",{d:"M16 22h-2"}],["path",{d:"M2 10V8"}],["path",{d:"M2 4a2 2 0 0 1 2-2"}],["path",{d:"M20 8a2 2 0 0 1 2 2"}],["path",{d:"M22 14v2"}],["path",{d:"M22 20a2 2 0 0 1-2 2"}],["path",{d:"M4 16a2 2 0 0 1-2-2"}],["path",{d:"M8 10a2 2 0 0 1 2-2h5a1 1 0 0 1 1 1v5a2 2 0 0 1-2 2H9a1 1 0 0 1-1-1z"}],["path",{d:"M8 2h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aB=[["path",{d:"M10 22a2 2 0 0 1-2-2"}],["path",{d:"M16 22h-2"}],["path",{d:"M16 4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-5a2 2 0 0 1 2-2h5a1 1 0 0 0 1-1z"}],["path",{d:"M20 8a2 2 0 0 1 2 2"}],["path",{d:"M22 14v2"}],["path",{d:"M22 20a2 2 0 0 1-2 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eB=[["path",{d:"M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3a1 1 0 0 0 1 1h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-3a1 1 0 0 0-1-1z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sB=[["path",{d:"M13.77 3.043a34 34 0 0 0-3.54 0"}],["path",{d:"M13.771 20.956a33 33 0 0 1-3.541.001"}],["path",{d:"M20.18 17.74c-.51 1.15-1.29 1.93-2.439 2.44"}],["path",{d:"M20.18 6.259c-.51-1.148-1.291-1.929-2.44-2.438"}],["path",{d:"M20.957 10.23a33 33 0 0 1 0 3.54"}],["path",{d:"M3.043 10.23a34 34 0 0 0 .001 3.541"}],["path",{d:"M6.26 20.179c-1.15-.508-1.93-1.29-2.44-2.438"}],["path",{d:"M6.26 3.82c-1.149.51-1.93 1.291-2.44 2.44"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nB=[["path",{d:"M12 3c7.2 0 9 1.8 9 9s-1.8 9-9 9-9-1.8-9-9 1.8-9 9-9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oB=[["path",{d:"M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13"}],["path",{d:"M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z"}],["path",{d:"M5 22h14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lB=[["path",{d:"M15.236 22a3 3 0 0 0-2.2-5"}],["path",{d:"M16 20a3 3 0 0 1 3-3h1a2 2 0 0 0 2-2v-2a4 4 0 0 0-4-4V4"}],["path",{d:"M18 13h.01"}],["path",{d:"M18 6a4 4 0 0 0-4 4 7 7 0 0 0-7 7c0-5 4-5 4-10.5a4.5 4.5 0 1 0-9 0 2.5 2.5 0 0 0 5 0C7 10 3 11 3 17c0 2.8 2.2 5 5 5h10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iB=[["path",{d:"m19.06 12.501 2.78-2.707a.53.53 0 0 0-.294-.905l-5.166-.755a2.1 2.1 0 0 1-1.595-1.16l-2.31-4.68a.53.53 0 0 0-.95.001L9.216 6.974a2.1 2.1 0 0 1-1.597 1.16l-5.165.755a.53.53 0 0 0-.294.906l3.736 3.637a2.1 2.1 0 0 1 .611 1.879l-.88 5.139a.53.53 0 0 0 .769.56l4.617-2.428.027-.014"}],["path",{d:"m15 18 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cB=[["path",{d:"M12 18.338a2.1 2.1 0 0 0-.987.244L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679A.53.53 0 0 1 12 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hB=[["path",{d:"M15 18h6"}],["path",{d:"M17.688 14a2.1 2.1 0 0 1 .416-.568l3.736-3.638a.53.53 0 0 0-.294-.905l-5.166-.755a2.1 2.1 0 0 1-1.595-1.16l-2.31-4.68a.53.53 0 0 0-.95.001L9.216 6.974a2.1 2.1 0 0 1-1.597 1.16l-5.165.755a.53.53 0 0 0-.294.906l3.736 3.637a2.1 2.1 0 0 1 .611 1.879l-.88 5.139a.53.53 0 0 0 .769.56l4.617-2.428.027-.014"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rB=[["path",{d:"M11.013 18.582 6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904L20 11.5"}],["path",{d:"M15 18h6"}],["path",{d:"M18 15v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dB=[["path",{d:"m10.344 4.688 1.181-2.393a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.237 3.152"}],["path",{d:"m17.945 17.945.43 2.505a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a8 8 0 0 0 .4-.099"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pB=[["path",{d:"m15.5 15.5 5 5"}],["path",{d:"m20.063 11.525 1.777-1.731a.53.53 0 0 0-.294-.905l-5.166-.755a2.1 2.1 0 0 1-1.595-1.16l-2.31-4.68a.53.53 0 0 0-.95.001L9.216 6.974a2.1 2.1 0 0 1-1.597 1.16l-5.165.755a.53.53 0 0 0-.294.906l3.736 3.637a2.1 2.1 0 0 1 .611 1.879l-.88 5.139a.53.53 0 0 0 .769.56l4.617-2.428a2.1 2.1 0 0 1 .987-.243 2 2 0 0 1 .132.004"}],["path",{d:"m20.5 15.5-5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uB=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MB=[["path",{d:"M13.971 4.285A2 2 0 0 1 17 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M21 20V4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vB=[["path",{d:"M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}],["path",{d:"M3 4v16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fB=[["path",{d:"M11 2v2"}],["path",{d:"M5 2v2"}],["path",{d:"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"}],["path",{d:"M8 15a6 6 0 0 0 12 0v-3"}],["circle",{cx:"20",cy:"10",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mB=[["path",{d:"M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"}],["path",{d:"M15 3v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M10 16s.8 1 2 1c1.3 0 2-1 2-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yB=[["path",{d:"m15 19 2 2 4-4"}],["path",{d:"M15 3v5a1 1 0 0 0 1 1h5"}],["path",{d:"M21 13V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gB=[["path",{d:"M15 3v5a1 1 0 0 0 1 1h5"}],["path",{d:"M21 14V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.35"}],["path",{d:"M21 18h-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xB=[["path",{d:"M15 3v5a1 1 0 0 0 1 1h5"}],["path",{d:"m2 2 20 20"}],["path",{d:"M3.586 3.586A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.414-.586"}],["path",{d:"M8.656 3H15a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 21 9v6.344"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bB=[["path",{d:"M15 3v5a1 1 0 0 0 1 1h5"}],["path",{d:"m16 16 5 5"}],["path",{d:"M21 12V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7"}],["path",{d:"m21 16-5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kB=[["path",{d:"M15 3v5a1 1 0 0 0 1 1h5"}],["path",{d:"M18 15v6"}],["path",{d:"M21 12.356V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.355"}],["path",{d:"M21 18h-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wB=[["path",{d:"M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"}],["path",{d:"M15 3v5a1 1 0 0 0 1 1h5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AB=[["path",{d:"M10 8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 16 14v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z"}],["path",{d:"M10 8v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 4a2 2 0 0 1 2-2h6a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 22 8v6a2 2 0 0 1-2 2"}],["path",{d:"M16 2v5a1 1 0 0 0 1 1h5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CB=[["path",{d:"M11.264 2.205A4 4 0 0 0 6.42 4.211l-4 8a4 4 0 0 0 1.359 5.117l6 4a4 4 0 0 0 4.438 0l6-4a4 4 0 0 0 1.576-4.592l-2-6a4 4 0 0 0-2.53-2.53z"}],["path",{d:"M11.99 22 14 12l7.822 3.184"}],["path",{d:"M14 12 8.47 2.302"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HB=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _B=[["rect",{width:"20",height:"6",x:"2",y:"4",rx:"2"}],["rect",{width:"20",height:"6",x:"2",y:"14",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SB=[["path",{d:"M16 4H9a3 3 0 0 0-2.83 4"}],["path",{d:"M14 12a4 4 0 0 1 0 8H6"}],["line",{x1:"4",x2:"20",y1:"12",y2:"12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VB=[["path",{d:"m4 5 8 8"}],["path",{d:"m12 5-8 8"}],["path",{d:"M20 19h-4c0-1.5.44-2 1.5-2.5S20 15.33 20 14c0-.47-.17-.93-.48-1.29a2.11 2.11 0 0 0-2.62-.44c-.42.24-.74.62-.9 1.07"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $B=[["rect",{width:"6",height:"20",x:"4",y:"2",rx:"2"}],["rect",{width:"6",height:"20",x:"14",y:"2",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LB=[["path",{d:"M15 4H7"}],["path",{d:"m18 16 3 3-3 3"}],["path",{d:"M3 4v13a2 2 0 0 0 2 2h16"}],["path",{d:"M7 14h7"}],["path",{d:"M7 9h12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TB=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PB=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DB=[["path",{d:"M12 2v2"}],["path",{d:"M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715"}],["path",{d:"M16 12a4 4 0 0 0-4-4"}],["path",{d:"m19 5-1.256 1.256"}],["path",{d:"M20 12h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OB=[["path",{d:"M10 21v-1"}],["path",{d:"M10 4V3"}],["path",{d:"M10 9a3 3 0 0 0 0 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6 1.5-3H22"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h1"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"m3.64 18.36.7-.7"}],["path",{d:"m4.34 6.34-.7-.7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zB=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RB=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IB=[["path",{d:"M12 10V2"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m16 6-4 4-4-4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EB=[["path",{d:"m4 19 8-8"}],["path",{d:"m12 19-8-8"}],["path",{d:"M20 12h-4c0-1.5.442-2 1.5-2.5S20 8.334 20 7.002c0-.472-.17-.93-.484-1.29a2.105 2.105 0 0 0-2.617-.436c-.42.239-.738.614-.899 1.06"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BB=[["path",{d:"M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z"}],["path",{d:"M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7"}],["path",{d:"M 7 17h.01"}],["path",{d:"m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FB=[["path",{d:"M10 21V3h8"}],["path",{d:"M6 16h9"}],["path",{d:"M10 9.5h7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qB=[["path",{d:"M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"}],["path",{d:"M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5"}],["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"m18 22-3-3 3-3"}],["path",{d:"m6 2 3 3-3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UB=[["path",{d:"m11 19-6-6"}],["path",{d:"m5 21-2-2"}],["path",{d:"m8 16-4 4"}],["path",{d:"M9.5 17.5 21 6V3h-3L6.5 14.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NB=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZB=[["path",{d:"m18 2 4 4"}],["path",{d:"m17 7 3-3"}],["path",{d:"M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"}],["path",{d:"m9 11 4 4"}],["path",{d:"m5 19-3 3"}],["path",{d:"m14 4 6 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jB=[["path",{d:"M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WB=[["path",{d:"M12 21v-6"}],["path",{d:"M12 9V3"}],["path",{d:"M3 15h18"}],["path",{d:"M3 9h18"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GB=[["path",{d:"M12 15V9"}],["path",{d:"M3 15h18"}],["path",{d:"M3 9h18"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KB=[["path",{d:"M14 14v2"}],["path",{d:"M14 20v2"}],["path",{d:"M14 2v2"}],["path",{d:"M14 8v2"}],["path",{d:"M2 15h8"}],["path",{d:"M2 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H2"}],["path",{d:"M2 9h8"}],["path",{d:"M22 15h-4"}],["path",{d:"M22 3h-2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2"}],["path",{d:"M22 9h-4"}],["path",{d:"M5 3v18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XB=[["path",{d:"M16 5H3"}],["path",{d:"M16 12H3"}],["path",{d:"M16 19H3"}],["path",{d:"M21 5h.01"}],["path",{d:"M21 12h.01"}],["path",{d:"M21 19h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JB=[["path",{d:"M15 3v18"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M21 9H3"}],["path",{d:"M21 15H3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YB=[["path",{d:"M14 10h2"}],["path",{d:"M15 22v-8"}],["path",{d:"M15 2v4"}],["path",{d:"M2 10h2"}],["path",{d:"M20 10h2"}],["path",{d:"M3 19h18"}],["path",{d:"M3 22v-6a2 2 135 0 1 2-2h14a2 2 45 0 1 2 2v6"}],["path",{d:"M3 2v2a2 2 45 0 0 2 2h14a2 2 135 0 0 2-2V2"}],["path",{d:"M8 10h2"}],["path",{d:"M9 22v-8"}],["path",{d:"M9 2v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QB=[["path",{d:"M12 3v18"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tF=[["rect",{width:"10",height:"14",x:"3",y:"8",rx:"2"}],["path",{d:"M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-2.4"}],["path",{d:"M8 18h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aF=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",ry:"2"}],["line",{x1:"12",x2:"12.01",y1:"18",y2:"18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eF=[["circle",{cx:"7",cy:"7",r:"5"}],["circle",{cx:"17",cy:"17",r:"5"}],["path",{d:"M12 17h10"}],["path",{d:"m3.46 10.54 7.08-7.08"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sF=[["path",{d:"M16 13h6"}],["path",{d:"m16.5 6.5-3.914-3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l1.79-1.79"}],["path",{d:"M19 10v6"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nF=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oF=[["path",{d:"m16.5 6.5-3.914-3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.43 2.43 0 0 0 3.42 0l1.79-1.79"}],["path",{d:"m16.5 10.5 5 5"}],["path",{d:"m21.5 10.5-5 5"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lF=[["path",{d:"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z"}],["path",{d:"M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193"}],["circle",{cx:"10.5",cy:"6.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iF=[["path",{d:"M4 4v16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cF=[["path",{d:"M4 4v16"}],["path",{d:"M9 4v16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hF=[["path",{d:"M4 4v16"}],["path",{d:"M9 4v16"}],["path",{d:"M14 4v16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rF=[["path",{d:"M4 4v16"}],["path",{d:"M9 4v16"}],["path",{d:"M14 4v16"}],["path",{d:"M19 4v16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dF=[["path",{d:"M4 4v16"}],["path",{d:"M9 4v16"}],["path",{d:"M14 4v16"}],["path",{d:"M19 4v16"}],["path",{d:"M22 6 2 18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pF=[["circle",{cx:"17",cy:"4",r:"2"}],["path",{d:"M15.59 5.41 5.41 15.59"}],["circle",{cx:"4",cy:"17",r:"2"}],["path",{d:"M12 22s-4-9-1.5-11.5S22 12 22 12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uF=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MF=[["path",{d:"m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"}],["path",{d:"m13.56 11.747 4.332-.924"}],["path",{d:"m16 21-3.105-6.21"}],["path",{d:"M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"}],["path",{d:"m6.158 8.633 1.114 4.456"}],["path",{d:"m8 21 3.105-6.21"}],["circle",{cx:"12",cy:"13",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vF=[["circle",{cx:"4",cy:"4",r:"2"}],["path",{d:"m14 5 3-3 3 3"}],["path",{d:"m14 10 3-3 3 3"}],["path",{d:"M17 14V2"}],["path",{d:"M17 14H7l-5 8h20Z"}],["path",{d:"M8 14v8"}],["path",{d:"m9 14 5 8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fF=[["path",{d:"M3.5 21 14 3"}],["path",{d:"M20.5 21 10 3"}],["path",{d:"M15.5 21 12 15l-3.5 6"}],["path",{d:"M2 21h20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mF=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yF=[["path",{d:"M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5c-1.4 0-2.5-1.1-2.5-2.5V2"}],["path",{d:"M8.5 2h7"}],["path",{d:"M14.5 16h-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Al=[["path",{d:"M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01a2.83 2.83 0 0 1 0-4L17 3"}],["path",{d:"m16 2 6 6"}],["path",{d:"M12 16H4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gF=[["path",{d:"M9 2v17.5A2.5 2.5 0 0 1 6.5 22A2.5 2.5 0 0 1 4 19.5V2"}],["path",{d:"M20 2v17.5a2.5 2.5 0 0 1-2.5 2.5a2.5 2.5 0 0 1-2.5-2.5V2"}],["path",{d:"M3 2h7"}],["path",{d:"M14 2h7"}],["path",{d:"M9 16H4"}],["path",{d:"M20 16h-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cl=[["path",{d:"M21 5H3"}],["path",{d:"M17 12H7"}],["path",{d:"M19 19H5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hl=[["path",{d:"M21 5H3"}],["path",{d:"M21 12H9"}],["path",{d:"M21 19H7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _l=[["path",{d:"M3 5h18"}],["path",{d:"M3 12h18"}],["path",{d:"M3 19h18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a0=[["path",{d:"M21 5H3"}],["path",{d:"M15 12H3"}],["path",{d:"M17 19H3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xF=[["path",{d:"M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6"}],["path",{d:"M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7"}],["path",{d:"M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1"}],["path",{d:"M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1"}],["path",{d:"M9 6v12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bF=[["path",{d:"M17 22h-1a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4h1"}],["path",{d:"M7 22h1a4 4 0 0 0 4-4"}],["path",{d:"M7 2h1a4 4 0 0 1 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sl=[["path",{d:"M15 5h6"}],["path",{d:"M15 12h6"}],["path",{d:"M3 19h18"}],["path",{d:"m3 12 3.553-7.724a.5.5 0 0 1 .894 0L11 12"}],["path",{d:"M3.92 10h6.16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kF=[["path",{d:"M17 5H3"}],["path",{d:"M21 12H8"}],["path",{d:"M21 19H8"}],["path",{d:"M3 12v7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wF=[["path",{d:"M21 5H3"}],["path",{d:"M10 12H3"}],["path",{d:"M10 19H3"}],["circle",{cx:"17",cy:"15",r:"3"}],["path",{d:"m21 19-1.9-1.9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AF=[["path",{d:"M2 10s3-3 3-8"}],["path",{d:"M22 10s-3-3-3-8"}],["path",{d:"M10 2c0 4.4-3.6 8-8 8"}],["path",{d:"M14 2c0 4.4 3.6 8 8 8"}],["path",{d:"M2 10s2 2 2 5"}],["path",{d:"M22 10s-2 2-2 5"}],["path",{d:"M8 15h8"}],["path",{d:"M2 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1"}],["path",{d:"M14 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vl=[["path",{d:"m16 16-3 3 3 3"}],["path",{d:"M3 12h14.5a1 1 0 0 1 0 7H13"}],["path",{d:"M3 19h6"}],["path",{d:"M3 5h18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CF=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"M10.585 15H10"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HF=[["path",{d:"M12 2v2"}],["path",{d:"M12 8a4 4 0 0 0-1.645 7.647"}],["path",{d:"M2 12h2"}],["path",{d:"M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m6.34 17.66-1.41 1.41"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _F=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SF=[["path",{d:"M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"}],["path",{d:"M17 14V2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VF=[["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"}],["path",{d:"M7 10v12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $F=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LF=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"M9 12h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TF=[["path",{d:"M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"M9 9h.01"}],["path",{d:"m15 9-6 6"}],["path",{d:"M15 15h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PF=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"M9 12h6"}],["path",{d:"M12 9v6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DF=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"m9.5 14.5 5-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OF=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"m9.5 14.5 5-5"}],["path",{d:"m9.5 9.5 5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zF=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"M13 5v2"}],["path",{d:"M13 17v2"}],["path",{d:"M13 11v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RF=[["path",{d:"M10.5 17h1.227a2 2 0 0 0 1.345-.52L18 12"}],["path",{d:"m12 13.5 3.794.506"}],["path",{d:"m3.173 8.18 11-5a2 2 0 0 1 2.647.993L18.56 8"}],["path",{d:"M6 10V8"}],["path",{d:"M6 14v1"}],["path",{d:"M6 19v2"}],["rect",{x:"2",y:"8",width:"20",height:"13",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IF=[["path",{d:"m3.173 8.18 11-5a2 2 0 0 1 2.647.993L18.56 8"}],["path",{d:"M6 10V8"}],["path",{d:"M6 14v1"}],["path",{d:"M6 19v2"}],["rect",{x:"2",y:"8",width:"20",height:"13",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EF=[["path",{d:"M4 12h.01"}],["path",{d:"M4 16h.01"}],["path",{d:"M4 20h.01"}],["path",{d:"M4 4h.01"}],["path",{d:"M4 8h.01"}],["path",{d:"M9.414 13.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 12z"}],["path",{d:"M9.414 21.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 20z"}],["path",{d:"M9.414 5.414A2 2 0 0 0 10.828 6H19a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 4z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BF=[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FF=[["path",{d:"M10 2h4"}],["path",{d:"M4.6 11a8 8 0 0 0 1.7 8.7 8 8 0 0 0 8.7 1.7"}],["path",{d:"M7.4 7.4a8 8 0 0 1 10.3 1 8 8 0 0 1 .9 10.2"}],["path",{d:"m2 2 20 20"}],["path",{d:"M12 12v-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qF=[["path",{d:"M10 2h4"}],["path",{d:"M12 14v-4"}],["path",{d:"M4 13a8 8 0 0 1 8-7 8 8 0 1 1-5.3 14L4 17.6"}],["path",{d:"M9 17H4v5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UF=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NF=[["circle",{cx:"15",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZF=[["path",{d:"M7 12h13a1 1 0 0 1 1 1 5 5 0 0 1-5 5h-.598a.5.5 0 0 0-.424.765l1.544 2.47a.5.5 0 0 1-.424.765H5.402a.5.5 0 0 1-.424-.765L7 18"}],["path",{d:"M8 18a5 5 0 0 1-5-5V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jF=[["path",{d:"M10 15h4"}],["path",{d:"m14.817 10.995-.971-1.45 1.034-1.232a2 2 0 0 0-2.025-3.238l-1.82.364L9.91 3.885a2 2 0 0 0-3.625.748L6.141 6.55l-1.725.426a2 2 0 0 0-.19 3.756l.657.27"}],["path",{d:"m18.822 10.995 2.26-5.38a1 1 0 0 0-.557-1.318L16.954 2.9a1 1 0 0 0-1.281.533l-.924 2.122"}],["path",{d:"M4 12.006A1 1 0 0 1 4.994 11H19a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WF=[["path",{d:"M16 12v4"}],["path",{d:"M16 6a2 2 0 0 1 1.414.586l4 4A2 2 0 0 1 22 12v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 .586-1.414l4-4A2 2 0 0 1 8 6z"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"}],["path",{d:"M2 14h20"}],["path",{d:"M8 12v4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GF=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KF=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XF=[["path",{d:"M12 20v-6"}],["path",{d:"M19.656 14H22"}],["path",{d:"M2 14h12"}],["path",{d:"m2 2 20 20"}],["path",{d:"M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2"}],["path",{d:"M9.656 4H20a2 2 0 0 1 2 2v10.344"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JF=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M2 14h20"}],["path",{d:"M12 20v-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YF=[["path",{d:"M22 7h-2"}],["path",{d:"M6.5 3h11A2.5 2.5 0 0 1 20 5.5V20a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V5.5a1 1 0 0 0-5 0V17a1 1 0 0 0 1 1h4"}],["path",{d:"M9 7H2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QF=[["path",{d:"M18.2 12.27 20 6H4l1.8 6.27a1 1 0 0 0 .95.73h10.5a1 1 0 0 0 .96-.73Z"}],["path",{d:"M8 13v9"}],["path",{d:"M16 22v-9"}],["path",{d:"m9 6 1 7"}],["path",{d:"m15 6-1 7"}],["path",{d:"M12 6V2"}],["path",{d:"M13 2h-2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tq=[["rect",{width:"18",height:"12",x:"3",y:"8",rx:"1"}],["path",{d:"M10 8V5c0-.6-.4-1-1-1H6a1 1 0 0 0-1 1v3"}],["path",{d:"M19 8V5c0-.6-.4-1-1-1h-3a1 1 0 0 0-1 1v3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aq=[["path",{d:"m10 11 11 .9a1 1 0 0 1 .8 1.1l-.665 4.158a1 1 0 0 1-.988.842H20"}],["path",{d:"M16 18h-5"}],["path",{d:"M18 5a1 1 0 0 0-1 1v5.573"}],["path",{d:"M3 4h8.129a1 1 0 0 1 .99.863L13 11.246"}],["path",{d:"M4 11V4"}],["path",{d:"M7 15h.01"}],["path",{d:"M8 10.1V4"}],["circle",{cx:"18",cy:"18",r:"2"}],["circle",{cx:"7",cy:"15",r:"5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eq=[["path",{d:"M16.05 10.966a5 2.5 0 0 1-8.1 0"}],["path",{d:"m16.923 14.049 4.48 2.04a1 1 0 0 1 .001 1.831l-8.574 3.9a2 2 0 0 1-1.66 0l-8.574-3.91a1 1 0 0 1 0-1.83l4.484-2.04"}],["path",{d:"M16.949 14.14a5 2.5 0 1 1-9.9 0L10.063 3.5a2 2 0 0 1 3.874 0z"}],["path",{d:"M9.194 6.57a5 2.5 0 0 0 5.61 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sq=[["path",{d:"M2 22V12a10 10 0 1 1 20 0v10"}],["path",{d:"M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8"}],["path",{d:"M10 15h.01"}],["path",{d:"M14 15h.01"}],["path",{d:"M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z"}],["path",{d:"m9 19-2 3"}],["path",{d:"m15 19 2 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nq=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1"}],["path",{d:"m9 15-1-1"}],["path",{d:"m15 15 1-1"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"}],["path",{d:"m8 19-2 3"}],["path",{d:"m16 19 2 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oq=[["path",{d:"M2 17 17 2"}],["path",{d:"m2 14 8 8"}],["path",{d:"m5 11 8 8"}],["path",{d:"m8 8 8 8"}],["path",{d:"m11 5 8 8"}],["path",{d:"m14 2 8 8"}],["path",{d:"M7 22 22 7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $l=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M12 3v8"}],["path",{d:"m8 19-2 3"}],["path",{d:"m18 22-2-3"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lq=[["path",{d:"M12 16v6"}],["path",{d:"M14 20h-4"}],["path",{d:"M18 2h4v4"}],["path",{d:"m2 2 7.17 7.17"}],["path",{d:"M2 5.355V2h3.357"}],["path",{d:"m22 2-7.17 7.17"}],["path",{d:"M8 5 5 8"}],["circle",{cx:"12",cy:"12",r:"4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iq=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cq=[["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hq=[["path",{d:"M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z"}],["path",{d:"M12 19v3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ll=[["path",{d:"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"}],["path",{d:"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"}],["path",{d:"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35"}],["path",{d:"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rq=[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"}],["path",{d:"M12 22v-3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dq=[["path",{d:"M16 17h6v-6"}],["path",{d:"m22 17-8.5-8.5-5 5L2 7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pq=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uq=[["path",{d:"M14.828 14.828 21 21"}],["path",{d:"M21 16v5h-5"}],["path",{d:"m21 3-9 9-4-4-6 6"}],["path",{d:"M21 8V3h-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mq=[["path",{d:"M16 7h6v6"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tl=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vq=[["path",{d:"M10.17 4.193a2 2 0 0 1 3.666.013"}],["path",{d:"M14 21h2"}],["path",{d:"m15.874 7.743 1 1.732"}],["path",{d:"m18.849 12.952 1 1.732"}],["path",{d:"M21.824 18.18a2 2 0 0 1-1.835 2.824"}],["path",{d:"M4.024 21a2 2 0 0 1-1.839-2.839"}],["path",{d:"m5.136 12.952-1 1.732"}],["path",{d:"M8 21h2"}],["path",{d:"m8.102 7.743-1 1.732"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fq=[["path",{d:"M22 18a2 2 0 0 1-2 2H3c-1.1 0-1.3-.6-.4-1.3L20.4 4.3c.9-.7 1.6-.4 1.6.7Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mq=[["path",{d:"M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yq=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gq=[["path",{d:"M14 19V7a2 2 0 0 0-2-2H9"}],["path",{d:"M15 19H9"}],["path",{d:"M19 19h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 9.38a1 1 0 0 0-.78-.38H14"}],["path",{d:"M2 13v5a1 1 0 0 0 1 1h2"}],["path",{d:"M4 3 2.15 5.15a.495.495 0 0 0 .35.86h2.15a.47.47 0 0 1 .35.86L3 9.02"}],["circle",{cx:"17",cy:"19",r:"2"}],["circle",{cx:"7",cy:"19",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xq=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"}],["path",{d:"M15 18H9"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"}],["circle",{cx:"17",cy:"18",r:"2"}],["circle",{cx:"7",cy:"18",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bq=[["path",{d:"M15 4 5 9"}],["path",{d:"m15 8.5-10 5"}],["path",{d:"M18 12a9 9 0 0 1-9 9V3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kq=[["path",{d:"M10 12.01h.01"}],["path",{d:"M18 8v4a8 8 0 0 1-1.07 4"}],["circle",{cx:"10",cy:"12",r:"4"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wq=[["path",{d:"m12 10 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a8 8 0 1 0-16 0v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3l2-4h4Z"}],["path",{d:"M4.82 7.9 8 10"}],["path",{d:"M15.18 7.9 12 10"}],["path",{d:"M16.93 10H20a2 2 0 0 1 0 4H2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aq=[["path",{d:"M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z"}],["path",{d:"M7 21h10"}],["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pl=[["path",{d:"M7 21h10"}],["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cq=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hq=[["path",{d:"M14 16.5a.5.5 0 0 0 .5.5h.5a2 2 0 0 1 0 4H9a2 2 0 0 1 0-4h.5a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5V8a2 2 0 0 1-4 0V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3a2 2 0 0 1-4 0v-.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _q=[["path",{d:"M12 4v16"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}],["path",{d:"M9 20h6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sq=[["path",{d:"M12 13v7a2 2 0 0 0 4 0"}],["path",{d:"M12 2v2"}],["path",{d:"M18.656 13h2.336a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-12.07-7.51"}],["path",{d:"m2 2 20 20"}],["path",{d:"M5.961 5.957a10.28 10.28 0 0 0-3.922 5.769A1 1 0 0 0 3 13h10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vq=[["path",{d:"M12 13v7a2 2 0 0 0 4 0"}],["path",{d:"M12 2v2"}],["path",{d:"M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $q=[["path",{d:"M6 4v6a6 6 0 0 0 12 0V4"}],["line",{x1:"4",x2:"20",y1:"20",y2:"20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lq=[["path",{d:"M21 17a9 9 0 0 0-15-6.7L3 13"}],["path",{d:"M3 7v6h6"}],["circle",{cx:"12",cy:"17",r:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tq=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pq=[["path",{d:"M3 7v6h6"}],["path",{d:"M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dq=[["path",{d:"M16 12h6"}],["path",{d:"M8 12H2"}],["path",{d:"M12 2v2"}],["path",{d:"M12 8v2"}],["path",{d:"M12 14v2"}],["path",{d:"M12 20v2"}],["path",{d:"m19 15 3-3-3-3"}],["path",{d:"m5 9-3 3 3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oq=[["path",{d:"M12 22v-6"}],["path",{d:"M12 8V2"}],["path",{d:"M4 12H2"}],["path",{d:"M10 12H8"}],["path",{d:"M16 12h-2"}],["path",{d:"M22 12h-2"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m15 5-3-3-3 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zq=[["rect",{x:"11",y:"14",width:"10",height:"7",rx:"2"}],["rect",{x:"3",y:"3",width:"10",height:"7",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dl=[["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M18 12h.01"}],["path",{d:"M18 16h.01"}],["path",{d:"M22 7a1 1 0 0 0-1-1h-2a2 2 0 0 1-1.143-.359L13.143 2.36a2 2 0 0 0-2.286-.001L6.143 5.64A2 2 0 0 1 5 6H3a1 1 0 0 0-1 1v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2z"}],["path",{d:"M6 12h.01"}],["path",{d:"M6 16h.01"}],["circle",{cx:"12",cy:"10",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rq=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iq=[["path",{d:"M15 7h2a5 5 0 0 1 0 10h-2m-6 0H7A5 5 0 0 1 7 7h2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eq=[["path",{d:"m19 5 3-3"}],["path",{d:"m2 22 3-3"}],["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"}],["path",{d:"M7.5 13.5 10 11"}],["path",{d:"M10.5 16.5 13 14"}],["path",{d:"m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bq=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fq=[["circle",{cx:"10",cy:"7",r:"1"}],["circle",{cx:"4",cy:"20",r:"1"}],["path",{d:"M4.7 19.3 19 5"}],["path",{d:"m21 3-3 1 2 2Z"}],["path",{d:"M9.26 7.68 5 12l2 5"}],["path",{d:"m10 14 5 2 3.5-3.5"}],["path",{d:"m18 12 1-1 1 1-1 1Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qq=[["path",{d:"m16 11 2 2 4-4"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uq=[["path",{d:"M10 15H6a4 4 0 0 0-4 4v2"}],["path",{d:"m14.305 16.53.923-.382"}],["path",{d:"m15.228 13.852-.923-.383"}],["path",{d:"m16.852 12.228-.383-.923"}],["path",{d:"m16.852 17.772-.383.924"}],["path",{d:"m19.148 12.228.383-.923"}],["path",{d:"m19.53 18.696-.382-.924"}],["path",{d:"m20.772 13.852.924-.383"}],["path",{d:"m20.772 16.148.924.383"}],["circle",{cx:"18",cy:"15",r:"3"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nq=[["path",{d:"M20 11v6"}],["path",{d:"M20 13h2"}],["path",{d:"M3 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 2.072.578"}],["circle",{cx:"10",cy:"7",r:"4"}],["circle",{cx:"20",cy:"19",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zq=[["path",{d:"M19 16v-2a2 2 0 0 0-4 0v2"}],["path",{d:"M9.5 15H7a4 4 0 0 0-4 4v2"}],["circle",{cx:"10",cy:"7",r:"4"}],["rect",{x:"13",y:"16",width:"8",height:"5",rx:".899"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jq=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wq=[["path",{d:"M11.5 15H7a4 4 0 0 0-4 4v2"}],["path",{d:"M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}],["circle",{cx:"10",cy:"7",r:"4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gq=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kq=[["path",{d:"m19 16-3 3"}],["path",{d:"M2 21a8 8 0 0 1 12.664-6.5"}],["path",{d:"M22 19h-6l3 3"}],["circle",{cx:"10",cy:"8",r:"5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ol=[["path",{d:"m14.305 19.53.923-.382"}],["path",{d:"m15.228 16.852-.923-.383"}],["path",{d:"m16.852 15.228-.383-.923"}],["path",{d:"m16.852 20.772-.383.924"}],["path",{d:"m19.148 15.228.383-.923"}],["path",{d:"m19.53 21.696-.382-.924"}],["path",{d:"M2 21a8 8 0 0 1 10.434-7.62"}],["path",{d:"m20.772 16.852.924-.383"}],["path",{d:"m20.772 19.148.924.383"}],["circle",{cx:"10",cy:"8",r:"5"}],["circle",{cx:"18",cy:"18",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zl=[["path",{d:"M2 21a8 8 0 0 1 13.292-6"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"m16 19 2 2 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xq=[["path",{d:"M19 11v6"}],["path",{d:"M19 13h2"}],["path",{d:"M2 21a8 8 0 0 1 12.868-6.349"}],["circle",{cx:"10",cy:"8",r:"5"}],["circle",{cx:"19",cy:"19",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rl=[["path",{d:"M2 21a8 8 0 0 1 13.292-6"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M22 19h-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jq=[["path",{d:"M2 21a8 8 0 0 1 10.821-7.487"}],["path",{d:"M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}],["circle",{cx:"10",cy:"8",r:"5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Il=[["path",{d:"M2 21a8 8 0 0 1 13.292-6"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M19 16v6"}],["path",{d:"M22 19h-6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yq=[["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M2 21a8 8 0 0 1 10.434-7.62"}],["circle",{cx:"18",cy:"18",r:"3"}],["path",{d:"m22 22-1.9-1.9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const El=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bl=[["path",{d:"M2 21a8 8 0 0 1 11.873-7"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"m17 17 5 5"}],["path",{d:"m22 17-5 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qq=[["circle",{cx:"10",cy:"7",r:"4"}],["path",{d:"M10.3 15H7a4 4 0 0 0-4 4v2"}],["circle",{cx:"17",cy:"17",r:"3"}],["path",{d:"m21 21-1.9-1.9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tU=[["path",{d:"M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"}],["path",{d:"M8 15H7a4 4 0 0 0-4 4v2"}],["circle",{cx:"10",cy:"7",r:"4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aU=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["line",{x1:"17",x2:"22",y1:"8",y2:"13"}],["line",{x1:"22",x2:"17",y1:"8",y2:"13"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eU=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}],["circle",{cx:"12",cy:"7",r:"4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fl=[["path",{d:"M18 21a8 8 0 0 0-16 0"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sU=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ql=[["path",{d:"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"}],["path",{d:"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"}],["path",{d:"m2.1 21.8 6.4-6.3"}],["path",{d:"m19 5-7 7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ul=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nU=[["path",{d:"M12 2v20"}],["path",{d:"M2 5h20"}],["path",{d:"M3 3v2"}],["path",{d:"M7 3v2"}],["path",{d:"M17 3v2"}],["path",{d:"M21 3v2"}],["path",{d:"m19 5-7 7-7-7"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oU=[["path",{d:"M13 6v5a1 1 0 0 0 1 1h6.102a1 1 0 0 1 .712.298l.898.91a1 1 0 0 1 .288.702V17a1 1 0 0 1-1 1h-3"}],["path",{d:"M5 18H3a1 1 0 0 1-1-1V8a2 2 0 0 1 2-2h12c1.1 0 2.1.8 2.4 1.8l1.176 4.2"}],["path",{d:"M9 18h5"}],["circle",{cx:"16",cy:"18",r:"2"}],["circle",{cx:"7",cy:"18",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lU=[["path",{d:"M8 21s-4-3-4-9 4-9 4-9"}],["path",{d:"M16 3s4 3 4 9-4 9-4 9"}],["line",{x1:"15",x2:"9",y1:"9",y2:"15"}],["line",{x1:"9",x2:"15",y1:"9",y2:"15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iU=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor"}],["path",{d:"m7.9 7.9 2.7 2.7"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}],["path",{d:"m13.4 10.6 2.7-2.7"}],["circle",{cx:"7.5",cy:"16.5",r:".5",fill:"currentColor"}],["path",{d:"m7.9 16.1 2.7-2.7"}],["circle",{cx:"16.5",cy:"16.5",r:".5",fill:"currentColor"}],["path",{d:"m13.4 13.4 2.7 2.7"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cU=[["path",{d:"M19.5 7a24 24 0 0 1 0 10"}],["path",{d:"M4.5 7a24 24 0 0 0 0 10"}],["path",{d:"M7 19.5a24 24 0 0 0 10 0"}],["path",{d:"M7 4.5a24 24 0 0 1 10 0"}],["rect",{x:"17",y:"17",width:"5",height:"5",rx:"1"}],["rect",{x:"17",y:"2",width:"5",height:"5",rx:"1"}],["rect",{x:"2",y:"17",width:"5",height:"5",rx:"1"}],["rect",{x:"2",y:"2",width:"5",height:"5",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hU=[["path",{d:"M16 8q6 0 6-6-6 0-6 6"}],["path",{d:"M17.41 3.59a10 10 0 1 0 3 3"}],["path",{d:"M2 2a26.6 26.6 0 0 1 10 20c.9-6.82 1.5-9.5 4-14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rU=[["path",{d:"M18 11c-1.5 0-2.5.5-3 2"}],["path",{d:"M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z"}],["path",{d:"M6 11c1.5 0 2.5.5 3 2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dU=[["path",{d:"M10 20h4"}],["path",{d:"M12 16v6"}],["path",{d:"M17 2h4v4"}],["path",{d:"m21 2-5.46 5.46"}],["circle",{cx:"12",cy:"11",r:"5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pU=[["path",{d:"M12 15v7"}],["path",{d:"M9 19h6"}],["circle",{cx:"12",cy:"9",r:"6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uU=[["path",{d:"m2 8 2 2-2 2 2 2-2 2"}],["path",{d:"m22 8-2 2 2 2-2 2 2 2"}],["path",{d:"M8 8v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2"}],["path",{d:"M16 10.34V6c0-.55-.45-1-1-1h-4.34"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MU=[["path",{d:"m2 8 2 2-2 2 2 2-2 2"}],["path",{d:"m22 8-2 2 2 2-2 2 2 2"}],["rect",{width:"8",height:"14",x:"8",y:"5",rx:"1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vU=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fU=[["path",{d:"M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196"}],["path",{d:"M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mU=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M2 8h20"}],["circle",{cx:"8",cy:"14",r:"2"}],["path",{d:"M8 12h8"}],["circle",{cx:"16",cy:"14",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yU=[["path",{d:"M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gU=[["circle",{cx:"6",cy:"12",r:"4"}],["circle",{cx:"18",cy:"12",r:"4"}],["line",{x1:"6",x2:"18",y1:"16",y2:"16"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xU=[["path",{d:"M11 7a16 16 20 0 1 10.98 4.362"}],["path",{d:"M12 12a13 13 0 0 1-8.66 5"}],["path",{d:"M16.83 13.634a16 16 0 0 1-9.267 7.328"}],["path",{d:"M20.66 17A13 13 0 0 0 12 12a13 13 0 0 1 0-10"}],["path",{d:"M8.17 15.366a16 16 0 0 1-1.713-11.69"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bU=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kU=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wU=[["path",{d:"M16 9a5 5 0 0 1 .95 2.293"}],["path",{d:"M19.364 5.636a9 9 0 0 1 1.889 9.96"}],["path",{d:"m2 2 20 20"}],["path",{d:"m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11"}],["path",{d:"M9.828 4.172A.686.686 0 0 1 11 4.657v.686"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AU=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CU=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HU=[["path",{d:"m9 12 2 2 4-4"}],["path",{d:"M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z"}],["path",{d:"M22 19H2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _U=[["path",{d:"M3 11h3.75a2 2 0 0 1 1.6.8l.45.6a4 4 0 0 0 6.4 0l.45-.6a2 2 0 0 1 1.6-.8H21"}],["path",{d:"M3 7h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nl=[["path",{d:"M17 14h.01"}],["path",{d:"M7 7h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SU=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VU=[["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}],["path",{d:"m9 17 6.1-6.1a2 2 0 0 1 2.81.01L22 15"}],["circle",{cx:"8",cy:"9",r:"2"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zl=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $U=[["path",{d:"M15 4V2"}],["path",{d:"M15 16v-2"}],["path",{d:"M8 9h2"}],["path",{d:"M20 9h2"}],["path",{d:"M17.8 11.8 19 13"}],["path",{d:"M15 9h.01"}],["path",{d:"M17.8 6.2 19 5"}],["path",{d:"m3 21 9-9"}],["path",{d:"M12.2 6.2 11 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LU=[["path",{d:"M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"}],["path",{d:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"}],["path",{d:"M6 13h12"}],["path",{d:"M6 17h12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TU=[["path",{d:"M12 10v2.2l1.6 1"}],["path",{d:"m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05"}],["path",{d:"m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05"}],["circle",{cx:"12",cy:"12",r:"6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PU=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DU=[["path",{d:"M12 10L12 2"}],["path",{d:"M16 6L12 10L8 6"}],["path",{d:"M2 15C2.6 15.5 3.2 16 4.5 16C7 16 7 14 9.5 14C12.1 14 11.9 16 14.5 16C17 16 17 14 19.5 14C20.8 14 21.4 14.5 22 15"}],["path",{d:"M2 21C2.6 21.5 3.2 22 4.5 22C7 22 7 20 9.5 20C12.1 20 11.9 22 14.5 22C17 22 17 20 19.5 20C20.8 20 21.4 20.5 22 21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OU=[["path",{d:"M12 2v8"}],["path",{d:"M2 15c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"m8 6 4-4 4 4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jl=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zU=[["path",{d:"M12 2q2 2.5 0 5t0 5 0 5 0 5"}],["path",{d:"M19 2q2 2.5 0 5t0 5 0 5 0 5"}],["path",{d:"M5 2q2 2.5 0 5t0 5 0 5 0 5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RU=[["path",{d:"M19 5a2 2 0 0 0-2 2v11"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"M7 13h10"}],["path",{d:"M7 9h10"}],["path",{d:"M9 5a2 2 0 0 0-2 2v11"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IU=[["circle",{cx:"12",cy:"10",r:"8"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"M7 22h10"}],["path",{d:"M12 22v-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EU=[["path",{d:"m10.586 5.414-5.172 5.172"}],["path",{d:"m18.586 13.414-5.172 5.172"}],["path",{d:"M6 12h12"}],["circle",{cx:"12",cy:"20",r:"2"}],["circle",{cx:"12",cy:"4",r:"2"}],["circle",{cx:"20",cy:"12",r:"2"}],["circle",{cx:"4",cy:"12",r:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BU=[["path",{d:"M12 22v-4"}],["path",{d:"M12.754 7.096a3 3 0 0 1 2.15 2.15"}],["path",{d:"M12.863 12.873a3 3 0 0 1-3.736-3.735"}],["path",{d:"M16.566 16.57A8 8 0 0 1 5.43 5.433"}],["path",{d:"m2 2 20 20"}],["path",{d:"M7 22h10"}],["path",{d:"M8.478 2.817a8 8 0 0 1 10.705 10.705"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FU=[["path",{d:"M17 17h-5c-1.09-.02-1.94.92-2.5 1.9A3 3 0 1 1 2.57 15"}],["path",{d:"M9 3.4a4 4 0 0 1 6.52.66"}],["path",{d:"m6 17 3.1-5.8a2.5 2.5 0 0 0 .057-2.05"}],["path",{d:"M20.3 20.3a4 4 0 0 1-2.3.7"}],["path",{d:"M18.6 13a4 4 0 0 1 3.357 3.414"}],["path",{d:"m12 6 .6 1"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qU=[["path",{d:"M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2"}],["path",{d:"m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06"}],["path",{d:"m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UU=[["circle",{cx:"12",cy:"5",r:"3"}],["path",{d:"M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NU=[["path",{d:"M6.5 8a2 2 0 0 0-1.906 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8z"}],["path",{d:"M7.999 15a2.5 2.5 0 0 1 4 0 2.5 2.5 0 0 0 4 0"}],["circle",{cx:"12",cy:"5",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZU=[["path",{d:"m2 22 10-10"}],["path",{d:"m16 8-1.17 1.17"}],["path",{d:"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"}],["path",{d:"m8 8-.53.53a3.5 3.5 0 0 0 0 4.94L9 15l1.53-1.53c.55-.55.88-1.25.98-1.97"}],["path",{d:"M10.91 5.26c.15-.26.34-.51.56-.73L13 3l1.53 1.53a3.5 3.5 0 0 1 .28 4.62"}],["path",{d:"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z"}],["path",{d:"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"}],["path",{d:"m16 16-.53.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.49 3.49 0 0 1 1.97-.98"}],["path",{d:"M18.74 13.09c.26-.15.51-.34.73-.56L21 11l-1.53-1.53a3.5 3.5 0 0 0-4.62-.28"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jU=[["path",{d:"M2 22 16 8"}],["path",{d:"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"}],["path",{d:"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"}],["path",{d:"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"}],["path",{d:"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z"}],["path",{d:"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"}],["path",{d:"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"}],["path",{d:"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WU=[["circle",{cx:"7",cy:"12",r:"3"}],["path",{d:"M10 9v6"}],["circle",{cx:"17",cy:"12",r:"3"}],["path",{d:"M14 7v8"}],["path",{d:"M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GU=[["path",{d:"m14.305 19.53.923-.382"}],["path",{d:"m15.228 16.852-.923-.383"}],["path",{d:"m16.852 15.228-.383-.923"}],["path",{d:"m16.852 20.772-.383.924"}],["path",{d:"m19.148 15.228.383-.923"}],["path",{d:"m19.53 21.696-.382-.924"}],["path",{d:"M2 7.82a15 15 0 0 1 20 0"}],["path",{d:"m20.772 16.852.924-.383"}],["path",{d:"m20.772 19.148.924.383"}],["path",{d:"M5 11.858a10 10 0 0 1 11.5-1.785"}],["path",{d:"M8.5 15.429a5 5 0 0 1 2.413-1.31"}],["circle",{cx:"18",cy:"18",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KU=[["path",{d:"M12 20h.01"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XU=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JU=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YU=[["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}],["path",{d:"M5 12.859a10 10 0 0 1 10.5-2.222"}],["path",{d:"M8.5 16.429a5 5 0 0 1 3-1.406"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QU=[["path",{d:"M11.965 10.105v4L13.5 12.5a5 5 0 0 1 8 1.5"}],["path",{d:"M11.965 14.105h4"}],["path",{d:"M17.965 18.105h4L20.43 19.71a5 5 0 0 1-8-1.5"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M21.965 22.105v-4"}],["path",{d:"M5 12.86a10 10 0 0 1 3-2.032"}],["path",{d:"M8.5 16.429h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tN=[["path",{d:"M12 20h.01"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aN=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eN=[["path",{d:"M10 2v8"}],["path",{d:"M12.8 21.6A2 2 0 1 0 14 18H2"}],["path",{d:"M17.5 10a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"m6 6 4 4 4-4"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sN=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nN=[["path",{d:"M8 22h8"}],["path",{d:"M7 10h3m7 0h-1.343"}],["path",{d:"M12 15v7"}],["path",{d:"M7.307 7.307A12.33 12.33 0 0 0 7 10a5 5 0 0 0 7.391 4.391M8.638 2.981C8.75 2.668 8.872 2.34 9 2h6c1.5 4 2 6 2 8 0 .407-.05.809-.145 1.198"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oN=[["path",{d:"M8 22h8"}],["path",{d:"M7 10h10"}],["path",{d:"M12 15v7"}],["path",{d:"M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lN=[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iN=[["path",{d:"m19 12-1.5 3"}],["path",{d:"M19.63 18.81 22 20"}],["path",{d:"M6.47 8.23a1.68 1.68 0 0 1 2.44 1.93l-.64 2.08a6.76 6.76 0 0 0 10.16 7.67l.42-.27a1 1 0 1 0-2.73-4.21l-.42.27a1.76 1.76 0 0 1-2.63-1.99l.64-2.08A6.66 6.66 0 0 0 3.94 3.9l-.7.4a1 1 0 1 0 2.55 4.34z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cN=[["path",{d:"M10.747 5.093a6 6 0 0 1 6.841-2.882c.438.12.54.662.219.984L14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-2.882 6.842"}],["path",{d:"m13.5 13.5-7.88 7.88a1 1 0 0 1-2.999-3l7.88-7.88"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hN=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rN=[["path",{d:"M18 4H6"}],["path",{d:"M18 8 6 20"}],["path",{d:"m6 8 12 12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dN=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pN=[["path",{d:"M10.513 4.856 13.12 2.17a.5.5 0 0 1 .86.46l-1.377 4.317"}],["path",{d:"M15.656 10H20a1 1 0 0 1 .78 1.63l-1.72 1.773"}],["path",{d:"M16.273 16.273 10.88 21.83a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4a1 1 0 0 1-.78-1.63l4.507-4.643"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uN=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MN=[["path",{d:"m2 10 2.456-3.684a.7.7 0 0 1 1.106-.013l2.39 3.413a.7.7 0 0 0 1.096-.001l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.389-3.413a.7.7 0 0 1 1.106.013L22 10"}],["path",{d:"m2 18.002 2.456-3.684a.7.7 0 0 1 1.106-.013l2.39 3.413a.7.7 0 0 0 1.097 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.389-3.413a.7.7 0 0 1 1.106.013L22 18.002"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vN=[["path",{d:"M12 7.5a4.5 4.5 0 1 1 5 4.5"}],["path",{d:"M7 12a4.5 4.5 0 1 1 5-4.5V21"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fN=[["path",{d:"M21 14.5A9 6.5 0 0 1 5.5 19"}],["path",{d:"M3 9.5A9 6.5 0 0 1 18.5 5"}],["circle",{cx:"17.5",cy:"14.5",r:"3.5"}],["circle",{cx:"6.5",cy:"9.5",r:"3.5"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mN=[["path",{d:"M11 21a3 3 0 0 0 3-3V6.5a1 1 0 0 0-7 0"}],["path",{d:"M7 19V6a3 3 0 0 0-3-3h0"}],["circle",{cx:"17",cy:"17",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yN=[["path",{d:"M16 4.525v14.948"}],["path",{d:"M20 3A17 17 0 0 1 4 3"}],["path",{d:"M4 21a17 17 0 0 1 16 0"}],["path",{d:"M8 4.525v14.948"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gN=[["path",{d:"M10 16c0-4-3-4.5-3-8a5 5 0 0 1 10 0c0 3.466-3 6.196-3 10a3 3 0 0 0 6 0"}],["circle",{cx:"7",cy:"16",r:"3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xN=[["path",{d:"M3 16h6.857c.162-.012.19-.323.038-.38a6 6 0 1 1 4.212 0c-.153.057-.125.368.038.38H21"}],["path",{d:"M3 20h18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bN=[["path",{d:"M3 10A6.06 6.06 0 0 1 12 10 A6.06 6.06 0 0 0 21 10"}],["path",{d:"M6 3v12a6 6 0 0 0 12 0V3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kN=[["path",{d:"M19 21a15 15 0 0 1 0-18"}],["path",{d:"M20 12H4"}],["path",{d:"M5 3a15 15 0 0 1 0 18"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wN=[["path",{d:"M15 3h6v6"}],["path",{d:"M21 3 3 21"}],["path",{d:"m9 9 6 6"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AN=[["path",{d:"M10 19V5.5a1 1 0 0 1 5 0V17a2 2 0 0 0 2 2h5l-3-3"}],["path",{d:"m22 19-3 3"}],["path",{d:"M5 19V5.5a1 1 0 0 1 5 0"}],["path",{d:"M5 5.5A2.5 2.5 0 0 0 2.5 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CN=[["circle",{cx:"12",cy:"15",r:"6"}],["path",{d:"M18 3A6 6 0 0 1 6 3"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HN=[["path",{d:"M11 5.5a1 1 0 0 1 5 0V16a5 5 0 0 0 5 5"}],["path",{d:"M16 11.5a1 1 0 0 1 5 0V16a5 5 0 0 1-5 5"}],["path",{d:"M6 19V6a3 3 0 0 0-3-3h0"}],["path",{d:"M6 5.5a1 1 0 0 1 5 0V19"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _N=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SN=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VN=Object.freeze(Object.defineProperty({__proto__:null,AArrowDown:Vf,AArrowUp:$f,ALargeSmall:Lf,Accessibility:Tf,Activity:Pf,ActivitySquare:Ao,Ad:Df,AirVent:Of,Airplay:zf,AlarmCheck:Re,AlarmClock:If,AlarmClockCheck:Re,AlarmClockMinus:Ie,AlarmClockOff:Rf,AlarmClockPlus:Ee,AlarmMinus:Ie,AlarmPlus:Ee,AlarmSmoke:Ef,Album:Bf,AlertCircle:us,AlertOctagon:Yn,AlertTriangle:Tl,AlignCenter:Cl,AlignCenterHorizontal:Ff,AlignCenterVertical:qf,AlignEndHorizontal:Uf,AlignEndVertical:Nf,AlignHorizontalDistributeCenter:Zf,AlignHorizontalDistributeEnd:jf,AlignHorizontalDistributeStart:Wf,AlignHorizontalJustifyCenter:Gf,AlignHorizontalJustifyEnd:Kf,AlignHorizontalJustifyStart:Xf,AlignHorizontalSpaceAround:Jf,AlignHorizontalSpaceBetween:Yf,AlignJustify:_l,AlignLeft:a0,AlignRight:Hl,AlignStartHorizontal:Qf,AlignStartVertical:tm,AlignVerticalDistributeCenter:am,AlignVerticalDistributeEnd:em,AlignVerticalDistributeStart:sm,AlignVerticalJustifyCenter:nm,AlignVerticalJustifyEnd:om,AlignVerticalJustifyStart:lm,AlignVerticalSpaceAround:im,AlignVerticalSpaceBetween:cm,Ambulance:rm,Ampersand:hm,Ampersands:dm,Amphora:pm,Anchor:um,Angry:vm,Annoyed:Mm,Antenna:fm,Anvil:mm,Aperture:ym,AppWindow:xm,AppWindowMac:gm,Apple:bm,Archive:Am,ArchiveRestore:km,ArchiveX:wm,AreaChart:ts,Armchair:Cm,ArrowBigDown:Sm,ArrowBigDownDash:Hm,ArrowBigLeft:Vm,ArrowBigLeftDash:_m,ArrowBigRight:Lm,ArrowBigRightDash:$m,ArrowBigUp:Pm,ArrowBigUpDash:Tm,ArrowDown:Um,ArrowDown01:Dm,ArrowDown10:Om,ArrowDownAZ:Be,ArrowDownAz:Be,ArrowDownCircle:Ms,ArrowDownFromLine:zm,ArrowDownLeft:Rm,ArrowDownLeftFromCircle:ms,ArrowDownLeftFromSquare:Vo,ArrowDownLeftSquare:Co,ArrowDownNarrowWide:Im,ArrowDownRight:Em,ArrowDownRightFromCircle:fs,ArrowDownRightFromSquare:$o,ArrowDownRightSquare:Ho,ArrowDownSquare:_o,ArrowDownToDot:Bm,ArrowDownToLine:Fm,ArrowDownUp:qm,ArrowDownWideNarrow:Fe,ArrowDownZA:qe,ArrowDownZa:qe,ArrowLeft:Wm,ArrowLeftCircle:vs,ArrowLeftFromLine:Zm,ArrowLeftRight:Nm,ArrowLeftSquare:So,ArrowLeftToLine:jm,ArrowRight:Jm,ArrowRightCircle:xs,ArrowRightFromLine:Gm,ArrowRightLeft:Km,ArrowRightSquare:Po,ArrowRightToLine:Xm,ArrowUp:iy,ArrowUp01:Ym,ArrowUp10:Qm,ArrowUpAZ:Ue,ArrowUpAz:Ue,ArrowUpCircle:bs,ArrowUpDown:ty,ArrowUpFromDot:ay,ArrowUpFromLine:ey,ArrowUpLeft:sy,ArrowUpLeftFromCircle:ys,ArrowUpLeftFromSquare:Lo,ArrowUpLeftSquare:Do,ArrowUpNarrowWide:Ne,ArrowUpRight:ny,ArrowUpRightFromCircle:gs,ArrowUpRightFromSquare:To,ArrowUpRightSquare:zo,ArrowUpSquare:Oo,ArrowUpToLine:oy,ArrowUpWideNarrow:ly,ArrowUpZA:Ze,ArrowUpZa:Ze,ArrowsUpFromLine:cy,Asterisk:hy,AsteriskSquare:Ro,Astroid:ry,AtSign:py,Atom:dy,AudioLines:uy,AudioWaveform:My,Award:fy,Axe:vy,Axis3D:je,Axis3d:je,Baby:my,Backpack:yy,Badge:Dy,BadgeAlert:gy,BadgeCent:xy,BadgeCheck:We,BadgeDollarSign:by,BadgeEuro:ky,BadgeHelp:Ge,BadgeIndianRupee:wy,BadgeInfo:Ay,BadgeJapaneseYen:Cy,BadgeMinus:Hy,BadgePercent:_y,BadgePlus:Sy,BadgePoundSterling:Vy,BadgeQuestionMark:Ge,BadgeRussianRuble:$y,BadgeSwissFranc:Ly,BadgeTurkishLira:Ty,BadgeX:Py,BaggageClaim:Oy,Balloon:zy,Ban:Ry,Banana:Iy,Bandage:Ey,Banknote:Ny,BanknoteArrowDown:By,BanknoteArrowUp:Fy,BanknoteCheck:qy,BanknoteX:Uy,BarChart:cs,BarChart2:hs,BarChart3:ls,BarChart4:os,BarChartBig:ns,BarChartHorizontal:es,BarChartHorizontalBig:as,Barcode:Zy,Barrel:jy,Baseline:Wy,Bath:Gy,Battery:ag,BatteryCharging:Ky,BatteryFull:Xy,BatteryLow:Jy,BatteryMedium:Qy,BatteryPlus:Yy,BatteryWarning:tg,Beaker:eg,Bean:ng,BeanOff:sg,Bed:lg,BedDouble:og,BedSingle:ig,Beef:hg,BeefOff:cg,Beer:dg,BeerOff:rg,Bell:gg,BellCheck:ug,BellDot:pg,BellElectric:Mg,BellMinus:vg,BellOff:fg,BellPlus:mg,BellRing:yg,BetweenHorizonalEnd:Ke,BetweenHorizonalStart:Xe,BetweenHorizontalEnd:Ke,BetweenHorizontalStart:Xe,BetweenVerticalEnd:bg,BetweenVerticalStart:xg,BicepsFlexed:kg,Bike:Ag,Binary:wg,Binoculars:Cg,Biohazard:Hg,Bird:_g,Birdhouse:Vg,Bitcoin:Sg,Blend:$g,Blender:Lg,Blinds:Tg,Blocks:Pg,Bluetooth:Rg,BluetoothConnected:Dg,BluetoothOff:Og,BluetoothSearching:zg,Bold:Ig,Bolt:Bg,Bomb:Eg,Bone:qg,BoneFracture:Fg,Book:ux,BookA:Ug,BookAlert:Ng,BookAudio:Zg,BookCheck:jg,BookCopy:Wg,BookDashed:Je,BookDown:Gg,BookHeadphones:Kg,BookHeart:Xg,BookImage:Jg,BookKey:Yg,BookLock:Qg,BookMarked:tx,BookMinus:ax,BookOpen:nx,BookOpenCheck:sx,BookOpenText:ex,BookPlus:ox,BookSearch:lx,BookTemplate:Je,BookText:ix,BookType:cx,BookUp:rx,BookUp2:hx,BookUser:dx,BookX:px,Bookmark:gx,BookmarkCheck:Mx,BookmarkMinus:vx,BookmarkOff:fx,BookmarkPlus:mx,BookmarkX:yx,BoomBox:bx,Bot:kx,BotMessageSquare:xx,BotOff:wx,BottleWine:Ax,BowArrow:Cx,Box:Hx,BoxSelect:Xo,Boxes:_x,Braces:Ye,Brackets:Sx,Brain:Lx,BrainCircuit:$x,BrainCog:Vx,BrickWall:Dx,BrickWallFire:Tx,BrickWallShield:Px,Briefcase:Ix,BriefcaseBusiness:Ox,BriefcaseConveyorBelt:zx,BriefcaseMedical:Rx,BringToFront:Ex,Broccoli:Bx,Brush:qx,BrushCleaning:Fx,Bubbles:Nx,Bug:jx,BugOff:Ux,BugPlay:Zx,Building:Gx,Building2:Wx,Bus:Xx,BusFront:Kx,Cable:Yx,CableCar:Jx,Cake:tb,CakeSlice:Qx,Calculator:ab,Calendar:kb,Calendar1:eb,CalendarArrowDown:sb,CalendarArrowUp:nb,CalendarCheck:ob,CalendarCheck2:ib,CalendarClock:lb,CalendarCog:cb,CalendarDays:hb,CalendarFold:db,CalendarHeart:rb,CalendarMinus:ub,CalendarMinus2:pb,CalendarOff:Mb,CalendarPlus:fb,CalendarPlus2:vb,CalendarRange:mb,CalendarSearch:yb,CalendarSync:gb,CalendarX:bb,CalendarX2:xb,Calendars:wb,Camera:Cb,CameraOff:Ab,CandlestickChart:ss,Candy:Sb,CandyCane:Hb,CandyOff:_b,Cannabis:Lb,CannabisOff:Vb,Captions:Qe,CaptionsOff:$b,Car:Db,CarFront:Tb,CarTaxiFront:Pb,Caravan:Ob,CardSim:zb,Carrot:Rb,CaseLower:Ib,CaseSensitive:Eb,CaseUpper:Bb,CassetteTape:qb,Cast:Fb,Castle:Ub,Cat:Nb,Cctv:jb,CctvOff:Zb,ChartArea:ts,ChartBar:es,ChartBarBig:as,ChartBarDecreasing:Wb,ChartBarIncreasing:Gb,ChartBarStacked:Kb,ChartCandlestick:ss,ChartColumn:ls,ChartColumnBig:ns,ChartColumnDecreasing:Xb,ChartColumnIncreasing:os,ChartColumnStacked:Jb,ChartGantt:Yb,ChartLine:is,ChartNetwork:Qb,ChartNoAxesColumn:hs,ChartNoAxesColumnDecreasing:tk,ChartNoAxesColumnIncreasing:cs,ChartNoAxesCombined:ak,ChartNoAxesGantt:rs,ChartPie:ds,ChartScatter:ps,ChartSpline:ek,Check:ok,CheckCheck:sk,CheckCircle:ks,CheckCircle2:ws,CheckLine:nk,CheckSquare:Fo,CheckSquare2:qo,ChefHat:lk,Cherry:ik,ChessBishop:ck,ChessKing:hk,ChessKnight:rk,ChessPawn:dk,ChessQueen:pk,ChessRook:uk,ChevronDown:Mk,ChevronDownCircle:As,ChevronDownSquare:Uo,ChevronFirst:vk,ChevronLast:fk,ChevronLeft:mk,ChevronLeftCircle:Cs,ChevronLeftSquare:No,ChevronRight:yk,ChevronRightCircle:Hs,ChevronRightSquare:Zo,ChevronUp:gk,ChevronUpCircle:_s,ChevronUpSquare:Wo,ChevronsDown:bk,ChevronsDownUp:xk,ChevronsLeft:Ak,ChevronsLeftRight:wk,ChevronsLeftRightEllipsis:kk,ChevronsRight:Hk,ChevronsRightLeft:Ck,ChevronsUp:Sk,ChevronsUpDown:_k,Church:Vk,Cigarette:Lk,CigaretteOff:$k,Circle:Wk,CircleAlert:us,CircleArrowDown:Ms,CircleArrowLeft:vs,CircleArrowOutDownLeft:ms,CircleArrowOutDownRight:fs,CircleArrowOutUpLeft:ys,CircleArrowOutUpRight:gs,CircleArrowRight:xs,CircleArrowUp:bs,CircleCheck:ws,CircleCheckBig:ks,CircleChevronDown:As,CircleChevronLeft:Cs,CircleChevronRight:Hs,CircleChevronUp:_s,CircleDashed:Tk,CircleDivide:Ss,CircleDollarSign:Pk,CircleDot:Ok,CircleDotDashed:Dk,CircleEllipsis:zk,CircleEqual:Rk,CircleEuroSign:Ik,CircleFadingArrowUp:Ek,CircleFadingPlus:Bk,CircleGauge:Vs,CircleHelp:W2,CircleMinus:$s,CircleOff:Fk,CircleParking:Ts,CircleParkingOff:Ls,CirclePause:Ps,CirclePercent:Ds,CirclePile:qk,CirclePlay:Os,CirclePlus:zs,CirclePoundSterling:Uk,CirclePower:Rs,CircleQuestionMark:W2,CircleSlash:Nk,CircleSlash2:Is,CircleSlashed:Is,CircleSmall:Zk,CircleStar:jk,CircleStop:Es,CircleUser:Fs,CircleUserRound:Bs,CircleX:qs,CircuitBoard:Gk,Citrus:Kk,Clapperboard:Xk,Clipboard:lw,ClipboardCheck:Jk,ClipboardClock:Yk,ClipboardCopy:Qk,ClipboardEdit:Ns,ClipboardList:tw,ClipboardMinus:aw,ClipboardPaste:ew,ClipboardPen:Ns,ClipboardPenLine:Us,ClipboardPlus:sw,ClipboardSignature:Us,ClipboardType:nw,ClipboardX:ow,Clock:_w,Clock1:iw,Clock10:hw,Clock11:cw,Clock12:rw,Clock2:dw,Clock3:pw,Clock4:uw,Clock5:Mw,Clock6:vw,Clock7:fw,Clock8:mw,Clock9:yw,ClockAlert:gw,ClockArrowDown:xw,ClockArrowLeft:bw,ClockArrowRight:kw,ClockArrowUp:ww,ClockCheck:Aw,ClockFading:Cw,ClockPlus:Hw,ClosedCaption:Sw,Cloud:jw,CloudAlert:Vw,CloudBackup:$w,CloudCheck:Lw,CloudCog:Tw,CloudDownload:Zs,CloudDrizzle:Pw,CloudFog:Dw,CloudHail:Ow,CloudLightning:zw,CloudMoon:Iw,CloudMoonRain:Rw,CloudOff:Ew,CloudRain:Fw,CloudRainWind:Bw,CloudSnow:qw,CloudSun:Nw,CloudSunRain:Uw,CloudSync:Zw,CloudUpload:js,Cloudy:Ww,Clover:Gw,Club:Kw,Code:Xw,Code2:Ws,CodeSquare:jo,CodeXml:Ws,Coffee:Yw,Cog:Jw,Coins:Qw,Columns:Gs,Columns2:Gs,Columns3:Ks,Columns3Cog:G2,Columns4:tA,ColumnsSettings:G2,Combine:aA,Command:eA,Compass:sA,Component:nA,Computer:oA,ConciergeBell:lA,Cone:cA,Construction:iA,Contact:hA,Contact2:Xs,ContactRound:Xs,Container:rA,Contrast:dA,Cookie:pA,CookingPot:uA,Copy:gA,CopyCheck:MA,CopyMinus:vA,CopyPlus:fA,CopySlash:mA,CopyX:yA,Copyleft:xA,Copyright:bA,CornerDownLeft:kA,CornerDownRight:wA,CornerLeftDown:AA,CornerLeftUp:CA,CornerRightDown:HA,CornerRightUp:_A,CornerUpLeft:SA,CornerUpRight:$A,Cpu:VA,CreativeCommons:LA,CreditCard:TA,Croissant:PA,Crop:DA,Cross:OA,Crosshair:RA,Crown:zA,Cuboid:IA,CupSoda:BA,CurlyBraces:Ye,Currency:EA,Cylinder:FA,Dam:qA,Database:YA,DatabaseArrowDown:UA,DatabaseArrowUp:NA,DatabaseBackup:ZA,DatabaseCheck:jA,DatabaseMinus:WA,DatabasePlus:GA,DatabaseSearch:KA,DatabaseX:XA,DatabaseZap:JA,DecimalsArrowLeft:aC,DecimalsArrowRight:QA,Delete:tC,Dessert:eC,Diameter:sC,Diamond:lC,DiamondMinus:nC,DiamondPercent:Js,DiamondPlus:oC,Dice1:iC,Dice2:cC,Dice3:hC,Dice4:rC,Dice5:dC,Dice6:pC,Dices:MC,Diff:uC,Disc:yC,Disc2:vC,Disc3:fC,DiscAlbum:mC,Divide:bC,DivideCircle:Ss,DivideSquare:Jo,Dna:xC,DnaOff:gC,Dock:kC,Dog:wC,DollarSign:AC,Donut:CC,DoorClosed:_C,DoorClosedLocked:HC,DoorOpen:SC,Dot:$C,DotSquare:Yo,Download:VC,DownloadCloud:Zs,DraftingCompass:LC,Drama:TC,Drill:PC,Drone:DC,Droplet:zC,DropletOff:OC,Droplets:RC,Drum:IC,Drumstick:EC,Dumbbell:BC,Ear:qC,EarOff:FC,Earth:Ys,EarthLock:UC,Eclipse:NC,Edit:Qa,Edit2:po,Edit3:ro,Egg:GC,EggFried:ZC,EggOff:jC,Ellipse:WC,Ellipsis:tn,EllipsisVertical:Qs,Equal:XC,EqualApproximately:KC,EqualNot:JC,EqualSquare:Qo,Eraser:QC,EthernetPort:YC,Euro:tH,EvCharger:aH,Expand:eH,ExternalLink:sH,Eye:iH,EyeClosed:nH,EyeDashed:oH,EyeOff:lH,Factory:cH,Fan:hH,FastForward:rH,Feather:dH,Fence:pH,FerrisWheel:uH,File:qH,FileArchive:MH,FileAudio:K2,FileAudio2:K2,FileAxis3D:an,FileAxis3d:an,FileBadge:en,FileBadge2:en,FileBarChart:on,FileBarChart2:ln,FileBox:vH,FileBraces:nn,FileBracesCorner:sn,FileChartColumn:ln,FileChartColumnIncreasing:on,FileChartLine:cn,FileChartPie:hn,FileCheck:fH,FileCheck2:rn,FileCheckCorner:rn,FileClock:mH,FileCode:yH,FileCode2:dn,FileCodeCorner:dn,FileCog:pn,FileCog2:pn,FileDiff:gH,FileDigit:xH,FileDown:bH,FileEdit:gn,FileExclamationPoint:un,FileHeadphone:K2,FileHeart:kH,FileImage:wH,FileInput:AH,FileJson:nn,FileJson2:sn,FileKey:vn,FileKey2:vn,FileLineChart:cn,FileLock:Mn,FileLock2:Mn,FileMinus:HH,FileMinus2:fn,FileMinusCorner:fn,FileMusic:CH,FileOutput:_H,FilePen:gn,FilePenLine:mn,FilePieChart:hn,FilePlay:yn,FilePlus:SH,FilePlus2:xn,FilePlusCorner:xn,FileQuestion:bn,FileQuestionMark:bn,FileScan:VH,FileSearch:$H,FileSearch2:kn,FileSearchCorner:kn,FileSignal:wn,FileSignature:mn,FileSliders:LH,FileSpreadsheet:TH,FileStack:PH,FileSymlink:OH,FileTerminal:DH,FileText:zH,FileType:RH,FileType2:An,FileTypeCorner:An,FileUp:IH,FileUser:EH,FileVideo:yn,FileVideo2:Cn,FileVideoCamera:Cn,FileVolume:BH,FileVolume2:wn,FileWarning:un,FileX:FH,FileX2:Hn,FileXCorner:Hn,Files:NH,Film:UH,Filter:Ln,FilterX:$n,Fingerprint:_n,FingerprintPattern:_n,FireExtinguisher:ZH,Fish:GH,FishOff:jH,FishSymbol:WH,FishingHook:KH,FishingRod:XH,Flag:t_,FlagOff:JH,FlagTriangleLeft:YH,FlagTriangleRight:QH,Flame:e_,FlameKindling:a_,Flashlight:n_,FlashlightOff:s_,FlaskConical:o_,FlaskConicalOff:l_,FlaskRound:i_,FlipHorizontal:Eo,FlipHorizontal2:c_,FlipVertical:Bo,FlipVertical2:h_,Flower:d_,Flower2:r_,Focus:p_,FoldHorizontal:u_,FoldVertical:M_,Folder:q_,FolderArchive:v_,FolderBookmark:f_,FolderCheck:m_,FolderClock:y_,FolderClosed:g_,FolderCode:x_,FolderCog:Sn,FolderCog2:Sn,FolderDot:b_,FolderDown:k_,FolderEdit:Vn,FolderGit:A_,FolderGit2:w_,FolderHeart:C_,FolderInput:H_,FolderKanban:__,FolderKey:S_,FolderLock:V_,FolderMinus:$_,FolderOpen:T_,FolderOpenDot:L_,FolderOutput:P_,FolderPen:Vn,FolderPlus:D_,FolderRoot:O_,FolderSearch:R_,FolderSearch2:z_,FolderSymlink:I_,FolderSync:E_,FolderTree:B_,FolderUp:F_,FolderX:U_,Folders:N_,Footprints:Z_,ForkKnife:Ul,ForkKnifeCrossed:ql,Forklift:j_,Form:W_,FormInput:Mo,Forward:G_,Frame:K_,Frown:X_,Fuel:Q_,Fullscreen:J_,FunctionSquare:tl,Funnel:Ln,FunnelPlus:Y_,FunnelX:$n,GalleryHorizontal:aS,GalleryHorizontalEnd:tS,GalleryThumbnails:eS,GalleryVertical:nS,GalleryVerticalEnd:sS,Gamepad:iS,Gamepad2:oS,GamepadDirectional:lS,GanttChart:rs,GanttChartSquare:Q2,Gauge:cS,GaugeCircle:Vs,Gavel:hS,Gem:rS,GeorgianLari:pS,Ghost:dS,Gift:uS,GitBranch:fS,GitBranchMinus:MS,GitBranchPlus:vS,GitCommit:Tn,GitCommitHorizontal:Tn,GitCommitVertical:mS,GitCompare:gS,GitCompareArrows:yS,GitFork:xS,GitGraph:bS,GitMerge:kS,GitMergeConflict:wS,GitPullRequest:VS,GitPullRequestArrow:AS,GitPullRequestClosed:CS,GitPullRequestCreate:_S,GitPullRequestCreateArrow:HS,GitPullRequestDraft:SS,GlassWater:$S,Glasses:LS,Globe:RS,Globe2:Ys,GlobeCheck:TS,GlobeLock:PS,GlobeOff:DS,GlobeX:OS,Goal:zS,Gpu:IS,Grab:Rn,GraduationCap:ES,Grape:BS,Grid:X2,Grid2X2:zn,Grid2X2Check:Pn,Grid2X2Plus:Dn,Grid2X2X:On,Grid2x2:zn,Grid2x2Check:Pn,Grid2x2Plus:Dn,Grid2x2X:On,Grid3X3:X2,Grid3x2:FS,Grid3x3:X2,Grip:NS,GripHorizontal:qS,GripVertical:US,Group:ZS,Guitar:jS,Ham:WS,Hamburger:XS,Hammer:GS,Hand:sV,HandCoins:KS,HandFist:JS,HandGrab:Rn,HandHeart:YS,HandHelping:In,HandMetal:QS,HandPlatter:tV,Handbag:aV,Handshake:eV,HardDrive:lV,HardDriveDownload:nV,HardDriveUpload:oV,HardHat:iV,Hash:cV,HatGlasses:hV,Haze:rV,Hd:dV,HdmiPort:pV,Heading:gV,Heading1:uV,Heading2:MV,Heading3:vV,Heading4:fV,Heading5:mV,Heading6:yV,HeadphoneOff:xV,Headphones:bV,Headset:kV,Heart:$V,HeartCrack:wV,HeartHandshake:AV,HeartMinus:CV,HeartOff:HV,HeartPlus:_V,HeartPulse:SV,HeartX:VV,Heater:LV,Helicopter:TV,HelpCircle:W2,HelpingHand:In,Hexagon:PV,Highlighter:DV,History:OV,Home:En,Hop:RV,HopOff:zV,Hospital:IV,Hotel:EV,Hourglass:BV,House:En,HouseHeart:FV,HousePlug:UV,HousePlus:qV,HouseWifi:NV,IceCream:Fn,IceCream2:Bn,IceCreamBowl:Bn,IceCreamCone:Fn,IdCard:jV,IdCardLanyard:ZV,Image:t$,ImageDown:WV,ImageMinus:GV,ImageOff:KV,ImagePlay:XV,ImagePlus:JV,ImageUp:YV,ImageUpscale:QV,Images:a$,Import:e$,Inbox:s$,Indent:Y2,IndentDecrease:J2,IndentIncrease:Y2,IndianRupee:o$,Infinity:n$,Info:l$,Inspect:il,InspectionPanel:i$,Italic:c$,IterationCcw:h$,IterationCw:r$,JapaneseYen:d$,Joystick:p$,Kanban:u$,KanbanSquare:al,KanbanSquareDashed:Go,Kayak:M$,Key:m$,KeyRound:v$,KeySquare:f$,Keyboard:x$,KeyboardMusic:y$,KeyboardOff:g$,Lamp:_$,LampCeiling:b$,LampDesk:k$,LampFloor:w$,LampWallDown:A$,LampWallUp:C$,LandPlot:H$,Landmark:S$,Languages:V$,Laptop:L$,Laptop2:qn,LaptopMinimal:qn,LaptopMinimalCheck:$$,Lasso:D$,LassoSelect:T$,Laugh:P$,Layers:Un,Layers2:O$,Layers3:Un,LayersMinus:z$,LayersPlus:R$,Layout:ho,LayoutDashboard:I$,LayoutGrid:E$,LayoutList:B$,LayoutPanelLeft:F$,LayoutPanelTop:q$,LayoutTemplate:U$,Leaf:N$,LeafyGreen:Z$,Lectern:j$,LensConcave:W$,LensConvex:G$,LetterText:Sl,Library:X$,LibraryBig:K$,LibrarySquare:el,LifeBuoy:J$,Ligature:Y$,Lightbulb:tL,LightbulbOff:Q$,LineChart:is,LineDotRightHorizontal:aL,LineSquiggle:eL,LineStyle:sL,Link:lL,Link2:oL,Link2Off:nL,List:_L,ListCheck:iL,ListChecks:cL,ListChevronsDownUp:hL,ListChevronsUpDown:rL,ListCollapse:dL,ListEnd:pL,ListFilter:ML,ListFilterPlus:uL,ListIndentDecrease:J2,ListIndentIncrease:Y2,ListMinus:vL,ListMusic:fL,ListOrdered:mL,ListPlus:yL,ListRestart:gL,ListSortAscending:xL,ListSortDescending:kL,ListStart:bL,ListTodo:wL,ListTree:AL,ListVideo:CL,ListX:HL,Loader:VL,Loader2:Nn,LoaderCircle:Nn,LoaderPinwheel:SL,Locate:TL,LocateFixed:$L,LocateOff:LL,LocationEdit:Gn,Lock:DL,LockKeyhole:PL,LockKeyholeOpen:Zn,LockOpen:jn,LogIn:OL,LogOut:zL,Logs:RL,Lollipop:IL,Luggage:EL,MSquare:sl,Magnet:BL,Mail:GL,MailCheck:FL,MailMinus:qL,MailOpen:UL,MailPlus:NL,MailQuestion:Wn,MailQuestionMark:Wn,MailSearch:ZL,MailWarning:WL,MailX:jL,Mailbox:KL,Mails:XL,Map:pT,MapMinus:JL,MapPin:hT,MapPinCheck:QL,MapPinCheckInside:YL,MapPinHouse:tT,MapPinMinus:eT,MapPinMinusInside:aT,MapPinOff:sT,MapPinPen:Gn,MapPinPlus:oT,MapPinPlusInside:nT,MapPinSearch:lT,MapPinX:cT,MapPinXInside:iT,MapPinned:rT,MapPlus:dT,Mars:MT,MarsStroke:uT,Martini:vT,Maximize:mT,Maximize2:fT,Medal:yT,Megaphone:gT,MegaphoneOff:xT,Meh:bT,MemoryStick:kT,Menu:wT,MenuSquare:nl,Merge:AT,MessageCircle:OT,MessageCircleCheck:CT,MessageCircleCode:HT,MessageCircleDashed:_T,MessageCircleHeart:ST,MessageCircleMore:VT,MessageCircleOff:$T,MessageCirclePlus:LT,MessageCircleQuestion:Kn,MessageCircleQuestionMark:Kn,MessageCircleReply:TT,MessageCircleWarning:DT,MessageCircleX:PT,MessageSquare:YT,MessageSquareCheck:zT,MessageSquareCode:RT,MessageSquareDashed:IT,MessageSquareDiff:ET,MessageSquareDot:BT,MessageSquareHeart:FT,MessageSquareLock:qT,MessageSquareMore:UT,MessageSquareOff:NT,MessageSquarePlus:ZT,MessageSquareQuote:jT,MessageSquareReply:WT,MessageSquareShare:GT,MessageSquareText:KT,MessageSquareWarning:XT,MessageSquareX:JT,MessagesSquare:QT,Metronome:tP,Mic:eP,Mic2:Xn,MicOff:aP,MicVocal:Xn,Microchip:oP,Microscope:sP,Microwave:nP,Milestone:lP,Milk:cP,MilkOff:iP,Minimize:rP,Minimize2:hP,Minus:dP,MinusCircle:$s,MinusSquare:ol,MirrorRectangular:pP,MirrorRound:uP,Monitor:_P,MonitorCheck:MP,MonitorCloud:vP,MonitorCog:fP,MonitorDot:mP,MonitorDown:yP,MonitorOff:gP,MonitorPause:xP,MonitorPlay:bP,MonitorSmartphone:kP,MonitorSpeaker:wP,MonitorStop:AP,MonitorUp:CP,MonitorX:HP,Moon:VP,MoonStar:SP,MoreHorizontal:tn,MoreVertical:Qs,Motorbike:$P,Mountain:LP,MountainSnow:TP,Mouse:FP,MouseLeft:PP,MouseOff:DP,MousePointer:EP,MousePointer2:zP,MousePointer2Off:OP,MousePointerBan:RP,MousePointerClick:IP,MousePointerSquareDashed:Ko,MouseRight:BP,Move:tD,Move3D:Jn,Move3d:Jn,MoveDiagonal:UP,MoveDiagonal2:qP,MoveDown:jP,MoveDownLeft:NP,MoveDownRight:ZP,MoveHorizontal:WP,MoveLeft:GP,MoveRight:KP,MoveUp:YP,MoveUpLeft:XP,MoveUpRight:JP,MoveVertical:QP,Music:nD,Music2:aD,Music3:eD,Music4:sD,Navigation:cD,Navigation2:lD,Navigation2Off:oD,NavigationOff:iD,Network:hD,Newspaper:rD,Nfc:dD,NonBinary:pD,Notebook:fD,NotebookPen:uD,NotebookTabs:MD,NotebookText:vD,NotepadText:xD,NotepadTextDashed:mD,Nut:gD,NutOff:yD,Octagon:kD,OctagonAlert:Yn,OctagonMinus:bD,OctagonPause:Qn,OctagonX:to,Omega:wD,Option:AD,Orbit:CD,Origami:HD,Outdent:J2,Package:DD,Package2:_D,PackageCheck:SD,PackageMinus:VD,PackageOpen:$D,PackagePlus:LD,PackageSearch:TD,PackageX:PD,PaintBucket:OD,PaintRoller:zD,Paintbrush:RD,Paintbrush2:ao,PaintbrushVertical:ao,Palette:ID,Palmtree:Ll,Panda:ED,PanelBottom:qD,PanelBottomClose:BD,PanelBottomDashed:eo,PanelBottomInactive:eo,PanelBottomOpen:FD,PanelLeft:lo,PanelLeftClose:so,PanelLeftDashed:no,PanelLeftInactive:no,PanelLeftOpen:oo,PanelLeftRightDashed:UD,PanelRight:jD,PanelRightClose:ND,PanelRightDashed:io,PanelRightInactive:io,PanelRightOpen:ZD,PanelTop:XD,PanelTopBottomDashed:WD,PanelTopClose:GD,PanelTopDashed:co,PanelTopInactive:co,PanelTopOpen:KD,PanelsLeftBottom:JD,PanelsLeftRight:Ks,PanelsRightBottom:YD,PanelsTopBottom:mo,PanelsTopLeft:ho,PaperBag:QD,Paperclip:tO,Parasol:aO,Parentheses:eO,ParkingCircle:Ts,ParkingCircleOff:Ls,ParkingMeter:sO,ParkingSquare:cl,ParkingSquareOff:ll,PartyPopper:nO,Pause:oO,PauseCircle:Ps,PauseOctagon:Qn,PawPrint:lO,PcCase:iO,Pen:po,PenBox:Qa,PenLine:ro,PenOff:cO,PenSquare:Qa,PenTool:hO,Pencil:MO,PencilLine:rO,PencilOff:dO,PencilRuler:pO,PencilSparkles:uO,Pentagon:vO,Percent:fO,PercentCircle:Ds,PercentDiamond:Js,PercentSquare:hl,PersonStanding:yO,Phi:mO,PhilippinePeso:gO,Phone:HO,PhoneCall:xO,PhoneForwarded:bO,PhoneIncoming:kO,PhoneMissed:wO,PhoneOff:AO,PhoneOutgoing:CO,Pi:_O,PiSquare:rl,Piano:SO,Pickaxe:VO,PictureInPicture:LO,PictureInPicture2:$O,PieChart:ds,PiggyBank:TO,Pilcrow:OO,PilcrowLeft:PO,PilcrowRight:DO,PilcrowSquare:dl,Pill:RO,PillBottle:zO,Pin:EO,PinOff:IO,Pipette:BO,Pizza:FO,Plane:NO,PlaneLanding:qO,PlaneTakeoff:UO,Play:jO,PlayCircle:Os,PlayOff:ZO,PlaySquare:pl,Plug:GO,Plug2:WO,PlugZap:uo,PlugZap2:uo,Plus:KO,PlusCircle:zs,PlusSquare:ul,PocketKnife:XO,Podcast:JO,Podium:YO,Pointer:tz,PointerOff:QO,Popcorn:az,Popsicle:ez,PoundSterling:sz,Power:oz,PowerCircle:Rs,PowerOff:nz,PowerSquare:Ml,Presentation:iz,Printer:hz,PrinterCheck:lz,PrinterX:cz,Projector:rz,Proportions:dz,Puzzle:pz,Pyramid:uz,QrCode:Mz,Quote:vz,Rabbit:fz,Radar:mz,Radiation:yz,Radical:gz,Radio:wz,RadioOff:xz,RadioReceiver:bz,RadioTower:kz,Radius:Az,Rainbow:Cz,Rat:Hz,Ratio:_z,Receipt:Rz,ReceiptCent:Sz,ReceiptEuro:Vz,ReceiptIndianRupee:$z,ReceiptJapaneseYen:Lz,ReceiptPoundSterling:Tz,ReceiptRussianRuble:Pz,ReceiptSwissFranc:Dz,ReceiptText:Oz,ReceiptTurkishLira:zz,RectangleCircle:Iz,RectangleEllipsis:Mo,RectangleGoggles:Ez,RectangleHorizontal:Bz,RectangleVertical:Fz,Recycle:qz,Redo:Nz,Redo2:Uz,RedoDot:Zz,RefreshCcw:Wz,RefreshCcwDot:jz,RefreshCw:Kz,RefreshCwOff:Gz,Refrigerator:Xz,Regex:Jz,RemoveFormatting:Yz,Repeat:eR,Repeat1:Qz,Repeat2:tR,RepeatOff:aR,Replace:oR,ReplaceAll:sR,Reply:lR,ReplyAll:nR,Rewind:iR,Ribbon:rR,Road:cR,Rocket:hR,RockingChair:dR,RollerCoaster:pR,Rose:uR,Rotate3D:vo,Rotate3d:vo,RotateCcw:vR,RotateCcwKey:MR,RotateCcwSquare:fR,RotateCw:yR,RotateCwSquare:mR,Route:xR,RouteOff:gR,Router:bR,Rows:fo,Rows2:fo,Rows3:mo,Rows4:kR,Rss:wR,Ruler:CR,RulerDimensionLine:AR,RussianRuble:HR,Sailboat:_R,Salad:SR,Sandwich:VR,Satellite:LR,SatelliteDish:$R,SaudiRiyal:TR,Save:IR,SaveAll:PR,SaveCheck:DR,SaveOff:zR,SavePen:OR,SavePlus:RR,Scale:ER,Scale3D:yo,Scale3d:yo,Scaling:FR,Scan:KR,ScanBarcode:BR,ScanEye:qR,ScanFace:UR,ScanHeart:NR,ScanLine:ZR,ScanQrCode:jR,ScanSearch:GR,ScanText:WR,ScatterChart:ps,School:XR,School2:Dl,Scissors:YR,ScissorsLineDashed:JR,ScissorsSquare:vl,ScissorsSquareDashedBottom:Io,Scooter:QR,ScreenShare:aI,ScreenShareOff:tI,Scroll:sI,ScrollText:eI,Search:hI,SearchAlert:nI,SearchCheck:oI,SearchCode:lI,SearchSlash:iI,SearchX:cI,Section:rI,Send:pI,SendHorizonal:go,SendHorizontal:go,SendToBack:dI,SeparatorHorizontal:uI,SeparatorVertical:MI,Server:yI,ServerCog:vI,ServerCrash:fI,ServerOff:mI,Settings:xI,Settings2:gI,Shapes:bI,Share:kI,Share2:wI,Sheet:AI,Shell:CI,ShelvingUnit:HI,Shield:II,ShieldAlert:_I,ShieldBan:SI,ShieldCheck:VI,ShieldClose:bo,ShieldCog:LI,ShieldCogCorner:$I,ShieldEllipsis:TI,ShieldHalf:PI,ShieldMinus:DI,ShieldOff:zI,ShieldPlus:OI,ShieldQuestion:xo,ShieldQuestionMark:xo,ShieldUser:RI,ShieldX:bo,Ship:BI,ShipWheel:EI,Shirt:FI,ShoppingBag:qI,ShoppingBasket:UI,ShoppingCart:jI,Shovel:NI,ShowerHead:ZI,Shredder:WI,Shrimp:GI,Shrink:JI,Shrub:KI,Shuffle:XI,Sidebar:lo,SidebarClose:so,SidebarOpen:oo,Sigma:YI,SigmaSquare:fl,Signal:sE,SignalHigh:QI,SignalLow:tE,SignalMedium:eE,SignalZero:aE,Signature:nE,Signpost:lE,SignpostBig:oE,Siren:iE,SkipBack:cE,SkipForward:hE,Skull:rE,Slash:dE,SlashSquare:ml,Slice:pE,Sliders:ko,SlidersHorizontal:uE,SlidersVertical:ko,Smartphone:fE,SmartphoneCharging:ME,SmartphoneNfc:vE,Smile:mE,SmilePlus:yE,Snail:gE,Snowflake:xE,SoapDispenserDroplet:bE,Sofa:kE,SolarPanel:wE,SortAsc:Ne,SortDesc:Fe,Soup:AE,Space:CE,Spade:HE,Sparkle:_E,Sparkles:wo,Speaker:SE,Speech:VE,SpellCheck:LE,SpellCheck2:$E,Spline:DE,SplinePointer:TE,Split:PE,SplitSquareHorizontal:yl,SplitSquareVertical:gl,Spool:OE,SportShoe:zE,Spotlight:RE,SprayCan:IE,Sprout:EE,Square:QE,SquareActivity:Ao,SquareArrowDown:_o,SquareArrowDownLeft:Co,SquareArrowDownRight:Ho,SquareArrowLeft:So,SquareArrowOutDownLeft:Vo,SquareArrowOutDownRight:$o,SquareArrowOutUpLeft:Lo,SquareArrowOutUpRight:To,SquareArrowRight:Po,SquareArrowRightEnter:BE,SquareArrowRightExit:FE,SquareArrowUp:Oo,SquareArrowUpLeft:Do,SquareArrowUpRight:zo,SquareAsterisk:Ro,SquareBottomDashedScissors:Io,SquareCenterlineDashedHorizontal:Eo,SquareCenterlineDashedVertical:Bo,SquareChartGantt:Q2,SquareCheck:qo,SquareCheckBig:Fo,SquareChevronDown:Uo,SquareChevronLeft:No,SquareChevronRight:Zo,SquareChevronUp:Wo,SquareCode:jo,SquareDashed:Xo,SquareDashedBottom:UE,SquareDashedBottomCode:qE,SquareDashedKanban:Go,SquareDashedMousePointer:Ko,SquareDashedText:t0,SquareDashedTopSolid:NE,SquareDivide:Jo,SquareDot:Yo,SquareEqual:Qo,SquareFunction:tl,SquareGanttChart:Q2,SquareKanban:al,SquareLibrary:el,SquareM:sl,SquareMenu:nl,SquareMinus:ol,SquareMousePointer:il,SquareParking:cl,SquareParkingOff:ll,SquarePause:ZE,SquarePen:Qa,SquarePercent:hl,SquarePi:rl,SquarePilcrow:dl,SquarePlay:pl,SquarePlus:ul,SquarePower:Ml,SquareRadical:WE,SquareRoundCorner:jE,SquareScissors:vl,SquareSigma:fl,SquareSlash:ml,SquareSplitHorizontal:yl,SquareSplitVertical:gl,SquareSquare:GE,SquareStack:KE,SquareStar:XE,SquareStop:JE,SquareTerminal:xl,SquareUser:bl,SquareUserRound:kl,SquareX:wl,SquaresExclude:YE,SquaresIntersect:tB,SquaresSubtract:aB,SquaresUnite:eB,Squircle:nB,SquircleDashed:sB,Squirrel:lB,Stamp:oB,Star:uB,StarCheck:iB,StarHalf:cB,StarMinus:hB,StarOff:dB,StarPlus:rB,StarX:pB,Stars:wo,StepBack:MB,StepForward:vB,Stethoscope:fB,Sticker:mB,StickyNote:wB,StickyNoteCheck:yB,StickyNoteMinus:gB,StickyNoteOff:xB,StickyNotePlus:kB,StickyNoteX:bB,StickyNotes:AB,Stone:CB,StopCircle:Es,Store:HB,StretchHorizontal:_B,StretchVertical:$B,Strikethrough:SB,Subscript:VB,Subtitles:Qe,Summary:LB,Sun:zB,SunDim:TB,SunMedium:PB,SunMoon:DB,SunSnow:OB,Sunrise:RB,Sunset:IB,Superscript:EB,SwatchBook:BB,SwissFranc:FB,SwitchCamera:qB,Sword:UB,Swords:NB,Syringe:ZB,Table:QB,Table2:jB,TableCellsMerge:WB,TableCellsSplit:GB,TableColumnsSplit:KB,TableConfig:G2,TableOfContents:XB,TableProperties:JB,TableRowsSplit:YB,Tablet:aF,TabletSmartphone:tF,Tablets:eF,Tag:nF,TagPlus:sF,TagX:oF,Tags:lF,Tally1:iF,Tally2:cF,Tally3:hF,Tally4:rF,Tally5:dF,Tangent:pF,Target:uF,Telescope:MF,Tent:fF,TentTree:vF,Terminal:mF,TerminalSquare:xl,TestTube:yF,TestTube2:Al,TestTubeDiagonal:Al,TestTubes:gF,Text:a0,TextAlignCenter:Cl,TextAlignEnd:Hl,TextAlignJustify:_l,TextAlignStart:a0,TextCursor:bF,TextCursorInput:xF,TextInitial:Sl,TextQuote:kF,TextSearch:wF,TextSelect:t0,TextSelection:t0,TextWrap:Vl,Theater:AF,Thermometer:_F,ThermometerSnowflake:CF,ThermometerSun:HF,ThumbsDown:SF,ThumbsUp:VF,Ticket:zF,TicketCheck:$F,TicketMinus:LF,TicketPercent:TF,TicketPlus:PF,TicketSlash:DF,TicketX:OF,Tickets:IF,TicketsPlane:RF,Timeline:EF,Timer:BF,TimerOff:FF,TimerReset:qF,ToggleLeft:UF,ToggleRight:NF,Toilet:ZF,ToolCase:jF,Toolbox:WF,Tornado:GF,Torus:KF,Touchpad:JF,TouchpadOff:XF,TowelRack:YF,TowerControl:QF,ToyBrick:tq,Tractor:aq,TrafficCone:eq,Train:$l,TrainFront:nq,TrainFrontTunnel:sq,TrainTrack:oq,TramFront:$l,Transgender:lq,Trash:cq,Trash2:iq,TreeDeciduous:hq,TreePalm:Ll,TreePine:rq,Trees:pq,TrendingDown:dq,TrendingUp:Mq,TrendingUpDown:uq,Triangle:mq,TriangleAlert:Tl,TriangleDashed:vq,TriangleRight:fq,Trophy:yq,Truck:xq,TruckElectric:gq,TurkishLira:bq,Turntable:kq,Turtle:wq,Tv:Cq,Tv2:Pl,TvMinimal:Pl,TvMinimalPlay:Aq,Type:_q,TypeOutline:Hq,Umbrella:Vq,UmbrellaOff:Sq,Underline:$q,Undo:Pq,Undo2:Tq,UndoDot:Lq,UnfoldHorizontal:Dq,UnfoldVertical:Oq,Ungroup:zq,University:Dl,Unlink:Rq,Unlink2:Iq,Unlock:jn,UnlockKeyhole:Zn,Unplug:Eq,Upload:Bq,UploadCloud:js,Usb:Fq,User:eU,User2:El,UserCheck:qq,UserCheck2:zl,UserCircle:Fs,UserCircle2:Bs,UserCog:Uq,UserCog2:Ol,UserKey:Nq,UserLock:Zq,UserMinus:jq,UserMinus2:Rl,UserPen:Wq,UserPlus:Gq,UserPlus2:Il,UserRound:El,UserRoundArrowLeft:Kq,UserRoundCheck:zl,UserRoundCog:Ol,UserRoundKey:Xq,UserRoundMinus:Rl,UserRoundPen:Jq,UserRoundPlus:Il,UserRoundSearch:Yq,UserRoundX:Bl,UserSearch:Qq,UserSquare:bl,UserSquare2:kl,UserStar:tU,UserX:aU,UserX2:Bl,Users:sU,Users2:Fl,UsersRound:Fl,Utensils:Ul,UtensilsCrossed:ql,UtilityPole:nU,Van:oU,Variable:lU,Vault:iU,VectorSquare:cU,Vegan:hU,VenetianMask:rU,Venus:pU,VenusAndMars:dU,Verified:We,Vibrate:MU,VibrateOff:uU,Video:vU,VideoOff:fU,Videotape:mU,View:yU,Voicemail:gU,Volleyball:xU,Volume:CU,Volume1:bU,Volume2:kU,VolumeOff:wU,VolumeX:AU,Vote:HU,Wallet:SU,Wallet2:Nl,WalletCards:_U,WalletMinimal:Nl,Wallpaper:VU,Wand:$U,Wand2:Zl,WandSparkles:Zl,Warehouse:LU,WashingMachine:PU,Watch:TU,Waves:jl,WavesArrowDown:DU,WavesArrowUp:OU,WavesHorizontal:jl,WavesLadder:RU,WavesVertical:zU,Waypoints:EU,Webcam:IU,WebcamOff:BU,Webhook:qU,WebhookOff:FU,Weight:UU,WeightTilde:NU,Wheat:jU,WheatOff:ZU,WholeWord:WU,Wifi:aN,WifiCog:GU,WifiHigh:KU,WifiLow:XU,WifiOff:JU,WifiPen:YU,WifiSync:QU,WifiZero:tN,Wind:sN,WindArrowDown:eN,Wine:oN,WineOff:nN,Workflow:lN,Worm:iN,WrapText:Vl,Wrench:hN,WrenchOff:cN,X:dN,XCircle:qs,XLineTop:rN,XOctagon:to,XSquare:wl,Zap:uN,ZapOff:pN,ZodiacAquarius:MN,ZodiacAries:vN,ZodiacCancer:fN,ZodiacCapricorn:mN,ZodiacGemini:yN,ZodiacLeo:gN,ZodiacLibra:xN,ZodiacOphiuchus:bN,ZodiacPisces:kN,ZodiacSagittarius:wN,ZodiacScorpio:AN,ZodiacTaurus:CN,ZodiacVirgo:HN,ZoomIn:_N,ZoomOut:SN},Symbol.toStringTag,{value:"Module"}));/**
 * @license lucide v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vc=({icons:t={},nameAttr:a="data-lucide",attrs:e={},root:n=document,inTemplates:o}={})=>{if(!Object.values(t).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${a}]`)).forEach(i=>ze(i,{nameAttr:a,icons:t,attrs:e})),o&&Array.from(n.querySelectorAll("template")).forEach(c=>Vc({icons:t,nameAttr:a,attrs:e,root:c.content,inTemplates:o})),a==="data-lucide"){const i=n.querySelectorAll("[icon-name]");i.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(i).forEach(c=>ze(c,{nameAttr:"icon-name",icons:t,attrs:e})))}},I0=ud(kf),Ga=fd();I0.use(Ga);const $c=st(Ga);Hc(Ga);ra(Ga);D0(Ga);$c.loadFromStorage();I0.config.errorHandler=(t,a,e)=>{console.error("[Vue Error]",t,e),$c.logError("vue-global",t)};I0.mount("#app");function Lc(){try{Vc({icons:VN})}catch(t){console.error("[Lucide] createIcons failed:",t)}}Lc();let e0=null;const $N=new MutationObserver(()=>{e0&&clearTimeout(e0),e0=setTimeout(Lc,30)});$N.observe(document.getElementById("app"),{childList:!0,subtree:!0});
