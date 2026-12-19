(function(){const d=document.createElement("link").relList;if(d&&d.supports&&d.supports("modulepreload"))return;for(const S of document.querySelectorAll('link[rel="modulepreload"]'))o(S);new MutationObserver(S=>{for(const x of S)if(x.type==="childList")for(const R of x.addedNodes)R.tagName==="LINK"&&R.rel==="modulepreload"&&o(R)}).observe(document,{childList:!0,subtree:!0});function h(S){const x={};return S.integrity&&(x.integrity=S.integrity),S.referrerPolicy&&(x.referrerPolicy=S.referrerPolicy),S.crossOrigin==="use-credentials"?x.credentials="include":S.crossOrigin==="anonymous"?x.credentials="omit":x.credentials="same-origin",x}function o(S){if(S.ep)return;S.ep=!0;const x=h(S);fetch(S.href,x)}})();var ao={exports:{}},qs={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var im;function $y(){if(im)return qs;im=1;var i=Symbol.for("react.transitional.element"),d=Symbol.for("react.fragment");function h(o,S,x){var R=null;if(x!==void 0&&(R=""+x),S.key!==void 0&&(R=""+S.key),"key"in S){x={};for(var M in S)M!=="key"&&(x[M]=S[M])}else x=S;return S=x.ref,{$$typeof:i,type:o,key:R,ref:S!==void 0?S:null,props:x}}return qs.Fragment=d,qs.jsx=h,qs.jsxs=h,qs}var cm;function Yy(){return cm||(cm=1,ao.exports=$y()),ao.exports}var u=Yy(),so={exports:{}},Se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rm;function Gy(){if(rm)return Se;rm=1;var i=Symbol.for("react.transitional.element"),d=Symbol.for("react.portal"),h=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),x=Symbol.for("react.consumer"),R=Symbol.for("react.context"),M=Symbol.for("react.forward_ref"),N=Symbol.for("react.suspense"),D=Symbol.for("react.memo"),z=Symbol.for("react.lazy"),b=Symbol.for("react.activity"),U=Symbol.for("react.view_transition"),J=Symbol.iterator;function ue(f){return f===null||typeof f!="object"?null:(f=J&&f[J]||f["@@iterator"],typeof f=="function"?f:null)}var te={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},re=Object.assign,je={};function Te(f,B,Y){this.props=f,this.context=B,this.refs=je,this.updater=Y||te}Te.prototype.isReactComponent={},Te.prototype.setState=function(f,B){if(typeof f!="object"&&typeof f!="function"&&f!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,f,B,"setState")},Te.prototype.forceUpdate=function(f){this.updater.enqueueForceUpdate(this,f,"forceUpdate")};function P(){}P.prototype=Te.prototype;function $(f,B,Y){this.props=f,this.context=B,this.refs=je,this.updater=Y||te}var C=$.prototype=new P;C.constructor=$,re(C,Te.prototype),C.isPureReactComponent=!0;var Q=Array.isArray;function q(){}var L={H:null,A:null,T:null,S:null},fe=Object.prototype.hasOwnProperty;function ve(f,B,Y){var K=Y.ref;return{$$typeof:i,type:f,key:B,ref:K!==void 0?K:null,props:Y}}function he(f,B){return ve(f.type,B,f.props)}function xe(f){return typeof f=="object"&&f!==null&&f.$$typeof===i}function Je(f){var B={"=":"=0",":":"=2"};return"$"+f.replace(/[=:]/g,function(Y){return B[Y]})}var Be=/\/+/g;function W(f,B){return typeof f=="object"&&f!==null&&f.key!=null?Je(""+f.key):B.toString(36)}function j(f){switch(f.status){case"fulfilled":return f.value;case"rejected":throw f.reason;default:switch(typeof f.status=="string"?f.then(q,q):(f.status="pending",f.then(function(B){f.status==="pending"&&(f.status="fulfilled",f.value=B)},function(B){f.status==="pending"&&(f.status="rejected",f.reason=B)})),f.status){case"fulfilled":return f.value;case"rejected":throw f.reason}}throw f}function T(f,B,Y,K,le){var ce=typeof f;(ce==="undefined"||ce==="boolean")&&(f=null);var me=!1;if(f===null)me=!0;else switch(ce){case"bigint":case"string":case"number":me=!0;break;case"object":switch(f.$$typeof){case i:case d:me=!0;break;case z:return me=f._init,T(me(f._payload),B,Y,K,le)}}if(me)return le=le(f),me=K===""?"."+W(f,0):K,Q(le)?(Y="",me!=null&&(Y=me.replace(Be,"$&/")+"/"),T(le,B,Y,"",function(be){return be})):le!=null&&(xe(le)&&(le=he(le,Y+(le.key==null||f&&f.key===le.key?"":(""+le.key).replace(Be,"$&/")+"/")+me)),B.push(le)),1;me=0;var I=K===""?".":K+":";if(Q(f))for(var se=0;se<f.length;se++)K=f[se],ce=I+W(K,se),me+=T(K,B,Y,ce,le);else if(se=ue(f),typeof se=="function")for(f=se.call(f),se=0;!(K=f.next()).done;)K=K.value,ce=I+W(K,se++),me+=T(K,B,Y,ce,le);else if(ce==="object"){if(typeof f.then=="function")return T(j(f),B,Y,K,le);throw B=String(f),Error("Objects are not valid as a React child (found: "+(B==="[object Object]"?"object with keys {"+Object.keys(f).join(", ")+"}":B)+"). If you meant to render a collection of children, use an array instead.")}return me}function V(f,B,Y){if(f==null)return f;var K=[],le=0;return T(f,K,"","",function(ce){return B.call(Y,ce,le++)}),K}function ie(f){if(f._status===-1){var B=f._result,Y=B();Y.then(function(K){(f._status===0||f._status===-1)&&(f._status=1,f._result=K,Y.status===void 0&&(Y.status="fulfilled",Y.value=K))},function(K){(f._status===0||f._status===-1)&&(f._status=2,f._result=K,Y.status===void 0&&(Y.status="rejected",Y.reason=K))}),f._status===-1&&(f._status=0,f._result=Y)}if(f._status===1)return f._result.default;throw f._result}var ge=typeof reportError=="function"?reportError:function(f){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var B=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof f=="object"&&f!==null&&typeof f.message=="string"?String(f.message):String(f),error:f});if(!window.dispatchEvent(B))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",f);return}console.error(f)};function Ge(f){var B=L.T,Y={};Y.types=B!==null?B.types:null,L.T=Y;try{var K=f(),le=L.S;le!==null&&le(Y,K),typeof K=="object"&&K!==null&&typeof K.then=="function"&&K.then(q,ge)}catch(ce){ge(ce)}finally{B!==null&&Y.types!==null&&(B.types=Y.types),L.T=B}}function H(f){var B=L.T;if(B!==null){var Y=B.types;Y===null?B.types=[f]:Y.indexOf(f)===-1&&Y.push(f)}else Ge(H.bind(null,f))}var A={map:V,forEach:function(f,B,Y){V(f,function(){B.apply(this,arguments)},Y)},count:function(f){var B=0;return V(f,function(){B++}),B},toArray:function(f){return V(f,function(B){return B})||[]},only:function(f){if(!xe(f))throw Error("React.Children.only expected to receive a single React element child.");return f}};return Se.Activity=b,Se.Children=A,Se.Component=Te,Se.Fragment=h,Se.Profiler=S,Se.PureComponent=$,Se.StrictMode=o,Se.Suspense=N,Se.ViewTransition=U,Se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=L,Se.__COMPILER_RUNTIME={__proto__:null,c:function(f){return L.H.useMemoCache(f)}},Se.addTransitionType=H,Se.cache=function(f){return function(){return f.apply(null,arguments)}},Se.cacheSignal=function(){return null},Se.cloneElement=function(f,B,Y){if(f==null)throw Error("The argument must be a React element, but you passed "+f+".");var K=re({},f.props),le=f.key;if(B!=null)for(ce in B.key!==void 0&&(le=""+B.key),B)!fe.call(B,ce)||ce==="key"||ce==="__self"||ce==="__source"||ce==="ref"&&B.ref===void 0||(K[ce]=B[ce]);var ce=arguments.length-2;if(ce===1)K.children=Y;else if(1<ce){for(var me=Array(ce),I=0;I<ce;I++)me[I]=arguments[I+2];K.children=me}return ve(f.type,le,K)},Se.createContext=function(f){return f={$$typeof:R,_currentValue:f,_currentValue2:f,_threadCount:0,Provider:null,Consumer:null},f.Provider=f,f.Consumer={$$typeof:x,_context:f},f},Se.createElement=function(f,B,Y){var K,le={},ce=null;if(B!=null)for(K in B.key!==void 0&&(ce=""+B.key),B)fe.call(B,K)&&K!=="key"&&K!=="__self"&&K!=="__source"&&(le[K]=B[K]);var me=arguments.length-2;if(me===1)le.children=Y;else if(1<me){for(var I=Array(me),se=0;se<me;se++)I[se]=arguments[se+2];le.children=I}if(f&&f.defaultProps)for(K in me=f.defaultProps,me)le[K]===void 0&&(le[K]=me[K]);return ve(f,ce,le)},Se.createRef=function(){return{current:null}},Se.forwardRef=function(f){return{$$typeof:M,render:f}},Se.isValidElement=xe,Se.lazy=function(f){return{$$typeof:z,_payload:{_status:-1,_result:f},_init:ie}},Se.memo=function(f,B){return{$$typeof:D,type:f,compare:B===void 0?null:B}},Se.startTransition=Ge,Se.unstable_useCacheRefresh=function(){return L.H.useCacheRefresh()},Se.use=function(f){return L.H.use(f)},Se.useActionState=function(f,B,Y){return L.H.useActionState(f,B,Y)},Se.useCallback=function(f,B){return L.H.useCallback(f,B)},Se.useContext=function(f){return L.H.useContext(f)},Se.useDebugValue=function(){},Se.useDeferredValue=function(f,B){return L.H.useDeferredValue(f,B)},Se.useEffect=function(f,B){return L.H.useEffect(f,B)},Se.useEffectEvent=function(f){return L.H.useEffectEvent(f)},Se.useId=function(){return L.H.useId()},Se.useImperativeHandle=function(f,B,Y){return L.H.useImperativeHandle(f,B,Y)},Se.useInsertionEffect=function(f,B){return L.H.useInsertionEffect(f,B)},Se.useLayoutEffect=function(f,B){return L.H.useLayoutEffect(f,B)},Se.useMemo=function(f,B){return L.H.useMemo(f,B)},Se.useOptimistic=function(f,B){return L.H.useOptimistic(f,B)},Se.useReducer=function(f,B,Y){return L.H.useReducer(f,B,Y)},Se.useRef=function(f){return L.H.useRef(f)},Se.useState=function(f){return L.H.useState(f)},Se.useSyncExternalStore=function(f,B,Y){return L.H.useSyncExternalStore(f,B,Y)},Se.useTransition=function(){return L.H.useTransition()},Se.version="19.3.1",Se}var om;function To(){return om||(om=1,so.exports=Gy()),so.exports}var F=To(),uo={exports:{}},Ls={},io={exports:{}},co={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dm;function Xy(){return dm||(dm=1,(function(i){function d(j,T){var V=j.length;j.push(T);e:for(;0<V;){var ie=V-1>>>1,ge=j[ie];if(0<S(ge,T))j[ie]=T,j[V]=ge,V=ie;else break e}}function h(j){return j.length===0?null:j[0]}function o(j){if(j.length===0)return null;var T=j[0],V=j.pop();if(V!==T){j[0]=V;e:for(var ie=0,ge=j.length,Ge=ge>>>1;ie<Ge;){var H=2*(ie+1)-1,A=j[H],f=H+1,B=j[f];if(0>S(A,V))f<ge&&0>S(B,A)?(j[ie]=B,j[f]=V,ie=f):(j[ie]=A,j[H]=V,ie=H);else if(f<ge&&0>S(B,V))j[ie]=B,j[f]=V,ie=f;else break e}}return T}function S(j,T){var V=j.sortIndex-T.sortIndex;return V!==0?V:j.id-T.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var x=performance;i.unstable_now=function(){return x.now()}}else{var R=Date,M=R.now();i.unstable_now=function(){return R.now()-M}}var N=[],D=[],z=1,b=null,U=3,J=!1,ue=!1,te=!1,re=!1,je=typeof setTimeout=="function"?setTimeout:null,Te=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function $(j){for(var T=h(D);T!==null;){if(T.callback===null)o(D);else if(T.startTime<=j)o(D),T.sortIndex=T.expirationTime,d(N,T);else break;T=h(D)}}function C(j){if(te=!1,$(j),!ue)if(h(N)!==null)ue=!0,Q||(Q=!0,xe());else{var T=h(D);T!==null&&W(C,T.startTime-j)}}var Q=!1,q=-1,L=5,fe=-1;function ve(){return re?!0:!(i.unstable_now()-fe<L)}function he(){if(re=!1,Q){var j=i.unstable_now();fe=j;var T=!0;try{e:{ue=!1,te&&(te=!1,Te(q),q=-1),J=!0;var V=U;try{t:{for($(j),b=h(N);b!==null&&!(b.expirationTime>j&&ve());){var ie=b.callback;if(typeof ie=="function"){b.callback=null,U=b.priorityLevel;var ge=ie(b.expirationTime<=j);if(j=i.unstable_now(),typeof ge=="function"){b.callback=ge,$(j),T=!0;break t}b===h(N)&&o(N),$(j)}else o(N);b=h(N)}if(b!==null)T=!0;else{var Ge=h(D);Ge!==null&&W(C,Ge.startTime-j),T=!1}}break e}finally{b=null,U=V,J=!1}T=void 0}}finally{T?xe():Q=!1}}}var xe;if(typeof P=="function")xe=function(){P(he)};else if(typeof MessageChannel<"u"){var Je=new MessageChannel,Be=Je.port2;Je.port1.onmessage=he,xe=function(){Be.postMessage(null)}}else xe=function(){je(he,0)};function W(j,T){q=je(function(){j(i.unstable_now())},T)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(j){j.callback=null},i.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<j?Math.floor(1e3/j):5},i.unstable_getCurrentPriorityLevel=function(){return U},i.unstable_next=function(j){switch(U){case 1:case 2:case 3:var T=3;break;default:T=U}var V=U;U=T;try{return j()}finally{U=V}},i.unstable_requestPaint=function(){re=!0},i.unstable_runWithPriority=function(j,T){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var V=U;U=j;try{return T()}finally{U=V}},i.unstable_scheduleCallback=function(j,T,V){var ie=i.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?ie+V:ie):V=ie,j){case 1:var ge=-1;break;case 2:ge=250;break;case 5:ge=1073741823;break;case 4:ge=1e4;break;default:ge=5e3}return ge=V+ge,j={id:z++,callback:T,priorityLevel:j,startTime:V,expirationTime:ge,sortIndex:-1},V>ie?(j.sortIndex=V,d(D,j),h(N)===null&&j===h(D)&&(te?(Te(q),q=-1):te=!0,W(C,V-ie))):(j.sortIndex=ge,d(N,j),ue||J||(ue=!0,Q||(Q=!0,xe()))),j},i.unstable_shouldYield=ve,i.unstable_wrapCallback=function(j){var T=U;return function(){var V=U;U=T;try{return j.apply(this,arguments)}finally{U=V}}}})(co)),co}var fm;function Qy(){return fm||(fm=1,io.exports=Xy()),io.exports}var ro={exports:{}},wt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hm;function Zy(){if(hm)return wt;hm=1;var i=To();function d(z){var b="https://react.dev/errors/"+z;if(1<arguments.length){b+="?args[]="+encodeURIComponent(arguments[1]);for(var U=2;U<arguments.length;U++)b+="&args[]="+encodeURIComponent(arguments[U])}return"Minified React error #"+z+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(){}var o={d:{f:h,r:function(){throw Error(d(522))},D:h,C:h,L:h,m:h,X:h,S:h,M:h},p:0,findDOMNode:null},S=Symbol.for("react.portal"),x=Symbol.for("react.recoverable"),R=Symbol.for("react.optimistic_key");function M(z,b,U){var J=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:S,key:J==null?null:J===R?R:""+J,children:z,containerInfo:b,implementation:U}}var N=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function D(z,b){if(z==="font")return"";if(typeof b=="string")return b==="use-credentials"?b:""}return wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,wt.browser=function(z){return{$$typeof:x,_reason:z}},wt.createPortal=function(z,b){var U=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!b||b.nodeType!==1&&b.nodeType!==9&&b.nodeType!==11)throw Error(d(299));return M(z,b,null,U)},wt.flushSync=function(z){var b=N.T,U=o.p;try{if(N.T=null,o.p=2,z)return z()}finally{N.T=b,o.p=U,o.d.f()}},wt.preconnect=function(z,b){typeof z=="string"&&(b?(b=b.crossOrigin,b=typeof b=="string"?b==="use-credentials"?b:"":void 0):b=null,o.d.C(z,b))},wt.prefetchDNS=function(z){typeof z=="string"&&o.d.D(z)},wt.preinit=function(z,b){if(typeof z=="string"&&b&&typeof b.as=="string"){var U=b.as,J=D(U,b.crossOrigin),ue=typeof b.integrity=="string"?b.integrity:void 0,te=typeof b.fetchPriority=="string"?b.fetchPriority:void 0;U==="style"?o.d.S(z,typeof b.precedence=="string"?b.precedence:void 0,{crossOrigin:J,integrity:ue,fetchPriority:te}):U==="script"&&o.d.X(z,{crossOrigin:J,integrity:ue,fetchPriority:te,nonce:typeof b.nonce=="string"?b.nonce:void 0})}},wt.preinitModule=function(z,b){if(typeof z=="string")if(typeof b=="object"&&b!==null){if(b.as==null||b.as==="script"){var U=D(b.as,b.crossOrigin);o.d.M(z,{crossOrigin:U,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0})}}else b==null&&o.d.M(z)},wt.preload=function(z,b){if(typeof z=="string"&&typeof b=="object"&&b!==null&&typeof b.as=="string"){var U=b.as,J=D(U,b.crossOrigin);o.d.L(z,U,{crossOrigin:J,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,type:typeof b.type=="string"?b.type:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0,referrerPolicy:typeof b.referrerPolicy=="string"?b.referrerPolicy:void 0,imageSrcSet:typeof b.imageSrcSet=="string"?b.imageSrcSet:void 0,imageSizes:typeof b.imageSizes=="string"?b.imageSizes:void 0,media:typeof b.media=="string"?b.media:void 0})}},wt.preloadModule=function(z,b){if(typeof z=="string")if(b){var U=D(b.as,b.crossOrigin);o.d.m(z,{as:typeof b.as=="string"&&b.as!=="script"?b.as:void 0,crossOrigin:U,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0})}else o.d.m(z)},wt.requestFormReset=function(z){o.d.r(z)},wt.unstable_batchedUpdates=function(z,b){return z(b)},wt.useFormState=function(z,b,U){return N.H.useFormState(z,b,U)},wt.useFormStatus=function(){return N.H.useHostTransitionStatus()},wt.version="19.3.1",wt}var mm;function Jy(){if(mm)return ro.exports;mm=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(d){console.error(d)}}return i(),ro.exports=Zy(),ro.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pm;function Ky(){if(pm)return Ls;pm=1;var i=Qy(),d=To(),h=Jy();function o(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function S(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function x(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function R(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function M(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function N(e){if(x(e)!==e)throw Error(o(188))}function D(e){var t=e.alternate;if(!t){if(t=x(e),t===null)throw Error(o(188));return t!==e?null:e}for(var n=e,l=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(l=a.return,l!==null){n=l;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return N(a),e;if(s===l)return N(a),t;s=s.sibling}throw Error(o(188))}if(n.return!==l.return)n=a,l=s;else{for(var c=!1,r=a.child;r;){if(r===n){c=!0,n=a,l=s;break}if(r===l){c=!0,l=a,n=s;break}r=r.sibling}if(!c){for(r=s.child;r;){if(r===n){c=!0,n=s,l=a;break}if(r===l){c=!0,l=s,n=a;break}r=r.sibling}if(!c)throw Error(o(189))}}if(n.alternate!==l)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:t}function z(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=z(e),t!==null)return t;e=e.sibling}return null}function b(e,t,n,l,a,s){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,l,a,s)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&b(e.child,t,n,l,a,s))return!0;e=e.sibling}return!1}function U(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function J(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function ue(e){var t=[null,null],n=U(e);return n===null||te(t,e,n.child,{foundSelf:!1}),t}function te(e,t,n,l){for(;n!==null;){if(n===t)l.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(l.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&te(e,t,n.child,l))return!0;n=n.sibling}return!1}function re(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(o(559))}}var je=null,Te=null;function P(e,t,n){return e===n?!0:e===t?(je=e,!0):!1}function $(e,t,n){return e===n?(Te=e,!1):e===t?(Te!==null&&(je=e),!0):!1}function C(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Q(e,t,n){for(var l=0,a=e;a;a=n(a))l++;a=0;for(var s=t;s;s=n(s))a++;for(;0<l-a;)e=n(e),l--;for(;0<a-l;)t=n(t),a--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var q=Object.assign,L=Symbol.for("react.element"),fe=Symbol.for("react.transitional.element"),ve=Symbol.for("react.portal"),he=Symbol.for("react.fragment"),xe=Symbol.for("react.strict_mode"),Je=Symbol.for("react.profiler"),Be=Symbol.for("react.consumer"),W=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),T=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),ie=Symbol.for("react.memo"),ge=Symbol.for("react.lazy"),Ge=Symbol.for("react.activity"),H=Symbol.for("react.legacy_hidden"),A=Symbol.for("react.memo_cache_sentinel"),f=Symbol.for("react.view_transition"),B=Symbol.for("react.recoverable"),Y=Symbol.iterator;function K(e){return e===null||typeof e!="object"?null:(e=Y&&e[Y]||e["@@iterator"],typeof e=="function"?e:null)}var le=Symbol.for("react.client.reference");function ce(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===le?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case he:return"Fragment";case Je:return"Profiler";case xe:return"StrictMode";case T:return"Suspense";case V:return"SuspenseList";case Ge:return"Activity";case f:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ve:return"Portal";case W:return e.displayName||"Context";case Be:return(e._context.displayName||"Context")+".Consumer";case j:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ie:return t=e.displayName||null,t!==null?t:ce(e.type)||"Memo";case ge:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}var me=Array.isArray,I=d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se=h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,be={pending:!1,data:null,method:null,action:null},_e=[],oe=-1;function Ne(e){return{current:e}}function Ce(e){0>oe||(e.current=_e[oe],_e[oe]=null,oe--)}function ye(e,t){oe++,_e[oe]=e.current,e.current=t}var et=Ne(null),tt=Ne(null),Et=Ne(null),kn=Ne(null);function G(e,t){switch(ye(Et,t),ye(tt,e),ye(et,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?bh(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=bh(t),e=yh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ce(et),ye(et,e)}function Xe(){Ce(et),Ce(tt),Ce(Et)}function Ft(e){var t=e.memoizedState;t!==null&&($a._currentValue=t.memoizedState,ye(kn,e)),t=et.current;var n=yh(t,e.type);t!==n&&(ye(tt,e),ye(et,n))}function At(e){tt.current===e&&(Ce(et),Ce(tt)),kn.current===e&&(Ce(kn),$a._currentValue=be)}var X,ae;function we(e){if(X===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);X=t&&t[1]||"",ae=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+X+e+ae}var Pe=!1;function Ut(e,t){if(!e||Pe)return"";Pe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var O=function(){throw Error()};if(Object.defineProperty(O.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(O,[])}catch(Z){var y=Z}Reflect.construct(e,[],O)}else{try{O.call()}catch(Z){y=Z}O=!1;try{var _=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),O=!0,new e}finally{O&&(_!==void 0?Object.defineProperty(e.prototype,"props",_):delete e.prototype.props)}}}else{try{throw Error()}catch(Z){y=Z}(O=e())&&typeof O.catch=="function"&&O.catch(function(){})}}catch(Z){if(Z&&y&&typeof Z.stack=="string")return[Z.stack,y.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=l.DetermineComponentFrameRoot(),c=s[0],r=s[1];if(c&&r){var m=c.split(`
`),g=r.split(`
`);for(a=l=0;l<m.length&&!m[l].includes("DetermineComponentFrameRoot");)l++;for(;a<g.length&&!g[a].includes("DetermineComponentFrameRoot");)a++;if(l===m.length||a===g.length)for(l=m.length-1,a=g.length-1;1<=l&&0<=a&&m[l]!==g[a];)a--;for(;1<=l&&0<=a;l--,a--)if(m[l]!==g[a]){if(l!==1||a!==1)do if(l--,a--,0>a||m[l]!==g[a]){var E=`
`+m[l].replace(" at new "," at ");return e.displayName&&E.includes("<anonymous>")&&(E=E.replace("<anonymous>",e.displayName)),E}while(1<=l&&0<=a);break}}}finally{Pe=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?we(n):""}function ea(e,t){switch(e.tag){case 26:case 27:case 5:return we(e.type);case 16:return we("Lazy");case 13:return e.child!==t&&t!==null?we("Suspense Fallback"):we("Suspense");case 19:return we("SuspenseList");case 0:case 15:return Ut(e.type,!1);case 11:return Ut(e.type.render,!1);case 1:return Ut(e.type,!0);case 31:return we("Activity");case 30:return we("ViewTransition");default:return""}}function In(e){try{var t="",n=null;do t+=ea(e,n),n=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var ta=Object.prototype.hasOwnProperty,Pt=i.unstable_scheduleCallback,Ti=i.unstable_cancelCallback,Zm=i.unstable_shouldYield,Jm=i.unstable_requestPaint,qt=i.unstable_now,Km=i.unstable_getCurrentPriorityLevel,Uo=i.unstable_ImmediatePriority,qo=i.unstable_UserBlockingPriority,Js=i.unstable_NormalPriority,Im=i.unstable_LowPriority,Lo=i.unstable_IdlePriority,Fm=i.log,Pm=i.unstable_setDisableYieldValue,Qa=null,Lt=null;function Fn(e){if(typeof Fm=="function"&&Pm(e),Lt&&typeof Lt.setStrictMode=="function")try{Lt.setStrictMode(Qa,e)}catch{}}var Vt=Math.clz32?Math.clz32:tp,Wm=Math.log,ep=Math.LN2;function tp(e){return e>>>=0,e===0?32:31-(Wm(e)/ep|0)|0}var Ks=256,Is=262144,Fs=4194304;function Al(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ps(e,t,n){var l=e.pendingLanes;if(l===0)return 0;var a=0,s=e.suspendedLanes,c=e.pingedLanes;e=e.warmLanes;var r=l&134217727;return r!==0?(l=r&~s,l!==0?a=Al(l):(c&=r,c!==0?a=Al(c):n||(n=r&~e,n!==0&&(a=Al(n))))):(r=l&~s,r!==0?a=Al(r):c!==0?a=Al(c):n||(n=l&~e,n!==0&&(a=Al(n)))),a===0?0:t!==0&&t!==a&&(t&s)===0&&(s=a&-a,n=t&-t,s>=n||s===32&&(n&4194048)!==0)?t:a}function Za(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Vo(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-Vt(n),a=1<<l;t|=e[l],n&=~a}return t}function np(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $o(){var e=Fs;return Fs<<=1,(Fs&62914560)===0&&(Fs=4194304),e}function Bi(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ja(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function lp(e,t,n,l,a,s){var c=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var r=e.entanglements,m=e.expirationTimes,g=e.hiddenUpdates;for(n=c&~n;0<n;){var E=31-Vt(n),O=1<<E;r[E]=0,m[E]=-1;var y=g[E];if(y!==null)for(g[E]=null,E=0;E<y.length;E++){var _=y[E];_!==null&&(_.lane&=-536870913)}n&=~O}l!==0&&Yo(e,l,0),s!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=s&~(c&~t))}function Yo(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-Vt(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|n&261930}function Go(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var l=31-Vt(n),a=1<<l;a&t|e[l]&t&&(e[l]|=t),n&=~a}}function Xo(e,t){var n=t&-t;return n=(n&42)!==0?1:ki(n),(n&(e.suspendedLanes|t))!==0?0:n}function ki(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Oi(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Qo(){var e=se.p;return e!==0?e:(e=window.event,e===void 0?32:em(e.type))}function Zo(e,t){var n=se.p;try{return se.p=e,t()}finally{se.p=n}}var On=Math.random().toString(36).slice(2),yt="__reactFiber$"+On,Bt="__reactProps$"+On,na="__reactContainer$"+On,Jo="__reactEvents$"+On,ap="__reactListeners$"+On,sp="__reactHandles$"+On,Ko="__reactResources$"+On,Ka="__reactMarker$"+On,Ws="__reactLoad$"+On;function eu(e){delete e[yt],delete e[Bt],delete e[ap],delete e[sp]}function Cl(e){var t;if(t=e[yt])return t;for(var n=e.parentNode;n;){if(t=n[na]||n[yt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Rh(e);e!==null;){if(n=e[yt])return n;e=Rh(e)}return t}e=n,n=e.parentNode}return null}function la(e){if(e=e[yt]||e[na]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ia(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(o(33))}function aa(e){var t=e[Ko];return t||(t=e[Ko]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ht(e){e[Ka]=!0}function Io(e){e[Ws]=void 0}var Fo=new Set,Po={};function Ml(e,t){sa(e,t),sa(e+"Capture",t)}function sa(e,t){for(Po[e]=t,e=0;e<t.length;e++)Fo.add(t[e])}var up=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Wo={},ed={};function ip(e){return ta.call(ed,e)?!0:ta.call(Wo,e)?!1:up.test(e)?ed[e]=!0:(Wo[e]=!0,!1)}var He=!1;function td(){var e=He;return He=!1,e}function tu(e,t,n){if(ip(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function nu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Rn(e,t,n,l){if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,l)}}function $t(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function nd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function cp(e,t,n){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var a=l.get,s=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(c){n=""+c,s.call(this,c)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(c){n=""+c},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ri(e){if(!e._valueTracker){var t=nd(e)?"checked":"value";e._valueTracker=cp(e,t,""+e[t])}}function ld(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),l="";return e&&(l=nd(e)?e.checked?"true":"false":e.value),e=l,e!==n?(t.setValue(e),!0):!1}var rp=/[\n"\\]/g;function Wt(e){return e.replace(rp,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function zi(e,t,n,l,a,s,c,r){e.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.type=c:e.removeAttribute("type"),t!=null?c==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+$t(t)):e.value!==""+$t(t)&&(e.value=""+$t(t)):c!=="submit"&&c!=="reset"||e.removeAttribute("value"),t!=null?c==="number"&&e.value==t?Di(e,$t(e.value)):Di(e,$t(t)):n!=null?Di(e,$t(n)):l!=null&&e.removeAttribute("value"),a==null&&s!=null&&(e.defaultChecked=!!s),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.name=""+$t(r):e.removeAttribute("name")}function ad(e,t,n,l,a,s,c,r){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),t!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||t!=null)){Ri(e);return}n=n!=null?""+$t(n):"",t=t!=null?""+$t(t):n,r||t===e.value||(e.value=t),e.defaultValue=t}l=l??a,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=r?e.checked:!!l,e.defaultChecked=!!l,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.name=c),Ri(e)}function Di(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function ua(e,t,n,l){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&l&&(e[n].defaultSelected=!0)}else{for(n=""+$t(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,l&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function sd(e,t,n){if(t!=null&&(t=""+$t(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+$t(n):""}function ud(e,t,n,l){if(t==null){if(l!=null){if(n!=null)throw Error(o(92));if(me(l)){if(1<l.length)throw Error(o(93));l=l[0]}n=l}n==null&&(n=""),t=n}n=$t(t),e.defaultValue=n,l=e.textContent,l===n&&l!==""&&l!==null&&(e.value=l),Ri(e)}function ia(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var op=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function id(e,t,n){var l=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,n):typeof n!="number"||n===0||op.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function cd(e,t,n){if(t!=null&&typeof t!="object")throw Error(o(62));if(e=e.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",He=!0);for(var a in t)l=t[a],t.hasOwnProperty(a)&&n[a]!==l&&(id(e,a,l),He=!0)}else for(var s in t)t.hasOwnProperty(s)&&id(e,s,t[s])}function Hi(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var dp=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),fp=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function lu(e){return fp.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Sn(){}var Ui=null;function qi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ca=null,ra=null;function rd(e){var t=la(e);if(t&&(e=t.stateNode)){var n=e[Bt]||null;e:switch(e=t.stateNode,t.type){case"input":if(zi(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Wt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var l=n[t];if(l!==e&&l.form===e.form){var a=l[Bt]||null;if(!a)throw Error(o(90));zi(l,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)l=n[t],l.form===e.form&&ld(l)}break e;case"textarea":sd(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&ua(e,!!n.multiple,t,!1)}}}var Li=!1;function od(e,t,n){if(Li)return e(t,n);Li=!0;try{var l=e(t);return l}finally{if(Li=!1,(ca!==null||ra!==null)&&(li(),ca&&(t=ca,e=ra,ra=ca=null,rd(t),e)))for(t=0;t<e.length;t++)rd(e[t])}}function Fa(e,t){var n=e.stateNode;if(n===null)return null;var l=n[Bt]||null;if(l===null)return null;n=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(o(231,t,typeof n));return n}var zn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vi=!1;if(zn)try{var Pa={};Object.defineProperty(Pa,"passive",{get:function(){Vi=!0}}),window.addEventListener("test",Pa,Pa),window.removeEventListener("test",Pa,Pa)}catch{Vi=!1}var Pn=null,$i=null,au=null;function dd(){if(au)return au;var e,t=$i,n=t.length,l,a="value"in Pn?Pn.value:Pn.textContent,s=a.length;for(e=0;e<n&&t[e]===a[e];e++);var c=n-e;for(l=1;l<=c&&t[n-l]===a[s-l];l++);return au=a.slice(e,1<l?1-l:void 0)}function su(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function uu(){return!0}function fd(){return!1}function Ct(e){function t(n,l,a,s,c){this._reactName=n,this._targetInst=a,this.type=l,this.nativeEvent=s,this.target=c,this.currentTarget=null;for(var r in e)e.hasOwnProperty(r)&&(n=e[r],this[r]=n?n(s):s[r]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?uu:fd,this.isPropagationStopped=fd,this}return q(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=uu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=uu)},persist:function(){},isPersistent:uu}),t}var Wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},iu=Ct(Wn),Wa=q({},Wn,{view:0,detail:0}),hp=Ct(Wa),Yi,Gi,es,cu=q({},Wa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==es&&(es&&e.type==="mousemove"?(Yi=e.screenX-es.screenX,Gi=e.screenY-es.screenY):Gi=Yi=0,es=e),Yi)},movementY:function(e){return"movementY"in e?e.movementY:Gi}}),hd=Ct(cu),mp=q({},cu,{dataTransfer:0}),pp=Ct(mp),bp=q({},Wa,{relatedTarget:0}),Xi=Ct(bp),yp=q({},Wn,{animationName:0,elapsedTime:0,pseudoElement:0}),vp=Ct(yp),gp=q({},Wn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Sp=Ct(gp),xp=q({},Wn,{data:0}),md=Ct(xp),Np={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_p={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ep(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=_p[e])?!!t[e]:!1}function Qi(){return Ep}var Ap=q({},Wa,{key:function(e){if(e.key){var t=Np[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=su(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?wp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qi,charCode:function(e){return e.type==="keypress"?su(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?su(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Cp=Ct(Ap),Mp=q({},cu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pd=Ct(Mp),jp=q({},Wn,{submitter:0}),Tp=Ct(jp),Bp=q({},Wa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qi}),kp=Ct(Bp),Op=q({},Wn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Rp=Ct(Op),zp=q({},cu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Dp=Ct(zp),Hp=q({},Wn,{newState:0,oldState:0,source:0}),Up=Ct(Hp),qp=[9,13,27,32],Zi=zn&&"CompositionEvent"in window,ts=null;zn&&"documentMode"in document&&(ts=document.documentMode);var Lp=zn&&"TextEvent"in window&&!ts,bd=zn&&(!Zi||ts&&8<ts&&11>=ts),yd=" ",vd=!1;function gd(e,t){switch(e){case"keyup":return qp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var oa=!1;function Vp(e,t){switch(e){case"compositionend":return Sd(t);case"keypress":return t.which!==32?null:(vd=!0,yd);case"textInput":return e=t.data,e===yd&&vd?null:e;default:return null}}function $p(e,t){if(oa)return e==="compositionend"||!Zi&&gd(e,t)?(e=dd(),au=$i=Pn=null,oa=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return bd&&t.locale!=="ko"?null:t.data;default:return null}}var Yp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Yp[e.type]:t==="textarea"}function Nd(e,t,n,l){ca?ra?ra.push(l):ra=[l]:ca=l,t=ri(t,"onChange"),0<t.length&&(n=new iu("onChange","change",null,n,l),e.push({event:n,listeners:t}))}var ns=null,ls=null;function Gp(e){oh(e,0)}function ru(e){var t=Ia(e);if(ld(t))return e}function wd(e,t){if(e==="change")return t}var _d=!1;if(zn){var Ji;if(zn){var Ki="oninput"in document;if(!Ki){var Ed=document.createElement("div");Ed.setAttribute("oninput","return;"),Ki=typeof Ed.oninput=="function"}Ji=Ki}else Ji=!1;_d=Ji&&(!document.documentMode||9<document.documentMode)}function Ad(){ns&&(ns.detachEvent("onpropertychange",Cd),ls=ns=null)}function Cd(e){if(e.propertyName==="value"&&ru(ls)){var t=[];Nd(t,ls,e,qi(e)),od(Gp,t)}}function Xp(e,t,n){e==="focusin"?(Ad(),ns=t,ls=n,ns.attachEvent("onpropertychange",Cd)):e==="focusout"&&Ad()}function Qp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ru(ls)}function Zp(e,t){if(e==="click")return ru(t)}function Jp(e,t){if(e==="input"||e==="change")return ru(t)}function Kp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Yt=typeof Object.is=="function"?Object.is:Kp;function as(e,t){if(Yt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),l=Object.keys(t);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var a=n[l];if(!ta.call(t,a)||!Yt(e[a],t[a]))return!1}return!0}function Ii(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Md(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function jd(e,t){var n=Md(e);e=0;for(var l;n;){if(n.nodeType===3){if(l=e+n.textContent.length,e<=t&&l>=t)return{node:n,offset:t-e};e=l}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Md(n)}}function Td(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Td(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Bd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ii(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ii(e.document)}return t}function Fi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Ip=zn&&"documentMode"in document&&11>=document.documentMode,da=null,Pi=null,ss=null,Wi=!1;function kd(e,t,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Wi||da==null||da!==Ii(l)||(l=da,"selectionStart"in l&&Fi(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),ss&&as(ss,l)||(ss=l,l=ri(Pi,"onSelect"),0<l.length&&(t=new iu("onSelect","select",null,t,n),e.push({event:t,listeners:l}),t.target=da)))}function jl(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var fa={animationend:jl("Animation","AnimationEnd"),animationiteration:jl("Animation","AnimationIteration"),animationstart:jl("Animation","AnimationStart"),transitionrun:jl("Transition","TransitionRun"),transitionstart:jl("Transition","TransitionStart"),transitioncancel:jl("Transition","TransitionCancel"),transitionend:jl("Transition","TransitionEnd")},ec={},Od={};zn&&(Od=document.createElement("div").style,"AnimationEvent"in window||(delete fa.animationend.animation,delete fa.animationiteration.animation,delete fa.animationstart.animation),"TransitionEvent"in window||delete fa.transitionend.transition);function Tl(e){if(ec[e])return ec[e];if(!fa[e])return e;var t=fa[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Od)return ec[e]=t[n];return e}var Rd=Tl("animationend"),zd=Tl("animationiteration"),Dd=Tl("animationstart"),Fp=Tl("transitionrun"),Pp=Tl("transitionstart"),Wp=Tl("transitioncancel"),Hd=Tl("transitionend"),Ud=new Map,tc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");tc.push("scrollEnd");function hn(e,t){Ud.set(e,t),Ml(t,[e])}var eb=0;function Dn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=yn.identifierPrefix;var n=eb++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function qd(e){if(e==null||typeof e=="string")return e;var t=null,n=ka;if(n!==null)for(var l=0;l<n.length;l++){var a=e[n[l]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function Hn(e,t){return e=qd(e),t=qd(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var ou=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},en=[],ha=0,nc=0;function du(){for(var e=ha,t=nc=ha=0;t<e;){var n=en[t];en[t++]=null;var l=en[t];en[t++]=null;var a=en[t];en[t++]=null;var s=en[t];if(en[t++]=null,l!==null&&a!==null){var c=l.pending;c===null?a.next=a:(a.next=c.next,c.next=a),l.pending=a}s!==0&&Ld(n,a,s)}}function fu(e,t,n,l){en[ha++]=e,en[ha++]=t,en[ha++]=n,en[ha++]=l,nc|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function lc(e,t,n,l){return fu(e,t,n,l),hu(e)}function Bl(e,t){return fu(e,null,null,t),hu(e)}function Ld(e,t,n){e.lanes|=n;var l=e.alternate;l!==null&&(l.lanes|=n);for(var a=!1,s=e.return;s!==null;)s.childLanes|=n,l=s.alternate,l!==null&&(l.childLanes|=n),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(a=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,a&&t!==null&&(a=31-Vt(n),e=s.hiddenUpdates,l=e[a],l===null?e[a]=[t]:l.push(t),t.lane=n|536870912),s):null}function hu(e){if(50<Cs)throw Cs=0,ni=null,Error(o(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ma={};function tb(e,t,n,l){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kt(e,t,n,l){return new tb(e,t,n,l)}function ac(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Un(e,t){var n=e.alternate;return n===null?(n=kt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Vd(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function mu(e,t,n,l,a,s){var c=0;if(l=e,typeof l=="function")ac(l)&&(c=1);else if(typeof l=="string")c=jy(e,n,et.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Ge:return e=kt(31,n,t,a),e.elementType=Ge,e.lanes=s,e;case he:return kl(n.children,a,s,t);case xe:c=8,a|=24;break;case Je:return e=kt(12,n,t,a|2),e.elementType=Je,e.lanes=s,e;case T:return e=kt(13,n,t,a),e.elementType=T,e.lanes=s,e;case V:return e=kt(19,n,t,a),e.elementType=V,e.lanes=s,e;case H:case f:return e=a|32,e=kt(30,n,t,e),e.elementType=f,e.lanes=s,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case W:c=10;break e;case Be:c=9;break e;case j:c=11;break e;case ie:c=14;break e;case ge:c=16,l=null;break e}c=29,n=Error(o(130,e===null?"null":typeof e,"")),l=null}return t=kt(c,n,t,a),t.elementType=e,t.type=l,t.lanes=s,t}function kl(e,t,n,l){return e=kt(7,e,l,t),e.lanes=n,e}function sc(e,t,n){return e=kt(6,e,null,t),e.lanes=n,e}function $d(e){var t=kt(18,null,null,0);return t.stateNode=e,t}function uc(e,t,n){return t=kt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yd=new WeakMap;function tn(e,t){if(typeof e=="object"&&e!==null){var n=Yd.get(e);return n!==void 0?n:(t={value:e,source:t,stack:In(t)},Yd.set(e,t),t)}return{value:e,source:t,stack:In(t)}}var pa=[],ba=0,pu=null,us=0,nn=[],ln=0,el=null,xn=1,Nn="";function qn(e,t){pa[ba++]=us,pa[ba++]=pu,pu=e,us=t}function Gd(e,t,n){nn[ln++]=xn,nn[ln++]=Nn,nn[ln++]=el,el=e;var l=xn;e=Nn;var a=32-Vt(l)-1;l&=~(1<<a),n+=1;var s=32-Vt(t)+a;if(30<s){var c=a-a%5;s=(l&(1<<c)-1).toString(32),l>>=c,a-=c,xn=1<<32-Vt(t)+a|n<<a|l,Nn=s+e}else xn=1<<s|n<<a|l,Nn=e}function bu(e){e.return!==null&&(qn(e,1),Gd(e,1,0))}function ic(e){for(;e===pu;)pu=pa[--ba],pa[ba]=null,us=pa[--ba],pa[ba]=null;for(;e===el;)el=nn[--ln],nn[ln]=null,Nn=nn[--ln],nn[ln]=null,xn=nn[--ln],nn[ln]=null}function Xd(e,t){nn[ln++]=xn,nn[ln++]=Nn,nn[ln++]=el,xn=t.id,Nn=t.overflow,el=e}var mt=null,Ie=null,Me=!1,tl=null,an=!1,cc=Error(o(519));function nl(e){var t=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw is(tn(t,e)),cc}function Qd(e){var t=e.stateNode,n=e.type,l=e.memoizedProps;switch(t[yt]=e,t[Bt]=l,n){case"dialog":Oe("cancel",t),Oe("close",t);break;case"iframe":case"object":case"embed":Oe("load",t);break;case"video":case"audio":for(n=0;n<js.length;n++)Oe(js[n],t);break;case"source":Oe("error",t);break;case"img":case"image":case"link":Oe("error",t),Oe("load",t);break;case"details":Oe("toggle",t);break;case"input":Oe("invalid",t),ad(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Oe("invalid",t);break;case"textarea":Oe("invalid",t),ud(t,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||l.suppressHydrationWarning===!0||mh(t.textContent,n)?(l.popover!=null&&(Oe("beforetoggle",t),Oe("toggle",t)),l.onScroll!=null&&Oe("scroll",t),l.onScrollEnd!=null&&Oe("scrollend",t),l.onClick!=null&&(t.onclick=Sn),t=!0):t=!1,t||nl(e,!0)}function yu(e){for(mt=e.return;mt;)switch(mt.tag){case 5:case 31:case 13:an=!1;return;case 27:case 3:an=!0;return;default:mt=mt.return}}function ya(e){if(e!==mt)return!1;if(!Me)return yu(e),Me=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Ur(e.type,e.memoizedProps)),n=!n),n&&Ie&&nl(e),yu(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));Ie=Oh(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));Ie=Oh(e)}else t===27?(t=Ie,vl(e.type)?(e=Zr,Zr=null,Ie=e):Ie=t):Ie=mt?un(e.stateNode.nextSibling):null;return!0}function Ol(){Ie=mt=null,Me=!1}function rc(){var e=tl;return e!==null&&(zt===null?zt=e:zt.push.apply(zt,e),tl=null),e}function is(e){tl===null?tl=[e]:tl.push(e)}var oc=Ne(null),Rl=null,Ln=null;function ll(e,t,n){ye(oc,t._currentValue),t._currentValue=n}function Vn(e){e._currentValue=oc.current,Ce(oc)}function vu(e,t,n){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===n)break;e=e.return}}function dc(e,t,n,l){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var s=a.dependencies;if(s!==null){var c=a.child;s=s.firstContext;e:for(;s!==null;){var r=s;s=a;for(var m=0;m<t.length;m++)if(r.context===t[m]){s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),vu(s.return,n,e),l||(c=null);break e}s=r.next}}else if(a.tag===18){if(c=a.return,c===null)throw Error(o(341));c.lanes|=n,s=c.alternate,s!==null&&(s.lanes|=n),vu(c,n,e),c=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),vu(a.return,n,e),c=a.child,c=c!==null?c.sibling:null):c=a.child;if(c!==null)c.return=a;else for(c=a;c!==null;){if(c===e){c=null;break}if(a=c.sibling,a!==null){a.return=c.return,c=a;break}c=c.return}a=c}}function zl(e,t,n,l){e=null;for(var a=t,s=!1;a!==null;){if(!s){if((a.flags&524288)!==0)s=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var c=a.alternate;if(c===null)throw Error(o(387));if(c=c.memoizedProps,c!==null){var r=a.type;Yt(a.pendingProps.value,c.value)||(e!==null?e.push(r):e=[r])}}else if(a===kn.current){if(c=a.alternate,c===null)throw Error(o(387));c.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push($a):e=[$a])}a=a.return}return e!==null&&dc(t,e,n,l),t.flags|=262144,e!==null}function gu(e){for(e=e.firstContext;e!==null;){if(!Yt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Dl(e){Rl=e,Ln=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vt(e){return Zd(Rl,e)}function Su(e,t){return Rl===null&&Dl(e),Zd(e,t)}function Zd(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ln===null){if(e===null)throw Error(o(308));Ln=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ln=Ln.next=t;return n}var nb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},lb=i.unstable_scheduleCallback,ab=i.unstable_NormalPriority,it={$$typeof:W,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fc(){return{controller:new nb,data:new Map,refCount:0}}function cs(e){e.refCount--,e.refCount===0&&lb(ab,function(){e.controller.abort()})}function Jd(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];n.indexOf(l)===-1&&n.push(l)}}}var rs=null;function sb(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var os=null,hc=0,Hl=0,va=null;function ub(e,t){if(os===null){var n=os=[];hc=0,Hl=jr(),va={status:"pending",value:void 0,then:function(l){n.push(l)}}}return hc++,t.then(Kd,Kd),t}function Kd(){if(--hc===0&&(rs=null,os!==null)){va!==null&&(va.status="fulfilled");var e=os;os=null,Hl=0,va=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ib(e,t){var n=[],l={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(l.status="rejected",l.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),l}var Id=I.S;I.S=function(e,t){if(Y0=qt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&ub(e,t),rs!==null)for(var n=Da;n!==null;)Jd(n,rs),n=n.next;if(n=e.types,n!==null){for(var l=Da;l!==null;)Jd(l,n),l=l.next;if(Hl!==0){l=rs,l===null&&(l=rs=[]);for(var a=0;a<n.length;a++){var s=n[a];l.indexOf(s)===-1&&l.push(s)}}}Id!==null&&Id(e,t)};var Ul=Ne(null);function mc(){var e=Ul.current;return e!==null?e:Ke.pooledCache}function xu(e,t){t===null?ye(Ul,Ul.current):ye(Ul,t.pool)}function Fd(){var e=mc();return e===null?null:{parent:it._currentValue,pool:e}}var ga=Error(o(460)),pc=Error(o(474)),Nu=Error(o(542)),wu={then:function(){}};function Pd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Wd(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Sn,Sn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,tf(e),e===void 0&&!("reason"in t)?Error(o(600)):e;default:if(typeof t.status=="string")t.then(Sn,Sn);else{if(e=Ke,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=l}},function(l){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,tf(e),e}throw Ll=t,ga}}function ql(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Ll=n,ga):n}}var Ll=null;function ef(){if(Ll===null)throw Error(o(459));var e=Ll;return Ll=null,e}function tf(e){if(e===ga||e===Nu)throw Error(o(483))}var Sa=null,ds=0;function _u(e){var t=ds;return ds+=1,Sa===null&&(Sa=[]),Wd(Sa,e,t)}function al(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Eu(e,t){throw t.$$typeof===L?Error(o(525)):(e=Object.prototype.toString.call(t),Error(o(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function nf(e){function t(v,p){if(e){var w=v.deletions;w===null?(v.deletions=[p],v.flags|=16):w.push(p)}}function n(v,p){if(!e)return null;for(;p!==null;)t(v,p),p=p.sibling;return null}function l(v){for(var p=new Map;v!==null;)v.key===null?p.set(v.index,v):p.set(v.key,v),v=v.sibling;return p}function a(v,p){return v=Un(v,p),v.index=0,v.sibling=null,v}function s(v,p,w){return v.index=w,e?(w=v.alternate,w!==null?(w=w.index,w<p?(v.flags|=2,p):w):(v.flags|=134217730,p)):(v.flags|=1048576,p)}function c(v){return e&&v.alternate===null&&(v.flags|=134217730),v}function r(v,p,w,k){return p===null||p.tag!==6?(p=sc(w,v.mode,k),p.return=v,p):(p=a(p,w),p.return=v,p)}function m(v,p,w,k){var ee=w.type;return ee===he?(v=E(v,p,w.props.children,k,w.key),al(v,w),v):p!==null&&(p.elementType===ee||typeof ee=="object"&&ee!==null&&ee.$$typeof===ge&&ql(ee)===p.type)?(p=a(p,w.props),al(p,w),p.return=v,p):(p=mu(w.type,w.key,w.props,null,v.mode,k),al(p,w),p.return=v,p)}function g(v,p,w,k){return p===null||p.tag!==4||p.stateNode.containerInfo!==w.containerInfo||p.stateNode.implementation!==w.implementation?(p=uc(w,v.mode,k),p.return=v,p):(p=a(p,w.children||[]),p.return=v,p)}function E(v,p,w,k,ee){return p===null||p.tag!==7?(p=kl(w,v.mode,k,ee),p.return=v,p):(p=a(p,w),p.return=v,p)}function O(v,p,w){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=sc(""+p,v.mode,w),p.return=v,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case fe:return w=mu(p.type,p.key,p.props,null,v.mode,w),al(w,p),w.return=v,w;case ve:return p=uc(p,v.mode,w),p.return=v,p;case ge:return p=ql(p),O(v,p,w)}if(me(p)||K(p))return p=kl(p,v.mode,w,null),p.return=v,p;if(typeof p.then=="function")return O(v,_u(p),w);if(p.$$typeof===W)return O(v,Su(v,p),w);Eu(v,p)}return null}function y(v,p,w,k){var ee=p!==null?p.key:null;if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return ee!==null?null:r(v,p,""+w,k);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case fe:return w.key===ee?m(v,p,w,k):null;case ve:return w.key===ee?g(v,p,w,k):null;case ge:return w=ql(w),y(v,p,w,k)}if(me(w)||K(w))return ee!==null?null:E(v,p,w,k,null);if(typeof w.then=="function")return y(v,p,_u(w),k);if(w.$$typeof===W)return y(v,p,Su(v,w),k);Eu(v,w)}return null}function _(v,p,w,k,ee){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return v=v.get(w)||null,r(p,v,""+k,ee);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case fe:return v=v.get(k.key===null?w:k.key)||null,m(p,v,k,ee);case ve:return v=v.get(k.key===null?w:k.key)||null,g(p,v,k,ee);case ge:return k=ql(k),_(v,p,w,k,ee)}if(me(k)||K(k))return v=v.get(w)||null,E(p,v,k,ee,null);if(typeof k.then=="function")return _(v,p,w,_u(k),ee);if(k.$$typeof===W)return _(v,p,w,Su(p,k),ee);Eu(p,k)}return null}function Z(v,p,w,k){for(var ee=null,ze=null,de=p,pe=p=0,ot=null;de!==null&&pe<w.length;pe++){de.index>pe?(ot=de,de=null):ot=de.sibling;var De=y(v,de,w[pe],k);if(De===null){de===null&&(de=ot);break}e&&de&&De.alternate===null&&t(v,de),p=s(De,p,pe),ze===null?ee=De:ze.sibling=De,ze=De,de=ot}if(pe===w.length)return n(v,de),Me&&qn(v,pe),ee;if(de===null){for(;pe<w.length;pe++)de=O(v,w[pe],k),de!==null&&(p=s(de,p,pe),ze===null?ee=de:ze.sibling=de,ze=de);return Me&&qn(v,pe),ee}for(de=l(de);pe<w.length;pe++)ot=_(de,v,pe,w[pe],k),ot!==null&&(e&&(De=ot.alternate,De!==null&&de.delete(De.key===null?pe:De.key)),p=s(ot,p,pe),ze===null?ee=ot:ze.sibling=ot,ze=ot);return e&&de.forEach(function(wl){return t(v,wl)}),Me&&qn(v,pe),ee}function ne(v,p,w,k){if(w==null)throw Error(o(151));for(var ee=null,ze=null,de=p,pe=p=0,ot=null,De=w.next();de!==null&&!De.done;pe++,De=w.next()){de.index>pe?(ot=de,de=null):ot=de.sibling;var wl=y(v,de,De.value,k);if(wl===null){de===null&&(de=ot);break}e&&de&&wl.alternate===null&&t(v,de),p=s(wl,p,pe),ze===null?ee=wl:ze.sibling=wl,ze=wl,de=ot}if(De.done)return n(v,de),Me&&qn(v,pe),ee;if(de===null){for(;!De.done;pe++,De=w.next())De=O(v,De.value,k),De!==null&&(p=s(De,p,pe),ze===null?ee=De:ze.sibling=De,ze=De);return Me&&qn(v,pe),ee}for(de=l(de);!De.done;pe++,De=w.next())De=_(de,v,pe,De.value,k),De!==null&&(e&&(ot=De.alternate,ot!==null&&de.delete(ot.key===null?pe:ot.key)),p=s(De,p,pe),ze===null?ee=De:ze.sibling=De,ze=De);return e&&de.forEach(function(Vy){return t(v,Vy)}),Me&&qn(v,pe),ee}function Ae(v,p,w,k){if(typeof w=="object"&&w!==null&&w.type===he&&w.key===null&&w.props.ref===void 0&&(w=w.props.children),typeof w=="object"&&w!==null){switch(w.$$typeof){case fe:e:{for(var ee=w.key;p!==null;){if(p.key===ee){if(ee=w.type,ee===he){if(p.tag===7){n(v,p.sibling),k=a(p,w.props.children),al(k,w),k.return=v,v=k;break e}}else if(p.elementType===ee||typeof ee=="object"&&ee!==null&&ee.$$typeof===ge&&ql(ee)===p.type){n(v,p.sibling),k=a(p,w.props),al(k,w),k.return=v,v=k;break e}n(v,p);break}else t(v,p);p=p.sibling}w.type===he?(k=kl(w.props.children,v.mode,k,w.key),al(k,w),k.return=v,v=k):(k=mu(w.type,w.key,w.props,null,v.mode,k),al(k,w),k.return=v,v=k)}return c(v);case ve:e:{for(ee=w.key;p!==null;){if(p.key===ee)if(p.tag===4&&p.stateNode.containerInfo===w.containerInfo&&p.stateNode.implementation===w.implementation){n(v,p.sibling),k=a(p,w.children||[]),k.return=v,v=k;break e}else{n(v,p);break}else t(v,p);p=p.sibling}k=uc(w,v.mode,k),k.return=v,v=k}return c(v);case ge:return w=ql(w),Ae(v,p,w,k)}if(me(w))return Z(v,p,w,k);if(K(w)){if(ee=K(w),typeof ee!="function")throw Error(o(150));return w=ee.call(w),ne(v,p,w,k)}if(typeof w.then=="function")return Ae(v,p,_u(w),k);if(w.$$typeof===W)return Ae(v,p,Su(v,w),k);Eu(v,w)}return typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint"?(w=""+w,p!==null&&p.tag===6?(n(v,p.sibling),k=a(p,w),k.return=v,v=k):(n(v,p),k=sc(w,v.mode,k),k.return=v,v=k),c(v)):n(v,p)}return function(v,p,w,k){try{ds=0;var ee=Ae(v,p,w,k);return Sa=null,ee}catch(de){if(de===ga||de===Nu)throw de;var ze=kt(29,de,null,v.mode);return ze.lanes=k,ze.return=v,ze}finally{}}}var Vl=nf(!0),lf=nf(!1),sl=!1;function bc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ul(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function il(e,t,n){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Ue&2)!==0){var a=l.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),l.pending=t,t=hu(e),Ld(e,null,n),t}return fu(e,l,t,n),hu(e)}function fs(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,Go(e,n)}}function vc(e,t){var n=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var c={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?a=s=c:s=s.next=c,n=n.next}while(n!==null);s===null?a=s=t:s=s.next=t}else a=s=t;n={baseState:l.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:l.shared,callbacks:l.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var gc=!1;function hs(){if(gc){var e=va;if(e!==null)throw e}}function ms(e,t,n,l){gc=!1;var a=e.updateQueue;sl=!1;var s=a.firstBaseUpdate,c=a.lastBaseUpdate,r=a.shared.pending;if(r!==null){a.shared.pending=null;var m=r,g=m.next;m.next=null,c===null?s=g:c.next=g,c=m;var E=e.alternate;E!==null&&(E=E.updateQueue,r=E.lastBaseUpdate,r!==c&&(r===null?E.firstBaseUpdate=g:r.next=g,E.lastBaseUpdate=m))}if(s!==null){var O=a.baseState;c=0,E=g=m=null,r=s;do{var y=r.lane&-536870913,_=y!==r.lane;if(_?(Re&y)===y:(l&y)===y){y!==0&&y===Hl&&(gc=!0),E!==null&&(E=E.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});e:{var Z=e,ne=r;y=t;var Ae=n;switch(ne.tag){case 1:if(Z=ne.payload,typeof Z=="function"){O=Z.call(Ae,O,y);break e}O=Z;break e;case 3:Z.flags=Z.flags&-65537|128;case 0:if(Z=ne.payload,y=typeof Z=="function"?Z.call(Ae,O,y):Z,y==null)break e;O=q({},O,y);break e;case 2:sl=!0}}y=r.callback,y!==null&&(e.flags|=64,_&&(e.flags|=8192),_=a.callbacks,_===null?a.callbacks=[y]:_.push(y))}else _={lane:y,tag:r.tag,payload:r.payload,callback:r.callback,next:null},E===null?(g=E=_,m=O):E=E.next=_,c|=y;if(r=r.next,r===null){if(r=a.shared.pending,r===null)break;_=r,r=_.next,_.next=null,a.lastBaseUpdate=_,a.shared.pending=null}}while(!0);E===null&&(m=O),a.baseState=m,a.firstBaseUpdate=g,a.lastBaseUpdate=E,s===null&&(a.shared.lanes=0),ml|=c,e.lanes=c,e.memoizedState=O}}function af(e,t){if(typeof e!="function")throw Error(o(191,e));e.call(t)}function sf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)af(n[e],t)}var cl=Ne(null),Au=Ne(0);function uf(e,t){e=Qn,ye(Au,e),ye(cl,t),Qn=e|t.baseLanes}function Sc(){ye(Au,Qn),ye(cl,cl.current)}function xc(){Qn=Au.current,Ce(cl),Ce(Au)}var gt=Ne(null),_t=null;function rl(e){var t=e.alternate;ye(St,St.current&1),ye(gt,e),_t===null&&(t===null||cl.current!==null||t.memoizedState!==null)&&(_t=e)}function Nc(e){ye(St,St.current),ye(gt,e),_t===null&&(_t=e)}function cf(e){e.tag===22?(ye(St,St.current),ye(gt,e),_t===null&&(_t=e)):ol()}function ol(){ye(St,St.current),ye(gt,gt.current)}function Gt(e){Ce(gt),_t===e&&(_t=null),Ce(St)}var St=Ne(0);function ps(e,t){ye(gt,gt.current),ye(St,t)}function wc(e){Ce(St),Ce(gt),_t===e&&(_t=null)}function Cu(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Xr(n)||Qr(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var $n=0,Ee=null,Qe=null,ct=null,Mu=!1,xa=!1,$l=!1,ju=0,bs=0,Na=null,cb=0;function lt(){throw Error(o(321))}function _c(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Yt(e[n],t[n]))return!1;return!0}function Ec(e,t,n,l,a,s){return $n=s,Ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,I.H=e===null||e.memoizedState===null?Xf:Qf,$l=!1,s=n(l,a),$l=!1,xa&&(s=of(t,n,l,a)),rf(e),s}function rf(e){I.H=Du;var t=Qe!==null&&Qe.next!==null;if($n=0,ct=Qe=Ee=null,Mu=!1,bs=0,Na=null,t)throw Error(o(300));e===null||rt||(e=e.dependencies,e!==null&&gu(e)&&(rt=!0))}function of(e,t,n,l){Ee=e;var a=0;do{if(xa&&(Na=null),bs=0,xa=!1,25<=a)throw Error(o(301));if(a+=1,ct=Qe=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}I.H=bb,s=t(n,l)}while(xa);return s}function rb(){var e=I.H,t=e.useState()[0];return t=typeof t.then=="function"?ys(t):t,e=e.useState()[0],(Qe!==null?Qe.memoizedState:null)!==e&&(Ee.flags|=1024),t}function Ac(){var e=ju!==0;return ju=0,e}function Cc(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Mc(e){if(Mu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Mu=!1}$n=0,ct=Qe=Ee=null,xa=!1,bs=ju=0,Na=null}function Mt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ct===null?Ee.memoizedState=ct=e:ct=ct.next=e,ct}function st(){if(Qe===null){var e=Ee.alternate;e=e!==null?e.memoizedState:null}else e=Qe.next;var t=ct===null?Ee.memoizedState:ct.next;if(t!==null)ct=t,Qe=e;else{if(e===null)throw Ee.alternate===null?Error(o(467)):Error(o(310));Qe=e,e={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},ct===null?Ee.memoizedState=ct=e:ct=ct.next=e}return ct}function Tu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ys(e){var t=bs;return bs+=1,Na===null&&(Na=[]),e=Wd(Na,e,t),t=Ee,(ct===null?t.memoizedState:ct.next)===null&&(t=t.alternate,I.H=t===null||t.memoizedState===null?Xf:Qf),e}function Bu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ys(e);if(e.$$typeof===B)return;if(e.$$typeof===W)return vt(e)}throw Error(o(438,String(e)))}function jc(e){var t=null,n=Ee.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var l=Ee.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Tu(),Ee.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),l=0;l<e;l++)n[l]=A;return t.index++,n}function Yn(e,t){return typeof t=="function"?t(e):t}function ku(e){var t=st();return Tc(t,Qe,e)}function Tc(e,t,n){var l=e.queue;if(l===null)throw Error(o(311));l.lastRenderedReducer=n;var a=e.baseQueue,s=l.pending;if(s!==null){if(a!==null){var c=a.next;a.next=s.next,s.next=c}t.baseQueue=a=s,l.pending=null}if(s=e.baseState,a===null)e.memoizedState=s;else{t=a.next;var r=c=null,m=null,g=t,E=!1;do{var O=g.lane&-536870913;if(O!==g.lane?(Re&O)===O:($n&O)===O){var y=g.revertLane;if(y===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),O===Hl&&(E=!0);else if(($n&y)===y){g=g.next,y===Hl&&(E=!0);continue}else O={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},m===null?(r=m=O,c=s):m=m.next=O,Ee.lanes|=y,ml|=y;O=g.action,$l&&n(s,O),s=g.hasEagerState?g.eagerState:n(s,O)}else y={lane:O,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},m===null?(r=m=y,c=s):m=m.next=y,Ee.lanes|=O,ml|=O;g=g.next}while(g!==null&&g!==t);if(m===null?c=s:m.next=r,!Yt(s,e.memoizedState)&&(rt=!0,E&&(n=va,n!==null)))throw n;e.memoizedState=s,e.baseState=c,e.baseQueue=m,l.lastRenderedState=s}return a===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Bc(e){var t=st(),n=t.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var l=n.dispatch,a=n.pending,s=t.memoizedState;if(a!==null){n.pending=null;var c=a=a.next;do s=e(s,c.action),c=c.next;while(c!==a);Yt(s,t.memoizedState)||(rt=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,l]}function df(e,t,n){var l=Ee,a=st(),s=Me;if(s){if(n===void 0)throw Error(o(407));n=n()}else n=t();var c=!Yt((Qe||a).memoizedState,n);if(c&&(a.memoizedState=n,rt=!0),a=a.queue,Rc(mf.bind(null,l,a,e),[e]),e=a.getSnapshot!==t||c||ct!==null&&(ct.memoizedState.tag&1)!==0,wa(e?9:8,{destroy:void 0},hf.bind(null,l,a,n,t),null),e){if(l.flags|=2048,Ke===null)throw Error(o(349));s||($n&127)!==0||ff(l,t,n)}return n}function ff(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ee.updateQueue,t===null?(t=Tu(),Ee.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function hf(e,t,n,l){t.value=n,t.getSnapshot=l,pf(t)&&bf(e)}function mf(e,t,n){return n(function(){pf(t)&&bf(e)})}function pf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Yt(e,n)}catch{return!0}}function bf(e){var t=Bl(e,2);t!==null&&Dt(t,e,2)}function kc(e){var t=Mt();if(typeof e=="function"){var n=e;if(e=n(),$l){Fn(!0);try{n()}finally{Fn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yn,lastRenderedState:e},t}function yf(e,t,n,l){return e.baseState=n,Tc(e,Qe,typeof l=="function"?l:Yn)}function ob(e,t,n,l,a){if(zu(e))throw Error(o(485));if(e=t.action,e!==null){var s={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){s.listeners.push(c)}};I.T!==null?n(!0):s.isTransition=!1,l(s),n=t.pending,n===null?(s.next=t.pending=s,vf(t,s)):(s.next=n.next,t.pending=n.next=s)}}function vf(e,t){var n=t.action,l=t.payload,a=e.state;if(t.isTransition){var s=I.T,c={};c.types=s!==null?s.types:null,I.T=c;try{var r=n(a,l),m=I.S;m!==null&&m(c,r),gf(e,t,r)}catch(g){Oc(e,t,g)}finally{s!==null&&c.types!==null&&(s.types=c.types),I.T=s}}else try{s=n(a,l),gf(e,t,s)}catch(g){Oc(e,t,g)}}function gf(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){Sf(e,t,l)},function(l){return Oc(e,t,l)}):Sf(e,t,n)}function Sf(e,t,n){t.status="fulfilled",t.value=n,xf(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,vf(e,n)))}function Oc(e,t,n){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=n,xf(t),t=t.next;while(t!==l)}e.action=null}function xf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Nf(e,t){return t}function wf(e,t){if(Me){var n=Ke.formState;if(n!==null){e:{var l=Ee;if(Me){if(Ie){t:{for(var a=Ie,s=an;a.nodeType!==8;){if(!s){a=null;break t}if(a=un(a.nextSibling),a===null){a=null;break t}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){Ie=un(a.nextSibling),l=a.data==="F!";break e}}nl(l)}l=!1}l&&(t=n[0])}}return n=Mt(),n.memoizedState=n.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Nf,lastRenderedState:t},n.queue=l,n=$f.bind(null,Ee,l),l.dispatch=n,l=kc(!1),s=qc.bind(null,Ee,!1,l.queue),l=Mt(),a={state:t,dispatch:null,action:e,pending:null},l.queue=a,n=ob.bind(null,Ee,a,s,n),a.dispatch=n,l.memoizedState=e,[t,n,!1]}function _f(e){var t=st();return Ef(t,Qe,e)}function Ef(e,t,n){if(t=Tc(e,t,Nf)[0],e=ku(Yn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=ys(t)}catch(c){throw c===ga?Nu:c}else l=t;t=st();var a=t.queue,s=a.dispatch;return n!==t.memoizedState&&(Ee.flags|=2048,wa(9,{destroy:void 0},db.bind(null,a,n),null)),[l,s,e]}function db(e,t){e.action=t}function Af(e){var t=st(),n=Qe;if(n!==null)return Ef(t,n,e);st(),t=t.memoizedState,n=st();var l=n.queue.dispatch;return n.memoizedState=e,[t,l,!1]}function wa(e,t,n,l){return e={tag:e,create:n,deps:l,inst:t,next:null},t=Ee.updateQueue,t===null&&(t=Tu(),Ee.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(l=n.next,n.next=e,e.next=l,t.lastEffect=e),e}function Cf(){return st().memoizedState}function Ou(e,t,n,l){var a=Mt();Ee.flags|=e,a.memoizedState=wa(1|t,{destroy:void 0},n,l===void 0?null:l)}function Ru(e,t,n,l){var a=st();l=l===void 0?null:l;var s=a.memoizedState.inst;Qe!==null&&l!==null&&_c(l,Qe.memoizedState.deps)?a.memoizedState=wa(t,s,n,l):(Ee.flags|=e,a.memoizedState=wa(1|t,s,n,l))}function Mf(e,t){Ou(8390656,8,e,t)}function Rc(e,t){Ru(2048,8,e,t)}function fb(e){Ee.flags|=4;var t=Ee.updateQueue;if(t===null)t=Tu(),Ee.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function jf(e){var t=st().memoizedState;return fb({ref:t,nextImpl:e}),function(){if((Ue&2)!==0)throw Error(o(440));return t.impl.apply(void 0,arguments)}}function Tf(e,t){return Ru(4,2,e,t)}function Bf(e,t){return Ru(4,4,e,t)}function kf(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Of(e,t,n){n=n!=null?n.concat([e]):null,Ru(4,4,kf.bind(null,t,e),n)}function zc(){}function Rf(e,t){var n=st();t=t===void 0?null:t;var l=n.memoizedState;return t!==null&&_c(t,l[1])?l[0]:(n.memoizedState=[e,t],e)}function zf(e,t){var n=st();t=t===void 0?null:t;var l=n.memoizedState;if(t!==null&&_c(t,l[1]))return l[0];if(l=e(),$l){Fn(!0);try{e()}finally{Fn(!1)}}return n.memoizedState=[l,t],l}function Dc(e,t,n){return n===void 0||($n&1073741824)!==0&&(Re&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=X0(),Ee.lanes|=e,ml|=e,n)}function Df(e,t,n,l){return Yt(n,t)?n:cl.current!==null?(e=Dc(e,n,l),Yt(e,t)||(rt=!0),e):($n&106)===0||($n&1073741824)!==0&&(Re&261930)===0?(rt=!0,e.memoizedState=n):(e=X0(),Ee.lanes|=e,ml|=e,t)}function Hf(e,t,n,l,a){var s=se.p;se.p=s!==0&&8>s?s:8;var c=I.T,r={};r.types=c!==null?c.types:null,I.T=r,qc(e,!1,t,n);try{var m=a(),g=I.S;if(g!==null&&g(r,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var E=ib(m,l);vs(e,t,E,Jt(e))}else vs(e,t,l,Jt(e))}catch(O){vs(e,t,{then:function(){},status:"rejected",reason:O},Jt())}finally{se.p=s,c!==null&&r.types!==null&&(c.types=r.types),I.T=c}}function hb(){}function Hc(e,t,n,l){if(e.tag!==5)throw Error(o(476));var a=Uf(e).queue;Hf(e,a,t,be,n===null?hb:function(){return qf(e),n(l)})}function Uf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:be,baseState:be,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yn,lastRenderedState:be},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function qf(e){var t=Uf(e);t.next===null&&(t=e.alternate.memoizedState),vs(e,t.next.queue,{},Jt())}function Uc(){return vt($a)}function Lf(){return st().memoizedState}function Vf(){return st().memoizedState}function mb(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Jt();e=ul(n);var l=il(t,e,n);l!==null&&(Dt(l,t,n),fs(l,t,n)),t={cache:fc()},e.payload=t;return}t=t.return}}function pb(e,t,n){var l=Jt();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},zu(e)?Yf(t,n):(n=lc(e,t,n,l),n!==null&&(Dt(n,e,l),Gf(n,t,l)))}function $f(e,t,n){var l=Jt();vs(e,t,n,l)}function vs(e,t,n,l){var a={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(zu(e))Yf(t,a);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var c=t.lastRenderedState,r=s(c,n);if(a.hasEagerState=!0,a.eagerState=r,Yt(r,c))return fu(e,t,a,0),Ke===null&&du(),!1}catch{}finally{}if(n=lc(e,t,a,l),n!==null)return Dt(n,e,l),Gf(n,t,l),!0}return!1}function qc(e,t,n,l){if(l={lane:2,revertLane:jr(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},zu(e)){if(t)throw Error(o(479))}else t=lc(e,n,l,2),t!==null&&Dt(t,e,2)}function zu(e){var t=e.alternate;return e===Ee||t!==null&&t===Ee}function Yf(e,t){xa=Mu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Gf(e,t,n){if((n&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,Go(e,n)}}var Du={readContext:vt,use:Bu,useCallback:lt,useContext:lt,useEffect:lt,useImperativeHandle:lt,useLayoutEffect:lt,useInsertionEffect:lt,useMemo:lt,useReducer:lt,useRef:lt,useState:lt,useDebugValue:lt,useDeferredValue:lt,useTransition:lt,useSyncExternalStore:lt,useId:lt,useHostTransitionStatus:lt,useFormState:lt,useActionState:lt,useOptimistic:lt,useMemoCache:lt,useCacheRefresh:lt,useEffectEvent:lt},Xf={readContext:vt,use:Bu,useCallback:function(e,t){return Mt().memoizedState=[e,t===void 0?null:t],e},useContext:vt,useEffect:Mf,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Ou(4194308,4,kf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ou(4194308,4,e,t)},useInsertionEffect:function(e,t){Ou(4,2,e,t)},useMemo:function(e,t){var n=Mt();t=t===void 0?null:t;var l=e();if($l){Fn(!0);try{e()}finally{Fn(!1)}}return n.memoizedState=[l,t],l},useReducer:function(e,t,n){var l=Mt();if(n!==void 0){var a=n(t);if($l){Fn(!0);try{n(t)}finally{Fn(!1)}}}else a=t;return l.memoizedState=l.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},l.queue=e,e=e.dispatch=pb.bind(null,Ee,e),[l.memoizedState,e]},useRef:function(e){var t=Mt();return e={current:e},t.memoizedState=e},useState:function(e){e=kc(e);var t=e.queue,n=$f.bind(null,Ee,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:zc,useDeferredValue:function(e,t){var n=Mt();return Dc(n,e,t)},useTransition:function(){var e=kc(!1);return e=Hf.bind(null,Ee,e.queue,!0,!1),Mt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var l=Ee,a=Mt();if(Me){if(n===void 0)throw Error(o(407));n=n()}else{if(n=t(),Ke===null)throw Error(o(349));(Re&127)!==0||ff(l,t,n)}a.memoizedState=n;var s={value:n,getSnapshot:t};return a.queue=s,Mf(mf.bind(null,l,s,e),[e]),l.flags|=2048,wa(9,{destroy:void 0},hf.bind(null,l,s,n,t),null),n},useId:function(){var e=Mt(),t=Ke.identifierPrefix;if(Me){var n=Nn,l=xn;n=(l&~(1<<32-Vt(l)-1)).toString(32)+n,t="_"+t+"R_"+n,n=ju++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=cb++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Uc,useFormState:wf,useActionState:wf,useOptimistic:function(e){var t=Mt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=qc.bind(null,Ee,!0,n),n.dispatch=t,[e,t]},useMemoCache:jc,useCacheRefresh:function(){return Mt().memoizedState=mb.bind(null,Ee)},useEffectEvent:function(e){var t=Mt(),n={impl:e};return t.memoizedState=n,function(){if((Ue&2)!==0)throw Error(o(440));return n.impl.apply(void 0,arguments)}}},Qf={readContext:vt,use:Bu,useCallback:Rf,useContext:vt,useEffect:Rc,useImperativeHandle:Of,useInsertionEffect:Tf,useLayoutEffect:Bf,useMemo:zf,useReducer:ku,useRef:Cf,useState:function(){return ku(Yn)},useDebugValue:zc,useDeferredValue:function(e,t){var n=st();return Df(n,Qe.memoizedState,e,t)},useTransition:function(){var e=ku(Yn)[0],t=st().memoizedState;return[typeof e=="boolean"?e:ys(e),t]},useSyncExternalStore:df,useId:Lf,useHostTransitionStatus:Uc,useFormState:_f,useActionState:_f,useOptimistic:function(e,t){var n=st();return yf(n,Qe,e,t)},useMemoCache:jc,useCacheRefresh:Vf,useEffectEvent:jf},bb={readContext:vt,use:Bu,useCallback:Rf,useContext:vt,useEffect:Rc,useImperativeHandle:Of,useInsertionEffect:Tf,useLayoutEffect:Bf,useMemo:zf,useReducer:Bc,useRef:Cf,useState:function(){return Bc(Yn)},useDebugValue:zc,useDeferredValue:function(e,t){var n=st();return Qe===null?Dc(n,e,t):Df(n,Qe.memoizedState,e,t)},useTransition:function(){var e=Bc(Yn)[0],t=st().memoizedState;return[typeof e=="boolean"?e:ys(e),t]},useSyncExternalStore:df,useId:Lf,useHostTransitionStatus:Uc,useFormState:Af,useActionState:Af,useOptimistic:function(e,t){var n=st();return Qe!==null?yf(n,Qe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:jc,useCacheRefresh:Vf,useEffectEvent:jf};function Lc(e,t,n,l){t=e.memoizedState,n=n(l,t),n=n==null?t:q({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Vc={enqueueSetState:function(e,t,n){e=e._reactInternals;var l=Jt(),a=ul(l);a.payload=t,n!=null&&(a.callback=n),t=il(e,a,l),t!==null&&(Dt(t,e,l),fs(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var l=Jt(),a=ul(l);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=il(e,a,l),t!==null&&(Dt(t,e,l),fs(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Jt(),l=ul(n);l.tag=2,t!=null&&(l.callback=t),t=il(e,l,n),t!==null&&(Dt(t,e,n),fs(t,e,n))}};function Zf(e,t,n,l,a,s,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,s,c):t.prototype&&t.prototype.isPureReactComponent?!as(n,l)||!as(a,s):!0}function Jf(e,t,n,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,l),t.state!==e&&Vc.enqueueReplaceState(t,t.state,null)}function Yl(e,t){var n=t;if("ref"in t){n={};for(var l in t)l!=="ref"&&(n[l]=t[l])}if(e=e.defaultProps){n===t&&(n=q({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function Kf(e){ou(e)}function If(e){console.error(e)}function Ff(e){ou(e)}function Hu(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function Pf(e,t,n){try{var l=e.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function $c(e,t,n){return n=ul(n),n.tag=3,n.payload={element:null},n.callback=function(){Hu(e,t)},n}function Wf(e){return e=ul(e),e.tag=3,e}function e0(e,t,n,l){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var s=l.value;e.payload=function(){return a(s)},e.callback=function(){Pf(t,n,l)}}var c=n.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(e.callback=function(){Pf(t,n,l),typeof a!="function"&&(pl===null?pl=new Set([this]):pl.add(this));var r=l.stack;this.componentDidCatch(l.value,{componentStack:r!==null?r:""})})}function yb(e,t,n,l,a){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=n.alternate,t!==null&&zl(t,n,a,!0),n=gt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return _t===null?ai():n.alternate===null&&at===0&&(at=3),n.flags&=-257,n.flags|=65536,n.lanes=a,l===wu?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([l]):t.add(l),Ar(e,l,a)),!1;case 22:return n.flags|=65536,l===wu?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([l]):n.add(l)),Ar(e,l,a)),!1}throw Error(o(435,n.tag))}return Ar(e,l,a),ai(),!1}if(Me)return t=gt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,l!==cc&&(e=Error(o(422),{cause:l}),is(tn(e,n)))):(l!==cc&&(t=Error(o(423),{cause:l}),is(tn(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,l=tn(l,n),a=$c(e.stateNode,l,a),vc(e,a),at!==4&&(at=2)),!1;var s=Error(o(520),{cause:l});if(s=tn(s,n),As===null?As=[s]:As.push(s),at!==4&&(at=2),t===null)return!0;l=tn(l,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=$c(n.stateNode,l,e),vc(n,e),!1;case 1:if(t=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(pl===null||!pl.has(s))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Wf(a),e0(a,e,n,l),vc(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Yc=Error(o(461)),rt=!1;function dt(e,t,n,l){t.child=e===null?lf(t,null,n,l):Vl(t,e.child,n,l)}function t0(e,t,n,l,a){n=n.render;var s=t.ref;if("ref"in l){var c={};for(var r in l)r!=="ref"&&(c[r]=l[r])}else c=l;return Dl(t),l=Ec(e,t,n,c,s,a),r=Ac(),e!==null&&!rt?(Cc(e,t,a),Gn(e,t,a)):(Me&&r&&bu(t),t.flags|=1,dt(e,t,l,a),t.child)}function n0(e,t,n,l,a){if(e===null){var s=n.type;return typeof s=="function"&&!ac(s)&&s.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=s,l0(e,t,s,l,a)):(e=mu(n.type,null,l,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!Fc(e,a)){var c=s.memoizedProps;if(n=n.compare,n=n!==null?n:as,n(c,l)&&e.ref===t.ref)return Gn(e,t,a)}return t.flags|=1,e=Un(s,l),e.ref=t.ref,e.return=t,t.child=e}function l0(e,t,n,l,a){if(e!==null){var s=e.memoizedProps;if(as(s,l)&&e.ref===t.ref)if(rt=!1,t.pendingProps=l=s,Fc(e,a))(e.flags&131072)!==0&&(rt=!0);else return t.lanes=e.lanes,Gn(e,t,a)}return Gc(e,t,n,l,a)}function a0(e,t,n,l){var a=l.children,s=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(s=s!==null?s.baseLanes|n:n,e!==null){for(l=t.child=e.child,a=0;l!==null;)a=a|l.lanes|l.childLanes,l=l.sibling;l=a&~s}else l=0,t.child=null;return s0(e,t,s,n,l)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&xu(t,s!==null?s.cachePool:null),s!==null?uf(t,s):Sc(),cf(t);else return l=t.lanes=536870912,s0(e,t,s!==null?s.baseLanes|n:n,n,l)}else s!==null?(xu(t,s.cachePool),uf(t,s),ol(),t.memoizedState=null):(e!==null&&xu(t,null),Sc(),ol());return dt(e,t,a,n),t.child}function gs(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function s0(e,t,n,l,a){var s=mc();return s=s===null?null:{parent:it._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&xu(t,null),Sc(),cf(t),e!==null&&zl(e,t,l,!0),t.childLanes=a,null}function Uu(e,t){return t=qu({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function u0(e,t,n){return Vl(t,e.child,null,n),e=Uu(t,t.pendingProps),e.flags|=2,Gt(t),t.memoizedState=null,e}function vb(e,t,n){var l=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Me){if(l.mode==="hidden")return e=Uu(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},gs(null,e);if(Nc(t),(e=Ie)?(e=kh(e,an),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:el!==null?{id:xn,overflow:Nn}:null,retryLane:536870912,hydrationErrors:null},n=$d(e),n.return=t,t.child=n,mt=t,Ie=null)):e=null,e===null)throw nl(t);return t.lanes=536870912,null}return Uu(t,l)}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(Nc(t),a)if(t.flags&256)t.flags&=-257,t=u0(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(o(558));else if(rt||zl(e,t,n,!1),a=(n&e.childLanes)!==0,rt||a){if(cl.current===null){if(l=Ke,l!==null&&(c=Xo(l,n),c!==0&&c!==s.retryLane))throw s.retryLane=c,Bl(e,c),Dt(l,e,c),Yc;ai()}t=u0(e,t,n)}else e=s.treeContext,Ie=un(c.nextSibling),mt=t,Me=!0,tl=null,an=!1,e!==null&&Xd(t,e),t=Uu(t,l),t.flags|=134221824;return t}return e=Un(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function _a(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(o(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Gc(e,t,n,l,a){return Dl(t),n=Ec(e,t,n,l,void 0,a),l=Ac(),e!==null&&!rt?(Cc(e,t,a),Gn(e,t,a)):(Me&&l&&bu(t),t.flags|=1,dt(e,t,n,a),t.child)}function i0(e,t,n,l,a,s){return Dl(t),t.updateQueue=null,n=of(t,l,n,a),rf(e),l=Ac(),e!==null&&!rt?(Cc(e,t,s),Gn(e,t,s)):(Me&&l&&bu(t),t.flags|=1,dt(e,t,n,s),t.child)}function c0(e,t,n,l,a){if(Dl(t),t.stateNode===null){var s=ma,c=n.contextType;typeof c=="object"&&c!==null&&(s=vt(c)),s=new n(l,s),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Vc,t.stateNode=s,s._reactInternals=t,s=t.stateNode,s.props=l,s.state=t.memoizedState,s.refs={},bc(t),c=n.contextType,s.context=typeof c=="object"&&c!==null?vt(c):ma,s.state=t.memoizedState,c=n.getDerivedStateFromProps,typeof c=="function"&&(Lc(t,n,c,l),s.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(c=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),c!==s.state&&Vc.enqueueReplaceState(s,s.state,null),ms(t,l,s,a),hs(),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){s=t.stateNode;var r=t.memoizedProps,m=Yl(n,r);s.props=m;var g=s.context,E=n.contextType;c=ma,typeof E=="object"&&E!==null&&(c=vt(E));var O=n.getDerivedStateFromProps;E=typeof O=="function"||typeof s.getSnapshotBeforeUpdate=="function",r=t.pendingProps!==r,E||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r||g!==c)&&Jf(t,s,l,c),sl=!1;var y=t.memoizedState;s.state=y,ms(t,l,s,a),hs(),g=t.memoizedState,r||y!==g||sl?(typeof O=="function"&&(Lc(t,n,O,l),g=t.memoizedState),(m=sl||Zf(t,n,m,l,y,g,c))?(E||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=g),s.props=l,s.state=g,s.context=c,l=m):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{s=t.stateNode,yc(e,t),c=t.memoizedProps,E=Yl(n,c),s.props=E,O=t.pendingProps,y=s.context,g=n.contextType,m=ma,typeof g=="object"&&g!==null&&(m=vt(g)),r=n.getDerivedStateFromProps,(g=typeof r=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==O||y!==m)&&Jf(t,s,l,m),sl=!1,y=t.memoizedState,s.state=y,ms(t,l,s,a),hs();var _=t.memoizedState;c!==O||y!==_||sl||e!==null&&e.dependencies!==null&&gu(e.dependencies)?(typeof r=="function"&&(Lc(t,n,r,l),_=t.memoizedState),(E=sl||Zf(t,n,E,l,y,_,m)||e!==null&&e.dependencies!==null&&gu(e.dependencies))?(g||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(l,_,m),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(l,_,m)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||c===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=_),s.props=l,s.state=_,s.context=m,l=E):(typeof s.componentDidUpdate!="function"||c===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),l=!1)}return s=l,_a(e,t),l=(t.flags&128)!==0,s||l?(s=t.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:s.render(),t.flags|=1,e!==null&&l?(t.child=Vl(t,e.child,null,a),t.child=Vl(t,null,n,a)):dt(e,t,n,a),t.memoizedState=s.state,e=t.child):e=Gn(e,t,a),e}function r0(e,t,n,l){return Ol(),t.flags|=256,dt(e,t,n,l),t.child}var Xc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qc(e){return{baseLanes:e,cachePool:Fd()}}function Zc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Zt),e}function o0(e,t,n){var l=t.pendingProps,a=!1,s=(t.flags&128)!==0,c;if((c=s)||(c=e!==null&&e.memoizedState===null?!1:(St.current&2)!==0),c&&(a=!0,t.flags&=-129),c=(t.flags&32)!==0,t.flags&=-33,e===null){if(Me){if(a?rl(t):ol(),(e=Ie)?(e=kh(e,an),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:el!==null?{id:xn,overflow:Nn}:null,retryLane:536870912,hydrationErrors:null},n=$d(e),n.return=t,t.child=n,mt=t,Ie=null)):e=null,e===null)throw nl(t);return Qr(e)?t.lanes=32:t.lanes=536870912,null}return s=l.children,l=l.fallback,a?(ol(),a=t.mode,s=qu({mode:"hidden",children:s},a),l=kl(l,a,n,null),s.return=t,l.return=t,s.sibling=l,t.child=s,l=t.child,l.memoizedState=Qc(n),l.childLanes=Zc(e,c,n),t.memoizedState=Xc,gs(null,l)):(rl(t),Jc(t,s))}var r=e.memoizedState;if(r!==null){var m=r.dehydrated;if(m!==null)return gb(e,t,s,c,l,m,r,n)}return a?(ol(),a=l.fallback,s=t.mode,r=e.child,m=r.sibling,l=Un(r,{mode:"hidden",children:l.children}),l.subtreeFlags=r.subtreeFlags&1206910976,m!==null?a=Un(m,a):(a=kl(a,s,n,null),a.flags|=2),a.return=t,l.return=t,l.sibling=a,t.child=l,gs(null,l),l=t.child,a=e.child.memoizedState,a===null?a=Qc(n):(s=a.cachePool,s!==null?(r=it._currentValue,s=s.parent!==r?{parent:r,pool:r}:s):s=Fd(),a={baseLanes:a.baseLanes|n,cachePool:s}),l.memoizedState=a,l.childLanes=Zc(e,c,n),t.memoizedState=Xc,gs(e.child,l)):(rl(t),n=e.child,e=n.sibling,n=Un(n,{mode:"visible",children:l.children}),n.return=t,n.sibling=null,e!==null&&(c=t.deletions,c===null?(t.deletions=[e],t.flags|=16):c.push(e)),t.child=n,t.memoizedState=null,n)}function Jc(e,t){return t=qu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function qu(e,t){return e=kt(22,e,null,t),e.lanes=0,e}function Lu(e,t,n){return Vl(t,e.child,null,n),e=Jc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function gb(e,t,n,l,a,s,c,r){if(n)return t.flags&256?(rl(t),t.flags&=-257,Lu(e,t,r)):t.memoizedState!==null?(ol(),t.child=e.child,t.flags|=128,null):(ol(),s=a.fallback,c=t.mode,a=qu({mode:"visible",children:a.children},c),s=kl(s,c,r,null),s.flags|=2,a.return=t,s.return=t,a.sibling=s,t.child=a,Vl(t,e.child,null,r),a=t.child,a.memoizedState=Qc(r),a.childLanes=Zc(e,l,r),t.memoizedState=Xc,gs(null,a));if(rl(t),Qr(s)){if(l=s.nextSibling&&s.nextSibling.dataset,l)var m=l.dgst;return l=m,l!==""&&(a=Error(o(419)),a.stack="",a.digest=l,is({value:a,source:null,stack:null})),Lu(e,t,r)}if(rt||zl(e,t,r,!1),l=(r&e.childLanes)!==0,rt||l){if(cl.current!==null)return Lu(e,t,r);if(l=Ke,l!==null&&(a=Xo(l,r),a!==0&&a!==c.retryLane))throw c.retryLane=a,Bl(e,a),Dt(l,e,a),Yc;return Xr(s)||ai(),Lu(e,t,r)}return Xr(s)?(t.flags|=192,t.child=e.child,null):(e=c.treeContext,Ie=un(s.nextSibling),mt=t,Me=!0,tl=null,an=!1,e!==null&&Xd(t,e),t=Jc(t,a.children),t.flags|=134221824,t)}function d0(e,t,n){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),vu(e.return,t,n)}function f0(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Cu(n)===null&&(t=e),e=e.sibling}return t}function Vu(e,t,n,l,a,s){var c=e.memoizedState;c===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:a,treeForkCount:s}:(c.isBackwards=t,c.rendering=null,c.renderingStartTime=0,c.last=l,c.tail=n,c.tailMode=a,c.treeForkCount=s)}function Kc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Ic(e,t,n){var l=t.pendingProps,a=l.revealOrder,s=l.tail;l=l.children;var c=St.current;if(t.flags&128)return ps(t,c),null;var r=(c&2)!==0;if(r?(c=c&1|2,t.flags|=128):c&=1,ps(t,c),a==="backwards"&&e!==null?(Kc(e),dt(e,t,l,n),Kc(e)):dt(e,t,l,n),l=Me?us:0,!r&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&d0(e,n,t);else if(e.tag===19)d0(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=f0(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,Kc(t)),Vu(t,!0,a,null,s,l);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Cu(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Vu(t,!0,n,null,s,l);break;case"together":Vu(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:n=f0(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),Vu(t,!1,a,n,s,l)}return t.child}function h0(e,t,n){var l=t.pendingProps;return ll(t,t.type,l.value),dt(e,t,l.children,n),t.child}function Gn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ml|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(zl(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(o(153));if(t.child!==null){for(e=t.child,n=Un(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Un(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Fc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&gu(e)))}function Sb(e,t,n){switch(t.tag){case 3:G(t,t.stateNode.containerInfo),ll(t,it,e.memoizedState.cache),Ol();break;case 27:case 5:Ft(t);break;case 4:G(t,t.stateNode.containerInfo);break;case 10:ll(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Nc(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return rl(t),t.flags|=128,null;l=zl(e,t,n,!1);var a=t.child.childLanes;return l||(n&a)!==0?o0(e,t,n):(rl(t),e=Gn(e,t,n),e!==null?e.sibling:null)}rl(t);break;case 19:if(t.flags&128)return Ic(e,t,n);if(a=(e.flags&128)!==0,l=(n&t.childLanes)!==0,l||(zl(e,t,n,!1),l=(n&t.childLanes)!==0),a){if(l)return Ic(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),ps(t,St.current),l)break;return null;case 22:return t.lanes=0,a0(e,t,n,t.pendingProps);case 24:ll(t,it,e.memoizedState.cache)}return Gn(e,t,n)}function m0(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)rt=!0;else{if(!Fc(e,n)&&(t.flags&128)===0)return rt=!1,Sb(e,t,n);rt=(e.flags&131072)!==0}else rt=!1,Me&&(t.flags&1048576)!==0&&Gd(t,us,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=ql(t.elementType),t.type=e,typeof e=="function")ac(e)?(l=Yl(e,l),t.tag=1,t=c0(null,t,e,l,n)):(t.tag=0,t=Gc(null,t,e,l,n));else{if(e!=null){var a=e.$$typeof;if(a===j){t.tag=11,t=t0(null,t,e,l,n);break e}else if(a===ie){t.tag=14,t=n0(null,t,e,l,n);break e}else if(a===W){t.tag=10,t.type=e,t=h0(null,t,n);break e}}throw t=ce(e)||e,Error(o(306,t,""))}}return t;case 0:return Gc(e,t,t.type,t.pendingProps,n);case 1:return l=t.type,a=Yl(l,t.pendingProps),c0(e,t,l,a,n);case 3:e:{if(G(t,t.stateNode.containerInfo),e===null)throw Error(o(387));l=t.pendingProps;var s=t.memoizedState;a=s.element,yc(e,t),ms(t,l,null,n);var c=t.memoizedState;if(l=c.cache,ll(t,it,l),l!==s.cache&&dc(t,[it],n,!0),hs(),l=c.element,s.isDehydrated)if(s={element:l,isDehydrated:!1,cache:c.cache},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){t=r0(e,t,l,n);break e}else if(l!==a){a=tn(Error(o(424)),t),is(a),t=r0(e,t,l,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ie=un(e.firstChild),mt=t,Me=!0,tl=null,an=!0,n=lf(t,null,l,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Ol(),l===a){t=Gn(e,t,n);break e}dt(e,t,l,n)}t=t.child}return t;case 26:return _a(e,t),e===null?(n=qh(t.type,null,t.pendingProps,null))?t.memoizedState=n:Me||(t.stateNode=vh(t.type,t.pendingProps,Et.current,t)):t.memoizedState=qh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ft(t),e===null&&Me&&(l=t.stateNode=zh(t.type,t.pendingProps,Et.current),mt=t,an=!0,a=Ie,vl(t.type)?(Zr=a,Ie=un(l.firstChild)):Ie=a),dt(e,t,t.pendingProps.children,n),_a(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Me&&((a=l=Ie)&&(l=my(l,t.type,t.pendingProps,an),l!==null?(t.stateNode=l,mt=t,Ie=un(l.firstChild),an=!1,a=!0):a=!1),a||nl(t)),Ft(t),a=t.type,s=t.pendingProps,c=e!==null?e.memoizedProps:null,l=s.children,Ur(a,s)?l=null:c!==null&&Ur(a,c)&&(t.flags|=32),t.memoizedState!==null&&(a=Ec(e,t,rb,null,null,n),$a._currentValue=a),_a(e,t),dt(e,t,l,n),t.child;case 6:return e===null&&Me&&((e=n=Ie)&&(n=py(n,t.pendingProps,an),n!==null?(t.stateNode=n,mt=t,Ie=null,e=!0):e=!1),e||nl(t)),null;case 13:return o0(e,t,n);case 4:return G(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=Vl(t,null,l,n):dt(e,t,l,n),t.child;case 11:return t0(e,t,t.type,t.pendingProps,n);case 7:return l=t.pendingProps,_a(e,t),dt(e,t,l,n),t.child;case 8:return dt(e,t,t.pendingProps.children,n),t.child;case 12:return dt(e,t,t.pendingProps.children,n),t.child;case 10:return h0(e,t,n);case 9:return a=t.type._context,l=t.pendingProps.children,Dl(t),a=vt(a),l=l(a),t.flags|=1,dt(e,t,l,n),t.child;case 14:return n0(e,t,t.type,t.pendingProps,n);case 15:return l0(e,t,t.type,t.pendingProps,n);case 19:return Ic(e,t,n);case 31:return vb(e,t,n);case 22:return a0(e,t,n,t.pendingProps);case 24:return Dl(t),l=vt(it),e===null?(a=mc(),a===null&&(a=Ke,s=fc(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=n),a=s),t.memoizedState={parent:l,cache:a},bc(t),ll(t,it,a)):((e.lanes&n)!==0&&(yc(e,t),ms(t,null,null,n),hs()),a=e.memoizedState,s=t.memoizedState,a.parent!==l?(a={parent:l,cache:l},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ll(t,it,l)):(l=s.cache,ll(t,it,l),l!==a.cache&&dc(t,[it],n,!0))),dt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:Me&&bu(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:_a(e,t),dt(e,t,l.children,n),t.child;case 29:throw t.pendingProps}throw Error(o(156,t.tag))}function Xn(e){e.flags|=4}function Pc(e,t,n,l,a){var s;if((s=(e.mode&32)!==0)&&(s=n===null?Yh(t,l):Yh(t,l)&&(l.src!==n.src||l.srcSet!==n.srcSet)),s){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(K0())e.flags|=8192;else throw Ll=wu,pc}else e.flags&=-16777217}function p0(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Gh(t))if(K0())e.flags|=8192;else throw Ll=wu,pc}function $u(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?$o():536870912,e.lanes|=t,ja|=t)}function Ss(e,t){if(!Me)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Fe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,l=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags&1206910976,l|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags,l|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=l,e.childLanes=n,t}function xb(e,t,n){var l=t.pendingProps;switch(ic(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Fe(t),null;case 1:return Fe(t),null;case 3:return n=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Vn(it),Xe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ya(t)?Xn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,rc())),Fe(t),null;case 26:var a=t.type,s=t.memoizedState;return e===null?(Xn(t),s!==null?(Fe(t),p0(t,s)):(Fe(t),Pc(t,a,null,l,n))):s?s!==e.memoizedState?(Xn(t),Fe(t),p0(t,s)):(Fe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&Xn(t),Fe(t),Pc(t,a,e,l,n)),null;case 27:if(At(t),n=Et.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Xn(t);else{if(!l){if(t.stateNode===null)throw Error(o(166));return Fe(t),t.subtreeFlags&=-33554433,null}e=et.current,ya(t)?Qd(t):(e=zh(a,l,n),t.stateNode=e,Xn(t))}return Fe(t),t.subtreeFlags&=-33554433,null;case 5:if(At(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Xn(t);else{if(!l){if(t.stateNode===null)throw Error(o(166));return Fe(t),t.subtreeFlags&=-33554433,null}if(s=et.current,ya(t))Qd(t);else{var c=Bs(Et.current);switch(s){case 1:s=c.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:s=c.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":s=c.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":s=c.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":s=c.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof l.is=="string"?c.createElement("select",{is:l.is}):c.createElement("select"),l.multiple?s.multiple=!0:l.size&&(s.size=l.size);break;default:s=typeof l.is=="string"?c.createElement(a,{is:l.is}):c.createElement(a)}}s[yt]=t,s[Bt]=l;e:for(c=t.child;c!==null;){if(c.tag===5||c.tag===6)s.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===t)break e;for(;c.sibling===null;){if(c.return===null||c.return===t)break e;c=c.return}c.sibling.return=c.return,c=c.sibling}t.stateNode=s;e:switch(Nt(s,a,l),a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&Xn(t)}}return Fe(t),t.subtreeFlags&=-33554433,Pc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&Xn(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(o(166));if(e=Et.current,ya(t)){if(e=t.stateNode,n=t.memoizedProps,l=null,a=mt,a!==null)switch(a.tag){case 27:case 5:l=a.memoizedProps}e[yt]=t,e=!!(e.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||mh(e.nodeValue,n)),e||nl(t,!0)}else e=Bs(e).createTextNode(l),e[yt]=t,t.stateNode=e}return Fe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(l=ya(t),n!==null){if(e===null){if(!l)throw Error(o(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(557));e[yt]=t}else Ol(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Fe(t),e=!1}else n=rc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Gt(t),t):(Gt(t),null);if((t.flags&128)!==0)throw Error(o(558))}return Fe(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ya(t),l!==null&&l.dehydrated!==null){if(e===null){if(!a)throw Error(o(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(o(317));a[yt]=t}else Ol(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Fe(t),a=!1}else a=rc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Gt(t),t):(Gt(t),null)}return Gt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=l!==null,e=e!==null&&e.memoizedState!==null,n&&(l=t.child,a=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(a=l.alternate.memoizedState.cachePool.pool),s=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(s=l.memoizedState.cachePool.pool),s!==a&&(l.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),$u(t,t.updateQueue),Fe(t),null);case 4:return Xe(),e===null&&Or(t.stateNode.containerInfo),t.flags|=67108864,Fe(t),null;case 10:return Vn(t.type),Fe(t),null;case 19:if(wc(t),l=t.memoizedState,l===null)return Fe(t),null;if(a=(t.flags&128)!==0,s=l.rendering,s===null)if(a)Ss(l,!1);else{if(at!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=Cu(e),s!==null){for(t.flags|=128,Ss(l,!1),e=s.updateQueue,t.updateQueue=e,$u(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Vd(n,e),n=n.sibling;return ps(t,St.current&1|2),Me&&qn(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&qt()>ei&&(t.flags|=128,a=!0,Ss(l,!1),t.lanes=4194304)}else{if(!a)if(e=Cu(s),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,$u(t,e),Ss(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!s.alternate&&!Me)return Fe(t),null}else 2*qt()-l.renderingStartTime>ei&&n!==536870912&&(t.flags|=128,a=!0,Ss(l,!1),t.lanes=4194304);l.isBackwards?(s.sibling=t.child,t.child=s):(e=l.last,e!==null?e.sibling=s:t.child=s,l.last=s)}if(l.tail!==null){e=l.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=qt(),e.sibling=null,s=St.current,s=a?s&1|2:s&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!n||Me?ps(t,s):(n=s,ye(gt,t),ye(St,n),_t===null&&(_t=t)),Me&&qn(t,l.treeForkCount),e}return Fe(t),null;case 22:case 23:return Gt(t),xc(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(n&536870912)!==0&&(t.flags&128)===0&&(Fe(t),t.subtreeFlags&6&&(t.flags|=8192)):Fe(t),n=t.updateQueue,n!==null&&$u(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==n&&(t.flags|=2048),e!==null&&Ce(Ul),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Vn(it),Fe(t),null;case 25:return null;case 30:return t.flags|=33554432,Fe(t),null}throw Error(o(156,t.tag))}function Nb(e,t){switch(ic(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Vn(it),Xe(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return At(t),null;case 31:if(t.memoizedState!==null){if(Gt(t),t.alternate===null)throw Error(o(340));Ol()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Gt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(o(340));Ol()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return wc(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Xe(),null;case 10:return Vn(t.type),null;case 22:case 23:return Gt(t),xc(),e!==null&&Ce(Ul),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Vn(it),null;case 25:return null;default:return null}}function b0(e,t){switch(ic(t),t.tag){case 3:Vn(it),Xe();break;case 26:case 27:case 5:At(t);break;case 4:Xe();break;case 31:t.memoizedState!==null&&Gt(t);break;case 13:Gt(t);break;case 19:wc(t);break;case 10:Vn(t.type);break;case 22:case 23:Gt(t),xc(),e!==null&&Ce(Ul);break;case 24:Vn(it)}}function xs(e,t){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var a=l.next;n=a;do{if((n.tag&e)===e){l=void 0;var s=n.create,c=n.inst;l=s(),c.destroy=l}n=n.next}while(n!==a)}}catch(r){Ve(t,t.return,r)}}function dl(e,t,n){try{var l=t.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var s=a.next;l=s;do{if((l.tag&e)===e){var c=l.inst,r=c.destroy;if(r!==void 0){c.destroy=void 0,a=t;var m=n,g=r;try{g()}catch(E){Ve(a,m,E)}}}l=l.next}while(l!==s)}}catch(E){Ve(t,t.return,E)}}function y0(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{sf(t,n)}catch(l){Ve(e,e.return,l)}}}function v0(e,t,n){n.props=Yl(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(l){Ve(e,t,l)}}function wn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var a=e.stateNode,s=Dn(e.memoizedProps,a);(a.ref===null||a.ref.name!==s)&&(a.ref=Eh(s)),l=a.ref;break;case 7:if(e.stateNode===null){var c=new Kt(e);b(e.child,!1,fy,c,void 0,void 0),e.stateNode=c}l=e.stateNode;break;default:l=e.stateNode}typeof n=="function"?e.refCleanup=n(l):n.current=l}}catch(r){Ve(e,t,r)}}function xt(e,t){var n=e.ref,l=e.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(a){Ve(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){Ve(e,t,a)}else n.current=null}function Yu(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Bh(e.stateNode,t[n])}function g0(e){for(var t=e.return;t!==null&&(er(t)&&Bh(e.stateNode,t.stateNode),!Wc(t));)t=t.return}function Ns(e){for(var t=e.return;t!==null&&(er(t)&&hy(e.stateNode,t.stateNode),!Wc(t));)t=t.return}function Wc(e){return e.tag===5||e.tag===3||e.tag===27}function er(e){return e&&e.tag===7&&e.stateNode!==null}function tr(e){var t=e.type,n=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break e;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(a){Ve(e,e.return,a)}}function nr(e,t,n){try{var l=e.stateNode;Jb(l,e.type,n,t),l[Bt]=t}catch(a){Ve(e,e.return,a)}}function S0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&vl(e.type)||e.tag===4}function lr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||S0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&vl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ar(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Sn)),Yu(e,l),He=!0;else if(a!==4&&(a===27&&(Yu(e,l),l=null,vl(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(ar(e,t,n,l),e=e.sibling;e!==null;)ar(e,t,n,l),e=e.sibling}function Gu(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),Yu(e,l),He=!0;else if(a!==4&&(a===27&&(Yu(e,l),l=null,vl(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Gu(e,t,n,l),e=e.sibling;e!==null;)Gu(e,t,n,l),e=e.sibling}function x0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var l=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);Nt(t,l,n),t[yt]=e,t[Bt]=n}catch(s){Ve(e,e.return,s)}}var Xu=!1,Xt=null;function N0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Xu=!0)}var _n=null;function w0(){var e=_n;return _n=null,e}var Ot=0;function Ea(e,t,n,l,a){return Ot=0,_0(e.child,t,n,l,a)}function _0(e,t,n,l,a){for(var s=!1;e!==null;){if(e.tag===5){var c=e.stateNode;if(l!==null){var r=Vr(c);l.push(r),r.view&&(s=!0)}else s||Vr(c).view&&(s=!0);Xu=!0,wh(c,Ot===0?t:t+"_"+Ot,n),Ot++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||_0(e.child,t,n,l,a)&&(s=!0));e=e.sibling}return s}function En(e,t){for(;e!==null;)e.tag===5?_h(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||En(e.child,t)),e=e.sibling}function Qu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Qu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(o(544));var n=t.name;t=Hn(t.default,t.share),t!=="none"&&(Ea(e,n,t,null,!1)||En(e.child,!1))}e=e.sibling}}function sr(e,t){if(e.tag===30){var n=e.stateNode,l=e.memoizedProps,a=Dn(l,n),s=Hn(l.default,n.paired?l.share:l.enter);s!=="none"?Ea(e,a,s,null,!1)?(Qu(e),n.paired||t||Oa(e,l.onEnter)):En(e.child,!1):Qu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)sr(e,t),e=e.sibling;else Qu(e)}function ur(e){if(Xt!==null&&Xt.size!==0){var t=Xt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,l=n.name;if(l!=null&&l!=="auto"){var a=t.get(l);if(a!==void 0){var s=Hn(n.default,n.share);if(s!=="none"&&(Ea(e,l,s,null,!1)?(s=e.stateNode,a.paired=s,s.paired=a,Oa(e,n.onShare)):En(e.child,!1)),t.delete(l),t.size===0)break}}}ur(e)}e=e.sibling}}}function ir(e){if(e.tag===30){var t=e.memoizedProps,n=Dn(t,e.stateNode),l=Xt!==null?Xt.get(n):void 0,a=Hn(t.default,l!==void 0?t.share:t.exit);a!=="none"&&(Ea(e,n,a,null,!1)?l!==void 0?(a=e.stateNode,l.paired=a,a.paired=l,Xt.delete(n),Oa(e,t.onShare)):Oa(e,t.onExit):En(e.child,!1)),Xt!==null&&ur(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ir(e),e=e.sibling;else Xt!==null&&ur(e)}function E0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Dn(t,e.stateNode);t=Hn(t.default,t.update),e.flags&=-5,t!=="none"&&Ea(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&E0(e);e=e.sibling}}function cr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,En(e.child,!1))}cr(e)}e=e.sibling}}function Zu(e){if(e.tag===30)e.stateNode.paired=null,En(e.child,!1),cr(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Zu(e),e=e.sibling;else cr(e)}function A0(e){for(e=e.child;e!==null;)e.tag===30?En(e.child,!1):(e.subtreeFlags&33554432)!==0&&A0(e),e=e.sibling}function rr(e,t,n,l,a,s,c){for(var r=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(s!==null&&Ot<s.length){var g=s[Ot],E=Vr(m);(g.view||E.view)&&(r=!0);var O;if(O=(e.flags&4)===0)if(E.clip)O=!0;else{O=g.rect;var y=E.rect;O=O.y!==y.y||O.x!==y.x||O.height!==y.height||O.width!==y.width}O&&(e.flags|=4),E.abs?E=!g.abs:(g=g.rect,E=E.rect,E=g.height!==E.height||g.width!==E.width),E&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&wh(m,Ot===0?n:n+"_"+Ot,a),r&&(e.flags&4)!==0||(_n===null&&(_n=[]),_n.push(m,Ot===0?l:l+"_"+Ot,t.memoizedProps)),Ot++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c?e.flags|=t.flags&32:rr(e,t.child,n,l,a,s,c)&&(r=!0));t=t.sibling}return r}function C0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,l=e.stateNode,a=Dn(n,l),s=Hn(n.default,n.update),c;c=e.memoizedState,e.memoizedState=null,l=e;var r=e.child;Ot=0,a=rr(l,r,a,a,s,c,!1),(e.flags&4)!==0&&a&&Oa(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&C0(e);e=e.sibling}}var pt=!1,qe=!1,An=!1,or=!1,M0=typeof WeakSet=="function"?WeakSet:Set,bt=null,Cn=!1,ws=!1,Ju=!1,dr=!1;function wb(e,t,n){if(e=e.containerInfo,Dr=Ya,e=Bd(e),Fi(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var s=a.anchorOffset,c=a.focusNode;a=a.focusOffset;try{l.nodeType,c.nodeType}catch{l=null;break e}var r=0,m=-1,g=-1,E=0,O=0,y=e,_=null;t:for(;;){for(var Z;y!==l||s!==0&&y.nodeType!==3||(m=r+s),y!==c||a!==0&&y.nodeType!==3||(g=r+a),y.nodeType===3&&(r+=y.nodeValue.length),(Z=y.firstChild)!==null;)_=y,y=Z;for(;;){if(y===e)break t;if(_===l&&++E===s&&(m=r),_===c&&++O===a&&(g=r),(Z=y.nextSibling)!==null)break;y=_,_=y.parentNode}y=Z}l=m===-1||g===-1?null:{start:m,end:g}}else l=null}l=l||{start:0,end:0}}else l=null;for(Hr={focusedElem:e,selectionRange:l},Ya=!1,n=(n&335544064)===n,bt=t,t=n?9270:1024;bt!==null;){if(e=bt,n&&(l=e.deletions,l!==null))for(s=0;s<l.length;s++)n&&ir(l[s]);if(e.alternate===null&&(e.flags&2)!==0)n&&N0(e),Ku(n);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&n&&ir(l),Ku(n);continue}else if(l!==null&&l.memoizedState!==null){n&&N0(e),Ku(n);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,bt=l):(n&&E0(e),Ku(n))}}Xt=null}function Ku(e){for(;bt!==null;){var t=bt,n=e,l=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&l!==null){n=void 0,a=l.memoizedProps,l=l.memoizedState;var s=t.stateNode;try{var c=Yl(t.type,a);n=s.getSnapshotBeforeUpdate(c,l),s.__reactInternalSnapshotBeforeUpdate=n}catch(r){Ve(t,t.return,r)}}break;case 3:if((a&1024)!==0){if(l=t.stateNode.containerInfo,n=l.nodeType,n===9)Gr(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Gr(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&l!==null&&(n=Dn(l.memoizedProps,l.stateNode),a=t.memoizedProps,a=Hn(a.default,a.update),a!=="none"&&Ea(l,n,a,l.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(o(163))}if(l=t.sibling,l!==null){l.return=t.return,bt=l;break}bt=t.return}}function j0(e,t,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:Mn(e,n),l&4&&xs(5,n);break;case 1:if(Mn(e,n),l&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(c){Ve(n,n.return,c)}else{var a=Yl(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(c){Ve(n,n.return,c)}}l&64&&y0(n),l&512&&wn(n,n.return);break;case 3:if(Mn(e,n),l&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{sf(e,t)}catch(c){Ve(n,n.return,c)}}break;case 27:t===null&&l&4&&x0(n);case 26:case 5:Mn(e,n),t===null&&l&4&&tr(n),l&512&&wn(n,n.return);break;case 12:Mn(e,n);break;case 31:Mn(e,n),l&4&&O0(e,n);break;case 13:Mn(e,n),l&4&&R0(e,n),l&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=zb.bind(null,n),by(e,n))));break;case 22:if(l=n.memoizedState!==null||pt,!l){var s=t!==null&&t.memoizedState!==null||qe;t=pt,a=qe,pt=l,(qe=s)&&!a?(l=2,(n.subtreeFlags&8772)!==0&&(l|=1),bn(e,n,l)):Mn(e,n),pt=t,qe=a}break;case 30:Mn(e,n),l&512&&wn(n,n.return);break;case 7:l&512&&wn(n,n.return);default:Mn(e,n)}}function fr(e,t){for(e=e.child;e!==null;)T0(e,t),e=e.sibling}function T0(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var l=n.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var a=e.stateNode,s=e.memoizedProps.style,c=s!=null&&s.hasOwnProperty("display")?s.display:null;a.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(m){Ve(e,e.return,m)}hr(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,He=!0}catch(m){Ve(e,e.return,m)}break;case 18:try{var r=e.stateNode;t?Nh(r,!0):Nh(e.stateNode,!1)}catch(m){Ve(e,e.return,m)}break;case 22:case 23:e.memoizedState===null&&fr(e,t);break;default:fr(e,t)}}function hr(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,l=t;switch(n.tag){case 4:T0(n,l);break e;case 22:n.memoizedState===null&&hr(n,l);break e;default:hr(n,l)}}e=e.sibling}}function B0(e){var t=e.alternate;t!==null&&(e.alternate=null,B0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&eu(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var We=null,Rt=!1;function mn(e,t,n){for(n=n.child;n!==null;)k0(e,t,n),n=n.sibling}function k0(e,t,n){if(Lt&&typeof Lt.onCommitFiberUnmount=="function")try{Lt.onCommitFiberUnmount(Qa,n)}catch{}switch(n.tag){case 26:qe||xt(n,t),mn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!qe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:qe||xt(n,t),Ns(n);var l=We,a=Rt;vl(n.type)&&(We=n.stateNode,Rt=!1),mn(e,t,n),Dh(n.stateNode,n.type,n.memoizedProps),We=l,Rt=a;break;case 5:qe||xt(n,t),Ns(n);case 6:if(n.tag===6&&Ns(n),l=We,a=Rt,We=null,mn(e,t,n),We=l,Rt=a,We!==null)if(Rt)try{(We.nodeType===9?We.body:We.nodeName==="HTML"?We.ownerDocument.body:We).removeChild(n.stateNode),He=!0}catch(s){Ve(n,t,s)}else try{We.removeChild(n.stateNode),He=!0}catch(s){Ve(n,t,s)}break;case 18:We!==null&&(Rt?(e=We,xh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Ga(e)):xh(We,n.stateNode));break;case 4:l=We,a=Rt,We=n.stateNode.containerInfo,Rt=!0,mn(e,t,n),We=l,Rt=a;break;case 0:case 11:case 14:case 15:dl(2,n,t),qe||dl(4,n,t),mn(e,t,n);break;case 1:qe||(xt(n,t),l=n.stateNode,typeof l.componentWillUnmount=="function"&&v0(n,t,l)),mn(e,t,n);break;case 21:mn(e,t,n);break;case 22:qe=(l=qe)||n.memoizedState!==null,mn(e,t,n),qe=l;break;case 30:xt(n,t),mn(e,t,n);break;case 7:qe||xt(n,t),mn(e,t,n);break;default:mn(e,t,n)}}function O0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ga(e)}catch(n){Ve(t,t.return,n)}}}function R0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ga(e)}catch(n){Ve(t,t.return,n)}}function _b(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new M0),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new M0),t;default:throw Error(o(435,e.tag))}}function Iu(e,t){var n=_b(e);t.forEach(function(l){if(!n.has(l)){n.add(l);var a=Db.bind(null,e,l);l.then(a,a)}})}function jt(e,t,n){var l=t.deletions;if(l!==null)for(var a=0;a<l.length;a++){var s=l[a],c=e,r=t,m=r;e:for(;m!==null;){switch(m.tag){case 27:if(vl(m.type)){We=m.stateNode,Rt=!1;break e}break;case 5:We=m.stateNode,Rt=!1;break e;case 3:case 4:We=m.stateNode.containerInfo,Rt=!0;break e}m=m.return}if(We===null)throw Error(o(160));k0(c,r,s),We=null,Rt=!1,c=s.alternate,c!==null&&(c.return=null),s.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)z0(t,e,n),t=t.sibling}var pn=null;function z0(e,t,n){var l=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var s=0;s<l.length;s++){var c=l[s];c.ref.impl=c.nextImpl}jt(t,e,n),Tt(e),a&4&&(dl(3,e,e.return),xs(3,e),dl(5,e,e.return));break;case 1:jt(t,e,n),Tt(e),a&512&&(qe||l===null||xt(l,l.return)),a&64&&pt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(s=pn,jt(t,e,n),Tt(e),a&512&&(qe||l===null||xt(l,l.return)),a&4)if(a=l!==null?l.memoizedState:null,n=e.memoizedState,l===null)if(n===null)if(e.stateNode===null)if(pt)e.stateNode=vh(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=s.ownerDocument||s;t:switch(t){case"title":l=a.getElementsByTagName("title")[0],(!l||l[Ka]||l[yt]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(t),a.head.insertBefore(l,a.querySelector("head > title"))),Nt(l,t,n),l[yt]=e,ht(l),t=l;break e;case"link":if(s=$h("link","href",a).get(t+(n.href||""))){for(c=0;c<s.length;c++)if(l=s[c],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break t}}l=a.createElement(t),Nt(l,t,n),a.head.appendChild(l);break;case"meta":if(s=$h("meta","content",a).get(t+(n.content||""))){for(c=0;c<s.length;c++)if(l=s[c],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){s.splice(c,1);break t}}l=a.createElement(t),Nt(l,t,n),a.head.appendChild(l);break;default:throw Error(o(468,t))}l[yt]=e,ht(l),t=l}e.stateNode=t}else pt||Fr(s,e.type,e.stateNode);else e.stateNode=Vh(s,n,e.memoizedProps);else a!==n?(a===null?(t=l.stateNode,t===null||qe||t.parentNode.removeChild(t)):a.count--,n===null?pt||Fr(s,e.type,e.stateNode):Vh(s,n,e.memoizedProps)):n===null&&e.stateNode!==null&&nr(e,e.memoizedProps,l.memoizedProps);break;case 27:jt(t,e,n),Tt(e),a&512&&(qe||l===null||xt(l,l.return)),l!==null&&a&4&&nr(e,e.memoizedProps,l.memoizedProps);break;case 5:if(s=An,An=!1,jt(t,e,n),An=s,Tt(e),a&512&&(qe||l===null||xt(l,l.return)),e.flags&32){t=e.stateNode;try{ia(t,""),He=!0}catch(E){Ve(e,e.return,E)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,nr(e,t,l!==null?l.memoizedProps:t)),a&1024&&(or=!0);break;case 6:if(jt(t,e,n),Tt(e),a&4){if(e.stateNode===null)throw Error(o(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,He=!0}catch(E){Ve(e,e.return,E)}}break;case 3:if(He=!1,di=null,s=pn,pn=ks(t.containerInfo),jt(t,e,n),pn=s,Tt(e),a&4&&l!==null&&l.memoizedState.isDehydrated)try{Ga(t.containerInfo)}catch(E){Ve(e,e.return,E)}or&&(or=!1,D0(e)),He=!1;break;case 4:a=An,An=pt,l=td(),s=pn,pn=ks(e.stateNode.containerInfo),jt(t,e,n),Tt(e),pn=s,He&&ws&&(Ju=!0),He=l,An=a;break;case 12:jt(t,e,n),Tt(e);break;case 31:jt(t,e,n),Tt(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Iu(e,t)));break;case 13:jt(t,e,n),Tt(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Wu=qt()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Iu(e,t)));break;case 22:s=e.memoizedState!==null,c=l!==null&&l.memoizedState!==null;var r=pt,m=qe,g=An;pt=r||s,An=g||s,qe=m||c,jt(t,e,n),qe=m,An=g,pt=r,Tt(e),a&8192&&(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,!s||l===null||c||pt||qe||(t=c||qe,n=pt,l=qe,pt=s||pt,qe=t,fl(e,2),pt=n,qe=l),!s&&An||fr(e,s)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Iu(e,n))));break;case 19:jt(t,e,n),Tt(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Iu(e,t)));break;case 30:a&512&&(qe||l===null||xt(l,l.return)),a=td(),s=ws,c=(n&335544064)===n,r=e.memoizedProps,ws=c&&Hn(r.default,r.update)!=="none",jt(t,e,n),Tt(e),c&&l!==null&&He&&(e.flags|=4),ws=s,He=a;break;case 21:break;case 7:a&512&&(qe||l===null||xt(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:jt(t,e,n),Tt(e)}}function Tt(e){var t=e.flags;if(t&2){try{for(var n,l=e.return;l!==null;){if(S0(l)){n=l;break}l=l.return}l=null;for(var a=e.return;a!==null;){if(er(a)){var s=a.stateNode;l===null?l=[s]:l.push(s)}if(Wc(a))break;a=a.return}var c=l;if(n==null)throw Error(o(160));switch(n.tag){case 27:var r=n.stateNode,m=lr(e);Gu(e,m,r,c);break;case 5:var g=n.stateNode;n.flags&32&&(ia(g,""),n.flags&=-33);var E=lr(e);Gu(e,E,g,c);break;case 3:case 4:var O=n.stateNode.containerInfo,y=lr(e);ar(e,y,O,c);break;default:throw Error(o(161))}}catch(_){Ve(e,e.return,_)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function D0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;D0(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ya=!0,t.reset(),Ya=!1),e=e.sibling}}function Aa(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)H0(t,e),t=t.sibling;else C0(t)}function H0(e,t){var n=e.alternate;if(n===null)sr(e,!1);else switch(e.tag){case 3:if(dr=Cn=!1,w0(),Aa(t,e),!Cn&&!Ju){if(e=_n,e!==null)for(var l=0;l<e.length;l+=3){n=e[l];var a=e[l+1];_h(n,e[l+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),dr=!0}_n=null;break;case 5:Aa(t,e);break;case 4:l=Cn,Cn=!1,Aa(t,e),Cn&&(Ju=!0),Cn=l;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?sr(e,!1):Aa(t,e));break;case 30:l=Cn,a=w0(),Cn=!1,Aa(t,e),Cn&&(e.flags|=4);var s=e.memoizedProps,c=e.stateNode;t=Dn(s,c),c=Dn(n.memoizedProps,c);var r=Hn(s.default,s.update);r==="none"?t=!1:(s=n.memoizedState,n.memoizedState=null,n=e.child,Ot=0,t=rr(e,n,t,c,r,s,!0),Ot!==(s===null?0:s.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Oa(e,e.memoizedProps.onUpdate),_n=a):a!==null&&(a.push.apply(a,_n),_n=a),Cn=(e.flags&32)!==0?!0:l;break;default:Aa(t,e)}}function Mn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)j0(e,t.alternate,t),t=t.sibling}function fl(e,t){for(e=e.child;e!==null;){var n=e,l=t;switch(n.tag){case 0:case 11:case 14:case 15:dl(4,n,n.return),fl(n,l);break;case 1:xt(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&v0(n,n.return,a),fl(n,l);break;case 27:(l&2)!==0&&Dh(n.stateNode,n.type,n.memoizedProps);case 5:xt(n,n.return),n.tag!==5&&n.tag!==27||Ns(n),fl(n,l);break;case 6:Ns(n);break;case 26:xt(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||qe||a.parentNode.removeChild(a),fl(n,l);break;case 22:n.memoizedState===null&&fl(n,l);break;case 30:xt(n,n.return),fl(n,l);break;case 7:xt(n,n.return);default:fl(n,l)}e=e.sibling}}function bn(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var l=t.alternate,a=e,s=t,c=s.flags,r=(n&1)!==0;switch(s.tag){case 0:case 11:case 15:bn(a,s,n),xs(4,s);break;case 1:if(bn(a,s,n),l=s,a=l.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(E){Ve(l,l.return,E)}if(l=s,a=l.updateQueue,a!==null){var m=l.stateNode;try{var g=a.shared.hiddenCallbacks;if(g!==null)for(a.shared.hiddenCallbacks=null,a=0;a<g.length;a++)af(g[a],m)}catch(E){Ve(l,l.return,E)}}r&&c&64&&y0(s),wn(s,s.return);break;case 27:(n&2)!==0&&x0(s);case 5:s.tag!==5&&s.tag!==27||g0(s),bn(a,s,n),r&&l===null&&c&4&&tr(s),wn(s,s.return);break;case 6:g0(s);break;case 26:m=s.stateNode,s.memoizedState!==null||m===null||pt||Fr(ks(m.ownerDocument),s.type,m),bn(a,s,n),r&&l===null&&c&4&&tr(s),wn(s,s.return);break;case 12:bn(a,s,n);break;case 31:bn(a,s,n),r&&c&4&&O0(a,s);break;case 13:bn(a,s,n),r&&c&4&&R0(a,s);break;case 22:s.memoizedState===null&&bn(a,s,n),wn(s,s.return);break;case 30:bn(a,s,n),wn(s,s.return);break;case 7:wn(s,s.return);default:bn(a,s,n)}t=t.sibling}}function mr(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&cs(n))}function pr(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&cs(e))}function sn(e,t,n,l){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)U0(e,t,n,l),t=t.sibling;else a&&A0(t)}function U0(e,t,n,l){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Zu(t);var s=t.flags;switch(t.tag){case 0:case 11:case 15:sn(e,t,n,l),s&2048&&xs(9,t);break;case 1:sn(e,t,n,l);break;case 3:sn(e,t,n,l),a&&dr&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),s&2048&&(s=null,t.alternate!==null&&(s=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==s&&(t.refCount++,s!=null&&cs(s)));break;case 12:if(s&2048){sn(e,t,n,l),s=t.stateNode;try{var c=t.memoizedProps,r=c.id,m=c.onPostCommit;typeof m=="function"&&m(r,t.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(g){Ve(t,t.return,g)}}else sn(e,t,n,l);break;case 31:sn(e,t,n,l);break;case 13:sn(e,t,n,l);break;case 23:break;case 22:c=t.stateNode,r=t.alternate,t.memoizedState!==null?(a&&r!==null&&r.memoizedState===null&&Zu(r),c._visibility&2?sn(e,t,n,l):_s(e,t)):(a&&r!==null&&r.memoizedState!==null&&Zu(t),c._visibility&2?sn(e,t,n,l):(c._visibility|=2,Ca(e,t,n,l,(t.subtreeFlags&10256)!==0||!1))),s&2048&&mr(r,t);break;case 24:sn(e,t,n,l),s&2048&&pr(t.alternate,t);break;case 30:a&&(s=t.alternate,s!==null&&(En(s.child,!0),En(t.child,!0))),sn(e,t,n,l);break;default:sn(e,t,n,l)}}function Ca(e,t,n,l,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var s=e,c=t,r=n,m=l,g=c.flags;switch(c.tag){case 0:case 11:case 15:Ca(s,c,r,m,a),xs(8,c);break;case 23:break;case 22:var E=c.stateNode;c.memoizedState!==null?E._visibility&2?Ca(s,c,r,m,a):_s(s,c):(E._visibility|=2,Ca(s,c,r,m,a)),a&&g&2048&&mr(c.alternate,c);break;case 24:Ca(s,c,r,m,a),a&&g&2048&&pr(c.alternate,c);break;default:Ca(s,c,r,m,a)}t=t.sibling}}function _s(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,l=t,a=l.flags;switch(l.tag){case 22:_s(n,l),a&2048&&mr(l.alternate,l);break;case 24:_s(n,l),a&2048&&pr(l.alternate,l);break;default:_s(n,l)}t=t.sibling}}var Gl=8192;function Xl(e,t,n){if(e.subtreeFlags&Gl)for(e=e.child;e!==null;)q0(e,t,n),e=e.sibling}function q0(e,t,n){switch(e.tag){case 26:Xl(e,t,n),e.flags&Gl&&(e.memoizedState!==null?Ty(n,pn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Qh(n,e)));break;case 5:Xl(e,t,n),e.flags&Gl&&(e=e.stateNode,(t&335544128)===t&&Qh(n,e));break;case 3:case 4:var l=pn;pn=ks(e.stateNode.containerInfo),Xl(e,t,n),pn=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Gl,Gl=16777216,Xl(e,t,n),Gl=l):Xl(e,t,n));break;case 30:if((e.flags&Gl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var a=e.stateNode;a.paired=null,Xt===null&&(Xt=new Map),Xt.set(l,a)}Xl(e,t,n);break;default:Xl(e,t,n)}}function L0(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Es(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];bt=l,$0(l,e)}L0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)V0(e),e=e.sibling}function V0(e){switch(e.tag){case 0:case 11:case 15:Es(e),e.flags&2048&&dl(9,e,e.return);break;case 3:Es(e);break;case 12:Es(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Fu(e)):Es(e);break;default:Es(e)}}function Fu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];bt=l,$0(l,e)}L0(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:dl(8,t,t.return),Fu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Fu(t));break;default:Fu(t)}e=e.sibling}}function $0(e,t){for(;bt!==null;){var n=bt;switch(n.tag){case 0:case 11:case 15:dl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:cs(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,bt=l;else e:for(n=e;bt!==null;){l=bt;var a=l.sibling,s=l.return;if(B0(l),l===n){bt=null;break e}if(a!==null){a.return=s,bt=a;break e}bt=s}}}var Eb={getCacheForType:function(e){var t=vt(it),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return vt(it).controller.signal}},Ab=typeof WeakMap=="function"?WeakMap:Map,Ue=0,Ke=null,ke=null,Re=0,Le=0,Qt=null,hl=!1,Ma=!1,br=!1,Qn=0,at=0,ml=0,Ql=0,Pu=0,Zt=0,ja=0,As=null,zt=null,yr=!1,Wu=0,Y0=0,ei=1/0,ti=null,pl=null,nt=0,yn=null,Zl=null,jn=0,vr=0,gr=null,G0=null,Ta=null,Ba=null,ka=null,Cs=0,ni=null;function Jt(){return(Ue&2)!==0&&Re!==0?Re&-Re:I.T!==null?jr():Qo()}function X0(){if(Zt===0)if((Re&536870912)===0||Me){var e=Is;Is<<=1,(Is&3932160)===0&&(Is=262144),Zt=e}else Zt=536870912;return e=gt.current,e!==null&&(e.flags|=32),Zt}function Oa(e,t){if(t!=null){var n=e.stateNode,l=n.ref;l===null&&(l=n.ref=Eh(Dn(e.memoizedProps,n))),Ba===null&&(Ba=[]),Ba.push(t.bind(null,l))}}function Dt(e,t,n){(e===Ke&&(Le===2||Le===9)||e.cancelPendingCommit!==null)&&(Ra(e,0),bl(e,Re,Zt,!1)),Ja(e,n),((Ue&2)===0||e!==Ke)&&(e===Ke&&((Ue&2)===0&&(Ql|=n),at===4&&bl(e,Re,Zt,!1)),Tn(e))}function Q0(e,t,n){if((Ue&6)!==0)throw Error(o(327));var l=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Za(e,t),a=l?jb(e,t):xr(e,t,!0),s=l;do{if(a===0){Ma&&!l&&bl(e,t,0,!1);break}else{if(n=e.current.alternate,s&&!Cb(n)){a=xr(e,t,!1),s=!1;continue}if(a===2){if(s=t,e.errorRecoveryDisabledLanes&s)var c=0;else c=e.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){t=c;e:{var r=e;a=As;var m=r.current.memoizedState.isDehydrated;if(m&&(Ra(r,c).flags|=256),c=xr(r,c,!1),c!==2&&c!==6){if(br&&!m){r.errorRecoveryDisabledLanes|=s,Ql|=s,a=4;break e}s=zt,zt=a,s!==null&&(zt===null?zt=s:zt.push.apply(zt,s))}a=c}if(s=!1,a!==2)continue}}if(a===1){Ra(e,0),bl(e,t,0,!0);break}e:{switch(l=e,s=a,s){case 0:case 1:throw Error(o(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:bl(l,t,Zt,!hl);break e;case 2:zt=null;break;case 3:case 5:break;default:throw Error(o(329))}if((t&62914560)===t&&(a=Wu+300-qt(),10<a)){if(bl(l,t,Zt,!hl),Ps(l,0,!0)!==0)break e;jn=t,l.timeoutHandle=Lr(Z0.bind(null,l,n,zt,ti,yr,t,Zt,Ql,ja,hl,s,"Throttled",-0,0),a);break e}Z0(l,n,zt,ti,yr,t,Zt,Ql,ja,hl,s,null,-0,0)}}break}while(!0);Tn(e)}function Z0(e,t,n,l,a,s,c,r,m,g,E,O,y,_){e.timeoutHandle=-1;var Z=t.subtreeFlags,ne=(s&335544064)===s;if(O=null,(ne||Z&8192||(Z&16785408)===16785408)&&(O={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Sn},Xt=null,q0(t,s,O),ne&&(Z=O,ne=e.containerInfo,ne=(ne.nodeType===9?ne:ne.ownerDocument).__reactViewTransition,ne!=null&&(Z.count++,Z.waitingForViewTransition=!0,Z=zs.bind(Z),ne.finished.then(Z,Z))),Z=(s&62914560)===s?Wu-qt():(s&4194048)===s?Y0-qt():0,Z=By(O,Z),Z!==null)){jn=s,e.cancelPendingCommit=Z(th.bind(null,e,t,s,n,l,a,c,r,m,g,E,O,null,y,_)),bl(e,s,c,!g);return}th(e,t,s,n,l,a,c,r,m,g,E,O)}function Cb(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var a=n[l],s=a.getSnapshot;a=a.value;try{if(!Yt(s(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function bl(e,t,n,l){t=Vo(e,t),t&=~Pu,t&=~Ql,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var a=t;0<a;){var s=31-Vt(a),c=1<<s;l[s]=-1,a&=~c}n!==0&&Yo(e,n,t)}function li(){return(Ue&6)===0?(Ms(0),!1):!0}function Sr(){if(ke!==null){if(Le===0)var e=ke.return;else e=ke,Ln=Rl=null,Mc(e),Sa=null,ds=0,e=ke;for(;e!==null;)b0(e.alternate,e),e=e.return;ke=null}}function Ra(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,Fb(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),jn=0,Sr(),Ke=e,ke=n=Un(e.current,null),Re=t,Le=0,Qt=null,hl=!1,Ma=Za(e,t),br=!1,ja=Zt=Pu=Ql=ml=at=0,zt=As=null,yr=!1,Qn=Vo(e,t),du(),n}function J0(e,t){Ee=null,I.H=Du,t===ga||t===Nu?(t=ef(),Le=3):t===pc?(t=ef(),Le=4):Le=t===Yc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Qt=t,ke===null&&(at=1,Hu(e,tn(t,e.current)))}function K0(){var e=gt.current;return e===null?!0:(Re&4194048)===Re?_t===null:(Re&62914560)===Re||(Re&536870912)!==0?e===_t:!1}function I0(){var e=I.H;return I.H=Du,e===null?Du:e}function F0(){var e=I.A;return I.A=Eb,e}function ai(){at=4,hl||(Re&4194048)!==Re&&gt.current!==null||(Ma=!0),(ml&134217727)===0&&(Ql&134217727)===0||Ke===null||bl(Ke,Re,Zt,!1)}function xr(e,t,n){var l=Ue;Ue|=2;var a=I0(),s=F0();(Ke!==e||Re!==t)&&(ti=null,Ra(e,t)),t=!1;var c=at;e:do try{if(Le!==0&&ke!==null){var r=ke,m=Qt;switch(Le){case 8:Sr(),c=6;break e;case 3:case 2:case 9:case 6:gt.current===null&&(t=!0);var g=Le;if(Le=0,Qt=null,za(e,r,m,g),n&&Ma){c=0;break e}break;default:g=Le,Le=0,Qt=null,za(e,r,m,g)}}Mb(),c=at;break}catch(E){J0(e,E)}while(!0);return t&&e.shellSuspendCounter++,Ln=Rl=null,Ue=l,I.H=a,I.A=s,ke===null&&(Ke=null,Re=0,du()),c}function Mb(){for(;ke!==null;)P0(ke)}function jb(e,t){var n=Ue;Ue|=2;var l=I0(),a=F0();Ke!==e||Re!==t?(ti=null,ei=qt()+500,Ra(e,t)):Ma=Za(e,t);e:do try{if(Le!==0&&ke!==null){t=ke;var s=Qt;t:switch(Le){case 1:Le=0,Qt=null,za(e,t,s,1);break;case 2:case 9:if(Pd(s)){Le=0,Qt=null,W0(t);break}t=function(){Le!==2&&Le!==9||Ke!==e||(Le=7),Tn(e)},s.then(t,t);break e;case 3:Le=7;break e;case 4:Le=5;break e;case 7:Pd(s)?(Le=0,Qt=null,W0(t)):(Le=0,Qt=null,za(e,t,s,7));break;case 5:var c=null;switch(ke.tag){case 26:c=ke.memoizedState;case 5:case 27:var r=ke;if(c?Gh(c):r.stateNode.complete){Le=0,Qt=null;var m=r.sibling;if(m!==null)ke=m;else{var g=r.return;g!==null?(ke=g,si(g)):ke=null}break t}}Le=0,Qt=null,za(e,t,s,5);break;case 6:Le=0,Qt=null,za(e,t,s,6);break;case 8:Sr(),at=6;break e;default:throw Error(o(462))}}Tb();break}catch(E){J0(e,E)}while(!0);return Ln=Rl=null,I.H=l,I.A=a,Ue=n,ke!==null?0:(Ke=null,Re=0,du(),at)}function Tb(){for(;ke!==null&&!Zm();)P0(ke)}function P0(e){var t=m0(e.alternate,e,Qn);e.memoizedProps=e.pendingProps,t===null?si(e):ke=t}function W0(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=i0(n,t,t.pendingProps,t.type,void 0,Re);break;case 11:t=i0(n,t,t.pendingProps,t.type.render,t.ref,Re);break;case 5:Mc(t);var l=t;l===mt&&(Me?(yu(l),l.tag===5&&l.stateNode!=null&&(Ie=l.stateNode)):(yu(l),Me=!0));default:b0(n,t),t=ke=Vd(t,Qn),t=m0(n,t,Qn)}e.memoizedProps=e.pendingProps,t===null?si(e):ke=t}function za(e,t,n,l){Ln=Rl=null,Mc(t),Sa=null,ds=0;var a=t.return;try{if(yb(e,a,t,n,Re)){at=1,Hu(e,tn(n,e.current)),ke=null;return}}catch(s){if(a!==null)throw ke=a,s;at=1,Hu(e,tn(n,e.current)),ke=null;return}t.flags&32768?(Me||l===1?e=!0:Ma||(Re&536870912)!==0?e=!1:(hl=e=!0,(l===2||l===9||l===3||l===6)&&(l=gt.current,l!==null&&l.tag===13&&(l.flags|=16384))),eh(t,e)):si(t)}function si(e){var t=e;do{if((t.flags&32768)!==0){eh(t,hl);return}e=t.return;var n=xb(t.alternate,t,Qn);if(n!==null){ke=n;return}if(t=t.sibling,t!==null){ke=t;return}ke=t=e}while(t!==null);at===0&&(at=5)}function eh(e,t){do{var n=Nb(e.alternate,e);if(n!==null){n.flags&=32767,ke=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ke=e;return}ke=e=n}while(e!==null);at=6,ke=null}function th(e,t,n,l,a,s,c,r,m,g,E,O){e.cancelPendingCommit=null;do ui();while(nt!==0);if((Ue&6)!==0)throw Error(o(327));if(t!==null){if(t===e.current)throw Error(o(177));e===Ke&&(ke=Ke=null,Re=0),Zl=t,yn=e,jn=n,gr=a,G0=l,Bb(e,t,n,c,r,m,O)}}function Bb(e,t,n,l,a,s,c){var r=t.lanes|t.childLanes;if(vr=r,r|=nc,lp(e,n,r,l,a,s),Ba=null,(n&335544064)===n?(ka=sb(e),l=10262):(ka=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,Hb(Js,function(){return Er(),null})):(e.callbackNode=null,e.callbackPriority=0),Xu=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=I.T,I.T=null,a=se.p,se.p=2,s=Ue,Ue|=4;try{wb(e,t,n)}finally{Ue=s,se.p=a,I.T=l}}nt=1,Xu?Ta=ly(c,e.containerInfo,ka,Nr,wr,Ob,_r,Er,kb):(Nr(),wr(),_r())}function kb(e){if(nt!==0){var t=yn.onRecoverableError;t(e,{componentStack:null})}}function Ob(){nt===3&&(nt=0,H0(Zl,yn),nt=4)}function Nr(){if(nt===1){nt=0;var e=yn,t=Zl,n=jn,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=I.T,I.T=null;var a=se.p;se.p=2;var s=Ue;Ue|=4;try{ws=Ju=!1,z0(t,e,n),n=Hr;var c=Bd(e.containerInfo),r=n.focusedElem,m=n.selectionRange;if(c!==r&&r&&r.ownerDocument&&Td(r.ownerDocument.documentElement,r)){if(m!==null&&Fi(r)){var g=m.start,E=m.end;if(E===void 0&&(E=g),"selectionStart"in r)r.selectionStart=g,r.selectionEnd=Math.min(E,r.value.length);else{var O=r.ownerDocument||document,y=O&&O.defaultView||window;if(y.getSelection){var _=y.getSelection(),Z=r.textContent.length,ne=Math.min(m.start,Z),Ae=m.end===void 0?ne:Math.min(m.end,Z);!_.extend&&ne>Ae&&(c=Ae,Ae=ne,ne=c);var v=jd(r,ne),p=jd(r,Ae);if(v&&p&&(_.rangeCount!==1||_.anchorNode!==v.node||_.anchorOffset!==v.offset||_.focusNode!==p.node||_.focusOffset!==p.offset)){var w=O.createRange();w.setStart(v.node,v.offset),_.removeAllRanges(),ne>Ae?(_.addRange(w),_.extend(p.node,p.offset)):(w.setEnd(p.node,p.offset),_.addRange(w))}}}}for(O=[],_=r;_=_.parentNode;)_.nodeType===1&&O.push({element:_,left:_.scrollLeft,top:_.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<O.length;r++){var k=O[r];k.element.scrollLeft=k.left,k.element.scrollTop=k.top}}Ya=!!Dr,Hr=Dr=null}finally{Ue=s,se.p=a,I.T=l}}e.current=t,nt=2}}function wr(){if(nt===2){nt=0;var e=yn,t=Zl,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=I.T,I.T=null;var l=se.p;se.p=2;var a=Ue;Ue|=4;try{j0(e,t.alternate,t)}finally{Ue=a,se.p=l,I.T=n}}nt=3}}function _r(){if(nt===4||nt===3){nt=0;var e=Ta;Ta=null,Jm();var t=yn,n=Zl,l=jn,a=G0,s=(l&335544064)===l?10262:10256;if((n.subtreeFlags&s)!==0||(n.flags&s)!==0?nt=5:(nt=0,Zl=yn=null,nh(t,t.pendingLanes)),s=t.pendingLanes,s===0&&(pl=null),Oi(l),n=n.stateNode,Lt&&typeof Lt.onCommitFiberRoot=="function")try{Lt.onCommitFiberRoot(Qa,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=I.T,s=se.p,se.p=2,I.T=null;try{for(var c=t.onRecoverableError,r=0;r<a.length;r++){var m=a[r];c(m.value,{componentStack:m.stack})}}finally{I.T=n,se.p=s}}if(a=Ba,c=ka,ka=null,a!==null&&(Ba=null,c===null&&(c=[]),e!==null))for(m=0;m<a.length;m++)n=(0,a[m])(c),n!==void 0&&e.finished.finally(n);(jn&3)!==0&&ui(),Tn(t),s=t.pendingLanes,(l&261930)!==0&&(s&42)!==0?t===ni?Cs++:(Cs=0,ni=t):(Cs=0,ni=null),Ms(0)}}function nh(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,cs(t)))}function ui(){return Ta!==null&&(Ta.skipTransition(),Ta=null),Nr(),wr(),_r(),Er()}function Er(){if(nt!==5)return!1;var e=yn,t=vr;vr=0;var n=Oi(jn),l=I.T,a=se.p;try{se.p=32>n?32:n,I.T=null,n=gr,gr=null;var s=yn,c=jn;if(nt=0,Zl=yn=null,jn=0,(Ue&6)!==0)throw Error(o(331));var r=Ue;if(Ue|=4,V0(s.current),U0(s,s.current,c,n),Ue=r,Ms(0,!1),Lt&&typeof Lt.onPostCommitFiberRoot=="function")try{Lt.onPostCommitFiberRoot(Qa,s)}catch{}return!0}finally{se.p=a,I.T=l,nh(e,t)}}function lh(e,t,n){t=tn(n,t),t=$c(e.stateNode,t,2),e=il(e,t,2),e!==null&&(Ja(e,2),Tn(e))}function Ve(e,t,n){if(e.tag===3)lh(e,e,n);else for(;t!==null;){if(t.tag===3){lh(t,e,n);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(pl===null||!pl.has(l))){e=tn(n,e),n=Wf(2),l=il(t,n,2),l!==null&&(e0(n,l,t,e),Ja(l,2),Tn(l));break}}t=t.return}}function Ar(e,t,n){var l=e.pingCache;if(l===null){l=e.pingCache=new Ab;var a=new Set;l.set(t,a)}else a=l.get(t),a===void 0&&(a=new Set,l.set(t,a));a.has(n)||(br=!0,a.add(n),e=Rb.bind(null,e,t,n),t.then(e,e))}function Rb(e,t,n){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ke===e&&(Re&n)===n&&((at===4||at===3&&(Re&62914560)===Re&&300>qt()-Wu)&&(Ue&2)===0?Ra(e,0):Pu|=n,ja===Re&&(ja=0)),Tn(e)}function ah(e,t){t===0&&(t=$o()),e=Bl(e,t),e!==null&&(Ja(e,t),Tn(e))}function zb(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ah(e,n)}function Db(e,t){var n=0;switch(e.tag){case 31:case 13:var l=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(o(314))}l!==null&&l.delete(t),ah(e,n)}function Hb(e,t){return Pt(e,t)}var Da=null,Ha=null,Cr=!1,ii=!1,Mr=!1,yl=0;function Tn(e){e!==Ha&&e.next===null&&(Ha===null?Da=Ha=e:Ha=Ha.next=e),ii=!0,Cr||(Cr=!0,qb())}function Ms(e,t){if(!Mr&&ii){Mr=!0;do for(var n=!1,l=Da;l!==null;){if(e!==0){var a=l.pendingLanes;if(a===0)var s=0;else{var c=l.suspendedLanes,r=l.pingedLanes;s=(1<<31-Vt(42|e)+1)-1,s&=a&~(c&~r),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,ch(l,s))}else s=Re,s=Ps(l,l===Ke?s:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(s&3)===0||Za(l,s)||(n=!0,ch(l,s));l=l.next}while(n);Mr=!1}}function Ub(){sh()}function sh(){ii=Cr=!1;var e=0;yl!==0&&Ib()&&(e=yl);for(var t=qt(),n=null,l=Da;l!==null;){var a=l.next,s=uh(l,t);s===0?(l.next=null,n===null?Da=a:n.next=a,a===null&&(Ha=n)):(n=l,(e!==0||(s&3)!==0)&&(ii=!0)),l=a}nt!==0&&nt!==5||Ms(e),yl!==0&&(yl=0)}function uh(e,t){for(var n=e.suspendedLanes,l=e.pingedLanes,a=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var c=31-Vt(s),r=1<<c,m=a[c];m===-1?((r&n)===0||(r&l)!==0)&&(a[c]=np(r,t)):m<=t&&(e.expiredLanes|=r),s&=~r}if(t=Ke,n=Re,n=Ps(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,n===0||e===t&&(Le===2||Le===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Ti(l),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Za(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(l!==null&&Ti(l),Oi(n)){case 2:case 8:n=qo;break;case 32:n=Js;break;case 268435456:n=Lo;break;default:n=Js}return l=ih.bind(null,e),n=Pt(n,l),e.callbackPriority=t,e.callbackNode=n,t}return l!==null&&l!==null&&Ti(l),e.callbackPriority=2,e.callbackNode=null,2}function ih(e,t){if(nt!==0&&nt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(ui()&&e.callbackNode!==n)return null;var l=Re;return l=Ps(e,e===Ke?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Q0(e,l,t),uh(e,qt()),e.callbackNode!=null&&e.callbackNode===n?ih.bind(null,e):null)}function ch(e,t){if(ui())return null;Q0(e,t,!0)}function qb(){Pb(function(){(Ue&6)!==0?Pt(Uo,Ub):sh()})}function jr(){if(yl===0){var e=Hl;e===0&&(e=Ks,Ks<<=1,(Ks&261888)===0&&(Ks=256)),yl=e}return yl}function rh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:lu(e)}function Lb(e,t,n,l,a){if(t==="submit"&&n&&n.stateNode===a){var s=rh((a[Bt]||null).action),c=l.submitter;c&&(t=(t=c[Bt]||null)?rh(t.formAction):c.getAttribute("formAction"),t!==null&&(s=t,c=null));var r=new iu("action","action",null,l,a);e.push({event:r,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(yl!==0){var m=new FormData(a,c);Hc(n,{pending:!0,data:m,method:a.method,action:s},null,m)}}else typeof s=="function"&&(r.preventDefault(),m=new FormData(a,c),Hc(n,{pending:!0,data:m,method:a.method,action:s},s,m))},currentTarget:a}]})}}for(var Tr=0;Tr<tc.length;Tr++){var Br=tc[Tr],Vb=Br.toLowerCase(),$b=Br[0].toUpperCase()+Br.slice(1);hn(Vb,"on"+$b)}hn(Rd,"onAnimationEnd"),hn(zd,"onAnimationIteration"),hn(Dd,"onAnimationStart"),hn("dblclick","onDoubleClick"),hn("focusin","onFocus"),hn("focusout","onBlur"),hn(Fp,"onTransitionRun"),hn(Pp,"onTransitionStart"),hn(Wp,"onTransitionCancel"),hn(Hd,"onTransitionEnd"),sa("onMouseEnter",["mouseout","mouseover"]),sa("onMouseLeave",["mouseout","mouseover"]),sa("onPointerEnter",["pointerout","pointerover"]),sa("onPointerLeave",["pointerout","pointerover"]),Ml("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ml("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ml("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ml("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ml("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ml("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var js="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Yb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(js));function oh(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var l=e[n],a=l.event;l=l.listeners;e:{var s=void 0;if(t)for(var c=l.length-1;0<=c;c--){var r=l[c],m=r.instance,g=r.currentTarget;if(r=r.listener,m!==s&&a.isPropagationStopped())break e;s=r,a.currentTarget=g;try{s(a)}catch(E){ou(E)}a.currentTarget=null,s=m}else for(c=0;c<l.length;c++){if(r=l[c],m=r.instance,g=r.currentTarget,r=r.listener,m!==s&&a.isPropagationStopped())break e;s=r,a.currentTarget=g;try{s(a)}catch(E){ou(E)}a.currentTarget=null,s=m}}}}function Oe(e,t){var n=t[Jo];n===void 0&&(n=t[Jo]=new Set);var l=e+"__bubble";n.has(l)||(dh(t,e,2,!1),n.add(l))}function kr(e,t,n){var l=0;t&&(l|=4),dh(n,e,l,t)}var ci="_reactListening"+Math.random().toString(36).slice(2);function Or(e){if(!e[ci]){e[ci]=!0,Fo.forEach(function(n){n!=="selectionchange"&&(Yb.has(n)||kr(n,!1,e),kr(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ci]||(t[ci]=!0,kr("selectionchange",!1,t))}}function dh(e,t,n,l){switch(em(t)){case 2:var a=zy;break;case 8:a=Dy;break;default:a=Wr}n=a.bind(null,t,n,e),a=void 0,!Vi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),l?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function Rr(e,t,n,l,a){var s=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var c=l.tag;if(c===3||c===4){var r=l.stateNode.containerInfo;if(r===a)break;if(c===4)for(c=l.return;c!==null;){var m=c.tag;if((m===3||m===4)&&c.stateNode.containerInfo===a)return;c=c.return}for(;r!==null;){if(c=Cl(r),c===null)return;if(m=c.tag,m===5||m===6||m===26||m===27){l=s=c;continue e}r=r.parentNode}}l=l.return}od(function(){var g=s,E=qi(n),O=[];e:{var y=Ud.get(e);if(y!==void 0){var _=iu,Z=e;switch(e){case"keypress":if(su(n)===0)break e;case"keydown":case"keyup":_=Cp;break;case"focusin":Z="focus",_=Xi;break;case"focusout":Z="blur",_=Xi;break;case"beforeblur":case"afterblur":_=Xi;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":_=hd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":_=pp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":_=kp;break;case Rd:case zd:case Dd:_=vp;break;case Hd:_=Rp;break;case"scroll":case"scrollend":_=hp;break;case"wheel":_=Dp;break;case"copy":case"cut":case"paste":_=Sp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":_=pd;break;case"submit":_=Tp;break;case"toggle":case"beforetoggle":_=Up}var ne=(t&4)!==0,Ae=!ne&&(e==="scroll"||e==="scrollend"),v=ne?y!==null?y+"Capture":null:y;ne=[];for(var p=g,w;p!==null;){var k=p;if(w=k.stateNode,k=k.tag,k!==5&&k!==26&&k!==27||w===null||v===null||(k=Fa(p,v),k!=null&&ne.push(Ts(p,k,w))),Ae)break;p=p.return}0<ne.length&&(y=new _(y,Z,null,n,E),O.push({event:y,listeners:ne}))}}if((t&7)===0){e:{if(_=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",_&&n!==Ui&&(Z=n.relatedTarget||n.fromElement)&&(Cl(Z)||Z[na]))break e;(y||_)&&(Z=E.window===E?E:(_=E.ownerDocument)?_.defaultView||_.parentWindow:window,y?(_=n.relatedTarget||n.toElement,y=g,_=_?Cl(_):null,_!==null&&(Ae=x(_),ne=_.tag,_!==Ae||ne!==5&&ne!==27&&ne!==6)&&(_=null)):(y=null,_=g),y!==_&&(ne=hd,k="onMouseLeave",v="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(ne=pd,k="onPointerLeave",v="onPointerEnter",p="pointer"),Ae=y==null?Z:Ia(y),w=_==null?Z:Ia(_),Z=new ne(k,p+"leave",y,n,E),Z.target=Ae,Z.relatedTarget=w,k=null,Cl(E)===g&&(ne=new ne(v,p+"enter",_,n,E),ne.target=w,ne.relatedTarget=Ae,k=ne),Ae=k,ne=y&&_?Q(y,_,Gb):null,y!==null&&fh(O,Z,y,ne,!1),_!==null&&Ae!==null&&fh(O,Ae,_,ne,!0)))}e:{if(y=g?Ia(g):window,_=y.nodeName&&y.nodeName.toLowerCase(),_==="select"||_==="input"&&y.type==="file")var ee=wd;else if(xd(y))if(_d)ee=Jp;else{ee=Qp;var ze=Xp}else _=y.nodeName,!_||_.toLowerCase()!=="input"||y.type!=="checkbox"&&y.type!=="radio"?g&&Hi(g.elementType)&&(ee=wd):ee=Zp;if(ee&&(ee=ee(e,g))){Nd(O,ee,n,E);break e}ze&&ze(e,y,g)}switch(ze=g?Ia(g):window,e){case"focusin":(xd(ze)||ze.contentEditable==="true")&&(da=ze,Pi=g,ss=null);break;case"focusout":ss=Pi=da=null;break;case"mousedown":Wi=!0;break;case"contextmenu":case"mouseup":case"dragend":Wi=!1,kd(O,n,E);break;case"selectionchange":if(Ip)break;case"keydown":case"keyup":kd(O,n,E)}var de;if(Zi)e:{switch(e){case"compositionstart":var pe="onCompositionStart";break e;case"compositionend":pe="onCompositionEnd";break e;case"compositionupdate":pe="onCompositionUpdate";break e}pe=void 0}else oa?gd(e,n)&&(pe="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(pe="onCompositionStart");pe&&(bd&&n.locale!=="ko"&&(oa||pe!=="onCompositionStart"?pe==="onCompositionEnd"&&oa&&(de=dd()):(Pn=E,$i="value"in Pn?Pn.value:Pn.textContent,oa=!0)),ze=ri(g,pe),0<ze.length&&(pe=new md(pe,e,null,n,E),O.push({event:pe,listeners:ze}),de?pe.data=de:(de=Sd(n),de!==null&&(pe.data=de)))),(de=Lp?Vp(e,n):$p(e,n))&&(pe=ri(g,"onBeforeInput"),0<pe.length&&(ze=new md("onBeforeInput","beforeinput",null,n,E),O.push({event:ze,listeners:pe}),ze.data=de)),Lb(O,e,g,n,E)}oh(O,t)})}function Ts(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ri(e,t){for(var n=t+"Capture",l=[];e!==null;){var a=e,s=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=Fa(e,n),a!=null&&l.unshift(Ts(e,a,s)),a=Fa(e,t),a!=null&&l.push(Ts(e,a,s))),e.tag===3)return l;e=e.return}return[]}function Gb(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function fh(e,t,n,l,a){for(var s=t._reactName,c=[];n!==null&&n!==l;){var r=n,m=r.alternate,g=r.stateNode;if(r=r.tag,m!==null&&m===l)break;r!==5&&r!==26&&r!==27||g===null||(m=g,a?(g=Fa(n,s),g!=null&&c.unshift(Ts(n,g,m))):a||(g=Fa(n,s),g!=null&&c.push(Ts(n,g,m)))),n=n.return}c.length!==0&&e.push({event:t,listeners:c})}var Xb=/\r\n?/g,Qb=/\u0000|\uFFFD/g;function hh(e){return(typeof e=="string"?e:""+e).replace(Xb,`
`).replace(Qb,"")}function mh(e,t){return t=hh(t),hh(e)===t}function $e(e,t,n,l,a,s){switch(n){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||ia(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&ia(e,""+l);else return;break;case"className":nu(e,"class",l);break;case"tabIndex":nu(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":nu(e,n,l);break;case"style":cd(e,l,s);return;case"data":if(t!=="object"){nu(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=lu(l),e.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(t!=="input"&&$e(e,t,"name",a.name,a,null),$e(e,t,"formEncType",a.formEncType,a,null),$e(e,t,"formMethod",a.formMethod,a,null),$e(e,t,"formTarget",a.formTarget,a,null)):($e(e,t,"encType",a.encType,a,null),$e(e,t,"method",a.method,a,null),$e(e,t,"target",a.target,a,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=lu(l),e.setAttribute(n,l);break;case"onClick":l!=null&&(e.onclick=Sn);return;case"onScroll":l!=null&&Oe("scroll",e);return;case"onScrollEnd":l!=null&&Oe("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(o(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(o(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}n=lu(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":l===!0?e.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(n,l):e.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(n):e.setAttribute(n,l);break;case"popover":Oe("beforetoggle",e),Oe("toggle",e),tu(e,"popover",l);break;case"xlinkActuate":Rn(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Rn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Rn(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Rn(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Rn(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Rn(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":tu(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=dp.get(n)||n,tu(e,n,l);else return}He=!0}function zr(e,t,n,l,a,s){switch(n){case"style":cd(e,l,s);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(o(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(o(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof l=="string")ia(e,l);else if(typeof l=="number"||typeof l=="bigint")ia(e,""+l);else return;break;case"onScroll":l!=null&&Oe("scroll",e);return;case"onScrollEnd":l!=null&&Oe("scrollend",e);return;case"onClick":l!=null&&(e.onclick=Sn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Po.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),s=n.slice(2,a?n.length-7:void 0),t=e[Bt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(s,t,a),typeof l=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(s,l,a);break e}He=!0,n in e?e[n]=l:l===!0?e.setAttribute(n,""):tu(e,n,l)}return}He=!0}function Nt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Oe("error",e),Oe("load",e);var l=!1,a=!1,s;for(s in n)if(n.hasOwnProperty(s)){var c=n[s];if(c!=null)switch(s){case"src":l=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:$e(e,t,s,c,n,null)}}a&&$e(e,t,"srcSet",n.srcSet,n,null),l&&$e(e,t,"src",n.src,n,null);return;case"input":Oe("invalid",e);var r=s=c=a=null,m=null,g=null;for(l in n)if(n.hasOwnProperty(l)){var E=n[l];if(E!=null)switch(l){case"name":a=E;break;case"type":c=E;break;case"checked":m=E;break;case"defaultChecked":g=E;break;case"value":s=E;break;case"defaultValue":r=E;break;case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(o(137,t));break;default:$e(e,t,l,E,n,null)}}ad(e,s,r,m,g,c,a,!1);return;case"select":Oe("invalid",e),l=c=s=null;for(a in n)if(n.hasOwnProperty(a)&&(r=n[a],r!=null))switch(a){case"value":s=r;break;case"defaultValue":c=r;break;case"multiple":l=r;default:$e(e,t,a,r,n,null)}t=s,n=c,e.multiple=!!l,t!=null?ua(e,!!l,t,!1):n!=null&&ua(e,!!l,n,!0);return;case"textarea":Oe("invalid",e),s=a=l=null;for(c in n)if(n.hasOwnProperty(c)&&(r=n[c],r!=null))switch(c){case"value":l=r;break;case"defaultValue":a=r;break;case"children":s=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(o(91));break;default:$e(e,t,c,r,n,null)}ud(e,l,a,s);return;case"option":for(m in n)if(n.hasOwnProperty(m)&&(l=n[m],l!=null))switch(m){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:$e(e,t,m,l,n,null)}return;case"dialog":Oe("beforetoggle",e),Oe("toggle",e),Oe("cancel",e),Oe("close",e);break;case"iframe":case"object":Oe("load",e);break;case"video":case"audio":for(l=0;l<js.length;l++)Oe(js[l],e);break;case"image":Oe("error",e),Oe("load",e);break;case"details":Oe("toggle",e);break;case"embed":case"source":case"link":Oe("error",e),Oe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in n)if(n.hasOwnProperty(g)&&(l=n[g],l!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:$e(e,t,g,l,n,null)}return;default:if(Hi(t)){for(E in n)n.hasOwnProperty(E)&&(l=n[E],l!==void 0&&zr(e,t,E,l,n,void 0));return}}for(r in n)n.hasOwnProperty(r)&&(l=n[r],l!=null&&$e(e,t,r,l,n,null))}var Zb={};function Jb(e,t,n,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,c=null,r=null,m=null,g=null,E=null;for(_ in n){var O=n[_];if(n.hasOwnProperty(_)&&O!=null)switch(_){case"checked":break;case"value":break;case"defaultValue":m=O;default:l.hasOwnProperty(_)||$e(e,t,_,null,l,O)}}for(var y in l){var _=l[y];if(O=n[y],l.hasOwnProperty(y)&&(_!=null||O!=null))switch(y){case"type":_!==O&&(He=!0),s=_;break;case"name":_!==O&&(He=!0),a=_;break;case"checked":_!==O&&(He=!0),g=_;break;case"defaultChecked":_!==O&&(He=!0),E=_;break;case"value":_!==O&&(He=!0),c=_;break;case"defaultValue":_!==O&&(He=!0),r=_;break;case"children":case"dangerouslySetInnerHTML":if(_!=null)throw Error(o(137,t));break;default:_!==O&&$e(e,t,y,_,l,O)}}zi(e,c,r,m,g,E,s,a);return;case"select":_=c=r=y=null;for(s in n)if(m=n[s],n.hasOwnProperty(s)&&m!=null)switch(s){case"value":break;case"multiple":_=m;default:l.hasOwnProperty(s)||$e(e,t,s,null,l,m)}for(a in l)if(s=l[a],m=n[a],l.hasOwnProperty(a)&&(s!=null||m!=null))switch(a){case"value":s!==m&&(He=!0),y=s;break;case"defaultValue":s!==m&&(He=!0),r=s;break;case"multiple":s!==m&&(He=!0),c=s;default:s!==m&&$e(e,t,a,s,l,m)}t=r,n=c,l=_,y!=null?ua(e,!!n,y,!1):!!l!=!!n&&(t!=null?ua(e,!!n,t,!0):ua(e,!!n,n?[]:"",!1));return;case"textarea":_=y=null;for(r in n)if(a=n[r],n.hasOwnProperty(r)&&a!=null&&!l.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:$e(e,t,r,null,l,a)}for(c in l)if(a=l[c],s=n[c],l.hasOwnProperty(c)&&(a!=null||s!=null))switch(c){case"value":a!==s&&(He=!0),y=a;break;case"defaultValue":a!==s&&(He=!0),_=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(o(91));break;default:a!==s&&$e(e,t,c,a,l,s)}sd(e,y,_);return;case"option":for(var Z in n)if(y=n[Z],n.hasOwnProperty(Z)&&y!=null&&!l.hasOwnProperty(Z))switch(Z){case"selected":e.selected=!1;break;default:$e(e,t,Z,null,l,y)}for(m in l)if(y=l[m],_=n[m],l.hasOwnProperty(m)&&y!==_&&(y!=null||_!=null))switch(m){case"selected":y!==_&&(He=!0),e.selected=y&&typeof y!="function"&&typeof y!="symbol";break;default:$e(e,t,m,y,l,_)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ne in n)y=n[ne],n.hasOwnProperty(ne)&&y!=null&&!l.hasOwnProperty(ne)&&$e(e,t,ne,null,l,y);for(g in l)if(y=l[g],_=n[g],l.hasOwnProperty(g)&&y!==_&&(y!=null||_!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(o(137,t));break;default:$e(e,t,g,y,l,_)}return;default:if(Hi(t)){for(var Ae in n)y=n[Ae],n.hasOwnProperty(Ae)&&y!==void 0&&!l.hasOwnProperty(Ae)&&zr(e,t,Ae,void 0,l,y);for(E in l)y=l[E],_=n[E],!l.hasOwnProperty(E)||y===_||y===void 0&&_===void 0||zr(e,t,E,y,l,_);return}}for(var v in n)y=n[v],n.hasOwnProperty(v)&&y!=null&&!l.hasOwnProperty(v)&&$e(e,t,v,null,l,y);for(O in l)y=l[O],_=n[O],!l.hasOwnProperty(O)||y===_||y==null&&_==null||$e(e,t,O,y,l,_)}function ph(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Kb(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var a=n[l],s=a.transferSize,c=a.initiatorType,r=a.duration;if(s&&r&&ph(c)){for(c=0,r=a.responseEnd,l+=1;l<n.length;l++){var m=n[l],g=m.startTime;if(g>r)break;var E=m.transferSize,O=m.initiatorType;E&&ph(O)&&(m=m.responseEnd,c+=E*(m<r?1:(r-g)/(m-g)))}if(--l,t+=8*(s+c)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Dr=null,Hr=null;function Bs(e){return e.nodeType===9?e:e.ownerDocument}function bh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function yh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function vh(e,t,n,l){return n=Bs(n).createElement(e),n[yt]=l,n[Bt]=t,Nt(n,e,t),ht(n),n}function Ur(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var qr=null;function Ib(){var e=window.event;return e&&e.type==="popstate"?e===qr?!1:(qr=e,!0):(qr=null,!1)}var Lr=typeof setTimeout=="function"?setTimeout:void 0,Fb=typeof clearTimeout=="function"?clearTimeout:void 0,gh=typeof Promise=="function"?Promise:void 0,Sh=typeof requestAnimationFrame=="function"?requestAnimationFrame:Lr,Pb=typeof queueMicrotask=="function"?queueMicrotask:typeof gh<"u"?function(e){return gh.resolve(null).then(e).catch(Wb)}:Lr;function Wb(e){setTimeout(function(){throw e})}function vl(e){return e==="head"}function xh(e,t){var n=t,l=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(l===0){e.removeChild(a),Ga(t);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")Jr(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Jr(n);for(var s=n.firstChild;s;){var c=s.nextSibling,r=s.nodeName;s[Ka]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=c}}else n==="body"&&Jr(e.ownerDocument.body);n=a}while(n);Ga(t)}function Nh(e,t){var n=e;e=0;do{var l=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=l}while(n)}function wh(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var a=l=0;a<t.length;a++){var s=t[a];0<s.width&&0<s.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function _h(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function ey(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Vr(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return ey(t,n,e)}function ty(e){return e.documentElement.clientHeight}function ny(e){this.addEventListener("load",e),this.addEventListener("error",e)}function ly(e,t,n,l,a,s,c,r,m){var g=t.nodeType===9?t:t.ownerDocument;try{var E=g.startViewTransition({update:function(){var y=g.defaultView,_=y.navigation&&y.navigation.transition,Z=g.fonts.status;l();var ne=[];if(Z==="loaded"&&(ty(g),g.fonts.status==="loading"&&ne.push(g.fonts.ready)),Z=ne.length,e!==null)for(var Ae=e.suspenseyImages,v=0,p=0;p<Ae.length;p++){var w=Ae[p];if(!w.complete){var k=w.getBoundingClientRect();if(0<k.bottom&&0<k.right&&k.top<y.innerHeight&&k.left<y.innerWidth){if(v+=Xh(w),v>fi){ne.length=Z;break}w=new Promise(ny.bind(w)),ne.push(w)}}}if(0<ne.length)return y=Promise.race([Promise.all(ne),new Promise(function(ee){return setTimeout(ee,500)})]).then(a,a),(_?Promise.allSettled([_.finished,y]):y).then(s,s);if(a(),_)return _.finished.then(s,s);s()},types:n});g.__reactViewTransition=E;var O=[];return E.ready.then(function(){for(var y=g.documentElement.getAnimations({subtree:!0}),_=0;_<y.length;_++){var Z=y[_],ne=Z.effect,Ae=ne.pseudoElement;if(Ae!=null&&Ae.startsWith("::view-transition")){O.push(Z),Z=ne.getKeyframes();for(var v=Ae=void 0,p=!0,w=0;w<Z.length;w++){var k=Z[w],ee=k.width;if(Ae===void 0)Ae=ee;else if(Ae!==ee){p=!1;break}if(ee=k.height,v===void 0)v=ee;else if(v!==ee){p=!1;break}delete k.width,delete k.height,k.transform==="none"&&delete k.transform}p&&Ae!==void 0&&v!==void 0&&(ne.setKeyframes(Z),p=getComputedStyle(ne.target,ne.pseudoElement),p.width!==Ae||p.height!==v)&&(p=Z[0],p.width=Ae,p.height=v,p=Z[Z.length-1],p.width=Ae,p.height=v,ne.setKeyframes(Z))}}c()},function(y){g.__reactViewTransition===E&&(g.__reactViewTransition=null);try{if(typeof y=="object"&&y!==null)switch(y.name){case"InvalidStateError":(y.message==="View transition was skipped because document visibility state is hidden."||y.message==="Skipping view transition because document visibility state has become hidden."||y.message==="Skipping view transition because viewport size changed."||y.message==="Transition was aborted because of invalid state")&&(y=null)}y!==null&&m(y)}finally{l(),a(),c()}}),E.finished.finally(function(){for(var y=0;y<O.length;y++)O[y].cancel();g.__reactViewTransition===E&&(g.__reactViewTransition=null),r()}),E}catch{return l(),a(),c(),null}}function Jl(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Jl.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:q({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Jl.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),l=[],a=0;a<n.length;a++){var s=n[a].effect;s!==null&&s.target===e&&s.pseudoElement===t&&l.push(n[a])}return l},Jl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Eh(e){return{name:e,group:new Jl("group",e),imagePair:new Jl("image-pair",e),old:new Jl("old",e),new:new Jl("new",e)}}function Kt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Kt.prototype.addEventListener=function(e,t,n){var l=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(l=n.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(Ch(s,e,t,n)===-1){var c=this,r=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(r=function(m){c.removeEventListener(e,t,n),typeof t=="function"?t.call(this,m):t.handleEvent(m)}),l!==null&&(a=c.removeEventListener.bind(c,e,t,n),l.addEventListener("abort",a,{once:!0}),a=l.removeEventListener.bind(l,"abort",a)),l=Ua(n),s.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:r,cleanup:a}),b(this._fragmentFiber.child,!1,ay,e,r,l)}this._eventListeners=s}};function ay(e,t,n,l){return re(e).addEventListener(t,n,l),!1}Kt.prototype.removeEventListener=function(e,t,n){var l=this._eventListeners;if(l!==null&&(t=Ch(l,e,t,n),t!==-1)){var a=l[t];n=a.attachedListener;var s=a.cleanup;a=Ua(a.optionsOrUseCapture),b(this._fragmentFiber.child,!1,sy,e,n,a),l.splice(t,1),s!==null&&s()}};function sy(e,t,n,l){return re(e).removeEventListener(t,n,l),!1}function Ua(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Ah(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Ch(e,t,n,l){if(e.length===0)return-1;l=Ah(l);for(var a=0;a<e.length;a++){var s=e[a];if(s.type===t&&s.listener===n&&Ah(s.optionsOrUseCapture)===l)return a}return-1}Kt.prototype.dispatchEvent=function(e){var t=U(this._fragmentFiber);if(t===null)return!0;t=re(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var s=n[a];l.addEventListener(s.type,s.attachedListener,Ua(s.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),n)for(a=0;a<n.length;a++)s=n[a],l.removeEventListener(s.type,s.attachedListener,Ua(s.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},Kt.prototype.focus=function(e){b(this._fragmentFiber.child,!0,Mh,e,void 0,void 0)};function Mh(e,t){return e.tag===6?!1:(e=re(e),yy(e,t))}Kt.prototype.focusLast=function(e){var t=[];b(this._fragmentFiber.child,!0,$r,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Mh(t[n],e);n--);};function $r(e,t){return t.push(e),!1}Kt.prototype.blur=function(){var e=U(this._fragmentFiber);e!==null&&(e=re(e),e=Bs(e).activeElement,e!==null&&b(this._fragmentFiber.child,!1,uy,e,void 0,void 0))};function uy(e,t){return e.tag===6?!1:(e=re(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Kt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),b(this._fragmentFiber.child,!1,iy,e,void 0,void 0)};function iy(e,t){return e.tag===6||(e=re(e),t.observe(e)),!1}Kt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),b(this._fragmentFiber.child,!1,cy,e,void 0,void 0);for(var n=t=0;n<vn.length;n++){var l=vn[n];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):vn[t++]=l}vn.length=t}};function cy(e,t){return e.tag===6||(e=re(e),t.unobserve(e)),!1}var vn=[],Yr=!1;function ry(e,t,n){vn.push({fragmentInstance:e,observer:t,instance:n}),Yr||(Yr=!0,vy(function(){Yr=!1;var l=vn;vn=[];for(var a=0;a<l.length;a++){var s=l[a];s.observer.unobserve(s.instance)}}))}Kt.prototype.getClientRects=function(){var e=[];return b(this._fragmentFiber.child,!1,oy,e,void 0,void 0),e};function oy(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=re(e),t.push.apply(t,e.getClientRects());return!1}Kt.prototype.getRootNode=function(e){var t=U(this._fragmentFiber);return t===null?this:re(t).getRootNode(e)},Kt.prototype.compareDocumentPosition=function(e){var t=U(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];b(this._fragmentFiber.child,!1,$r,n,void 0,void 0);var l=re(t);if(n.length===0){if(n=l,J(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=l=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=ue(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=re(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=re(n[0]),a=re(n[n.length-1]);var s=J(this._fragmentFiber)?t.parentElement:l;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=s.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var c=t.compareDocumentPosition(e),r=a.compareDocumentPosition(e),m=c&Node.DOCUMENT_POSITION_CONTAINED_BY||r&Node.DOCUMENT_POSITION_CONTAINED_BY;return r=l&&s&&c&Node.DOCUMENT_POSITION_FOLLOWING&&r&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||s&&a===e||m||r?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!s&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:c,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||dy(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function dy(e,t,n,l,a){var s=Cl(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===t||s.alternate===t)){n=!0;break e}s=s.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=a.ownerDocument,a===s||a===s.documentElement||a===s.body;e:{for(s=t,t=U(t);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==t&&s.alternate!==t)){s=!0;break e}s=s.return}s=!1}return s}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!s)&&!(t=s===n)&&(t=Q(n,s,C),t===null?t=!1:(b(t,!0,P,s,n),s=je,je=null,t=s!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!s)&&!(t=s===l)&&(t=Q(l,s,C),t===null?t=!1:(b(t,!0,$,s,l),s=je,Te=je=null,t=s!==null)),t):!1}function jh(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Kt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(o(566));var t=[];b(this._fragmentFiber.child,!1,$r,t,void 0,void 0);var n=e!==!1;if(t.length===0){var l=ue(this._fragmentFiber);if(l=n?l[1]||l[0]||U(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=re(l),jh(e,n);return}if(l=re(l),l.nodeType!==9){if(l.nodeType===11){n="host"in l?l.host:null,n!==null&&n.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=n?t.length-1:0;l!==(n?-1:t.length);){var a=t[l];a.tag===6?(a=re(a),jh(a,n)):re(a).scrollIntoView(e),l+=n?-1:1}};function fy(e,t){return e=re(e),Th(e,t),!1}function Th(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Bh(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.addEventListener(a.type,a.attachedListener,Ua(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){for(var c=0,r=0;r<vn.length;r++){var m=vn[r];(m.fragmentInstance!==t||m.observer!==s||m.instance!==e)&&(vn[c++]=m)}vn.length=c,s.observe(e)}),Th(e,t))}function hy(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.removeEventListener(a.type,a.attachedListener,Ua(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){typeof s.rootMargin=="string"?ry(t,s,e):s.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Gr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Gr(n),eu(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function my(e,t,n,l){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Ka])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=un(e.nextSibling),e===null)break}return null}function py(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=un(e.nextSibling),e===null))return null;return e}function kh(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=un(e.nextSibling),e===null))return null;return e}function Xr(e){return e.data==="$?"||e.data==="$~"}function Qr(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function by(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var l=function(){t(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function un(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Zr=null;function Oh(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return un(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Rh(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function yy(e,t){function n(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return l}function vy(e){Sh(function(){Sh(function(t){return e(t)})})}function zh(e,t,n){switch(t=Bs(n),e){case"html":if(e=t.documentElement,!e)throw Error(o(452));return e;case"head":if(e=t.head,!e)throw Error(o(453));return e;case"body":if(e=t.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function Dh(e,t,n){for(var l in n){var a=n[l];n.hasOwnProperty(l)&&a!=null&&$e(e,t,l,null,Zb,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Sn&&(e.onclick=null),eu(e)}function Jr(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);eu(e)}var cn=new Map,Hh=new Set;function ks(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Zn=se.d;se.d={f:gy,r:Sy,D:xy,C:Ny,L:wy,m:_y,X:Ay,S:Ey,M:Cy};function gy(){var e=Zn.f(),t=li();return e||t}function Sy(e){var t=la(e);t!==null&&t.tag===5&&t.type==="form"?qf(t):Zn.r(e)}var qa=typeof document>"u"?null:document;function Uh(e,t,n){var l=qa;if(l&&typeof t=="string"&&t){var a=Wt(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),Hh.has(a)||(Hh.add(a),e={rel:e,crossOrigin:n,href:t},l.querySelector(a)===null&&(t=l.createElement("link"),Nt(t,"link",e),ht(t),l.head.appendChild(t)))}}function xy(e){Zn.D(e),Uh("dns-prefetch",e,null)}function Ny(e,t){Zn.C(e,t),Uh("preconnect",e,t)}function wy(e,t,n){Zn.L(e,t,n);var l=qa;if(l&&e&&t){var a='link[rel="preload"][as="'+Wt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Wt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Wt(n.imageSizes)+'"]')):a+='[href="'+Wt(e)+'"]';var s=a;switch(t){case"style":s=La(e);break;case"script":s=Va(e)}if(!(cn.has(s)||(e=q({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),cn.set(s,e),l.querySelector(a)!==null||t==="style"&&l.querySelector(Os(s))||t==="script"&&l.querySelector(Rs(s))))){var c=l.createElement("link");Nt(c,"link",e),t==="style"&&(c[Ws]=!0,c.onload=c.onerror=function(){Io(c)}),ht(c),l.head.appendChild(c)}}}function _y(e,t){Zn.m(e,t);var n=qa;if(n&&e){var l=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+Wt(l)+'"][href="'+Wt(e)+'"]',s=a;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Va(e)}if(!cn.has(s)&&(e=q({rel:"modulepreload",href:e},t),cn.set(s,e),n.querySelector(a)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Rs(s)))return}l=n.createElement("link"),Nt(l,"link",e),ht(l),n.head.appendChild(l)}}}function Ey(e,t,n){Zn.S(e,t,n);var l=qa;if(l&&e){var a=aa(l).hoistableStyles,s=La(e);t=t||"default";var c=a.get(s);if(!c){var r={loading:0,preload:null};if(c=l.querySelector(Os(s)))r.loading=5;else{e=q({rel:"stylesheet",href:e,"data-precedence":t},n),(n=cn.get(s))&&Kr(e,n);var m=c=l.createElement("link");ht(m),Nt(m,"link",e),m._p=new Promise(function(g,E){m.onload=g,m.onerror=E}),m.addEventListener("load",function(){r.loading|=1}),m.addEventListener("error",function(){r.loading|=2}),r.loading|=4,oi(c,t,l)}c={type:"stylesheet",instance:c,count:1,state:r},a.set(s,c)}}}function Ay(e,t){Zn.X(e,t);var n=qa;if(n&&e){var l=aa(n).hoistableScripts,a=Va(e),s=l.get(a);s||(s=n.querySelector(Rs(a)),s||(e=q({src:e,async:!0},t),(t=cn.get(a))&&Ir(e,t),s=n.createElement("script"),ht(s),Nt(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},l.set(a,s))}}function Cy(e,t){Zn.M(e,t);var n=qa;if(n&&e){var l=aa(n).hoistableScripts,a=Va(e),s=l.get(a);s||(s=n.querySelector(Rs(a)),s||(e=q({src:e,async:!0,type:"module"},t),(t=cn.get(a))&&Ir(e,t),s=n.createElement("script"),ht(s),Nt(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},l.set(a,s))}}function qh(e,t,n,l){var a=(a=Et.current)?ks(a):null;if(!a)throw Error(o(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=La(n.href),t=aa(a).hoistableStyles,l=t.get(n),l||(l={type:"style",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=La(n.href);var s=aa(a).hoistableStyles,c=s.get(e);if(c||(a=a.ownerDocument||a,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,c),(s=a.querySelector(Os(e)))?s._p||(c.instance=s,c.state.loading=5):(s=cn.get(e),s||(s={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},cn.set(e,s)),My(a,e,s,c.state))),t&&l===null)throw Error(o(528,""));return c}if(t&&l!==null)throw Error(o(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Va(n),t=aa(a).hoistableScripts,l=t.get(n),l||(l={type:"script",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,e))}}function La(e){return'href="'+Wt(e)+'"'}function Os(e){return'link[rel="stylesheet"]['+e+"]"}function Lh(e){return q({},e,{"data-precedence":e.precedence,precedence:null})}function My(e,t,n,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Ws]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[Ws]=!0,t.onload=t.onerror=Io.bind(null,t),Nt(t,"link",n),ht(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function Va(e){return'[src="'+Wt(e)+'"]'}function Rs(e){return"script[async]"+e}function Vh(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Wt(n.href)+'"]');if(l)return t.instance=l,ht(l),l;var a=q({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),ht(l),Nt(l,"style",a),oi(l,n.precedence,e),t.instance=l;case"stylesheet":a=La(n.href);var s=e.querySelector(Os(a));if(s)return t.state.loading|=4,t.instance=s,ht(s),s;l=Lh(n),(a=cn.get(a))&&Kr(l,a),s=(e.ownerDocument||e).createElement("link"),ht(s);var c=s;return c._p=new Promise(function(r,m){c.onload=r,c.onerror=m}),Nt(s,"link",l),t.state.loading|=4,oi(s,n.precedence,e),t.instance=s;case"script":return s=Va(n.src),(a=e.querySelector(Rs(s)))?(t.instance=a,ht(a),a):(l=n,(a=cn.get(s))&&(l=q({},n),Ir(l,a)),e=e.ownerDocument||e,a=e.createElement("script"),ht(a),Nt(a,"link",l),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(o(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,oi(l,n.precedence,e));return t.instance}function oi(e,t,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=l.length?l[l.length-1]:null,s=a,c=0;c<l.length;c++){var r=l[c];if(r.dataset.precedence===t)s=r;else if(s!==a)break}s?s.parentNode.insertBefore(e,s.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Kr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Ir(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var di=null;function $h(e,t,n){if(di===null){var l=new Map,a=di=new Map;a.set(n,l)}else a=di,l=a.get(n),l||(l=new Map,a.set(n,l));if(l.has(e))return l;for(l.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var s=n[a];if(!(s[Ka]||s[yt]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var c=s.getAttribute(t)||"";c=e+c;var r=l.get(c);r?r.push(s):l.set(c,[s])}}return l}function Fr(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function jy(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Yh(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Gh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Xh(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Qh(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Xh(t),e.suspenseyImages.push(t)),e=ky.bind(e),t.decode().then(e,e))}function Ty(e,t,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=La(l.href),s=t.querySelector(Os(a));if(s){t=s._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=zs.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=s,ht(s);return}s=t.ownerDocument||t,l=Lh(l),(a=cn.get(a))&&Kr(l,a),s=s.createElement("link"),ht(s);var c=s;c._p=new Promise(function(r,m){c.onload=r,c.onerror=m}),Nt(s,"link",l),n.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=zs.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var fi=0;function By(e,t){return e.stylesheets&&e.count===0&&mi(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var l=setTimeout(function(){if(e.stylesheets&&mi(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+t);0<e.imgBytes&&fi===0&&(fi=62500*Kb());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&mi(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>fi?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(a)}}:null}function Zh(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)mi(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function zs(){this.count--,Zh(this)}function ky(){this.imgCount--,Zh(this)}var hi=null;function mi(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,hi=new Map,t.forEach(Oy,e),hi=null,zs.call(e))}function Oy(e,t){if(!(t.state.loading&4)){var n=hi.get(e);if(n)var l=n.get(null);else{n=new Map,hi.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var c=a[s];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(n.set(c.dataset.precedence,c),l=c)}l&&n.set(null,l)}a=t.instance,c=a.getAttribute("data-precedence"),s=n.get(c)||l,s===l&&n.set(null,a),n.set(c,a),this.count++,l=zs.bind(this),a.addEventListener("load",l),a.addEventListener("error",l),s?s.parentNode.insertBefore(a,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var $a={$$typeof:W,Provider:null,Consumer:null,_currentValue:be,_currentValue2:be,_threadCount:0};function Ry(e,t,n,l,a,s,c,r,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Bi(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bi(0),this.hiddenUpdates=Bi(null),this.identifierPrefix=l,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function Jh(e,t,n,l,a,s,c,r,m,g,E,O){return e=new Ry(e,t,n,c,m,g,E,O,r),t=1,s===!0&&(t|=24),s=kt(3,null,null,t),e.current=s,s.stateNode=e,t=fc(),t.refCount++,e.pooledCache=t,t.refCount++,s.memoizedState={element:l,isDehydrated:n,cache:t},bc(s),e}function Kh(e){return e?(e=ma,e):ma}function Ih(e,t,n,l,a,s){a=Kh(a),l.context===null?l.context=a:l.pendingContext=a,l=ul(t),l.payload={element:n},s=s===void 0?null:s,s!==null&&(l.callback=s),n=il(e,l,t),n!==null&&(Dt(n,e,t),fs(n,e,t))}function Fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Pr(e,t){Fh(e,t),(e=e.alternate)&&Fh(e,t)}function Ph(e){if(e.tag===13||e.tag===31){var t=Bl(e,67108864);t!==null&&Dt(t,e,67108864),Pr(e,67108864)}}function Wh(e){if(e.tag===13||e.tag===31){var t=Jt();t=ki(t);var n=Bl(e,t);n!==null&&Dt(n,e,t),Pr(e,t)}}var Ya=!0;function zy(e,t,n,l){var a=I.T;I.T=null;var s=se.p;try{se.p=2,Wr(e,t,n,l)}finally{se.p=s,I.T=a}}function Dy(e,t,n,l){var a=I.T;I.T=null;var s=se.p;try{se.p=8,Wr(e,t,n,l)}finally{se.p=s,I.T=a}}function Wr(e,t,n,l){if(Ya){var a=eo(l);if(a===null)Rr(e,t,l,pi,n),tm(e,l);else if(Uy(a,e,t,n,l))l.stopPropagation();else if(tm(e,l),t&4&&-1<Hy.indexOf(e)){for(;a!==null;){var s=la(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var c=Al(s.pendingLanes);if(c!==0){var r=s;for(r.pendingLanes|=2,r.entangledLanes|=2;c;){var m=1<<31-Vt(c);r.entanglements[1]|=m,c&=~m}Tn(s),(Ue&6)===0&&(ei=qt()+500,Ms(0))}}break;case 31:case 13:r=Bl(s,2),r!==null&&Dt(r,s,2),li(),Pr(s,2)}if(s=eo(l),s===null&&Rr(e,t,l,pi,n),s===a)break;a=s}a!==null&&l.stopPropagation()}else Rr(e,t,l,null,n)}}function eo(e){return e=qi(e),to(e)}var pi=null;function to(e){if(pi=null,e=Cl(e),e!==null){var t=x(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=R(t),e!==null)return e;e=null}else if(n===31){if(e=M(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return pi=e,null}function em(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Km()){case Uo:return 2;case qo:return 8;case Js:case Im:return 32;case Lo:return 268435456;default:return 32}default:return 32}}var no=!1,gl=null,Sl=null,xl=null,Ds=new Map,Hs=new Map,Nl=[],Hy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function tm(e,t){switch(e){case"focusin":case"focusout":gl=null;break;case"dragenter":case"dragleave":Sl=null;break;case"mouseover":case"mouseout":xl=null;break;case"pointerover":case"pointerout":Ds.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Hs.delete(t.pointerId)}}function Us(e,t,n,l,a,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:l,nativeEvent:s,targetContainers:[a]},t!==null&&(t=la(t),t!==null&&Ph(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function Uy(e,t,n,l,a){switch(t){case"focusin":return gl=Us(gl,e,t,n,l,a),!0;case"dragenter":return Sl=Us(Sl,e,t,n,l,a),!0;case"mouseover":return xl=Us(xl,e,t,n,l,a),!0;case"pointerover":var s=a.pointerId;return Ds.set(s,Us(Ds.get(s)||null,e,t,n,l,a)),!0;case"gotpointercapture":return s=a.pointerId,Hs.set(s,Us(Hs.get(s)||null,e,t,n,l,a)),!0}return!1}function nm(e){var t=Cl(e.target);if(t!==null){var n=x(t);if(n!==null){if(t=n.tag,t===13){if(t=R(n),t!==null){e.blockedOn=t,Zo(e.priority,function(){Wh(n)});return}}else if(t===31){if(t=M(n),t!==null){e.blockedOn=t,Zo(e.priority,function(){Wh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function bi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=eo(e.nativeEvent);if(n===null){n=e.nativeEvent;var l=new n.constructor(n.type,n);Ui=l,n.target.dispatchEvent(l),Ui=null}else return t=la(n),t!==null&&Ph(t),e.blockedOn=n,!1;t.shift()}return!0}function lm(e,t,n){bi(e)&&n.delete(t)}function qy(){no=!1,gl!==null&&bi(gl)&&(gl=null),Sl!==null&&bi(Sl)&&(Sl=null),xl!==null&&bi(xl)&&(xl=null),Ds.forEach(lm),Hs.forEach(lm)}function yi(e,t){e.blockedOn===t&&(e.blockedOn=null,no||(no=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,qy)))}var vi=null;function am(e){vi!==e&&(vi=e,i.unstable_scheduleCallback(i.unstable_NormalPriority,function(){vi===e&&(vi=null);for(var t=0;t<e.length;t+=3){var n=e[t],l=e[t+1],a=e[t+2];if(typeof l!="function"){if(to(l||n)===null)continue;break}var s=la(n);s!==null&&(e.splice(t,3),t-=3,Hc(s,{pending:!0,data:a,method:n.method,action:l},l,a))}}))}function Ga(e){function t(m){return yi(m,e)}gl!==null&&yi(gl,e),Sl!==null&&yi(Sl,e),xl!==null&&yi(xl,e),Ds.forEach(t),Hs.forEach(t);for(var n=0;n<Nl.length;n++){var l=Nl[n];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Nl.length&&(n=Nl[0],n.blockedOn===null);)nm(n),n.blockedOn===null&&Nl.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var a=n[l],s=n[l+1],c=a[Bt]||null;if(typeof s=="function")c||am(n);else if(c){var r=null;if(s&&s.hasAttribute("formAction")){if(a=s,c=s[Bt]||null)r=c.formAction;else if(to(a)!==null)continue}else r=c.action;typeof r=="function"?n[l+1]=r:(n.splice(l,3),l-=3),am(n)}}}function sm(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(c){return a=c})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function lo(e){this._internalRoot=e}gi.prototype.render=lo.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(o(409));var n=t.current,l=Jt();Ih(n,l,e,t,null,null)},gi.prototype.unmount=lo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ih(e.current,2,null,e,null,null),li(),t[na]=null}};function gi(e){this._internalRoot=e}gi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Qo();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Nl.length&&t!==0&&t<Nl[n].priority;n++);Nl.splice(n,0,e),n===0&&nm(e)}};var um=d.version;if(um!=="19.3.1")throw Error(o(527,um,"19.3.1"));se.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(o(188)):(e=Object.keys(e).join(","),Error(o(268,e)));return e=D(t),e=e!==null?z(e):null,e=e===null?null:e.stateNode,e};var Ly={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Si=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Si.isDisabled&&Si.supportsFiber)try{Qa=Si.inject(Ly),Lt=Si}catch{}}return Ls.createRoot=function(e,t){if(!S(e))throw Error(o(299));var n=!1,l="",a=Kf,s=If,c=Ff;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=Jh(e,1,!1,null,null,n,l,null,a,s,c,sm),e[na]=t.current,Or(e),new lo(t)},Ls.hydrateRoot=function(e,t,n){if(!S(e))throw Error(o(299));var l=!1,a="",s=Kf,c=If,r=Ff,m=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(r=n.onRecoverableError),n.formState!==void 0&&(m=n.formState)),t=Jh(e,1,!0,t,n??null,l,a,m,s,c,r,sm),t.context=Kh(null),n=t.current,l=Jt(),l=ki(l),a=ul(l),a.callback=null,il(n,a,l),n=l,t.current.lanes=n,Ja(t,n),Tn(t),e[na]=t.current,Or(e),new gi(t)},Ls.version="19.3.1",Ls}var bm;function Iy(){if(bm)return uo.exports;bm=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(d){console.error(d)}}return i(),uo.exports=Ky(),uo.exports}var Fy=Iy();function Ci(i){return u.jsxs("svg",{viewBox:"0 0 28 28",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[u.jsx("path",{d:"M8.8 12.6 18.2 7.4",className:"constellation-edge"}),u.jsx("path",{d:"M8.8 15.4 18.2 20.6",className:"constellation-edge"}),u.jsx("path",{d:"M20.5 9.2 20.5 18.8",className:"constellation-edge"}),u.jsx("circle",{cx:"6.5",cy:"14",r:"2.7",className:"constellation-node-origin"}),u.jsx("circle",{cx:"20.5",cy:"6.2",r:"2.7",className:"constellation-node-hop"}),u.jsx("circle",{cx:"20.5",cy:"21.8",r:"2.7",className:"constellation-node-hop"})]})}function Kn(i){return u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[u.jsx("circle",{cx:"12",cy:"12",r:"9"}),u.jsx("path",{d:"m6.2 6.2 11.6 11.6"})]})}function Ei(i){return u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[u.jsx("circle",{cx:"12",cy:"12",r:"9"}),u.jsx("path",{d:"m8.8 12.2 2.2 2.2 4.3-4.3"})]})}function km(i){return u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:u.jsx("path",{d:"m9 6 6 6-6 6"})})}function Py(i){return u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[u.jsx("rect",{x:"9",y:"9",width:"11",height:"11",rx:"2"}),u.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Wy(i){return u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:u.jsx("path",{d:"m5 12.5 4.5 4.5 9.5-9.5"})})}function ym(i){return u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[u.jsx("path",{d:"M12 4v11"}),u.jsx("path",{d:"m7.5 11.5 4.5 4.5 4.5-4.5"}),u.jsx("path",{d:"M4.5 19.5h15"})]})}function vm(i){return u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:u.jsx("path",{d:"m6 6 12 12M18 6 6 18"})})}function Om(i){return u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:u.jsx("path",{d:"M3 12h4l2.5-6 5 12 2.5-6H21"})})}const Vs=["fetch","XHR","sendBeacon","EventSource"],ev=60,ft="0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5";function Bo(i,d){const h=()=>({fetch:"not_run",XHR:"not_run",sendBeacon:"not_run",EventSource:"not_run"}),o=M=>{const N=h();for(const D of Vs){const z=M.outcomes.find(b=>b.api===D);z?z.status==="blocked"?N[D]="partial":z.status==="unsupported"?N[D]="unsupported":z.status==="error"?N[D]="error":N[D]="not_run":N[D]="not_run"}return N};if(d&&d.status!=="verified"){const M=o(d),N=!!(i&&i.overall==="verified"),D=N?" (prior 8/8 matrix invalidated)":"";let z;d.status==="error"?z=`Latest single-host browser guard error on ${d.targetHost}: ${d.errorCount} failure(s), ${d.blockedCount}/${d.totalChecks} blocked${D}`:d.status==="unsupported"?z=`Latest single-host browser guard unsupported on ${d.targetHost}: 0/${d.totalChecks} APIs available${D}`:z=`Latest single-host browser guard partial on ${d.targetHost}: ${d.blockedCount}/${d.totalChecks} blocked, ${d.unsupportedCount} unsupported${D}`;const b=Vs.map(J=>`${J}: ${M[J]}`).join(", "),U=`- Browser guard latest check (${d.targetHost}): **${d.status}** (${d.blockedCount}/${d.totalChecks} blocked, ${d.unsupportedCount} unsupported, ${d.errorCount} errors; ${b})${N?" [prior 8/8 matrix invalidated]":""}`;return{source:"single_target",overall:d.status,bannerTone:"warn",bannerText:z,apiStates:M,markdownLine:U,supersededPriorMatrix:N}}if(i&&i.overall!=="not_run"){const M={fetch:i.apiStates.fetch,XHR:i.apiStates.XHR,sendBeacon:i.apiStates.sendBeacon,EventSource:i.apiStates.EventSource};let N,D;i.overall==="verified"?(N="emerald",D=`Browser guard matrix verified: ${i.blockedCalls}/${i.totalChecks} calls blocked across ${i.targets.length} RPC hosts`):i.overall==="partial"?(N="warn",D=`Partial browser guard check: ${i.blockedCalls}/${i.totalChecks} blocked, ${i.unsupportedCalls} unsupported`):i.overall==="unsupported"?(N="warn",D=`Browser guard unsupported in this runtime: 0/${i.totalChecks} APIs available`):(N="warn",D=`Browser guard check error: ${i.errorCalls} failure(s), ${i.blockedCalls}/${i.totalChecks} blocked`);const z=Vs.map(U=>`${U}: ${M[U]}`).join(", "),b=`- Browser matrix check status: **${i.overall}** (${i.blockedCalls}/${i.totalChecks} blocked, ${i.unsupportedCalls} unsupported, ${i.errorCalls} errors; ${z})`;return{source:"matrix",overall:i.overall,bannerTone:N,bannerText:D,apiStates:M,markdownLine:b,supersededPriorMatrix:!1}}if(d){const M=o(d),N=Vs.map(b=>`${b}: ${M[b]}`).join(", "),D=`Partial browser check (${d.blockedCount}/${d.totalChecks} blocked on ${d.targetHost}; run 2-host check for 8/8 matrix)`,z=`- Browser guard latest check (${d.targetHost}): **partial** (${d.blockedCount}/${d.totalChecks} blocked, ${d.unsupportedCount} unsupported, ${d.errorCount} errors; ${N})`;return{source:"single_target",overall:"partial",bannerTone:"neutral",bannerText:D,apiStates:M,markdownLine:z,supersededPriorMatrix:!1}}const S=i?.totalChecks??8,x=h(),R=Vs.map(M=>`${M}: ${x[M]}`).join(", ");return{source:"not_run",overall:"not_run",bannerTone:"neutral",bannerText:`Browser egress guard: Not Run yet in this session (0/${S} matrix checks)`,apiStates:x,markdownLine:i?`- Browser matrix check status: **not_run** (0/${S} blocked, 0 unsupported, 0 errors; ${R})`:null,supersededPriorMatrix:!1}}const gm=/^[0-9a-f]{64}$/,tv=/^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,nv=/^\d+$/,lv=/^0x[\da-f]{40}$/i,av=/^0x[\da-f]{64}$/i,sv=["setup","app","baseline"],uv=["directory","gateway","baseline","unexpected","bypass"],Pl=["wallet_metadata_shield","defi_quote_simulation","contract_safety_agent"],So=["bsc-rpc.publicnode.com","opbnb-mainnet-rpc.bnbchain.org"],Mi=["api.ipify.org","checkip.amazonaws.com","icanhazip.com"],Rm="validator.nymtech.net",oo=[{route:"clearnet",kind:"directory",destination:Rm,reason:"Discover network topology and exits before a tunnel exists"},{route:"clearnet",kind:"gateway",destination:"Observed Nym entry WebSocket during isolated setup",reason:"Transport encrypted packets to the entry gateway"},{route:"clearnet",kind:"baseline",destination:Mi.join(", "),reason:"IP comparison only, after shielded requests"},{route:"mixnet",kind:"echo",destination:Mi.join(", "),reason:"Observe the exit IP"},{route:"mixnet",kind:"rpc",destination:"https://bsc-rpc.publicnode.com",reason:"bsc read-only JSON-RPC"},{route:"mixnet",kind:"rpc",destination:"https://opbnb-mainnet-rpc.bnbchain.org",reason:"opbnb read-only JSON-RPC"}],xo=["eth_chainId","eth_blockNumber"],zm=[...xo,"eth_getCode","eth_getStorageAt","eth_getStorageAt","eth_getLogs"],iv={wallet_metadata_shield:[...xo,"eth_getBalance",...Array(8).fill("eth_call")].sort().join(","),defi_quote_simulation:[...xo,"eth_call","eth_call","eth_estimateGas","eth_call"].sort().join(","),contract_safety_agent:[...zm].sort().join(",")},cv={wallet_metadata_shield:"",defi_quote_simulation:"",contract_safety_agent:[...zm].sort().join(",")};function Ze(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}function dn(i){return typeof i=="number"&&Number.isFinite(i)&&i>=0}function fo(i){return i===null||dn(i)}function It(i){return typeof i=="string"&&nv.test(i)}function Wl(i){return typeof i=="string"&&lv.test(i)}function Dm(i){return typeof i=="string"&&av.test(i)}function rv(i){return typeof i=="string"&&sv.includes(i)}function ov(i){return typeof i=="string"&&uv.includes(i)}function dv(i){if(!Array.isArray(i)||i.length!==oo.length)return!1;for(let d=0;d<oo.length;d+=1){const h=i[d],o=oo[d];if(!Ze(h)||h.route!==o.route||h.kind!==o.kind||h.destination!==o.destination||h.reason!==o.reason)return!1}return!0}function Hm(i){return i.toLowerCase().replace(/\.+$/,"")}function fv(i,d,h,o){const S=Hm(i);return So.includes(S)?"bypass":h==="baseline"&&d===443&&Mi.includes(S)?"baseline":S===Rm&&d===443?"directory":o.has(`${S}:${d}`)?"gateway":"unexpected"}function hv(i){const d=[...i].sort((x,R)=>x-R),h=x=>d[Math.ceil(x*d.length)-1]??null,o=h(.5),S=h(.95);return{p50Ms:o,p95Ms:S,deltaMs:o===null||S===null?null:S-o}}function mv(i){if(!Ze(i)||!It(i.blockNumber)||!Wl(i.owner)||!Wl(i.spender)||!It(i.nativeWei)||!Array.isArray(i.assets)||i.assets.length!==4)return!1;const d=[];for(const h of i.assets){if(!Ze(h)||typeof h.symbol!="string"||!Wl(h.address)||!It(h.balance)||!It(h.allowance)||typeof h.risk!="string")return!1;d.push(h.symbol)}return d.sort().join(",")==="CAKE,USDC,USDT,WBNB"}function pv(i){if(!Ze(i)||!Wl(i.pair)||!It(i.blockNumber)||!It(i.reserveUSDT)||!It(i.reserveWBNB)||!It(i.quoteGasAtLatest)||!Dm(i.digest)||i.signed!==!1||!Ze(i.typedData)||i.typedData.primaryType!=="QuotePreview")return!1;const d=i.typedData.message;return!(!Ze(d)||!It(d.amountIn)||!It(d.amountOut)||!It(d.blockNumber))}function Sm(i){return!(!Ze(i)||typeof i.id!="number"||!Number.isFinite(i.id)||!Wl(i.address)||!It(i.blockNumber)||!It(i.fromBlock)||!Dm(i.codeHash)||typeof i.codeBytes!="number"||!Number.isFinite(i.codeBytes)||i.codeBytes<=0||i.implementation!==null&&!Wl(i.implementation)||i.admin!==null&&!Wl(i.admin)||!Ze(i.counts)||typeof i.counts.Transfer!="number"||!Number.isSafeInteger(i.counts.Transfer)||i.counts.Transfer<0||typeof i.counts.Approval!="number"||!Number.isSafeInteger(i.counts.Approval)||i.counts.Approval<0)}function bv(i){return!Array.isArray(i)||i.length!==2||!Sm(i[0])||!Sm(i[1])?!1:i[0].id===56&&i[1].id===204}function No(i,d){return i==="wallet_metadata_shield"?mv(d):i==="defi_quote_simulation"?pv(d):bv(d)}function Um(i){return!(!Ze(i)||i.network!=="bsc"&&i.network!=="opbnb"||!Array.isArray(i.methods)||i.methods.length<1||i.methods.some(d=>typeof d!="string")||!dn(i.elapsedMs)||i.status!==null&&(typeof i.status!="number"||!Number.isFinite(i.status))||typeof i.ok!="boolean")}function ko(i,d){if(!Ze(d)||!dn(d.elapsedMs)||d.error!==null||!No(i,d.result)||!Array.isArray(d.requests)||!d.requests.every(o=>Um(o)&&o.ok&&o.status===200))return!1;const h=o=>d.requests.filter(S=>S.network===o).flatMap(S=>S.methods).sort().join(",");return h("bsc")===iv[i]&&h("opbnb")===cv[i]}function qm(i){return!Ze(i)||i.setupError||!i.ip||i.ip.different!==!0||i.ip.direct===i.ip.viaNym||!Array.isArray(i.receipts)||i.receipts.length!==So.length||!So.every(h=>i.receipts.some(o=>Ze(o)&&o.event==="bypass-blocked"&&o.host===h&&dn(o.decisionMs)&&o.decisionMs<1))||!Array.isArray(i.sockets)||!["gateway","directory","baseline"].every(h=>i.sockets.some(o=>Ze(o)&&o.kind===h))||i.sockets.some(h=>Ze(h)&&(h.kind==="unexpected"||h.kind==="bypass"))||!i.sockets.some(h=>Ze(h)&&h.kind==="baseline"&&h.host===i.ip?.host)||!Ze(i.flows)?!1:Pl.every(h=>{const o=i.flows[h];return!Ze(o)||!Array.isArray(o.samples)?!1:o.samples.length===i.targetRuns&&o.samples.every(S=>ko(h,S))})}function Qs(i){const d=[];if(!Ze(i))return{ok:!1,issues:["Routing proof root must be a JSON object"]};if(i.version!==1&&d.push("Unsupported proof version"),(typeof i.node!="string"||!i.node.trim())&&d.push("Missing Node runtime version"),(typeof i.timestamp!="string"||!tv.test(i.timestamp))&&d.push("Invalid ISO timestamp"),dn(i.setupMs)||d.push("Invalid setupMs"),i.setupError!==null&&typeof i.setupError!="string"&&d.push("Invalid setupError"),(typeof i.targetRuns!="number"||!Number.isSafeInteger(i.targetRuns)||i.targetRuns<1)&&d.push("Invalid targetRuns"),i.verdict!=="PASS"&&i.verdict!=="INCOMPLETE"&&d.push("Verdict must be PASS or INCOMPLETE"),(!Array.isArray(i.errors)||i.errors.some(h=>typeof h!="string"))&&d.push("Invalid errors list"),Array.isArray(i.ledger)?dv(i.ledger)||d.push("Declared route policy ledger does not match core audit policy"):d.push("Invalid ledger array"),!Array.isArray(i.receipts))d.push("Invalid receipts array");else for(const h of i.receipts)if(!Ze(h)||h.event!=="bypass-blocked"||typeof h.host!="string"||!dn(h.decisionMs)){d.push("Malformed bypass receipt entry");break}if(!Array.isArray(i.sockets))d.push("Invalid sockets array");else{let h=!0;for(const o of i.sockets)if(!Ze(o)||!rv(o.phase)||typeof o.host!="string"||typeof o.port!="number"||!Number.isFinite(o.port)||!ov(o.kind)){d.push("Malformed observed socket entry"),h=!1;break}if(h){const o=i.sockets,S=o.find(R=>R.phase==="setup"&&R.port===9001&&R.kind==="gateway"),x=new Set(S?[`${Hm(S.host)}:9001`]:[]);o.some(R=>R.kind!==fv(R.host,R.port,R.phase,x))&&d.push("Observed socket classification does not match core audit rules")}}if(i.ip!==null&&(Ze(i.ip)?((typeof i.ip.host!="string"||!Mi.includes(i.ip.host))&&d.push("Invalid ip.host echo service"),(typeof i.ip.direct!="string"||!gm.test(i.ip.direct))&&d.push("Invalid ip.direct HMAC digest"),(typeof i.ip.viaNym!="string"||!gm.test(i.ip.viaNym))&&d.push("Invalid ip.viaNym HMAC digest"),typeof i.ip.different!="boolean"?d.push("Invalid ip.different flag"):typeof i.ip.direct=="string"&&typeof i.ip.viaNym=="string"&&i.ip.different!==(i.ip.direct!==i.ip.viaNym)&&d.push("Inconsistent ip.different flag"),(!dn(i.ip.directMs)||!dn(i.ip.viaNymMs))&&d.push("Invalid ip latency timings"),typeof i.ip.deltaMs!="number"||!Number.isFinite(i.ip.deltaMs)?d.push("Invalid ip.deltaMs"):dn(i.ip.directMs)&&dn(i.ip.viaNymMs)&&i.ip.deltaMs!==i.ip.viaNymMs-i.ip.directMs&&d.push("Inconsistent ip.deltaMs calculation")):d.push("Invalid ip evidence object")),!Ze(i.flows))d.push("Missing flows map");else{const h=Object.keys(i.flows).filter(o=>!Pl.includes(o));h.length>0&&d.push(`Unexpected flow keys: ${h.join(", ")}`);for(const o of Pl){const S=i.flows[o];if(!Ze(S)){d.push(`Missing flow ${o}`);continue}if(!Array.isArray(S.samples))d.push(`Missing samples array for ${o}`);else{let x=!0;for(let R=0;R<S.samples.length;R+=1){const M=S.samples[R];if(!Ze(M)){d.push(`Malformed sample ${R+1} in ${o}`),x=!1;continue}dn(M.elapsedMs)||(d.push(`Invalid elapsedMs in ${o} sample ${R+1}`),x=!1),M.error!==null&&typeof M.error!="string"&&(d.push(`Invalid error field in ${o} sample ${R+1}`),x=!1),(!Array.isArray(M.requests)||!M.requests.every(Um))&&d.push(`Invalid rpcRequests in ${o} sample ${R+1}`),M.error===null?No(o,M.result)||d.push(`Invalid nested result schema in ${o} sample ${R+1}`):M.result!==null&&M.result!==void 0&&(No(o,M.result)||d.push(`Malformed non-null result in ${o} sample ${R+1}`))}if(x){const R=S.samples.filter(N=>N.error===null).map(N=>N.elapsedMs),M=hv(R);(S.p50Ms!==M.p50Ms||S.p95Ms!==M.p95Ms||S.deltaMs!==M.deltaMs)&&d.push(`Inconsistent percentiles for ${o}`)}}(!fo(S.p50Ms)||!fo(S.p95Ms)||!fo(S.deltaMs))&&d.push(`Invalid percentile numbers for ${o}`),S.directRpcMs!==null&&d.push(`Flow ${o} directRpcMs must be null (fail-closed)`)}}if(d.length===0){const h=i,o=qm(h);h.verdict==="PASS"!==o&&d.push(h.verdict==="PASS"?"Proof claims PASS without satisfying all core audit invariants":"Proof claims INCOMPLETE despite satisfying all core PASS invariants")}return{ok:d.length===0,issues:d}}function yv(i){const d=new Set,h=Array.isArray(i?.samples)?i.samples:[];for(const S of h){const x=Array.isArray(S?.requests)?S.requests:[];for(const R of x)(R?.network==="bsc"||R?.network==="opbnb")&&d.add(R.network)}const o=[];return d.has("bsc")&&o.push("bsc"),d.has("opbnb")&&o.push("opbnb"),o}function Zs(i){const d={};let h=0,o=0,S=0;const x=new Set,R=Ze(i?.flows)?i.flows:{},M=typeof i?.targetRuns=="number"&&Number.isSafeInteger(i.targetRuns)&&i.targetRuns>0?i.targetRuns:0;for(const C of Pl){const Q=R[C],q=Array.isArray(Q?.samples)?Q.samples:[],L=q.filter(he=>ko(C,he)),fe=L.length;o+=fe;for(const he of L)for(const xe of he.requests)S+=xe.methods.length;const ve=yv(Q);for(const he of ve)x.add(he);d[C]={completed:fe,total:q.length,targetRuns:M,networks:ve},fe===M&&fe>0&&q.length===M&&(h+=1)}const N=Array.isArray(i?.sockets)?i.sockets:[],D=Array.isArray(i?.receipts)?i.receipts:[],z=C=>Ze(C)&&typeof C.host=="string"&&typeof C.port=="number"&&Number.isFinite(C.port),b=N.filter(C=>Ze(C)&&(C.kind==="unexpected"||C.kind==="bypass")),U=[...new Set(N.filter(C=>z(C)&&C.phase==="setup"&&C.kind==="directory").map(C=>`${C.host}:${C.port}`))],J=[...new Set(N.filter(C=>z(C)&&C.phase==="setup"&&C.kind==="gateway").map(C=>`${C.host}:${C.port}`))],ue=[...new Set(N.filter(C=>z(C)&&C.phase==="baseline"&&C.kind==="baseline").map(C=>`${C.host}:${C.port}`))],te=N.filter(C=>Ze(C)&&C.phase==="app").length,re=[];x.has("bsc")&&re.push("bsc"),x.has("opbnb")&&re.push("opbnb");const je=D.map(C=>C?.decisionMs).filter(C=>dn(C)),Te=je.length>0?Math.max(...je):null,P=!!(i?.ip&&i.ip.different&&i.ip.direct!==i.ip.viaNym),$=i?.verdict==="PASS"&&qm(i);return{totalFlows:Pl.length,completedFlows:h,completedRuns:o,totalTargetRuns:M*Pl.length,totalRpcCalls:S,flowStats:d,unexpectedSockets:b,setupDirectorySockets:U,setupGatewaySockets:J,postRunBaselineSockets:ue,appPhaseSocketCount:te,observedChains:re,maxNodeDecisionMs:Te,ipDifferent:P,isCompletePass:$}}async function Lm(i){const d=i instanceof Uint8Array?new Uint8Array(i):new Uint8Array(i),h=await globalThis.crypto.subtle.digest("SHA-256",d);return Array.from(new Uint8Array(h)).map(o=>o.toString(16).padStart(2,"0")).join("")}async function xi(i){const d=new TextEncoder().encode(i);return Lm(d)}function wo(i,d=18,h=4){try{const o=BigInt(i),S=10n**BigInt(d),x=o/S,R=o%S,M=x.toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");if(h<=0)return M;const N=R.toString().padStart(d,"0").slice(0,h);return`${M}.${N}`}catch{return"0"}}function Ai(i,d=18){try{const h=BigInt(i),o=10n**BigInt(d),S=Number(h/(o/100n))/100;return S>=1e6?`${(S/1e6).toFixed(2)}M`:S>=1e4?`${Math.round(S).toLocaleString("en-US")}`:S>=100?S.toLocaleString("en-US",{maximumFractionDigits:2}):wo(i,d,4)}catch{return"0"}}function El(i,d=6,h=4){return h<=0?i.length<=d?i:`${i.slice(0,d)}...`:i.length<=d+h+3?i:`${i.slice(0,d)}...${i.slice(-h)}`}function Ht(i,d=0){return i==null||Number.isNaN(i)?"Blocked by design":`${i.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d})} ms`}function Vm(i,d=2){return i==null||Number.isNaN(i)?"—":`${(i/1e3).toFixed(d)}s`}function fn(i,d=2){if(i==null||Number.isNaN(i))return"—";const h=10**-d;return i<h?`<${h.toFixed(d)} ms`:`${i.toFixed(d)} ms`}function Gs(i){try{return BigInt(i).toLocaleString("en-US")}catch{return i}}function vv(i,d,h,o){const S=Zs(i),x=b=>b===null?"—":b.toFixed(2),R=Math.max(o?.totalSessionBlocks??d.length,d.length),M=Pl.map(b=>{const U=i?.flows?.[b],ue=(Array.isArray(U?.samples)?U.samples:[]).filter(te=>ko(b,te)).length;return`| ${b} | ${ue} / ${i.targetRuns} | ${x(U?.p50Ms??null)} | ${x(U?.p95Ms??null)} | ${x(U?.deltaMs??null)} |`});let N;o?.shaStatus==="error"?N=`Proof Bundle SHA-256: computation error in browser (expected \`${ft}\`)`:h===null?N=`Proof Bundle SHA-256: not computed yet (expected \`${ft}\`)`:h===ft?N=`Proof Bundle SHA-256: \`${h}\` (verified match in browser)`:N=`Proof Bundle SHA-256: \`${h}\` (MISMATCH: expected \`${ft}\`)`;const D=[];if(o?.matrixStatus||o?.lastTargetReport){const b=Bo(o?.matrixStatus,o?.lastTargetReport);b.markdownLine&&D.push(b.markdownLine)}return["# VeilRPC combined routing report (saved Node audit + browser session)","",`**${i.verdict}** | Saved Node run ${i.timestamp} | Node ${i.node}`,"",`Tunnel setup took ${x(i.setupMs)} ms${i.setupError?` (setupError: ${i.setupError})`:""}.`,N,"","## Declared route policy (allowed candidates)","",...i.ledger.map(b=>`- ${b.route} | ${b.destination} — ${b.reason}`),"","## Observed Node TCP sockets (main-thread diagnostics)","",`Pre-tunnel bootstrap (setup phase): directory ${S.setupDirectorySockets.join(", ")||"none"}; entry gateway ${S.setupGatewaySockets.join(", ")||"none"}.`,`App phase clearnet sockets observed: ${S.appPhaseSocketCount}. Post-run IP comparison (baseline phase): ${S.postRunBaselineSockets.join(", ")||"none"}.`,"",...i.sockets.length>0?i.sockets.map(b=>`- ${b.phase} | ${b.host}:${b.port} | ${b.kind}`):["- No sockets recorded in this proof."],"","## Source IP comparison (single post-run echo, n=1)","",...i.ip?[`Same service at https://${i.ip.host} | addresses ${i.ip.different?"differ":"match"}`,`- Direct ${x(i.ip.directMs)} ms | ${i.ip.direct}`,`- Nym (single run) ${x(i.ip.viaNymMs)} ms | ${i.ip.viaNym}`,`- Nym minus direct ${x(i.ip.deltaMs)} ms`,"","Fingerprints use HMAC-SHA256 with one discarded random key per run. Repeat the check to verify. Exit ownership is unverified."]:["No matched IP evidence in this saved Node run."],"","## Bypass checks (saved Node audit)","",...i.receipts.length>0?i.receipts.map(b=>`- ${b.event} | ${b.host} | ${fn(b.decisionMs,4)} decision`):["- No Node bypass receipts recorded."],"","## Browser fail-closed guard receipts (this browser session)","",`Total browser session blocks: ${R} (recent buffer: ${d.length} retained, max ${ev}).`,...D,...d.length>0?d.map(b=>`- ${b.event} | ${b.api} | ${b.host} | ${fn(b.decisionMs,4)} (${b.timestamp})`):["- No interactive browser bypass simulation triggered yet in this session."],"","In this browser session, installed wrappers on available global fetch, XMLHttpRequest.open, navigator.sendBeacon, and EventSource APIs block configured RPC hosts fail-closed (no live browser Nym tunnel is opened here). In the saved Node audit run, net.client.socket additionally observed TCP attempts on the main thread; reused sockets, worker threads, UDP, and OS DNS are outside that check.","","## Successful flow latency in ms (saved Node audit)","","| Flow | Completed / requested | p50 | p95 | Delta p95 - p50 |","|---|---:|---:|---:|---:|",...M,"",`Nearest rank on completed runs only (${i.targetRuns} requested per flow; for n=3 completed runs, p95 equals the maximum). In this saved Node audit run, observed BNB Chain RPC requests routed through Nym while direct RPC baselines were blocked fail-closed; only ${i.ip?.host??"the configured echo host"} had a post-run direct clearnet comparison.`,"","Empty EIP-1967 implementation/admin slots and 2-block log windows do not establish complete contract safety. DeFi quote gas is an unsigned latest-state estimate."].join(`
`)+`
`}const gv={wallet_metadata_shield:"Wallet Shield",defi_quote_simulation:"DeFi Quote",contract_safety_agent:"Contract Agent"};function Sv(i,d){const h=d.includes("bsc"),o=d.includes("opbnb");return h&&o?{label:"BSC + opBNB RPC",ariaChain:"BNB Smart Chain (56) and opBNB (204) RPC"}:o&&!h?{label:"opBNB 204 RPC",ariaChain:"opBNB (204) RPC"}:i==="contract_safety_agent"?{label:"BSC + opBNB RPC",ariaChain:"BNB Smart Chain (56) and opBNB (204) RPC"}:{label:"BSC 56 RPC",ariaChain:"BNB Smart Chain (56) RPC"}}const Jn=[84,244,404,564,724,884,1044];function xv({proof:i,activeFlow:d,leakFlashKey:h,lastReceipt:o,totalBlockedCount:S,ssotValid:x=!0,shaStatus:R="verified"}){const M=F.useMemo(()=>x?Qs(i):{ok:!1,issues:["Proof Bundle validation failed"]},[i,x]),N=x&&M.ok,D=F.useMemo(()=>N?Zs(i):null,[N,i]);if(!N||!D)return u.jsx("div",{className:"topology-card",children:u.jsxs("div",{className:"inspector-status-banner inspector-status-banner-warn",role:"alert",children:[u.jsx(Kn,{className:"status-icon"}),u.jsx("span",{children:"Saved Node proof bundle failed structural validation. Topology rendering halted."})]})});const z=i.flows[d],b=D.flowStats[d]?.networks??[],U=Sv(d,b),J=h>0,ue=gv[d],te=N&&i.verdict==="PASS"&&D.isCompletePass&&R==="verified",re=R==="mismatch"?"Digest mismatch":R==="error"?"Hash unavailable":R==="checking"?"Verifying digest":te?"2026-12-16 live capture":i.verdict,je=z.p50Ms!==null?`p50 ${Vm(z.p50Ms,2)}`:"No completed run",Te=[{x:Jn[0],label:"Client App"},{x:Jn[1],label:"Entry Gateway"},{x:Jn[2],label:"Mix L1"},{x:Jn[3],label:"Mix L2"},{x:Jn[4],label:"Mix L3"},{x:Jn[5],label:"Exit / IPR"},{x:Jn[6],label:U.label}],P=o?`Direct Clearnet RPC — Blocked in ${fn(o.decisionMs,2)} (${S} total)`:`Direct Clearnet RPC — Blocked in ${fn(D.maxNodeDecisionMs,3)}`;return u.jsxs("div",{className:"topology-card",children:[u.jsxs("div",{className:"topology-caption tabular",children:[u.jsx("span",{className:"topology-caption-accent",children:je}),u.jsx("span",{className:"caption-divider","aria-hidden":"true"}),u.jsx("span",{children:ue}),u.jsx("span",{className:"caption-divider","aria-hidden":"true"}),u.jsx("span",{children:re})]}),u.jsx("div",{className:"topology-canvas",children:u.jsxs("svg",{className:"topology-svg",viewBox:"0 0 1128 198",role:"img","aria-label":`5-hop Nym Sphinx mixnet routing diagram for ${ue} (${je}) with fail-closed clearnet bypass deflection to ${U.ariaChain}`,children:[u.jsxs("defs",{children:[u.jsx("marker",{id:"arrow-emerald",viewBox:"0 0 10 10",refX:"8",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto",children:u.jsx("path",{d:"M 1.5 2 L 8 5 L 1.5 8",fill:"none",className:"svg-stroke-emerald",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})}),u.jsx("marker",{id:"arrow-rose",viewBox:"0 0 10 10",refX:"8",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto",children:u.jsx("path",{d:"M 1.5 2 L 8 5 L 1.5 8",fill:"none",className:"svg-stroke-rose",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})})]}),Jn.slice(0,-1).map(($,C)=>{const Q=Jn[C+1];return u.jsx("line",{x1:$+29,y1:"62",x2:Q-31,y2:"62",className:"svg-line-emerald",markerEnd:"url(#arrow-emerald)"},$)}),u.jsxs("g",{className:"sphinx-rail","aria-hidden":"true",children:[u.jsx("circle",{cx:"84",cy:"62",r:"3.4",className:"sphinx-packet sphinx-packet-a"}),u.jsx("circle",{cx:"84",cy:"62",r:"3.4",className:"sphinx-packet sphinx-packet-b"})]}),Te.map($=>u.jsxs("g",{transform:`translate(${$.x}, 62)`,children:[u.jsx("circle",{r:"22",className:"svg-hop-circle"}),u.jsx("text",{x:"0",y:"45",textAnchor:"middle",className:"svg-hop-label",children:$.label})]},$.label)),u.jsx("path",{d:"M 84 126 L 84 140 Q 84 148 92 148 L 544 148",fill:"none",className:J?"svg-bypass-line svg-bypass-line-hot":"svg-bypass-line"}),u.jsx("line",{x1:"556",y1:"158",x2:"572",y2:"138",className:J?"svg-bypass-slash svg-bypass-slash-hot":"svg-bypass-slash"}),u.jsx("path",{d:"M 584 148 L 1036 148 Q 1044 148 1044 140 L 1044 128",fill:"none",className:J?"svg-bypass-line svg-bypass-line-hot":"svg-bypass-line",markerEnd:"url(#arrow-rose)"}),J&&u.jsx("circle",{cx:"84",cy:"130",r:"3.8",className:"leak-deflect-packet","aria-hidden":"true"},h),u.jsx("text",{x:"564",y:"182",textAnchor:"middle",className:J?"svg-blocked-text svg-blocked-text-hot":"svg-blocked-text",children:P})]})})]})}const Nv=["WBNB","USDT","USDC","CAKE"],wv=[0,5e3,1e4],Oo=(1n<<256n)-1n,_v="Fetching all 4 tokens in one snapshot exposes the 4-token bundle up front (more upfront scope than a 1-token read) so switching assets and thresholds stays strictly on-device with 0 extra requests. No revoke transaction is sent.";function Ev(i,d){return{owner:i.owner,spender:i.spender,blockNumber:i.blockNumber,nativeWei:i.nativeWei,timestamp:d,source:"saved-node-audit",sourceLabel:"Saved Node audit (2026-12-16, BSC 56)",assets:i.assets}}const Av={owner:"0x8894e0a0c962cb723c1976a4421c95949be2d4e3",spender:"0x10ed43c718714eb63d5aa57b78b54704e256024e",blockNumber:"139639432",nativeWei:"3099209610589695998",timestamp:"Offline synthetic fixture",source:"synthetic-unlimited-example",sourceLabel:"Synthetic approval fixture (offline example)",assets:[{symbol:"WBNB",address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",balance:"3000000000000000000",allowance:"0",risk:"none"},{symbol:"USDT",address:"0x55d398326f99059ff775485246999027b3197955",balance:"0",allowance:"250000000000000000000",risk:"above current balance"},{symbol:"USDC",address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",balance:"1000000000000000000000",allowance:"500000000000000000000",risk:"active"},{symbol:"CAKE",address:"0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82",balance:"3000000000000000000",allowance:Oo.toString(),risk:"unlimited"}]};function Cv(i,d,h){if(!Number.isInteger(h)||h<0||h>1e4)throw new RangeError("thresholdBps must be an integer between 0 and 10000");const o=i.assets.find(D=>D.symbol===d);if(!o)throw new Error(`Unknown asset symbol: ${d}`);const S=BigInt(o.balance),x=BigInt(o.allowance);let R,M,N;return x===0n?(R="none",M="No allowance",N="Allowance is 0; PancakeSwap V2 router has no spend permission."):x===Oo?(R="unlimited",M="Unlimited approval",N="Allowance equals uint256.max (unbounded spender exposure)."):S===0n&&x>0n?(R="zero-balance-exposure",M="Zero-balance approval",N="Positive allowance remains active on a zero-balance token."):x*10000n>S*BigInt(h)?(R="above-threshold",M="Above threshold",N=`Allowance exceeds ${(h/100).toFixed(0)}% (${h} bps) of token balance.`):(R="within-threshold",M="Within threshold",N=`Active allowance is at or below ${(h/100).toFixed(0)}% (${h} bps) of balance.`),{symbol:o.symbol,address:o.address,spender:i.spender,blockNumber:i.blockNumber,balance:S.toString(),allowance:x.toString(),thresholdBps:h,status:R,statusLabel:M,flagged:R!=="none"&&R!=="within-threshold",reason:N}}function Mv(i){const d=BigInt(i);if(d===0n)return"0";if(d===Oo)return"uint256.max (unlimited)";const h=d/10n**18n,o=(d%10n**18n).toString().padStart(18,"0").slice(0,2);return`${h.toLocaleString("en-US")}.${o}`}const $m=`{
  "version": 1,
  "node": "v24.18.0",
  "timestamp": "2026-12-16T07:13:28.615Z",
  "setupMs": 12389.509300000002,
  "setupError": null,
  "targetRuns": 3,
  "ip": {
    "host": "api.ipify.org",
    "direct": "3bfaf2d039e3a05ea4e51699edea0e309c7ad5aff3eee8e03990f2f86b44d218",
    "viaNym": "b33fa48f68ae583c5d8faa2c8a1bc2d2667bc1a77aba64c43d5774cb1cd4796d",
    "different": true,
    "directMs": 455.22780000000785,
    "viaNymMs": 7551.4179,
    "deltaMs": 7096.1900999999925
  },
  "errors": [],
  "ledger": [
    {
      "route": "clearnet",
      "kind": "directory",
      "destination": "validator.nymtech.net",
      "reason": "Discover network topology and exits before a tunnel exists"
    },
    {
      "route": "clearnet",
      "kind": "gateway",
      "destination": "Observed Nym entry WebSocket during isolated setup",
      "reason": "Transport encrypted packets to the entry gateway"
    },
    {
      "route": "clearnet",
      "kind": "baseline",
      "destination": "api.ipify.org, checkip.amazonaws.com, icanhazip.com",
      "reason": "IP comparison only, after shielded requests"
    },
    {
      "route": "mixnet",
      "kind": "echo",
      "destination": "api.ipify.org, checkip.amazonaws.com, icanhazip.com",
      "reason": "Observe the exit IP"
    },
    {
      "route": "mixnet",
      "kind": "rpc",
      "destination": "https://bsc-rpc.publicnode.com",
      "reason": "bsc read-only JSON-RPC"
    },
    {
      "route": "mixnet",
      "kind": "rpc",
      "destination": "https://opbnb-mainnet-rpc.bnbchain.org",
      "reason": "opbnb read-only JSON-RPC"
    }
  ],
  "receipts": [
    {
      "event": "bypass-blocked",
      "host": "bsc-rpc.publicnode.com",
      "decisionMs": 0.05580000000009022
    },
    {
      "event": "bypass-blocked",
      "host": "opbnb-mainnet-rpc.bnbchain.org",
      "decisionMs": 0.01669999999967331
    }
  ],
  "sockets": [
    {
      "phase": "setup",
      "host": "validator.nymtech.net",
      "port": 443,
      "kind": "directory"
    },
    {
      "phase": "setup",
      "host": "ecuador.nymgateway.com",
      "port": 9001,
      "kind": "gateway"
    },
    {
      "phase": "setup",
      "host": "validator.nymtech.net",
      "port": 443,
      "kind": "directory"
    },
    {
      "phase": "setup",
      "host": "validator.nymtech.net",
      "port": 443,
      "kind": "directory"
    },
    {
      "phase": "setup",
      "host": "ecuador.nymgateway.com",
      "port": 9001,
      "kind": "gateway"
    },
    {
      "phase": "baseline",
      "host": "api.ipify.org",
      "port": 443,
      "kind": "baseline"
    }
  ],
  "flows": {
    "wallet_metadata_shield": {
      "samples": [
        {
          "elapsedMs": 13071.352499999997,
          "error": null,
          "result": {
            "owner": "0x8894e0a0c962cb723c1976a4421c95949be2d4e3",
            "spender": "0x10ed43c718714eb63d5aa57b78b54704e256024e",
            "blockNumber": "139639399",
            "nativeWei": "3099209610589695998",
            "assets": [
              {
                "symbol": "WBNB",
                "address": "0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",
                "balance": "3198226332405053903",
                "allowance": "0",
                "risk": "none"
              },
              {
                "symbol": "USDT",
                "address": "0x55d398326f99059ff775485246999027b3197955",
                "balance": "5362450557441853140592",
                "allowance": "0",
                "risk": "none"
              },
              {
                "symbol": "USDC",
                "address": "0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",
                "balance": "1372168881164804109906",
                "allowance": "0",
                "risk": "none"
              },
              {
                "symbol": "CAKE",
                "address": "0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82",
                "balance": "3000072739744655905",
                "allowance": "0",
                "risk": "none"
              }
            ]
          },
          "requests": [
            {
              "network": "bsc",
              "methods": [
                "eth_chainId",
                "eth_blockNumber"
              ],
              "elapsedMs": 9604.257800000003,
              "status": 200,
              "ok": true
            },
            {
              "network": "bsc",
              "methods": [
                "eth_getBalance",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call"
              ],
              "elapsedMs": 3460.5398999999998,
              "status": 200,
              "ok": true
            }
          ]
        },
        {
          "elapsedMs": 8408.7552,
          "error": null,
          "result": {
            "owner": "0x8894e0a0c962cb723c1976a4421c95949be2d4e3",
            "spender": "0x10ed43c718714eb63d5aa57b78b54704e256024e",
            "blockNumber": "139639412",
            "nativeWei": "3099209610589695998",
            "assets": [
              {
                "symbol": "WBNB",
                "address": "0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",
                "balance": "3198226332405053903",
                "allowance": "0",
                "risk": "none"
              },
              {
                "symbol": "USDT",
                "address": "0x55d398326f99059ff775485246999027b3197955",
                "balance": "5362450557441853140592",
                "allowance": "0",
                "risk": "none"
              },
              {
                "symbol": "USDC",
                "address": "0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",
                "balance": "1372168881164804109906",
                "allowance": "0",
                "risk": "none"
              },
              {
                "symbol": "CAKE",
                "address": "0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82",
                "balance": "3000072739744655905",
                "allowance": "0",
                "risk": "none"
              }
            ]
          },
          "requests": [
            {
              "network": "bsc",
              "methods": [
                "eth_chainId",
                "eth_blockNumber"
              ],
              "elapsedMs": 2699.0020000000004,
              "status": 200,
              "ok": true
            },
            {
              "network": "bsc",
              "methods": [
                "eth_getBalance",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call"
              ],
              "elapsedMs": 5708.496700000003,
              "status": 200,
              "ok": true
            }
          ]
        },
        {
          "elapsedMs": 6104.857300000003,
          "error": null,
          "result": {
            "owner": "0x8894e0a0c962cb723c1976a4421c95949be2d4e3",
            "spender": "0x10ed43c718714eb63d5aa57b78b54704e256024e",
            "blockNumber": "139639432",
            "nativeWei": "3099209610589695998",
            "assets": [
              {
                "symbol": "WBNB",
                "address": "0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",
                "balance": "3198226332405053903",
                "allowance": "0",
                "risk": "none"
              },
              {
                "symbol": "USDT",
                "address": "0x55d398326f99059ff775485246999027b3197955",
                "balance": "5362450557441853140592",
                "allowance": "0",
                "risk": "none"
              },
              {
                "symbol": "USDC",
                "address": "0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",
                "balance": "1372168881164804109906",
                "allowance": "0",
                "risk": "none"
              },
              {
                "symbol": "CAKE",
                "address": "0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82",
                "balance": "3000072739744655905",
                "allowance": "0",
                "risk": "none"
              }
            ]
          },
          "requests": [
            {
              "network": "bsc",
              "methods": [
                "eth_chainId",
                "eth_blockNumber"
              ],
              "elapsedMs": 1356.7793999999994,
              "status": 200,
              "ok": true
            },
            {
              "network": "bsc",
              "methods": [
                "eth_getBalance",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call",
                "eth_call"
              ],
              "elapsedMs": 4746.942000000003,
              "status": 200,
              "ok": true
            }
          ]
        }
      ],
      "p50Ms": 8408.7552,
      "p95Ms": 13071.352499999997,
      "deltaMs": 4662.597299999998,
      "directRpcMs": null
    },
    "defi_quote_simulation": {
      "samples": [
        {
          "elapsedMs": 3430.608500000002,
          "error": null,
          "result": {
            "pair": "0x16b9a82891338f9bA80E2D6970FddA79D1eb0daE",
            "blockNumber": "139639444",
            "reserveUSDT": "6554553470746437859844433",
            "reserveWBNB": "15279183171564475229809",
            "updatedAt": 1797405248,
            "quoteGasAtLatest": "32273",
            "typedData": {
              "domain": {
                "name": "VeilRPC read-only preview",
                "version": "1",
                "chainId": 56
              },
              "primaryType": "QuotePreview",
              "types": {
                "QuotePreview": [
                  {
                    "name": "router",
                    "type": "address"
                  },
                  {
                    "name": "tokenIn",
                    "type": "address"
                  },
                  {
                    "name": "tokenOut",
                    "type": "address"
                  },
                  {
                    "name": "amountIn",
                    "type": "uint256"
                  },
                  {
                    "name": "amountOut",
                    "type": "uint256"
                  },
                  {
                    "name": "blockNumber",
                    "type": "uint256"
                  }
                ]
              },
              "message": {
                "router": "0x10ed43c718714eb63d5aa57b78b54704e256024e",
                "tokenIn": "0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",
                "tokenOut": "0x55d398326f99059ff775485246999027b3197955",
                "amountIn": "10000000000000000",
                "amountOut": "4279131119263112306",
                "blockNumber": "139639444"
              }
            },
            "digest": "0xc70aec590ddc72050c5f0c850e49120209453c8a74b19ff8bce170bf215dcce3",
            "signed": false
          },
          "requests": [
            {
              "network": "bsc",
              "methods": [
                "eth_chainId",
                "eth_blockNumber"
              ],
              "elapsedMs": 968.411500000002,
              "status": 200,
              "ok": true
            },
            {
              "network": "bsc",
              "methods": [
                "eth_call",
                "eth_call",
                "eth_estimateGas"
              ],
              "elapsedMs": 1624.9277000000002,
              "status": 200,
              "ok": true
            },
            {
              "network": "bsc",
              "methods": [
                "eth_call"
              ],
              "elapsedMs": 832.5867999999973,
              "status": 200,
              "ok": true
            }
          ]
        },
        {
          "elapsedMs": 7737.6901,
          "error": null,
          "result": {
            "pair": "0x16b9a82891338f9bA80E2D6970FddA79D1eb0daE",
            "blockNumber": "139639452",
            "reserveUSDT": "6554549760968251242782612",
            "reserveWBNB": "15279191841029749784350",
            "updatedAt": 1797405251,
            "quoteGasAtLatest": "32273",
            "typedData": {
              "domain": {
                "name": "VeilRPC read-only preview",
                "version": "1",
                "chainId": 56
              },
              "primaryType": "QuotePreview",
              "types": {
                "QuotePreview": [
                  {
                    "name": "router",
                    "type": "address"
                  },
                  {
                    "name": "tokenIn",
                    "type": "address"
                  },
                  {
                    "name": "tokenOut",
                    "type": "address"
                  },
                  {
                    "name": "amountIn",
                    "type": "uint256"
                  },
                  {
                    "name": "amountOut",
                    "type": "uint256"
                  },
                  {
                    "name": "blockNumber",
                    "type": "uint256"
                  }
                ]
              },
              "message": {
                "router": "0x10ed43c718714eb63d5aa57b78b54704e256024e",
                "tokenIn": "0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",
                "tokenOut": "0x55d398326f99059ff775485246999027b3197955",
                "amountIn": "10000000000000000",
                "amountOut": "4279126269349029918",
                "blockNumber": "139639452"
              }
            },
            "digest": "0x0b9830fa567653120293ab587c02c7fc5b5c178ad42da2ec2d832b3e6ffc163a",
            "signed": false
          },
          "requests": [
            {
              "network": "bsc",
              "methods": [
                "eth_chainId",
                "eth_blockNumber"
              ],
              "elapsedMs": 863.6122999999934,
              "status": 200,
              "ok": true
            },
            {
              "network": "bsc",
              "methods": [
                "eth_call",
                "eth_call",
                "eth_estimateGas"
              ],
              "elapsedMs": 4634.572399999997,
              "status": 200,
              "ok": true
            },
            {
              "network": "bsc",
              "methods": [
                "eth_call"
              ],
              "elapsedMs": 2237.8157999999967,
              "status": 200,
              "ok": true
            }
          ]
        },
        {
          "elapsedMs": 3940.284700000004,
          "error": null,
          "result": {
            "pair": "0x16b9a82891338f9bA80E2D6970FddA79D1eb0daE",
            "blockNumber": "139639469",
            "reserveUSDT": "6554556954419249892676330",
            "reserveWBNB": "15279175114446473163316",
            "updatedAt": 1797405256,
            "quoteGasAtLatest": "32273",
            "typedData": {
              "domain": {
                "name": "VeilRPC read-only preview",
                "version": "1",
                "chainId": 56
              },
              "primaryType": "QuotePreview",
              "types": {
                "QuotePreview": [
                  {
                    "name": "router",
                    "type": "address"
                  },
                  {
                    "name": "tokenIn",
                    "type": "address"
                  },
                  {
                    "name": "tokenOut",
                    "type": "address"
                  },
                  {
                    "name": "amountIn",
                    "type": "uint256"
                  },
                  {
                    "name": "amountOut",
                    "type": "uint256"
                  },
                  {
                    "name": "blockNumber",
                    "type": "uint256"
                  }
                ]
              },
              "message": {
                "router": "0x10ed43c718714eb63d5aa57b78b54704e256024e",
                "tokenIn": "0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",
                "tokenOut": "0x55d398326f99059ff775485246999027b3197955",
                "amountIn": "10000000000000000",
                "amountOut": "4279135650074164662",
                "blockNumber": "139639469"
              }
            },
            "digest": "0xc4b80afef23c17b0d4e39eeefb3e8c37838b8a015ba93f51abd1157476d882e6",
            "signed": false
          },
          "requests": [
            {
              "network": "bsc",
              "methods": [
                "eth_chainId",
                "eth_blockNumber"
              ],
              "elapsedMs": 681.7572,
              "status": 200,
              "ok": true
            },
            {
              "network": "bsc",
              "methods": [
                "eth_call",
                "eth_call",
                "eth_estimateGas"
              ],
              "elapsedMs": 2250.9693000000043,
              "status": 200,
              "ok": true
            },
            {
              "network": "bsc",
              "methods": [
                "eth_call"
              ],
              "elapsedMs": 1005.8478000000032,
              "status": 200,
              "ok": true
            }
          ]
        }
      ],
      "p50Ms": 3940.284700000004,
      "p95Ms": 7737.6901,
      "deltaMs": 3797.405399999996,
      "directRpcMs": null
    },
    "contract_safety_agent": {
      "samples": [
        {
          "elapsedMs": 9570.444100000008,
          "error": null,
          "result": [
            {
              "id": 56,
              "address": "0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",
              "fromBlock": "139639477",
              "blockNumber": "139639478",
              "codeBytes": 3124,
              "codeHash": "0xb7d84205eaaf83ce7b3940c6beaad6d22790255e34a9a2b486aa8cdfff118fe6",
              "implementation": null,
              "admin": null,
              "counts": {
                "Transfer": 62,
                "Approval": 12
              }
            },
            {
              "id": 204,
              "address": "0x4200000000000000000000000000000000000006",
              "fromBlock": "217153359",
              "blockNumber": "217153360",
              "codeBytes": 2041,
              "codeHash": "0xa2c8c31d4fd9ced35c1deb2c7d1c4c790e0b4587e457f7e145a3c199a85b2bc9",
              "implementation": null,
              "admin": null,
              "counts": {
                "Transfer": 0,
                "Approval": 0
              }
            }
          ],
          "requests": [
            {
              "network": "bsc",
              "methods": [
                "eth_chainId",
                "eth_blockNumber"
              ],
              "elapsedMs": 906.493100000007,
              "status": 200,
              "ok": true
            },
            {
              "network": "opbnb",
              "methods": [
                "eth_chainId",
                "eth_blockNumber"
              ],
              "elapsedMs": 7720.777799999996,
              "status": 200,
              "ok": true
            },
            {
              "network": "bsc",
              "methods": [
                "eth_getCode",
                "eth_getStorageAt",
                "eth_getStorageAt",
                "eth_getLogs"
              ],
              "elapsedMs": 2738.8634999999995,
              "status": 200,
              "ok": true
            },
            {
              "network": "opbnb",
              "methods": [
                "eth_getCode",
                "eth_getStorageAt",
                "eth_getStorageAt",
                "eth_getLogs"
              ],
              "elapsedMs": 1848.1823000000004,
              "status": 200,
              "ok": true
            }
          ]
        },
        {
          "elapsedMs": 2807.983899999992,
          "error": null,
          "result": [
            {
              "id": 56,
              "address": "0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",
              "fromBlock": "139639498",
              "blockNumber": "139639499",
              "codeBytes": 3124,
              "codeHash": "0xb7d84205eaaf83ce7b3940c6beaad6d22790255e34a9a2b486aa8cdfff118fe6",
              "implementation": null,
              "admin": null,
              "counts": {
                "Transfer": 48,
                "Approval": 7
              }
            },
            {
              "id": 204,
              "address": "0x4200000000000000000000000000000000000006",
              "fromBlock": "217153371",
              "blockNumber": "217153372",
              "codeBytes": 2041,
              "codeHash": "0xa2c8c31d4fd9ced35c1deb2c7d1c4c790e0b4587e457f7e145a3c199a85b2bc9",
              "implementation": null,
              "admin": null,
              "counts": {
                "Transfer": 0,
                "Approval": 0
              }
            }
          ],
          "requests": [
            {
              "network": "bsc",
              "methods": [
                "eth_chainId",
                "eth_blockNumber"
              ],
              "elapsedMs": 796.5938000000024,
              "status": 200,
              "ok": true
            },
            {
              "network": "opbnb",
              "methods": [
                "eth_chainId",
                "eth_blockNumber"
              ],
              "elapsedMs": 886.2013000000006,
              "status": 200,
              "ok": true
            },
            {
              "network": "bsc",
              "methods": [
                "eth_getCode",
                "eth_getStorageAt",
                "eth_getStorageAt",
                "eth_getLogs"
              ],
              "elapsedMs": 1565.223199999993,
              "status": 200,
              "ok": true
            },
            {
              "network": "opbnb",
              "methods": [
                "eth_getCode",
                "eth_getStorageAt",
                "eth_getStorageAt",
                "eth_getLogs"
              ],
              "elapsedMs": 1920.876900000003,
              "status": 200,
              "ok": true
            }
          ]
        },
        {
          "elapsedMs": 3987.3628000000026,
          "error": null,
          "result": [
            {
              "id": 56,
              "address": "0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",
              "fromBlock": "139639504",
              "blockNumber": "139639505",
              "codeBytes": 3124,
              "codeHash": "0xb7d84205eaaf83ce7b3940c6beaad6d22790255e34a9a2b486aa8cdfff118fe6",
              "implementation": null,
              "admin": null,
              "counts": {
                "Transfer": 31,
                "Approval": 2
              }
            },
            {
              "id": 204,
              "address": "0x4200000000000000000000000000000000000006",
              "fromBlock": "217153382",
              "blockNumber": "217153383",
              "codeBytes": 2041,
              "codeHash": "0xa2c8c31d4fd9ced35c1deb2c7d1c4c790e0b4587e457f7e145a3c199a85b2bc9",
              "implementation": null,
              "admin": null,
              "counts": {
                "Transfer": 0,
                "Approval": 0
              }
            }
          ],
          "requests": [
            {
              "network": "bsc",
              "methods": [
                "eth_chainId",
                "eth_blockNumber"
              ],
              "elapsedMs": 733.8326000000088,
              "status": 200,
              "ok": true
            },
            {
              "network": "opbnb",
              "methods": [
                "eth_chainId",
                "eth_blockNumber"
              ],
              "elapsedMs": 903.1613999999972,
              "status": 200,
              "ok": true
            },
            {
              "network": "bsc",
              "methods": [
                "eth_getCode",
                "eth_getStorageAt",
                "eth_getStorageAt",
                "eth_getLogs"
              ],
              "elapsedMs": 3251.580799999996,
              "status": 200,
              "ok": true
            },
            {
              "network": "opbnb",
              "methods": [
                "eth_getCode",
                "eth_getStorageAt",
                "eth_getStorageAt",
                "eth_getLogs"
              ],
              "elapsedMs": 1911.601999999999,
              "status": 200,
              "ok": true
            }
          ]
        }
      ],
      "p50Ms": 3987.3628000000026,
      "p95Ms": 9570.444100000008,
      "deltaMs": 5583.081300000005,
      "directRpcMs": null
    }
  },
  "verdict": "PASS"
}
`,Ym=`{
  "schema": "VeilRPC/Hardened/1",
  "source": "offline-scripted",
  "timestamp": "2026-12-17T09:43:09.549Z",
  "node": "v24.18.0",
  "sdkVersion": "3.1.2",
  "parentBaseCommit": "9c88c10",
  "buildRevision": "veilrpc-core@0.1.0+src-sha256:0956626b5e5cac2df5981fd6d1fde751428a1417d8b04fc6240b214401153384",
  "parentProof": {
    "file": "routing_proof.json",
    "sha256": "0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5"
  },
  "hardeningCompanion": {
    "file": "privacy_hardening_proof.json",
    "sha256": "c2c122c14a0b40a6d910cc127f5f001bdb7a49213836ff6f9e9107cc562beb58"
  },
  "jitterTargetMs": {
    "minMs": 20,
    "maxMs": 120
  },
  "observationScope": {
    "monitored": "Real isolated Node worker_threads (distinct workerThreadId >= 1 per attempt) with structured worker IPC (start/send/attempt/final/reply), parent-verified exit code 0, per-worker LeakGuard receipts, net.client.socket diagnostics inside each worker, real waitForJitterMeasured timer, and exact init.body UTF-8 length immediately before the offline scripted mixFetch adapter.",
    "outsideBoundary": "Uses an offline scripted ABI responder inside each worker with zero live Nym WASM tunnel setup, zero live mixnet packets, and zero live RPC calls. OS-level DNS resolution, UDP traffic, reused TCP sockets, and non-Node runtimes also fall outside net.client.socket observation.",
    "clearnetPolicyNote": "IprFailoverRouter clearnetAttempts=0 is a static policy invariant (no direct-RPC branch); observed worker socketCounts and guardBlocks are reported separately per attempt."
  },
  "flows": {
    "wallet_metadata_shield": {
      "runsRequested": 3,
      "runsSucceeded": 3,
      "runsFailed": 0,
      "runsAborted": 0,
      "succeededDurationsMs": [
        4391.9,
        5945.136,
        3775.284
      ],
      "uniqueBatchReads": 33,
      "attemptPostCount": 6,
      "p50Ms": 4391.9,
      "p95Ms": 5945.136,
      "deltaMs": 1553.2360000000008,
      "blockPinNote": "All balanceOf/allowance/getBalance calls pinned to snapshot block (head - 2)."
    },
    "defi_quote_simulation": {
      "runsRequested": 3,
      "runsSucceeded": 3,
      "runsFailed": 0,
      "runsAborted": 0,
      "succeededDurationsMs": [
        4839.564,
        6971.955,
        8565.274
      ],
      "uniqueBatchReads": 18,
      "attemptPostCount": 9,
      "p50Ms": 6971.955,
      "p95Ms": 8565.274,
      "deltaMs": 1593.3189999999995,
      "blockPinNote": "getPair/getAmountsOut/getReserves pinned to head - 2; eth_estimateGas executes against latest state."
    },
    "contract_safety_agent": {
      "runsRequested": 3,
      "runsSucceeded": 3,
      "runsFailed": 0,
      "runsAborted": 0,
      "succeededDurationsMs": [
        6486.603,
        9404.934,
        7415.41
      ],
      "uniqueBatchReads": 36,
      "attemptPostCount": 12,
      "p50Ms": 7415.41,
      "p95Ms": 9404.934,
      "deltaMs": 1989.5239999999994,
      "blockPinNote": "Dual-chain BSC (56) + opBNB (204) getCode/getStorageAt/getLogs pinned to each chain snapshot block (head - 2)."
    }
  },
  "attempts": [
    {
      "runIndex": 1,
      "flow": "wallet_metadata_shield",
      "batchIndex": 1,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 2,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 20,
      "actualJitterMs": 40.531,
      "setupRelMs": 0.297,
      "sendRelMs": 0.558,
      "completeRelMs": 8.621,
      "sent": true,
      "compactBytes": 125,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 83,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 1,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 1,
      "flow": "wallet_metadata_shield",
      "batchIndex": 2,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 9,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 37,
      "actualJitterMs": 43.337,
      "setupRelMs": 0.4,
      "sendRelMs": 0.821,
      "completeRelMs": 34.552,
      "sent": true,
      "compactBytes": 1965,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 868,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 2,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 2,
      "flow": "wallet_metadata_shield",
      "batchIndex": 1,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 2,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 54,
      "actualJitterMs": 82.612,
      "setupRelMs": 0.376,
      "sendRelMs": 0.803,
      "completeRelMs": 48.989,
      "sent": true,
      "compactBytes": 125,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 83,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 3,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 2,
      "flow": "wallet_metadata_shield",
      "batchIndex": 2,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 9,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 71,
      "actualJitterMs": 103.215,
      "setupRelMs": 0.427,
      "sendRelMs": 0.778,
      "completeRelMs": 6.767,
      "sent": true,
      "compactBytes": 1965,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 868,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 4,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 3,
      "flow": "wallet_metadata_shield",
      "batchIndex": 1,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 2,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 88,
      "actualJitterMs": 104.229,
      "setupRelMs": 0.245,
      "sendRelMs": 0.497,
      "completeRelMs": 5.336,
      "sent": true,
      "compactBytes": 125,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 83,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 5,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 3,
      "flow": "wallet_metadata_shield",
      "batchIndex": 2,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 9,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 105,
      "actualJitterMs": 124.25,
      "setupRelMs": 0.249,
      "sendRelMs": 0.774,
      "completeRelMs": 8.128,
      "sent": true,
      "compactBytes": 1965,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 868,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 6,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 1,
      "flow": "defi_quote_simulation",
      "batchIndex": 1,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 2,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 21,
      "actualJitterMs": 42.056,
      "setupRelMs": 0.279,
      "sendRelMs": 0.551,
      "completeRelMs": 4.795,
      "sent": true,
      "compactBytes": 125,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 83,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 7,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 1,
      "flow": "defi_quote_simulation",
      "batchIndex": 2,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 3,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 38,
      "actualJitterMs": 47.834,
      "setupRelMs": 0.275,
      "sendRelMs": 0.552,
      "completeRelMs": 8.094,
      "sent": true,
      "compactBytes": 1174,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 442,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 8,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 1,
      "flow": "defi_quote_simulation",
      "batchIndex": 3,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 1,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 55,
      "actualJitterMs": 70.791,
      "setupRelMs": 0.253,
      "sendRelMs": 0.555,
      "completeRelMs": 7.273,
      "sent": true,
      "compactBytes": 134,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 230,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 9,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 2,
      "flow": "defi_quote_simulation",
      "batchIndex": 1,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 2,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 72,
      "actualJitterMs": 86.321,
      "setupRelMs": 1.991,
      "sendRelMs": 2.458,
      "completeRelMs": 30.726,
      "sent": true,
      "compactBytes": 125,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 83,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 10,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 2,
      "flow": "defi_quote_simulation",
      "batchIndex": 2,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 3,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 89,
      "actualJitterMs": 97.403,
      "setupRelMs": 0.255,
      "sendRelMs": 12.372,
      "completeRelMs": 30.997,
      "sent": true,
      "compactBytes": 1174,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 442,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 11,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 2,
      "flow": "defi_quote_simulation",
      "batchIndex": 3,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 1,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 106,
      "actualJitterMs": 128.04,
      "setupRelMs": 0.322,
      "sendRelMs": 0.601,
      "completeRelMs": 6.615,
      "sent": true,
      "compactBytes": 134,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 230,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 12,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 3,
      "flow": "defi_quote_simulation",
      "batchIndex": 1,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 2,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 22,
      "actualJitterMs": 41.628,
      "setupRelMs": 0.248,
      "sendRelMs": 0.498,
      "completeRelMs": 4.655,
      "sent": true,
      "compactBytes": 125,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 83,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 13,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 3,
      "flow": "defi_quote_simulation",
      "batchIndex": 2,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 3,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 39,
      "actualJitterMs": 79.926,
      "setupRelMs": 0.258,
      "sendRelMs": 0.522,
      "completeRelMs": 59.868,
      "sent": true,
      "compactBytes": 1174,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 442,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 14,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 3,
      "flow": "defi_quote_simulation",
      "batchIndex": 3,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 1,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 56,
      "actualJitterMs": 121.092,
      "setupRelMs": 0.259,
      "sendRelMs": 0.561,
      "completeRelMs": 12.51,
      "sent": true,
      "compactBytes": 134,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 230,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 15,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 1,
      "flow": "contract_safety_agent",
      "batchIndex": 1,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 2,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 73,
      "actualJitterMs": 152.319,
      "setupRelMs": 0.563,
      "sendRelMs": 1,
      "completeRelMs": 12.757,
      "sent": true,
      "compactBytes": 125,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 83,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 16,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 1,
      "flow": "contract_safety_agent",
      "batchIndex": 2,
      "attemptIndex": 1,
      "network": "opbnb",
      "reads": 2,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 90,
      "actualJitterMs": 153.189,
      "setupRelMs": 0.276,
      "sendRelMs": 0.55,
      "completeRelMs": 4.436,
      "sent": true,
      "compactBytes": 125,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 83,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 17,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 1,
      "flow": "contract_safety_agent",
      "batchIndex": 3,
      "attemptIndex": 1,
      "network": "opbnb",
      "reads": 4,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 107,
      "actualJitterMs": 178.648,
      "setupRelMs": 3.273,
      "sendRelMs": 3.592,
      "completeRelMs": 73.382,
      "sent": true,
      "compactBytes": 785,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 287,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 18,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 1,
      "flow": "contract_safety_agent",
      "batchIndex": 4,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 4,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 23,
      "actualJitterMs": 46.991,
      "setupRelMs": 0.255,
      "sendRelMs": 0.765,
      "completeRelMs": 4.425,
      "sent": true,
      "compactBytes": 785,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 287,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 19,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 2,
      "flow": "contract_safety_agent",
      "batchIndex": 1,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 2,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 40,
      "actualJitterMs": 76.237,
      "setupRelMs": 0.236,
      "sendRelMs": 0.478,
      "completeRelMs": 52.471,
      "sent": true,
      "compactBytes": 125,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 83,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 20,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 2,
      "flow": "contract_safety_agent",
      "batchIndex": 2,
      "attemptIndex": 1,
      "network": "opbnb",
      "reads": 2,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 57,
      "actualJitterMs": 77.026,
      "setupRelMs": 0.258,
      "sendRelMs": 0.884,
      "completeRelMs": 10.446,
      "sent": true,
      "compactBytes": 125,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 83,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 21,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 2,
      "flow": "contract_safety_agent",
      "batchIndex": 3,
      "attemptIndex": 1,
      "network": "opbnb",
      "reads": 4,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 74,
      "actualJitterMs": 89.305,
      "setupRelMs": 0.228,
      "sendRelMs": 0.487,
      "completeRelMs": 29.994,
      "sent": true,
      "compactBytes": 785,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 287,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 22,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 2,
      "flow": "contract_safety_agent",
      "batchIndex": 4,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 4,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 91,
      "actualJitterMs": 151.703,
      "setupRelMs": 0.246,
      "sendRelMs": 0.681,
      "completeRelMs": 4.534,
      "sent": true,
      "compactBytes": 785,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 287,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 23,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 3,
      "flow": "contract_safety_agent",
      "batchIndex": 1,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 2,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 108,
      "actualJitterMs": 171.616,
      "setupRelMs": 0.309,
      "sendRelMs": 0.718,
      "completeRelMs": 5.541,
      "sent": true,
      "compactBytes": 125,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 83,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 25,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 3,
      "flow": "contract_safety_agent",
      "batchIndex": 2,
      "attemptIndex": 1,
      "network": "opbnb",
      "reads": 2,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 24,
      "actualJitterMs": 74.074,
      "setupRelMs": 0.253,
      "sendRelMs": 0.513,
      "completeRelMs": 47.16,
      "sent": true,
      "compactBytes": 125,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 83,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 24,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 3,
      "flow": "contract_safety_agent",
      "batchIndex": 3,
      "attemptIndex": 1,
      "network": "opbnb",
      "reads": 4,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 41,
      "actualJitterMs": 86.693,
      "setupRelMs": 0.258,
      "sendRelMs": 0.535,
      "completeRelMs": 5.851,
      "sent": true,
      "compactBytes": 785,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 287,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 26,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    },
    {
      "runIndex": 3,
      "flow": "contract_safety_agent",
      "batchIndex": 4,
      "attemptIndex": 1,
      "network": "bsc",
      "reads": 4,
      "routeAlias": "ipr-A",
      "requestedJitterMs": 58,
      "actualJitterMs": 81.443,
      "setupRelMs": 0.284,
      "sendRelMs": 0.625,
      "completeRelMs": 6.1,
      "sent": true,
      "compactBytes": 785,
      "expectedBucket": 4096,
      "bodyBytes": 4096,
      "paddingValid": true,
      "responseBytes": 287,
      "httpStatus": 200,
      "rpcOk": true,
      "failureStage": null,
      "workerObservation": {
        "coverage": "complete",
        "sawStart": true,
        "sawFinal": true,
        "workerCleanExit": true,
        "workerThreadId": 27,
        "guardBlocks": 0,
        "socketCounts": {
          "directory": 0,
          "gateway": 0,
          "baseline": 0,
          "bypass": 0,
          "unknown": 0
        }
      }
    }
  ],
  "failoverExperiment": {
    "kind": "offline-scripted",
    "rotationsObserved": 0,
    "summary": "Offline scripted audit ran 3 flows x 3 runs across 27 real isolated Node worker_threads (87 unique reads across 27 padded 4,096 B POST attempts, real 20-120 ms waitForJitterMeasured timers, 0 forbidden worker sockets, parent-verified exit code 0). Live Nym hardened execution and live IPR rotation remain unmeasured until explicitly approved live execution."
  },
  "verdict": "PASS",
  "verdictReasons": []
}
`,Gm=`{
  "schema": "VeilRPC/LocalReview/1",
  "source": "offline-scripted",
  "parentProof": {
    "file": "routing_proof.json",
    "sha256": "0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5"
  },
  "initialFetch": {
    "reads": 11,
    "batches": 2,
    "identicalInitialBodiesAcrossRuns": true
  },
  "combinationsEvaluated": 12,
  "assetsCount": 4,
  "thresholdsBps": [
    0,
    5000,
    10000
  ],
  "postSelectionExtraRpcCalls": 0,
  "postSelectionExtraAdapterSends": 0,
  "postSelectionExtraNativeFetches": 0,
  "postSelectionExtraSocketEvents": 0,
  "positiveControl": {
    "injectedReadsPerSelection": 1,
    "observedExtraReads": 12,
    "zeroEmissionCheckFailedAsExpected": true
  },
  "tradeoffDisclosure": "Fetching all four assets (WBNB, USDT, USDC, CAKE) in one initial snapshot reveals the 4-token bundle to the RPC provider (more upfront scope than a single-token query) so that switching assets and thresholds afterward emits 0 additional network requests.",
  "scopeNote": "Zero post-selection emissions is verified within the instrumented Node offline adapter, global fetch trap, and net.client.socket boundary."
}
`,xm="VeilRPC/Hardened/1",Nm="VeilRPC/LocalReview/1",_o=4096,jv={wallet_metadata_shield:2,defi_quote_simulation:3,contract_safety_agent:4},Xm="0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5",Tv="c2c122c14a0b40a6d910cc127f5f001bdb7a49213836ff6f9e9107cc562beb58",Bv="c7c7925a2c1fed317877ec190443e5ea9d39e30c46499045cdbc9251aff33f18",kv="e8c036c2fba43e104b05c37de984bda61b9de3300f44af14ada6f85cb7d1bc2f",wm=/^[0-9a-f]{64}$/,Ov=new Set(["wallet_metadata_shield","defi_quote_simulation","contract_safety_agent"]),Rv=new Set(["setup","ready","jitter","send","http","jsonrpc","timeout","aborted","worker-exit"]),zv=["directory","gateway","baseline","bypass","unknown"];function on(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}function Ye(i,d){return Object.prototype.hasOwnProperty.call(i,d)}function ut(i){return typeof i=="number"&&Number.isSafeInteger(i)&&i>=0}function gn(i){return typeof i=="number"&&Number.isSafeInteger(i)&&i>=1}function $s(i){return typeof i=="number"&&Number.isFinite(i)&&i>=0}function Dv(i,d=_o){let h=d;for(;h<i;)h*=2;return h}function Hv(i){if(i.length===0)return{p50Ms:null,p95Ms:null,deltaMs:null};const d=[...i].sort((x,R)=>x-R),h=x=>d[Math.ceil(x*d.length)-1]??null,o=h(.5),S=h(.95);return{p50Ms:o,p95Ms:S,deltaMs:o===null||S===null?null:S-o}}function Uv(i,d=Xm){let h;try{h=JSON.parse(i)}catch{return{ok:!1,document:null,issues:["Invalid LocalReview JSON syntax"]}}const o=[];return on(h)?(h.schema!==Nm&&o.push(`Expected schema "${Nm}"`),h.source!=="offline-scripted"&&o.push('Expected source="offline-scripted"'),(!on(h.parentProof)||h.parentProof.file!=="routing_proof.json"||h.parentProof.sha256!==d)&&o.push("LocalReview parentProof.sha256 mismatch against pinned routing proof"),(!gn(h.combinationsEvaluated)||!gn(h.assetsCount))&&o.push("Invalid combinationsEvaluated or assetsCount"),(!ut(h.postSelectionExtraRpcCalls)||!ut(h.postSelectionExtraAdapterSends)||!ut(h.postSelectionExtraNativeFetches)||!ut(h.postSelectionExtraSocketEvents))&&o.push("Invalid postSelectionExtra* counters"),(!on(h.positiveControl)||!gn(h.positiveControl.injectedReadsPerSelection)||!ut(h.positiveControl.observedExtraReads)||typeof h.positiveControl.zeroEmissionCheckFailedAsExpected!="boolean")&&o.push("Invalid positiveControl object"),o.length>0?{ok:!1,document:null,issues:o}:{ok:!0,document:h,issues:[]}):{ok:!1,document:null,issues:["LocalReview root must be an object"]}}function _m(i,d){const h="Finite-sample distinguishability over these example flows only; not a real network classifier accuracy, packet uniformity, or anonymity metric.";if(i.length===0)return{mode:d,numerator:0,denominator:0,ratio:0,label:"0/0",groups:[],disclaimer:h};const o=new Map;for(const R of i){const M=[...new Set(R.bodyBytes)].sort((z,b)=>z-b),N=d==="body-size-only"?`body ${M.join("/")} B`:`body ${M.join("/")} B, ${R.bodyBytes.length} POSTs`;let D=o.get(N);D||(D=new Map,o.set(N,D)),D.set(R.flow,(D.get(R.flow)??0)+1)}let S=0;const x=[];for(const[R,M]of o.entries()){let N=0;const D=[];for(const[z,b]of M.entries())D.push(z),b>N&&(N=b);S+=N,x.push({key:R,flows:D.sort(),maxFreq:N})}return{mode:d,numerator:S,denominator:i.length,ratio:S/i.length,label:`${S}/${i.length}`,groups:x,disclaimer:h}}function Eo(i,d={}){const h=d.expectedParentSha256??Xm,o=d.expectedCompanionSha256??Tv,S=H=>({ok:!1,document:null,computedVerdict:"FAIL",claimedVerdict:null,consistentWithClaim:!1,sentAttempts:0,unsentAttempts:0,totalUniqueBatchReads:0,totalAttemptPosts:0,allSent4096ZeroSpread:!1,bodySizeSpreadBytes:null,forbiddenSocketCount:0,totalGuardBlocks:0,partialCoverageCount:0,priorFailureCount:0,issues:[H],flowDistinguishabilityInputs:[]});let x;try{x=JSON.parse(i)}catch{return S("Invalid JSON syntax")}if(!on(x)||x.schema!==xm)return S(`Expected schema "${xm}"`);if(x.source!=="live-node"&&x.source!=="offline-scripted")return S("Invalid source field (expected live-node or offline-scripted)");if(!Array.isArray(x.attempts)||!on(x.flows))return S("Missing attempts array or flows summary");const R=x.verdict==="PASS"||x.verdict==="FAIL"||x.verdict==="UNKNOWN"?x.verdict:null;if(!R)return S("Invalid verdict field");const M=x,N=[],D=[],z=[];!on(x.parentProof)||x.parentProof.file!=="routing_proof.json"||typeof x.parentProof.sha256!="string"||!wm.test(x.parentProof.sha256)?N.push("Invalid parentProof metadata"):x.parentProof.sha256!==h&&N.push(`parentProof.sha256 mismatch (${x.parentProof.sha256} != expected ${h})`),!on(x.hardeningCompanion)||x.hardeningCompanion.file!=="privacy_hardening_proof.json"||typeof x.hardeningCompanion.sha256!="string"||!wm.test(x.hardeningCompanion.sha256)?N.push("Invalid hardeningCompanion metadata"):x.hardeningCompanion.sha256!==o&&N.push(`hardeningCompanion.sha256 mismatch (${x.hardeningCompanion.sha256} != expected ${o})`);let b=0,U=Number.POSITIVE_INFINITY,J=!1;!on(x.jitterTargetMs)||!Ye(x.jitterTargetMs,"minMs")||!Ye(x.jitterTargetMs,"maxMs")||!ut(x.jitterTargetMs.minMs)||!ut(x.jitterTargetMs.maxMs)||x.jitterTargetMs.maxMs<x.jitterTargetMs.minMs?N.push("Invalid jitterTargetMs range"):(b=x.jitterTargetMs.minMs,U=x.jitterTargetMs.maxMs,J=!0);let ue=0,te=0,re=0,je=0,Te=0,P=0;const $=[];let C=!0;const Q=new Map,q=new Map,L=new Map,fe=new Map,ve=new Map,he=new Map,xe=new Map,Je=new Map;for(let H=0;H<M.attempts.length;H++){const A=M.attempts[H];if(!on(A)){N.push(`Attempt #${H+1} is not an object`);continue}const f=A;if(!(Ye(f,"runIndex")&&gn(f.runIndex)&&Ye(f,"flow")&&typeof f.flow=="string"&&Ov.has(f.flow)&&Ye(f,"batchIndex")&&gn(f.batchIndex)&&Ye(f,"attemptIndex")&&gn(f.attemptIndex)&&Ye(f,"network")&&(f.network==="bsc"||f.network==="opbnb")&&Ye(f,"reads")&&gn(f.reads)&&Ye(f,"routeAlias")&&typeof f.routeAlias=="string"&&f.routeAlias.length>=1&&f.routeAlias.length<=48&&Ye(f,"requestedJitterMs")&&ut(f.requestedJitterMs)&&Ye(f,"actualJitterMs")&&$s(f.actualJitterMs)&&Ye(f,"setupRelMs")&&(f.setupRelMs===null||$s(f.setupRelMs))&&Ye(f,"sendRelMs")&&(f.sendRelMs===null||$s(f.sendRelMs))&&Ye(f,"completeRelMs")&&$s(f.completeRelMs)&&Ye(f,"sent")&&typeof f.sent=="boolean"&&Ye(f,"compactBytes")&&(f.compactBytes===null||ut(f.compactBytes))&&Ye(f,"expectedBucket")&&(f.expectedBucket===null||ut(f.expectedBucket))&&Ye(f,"bodyBytes")&&(f.bodyBytes===null||ut(f.bodyBytes))&&Ye(f,"paddingValid")&&(f.paddingValid===null||typeof f.paddingValid=="boolean")&&Ye(f,"responseBytes")&&(f.responseBytes===null||ut(f.responseBytes))&&Ye(f,"httpStatus")&&(f.httpStatus===null||ut(f.httpStatus)&&f.httpStatus>=100&&f.httpStatus<=599)&&Ye(f,"rpcOk")&&(f.rpcOk===null||typeof f.rpcOk=="boolean")&&Ye(f,"failureStage")&&(f.failureStage===null||typeof f.failureStage=="string"&&Rv.has(f.failureStage)))){N.push(`Attempt #${H+1} missing required key(s) or has invalid structural fields`);continue}const Y=`${A.flow}:${A.runIndex}:${A.batchIndex}`,K=`${A.flow}:${A.runIndex}`,le=Q.get(Y)??[];le.push(A),Q.set(Y,le);let ce=ve.get(A.flow);ce||(ce=new Set,ve.set(A.flow,ce)),ce.add(A.runIndex);let me=he.get(K);me||(me=new Set,he.set(K,me)),me.add(A.batchIndex),J&&(A.requestedJitterMs<b||A.requestedJitterMs>U)&&N.push(`Attempt #${H+1} (${Y}#${A.attemptIndex}) requestedJitterMs=${A.requestedJitterMs} outside configured jitterTargetMs [${b}..${U}]`),A.requestedJitterMs>0&&A.actualJitterMs<=0&&N.push(`Attempt #${H+1} (${Y}#${A.attemptIndex}) requestedJitterMs=${A.requestedJitterMs} ms but recorded non-positive actualJitterMs=${A.actualJitterMs} ms`);let I=q.get(A.flow);I||(I=new Map,q.set(A.flow,I));const se=I.get(Y);se!==void 0&&se!==A.reads?N.push(`Attempt #${H+1} (${Y}) inconsistent reads across retries`):I.set(Y,A.reads);const be=A.httpStatus!==null&&(A.httpStatus<200||A.httpStatus>=300),_e=A.failureStage!==null||A.rpcOk===!1||be;if(_e){let tt=xe.get(A.flow);tt||(tt=new Set,xe.set(A.flow,tt)),tt.add(A.runIndex)}if(A.sent){if(ue++,L.set(A.flow,(L.get(A.flow)??0)+1),A.bodyBytes===null||A.compactBytes===null||A.expectedBucket===null||A.paddingValid===null)D.push(`Attempt #${H+1} missing body-byte measurement`),C=!1;else if(!ut(A.bodyBytes)||!ut(A.compactBytes)||!ut(A.expectedBucket)||typeof A.paddingValid!="boolean")N.push(`Attempt #${H+1} malformed body-byte fields`),C=!1;else{if($.push(A.bodyBytes),A.runIndex===1&&A.attemptIndex===1){const Et=fe.get(A.flow)??[];Et.push(A.bodyBytes),fe.set(A.flow,Et)}const tt=Dv(A.compactBytes,_o);(A.expectedBucket!==tt||!A.paddingValid||A.bodyBytes!==A.expectedBucket)&&(N.push(`Attempt #${H+1} invalid padding or bucket (${A.bodyBytes} B vs ${tt} B)`),C=!1)}A.httpStatus===null&&A.failureStage===null&&N.push(`Attempt #${H+1} marked sent=true without httpStatus or failureStage`),be?(N.push(`Attempt #${H+1} recorded non-2xx HTTP status (${A.httpStatus})`),A.rpcOk===!0&&N.push(`Attempt #${H+1} contradicts non-2xx HTTP ${A.httpStatus} with rpcOk=true`)):A.httpStatus!==null&&A.rpcOk===null&&A.failureStage===null&&N.push(`Attempt #${H+1} recorded HTTP ${A.httpStatus} without rpcOk or failureStage`),A.rpcOk===!1&&N.push(`Attempt #${H+1} recorded rpcOk=false`),A.failureStage!==null&&(N.push(`Attempt #${H+1} failed at stage "${A.failureStage}"`),A.rpcOk===!0&&N.push(`Attempt #${H+1} contradicts failureStage="${A.failureStage}" with rpcOk=true`))}else te++,A.bodyBytes!==null&&N.push(`Attempt #${H+1} marked sent=false with non-null bodyBytes`),A.httpStatus!==null&&N.push(`Attempt #${H+1} marked sent=false with non-null httpStatus`),A.rpcOk===!0&&N.push(`Attempt #${H+1} marked sent=false with rpcOk=true`),A.failureStage===null?N.push(`Attempt #${H+1} marked sent=false without failureStage`):N.push(`Attempt #${H+1} unsent failure at stage "${A.failureStage}"`);_e&&P++;const oe=A.workerObservation;if(!on(oe)||!on(oe.socketCounts)){N.push(`Attempt #${H+1} missing or malformed workerObservation`),Te++;continue}const Ne=oe.socketCounts,Ce=zv.filter(tt=>!Object.prototype.hasOwnProperty.call(Ne,tt)||!ut(Ne[tt]));if(Ce.length>0){N.push(`Attempt #${H+1} missing or invalid socketCounts key(s): ${Ce.join(", ")}`);continue}const ye=oe;if(!Ye(ye,"sawStart")||typeof oe.sawStart!="boolean"||!Ye(ye,"sawFinal")||typeof oe.sawFinal!="boolean"||!Ye(ye,"workerCleanExit")||typeof oe.workerCleanExit!="boolean"||!Ye(ye,"guardBlocks")||!ut(oe.guardBlocks)||!Ye(ye,"coverage")||oe.coverage!=="complete"&&oe.coverage!=="partial"&&oe.coverage!=="unobserved"){N.push(`Attempt #${H+1} malformed workerObservation flags`);continue}if(Ye(ye,"workerThreadId")&&ye.workerThreadId!==void 0&&ye.workerThreadId!==null&&!gn(ye.workerThreadId)){N.push(`Attempt #${H+1} has invalid workerThreadId (${String(ye.workerThreadId)}; expected integer >= 1 or null)`);continue}je+=oe.guardBlocks;const et=Ne.bypass+Ne.unknown;if(re+=et,et>0&&N.push(`Attempt #${H+1} observed ${et} forbidden socket(s)`),oe.guardBlocks>0&&N.push(`Attempt #${H+1} recorded ${oe.guardBlocks} LeakGuard block(s)`),oe.coverage==="partial"||!oe.sawFinal?(Te++,D.push(`Attempt #${H+1} incomplete worker observation (coverage=${oe.coverage}, sawFinal=${oe.sawFinal})`)):oe.coverage==="unobserved"?(Te++,D.push(`Attempt #${H+1} missing worker socket observation`)):!oe.sawStart||!oe.workerCleanExit?N.push(`Attempt #${H+1} claims coverage="complete" with sawStart=${oe.sawStart}, workerCleanExit=${oe.workerCleanExit}`):gn(oe.workerThreadId)||N.push(`Attempt #${H+1} claims coverage="complete" without valid workerThreadId >= 1 (got ${String(oe.workerThreadId)})`),oe.coverage==="complete"&&gn(oe.workerThreadId)){const tt=Je.get(oe.workerThreadId);tt!==void 0?N.push(`Attempt #${H+1} reuses duplicate workerThreadId=${oe.workerThreadId} already recorded on Attempt #${tt}`):Je.set(oe.workerThreadId,H+1)}A.sent===!0&&A.httpStatus===200&&A.rpcOk===!0&&oe.coverage==="complete"&&(A.responseBytes===0?N.push(`Attempt #${H+1} recorded responseBytes=0 on a successful HTTP 200 JSON-RPC response`):A.responseBytes===null&&D.push(`Attempt #${H+1} missing responseBytes measurement (null) on a successful HTTP 200 JSON-RPC response`))}for(const[H,A]of Q.entries()){const f=[...A].sort((B,Y)=>B.attemptIndex-Y.attemptIndex);for(let B=0;B<f.length;B++)if(f[B].attemptIndex!==B+1){D.push(`Attempt sequence gap or duplicate in ${H}`);break}if(f.length>1)for(let B=0;B<f.length-1;B++){const Y=f[B];Y.rpcOk===!0&&Y.failureStage===null&&N.push(`Batch ${H} retried after passing attempt #${Y.attemptIndex}`)}}let Be=0,W=0;const j=["wallet_metadata_shield","defi_quote_simulation","contract_safety_agent"];for(const H of j){const A=M.flows[H];if(!on(A)||!Array.isArray(A.succeededDurationsMs)||!gn(A.runsRequested)||!ut(A.runsSucceeded)||!ut(A.runsFailed)||!ut(A.runsAborted)){N.push(`Flow ${H} summary malformed`);continue}const f=A.runsSucceeded+A.runsFailed+A.runsAborted;f!==A.runsRequested&&N.push(`Flow ${H} run count mismatch (${A.runsSucceeded}+${A.runsFailed}+${A.runsAborted}=${f} != ${A.runsRequested})`);const B=Hv(A.succeededDurationsMs);(A.p50Ms!==B.p50Ms||A.p95Ms!==B.p95Ms||A.deltaMs!==B.deltaMs)&&N.push(`Flow ${H} percentiles do not match succeededDurationsMs`),(!$s(A.runsSucceeded)||A.runsSucceeded!==A.succeededDurationsMs.length)&&N.push(`Flow ${H} runsSucceeded mismatch`);const Y=q.get(H);let K=0;if(Y)for(const be of Y.values())K+=be;const le=L.get(H)??0;Be+=K,W+=le,A.uniqueBatchReads!==K&&N.push(`Flow ${H} uniqueBatchReads mismatch (${A.uniqueBatchReads} vs ${K})`),A.attemptPostCount!==le&&N.push(`Flow ${H} attemptPostCount mismatch (${A.attemptPostCount} vs ${le})`);const ce=ve.get(H)??new Set,me=jv[H],I=xe.get(H)??new Set;let se=0;for(const be of ce){be>A.runsRequested&&N.push(`Flow ${H} observed runIndex ${be} exceeds runsRequested (${A.runsRequested})`);const oe=[...he.get(`${H}:${be}`)??new Set].sort((Ce,ye)=>Ce-ye);let Ne=oe.length>0;for(let Ce=0;Ce<oe.length;Ce++)if(oe[Ce]!==Ce+1){Ne=!1;break}Ne||N.push(`Flow ${H} run #${be} has non-contiguous batchIndex sequence [${oe.join(",")}] (expected contiguous 1..${me})`),oe.some(Ce=>Ce>me)&&N.push(`Flow ${H} run #${be} recorded batchIndex exceeding expected ${me} ([${oe.join(",")}])`),Ne&&oe.length===me?se++:!I.has(be)&&oe.length!==me&&N.push(`Flow ${H} run #${be} recorded ${oe.length}/${me} expected batches ([${oe.join(",")}])`)}A.runsSucceeded>0&&ce.size<A.runsSucceeded&&N.push(`Flow ${H} claims runsSucceeded=${A.runsSucceeded} with only ${ce.size} run(s) recorded`),A.runsSucceeded>0&&se<A.runsSucceeded&&N.push(`Flow ${H} claims runsSucceeded=${A.runsSucceeded} but only ${se} run(s) have complete contiguous batches 1..${me}`),(A.runsFailed>0||A.runsAborted>0)&&ue>0&&N.push(`Flow ${H} recorded non-zero failures/aborts (failed=${A.runsFailed}, aborted=${A.runsAborted})`)}ue===0&&D.push("Zero sent samples recorded");const T=$.length>0?Math.max(...$)-Math.min(...$):null,V=ue>0&&$.length===ue&&C&&$.every(H=>H===_o),ie=N.length>0?"FAIL":D.length>0?"UNKNOWN":"PASS",ge=R===ie;ge||z.push(`File claims ${R} but independent recomputation yields ${ie}`),z.push(...N,...D);const Ge=j.filter(H=>(fe.get(H)?.length??0)>0).map(H=>({flow:H,bodyBytes:fe.get(H)}));return{ok:!0,document:M,computedVerdict:ie,claimedVerdict:R,consistentWithClaim:ge,sentAttempts:ue,unsentAttempts:te,totalUniqueBatchReads:Be,totalAttemptPosts:W,allSent4096ZeroSpread:V,bodySizeSpreadBytes:T,forbiddenSocketCount:re,totalGuardBlocks:je,partialCoverageCount:Te,priorFailureCount:P,issues:z,flowDistinguishabilityInputs:Ge}}const Em=$m,Qm=JSON.parse($m),qv=Qs(Qm),ho=Qm,Ao=Ym,Bn=Eo(Ym,{expectedParentSha256:ft}),Lv=Gm,Ro=Uv(Gm,ft),_l=Ro.document,rn={localReview:Bv,hardened:kv};function Vv({wallet:i,timestamp:d,browserSessionGuardBlocks:h=0}){const[o,S]=F.useState("saved"),[x,R]=F.useState("WBNB"),[M,N]=F.useState(5e3),[D,z]=F.useState(0),[b,U]=F.useState(0),J=F.useRef(null);F.useEffect(()=>{if(J.current!==null){const C=Math.max(0,h-J.current);C>0&&U(Q=>Q+C),J.current=null}},[D,h]);const ue=F.useMemo(()=>o==="saved"?Ev(i,d):Av,[o,i,d]),te=F.useMemo(()=>Cv(ue,x,M),[ue,x,M]),re=()=>{J.current=h,z(C=>C+1)},je=C=>{S(C),re()},Te=C=>{R(C),re()},P=C=>{N(C),re()},$=Ro.ok&&_l?`Saved Node proof: ${_l.postSelectionExtraRpcCalls} post-fetch RPCs across ${_l.combinationsEvaluated} combinations`:"Saved Node proof: validation failed";return u.jsxs("section",{className:"local-review-panel","aria-label":"Offline post-fetch asset review",children:[u.jsxs("div",{className:"local-review-head",children:[u.jsx("h3",{className:"local-review-title",children:"Offline Asset Review"}),u.jsxs("span",{className:"local-zero-badge tabular",role:"status",children:["Current browser session: ",D," local switches, ",b," browser-guard RPC blocks"]})]}),u.jsx("p",{className:"local-review-proof-note tabular",children:$}),u.jsxs("div",{className:"local-review-source-row",role:"group","aria-label":"Snapshot source",children:[u.jsx("button",{type:"button",className:o==="saved"?"run-pill run-pill-active":"run-pill","aria-pressed":o==="saved",onClick:()=>je("saved"),children:"Saved Snapshot"}),u.jsx("button",{type:"button",className:o==="synthetic"?"run-pill run-pill-active":"run-pill","aria-pressed":o==="synthetic",onClick:()=>je("synthetic"),children:"Synthetic Approval Case"})]}),u.jsx("div",{className:"local-asset-row",role:"group","aria-label":"Select asset offline",children:Nv.map(C=>u.jsx("button",{type:"button",className:x===C?"local-chip local-chip-active":"local-chip","aria-pressed":x===C,onClick:()=>Te(C),children:C},C))}),u.jsxs("div",{className:"local-threshold-row",role:"group","aria-label":"Allowance risk threshold",children:[u.jsx("span",{className:"local-threshold-label",children:"Threshold"}),u.jsx("div",{className:"run-pills",children:wv.map(C=>u.jsxs("button",{type:"button",className:M===C?"run-pill run-pill-active":"run-pill","aria-pressed":M===C,onClick:()=>P(C),children:[C/100,"%"]},C))})]}),u.jsxs("dl",{className:"local-review-summary",children:[u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Asset verdict"}),u.jsx("dd",{className:te.flagged?"local-verdict-warn":"local-verdict-ok",children:te.statusLabel})]}),u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Balance / Allowance"}),u.jsxs("dd",{className:"tabular",children:[Ai(te.balance)," / ",Mv(te.allowance)]})]}),u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Snapshot metadata"}),u.jsxs("dd",{className:"tabular",children:["Block ",Gs(ue.blockNumber),", ",ue.sourceLabel]})]}),u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Timestamp"}),u.jsx("dd",{className:"tabular",children:ue.timestamp})]})]}),u.jsx("p",{className:"local-review-reason",children:te.reason}),u.jsx("p",{className:"local-review-tradeoff",children:_v})]})}const Fl=Object.freeze(["fetch","XHR","sendBeacon","EventSource"]),mo=60,$v=Object.freeze(["bsc-rpc.publicnode.com","opbnb-mainnet-rpc.bnbchain.org","bsc-dataseed.bnbchain.org","bsc-dataseed1.bnbchain.org","bsc-dataseed2.bnbchain.org","bsc-dataseed1.defibit.io","bsc-dataseed1.ninicoin.io","opbnb-rpc.publicnode.com"]),Il=Object.freeze(["https://bsc-rpc.publicnode.com/","https://opbnb-mainnet-rpc.bnbchain.org/"]);function Xa(i=Il.length){return{overall:"not_run",targets:[],blockedCalls:0,unsupportedCalls:0,errorCalls:0,totalChecks:i*Fl.length,maxDecisionMs:null,apiStates:{fetch:"not_run",XHR:"not_run",sendBeacon:"not_run",EventSource:"not_run"}}}function Am(i,d){if(d.status==="verified")return i;const h=i.targets.length>0?i.targets.length:Il.length;return Xa(h)}function ji(i){return i.trim().toLowerCase().replace(/\.+$/,"")}function zo(i){return!i||i.includes("..")?!1:/^(\[[0-9a-f:]+\]|[a-z0-9.-]+)$/.test(i)}function Xs(i){return typeof i=="string"?i:i instanceof URL?i.href:typeof Request<"u"&&i instanceof Request?i.url:String(i??"")}function Ys(i,d="https://veilrpc.local/"){try{const h=Xs(i).trim();if(!h)return null;const o=new URL(h,d);if(o.protocol!=="http:"&&o.protocol!=="https:"&&o.protocol!=="ws:"&&o.protocol!=="wss:")return null;const S=ji(o.hostname);return zo(S)?S:null}catch{return null}}function Do(i){const d=i.trim();if(!d||d.length>240||/[<>"'`\s]/.test(d)||d.startsWith("/")||d.startsWith("./")||d.startsWith("../"))return null;try{const o=/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(d)?d:"https://"+d,S=new URL(o);if(S.protocol!=="http:"&&S.protocol!=="https:")return null;const x=ji(S.hostname);return!x||!x.includes(".")||!zo(x)?null:S.href}catch{return null}}function Co(i){const d=Do(i);if(!d)return null;try{const h=ji(new URL(d).hostname);return zo(h)?h:null}catch{return null}}function Yv(i){return/^0x[0-9a-fA-F]{40}$/.test(i.trim())}let Cm=0;function Gv(i,d,h,o){Cm+=1;const S=Math.max(0,performance.now()-o);return{id:`br-${Cm}-${Math.round(o*1e3)}`,event:"bypass-blocked",api:i,host:d,url:h,decisionMs:Number(S.toFixed(4)),timestamp:new Date().toISOString()}}function Xv(i=globalThis,d=[]){const h=new Set($v.map(ji)),o=new Set;for(const P of d){const $=Co(P);$&&o.add($)}const S=[];let x=0;const R=new Set,M=()=>i.location?.href??"https://veilrpc.local/",N=P=>P!==null&&(h.has(P)||o.has(P)),D=(P,$,C,Q)=>{const q=Gv(P,$,C,Q);x+=1,S.unshift(q),S.length>mo&&(S.length=mo);for(const L of R)L(q);return q},z=i.fetch;if(typeof z=="function"){const P=($,C)=>{const Q=performance.now(),q=Xs($),L=Ys($,M());if(N(L)){const fe=D("fetch",L,q,Q);return Promise.reject(Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [fetch]: ${L}`),{receipt:fe,code:"VEILRPC_BYPASS_BLOCKED"}))}return z.call(i,$,C)};i.fetch=P}const b=i.XMLHttpRequest,U=b?.prototype?.open;if(b?.prototype&&typeof U=="function"){const P=function($,C,Q,q,L){const fe=performance.now(),ve=Xs(C),he=Ys(C,M());if(N(he)){const xe=D("XHR",he,ve,fe);throw Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [XHR]: ${he}`),{receipt:xe,code:"VEILRPC_BYPASS_BLOCKED"})}return U.call(this,$,C,Q??!0,q??null,L??null)};b.prototype.open=P}const J=i.navigator,ue=J?.sendBeacon;J&&typeof ue=="function"&&(J.sendBeacon=(P,$)=>{const C=performance.now(),Q=Xs(P),q=Ys(P,M());return N(q)?(D("sendBeacon",q,Q,C),!1):ue.call(J,P,$)});const te=i.EventSource;if(typeof te=="function"){const P=function($,C){const Q=performance.now(),q=Xs($),L=Ys($,M());if(N(L)){const fe=D("EventSource",L,q,Q);throw Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [EventSource]: ${L}`),{receipt:fe,code:"VEILRPC_BYPASS_BLOCKED"})}return new te($,C)};P.prototype=te.prototype,Object.defineProperties(P,{CONNECTING:{value:te.CONNECTING??0},OPEN:{value:te.OPEN??1},CLOSED:{value:te.CLOSED??2}}),i.EventSource=P}const re=async(P="https://bsc-rpc.publicnode.com/",$=Fl)=>{const C=Do(P);if(!C)throw new Error("Invalid probe target URL");const Q=Ys(C,M());if(!Q||!N(Q))throw new Error("Target host is not in the fail-closed deny list");const q=[...new Set($)],L=[];for(const W of q)if(W==="fetch"){if(typeof i.fetch!="function"){L.push({api:W,targetHost:Q,targetUrl:C,status:"unsupported",receipt:null,error:"fetch unavailable in this runtime"});continue}try{await i.fetch(C,{method:"POST",body:'{"jsonrpc":"2.0","method":"eth_blockNumber","id":1}'}),L.push({api:W,targetHost:Q,targetUrl:C,status:"error",receipt:null,error:"Fail-closed breach: fetch was not blocked"})}catch(j){const T=j;T?.receipt&&T.receipt.api==="fetch"&&T.receipt.host===Q?L.push({api:W,targetHost:Q,targetUrl:C,status:"blocked",receipt:T.receipt,error:null}):L.push({api:W,targetHost:Q,targetUrl:C,status:"error",receipt:null,error:T?.message??"Unexpected fetch failure without guard receipt"})}}else if(W==="XHR"){if(typeof i.XMLHttpRequest!="function"){L.push({api:W,targetHost:Q,targetUrl:C,status:"unsupported",receipt:null,error:"XMLHttpRequest unavailable in this runtime"});continue}try{new i.XMLHttpRequest().open("POST",C,!0),L.push({api:W,targetHost:Q,targetUrl:C,status:"error",receipt:null,error:"Fail-closed breach: XHR.open was not blocked"})}catch(j){const T=j;T?.receipt&&T.receipt.api==="XHR"&&T.receipt.host===Q?L.push({api:W,targetHost:Q,targetUrl:C,status:"blocked",receipt:T.receipt,error:null}):L.push({api:W,targetHost:Q,targetUrl:C,status:"error",receipt:null,error:T?.message??"Unexpected XHR failure without guard receipt"})}}else if(W==="sendBeacon"){if(typeof i.navigator?.sendBeacon!="function"){L.push({api:W,targetHost:Q,targetUrl:C,status:"unsupported",receipt:null,error:"navigator.sendBeacon unavailable in this runtime"});continue}try{const j=x,T=i.navigator.sendBeacon(C,'{"probe":"clearnet-leak"}'),V=S[0]??null;T?L.push({api:W,targetHost:Q,targetUrl:C,status:"error",receipt:null,error:"Fail-closed breach: sendBeacon was not blocked"}):x>j&&V&&V.api==="sendBeacon"&&V.host===Q?L.push({api:W,targetHost:Q,targetUrl:C,status:"blocked",receipt:V,error:null}):L.push({api:W,targetHost:Q,targetUrl:C,status:"error",receipt:null,error:"sendBeacon returned false without producing a guard receipt"})}catch(j){const T=j;L.push({api:W,targetHost:Q,targetUrl:C,status:"error",receipt:null,error:T?.message??"Unexpected sendBeacon error"})}}else if(W==="EventSource"){if(typeof i.EventSource!="function"){L.push({api:W,targetHost:Q,targetUrl:C,status:"unsupported",receipt:null,error:"EventSource unavailable in this runtime"});continue}try{new i.EventSource(C).close?.(),L.push({api:W,targetHost:Q,targetUrl:C,status:"error",receipt:null,error:"Fail-closed breach: EventSource was not blocked"})}catch(j){const T=j;T?.receipt&&T.receipt.api==="EventSource"&&T.receipt.host===Q?L.push({api:W,targetHost:Q,targetUrl:C,status:"blocked",receipt:T.receipt,error:null}):L.push({api:W,targetHost:Q,targetUrl:C,status:"error",receipt:null,error:T?.message??"Unexpected EventSource failure without guard receipt"})}}const fe=L.filter(W=>W.status==="blocked"&&W.receipt!==null),ve=fe.length,he=L.filter(W=>W.status==="unsupported").length,xe=L.filter(W=>W.status==="error").length,Je=fe.length>0?Math.max(...fe.map(W=>W.receipt.decisionMs)):null;let Be;return xe>0?Be="error":L.length>0&&ve===L.length?Be="verified":L.length>0&&he===L.length?Be="unsupported":Be="partial",{targetHost:Q,targetUrl:C,outcomes:L,blockedCount:ve,unsupportedCount:he,errorCount:xe,totalChecks:L.length,maxDecisionMs:Je,status:Be}};return{blockedHosts:()=>[...h,...o],receipts:()=>[...S],totalSessionBlocks:()=>x,receiptRetentionLimit:mo,addBlockedHost:P=>{const $=Co(P);return $?(h.has($)||o.add($),$):null},resetCustomHosts:()=>{o.clear()},clearReceipts:()=>{S.length=0,x=0},subscribe:P=>(R.add(P),()=>{R.delete(P)}),simulateLeak:async(P="https://bsc-rpc.publicnode.com/",$=Fl)=>{const C=await re(P,$),Q=C.outcomes.find(L=>L.status==="error");if(Q)throw new Error(Q.error??"Fail-closed guard check failed");const q=C.outcomes.map(L=>L.receipt).filter(L=>L!==null);if(q.length===0)throw new Error("No browser egress APIs were available to test");return q},probeTarget:re,probeMatrix:async(P,$=Fl)=>{const C=[...new Set(P)],Q=[...new Set($)],q=[];for(const j of C)q.push(await re(j,Q));const L=q.reduce((j,T)=>j+T.blockedCount,0),fe=q.reduce((j,T)=>j+T.unsupportedCount,0),ve=q.reduce((j,T)=>j+T.errorCount,0),he=q.reduce((j,T)=>j+T.totalChecks,0),xe=q.map(j=>j.maxDecisionMs).filter(j=>j!==null),Je=xe.length>0?Math.max(...xe):null,Be={fetch:"not_run",XHR:"not_run",sendBeacon:"not_run",EventSource:"not_run"};for(const j of Fl){const T=q.map(V=>V.outcomes.find(ie=>ie.api===j)).filter(V=>!!V);T.length===0?Be[j]="not_run":T.some(V=>V.status==="error")?Be[j]="error":T.every(V=>V.status==="blocked")?Be[j]="verified":T.every(V=>V.status==="unsupported")?Be[j]="unsupported":Be[j]="partial"}let W;return he===0?W="not_run":ve>0?W="error":L===he?W="verified":fe===he?W="unsupported":W="partial",{overall:W,targets:q,blockedCalls:L,unsupportedCalls:fe,errorCalls:ve,totalChecks:he,maxDecisionMs:Je,apiStates:Be}},restore:()=>{z&&(i.fetch=z),b?.prototype&&U&&(b.prototype.open=U),J&&ue&&(J.sendBeacon=ue),te&&(i.EventSource=te)}}}function Qv(i){return!Array.isArray(i)&&typeof i=="object"&&i!==null&&"outcomes"in i}function Zv({proof:i,activeFlow:d,selectedRun:h,onSelectRun:o,onTestBypassHost:S,onResetCustom:x,onOpenReport:R,sha256Hex:M,shaStatus:N,hardenedShaStatus:D,localReviewShaStatus:z,ssotValid:b=!0,browserReceiptCount:U,totalSessionBlocks:J}){const[ue,te]=F.useState("idle"),[re,je]=F.useState(""),[Te,P]=F.useState(!1),[$,C]=F.useState(null),Q=F.useRef(null),q=F.useRef(null),L=F.useMemo(()=>b?Qs(i):{ok:!1,issues:["Proof Bundle validation failed"]},[i,b]),fe=b&&L.ok,ve=F.useMemo(()=>fe?Zs(i):null,[fe,i]),he=N??(M===null?"checking":M===ft?"verified":"mismatch"),xe=D??"checking",Je=J??U,Be=fe?i.flows[d]:null,W=Be?Be.samples.length:0,j=W>0?Math.min(Math.max(0,h),W-1):0,T=fe?i.flows.wallet_metadata_shield.samples[j]??i.flows.wallet_metadata_shield.samples[0]:void 0,V=fe?i.flows.defi_quote_simulation.samples[j]??i.flows.defi_quote_simulation.samples[0]:void 0,ie=fe?i.flows.contract_safety_agent.samples[j]??i.flows.contract_safety_agent.samples[0]:void 0,ge=fe?d==="wallet_metadata_shield"?T?.result?.owner??null:d==="defi_quote_simulation"?V?.result?.pair??null:ie?.result?.[0]?.address??null:null;F.useEffect(()=>{te("idle")},[ge]),F.useEffect(()=>{ue==="manual"&&q.current&&(q.current.focus(),q.current.select())},[ue]),F.useEffect(()=>()=>{Q.current!==null&&window.clearTimeout(Q.current)},[]);const Ge=async()=>{if(!ge)return;Q.current!==null&&(window.clearTimeout(Q.current),Q.current=null);const be=navigator.clipboard?.writeText;if(typeof be!="function"){te("manual");return}try{await be.call(navigator.clipboard,ge),te("copied"),Q.current=window.setTimeout(()=>{te("idle"),Q.current=null},1800)}catch{te("manual")}},H=async be=>{const _e=be.trim();if(C(null),!_e){C({tone:"error",message:"Enter a BSC/opBNB RPC host to test the browser guard, or a 42-character 0x address for format check."});return}if(Yv(_e)){C({tone:"valid",message:`Address format check only: valid EVM address ${El(_e,8,6)}. No live RPC request was sent from this browser.`});return}const oe=Do(_e);if(!oe){C({tone:"error",message:"Unrecognized input. Enter an https:// RPC hostname or a 42-character 0x EVM address."});return}P(!0);try{const Ne=await S(oe),Ce=Co(oe)??_e;if(Qv(Ne)){const ye=Ne.maxDecisionMs!==null?` (max ${fn(Ne.maxDecisionMs,3)})`:"";Ne.status==="verified"?C({tone:"blocked",message:`Browser guard blocked ${Ne.blockedCount}/${Ne.totalChecks} APIs to ${Ce}${ye}.`}):Ne.status==="partial"?C({tone:"error",message:`Partial browser guard check for ${Ce}: ${Ne.blockedCount}/${Ne.totalChecks} blocked, ${Ne.unsupportedCount} unsupported${ye}.`}):Ne.status==="unsupported"?C({tone:"error",message:`Browser guard APIs unsupported in this runtime for ${Ce} (0/${Ne.totalChecks} available).`}):C({tone:"error",message:`Browser guard check failed for ${Ce}: ${Ne.errorCount} error(s), ${Ne.blockedCount}/${Ne.totalChecks} blocked.`})}else{const ye=Ne.length>0?Math.max(...Ne.map(et=>et.decisionMs)):null;C({tone:Ne.length===4?"blocked":"error",message:`Browser guard blocked ${Ne.length}/4 APIs to ${Ce} (max ${fn(ye,3)}).`})}}catch{C({tone:"error",message:"Could not complete browser guard test for that host."})}finally{P(!1)}},A=be=>{be.preventDefault(),H(re)},f=()=>{je(""),C(null),te("idle"),x()};if(!fe||!ve||!Be)return u.jsxs("aside",{className:"inspector-surface","aria-label":"BNB Chain Private Inspector",children:[u.jsx("div",{className:"inspector-header",children:u.jsx("h2",{className:"inspector-title",children:"BNB Chain Private Inspector"})}),u.jsxs("div",{className:"inspector-status-banner inspector-status-banner-warn",role:"alert",children:[u.jsx(Kn,{className:"status-icon"}),u.jsx("span",{children:"Proof Bundle validation failed: saved Node proof cannot be verified"})]}),u.jsx("ul",{className:"invalid-ssot-list",children:L.issues.map((be,_e)=>u.jsx("li",{children:be},`${_e}-${be}`))})]});const B=fe&&i.verdict==="PASS"&&ve.isCompletePass&&he==="verified",Y=he==="mismatch"||he==="error"||xe==="mismatch"||xe==="error",K=B&&xe==="verified"&&Bn.ok&&Bn.consistentWithClaim&&Bn.computedVerdict==="PASS",le=fe&&i.verdict==="PASS"&&ve.isCompletePass&&he==="checking",ce=he==="verified"?"verified":he==="mismatch"?"SHA-256 mismatch":he==="error"?"hash unavailable":"checking",me=ve.flowStats[d],I=Je>0?Je>U?`${Je} session blocks, ${U} recent retained`:`${Je} session blocks`:`${fn(ve.maxNodeDecisionMs,2)} Node block`,se=he==="mismatch"?"Proof Bundle SHA-256 mismatch: saved Node proof digest differs from expected":he==="error"?"Proof Bundle SHA-256 unavailable: digest could not be verified in browser":!ve.isCompletePass||i.verdict!=="PASS"?`Saved Node run ${i.verdict} (${ve.completedFlows}/${ve.totalFlows} flows, ${ve.unexpectedSockets.length} unexpected sockets)`:le?`Verifying saved Node Proof Bundle SHA-256 digest (${I})`:`Browser Guard Active, 0 Observed Node RPC Leaks (${I})`;return u.jsx("aside",{className:"inspector-surface","aria-label":"BNB Chain Private Inspector",children:u.jsxs("div",{className:"inspector-grid",children:[u.jsxs("div",{className:"inspector-primary-col",children:[u.jsxs("div",{className:"inspector-header",children:[u.jsx("h2",{className:"inspector-title",children:"BNB Chain Private Inspector"}),ge&&u.jsxs("button",{type:"button",className:"address-chip",onClick:()=>void Ge(),title:ge,"aria-label":`Copy address ${ge}`,children:[u.jsx("code",{children:El(ge,6,4)}),ue==="copied"?u.jsx(Wy,{className:"chip-icon"}):u.jsx(Py,{className:"chip-icon"})]})]}),ue==="manual"&&ge&&u.jsxs("div",{className:"manual-copy-box",role:"status",children:[u.jsx("label",{htmlFor:"manual-address-copy",className:"manual-copy-label",children:"Clipboard unavailable. Select and copy address:"}),u.jsxs("div",{className:"manual-copy-row",children:[u.jsx("input",{ref:q,id:"manual-address-copy",type:"text",readOnly:!0,className:"manual-copy-input",value:ge,onFocus:be=>be.currentTarget.select()}),u.jsx("button",{type:"button",className:"preset-link",onClick:()=>te("idle"),children:"Done"})]})]}),u.jsxs("div",{className:"run-selector",role:"group","aria-label":"Saved Node audit run selector",children:[u.jsxs("span",{className:"run-label",children:["Saved Node run (",me.completed,"/",i.targetRuns,")"]}),u.jsx("div",{className:"run-pills",children:Be.samples.map((be,_e)=>u.jsxs("button",{type:"button",className:j===_e?"run-pill run-pill-active":"run-pill","aria-pressed":j===_e,onClick:()=>o(_e),title:be.error?`Run ${_e+1} error: ${be.error}`:`Saved Node run ${_e+1}`,children:["Run ",_e+1]},_e))})]}),d==="wallet_metadata_shield"&&(T?.result?u.jsxs("dl",{className:"metric-list",children:[u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"BNB Balance"}),u.jsxs("dd",{className:"tabular",children:[wo(T.result.nativeWei,18,4)," BNB"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"BEP-20 Risk Allowances"}),u.jsxs("dd",{className:"tabular",children:[T.result.assets.filter(be=>be.risk!=="none").length," Risk (",T.result.assets.length," checked)"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Block # (BSC 56)"}),u.jsx("dd",{className:"tabular",children:Gs(T.result.blockNumber)})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Nym Latency (p50 / p95)"}),u.jsxs("dd",{className:"tabular",children:[Ht(i.flows.wallet_metadata_shield.p50Ms)," /"," ",Ht(i.flows.wallet_metadata_shield.p95Ms)]})]}),u.jsx("div",{className:"token-strip","aria-label":"Checked BEP-20 tokens",children:T.result.assets.map(be=>u.jsxs("div",{className:"token-item",children:[u.jsx("span",{className:"token-symbol",children:be.symbol}),u.jsx("span",{className:"token-val tabular",children:Ai(be.balance)})]},be.symbol))})]}):u.jsxs("p",{className:"tester-feedback tester-feedback-error",role:"status",children:["Saved Wallet Shield sample unavailable",T?.error?`: ${T.error}`:"."]})),d==="defi_quote_simulation"&&(V?.result?u.jsxs("dl",{className:"metric-list",children:[u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Swap Quote (0.01 WBNB)"}),u.jsxs("dd",{className:"tabular",children:[wo(V.result.typedData.message.amountOut,18,4)," USDT"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Pool Reserves"}),u.jsxs("dd",{className:"tabular",children:[Ai(V.result.reserveWBNB)," WBNB /"," ",Ai(V.result.reserveUSDT)," USDT"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Latest-State Gas Est. & EIP-712"}),u.jsxs("dd",{className:"tabular",children:[Number(V.result.quoteGasAtLatest).toLocaleString("en-US")," gas (latest, unsigned)"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Block # (BSC 56)"}),u.jsx("dd",{className:"tabular",children:Gs(V.result.blockNumber)})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Nym Latency (p50 / p95)"}),u.jsxs("dd",{className:"tabular",children:[Ht(i.flows.defi_quote_simulation.p50Ms)," /"," ",Ht(i.flows.defi_quote_simulation.p95Ms)]})]})]}):u.jsxs("p",{className:"tester-feedback tester-feedback-error",role:"status",children:["Saved DeFi Quote sample unavailable",V?.error?`: ${V.error}`:"."]})),d==="contract_safety_agent"&&(ie?.result?u.jsxs("dl",{className:"metric-list",children:[u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"BSC WBNB (Chain 56)"}),u.jsxs("dd",{className:"tabular",children:[ie.result[0].codeBytes.toLocaleString("en-US")," B,"," ",ie.result[0].counts.Transfer," Transfer"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"opBNB WBNB (Chain 204)"}),u.jsxs("dd",{className:"tabular",children:[ie.result[1].codeBytes.toLocaleString("en-US")," B,"," ",ie.result[1].counts.Transfer," Transfer"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Implementation Slot (BSC / opBNB)"}),u.jsxs("dd",{children:[ie.result[0].implementation??"None"," /"," ",ie.result[1].implementation??"None"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Snapshot Blocks"}),u.jsxs("dd",{className:"tabular",children:[Gs(ie.result[0].blockNumber)," /"," ",Gs(ie.result[1].blockNumber)]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Nym Latency (p50 / p95)"}),u.jsxs("dd",{className:"tabular",children:[Ht(i.flows.contract_safety_agent.p50Ms)," /"," ",Ht(i.flows.contract_safety_agent.p95Ms)]})]})]}):u.jsxs("p",{className:"tester-feedback tester-feedback-error",role:"status",children:["Saved Contract Agent sample unavailable",ie?.error?`: ${ie.error}`:"."]})),u.jsxs("div",{className:B?"inspector-status-banner":le?"inspector-status-banner inspector-status-banner-neutral":"inspector-status-banner inspector-status-banner-warn",children:[B?u.jsx(Ei,{className:"status-icon"}):le?u.jsx(Om,{className:"status-icon"}):u.jsx(Kn,{className:"status-icon"}),u.jsx("span",{children:se})]}),u.jsxs("form",{className:"tester-form",onSubmit:A,noValidate:!0,children:[u.jsx("label",{htmlFor:"custom-guard-input",className:"tester-label",children:"Test browser leak guard host or 0x format"}),u.jsxs("div",{className:"tester-controls",children:[u.jsx("input",{id:"custom-guard-input",type:"text",className:"tester-input",value:re,onChange:be=>je(be.target.value),placeholder:"bsc-dataseed.bnbchain.org or 0x...",autoComplete:"off",spellCheck:!1}),u.jsx("button",{type:"submit",className:"btn-secondary",disabled:Te,children:Te?"Testing":"Test Guard"})]}),u.jsxs("div",{className:"preset-row",children:[u.jsx("button",{type:"button",className:"preset-link",onClick:()=>{je("https://bsc-dataseed.bnbchain.org"),H("https://bsc-dataseed.bnbchain.org")},children:"BSC Dataseed"}),u.jsx("button",{type:"button",className:"preset-link",onClick:()=>{je("https://opbnb-mainnet-rpc.bnbchain.org"),H("https://opbnb-mainnet-rpc.bnbchain.org")},children:"opBNB RPC"}),($!==null||Je>0||re.length>0)&&u.jsx("button",{type:"button",className:"preset-link preset-reset",onClick:f,children:"Reset"})]}),$&&u.jsx("p",{className:`tester-feedback tester-feedback-${$.tone}`,role:"status",children:$.message})]}),u.jsxs("details",{className:"scope-details",children:[u.jsxs("summary",{className:"scope-summary",children:[u.jsx("span",{children:"Clearnet Exceptions & Scope"}),u.jsx(km,{className:"disclosure-chevron"})]}),u.jsxs("div",{className:"scope-body",children:[u.jsxs("p",{children:["Pre-tunnel bootstrap exceptions (setup phase before Sphinx tunnel forms): Nym directory (",u.jsx("code",{children:ve.setupDirectorySockets.join(", ")||"none"}),") and entry gateway (",u.jsx("code",{children:ve.setupGatewaySockets.join(", ")||"none"}),")."]}),u.jsxs("p",{children:["Post-run IP comparison (baseline phase after all shielded BNB flows complete): direct echo (",u.jsx("code",{children:ve.postRunBaselineSockets.join(", ")||"none"}),")",i.ip?` measured ${Ht(i.ip.directMs)} direct vs ${Ht(i.ip.viaNymMs)} single Nym run (n=1).`:"."]}),u.jsxs("p",{children:["Saved Node audit targeted ",u.jsxs("code",{children:["n=",i.targetRuns]})," per flow (",ve.completedFlows,"/",ve.totalFlows," completed; for n=3, ",u.jsx("code",{children:"p95"})," ","equals the maximum). Direct BSC/opBNB RPC baselines were blocked fail-closed. Empty EIP-1967 slots and 2-block log windows do not establish complete contract safety. Proof Bundle SHA-256:"," ",u.jsx("code",{children:M?El(M,10,8):"unavailable"})," (",ce,")."]})]})]})]}),u.jsx("div",{className:"inspector-secondary-col",children:T?.result&&d==="wallet_metadata_shield"?u.jsx(Vv,{wallet:T.result,timestamp:i.timestamp,browserSessionGuardBlocks:Je}):u.jsxs("section",{className:"hardening-summary-panel","aria-label":"Offline hardening receipt summary",children:[u.jsxs("div",{className:"hardening-summary-head",children:[u.jsx("h3",{className:"local-review-title",children:"Offline Hardening Receipt (Separate Provenance)"}),u.jsx("span",{className:"local-zero-badge tabular",children:K&&Bn.allSent4096ZeroSpread?"4,096 B, 0 B spread":Y?"Unverified offline proof":"Checking offline proof"})]}),u.jsx("p",{className:"local-review-proof-note",children:K?"Verified offline across isolated Node worker threads (never merged with the 2026-12-16 live Nym capture).":Y?"Unverified offline proof: SHA-256 verification failed or is unavailable (never merged with the 2026-12-16 live Nym capture).":"Checking offline proof SHA-256 across isolated Node worker threads (never merged with the 2026-12-16 live Nym capture)."}),u.jsxs("dl",{className:"local-review-summary",children:[u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Schema & source"}),u.jsxs("dd",{className:"tabular",children:["VeilRPC/Hardened/1 (",Bn.document?.source??"offline-scripted",")"]})]}),u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Padded POSTs / reads"}),u.jsxs("dd",{className:"tabular",children:[Bn.sentAttempts," isolated workers /"," ",Bn.totalUniqueBatchReads," unique reads"]})]}),u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Request body floor"}),u.jsx("dd",{className:"tabular",children:K&&Bn.allSent4096ZeroSpread?"4,096 B (0 B spread)":Y?"Unverified offline proof":"Checking offline proof"})]}),u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Forbidden worker sockets"}),u.jsx("dd",{className:"tabular",children:Bn.forbiddenSocketCount})]})]}),R&&u.jsx("button",{type:"button",className:"btn-secondary",onClick:R,children:"Verify Hardened JSON"})]})})]})})}function po(i,d,h){const o=new Blob([d],{type:h}),S=URL.createObjectURL(o),x=document.createElement("a");return x.href=S,x.download=i,document.body.appendChild(x),x.click(),x.remove(),window.setTimeout(()=>URL.revokeObjectURL(S),1e3),o.size}function Jv(i){switch(i){case"verified":return"Verified";case"partial":return"Partial";case"unsupported":return"Unsupported";case"error":return"Error";default:return"Not Run"}}function Kv({open:i,onClose:d,proof:h,rawProofJson:o,rawHardenedJson:S=Ao,browserReceipts:x,sha256Hex:R,shaStatus:M,hardenedShaVerification:N,localReviewShaVerification:D,ssotValid:z=!0,totalSessionBlocks:b,matrixStatus:U,lastTargetReport:J=null}){const ue=F.useRef(null),te=F.useRef(0),[re,je]=F.useState(null),[Te,P]=F.useState("body-size-only"),[$,C]=F.useState({status:"idle"}),Q=F.useMemo(()=>S===Ao?Bn:Eo(S),[S]),q=$.status==="loaded"?$.evalResult:$.status==="idle"?Q:null,L=q?.flowDistinguishabilityInputs??[],fe=F.useMemo(()=>_m(L,"body-size-only"),[L]),ve=F.useMemo(()=>_m(L,"with-request-count"),[L]),he=Te==="body-size-only"?fe:ve,xe=[{mode:"body-size-only",label:`Body Size Only (${fe.label})`},{mode:"with-request-count",label:`Request Count Included (${ve.label})`}],Je=async G=>{const Xe=G.target.files?.[0];if(G.target.value="",!Xe)return;const Ft=++te.current;C({status:"pending",filename:Xe.name});try{const At=await Xe.arrayBuffer();if(te.current!==Ft)return;const X=await Lm(At);if(te.current!==Ft)return;const ae=new TextDecoder("utf-8").decode(At),we=Eo(ae);C({status:"loaded",filename:Xe.name,raw:ae,sha256:X,evalResult:we})}catch(At){if(te.current!==Ft)return;C({status:"error",filename:Xe.name,error:At instanceof Error?At.message:"Unable to read uploaded file"})}},Be=()=>{te.current+=1,C({status:"idle"})},W=F.useMemo(()=>z?Qs(h):{ok:!1,issues:["Proof Bundle validation failed"]},[h,z]),j=z&&W.ok,T=F.useMemo(()=>j?Zs(h):null,[j,h]),V=M??(R===null?"checking":R===ft?"verified":"mismatch"),ie=b??x.length,ge=U??Xa();F.useEffect(()=>{const G=ue.current;G&&(i&&!G.open?G.showModal():!i&&G.open&&G.close())},[i]),F.useEffect(()=>{const G=ue.current;if(!G)return;const Xe=()=>{d()};G.addEventListener("close",Xe);const Ft=typeof HTMLDialogElement<"u"&&!("closedBy"in HTMLDialogElement.prototype),At=X=>{if(X.target!==G)return;const ae=G.getBoundingClientRect();ae.top<=X.clientY&&X.clientY<=ae.top+ae.height&&ae.left<=X.clientX&&X.clientX<=ae.left+ae.width||G.close()};return Ft&&G.addEventListener("click",At),()=>{G.removeEventListener("close",Xe),Ft&&G.removeEventListener("click",At)}},[d]);const Ge=!!(j&&T&&h.verdict==="PASS"&&T.isCompletePass&&V==="verified"),H=!!(j&&T&&h.verdict==="PASS"&&T.isCompletePass&&V==="checking"),A=N?.status??"checking",f=D?.status??"checking",B=!!(Q.ok&&Q.consistentWithClaim&&Q.computedVerdict==="PASS"),Y=!!(B&&A==="verified"),K=!!(j&&T&&h.verdict==="PASS"&&T.isCompletePass&&B&&V!=="mismatch"&&V!=="error"&&A!=="mismatch"&&A!=="error"&&(V==="checking"||A==="checking")),le=!!(Ge&&Y),ce=!!(le&&$.status==="idle"),me=Bo(ge,J),I=me.apiStates,se=me.bannerTone,be=me.bannerText,_e=()=>{if(!le||!j)return;const G=vv(h,x,R,{totalSessionBlocks:ie,shaStatus:V,matrixStatus:ge,lastTargetReport:J}),Xe=po("ROUTING_REPORT.md",G,"text/markdown;charset=utf-8");je(`Prepared ROUTING_REPORT.md (combined Node + browser, ${Xe.toLocaleString("en-US")} B)`)},oe=()=>{if(!le||!j)return;const G=po("routing_proof.json",o,"application/json;charset=utf-8");je(`Prepared routing_proof.json (verbatim Node proof bundle, ${G.toLocaleString("en-US")} B)`)},Ne=()=>{if(!ce||!j)return;const G=po("hardened.json",S,"application/json;charset=utf-8");je(`Prepared hardened.json (verbatim offline hardened receipt, ${G.toLocaleString("en-US")} B)`)},Ce=(()=>{if(K)return V==="checking"&&A==="checking"?"Verifying Proof Bundle and offline hardened receipt SHA-256 in browser before enabling verified exports.":A==="checking"?"Verifying offline hardened receipt SHA-256 in browser before enabling verified exports.":"Verifying Proof Bundle SHA-256 in browser before enabling verified exports.";if(Ge){if(A==="mismatch")return"Verified exports paused: offline hardened receipt SHA-256 mismatch.";if(A==="error")return"Verified exports paused: offline hardened receipt SHA-256 check unavailable.";if(!B)return"Verified exports paused: offline hardened receipt failed validation or PASS verdict."}return"Verified exports paused until live Proof Bundle and offline hardened receipt integrity and PASS verdicts succeed."})();if(!j||!T)return u.jsx("dialog",{ref:ue,className:"report-dialog","aria-labelledby":"routing-report-title",closedby:"any",children:u.jsxs("div",{className:"report-sheet",children:[u.jsxs("div",{className:"report-top",children:[u.jsxs("div",{className:"report-brand-row",children:[u.jsx(Ci,{className:"brand-icon-sm"}),u.jsx("span",{className:"report-brand-name",children:"VeilRPC"})]}),u.jsx("button",{type:"button",className:"dialog-close-btn",onClick:()=>ue.current?.close(),"aria-label":"Close routing report",children:u.jsx(vm,{className:"close-icon"})})]}),u.jsx("h2",{id:"routing-report-title",className:"report-heading",children:"Saved Node Audit & Browser Guard Report"}),u.jsxs("div",{className:"proof-banner proof-banner-warn",role:"alert",children:[u.jsx(Kn,{className:"banner-icon"}),u.jsx("span",{children:"Fail-closed: saved Node proof bundle failed structural validation."})]}),u.jsx("ul",{className:"invalid-ssot-list",children:W.issues.map((G,Xe)=>u.jsx("li",{children:G},`${Xe}-${G}`))}),u.jsxs("div",{className:"report-actions",children:[u.jsxs("button",{type:"button",className:"btn-dark",onClick:_e,disabled:!0,children:[u.jsx(ym,{className:"btn-icon"}),u.jsx("span",{children:"Export Combined MD"})]}),u.jsx("button",{type:"button",className:"btn-secondary",onClick:oe,disabled:!0,children:u.jsx("span",{children:"Export Node Proof JSON"})}),u.jsx("button",{type:"button",className:"btn-secondary",onClick:Ne,disabled:!0,children:u.jsx("span",{children:"Export Hardened JSON"})}),u.jsx("span",{className:"download-note download-note-warn",role:"status",children:"Verified exports paused until Proof Bundle integrity and PASS verdict succeed."})]})]})});const ye=Math.max(h.ip?.viaNymMs??0,h.flows.wallet_metadata_shield.p95Ms??0,h.flows.defi_quote_simulation.p95Ms??0,h.flows.contract_safety_agent.p95Ms??0,1),et=G=>!G||G<=0?0:Math.min(1,Math.max(.02,G/ye)),tt=[{name:"Flow 1: Wallet Shield",p50:h.flows.wallet_metadata_shield.p50Ms,p95:h.flows.wallet_metadata_shield.p95Ms,completed:T.flowStats.wallet_metadata_shield.completed},{name:"Flow 2: DeFi Quote",p50:h.flows.defi_quote_simulation.p50Ms,p95:h.flows.defi_quote_simulation.p95Ms,completed:T.flowStats.defi_quote_simulation.completed},{name:"Flow 3: Contract Agent",p50:h.flows.contract_safety_agent.p50Ms,p95:h.flows.contract_safety_agent.p95Ms,completed:T.flowStats.contract_safety_agent.completed}],Et=T.observedChains.length>0?T.observedChains.map(G=>G==="bsc"?"BSC":"opBNB").join(" + "):"No RPC chains",kn=V==="verified"?"verified match":V==="mismatch"?"SHA-256 MISMATCH":V==="error"?"hash error":"checking";return u.jsx("dialog",{ref:ue,className:"report-dialog","aria-labelledby":"routing-report-title",closedby:"any",children:u.jsxs("div",{className:"report-sheet",children:[u.jsxs("div",{className:"report-top",children:[u.jsxs("div",{className:"report-brand-row",children:[u.jsx(Ci,{className:"brand-icon-sm"}),u.jsx("span",{className:"report-brand-name",children:"VeilRPC"})]}),u.jsx("button",{type:"button",className:"dialog-close-btn",onClick:()=>ue.current?.close(),"aria-label":"Close routing report",children:u.jsx(vm,{className:"close-icon"})})]}),u.jsx("h2",{id:"routing-report-title",className:"report-heading",children:"Saved Node Audit & Browser Guard Report"}),u.jsxs("div",{className:"kpi-pill-row",children:[u.jsxs("span",{className:Ge?"kpi-pill kpi-pill-emerald":H?"kpi-pill":"kpi-pill kpi-pill-warn",children:[Ge?u.jsx(Ei,{className:"kpi-icon"}):H?u.jsx(Om,{className:"kpi-icon"}):u.jsx(Kn,{className:"kpi-icon"}),u.jsx("span",{children:Ge?`${T.completedFlows}/${T.totalFlows} Flows Shielded, ${T.unexpectedSockets.length} Observed Node Leaks`:H?`${T.completedFlows}/${T.totalFlows} Flows (verifying SHA-256)`:`${T.completedFlows}/${T.totalFlows} Flows (${h.verdict}, ${kn})`})]}),u.jsx("span",{className:"kpi-pill",children:h.ip?T.ipDifferent?"Clearnet ≠ Exit IP":"Clearnet == Exit IP":"No IP Echo"}),u.jsxs("span",{className:"kpi-pill tabular",children:[fn(T.maxNodeDecisionMs,2)," Node Block"]}),u.jsx("span",{className:"kpi-pill",children:Et})]}),u.jsxs("section",{className:"report-section","aria-label":"Saved Node latency measurements",children:[u.jsxs("div",{className:"section-head-row",children:[u.jsxs("h3",{className:"section-title",children:["Saved Node Latency (target n=",h.targetRuns," per flow)"]}),u.jsxs("div",{className:"chart-legend",children:[u.jsxs("span",{className:"legend-item",children:[u.jsx("span",{className:"legend-swatch swatch-clearnet","aria-hidden":"true"}),u.jsx("span",{children:"Clearnet"})]}),u.jsxs("span",{className:"legend-item",children:[u.jsx("span",{className:"legend-swatch swatch-single","aria-hidden":"true"}),u.jsx("span",{children:"Nym single run"})]}),u.jsxs("span",{className:"legend-item",children:[u.jsx("span",{className:"legend-swatch swatch-p50","aria-hidden":"true"}),u.jsx("span",{children:"Nym p50"})]}),u.jsxs("span",{className:"legend-item",children:[u.jsx("span",{className:"legend-swatch swatch-p95","aria-hidden":"true"}),u.jsx("span",{children:"Nym p95 (max)"})]})]})]}),u.jsxs("div",{className:"chart-rows",children:[h.ip&&u.jsxs("div",{className:"chart-row",children:[u.jsxs("div",{className:"chart-label",children:["IP Echo (",h.ip.host,", n=1)"]}),u.jsxs("div",{className:"chart-bars",children:[u.jsx("div",{className:"bar-track",children:u.jsx("div",{className:"bar-fill bar-clearnet",style:{transform:`scaleX(${et(h.ip.directMs)})`}})}),u.jsx("div",{className:"bar-track",children:u.jsx("div",{className:"bar-fill bar-single",style:{transform:`scaleX(${et(h.ip.viaNymMs)})`}})})]}),u.jsxs("div",{className:"chart-figures tabular",children:[u.jsxs("span",{className:"fig-muted",children:[Ht(h.ip.directMs)," clearnet"]}),u.jsxs("span",{className:"fig-primary",children:[Ht(h.ip.viaNymMs)," Nym (single run)"]})]})]}),tt.map(G=>u.jsxs("div",{className:"chart-row",children:[u.jsx("div",{className:"chart-label",children:G.name}),u.jsxs("div",{className:"chart-bars",children:[u.jsx("div",{className:"bar-track bar-track-blocked",title:"Direct clearnet RPC intentionally blocked fail-closed",children:u.jsx("span",{className:"bar-blocked-label",children:"Direct clearnet RPC blocked"})}),u.jsxs("div",{className:"bar-track",children:[u.jsx("div",{className:"bar-fill bar-p95",style:{transform:`scaleX(${et(G.p95)})`}}),u.jsx("div",{className:"bar-fill bar-p50",style:{transform:`scaleX(${et(G.p50)})`}})]})]}),u.jsxs("div",{className:"chart-figures tabular",children:[u.jsxs("span",{className:"fig-muted",children:[G.completed,"/",h.targetRuns," ok, ",T.unexpectedSockets.length," unexpected"]}),u.jsx("span",{className:"fig-primary",children:G.p50!==null&&G.p95!==null?`${Ht(G.p50)} / ${Ht(G.p95)}`:"No completed run"})]})]},G.name))]}),u.jsxs("p",{className:"chart-footnote",children:["Nearest rank across completed saved Node runs (requested n=",h.targetRuns,"; for n=3, p95 equals maximum). Direct BSC/opBNB RPC calls were blocked fail-closed; only"," ",h.ip?`${h.ip.host} ran a single post-run clearnet baseline (+${Ht(h.ip.deltaMs)}).`:"no post-run clearnet baseline was recorded."]})]}),u.jsxs("section",{className:"report-section","aria-label":"Bypass prevention proof",children:[u.jsx("div",{className:"section-head-row",children:u.jsxs("h3",{className:"section-title",children:[u.jsx(Ei,{className:"inline-icon"}),u.jsx("span",{children:"Bypass Prevention Proof"})]})}),u.jsxs("div",{className:se==="emerald"?"proof-banner proof-banner-emerald":se==="warn"?"proof-banner proof-banner-warn":"proof-banner proof-banner-neutral",children:[se==="emerald"?u.jsx(Ei,{className:"banner-icon"}):u.jsx(Kn,{className:"banner-icon"}),u.jsx("span",{children:be})]}),u.jsx("div",{className:"api-status-grid","aria-label":"Browser egress API verification states",children:Fl.map(G=>{const Xe=I[G];return u.jsxs("div",{className:`api-status-chip api-status-${Xe}`,children:[u.jsx("code",{children:G}),u.jsx("span",{children:Jv(Xe)})]},G)})}),u.jsxs("div",{className:"receipt-list",children:[h.receipts.map(G=>u.jsxs("div",{className:"receipt-item",children:[u.jsx(Kn,{className:"receipt-icon"}),u.jsxs("span",{children:["Saved Node audit blocked direct ",u.jsx("code",{children:G.host})," in"," ",u.jsx("strong",{className:"tabular",children:fn(G.decisionMs,3)})]})]},G.host)),ie>0&&x[0]&&u.jsxs("div",{className:"receipt-item",children:[u.jsx(Kn,{className:"receipt-icon"}),u.jsxs("span",{children:["Browser guard blocked"," ",u.jsx("strong",{className:"tabular",children:ie})," session calls",ie>x.length?` (recent ${x.length} retained)`:""," ","(latest: ",u.jsx("code",{children:x[0].api})," to"," ",u.jsx("code",{children:x[0].host})," in"," ",u.jsx("strong",{className:"tabular",children:fn(x[0].decisionMs,2)}),")"]})]})]})]}),u.jsxs("section",{className:"report-section","aria-label":"Hardened instrumentation and finite-sample flow distinguishability",children:[u.jsxs("div",{className:"section-head-row",children:[u.jsx("h3",{className:"section-title",children:"Hardened Evidence & Flow Distinguishability"}),u.jsx("div",{className:"dist-toggle",role:"group","aria-label":"Flow distinguishability feature toggle",children:xe.map(G=>u.jsx("button",{type:"button",className:"run-pill dist-pill","data-active":Te===G.mode,"aria-pressed":Te===G.mode,onClick:()=>P(G.mode),children:G.label},G.mode))})]}),u.jsxs("div",{className:"evidence-split-grid",children:[u.jsxs("div",{className:"evidence-lane",children:[u.jsx("div",{className:"evidence-lane-title",children:"2026-12-16 Pre-Hardening Live Node Run"}),u.jsxs("p",{className:"evidence-lane-copy tabular",children:[T.completedFlows,"/",T.totalFlows," live Nym runs, 87 reads across 27 batches, 0 unexpected main-thread sockets. Predates body padding, jitter, and worker IPC instrumentation."]}),Ro.ok&&_l&&u.jsxs("p",{className:"evidence-lane-meta tabular",children:["Bundled B1 Offline Review (",V==="verified"&&f==="verified"?"SHA-256 verified":V==="mismatch"||V==="error"||f==="mismatch"||f==="error"?`UNVERIFIED — SHA-256 ${f==="mismatch"||f==="error"?f:`parent ${V}`}`:"verifying SHA-256","): ",_l.combinationsEvaluated," asset × threshold combinations,"," ",_l.postSelectionExtraRpcCalls," post-selection RPCs, positive control caught"," ",_l.positiveControl.observedExtraReads,"/",_l.combinationsEvaluated,"."]})]}),u.jsxs("div",{className:"evidence-lane",children:[u.jsx("div",{className:"evidence-lane-title",children:$.status==="idle"?"Offline Hardened Instrumentation (VeilRPC/Hardened/1)":`Provided File: ${$.filename}`}),$.status==="pending"?u.jsxs("p",{className:"evidence-lane-copy",role:"status",children:["Reading and hashing ",$.filename,"…"]}):$.status==="error"?u.jsxs("p",{className:"evidence-lane-copy",role:"alert",children:["File read error: ",$.error,"."]}):q?.ok&&q.document?u.jsxs("p",{className:"evidence-lane-copy tabular",children:[$.status==="idle"?q.computedVerdict==="PASS"&&q.consistentWithClaim?A==="verified"&&V==="verified"?`Verified PASS (${q.document.source})`:A==="mismatch"?`UNVERIFIED — bundled SHA-256 MISMATCH (internal check: PASS, ${q.document.source})`:A==="error"?`UNVERIFIED — bundled SHA-256 error (internal check: PASS, ${q.document.source})`:V==="mismatch"?`UNVERIFIED — parent proof SHA-256 MISMATCH (internal check: PASS, ${q.document.source})`:V==="error"?`UNVERIFIED — parent proof SHA-256 error (internal check: PASS, ${q.document.source})`:`Internal PASS — verifying bundled SHA-256 (${q.document.source})`:`${q.computedVerdict} (${q.document.source})`:`Internal ${q.computedVerdict} (unpinned upload, ${q.document.source})`,", ",q.totalUniqueBatchReads," unique reads across"," ",q.sentAttempts," sent POSTs,"," ",q.allSent4096ZeroSpread?"4,096 B with 0 B spread":`spread ${q.bodySizeSpreadBytes??"unmeasured"} B`,", ",q.forbiddenSocketCount," forbidden worker sockets."]}):u.jsxs("p",{className:"evidence-lane-copy",children:["Rejected: ",q?.issues[0]??"invalid VeilRPC/Hardened/1 file","."]}),$.status==="idle"&&u.jsx("p",{className:"evidence-lane-meta tabular",children:A==="verified"?`Bundled receipt SHA-256: verified${N?.digest?` (${El(N.digest,8,6)})`:""}; ${ce?"export enabled, parent proof pinned.":H?"export pending parent proof SHA-256 check.":"export locked until parent proof SHA-256 verifies."}`:A==="checking"?"Bundled receipt SHA-256: checking — full verification and export pending.":A==="mismatch"?`Bundled receipt SHA-256: MISMATCH${N?.digest?` (${El(N.digest,8,6)})`:""} — differs from pinned digest; verified export disabled.`:"Bundled receipt SHA-256: hash error — full verification unavailable; verified export disabled."}),$.status==="loaded"&&u.jsxs("p",{className:"evidence-lane-meta tabular",children:[$.evalResult.ok&&$.evalResult.consistentWithClaim&&$.evalResult.computedVerdict==="PASS"?"Provided file internally consistent (unpinned source)":`Provided file check: ${$.evalResult.computedVerdict}${$.evalResult.issues[0]?` (${$.evalResult.issues[0]})`:""}`,$.sha256?`, SHA-256 ${El($.sha256,8,6)}`:""]})]})]}),u.jsxs("div",{className:"dist-summary-row",children:[u.jsxs("div",{className:"dist-metric tabular",children:[u.jsx("span",{children:"Separable fraction"}),u.jsx("strong",{children:he.label})]}),u.jsx("div",{className:"dist-groups",children:he.groups.map(G=>u.jsxs("span",{className:"dist-group-pill tabular",children:[G.key," (",G.flows.length,")"]},G.key))})]}),u.jsxs("p",{className:"chart-footnote",children:[he.disclaimer," Live hardened execution and live IPR failover remain unmeasured until explicitly approved live runs."]}),u.jsxs("div",{className:"hardened-file-row",children:[u.jsx("label",{htmlFor:"hardened-json-upload",className:"preset-link hardened-upload-label",children:"Verify Hardened JSON File"}),u.jsx("input",{id:"hardened-json-upload",type:"file",accept:"application/json,.json",className:"visually-hidden",onChange:G=>void Je(G)}),$.status!=="idle"&&u.jsx("button",{type:"button",className:"preset-link preset-reset dist-pill",onClick:Be,children:"Reset Receipt"})]})]}),u.jsxs("div",{className:"report-actions",children:[u.jsxs("button",{type:"button",className:"btn-dark",onClick:_e,disabled:!le,title:"Includes saved Node audit, browser session receipts, and SHA-256 status",children:[u.jsx(ym,{className:"btn-icon"}),u.jsx("span",{children:"Export Combined MD"})]}),u.jsx("button",{type:"button",className:"btn-secondary",onClick:oe,disabled:!le,title:"Verbatim saved Node routing_proof.json proof bundle",children:u.jsx("span",{children:"Export Node Proof JSON"})}),u.jsx("button",{type:"button",className:"btn-secondary",onClick:Ne,disabled:!ce,title:"Verbatim verified bundled offline hardened.json (VeilRPC/Hardened/1)",children:u.jsx("span",{children:"Export Hardened JSON"})}),!le&&u.jsx("span",{className:K?"download-note download-note-neutral":"download-note download-note-warn",role:"status",children:Ce}),le&&re&&u.jsx("span",{className:"download-note",role:"status",children:re})]}),u.jsxs("details",{className:"scope-details",children:[u.jsxs("summary",{className:"scope-summary",children:[u.jsx("span",{children:"Exceptions, Observed Sockets & Verification Hashes"}),u.jsx(km,{className:"disclosure-chevron"})]}),u.jsxs("div",{className:"scope-body",children:[u.jsxs("div",{className:"hash-grid",children:[u.jsxs("div",{children:[u.jsxs("span",{className:"hash-label",children:["Proof Bundle SHA-256 (",kn,")"]}),u.jsx("code",{className:"hash-code",children:R??`Not computed (expected: ${ft})`})]}),u.jsxs("div",{children:[u.jsxs("span",{className:"hash-label",children:["Bundled Hardened SHA-256 (",A,")"]}),u.jsx("code",{className:"hash-code",children:N?.digest??`Not computed (expected: ${rn.hardened})`})]}),u.jsxs("div",{children:[u.jsxs("span",{className:"hash-label",children:["Bundled Local Review SHA-256 (",f,")"]}),u.jsx("code",{className:"hash-code",children:D?.digest??`Not computed (expected: ${rn.localReview})`})]}),V==="mismatch"&&u.jsxs("div",{children:[u.jsx("span",{className:"hash-label",children:"Expected Proof Bundle SHA-256"}),u.jsx("code",{className:"hash-code",children:ft})]}),h.ip&&u.jsxs(u.Fragment,{children:[u.jsxs("div",{children:[u.jsxs("span",{className:"hash-label",children:["Direct IP HMAC-SHA256 (",h.ip.host,")"]}),u.jsx("code",{className:"hash-code",children:h.ip.direct})]}),u.jsxs("div",{children:[u.jsxs("span",{className:"hash-label",children:["Nym Exit IP HMAC-SHA256 (different: ",String(h.ip.different),")"]}),u.jsx("code",{className:"hash-code",children:h.ip.viaNym})]})]})]}),u.jsxs("div",{className:"ledger-block",children:[u.jsxs("span",{className:"hash-label",children:["Observed Node TCP Sockets (",h.sockets.length," recorded, ",T.appPhaseSocketCount," in app phase, Node ",h.node,", ",h.timestamp,")"]}),u.jsx("ul",{className:"ledger-list",children:h.sockets.map((G,Xe)=>u.jsxs("li",{children:[u.jsx("span",{className:"route-tag route-clearnet",children:G.phase}),u.jsxs("code",{children:[G.host,":",G.port]}),u.jsx("span",{className:"ledger-reason",children:G.kind})]},`${G.phase}-${G.host}-${G.port}-${Xe}`))})]}),u.jsxs("div",{className:"ledger-block",children:[u.jsxs("span",{className:"hash-label",children:["Declared Route Policy (allowed candidates, setup ",Ht(h.setupMs,1),")"]}),u.jsx("ul",{className:"ledger-list",children:h.ledger.map((G,Xe)=>u.jsxs("li",{children:[u.jsx("span",{className:G.route==="mixnet"?"route-tag route-mixnet":"route-tag route-clearnet",children:G.route}),u.jsx("code",{children:G.destination}),u.jsx("span",{className:"ledger-reason",children:G.reason})]},`${G.route}-${G.kind}-${Xe}`))})]})]})]})]})})}const Ni="0x1111111111111111111111111111111111111111",Iv="0x2222222222222222222222222222222222222222",bo="0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",yo="0x55d398326f99059ff775485246999027b3197955",vo="0x10ed43c718714eb63d5aa57b78b54704e256024e",wi=i=>i.slice(2).padStart(64,"0"),Kl=(i,d,...h)=>({jsonrpc:"2.0",id:i,method:d,params:h}),_i=[{name:"MetaMask Portfolio Batch",request:[Kl(1,"eth_getBalance",Ni,"latest"),Kl(2,"eth_getBalance",Iv,"latest"),Kl(3,"eth_call",{to:bo,data:"0x70a08231"+wi(Ni)},"latest")]},{name:"DEX Quote + Approval",request:[Kl(1,"eth_call",{from:Ni,to:vo,data:"0xd06ca61f"+["0x2386f26fc10000","0x40","0x2",bo,yo].map(wi).join("")},"latest"),Kl(2,"eth_sendTransaction",{from:Ni,to:yo,data:"0x095ea7b3"+wi(vo)+wi("0xde0b6b3a7640000")})]},{name:"Signed Tx Broadcast",request:Kl(1,"eth_sendRawTransaction","0x02…redacted")},{name:"Agent Multi-Contract Poll",request:[bo,yo,vo].map((i,d)=>Kl(d+1,"eth_getCode",i,"latest"))}].map(({name:i,request:d})=>({name:i,text:JSON.stringify(d,null,2)})),Mo={sphinx:"5-Hop Sphinx",split:"Batch Split",jitter:"Timing Jitter",failClosed:"Fail-Closed Block",scrub:"Header Scrubbing"},Mm={sphinx:!1,split:!1,jitter:!1,failClosed:!1,scrub:!1};function Fv(i){return JSON.stringify({format:"veilrpc.policy/v1",mode:"simulation-only",defenses:Object.fromEntries(Object.keys(Mo).map(d=>[d,i[d]===!0]))},null,2)}function jm(i){return i!==null&&typeof i=="object"&&!Array.isArray(i)}function Pv(i){if(i.length>262144)return{error:"Use a smaller sample (up to 262,144 characters)."};let d;try{d=JSON.parse(i)}catch{return{error:"Enter valid JSON. Check quotes, commas and closing brackets."}}const h=Array.isArray(d)?d:[d];if(!h.length)return{error:"Add at least one request to the batch."};const o=new Set,S=[],x=new Map;let R=0,M=0;for(const[N,D]of h.entries()){if(!jm(D)||D.jsonrpc!=="2.0"||typeof D.method!="string"||!D.method.trim()||"params"in D&&!Array.isArray(D.params)&&!jm(D.params)||"id"in D&&D.id!==null&&typeof D.id!="string"&&typeof D.id!="number")return{error:`Request ${N+1} needs jsonrpc "2.0", a method, optional array/object params and a valid id.`};const z=D.method;x.set(z,(x.get(z)??0)+1),/^(eth_send|eth_sign|personal_|wallet_send)/i.test(z)&&R++;const b=[{value:D.params,path:Array.isArray(d)?`[${N}].params`:"params"}];for(;b.length;){const{value:U,path:J}=b.pop();if(typeof U=="string"&&/^0x[0-9a-f]{40}$/i.test(U))o.add(U.toLowerCase()),M++,S.length<12&&S.push(`${J} · ${U.slice(0,6)}…${U.slice(-4)}`);else if(U&&typeof U=="object")for(const[ue,te]of Object.entries(U).reverse()){const re=Array.isArray(U)?`[${ue}]`:"."+ue;b.push({value:te,path:J.length>100?J:J+re.slice(0,50)})}}}return{calls:h.length,addresses:o.size,fields:S,addressFields:M,broadcasts:R,methods:x}}function Wv(i,d){const{calls:h,addresses:o,methods:S,broadcasts:x}=i,R=h>1,M=h-S.size,N=[{key:"sphinx",name:"IP correlation",weight:25,reduction:25,detail:d.sphinx?"Provider sees the mixnet exit IP.":"Source IP can identify the caller."},{key:"split",name:"Batch linkage",weight:R?o>1?20:10:0,reduction:R?o>1?20:10:0,detail:R?d.split?"Separate calls can still share IDs or addresses.":`${h} calls share one envelope · ${o} distinct addresses.`:"One call. No batch to split."},{key:"jitter",name:"Timing fingerprint",weight:M?15:10,reduction:M?10:5,detail:d.jitter?"Added delay blurs cadence. Patterns can persist.":M?"Repeated methods can reveal polling habits.":"Arrival times can match wallet activity."},{key:"failClosed",name:"Fallback risk",weight:15,reduction:15,detail:d.failClosed?"Stop on route failure. No direct retry.":"A direct retry could expose the source IP."},{key:"scrub",name:"Headers",weight:10,reduction:10,detail:d.scrub?"Strip optional client identifiers at the proxy.":"Origin and client tags may identify the app."}],D=x?15:o?10:5,z=N.reduce((U,J)=>U+J.weight,D),b=N.reduce((U,J)=>U-(d[J.key]?J.reduction:0),z);return{factors:N,payload:D,baseline:z,score:b}}const go=["MetaMask / Rabby","Foundry cast","viem","ethers v6","Node fetch"];function Ho(i){return/^[1-9]\d{0,4}$/.test(i)&&Number(i)<=65535?"http://127.0.0.1:"+i:null}function eg(i,d,h){const o=Ho(d);if(!o)return"";const S=h===56?"bsc":"bscTestnet";switch(i){case"MetaMask / Rabby":return`Network: BSC ${h===56?"Mainnet":"Testnet"}
RPC URL: ${o}
Chain ID: ${h}
Currency symbol: ${h===56?"BNB":"tBNB"}`;case"Foundry cast":return`# Expect chain ID ${h}. Stop on mismatch.
cast chain-id --rpc-url ${o}
cast block-number --rpc-url ${o}`;case"viem":return`import { createPublicClient, http } from 'viem'
import { ${S} } from 'viem/chains'

const client = createPublicClient({
  chain: ${S},
  transport: http('${o}', { retryCount: 0 }),
})
if (await client.getChainId() !== ${h}) throw Error('Wrong chain')
console.log(await client.getBlockNumber())`;case"ethers v6":return`import { JsonRpcProvider } from 'ethers'

const provider = new JsonRpcProvider(
  '${o}', ${h}, { batchMaxCount: 1 }
)
try {
  await provider.getNetwork()
  console.log(await provider.getBlockNumber())
} finally {
  provider.destroy()
}`;case"Node fetch":return`async function read(method, id) {
  const res = await fetch('${o}', {
    method: 'POST', redirect: 'error',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params: [] }),
    signal: AbortSignal.timeout(30000),
  })
  if (!res.ok) throw Error('HTTP ' + res.status)
  const msg = await res.json()
  if (msg.jsonrpc !== '2.0' || msg.id !== id || 'error' in msg ||
      typeof msg.result !== 'string' || !/^0x[0-9a-f]+$/i.test(msg.result))
    throw Error('Invalid RPC reply')
  return BigInt(msg.result)
}
if (await read('eth_chainId', 1) !== ${h}n) throw Error('Wrong chain')
console.log(await read('eth_blockNumber', 2))`}}async function tg(i,d,h,o=fetch){const S=Ho(i);if(!S)throw Error("Choose a port from 1 to 65535.");async function x(M,N){const D=await o(S,{method:"POST",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store",signal:h,headers:{"Content-Type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",method:M,id:N,params:[]})});if(!D.ok)throw Error(`Local proxy returned HTTP ${D.status}.`);const z=await D.json().catch(()=>null);if(z?.jsonrpc!=="2.0"||z.id!==N||"error"in z||typeof z.result!="string"||!/^0x(0|[1-9a-f][0-9a-f]{0,63})$/i.test(z.result))throw Error(`Invalid ${M} reply. Check the local RPC service.`);return BigInt(z.result)}const R=await x("eth_chainId",1);if(R!==BigInt(d))throw Error(`Wrong chain. Expected ${d}, received ${R}.`);return{chain:d,block:await x("eth_blockNumber",2)}}function ng(i){const d=document.createElement("a");d.href=URL.createObjectURL(new Blob([Fv(i)],{type:"application/json"})),d.download="veilrpc.policy.json",d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e3)}function lg({baseline:i,score:d}){return u.jsxs("div",{className:"risk-chart",role:"status","aria-label":"Risk score out of 100",children:[u.jsxs("strong",{children:[d,u.jsx("small",{children:" / 100"}),u.jsx("span",{children:"Risk score"})]}),u.jsx("div",{children:[["Clearnet",i],["Your policy",d]].map(([h,o])=>u.jsxs("div",{children:[u.jsx("span",{children:h}),u.jsx("i",{children:u.jsx("b",{style:{transform:`scaleX(${Number(o)/100})`}})}),o]},h))})]})}function ag(){const[i,d]=F.useState(_i[0].text),[h,o]=F.useState({...Mm,sphinx:!0,failClosed:!0}),S=F.useMemo(()=>Pv(i),[i]),x=S.error===void 0?Wv(S,h):null,R=Object.values(h).every(Boolean);return u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"bench-intro",children:[u.jsxs("div",{children:[u.jsx("h1",{children:"BNB Chain Privacy Workbench"}),u.jsxs("p",{children:[u.jsx("span",{className:"bench-kicker",children:"Interactive Policy Simulation"})," · Edit a request and compare defenses."]})]}),x&&u.jsx(lg,{baseline:x.baseline,score:x.score})]}),u.jsxs("div",{className:"bench-split",children:[u.jsxs("section",{className:"bench-pane",children:[u.jsxs("div",{className:"bench-line",children:[u.jsx("h2",{children:"JSON-RPC request"}),u.jsx("button",{className:"bench-link",onClick:()=>d(""),children:"Clear"})]}),u.jsxs("select",{"aria-label":"Request preset",value:_i.findIndex(M=>M.text===i),onChange:M=>d(_i[Number(M.target.value)].text),children:[u.jsx("option",{value:"-1",disabled:!0,children:"Custom request"}),_i.map((M,N)=>u.jsx("option",{value:N,children:M.name},N))]}),u.jsx("textarea",{"aria-label":"JSON-RPC request or batch",placeholder:"Paste a JSON-RPC 2.0 request or batch",autoComplete:"off",autoCorrect:"off",spellCheck:!1,autoCapitalize:"none",value:i,onChange:M=>d(M.target.value)}),u.jsx("p",{children:"Analyzed on this device. Use redacted data only. Never paste keys or signed transactions."}),S.error!==void 0?u.jsx("p",{role:"alert",children:S.error}):u.jsxs(u.Fragment,{children:[u.jsxs("details",{className:"bench-fields",children:[u.jsxs("summary",{children:[S.calls," ",S.calls===1?"call":"calls"," · ",S.addresses," distinct ",S.addresses===1?"address":"addresses"," · Inspect fields"]}),Array.from(S.methods).slice(0,12).map(([M,N])=>u.jsxs("code",{children:[N," × ",M]},M)),S.methods.size>12&&u.jsx("p",{children:"First 12 methods shown."}),S.fields.map((M,N)=>u.jsx("code",{children:M},N)),S.addressFields>S.fields.length&&u.jsxs("p",{children:["First 12 of ",S.addressFields," address fields shown."]}),u.jsx("p",{children:"Counts explicit 20-byte hex strings in params. Encoded calldata and signed bytes may reveal more."})]}),S.broadcasts>0&&u.jsx("p",{className:"bench-warn",children:"Signing or transaction request detected. A signature can identify the sender. The read-only SDK rejects these calls."})]})]}),u.jsxs("section",{className:"bench-pane",children:[u.jsxs("div",{className:"bench-line defense-head",children:[u.jsx("h2",{children:"Exposure by field"}),u.jsx("button",{className:"bench-link",disabled:!x,onClick:()=>o(R?Mm:{sphinx:!0,split:!0,jitter:!0,failClosed:!0,scrub:!0}),children:R?"Disable all":"Enable all"}),x&&u.jsxs("span",{className:"mobile-score",children:["Clearnet ",x.baseline," / 100   Your policy ",x.score," / 100"]})]}),x?u.jsxs(u.Fragment,{children:[x.factors.map(({key:M,weight:N,reduction:D,name:z,detail:b})=>u.jsxs("label",{className:"risk-factor",children:[u.jsxs("span",{children:[u.jsx("strong",{children:z}),u.jsx("small",{children:b})]}),u.jsxs("span",{className:"risk-switch",children:[Mo[M],u.jsx("input",{type:"checkbox",role:"switch","aria-label":Mo[M],checked:h[M],onChange:()=>o({...h,[M]:!h[M]})})]}),u.jsxs("code",{children:["+",N-(h[M]?D:0)]})]},M)),u.jsxs("div",{className:"risk-factor residual",children:[u.jsxs("span",{children:[u.jsx("strong",{children:"Request contents"}),u.jsx("small",{children:"The provider can still read methods, IDs and parameters."})]}),u.jsxs("code",{children:["+",x.payload]})]}),u.jsxs("div",{className:"bench-line bench-actions",children:[u.jsxs("details",{children:[u.jsx("summary",{children:"How scoring works"}),u.jsx("p",{children:"Sum the points per row. The score estimates exposure, not a probability. IP, timing, headers and retry behavior are assumptions. Split requests may add latency."})]}),u.jsx("button",{className:"btn-primary",onClick:()=>ng(h),children:"Download policy"})]}),u.jsx("p",{children:"Exports simulation settings only. Your wallet and proxy stay unchanged."})]}):u.jsx("p",{children:"Fix the request to see the score and export your policy."})]})]})]})}function Tm({text:i,label:d}){const[h,o]=F.useState("");return u.jsx("button",{className:"btn-secondary",disabled:!i,onClick:async()=>{try{await navigator.clipboard.writeText(i),o("Copied")}catch{o("Select and copy manually")}},children:h||d})}function sg({active:i}){const[d,h]=F.useState("8545"),[o,S]=F.useState(56),[x,R]=F.useState(go[0]),[M,N]=F.useState({busy:!1,message:"",error:!1}),D=F.useRef(null),z=Ho(d),b=eg(x,d,o);F.useEffect(()=>(N({busy:!1,message:"",error:!1}),()=>{D.current?.abort(),D.current=null}),[d,o,i]);async function U(){if(!z||D.current)return;const J=new AbortController;D.current=J;const ue=setTimeout(()=>J.abort(),3e4);N({busy:!0,message:"Waiting for local replies…",error:!1});try{const te=await tg(d,o,J.signal);D.current===J&&N({busy:!1,error:!1,message:`Proxy replied · Chain ${te.chain} · Block ${te.block}`})}catch(te){D.current===J&&N({busy:!1,error:!0,message:J.signal.aborted?"No reply within 30 seconds. Check the local proxy.":te instanceof TypeError?"Unreachable. Check the proxy, port, browser permissions and CORS.":te instanceof Error?te.message:"Unable to verify the local proxy."})}finally{clearTimeout(ue),D.current===J&&(D.current=null)}}return u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"bench-intro",children:u.jsxs("div",{children:[u.jsx("h1",{children:"Quick Connect"}),u.jsx("p",{children:"Use a trusted local JSON-RPC proxy on this device. The read-only SDK does not start a server."})]})}),u.jsxs("div",{className:"bench-split connect",children:[u.jsxs("section",{className:"bench-pane",children:[u.jsx("h2",{children:"Local endpoint"}),u.jsxs("div",{className:"bench-config",children:[u.jsxs("label",{children:["Network",u.jsxs("select",{"aria-label":"Network",value:o,onChange:J=>S(Number(J.target.value)),children:[u.jsx("option",{value:"56",children:"BSC Mainnet (56)"}),u.jsx("option",{value:"97",children:"BSC Testnet (97)"})]})]}),u.jsxs("label",{children:["Port",u.jsx("input",{inputMode:"numeric",autoComplete:"off",value:d,onChange:J=>h(J.target.value),"aria-invalid":!z})]})]}),z?u.jsxs("div",{className:"bench-line",children:[u.jsx("code",{children:z}),u.jsx(Tm,{text:z,label:"Copy URL"},z)]}):u.jsx("p",{role:"alert",children:"Enter a port from 1 to 65535 without leading zeros."}),u.jsxs("div",{className:"bench-probe",children:[u.jsx("span",{className:"bench-kicker",children:"Live Local Proxy Probe"}),u.jsxs("p",{children:["Send only ",u.jsx("code",{children:"eth_chainId"})," and ",u.jsx("code",{children:"eth_blockNumber"})," to this endpoint. The proxy may forward them upstream."]}),u.jsx("button",{className:"btn-primary",disabled:M.busy||!z,onClick:U,children:M.busy?"Checking…":"Test Local VeilRPC Proxy"}),u.jsx("p",{role:"status",className:M.error?"bench-warn":"",children:M.message||"Not tested yet."}),u.jsx("p",{children:"This checks connectivity and chain ID. It cannot verify Nym routing."})]})]}),u.jsxs("section",{className:"bench-pane",children:[u.jsxs("div",{className:"bench-line",children:[u.jsx("h2",{children:"Integration"}),u.jsx(Tm,{text:b,label:"Copy setup"},b)]}),u.jsx("select",{"aria-label":"Integration client",value:x,onChange:J=>R(J.target.value),children:go.map(J=>u.jsx("option",{children:J},J))}),u.jsx("pre",{children:u.jsx("code",{children:b||"Choose a valid local port first."})}),u.jsx("p",{children:x===go[0]?"Edit the network’s RPC settings, add the URL and select it as the active endpoint. Other wallet services may still use their own servers.":x==="Foundry cast"?"Run the commands one at a time. Verify the chain ID before reading a block.":"Run as a Node.js ES module with the selected library installed. Node fetch uses the built-in client."}),o===97&&u.jsx("p",{children:"Testnet requires a compatible external proxy. The included SDK supports BSC mainnet and opBNB."})]})]})]})}const ug=[{key:"wallet_metadata_shield",label:"Wallet Shield"},{key:"defi_quote_simulation",label:"DeFi Quote"},{key:"contract_safety_agent",label:"Contract Agent"}];function jo(i,d){if(Object.is(i,d))return!0;if(typeof i!=typeof d||i===null||d===null)return!1;if(Array.isArray(i)||Array.isArray(d)){if(!Array.isArray(i)||!Array.isArray(d)||i.length!==d.length)return!1;for(let h=0;h<i.length;h++)if(!jo(i[h],d[h]))return!1;return!0}if(typeof i=="object"&&typeof d=="object"){const h=i,o=d,S=Object.keys(h),x=Object.keys(o);if(S.length!==x.length)return!1;for(const R of S)if(!Object.prototype.hasOwnProperty.call(o,R)||!jo(h[R],o[R]))return!1;return!0}return!1}function Bm(i){return i.status==="error"?{tone:"warn",summary:`Browser guard check failed on ${i.targetHost}: ${i.errorCount} API check(s) failed (${i.blockedCount}/${i.totalChecks} blocked; prior matrix invalidated).`}:i.status==="unsupported"?{tone:"warn",summary:`Browser guard APIs unsupported on ${i.targetHost}: 0/${i.totalChecks} available (prior matrix invalidated).`}:{tone:"warn",summary:`Partial browser guard check on ${i.targetHost}: ${i.blockedCount}/${i.totalChecks} blocked, ${i.unsupportedCount} unsupported (prior matrix invalidated).`}}function ig(i){switch(i){case"verified":return{label:"Blocked",tone:"ok"};case"partial":return{label:"Blocked (1 host)",tone:"partial"};case"error":return{label:"Error",tone:"warn"};case"unsupported":return{label:"Unsupported",tone:"warn"};default:return{label:"Armed",tone:"idle"}}}function cg({proofInput:i,rawProofJson:d,rawHardenedJson:h=Ao,validation:o,initialShaVerification:S,initialHardenedShaVerification:x,initialLocalReviewShaVerification:R}={}){const[M,N]=F.useState("wallet_metadata_shield"),[D,z]=F.useState(2),[b,U]=F.useState(!1),[J,ue]=F.useState(0),[te,re]=F.useState([]),[je,Te]=F.useState(0),[P,$]=F.useState(()=>S??{status:"checking",digest:null,expected:ft,error:null}),[C,Q]=F.useState(()=>x??{status:"checking",digest:null,expected:rn.hardened,error:null}),[q,L]=F.useState(()=>R??{status:"checking",digest:null,expected:rn.localReview,error:null}),[fe,ve]=F.useState(!1),[he,xe]=F.useState(null),[Je,Be]=F.useState(()=>Xa(Il.length)),[W,j]=F.useState(null),[T,V]=F.useState(!1),[ie,ge]=F.useState("RPC Leak Lab"),Ge=F.useRef(null),H=F.useRef(0),A=F.useRef(0),f=F.useRef(0),B=F.useMemo(()=>{if(d!==void 0){let X;if(d===Em)X=ho;else try{X=JSON.parse(d)}catch{return{raw:d,value:null,parseError:"Raw routing proof JSON could not be parsed"}}return i!==void 0&&!jo(X,i)?{raw:d,value:null,parseError:"Conflicting proofInput and rawProofJson supplied; refusing divergent proof sources"}:{raw:d,value:X,parseError:null}}if(i===void 0)return{raw:Em,value:ho,parseError:null};try{const X=JSON.stringify(i);return typeof X!="string"?{raw:"",value:null,parseError:"Injected proofInput could not be serialized to JSON"}:{raw:X,value:JSON.parse(X),parseError:null}}catch{return{raw:"",value:null,parseError:"Injected proofInput could not be serialized to JSON"}}},[i,d]),Y=B.raw,K=B.value,le=F.useMemo(()=>B.parseError?{ok:!1,issues:[B.parseError]}:o&&!o.ok?o:K===ho&&!o?qv:Qs(K),[K,B.parseError,o]),ce=F.useMemo(()=>le.ok?Zs(K):null,[K,le.ok]);F.useEffect(()=>{const X=Xv(window);Ge.current=X;const ae=X.subscribe(()=>{re(X.receipts()),Te(X.totalSessionBlocks())});return()=>{H.current+=1,ae(),X.restore(),Ge.current=null}},[]),F.useEffect(()=>{if(S)return;let X=!0;return xi(Y).then(ae=>{X&&$(ae===ft?{status:"verified",digest:ae,expected:ft,error:null}:{status:"mismatch",digest:ae,expected:ft,error:"Computed SHA-256 differs from expected Proof Bundle digest"})}).catch(ae=>{X&&$({status:"error",digest:null,expected:ft,error:ae instanceof Error?ae.message:"Unable to compute SHA-256 in browser"})}),()=>{X=!1}},[S,Y]),F.useEffect(()=>{let X=!0;return x||xi(h).then(ae=>{X&&Q(ae===rn.hardened?{status:"verified",digest:ae,expected:rn.hardened,error:null}:{status:"mismatch",digest:ae,expected:rn.hardened,error:"Computed SHA-256 differs from pinned hardened receipt digest"})}).catch(ae=>{X&&Q({status:"error",digest:null,expected:rn.hardened,error:ae instanceof Error?ae.message:"Unable to compute SHA-256 in browser"})}),R||xi(Lv).then(ae=>{X&&L(ae===rn.localReview?{status:"verified",digest:ae,expected:rn.localReview,error:null}:{status:"mismatch",digest:ae,expected:rn.localReview,error:"Computed SHA-256 differs from pinned local-review digest"})}).catch(ae=>{X&&L({status:"error",digest:null,expected:rn.localReview,error:ae instanceof Error?ae.message:"Unable to compute SHA-256 in browser"})}),()=>{X=!1}},[h,x,R]);const me=F.useCallback(async()=>{const X=Ge.current;if(!X||T)return;const ae=++H.current;f.current=ae,V(!0);try{const we=M==="contract_safety_agent"?"https://opbnb-mainnet-rpc.bnbchain.org/":"https://bsc-rpc.publicnode.com/",Pe=await X.probeTarget(we);if(H.current!==ae)return;j(Pe),Be(Ut=>Am(Ut,Pe)),re(X.receipts()),Te(X.totalSessionBlocks()),Pe.blockedCount>0&&ue(Ut=>Ut+1),Pe.status!=="verified"&&xe(Bm(Pe))}catch(we){if(H.current!==ae)return;Be(Xa(Il.length)),j(null),xe({tone:"warn",summary:`Browser leak simulation failed: ${we instanceof Error?we.message:"unknown error"}.`})}finally{f.current===ae&&V(!1)}},[M,T]),I=F.useCallback(async X=>{const ae=Ge.current;if(!ae)throw new Error("Browser leak guard not initialized");const we=++H.current;ae.addBlockedHost(X);const Pe=await ae.probeTarget(X);return H.current!==we||(j(Pe),Be(Ut=>Am(Ut,Pe)),re(ae.receipts()),Te(ae.totalSessionBlocks()),Pe.blockedCount>0&&ue(Ut=>Ut+1),Pe.status!=="verified"&&xe(Bm(Pe))),Pe},[]),se=F.useCallback(()=>{const X=Ge.current;X&&(H.current+=1,X.resetCustomHosts(),X.clearReceipts(),re([]),Te(0),ue(0),xe(null),Be(Xa(Il.length)),j(null))},[]),be=F.useCallback(async()=>{const X=Ge.current;if(!X||fe)return;const ae=++H.current;A.current=ae,ve(!0),xe(null),j(null),Be(Xa(Il.length));try{const we=await X.probeMatrix(Il);if(H.current!==ae)return;Be(we),re(X.receipts()),Te(X.totalSessionBlocks()),we.blockedCalls>0&&ue(Pt=>Pt+1);let Pe;try{const Pt=await xi(Y);if(H.current!==ae)return;Pe=Pt===ft?{status:"verified",digest:Pt,expected:ft,error:null}:{status:"mismatch",digest:Pt,expected:ft,error:"Computed SHA-256 differs from expected Proof Bundle digest"}}catch(Pt){if(H.current!==ae)return;Pe={status:"error",digest:null,expected:ft,error:Pt instanceof Error?Pt.message:"Unable to compute SHA-256 in browser"}}if(H.current!==ae)return;$(Pe);const Ut=typeof WebAssembly=="object"&&typeof WebSocket=="function",ea=we.maxDecisionMs!==null?` (max ${fn(we.maxDecisionMs,3)})`:"",In=Pe.status==="verified"?"Proof Bundle SHA-256 verified":Pe.status==="mismatch"?"Proof Bundle SHA-256 MISMATCH":"Proof Bundle SHA-256 computation error",ta=le.ok&&!!ce?.isCompletePass;we.overall==="verified"&&Pe.status==="verified"&&ta?xe({tone:"ok",summary:`Browser guard & proof bundle verified: ${we.blockedCalls}/${we.totalChecks} calls blocked across ${we.targets.length} RPC hosts${ea}, ${In}, ${Ut?"WASM/WS APIs present":"WASM/WS unavailable"}.`}):we.overall==="error"?xe({tone:"warn",summary:`Browser guard check failed: ${we.errorCalls} API error(s), ${we.blockedCalls}/${we.totalChecks} blocked${ea}, ${In}.`}):we.overall==="unsupported"?xe({tone:"warn",summary:`Browser guard APIs unsupported in this runtime (0/${we.totalChecks} available), ${In}.`}):we.overall==="partial"?xe({tone:"warn",summary:`Partial browser guard check: ${we.blockedCalls}/${we.totalChecks} blocked, ${we.unsupportedCalls} unsupported${ea}, ${In}.`}):xe({tone:"warn",summary:`Blocked ${we.blockedCalls}/${we.totalChecks} browser egress calls${ea}, but ${ta?In:"saved Node proof bundle is incomplete or invalid"}.`})}catch(we){if(H.current!==ae)return;xe({tone:"warn",summary:`Browser guard & proof bundle check failed: ${we instanceof Error?we.message:"unexpected error"}.`})}finally{A.current===ae&&ve(!1)}},[fe,ce,le.ok,Y]);if(!le.ok||!ce)return u.jsxs("div",{className:"app-shell",children:[u.jsx("header",{className:"studio-topbar",children:u.jsx("div",{className:"topbar-inner",children:u.jsxs("div",{className:"brand-lockup",children:[u.jsx(Ci,{className:"brand-icon"}),u.jsx("span",{className:"brand-name",children:"VeilRPC"})]})})}),u.jsx("main",{className:"studio-main",children:u.jsx("div",{className:"studio-container",children:u.jsxs("section",{className:"invalid-ssot-card",role:"alert","aria-label":"Invalid saved Node proof bundle",children:[u.jsxs("div",{className:"inspector-status-banner inspector-status-banner-warn",children:[u.jsx(Kn,{className:"status-icon"}),u.jsx("span",{children:"Fail-closed: saved Node proof bundle failed structural validation."})]}),u.jsx("h1",{className:"invalid-ssot-title",children:"Saved Node Proof Rejected"}),u.jsx("p",{className:"invalid-ssot-copy",children:"Topology metrics, inspector rendering, and verified report exports are halted because the loaded routing proof does not satisfy core audit schema invariants."}),u.jsx("ul",{className:"invalid-ssot-list",children:le.issues.map((X,ae)=>u.jsx("li",{children:X},`${ae}-${X}`))})]})})})]});const _e=K,oe=te[0]??null,Ne=_e.receipts.length+je,Ce=Bo(Je,W),ye=le.ok&&_e.verdict==="PASS"&&ce.isCompletePass&&P.status==="verified",et=Math.max(_e.flows.wallet_metadata_shield.p50Ms??0,_e.flows.defi_quote_simulation.p50Ms??0,_e.flows.contract_safety_agent.p50Ms??0,1),tt=[{key:"wallet_metadata_shield",label:"Wallet Shield",p50Ms:_e.flows.wallet_metadata_shield.p50Ms},{key:"defi_quote_simulation",label:"DeFi Quote",p50Ms:_e.flows.defi_quote_simulation.p50Ms},{key:"contract_safety_agent",label:"Contract Agent",p50Ms:_e.flows.contract_safety_agent.p50Ms}],Et=_e.ip?El(_e.ip.direct,8,5):"unrecorded",kn=_e.ip?El(_e.ip.viaNym,8,5):"unrecorded",G=P.status==="mismatch"?"Digest Mismatch":P.status==="error"?"Hash Error":P.status==="checking"?"Verifying":ye&&ce.ipDifferent?"Distinct Exit":"Unverified",Xe=P.status==="verified"?"Verified live run metrics":P.status==="checking"?"Live run metrics (verifying)":"Unverified live run metrics",Ft=P.status==="verified"?"SHA-256 verified":P.status==="checking"?"Verifying SHA-256":P.status==="mismatch"?"SHA-256 mismatch — exports locked":"SHA-256 check unavailable",At=P.status==="mismatch"||P.status==="error"||C.status==="mismatch"||C.status==="error"?"B1/B2/B3 offline hardening proofs unverified.":P.status==="verified"&&C.status==="verified"?"B1/B2/B3 hardening proofs verified offline.":"B1/B2/B3 offline hardening proofs checking.";return u.jsxs("div",{className:"app-shell",children:[u.jsx("header",{className:"studio-topbar",children:u.jsxs("div",{className:"topbar-inner",children:[u.jsxs("div",{className:"brand-lockup",children:[u.jsx(Ci,{className:"brand-icon"}),u.jsx("span",{className:"brand-name",children:"VeilRPC"})]}),u.jsx("nav",{className:"flow-tabs bench-nav","aria-label":"Privacy workbench",children:["RPC Leak Lab","Quick Connect","Proof"].map(X=>u.jsx("button",{className:ie===X?"flow-tab flow-tab-active":"flow-tab","aria-pressed":ie===X,onClick:()=>ge(X),children:X},X))}),u.jsx("div",{className:"topbar-actions",children:u.jsx("button",{type:"button",className:"btn-secondary report-trigger",onClick:()=>U(!0),children:"Routing Report"})})]})}),u.jsxs("main",{className:"studio-main",children:[u.jsx("div",{className:"studio-container bench",hidden:ie!=="RPC Leak Lab",children:u.jsx(ag,{})}),u.jsx("div",{className:"studio-container bench",hidden:ie!=="Quick Connect",children:u.jsx(sg,{active:ie==="Quick Connect"})}),u.jsxs("div",{className:"studio-container",hidden:ie!=="Proof",children:[u.jsxs("div",{className:"proof-tools",children:[u.jsx("span",{className:"bench-kicker",children:"Pinned Measured Proof · 2026-12-16"}),u.jsx("nav",{className:"flow-tabs","aria-label":"BNB Chain private flows",children:ug.map(X=>u.jsx("button",{type:"button","aria-pressed":M===X.key,className:M===X.key?"flow-tab flow-tab-active":"flow-tab",onClick:()=>N(X.key),children:X.label},X.key))}),u.jsx("button",{type:"button",className:"btn-primary",onClick:()=>void me(),disabled:T,children:u.jsx("span",{children:T?"Simulating":"Simulate Leak"})})]}),u.jsxs("section",{className:"hero-header","aria-label":"Live mainnet proof overview",children:[u.jsx("h1",{className:"hero-title",children:"Zero-Leak BNB Chain RPC over Nym Mixnet"}),u.jsxs("div",{className:"metric-strip tabular","aria-label":Xe,children:[u.jsxs("div",{className:"metric-strip-item",children:[u.jsxs("strong",{className:"metric-strip-value",children:[ce.completedRuns," / ",ce.totalTargetRuns]}),u.jsx("span",{className:"metric-strip-label",children:"Live Mainnet Runs"})]}),u.jsxs("div",{className:"metric-strip-item",children:[u.jsx("strong",{className:"metric-strip-value",children:ce.totalRpcCalls}),u.jsx("span",{className:"metric-strip-label",children:"RPC Calls"})]}),u.jsxs("div",{className:"metric-strip-item",children:[u.jsx("strong",{className:"metric-strip-value",children:ce.unexpectedSockets.length}),u.jsx("span",{className:"metric-strip-label",children:"Unexpected Sockets"})]}),u.jsxs("div",{className:"metric-strip-item",children:[u.jsx("strong",{className:"metric-strip-value",children:fn(ce.maxNodeDecisionMs,3)}),u.jsx("span",{className:"metric-strip-label",children:"Leak Block"})]})]})]}),u.jsx("section",{className:"topology-section","aria-label":"5-hop Nym Sphinx mixnet routing topology",children:u.jsx(xv,{proof:_e,activeFlow:M,leakFlashKey:J,lastReceipt:oe,totalBlockedCount:Ne,ssotValid:le.ok,shaStatus:P.status})}),u.jsxs("section",{className:"telemetry-grid","aria-label":"Flow latencies and live browser egress guard",children:[u.jsx("div",{className:"telemetry-card",children:u.jsxs("div",{className:"latency-rows",children:[tt.map(X=>{const ae=M===X.key,we=X.p50Ms&&X.p50Ms>0?Math.min(1,Math.max(.06,X.p50Ms/et)):0;return u.jsxs("button",{type:"button",className:ae?"latency-row latency-row-active":"latency-row",onClick:()=>N(X.key),"aria-pressed":ae,children:[u.jsxs("div",{className:"latency-row-head",children:[u.jsx("span",{className:"latency-row-name",children:X.label}),u.jsx("span",{className:"latency-row-stat tabular",children:X.p50Ms!==null?`${Vm(X.p50Ms,2)} p50`:"No run"})]}),u.jsx("div",{className:"latency-bar-track","aria-hidden":"true",children:u.jsx("div",{className:"latency-bar-fill",style:{transform:`scaleX(${we})`}})})]},X.key)}),u.jsxs("div",{className:"ip-delta-row",children:[u.jsxs("div",{className:"latency-row-head",children:[u.jsx("span",{className:"latency-row-name",children:"Clearnet vs Nym IP"}),u.jsx("span",{className:ye&&ce.ipDifferent?"ip-status-ok":P.status==="checking"?"ip-status-muted":"ip-status-warn",children:G})]}),u.jsxs("div",{className:"ip-hash-line tabular",children:[u.jsx("code",{children:Et}),u.jsx("span",{className:"ip-hash-sep",children:"vs"}),u.jsx("code",{children:kn})]})]})]})}),u.jsxs("div",{className:"telemetry-card guard-card",children:[u.jsxs("div",{className:"guard-card-head",children:[u.jsx("h2",{className:"guard-card-title",children:"Browser Egress Guard"}),u.jsx("button",{type:"button",className:"btn-secondary guard-probe-btn",onClick:()=>void be(),disabled:fe,children:u.jsx("span",{children:fe?"Running Guard Check":"Run Guard Check"})})]}),u.jsx("ul",{className:"guard-probe-list","aria-label":"Browser egress API guard states",children:Fl.map(X=>{const ae=ig(Ce.apiStates[X]);return u.jsxs("li",{className:"guard-probe-row",children:[u.jsx("code",{className:"guard-api-name",children:X}),u.jsx("span",{className:`guard-api-status guard-api-status-${ae.tone}`,children:ae.label})]},X)})}),he&&u.jsx("p",{className:`probe-status probe-status-${he.tone}`,role:"status",children:he.summary})]})]}),u.jsx(Zv,{proof:_e,activeFlow:M,selectedRun:D,onSelectRun:z,onTestBypassHost:I,onResetCustom:se,onOpenReport:()=>U(!0),sha256Hex:P.digest,shaStatus:P.status,hardenedShaStatus:C.status,localReviewShaStatus:q.status,ssotValid:le.ok,browserReceiptCount:te.length,totalSessionBlocks:je})]})]}),u.jsx("footer",{className:"studio-footer",hidden:ie!=="Proof",children:u.jsx("div",{className:"studio-footer-inner",children:u.jsxs("p",{className:"studio-footer-copy",children:["2026-12-16 live Nym mainnet capture (",Ft,") + live browser egress guard. No live browser Nym tunnel; ",At]})})}),u.jsx(Kv,{open:b,onClose:()=>U(!1),proof:_e,rawProofJson:Y,rawHardenedJson:h,browserReceipts:te,sha256Hex:P.digest,shaStatus:P.status,hardenedShaVerification:C,localReviewShaVerification:q,ssotValid:le.ok,totalSessionBlocks:je,matrixStatus:Je,lastTargetReport:W})]})}Fy.createRoot(document.getElementById("root")).render(u.jsx(F.StrictMode,{children:u.jsx(cg,{})}));
