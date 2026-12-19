(function(){const d=document.createElement("link").relList;if(d&&d.supports&&d.supports("modulepreload"))return;for(const y of document.querySelectorAll('link[rel="modulepreload"]'))o(y);new MutationObserver(y=>{for(const g of y)if(g.type==="childList")for(const B of g.addedNodes)B.tagName==="LINK"&&B.rel==="modulepreload"&&o(B)}).observe(document,{childList:!0,subtree:!0});function f(y){const g={};return y.integrity&&(g.integrity=y.integrity),y.referrerPolicy&&(g.referrerPolicy=y.referrerPolicy),y.crossOrigin==="use-credentials"?g.credentials="include":y.crossOrigin==="anonymous"?g.credentials="omit":g.credentials="same-origin",g}function o(y){if(y.ep)return;y.ep=!0;const g=f(y);fetch(y.href,g)}})();var co={exports:{}},Ls={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var om;function Ky(){if(om)return Ls;om=1;var i=Symbol.for("react.transitional.element"),d=Symbol.for("react.fragment");function f(o,y,g){var B=null;if(g!==void 0&&(B=""+g),y.key!==void 0&&(B=""+y.key),"key"in y){g={};for(var A in y)A!=="key"&&(g[A]=y[A])}else g=y;return y=g.ref,{$$typeof:i,type:o,key:B,ref:y!==void 0?y:null,props:g}}return Ls.Fragment=d,Ls.jsx=f,Ls.jsxs=f,Ls}var dm;function Iy(){return dm||(dm=1,co.exports=Ky()),co.exports}var u=Iy(),ro={exports:{}},Se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fm;function Fy(){if(fm)return Se;fm=1;var i=Symbol.for("react.transitional.element"),d=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),g=Symbol.for("react.consumer"),B=Symbol.for("react.context"),A=Symbol.for("react.forward_ref"),S=Symbol.for("react.suspense"),M=Symbol.for("react.memo"),R=Symbol.for("react.lazy"),b=Symbol.for("react.activity"),H=Symbol.for("react.view_transition"),ee=Symbol.iterator;function K(h){return h===null||typeof h!="object"?null:(h=ee&&h[ee]||h["@@iterator"],typeof h=="function"?h:null)}var te={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},P=Object.assign,Ce={};function Ae(h,O,Y){this.props=h,this.context=O,this.refs=Ce,this.updater=Y||te}Ae.prototype.isReactComponent={},Ae.prototype.setState=function(h,O){if(typeof h!="object"&&typeof h!="function"&&h!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,h,O,"setState")},Ae.prototype.forceUpdate=function(h){this.updater.enqueueForceUpdate(this,h,"forceUpdate")};function W(){}W.prototype=Ae.prototype;function $(h,O,Y){this.props=h,this.context=O,this.refs=Ce,this.updater=Y||te}var C=$.prototype=new W;C.constructor=$,P(C,Ae.prototype),C.isPureReactComponent=!0;var Z=Array.isArray;function q(){}var L={H:null,A:null,T:null,S:null},fe=Object.prototype.hasOwnProperty;function ge(h,O,Y){var I=Y.ref;return{$$typeof:i,type:h,key:O,ref:I!==void 0?I:null,props:Y}}function he(h,O){return ge(h.type,O,h.props)}function xe(h){return typeof h=="object"&&h!==null&&h.$$typeof===i}function Je(h){var O={"=":"=0",":":"=2"};return"$"+h.replace(/[=:]/g,function(Y){return O[Y]})}var ke=/\/+/g;function ne(h,O){return typeof h=="object"&&h!==null&&h.key!=null?Je(""+h.key):O.toString(36)}function T(h){switch(h.status){case"fulfilled":return h.value;case"rejected":throw h.reason;default:switch(typeof h.status=="string"?h.then(q,q):(h.status="pending",h.then(function(O){h.status==="pending"&&(h.status="fulfilled",h.value=O)},function(O){h.status==="pending"&&(h.status="rejected",h.reason=O)})),h.status){case"fulfilled":return h.value;case"rejected":throw h.reason}}throw h}function k(h,O,Y,I,se){var re=typeof h;(re==="undefined"||re==="boolean")&&(h=null);var me=!1;if(h===null)me=!0;else switch(re){case"bigint":case"string":case"number":me=!0;break;case"object":switch(h.$$typeof){case i:case d:me=!0;break;case R:return me=h._init,k(me(h._payload),O,Y,I,se)}}if(me)return se=se(h),me=I===""?"."+ne(h,0):I,Z(se)?(Y="",me!=null&&(Y=me.replace(ke,"$&/")+"/"),k(se,O,Y,"",function(ye){return ye})):se!=null&&(xe(se)&&(se=he(se,Y+(se.key==null||h&&h.key===se.key?"":(""+se.key).replace(ke,"$&/")+"/")+me)),O.push(se)),1;me=0;var F=I===""?".":I+":";if(Z(h))for(var ce=0;ce<h.length;ce++)I=h[ce],re=F+ne(I,ce),me+=k(I,O,Y,re,se);else if(ce=K(h),typeof ce=="function")for(h=ce.call(h),ce=0;!(I=h.next()).done;)I=I.value,re=F+ne(I,ce++),me+=k(I,O,Y,re,se);else if(re==="object"){if(typeof h.then=="function")return k(T(h),O,Y,I,se);throw O=String(h),Error("Objects are not valid as a React child (found: "+(O==="[object Object]"?"object with keys {"+Object.keys(h).join(", ")+"}":O)+"). If you meant to render a collection of children, use an array instead.")}return me}function V(h,O,Y){if(h==null)return h;var I=[],se=0;return k(h,I,"","",function(re){return O.call(Y,re,se++)}),I}function ie(h){if(h._status===-1){var O=h._result,Y=O();Y.then(function(I){(h._status===0||h._status===-1)&&(h._status=1,h._result=I,Y.status===void 0&&(Y.status="fulfilled",Y.value=I))},function(I){(h._status===0||h._status===-1)&&(h._status=2,h._result=I,Y.status===void 0&&(Y.status="rejected",Y.reason=I))}),h._status===-1&&(h._status=0,h._result=Y)}if(h._status===1)return h._result.default;throw h._result}var be=typeof reportError=="function"?reportError:function(h){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var O=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof h=="object"&&h!==null&&typeof h.message=="string"?String(h.message):String(h),error:h});if(!window.dispatchEvent(O))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",h);return}console.error(h)};function Ge(h){var O=L.T,Y={};Y.types=O!==null?O.types:null,L.T=Y;try{var I=h(),se=L.S;se!==null&&se(Y,I),typeof I=="object"&&I!==null&&typeof I.then=="function"&&I.then(q,be)}catch(re){be(re)}finally{O!==null&&Y.types!==null&&(O.types=Y.types),L.T=O}}function U(h){var O=L.T;if(O!==null){var Y=O.types;Y===null?O.types=[h]:Y.indexOf(h)===-1&&Y.push(h)}else Ge(U.bind(null,h))}var E={map:V,forEach:function(h,O,Y){V(h,function(){O.apply(this,arguments)},Y)},count:function(h){var O=0;return V(h,function(){O++}),O},toArray:function(h){return V(h,function(O){return O})||[]},only:function(h){if(!xe(h))throw Error("React.Children.only expected to receive a single React element child.");return h}};return Se.Activity=b,Se.Children=E,Se.Component=Ae,Se.Fragment=f,Se.Profiler=y,Se.PureComponent=$,Se.StrictMode=o,Se.Suspense=S,Se.ViewTransition=H,Se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=L,Se.__COMPILER_RUNTIME={__proto__:null,c:function(h){return L.H.useMemoCache(h)}},Se.addTransitionType=U,Se.cache=function(h){return function(){return h.apply(null,arguments)}},Se.cacheSignal=function(){return null},Se.cloneElement=function(h,O,Y){if(h==null)throw Error("The argument must be a React element, but you passed "+h+".");var I=P({},h.props),se=h.key;if(O!=null)for(re in O.key!==void 0&&(se=""+O.key),O)!fe.call(O,re)||re==="key"||re==="__self"||re==="__source"||re==="ref"&&O.ref===void 0||(I[re]=O[re]);var re=arguments.length-2;if(re===1)I.children=Y;else if(1<re){for(var me=Array(re),F=0;F<re;F++)me[F]=arguments[F+2];I.children=me}return ge(h.type,se,I)},Se.createContext=function(h){return h={$$typeof:B,_currentValue:h,_currentValue2:h,_threadCount:0,Provider:null,Consumer:null},h.Provider=h,h.Consumer={$$typeof:g,_context:h},h},Se.createElement=function(h,O,Y){var I,se={},re=null;if(O!=null)for(I in O.key!==void 0&&(re=""+O.key),O)fe.call(O,I)&&I!=="key"&&I!=="__self"&&I!=="__source"&&(se[I]=O[I]);var me=arguments.length-2;if(me===1)se.children=Y;else if(1<me){for(var F=Array(me),ce=0;ce<me;ce++)F[ce]=arguments[ce+2];se.children=F}if(h&&h.defaultProps)for(I in me=h.defaultProps,me)se[I]===void 0&&(se[I]=me[I]);return ge(h,re,se)},Se.createRef=function(){return{current:null}},Se.forwardRef=function(h){return{$$typeof:A,render:h}},Se.isValidElement=xe,Se.lazy=function(h){return{$$typeof:R,_payload:{_status:-1,_result:h},_init:ie}},Se.memo=function(h,O){return{$$typeof:M,type:h,compare:O===void 0?null:O}},Se.startTransition=Ge,Se.unstable_useCacheRefresh=function(){return L.H.useCacheRefresh()},Se.use=function(h){return L.H.use(h)},Se.useActionState=function(h,O,Y){return L.H.useActionState(h,O,Y)},Se.useCallback=function(h,O){return L.H.useCallback(h,O)},Se.useContext=function(h){return L.H.useContext(h)},Se.useDebugValue=function(){},Se.useDeferredValue=function(h,O){return L.H.useDeferredValue(h,O)},Se.useEffect=function(h,O){return L.H.useEffect(h,O)},Se.useEffectEvent=function(h){return L.H.useEffectEvent(h)},Se.useId=function(){return L.H.useId()},Se.useImperativeHandle=function(h,O,Y){return L.H.useImperativeHandle(h,O,Y)},Se.useInsertionEffect=function(h,O){return L.H.useInsertionEffect(h,O)},Se.useLayoutEffect=function(h,O){return L.H.useLayoutEffect(h,O)},Se.useMemo=function(h,O){return L.H.useMemo(h,O)},Se.useOptimistic=function(h,O){return L.H.useOptimistic(h,O)},Se.useReducer=function(h,O,Y){return L.H.useReducer(h,O,Y)},Se.useRef=function(h){return L.H.useRef(h)},Se.useState=function(h){return L.H.useState(h)},Se.useSyncExternalStore=function(h,O,Y){return L.H.useSyncExternalStore(h,O,Y)},Se.useTransition=function(){return L.H.useTransition()},Se.version="19.3.1",Se}var hm;function Ro(){return hm||(hm=1,ro.exports=Fy()),ro.exports}var Q=Ro(),oo={exports:{}},Vs={},fo={exports:{}},ho={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mm;function Py(){return mm||(mm=1,(function(i){function d(T,k){var V=T.length;T.push(k);e:for(;0<V;){var ie=V-1>>>1,be=T[ie];if(0<y(be,k))T[ie]=k,T[V]=be,V=ie;else break e}}function f(T){return T.length===0?null:T[0]}function o(T){if(T.length===0)return null;var k=T[0],V=T.pop();if(V!==k){T[0]=V;e:for(var ie=0,be=T.length,Ge=be>>>1;ie<Ge;){var U=2*(ie+1)-1,E=T[U],h=U+1,O=T[h];if(0>y(E,V))h<be&&0>y(O,E)?(T[ie]=O,T[h]=V,ie=h):(T[ie]=E,T[U]=V,ie=U);else if(h<be&&0>y(O,V))T[ie]=O,T[h]=V,ie=h;else break e}}return k}function y(T,k){var V=T.sortIndex-k.sortIndex;return V!==0?V:T.id-k.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var g=performance;i.unstable_now=function(){return g.now()}}else{var B=Date,A=B.now();i.unstable_now=function(){return B.now()-A}}var S=[],M=[],R=1,b=null,H=3,ee=!1,K=!1,te=!1,P=!1,Ce=typeof setTimeout=="function"?setTimeout:null,Ae=typeof clearTimeout=="function"?clearTimeout:null,W=typeof setImmediate<"u"?setImmediate:null;function $(T){for(var k=f(M);k!==null;){if(k.callback===null)o(M);else if(k.startTime<=T)o(M),k.sortIndex=k.expirationTime,d(S,k);else break;k=f(M)}}function C(T){if(te=!1,$(T),!K)if(f(S)!==null)K=!0,Z||(Z=!0,xe());else{var k=f(M);k!==null&&ne(C,k.startTime-T)}}var Z=!1,q=-1,L=5,fe=-1;function ge(){return P?!0:!(i.unstable_now()-fe<L)}function he(){if(P=!1,Z){var T=i.unstable_now();fe=T;var k=!0;try{e:{K=!1,te&&(te=!1,Ae(q),q=-1),ee=!0;var V=H;try{t:{for($(T),b=f(S);b!==null&&!(b.expirationTime>T&&ge());){var ie=b.callback;if(typeof ie=="function"){b.callback=null,H=b.priorityLevel;var be=ie(b.expirationTime<=T);if(T=i.unstable_now(),typeof be=="function"){b.callback=be,$(T),k=!0;break t}b===f(S)&&o(S),$(T)}else o(S);b=f(S)}if(b!==null)k=!0;else{var Ge=f(M);Ge!==null&&ne(C,Ge.startTime-T),k=!1}}break e}finally{b=null,H=V,ee=!1}k=void 0}}finally{k?xe():Z=!1}}}var xe;if(typeof W=="function")xe=function(){W(he)};else if(typeof MessageChannel<"u"){var Je=new MessageChannel,ke=Je.port2;Je.port1.onmessage=he,xe=function(){ke.postMessage(null)}}else xe=function(){Ce(he,0)};function ne(T,k){q=Ce(function(){T(i.unstable_now())},k)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(T){T.callback=null},i.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<T?Math.floor(1e3/T):5},i.unstable_getCurrentPriorityLevel=function(){return H},i.unstable_next=function(T){switch(H){case 1:case 2:case 3:var k=3;break;default:k=H}var V=H;H=k;try{return T()}finally{H=V}},i.unstable_requestPaint=function(){P=!0},i.unstable_runWithPriority=function(T,k){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var V=H;H=T;try{return k()}finally{H=V}},i.unstable_scheduleCallback=function(T,k,V){var ie=i.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?ie+V:ie):V=ie,T){case 1:var be=-1;break;case 2:be=250;break;case 5:be=1073741823;break;case 4:be=1e4;break;default:be=5e3}return be=V+be,T={id:R++,callback:k,priorityLevel:T,startTime:V,expirationTime:be,sortIndex:-1},V>ie?(T.sortIndex=V,d(M,T),f(S)===null&&T===f(M)&&(te?(Ae(q),q=-1):te=!0,ne(C,V-ie))):(T.sortIndex=be,d(S,T),K||ee||(K=!0,Z||(Z=!0,xe()))),T},i.unstable_shouldYield=ge,i.unstable_wrapCallback=function(T){var k=H;return function(){var V=H;H=k;try{return T.apply(this,arguments)}finally{H=V}}}})(ho)),ho}var pm;function Wy(){return pm||(pm=1,fo.exports=Py()),fo.exports}var mo={exports:{}},wt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bm;function ev(){if(bm)return wt;bm=1;var i=Ro();function d(R){var b="https://react.dev/errors/"+R;if(1<arguments.length){b+="?args[]="+encodeURIComponent(arguments[1]);for(var H=2;H<arguments.length;H++)b+="&args[]="+encodeURIComponent(arguments[H])}return"Minified React error #"+R+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(){}var o={d:{f,r:function(){throw Error(d(522))},D:f,C:f,L:f,m:f,X:f,S:f,M:f},p:0,findDOMNode:null},y=Symbol.for("react.portal"),g=Symbol.for("react.recoverable"),B=Symbol.for("react.optimistic_key");function A(R,b,H){var ee=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:y,key:ee==null?null:ee===B?B:""+ee,children:R,containerInfo:b,implementation:H}}var S=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function M(R,b){if(R==="font")return"";if(typeof b=="string")return b==="use-credentials"?b:""}return wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,wt.browser=function(R){return{$$typeof:g,_reason:R}},wt.createPortal=function(R,b){var H=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!b||b.nodeType!==1&&b.nodeType!==9&&b.nodeType!==11)throw Error(d(299));return A(R,b,null,H)},wt.flushSync=function(R){var b=S.T,H=o.p;try{if(S.T=null,o.p=2,R)return R()}finally{S.T=b,o.p=H,o.d.f()}},wt.preconnect=function(R,b){typeof R=="string"&&(b?(b=b.crossOrigin,b=typeof b=="string"?b==="use-credentials"?b:"":void 0):b=null,o.d.C(R,b))},wt.prefetchDNS=function(R){typeof R=="string"&&o.d.D(R)},wt.preinit=function(R,b){if(typeof R=="string"&&b&&typeof b.as=="string"){var H=b.as,ee=M(H,b.crossOrigin),K=typeof b.integrity=="string"?b.integrity:void 0,te=typeof b.fetchPriority=="string"?b.fetchPriority:void 0;H==="style"?o.d.S(R,typeof b.precedence=="string"?b.precedence:void 0,{crossOrigin:ee,integrity:K,fetchPriority:te}):H==="script"&&o.d.X(R,{crossOrigin:ee,integrity:K,fetchPriority:te,nonce:typeof b.nonce=="string"?b.nonce:void 0})}},wt.preinitModule=function(R,b){if(typeof R=="string")if(typeof b=="object"&&b!==null){if(b.as==null||b.as==="script"){var H=M(b.as,b.crossOrigin);o.d.M(R,{crossOrigin:H,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0})}}else b==null&&o.d.M(R)},wt.preload=function(R,b){if(typeof R=="string"&&typeof b=="object"&&b!==null&&typeof b.as=="string"){var H=b.as,ee=M(H,b.crossOrigin);o.d.L(R,H,{crossOrigin:ee,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,type:typeof b.type=="string"?b.type:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0,referrerPolicy:typeof b.referrerPolicy=="string"?b.referrerPolicy:void 0,imageSrcSet:typeof b.imageSrcSet=="string"?b.imageSrcSet:void 0,imageSizes:typeof b.imageSizes=="string"?b.imageSizes:void 0,media:typeof b.media=="string"?b.media:void 0})}},wt.preloadModule=function(R,b){if(typeof R=="string")if(b){var H=M(b.as,b.crossOrigin);o.d.m(R,{as:typeof b.as=="string"&&b.as!=="script"?b.as:void 0,crossOrigin:H,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0})}else o.d.m(R)},wt.requestFormReset=function(R){o.d.r(R)},wt.unstable_batchedUpdates=function(R,b){return R(b)},wt.useFormState=function(R,b,H){return S.H.useFormState(R,b,H)},wt.useFormStatus=function(){return S.H.useHostTransitionStatus()},wt.version="19.3.1",wt}var ym;function tv(){if(ym)return mo.exports;ym=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(d){console.error(d)}}return i(),mo.exports=ev(),mo.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vm;function nv(){if(vm)return Vs;vm=1;var i=Wy(),d=Ro(),f=tv();function o(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function y(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function g(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function B(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function A(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function S(e){if(g(e)!==e)throw Error(o(188))}function M(e){var t=e.alternate;if(!t){if(t=g(e),t===null)throw Error(o(188));return t!==e?null:e}for(var n=e,l=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(l=a.return,l!==null){n=l;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return S(a),e;if(s===l)return S(a),t;s=s.sibling}throw Error(o(188))}if(n.return!==l.return)n=a,l=s;else{for(var c=!1,r=a.child;r;){if(r===n){c=!0,n=a,l=s;break}if(r===l){c=!0,l=a,n=s;break}r=r.sibling}if(!c){for(r=s.child;r;){if(r===n){c=!0,n=s,l=a;break}if(r===l){c=!0,l=s,n=a;break}r=r.sibling}if(!c)throw Error(o(189))}}if(n.alternate!==l)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:t}function R(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=R(e),t!==null)return t;e=e.sibling}return null}function b(e,t,n,l,a,s){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,l,a,s)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&b(e.child,t,n,l,a,s))return!0;e=e.sibling}return!1}function H(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function ee(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function K(e){var t=[null,null],n=H(e);return n===null||te(t,e,n.child,{foundSelf:!1}),t}function te(e,t,n,l){for(;n!==null;){if(n===t)l.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(l.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&te(e,t,n.child,l))return!0;n=n.sibling}return!1}function P(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(o(559))}}var Ce=null,Ae=null;function W(e,t,n){return e===n?!0:e===t?(Ce=e,!0):!1}function $(e,t,n){return e===n?(Ae=e,!1):e===t?(Ae!==null&&(Ce=e),!0):!1}function C(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Z(e,t,n){for(var l=0,a=e;a;a=n(a))l++;a=0;for(var s=t;s;s=n(s))a++;for(;0<l-a;)e=n(e),l--;for(;0<a-l;)t=n(t),a--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var q=Object.assign,L=Symbol.for("react.element"),fe=Symbol.for("react.transitional.element"),ge=Symbol.for("react.portal"),he=Symbol.for("react.fragment"),xe=Symbol.for("react.strict_mode"),Je=Symbol.for("react.profiler"),ke=Symbol.for("react.consumer"),ne=Symbol.for("react.context"),T=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),ie=Symbol.for("react.memo"),be=Symbol.for("react.lazy"),Ge=Symbol.for("react.activity"),U=Symbol.for("react.legacy_hidden"),E=Symbol.for("react.memo_cache_sentinel"),h=Symbol.for("react.view_transition"),O=Symbol.for("react.recoverable"),Y=Symbol.iterator;function I(e){return e===null||typeof e!="object"?null:(e=Y&&e[Y]||e["@@iterator"],typeof e=="function"?e:null)}var se=Symbol.for("react.client.reference");function re(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case he:return"Fragment";case Je:return"Profiler";case xe:return"StrictMode";case k:return"Suspense";case V:return"SuspenseList";case Ge:return"Activity";case h:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ge:return"Portal";case ne:return e.displayName||"Context";case ke:return(e._context.displayName||"Context")+".Consumer";case T:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ie:return t=e.displayName||null,t!==null?t:re(e.type)||"Memo";case be:t=e._payload,e=e._init;try{return re(e(t))}catch{}}return null}var me=Array.isArray,F=d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ce=f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ye={pending:!1,data:null,method:null,action:null},je=[],oe=-1;function Ne(e){return{current:e}}function Me(e){0>oe||(e.current=je[oe],je[oe]=null,oe--)}function ve(e,t){oe++,je[oe]=e.current,e.current=t}var et=Ne(null),tt=Ne(null),_t=Ne(null),Bn=Ne(null);function G(e,t){switch(ve(_t,t),ve(tt,e),ve(et,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?g0(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=g0(t),e=S0(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Me(et),ve(et,e)}function Xe(){Me(et),Me(tt),Me(_t)}function Ft(e){var t=e.memoizedState;t!==null&&($a._currentValue=t.memoizedState,ve(Bn,e)),t=et.current;var n=S0(t,e.type);t!==n&&(ve(tt,e),ve(et,n))}function Et(e){tt.current===e&&(Me(et),Me(tt)),Bn.current===e&&(Me(Bn),$a._currentValue=ye)}var X,ue;function we(e){if(X===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);X=t&&t[1]||"",ue=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+X+e+ue}var Pe=!1;function Ut(e,t){if(!e||Pe)return"";Pe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var D=function(){throw Error()};if(Object.defineProperty(D.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(D,[])}catch(J){var v=J}Reflect.construct(e,[],D)}else{try{D.call()}catch(J){v=J}D=!1;try{var j=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),D=!0,new e}finally{D&&(j!==void 0?Object.defineProperty(e.prototype,"props",j):delete e.prototype.props)}}}else{try{throw Error()}catch(J){v=J}(D=e())&&typeof D.catch=="function"&&D.catch(function(){})}}catch(J){if(J&&v&&typeof J.stack=="string")return[J.stack,v.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=l.DetermineComponentFrameRoot(),c=s[0],r=s[1];if(c&&r){var m=c.split(`
`),N=r.split(`
`);for(a=l=0;l<m.length&&!m[l].includes("DetermineComponentFrameRoot");)l++;for(;a<N.length&&!N[a].includes("DetermineComponentFrameRoot");)a++;if(l===m.length||a===N.length)for(l=m.length-1,a=N.length-1;1<=l&&0<=a&&m[l]!==N[a];)a--;for(;1<=l&&0<=a;l--,a--)if(m[l]!==N[a]){if(l!==1||a!==1)do if(l--,a--,0>a||m[l]!==N[a]){var _=`
`+m[l].replace(" at new "," at ");return e.displayName&&_.includes("<anonymous>")&&(_=_.replace("<anonymous>",e.displayName)),_}while(1<=l&&0<=a);break}}}finally{Pe=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?we(n):""}function ea(e,t){switch(e.tag){case 26:case 27:case 5:return we(e.type);case 16:return we("Lazy");case 13:return e.child!==t&&t!==null?we("Suspense Fallback"):we("Suspense");case 19:return we("SuspenseList");case 0:case 15:return Ut(e.type,!1);case 11:return Ut(e.type.render,!1);case 1:return Ut(e.type,!0);case 31:return we("Activity");case 30:return we("ViewTransition");default:return""}}function In(e){try{var t="",n=null;do t+=ea(e,n),n=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var ta=Object.prototype.hasOwnProperty,Pt=i.unstable_scheduleCallback,Ri=i.unstable_cancelCallback,ep=i.unstable_shouldYield,tp=i.unstable_requestPaint,qt=i.unstable_now,np=i.unstable_getCurrentPriorityLevel,Vo=i.unstable_ImmediatePriority,$o=i.unstable_UserBlockingPriority,Ks=i.unstable_NormalPriority,lp=i.unstable_LowPriority,Yo=i.unstable_IdlePriority,ap=i.log,sp=i.unstable_setDisableYieldValue,Za=null,Lt=null;function Fn(e){if(typeof ap=="function"&&sp(e),Lt&&typeof Lt.setStrictMode=="function")try{Lt.setStrictMode(Za,e)}catch{}}var Vt=Math.clz32?Math.clz32:cp,up=Math.log,ip=Math.LN2;function cp(e){return e>>>=0,e===0?32:31-(up(e)/ip|0)|0}var Is=256,Fs=262144,Ps=4194304;function El(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ws(e,t,n){var l=e.pendingLanes;if(l===0)return 0;var a=0,s=e.suspendedLanes,c=e.pingedLanes;e=e.warmLanes;var r=l&134217727;return r!==0?(l=r&~s,l!==0?a=El(l):(c&=r,c!==0?a=El(c):n||(n=r&~e,n!==0&&(a=El(n))))):(r=l&~s,r!==0?a=El(r):c!==0?a=El(c):n||(n=l&~e,n!==0&&(a=El(n)))),a===0?0:t!==0&&t!==a&&(t&s)===0&&(s=a&-a,n=t&-t,s>=n||s===32&&(n&4194048)!==0)?t:a}function Ja(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Go(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-Vt(n),a=1<<l;t|=e[l],n&=~a}return t}function rp(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xo(){var e=Ps;return Ps<<=1,(Ps&62914560)===0&&(Ps=4194304),e}function zi(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ka(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function op(e,t,n,l,a,s){var c=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var r=e.entanglements,m=e.expirationTimes,N=e.hiddenUpdates;for(n=c&~n;0<n;){var _=31-Vt(n),D=1<<_;r[_]=0,m[_]=-1;var v=N[_];if(v!==null)for(N[_]=null,_=0;_<v.length;_++){var j=v[_];j!==null&&(j.lane&=-536870913)}n&=~D}l!==0&&Qo(e,l,0),s!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=s&~(c&~t))}function Qo(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-Vt(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|n&261930}function Zo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var l=31-Vt(n),a=1<<l;a&t|e[l]&t&&(e[l]|=t),n&=~a}}function Jo(e,t){var n=t&-t;return n=(n&42)!==0?1:Di(n),(n&(e.suspendedLanes|t))!==0?0:n}function Di(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Hi(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ko(){var e=ce.p;return e!==0?e:(e=window.event,e===void 0?32:lm(e.type))}function Io(e,t){var n=ce.p;try{return ce.p=e,t()}finally{ce.p=n}}var On=Math.random().toString(36).slice(2),yt="__reactFiber$"+On,kt="__reactProps$"+On,na="__reactContainer$"+On,Fo="__reactEvents$"+On,dp="__reactListeners$"+On,fp="__reactHandles$"+On,Po="__reactResources$"+On,Ia="__reactMarker$"+On,eu="__reactLoad$"+On;function tu(e){delete e[yt],delete e[kt],delete e[dp],delete e[fp]}function Cl(e){var t;if(t=e[yt])return t;for(var n=e.parentNode;n;){if(t=n[na]||n[yt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=H0(e);e!==null;){if(n=e[yt])return n;e=H0(e)}return t}e=n,n=e.parentNode}return null}function la(e){if(e=e[yt]||e[na]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Fa(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(o(33))}function aa(e){var t=e[Po];return t||(t=e[Po]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ht(e){e[Ia]=!0}function Wo(e){e[eu]=void 0}var ed=new Set,td={};function Al(e,t){sa(e,t),sa(e+"Capture",t)}function sa(e,t){for(td[e]=t,e=0;e<t.length;e++)ed.add(t[e])}var hp=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),nd={},ld={};function mp(e){return ta.call(ld,e)?!0:ta.call(nd,e)?!1:hp.test(e)?ld[e]=!0:(nd[e]=!0,!1)}var He=!1;function ad(){var e=He;return He=!1,e}function nu(e,t,n){if(mp(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function lu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Rn(e,t,n,l){if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,l)}}function $t(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function sd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function pp(e,t,n){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var a=l.get,s=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(c){n=""+c,s.call(this,c)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(c){n=""+c},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ui(e){if(!e._valueTracker){var t=sd(e)?"checked":"value";e._valueTracker=pp(e,t,""+e[t])}}function ud(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),l="";return e&&(l=sd(e)?e.checked?"true":"false":e.value),e=l,e!==n?(t.setValue(e),!0):!1}var bp=/[\n"\\]/g;function Wt(e){return e.replace(bp,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function qi(e,t,n,l,a,s,c,r){e.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.type=c:e.removeAttribute("type"),t!=null?c==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+$t(t)):e.value!==""+$t(t)&&(e.value=""+$t(t)):c!=="submit"&&c!=="reset"||e.removeAttribute("value"),t!=null?c==="number"&&e.value==t?Li(e,$t(e.value)):Li(e,$t(t)):n!=null?Li(e,$t(n)):l!=null&&e.removeAttribute("value"),a==null&&s!=null&&(e.defaultChecked=!!s),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.name=""+$t(r):e.removeAttribute("name")}function id(e,t,n,l,a,s,c,r){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),t!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||t!=null)){Ui(e);return}n=n!=null?""+$t(n):"",t=t!=null?""+$t(t):n,r||t===e.value||(e.value=t),e.defaultValue=t}l=l??a,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=r?e.checked:!!l,e.defaultChecked=!!l,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.name=c),Ui(e)}function Li(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function ua(e,t,n,l){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&l&&(e[n].defaultSelected=!0)}else{for(n=""+$t(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,l&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function cd(e,t,n){if(t!=null&&(t=""+$t(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+$t(n):""}function rd(e,t,n,l){if(t==null){if(l!=null){if(n!=null)throw Error(o(92));if(me(l)){if(1<l.length)throw Error(o(93));l=l[0]}n=l}n==null&&(n=""),t=n}n=$t(t),e.defaultValue=n,l=e.textContent,l===n&&l!==""&&l!==null&&(e.value=l),Ui(e)}function ia(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var yp=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function od(e,t,n){var l=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,n):typeof n!="number"||n===0||yp.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function dd(e,t,n){if(t!=null&&typeof t!="object")throw Error(o(62));if(e=e.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",He=!0);for(var a in t)l=t[a],t.hasOwnProperty(a)&&n[a]!==l&&(od(e,a,l),He=!0)}else for(var s in t)t.hasOwnProperty(s)&&od(e,s,t[s])}function Vi(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var vp=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),gp=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function au(e){return gp.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Sn(){}var $i=null;function Yi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ca=null,ra=null;function fd(e){var t=la(e);if(t&&(e=t.stateNode)){var n=e[kt]||null;e:switch(e=t.stateNode,t.type){case"input":if(qi(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Wt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var l=n[t];if(l!==e&&l.form===e.form){var a=l[kt]||null;if(!a)throw Error(o(90));qi(l,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)l=n[t],l.form===e.form&&ud(l)}break e;case"textarea":cd(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&ua(e,!!n.multiple,t,!1)}}}var Gi=!1;function hd(e,t,n){if(Gi)return e(t,n);Gi=!0;try{var l=e(t);return l}finally{if(Gi=!1,(ca!==null||ra!==null)&&(ai(),ca&&(t=ca,e=ra,ra=ca=null,fd(t),e)))for(t=0;t<e.length;t++)fd(e[t])}}function Pa(e,t){var n=e.stateNode;if(n===null)return null;var l=n[kt]||null;if(l===null)return null;n=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(o(231,t,typeof n));return n}var zn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xi=!1;if(zn)try{var Wa={};Object.defineProperty(Wa,"passive",{get:function(){Xi=!0}}),window.addEventListener("test",Wa,Wa),window.removeEventListener("test",Wa,Wa)}catch{Xi=!1}var Pn=null,Qi=null,su=null;function md(){if(su)return su;var e,t=Qi,n=t.length,l,a="value"in Pn?Pn.value:Pn.textContent,s=a.length;for(e=0;e<n&&t[e]===a[e];e++);var c=n-e;for(l=1;l<=c&&t[n-l]===a[s-l];l++);return su=a.slice(e,1<l?1-l:void 0)}function uu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function iu(){return!0}function pd(){return!1}function Ct(e){function t(n,l,a,s,c){this._reactName=n,this._targetInst=a,this.type=l,this.nativeEvent=s,this.target=c,this.currentTarget=null;for(var r in e)e.hasOwnProperty(r)&&(n=e[r],this[r]=n?n(s):s[r]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?iu:pd,this.isPropagationStopped=pd,this}return q(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=iu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=iu)},persist:function(){},isPersistent:iu}),t}var Wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},cu=Ct(Wn),es=q({},Wn,{view:0,detail:0}),Sp=Ct(es),Zi,Ji,ts,ru=q({},es,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ii,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ts&&(ts&&e.type==="mousemove"?(Zi=e.screenX-ts.screenX,Ji=e.screenY-ts.screenY):Ji=Zi=0,ts=e),Zi)},movementY:function(e){return"movementY"in e?e.movementY:Ji}}),bd=Ct(ru),xp=q({},ru,{dataTransfer:0}),Np=Ct(xp),wp=q({},es,{relatedTarget:0}),Ki=Ct(wp),jp=q({},Wn,{animationName:0,elapsedTime:0,pseudoElement:0}),_p=Ct(jp),Ep=q({},Wn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Cp=Ct(Ep),Ap=q({},Wn,{data:0}),yd=Ct(Ap),Mp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Tp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=kp[e])?!!t[e]:!1}function Ii(){return Bp}var Op=q({},es,{key:function(e){if(e.key){var t=Mp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=uu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Tp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ii,charCode:function(e){return e.type==="keypress"?uu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?uu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Rp=Ct(Op),zp=q({},ru,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),vd=Ct(zp),Dp=q({},Wn,{submitter:0}),Hp=Ct(Dp),Up=q({},es,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ii}),qp=Ct(Up),Lp=q({},Wn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vp=Ct(Lp),$p=q({},ru,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Yp=Ct($p),Gp=q({},Wn,{newState:0,oldState:0,source:0}),Xp=Ct(Gp),Qp=[9,13,27,32],Fi=zn&&"CompositionEvent"in window,ns=null;zn&&"documentMode"in document&&(ns=document.documentMode);var Zp=zn&&"TextEvent"in window&&!ns,gd=zn&&(!Fi||ns&&8<ns&&11>=ns),Sd=" ",xd=!1;function Nd(e,t){switch(e){case"keyup":return Qp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var oa=!1;function Jp(e,t){switch(e){case"compositionend":return wd(t);case"keypress":return t.which!==32?null:(xd=!0,Sd);case"textInput":return e=t.data,e===Sd&&xd?null:e;default:return null}}function Kp(e,t){if(oa)return e==="compositionend"||!Fi&&Nd(e,t)?(e=md(),su=Qi=Pn=null,oa=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return gd&&t.locale!=="ko"?null:t.data;default:return null}}var Ip={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ip[e.type]:t==="textarea"}function _d(e,t,n,l){ca?ra?ra.push(l):ra=[l]:ca=l,t=oi(t,"onChange"),0<t.length&&(n=new cu("onChange","change",null,n,l),e.push({event:n,listeners:t}))}var ls=null,as=null;function Fp(e){h0(e,0)}function ou(e){var t=Fa(e);if(ud(t))return e}function Ed(e,t){if(e==="change")return t}var Cd=!1;if(zn){var Pi;if(zn){var Wi="oninput"in document;if(!Wi){var Ad=document.createElement("div");Ad.setAttribute("oninput","return;"),Wi=typeof Ad.oninput=="function"}Pi=Wi}else Pi=!1;Cd=Pi&&(!document.documentMode||9<document.documentMode)}function Md(){ls&&(ls.detachEvent("onpropertychange",Td),as=ls=null)}function Td(e){if(e.propertyName==="value"&&ou(as)){var t=[];_d(t,as,e,Yi(e)),hd(Fp,t)}}function Pp(e,t,n){e==="focusin"?(Md(),ls=t,as=n,ls.attachEvent("onpropertychange",Td)):e==="focusout"&&Md()}function Wp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ou(as)}function eb(e,t){if(e==="click")return ou(t)}function tb(e,t){if(e==="input"||e==="change")return ou(t)}function nb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Yt=typeof Object.is=="function"?Object.is:nb;function ss(e,t){if(Yt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),l=Object.keys(t);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var a=n[l];if(!ta.call(t,a)||!Yt(e[a],t[a]))return!1}return!0}function ec(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function kd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Bd(e,t){var n=kd(e);e=0;for(var l;n;){if(n.nodeType===3){if(l=e+n.textContent.length,e<=t&&l>=t)return{node:n,offset:t-e};e=l}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=kd(n)}}function Od(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Od(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Rd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ec(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ec(e.document)}return t}function tc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var lb=zn&&"documentMode"in document&&11>=document.documentMode,da=null,nc=null,us=null,lc=!1;function zd(e,t,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;lc||da==null||da!==ec(l)||(l=da,"selectionStart"in l&&tc(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),us&&ss(us,l)||(us=l,l=oi(nc,"onSelect"),0<l.length&&(t=new cu("onSelect","select",null,t,n),e.push({event:t,listeners:l}),t.target=da)))}function Ml(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var fa={animationend:Ml("Animation","AnimationEnd"),animationiteration:Ml("Animation","AnimationIteration"),animationstart:Ml("Animation","AnimationStart"),transitionrun:Ml("Transition","TransitionRun"),transitionstart:Ml("Transition","TransitionStart"),transitioncancel:Ml("Transition","TransitionCancel"),transitionend:Ml("Transition","TransitionEnd")},ac={},Dd={};zn&&(Dd=document.createElement("div").style,"AnimationEvent"in window||(delete fa.animationend.animation,delete fa.animationiteration.animation,delete fa.animationstart.animation),"TransitionEvent"in window||delete fa.transitionend.transition);function Tl(e){if(ac[e])return ac[e];if(!fa[e])return e;var t=fa[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Dd)return ac[e]=t[n];return e}var Hd=Tl("animationend"),Ud=Tl("animationiteration"),qd=Tl("animationstart"),ab=Tl("transitionrun"),sb=Tl("transitionstart"),ub=Tl("transitioncancel"),Ld=Tl("transitionend"),Vd=new Map,sc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");sc.push("scrollEnd");function hn(e,t){Vd.set(e,t),Al(t,[e])}var ib=0;function Dn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=yn.identifierPrefix;var n=ib++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function $d(e){if(e==null||typeof e=="string")return e;var t=null,n=Ba;if(n!==null)for(var l=0;l<n.length;l++){var a=e[n[l]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function Hn(e,t){return e=$d(e),t=$d(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var du=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},en=[],ha=0,uc=0;function fu(){for(var e=ha,t=uc=ha=0;t<e;){var n=en[t];en[t++]=null;var l=en[t];en[t++]=null;var a=en[t];en[t++]=null;var s=en[t];if(en[t++]=null,l!==null&&a!==null){var c=l.pending;c===null?a.next=a:(a.next=c.next,c.next=a),l.pending=a}s!==0&&Yd(n,a,s)}}function hu(e,t,n,l){en[ha++]=e,en[ha++]=t,en[ha++]=n,en[ha++]=l,uc|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function ic(e,t,n,l){return hu(e,t,n,l),mu(e)}function kl(e,t){return hu(e,null,null,t),mu(e)}function Yd(e,t,n){e.lanes|=n;var l=e.alternate;l!==null&&(l.lanes|=n);for(var a=!1,s=e.return;s!==null;)s.childLanes|=n,l=s.alternate,l!==null&&(l.childLanes|=n),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(a=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,a&&t!==null&&(a=31-Vt(n),e=s.hiddenUpdates,l=e[a],l===null?e[a]=[t]:l.push(t),t.lane=n|536870912),s):null}function mu(e){if(50<As)throw As=0,li=null,Error(o(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ma={};function cb(e,t,n,l){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bt(e,t,n,l){return new cb(e,t,n,l)}function cc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Un(e,t){var n=e.alternate;return n===null?(n=Bt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Gd(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function pu(e,t,n,l,a,s){var c=0;if(l=e,typeof l=="function")cc(l)&&(c=1);else if(typeof l=="string")c=Dy(e,n,et.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Ge:return e=Bt(31,n,t,a),e.elementType=Ge,e.lanes=s,e;case he:return Bl(n.children,a,s,t);case xe:c=8,a|=24;break;case Je:return e=Bt(12,n,t,a|2),e.elementType=Je,e.lanes=s,e;case k:return e=Bt(13,n,t,a),e.elementType=k,e.lanes=s,e;case V:return e=Bt(19,n,t,a),e.elementType=V,e.lanes=s,e;case U:case h:return e=a|32,e=Bt(30,n,t,e),e.elementType=h,e.lanes=s,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case ne:c=10;break e;case ke:c=9;break e;case T:c=11;break e;case ie:c=14;break e;case be:c=16,l=null;break e}c=29,n=Error(o(130,e===null?"null":typeof e,"")),l=null}return t=Bt(c,n,t,a),t.elementType=e,t.type=l,t.lanes=s,t}function Bl(e,t,n,l){return e=Bt(7,e,l,t),e.lanes=n,e}function rc(e,t,n){return e=Bt(6,e,null,t),e.lanes=n,e}function Xd(e){var t=Bt(18,null,null,0);return t.stateNode=e,t}function oc(e,t,n){return t=Bt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Qd=new WeakMap;function tn(e,t){if(typeof e=="object"&&e!==null){var n=Qd.get(e);return n!==void 0?n:(t={value:e,source:t,stack:In(t)},Qd.set(e,t),t)}return{value:e,source:t,stack:In(t)}}var pa=[],ba=0,bu=null,is=0,nn=[],ln=0,el=null,xn=1,Nn="";function qn(e,t){pa[ba++]=is,pa[ba++]=bu,bu=e,is=t}function Zd(e,t,n){nn[ln++]=xn,nn[ln++]=Nn,nn[ln++]=el,el=e;var l=xn;e=Nn;var a=32-Vt(l)-1;l&=~(1<<a),n+=1;var s=32-Vt(t)+a;if(30<s){var c=a-a%5;s=(l&(1<<c)-1).toString(32),l>>=c,a-=c,xn=1<<32-Vt(t)+a|n<<a|l,Nn=s+e}else xn=1<<s|n<<a|l,Nn=e}function yu(e){e.return!==null&&(qn(e,1),Zd(e,1,0))}function dc(e){for(;e===bu;)bu=pa[--ba],pa[ba]=null,is=pa[--ba],pa[ba]=null;for(;e===el;)el=nn[--ln],nn[ln]=null,Nn=nn[--ln],nn[ln]=null,xn=nn[--ln],nn[ln]=null}function Jd(e,t){nn[ln++]=xn,nn[ln++]=Nn,nn[ln++]=el,xn=t.id,Nn=t.overflow,el=e}var mt=null,Ie=null,Te=!1,tl=null,an=!1,fc=Error(o(519));function nl(e){var t=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw cs(tn(t,e)),fc}function Kd(e){var t=e.stateNode,n=e.type,l=e.memoizedProps;switch(t[yt]=e,t[kt]=l,n){case"dialog":Oe("cancel",t),Oe("close",t);break;case"iframe":case"object":case"embed":Oe("load",t);break;case"video":case"audio":for(n=0;n<Ts.length;n++)Oe(Ts[n],t);break;case"source":Oe("error",t);break;case"img":case"image":case"link":Oe("error",t),Oe("load",t);break;case"details":Oe("toggle",t);break;case"input":Oe("invalid",t),id(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Oe("invalid",t);break;case"textarea":Oe("invalid",t),rd(t,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||l.suppressHydrationWarning===!0||y0(t.textContent,n)?(l.popover!=null&&(Oe("beforetoggle",t),Oe("toggle",t)),l.onScroll!=null&&Oe("scroll",t),l.onScrollEnd!=null&&Oe("scrollend",t),l.onClick!=null&&(t.onclick=Sn),t=!0):t=!1,t||nl(e,!0)}function vu(e){for(mt=e.return;mt;)switch(mt.tag){case 5:case 31:case 13:an=!1;return;case 27:case 3:an=!0;return;default:mt=mt.return}}function ya(e){if(e!==mt)return!1;if(!Te)return vu(e),Te=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||$r(e.type,e.memoizedProps)),n=!n),n&&Ie&&nl(e),vu(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));Ie=D0(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));Ie=D0(e)}else t===27?(t=Ie,vl(e.type)?(e=Fr,Fr=null,Ie=e):Ie=t):Ie=mt?un(e.stateNode.nextSibling):null;return!0}function Ol(){Ie=mt=null,Te=!1}function hc(){var e=tl;return e!==null&&(zt===null?zt=e:zt.push.apply(zt,e),tl=null),e}function cs(e){tl===null?tl=[e]:tl.push(e)}var mc=Ne(null),Rl=null,Ln=null;function ll(e,t,n){ve(mc,t._currentValue),t._currentValue=n}function Vn(e){e._currentValue=mc.current,Me(mc)}function gu(e,t,n){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===n)break;e=e.return}}function pc(e,t,n,l){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var s=a.dependencies;if(s!==null){var c=a.child;s=s.firstContext;e:for(;s!==null;){var r=s;s=a;for(var m=0;m<t.length;m++)if(r.context===t[m]){s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),gu(s.return,n,e),l||(c=null);break e}s=r.next}}else if(a.tag===18){if(c=a.return,c===null)throw Error(o(341));c.lanes|=n,s=c.alternate,s!==null&&(s.lanes|=n),gu(c,n,e),c=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),gu(a.return,n,e),c=a.child,c=c!==null?c.sibling:null):c=a.child;if(c!==null)c.return=a;else for(c=a;c!==null;){if(c===e){c=null;break}if(a=c.sibling,a!==null){a.return=c.return,c=a;break}c=c.return}a=c}}function zl(e,t,n,l){e=null;for(var a=t,s=!1;a!==null;){if(!s){if((a.flags&524288)!==0)s=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var c=a.alternate;if(c===null)throw Error(o(387));if(c=c.memoizedProps,c!==null){var r=a.type;Yt(a.pendingProps.value,c.value)||(e!==null?e.push(r):e=[r])}}else if(a===Bn.current){if(c=a.alternate,c===null)throw Error(o(387));c.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push($a):e=[$a])}a=a.return}return e!==null&&pc(t,e,n,l),t.flags|=262144,e!==null}function Su(e){for(e=e.firstContext;e!==null;){if(!Yt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Dl(e){Rl=e,Ln=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vt(e){return Id(Rl,e)}function xu(e,t){return Rl===null&&Dl(e),Id(e,t)}function Id(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ln===null){if(e===null)throw Error(o(308));Ln=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ln=Ln.next=t;return n}var rb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},ob=i.unstable_scheduleCallback,db=i.unstable_NormalPriority,it={$$typeof:ne,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bc(){return{controller:new rb,data:new Map,refCount:0}}function rs(e){e.refCount--,e.refCount===0&&ob(db,function(){e.controller.abort()})}function Fd(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];n.indexOf(l)===-1&&n.push(l)}}}var os=null;function fb(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ds=null,yc=0,Hl=0,va=null;function hb(e,t){if(ds===null){var n=ds=[];yc=0,Hl=Or(),va={status:"pending",value:void 0,then:function(l){n.push(l)}}}return yc++,t.then(Pd,Pd),t}function Pd(){if(--yc===0&&(os=null,ds!==null)){va!==null&&(va.status="fulfilled");var e=ds;ds=null,Hl=0,va=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function mb(e,t){var n=[],l={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(l.status="rejected",l.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),l}var Wd=F.S;F.S=function(e,t){if(Qh=qt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&hb(e,t),os!==null)for(var n=Da;n!==null;)Fd(n,os),n=n.next;if(n=e.types,n!==null){for(var l=Da;l!==null;)Fd(l,n),l=l.next;if(Hl!==0){l=os,l===null&&(l=os=[]);for(var a=0;a<n.length;a++){var s=n[a];l.indexOf(s)===-1&&l.push(s)}}}Wd!==null&&Wd(e,t)};var Ul=Ne(null);function vc(){var e=Ul.current;return e!==null?e:Ke.pooledCache}function Nu(e,t){t===null?ve(Ul,Ul.current):ve(Ul,t.pool)}function ef(){var e=vc();return e===null?null:{parent:it._currentValue,pool:e}}var ga=Error(o(460)),gc=Error(o(474)),wu=Error(o(542)),ju={then:function(){}};function tf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function nf(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Sn,Sn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,af(e),e===void 0&&!("reason"in t)?Error(o(600)):e;default:if(typeof t.status=="string")t.then(Sn,Sn);else{if(e=Ke,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=l}},function(l){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,af(e),e}throw Ll=t,ga}}function ql(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Ll=n,ga):n}}var Ll=null;function lf(){if(Ll===null)throw Error(o(459));var e=Ll;return Ll=null,e}function af(e){if(e===ga||e===wu)throw Error(o(483))}var Sa=null,fs=0;function _u(e){var t=fs;return fs+=1,Sa===null&&(Sa=[]),nf(Sa,e,t)}function al(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Eu(e,t){throw t.$$typeof===L?Error(o(525)):(e=Object.prototype.toString.call(t),Error(o(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function sf(e){function t(x,p){if(e){var w=x.deletions;w===null?(x.deletions=[p],x.flags|=16):w.push(p)}}function n(x,p){if(!e)return null;for(;p!==null;)t(x,p),p=p.sibling;return null}function l(x){for(var p=new Map;x!==null;)x.key===null?p.set(x.index,x):p.set(x.key,x),x=x.sibling;return p}function a(x,p){return x=Un(x,p),x.index=0,x.sibling=null,x}function s(x,p,w){return x.index=w,e?(w=x.alternate,w!==null?(w=w.index,w<p?(x.flags|=2,p):w):(x.flags|=134217730,p)):(x.flags|=1048576,p)}function c(x){return e&&x.alternate===null&&(x.flags|=134217730),x}function r(x,p,w,z){return p===null||p.tag!==6?(p=rc(w,x.mode,z),p.return=x,p):(p=a(p,w),p.return=x,p)}function m(x,p,w,z){var le=w.type;return le===he?(x=_(x,p,w.props.children,z,w.key),al(x,w),x):p!==null&&(p.elementType===le||typeof le=="object"&&le!==null&&le.$$typeof===be&&ql(le)===p.type)?(p=a(p,w.props),al(p,w),p.return=x,p):(p=pu(w.type,w.key,w.props,null,x.mode,z),al(p,w),p.return=x,p)}function N(x,p,w,z){return p===null||p.tag!==4||p.stateNode.containerInfo!==w.containerInfo||p.stateNode.implementation!==w.implementation?(p=oc(w,x.mode,z),p.return=x,p):(p=a(p,w.children||[]),p.return=x,p)}function _(x,p,w,z,le){return p===null||p.tag!==7?(p=Bl(w,x.mode,z,le),p.return=x,p):(p=a(p,w),p.return=x,p)}function D(x,p,w){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=rc(""+p,x.mode,w),p.return=x,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case fe:return w=pu(p.type,p.key,p.props,null,x.mode,w),al(w,p),w.return=x,w;case ge:return p=oc(p,x.mode,w),p.return=x,p;case be:return p=ql(p),D(x,p,w)}if(me(p)||I(p))return p=Bl(p,x.mode,w,null),p.return=x,p;if(typeof p.then=="function")return D(x,_u(p),w);if(p.$$typeof===ne)return D(x,xu(x,p),w);Eu(x,p)}return null}function v(x,p,w,z){var le=p!==null?p.key:null;if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return le!==null?null:r(x,p,""+w,z);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case fe:return w.key===le?m(x,p,w,z):null;case ge:return w.key===le?N(x,p,w,z):null;case be:return w=ql(w),v(x,p,w,z)}if(me(w)||I(w))return le!==null?null:_(x,p,w,z,null);if(typeof w.then=="function")return v(x,p,_u(w),z);if(w.$$typeof===ne)return v(x,p,xu(x,w),z);Eu(x,w)}return null}function j(x,p,w,z,le){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return x=x.get(w)||null,r(p,x,""+z,le);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case fe:return x=x.get(z.key===null?w:z.key)||null,m(p,x,z,le);case ge:return x=x.get(z.key===null?w:z.key)||null,N(p,x,z,le);case be:return z=ql(z),j(x,p,w,z,le)}if(me(z)||I(z))return x=x.get(w)||null,_(p,x,z,le,null);if(typeof z.then=="function")return j(x,p,w,_u(z),le);if(z.$$typeof===ne)return j(x,p,w,xu(p,z),le);Eu(p,z)}return null}function J(x,p,w,z){for(var le=null,ze=null,de=p,pe=p=0,ot=null;de!==null&&pe<w.length;pe++){de.index>pe?(ot=de,de=null):ot=de.sibling;var De=v(x,de,w[pe],z);if(De===null){de===null&&(de=ot);break}e&&de&&De.alternate===null&&t(x,de),p=s(De,p,pe),ze===null?le=De:ze.sibling=De,ze=De,de=ot}if(pe===w.length)return n(x,de),Te&&qn(x,pe),le;if(de===null){for(;pe<w.length;pe++)de=D(x,w[pe],z),de!==null&&(p=s(de,p,pe),ze===null?le=de:ze.sibling=de,ze=de);return Te&&qn(x,pe),le}for(de=l(de);pe<w.length;pe++)ot=j(de,x,pe,w[pe],z),ot!==null&&(e&&(De=ot.alternate,De!==null&&de.delete(De.key===null?pe:De.key)),p=s(ot,p,pe),ze===null?le=ot:ze.sibling=ot,ze=ot);return e&&de.forEach(function(wl){return t(x,wl)}),Te&&qn(x,pe),le}function ae(x,p,w,z){if(w==null)throw Error(o(151));for(var le=null,ze=null,de=p,pe=p=0,ot=null,De=w.next();de!==null&&!De.done;pe++,De=w.next()){de.index>pe?(ot=de,de=null):ot=de.sibling;var wl=v(x,de,De.value,z);if(wl===null){de===null&&(de=ot);break}e&&de&&wl.alternate===null&&t(x,de),p=s(wl,p,pe),ze===null?le=wl:ze.sibling=wl,ze=wl,de=ot}if(De.done)return n(x,de),Te&&qn(x,pe),le;if(de===null){for(;!De.done;pe++,De=w.next())De=D(x,De.value,z),De!==null&&(p=s(De,p,pe),ze===null?le=De:ze.sibling=De,ze=De);return Te&&qn(x,pe),le}for(de=l(de);!De.done;pe++,De=w.next())De=j(de,x,pe,De.value,z),De!==null&&(e&&(ot=De.alternate,ot!==null&&de.delete(ot.key===null?pe:ot.key)),p=s(De,p,pe),ze===null?le=De:ze.sibling=De,ze=De);return e&&de.forEach(function(Jy){return t(x,Jy)}),Te&&qn(x,pe),le}function Ee(x,p,w,z){if(typeof w=="object"&&w!==null&&w.type===he&&w.key===null&&w.props.ref===void 0&&(w=w.props.children),typeof w=="object"&&w!==null){switch(w.$$typeof){case fe:e:{for(var le=w.key;p!==null;){if(p.key===le){if(le=w.type,le===he){if(p.tag===7){n(x,p.sibling),z=a(p,w.props.children),al(z,w),z.return=x,x=z;break e}}else if(p.elementType===le||typeof le=="object"&&le!==null&&le.$$typeof===be&&ql(le)===p.type){n(x,p.sibling),z=a(p,w.props),al(z,w),z.return=x,x=z;break e}n(x,p);break}else t(x,p);p=p.sibling}w.type===he?(z=Bl(w.props.children,x.mode,z,w.key),al(z,w),z.return=x,x=z):(z=pu(w.type,w.key,w.props,null,x.mode,z),al(z,w),z.return=x,x=z)}return c(x);case ge:e:{for(le=w.key;p!==null;){if(p.key===le)if(p.tag===4&&p.stateNode.containerInfo===w.containerInfo&&p.stateNode.implementation===w.implementation){n(x,p.sibling),z=a(p,w.children||[]),z.return=x,x=z;break e}else{n(x,p);break}else t(x,p);p=p.sibling}z=oc(w,x.mode,z),z.return=x,x=z}return c(x);case be:return w=ql(w),Ee(x,p,w,z)}if(me(w))return J(x,p,w,z);if(I(w)){if(le=I(w),typeof le!="function")throw Error(o(150));return w=le.call(w),ae(x,p,w,z)}if(typeof w.then=="function")return Ee(x,p,_u(w),z);if(w.$$typeof===ne)return Ee(x,p,xu(x,w),z);Eu(x,w)}return typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint"?(w=""+w,p!==null&&p.tag===6?(n(x,p.sibling),z=a(p,w),z.return=x,x=z):(n(x,p),z=rc(w,x.mode,z),z.return=x,x=z),c(x)):n(x,p)}return function(x,p,w,z){try{fs=0;var le=Ee(x,p,w,z);return Sa=null,le}catch(de){if(de===ga||de===wu)throw de;var ze=Bt(29,de,null,x.mode);return ze.lanes=z,ze.return=x,ze}finally{}}}var Vl=sf(!0),uf=sf(!1),sl=!1;function Sc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function xc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ul(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function il(e,t,n){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Ue&2)!==0){var a=l.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),l.pending=t,t=mu(e),Yd(e,null,n),t}return hu(e,l,t,n),mu(e)}function hs(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,Zo(e,n)}}function Nc(e,t){var n=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var c={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?a=s=c:s=s.next=c,n=n.next}while(n!==null);s===null?a=s=t:s=s.next=t}else a=s=t;n={baseState:l.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:l.shared,callbacks:l.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var wc=!1;function ms(){if(wc){var e=va;if(e!==null)throw e}}function ps(e,t,n,l){wc=!1;var a=e.updateQueue;sl=!1;var s=a.firstBaseUpdate,c=a.lastBaseUpdate,r=a.shared.pending;if(r!==null){a.shared.pending=null;var m=r,N=m.next;m.next=null,c===null?s=N:c.next=N,c=m;var _=e.alternate;_!==null&&(_=_.updateQueue,r=_.lastBaseUpdate,r!==c&&(r===null?_.firstBaseUpdate=N:r.next=N,_.lastBaseUpdate=m))}if(s!==null){var D=a.baseState;c=0,_=N=m=null,r=s;do{var v=r.lane&-536870913,j=v!==r.lane;if(j?(Re&v)===v:(l&v)===v){v!==0&&v===Hl&&(wc=!0),_!==null&&(_=_.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});e:{var J=e,ae=r;v=t;var Ee=n;switch(ae.tag){case 1:if(J=ae.payload,typeof J=="function"){D=J.call(Ee,D,v);break e}D=J;break e;case 3:J.flags=J.flags&-65537|128;case 0:if(J=ae.payload,v=typeof J=="function"?J.call(Ee,D,v):J,v==null)break e;D=q({},D,v);break e;case 2:sl=!0}}v=r.callback,v!==null&&(e.flags|=64,j&&(e.flags|=8192),j=a.callbacks,j===null?a.callbacks=[v]:j.push(v))}else j={lane:v,tag:r.tag,payload:r.payload,callback:r.callback,next:null},_===null?(N=_=j,m=D):_=_.next=j,c|=v;if(r=r.next,r===null){if(r=a.shared.pending,r===null)break;j=r,r=j.next,j.next=null,a.lastBaseUpdate=j,a.shared.pending=null}}while(!0);_===null&&(m=D),a.baseState=m,a.firstBaseUpdate=N,a.lastBaseUpdate=_,s===null&&(a.shared.lanes=0),ml|=c,e.lanes=c,e.memoizedState=D}}function cf(e,t){if(typeof e!="function")throw Error(o(191,e));e.call(t)}function rf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)cf(n[e],t)}var cl=Ne(null),Cu=Ne(0);function of(e,t){e=Qn,ve(Cu,e),ve(cl,t),Qn=e|t.baseLanes}function jc(){ve(Cu,Qn),ve(cl,cl.current)}function _c(){Qn=Cu.current,Me(cl),Me(Cu)}var gt=Ne(null),jt=null;function rl(e){var t=e.alternate;ve(St,St.current&1),ve(gt,e),jt===null&&(t===null||cl.current!==null||t.memoizedState!==null)&&(jt=e)}function Ec(e){ve(St,St.current),ve(gt,e),jt===null&&(jt=e)}function df(e){e.tag===22?(ve(St,St.current),ve(gt,e),jt===null&&(jt=e)):ol()}function ol(){ve(St,St.current),ve(gt,gt.current)}function Gt(e){Me(gt),jt===e&&(jt=null),Me(St)}var St=Ne(0);function bs(e,t){ve(gt,gt.current),ve(St,t)}function Cc(e){Me(St),Me(gt),jt===e&&(jt=null)}function Au(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Kr(n)||Ir(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var $n=0,_e=null,Qe=null,ct=null,Mu=!1,xa=!1,$l=!1,Tu=0,ys=0,Na=null,pb=0;function lt(){throw Error(o(321))}function Ac(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Yt(e[n],t[n]))return!1;return!0}function Mc(e,t,n,l,a,s){return $n=s,_e=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,F.H=e===null||e.memoizedState===null?Jf:Kf,$l=!1,s=n(l,a),$l=!1,xa&&(s=hf(t,n,l,a)),ff(e),s}function ff(e){F.H=Hu;var t=Qe!==null&&Qe.next!==null;if($n=0,ct=Qe=_e=null,Mu=!1,ys=0,Na=null,t)throw Error(o(300));e===null||rt||(e=e.dependencies,e!==null&&Su(e)&&(rt=!0))}function hf(e,t,n,l){_e=e;var a=0;do{if(xa&&(Na=null),ys=0,xa=!1,25<=a)throw Error(o(301));if(a+=1,ct=Qe=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}F.H=wb,s=t(n,l)}while(xa);return s}function bb(){var e=F.H,t=e.useState()[0];return t=typeof t.then=="function"?vs(t):t,e=e.useState()[0],(Qe!==null?Qe.memoizedState:null)!==e&&(_e.flags|=1024),t}function Tc(){var e=Tu!==0;return Tu=0,e}function kc(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Bc(e){if(Mu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Mu=!1}$n=0,ct=Qe=_e=null,xa=!1,ys=Tu=0,Na=null}function At(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ct===null?_e.memoizedState=ct=e:ct=ct.next=e,ct}function st(){if(Qe===null){var e=_e.alternate;e=e!==null?e.memoizedState:null}else e=Qe.next;var t=ct===null?_e.memoizedState:ct.next;if(t!==null)ct=t,Qe=e;else{if(e===null)throw _e.alternate===null?Error(o(467)):Error(o(310));Qe=e,e={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},ct===null?_e.memoizedState=ct=e:ct=ct.next=e}return ct}function ku(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function vs(e){var t=ys;return ys+=1,Na===null&&(Na=[]),e=nf(Na,e,t),t=_e,(ct===null?t.memoizedState:ct.next)===null&&(t=t.alternate,F.H=t===null||t.memoizedState===null?Jf:Kf),e}function Bu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return vs(e);if(e.$$typeof===O)return;if(e.$$typeof===ne)return vt(e)}throw Error(o(438,String(e)))}function Oc(e){var t=null,n=_e.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var l=_e.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=ku(),_e.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),l=0;l<e;l++)n[l]=E;return t.index++,n}function Yn(e,t){return typeof t=="function"?t(e):t}function Ou(e){var t=st();return Rc(t,Qe,e)}function Rc(e,t,n){var l=e.queue;if(l===null)throw Error(o(311));l.lastRenderedReducer=n;var a=e.baseQueue,s=l.pending;if(s!==null){if(a!==null){var c=a.next;a.next=s.next,s.next=c}t.baseQueue=a=s,l.pending=null}if(s=e.baseState,a===null)e.memoizedState=s;else{t=a.next;var r=c=null,m=null,N=t,_=!1;do{var D=N.lane&-536870913;if(D!==N.lane?(Re&D)===D:($n&D)===D){var v=N.revertLane;if(v===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null}),D===Hl&&(_=!0);else if(($n&v)===v){N=N.next,v===Hl&&(_=!0);continue}else D={lane:0,revertLane:N.revertLane,gesture:null,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null},m===null?(r=m=D,c=s):m=m.next=D,_e.lanes|=v,ml|=v;D=N.action,$l&&n(s,D),s=N.hasEagerState?N.eagerState:n(s,D)}else v={lane:D,revertLane:N.revertLane,gesture:N.gesture,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null},m===null?(r=m=v,c=s):m=m.next=v,_e.lanes|=D,ml|=D;N=N.next}while(N!==null&&N!==t);if(m===null?c=s:m.next=r,!Yt(s,e.memoizedState)&&(rt=!0,_&&(n=va,n!==null)))throw n;e.memoizedState=s,e.baseState=c,e.baseQueue=m,l.lastRenderedState=s}return a===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function zc(e){var t=st(),n=t.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var l=n.dispatch,a=n.pending,s=t.memoizedState;if(a!==null){n.pending=null;var c=a=a.next;do s=e(s,c.action),c=c.next;while(c!==a);Yt(s,t.memoizedState)||(rt=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,l]}function mf(e,t,n){var l=_e,a=st(),s=Te;if(s){if(n===void 0)throw Error(o(407));n=n()}else n=t();var c=!Yt((Qe||a).memoizedState,n);if(c&&(a.memoizedState=n,rt=!0),a=a.queue,Uc(yf.bind(null,l,a,e),[e]),e=a.getSnapshot!==t||c||ct!==null&&(ct.memoizedState.tag&1)!==0,wa(e?9:8,{destroy:void 0},bf.bind(null,l,a,n,t),null),e){if(l.flags|=2048,Ke===null)throw Error(o(349));s||($n&127)!==0||pf(l,t,n)}return n}function pf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=_e.updateQueue,t===null?(t=ku(),_e.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function bf(e,t,n,l){t.value=n,t.getSnapshot=l,vf(t)&&gf(e)}function yf(e,t,n){return n(function(){vf(t)&&gf(e)})}function vf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Yt(e,n)}catch{return!0}}function gf(e){var t=kl(e,2);t!==null&&Dt(t,e,2)}function Dc(e){var t=At();if(typeof e=="function"){var n=e;if(e=n(),$l){Fn(!0);try{n()}finally{Fn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yn,lastRenderedState:e},t}function Sf(e,t,n,l){return e.baseState=n,Rc(e,Qe,typeof l=="function"?l:Yn)}function yb(e,t,n,l,a){if(Du(e))throw Error(o(485));if(e=t.action,e!==null){var s={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){s.listeners.push(c)}};F.T!==null?n(!0):s.isTransition=!1,l(s),n=t.pending,n===null?(s.next=t.pending=s,xf(t,s)):(s.next=n.next,t.pending=n.next=s)}}function xf(e,t){var n=t.action,l=t.payload,a=e.state;if(t.isTransition){var s=F.T,c={};c.types=s!==null?s.types:null,F.T=c;try{var r=n(a,l),m=F.S;m!==null&&m(c,r),Nf(e,t,r)}catch(N){Hc(e,t,N)}finally{s!==null&&c.types!==null&&(s.types=c.types),F.T=s}}else try{s=n(a,l),Nf(e,t,s)}catch(N){Hc(e,t,N)}}function Nf(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){wf(e,t,l)},function(l){return Hc(e,t,l)}):wf(e,t,n)}function wf(e,t,n){t.status="fulfilled",t.value=n,jf(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,xf(e,n)))}function Hc(e,t,n){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=n,jf(t),t=t.next;while(t!==l)}e.action=null}function jf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function _f(e,t){return t}function Ef(e,t){if(Te){var n=Ke.formState;if(n!==null){e:{var l=_e;if(Te){if(Ie){t:{for(var a=Ie,s=an;a.nodeType!==8;){if(!s){a=null;break t}if(a=un(a.nextSibling),a===null){a=null;break t}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){Ie=un(a.nextSibling),l=a.data==="F!";break e}}nl(l)}l=!1}l&&(t=n[0])}}return n=At(),n.memoizedState=n.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_f,lastRenderedState:t},n.queue=l,n=Xf.bind(null,_e,l),l.dispatch=n,l=Dc(!1),s=Yc.bind(null,_e,!1,l.queue),l=At(),a={state:t,dispatch:null,action:e,pending:null},l.queue=a,n=yb.bind(null,_e,a,s,n),a.dispatch=n,l.memoizedState=e,[t,n,!1]}function Cf(e){var t=st();return Af(t,Qe,e)}function Af(e,t,n){if(t=Rc(e,t,_f)[0],e=Ou(Yn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=vs(t)}catch(c){throw c===ga?wu:c}else l=t;t=st();var a=t.queue,s=a.dispatch;return n!==t.memoizedState&&(_e.flags|=2048,wa(9,{destroy:void 0},vb.bind(null,a,n),null)),[l,s,e]}function vb(e,t){e.action=t}function Mf(e){var t=st(),n=Qe;if(n!==null)return Af(t,n,e);st(),t=t.memoizedState,n=st();var l=n.queue.dispatch;return n.memoizedState=e,[t,l,!1]}function wa(e,t,n,l){return e={tag:e,create:n,deps:l,inst:t,next:null},t=_e.updateQueue,t===null&&(t=ku(),_e.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(l=n.next,n.next=e,e.next=l,t.lastEffect=e),e}function Tf(){return st().memoizedState}function Ru(e,t,n,l){var a=At();_e.flags|=e,a.memoizedState=wa(1|t,{destroy:void 0},n,l===void 0?null:l)}function zu(e,t,n,l){var a=st();l=l===void 0?null:l;var s=a.memoizedState.inst;Qe!==null&&l!==null&&Ac(l,Qe.memoizedState.deps)?a.memoizedState=wa(t,s,n,l):(_e.flags|=e,a.memoizedState=wa(1|t,s,n,l))}function kf(e,t){Ru(8390656,8,e,t)}function Uc(e,t){zu(2048,8,e,t)}function gb(e){_e.flags|=4;var t=_e.updateQueue;if(t===null)t=ku(),_e.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Bf(e){var t=st().memoizedState;return gb({ref:t,nextImpl:e}),function(){if((Ue&2)!==0)throw Error(o(440));return t.impl.apply(void 0,arguments)}}function Of(e,t){return zu(4,2,e,t)}function Rf(e,t){return zu(4,4,e,t)}function zf(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Df(e,t,n){n=n!=null?n.concat([e]):null,zu(4,4,zf.bind(null,t,e),n)}function qc(){}function Hf(e,t){var n=st();t=t===void 0?null:t;var l=n.memoizedState;return t!==null&&Ac(t,l[1])?l[0]:(n.memoizedState=[e,t],e)}function Uf(e,t){var n=st();t=t===void 0?null:t;var l=n.memoizedState;if(t!==null&&Ac(t,l[1]))return l[0];if(l=e(),$l){Fn(!0);try{e()}finally{Fn(!1)}}return n.memoizedState=[l,t],l}function Lc(e,t,n){return n===void 0||($n&1073741824)!==0&&(Re&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Jh(),_e.lanes|=e,ml|=e,n)}function qf(e,t,n,l){return Yt(n,t)?n:cl.current!==null?(e=Lc(e,n,l),Yt(e,t)||(rt=!0),e):($n&106)===0||($n&1073741824)!==0&&(Re&261930)===0?(rt=!0,e.memoizedState=n):(e=Jh(),_e.lanes|=e,ml|=e,t)}function Lf(e,t,n,l,a){var s=ce.p;ce.p=s!==0&&8>s?s:8;var c=F.T,r={};r.types=c!==null?c.types:null,F.T=r,Yc(e,!1,t,n);try{var m=a(),N=F.S;if(N!==null&&N(r,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var _=mb(m,l);gs(e,t,_,Jt(e))}else gs(e,t,l,Jt(e))}catch(D){gs(e,t,{then:function(){},status:"rejected",reason:D},Jt())}finally{ce.p=s,c!==null&&r.types!==null&&(c.types=r.types),F.T=c}}function Sb(){}function Vc(e,t,n,l){if(e.tag!==5)throw Error(o(476));var a=Vf(e).queue;Lf(e,a,t,ye,n===null?Sb:function(){return $f(e),n(l)})}function Vf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ye,baseState:ye,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yn,lastRenderedState:ye},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function $f(e){var t=Vf(e);t.next===null&&(t=e.alternate.memoizedState),gs(e,t.next.queue,{},Jt())}function $c(){return vt($a)}function Yf(){return st().memoizedState}function Gf(){return st().memoizedState}function xb(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Jt();e=ul(n);var l=il(t,e,n);l!==null&&(Dt(l,t,n),hs(l,t,n)),t={cache:bc()},e.payload=t;return}t=t.return}}function Nb(e,t,n){var l=Jt();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Du(e)?Qf(t,n):(n=ic(e,t,n,l),n!==null&&(Dt(n,e,l),Zf(n,t,l)))}function Xf(e,t,n){var l=Jt();gs(e,t,n,l)}function gs(e,t,n,l){var a={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Du(e))Qf(t,a);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var c=t.lastRenderedState,r=s(c,n);if(a.hasEagerState=!0,a.eagerState=r,Yt(r,c))return hu(e,t,a,0),Ke===null&&fu(),!1}catch{}finally{}if(n=ic(e,t,a,l),n!==null)return Dt(n,e,l),Zf(n,t,l),!0}return!1}function Yc(e,t,n,l){if(l={lane:2,revertLane:Or(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Du(e)){if(t)throw Error(o(479))}else t=ic(e,n,l,2),t!==null&&Dt(t,e,2)}function Du(e){var t=e.alternate;return e===_e||t!==null&&t===_e}function Qf(e,t){xa=Mu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Zf(e,t,n){if((n&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,Zo(e,n)}}var Hu={readContext:vt,use:Bu,useCallback:lt,useContext:lt,useEffect:lt,useImperativeHandle:lt,useLayoutEffect:lt,useInsertionEffect:lt,useMemo:lt,useReducer:lt,useRef:lt,useState:lt,useDebugValue:lt,useDeferredValue:lt,useTransition:lt,useSyncExternalStore:lt,useId:lt,useHostTransitionStatus:lt,useFormState:lt,useActionState:lt,useOptimistic:lt,useMemoCache:lt,useCacheRefresh:lt,useEffectEvent:lt},Jf={readContext:vt,use:Bu,useCallback:function(e,t){return At().memoizedState=[e,t===void 0?null:t],e},useContext:vt,useEffect:kf,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Ru(4194308,4,zf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ru(4194308,4,e,t)},useInsertionEffect:function(e,t){Ru(4,2,e,t)},useMemo:function(e,t){var n=At();t=t===void 0?null:t;var l=e();if($l){Fn(!0);try{e()}finally{Fn(!1)}}return n.memoizedState=[l,t],l},useReducer:function(e,t,n){var l=At();if(n!==void 0){var a=n(t);if($l){Fn(!0);try{n(t)}finally{Fn(!1)}}}else a=t;return l.memoizedState=l.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},l.queue=e,e=e.dispatch=Nb.bind(null,_e,e),[l.memoizedState,e]},useRef:function(e){var t=At();return e={current:e},t.memoizedState=e},useState:function(e){e=Dc(e);var t=e.queue,n=Xf.bind(null,_e,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:qc,useDeferredValue:function(e,t){var n=At();return Lc(n,e,t)},useTransition:function(){var e=Dc(!1);return e=Lf.bind(null,_e,e.queue,!0,!1),At().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var l=_e,a=At();if(Te){if(n===void 0)throw Error(o(407));n=n()}else{if(n=t(),Ke===null)throw Error(o(349));(Re&127)!==0||pf(l,t,n)}a.memoizedState=n;var s={value:n,getSnapshot:t};return a.queue=s,kf(yf.bind(null,l,s,e),[e]),l.flags|=2048,wa(9,{destroy:void 0},bf.bind(null,l,s,n,t),null),n},useId:function(){var e=At(),t=Ke.identifierPrefix;if(Te){var n=Nn,l=xn;n=(l&~(1<<32-Vt(l)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Tu++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=pb++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:$c,useFormState:Ef,useActionState:Ef,useOptimistic:function(e){var t=At();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Yc.bind(null,_e,!0,n),n.dispatch=t,[e,t]},useMemoCache:Oc,useCacheRefresh:function(){return At().memoizedState=xb.bind(null,_e)},useEffectEvent:function(e){var t=At(),n={impl:e};return t.memoizedState=n,function(){if((Ue&2)!==0)throw Error(o(440));return n.impl.apply(void 0,arguments)}}},Kf={readContext:vt,use:Bu,useCallback:Hf,useContext:vt,useEffect:Uc,useImperativeHandle:Df,useInsertionEffect:Of,useLayoutEffect:Rf,useMemo:Uf,useReducer:Ou,useRef:Tf,useState:function(){return Ou(Yn)},useDebugValue:qc,useDeferredValue:function(e,t){var n=st();return qf(n,Qe.memoizedState,e,t)},useTransition:function(){var e=Ou(Yn)[0],t=st().memoizedState;return[typeof e=="boolean"?e:vs(e),t]},useSyncExternalStore:mf,useId:Yf,useHostTransitionStatus:$c,useFormState:Cf,useActionState:Cf,useOptimistic:function(e,t){var n=st();return Sf(n,Qe,e,t)},useMemoCache:Oc,useCacheRefresh:Gf,useEffectEvent:Bf},wb={readContext:vt,use:Bu,useCallback:Hf,useContext:vt,useEffect:Uc,useImperativeHandle:Df,useInsertionEffect:Of,useLayoutEffect:Rf,useMemo:Uf,useReducer:zc,useRef:Tf,useState:function(){return zc(Yn)},useDebugValue:qc,useDeferredValue:function(e,t){var n=st();return Qe===null?Lc(n,e,t):qf(n,Qe.memoizedState,e,t)},useTransition:function(){var e=zc(Yn)[0],t=st().memoizedState;return[typeof e=="boolean"?e:vs(e),t]},useSyncExternalStore:mf,useId:Yf,useHostTransitionStatus:$c,useFormState:Mf,useActionState:Mf,useOptimistic:function(e,t){var n=st();return Qe!==null?Sf(n,Qe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Oc,useCacheRefresh:Gf,useEffectEvent:Bf};function Gc(e,t,n,l){t=e.memoizedState,n=n(l,t),n=n==null?t:q({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Xc={enqueueSetState:function(e,t,n){e=e._reactInternals;var l=Jt(),a=ul(l);a.payload=t,n!=null&&(a.callback=n),t=il(e,a,l),t!==null&&(Dt(t,e,l),hs(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var l=Jt(),a=ul(l);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=il(e,a,l),t!==null&&(Dt(t,e,l),hs(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Jt(),l=ul(n);l.tag=2,t!=null&&(l.callback=t),t=il(e,l,n),t!==null&&(Dt(t,e,n),hs(t,e,n))}};function If(e,t,n,l,a,s,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,s,c):t.prototype&&t.prototype.isPureReactComponent?!ss(n,l)||!ss(a,s):!0}function Ff(e,t,n,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,l),t.state!==e&&Xc.enqueueReplaceState(t,t.state,null)}function Yl(e,t){var n=t;if("ref"in t){n={};for(var l in t)l!=="ref"&&(n[l]=t[l])}if(e=e.defaultProps){n===t&&(n=q({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function Pf(e){du(e)}function Wf(e){console.error(e)}function eh(e){du(e)}function Uu(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function th(e,t,n){try{var l=e.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Qc(e,t,n){return n=ul(n),n.tag=3,n.payload={element:null},n.callback=function(){Uu(e,t)},n}function nh(e){return e=ul(e),e.tag=3,e}function lh(e,t,n,l){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var s=l.value;e.payload=function(){return a(s)},e.callback=function(){th(t,n,l)}}var c=n.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(e.callback=function(){th(t,n,l),typeof a!="function"&&(pl===null?pl=new Set([this]):pl.add(this));var r=l.stack;this.componentDidCatch(l.value,{componentStack:r!==null?r:""})})}function jb(e,t,n,l,a){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=n.alternate,t!==null&&zl(t,n,a,!0),n=gt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return jt===null?si():n.alternate===null&&at===0&&(at=3),n.flags&=-257,n.flags|=65536,n.lanes=a,l===ju?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([l]):t.add(l),Tr(e,l,a)),!1;case 22:return n.flags|=65536,l===ju?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([l]):n.add(l)),Tr(e,l,a)),!1}throw Error(o(435,n.tag))}return Tr(e,l,a),si(),!1}if(Te)return t=gt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,l!==fc&&(e=Error(o(422),{cause:l}),cs(tn(e,n)))):(l!==fc&&(t=Error(o(423),{cause:l}),cs(tn(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,l=tn(l,n),a=Qc(e.stateNode,l,a),Nc(e,a),at!==4&&(at=2)),!1;var s=Error(o(520),{cause:l});if(s=tn(s,n),Cs===null?Cs=[s]:Cs.push(s),at!==4&&(at=2),t===null)return!0;l=tn(l,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Qc(n.stateNode,l,e),Nc(n,e),!1;case 1:if(t=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(pl===null||!pl.has(s))))return n.flags|=65536,a&=-a,n.lanes|=a,a=nh(a),lh(a,e,n,l),Nc(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Zc=Error(o(461)),rt=!1;function dt(e,t,n,l){t.child=e===null?uf(t,null,n,l):Vl(t,e.child,n,l)}function ah(e,t,n,l,a){n=n.render;var s=t.ref;if("ref"in l){var c={};for(var r in l)r!=="ref"&&(c[r]=l[r])}else c=l;return Dl(t),l=Mc(e,t,n,c,s,a),r=Tc(),e!==null&&!rt?(kc(e,t,a),Gn(e,t,a)):(Te&&r&&yu(t),t.flags|=1,dt(e,t,l,a),t.child)}function sh(e,t,n,l,a){if(e===null){var s=n.type;return typeof s=="function"&&!cc(s)&&s.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=s,uh(e,t,s,l,a)):(e=pu(n.type,null,l,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!tr(e,a)){var c=s.memoizedProps;if(n=n.compare,n=n!==null?n:ss,n(c,l)&&e.ref===t.ref)return Gn(e,t,a)}return t.flags|=1,e=Un(s,l),e.ref=t.ref,e.return=t,t.child=e}function uh(e,t,n,l,a){if(e!==null){var s=e.memoizedProps;if(ss(s,l)&&e.ref===t.ref)if(rt=!1,t.pendingProps=l=s,tr(e,a))(e.flags&131072)!==0&&(rt=!0);else return t.lanes=e.lanes,Gn(e,t,a)}return Jc(e,t,n,l,a)}function ih(e,t,n,l){var a=l.children,s=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(s=s!==null?s.baseLanes|n:n,e!==null){for(l=t.child=e.child,a=0;l!==null;)a=a|l.lanes|l.childLanes,l=l.sibling;l=a&~s}else l=0,t.child=null;return ch(e,t,s,n,l)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Nu(t,s!==null?s.cachePool:null),s!==null?of(t,s):jc(),df(t);else return l=t.lanes=536870912,ch(e,t,s!==null?s.baseLanes|n:n,n,l)}else s!==null?(Nu(t,s.cachePool),of(t,s),ol(),t.memoizedState=null):(e!==null&&Nu(t,null),jc(),ol());return dt(e,t,a,n),t.child}function Ss(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function ch(e,t,n,l,a){var s=vc();return s=s===null?null:{parent:it._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&Nu(t,null),jc(),df(t),e!==null&&zl(e,t,l,!0),t.childLanes=a,null}function qu(e,t){return t=Lu({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function rh(e,t,n){return Vl(t,e.child,null,n),e=qu(t,t.pendingProps),e.flags|=2,Gt(t),t.memoizedState=null,e}function _b(e,t,n){var l=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Te){if(l.mode==="hidden")return e=qu(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ss(null,e);if(Ec(t),(e=Ie)?(e=z0(e,an),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:el!==null?{id:xn,overflow:Nn}:null,retryLane:536870912,hydrationErrors:null},n=Xd(e),n.return=t,t.child=n,mt=t,Ie=null)):e=null,e===null)throw nl(t);return t.lanes=536870912,null}return qu(t,l)}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(Ec(t),a)if(t.flags&256)t.flags&=-257,t=rh(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(o(558));else if(rt||zl(e,t,n,!1),a=(n&e.childLanes)!==0,rt||a){if(cl.current===null){if(l=Ke,l!==null&&(c=Jo(l,n),c!==0&&c!==s.retryLane))throw s.retryLane=c,kl(e,c),Dt(l,e,c),Zc;si()}t=rh(e,t,n)}else e=s.treeContext,Ie=un(c.nextSibling),mt=t,Te=!0,tl=null,an=!1,e!==null&&Jd(t,e),t=qu(t,l),t.flags|=134221824;return t}return e=Un(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function ja(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(o(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Jc(e,t,n,l,a){return Dl(t),n=Mc(e,t,n,l,void 0,a),l=Tc(),e!==null&&!rt?(kc(e,t,a),Gn(e,t,a)):(Te&&l&&yu(t),t.flags|=1,dt(e,t,n,a),t.child)}function oh(e,t,n,l,a,s){return Dl(t),t.updateQueue=null,n=hf(t,l,n,a),ff(e),l=Tc(),e!==null&&!rt?(kc(e,t,s),Gn(e,t,s)):(Te&&l&&yu(t),t.flags|=1,dt(e,t,n,s),t.child)}function dh(e,t,n,l,a){if(Dl(t),t.stateNode===null){var s=ma,c=n.contextType;typeof c=="object"&&c!==null&&(s=vt(c)),s=new n(l,s),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Xc,t.stateNode=s,s._reactInternals=t,s=t.stateNode,s.props=l,s.state=t.memoizedState,s.refs={},Sc(t),c=n.contextType,s.context=typeof c=="object"&&c!==null?vt(c):ma,s.state=t.memoizedState,c=n.getDerivedStateFromProps,typeof c=="function"&&(Gc(t,n,c,l),s.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(c=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),c!==s.state&&Xc.enqueueReplaceState(s,s.state,null),ps(t,l,s,a),ms(),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){s=t.stateNode;var r=t.memoizedProps,m=Yl(n,r);s.props=m;var N=s.context,_=n.contextType;c=ma,typeof _=="object"&&_!==null&&(c=vt(_));var D=n.getDerivedStateFromProps;_=typeof D=="function"||typeof s.getSnapshotBeforeUpdate=="function",r=t.pendingProps!==r,_||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r||N!==c)&&Ff(t,s,l,c),sl=!1;var v=t.memoizedState;s.state=v,ps(t,l,s,a),ms(),N=t.memoizedState,r||v!==N||sl?(typeof D=="function"&&(Gc(t,n,D,l),N=t.memoizedState),(m=sl||If(t,n,m,l,v,N,c))?(_||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=N),s.props=l,s.state=N,s.context=c,l=m):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{s=t.stateNode,xc(e,t),c=t.memoizedProps,_=Yl(n,c),s.props=_,D=t.pendingProps,v=s.context,N=n.contextType,m=ma,typeof N=="object"&&N!==null&&(m=vt(N)),r=n.getDerivedStateFromProps,(N=typeof r=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==D||v!==m)&&Ff(t,s,l,m),sl=!1,v=t.memoizedState,s.state=v,ps(t,l,s,a),ms();var j=t.memoizedState;c!==D||v!==j||sl||e!==null&&e.dependencies!==null&&Su(e.dependencies)?(typeof r=="function"&&(Gc(t,n,r,l),j=t.memoizedState),(_=sl||If(t,n,_,l,v,j,m)||e!==null&&e.dependencies!==null&&Su(e.dependencies))?(N||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(l,j,m),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(l,j,m)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||c===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=j),s.props=l,s.state=j,s.context=m,l=_):(typeof s.componentDidUpdate!="function"||c===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),l=!1)}return s=l,ja(e,t),l=(t.flags&128)!==0,s||l?(s=t.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:s.render(),t.flags|=1,e!==null&&l?(t.child=Vl(t,e.child,null,a),t.child=Vl(t,null,n,a)):dt(e,t,n,a),t.memoizedState=s.state,e=t.child):e=Gn(e,t,a),e}function fh(e,t,n,l){return Ol(),t.flags|=256,dt(e,t,n,l),t.child}var Kc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ic(e){return{baseLanes:e,cachePool:ef()}}function Fc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Zt),e}function hh(e,t,n){var l=t.pendingProps,a=!1,s=(t.flags&128)!==0,c;if((c=s)||(c=e!==null&&e.memoizedState===null?!1:(St.current&2)!==0),c&&(a=!0,t.flags&=-129),c=(t.flags&32)!==0,t.flags&=-33,e===null){if(Te){if(a?rl(t):ol(),(e=Ie)?(e=z0(e,an),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:el!==null?{id:xn,overflow:Nn}:null,retryLane:536870912,hydrationErrors:null},n=Xd(e),n.return=t,t.child=n,mt=t,Ie=null)):e=null,e===null)throw nl(t);return Ir(e)?t.lanes=32:t.lanes=536870912,null}return s=l.children,l=l.fallback,a?(ol(),a=t.mode,s=Lu({mode:"hidden",children:s},a),l=Bl(l,a,n,null),s.return=t,l.return=t,s.sibling=l,t.child=s,l=t.child,l.memoizedState=Ic(n),l.childLanes=Fc(e,c,n),t.memoizedState=Kc,Ss(null,l)):(rl(t),Pc(t,s))}var r=e.memoizedState;if(r!==null){var m=r.dehydrated;if(m!==null)return Eb(e,t,s,c,l,m,r,n)}return a?(ol(),a=l.fallback,s=t.mode,r=e.child,m=r.sibling,l=Un(r,{mode:"hidden",children:l.children}),l.subtreeFlags=r.subtreeFlags&1206910976,m!==null?a=Un(m,a):(a=Bl(a,s,n,null),a.flags|=2),a.return=t,l.return=t,l.sibling=a,t.child=l,Ss(null,l),l=t.child,a=e.child.memoizedState,a===null?a=Ic(n):(s=a.cachePool,s!==null?(r=it._currentValue,s=s.parent!==r?{parent:r,pool:r}:s):s=ef(),a={baseLanes:a.baseLanes|n,cachePool:s}),l.memoizedState=a,l.childLanes=Fc(e,c,n),t.memoizedState=Kc,Ss(e.child,l)):(rl(t),n=e.child,e=n.sibling,n=Un(n,{mode:"visible",children:l.children}),n.return=t,n.sibling=null,e!==null&&(c=t.deletions,c===null?(t.deletions=[e],t.flags|=16):c.push(e)),t.child=n,t.memoizedState=null,n)}function Pc(e,t){return t=Lu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Lu(e,t){return e=Bt(22,e,null,t),e.lanes=0,e}function Vu(e,t,n){return Vl(t,e.child,null,n),e=Pc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Eb(e,t,n,l,a,s,c,r){if(n)return t.flags&256?(rl(t),t.flags&=-257,Vu(e,t,r)):t.memoizedState!==null?(ol(),t.child=e.child,t.flags|=128,null):(ol(),s=a.fallback,c=t.mode,a=Lu({mode:"visible",children:a.children},c),s=Bl(s,c,r,null),s.flags|=2,a.return=t,s.return=t,a.sibling=s,t.child=a,Vl(t,e.child,null,r),a=t.child,a.memoizedState=Ic(r),a.childLanes=Fc(e,l,r),t.memoizedState=Kc,Ss(null,a));if(rl(t),Ir(s)){if(l=s.nextSibling&&s.nextSibling.dataset,l)var m=l.dgst;return l=m,l!==""&&(a=Error(o(419)),a.stack="",a.digest=l,cs({value:a,source:null,stack:null})),Vu(e,t,r)}if(rt||zl(e,t,r,!1),l=(r&e.childLanes)!==0,rt||l){if(cl.current!==null)return Vu(e,t,r);if(l=Ke,l!==null&&(a=Jo(l,r),a!==0&&a!==c.retryLane))throw c.retryLane=a,kl(e,a),Dt(l,e,a),Zc;return Kr(s)||si(),Vu(e,t,r)}return Kr(s)?(t.flags|=192,t.child=e.child,null):(e=c.treeContext,Ie=un(s.nextSibling),mt=t,Te=!0,tl=null,an=!1,e!==null&&Jd(t,e),t=Pc(t,a.children),t.flags|=134221824,t)}function mh(e,t,n){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),gu(e.return,t,n)}function ph(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Au(n)===null&&(t=e),e=e.sibling}return t}function $u(e,t,n,l,a,s){var c=e.memoizedState;c===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:a,treeForkCount:s}:(c.isBackwards=t,c.rendering=null,c.renderingStartTime=0,c.last=l,c.tail=n,c.tailMode=a,c.treeForkCount=s)}function Wc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function er(e,t,n){var l=t.pendingProps,a=l.revealOrder,s=l.tail;l=l.children;var c=St.current;if(t.flags&128)return bs(t,c),null;var r=(c&2)!==0;if(r?(c=c&1|2,t.flags|=128):c&=1,bs(t,c),a==="backwards"&&e!==null?(Wc(e),dt(e,t,l,n),Wc(e)):dt(e,t,l,n),l=Te?is:0,!r&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&mh(e,n,t);else if(e.tag===19)mh(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=ph(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,Wc(t)),$u(t,!0,a,null,s,l);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Au(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}$u(t,!0,n,null,s,l);break;case"together":$u(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:n=ph(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),$u(t,!1,a,n,s,l)}return t.child}function bh(e,t,n){var l=t.pendingProps;return ll(t,t.type,l.value),dt(e,t,l.children,n),t.child}function Gn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ml|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(zl(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(o(153));if(t.child!==null){for(e=t.child,n=Un(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Un(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function tr(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Su(e)))}function Cb(e,t,n){switch(t.tag){case 3:G(t,t.stateNode.containerInfo),ll(t,it,e.memoizedState.cache),Ol();break;case 27:case 5:Ft(t);break;case 4:G(t,t.stateNode.containerInfo);break;case 10:ll(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ec(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return rl(t),t.flags|=128,null;l=zl(e,t,n,!1);var a=t.child.childLanes;return l||(n&a)!==0?hh(e,t,n):(rl(t),e=Gn(e,t,n),e!==null?e.sibling:null)}rl(t);break;case 19:if(t.flags&128)return er(e,t,n);if(a=(e.flags&128)!==0,l=(n&t.childLanes)!==0,l||(zl(e,t,n,!1),l=(n&t.childLanes)!==0),a){if(l)return er(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),bs(t,St.current),l)break;return null;case 22:return t.lanes=0,ih(e,t,n,t.pendingProps);case 24:ll(t,it,e.memoizedState.cache)}return Gn(e,t,n)}function yh(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)rt=!0;else{if(!tr(e,n)&&(t.flags&128)===0)return rt=!1,Cb(e,t,n);rt=(e.flags&131072)!==0}else rt=!1,Te&&(t.flags&1048576)!==0&&Zd(t,is,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=ql(t.elementType),t.type=e,typeof e=="function")cc(e)?(l=Yl(e,l),t.tag=1,t=dh(null,t,e,l,n)):(t.tag=0,t=Jc(null,t,e,l,n));else{if(e!=null){var a=e.$$typeof;if(a===T){t.tag=11,t=ah(null,t,e,l,n);break e}else if(a===ie){t.tag=14,t=sh(null,t,e,l,n);break e}else if(a===ne){t.tag=10,t.type=e,t=bh(null,t,n);break e}}throw t=re(e)||e,Error(o(306,t,""))}}return t;case 0:return Jc(e,t,t.type,t.pendingProps,n);case 1:return l=t.type,a=Yl(l,t.pendingProps),dh(e,t,l,a,n);case 3:e:{if(G(t,t.stateNode.containerInfo),e===null)throw Error(o(387));l=t.pendingProps;var s=t.memoizedState;a=s.element,xc(e,t),ps(t,l,null,n);var c=t.memoizedState;if(l=c.cache,ll(t,it,l),l!==s.cache&&pc(t,[it],n,!0),ms(),l=c.element,s.isDehydrated)if(s={element:l,isDehydrated:!1,cache:c.cache},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){t=fh(e,t,l,n);break e}else if(l!==a){a=tn(Error(o(424)),t),cs(a),t=fh(e,t,l,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ie=un(e.firstChild),mt=t,Te=!0,tl=null,an=!0,n=uf(t,null,l,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Ol(),l===a){t=Gn(e,t,n);break e}dt(e,t,l,n)}t=t.child}return t;case 26:return ja(e,t),e===null?(n=$0(t.type,null,t.pendingProps,null))?t.memoizedState=n:Te||(t.stateNode=x0(t.type,t.pendingProps,_t.current,t)):t.memoizedState=$0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ft(t),e===null&&Te&&(l=t.stateNode=U0(t.type,t.pendingProps,_t.current),mt=t,an=!0,a=Ie,vl(t.type)?(Fr=a,Ie=un(l.firstChild)):Ie=a),dt(e,t,t.pendingProps.children,n),ja(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Te&&((a=l=Ie)&&(l=xy(l,t.type,t.pendingProps,an),l!==null?(t.stateNode=l,mt=t,Ie=un(l.firstChild),an=!1,a=!0):a=!1),a||nl(t)),Ft(t),a=t.type,s=t.pendingProps,c=e!==null?e.memoizedProps:null,l=s.children,$r(a,s)?l=null:c!==null&&$r(a,c)&&(t.flags|=32),t.memoizedState!==null&&(a=Mc(e,t,bb,null,null,n),$a._currentValue=a),ja(e,t),dt(e,t,l,n),t.child;case 6:return e===null&&Te&&((e=n=Ie)&&(n=Ny(n,t.pendingProps,an),n!==null?(t.stateNode=n,mt=t,Ie=null,e=!0):e=!1),e||nl(t)),null;case 13:return hh(e,t,n);case 4:return G(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=Vl(t,null,l,n):dt(e,t,l,n),t.child;case 11:return ah(e,t,t.type,t.pendingProps,n);case 7:return l=t.pendingProps,ja(e,t),dt(e,t,l,n),t.child;case 8:return dt(e,t,t.pendingProps.children,n),t.child;case 12:return dt(e,t,t.pendingProps.children,n),t.child;case 10:return bh(e,t,n);case 9:return a=t.type._context,l=t.pendingProps.children,Dl(t),a=vt(a),l=l(a),t.flags|=1,dt(e,t,l,n),t.child;case 14:return sh(e,t,t.type,t.pendingProps,n);case 15:return uh(e,t,t.type,t.pendingProps,n);case 19:return er(e,t,n);case 31:return _b(e,t,n);case 22:return ih(e,t,n,t.pendingProps);case 24:return Dl(t),l=vt(it),e===null?(a=vc(),a===null&&(a=Ke,s=bc(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=n),a=s),t.memoizedState={parent:l,cache:a},Sc(t),ll(t,it,a)):((e.lanes&n)!==0&&(xc(e,t),ps(t,null,null,n),ms()),a=e.memoizedState,s=t.memoizedState,a.parent!==l?(a={parent:l,cache:l},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ll(t,it,l)):(l=s.cache,ll(t,it,l),l!==a.cache&&pc(t,[it],n,!0))),dt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:Te&&yu(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:ja(e,t),dt(e,t,l.children,n),t.child;case 29:throw t.pendingProps}throw Error(o(156,t.tag))}function Xn(e){e.flags|=4}function nr(e,t,n,l,a){var s;if((s=(e.mode&32)!==0)&&(s=n===null?Q0(t,l):Q0(t,l)&&(l.src!==n.src||l.srcSet!==n.srcSet)),s){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(Ph())e.flags|=8192;else throw Ll=ju,gc}else e.flags&=-16777217}function vh(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Z0(t))if(Ph())e.flags|=8192;else throw Ll=ju,gc}function Yu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Xo():536870912,e.lanes|=t,Ma|=t)}function xs(e,t){if(!Te)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Fe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,l=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags&1206910976,l|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags,l|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=l,e.childLanes=n,t}function Ab(e,t,n){var l=t.pendingProps;switch(dc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Fe(t),null;case 1:return Fe(t),null;case 3:return n=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Vn(it),Xe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ya(t)?Xn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,hc())),Fe(t),null;case 26:var a=t.type,s=t.memoizedState;return e===null?(Xn(t),s!==null?(Fe(t),vh(t,s)):(Fe(t),nr(t,a,null,l,n))):s?s!==e.memoizedState?(Xn(t),Fe(t),vh(t,s)):(Fe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&Xn(t),Fe(t),nr(t,a,e,l,n)),null;case 27:if(Et(t),n=_t.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Xn(t);else{if(!l){if(t.stateNode===null)throw Error(o(166));return Fe(t),t.subtreeFlags&=-33554433,null}e=et.current,ya(t)?Kd(t):(e=U0(a,l,n),t.stateNode=e,Xn(t))}return Fe(t),t.subtreeFlags&=-33554433,null;case 5:if(Et(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Xn(t);else{if(!l){if(t.stateNode===null)throw Error(o(166));return Fe(t),t.subtreeFlags&=-33554433,null}if(s=et.current,ya(t))Kd(t);else{var c=Bs(_t.current);switch(s){case 1:s=c.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:s=c.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":s=c.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":s=c.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":s=c.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof l.is=="string"?c.createElement("select",{is:l.is}):c.createElement("select"),l.multiple?s.multiple=!0:l.size&&(s.size=l.size);break;default:s=typeof l.is=="string"?c.createElement(a,{is:l.is}):c.createElement(a)}}s[yt]=t,s[kt]=l;e:for(c=t.child;c!==null;){if(c.tag===5||c.tag===6)s.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===t)break e;for(;c.sibling===null;){if(c.return===null||c.return===t)break e;c=c.return}c.sibling.return=c.return,c=c.sibling}t.stateNode=s;e:switch(Nt(s,a,l),a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&Xn(t)}}return Fe(t),t.subtreeFlags&=-33554433,nr(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&Xn(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(o(166));if(e=_t.current,ya(t)){if(e=t.stateNode,n=t.memoizedProps,l=null,a=mt,a!==null)switch(a.tag){case 27:case 5:l=a.memoizedProps}e[yt]=t,e=!!(e.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||y0(e.nodeValue,n)),e||nl(t,!0)}else e=Bs(e).createTextNode(l),e[yt]=t,t.stateNode=e}return Fe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(l=ya(t),n!==null){if(e===null){if(!l)throw Error(o(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(557));e[yt]=t}else Ol(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Fe(t),e=!1}else n=hc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Gt(t),t):(Gt(t),null);if((t.flags&128)!==0)throw Error(o(558))}return Fe(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ya(t),l!==null&&l.dehydrated!==null){if(e===null){if(!a)throw Error(o(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(o(317));a[yt]=t}else Ol(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Fe(t),a=!1}else a=hc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Gt(t),t):(Gt(t),null)}return Gt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=l!==null,e=e!==null&&e.memoizedState!==null,n&&(l=t.child,a=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(a=l.alternate.memoizedState.cachePool.pool),s=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(s=l.memoizedState.cachePool.pool),s!==a&&(l.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Yu(t,t.updateQueue),Fe(t),null);case 4:return Xe(),e===null&&Hr(t.stateNode.containerInfo),t.flags|=67108864,Fe(t),null;case 10:return Vn(t.type),Fe(t),null;case 19:if(Cc(t),l=t.memoizedState,l===null)return Fe(t),null;if(a=(t.flags&128)!==0,s=l.rendering,s===null)if(a)xs(l,!1);else{if(at!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=Au(e),s!==null){for(t.flags|=128,xs(l,!1),e=s.updateQueue,t.updateQueue=e,Yu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Gd(n,e),n=n.sibling;return bs(t,St.current&1|2),Te&&qn(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&qt()>ti&&(t.flags|=128,a=!0,xs(l,!1),t.lanes=4194304)}else{if(!a)if(e=Au(s),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Yu(t,e),xs(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!s.alternate&&!Te)return Fe(t),null}else 2*qt()-l.renderingStartTime>ti&&n!==536870912&&(t.flags|=128,a=!0,xs(l,!1),t.lanes=4194304);l.isBackwards?(s.sibling=t.child,t.child=s):(e=l.last,e!==null?e.sibling=s:t.child=s,l.last=s)}if(l.tail!==null){e=l.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=qt(),e.sibling=null,s=St.current,s=a?s&1|2:s&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!n||Te?bs(t,s):(n=s,ve(gt,t),ve(St,n),jt===null&&(jt=t)),Te&&qn(t,l.treeForkCount),e}return Fe(t),null;case 22:case 23:return Gt(t),_c(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(n&536870912)!==0&&(t.flags&128)===0&&(Fe(t),t.subtreeFlags&6&&(t.flags|=8192)):Fe(t),n=t.updateQueue,n!==null&&Yu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==n&&(t.flags|=2048),e!==null&&Me(Ul),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Vn(it),Fe(t),null;case 25:return null;case 30:return t.flags|=33554432,Fe(t),null}throw Error(o(156,t.tag))}function Mb(e,t){switch(dc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Vn(it),Xe(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Et(t),null;case 31:if(t.memoizedState!==null){if(Gt(t),t.alternate===null)throw Error(o(340));Ol()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Gt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(o(340));Ol()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Cc(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Xe(),null;case 10:return Vn(t.type),null;case 22:case 23:return Gt(t),_c(),e!==null&&Me(Ul),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Vn(it),null;case 25:return null;default:return null}}function gh(e,t){switch(dc(t),t.tag){case 3:Vn(it),Xe();break;case 26:case 27:case 5:Et(t);break;case 4:Xe();break;case 31:t.memoizedState!==null&&Gt(t);break;case 13:Gt(t);break;case 19:Cc(t);break;case 10:Vn(t.type);break;case 22:case 23:Gt(t),_c(),e!==null&&Me(Ul);break;case 24:Vn(it)}}function Ns(e,t){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var a=l.next;n=a;do{if((n.tag&e)===e){l=void 0;var s=n.create,c=n.inst;l=s(),c.destroy=l}n=n.next}while(n!==a)}}catch(r){Ve(t,t.return,r)}}function dl(e,t,n){try{var l=t.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var s=a.next;l=s;do{if((l.tag&e)===e){var c=l.inst,r=c.destroy;if(r!==void 0){c.destroy=void 0,a=t;var m=n,N=r;try{N()}catch(_){Ve(a,m,_)}}}l=l.next}while(l!==s)}}catch(_){Ve(t,t.return,_)}}function Sh(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{rf(t,n)}catch(l){Ve(e,e.return,l)}}}function xh(e,t,n){n.props=Yl(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(l){Ve(e,t,l)}}function wn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var a=e.stateNode,s=Dn(e.memoizedProps,a);(a.ref===null||a.ref.name!==s)&&(a.ref=A0(s)),l=a.ref;break;case 7:if(e.stateNode===null){var c=new Kt(e);b(e.child,!1,gy,c,void 0,void 0),e.stateNode=c}l=e.stateNode;break;default:l=e.stateNode}typeof n=="function"?e.refCleanup=n(l):n.current=l}}catch(r){Ve(e,t,r)}}function xt(e,t){var n=e.ref,l=e.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(a){Ve(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){Ve(e,t,a)}else n.current=null}function Gu(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)R0(e.stateNode,t[n])}function Nh(e){for(var t=e.return;t!==null&&(ar(t)&&R0(e.stateNode,t.stateNode),!lr(t));)t=t.return}function ws(e){for(var t=e.return;t!==null&&(ar(t)&&Sy(e.stateNode,t.stateNode),!lr(t));)t=t.return}function lr(e){return e.tag===5||e.tag===3||e.tag===27}function ar(e){return e&&e.tag===7&&e.stateNode!==null}function sr(e){var t=e.type,n=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break e;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(a){Ve(e,e.return,a)}}function ur(e,t,n){try{var l=e.stateNode;ty(l,e.type,n,t),l[kt]=t}catch(a){Ve(e,e.return,a)}}function wh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&vl(e.type)||e.tag===4}function ir(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||wh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&vl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function cr(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Sn)),Gu(e,l),He=!0;else if(a!==4&&(a===27&&(Gu(e,l),l=null,vl(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(cr(e,t,n,l),e=e.sibling;e!==null;)cr(e,t,n,l),e=e.sibling}function Xu(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),Gu(e,l),He=!0;else if(a!==4&&(a===27&&(Gu(e,l),l=null,vl(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Xu(e,t,n,l),e=e.sibling;e!==null;)Xu(e,t,n,l),e=e.sibling}function jh(e){var t=e.stateNode,n=e.memoizedProps;try{for(var l=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);Nt(t,l,n),t[yt]=e,t[kt]=n}catch(s){Ve(e,e.return,s)}}var Qu=!1,Xt=null;function _h(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Qu=!0)}var jn=null;function Eh(){var e=jn;return jn=null,e}var Ot=0;function _a(e,t,n,l,a){return Ot=0,Ch(e.child,t,n,l,a)}function Ch(e,t,n,l,a){for(var s=!1;e!==null;){if(e.tag===5){var c=e.stateNode;if(l!==null){var r=Xr(c);l.push(r),r.view&&(s=!0)}else s||Xr(c).view&&(s=!0);Qu=!0,E0(c,Ot===0?t:t+"_"+Ot,n),Ot++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||Ch(e.child,t,n,l,a)&&(s=!0));e=e.sibling}return s}function _n(e,t){for(;e!==null;)e.tag===5?C0(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||_n(e.child,t)),e=e.sibling}function Zu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(o(544));var n=t.name;t=Hn(t.default,t.share),t!=="none"&&(_a(e,n,t,null,!1)||_n(e.child,!1))}e=e.sibling}}function rr(e,t){if(e.tag===30){var n=e.stateNode,l=e.memoizedProps,a=Dn(l,n),s=Hn(l.default,n.paired?l.share:l.enter);s!=="none"?_a(e,a,s,null,!1)?(Zu(e),n.paired||t||Oa(e,l.onEnter)):_n(e.child,!1):Zu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)rr(e,t),e=e.sibling;else Zu(e)}function or(e){if(Xt!==null&&Xt.size!==0){var t=Xt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,l=n.name;if(l!=null&&l!=="auto"){var a=t.get(l);if(a!==void 0){var s=Hn(n.default,n.share);if(s!=="none"&&(_a(e,l,s,null,!1)?(s=e.stateNode,a.paired=s,s.paired=a,Oa(e,n.onShare)):_n(e.child,!1)),t.delete(l),t.size===0)break}}}or(e)}e=e.sibling}}}function dr(e){if(e.tag===30){var t=e.memoizedProps,n=Dn(t,e.stateNode),l=Xt!==null?Xt.get(n):void 0,a=Hn(t.default,l!==void 0?t.share:t.exit);a!=="none"&&(_a(e,n,a,null,!1)?l!==void 0?(a=e.stateNode,l.paired=a,a.paired=l,Xt.delete(n),Oa(e,t.onShare)):Oa(e,t.onExit):_n(e.child,!1)),Xt!==null&&or(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)dr(e),e=e.sibling;else Xt!==null&&or(e)}function Ah(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Dn(t,e.stateNode);t=Hn(t.default,t.update),e.flags&=-5,t!=="none"&&_a(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Ah(e);e=e.sibling}}function fr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,_n(e.child,!1))}fr(e)}e=e.sibling}}function Ju(e){if(e.tag===30)e.stateNode.paired=null,_n(e.child,!1),fr(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ju(e),e=e.sibling;else fr(e)}function Mh(e){for(e=e.child;e!==null;)e.tag===30?_n(e.child,!1):(e.subtreeFlags&33554432)!==0&&Mh(e),e=e.sibling}function hr(e,t,n,l,a,s,c){for(var r=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(s!==null&&Ot<s.length){var N=s[Ot],_=Xr(m);(N.view||_.view)&&(r=!0);var D;if(D=(e.flags&4)===0)if(_.clip)D=!0;else{D=N.rect;var v=_.rect;D=D.y!==v.y||D.x!==v.x||D.height!==v.height||D.width!==v.width}D&&(e.flags|=4),_.abs?_=!N.abs:(N=N.rect,_=_.rect,_=N.height!==_.height||N.width!==_.width),_&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&E0(m,Ot===0?n:n+"_"+Ot,a),r&&(e.flags&4)!==0||(jn===null&&(jn=[]),jn.push(m,Ot===0?l:l+"_"+Ot,t.memoizedProps)),Ot++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c?e.flags|=t.flags&32:hr(e,t.child,n,l,a,s,c)&&(r=!0));t=t.sibling}return r}function Th(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,l=e.stateNode,a=Dn(n,l),s=Hn(n.default,n.update),c;c=e.memoizedState,e.memoizedState=null,l=e;var r=e.child;Ot=0,a=hr(l,r,a,a,s,c,!1),(e.flags&4)!==0&&a&&Oa(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Th(e);e=e.sibling}}var pt=!1,qe=!1,En=!1,mr=!1,kh=typeof WeakSet=="function"?WeakSet:Set,bt=null,Cn=!1,js=!1,Ku=!1,pr=!1;function Tb(e,t,n){if(e=e.containerInfo,Lr=Ya,e=Rd(e),tc(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var s=a.anchorOffset,c=a.focusNode;a=a.focusOffset;try{l.nodeType,c.nodeType}catch{l=null;break e}var r=0,m=-1,N=-1,_=0,D=0,v=e,j=null;t:for(;;){for(var J;v!==l||s!==0&&v.nodeType!==3||(m=r+s),v!==c||a!==0&&v.nodeType!==3||(N=r+a),v.nodeType===3&&(r+=v.nodeValue.length),(J=v.firstChild)!==null;)j=v,v=J;for(;;){if(v===e)break t;if(j===l&&++_===s&&(m=r),j===c&&++D===a&&(N=r),(J=v.nextSibling)!==null)break;v=j,j=v.parentNode}v=J}l=m===-1||N===-1?null:{start:m,end:N}}else l=null}l=l||{start:0,end:0}}else l=null;for(Vr={focusedElem:e,selectionRange:l},Ya=!1,n=(n&335544064)===n,bt=t,t=n?9270:1024;bt!==null;){if(e=bt,n&&(l=e.deletions,l!==null))for(s=0;s<l.length;s++)n&&dr(l[s]);if(e.alternate===null&&(e.flags&2)!==0)n&&_h(e),Iu(n);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&n&&dr(l),Iu(n);continue}else if(l!==null&&l.memoizedState!==null){n&&_h(e),Iu(n);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,bt=l):(n&&Ah(e),Iu(n))}}Xt=null}function Iu(e){for(;bt!==null;){var t=bt,n=e,l=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&l!==null){n=void 0,a=l.memoizedProps,l=l.memoizedState;var s=t.stateNode;try{var c=Yl(t.type,a);n=s.getSnapshotBeforeUpdate(c,l),s.__reactInternalSnapshotBeforeUpdate=n}catch(r){Ve(t,t.return,r)}}break;case 3:if((a&1024)!==0){if(l=t.stateNode.containerInfo,n=l.nodeType,n===9)Jr(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Jr(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&l!==null&&(n=Dn(l.memoizedProps,l.stateNode),a=t.memoizedProps,a=Hn(a.default,a.update),a!=="none"&&_a(l,n,a,l.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(o(163))}if(l=t.sibling,l!==null){l.return=t.return,bt=l;break}bt=t.return}}function Bh(e,t,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:An(e,n),l&4&&Ns(5,n);break;case 1:if(An(e,n),l&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(c){Ve(n,n.return,c)}else{var a=Yl(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(c){Ve(n,n.return,c)}}l&64&&Sh(n),l&512&&wn(n,n.return);break;case 3:if(An(e,n),l&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{rf(e,t)}catch(c){Ve(n,n.return,c)}}break;case 27:t===null&&l&4&&jh(n);case 26:case 5:An(e,n),t===null&&l&4&&sr(n),l&512&&wn(n,n.return);break;case 12:An(e,n);break;case 31:An(e,n),l&4&&Dh(e,n);break;case 13:An(e,n),l&4&&Hh(e,n),l&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=$b.bind(null,n),wy(e,n))));break;case 22:if(l=n.memoizedState!==null||pt,!l){var s=t!==null&&t.memoizedState!==null||qe;t=pt,a=qe,pt=l,(qe=s)&&!a?(l=2,(n.subtreeFlags&8772)!==0&&(l|=1),bn(e,n,l)):An(e,n),pt=t,qe=a}break;case 30:An(e,n),l&512&&wn(n,n.return);break;case 7:l&512&&wn(n,n.return);default:An(e,n)}}function br(e,t){for(e=e.child;e!==null;)Oh(e,t),e=e.sibling}function Oh(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var l=n.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var a=e.stateNode,s=e.memoizedProps.style,c=s!=null&&s.hasOwnProperty("display")?s.display:null;a.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(m){Ve(e,e.return,m)}yr(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,He=!0}catch(m){Ve(e,e.return,m)}break;case 18:try{var r=e.stateNode;t?_0(r,!0):_0(e.stateNode,!1)}catch(m){Ve(e,e.return,m)}break;case 22:case 23:e.memoizedState===null&&br(e,t);break;default:br(e,t)}}function yr(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,l=t;switch(n.tag){case 4:Oh(n,l);break e;case 22:n.memoizedState===null&&yr(n,l);break e;default:yr(n,l)}}e=e.sibling}}function Rh(e){var t=e.alternate;t!==null&&(e.alternate=null,Rh(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&tu(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var We=null,Rt=!1;function mn(e,t,n){for(n=n.child;n!==null;)zh(e,t,n),n=n.sibling}function zh(e,t,n){if(Lt&&typeof Lt.onCommitFiberUnmount=="function")try{Lt.onCommitFiberUnmount(Za,n)}catch{}switch(n.tag){case 26:qe||xt(n,t),mn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!qe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:qe||xt(n,t),ws(n);var l=We,a=Rt;vl(n.type)&&(We=n.stateNode,Rt=!1),mn(e,t,n),q0(n.stateNode,n.type,n.memoizedProps),We=l,Rt=a;break;case 5:qe||xt(n,t),ws(n);case 6:if(n.tag===6&&ws(n),l=We,a=Rt,We=null,mn(e,t,n),We=l,Rt=a,We!==null)if(Rt)try{(We.nodeType===9?We.body:We.nodeName==="HTML"?We.ownerDocument.body:We).removeChild(n.stateNode),He=!0}catch(s){Ve(n,t,s)}else try{We.removeChild(n.stateNode),He=!0}catch(s){Ve(n,t,s)}break;case 18:We!==null&&(Rt?(e=We,j0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Ga(e)):j0(We,n.stateNode));break;case 4:l=We,a=Rt,We=n.stateNode.containerInfo,Rt=!0,mn(e,t,n),We=l,Rt=a;break;case 0:case 11:case 14:case 15:dl(2,n,t),qe||dl(4,n,t),mn(e,t,n);break;case 1:qe||(xt(n,t),l=n.stateNode,typeof l.componentWillUnmount=="function"&&xh(n,t,l)),mn(e,t,n);break;case 21:mn(e,t,n);break;case 22:qe=(l=qe)||n.memoizedState!==null,mn(e,t,n),qe=l;break;case 30:xt(n,t),mn(e,t,n);break;case 7:qe||xt(n,t),mn(e,t,n);break;default:mn(e,t,n)}}function Dh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ga(e)}catch(n){Ve(t,t.return,n)}}}function Hh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ga(e)}catch(n){Ve(t,t.return,n)}}function kb(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new kh),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new kh),t;default:throw Error(o(435,e.tag))}}function Fu(e,t){var n=kb(e);t.forEach(function(l){if(!n.has(l)){n.add(l);var a=Yb.bind(null,e,l);l.then(a,a)}})}function Mt(e,t,n){var l=t.deletions;if(l!==null)for(var a=0;a<l.length;a++){var s=l[a],c=e,r=t,m=r;e:for(;m!==null;){switch(m.tag){case 27:if(vl(m.type)){We=m.stateNode,Rt=!1;break e}break;case 5:We=m.stateNode,Rt=!1;break e;case 3:case 4:We=m.stateNode.containerInfo,Rt=!0;break e}m=m.return}if(We===null)throw Error(o(160));zh(c,r,s),We=null,Rt=!1,c=s.alternate,c!==null&&(c.return=null),s.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Uh(t,e,n),t=t.sibling}var pn=null;function Uh(e,t,n){var l=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var s=0;s<l.length;s++){var c=l[s];c.ref.impl=c.nextImpl}Mt(t,e,n),Tt(e),a&4&&(dl(3,e,e.return),Ns(3,e),dl(5,e,e.return));break;case 1:Mt(t,e,n),Tt(e),a&512&&(qe||l===null||xt(l,l.return)),a&64&&pt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(s=pn,Mt(t,e,n),Tt(e),a&512&&(qe||l===null||xt(l,l.return)),a&4)if(a=l!==null?l.memoizedState:null,n=e.memoizedState,l===null)if(n===null)if(e.stateNode===null)if(pt)e.stateNode=x0(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=s.ownerDocument||s;t:switch(t){case"title":l=a.getElementsByTagName("title")[0],(!l||l[Ia]||l[yt]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(t),a.head.insertBefore(l,a.querySelector("head > title"))),Nt(l,t,n),l[yt]=e,ht(l),t=l;break e;case"link":if(s=X0("link","href",a).get(t+(n.href||""))){for(c=0;c<s.length;c++)if(l=s[c],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break t}}l=a.createElement(t),Nt(l,t,n),a.head.appendChild(l);break;case"meta":if(s=X0("meta","content",a).get(t+(n.content||""))){for(c=0;c<s.length;c++)if(l=s[c],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){s.splice(c,1);break t}}l=a.createElement(t),Nt(l,t,n),a.head.appendChild(l);break;default:throw Error(o(468,t))}l[yt]=e,ht(l),t=l}e.stateNode=t}else pt||to(s,e.type,e.stateNode);else e.stateNode=G0(s,n,e.memoizedProps);else a!==n?(a===null?(t=l.stateNode,t===null||qe||t.parentNode.removeChild(t)):a.count--,n===null?pt||to(s,e.type,e.stateNode):G0(s,n,e.memoizedProps)):n===null&&e.stateNode!==null&&ur(e,e.memoizedProps,l.memoizedProps);break;case 27:Mt(t,e,n),Tt(e),a&512&&(qe||l===null||xt(l,l.return)),l!==null&&a&4&&ur(e,e.memoizedProps,l.memoizedProps);break;case 5:if(s=En,En=!1,Mt(t,e,n),En=s,Tt(e),a&512&&(qe||l===null||xt(l,l.return)),e.flags&32){t=e.stateNode;try{ia(t,""),He=!0}catch(_){Ve(e,e.return,_)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,ur(e,t,l!==null?l.memoizedProps:t)),a&1024&&(mr=!0);break;case 6:if(Mt(t,e,n),Tt(e),a&4){if(e.stateNode===null)throw Error(o(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,He=!0}catch(_){Ve(e,e.return,_)}}break;case 3:if(He=!1,fi=null,s=pn,pn=Os(t.containerInfo),Mt(t,e,n),pn=s,Tt(e),a&4&&l!==null&&l.memoizedState.isDehydrated)try{Ga(t.containerInfo)}catch(_){Ve(e,e.return,_)}mr&&(mr=!1,qh(e)),He=!1;break;case 4:a=En,En=pt,l=ad(),s=pn,pn=Os(e.stateNode.containerInfo),Mt(t,e,n),Tt(e),pn=s,He&&js&&(Ku=!0),He=l,En=a;break;case 12:Mt(t,e,n),Tt(e);break;case 31:Mt(t,e,n),Tt(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Fu(e,t)));break;case 13:Mt(t,e,n),Tt(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(ei=qt()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Fu(e,t)));break;case 22:s=e.memoizedState!==null,c=l!==null&&l.memoizedState!==null;var r=pt,m=qe,N=En;pt=r||s,En=N||s,qe=m||c,Mt(t,e,n),qe=m,En=N,pt=r,Tt(e),a&8192&&(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,!s||l===null||c||pt||qe||(t=c||qe,n=pt,l=qe,pt=s||pt,qe=t,fl(e,2),pt=n,qe=l),!s&&En||br(e,s)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Fu(e,n))));break;case 19:Mt(t,e,n),Tt(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Fu(e,t)));break;case 30:a&512&&(qe||l===null||xt(l,l.return)),a=ad(),s=js,c=(n&335544064)===n,r=e.memoizedProps,js=c&&Hn(r.default,r.update)!=="none",Mt(t,e,n),Tt(e),c&&l!==null&&He&&(e.flags|=4),js=s,He=a;break;case 21:break;case 7:a&512&&(qe||l===null||xt(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:Mt(t,e,n),Tt(e)}}function Tt(e){var t=e.flags;if(t&2){try{for(var n,l=e.return;l!==null;){if(wh(l)){n=l;break}l=l.return}l=null;for(var a=e.return;a!==null;){if(ar(a)){var s=a.stateNode;l===null?l=[s]:l.push(s)}if(lr(a))break;a=a.return}var c=l;if(n==null)throw Error(o(160));switch(n.tag){case 27:var r=n.stateNode,m=ir(e);Xu(e,m,r,c);break;case 5:var N=n.stateNode;n.flags&32&&(ia(N,""),n.flags&=-33);var _=ir(e);Xu(e,_,N,c);break;case 3:case 4:var D=n.stateNode.containerInfo,v=ir(e);cr(e,v,D,c);break;default:throw Error(o(161))}}catch(j){Ve(e,e.return,j)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function qh(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;qh(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ya=!0,t.reset(),Ya=!1),e=e.sibling}}function Ea(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Lh(t,e),t=t.sibling;else Th(t)}function Lh(e,t){var n=e.alternate;if(n===null)rr(e,!1);else switch(e.tag){case 3:if(pr=Cn=!1,Eh(),Ea(t,e),!Cn&&!Ku){if(e=jn,e!==null)for(var l=0;l<e.length;l+=3){n=e[l];var a=e[l+1];C0(n,e[l+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),pr=!0}jn=null;break;case 5:Ea(t,e);break;case 4:l=Cn,Cn=!1,Ea(t,e),Cn&&(Ku=!0),Cn=l;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?rr(e,!1):Ea(t,e));break;case 30:l=Cn,a=Eh(),Cn=!1,Ea(t,e),Cn&&(e.flags|=4);var s=e.memoizedProps,c=e.stateNode;t=Dn(s,c),c=Dn(n.memoizedProps,c);var r=Hn(s.default,s.update);r==="none"?t=!1:(s=n.memoizedState,n.memoizedState=null,n=e.child,Ot=0,t=hr(e,n,t,c,r,s,!0),Ot!==(s===null?0:s.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Oa(e,e.memoizedProps.onUpdate),jn=a):a!==null&&(a.push.apply(a,jn),jn=a),Cn=(e.flags&32)!==0?!0:l;break;default:Ea(t,e)}}function An(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Bh(e,t.alternate,t),t=t.sibling}function fl(e,t){for(e=e.child;e!==null;){var n=e,l=t;switch(n.tag){case 0:case 11:case 14:case 15:dl(4,n,n.return),fl(n,l);break;case 1:xt(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&xh(n,n.return,a),fl(n,l);break;case 27:(l&2)!==0&&q0(n.stateNode,n.type,n.memoizedProps);case 5:xt(n,n.return),n.tag!==5&&n.tag!==27||ws(n),fl(n,l);break;case 6:ws(n);break;case 26:xt(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||qe||a.parentNode.removeChild(a),fl(n,l);break;case 22:n.memoizedState===null&&fl(n,l);break;case 30:xt(n,n.return),fl(n,l);break;case 7:xt(n,n.return);default:fl(n,l)}e=e.sibling}}function bn(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var l=t.alternate,a=e,s=t,c=s.flags,r=(n&1)!==0;switch(s.tag){case 0:case 11:case 15:bn(a,s,n),Ns(4,s);break;case 1:if(bn(a,s,n),l=s,a=l.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(_){Ve(l,l.return,_)}if(l=s,a=l.updateQueue,a!==null){var m=l.stateNode;try{var N=a.shared.hiddenCallbacks;if(N!==null)for(a.shared.hiddenCallbacks=null,a=0;a<N.length;a++)cf(N[a],m)}catch(_){Ve(l,l.return,_)}}r&&c&64&&Sh(s),wn(s,s.return);break;case 27:(n&2)!==0&&jh(s);case 5:s.tag!==5&&s.tag!==27||Nh(s),bn(a,s,n),r&&l===null&&c&4&&sr(s),wn(s,s.return);break;case 6:Nh(s);break;case 26:m=s.stateNode,s.memoizedState!==null||m===null||pt||to(Os(m.ownerDocument),s.type,m),bn(a,s,n),r&&l===null&&c&4&&sr(s),wn(s,s.return);break;case 12:bn(a,s,n);break;case 31:bn(a,s,n),r&&c&4&&Dh(a,s);break;case 13:bn(a,s,n),r&&c&4&&Hh(a,s);break;case 22:s.memoizedState===null&&bn(a,s,n),wn(s,s.return);break;case 30:bn(a,s,n),wn(s,s.return);break;case 7:wn(s,s.return);default:bn(a,s,n)}t=t.sibling}}function vr(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&rs(n))}function gr(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&rs(e))}function sn(e,t,n,l){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)Vh(e,t,n,l),t=t.sibling;else a&&Mh(t)}function Vh(e,t,n,l){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Ju(t);var s=t.flags;switch(t.tag){case 0:case 11:case 15:sn(e,t,n,l),s&2048&&Ns(9,t);break;case 1:sn(e,t,n,l);break;case 3:sn(e,t,n,l),a&&pr&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),s&2048&&(s=null,t.alternate!==null&&(s=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==s&&(t.refCount++,s!=null&&rs(s)));break;case 12:if(s&2048){sn(e,t,n,l),s=t.stateNode;try{var c=t.memoizedProps,r=c.id,m=c.onPostCommit;typeof m=="function"&&m(r,t.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(N){Ve(t,t.return,N)}}else sn(e,t,n,l);break;case 31:sn(e,t,n,l);break;case 13:sn(e,t,n,l);break;case 23:break;case 22:c=t.stateNode,r=t.alternate,t.memoizedState!==null?(a&&r!==null&&r.memoizedState===null&&Ju(r),c._visibility&2?sn(e,t,n,l):_s(e,t)):(a&&r!==null&&r.memoizedState!==null&&Ju(t),c._visibility&2?sn(e,t,n,l):(c._visibility|=2,Ca(e,t,n,l,(t.subtreeFlags&10256)!==0||!1))),s&2048&&vr(r,t);break;case 24:sn(e,t,n,l),s&2048&&gr(t.alternate,t);break;case 30:a&&(s=t.alternate,s!==null&&(_n(s.child,!0),_n(t.child,!0))),sn(e,t,n,l);break;default:sn(e,t,n,l)}}function Ca(e,t,n,l,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var s=e,c=t,r=n,m=l,N=c.flags;switch(c.tag){case 0:case 11:case 15:Ca(s,c,r,m,a),Ns(8,c);break;case 23:break;case 22:var _=c.stateNode;c.memoizedState!==null?_._visibility&2?Ca(s,c,r,m,a):_s(s,c):(_._visibility|=2,Ca(s,c,r,m,a)),a&&N&2048&&vr(c.alternate,c);break;case 24:Ca(s,c,r,m,a),a&&N&2048&&gr(c.alternate,c);break;default:Ca(s,c,r,m,a)}t=t.sibling}}function _s(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,l=t,a=l.flags;switch(l.tag){case 22:_s(n,l),a&2048&&vr(l.alternate,l);break;case 24:_s(n,l),a&2048&&gr(l.alternate,l);break;default:_s(n,l)}t=t.sibling}}var Gl=8192;function Xl(e,t,n){if(e.subtreeFlags&Gl)for(e=e.child;e!==null;)$h(e,t,n),e=e.sibling}function $h(e,t,n){switch(e.tag){case 26:Xl(e,t,n),e.flags&Gl&&(e.memoizedState!==null?Hy(n,pn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&K0(n,e)));break;case 5:Xl(e,t,n),e.flags&Gl&&(e=e.stateNode,(t&335544128)===t&&K0(n,e));break;case 3:case 4:var l=pn;pn=Os(e.stateNode.containerInfo),Xl(e,t,n),pn=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Gl,Gl=16777216,Xl(e,t,n),Gl=l):Xl(e,t,n));break;case 30:if((e.flags&Gl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var a=e.stateNode;a.paired=null,Xt===null&&(Xt=new Map),Xt.set(l,a)}Xl(e,t,n);break;default:Xl(e,t,n)}}function Yh(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Es(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];bt=l,Xh(l,e)}Yh(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Gh(e),e=e.sibling}function Gh(e){switch(e.tag){case 0:case 11:case 15:Es(e),e.flags&2048&&dl(9,e,e.return);break;case 3:Es(e);break;case 12:Es(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Pu(e)):Es(e);break;default:Es(e)}}function Pu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];bt=l,Xh(l,e)}Yh(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:dl(8,t,t.return),Pu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Pu(t));break;default:Pu(t)}e=e.sibling}}function Xh(e,t){for(;bt!==null;){var n=bt;switch(n.tag){case 0:case 11:case 15:dl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:rs(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,bt=l;else e:for(n=e;bt!==null;){l=bt;var a=l.sibling,s=l.return;if(Rh(l),l===n){bt=null;break e}if(a!==null){a.return=s,bt=a;break e}bt=s}}}var Bb={getCacheForType:function(e){var t=vt(it),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return vt(it).controller.signal}},Ob=typeof WeakMap=="function"?WeakMap:Map,Ue=0,Ke=null,Be=null,Re=0,Le=0,Qt=null,hl=!1,Aa=!1,Sr=!1,Qn=0,at=0,ml=0,Ql=0,Wu=0,Zt=0,Ma=0,Cs=null,zt=null,xr=!1,ei=0,Qh=0,ti=1/0,ni=null,pl=null,nt=0,yn=null,Zl=null,Mn=0,Nr=0,wr=null,Zh=null,Ta=null,ka=null,Ba=null,As=0,li=null;function Jt(){return(Ue&2)!==0&&Re!==0?Re&-Re:F.T!==null?Or():Ko()}function Jh(){if(Zt===0)if((Re&536870912)===0||Te){var e=Fs;Fs<<=1,(Fs&3932160)===0&&(Fs=262144),Zt=e}else Zt=536870912;return e=gt.current,e!==null&&(e.flags|=32),Zt}function Oa(e,t){if(t!=null){var n=e.stateNode,l=n.ref;l===null&&(l=n.ref=A0(Dn(e.memoizedProps,n))),ka===null&&(ka=[]),ka.push(t.bind(null,l))}}function Dt(e,t,n){(e===Ke&&(Le===2||Le===9)||e.cancelPendingCommit!==null)&&(Ra(e,0),bl(e,Re,Zt,!1)),Ka(e,n),((Ue&2)===0||e!==Ke)&&(e===Ke&&((Ue&2)===0&&(Ql|=n),at===4&&bl(e,Re,Zt,!1)),Tn(e))}function Kh(e,t,n){if((Ue&6)!==0)throw Error(o(327));var l=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Ja(e,t),a=l?Db(e,t):_r(e,t,!0),s=l;do{if(a===0){Aa&&!l&&bl(e,t,0,!1);break}else{if(n=e.current.alternate,s&&!Rb(n)){a=_r(e,t,!1),s=!1;continue}if(a===2){if(s=t,e.errorRecoveryDisabledLanes&s)var c=0;else c=e.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){t=c;e:{var r=e;a=Cs;var m=r.current.memoizedState.isDehydrated;if(m&&(Ra(r,c).flags|=256),c=_r(r,c,!1),c!==2&&c!==6){if(Sr&&!m){r.errorRecoveryDisabledLanes|=s,Ql|=s,a=4;break e}s=zt,zt=a,s!==null&&(zt===null?zt=s:zt.push.apply(zt,s))}a=c}if(s=!1,a!==2)continue}}if(a===1){Ra(e,0),bl(e,t,0,!0);break}e:{switch(l=e,s=a,s){case 0:case 1:throw Error(o(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:bl(l,t,Zt,!hl);break e;case 2:zt=null;break;case 3:case 5:break;default:throw Error(o(329))}if((t&62914560)===t&&(a=ei+300-qt(),10<a)){if(bl(l,t,Zt,!hl),Ws(l,0,!0)!==0)break e;Mn=t,l.timeoutHandle=Gr(Ih.bind(null,l,n,zt,ni,xr,t,Zt,Ql,Ma,hl,s,"Throttled",-0,0),a);break e}Ih(l,n,zt,ni,xr,t,Zt,Ql,Ma,hl,s,null,-0,0)}}break}while(!0);Tn(e)}function Ih(e,t,n,l,a,s,c,r,m,N,_,D,v,j){e.timeoutHandle=-1;var J=t.subtreeFlags,ae=(s&335544064)===s;if(D=null,(ae||J&8192||(J&16785408)===16785408)&&(D={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Sn},Xt=null,$h(t,s,D),ae&&(J=D,ae=e.containerInfo,ae=(ae.nodeType===9?ae:ae.ownerDocument).__reactViewTransition,ae!=null&&(J.count++,J.waitingForViewTransition=!0,J=Ds.bind(J),ae.finished.then(J,J))),J=(s&62914560)===s?ei-qt():(s&4194048)===s?Qh-qt():0,J=Uy(D,J),J!==null)){Mn=s,e.cancelPendingCommit=J(a0.bind(null,e,t,s,n,l,a,c,r,m,N,_,D,null,v,j)),bl(e,s,c,!N);return}a0(e,t,s,n,l,a,c,r,m,N,_,D)}function Rb(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var a=n[l],s=a.getSnapshot;a=a.value;try{if(!Yt(s(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function bl(e,t,n,l){t=Go(e,t),t&=~Wu,t&=~Ql,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var a=t;0<a;){var s=31-Vt(a),c=1<<s;l[s]=-1,a&=~c}n!==0&&Qo(e,n,t)}function ai(){return(Ue&6)===0?(Ms(0),!1):!0}function jr(){if(Be!==null){if(Le===0)var e=Be.return;else e=Be,Ln=Rl=null,Bc(e),Sa=null,fs=0,e=Be;for(;e!==null;)gh(e.alternate,e),e=e.return;Be=null}}function Ra(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ay(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Mn=0,jr(),Ke=e,Be=n=Un(e.current,null),Re=t,Le=0,Qt=null,hl=!1,Aa=Ja(e,t),Sr=!1,Ma=Zt=Wu=Ql=ml=at=0,zt=Cs=null,xr=!1,Qn=Go(e,t),fu(),n}function Fh(e,t){_e=null,F.H=Hu,t===ga||t===wu?(t=lf(),Le=3):t===gc?(t=lf(),Le=4):Le=t===Zc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Qt=t,Be===null&&(at=1,Uu(e,tn(t,e.current)))}function Ph(){var e=gt.current;return e===null?!0:(Re&4194048)===Re?jt===null:(Re&62914560)===Re||(Re&536870912)!==0?e===jt:!1}function Wh(){var e=F.H;return F.H=Hu,e===null?Hu:e}function e0(){var e=F.A;return F.A=Bb,e}function si(){at=4,hl||(Re&4194048)!==Re&&gt.current!==null||(Aa=!0),(ml&134217727)===0&&(Ql&134217727)===0||Ke===null||bl(Ke,Re,Zt,!1)}function _r(e,t,n){var l=Ue;Ue|=2;var a=Wh(),s=e0();(Ke!==e||Re!==t)&&(ni=null,Ra(e,t)),t=!1;var c=at;e:do try{if(Le!==0&&Be!==null){var r=Be,m=Qt;switch(Le){case 8:jr(),c=6;break e;case 3:case 2:case 9:case 6:gt.current===null&&(t=!0);var N=Le;if(Le=0,Qt=null,za(e,r,m,N),n&&Aa){c=0;break e}break;default:N=Le,Le=0,Qt=null,za(e,r,m,N)}}zb(),c=at;break}catch(_){Fh(e,_)}while(!0);return t&&e.shellSuspendCounter++,Ln=Rl=null,Ue=l,F.H=a,F.A=s,Be===null&&(Ke=null,Re=0,fu()),c}function zb(){for(;Be!==null;)t0(Be)}function Db(e,t){var n=Ue;Ue|=2;var l=Wh(),a=e0();Ke!==e||Re!==t?(ni=null,ti=qt()+500,Ra(e,t)):Aa=Ja(e,t);e:do try{if(Le!==0&&Be!==null){t=Be;var s=Qt;t:switch(Le){case 1:Le=0,Qt=null,za(e,t,s,1);break;case 2:case 9:if(tf(s)){Le=0,Qt=null,n0(t);break}t=function(){Le!==2&&Le!==9||Ke!==e||(Le=7),Tn(e)},s.then(t,t);break e;case 3:Le=7;break e;case 4:Le=5;break e;case 7:tf(s)?(Le=0,Qt=null,n0(t)):(Le=0,Qt=null,za(e,t,s,7));break;case 5:var c=null;switch(Be.tag){case 26:c=Be.memoizedState;case 5:case 27:var r=Be;if(c?Z0(c):r.stateNode.complete){Le=0,Qt=null;var m=r.sibling;if(m!==null)Be=m;else{var N=r.return;N!==null?(Be=N,ui(N)):Be=null}break t}}Le=0,Qt=null,za(e,t,s,5);break;case 6:Le=0,Qt=null,za(e,t,s,6);break;case 8:jr(),at=6;break e;default:throw Error(o(462))}}Hb();break}catch(_){Fh(e,_)}while(!0);return Ln=Rl=null,F.H=l,F.A=a,Ue=n,Be!==null?0:(Ke=null,Re=0,fu(),at)}function Hb(){for(;Be!==null&&!ep();)t0(Be)}function t0(e){var t=yh(e.alternate,e,Qn);e.memoizedProps=e.pendingProps,t===null?ui(e):Be=t}function n0(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=oh(n,t,t.pendingProps,t.type,void 0,Re);break;case 11:t=oh(n,t,t.pendingProps,t.type.render,t.ref,Re);break;case 5:Bc(t);var l=t;l===mt&&(Te?(vu(l),l.tag===5&&l.stateNode!=null&&(Ie=l.stateNode)):(vu(l),Te=!0));default:gh(n,t),t=Be=Gd(t,Qn),t=yh(n,t,Qn)}e.memoizedProps=e.pendingProps,t===null?ui(e):Be=t}function za(e,t,n,l){Ln=Rl=null,Bc(t),Sa=null,fs=0;var a=t.return;try{if(jb(e,a,t,n,Re)){at=1,Uu(e,tn(n,e.current)),Be=null;return}}catch(s){if(a!==null)throw Be=a,s;at=1,Uu(e,tn(n,e.current)),Be=null;return}t.flags&32768?(Te||l===1?e=!0:Aa||(Re&536870912)!==0?e=!1:(hl=e=!0,(l===2||l===9||l===3||l===6)&&(l=gt.current,l!==null&&l.tag===13&&(l.flags|=16384))),l0(t,e)):ui(t)}function ui(e){var t=e;do{if((t.flags&32768)!==0){l0(t,hl);return}e=t.return;var n=Ab(t.alternate,t,Qn);if(n!==null){Be=n;return}if(t=t.sibling,t!==null){Be=t;return}Be=t=e}while(t!==null);at===0&&(at=5)}function l0(e,t){do{var n=Mb(e.alternate,e);if(n!==null){n.flags&=32767,Be=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Be=e;return}Be=e=n}while(e!==null);at=6,Be=null}function a0(e,t,n,l,a,s,c,r,m,N,_,D){e.cancelPendingCommit=null;do ii();while(nt!==0);if((Ue&6)!==0)throw Error(o(327));if(t!==null){if(t===e.current)throw Error(o(177));e===Ke&&(Be=Ke=null,Re=0),Zl=t,yn=e,Mn=n,wr=a,Zh=l,Ub(e,t,n,c,r,m,D)}}function Ub(e,t,n,l,a,s,c){var r=t.lanes|t.childLanes;if(Nr=r,r|=uc,op(e,n,r,l,a,s),ka=null,(n&335544064)===n?(Ba=fb(e),l=10262):(Ba=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,Gb(Ks,function(){return Mr(),null})):(e.callbackNode=null,e.callbackPriority=0),Qu=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=F.T,F.T=null,a=ce.p,ce.p=2,s=Ue,Ue|=4;try{Tb(e,t,n)}finally{Ue=s,ce.p=a,F.T=l}}nt=1,Qu?Ta=oy(c,e.containerInfo,Ba,Er,Cr,Lb,Ar,Mr,qb):(Er(),Cr(),Ar())}function qb(e){if(nt!==0){var t=yn.onRecoverableError;t(e,{componentStack:null})}}function Lb(){nt===3&&(nt=0,Lh(Zl,yn),nt=4)}function Er(){if(nt===1){nt=0;var e=yn,t=Zl,n=Mn,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=F.T,F.T=null;var a=ce.p;ce.p=2;var s=Ue;Ue|=4;try{js=Ku=!1,Uh(t,e,n),n=Vr;var c=Rd(e.containerInfo),r=n.focusedElem,m=n.selectionRange;if(c!==r&&r&&r.ownerDocument&&Od(r.ownerDocument.documentElement,r)){if(m!==null&&tc(r)){var N=m.start,_=m.end;if(_===void 0&&(_=N),"selectionStart"in r)r.selectionStart=N,r.selectionEnd=Math.min(_,r.value.length);else{var D=r.ownerDocument||document,v=D&&D.defaultView||window;if(v.getSelection){var j=v.getSelection(),J=r.textContent.length,ae=Math.min(m.start,J),Ee=m.end===void 0?ae:Math.min(m.end,J);!j.extend&&ae>Ee&&(c=Ee,Ee=ae,ae=c);var x=Bd(r,ae),p=Bd(r,Ee);if(x&&p&&(j.rangeCount!==1||j.anchorNode!==x.node||j.anchorOffset!==x.offset||j.focusNode!==p.node||j.focusOffset!==p.offset)){var w=D.createRange();w.setStart(x.node,x.offset),j.removeAllRanges(),ae>Ee?(j.addRange(w),j.extend(p.node,p.offset)):(w.setEnd(p.node,p.offset),j.addRange(w))}}}}for(D=[],j=r;j=j.parentNode;)j.nodeType===1&&D.push({element:j,left:j.scrollLeft,top:j.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<D.length;r++){var z=D[r];z.element.scrollLeft=z.left,z.element.scrollTop=z.top}}Ya=!!Lr,Vr=Lr=null}finally{Ue=s,ce.p=a,F.T=l}}e.current=t,nt=2}}function Cr(){if(nt===2){nt=0;var e=yn,t=Zl,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=F.T,F.T=null;var l=ce.p;ce.p=2;var a=Ue;Ue|=4;try{Bh(e,t.alternate,t)}finally{Ue=a,ce.p=l,F.T=n}}nt=3}}function Ar(){if(nt===4||nt===3){nt=0;var e=Ta;Ta=null,tp();var t=yn,n=Zl,l=Mn,a=Zh,s=(l&335544064)===l?10262:10256;if((n.subtreeFlags&s)!==0||(n.flags&s)!==0?nt=5:(nt=0,Zl=yn=null,s0(t,t.pendingLanes)),s=t.pendingLanes,s===0&&(pl=null),Hi(l),n=n.stateNode,Lt&&typeof Lt.onCommitFiberRoot=="function")try{Lt.onCommitFiberRoot(Za,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=F.T,s=ce.p,ce.p=2,F.T=null;try{for(var c=t.onRecoverableError,r=0;r<a.length;r++){var m=a[r];c(m.value,{componentStack:m.stack})}}finally{F.T=n,ce.p=s}}if(a=ka,c=Ba,Ba=null,a!==null&&(ka=null,c===null&&(c=[]),e!==null))for(m=0;m<a.length;m++)n=(0,a[m])(c),n!==void 0&&e.finished.finally(n);(Mn&3)!==0&&ii(),Tn(t),s=t.pendingLanes,(l&261930)!==0&&(s&42)!==0?t===li?As++:(As=0,li=t):(As=0,li=null),Ms(0)}}function s0(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,rs(t)))}function ii(){return Ta!==null&&(Ta.skipTransition(),Ta=null),Er(),Cr(),Ar(),Mr()}function Mr(){if(nt!==5)return!1;var e=yn,t=Nr;Nr=0;var n=Hi(Mn),l=F.T,a=ce.p;try{ce.p=32>n?32:n,F.T=null,n=wr,wr=null;var s=yn,c=Mn;if(nt=0,Zl=yn=null,Mn=0,(Ue&6)!==0)throw Error(o(331));var r=Ue;if(Ue|=4,Gh(s.current),Vh(s,s.current,c,n),Ue=r,Ms(0,!1),Lt&&typeof Lt.onPostCommitFiberRoot=="function")try{Lt.onPostCommitFiberRoot(Za,s)}catch{}return!0}finally{ce.p=a,F.T=l,s0(e,t)}}function u0(e,t,n){t=tn(n,t),t=Qc(e.stateNode,t,2),e=il(e,t,2),e!==null&&(Ka(e,2),Tn(e))}function Ve(e,t,n){if(e.tag===3)u0(e,e,n);else for(;t!==null;){if(t.tag===3){u0(t,e,n);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(pl===null||!pl.has(l))){e=tn(n,e),n=nh(2),l=il(t,n,2),l!==null&&(lh(n,l,t,e),Ka(l,2),Tn(l));break}}t=t.return}}function Tr(e,t,n){var l=e.pingCache;if(l===null){l=e.pingCache=new Ob;var a=new Set;l.set(t,a)}else a=l.get(t),a===void 0&&(a=new Set,l.set(t,a));a.has(n)||(Sr=!0,a.add(n),e=Vb.bind(null,e,t,n),t.then(e,e))}function Vb(e,t,n){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ke===e&&(Re&n)===n&&((at===4||at===3&&(Re&62914560)===Re&&300>qt()-ei)&&(Ue&2)===0?Ra(e,0):Wu|=n,Ma===Re&&(Ma=0)),Tn(e)}function i0(e,t){t===0&&(t=Xo()),e=kl(e,t),e!==null&&(Ka(e,t),Tn(e))}function $b(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),i0(e,n)}function Yb(e,t){var n=0;switch(e.tag){case 31:case 13:var l=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(o(314))}l!==null&&l.delete(t),i0(e,n)}function Gb(e,t){return Pt(e,t)}var Da=null,Ha=null,kr=!1,ci=!1,Br=!1,yl=0;function Tn(e){e!==Ha&&e.next===null&&(Ha===null?Da=Ha=e:Ha=Ha.next=e),ci=!0,kr||(kr=!0,Qb())}function Ms(e,t){if(!Br&&ci){Br=!0;do for(var n=!1,l=Da;l!==null;){if(e!==0){var a=l.pendingLanes;if(a===0)var s=0;else{var c=l.suspendedLanes,r=l.pingedLanes;s=(1<<31-Vt(42|e)+1)-1,s&=a&~(c&~r),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,d0(l,s))}else s=Re,s=Ws(l,l===Ke?s:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(s&3)===0||Ja(l,s)||(n=!0,d0(l,s));l=l.next}while(n);Br=!1}}function Xb(){c0()}function c0(){ci=kr=!1;var e=0;yl!==0&&ly()&&(e=yl);for(var t=qt(),n=null,l=Da;l!==null;){var a=l.next,s=r0(l,t);s===0?(l.next=null,n===null?Da=a:n.next=a,a===null&&(Ha=n)):(n=l,(e!==0||(s&3)!==0)&&(ci=!0)),l=a}nt!==0&&nt!==5||Ms(e),yl!==0&&(yl=0)}function r0(e,t){for(var n=e.suspendedLanes,l=e.pingedLanes,a=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var c=31-Vt(s),r=1<<c,m=a[c];m===-1?((r&n)===0||(r&l)!==0)&&(a[c]=rp(r,t)):m<=t&&(e.expiredLanes|=r),s&=~r}if(t=Ke,n=Re,n=Ws(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,n===0||e===t&&(Le===2||Le===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Ri(l),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Ja(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(l!==null&&Ri(l),Hi(n)){case 2:case 8:n=$o;break;case 32:n=Ks;break;case 268435456:n=Yo;break;default:n=Ks}return l=o0.bind(null,e),n=Pt(n,l),e.callbackPriority=t,e.callbackNode=n,t}return l!==null&&l!==null&&Ri(l),e.callbackPriority=2,e.callbackNode=null,2}function o0(e,t){if(nt!==0&&nt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(ii()&&e.callbackNode!==n)return null;var l=Re;return l=Ws(e,e===Ke?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Kh(e,l,t),r0(e,qt()),e.callbackNode!=null&&e.callbackNode===n?o0.bind(null,e):null)}function d0(e,t){if(ii())return null;Kh(e,t,!0)}function Qb(){sy(function(){(Ue&6)!==0?Pt(Vo,Xb):c0()})}function Or(){if(yl===0){var e=Hl;e===0&&(e=Is,Is<<=1,(Is&261888)===0&&(Is=256)),yl=e}return yl}function f0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:au(e)}function Zb(e,t,n,l,a){if(t==="submit"&&n&&n.stateNode===a){var s=f0((a[kt]||null).action),c=l.submitter;c&&(t=(t=c[kt]||null)?f0(t.formAction):c.getAttribute("formAction"),t!==null&&(s=t,c=null));var r=new cu("action","action",null,l,a);e.push({event:r,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(yl!==0){var m=new FormData(a,c);Vc(n,{pending:!0,data:m,method:a.method,action:s},null,m)}}else typeof s=="function"&&(r.preventDefault(),m=new FormData(a,c),Vc(n,{pending:!0,data:m,method:a.method,action:s},s,m))},currentTarget:a}]})}}for(var Rr=0;Rr<sc.length;Rr++){var zr=sc[Rr],Jb=zr.toLowerCase(),Kb=zr[0].toUpperCase()+zr.slice(1);hn(Jb,"on"+Kb)}hn(Hd,"onAnimationEnd"),hn(Ud,"onAnimationIteration"),hn(qd,"onAnimationStart"),hn("dblclick","onDoubleClick"),hn("focusin","onFocus"),hn("focusout","onBlur"),hn(ab,"onTransitionRun"),hn(sb,"onTransitionStart"),hn(ub,"onTransitionCancel"),hn(Ld,"onTransitionEnd"),sa("onMouseEnter",["mouseout","mouseover"]),sa("onMouseLeave",["mouseout","mouseover"]),sa("onPointerEnter",["pointerout","pointerover"]),sa("onPointerLeave",["pointerout","pointerover"]),Al("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Al("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Al("onBeforeInput",["compositionend","keypress","textInput","paste"]),Al("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Al("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Al("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ts="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ib=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ts));function h0(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var l=e[n],a=l.event;l=l.listeners;e:{var s=void 0;if(t)for(var c=l.length-1;0<=c;c--){var r=l[c],m=r.instance,N=r.currentTarget;if(r=r.listener,m!==s&&a.isPropagationStopped())break e;s=r,a.currentTarget=N;try{s(a)}catch(_){du(_)}a.currentTarget=null,s=m}else for(c=0;c<l.length;c++){if(r=l[c],m=r.instance,N=r.currentTarget,r=r.listener,m!==s&&a.isPropagationStopped())break e;s=r,a.currentTarget=N;try{s(a)}catch(_){du(_)}a.currentTarget=null,s=m}}}}function Oe(e,t){var n=t[Fo];n===void 0&&(n=t[Fo]=new Set);var l=e+"__bubble";n.has(l)||(m0(t,e,2,!1),n.add(l))}function Dr(e,t,n){var l=0;t&&(l|=4),m0(n,e,l,t)}var ri="_reactListening"+Math.random().toString(36).slice(2);function Hr(e){if(!e[ri]){e[ri]=!0,ed.forEach(function(n){n!=="selectionchange"&&(Ib.has(n)||Dr(n,!1,e),Dr(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ri]||(t[ri]=!0,Dr("selectionchange",!1,t))}}function m0(e,t,n,l){switch(lm(t)){case 2:var a=$y;break;case 8:a=Yy;break;default:a=lo}n=a.bind(null,t,n,e),a=void 0,!Xi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),l?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function Ur(e,t,n,l,a){var s=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var c=l.tag;if(c===3||c===4){var r=l.stateNode.containerInfo;if(r===a)break;if(c===4)for(c=l.return;c!==null;){var m=c.tag;if((m===3||m===4)&&c.stateNode.containerInfo===a)return;c=c.return}for(;r!==null;){if(c=Cl(r),c===null)return;if(m=c.tag,m===5||m===6||m===26||m===27){l=s=c;continue e}r=r.parentNode}}l=l.return}hd(function(){var N=s,_=Yi(n),D=[];e:{var v=Vd.get(e);if(v!==void 0){var j=cu,J=e;switch(e){case"keypress":if(uu(n)===0)break e;case"keydown":case"keyup":j=Rp;break;case"focusin":J="focus",j=Ki;break;case"focusout":J="blur",j=Ki;break;case"beforeblur":case"afterblur":j=Ki;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":j=bd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":j=Np;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":j=qp;break;case Hd:case Ud:case qd:j=_p;break;case Ld:j=Vp;break;case"scroll":case"scrollend":j=Sp;break;case"wheel":j=Yp;break;case"copy":case"cut":case"paste":j=Cp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":j=vd;break;case"submit":j=Hp;break;case"toggle":case"beforetoggle":j=Xp}var ae=(t&4)!==0,Ee=!ae&&(e==="scroll"||e==="scrollend"),x=ae?v!==null?v+"Capture":null:v;ae=[];for(var p=N,w;p!==null;){var z=p;if(w=z.stateNode,z=z.tag,z!==5&&z!==26&&z!==27||w===null||x===null||(z=Pa(p,x),z!=null&&ae.push(ks(p,z,w))),Ee)break;p=p.return}0<ae.length&&(v=new j(v,J,null,n,_),D.push({event:v,listeners:ae}))}}if((t&7)===0){e:{if(j=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",j&&n!==$i&&(J=n.relatedTarget||n.fromElement)&&(Cl(J)||J[na]))break e;(v||j)&&(J=_.window===_?_:(j=_.ownerDocument)?j.defaultView||j.parentWindow:window,v?(j=n.relatedTarget||n.toElement,v=N,j=j?Cl(j):null,j!==null&&(Ee=g(j),ae=j.tag,j!==Ee||ae!==5&&ae!==27&&ae!==6)&&(j=null)):(v=null,j=N),v!==j&&(ae=bd,z="onMouseLeave",x="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(ae=vd,z="onPointerLeave",x="onPointerEnter",p="pointer"),Ee=v==null?J:Fa(v),w=j==null?J:Fa(j),J=new ae(z,p+"leave",v,n,_),J.target=Ee,J.relatedTarget=w,z=null,Cl(_)===N&&(ae=new ae(x,p+"enter",j,n,_),ae.target=w,ae.relatedTarget=Ee,z=ae),Ee=z,ae=v&&j?Z(v,j,Fb):null,v!==null&&p0(D,J,v,ae,!1),j!==null&&Ee!==null&&p0(D,Ee,j,ae,!0)))}e:{if(v=N?Fa(N):window,j=v.nodeName&&v.nodeName.toLowerCase(),j==="select"||j==="input"&&v.type==="file")var le=Ed;else if(jd(v))if(Cd)le=tb;else{le=Wp;var ze=Pp}else j=v.nodeName,!j||j.toLowerCase()!=="input"||v.type!=="checkbox"&&v.type!=="radio"?N&&Vi(N.elementType)&&(le=Ed):le=eb;if(le&&(le=le(e,N))){_d(D,le,n,_);break e}ze&&ze(e,v,N)}switch(ze=N?Fa(N):window,e){case"focusin":(jd(ze)||ze.contentEditable==="true")&&(da=ze,nc=N,us=null);break;case"focusout":us=nc=da=null;break;case"mousedown":lc=!0;break;case"contextmenu":case"mouseup":case"dragend":lc=!1,zd(D,n,_);break;case"selectionchange":if(lb)break;case"keydown":case"keyup":zd(D,n,_)}var de;if(Fi)e:{switch(e){case"compositionstart":var pe="onCompositionStart";break e;case"compositionend":pe="onCompositionEnd";break e;case"compositionupdate":pe="onCompositionUpdate";break e}pe=void 0}else oa?Nd(e,n)&&(pe="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(pe="onCompositionStart");pe&&(gd&&n.locale!=="ko"&&(oa||pe!=="onCompositionStart"?pe==="onCompositionEnd"&&oa&&(de=md()):(Pn=_,Qi="value"in Pn?Pn.value:Pn.textContent,oa=!0)),ze=oi(N,pe),0<ze.length&&(pe=new yd(pe,e,null,n,_),D.push({event:pe,listeners:ze}),de?pe.data=de:(de=wd(n),de!==null&&(pe.data=de)))),(de=Zp?Jp(e,n):Kp(e,n))&&(pe=oi(N,"onBeforeInput"),0<pe.length&&(ze=new yd("onBeforeInput","beforeinput",null,n,_),D.push({event:ze,listeners:pe}),ze.data=de)),Zb(D,e,N,n,_)}h0(D,t)})}function ks(e,t,n){return{instance:e,listener:t,currentTarget:n}}function oi(e,t){for(var n=t+"Capture",l=[];e!==null;){var a=e,s=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=Pa(e,n),a!=null&&l.unshift(ks(e,a,s)),a=Pa(e,t),a!=null&&l.push(ks(e,a,s))),e.tag===3)return l;e=e.return}return[]}function Fb(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function p0(e,t,n,l,a){for(var s=t._reactName,c=[];n!==null&&n!==l;){var r=n,m=r.alternate,N=r.stateNode;if(r=r.tag,m!==null&&m===l)break;r!==5&&r!==26&&r!==27||N===null||(m=N,a?(N=Pa(n,s),N!=null&&c.unshift(ks(n,N,m))):a||(N=Pa(n,s),N!=null&&c.push(ks(n,N,m)))),n=n.return}c.length!==0&&e.push({event:t,listeners:c})}var Pb=/\r\n?/g,Wb=/\u0000|\uFFFD/g;function b0(e){return(typeof e=="string"?e:""+e).replace(Pb,`
`).replace(Wb,"")}function y0(e,t){return t=b0(t),b0(e)===t}function $e(e,t,n,l,a,s){switch(n){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||ia(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&ia(e,""+l);else return;break;case"className":lu(e,"class",l);break;case"tabIndex":lu(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":lu(e,n,l);break;case"style":dd(e,l,s);return;case"data":if(t!=="object"){lu(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=au(l),e.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(t!=="input"&&$e(e,t,"name",a.name,a,null),$e(e,t,"formEncType",a.formEncType,a,null),$e(e,t,"formMethod",a.formMethod,a,null),$e(e,t,"formTarget",a.formTarget,a,null)):($e(e,t,"encType",a.encType,a,null),$e(e,t,"method",a.method,a,null),$e(e,t,"target",a.target,a,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=au(l),e.setAttribute(n,l);break;case"onClick":l!=null&&(e.onclick=Sn);return;case"onScroll":l!=null&&Oe("scroll",e);return;case"onScrollEnd":l!=null&&Oe("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(o(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(o(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}n=au(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":l===!0?e.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(n,l):e.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(n):e.setAttribute(n,l);break;case"popover":Oe("beforetoggle",e),Oe("toggle",e),nu(e,"popover",l);break;case"xlinkActuate":Rn(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Rn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Rn(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Rn(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Rn(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Rn(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":nu(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=vp.get(n)||n,nu(e,n,l);else return}He=!0}function qr(e,t,n,l,a,s){switch(n){case"style":dd(e,l,s);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(o(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(o(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof l=="string")ia(e,l);else if(typeof l=="number"||typeof l=="bigint")ia(e,""+l);else return;break;case"onScroll":l!=null&&Oe("scroll",e);return;case"onScrollEnd":l!=null&&Oe("scrollend",e);return;case"onClick":l!=null&&(e.onclick=Sn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!td.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),s=n.slice(2,a?n.length-7:void 0),t=e[kt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(s,t,a),typeof l=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(s,l,a);break e}He=!0,n in e?e[n]=l:l===!0?e.setAttribute(n,""):nu(e,n,l)}return}He=!0}function Nt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Oe("error",e),Oe("load",e);var l=!1,a=!1,s;for(s in n)if(n.hasOwnProperty(s)){var c=n[s];if(c!=null)switch(s){case"src":l=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:$e(e,t,s,c,n,null)}}a&&$e(e,t,"srcSet",n.srcSet,n,null),l&&$e(e,t,"src",n.src,n,null);return;case"input":Oe("invalid",e);var r=s=c=a=null,m=null,N=null;for(l in n)if(n.hasOwnProperty(l)){var _=n[l];if(_!=null)switch(l){case"name":a=_;break;case"type":c=_;break;case"checked":m=_;break;case"defaultChecked":N=_;break;case"value":s=_;break;case"defaultValue":r=_;break;case"children":case"dangerouslySetInnerHTML":if(_!=null)throw Error(o(137,t));break;default:$e(e,t,l,_,n,null)}}id(e,s,r,m,N,c,a,!1);return;case"select":Oe("invalid",e),l=c=s=null;for(a in n)if(n.hasOwnProperty(a)&&(r=n[a],r!=null))switch(a){case"value":s=r;break;case"defaultValue":c=r;break;case"multiple":l=r;default:$e(e,t,a,r,n,null)}t=s,n=c,e.multiple=!!l,t!=null?ua(e,!!l,t,!1):n!=null&&ua(e,!!l,n,!0);return;case"textarea":Oe("invalid",e),s=a=l=null;for(c in n)if(n.hasOwnProperty(c)&&(r=n[c],r!=null))switch(c){case"value":l=r;break;case"defaultValue":a=r;break;case"children":s=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(o(91));break;default:$e(e,t,c,r,n,null)}rd(e,l,a,s);return;case"option":for(m in n)if(n.hasOwnProperty(m)&&(l=n[m],l!=null))switch(m){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:$e(e,t,m,l,n,null)}return;case"dialog":Oe("beforetoggle",e),Oe("toggle",e),Oe("cancel",e),Oe("close",e);break;case"iframe":case"object":Oe("load",e);break;case"video":case"audio":for(l=0;l<Ts.length;l++)Oe(Ts[l],e);break;case"image":Oe("error",e),Oe("load",e);break;case"details":Oe("toggle",e);break;case"embed":case"source":case"link":Oe("error",e),Oe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(N in n)if(n.hasOwnProperty(N)&&(l=n[N],l!=null))switch(N){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:$e(e,t,N,l,n,null)}return;default:if(Vi(t)){for(_ in n)n.hasOwnProperty(_)&&(l=n[_],l!==void 0&&qr(e,t,_,l,n,void 0));return}}for(r in n)n.hasOwnProperty(r)&&(l=n[r],l!=null&&$e(e,t,r,l,n,null))}var ey={};function ty(e,t,n,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,c=null,r=null,m=null,N=null,_=null;for(j in n){var D=n[j];if(n.hasOwnProperty(j)&&D!=null)switch(j){case"checked":break;case"value":break;case"defaultValue":m=D;default:l.hasOwnProperty(j)||$e(e,t,j,null,l,D)}}for(var v in l){var j=l[v];if(D=n[v],l.hasOwnProperty(v)&&(j!=null||D!=null))switch(v){case"type":j!==D&&(He=!0),s=j;break;case"name":j!==D&&(He=!0),a=j;break;case"checked":j!==D&&(He=!0),N=j;break;case"defaultChecked":j!==D&&(He=!0),_=j;break;case"value":j!==D&&(He=!0),c=j;break;case"defaultValue":j!==D&&(He=!0),r=j;break;case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(o(137,t));break;default:j!==D&&$e(e,t,v,j,l,D)}}qi(e,c,r,m,N,_,s,a);return;case"select":j=c=r=v=null;for(s in n)if(m=n[s],n.hasOwnProperty(s)&&m!=null)switch(s){case"value":break;case"multiple":j=m;default:l.hasOwnProperty(s)||$e(e,t,s,null,l,m)}for(a in l)if(s=l[a],m=n[a],l.hasOwnProperty(a)&&(s!=null||m!=null))switch(a){case"value":s!==m&&(He=!0),v=s;break;case"defaultValue":s!==m&&(He=!0),r=s;break;case"multiple":s!==m&&(He=!0),c=s;default:s!==m&&$e(e,t,a,s,l,m)}t=r,n=c,l=j,v!=null?ua(e,!!n,v,!1):!!l!=!!n&&(t!=null?ua(e,!!n,t,!0):ua(e,!!n,n?[]:"",!1));return;case"textarea":j=v=null;for(r in n)if(a=n[r],n.hasOwnProperty(r)&&a!=null&&!l.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:$e(e,t,r,null,l,a)}for(c in l)if(a=l[c],s=n[c],l.hasOwnProperty(c)&&(a!=null||s!=null))switch(c){case"value":a!==s&&(He=!0),v=a;break;case"defaultValue":a!==s&&(He=!0),j=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(o(91));break;default:a!==s&&$e(e,t,c,a,l,s)}cd(e,v,j);return;case"option":for(var J in n)if(v=n[J],n.hasOwnProperty(J)&&v!=null&&!l.hasOwnProperty(J))switch(J){case"selected":e.selected=!1;break;default:$e(e,t,J,null,l,v)}for(m in l)if(v=l[m],j=n[m],l.hasOwnProperty(m)&&v!==j&&(v!=null||j!=null))switch(m){case"selected":v!==j&&(He=!0),e.selected=v&&typeof v!="function"&&typeof v!="symbol";break;default:$e(e,t,m,v,l,j)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ae in n)v=n[ae],n.hasOwnProperty(ae)&&v!=null&&!l.hasOwnProperty(ae)&&$e(e,t,ae,null,l,v);for(N in l)if(v=l[N],j=n[N],l.hasOwnProperty(N)&&v!==j&&(v!=null||j!=null))switch(N){case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(o(137,t));break;default:$e(e,t,N,v,l,j)}return;default:if(Vi(t)){for(var Ee in n)v=n[Ee],n.hasOwnProperty(Ee)&&v!==void 0&&!l.hasOwnProperty(Ee)&&qr(e,t,Ee,void 0,l,v);for(_ in l)v=l[_],j=n[_],!l.hasOwnProperty(_)||v===j||v===void 0&&j===void 0||qr(e,t,_,v,l,j);return}}for(var x in n)v=n[x],n.hasOwnProperty(x)&&v!=null&&!l.hasOwnProperty(x)&&$e(e,t,x,null,l,v);for(D in l)v=l[D],j=n[D],!l.hasOwnProperty(D)||v===j||v==null&&j==null||$e(e,t,D,v,l,j)}function v0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ny(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var a=n[l],s=a.transferSize,c=a.initiatorType,r=a.duration;if(s&&r&&v0(c)){for(c=0,r=a.responseEnd,l+=1;l<n.length;l++){var m=n[l],N=m.startTime;if(N>r)break;var _=m.transferSize,D=m.initiatorType;_&&v0(D)&&(m=m.responseEnd,c+=_*(m<r?1:(r-N)/(m-N)))}if(--l,t+=8*(s+c)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Lr=null,Vr=null;function Bs(e){return e.nodeType===9?e:e.ownerDocument}function g0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function S0(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function x0(e,t,n,l){return n=Bs(n).createElement(e),n[yt]=l,n[kt]=t,Nt(n,e,t),ht(n),n}function $r(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Yr=null;function ly(){var e=window.event;return e&&e.type==="popstate"?e===Yr?!1:(Yr=e,!0):(Yr=null,!1)}var Gr=typeof setTimeout=="function"?setTimeout:void 0,ay=typeof clearTimeout=="function"?clearTimeout:void 0,N0=typeof Promise=="function"?Promise:void 0,w0=typeof requestAnimationFrame=="function"?requestAnimationFrame:Gr,sy=typeof queueMicrotask=="function"?queueMicrotask:typeof N0<"u"?function(e){return N0.resolve(null).then(e).catch(uy)}:Gr;function uy(e){setTimeout(function(){throw e})}function vl(e){return e==="head"}function j0(e,t){var n=t,l=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(l===0){e.removeChild(a),Ga(t);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")Pr(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Pr(n);for(var s=n.firstChild;s;){var c=s.nextSibling,r=s.nodeName;s[Ia]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=c}}else n==="body"&&Pr(e.ownerDocument.body);n=a}while(n);Ga(t)}function _0(e,t){var n=e;e=0;do{var l=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=l}while(n)}function E0(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var a=l=0;a<t.length;a++){var s=t[a];0<s.width&&0<s.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function C0(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function iy(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Xr(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return iy(t,n,e)}function cy(e){return e.documentElement.clientHeight}function ry(e){this.addEventListener("load",e),this.addEventListener("error",e)}function oy(e,t,n,l,a,s,c,r,m){var N=t.nodeType===9?t:t.ownerDocument;try{var _=N.startViewTransition({update:function(){var v=N.defaultView,j=v.navigation&&v.navigation.transition,J=N.fonts.status;l();var ae=[];if(J==="loaded"&&(cy(N),N.fonts.status==="loading"&&ae.push(N.fonts.ready)),J=ae.length,e!==null)for(var Ee=e.suspenseyImages,x=0,p=0;p<Ee.length;p++){var w=Ee[p];if(!w.complete){var z=w.getBoundingClientRect();if(0<z.bottom&&0<z.right&&z.top<v.innerHeight&&z.left<v.innerWidth){if(x+=J0(w),x>hi){ae.length=J;break}w=new Promise(ry.bind(w)),ae.push(w)}}}if(0<ae.length)return v=Promise.race([Promise.all(ae),new Promise(function(le){return setTimeout(le,500)})]).then(a,a),(j?Promise.allSettled([j.finished,v]):v).then(s,s);if(a(),j)return j.finished.then(s,s);s()},types:n});N.__reactViewTransition=_;var D=[];return _.ready.then(function(){for(var v=N.documentElement.getAnimations({subtree:!0}),j=0;j<v.length;j++){var J=v[j],ae=J.effect,Ee=ae.pseudoElement;if(Ee!=null&&Ee.startsWith("::view-transition")){D.push(J),J=ae.getKeyframes();for(var x=Ee=void 0,p=!0,w=0;w<J.length;w++){var z=J[w],le=z.width;if(Ee===void 0)Ee=le;else if(Ee!==le){p=!1;break}if(le=z.height,x===void 0)x=le;else if(x!==le){p=!1;break}delete z.width,delete z.height,z.transform==="none"&&delete z.transform}p&&Ee!==void 0&&x!==void 0&&(ae.setKeyframes(J),p=getComputedStyle(ae.target,ae.pseudoElement),p.width!==Ee||p.height!==x)&&(p=J[0],p.width=Ee,p.height=x,p=J[J.length-1],p.width=Ee,p.height=x,ae.setKeyframes(J))}}c()},function(v){N.__reactViewTransition===_&&(N.__reactViewTransition=null);try{if(typeof v=="object"&&v!==null)switch(v.name){case"InvalidStateError":(v.message==="View transition was skipped because document visibility state is hidden."||v.message==="Skipping view transition because document visibility state has become hidden."||v.message==="Skipping view transition because viewport size changed."||v.message==="Transition was aborted because of invalid state")&&(v=null)}v!==null&&m(v)}finally{l(),a(),c()}}),_.finished.finally(function(){for(var v=0;v<D.length;v++)D[v].cancel();N.__reactViewTransition===_&&(N.__reactViewTransition=null),r()}),_}catch{return l(),a(),c(),null}}function Jl(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Jl.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:q({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Jl.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),l=[],a=0;a<n.length;a++){var s=n[a].effect;s!==null&&s.target===e&&s.pseudoElement===t&&l.push(n[a])}return l},Jl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function A0(e){return{name:e,group:new Jl("group",e),imagePair:new Jl("image-pair",e),old:new Jl("old",e),new:new Jl("new",e)}}function Kt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Kt.prototype.addEventListener=function(e,t,n){var l=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(l=n.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(T0(s,e,t,n)===-1){var c=this,r=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(r=function(m){c.removeEventListener(e,t,n),typeof t=="function"?t.call(this,m):t.handleEvent(m)}),l!==null&&(a=c.removeEventListener.bind(c,e,t,n),l.addEventListener("abort",a,{once:!0}),a=l.removeEventListener.bind(l,"abort",a)),l=Ua(n),s.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:r,cleanup:a}),b(this._fragmentFiber.child,!1,dy,e,r,l)}this._eventListeners=s}};function dy(e,t,n,l){return P(e).addEventListener(t,n,l),!1}Kt.prototype.removeEventListener=function(e,t,n){var l=this._eventListeners;if(l!==null&&(t=T0(l,e,t,n),t!==-1)){var a=l[t];n=a.attachedListener;var s=a.cleanup;a=Ua(a.optionsOrUseCapture),b(this._fragmentFiber.child,!1,fy,e,n,a),l.splice(t,1),s!==null&&s()}};function fy(e,t,n,l){return P(e).removeEventListener(t,n,l),!1}function Ua(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function M0(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function T0(e,t,n,l){if(e.length===0)return-1;l=M0(l);for(var a=0;a<e.length;a++){var s=e[a];if(s.type===t&&s.listener===n&&M0(s.optionsOrUseCapture)===l)return a}return-1}Kt.prototype.dispatchEvent=function(e){var t=H(this._fragmentFiber);if(t===null)return!0;t=P(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var s=n[a];l.addEventListener(s.type,s.attachedListener,Ua(s.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),n)for(a=0;a<n.length;a++)s=n[a],l.removeEventListener(s.type,s.attachedListener,Ua(s.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},Kt.prototype.focus=function(e){b(this._fragmentFiber.child,!0,k0,e,void 0,void 0)};function k0(e,t){return e.tag===6?!1:(e=P(e),jy(e,t))}Kt.prototype.focusLast=function(e){var t=[];b(this._fragmentFiber.child,!0,Qr,t,void 0,void 0);for(var n=t.length-1;0<=n&&!k0(t[n],e);n--);};function Qr(e,t){return t.push(e),!1}Kt.prototype.blur=function(){var e=H(this._fragmentFiber);e!==null&&(e=P(e),e=Bs(e).activeElement,e!==null&&b(this._fragmentFiber.child,!1,hy,e,void 0,void 0))};function hy(e,t){return e.tag===6?!1:(e=P(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Kt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),b(this._fragmentFiber.child,!1,my,e,void 0,void 0)};function my(e,t){return e.tag===6||(e=P(e),t.observe(e)),!1}Kt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),b(this._fragmentFiber.child,!1,py,e,void 0,void 0);for(var n=t=0;n<vn.length;n++){var l=vn[n];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):vn[t++]=l}vn.length=t}};function py(e,t){return e.tag===6||(e=P(e),t.unobserve(e)),!1}var vn=[],Zr=!1;function by(e,t,n){vn.push({fragmentInstance:e,observer:t,instance:n}),Zr||(Zr=!0,_y(function(){Zr=!1;var l=vn;vn=[];for(var a=0;a<l.length;a++){var s=l[a];s.observer.unobserve(s.instance)}}))}Kt.prototype.getClientRects=function(){var e=[];return b(this._fragmentFiber.child,!1,yy,e,void 0,void 0),e};function yy(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=P(e),t.push.apply(t,e.getClientRects());return!1}Kt.prototype.getRootNode=function(e){var t=H(this._fragmentFiber);return t===null?this:P(t).getRootNode(e)},Kt.prototype.compareDocumentPosition=function(e){var t=H(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];b(this._fragmentFiber.child,!1,Qr,n,void 0,void 0);var l=P(t);if(n.length===0){if(n=l,ee(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=l=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=K(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=P(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=P(n[0]),a=P(n[n.length-1]);var s=ee(this._fragmentFiber)?t.parentElement:l;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=s.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var c=t.compareDocumentPosition(e),r=a.compareDocumentPosition(e),m=c&Node.DOCUMENT_POSITION_CONTAINED_BY||r&Node.DOCUMENT_POSITION_CONTAINED_BY;return r=l&&s&&c&Node.DOCUMENT_POSITION_FOLLOWING&&r&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||s&&a===e||m||r?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!s&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:c,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||vy(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function vy(e,t,n,l,a){var s=Cl(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===t||s.alternate===t)){n=!0;break e}s=s.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=a.ownerDocument,a===s||a===s.documentElement||a===s.body;e:{for(s=t,t=H(t);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==t&&s.alternate!==t)){s=!0;break e}s=s.return}s=!1}return s}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!s)&&!(t=s===n)&&(t=Z(n,s,C),t===null?t=!1:(b(t,!0,W,s,n),s=Ce,Ce=null,t=s!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!s)&&!(t=s===l)&&(t=Z(l,s,C),t===null?t=!1:(b(t,!0,$,s,l),s=Ce,Ae=Ce=null,t=s!==null)),t):!1}function B0(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Kt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(o(566));var t=[];b(this._fragmentFiber.child,!1,Qr,t,void 0,void 0);var n=e!==!1;if(t.length===0){var l=K(this._fragmentFiber);if(l=n?l[1]||l[0]||H(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=P(l),B0(e,n);return}if(l=P(l),l.nodeType!==9){if(l.nodeType===11){n="host"in l?l.host:null,n!==null&&n.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=n?t.length-1:0;l!==(n?-1:t.length);){var a=t[l];a.tag===6?(a=P(a),B0(a,n)):P(a).scrollIntoView(e),l+=n?-1:1}};function gy(e,t){return e=P(e),O0(e,t),!1}function O0(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function R0(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.addEventListener(a.type,a.attachedListener,Ua(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){for(var c=0,r=0;r<vn.length;r++){var m=vn[r];(m.fragmentInstance!==t||m.observer!==s||m.instance!==e)&&(vn[c++]=m)}vn.length=c,s.observe(e)}),O0(e,t))}function Sy(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.removeEventListener(a.type,a.attachedListener,Ua(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){typeof s.rootMargin=="string"?by(t,s,e):s.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Jr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Jr(n),tu(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function xy(e,t,n,l){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Ia])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=un(e.nextSibling),e===null)break}return null}function Ny(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=un(e.nextSibling),e===null))return null;return e}function z0(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=un(e.nextSibling),e===null))return null;return e}function Kr(e){return e.data==="$?"||e.data==="$~"}function Ir(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function wy(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var l=function(){t(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function un(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Fr=null;function D0(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return un(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function H0(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function jy(e,t){function n(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return l}function _y(e){w0(function(){w0(function(t){return e(t)})})}function U0(e,t,n){switch(t=Bs(n),e){case"html":if(e=t.documentElement,!e)throw Error(o(452));return e;case"head":if(e=t.head,!e)throw Error(o(453));return e;case"body":if(e=t.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function q0(e,t,n){for(var l in n){var a=n[l];n.hasOwnProperty(l)&&a!=null&&$e(e,t,l,null,ey,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Sn&&(e.onclick=null),tu(e)}function Pr(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);tu(e)}var cn=new Map,L0=new Set;function Os(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Zn=ce.d;ce.d={f:Ey,r:Cy,D:Ay,C:My,L:Ty,m:ky,X:Oy,S:By,M:Ry};function Ey(){var e=Zn.f(),t=ai();return e||t}function Cy(e){var t=la(e);t!==null&&t.tag===5&&t.type==="form"?$f(t):Zn.r(e)}var qa=typeof document>"u"?null:document;function V0(e,t,n){var l=qa;if(l&&typeof t=="string"&&t){var a=Wt(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),L0.has(a)||(L0.add(a),e={rel:e,crossOrigin:n,href:t},l.querySelector(a)===null&&(t=l.createElement("link"),Nt(t,"link",e),ht(t),l.head.appendChild(t)))}}function Ay(e){Zn.D(e),V0("dns-prefetch",e,null)}function My(e,t){Zn.C(e,t),V0("preconnect",e,t)}function Ty(e,t,n){Zn.L(e,t,n);var l=qa;if(l&&e&&t){var a='link[rel="preload"][as="'+Wt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Wt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Wt(n.imageSizes)+'"]')):a+='[href="'+Wt(e)+'"]';var s=a;switch(t){case"style":s=La(e);break;case"script":s=Va(e)}if(!(cn.has(s)||(e=q({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),cn.set(s,e),l.querySelector(a)!==null||t==="style"&&l.querySelector(Rs(s))||t==="script"&&l.querySelector(zs(s))))){var c=l.createElement("link");Nt(c,"link",e),t==="style"&&(c[eu]=!0,c.onload=c.onerror=function(){Wo(c)}),ht(c),l.head.appendChild(c)}}}function ky(e,t){Zn.m(e,t);var n=qa;if(n&&e){var l=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+Wt(l)+'"][href="'+Wt(e)+'"]',s=a;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Va(e)}if(!cn.has(s)&&(e=q({rel:"modulepreload",href:e},t),cn.set(s,e),n.querySelector(a)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(zs(s)))return}l=n.createElement("link"),Nt(l,"link",e),ht(l),n.head.appendChild(l)}}}function By(e,t,n){Zn.S(e,t,n);var l=qa;if(l&&e){var a=aa(l).hoistableStyles,s=La(e);t=t||"default";var c=a.get(s);if(!c){var r={loading:0,preload:null};if(c=l.querySelector(Rs(s)))r.loading=5;else{e=q({rel:"stylesheet",href:e,"data-precedence":t},n),(n=cn.get(s))&&Wr(e,n);var m=c=l.createElement("link");ht(m),Nt(m,"link",e),m._p=new Promise(function(N,_){m.onload=N,m.onerror=_}),m.addEventListener("load",function(){r.loading|=1}),m.addEventListener("error",function(){r.loading|=2}),r.loading|=4,di(c,t,l)}c={type:"stylesheet",instance:c,count:1,state:r},a.set(s,c)}}}function Oy(e,t){Zn.X(e,t);var n=qa;if(n&&e){var l=aa(n).hoistableScripts,a=Va(e),s=l.get(a);s||(s=n.querySelector(zs(a)),s||(e=q({src:e,async:!0},t),(t=cn.get(a))&&eo(e,t),s=n.createElement("script"),ht(s),Nt(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},l.set(a,s))}}function Ry(e,t){Zn.M(e,t);var n=qa;if(n&&e){var l=aa(n).hoistableScripts,a=Va(e),s=l.get(a);s||(s=n.querySelector(zs(a)),s||(e=q({src:e,async:!0,type:"module"},t),(t=cn.get(a))&&eo(e,t),s=n.createElement("script"),ht(s),Nt(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},l.set(a,s))}}function $0(e,t,n,l){var a=(a=_t.current)?Os(a):null;if(!a)throw Error(o(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=La(n.href),t=aa(a).hoistableStyles,l=t.get(n),l||(l={type:"style",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=La(n.href);var s=aa(a).hoistableStyles,c=s.get(e);if(c||(a=a.ownerDocument||a,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,c),(s=a.querySelector(Rs(e)))?s._p||(c.instance=s,c.state.loading=5):(s=cn.get(e),s||(s={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},cn.set(e,s)),zy(a,e,s,c.state))),t&&l===null)throw Error(o(528,""));return c}if(t&&l!==null)throw Error(o(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Va(n),t=aa(a).hoistableScripts,l=t.get(n),l||(l={type:"script",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,e))}}function La(e){return'href="'+Wt(e)+'"'}function Rs(e){return'link[rel="stylesheet"]['+e+"]"}function Y0(e){return q({},e,{"data-precedence":e.precedence,precedence:null})}function zy(e,t,n,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[eu]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[eu]=!0,t.onload=t.onerror=Wo.bind(null,t),Nt(t,"link",n),ht(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function Va(e){return'[src="'+Wt(e)+'"]'}function zs(e){return"script[async]"+e}function G0(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Wt(n.href)+'"]');if(l)return t.instance=l,ht(l),l;var a=q({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),ht(l),Nt(l,"style",a),di(l,n.precedence,e),t.instance=l;case"stylesheet":a=La(n.href);var s=e.querySelector(Rs(a));if(s)return t.state.loading|=4,t.instance=s,ht(s),s;l=Y0(n),(a=cn.get(a))&&Wr(l,a),s=(e.ownerDocument||e).createElement("link"),ht(s);var c=s;return c._p=new Promise(function(r,m){c.onload=r,c.onerror=m}),Nt(s,"link",l),t.state.loading|=4,di(s,n.precedence,e),t.instance=s;case"script":return s=Va(n.src),(a=e.querySelector(zs(s)))?(t.instance=a,ht(a),a):(l=n,(a=cn.get(s))&&(l=q({},n),eo(l,a)),e=e.ownerDocument||e,a=e.createElement("script"),ht(a),Nt(a,"link",l),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(o(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,di(l,n.precedence,e));return t.instance}function di(e,t,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=l.length?l[l.length-1]:null,s=a,c=0;c<l.length;c++){var r=l[c];if(r.dataset.precedence===t)s=r;else if(s!==a)break}s?s.parentNode.insertBefore(e,s.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Wr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function eo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var fi=null;function X0(e,t,n){if(fi===null){var l=new Map,a=fi=new Map;a.set(n,l)}else a=fi,l=a.get(n),l||(l=new Map,a.set(n,l));if(l.has(e))return l;for(l.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var s=n[a];if(!(s[Ia]||s[yt]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var c=s.getAttribute(t)||"";c=e+c;var r=l.get(c);r?r.push(s):l.set(c,[s])}}return l}function to(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Dy(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Q0(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Z0(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function J0(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function K0(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=J0(t),e.suspenseyImages.push(t)),e=qy.bind(e),t.decode().then(e,e))}function Hy(e,t,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=La(l.href),s=t.querySelector(Rs(a));if(s){t=s._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ds.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=s,ht(s);return}s=t.ownerDocument||t,l=Y0(l),(a=cn.get(a))&&Wr(l,a),s=s.createElement("link"),ht(s);var c=s;c._p=new Promise(function(r,m){c.onload=r,c.onerror=m}),Nt(s,"link",l),n.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Ds.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var hi=0;function Uy(e,t){return e.stylesheets&&e.count===0&&pi(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var l=setTimeout(function(){if(e.stylesheets&&pi(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+t);0<e.imgBytes&&hi===0&&(hi=62500*ny());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&pi(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>hi?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(a)}}:null}function I0(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)pi(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Ds(){this.count--,I0(this)}function qy(){this.imgCount--,I0(this)}var mi=null;function pi(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,mi=new Map,t.forEach(Ly,e),mi=null,Ds.call(e))}function Ly(e,t){if(!(t.state.loading&4)){var n=mi.get(e);if(n)var l=n.get(null);else{n=new Map,mi.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var c=a[s];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(n.set(c.dataset.precedence,c),l=c)}l&&n.set(null,l)}a=t.instance,c=a.getAttribute("data-precedence"),s=n.get(c)||l,s===l&&n.set(null,a),n.set(c,a),this.count++,l=Ds.bind(this),a.addEventListener("load",l),a.addEventListener("error",l),s?s.parentNode.insertBefore(a,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var $a={$$typeof:ne,Provider:null,Consumer:null,_currentValue:ye,_currentValue2:ye,_threadCount:0};function Vy(e,t,n,l,a,s,c,r,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=zi(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zi(0),this.hiddenUpdates=zi(null),this.identifierPrefix=l,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function F0(e,t,n,l,a,s,c,r,m,N,_,D){return e=new Vy(e,t,n,c,m,N,_,D,r),t=1,s===!0&&(t|=24),s=Bt(3,null,null,t),e.current=s,s.stateNode=e,t=bc(),t.refCount++,e.pooledCache=t,t.refCount++,s.memoizedState={element:l,isDehydrated:n,cache:t},Sc(s),e}function P0(e){return e?(e=ma,e):ma}function W0(e,t,n,l,a,s){a=P0(a),l.context===null?l.context=a:l.pendingContext=a,l=ul(t),l.payload={element:n},s=s===void 0?null:s,s!==null&&(l.callback=s),n=il(e,l,t),n!==null&&(Dt(n,e,t),hs(n,e,t))}function em(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function no(e,t){em(e,t),(e=e.alternate)&&em(e,t)}function tm(e){if(e.tag===13||e.tag===31){var t=kl(e,67108864);t!==null&&Dt(t,e,67108864),no(e,67108864)}}function nm(e){if(e.tag===13||e.tag===31){var t=Jt();t=Di(t);var n=kl(e,t);n!==null&&Dt(n,e,t),no(e,t)}}var Ya=!0;function $y(e,t,n,l){var a=F.T;F.T=null;var s=ce.p;try{ce.p=2,lo(e,t,n,l)}finally{ce.p=s,F.T=a}}function Yy(e,t,n,l){var a=F.T;F.T=null;var s=ce.p;try{ce.p=8,lo(e,t,n,l)}finally{ce.p=s,F.T=a}}function lo(e,t,n,l){if(Ya){var a=ao(l);if(a===null)Ur(e,t,l,bi,n),am(e,l);else if(Xy(a,e,t,n,l))l.stopPropagation();else if(am(e,l),t&4&&-1<Gy.indexOf(e)){for(;a!==null;){var s=la(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var c=El(s.pendingLanes);if(c!==0){var r=s;for(r.pendingLanes|=2,r.entangledLanes|=2;c;){var m=1<<31-Vt(c);r.entanglements[1]|=m,c&=~m}Tn(s),(Ue&6)===0&&(ti=qt()+500,Ms(0))}}break;case 31:case 13:r=kl(s,2),r!==null&&Dt(r,s,2),ai(),no(s,2)}if(s=ao(l),s===null&&Ur(e,t,l,bi,n),s===a)break;a=s}a!==null&&l.stopPropagation()}else Ur(e,t,l,null,n)}}function ao(e){return e=Yi(e),so(e)}var bi=null;function so(e){if(bi=null,e=Cl(e),e!==null){var t=g(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=B(t),e!==null)return e;e=null}else if(n===31){if(e=A(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return bi=e,null}function lm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(np()){case Vo:return 2;case $o:return 8;case Ks:case lp:return 32;case Yo:return 268435456;default:return 32}default:return 32}}var uo=!1,gl=null,Sl=null,xl=null,Hs=new Map,Us=new Map,Nl=[],Gy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function am(e,t){switch(e){case"focusin":case"focusout":gl=null;break;case"dragenter":case"dragleave":Sl=null;break;case"mouseover":case"mouseout":xl=null;break;case"pointerover":case"pointerout":Hs.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Us.delete(t.pointerId)}}function qs(e,t,n,l,a,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:l,nativeEvent:s,targetContainers:[a]},t!==null&&(t=la(t),t!==null&&tm(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function Xy(e,t,n,l,a){switch(t){case"focusin":return gl=qs(gl,e,t,n,l,a),!0;case"dragenter":return Sl=qs(Sl,e,t,n,l,a),!0;case"mouseover":return xl=qs(xl,e,t,n,l,a),!0;case"pointerover":var s=a.pointerId;return Hs.set(s,qs(Hs.get(s)||null,e,t,n,l,a)),!0;case"gotpointercapture":return s=a.pointerId,Us.set(s,qs(Us.get(s)||null,e,t,n,l,a)),!0}return!1}function sm(e){var t=Cl(e.target);if(t!==null){var n=g(t);if(n!==null){if(t=n.tag,t===13){if(t=B(n),t!==null){e.blockedOn=t,Io(e.priority,function(){nm(n)});return}}else if(t===31){if(t=A(n),t!==null){e.blockedOn=t,Io(e.priority,function(){nm(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function yi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ao(e.nativeEvent);if(n===null){n=e.nativeEvent;var l=new n.constructor(n.type,n);$i=l,n.target.dispatchEvent(l),$i=null}else return t=la(n),t!==null&&tm(t),e.blockedOn=n,!1;t.shift()}return!0}function um(e,t,n){yi(e)&&n.delete(t)}function Qy(){uo=!1,gl!==null&&yi(gl)&&(gl=null),Sl!==null&&yi(Sl)&&(Sl=null),xl!==null&&yi(xl)&&(xl=null),Hs.forEach(um),Us.forEach(um)}function vi(e,t){e.blockedOn===t&&(e.blockedOn=null,uo||(uo=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,Qy)))}var gi=null;function im(e){gi!==e&&(gi=e,i.unstable_scheduleCallback(i.unstable_NormalPriority,function(){gi===e&&(gi=null);for(var t=0;t<e.length;t+=3){var n=e[t],l=e[t+1],a=e[t+2];if(typeof l!="function"){if(so(l||n)===null)continue;break}var s=la(n);s!==null&&(e.splice(t,3),t-=3,Vc(s,{pending:!0,data:a,method:n.method,action:l},l,a))}}))}function Ga(e){function t(m){return vi(m,e)}gl!==null&&vi(gl,e),Sl!==null&&vi(Sl,e),xl!==null&&vi(xl,e),Hs.forEach(t),Us.forEach(t);for(var n=0;n<Nl.length;n++){var l=Nl[n];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Nl.length&&(n=Nl[0],n.blockedOn===null);)sm(n),n.blockedOn===null&&Nl.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var a=n[l],s=n[l+1],c=a[kt]||null;if(typeof s=="function")c||im(n);else if(c){var r=null;if(s&&s.hasAttribute("formAction")){if(a=s,c=s[kt]||null)r=c.formAction;else if(so(a)!==null)continue}else r=c.action;typeof r=="function"?n[l+1]=r:(n.splice(l,3),l-=3),im(n)}}}function cm(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(c){return a=c})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function io(e){this._internalRoot=e}Si.prototype.render=io.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(o(409));var n=t.current,l=Jt();W0(n,l,e,t,null,null)},Si.prototype.unmount=io.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;W0(e.current,2,null,e,null,null),ai(),t[na]=null}};function Si(e){this._internalRoot=e}Si.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ko();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Nl.length&&t!==0&&t<Nl[n].priority;n++);Nl.splice(n,0,e),n===0&&sm(e)}};var rm=d.version;if(rm!=="19.3.1")throw Error(o(527,rm,"19.3.1"));ce.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(o(188)):(e=Object.keys(e).join(","),Error(o(268,e)));return e=M(t),e=e!==null?R(e):null,e=e===null?null:e.stateNode,e};var Zy={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:F,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var xi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!xi.isDisabled&&xi.supportsFiber)try{Za=xi.inject(Zy),Lt=xi}catch{}}return Vs.createRoot=function(e,t){if(!y(e))throw Error(o(299));var n=!1,l="",a=Pf,s=Wf,c=eh;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=F0(e,1,!1,null,null,n,l,null,a,s,c,cm),e[na]=t.current,Hr(e),new io(t)},Vs.hydrateRoot=function(e,t,n){if(!y(e))throw Error(o(299));var l=!1,a="",s=Pf,c=Wf,r=eh,m=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(r=n.onRecoverableError),n.formState!==void 0&&(m=n.formState)),t=F0(e,1,!0,t,n??null,l,a,m,s,c,r,cm),t.context=P0(null),n=t.current,l=Jt(),l=Di(l),a=ul(l),a.callback=null,il(n,a,l),n=l,t.current.lanes=n,Ka(t,n),Tn(t),e[na]=t.current,Hr(e),new Si(t)},Vs.version="19.3.1",Vs}var gm;function lv(){if(gm)return oo.exports;gm=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(d){console.error(d)}}return i(),oo.exports=nv(),oo.exports}var av=lv();function Ti(i){return u.jsxs("svg",{viewBox:"0 0 28 28",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[u.jsx("path",{d:"M8.8 12.6 18.2 7.4",className:"constellation-edge"}),u.jsx("path",{d:"M8.8 15.4 18.2 20.6",className:"constellation-edge"}),u.jsx("path",{d:"M20.5 9.2 20.5 18.8",className:"constellation-edge"}),u.jsx("circle",{cx:"6.5",cy:"14",r:"2.7",className:"constellation-node-origin"}),u.jsx("circle",{cx:"20.5",cy:"6.2",r:"2.7",className:"constellation-node-hop"}),u.jsx("circle",{cx:"20.5",cy:"21.8",r:"2.7",className:"constellation-node-hop"})]})}function Kn(i){return u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[u.jsx("circle",{cx:"12",cy:"12",r:"9"}),u.jsx("path",{d:"m6.2 6.2 11.6 11.6"})]})}function Ci(i){return u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[u.jsx("circle",{cx:"12",cy:"12",r:"9"}),u.jsx("path",{d:"m8.8 12.2 2.2 2.2 4.3-4.3"})]})}function Dm(i){return u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:u.jsx("path",{d:"m9 6 6 6-6 6"})})}function sv(i){return u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[u.jsx("rect",{x:"9",y:"9",width:"11",height:"11",rx:"2"}),u.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function uv(i){return u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:u.jsx("path",{d:"m5 12.5 4.5 4.5 9.5-9.5"})})}function Sm(i){return u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[u.jsx("path",{d:"M12 4v11"}),u.jsx("path",{d:"m7.5 11.5 4.5 4.5 4.5-4.5"}),u.jsx("path",{d:"M4.5 19.5h15"})]})}function xm(i){return u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:u.jsx("path",{d:"m6 6 12 12M18 6 6 18"})})}function Hm(i){return u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:u.jsx("path",{d:"M3 12h4l2.5-6 5 12 2.5-6H21"})})}const $s=["fetch","XHR","sendBeacon","EventSource"],iv=60,ft="0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5";function zo(i,d){const f=()=>({fetch:"not_run",XHR:"not_run",sendBeacon:"not_run",EventSource:"not_run"}),o=A=>{const S=f();for(const M of $s){const R=A.outcomes.find(b=>b.api===M);R?R.status==="blocked"?S[M]="partial":R.status==="unsupported"?S[M]="unsupported":R.status==="error"?S[M]="error":S[M]="not_run":S[M]="not_run"}return S};if(d&&d.status!=="verified"){const A=o(d),S=!!(i&&i.overall==="verified"),M=S?" (prior 8/8 matrix invalidated)":"";let R;d.status==="error"?R=`Latest single-host browser guard error on ${d.targetHost}: ${d.errorCount} failure(s), ${d.blockedCount}/${d.totalChecks} blocked${M}`:d.status==="unsupported"?R=`Latest single-host browser guard unsupported on ${d.targetHost}: 0/${d.totalChecks} APIs available${M}`:R=`Latest single-host browser guard partial on ${d.targetHost}: ${d.blockedCount}/${d.totalChecks} blocked, ${d.unsupportedCount} unsupported${M}`;const b=$s.map(ee=>`${ee}: ${A[ee]}`).join(", "),H=`- Browser guard latest check (${d.targetHost}): **${d.status}** (${d.blockedCount}/${d.totalChecks} blocked, ${d.unsupportedCount} unsupported, ${d.errorCount} errors; ${b})${S?" [prior 8/8 matrix invalidated]":""}`;return{source:"single_target",overall:d.status,bannerTone:"warn",bannerText:R,apiStates:A,markdownLine:H,supersededPriorMatrix:S}}if(i&&i.overall!=="not_run"){const A={fetch:i.apiStates.fetch,XHR:i.apiStates.XHR,sendBeacon:i.apiStates.sendBeacon,EventSource:i.apiStates.EventSource};let S,M;i.overall==="verified"?(S="emerald",M=`Browser guard matrix verified: ${i.blockedCalls}/${i.totalChecks} calls blocked across ${i.targets.length} RPC hosts`):i.overall==="partial"?(S="warn",M=`Partial browser guard check: ${i.blockedCalls}/${i.totalChecks} blocked, ${i.unsupportedCalls} unsupported`):i.overall==="unsupported"?(S="warn",M=`Browser guard unsupported in this runtime: 0/${i.totalChecks} APIs available`):(S="warn",M=`Browser guard check error: ${i.errorCalls} failure(s), ${i.blockedCalls}/${i.totalChecks} blocked`);const R=$s.map(H=>`${H}: ${A[H]}`).join(", "),b=`- Browser matrix check status: **${i.overall}** (${i.blockedCalls}/${i.totalChecks} blocked, ${i.unsupportedCalls} unsupported, ${i.errorCalls} errors; ${R})`;return{source:"matrix",overall:i.overall,bannerTone:S,bannerText:M,apiStates:A,markdownLine:b,supersededPriorMatrix:!1}}if(d){const A=o(d),S=$s.map(b=>`${b}: ${A[b]}`).join(", "),M=`Partial browser check (${d.blockedCount}/${d.totalChecks} blocked on ${d.targetHost}; run 2-host check for 8/8 matrix)`,R=`- Browser guard latest check (${d.targetHost}): **partial** (${d.blockedCount}/${d.totalChecks} blocked, ${d.unsupportedCount} unsupported, ${d.errorCount} errors; ${S})`;return{source:"single_target",overall:"partial",bannerTone:"neutral",bannerText:M,apiStates:A,markdownLine:R,supersededPriorMatrix:!1}}const y=i?.totalChecks??8,g=f(),B=$s.map(A=>`${A}: ${g[A]}`).join(", ");return{source:"not_run",overall:"not_run",bannerTone:"neutral",bannerText:`Browser egress guard: Not Run yet in this session (0/${y} matrix checks)`,apiStates:g,markdownLine:i?`- Browser matrix check status: **not_run** (0/${y} blocked, 0 unsupported, 0 errors; ${B})`:null,supersededPriorMatrix:!1}}const Nm=/^[0-9a-f]{64}$/,cv=/^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,rv=/^\d+$/,ov=/^0x[\da-f]{40}$/i,dv=/^0x[\da-f]{64}$/i,fv=["setup","app","baseline"],hv=["directory","gateway","baseline","unexpected","bypass"],Pl=["wallet_metadata_shield","defi_quote_simulation","contract_safety_agent"],jo=["bsc-rpc.publicnode.com","opbnb-mainnet-rpc.bnbchain.org"],ki=["api.ipify.org","checkip.amazonaws.com","icanhazip.com"],Um="validator.nymtech.net",po=[{route:"clearnet",kind:"directory",destination:Um,reason:"Discover network topology and exits before a tunnel exists"},{route:"clearnet",kind:"gateway",destination:"Observed Nym entry WebSocket during isolated setup",reason:"Transport encrypted packets to the entry gateway"},{route:"clearnet",kind:"baseline",destination:ki.join(", "),reason:"IP comparison only, after shielded requests"},{route:"mixnet",kind:"echo",destination:ki.join(", "),reason:"Observe the exit IP"},{route:"mixnet",kind:"rpc",destination:"https://bsc-rpc.publicnode.com",reason:"bsc read-only JSON-RPC"},{route:"mixnet",kind:"rpc",destination:"https://opbnb-mainnet-rpc.bnbchain.org",reason:"opbnb read-only JSON-RPC"}],_o=["eth_chainId","eth_blockNumber"],qm=[..._o,"eth_getCode","eth_getStorageAt","eth_getStorageAt","eth_getLogs"],mv={wallet_metadata_shield:[..._o,"eth_getBalance",...Array(8).fill("eth_call")].sort().join(","),defi_quote_simulation:[..._o,"eth_call","eth_call","eth_estimateGas","eth_call"].sort().join(","),contract_safety_agent:[...qm].sort().join(",")},pv={wallet_metadata_shield:"",defi_quote_simulation:"",contract_safety_agent:[...qm].sort().join(",")};function Ze(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}function dn(i){return typeof i=="number"&&Number.isFinite(i)&&i>=0}function bo(i){return i===null||dn(i)}function It(i){return typeof i=="string"&&rv.test(i)}function Wl(i){return typeof i=="string"&&ov.test(i)}function Lm(i){return typeof i=="string"&&dv.test(i)}function bv(i){return typeof i=="string"&&fv.includes(i)}function yv(i){return typeof i=="string"&&hv.includes(i)}function vv(i){if(!Array.isArray(i)||i.length!==po.length)return!1;for(let d=0;d<po.length;d+=1){const f=i[d],o=po[d];if(!Ze(f)||f.route!==o.route||f.kind!==o.kind||f.destination!==o.destination||f.reason!==o.reason)return!1}return!0}function Vm(i){return i.toLowerCase().replace(/\.+$/,"")}function gv(i,d,f,o){const y=Vm(i);return jo.includes(y)?"bypass":f==="baseline"&&d===443&&ki.includes(y)?"baseline":y===Um&&d===443?"directory":o.has(`${y}:${d}`)?"gateway":"unexpected"}function Sv(i){const d=[...i].sort((g,B)=>g-B),f=g=>d[Math.ceil(g*d.length)-1]??null,o=f(.5),y=f(.95);return{p50Ms:o,p95Ms:y,deltaMs:o===null||y===null?null:y-o}}function xv(i){if(!Ze(i)||!It(i.blockNumber)||!Wl(i.owner)||!Wl(i.spender)||!It(i.nativeWei)||!Array.isArray(i.assets)||i.assets.length!==4)return!1;const d=[];for(const f of i.assets){if(!Ze(f)||typeof f.symbol!="string"||!Wl(f.address)||!It(f.balance)||!It(f.allowance)||typeof f.risk!="string")return!1;d.push(f.symbol)}return d.sort().join(",")==="CAKE,USDC,USDT,WBNB"}function Nv(i){if(!Ze(i)||!Wl(i.pair)||!It(i.blockNumber)||!It(i.reserveUSDT)||!It(i.reserveWBNB)||!It(i.quoteGasAtLatest)||!Lm(i.digest)||i.signed!==!1||!Ze(i.typedData)||i.typedData.primaryType!=="QuotePreview")return!1;const d=i.typedData.message;return!(!Ze(d)||!It(d.amountIn)||!It(d.amountOut)||!It(d.blockNumber))}function wm(i){return!(!Ze(i)||typeof i.id!="number"||!Number.isFinite(i.id)||!Wl(i.address)||!It(i.blockNumber)||!It(i.fromBlock)||!Lm(i.codeHash)||typeof i.codeBytes!="number"||!Number.isFinite(i.codeBytes)||i.codeBytes<=0||i.implementation!==null&&!Wl(i.implementation)||i.admin!==null&&!Wl(i.admin)||!Ze(i.counts)||typeof i.counts.Transfer!="number"||!Number.isSafeInteger(i.counts.Transfer)||i.counts.Transfer<0||typeof i.counts.Approval!="number"||!Number.isSafeInteger(i.counts.Approval)||i.counts.Approval<0)}function wv(i){return!Array.isArray(i)||i.length!==2||!wm(i[0])||!wm(i[1])?!1:i[0].id===56&&i[1].id===204}function Eo(i,d){return i==="wallet_metadata_shield"?xv(d):i==="defi_quote_simulation"?Nv(d):wv(d)}function $m(i){return!(!Ze(i)||i.network!=="bsc"&&i.network!=="opbnb"||!Array.isArray(i.methods)||i.methods.length<1||i.methods.some(d=>typeof d!="string")||!dn(i.elapsedMs)||i.status!==null&&(typeof i.status!="number"||!Number.isFinite(i.status))||typeof i.ok!="boolean")}function Do(i,d){if(!Ze(d)||!dn(d.elapsedMs)||d.error!==null||!Eo(i,d.result)||!Array.isArray(d.requests)||!d.requests.every(o=>$m(o)&&o.ok&&o.status===200))return!1;const f=o=>d.requests.filter(y=>y.network===o).flatMap(y=>y.methods).sort().join(",");return f("bsc")===mv[i]&&f("opbnb")===pv[i]}function Ym(i){return!Ze(i)||i.setupError||!i.ip||i.ip.different!==!0||i.ip.direct===i.ip.viaNym||!Array.isArray(i.receipts)||i.receipts.length!==jo.length||!jo.every(f=>i.receipts.some(o=>Ze(o)&&o.event==="bypass-blocked"&&o.host===f&&dn(o.decisionMs)&&o.decisionMs<1))||!Array.isArray(i.sockets)||!["gateway","directory","baseline"].every(f=>i.sockets.some(o=>Ze(o)&&o.kind===f))||i.sockets.some(f=>Ze(f)&&(f.kind==="unexpected"||f.kind==="bypass"))||!i.sockets.some(f=>Ze(f)&&f.kind==="baseline"&&f.host===i.ip?.host)||!Ze(i.flows)?!1:Pl.every(f=>{const o=i.flows[f];return!Ze(o)||!Array.isArray(o.samples)?!1:o.samples.length===i.targetRuns&&o.samples.every(y=>Do(f,y))})}function Zs(i){const d=[];if(!Ze(i))return{ok:!1,issues:["Routing proof root must be a JSON object"]};if(i.version!==1&&d.push("Unsupported proof version"),(typeof i.node!="string"||!i.node.trim())&&d.push("Missing Node runtime version"),(typeof i.timestamp!="string"||!cv.test(i.timestamp))&&d.push("Invalid ISO timestamp"),dn(i.setupMs)||d.push("Invalid setupMs"),i.setupError!==null&&typeof i.setupError!="string"&&d.push("Invalid setupError"),(typeof i.targetRuns!="number"||!Number.isSafeInteger(i.targetRuns)||i.targetRuns<1)&&d.push("Invalid targetRuns"),i.verdict!=="PASS"&&i.verdict!=="INCOMPLETE"&&d.push("Verdict must be PASS or INCOMPLETE"),(!Array.isArray(i.errors)||i.errors.some(f=>typeof f!="string"))&&d.push("Invalid errors list"),Array.isArray(i.ledger)?vv(i.ledger)||d.push("Declared route policy ledger does not match core audit policy"):d.push("Invalid ledger array"),!Array.isArray(i.receipts))d.push("Invalid receipts array");else for(const f of i.receipts)if(!Ze(f)||f.event!=="bypass-blocked"||typeof f.host!="string"||!dn(f.decisionMs)){d.push("Malformed bypass receipt entry");break}if(!Array.isArray(i.sockets))d.push("Invalid sockets array");else{let f=!0;for(const o of i.sockets)if(!Ze(o)||!bv(o.phase)||typeof o.host!="string"||typeof o.port!="number"||!Number.isFinite(o.port)||!yv(o.kind)){d.push("Malformed observed socket entry"),f=!1;break}if(f){const o=i.sockets,y=o.find(B=>B.phase==="setup"&&B.port===9001&&B.kind==="gateway"),g=new Set(y?[`${Vm(y.host)}:9001`]:[]);o.some(B=>B.kind!==gv(B.host,B.port,B.phase,g))&&d.push("Observed socket classification does not match core audit rules")}}if(i.ip!==null&&(Ze(i.ip)?((typeof i.ip.host!="string"||!ki.includes(i.ip.host))&&d.push("Invalid ip.host echo service"),(typeof i.ip.direct!="string"||!Nm.test(i.ip.direct))&&d.push("Invalid ip.direct HMAC digest"),(typeof i.ip.viaNym!="string"||!Nm.test(i.ip.viaNym))&&d.push("Invalid ip.viaNym HMAC digest"),typeof i.ip.different!="boolean"?d.push("Invalid ip.different flag"):typeof i.ip.direct=="string"&&typeof i.ip.viaNym=="string"&&i.ip.different!==(i.ip.direct!==i.ip.viaNym)&&d.push("Inconsistent ip.different flag"),(!dn(i.ip.directMs)||!dn(i.ip.viaNymMs))&&d.push("Invalid ip latency timings"),typeof i.ip.deltaMs!="number"||!Number.isFinite(i.ip.deltaMs)?d.push("Invalid ip.deltaMs"):dn(i.ip.directMs)&&dn(i.ip.viaNymMs)&&i.ip.deltaMs!==i.ip.viaNymMs-i.ip.directMs&&d.push("Inconsistent ip.deltaMs calculation")):d.push("Invalid ip evidence object")),!Ze(i.flows))d.push("Missing flows map");else{const f=Object.keys(i.flows).filter(o=>!Pl.includes(o));f.length>0&&d.push(`Unexpected flow keys: ${f.join(", ")}`);for(const o of Pl){const y=i.flows[o];if(!Ze(y)){d.push(`Missing flow ${o}`);continue}if(!Array.isArray(y.samples))d.push(`Missing samples array for ${o}`);else{let g=!0;for(let B=0;B<y.samples.length;B+=1){const A=y.samples[B];if(!Ze(A)){d.push(`Malformed sample ${B+1} in ${o}`),g=!1;continue}dn(A.elapsedMs)||(d.push(`Invalid elapsedMs in ${o} sample ${B+1}`),g=!1),A.error!==null&&typeof A.error!="string"&&(d.push(`Invalid error field in ${o} sample ${B+1}`),g=!1),(!Array.isArray(A.requests)||!A.requests.every($m))&&d.push(`Invalid rpcRequests in ${o} sample ${B+1}`),A.error===null?Eo(o,A.result)||d.push(`Invalid nested result schema in ${o} sample ${B+1}`):A.result!==null&&A.result!==void 0&&(Eo(o,A.result)||d.push(`Malformed non-null result in ${o} sample ${B+1}`))}if(g){const B=y.samples.filter(S=>S.error===null).map(S=>S.elapsedMs),A=Sv(B);(y.p50Ms!==A.p50Ms||y.p95Ms!==A.p95Ms||y.deltaMs!==A.deltaMs)&&d.push(`Inconsistent percentiles for ${o}`)}}(!bo(y.p50Ms)||!bo(y.p95Ms)||!bo(y.deltaMs))&&d.push(`Invalid percentile numbers for ${o}`),y.directRpcMs!==null&&d.push(`Flow ${o} directRpcMs must be null (fail-closed)`)}}if(d.length===0){const f=i,o=Ym(f);f.verdict==="PASS"!==o&&d.push(f.verdict==="PASS"?"Proof claims PASS without satisfying all core audit invariants":"Proof claims INCOMPLETE despite satisfying all core PASS invariants")}return{ok:d.length===0,issues:d}}function jv(i){const d=new Set,f=Array.isArray(i?.samples)?i.samples:[];for(const y of f){const g=Array.isArray(y?.requests)?y.requests:[];for(const B of g)(B?.network==="bsc"||B?.network==="opbnb")&&d.add(B.network)}const o=[];return d.has("bsc")&&o.push("bsc"),d.has("opbnb")&&o.push("opbnb"),o}function Js(i){const d={};let f=0,o=0,y=0;const g=new Set,B=Ze(i?.flows)?i.flows:{},A=typeof i?.targetRuns=="number"&&Number.isSafeInteger(i.targetRuns)&&i.targetRuns>0?i.targetRuns:0;for(const C of Pl){const Z=B[C],q=Array.isArray(Z?.samples)?Z.samples:[],L=q.filter(he=>Do(C,he)),fe=L.length;o+=fe;for(const he of L)for(const xe of he.requests)y+=xe.methods.length;const ge=jv(Z);for(const he of ge)g.add(he);d[C]={completed:fe,total:q.length,targetRuns:A,networks:ge},fe===A&&fe>0&&q.length===A&&(f+=1)}const S=Array.isArray(i?.sockets)?i.sockets:[],M=Array.isArray(i?.receipts)?i.receipts:[],R=C=>Ze(C)&&typeof C.host=="string"&&typeof C.port=="number"&&Number.isFinite(C.port),b=S.filter(C=>Ze(C)&&(C.kind==="unexpected"||C.kind==="bypass")),H=[...new Set(S.filter(C=>R(C)&&C.phase==="setup"&&C.kind==="directory").map(C=>`${C.host}:${C.port}`))],ee=[...new Set(S.filter(C=>R(C)&&C.phase==="setup"&&C.kind==="gateway").map(C=>`${C.host}:${C.port}`))],K=[...new Set(S.filter(C=>R(C)&&C.phase==="baseline"&&C.kind==="baseline").map(C=>`${C.host}:${C.port}`))],te=S.filter(C=>Ze(C)&&C.phase==="app").length,P=[];g.has("bsc")&&P.push("bsc"),g.has("opbnb")&&P.push("opbnb");const Ce=M.map(C=>C?.decisionMs).filter(C=>dn(C)),Ae=Ce.length>0?Math.max(...Ce):null,W=!!(i?.ip&&i.ip.different&&i.ip.direct!==i.ip.viaNym),$=i?.verdict==="PASS"&&Ym(i);return{totalFlows:Pl.length,completedFlows:f,completedRuns:o,totalTargetRuns:A*Pl.length,totalRpcCalls:y,flowStats:d,unexpectedSockets:b,setupDirectorySockets:H,setupGatewaySockets:ee,postRunBaselineSockets:K,appPhaseSocketCount:te,observedChains:P,maxNodeDecisionMs:Ae,ipDifferent:W,isCompletePass:$}}async function Gm(i){const d=i instanceof Uint8Array?new Uint8Array(i):new Uint8Array(i),f=await globalThis.crypto.subtle.digest("SHA-256",d);return Array.from(new Uint8Array(f)).map(o=>o.toString(16).padStart(2,"0")).join("")}async function Ni(i){const d=new TextEncoder().encode(i);return Gm(d)}function Co(i,d=18,f=4){try{const o=BigInt(i),y=10n**BigInt(d),g=o/y,B=o%y,A=g.toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");if(f<=0)return A;const S=B.toString().padStart(d,"0").slice(0,f);return`${A}.${S}`}catch{return"0"}}function Ai(i,d=18){try{const f=BigInt(i),o=10n**BigInt(d),y=Number(f/(o/100n))/100;return y>=1e6?`${(y/1e6).toFixed(2)}M`:y>=1e4?`${Math.round(y).toLocaleString("en-US")}`:y>=100?y.toLocaleString("en-US",{maximumFractionDigits:2}):Co(i,d,4)}catch{return"0"}}function _l(i,d=6,f=4){return f<=0?i.length<=d?i:`${i.slice(0,d)}...`:i.length<=d+f+3?i:`${i.slice(0,d)}...${i.slice(-f)}`}function Ht(i,d=0){return i==null||Number.isNaN(i)?"Blocked by design":`${i.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d})} ms`}function Xm(i,d=2){return i==null||Number.isNaN(i)?"—":`${(i/1e3).toFixed(d)}s`}function fn(i,d=2){if(i==null||Number.isNaN(i))return"—";const f=10**-d;return i<f?`<${f.toFixed(d)} ms`:`${i.toFixed(d)} ms`}function Xs(i){try{return BigInt(i).toLocaleString("en-US")}catch{return i}}function _v(i,d,f,o){const y=Js(i),g=b=>b===null?"—":b.toFixed(2),B=Math.max(o?.totalSessionBlocks??d.length,d.length),A=Pl.map(b=>{const H=i?.flows?.[b],K=(Array.isArray(H?.samples)?H.samples:[]).filter(te=>Do(b,te)).length;return`| ${b} | ${K} / ${i.targetRuns} | ${g(H?.p50Ms??null)} | ${g(H?.p95Ms??null)} | ${g(H?.deltaMs??null)} |`});let S;o?.shaStatus==="error"?S=`Proof Bundle SHA-256: computation error in browser (expected \`${ft}\`)`:f===null?S=`Proof Bundle SHA-256: not computed yet (expected \`${ft}\`)`:f===ft?S=`Proof Bundle SHA-256: \`${f}\` (verified match in browser)`:S=`Proof Bundle SHA-256: \`${f}\` (MISMATCH: expected \`${ft}\`)`;const M=[];if(o?.matrixStatus||o?.lastTargetReport){const b=zo(o?.matrixStatus,o?.lastTargetReport);b.markdownLine&&M.push(b.markdownLine)}return["# VeilRPC combined routing report (saved Node audit + browser session)","",`**${i.verdict}** | Saved Node run ${i.timestamp} | Node ${i.node}`,"",`Tunnel setup took ${g(i.setupMs)} ms${i.setupError?` (setupError: ${i.setupError})`:""}.`,S,"","## Declared route policy (allowed candidates)","",...i.ledger.map(b=>`- ${b.route} | ${b.destination} — ${b.reason}`),"","## Observed Node TCP sockets (main-thread diagnostics)","",`Pre-tunnel bootstrap (setup phase): directory ${y.setupDirectorySockets.join(", ")||"none"}; entry gateway ${y.setupGatewaySockets.join(", ")||"none"}.`,`App phase clearnet sockets observed: ${y.appPhaseSocketCount}. Post-run IP comparison (baseline phase): ${y.postRunBaselineSockets.join(", ")||"none"}.`,"",...i.sockets.length>0?i.sockets.map(b=>`- ${b.phase} | ${b.host}:${b.port} | ${b.kind}`):["- No sockets recorded in this proof."],"","## Source IP comparison (single post-run echo, n=1)","",...i.ip?[`Same service at https://${i.ip.host} | addresses ${i.ip.different?"differ":"match"}`,`- Direct ${g(i.ip.directMs)} ms | ${i.ip.direct}`,`- Nym (single run) ${g(i.ip.viaNymMs)} ms | ${i.ip.viaNym}`,`- Nym minus direct ${g(i.ip.deltaMs)} ms`,"","Fingerprints use HMAC-SHA256 with one discarded random key per run. Repeat the check to verify. Exit ownership is unverified."]:["No matched IP evidence in this saved Node run."],"","## Bypass checks (saved Node audit)","",...i.receipts.length>0?i.receipts.map(b=>`- ${b.event} | ${b.host} | ${fn(b.decisionMs,4)} decision`):["- No Node bypass receipts recorded."],"","## Browser fail-closed guard receipts (this browser session)","",`Total browser session blocks: ${B} (recent buffer: ${d.length} retained, max ${iv}).`,...M,...d.length>0?d.map(b=>`- ${b.event} | ${b.api} | ${b.host} | ${fn(b.decisionMs,4)} (${b.timestamp})`):["- No interactive browser bypass simulation triggered yet in this session."],"","In this browser session, installed wrappers on available global fetch, XMLHttpRequest.open, navigator.sendBeacon, and EventSource APIs block configured RPC hosts fail-closed (no live browser Nym tunnel is opened here). In the saved Node audit run, net.client.socket additionally observed TCP attempts on the main thread; reused sockets, worker threads, UDP, and OS DNS are outside that check.","","## Successful flow latency in ms (saved Node audit)","","| Flow | Completed / requested | p50 | p95 | Delta p95 - p50 |","|---|---:|---:|---:|---:|",...A,"",`Nearest rank on completed runs only (${i.targetRuns} requested per flow; for n=3 completed runs, p95 equals the maximum). In this saved Node audit run, observed BNB Chain RPC requests routed through Nym while direct RPC baselines were blocked fail-closed; only ${i.ip?.host??"the configured echo host"} had a post-run direct clearnet comparison.`,"","Empty EIP-1967 implementation/admin slots and 2-block log windows do not establish complete contract safety. DeFi quote gas is an unsigned latest-state estimate."].join(`
`)+`
`}const Ev={wallet_metadata_shield:"Wallet Shield",defi_quote_simulation:"DeFi Quote",contract_safety_agent:"Contract Agent"};function Cv(i,d){const f=d.includes("bsc"),o=d.includes("opbnb");return f&&o?{label:"BSC + opBNB RPC",ariaChain:"BNB Smart Chain (56) and opBNB (204) RPC"}:o&&!f?{label:"opBNB 204 RPC",ariaChain:"opBNB (204) RPC"}:i==="contract_safety_agent"?{label:"BSC + opBNB RPC",ariaChain:"BNB Smart Chain (56) and opBNB (204) RPC"}:{label:"BSC 56 RPC",ariaChain:"BNB Smart Chain (56) RPC"}}const Jn=[84,244,404,564,724,884,1044];function Av({proof:i,activeFlow:d,leakFlashKey:f,lastReceipt:o,totalBlockedCount:y,ssotValid:g=!0,shaStatus:B="verified"}){const A=Q.useMemo(()=>g?Zs(i):{ok:!1,issues:["Proof Bundle validation failed"]},[i,g]),S=g&&A.ok,M=Q.useMemo(()=>S?Js(i):null,[S,i]);if(!S||!M)return u.jsx("div",{className:"topology-card",children:u.jsxs("div",{className:"inspector-status-banner inspector-status-banner-warn",role:"alert",children:[u.jsx(Kn,{className:"status-icon"}),u.jsx("span",{children:"Saved Node proof bundle failed structural validation. Topology rendering halted."})]})});const R=i.flows[d],b=M.flowStats[d]?.networks??[],H=Cv(d,b),ee=f>0,K=Ev[d],te=S&&i.verdict==="PASS"&&M.isCompletePass&&B==="verified",P=B==="mismatch"?"Digest mismatch":B==="error"?"Hash unavailable":B==="checking"?"Verifying digest":te?"2026-12-16 live capture":i.verdict,Ce=R.p50Ms!==null?`p50 ${Xm(R.p50Ms,2)}`:"No completed run",Ae=[{x:Jn[0],label:"Client App"},{x:Jn[1],label:"Entry Gateway"},{x:Jn[2],label:"Mix L1"},{x:Jn[3],label:"Mix L2"},{x:Jn[4],label:"Mix L3"},{x:Jn[5],label:"Exit / IPR"},{x:Jn[6],label:H.label}],W=o?`Direct Clearnet RPC — Blocked in ${fn(o.decisionMs,2)} (${y} total)`:`Direct Clearnet RPC — Blocked in ${fn(M.maxNodeDecisionMs,3)}`;return u.jsxs("div",{className:"topology-card",children:[u.jsxs("div",{className:"topology-caption tabular",children:[u.jsx("span",{className:"topology-caption-accent",children:Ce}),u.jsx("span",{className:"caption-divider","aria-hidden":"true"}),u.jsx("span",{children:K}),u.jsx("span",{className:"caption-divider","aria-hidden":"true"}),u.jsx("span",{children:P})]}),u.jsx("div",{className:"topology-canvas",children:u.jsxs("svg",{className:"topology-svg",viewBox:"0 0 1128 198",role:"img","aria-label":`5-hop Nym Sphinx mixnet routing diagram for ${K} (${Ce}) with fail-closed clearnet bypass deflection to ${H.ariaChain}`,children:[u.jsxs("defs",{children:[u.jsx("marker",{id:"arrow-emerald",viewBox:"0 0 10 10",refX:"8",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto",children:u.jsx("path",{d:"M 1.5 2 L 8 5 L 1.5 8",fill:"none",className:"svg-stroke-emerald",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})}),u.jsx("marker",{id:"arrow-rose",viewBox:"0 0 10 10",refX:"8",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto",children:u.jsx("path",{d:"M 1.5 2 L 8 5 L 1.5 8",fill:"none",className:"svg-stroke-rose",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})})]}),Jn.slice(0,-1).map(($,C)=>{const Z=Jn[C+1];return u.jsx("line",{x1:$+29,y1:"62",x2:Z-31,y2:"62",className:"svg-line-emerald",markerEnd:"url(#arrow-emerald)"},$)}),u.jsxs("g",{className:"sphinx-rail","aria-hidden":"true",children:[u.jsx("circle",{cx:"84",cy:"62",r:"3.4",className:"sphinx-packet sphinx-packet-a"}),u.jsx("circle",{cx:"84",cy:"62",r:"3.4",className:"sphinx-packet sphinx-packet-b"})]}),Ae.map($=>u.jsxs("g",{transform:`translate(${$.x}, 62)`,children:[u.jsx("circle",{r:"22",className:"svg-hop-circle"}),u.jsx("text",{x:"0",y:"45",textAnchor:"middle",className:"svg-hop-label",children:$.label})]},$.label)),u.jsx("path",{d:"M 84 126 L 84 140 Q 84 148 92 148 L 544 148",fill:"none",className:ee?"svg-bypass-line svg-bypass-line-hot":"svg-bypass-line"}),u.jsx("line",{x1:"556",y1:"158",x2:"572",y2:"138",className:ee?"svg-bypass-slash svg-bypass-slash-hot":"svg-bypass-slash"}),u.jsx("path",{d:"M 584 148 L 1036 148 Q 1044 148 1044 140 L 1044 128",fill:"none",className:ee?"svg-bypass-line svg-bypass-line-hot":"svg-bypass-line",markerEnd:"url(#arrow-rose)"}),ee&&u.jsx("circle",{cx:"84",cy:"130",r:"3.8",className:"leak-deflect-packet","aria-hidden":"true"},f),u.jsx("text",{x:"564",y:"182",textAnchor:"middle",className:ee?"svg-blocked-text svg-blocked-text-hot":"svg-blocked-text",children:W})]})})]})}const Qm=["WBNB","USDT","USDC","CAKE"],Zm=[0,5e3,1e4],Ho=(1n<<256n)-1n,Mv="Fetching all 4 tokens in one snapshot exposes the 4-token bundle up front (more upfront scope than a 1-token read) so switching assets and thresholds stays strictly on-device with 0 extra requests. No revoke transaction is sent.";function Tv(i,d){return{owner:i.owner,spender:i.spender,blockNumber:i.blockNumber,nativeWei:i.nativeWei,timestamp:d,source:"saved-node-audit",sourceLabel:"Saved Node audit (2026-12-16, BSC 56)",assets:i.assets}}const Mi={owner:"0x8894e0a0c962cb723c1976a4421c95949be2d4e3",spender:"0x10ed43c718714eb63d5aa57b78b54704e256024e",blockNumber:"139639432",nativeWei:"3099209610589695998",timestamp:"Offline synthetic fixture",source:"synthetic-unlimited-example",sourceLabel:"Synthetic approval fixture (offline example)",assets:[{symbol:"WBNB",address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",balance:"3000000000000000000",allowance:"0",risk:"none"},{symbol:"USDT",address:"0x55d398326f99059ff775485246999027b3197955",balance:"0",allowance:"250000000000000000000",risk:"above current balance"},{symbol:"USDC",address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",balance:"1000000000000000000000",allowance:"500000000000000000000",risk:"active"},{symbol:"CAKE",address:"0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82",balance:"3000000000000000000",allowance:Ho.toString(),risk:"unlimited"}]};function Jm(i,d,f){if(!Number.isInteger(f)||f<0||f>1e4)throw new RangeError("thresholdBps must be an integer between 0 and 10000");const o=i.assets.find(M=>M.symbol===d);if(!o)throw new Error(`Unknown asset symbol: ${d}`);const y=BigInt(o.balance),g=BigInt(o.allowance);let B,A,S;return g===0n?(B="none",A="No allowance",S="Allowance is 0; PancakeSwap V2 router has no spend permission."):g===Ho?(B="unlimited",A="Unlimited approval",S="Allowance equals uint256.max (unbounded spender exposure)."):y===0n&&g>0n?(B="zero-balance-exposure",A="Zero-balance approval",S="Positive allowance remains active on a zero-balance token."):g*10000n>y*BigInt(f)?(B="above-threshold",A="Above threshold",S=`Allowance exceeds ${(f/100).toFixed(0)}% (${f} bps) of token balance.`):(B="within-threshold",A="Within threshold",S=`Active allowance is at or below ${(f/100).toFixed(0)}% (${f} bps) of balance.`),{symbol:o.symbol,address:o.address,spender:i.spender,blockNumber:i.blockNumber,balance:y.toString(),allowance:g.toString(),thresholdBps:f,status:B,statusLabel:A,flagged:B!=="none"&&B!=="within-threshold",reason:S}}function kv(i){const d=BigInt(i);if(d===0n)return"0";if(d===Ho)return"uint256.max (unlimited)";const f=d/10n**18n,o=(d%10n**18n).toString().padStart(18,"0").slice(0,2);return`${f.toLocaleString("en-US")}.${o}`}const Km=`{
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
`,Im=`{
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
`,Fm=`{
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
`,jm="VeilRPC/Hardened/1",_m="VeilRPC/LocalReview/1",Ao=4096,Bv={wallet_metadata_shield:2,defi_quote_simulation:3,contract_safety_agent:4},Pm="0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5",Ov="c2c122c14a0b40a6d910cc127f5f001bdb7a49213836ff6f9e9107cc562beb58",Rv="c7c7925a2c1fed317877ec190443e5ea9d39e30c46499045cdbc9251aff33f18",zv="e8c036c2fba43e104b05c37de984bda61b9de3300f44af14ada6f85cb7d1bc2f",Em=/^[0-9a-f]{64}$/,Dv=new Set(["wallet_metadata_shield","defi_quote_simulation","contract_safety_agent"]),Hv=new Set(["setup","ready","jitter","send","http","jsonrpc","timeout","aborted","worker-exit"]),Uv=["directory","gateway","baseline","bypass","unknown"];function on(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}function Ye(i,d){return Object.prototype.hasOwnProperty.call(i,d)}function ut(i){return typeof i=="number"&&Number.isSafeInteger(i)&&i>=0}function gn(i){return typeof i=="number"&&Number.isSafeInteger(i)&&i>=1}function Ys(i){return typeof i=="number"&&Number.isFinite(i)&&i>=0}function qv(i,d=Ao){let f=d;for(;f<i;)f*=2;return f}function Lv(i){if(i.length===0)return{p50Ms:null,p95Ms:null,deltaMs:null};const d=[...i].sort((g,B)=>g-B),f=g=>d[Math.ceil(g*d.length)-1]??null,o=f(.5),y=f(.95);return{p50Ms:o,p95Ms:y,deltaMs:o===null||y===null?null:y-o}}function Vv(i,d=Pm){let f;try{f=JSON.parse(i)}catch{return{ok:!1,document:null,issues:["Invalid LocalReview JSON syntax"]}}const o=[];return on(f)?(f.schema!==_m&&o.push(`Expected schema "${_m}"`),f.source!=="offline-scripted"&&o.push('Expected source="offline-scripted"'),(!on(f.parentProof)||f.parentProof.file!=="routing_proof.json"||f.parentProof.sha256!==d)&&o.push("LocalReview parentProof.sha256 mismatch against pinned routing proof"),(!gn(f.combinationsEvaluated)||!gn(f.assetsCount))&&o.push("Invalid combinationsEvaluated or assetsCount"),(!ut(f.postSelectionExtraRpcCalls)||!ut(f.postSelectionExtraAdapterSends)||!ut(f.postSelectionExtraNativeFetches)||!ut(f.postSelectionExtraSocketEvents))&&o.push("Invalid postSelectionExtra* counters"),(!on(f.positiveControl)||!gn(f.positiveControl.injectedReadsPerSelection)||!ut(f.positiveControl.observedExtraReads)||typeof f.positiveControl.zeroEmissionCheckFailedAsExpected!="boolean")&&o.push("Invalid positiveControl object"),o.length>0?{ok:!1,document:null,issues:o}:{ok:!0,document:f,issues:[]}):{ok:!1,document:null,issues:["LocalReview root must be an object"]}}function Cm(i,d){const f="Finite-sample distinguishability over these example flows only; not a real network classifier accuracy, packet uniformity, or anonymity metric.";if(i.length===0)return{mode:d,numerator:0,denominator:0,ratio:0,label:"0/0",groups:[],disclaimer:f};const o=new Map;for(const B of i){const A=[...new Set(B.bodyBytes)].sort((R,b)=>R-b),S=d==="body-size-only"?`body ${A.join("/")} B`:`body ${A.join("/")} B, ${B.bodyBytes.length} POSTs`;let M=o.get(S);M||(M=new Map,o.set(S,M)),M.set(B.flow,(M.get(B.flow)??0)+1)}let y=0;const g=[];for(const[B,A]of o.entries()){let S=0;const M=[];for(const[R,b]of A.entries())M.push(R),b>S&&(S=b);y+=S,g.push({key:B,flows:M.sort(),maxFreq:S})}return{mode:d,numerator:y,denominator:i.length,ratio:y/i.length,label:`${y}/${i.length}`,groups:g,disclaimer:f}}function Mo(i,d={}){const f=d.expectedParentSha256??Pm,o=d.expectedCompanionSha256??Ov,y=U=>({ok:!1,document:null,computedVerdict:"FAIL",claimedVerdict:null,consistentWithClaim:!1,sentAttempts:0,unsentAttempts:0,totalUniqueBatchReads:0,totalAttemptPosts:0,allSent4096ZeroSpread:!1,bodySizeSpreadBytes:null,forbiddenSocketCount:0,totalGuardBlocks:0,partialCoverageCount:0,priorFailureCount:0,issues:[U],flowDistinguishabilityInputs:[]});let g;try{g=JSON.parse(i)}catch{return y("Invalid JSON syntax")}if(!on(g)||g.schema!==jm)return y(`Expected schema "${jm}"`);if(g.source!=="live-node"&&g.source!=="offline-scripted")return y("Invalid source field (expected live-node or offline-scripted)");if(!Array.isArray(g.attempts)||!on(g.flows))return y("Missing attempts array or flows summary");const B=g.verdict==="PASS"||g.verdict==="FAIL"||g.verdict==="UNKNOWN"?g.verdict:null;if(!B)return y("Invalid verdict field");const A=g,S=[],M=[],R=[];!on(g.parentProof)||g.parentProof.file!=="routing_proof.json"||typeof g.parentProof.sha256!="string"||!Em.test(g.parentProof.sha256)?S.push("Invalid parentProof metadata"):g.parentProof.sha256!==f&&S.push(`parentProof.sha256 mismatch (${g.parentProof.sha256} != expected ${f})`),!on(g.hardeningCompanion)||g.hardeningCompanion.file!=="privacy_hardening_proof.json"||typeof g.hardeningCompanion.sha256!="string"||!Em.test(g.hardeningCompanion.sha256)?S.push("Invalid hardeningCompanion metadata"):g.hardeningCompanion.sha256!==o&&S.push(`hardeningCompanion.sha256 mismatch (${g.hardeningCompanion.sha256} != expected ${o})`);let b=0,H=Number.POSITIVE_INFINITY,ee=!1;!on(g.jitterTargetMs)||!Ye(g.jitterTargetMs,"minMs")||!Ye(g.jitterTargetMs,"maxMs")||!ut(g.jitterTargetMs.minMs)||!ut(g.jitterTargetMs.maxMs)||g.jitterTargetMs.maxMs<g.jitterTargetMs.minMs?S.push("Invalid jitterTargetMs range"):(b=g.jitterTargetMs.minMs,H=g.jitterTargetMs.maxMs,ee=!0);let K=0,te=0,P=0,Ce=0,Ae=0,W=0;const $=[];let C=!0;const Z=new Map,q=new Map,L=new Map,fe=new Map,ge=new Map,he=new Map,xe=new Map,Je=new Map;for(let U=0;U<A.attempts.length;U++){const E=A.attempts[U];if(!on(E)){S.push(`Attempt #${U+1} is not an object`);continue}const h=E;if(!(Ye(h,"runIndex")&&gn(h.runIndex)&&Ye(h,"flow")&&typeof h.flow=="string"&&Dv.has(h.flow)&&Ye(h,"batchIndex")&&gn(h.batchIndex)&&Ye(h,"attemptIndex")&&gn(h.attemptIndex)&&Ye(h,"network")&&(h.network==="bsc"||h.network==="opbnb")&&Ye(h,"reads")&&gn(h.reads)&&Ye(h,"routeAlias")&&typeof h.routeAlias=="string"&&h.routeAlias.length>=1&&h.routeAlias.length<=48&&Ye(h,"requestedJitterMs")&&ut(h.requestedJitterMs)&&Ye(h,"actualJitterMs")&&Ys(h.actualJitterMs)&&Ye(h,"setupRelMs")&&(h.setupRelMs===null||Ys(h.setupRelMs))&&Ye(h,"sendRelMs")&&(h.sendRelMs===null||Ys(h.sendRelMs))&&Ye(h,"completeRelMs")&&Ys(h.completeRelMs)&&Ye(h,"sent")&&typeof h.sent=="boolean"&&Ye(h,"compactBytes")&&(h.compactBytes===null||ut(h.compactBytes))&&Ye(h,"expectedBucket")&&(h.expectedBucket===null||ut(h.expectedBucket))&&Ye(h,"bodyBytes")&&(h.bodyBytes===null||ut(h.bodyBytes))&&Ye(h,"paddingValid")&&(h.paddingValid===null||typeof h.paddingValid=="boolean")&&Ye(h,"responseBytes")&&(h.responseBytes===null||ut(h.responseBytes))&&Ye(h,"httpStatus")&&(h.httpStatus===null||ut(h.httpStatus)&&h.httpStatus>=100&&h.httpStatus<=599)&&Ye(h,"rpcOk")&&(h.rpcOk===null||typeof h.rpcOk=="boolean")&&Ye(h,"failureStage")&&(h.failureStage===null||typeof h.failureStage=="string"&&Hv.has(h.failureStage)))){S.push(`Attempt #${U+1} missing required key(s) or has invalid structural fields`);continue}const Y=`${E.flow}:${E.runIndex}:${E.batchIndex}`,I=`${E.flow}:${E.runIndex}`,se=Z.get(Y)??[];se.push(E),Z.set(Y,se);let re=ge.get(E.flow);re||(re=new Set,ge.set(E.flow,re)),re.add(E.runIndex);let me=he.get(I);me||(me=new Set,he.set(I,me)),me.add(E.batchIndex),ee&&(E.requestedJitterMs<b||E.requestedJitterMs>H)&&S.push(`Attempt #${U+1} (${Y}#${E.attemptIndex}) requestedJitterMs=${E.requestedJitterMs} outside configured jitterTargetMs [${b}..${H}]`),E.requestedJitterMs>0&&E.actualJitterMs<=0&&S.push(`Attempt #${U+1} (${Y}#${E.attemptIndex}) requestedJitterMs=${E.requestedJitterMs} ms but recorded non-positive actualJitterMs=${E.actualJitterMs} ms`);let F=q.get(E.flow);F||(F=new Map,q.set(E.flow,F));const ce=F.get(Y);ce!==void 0&&ce!==E.reads?S.push(`Attempt #${U+1} (${Y}) inconsistent reads across retries`):F.set(Y,E.reads);const ye=E.httpStatus!==null&&(E.httpStatus<200||E.httpStatus>=300),je=E.failureStage!==null||E.rpcOk===!1||ye;if(je){let tt=xe.get(E.flow);tt||(tt=new Set,xe.set(E.flow,tt)),tt.add(E.runIndex)}if(E.sent){if(K++,L.set(E.flow,(L.get(E.flow)??0)+1),E.bodyBytes===null||E.compactBytes===null||E.expectedBucket===null||E.paddingValid===null)M.push(`Attempt #${U+1} missing body-byte measurement`),C=!1;else if(!ut(E.bodyBytes)||!ut(E.compactBytes)||!ut(E.expectedBucket)||typeof E.paddingValid!="boolean")S.push(`Attempt #${U+1} malformed body-byte fields`),C=!1;else{if($.push(E.bodyBytes),E.runIndex===1&&E.attemptIndex===1){const _t=fe.get(E.flow)??[];_t.push(E.bodyBytes),fe.set(E.flow,_t)}const tt=qv(E.compactBytes,Ao);(E.expectedBucket!==tt||!E.paddingValid||E.bodyBytes!==E.expectedBucket)&&(S.push(`Attempt #${U+1} invalid padding or bucket (${E.bodyBytes} B vs ${tt} B)`),C=!1)}E.httpStatus===null&&E.failureStage===null&&S.push(`Attempt #${U+1} marked sent=true without httpStatus or failureStage`),ye?(S.push(`Attempt #${U+1} recorded non-2xx HTTP status (${E.httpStatus})`),E.rpcOk===!0&&S.push(`Attempt #${U+1} contradicts non-2xx HTTP ${E.httpStatus} with rpcOk=true`)):E.httpStatus!==null&&E.rpcOk===null&&E.failureStage===null&&S.push(`Attempt #${U+1} recorded HTTP ${E.httpStatus} without rpcOk or failureStage`),E.rpcOk===!1&&S.push(`Attempt #${U+1} recorded rpcOk=false`),E.failureStage!==null&&(S.push(`Attempt #${U+1} failed at stage "${E.failureStage}"`),E.rpcOk===!0&&S.push(`Attempt #${U+1} contradicts failureStage="${E.failureStage}" with rpcOk=true`))}else te++,E.bodyBytes!==null&&S.push(`Attempt #${U+1} marked sent=false with non-null bodyBytes`),E.httpStatus!==null&&S.push(`Attempt #${U+1} marked sent=false with non-null httpStatus`),E.rpcOk===!0&&S.push(`Attempt #${U+1} marked sent=false with rpcOk=true`),E.failureStage===null?S.push(`Attempt #${U+1} marked sent=false without failureStage`):S.push(`Attempt #${U+1} unsent failure at stage "${E.failureStage}"`);je&&W++;const oe=E.workerObservation;if(!on(oe)||!on(oe.socketCounts)){S.push(`Attempt #${U+1} missing or malformed workerObservation`),Ae++;continue}const Ne=oe.socketCounts,Me=Uv.filter(tt=>!Object.prototype.hasOwnProperty.call(Ne,tt)||!ut(Ne[tt]));if(Me.length>0){S.push(`Attempt #${U+1} missing or invalid socketCounts key(s): ${Me.join(", ")}`);continue}const ve=oe;if(!Ye(ve,"sawStart")||typeof oe.sawStart!="boolean"||!Ye(ve,"sawFinal")||typeof oe.sawFinal!="boolean"||!Ye(ve,"workerCleanExit")||typeof oe.workerCleanExit!="boolean"||!Ye(ve,"guardBlocks")||!ut(oe.guardBlocks)||!Ye(ve,"coverage")||oe.coverage!=="complete"&&oe.coverage!=="partial"&&oe.coverage!=="unobserved"){S.push(`Attempt #${U+1} malformed workerObservation flags`);continue}if(Ye(ve,"workerThreadId")&&ve.workerThreadId!==void 0&&ve.workerThreadId!==null&&!gn(ve.workerThreadId)){S.push(`Attempt #${U+1} has invalid workerThreadId (${String(ve.workerThreadId)}; expected integer >= 1 or null)`);continue}Ce+=oe.guardBlocks;const et=Ne.bypass+Ne.unknown;if(P+=et,et>0&&S.push(`Attempt #${U+1} observed ${et} forbidden socket(s)`),oe.guardBlocks>0&&S.push(`Attempt #${U+1} recorded ${oe.guardBlocks} LeakGuard block(s)`),oe.coverage==="partial"||!oe.sawFinal?(Ae++,M.push(`Attempt #${U+1} incomplete worker observation (coverage=${oe.coverage}, sawFinal=${oe.sawFinal})`)):oe.coverage==="unobserved"?(Ae++,M.push(`Attempt #${U+1} missing worker socket observation`)):!oe.sawStart||!oe.workerCleanExit?S.push(`Attempt #${U+1} claims coverage="complete" with sawStart=${oe.sawStart}, workerCleanExit=${oe.workerCleanExit}`):gn(oe.workerThreadId)||S.push(`Attempt #${U+1} claims coverage="complete" without valid workerThreadId >= 1 (got ${String(oe.workerThreadId)})`),oe.coverage==="complete"&&gn(oe.workerThreadId)){const tt=Je.get(oe.workerThreadId);tt!==void 0?S.push(`Attempt #${U+1} reuses duplicate workerThreadId=${oe.workerThreadId} already recorded on Attempt #${tt}`):Je.set(oe.workerThreadId,U+1)}E.sent===!0&&E.httpStatus===200&&E.rpcOk===!0&&oe.coverage==="complete"&&(E.responseBytes===0?S.push(`Attempt #${U+1} recorded responseBytes=0 on a successful HTTP 200 JSON-RPC response`):E.responseBytes===null&&M.push(`Attempt #${U+1} missing responseBytes measurement (null) on a successful HTTP 200 JSON-RPC response`))}for(const[U,E]of Z.entries()){const h=[...E].sort((O,Y)=>O.attemptIndex-Y.attemptIndex);for(let O=0;O<h.length;O++)if(h[O].attemptIndex!==O+1){M.push(`Attempt sequence gap or duplicate in ${U}`);break}if(h.length>1)for(let O=0;O<h.length-1;O++){const Y=h[O];Y.rpcOk===!0&&Y.failureStage===null&&S.push(`Batch ${U} retried after passing attempt #${Y.attemptIndex}`)}}let ke=0,ne=0;const T=["wallet_metadata_shield","defi_quote_simulation","contract_safety_agent"];for(const U of T){const E=A.flows[U];if(!on(E)||!Array.isArray(E.succeededDurationsMs)||!gn(E.runsRequested)||!ut(E.runsSucceeded)||!ut(E.runsFailed)||!ut(E.runsAborted)){S.push(`Flow ${U} summary malformed`);continue}const h=E.runsSucceeded+E.runsFailed+E.runsAborted;h!==E.runsRequested&&S.push(`Flow ${U} run count mismatch (${E.runsSucceeded}+${E.runsFailed}+${E.runsAborted}=${h} != ${E.runsRequested})`);const O=Lv(E.succeededDurationsMs);(E.p50Ms!==O.p50Ms||E.p95Ms!==O.p95Ms||E.deltaMs!==O.deltaMs)&&S.push(`Flow ${U} percentiles do not match succeededDurationsMs`),(!Ys(E.runsSucceeded)||E.runsSucceeded!==E.succeededDurationsMs.length)&&S.push(`Flow ${U} runsSucceeded mismatch`);const Y=q.get(U);let I=0;if(Y)for(const ye of Y.values())I+=ye;const se=L.get(U)??0;ke+=I,ne+=se,E.uniqueBatchReads!==I&&S.push(`Flow ${U} uniqueBatchReads mismatch (${E.uniqueBatchReads} vs ${I})`),E.attemptPostCount!==se&&S.push(`Flow ${U} attemptPostCount mismatch (${E.attemptPostCount} vs ${se})`);const re=ge.get(U)??new Set,me=Bv[U],F=xe.get(U)??new Set;let ce=0;for(const ye of re){ye>E.runsRequested&&S.push(`Flow ${U} observed runIndex ${ye} exceeds runsRequested (${E.runsRequested})`);const oe=[...he.get(`${U}:${ye}`)??new Set].sort((Me,ve)=>Me-ve);let Ne=oe.length>0;for(let Me=0;Me<oe.length;Me++)if(oe[Me]!==Me+1){Ne=!1;break}Ne||S.push(`Flow ${U} run #${ye} has non-contiguous batchIndex sequence [${oe.join(",")}] (expected contiguous 1..${me})`),oe.some(Me=>Me>me)&&S.push(`Flow ${U} run #${ye} recorded batchIndex exceeding expected ${me} ([${oe.join(",")}])`),Ne&&oe.length===me?ce++:!F.has(ye)&&oe.length!==me&&S.push(`Flow ${U} run #${ye} recorded ${oe.length}/${me} expected batches ([${oe.join(",")}])`)}E.runsSucceeded>0&&re.size<E.runsSucceeded&&S.push(`Flow ${U} claims runsSucceeded=${E.runsSucceeded} with only ${re.size} run(s) recorded`),E.runsSucceeded>0&&ce<E.runsSucceeded&&S.push(`Flow ${U} claims runsSucceeded=${E.runsSucceeded} but only ${ce} run(s) have complete contiguous batches 1..${me}`),(E.runsFailed>0||E.runsAborted>0)&&K>0&&S.push(`Flow ${U} recorded non-zero failures/aborts (failed=${E.runsFailed}, aborted=${E.runsAborted})`)}K===0&&M.push("Zero sent samples recorded");const k=$.length>0?Math.max(...$)-Math.min(...$):null,V=K>0&&$.length===K&&C&&$.every(U=>U===Ao),ie=S.length>0?"FAIL":M.length>0?"UNKNOWN":"PASS",be=B===ie;be||R.push(`File claims ${B} but independent recomputation yields ${ie}`),R.push(...S,...M);const Ge=T.filter(U=>(fe.get(U)?.length??0)>0).map(U=>({flow:U,bodyBytes:fe.get(U)}));return{ok:!0,document:A,computedVerdict:ie,claimedVerdict:B,consistentWithClaim:be,sentAttempts:K,unsentAttempts:te,totalUniqueBatchReads:ke,totalAttemptPosts:ne,allSent4096ZeroSpread:V,bodySizeSpreadBytes:k,forbiddenSocketCount:P,totalGuardBlocks:Ce,partialCoverageCount:Ae,priorFailureCount:W,issues:R,flowDistinguishabilityInputs:Ge}}const Am=Km,Wm=JSON.parse(Km),$v=Zs(Wm),yo=Wm,To=Im,kn=Mo(Im,{expectedParentSha256:ft}),Yv=Fm,Uo=Vv(Fm,ft),jl=Uo.document,rn={localReview:Rv,hardened:zv};function Gv({wallet:i,timestamp:d,browserSessionGuardBlocks:f=0}){const[o,y]=Q.useState("saved"),[g,B]=Q.useState("WBNB"),[A,S]=Q.useState(5e3),[M,R]=Q.useState(0),[b,H]=Q.useState(0),ee=Q.useRef(null);Q.useEffect(()=>{if(ee.current!==null){const C=Math.max(0,f-ee.current);C>0&&H(Z=>Z+C),ee.current=null}},[M,f]);const K=Q.useMemo(()=>o==="saved"?Tv(i,d):Mi,[o,i,d]),te=Q.useMemo(()=>Jm(K,g,A),[K,g,A]),P=()=>{ee.current=f,R(C=>C+1)},Ce=C=>{y(C),P()},Ae=C=>{B(C),P()},W=C=>{S(C),P()},$=Uo.ok&&jl?`Saved Node proof: ${jl.postSelectionExtraRpcCalls} post-fetch RPCs across ${jl.combinationsEvaluated} combinations`:"Saved Node proof: validation failed";return u.jsxs("section",{className:"local-review-panel","aria-label":"Offline post-fetch asset review",children:[u.jsxs("div",{className:"local-review-head",children:[u.jsx("h3",{className:"local-review-title",children:"Offline Asset Review"}),u.jsxs("span",{className:"local-zero-badge tabular",role:"status",children:["Current browser session: ",M," local switches, ",b," browser-guard RPC blocks"]})]}),u.jsx("p",{className:"local-review-proof-note tabular",children:$}),u.jsxs("div",{className:"local-review-source-row",role:"group","aria-label":"Snapshot source",children:[u.jsx("button",{type:"button",className:o==="saved"?"run-pill run-pill-active":"run-pill","aria-pressed":o==="saved",onClick:()=>Ce("saved"),children:"Saved Snapshot"}),u.jsx("button",{type:"button",className:o==="synthetic"?"run-pill run-pill-active":"run-pill","aria-pressed":o==="synthetic",onClick:()=>Ce("synthetic"),children:"Synthetic Approval Case"})]}),u.jsx("div",{className:"local-asset-row",role:"group","aria-label":"Select asset offline",children:Qm.map(C=>u.jsx("button",{type:"button",className:g===C?"local-chip local-chip-active":"local-chip","aria-pressed":g===C,onClick:()=>Ae(C),children:C},C))}),u.jsxs("div",{className:"local-threshold-row",role:"group","aria-label":"Allowance risk threshold",children:[u.jsx("span",{className:"local-threshold-label",children:"Threshold"}),u.jsx("div",{className:"run-pills",children:Zm.map(C=>u.jsxs("button",{type:"button",className:A===C?"run-pill run-pill-active":"run-pill","aria-pressed":A===C,onClick:()=>W(C),children:[C/100,"%"]},C))})]}),u.jsxs("dl",{className:"local-review-summary",children:[u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Asset verdict"}),u.jsx("dd",{className:te.flagged?"local-verdict-warn":"local-verdict-ok",children:te.statusLabel})]}),u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Balance / Allowance"}),u.jsxs("dd",{className:"tabular",children:[Ai(te.balance)," / ",kv(te.allowance)]})]}),u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Snapshot metadata"}),u.jsxs("dd",{className:"tabular",children:["Block ",Xs(K.blockNumber),", ",K.sourceLabel]})]}),u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Timestamp"}),u.jsx("dd",{className:"tabular",children:K.timestamp})]})]}),u.jsx("p",{className:"local-review-reason",children:te.reason}),u.jsx("p",{className:"local-review-tradeoff",children:Mv})]})}const Fl=Object.freeze(["fetch","XHR","sendBeacon","EventSource"]),vo=60,Xv=Object.freeze(["bsc-rpc.publicnode.com","opbnb-mainnet-rpc.bnbchain.org","bsc-dataseed.bnbchain.org","bsc-dataseed1.bnbchain.org","bsc-dataseed2.bnbchain.org","bsc-dataseed1.defibit.io","bsc-dataseed1.ninicoin.io","opbnb-rpc.publicnode.com"]),Il=Object.freeze(["https://bsc-rpc.publicnode.com/","https://opbnb-mainnet-rpc.bnbchain.org/"]);function Qa(i=Il.length){return{overall:"not_run",targets:[],blockedCalls:0,unsupportedCalls:0,errorCalls:0,totalChecks:i*Fl.length,maxDecisionMs:null,apiStates:{fetch:"not_run",XHR:"not_run",sendBeacon:"not_run",EventSource:"not_run"}}}function Mm(i,d){if(d.status==="verified")return i;const f=i.targets.length>0?i.targets.length:Il.length;return Qa(f)}function Bi(i){return i.trim().toLowerCase().replace(/\.+$/,"")}function qo(i){return!i||i.includes("..")?!1:/^(\[[0-9a-f:]+\]|[a-z0-9.-]+)$/.test(i)}function Qs(i){return typeof i=="string"?i:i instanceof URL?i.href:typeof Request<"u"&&i instanceof Request?i.url:String(i??"")}function Gs(i,d="https://veilrpc.local/"){try{const f=Qs(i).trim();if(!f)return null;const o=new URL(f,d);if(o.protocol!=="http:"&&o.protocol!=="https:"&&o.protocol!=="ws:"&&o.protocol!=="wss:")return null;const y=Bi(o.hostname);return qo(y)?y:null}catch{return null}}function Lo(i){const d=i.trim();if(!d||d.length>240||/[<>"'`\s]/.test(d)||d.startsWith("/")||d.startsWith("./")||d.startsWith("../"))return null;try{const o=/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(d)?d:"https://"+d,y=new URL(o);if(y.protocol!=="http:"&&y.protocol!=="https:")return null;const g=Bi(y.hostname);return!g||!g.includes(".")||!qo(g)?null:y.href}catch{return null}}function ko(i){const d=Lo(i);if(!d)return null;try{const f=Bi(new URL(d).hostname);return qo(f)?f:null}catch{return null}}function Qv(i){return/^0x[0-9a-fA-F]{40}$/.test(i.trim())}let Tm=0;function Zv(i,d,f,o){Tm+=1;const y=Math.max(0,performance.now()-o);return{id:`br-${Tm}-${Math.round(o*1e3)}`,event:"bypass-blocked",api:i,host:d,url:f,decisionMs:Number(y.toFixed(4)),timestamp:new Date().toISOString()}}function Jv(i=globalThis,d=[]){const f=new Set(Xv.map(Bi)),o=new Set;for(const W of d){const $=ko(W);$&&o.add($)}const y=[];let g=0;const B=new Set,A=()=>i.location?.href??"https://veilrpc.local/",S=W=>W!==null&&(f.has(W)||o.has(W)),M=(W,$,C,Z)=>{const q=Zv(W,$,C,Z);g+=1,y.unshift(q),y.length>vo&&(y.length=vo);for(const L of B)L(q);return q},R=i.fetch;if(typeof R=="function"){const W=($,C)=>{const Z=performance.now(),q=Qs($),L=Gs($,A());if(S(L)){const fe=M("fetch",L,q,Z);return Promise.reject(Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [fetch]: ${L}`),{receipt:fe,code:"VEILRPC_BYPASS_BLOCKED"}))}return R.call(i,$,C)};i.fetch=W}const b=i.XMLHttpRequest,H=b?.prototype?.open;if(b?.prototype&&typeof H=="function"){const W=function($,C,Z,q,L){const fe=performance.now(),ge=Qs(C),he=Gs(C,A());if(S(he)){const xe=M("XHR",he,ge,fe);throw Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [XHR]: ${he}`),{receipt:xe,code:"VEILRPC_BYPASS_BLOCKED"})}return H.call(this,$,C,Z??!0,q??null,L??null)};b.prototype.open=W}const ee=i.navigator,K=ee?.sendBeacon;ee&&typeof K=="function"&&(ee.sendBeacon=(W,$)=>{const C=performance.now(),Z=Qs(W),q=Gs(W,A());return S(q)?(M("sendBeacon",q,Z,C),!1):K.call(ee,W,$)});const te=i.EventSource;if(typeof te=="function"){const W=function($,C){const Z=performance.now(),q=Qs($),L=Gs($,A());if(S(L)){const fe=M("EventSource",L,q,Z);throw Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [EventSource]: ${L}`),{receipt:fe,code:"VEILRPC_BYPASS_BLOCKED"})}return new te($,C)};W.prototype=te.prototype,Object.defineProperties(W,{CONNECTING:{value:te.CONNECTING??0},OPEN:{value:te.OPEN??1},CLOSED:{value:te.CLOSED??2}}),i.EventSource=W}const P=async(W="https://bsc-rpc.publicnode.com/",$=Fl)=>{const C=Lo(W);if(!C)throw new Error("Invalid probe target URL");const Z=Gs(C,A());if(!Z||!S(Z))throw new Error("Target host is not in the fail-closed deny list");const q=[...new Set($)],L=[];for(const ne of q)if(ne==="fetch"){if(typeof i.fetch!="function"){L.push({api:ne,targetHost:Z,targetUrl:C,status:"unsupported",receipt:null,error:"fetch unavailable in this runtime"});continue}try{await i.fetch(C,{method:"POST",body:'{"jsonrpc":"2.0","method":"eth_blockNumber","id":1}'}),L.push({api:ne,targetHost:Z,targetUrl:C,status:"error",receipt:null,error:"Fail-closed breach: fetch was not blocked"})}catch(T){const k=T;k?.receipt&&k.receipt.api==="fetch"&&k.receipt.host===Z?L.push({api:ne,targetHost:Z,targetUrl:C,status:"blocked",receipt:k.receipt,error:null}):L.push({api:ne,targetHost:Z,targetUrl:C,status:"error",receipt:null,error:k?.message??"Unexpected fetch failure without guard receipt"})}}else if(ne==="XHR"){if(typeof i.XMLHttpRequest!="function"){L.push({api:ne,targetHost:Z,targetUrl:C,status:"unsupported",receipt:null,error:"XMLHttpRequest unavailable in this runtime"});continue}try{new i.XMLHttpRequest().open("POST",C,!0),L.push({api:ne,targetHost:Z,targetUrl:C,status:"error",receipt:null,error:"Fail-closed breach: XHR.open was not blocked"})}catch(T){const k=T;k?.receipt&&k.receipt.api==="XHR"&&k.receipt.host===Z?L.push({api:ne,targetHost:Z,targetUrl:C,status:"blocked",receipt:k.receipt,error:null}):L.push({api:ne,targetHost:Z,targetUrl:C,status:"error",receipt:null,error:k?.message??"Unexpected XHR failure without guard receipt"})}}else if(ne==="sendBeacon"){if(typeof i.navigator?.sendBeacon!="function"){L.push({api:ne,targetHost:Z,targetUrl:C,status:"unsupported",receipt:null,error:"navigator.sendBeacon unavailable in this runtime"});continue}try{const T=g,k=i.navigator.sendBeacon(C,'{"probe":"clearnet-leak"}'),V=y[0]??null;k?L.push({api:ne,targetHost:Z,targetUrl:C,status:"error",receipt:null,error:"Fail-closed breach: sendBeacon was not blocked"}):g>T&&V&&V.api==="sendBeacon"&&V.host===Z?L.push({api:ne,targetHost:Z,targetUrl:C,status:"blocked",receipt:V,error:null}):L.push({api:ne,targetHost:Z,targetUrl:C,status:"error",receipt:null,error:"sendBeacon returned false without producing a guard receipt"})}catch(T){const k=T;L.push({api:ne,targetHost:Z,targetUrl:C,status:"error",receipt:null,error:k?.message??"Unexpected sendBeacon error"})}}else if(ne==="EventSource"){if(typeof i.EventSource!="function"){L.push({api:ne,targetHost:Z,targetUrl:C,status:"unsupported",receipt:null,error:"EventSource unavailable in this runtime"});continue}try{new i.EventSource(C).close?.(),L.push({api:ne,targetHost:Z,targetUrl:C,status:"error",receipt:null,error:"Fail-closed breach: EventSource was not blocked"})}catch(T){const k=T;k?.receipt&&k.receipt.api==="EventSource"&&k.receipt.host===Z?L.push({api:ne,targetHost:Z,targetUrl:C,status:"blocked",receipt:k.receipt,error:null}):L.push({api:ne,targetHost:Z,targetUrl:C,status:"error",receipt:null,error:k?.message??"Unexpected EventSource failure without guard receipt"})}}const fe=L.filter(ne=>ne.status==="blocked"&&ne.receipt!==null),ge=fe.length,he=L.filter(ne=>ne.status==="unsupported").length,xe=L.filter(ne=>ne.status==="error").length,Je=fe.length>0?Math.max(...fe.map(ne=>ne.receipt.decisionMs)):null;let ke;return xe>0?ke="error":L.length>0&&ge===L.length?ke="verified":L.length>0&&he===L.length?ke="unsupported":ke="partial",{targetHost:Z,targetUrl:C,outcomes:L,blockedCount:ge,unsupportedCount:he,errorCount:xe,totalChecks:L.length,maxDecisionMs:Je,status:ke}};return{blockedHosts:()=>[...f,...o],receipts:()=>[...y],totalSessionBlocks:()=>g,receiptRetentionLimit:vo,addBlockedHost:W=>{const $=ko(W);return $?(f.has($)||o.add($),$):null},resetCustomHosts:()=>{o.clear()},clearReceipts:()=>{y.length=0,g=0},subscribe:W=>(B.add(W),()=>{B.delete(W)}),simulateLeak:async(W="https://bsc-rpc.publicnode.com/",$=Fl)=>{const C=await P(W,$),Z=C.outcomes.find(L=>L.status==="error");if(Z)throw new Error(Z.error??"Fail-closed guard check failed");const q=C.outcomes.map(L=>L.receipt).filter(L=>L!==null);if(q.length===0)throw new Error("No browser egress APIs were available to test");return q},probeTarget:P,probeMatrix:async(W,$=Fl)=>{const C=[...new Set(W)],Z=[...new Set($)],q=[];for(const T of C)q.push(await P(T,Z));const L=q.reduce((T,k)=>T+k.blockedCount,0),fe=q.reduce((T,k)=>T+k.unsupportedCount,0),ge=q.reduce((T,k)=>T+k.errorCount,0),he=q.reduce((T,k)=>T+k.totalChecks,0),xe=q.map(T=>T.maxDecisionMs).filter(T=>T!==null),Je=xe.length>0?Math.max(...xe):null,ke={fetch:"not_run",XHR:"not_run",sendBeacon:"not_run",EventSource:"not_run"};for(const T of Fl){const k=q.map(V=>V.outcomes.find(ie=>ie.api===T)).filter(V=>!!V);k.length===0?ke[T]="not_run":k.some(V=>V.status==="error")?ke[T]="error":k.every(V=>V.status==="blocked")?ke[T]="verified":k.every(V=>V.status==="unsupported")?ke[T]="unsupported":ke[T]="partial"}let ne;return he===0?ne="not_run":ge>0?ne="error":L===he?ne="verified":fe===he?ne="unsupported":ne="partial",{overall:ne,targets:q,blockedCalls:L,unsupportedCalls:fe,errorCalls:ge,totalChecks:he,maxDecisionMs:Je,apiStates:ke}},restore:()=>{R&&(i.fetch=R),b?.prototype&&H&&(b.prototype.open=H),ee&&K&&(ee.sendBeacon=K),te&&(i.EventSource=te)}}}function Kv(i){return!Array.isArray(i)&&typeof i=="object"&&i!==null&&"outcomes"in i}function Iv({proof:i,activeFlow:d,selectedRun:f,onSelectRun:o,onTestBypassHost:y,onResetCustom:g,onOpenReport:B,sha256Hex:A,shaStatus:S,hardenedShaStatus:M,localReviewShaStatus:R,ssotValid:b=!0,browserReceiptCount:H,totalSessionBlocks:ee}){const[K,te]=Q.useState("idle"),[P,Ce]=Q.useState(""),[Ae,W]=Q.useState(!1),[$,C]=Q.useState(null),Z=Q.useRef(null),q=Q.useRef(null),L=Q.useMemo(()=>b?Zs(i):{ok:!1,issues:["Proof Bundle validation failed"]},[i,b]),fe=b&&L.ok,ge=Q.useMemo(()=>fe?Js(i):null,[fe,i]),he=S??(A===null?"checking":A===ft?"verified":"mismatch"),xe=M??"checking",Je=ee??H,ke=fe?i.flows[d]:null,ne=ke?ke.samples.length:0,T=ne>0?Math.min(Math.max(0,f),ne-1):0,k=fe?i.flows.wallet_metadata_shield.samples[T]??i.flows.wallet_metadata_shield.samples[0]:void 0,V=fe?i.flows.defi_quote_simulation.samples[T]??i.flows.defi_quote_simulation.samples[0]:void 0,ie=fe?i.flows.contract_safety_agent.samples[T]??i.flows.contract_safety_agent.samples[0]:void 0,be=fe?d==="wallet_metadata_shield"?k?.result?.owner??null:d==="defi_quote_simulation"?V?.result?.pair??null:ie?.result?.[0]?.address??null:null;Q.useEffect(()=>{te("idle")},[be]),Q.useEffect(()=>{K==="manual"&&q.current&&(q.current.focus(),q.current.select())},[K]),Q.useEffect(()=>()=>{Z.current!==null&&window.clearTimeout(Z.current)},[]);const Ge=async()=>{if(!be)return;Z.current!==null&&(window.clearTimeout(Z.current),Z.current=null);const ye=navigator.clipboard?.writeText;if(typeof ye!="function"){te("manual");return}try{await ye.call(navigator.clipboard,be),te("copied"),Z.current=window.setTimeout(()=>{te("idle"),Z.current=null},1800)}catch{te("manual")}},U=async ye=>{const je=ye.trim();if(C(null),!je){C({tone:"error",message:"Enter a BSC/opBNB RPC host to test the browser guard, or a 42-character 0x address for format check."});return}if(Qv(je)){C({tone:"valid",message:`Address format check only: valid EVM address ${_l(je,8,6)}. No live RPC request was sent from this browser.`});return}const oe=Lo(je);if(!oe){C({tone:"error",message:"Unrecognized input. Enter an https:// RPC hostname or a 42-character 0x EVM address."});return}W(!0);try{const Ne=await y(oe),Me=ko(oe)??je;if(Kv(Ne)){const ve=Ne.maxDecisionMs!==null?` (max ${fn(Ne.maxDecisionMs,3)})`:"";Ne.status==="verified"?C({tone:"blocked",message:`Browser guard blocked ${Ne.blockedCount}/${Ne.totalChecks} APIs to ${Me}${ve}.`}):Ne.status==="partial"?C({tone:"error",message:`Partial browser guard check for ${Me}: ${Ne.blockedCount}/${Ne.totalChecks} blocked, ${Ne.unsupportedCount} unsupported${ve}.`}):Ne.status==="unsupported"?C({tone:"error",message:`Browser guard APIs unsupported in this runtime for ${Me} (0/${Ne.totalChecks} available).`}):C({tone:"error",message:`Browser guard check failed for ${Me}: ${Ne.errorCount} error(s), ${Ne.blockedCount}/${Ne.totalChecks} blocked.`})}else{const ve=Ne.length>0?Math.max(...Ne.map(et=>et.decisionMs)):null;C({tone:Ne.length===4?"blocked":"error",message:`Browser guard blocked ${Ne.length}/4 APIs to ${Me} (max ${fn(ve,3)}).`})}}catch{C({tone:"error",message:"Could not complete browser guard test for that host."})}finally{W(!1)}},E=ye=>{ye.preventDefault(),U(P)},h=()=>{Ce(""),C(null),te("idle"),g()};if(!fe||!ge||!ke)return u.jsxs("aside",{className:"inspector-surface","aria-label":"BNB Chain Private Inspector",children:[u.jsx("div",{className:"inspector-header",children:u.jsx("h2",{className:"inspector-title",children:"BNB Chain Private Inspector"})}),u.jsxs("div",{className:"inspector-status-banner inspector-status-banner-warn",role:"alert",children:[u.jsx(Kn,{className:"status-icon"}),u.jsx("span",{children:"Proof Bundle validation failed: saved Node proof cannot be verified"})]}),u.jsx("ul",{className:"invalid-ssot-list",children:L.issues.map((ye,je)=>u.jsx("li",{children:ye},`${je}-${ye}`))})]});const O=fe&&i.verdict==="PASS"&&ge.isCompletePass&&he==="verified",Y=he==="mismatch"||he==="error"||xe==="mismatch"||xe==="error",I=O&&xe==="verified"&&kn.ok&&kn.consistentWithClaim&&kn.computedVerdict==="PASS",se=fe&&i.verdict==="PASS"&&ge.isCompletePass&&he==="checking",re=he==="verified"?"verified":he==="mismatch"?"SHA-256 mismatch":he==="error"?"hash unavailable":"checking",me=ge.flowStats[d],F=Je>0?Je>H?`${Je} session blocks, ${H} recent retained`:`${Je} session blocks`:`${fn(ge.maxNodeDecisionMs,2)} Node block`,ce=he==="mismatch"?"Proof Bundle SHA-256 mismatch: saved Node proof digest differs from expected":he==="error"?"Proof Bundle SHA-256 unavailable: digest could not be verified in browser":!ge.isCompletePass||i.verdict!=="PASS"?`Saved Node run ${i.verdict} (${ge.completedFlows}/${ge.totalFlows} flows, ${ge.unexpectedSockets.length} unexpected sockets)`:se?`Verifying saved Node Proof Bundle SHA-256 digest (${F})`:`Browser Guard Active, 0 Observed Node RPC Leaks (${F})`;return u.jsx("aside",{className:"inspector-surface","aria-label":"BNB Chain Private Inspector",children:u.jsxs("div",{className:"inspector-grid",children:[u.jsxs("div",{className:"inspector-primary-col",children:[u.jsxs("div",{className:"inspector-header",children:[u.jsx("h2",{className:"inspector-title",children:"BNB Chain Private Inspector"}),be&&u.jsxs("button",{type:"button",className:"address-chip",onClick:()=>void Ge(),title:be,"aria-label":`Copy address ${be}`,children:[u.jsx("code",{children:_l(be,6,4)}),K==="copied"?u.jsx(uv,{className:"chip-icon"}):u.jsx(sv,{className:"chip-icon"})]})]}),K==="manual"&&be&&u.jsxs("div",{className:"manual-copy-box",role:"status",children:[u.jsx("label",{htmlFor:"manual-address-copy",className:"manual-copy-label",children:"Clipboard unavailable. Select and copy address:"}),u.jsxs("div",{className:"manual-copy-row",children:[u.jsx("input",{ref:q,id:"manual-address-copy",type:"text",readOnly:!0,className:"manual-copy-input",value:be,onFocus:ye=>ye.currentTarget.select()}),u.jsx("button",{type:"button",className:"preset-link",onClick:()=>te("idle"),children:"Done"})]})]}),u.jsxs("div",{className:"run-selector",role:"group","aria-label":"Saved Node audit run selector",children:[u.jsxs("span",{className:"run-label",children:["Saved Node run (",me.completed,"/",i.targetRuns,")"]}),u.jsx("div",{className:"run-pills",children:ke.samples.map((ye,je)=>u.jsxs("button",{type:"button",className:T===je?"run-pill run-pill-active":"run-pill","aria-pressed":T===je,onClick:()=>o(je),title:ye.error?`Run ${je+1} error: ${ye.error}`:`Saved Node run ${je+1}`,children:["Run ",je+1]},je))})]}),d==="wallet_metadata_shield"&&(k?.result?u.jsxs("dl",{className:"metric-list",children:[u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"BNB Balance"}),u.jsxs("dd",{className:"tabular",children:[Co(k.result.nativeWei,18,4)," BNB"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"BEP-20 Risk Allowances"}),u.jsxs("dd",{className:"tabular",children:[k.result.assets.filter(ye=>ye.risk!=="none").length," Risk (",k.result.assets.length," checked)"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Block # (BSC 56)"}),u.jsx("dd",{className:"tabular",children:Xs(k.result.blockNumber)})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Nym Latency (p50 / p95)"}),u.jsxs("dd",{className:"tabular",children:[Ht(i.flows.wallet_metadata_shield.p50Ms)," /"," ",Ht(i.flows.wallet_metadata_shield.p95Ms)]})]}),u.jsx("div",{className:"token-strip","aria-label":"Checked BEP-20 tokens",children:k.result.assets.map(ye=>u.jsxs("div",{className:"token-item",children:[u.jsx("span",{className:"token-symbol",children:ye.symbol}),u.jsx("span",{className:"token-val tabular",children:Ai(ye.balance)})]},ye.symbol))})]}):u.jsxs("p",{className:"tester-feedback tester-feedback-error",role:"status",children:["Saved Wallet Shield sample unavailable",k?.error?`: ${k.error}`:"."]})),d==="defi_quote_simulation"&&(V?.result?u.jsxs("dl",{className:"metric-list",children:[u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Swap Quote (0.01 WBNB)"}),u.jsxs("dd",{className:"tabular",children:[Co(V.result.typedData.message.amountOut,18,4)," USDT"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Pool Reserves"}),u.jsxs("dd",{className:"tabular",children:[Ai(V.result.reserveWBNB)," WBNB /"," ",Ai(V.result.reserveUSDT)," USDT"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Latest-State Gas Est. & EIP-712"}),u.jsxs("dd",{className:"tabular",children:[Number(V.result.quoteGasAtLatest).toLocaleString("en-US")," gas (latest, unsigned)"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Block # (BSC 56)"}),u.jsx("dd",{className:"tabular",children:Xs(V.result.blockNumber)})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Nym Latency (p50 / p95)"}),u.jsxs("dd",{className:"tabular",children:[Ht(i.flows.defi_quote_simulation.p50Ms)," /"," ",Ht(i.flows.defi_quote_simulation.p95Ms)]})]})]}):u.jsxs("p",{className:"tester-feedback tester-feedback-error",role:"status",children:["Saved DeFi Quote sample unavailable",V?.error?`: ${V.error}`:"."]})),d==="contract_safety_agent"&&(ie?.result?u.jsxs("dl",{className:"metric-list",children:[u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"BSC WBNB (Chain 56)"}),u.jsxs("dd",{className:"tabular",children:[ie.result[0].codeBytes.toLocaleString("en-US")," B,"," ",ie.result[0].counts.Transfer," Transfer"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"opBNB WBNB (Chain 204)"}),u.jsxs("dd",{className:"tabular",children:[ie.result[1].codeBytes.toLocaleString("en-US")," B,"," ",ie.result[1].counts.Transfer," Transfer"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Implementation Slot (BSC / opBNB)"}),u.jsxs("dd",{children:[ie.result[0].implementation??"None"," /"," ",ie.result[1].implementation??"None"]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Snapshot Blocks"}),u.jsxs("dd",{className:"tabular",children:[Xs(ie.result[0].blockNumber)," /"," ",Xs(ie.result[1].blockNumber)]})]}),u.jsxs("div",{className:"metric-row",children:[u.jsx("dt",{children:"Nym Latency (p50 / p95)"}),u.jsxs("dd",{className:"tabular",children:[Ht(i.flows.contract_safety_agent.p50Ms)," /"," ",Ht(i.flows.contract_safety_agent.p95Ms)]})]})]}):u.jsxs("p",{className:"tester-feedback tester-feedback-error",role:"status",children:["Saved Contract Agent sample unavailable",ie?.error?`: ${ie.error}`:"."]})),u.jsxs("div",{className:O?"inspector-status-banner":se?"inspector-status-banner inspector-status-banner-neutral":"inspector-status-banner inspector-status-banner-warn",children:[O?u.jsx(Ci,{className:"status-icon"}):se?u.jsx(Hm,{className:"status-icon"}):u.jsx(Kn,{className:"status-icon"}),u.jsx("span",{children:ce})]}),u.jsxs("form",{className:"tester-form",onSubmit:E,noValidate:!0,children:[u.jsx("label",{htmlFor:"custom-guard-input",className:"tester-label",children:"Test browser leak guard host or 0x format"}),u.jsxs("div",{className:"tester-controls",children:[u.jsx("input",{id:"custom-guard-input",type:"text",className:"tester-input",value:P,onChange:ye=>Ce(ye.target.value),placeholder:"bsc-dataseed.bnbchain.org or 0x...",autoComplete:"off",spellCheck:!1}),u.jsx("button",{type:"submit",className:"btn-secondary",disabled:Ae,children:Ae?"Testing":"Test Guard"})]}),u.jsxs("div",{className:"preset-row",children:[u.jsx("button",{type:"button",className:"preset-link",onClick:()=>{Ce("https://bsc-dataseed.bnbchain.org"),U("https://bsc-dataseed.bnbchain.org")},children:"BSC Dataseed"}),u.jsx("button",{type:"button",className:"preset-link",onClick:()=>{Ce("https://opbnb-mainnet-rpc.bnbchain.org"),U("https://opbnb-mainnet-rpc.bnbchain.org")},children:"opBNB RPC"}),($!==null||Je>0||P.length>0)&&u.jsx("button",{type:"button",className:"preset-link preset-reset",onClick:h,children:"Reset"})]}),$&&u.jsx("p",{className:`tester-feedback tester-feedback-${$.tone}`,role:"status",children:$.message})]}),u.jsxs("details",{className:"scope-details",children:[u.jsxs("summary",{className:"scope-summary",children:[u.jsx("span",{children:"Clearnet Exceptions & Scope"}),u.jsx(Dm,{className:"disclosure-chevron"})]}),u.jsxs("div",{className:"scope-body",children:[u.jsxs("p",{children:["Pre-tunnel bootstrap exceptions (setup phase before Sphinx tunnel forms): Nym directory (",u.jsx("code",{children:ge.setupDirectorySockets.join(", ")||"none"}),") and entry gateway (",u.jsx("code",{children:ge.setupGatewaySockets.join(", ")||"none"}),")."]}),u.jsxs("p",{children:["Post-run IP comparison (baseline phase after all shielded BNB flows complete): direct echo (",u.jsx("code",{children:ge.postRunBaselineSockets.join(", ")||"none"}),")",i.ip?` measured ${Ht(i.ip.directMs)} direct vs ${Ht(i.ip.viaNymMs)} single Nym run (n=1).`:"."]}),u.jsxs("p",{children:["Saved Node audit targeted ",u.jsxs("code",{children:["n=",i.targetRuns]})," per flow (",ge.completedFlows,"/",ge.totalFlows," completed; for n=3, ",u.jsx("code",{children:"p95"})," ","equals the maximum). Direct BSC/opBNB RPC baselines were blocked fail-closed. Empty EIP-1967 slots and 2-block log windows do not establish complete contract safety. Proof Bundle SHA-256:"," ",u.jsx("code",{children:A?_l(A,10,8):"unavailable"})," (",re,")."]})]})]})]}),u.jsx("div",{className:"inspector-secondary-col",children:k?.result&&d==="wallet_metadata_shield"?u.jsx(Gv,{wallet:k.result,timestamp:i.timestamp,browserSessionGuardBlocks:Je}):u.jsxs("section",{className:"hardening-summary-panel","aria-label":"Offline hardening receipt summary",children:[u.jsxs("div",{className:"hardening-summary-head",children:[u.jsx("h3",{className:"local-review-title",children:"Offline Hardening Receipt (Separate Provenance)"}),u.jsx("span",{className:"local-zero-badge tabular",children:I&&kn.allSent4096ZeroSpread?"4,096 B, 0 B spread":Y?"Unverified offline proof":"Checking offline proof"})]}),u.jsx("p",{className:"local-review-proof-note",children:I?"Verified offline across isolated Node worker threads (never merged with the 2026-12-16 live Nym capture).":Y?"Unverified offline proof: SHA-256 verification failed or is unavailable (never merged with the 2026-12-16 live Nym capture).":"Checking offline proof SHA-256 across isolated Node worker threads (never merged with the 2026-12-16 live Nym capture)."}),u.jsxs("dl",{className:"local-review-summary",children:[u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Schema & source"}),u.jsxs("dd",{className:"tabular",children:["VeilRPC/Hardened/1 (",kn.document?.source??"offline-scripted",")"]})]}),u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Padded POSTs / reads"}),u.jsxs("dd",{className:"tabular",children:[kn.sentAttempts," isolated workers /"," ",kn.totalUniqueBatchReads," unique reads"]})]}),u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Request body floor"}),u.jsx("dd",{className:"tabular",children:I&&kn.allSent4096ZeroSpread?"4,096 B (0 B spread)":Y?"Unverified offline proof":"Checking offline proof"})]}),u.jsxs("div",{className:"local-review-row",children:[u.jsx("dt",{children:"Forbidden worker sockets"}),u.jsx("dd",{className:"tabular",children:kn.forbiddenSocketCount})]})]}),B&&u.jsx("button",{type:"button",className:"btn-secondary",onClick:B,children:"Verify Hardened JSON"})]})})]})})}function go(i,d,f){const o=new Blob([d],{type:f}),y=URL.createObjectURL(o),g=document.createElement("a");return g.href=y,g.download=i,document.body.appendChild(g),g.click(),g.remove(),window.setTimeout(()=>URL.revokeObjectURL(y),1e3),o.size}function Fv(i){switch(i){case"verified":return"Verified";case"partial":return"Partial";case"unsupported":return"Unsupported";case"error":return"Error";default:return"Not Run"}}function Pv({open:i,onClose:d,proof:f,rawProofJson:o,rawHardenedJson:y=To,browserReceipts:g,sha256Hex:B,shaStatus:A,hardenedShaVerification:S,localReviewShaVerification:M,ssotValid:R=!0,totalSessionBlocks:b,matrixStatus:H,lastTargetReport:ee=null}){const K=Q.useRef(null),te=Q.useRef(0),[P,Ce]=Q.useState(null),[Ae,W]=Q.useState("body-size-only"),[$,C]=Q.useState({status:"idle"}),Z=Q.useMemo(()=>y===To?kn:Mo(y),[y]),q=$.status==="loaded"?$.evalResult:$.status==="idle"?Z:null,L=q?.flowDistinguishabilityInputs??[],fe=Q.useMemo(()=>Cm(L,"body-size-only"),[L]),ge=Q.useMemo(()=>Cm(L,"with-request-count"),[L]),he=Ae==="body-size-only"?fe:ge,xe=[{mode:"body-size-only",label:`Body Size Only (${fe.label})`},{mode:"with-request-count",label:`Request Count Included (${ge.label})`}],Je=async G=>{const Xe=G.target.files?.[0];if(G.target.value="",!Xe)return;const Ft=++te.current;C({status:"pending",filename:Xe.name});try{const Et=await Xe.arrayBuffer();if(te.current!==Ft)return;const X=await Gm(Et);if(te.current!==Ft)return;const ue=new TextDecoder("utf-8").decode(Et),we=Mo(ue);C({status:"loaded",filename:Xe.name,raw:ue,sha256:X,evalResult:we})}catch(Et){if(te.current!==Ft)return;C({status:"error",filename:Xe.name,error:Et instanceof Error?Et.message:"Unable to read uploaded file"})}},ke=()=>{te.current+=1,C({status:"idle"})},ne=Q.useMemo(()=>R?Zs(f):{ok:!1,issues:["Proof Bundle validation failed"]},[f,R]),T=R&&ne.ok,k=Q.useMemo(()=>T?Js(f):null,[T,f]),V=A??(B===null?"checking":B===ft?"verified":"mismatch"),ie=b??g.length,be=H??Qa();Q.useEffect(()=>{const G=K.current;G&&(i&&!G.open?G.showModal():!i&&G.open&&G.close())},[i]),Q.useEffect(()=>{const G=K.current;if(!G)return;const Xe=()=>{d()};G.addEventListener("close",Xe);const Ft=typeof HTMLDialogElement<"u"&&!("closedBy"in HTMLDialogElement.prototype),Et=X=>{if(X.target!==G)return;const ue=G.getBoundingClientRect();ue.top<=X.clientY&&X.clientY<=ue.top+ue.height&&ue.left<=X.clientX&&X.clientX<=ue.left+ue.width||G.close()};return Ft&&G.addEventListener("click",Et),()=>{G.removeEventListener("close",Xe),Ft&&G.removeEventListener("click",Et)}},[d]);const Ge=!!(T&&k&&f.verdict==="PASS"&&k.isCompletePass&&V==="verified"),U=!!(T&&k&&f.verdict==="PASS"&&k.isCompletePass&&V==="checking"),E=S?.status??"checking",h=M?.status??"checking",O=!!(Z.ok&&Z.consistentWithClaim&&Z.computedVerdict==="PASS"),Y=!!(O&&E==="verified"),I=!!(T&&k&&f.verdict==="PASS"&&k.isCompletePass&&O&&V!=="mismatch"&&V!=="error"&&E!=="mismatch"&&E!=="error"&&(V==="checking"||E==="checking")),se=!!(Ge&&Y),re=!!(se&&$.status==="idle"),me=zo(be,ee),F=me.apiStates,ce=me.bannerTone,ye=me.bannerText,je=()=>{if(!se||!T)return;const G=_v(f,g,B,{totalSessionBlocks:ie,shaStatus:V,matrixStatus:be,lastTargetReport:ee}),Xe=go("ROUTING_REPORT.md",G,"text/markdown;charset=utf-8");Ce(`Prepared ROUTING_REPORT.md (combined Node + browser, ${Xe.toLocaleString("en-US")} B)`)},oe=()=>{if(!se||!T)return;const G=go("routing_proof.json",o,"application/json;charset=utf-8");Ce(`Prepared routing_proof.json (verbatim Node proof bundle, ${G.toLocaleString("en-US")} B)`)},Ne=()=>{if(!re||!T)return;const G=go("hardened.json",y,"application/json;charset=utf-8");Ce(`Prepared hardened.json (verbatim offline hardened receipt, ${G.toLocaleString("en-US")} B)`)},Me=(()=>{if(I)return V==="checking"&&E==="checking"?"Verifying Proof Bundle and offline hardened receipt SHA-256 in browser before enabling verified exports.":E==="checking"?"Verifying offline hardened receipt SHA-256 in browser before enabling verified exports.":"Verifying Proof Bundle SHA-256 in browser before enabling verified exports.";if(Ge){if(E==="mismatch")return"Verified exports paused: offline hardened receipt SHA-256 mismatch.";if(E==="error")return"Verified exports paused: offline hardened receipt SHA-256 check unavailable.";if(!O)return"Verified exports paused: offline hardened receipt failed validation or PASS verdict."}return"Verified exports paused until live Proof Bundle and offline hardened receipt integrity and PASS verdicts succeed."})();if(!T||!k)return u.jsx("dialog",{ref:K,className:"report-dialog","aria-labelledby":"routing-report-title",closedby:"any",children:u.jsxs("div",{className:"report-sheet",children:[u.jsxs("div",{className:"report-top",children:[u.jsxs("div",{className:"report-brand-row",children:[u.jsx(Ti,{className:"brand-icon-sm"}),u.jsx("span",{className:"report-brand-name",children:"VeilRPC"})]}),u.jsx("button",{type:"button",className:"dialog-close-btn",onClick:()=>K.current?.close(),"aria-label":"Close routing report",children:u.jsx(xm,{className:"close-icon"})})]}),u.jsx("h2",{id:"routing-report-title",className:"report-heading",children:"Saved Node Audit & Browser Guard Report"}),u.jsxs("div",{className:"proof-banner proof-banner-warn",role:"alert",children:[u.jsx(Kn,{className:"banner-icon"}),u.jsx("span",{children:"Fail-closed: saved Node proof bundle failed structural validation."})]}),u.jsx("ul",{className:"invalid-ssot-list",children:ne.issues.map((G,Xe)=>u.jsx("li",{children:G},`${Xe}-${G}`))}),u.jsxs("div",{className:"report-actions",children:[u.jsxs("button",{type:"button",className:"btn-dark",onClick:je,disabled:!0,children:[u.jsx(Sm,{className:"btn-icon"}),u.jsx("span",{children:"Export Combined MD"})]}),u.jsx("button",{type:"button",className:"btn-secondary",onClick:oe,disabled:!0,children:u.jsx("span",{children:"Export Node Proof JSON"})}),u.jsx("button",{type:"button",className:"btn-secondary",onClick:Ne,disabled:!0,children:u.jsx("span",{children:"Export Hardened JSON"})}),u.jsx("span",{className:"download-note download-note-warn",role:"status",children:"Verified exports paused until Proof Bundle integrity and PASS verdict succeed."})]})]})});const ve=Math.max(f.ip?.viaNymMs??0,f.flows.wallet_metadata_shield.p95Ms??0,f.flows.defi_quote_simulation.p95Ms??0,f.flows.contract_safety_agent.p95Ms??0,1),et=G=>!G||G<=0?0:Math.min(1,Math.max(.02,G/ve)),tt=[{name:"Flow 1: Wallet Shield",p50:f.flows.wallet_metadata_shield.p50Ms,p95:f.flows.wallet_metadata_shield.p95Ms,completed:k.flowStats.wallet_metadata_shield.completed},{name:"Flow 2: DeFi Quote",p50:f.flows.defi_quote_simulation.p50Ms,p95:f.flows.defi_quote_simulation.p95Ms,completed:k.flowStats.defi_quote_simulation.completed},{name:"Flow 3: Contract Agent",p50:f.flows.contract_safety_agent.p50Ms,p95:f.flows.contract_safety_agent.p95Ms,completed:k.flowStats.contract_safety_agent.completed}],_t=k.observedChains.length>0?k.observedChains.map(G=>G==="bsc"?"BSC":"opBNB").join(" + "):"No RPC chains",Bn=V==="verified"?"verified match":V==="mismatch"?"SHA-256 MISMATCH":V==="error"?"hash error":"checking";return u.jsx("dialog",{ref:K,className:"report-dialog","aria-labelledby":"routing-report-title",closedby:"any",children:u.jsxs("div",{className:"report-sheet",children:[u.jsxs("div",{className:"report-top",children:[u.jsxs("div",{className:"report-brand-row",children:[u.jsx(Ti,{className:"brand-icon-sm"}),u.jsx("span",{className:"report-brand-name",children:"VeilRPC"})]}),u.jsx("button",{type:"button",className:"dialog-close-btn",onClick:()=>K.current?.close(),"aria-label":"Close routing report",children:u.jsx(xm,{className:"close-icon"})})]}),u.jsx("h2",{id:"routing-report-title",className:"report-heading",children:"Saved Node Audit & Browser Guard Report"}),u.jsxs("div",{className:"kpi-pill-row",children:[u.jsxs("span",{className:Ge?"kpi-pill kpi-pill-emerald":U?"kpi-pill":"kpi-pill kpi-pill-warn",children:[Ge?u.jsx(Ci,{className:"kpi-icon"}):U?u.jsx(Hm,{className:"kpi-icon"}):u.jsx(Kn,{className:"kpi-icon"}),u.jsx("span",{children:Ge?`${k.completedFlows}/${k.totalFlows} Flows Shielded, ${k.unexpectedSockets.length} Observed Node Leaks`:U?`${k.completedFlows}/${k.totalFlows} Flows (verifying SHA-256)`:`${k.completedFlows}/${k.totalFlows} Flows (${f.verdict}, ${Bn})`})]}),u.jsx("span",{className:"kpi-pill",children:f.ip?k.ipDifferent?"Clearnet ≠ Exit IP":"Clearnet == Exit IP":"No IP Echo"}),u.jsxs("span",{className:"kpi-pill tabular",children:[fn(k.maxNodeDecisionMs,2)," Node Block"]}),u.jsx("span",{className:"kpi-pill",children:_t})]}),u.jsxs("section",{className:"report-section","aria-label":"Saved Node latency measurements",children:[u.jsxs("div",{className:"section-head-row",children:[u.jsxs("h3",{className:"section-title",children:["Saved Node Latency (target n=",f.targetRuns," per flow)"]}),u.jsxs("div",{className:"chart-legend",children:[u.jsxs("span",{className:"legend-item",children:[u.jsx("span",{className:"legend-swatch swatch-clearnet","aria-hidden":"true"}),u.jsx("span",{children:"Clearnet"})]}),u.jsxs("span",{className:"legend-item",children:[u.jsx("span",{className:"legend-swatch swatch-single","aria-hidden":"true"}),u.jsx("span",{children:"Nym single run"})]}),u.jsxs("span",{className:"legend-item",children:[u.jsx("span",{className:"legend-swatch swatch-p50","aria-hidden":"true"}),u.jsx("span",{children:"Nym p50"})]}),u.jsxs("span",{className:"legend-item",children:[u.jsx("span",{className:"legend-swatch swatch-p95","aria-hidden":"true"}),u.jsx("span",{children:"Nym p95 (max)"})]})]})]}),u.jsxs("div",{className:"chart-rows",children:[f.ip&&u.jsxs("div",{className:"chart-row",children:[u.jsxs("div",{className:"chart-label",children:["IP Echo (",f.ip.host,", n=1)"]}),u.jsxs("div",{className:"chart-bars",children:[u.jsx("div",{className:"bar-track",children:u.jsx("div",{className:"bar-fill bar-clearnet",style:{transform:`scaleX(${et(f.ip.directMs)})`}})}),u.jsx("div",{className:"bar-track",children:u.jsx("div",{className:"bar-fill bar-single",style:{transform:`scaleX(${et(f.ip.viaNymMs)})`}})})]}),u.jsxs("div",{className:"chart-figures tabular",children:[u.jsxs("span",{className:"fig-muted",children:[Ht(f.ip.directMs)," clearnet"]}),u.jsxs("span",{className:"fig-primary",children:[Ht(f.ip.viaNymMs)," Nym (single run)"]})]})]}),tt.map(G=>u.jsxs("div",{className:"chart-row",children:[u.jsx("div",{className:"chart-label",children:G.name}),u.jsxs("div",{className:"chart-bars",children:[u.jsx("div",{className:"bar-track bar-track-blocked",title:"Direct clearnet RPC intentionally blocked fail-closed",children:u.jsx("span",{className:"bar-blocked-label",children:"Direct clearnet RPC blocked"})}),u.jsxs("div",{className:"bar-track",children:[u.jsx("div",{className:"bar-fill bar-p95",style:{transform:`scaleX(${et(G.p95)})`}}),u.jsx("div",{className:"bar-fill bar-p50",style:{transform:`scaleX(${et(G.p50)})`}})]})]}),u.jsxs("div",{className:"chart-figures tabular",children:[u.jsxs("span",{className:"fig-muted",children:[G.completed,"/",f.targetRuns," ok, ",k.unexpectedSockets.length," unexpected"]}),u.jsx("span",{className:"fig-primary",children:G.p50!==null&&G.p95!==null?`${Ht(G.p50)} / ${Ht(G.p95)}`:"No completed run"})]})]},G.name))]}),u.jsxs("p",{className:"chart-footnote",children:["Nearest rank across completed saved Node runs (requested n=",f.targetRuns,"; for n=3, p95 equals maximum). Direct BSC/opBNB RPC calls were blocked fail-closed; only"," ",f.ip?`${f.ip.host} ran a single post-run clearnet baseline (+${Ht(f.ip.deltaMs)}).`:"no post-run clearnet baseline was recorded."]})]}),u.jsxs("section",{className:"report-section","aria-label":"Bypass prevention proof",children:[u.jsx("div",{className:"section-head-row",children:u.jsxs("h3",{className:"section-title",children:[u.jsx(Ci,{className:"inline-icon"}),u.jsx("span",{children:"Bypass Prevention Proof"})]})}),u.jsxs("div",{className:ce==="emerald"?"proof-banner proof-banner-emerald":ce==="warn"?"proof-banner proof-banner-warn":"proof-banner proof-banner-neutral",children:[ce==="emerald"?u.jsx(Ci,{className:"banner-icon"}):u.jsx(Kn,{className:"banner-icon"}),u.jsx("span",{children:ye})]}),u.jsx("div",{className:"api-status-grid","aria-label":"Browser egress API verification states",children:Fl.map(G=>{const Xe=F[G];return u.jsxs("div",{className:`api-status-chip api-status-${Xe}`,children:[u.jsx("code",{children:G}),u.jsx("span",{children:Fv(Xe)})]},G)})}),u.jsxs("div",{className:"receipt-list",children:[f.receipts.map(G=>u.jsxs("div",{className:"receipt-item",children:[u.jsx(Kn,{className:"receipt-icon"}),u.jsxs("span",{children:["Saved Node audit blocked direct ",u.jsx("code",{children:G.host})," in"," ",u.jsx("strong",{className:"tabular",children:fn(G.decisionMs,3)})]})]},G.host)),ie>0&&g[0]&&u.jsxs("div",{className:"receipt-item",children:[u.jsx(Kn,{className:"receipt-icon"}),u.jsxs("span",{children:["Browser guard blocked"," ",u.jsx("strong",{className:"tabular",children:ie})," session calls",ie>g.length?` (recent ${g.length} retained)`:""," ","(latest: ",u.jsx("code",{children:g[0].api})," to"," ",u.jsx("code",{children:g[0].host})," in"," ",u.jsx("strong",{className:"tabular",children:fn(g[0].decisionMs,2)}),")"]})]})]})]}),u.jsxs("section",{className:"report-section","aria-label":"Hardened instrumentation and finite-sample flow distinguishability",children:[u.jsxs("div",{className:"section-head-row",children:[u.jsx("h3",{className:"section-title",children:"Hardened Evidence & Flow Distinguishability"}),u.jsx("div",{className:"dist-toggle",role:"group","aria-label":"Flow distinguishability feature toggle",children:xe.map(G=>u.jsx("button",{type:"button",className:"run-pill dist-pill","data-active":Ae===G.mode,"aria-pressed":Ae===G.mode,onClick:()=>W(G.mode),children:G.label},G.mode))})]}),u.jsxs("div",{className:"evidence-split-grid",children:[u.jsxs("div",{className:"evidence-lane",children:[u.jsx("div",{className:"evidence-lane-title",children:"2026-12-16 Pre-Hardening Live Node Run"}),u.jsxs("p",{className:"evidence-lane-copy tabular",children:[k.completedFlows,"/",k.totalFlows," live Nym runs, 87 reads across 27 batches, 0 unexpected main-thread sockets. Predates body padding, jitter, and worker IPC instrumentation."]}),Uo.ok&&jl&&u.jsxs("p",{className:"evidence-lane-meta tabular",children:["Bundled B1 Offline Review (",V==="verified"&&h==="verified"?"SHA-256 verified":V==="mismatch"||V==="error"||h==="mismatch"||h==="error"?`UNVERIFIED — SHA-256 ${h==="mismatch"||h==="error"?h:`parent ${V}`}`:"verifying SHA-256","): ",jl.combinationsEvaluated," asset × threshold combinations,"," ",jl.postSelectionExtraRpcCalls," post-selection RPCs, positive control caught"," ",jl.positiveControl.observedExtraReads,"/",jl.combinationsEvaluated,"."]})]}),u.jsxs("div",{className:"evidence-lane",children:[u.jsx("div",{className:"evidence-lane-title",children:$.status==="idle"?"Offline Hardened Instrumentation (VeilRPC/Hardened/1)":`Provided File: ${$.filename}`}),$.status==="pending"?u.jsxs("p",{className:"evidence-lane-copy",role:"status",children:["Reading and hashing ",$.filename,"…"]}):$.status==="error"?u.jsxs("p",{className:"evidence-lane-copy",role:"alert",children:["File read error: ",$.error,"."]}):q?.ok&&q.document?u.jsxs("p",{className:"evidence-lane-copy tabular",children:[$.status==="idle"?q.computedVerdict==="PASS"&&q.consistentWithClaim?E==="verified"&&V==="verified"?`Verified PASS (${q.document.source})`:E==="mismatch"?`UNVERIFIED — bundled SHA-256 MISMATCH (internal check: PASS, ${q.document.source})`:E==="error"?`UNVERIFIED — bundled SHA-256 error (internal check: PASS, ${q.document.source})`:V==="mismatch"?`UNVERIFIED — parent proof SHA-256 MISMATCH (internal check: PASS, ${q.document.source})`:V==="error"?`UNVERIFIED — parent proof SHA-256 error (internal check: PASS, ${q.document.source})`:`Internal PASS — verifying bundled SHA-256 (${q.document.source})`:`${q.computedVerdict} (${q.document.source})`:`Internal ${q.computedVerdict} (unpinned upload, ${q.document.source})`,", ",q.totalUniqueBatchReads," unique reads across"," ",q.sentAttempts," sent POSTs,"," ",q.allSent4096ZeroSpread?"4,096 B with 0 B spread":`spread ${q.bodySizeSpreadBytes??"unmeasured"} B`,", ",q.forbiddenSocketCount," forbidden worker sockets."]}):u.jsxs("p",{className:"evidence-lane-copy",children:["Rejected: ",q?.issues[0]??"invalid VeilRPC/Hardened/1 file","."]}),$.status==="idle"&&u.jsx("p",{className:"evidence-lane-meta tabular",children:E==="verified"?`Bundled receipt SHA-256: verified${S?.digest?` (${_l(S.digest,8,6)})`:""}; ${re?"export enabled, parent proof pinned.":U?"export pending parent proof SHA-256 check.":"export locked until parent proof SHA-256 verifies."}`:E==="checking"?"Bundled receipt SHA-256: checking — full verification and export pending.":E==="mismatch"?`Bundled receipt SHA-256: MISMATCH${S?.digest?` (${_l(S.digest,8,6)})`:""} — differs from pinned digest; verified export disabled.`:"Bundled receipt SHA-256: hash error — full verification unavailable; verified export disabled."}),$.status==="loaded"&&u.jsxs("p",{className:"evidence-lane-meta tabular",children:[$.evalResult.ok&&$.evalResult.consistentWithClaim&&$.evalResult.computedVerdict==="PASS"?"Provided file internally consistent (unpinned source)":`Provided file check: ${$.evalResult.computedVerdict}${$.evalResult.issues[0]?` (${$.evalResult.issues[0]})`:""}`,$.sha256?`, SHA-256 ${_l($.sha256,8,6)}`:""]})]})]}),u.jsxs("div",{className:"dist-summary-row",children:[u.jsxs("div",{className:"dist-metric tabular",children:[u.jsx("span",{children:"Separable fraction"}),u.jsx("strong",{children:he.label})]}),u.jsx("div",{className:"dist-groups",children:he.groups.map(G=>u.jsxs("span",{className:"dist-group-pill tabular",children:[G.key," (",G.flows.length,")"]},G.key))})]}),u.jsxs("p",{className:"chart-footnote",children:[he.disclaimer," Live hardened execution and live IPR failover remain unmeasured until explicitly approved live runs."]}),u.jsxs("div",{className:"hardened-file-row",children:[u.jsx("label",{htmlFor:"hardened-json-upload",className:"preset-link hardened-upload-label",children:"Verify Hardened JSON File"}),u.jsx("input",{id:"hardened-json-upload",type:"file",accept:"application/json,.json",className:"visually-hidden",onChange:G=>void Je(G)}),$.status!=="idle"&&u.jsx("button",{type:"button",className:"preset-link preset-reset dist-pill",onClick:ke,children:"Reset Receipt"})]})]}),u.jsxs("div",{className:"report-actions",children:[u.jsxs("button",{type:"button",className:"btn-dark",onClick:je,disabled:!se,title:"Includes saved Node audit, browser session receipts, and SHA-256 status",children:[u.jsx(Sm,{className:"btn-icon"}),u.jsx("span",{children:"Export Combined MD"})]}),u.jsx("button",{type:"button",className:"btn-secondary",onClick:oe,disabled:!se,title:"Verbatim saved Node routing_proof.json proof bundle",children:u.jsx("span",{children:"Export Node Proof JSON"})}),u.jsx("button",{type:"button",className:"btn-secondary",onClick:Ne,disabled:!re,title:"Verbatim verified bundled offline hardened.json (VeilRPC/Hardened/1)",children:u.jsx("span",{children:"Export Hardened JSON"})}),!se&&u.jsx("span",{className:I?"download-note download-note-neutral":"download-note download-note-warn",role:"status",children:Me}),se&&P&&u.jsx("span",{className:"download-note",role:"status",children:P})]}),u.jsxs("details",{className:"scope-details",children:[u.jsxs("summary",{className:"scope-summary",children:[u.jsx("span",{children:"Exceptions, Observed Sockets & Verification Hashes"}),u.jsx(Dm,{className:"disclosure-chevron"})]}),u.jsxs("div",{className:"scope-body",children:[u.jsxs("div",{className:"hash-grid",children:[u.jsxs("div",{children:[u.jsxs("span",{className:"hash-label",children:["Proof Bundle SHA-256 (",Bn,")"]}),u.jsx("code",{className:"hash-code",children:B??`Not computed (expected: ${ft})`})]}),u.jsxs("div",{children:[u.jsxs("span",{className:"hash-label",children:["Bundled Hardened SHA-256 (",E,")"]}),u.jsx("code",{className:"hash-code",children:S?.digest??`Not computed (expected: ${rn.hardened})`})]}),u.jsxs("div",{children:[u.jsxs("span",{className:"hash-label",children:["Bundled Local Review SHA-256 (",h,")"]}),u.jsx("code",{className:"hash-code",children:M?.digest??`Not computed (expected: ${rn.localReview})`})]}),V==="mismatch"&&u.jsxs("div",{children:[u.jsx("span",{className:"hash-label",children:"Expected Proof Bundle SHA-256"}),u.jsx("code",{className:"hash-code",children:ft})]}),f.ip&&u.jsxs(u.Fragment,{children:[u.jsxs("div",{children:[u.jsxs("span",{className:"hash-label",children:["Direct IP HMAC-SHA256 (",f.ip.host,")"]}),u.jsx("code",{className:"hash-code",children:f.ip.direct})]}),u.jsxs("div",{children:[u.jsxs("span",{className:"hash-label",children:["Nym Exit IP HMAC-SHA256 (different: ",String(f.ip.different),")"]}),u.jsx("code",{className:"hash-code",children:f.ip.viaNym})]})]})]}),u.jsxs("div",{className:"ledger-block",children:[u.jsxs("span",{className:"hash-label",children:["Observed Node TCP Sockets (",f.sockets.length," recorded, ",k.appPhaseSocketCount," in app phase, Node ",f.node,", ",f.timestamp,")"]}),u.jsx("ul",{className:"ledger-list",children:f.sockets.map((G,Xe)=>u.jsxs("li",{children:[u.jsx("span",{className:"route-tag route-clearnet",children:G.phase}),u.jsxs("code",{children:[G.host,":",G.port]}),u.jsx("span",{className:"ledger-reason",children:G.kind})]},`${G.phase}-${G.host}-${G.port}-${Xe}`))})]}),u.jsxs("div",{className:"ledger-block",children:[u.jsxs("span",{className:"hash-label",children:["Declared Route Policy (allowed candidates, setup ",Ht(f.setupMs,1),")"]}),u.jsx("ul",{className:"ledger-list",children:f.ledger.map((G,Xe)=>u.jsxs("li",{children:[u.jsx("span",{className:G.route==="mixnet"?"route-tag route-mixnet":"route-tag route-clearnet",children:G.route}),u.jsx("code",{children:G.destination}),u.jsx("span",{className:"ledger-reason",children:G.reason})]},`${G.route}-${G.kind}-${Xe}`))})]})]})]})]})})}function Xa(i){return typeof i=="number"&&Number.isSafeInteger(i)&&i>=0}function wi(i){return typeof i=="string"&&/^(0|[1-9]\d{0,77})$/.test(i)&&BigInt(i)<2n**256n}function Wv(i){const d=JSON.parse(i),f=new Error("Invalid VeilRPC lookup");if(d?.schema!=="VeilRPC/Lookup/1"||d.route!=="auto"||typeof d.timestamp!="string"||new Date(d.timestamp).toISOString()!==d.timestamp||!Xa(d.latencyMs)||!Xa(d.sockets)||(d.failure==="setup or chain check"?[d.chain,d.attempts,d.bytes,d.blocked].some(g=>g!==null):d.chain!==56||!Xa(d.blocked)||!Xa(d.attempts)||!d.attempts||!Xa(d.bytes)||d.bytes<d.attempts*4096))throw f;const y=d.snapshot;if(d.failure!==null){if(!["setup or chain check","snapshot","aborted","send","http","jsonrpc"].includes(d.failure)||y!==null||d.extraReads!==null)throw f;return d}if(!Xa(d.extraReads)||d.attempts<3||typeof y?.owner!="string"||!/^0x[a-f0-9]{40}$/i.test(y.owner)||!wi(y.blockNumber)||y.blockNumber==="0"||!wi(y.nativeWei)||y.spender!==Mi.spender||!Array.isArray(y.assets)||y.assets.length!==Mi.assets.length)throw f;for(const[g,B]of Mi.assets.entries()){const A=y.assets[g];if(A?.symbol!==B.symbol||A.address!==B.address||!wi(A.balance)||!wi(A.allowance)||typeof A.risk!="string")throw f}return d}function km(i){const d=i.padStart(19,"0"),f=d.slice(-18).replace(/0+$/,"");return d.slice(0,-18)+(f?"."+f:"")}function eg({wallet:i,active:d}){const[f,o]=Q.useState("WBNB"),[y,g]=Q.useState(5e3),[B,A]=Q.useState(null),S=Jm(i,f,y);return Q.useEffect(()=>{if(!d||!window.PerformanceObserver?.supportedEntryTypes.includes("resource"))return;const M=new PerformanceObserver(R=>{const H=R.getEntries().filter(ee=>["fetch","xmlhttprequest"].includes(ee.initiatorType)).length;H&&A(ee=>(ee??0)+H)});return M.observe({type:"resource"}),A(R=>R??0),()=>M.disconnect()},[d]),u.jsxs("section",{className:"bench-pane allowances",children:[u.jsxs("div",{className:"bench-line",children:[u.jsx("h2",{children:"Token allowances"}),u.jsxs("span",{children:["Block ",i.blockNumber]})]}),u.jsxs("div",{className:"lookup-selects",children:[u.jsxs("label",{children:["Asset",u.jsx("select",{value:f,onChange:M=>o(M.target.value),children:Qm.map(M=>u.jsx("option",{children:M},M))})]}),u.jsxs("label",{children:["Flag above",u.jsx("select",{value:y,onChange:M=>g(+M.target.value),children:Zm.map(M=>u.jsxs("option",{value:M,children:[M/100,"% of balance"]},M))})]})]}),u.jsxs("div",{role:"status",children:[u.jsx("strong",{className:S.flagged?"bench-warn":"bench-kicker",children:S.statusLabel}),u.jsx("p",{children:S.reason}),u.jsxs("dl",{className:"amounts",children:[u.jsx("dt",{children:"Approved"}),u.jsxs("dd",{children:[km(S.allowance)," ",f]}),u.jsx("dt",{children:"Balance"}),u.jsxs("dd",{children:[km(S.balance)," ",f]})]})]}),u.jsxs("p",{children:["Owner ",u.jsx("code",{children:i.owner})]}),u.jsxs("p",{children:["Only spender · PancakeSwap V2 ",u.jsx("code",{children:i.spender})]}),u.jsxs("p",{children:["Token ",u.jsx("code",{children:S.address})]}),u.jsxs("p",{children:["Extra requests observed here · ",B??"Unavailable",u.jsx("br",{}),"Browser fetch and XHR while this review is visible."]})]})}function tg({proof:i,active:d,showProof:f}){const[o,y]=Q.useState(null),[g,B]=Q.useState(""),A=Q.useRef(null),S=Q.useRef(0),M=i.flows.wallet_metadata_shield.samples[0],R=o?o.snapshot:M.result,b=o?o.latencyMs:M.elapsedMs,H=o?o.failure:M.error,ee=[["Chain check",(o?o.chain===56:R&&!H)?"56 matched":"Unverified"],["Send attempts",o?o.attempts:M.requests.length],["Request bytes",o?.bytes?.toLocaleString("en-US")],[o?"Total time":"Read time",(b/1e3).toFixed(2)+" s"],["Failed at",H??"No failure"]];async function K(te){const P=te.files?.[0];if(!P)return;te.value="";const Ce=++S.current;B("Reading locally…"),y(null);try{if(P.size>65536)throw Error();const Ae=Wv(await P.text());Ce===S.current&&(y(Ae),B(""))}catch{Ce===S.current&&B("Could not open this file. Choose a lookup JSON from npm run lookup (up to 64 KB). Showing the stored sample.")}}return u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"bench-intro",children:[u.jsxs("div",{children:[u.jsx("h1",{children:"Check token approvals"}),u.jsx("p",{children:"Read four BSC balances and approvals through Nym. Compare them offline."})]}),u.jsxs("div",{className:"lookup-actions",children:[u.jsx("button",{className:"btn-primary",onClick:()=>A.current?.click(),children:"Open My Lookup"}),u.jsx("input",{hidden:!0,type:"file",ref:A,accept:".json,application/json",onChange:te=>K(te.currentTarget)}),u.jsx("button",{className:"btn-secondary",onClick:f,children:"View Stored Live Proof"})]})]}),g&&u.jsx("p",{role:"alert",children:g}),u.jsxs("section",{className:"bench-pane lookup-route",children:[u.jsxs("div",{className:"bench-line",children:[u.jsx("h2",{children:o?"Local file · Unverified":"Stored Nym lookup · Sample 1"}),o&&u.jsx("button",{className:"bench-link",onClick:()=>y(null),children:"Close file"}),u.jsxs("span",{children:[(o?.timestamp??i.timestamp).replace("T"," ").slice(0,19)," UTC"]})]}),u.jsx("dl",{className:"lookup-metrics",children:ee.map(([te,P])=>u.jsxs("div",{children:[u.jsx("dt",{children:te}),u.jsx("dd",{children:P??"Unrecorded"})]},te))}),u.jsx("p",{children:"Route policy · Nym only for RPC, no direct retry"}),u.jsxs("p",{children:[o?"This run":"Entire stored audit, including test blocks"," · ",o?o.blocked??"Unknown":i.receipts.length," blocked fetch attempts · ",o?o.sockets:i.sockets.length," new TCP sockets observed"]}),u.jsxs("details",{children:[u.jsx("summary",{children:"What was measured"}),u.jsxs("p",{children:[o?"The file reports padded request bytes and elapsed time including setup. Values are self-reported.":"The original capture recorded batches and read time. It predates request byte tracking."," One send can contain several reads. Node counts the first connection attempt per new socket on this thread, excluding reused sockets and other threads. These counts cannot prove a route."]})]})]}),u.jsxs("div",{className:"bench-split lookup-body",children:[R?u.jsx(eg,{wallet:R,active:d},o?o.timestamp:"saved"):u.jsxs("section",{className:"bench-pane",children:[u.jsx("h2",{children:"Lookup stopped"}),u.jsx("p",{role:"alert",children:"No approval data. Check the failure stage above before retrying."})]}),u.jsxs("section",{className:"bench-pane",children:[u.jsx("h2",{children:o?"About this lookup":"Look up your own address"}),o&&o.extraReads!==null&&u.jsxs("p",{className:"bench-kicker",children:["CLI review · ",o.extraReads," extra RPC reads across 12 asset and threshold combinations."]}),u.jsxs("p",{children:["In the ",u.jsx("code",{children:"core/"})," folder, run ",u.jsx("code",{children:"npm ci"})," once, then run"]}),u.jsx("code",{className:"lookup-command",children:"npm run lookup"}),u.jsxs("p",{children:["Enter a public address only. Check the scope and type ",u.jsx("code",{children:"LOOKUP"})," to confirm."]}),u.jsx("p",{children:"The RPC sees your address, four tokens and one spender together. The initial lookup uses 12 reads including chain checks."}),u.jsxs("p",{children:["Open the JSON saved in ",u.jsx("code",{children:"~/.veilrpc"}),". It stays in this tab and never enters the public routing report."]})]})]})]})}const ji="0x1111111111111111111111111111111111111111",ng="0x2222222222222222222222222222222222222222",So="0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",xo="0x55d398326f99059ff775485246999027b3197955",No="0x10ed43c718714eb63d5aa57b78b54704e256024e",_i=i=>i.slice(2).padStart(64,"0"),Kl=(i,d,...f)=>({jsonrpc:"2.0",id:i,method:d,params:f}),Ei=[{name:"MetaMask Portfolio Batch",request:[Kl(1,"eth_getBalance",ji,"latest"),Kl(2,"eth_getBalance",ng,"latest"),Kl(3,"eth_call",{to:So,data:"0x70a08231"+_i(ji)},"latest")]},{name:"DEX Quote + Approval",request:[Kl(1,"eth_call",{from:ji,to:No,data:"0xd06ca61f"+["0x2386f26fc10000","0x40","0x2",So,xo].map(_i).join("")},"latest"),Kl(2,"eth_sendTransaction",{from:ji,to:xo,data:"0x095ea7b3"+_i(No)+_i("0xde0b6b3a7640000")})]},{name:"Signed Tx Broadcast",request:Kl(1,"eth_sendRawTransaction","0x02…redacted")},{name:"Agent Multi-Contract Poll",request:[So,xo,No].map((i,d)=>Kl(d+1,"eth_getCode",i,"latest"))}].map(({name:i,request:d})=>({name:i,text:JSON.stringify(d,null,2)})),Bo={sphinx:"5-Hop Sphinx",split:"Batch Split",jitter:"Timing Jitter",failClosed:"Fail-Closed Block",scrub:"Header Scrubbing"},Bm={sphinx:!1,split:!1,jitter:!1,failClosed:!1,scrub:!1};function lg(i){return JSON.stringify({format:"veilrpc.policy/v1",mode:"simulation-only",defenses:Object.fromEntries(Object.keys(Bo).map(d=>[d,i[d]===!0]))},null,2)}function Om(i){return i!==null&&typeof i=="object"&&!Array.isArray(i)}function ag(i){if(i.length>262144)return{error:"Use a smaller sample (up to 262,144 characters)."};let d;try{d=JSON.parse(i)}catch{return{error:"Enter valid JSON. Check quotes, commas and closing brackets."}}const f=Array.isArray(d)?d:[d];if(!f.length)return{error:"Add at least one request to the batch."};const o=new Set,y=[],g=new Map;let B=0,A=0;for(const[S,M]of f.entries()){if(!Om(M)||M.jsonrpc!=="2.0"||typeof M.method!="string"||!M.method.trim()||"params"in M&&!Array.isArray(M.params)&&!Om(M.params)||"id"in M&&M.id!==null&&typeof M.id!="string"&&typeof M.id!="number")return{error:`Request ${S+1} needs jsonrpc "2.0", a method, optional array/object params and a valid id.`};const R=M.method;g.set(R,(g.get(R)??0)+1),/^(eth_send|eth_sign|personal_|wallet_send)/i.test(R)&&B++;const b=[{value:M.params,path:Array.isArray(d)?`[${S}].params`:"params"}];for(;b.length;){const{value:H,path:ee}=b.pop();if(typeof H=="string"&&/^0x[0-9a-f]{40}$/i.test(H))o.add(H.toLowerCase()),A++,y.length<12&&y.push(`${ee} · ${H.slice(0,6)}…${H.slice(-4)}`);else if(H&&typeof H=="object")for(const[K,te]of Object.entries(H).reverse()){const P=Array.isArray(H)?`[${K}]`:"."+K;b.push({value:te,path:ee.length>100?ee:ee+P.slice(0,50)})}}}return{calls:f.length,addresses:o.size,fields:y,addressFields:A,broadcasts:B,methods:g}}function sg(i,d){const{calls:f,addresses:o,methods:y,broadcasts:g}=i,B=f>1,A=f-y.size,S=[{key:"sphinx",name:"IP correlation",weight:25,reduction:25,detail:d.sphinx?"Provider sees the mixnet exit IP.":"Source IP can identify the caller."},{key:"split",name:"Batch linkage",weight:B?o>1?20:10:0,reduction:B?o>1?20:10:0,detail:B?d.split?"Separate calls can still share IDs or addresses.":`${f} calls share one envelope · ${o} distinct addresses.`:"One call. No batch to split."},{key:"jitter",name:"Timing fingerprint",weight:A?15:10,reduction:A?10:5,detail:d.jitter?"Added delay blurs cadence. Patterns can persist.":A?"Repeated methods can reveal polling habits.":"Arrival times can match wallet activity."},{key:"failClosed",name:"Fallback risk",weight:15,reduction:15,detail:d.failClosed?"Stop on route failure. No direct retry.":"A direct retry could expose the source IP."},{key:"scrub",name:"Headers",weight:10,reduction:10,detail:d.scrub?"Strip optional client identifiers at the proxy.":"Origin and client tags may identify the app."}],M=g?15:o?10:5,R=S.reduce((H,ee)=>H+ee.weight,M),b=S.reduce((H,ee)=>H-(d[ee.key]?ee.reduction:0),R);return{factors:S,payload:M,baseline:R,score:b}}const Rm=["viem","Foundry cast","ethers v6","Node fetch"];function Oi(i){return/^[1-9]\d{0,4}$/.test(i)&&Number(i)<=65535?"http://127.0.0.1:"+i:null}function ug(i,d){return!Oi(i)||d!==56&&d!==204?"":"npm run serve-rpc -- "+d+" "+i}function ig(i,d,f){const o=Oi(d);if(!o)return"";const y=f===56?"bsc":f===204?"opBNB":"bscTestnet";switch(i){case"Foundry cast":return`# Expect chain ID ${f}. Stop on mismatch.
cast chain-id --rpc-url ${o}
cast block-number --rpc-url ${o}`;case"viem":return`import { createPublicClient, http } from 'viem'
import { ${y} } from 'viem/chains'

const client = createPublicClient({
  chain: ${y},
  transport: http('${o}', { retryCount: 0, timeout: 40000, fetchOptions: { redirect: 'error' } }),
})
if (await client.getChainId() !== ${f}) throw Error('Wrong chain')
console.log(await client.getBlockNumber())`;case"ethers v6":return`import { JsonRpcProvider } from 'ethers'

const provider = new JsonRpcProvider(
  '${o}', ${f}, { batchMaxCount: 1 }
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
if (await read('eth_chainId', 1) !== ${f}n) throw Error('Wrong chain')
console.log(await read('eth_blockNumber', 2))`}}async function cg(i,d,f,o=fetch){const y=Oi(i);if(!y)throw Error("Choose a port from 1 to 65535.");async function g(A,S){const M=await o(y,{method:"POST",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store",signal:f,headers:{"Content-Type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",method:A,id:S,params:[]})});if(!M.ok)throw Error(`Local proxy returned HTTP ${M.status}.`);const R=await M.json().catch(()=>null);if(R?.jsonrpc!=="2.0"||R.id!==S||"error"in R||typeof R.result!="string"||!/^0x(0|[1-9a-f][0-9a-f]{0,63})$/i.test(R.result))throw Error(`Invalid ${A} reply. Check the local RPC service.`);return BigInt(R.result)}const B=await g("eth_chainId",1);if(B!==BigInt(d))throw Error(`Wrong chain. Expected ${d}, received ${B}.`);return{chain:d,block:await g("eth_blockNumber",2)}}function rg(i){const d=document.createElement("a");d.href=URL.createObjectURL(new Blob([lg(i)],{type:"application/json"})),d.download="veilrpc.policy.json",d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e3)}function og({baseline:i,score:d}){return u.jsxs("div",{className:"risk-chart",role:"status","aria-label":"Risk score out of 100",children:[u.jsxs("strong",{children:[d,u.jsx("small",{children:" / 100"}),u.jsx("span",{children:"Risk score"})]}),u.jsx("div",{children:[["Clearnet",i],["Your policy",d]].map(([f,o])=>u.jsxs("div",{children:[u.jsx("span",{children:f}),u.jsx("i",{children:u.jsx("b",{style:{transform:`scaleX(${Number(o)/100})`}})}),o]},f))})]})}function dg(){const[i,d]=Q.useState(Ei[0].text),[f,o]=Q.useState({...Bm,sphinx:!0,failClosed:!0}),y=Q.useMemo(()=>ag(i),[i]),g=y.error===void 0?sg(y,f):null,B=Object.values(f).every(Boolean);return u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"bench-intro",children:[u.jsxs("div",{children:[u.jsx("h1",{children:"BNB Chain Privacy Workbench"}),u.jsxs("p",{children:[u.jsx("span",{className:"bench-kicker",children:"Interactive Policy Simulation"})," · Edit a request and compare defenses."]})]}),g&&u.jsx(og,{baseline:g.baseline,score:g.score})]}),u.jsxs("div",{className:"bench-split",children:[u.jsxs("section",{className:"bench-pane",children:[u.jsxs("div",{className:"bench-line",children:[u.jsx("h2",{children:"JSON-RPC request"}),u.jsx("button",{className:"bench-link",onClick:()=>d(""),children:"Clear"})]}),u.jsxs("select",{"aria-label":"Request preset",value:Ei.findIndex(A=>A.text===i),onChange:A=>d(Ei[Number(A.target.value)].text),children:[u.jsx("option",{value:"-1",disabled:!0,children:"Custom request"}),Ei.map((A,S)=>u.jsx("option",{value:S,children:A.name},S))]}),u.jsx("textarea",{"aria-label":"JSON-RPC request or batch",placeholder:"Paste a JSON-RPC 2.0 request or batch",autoComplete:"off",autoCorrect:"off",spellCheck:!1,autoCapitalize:"none",value:i,onChange:A=>d(A.target.value)}),u.jsx("p",{children:"Analyzed on this device. Use redacted data only. Never paste keys or signed transactions."}),y.error!==void 0?u.jsx("p",{role:"alert",children:y.error}):u.jsxs(u.Fragment,{children:[u.jsxs("details",{className:"bench-fields",children:[u.jsxs("summary",{children:[y.calls," ",y.calls===1?"call":"calls"," · ",y.addresses," distinct ",y.addresses===1?"address":"addresses"," · Inspect fields"]}),Array.from(y.methods).slice(0,12).map(([A,S])=>u.jsxs("code",{children:[S," × ",A]},A)),y.methods.size>12&&u.jsx("p",{children:"First 12 methods shown."}),y.fields.map((A,S)=>u.jsx("code",{children:A},S)),y.addressFields>y.fields.length&&u.jsxs("p",{children:["First 12 of ",y.addressFields," address fields shown."]}),u.jsx("p",{children:"Counts explicit 20-byte hex strings in params. Encoded calldata and signed bytes may reveal more."})]}),y.broadcasts>0&&u.jsx("p",{className:"bench-warn",children:"Signing or transaction request detected. A signature can identify the sender. The read-only SDK rejects these calls."})]})]}),u.jsxs("section",{className:"bench-pane",children:[u.jsxs("div",{className:"bench-line defense-head",children:[u.jsx("h2",{children:"Exposure by field"}),u.jsx("button",{className:"bench-link",disabled:!g,onClick:()=>o(B?Bm:{sphinx:!0,split:!0,jitter:!0,failClosed:!0,scrub:!0}),children:B?"Disable all":"Enable all"}),g&&u.jsxs("span",{className:"mobile-score",children:["Clearnet ",g.baseline," / 100   Your policy ",g.score," / 100"]})]}),g?u.jsxs(u.Fragment,{children:[g.factors.map(({key:A,weight:S,reduction:M,name:R,detail:b})=>u.jsxs("label",{className:"risk-factor",children:[u.jsxs("span",{children:[u.jsx("strong",{children:R}),u.jsx("small",{children:b})]}),u.jsxs("span",{className:"risk-switch",children:[Bo[A],u.jsx("input",{type:"checkbox",role:"switch","aria-label":Bo[A],checked:f[A],onChange:()=>o({...f,[A]:!f[A]})})]}),u.jsxs("code",{children:["+",S-(f[A]?M:0)]})]},A)),u.jsxs("div",{className:"risk-factor residual",children:[u.jsxs("span",{children:[u.jsx("strong",{children:"Request contents"}),u.jsx("small",{children:"The provider can still read methods, IDs and parameters."})]}),u.jsxs("code",{children:["+",g.payload]})]}),u.jsxs("div",{className:"bench-line bench-actions",children:[u.jsxs("details",{children:[u.jsx("summary",{children:"How scoring works"}),u.jsx("p",{children:"Sum the points per row. The score estimates exposure, not a probability. IP, timing, headers and retry behavior are assumptions. Split requests may add latency."})]}),u.jsx("button",{className:"btn-primary",onClick:()=>rg(f),children:"Download policy"})]}),u.jsx("p",{children:"Exports simulation settings only. Your wallet and proxy stay unchanged."})]}):u.jsx("p",{children:"Fix the request to see the score and export your policy."})]})]})]})}function wo({text:i,label:d}){const[f,o]=Q.useState("");return u.jsx("button",{className:"btn-secondary",disabled:!i,onClick:async()=>{try{await navigator.clipboard.writeText(i),o("Copied")}catch{o("Select and copy manually")}},children:f||d})}function fg({active:i}){const[d,f]=Q.useState("8545"),[o,y]=Q.useState(56),[g,B]=Q.useState(Rm[0]),[A,S]=Q.useState({busy:!1,message:"",error:!1}),M=Q.useRef(null),R=Oi(d),b=ug(d,o),H=ig(g,d,o);Q.useEffect(()=>(S({busy:!1,message:"",error:!1}),()=>{M.current?.abort(),M.current=null}),[d,o,i]);async function ee(){if(!R||M.current)return;const K=new AbortController;M.current=K;const te=setTimeout(()=>K.abort(),3e4);S({busy:!0,message:"Waiting for local replies…",error:!1});try{const P=await cg(d,o,K.signal);M.current===K&&S({busy:!1,error:!1,message:`Proxy replied · Chain ${P.chain} · Block ${P.block}`})}catch(P){M.current===K&&S({busy:!1,error:!0,message:K.signal.aborted?"No reply within 30 seconds. Check the local proxy.":P instanceof TypeError?"Unreachable. Check the proxy, port, browser permissions and CORS.":P instanceof Error?P.message:"Unable to verify the local proxy."})}finally{clearTimeout(te),M.current===K&&(M.current=null)}}return u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"bench-intro",children:u.jsxs("div",{children:[u.jsx("h1",{children:"Quick Connect"}),u.jsx("p",{children:"Read through a local proxy. Use a dedicated client for these eight reads. Signing and sending are disabled."})]})}),u.jsxs("div",{className:"bench-split connect",children:[u.jsxs("section",{className:"bench-pane",children:[u.jsx("h2",{children:"Local endpoint"}),u.jsxs("div",{className:"bench-config",children:[u.jsxs("label",{children:["Network",u.jsxs("select",{"aria-label":"Network",value:o,onChange:K=>y(Number(K.target.value)),children:[u.jsx("option",{value:"56",children:"BSC Mainnet (56)"}),u.jsx("option",{value:"204",children:"opBNB (204)"}),u.jsx("option",{value:"97",children:"Testnet (97) · external only"})]})]}),u.jsxs("label",{children:["Port",u.jsx("input",{inputMode:"numeric",autoComplete:"off",value:d,onChange:K=>f(K.target.value),"aria-invalid":!R})]})]}),o===97?u.jsx("p",{className:"bench-warn",children:"External proxy only. VeilRPC does not serve testnet."}):u.jsxs(u.Fragment,{children:[u.jsxs("p",{children:["In ",u.jsx("code",{children:"core/"}),", run ",u.jsx("code",{children:"npm ci"})," once. Start Nym and wait for chain verification."]}),b&&u.jsxs("div",{className:"bench-line",children:[u.jsx("code",{children:b}),u.jsx(wo,{text:b,label:"Copy command"},b)]}),u.jsxs("details",{children:[u.jsx("summary",{children:"Supported reads · No direct retry"}),u.jsx("p",{children:"eth_chainId, eth_blockNumber, eth_getBalance, eth_call, eth_estimateGas, eth_getCode, eth_getStorageAt and eth_getLogs. Send one request at a time. Browser access is limited to the two probe methods."})]})]}),R?u.jsxs("div",{className:"bench-line",children:[u.jsx("code",{children:R}),u.jsx(wo,{text:R,label:"Copy URL"},R)]}):u.jsx("p",{role:"alert",children:"Enter a port from 1 to 65535 without leading zeros."}),u.jsxs("div",{className:"bench-probe",children:[u.jsx("span",{className:"bench-kicker",children:"Live Local Proxy Probe"}),u.jsxs("p",{children:["Send only ",u.jsx("code",{children:"eth_chainId"})," and ",u.jsx("code",{children:"eth_blockNumber"})," to this endpoint. The proxy may forward them upstream."]}),u.jsx("button",{className:"btn-primary",disabled:A.busy||!R,onClick:ee,children:A.busy?"Checking…":"Test Local Proxy"}),u.jsx("p",{role:"status",className:A.error?"bench-warn":"",children:A.message||"Not tested yet."}),u.jsx("p",{children:"This checks connectivity and chain ID. It cannot verify Nym routing."})]})]}),u.jsxs("section",{className:"bench-pane",children:[u.jsxs("div",{className:"bench-line",children:[u.jsx("h2",{children:"Integration"}),u.jsx(wo,{text:H,label:"Copy setup"},H)]}),u.jsx("select",{"aria-label":"Integration client",value:g,onChange:K=>B(K.target.value),children:Rm.map(K=>u.jsx("option",{children:K},K))}),u.jsx("pre",{children:u.jsx("code",{children:H||"Choose a valid local port first."})}),u.jsx("p",{children:g==="Foundry cast"?"Run the commands one at a time. Verify the chain ID before reading a block.":"Run as a Node.js ES module with the selected library installed. Node fetch uses the built-in client."}),u.jsx("p",{children:"Only this client uses the URL. Other apps and wallet services keep their own routes."})]})]})]})}const hg=[{key:"wallet_metadata_shield",label:"Wallet Shield"},{key:"defi_quote_simulation",label:"DeFi Quote"},{key:"contract_safety_agent",label:"Contract Agent"}];function Oo(i,d){if(Object.is(i,d))return!0;if(typeof i!=typeof d||i===null||d===null)return!1;if(Array.isArray(i)||Array.isArray(d)){if(!Array.isArray(i)||!Array.isArray(d)||i.length!==d.length)return!1;for(let f=0;f<i.length;f++)if(!Oo(i[f],d[f]))return!1;return!0}if(typeof i=="object"&&typeof d=="object"){const f=i,o=d,y=Object.keys(f),g=Object.keys(o);if(y.length!==g.length)return!1;for(const B of y)if(!Object.prototype.hasOwnProperty.call(o,B)||!Oo(f[B],o[B]))return!1;return!0}return!1}function zm(i){return i.status==="error"?{tone:"warn",summary:`Browser guard check failed on ${i.targetHost}: ${i.errorCount} API check(s) failed (${i.blockedCount}/${i.totalChecks} blocked; prior matrix invalidated).`}:i.status==="unsupported"?{tone:"warn",summary:`Browser guard APIs unsupported on ${i.targetHost}: 0/${i.totalChecks} available (prior matrix invalidated).`}:{tone:"warn",summary:`Partial browser guard check on ${i.targetHost}: ${i.blockedCount}/${i.totalChecks} blocked, ${i.unsupportedCount} unsupported (prior matrix invalidated).`}}function mg(i){switch(i){case"verified":return{label:"Blocked",tone:"ok"};case"partial":return{label:"Blocked (1 host)",tone:"partial"};case"error":return{label:"Error",tone:"warn"};case"unsupported":return{label:"Unsupported",tone:"warn"};default:return{label:"Armed",tone:"idle"}}}function pg({proofInput:i,rawProofJson:d,rawHardenedJson:f=To,validation:o,initialShaVerification:y,initialHardenedShaVerification:g,initialLocalReviewShaVerification:B}={}){const[A,S]=Q.useState("wallet_metadata_shield"),[M,R]=Q.useState(2),[b,H]=Q.useState(!1),[ee,K]=Q.useState(0),[te,P]=Q.useState([]),[Ce,Ae]=Q.useState(0),[W,$]=Q.useState(()=>y??{status:"checking",digest:null,expected:ft,error:null}),[C,Z]=Q.useState(()=>g??{status:"checking",digest:null,expected:rn.hardened,error:null}),[q,L]=Q.useState(()=>B??{status:"checking",digest:null,expected:rn.localReview,error:null}),[fe,ge]=Q.useState(!1),[he,xe]=Q.useState(null),[Je,ke]=Q.useState(()=>Qa(Il.length)),[ne,T]=Q.useState(null),[k,V]=Q.useState(!1),[ie,be]=Q.useState("Lookup"),Ge=Q.useRef(null),U=Q.useRef(0),E=Q.useRef(0),h=Q.useRef(0),O=Q.useMemo(()=>{if(d!==void 0){let X;if(d===Am)X=yo;else try{X=JSON.parse(d)}catch{return{raw:d,value:null,parseError:"Raw routing proof JSON could not be parsed"}}return i!==void 0&&!Oo(X,i)?{raw:d,value:null,parseError:"Conflicting proofInput and rawProofJson supplied; refusing divergent proof sources"}:{raw:d,value:X,parseError:null}}if(i===void 0)return{raw:Am,value:yo,parseError:null};try{const X=JSON.stringify(i);return typeof X!="string"?{raw:"",value:null,parseError:"Injected proofInput could not be serialized to JSON"}:{raw:X,value:JSON.parse(X),parseError:null}}catch{return{raw:"",value:null,parseError:"Injected proofInput could not be serialized to JSON"}}},[i,d]),Y=O.raw,I=O.value,se=Q.useMemo(()=>O.parseError?{ok:!1,issues:[O.parseError]}:o&&!o.ok?o:I===yo&&!o?$v:Zs(I),[I,O.parseError,o]),re=Q.useMemo(()=>se.ok?Js(I):null,[I,se.ok]);Q.useEffect(()=>{const X=Jv(window);Ge.current=X;const ue=X.subscribe(()=>{P(X.receipts()),Ae(X.totalSessionBlocks())});return()=>{U.current+=1,ue(),X.restore(),Ge.current=null}},[]),Q.useEffect(()=>{if(y)return;let X=!0;return Ni(Y).then(ue=>{X&&$(ue===ft?{status:"verified",digest:ue,expected:ft,error:null}:{status:"mismatch",digest:ue,expected:ft,error:"Computed SHA-256 differs from expected Proof Bundle digest"})}).catch(ue=>{X&&$({status:"error",digest:null,expected:ft,error:ue instanceof Error?ue.message:"Unable to compute SHA-256 in browser"})}),()=>{X=!1}},[y,Y]),Q.useEffect(()=>{let X=!0;return g||Ni(f).then(ue=>{X&&Z(ue===rn.hardened?{status:"verified",digest:ue,expected:rn.hardened,error:null}:{status:"mismatch",digest:ue,expected:rn.hardened,error:"Computed SHA-256 differs from pinned hardened receipt digest"})}).catch(ue=>{X&&Z({status:"error",digest:null,expected:rn.hardened,error:ue instanceof Error?ue.message:"Unable to compute SHA-256 in browser"})}),B||Ni(Yv).then(ue=>{X&&L(ue===rn.localReview?{status:"verified",digest:ue,expected:rn.localReview,error:null}:{status:"mismatch",digest:ue,expected:rn.localReview,error:"Computed SHA-256 differs from pinned local-review digest"})}).catch(ue=>{X&&L({status:"error",digest:null,expected:rn.localReview,error:ue instanceof Error?ue.message:"Unable to compute SHA-256 in browser"})}),()=>{X=!1}},[f,g,B]);const me=Q.useCallback(async()=>{const X=Ge.current;if(!X||k)return;const ue=++U.current;h.current=ue,V(!0);try{const we=A==="contract_safety_agent"?"https://opbnb-mainnet-rpc.bnbchain.org/":"https://bsc-rpc.publicnode.com/",Pe=await X.probeTarget(we);if(U.current!==ue)return;T(Pe),ke(Ut=>Mm(Ut,Pe)),P(X.receipts()),Ae(X.totalSessionBlocks()),Pe.blockedCount>0&&K(Ut=>Ut+1),Pe.status!=="verified"&&xe(zm(Pe))}catch(we){if(U.current!==ue)return;ke(Qa(Il.length)),T(null),xe({tone:"warn",summary:`Browser leak simulation failed: ${we instanceof Error?we.message:"unknown error"}.`})}finally{h.current===ue&&V(!1)}},[A,k]),F=Q.useCallback(async X=>{const ue=Ge.current;if(!ue)throw new Error("Browser leak guard not initialized");const we=++U.current;ue.addBlockedHost(X);const Pe=await ue.probeTarget(X);return U.current!==we||(T(Pe),ke(Ut=>Mm(Ut,Pe)),P(ue.receipts()),Ae(ue.totalSessionBlocks()),Pe.blockedCount>0&&K(Ut=>Ut+1),Pe.status!=="verified"&&xe(zm(Pe))),Pe},[]),ce=Q.useCallback(()=>{const X=Ge.current;X&&(U.current+=1,X.resetCustomHosts(),X.clearReceipts(),P([]),Ae(0),K(0),xe(null),ke(Qa(Il.length)),T(null))},[]),ye=Q.useCallback(async()=>{const X=Ge.current;if(!X||fe)return;const ue=++U.current;E.current=ue,ge(!0),xe(null),T(null),ke(Qa(Il.length));try{const we=await X.probeMatrix(Il);if(U.current!==ue)return;ke(we),P(X.receipts()),Ae(X.totalSessionBlocks()),we.blockedCalls>0&&K(Pt=>Pt+1);let Pe;try{const Pt=await Ni(Y);if(U.current!==ue)return;Pe=Pt===ft?{status:"verified",digest:Pt,expected:ft,error:null}:{status:"mismatch",digest:Pt,expected:ft,error:"Computed SHA-256 differs from expected Proof Bundle digest"}}catch(Pt){if(U.current!==ue)return;Pe={status:"error",digest:null,expected:ft,error:Pt instanceof Error?Pt.message:"Unable to compute SHA-256 in browser"}}if(U.current!==ue)return;$(Pe);const Ut=typeof WebAssembly=="object"&&typeof WebSocket=="function",ea=we.maxDecisionMs!==null?` (max ${fn(we.maxDecisionMs,3)})`:"",In=Pe.status==="verified"?"Proof Bundle SHA-256 verified":Pe.status==="mismatch"?"Proof Bundle SHA-256 MISMATCH":"Proof Bundle SHA-256 computation error",ta=se.ok&&!!re?.isCompletePass;we.overall==="verified"&&Pe.status==="verified"&&ta?xe({tone:"ok",summary:`Browser guard & proof bundle verified: ${we.blockedCalls}/${we.totalChecks} calls blocked across ${we.targets.length} RPC hosts${ea}, ${In}, ${Ut?"WASM/WS APIs present":"WASM/WS unavailable"}.`}):we.overall==="error"?xe({tone:"warn",summary:`Browser guard check failed: ${we.errorCalls} API error(s), ${we.blockedCalls}/${we.totalChecks} blocked${ea}, ${In}.`}):we.overall==="unsupported"?xe({tone:"warn",summary:`Browser guard APIs unsupported in this runtime (0/${we.totalChecks} available), ${In}.`}):we.overall==="partial"?xe({tone:"warn",summary:`Partial browser guard check: ${we.blockedCalls}/${we.totalChecks} blocked, ${we.unsupportedCalls} unsupported${ea}, ${In}.`}):xe({tone:"warn",summary:`Blocked ${we.blockedCalls}/${we.totalChecks} browser egress calls${ea}, but ${ta?In:"saved Node proof bundle is incomplete or invalid"}.`})}catch(we){if(U.current!==ue)return;xe({tone:"warn",summary:`Browser guard & proof bundle check failed: ${we instanceof Error?we.message:"unexpected error"}.`})}finally{E.current===ue&&ge(!1)}},[fe,re,se.ok,Y]);if(!se.ok||!re)return u.jsxs("div",{className:"app-shell",children:[u.jsx("header",{className:"studio-topbar",children:u.jsx("div",{className:"topbar-inner",children:u.jsxs("div",{className:"brand-lockup",children:[u.jsx(Ti,{className:"brand-icon"}),u.jsx("span",{className:"brand-name",children:"VeilRPC"})]})})}),u.jsx("main",{className:"studio-main",children:u.jsx("div",{className:"studio-container",children:u.jsxs("section",{className:"invalid-ssot-card",role:"alert","aria-label":"Invalid saved Node proof bundle",children:[u.jsxs("div",{className:"inspector-status-banner inspector-status-banner-warn",children:[u.jsx(Kn,{className:"status-icon"}),u.jsx("span",{children:"Fail-closed: saved Node proof bundle failed structural validation."})]}),u.jsx("h1",{className:"invalid-ssot-title",children:"Saved Node Proof Rejected"}),u.jsx("p",{className:"invalid-ssot-copy",children:"Topology metrics, inspector rendering, and verified report exports are halted because the loaded routing proof does not satisfy core audit schema invariants."}),u.jsx("ul",{className:"invalid-ssot-list",children:se.issues.map((X,ue)=>u.jsx("li",{children:X},`${ue}-${X}`))})]})})})]});const je=I,oe=te[0]??null,Ne=je.receipts.length+Ce,Me=zo(Je,ne),ve=se.ok&&je.verdict==="PASS"&&re.isCompletePass&&W.status==="verified",et=Math.max(je.flows.wallet_metadata_shield.p50Ms??0,je.flows.defi_quote_simulation.p50Ms??0,je.flows.contract_safety_agent.p50Ms??0,1),tt=[{key:"wallet_metadata_shield",label:"Wallet Shield",p50Ms:je.flows.wallet_metadata_shield.p50Ms},{key:"defi_quote_simulation",label:"DeFi Quote",p50Ms:je.flows.defi_quote_simulation.p50Ms},{key:"contract_safety_agent",label:"Contract Agent",p50Ms:je.flows.contract_safety_agent.p50Ms}],_t=je.ip?_l(je.ip.direct,8,5):"unrecorded",Bn=je.ip?_l(je.ip.viaNym,8,5):"unrecorded",G=W.status==="mismatch"?"Digest Mismatch":W.status==="error"?"Hash Error":W.status==="checking"?"Verifying":ve&&re.ipDifferent?"Distinct Exit":"Unverified",Xe=W.status==="verified"?"Verified live run metrics":W.status==="checking"?"Live run metrics (verifying)":"Unverified live run metrics",Ft=W.status==="verified"?"SHA-256 verified":W.status==="checking"?"Verifying SHA-256":W.status==="mismatch"?"SHA-256 mismatch — exports locked":"SHA-256 check unavailable",Et=W.status==="mismatch"||W.status==="error"||C.status==="mismatch"||C.status==="error"?"B1/B2/B3 offline hardening proofs unverified.":W.status==="verified"&&C.status==="verified"?"B1/B2/B3 hardening proofs verified offline.":"B1/B2/B3 offline hardening proofs checking.";return u.jsxs("div",{className:"app-shell",children:[u.jsx("header",{className:"studio-topbar",children:u.jsxs("div",{className:"topbar-inner",children:[u.jsxs("div",{className:"brand-lockup",children:[u.jsx(Ti,{className:"brand-icon"}),u.jsx("span",{className:"brand-name",children:"VeilRPC"})]}),u.jsx("nav",{className:"flow-tabs bench-nav","aria-label":"Privacy workbench",children:["Lookup","Quick Connect","RPC Leak Lab","Proof"].map(X=>u.jsx("button",{className:ie===X?"flow-tab flow-tab-active":"flow-tab","aria-pressed":ie===X,onClick:()=>be(X),children:X},X))}),u.jsx("div",{className:"topbar-actions",children:u.jsx("button",{type:"button",className:"btn-secondary report-trigger",onClick:()=>H(!0),children:"Routing Report"})})]})}),u.jsxs("main",{className:"studio-main",children:[u.jsx("div",{className:"studio-container bench",hidden:ie!=="Lookup",children:u.jsx(tg,{proof:je,active:ie==="Lookup",showProof:()=>be("Proof")})}),u.jsx("div",{className:"studio-container bench",hidden:ie!=="RPC Leak Lab",children:u.jsx(dg,{})}),u.jsx("div",{className:"studio-container bench",hidden:ie!=="Quick Connect",children:u.jsx(fg,{active:ie==="Quick Connect"})}),u.jsxs("div",{className:"studio-container",hidden:ie!=="Proof",children:[u.jsxs("div",{className:"proof-tools",children:[u.jsx("span",{className:"bench-kicker",children:"Pinned Measured Proof · 2026-12-16"}),u.jsx("nav",{className:"flow-tabs","aria-label":"BNB Chain private flows",children:hg.map(X=>u.jsx("button",{type:"button","aria-pressed":A===X.key,className:A===X.key?"flow-tab flow-tab-active":"flow-tab",onClick:()=>S(X.key),children:X.label},X.key))}),u.jsx("button",{type:"button",className:"btn-primary",onClick:()=>void me(),disabled:k,children:u.jsx("span",{children:k?"Simulating":"Simulate Leak"})})]}),u.jsxs("section",{className:"hero-header","aria-label":"Live mainnet proof overview",children:[u.jsx("h1",{className:"hero-title",children:"Zero-Leak BNB Chain RPC over Nym Mixnet"}),u.jsxs("div",{className:"metric-strip tabular","aria-label":Xe,children:[u.jsxs("div",{className:"metric-strip-item",children:[u.jsxs("strong",{className:"metric-strip-value",children:[re.completedRuns," / ",re.totalTargetRuns]}),u.jsx("span",{className:"metric-strip-label",children:"Live Mainnet Runs"})]}),u.jsxs("div",{className:"metric-strip-item",children:[u.jsx("strong",{className:"metric-strip-value",children:re.totalRpcCalls}),u.jsx("span",{className:"metric-strip-label",children:"RPC Calls"})]}),u.jsxs("div",{className:"metric-strip-item",children:[u.jsx("strong",{className:"metric-strip-value",children:re.unexpectedSockets.length}),u.jsx("span",{className:"metric-strip-label",children:"Unexpected Sockets"})]}),u.jsxs("div",{className:"metric-strip-item",children:[u.jsx("strong",{className:"metric-strip-value",children:fn(re.maxNodeDecisionMs,3)}),u.jsx("span",{className:"metric-strip-label",children:"Leak Block"})]})]})]}),u.jsx("section",{className:"topology-section","aria-label":"5-hop Nym Sphinx mixnet routing topology",children:u.jsx(Av,{proof:je,activeFlow:A,leakFlashKey:ee,lastReceipt:oe,totalBlockedCount:Ne,ssotValid:se.ok,shaStatus:W.status})}),u.jsxs("section",{className:"telemetry-grid","aria-label":"Flow latencies and live browser egress guard",children:[u.jsx("div",{className:"telemetry-card",children:u.jsxs("div",{className:"latency-rows",children:[tt.map(X=>{const ue=A===X.key,we=X.p50Ms&&X.p50Ms>0?Math.min(1,Math.max(.06,X.p50Ms/et)):0;return u.jsxs("button",{type:"button",className:ue?"latency-row latency-row-active":"latency-row",onClick:()=>S(X.key),"aria-pressed":ue,children:[u.jsxs("div",{className:"latency-row-head",children:[u.jsx("span",{className:"latency-row-name",children:X.label}),u.jsx("span",{className:"latency-row-stat tabular",children:X.p50Ms!==null?`${Xm(X.p50Ms,2)} p50`:"No run"})]}),u.jsx("div",{className:"latency-bar-track","aria-hidden":"true",children:u.jsx("div",{className:"latency-bar-fill",style:{transform:`scaleX(${we})`}})})]},X.key)}),u.jsxs("div",{className:"ip-delta-row",children:[u.jsxs("div",{className:"latency-row-head",children:[u.jsx("span",{className:"latency-row-name",children:"Clearnet vs Nym IP"}),u.jsx("span",{className:ve&&re.ipDifferent?"ip-status-ok":W.status==="checking"?"ip-status-muted":"ip-status-warn",children:G})]}),u.jsxs("div",{className:"ip-hash-line tabular",children:[u.jsx("code",{children:_t}),u.jsx("span",{className:"ip-hash-sep",children:"vs"}),u.jsx("code",{children:Bn})]})]})]})}),u.jsxs("div",{className:"telemetry-card guard-card",children:[u.jsxs("div",{className:"guard-card-head",children:[u.jsx("h2",{className:"guard-card-title",children:"Browser Egress Guard"}),u.jsx("button",{type:"button",className:"btn-secondary guard-probe-btn",onClick:()=>void ye(),disabled:fe,children:u.jsx("span",{children:fe?"Running Guard Check":"Run Guard Check"})})]}),u.jsx("ul",{className:"guard-probe-list","aria-label":"Browser egress API guard states",children:Fl.map(X=>{const ue=mg(Me.apiStates[X]);return u.jsxs("li",{className:"guard-probe-row",children:[u.jsx("code",{className:"guard-api-name",children:X}),u.jsx("span",{className:`guard-api-status guard-api-status-${ue.tone}`,children:ue.label})]},X)})}),he&&u.jsx("p",{className:`probe-status probe-status-${he.tone}`,role:"status",children:he.summary})]})]}),u.jsx(Iv,{proof:je,activeFlow:A,selectedRun:M,onSelectRun:R,onTestBypassHost:F,onResetCustom:ce,onOpenReport:()=>H(!0),sha256Hex:W.digest,shaStatus:W.status,hardenedShaStatus:C.status,localReviewShaStatus:q.status,ssotValid:se.ok,browserReceiptCount:te.length,totalSessionBlocks:Ce})]})]}),u.jsx("footer",{className:"studio-footer",hidden:ie!=="Proof",children:u.jsx("div",{className:"studio-footer-inner",children:u.jsxs("p",{className:"studio-footer-copy",children:["2026-12-16 live Nym mainnet capture (",Ft,") + live browser egress guard. No live browser Nym tunnel; ",Et]})})}),u.jsx(Pv,{open:b,onClose:()=>H(!1),proof:je,rawProofJson:Y,rawHardenedJson:f,browserReceipts:te,sha256Hex:W.digest,shaStatus:W.status,hardenedShaVerification:C,localReviewShaVerification:q,ssotValid:se.ok,totalSessionBlocks:Ce,matrixStatus:Je,lastTargetReport:ne})]})}av.createRoot(document.getElementById("root")).render(u.jsx(Q.StrictMode,{children:u.jsx(pg,{})}));
