(function(){const d=document.createElement("link").relList;if(d&&d.supports&&d.supports("modulepreload"))return;for(const E of document.querySelectorAll('link[rel="modulepreload"]'))o(E);new MutationObserver(E=>{for(const w of E)if(w.type==="childList")for(const R of w.addedNodes)R.tagName==="LINK"&&R.rel==="modulepreload"&&o(R)}).observe(document,{childList:!0,subtree:!0});function h(E){const w={};return E.integrity&&(w.integrity=E.integrity),E.referrerPolicy&&(w.referrerPolicy=E.referrerPolicy),E.crossOrigin==="use-credentials"?w.credentials="include":E.crossOrigin==="anonymous"?w.credentials="omit":w.credentials="same-origin",w}function o(E){if(E.ep)return;E.ep=!0;const w=h(E);fetch(E.href,w)}})();var eo={exports:{}},zu={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fm;function Cv(){if(Fm)return zu;Fm=1;var i=Symbol.for("react.transitional.element"),d=Symbol.for("react.fragment");function h(o,E,w){var R=null;if(w!==void 0&&(R=""+w),E.key!==void 0&&(R=""+E.key),"key"in E){w={};for(var D in E)D!=="key"&&(w[D]=E[D])}else w=E;return E=w.ref,{$$typeof:i,type:o,key:R,ref:E!==void 0?E:null,props:w}}return zu.Fragment=d,zu.jsx=h,zu.jsxs=h,zu}var Wm;function Bv(){return Wm||(Wm=1,eo.exports=Cv()),eo.exports}var c=Bv(),to={exports:{}},Se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pm;function Ov(){if(Pm)return Se;Pm=1;var i=Symbol.for("react.transitional.element"),d=Symbol.for("react.portal"),h=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),E=Symbol.for("react.profiler"),w=Symbol.for("react.consumer"),R=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),A=Symbol.for("react.suspense"),X=Symbol.for("react.memo"),U=Symbol.for("react.lazy"),y=Symbol.for("react.activity"),Y=Symbol.for("react.view_transition"),fe=Symbol.iterator;function re(f){return f===null||typeof f!="object"?null:(f=fe&&f[fe]||f["@@iterator"],typeof f=="function"?f:null)}var ie={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ce=Object.assign,Te={};function Ce(f,B,V){this.props=f,this.context=B,this.refs=Te,this.updater=V||ie}Ce.prototype.isReactComponent={},Ce.prototype.setState=function(f,B){if(typeof f!="object"&&typeof f!="function"&&f!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,f,B,"setState")},Ce.prototype.forceUpdate=function(f){this.updater.enqueueForceUpdate(this,f,"forceUpdate")};function F(){}F.prototype=Ce.prototype;function L(f,B,V){this.props=f,this.context=B,this.refs=Te,this.updater=V||ie}var M=L.prototype=new F;M.constructor=L,ce(M,Ce.prototype),M.isPureReactComponent=!0;var Q=Array.isArray;function k(){}var z={H:null,A:null,T:null,S:null},de=Object.prototype.hasOwnProperty;function be(f,B,V){var $=V.ref;return{$$typeof:i,type:f,key:B,ref:$!==void 0?$:null,props:V}}function me(f,B){return be(f.type,B,f.props)}function Ne(f){return typeof f=="object"&&f!==null&&f.$$typeof===i}function Je(f){var B={"=":"=0",":":"=2"};return"$"+f.replace(/[=:]/g,function(V){return B[V]})}var Be=/\/+/g;function W(f,B){return typeof f=="object"&&f!==null&&f.key!=null?Je(""+f.key):B.toString(36)}function T(f){switch(f.status){case"fulfilled":return f.value;case"rejected":throw f.reason;default:switch(typeof f.status=="string"?f.then(k,k):(f.status="pending",f.then(function(B){f.status==="pending"&&(f.status="fulfilled",f.value=B)},function(B){f.status==="pending"&&(f.status="rejected",f.reason=B)})),f.status){case"fulfilled":return f.value;case"rejected":throw f.reason}}throw f}function C(f,B,V,$,oe){var ye=typeof f;(ye==="undefined"||ye==="boolean")&&(f=null);var he=!1;if(f===null)he=!0;else switch(ye){case"bigint":case"string":case"number":he=!0;break;case"object":switch(f.$$typeof){case i:case d:he=!0;break;case U:return he=f._init,C(he(f._payload),B,V,$,oe)}}if(he)return oe=oe(f),he=$===""?"."+W(f,0):$,Q(oe)?(V="",he!=null&&(V=he.replace(Be,"$&/")+"/"),C(oe,B,V,"",function(ve){return ve})):oe!=null&&(Ne(oe)&&(oe=me(oe,V+(oe.key==null||f&&f.key===oe.key?"":(""+oe.key).replace(Be,"$&/")+"/")+he)),B.push(oe)),1;he=0;var K=$===""?".":$+":";if(Q(f))for(var J=0;J<f.length;J++)$=f[J],ye=K+W($,J),he+=C($,B,V,ye,oe);else if(J=re(f),typeof J=="function")for(f=J.call(f),J=0;!($=f.next()).done;)$=$.value,ye=K+W($,J++),he+=C($,B,V,ye,oe);else if(ye==="object"){if(typeof f.then=="function")return C(T(f),B,V,$,oe);throw B=String(f),Error("Objects are not valid as a React child (found: "+(B==="[object Object]"?"object with keys {"+Object.keys(f).join(", ")+"}":B)+"). If you meant to render a collection of children, use an array instead.")}return he}function H(f,B,V){if(f==null)return f;var $=[],oe=0;return C(f,$,"","",function(ye){return B.call(V,ye,oe++)}),$}function ae(f){if(f._status===-1){var B=f._result,V=B();V.then(function($){(f._status===0||f._status===-1)&&(f._status=1,f._result=$,V.status===void 0&&(V.status="fulfilled",V.value=$))},function($){(f._status===0||f._status===-1)&&(f._status=2,f._result=$,V.status===void 0&&(V.status="rejected",V.reason=$))}),f._status===-1&&(f._status=0,f._result=V)}if(f._status===1)return f._result.default;throw f._result}var le=typeof reportError=="function"?reportError:function(f){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var B=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof f=="object"&&f!==null&&typeof f.message=="string"?String(f.message):String(f),error:f});if(!window.dispatchEvent(B))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",f);return}console.error(f)};function We(f){var B=z.T,V={};V.types=B!==null?B.types:null,z.T=V;try{var $=f(),oe=z.S;oe!==null&&oe(V,$),typeof $=="object"&&$!==null&&typeof $.then=="function"&&$.then(k,le)}catch(ye){le(ye)}finally{B!==null&&V.types!==null&&(B.types=V.types),z.T=B}}function q(f){var B=z.T;if(B!==null){var V=B.types;V===null?B.types=[f]:V.indexOf(f)===-1&&V.push(f)}else We(q.bind(null,f))}var _={map:H,forEach:function(f,B,V){H(f,function(){B.apply(this,arguments)},V)},count:function(f){var B=0;return H(f,function(){B++}),B},toArray:function(f){return H(f,function(B){return B})||[]},only:function(f){if(!Ne(f))throw Error("React.Children.only expected to receive a single React element child.");return f}};return Se.Activity=y,Se.Children=_,Se.Component=Ce,Se.Fragment=h,Se.Profiler=E,Se.PureComponent=L,Se.StrictMode=o,Se.Suspense=A,Se.ViewTransition=Y,Se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,Se.__COMPILER_RUNTIME={__proto__:null,c:function(f){return z.H.useMemoCache(f)}},Se.addTransitionType=q,Se.cache=function(f){return function(){return f.apply(null,arguments)}},Se.cacheSignal=function(){return null},Se.cloneElement=function(f,B,V){if(f==null)throw Error("The argument must be a React element, but you passed "+f+".");var $=ce({},f.props),oe=f.key;if(B!=null)for(ye in B.key!==void 0&&(oe=""+B.key),B)!de.call(B,ye)||ye==="key"||ye==="__self"||ye==="__source"||ye==="ref"&&B.ref===void 0||($[ye]=B[ye]);var ye=arguments.length-2;if(ye===1)$.children=V;else if(1<ye){for(var he=Array(ye),K=0;K<ye;K++)he[K]=arguments[K+2];$.children=he}return be(f.type,oe,$)},Se.createContext=function(f){return f={$$typeof:R,_currentValue:f,_currentValue2:f,_threadCount:0,Provider:null,Consumer:null},f.Provider=f,f.Consumer={$$typeof:w,_context:f},f},Se.createElement=function(f,B,V){var $,oe={},ye=null;if(B!=null)for($ in B.key!==void 0&&(ye=""+B.key),B)de.call(B,$)&&$!=="key"&&$!=="__self"&&$!=="__source"&&(oe[$]=B[$]);var he=arguments.length-2;if(he===1)oe.children=V;else if(1<he){for(var K=Array(he),J=0;J<he;J++)K[J]=arguments[J+2];oe.children=K}if(f&&f.defaultProps)for($ in he=f.defaultProps,he)oe[$]===void 0&&(oe[$]=he[$]);return be(f,ye,oe)},Se.createRef=function(){return{current:null}},Se.forwardRef=function(f){return{$$typeof:D,render:f}},Se.isValidElement=Ne,Se.lazy=function(f){return{$$typeof:U,_payload:{_status:-1,_result:f},_init:ae}},Se.memo=function(f,B){return{$$typeof:X,type:f,compare:B===void 0?null:B}},Se.startTransition=We,Se.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},Se.use=function(f){return z.H.use(f)},Se.useActionState=function(f,B,V){return z.H.useActionState(f,B,V)},Se.useCallback=function(f,B){return z.H.useCallback(f,B)},Se.useContext=function(f){return z.H.useContext(f)},Se.useDebugValue=function(){},Se.useDeferredValue=function(f,B){return z.H.useDeferredValue(f,B)},Se.useEffect=function(f,B){return z.H.useEffect(f,B)},Se.useEffectEvent=function(f){return z.H.useEffectEvent(f)},Se.useId=function(){return z.H.useId()},Se.useImperativeHandle=function(f,B,V){return z.H.useImperativeHandle(f,B,V)},Se.useInsertionEffect=function(f,B){return z.H.useInsertionEffect(f,B)},Se.useLayoutEffect=function(f,B){return z.H.useLayoutEffect(f,B)},Se.useMemo=function(f,B){return z.H.useMemo(f,B)},Se.useOptimistic=function(f,B){return z.H.useOptimistic(f,B)},Se.useReducer=function(f,B,V){return z.H.useReducer(f,B,V)},Se.useRef=function(f){return z.H.useRef(f)},Se.useState=function(f){return z.H.useState(f)},Se.useSyncExternalStore=function(f,B,V){return z.H.useSyncExternalStore(f,B,V)},Se.useTransition=function(){return z.H.useTransition()},Se.version="19.3.1",Se}var eh;function No(){return eh||(eh=1,to.exports=Ov()),to.exports}var ne=No(),no={exports:{}},Du={},lo={exports:{}},ao={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var th;function jv(){return th||(th=1,(function(i){function d(T,C){var H=T.length;T.push(C);e:for(;0<H;){var ae=H-1>>>1,le=T[ae];if(0<E(le,C))T[ae]=C,T[H]=le,H=ae;else break e}}function h(T){return T.length===0?null:T[0]}function o(T){if(T.length===0)return null;var C=T[0],H=T.pop();if(H!==C){T[0]=H;e:for(var ae=0,le=T.length,We=le>>>1;ae<We;){var q=2*(ae+1)-1,_=T[q],f=q+1,B=T[f];if(0>E(_,H))f<le&&0>E(B,_)?(T[ae]=B,T[f]=H,ae=f):(T[ae]=_,T[q]=H,ae=q);else if(f<le&&0>E(B,H))T[ae]=B,T[f]=H,ae=f;else break e}}return C}function E(T,C){var H=T.sortIndex-C.sortIndex;return H!==0?H:T.id-C.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var w=performance;i.unstable_now=function(){return w.now()}}else{var R=Date,D=R.now();i.unstable_now=function(){return R.now()-D}}var A=[],X=[],U=1,y=null,Y=3,fe=!1,re=!1,ie=!1,ce=!1,Te=typeof setTimeout=="function"?setTimeout:null,Ce=typeof clearTimeout=="function"?clearTimeout:null,F=typeof setImmediate<"u"?setImmediate:null;function L(T){for(var C=h(X);C!==null;){if(C.callback===null)o(X);else if(C.startTime<=T)o(X),C.sortIndex=C.expirationTime,d(A,C);else break;C=h(X)}}function M(T){if(ie=!1,L(T),!re)if(h(A)!==null)re=!0,Q||(Q=!0,Ne());else{var C=h(X);C!==null&&W(M,C.startTime-T)}}var Q=!1,k=-1,z=5,de=-1;function be(){return ce?!0:!(i.unstable_now()-de<z)}function me(){if(ce=!1,Q){var T=i.unstable_now();de=T;var C=!0;try{e:{re=!1,ie&&(ie=!1,Ce(k),k=-1),fe=!0;var H=Y;try{t:{for(L(T),y=h(A);y!==null&&!(y.expirationTime>T&&be());){var ae=y.callback;if(typeof ae=="function"){y.callback=null,Y=y.priorityLevel;var le=ae(y.expirationTime<=T);if(T=i.unstable_now(),typeof le=="function"){y.callback=le,L(T),C=!0;break t}y===h(A)&&o(A),L(T)}else o(A);y=h(A)}if(y!==null)C=!0;else{var We=h(X);We!==null&&W(M,We.startTime-T),C=!1}}break e}finally{y=null,Y=H,fe=!1}C=void 0}}finally{C?Ne():Q=!1}}}var Ne;if(typeof F=="function")Ne=function(){F(me)};else if(typeof MessageChannel<"u"){var Je=new MessageChannel,Be=Je.port2;Je.port1.onmessage=me,Ne=function(){Be.postMessage(null)}}else Ne=function(){Te(me,0)};function W(T,C){k=Te(function(){T(i.unstable_now())},C)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(T){T.callback=null},i.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<T?Math.floor(1e3/T):5},i.unstable_getCurrentPriorityLevel=function(){return Y},i.unstable_next=function(T){switch(Y){case 1:case 2:case 3:var C=3;break;default:C=Y}var H=Y;Y=C;try{return T()}finally{Y=H}},i.unstable_requestPaint=function(){ce=!0},i.unstable_runWithPriority=function(T,C){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var H=Y;Y=T;try{return C()}finally{Y=H}},i.unstable_scheduleCallback=function(T,C,H){var ae=i.unstable_now();switch(typeof H=="object"&&H!==null?(H=H.delay,H=typeof H=="number"&&0<H?ae+H:ae):H=ae,T){case 1:var le=-1;break;case 2:le=250;break;case 5:le=1073741823;break;case 4:le=1e4;break;default:le=5e3}return le=H+le,T={id:U++,callback:C,priorityLevel:T,startTime:H,expirationTime:le,sortIndex:-1},H>ae?(T.sortIndex=H,d(X,T),h(A)===null&&T===h(X)&&(ie?(Ce(k),k=-1):ie=!0,W(M,H-ae))):(T.sortIndex=le,d(A,T),re||fe||(re=!0,Q||(Q=!0,Ne()))),T},i.unstable_shouldYield=be,i.unstable_wrapCallback=function(T){var C=Y;return function(){var H=Y;Y=C;try{return T.apply(this,arguments)}finally{Y=H}}}})(ao)),ao}var nh;function Rv(){return nh||(nh=1,lo.exports=jv()),lo.exports}var uo={exports:{}},wt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lh;function kv(){if(lh)return wt;lh=1;var i=No();function d(U){var y="https://react.dev/errors/"+U;if(1<arguments.length){y+="?args[]="+encodeURIComponent(arguments[1]);for(var Y=2;Y<arguments.length;Y++)y+="&args[]="+encodeURIComponent(arguments[Y])}return"Minified React error #"+U+"; visit "+y+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(){}var o={d:{f:h,r:function(){throw Error(d(522))},D:h,C:h,L:h,m:h,X:h,S:h,M:h},p:0,findDOMNode:null},E=Symbol.for("react.portal"),w=Symbol.for("react.recoverable"),R=Symbol.for("react.optimistic_key");function D(U,y,Y){var fe=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:E,key:fe==null?null:fe===R?R:""+fe,children:U,containerInfo:y,implementation:Y}}var A=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function X(U,y){if(U==="font")return"";if(typeof y=="string")return y==="use-credentials"?y:""}return wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,wt.browser=function(U){return{$$typeof:w,_reason:U}},wt.createPortal=function(U,y){var Y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!y||y.nodeType!==1&&y.nodeType!==9&&y.nodeType!==11)throw Error(d(299));return D(U,y,null,Y)},wt.flushSync=function(U){var y=A.T,Y=o.p;try{if(A.T=null,o.p=2,U)return U()}finally{A.T=y,o.p=Y,o.d.f()}},wt.preconnect=function(U,y){typeof U=="string"&&(y?(y=y.crossOrigin,y=typeof y=="string"?y==="use-credentials"?y:"":void 0):y=null,o.d.C(U,y))},wt.prefetchDNS=function(U){typeof U=="string"&&o.d.D(U)},wt.preinit=function(U,y){if(typeof U=="string"&&y&&typeof y.as=="string"){var Y=y.as,fe=X(Y,y.crossOrigin),re=typeof y.integrity=="string"?y.integrity:void 0,ie=typeof y.fetchPriority=="string"?y.fetchPriority:void 0;Y==="style"?o.d.S(U,typeof y.precedence=="string"?y.precedence:void 0,{crossOrigin:fe,integrity:re,fetchPriority:ie}):Y==="script"&&o.d.X(U,{crossOrigin:fe,integrity:re,fetchPriority:ie,nonce:typeof y.nonce=="string"?y.nonce:void 0})}},wt.preinitModule=function(U,y){if(typeof U=="string")if(typeof y=="object"&&y!==null){if(y.as==null||y.as==="script"){var Y=X(y.as,y.crossOrigin);o.d.M(U,{crossOrigin:Y,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0})}}else y==null&&o.d.M(U)},wt.preload=function(U,y){if(typeof U=="string"&&typeof y=="object"&&y!==null&&typeof y.as=="string"){var Y=y.as,fe=X(Y,y.crossOrigin);o.d.L(U,Y,{crossOrigin:fe,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,type:typeof y.type=="string"?y.type:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0,referrerPolicy:typeof y.referrerPolicy=="string"?y.referrerPolicy:void 0,imageSrcSet:typeof y.imageSrcSet=="string"?y.imageSrcSet:void 0,imageSizes:typeof y.imageSizes=="string"?y.imageSizes:void 0,media:typeof y.media=="string"?y.media:void 0})}},wt.preloadModule=function(U,y){if(typeof U=="string")if(y){var Y=X(y.as,y.crossOrigin);o.d.m(U,{as:typeof y.as=="string"&&y.as!=="script"?y.as:void 0,crossOrigin:Y,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0})}else o.d.m(U)},wt.requestFormReset=function(U){o.d.r(U)},wt.unstable_batchedUpdates=function(U,y){return U(y)},wt.useFormState=function(U,y,Y){return A.H.useFormState(U,y,Y)},wt.useFormStatus=function(){return A.H.useHostTransitionStatus()},wt.version="19.3.1",wt}var ah;function zv(){if(ah)return uo.exports;ah=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(d){console.error(d)}}return i(),uo.exports=kv(),uo.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uh;function Dv(){if(uh)return Du;uh=1;var i=Rv(),d=No(),h=zv();function o(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function E(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function w(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function R(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function D(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function A(e){if(w(e)!==e)throw Error(o(188))}function X(e){var t=e.alternate;if(!t){if(t=w(e),t===null)throw Error(o(188));return t!==e?null:e}for(var n=e,l=t;;){var a=n.return;if(a===null)break;var u=a.alternate;if(u===null){if(l=a.return,l!==null){n=l;continue}break}if(a.child===u.child){for(u=a.child;u;){if(u===n)return A(a),e;if(u===l)return A(a),t;u=u.sibling}throw Error(o(188))}if(n.return!==l.return)n=a,l=u;else{for(var s=!1,r=a.child;r;){if(r===n){s=!0,n=a,l=u;break}if(r===l){s=!0,l=a,n=u;break}r=r.sibling}if(!s){for(r=u.child;r;){if(r===n){s=!0,n=u,l=a;break}if(r===l){s=!0,l=u,n=a;break}r=r.sibling}if(!s)throw Error(o(189))}}if(n.alternate!==l)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:t}function U(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=U(e),t!==null)return t;e=e.sibling}return null}function y(e,t,n,l,a,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,l,a,u)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&y(e.child,t,n,l,a,u))return!0;e=e.sibling}return!1}function Y(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function fe(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function re(e){var t=[null,null],n=Y(e);return n===null||ie(t,e,n.child,{foundSelf:!1}),t}function ie(e,t,n,l){for(;n!==null;){if(n===t)l.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(l.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&ie(e,t,n.child,l))return!0;n=n.sibling}return!1}function ce(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(o(559))}}var Te=null,Ce=null;function F(e,t,n){return e===n?!0:e===t?(Te=e,!0):!1}function L(e,t,n){return e===n?(Ce=e,!1):e===t?(Ce!==null&&(Te=e),!0):!1}function M(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Q(e,t,n){for(var l=0,a=e;a;a=n(a))l++;a=0;for(var u=t;u;u=n(u))a++;for(;0<l-a;)e=n(e),l--;for(;0<a-l;)t=n(t),a--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var k=Object.assign,z=Symbol.for("react.element"),de=Symbol.for("react.transitional.element"),be=Symbol.for("react.portal"),me=Symbol.for("react.fragment"),Ne=Symbol.for("react.strict_mode"),Je=Symbol.for("react.profiler"),Be=Symbol.for("react.consumer"),W=Symbol.for("react.context"),T=Symbol.for("react.forward_ref"),C=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),ae=Symbol.for("react.memo"),le=Symbol.for("react.lazy"),We=Symbol.for("react.activity"),q=Symbol.for("react.legacy_hidden"),_=Symbol.for("react.memo_cache_sentinel"),f=Symbol.for("react.view_transition"),B=Symbol.for("react.recoverable"),V=Symbol.iterator;function $(e){return e===null||typeof e!="object"?null:(e=V&&e[V]||e["@@iterator"],typeof e=="function"?e:null)}var oe=Symbol.for("react.client.reference");function ye(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===oe?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case me:return"Fragment";case Je:return"Profiler";case Ne:return"StrictMode";case C:return"Suspense";case H:return"SuspenseList";case We:return"Activity";case f:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case be:return"Portal";case W:return e.displayName||"Context";case Be:return(e._context.displayName||"Context")+".Consumer";case T:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ae:return t=e.displayName||null,t!==null?t:ye(e.type)||"Memo";case le:t=e._payload,e=e._init;try{return ye(e(t))}catch{}}return null}var he=Array.isArray,K=d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J=h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve={pending:!1,data:null,method:null,action:null},$e=[],ue=-1;function xe(e){return{current:e}}function Ae(e){0>ue||(e.current=$e[ue],$e[ue]=null,ue--)}function ge(e,t){ue++,$e[ue]=e.current,e.current=t}var et=xe(null),tt=xe(null),At=xe(null),Bn=xe(null);function G(e,t){switch(ge(At,t),ge(tt,e),ge(et,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?sm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=sm(t),e=im(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ae(et),ge(et,e)}function Xe(){Ae(et),Ae(tt),Ae(At)}function I(e){var t=e.memoizedState;t!==null&&(Ua._currentValue=t.memoizedState,ge(Bn,e)),t=et.current;var n=im(t,e.type);t!==n&&(ge(tt,e),ge(et,n))}function ee(e){tt.current===e&&(Ae(et),Ae(tt)),Bn.current===e&&(Ae(Bn),Ua._currentValue=ve)}var _e,De;function ut(e){if(_e===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);_e=t&&t[1]||"",De=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+_e+e+De}var Kn=!1;function On(e,t){if(!e||Kn)return"";Kn=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var j=function(){throw Error()};if(Object.defineProperty(j.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(j,[])}catch(Z){var v=Z}Reflect.construct(e,[],j)}else{try{j.call()}catch(Z){v=Z}j=!1;try{var N=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),j=!0,new e}finally{j&&(N!==void 0?Object.defineProperty(e.prototype,"props",N):delete e.prototype.props)}}}else{try{throw Error()}catch(Z){v=Z}(j=e())&&typeof j.catch=="function"&&j.catch(function(){})}}catch(Z){if(Z&&v&&typeof Z.stack=="string")return[Z.stack,v.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=l.DetermineComponentFrameRoot(),s=u[0],r=u[1];if(s&&r){var m=s.split(`
`),g=r.split(`
`);for(a=l=0;l<m.length&&!m[l].includes("DetermineComponentFrameRoot");)l++;for(;a<g.length&&!g[a].includes("DetermineComponentFrameRoot");)a++;if(l===m.length||a===g.length)for(l=m.length-1,a=g.length-1;1<=l&&0<=a&&m[l]!==g[a];)a--;for(;1<=l&&0<=a;l--,a--)if(m[l]!==g[a]){if(l!==1||a!==1)do if(l--,a--,0>a||m[l]!==g[a]){var x=`
`+m[l].replace(" at new "," at ");return e.displayName&&x.includes("<anonymous>")&&(x=x.replace("<anonymous>",e.displayName)),x}while(1<=l&&0<=a);break}}}finally{Kn=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ut(n):""}function $u(e,t){switch(e.tag){case 26:case 27:case 5:return ut(e.type);case 16:return ut("Lazy");case 13:return e.child!==t&&t!==null?ut("Suspense Fallback"):ut("Suspense");case 19:return ut("SuspenseList");case 0:case 15:return On(e.type,!1);case 11:return On(e.type.render,!1);case 1:return On(e.type,!0);case 31:return ut("Activity");case 30:return ut("ViewTransition");default:return""}}function on(e){try{var t="",n=null;do t+=$u(e,n),n=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var wi=Object.prototype.hasOwnProperty,Ei=i.unstable_scheduleCallback,Ai=i.unstable_cancelCallback,kh=i.unstable_shouldYield,zh=i.unstable_requestPaint,Ut=i.unstable_now,Dh=i.unstable_getCurrentPriorityLevel,To=i.unstable_ImmediatePriority,Co=i.unstable_UserBlockingPriority,Xu=i.unstable_NormalPriority,Hh=i.unstable_LowPriority,Bo=i.unstable_IdlePriority,Uh=i.log,qh=i.unstable_setDisableYieldValue,Ya=null,qt=null;function In(e){if(typeof Uh=="function"&&qh(e),qt&&typeof qt.setStrictMode=="function")try{qt.setStrictMode(Ya,e)}catch{}}var Lt=Math.clz32?Math.clz32:Yh,Lh=Math.log,Vh=Math.LN2;function Yh(e){return e>>>=0,e===0?32:31-(Lh(e)/Vh|0)|0}var Qu=256,Zu=262144,Ju=4194304;function El(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ku(e,t,n){var l=e.pendingLanes;if(l===0)return 0;var a=0,u=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var r=l&134217727;return r!==0?(l=r&~u,l!==0?a=El(l):(s&=r,s!==0?a=El(s):n||(n=r&~e,n!==0&&(a=El(n))))):(r=l&~u,r!==0?a=El(r):s!==0?a=El(s):n||(n=l&~e,n!==0&&(a=El(n)))),a===0?0:t!==0&&t!==a&&(t&u)===0&&(u=a&-a,n=t&-t,u>=n||u===32&&(n&4194048)!==0)?t:a}function Ga(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Oo(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-Lt(n),a=1<<l;t|=e[l],n&=~a}return t}function Gh(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function jo(){var e=Ju;return Ju<<=1,(Ju&62914560)===0&&(Ju=4194304),e}function Mi(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function $a(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function $h(e,t,n,l,a,u){var s=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var r=e.entanglements,m=e.expirationTimes,g=e.hiddenUpdates;for(n=s&~n;0<n;){var x=31-Lt(n),j=1<<x;r[x]=0,m[x]=-1;var v=g[x];if(v!==null)for(g[x]=null,x=0;x<v.length;x++){var N=v[x];N!==null&&(N.lane&=-536870913)}n&=~j}l!==0&&Ro(e,l,0),u!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=u&~(s&~t))}function Ro(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-Lt(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|n&261930}function ko(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var l=31-Lt(n),a=1<<l;a&t|e[l]&t&&(e[l]|=t),n&=~a}}function zo(e,t){var n=t&-t;return n=(n&42)!==0?1:Ti(n),(n&(e.suspendedLanes|t))!==0?0:n}function Ti(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ci(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Do(){var e=J.p;return e!==0?e:(e=window.event,e===void 0?32:$m(e.type))}function Ho(e,t){var n=J.p;try{return J.p=e,t()}finally{J.p=n}}var jn=Math.random().toString(36).slice(2),bt="__reactFiber$"+jn,Ot="__reactProps$"+jn,Wl="__reactContainer$"+jn,Uo="__reactEvents$"+jn,Xh="__reactListeners$"+jn,Qh="__reactHandles$"+jn,qo="__reactResources$"+jn,Xa="__reactMarker$"+jn,Iu="__reactLoad$"+jn;function Fu(e){delete e[bt],delete e[Ot],delete e[Xh],delete e[Qh]}function Al(e){var t;if(t=e[bt])return t;for(var n=e.parentNode;n;){if(t=n[Wl]||n[bt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=wm(e);e!==null;){if(n=e[bt])return n;e=wm(e)}return t}e=n,n=e.parentNode}return null}function Pl(e){if(e=e[bt]||e[Wl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Qa(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(o(33))}function ea(e){var t=e[qo];return t||(t=e[qo]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ht(e){e[Xa]=!0}function Lo(e){e[Iu]=void 0}var Vo=new Set,Yo={};function Ml(e,t){ta(e,t),ta(e+"Capture",t)}function ta(e,t){for(Yo[e]=t,e=0;e<t.length;e++)Vo.add(t[e])}var Zh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Go={},$o={};function Jh(e){return wi.call($o,e)?!0:wi.call(Go,e)?!1:Zh.test(e)?$o[e]=!0:(Go[e]=!0,!1)}var He=!1;function Xo(){var e=He;return He=!1,e}function Wu(e,t,n){if(Jh(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Pu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Rn(e,t,n,l){if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,l)}}function Vt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Qo(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Kh(e,t,n){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var a=l.get,u=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(s){n=""+s,u.call(this,s)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Bi(e){if(!e._valueTracker){var t=Qo(e)?"checked":"value";e._valueTracker=Kh(e,t,""+e[t])}}function Zo(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),l="";return e&&(l=Qo(e)?e.checked?"true":"false":e.value),e=l,e!==n?(t.setValue(e),!0):!1}var Ih=/[\n"\\]/g;function It(e){return e.replace(Ih,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Oi(e,t,n,l,a,u,s,r){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Vt(t)):e.value!==""+Vt(t)&&(e.value=""+Vt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?s==="number"&&e.value==t?ji(e,Vt(e.value)):ji(e,Vt(t)):n!=null?ji(e,Vt(n)):l!=null&&e.removeAttribute("value"),a==null&&u!=null&&(e.defaultChecked=!!u),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.name=""+Vt(r):e.removeAttribute("name")}function Jo(e,t,n,l,a,u,s,r){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),t!=null||n!=null){if(!(u!=="submit"&&u!=="reset"||t!=null)){Bi(e);return}n=n!=null?""+Vt(n):"",t=t!=null?""+Vt(t):n,r||t===e.value||(e.value=t),e.defaultValue=t}l=l??a,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=r?e.checked:!!l,e.defaultChecked=!!l,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Bi(e)}function ji(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function na(e,t,n,l){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&l&&(e[n].defaultSelected=!0)}else{for(n=""+Vt(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,l&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function Ko(e,t,n){if(t!=null&&(t=""+Vt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Vt(n):""}function Io(e,t,n,l){if(t==null){if(l!=null){if(n!=null)throw Error(o(92));if(he(l)){if(1<l.length)throw Error(o(93));l=l[0]}n=l}n==null&&(n=""),t=n}n=Vt(t),e.defaultValue=n,l=e.textContent,l===n&&l!==""&&l!==null&&(e.value=l),Bi(e)}function la(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Fh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Fo(e,t,n){var l=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,n):typeof n!="number"||n===0||Fh.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Wo(e,t,n){if(t!=null&&typeof t!="object")throw Error(o(62));if(e=e.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",He=!0);for(var a in t)l=t[a],t.hasOwnProperty(a)&&n[a]!==l&&(Fo(e,a,l),He=!0)}else for(var u in t)t.hasOwnProperty(u)&&Fo(e,u,t[u])}function Ri(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Wh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ph=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function es(e){return Ph.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function bn(){}var ki=null;function zi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var aa=null,ua=null;function Po(e){var t=Pl(e);if(t&&(e=t.stateNode)){var n=e[Ot]||null;e:switch(e=t.stateNode,t.type){case"input":if(Oi(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+It(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var l=n[t];if(l!==e&&l.form===e.form){var a=l[Ot]||null;if(!a)throw Error(o(90));Oi(l,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)l=n[t],l.form===e.form&&Zo(l)}break e;case"textarea":Ko(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&na(e,!!n.multiple,t,!1)}}}var Di=!1;function ef(e,t,n){if(Di)return e(t,n);Di=!0;try{var l=e(t);return l}finally{if(Di=!1,(aa!==null||ua!==null)&&(ei(),aa&&(t=aa,e=ua,ua=aa=null,Po(t),e)))for(t=0;t<e.length;t++)Po(e[t])}}function Za(e,t){var n=e.stateNode;if(n===null)return null;var l=n[Ot]||null;if(l===null)return null;n=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(o(231,t,typeof n));return n}var kn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hi=!1;if(kn)try{var Ja={};Object.defineProperty(Ja,"passive",{get:function(){Hi=!0}}),window.addEventListener("test",Ja,Ja),window.removeEventListener("test",Ja,Ja)}catch{Hi=!1}var Fn=null,Ui=null,ts=null;function tf(){if(ts)return ts;var e,t=Ui,n=t.length,l,a="value"in Fn?Fn.value:Fn.textContent,u=a.length;for(e=0;e<n&&t[e]===a[e];e++);var s=n-e;for(l=1;l<=s&&t[n-l]===a[u-l];l++);return ts=a.slice(e,1<l?1-l:void 0)}function ns(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ls(){return!0}function nf(){return!1}function Mt(e){function t(n,l,a,u,s){this._reactName=n,this._targetInst=a,this.type=l,this.nativeEvent=u,this.target=s,this.currentTarget=null;for(var r in e)e.hasOwnProperty(r)&&(n=e[r],this[r]=n?n(u):u[r]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?ls:nf,this.isPropagationStopped=nf,this}return k(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ls)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ls)},persist:function(){},isPersistent:ls}),t}var Wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},as=Mt(Wn),Ka=k({},Wn,{view:0,detail:0}),ep=Mt(Ka),qi,Li,Ia,us=k({},Ka,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ia&&(Ia&&e.type==="mousemove"?(qi=e.screenX-Ia.screenX,Li=e.screenY-Ia.screenY):Li=qi=0,Ia=e),qi)},movementY:function(e){return"movementY"in e?e.movementY:Li}}),lf=Mt(us),tp=k({},us,{dataTransfer:0}),np=Mt(tp),lp=k({},Ka,{relatedTarget:0}),Vi=Mt(lp),ap=k({},Wn,{animationName:0,elapsedTime:0,pseudoElement:0}),up=Mt(ap),sp=k({},Wn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ip=Mt(sp),cp=k({},Wn,{data:0}),af=Mt(cp),rp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},op={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function dp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=fp[e])?!!t[e]:!1}function Yi(){return dp}var mp=k({},Ka,{key:function(e){if(e.key){var t=rp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ns(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?op[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yi,charCode:function(e){return e.type==="keypress"?ns(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ns(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),hp=Mt(mp),pp=k({},us,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),uf=Mt(pp),yp=k({},Wn,{submitter:0}),vp=Mt(yp),bp=k({},Ka,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yi}),gp=Mt(bp),Sp=k({},Wn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Np=Mt(Sp),xp=k({},us,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),_p=Mt(xp),wp=k({},Wn,{newState:0,oldState:0,source:0}),Ep=Mt(wp),Ap=[9,13,27,32],Gi=kn&&"CompositionEvent"in window,Fa=null;kn&&"documentMode"in document&&(Fa=document.documentMode);var Mp=kn&&"TextEvent"in window&&!Fa,sf=kn&&(!Gi||Fa&&8<Fa&&11>=Fa),cf=" ",rf=!1;function of(e,t){switch(e){case"keyup":return Ap.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ff(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var sa=!1;function Tp(e,t){switch(e){case"compositionend":return ff(t);case"keypress":return t.which!==32?null:(rf=!0,cf);case"textInput":return e=t.data,e===cf&&rf?null:e;default:return null}}function Cp(e,t){if(sa)return e==="compositionend"||!Gi&&of(e,t)?(e=tf(),ts=Ui=Fn=null,sa=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return sf&&t.locale!=="ko"?null:t.data;default:return null}}var Bp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function df(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Bp[e.type]:t==="textarea"}function mf(e,t,n,l){aa?ua?ua.push(l):ua=[l]:aa=l,t=si(t,"onChange"),0<t.length&&(n=new as("onChange","change",null,n,l),e.push({event:n,listeners:t}))}var Wa=null,Pa=null;function Op(e){em(e,0)}function ss(e){var t=Qa(e);if(Zo(t))return e}function hf(e,t){if(e==="change")return t}var pf=!1;if(kn){var $i;if(kn){var Xi="oninput"in document;if(!Xi){var yf=document.createElement("div");yf.setAttribute("oninput","return;"),Xi=typeof yf.oninput=="function"}$i=Xi}else $i=!1;pf=$i&&(!document.documentMode||9<document.documentMode)}function vf(){Wa&&(Wa.detachEvent("onpropertychange",bf),Pa=Wa=null)}function bf(e){if(e.propertyName==="value"&&ss(Pa)){var t=[];mf(t,Pa,e,zi(e)),ef(Op,t)}}function jp(e,t,n){e==="focusin"?(vf(),Wa=t,Pa=n,Wa.attachEvent("onpropertychange",bf)):e==="focusout"&&vf()}function Rp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ss(Pa)}function kp(e,t){if(e==="click")return ss(t)}function zp(e,t){if(e==="input"||e==="change")return ss(t)}function Dp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Yt=typeof Object.is=="function"?Object.is:Dp;function eu(e,t){if(Yt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),l=Object.keys(t);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var a=n[l];if(!wi.call(t,a)||!Yt(e[a],t[a]))return!1}return!0}function Qi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function gf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Sf(e,t){var n=gf(e);e=0;for(var l;n;){if(n.nodeType===3){if(l=e+n.textContent.length,e<=t&&l>=t)return{node:n,offset:t-e};e=l}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=gf(n)}}function Nf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Nf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function xf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Qi(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Qi(e.document)}return t}function Zi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Hp=kn&&"documentMode"in document&&11>=document.documentMode,ia=null,Ji=null,tu=null,Ki=!1;function _f(e,t,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ki||ia==null||ia!==Qi(l)||(l=ia,"selectionStart"in l&&Zi(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),tu&&eu(tu,l)||(tu=l,l=si(Ji,"onSelect"),0<l.length&&(t=new as("onSelect","select",null,t,n),e.push({event:t,listeners:l}),t.target=ia)))}function Tl(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ca={animationend:Tl("Animation","AnimationEnd"),animationiteration:Tl("Animation","AnimationIteration"),animationstart:Tl("Animation","AnimationStart"),transitionrun:Tl("Transition","TransitionRun"),transitionstart:Tl("Transition","TransitionStart"),transitioncancel:Tl("Transition","TransitionCancel"),transitionend:Tl("Transition","TransitionEnd")},Ii={},wf={};kn&&(wf=document.createElement("div").style,"AnimationEvent"in window||(delete ca.animationend.animation,delete ca.animationiteration.animation,delete ca.animationstart.animation),"TransitionEvent"in window||delete ca.transitionend.transition);function Cl(e){if(Ii[e])return Ii[e];if(!ca[e])return e;var t=ca[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in wf)return Ii[e]=t[n];return e}var Ef=Cl("animationend"),Af=Cl("animationiteration"),Mf=Cl("animationstart"),Up=Cl("transitionrun"),qp=Cl("transitionstart"),Lp=Cl("transitioncancel"),Tf=Cl("transitionend"),Cf=new Map,Fi="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Fi.push("scrollEnd");function fn(e,t){Cf.set(e,t),Ml(t,[e])}var Vp=0;function zn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=pn.identifierPrefix;var n=Vp++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Bf(e){if(e==null||typeof e=="string")return e;var t=null,n=Ta;if(n!==null)for(var l=0;l<n.length;l++){var a=e[n[l]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function Dn(e,t){return e=Bf(e),t=Bf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var is=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ft=[],ra=0,Wi=0;function cs(){for(var e=ra,t=Wi=ra=0;t<e;){var n=Ft[t];Ft[t++]=null;var l=Ft[t];Ft[t++]=null;var a=Ft[t];Ft[t++]=null;var u=Ft[t];if(Ft[t++]=null,l!==null&&a!==null){var s=l.pending;s===null?a.next=a:(a.next=s.next,s.next=a),l.pending=a}u!==0&&Of(n,a,u)}}function rs(e,t,n,l){Ft[ra++]=e,Ft[ra++]=t,Ft[ra++]=n,Ft[ra++]=l,Wi|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Pi(e,t,n,l){return rs(e,t,n,l),os(e)}function Bl(e,t){return rs(e,null,null,t),os(e)}function Of(e,t,n){e.lanes|=n;var l=e.alternate;l!==null&&(l.lanes|=n);for(var a=!1,u=e.return;u!==null;)u.childLanes|=n,l=u.alternate,l!==null&&(l.childLanes|=n),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(a=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,a&&t!==null&&(a=31-Lt(n),e=u.hiddenUpdates,l=e[a],l===null?e[a]=[t]:l.push(t),t.lane=n|536870912),u):null}function os(e){if(50<_u)throw _u=0,Ps=null,Error(o(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var oa={};function Yp(e,t,n,l){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jt(e,t,n,l){return new Yp(e,t,n,l)}function ec(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hn(e,t){var n=e.alternate;return n===null?(n=jt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function jf(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function fs(e,t,n,l,a,u){var s=0;if(l=e,typeof l=="function")ec(l)&&(s=1);else if(typeof l=="string")s=yv(e,n,et.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case We:return e=jt(31,n,t,a),e.elementType=We,e.lanes=u,e;case me:return Ol(n.children,a,u,t);case Ne:s=8,a|=24;break;case Je:return e=jt(12,n,t,a|2),e.elementType=Je,e.lanes=u,e;case C:return e=jt(13,n,t,a),e.elementType=C,e.lanes=u,e;case H:return e=jt(19,n,t,a),e.elementType=H,e.lanes=u,e;case q:case f:return e=a|32,e=jt(30,n,t,e),e.elementType=f,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case W:s=10;break e;case Be:s=9;break e;case T:s=11;break e;case ae:s=14;break e;case le:s=16,l=null;break e}s=29,n=Error(o(130,e===null?"null":typeof e,"")),l=null}return t=jt(s,n,t,a),t.elementType=e,t.type=l,t.lanes=u,t}function Ol(e,t,n,l){return e=jt(7,e,l,t),e.lanes=n,e}function tc(e,t,n){return e=jt(6,e,null,t),e.lanes=n,e}function Rf(e){var t=jt(18,null,null,0);return t.stateNode=e,t}function nc(e,t,n){return t=jt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var kf=new WeakMap;function Wt(e,t){if(typeof e=="object"&&e!==null){var n=kf.get(e);return n!==void 0?n:(t={value:e,source:t,stack:on(t)},kf.set(e,t),t)}return{value:e,source:t,stack:on(t)}}var fa=[],da=0,ds=null,nu=0,Pt=[],en=0,Pn=null,gn=1,Sn="";function Un(e,t){fa[da++]=nu,fa[da++]=ds,ds=e,nu=t}function zf(e,t,n){Pt[en++]=gn,Pt[en++]=Sn,Pt[en++]=Pn,Pn=e;var l=gn;e=Sn;var a=32-Lt(l)-1;l&=~(1<<a),n+=1;var u=32-Lt(t)+a;if(30<u){var s=a-a%5;u=(l&(1<<s)-1).toString(32),l>>=s,a-=s,gn=1<<32-Lt(t)+a|n<<a|l,Sn=u+e}else gn=1<<u|n<<a|l,Sn=e}function ms(e){e.return!==null&&(Un(e,1),zf(e,1,0))}function lc(e){for(;e===ds;)ds=fa[--da],fa[da]=null,nu=fa[--da],fa[da]=null;for(;e===Pn;)Pn=Pt[--en],Pt[en]=null,Sn=Pt[--en],Pt[en]=null,gn=Pt[--en],Pt[en]=null}function Df(e,t){Pt[en++]=gn,Pt[en++]=Sn,Pt[en++]=Pn,gn=t.id,Sn=t.overflow,Pn=e}var pt=null,Ie=null,Me=!1,el=null,tn=!1,ac=Error(o(519));function tl(e){var t=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw lu(Wt(t,e)),ac}function Hf(e){var t=e.stateNode,n=e.type,l=e.memoizedProps;switch(t[bt]=e,t[Ot]=l,n){case"dialog":je("cancel",t),je("close",t);break;case"iframe":case"object":case"embed":je("load",t);break;case"video":case"audio":for(n=0;n<Eu.length;n++)je(Eu[n],t);break;case"source":je("error",t);break;case"img":case"image":case"link":je("error",t),je("load",t);break;case"details":je("toggle",t);break;case"input":je("invalid",t),Jo(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":je("invalid",t);break;case"textarea":je("invalid",t),Io(t,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||l.suppressHydrationWarning===!0||am(t.textContent,n)?(l.popover!=null&&(je("beforetoggle",t),je("toggle",t)),l.onScroll!=null&&je("scroll",t),l.onScrollEnd!=null&&je("scrollend",t),l.onClick!=null&&(t.onclick=bn),t=!0):t=!1,t||tl(e,!0)}function hs(e){for(pt=e.return;pt;)switch(pt.tag){case 5:case 31:case 13:tn=!1;return;case 27:case 3:tn=!0;return;default:pt=pt.return}}function ma(e){if(e!==pt)return!1;if(!Me)return hs(e),Me=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||kr(e.type,e.memoizedProps)),n=!n),n&&Ie&&tl(e),hs(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));Ie=_m(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));Ie=_m(e)}else t===27?(t=Ie,vl(e.type)?(e=Gr,Gr=null,Ie=e):Ie=t):Ie=pt?ln(e.stateNode.nextSibling):null;return!0}function jl(){Ie=pt=null,Me=!1}function uc(){var e=el;return e!==null&&(zt===null?zt=e:zt.push.apply(zt,e),el=null),e}function lu(e){el===null?el=[e]:el.push(e)}var sc=xe(null),Rl=null,qn=null;function nl(e,t,n){ge(sc,t._currentValue),t._currentValue=n}function Ln(e){e._currentValue=sc.current,Ae(sc)}function ps(e,t,n){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===n)break;e=e.return}}function ic(e,t,n,l){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var u=a.dependencies;if(u!==null){var s=a.child;u=u.firstContext;e:for(;u!==null;){var r=u;u=a;for(var m=0;m<t.length;m++)if(r.context===t[m]){u.lanes|=n,r=u.alternate,r!==null&&(r.lanes|=n),ps(u.return,n,e),l||(s=null);break e}u=r.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(o(341));s.lanes|=n,u=s.alternate,u!==null&&(u.lanes|=n),ps(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),ps(a.return,n,e),s=a.child,s=s!==null?s.sibling:null):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function kl(e,t,n,l){e=null;for(var a=t,u=!1;a!==null;){if(!u){if((a.flags&524288)!==0)u=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(o(387));if(s=s.memoizedProps,s!==null){var r=a.type;Yt(a.pendingProps.value,s.value)||(e!==null?e.push(r):e=[r])}}else if(a===Bn.current){if(s=a.alternate,s===null)throw Error(o(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(Ua):e=[Ua])}a=a.return}return e!==null&&ic(t,e,n,l),t.flags|=262144,e!==null}function ys(e){for(e=e.firstContext;e!==null;){if(!Yt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function zl(e){Rl=e,qn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function gt(e){return Uf(Rl,e)}function vs(e,t){return Rl===null&&zl(e),Uf(e,t)}function Uf(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},qn===null){if(e===null)throw Error(o(308));qn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else qn=qn.next=t;return n}var Gp=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},$p=i.unstable_scheduleCallback,Xp=i.unstable_NormalPriority,ct={$$typeof:W,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function cc(){return{controller:new Gp,data:new Map,refCount:0}}function au(e){e.refCount--,e.refCount===0&&$p(Xp,function(){e.controller.abort()})}function qf(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];n.indexOf(l)===-1&&n.push(l)}}}var uu=null;function Qp(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var su=null,rc=0,Dl=0,ha=null;function Zp(e,t){if(su===null){var n=su=[];rc=0,Dl=Er(),ha={status:"pending",value:void 0,then:function(l){n.push(l)}}}return rc++,t.then(Lf,Lf),t}function Lf(){if(--rc===0&&(uu=null,su!==null)){ha!==null&&(ha.status="fulfilled");var e=su;su=null,Dl=0,ha=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Jp(e,t){var n=[],l={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(l.status="rejected",l.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),l}var Vf=K.S;K.S=function(e,t){if(R0=Ut(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Zp(e,t),uu!==null)for(var n=ja;n!==null;)qf(n,uu),n=n.next;if(n=e.types,n!==null){for(var l=ja;l!==null;)qf(l,n),l=l.next;if(Dl!==0){l=uu,l===null&&(l=uu=[]);for(var a=0;a<n.length;a++){var u=n[a];l.indexOf(u)===-1&&l.push(u)}}}Vf!==null&&Vf(e,t)};var Hl=xe(null);function oc(){var e=Hl.current;return e!==null?e:Ke.pooledCache}function bs(e,t){t===null?ge(Hl,Hl.current):ge(Hl,t.pool)}function Yf(){var e=oc();return e===null?null:{parent:ct._currentValue,pool:e}}var pa=Error(o(460)),fc=Error(o(474)),gs=Error(o(542)),Ss={then:function(){}};function Gf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function $f(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(bn,bn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Qf(e),e===void 0&&!("reason"in t)?Error(o(600)):e;default:if(typeof t.status=="string")t.then(bn,bn);else{if(e=Ke,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=l}},function(l){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Qf(e),e}throw ql=t,pa}}function Ul(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ql=n,pa):n}}var ql=null;function Xf(){if(ql===null)throw Error(o(459));var e=ql;return ql=null,e}function Qf(e){if(e===pa||e===gs)throw Error(o(483))}var ya=null,iu=0;function Ns(e){var t=iu;return iu+=1,ya===null&&(ya=[]),$f(ya,e,t)}function ll(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function xs(e,t){throw t.$$typeof===z?Error(o(525)):(e=Object.prototype.toString.call(t),Error(o(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Zf(e){function t(b,p){if(e){var S=b.deletions;S===null?(b.deletions=[p],b.flags|=16):S.push(p)}}function n(b,p){if(!e)return null;for(;p!==null;)t(b,p),p=p.sibling;return null}function l(b){for(var p=new Map;b!==null;)b.key===null?p.set(b.index,b):p.set(b.key,b),b=b.sibling;return p}function a(b,p){return b=Hn(b,p),b.index=0,b.sibling=null,b}function u(b,p,S){return b.index=S,e?(S=b.alternate,S!==null?(S=S.index,S<p?(b.flags|=2,p):S):(b.flags|=134217730,p)):(b.flags|=1048576,p)}function s(b){return e&&b.alternate===null&&(b.flags|=134217730),b}function r(b,p,S,O){return p===null||p.tag!==6?(p=tc(S,b.mode,O),p.return=b,p):(p=a(p,S),p.return=b,p)}function m(b,p,S,O){var P=S.type;return P===me?(b=x(b,p,S.props.children,O,S.key),ll(b,S),b):p!==null&&(p.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===le&&Ul(P)===p.type)?(p=a(p,S.props),ll(p,S),p.return=b,p):(p=fs(S.type,S.key,S.props,null,b.mode,O),ll(p,S),p.return=b,p)}function g(b,p,S,O){return p===null||p.tag!==4||p.stateNode.containerInfo!==S.containerInfo||p.stateNode.implementation!==S.implementation?(p=nc(S,b.mode,O),p.return=b,p):(p=a(p,S.children||[]),p.return=b,p)}function x(b,p,S,O,P){return p===null||p.tag!==7?(p=Ol(S,b.mode,O,P),p.return=b,p):(p=a(p,S),p.return=b,p)}function j(b,p,S){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=tc(""+p,b.mode,S),p.return=b,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case de:return S=fs(p.type,p.key,p.props,null,b.mode,S),ll(S,p),S.return=b,S;case be:return p=nc(p,b.mode,S),p.return=b,p;case le:return p=Ul(p),j(b,p,S)}if(he(p)||$(p))return p=Ol(p,b.mode,S,null),p.return=b,p;if(typeof p.then=="function")return j(b,Ns(p),S);if(p.$$typeof===W)return j(b,vs(b,p),S);xs(b,p)}return null}function v(b,p,S,O){var P=p!==null?p.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return P!==null?null:r(b,p,""+S,O);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case de:return S.key===P?m(b,p,S,O):null;case be:return S.key===P?g(b,p,S,O):null;case le:return S=Ul(S),v(b,p,S,O)}if(he(S)||$(S))return P!==null?null:x(b,p,S,O,null);if(typeof S.then=="function")return v(b,p,Ns(S),O);if(S.$$typeof===W)return v(b,p,vs(b,S),O);xs(b,S)}return null}function N(b,p,S,O,P){if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return b=b.get(S)||null,r(p,b,""+O,P);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case de:return b=b.get(O.key===null?S:O.key)||null,m(p,b,O,P);case be:return b=b.get(O.key===null?S:O.key)||null,g(p,b,O,P);case le:return O=Ul(O),N(b,p,S,O,P)}if(he(O)||$(O))return b=b.get(S)||null,x(p,b,O,P,null);if(typeof O.then=="function")return N(b,p,S,Ns(O),P);if(O.$$typeof===W)return N(b,p,S,vs(p,O),P);xs(p,O)}return null}function Z(b,p,S,O){for(var P=null,ke=null,se=p,pe=p=0,ft=null;se!==null&&pe<S.length;pe++){se.index>pe?(ft=se,se=null):ft=se.sibling;var ze=v(b,se,S[pe],O);if(ze===null){se===null&&(se=ft);break}e&&se&&ze.alternate===null&&t(b,se),p=u(ze,p,pe),ke===null?P=ze:ke.sibling=ze,ke=ze,se=ft}if(pe===S.length)return n(b,se),Me&&Un(b,pe),P;if(se===null){for(;pe<S.length;pe++)se=j(b,S[pe],O),se!==null&&(p=u(se,p,pe),ke===null?P=se:ke.sibling=se,ke=se);return Me&&Un(b,pe),P}for(se=l(se);pe<S.length;pe++)ft=N(se,b,pe,S[pe],O),ft!==null&&(e&&(ze=ft.alternate,ze!==null&&se.delete(ze.key===null?pe:ze.key)),p=u(ft,p,pe),ke===null?P=ft:ke.sibling=ft,ke=ft);return e&&se.forEach(function(xl){return t(b,xl)}),Me&&Un(b,pe),P}function te(b,p,S,O){if(S==null)throw Error(o(151));for(var P=null,ke=null,se=p,pe=p=0,ft=null,ze=S.next();se!==null&&!ze.done;pe++,ze=S.next()){se.index>pe?(ft=se,se=null):ft=se.sibling;var xl=v(b,se,ze.value,O);if(xl===null){se===null&&(se=ft);break}e&&se&&xl.alternate===null&&t(b,se),p=u(xl,p,pe),ke===null?P=xl:ke.sibling=xl,ke=xl,se=ft}if(ze.done)return n(b,se),Me&&Un(b,pe),P;if(se===null){for(;!ze.done;pe++,ze=S.next())ze=j(b,ze.value,O),ze!==null&&(p=u(ze,p,pe),ke===null?P=ze:ke.sibling=ze,ke=ze);return Me&&Un(b,pe),P}for(se=l(se);!ze.done;pe++,ze=S.next())ze=N(se,b,pe,ze.value,O),ze!==null&&(e&&(ft=ze.alternate,ft!==null&&se.delete(ft.key===null?pe:ft.key)),p=u(ze,p,pe),ke===null?P=ze:ke.sibling=ze,ke=ze);return e&&se.forEach(function(Tv){return t(b,Tv)}),Me&&Un(b,pe),P}function Ee(b,p,S,O){if(typeof S=="object"&&S!==null&&S.type===me&&S.key===null&&S.props.ref===void 0&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case de:e:{for(var P=S.key;p!==null;){if(p.key===P){if(P=S.type,P===me){if(p.tag===7){n(b,p.sibling),O=a(p,S.props.children),ll(O,S),O.return=b,b=O;break e}}else if(p.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===le&&Ul(P)===p.type){n(b,p.sibling),O=a(p,S.props),ll(O,S),O.return=b,b=O;break e}n(b,p);break}else t(b,p);p=p.sibling}S.type===me?(O=Ol(S.props.children,b.mode,O,S.key),ll(O,S),O.return=b,b=O):(O=fs(S.type,S.key,S.props,null,b.mode,O),ll(O,S),O.return=b,b=O)}return s(b);case be:e:{for(P=S.key;p!==null;){if(p.key===P)if(p.tag===4&&p.stateNode.containerInfo===S.containerInfo&&p.stateNode.implementation===S.implementation){n(b,p.sibling),O=a(p,S.children||[]),O.return=b,b=O;break e}else{n(b,p);break}else t(b,p);p=p.sibling}O=nc(S,b.mode,O),O.return=b,b=O}return s(b);case le:return S=Ul(S),Ee(b,p,S,O)}if(he(S))return Z(b,p,S,O);if($(S)){if(P=$(S),typeof P!="function")throw Error(o(150));return S=P.call(S),te(b,p,S,O)}if(typeof S.then=="function")return Ee(b,p,Ns(S),O);if(S.$$typeof===W)return Ee(b,p,vs(b,S),O);xs(b,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,p!==null&&p.tag===6?(n(b,p.sibling),O=a(p,S),O.return=b,b=O):(n(b,p),O=tc(S,b.mode,O),O.return=b,b=O),s(b)):n(b,p)}return function(b,p,S,O){try{iu=0;var P=Ee(b,p,S,O);return ya=null,P}catch(se){if(se===pa||se===gs)throw se;var ke=jt(29,se,null,b.mode);return ke.lanes=O,ke.return=b,ke}finally{}}}var Ll=Zf(!0),Jf=Zf(!1),al=!1;function dc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ul(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function sl(e,t,n){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Ue&2)!==0){var a=l.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),l.pending=t,t=os(e),Of(e,null,n),t}return rs(e,l,t,n),os(e)}function cu(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,ko(e,n)}}function hc(e,t){var n=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var a=null,u=null;if(n=n.firstBaseUpdate,n!==null){do{var s={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};u===null?a=u=s:u=u.next=s,n=n.next}while(n!==null);u===null?a=u=t:u=u.next=t}else a=u=t;n={baseState:l.baseState,firstBaseUpdate:a,lastBaseUpdate:u,shared:l.shared,callbacks:l.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var pc=!1;function ru(){if(pc){var e=ha;if(e!==null)throw e}}function ou(e,t,n,l){pc=!1;var a=e.updateQueue;al=!1;var u=a.firstBaseUpdate,s=a.lastBaseUpdate,r=a.shared.pending;if(r!==null){a.shared.pending=null;var m=r,g=m.next;m.next=null,s===null?u=g:s.next=g,s=m;var x=e.alternate;x!==null&&(x=x.updateQueue,r=x.lastBaseUpdate,r!==s&&(r===null?x.firstBaseUpdate=g:r.next=g,x.lastBaseUpdate=m))}if(u!==null){var j=a.baseState;s=0,x=g=m=null,r=u;do{var v=r.lane&-536870913,N=v!==r.lane;if(N?(Re&v)===v:(l&v)===v){v!==0&&v===Dl&&(pc=!0),x!==null&&(x=x.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});e:{var Z=e,te=r;v=t;var Ee=n;switch(te.tag){case 1:if(Z=te.payload,typeof Z=="function"){j=Z.call(Ee,j,v);break e}j=Z;break e;case 3:Z.flags=Z.flags&-65537|128;case 0:if(Z=te.payload,v=typeof Z=="function"?Z.call(Ee,j,v):Z,v==null)break e;j=k({},j,v);break e;case 2:al=!0}}v=r.callback,v!==null&&(e.flags|=64,N&&(e.flags|=8192),N=a.callbacks,N===null?a.callbacks=[v]:N.push(v))}else N={lane:v,tag:r.tag,payload:r.payload,callback:r.callback,next:null},x===null?(g=x=N,m=j):x=x.next=N,s|=v;if(r=r.next,r===null){if(r=a.shared.pending,r===null)break;N=r,r=N.next,N.next=null,a.lastBaseUpdate=N,a.shared.pending=null}}while(!0);x===null&&(m=j),a.baseState=m,a.firstBaseUpdate=g,a.lastBaseUpdate=x,u===null&&(a.shared.lanes=0),ml|=s,e.lanes=s,e.memoizedState=j}}function Kf(e,t){if(typeof e!="function")throw Error(o(191,e));e.call(t)}function If(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Kf(n[e],t)}var il=xe(null),_s=xe(0);function Ff(e,t){e=Xn,ge(_s,e),ge(il,t),Xn=e|t.baseLanes}function yc(){ge(_s,Xn),ge(il,il.current)}function vc(){Xn=_s.current,Ae(il),Ae(_s)}var St=xe(null),Et=null;function cl(e){var t=e.alternate;ge(Nt,Nt.current&1),ge(St,e),Et===null&&(t===null||il.current!==null||t.memoizedState!==null)&&(Et=e)}function bc(e){ge(Nt,Nt.current),ge(St,e),Et===null&&(Et=e)}function Wf(e){e.tag===22?(ge(Nt,Nt.current),ge(St,e),Et===null&&(Et=e)):rl()}function rl(){ge(Nt,Nt.current),ge(St,St.current)}function Gt(e){Ae(St),Et===e&&(Et=null),Ae(Nt)}var Nt=xe(0);function fu(e,t){ge(St,St.current),ge(Nt,t)}function gc(e){Ae(Nt),Ae(St),Et===e&&(Et=null)}function ws(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Vr(n)||Yr(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Vn=0,we=null,Qe=null,rt=null,Es=!1,va=!1,Vl=!1,As=0,du=0,ba=null,Kp=0;function lt(){throw Error(o(321))}function Sc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Yt(e[n],t[n]))return!1;return!0}function Nc(e,t,n,l,a,u){return Vn=u,we=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,K.H=e===null||e.memoizedState===null?zd:Dd,Vl=!1,u=n(l,a),Vl=!1,va&&(u=ed(t,n,l,a)),Pf(e),u}function Pf(e){K.H=Rs;var t=Qe!==null&&Qe.next!==null;if(Vn=0,rt=Qe=we=null,Es=!1,du=0,ba=null,t)throw Error(o(300));e===null||ot||(e=e.dependencies,e!==null&&ys(e)&&(ot=!0))}function ed(e,t,n,l){we=e;var a=0;do{if(va&&(ba=null),du=0,va=!1,25<=a)throw Error(o(301));if(a+=1,rt=Qe=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}K.H=ly,u=t(n,l)}while(va);return u}function Ip(){var e=K.H,t=e.useState()[0];return t=typeof t.then=="function"?mu(t):t,e=e.useState()[0],(Qe!==null?Qe.memoizedState:null)!==e&&(we.flags|=1024),t}function xc(){var e=As!==0;return As=0,e}function _c(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function wc(e){if(Es){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Es=!1}Vn=0,rt=Qe=we=null,va=!1,du=As=0,ba=null}function Tt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rt===null?we.memoizedState=rt=e:rt=rt.next=e,rt}function st(){if(Qe===null){var e=we.alternate;e=e!==null?e.memoizedState:null}else e=Qe.next;var t=rt===null?we.memoizedState:rt.next;if(t!==null)rt=t,Qe=e;else{if(e===null)throw we.alternate===null?Error(o(467)):Error(o(310));Qe=e,e={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},rt===null?we.memoizedState=rt=e:rt=rt.next=e}return rt}function Ms(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function mu(e){var t=du;return du+=1,ba===null&&(ba=[]),e=$f(ba,e,t),t=we,(rt===null?t.memoizedState:rt.next)===null&&(t=t.alternate,K.H=t===null||t.memoizedState===null?zd:Dd),e}function Ts(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return mu(e);if(e.$$typeof===B)return;if(e.$$typeof===W)return gt(e)}throw Error(o(438,String(e)))}function Ec(e){var t=null,n=we.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var l=we.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Ms(),we.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),l=0;l<e;l++)n[l]=_;return t.index++,n}function Yn(e,t){return typeof t=="function"?t(e):t}function Cs(e){var t=st();return Ac(t,Qe,e)}function Ac(e,t,n){var l=e.queue;if(l===null)throw Error(o(311));l.lastRenderedReducer=n;var a=e.baseQueue,u=l.pending;if(u!==null){if(a!==null){var s=a.next;a.next=u.next,u.next=s}t.baseQueue=a=u,l.pending=null}if(u=e.baseState,a===null)e.memoizedState=u;else{t=a.next;var r=s=null,m=null,g=t,x=!1;do{var j=g.lane&-536870913;if(j!==g.lane?(Re&j)===j:(Vn&j)===j){var v=g.revertLane;if(v===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),j===Dl&&(x=!0);else if((Vn&v)===v){g=g.next,v===Dl&&(x=!0);continue}else j={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},m===null?(r=m=j,s=u):m=m.next=j,we.lanes|=v,ml|=v;j=g.action,Vl&&n(u,j),u=g.hasEagerState?g.eagerState:n(u,j)}else v={lane:j,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},m===null?(r=m=v,s=u):m=m.next=v,we.lanes|=j,ml|=j;g=g.next}while(g!==null&&g!==t);if(m===null?s=u:m.next=r,!Yt(u,e.memoizedState)&&(ot=!0,x&&(n=ha,n!==null)))throw n;e.memoizedState=u,e.baseState=s,e.baseQueue=m,l.lastRenderedState=u}return a===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Mc(e){var t=st(),n=t.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var l=n.dispatch,a=n.pending,u=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do u=e(u,s.action),s=s.next;while(s!==a);Yt(u,t.memoizedState)||(ot=!0),t.memoizedState=u,t.baseQueue===null&&(t.baseState=u),n.lastRenderedState=u}return[u,l]}function td(e,t,n){var l=we,a=st(),u=Me;if(u){if(n===void 0)throw Error(o(407));n=n()}else n=t();var s=!Yt((Qe||a).memoizedState,n);if(s&&(a.memoizedState=n,ot=!0),a=a.queue,Bc(ad.bind(null,l,a,e),[e]),e=a.getSnapshot!==t||s||rt!==null&&(rt.memoizedState.tag&1)!==0,ga(e?9:8,{destroy:void 0},ld.bind(null,l,a,n,t),null),e){if(l.flags|=2048,Ke===null)throw Error(o(349));u||(Vn&127)!==0||nd(l,t,n)}return n}function nd(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=we.updateQueue,t===null?(t=Ms(),we.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ld(e,t,n,l){t.value=n,t.getSnapshot=l,ud(t)&&sd(e)}function ad(e,t,n){return n(function(){ud(t)&&sd(e)})}function ud(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Yt(e,n)}catch{return!0}}function sd(e){var t=Bl(e,2);t!==null&&Dt(t,e,2)}function Tc(e){var t=Tt();if(typeof e=="function"){var n=e;if(e=n(),Vl){In(!0);try{n()}finally{In(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yn,lastRenderedState:e},t}function id(e,t,n,l){return e.baseState=n,Ac(e,Qe,typeof l=="function"?l:Yn)}function Fp(e,t,n,l,a){if(js(e))throw Error(o(485));if(e=t.action,e!==null){var u={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){u.listeners.push(s)}};K.T!==null?n(!0):u.isTransition=!1,l(u),n=t.pending,n===null?(u.next=t.pending=u,cd(t,u)):(u.next=n.next,t.pending=n.next=u)}}function cd(e,t){var n=t.action,l=t.payload,a=e.state;if(t.isTransition){var u=K.T,s={};s.types=u!==null?u.types:null,K.T=s;try{var r=n(a,l),m=K.S;m!==null&&m(s,r),rd(e,t,r)}catch(g){Cc(e,t,g)}finally{u!==null&&s.types!==null&&(u.types=s.types),K.T=u}}else try{u=n(a,l),rd(e,t,u)}catch(g){Cc(e,t,g)}}function rd(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){od(e,t,l)},function(l){return Cc(e,t,l)}):od(e,t,n)}function od(e,t,n){t.status="fulfilled",t.value=n,fd(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,cd(e,n)))}function Cc(e,t,n){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=n,fd(t),t=t.next;while(t!==l)}e.action=null}function fd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function dd(e,t){return t}function md(e,t){if(Me){var n=Ke.formState;if(n!==null){e:{var l=we;if(Me){if(Ie){t:{for(var a=Ie,u=tn;a.nodeType!==8;){if(!u){a=null;break t}if(a=ln(a.nextSibling),a===null){a=null;break t}}u=a.data,a=u==="F!"||u==="F"?a:null}if(a){Ie=ln(a.nextSibling),l=a.data==="F!";break e}}tl(l)}l=!1}l&&(t=n[0])}}return n=Tt(),n.memoizedState=n.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:dd,lastRenderedState:t},n.queue=l,n=jd.bind(null,we,l),l.dispatch=n,l=Tc(!1),u=zc.bind(null,we,!1,l.queue),l=Tt(),a={state:t,dispatch:null,action:e,pending:null},l.queue=a,n=Fp.bind(null,we,a,u,n),a.dispatch=n,l.memoizedState=e,[t,n,!1]}function hd(e){var t=st();return pd(t,Qe,e)}function pd(e,t,n){if(t=Ac(e,t,dd)[0],e=Cs(Yn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=mu(t)}catch(s){throw s===pa?gs:s}else l=t;t=st();var a=t.queue,u=a.dispatch;return n!==t.memoizedState&&(we.flags|=2048,ga(9,{destroy:void 0},Wp.bind(null,a,n),null)),[l,u,e]}function Wp(e,t){e.action=t}function yd(e){var t=st(),n=Qe;if(n!==null)return pd(t,n,e);st(),t=t.memoizedState,n=st();var l=n.queue.dispatch;return n.memoizedState=e,[t,l,!1]}function ga(e,t,n,l){return e={tag:e,create:n,deps:l,inst:t,next:null},t=we.updateQueue,t===null&&(t=Ms(),we.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(l=n.next,n.next=e,e.next=l,t.lastEffect=e),e}function vd(){return st().memoizedState}function Bs(e,t,n,l){var a=Tt();we.flags|=e,a.memoizedState=ga(1|t,{destroy:void 0},n,l===void 0?null:l)}function Os(e,t,n,l){var a=st();l=l===void 0?null:l;var u=a.memoizedState.inst;Qe!==null&&l!==null&&Sc(l,Qe.memoizedState.deps)?a.memoizedState=ga(t,u,n,l):(we.flags|=e,a.memoizedState=ga(1|t,u,n,l))}function bd(e,t){Bs(8390656,8,e,t)}function Bc(e,t){Os(2048,8,e,t)}function Pp(e){we.flags|=4;var t=we.updateQueue;if(t===null)t=Ms(),we.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function gd(e){var t=st().memoizedState;return Pp({ref:t,nextImpl:e}),function(){if((Ue&2)!==0)throw Error(o(440));return t.impl.apply(void 0,arguments)}}function Sd(e,t){return Os(4,2,e,t)}function Nd(e,t){return Os(4,4,e,t)}function xd(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function _d(e,t,n){n=n!=null?n.concat([e]):null,Os(4,4,xd.bind(null,t,e),n)}function Oc(){}function wd(e,t){var n=st();t=t===void 0?null:t;var l=n.memoizedState;return t!==null&&Sc(t,l[1])?l[0]:(n.memoizedState=[e,t],e)}function Ed(e,t){var n=st();t=t===void 0?null:t;var l=n.memoizedState;if(t!==null&&Sc(t,l[1]))return l[0];if(l=e(),Vl){In(!0);try{e()}finally{In(!1)}}return n.memoizedState=[l,t],l}function jc(e,t,n){return n===void 0||(Vn&1073741824)!==0&&(Re&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=z0(),we.lanes|=e,ml|=e,n)}function Ad(e,t,n,l){return Yt(n,t)?n:il.current!==null?(e=jc(e,n,l),Yt(e,t)||(ot=!0),e):(Vn&106)===0||(Vn&1073741824)!==0&&(Re&261930)===0?(ot=!0,e.memoizedState=n):(e=z0(),we.lanes|=e,ml|=e,t)}function Md(e,t,n,l,a){var u=J.p;J.p=u!==0&&8>u?u:8;var s=K.T,r={};r.types=s!==null?s.types:null,K.T=r,zc(e,!1,t,n);try{var m=a(),g=K.S;if(g!==null&&g(r,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var x=Jp(m,l);hu(e,t,x,Zt(e))}else hu(e,t,l,Zt(e))}catch(j){hu(e,t,{then:function(){},status:"rejected",reason:j},Zt())}finally{J.p=u,s!==null&&r.types!==null&&(s.types=r.types),K.T=s}}function ey(){}function Rc(e,t,n,l){if(e.tag!==5)throw Error(o(476));var a=Td(e).queue;Md(e,a,t,ve,n===null?ey:function(){return Cd(e),n(l)})}function Td(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ve,baseState:ve,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yn,lastRenderedState:ve},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Cd(e){var t=Td(e);t.next===null&&(t=e.alternate.memoizedState),hu(e,t.next.queue,{},Zt())}function kc(){return gt(Ua)}function Bd(){return st().memoizedState}function Od(){return st().memoizedState}function ty(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Zt();e=ul(n);var l=sl(t,e,n);l!==null&&(Dt(l,t,n),cu(l,t,n)),t={cache:cc()},e.payload=t;return}t=t.return}}function ny(e,t,n){var l=Zt();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},js(e)?Rd(t,n):(n=Pi(e,t,n,l),n!==null&&(Dt(n,e,l),kd(n,t,l)))}function jd(e,t,n){var l=Zt();hu(e,t,n,l)}function hu(e,t,n,l){var a={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(js(e))Rd(t,a);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=t.lastRenderedReducer,u!==null))try{var s=t.lastRenderedState,r=u(s,n);if(a.hasEagerState=!0,a.eagerState=r,Yt(r,s))return rs(e,t,a,0),Ke===null&&cs(),!1}catch{}finally{}if(n=Pi(e,t,a,l),n!==null)return Dt(n,e,l),kd(n,t,l),!0}return!1}function zc(e,t,n,l){if(l={lane:2,revertLane:Er(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},js(e)){if(t)throw Error(o(479))}else t=Pi(e,n,l,2),t!==null&&Dt(t,e,2)}function js(e){var t=e.alternate;return e===we||t!==null&&t===we}function Rd(e,t){va=Es=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function kd(e,t,n){if((n&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,ko(e,n)}}var Rs={readContext:gt,use:Ts,useCallback:lt,useContext:lt,useEffect:lt,useImperativeHandle:lt,useLayoutEffect:lt,useInsertionEffect:lt,useMemo:lt,useReducer:lt,useRef:lt,useState:lt,useDebugValue:lt,useDeferredValue:lt,useTransition:lt,useSyncExternalStore:lt,useId:lt,useHostTransitionStatus:lt,useFormState:lt,useActionState:lt,useOptimistic:lt,useMemoCache:lt,useCacheRefresh:lt,useEffectEvent:lt},zd={readContext:gt,use:Ts,useCallback:function(e,t){return Tt().memoizedState=[e,t===void 0?null:t],e},useContext:gt,useEffect:bd,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Bs(4194308,4,xd.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Bs(4194308,4,e,t)},useInsertionEffect:function(e,t){Bs(4,2,e,t)},useMemo:function(e,t){var n=Tt();t=t===void 0?null:t;var l=e();if(Vl){In(!0);try{e()}finally{In(!1)}}return n.memoizedState=[l,t],l},useReducer:function(e,t,n){var l=Tt();if(n!==void 0){var a=n(t);if(Vl){In(!0);try{n(t)}finally{In(!1)}}}else a=t;return l.memoizedState=l.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},l.queue=e,e=e.dispatch=ny.bind(null,we,e),[l.memoizedState,e]},useRef:function(e){var t=Tt();return e={current:e},t.memoizedState=e},useState:function(e){e=Tc(e);var t=e.queue,n=jd.bind(null,we,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Oc,useDeferredValue:function(e,t){var n=Tt();return jc(n,e,t)},useTransition:function(){var e=Tc(!1);return e=Md.bind(null,we,e.queue,!0,!1),Tt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var l=we,a=Tt();if(Me){if(n===void 0)throw Error(o(407));n=n()}else{if(n=t(),Ke===null)throw Error(o(349));(Re&127)!==0||nd(l,t,n)}a.memoizedState=n;var u={value:n,getSnapshot:t};return a.queue=u,bd(ad.bind(null,l,u,e),[e]),l.flags|=2048,ga(9,{destroy:void 0},ld.bind(null,l,u,n,t),null),n},useId:function(){var e=Tt(),t=Ke.identifierPrefix;if(Me){var n=Sn,l=gn;n=(l&~(1<<32-Lt(l)-1)).toString(32)+n,t="_"+t+"R_"+n,n=As++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Kp++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:kc,useFormState:md,useActionState:md,useOptimistic:function(e){var t=Tt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=zc.bind(null,we,!0,n),n.dispatch=t,[e,t]},useMemoCache:Ec,useCacheRefresh:function(){return Tt().memoizedState=ty.bind(null,we)},useEffectEvent:function(e){var t=Tt(),n={impl:e};return t.memoizedState=n,function(){if((Ue&2)!==0)throw Error(o(440));return n.impl.apply(void 0,arguments)}}},Dd={readContext:gt,use:Ts,useCallback:wd,useContext:gt,useEffect:Bc,useImperativeHandle:_d,useInsertionEffect:Sd,useLayoutEffect:Nd,useMemo:Ed,useReducer:Cs,useRef:vd,useState:function(){return Cs(Yn)},useDebugValue:Oc,useDeferredValue:function(e,t){var n=st();return Ad(n,Qe.memoizedState,e,t)},useTransition:function(){var e=Cs(Yn)[0],t=st().memoizedState;return[typeof e=="boolean"?e:mu(e),t]},useSyncExternalStore:td,useId:Bd,useHostTransitionStatus:kc,useFormState:hd,useActionState:hd,useOptimistic:function(e,t){var n=st();return id(n,Qe,e,t)},useMemoCache:Ec,useCacheRefresh:Od,useEffectEvent:gd},ly={readContext:gt,use:Ts,useCallback:wd,useContext:gt,useEffect:Bc,useImperativeHandle:_d,useInsertionEffect:Sd,useLayoutEffect:Nd,useMemo:Ed,useReducer:Mc,useRef:vd,useState:function(){return Mc(Yn)},useDebugValue:Oc,useDeferredValue:function(e,t){var n=st();return Qe===null?jc(n,e,t):Ad(n,Qe.memoizedState,e,t)},useTransition:function(){var e=Mc(Yn)[0],t=st().memoizedState;return[typeof e=="boolean"?e:mu(e),t]},useSyncExternalStore:td,useId:Bd,useHostTransitionStatus:kc,useFormState:yd,useActionState:yd,useOptimistic:function(e,t){var n=st();return Qe!==null?id(n,Qe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Ec,useCacheRefresh:Od,useEffectEvent:gd};function Dc(e,t,n,l){t=e.memoizedState,n=n(l,t),n=n==null?t:k({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Hc={enqueueSetState:function(e,t,n){e=e._reactInternals;var l=Zt(),a=ul(l);a.payload=t,n!=null&&(a.callback=n),t=sl(e,a,l),t!==null&&(Dt(t,e,l),cu(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var l=Zt(),a=ul(l);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=sl(e,a,l),t!==null&&(Dt(t,e,l),cu(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Zt(),l=ul(n);l.tag=2,t!=null&&(l.callback=t),t=sl(e,l,n),t!==null&&(Dt(t,e,n),cu(t,e,n))}};function Hd(e,t,n,l,a,u,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,u,s):t.prototype&&t.prototype.isPureReactComponent?!eu(n,l)||!eu(a,u):!0}function Ud(e,t,n,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,l),t.state!==e&&Hc.enqueueReplaceState(t,t.state,null)}function Yl(e,t){var n=t;if("ref"in t){n={};for(var l in t)l!=="ref"&&(n[l]=t[l])}if(e=e.defaultProps){n===t&&(n=k({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function qd(e){is(e)}function Ld(e){console.error(e)}function Vd(e){is(e)}function ks(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function Yd(e,t,n){try{var l=e.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Uc(e,t,n){return n=ul(n),n.tag=3,n.payload={element:null},n.callback=function(){ks(e,t)},n}function Gd(e){return e=ul(e),e.tag=3,e}function $d(e,t,n,l){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var u=l.value;e.payload=function(){return a(u)},e.callback=function(){Yd(t,n,l)}}var s=n.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){Yd(t,n,l),typeof a!="function"&&(hl===null?hl=new Set([this]):hl.add(this));var r=l.stack;this.componentDidCatch(l.value,{componentStack:r!==null?r:""})})}function ay(e,t,n,l,a){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=n.alternate,t!==null&&kl(t,n,a,!0),n=St.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Et===null?ti():n.alternate===null&&at===0&&(at=3),n.flags&=-257,n.flags|=65536,n.lanes=a,l===Ss?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([l]):t.add(l),xr(e,l,a)),!1;case 22:return n.flags|=65536,l===Ss?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([l]):n.add(l)),xr(e,l,a)),!1}throw Error(o(435,n.tag))}return xr(e,l,a),ti(),!1}if(Me)return t=St.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,l!==ac&&(e=Error(o(422),{cause:l}),lu(Wt(e,n)))):(l!==ac&&(t=Error(o(423),{cause:l}),lu(Wt(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,l=Wt(l,n),a=Uc(e.stateNode,l,a),hc(e,a),at!==4&&(at=2)),!1;var u=Error(o(520),{cause:l});if(u=Wt(u,n),xu===null?xu=[u]:xu.push(u),at!==4&&(at=2),t===null)return!0;l=Wt(l,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Uc(n.stateNode,l,e),hc(n,e),!1;case 1:if(t=n.type,u=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(hl===null||!hl.has(u))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Gd(a),$d(a,e,n,l),hc(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var qc=Error(o(461)),ot=!1;function dt(e,t,n,l){t.child=e===null?Jf(t,null,n,l):Ll(t,e.child,n,l)}function Xd(e,t,n,l,a){n=n.render;var u=t.ref;if("ref"in l){var s={};for(var r in l)r!=="ref"&&(s[r]=l[r])}else s=l;return zl(t),l=Nc(e,t,n,s,u,a),r=xc(),e!==null&&!ot?(_c(e,t,a),Gn(e,t,a)):(Me&&r&&ms(t),t.flags|=1,dt(e,t,l,a),t.child)}function Qd(e,t,n,l,a){if(e===null){var u=n.type;return typeof u=="function"&&!ec(u)&&u.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=u,Zd(e,t,u,l,a)):(e=fs(n.type,null,l,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(u=e.child,!Zc(e,a)){var s=u.memoizedProps;if(n=n.compare,n=n!==null?n:eu,n(s,l)&&e.ref===t.ref)return Gn(e,t,a)}return t.flags|=1,e=Hn(u,l),e.ref=t.ref,e.return=t,t.child=e}function Zd(e,t,n,l,a){if(e!==null){var u=e.memoizedProps;if(eu(u,l)&&e.ref===t.ref)if(ot=!1,t.pendingProps=l=u,Zc(e,a))(e.flags&131072)!==0&&(ot=!0);else return t.lanes=e.lanes,Gn(e,t,a)}return Lc(e,t,n,l,a)}function Jd(e,t,n,l){var a=l.children,u=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(u=u!==null?u.baseLanes|n:n,e!==null){for(l=t.child=e.child,a=0;l!==null;)a=a|l.lanes|l.childLanes,l=l.sibling;l=a&~u}else l=0,t.child=null;return Kd(e,t,u,n,l)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&bs(t,u!==null?u.cachePool:null),u!==null?Ff(t,u):yc(),Wf(t);else return l=t.lanes=536870912,Kd(e,t,u!==null?u.baseLanes|n:n,n,l)}else u!==null?(bs(t,u.cachePool),Ff(t,u),rl(),t.memoizedState=null):(e!==null&&bs(t,null),yc(),rl());return dt(e,t,a,n),t.child}function pu(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Kd(e,t,n,l,a){var u=oc();return u=u===null?null:{parent:ct._currentValue,pool:u},t.memoizedState={baseLanes:n,cachePool:u},e!==null&&bs(t,null),yc(),Wf(t),e!==null&&kl(e,t,l,!0),t.childLanes=a,null}function zs(e,t){return t=Ds({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Id(e,t,n){return Ll(t,e.child,null,n),e=zs(t,t.pendingProps),e.flags|=2,Gt(t),t.memoizedState=null,e}function uy(e,t,n){var l=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Me){if(l.mode==="hidden")return e=zs(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},pu(null,e);if(bc(t),(e=Ie)?(e=xm(e,tn),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Pn!==null?{id:gn,overflow:Sn}:null,retryLane:536870912,hydrationErrors:null},n=Rf(e),n.return=t,t.child=n,pt=t,Ie=null)):e=null,e===null)throw tl(t);return t.lanes=536870912,null}return zs(t,l)}var u=e.memoizedState;if(u!==null){var s=u.dehydrated;if(bc(t),a)if(t.flags&256)t.flags&=-257,t=Id(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(o(558));else if(ot||kl(e,t,n,!1),a=(n&e.childLanes)!==0,ot||a){if(il.current===null){if(l=Ke,l!==null&&(s=zo(l,n),s!==0&&s!==u.retryLane))throw u.retryLane=s,Bl(e,s),Dt(l,e,s),qc;ti()}t=Id(e,t,n)}else e=u.treeContext,Ie=ln(s.nextSibling),pt=t,Me=!0,el=null,tn=!1,e!==null&&Df(t,e),t=zs(t,l),t.flags|=134221824;return t}return e=Hn(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Sa(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(o(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Lc(e,t,n,l,a){return zl(t),n=Nc(e,t,n,l,void 0,a),l=xc(),e!==null&&!ot?(_c(e,t,a),Gn(e,t,a)):(Me&&l&&ms(t),t.flags|=1,dt(e,t,n,a),t.child)}function Fd(e,t,n,l,a,u){return zl(t),t.updateQueue=null,n=ed(t,l,n,a),Pf(e),l=xc(),e!==null&&!ot?(_c(e,t,u),Gn(e,t,u)):(Me&&l&&ms(t),t.flags|=1,dt(e,t,n,u),t.child)}function Wd(e,t,n,l,a){if(zl(t),t.stateNode===null){var u=oa,s=n.contextType;typeof s=="object"&&s!==null&&(u=gt(s)),u=new n(l,u),t.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Hc,t.stateNode=u,u._reactInternals=t,u=t.stateNode,u.props=l,u.state=t.memoizedState,u.refs={},dc(t),s=n.contextType,u.context=typeof s=="object"&&s!==null?gt(s):oa,u.state=t.memoizedState,s=n.getDerivedStateFromProps,typeof s=="function"&&(Dc(t,n,s,l),u.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(s=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),s!==u.state&&Hc.enqueueReplaceState(u,u.state,null),ou(t,l,u,a),ru(),u.state=t.memoizedState),typeof u.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){u=t.stateNode;var r=t.memoizedProps,m=Yl(n,r);u.props=m;var g=u.context,x=n.contextType;s=oa,typeof x=="object"&&x!==null&&(s=gt(x));var j=n.getDerivedStateFromProps;x=typeof j=="function"||typeof u.getSnapshotBeforeUpdate=="function",r=t.pendingProps!==r,x||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(r||g!==s)&&Ud(t,u,l,s),al=!1;var v=t.memoizedState;u.state=v,ou(t,l,u,a),ru(),g=t.memoizedState,r||v!==g||al?(typeof j=="function"&&(Dc(t,n,j,l),g=t.memoizedState),(m=al||Hd(t,n,m,l,v,g,s))?(x||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=g),u.props=l,u.state=g,u.context=s,l=m):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{u=t.stateNode,mc(e,t),s=t.memoizedProps,x=Yl(n,s),u.props=x,j=t.pendingProps,v=u.context,g=n.contextType,m=oa,typeof g=="object"&&g!==null&&(m=gt(g)),r=n.getDerivedStateFromProps,(g=typeof r=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(s!==j||v!==m)&&Ud(t,u,l,m),al=!1,v=t.memoizedState,u.state=v,ou(t,l,u,a),ru();var N=t.memoizedState;s!==j||v!==N||al||e!==null&&e.dependencies!==null&&ys(e.dependencies)?(typeof r=="function"&&(Dc(t,n,r,l),N=t.memoizedState),(x=al||Hd(t,n,x,l,v,N,m)||e!==null&&e.dependencies!==null&&ys(e.dependencies))?(g||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(l,N,m),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(l,N,m)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=N),u.props=l,u.state=N,u.context=m,l=x):(typeof u.componentDidUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),l=!1)}return u=l,Sa(e,t),l=(t.flags&128)!==0,u||l?(u=t.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:u.render(),t.flags|=1,e!==null&&l?(t.child=Ll(t,e.child,null,a),t.child=Ll(t,null,n,a)):dt(e,t,n,a),t.memoizedState=u.state,e=t.child):e=Gn(e,t,a),e}function Pd(e,t,n,l){return jl(),t.flags|=256,dt(e,t,n,l),t.child}var Vc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yc(e){return{baseLanes:e,cachePool:Yf()}}function Gc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Qt),e}function e0(e,t,n){var l=t.pendingProps,a=!1,u=(t.flags&128)!==0,s;if((s=u)||(s=e!==null&&e.memoizedState===null?!1:(Nt.current&2)!==0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(Me){if(a?cl(t):rl(),(e=Ie)?(e=xm(e,tn),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Pn!==null?{id:gn,overflow:Sn}:null,retryLane:536870912,hydrationErrors:null},n=Rf(e),n.return=t,t.child=n,pt=t,Ie=null)):e=null,e===null)throw tl(t);return Yr(e)?t.lanes=32:t.lanes=536870912,null}return u=l.children,l=l.fallback,a?(rl(),a=t.mode,u=Ds({mode:"hidden",children:u},a),l=Ol(l,a,n,null),u.return=t,l.return=t,u.sibling=l,t.child=u,l=t.child,l.memoizedState=Yc(n),l.childLanes=Gc(e,s,n),t.memoizedState=Vc,pu(null,l)):(cl(t),$c(t,u))}var r=e.memoizedState;if(r!==null){var m=r.dehydrated;if(m!==null)return sy(e,t,u,s,l,m,r,n)}return a?(rl(),a=l.fallback,u=t.mode,r=e.child,m=r.sibling,l=Hn(r,{mode:"hidden",children:l.children}),l.subtreeFlags=r.subtreeFlags&1206910976,m!==null?a=Hn(m,a):(a=Ol(a,u,n,null),a.flags|=2),a.return=t,l.return=t,l.sibling=a,t.child=l,pu(null,l),l=t.child,a=e.child.memoizedState,a===null?a=Yc(n):(u=a.cachePool,u!==null?(r=ct._currentValue,u=u.parent!==r?{parent:r,pool:r}:u):u=Yf(),a={baseLanes:a.baseLanes|n,cachePool:u}),l.memoizedState=a,l.childLanes=Gc(e,s,n),t.memoizedState=Vc,pu(e.child,l)):(cl(t),n=e.child,e=n.sibling,n=Hn(n,{mode:"visible",children:l.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function $c(e,t){return t=Ds({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ds(e,t){return e=jt(22,e,null,t),e.lanes=0,e}function Hs(e,t,n){return Ll(t,e.child,null,n),e=$c(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function sy(e,t,n,l,a,u,s,r){if(n)return t.flags&256?(cl(t),t.flags&=-257,Hs(e,t,r)):t.memoizedState!==null?(rl(),t.child=e.child,t.flags|=128,null):(rl(),u=a.fallback,s=t.mode,a=Ds({mode:"visible",children:a.children},s),u=Ol(u,s,r,null),u.flags|=2,a.return=t,u.return=t,a.sibling=u,t.child=a,Ll(t,e.child,null,r),a=t.child,a.memoizedState=Yc(r),a.childLanes=Gc(e,l,r),t.memoizedState=Vc,pu(null,a));if(cl(t),Yr(u)){if(l=u.nextSibling&&u.nextSibling.dataset,l)var m=l.dgst;return l=m,l!==""&&(a=Error(o(419)),a.stack="",a.digest=l,lu({value:a,source:null,stack:null})),Hs(e,t,r)}if(ot||kl(e,t,r,!1),l=(r&e.childLanes)!==0,ot||l){if(il.current!==null)return Hs(e,t,r);if(l=Ke,l!==null&&(a=zo(l,r),a!==0&&a!==s.retryLane))throw s.retryLane=a,Bl(e,a),Dt(l,e,a),qc;return Vr(u)||ti(),Hs(e,t,r)}return Vr(u)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Ie=ln(u.nextSibling),pt=t,Me=!0,el=null,tn=!1,e!==null&&Df(t,e),t=$c(t,a.children),t.flags|=134221824,t)}function t0(e,t,n){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),ps(e.return,t,n)}function n0(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&ws(n)===null&&(t=e),e=e.sibling}return t}function Us(e,t,n,l,a,u){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:a,treeForkCount:u}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=l,s.tail=n,s.tailMode=a,s.treeForkCount=u)}function Xc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Qc(e,t,n){var l=t.pendingProps,a=l.revealOrder,u=l.tail;l=l.children;var s=Nt.current;if(t.flags&128)return fu(t,s),null;var r=(s&2)!==0;if(r?(s=s&1|2,t.flags|=128):s&=1,fu(t,s),a==="backwards"&&e!==null?(Xc(e),dt(e,t,l,n),Xc(e)):dt(e,t,l,n),l=Me?nu:0,!r&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&t0(e,n,t);else if(e.tag===19)t0(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=n0(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,Xc(t)),Us(t,!0,a,null,u,l);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&ws(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Us(t,!0,n,null,u,l);break;case"together":Us(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:n=n0(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),Us(t,!1,a,n,u,l)}return t.child}function l0(e,t,n){var l=t.pendingProps;return nl(t,t.type,l.value),dt(e,t,l.children,n),t.child}function Gn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ml|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(kl(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(o(153));if(t.child!==null){for(e=t.child,n=Hn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Hn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Zc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ys(e)))}function iy(e,t,n){switch(t.tag){case 3:G(t,t.stateNode.containerInfo),nl(t,ct,e.memoizedState.cache),jl();break;case 27:case 5:I(t);break;case 4:G(t,t.stateNode.containerInfo);break;case 10:nl(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,bc(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return cl(t),t.flags|=128,null;l=kl(e,t,n,!1);var a=t.child.childLanes;return l||(n&a)!==0?e0(e,t,n):(cl(t),e=Gn(e,t,n),e!==null?e.sibling:null)}cl(t);break;case 19:if(t.flags&128)return Qc(e,t,n);if(a=(e.flags&128)!==0,l=(n&t.childLanes)!==0,l||(kl(e,t,n,!1),l=(n&t.childLanes)!==0),a){if(l)return Qc(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),fu(t,Nt.current),l)break;return null;case 22:return t.lanes=0,Jd(e,t,n,t.pendingProps);case 24:nl(t,ct,e.memoizedState.cache)}return Gn(e,t,n)}function a0(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ot=!0;else{if(!Zc(e,n)&&(t.flags&128)===0)return ot=!1,iy(e,t,n);ot=(e.flags&131072)!==0}else ot=!1,Me&&(t.flags&1048576)!==0&&zf(t,nu,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=Ul(t.elementType),t.type=e,typeof e=="function")ec(e)?(l=Yl(e,l),t.tag=1,t=Wd(null,t,e,l,n)):(t.tag=0,t=Lc(null,t,e,l,n));else{if(e!=null){var a=e.$$typeof;if(a===T){t.tag=11,t=Xd(null,t,e,l,n);break e}else if(a===ae){t.tag=14,t=Qd(null,t,e,l,n);break e}else if(a===W){t.tag=10,t.type=e,t=l0(null,t,n);break e}}throw t=ye(e)||e,Error(o(306,t,""))}}return t;case 0:return Lc(e,t,t.type,t.pendingProps,n);case 1:return l=t.type,a=Yl(l,t.pendingProps),Wd(e,t,l,a,n);case 3:e:{if(G(t,t.stateNode.containerInfo),e===null)throw Error(o(387));l=t.pendingProps;var u=t.memoizedState;a=u.element,mc(e,t),ou(t,l,null,n);var s=t.memoizedState;if(l=s.cache,nl(t,ct,l),l!==u.cache&&ic(t,[ct],n,!0),ru(),l=s.element,u.isDehydrated)if(u={element:l,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=u,t.memoizedState=u,t.flags&256){t=Pd(e,t,l,n);break e}else if(l!==a){a=Wt(Error(o(424)),t),lu(a),t=Pd(e,t,l,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ie=ln(e.firstChild),pt=t,Me=!0,el=null,tn=!0,n=Jf(t,null,l,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(jl(),l===a){t=Gn(e,t,n);break e}dt(e,t,l,n)}t=t.child}return t;case 26:return Sa(e,t),e===null?(n=Cm(t.type,null,t.pendingProps,null))?t.memoizedState=n:Me||(t.stateNode=cm(t.type,t.pendingProps,At.current,t)):t.memoizedState=Cm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return I(t),e===null&&Me&&(l=t.stateNode=Em(t.type,t.pendingProps,At.current),pt=t,tn=!0,a=Ie,vl(t.type)?(Gr=a,Ie=ln(l.firstChild)):Ie=a),dt(e,t,t.pendingProps.children,n),Sa(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Me&&((a=l=Ie)&&(l=tv(l,t.type,t.pendingProps,tn),l!==null?(t.stateNode=l,pt=t,Ie=ln(l.firstChild),tn=!1,a=!0):a=!1),a||tl(t)),I(t),a=t.type,u=t.pendingProps,s=e!==null?e.memoizedProps:null,l=u.children,kr(a,u)?l=null:s!==null&&kr(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Nc(e,t,Ip,null,null,n),Ua._currentValue=a),Sa(e,t),dt(e,t,l,n),t.child;case 6:return e===null&&Me&&((e=n=Ie)&&(n=nv(n,t.pendingProps,tn),n!==null?(t.stateNode=n,pt=t,Ie=null,e=!0):e=!1),e||tl(t)),null;case 13:return e0(e,t,n);case 4:return G(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=Ll(t,null,l,n):dt(e,t,l,n),t.child;case 11:return Xd(e,t,t.type,t.pendingProps,n);case 7:return l=t.pendingProps,Sa(e,t),dt(e,t,l,n),t.child;case 8:return dt(e,t,t.pendingProps.children,n),t.child;case 12:return dt(e,t,t.pendingProps.children,n),t.child;case 10:return l0(e,t,n);case 9:return a=t.type._context,l=t.pendingProps.children,zl(t),a=gt(a),l=l(a),t.flags|=1,dt(e,t,l,n),t.child;case 14:return Qd(e,t,t.type,t.pendingProps,n);case 15:return Zd(e,t,t.type,t.pendingProps,n);case 19:return Qc(e,t,n);case 31:return uy(e,t,n);case 22:return Jd(e,t,n,t.pendingProps);case 24:return zl(t),l=gt(ct),e===null?(a=oc(),a===null&&(a=Ke,u=cc(),a.pooledCache=u,u.refCount++,u!==null&&(a.pooledCacheLanes|=n),a=u),t.memoizedState={parent:l,cache:a},dc(t),nl(t,ct,a)):((e.lanes&n)!==0&&(mc(e,t),ou(t,null,null,n),ru()),a=e.memoizedState,u=t.memoizedState,a.parent!==l?(a={parent:l,cache:l},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),nl(t,ct,l)):(l=u.cache,nl(t,ct,l),l!==a.cache&&ic(t,[ct],n,!0))),dt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:Me&&ms(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:Sa(e,t),dt(e,t,l.children,n),t.child;case 29:throw t.pendingProps}throw Error(o(156,t.tag))}function $n(e){e.flags|=4}function Jc(e,t,n,l,a){var u;if((u=(e.mode&32)!==0)&&(u=n===null?Rm(t,l):Rm(t,l)&&(l.src!==n.src||l.srcSet!==n.srcSet)),u){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(q0())e.flags|=8192;else throw ql=Ss,fc}else e.flags&=-16777217}function u0(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!km(t))if(q0())e.flags|=8192;else throw ql=Ss,fc}function qs(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?jo():536870912,e.lanes|=t,Ea|=t)}function yu(e,t){if(!Me)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Fe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,l=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags&1206910976,l|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags,l|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=l,e.childLanes=n,t}function cy(e,t,n){var l=t.pendingProps;switch(lc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Fe(t),null;case 1:return Fe(t),null;case 3:return n=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Ln(ct),Xe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ma(t)?$n(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,uc())),Fe(t),null;case 26:var a=t.type,u=t.memoizedState;return e===null?($n(t),u!==null?(Fe(t),u0(t,u)):(Fe(t),Jc(t,a,null,l,n))):u?u!==e.memoizedState?($n(t),Fe(t),u0(t,u)):(Fe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&$n(t),Fe(t),Jc(t,a,e,l,n)),null;case 27:if(ee(t),n=At.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&$n(t);else{if(!l){if(t.stateNode===null)throw Error(o(166));return Fe(t),t.subtreeFlags&=-33554433,null}e=et.current,ma(t)?Hf(t):(e=Em(a,l,n),t.stateNode=e,$n(t))}return Fe(t),t.subtreeFlags&=-33554433,null;case 5:if(ee(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&$n(t);else{if(!l){if(t.stateNode===null)throw Error(o(166));return Fe(t),t.subtreeFlags&=-33554433,null}if(u=et.current,ma(t))Hf(t);else{var s=Mu(At.current);switch(u){case 1:u=s.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:u=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":u=s.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":u=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":u=s.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof l.is=="string"?s.createElement("select",{is:l.is}):s.createElement("select"),l.multiple?u.multiple=!0:l.size&&(u.size=l.size);break;default:u=typeof l.is=="string"?s.createElement(a,{is:l.is}):s.createElement(a)}}u[bt]=t,u[Ot]=l;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)u.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=u;e:switch(_t(u,a,l),a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&$n(t)}}return Fe(t),t.subtreeFlags&=-33554433,Jc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&$n(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(o(166));if(e=At.current,ma(t)){if(e=t.stateNode,n=t.memoizedProps,l=null,a=pt,a!==null)switch(a.tag){case 27:case 5:l=a.memoizedProps}e[bt]=t,e=!!(e.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||am(e.nodeValue,n)),e||tl(t,!0)}else e=Mu(e).createTextNode(l),e[bt]=t,t.stateNode=e}return Fe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(l=ma(t),n!==null){if(e===null){if(!l)throw Error(o(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(557));e[bt]=t}else jl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Fe(t),e=!1}else n=uc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Gt(t),t):(Gt(t),null);if((t.flags&128)!==0)throw Error(o(558))}return Fe(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ma(t),l!==null&&l.dehydrated!==null){if(e===null){if(!a)throw Error(o(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(o(317));a[bt]=t}else jl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Fe(t),a=!1}else a=uc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Gt(t),t):(Gt(t),null)}return Gt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=l!==null,e=e!==null&&e.memoizedState!==null,n&&(l=t.child,a=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(a=l.alternate.memoizedState.cachePool.pool),u=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),u!==a&&(l.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),qs(t,t.updateQueue),Fe(t),null);case 4:return Xe(),e===null&&Cr(t.stateNode.containerInfo),t.flags|=67108864,Fe(t),null;case 10:return Ln(t.type),Fe(t),null;case 19:if(gc(t),l=t.memoizedState,l===null)return Fe(t),null;if(a=(t.flags&128)!==0,u=l.rendering,u===null)if(a)yu(l,!1);else{if(at!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=ws(e),u!==null){for(t.flags|=128,yu(l,!1),e=u.updateQueue,t.updateQueue=e,qs(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)jf(n,e),n=n.sibling;return fu(t,Nt.current&1|2),Me&&Un(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&Ut()>Fs&&(t.flags|=128,a=!0,yu(l,!1),t.lanes=4194304)}else{if(!a)if(e=ws(u),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,qs(t,e),yu(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!u.alternate&&!Me)return Fe(t),null}else 2*Ut()-l.renderingStartTime>Fs&&n!==536870912&&(t.flags|=128,a=!0,yu(l,!1),t.lanes=4194304);l.isBackwards?(u.sibling=t.child,t.child=u):(e=l.last,e!==null?e.sibling=u:t.child=u,l.last=u)}if(l.tail!==null){e=l.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=Ut(),e.sibling=null,u=Nt.current,u=a?u&1|2:u&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!n||Me?fu(t,u):(n=u,ge(St,t),ge(Nt,n),Et===null&&(Et=t)),Me&&Un(t,l.treeForkCount),e}return Fe(t),null;case 22:case 23:return Gt(t),vc(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(n&536870912)!==0&&(t.flags&128)===0&&(Fe(t),t.subtreeFlags&6&&(t.flags|=8192)):Fe(t),n=t.updateQueue,n!==null&&qs(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==n&&(t.flags|=2048),e!==null&&Ae(Hl),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ln(ct),Fe(t),null;case 25:return null;case 30:return t.flags|=33554432,Fe(t),null}throw Error(o(156,t.tag))}function ry(e,t){switch(lc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ln(ct),Xe(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ee(t),null;case 31:if(t.memoizedState!==null){if(Gt(t),t.alternate===null)throw Error(o(340));jl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Gt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(o(340));jl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return gc(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Xe(),null;case 10:return Ln(t.type),null;case 22:case 23:return Gt(t),vc(),e!==null&&Ae(Hl),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ln(ct),null;case 25:return null;default:return null}}function s0(e,t){switch(lc(t),t.tag){case 3:Ln(ct),Xe();break;case 26:case 27:case 5:ee(t);break;case 4:Xe();break;case 31:t.memoizedState!==null&&Gt(t);break;case 13:Gt(t);break;case 19:gc(t);break;case 10:Ln(t.type);break;case 22:case 23:Gt(t),vc(),e!==null&&Ae(Hl);break;case 24:Ln(ct)}}function vu(e,t){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var a=l.next;n=a;do{if((n.tag&e)===e){l=void 0;var u=n.create,s=n.inst;l=u(),s.destroy=l}n=n.next}while(n!==a)}}catch(r){Ve(t,t.return,r)}}function ol(e,t,n){try{var l=t.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var u=a.next;l=u;do{if((l.tag&e)===e){var s=l.inst,r=s.destroy;if(r!==void 0){s.destroy=void 0,a=t;var m=n,g=r;try{g()}catch(x){Ve(a,m,x)}}}l=l.next}while(l!==u)}}catch(x){Ve(t,t.return,x)}}function i0(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{If(t,n)}catch(l){Ve(e,e.return,l)}}}function c0(e,t,n){n.props=Yl(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(l){Ve(e,t,l)}}function Nn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var a=e.stateNode,u=zn(e.memoizedProps,a);(a.ref===null||a.ref.name!==u)&&(a.ref=pm(u)),l=a.ref;break;case 7:if(e.stateNode===null){var s=new Jt(e);y(e.child,!1,Py,s,void 0,void 0),e.stateNode=s}l=e.stateNode;break;default:l=e.stateNode}typeof n=="function"?e.refCleanup=n(l):n.current=l}}catch(r){Ve(e,t,r)}}function xt(e,t){var n=e.ref,l=e.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(a){Ve(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){Ve(e,t,a)}else n.current=null}function Ls(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Nm(e.stateNode,t[n])}function r0(e){for(var t=e.return;t!==null&&(Ic(t)&&Nm(e.stateNode,t.stateNode),!Kc(t));)t=t.return}function bu(e){for(var t=e.return;t!==null&&(Ic(t)&&ev(e.stateNode,t.stateNode),!Kc(t));)t=t.return}function Kc(e){return e.tag===5||e.tag===3||e.tag===27}function Ic(e){return e&&e.tag===7&&e.stateNode!==null}function Fc(e){var t=e.type,n=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break e;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(a){Ve(e,e.return,a)}}function Wc(e,t,n){try{var l=e.stateNode;zy(l,e.type,n,t),l[Ot]=t}catch(a){Ve(e,e.return,a)}}function o0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&vl(e.type)||e.tag===4}function Pc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||o0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&vl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function er(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=bn)),Ls(e,l),He=!0;else if(a!==4&&(a===27&&(Ls(e,l),l=null,vl(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(er(e,t,n,l),e=e.sibling;e!==null;)er(e,t,n,l),e=e.sibling}function Vs(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),Ls(e,l),He=!0;else if(a!==4&&(a===27&&(Ls(e,l),l=null,vl(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Vs(e,t,n,l),e=e.sibling;e!==null;)Vs(e,t,n,l),e=e.sibling}function f0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var l=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);_t(t,l,n),t[bt]=e,t[Ot]=n}catch(u){Ve(e,e.return,u)}}var Ys=!1,$t=null;function d0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ys=!0)}var xn=null;function m0(){var e=xn;return xn=null,e}var Rt=0;function Na(e,t,n,l,a){return Rt=0,h0(e.child,t,n,l,a)}function h0(e,t,n,l,a){for(var u=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(l!==null){var r=Hr(s);l.push(r),r.view&&(u=!0)}else u||Hr(s).view&&(u=!0);Ys=!0,mm(s,Rt===0?t:t+"_"+Rt,n),Rt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||h0(e.child,t,n,l,a)&&(u=!0));e=e.sibling}return u}function _n(e,t){for(;e!==null;)e.tag===5?hm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||_n(e.child,t)),e=e.sibling}function Gs(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Gs(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(o(544));var n=t.name;t=Dn(t.default,t.share),t!=="none"&&(Na(e,n,t,null,!1)||_n(e.child,!1))}e=e.sibling}}function tr(e,t){if(e.tag===30){var n=e.stateNode,l=e.memoizedProps,a=zn(l,n),u=Dn(l.default,n.paired?l.share:l.enter);u!=="none"?Na(e,a,u,null,!1)?(Gs(e),n.paired||t||Ca(e,l.onEnter)):_n(e.child,!1):Gs(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)tr(e,t),e=e.sibling;else Gs(e)}function nr(e){if($t!==null&&$t.size!==0){var t=$t;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,l=n.name;if(l!=null&&l!=="auto"){var a=t.get(l);if(a!==void 0){var u=Dn(n.default,n.share);if(u!=="none"&&(Na(e,l,u,null,!1)?(u=e.stateNode,a.paired=u,u.paired=a,Ca(e,n.onShare)):_n(e.child,!1)),t.delete(l),t.size===0)break}}}nr(e)}e=e.sibling}}}function lr(e){if(e.tag===30){var t=e.memoizedProps,n=zn(t,e.stateNode),l=$t!==null?$t.get(n):void 0,a=Dn(t.default,l!==void 0?t.share:t.exit);a!=="none"&&(Na(e,n,a,null,!1)?l!==void 0?(a=e.stateNode,l.paired=a,a.paired=l,$t.delete(n),Ca(e,t.onShare)):Ca(e,t.onExit):_n(e.child,!1)),$t!==null&&nr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)lr(e),e=e.sibling;else $t!==null&&nr(e)}function p0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=zn(t,e.stateNode);t=Dn(t.default,t.update),e.flags&=-5,t!=="none"&&Na(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&p0(e);e=e.sibling}}function ar(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,_n(e.child,!1))}ar(e)}e=e.sibling}}function $s(e){if(e.tag===30)e.stateNode.paired=null,_n(e.child,!1),ar(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)$s(e),e=e.sibling;else ar(e)}function y0(e){for(e=e.child;e!==null;)e.tag===30?_n(e.child,!1):(e.subtreeFlags&33554432)!==0&&y0(e),e=e.sibling}function ur(e,t,n,l,a,u,s){for(var r=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(u!==null&&Rt<u.length){var g=u[Rt],x=Hr(m);(g.view||x.view)&&(r=!0);var j;if(j=(e.flags&4)===0)if(x.clip)j=!0;else{j=g.rect;var v=x.rect;j=j.y!==v.y||j.x!==v.x||j.height!==v.height||j.width!==v.width}j&&(e.flags|=4),x.abs?x=!g.abs:(g=g.rect,x=x.rect,x=g.height!==x.height||g.width!==x.width),x&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&mm(m,Rt===0?n:n+"_"+Rt,a),r&&(e.flags&4)!==0||(xn===null&&(xn=[]),xn.push(m,Rt===0?l:l+"_"+Rt,t.memoizedProps)),Rt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&s?e.flags|=t.flags&32:ur(e,t.child,n,l,a,u,s)&&(r=!0));t=t.sibling}return r}function v0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,l=e.stateNode,a=zn(n,l),u=Dn(n.default,n.update),s;s=e.memoizedState,e.memoizedState=null,l=e;var r=e.child;Rt=0,a=ur(l,r,a,a,u,s,!1),(e.flags&4)!==0&&a&&Ca(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&v0(e);e=e.sibling}}var yt=!1,qe=!1,wn=!1,sr=!1,b0=typeof WeakSet=="function"?WeakSet:Set,vt=null,En=!1,gu=!1,Xs=!1,ir=!1;function oy(e,t,n){if(e=e.containerInfo,jr=qa,e=xf(e),Zi(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var u=a.anchorOffset,s=a.focusNode;a=a.focusOffset;try{l.nodeType,s.nodeType}catch{l=null;break e}var r=0,m=-1,g=-1,x=0,j=0,v=e,N=null;t:for(;;){for(var Z;v!==l||u!==0&&v.nodeType!==3||(m=r+u),v!==s||a!==0&&v.nodeType!==3||(g=r+a),v.nodeType===3&&(r+=v.nodeValue.length),(Z=v.firstChild)!==null;)N=v,v=Z;for(;;){if(v===e)break t;if(N===l&&++x===u&&(m=r),N===s&&++j===a&&(g=r),(Z=v.nextSibling)!==null)break;v=N,N=v.parentNode}v=Z}l=m===-1||g===-1?null:{start:m,end:g}}else l=null}l=l||{start:0,end:0}}else l=null;for(Rr={focusedElem:e,selectionRange:l},qa=!1,n=(n&335544064)===n,vt=t,t=n?9270:1024;vt!==null;){if(e=vt,n&&(l=e.deletions,l!==null))for(u=0;u<l.length;u++)n&&lr(l[u]);if(e.alternate===null&&(e.flags&2)!==0)n&&d0(e),Qs(n);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&n&&lr(l),Qs(n);continue}else if(l!==null&&l.memoizedState!==null){n&&d0(e),Qs(n);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,vt=l):(n&&p0(e),Qs(n))}}$t=null}function Qs(e){for(;vt!==null;){var t=vt,n=e,l=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&l!==null){n=void 0,a=l.memoizedProps,l=l.memoizedState;var u=t.stateNode;try{var s=Yl(t.type,a);n=u.getSnapshotBeforeUpdate(s,l),u.__reactInternalSnapshotBeforeUpdate=n}catch(r){Ve(t,t.return,r)}}break;case 3:if((a&1024)!==0){if(l=t.stateNode.containerInfo,n=l.nodeType,n===9)Lr(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Lr(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&l!==null&&(n=zn(l.memoizedProps,l.stateNode),a=t.memoizedProps,a=Dn(a.default,a.update),a!=="none"&&Na(l,n,a,l.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(o(163))}if(l=t.sibling,l!==null){l.return=t.return,vt=l;break}vt=t.return}}function g0(e,t,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:An(e,n),l&4&&vu(5,n);break;case 1:if(An(e,n),l&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(s){Ve(n,n.return,s)}else{var a=Yl(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Ve(n,n.return,s)}}l&64&&i0(n),l&512&&Nn(n,n.return);break;case 3:if(An(e,n),l&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{If(e,t)}catch(s){Ve(n,n.return,s)}}break;case 27:t===null&&l&4&&f0(n);case 26:case 5:An(e,n),t===null&&l&4&&Fc(n),l&512&&Nn(n,n.return);break;case 12:An(e,n);break;case 31:An(e,n),l&4&&_0(e,n);break;case 13:An(e,n),l&4&&w0(e,n),l&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=xy.bind(null,n),lv(e,n))));break;case 22:if(l=n.memoizedState!==null||yt,!l){var u=t!==null&&t.memoizedState!==null||qe;t=yt,a=qe,yt=l,(qe=u)&&!a?(l=2,(n.subtreeFlags&8772)!==0&&(l|=1),hn(e,n,l)):An(e,n),yt=t,qe=a}break;case 30:An(e,n),l&512&&Nn(n,n.return);break;case 7:l&512&&Nn(n,n.return);default:An(e,n)}}function cr(e,t){for(e=e.child;e!==null;)S0(e,t),e=e.sibling}function S0(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var l=n.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var a=e.stateNode,u=e.memoizedProps.style,s=u!=null&&u.hasOwnProperty("display")?u.display:null;a.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(m){Ve(e,e.return,m)}rr(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,He=!0}catch(m){Ve(e,e.return,m)}break;case 18:try{var r=e.stateNode;t?dm(r,!0):dm(e.stateNode,!1)}catch(m){Ve(e,e.return,m)}break;case 22:case 23:e.memoizedState===null&&cr(e,t);break;default:cr(e,t)}}function rr(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,l=t;switch(n.tag){case 4:S0(n,l);break e;case 22:n.memoizedState===null&&rr(n,l);break e;default:rr(n,l)}}e=e.sibling}}function N0(e){var t=e.alternate;t!==null&&(e.alternate=null,N0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Fu(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Pe=null,kt=!1;function dn(e,t,n){for(n=n.child;n!==null;)x0(e,t,n),n=n.sibling}function x0(e,t,n){if(qt&&typeof qt.onCommitFiberUnmount=="function")try{qt.onCommitFiberUnmount(Ya,n)}catch{}switch(n.tag){case 26:qe||xt(n,t),dn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!qe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:qe||xt(n,t),bu(n);var l=Pe,a=kt;vl(n.type)&&(Pe=n.stateNode,kt=!1),dn(e,t,n),Am(n.stateNode,n.type,n.memoizedProps),Pe=l,kt=a;break;case 5:qe||xt(n,t),bu(n);case 6:if(n.tag===6&&bu(n),l=Pe,a=kt,Pe=null,dn(e,t,n),Pe=l,kt=a,Pe!==null)if(kt)try{(Pe.nodeType===9?Pe.body:Pe.nodeName==="HTML"?Pe.ownerDocument.body:Pe).removeChild(n.stateNode),He=!0}catch(u){Ve(n,t,u)}else try{Pe.removeChild(n.stateNode),He=!0}catch(u){Ve(n,t,u)}break;case 18:Pe!==null&&(kt?(e=Pe,fm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),La(e)):fm(Pe,n.stateNode));break;case 4:l=Pe,a=kt,Pe=n.stateNode.containerInfo,kt=!0,dn(e,t,n),Pe=l,kt=a;break;case 0:case 11:case 14:case 15:ol(2,n,t),qe||ol(4,n,t),dn(e,t,n);break;case 1:qe||(xt(n,t),l=n.stateNode,typeof l.componentWillUnmount=="function"&&c0(n,t,l)),dn(e,t,n);break;case 21:dn(e,t,n);break;case 22:qe=(l=qe)||n.memoizedState!==null,dn(e,t,n),qe=l;break;case 30:xt(n,t),dn(e,t,n);break;case 7:qe||xt(n,t),dn(e,t,n);break;default:dn(e,t,n)}}function _0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{La(e)}catch(n){Ve(t,t.return,n)}}}function w0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{La(e)}catch(n){Ve(t,t.return,n)}}function fy(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new b0),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new b0),t;default:throw Error(o(435,e.tag))}}function Zs(e,t){var n=fy(e);t.forEach(function(l){if(!n.has(l)){n.add(l);var a=_y.bind(null,e,l);l.then(a,a)}})}function Ct(e,t,n){var l=t.deletions;if(l!==null)for(var a=0;a<l.length;a++){var u=l[a],s=e,r=t,m=r;e:for(;m!==null;){switch(m.tag){case 27:if(vl(m.type)){Pe=m.stateNode,kt=!1;break e}break;case 5:Pe=m.stateNode,kt=!1;break e;case 3:case 4:Pe=m.stateNode.containerInfo,kt=!0;break e}m=m.return}if(Pe===null)throw Error(o(160));x0(s,r,u),Pe=null,kt=!1,s=u.alternate,s!==null&&(s.return=null),u.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)E0(t,e,n),t=t.sibling}var mn=null;function E0(e,t,n){var l=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var u=0;u<l.length;u++){var s=l[u];s.ref.impl=s.nextImpl}Ct(t,e,n),Bt(e),a&4&&(ol(3,e,e.return),vu(3,e),ol(5,e,e.return));break;case 1:Ct(t,e,n),Bt(e),a&512&&(qe||l===null||xt(l,l.return)),a&64&&yt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(u=mn,Ct(t,e,n),Bt(e),a&512&&(qe||l===null||xt(l,l.return)),a&4)if(a=l!==null?l.memoizedState:null,n=e.memoizedState,l===null)if(n===null)if(e.stateNode===null)if(yt)e.stateNode=cm(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=u.ownerDocument||u;t:switch(t){case"title":l=a.getElementsByTagName("title")[0],(!l||l[Xa]||l[bt]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(t),a.head.insertBefore(l,a.querySelector("head > title"))),_t(l,t,n),l[bt]=e,ht(l),t=l;break e;case"link":if(u=jm("link","href",a).get(t+(n.href||""))){for(s=0;s<u.length;s++)if(l=u[s],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){u.splice(s,1);break t}}l=a.createElement(t),_t(l,t,n),a.head.appendChild(l);break;case"meta":if(u=jm("meta","content",a).get(t+(n.content||""))){for(s=0;s<u.length;s++)if(l=u[s],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){u.splice(s,1);break t}}l=a.createElement(t),_t(l,t,n),a.head.appendChild(l);break;default:throw Error(o(468,t))}l[bt]=e,ht(l),t=l}e.stateNode=t}else yt||Zr(u,e.type,e.stateNode);else e.stateNode=Om(u,n,e.memoizedProps);else a!==n?(a===null?(t=l.stateNode,t===null||qe||t.parentNode.removeChild(t)):a.count--,n===null?yt||Zr(u,e.type,e.stateNode):Om(u,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Wc(e,e.memoizedProps,l.memoizedProps);break;case 27:Ct(t,e,n),Bt(e),a&512&&(qe||l===null||xt(l,l.return)),l!==null&&a&4&&Wc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(u=wn,wn=!1,Ct(t,e,n),wn=u,Bt(e),a&512&&(qe||l===null||xt(l,l.return)),e.flags&32){t=e.stateNode;try{la(t,""),He=!0}catch(x){Ve(e,e.return,x)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Wc(e,t,l!==null?l.memoizedProps:t)),a&1024&&(sr=!0);break;case 6:if(Ct(t,e,n),Bt(e),a&4){if(e.stateNode===null)throw Error(o(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,He=!0}catch(x){Ve(e,e.return,x)}}break;case 3:if(He=!1,ci=null,u=mn,mn=Tu(t.containerInfo),Ct(t,e,n),mn=u,Bt(e),a&4&&l!==null&&l.memoizedState.isDehydrated)try{La(t.containerInfo)}catch(x){Ve(e,e.return,x)}sr&&(sr=!1,A0(e)),He=!1;break;case 4:a=wn,wn=yt,l=Xo(),u=mn,mn=Tu(e.stateNode.containerInfo),Ct(t,e,n),Bt(e),mn=u,He&&gu&&(Xs=!0),He=l,wn=a;break;case 12:Ct(t,e,n),Bt(e);break;case 31:Ct(t,e,n),Bt(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Zs(e,t)));break;case 13:Ct(t,e,n),Bt(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Is=Ut()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Zs(e,t)));break;case 22:u=e.memoizedState!==null,s=l!==null&&l.memoizedState!==null;var r=yt,m=qe,g=wn;yt=r||u,wn=g||u,qe=m||s,Ct(t,e,n),qe=m,wn=g,yt=r,Bt(e),a&8192&&(t=e.stateNode,t._visibility=u?t._visibility&-2:t._visibility|1,!u||l===null||s||yt||qe||(t=s||qe,n=yt,l=qe,yt=u||yt,qe=t,fl(e,2),yt=n,qe=l),!u&&wn||cr(e,u)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Zs(e,n))));break;case 19:Ct(t,e,n),Bt(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Zs(e,t)));break;case 30:a&512&&(qe||l===null||xt(l,l.return)),a=Xo(),u=gu,s=(n&335544064)===n,r=e.memoizedProps,gu=s&&Dn(r.default,r.update)!=="none",Ct(t,e,n),Bt(e),s&&l!==null&&He&&(e.flags|=4),gu=u,He=a;break;case 21:break;case 7:a&512&&(qe||l===null||xt(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:Ct(t,e,n),Bt(e)}}function Bt(e){var t=e.flags;if(t&2){try{for(var n,l=e.return;l!==null;){if(o0(l)){n=l;break}l=l.return}l=null;for(var a=e.return;a!==null;){if(Ic(a)){var u=a.stateNode;l===null?l=[u]:l.push(u)}if(Kc(a))break;a=a.return}var s=l;if(n==null)throw Error(o(160));switch(n.tag){case 27:var r=n.stateNode,m=Pc(e);Vs(e,m,r,s);break;case 5:var g=n.stateNode;n.flags&32&&(la(g,""),n.flags&=-33);var x=Pc(e);Vs(e,x,g,s);break;case 3:case 4:var j=n.stateNode.containerInfo,v=Pc(e);er(e,v,j,s);break;default:throw Error(o(161))}}catch(N){Ve(e,e.return,N)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function A0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;A0(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,qa=!0,t.reset(),qa=!1),e=e.sibling}}function xa(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)M0(t,e),t=t.sibling;else v0(t)}function M0(e,t){var n=e.alternate;if(n===null)tr(e,!1);else switch(e.tag){case 3:if(ir=En=!1,m0(),xa(t,e),!En&&!Xs){if(e=xn,e!==null)for(var l=0;l<e.length;l+=3){n=e[l];var a=e[l+1];hm(n,e[l+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ir=!0}xn=null;break;case 5:xa(t,e);break;case 4:l=En,En=!1,xa(t,e),En&&(Xs=!0),En=l;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?tr(e,!1):xa(t,e));break;case 30:l=En,a=m0(),En=!1,xa(t,e),En&&(e.flags|=4);var u=e.memoizedProps,s=e.stateNode;t=zn(u,s),s=zn(n.memoizedProps,s);var r=Dn(u.default,u.update);r==="none"?t=!1:(u=n.memoizedState,n.memoizedState=null,n=e.child,Rt=0,t=ur(e,n,t,s,r,u,!0),Rt!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Ca(e,e.memoizedProps.onUpdate),xn=a):a!==null&&(a.push.apply(a,xn),xn=a),En=(e.flags&32)!==0?!0:l;break;default:xa(t,e)}}function An(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)g0(e,t.alternate,t),t=t.sibling}function fl(e,t){for(e=e.child;e!==null;){var n=e,l=t;switch(n.tag){case 0:case 11:case 14:case 15:ol(4,n,n.return),fl(n,l);break;case 1:xt(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&c0(n,n.return,a),fl(n,l);break;case 27:(l&2)!==0&&Am(n.stateNode,n.type,n.memoizedProps);case 5:xt(n,n.return),n.tag!==5&&n.tag!==27||bu(n),fl(n,l);break;case 6:bu(n);break;case 26:xt(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||qe||a.parentNode.removeChild(a),fl(n,l);break;case 22:n.memoizedState===null&&fl(n,l);break;case 30:xt(n,n.return),fl(n,l);break;case 7:xt(n,n.return);default:fl(n,l)}e=e.sibling}}function hn(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var l=t.alternate,a=e,u=t,s=u.flags,r=(n&1)!==0;switch(u.tag){case 0:case 11:case 15:hn(a,u,n),vu(4,u);break;case 1:if(hn(a,u,n),l=u,a=l.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(x){Ve(l,l.return,x)}if(l=u,a=l.updateQueue,a!==null){var m=l.stateNode;try{var g=a.shared.hiddenCallbacks;if(g!==null)for(a.shared.hiddenCallbacks=null,a=0;a<g.length;a++)Kf(g[a],m)}catch(x){Ve(l,l.return,x)}}r&&s&64&&i0(u),Nn(u,u.return);break;case 27:(n&2)!==0&&f0(u);case 5:u.tag!==5&&u.tag!==27||r0(u),hn(a,u,n),r&&l===null&&s&4&&Fc(u),Nn(u,u.return);break;case 6:r0(u);break;case 26:m=u.stateNode,u.memoizedState!==null||m===null||yt||Zr(Tu(m.ownerDocument),u.type,m),hn(a,u,n),r&&l===null&&s&4&&Fc(u),Nn(u,u.return);break;case 12:hn(a,u,n);break;case 31:hn(a,u,n),r&&s&4&&_0(a,u);break;case 13:hn(a,u,n),r&&s&4&&w0(a,u);break;case 22:u.memoizedState===null&&hn(a,u,n),Nn(u,u.return);break;case 30:hn(a,u,n),Nn(u,u.return);break;case 7:Nn(u,u.return);default:hn(a,u,n)}t=t.sibling}}function or(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&au(n))}function fr(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&au(e))}function nn(e,t,n,l){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)T0(e,t,n,l),t=t.sibling;else a&&y0(t)}function T0(e,t,n,l){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&$s(t);var u=t.flags;switch(t.tag){case 0:case 11:case 15:nn(e,t,n,l),u&2048&&vu(9,t);break;case 1:nn(e,t,n,l);break;case 3:nn(e,t,n,l),a&&ir&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,t.alternate!==null&&(u=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==u&&(t.refCount++,u!=null&&au(u)));break;case 12:if(u&2048){nn(e,t,n,l),u=t.stateNode;try{var s=t.memoizedProps,r=s.id,m=s.onPostCommit;typeof m=="function"&&m(r,t.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(g){Ve(t,t.return,g)}}else nn(e,t,n,l);break;case 31:nn(e,t,n,l);break;case 13:nn(e,t,n,l);break;case 23:break;case 22:s=t.stateNode,r=t.alternate,t.memoizedState!==null?(a&&r!==null&&r.memoizedState===null&&$s(r),s._visibility&2?nn(e,t,n,l):Su(e,t)):(a&&r!==null&&r.memoizedState!==null&&$s(t),s._visibility&2?nn(e,t,n,l):(s._visibility|=2,_a(e,t,n,l,(t.subtreeFlags&10256)!==0||!1))),u&2048&&or(r,t);break;case 24:nn(e,t,n,l),u&2048&&fr(t.alternate,t);break;case 30:a&&(u=t.alternate,u!==null&&(_n(u.child,!0),_n(t.child,!0))),nn(e,t,n,l);break;default:nn(e,t,n,l)}}function _a(e,t,n,l,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var u=e,s=t,r=n,m=l,g=s.flags;switch(s.tag){case 0:case 11:case 15:_a(u,s,r,m,a),vu(8,s);break;case 23:break;case 22:var x=s.stateNode;s.memoizedState!==null?x._visibility&2?_a(u,s,r,m,a):Su(u,s):(x._visibility|=2,_a(u,s,r,m,a)),a&&g&2048&&or(s.alternate,s);break;case 24:_a(u,s,r,m,a),a&&g&2048&&fr(s.alternate,s);break;default:_a(u,s,r,m,a)}t=t.sibling}}function Su(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,l=t,a=l.flags;switch(l.tag){case 22:Su(n,l),a&2048&&or(l.alternate,l);break;case 24:Su(n,l),a&2048&&fr(l.alternate,l);break;default:Su(n,l)}t=t.sibling}}var Gl=8192;function $l(e,t,n){if(e.subtreeFlags&Gl)for(e=e.child;e!==null;)C0(e,t,n),e=e.sibling}function C0(e,t,n){switch(e.tag){case 26:$l(e,t,n),e.flags&Gl&&(e.memoizedState!==null?vv(n,mn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Dm(n,e)));break;case 5:$l(e,t,n),e.flags&Gl&&(e=e.stateNode,(t&335544128)===t&&Dm(n,e));break;case 3:case 4:var l=mn;mn=Tu(e.stateNode.containerInfo),$l(e,t,n),mn=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Gl,Gl=16777216,$l(e,t,n),Gl=l):$l(e,t,n));break;case 30:if((e.flags&Gl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var a=e.stateNode;a.paired=null,$t===null&&($t=new Map),$t.set(l,a)}$l(e,t,n);break;default:$l(e,t,n)}}function B0(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Nu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];vt=l,j0(l,e)}B0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)O0(e),e=e.sibling}function O0(e){switch(e.tag){case 0:case 11:case 15:Nu(e),e.flags&2048&&ol(9,e,e.return);break;case 3:Nu(e);break;case 12:Nu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Js(e)):Nu(e);break;default:Nu(e)}}function Js(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];vt=l,j0(l,e)}B0(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ol(8,t,t.return),Js(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Js(t));break;default:Js(t)}e=e.sibling}}function j0(e,t){for(;vt!==null;){var n=vt;switch(n.tag){case 0:case 11:case 15:ol(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:au(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,vt=l;else e:for(n=e;vt!==null;){l=vt;var a=l.sibling,u=l.return;if(N0(l),l===n){vt=null;break e}if(a!==null){a.return=u,vt=a;break e}vt=u}}}var dy={getCacheForType:function(e){var t=gt(ct),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return gt(ct).controller.signal}},my=typeof WeakMap=="function"?WeakMap:Map,Ue=0,Ke=null,Oe=null,Re=0,Le=0,Xt=null,dl=!1,wa=!1,dr=!1,Xn=0,at=0,ml=0,Xl=0,Ks=0,Qt=0,Ea=0,xu=null,zt=null,mr=!1,Is=0,R0=0,Fs=1/0,Ws=null,hl=null,nt=0,pn=null,Ql=null,Mn=0,hr=0,pr=null,k0=null,Aa=null,Ma=null,Ta=null,_u=0,Ps=null;function Zt(){return(Ue&2)!==0&&Re!==0?Re&-Re:K.T!==null?Er():Do()}function z0(){if(Qt===0)if((Re&536870912)===0||Me){var e=Zu;Zu<<=1,(Zu&3932160)===0&&(Zu=262144),Qt=e}else Qt=536870912;return e=St.current,e!==null&&(e.flags|=32),Qt}function Ca(e,t){if(t!=null){var n=e.stateNode,l=n.ref;l===null&&(l=n.ref=pm(zn(e.memoizedProps,n))),Ma===null&&(Ma=[]),Ma.push(t.bind(null,l))}}function Dt(e,t,n){(e===Ke&&(Le===2||Le===9)||e.cancelPendingCommit!==null)&&(Ba(e,0),pl(e,Re,Qt,!1)),$a(e,n),((Ue&2)===0||e!==Ke)&&(e===Ke&&((Ue&2)===0&&(Xl|=n),at===4&&pl(e,Re,Qt,!1)),Tn(e))}function D0(e,t,n){if((Ue&6)!==0)throw Error(o(327));var l=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Ga(e,t),a=l?yy(e,t):vr(e,t,!0),u=l;do{if(a===0){wa&&!l&&pl(e,t,0,!1);break}else{if(n=e.current.alternate,u&&!hy(n)){a=vr(e,t,!1),u=!1;continue}if(a===2){if(u=t,e.errorRecoveryDisabledLanes&u)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var r=e;a=xu;var m=r.current.memoizedState.isDehydrated;if(m&&(Ba(r,s).flags|=256),s=vr(r,s,!1),s!==2&&s!==6){if(dr&&!m){r.errorRecoveryDisabledLanes|=u,Xl|=u,a=4;break e}u=zt,zt=a,u!==null&&(zt===null?zt=u:zt.push.apply(zt,u))}a=s}if(u=!1,a!==2)continue}}if(a===1){Ba(e,0),pl(e,t,0,!0);break}e:{switch(l=e,u=a,u){case 0:case 1:throw Error(o(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:pl(l,t,Qt,!dl);break e;case 2:zt=null;break;case 3:case 5:break;default:throw Error(o(329))}if((t&62914560)===t&&(a=Is+300-Ut(),10<a)){if(pl(l,t,Qt,!dl),Ku(l,0,!0)!==0)break e;Mn=t,l.timeoutHandle=Dr(H0.bind(null,l,n,zt,Ws,mr,t,Qt,Xl,Ea,dl,u,"Throttled",-0,0),a);break e}H0(l,n,zt,Ws,mr,t,Qt,Xl,Ea,dl,u,null,-0,0)}}break}while(!0);Tn(e)}function H0(e,t,n,l,a,u,s,r,m,g,x,j,v,N){e.timeoutHandle=-1;var Z=t.subtreeFlags,te=(u&335544064)===u;if(j=null,(te||Z&8192||(Z&16785408)===16785408)&&(j={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:bn},$t=null,C0(t,u,j),te&&(Z=j,te=e.containerInfo,te=(te.nodeType===9?te:te.ownerDocument).__reactViewTransition,te!=null&&(Z.count++,Z.waitingForViewTransition=!0,Z=Ou.bind(Z),te.finished.then(Z,Z))),Z=(u&62914560)===u?Is-Ut():(u&4194048)===u?R0-Ut():0,Z=bv(j,Z),Z!==null)){Mn=u,e.cancelPendingCommit=Z(X0.bind(null,e,t,u,n,l,a,s,r,m,g,x,j,null,v,N)),pl(e,u,s,!g);return}X0(e,t,u,n,l,a,s,r,m,g,x,j)}function hy(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var a=n[l],u=a.getSnapshot;a=a.value;try{if(!Yt(u(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function pl(e,t,n,l){t=Oo(e,t),t&=~Ks,t&=~Xl,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var a=t;0<a;){var u=31-Lt(a),s=1<<u;l[u]=-1,a&=~s}n!==0&&Ro(e,n,t)}function ei(){return(Ue&6)===0?(wu(0),!1):!0}function yr(){if(Oe!==null){if(Le===0)var e=Oe.return;else e=Oe,qn=Rl=null,wc(e),ya=null,iu=0,e=Oe;for(;e!==null;)s0(e.alternate,e),e=e.return;Oe=null}}function Ba(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,Uy(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Mn=0,yr(),Ke=e,Oe=n=Hn(e.current,null),Re=t,Le=0,Xt=null,dl=!1,wa=Ga(e,t),dr=!1,Ea=Qt=Ks=Xl=ml=at=0,zt=xu=null,mr=!1,Xn=Oo(e,t),cs(),n}function U0(e,t){we=null,K.H=Rs,t===pa||t===gs?(t=Xf(),Le=3):t===fc?(t=Xf(),Le=4):Le=t===qc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Xt=t,Oe===null&&(at=1,ks(e,Wt(t,e.current)))}function q0(){var e=St.current;return e===null?!0:(Re&4194048)===Re?Et===null:(Re&62914560)===Re||(Re&536870912)!==0?e===Et:!1}function L0(){var e=K.H;return K.H=Rs,e===null?Rs:e}function V0(){var e=K.A;return K.A=dy,e}function ti(){at=4,dl||(Re&4194048)!==Re&&St.current!==null||(wa=!0),(ml&134217727)===0&&(Xl&134217727)===0||Ke===null||pl(Ke,Re,Qt,!1)}function vr(e,t,n){var l=Ue;Ue|=2;var a=L0(),u=V0();(Ke!==e||Re!==t)&&(Ws=null,Ba(e,t)),t=!1;var s=at;e:do try{if(Le!==0&&Oe!==null){var r=Oe,m=Xt;switch(Le){case 8:yr(),s=6;break e;case 3:case 2:case 9:case 6:St.current===null&&(t=!0);var g=Le;if(Le=0,Xt=null,Oa(e,r,m,g),n&&wa){s=0;break e}break;default:g=Le,Le=0,Xt=null,Oa(e,r,m,g)}}py(),s=at;break}catch(x){U0(e,x)}while(!0);return t&&e.shellSuspendCounter++,qn=Rl=null,Ue=l,K.H=a,K.A=u,Oe===null&&(Ke=null,Re=0,cs()),s}function py(){for(;Oe!==null;)Y0(Oe)}function yy(e,t){var n=Ue;Ue|=2;var l=L0(),a=V0();Ke!==e||Re!==t?(Ws=null,Fs=Ut()+500,Ba(e,t)):wa=Ga(e,t);e:do try{if(Le!==0&&Oe!==null){t=Oe;var u=Xt;t:switch(Le){case 1:Le=0,Xt=null,Oa(e,t,u,1);break;case 2:case 9:if(Gf(u)){Le=0,Xt=null,G0(t);break}t=function(){Le!==2&&Le!==9||Ke!==e||(Le=7),Tn(e)},u.then(t,t);break e;case 3:Le=7;break e;case 4:Le=5;break e;case 7:Gf(u)?(Le=0,Xt=null,G0(t)):(Le=0,Xt=null,Oa(e,t,u,7));break;case 5:var s=null;switch(Oe.tag){case 26:s=Oe.memoizedState;case 5:case 27:var r=Oe;if(s?km(s):r.stateNode.complete){Le=0,Xt=null;var m=r.sibling;if(m!==null)Oe=m;else{var g=r.return;g!==null?(Oe=g,ni(g)):Oe=null}break t}}Le=0,Xt=null,Oa(e,t,u,5);break;case 6:Le=0,Xt=null,Oa(e,t,u,6);break;case 8:yr(),at=6;break e;default:throw Error(o(462))}}vy();break}catch(x){U0(e,x)}while(!0);return qn=Rl=null,K.H=l,K.A=a,Ue=n,Oe!==null?0:(Ke=null,Re=0,cs(),at)}function vy(){for(;Oe!==null&&!kh();)Y0(Oe)}function Y0(e){var t=a0(e.alternate,e,Xn);e.memoizedProps=e.pendingProps,t===null?ni(e):Oe=t}function G0(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Fd(n,t,t.pendingProps,t.type,void 0,Re);break;case 11:t=Fd(n,t,t.pendingProps,t.type.render,t.ref,Re);break;case 5:wc(t);var l=t;l===pt&&(Me?(hs(l),l.tag===5&&l.stateNode!=null&&(Ie=l.stateNode)):(hs(l),Me=!0));default:s0(n,t),t=Oe=jf(t,Xn),t=a0(n,t,Xn)}e.memoizedProps=e.pendingProps,t===null?ni(e):Oe=t}function Oa(e,t,n,l){qn=Rl=null,wc(t),ya=null,iu=0;var a=t.return;try{if(ay(e,a,t,n,Re)){at=1,ks(e,Wt(n,e.current)),Oe=null;return}}catch(u){if(a!==null)throw Oe=a,u;at=1,ks(e,Wt(n,e.current)),Oe=null;return}t.flags&32768?(Me||l===1?e=!0:wa||(Re&536870912)!==0?e=!1:(dl=e=!0,(l===2||l===9||l===3||l===6)&&(l=St.current,l!==null&&l.tag===13&&(l.flags|=16384))),$0(t,e)):ni(t)}function ni(e){var t=e;do{if((t.flags&32768)!==0){$0(t,dl);return}e=t.return;var n=cy(t.alternate,t,Xn);if(n!==null){Oe=n;return}if(t=t.sibling,t!==null){Oe=t;return}Oe=t=e}while(t!==null);at===0&&(at=5)}function $0(e,t){do{var n=ry(e.alternate,e);if(n!==null){n.flags&=32767,Oe=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Oe=e;return}Oe=e=n}while(e!==null);at=6,Oe=null}function X0(e,t,n,l,a,u,s,r,m,g,x,j){e.cancelPendingCommit=null;do li();while(nt!==0);if((Ue&6)!==0)throw Error(o(327));if(t!==null){if(t===e.current)throw Error(o(177));e===Ke&&(Oe=Ke=null,Re=0),Ql=t,pn=e,Mn=n,pr=a,k0=l,by(e,t,n,s,r,m,j)}}function by(e,t,n,l,a,u,s){var r=t.lanes|t.childLanes;if(hr=r,r|=Wi,$h(e,n,r,l,a,u),Ma=null,(n&335544064)===n?(Ta=Qp(e),l=10262):(Ta=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,wy(Xu,function(){return Nr(),null})):(e.callbackNode=null,e.callbackPriority=0),Ys=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=K.T,K.T=null,a=J.p,J.p=2,u=Ue,Ue|=4;try{oy(e,t,n)}finally{Ue=u,J.p=a,K.T=l}}nt=1,Ys?Aa=$y(s,e.containerInfo,Ta,br,gr,Sy,Sr,Nr,gy):(br(),gr(),Sr())}function gy(e){if(nt!==0){var t=pn.onRecoverableError;t(e,{componentStack:null})}}function Sy(){nt===3&&(nt=0,M0(Ql,pn),nt=4)}function br(){if(nt===1){nt=0;var e=pn,t=Ql,n=Mn,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=K.T,K.T=null;var a=J.p;J.p=2;var u=Ue;Ue|=4;try{gu=Xs=!1,E0(t,e,n),n=Rr;var s=xf(e.containerInfo),r=n.focusedElem,m=n.selectionRange;if(s!==r&&r&&r.ownerDocument&&Nf(r.ownerDocument.documentElement,r)){if(m!==null&&Zi(r)){var g=m.start,x=m.end;if(x===void 0&&(x=g),"selectionStart"in r)r.selectionStart=g,r.selectionEnd=Math.min(x,r.value.length);else{var j=r.ownerDocument||document,v=j&&j.defaultView||window;if(v.getSelection){var N=v.getSelection(),Z=r.textContent.length,te=Math.min(m.start,Z),Ee=m.end===void 0?te:Math.min(m.end,Z);!N.extend&&te>Ee&&(s=Ee,Ee=te,te=s);var b=Sf(r,te),p=Sf(r,Ee);if(b&&p&&(N.rangeCount!==1||N.anchorNode!==b.node||N.anchorOffset!==b.offset||N.focusNode!==p.node||N.focusOffset!==p.offset)){var S=j.createRange();S.setStart(b.node,b.offset),N.removeAllRanges(),te>Ee?(N.addRange(S),N.extend(p.node,p.offset)):(S.setEnd(p.node,p.offset),N.addRange(S))}}}}for(j=[],N=r;N=N.parentNode;)N.nodeType===1&&j.push({element:N,left:N.scrollLeft,top:N.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<j.length;r++){var O=j[r];O.element.scrollLeft=O.left,O.element.scrollTop=O.top}}qa=!!jr,Rr=jr=null}finally{Ue=u,J.p=a,K.T=l}}e.current=t,nt=2}}function gr(){if(nt===2){nt=0;var e=pn,t=Ql,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=K.T,K.T=null;var l=J.p;J.p=2;var a=Ue;Ue|=4;try{g0(e,t.alternate,t)}finally{Ue=a,J.p=l,K.T=n}}nt=3}}function Sr(){if(nt===4||nt===3){nt=0;var e=Aa;Aa=null,zh();var t=pn,n=Ql,l=Mn,a=k0,u=(l&335544064)===l?10262:10256;if((n.subtreeFlags&u)!==0||(n.flags&u)!==0?nt=5:(nt=0,Ql=pn=null,Q0(t,t.pendingLanes)),u=t.pendingLanes,u===0&&(hl=null),Ci(l),n=n.stateNode,qt&&typeof qt.onCommitFiberRoot=="function")try{qt.onCommitFiberRoot(Ya,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=K.T,u=J.p,J.p=2,K.T=null;try{for(var s=t.onRecoverableError,r=0;r<a.length;r++){var m=a[r];s(m.value,{componentStack:m.stack})}}finally{K.T=n,J.p=u}}if(a=Ma,s=Ta,Ta=null,a!==null&&(Ma=null,s===null&&(s=[]),e!==null))for(m=0;m<a.length;m++)n=(0,a[m])(s),n!==void 0&&e.finished.finally(n);(Mn&3)!==0&&li(),Tn(t),u=t.pendingLanes,(l&261930)!==0&&(u&42)!==0?t===Ps?_u++:(_u=0,Ps=t):(_u=0,Ps=null),wu(0)}}function Q0(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,au(t)))}function li(){return Aa!==null&&(Aa.skipTransition(),Aa=null),br(),gr(),Sr(),Nr()}function Nr(){if(nt!==5)return!1;var e=pn,t=hr;hr=0;var n=Ci(Mn),l=K.T,a=J.p;try{J.p=32>n?32:n,K.T=null,n=pr,pr=null;var u=pn,s=Mn;if(nt=0,Ql=pn=null,Mn=0,(Ue&6)!==0)throw Error(o(331));var r=Ue;if(Ue|=4,O0(u.current),T0(u,u.current,s,n),Ue=r,wu(0,!1),qt&&typeof qt.onPostCommitFiberRoot=="function")try{qt.onPostCommitFiberRoot(Ya,u)}catch{}return!0}finally{J.p=a,K.T=l,Q0(e,t)}}function Z0(e,t,n){t=Wt(n,t),t=Uc(e.stateNode,t,2),e=sl(e,t,2),e!==null&&($a(e,2),Tn(e))}function Ve(e,t,n){if(e.tag===3)Z0(e,e,n);else for(;t!==null;){if(t.tag===3){Z0(t,e,n);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(hl===null||!hl.has(l))){e=Wt(n,e),n=Gd(2),l=sl(t,n,2),l!==null&&($d(n,l,t,e),$a(l,2),Tn(l));break}}t=t.return}}function xr(e,t,n){var l=e.pingCache;if(l===null){l=e.pingCache=new my;var a=new Set;l.set(t,a)}else a=l.get(t),a===void 0&&(a=new Set,l.set(t,a));a.has(n)||(dr=!0,a.add(n),e=Ny.bind(null,e,t,n),t.then(e,e))}function Ny(e,t,n){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ke===e&&(Re&n)===n&&((at===4||at===3&&(Re&62914560)===Re&&300>Ut()-Is)&&(Ue&2)===0?Ba(e,0):Ks|=n,Ea===Re&&(Ea=0)),Tn(e)}function J0(e,t){t===0&&(t=jo()),e=Bl(e,t),e!==null&&($a(e,t),Tn(e))}function xy(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),J0(e,n)}function _y(e,t){var n=0;switch(e.tag){case 31:case 13:var l=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(o(314))}l!==null&&l.delete(t),J0(e,n)}function wy(e,t){return Ei(e,t)}var ja=null,Ra=null,_r=!1,ai=!1,wr=!1,yl=0;function Tn(e){e!==Ra&&e.next===null&&(Ra===null?ja=Ra=e:Ra=Ra.next=e),ai=!0,_r||(_r=!0,Ay())}function wu(e,t){if(!wr&&ai){wr=!0;do for(var n=!1,l=ja;l!==null;){if(e!==0){var a=l.pendingLanes;if(a===0)var u=0;else{var s=l.suspendedLanes,r=l.pingedLanes;u=(1<<31-Lt(42|e)+1)-1,u&=a&~(s&~r),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(n=!0,W0(l,u))}else u=Re,u=Ku(l,l===Ke?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(u&3)===0||Ga(l,u)||(n=!0,W0(l,u));l=l.next}while(n);wr=!1}}function Ey(){K0()}function K0(){ai=_r=!1;var e=0;yl!==0&&Hy()&&(e=yl);for(var t=Ut(),n=null,l=ja;l!==null;){var a=l.next,u=I0(l,t);u===0?(l.next=null,n===null?ja=a:n.next=a,a===null&&(Ra=n)):(n=l,(e!==0||(u&3)!==0)&&(ai=!0)),l=a}nt!==0&&nt!==5||wu(e),yl!==0&&(yl=0)}function I0(e,t){for(var n=e.suspendedLanes,l=e.pingedLanes,a=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var s=31-Lt(u),r=1<<s,m=a[s];m===-1?((r&n)===0||(r&l)!==0)&&(a[s]=Gh(r,t)):m<=t&&(e.expiredLanes|=r),u&=~r}if(t=Ke,n=Re,n=Ku(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,n===0||e===t&&(Le===2||Le===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Ai(l),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Ga(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(l!==null&&Ai(l),Ci(n)){case 2:case 8:n=Co;break;case 32:n=Xu;break;case 268435456:n=Bo;break;default:n=Xu}return l=F0.bind(null,e),n=Ei(n,l),e.callbackPriority=t,e.callbackNode=n,t}return l!==null&&l!==null&&Ai(l),e.callbackPriority=2,e.callbackNode=null,2}function F0(e,t){if(nt!==0&&nt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(li()&&e.callbackNode!==n)return null;var l=Re;return l=Ku(e,e===Ke?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(D0(e,l,t),I0(e,Ut()),e.callbackNode!=null&&e.callbackNode===n?F0.bind(null,e):null)}function W0(e,t){if(li())return null;D0(e,t,!0)}function Ay(){qy(function(){(Ue&6)!==0?Ei(To,Ey):K0()})}function Er(){if(yl===0){var e=Dl;e===0&&(e=Qu,Qu<<=1,(Qu&261888)===0&&(Qu=256)),yl=e}return yl}function P0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:es(e)}function My(e,t,n,l,a){if(t==="submit"&&n&&n.stateNode===a){var u=P0((a[Ot]||null).action),s=l.submitter;s&&(t=(t=s[Ot]||null)?P0(t.formAction):s.getAttribute("formAction"),t!==null&&(u=t,s=null));var r=new as("action","action",null,l,a);e.push({event:r,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(yl!==0){var m=new FormData(a,s);Rc(n,{pending:!0,data:m,method:a.method,action:u},null,m)}}else typeof u=="function"&&(r.preventDefault(),m=new FormData(a,s),Rc(n,{pending:!0,data:m,method:a.method,action:u},u,m))},currentTarget:a}]})}}for(var Ar=0;Ar<Fi.length;Ar++){var Mr=Fi[Ar],Ty=Mr.toLowerCase(),Cy=Mr[0].toUpperCase()+Mr.slice(1);fn(Ty,"on"+Cy)}fn(Ef,"onAnimationEnd"),fn(Af,"onAnimationIteration"),fn(Mf,"onAnimationStart"),fn("dblclick","onDoubleClick"),fn("focusin","onFocus"),fn("focusout","onBlur"),fn(Up,"onTransitionRun"),fn(qp,"onTransitionStart"),fn(Lp,"onTransitionCancel"),fn(Tf,"onTransitionEnd"),ta("onMouseEnter",["mouseout","mouseover"]),ta("onMouseLeave",["mouseout","mouseover"]),ta("onPointerEnter",["pointerout","pointerover"]),ta("onPointerLeave",["pointerout","pointerover"]),Ml("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ml("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ml("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ml("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ml("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ml("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Eu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),By=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Eu));function em(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var l=e[n],a=l.event;l=l.listeners;e:{var u=void 0;if(t)for(var s=l.length-1;0<=s;s--){var r=l[s],m=r.instance,g=r.currentTarget;if(r=r.listener,m!==u&&a.isPropagationStopped())break e;u=r,a.currentTarget=g;try{u(a)}catch(x){is(x)}a.currentTarget=null,u=m}else for(s=0;s<l.length;s++){if(r=l[s],m=r.instance,g=r.currentTarget,r=r.listener,m!==u&&a.isPropagationStopped())break e;u=r,a.currentTarget=g;try{u(a)}catch(x){is(x)}a.currentTarget=null,u=m}}}}function je(e,t){var n=t[Uo];n===void 0&&(n=t[Uo]=new Set);var l=e+"__bubble";n.has(l)||(tm(t,e,2,!1),n.add(l))}function Tr(e,t,n){var l=0;t&&(l|=4),tm(n,e,l,t)}var ui="_reactListening"+Math.random().toString(36).slice(2);function Cr(e){if(!e[ui]){e[ui]=!0,Vo.forEach(function(n){n!=="selectionchange"&&(By.has(n)||Tr(n,!1,e),Tr(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ui]||(t[ui]=!0,Tr("selectionchange",!1,t))}}function tm(e,t,n,l){switch($m(t)){case 2:var a=xv;break;case 8:a=_v;break;default:a=Kr}n=a.bind(null,t,n,e),a=void 0,!Hi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),l?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function Br(e,t,n,l,a){var u=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var s=l.tag;if(s===3||s===4){var r=l.stateNode.containerInfo;if(r===a)break;if(s===4)for(s=l.return;s!==null;){var m=s.tag;if((m===3||m===4)&&s.stateNode.containerInfo===a)return;s=s.return}for(;r!==null;){if(s=Al(r),s===null)return;if(m=s.tag,m===5||m===6||m===26||m===27){l=u=s;continue e}r=r.parentNode}}l=l.return}ef(function(){var g=u,x=zi(n),j=[];e:{var v=Cf.get(e);if(v!==void 0){var N=as,Z=e;switch(e){case"keypress":if(ns(n)===0)break e;case"keydown":case"keyup":N=hp;break;case"focusin":Z="focus",N=Vi;break;case"focusout":Z="blur",N=Vi;break;case"beforeblur":case"afterblur":N=Vi;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":N=lf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":N=np;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":N=gp;break;case Ef:case Af:case Mf:N=up;break;case Tf:N=Np;break;case"scroll":case"scrollend":N=ep;break;case"wheel":N=_p;break;case"copy":case"cut":case"paste":N=ip;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":N=uf;break;case"submit":N=vp;break;case"toggle":case"beforetoggle":N=Ep}var te=(t&4)!==0,Ee=!te&&(e==="scroll"||e==="scrollend"),b=te?v!==null?v+"Capture":null:v;te=[];for(var p=g,S;p!==null;){var O=p;if(S=O.stateNode,O=O.tag,O!==5&&O!==26&&O!==27||S===null||b===null||(O=Za(p,b),O!=null&&te.push(Au(p,O,S))),Ee)break;p=p.return}0<te.length&&(v=new N(v,Z,null,n,x),j.push({event:v,listeners:te}))}}if((t&7)===0){e:{if(N=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",N&&n!==ki&&(Z=n.relatedTarget||n.fromElement)&&(Al(Z)||Z[Wl]))break e;(v||N)&&(Z=x.window===x?x:(N=x.ownerDocument)?N.defaultView||N.parentWindow:window,v?(N=n.relatedTarget||n.toElement,v=g,N=N?Al(N):null,N!==null&&(Ee=w(N),te=N.tag,N!==Ee||te!==5&&te!==27&&te!==6)&&(N=null)):(v=null,N=g),v!==N&&(te=lf,O="onMouseLeave",b="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(te=uf,O="onPointerLeave",b="onPointerEnter",p="pointer"),Ee=v==null?Z:Qa(v),S=N==null?Z:Qa(N),Z=new te(O,p+"leave",v,n,x),Z.target=Ee,Z.relatedTarget=S,O=null,Al(x)===g&&(te=new te(b,p+"enter",N,n,x),te.target=S,te.relatedTarget=Ee,O=te),Ee=O,te=v&&N?Q(v,N,Oy):null,v!==null&&nm(j,Z,v,te,!1),N!==null&&Ee!==null&&nm(j,Ee,N,te,!0)))}e:{if(v=g?Qa(g):window,N=v.nodeName&&v.nodeName.toLowerCase(),N==="select"||N==="input"&&v.type==="file")var P=hf;else if(df(v))if(pf)P=zp;else{P=Rp;var ke=jp}else N=v.nodeName,!N||N.toLowerCase()!=="input"||v.type!=="checkbox"&&v.type!=="radio"?g&&Ri(g.elementType)&&(P=hf):P=kp;if(P&&(P=P(e,g))){mf(j,P,n,x);break e}ke&&ke(e,v,g)}switch(ke=g?Qa(g):window,e){case"focusin":(df(ke)||ke.contentEditable==="true")&&(ia=ke,Ji=g,tu=null);break;case"focusout":tu=Ji=ia=null;break;case"mousedown":Ki=!0;break;case"contextmenu":case"mouseup":case"dragend":Ki=!1,_f(j,n,x);break;case"selectionchange":if(Hp)break;case"keydown":case"keyup":_f(j,n,x)}var se;if(Gi)e:{switch(e){case"compositionstart":var pe="onCompositionStart";break e;case"compositionend":pe="onCompositionEnd";break e;case"compositionupdate":pe="onCompositionUpdate";break e}pe=void 0}else sa?of(e,n)&&(pe="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(pe="onCompositionStart");pe&&(sf&&n.locale!=="ko"&&(sa||pe!=="onCompositionStart"?pe==="onCompositionEnd"&&sa&&(se=tf()):(Fn=x,Ui="value"in Fn?Fn.value:Fn.textContent,sa=!0)),ke=si(g,pe),0<ke.length&&(pe=new af(pe,e,null,n,x),j.push({event:pe,listeners:ke}),se?pe.data=se:(se=ff(n),se!==null&&(pe.data=se)))),(se=Mp?Tp(e,n):Cp(e,n))&&(pe=si(g,"onBeforeInput"),0<pe.length&&(ke=new af("onBeforeInput","beforeinput",null,n,x),j.push({event:ke,listeners:pe}),ke.data=se)),My(j,e,g,n,x)}em(j,t)})}function Au(e,t,n){return{instance:e,listener:t,currentTarget:n}}function si(e,t){for(var n=t+"Capture",l=[];e!==null;){var a=e,u=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||u===null||(a=Za(e,n),a!=null&&l.unshift(Au(e,a,u)),a=Za(e,t),a!=null&&l.push(Au(e,a,u))),e.tag===3)return l;e=e.return}return[]}function Oy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function nm(e,t,n,l,a){for(var u=t._reactName,s=[];n!==null&&n!==l;){var r=n,m=r.alternate,g=r.stateNode;if(r=r.tag,m!==null&&m===l)break;r!==5&&r!==26&&r!==27||g===null||(m=g,a?(g=Za(n,u),g!=null&&s.unshift(Au(n,g,m))):a||(g=Za(n,u),g!=null&&s.push(Au(n,g,m)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var jy=/\r\n?/g,Ry=/\u0000|\uFFFD/g;function lm(e){return(typeof e=="string"?e:""+e).replace(jy,`
`).replace(Ry,"")}function am(e,t){return t=lm(t),lm(e)===t}function Ye(e,t,n,l,a,u){switch(n){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||la(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&la(e,""+l);else return;break;case"className":Pu(e,"class",l);break;case"tabIndex":Pu(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Pu(e,n,l);break;case"style":Wo(e,l,u);return;case"data":if(t!=="object"){Pu(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=es(l),e.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(n==="formAction"?(t!=="input"&&Ye(e,t,"name",a.name,a,null),Ye(e,t,"formEncType",a.formEncType,a,null),Ye(e,t,"formMethod",a.formMethod,a,null),Ye(e,t,"formTarget",a.formTarget,a,null)):(Ye(e,t,"encType",a.encType,a,null),Ye(e,t,"method",a.method,a,null),Ye(e,t,"target",a.target,a,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=es(l),e.setAttribute(n,l);break;case"onClick":l!=null&&(e.onclick=bn);return;case"onScroll":l!=null&&je("scroll",e);return;case"onScrollEnd":l!=null&&je("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(o(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(o(60));u?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}n=es(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":l===!0?e.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(n,l):e.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(n):e.setAttribute(n,l);break;case"popover":je("beforetoggle",e),je("toggle",e),Wu(e,"popover",l);break;case"xlinkActuate":Rn(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Rn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Rn(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Rn(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Rn(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Rn(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Wu(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Wh.get(n)||n,Wu(e,n,l);else return}He=!0}function Or(e,t,n,l,a,u){switch(n){case"style":Wo(e,l,u);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(o(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(o(60));u?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof l=="string")la(e,l);else if(typeof l=="number"||typeof l=="bigint")la(e,""+l);else return;break;case"onScroll":l!=null&&je("scroll",e);return;case"onScrollEnd":l!=null&&je("scrollend",e);return;case"onClick":l!=null&&(e.onclick=bn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Yo.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),u=n.slice(2,a?n.length-7:void 0),t=e[Ot]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(u,t,a),typeof l=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(u,l,a);break e}He=!0,n in e?e[n]=l:l===!0?e.setAttribute(n,""):Wu(e,n,l)}return}He=!0}function _t(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":je("error",e),je("load",e);var l=!1,a=!1,u;for(u in n)if(n.hasOwnProperty(u)){var s=n[u];if(s!=null)switch(u){case"src":l=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:Ye(e,t,u,s,n,null)}}a&&Ye(e,t,"srcSet",n.srcSet,n,null),l&&Ye(e,t,"src",n.src,n,null);return;case"input":je("invalid",e);var r=u=s=a=null,m=null,g=null;for(l in n)if(n.hasOwnProperty(l)){var x=n[l];if(x!=null)switch(l){case"name":a=x;break;case"type":s=x;break;case"checked":m=x;break;case"defaultChecked":g=x;break;case"value":u=x;break;case"defaultValue":r=x;break;case"children":case"dangerouslySetInnerHTML":if(x!=null)throw Error(o(137,t));break;default:Ye(e,t,l,x,n,null)}}Jo(e,u,r,m,g,s,a,!1);return;case"select":je("invalid",e),l=s=u=null;for(a in n)if(n.hasOwnProperty(a)&&(r=n[a],r!=null))switch(a){case"value":u=r;break;case"defaultValue":s=r;break;case"multiple":l=r;default:Ye(e,t,a,r,n,null)}t=u,n=s,e.multiple=!!l,t!=null?na(e,!!l,t,!1):n!=null&&na(e,!!l,n,!0);return;case"textarea":je("invalid",e),u=a=l=null;for(s in n)if(n.hasOwnProperty(s)&&(r=n[s],r!=null))switch(s){case"value":l=r;break;case"defaultValue":a=r;break;case"children":u=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(o(91));break;default:Ye(e,t,s,r,n,null)}Io(e,l,a,u);return;case"option":for(m in n)if(n.hasOwnProperty(m)&&(l=n[m],l!=null))switch(m){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Ye(e,t,m,l,n,null)}return;case"dialog":je("beforetoggle",e),je("toggle",e),je("cancel",e),je("close",e);break;case"iframe":case"object":je("load",e);break;case"video":case"audio":for(l=0;l<Eu.length;l++)je(Eu[l],e);break;case"image":je("error",e),je("load",e);break;case"details":je("toggle",e);break;case"embed":case"source":case"link":je("error",e),je("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in n)if(n.hasOwnProperty(g)&&(l=n[g],l!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:Ye(e,t,g,l,n,null)}return;default:if(Ri(t)){for(x in n)n.hasOwnProperty(x)&&(l=n[x],l!==void 0&&Or(e,t,x,l,n,void 0));return}}for(r in n)n.hasOwnProperty(r)&&(l=n[r],l!=null&&Ye(e,t,r,l,n,null))}var ky={};function zy(e,t,n,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,u=null,s=null,r=null,m=null,g=null,x=null;for(N in n){var j=n[N];if(n.hasOwnProperty(N)&&j!=null)switch(N){case"checked":break;case"value":break;case"defaultValue":m=j;default:l.hasOwnProperty(N)||Ye(e,t,N,null,l,j)}}for(var v in l){var N=l[v];if(j=n[v],l.hasOwnProperty(v)&&(N!=null||j!=null))switch(v){case"type":N!==j&&(He=!0),u=N;break;case"name":N!==j&&(He=!0),a=N;break;case"checked":N!==j&&(He=!0),g=N;break;case"defaultChecked":N!==j&&(He=!0),x=N;break;case"value":N!==j&&(He=!0),s=N;break;case"defaultValue":N!==j&&(He=!0),r=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(o(137,t));break;default:N!==j&&Ye(e,t,v,N,l,j)}}Oi(e,s,r,m,g,x,u,a);return;case"select":N=s=r=v=null;for(u in n)if(m=n[u],n.hasOwnProperty(u)&&m!=null)switch(u){case"value":break;case"multiple":N=m;default:l.hasOwnProperty(u)||Ye(e,t,u,null,l,m)}for(a in l)if(u=l[a],m=n[a],l.hasOwnProperty(a)&&(u!=null||m!=null))switch(a){case"value":u!==m&&(He=!0),v=u;break;case"defaultValue":u!==m&&(He=!0),r=u;break;case"multiple":u!==m&&(He=!0),s=u;default:u!==m&&Ye(e,t,a,u,l,m)}t=r,n=s,l=N,v!=null?na(e,!!n,v,!1):!!l!=!!n&&(t!=null?na(e,!!n,t,!0):na(e,!!n,n?[]:"",!1));return;case"textarea":N=v=null;for(r in n)if(a=n[r],n.hasOwnProperty(r)&&a!=null&&!l.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:Ye(e,t,r,null,l,a)}for(s in l)if(a=l[s],u=n[s],l.hasOwnProperty(s)&&(a!=null||u!=null))switch(s){case"value":a!==u&&(He=!0),v=a;break;case"defaultValue":a!==u&&(He=!0),N=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(o(91));break;default:a!==u&&Ye(e,t,s,a,l,u)}Ko(e,v,N);return;case"option":for(var Z in n)if(v=n[Z],n.hasOwnProperty(Z)&&v!=null&&!l.hasOwnProperty(Z))switch(Z){case"selected":e.selected=!1;break;default:Ye(e,t,Z,null,l,v)}for(m in l)if(v=l[m],N=n[m],l.hasOwnProperty(m)&&v!==N&&(v!=null||N!=null))switch(m){case"selected":v!==N&&(He=!0),e.selected=v&&typeof v!="function"&&typeof v!="symbol";break;default:Ye(e,t,m,v,l,N)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var te in n)v=n[te],n.hasOwnProperty(te)&&v!=null&&!l.hasOwnProperty(te)&&Ye(e,t,te,null,l,v);for(g in l)if(v=l[g],N=n[g],l.hasOwnProperty(g)&&v!==N&&(v!=null||N!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(o(137,t));break;default:Ye(e,t,g,v,l,N)}return;default:if(Ri(t)){for(var Ee in n)v=n[Ee],n.hasOwnProperty(Ee)&&v!==void 0&&!l.hasOwnProperty(Ee)&&Or(e,t,Ee,void 0,l,v);for(x in l)v=l[x],N=n[x],!l.hasOwnProperty(x)||v===N||v===void 0&&N===void 0||Or(e,t,x,v,l,N);return}}for(var b in n)v=n[b],n.hasOwnProperty(b)&&v!=null&&!l.hasOwnProperty(b)&&Ye(e,t,b,null,l,v);for(j in l)v=l[j],N=n[j],!l.hasOwnProperty(j)||v===N||v==null&&N==null||Ye(e,t,j,v,l,N)}function um(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Dy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var a=n[l],u=a.transferSize,s=a.initiatorType,r=a.duration;if(u&&r&&um(s)){for(s=0,r=a.responseEnd,l+=1;l<n.length;l++){var m=n[l],g=m.startTime;if(g>r)break;var x=m.transferSize,j=m.initiatorType;x&&um(j)&&(m=m.responseEnd,s+=x*(m<r?1:(r-g)/(m-g)))}if(--l,t+=8*(u+s)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var jr=null,Rr=null;function Mu(e){return e.nodeType===9?e:e.ownerDocument}function sm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function im(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function cm(e,t,n,l){return n=Mu(n).createElement(e),n[bt]=l,n[Ot]=t,_t(n,e,t),ht(n),n}function kr(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var zr=null;function Hy(){var e=window.event;return e&&e.type==="popstate"?e===zr?!1:(zr=e,!0):(zr=null,!1)}var Dr=typeof setTimeout=="function"?setTimeout:void 0,Uy=typeof clearTimeout=="function"?clearTimeout:void 0,rm=typeof Promise=="function"?Promise:void 0,om=typeof requestAnimationFrame=="function"?requestAnimationFrame:Dr,qy=typeof queueMicrotask=="function"?queueMicrotask:typeof rm<"u"?function(e){return rm.resolve(null).then(e).catch(Ly)}:Dr;function Ly(e){setTimeout(function(){throw e})}function vl(e){return e==="head"}function fm(e,t){var n=t,l=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(l===0){e.removeChild(a),La(t);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")$r(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,$r(n);for(var u=n.firstChild;u;){var s=u.nextSibling,r=u.nodeName;u[Xa]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&u.rel.toLowerCase()==="stylesheet"||n.removeChild(u),u=s}}else n==="body"&&$r(e.ownerDocument.body);n=a}while(n);La(t)}function dm(e,t){var n=e;e=0;do{var l=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=l}while(n)}function mm(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var a=l=0;a<t.length;a++){var u=t[a];0<u.width&&0<u.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function hm(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Vy(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Hr(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Vy(t,n,e)}function Yy(e){return e.documentElement.clientHeight}function Gy(e){this.addEventListener("load",e),this.addEventListener("error",e)}function $y(e,t,n,l,a,u,s,r,m){var g=t.nodeType===9?t:t.ownerDocument;try{var x=g.startViewTransition({update:function(){var v=g.defaultView,N=v.navigation&&v.navigation.transition,Z=g.fonts.status;l();var te=[];if(Z==="loaded"&&(Yy(g),g.fonts.status==="loading"&&te.push(g.fonts.ready)),Z=te.length,e!==null)for(var Ee=e.suspenseyImages,b=0,p=0;p<Ee.length;p++){var S=Ee[p];if(!S.complete){var O=S.getBoundingClientRect();if(0<O.bottom&&0<O.right&&O.top<v.innerHeight&&O.left<v.innerWidth){if(b+=zm(S),b>ri){te.length=Z;break}S=new Promise(Gy.bind(S)),te.push(S)}}}if(0<te.length)return v=Promise.race([Promise.all(te),new Promise(function(P){return setTimeout(P,500)})]).then(a,a),(N?Promise.allSettled([N.finished,v]):v).then(u,u);if(a(),N)return N.finished.then(u,u);u()},types:n});g.__reactViewTransition=x;var j=[];return x.ready.then(function(){for(var v=g.documentElement.getAnimations({subtree:!0}),N=0;N<v.length;N++){var Z=v[N],te=Z.effect,Ee=te.pseudoElement;if(Ee!=null&&Ee.startsWith("::view-transition")){j.push(Z),Z=te.getKeyframes();for(var b=Ee=void 0,p=!0,S=0;S<Z.length;S++){var O=Z[S],P=O.width;if(Ee===void 0)Ee=P;else if(Ee!==P){p=!1;break}if(P=O.height,b===void 0)b=P;else if(b!==P){p=!1;break}delete O.width,delete O.height,O.transform==="none"&&delete O.transform}p&&Ee!==void 0&&b!==void 0&&(te.setKeyframes(Z),p=getComputedStyle(te.target,te.pseudoElement),p.width!==Ee||p.height!==b)&&(p=Z[0],p.width=Ee,p.height=b,p=Z[Z.length-1],p.width=Ee,p.height=b,te.setKeyframes(Z))}}s()},function(v){g.__reactViewTransition===x&&(g.__reactViewTransition=null);try{if(typeof v=="object"&&v!==null)switch(v.name){case"InvalidStateError":(v.message==="View transition was skipped because document visibility state is hidden."||v.message==="Skipping view transition because document visibility state has become hidden."||v.message==="Skipping view transition because viewport size changed."||v.message==="Transition was aborted because of invalid state")&&(v=null)}v!==null&&m(v)}finally{l(),a(),s()}}),x.finished.finally(function(){for(var v=0;v<j.length;v++)j[v].cancel();g.__reactViewTransition===x&&(g.__reactViewTransition=null),r()}),x}catch{return l(),a(),s(),null}}function Zl(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Zl.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:k({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Zl.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),l=[],a=0;a<n.length;a++){var u=n[a].effect;u!==null&&u.target===e&&u.pseudoElement===t&&l.push(n[a])}return l},Zl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function pm(e){return{name:e,group:new Zl("group",e),imagePair:new Zl("image-pair",e),old:new Zl("old",e),new:new Zl("new",e)}}function Jt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Jt.prototype.addEventListener=function(e,t,n){var l=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(l=n.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(vm(u,e,t,n)===-1){var s=this,r=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(r=function(m){s.removeEventListener(e,t,n),typeof t=="function"?t.call(this,m):t.handleEvent(m)}),l!==null&&(a=s.removeEventListener.bind(s,e,t,n),l.addEventListener("abort",a,{once:!0}),a=l.removeEventListener.bind(l,"abort",a)),l=ka(n),u.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:r,cleanup:a}),y(this._fragmentFiber.child,!1,Xy,e,r,l)}this._eventListeners=u}};function Xy(e,t,n,l){return ce(e).addEventListener(t,n,l),!1}Jt.prototype.removeEventListener=function(e,t,n){var l=this._eventListeners;if(l!==null&&(t=vm(l,e,t,n),t!==-1)){var a=l[t];n=a.attachedListener;var u=a.cleanup;a=ka(a.optionsOrUseCapture),y(this._fragmentFiber.child,!1,Qy,e,n,a),l.splice(t,1),u!==null&&u()}};function Qy(e,t,n,l){return ce(e).removeEventListener(t,n,l),!1}function ka(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function ym(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function vm(e,t,n,l){if(e.length===0)return-1;l=ym(l);for(var a=0;a<e.length;a++){var u=e[a];if(u.type===t&&u.listener===n&&ym(u.optionsOrUseCapture)===l)return a}return-1}Jt.prototype.dispatchEvent=function(e){var t=Y(this._fragmentFiber);if(t===null)return!0;t=ce(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var u=n[a];l.addEventListener(u.type,u.attachedListener,ka(u.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),n)for(a=0;a<n.length;a++)u=n[a],l.removeEventListener(u.type,u.attachedListener,ka(u.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},Jt.prototype.focus=function(e){y(this._fragmentFiber.child,!0,bm,e,void 0,void 0)};function bm(e,t){return e.tag===6?!1:(e=ce(e),av(e,t))}Jt.prototype.focusLast=function(e){var t=[];y(this._fragmentFiber.child,!0,Ur,t,void 0,void 0);for(var n=t.length-1;0<=n&&!bm(t[n],e);n--);};function Ur(e,t){return t.push(e),!1}Jt.prototype.blur=function(){var e=Y(this._fragmentFiber);e!==null&&(e=ce(e),e=Mu(e).activeElement,e!==null&&y(this._fragmentFiber.child,!1,Zy,e,void 0,void 0))};function Zy(e,t){return e.tag===6?!1:(e=ce(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Jt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),y(this._fragmentFiber.child,!1,Jy,e,void 0,void 0)};function Jy(e,t){return e.tag===6||(e=ce(e),t.observe(e)),!1}Jt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),y(this._fragmentFiber.child,!1,Ky,e,void 0,void 0);for(var n=t=0;n<yn.length;n++){var l=yn[n];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):yn[t++]=l}yn.length=t}};function Ky(e,t){return e.tag===6||(e=ce(e),t.unobserve(e)),!1}var yn=[],qr=!1;function Iy(e,t,n){yn.push({fragmentInstance:e,observer:t,instance:n}),qr||(qr=!0,uv(function(){qr=!1;var l=yn;yn=[];for(var a=0;a<l.length;a++){var u=l[a];u.observer.unobserve(u.instance)}}))}Jt.prototype.getClientRects=function(){var e=[];return y(this._fragmentFiber.child,!1,Fy,e,void 0,void 0),e};function Fy(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=ce(e),t.push.apply(t,e.getClientRects());return!1}Jt.prototype.getRootNode=function(e){var t=Y(this._fragmentFiber);return t===null?this:ce(t).getRootNode(e)},Jt.prototype.compareDocumentPosition=function(e){var t=Y(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];y(this._fragmentFiber.child,!1,Ur,n,void 0,void 0);var l=ce(t);if(n.length===0){if(n=l,fe(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=l=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=re(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=ce(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=ce(n[0]),a=ce(n[n.length-1]);var u=fe(this._fragmentFiber)?t.parentElement:l;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=u.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=t.compareDocumentPosition(e),r=a.compareDocumentPosition(e),m=s&Node.DOCUMENT_POSITION_CONTAINED_BY||r&Node.DOCUMENT_POSITION_CONTAINED_BY;return r=l&&u&&s&Node.DOCUMENT_POSITION_FOLLOWING&&r&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||u&&a===e||m||r?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!u&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Wy(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Wy(e,t,n,l,a){var u=Al(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===t||u.alternate===t)){n=!0;break e}u=u.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=a.ownerDocument,a===u||a===u.documentElement||a===u.body;e:{for(u=t,t=Y(t);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==t&&u.alternate!==t)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!u)&&!(t=u===n)&&(t=Q(n,u,M),t===null?t=!1:(y(t,!0,F,u,n),u=Te,Te=null,t=u!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!u)&&!(t=u===l)&&(t=Q(l,u,M),t===null?t=!1:(y(t,!0,L,u,l),u=Te,Ce=Te=null,t=u!==null)),t):!1}function gm(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Jt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(o(566));var t=[];y(this._fragmentFiber.child,!1,Ur,t,void 0,void 0);var n=e!==!1;if(t.length===0){var l=re(this._fragmentFiber);if(l=n?l[1]||l[0]||Y(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=ce(l),gm(e,n);return}if(l=ce(l),l.nodeType!==9){if(l.nodeType===11){n="host"in l?l.host:null,n!==null&&n.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=n?t.length-1:0;l!==(n?-1:t.length);){var a=t[l];a.tag===6?(a=ce(a),gm(a,n)):ce(a).scrollIntoView(e),l+=n?-1:1}};function Py(e,t){return e=ce(e),Sm(e,t),!1}function Sm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Nm(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.addEventListener(a.type,a.attachedListener,ka(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(u){for(var s=0,r=0;r<yn.length;r++){var m=yn[r];(m.fragmentInstance!==t||m.observer!==u||m.instance!==e)&&(yn[s++]=m)}yn.length=s,u.observe(e)}),Sm(e,t))}function ev(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.removeEventListener(a.type,a.attachedListener,ka(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(u){typeof u.rootMargin=="string"?Iy(t,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Lr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Lr(n),Fu(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function tv(e,t,n,l){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Xa])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var u=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=ln(e.nextSibling),e===null)break}return null}function nv(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ln(e.nextSibling),e===null))return null;return e}function xm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ln(e.nextSibling),e===null))return null;return e}function Vr(e){return e.data==="$?"||e.data==="$~"}function Yr(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function lv(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var l=function(){t(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function ln(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Gr=null;function _m(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return ln(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function wm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function av(e,t){function n(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return l}function uv(e){om(function(){om(function(t){return e(t)})})}function Em(e,t,n){switch(t=Mu(n),e){case"html":if(e=t.documentElement,!e)throw Error(o(452));return e;case"head":if(e=t.head,!e)throw Error(o(453));return e;case"body":if(e=t.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function Am(e,t,n){for(var l in n){var a=n[l];n.hasOwnProperty(l)&&a!=null&&Ye(e,t,l,null,ky,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===bn&&(e.onclick=null),Fu(e)}function $r(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Fu(e)}var an=new Map,Mm=new Set;function Tu(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Qn=J.d;J.d={f:sv,r:iv,D:cv,C:rv,L:ov,m:fv,X:mv,S:dv,M:hv};function sv(){var e=Qn.f(),t=ei();return e||t}function iv(e){var t=Pl(e);t!==null&&t.tag===5&&t.type==="form"?Cd(t):Qn.r(e)}var za=typeof document>"u"?null:document;function Tm(e,t,n){var l=za;if(l&&typeof t=="string"&&t){var a=It(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),Mm.has(a)||(Mm.add(a),e={rel:e,crossOrigin:n,href:t},l.querySelector(a)===null&&(t=l.createElement("link"),_t(t,"link",e),ht(t),l.head.appendChild(t)))}}function cv(e){Qn.D(e),Tm("dns-prefetch",e,null)}function rv(e,t){Qn.C(e,t),Tm("preconnect",e,t)}function ov(e,t,n){Qn.L(e,t,n);var l=za;if(l&&e&&t){var a='link[rel="preload"][as="'+It(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+It(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+It(n.imageSizes)+'"]')):a+='[href="'+It(e)+'"]';var u=a;switch(t){case"style":u=Da(e);break;case"script":u=Ha(e)}if(!(an.has(u)||(e=k({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),an.set(u,e),l.querySelector(a)!==null||t==="style"&&l.querySelector(Cu(u))||t==="script"&&l.querySelector(Bu(u))))){var s=l.createElement("link");_t(s,"link",e),t==="style"&&(s[Iu]=!0,s.onload=s.onerror=function(){Lo(s)}),ht(s),l.head.appendChild(s)}}}function fv(e,t){Qn.m(e,t);var n=za;if(n&&e){var l=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+It(l)+'"][href="'+It(e)+'"]',u=a;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ha(e)}if(!an.has(u)&&(e=k({rel:"modulepreload",href:e},t),an.set(u,e),n.querySelector(a)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Bu(u)))return}l=n.createElement("link"),_t(l,"link",e),ht(l),n.head.appendChild(l)}}}function dv(e,t,n){Qn.S(e,t,n);var l=za;if(l&&e){var a=ea(l).hoistableStyles,u=Da(e);t=t||"default";var s=a.get(u);if(!s){var r={loading:0,preload:null};if(s=l.querySelector(Cu(u)))r.loading=5;else{e=k({rel:"stylesheet",href:e,"data-precedence":t},n),(n=an.get(u))&&Xr(e,n);var m=s=l.createElement("link");ht(m),_t(m,"link",e),m._p=new Promise(function(g,x){m.onload=g,m.onerror=x}),m.addEventListener("load",function(){r.loading|=1}),m.addEventListener("error",function(){r.loading|=2}),r.loading|=4,ii(s,t,l)}s={type:"stylesheet",instance:s,count:1,state:r},a.set(u,s)}}}function mv(e,t){Qn.X(e,t);var n=za;if(n&&e){var l=ea(n).hoistableScripts,a=Ha(e),u=l.get(a);u||(u=n.querySelector(Bu(a)),u||(e=k({src:e,async:!0},t),(t=an.get(a))&&Qr(e,t),u=n.createElement("script"),ht(u),_t(u,"link",e),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(a,u))}}function hv(e,t){Qn.M(e,t);var n=za;if(n&&e){var l=ea(n).hoistableScripts,a=Ha(e),u=l.get(a);u||(u=n.querySelector(Bu(a)),u||(e=k({src:e,async:!0,type:"module"},t),(t=an.get(a))&&Qr(e,t),u=n.createElement("script"),ht(u),_t(u,"link",e),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(a,u))}}function Cm(e,t,n,l){var a=(a=At.current)?Tu(a):null;if(!a)throw Error(o(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Da(n.href),t=ea(a).hoistableStyles,l=t.get(n),l||(l={type:"style",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Da(n.href);var u=ea(a).hoistableStyles,s=u.get(e);if(s||(a=a.ownerDocument||a,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,s),(u=a.querySelector(Cu(e)))?u._p||(s.instance=u,s.state.loading=5):(u=an.get(e),u||(u={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},an.set(e,u)),pv(a,e,u,s.state))),t&&l===null)throw Error(o(528,""));return s}if(t&&l!==null)throw Error(o(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ha(n),t=ea(a).hoistableScripts,l=t.get(n),l||(l={type:"script",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,e))}}function Da(e){return'href="'+It(e)+'"'}function Cu(e){return'link[rel="stylesheet"]['+e+"]"}function Bm(e){return k({},e,{"data-precedence":e.precedence,precedence:null})}function pv(e,t,n,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Iu]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[Iu]=!0,t.onload=t.onerror=Lo.bind(null,t),_t(t,"link",n),ht(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function Ha(e){return'[src="'+It(e)+'"]'}function Bu(e){return"script[async]"+e}function Om(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+It(n.href)+'"]');if(l)return t.instance=l,ht(l),l;var a=k({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),ht(l),_t(l,"style",a),ii(l,n.precedence,e),t.instance=l;case"stylesheet":a=Da(n.href);var u=e.querySelector(Cu(a));if(u)return t.state.loading|=4,t.instance=u,ht(u),u;l=Bm(n),(a=an.get(a))&&Xr(l,a),u=(e.ownerDocument||e).createElement("link"),ht(u);var s=u;return s._p=new Promise(function(r,m){s.onload=r,s.onerror=m}),_t(u,"link",l),t.state.loading|=4,ii(u,n.precedence,e),t.instance=u;case"script":return u=Ha(n.src),(a=e.querySelector(Bu(u)))?(t.instance=a,ht(a),a):(l=n,(a=an.get(u))&&(l=k({},n),Qr(l,a)),e=e.ownerDocument||e,a=e.createElement("script"),ht(a),_t(a,"link",l),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(o(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,ii(l,n.precedence,e));return t.instance}function ii(e,t,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=l.length?l[l.length-1]:null,u=a,s=0;s<l.length;s++){var r=l[s];if(r.dataset.precedence===t)u=r;else if(u!==a)break}u?u.parentNode.insertBefore(e,u.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Xr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Qr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ci=null;function jm(e,t,n){if(ci===null){var l=new Map,a=ci=new Map;a.set(n,l)}else a=ci,l=a.get(n),l||(l=new Map,a.set(n,l));if(l.has(e))return l;for(l.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var u=n[a];if(!(u[Xa]||u[bt]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var s=u.getAttribute(t)||"";s=e+s;var r=l.get(s);r?r.push(u):l.set(s,[u])}}return l}function Zr(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function yv(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Rm(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function km(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function zm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Dm(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=zm(t),e.suspenseyImages.push(t)),e=gv.bind(e),t.decode().then(e,e))}function vv(e,t,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=Da(l.href),u=t.querySelector(Cu(a));if(u){t=u._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ou.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=u,ht(u);return}u=t.ownerDocument||t,l=Bm(l),(a=an.get(a))&&Xr(l,a),u=u.createElement("link"),ht(u);var s=u;s._p=new Promise(function(r,m){s.onload=r,s.onerror=m}),_t(u,"link",l),n.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Ou.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var ri=0;function bv(e,t){return e.stylesheets&&e.count===0&&fi(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var l=setTimeout(function(){if(e.stylesheets&&fi(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+t);0<e.imgBytes&&ri===0&&(ri=62500*Dy());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&fi(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>ri?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(a)}}:null}function Hm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)fi(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Ou(){this.count--,Hm(this)}function gv(){this.imgCount--,Hm(this)}var oi=null;function fi(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,oi=new Map,t.forEach(Sv,e),oi=null,Ou.call(e))}function Sv(e,t){if(!(t.state.loading&4)){var n=oi.get(e);if(n)var l=n.get(null);else{n=new Map,oi.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<a.length;u++){var s=a[u];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(n.set(s.dataset.precedence,s),l=s)}l&&n.set(null,l)}a=t.instance,s=a.getAttribute("data-precedence"),u=n.get(s)||l,u===l&&n.set(null,a),n.set(s,a),this.count++,l=Ou.bind(this),a.addEventListener("load",l),a.addEventListener("error",l),u?u.parentNode.insertBefore(a,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var Ua={$$typeof:W,Provider:null,Consumer:null,_currentValue:ve,_currentValue2:ve,_threadCount:0};function Nv(e,t,n,l,a,u,s,r,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Mi(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mi(0),this.hiddenUpdates=Mi(null),this.identifierPrefix=l,this.onUncaughtError=a,this.onCaughtError=u,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function Um(e,t,n,l,a,u,s,r,m,g,x,j){return e=new Nv(e,t,n,s,m,g,x,j,r),t=1,u===!0&&(t|=24),u=jt(3,null,null,t),e.current=u,u.stateNode=e,t=cc(),t.refCount++,e.pooledCache=t,t.refCount++,u.memoizedState={element:l,isDehydrated:n,cache:t},dc(u),e}function qm(e){return e?(e=oa,e):oa}function Lm(e,t,n,l,a,u){a=qm(a),l.context===null?l.context=a:l.pendingContext=a,l=ul(t),l.payload={element:n},u=u===void 0?null:u,u!==null&&(l.callback=u),n=sl(e,l,t),n!==null&&(Dt(n,e,t),cu(n,e,t))}function Vm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Jr(e,t){Vm(e,t),(e=e.alternate)&&Vm(e,t)}function Ym(e){if(e.tag===13||e.tag===31){var t=Bl(e,67108864);t!==null&&Dt(t,e,67108864),Jr(e,67108864)}}function Gm(e){if(e.tag===13||e.tag===31){var t=Zt();t=Ti(t);var n=Bl(e,t);n!==null&&Dt(n,e,t),Jr(e,t)}}var qa=!0;function xv(e,t,n,l){var a=K.T;K.T=null;var u=J.p;try{J.p=2,Kr(e,t,n,l)}finally{J.p=u,K.T=a}}function _v(e,t,n,l){var a=K.T;K.T=null;var u=J.p;try{J.p=8,Kr(e,t,n,l)}finally{J.p=u,K.T=a}}function Kr(e,t,n,l){if(qa){var a=Ir(l);if(a===null)Br(e,t,l,di,n),Xm(e,l);else if(Ev(a,e,t,n,l))l.stopPropagation();else if(Xm(e,l),t&4&&-1<wv.indexOf(e)){for(;a!==null;){var u=Pl(a);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var s=El(u.pendingLanes);if(s!==0){var r=u;for(r.pendingLanes|=2,r.entangledLanes|=2;s;){var m=1<<31-Lt(s);r.entanglements[1]|=m,s&=~m}Tn(u),(Ue&6)===0&&(Fs=Ut()+500,wu(0))}}break;case 31:case 13:r=Bl(u,2),r!==null&&Dt(r,u,2),ei(),Jr(u,2)}if(u=Ir(l),u===null&&Br(e,t,l,di,n),u===a)break;a=u}a!==null&&l.stopPropagation()}else Br(e,t,l,null,n)}}function Ir(e){return e=zi(e),Fr(e)}var di=null;function Fr(e){if(di=null,e=Al(e),e!==null){var t=w(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=R(t),e!==null)return e;e=null}else if(n===31){if(e=D(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return di=e,null}function $m(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Dh()){case To:return 2;case Co:return 8;case Xu:case Hh:return 32;case Bo:return 268435456;default:return 32}default:return 32}}var Wr=!1,bl=null,gl=null,Sl=null,ju=new Map,Ru=new Map,Nl=[],wv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Xm(e,t){switch(e){case"focusin":case"focusout":bl=null;break;case"dragenter":case"dragleave":gl=null;break;case"mouseover":case"mouseout":Sl=null;break;case"pointerover":case"pointerout":ju.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ru.delete(t.pointerId)}}function ku(e,t,n,l,a,u){return e===null||e.nativeEvent!==u?(e={blockedOn:t,domEventName:n,eventSystemFlags:l,nativeEvent:u,targetContainers:[a]},t!==null&&(t=Pl(t),t!==null&&Ym(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function Ev(e,t,n,l,a){switch(t){case"focusin":return bl=ku(bl,e,t,n,l,a),!0;case"dragenter":return gl=ku(gl,e,t,n,l,a),!0;case"mouseover":return Sl=ku(Sl,e,t,n,l,a),!0;case"pointerover":var u=a.pointerId;return ju.set(u,ku(ju.get(u)||null,e,t,n,l,a)),!0;case"gotpointercapture":return u=a.pointerId,Ru.set(u,ku(Ru.get(u)||null,e,t,n,l,a)),!0}return!1}function Qm(e){var t=Al(e.target);if(t!==null){var n=w(t);if(n!==null){if(t=n.tag,t===13){if(t=R(n),t!==null){e.blockedOn=t,Ho(e.priority,function(){Gm(n)});return}}else if(t===31){if(t=D(n),t!==null){e.blockedOn=t,Ho(e.priority,function(){Gm(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function mi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ir(e.nativeEvent);if(n===null){n=e.nativeEvent;var l=new n.constructor(n.type,n);ki=l,n.target.dispatchEvent(l),ki=null}else return t=Pl(n),t!==null&&Ym(t),e.blockedOn=n,!1;t.shift()}return!0}function Zm(e,t,n){mi(e)&&n.delete(t)}function Av(){Wr=!1,bl!==null&&mi(bl)&&(bl=null),gl!==null&&mi(gl)&&(gl=null),Sl!==null&&mi(Sl)&&(Sl=null),ju.forEach(Zm),Ru.forEach(Zm)}function hi(e,t){e.blockedOn===t&&(e.blockedOn=null,Wr||(Wr=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,Av)))}var pi=null;function Jm(e){pi!==e&&(pi=e,i.unstable_scheduleCallback(i.unstable_NormalPriority,function(){pi===e&&(pi=null);for(var t=0;t<e.length;t+=3){var n=e[t],l=e[t+1],a=e[t+2];if(typeof l!="function"){if(Fr(l||n)===null)continue;break}var u=Pl(n);u!==null&&(e.splice(t,3),t-=3,Rc(u,{pending:!0,data:a,method:n.method,action:l},l,a))}}))}function La(e){function t(m){return hi(m,e)}bl!==null&&hi(bl,e),gl!==null&&hi(gl,e),Sl!==null&&hi(Sl,e),ju.forEach(t),Ru.forEach(t);for(var n=0;n<Nl.length;n++){var l=Nl[n];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Nl.length&&(n=Nl[0],n.blockedOn===null);)Qm(n),n.blockedOn===null&&Nl.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var a=n[l],u=n[l+1],s=a[Ot]||null;if(typeof u=="function")s||Jm(n);else if(s){var r=null;if(u&&u.hasAttribute("formAction")){if(a=u,s=u[Ot]||null)r=s.formAction;else if(Fr(a)!==null)continue}else r=s.action;typeof r=="function"?n[l+1]=r:(n.splice(l,3),l-=3),Jm(n)}}}function Km(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(s){return a=s})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Pr(e){this._internalRoot=e}yi.prototype.render=Pr.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(o(409));var n=t.current,l=Zt();Lm(n,l,e,t,null,null)},yi.prototype.unmount=Pr.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Lm(e.current,2,null,e,null,null),ei(),t[Wl]=null}};function yi(e){this._internalRoot=e}yi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Do();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Nl.length&&t!==0&&t<Nl[n].priority;n++);Nl.splice(n,0,e),n===0&&Qm(e)}};var Im=d.version;if(Im!=="19.3.1")throw Error(o(527,Im,"19.3.1"));J.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(o(188)):(e=Object.keys(e).join(","),Error(o(268,e)));return e=X(t),e=e!==null?U(e):null,e=e===null?null:e.stateNode,e};var Mv={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:K,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vi.isDisabled&&vi.supportsFiber)try{Ya=vi.inject(Mv),qt=vi}catch{}}return Du.createRoot=function(e,t){if(!E(e))throw Error(o(299));var n=!1,l="",a=qd,u=Ld,s=Vd;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=Um(e,1,!1,null,null,n,l,null,a,u,s,Km),e[Wl]=t.current,Cr(e),new Pr(t)},Du.hydrateRoot=function(e,t,n){if(!E(e))throw Error(o(299));var l=!1,a="",u=qd,s=Ld,r=Vd,m=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(s=n.onCaughtError),n.onRecoverableError!==void 0&&(r=n.onRecoverableError),n.formState!==void 0&&(m=n.formState)),t=Um(e,1,!0,t,n??null,l,a,m,u,s,r,Km),t.context=qm(null),n=t.current,l=Zt(),l=Ti(l),a=ul(l),a.callback=null,sl(n,a,l),n=l,t.current.lanes=n,$a(t,n),Tn(t),e[Wl]=t.current,Cr(e),new yi(t)},Du.version="19.3.1",Du}var sh;function Hv(){if(sh)return no.exports;sh=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(d){console.error(d)}}return i(),no.exports=Dv(),no.exports}var Uv=Hv();function Ni(i){return c.jsxs("svg",{viewBox:"0 0 28 28",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[c.jsx("path",{d:"M8.8 12.6 18.2 7.4",className:"constellation-edge"}),c.jsx("path",{d:"M8.8 15.4 18.2 20.6",className:"constellation-edge"}),c.jsx("path",{d:"M20.5 9.2 20.5 18.8",className:"constellation-edge"}),c.jsx("circle",{cx:"6.5",cy:"14",r:"2.7",className:"constellation-node-origin"}),c.jsx("circle",{cx:"20.5",cy:"6.2",r:"2.7",className:"constellation-node-hop"}),c.jsx("circle",{cx:"20.5",cy:"21.8",r:"2.7",className:"constellation-node-hop"})]})}function Jn(i){return c.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[c.jsx("circle",{cx:"12",cy:"12",r:"9"}),c.jsx("path",{d:"m6.2 6.2 11.6 11.6"})]})}function gi(i){return c.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[c.jsx("circle",{cx:"12",cy:"12",r:"9"}),c.jsx("path",{d:"m8.8 12.2 2.2 2.2 4.3-4.3"})]})}function gh(i){return c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:c.jsx("path",{d:"m9 6 6 6-6 6"})})}function qv(i){return c.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[c.jsx("rect",{x:"9",y:"9",width:"11",height:"11",rx:"2"}),c.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Lv(i){return c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:c.jsx("path",{d:"m5 12.5 4.5 4.5 9.5-9.5"})})}function ih(i){return c.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[c.jsx("path",{d:"M12 4v11"}),c.jsx("path",{d:"m7.5 11.5 4.5 4.5 4.5-4.5"}),c.jsx("path",{d:"M4.5 19.5h15"})]})}function ch(i){return c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:c.jsx("path",{d:"m6 6 12 12M18 6 6 18"})})}function Sh(i){return c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:c.jsx("path",{d:"M3 12h4l2.5-6 5 12 2.5-6H21"})})}const Hu=["fetch","XHR","sendBeacon","EventSource"],Vv=60,mt="0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5";function xo(i,d){const h=()=>({fetch:"not_run",XHR:"not_run",sendBeacon:"not_run",EventSource:"not_run"}),o=D=>{const A=h();for(const X of Hu){const U=D.outcomes.find(y=>y.api===X);U?U.status==="blocked"?A[X]="partial":U.status==="unsupported"?A[X]="unsupported":U.status==="error"?A[X]="error":A[X]="not_run":A[X]="not_run"}return A};if(d&&d.status!=="verified"){const D=o(d),A=!!(i&&i.overall==="verified"),X=A?" (prior 8/8 matrix invalidated)":"";let U;d.status==="error"?U=`Latest single-host browser guard error on ${d.targetHost}: ${d.errorCount} failure(s), ${d.blockedCount}/${d.totalChecks} blocked${X}`:d.status==="unsupported"?U=`Latest single-host browser guard unsupported on ${d.targetHost}: 0/${d.totalChecks} APIs available${X}`:U=`Latest single-host browser guard partial on ${d.targetHost}: ${d.blockedCount}/${d.totalChecks} blocked, ${d.unsupportedCount} unsupported${X}`;const y=Hu.map(fe=>`${fe}: ${D[fe]}`).join(", "),Y=`- Browser guard latest check (${d.targetHost}): **${d.status}** (${d.blockedCount}/${d.totalChecks} blocked, ${d.unsupportedCount} unsupported, ${d.errorCount} errors; ${y})${A?" [prior 8/8 matrix invalidated]":""}`;return{source:"single_target",overall:d.status,bannerTone:"warn",bannerText:U,apiStates:D,markdownLine:Y,supersededPriorMatrix:A}}if(i&&i.overall!=="not_run"){const D={fetch:i.apiStates.fetch,XHR:i.apiStates.XHR,sendBeacon:i.apiStates.sendBeacon,EventSource:i.apiStates.EventSource};let A,X;i.overall==="verified"?(A="emerald",X=`Browser guard matrix verified: ${i.blockedCalls}/${i.totalChecks} calls blocked across ${i.targets.length} RPC hosts`):i.overall==="partial"?(A="warn",X=`Partial browser guard check: ${i.blockedCalls}/${i.totalChecks} blocked, ${i.unsupportedCalls} unsupported`):i.overall==="unsupported"?(A="warn",X=`Browser guard unsupported in this runtime: 0/${i.totalChecks} APIs available`):(A="warn",X=`Browser guard check error: ${i.errorCalls} failure(s), ${i.blockedCalls}/${i.totalChecks} blocked`);const U=Hu.map(Y=>`${Y}: ${D[Y]}`).join(", "),y=`- Browser matrix check status: **${i.overall}** (${i.blockedCalls}/${i.totalChecks} blocked, ${i.unsupportedCalls} unsupported, ${i.errorCalls} errors; ${U})`;return{source:"matrix",overall:i.overall,bannerTone:A,bannerText:X,apiStates:D,markdownLine:y,supersededPriorMatrix:!1}}if(d){const D=o(d),A=Hu.map(y=>`${y}: ${D[y]}`).join(", "),X=`Partial browser check (${d.blockedCount}/${d.totalChecks} blocked on ${d.targetHost}; run 2-host check for 8/8 matrix)`,U=`- Browser guard latest check (${d.targetHost}): **partial** (${d.blockedCount}/${d.totalChecks} blocked, ${d.unsupportedCount} unsupported, ${d.errorCount} errors; ${A})`;return{source:"single_target",overall:"partial",bannerTone:"neutral",bannerText:X,apiStates:D,markdownLine:U,supersededPriorMatrix:!1}}const E=i?.totalChecks??8,w=h(),R=Hu.map(D=>`${D}: ${w[D]}`).join(", ");return{source:"not_run",overall:"not_run",bannerTone:"neutral",bannerText:`Browser egress guard: Not Run yet in this session (0/${E} matrix checks)`,apiStates:w,markdownLine:i?`- Browser matrix check status: **not_run** (0/${E} blocked, 0 unsupported, 0 errors; ${R})`:null,supersededPriorMatrix:!1}}const rh=/^[0-9a-f]{64}$/,Yv=/^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,Gv=/^\d+$/,$v=/^0x[\da-f]{40}$/i,Xv=/^0x[\da-f]{64}$/i,Qv=["setup","app","baseline"],Zv=["directory","gateway","baseline","unexpected","bypass"],Il=["wallet_metadata_shield","defi_quote_simulation","contract_safety_agent"],fo=["bsc-rpc.publicnode.com","opbnb-mainnet-rpc.bnbchain.org"],xi=["api.ipify.org","checkip.amazonaws.com","icanhazip.com"],Nh="validator.nymtech.net",so=[{route:"clearnet",kind:"directory",destination:Nh,reason:"Discover network topology and exits before a tunnel exists"},{route:"clearnet",kind:"gateway",destination:"Observed Nym entry WebSocket during isolated setup",reason:"Transport encrypted packets to the entry gateway"},{route:"clearnet",kind:"baseline",destination:xi.join(", "),reason:"IP comparison only, after shielded requests"},{route:"mixnet",kind:"echo",destination:xi.join(", "),reason:"Observe the exit IP"},{route:"mixnet",kind:"rpc",destination:"https://bsc-rpc.publicnode.com",reason:"bsc read-only JSON-RPC"},{route:"mixnet",kind:"rpc",destination:"https://opbnb-mainnet-rpc.bnbchain.org",reason:"opbnb read-only JSON-RPC"}],mo=["eth_chainId","eth_blockNumber"],xh=[...mo,"eth_getCode","eth_getStorageAt","eth_getStorageAt","eth_getLogs"],Jv={wallet_metadata_shield:[...mo,"eth_getBalance",...Array(8).fill("eth_call")].sort().join(","),defi_quote_simulation:[...mo,"eth_call","eth_call","eth_estimateGas","eth_call"].sort().join(","),contract_safety_agent:[...xh].sort().join(",")},Kv={wallet_metadata_shield:"",defi_quote_simulation:"",contract_safety_agent:[...xh].sort().join(",")};function Ze(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}function cn(i){return typeof i=="number"&&Number.isFinite(i)&&i>=0}function io(i){return i===null||cn(i)}function Kt(i){return typeof i=="string"&&Gv.test(i)}function Fl(i){return typeof i=="string"&&$v.test(i)}function _h(i){return typeof i=="string"&&Xv.test(i)}function Iv(i){return typeof i=="string"&&Qv.includes(i)}function Fv(i){return typeof i=="string"&&Zv.includes(i)}function Wv(i){if(!Array.isArray(i)||i.length!==so.length)return!1;for(let d=0;d<so.length;d+=1){const h=i[d],o=so[d];if(!Ze(h)||h.route!==o.route||h.kind!==o.kind||h.destination!==o.destination||h.reason!==o.reason)return!1}return!0}function wh(i){return i.toLowerCase().replace(/\.+$/,"")}function Pv(i,d,h,o){const E=wh(i);return fo.includes(E)?"bypass":h==="baseline"&&d===443&&xi.includes(E)?"baseline":E===Nh&&d===443?"directory":o.has(`${E}:${d}`)?"gateway":"unexpected"}function eb(i){const d=[...i].sort((w,R)=>w-R),h=w=>d[Math.ceil(w*d.length)-1]??null,o=h(.5),E=h(.95);return{p50Ms:o,p95Ms:E,deltaMs:o===null||E===null?null:E-o}}function tb(i){if(!Ze(i)||!Kt(i.blockNumber)||!Fl(i.owner)||!Fl(i.spender)||!Kt(i.nativeWei)||!Array.isArray(i.assets)||i.assets.length!==4)return!1;const d=[];for(const h of i.assets){if(!Ze(h)||typeof h.symbol!="string"||!Fl(h.address)||!Kt(h.balance)||!Kt(h.allowance)||typeof h.risk!="string")return!1;d.push(h.symbol)}return d.sort().join(",")==="CAKE,USDC,USDT,WBNB"}function nb(i){if(!Ze(i)||!Fl(i.pair)||!Kt(i.blockNumber)||!Kt(i.reserveUSDT)||!Kt(i.reserveWBNB)||!Kt(i.quoteGasAtLatest)||!_h(i.digest)||i.signed!==!1||!Ze(i.typedData)||i.typedData.primaryType!=="QuotePreview")return!1;const d=i.typedData.message;return!(!Ze(d)||!Kt(d.amountIn)||!Kt(d.amountOut)||!Kt(d.blockNumber))}function oh(i){return!(!Ze(i)||typeof i.id!="number"||!Number.isFinite(i.id)||!Fl(i.address)||!Kt(i.blockNumber)||!Kt(i.fromBlock)||!_h(i.codeHash)||typeof i.codeBytes!="number"||!Number.isFinite(i.codeBytes)||i.codeBytes<=0||i.implementation!==null&&!Fl(i.implementation)||i.admin!==null&&!Fl(i.admin)||!Ze(i.counts)||typeof i.counts.Transfer!="number"||!Number.isSafeInteger(i.counts.Transfer)||i.counts.Transfer<0||typeof i.counts.Approval!="number"||!Number.isSafeInteger(i.counts.Approval)||i.counts.Approval<0)}function lb(i){return!Array.isArray(i)||i.length!==2||!oh(i[0])||!oh(i[1])?!1:i[0].id===56&&i[1].id===204}function ho(i,d){return i==="wallet_metadata_shield"?tb(d):i==="defi_quote_simulation"?nb(d):lb(d)}function Eh(i){return!(!Ze(i)||i.network!=="bsc"&&i.network!=="opbnb"||!Array.isArray(i.methods)||i.methods.length<1||i.methods.some(d=>typeof d!="string")||!cn(i.elapsedMs)||i.status!==null&&(typeof i.status!="number"||!Number.isFinite(i.status))||typeof i.ok!="boolean")}function _o(i,d){if(!Ze(d)||!cn(d.elapsedMs)||d.error!==null||!ho(i,d.result)||!Array.isArray(d.requests)||!d.requests.every(o=>Eh(o)&&o.ok&&o.status===200))return!1;const h=o=>d.requests.filter(E=>E.network===o).flatMap(E=>E.methods).sort().join(",");return h("bsc")===Jv[i]&&h("opbnb")===Kv[i]}function Ah(i){return!Ze(i)||i.setupError||!i.ip||i.ip.different!==!0||i.ip.direct===i.ip.viaNym||!Array.isArray(i.receipts)||i.receipts.length!==fo.length||!fo.every(h=>i.receipts.some(o=>Ze(o)&&o.event==="bypass-blocked"&&o.host===h&&cn(o.decisionMs)&&o.decisionMs<1))||!Array.isArray(i.sockets)||!["gateway","directory","baseline"].every(h=>i.sockets.some(o=>Ze(o)&&o.kind===h))||i.sockets.some(h=>Ze(h)&&(h.kind==="unexpected"||h.kind==="bypass"))||!i.sockets.some(h=>Ze(h)&&h.kind==="baseline"&&h.host===i.ip?.host)||!Ze(i.flows)?!1:Il.every(h=>{const o=i.flows[h];return!Ze(o)||!Array.isArray(o.samples)?!1:o.samples.length===i.targetRuns&&o.samples.every(E=>_o(h,E))})}function Yu(i){const d=[];if(!Ze(i))return{ok:!1,issues:["Routing proof root must be a JSON object"]};if(i.version!==1&&d.push("Unsupported proof version"),(typeof i.node!="string"||!i.node.trim())&&d.push("Missing Node runtime version"),(typeof i.timestamp!="string"||!Yv.test(i.timestamp))&&d.push("Invalid ISO timestamp"),cn(i.setupMs)||d.push("Invalid setupMs"),i.setupError!==null&&typeof i.setupError!="string"&&d.push("Invalid setupError"),(typeof i.targetRuns!="number"||!Number.isSafeInteger(i.targetRuns)||i.targetRuns<1)&&d.push("Invalid targetRuns"),i.verdict!=="PASS"&&i.verdict!=="INCOMPLETE"&&d.push("Verdict must be PASS or INCOMPLETE"),(!Array.isArray(i.errors)||i.errors.some(h=>typeof h!="string"))&&d.push("Invalid errors list"),Array.isArray(i.ledger)?Wv(i.ledger)||d.push("Declared route policy ledger does not match core audit policy"):d.push("Invalid ledger array"),!Array.isArray(i.receipts))d.push("Invalid receipts array");else for(const h of i.receipts)if(!Ze(h)||h.event!=="bypass-blocked"||typeof h.host!="string"||!cn(h.decisionMs)){d.push("Malformed bypass receipt entry");break}if(!Array.isArray(i.sockets))d.push("Invalid sockets array");else{let h=!0;for(const o of i.sockets)if(!Ze(o)||!Iv(o.phase)||typeof o.host!="string"||typeof o.port!="number"||!Number.isFinite(o.port)||!Fv(o.kind)){d.push("Malformed observed socket entry"),h=!1;break}if(h){const o=i.sockets,E=o.find(R=>R.phase==="setup"&&R.port===9001&&R.kind==="gateway"),w=new Set(E?[`${wh(E.host)}:9001`]:[]);o.some(R=>R.kind!==Pv(R.host,R.port,R.phase,w))&&d.push("Observed socket classification does not match core audit rules")}}if(i.ip!==null&&(Ze(i.ip)?((typeof i.ip.host!="string"||!xi.includes(i.ip.host))&&d.push("Invalid ip.host echo service"),(typeof i.ip.direct!="string"||!rh.test(i.ip.direct))&&d.push("Invalid ip.direct HMAC digest"),(typeof i.ip.viaNym!="string"||!rh.test(i.ip.viaNym))&&d.push("Invalid ip.viaNym HMAC digest"),typeof i.ip.different!="boolean"?d.push("Invalid ip.different flag"):typeof i.ip.direct=="string"&&typeof i.ip.viaNym=="string"&&i.ip.different!==(i.ip.direct!==i.ip.viaNym)&&d.push("Inconsistent ip.different flag"),(!cn(i.ip.directMs)||!cn(i.ip.viaNymMs))&&d.push("Invalid ip latency timings"),typeof i.ip.deltaMs!="number"||!Number.isFinite(i.ip.deltaMs)?d.push("Invalid ip.deltaMs"):cn(i.ip.directMs)&&cn(i.ip.viaNymMs)&&i.ip.deltaMs!==i.ip.viaNymMs-i.ip.directMs&&d.push("Inconsistent ip.deltaMs calculation")):d.push("Invalid ip evidence object")),!Ze(i.flows))d.push("Missing flows map");else{const h=Object.keys(i.flows).filter(o=>!Il.includes(o));h.length>0&&d.push(`Unexpected flow keys: ${h.join(", ")}`);for(const o of Il){const E=i.flows[o];if(!Ze(E)){d.push(`Missing flow ${o}`);continue}if(!Array.isArray(E.samples))d.push(`Missing samples array for ${o}`);else{let w=!0;for(let R=0;R<E.samples.length;R+=1){const D=E.samples[R];if(!Ze(D)){d.push(`Malformed sample ${R+1} in ${o}`),w=!1;continue}cn(D.elapsedMs)||(d.push(`Invalid elapsedMs in ${o} sample ${R+1}`),w=!1),D.error!==null&&typeof D.error!="string"&&(d.push(`Invalid error field in ${o} sample ${R+1}`),w=!1),(!Array.isArray(D.requests)||!D.requests.every(Eh))&&d.push(`Invalid rpcRequests in ${o} sample ${R+1}`),D.error===null?ho(o,D.result)||d.push(`Invalid nested result schema in ${o} sample ${R+1}`):D.result!==null&&D.result!==void 0&&(ho(o,D.result)||d.push(`Malformed non-null result in ${o} sample ${R+1}`))}if(w){const R=E.samples.filter(A=>A.error===null).map(A=>A.elapsedMs),D=eb(R);(E.p50Ms!==D.p50Ms||E.p95Ms!==D.p95Ms||E.deltaMs!==D.deltaMs)&&d.push(`Inconsistent percentiles for ${o}`)}}(!io(E.p50Ms)||!io(E.p95Ms)||!io(E.deltaMs))&&d.push(`Invalid percentile numbers for ${o}`),E.directRpcMs!==null&&d.push(`Flow ${o} directRpcMs must be null (fail-closed)`)}}if(d.length===0){const h=i,o=Ah(h);h.verdict==="PASS"!==o&&d.push(h.verdict==="PASS"?"Proof claims PASS without satisfying all core audit invariants":"Proof claims INCOMPLETE despite satisfying all core PASS invariants")}return{ok:d.length===0,issues:d}}function ab(i){const d=new Set,h=Array.isArray(i?.samples)?i.samples:[];for(const E of h){const w=Array.isArray(E?.requests)?E.requests:[];for(const R of w)(R?.network==="bsc"||R?.network==="opbnb")&&d.add(R.network)}const o=[];return d.has("bsc")&&o.push("bsc"),d.has("opbnb")&&o.push("opbnb"),o}function Gu(i){const d={};let h=0,o=0,E=0;const w=new Set,R=Ze(i?.flows)?i.flows:{},D=typeof i?.targetRuns=="number"&&Number.isSafeInteger(i.targetRuns)&&i.targetRuns>0?i.targetRuns:0;for(const M of Il){const Q=R[M],k=Array.isArray(Q?.samples)?Q.samples:[],z=k.filter(me=>_o(M,me)),de=z.length;o+=de;for(const me of z)for(const Ne of me.requests)E+=Ne.methods.length;const be=ab(Q);for(const me of be)w.add(me);d[M]={completed:de,total:k.length,targetRuns:D,networks:be},de===D&&de>0&&k.length===D&&(h+=1)}const A=Array.isArray(i?.sockets)?i.sockets:[],X=Array.isArray(i?.receipts)?i.receipts:[],U=M=>Ze(M)&&typeof M.host=="string"&&typeof M.port=="number"&&Number.isFinite(M.port),y=A.filter(M=>Ze(M)&&(M.kind==="unexpected"||M.kind==="bypass")),Y=[...new Set(A.filter(M=>U(M)&&M.phase==="setup"&&M.kind==="directory").map(M=>`${M.host}:${M.port}`))],fe=[...new Set(A.filter(M=>U(M)&&M.phase==="setup"&&M.kind==="gateway").map(M=>`${M.host}:${M.port}`))],re=[...new Set(A.filter(M=>U(M)&&M.phase==="baseline"&&M.kind==="baseline").map(M=>`${M.host}:${M.port}`))],ie=A.filter(M=>Ze(M)&&M.phase==="app").length,ce=[];w.has("bsc")&&ce.push("bsc"),w.has("opbnb")&&ce.push("opbnb");const Te=X.map(M=>M?.decisionMs).filter(M=>cn(M)),Ce=Te.length>0?Math.max(...Te):null,F=!!(i?.ip&&i.ip.different&&i.ip.direct!==i.ip.viaNym),L=i?.verdict==="PASS"&&Ah(i);return{totalFlows:Il.length,completedFlows:h,completedRuns:o,totalTargetRuns:D*Il.length,totalRpcCalls:E,flowStats:d,unexpectedSockets:y,setupDirectorySockets:Y,setupGatewaySockets:fe,postRunBaselineSockets:re,appPhaseSocketCount:ie,observedChains:ce,maxNodeDecisionMs:Ce,ipDifferent:F,isCompletePass:L}}async function Mh(i){const d=i instanceof Uint8Array?new Uint8Array(i):new Uint8Array(i),h=await globalThis.crypto.subtle.digest("SHA-256",d);return Array.from(new Uint8Array(h)).map(o=>o.toString(16).padStart(2,"0")).join("")}async function bi(i){const d=new TextEncoder().encode(i);return Mh(d)}function po(i,d=18,h=4){try{const o=BigInt(i),E=10n**BigInt(d),w=o/E,R=o%E,D=w.toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");if(h<=0)return D;const A=R.toString().padStart(d,"0").slice(0,h);return`${D}.${A}`}catch{return"0"}}function Si(i,d=18){try{const h=BigInt(i),o=10n**BigInt(d),E=Number(h/(o/100n))/100;return E>=1e6?`${(E/1e6).toFixed(2)}M`:E>=1e4?`${Math.round(E).toLocaleString("en-US")}`:E>=100?E.toLocaleString("en-US",{maximumFractionDigits:2}):po(i,d,4)}catch{return"0"}}function wl(i,d=6,h=4){return h<=0?i.length<=d?i:`${i.slice(0,d)}...`:i.length<=d+h+3?i:`${i.slice(0,d)}...${i.slice(-h)}`}function Ht(i,d=0){return i==null||Number.isNaN(i)?"Blocked by design":`${i.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d})} ms`}function Th(i,d=2){return i==null||Number.isNaN(i)?"—":`${(i/1e3).toFixed(d)}s`}function rn(i,d=2){if(i==null||Number.isNaN(i))return"—";const h=10**-d;return i<h?`<${h.toFixed(d)} ms`:`${i.toFixed(d)} ms`}function Lu(i){try{return BigInt(i).toLocaleString("en-US")}catch{return i}}function ub(i,d,h,o){const E=Gu(i),w=y=>y===null?"—":y.toFixed(2),R=Math.max(o?.totalSessionBlocks??d.length,d.length),D=Il.map(y=>{const Y=i?.flows?.[y],re=(Array.isArray(Y?.samples)?Y.samples:[]).filter(ie=>_o(y,ie)).length;return`| ${y} | ${re} / ${i.targetRuns} | ${w(Y?.p50Ms??null)} | ${w(Y?.p95Ms??null)} | ${w(Y?.deltaMs??null)} |`});let A;o?.shaStatus==="error"?A=`Proof Bundle SHA-256: computation error in browser (expected \`${mt}\`)`:h===null?A=`Proof Bundle SHA-256: not computed yet (expected \`${mt}\`)`:h===mt?A=`Proof Bundle SHA-256: \`${h}\` (verified match in browser)`:A=`Proof Bundle SHA-256: \`${h}\` (MISMATCH: expected \`${mt}\`)`;const X=[];if(o?.matrixStatus||o?.lastTargetReport){const y=xo(o?.matrixStatus,o?.lastTargetReport);y.markdownLine&&X.push(y.markdownLine)}return["# VeilRPC combined routing report (saved Node audit + browser session)","",`**${i.verdict}** | Saved Node run ${i.timestamp} | Node ${i.node}`,"",`Tunnel setup took ${w(i.setupMs)} ms${i.setupError?` (setupError: ${i.setupError})`:""}.`,A,"","## Declared route policy (allowed candidates)","",...i.ledger.map(y=>`- ${y.route} | ${y.destination} — ${y.reason}`),"","## Observed Node TCP sockets (main-thread diagnostics)","",`Pre-tunnel bootstrap (setup phase): directory ${E.setupDirectorySockets.join(", ")||"none"}; entry gateway ${E.setupGatewaySockets.join(", ")||"none"}.`,`App phase clearnet sockets observed: ${E.appPhaseSocketCount}. Post-run IP comparison (baseline phase): ${E.postRunBaselineSockets.join(", ")||"none"}.`,"",...i.sockets.length>0?i.sockets.map(y=>`- ${y.phase} | ${y.host}:${y.port} | ${y.kind}`):["- No sockets recorded in this proof."],"","## Source IP comparison (single post-run echo, n=1)","",...i.ip?[`Same service at https://${i.ip.host} | addresses ${i.ip.different?"differ":"match"}`,`- Direct ${w(i.ip.directMs)} ms | ${i.ip.direct}`,`- Nym (single run) ${w(i.ip.viaNymMs)} ms | ${i.ip.viaNym}`,`- Nym minus direct ${w(i.ip.deltaMs)} ms`,"","Fingerprints use HMAC-SHA256 with one discarded random key per run. Repeat the check to verify. Exit ownership is unverified."]:["No matched IP evidence in this saved Node run."],"","## Bypass checks (saved Node audit)","",...i.receipts.length>0?i.receipts.map(y=>`- ${y.event} | ${y.host} | ${rn(y.decisionMs,4)} decision`):["- No Node bypass receipts recorded."],"","## Browser fail-closed guard receipts (this browser session)","",`Total browser session blocks: ${R} (recent buffer: ${d.length} retained, max ${Vv}).`,...X,...d.length>0?d.map(y=>`- ${y.event} | ${y.api} | ${y.host} | ${rn(y.decisionMs,4)} (${y.timestamp})`):["- No interactive browser bypass simulation triggered yet in this session."],"","In this browser session, installed wrappers on available global fetch, XMLHttpRequest.open, navigator.sendBeacon, and EventSource APIs block configured RPC hosts fail-closed (no live browser Nym tunnel is opened here). In the saved Node audit run, net.client.socket additionally observed TCP attempts on the main thread; reused sockets, worker threads, UDP, and OS DNS are outside that check.","","## Successful flow latency in ms (saved Node audit)","","| Flow | Completed / requested | p50 | p95 | Delta p95 - p50 |","|---|---:|---:|---:|---:|",...D,"",`Nearest rank on completed runs only (${i.targetRuns} requested per flow; for n=3 completed runs, p95 equals the maximum). In this saved Node audit run, observed BNB Chain RPC requests routed through Nym while direct RPC baselines were blocked fail-closed; only ${i.ip?.host??"the configured echo host"} had a post-run direct clearnet comparison.`,"","Empty EIP-1967 implementation/admin slots and 2-block log windows do not establish complete contract safety. DeFi quote gas is an unsigned latest-state estimate."].join(`
`)+`
`}const sb={wallet_metadata_shield:"Wallet Shield",defi_quote_simulation:"DeFi Quote",contract_safety_agent:"Contract Agent"};function ib(i,d){const h=d.includes("bsc"),o=d.includes("opbnb");return h&&o?{label:"BSC + opBNB RPC",ariaChain:"BNB Smart Chain (56) and opBNB (204) RPC"}:o&&!h?{label:"opBNB 204 RPC",ariaChain:"opBNB (204) RPC"}:i==="contract_safety_agent"?{label:"BSC + opBNB RPC",ariaChain:"BNB Smart Chain (56) and opBNB (204) RPC"}:{label:"BSC 56 RPC",ariaChain:"BNB Smart Chain (56) RPC"}}const Zn=[84,244,404,564,724,884,1044];function cb({proof:i,activeFlow:d,leakFlashKey:h,lastReceipt:o,totalBlockedCount:E,ssotValid:w=!0,shaStatus:R="verified"}){const D=ne.useMemo(()=>w?Yu(i):{ok:!1,issues:["Proof Bundle validation failed"]},[i,w]),A=w&&D.ok,X=ne.useMemo(()=>A?Gu(i):null,[A,i]);if(!A||!X)return c.jsx("div",{className:"topology-card",children:c.jsxs("div",{className:"inspector-status-banner inspector-status-banner-warn",role:"alert",children:[c.jsx(Jn,{className:"status-icon"}),c.jsx("span",{children:"Saved Node proof bundle failed structural validation. Topology rendering halted."})]})});const U=i.flows[d],y=X.flowStats[d]?.networks??[],Y=ib(d,y),fe=h>0,re=sb[d],ie=A&&i.verdict==="PASS"&&X.isCompletePass&&R==="verified",ce=R==="mismatch"?"Digest mismatch":R==="error"?"Hash unavailable":R==="checking"?"Verifying digest":ie?"2026-12-16 live capture":i.verdict,Te=U.p50Ms!==null?`p50 ${Th(U.p50Ms,2)}`:"No completed run",Ce=[{x:Zn[0],label:"Client App"},{x:Zn[1],label:"Entry Gateway"},{x:Zn[2],label:"Mix L1"},{x:Zn[3],label:"Mix L2"},{x:Zn[4],label:"Mix L3"},{x:Zn[5],label:"Exit / IPR"},{x:Zn[6],label:Y.label}],F=o?`Direct Clearnet RPC — Blocked in ${rn(o.decisionMs,2)} (${E} total)`:`Direct Clearnet RPC — Blocked in ${rn(X.maxNodeDecisionMs,3)}`;return c.jsxs("div",{className:"topology-card",children:[c.jsxs("div",{className:"topology-caption tabular",children:[c.jsx("span",{className:"topology-caption-accent",children:Te}),c.jsx("span",{className:"caption-divider","aria-hidden":"true"}),c.jsx("span",{children:re}),c.jsx("span",{className:"caption-divider","aria-hidden":"true"}),c.jsx("span",{children:ce})]}),c.jsx("div",{className:"topology-canvas",children:c.jsxs("svg",{className:"topology-svg",viewBox:"0 0 1128 198",role:"img","aria-label":`5-hop Nym Sphinx mixnet routing diagram for ${re} (${Te}) with fail-closed clearnet bypass deflection to ${Y.ariaChain}`,children:[c.jsxs("defs",{children:[c.jsx("marker",{id:"arrow-emerald",viewBox:"0 0 10 10",refX:"8",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto",children:c.jsx("path",{d:"M 1.5 2 L 8 5 L 1.5 8",fill:"none",className:"svg-stroke-emerald",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})}),c.jsx("marker",{id:"arrow-rose",viewBox:"0 0 10 10",refX:"8",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto",children:c.jsx("path",{d:"M 1.5 2 L 8 5 L 1.5 8",fill:"none",className:"svg-stroke-rose",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})})]}),Zn.slice(0,-1).map((L,M)=>{const Q=Zn[M+1];return c.jsx("line",{x1:L+29,y1:"62",x2:Q-31,y2:"62",className:"svg-line-emerald",markerEnd:"url(#arrow-emerald)"},L)}),c.jsxs("g",{className:"sphinx-rail","aria-hidden":"true",children:[c.jsx("circle",{cx:"84",cy:"62",r:"3.4",className:"sphinx-packet sphinx-packet-a"}),c.jsx("circle",{cx:"84",cy:"62",r:"3.4",className:"sphinx-packet sphinx-packet-b"})]}),Ce.map(L=>c.jsxs("g",{transform:`translate(${L.x}, 62)`,children:[c.jsx("circle",{r:"22",className:"svg-hop-circle"}),c.jsx("text",{x:"0",y:"45",textAnchor:"middle",className:"svg-hop-label",children:L.label})]},L.label)),c.jsx("path",{d:"M 84 126 L 84 140 Q 84 148 92 148 L 544 148",fill:"none",className:fe?"svg-bypass-line svg-bypass-line-hot":"svg-bypass-line"}),c.jsx("line",{x1:"556",y1:"158",x2:"572",y2:"138",className:fe?"svg-bypass-slash svg-bypass-slash-hot":"svg-bypass-slash"}),c.jsx("path",{d:"M 584 148 L 1036 148 Q 1044 148 1044 140 L 1044 128",fill:"none",className:fe?"svg-bypass-line svg-bypass-line-hot":"svg-bypass-line",markerEnd:"url(#arrow-rose)"}),fe&&c.jsx("circle",{cx:"84",cy:"130",r:"3.8",className:"leak-deflect-packet","aria-hidden":"true"},h),c.jsx("text",{x:"564",y:"182",textAnchor:"middle",className:fe?"svg-blocked-text svg-blocked-text-hot":"svg-blocked-text",children:F})]})})]})}const rb=["WBNB","USDT","USDC","CAKE"],ob=[0,5e3,1e4],wo=(1n<<256n)-1n,fb="Fetching all 4 tokens in one snapshot exposes the 4-token bundle up front (more upfront scope than a 1-token read) so switching assets and thresholds stays strictly on-device with 0 extra requests. No revoke transaction is sent.";function db(i,d){return{owner:i.owner,spender:i.spender,blockNumber:i.blockNumber,nativeWei:i.nativeWei,timestamp:d,source:"saved-node-audit",sourceLabel:"Saved Node audit (2026-12-16, BSC 56)",assets:i.assets}}const mb={owner:"0x8894e0a0c962cb723c1976a4421c95949be2d4e3",spender:"0x10ed43c718714eb63d5aa57b78b54704e256024e",blockNumber:"139639432",nativeWei:"3099209610589695998",timestamp:"Offline synthetic fixture",source:"synthetic-unlimited-example",sourceLabel:"Synthetic approval fixture (offline example)",assets:[{symbol:"WBNB",address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",balance:"3000000000000000000",allowance:"0",risk:"none"},{symbol:"USDT",address:"0x55d398326f99059ff775485246999027b3197955",balance:"0",allowance:"250000000000000000000",risk:"above current balance"},{symbol:"USDC",address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",balance:"1000000000000000000000",allowance:"500000000000000000000",risk:"active"},{symbol:"CAKE",address:"0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82",balance:"3000000000000000000",allowance:wo.toString(),risk:"unlimited"}]};function hb(i,d,h){if(!Number.isInteger(h)||h<0||h>1e4)throw new RangeError("thresholdBps must be an integer between 0 and 10000");const o=i.assets.find(X=>X.symbol===d);if(!o)throw new Error(`Unknown asset symbol: ${d}`);const E=BigInt(o.balance),w=BigInt(o.allowance);let R,D,A;return w===0n?(R="none",D="No allowance",A="Allowance is 0; PancakeSwap V2 router has no spend permission."):w===wo?(R="unlimited",D="Unlimited approval",A="Allowance equals uint256.max (unbounded spender exposure)."):E===0n&&w>0n?(R="zero-balance-exposure",D="Zero-balance approval",A="Positive allowance remains active on a zero-balance token."):w*10000n>E*BigInt(h)?(R="above-threshold",D="Above threshold",A=`Allowance exceeds ${(h/100).toFixed(0)}% (${h} bps) of token balance.`):(R="within-threshold",D="Within threshold",A=`Active allowance is at or below ${(h/100).toFixed(0)}% (${h} bps) of balance.`),{symbol:o.symbol,address:o.address,spender:i.spender,blockNumber:i.blockNumber,balance:E.toString(),allowance:w.toString(),thresholdBps:h,status:R,statusLabel:D,flagged:R!=="none"&&R!=="within-threshold",reason:A}}function pb(i){const d=BigInt(i);if(d===0n)return"0";if(d===wo)return"uint256.max (unlimited)";const h=d/10n**18n,o=(d%10n**18n).toString().padStart(18,"0").slice(0,2);return`${h.toLocaleString("en-US")}.${o}`}const Ch=`{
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
`,Bh=`{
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
`,Oh=`{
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
`,fh="VeilRPC/Hardened/1",dh="VeilRPC/LocalReview/1",yo=4096,yb={wallet_metadata_shield:2,defi_quote_simulation:3,contract_safety_agent:4},jh="0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5",vb="c2c122c14a0b40a6d910cc127f5f001bdb7a49213836ff6f9e9107cc562beb58",bb="c7c7925a2c1fed317877ec190443e5ea9d39e30c46499045cdbc9251aff33f18",gb="e8c036c2fba43e104b05c37de984bda61b9de3300f44af14ada6f85cb7d1bc2f",mh=/^[0-9a-f]{64}$/,Sb=new Set(["wallet_metadata_shield","defi_quote_simulation","contract_safety_agent"]),Nb=new Set(["setup","ready","jitter","send","http","jsonrpc","timeout","aborted","worker-exit"]),xb=["directory","gateway","baseline","bypass","unknown"];function sn(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}function Ge(i,d){return Object.prototype.hasOwnProperty.call(i,d)}function it(i){return typeof i=="number"&&Number.isSafeInteger(i)&&i>=0}function vn(i){return typeof i=="number"&&Number.isSafeInteger(i)&&i>=1}function Uu(i){return typeof i=="number"&&Number.isFinite(i)&&i>=0}function _b(i,d=yo){let h=d;for(;h<i;)h*=2;return h}function wb(i){if(i.length===0)return{p50Ms:null,p95Ms:null,deltaMs:null};const d=[...i].sort((w,R)=>w-R),h=w=>d[Math.ceil(w*d.length)-1]??null,o=h(.5),E=h(.95);return{p50Ms:o,p95Ms:E,deltaMs:o===null||E===null?null:E-o}}function Eb(i,d=jh){let h;try{h=JSON.parse(i)}catch{return{ok:!1,document:null,issues:["Invalid LocalReview JSON syntax"]}}const o=[];return sn(h)?(h.schema!==dh&&o.push(`Expected schema "${dh}"`),h.source!=="offline-scripted"&&o.push('Expected source="offline-scripted"'),(!sn(h.parentProof)||h.parentProof.file!=="routing_proof.json"||h.parentProof.sha256!==d)&&o.push("LocalReview parentProof.sha256 mismatch against pinned routing proof"),(!vn(h.combinationsEvaluated)||!vn(h.assetsCount))&&o.push("Invalid combinationsEvaluated or assetsCount"),(!it(h.postSelectionExtraRpcCalls)||!it(h.postSelectionExtraAdapterSends)||!it(h.postSelectionExtraNativeFetches)||!it(h.postSelectionExtraSocketEvents))&&o.push("Invalid postSelectionExtra* counters"),(!sn(h.positiveControl)||!vn(h.positiveControl.injectedReadsPerSelection)||!it(h.positiveControl.observedExtraReads)||typeof h.positiveControl.zeroEmissionCheckFailedAsExpected!="boolean")&&o.push("Invalid positiveControl object"),o.length>0?{ok:!1,document:null,issues:o}:{ok:!0,document:h,issues:[]}):{ok:!1,document:null,issues:["LocalReview root must be an object"]}}function hh(i,d){const h="Finite-sample distinguishability over these example flows only; not a real network classifier accuracy, packet uniformity, or anonymity metric.";if(i.length===0)return{mode:d,numerator:0,denominator:0,ratio:0,label:"0/0",groups:[],disclaimer:h};const o=new Map;for(const R of i){const D=[...new Set(R.bodyBytes)].sort((U,y)=>U-y),A=d==="body-size-only"?`body ${D.join("/")} B`:`body ${D.join("/")} B, ${R.bodyBytes.length} POSTs`;let X=o.get(A);X||(X=new Map,o.set(A,X)),X.set(R.flow,(X.get(R.flow)??0)+1)}let E=0;const w=[];for(const[R,D]of o.entries()){let A=0;const X=[];for(const[U,y]of D.entries())X.push(U),y>A&&(A=y);E+=A,w.push({key:R,flows:X.sort(),maxFreq:A})}return{mode:d,numerator:E,denominator:i.length,ratio:E/i.length,label:`${E}/${i.length}`,groups:w,disclaimer:h}}function vo(i,d={}){const h=d.expectedParentSha256??jh,o=d.expectedCompanionSha256??vb,E=q=>({ok:!1,document:null,computedVerdict:"FAIL",claimedVerdict:null,consistentWithClaim:!1,sentAttempts:0,unsentAttempts:0,totalUniqueBatchReads:0,totalAttemptPosts:0,allSent4096ZeroSpread:!1,bodySizeSpreadBytes:null,forbiddenSocketCount:0,totalGuardBlocks:0,partialCoverageCount:0,priorFailureCount:0,issues:[q],flowDistinguishabilityInputs:[]});let w;try{w=JSON.parse(i)}catch{return E("Invalid JSON syntax")}if(!sn(w)||w.schema!==fh)return E(`Expected schema "${fh}"`);if(w.source!=="live-node"&&w.source!=="offline-scripted")return E("Invalid source field (expected live-node or offline-scripted)");if(!Array.isArray(w.attempts)||!sn(w.flows))return E("Missing attempts array or flows summary");const R=w.verdict==="PASS"||w.verdict==="FAIL"||w.verdict==="UNKNOWN"?w.verdict:null;if(!R)return E("Invalid verdict field");const D=w,A=[],X=[],U=[];!sn(w.parentProof)||w.parentProof.file!=="routing_proof.json"||typeof w.parentProof.sha256!="string"||!mh.test(w.parentProof.sha256)?A.push("Invalid parentProof metadata"):w.parentProof.sha256!==h&&A.push(`parentProof.sha256 mismatch (${w.parentProof.sha256} != expected ${h})`),!sn(w.hardeningCompanion)||w.hardeningCompanion.file!=="privacy_hardening_proof.json"||typeof w.hardeningCompanion.sha256!="string"||!mh.test(w.hardeningCompanion.sha256)?A.push("Invalid hardeningCompanion metadata"):w.hardeningCompanion.sha256!==o&&A.push(`hardeningCompanion.sha256 mismatch (${w.hardeningCompanion.sha256} != expected ${o})`);let y=0,Y=Number.POSITIVE_INFINITY,fe=!1;!sn(w.jitterTargetMs)||!Ge(w.jitterTargetMs,"minMs")||!Ge(w.jitterTargetMs,"maxMs")||!it(w.jitterTargetMs.minMs)||!it(w.jitterTargetMs.maxMs)||w.jitterTargetMs.maxMs<w.jitterTargetMs.minMs?A.push("Invalid jitterTargetMs range"):(y=w.jitterTargetMs.minMs,Y=w.jitterTargetMs.maxMs,fe=!0);let re=0,ie=0,ce=0,Te=0,Ce=0,F=0;const L=[];let M=!0;const Q=new Map,k=new Map,z=new Map,de=new Map,be=new Map,me=new Map,Ne=new Map,Je=new Map;for(let q=0;q<D.attempts.length;q++){const _=D.attempts[q];if(!sn(_)){A.push(`Attempt #${q+1} is not an object`);continue}const f=_;if(!(Ge(f,"runIndex")&&vn(f.runIndex)&&Ge(f,"flow")&&typeof f.flow=="string"&&Sb.has(f.flow)&&Ge(f,"batchIndex")&&vn(f.batchIndex)&&Ge(f,"attemptIndex")&&vn(f.attemptIndex)&&Ge(f,"network")&&(f.network==="bsc"||f.network==="opbnb")&&Ge(f,"reads")&&vn(f.reads)&&Ge(f,"routeAlias")&&typeof f.routeAlias=="string"&&f.routeAlias.length>=1&&f.routeAlias.length<=48&&Ge(f,"requestedJitterMs")&&it(f.requestedJitterMs)&&Ge(f,"actualJitterMs")&&Uu(f.actualJitterMs)&&Ge(f,"setupRelMs")&&(f.setupRelMs===null||Uu(f.setupRelMs))&&Ge(f,"sendRelMs")&&(f.sendRelMs===null||Uu(f.sendRelMs))&&Ge(f,"completeRelMs")&&Uu(f.completeRelMs)&&Ge(f,"sent")&&typeof f.sent=="boolean"&&Ge(f,"compactBytes")&&(f.compactBytes===null||it(f.compactBytes))&&Ge(f,"expectedBucket")&&(f.expectedBucket===null||it(f.expectedBucket))&&Ge(f,"bodyBytes")&&(f.bodyBytes===null||it(f.bodyBytes))&&Ge(f,"paddingValid")&&(f.paddingValid===null||typeof f.paddingValid=="boolean")&&Ge(f,"responseBytes")&&(f.responseBytes===null||it(f.responseBytes))&&Ge(f,"httpStatus")&&(f.httpStatus===null||it(f.httpStatus)&&f.httpStatus>=100&&f.httpStatus<=599)&&Ge(f,"rpcOk")&&(f.rpcOk===null||typeof f.rpcOk=="boolean")&&Ge(f,"failureStage")&&(f.failureStage===null||typeof f.failureStage=="string"&&Nb.has(f.failureStage)))){A.push(`Attempt #${q+1} missing required key(s) or has invalid structural fields`);continue}const V=`${_.flow}:${_.runIndex}:${_.batchIndex}`,$=`${_.flow}:${_.runIndex}`,oe=Q.get(V)??[];oe.push(_),Q.set(V,oe);let ye=be.get(_.flow);ye||(ye=new Set,be.set(_.flow,ye)),ye.add(_.runIndex);let he=me.get($);he||(he=new Set,me.set($,he)),he.add(_.batchIndex),fe&&(_.requestedJitterMs<y||_.requestedJitterMs>Y)&&A.push(`Attempt #${q+1} (${V}#${_.attemptIndex}) requestedJitterMs=${_.requestedJitterMs} outside configured jitterTargetMs [${y}..${Y}]`),_.requestedJitterMs>0&&_.actualJitterMs<=0&&A.push(`Attempt #${q+1} (${V}#${_.attemptIndex}) requestedJitterMs=${_.requestedJitterMs} ms but recorded non-positive actualJitterMs=${_.actualJitterMs} ms`);let K=k.get(_.flow);K||(K=new Map,k.set(_.flow,K));const J=K.get(V);J!==void 0&&J!==_.reads?A.push(`Attempt #${q+1} (${V}) inconsistent reads across retries`):K.set(V,_.reads);const ve=_.httpStatus!==null&&(_.httpStatus<200||_.httpStatus>=300),$e=_.failureStage!==null||_.rpcOk===!1||ve;if($e){let tt=Ne.get(_.flow);tt||(tt=new Set,Ne.set(_.flow,tt)),tt.add(_.runIndex)}if(_.sent){if(re++,z.set(_.flow,(z.get(_.flow)??0)+1),_.bodyBytes===null||_.compactBytes===null||_.expectedBucket===null||_.paddingValid===null)X.push(`Attempt #${q+1} missing body-byte measurement`),M=!1;else if(!it(_.bodyBytes)||!it(_.compactBytes)||!it(_.expectedBucket)||typeof _.paddingValid!="boolean")A.push(`Attempt #${q+1} malformed body-byte fields`),M=!1;else{if(L.push(_.bodyBytes),_.runIndex===1&&_.attemptIndex===1){const At=de.get(_.flow)??[];At.push(_.bodyBytes),de.set(_.flow,At)}const tt=_b(_.compactBytes,yo);(_.expectedBucket!==tt||!_.paddingValid||_.bodyBytes!==_.expectedBucket)&&(A.push(`Attempt #${q+1} invalid padding or bucket (${_.bodyBytes} B vs ${tt} B)`),M=!1)}_.httpStatus===null&&_.failureStage===null&&A.push(`Attempt #${q+1} marked sent=true without httpStatus or failureStage`),ve?(A.push(`Attempt #${q+1} recorded non-2xx HTTP status (${_.httpStatus})`),_.rpcOk===!0&&A.push(`Attempt #${q+1} contradicts non-2xx HTTP ${_.httpStatus} with rpcOk=true`)):_.httpStatus!==null&&_.rpcOk===null&&_.failureStage===null&&A.push(`Attempt #${q+1} recorded HTTP ${_.httpStatus} without rpcOk or failureStage`),_.rpcOk===!1&&A.push(`Attempt #${q+1} recorded rpcOk=false`),_.failureStage!==null&&(A.push(`Attempt #${q+1} failed at stage "${_.failureStage}"`),_.rpcOk===!0&&A.push(`Attempt #${q+1} contradicts failureStage="${_.failureStage}" with rpcOk=true`))}else ie++,_.bodyBytes!==null&&A.push(`Attempt #${q+1} marked sent=false with non-null bodyBytes`),_.httpStatus!==null&&A.push(`Attempt #${q+1} marked sent=false with non-null httpStatus`),_.rpcOk===!0&&A.push(`Attempt #${q+1} marked sent=false with rpcOk=true`),_.failureStage===null?A.push(`Attempt #${q+1} marked sent=false without failureStage`):A.push(`Attempt #${q+1} unsent failure at stage "${_.failureStage}"`);$e&&F++;const ue=_.workerObservation;if(!sn(ue)||!sn(ue.socketCounts)){A.push(`Attempt #${q+1} missing or malformed workerObservation`),Ce++;continue}const xe=ue.socketCounts,Ae=xb.filter(tt=>!Object.prototype.hasOwnProperty.call(xe,tt)||!it(xe[tt]));if(Ae.length>0){A.push(`Attempt #${q+1} missing or invalid socketCounts key(s): ${Ae.join(", ")}`);continue}const ge=ue;if(!Ge(ge,"sawStart")||typeof ue.sawStart!="boolean"||!Ge(ge,"sawFinal")||typeof ue.sawFinal!="boolean"||!Ge(ge,"workerCleanExit")||typeof ue.workerCleanExit!="boolean"||!Ge(ge,"guardBlocks")||!it(ue.guardBlocks)||!Ge(ge,"coverage")||ue.coverage!=="complete"&&ue.coverage!=="partial"&&ue.coverage!=="unobserved"){A.push(`Attempt #${q+1} malformed workerObservation flags`);continue}if(Ge(ge,"workerThreadId")&&ge.workerThreadId!==void 0&&ge.workerThreadId!==null&&!vn(ge.workerThreadId)){A.push(`Attempt #${q+1} has invalid workerThreadId (${String(ge.workerThreadId)}; expected integer >= 1 or null)`);continue}Te+=ue.guardBlocks;const et=xe.bypass+xe.unknown;if(ce+=et,et>0&&A.push(`Attempt #${q+1} observed ${et} forbidden socket(s)`),ue.guardBlocks>0&&A.push(`Attempt #${q+1} recorded ${ue.guardBlocks} LeakGuard block(s)`),ue.coverage==="partial"||!ue.sawFinal?(Ce++,X.push(`Attempt #${q+1} incomplete worker observation (coverage=${ue.coverage}, sawFinal=${ue.sawFinal})`)):ue.coverage==="unobserved"?(Ce++,X.push(`Attempt #${q+1} missing worker socket observation`)):!ue.sawStart||!ue.workerCleanExit?A.push(`Attempt #${q+1} claims coverage="complete" with sawStart=${ue.sawStart}, workerCleanExit=${ue.workerCleanExit}`):vn(ue.workerThreadId)||A.push(`Attempt #${q+1} claims coverage="complete" without valid workerThreadId >= 1 (got ${String(ue.workerThreadId)})`),ue.coverage==="complete"&&vn(ue.workerThreadId)){const tt=Je.get(ue.workerThreadId);tt!==void 0?A.push(`Attempt #${q+1} reuses duplicate workerThreadId=${ue.workerThreadId} already recorded on Attempt #${tt}`):Je.set(ue.workerThreadId,q+1)}_.sent===!0&&_.httpStatus===200&&_.rpcOk===!0&&ue.coverage==="complete"&&(_.responseBytes===0?A.push(`Attempt #${q+1} recorded responseBytes=0 on a successful HTTP 200 JSON-RPC response`):_.responseBytes===null&&X.push(`Attempt #${q+1} missing responseBytes measurement (null) on a successful HTTP 200 JSON-RPC response`))}for(const[q,_]of Q.entries()){const f=[..._].sort((B,V)=>B.attemptIndex-V.attemptIndex);for(let B=0;B<f.length;B++)if(f[B].attemptIndex!==B+1){X.push(`Attempt sequence gap or duplicate in ${q}`);break}if(f.length>1)for(let B=0;B<f.length-1;B++){const V=f[B];V.rpcOk===!0&&V.failureStage===null&&A.push(`Batch ${q} retried after passing attempt #${V.attemptIndex}`)}}let Be=0,W=0;const T=["wallet_metadata_shield","defi_quote_simulation","contract_safety_agent"];for(const q of T){const _=D.flows[q];if(!sn(_)||!Array.isArray(_.succeededDurationsMs)||!vn(_.runsRequested)||!it(_.runsSucceeded)||!it(_.runsFailed)||!it(_.runsAborted)){A.push(`Flow ${q} summary malformed`);continue}const f=_.runsSucceeded+_.runsFailed+_.runsAborted;f!==_.runsRequested&&A.push(`Flow ${q} run count mismatch (${_.runsSucceeded}+${_.runsFailed}+${_.runsAborted}=${f} != ${_.runsRequested})`);const B=wb(_.succeededDurationsMs);(_.p50Ms!==B.p50Ms||_.p95Ms!==B.p95Ms||_.deltaMs!==B.deltaMs)&&A.push(`Flow ${q} percentiles do not match succeededDurationsMs`),(!Uu(_.runsSucceeded)||_.runsSucceeded!==_.succeededDurationsMs.length)&&A.push(`Flow ${q} runsSucceeded mismatch`);const V=k.get(q);let $=0;if(V)for(const ve of V.values())$+=ve;const oe=z.get(q)??0;Be+=$,W+=oe,_.uniqueBatchReads!==$&&A.push(`Flow ${q} uniqueBatchReads mismatch (${_.uniqueBatchReads} vs ${$})`),_.attemptPostCount!==oe&&A.push(`Flow ${q} attemptPostCount mismatch (${_.attemptPostCount} vs ${oe})`);const ye=be.get(q)??new Set,he=yb[q],K=Ne.get(q)??new Set;let J=0;for(const ve of ye){ve>_.runsRequested&&A.push(`Flow ${q} observed runIndex ${ve} exceeds runsRequested (${_.runsRequested})`);const ue=[...me.get(`${q}:${ve}`)??new Set].sort((Ae,ge)=>Ae-ge);let xe=ue.length>0;for(let Ae=0;Ae<ue.length;Ae++)if(ue[Ae]!==Ae+1){xe=!1;break}xe||A.push(`Flow ${q} run #${ve} has non-contiguous batchIndex sequence [${ue.join(",")}] (expected contiguous 1..${he})`),ue.some(Ae=>Ae>he)&&A.push(`Flow ${q} run #${ve} recorded batchIndex exceeding expected ${he} ([${ue.join(",")}])`),xe&&ue.length===he?J++:!K.has(ve)&&ue.length!==he&&A.push(`Flow ${q} run #${ve} recorded ${ue.length}/${he} expected batches ([${ue.join(",")}])`)}_.runsSucceeded>0&&ye.size<_.runsSucceeded&&A.push(`Flow ${q} claims runsSucceeded=${_.runsSucceeded} with only ${ye.size} run(s) recorded`),_.runsSucceeded>0&&J<_.runsSucceeded&&A.push(`Flow ${q} claims runsSucceeded=${_.runsSucceeded} but only ${J} run(s) have complete contiguous batches 1..${he}`),(_.runsFailed>0||_.runsAborted>0)&&re>0&&A.push(`Flow ${q} recorded non-zero failures/aborts (failed=${_.runsFailed}, aborted=${_.runsAborted})`)}re===0&&X.push("Zero sent samples recorded");const C=L.length>0?Math.max(...L)-Math.min(...L):null,H=re>0&&L.length===re&&M&&L.every(q=>q===yo),ae=A.length>0?"FAIL":X.length>0?"UNKNOWN":"PASS",le=R===ae;le||U.push(`File claims ${R} but independent recomputation yields ${ae}`),U.push(...A,...X);const We=T.filter(q=>(de.get(q)?.length??0)>0).map(q=>({flow:q,bodyBytes:de.get(q)}));return{ok:!0,document:D,computedVerdict:ae,claimedVerdict:R,consistentWithClaim:le,sentAttempts:re,unsentAttempts:ie,totalUniqueBatchReads:Be,totalAttemptPosts:W,allSent4096ZeroSpread:H,bodySizeSpreadBytes:C,forbiddenSocketCount:ce,totalGuardBlocks:Te,partialCoverageCount:Ce,priorFailureCount:F,issues:U,flowDistinguishabilityInputs:We}}const ph=Ch,Rh=JSON.parse(Ch),Ab=Yu(Rh),co=Rh,bo=Bh,Cn=vo(Bh,{expectedParentSha256:mt}),Mb=Oh,Eo=Eb(Oh,mt),_l=Eo.document,un={localReview:bb,hardened:gb};function Tb({wallet:i,timestamp:d,browserSessionGuardBlocks:h=0}){const[o,E]=ne.useState("saved"),[w,R]=ne.useState("WBNB"),[D,A]=ne.useState(5e3),[X,U]=ne.useState(0),[y,Y]=ne.useState(0),fe=ne.useRef(null);ne.useEffect(()=>{if(fe.current!==null){const M=Math.max(0,h-fe.current);M>0&&Y(Q=>Q+M),fe.current=null}},[X,h]);const re=ne.useMemo(()=>o==="saved"?db(i,d):mb,[o,i,d]),ie=ne.useMemo(()=>hb(re,w,D),[re,w,D]),ce=()=>{fe.current=h,U(M=>M+1)},Te=M=>{E(M),ce()},Ce=M=>{R(M),ce()},F=M=>{A(M),ce()},L=Eo.ok&&_l?`Saved Node proof: ${_l.postSelectionExtraRpcCalls} post-fetch RPCs across ${_l.combinationsEvaluated} combinations`:"Saved Node proof: validation failed";return c.jsxs("section",{className:"local-review-panel","aria-label":"Offline post-fetch asset review",children:[c.jsxs("div",{className:"local-review-head",children:[c.jsx("h3",{className:"local-review-title",children:"Offline Asset Review"}),c.jsxs("span",{className:"local-zero-badge tabular",role:"status",children:["Current browser session: ",X," local switches, ",y," browser-guard RPC blocks"]})]}),c.jsx("p",{className:"local-review-proof-note tabular",children:L}),c.jsxs("div",{className:"local-review-source-row",role:"group","aria-label":"Snapshot source",children:[c.jsx("button",{type:"button",className:o==="saved"?"run-pill run-pill-active":"run-pill","aria-pressed":o==="saved",onClick:()=>Te("saved"),children:"Saved Snapshot"}),c.jsx("button",{type:"button",className:o==="synthetic"?"run-pill run-pill-active":"run-pill","aria-pressed":o==="synthetic",onClick:()=>Te("synthetic"),children:"Synthetic Approval Case"})]}),c.jsx("div",{className:"local-asset-row",role:"group","aria-label":"Select asset offline",children:rb.map(M=>c.jsx("button",{type:"button",className:w===M?"local-chip local-chip-active":"local-chip","aria-pressed":w===M,onClick:()=>Ce(M),children:M},M))}),c.jsxs("div",{className:"local-threshold-row",role:"group","aria-label":"Allowance risk threshold",children:[c.jsx("span",{className:"local-threshold-label",children:"Threshold"}),c.jsx("div",{className:"run-pills",children:ob.map(M=>c.jsxs("button",{type:"button",className:D===M?"run-pill run-pill-active":"run-pill","aria-pressed":D===M,onClick:()=>F(M),children:[M/100,"%"]},M))})]}),c.jsxs("dl",{className:"local-review-summary",children:[c.jsxs("div",{className:"local-review-row",children:[c.jsx("dt",{children:"Asset verdict"}),c.jsx("dd",{className:ie.flagged?"local-verdict-warn":"local-verdict-ok",children:ie.statusLabel})]}),c.jsxs("div",{className:"local-review-row",children:[c.jsx("dt",{children:"Balance / Allowance"}),c.jsxs("dd",{className:"tabular",children:[Si(ie.balance)," / ",pb(ie.allowance)]})]}),c.jsxs("div",{className:"local-review-row",children:[c.jsx("dt",{children:"Snapshot metadata"}),c.jsxs("dd",{className:"tabular",children:["Block ",Lu(re.blockNumber),", ",re.sourceLabel]})]}),c.jsxs("div",{className:"local-review-row",children:[c.jsx("dt",{children:"Timestamp"}),c.jsx("dd",{className:"tabular",children:re.timestamp})]})]}),c.jsx("p",{className:"local-review-reason",children:ie.reason}),c.jsx("p",{className:"local-review-tradeoff",children:fb})]})}const Kl=Object.freeze(["fetch","XHR","sendBeacon","EventSource"]),ro=60,Cb=Object.freeze(["bsc-rpc.publicnode.com","opbnb-mainnet-rpc.bnbchain.org","bsc-dataseed.bnbchain.org","bsc-dataseed1.bnbchain.org","bsc-dataseed2.bnbchain.org","bsc-dataseed1.defibit.io","bsc-dataseed1.ninicoin.io","opbnb-rpc.publicnode.com"]),Jl=Object.freeze(["https://bsc-rpc.publicnode.com/","https://opbnb-mainnet-rpc.bnbchain.org/"]);function Va(i=Jl.length){return{overall:"not_run",targets:[],blockedCalls:0,unsupportedCalls:0,errorCalls:0,totalChecks:i*Kl.length,maxDecisionMs:null,apiStates:{fetch:"not_run",XHR:"not_run",sendBeacon:"not_run",EventSource:"not_run"}}}function yh(i,d){if(d.status==="verified")return i;const h=i.targets.length>0?i.targets.length:Jl.length;return Va(h)}function _i(i){return i.trim().toLowerCase().replace(/\.+$/,"")}function Ao(i){return!i||i.includes("..")?!1:/^(\[[0-9a-f:]+\]|[a-z0-9.-]+)$/.test(i)}function Vu(i){return typeof i=="string"?i:i instanceof URL?i.href:typeof Request<"u"&&i instanceof Request?i.url:String(i??"")}function qu(i,d="https://veilrpc.local/"){try{const h=Vu(i).trim();if(!h)return null;const o=new URL(h,d);if(o.protocol!=="http:"&&o.protocol!=="https:"&&o.protocol!=="ws:"&&o.protocol!=="wss:")return null;const E=_i(o.hostname);return Ao(E)?E:null}catch{return null}}function Mo(i){const d=i.trim();if(!d||d.length>240||/[<>"'`\s]/.test(d)||d.startsWith("/")||d.startsWith("./")||d.startsWith("../"))return null;try{const o=/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(d)?d:"https://"+d,E=new URL(o);if(E.protocol!=="http:"&&E.protocol!=="https:")return null;const w=_i(E.hostname);return!w||!w.includes(".")||!Ao(w)?null:E.href}catch{return null}}function go(i){const d=Mo(i);if(!d)return null;try{const h=_i(new URL(d).hostname);return Ao(h)?h:null}catch{return null}}function Bb(i){return/^0x[0-9a-fA-F]{40}$/.test(i.trim())}let vh=0;function Ob(i,d,h,o){vh+=1;const E=Math.max(0,performance.now()-o);return{id:`br-${vh}-${Math.round(o*1e3)}`,event:"bypass-blocked",api:i,host:d,url:h,decisionMs:Number(E.toFixed(4)),timestamp:new Date().toISOString()}}function jb(i=globalThis,d=[]){const h=new Set(Cb.map(_i)),o=new Set;for(const F of d){const L=go(F);L&&o.add(L)}const E=[];let w=0;const R=new Set,D=()=>i.location?.href??"https://veilrpc.local/",A=F=>F!==null&&(h.has(F)||o.has(F)),X=(F,L,M,Q)=>{const k=Ob(F,L,M,Q);w+=1,E.unshift(k),E.length>ro&&(E.length=ro);for(const z of R)z(k);return k},U=i.fetch;if(typeof U=="function"){const F=(L,M)=>{const Q=performance.now(),k=Vu(L),z=qu(L,D());if(A(z)){const de=X("fetch",z,k,Q);return Promise.reject(Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [fetch]: ${z}`),{receipt:de,code:"VEILRPC_BYPASS_BLOCKED"}))}return U.call(i,L,M)};i.fetch=F}const y=i.XMLHttpRequest,Y=y?.prototype?.open;if(y?.prototype&&typeof Y=="function"){const F=function(L,M,Q,k,z){const de=performance.now(),be=Vu(M),me=qu(M,D());if(A(me)){const Ne=X("XHR",me,be,de);throw Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [XHR]: ${me}`),{receipt:Ne,code:"VEILRPC_BYPASS_BLOCKED"})}return Y.call(this,L,M,Q??!0,k??null,z??null)};y.prototype.open=F}const fe=i.navigator,re=fe?.sendBeacon;fe&&typeof re=="function"&&(fe.sendBeacon=(F,L)=>{const M=performance.now(),Q=Vu(F),k=qu(F,D());return A(k)?(X("sendBeacon",k,Q,M),!1):re.call(fe,F,L)});const ie=i.EventSource;if(typeof ie=="function"){const F=function(L,M){const Q=performance.now(),k=Vu(L),z=qu(L,D());if(A(z)){const de=X("EventSource",z,k,Q);throw Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [EventSource]: ${z}`),{receipt:de,code:"VEILRPC_BYPASS_BLOCKED"})}return new ie(L,M)};F.prototype=ie.prototype,Object.defineProperties(F,{CONNECTING:{value:ie.CONNECTING??0},OPEN:{value:ie.OPEN??1},CLOSED:{value:ie.CLOSED??2}}),i.EventSource=F}const ce=async(F="https://bsc-rpc.publicnode.com/",L=Kl)=>{const M=Mo(F);if(!M)throw new Error("Invalid probe target URL");const Q=qu(M,D());if(!Q||!A(Q))throw new Error("Target host is not in the fail-closed deny list");const k=[...new Set(L)],z=[];for(const W of k)if(W==="fetch"){if(typeof i.fetch!="function"){z.push({api:W,targetHost:Q,targetUrl:M,status:"unsupported",receipt:null,error:"fetch unavailable in this runtime"});continue}try{await i.fetch(M,{method:"POST",body:'{"jsonrpc":"2.0","method":"eth_blockNumber","id":1}'}),z.push({api:W,targetHost:Q,targetUrl:M,status:"error",receipt:null,error:"Fail-closed breach: fetch was not blocked"})}catch(T){const C=T;C?.receipt&&C.receipt.api==="fetch"&&C.receipt.host===Q?z.push({api:W,targetHost:Q,targetUrl:M,status:"blocked",receipt:C.receipt,error:null}):z.push({api:W,targetHost:Q,targetUrl:M,status:"error",receipt:null,error:C?.message??"Unexpected fetch failure without guard receipt"})}}else if(W==="XHR"){if(typeof i.XMLHttpRequest!="function"){z.push({api:W,targetHost:Q,targetUrl:M,status:"unsupported",receipt:null,error:"XMLHttpRequest unavailable in this runtime"});continue}try{new i.XMLHttpRequest().open("POST",M,!0),z.push({api:W,targetHost:Q,targetUrl:M,status:"error",receipt:null,error:"Fail-closed breach: XHR.open was not blocked"})}catch(T){const C=T;C?.receipt&&C.receipt.api==="XHR"&&C.receipt.host===Q?z.push({api:W,targetHost:Q,targetUrl:M,status:"blocked",receipt:C.receipt,error:null}):z.push({api:W,targetHost:Q,targetUrl:M,status:"error",receipt:null,error:C?.message??"Unexpected XHR failure without guard receipt"})}}else if(W==="sendBeacon"){if(typeof i.navigator?.sendBeacon!="function"){z.push({api:W,targetHost:Q,targetUrl:M,status:"unsupported",receipt:null,error:"navigator.sendBeacon unavailable in this runtime"});continue}try{const T=w,C=i.navigator.sendBeacon(M,'{"probe":"clearnet-leak"}'),H=E[0]??null;C?z.push({api:W,targetHost:Q,targetUrl:M,status:"error",receipt:null,error:"Fail-closed breach: sendBeacon was not blocked"}):w>T&&H&&H.api==="sendBeacon"&&H.host===Q?z.push({api:W,targetHost:Q,targetUrl:M,status:"blocked",receipt:H,error:null}):z.push({api:W,targetHost:Q,targetUrl:M,status:"error",receipt:null,error:"sendBeacon returned false without producing a guard receipt"})}catch(T){const C=T;z.push({api:W,targetHost:Q,targetUrl:M,status:"error",receipt:null,error:C?.message??"Unexpected sendBeacon error"})}}else if(W==="EventSource"){if(typeof i.EventSource!="function"){z.push({api:W,targetHost:Q,targetUrl:M,status:"unsupported",receipt:null,error:"EventSource unavailable in this runtime"});continue}try{new i.EventSource(M).close?.(),z.push({api:W,targetHost:Q,targetUrl:M,status:"error",receipt:null,error:"Fail-closed breach: EventSource was not blocked"})}catch(T){const C=T;C?.receipt&&C.receipt.api==="EventSource"&&C.receipt.host===Q?z.push({api:W,targetHost:Q,targetUrl:M,status:"blocked",receipt:C.receipt,error:null}):z.push({api:W,targetHost:Q,targetUrl:M,status:"error",receipt:null,error:C?.message??"Unexpected EventSource failure without guard receipt"})}}const de=z.filter(W=>W.status==="blocked"&&W.receipt!==null),be=de.length,me=z.filter(W=>W.status==="unsupported").length,Ne=z.filter(W=>W.status==="error").length,Je=de.length>0?Math.max(...de.map(W=>W.receipt.decisionMs)):null;let Be;return Ne>0?Be="error":z.length>0&&be===z.length?Be="verified":z.length>0&&me===z.length?Be="unsupported":Be="partial",{targetHost:Q,targetUrl:M,outcomes:z,blockedCount:be,unsupportedCount:me,errorCount:Ne,totalChecks:z.length,maxDecisionMs:Je,status:Be}};return{blockedHosts:()=>[...h,...o],receipts:()=>[...E],totalSessionBlocks:()=>w,receiptRetentionLimit:ro,addBlockedHost:F=>{const L=go(F);return L?(h.has(L)||o.add(L),L):null},resetCustomHosts:()=>{o.clear()},clearReceipts:()=>{E.length=0,w=0},subscribe:F=>(R.add(F),()=>{R.delete(F)}),simulateLeak:async(F="https://bsc-rpc.publicnode.com/",L=Kl)=>{const M=await ce(F,L),Q=M.outcomes.find(z=>z.status==="error");if(Q)throw new Error(Q.error??"Fail-closed guard check failed");const k=M.outcomes.map(z=>z.receipt).filter(z=>z!==null);if(k.length===0)throw new Error("No browser egress APIs were available to test");return k},probeTarget:ce,probeMatrix:async(F,L=Kl)=>{const M=[...new Set(F)],Q=[...new Set(L)],k=[];for(const T of M)k.push(await ce(T,Q));const z=k.reduce((T,C)=>T+C.blockedCount,0),de=k.reduce((T,C)=>T+C.unsupportedCount,0),be=k.reduce((T,C)=>T+C.errorCount,0),me=k.reduce((T,C)=>T+C.totalChecks,0),Ne=k.map(T=>T.maxDecisionMs).filter(T=>T!==null),Je=Ne.length>0?Math.max(...Ne):null,Be={fetch:"not_run",XHR:"not_run",sendBeacon:"not_run",EventSource:"not_run"};for(const T of Kl){const C=k.map(H=>H.outcomes.find(ae=>ae.api===T)).filter(H=>!!H);C.length===0?Be[T]="not_run":C.some(H=>H.status==="error")?Be[T]="error":C.every(H=>H.status==="blocked")?Be[T]="verified":C.every(H=>H.status==="unsupported")?Be[T]="unsupported":Be[T]="partial"}let W;return me===0?W="not_run":be>0?W="error":z===me?W="verified":de===me?W="unsupported":W="partial",{overall:W,targets:k,blockedCalls:z,unsupportedCalls:de,errorCalls:be,totalChecks:me,maxDecisionMs:Je,apiStates:Be}},restore:()=>{U&&(i.fetch=U),y?.prototype&&Y&&(y.prototype.open=Y),fe&&re&&(fe.sendBeacon=re),ie&&(i.EventSource=ie)}}}function Rb(i){return!Array.isArray(i)&&typeof i=="object"&&i!==null&&"outcomes"in i}function kb({proof:i,activeFlow:d,selectedRun:h,onSelectRun:o,onTestBypassHost:E,onResetCustom:w,onOpenReport:R,sha256Hex:D,shaStatus:A,hardenedShaStatus:X,localReviewShaStatus:U,ssotValid:y=!0,browserReceiptCount:Y,totalSessionBlocks:fe}){const[re,ie]=ne.useState("idle"),[ce,Te]=ne.useState(""),[Ce,F]=ne.useState(!1),[L,M]=ne.useState(null),Q=ne.useRef(null),k=ne.useRef(null),z=ne.useMemo(()=>y?Yu(i):{ok:!1,issues:["Proof Bundle validation failed"]},[i,y]),de=y&&z.ok,be=ne.useMemo(()=>de?Gu(i):null,[de,i]),me=A??(D===null?"checking":D===mt?"verified":"mismatch"),Ne=X??"checking",Je=fe??Y,Be=de?i.flows[d]:null,W=Be?Be.samples.length:0,T=W>0?Math.min(Math.max(0,h),W-1):0,C=de?i.flows.wallet_metadata_shield.samples[T]??i.flows.wallet_metadata_shield.samples[0]:void 0,H=de?i.flows.defi_quote_simulation.samples[T]??i.flows.defi_quote_simulation.samples[0]:void 0,ae=de?i.flows.contract_safety_agent.samples[T]??i.flows.contract_safety_agent.samples[0]:void 0,le=de?d==="wallet_metadata_shield"?C?.result?.owner??null:d==="defi_quote_simulation"?H?.result?.pair??null:ae?.result?.[0]?.address??null:null;ne.useEffect(()=>{ie("idle")},[le]),ne.useEffect(()=>{re==="manual"&&k.current&&(k.current.focus(),k.current.select())},[re]),ne.useEffect(()=>()=>{Q.current!==null&&window.clearTimeout(Q.current)},[]);const We=async()=>{if(!le)return;Q.current!==null&&(window.clearTimeout(Q.current),Q.current=null);const ve=navigator.clipboard?.writeText;if(typeof ve!="function"){ie("manual");return}try{await ve.call(navigator.clipboard,le),ie("copied"),Q.current=window.setTimeout(()=>{ie("idle"),Q.current=null},1800)}catch{ie("manual")}},q=async ve=>{const $e=ve.trim();if(M(null),!$e){M({tone:"error",message:"Enter a BSC/opBNB RPC host to test the browser guard, or a 42-character 0x address for format check."});return}if(Bb($e)){M({tone:"valid",message:`Address format check only: valid EVM address ${wl($e,8,6)}. No live RPC request was sent from this browser.`});return}const ue=Mo($e);if(!ue){M({tone:"error",message:"Unrecognized input. Enter an https:// RPC hostname or a 42-character 0x EVM address."});return}F(!0);try{const xe=await E(ue),Ae=go(ue)??$e;if(Rb(xe)){const ge=xe.maxDecisionMs!==null?` (max ${rn(xe.maxDecisionMs,3)})`:"";xe.status==="verified"?M({tone:"blocked",message:`Browser guard blocked ${xe.blockedCount}/${xe.totalChecks} APIs to ${Ae}${ge}.`}):xe.status==="partial"?M({tone:"error",message:`Partial browser guard check for ${Ae}: ${xe.blockedCount}/${xe.totalChecks} blocked, ${xe.unsupportedCount} unsupported${ge}.`}):xe.status==="unsupported"?M({tone:"error",message:`Browser guard APIs unsupported in this runtime for ${Ae} (0/${xe.totalChecks} available).`}):M({tone:"error",message:`Browser guard check failed for ${Ae}: ${xe.errorCount} error(s), ${xe.blockedCount}/${xe.totalChecks} blocked.`})}else{const ge=xe.length>0?Math.max(...xe.map(et=>et.decisionMs)):null;M({tone:xe.length===4?"blocked":"error",message:`Browser guard blocked ${xe.length}/4 APIs to ${Ae} (max ${rn(ge,3)}).`})}}catch{M({tone:"error",message:"Could not complete browser guard test for that host."})}finally{F(!1)}},_=ve=>{ve.preventDefault(),q(ce)},f=()=>{Te(""),M(null),ie("idle"),w()};if(!de||!be||!Be)return c.jsxs("aside",{className:"inspector-surface","aria-label":"BNB Chain Private Inspector",children:[c.jsx("div",{className:"inspector-header",children:c.jsx("h2",{className:"inspector-title",children:"BNB Chain Private Inspector"})}),c.jsxs("div",{className:"inspector-status-banner inspector-status-banner-warn",role:"alert",children:[c.jsx(Jn,{className:"status-icon"}),c.jsx("span",{children:"Proof Bundle validation failed: saved Node proof cannot be verified"})]}),c.jsx("ul",{className:"invalid-ssot-list",children:z.issues.map((ve,$e)=>c.jsx("li",{children:ve},`${$e}-${ve}`))})]});const B=de&&i.verdict==="PASS"&&be.isCompletePass&&me==="verified",V=me==="mismatch"||me==="error"||Ne==="mismatch"||Ne==="error",$=B&&Ne==="verified"&&Cn.ok&&Cn.consistentWithClaim&&Cn.computedVerdict==="PASS",oe=de&&i.verdict==="PASS"&&be.isCompletePass&&me==="checking",ye=me==="verified"?"verified":me==="mismatch"?"SHA-256 mismatch":me==="error"?"hash unavailable":"checking",he=be.flowStats[d],K=Je>0?Je>Y?`${Je} session blocks, ${Y} recent retained`:`${Je} session blocks`:`${rn(be.maxNodeDecisionMs,2)} Node block`,J=me==="mismatch"?"Proof Bundle SHA-256 mismatch: saved Node proof digest differs from expected":me==="error"?"Proof Bundle SHA-256 unavailable: digest could not be verified in browser":!be.isCompletePass||i.verdict!=="PASS"?`Saved Node run ${i.verdict} (${be.completedFlows}/${be.totalFlows} flows, ${be.unexpectedSockets.length} unexpected sockets)`:oe?`Verifying saved Node Proof Bundle SHA-256 digest (${K})`:`Browser Guard Active, 0 Observed Node RPC Leaks (${K})`;return c.jsx("aside",{className:"inspector-surface","aria-label":"BNB Chain Private Inspector",children:c.jsxs("div",{className:"inspector-grid",children:[c.jsxs("div",{className:"inspector-primary-col",children:[c.jsxs("div",{className:"inspector-header",children:[c.jsx("h2",{className:"inspector-title",children:"BNB Chain Private Inspector"}),le&&c.jsxs("button",{type:"button",className:"address-chip",onClick:()=>void We(),title:le,"aria-label":`Copy address ${le}`,children:[c.jsx("code",{children:wl(le,6,4)}),re==="copied"?c.jsx(Lv,{className:"chip-icon"}):c.jsx(qv,{className:"chip-icon"})]})]}),re==="manual"&&le&&c.jsxs("div",{className:"manual-copy-box",role:"status",children:[c.jsx("label",{htmlFor:"manual-address-copy",className:"manual-copy-label",children:"Clipboard unavailable. Select and copy address:"}),c.jsxs("div",{className:"manual-copy-row",children:[c.jsx("input",{ref:k,id:"manual-address-copy",type:"text",readOnly:!0,className:"manual-copy-input",value:le,onFocus:ve=>ve.currentTarget.select()}),c.jsx("button",{type:"button",className:"preset-link",onClick:()=>ie("idle"),children:"Done"})]})]}),c.jsxs("div",{className:"run-selector",role:"group","aria-label":"Saved Node audit run selector",children:[c.jsxs("span",{className:"run-label",children:["Saved Node run (",he.completed,"/",i.targetRuns,")"]}),c.jsx("div",{className:"run-pills",children:Be.samples.map((ve,$e)=>c.jsxs("button",{type:"button",className:T===$e?"run-pill run-pill-active":"run-pill","aria-pressed":T===$e,onClick:()=>o($e),title:ve.error?`Run ${$e+1} error: ${ve.error}`:`Saved Node run ${$e+1}`,children:["Run ",$e+1]},$e))})]}),d==="wallet_metadata_shield"&&(C?.result?c.jsxs("dl",{className:"metric-list",children:[c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"BNB Balance"}),c.jsxs("dd",{className:"tabular",children:[po(C.result.nativeWei,18,4)," BNB"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"BEP-20 Risk Allowances"}),c.jsxs("dd",{className:"tabular",children:[C.result.assets.filter(ve=>ve.risk!=="none").length," Risk (",C.result.assets.length," checked)"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Block # (BSC 56)"}),c.jsx("dd",{className:"tabular",children:Lu(C.result.blockNumber)})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Nym Latency (p50 / p95)"}),c.jsxs("dd",{className:"tabular",children:[Ht(i.flows.wallet_metadata_shield.p50Ms)," /"," ",Ht(i.flows.wallet_metadata_shield.p95Ms)]})]}),c.jsx("div",{className:"token-strip","aria-label":"Checked BEP-20 tokens",children:C.result.assets.map(ve=>c.jsxs("div",{className:"token-item",children:[c.jsx("span",{className:"token-symbol",children:ve.symbol}),c.jsx("span",{className:"token-val tabular",children:Si(ve.balance)})]},ve.symbol))})]}):c.jsxs("p",{className:"tester-feedback tester-feedback-error",role:"status",children:["Saved Wallet Shield sample unavailable",C?.error?`: ${C.error}`:"."]})),d==="defi_quote_simulation"&&(H?.result?c.jsxs("dl",{className:"metric-list",children:[c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Swap Quote (0.01 WBNB)"}),c.jsxs("dd",{className:"tabular",children:[po(H.result.typedData.message.amountOut,18,4)," USDT"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Pool Reserves"}),c.jsxs("dd",{className:"tabular",children:[Si(H.result.reserveWBNB)," WBNB /"," ",Si(H.result.reserveUSDT)," USDT"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Latest-State Gas Est. & EIP-712"}),c.jsxs("dd",{className:"tabular",children:[Number(H.result.quoteGasAtLatest).toLocaleString("en-US")," gas (latest, unsigned)"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Block # (BSC 56)"}),c.jsx("dd",{className:"tabular",children:Lu(H.result.blockNumber)})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Nym Latency (p50 / p95)"}),c.jsxs("dd",{className:"tabular",children:[Ht(i.flows.defi_quote_simulation.p50Ms)," /"," ",Ht(i.flows.defi_quote_simulation.p95Ms)]})]})]}):c.jsxs("p",{className:"tester-feedback tester-feedback-error",role:"status",children:["Saved DeFi Quote sample unavailable",H?.error?`: ${H.error}`:"."]})),d==="contract_safety_agent"&&(ae?.result?c.jsxs("dl",{className:"metric-list",children:[c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"BSC WBNB (Chain 56)"}),c.jsxs("dd",{className:"tabular",children:[ae.result[0].codeBytes.toLocaleString("en-US")," B,"," ",ae.result[0].counts.Transfer," Transfer"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"opBNB WBNB (Chain 204)"}),c.jsxs("dd",{className:"tabular",children:[ae.result[1].codeBytes.toLocaleString("en-US")," B,"," ",ae.result[1].counts.Transfer," Transfer"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Implementation Slot (BSC / opBNB)"}),c.jsxs("dd",{children:[ae.result[0].implementation??"None"," /"," ",ae.result[1].implementation??"None"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Snapshot Blocks"}),c.jsxs("dd",{className:"tabular",children:[Lu(ae.result[0].blockNumber)," /"," ",Lu(ae.result[1].blockNumber)]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Nym Latency (p50 / p95)"}),c.jsxs("dd",{className:"tabular",children:[Ht(i.flows.contract_safety_agent.p50Ms)," /"," ",Ht(i.flows.contract_safety_agent.p95Ms)]})]})]}):c.jsxs("p",{className:"tester-feedback tester-feedback-error",role:"status",children:["Saved Contract Agent sample unavailable",ae?.error?`: ${ae.error}`:"."]})),c.jsxs("div",{className:B?"inspector-status-banner":oe?"inspector-status-banner inspector-status-banner-neutral":"inspector-status-banner inspector-status-banner-warn",children:[B?c.jsx(gi,{className:"status-icon"}):oe?c.jsx(Sh,{className:"status-icon"}):c.jsx(Jn,{className:"status-icon"}),c.jsx("span",{children:J})]}),c.jsxs("form",{className:"tester-form",onSubmit:_,noValidate:!0,children:[c.jsx("label",{htmlFor:"custom-guard-input",className:"tester-label",children:"Test browser leak guard host or 0x format"}),c.jsxs("div",{className:"tester-controls",children:[c.jsx("input",{id:"custom-guard-input",type:"text",className:"tester-input",value:ce,onChange:ve=>Te(ve.target.value),placeholder:"bsc-dataseed.bnbchain.org or 0x...",autoComplete:"off",spellCheck:!1}),c.jsx("button",{type:"submit",className:"btn-secondary",disabled:Ce,children:Ce?"Testing":"Test Guard"})]}),c.jsxs("div",{className:"preset-row",children:[c.jsx("button",{type:"button",className:"preset-link",onClick:()=>{Te("https://bsc-dataseed.bnbchain.org"),q("https://bsc-dataseed.bnbchain.org")},children:"BSC Dataseed"}),c.jsx("button",{type:"button",className:"preset-link",onClick:()=>{Te("https://opbnb-mainnet-rpc.bnbchain.org"),q("https://opbnb-mainnet-rpc.bnbchain.org")},children:"opBNB RPC"}),(L!==null||Je>0||ce.length>0)&&c.jsx("button",{type:"button",className:"preset-link preset-reset",onClick:f,children:"Reset"})]}),L&&c.jsx("p",{className:`tester-feedback tester-feedback-${L.tone}`,role:"status",children:L.message})]}),c.jsxs("details",{className:"scope-details",children:[c.jsxs("summary",{className:"scope-summary",children:[c.jsx("span",{children:"Clearnet Exceptions & Scope"}),c.jsx(gh,{className:"disclosure-chevron"})]}),c.jsxs("div",{className:"scope-body",children:[c.jsxs("p",{children:["Pre-tunnel bootstrap exceptions (setup phase before Sphinx tunnel forms): Nym directory (",c.jsx("code",{children:be.setupDirectorySockets.join(", ")||"none"}),") and entry gateway (",c.jsx("code",{children:be.setupGatewaySockets.join(", ")||"none"}),")."]}),c.jsxs("p",{children:["Post-run IP comparison (baseline phase after all shielded BNB flows complete): direct echo (",c.jsx("code",{children:be.postRunBaselineSockets.join(", ")||"none"}),")",i.ip?` measured ${Ht(i.ip.directMs)} direct vs ${Ht(i.ip.viaNymMs)} single Nym run (n=1).`:"."]}),c.jsxs("p",{children:["Saved Node audit targeted ",c.jsxs("code",{children:["n=",i.targetRuns]})," per flow (",be.completedFlows,"/",be.totalFlows," completed; for n=3, ",c.jsx("code",{children:"p95"})," ","equals the maximum). Direct BSC/opBNB RPC baselines were blocked fail-closed. Empty EIP-1967 slots and 2-block log windows do not establish complete contract safety. Proof Bundle SHA-256:"," ",c.jsx("code",{children:D?wl(D,10,8):"unavailable"})," (",ye,")."]})]})]})]}),c.jsx("div",{className:"inspector-secondary-col",children:C?.result&&d==="wallet_metadata_shield"?c.jsx(Tb,{wallet:C.result,timestamp:i.timestamp,browserSessionGuardBlocks:Je}):c.jsxs("section",{className:"hardening-summary-panel","aria-label":"Offline hardening receipt summary",children:[c.jsxs("div",{className:"hardening-summary-head",children:[c.jsx("h3",{className:"local-review-title",children:"Offline Hardening Receipt (Separate Provenance)"}),c.jsx("span",{className:"local-zero-badge tabular",children:$&&Cn.allSent4096ZeroSpread?"4,096 B, 0 B spread":V?"Unverified offline proof":"Checking offline proof"})]}),c.jsx("p",{className:"local-review-proof-note",children:$?"Verified offline across isolated Node worker threads (never merged with the 2026-12-16 live Nym capture).":V?"Unverified offline proof: SHA-256 verification failed or is unavailable (never merged with the 2026-12-16 live Nym capture).":"Checking offline proof SHA-256 across isolated Node worker threads (never merged with the 2026-12-16 live Nym capture)."}),c.jsxs("dl",{className:"local-review-summary",children:[c.jsxs("div",{className:"local-review-row",children:[c.jsx("dt",{children:"Schema & source"}),c.jsxs("dd",{className:"tabular",children:["VeilRPC/Hardened/1 (",Cn.document?.source??"offline-scripted",")"]})]}),c.jsxs("div",{className:"local-review-row",children:[c.jsx("dt",{children:"Padded POSTs / reads"}),c.jsxs("dd",{className:"tabular",children:[Cn.sentAttempts," isolated workers /"," ",Cn.totalUniqueBatchReads," unique reads"]})]}),c.jsxs("div",{className:"local-review-row",children:[c.jsx("dt",{children:"Request body floor"}),c.jsx("dd",{className:"tabular",children:$&&Cn.allSent4096ZeroSpread?"4,096 B (0 B spread)":V?"Unverified offline proof":"Checking offline proof"})]}),c.jsxs("div",{className:"local-review-row",children:[c.jsx("dt",{children:"Forbidden worker sockets"}),c.jsx("dd",{className:"tabular",children:Cn.forbiddenSocketCount})]})]}),R&&c.jsx("button",{type:"button",className:"btn-secondary",onClick:R,children:"Verify Hardened JSON"})]})})]})})}function oo(i,d,h){const o=new Blob([d],{type:h}),E=URL.createObjectURL(o),w=document.createElement("a");return w.href=E,w.download=i,document.body.appendChild(w),w.click(),w.remove(),window.setTimeout(()=>URL.revokeObjectURL(E),1e3),o.size}function zb(i){switch(i){case"verified":return"Verified";case"partial":return"Partial";case"unsupported":return"Unsupported";case"error":return"Error";default:return"Not Run"}}function Db({open:i,onClose:d,proof:h,rawProofJson:o,rawHardenedJson:E=bo,browserReceipts:w,sha256Hex:R,shaStatus:D,hardenedShaVerification:A,localReviewShaVerification:X,ssotValid:U=!0,totalSessionBlocks:y,matrixStatus:Y,lastTargetReport:fe=null}){const re=ne.useRef(null),ie=ne.useRef(0),[ce,Te]=ne.useState(null),[Ce,F]=ne.useState("body-size-only"),[L,M]=ne.useState({status:"idle"}),Q=ne.useMemo(()=>E===bo?Cn:vo(E),[E]),k=L.status==="loaded"?L.evalResult:L.status==="idle"?Q:null,z=k?.flowDistinguishabilityInputs??[],de=ne.useMemo(()=>hh(z,"body-size-only"),[z]),be=ne.useMemo(()=>hh(z,"with-request-count"),[z]),me=Ce==="body-size-only"?de:be,Ne=[{mode:"body-size-only",label:`Body Size Only (${de.label})`},{mode:"with-request-count",label:`Request Count Included (${be.label})`}],Je=async G=>{const Xe=G.target.files?.[0];if(G.target.value="",!Xe)return;const I=++ie.current;M({status:"pending",filename:Xe.name});try{const ee=await Xe.arrayBuffer();if(ie.current!==I)return;const _e=await Mh(ee);if(ie.current!==I)return;const De=new TextDecoder("utf-8").decode(ee),ut=vo(De);M({status:"loaded",filename:Xe.name,raw:De,sha256:_e,evalResult:ut})}catch(ee){if(ie.current!==I)return;M({status:"error",filename:Xe.name,error:ee instanceof Error?ee.message:"Unable to read uploaded file"})}},Be=()=>{ie.current+=1,M({status:"idle"})},W=ne.useMemo(()=>U?Yu(h):{ok:!1,issues:["Proof Bundle validation failed"]},[h,U]),T=U&&W.ok,C=ne.useMemo(()=>T?Gu(h):null,[T,h]),H=D??(R===null?"checking":R===mt?"verified":"mismatch"),ae=y??w.length,le=Y??Va();ne.useEffect(()=>{const G=re.current;G&&(i&&!G.open?G.showModal():!i&&G.open&&G.close())},[i]),ne.useEffect(()=>{const G=re.current;if(!G)return;const Xe=()=>{d()};G.addEventListener("close",Xe);const I=typeof HTMLDialogElement<"u"&&!("closedBy"in HTMLDialogElement.prototype),ee=_e=>{if(_e.target!==G)return;const De=G.getBoundingClientRect();De.top<=_e.clientY&&_e.clientY<=De.top+De.height&&De.left<=_e.clientX&&_e.clientX<=De.left+De.width||G.close()};return I&&G.addEventListener("click",ee),()=>{G.removeEventListener("close",Xe),I&&G.removeEventListener("click",ee)}},[d]);const We=!!(T&&C&&h.verdict==="PASS"&&C.isCompletePass&&H==="verified"),q=!!(T&&C&&h.verdict==="PASS"&&C.isCompletePass&&H==="checking"),_=A?.status??"checking",f=X?.status??"checking",B=!!(Q.ok&&Q.consistentWithClaim&&Q.computedVerdict==="PASS"),V=!!(B&&_==="verified"),$=!!(T&&C&&h.verdict==="PASS"&&C.isCompletePass&&B&&H!=="mismatch"&&H!=="error"&&_!=="mismatch"&&_!=="error"&&(H==="checking"||_==="checking")),oe=!!(We&&V),ye=!!(oe&&L.status==="idle"),he=xo(le,fe),K=he.apiStates,J=he.bannerTone,ve=he.bannerText,$e=()=>{if(!oe||!T)return;const G=ub(h,w,R,{totalSessionBlocks:ae,shaStatus:H,matrixStatus:le,lastTargetReport:fe}),Xe=oo("ROUTING_REPORT.md",G,"text/markdown;charset=utf-8");Te(`Prepared ROUTING_REPORT.md (combined Node + browser, ${Xe.toLocaleString("en-US")} B)`)},ue=()=>{if(!oe||!T)return;const G=oo("routing_proof.json",o,"application/json;charset=utf-8");Te(`Prepared routing_proof.json (verbatim Node proof bundle, ${G.toLocaleString("en-US")} B)`)},xe=()=>{if(!ye||!T)return;const G=oo("hardened.json",E,"application/json;charset=utf-8");Te(`Prepared hardened.json (verbatim offline hardened receipt, ${G.toLocaleString("en-US")} B)`)},Ae=(()=>{if($)return H==="checking"&&_==="checking"?"Verifying Proof Bundle and offline hardened receipt SHA-256 in browser before enabling verified exports.":_==="checking"?"Verifying offline hardened receipt SHA-256 in browser before enabling verified exports.":"Verifying Proof Bundle SHA-256 in browser before enabling verified exports.";if(We){if(_==="mismatch")return"Verified exports paused: offline hardened receipt SHA-256 mismatch.";if(_==="error")return"Verified exports paused: offline hardened receipt SHA-256 check unavailable.";if(!B)return"Verified exports paused: offline hardened receipt failed validation or PASS verdict."}return"Verified exports paused until live Proof Bundle and offline hardened receipt integrity and PASS verdicts succeed."})();if(!T||!C)return c.jsx("dialog",{ref:re,className:"report-dialog","aria-labelledby":"routing-report-title",closedby:"any",children:c.jsxs("div",{className:"report-sheet",children:[c.jsxs("div",{className:"report-top",children:[c.jsxs("div",{className:"report-brand-row",children:[c.jsx(Ni,{className:"brand-icon-sm"}),c.jsx("span",{className:"report-brand-name",children:"VeilRPC"})]}),c.jsx("button",{type:"button",className:"dialog-close-btn",onClick:()=>re.current?.close(),"aria-label":"Close routing report",children:c.jsx(ch,{className:"close-icon"})})]}),c.jsx("h2",{id:"routing-report-title",className:"report-heading",children:"Saved Node Audit & Browser Guard Report"}),c.jsxs("div",{className:"proof-banner proof-banner-warn",role:"alert",children:[c.jsx(Jn,{className:"banner-icon"}),c.jsx("span",{children:"Fail-closed: saved Node proof bundle failed structural validation."})]}),c.jsx("ul",{className:"invalid-ssot-list",children:W.issues.map((G,Xe)=>c.jsx("li",{children:G},`${Xe}-${G}`))}),c.jsxs("div",{className:"report-actions",children:[c.jsxs("button",{type:"button",className:"btn-dark",onClick:$e,disabled:!0,children:[c.jsx(ih,{className:"btn-icon"}),c.jsx("span",{children:"Export Combined MD"})]}),c.jsx("button",{type:"button",className:"btn-secondary",onClick:ue,disabled:!0,children:c.jsx("span",{children:"Export Node Proof JSON"})}),c.jsx("button",{type:"button",className:"btn-secondary",onClick:xe,disabled:!0,children:c.jsx("span",{children:"Export Hardened JSON"})}),c.jsx("span",{className:"download-note download-note-warn",role:"status",children:"Verified exports paused until Proof Bundle integrity and PASS verdict succeed."})]})]})});const ge=Math.max(h.ip?.viaNymMs??0,h.flows.wallet_metadata_shield.p95Ms??0,h.flows.defi_quote_simulation.p95Ms??0,h.flows.contract_safety_agent.p95Ms??0,1),et=G=>!G||G<=0?0:Math.min(1,Math.max(.02,G/ge)),tt=[{name:"Flow 1: Wallet Shield",p50:h.flows.wallet_metadata_shield.p50Ms,p95:h.flows.wallet_metadata_shield.p95Ms,completed:C.flowStats.wallet_metadata_shield.completed},{name:"Flow 2: DeFi Quote",p50:h.flows.defi_quote_simulation.p50Ms,p95:h.flows.defi_quote_simulation.p95Ms,completed:C.flowStats.defi_quote_simulation.completed},{name:"Flow 3: Contract Agent",p50:h.flows.contract_safety_agent.p50Ms,p95:h.flows.contract_safety_agent.p95Ms,completed:C.flowStats.contract_safety_agent.completed}],At=C.observedChains.length>0?C.observedChains.map(G=>G==="bsc"?"BSC":"opBNB").join(" + "):"No RPC chains",Bn=H==="verified"?"verified match":H==="mismatch"?"SHA-256 MISMATCH":H==="error"?"hash error":"checking";return c.jsx("dialog",{ref:re,className:"report-dialog","aria-labelledby":"routing-report-title",closedby:"any",children:c.jsxs("div",{className:"report-sheet",children:[c.jsxs("div",{className:"report-top",children:[c.jsxs("div",{className:"report-brand-row",children:[c.jsx(Ni,{className:"brand-icon-sm"}),c.jsx("span",{className:"report-brand-name",children:"VeilRPC"})]}),c.jsx("button",{type:"button",className:"dialog-close-btn",onClick:()=>re.current?.close(),"aria-label":"Close routing report",children:c.jsx(ch,{className:"close-icon"})})]}),c.jsx("h2",{id:"routing-report-title",className:"report-heading",children:"Saved Node Audit & Browser Guard Report"}),c.jsxs("div",{className:"kpi-pill-row",children:[c.jsxs("span",{className:We?"kpi-pill kpi-pill-emerald":q?"kpi-pill":"kpi-pill kpi-pill-warn",children:[We?c.jsx(gi,{className:"kpi-icon"}):q?c.jsx(Sh,{className:"kpi-icon"}):c.jsx(Jn,{className:"kpi-icon"}),c.jsx("span",{children:We?`${C.completedFlows}/${C.totalFlows} Flows Shielded, ${C.unexpectedSockets.length} Observed Node Leaks`:q?`${C.completedFlows}/${C.totalFlows} Flows (verifying SHA-256)`:`${C.completedFlows}/${C.totalFlows} Flows (${h.verdict}, ${Bn})`})]}),c.jsx("span",{className:"kpi-pill",children:h.ip?C.ipDifferent?"Clearnet ≠ Exit IP":"Clearnet == Exit IP":"No IP Echo"}),c.jsxs("span",{className:"kpi-pill tabular",children:[rn(C.maxNodeDecisionMs,2)," Node Block"]}),c.jsx("span",{className:"kpi-pill",children:At})]}),c.jsxs("section",{className:"report-section","aria-label":"Saved Node latency measurements",children:[c.jsxs("div",{className:"section-head-row",children:[c.jsxs("h3",{className:"section-title",children:["Saved Node Latency (target n=",h.targetRuns," per flow)"]}),c.jsxs("div",{className:"chart-legend",children:[c.jsxs("span",{className:"legend-item",children:[c.jsx("span",{className:"legend-swatch swatch-clearnet","aria-hidden":"true"}),c.jsx("span",{children:"Clearnet"})]}),c.jsxs("span",{className:"legend-item",children:[c.jsx("span",{className:"legend-swatch swatch-single","aria-hidden":"true"}),c.jsx("span",{children:"Nym single run"})]}),c.jsxs("span",{className:"legend-item",children:[c.jsx("span",{className:"legend-swatch swatch-p50","aria-hidden":"true"}),c.jsx("span",{children:"Nym p50"})]}),c.jsxs("span",{className:"legend-item",children:[c.jsx("span",{className:"legend-swatch swatch-p95","aria-hidden":"true"}),c.jsx("span",{children:"Nym p95 (max)"})]})]})]}),c.jsxs("div",{className:"chart-rows",children:[h.ip&&c.jsxs("div",{className:"chart-row",children:[c.jsxs("div",{className:"chart-label",children:["IP Echo (",h.ip.host,", n=1)"]}),c.jsxs("div",{className:"chart-bars",children:[c.jsx("div",{className:"bar-track",children:c.jsx("div",{className:"bar-fill bar-clearnet",style:{transform:`scaleX(${et(h.ip.directMs)})`}})}),c.jsx("div",{className:"bar-track",children:c.jsx("div",{className:"bar-fill bar-single",style:{transform:`scaleX(${et(h.ip.viaNymMs)})`}})})]}),c.jsxs("div",{className:"chart-figures tabular",children:[c.jsxs("span",{className:"fig-muted",children:[Ht(h.ip.directMs)," clearnet"]}),c.jsxs("span",{className:"fig-primary",children:[Ht(h.ip.viaNymMs)," Nym (single run)"]})]})]}),tt.map(G=>c.jsxs("div",{className:"chart-row",children:[c.jsx("div",{className:"chart-label",children:G.name}),c.jsxs("div",{className:"chart-bars",children:[c.jsx("div",{className:"bar-track bar-track-blocked",title:"Direct clearnet RPC intentionally blocked fail-closed",children:c.jsx("span",{className:"bar-blocked-label",children:"Direct clearnet RPC blocked"})}),c.jsxs("div",{className:"bar-track",children:[c.jsx("div",{className:"bar-fill bar-p95",style:{transform:`scaleX(${et(G.p95)})`}}),c.jsx("div",{className:"bar-fill bar-p50",style:{transform:`scaleX(${et(G.p50)})`}})]})]}),c.jsxs("div",{className:"chart-figures tabular",children:[c.jsxs("span",{className:"fig-muted",children:[G.completed,"/",h.targetRuns," ok, ",C.unexpectedSockets.length," unexpected"]}),c.jsx("span",{className:"fig-primary",children:G.p50!==null&&G.p95!==null?`${Ht(G.p50)} / ${Ht(G.p95)}`:"No completed run"})]})]},G.name))]}),c.jsxs("p",{className:"chart-footnote",children:["Nearest rank across completed saved Node runs (requested n=",h.targetRuns,"; for n=3, p95 equals maximum). Direct BSC/opBNB RPC calls were blocked fail-closed; only"," ",h.ip?`${h.ip.host} ran a single post-run clearnet baseline (+${Ht(h.ip.deltaMs)}).`:"no post-run clearnet baseline was recorded."]})]}),c.jsxs("section",{className:"report-section","aria-label":"Bypass prevention proof",children:[c.jsx("div",{className:"section-head-row",children:c.jsxs("h3",{className:"section-title",children:[c.jsx(gi,{className:"inline-icon"}),c.jsx("span",{children:"Bypass Prevention Proof"})]})}),c.jsxs("div",{className:J==="emerald"?"proof-banner proof-banner-emerald":J==="warn"?"proof-banner proof-banner-warn":"proof-banner proof-banner-neutral",children:[J==="emerald"?c.jsx(gi,{className:"banner-icon"}):c.jsx(Jn,{className:"banner-icon"}),c.jsx("span",{children:ve})]}),c.jsx("div",{className:"api-status-grid","aria-label":"Browser egress API verification states",children:Kl.map(G=>{const Xe=K[G];return c.jsxs("div",{className:`api-status-chip api-status-${Xe}`,children:[c.jsx("code",{children:G}),c.jsx("span",{children:zb(Xe)})]},G)})}),c.jsxs("div",{className:"receipt-list",children:[h.receipts.map(G=>c.jsxs("div",{className:"receipt-item",children:[c.jsx(Jn,{className:"receipt-icon"}),c.jsxs("span",{children:["Saved Node audit blocked direct ",c.jsx("code",{children:G.host})," in"," ",c.jsx("strong",{className:"tabular",children:rn(G.decisionMs,3)})]})]},G.host)),ae>0&&w[0]&&c.jsxs("div",{className:"receipt-item",children:[c.jsx(Jn,{className:"receipt-icon"}),c.jsxs("span",{children:["Browser guard blocked"," ",c.jsx("strong",{className:"tabular",children:ae})," session calls",ae>w.length?` (recent ${w.length} retained)`:""," ","(latest: ",c.jsx("code",{children:w[0].api})," to"," ",c.jsx("code",{children:w[0].host})," in"," ",c.jsx("strong",{className:"tabular",children:rn(w[0].decisionMs,2)}),")"]})]})]})]}),c.jsxs("section",{className:"report-section","aria-label":"Hardened instrumentation and finite-sample flow distinguishability",children:[c.jsxs("div",{className:"section-head-row",children:[c.jsx("h3",{className:"section-title",children:"Hardened Evidence & Flow Distinguishability"}),c.jsx("div",{className:"dist-toggle",role:"group","aria-label":"Flow distinguishability feature toggle",children:Ne.map(G=>c.jsx("button",{type:"button",className:"run-pill dist-pill","data-active":Ce===G.mode,"aria-pressed":Ce===G.mode,onClick:()=>F(G.mode),children:G.label},G.mode))})]}),c.jsxs("div",{className:"evidence-split-grid",children:[c.jsxs("div",{className:"evidence-lane",children:[c.jsx("div",{className:"evidence-lane-title",children:"2026-12-16 Pre-Hardening Live Node Run"}),c.jsxs("p",{className:"evidence-lane-copy tabular",children:[C.completedFlows,"/",C.totalFlows," live Nym runs, 87 reads across 27 batches, 0 unexpected main-thread sockets. Predates body padding, jitter, and worker IPC instrumentation."]}),Eo.ok&&_l&&c.jsxs("p",{className:"evidence-lane-meta tabular",children:["Bundled B1 Offline Review (",H==="verified"&&f==="verified"?"SHA-256 verified":H==="mismatch"||H==="error"||f==="mismatch"||f==="error"?`UNVERIFIED — SHA-256 ${f==="mismatch"||f==="error"?f:`parent ${H}`}`:"verifying SHA-256","): ",_l.combinationsEvaluated," asset × threshold combinations,"," ",_l.postSelectionExtraRpcCalls," post-selection RPCs, positive control caught"," ",_l.positiveControl.observedExtraReads,"/",_l.combinationsEvaluated,"."]})]}),c.jsxs("div",{className:"evidence-lane",children:[c.jsx("div",{className:"evidence-lane-title",children:L.status==="idle"?"Offline Hardened Instrumentation (VeilRPC/Hardened/1)":`Provided File: ${L.filename}`}),L.status==="pending"?c.jsxs("p",{className:"evidence-lane-copy",role:"status",children:["Reading and hashing ",L.filename,"…"]}):L.status==="error"?c.jsxs("p",{className:"evidence-lane-copy",role:"alert",children:["File read error: ",L.error,"."]}):k?.ok&&k.document?c.jsxs("p",{className:"evidence-lane-copy tabular",children:[L.status==="idle"?k.computedVerdict==="PASS"&&k.consistentWithClaim?_==="verified"&&H==="verified"?`Verified PASS (${k.document.source})`:_==="mismatch"?`UNVERIFIED — bundled SHA-256 MISMATCH (internal check: PASS, ${k.document.source})`:_==="error"?`UNVERIFIED — bundled SHA-256 error (internal check: PASS, ${k.document.source})`:H==="mismatch"?`UNVERIFIED — parent proof SHA-256 MISMATCH (internal check: PASS, ${k.document.source})`:H==="error"?`UNVERIFIED — parent proof SHA-256 error (internal check: PASS, ${k.document.source})`:`Internal PASS — verifying bundled SHA-256 (${k.document.source})`:`${k.computedVerdict} (${k.document.source})`:`Internal ${k.computedVerdict} (unpinned upload, ${k.document.source})`,", ",k.totalUniqueBatchReads," unique reads across"," ",k.sentAttempts," sent POSTs,"," ",k.allSent4096ZeroSpread?"4,096 B with 0 B spread":`spread ${k.bodySizeSpreadBytes??"unmeasured"} B`,", ",k.forbiddenSocketCount," forbidden worker sockets."]}):c.jsxs("p",{className:"evidence-lane-copy",children:["Rejected: ",k?.issues[0]??"invalid VeilRPC/Hardened/1 file","."]}),L.status==="idle"&&c.jsx("p",{className:"evidence-lane-meta tabular",children:_==="verified"?`Bundled receipt SHA-256: verified${A?.digest?` (${wl(A.digest,8,6)})`:""}; ${ye?"export enabled, parent proof pinned.":q?"export pending parent proof SHA-256 check.":"export locked until parent proof SHA-256 verifies."}`:_==="checking"?"Bundled receipt SHA-256: checking — full verification and export pending.":_==="mismatch"?`Bundled receipt SHA-256: MISMATCH${A?.digest?` (${wl(A.digest,8,6)})`:""} — differs from pinned digest; verified export disabled.`:"Bundled receipt SHA-256: hash error — full verification unavailable; verified export disabled."}),L.status==="loaded"&&c.jsxs("p",{className:"evidence-lane-meta tabular",children:[L.evalResult.ok&&L.evalResult.consistentWithClaim&&L.evalResult.computedVerdict==="PASS"?"Provided file internally consistent (unpinned source)":`Provided file check: ${L.evalResult.computedVerdict}${L.evalResult.issues[0]?` (${L.evalResult.issues[0]})`:""}`,L.sha256?`, SHA-256 ${wl(L.sha256,8,6)}`:""]})]})]}),c.jsxs("div",{className:"dist-summary-row",children:[c.jsxs("div",{className:"dist-metric tabular",children:[c.jsx("span",{children:"Separable fraction"}),c.jsx("strong",{children:me.label})]}),c.jsx("div",{className:"dist-groups",children:me.groups.map(G=>c.jsxs("span",{className:"dist-group-pill tabular",children:[G.key," (",G.flows.length,")"]},G.key))})]}),c.jsxs("p",{className:"chart-footnote",children:[me.disclaimer," Live hardened execution and live IPR failover remain unmeasured until explicitly approved live runs."]}),c.jsxs("div",{className:"hardened-file-row",children:[c.jsx("label",{htmlFor:"hardened-json-upload",className:"preset-link hardened-upload-label",children:"Verify Hardened JSON File"}),c.jsx("input",{id:"hardened-json-upload",type:"file",accept:"application/json,.json",className:"visually-hidden",onChange:G=>void Je(G)}),L.status!=="idle"&&c.jsx("button",{type:"button",className:"preset-link preset-reset dist-pill",onClick:Be,children:"Reset Receipt"})]})]}),c.jsxs("div",{className:"report-actions",children:[c.jsxs("button",{type:"button",className:"btn-dark",onClick:$e,disabled:!oe,title:"Includes saved Node audit, browser session receipts, and SHA-256 status",children:[c.jsx(ih,{className:"btn-icon"}),c.jsx("span",{children:"Export Combined MD"})]}),c.jsx("button",{type:"button",className:"btn-secondary",onClick:ue,disabled:!oe,title:"Verbatim saved Node routing_proof.json proof bundle",children:c.jsx("span",{children:"Export Node Proof JSON"})}),c.jsx("button",{type:"button",className:"btn-secondary",onClick:xe,disabled:!ye,title:"Verbatim verified bundled offline hardened.json (VeilRPC/Hardened/1)",children:c.jsx("span",{children:"Export Hardened JSON"})}),!oe&&c.jsx("span",{className:$?"download-note download-note-neutral":"download-note download-note-warn",role:"status",children:Ae}),oe&&ce&&c.jsx("span",{className:"download-note",role:"status",children:ce})]}),c.jsxs("details",{className:"scope-details",children:[c.jsxs("summary",{className:"scope-summary",children:[c.jsx("span",{children:"Exceptions, Observed Sockets & Verification Hashes"}),c.jsx(gh,{className:"disclosure-chevron"})]}),c.jsxs("div",{className:"scope-body",children:[c.jsxs("div",{className:"hash-grid",children:[c.jsxs("div",{children:[c.jsxs("span",{className:"hash-label",children:["Proof Bundle SHA-256 (",Bn,")"]}),c.jsx("code",{className:"hash-code",children:R??`Not computed (expected: ${mt})`})]}),c.jsxs("div",{children:[c.jsxs("span",{className:"hash-label",children:["Bundled Hardened SHA-256 (",_,")"]}),c.jsx("code",{className:"hash-code",children:A?.digest??`Not computed (expected: ${un.hardened})`})]}),c.jsxs("div",{children:[c.jsxs("span",{className:"hash-label",children:["Bundled Local Review SHA-256 (",f,")"]}),c.jsx("code",{className:"hash-code",children:X?.digest??`Not computed (expected: ${un.localReview})`})]}),H==="mismatch"&&c.jsxs("div",{children:[c.jsx("span",{className:"hash-label",children:"Expected Proof Bundle SHA-256"}),c.jsx("code",{className:"hash-code",children:mt})]}),h.ip&&c.jsxs(c.Fragment,{children:[c.jsxs("div",{children:[c.jsxs("span",{className:"hash-label",children:["Direct IP HMAC-SHA256 (",h.ip.host,")"]}),c.jsx("code",{className:"hash-code",children:h.ip.direct})]}),c.jsxs("div",{children:[c.jsxs("span",{className:"hash-label",children:["Nym Exit IP HMAC-SHA256 (different: ",String(h.ip.different),")"]}),c.jsx("code",{className:"hash-code",children:h.ip.viaNym})]})]})]}),c.jsxs("div",{className:"ledger-block",children:[c.jsxs("span",{className:"hash-label",children:["Observed Node TCP Sockets (",h.sockets.length," recorded, ",C.appPhaseSocketCount," in app phase, Node ",h.node,", ",h.timestamp,")"]}),c.jsx("ul",{className:"ledger-list",children:h.sockets.map((G,Xe)=>c.jsxs("li",{children:[c.jsx("span",{className:"route-tag route-clearnet",children:G.phase}),c.jsxs("code",{children:[G.host,":",G.port]}),c.jsx("span",{className:"ledger-reason",children:G.kind})]},`${G.phase}-${G.host}-${G.port}-${Xe}`))})]}),c.jsxs("div",{className:"ledger-block",children:[c.jsxs("span",{className:"hash-label",children:["Declared Route Policy (allowed candidates, setup ",Ht(h.setupMs,1),")"]}),c.jsx("ul",{className:"ledger-list",children:h.ledger.map((G,Xe)=>c.jsxs("li",{children:[c.jsx("span",{className:G.route==="mixnet"?"route-tag route-mixnet":"route-tag route-clearnet",children:G.route}),c.jsx("code",{children:G.destination}),c.jsx("span",{className:"ledger-reason",children:G.reason})]},`${G.route}-${G.kind}-${Xe}`))})]})]})]})]})})}const Hb=[{key:"wallet_metadata_shield",label:"Wallet Shield"},{key:"defi_quote_simulation",label:"DeFi Quote"},{key:"contract_safety_agent",label:"Contract Agent"}];function So(i,d){if(Object.is(i,d))return!0;if(typeof i!=typeof d||i===null||d===null)return!1;if(Array.isArray(i)||Array.isArray(d)){if(!Array.isArray(i)||!Array.isArray(d)||i.length!==d.length)return!1;for(let h=0;h<i.length;h++)if(!So(i[h],d[h]))return!1;return!0}if(typeof i=="object"&&typeof d=="object"){const h=i,o=d,E=Object.keys(h),w=Object.keys(o);if(E.length!==w.length)return!1;for(const R of E)if(!Object.prototype.hasOwnProperty.call(o,R)||!So(h[R],o[R]))return!1;return!0}return!1}function bh(i){return i.status==="error"?{tone:"warn",summary:`Browser guard check failed on ${i.targetHost}: ${i.errorCount} API check(s) failed (${i.blockedCount}/${i.totalChecks} blocked; prior matrix invalidated).`}:i.status==="unsupported"?{tone:"warn",summary:`Browser guard APIs unsupported on ${i.targetHost}: 0/${i.totalChecks} available (prior matrix invalidated).`}:{tone:"warn",summary:`Partial browser guard check on ${i.targetHost}: ${i.blockedCount}/${i.totalChecks} blocked, ${i.unsupportedCount} unsupported (prior matrix invalidated).`}}function Ub(i){switch(i){case"verified":return{label:"Blocked",tone:"ok"};case"partial":return{label:"Blocked (1 host)",tone:"partial"};case"error":return{label:"Error",tone:"warn"};case"unsupported":return{label:"Unsupported",tone:"warn"};default:return{label:"Armed",tone:"idle"}}}function qb({proofInput:i,rawProofJson:d,rawHardenedJson:h=bo,validation:o,initialShaVerification:E,initialHardenedShaVerification:w,initialLocalReviewShaVerification:R}={}){const[D,A]=ne.useState("wallet_metadata_shield"),[X,U]=ne.useState(2),[y,Y]=ne.useState(!1),[fe,re]=ne.useState(0),[ie,ce]=ne.useState([]),[Te,Ce]=ne.useState(0),[F,L]=ne.useState(()=>E??{status:"checking",digest:null,expected:mt,error:null}),[M,Q]=ne.useState(()=>w??{status:"checking",digest:null,expected:un.hardened,error:null}),[k,z]=ne.useState(()=>R??{status:"checking",digest:null,expected:un.localReview,error:null}),[de,be]=ne.useState(!1),[me,Ne]=ne.useState(null),[Je,Be]=ne.useState(()=>Va(Jl.length)),[W,T]=ne.useState(null),[C,H]=ne.useState(!1),ae=ne.useRef(null),le=ne.useRef(0),We=ne.useRef(0),q=ne.useRef(0),_=ne.useMemo(()=>{if(d!==void 0){let I;if(d===ph)I=co;else try{I=JSON.parse(d)}catch{return{raw:d,value:null,parseError:"Raw routing proof JSON could not be parsed"}}return i!==void 0&&!So(I,i)?{raw:d,value:null,parseError:"Conflicting proofInput and rawProofJson supplied; refusing divergent proof sources"}:{raw:d,value:I,parseError:null}}if(i===void 0)return{raw:ph,value:co,parseError:null};try{const I=JSON.stringify(i);return typeof I!="string"?{raw:"",value:null,parseError:"Injected proofInput could not be serialized to JSON"}:{raw:I,value:JSON.parse(I),parseError:null}}catch{return{raw:"",value:null,parseError:"Injected proofInput could not be serialized to JSON"}}},[i,d]),f=_.raw,B=_.value,V=ne.useMemo(()=>_.parseError?{ok:!1,issues:[_.parseError]}:o&&!o.ok?o:B===co&&!o?Ab:Yu(B),[B,_.parseError,o]),$=ne.useMemo(()=>V.ok?Gu(B):null,[B,V.ok]);ne.useEffect(()=>{const I=jb(window);ae.current=I;const ee=I.subscribe(()=>{ce(I.receipts()),Ce(I.totalSessionBlocks())});return()=>{le.current+=1,ee(),I.restore(),ae.current=null}},[]),ne.useEffect(()=>{if(E)return;let I=!0;return bi(f).then(ee=>{I&&L(ee===mt?{status:"verified",digest:ee,expected:mt,error:null}:{status:"mismatch",digest:ee,expected:mt,error:"Computed SHA-256 differs from expected Proof Bundle digest"})}).catch(ee=>{I&&L({status:"error",digest:null,expected:mt,error:ee instanceof Error?ee.message:"Unable to compute SHA-256 in browser"})}),()=>{I=!1}},[E,f]),ne.useEffect(()=>{let I=!0;return w||bi(h).then(ee=>{I&&Q(ee===un.hardened?{status:"verified",digest:ee,expected:un.hardened,error:null}:{status:"mismatch",digest:ee,expected:un.hardened,error:"Computed SHA-256 differs from pinned hardened receipt digest"})}).catch(ee=>{I&&Q({status:"error",digest:null,expected:un.hardened,error:ee instanceof Error?ee.message:"Unable to compute SHA-256 in browser"})}),R||bi(Mb).then(ee=>{I&&z(ee===un.localReview?{status:"verified",digest:ee,expected:un.localReview,error:null}:{status:"mismatch",digest:ee,expected:un.localReview,error:"Computed SHA-256 differs from pinned local-review digest"})}).catch(ee=>{I&&z({status:"error",digest:null,expected:un.localReview,error:ee instanceof Error?ee.message:"Unable to compute SHA-256 in browser"})}),()=>{I=!1}},[h,w,R]);const oe=ne.useCallback(async()=>{const I=ae.current;if(!I||C)return;const ee=++le.current;q.current=ee,H(!0);try{const _e=D==="contract_safety_agent"?"https://opbnb-mainnet-rpc.bnbchain.org/":"https://bsc-rpc.publicnode.com/",De=await I.probeTarget(_e);if(le.current!==ee)return;T(De),Be(ut=>yh(ut,De)),ce(I.receipts()),Ce(I.totalSessionBlocks()),De.blockedCount>0&&re(ut=>ut+1),De.status!=="verified"&&Ne(bh(De))}catch(_e){if(le.current!==ee)return;Be(Va(Jl.length)),T(null),Ne({tone:"warn",summary:`Browser leak simulation failed: ${_e instanceof Error?_e.message:"unknown error"}.`})}finally{q.current===ee&&H(!1)}},[D,C]),ye=ne.useCallback(async I=>{const ee=ae.current;if(!ee)throw new Error("Browser leak guard not initialized");const _e=++le.current;ee.addBlockedHost(I);const De=await ee.probeTarget(I);return le.current!==_e||(T(De),Be(ut=>yh(ut,De)),ce(ee.receipts()),Ce(ee.totalSessionBlocks()),De.blockedCount>0&&re(ut=>ut+1),De.status!=="verified"&&Ne(bh(De))),De},[]),he=ne.useCallback(()=>{const I=ae.current;I&&(le.current+=1,I.resetCustomHosts(),I.clearReceipts(),ce([]),Ce(0),re(0),Ne(null),Be(Va(Jl.length)),T(null))},[]),K=ne.useCallback(async()=>{const I=ae.current;if(!I||de)return;const ee=++le.current;We.current=ee,be(!0),Ne(null),T(null),Be(Va(Jl.length));try{const _e=await I.probeMatrix(Jl);if(le.current!==ee)return;Be(_e),ce(I.receipts()),Ce(I.totalSessionBlocks()),_e.blockedCalls>0&&re(on=>on+1);let De;try{const on=await bi(f);if(le.current!==ee)return;De=on===mt?{status:"verified",digest:on,expected:mt,error:null}:{status:"mismatch",digest:on,expected:mt,error:"Computed SHA-256 differs from expected Proof Bundle digest"}}catch(on){if(le.current!==ee)return;De={status:"error",digest:null,expected:mt,error:on instanceof Error?on.message:"Unable to compute SHA-256 in browser"}}if(le.current!==ee)return;L(De);const ut=typeof WebAssembly=="object"&&typeof WebSocket=="function",Kn=_e.maxDecisionMs!==null?` (max ${rn(_e.maxDecisionMs,3)})`:"",On=De.status==="verified"?"Proof Bundle SHA-256 verified":De.status==="mismatch"?"Proof Bundle SHA-256 MISMATCH":"Proof Bundle SHA-256 computation error",$u=V.ok&&!!$?.isCompletePass;_e.overall==="verified"&&De.status==="verified"&&$u?Ne({tone:"ok",summary:`Browser guard & proof bundle verified: ${_e.blockedCalls}/${_e.totalChecks} calls blocked across ${_e.targets.length} RPC hosts${Kn}, ${On}, ${ut?"WASM/WS APIs present":"WASM/WS unavailable"}.`}):_e.overall==="error"?Ne({tone:"warn",summary:`Browser guard check failed: ${_e.errorCalls} API error(s), ${_e.blockedCalls}/${_e.totalChecks} blocked${Kn}, ${On}.`}):_e.overall==="unsupported"?Ne({tone:"warn",summary:`Browser guard APIs unsupported in this runtime (0/${_e.totalChecks} available), ${On}.`}):_e.overall==="partial"?Ne({tone:"warn",summary:`Partial browser guard check: ${_e.blockedCalls}/${_e.totalChecks} blocked, ${_e.unsupportedCalls} unsupported${Kn}, ${On}.`}):Ne({tone:"warn",summary:`Blocked ${_e.blockedCalls}/${_e.totalChecks} browser egress calls${Kn}, but ${$u?On:"saved Node proof bundle is incomplete or invalid"}.`})}catch(_e){if(le.current!==ee)return;Ne({tone:"warn",summary:`Browser guard & proof bundle check failed: ${_e instanceof Error?_e.message:"unexpected error"}.`})}finally{We.current===ee&&be(!1)}},[de,$,V.ok,f]);if(!V.ok||!$)return c.jsxs("div",{className:"app-shell",children:[c.jsx("header",{className:"studio-topbar",children:c.jsx("div",{className:"topbar-inner",children:c.jsxs("div",{className:"brand-lockup",children:[c.jsx(Ni,{className:"brand-icon"}),c.jsx("span",{className:"brand-name",children:"VeilRPC"})]})})}),c.jsx("main",{className:"studio-main",children:c.jsx("div",{className:"studio-container",children:c.jsxs("section",{className:"invalid-ssot-card",role:"alert","aria-label":"Invalid saved Node proof bundle",children:[c.jsxs("div",{className:"inspector-status-banner inspector-status-banner-warn",children:[c.jsx(Jn,{className:"status-icon"}),c.jsx("span",{children:"Fail-closed: saved Node proof bundle failed structural validation."})]}),c.jsx("h1",{className:"invalid-ssot-title",children:"Saved Node Proof Rejected"}),c.jsx("p",{className:"invalid-ssot-copy",children:"Topology metrics, inspector rendering, and verified report exports are halted because the loaded routing proof does not satisfy core audit schema invariants."}),c.jsx("ul",{className:"invalid-ssot-list",children:V.issues.map((I,ee)=>c.jsx("li",{children:I},`${ee}-${I}`))})]})})})]});const J=B,ve=ie[0]??null,$e=J.receipts.length+Te,ue=xo(Je,W),xe=V.ok&&J.verdict==="PASS"&&$.isCompletePass&&F.status==="verified",Ae=Math.max(J.flows.wallet_metadata_shield.p50Ms??0,J.flows.defi_quote_simulation.p50Ms??0,J.flows.contract_safety_agent.p50Ms??0,1),ge=[{key:"wallet_metadata_shield",label:"Wallet Shield",p50Ms:J.flows.wallet_metadata_shield.p50Ms},{key:"defi_quote_simulation",label:"DeFi Quote",p50Ms:J.flows.defi_quote_simulation.p50Ms},{key:"contract_safety_agent",label:"Contract Agent",p50Ms:J.flows.contract_safety_agent.p50Ms}],et=J.ip?wl(J.ip.direct,8,5):"unrecorded",tt=J.ip?wl(J.ip.viaNym,8,5):"unrecorded",At=F.status==="mismatch"?"Digest Mismatch":F.status==="error"?"Hash Error":F.status==="checking"?"Verifying":xe&&$.ipDifferent?"Distinct Exit":"Unverified",Bn=F.status==="verified"?"Verified live run metrics":F.status==="checking"?"Live run metrics (verifying)":"Unverified live run metrics",G=F.status==="verified"?"SHA-256 verified":F.status==="checking"?"Verifying SHA-256":F.status==="mismatch"?"SHA-256 mismatch — exports locked":"SHA-256 check unavailable",Xe=F.status==="mismatch"||F.status==="error"||M.status==="mismatch"||M.status==="error"?"B1/B2/B3 offline hardening proofs unverified.":F.status==="verified"&&M.status==="verified"?"B1/B2/B3 hardening proofs verified offline.":"B1/B2/B3 offline hardening proofs checking.";return c.jsxs("div",{className:"app-shell",children:[c.jsx("header",{className:"studio-topbar",children:c.jsxs("div",{className:"topbar-inner",children:[c.jsxs("div",{className:"brand-lockup",children:[c.jsx(Ni,{className:"brand-icon"}),c.jsx("span",{className:"brand-name",children:"VeilRPC"})]}),c.jsx("nav",{className:"flow-tabs","aria-label":"BNB Chain private flows",children:Hb.map(I=>{const ee=D===I.key;return c.jsx("button",{type:"button",className:ee?"flow-tab flow-tab-active":"flow-tab","aria-pressed":ee,onClick:()=>A(I.key),children:I.label},I.key)})}),c.jsxs("div",{className:"topbar-actions",children:[c.jsx("button",{type:"button",className:"btn-secondary report-trigger",onClick:()=>Y(!0),children:"Routing Report"}),c.jsx("button",{type:"button",className:"btn-primary",onClick:()=>void oe(),disabled:C,children:c.jsx("span",{children:C?"Simulating":"Simulate Leak"})})]})]})}),c.jsx("main",{className:"studio-main",children:c.jsxs("div",{className:"studio-container",children:[c.jsxs("section",{className:"hero-header","aria-label":"Live mainnet proof overview",children:[c.jsx("h1",{className:"hero-title",children:"Zero-Leak BNB Chain RPC over Nym Mixnet"}),c.jsxs("div",{className:"metric-strip tabular","aria-label":Bn,children:[c.jsxs("div",{className:"metric-strip-item",children:[c.jsxs("strong",{className:"metric-strip-value",children:[$.completedRuns," / ",$.totalTargetRuns]}),c.jsx("span",{className:"metric-strip-label",children:"Live Mainnet Runs"})]}),c.jsxs("div",{className:"metric-strip-item",children:[c.jsx("strong",{className:"metric-strip-value",children:$.totalRpcCalls}),c.jsx("span",{className:"metric-strip-label",children:"RPC Calls"})]}),c.jsxs("div",{className:"metric-strip-item",children:[c.jsx("strong",{className:"metric-strip-value",children:$.unexpectedSockets.length}),c.jsx("span",{className:"metric-strip-label",children:"Unexpected Sockets"})]}),c.jsxs("div",{className:"metric-strip-item",children:[c.jsx("strong",{className:"metric-strip-value",children:rn($.maxNodeDecisionMs,3)}),c.jsx("span",{className:"metric-strip-label",children:"Leak Block"})]})]})]}),c.jsx("section",{className:"topology-section","aria-label":"5-hop Nym Sphinx mixnet routing topology",children:c.jsx(cb,{proof:J,activeFlow:D,leakFlashKey:fe,lastReceipt:ve,totalBlockedCount:$e,ssotValid:V.ok,shaStatus:F.status})}),c.jsxs("section",{className:"telemetry-grid","aria-label":"Flow latencies and live browser egress guard",children:[c.jsx("div",{className:"telemetry-card",children:c.jsxs("div",{className:"latency-rows",children:[ge.map(I=>{const ee=D===I.key,_e=I.p50Ms&&I.p50Ms>0?Math.min(1,Math.max(.06,I.p50Ms/Ae)):0;return c.jsxs("button",{type:"button",className:ee?"latency-row latency-row-active":"latency-row",onClick:()=>A(I.key),"aria-pressed":ee,children:[c.jsxs("div",{className:"latency-row-head",children:[c.jsx("span",{className:"latency-row-name",children:I.label}),c.jsx("span",{className:"latency-row-stat tabular",children:I.p50Ms!==null?`${Th(I.p50Ms,2)} p50`:"No run"})]}),c.jsx("div",{className:"latency-bar-track","aria-hidden":"true",children:c.jsx("div",{className:"latency-bar-fill",style:{transform:`scaleX(${_e})`}})})]},I.key)}),c.jsxs("div",{className:"ip-delta-row",children:[c.jsxs("div",{className:"latency-row-head",children:[c.jsx("span",{className:"latency-row-name",children:"Clearnet vs Nym IP"}),c.jsx("span",{className:xe&&$.ipDifferent?"ip-status-ok":F.status==="checking"?"ip-status-muted":"ip-status-warn",children:At})]}),c.jsxs("div",{className:"ip-hash-line tabular",children:[c.jsx("code",{children:et}),c.jsx("span",{className:"ip-hash-sep",children:"vs"}),c.jsx("code",{children:tt})]})]})]})}),c.jsxs("div",{className:"telemetry-card guard-card",children:[c.jsxs("div",{className:"guard-card-head",children:[c.jsx("h2",{className:"guard-card-title",children:"Browser Egress Guard"}),c.jsx("button",{type:"button",className:"btn-secondary guard-probe-btn",onClick:()=>void K(),disabled:de,children:c.jsx("span",{children:de?"Running Guard Check":"Run Guard Check"})})]}),c.jsx("ul",{className:"guard-probe-list","aria-label":"Browser egress API guard states",children:Kl.map(I=>{const ee=Ub(ue.apiStates[I]);return c.jsxs("li",{className:"guard-probe-row",children:[c.jsx("code",{className:"guard-api-name",children:I}),c.jsx("span",{className:`guard-api-status guard-api-status-${ee.tone}`,children:ee.label})]},I)})}),me&&c.jsx("p",{className:`probe-status probe-status-${me.tone}`,role:"status",children:me.summary})]})]}),c.jsx(kb,{proof:J,activeFlow:D,selectedRun:X,onSelectRun:U,onTestBypassHost:ye,onResetCustom:he,onOpenReport:()=>Y(!0),sha256Hex:F.digest,shaStatus:F.status,hardenedShaStatus:M.status,localReviewShaStatus:k.status,ssotValid:V.ok,browserReceiptCount:ie.length,totalSessionBlocks:Te})]})}),c.jsx("footer",{className:"studio-footer",children:c.jsx("div",{className:"studio-footer-inner",children:c.jsxs("p",{className:"studio-footer-copy",children:["2026-12-16 live Nym mainnet capture (",G,") + live browser egress guard. No live browser Nym tunnel; ",Xe]})})}),c.jsx(Db,{open:y,onClose:()=>Y(!1),proof:J,rawProofJson:f,rawHardenedJson:h,browserReceipts:ie,sha256Hex:F.digest,shaStatus:F.status,hardenedShaVerification:M,localReviewShaVerification:k,ssotValid:V.ok,totalSessionBlocks:Te,matrixStatus:Je,lastTargetReport:W})]})}Uv.createRoot(document.getElementById("root")).render(c.jsx(ne.StrictMode,{children:c.jsx(qb,{})}));
