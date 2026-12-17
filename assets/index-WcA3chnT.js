(function(){const d=document.createElement("link").relList;if(d&&d.supports&&d.supports("modulepreload"))return;for(const _ of document.querySelectorAll('link[rel="modulepreload"]'))o(_);new MutationObserver(_=>{for(const E of _)if(E.type==="childList")for(const R of E.addedNodes)R.tagName==="LINK"&&R.rel==="modulepreload"&&o(R)}).observe(document,{childList:!0,subtree:!0});function h(_){const E={};return _.integrity&&(E.integrity=_.integrity),_.referrerPolicy&&(E.referrerPolicy=_.referrerPolicy),_.crossOrigin==="use-credentials"?E.credentials="include":_.crossOrigin==="anonymous"?E.credentials="omit":E.credentials="same-origin",E}function o(_){if(_.ep)return;_.ep=!0;const E=h(_);fetch(_.href,E)}})();var Jr={exports:{}},Mu={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Km;function Av(){if(Km)return Mu;Km=1;var i=Symbol.for("react.transitional.element"),d=Symbol.for("react.fragment");function h(o,_,E){var R=null;if(E!==void 0&&(R=""+E),_.key!==void 0&&(R=""+_.key),"key"in _){E={};for(var X in _)X!=="key"&&(E[X]=_[X])}else E=_;return _=E.ref,{$$typeof:i,type:o,key:R,ref:_!==void 0?_:null,props:E}}return Mu.Fragment=d,Mu.jsx=h,Mu.jsxs=h,Mu}var Im;function Tv(){return Im||(Im=1,Jr.exports=Av()),Jr.exports}var c=Tv(),Kr={exports:{}},ye={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fm;function Mv(){if(Fm)return ye;Fm=1;var i=Symbol.for("react.transitional.element"),d=Symbol.for("react.portal"),h=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),_=Symbol.for("react.profiler"),E=Symbol.for("react.consumer"),R=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),$=Symbol.for("react.memo"),L=Symbol.for("react.lazy"),y=Symbol.for("react.activity"),V=Symbol.for("react.view_transition"),re=Symbol.iterator;function ue(f){return f===null||typeof f!="object"?null:(f=re&&f[re]||f["@@iterator"],typeof f=="function"?f:null)}var ie={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ce=Object.assign,Se={};function pe(f,M,I){this.props=f,this.context=M,this.refs=Se,this.updater=I||ie}pe.prototype.isReactComponent={},pe.prototype.setState=function(f,M){if(typeof f!="object"&&typeof f!="function"&&f!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,f,M,"setState")},pe.prototype.forceUpdate=function(f){this.updater.enqueueForceUpdate(this,f,"forceUpdate")};function H(){}H.prototype=pe.prototype;function Q(f,M,I){this.props=f,this.context=M,this.refs=Se,this.updater=I||ie}var q=Q.prototype=new H;q.constructor=Q,ce(q,pe.prototype),q.isPureReactComponent=!0;var Z=Array.isArray;function B(){}var k={H:null,A:null,T:null,S:null},xe=Object.prototype.hasOwnProperty;function be(f,M,I){var Y=I.ref;return{$$typeof:i,type:f,key:M,ref:Y!==void 0?Y:null,props:I}}function Me(f,M){return be(f.type,M,f.props)}function Ae(f){return typeof f=="object"&&f!==null&&f.$$typeof===i}function De(f){var M={"=":"=0",":":"=2"};return"$"+f.replace(/[=:]/g,function(I){return M[I]})}var _e=/\/+/g;function K(f,M){return typeof f=="object"&&f!==null&&f.key!=null?De(""+f.key):M.toString(36)}function T(f){switch(f.status){case"fulfilled":return f.value;case"rejected":throw f.reason;default:switch(typeof f.status=="string"?f.then(B,B):(f.status="pending",f.then(function(M){f.status==="pending"&&(f.status="fulfilled",f.value=M)},function(M){f.status==="pending"&&(f.status="rejected",f.reason=M)})),f.status){case"fulfilled":return f.value;case"rejected":throw f.reason}}throw f}function j(f,M,I,Y,le){var me=typeof f;(me==="undefined"||me==="boolean")&&(f=null);var W=!1;if(f===null)W=!0;else switch(me){case"bigint":case"string":case"number":W=!0;break;case"object":switch(f.$$typeof){case i:case d:W=!0;break;case L:return W=f._init,j(W(f._payload),M,I,Y,le)}}if(W)return le=le(f),W=Y===""?"."+K(f,0):Y,Z(le)?(I="",W!=null&&(I=W.replace(_e,"$&/")+"/"),j(le,M,I,"",function(Ye){return Ye})):le!=null&&(Ae(le)&&(le=Me(le,I+(le.key==null||f&&f.key===le.key?"":(""+le.key).replace(_e,"$&/")+"/")+W)),M.push(le)),1;W=0;var F=Y===""?".":Y+":";if(Z(f))for(var te=0;te<f.length;te++)Y=f[te],me=F+K(Y,te),W+=j(Y,M,I,me,le);else if(te=ue(f),typeof te=="function")for(f=te.call(f),te=0;!(Y=f.next()).done;)Y=Y.value,me=F+K(Y,te++),W+=j(Y,M,I,me,le);else if(me==="object"){if(typeof f.then=="function")return j(T(f),M,I,Y,le);throw M=String(f),Error("Objects are not valid as a React child (found: "+(M==="[object Object]"?"object with keys {"+Object.keys(f).join(", ")+"}":M)+"). If you meant to render a collection of children, use an array instead.")}return W}function G(f,M,I){if(f==null)return f;var Y=[],le=0;return j(f,Y,"","",function(me){return M.call(I,me,le++)}),Y}function ge(f){if(f._status===-1){var M=f._result,I=M();I.then(function(Y){(f._status===0||f._status===-1)&&(f._status=1,f._result=Y,I.status===void 0&&(I.status="fulfilled",I.value=Y))},function(Y){(f._status===0||f._status===-1)&&(f._status=2,f._result=Y,I.status===void 0&&(I.status="rejected",I.reason=Y))}),f._status===-1&&(f._status=0,f._result=I)}if(f._status===1)return f._result.default;throw f._result}var we=typeof reportError=="function"?reportError:function(f){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var M=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof f=="object"&&f!==null&&typeof f.message=="string"?String(f.message):String(f),error:f});if(!window.dispatchEvent(M))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",f);return}console.error(f)};function Xe(f){var M=k.T,I={};I.types=M!==null?M.types:null,k.T=I;try{var Y=f(),le=k.S;le!==null&&le(I,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(B,we)}catch(me){we(me)}finally{M!==null&&I.types!==null&&(M.types=I.types),k.T=M}}function U(f){var M=k.T;if(M!==null){var I=M.types;I===null?M.types=[f]:I.indexOf(f)===-1&&I.push(f)}else Xe(U.bind(null,f))}var A={map:G,forEach:function(f,M,I){G(f,function(){M.apply(this,arguments)},I)},count:function(f){var M=0;return G(f,function(){M++}),M},toArray:function(f){return G(f,function(M){return M})||[]},only:function(f){if(!Ae(f))throw Error("React.Children.only expected to receive a single React element child.");return f}};return ye.Activity=y,ye.Children=A,ye.Component=pe,ye.Fragment=h,ye.Profiler=_,ye.PureComponent=Q,ye.StrictMode=o,ye.Suspense=w,ye.ViewTransition=V,ye.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=k,ye.__COMPILER_RUNTIME={__proto__:null,c:function(f){return k.H.useMemoCache(f)}},ye.addTransitionType=U,ye.cache=function(f){return function(){return f.apply(null,arguments)}},ye.cacheSignal=function(){return null},ye.cloneElement=function(f,M,I){if(f==null)throw Error("The argument must be a React element, but you passed "+f+".");var Y=ce({},f.props),le=f.key;if(M!=null)for(me in M.key!==void 0&&(le=""+M.key),M)!xe.call(M,me)||me==="key"||me==="__self"||me==="__source"||me==="ref"&&M.ref===void 0||(Y[me]=M[me]);var me=arguments.length-2;if(me===1)Y.children=I;else if(1<me){for(var W=Array(me),F=0;F<me;F++)W[F]=arguments[F+2];Y.children=W}return be(f.type,le,Y)},ye.createContext=function(f){return f={$$typeof:R,_currentValue:f,_currentValue2:f,_threadCount:0,Provider:null,Consumer:null},f.Provider=f,f.Consumer={$$typeof:E,_context:f},f},ye.createElement=function(f,M,I){var Y,le={},me=null;if(M!=null)for(Y in M.key!==void 0&&(me=""+M.key),M)xe.call(M,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(le[Y]=M[Y]);var W=arguments.length-2;if(W===1)le.children=I;else if(1<W){for(var F=Array(W),te=0;te<W;te++)F[te]=arguments[te+2];le.children=F}if(f&&f.defaultProps)for(Y in W=f.defaultProps,W)le[Y]===void 0&&(le[Y]=W[Y]);return be(f,me,le)},ye.createRef=function(){return{current:null}},ye.forwardRef=function(f){return{$$typeof:X,render:f}},ye.isValidElement=Ae,ye.lazy=function(f){return{$$typeof:L,_payload:{_status:-1,_result:f},_init:ge}},ye.memo=function(f,M){return{$$typeof:$,type:f,compare:M===void 0?null:M}},ye.startTransition=Xe,ye.unstable_useCacheRefresh=function(){return k.H.useCacheRefresh()},ye.use=function(f){return k.H.use(f)},ye.useActionState=function(f,M,I){return k.H.useActionState(f,M,I)},ye.useCallback=function(f,M){return k.H.useCallback(f,M)},ye.useContext=function(f){return k.H.useContext(f)},ye.useDebugValue=function(){},ye.useDeferredValue=function(f,M){return k.H.useDeferredValue(f,M)},ye.useEffect=function(f,M){return k.H.useEffect(f,M)},ye.useEffectEvent=function(f){return k.H.useEffectEvent(f)},ye.useId=function(){return k.H.useId()},ye.useImperativeHandle=function(f,M,I){return k.H.useImperativeHandle(f,M,I)},ye.useInsertionEffect=function(f,M){return k.H.useInsertionEffect(f,M)},ye.useLayoutEffect=function(f,M){return k.H.useLayoutEffect(f,M)},ye.useMemo=function(f,M){return k.H.useMemo(f,M)},ye.useOptimistic=function(f,M){return k.H.useOptimistic(f,M)},ye.useReducer=function(f,M,I){return k.H.useReducer(f,M,I)},ye.useRef=function(f){return k.H.useRef(f)},ye.useState=function(f){return k.H.useState(f)},ye.useSyncExternalStore=function(f,M,I){return k.H.useSyncExternalStore(f,M,I)},ye.useTransition=function(){return k.H.useTransition()},ye.version="19.3.1",ye}var Wm;function yo(){return Wm||(Wm=1,Kr.exports=Mv()),Kr.exports}var ne=yo(),Ir={exports:{}},Cu={},Fr={exports:{}},Wr={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pm;function Cv(){return Pm||(Pm=1,(function(i){function d(T,j){var G=T.length;T.push(j);e:for(;0<G;){var ge=G-1>>>1,we=T[ge];if(0<_(we,j))T[ge]=j,T[G]=we,G=ge;else break e}}function h(T){return T.length===0?null:T[0]}function o(T){if(T.length===0)return null;var j=T[0],G=T.pop();if(G!==j){T[0]=G;e:for(var ge=0,we=T.length,Xe=we>>>1;ge<Xe;){var U=2*(ge+1)-1,A=T[U],f=U+1,M=T[f];if(0>_(A,G))f<we&&0>_(M,A)?(T[ge]=M,T[f]=G,ge=f):(T[ge]=A,T[U]=G,ge=U);else if(f<we&&0>_(M,G))T[ge]=M,T[f]=G,ge=f;else break e}}return j}function _(T,j){var G=T.sortIndex-j.sortIndex;return G!==0?G:T.id-j.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var E=performance;i.unstable_now=function(){return E.now()}}else{var R=Date,X=R.now();i.unstable_now=function(){return R.now()-X}}var w=[],$=[],L=1,y=null,V=3,re=!1,ue=!1,ie=!1,ce=!1,Se=typeof setTimeout=="function"?setTimeout:null,pe=typeof clearTimeout=="function"?clearTimeout:null,H=typeof setImmediate<"u"?setImmediate:null;function Q(T){for(var j=h($);j!==null;){if(j.callback===null)o($);else if(j.startTime<=T)o($),j.sortIndex=j.expirationTime,d(w,j);else break;j=h($)}}function q(T){if(ie=!1,Q(T),!ue)if(h(w)!==null)ue=!0,Z||(Z=!0,Ae());else{var j=h($);j!==null&&K(q,j.startTime-T)}}var Z=!1,B=-1,k=5,xe=-1;function be(){return ce?!0:!(i.unstable_now()-xe<k)}function Me(){if(ce=!1,Z){var T=i.unstable_now();xe=T;var j=!0;try{e:{ue=!1,ie&&(ie=!1,pe(B),B=-1),re=!0;var G=V;try{t:{for(Q(T),y=h(w);y!==null&&!(y.expirationTime>T&&be());){var ge=y.callback;if(typeof ge=="function"){y.callback=null,V=y.priorityLevel;var we=ge(y.expirationTime<=T);if(T=i.unstable_now(),typeof we=="function"){y.callback=we,Q(T),j=!0;break t}y===h(w)&&o(w),Q(T)}else o(w);y=h(w)}if(y!==null)j=!0;else{var Xe=h($);Xe!==null&&K(q,Xe.startTime-T),j=!1}}break e}finally{y=null,V=G,re=!1}j=void 0}}finally{j?Ae():Z=!1}}}var Ae;if(typeof H=="function")Ae=function(){H(Me)};else if(typeof MessageChannel<"u"){var De=new MessageChannel,_e=De.port2;De.port1.onmessage=Me,Ae=function(){_e.postMessage(null)}}else Ae=function(){Se(Me,0)};function K(T,j){B=Se(function(){T(i.unstable_now())},j)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(T){T.callback=null},i.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):k=0<T?Math.floor(1e3/T):5},i.unstable_getCurrentPriorityLevel=function(){return V},i.unstable_next=function(T){switch(V){case 1:case 2:case 3:var j=3;break;default:j=V}var G=V;V=j;try{return T()}finally{V=G}},i.unstable_requestPaint=function(){ce=!0},i.unstable_runWithPriority=function(T,j){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var G=V;V=T;try{return j()}finally{V=G}},i.unstable_scheduleCallback=function(T,j,G){var ge=i.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?ge+G:ge):G=ge,T){case 1:var we=-1;break;case 2:we=250;break;case 5:we=1073741823;break;case 4:we=1e4;break;default:we=5e3}return we=G+we,T={id:L++,callback:j,priorityLevel:T,startTime:G,expirationTime:we,sortIndex:-1},G>ge?(T.sortIndex=G,d($,T),h(w)===null&&T===h($)&&(ie?(pe(B),B=-1):ie=!0,K(q,G-ge))):(T.sortIndex=we,d(w,T),ue||re||(ue=!0,Z||(Z=!0,Ae()))),T},i.unstable_shouldYield=be,i.unstable_wrapCallback=function(T){var j=V;return function(){var G=V;V=j;try{return T.apply(this,arguments)}finally{V=G}}}})(Wr)),Wr}var eh;function Ov(){return eh||(eh=1,Fr.exports=Cv()),Fr.exports}var Pr={exports:{}},gt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var th;function jv(){if(th)return gt;th=1;var i=yo();function d(L){var y="https://react.dev/errors/"+L;if(1<arguments.length){y+="?args[]="+encodeURIComponent(arguments[1]);for(var V=2;V<arguments.length;V++)y+="&args[]="+encodeURIComponent(arguments[V])}return"Minified React error #"+L+"; visit "+y+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(){}var o={d:{f:h,r:function(){throw Error(d(522))},D:h,C:h,L:h,m:h,X:h,S:h,M:h},p:0,findDOMNode:null},_=Symbol.for("react.portal"),E=Symbol.for("react.recoverable"),R=Symbol.for("react.optimistic_key");function X(L,y,V){var re=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:_,key:re==null?null:re===R?R:""+re,children:L,containerInfo:y,implementation:V}}var w=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function $(L,y){if(L==="font")return"";if(typeof y=="string")return y==="use-credentials"?y:""}return gt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,gt.browser=function(L){return{$$typeof:E,_reason:L}},gt.createPortal=function(L,y){var V=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!y||y.nodeType!==1&&y.nodeType!==9&&y.nodeType!==11)throw Error(d(299));return X(L,y,null,V)},gt.flushSync=function(L){var y=w.T,V=o.p;try{if(w.T=null,o.p=2,L)return L()}finally{w.T=y,o.p=V,o.d.f()}},gt.preconnect=function(L,y){typeof L=="string"&&(y?(y=y.crossOrigin,y=typeof y=="string"?y==="use-credentials"?y:"":void 0):y=null,o.d.C(L,y))},gt.prefetchDNS=function(L){typeof L=="string"&&o.d.D(L)},gt.preinit=function(L,y){if(typeof L=="string"&&y&&typeof y.as=="string"){var V=y.as,re=$(V,y.crossOrigin),ue=typeof y.integrity=="string"?y.integrity:void 0,ie=typeof y.fetchPriority=="string"?y.fetchPriority:void 0;V==="style"?o.d.S(L,typeof y.precedence=="string"?y.precedence:void 0,{crossOrigin:re,integrity:ue,fetchPriority:ie}):V==="script"&&o.d.X(L,{crossOrigin:re,integrity:ue,fetchPriority:ie,nonce:typeof y.nonce=="string"?y.nonce:void 0})}},gt.preinitModule=function(L,y){if(typeof L=="string")if(typeof y=="object"&&y!==null){if(y.as==null||y.as==="script"){var V=$(y.as,y.crossOrigin);o.d.M(L,{crossOrigin:V,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0})}}else y==null&&o.d.M(L)},gt.preload=function(L,y){if(typeof L=="string"&&typeof y=="object"&&y!==null&&typeof y.as=="string"){var V=y.as,re=$(V,y.crossOrigin);o.d.L(L,V,{crossOrigin:re,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,type:typeof y.type=="string"?y.type:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0,referrerPolicy:typeof y.referrerPolicy=="string"?y.referrerPolicy:void 0,imageSrcSet:typeof y.imageSrcSet=="string"?y.imageSrcSet:void 0,imageSizes:typeof y.imageSizes=="string"?y.imageSizes:void 0,media:typeof y.media=="string"?y.media:void 0})}},gt.preloadModule=function(L,y){if(typeof L=="string")if(y){var V=$(y.as,y.crossOrigin);o.d.m(L,{as:typeof y.as=="string"&&y.as!=="script"?y.as:void 0,crossOrigin:V,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0})}else o.d.m(L)},gt.requestFormReset=function(L){o.d.r(L)},gt.unstable_batchedUpdates=function(L,y){return L(y)},gt.useFormState=function(L,y,V){return w.H.useFormState(L,y,V)},gt.useFormStatus=function(){return w.H.useHostTransitionStatus()},gt.version="19.3.1",gt}var nh;function Bv(){if(nh)return Pr.exports;nh=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(d){console.error(d)}}return i(),Pr.exports=jv(),Pr.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lh;function Rv(){if(lh)return Cu;lh=1;var i=Ov(),d=yo(),h=Bv();function o(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function _(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function E(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function R(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function X(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function w(e){if(E(e)!==e)throw Error(o(188))}function $(e){var t=e.alternate;if(!t){if(t=E(e),t===null)throw Error(o(188));return t!==e?null:e}for(var n=e,l=t;;){var a=n.return;if(a===null)break;var u=a.alternate;if(u===null){if(l=a.return,l!==null){n=l;continue}break}if(a.child===u.child){for(u=a.child;u;){if(u===n)return w(a),e;if(u===l)return w(a),t;u=u.sibling}throw Error(o(188))}if(n.return!==l.return)n=a,l=u;else{for(var s=!1,r=a.child;r;){if(r===n){s=!0,n=a,l=u;break}if(r===l){s=!0,l=a,n=u;break}r=r.sibling}if(!s){for(r=u.child;r;){if(r===n){s=!0,n=u,l=a;break}if(r===l){s=!0,l=u,n=a;break}r=r.sibling}if(!s)throw Error(o(189))}}if(n.alternate!==l)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:t}function L(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=L(e),t!==null)return t;e=e.sibling}return null}function y(e,t,n,l,a,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,l,a,u)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&y(e.child,t,n,l,a,u))return!0;e=e.sibling}return!1}function V(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function re(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function ue(e){var t=[null,null],n=V(e);return n===null||ie(t,e,n.child,{foundSelf:!1}),t}function ie(e,t,n,l){for(;n!==null;){if(n===t)l.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(l.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&ie(e,t,n.child,l))return!0;n=n.sibling}return!1}function ce(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(o(559))}}var Se=null,pe=null;function H(e,t,n){return e===n?!0:e===t?(Se=e,!0):!1}function Q(e,t,n){return e===n?(pe=e,!1):e===t?(pe!==null&&(Se=e),!0):!1}function q(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Z(e,t,n){for(var l=0,a=e;a;a=n(a))l++;a=0;for(var u=t;u;u=n(u))a++;for(;0<l-a;)e=n(e),l--;for(;0<a-l;)t=n(t),a--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var B=Object.assign,k=Symbol.for("react.element"),xe=Symbol.for("react.transitional.element"),be=Symbol.for("react.portal"),Me=Symbol.for("react.fragment"),Ae=Symbol.for("react.strict_mode"),De=Symbol.for("react.profiler"),_e=Symbol.for("react.consumer"),K=Symbol.for("react.context"),T=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),G=Symbol.for("react.suspense_list"),ge=Symbol.for("react.memo"),we=Symbol.for("react.lazy"),Xe=Symbol.for("react.activity"),U=Symbol.for("react.legacy_hidden"),A=Symbol.for("react.memo_cache_sentinel"),f=Symbol.for("react.view_transition"),M=Symbol.for("react.recoverable"),I=Symbol.iterator;function Y(e){return e===null||typeof e!="object"?null:(e=I&&e[I]||e["@@iterator"],typeof e=="function"?e:null)}var le=Symbol.for("react.client.reference");function me(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===le?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Me:return"Fragment";case De:return"Profiler";case Ae:return"StrictMode";case j:return"Suspense";case G:return"SuspenseList";case Xe:return"Activity";case f:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case be:return"Portal";case K:return e.displayName||"Context";case _e:return(e._context.displayName||"Context")+".Consumer";case T:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ge:return t=e.displayName||null,t!==null?t:me(e.type)||"Memo";case we:t=e._payload,e=e._init;try{return me(e(t))}catch{}}return null}var W=Array.isArray,F=d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,te=h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ye={pending:!1,data:null,method:null,action:null},ae=[],z=-1;function oe(e){return{current:e}}function fe(e){0>z||(e.current=ae[z],ae[z]=null,z--)}function de(e,t){z++,ae[z]=e.current,e.current=t}var D=oe(null),ve=oe(null),et=oe(null),Fe=oe(null);function Xt(e,t){switch(de(et,t),de(ve,e),de(D,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?am(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=am(t),e=um(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}fe(D),de(D,e)}function St(){fe(D),fe(ve),fe(et)}function Vl(e){var t=e.memoizedState;t!==null&&(Ma._currentValue=t.memoizedState,de(Fe,e)),t=D.current;var n=um(t,e.type);t!==n&&(de(ve,e),de(D,n))}function Hu(e){ve.current===e&&(fe(D),fe(ve)),Fe.current===e&&(fe(Fe),Ma._currentValue=Ye)}var pi,_o;function Ln(e){if(pi===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);pi=t&&t[1]||"",_o=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+pi+e+_o}var yi=!1;function vi(e,t){if(!e||yi)return"";yi=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var O=function(){throw Error()};if(Object.defineProperty(O.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(O,[])}catch(J){var v=J}Reflect.construct(e,[],O)}else{try{O.call()}catch(J){v=J}O=!1;try{var x=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),O=!0,new e}finally{O&&(x!==void 0?Object.defineProperty(e.prototype,"props",x):delete e.prototype.props)}}}else{try{throw Error()}catch(J){v=J}(O=e())&&typeof O.catch=="function"&&O.catch(function(){})}}catch(J){if(J&&v&&typeof J.stack=="string")return[J.stack,v.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=l.DetermineComponentFrameRoot(),s=u[0],r=u[1];if(s&&r){var m=s.split(`
`),g=r.split(`
`);for(a=l=0;l<m.length&&!m[l].includes("DetermineComponentFrameRoot");)l++;for(;a<g.length&&!g[a].includes("DetermineComponentFrameRoot");)a++;if(l===m.length||a===g.length)for(l=m.length-1,a=g.length-1;1<=l&&0<=a&&m[l]!==g[a];)a--;for(;1<=l&&0<=a;l--,a--)if(m[l]!==g[a]){if(l!==1||a!==1)do if(l--,a--,0>a||m[l]!==g[a]){var N=`
`+m[l].replace(" at new "," at ");return e.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",e.displayName)),N}while(1<=l&&0<=a);break}}}finally{yi=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Ln(n):""}function Oh(e,t){switch(e.tag){case 26:case 27:case 5:return Ln(e.type);case 16:return Ln("Lazy");case 13:return e.child!==t&&t!==null?Ln("Suspense Fallback"):Ln("Suspense");case 19:return Ln("SuspenseList");case 0:case 15:return vi(e.type,!1);case 11:return vi(e.type.render,!1);case 1:return vi(e.type,!0);case 31:return Ln("Activity");case 30:return Ln("ViewTransition");default:return""}}function wo(e){try{var t="",n=null;do t+=Oh(e,n),n=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var bi=Object.prototype.hasOwnProperty,gi=i.unstable_scheduleCallback,Si=i.unstable_cancelCallback,jh=i.unstable_shouldYield,Bh=i.unstable_requestPaint,Rt=i.unstable_now,Rh=i.unstable_getCurrentPriorityLevel,Ao=i.unstable_ImmediatePriority,To=i.unstable_UserBlockingPriority,Uu=i.unstable_NormalPriority,kh=i.unstable_LowPriority,Mo=i.unstable_IdlePriority,zh=i.log,Dh=i.unstable_setDisableYieldValue,za=null,kt=null;function Vn(e){if(typeof zh=="function"&&Dh(e),kt&&typeof kt.setStrictMode=="function")try{kt.setStrictMode(za,e)}catch{}}var zt=Math.clz32?Math.clz32:qh,Hh=Math.log,Uh=Math.LN2;function qh(e){return e>>>=0,e===0?32:31-(Hh(e)/Uh|0)|0}var qu=256,Lu=262144,Vu=4194304;function yl(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Yu(e,t,n){var l=e.pendingLanes;if(l===0)return 0;var a=0,u=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var r=l&134217727;return r!==0?(l=r&~u,l!==0?a=yl(l):(s&=r,s!==0?a=yl(s):n||(n=r&~e,n!==0&&(a=yl(n))))):(r=l&~u,r!==0?a=yl(r):s!==0?a=yl(s):n||(n=l&~e,n!==0&&(a=yl(n)))),a===0?0:t!==0&&t!==a&&(t&u)===0&&(u=a&-a,n=t&-t,u>=n||u===32&&(n&4194048)!==0)?t:a}function Da(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Co(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-zt(n),a=1<<l;t|=e[l],n&=~a}return t}function Lh(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Oo(){var e=Vu;return Vu<<=1,(Vu&62914560)===0&&(Vu=4194304),e}function xi(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ha(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Vh(e,t,n,l,a,u){var s=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var r=e.entanglements,m=e.expirationTimes,g=e.hiddenUpdates;for(n=s&~n;0<n;){var N=31-zt(n),O=1<<N;r[N]=0,m[N]=-1;var v=g[N];if(v!==null)for(g[N]=null,N=0;N<v.length;N++){var x=v[N];x!==null&&(x.lane&=-536870913)}n&=~O}l!==0&&jo(e,l,0),u!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=u&~(s&~t))}function jo(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-zt(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|n&261930}function Bo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var l=31-zt(n),a=1<<l;a&t|e[l]&t&&(e[l]|=t),n&=~a}}function Ro(e,t){var n=t&-t;return n=(n&42)!==0?1:Ni(n),(n&(e.suspendedLanes|t))!==0?0:n}function Ni(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ei(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function ko(){var e=te.p;return e!==0?e:(e=window.event,e===void 0?32:Ym(e.type))}function zo(e,t){var n=te.p;try{return te.p=e,t()}finally{te.p=n}}var wn=Math.random().toString(36).slice(2),mt="__reactFiber$"+wn,Tt="__reactProps$"+wn,Yl="__reactContainer$"+wn,Do="__reactEvents$"+wn,Yh="__reactListeners$"+wn,Gh="__reactHandles$"+wn,Ho="__reactResources$"+wn,Ua="__reactMarker$"+wn,Gu="__reactLoad$"+wn;function $u(e){delete e[mt],delete e[Tt],delete e[Yh],delete e[Gh]}function vl(e){var t;if(t=e[mt])return t;for(var n=e.parentNode;n;){if(t=n[Yl]||n[mt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Nm(e);e!==null;){if(n=e[mt])return n;e=Nm(e)}return t}e=n,n=e.parentNode}return null}function Gl(e){if(e=e[mt]||e[Yl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function qa(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(o(33))}function $l(e){var t=e[Ho];return t||(t=e[Ho]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function rt(e){e[Ua]=!0}function Uo(e){e[Gu]=void 0}var qo=new Set,Lo={};function bl(e,t){Xl(e,t),Xl(e+"Capture",t)}function Xl(e,t){for(Lo[e]=t,e=0;e<t.length;e++)qo.add(t[e])}var $h=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Vo={},Yo={};function Xh(e){return bi.call(Yo,e)?!0:bi.call(Vo,e)?!1:$h.test(e)?Yo[e]=!0:(Vo[e]=!0,!1)}var ke=!1;function Go(){var e=ke;return ke=!1,e}function Xu(e,t,n){if(Xh(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Qu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function An(e,t,n,l){if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,l)}}function Dt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function $o(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Qh(e,t,n){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var a=l.get,u=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(s){n=""+s,u.call(this,s)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function _i(e){if(!e._valueTracker){var t=$o(e)?"checked":"value";e._valueTracker=Qh(e,t,""+e[t])}}function Xo(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),l="";return e&&(l=$o(e)?e.checked?"true":"false":e.value),e=l,e!==n?(t.setValue(e),!0):!1}var Zh=/[\n"\\]/g;function Qt(e){return e.replace(Zh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function wi(e,t,n,l,a,u,s,r){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Dt(t)):e.value!==""+Dt(t)&&(e.value=""+Dt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?s==="number"&&e.value==t?Ai(e,Dt(e.value)):Ai(e,Dt(t)):n!=null?Ai(e,Dt(n)):l!=null&&e.removeAttribute("value"),a==null&&u!=null&&(e.defaultChecked=!!u),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.name=""+Dt(r):e.removeAttribute("name")}function Qo(e,t,n,l,a,u,s,r){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),t!=null||n!=null){if(!(u!=="submit"&&u!=="reset"||t!=null)){_i(e);return}n=n!=null?""+Dt(n):"",t=t!=null?""+Dt(t):n,r||t===e.value||(e.value=t),e.defaultValue=t}l=l??a,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=r?e.checked:!!l,e.defaultChecked=!!l,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),_i(e)}function Ai(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Ql(e,t,n,l){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&l&&(e[n].defaultSelected=!0)}else{for(n=""+Dt(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,l&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function Zo(e,t,n){if(t!=null&&(t=""+Dt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Dt(n):""}function Jo(e,t,n,l){if(t==null){if(l!=null){if(n!=null)throw Error(o(92));if(W(l)){if(1<l.length)throw Error(o(93));l=l[0]}n=l}n==null&&(n=""),t=n}n=Dt(t),e.defaultValue=n,l=e.textContent,l===n&&l!==""&&l!==null&&(e.value=l),_i(e)}function Zl(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Jh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ko(e,t,n){var l=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,n):typeof n!="number"||n===0||Jh.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Io(e,t,n){if(t!=null&&typeof t!="object")throw Error(o(62));if(e=e.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",ke=!0);for(var a in t)l=t[a],t.hasOwnProperty(a)&&n[a]!==l&&(Ko(e,a,l),ke=!0)}else for(var u in t)t.hasOwnProperty(u)&&Ko(e,u,t[u])}function Ti(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Kh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ih=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zu(e){return Ih.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function dn(){}var Mi=null;function Ci(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Jl=null,Kl=null;function Fo(e){var t=Gl(e);if(t&&(e=t.stateNode)){var n=e[Tt]||null;e:switch(e=t.stateNode,t.type){case"input":if(wi(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Qt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var l=n[t];if(l!==e&&l.form===e.form){var a=l[Tt]||null;if(!a)throw Error(o(90));wi(l,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)l=n[t],l.form===e.form&&Xo(l)}break e;case"textarea":Zo(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Ql(e,!!n.multiple,t,!1)}}}var Oi=!1;function Wo(e,t,n){if(Oi)return e(t,n);Oi=!0;try{var l=e(t);return l}finally{if(Oi=!1,(Jl!==null||Kl!==null)&&(Zs(),Jl&&(t=Jl,e=Kl,Kl=Jl=null,Fo(t),e)))for(t=0;t<e.length;t++)Fo(e[t])}}function La(e,t){var n=e.stateNode;if(n===null)return null;var l=n[Tt]||null;if(l===null)return null;n=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(o(231,t,typeof n));return n}var Tn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ji=!1;if(Tn)try{var Va={};Object.defineProperty(Va,"passive",{get:function(){ji=!0}}),window.addEventListener("test",Va,Va),window.removeEventListener("test",Va,Va)}catch{ji=!1}var Yn=null,Bi=null,Ju=null;function Po(){if(Ju)return Ju;var e,t=Bi,n=t.length,l,a="value"in Yn?Yn.value:Yn.textContent,u=a.length;for(e=0;e<n&&t[e]===a[e];e++);var s=n-e;for(l=1;l<=s&&t[n-l]===a[u-l];l++);return Ju=a.slice(e,1<l?1-l:void 0)}function Ku(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Iu(){return!0}function ef(){return!1}function Nt(e){function t(n,l,a,u,s){this._reactName=n,this._targetInst=a,this.type=l,this.nativeEvent=u,this.target=s,this.currentTarget=null;for(var r in e)e.hasOwnProperty(r)&&(n=e[r],this[r]=n?n(u):u[r]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Iu:ef,this.isPropagationStopped=ef,this}return B(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Iu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Iu)},persist:function(){},isPersistent:Iu}),t}var Gn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fu=Nt(Gn),Ya=B({},Gn,{view:0,detail:0}),Fh=Nt(Ya),Ri,ki,Ga,Wu=B({},Ya,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Di,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ga&&(Ga&&e.type==="mousemove"?(Ri=e.screenX-Ga.screenX,ki=e.screenY-Ga.screenY):ki=Ri=0,Ga=e),Ri)},movementY:function(e){return"movementY"in e?e.movementY:ki}}),tf=Nt(Wu),Wh=B({},Wu,{dataTransfer:0}),Ph=Nt(Wh),ep=B({},Ya,{relatedTarget:0}),zi=Nt(ep),tp=B({},Gn,{animationName:0,elapsedTime:0,pseudoElement:0}),np=Nt(tp),lp=B({},Gn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ap=Nt(lp),up=B({},Gn,{data:0}),nf=Nt(up),sp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ip={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=cp[e])?!!t[e]:!1}function Di(){return rp}var op=B({},Ya,{key:function(e){if(e.key){var t=sp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ku(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ip[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Di,charCode:function(e){return e.type==="keypress"?Ku(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ku(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),fp=Nt(op),dp=B({},Wu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lf=Nt(dp),mp=B({},Gn,{submitter:0}),hp=Nt(mp),pp=B({},Ya,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Di}),yp=Nt(pp),vp=B({},Gn,{propertyName:0,elapsedTime:0,pseudoElement:0}),bp=Nt(vp),gp=B({},Wu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Sp=Nt(gp),xp=B({},Gn,{newState:0,oldState:0,source:0}),Np=Nt(xp),Ep=[9,13,27,32],Hi=Tn&&"CompositionEvent"in window,$a=null;Tn&&"documentMode"in document&&($a=document.documentMode);var _p=Tn&&"TextEvent"in window&&!$a,af=Tn&&(!Hi||$a&&8<$a&&11>=$a),uf=" ",sf=!1;function cf(e,t){switch(e){case"keyup":return Ep.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Il=!1;function wp(e,t){switch(e){case"compositionend":return rf(t);case"keypress":return t.which!==32?null:(sf=!0,uf);case"textInput":return e=t.data,e===uf&&sf?null:e;default:return null}}function Ap(e,t){if(Il)return e==="compositionend"||!Hi&&cf(e,t)?(e=Po(),Ju=Bi=Yn=null,Il=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return af&&t.locale!=="ko"?null:t.data;default:return null}}var Tp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function of(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Tp[e.type]:t==="textarea"}function ff(e,t,n,l){Jl?Kl?Kl.push(l):Kl=[l]:Jl=l,t=Ps(t,"onChange"),0<t.length&&(n=new Fu("onChange","change",null,n,l),e.push({event:n,listeners:t}))}var Xa=null,Qa=null;function Mp(e){W0(e,0)}function Pu(e){var t=qa(e);if(Xo(t))return e}function df(e,t){if(e==="change")return t}var mf=!1;if(Tn){var Ui;if(Tn){var qi="oninput"in document;if(!qi){var hf=document.createElement("div");hf.setAttribute("oninput","return;"),qi=typeof hf.oninput=="function"}Ui=qi}else Ui=!1;mf=Ui&&(!document.documentMode||9<document.documentMode)}function pf(){Xa&&(Xa.detachEvent("onpropertychange",yf),Qa=Xa=null)}function yf(e){if(e.propertyName==="value"&&Pu(Qa)){var t=[];ff(t,Qa,e,Ci(e)),Wo(Mp,t)}}function Cp(e,t,n){e==="focusin"?(pf(),Xa=t,Qa=n,Xa.attachEvent("onpropertychange",yf)):e==="focusout"&&pf()}function Op(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Pu(Qa)}function jp(e,t){if(e==="click")return Pu(t)}function Bp(e,t){if(e==="input"||e==="change")return Pu(t)}function Rp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ht=typeof Object.is=="function"?Object.is:Rp;function Za(e,t){if(Ht(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),l=Object.keys(t);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var a=n[l];if(!bi.call(t,a)||!Ht(e[a],t[a]))return!1}return!0}function Li(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function vf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bf(e,t){var n=vf(e);e=0;for(var l;n;){if(n.nodeType===3){if(l=e+n.textContent.length,e<=t&&l>=t)return{node:n,offset:t-e};e=l}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=vf(n)}}function gf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?gf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Sf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Li(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Li(e.document)}return t}function Vi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var kp=Tn&&"documentMode"in document&&11>=document.documentMode,Fl=null,Yi=null,Ja=null,Gi=!1;function xf(e,t,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Gi||Fl==null||Fl!==Li(l)||(l=Fl,"selectionStart"in l&&Vi(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Ja&&Za(Ja,l)||(Ja=l,l=Ps(Yi,"onSelect"),0<l.length&&(t=new Fu("onSelect","select",null,t,n),e.push({event:t,listeners:l}),t.target=Fl)))}function gl(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Wl={animationend:gl("Animation","AnimationEnd"),animationiteration:gl("Animation","AnimationIteration"),animationstart:gl("Animation","AnimationStart"),transitionrun:gl("Transition","TransitionRun"),transitionstart:gl("Transition","TransitionStart"),transitioncancel:gl("Transition","TransitionCancel"),transitionend:gl("Transition","TransitionEnd")},$i={},Nf={};Tn&&(Nf=document.createElement("div").style,"AnimationEvent"in window||(delete Wl.animationend.animation,delete Wl.animationiteration.animation,delete Wl.animationstart.animation),"TransitionEvent"in window||delete Wl.transitionend.transition);function Sl(e){if($i[e])return $i[e];if(!Wl[e])return e;var t=Wl[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Nf)return $i[e]=t[n];return e}var Ef=Sl("animationend"),_f=Sl("animationiteration"),wf=Sl("animationstart"),zp=Sl("transitionrun"),Dp=Sl("transitionstart"),Hp=Sl("transitioncancel"),Af=Sl("transitionend"),Tf=new Map,Xi="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Xi.push("scrollEnd");function an(e,t){Tf.set(e,t),bl(t,[e])}var Up=0;function Mn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=rn.identifierPrefix;var n=Up++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Mf(e){if(e==null||typeof e=="string")return e;var t=null,n=ba;if(n!==null)for(var l=0;l<n.length;l++){var a=e[n[l]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function Cn(e,t){return e=Mf(e),t=Mf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var es=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Zt=[],Pl=0,Qi=0;function ts(){for(var e=Pl,t=Qi=Pl=0;t<e;){var n=Zt[t];Zt[t++]=null;var l=Zt[t];Zt[t++]=null;var a=Zt[t];Zt[t++]=null;var u=Zt[t];if(Zt[t++]=null,l!==null&&a!==null){var s=l.pending;s===null?a.next=a:(a.next=s.next,s.next=a),l.pending=a}u!==0&&Cf(n,a,u)}}function ns(e,t,n,l){Zt[Pl++]=e,Zt[Pl++]=t,Zt[Pl++]=n,Zt[Pl++]=l,Qi|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Zi(e,t,n,l){return ns(e,t,n,l),ls(e)}function xl(e,t){return ns(e,null,null,t),ls(e)}function Cf(e,t,n){e.lanes|=n;var l=e.alternate;l!==null&&(l.lanes|=n);for(var a=!1,u=e.return;u!==null;)u.childLanes|=n,l=u.alternate,l!==null&&(l.childLanes|=n),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(a=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,a&&t!==null&&(a=31-zt(n),e=u.hiddenUpdates,l=e[a],l===null?e[a]=[t]:l.push(t),t.lane=n|536870912),u):null}function ls(e){if(50<yu)throw yu=0,Qs=null,Error(o(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ea={};function qp(e,t,n,l){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mt(e,t,n,l){return new qp(e,t,n,l)}function Ji(e){return e=e.prototype,!(!e||!e.isReactComponent)}function On(e,t){var n=e.alternate;return n===null?(n=Mt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Of(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function as(e,t,n,l,a,u){var s=0;if(l=e,typeof l=="function")Ji(l)&&(s=1);else if(typeof l=="string")s=mv(e,n,D.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Xe:return e=Mt(31,n,t,a),e.elementType=Xe,e.lanes=u,e;case Me:return Nl(n.children,a,u,t);case Ae:s=8,a|=24;break;case De:return e=Mt(12,n,t,a|2),e.elementType=De,e.lanes=u,e;case j:return e=Mt(13,n,t,a),e.elementType=j,e.lanes=u,e;case G:return e=Mt(19,n,t,a),e.elementType=G,e.lanes=u,e;case U:case f:return e=a|32,e=Mt(30,n,t,e),e.elementType=f,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case K:s=10;break e;case _e:s=9;break e;case T:s=11;break e;case ge:s=14;break e;case we:s=16,l=null;break e}s=29,n=Error(o(130,e===null?"null":typeof e,"")),l=null}return t=Mt(s,n,t,a),t.elementType=e,t.type=l,t.lanes=u,t}function Nl(e,t,n,l){return e=Mt(7,e,l,t),e.lanes=n,e}function Ki(e,t,n){return e=Mt(6,e,null,t),e.lanes=n,e}function jf(e){var t=Mt(18,null,null,0);return t.stateNode=e,t}function Ii(e,t,n){return t=Mt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Bf=new WeakMap;function Jt(e,t){if(typeof e=="object"&&e!==null){var n=Bf.get(e);return n!==void 0?n:(t={value:e,source:t,stack:wo(t)},Bf.set(e,t),t)}return{value:e,source:t,stack:wo(t)}}var ta=[],na=0,us=null,Ka=0,Kt=[],It=0,$n=null,mn=1,hn="";function jn(e,t){ta[na++]=Ka,ta[na++]=us,us=e,Ka=t}function Rf(e,t,n){Kt[It++]=mn,Kt[It++]=hn,Kt[It++]=$n,$n=e;var l=mn;e=hn;var a=32-zt(l)-1;l&=~(1<<a),n+=1;var u=32-zt(t)+a;if(30<u){var s=a-a%5;u=(l&(1<<s)-1).toString(32),l>>=s,a-=s,mn=1<<32-zt(t)+a|n<<a|l,hn=u+e}else mn=1<<u|n<<a|l,hn=e}function ss(e){e.return!==null&&(jn(e,1),Rf(e,1,0))}function Fi(e){for(;e===us;)us=ta[--na],ta[na]=null,Ka=ta[--na],ta[na]=null;for(;e===$n;)$n=Kt[--It],Kt[It]=null,hn=Kt[--It],Kt[It]=null,mn=Kt[--It],Kt[It]=null}function kf(e,t){Kt[It++]=mn,Kt[It++]=hn,Kt[It++]=$n,mn=t.id,hn=t.overflow,$n=e}var ot=null,Ze=null,Te=!1,Xn=null,Ft=!1,Wi=Error(o(519));function Qn(e){var t=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ia(Jt(t,e)),Wi}function zf(e){var t=e.stateNode,n=e.type,l=e.memoizedProps;switch(t[mt]=e,t[Tt]=l,n){case"dialog":Oe("cancel",t),Oe("close",t);break;case"iframe":case"object":case"embed":Oe("load",t);break;case"video":case"audio":for(n=0;n<bu.length;n++)Oe(bu[n],t);break;case"source":Oe("error",t);break;case"img":case"image":case"link":Oe("error",t),Oe("load",t);break;case"details":Oe("toggle",t);break;case"input":Oe("invalid",t),Qo(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Oe("invalid",t);break;case"textarea":Oe("invalid",t),Jo(t,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||l.suppressHydrationWarning===!0||nm(t.textContent,n)?(l.popover!=null&&(Oe("beforetoggle",t),Oe("toggle",t)),l.onScroll!=null&&Oe("scroll",t),l.onScrollEnd!=null&&Oe("scrollend",t),l.onClick!=null&&(t.onclick=dn),t=!0):t=!1,t||Qn(e,!0)}function is(e){for(ot=e.return;ot;)switch(ot.tag){case 5:case 31:case 13:Ft=!1;return;case 27:case 3:Ft=!0;return;default:ot=ot.return}}function la(e){if(e!==ot)return!1;if(!Te)return is(e),Te=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Mr(e.type,e.memoizedProps)),n=!n),n&&Ze&&Qn(e),is(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));Ze=xm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));Ze=xm(e)}else t===27?(t=Ze,cl(e.type)?(e=Hr,Hr=null,Ze=e):Ze=t):Ze=ot?Pt(e.stateNode.nextSibling):null;return!0}function El(){Ze=ot=null,Te=!1}function Pi(){var e=Xn;return e!==null&&(jt===null?jt=e:jt.push.apply(jt,e),Xn=null),e}function Ia(e){Xn===null?Xn=[e]:Xn.push(e)}var ec=oe(null),_l=null,Bn=null;function Zn(e,t,n){de(ec,t._currentValue),t._currentValue=n}function Rn(e){e._currentValue=ec.current,fe(ec)}function cs(e,t,n){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===n)break;e=e.return}}function tc(e,t,n,l){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var u=a.dependencies;if(u!==null){var s=a.child;u=u.firstContext;e:for(;u!==null;){var r=u;u=a;for(var m=0;m<t.length;m++)if(r.context===t[m]){u.lanes|=n,r=u.alternate,r!==null&&(r.lanes|=n),cs(u.return,n,e),l||(s=null);break e}u=r.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(o(341));s.lanes|=n,u=s.alternate,u!==null&&(u.lanes|=n),cs(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),cs(a.return,n,e),s=a.child,s=s!==null?s.sibling:null):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function wl(e,t,n,l){e=null;for(var a=t,u=!1;a!==null;){if(!u){if((a.flags&524288)!==0)u=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(o(387));if(s=s.memoizedProps,s!==null){var r=a.type;Ht(a.pendingProps.value,s.value)||(e!==null?e.push(r):e=[r])}}else if(a===Fe.current){if(s=a.alternate,s===null)throw Error(o(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(Ma):e=[Ma])}a=a.return}return e!==null&&tc(t,e,n,l),t.flags|=262144,e!==null}function rs(e){for(e=e.firstContext;e!==null;){if(!Ht(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Al(e){_l=e,Bn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ht(e){return Df(_l,e)}function os(e,t){return _l===null&&Al(e),Df(e,t)}function Df(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Bn===null){if(e===null)throw Error(o(308));Bn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Bn=Bn.next=t;return n}var Lp=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Vp=i.unstable_scheduleCallback,Yp=i.unstable_NormalPriority,lt={$$typeof:K,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function nc(){return{controller:new Lp,data:new Map,refCount:0}}function Fa(e){e.refCount--,e.refCount===0&&Vp(Yp,function(){e.controller.abort()})}function Hf(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];n.indexOf(l)===-1&&n.push(l)}}}var Wa=null;function Gp(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Pa=null,lc=0,Tl=0,aa=null;function $p(e,t){if(Pa===null){var n=Pa=[];lc=0,Tl=gr(),aa={status:"pending",value:void 0,then:function(l){n.push(l)}}}return lc++,t.then(Uf,Uf),t}function Uf(){if(--lc===0&&(Wa=null,Pa!==null)){aa!==null&&(aa.status="fulfilled");var e=Pa;Pa=null,Tl=0,aa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Xp(e,t){var n=[],l={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(l.status="rejected",l.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),l}var qf=F.S;F.S=function(e,t){if(j0=Rt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&$p(e,t),Wa!==null)for(var n=Na;n!==null;)Hf(n,Wa),n=n.next;if(n=e.types,n!==null){for(var l=Na;l!==null;)Hf(l,n),l=l.next;if(Tl!==0){l=Wa,l===null&&(l=Wa=[]);for(var a=0;a<n.length;a++){var u=n[a];l.indexOf(u)===-1&&l.push(u)}}}qf!==null&&qf(e,t)};var Ml=oe(null);function ac(){var e=Ml.current;return e!==null?e:Qe.pooledCache}function fs(e,t){t===null?de(Ml,Ml.current):de(Ml,t.pool)}function Lf(){var e=ac();return e===null?null:{parent:lt._currentValue,pool:e}}var ua=Error(o(460)),uc=Error(o(474)),ds=Error(o(542)),ms={then:function(){}};function Vf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Yf(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(dn,dn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,$f(e),e===void 0&&!("reason"in t)?Error(o(600)):e;default:if(typeof t.status=="string")t.then(dn,dn);else{if(e=Qe,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=l}},function(l){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,$f(e),e}throw Ol=t,ua}}function Cl(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Ol=n,ua):n}}var Ol=null;function Gf(){if(Ol===null)throw Error(o(459));var e=Ol;return Ol=null,e}function $f(e){if(e===ua||e===ds)throw Error(o(483))}var sa=null,eu=0;function hs(e){var t=eu;return eu+=1,sa===null&&(sa=[]),Yf(sa,e,t)}function Jn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function ps(e,t){throw t.$$typeof===k?Error(o(525)):(e=Object.prototype.toString.call(t),Error(o(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Xf(e){function t(b,p){if(e){var S=b.deletions;S===null?(b.deletions=[p],b.flags|=16):S.push(p)}}function n(b,p){if(!e)return null;for(;p!==null;)t(b,p),p=p.sibling;return null}function l(b){for(var p=new Map;b!==null;)b.key===null?p.set(b.index,b):p.set(b.key,b),b=b.sibling;return p}function a(b,p){return b=On(b,p),b.index=0,b.sibling=null,b}function u(b,p,S){return b.index=S,e?(S=b.alternate,S!==null?(S=S.index,S<p?(b.flags|=2,p):S):(b.flags|=134217730,p)):(b.flags|=1048576,p)}function s(b){return e&&b.alternate===null&&(b.flags|=134217730),b}function r(b,p,S,C){return p===null||p.tag!==6?(p=Ki(S,b.mode,C),p.return=b,p):(p=a(p,S),p.return=b,p)}function m(b,p,S,C){var P=S.type;return P===Me?(b=N(b,p,S.props.children,C,S.key),Jn(b,S),b):p!==null&&(p.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===we&&Cl(P)===p.type)?(p=a(p,S.props),Jn(p,S),p.return=b,p):(p=as(S.type,S.key,S.props,null,b.mode,C),Jn(p,S),p.return=b,p)}function g(b,p,S,C){return p===null||p.tag!==4||p.stateNode.containerInfo!==S.containerInfo||p.stateNode.implementation!==S.implementation?(p=Ii(S,b.mode,C),p.return=b,p):(p=a(p,S.children||[]),p.return=b,p)}function N(b,p,S,C,P){return p===null||p.tag!==7?(p=Nl(S,b.mode,C,P),p.return=b,p):(p=a(p,S),p.return=b,p)}function O(b,p,S){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=Ki(""+p,b.mode,S),p.return=b,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case xe:return S=as(p.type,p.key,p.props,null,b.mode,S),Jn(S,p),S.return=b,S;case be:return p=Ii(p,b.mode,S),p.return=b,p;case we:return p=Cl(p),O(b,p,S)}if(W(p)||Y(p))return p=Nl(p,b.mode,S,null),p.return=b,p;if(typeof p.then=="function")return O(b,hs(p),S);if(p.$$typeof===K)return O(b,os(b,p),S);ps(b,p)}return null}function v(b,p,S,C){var P=p!==null?p.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return P!==null?null:r(b,p,""+S,C);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case xe:return S.key===P?m(b,p,S,C):null;case be:return S.key===P?g(b,p,S,C):null;case we:return S=Cl(S),v(b,p,S,C)}if(W(S)||Y(S))return P!==null?null:N(b,p,S,C,null);if(typeof S.then=="function")return v(b,p,hs(S),C);if(S.$$typeof===K)return v(b,p,os(b,S),C);ps(b,S)}return null}function x(b,p,S,C,P){if(typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint")return b=b.get(S)||null,r(p,b,""+C,P);if(typeof C=="object"&&C!==null){switch(C.$$typeof){case xe:return b=b.get(C.key===null?S:C.key)||null,m(p,b,C,P);case be:return b=b.get(C.key===null?S:C.key)||null,g(p,b,C,P);case we:return C=Cl(C),x(b,p,S,C,P)}if(W(C)||Y(C))return b=b.get(S)||null,N(p,b,C,P,null);if(typeof C.then=="function")return x(b,p,S,hs(C),P);if(C.$$typeof===K)return x(b,p,S,os(p,C),P);ps(p,C)}return null}function J(b,p,S,C){for(var P=null,Be=null,se=p,he=p=0,st=null;se!==null&&he<S.length;he++){se.index>he?(st=se,se=null):st=se.sibling;var Re=v(b,se,S[he],C);if(Re===null){se===null&&(se=st);break}e&&se&&Re.alternate===null&&t(b,se),p=u(Re,p,he),Be===null?P=Re:Be.sibling=Re,Be=Re,se=st}if(he===S.length)return n(b,se),Te&&jn(b,he),P;if(se===null){for(;he<S.length;he++)se=O(b,S[he],C),se!==null&&(p=u(se,p,he),Be===null?P=se:Be.sibling=se,Be=se);return Te&&jn(b,he),P}for(se=l(se);he<S.length;he++)st=x(se,b,he,S[he],C),st!==null&&(e&&(Re=st.alternate,Re!==null&&se.delete(Re.key===null?he:Re.key)),p=u(st,p,he),Be===null?P=st:Be.sibling=st,Be=st);return e&&se.forEach(function(ml){return t(b,ml)}),Te&&jn(b,he),P}function ee(b,p,S,C){if(S==null)throw Error(o(151));for(var P=null,Be=null,se=p,he=p=0,st=null,Re=S.next();se!==null&&!Re.done;he++,Re=S.next()){se.index>he?(st=se,se=null):st=se.sibling;var ml=v(b,se,Re.value,C);if(ml===null){se===null&&(se=st);break}e&&se&&ml.alternate===null&&t(b,se),p=u(ml,p,he),Be===null?P=ml:Be.sibling=ml,Be=ml,se=st}if(Re.done)return n(b,se),Te&&jn(b,he),P;if(se===null){for(;!Re.done;he++,Re=S.next())Re=O(b,Re.value,C),Re!==null&&(p=u(Re,p,he),Be===null?P=Re:Be.sibling=Re,Be=Re);return Te&&jn(b,he),P}for(se=l(se);!Re.done;he++,Re=S.next())Re=x(se,b,he,Re.value,C),Re!==null&&(e&&(st=Re.alternate,st!==null&&se.delete(st.key===null?he:st.key)),p=u(Re,p,he),Be===null?P=Re:Be.sibling=Re,Be=Re);return e&&se.forEach(function(wv){return t(b,wv)}),Te&&jn(b,he),P}function Ee(b,p,S,C){if(typeof S=="object"&&S!==null&&S.type===Me&&S.key===null&&S.props.ref===void 0&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case xe:e:{for(var P=S.key;p!==null;){if(p.key===P){if(P=S.type,P===Me){if(p.tag===7){n(b,p.sibling),C=a(p,S.props.children),Jn(C,S),C.return=b,b=C;break e}}else if(p.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===we&&Cl(P)===p.type){n(b,p.sibling),C=a(p,S.props),Jn(C,S),C.return=b,b=C;break e}n(b,p);break}else t(b,p);p=p.sibling}S.type===Me?(C=Nl(S.props.children,b.mode,C,S.key),Jn(C,S),C.return=b,b=C):(C=as(S.type,S.key,S.props,null,b.mode,C),Jn(C,S),C.return=b,b=C)}return s(b);case be:e:{for(P=S.key;p!==null;){if(p.key===P)if(p.tag===4&&p.stateNode.containerInfo===S.containerInfo&&p.stateNode.implementation===S.implementation){n(b,p.sibling),C=a(p,S.children||[]),C.return=b,b=C;break e}else{n(b,p);break}else t(b,p);p=p.sibling}C=Ii(S,b.mode,C),C.return=b,b=C}return s(b);case we:return S=Cl(S),Ee(b,p,S,C)}if(W(S))return J(b,p,S,C);if(Y(S)){if(P=Y(S),typeof P!="function")throw Error(o(150));return S=P.call(S),ee(b,p,S,C)}if(typeof S.then=="function")return Ee(b,p,hs(S),C);if(S.$$typeof===K)return Ee(b,p,os(b,S),C);ps(b,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,p!==null&&p.tag===6?(n(b,p.sibling),C=a(p,S),C.return=b,b=C):(n(b,p),C=Ki(S,b.mode,C),C.return=b,b=C),s(b)):n(b,p)}return function(b,p,S,C){try{eu=0;var P=Ee(b,p,S,C);return sa=null,P}catch(se){if(se===ua||se===ds)throw se;var Be=Mt(29,se,null,b.mode);return Be.lanes=C,Be.return=b,Be}finally{}}}var jl=Xf(!0),Qf=Xf(!1),Kn=!1;function sc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ic(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function In(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Fn(e,t,n){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(ze&2)!==0){var a=l.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),l.pending=t,t=ls(e),Cf(e,null,n),t}return ns(e,l,t,n),ls(e)}function tu(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,Bo(e,n)}}function cc(e,t){var n=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var a=null,u=null;if(n=n.firstBaseUpdate,n!==null){do{var s={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};u===null?a=u=s:u=u.next=s,n=n.next}while(n!==null);u===null?a=u=t:u=u.next=t}else a=u=t;n={baseState:l.baseState,firstBaseUpdate:a,lastBaseUpdate:u,shared:l.shared,callbacks:l.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var rc=!1;function nu(){if(rc){var e=aa;if(e!==null)throw e}}function lu(e,t,n,l){rc=!1;var a=e.updateQueue;Kn=!1;var u=a.firstBaseUpdate,s=a.lastBaseUpdate,r=a.shared.pending;if(r!==null){a.shared.pending=null;var m=r,g=m.next;m.next=null,s===null?u=g:s.next=g,s=m;var N=e.alternate;N!==null&&(N=N.updateQueue,r=N.lastBaseUpdate,r!==s&&(r===null?N.firstBaseUpdate=g:r.next=g,N.lastBaseUpdate=m))}if(u!==null){var O=a.baseState;s=0,N=g=m=null,r=u;do{var v=r.lane&-536870913,x=v!==r.lane;if(x?(je&v)===v:(l&v)===v){v!==0&&v===Tl&&(rc=!0),N!==null&&(N=N.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});e:{var J=e,ee=r;v=t;var Ee=n;switch(ee.tag){case 1:if(J=ee.payload,typeof J=="function"){O=J.call(Ee,O,v);break e}O=J;break e;case 3:J.flags=J.flags&-65537|128;case 0:if(J=ee.payload,v=typeof J=="function"?J.call(Ee,O,v):J,v==null)break e;O=B({},O,v);break e;case 2:Kn=!0}}v=r.callback,v!==null&&(e.flags|=64,x&&(e.flags|=8192),x=a.callbacks,x===null?a.callbacks=[v]:x.push(v))}else x={lane:v,tag:r.tag,payload:r.payload,callback:r.callback,next:null},N===null?(g=N=x,m=O):N=N.next=x,s|=v;if(r=r.next,r===null){if(r=a.shared.pending,r===null)break;x=r,r=x.next,x.next=null,a.lastBaseUpdate=x,a.shared.pending=null}}while(!0);N===null&&(m=O),a.baseState=m,a.firstBaseUpdate=g,a.lastBaseUpdate=N,u===null&&(a.shared.lanes=0),al|=s,e.lanes=s,e.memoizedState=O}}function Zf(e,t){if(typeof e!="function")throw Error(o(191,e));e.call(t)}function Jf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Zf(n[e],t)}var Wn=oe(null),ys=oe(0);function Kf(e,t){e=Un,de(ys,e),de(Wn,t),Un=e|t.baseLanes}function oc(){de(ys,Un),de(Wn,Wn.current)}function fc(){Un=ys.current,fe(Wn),fe(ys)}var pt=oe(null),xt=null;function Pn(e){var t=e.alternate;de(yt,yt.current&1),de(pt,e),xt===null&&(t===null||Wn.current!==null||t.memoizedState!==null)&&(xt=e)}function dc(e){de(yt,yt.current),de(pt,e),xt===null&&(xt=e)}function If(e){e.tag===22?(de(yt,yt.current),de(pt,e),xt===null&&(xt=e)):el()}function el(){de(yt,yt.current),de(pt,pt.current)}function Ut(e){fe(pt),xt===e&&(xt=null),fe(yt)}var yt=oe(0);function au(e,t){de(pt,pt.current),de(yt,t)}function mc(e){fe(yt),fe(pt),xt===e&&(xt=null)}function vs(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||zr(n)||Dr(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var kn=0,Ne=null,Ge=null,at=null,bs=!1,ia=!1,Bl=!1,gs=0,uu=0,ca=null,Qp=0;function We(){throw Error(o(321))}function hc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ht(e[n],t[n]))return!1;return!0}function pc(e,t,n,l,a,u){return kn=u,Ne=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,F.H=e===null||e.memoizedState===null?Rd:kd,Bl=!1,u=n(l,a),Bl=!1,ia&&(u=Wf(t,n,l,a)),Ff(e),u}function Ff(e){F.H=As;var t=Ge!==null&&Ge.next!==null;if(kn=0,at=Ge=Ne=null,bs=!1,uu=0,ca=null,t)throw Error(o(300));e===null||ut||(e=e.dependencies,e!==null&&rs(e)&&(ut=!0))}function Wf(e,t,n,l){Ne=e;var a=0;do{if(ia&&(ca=null),uu=0,ia=!1,25<=a)throw Error(o(301));if(a+=1,at=Ge=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}F.H=ey,u=t(n,l)}while(ia);return u}function Zp(){var e=F.H,t=e.useState()[0];return t=typeof t.then=="function"?su(t):t,e=e.useState()[0],(Ge!==null?Ge.memoizedState:null)!==e&&(Ne.flags|=1024),t}function yc(){var e=gs!==0;return gs=0,e}function vc(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function bc(e){if(bs){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}bs=!1}kn=0,at=Ge=Ne=null,ia=!1,uu=gs=0,ca=null}function Et(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return at===null?Ne.memoizedState=at=e:at=at.next=e,at}function tt(){if(Ge===null){var e=Ne.alternate;e=e!==null?e.memoizedState:null}else e=Ge.next;var t=at===null?Ne.memoizedState:at.next;if(t!==null)at=t,Ge=e;else{if(e===null)throw Ne.alternate===null?Error(o(467)):Error(o(310));Ge=e,e={memoizedState:Ge.memoizedState,baseState:Ge.baseState,baseQueue:Ge.baseQueue,queue:Ge.queue,next:null},at===null?Ne.memoizedState=at=e:at=at.next=e}return at}function Ss(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function su(e){var t=uu;return uu+=1,ca===null&&(ca=[]),e=Yf(ca,e,t),t=Ne,(at===null?t.memoizedState:at.next)===null&&(t=t.alternate,F.H=t===null||t.memoizedState===null?Rd:kd),e}function xs(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return su(e);if(e.$$typeof===M)return;if(e.$$typeof===K)return ht(e)}throw Error(o(438,String(e)))}function gc(e){var t=null,n=Ne.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var l=Ne.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Ss(),Ne.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),l=0;l<e;l++)n[l]=A;return t.index++,n}function zn(e,t){return typeof t=="function"?t(e):t}function Ns(e){var t=tt();return Sc(t,Ge,e)}function Sc(e,t,n){var l=e.queue;if(l===null)throw Error(o(311));l.lastRenderedReducer=n;var a=e.baseQueue,u=l.pending;if(u!==null){if(a!==null){var s=a.next;a.next=u.next,u.next=s}t.baseQueue=a=u,l.pending=null}if(u=e.baseState,a===null)e.memoizedState=u;else{t=a.next;var r=s=null,m=null,g=t,N=!1;do{var O=g.lane&-536870913;if(O!==g.lane?(je&O)===O:(kn&O)===O){var v=g.revertLane;if(v===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),O===Tl&&(N=!0);else if((kn&v)===v){g=g.next,v===Tl&&(N=!0);continue}else O={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},m===null?(r=m=O,s=u):m=m.next=O,Ne.lanes|=v,al|=v;O=g.action,Bl&&n(u,O),u=g.hasEagerState?g.eagerState:n(u,O)}else v={lane:O,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},m===null?(r=m=v,s=u):m=m.next=v,Ne.lanes|=O,al|=O;g=g.next}while(g!==null&&g!==t);if(m===null?s=u:m.next=r,!Ht(u,e.memoizedState)&&(ut=!0,N&&(n=aa,n!==null)))throw n;e.memoizedState=u,e.baseState=s,e.baseQueue=m,l.lastRenderedState=u}return a===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function xc(e){var t=tt(),n=t.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var l=n.dispatch,a=n.pending,u=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do u=e(u,s.action),s=s.next;while(s!==a);Ht(u,t.memoizedState)||(ut=!0),t.memoizedState=u,t.baseQueue===null&&(t.baseState=u),n.lastRenderedState=u}return[u,l]}function Pf(e,t,n){var l=Ne,a=tt(),u=Te;if(u){if(n===void 0)throw Error(o(407));n=n()}else n=t();var s=!Ht((Ge||a).memoizedState,n);if(s&&(a.memoizedState=n,ut=!0),a=a.queue,_c(nd.bind(null,l,a,e),[e]),e=a.getSnapshot!==t||s||at!==null&&(at.memoizedState.tag&1)!==0,ra(e?9:8,{destroy:void 0},td.bind(null,l,a,n,t),null),e){if(l.flags|=2048,Qe===null)throw Error(o(349));u||(kn&127)!==0||ed(l,t,n)}return n}function ed(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ne.updateQueue,t===null?(t=Ss(),Ne.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function td(e,t,n,l){t.value=n,t.getSnapshot=l,ld(t)&&ad(e)}function nd(e,t,n){return n(function(){ld(t)&&ad(e)})}function ld(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ht(e,n)}catch{return!0}}function ad(e){var t=xl(e,2);t!==null&&Bt(t,e,2)}function Nc(e){var t=Et();if(typeof e=="function"){var n=e;if(e=n(),Bl){Vn(!0);try{n()}finally{Vn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zn,lastRenderedState:e},t}function ud(e,t,n,l){return e.baseState=n,Sc(e,Ge,typeof l=="function"?l:zn)}function Jp(e,t,n,l,a){if(ws(e))throw Error(o(485));if(e=t.action,e!==null){var u={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){u.listeners.push(s)}};F.T!==null?n(!0):u.isTransition=!1,l(u),n=t.pending,n===null?(u.next=t.pending=u,sd(t,u)):(u.next=n.next,t.pending=n.next=u)}}function sd(e,t){var n=t.action,l=t.payload,a=e.state;if(t.isTransition){var u=F.T,s={};s.types=u!==null?u.types:null,F.T=s;try{var r=n(a,l),m=F.S;m!==null&&m(s,r),id(e,t,r)}catch(g){Ec(e,t,g)}finally{u!==null&&s.types!==null&&(u.types=s.types),F.T=u}}else try{u=n(a,l),id(e,t,u)}catch(g){Ec(e,t,g)}}function id(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){cd(e,t,l)},function(l){return Ec(e,t,l)}):cd(e,t,n)}function cd(e,t,n){t.status="fulfilled",t.value=n,rd(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,sd(e,n)))}function Ec(e,t,n){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=n,rd(t),t=t.next;while(t!==l)}e.action=null}function rd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function od(e,t){return t}function fd(e,t){if(Te){var n=Qe.formState;if(n!==null){e:{var l=Ne;if(Te){if(Ze){t:{for(var a=Ze,u=Ft;a.nodeType!==8;){if(!u){a=null;break t}if(a=Pt(a.nextSibling),a===null){a=null;break t}}u=a.data,a=u==="F!"||u==="F"?a:null}if(a){Ze=Pt(a.nextSibling),l=a.data==="F!";break e}}Qn(l)}l=!1}l&&(t=n[0])}}return n=Et(),n.memoizedState=n.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:od,lastRenderedState:t},n.queue=l,n=Od.bind(null,Ne,l),l.dispatch=n,l=Nc(!1),u=Cc.bind(null,Ne,!1,l.queue),l=Et(),a={state:t,dispatch:null,action:e,pending:null},l.queue=a,n=Jp.bind(null,Ne,a,u,n),a.dispatch=n,l.memoizedState=e,[t,n,!1]}function dd(e){var t=tt();return md(t,Ge,e)}function md(e,t,n){if(t=Sc(e,t,od)[0],e=Ns(zn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=su(t)}catch(s){throw s===ua?ds:s}else l=t;t=tt();var a=t.queue,u=a.dispatch;return n!==t.memoizedState&&(Ne.flags|=2048,ra(9,{destroy:void 0},Kp.bind(null,a,n),null)),[l,u,e]}function Kp(e,t){e.action=t}function hd(e){var t=tt(),n=Ge;if(n!==null)return md(t,n,e);tt(),t=t.memoizedState,n=tt();var l=n.queue.dispatch;return n.memoizedState=e,[t,l,!1]}function ra(e,t,n,l){return e={tag:e,create:n,deps:l,inst:t,next:null},t=Ne.updateQueue,t===null&&(t=Ss(),Ne.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(l=n.next,n.next=e,e.next=l,t.lastEffect=e),e}function pd(){return tt().memoizedState}function Es(e,t,n,l){var a=Et();Ne.flags|=e,a.memoizedState=ra(1|t,{destroy:void 0},n,l===void 0?null:l)}function _s(e,t,n,l){var a=tt();l=l===void 0?null:l;var u=a.memoizedState.inst;Ge!==null&&l!==null&&hc(l,Ge.memoizedState.deps)?a.memoizedState=ra(t,u,n,l):(Ne.flags|=e,a.memoizedState=ra(1|t,u,n,l))}function yd(e,t){Es(8390656,8,e,t)}function _c(e,t){_s(2048,8,e,t)}function Ip(e){Ne.flags|=4;var t=Ne.updateQueue;if(t===null)t=Ss(),Ne.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function vd(e){var t=tt().memoizedState;return Ip({ref:t,nextImpl:e}),function(){if((ze&2)!==0)throw Error(o(440));return t.impl.apply(void 0,arguments)}}function bd(e,t){return _s(4,2,e,t)}function gd(e,t){return _s(4,4,e,t)}function Sd(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function xd(e,t,n){n=n!=null?n.concat([e]):null,_s(4,4,Sd.bind(null,t,e),n)}function wc(){}function Nd(e,t){var n=tt();t=t===void 0?null:t;var l=n.memoizedState;return t!==null&&hc(t,l[1])?l[0]:(n.memoizedState=[e,t],e)}function Ed(e,t){var n=tt();t=t===void 0?null:t;var l=n.memoizedState;if(t!==null&&hc(t,l[1]))return l[0];if(l=e(),Bl){Vn(!0);try{e()}finally{Vn(!1)}}return n.memoizedState=[l,t],l}function Ac(e,t,n){return n===void 0||(kn&1073741824)!==0&&(je&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=R0(),Ne.lanes|=e,al|=e,n)}function _d(e,t,n,l){return Ht(n,t)?n:Wn.current!==null?(e=Ac(e,n,l),Ht(e,t)||(ut=!0),e):(kn&106)===0||(kn&1073741824)!==0&&(je&261930)===0?(ut=!0,e.memoizedState=n):(e=R0(),Ne.lanes|=e,al|=e,t)}function wd(e,t,n,l,a){var u=te.p;te.p=u!==0&&8>u?u:8;var s=F.T,r={};r.types=s!==null?s.types:null,F.T=r,Cc(e,!1,t,n);try{var m=a(),g=F.S;if(g!==null&&g(r,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var N=Xp(m,l);iu(e,t,N,Yt(e))}else iu(e,t,l,Yt(e))}catch(O){iu(e,t,{then:function(){},status:"rejected",reason:O},Yt())}finally{te.p=u,s!==null&&r.types!==null&&(s.types=r.types),F.T=s}}function Fp(){}function Tc(e,t,n,l){if(e.tag!==5)throw Error(o(476));var a=Ad(e).queue;wd(e,a,t,Ye,n===null?Fp:function(){return Td(e),n(l)})}function Ad(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ye,baseState:Ye,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:zn,lastRenderedState:Ye},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:zn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Td(e){var t=Ad(e);t.next===null&&(t=e.alternate.memoizedState),iu(e,t.next.queue,{},Yt())}function Mc(){return ht(Ma)}function Md(){return tt().memoizedState}function Cd(){return tt().memoizedState}function Wp(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Yt();e=In(n);var l=Fn(t,e,n);l!==null&&(Bt(l,t,n),tu(l,t,n)),t={cache:nc()},e.payload=t;return}t=t.return}}function Pp(e,t,n){var l=Yt();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ws(e)?jd(t,n):(n=Zi(e,t,n,l),n!==null&&(Bt(n,e,l),Bd(n,t,l)))}function Od(e,t,n){var l=Yt();iu(e,t,n,l)}function iu(e,t,n,l){var a={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ws(e))jd(t,a);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=t.lastRenderedReducer,u!==null))try{var s=t.lastRenderedState,r=u(s,n);if(a.hasEagerState=!0,a.eagerState=r,Ht(r,s))return ns(e,t,a,0),Qe===null&&ts(),!1}catch{}finally{}if(n=Zi(e,t,a,l),n!==null)return Bt(n,e,l),Bd(n,t,l),!0}return!1}function Cc(e,t,n,l){if(l={lane:2,revertLane:gr(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},ws(e)){if(t)throw Error(o(479))}else t=Zi(e,n,l,2),t!==null&&Bt(t,e,2)}function ws(e){var t=e.alternate;return e===Ne||t!==null&&t===Ne}function jd(e,t){ia=bs=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Bd(e,t,n){if((n&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,Bo(e,n)}}var As={readContext:ht,use:xs,useCallback:We,useContext:We,useEffect:We,useImperativeHandle:We,useLayoutEffect:We,useInsertionEffect:We,useMemo:We,useReducer:We,useRef:We,useState:We,useDebugValue:We,useDeferredValue:We,useTransition:We,useSyncExternalStore:We,useId:We,useHostTransitionStatus:We,useFormState:We,useActionState:We,useOptimistic:We,useMemoCache:We,useCacheRefresh:We,useEffectEvent:We},Rd={readContext:ht,use:xs,useCallback:function(e,t){return Et().memoizedState=[e,t===void 0?null:t],e},useContext:ht,useEffect:yd,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Es(4194308,4,Sd.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Es(4194308,4,e,t)},useInsertionEffect:function(e,t){Es(4,2,e,t)},useMemo:function(e,t){var n=Et();t=t===void 0?null:t;var l=e();if(Bl){Vn(!0);try{e()}finally{Vn(!1)}}return n.memoizedState=[l,t],l},useReducer:function(e,t,n){var l=Et();if(n!==void 0){var a=n(t);if(Bl){Vn(!0);try{n(t)}finally{Vn(!1)}}}else a=t;return l.memoizedState=l.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},l.queue=e,e=e.dispatch=Pp.bind(null,Ne,e),[l.memoizedState,e]},useRef:function(e){var t=Et();return e={current:e},t.memoizedState=e},useState:function(e){e=Nc(e);var t=e.queue,n=Od.bind(null,Ne,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:wc,useDeferredValue:function(e,t){var n=Et();return Ac(n,e,t)},useTransition:function(){var e=Nc(!1);return e=wd.bind(null,Ne,e.queue,!0,!1),Et().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var l=Ne,a=Et();if(Te){if(n===void 0)throw Error(o(407));n=n()}else{if(n=t(),Qe===null)throw Error(o(349));(je&127)!==0||ed(l,t,n)}a.memoizedState=n;var u={value:n,getSnapshot:t};return a.queue=u,yd(nd.bind(null,l,u,e),[e]),l.flags|=2048,ra(9,{destroy:void 0},td.bind(null,l,u,n,t),null),n},useId:function(){var e=Et(),t=Qe.identifierPrefix;if(Te){var n=hn,l=mn;n=(l&~(1<<32-zt(l)-1)).toString(32)+n,t="_"+t+"R_"+n,n=gs++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Qp++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Mc,useFormState:fd,useActionState:fd,useOptimistic:function(e){var t=Et();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Cc.bind(null,Ne,!0,n),n.dispatch=t,[e,t]},useMemoCache:gc,useCacheRefresh:function(){return Et().memoizedState=Wp.bind(null,Ne)},useEffectEvent:function(e){var t=Et(),n={impl:e};return t.memoizedState=n,function(){if((ze&2)!==0)throw Error(o(440));return n.impl.apply(void 0,arguments)}}},kd={readContext:ht,use:xs,useCallback:Nd,useContext:ht,useEffect:_c,useImperativeHandle:xd,useInsertionEffect:bd,useLayoutEffect:gd,useMemo:Ed,useReducer:Ns,useRef:pd,useState:function(){return Ns(zn)},useDebugValue:wc,useDeferredValue:function(e,t){var n=tt();return _d(n,Ge.memoizedState,e,t)},useTransition:function(){var e=Ns(zn)[0],t=tt().memoizedState;return[typeof e=="boolean"?e:su(e),t]},useSyncExternalStore:Pf,useId:Md,useHostTransitionStatus:Mc,useFormState:dd,useActionState:dd,useOptimistic:function(e,t){var n=tt();return ud(n,Ge,e,t)},useMemoCache:gc,useCacheRefresh:Cd,useEffectEvent:vd},ey={readContext:ht,use:xs,useCallback:Nd,useContext:ht,useEffect:_c,useImperativeHandle:xd,useInsertionEffect:bd,useLayoutEffect:gd,useMemo:Ed,useReducer:xc,useRef:pd,useState:function(){return xc(zn)},useDebugValue:wc,useDeferredValue:function(e,t){var n=tt();return Ge===null?Ac(n,e,t):_d(n,Ge.memoizedState,e,t)},useTransition:function(){var e=xc(zn)[0],t=tt().memoizedState;return[typeof e=="boolean"?e:su(e),t]},useSyncExternalStore:Pf,useId:Md,useHostTransitionStatus:Mc,useFormState:hd,useActionState:hd,useOptimistic:function(e,t){var n=tt();return Ge!==null?ud(n,Ge,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:gc,useCacheRefresh:Cd,useEffectEvent:vd};function Oc(e,t,n,l){t=e.memoizedState,n=n(l,t),n=n==null?t:B({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var jc={enqueueSetState:function(e,t,n){e=e._reactInternals;var l=Yt(),a=In(l);a.payload=t,n!=null&&(a.callback=n),t=Fn(e,a,l),t!==null&&(Bt(t,e,l),tu(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var l=Yt(),a=In(l);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=Fn(e,a,l),t!==null&&(Bt(t,e,l),tu(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Yt(),l=In(n);l.tag=2,t!=null&&(l.callback=t),t=Fn(e,l,n),t!==null&&(Bt(t,e,n),tu(t,e,n))}};function zd(e,t,n,l,a,u,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,u,s):t.prototype&&t.prototype.isPureReactComponent?!Za(n,l)||!Za(a,u):!0}function Dd(e,t,n,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,l),t.state!==e&&jc.enqueueReplaceState(t,t.state,null)}function Rl(e,t){var n=t;if("ref"in t){n={};for(var l in t)l!=="ref"&&(n[l]=t[l])}if(e=e.defaultProps){n===t&&(n=B({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function Hd(e){es(e)}function Ud(e){console.error(e)}function qd(e){es(e)}function Ts(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function Ld(e,t,n){try{var l=e.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Bc(e,t,n){return n=In(n),n.tag=3,n.payload={element:null},n.callback=function(){Ts(e,t)},n}function Vd(e){return e=In(e),e.tag=3,e}function Yd(e,t,n,l){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var u=l.value;e.payload=function(){return a(u)},e.callback=function(){Ld(t,n,l)}}var s=n.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){Ld(t,n,l),typeof a!="function"&&(ul===null?ul=new Set([this]):ul.add(this));var r=l.stack;this.componentDidCatch(l.value,{componentStack:r!==null?r:""})})}function ty(e,t,n,l,a){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=n.alternate,t!==null&&wl(t,n,a,!0),n=pt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return xt===null?Js():n.alternate===null&&Pe===0&&(Pe=3),n.flags&=-257,n.flags|=65536,n.lanes=a,l===ms?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([l]):t.add(l),yr(e,l,a)),!1;case 22:return n.flags|=65536,l===ms?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([l]):n.add(l)),yr(e,l,a)),!1}throw Error(o(435,n.tag))}return yr(e,l,a),Js(),!1}if(Te)return t=pt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,l!==Wi&&(e=Error(o(422),{cause:l}),Ia(Jt(e,n)))):(l!==Wi&&(t=Error(o(423),{cause:l}),Ia(Jt(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,l=Jt(l,n),a=Bc(e.stateNode,l,a),cc(e,a),Pe!==4&&(Pe=2)),!1;var u=Error(o(520),{cause:l});if(u=Jt(u,n),pu===null?pu=[u]:pu.push(u),Pe!==4&&(Pe=2),t===null)return!0;l=Jt(l,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Bc(n.stateNode,l,e),cc(n,e),!1;case 1:if(t=n.type,u=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ul===null||!ul.has(u))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Vd(a),Yd(a,e,n,l),cc(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Rc=Error(o(461)),ut=!1;function it(e,t,n,l){t.child=e===null?Qf(t,null,n,l):jl(t,e.child,n,l)}function Gd(e,t,n,l,a){n=n.render;var u=t.ref;if("ref"in l){var s={};for(var r in l)r!=="ref"&&(s[r]=l[r])}else s=l;return Al(t),l=pc(e,t,n,s,u,a),r=yc(),e!==null&&!ut?(vc(e,t,a),Dn(e,t,a)):(Te&&r&&ss(t),t.flags|=1,it(e,t,l,a),t.child)}function $d(e,t,n,l,a){if(e===null){var u=n.type;return typeof u=="function"&&!Ji(u)&&u.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=u,Xd(e,t,u,l,a)):(e=as(n.type,null,l,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(u=e.child,!Vc(e,a)){var s=u.memoizedProps;if(n=n.compare,n=n!==null?n:Za,n(s,l)&&e.ref===t.ref)return Dn(e,t,a)}return t.flags|=1,e=On(u,l),e.ref=t.ref,e.return=t,t.child=e}function Xd(e,t,n,l,a){if(e!==null){var u=e.memoizedProps;if(Za(u,l)&&e.ref===t.ref)if(ut=!1,t.pendingProps=l=u,Vc(e,a))(e.flags&131072)!==0&&(ut=!0);else return t.lanes=e.lanes,Dn(e,t,a)}return kc(e,t,n,l,a)}function Qd(e,t,n,l){var a=l.children,u=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(u=u!==null?u.baseLanes|n:n,e!==null){for(l=t.child=e.child,a=0;l!==null;)a=a|l.lanes|l.childLanes,l=l.sibling;l=a&~u}else l=0,t.child=null;return Zd(e,t,u,n,l)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&fs(t,u!==null?u.cachePool:null),u!==null?Kf(t,u):oc(),If(t);else return l=t.lanes=536870912,Zd(e,t,u!==null?u.baseLanes|n:n,n,l)}else u!==null?(fs(t,u.cachePool),Kf(t,u),el(),t.memoizedState=null):(e!==null&&fs(t,null),oc(),el());return it(e,t,a,n),t.child}function cu(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Zd(e,t,n,l,a){var u=ac();return u=u===null?null:{parent:lt._currentValue,pool:u},t.memoizedState={baseLanes:n,cachePool:u},e!==null&&fs(t,null),oc(),If(t),e!==null&&wl(e,t,l,!0),t.childLanes=a,null}function Ms(e,t){return t=Cs({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Jd(e,t,n){return jl(t,e.child,null,n),e=Ms(t,t.pendingProps),e.flags|=2,Ut(t),t.memoizedState=null,e}function ny(e,t,n){var l=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Te){if(l.mode==="hidden")return e=Ms(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},cu(null,e);if(dc(t),(e=Ze)?(e=Sm(e,Ft),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$n!==null?{id:mn,overflow:hn}:null,retryLane:536870912,hydrationErrors:null},n=jf(e),n.return=t,t.child=n,ot=t,Ze=null)):e=null,e===null)throw Qn(t);return t.lanes=536870912,null}return Ms(t,l)}var u=e.memoizedState;if(u!==null){var s=u.dehydrated;if(dc(t),a)if(t.flags&256)t.flags&=-257,t=Jd(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(o(558));else if(ut||wl(e,t,n,!1),a=(n&e.childLanes)!==0,ut||a){if(Wn.current===null){if(l=Qe,l!==null&&(s=Ro(l,n),s!==0&&s!==u.retryLane))throw u.retryLane=s,xl(e,s),Bt(l,e,s),Rc;Js()}t=Jd(e,t,n)}else e=u.treeContext,Ze=Pt(s.nextSibling),ot=t,Te=!0,Xn=null,Ft=!1,e!==null&&kf(t,e),t=Ms(t,l),t.flags|=134221824;return t}return e=On(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function oa(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(o(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function kc(e,t,n,l,a){return Al(t),n=pc(e,t,n,l,void 0,a),l=yc(),e!==null&&!ut?(vc(e,t,a),Dn(e,t,a)):(Te&&l&&ss(t),t.flags|=1,it(e,t,n,a),t.child)}function Kd(e,t,n,l,a,u){return Al(t),t.updateQueue=null,n=Wf(t,l,n,a),Ff(e),l=yc(),e!==null&&!ut?(vc(e,t,u),Dn(e,t,u)):(Te&&l&&ss(t),t.flags|=1,it(e,t,n,u),t.child)}function Id(e,t,n,l,a){if(Al(t),t.stateNode===null){var u=ea,s=n.contextType;typeof s=="object"&&s!==null&&(u=ht(s)),u=new n(l,u),t.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=jc,t.stateNode=u,u._reactInternals=t,u=t.stateNode,u.props=l,u.state=t.memoizedState,u.refs={},sc(t),s=n.contextType,u.context=typeof s=="object"&&s!==null?ht(s):ea,u.state=t.memoizedState,s=n.getDerivedStateFromProps,typeof s=="function"&&(Oc(t,n,s,l),u.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(s=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),s!==u.state&&jc.enqueueReplaceState(u,u.state,null),lu(t,l,u,a),nu(),u.state=t.memoizedState),typeof u.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){u=t.stateNode;var r=t.memoizedProps,m=Rl(n,r);u.props=m;var g=u.context,N=n.contextType;s=ea,typeof N=="object"&&N!==null&&(s=ht(N));var O=n.getDerivedStateFromProps;N=typeof O=="function"||typeof u.getSnapshotBeforeUpdate=="function",r=t.pendingProps!==r,N||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(r||g!==s)&&Dd(t,u,l,s),Kn=!1;var v=t.memoizedState;u.state=v,lu(t,l,u,a),nu(),g=t.memoizedState,r||v!==g||Kn?(typeof O=="function"&&(Oc(t,n,O,l),g=t.memoizedState),(m=Kn||zd(t,n,m,l,v,g,s))?(N||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=g),u.props=l,u.state=g,u.context=s,l=m):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{u=t.stateNode,ic(e,t),s=t.memoizedProps,N=Rl(n,s),u.props=N,O=t.pendingProps,v=u.context,g=n.contextType,m=ea,typeof g=="object"&&g!==null&&(m=ht(g)),r=n.getDerivedStateFromProps,(g=typeof r=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(s!==O||v!==m)&&Dd(t,u,l,m),Kn=!1,v=t.memoizedState,u.state=v,lu(t,l,u,a),nu();var x=t.memoizedState;s!==O||v!==x||Kn||e!==null&&e.dependencies!==null&&rs(e.dependencies)?(typeof r=="function"&&(Oc(t,n,r,l),x=t.memoizedState),(N=Kn||zd(t,n,N,l,v,x,m)||e!==null&&e.dependencies!==null&&rs(e.dependencies))?(g||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(l,x,m),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(l,x,m)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=x),u.props=l,u.state=x,u.context=m,l=N):(typeof u.componentDidUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),l=!1)}return u=l,oa(e,t),l=(t.flags&128)!==0,u||l?(u=t.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:u.render(),t.flags|=1,e!==null&&l?(t.child=jl(t,e.child,null,a),t.child=jl(t,null,n,a)):it(e,t,n,a),t.memoizedState=u.state,e=t.child):e=Dn(e,t,a),e}function Fd(e,t,n,l){return El(),t.flags|=256,it(e,t,n,l),t.child}var zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Dc(e){return{baseLanes:e,cachePool:Lf()}}function Hc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Vt),e}function Wd(e,t,n){var l=t.pendingProps,a=!1,u=(t.flags&128)!==0,s;if((s=u)||(s=e!==null&&e.memoizedState===null?!1:(yt.current&2)!==0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(Te){if(a?Pn(t):el(),(e=Ze)?(e=Sm(e,Ft),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$n!==null?{id:mn,overflow:hn}:null,retryLane:536870912,hydrationErrors:null},n=jf(e),n.return=t,t.child=n,ot=t,Ze=null)):e=null,e===null)throw Qn(t);return Dr(e)?t.lanes=32:t.lanes=536870912,null}return u=l.children,l=l.fallback,a?(el(),a=t.mode,u=Cs({mode:"hidden",children:u},a),l=Nl(l,a,n,null),u.return=t,l.return=t,u.sibling=l,t.child=u,l=t.child,l.memoizedState=Dc(n),l.childLanes=Hc(e,s,n),t.memoizedState=zc,cu(null,l)):(Pn(t),Uc(t,u))}var r=e.memoizedState;if(r!==null){var m=r.dehydrated;if(m!==null)return ly(e,t,u,s,l,m,r,n)}return a?(el(),a=l.fallback,u=t.mode,r=e.child,m=r.sibling,l=On(r,{mode:"hidden",children:l.children}),l.subtreeFlags=r.subtreeFlags&1206910976,m!==null?a=On(m,a):(a=Nl(a,u,n,null),a.flags|=2),a.return=t,l.return=t,l.sibling=a,t.child=l,cu(null,l),l=t.child,a=e.child.memoizedState,a===null?a=Dc(n):(u=a.cachePool,u!==null?(r=lt._currentValue,u=u.parent!==r?{parent:r,pool:r}:u):u=Lf(),a={baseLanes:a.baseLanes|n,cachePool:u}),l.memoizedState=a,l.childLanes=Hc(e,s,n),t.memoizedState=zc,cu(e.child,l)):(Pn(t),n=e.child,e=n.sibling,n=On(n,{mode:"visible",children:l.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Uc(e,t){return t=Cs({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Cs(e,t){return e=Mt(22,e,null,t),e.lanes=0,e}function Os(e,t,n){return jl(t,e.child,null,n),e=Uc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ly(e,t,n,l,a,u,s,r){if(n)return t.flags&256?(Pn(t),t.flags&=-257,Os(e,t,r)):t.memoizedState!==null?(el(),t.child=e.child,t.flags|=128,null):(el(),u=a.fallback,s=t.mode,a=Cs({mode:"visible",children:a.children},s),u=Nl(u,s,r,null),u.flags|=2,a.return=t,u.return=t,a.sibling=u,t.child=a,jl(t,e.child,null,r),a=t.child,a.memoizedState=Dc(r),a.childLanes=Hc(e,l,r),t.memoizedState=zc,cu(null,a));if(Pn(t),Dr(u)){if(l=u.nextSibling&&u.nextSibling.dataset,l)var m=l.dgst;return l=m,l!==""&&(a=Error(o(419)),a.stack="",a.digest=l,Ia({value:a,source:null,stack:null})),Os(e,t,r)}if(ut||wl(e,t,r,!1),l=(r&e.childLanes)!==0,ut||l){if(Wn.current!==null)return Os(e,t,r);if(l=Qe,l!==null&&(a=Ro(l,r),a!==0&&a!==s.retryLane))throw s.retryLane=a,xl(e,a),Bt(l,e,a),Rc;return zr(u)||Js(),Os(e,t,r)}return zr(u)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Ze=Pt(u.nextSibling),ot=t,Te=!0,Xn=null,Ft=!1,e!==null&&kf(t,e),t=Uc(t,a.children),t.flags|=134221824,t)}function Pd(e,t,n){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),cs(e.return,t,n)}function e0(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&vs(n)===null&&(t=e),e=e.sibling}return t}function js(e,t,n,l,a,u){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:a,treeForkCount:u}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=l,s.tail=n,s.tailMode=a,s.treeForkCount=u)}function qc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Lc(e,t,n){var l=t.pendingProps,a=l.revealOrder,u=l.tail;l=l.children;var s=yt.current;if(t.flags&128)return au(t,s),null;var r=(s&2)!==0;if(r?(s=s&1|2,t.flags|=128):s&=1,au(t,s),a==="backwards"&&e!==null?(qc(e),it(e,t,l,n),qc(e)):it(e,t,l,n),l=Te?Ka:0,!r&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Pd(e,n,t);else if(e.tag===19)Pd(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=e0(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,qc(t)),js(t,!0,a,null,u,l);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&vs(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}js(t,!0,n,null,u,l);break;case"together":js(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:n=e0(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),js(t,!1,a,n,u,l)}return t.child}function t0(e,t,n){var l=t.pendingProps;return Zn(t,t.type,l.value),it(e,t,l.children,n),t.child}function Dn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),al|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(wl(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(o(153));if(t.child!==null){for(e=t.child,n=On(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=On(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Vc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&rs(e)))}function ay(e,t,n){switch(t.tag){case 3:Xt(t,t.stateNode.containerInfo),Zn(t,lt,e.memoizedState.cache),El();break;case 27:case 5:Vl(t);break;case 4:Xt(t,t.stateNode.containerInfo);break;case 10:Zn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,dc(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return Pn(t),t.flags|=128,null;l=wl(e,t,n,!1);var a=t.child.childLanes;return l||(n&a)!==0?Wd(e,t,n):(Pn(t),e=Dn(e,t,n),e!==null?e.sibling:null)}Pn(t);break;case 19:if(t.flags&128)return Lc(e,t,n);if(a=(e.flags&128)!==0,l=(n&t.childLanes)!==0,l||(wl(e,t,n,!1),l=(n&t.childLanes)!==0),a){if(l)return Lc(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),au(t,yt.current),l)break;return null;case 22:return t.lanes=0,Qd(e,t,n,t.pendingProps);case 24:Zn(t,lt,e.memoizedState.cache)}return Dn(e,t,n)}function n0(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ut=!0;else{if(!Vc(e,n)&&(t.flags&128)===0)return ut=!1,ay(e,t,n);ut=(e.flags&131072)!==0}else ut=!1,Te&&(t.flags&1048576)!==0&&Rf(t,Ka,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=Cl(t.elementType),t.type=e,typeof e=="function")Ji(e)?(l=Rl(e,l),t.tag=1,t=Id(null,t,e,l,n)):(t.tag=0,t=kc(null,t,e,l,n));else{if(e!=null){var a=e.$$typeof;if(a===T){t.tag=11,t=Gd(null,t,e,l,n);break e}else if(a===ge){t.tag=14,t=$d(null,t,e,l,n);break e}else if(a===K){t.tag=10,t.type=e,t=t0(null,t,n);break e}}throw t=me(e)||e,Error(o(306,t,""))}}return t;case 0:return kc(e,t,t.type,t.pendingProps,n);case 1:return l=t.type,a=Rl(l,t.pendingProps),Id(e,t,l,a,n);case 3:e:{if(Xt(t,t.stateNode.containerInfo),e===null)throw Error(o(387));l=t.pendingProps;var u=t.memoizedState;a=u.element,ic(e,t),lu(t,l,null,n);var s=t.memoizedState;if(l=s.cache,Zn(t,lt,l),l!==u.cache&&tc(t,[lt],n,!0),nu(),l=s.element,u.isDehydrated)if(u={element:l,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=u,t.memoizedState=u,t.flags&256){t=Fd(e,t,l,n);break e}else if(l!==a){a=Jt(Error(o(424)),t),Ia(a),t=Fd(e,t,l,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ze=Pt(e.firstChild),ot=t,Te=!0,Xn=null,Ft=!0,n=Qf(t,null,l,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(El(),l===a){t=Dn(e,t,n);break e}it(e,t,l,n)}t=t.child}return t;case 26:return oa(e,t),e===null?(n=Tm(t.type,null,t.pendingProps,null))?t.memoizedState=n:Te||(t.stateNode=sm(t.type,t.pendingProps,et.current,t)):t.memoizedState=Tm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Vl(t),e===null&&Te&&(l=t.stateNode=Em(t.type,t.pendingProps,et.current),ot=t,Ft=!0,a=Ze,cl(t.type)?(Hr=a,Ze=Pt(l.firstChild)):Ze=a),it(e,t,t.pendingProps.children,n),oa(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Te&&((a=l=Ze)&&(l=Wy(l,t.type,t.pendingProps,Ft),l!==null?(t.stateNode=l,ot=t,Ze=Pt(l.firstChild),Ft=!1,a=!0):a=!1),a||Qn(t)),Vl(t),a=t.type,u=t.pendingProps,s=e!==null?e.memoizedProps:null,l=u.children,Mr(a,u)?l=null:s!==null&&Mr(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=pc(e,t,Zp,null,null,n),Ma._currentValue=a),oa(e,t),it(e,t,l,n),t.child;case 6:return e===null&&Te&&((e=n=Ze)&&(n=Py(n,t.pendingProps,Ft),n!==null?(t.stateNode=n,ot=t,Ze=null,e=!0):e=!1),e||Qn(t)),null;case 13:return Wd(e,t,n);case 4:return Xt(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=jl(t,null,l,n):it(e,t,l,n),t.child;case 11:return Gd(e,t,t.type,t.pendingProps,n);case 7:return l=t.pendingProps,oa(e,t),it(e,t,l,n),t.child;case 8:return it(e,t,t.pendingProps.children,n),t.child;case 12:return it(e,t,t.pendingProps.children,n),t.child;case 10:return t0(e,t,n);case 9:return a=t.type._context,l=t.pendingProps.children,Al(t),a=ht(a),l=l(a),t.flags|=1,it(e,t,l,n),t.child;case 14:return $d(e,t,t.type,t.pendingProps,n);case 15:return Xd(e,t,t.type,t.pendingProps,n);case 19:return Lc(e,t,n);case 31:return ny(e,t,n);case 22:return Qd(e,t,n,t.pendingProps);case 24:return Al(t),l=ht(lt),e===null?(a=ac(),a===null&&(a=Qe,u=nc(),a.pooledCache=u,u.refCount++,u!==null&&(a.pooledCacheLanes|=n),a=u),t.memoizedState={parent:l,cache:a},sc(t),Zn(t,lt,a)):((e.lanes&n)!==0&&(ic(e,t),lu(t,null,null,n),nu()),a=e.memoizedState,u=t.memoizedState,a.parent!==l?(a={parent:l,cache:l},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Zn(t,lt,l)):(l=u.cache,Zn(t,lt,l),l!==a.cache&&tc(t,[lt],n,!0))),it(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:Te&&ss(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:oa(e,t),it(e,t,l.children,n),t.child;case 29:throw t.pendingProps}throw Error(o(156,t.tag))}function Hn(e){e.flags|=4}function Yc(e,t,n,l,a){var u;if((u=(e.mode&32)!==0)&&(u=n===null?jm(t,l):jm(t,l)&&(l.src!==n.src||l.srcSet!==n.srcSet)),u){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(H0())e.flags|=8192;else throw Ol=ms,uc}else e.flags&=-16777217}function l0(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Bm(t))if(H0())e.flags|=8192;else throw Ol=ms,uc}function Bs(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Oo():536870912,e.lanes|=t,pa|=t)}function ru(e,t){if(!Te)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Je(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,l=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags&1206910976,l|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags,l|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=l,e.childLanes=n,t}function uy(e,t,n){var l=t.pendingProps;switch(Fi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(t),null;case 1:return Je(t),null;case 3:return n=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Rn(lt),St(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(la(t)?Hn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Pi())),Je(t),null;case 26:var a=t.type,u=t.memoizedState;return e===null?(Hn(t),u!==null?(Je(t),l0(t,u)):(Je(t),Yc(t,a,null,l,n))):u?u!==e.memoizedState?(Hn(t),Je(t),l0(t,u)):(Je(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&Hn(t),Je(t),Yc(t,a,e,l,n)),null;case 27:if(Hu(t),n=et.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Hn(t);else{if(!l){if(t.stateNode===null)throw Error(o(166));return Je(t),t.subtreeFlags&=-33554433,null}e=D.current,la(t)?zf(t):(e=Em(a,l,n),t.stateNode=e,Hn(t))}return Je(t),t.subtreeFlags&=-33554433,null;case 5:if(Hu(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Hn(t);else{if(!l){if(t.stateNode===null)throw Error(o(166));return Je(t),t.subtreeFlags&=-33554433,null}if(u=D.current,la(t))zf(t);else{var s=Su(et.current);switch(u){case 1:u=s.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:u=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":u=s.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":u=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":u=s.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof l.is=="string"?s.createElement("select",{is:l.is}):s.createElement("select"),l.multiple?u.multiple=!0:l.size&&(u.size=l.size);break;default:u=typeof l.is=="string"?s.createElement(a,{is:l.is}):s.createElement(a)}}u[mt]=t,u[Tt]=l;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)u.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=u;e:switch(bt(u,a,l),a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&Hn(t)}}return Je(t),t.subtreeFlags&=-33554433,Yc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&Hn(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(o(166));if(e=et.current,la(t)){if(e=t.stateNode,n=t.memoizedProps,l=null,a=ot,a!==null)switch(a.tag){case 27:case 5:l=a.memoizedProps}e[mt]=t,e=!!(e.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||nm(e.nodeValue,n)),e||Qn(t,!0)}else e=Su(e).createTextNode(l),e[mt]=t,t.stateNode=e}return Je(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(l=la(t),n!==null){if(e===null){if(!l)throw Error(o(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(557));e[mt]=t}else El(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Je(t),e=!1}else n=Pi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ut(t),t):(Ut(t),null);if((t.flags&128)!==0)throw Error(o(558))}return Je(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=la(t),l!==null&&l.dehydrated!==null){if(e===null){if(!a)throw Error(o(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(o(317));a[mt]=t}else El(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Je(t),a=!1}else a=Pi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Ut(t),t):(Ut(t),null)}return Ut(t),(t.flags&128)!==0?(t.lanes=n,t):(n=l!==null,e=e!==null&&e.memoizedState!==null,n&&(l=t.child,a=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(a=l.alternate.memoizedState.cachePool.pool),u=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),u!==a&&(l.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Bs(t,t.updateQueue),Je(t),null);case 4:return St(),e===null&&Er(t.stateNode.containerInfo),t.flags|=67108864,Je(t),null;case 10:return Rn(t.type),Je(t),null;case 19:if(mc(t),l=t.memoizedState,l===null)return Je(t),null;if(a=(t.flags&128)!==0,u=l.rendering,u===null)if(a)ru(l,!1);else{if(Pe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=vs(e),u!==null){for(t.flags|=128,ru(l,!1),e=u.updateQueue,t.updateQueue=e,Bs(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Of(n,e),n=n.sibling;return au(t,yt.current&1|2),Te&&jn(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&Rt()>$s&&(t.flags|=128,a=!0,ru(l,!1),t.lanes=4194304)}else{if(!a)if(e=vs(u),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Bs(t,e),ru(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!u.alternate&&!Te)return Je(t),null}else 2*Rt()-l.renderingStartTime>$s&&n!==536870912&&(t.flags|=128,a=!0,ru(l,!1),t.lanes=4194304);l.isBackwards?(u.sibling=t.child,t.child=u):(e=l.last,e!==null?e.sibling=u:t.child=u,l.last=u)}if(l.tail!==null){e=l.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=Rt(),e.sibling=null,u=yt.current,u=a?u&1|2:u&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!n||Te?au(t,u):(n=u,de(pt,t),de(yt,n),xt===null&&(xt=t)),Te&&jn(t,l.treeForkCount),e}return Je(t),null;case 22:case 23:return Ut(t),fc(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(n&536870912)!==0&&(t.flags&128)===0&&(Je(t),t.subtreeFlags&6&&(t.flags|=8192)):Je(t),n=t.updateQueue,n!==null&&Bs(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==n&&(t.flags|=2048),e!==null&&fe(Ml),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Rn(lt),Je(t),null;case 25:return null;case 30:return t.flags|=33554432,Je(t),null}throw Error(o(156,t.tag))}function sy(e,t){switch(Fi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Rn(lt),St(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Hu(t),null;case 31:if(t.memoizedState!==null){if(Ut(t),t.alternate===null)throw Error(o(340));El()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ut(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(o(340));El()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return mc(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return St(),null;case 10:return Rn(t.type),null;case 22:case 23:return Ut(t),fc(),e!==null&&fe(Ml),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Rn(lt),null;case 25:return null;default:return null}}function a0(e,t){switch(Fi(t),t.tag){case 3:Rn(lt),St();break;case 26:case 27:case 5:Hu(t);break;case 4:St();break;case 31:t.memoizedState!==null&&Ut(t);break;case 13:Ut(t);break;case 19:mc(t);break;case 10:Rn(t.type);break;case 22:case 23:Ut(t),fc(),e!==null&&fe(Ml);break;case 24:Rn(lt)}}function ou(e,t){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var a=l.next;n=a;do{if((n.tag&e)===e){l=void 0;var u=n.create,s=n.inst;l=u(),s.destroy=l}n=n.next}while(n!==a)}}catch(r){qe(t,t.return,r)}}function tl(e,t,n){try{var l=t.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var u=a.next;l=u;do{if((l.tag&e)===e){var s=l.inst,r=s.destroy;if(r!==void 0){s.destroy=void 0,a=t;var m=n,g=r;try{g()}catch(N){qe(a,m,N)}}}l=l.next}while(l!==u)}}catch(N){qe(t,t.return,N)}}function u0(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Jf(t,n)}catch(l){qe(e,e.return,l)}}}function s0(e,t,n){n.props=Rl(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(l){qe(e,t,l)}}function pn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var a=e.stateNode,u=Mn(e.memoizedProps,a);(a.ref===null||a.ref.name!==u)&&(a.ref=mm(u)),l=a.ref;break;case 7:if(e.stateNode===null){var s=new Gt(e);y(e.child,!1,Iy,s,void 0,void 0),e.stateNode=s}l=e.stateNode;break;default:l=e.stateNode}typeof n=="function"?e.refCleanup=n(l):n.current=l}}catch(r){qe(e,t,r)}}function vt(e,t){var n=e.ref,l=e.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(a){qe(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){qe(e,t,a)}else n.current=null}function Rs(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)gm(e.stateNode,t[n])}function i0(e){for(var t=e.return;t!==null&&($c(t)&&gm(e.stateNode,t.stateNode),!Gc(t));)t=t.return}function fu(e){for(var t=e.return;t!==null&&($c(t)&&Fy(e.stateNode,t.stateNode),!Gc(t));)t=t.return}function Gc(e){return e.tag===5||e.tag===3||e.tag===27}function $c(e){return e&&e.tag===7&&e.stateNode!==null}function Xc(e){var t=e.type,n=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break e;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(a){qe(e,e.return,a)}}function Qc(e,t,n){try{var l=e.stateNode;By(l,e.type,n,t),l[Tt]=t}catch(a){qe(e,e.return,a)}}function c0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&cl(e.type)||e.tag===4}function Zc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||c0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&cl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Jc(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=dn)),Rs(e,l),ke=!0;else if(a!==4&&(a===27&&(Rs(e,l),l=null,cl(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Jc(e,t,n,l),e=e.sibling;e!==null;)Jc(e,t,n,l),e=e.sibling}function ks(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),Rs(e,l),ke=!0;else if(a!==4&&(a===27&&(Rs(e,l),l=null,cl(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(ks(e,t,n,l),e=e.sibling;e!==null;)ks(e,t,n,l),e=e.sibling}function r0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var l=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);bt(t,l,n),t[mt]=e,t[Tt]=n}catch(u){qe(e,e.return,u)}}var zs=!1,qt=null;function o0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(zs=!0)}var yn=null;function f0(){var e=yn;return yn=null,e}var Ct=0;function fa(e,t,n,l,a){return Ct=0,d0(e.child,t,n,l,a)}function d0(e,t,n,l,a){for(var u=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(l!==null){var r=jr(s);l.push(r),r.view&&(u=!0)}else u||jr(s).view&&(u=!0);zs=!0,fm(s,Ct===0?t:t+"_"+Ct,n),Ct++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||d0(e.child,t,n,l,a)&&(u=!0));e=e.sibling}return u}function vn(e,t){for(;e!==null;)e.tag===5?dm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||vn(e.child,t)),e=e.sibling}function Ds(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Ds(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(o(544));var n=t.name;t=Cn(t.default,t.share),t!=="none"&&(fa(e,n,t,null,!1)||vn(e.child,!1))}e=e.sibling}}function Kc(e,t){if(e.tag===30){var n=e.stateNode,l=e.memoizedProps,a=Mn(l,n),u=Cn(l.default,n.paired?l.share:l.enter);u!=="none"?fa(e,a,u,null,!1)?(Ds(e),n.paired||t||ga(e,l.onEnter)):vn(e.child,!1):Ds(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Kc(e,t),e=e.sibling;else Ds(e)}function Ic(e){if(qt!==null&&qt.size!==0){var t=qt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,l=n.name;if(l!=null&&l!=="auto"){var a=t.get(l);if(a!==void 0){var u=Cn(n.default,n.share);if(u!=="none"&&(fa(e,l,u,null,!1)?(u=e.stateNode,a.paired=u,u.paired=a,ga(e,n.onShare)):vn(e.child,!1)),t.delete(l),t.size===0)break}}}Ic(e)}e=e.sibling}}}function Fc(e){if(e.tag===30){var t=e.memoizedProps,n=Mn(t,e.stateNode),l=qt!==null?qt.get(n):void 0,a=Cn(t.default,l!==void 0?t.share:t.exit);a!=="none"&&(fa(e,n,a,null,!1)?l!==void 0?(a=e.stateNode,l.paired=a,a.paired=l,qt.delete(n),ga(e,t.onShare)):ga(e,t.onExit):vn(e.child,!1)),qt!==null&&Ic(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Fc(e),e=e.sibling;else qt!==null&&Ic(e)}function m0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Mn(t,e.stateNode);t=Cn(t.default,t.update),e.flags&=-5,t!=="none"&&fa(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&m0(e);e=e.sibling}}function Wc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,vn(e.child,!1))}Wc(e)}e=e.sibling}}function Hs(e){if(e.tag===30)e.stateNode.paired=null,vn(e.child,!1),Wc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Hs(e),e=e.sibling;else Wc(e)}function h0(e){for(e=e.child;e!==null;)e.tag===30?vn(e.child,!1):(e.subtreeFlags&33554432)!==0&&h0(e),e=e.sibling}function Pc(e,t,n,l,a,u,s){for(var r=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(u!==null&&Ct<u.length){var g=u[Ct],N=jr(m);(g.view||N.view)&&(r=!0);var O;if(O=(e.flags&4)===0)if(N.clip)O=!0;else{O=g.rect;var v=N.rect;O=O.y!==v.y||O.x!==v.x||O.height!==v.height||O.width!==v.width}O&&(e.flags|=4),N.abs?N=!g.abs:(g=g.rect,N=N.rect,N=g.height!==N.height||g.width!==N.width),N&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&fm(m,Ct===0?n:n+"_"+Ct,a),r&&(e.flags&4)!==0||(yn===null&&(yn=[]),yn.push(m,Ct===0?l:l+"_"+Ct,t.memoizedProps)),Ct++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&s?e.flags|=t.flags&32:Pc(e,t.child,n,l,a,u,s)&&(r=!0));t=t.sibling}return r}function p0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,l=e.stateNode,a=Mn(n,l),u=Cn(n.default,n.update),s;s=e.memoizedState,e.memoizedState=null,l=e;var r=e.child;Ct=0,a=Pc(l,r,a,a,u,s,!1),(e.flags&4)!==0&&a&&ga(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&p0(e);e=e.sibling}}var ft=!1,He=!1,bn=!1,er=!1,y0=typeof WeakSet=="function"?WeakSet:Set,dt=null,gn=!1,du=!1,Us=!1,tr=!1;function iy(e,t,n){if(e=e.containerInfo,Ar=Ca,e=Sf(e),Vi(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var u=a.anchorOffset,s=a.focusNode;a=a.focusOffset;try{l.nodeType,s.nodeType}catch{l=null;break e}var r=0,m=-1,g=-1,N=0,O=0,v=e,x=null;t:for(;;){for(var J;v!==l||u!==0&&v.nodeType!==3||(m=r+u),v!==s||a!==0&&v.nodeType!==3||(g=r+a),v.nodeType===3&&(r+=v.nodeValue.length),(J=v.firstChild)!==null;)x=v,v=J;for(;;){if(v===e)break t;if(x===l&&++N===u&&(m=r),x===s&&++O===a&&(g=r),(J=v.nextSibling)!==null)break;v=x,x=v.parentNode}v=J}l=m===-1||g===-1?null:{start:m,end:g}}else l=null}l=l||{start:0,end:0}}else l=null;for(Tr={focusedElem:e,selectionRange:l},Ca=!1,n=(n&335544064)===n,dt=t,t=n?9270:1024;dt!==null;){if(e=dt,n&&(l=e.deletions,l!==null))for(u=0;u<l.length;u++)n&&Fc(l[u]);if(e.alternate===null&&(e.flags&2)!==0)n&&o0(e),qs(n);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&n&&Fc(l),qs(n);continue}else if(l!==null&&l.memoizedState!==null){n&&o0(e),qs(n);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,dt=l):(n&&m0(e),qs(n))}}qt=null}function qs(e){for(;dt!==null;){var t=dt,n=e,l=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&l!==null){n=void 0,a=l.memoizedProps,l=l.memoizedState;var u=t.stateNode;try{var s=Rl(t.type,a);n=u.getSnapshotBeforeUpdate(s,l),u.__reactInternalSnapshotBeforeUpdate=n}catch(r){qe(t,t.return,r)}}break;case 3:if((a&1024)!==0){if(l=t.stateNode.containerInfo,n=l.nodeType,n===9)kr(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":kr(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&l!==null&&(n=Mn(l.memoizedProps,l.stateNode),a=t.memoizedProps,a=Cn(a.default,a.update),a!=="none"&&fa(l,n,a,l.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(o(163))}if(l=t.sibling,l!==null){l.return=t.return,dt=l;break}dt=t.return}}function v0(e,t,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:Sn(e,n),l&4&&ou(5,n);break;case 1:if(Sn(e,n),l&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(s){qe(n,n.return,s)}else{var a=Rl(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){qe(n,n.return,s)}}l&64&&u0(n),l&512&&pn(n,n.return);break;case 3:if(Sn(e,n),l&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Jf(e,t)}catch(s){qe(n,n.return,s)}}break;case 27:t===null&&l&4&&r0(n);case 26:case 5:Sn(e,n),t===null&&l&4&&Xc(n),l&512&&pn(n,n.return);break;case 12:Sn(e,n);break;case 31:Sn(e,n),l&4&&x0(e,n);break;case 13:Sn(e,n),l&4&&N0(e,n),l&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=gy.bind(null,n),ev(e,n))));break;case 22:if(l=n.memoizedState!==null||ft,!l){var u=t!==null&&t.memoizedState!==null||He;t=ft,a=He,ft=l,(He=u)&&!a?(l=2,(n.subtreeFlags&8772)!==0&&(l|=1),cn(e,n,l)):Sn(e,n),ft=t,He=a}break;case 30:Sn(e,n),l&512&&pn(n,n.return);break;case 7:l&512&&pn(n,n.return);default:Sn(e,n)}}function nr(e,t){for(e=e.child;e!==null;)b0(e,t),e=e.sibling}function b0(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var l=n.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var a=e.stateNode,u=e.memoizedProps.style,s=u!=null&&u.hasOwnProperty("display")?u.display:null;a.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(m){qe(e,e.return,m)}lr(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ke=!0}catch(m){qe(e,e.return,m)}break;case 18:try{var r=e.stateNode;t?om(r,!0):om(e.stateNode,!1)}catch(m){qe(e,e.return,m)}break;case 22:case 23:e.memoizedState===null&&nr(e,t);break;default:nr(e,t)}}function lr(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,l=t;switch(n.tag){case 4:b0(n,l);break e;case 22:n.memoizedState===null&&lr(n,l);break e;default:lr(n,l)}}e=e.sibling}}function g0(e){var t=e.alternate;t!==null&&(e.alternate=null,g0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&$u(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ke=null,Ot=!1;function un(e,t,n){for(n=n.child;n!==null;)S0(e,t,n),n=n.sibling}function S0(e,t,n){if(kt&&typeof kt.onCommitFiberUnmount=="function")try{kt.onCommitFiberUnmount(za,n)}catch{}switch(n.tag){case 26:He||vt(n,t),un(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!He&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:He||vt(n,t),fu(n);var l=Ke,a=Ot;cl(n.type)&&(Ke=n.stateNode,Ot=!1),un(e,t,n),_m(n.stateNode,n.type,n.memoizedProps),Ke=l,Ot=a;break;case 5:He||vt(n,t),fu(n);case 6:if(n.tag===6&&fu(n),l=Ke,a=Ot,Ke=null,un(e,t,n),Ke=l,Ot=a,Ke!==null)if(Ot)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(n.stateNode),ke=!0}catch(u){qe(n,t,u)}else try{Ke.removeChild(n.stateNode),ke=!0}catch(u){qe(n,t,u)}break;case 18:Ke!==null&&(Ot?(e=Ke,rm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Oa(e)):rm(Ke,n.stateNode));break;case 4:l=Ke,a=Ot,Ke=n.stateNode.containerInfo,Ot=!0,un(e,t,n),Ke=l,Ot=a;break;case 0:case 11:case 14:case 15:tl(2,n,t),He||tl(4,n,t),un(e,t,n);break;case 1:He||(vt(n,t),l=n.stateNode,typeof l.componentWillUnmount=="function"&&s0(n,t,l)),un(e,t,n);break;case 21:un(e,t,n);break;case 22:He=(l=He)||n.memoizedState!==null,un(e,t,n),He=l;break;case 30:vt(n,t),un(e,t,n);break;case 7:He||vt(n,t),un(e,t,n);break;default:un(e,t,n)}}function x0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Oa(e)}catch(n){qe(t,t.return,n)}}}function N0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Oa(e)}catch(n){qe(t,t.return,n)}}function cy(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new y0),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new y0),t;default:throw Error(o(435,e.tag))}}function Ls(e,t){var n=cy(e);t.forEach(function(l){if(!n.has(l)){n.add(l);var a=Sy.bind(null,e,l);l.then(a,a)}})}function _t(e,t,n){var l=t.deletions;if(l!==null)for(var a=0;a<l.length;a++){var u=l[a],s=e,r=t,m=r;e:for(;m!==null;){switch(m.tag){case 27:if(cl(m.type)){Ke=m.stateNode,Ot=!1;break e}break;case 5:Ke=m.stateNode,Ot=!1;break e;case 3:case 4:Ke=m.stateNode.containerInfo,Ot=!0;break e}m=m.return}if(Ke===null)throw Error(o(160));S0(s,r,u),Ke=null,Ot=!1,s=u.alternate,s!==null&&(s.return=null),u.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)E0(t,e,n),t=t.sibling}var sn=null;function E0(e,t,n){var l=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var u=0;u<l.length;u++){var s=l[u];s.ref.impl=s.nextImpl}_t(t,e,n),wt(e),a&4&&(tl(3,e,e.return),ou(3,e),tl(5,e,e.return));break;case 1:_t(t,e,n),wt(e),a&512&&(He||l===null||vt(l,l.return)),a&64&&ft&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(u=sn,_t(t,e,n),wt(e),a&512&&(He||l===null||vt(l,l.return)),a&4)if(a=l!==null?l.memoizedState:null,n=e.memoizedState,l===null)if(n===null)if(e.stateNode===null)if(ft)e.stateNode=sm(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=u.ownerDocument||u;t:switch(t){case"title":l=a.getElementsByTagName("title")[0],(!l||l[Ua]||l[mt]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(t),a.head.insertBefore(l,a.querySelector("head > title"))),bt(l,t,n),l[mt]=e,rt(l),t=l;break e;case"link":if(u=Om("link","href",a).get(t+(n.href||""))){for(s=0;s<u.length;s++)if(l=u[s],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){u.splice(s,1);break t}}l=a.createElement(t),bt(l,t,n),a.head.appendChild(l);break;case"meta":if(u=Om("meta","content",a).get(t+(n.content||""))){for(s=0;s<u.length;s++)if(l=u[s],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){u.splice(s,1);break t}}l=a.createElement(t),bt(l,t,n),a.head.appendChild(l);break;default:throw Error(o(468,t))}l[mt]=e,rt(l),t=l}e.stateNode=t}else ft||Vr(u,e.type,e.stateNode);else e.stateNode=Cm(u,n,e.memoizedProps);else a!==n?(a===null?(t=l.stateNode,t===null||He||t.parentNode.removeChild(t)):a.count--,n===null?ft||Vr(u,e.type,e.stateNode):Cm(u,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Qc(e,e.memoizedProps,l.memoizedProps);break;case 27:_t(t,e,n),wt(e),a&512&&(He||l===null||vt(l,l.return)),l!==null&&a&4&&Qc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(u=bn,bn=!1,_t(t,e,n),bn=u,wt(e),a&512&&(He||l===null||vt(l,l.return)),e.flags&32){t=e.stateNode;try{Zl(t,""),ke=!0}catch(N){qe(e,e.return,N)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Qc(e,t,l!==null?l.memoizedProps:t)),a&1024&&(er=!0);break;case 6:if(_t(t,e,n),wt(e),a&4){if(e.stateNode===null)throw Error(o(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,ke=!0}catch(N){qe(e,e.return,N)}}break;case 3:if(ke=!1,ti=null,u=sn,sn=xu(t.containerInfo),_t(t,e,n),sn=u,wt(e),a&4&&l!==null&&l.memoizedState.isDehydrated)try{Oa(t.containerInfo)}catch(N){qe(e,e.return,N)}er&&(er=!1,_0(e)),ke=!1;break;case 4:a=bn,bn=ft,l=Go(),u=sn,sn=xu(e.stateNode.containerInfo),_t(t,e,n),wt(e),sn=u,ke&&du&&(Us=!0),ke=l,bn=a;break;case 12:_t(t,e,n),wt(e);break;case 31:_t(t,e,n),wt(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ls(e,t)));break;case 13:_t(t,e,n),wt(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Gs=Rt()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ls(e,t)));break;case 22:u=e.memoizedState!==null,s=l!==null&&l.memoizedState!==null;var r=ft,m=He,g=bn;ft=r||u,bn=g||u,He=m||s,_t(t,e,n),He=m,bn=g,ft=r,wt(e),a&8192&&(t=e.stateNode,t._visibility=u?t._visibility&-2:t._visibility|1,!u||l===null||s||ft||He||(t=s||He,n=ft,l=He,ft=u||ft,He=t,nl(e,2),ft=n,He=l),!u&&bn||nr(e,u)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ls(e,n))));break;case 19:_t(t,e,n),wt(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ls(e,t)));break;case 30:a&512&&(He||l===null||vt(l,l.return)),a=Go(),u=du,s=(n&335544064)===n,r=e.memoizedProps,du=s&&Cn(r.default,r.update)!=="none",_t(t,e,n),wt(e),s&&l!==null&&ke&&(e.flags|=4),du=u,ke=a;break;case 21:break;case 7:a&512&&(He||l===null||vt(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:_t(t,e,n),wt(e)}}function wt(e){var t=e.flags;if(t&2){try{for(var n,l=e.return;l!==null;){if(c0(l)){n=l;break}l=l.return}l=null;for(var a=e.return;a!==null;){if($c(a)){var u=a.stateNode;l===null?l=[u]:l.push(u)}if(Gc(a))break;a=a.return}var s=l;if(n==null)throw Error(o(160));switch(n.tag){case 27:var r=n.stateNode,m=Zc(e);ks(e,m,r,s);break;case 5:var g=n.stateNode;n.flags&32&&(Zl(g,""),n.flags&=-33);var N=Zc(e);ks(e,N,g,s);break;case 3:case 4:var O=n.stateNode.containerInfo,v=Zc(e);Jc(e,v,O,s);break;default:throw Error(o(161))}}catch(x){qe(e,e.return,x)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function _0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;_0(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ca=!0,t.reset(),Ca=!1),e=e.sibling}}function da(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)w0(t,e),t=t.sibling;else p0(t)}function w0(e,t){var n=e.alternate;if(n===null)Kc(e,!1);else switch(e.tag){case 3:if(tr=gn=!1,f0(),da(t,e),!gn&&!Us){if(e=yn,e!==null)for(var l=0;l<e.length;l+=3){n=e[l];var a=e[l+1];dm(n,e[l+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),tr=!0}yn=null;break;case 5:da(t,e);break;case 4:l=gn,gn=!1,da(t,e),gn&&(Us=!0),gn=l;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Kc(e,!1):da(t,e));break;case 30:l=gn,a=f0(),gn=!1,da(t,e),gn&&(e.flags|=4);var u=e.memoizedProps,s=e.stateNode;t=Mn(u,s),s=Mn(n.memoizedProps,s);var r=Cn(u.default,u.update);r==="none"?t=!1:(u=n.memoizedState,n.memoizedState=null,n=e.child,Ct=0,t=Pc(e,n,t,s,r,u,!0),Ct!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(ga(e,e.memoizedProps.onUpdate),yn=a):a!==null&&(a.push.apply(a,yn),yn=a),gn=(e.flags&32)!==0?!0:l;break;default:da(t,e)}}function Sn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)v0(e,t.alternate,t),t=t.sibling}function nl(e,t){for(e=e.child;e!==null;){var n=e,l=t;switch(n.tag){case 0:case 11:case 14:case 15:tl(4,n,n.return),nl(n,l);break;case 1:vt(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&s0(n,n.return,a),nl(n,l);break;case 27:(l&2)!==0&&_m(n.stateNode,n.type,n.memoizedProps);case 5:vt(n,n.return),n.tag!==5&&n.tag!==27||fu(n),nl(n,l);break;case 6:fu(n);break;case 26:vt(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||He||a.parentNode.removeChild(a),nl(n,l);break;case 22:n.memoizedState===null&&nl(n,l);break;case 30:vt(n,n.return),nl(n,l);break;case 7:vt(n,n.return);default:nl(n,l)}e=e.sibling}}function cn(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var l=t.alternate,a=e,u=t,s=u.flags,r=(n&1)!==0;switch(u.tag){case 0:case 11:case 15:cn(a,u,n),ou(4,u);break;case 1:if(cn(a,u,n),l=u,a=l.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(N){qe(l,l.return,N)}if(l=u,a=l.updateQueue,a!==null){var m=l.stateNode;try{var g=a.shared.hiddenCallbacks;if(g!==null)for(a.shared.hiddenCallbacks=null,a=0;a<g.length;a++)Zf(g[a],m)}catch(N){qe(l,l.return,N)}}r&&s&64&&u0(u),pn(u,u.return);break;case 27:(n&2)!==0&&r0(u);case 5:u.tag!==5&&u.tag!==27||i0(u),cn(a,u,n),r&&l===null&&s&4&&Xc(u),pn(u,u.return);break;case 6:i0(u);break;case 26:m=u.stateNode,u.memoizedState!==null||m===null||ft||Vr(xu(m.ownerDocument),u.type,m),cn(a,u,n),r&&l===null&&s&4&&Xc(u),pn(u,u.return);break;case 12:cn(a,u,n);break;case 31:cn(a,u,n),r&&s&4&&x0(a,u);break;case 13:cn(a,u,n),r&&s&4&&N0(a,u);break;case 22:u.memoizedState===null&&cn(a,u,n),pn(u,u.return);break;case 30:cn(a,u,n),pn(u,u.return);break;case 7:pn(u,u.return);default:cn(a,u,n)}t=t.sibling}}function ar(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Fa(n))}function ur(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Fa(e))}function Wt(e,t,n,l){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)A0(e,t,n,l),t=t.sibling;else a&&h0(t)}function A0(e,t,n,l){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Hs(t);var u=t.flags;switch(t.tag){case 0:case 11:case 15:Wt(e,t,n,l),u&2048&&ou(9,t);break;case 1:Wt(e,t,n,l);break;case 3:Wt(e,t,n,l),a&&tr&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,t.alternate!==null&&(u=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==u&&(t.refCount++,u!=null&&Fa(u)));break;case 12:if(u&2048){Wt(e,t,n,l),u=t.stateNode;try{var s=t.memoizedProps,r=s.id,m=s.onPostCommit;typeof m=="function"&&m(r,t.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(g){qe(t,t.return,g)}}else Wt(e,t,n,l);break;case 31:Wt(e,t,n,l);break;case 13:Wt(e,t,n,l);break;case 23:break;case 22:s=t.stateNode,r=t.alternate,t.memoizedState!==null?(a&&r!==null&&r.memoizedState===null&&Hs(r),s._visibility&2?Wt(e,t,n,l):mu(e,t)):(a&&r!==null&&r.memoizedState!==null&&Hs(t),s._visibility&2?Wt(e,t,n,l):(s._visibility|=2,ma(e,t,n,l,(t.subtreeFlags&10256)!==0||!1))),u&2048&&ar(r,t);break;case 24:Wt(e,t,n,l),u&2048&&ur(t.alternate,t);break;case 30:a&&(u=t.alternate,u!==null&&(vn(u.child,!0),vn(t.child,!0))),Wt(e,t,n,l);break;default:Wt(e,t,n,l)}}function ma(e,t,n,l,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var u=e,s=t,r=n,m=l,g=s.flags;switch(s.tag){case 0:case 11:case 15:ma(u,s,r,m,a),ou(8,s);break;case 23:break;case 22:var N=s.stateNode;s.memoizedState!==null?N._visibility&2?ma(u,s,r,m,a):mu(u,s):(N._visibility|=2,ma(u,s,r,m,a)),a&&g&2048&&ar(s.alternate,s);break;case 24:ma(u,s,r,m,a),a&&g&2048&&ur(s.alternate,s);break;default:ma(u,s,r,m,a)}t=t.sibling}}function mu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,l=t,a=l.flags;switch(l.tag){case 22:mu(n,l),a&2048&&ar(l.alternate,l);break;case 24:mu(n,l),a&2048&&ur(l.alternate,l);break;default:mu(n,l)}t=t.sibling}}var kl=8192;function zl(e,t,n){if(e.subtreeFlags&kl)for(e=e.child;e!==null;)T0(e,t,n),e=e.sibling}function T0(e,t,n){switch(e.tag){case 26:zl(e,t,n),e.flags&kl&&(e.memoizedState!==null?hv(n,sn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&km(n,e)));break;case 5:zl(e,t,n),e.flags&kl&&(e=e.stateNode,(t&335544128)===t&&km(n,e));break;case 3:case 4:var l=sn;sn=xu(e.stateNode.containerInfo),zl(e,t,n),sn=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=kl,kl=16777216,zl(e,t,n),kl=l):zl(e,t,n));break;case 30:if((e.flags&kl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var a=e.stateNode;a.paired=null,qt===null&&(qt=new Map),qt.set(l,a)}zl(e,t,n);break;default:zl(e,t,n)}}function M0(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function hu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];dt=l,O0(l,e)}M0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)C0(e),e=e.sibling}function C0(e){switch(e.tag){case 0:case 11:case 15:hu(e),e.flags&2048&&tl(9,e,e.return);break;case 3:hu(e);break;case 12:hu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Vs(e)):hu(e);break;default:hu(e)}}function Vs(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];dt=l,O0(l,e)}M0(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:tl(8,t,t.return),Vs(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Vs(t));break;default:Vs(t)}e=e.sibling}}function O0(e,t){for(;dt!==null;){var n=dt;switch(n.tag){case 0:case 11:case 15:tl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Fa(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,dt=l;else e:for(n=e;dt!==null;){l=dt;var a=l.sibling,u=l.return;if(g0(l),l===n){dt=null;break e}if(a!==null){a.return=u,dt=a;break e}dt=u}}}var ry={getCacheForType:function(e){var t=ht(lt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ht(lt).controller.signal}},oy=typeof WeakMap=="function"?WeakMap:Map,ze=0,Qe=null,Ce=null,je=0,Ue=0,Lt=null,ll=!1,ha=!1,sr=!1,Un=0,Pe=0,al=0,Dl=0,Ys=0,Vt=0,pa=0,pu=null,jt=null,ir=!1,Gs=0,j0=0,$s=1/0,Xs=null,ul=null,Ie=0,rn=null,Hl=null,xn=0,cr=0,rr=null,B0=null,ya=null,va=null,ba=null,yu=0,Qs=null;function Yt(){return(ze&2)!==0&&je!==0?je&-je:F.T!==null?gr():ko()}function R0(){if(Vt===0)if((je&536870912)===0||Te){var e=Lu;Lu<<=1,(Lu&3932160)===0&&(Lu=262144),Vt=e}else Vt=536870912;return e=pt.current,e!==null&&(e.flags|=32),Vt}function ga(e,t){if(t!=null){var n=e.stateNode,l=n.ref;l===null&&(l=n.ref=mm(Mn(e.memoizedProps,n))),va===null&&(va=[]),va.push(t.bind(null,l))}}function Bt(e,t,n){(e===Qe&&(Ue===2||Ue===9)||e.cancelPendingCommit!==null)&&(Sa(e,0),sl(e,je,Vt,!1)),Ha(e,n),((ze&2)===0||e!==Qe)&&(e===Qe&&((ze&2)===0&&(Dl|=n),Pe===4&&sl(e,je,Vt,!1)),Nn(e))}function k0(e,t,n){if((ze&6)!==0)throw Error(o(327));var l=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Da(e,t),a=l?my(e,t):fr(e,t,!0),u=l;do{if(a===0){ha&&!l&&sl(e,t,0,!1);break}else{if(n=e.current.alternate,u&&!fy(n)){a=fr(e,t,!1),u=!1;continue}if(a===2){if(u=t,e.errorRecoveryDisabledLanes&u)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var r=e;a=pu;var m=r.current.memoizedState.isDehydrated;if(m&&(Sa(r,s).flags|=256),s=fr(r,s,!1),s!==2&&s!==6){if(sr&&!m){r.errorRecoveryDisabledLanes|=u,Dl|=u,a=4;break e}u=jt,jt=a,u!==null&&(jt===null?jt=u:jt.push.apply(jt,u))}a=s}if(u=!1,a!==2)continue}}if(a===1){Sa(e,0),sl(e,t,0,!0);break}e:{switch(l=e,u=a,u){case 0:case 1:throw Error(o(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:sl(l,t,Vt,!ll);break e;case 2:jt=null;break;case 3:case 5:break;default:throw Error(o(329))}if((t&62914560)===t&&(a=Gs+300-Rt(),10<a)){if(sl(l,t,Vt,!ll),Yu(l,0,!0)!==0)break e;xn=t,l.timeoutHandle=Or(z0.bind(null,l,n,jt,Xs,ir,t,Vt,Dl,pa,ll,u,"Throttled",-0,0),a);break e}z0(l,n,jt,Xs,ir,t,Vt,Dl,pa,ll,u,null,-0,0)}}break}while(!0);Nn(e)}function z0(e,t,n,l,a,u,s,r,m,g,N,O,v,x){e.timeoutHandle=-1;var J=t.subtreeFlags,ee=(u&335544064)===u;if(O=null,(ee||J&8192||(J&16785408)===16785408)&&(O={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:dn},qt=null,T0(t,u,O),ee&&(J=O,ee=e.containerInfo,ee=(ee.nodeType===9?ee:ee.ownerDocument).__reactViewTransition,ee!=null&&(J.count++,J.waitingForViewTransition=!0,J=_u.bind(J),ee.finished.then(J,J))),J=(u&62914560)===u?Gs-Rt():(u&4194048)===u?j0-Rt():0,J=pv(O,J),J!==null)){xn=u,e.cancelPendingCommit=J(G0.bind(null,e,t,u,n,l,a,s,r,m,g,N,O,null,v,x)),sl(e,u,s,!g);return}G0(e,t,u,n,l,a,s,r,m,g,N,O)}function fy(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var a=n[l],u=a.getSnapshot;a=a.value;try{if(!Ht(u(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function sl(e,t,n,l){t=Co(e,t),t&=~Ys,t&=~Dl,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var a=t;0<a;){var u=31-zt(a),s=1<<u;l[u]=-1,a&=~s}n!==0&&jo(e,n,t)}function Zs(){return(ze&6)===0?(vu(0),!1):!0}function or(){if(Ce!==null){if(Ue===0)var e=Ce.return;else e=Ce,Bn=_l=null,bc(e),sa=null,eu=0,e=Ce;for(;e!==null;)a0(e.alternate,e),e=e.return;Ce=null}}function Sa(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,zy(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),xn=0,or(),Qe=e,Ce=n=On(e.current,null),je=t,Ue=0,Lt=null,ll=!1,ha=Da(e,t),sr=!1,pa=Vt=Ys=Dl=al=Pe=0,jt=pu=null,ir=!1,Un=Co(e,t),ts(),n}function D0(e,t){Ne=null,F.H=As,t===ua||t===ds?(t=Gf(),Ue=3):t===uc?(t=Gf(),Ue=4):Ue=t===Rc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Lt=t,Ce===null&&(Pe=1,Ts(e,Jt(t,e.current)))}function H0(){var e=pt.current;return e===null?!0:(je&4194048)===je?xt===null:(je&62914560)===je||(je&536870912)!==0?e===xt:!1}function U0(){var e=F.H;return F.H=As,e===null?As:e}function q0(){var e=F.A;return F.A=ry,e}function Js(){Pe=4,ll||(je&4194048)!==je&&pt.current!==null||(ha=!0),(al&134217727)===0&&(Dl&134217727)===0||Qe===null||sl(Qe,je,Vt,!1)}function fr(e,t,n){var l=ze;ze|=2;var a=U0(),u=q0();(Qe!==e||je!==t)&&(Xs=null,Sa(e,t)),t=!1;var s=Pe;e:do try{if(Ue!==0&&Ce!==null){var r=Ce,m=Lt;switch(Ue){case 8:or(),s=6;break e;case 3:case 2:case 9:case 6:pt.current===null&&(t=!0);var g=Ue;if(Ue=0,Lt=null,xa(e,r,m,g),n&&ha){s=0;break e}break;default:g=Ue,Ue=0,Lt=null,xa(e,r,m,g)}}dy(),s=Pe;break}catch(N){D0(e,N)}while(!0);return t&&e.shellSuspendCounter++,Bn=_l=null,ze=l,F.H=a,F.A=u,Ce===null&&(Qe=null,je=0,ts()),s}function dy(){for(;Ce!==null;)L0(Ce)}function my(e,t){var n=ze;ze|=2;var l=U0(),a=q0();Qe!==e||je!==t?(Xs=null,$s=Rt()+500,Sa(e,t)):ha=Da(e,t);e:do try{if(Ue!==0&&Ce!==null){t=Ce;var u=Lt;t:switch(Ue){case 1:Ue=0,Lt=null,xa(e,t,u,1);break;case 2:case 9:if(Vf(u)){Ue=0,Lt=null,V0(t);break}t=function(){Ue!==2&&Ue!==9||Qe!==e||(Ue=7),Nn(e)},u.then(t,t);break e;case 3:Ue=7;break e;case 4:Ue=5;break e;case 7:Vf(u)?(Ue=0,Lt=null,V0(t)):(Ue=0,Lt=null,xa(e,t,u,7));break;case 5:var s=null;switch(Ce.tag){case 26:s=Ce.memoizedState;case 5:case 27:var r=Ce;if(s?Bm(s):r.stateNode.complete){Ue=0,Lt=null;var m=r.sibling;if(m!==null)Ce=m;else{var g=r.return;g!==null?(Ce=g,Ks(g)):Ce=null}break t}}Ue=0,Lt=null,xa(e,t,u,5);break;case 6:Ue=0,Lt=null,xa(e,t,u,6);break;case 8:or(),Pe=6;break e;default:throw Error(o(462))}}hy();break}catch(N){D0(e,N)}while(!0);return Bn=_l=null,F.H=l,F.A=a,ze=n,Ce!==null?0:(Qe=null,je=0,ts(),Pe)}function hy(){for(;Ce!==null&&!jh();)L0(Ce)}function L0(e){var t=n0(e.alternate,e,Un);e.memoizedProps=e.pendingProps,t===null?Ks(e):Ce=t}function V0(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Kd(n,t,t.pendingProps,t.type,void 0,je);break;case 11:t=Kd(n,t,t.pendingProps,t.type.render,t.ref,je);break;case 5:bc(t);var l=t;l===ot&&(Te?(is(l),l.tag===5&&l.stateNode!=null&&(Ze=l.stateNode)):(is(l),Te=!0));default:a0(n,t),t=Ce=Of(t,Un),t=n0(n,t,Un)}e.memoizedProps=e.pendingProps,t===null?Ks(e):Ce=t}function xa(e,t,n,l){Bn=_l=null,bc(t),sa=null,eu=0;var a=t.return;try{if(ty(e,a,t,n,je)){Pe=1,Ts(e,Jt(n,e.current)),Ce=null;return}}catch(u){if(a!==null)throw Ce=a,u;Pe=1,Ts(e,Jt(n,e.current)),Ce=null;return}t.flags&32768?(Te||l===1?e=!0:ha||(je&536870912)!==0?e=!1:(ll=e=!0,(l===2||l===9||l===3||l===6)&&(l=pt.current,l!==null&&l.tag===13&&(l.flags|=16384))),Y0(t,e)):Ks(t)}function Ks(e){var t=e;do{if((t.flags&32768)!==0){Y0(t,ll);return}e=t.return;var n=uy(t.alternate,t,Un);if(n!==null){Ce=n;return}if(t=t.sibling,t!==null){Ce=t;return}Ce=t=e}while(t!==null);Pe===0&&(Pe=5)}function Y0(e,t){do{var n=sy(e.alternate,e);if(n!==null){n.flags&=32767,Ce=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Ce=e;return}Ce=e=n}while(e!==null);Pe=6,Ce=null}function G0(e,t,n,l,a,u,s,r,m,g,N,O){e.cancelPendingCommit=null;do Is();while(Ie!==0);if((ze&6)!==0)throw Error(o(327));if(t!==null){if(t===e.current)throw Error(o(177));e===Qe&&(Ce=Qe=null,je=0),Hl=t,rn=e,xn=n,rr=a,B0=l,py(e,t,n,s,r,m,O)}}function py(e,t,n,l,a,u,s){var r=t.lanes|t.childLanes;if(cr=r,r|=Qi,Vh(e,n,r,l,a,u),va=null,(n&335544064)===n?(ba=Gp(e),l=10262):(ba=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,xy(Uu,function(){return pr(),null})):(e.callbackNode=null,e.callbackPriority=0),zs=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=F.T,F.T=null,a=te.p,te.p=2,u=ze,ze|=4;try{iy(e,t,n)}finally{ze=u,te.p=a,F.T=l}}Ie=1,zs?ya=Vy(s,e.containerInfo,ba,dr,mr,vy,hr,pr,yy):(dr(),mr(),hr())}function yy(e){if(Ie!==0){var t=rn.onRecoverableError;t(e,{componentStack:null})}}function vy(){Ie===3&&(Ie=0,w0(Hl,rn),Ie=4)}function dr(){if(Ie===1){Ie=0;var e=rn,t=Hl,n=xn,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=F.T,F.T=null;var a=te.p;te.p=2;var u=ze;ze|=4;try{du=Us=!1,E0(t,e,n),n=Tr;var s=Sf(e.containerInfo),r=n.focusedElem,m=n.selectionRange;if(s!==r&&r&&r.ownerDocument&&gf(r.ownerDocument.documentElement,r)){if(m!==null&&Vi(r)){var g=m.start,N=m.end;if(N===void 0&&(N=g),"selectionStart"in r)r.selectionStart=g,r.selectionEnd=Math.min(N,r.value.length);else{var O=r.ownerDocument||document,v=O&&O.defaultView||window;if(v.getSelection){var x=v.getSelection(),J=r.textContent.length,ee=Math.min(m.start,J),Ee=m.end===void 0?ee:Math.min(m.end,J);!x.extend&&ee>Ee&&(s=Ee,Ee=ee,ee=s);var b=bf(r,ee),p=bf(r,Ee);if(b&&p&&(x.rangeCount!==1||x.anchorNode!==b.node||x.anchorOffset!==b.offset||x.focusNode!==p.node||x.focusOffset!==p.offset)){var S=O.createRange();S.setStart(b.node,b.offset),x.removeAllRanges(),ee>Ee?(x.addRange(S),x.extend(p.node,p.offset)):(S.setEnd(p.node,p.offset),x.addRange(S))}}}}for(O=[],x=r;x=x.parentNode;)x.nodeType===1&&O.push({element:x,left:x.scrollLeft,top:x.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<O.length;r++){var C=O[r];C.element.scrollLeft=C.left,C.element.scrollTop=C.top}}Ca=!!Ar,Tr=Ar=null}finally{ze=u,te.p=a,F.T=l}}e.current=t,Ie=2}}function mr(){if(Ie===2){Ie=0;var e=rn,t=Hl,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=F.T,F.T=null;var l=te.p;te.p=2;var a=ze;ze|=4;try{v0(e,t.alternate,t)}finally{ze=a,te.p=l,F.T=n}}Ie=3}}function hr(){if(Ie===4||Ie===3){Ie=0;var e=ya;ya=null,Bh();var t=rn,n=Hl,l=xn,a=B0,u=(l&335544064)===l?10262:10256;if((n.subtreeFlags&u)!==0||(n.flags&u)!==0?Ie=5:(Ie=0,Hl=rn=null,$0(t,t.pendingLanes)),u=t.pendingLanes,u===0&&(ul=null),Ei(l),n=n.stateNode,kt&&typeof kt.onCommitFiberRoot=="function")try{kt.onCommitFiberRoot(za,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=F.T,u=te.p,te.p=2,F.T=null;try{for(var s=t.onRecoverableError,r=0;r<a.length;r++){var m=a[r];s(m.value,{componentStack:m.stack})}}finally{F.T=n,te.p=u}}if(a=va,s=ba,ba=null,a!==null&&(va=null,s===null&&(s=[]),e!==null))for(m=0;m<a.length;m++)n=(0,a[m])(s),n!==void 0&&e.finished.finally(n);(xn&3)!==0&&Is(),Nn(t),u=t.pendingLanes,(l&261930)!==0&&(u&42)!==0?t===Qs?yu++:(yu=0,Qs=t):(yu=0,Qs=null),vu(0)}}function $0(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Fa(t)))}function Is(){return ya!==null&&(ya.skipTransition(),ya=null),dr(),mr(),hr(),pr()}function pr(){if(Ie!==5)return!1;var e=rn,t=cr;cr=0;var n=Ei(xn),l=F.T,a=te.p;try{te.p=32>n?32:n,F.T=null,n=rr,rr=null;var u=rn,s=xn;if(Ie=0,Hl=rn=null,xn=0,(ze&6)!==0)throw Error(o(331));var r=ze;if(ze|=4,C0(u.current),A0(u,u.current,s,n),ze=r,vu(0,!1),kt&&typeof kt.onPostCommitFiberRoot=="function")try{kt.onPostCommitFiberRoot(za,u)}catch{}return!0}finally{te.p=a,F.T=l,$0(e,t)}}function X0(e,t,n){t=Jt(n,t),t=Bc(e.stateNode,t,2),e=Fn(e,t,2),e!==null&&(Ha(e,2),Nn(e))}function qe(e,t,n){if(e.tag===3)X0(e,e,n);else for(;t!==null;){if(t.tag===3){X0(t,e,n);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(ul===null||!ul.has(l))){e=Jt(n,e),n=Vd(2),l=Fn(t,n,2),l!==null&&(Yd(n,l,t,e),Ha(l,2),Nn(l));break}}t=t.return}}function yr(e,t,n){var l=e.pingCache;if(l===null){l=e.pingCache=new oy;var a=new Set;l.set(t,a)}else a=l.get(t),a===void 0&&(a=new Set,l.set(t,a));a.has(n)||(sr=!0,a.add(n),e=by.bind(null,e,t,n),t.then(e,e))}function by(e,t,n){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Qe===e&&(je&n)===n&&((Pe===4||Pe===3&&(je&62914560)===je&&300>Rt()-Gs)&&(ze&2)===0?Sa(e,0):Ys|=n,pa===je&&(pa=0)),Nn(e)}function Q0(e,t){t===0&&(t=Oo()),e=xl(e,t),e!==null&&(Ha(e,t),Nn(e))}function gy(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Q0(e,n)}function Sy(e,t){var n=0;switch(e.tag){case 31:case 13:var l=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(o(314))}l!==null&&l.delete(t),Q0(e,n)}function xy(e,t){return gi(e,t)}var Na=null,Ea=null,vr=!1,Fs=!1,br=!1,il=0;function Nn(e){e!==Ea&&e.next===null&&(Ea===null?Na=Ea=e:Ea=Ea.next=e),Fs=!0,vr||(vr=!0,Ey())}function vu(e,t){if(!br&&Fs){br=!0;do for(var n=!1,l=Na;l!==null;){if(e!==0){var a=l.pendingLanes;if(a===0)var u=0;else{var s=l.suspendedLanes,r=l.pingedLanes;u=(1<<31-zt(42|e)+1)-1,u&=a&~(s&~r),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(n=!0,I0(l,u))}else u=je,u=Yu(l,l===Qe?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(u&3)===0||Da(l,u)||(n=!0,I0(l,u));l=l.next}while(n);br=!1}}function Ny(){Z0()}function Z0(){Fs=vr=!1;var e=0;il!==0&&ky()&&(e=il);for(var t=Rt(),n=null,l=Na;l!==null;){var a=l.next,u=J0(l,t);u===0?(l.next=null,n===null?Na=a:n.next=a,a===null&&(Ea=n)):(n=l,(e!==0||(u&3)!==0)&&(Fs=!0)),l=a}Ie!==0&&Ie!==5||vu(e),il!==0&&(il=0)}function J0(e,t){for(var n=e.suspendedLanes,l=e.pingedLanes,a=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var s=31-zt(u),r=1<<s,m=a[s];m===-1?((r&n)===0||(r&l)!==0)&&(a[s]=Lh(r,t)):m<=t&&(e.expiredLanes|=r),u&=~r}if(t=Qe,n=je,n=Yu(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,n===0||e===t&&(Ue===2||Ue===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Si(l),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Da(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(l!==null&&Si(l),Ei(n)){case 2:case 8:n=To;break;case 32:n=Uu;break;case 268435456:n=Mo;break;default:n=Uu}return l=K0.bind(null,e),n=gi(n,l),e.callbackPriority=t,e.callbackNode=n,t}return l!==null&&l!==null&&Si(l),e.callbackPriority=2,e.callbackNode=null,2}function K0(e,t){if(Ie!==0&&Ie!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Is()&&e.callbackNode!==n)return null;var l=je;return l=Yu(e,e===Qe?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(k0(e,l,t),J0(e,Rt()),e.callbackNode!=null&&e.callbackNode===n?K0.bind(null,e):null)}function I0(e,t){if(Is())return null;k0(e,t,!0)}function Ey(){Dy(function(){(ze&6)!==0?gi(Ao,Ny):Z0()})}function gr(){if(il===0){var e=Tl;e===0&&(e=qu,qu<<=1,(qu&261888)===0&&(qu=256)),il=e}return il}function F0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Zu(e)}function _y(e,t,n,l,a){if(t==="submit"&&n&&n.stateNode===a){var u=F0((a[Tt]||null).action),s=l.submitter;s&&(t=(t=s[Tt]||null)?F0(t.formAction):s.getAttribute("formAction"),t!==null&&(u=t,s=null));var r=new Fu("action","action",null,l,a);e.push({event:r,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(il!==0){var m=new FormData(a,s);Tc(n,{pending:!0,data:m,method:a.method,action:u},null,m)}}else typeof u=="function"&&(r.preventDefault(),m=new FormData(a,s),Tc(n,{pending:!0,data:m,method:a.method,action:u},u,m))},currentTarget:a}]})}}for(var Sr=0;Sr<Xi.length;Sr++){var xr=Xi[Sr],wy=xr.toLowerCase(),Ay=xr[0].toUpperCase()+xr.slice(1);an(wy,"on"+Ay)}an(Ef,"onAnimationEnd"),an(_f,"onAnimationIteration"),an(wf,"onAnimationStart"),an("dblclick","onDoubleClick"),an("focusin","onFocus"),an("focusout","onBlur"),an(zp,"onTransitionRun"),an(Dp,"onTransitionStart"),an(Hp,"onTransitionCancel"),an(Af,"onTransitionEnd"),Xl("onMouseEnter",["mouseout","mouseover"]),Xl("onMouseLeave",["mouseout","mouseover"]),Xl("onPointerEnter",["pointerout","pointerover"]),Xl("onPointerLeave",["pointerout","pointerover"]),bl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),bl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),bl("onBeforeInput",["compositionend","keypress","textInput","paste"]),bl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),bl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),bl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ty=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bu));function W0(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var l=e[n],a=l.event;l=l.listeners;e:{var u=void 0;if(t)for(var s=l.length-1;0<=s;s--){var r=l[s],m=r.instance,g=r.currentTarget;if(r=r.listener,m!==u&&a.isPropagationStopped())break e;u=r,a.currentTarget=g;try{u(a)}catch(N){es(N)}a.currentTarget=null,u=m}else for(s=0;s<l.length;s++){if(r=l[s],m=r.instance,g=r.currentTarget,r=r.listener,m!==u&&a.isPropagationStopped())break e;u=r,a.currentTarget=g;try{u(a)}catch(N){es(N)}a.currentTarget=null,u=m}}}}function Oe(e,t){var n=t[Do];n===void 0&&(n=t[Do]=new Set);var l=e+"__bubble";n.has(l)||(P0(t,e,2,!1),n.add(l))}function Nr(e,t,n){var l=0;t&&(l|=4),P0(n,e,l,t)}var Ws="_reactListening"+Math.random().toString(36).slice(2);function Er(e){if(!e[Ws]){e[Ws]=!0,qo.forEach(function(n){n!=="selectionchange"&&(Ty.has(n)||Nr(n,!1,e),Nr(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ws]||(t[Ws]=!0,Nr("selectionchange",!1,t))}}function P0(e,t,n,l){switch(Ym(t)){case 2:var a=gv;break;case 8:a=Sv;break;default:a=Gr}n=a.bind(null,t,n,e),a=void 0,!ji||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),l?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function _r(e,t,n,l,a){var u=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var s=l.tag;if(s===3||s===4){var r=l.stateNode.containerInfo;if(r===a)break;if(s===4)for(s=l.return;s!==null;){var m=s.tag;if((m===3||m===4)&&s.stateNode.containerInfo===a)return;s=s.return}for(;r!==null;){if(s=vl(r),s===null)return;if(m=s.tag,m===5||m===6||m===26||m===27){l=u=s;continue e}r=r.parentNode}}l=l.return}Wo(function(){var g=u,N=Ci(n),O=[];e:{var v=Tf.get(e);if(v!==void 0){var x=Fu,J=e;switch(e){case"keypress":if(Ku(n)===0)break e;case"keydown":case"keyup":x=fp;break;case"focusin":J="focus",x=zi;break;case"focusout":J="blur",x=zi;break;case"beforeblur":case"afterblur":x=zi;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=tf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=Ph;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=yp;break;case Ef:case _f:case wf:x=np;break;case Af:x=bp;break;case"scroll":case"scrollend":x=Fh;break;case"wheel":x=Sp;break;case"copy":case"cut":case"paste":x=ap;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=lf;break;case"submit":x=hp;break;case"toggle":case"beforetoggle":x=Np}var ee=(t&4)!==0,Ee=!ee&&(e==="scroll"||e==="scrollend"),b=ee?v!==null?v+"Capture":null:v;ee=[];for(var p=g,S;p!==null;){var C=p;if(S=C.stateNode,C=C.tag,C!==5&&C!==26&&C!==27||S===null||b===null||(C=La(p,b),C!=null&&ee.push(gu(p,C,S))),Ee)break;p=p.return}0<ee.length&&(v=new x(v,J,null,n,N),O.push({event:v,listeners:ee}))}}if((t&7)===0){e:{if(x=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",x&&n!==Mi&&(J=n.relatedTarget||n.fromElement)&&(vl(J)||J[Yl]))break e;(v||x)&&(J=N.window===N?N:(x=N.ownerDocument)?x.defaultView||x.parentWindow:window,v?(x=n.relatedTarget||n.toElement,v=g,x=x?vl(x):null,x!==null&&(Ee=E(x),ee=x.tag,x!==Ee||ee!==5&&ee!==27&&ee!==6)&&(x=null)):(v=null,x=g),v!==x&&(ee=tf,C="onMouseLeave",b="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(ee=lf,C="onPointerLeave",b="onPointerEnter",p="pointer"),Ee=v==null?J:qa(v),S=x==null?J:qa(x),J=new ee(C,p+"leave",v,n,N),J.target=Ee,J.relatedTarget=S,C=null,vl(N)===g&&(ee=new ee(b,p+"enter",x,n,N),ee.target=S,ee.relatedTarget=Ee,C=ee),Ee=C,ee=v&&x?Z(v,x,My):null,v!==null&&em(O,J,v,ee,!1),x!==null&&Ee!==null&&em(O,Ee,x,ee,!0)))}e:{if(v=g?qa(g):window,x=v.nodeName&&v.nodeName.toLowerCase(),x==="select"||x==="input"&&v.type==="file")var P=df;else if(of(v))if(mf)P=Bp;else{P=Op;var Be=Cp}else x=v.nodeName,!x||x.toLowerCase()!=="input"||v.type!=="checkbox"&&v.type!=="radio"?g&&Ti(g.elementType)&&(P=df):P=jp;if(P&&(P=P(e,g))){ff(O,P,n,N);break e}Be&&Be(e,v,g)}switch(Be=g?qa(g):window,e){case"focusin":(of(Be)||Be.contentEditable==="true")&&(Fl=Be,Yi=g,Ja=null);break;case"focusout":Ja=Yi=Fl=null;break;case"mousedown":Gi=!0;break;case"contextmenu":case"mouseup":case"dragend":Gi=!1,xf(O,n,N);break;case"selectionchange":if(kp)break;case"keydown":case"keyup":xf(O,n,N)}var se;if(Hi)e:{switch(e){case"compositionstart":var he="onCompositionStart";break e;case"compositionend":he="onCompositionEnd";break e;case"compositionupdate":he="onCompositionUpdate";break e}he=void 0}else Il?cf(e,n)&&(he="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(he="onCompositionStart");he&&(af&&n.locale!=="ko"&&(Il||he!=="onCompositionStart"?he==="onCompositionEnd"&&Il&&(se=Po()):(Yn=N,Bi="value"in Yn?Yn.value:Yn.textContent,Il=!0)),Be=Ps(g,he),0<Be.length&&(he=new nf(he,e,null,n,N),O.push({event:he,listeners:Be}),se?he.data=se:(se=rf(n),se!==null&&(he.data=se)))),(se=_p?wp(e,n):Ap(e,n))&&(he=Ps(g,"onBeforeInput"),0<he.length&&(Be=new nf("onBeforeInput","beforeinput",null,n,N),O.push({event:Be,listeners:he}),Be.data=se)),_y(O,e,g,n,N)}W0(O,t)})}function gu(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ps(e,t){for(var n=t+"Capture",l=[];e!==null;){var a=e,u=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||u===null||(a=La(e,n),a!=null&&l.unshift(gu(e,a,u)),a=La(e,t),a!=null&&l.push(gu(e,a,u))),e.tag===3)return l;e=e.return}return[]}function My(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function em(e,t,n,l,a){for(var u=t._reactName,s=[];n!==null&&n!==l;){var r=n,m=r.alternate,g=r.stateNode;if(r=r.tag,m!==null&&m===l)break;r!==5&&r!==26&&r!==27||g===null||(m=g,a?(g=La(n,u),g!=null&&s.unshift(gu(n,g,m))):a||(g=La(n,u),g!=null&&s.push(gu(n,g,m)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var Cy=/\r\n?/g,Oy=/\u0000|\uFFFD/g;function tm(e){return(typeof e=="string"?e:""+e).replace(Cy,`
`).replace(Oy,"")}function nm(e,t){return t=tm(t),tm(e)===t}function Le(e,t,n,l,a,u){switch(n){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||Zl(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&Zl(e,""+l);else return;break;case"className":Qu(e,"class",l);break;case"tabIndex":Qu(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Qu(e,n,l);break;case"style":Io(e,l,u);return;case"data":if(t!=="object"){Qu(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=Zu(l),e.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(n==="formAction"?(t!=="input"&&Le(e,t,"name",a.name,a,null),Le(e,t,"formEncType",a.formEncType,a,null),Le(e,t,"formMethod",a.formMethod,a,null),Le(e,t,"formTarget",a.formTarget,a,null)):(Le(e,t,"encType",a.encType,a,null),Le(e,t,"method",a.method,a,null),Le(e,t,"target",a.target,a,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=Zu(l),e.setAttribute(n,l);break;case"onClick":l!=null&&(e.onclick=dn);return;case"onScroll":l!=null&&Oe("scroll",e);return;case"onScrollEnd":l!=null&&Oe("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(o(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(o(60));u?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}n=Zu(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":l===!0?e.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(n,l):e.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(n):e.setAttribute(n,l);break;case"popover":Oe("beforetoggle",e),Oe("toggle",e),Xu(e,"popover",l);break;case"xlinkActuate":An(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":An(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":An(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":An(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":An(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":An(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":An(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":An(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":An(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Xu(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Kh.get(n)||n,Xu(e,n,l);else return}ke=!0}function wr(e,t,n,l,a,u){switch(n){case"style":Io(e,l,u);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(o(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(o(60));u?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof l=="string")Zl(e,l);else if(typeof l=="number"||typeof l=="bigint")Zl(e,""+l);else return;break;case"onScroll":l!=null&&Oe("scroll",e);return;case"onScrollEnd":l!=null&&Oe("scrollend",e);return;case"onClick":l!=null&&(e.onclick=dn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Lo.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),u=n.slice(2,a?n.length-7:void 0),t=e[Tt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(u,t,a),typeof l=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(u,l,a);break e}ke=!0,n in e?e[n]=l:l===!0?e.setAttribute(n,""):Xu(e,n,l)}return}ke=!0}function bt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Oe("error",e),Oe("load",e);var l=!1,a=!1,u;for(u in n)if(n.hasOwnProperty(u)){var s=n[u];if(s!=null)switch(u){case"src":l=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:Le(e,t,u,s,n,null)}}a&&Le(e,t,"srcSet",n.srcSet,n,null),l&&Le(e,t,"src",n.src,n,null);return;case"input":Oe("invalid",e);var r=u=s=a=null,m=null,g=null;for(l in n)if(n.hasOwnProperty(l)){var N=n[l];if(N!=null)switch(l){case"name":a=N;break;case"type":s=N;break;case"checked":m=N;break;case"defaultChecked":g=N;break;case"value":u=N;break;case"defaultValue":r=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(o(137,t));break;default:Le(e,t,l,N,n,null)}}Qo(e,u,r,m,g,s,a,!1);return;case"select":Oe("invalid",e),l=s=u=null;for(a in n)if(n.hasOwnProperty(a)&&(r=n[a],r!=null))switch(a){case"value":u=r;break;case"defaultValue":s=r;break;case"multiple":l=r;default:Le(e,t,a,r,n,null)}t=u,n=s,e.multiple=!!l,t!=null?Ql(e,!!l,t,!1):n!=null&&Ql(e,!!l,n,!0);return;case"textarea":Oe("invalid",e),u=a=l=null;for(s in n)if(n.hasOwnProperty(s)&&(r=n[s],r!=null))switch(s){case"value":l=r;break;case"defaultValue":a=r;break;case"children":u=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(o(91));break;default:Le(e,t,s,r,n,null)}Jo(e,l,a,u);return;case"option":for(m in n)if(n.hasOwnProperty(m)&&(l=n[m],l!=null))switch(m){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Le(e,t,m,l,n,null)}return;case"dialog":Oe("beforetoggle",e),Oe("toggle",e),Oe("cancel",e),Oe("close",e);break;case"iframe":case"object":Oe("load",e);break;case"video":case"audio":for(l=0;l<bu.length;l++)Oe(bu[l],e);break;case"image":Oe("error",e),Oe("load",e);break;case"details":Oe("toggle",e);break;case"embed":case"source":case"link":Oe("error",e),Oe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in n)if(n.hasOwnProperty(g)&&(l=n[g],l!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:Le(e,t,g,l,n,null)}return;default:if(Ti(t)){for(N in n)n.hasOwnProperty(N)&&(l=n[N],l!==void 0&&wr(e,t,N,l,n,void 0));return}}for(r in n)n.hasOwnProperty(r)&&(l=n[r],l!=null&&Le(e,t,r,l,n,null))}var jy={};function By(e,t,n,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,u=null,s=null,r=null,m=null,g=null,N=null;for(x in n){var O=n[x];if(n.hasOwnProperty(x)&&O!=null)switch(x){case"checked":break;case"value":break;case"defaultValue":m=O;default:l.hasOwnProperty(x)||Le(e,t,x,null,l,O)}}for(var v in l){var x=l[v];if(O=n[v],l.hasOwnProperty(v)&&(x!=null||O!=null))switch(v){case"type":x!==O&&(ke=!0),u=x;break;case"name":x!==O&&(ke=!0),a=x;break;case"checked":x!==O&&(ke=!0),g=x;break;case"defaultChecked":x!==O&&(ke=!0),N=x;break;case"value":x!==O&&(ke=!0),s=x;break;case"defaultValue":x!==O&&(ke=!0),r=x;break;case"children":case"dangerouslySetInnerHTML":if(x!=null)throw Error(o(137,t));break;default:x!==O&&Le(e,t,v,x,l,O)}}wi(e,s,r,m,g,N,u,a);return;case"select":x=s=r=v=null;for(u in n)if(m=n[u],n.hasOwnProperty(u)&&m!=null)switch(u){case"value":break;case"multiple":x=m;default:l.hasOwnProperty(u)||Le(e,t,u,null,l,m)}for(a in l)if(u=l[a],m=n[a],l.hasOwnProperty(a)&&(u!=null||m!=null))switch(a){case"value":u!==m&&(ke=!0),v=u;break;case"defaultValue":u!==m&&(ke=!0),r=u;break;case"multiple":u!==m&&(ke=!0),s=u;default:u!==m&&Le(e,t,a,u,l,m)}t=r,n=s,l=x,v!=null?Ql(e,!!n,v,!1):!!l!=!!n&&(t!=null?Ql(e,!!n,t,!0):Ql(e,!!n,n?[]:"",!1));return;case"textarea":x=v=null;for(r in n)if(a=n[r],n.hasOwnProperty(r)&&a!=null&&!l.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:Le(e,t,r,null,l,a)}for(s in l)if(a=l[s],u=n[s],l.hasOwnProperty(s)&&(a!=null||u!=null))switch(s){case"value":a!==u&&(ke=!0),v=a;break;case"defaultValue":a!==u&&(ke=!0),x=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(o(91));break;default:a!==u&&Le(e,t,s,a,l,u)}Zo(e,v,x);return;case"option":for(var J in n)if(v=n[J],n.hasOwnProperty(J)&&v!=null&&!l.hasOwnProperty(J))switch(J){case"selected":e.selected=!1;break;default:Le(e,t,J,null,l,v)}for(m in l)if(v=l[m],x=n[m],l.hasOwnProperty(m)&&v!==x&&(v!=null||x!=null))switch(m){case"selected":v!==x&&(ke=!0),e.selected=v&&typeof v!="function"&&typeof v!="symbol";break;default:Le(e,t,m,v,l,x)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ee in n)v=n[ee],n.hasOwnProperty(ee)&&v!=null&&!l.hasOwnProperty(ee)&&Le(e,t,ee,null,l,v);for(g in l)if(v=l[g],x=n[g],l.hasOwnProperty(g)&&v!==x&&(v!=null||x!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(o(137,t));break;default:Le(e,t,g,v,l,x)}return;default:if(Ti(t)){for(var Ee in n)v=n[Ee],n.hasOwnProperty(Ee)&&v!==void 0&&!l.hasOwnProperty(Ee)&&wr(e,t,Ee,void 0,l,v);for(N in l)v=l[N],x=n[N],!l.hasOwnProperty(N)||v===x||v===void 0&&x===void 0||wr(e,t,N,v,l,x);return}}for(var b in n)v=n[b],n.hasOwnProperty(b)&&v!=null&&!l.hasOwnProperty(b)&&Le(e,t,b,null,l,v);for(O in l)v=l[O],x=n[O],!l.hasOwnProperty(O)||v===x||v==null&&x==null||Le(e,t,O,v,l,x)}function lm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ry(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var a=n[l],u=a.transferSize,s=a.initiatorType,r=a.duration;if(u&&r&&lm(s)){for(s=0,r=a.responseEnd,l+=1;l<n.length;l++){var m=n[l],g=m.startTime;if(g>r)break;var N=m.transferSize,O=m.initiatorType;N&&lm(O)&&(m=m.responseEnd,s+=N*(m<r?1:(r-g)/(m-g)))}if(--l,t+=8*(u+s)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Ar=null,Tr=null;function Su(e){return e.nodeType===9?e:e.ownerDocument}function am(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function um(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function sm(e,t,n,l){return n=Su(n).createElement(e),n[mt]=l,n[Tt]=t,bt(n,e,t),rt(n),n}function Mr(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Cr=null;function ky(){var e=window.event;return e&&e.type==="popstate"?e===Cr?!1:(Cr=e,!0):(Cr=null,!1)}var Or=typeof setTimeout=="function"?setTimeout:void 0,zy=typeof clearTimeout=="function"?clearTimeout:void 0,im=typeof Promise=="function"?Promise:void 0,cm=typeof requestAnimationFrame=="function"?requestAnimationFrame:Or,Dy=typeof queueMicrotask=="function"?queueMicrotask:typeof im<"u"?function(e){return im.resolve(null).then(e).catch(Hy)}:Or;function Hy(e){setTimeout(function(){throw e})}function cl(e){return e==="head"}function rm(e,t){var n=t,l=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(l===0){e.removeChild(a),Oa(t);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")Ur(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Ur(n);for(var u=n.firstChild;u;){var s=u.nextSibling,r=u.nodeName;u[Ua]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&u.rel.toLowerCase()==="stylesheet"||n.removeChild(u),u=s}}else n==="body"&&Ur(e.ownerDocument.body);n=a}while(n);Oa(t)}function om(e,t){var n=e;e=0;do{var l=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=l}while(n)}function fm(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var a=l=0;a<t.length;a++){var u=t[a];0<u.width&&0<u.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function dm(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Uy(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function jr(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Uy(t,n,e)}function qy(e){return e.documentElement.clientHeight}function Ly(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Vy(e,t,n,l,a,u,s,r,m){var g=t.nodeType===9?t:t.ownerDocument;try{var N=g.startViewTransition({update:function(){var v=g.defaultView,x=v.navigation&&v.navigation.transition,J=g.fonts.status;l();var ee=[];if(J==="loaded"&&(qy(g),g.fonts.status==="loading"&&ee.push(g.fonts.ready)),J=ee.length,e!==null)for(var Ee=e.suspenseyImages,b=0,p=0;p<Ee.length;p++){var S=Ee[p];if(!S.complete){var C=S.getBoundingClientRect();if(0<C.bottom&&0<C.right&&C.top<v.innerHeight&&C.left<v.innerWidth){if(b+=Rm(S),b>ni){ee.length=J;break}S=new Promise(Ly.bind(S)),ee.push(S)}}}if(0<ee.length)return v=Promise.race([Promise.all(ee),new Promise(function(P){return setTimeout(P,500)})]).then(a,a),(x?Promise.allSettled([x.finished,v]):v).then(u,u);if(a(),x)return x.finished.then(u,u);u()},types:n});g.__reactViewTransition=N;var O=[];return N.ready.then(function(){for(var v=g.documentElement.getAnimations({subtree:!0}),x=0;x<v.length;x++){var J=v[x],ee=J.effect,Ee=ee.pseudoElement;if(Ee!=null&&Ee.startsWith("::view-transition")){O.push(J),J=ee.getKeyframes();for(var b=Ee=void 0,p=!0,S=0;S<J.length;S++){var C=J[S],P=C.width;if(Ee===void 0)Ee=P;else if(Ee!==P){p=!1;break}if(P=C.height,b===void 0)b=P;else if(b!==P){p=!1;break}delete C.width,delete C.height,C.transform==="none"&&delete C.transform}p&&Ee!==void 0&&b!==void 0&&(ee.setKeyframes(J),p=getComputedStyle(ee.target,ee.pseudoElement),p.width!==Ee||p.height!==b)&&(p=J[0],p.width=Ee,p.height=b,p=J[J.length-1],p.width=Ee,p.height=b,ee.setKeyframes(J))}}s()},function(v){g.__reactViewTransition===N&&(g.__reactViewTransition=null);try{if(typeof v=="object"&&v!==null)switch(v.name){case"InvalidStateError":(v.message==="View transition was skipped because document visibility state is hidden."||v.message==="Skipping view transition because document visibility state has become hidden."||v.message==="Skipping view transition because viewport size changed."||v.message==="Transition was aborted because of invalid state")&&(v=null)}v!==null&&m(v)}finally{l(),a(),s()}}),N.finished.finally(function(){for(var v=0;v<O.length;v++)O[v].cancel();g.__reactViewTransition===N&&(g.__reactViewTransition=null),r()}),N}catch{return l(),a(),s(),null}}function Ul(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Ul.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:B({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Ul.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),l=[],a=0;a<n.length;a++){var u=n[a].effect;u!==null&&u.target===e&&u.pseudoElement===t&&l.push(n[a])}return l},Ul.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function mm(e){return{name:e,group:new Ul("group",e),imagePair:new Ul("image-pair",e),old:new Ul("old",e),new:new Ul("new",e)}}function Gt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Gt.prototype.addEventListener=function(e,t,n){var l=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(l=n.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(pm(u,e,t,n)===-1){var s=this,r=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(r=function(m){s.removeEventListener(e,t,n),typeof t=="function"?t.call(this,m):t.handleEvent(m)}),l!==null&&(a=s.removeEventListener.bind(s,e,t,n),l.addEventListener("abort",a,{once:!0}),a=l.removeEventListener.bind(l,"abort",a)),l=_a(n),u.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:r,cleanup:a}),y(this._fragmentFiber.child,!1,Yy,e,r,l)}this._eventListeners=u}};function Yy(e,t,n,l){return ce(e).addEventListener(t,n,l),!1}Gt.prototype.removeEventListener=function(e,t,n){var l=this._eventListeners;if(l!==null&&(t=pm(l,e,t,n),t!==-1)){var a=l[t];n=a.attachedListener;var u=a.cleanup;a=_a(a.optionsOrUseCapture),y(this._fragmentFiber.child,!1,Gy,e,n,a),l.splice(t,1),u!==null&&u()}};function Gy(e,t,n,l){return ce(e).removeEventListener(t,n,l),!1}function _a(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function hm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function pm(e,t,n,l){if(e.length===0)return-1;l=hm(l);for(var a=0;a<e.length;a++){var u=e[a];if(u.type===t&&u.listener===n&&hm(u.optionsOrUseCapture)===l)return a}return-1}Gt.prototype.dispatchEvent=function(e){var t=V(this._fragmentFiber);if(t===null)return!0;t=ce(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var u=n[a];l.addEventListener(u.type,u.attachedListener,_a(u.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),n)for(a=0;a<n.length;a++)u=n[a],l.removeEventListener(u.type,u.attachedListener,_a(u.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},Gt.prototype.focus=function(e){y(this._fragmentFiber.child,!0,ym,e,void 0,void 0)};function ym(e,t){return e.tag===6?!1:(e=ce(e),tv(e,t))}Gt.prototype.focusLast=function(e){var t=[];y(this._fragmentFiber.child,!0,Br,t,void 0,void 0);for(var n=t.length-1;0<=n&&!ym(t[n],e);n--);};function Br(e,t){return t.push(e),!1}Gt.prototype.blur=function(){var e=V(this._fragmentFiber);e!==null&&(e=ce(e),e=Su(e).activeElement,e!==null&&y(this._fragmentFiber.child,!1,$y,e,void 0,void 0))};function $y(e,t){return e.tag===6?!1:(e=ce(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Gt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),y(this._fragmentFiber.child,!1,Xy,e,void 0,void 0)};function Xy(e,t){return e.tag===6||(e=ce(e),t.observe(e)),!1}Gt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),y(this._fragmentFiber.child,!1,Qy,e,void 0,void 0);for(var n=t=0;n<on.length;n++){var l=on[n];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):on[t++]=l}on.length=t}};function Qy(e,t){return e.tag===6||(e=ce(e),t.unobserve(e)),!1}var on=[],Rr=!1;function Zy(e,t,n){on.push({fragmentInstance:e,observer:t,instance:n}),Rr||(Rr=!0,nv(function(){Rr=!1;var l=on;on=[];for(var a=0;a<l.length;a++){var u=l[a];u.observer.unobserve(u.instance)}}))}Gt.prototype.getClientRects=function(){var e=[];return y(this._fragmentFiber.child,!1,Jy,e,void 0,void 0),e};function Jy(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=ce(e),t.push.apply(t,e.getClientRects());return!1}Gt.prototype.getRootNode=function(e){var t=V(this._fragmentFiber);return t===null?this:ce(t).getRootNode(e)},Gt.prototype.compareDocumentPosition=function(e){var t=V(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];y(this._fragmentFiber.child,!1,Br,n,void 0,void 0);var l=ce(t);if(n.length===0){if(n=l,re(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=l=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=ue(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=ce(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=ce(n[0]),a=ce(n[n.length-1]);var u=re(this._fragmentFiber)?t.parentElement:l;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=u.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=t.compareDocumentPosition(e),r=a.compareDocumentPosition(e),m=s&Node.DOCUMENT_POSITION_CONTAINED_BY||r&Node.DOCUMENT_POSITION_CONTAINED_BY;return r=l&&u&&s&Node.DOCUMENT_POSITION_FOLLOWING&&r&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||u&&a===e||m||r?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!u&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ky(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ky(e,t,n,l,a){var u=vl(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===t||u.alternate===t)){n=!0;break e}u=u.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=a.ownerDocument,a===u||a===u.documentElement||a===u.body;e:{for(u=t,t=V(t);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==t&&u.alternate!==t)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!u)&&!(t=u===n)&&(t=Z(n,u,q),t===null?t=!1:(y(t,!0,H,u,n),u=Se,Se=null,t=u!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!u)&&!(t=u===l)&&(t=Z(l,u,q),t===null?t=!1:(y(t,!0,Q,u,l),u=Se,pe=Se=null,t=u!==null)),t):!1}function vm(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Gt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(o(566));var t=[];y(this._fragmentFiber.child,!1,Br,t,void 0,void 0);var n=e!==!1;if(t.length===0){var l=ue(this._fragmentFiber);if(l=n?l[1]||l[0]||V(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=ce(l),vm(e,n);return}if(l=ce(l),l.nodeType!==9){if(l.nodeType===11){n="host"in l?l.host:null,n!==null&&n.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=n?t.length-1:0;l!==(n?-1:t.length);){var a=t[l];a.tag===6?(a=ce(a),vm(a,n)):ce(a).scrollIntoView(e),l+=n?-1:1}};function Iy(e,t){return e=ce(e),bm(e,t),!1}function bm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function gm(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.addEventListener(a.type,a.attachedListener,_a(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(u){for(var s=0,r=0;r<on.length;r++){var m=on[r];(m.fragmentInstance!==t||m.observer!==u||m.instance!==e)&&(on[s++]=m)}on.length=s,u.observe(e)}),bm(e,t))}function Fy(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.removeEventListener(a.type,a.attachedListener,_a(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(u){typeof u.rootMargin=="string"?Zy(t,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function kr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":kr(n),$u(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Wy(e,t,n,l){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Ua])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var u=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=Pt(e.nextSibling),e===null)break}return null}function Py(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Pt(e.nextSibling),e===null))return null;return e}function Sm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Pt(e.nextSibling),e===null))return null;return e}function zr(e){return e.data==="$?"||e.data==="$~"}function Dr(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ev(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var l=function(){t(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Pt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Hr=null;function xm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Pt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Nm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function tv(e,t){function n(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return l}function nv(e){cm(function(){cm(function(t){return e(t)})})}function Em(e,t,n){switch(t=Su(n),e){case"html":if(e=t.documentElement,!e)throw Error(o(452));return e;case"head":if(e=t.head,!e)throw Error(o(453));return e;case"body":if(e=t.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function _m(e,t,n){for(var l in n){var a=n[l];n.hasOwnProperty(l)&&a!=null&&Le(e,t,l,null,jy,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===dn&&(e.onclick=null),$u(e)}function Ur(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);$u(e)}var en=new Map,wm=new Set;function xu(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var qn=te.d;te.d={f:lv,r:av,D:uv,C:sv,L:iv,m:cv,X:ov,S:rv,M:fv};function lv(){var e=qn.f(),t=Zs();return e||t}function av(e){var t=Gl(e);t!==null&&t.tag===5&&t.type==="form"?Td(t):qn.r(e)}var wa=typeof document>"u"?null:document;function Am(e,t,n){var l=wa;if(l&&typeof t=="string"&&t){var a=Qt(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),wm.has(a)||(wm.add(a),e={rel:e,crossOrigin:n,href:t},l.querySelector(a)===null&&(t=l.createElement("link"),bt(t,"link",e),rt(t),l.head.appendChild(t)))}}function uv(e){qn.D(e),Am("dns-prefetch",e,null)}function sv(e,t){qn.C(e,t),Am("preconnect",e,t)}function iv(e,t,n){qn.L(e,t,n);var l=wa;if(l&&e&&t){var a='link[rel="preload"][as="'+Qt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Qt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Qt(n.imageSizes)+'"]')):a+='[href="'+Qt(e)+'"]';var u=a;switch(t){case"style":u=Aa(e);break;case"script":u=Ta(e)}if(!(en.has(u)||(e=B({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),en.set(u,e),l.querySelector(a)!==null||t==="style"&&l.querySelector(Nu(u))||t==="script"&&l.querySelector(Eu(u))))){var s=l.createElement("link");bt(s,"link",e),t==="style"&&(s[Gu]=!0,s.onload=s.onerror=function(){Uo(s)}),rt(s),l.head.appendChild(s)}}}function cv(e,t){qn.m(e,t);var n=wa;if(n&&e){var l=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+Qt(l)+'"][href="'+Qt(e)+'"]',u=a;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ta(e)}if(!en.has(u)&&(e=B({rel:"modulepreload",href:e},t),en.set(u,e),n.querySelector(a)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Eu(u)))return}l=n.createElement("link"),bt(l,"link",e),rt(l),n.head.appendChild(l)}}}function rv(e,t,n){qn.S(e,t,n);var l=wa;if(l&&e){var a=$l(l).hoistableStyles,u=Aa(e);t=t||"default";var s=a.get(u);if(!s){var r={loading:0,preload:null};if(s=l.querySelector(Nu(u)))r.loading=5;else{e=B({rel:"stylesheet",href:e,"data-precedence":t},n),(n=en.get(u))&&qr(e,n);var m=s=l.createElement("link");rt(m),bt(m,"link",e),m._p=new Promise(function(g,N){m.onload=g,m.onerror=N}),m.addEventListener("load",function(){r.loading|=1}),m.addEventListener("error",function(){r.loading|=2}),r.loading|=4,ei(s,t,l)}s={type:"stylesheet",instance:s,count:1,state:r},a.set(u,s)}}}function ov(e,t){qn.X(e,t);var n=wa;if(n&&e){var l=$l(n).hoistableScripts,a=Ta(e),u=l.get(a);u||(u=n.querySelector(Eu(a)),u||(e=B({src:e,async:!0},t),(t=en.get(a))&&Lr(e,t),u=n.createElement("script"),rt(u),bt(u,"link",e),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(a,u))}}function fv(e,t){qn.M(e,t);var n=wa;if(n&&e){var l=$l(n).hoistableScripts,a=Ta(e),u=l.get(a);u||(u=n.querySelector(Eu(a)),u||(e=B({src:e,async:!0,type:"module"},t),(t=en.get(a))&&Lr(e,t),u=n.createElement("script"),rt(u),bt(u,"link",e),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(a,u))}}function Tm(e,t,n,l){var a=(a=et.current)?xu(a):null;if(!a)throw Error(o(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Aa(n.href),t=$l(a).hoistableStyles,l=t.get(n),l||(l={type:"style",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Aa(n.href);var u=$l(a).hoistableStyles,s=u.get(e);if(s||(a=a.ownerDocument||a,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,s),(u=a.querySelector(Nu(e)))?u._p||(s.instance=u,s.state.loading=5):(u=en.get(e),u||(u={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},en.set(e,u)),dv(a,e,u,s.state))),t&&l===null)throw Error(o(528,""));return s}if(t&&l!==null)throw Error(o(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ta(n),t=$l(a).hoistableScripts,l=t.get(n),l||(l={type:"script",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,e))}}function Aa(e){return'href="'+Qt(e)+'"'}function Nu(e){return'link[rel="stylesheet"]['+e+"]"}function Mm(e){return B({},e,{"data-precedence":e.precedence,precedence:null})}function dv(e,t,n,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Gu]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[Gu]=!0,t.onload=t.onerror=Uo.bind(null,t),bt(t,"link",n),rt(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function Ta(e){return'[src="'+Qt(e)+'"]'}function Eu(e){return"script[async]"+e}function Cm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Qt(n.href)+'"]');if(l)return t.instance=l,rt(l),l;var a=B({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),rt(l),bt(l,"style",a),ei(l,n.precedence,e),t.instance=l;case"stylesheet":a=Aa(n.href);var u=e.querySelector(Nu(a));if(u)return t.state.loading|=4,t.instance=u,rt(u),u;l=Mm(n),(a=en.get(a))&&qr(l,a),u=(e.ownerDocument||e).createElement("link"),rt(u);var s=u;return s._p=new Promise(function(r,m){s.onload=r,s.onerror=m}),bt(u,"link",l),t.state.loading|=4,ei(u,n.precedence,e),t.instance=u;case"script":return u=Ta(n.src),(a=e.querySelector(Eu(u)))?(t.instance=a,rt(a),a):(l=n,(a=en.get(u))&&(l=B({},n),Lr(l,a)),e=e.ownerDocument||e,a=e.createElement("script"),rt(a),bt(a,"link",l),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(o(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,ei(l,n.precedence,e));return t.instance}function ei(e,t,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=l.length?l[l.length-1]:null,u=a,s=0;s<l.length;s++){var r=l[s];if(r.dataset.precedence===t)u=r;else if(u!==a)break}u?u.parentNode.insertBefore(e,u.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function qr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Lr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ti=null;function Om(e,t,n){if(ti===null){var l=new Map,a=ti=new Map;a.set(n,l)}else a=ti,l=a.get(n),l||(l=new Map,a.set(n,l));if(l.has(e))return l;for(l.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var u=n[a];if(!(u[Ua]||u[mt]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var s=u.getAttribute(t)||"";s=e+s;var r=l.get(s);r?r.push(u):l.set(s,[u])}}return l}function Vr(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function mv(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function jm(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Bm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Rm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function km(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Rm(t),e.suspenseyImages.push(t)),e=yv.bind(e),t.decode().then(e,e))}function hv(e,t,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=Aa(l.href),u=t.querySelector(Nu(a));if(u){t=u._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=_u.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=u,rt(u);return}u=t.ownerDocument||t,l=Mm(l),(a=en.get(a))&&qr(l,a),u=u.createElement("link"),rt(u);var s=u;s._p=new Promise(function(r,m){s.onload=r,s.onerror=m}),bt(u,"link",l),n.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=_u.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var ni=0;function pv(e,t){return e.stylesheets&&e.count===0&&ai(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var l=setTimeout(function(){if(e.stylesheets&&ai(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+t);0<e.imgBytes&&ni===0&&(ni=62500*Ry());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ai(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>ni?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(a)}}:null}function zm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ai(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function _u(){this.count--,zm(this)}function yv(){this.imgCount--,zm(this)}var li=null;function ai(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,li=new Map,t.forEach(vv,e),li=null,_u.call(e))}function vv(e,t){if(!(t.state.loading&4)){var n=li.get(e);if(n)var l=n.get(null);else{n=new Map,li.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<a.length;u++){var s=a[u];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(n.set(s.dataset.precedence,s),l=s)}l&&n.set(null,l)}a=t.instance,s=a.getAttribute("data-precedence"),u=n.get(s)||l,u===l&&n.set(null,a),n.set(s,a),this.count++,l=_u.bind(this),a.addEventListener("load",l),a.addEventListener("error",l),u?u.parentNode.insertBefore(a,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var Ma={$$typeof:K,Provider:null,Consumer:null,_currentValue:Ye,_currentValue2:Ye,_threadCount:0};function bv(e,t,n,l,a,u,s,r,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xi(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xi(0),this.hiddenUpdates=xi(null),this.identifierPrefix=l,this.onUncaughtError=a,this.onCaughtError=u,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function Dm(e,t,n,l,a,u,s,r,m,g,N,O){return e=new bv(e,t,n,s,m,g,N,O,r),t=1,u===!0&&(t|=24),u=Mt(3,null,null,t),e.current=u,u.stateNode=e,t=nc(),t.refCount++,e.pooledCache=t,t.refCount++,u.memoizedState={element:l,isDehydrated:n,cache:t},sc(u),e}function Hm(e){return e?(e=ea,e):ea}function Um(e,t,n,l,a,u){a=Hm(a),l.context===null?l.context=a:l.pendingContext=a,l=In(t),l.payload={element:n},u=u===void 0?null:u,u!==null&&(l.callback=u),n=Fn(e,l,t),n!==null&&(Bt(n,e,t),tu(n,e,t))}function qm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Yr(e,t){qm(e,t),(e=e.alternate)&&qm(e,t)}function Lm(e){if(e.tag===13||e.tag===31){var t=xl(e,67108864);t!==null&&Bt(t,e,67108864),Yr(e,67108864)}}function Vm(e){if(e.tag===13||e.tag===31){var t=Yt();t=Ni(t);var n=xl(e,t);n!==null&&Bt(n,e,t),Yr(e,t)}}var Ca=!0;function gv(e,t,n,l){var a=F.T;F.T=null;var u=te.p;try{te.p=2,Gr(e,t,n,l)}finally{te.p=u,F.T=a}}function Sv(e,t,n,l){var a=F.T;F.T=null;var u=te.p;try{te.p=8,Gr(e,t,n,l)}finally{te.p=u,F.T=a}}function Gr(e,t,n,l){if(Ca){var a=$r(l);if(a===null)_r(e,t,l,ui,n),Gm(e,l);else if(Nv(a,e,t,n,l))l.stopPropagation();else if(Gm(e,l),t&4&&-1<xv.indexOf(e)){for(;a!==null;){var u=Gl(a);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var s=yl(u.pendingLanes);if(s!==0){var r=u;for(r.pendingLanes|=2,r.entangledLanes|=2;s;){var m=1<<31-zt(s);r.entanglements[1]|=m,s&=~m}Nn(u),(ze&6)===0&&($s=Rt()+500,vu(0))}}break;case 31:case 13:r=xl(u,2),r!==null&&Bt(r,u,2),Zs(),Yr(u,2)}if(u=$r(l),u===null&&_r(e,t,l,ui,n),u===a)break;a=u}a!==null&&l.stopPropagation()}else _r(e,t,l,null,n)}}function $r(e){return e=Ci(e),Xr(e)}var ui=null;function Xr(e){if(ui=null,e=vl(e),e!==null){var t=E(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=R(t),e!==null)return e;e=null}else if(n===31){if(e=X(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return ui=e,null}function Ym(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Rh()){case Ao:return 2;case To:return 8;case Uu:case kh:return 32;case Mo:return 268435456;default:return 32}default:return 32}}var Qr=!1,rl=null,ol=null,fl=null,wu=new Map,Au=new Map,dl=[],xv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Gm(e,t){switch(e){case"focusin":case"focusout":rl=null;break;case"dragenter":case"dragleave":ol=null;break;case"mouseover":case"mouseout":fl=null;break;case"pointerover":case"pointerout":wu.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Au.delete(t.pointerId)}}function Tu(e,t,n,l,a,u){return e===null||e.nativeEvent!==u?(e={blockedOn:t,domEventName:n,eventSystemFlags:l,nativeEvent:u,targetContainers:[a]},t!==null&&(t=Gl(t),t!==null&&Lm(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function Nv(e,t,n,l,a){switch(t){case"focusin":return rl=Tu(rl,e,t,n,l,a),!0;case"dragenter":return ol=Tu(ol,e,t,n,l,a),!0;case"mouseover":return fl=Tu(fl,e,t,n,l,a),!0;case"pointerover":var u=a.pointerId;return wu.set(u,Tu(wu.get(u)||null,e,t,n,l,a)),!0;case"gotpointercapture":return u=a.pointerId,Au.set(u,Tu(Au.get(u)||null,e,t,n,l,a)),!0}return!1}function $m(e){var t=vl(e.target);if(t!==null){var n=E(t);if(n!==null){if(t=n.tag,t===13){if(t=R(n),t!==null){e.blockedOn=t,zo(e.priority,function(){Vm(n)});return}}else if(t===31){if(t=X(n),t!==null){e.blockedOn=t,zo(e.priority,function(){Vm(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function si(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=$r(e.nativeEvent);if(n===null){n=e.nativeEvent;var l=new n.constructor(n.type,n);Mi=l,n.target.dispatchEvent(l),Mi=null}else return t=Gl(n),t!==null&&Lm(t),e.blockedOn=n,!1;t.shift()}return!0}function Xm(e,t,n){si(e)&&n.delete(t)}function Ev(){Qr=!1,rl!==null&&si(rl)&&(rl=null),ol!==null&&si(ol)&&(ol=null),fl!==null&&si(fl)&&(fl=null),wu.forEach(Xm),Au.forEach(Xm)}function ii(e,t){e.blockedOn===t&&(e.blockedOn=null,Qr||(Qr=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,Ev)))}var ci=null;function Qm(e){ci!==e&&(ci=e,i.unstable_scheduleCallback(i.unstable_NormalPriority,function(){ci===e&&(ci=null);for(var t=0;t<e.length;t+=3){var n=e[t],l=e[t+1],a=e[t+2];if(typeof l!="function"){if(Xr(l||n)===null)continue;break}var u=Gl(n);u!==null&&(e.splice(t,3),t-=3,Tc(u,{pending:!0,data:a,method:n.method,action:l},l,a))}}))}function Oa(e){function t(m){return ii(m,e)}rl!==null&&ii(rl,e),ol!==null&&ii(ol,e),fl!==null&&ii(fl,e),wu.forEach(t),Au.forEach(t);for(var n=0;n<dl.length;n++){var l=dl[n];l.blockedOn===e&&(l.blockedOn=null)}for(;0<dl.length&&(n=dl[0],n.blockedOn===null);)$m(n),n.blockedOn===null&&dl.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var a=n[l],u=n[l+1],s=a[Tt]||null;if(typeof u=="function")s||Qm(n);else if(s){var r=null;if(u&&u.hasAttribute("formAction")){if(a=u,s=u[Tt]||null)r=s.formAction;else if(Xr(a)!==null)continue}else r=s.action;typeof r=="function"?n[l+1]=r:(n.splice(l,3),l-=3),Qm(n)}}}function Zm(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(s){return a=s})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Zr(e){this._internalRoot=e}ri.prototype.render=Zr.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(o(409));var n=t.current,l=Yt();Um(n,l,e,t,null,null)},ri.prototype.unmount=Zr.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Um(e.current,2,null,e,null,null),Zs(),t[Yl]=null}};function ri(e){this._internalRoot=e}ri.prototype.unstable_scheduleHydration=function(e){if(e){var t=ko();e={blockedOn:null,target:e,priority:t};for(var n=0;n<dl.length&&t!==0&&t<dl[n].priority;n++);dl.splice(n,0,e),n===0&&$m(e)}};var Jm=d.version;if(Jm!=="19.3.1")throw Error(o(527,Jm,"19.3.1"));te.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(o(188)):(e=Object.keys(e).join(","),Error(o(268,e)));return e=$(t),e=e!==null?L(e):null,e=e===null?null:e.stateNode,e};var _v={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:F,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var oi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!oi.isDisabled&&oi.supportsFiber)try{za=oi.inject(_v),kt=oi}catch{}}return Cu.createRoot=function(e,t){if(!_(e))throw Error(o(299));var n=!1,l="",a=Hd,u=Ud,s=qd;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=Dm(e,1,!1,null,null,n,l,null,a,u,s,Zm),e[Yl]=t.current,Er(e),new Zr(t)},Cu.hydrateRoot=function(e,t,n){if(!_(e))throw Error(o(299));var l=!1,a="",u=Hd,s=Ud,r=qd,m=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(s=n.onCaughtError),n.onRecoverableError!==void 0&&(r=n.onRecoverableError),n.formState!==void 0&&(m=n.formState)),t=Dm(e,1,!0,t,n??null,l,a,m,u,s,r,Zm),t.context=Hm(null),n=t.current,l=Yt(),l=Ni(l),a=In(l),a.callback=null,Fn(n,a,l),n=l,t.current.lanes=n,Ha(t,n),Nn(t),e[Yl]=t.current,Er(e),new ri(t)},Cu.version="19.3.1",Cu}var ah;function kv(){if(ah)return Ir.exports;ah=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(d){console.error(d)}}return i(),Ir.exports=Rv(),Ir.exports}var zv=kv();function Ra(i){return c.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[c.jsx("path",{d:"M12 2.5 4.5 5.6v5.8c0 5.1 3.2 9.6 7.5 11.1 4.3-1.5 7.5-6 7.5-11.1V5.6L12 2.5z"}),c.jsx("path",{d:"m8.8 12.2 2.1 2.1 4.4-4.4"})]})}function En(i){return c.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[c.jsx("circle",{cx:"12",cy:"12",r:"9"}),c.jsx("path",{d:"m6.2 6.2 11.6 11.6"})]})}function uo(i){return c.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[c.jsx("circle",{cx:"12",cy:"12",r:"9"}),c.jsx("path",{d:"m8.8 12.2 2.2 2.2 4.3-4.3"})]})}function vo(i){return c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:c.jsx("path",{d:"m9 6 6 6-6 6"})})}function Dv(i){return c.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[c.jsx("rect",{x:"9",y:"9",width:"11",height:"11",rx:"2"}),c.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Hv(i){return c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:c.jsx("path",{d:"m5 12.5 4.5 4.5 9.5-9.5"})})}function uh(i){return c.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:[c.jsx("path",{d:"M12 4v11"}),c.jsx("path",{d:"m7.5 11.5 4.5 4.5 4.5-4.5"}),c.jsx("path",{d:"M4.5 19.5h15"})]})}function sh(i){return c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:c.jsx("path",{d:"m6 6 12 12M18 6 6 18"})})}function bo(i){return c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i,children:c.jsx("path",{d:"M3 12h4l2.5-6 5 12 2.5-6H21"})})}const Ou=["fetch","XHR","sendBeacon","EventSource"],Uv=60,ct="0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5";function vh(i,d){const h=()=>({fetch:"not_run",XHR:"not_run",sendBeacon:"not_run",EventSource:"not_run"}),o=X=>{const w=h();for(const $ of Ou){const L=X.outcomes.find(y=>y.api===$);L?L.status==="blocked"?w[$]="partial":L.status==="unsupported"?w[$]="unsupported":L.status==="error"?w[$]="error":w[$]="not_run":w[$]="not_run"}return w};if(d&&d.status!=="verified"){const X=o(d),w=!!(i&&i.overall==="verified"),$=w?" (prior 8/8 matrix invalidated)":"";let L;d.status==="error"?L=`Latest single-host browser guard error on ${d.targetHost}: ${d.errorCount} failure(s), ${d.blockedCount}/${d.totalChecks} blocked${$}`:d.status==="unsupported"?L=`Latest single-host browser guard unsupported on ${d.targetHost}: 0/${d.totalChecks} APIs available${$}`:L=`Latest single-host browser guard partial on ${d.targetHost}: ${d.blockedCount}/${d.totalChecks} blocked, ${d.unsupportedCount} unsupported${$}`;const y=Ou.map(re=>`${re}: ${X[re]}`).join(", "),V=`- Browser guard latest check (${d.targetHost}): **${d.status}** (${d.blockedCount}/${d.totalChecks} blocked, ${d.unsupportedCount} unsupported, ${d.errorCount} errors; ${y})${w?" [prior 8/8 matrix invalidated]":""}`;return{source:"single_target",overall:d.status,bannerTone:"warn",bannerText:L,apiStates:X,markdownLine:V,supersededPriorMatrix:w}}if(i&&i.overall!=="not_run"){const X={fetch:i.apiStates.fetch,XHR:i.apiStates.XHR,sendBeacon:i.apiStates.sendBeacon,EventSource:i.apiStates.EventSource};let w,$;i.overall==="verified"?(w="emerald",$=`Browser guard matrix verified: ${i.blockedCalls}/${i.totalChecks} calls blocked across ${i.targets.length} RPC hosts`):i.overall==="partial"?(w="warn",$=`Partial browser guard check: ${i.blockedCalls}/${i.totalChecks} blocked, ${i.unsupportedCalls} unsupported`):i.overall==="unsupported"?(w="warn",$=`Browser guard unsupported in this runtime: 0/${i.totalChecks} APIs available`):(w="warn",$=`Browser guard check error: ${i.errorCalls} failure(s), ${i.blockedCalls}/${i.totalChecks} blocked`);const L=Ou.map(V=>`${V}: ${X[V]}`).join(", "),y=`- Browser matrix check status: **${i.overall}** (${i.blockedCalls}/${i.totalChecks} blocked, ${i.unsupportedCalls} unsupported, ${i.errorCalls} errors; ${L})`;return{source:"matrix",overall:i.overall,bannerTone:w,bannerText:$,apiStates:X,markdownLine:y,supersededPriorMatrix:!1}}if(d){const X=o(d),w=Ou.map(y=>`${y}: ${X[y]}`).join(", "),$=`Partial browser check (${d.blockedCount}/${d.totalChecks} blocked on ${d.targetHost}; run 2-host check for 8/8 matrix)`,L=`- Browser guard latest check (${d.targetHost}): **partial** (${d.blockedCount}/${d.totalChecks} blocked, ${d.unsupportedCount} unsupported, ${d.errorCount} errors; ${w})`;return{source:"single_target",overall:"partial",bannerTone:"neutral",bannerText:$,apiStates:X,markdownLine:L,supersededPriorMatrix:!1}}const _=i?.totalChecks??8,E=h(),R=Ou.map(X=>`${X}: ${E[X]}`).join(", ");return{source:"not_run",overall:"not_run",bannerTone:"neutral",bannerText:`Browser egress guard: Not Run yet in this session (0/${_} matrix checks)`,apiStates:E,markdownLine:i?`- Browser matrix check status: **not_run** (0/${_} blocked, 0 unsupported, 0 errors; ${R})`:null,supersededPriorMatrix:!1}}const ih=/^[0-9a-f]{64}$/,qv=/^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,Lv=/^\d+$/,Vv=/^0x[\da-f]{40}$/i,Yv=/^0x[\da-f]{64}$/i,Gv=["setup","app","baseline"],$v=["directory","gateway","baseline","unexpected","bypass"],ka=["wallet_metadata_shield","defi_quote_simulation","contract_safety_agent"],so=["bsc-rpc.publicnode.com","opbnb-mainnet-rpc.bnbchain.org"],mi=["api.ipify.org","checkip.amazonaws.com","icanhazip.com"],bh="validator.nymtech.net",eo=[{route:"clearnet",kind:"directory",destination:bh,reason:"Discover network topology and exits before a tunnel exists"},{route:"clearnet",kind:"gateway",destination:"Observed Nym entry WebSocket during isolated setup",reason:"Transport encrypted packets to the entry gateway"},{route:"clearnet",kind:"baseline",destination:mi.join(", "),reason:"IP comparison only, after shielded requests"},{route:"mixnet",kind:"echo",destination:mi.join(", "),reason:"Observe the exit IP"},{route:"mixnet",kind:"rpc",destination:"https://bsc-rpc.publicnode.com",reason:"bsc read-only JSON-RPC"},{route:"mixnet",kind:"rpc",destination:"https://opbnb-mainnet-rpc.bnbchain.org",reason:"opbnb read-only JSON-RPC"}],io=["eth_chainId","eth_blockNumber"],gh=[...io,"eth_getCode","eth_getStorageAt","eth_getStorageAt","eth_getLogs"],Xv={wallet_metadata_shield:[...io,"eth_getBalance",...Array(8).fill("eth_call")].sort().join(","),defi_quote_simulation:[...io,"eth_call","eth_call","eth_estimateGas","eth_call"].sort().join(","),contract_safety_agent:[...gh].sort().join(",")},Qv={wallet_metadata_shield:"",defi_quote_simulation:"",contract_safety_agent:[...gh].sort().join(",")};function $e(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}function ln(i){return typeof i=="number"&&Number.isFinite(i)&&i>=0}function to(i){return i===null||ln(i)}function $t(i){return typeof i=="string"&&Lv.test(i)}function Ll(i){return typeof i=="string"&&Vv.test(i)}function Sh(i){return typeof i=="string"&&Yv.test(i)}function Zv(i){return typeof i=="string"&&Gv.includes(i)}function Jv(i){return typeof i=="string"&&$v.includes(i)}function Kv(i){if(!Array.isArray(i)||i.length!==eo.length)return!1;for(let d=0;d<eo.length;d+=1){const h=i[d],o=eo[d];if(!$e(h)||h.route!==o.route||h.kind!==o.kind||h.destination!==o.destination||h.reason!==o.reason)return!1}return!0}function xh(i){return i.toLowerCase().replace(/\.+$/,"")}function Iv(i,d,h,o){const _=xh(i);return so.includes(_)?"bypass":h==="baseline"&&d===443&&mi.includes(_)?"baseline":_===bh&&d===443?"directory":o.has(`${_}:${d}`)?"gateway":"unexpected"}function Fv(i){const d=[...i].sort((E,R)=>E-R),h=E=>d[Math.ceil(E*d.length)-1]??null,o=h(.5),_=h(.95);return{p50Ms:o,p95Ms:_,deltaMs:o===null||_===null?null:_-o}}function Wv(i){if(!$e(i)||!$t(i.blockNumber)||!Ll(i.owner)||!Ll(i.spender)||!$t(i.nativeWei)||!Array.isArray(i.assets)||i.assets.length!==4)return!1;const d=[];for(const h of i.assets){if(!$e(h)||typeof h.symbol!="string"||!Ll(h.address)||!$t(h.balance)||!$t(h.allowance)||typeof h.risk!="string")return!1;d.push(h.symbol)}return d.sort().join(",")==="CAKE,USDC,USDT,WBNB"}function Pv(i){if(!$e(i)||!Ll(i.pair)||!$t(i.blockNumber)||!$t(i.reserveUSDT)||!$t(i.reserveWBNB)||!$t(i.quoteGasAtLatest)||!Sh(i.digest)||i.signed!==!1||!$e(i.typedData)||i.typedData.primaryType!=="QuotePreview")return!1;const d=i.typedData.message;return!(!$e(d)||!$t(d.amountIn)||!$t(d.amountOut)||!$t(d.blockNumber))}function ch(i){return!(!$e(i)||typeof i.id!="number"||!Number.isFinite(i.id)||!Ll(i.address)||!$t(i.blockNumber)||!$t(i.fromBlock)||!Sh(i.codeHash)||typeof i.codeBytes!="number"||!Number.isFinite(i.codeBytes)||i.codeBytes<=0||i.implementation!==null&&!Ll(i.implementation)||i.admin!==null&&!Ll(i.admin)||!$e(i.counts)||typeof i.counts.Transfer!="number"||!Number.isSafeInteger(i.counts.Transfer)||i.counts.Transfer<0||typeof i.counts.Approval!="number"||!Number.isSafeInteger(i.counts.Approval)||i.counts.Approval<0)}function eb(i){return!Array.isArray(i)||i.length!==2||!ch(i[0])||!ch(i[1])?!1:i[0].id===56&&i[1].id===204}function co(i,d){return i==="wallet_metadata_shield"?Wv(d):i==="defi_quote_simulation"?Pv(d):eb(d)}function Nh(i){return!(!$e(i)||i.network!=="bsc"&&i.network!=="opbnb"||!Array.isArray(i.methods)||i.methods.length<1||i.methods.some(d=>typeof d!="string")||!ln(i.elapsedMs)||i.status!==null&&(typeof i.status!="number"||!Number.isFinite(i.status))||typeof i.ok!="boolean")}function go(i,d){if(!$e(d)||!ln(d.elapsedMs)||d.error!==null||!co(i,d.result)||!Array.isArray(d.requests)||!d.requests.every(o=>Nh(o)&&o.ok&&o.status===200))return!1;const h=o=>d.requests.filter(_=>_.network===o).flatMap(_=>_.methods).sort().join(",");return h("bsc")===Xv[i]&&h("opbnb")===Qv[i]}function Eh(i){return!$e(i)||i.setupError||!i.ip||i.ip.different!==!0||i.ip.direct===i.ip.viaNym||!Array.isArray(i.receipts)||i.receipts.length!==so.length||!so.every(h=>i.receipts.some(o=>$e(o)&&o.event==="bypass-blocked"&&o.host===h&&ln(o.decisionMs)&&o.decisionMs<1))||!Array.isArray(i.sockets)||!["gateway","directory","baseline"].every(h=>i.sockets.some(o=>$e(o)&&o.kind===h))||i.sockets.some(h=>$e(h)&&(h.kind==="unexpected"||h.kind==="bypass"))||!i.sockets.some(h=>$e(h)&&h.kind==="baseline"&&h.host===i.ip?.host)||!$e(i.flows)?!1:ka.every(h=>{const o=i.flows[h];return!$e(o)||!Array.isArray(o.samples)?!1:o.samples.length===i.targetRuns&&o.samples.every(_=>go(h,_))})}function zu(i){const d=[];if(!$e(i))return{ok:!1,issues:["Routing proof root must be a JSON object"]};if(i.version!==1&&d.push("Unsupported proof version"),(typeof i.node!="string"||!i.node.trim())&&d.push("Missing Node runtime version"),(typeof i.timestamp!="string"||!qv.test(i.timestamp))&&d.push("Invalid ISO timestamp"),ln(i.setupMs)||d.push("Invalid setupMs"),i.setupError!==null&&typeof i.setupError!="string"&&d.push("Invalid setupError"),(typeof i.targetRuns!="number"||!Number.isSafeInteger(i.targetRuns)||i.targetRuns<1)&&d.push("Invalid targetRuns"),i.verdict!=="PASS"&&i.verdict!=="INCOMPLETE"&&d.push("Verdict must be PASS or INCOMPLETE"),(!Array.isArray(i.errors)||i.errors.some(h=>typeof h!="string"))&&d.push("Invalid errors list"),Array.isArray(i.ledger)?Kv(i.ledger)||d.push("Declared route policy ledger does not match core audit policy"):d.push("Invalid ledger array"),!Array.isArray(i.receipts))d.push("Invalid receipts array");else for(const h of i.receipts)if(!$e(h)||h.event!=="bypass-blocked"||typeof h.host!="string"||!ln(h.decisionMs)){d.push("Malformed bypass receipt entry");break}if(!Array.isArray(i.sockets))d.push("Invalid sockets array");else{let h=!0;for(const o of i.sockets)if(!$e(o)||!Zv(o.phase)||typeof o.host!="string"||typeof o.port!="number"||!Number.isFinite(o.port)||!Jv(o.kind)){d.push("Malformed observed socket entry"),h=!1;break}if(h){const o=i.sockets,_=o.find(R=>R.phase==="setup"&&R.port===9001&&R.kind==="gateway"),E=new Set(_?[`${xh(_.host)}:9001`]:[]);o.some(R=>R.kind!==Iv(R.host,R.port,R.phase,E))&&d.push("Observed socket classification does not match core audit rules")}}if(i.ip!==null&&($e(i.ip)?((typeof i.ip.host!="string"||!mi.includes(i.ip.host))&&d.push("Invalid ip.host echo service"),(typeof i.ip.direct!="string"||!ih.test(i.ip.direct))&&d.push("Invalid ip.direct HMAC digest"),(typeof i.ip.viaNym!="string"||!ih.test(i.ip.viaNym))&&d.push("Invalid ip.viaNym HMAC digest"),typeof i.ip.different!="boolean"?d.push("Invalid ip.different flag"):typeof i.ip.direct=="string"&&typeof i.ip.viaNym=="string"&&i.ip.different!==(i.ip.direct!==i.ip.viaNym)&&d.push("Inconsistent ip.different flag"),(!ln(i.ip.directMs)||!ln(i.ip.viaNymMs))&&d.push("Invalid ip latency timings"),typeof i.ip.deltaMs!="number"||!Number.isFinite(i.ip.deltaMs)?d.push("Invalid ip.deltaMs"):ln(i.ip.directMs)&&ln(i.ip.viaNymMs)&&i.ip.deltaMs!==i.ip.viaNymMs-i.ip.directMs&&d.push("Inconsistent ip.deltaMs calculation")):d.push("Invalid ip evidence object")),!$e(i.flows))d.push("Missing flows map");else{const h=Object.keys(i.flows).filter(o=>!ka.includes(o));h.length>0&&d.push(`Unexpected flow keys: ${h.join(", ")}`);for(const o of ka){const _=i.flows[o];if(!$e(_)){d.push(`Missing flow ${o}`);continue}if(!Array.isArray(_.samples))d.push(`Missing samples array for ${o}`);else{let E=!0;for(let R=0;R<_.samples.length;R+=1){const X=_.samples[R];if(!$e(X)){d.push(`Malformed sample ${R+1} in ${o}`),E=!1;continue}ln(X.elapsedMs)||(d.push(`Invalid elapsedMs in ${o} sample ${R+1}`),E=!1),X.error!==null&&typeof X.error!="string"&&(d.push(`Invalid error field in ${o} sample ${R+1}`),E=!1),(!Array.isArray(X.requests)||!X.requests.every(Nh))&&d.push(`Invalid rpcRequests in ${o} sample ${R+1}`),X.error===null?co(o,X.result)||d.push(`Invalid nested result schema in ${o} sample ${R+1}`):X.result!==null&&X.result!==void 0&&(co(o,X.result)||d.push(`Malformed non-null result in ${o} sample ${R+1}`))}if(E){const R=_.samples.filter(w=>w.error===null).map(w=>w.elapsedMs),X=Fv(R);(_.p50Ms!==X.p50Ms||_.p95Ms!==X.p95Ms||_.deltaMs!==X.deltaMs)&&d.push(`Inconsistent percentiles for ${o}`)}}(!to(_.p50Ms)||!to(_.p95Ms)||!to(_.deltaMs))&&d.push(`Invalid percentile numbers for ${o}`),_.directRpcMs!==null&&d.push(`Flow ${o} directRpcMs must be null (fail-closed)`)}}if(d.length===0){const h=i,o=Eh(h);h.verdict==="PASS"!==o&&d.push(h.verdict==="PASS"?"Proof claims PASS without satisfying all core audit invariants":"Proof claims INCOMPLETE despite satisfying all core PASS invariants")}return{ok:d.length===0,issues:d}}function tb(i){const d=new Set,h=Array.isArray(i?.samples)?i.samples:[];for(const _ of h){const E=Array.isArray(_?.requests)?_.requests:[];for(const R of E)(R?.network==="bsc"||R?.network==="opbnb")&&d.add(R.network)}const o=[];return d.has("bsc")&&o.push("bsc"),d.has("opbnb")&&o.push("opbnb"),o}function Du(i){const d={};let h=0;const o=new Set,_=$e(i?.flows)?i.flows:{},E=typeof i?.targetRuns=="number"&&Number.isSafeInteger(i.targetRuns)&&i.targetRuns>0?i.targetRuns:0;for(const H of ka){const Q=_[H],q=Array.isArray(Q?.samples)?Q.samples:[],Z=q.filter(k=>go(H,k)).length,B=tb(Q);for(const k of B)o.add(k);d[H]={completed:Z,total:q.length,targetRuns:E,networks:B},Z===E&&Z>0&&q.length===E&&(h+=1)}const R=Array.isArray(i?.sockets)?i.sockets:[],X=Array.isArray(i?.receipts)?i.receipts:[],w=H=>$e(H)&&typeof H.host=="string"&&typeof H.port=="number"&&Number.isFinite(H.port),$=R.filter(H=>$e(H)&&(H.kind==="unexpected"||H.kind==="bypass")),L=[...new Set(R.filter(H=>w(H)&&H.phase==="setup"&&H.kind==="directory").map(H=>`${H.host}:${H.port}`))],y=[...new Set(R.filter(H=>w(H)&&H.phase==="setup"&&H.kind==="gateway").map(H=>`${H.host}:${H.port}`))],V=[...new Set(R.filter(H=>w(H)&&H.phase==="baseline"&&H.kind==="baseline").map(H=>`${H.host}:${H.port}`))],re=R.filter(H=>$e(H)&&H.phase==="app").length,ue=[];o.has("bsc")&&ue.push("bsc"),o.has("opbnb")&&ue.push("opbnb");const ie=X.map(H=>H?.decisionMs).filter(H=>ln(H)),ce=ie.length>0?Math.max(...ie):null,Se=!!(i?.ip&&i.ip.different&&i.ip.direct!==i.ip.viaNym),pe=i?.verdict==="PASS"&&Eh(i);return{totalFlows:ka.length,completedFlows:h,flowStats:d,unexpectedSockets:$,setupDirectorySockets:L,setupGatewaySockets:y,postRunBaselineSockets:V,appPhaseSocketCount:re,observedChains:ue,maxNodeDecisionMs:ce,ipDifferent:Se,isCompletePass:pe}}async function _h(i){const d=i instanceof Uint8Array?new Uint8Array(i):new Uint8Array(i),h=await globalThis.crypto.subtle.digest("SHA-256",d);return Array.from(new Uint8Array(h)).map(o=>o.toString(16).padStart(2,"0")).join("")}async function fi(i){const d=new TextEncoder().encode(i);return _h(d)}function ro(i,d=18,h=4){try{const o=BigInt(i),_=10n**BigInt(d),E=o/_,R=o%_,X=E.toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");if(h<=0)return X;const w=R.toString().padStart(d,"0").slice(0,h);return`${X}.${w}`}catch{return"0"}}function di(i,d=18){try{const h=BigInt(i),o=10n**BigInt(d),_=Number(h/(o/100n))/100;return _>=1e6?`${(_/1e6).toFixed(2)}M`:_>=1e4?`${Math.round(_).toLocaleString("en-US")}`:_>=100?_.toLocaleString("en-US",{maximumFractionDigits:2}):ro(i,d,4)}catch{return"0"}}function pl(i,d=6,h=4){return h<=0?i.length<=d?i:`${i.slice(0,d)}...`:i.length<=d+h+3?i:`${i.slice(0,d)}...${i.slice(-h)}`}function At(i,d=0){return i==null||Number.isNaN(i)?"Blocked by design":`${i.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d})} ms`}function _n(i,d=2){if(i==null||Number.isNaN(i))return"—";const h=10**-d;return i<h?`<${h.toFixed(d)} ms`:`${i.toFixed(d)} ms`}function Ru(i){try{return BigInt(i).toLocaleString("en-US")}catch{return i}}function nb(i,d,h,o){const _=Du(i),E=y=>y===null?"—":y.toFixed(2),R=Math.max(o?.totalSessionBlocks??d.length,d.length),X=ka.map(y=>{const V=i?.flows?.[y],ue=(Array.isArray(V?.samples)?V.samples:[]).filter(ie=>go(y,ie)).length;return`| ${y} | ${ue} / ${i.targetRuns} | ${E(V?.p50Ms??null)} | ${E(V?.p95Ms??null)} | ${E(V?.deltaMs??null)} |`});let w;o?.shaStatus==="error"?w=`SSOT SHA-256: computation error in browser (expected \`${ct}\`)`:h===null?w=`SSOT SHA-256: not computed yet (expected \`${ct}\`)`:h===ct?w=`SSOT SHA-256: \`${h}\` (verified match in browser)`:w=`SSOT SHA-256: \`${h}\` (MISMATCH: expected \`${ct}\`)`;const $=[];if(o?.matrixStatus||o?.lastTargetReport){const y=vh(o?.matrixStatus,o?.lastTargetReport);y.markdownLine&&$.push(y.markdownLine)}return["# VeilRPC combined routing report (saved Node audit + browser session)","",`**${i.verdict}** | Saved Node run ${i.timestamp} | Node ${i.node}`,"",`Tunnel setup took ${E(i.setupMs)} ms${i.setupError?` (setupError: ${i.setupError})`:""}.`,w,"","## Declared route policy (allowed candidates)","",...i.ledger.map(y=>`- ${y.route} | ${y.destination} — ${y.reason}`),"","## Observed Node TCP sockets (main-thread diagnostics)","",`Pre-tunnel bootstrap (setup phase): directory ${_.setupDirectorySockets.join(", ")||"none"}; entry gateway ${_.setupGatewaySockets.join(", ")||"none"}.`,`App phase clearnet sockets observed: ${_.appPhaseSocketCount}. Post-run IP comparison (baseline phase): ${_.postRunBaselineSockets.join(", ")||"none"}.`,"",...i.sockets.length>0?i.sockets.map(y=>`- ${y.phase} | ${y.host}:${y.port} | ${y.kind}`):["- No sockets recorded in this proof."],"","## Source IP comparison (single post-run echo, n=1)","",...i.ip?[`Same service at https://${i.ip.host} | addresses ${i.ip.different?"differ":"match"}`,`- Direct ${E(i.ip.directMs)} ms | ${i.ip.direct}`,`- Nym (single run) ${E(i.ip.viaNymMs)} ms | ${i.ip.viaNym}`,`- Nym minus direct ${E(i.ip.deltaMs)} ms`,"","Fingerprints use HMAC-SHA256 with one discarded random key per run. Repeat the check to verify. Exit ownership is unverified."]:["No matched IP evidence in this saved Node run."],"","## Bypass checks (saved Node audit)","",...i.receipts.length>0?i.receipts.map(y=>`- ${y.event} | ${y.host} | ${_n(y.decisionMs,4)} decision`):["- No Node bypass receipts recorded."],"","## Browser fail-closed guard receipts (this browser session)","",`Total browser session blocks: ${R} (recent buffer: ${d.length} retained, max ${Uv}).`,...$,...d.length>0?d.map(y=>`- ${y.event} | ${y.api} | ${y.host} | ${_n(y.decisionMs,4)} (${y.timestamp})`):["- No interactive browser bypass simulation triggered yet in this session."],"","In this browser session, installed wrappers on available global fetch, XMLHttpRequest.open, navigator.sendBeacon, and EventSource APIs block configured RPC hosts fail-closed (no live browser Nym tunnel is opened here). In the saved Node audit run, net.client.socket additionally observed TCP attempts on the main thread; reused sockets, worker threads, UDP, and OS DNS are outside that check.","","## Successful flow latency in ms (saved Node audit)","","| Flow | Completed / requested | p50 | p95 | Delta p95 - p50 |","|---|---:|---:|---:|---:|",...X,"",`Nearest rank on completed runs only (${i.targetRuns} requested per flow; for n=3 completed runs, p95 equals the maximum). In this saved Node audit run, observed BNB Chain RPC requests routed through Nym while direct RPC baselines were blocked fail-closed; only ${i.ip?.host??"the configured echo host"} had a post-run direct clearnet comparison.`,"","Empty EIP-1967 implementation/admin slots and 2-block log windows do not establish complete contract safety. DeFi quote gas is an unsigned latest-state estimate."].join(`
`)+`
`}function lb(i,d){const h=d.includes("bsc"),o=d.includes("opbnb");return h&&o?{line1:"BSC (56) and",line2:"opBNB (204) RPC",ariaChain:"BNB Smart Chain (56) and opBNB (204) RPC"}:o&&!h?{line1:"opBNB Mainnet",line2:"Chain 204 RPC",ariaChain:"opBNB (204) RPC"}:i==="contract_safety_agent"?{line1:"BSC (56) and",line2:"opBNB (204) RPC",ariaChain:"BNB Smart Chain (56) and opBNB (204) RPC"}:{line1:"BNB Smart Chain",line2:"BSC 56 RPC",ariaChain:"BNB Smart Chain (56) RPC"}}function ab({proof:i,activeFlow:d,leakFlashKey:h,lastReceipt:o,totalBlockedCount:_,ssotValid:E=!0,shaStatus:R="verified"}){const X=ne.useMemo(()=>E?zu(i):{ok:!1,issues:["SSOT validation failed"]},[i,E]),w=E&&X.ok,$=ne.useMemo(()=>w?Du(i):null,[w,i]);if(!w||!$)return c.jsx("div",{className:"topology-block",children:c.jsxs("div",{className:"inspector-status-banner inspector-status-banner-warn",role:"alert",children:[c.jsx(En,{className:"status-icon"}),c.jsx("span",{children:"Saved Node SSOT proof failed structural validation. Topology rendering halted."})]})});const L=i.flows[d],y=$.flowStats[d]?.networks??[],V=lb(d,y),re=i.ip?pl(i.ip.direct,8,5):"unrecorded",ue=i.ip?pl(i.ip.viaNym,8,5):"unrecorded",ie=h>0,ce=w&&i.verdict==="PASS"&&$.isCompletePass&&R==="verified",Se=w&&i.verdict==="PASS"&&$.isCompletePass&&R==="checking",pe=R==="mismatch"?"Digest Mismatch":R==="error"?"Hash Error":!$.isCompletePass||i.verdict!=="PASS"?`${i.verdict}`:ce?"0 Observed RPC Leaks":"Checking Digest";return c.jsxs("div",{className:"topology-block",children:[c.jsx("div",{className:"topology-canvas",children:c.jsxs("svg",{className:"topology-svg",viewBox:"0 0 904 232",role:"img","aria-label":`Conceptual 5-hop Nym Sphinx mixnet routing diagram for saved Node audit run with browser fail-closed leak guard to ${V.ariaChain}`,children:[c.jsxs("defs",{children:[c.jsx("marker",{id:"arrow-muted",viewBox:"0 0 10 10",refX:"8",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto",children:c.jsx("path",{d:"M 1 2 L 8 5 L 1 8",fill:"none",className:"svg-stroke-muted",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})}),c.jsx("marker",{id:"arrow-emerald",viewBox:"0 0 10 10",refX:"8",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto",children:c.jsx("path",{d:"M 1 2 L 8 5 L 1 8",fill:"none",className:"svg-stroke-emerald",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})]}),c.jsx("rect",{x:"338",y:"36",width:"368",height:"104",rx:"14",className:"svg-mixnet-frame"}),c.jsx("text",{x:"522",y:"59",textAnchor:"middle",className:"svg-frame-label",children:"Conceptual 5-Hop Nym Sphinx Path (saved Node run)"}),c.jsx("line",{x1:"138",y1:"90",x2:"162",y2:"90",className:"svg-line-muted",markerEnd:"url(#arrow-muted)"}),c.jsx("line",{x1:"310",y1:"90",x2:"346",y2:"90",className:"svg-line-emerald",markerEnd:"url(#arrow-emerald)"}),c.jsx("line",{x1:"406",y1:"94",x2:"420",y2:"94",className:"svg-line-emerald",markerEnd:"url(#arrow-emerald)"}),c.jsx("line",{x1:"472",y1:"94",x2:"486",y2:"94",className:"svg-line-emerald",markerEnd:"url(#arrow-emerald)"}),c.jsx("line",{x1:"538",y1:"94",x2:"552",y2:"94",className:"svg-line-emerald",markerEnd:"url(#arrow-emerald)"}),c.jsx("line",{x1:"604",y1:"94",x2:"618",y2:"94",className:"svg-line-emerald",markerEnd:"url(#arrow-emerald)"}),c.jsx("line",{x1:"696",y1:"94",x2:"730",y2:"94",className:"svg-line-emerald",markerEnd:"url(#arrow-emerald)"}),c.jsxs("g",{className:"sphinx-rail","aria-hidden":"true",children:[c.jsx("circle",{cx:"312",cy:"94",r:"3.6",className:"sphinx-packet sphinx-packet-a"}),c.jsx("circle",{cx:"312",cy:"94",r:"3.6",className:"sphinx-packet sphinx-packet-b"})]}),c.jsx("path",{d:"M 200 138 V 188 H 222",fill:"none",className:ie?"svg-line-crimson svg-line-crimson-hot":"svg-line-crimson"}),ie&&c.jsx("circle",{cx:"200",cy:"142",r:"4.2",className:"leak-deflect-packet","aria-hidden":"true"},h),c.jsxs("g",{transform:"translate(12, 48)",children:[c.jsx("rect",{width:"126",height:"84",rx:"12",className:"svg-node-card"}),c.jsxs("g",{transform:"translate(14, 19)",className:"svg-icon-muted",children:[c.jsx("rect",{x:"1",y:"4",width:"16",height:"11",rx:"2",fill:"none",stroke:"currentColor",strokeWidth:"1.6"}),c.jsx("path",{d:"M12.5 9.5H17",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"}),c.jsx("path",{d:"M4 4V2.8A1.4 1.4 0 0 1 5.4 1.5h6.6",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"})]}),c.jsx("text",{x:"38",y:"33",className:"svg-node-title",children:"Node Audit"}),c.jsx("text",{x:"38",y:"49",className:"svg-node-title",children:"viem Client"}),c.jsx("text",{x:"38",y:"69",className:"svg-node-meta",children:ce?"Saved Node run":Se?"Checking digest":"Unverified run"})]}),c.jsxs("g",{transform:"translate(166, 44)",children:[c.jsx("rect",{width:"144",height:"94",rx:"12",className:ie?"svg-node-guard svg-node-guard-flash":"svg-node-guard"}),c.jsxs("g",{transform:"translate(14, 21)",className:"svg-icon-accent",children:[c.jsx("path",{d:"M9 1.5 2.5 4.2v4.6c0 4.1 2.6 7.7 6.5 9 3.9-1.3 6.5-4.9 6.5-9V4.2L9 1.5z",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinejoin:"round"}),c.jsx("path",{d:"m6.4 9.5 1.8 1.8 3.6-3.6",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})]}),c.jsx("text",{x:"40",y:"36",className:"svg-node-title",children:"Fail-Closed"}),c.jsx("text",{x:"40",y:"53",className:"svg-node-title",children:"Leak Guard"}),c.jsx("text",{x:"40",y:"75",className:"svg-node-accent-meta",children:"Browser active"})]}),c.jsxs("g",{transform:"translate(350, 76)",children:[c.jsx("rect",{width:"56",height:"36",rx:"18",className:"svg-hop-pill"}),c.jsx("text",{x:"28",y:"22",textAnchor:"middle",className:"svg-hop-text",children:"Entry"})]}),c.jsxs("g",{transform:"translate(422, 76)",children:[c.jsx("rect",{width:"50",height:"36",rx:"18",className:"svg-hop-pill"}),c.jsx("text",{x:"25",y:"22",textAnchor:"middle",className:"svg-hop-text",children:"Mix 1"})]}),c.jsxs("g",{transform:"translate(488, 76)",children:[c.jsx("rect",{width:"50",height:"36",rx:"18",className:"svg-hop-pill"}),c.jsx("text",{x:"25",y:"22",textAnchor:"middle",className:"svg-hop-text",children:"Mix 2"})]}),c.jsxs("g",{transform:"translate(554, 76)",children:[c.jsx("rect",{width:"50",height:"36",rx:"18",className:"svg-hop-pill"}),c.jsx("text",{x:"25",y:"22",textAnchor:"middle",className:"svg-hop-text",children:"Mix 3"})]}),c.jsxs("g",{transform:"translate(620, 76)",children:[c.jsx("rect",{width:"76",height:"36",rx:"18",className:"svg-hop-pill"}),c.jsx("text",{x:"38",y:"22",textAnchor:"middle",className:"svg-hop-text",children:"Exit Gate"})]}),c.jsxs("g",{transform:"translate(734, 48)",children:[c.jsx("rect",{width:"158",height:"88",rx:"12",className:"svg-node-card"}),c.jsx("g",{transform:"translate(13, 19)",className:"svg-icon-bnb",children:c.jsx("path",{d:"m9 1.5 4.2 4.2-1.6 1.6L9 4.7 6.4 7.3 4.8 5.7 9 1.5Zm0 15-4.2-4.2 1.6-1.6L9 13.3l2.6-2.6 1.6 1.6L9 16.5ZM1.5 9l1.6-1.6L4.7 9l-1.6 1.6L1.5 9Zm11.8 0 1.6-1.6L16.5 9l-1.6 1.6L13.3 9ZM9 7.1 10.9 9 9 10.9 7.1 9 9 7.1Z"})}),c.jsx("text",{x:"36",y:"32",className:"svg-node-title",children:V.line1}),c.jsx("text",{x:"36",y:"48",className:"svg-node-title",children:V.line2}),c.jsx("text",{x:"36",y:"69",className:L.p50Ms!==null?"svg-node-emerald-meta":"svg-node-meta",children:L.p50Ms!==null?`${At(L.p50Ms)} p50`:"No completed run"})]}),c.jsxs("g",{transform:"translate(222, 169)",children:[c.jsx("rect",{width:"314",height:"38",rx:"10",className:ie?"svg-blocked-pill svg-blocked-pill-hot":"svg-blocked-pill"}),c.jsxs("g",{transform:"translate(12, 10)",className:"svg-icon-crimson",children:[c.jsx("circle",{cx:"9",cy:"9",r:"7.2",fill:"none",stroke:"currentColor",strokeWidth:"1.7"}),c.jsx("path",{d:"M4.2 4.2 13.8 13.8",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round"})]}),c.jsx("text",{x:"36",y:"23",className:"svg-blocked-text",children:o?`Bypass Blocked (${_n(o.decisionMs,2)}, ${_} total)`:`Clearnet Bypass Blocked (${i.receipts.length} Node receipts)`})]})]})}),c.jsxs("div",{className:"privacy-delta-strip","aria-label":"Saved Node audit source IP privacy delta",children:[c.jsxs("div",{className:"delta-pill delta-pill-exposed",children:[c.jsx(En,{className:"pill-icon"}),c.jsx("span",{children:"Saved Clearnet IP"}),c.jsx("code",{className:"mono-chip",children:re})]}),c.jsxs("div",{className:ce&&$.ipDifferent?"delta-pill delta-pill-shielded":Se&&$.ipDifferent?"delta-pill delta-pill-neutral":"delta-pill delta-pill-exposed",children:[c.jsx(Ra,{className:"pill-icon"}),c.jsx("span",{children:$.ipDifferent?"Saved Nym Exit IP":"Nym Exit IP Unverified"}),c.jsx("code",{className:"mono-chip",children:ue}),c.jsx("span",{className:"pill-tag",children:pe})]})]})]})}const ub=["WBNB","USDT","USDC","CAKE"],sb=[0,5e3,1e4],So=(1n<<256n)-1n,ib="Fetching all 4 tokens in one snapshot exposes the 4-token bundle up front (more upfront scope than a 1-token read) so switching assets and thresholds stays strictly on-device with 0 extra requests. No revoke transaction is sent.";function cb(i,d){return{owner:i.owner,spender:i.spender,blockNumber:i.blockNumber,nativeWei:i.nativeWei,timestamp:d,source:"saved-node-audit",sourceLabel:"Saved Node audit (2026-12-16, BSC 56)",assets:i.assets}}const rb={owner:"0x8894e0a0c962cb723c1976a4421c95949be2d4e3",spender:"0x10ed43c718714eb63d5aa57b78b54704e256024e",blockNumber:"139639432",nativeWei:"3099209610589695998",timestamp:"Offline synthetic fixture",source:"synthetic-unlimited-example",sourceLabel:"Synthetic approval fixture (offline example)",assets:[{symbol:"WBNB",address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",balance:"3000000000000000000",allowance:"0",risk:"none"},{symbol:"USDT",address:"0x55d398326f99059ff775485246999027b3197955",balance:"0",allowance:"250000000000000000000",risk:"above current balance"},{symbol:"USDC",address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",balance:"1000000000000000000000",allowance:"500000000000000000000",risk:"active"},{symbol:"CAKE",address:"0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82",balance:"3000000000000000000",allowance:So.toString(),risk:"unlimited"}]};function ob(i,d,h){if(!Number.isInteger(h)||h<0||h>1e4)throw new RangeError("thresholdBps must be an integer between 0 and 10000");const o=i.assets.find($=>$.symbol===d);if(!o)throw new Error(`Unknown asset symbol: ${d}`);const _=BigInt(o.balance),E=BigInt(o.allowance);let R,X,w;return E===0n?(R="none",X="No allowance",w="Allowance is 0; PancakeSwap V2 router has no spend permission."):E===So?(R="unlimited",X="Unlimited approval",w="Allowance equals uint256.max (unbounded spender exposure)."):_===0n&&E>0n?(R="zero-balance-exposure",X="Zero-balance approval",w="Positive allowance remains active on a zero-balance token."):E*10000n>_*BigInt(h)?(R="above-threshold",X="Above threshold",w=`Allowance exceeds ${(h/100).toFixed(0)}% (${h} bps) of token balance.`):(R="within-threshold",X="Within threshold",w=`Active allowance is at or below ${(h/100).toFixed(0)}% (${h} bps) of balance.`),{symbol:o.symbol,address:o.address,spender:i.spender,blockNumber:i.blockNumber,balance:_.toString(),allowance:E.toString(),thresholdBps:h,status:R,statusLabel:X,flagged:R!=="none"&&R!=="within-threshold",reason:w}}function fb(i){const d=BigInt(i);if(d===0n)return"0";if(d===So)return"uint256.max (unlimited)";const h=d/10n**18n,o=(d%10n**18n).toString().padStart(18,"0").slice(0,2);return`${h.toLocaleString("en-US")}.${o}`}const wh=`{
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
`,Ah=`{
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
`,Th=`{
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
`,rh="VeilRPC/Hardened/1",oh="VeilRPC/LocalReview/1",oo=4096,db={wallet_metadata_shield:2,defi_quote_simulation:3,contract_safety_agent:4},Mh="0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5",mb="c2c122c14a0b40a6d910cc127f5f001bdb7a49213836ff6f9e9107cc562beb58",hb="c7c7925a2c1fed317877ec190443e5ea9d39e30c46499045cdbc9251aff33f18",pb="e8c036c2fba43e104b05c37de984bda61b9de3300f44af14ada6f85cb7d1bc2f",fh=/^[0-9a-f]{64}$/,yb=new Set(["wallet_metadata_shield","defi_quote_simulation","contract_safety_agent"]),vb=new Set(["setup","ready","jitter","send","http","jsonrpc","timeout","aborted","worker-exit"]),bb=["directory","gateway","baseline","bypass","unknown"];function nn(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}function Ve(i,d){return Object.prototype.hasOwnProperty.call(i,d)}function nt(i){return typeof i=="number"&&Number.isSafeInteger(i)&&i>=0}function fn(i){return typeof i=="number"&&Number.isSafeInteger(i)&&i>=1}function ju(i){return typeof i=="number"&&Number.isFinite(i)&&i>=0}function gb(i,d=oo){let h=d;for(;h<i;)h*=2;return h}function Sb(i){if(i.length===0)return{p50Ms:null,p95Ms:null,deltaMs:null};const d=[...i].sort((E,R)=>E-R),h=E=>d[Math.ceil(E*d.length)-1]??null,o=h(.5),_=h(.95);return{p50Ms:o,p95Ms:_,deltaMs:o===null||_===null?null:_-o}}function xb(i,d=Mh){let h;try{h=JSON.parse(i)}catch{return{ok:!1,document:null,issues:["Invalid LocalReview JSON syntax"]}}const o=[];return nn(h)?(h.schema!==oh&&o.push(`Expected schema "${oh}"`),h.source!=="offline-scripted"&&o.push('Expected source="offline-scripted"'),(!nn(h.parentProof)||h.parentProof.file!=="routing_proof.json"||h.parentProof.sha256!==d)&&o.push("LocalReview parentProof.sha256 mismatch against pinned routing proof"),(!fn(h.combinationsEvaluated)||!fn(h.assetsCount))&&o.push("Invalid combinationsEvaluated or assetsCount"),(!nt(h.postSelectionExtraRpcCalls)||!nt(h.postSelectionExtraAdapterSends)||!nt(h.postSelectionExtraNativeFetches)||!nt(h.postSelectionExtraSocketEvents))&&o.push("Invalid postSelectionExtra* counters"),(!nn(h.positiveControl)||!fn(h.positiveControl.injectedReadsPerSelection)||!nt(h.positiveControl.observedExtraReads)||typeof h.positiveControl.zeroEmissionCheckFailedAsExpected!="boolean")&&o.push("Invalid positiveControl object"),o.length>0?{ok:!1,document:null,issues:o}:{ok:!0,document:h,issues:[]}):{ok:!1,document:null,issues:["LocalReview root must be an object"]}}function dh(i,d){const h="Finite-sample distinguishability over these example flows only; not a real network classifier accuracy, packet uniformity, or anonymity metric.";if(i.length===0)return{mode:d,numerator:0,denominator:0,ratio:0,label:"0/0",groups:[],disclaimer:h};const o=new Map;for(const R of i){const X=[...new Set(R.bodyBytes)].sort((L,y)=>L-y),w=d==="body-size-only"?`body ${X.join("/")} B`:`body ${X.join("/")} B, ${R.bodyBytes.length} POSTs`;let $=o.get(w);$||($=new Map,o.set(w,$)),$.set(R.flow,($.get(R.flow)??0)+1)}let _=0;const E=[];for(const[R,X]of o.entries()){let w=0;const $=[];for(const[L,y]of X.entries())$.push(L),y>w&&(w=y);_+=w,E.push({key:R,flows:$.sort(),maxFreq:w})}return{mode:d,numerator:_,denominator:i.length,ratio:_/i.length,label:`${_}/${i.length}`,groups:E,disclaimer:h}}function fo(i,d={}){const h=d.expectedParentSha256??Mh,o=d.expectedCompanionSha256??mb,_=U=>({ok:!1,document:null,computedVerdict:"FAIL",claimedVerdict:null,consistentWithClaim:!1,sentAttempts:0,unsentAttempts:0,totalUniqueBatchReads:0,totalAttemptPosts:0,allSent4096ZeroSpread:!1,bodySizeSpreadBytes:null,forbiddenSocketCount:0,totalGuardBlocks:0,partialCoverageCount:0,priorFailureCount:0,issues:[U],flowDistinguishabilityInputs:[]});let E;try{E=JSON.parse(i)}catch{return _("Invalid JSON syntax")}if(!nn(E)||E.schema!==rh)return _(`Expected schema "${rh}"`);if(E.source!=="live-node"&&E.source!=="offline-scripted")return _("Invalid source field (expected live-node or offline-scripted)");if(!Array.isArray(E.attempts)||!nn(E.flows))return _("Missing attempts array or flows summary");const R=E.verdict==="PASS"||E.verdict==="FAIL"||E.verdict==="UNKNOWN"?E.verdict:null;if(!R)return _("Invalid verdict field");const X=E,w=[],$=[],L=[];!nn(E.parentProof)||E.parentProof.file!=="routing_proof.json"||typeof E.parentProof.sha256!="string"||!fh.test(E.parentProof.sha256)?w.push("Invalid parentProof metadata"):E.parentProof.sha256!==h&&w.push(`parentProof.sha256 mismatch (${E.parentProof.sha256} != expected ${h})`),!nn(E.hardeningCompanion)||E.hardeningCompanion.file!=="privacy_hardening_proof.json"||typeof E.hardeningCompanion.sha256!="string"||!fh.test(E.hardeningCompanion.sha256)?w.push("Invalid hardeningCompanion metadata"):E.hardeningCompanion.sha256!==o&&w.push(`hardeningCompanion.sha256 mismatch (${E.hardeningCompanion.sha256} != expected ${o})`);let y=0,V=Number.POSITIVE_INFINITY,re=!1;!nn(E.jitterTargetMs)||!Ve(E.jitterTargetMs,"minMs")||!Ve(E.jitterTargetMs,"maxMs")||!nt(E.jitterTargetMs.minMs)||!nt(E.jitterTargetMs.maxMs)||E.jitterTargetMs.maxMs<E.jitterTargetMs.minMs?w.push("Invalid jitterTargetMs range"):(y=E.jitterTargetMs.minMs,V=E.jitterTargetMs.maxMs,re=!0);let ue=0,ie=0,ce=0,Se=0,pe=0,H=0;const Q=[];let q=!0;const Z=new Map,B=new Map,k=new Map,xe=new Map,be=new Map,Me=new Map,Ae=new Map,De=new Map;for(let U=0;U<X.attempts.length;U++){const A=X.attempts[U];if(!nn(A)){w.push(`Attempt #${U+1} is not an object`);continue}const f=A;if(!(Ve(f,"runIndex")&&fn(f.runIndex)&&Ve(f,"flow")&&typeof f.flow=="string"&&yb.has(f.flow)&&Ve(f,"batchIndex")&&fn(f.batchIndex)&&Ve(f,"attemptIndex")&&fn(f.attemptIndex)&&Ve(f,"network")&&(f.network==="bsc"||f.network==="opbnb")&&Ve(f,"reads")&&fn(f.reads)&&Ve(f,"routeAlias")&&typeof f.routeAlias=="string"&&f.routeAlias.length>=1&&f.routeAlias.length<=48&&Ve(f,"requestedJitterMs")&&nt(f.requestedJitterMs)&&Ve(f,"actualJitterMs")&&ju(f.actualJitterMs)&&Ve(f,"setupRelMs")&&(f.setupRelMs===null||ju(f.setupRelMs))&&Ve(f,"sendRelMs")&&(f.sendRelMs===null||ju(f.sendRelMs))&&Ve(f,"completeRelMs")&&ju(f.completeRelMs)&&Ve(f,"sent")&&typeof f.sent=="boolean"&&Ve(f,"compactBytes")&&(f.compactBytes===null||nt(f.compactBytes))&&Ve(f,"expectedBucket")&&(f.expectedBucket===null||nt(f.expectedBucket))&&Ve(f,"bodyBytes")&&(f.bodyBytes===null||nt(f.bodyBytes))&&Ve(f,"paddingValid")&&(f.paddingValid===null||typeof f.paddingValid=="boolean")&&Ve(f,"responseBytes")&&(f.responseBytes===null||nt(f.responseBytes))&&Ve(f,"httpStatus")&&(f.httpStatus===null||nt(f.httpStatus)&&f.httpStatus>=100&&f.httpStatus<=599)&&Ve(f,"rpcOk")&&(f.rpcOk===null||typeof f.rpcOk=="boolean")&&Ve(f,"failureStage")&&(f.failureStage===null||typeof f.failureStage=="string"&&vb.has(f.failureStage)))){w.push(`Attempt #${U+1} missing required key(s) or has invalid structural fields`);continue}const I=`${A.flow}:${A.runIndex}:${A.batchIndex}`,Y=`${A.flow}:${A.runIndex}`,le=Z.get(I)??[];le.push(A),Z.set(I,le);let me=be.get(A.flow);me||(me=new Set,be.set(A.flow,me)),me.add(A.runIndex);let W=Me.get(Y);W||(W=new Set,Me.set(Y,W)),W.add(A.batchIndex),re&&(A.requestedJitterMs<y||A.requestedJitterMs>V)&&w.push(`Attempt #${U+1} (${I}#${A.attemptIndex}) requestedJitterMs=${A.requestedJitterMs} outside configured jitterTargetMs [${y}..${V}]`),A.requestedJitterMs>0&&A.actualJitterMs<=0&&w.push(`Attempt #${U+1} (${I}#${A.attemptIndex}) requestedJitterMs=${A.requestedJitterMs} ms but recorded non-positive actualJitterMs=${A.actualJitterMs} ms`);let F=B.get(A.flow);F||(F=new Map,B.set(A.flow,F));const te=F.get(I);te!==void 0&&te!==A.reads?w.push(`Attempt #${U+1} (${I}) inconsistent reads across retries`):F.set(I,A.reads);const Ye=A.httpStatus!==null&&(A.httpStatus<200||A.httpStatus>=300),ae=A.failureStage!==null||A.rpcOk===!1||Ye;if(ae){let ve=Ae.get(A.flow);ve||(ve=new Set,Ae.set(A.flow,ve)),ve.add(A.runIndex)}if(A.sent){if(ue++,k.set(A.flow,(k.get(A.flow)??0)+1),A.bodyBytes===null||A.compactBytes===null||A.expectedBucket===null||A.paddingValid===null)$.push(`Attempt #${U+1} missing body-byte measurement`),q=!1;else if(!nt(A.bodyBytes)||!nt(A.compactBytes)||!nt(A.expectedBucket)||typeof A.paddingValid!="boolean")w.push(`Attempt #${U+1} malformed body-byte fields`),q=!1;else{if(Q.push(A.bodyBytes),A.runIndex===1&&A.attemptIndex===1){const et=xe.get(A.flow)??[];et.push(A.bodyBytes),xe.set(A.flow,et)}const ve=gb(A.compactBytes,oo);(A.expectedBucket!==ve||!A.paddingValid||A.bodyBytes!==A.expectedBucket)&&(w.push(`Attempt #${U+1} invalid padding or bucket (${A.bodyBytes} B vs ${ve} B)`),q=!1)}A.httpStatus===null&&A.failureStage===null&&w.push(`Attempt #${U+1} marked sent=true without httpStatus or failureStage`),Ye?(w.push(`Attempt #${U+1} recorded non-2xx HTTP status (${A.httpStatus})`),A.rpcOk===!0&&w.push(`Attempt #${U+1} contradicts non-2xx HTTP ${A.httpStatus} with rpcOk=true`)):A.httpStatus!==null&&A.rpcOk===null&&A.failureStage===null&&w.push(`Attempt #${U+1} recorded HTTP ${A.httpStatus} without rpcOk or failureStage`),A.rpcOk===!1&&w.push(`Attempt #${U+1} recorded rpcOk=false`),A.failureStage!==null&&(w.push(`Attempt #${U+1} failed at stage "${A.failureStage}"`),A.rpcOk===!0&&w.push(`Attempt #${U+1} contradicts failureStage="${A.failureStage}" with rpcOk=true`))}else ie++,A.bodyBytes!==null&&w.push(`Attempt #${U+1} marked sent=false with non-null bodyBytes`),A.httpStatus!==null&&w.push(`Attempt #${U+1} marked sent=false with non-null httpStatus`),A.rpcOk===!0&&w.push(`Attempt #${U+1} marked sent=false with rpcOk=true`),A.failureStage===null?w.push(`Attempt #${U+1} marked sent=false without failureStage`):w.push(`Attempt #${U+1} unsent failure at stage "${A.failureStage}"`);ae&&H++;const z=A.workerObservation;if(!nn(z)||!nn(z.socketCounts)){w.push(`Attempt #${U+1} missing or malformed workerObservation`),pe++;continue}const oe=z.socketCounts,fe=bb.filter(ve=>!Object.prototype.hasOwnProperty.call(oe,ve)||!nt(oe[ve]));if(fe.length>0){w.push(`Attempt #${U+1} missing or invalid socketCounts key(s): ${fe.join(", ")}`);continue}const de=z;if(!Ve(de,"sawStart")||typeof z.sawStart!="boolean"||!Ve(de,"sawFinal")||typeof z.sawFinal!="boolean"||!Ve(de,"workerCleanExit")||typeof z.workerCleanExit!="boolean"||!Ve(de,"guardBlocks")||!nt(z.guardBlocks)||!Ve(de,"coverage")||z.coverage!=="complete"&&z.coverage!=="partial"&&z.coverage!=="unobserved"){w.push(`Attempt #${U+1} malformed workerObservation flags`);continue}if(Ve(de,"workerThreadId")&&de.workerThreadId!==void 0&&de.workerThreadId!==null&&!fn(de.workerThreadId)){w.push(`Attempt #${U+1} has invalid workerThreadId (${String(de.workerThreadId)}; expected integer >= 1 or null)`);continue}Se+=z.guardBlocks;const D=oe.bypass+oe.unknown;if(ce+=D,D>0&&w.push(`Attempt #${U+1} observed ${D} forbidden socket(s)`),z.guardBlocks>0&&w.push(`Attempt #${U+1} recorded ${z.guardBlocks} LeakGuard block(s)`),z.coverage==="partial"||!z.sawFinal?(pe++,$.push(`Attempt #${U+1} incomplete worker observation (coverage=${z.coverage}, sawFinal=${z.sawFinal})`)):z.coverage==="unobserved"?(pe++,$.push(`Attempt #${U+1} missing worker socket observation`)):!z.sawStart||!z.workerCleanExit?w.push(`Attempt #${U+1} claims coverage="complete" with sawStart=${z.sawStart}, workerCleanExit=${z.workerCleanExit}`):fn(z.workerThreadId)||w.push(`Attempt #${U+1} claims coverage="complete" without valid workerThreadId >= 1 (got ${String(z.workerThreadId)})`),z.coverage==="complete"&&fn(z.workerThreadId)){const ve=De.get(z.workerThreadId);ve!==void 0?w.push(`Attempt #${U+1} reuses duplicate workerThreadId=${z.workerThreadId} already recorded on Attempt #${ve}`):De.set(z.workerThreadId,U+1)}A.sent===!0&&A.httpStatus===200&&A.rpcOk===!0&&z.coverage==="complete"&&(A.responseBytes===0?w.push(`Attempt #${U+1} recorded responseBytes=0 on a successful HTTP 200 JSON-RPC response`):A.responseBytes===null&&$.push(`Attempt #${U+1} missing responseBytes measurement (null) on a successful HTTP 200 JSON-RPC response`))}for(const[U,A]of Z.entries()){const f=[...A].sort((M,I)=>M.attemptIndex-I.attemptIndex);for(let M=0;M<f.length;M++)if(f[M].attemptIndex!==M+1){$.push(`Attempt sequence gap or duplicate in ${U}`);break}if(f.length>1)for(let M=0;M<f.length-1;M++){const I=f[M];I.rpcOk===!0&&I.failureStage===null&&w.push(`Batch ${U} retried after passing attempt #${I.attemptIndex}`)}}let _e=0,K=0;const T=["wallet_metadata_shield","defi_quote_simulation","contract_safety_agent"];for(const U of T){const A=X.flows[U];if(!nn(A)||!Array.isArray(A.succeededDurationsMs)||!fn(A.runsRequested)||!nt(A.runsSucceeded)||!nt(A.runsFailed)||!nt(A.runsAborted)){w.push(`Flow ${U} summary malformed`);continue}const f=A.runsSucceeded+A.runsFailed+A.runsAborted;f!==A.runsRequested&&w.push(`Flow ${U} run count mismatch (${A.runsSucceeded}+${A.runsFailed}+${A.runsAborted}=${f} != ${A.runsRequested})`);const M=Sb(A.succeededDurationsMs);(A.p50Ms!==M.p50Ms||A.p95Ms!==M.p95Ms||A.deltaMs!==M.deltaMs)&&w.push(`Flow ${U} percentiles do not match succeededDurationsMs`),(!ju(A.runsSucceeded)||A.runsSucceeded!==A.succeededDurationsMs.length)&&w.push(`Flow ${U} runsSucceeded mismatch`);const I=B.get(U);let Y=0;if(I)for(const Ye of I.values())Y+=Ye;const le=k.get(U)??0;_e+=Y,K+=le,A.uniqueBatchReads!==Y&&w.push(`Flow ${U} uniqueBatchReads mismatch (${A.uniqueBatchReads} vs ${Y})`),A.attemptPostCount!==le&&w.push(`Flow ${U} attemptPostCount mismatch (${A.attemptPostCount} vs ${le})`);const me=be.get(U)??new Set,W=db[U],F=Ae.get(U)??new Set;let te=0;for(const Ye of me){Ye>A.runsRequested&&w.push(`Flow ${U} observed runIndex ${Ye} exceeds runsRequested (${A.runsRequested})`);const z=[...Me.get(`${U}:${Ye}`)??new Set].sort((fe,de)=>fe-de);let oe=z.length>0;for(let fe=0;fe<z.length;fe++)if(z[fe]!==fe+1){oe=!1;break}oe||w.push(`Flow ${U} run #${Ye} has non-contiguous batchIndex sequence [${z.join(",")}] (expected contiguous 1..${W})`),z.some(fe=>fe>W)&&w.push(`Flow ${U} run #${Ye} recorded batchIndex exceeding expected ${W} ([${z.join(",")}])`),oe&&z.length===W?te++:!F.has(Ye)&&z.length!==W&&w.push(`Flow ${U} run #${Ye} recorded ${z.length}/${W} expected batches ([${z.join(",")}])`)}A.runsSucceeded>0&&me.size<A.runsSucceeded&&w.push(`Flow ${U} claims runsSucceeded=${A.runsSucceeded} with only ${me.size} run(s) recorded`),A.runsSucceeded>0&&te<A.runsSucceeded&&w.push(`Flow ${U} claims runsSucceeded=${A.runsSucceeded} but only ${te} run(s) have complete contiguous batches 1..${W}`),(A.runsFailed>0||A.runsAborted>0)&&ue>0&&w.push(`Flow ${U} recorded non-zero failures/aborts (failed=${A.runsFailed}, aborted=${A.runsAborted})`)}ue===0&&$.push("Zero sent samples recorded");const j=Q.length>0?Math.max(...Q)-Math.min(...Q):null,G=ue>0&&Q.length===ue&&q&&Q.every(U=>U===oo),ge=w.length>0?"FAIL":$.length>0?"UNKNOWN":"PASS",we=R===ge;we||L.push(`File claims ${R} but independent recomputation yields ${ge}`),L.push(...w,...$);const Xe=T.filter(U=>(xe.get(U)?.length??0)>0).map(U=>({flow:U,bodyBytes:xe.get(U)}));return{ok:!0,document:X,computedVerdict:ge,claimedVerdict:R,consistentWithClaim:we,sentAttempts:ue,unsentAttempts:ie,totalUniqueBatchReads:_e,totalAttemptPosts:K,allSent4096ZeroSpread:G,bodySizeSpreadBytes:j,forbiddenSocketCount:ce,totalGuardBlocks:Se,partialCoverageCount:pe,priorFailureCount:H,issues:L,flowDistinguishabilityInputs:Xe}}const mh=wh,Ch=JSON.parse(wh),Nb=zu(Ch),no=Ch,mo=Ah,Eb=fo(Ah,{expectedParentSha256:ct}),_b=Th,xo=xb(Th,ct),hl=xo.document,tn={localReview:hb,hardened:pb};function wb({wallet:i,timestamp:d,browserSessionGuardBlocks:h=0}){const[o,_]=ne.useState("saved"),[E,R]=ne.useState("WBNB"),[X,w]=ne.useState(5e3),[$,L]=ne.useState(0),[y,V]=ne.useState(0),re=ne.useRef(null);ne.useEffect(()=>{if(re.current!==null){const q=Math.max(0,h-re.current);q>0&&V(Z=>Z+q),re.current=null}},[$,h]);const ue=ne.useMemo(()=>o==="saved"?cb(i,d):rb,[o,i,d]),ie=ne.useMemo(()=>ob(ue,E,X),[ue,E,X]),ce=()=>{re.current=h,L(q=>q+1)},Se=q=>{_(q),ce()},pe=q=>{R(q),ce()},H=q=>{w(q),ce()},Q=xo.ok&&hl?`Saved Node proof: ${hl.postSelectionExtraRpcCalls} post-fetch RPCs across ${hl.combinationsEvaluated} combinations`:"Saved Node proof: validation failed";return c.jsxs("section",{className:"local-review-panel","aria-label":"Offline post-fetch asset review",children:[c.jsxs("div",{className:"local-review-head",children:[c.jsx("h3",{className:"local-review-title",children:"Offline Asset Review"}),c.jsxs("span",{className:"local-zero-badge tabular",role:"status",children:["Current browser session: ",$," local switches, ",y," browser-guard RPC blocks"]})]}),c.jsx("p",{className:"local-review-proof-note tabular",children:Q}),c.jsxs("div",{className:"local-review-source-row",role:"group","aria-label":"Snapshot source",children:[c.jsx("button",{type:"button",className:o==="saved"?"run-pill run-pill-active":"run-pill","aria-pressed":o==="saved",onClick:()=>Se("saved"),children:"Saved Snapshot"}),c.jsx("button",{type:"button",className:o==="synthetic"?"run-pill run-pill-active":"run-pill","aria-pressed":o==="synthetic",onClick:()=>Se("synthetic"),children:"Synthetic Approval Case"})]}),c.jsx("div",{className:"local-asset-row",role:"group","aria-label":"Select asset offline",children:ub.map(q=>c.jsx("button",{type:"button",className:E===q?"local-chip local-chip-active":"local-chip","aria-pressed":E===q,onClick:()=>pe(q),children:q},q))}),c.jsxs("div",{className:"local-threshold-row",role:"group","aria-label":"Allowance risk threshold",children:[c.jsx("span",{className:"local-threshold-label",children:"Threshold"}),c.jsx("div",{className:"run-pills",children:sb.map(q=>c.jsxs("button",{type:"button",className:X===q?"run-pill run-pill-active":"run-pill","aria-pressed":X===q,onClick:()=>H(q),children:[q/100,"%"]},q))})]}),c.jsxs("dl",{className:"local-review-summary",children:[c.jsxs("div",{className:"local-review-row",children:[c.jsx("dt",{children:"Asset verdict"}),c.jsx("dd",{className:ie.flagged?"local-verdict-warn":"local-verdict-ok",children:ie.statusLabel})]}),c.jsxs("div",{className:"local-review-row",children:[c.jsx("dt",{children:"Balance / Allowance"}),c.jsxs("dd",{className:"tabular",children:[di(ie.balance)," / ",fb(ie.allowance)]})]}),c.jsxs("div",{className:"local-review-row",children:[c.jsx("dt",{children:"Snapshot metadata"}),c.jsxs("dd",{className:"tabular",children:["Block ",Ru(ue.blockNumber),", ",ue.sourceLabel]})]}),c.jsxs("div",{className:"local-review-row",children:[c.jsx("dt",{children:"Timestamp"}),c.jsx("dd",{className:"tabular",children:ue.timestamp})]})]}),c.jsx("p",{className:"local-review-reason",children:ie.reason}),c.jsx("p",{className:"local-review-tradeoff",children:ib})]})}const ja=Object.freeze(["fetch","XHR","sendBeacon","EventSource"]),lo=60,Ab=Object.freeze(["bsc-rpc.publicnode.com","opbnb-mainnet-rpc.bnbchain.org","bsc-dataseed.bnbchain.org","bsc-dataseed1.bnbchain.org","bsc-dataseed2.bnbchain.org","bsc-dataseed1.defibit.io","bsc-dataseed1.ninicoin.io","opbnb-rpc.publicnode.com"]),ql=Object.freeze(["https://bsc-rpc.publicnode.com/","https://opbnb-mainnet-rpc.bnbchain.org/"]);function Ba(i=ql.length){return{overall:"not_run",targets:[],blockedCalls:0,unsupportedCalls:0,errorCalls:0,totalChecks:i*ja.length,maxDecisionMs:null,apiStates:{fetch:"not_run",XHR:"not_run",sendBeacon:"not_run",EventSource:"not_run"}}}function hh(i,d){if(d.status==="verified")return i;const h=i.targets.length>0?i.targets.length:ql.length;return Ba(h)}function hi(i){return i.trim().toLowerCase().replace(/\.+$/,"")}function No(i){return!i||i.includes("..")?!1:/^(\[[0-9a-f:]+\]|[a-z0-9.-]+)$/.test(i)}function ku(i){return typeof i=="string"?i:i instanceof URL?i.href:typeof Request<"u"&&i instanceof Request?i.url:String(i??"")}function Bu(i,d="https://veilrpc.local/"){try{const h=ku(i).trim();if(!h)return null;const o=new URL(h,d);if(o.protocol!=="http:"&&o.protocol!=="https:"&&o.protocol!=="ws:"&&o.protocol!=="wss:")return null;const _=hi(o.hostname);return No(_)?_:null}catch{return null}}function Eo(i){const d=i.trim();if(!d||d.length>240||/[<>"'`\s]/.test(d)||d.startsWith("/")||d.startsWith("./")||d.startsWith("../"))return null;try{const o=/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(d)?d:"https://"+d,_=new URL(o);if(_.protocol!=="http:"&&_.protocol!=="https:")return null;const E=hi(_.hostname);return!E||!E.includes(".")||!No(E)?null:_.href}catch{return null}}function ho(i){const d=Eo(i);if(!d)return null;try{const h=hi(new URL(d).hostname);return No(h)?h:null}catch{return null}}function Tb(i){return/^0x[0-9a-fA-F]{40}$/.test(i.trim())}let ph=0;function Mb(i,d,h,o){ph+=1;const _=Math.max(0,performance.now()-o);return{id:`br-${ph}-${Math.round(o*1e3)}`,event:"bypass-blocked",api:i,host:d,url:h,decisionMs:Number(_.toFixed(4)),timestamp:new Date().toISOString()}}function Cb(i=globalThis,d=[]){const h=new Set(Ab.map(hi)),o=new Set;for(const H of d){const Q=ho(H);Q&&o.add(Q)}const _=[];let E=0;const R=new Set,X=()=>i.location?.href??"https://veilrpc.local/",w=H=>H!==null&&(h.has(H)||o.has(H)),$=(H,Q,q,Z)=>{const B=Mb(H,Q,q,Z);E+=1,_.unshift(B),_.length>lo&&(_.length=lo);for(const k of R)k(B);return B},L=i.fetch;if(typeof L=="function"){const H=(Q,q)=>{const Z=performance.now(),B=ku(Q),k=Bu(Q,X());if(w(k)){const xe=$("fetch",k,B,Z);return Promise.reject(Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [fetch]: ${k}`),{receipt:xe,code:"VEILRPC_BYPASS_BLOCKED"}))}return L.call(i,Q,q)};i.fetch=H}const y=i.XMLHttpRequest,V=y?.prototype?.open;if(y?.prototype&&typeof V=="function"){const H=function(Q,q,Z,B,k){const xe=performance.now(),be=ku(q),Me=Bu(q,X());if(w(Me)){const Ae=$("XHR",Me,be,xe);throw Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [XHR]: ${Me}`),{receipt:Ae,code:"VEILRPC_BYPASS_BLOCKED"})}return V.call(this,Q,q,Z??!0,B??null,k??null)};y.prototype.open=H}const re=i.navigator,ue=re?.sendBeacon;re&&typeof ue=="function"&&(re.sendBeacon=(H,Q)=>{const q=performance.now(),Z=ku(H),B=Bu(H,X());return w(B)?($("sendBeacon",B,Z,q),!1):ue.call(re,H,Q)});const ie=i.EventSource;if(typeof ie=="function"){const H=function(Q,q){const Z=performance.now(),B=ku(Q),k=Bu(Q,X());if(w(k)){const xe=$("EventSource",k,B,Z);throw Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [EventSource]: ${k}`),{receipt:xe,code:"VEILRPC_BYPASS_BLOCKED"})}return new ie(Q,q)};H.prototype=ie.prototype,Object.defineProperties(H,{CONNECTING:{value:ie.CONNECTING??0},OPEN:{value:ie.OPEN??1},CLOSED:{value:ie.CLOSED??2}}),i.EventSource=H}const ce=async(H="https://bsc-rpc.publicnode.com/",Q=ja)=>{const q=Eo(H);if(!q)throw new Error("Invalid probe target URL");const Z=Bu(q,X());if(!Z||!w(Z))throw new Error("Target host is not in the fail-closed deny list");const B=[...new Set(Q)],k=[];for(const K of B)if(K==="fetch"){if(typeof i.fetch!="function"){k.push({api:K,targetHost:Z,targetUrl:q,status:"unsupported",receipt:null,error:"fetch unavailable in this runtime"});continue}try{await i.fetch(q,{method:"POST",body:'{"jsonrpc":"2.0","method":"eth_blockNumber","id":1}'}),k.push({api:K,targetHost:Z,targetUrl:q,status:"error",receipt:null,error:"Fail-closed breach: fetch was not blocked"})}catch(T){const j=T;j?.receipt&&j.receipt.api==="fetch"&&j.receipt.host===Z?k.push({api:K,targetHost:Z,targetUrl:q,status:"blocked",receipt:j.receipt,error:null}):k.push({api:K,targetHost:Z,targetUrl:q,status:"error",receipt:null,error:j?.message??"Unexpected fetch failure without guard receipt"})}}else if(K==="XHR"){if(typeof i.XMLHttpRequest!="function"){k.push({api:K,targetHost:Z,targetUrl:q,status:"unsupported",receipt:null,error:"XMLHttpRequest unavailable in this runtime"});continue}try{new i.XMLHttpRequest().open("POST",q,!0),k.push({api:K,targetHost:Z,targetUrl:q,status:"error",receipt:null,error:"Fail-closed breach: XHR.open was not blocked"})}catch(T){const j=T;j?.receipt&&j.receipt.api==="XHR"&&j.receipt.host===Z?k.push({api:K,targetHost:Z,targetUrl:q,status:"blocked",receipt:j.receipt,error:null}):k.push({api:K,targetHost:Z,targetUrl:q,status:"error",receipt:null,error:j?.message??"Unexpected XHR failure without guard receipt"})}}else if(K==="sendBeacon"){if(typeof i.navigator?.sendBeacon!="function"){k.push({api:K,targetHost:Z,targetUrl:q,status:"unsupported",receipt:null,error:"navigator.sendBeacon unavailable in this runtime"});continue}try{const T=E,j=i.navigator.sendBeacon(q,'{"probe":"clearnet-leak"}'),G=_[0]??null;j?k.push({api:K,targetHost:Z,targetUrl:q,status:"error",receipt:null,error:"Fail-closed breach: sendBeacon was not blocked"}):E>T&&G&&G.api==="sendBeacon"&&G.host===Z?k.push({api:K,targetHost:Z,targetUrl:q,status:"blocked",receipt:G,error:null}):k.push({api:K,targetHost:Z,targetUrl:q,status:"error",receipt:null,error:"sendBeacon returned false without producing a guard receipt"})}catch(T){const j=T;k.push({api:K,targetHost:Z,targetUrl:q,status:"error",receipt:null,error:j?.message??"Unexpected sendBeacon error"})}}else if(K==="EventSource"){if(typeof i.EventSource!="function"){k.push({api:K,targetHost:Z,targetUrl:q,status:"unsupported",receipt:null,error:"EventSource unavailable in this runtime"});continue}try{new i.EventSource(q).close?.(),k.push({api:K,targetHost:Z,targetUrl:q,status:"error",receipt:null,error:"Fail-closed breach: EventSource was not blocked"})}catch(T){const j=T;j?.receipt&&j.receipt.api==="EventSource"&&j.receipt.host===Z?k.push({api:K,targetHost:Z,targetUrl:q,status:"blocked",receipt:j.receipt,error:null}):k.push({api:K,targetHost:Z,targetUrl:q,status:"error",receipt:null,error:j?.message??"Unexpected EventSource failure without guard receipt"})}}const xe=k.filter(K=>K.status==="blocked"&&K.receipt!==null),be=xe.length,Me=k.filter(K=>K.status==="unsupported").length,Ae=k.filter(K=>K.status==="error").length,De=xe.length>0?Math.max(...xe.map(K=>K.receipt.decisionMs)):null;let _e;return Ae>0?_e="error":k.length>0&&be===k.length?_e="verified":k.length>0&&Me===k.length?_e="unsupported":_e="partial",{targetHost:Z,targetUrl:q,outcomes:k,blockedCount:be,unsupportedCount:Me,errorCount:Ae,totalChecks:k.length,maxDecisionMs:De,status:_e}};return{blockedHosts:()=>[...h,...o],receipts:()=>[..._],totalSessionBlocks:()=>E,receiptRetentionLimit:lo,addBlockedHost:H=>{const Q=ho(H);return Q?(h.has(Q)||o.add(Q),Q):null},resetCustomHosts:()=>{o.clear()},clearReceipts:()=>{_.length=0,E=0},subscribe:H=>(R.add(H),()=>{R.delete(H)}),simulateLeak:async(H="https://bsc-rpc.publicnode.com/",Q=ja)=>{const q=await ce(H,Q),Z=q.outcomes.find(k=>k.status==="error");if(Z)throw new Error(Z.error??"Fail-closed guard check failed");const B=q.outcomes.map(k=>k.receipt).filter(k=>k!==null);if(B.length===0)throw new Error("No browser egress APIs were available to test");return B},probeTarget:ce,probeMatrix:async(H,Q=ja)=>{const q=[...new Set(H)],Z=[...new Set(Q)],B=[];for(const T of q)B.push(await ce(T,Z));const k=B.reduce((T,j)=>T+j.blockedCount,0),xe=B.reduce((T,j)=>T+j.unsupportedCount,0),be=B.reduce((T,j)=>T+j.errorCount,0),Me=B.reduce((T,j)=>T+j.totalChecks,0),Ae=B.map(T=>T.maxDecisionMs).filter(T=>T!==null),De=Ae.length>0?Math.max(...Ae):null,_e={fetch:"not_run",XHR:"not_run",sendBeacon:"not_run",EventSource:"not_run"};for(const T of ja){const j=B.map(G=>G.outcomes.find(ge=>ge.api===T)).filter(G=>!!G);j.length===0?_e[T]="not_run":j.some(G=>G.status==="error")?_e[T]="error":j.every(G=>G.status==="blocked")?_e[T]="verified":j.every(G=>G.status==="unsupported")?_e[T]="unsupported":_e[T]="partial"}let K;return Me===0?K="not_run":be>0?K="error":k===Me?K="verified":xe===Me?K="unsupported":K="partial",{overall:K,targets:B,blockedCalls:k,unsupportedCalls:xe,errorCalls:be,totalChecks:Me,maxDecisionMs:De,apiStates:_e}},restore:()=>{L&&(i.fetch=L),y?.prototype&&V&&(y.prototype.open=V),re&&ue&&(re.sendBeacon=ue),ie&&(i.EventSource=ie)}}}function Ob(i){return!Array.isArray(i)&&typeof i=="object"&&i!==null&&"outcomes"in i}function jb({proof:i,activeFlow:d,selectedRun:h,onSelectRun:o,onTestBypassHost:_,onResetCustom:E,sha256Hex:R,shaStatus:X,ssotValid:w=!0,browserReceiptCount:$,totalSessionBlocks:L}){const[y,V]=ne.useState("idle"),[re,ue]=ne.useState(""),[ie,ce]=ne.useState(!1),[Se,pe]=ne.useState(null),H=ne.useRef(null),Q=ne.useRef(null),q=ne.useMemo(()=>w?zu(i):{ok:!1,issues:["SSOT validation failed"]},[i,w]),Z=w&&q.ok,B=ne.useMemo(()=>Z?Du(i):null,[Z,i]),k=X??(R===null?"checking":R===ct?"verified":"mismatch"),xe=L??$,be=Z?i.flows[d]:null,Me=be?be.samples.length:0,Ae=Me>0?Math.min(Math.max(0,h),Me-1):0,De=Z?i.flows.wallet_metadata_shield.samples[Ae]??i.flows.wallet_metadata_shield.samples[0]:void 0,_e=Z?i.flows.defi_quote_simulation.samples[Ae]??i.flows.defi_quote_simulation.samples[0]:void 0,K=Z?i.flows.contract_safety_agent.samples[Ae]??i.flows.contract_safety_agent.samples[0]:void 0,T=Z?d==="wallet_metadata_shield"?De?.result?.owner??null:d==="defi_quote_simulation"?_e?.result?.pair??null:K?.result?.[0]?.address??null:null;ne.useEffect(()=>{V("idle")},[T]),ne.useEffect(()=>{y==="manual"&&Q.current&&(Q.current.focus(),Q.current.select())},[y]),ne.useEffect(()=>()=>{H.current!==null&&window.clearTimeout(H.current)},[]);const j=async()=>{if(!T)return;H.current!==null&&(window.clearTimeout(H.current),H.current=null);const Y=navigator.clipboard?.writeText;if(typeof Y!="function"){V("manual");return}try{await Y.call(navigator.clipboard,T),V("copied"),H.current=window.setTimeout(()=>{V("idle"),H.current=null},1800)}catch{V("manual")}},G=async Y=>{const le=Y.trim();if(pe(null),!le){pe({tone:"error",message:"Enter a BSC/opBNB RPC host to test the browser guard, or a 42-character 0x address for format check."});return}if(Tb(le)){pe({tone:"valid",message:`Address format check only: valid EVM address ${pl(le,8,6)}. No live RPC request was sent from this browser.`});return}const me=Eo(le);if(!me){pe({tone:"error",message:"Unrecognized input. Enter an https:// RPC hostname or a 42-character 0x EVM address."});return}ce(!0);try{const W=await _(me),F=ho(me)??le;if(Ob(W)){const te=W.maxDecisionMs!==null?` (max ${_n(W.maxDecisionMs,3)})`:"";W.status==="verified"?pe({tone:"blocked",message:`Browser guard blocked ${W.blockedCount}/${W.totalChecks} APIs to ${F}${te}.`}):W.status==="partial"?pe({tone:"error",message:`Partial browser guard check for ${F}: ${W.blockedCount}/${W.totalChecks} blocked, ${W.unsupportedCount} unsupported${te}.`}):W.status==="unsupported"?pe({tone:"error",message:`Browser guard APIs unsupported in this runtime for ${F} (0/${W.totalChecks} available).`}):pe({tone:"error",message:`Browser guard check failed for ${F}: ${W.errorCount} error(s), ${W.blockedCount}/${W.totalChecks} blocked.`})}else{const te=W.length>0?Math.max(...W.map(Ye=>Ye.decisionMs)):null;pe({tone:W.length===4?"blocked":"error",message:`Browser guard blocked ${W.length}/4 APIs to ${F} (max ${_n(te,3)}).`})}}catch{pe({tone:"error",message:"Could not complete browser guard test for that host."})}finally{ce(!1)}},ge=Y=>{Y.preventDefault(),G(re)},we=()=>{ue(""),pe(null),V("idle"),E()};if(!Z||!B||!be)return c.jsxs("aside",{className:"inspector-surface","aria-label":"BNB Chain Private Inspector",children:[c.jsx("div",{className:"inspector-header",children:c.jsx("h2",{className:"inspector-title",children:"BNB Chain Private Inspector"})}),c.jsxs("div",{className:"inspector-status-banner inspector-status-banner-warn",role:"alert",children:[c.jsx(En,{className:"status-icon"}),c.jsx("span",{children:"SSOT validation failed: saved Node proof cannot be verified"})]}),c.jsx("ul",{className:"invalid-ssot-list",children:q.issues.map((Y,le)=>c.jsx("li",{children:Y},`${le}-${Y}`))})]});const Xe=Z&&i.verdict==="PASS"&&B.isCompletePass&&k==="verified",U=Z&&i.verdict==="PASS"&&B.isCompletePass&&k==="checking",A=k==="verified"?"verified":k==="mismatch"?"SHA-256 mismatch":k==="error"?"hash unavailable":"checking",f=B.flowStats[d],M=xe>0?xe>$?`${xe} session blocks, ${$} recent retained`:`${xe} session blocks`:`${_n(B.maxNodeDecisionMs,2)} Node block`,I=k==="mismatch"?"SSOT SHA-256 mismatch: saved Node proof digest differs from expected":k==="error"?"SSOT SHA-256 unavailable: digest could not be verified in browser":!B.isCompletePass||i.verdict!=="PASS"?`Saved Node run ${i.verdict} (${B.completedFlows}/${B.totalFlows} flows, ${B.unexpectedSockets.length} unexpected sockets)`:U?`Verifying saved Node SSOT SHA-256 digest (${M})`:`Browser Guard Active, 0 Observed Node RPC Leaks (${M})`;return c.jsxs("aside",{className:"inspector-surface","aria-label":"BNB Chain Private Inspector",children:[c.jsxs("div",{className:"inspector-header",children:[c.jsx("h2",{className:"inspector-title",children:"BNB Chain Private Inspector"}),T&&c.jsxs("button",{type:"button",className:"address-chip",onClick:()=>void j(),title:T,"aria-label":`Copy address ${T}`,children:[c.jsx("code",{children:pl(T,6,4)}),y==="copied"?c.jsx(Hv,{className:"chip-icon"}):c.jsx(Dv,{className:"chip-icon"})]})]}),y==="manual"&&T&&c.jsxs("div",{className:"manual-copy-box",role:"status",children:[c.jsx("label",{htmlFor:"manual-address-copy",className:"manual-copy-label",children:"Clipboard unavailable. Select and copy address:"}),c.jsxs("div",{className:"manual-copy-row",children:[c.jsx("input",{ref:Q,id:"manual-address-copy",type:"text",readOnly:!0,className:"manual-copy-input",value:T,onFocus:Y=>Y.currentTarget.select()}),c.jsx("button",{type:"button",className:"preset-link",onClick:()=>V("idle"),children:"Done"})]})]}),c.jsxs("div",{className:"run-selector",role:"group","aria-label":"Saved Node audit run selector",children:[c.jsxs("span",{className:"run-label",children:["Saved Node run (",f.completed,"/",i.targetRuns,")"]}),c.jsx("div",{className:"run-pills",children:be.samples.map((Y,le)=>c.jsxs("button",{type:"button",className:Ae===le?"run-pill run-pill-active":"run-pill","aria-pressed":Ae===le,onClick:()=>o(le),title:Y.error?`Run ${le+1} error: ${Y.error}`:`Saved Node run ${le+1}`,children:["Run ",le+1]},le))})]}),d==="wallet_metadata_shield"&&(De?.result?c.jsxs(c.Fragment,{children:[c.jsxs("dl",{className:"metric-list",children:[c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"BNB Balance"}),c.jsxs("dd",{className:"tabular",children:[ro(De.result.nativeWei,18,4)," BNB"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"BEP-20 Risk Allowances"}),c.jsxs("dd",{className:"tabular",children:[De.result.assets.filter(Y=>Y.risk!=="none").length," Risk (",De.result.assets.length," checked)"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Block # (BSC 56)"}),c.jsx("dd",{className:"tabular",children:Ru(De.result.blockNumber)})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Nym Latency (p50 / p95)"}),c.jsxs("dd",{className:"tabular",children:[At(i.flows.wallet_metadata_shield.p50Ms)," / ",At(i.flows.wallet_metadata_shield.p95Ms)]})]}),c.jsx("div",{className:"token-strip","aria-label":"Checked BEP-20 tokens",children:De.result.assets.map(Y=>c.jsxs("div",{className:"token-item",children:[c.jsx("span",{className:"token-symbol",children:Y.symbol}),c.jsx("span",{className:"token-val tabular",children:di(Y.balance)})]},Y.symbol))})]}),c.jsx(wb,{wallet:De.result,timestamp:i.timestamp,browserSessionGuardBlocks:xe})]}):c.jsxs("p",{className:"tester-feedback tester-feedback-error",role:"status",children:["Saved Wallet Shield sample unavailable",De?.error?`: ${De.error}`:"."]})),d==="defi_quote_simulation"&&(_e?.result?c.jsxs("dl",{className:"metric-list",children:[c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Swap Quote (0.01 WBNB)"}),c.jsxs("dd",{className:"tabular",children:[ro(_e.result.typedData.message.amountOut,18,4)," USDT"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Pool Reserves"}),c.jsxs("dd",{className:"tabular",children:[di(_e.result.reserveWBNB)," WBNB / ",di(_e.result.reserveUSDT)," USDT"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Latest-State Gas Est. & EIP-712"}),c.jsxs("dd",{className:"tabular",children:[Number(_e.result.quoteGasAtLatest).toLocaleString("en-US")," gas (latest, unsigned)"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Block # (BSC 56)"}),c.jsx("dd",{className:"tabular",children:Ru(_e.result.blockNumber)})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Nym Latency (p50 / p95)"}),c.jsxs("dd",{className:"tabular",children:[At(i.flows.defi_quote_simulation.p50Ms)," / ",At(i.flows.defi_quote_simulation.p95Ms)]})]})]}):c.jsxs("p",{className:"tester-feedback tester-feedback-error",role:"status",children:["Saved DeFi Quote sample unavailable",_e?.error?`: ${_e.error}`:"."]})),d==="contract_safety_agent"&&(K?.result?c.jsxs("dl",{className:"metric-list",children:[c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"BSC WBNB (Chain 56)"}),c.jsxs("dd",{className:"tabular",children:[K.result[0].codeBytes.toLocaleString("en-US")," B, ",K.result[0].counts.Transfer," Transfer"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"opBNB WBNB (Chain 204)"}),c.jsxs("dd",{className:"tabular",children:[K.result[1].codeBytes.toLocaleString("en-US")," B, ",K.result[1].counts.Transfer," Transfer"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Implementation Slot (BSC / opBNB)"}),c.jsxs("dd",{children:[K.result[0].implementation??"None"," / ",K.result[1].implementation??"None"]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Snapshot Blocks"}),c.jsxs("dd",{className:"tabular",children:[Ru(K.result[0].blockNumber)," / ",Ru(K.result[1].blockNumber)]})]}),c.jsxs("div",{className:"metric-row",children:[c.jsx("dt",{children:"Nym Latency (p50 / p95)"}),c.jsxs("dd",{className:"tabular",children:[At(i.flows.contract_safety_agent.p50Ms)," / ",At(i.flows.contract_safety_agent.p95Ms)]})]})]}):c.jsxs("p",{className:"tester-feedback tester-feedback-error",role:"status",children:["Saved Contract Agent sample unavailable",K?.error?`: ${K.error}`:"."]})),c.jsxs("div",{className:Xe?"inspector-status-banner":U?"inspector-status-banner inspector-status-banner-neutral":"inspector-status-banner inspector-status-banner-warn",children:[Xe?c.jsx(uo,{className:"status-icon"}):U?c.jsx(bo,{className:"status-icon"}):c.jsx(En,{className:"status-icon"}),c.jsx("span",{children:I})]}),c.jsxs("form",{className:"tester-form",onSubmit:ge,noValidate:!0,children:[c.jsx("label",{htmlFor:"custom-guard-input",className:"tester-label",children:"Test browser leak guard host or 0x format"}),c.jsxs("div",{className:"tester-controls",children:[c.jsx("input",{id:"custom-guard-input",type:"text",className:"tester-input",value:re,onChange:Y=>ue(Y.target.value),placeholder:"bsc-dataseed.bnbchain.org or 0x...",autoComplete:"off",spellCheck:!1}),c.jsx("button",{type:"submit",className:"btn-secondary",disabled:ie,children:ie?"Testing":"Test Guard"})]}),c.jsxs("div",{className:"preset-row",children:[c.jsx("button",{type:"button",className:"preset-link",onClick:()=>{ue("https://bsc-dataseed.bnbchain.org"),G("https://bsc-dataseed.bnbchain.org")},children:"BSC Dataseed"}),c.jsx("button",{type:"button",className:"preset-link",onClick:()=>{ue("https://opbnb-mainnet-rpc.bnbchain.org"),G("https://opbnb-mainnet-rpc.bnbchain.org")},children:"opBNB RPC"}),(Se!==null||xe>0||re.length>0)&&c.jsx("button",{type:"button",className:"preset-link preset-reset",onClick:we,children:"Reset"})]}),Se&&c.jsx("p",{className:`tester-feedback tester-feedback-${Se.tone}`,role:"status",children:Se.message})]}),c.jsxs("details",{className:"scope-details",children:[c.jsxs("summary",{className:"scope-summary",children:[c.jsx("span",{children:"Clearnet Exceptions & Scope"}),c.jsx(vo,{className:"disclosure-chevron"})]}),c.jsxs("div",{className:"scope-body",children:[c.jsxs("p",{children:["Pre-tunnel bootstrap exceptions (setup phase before Sphinx tunnel forms): Nym directory (",c.jsx("code",{children:B.setupDirectorySockets.join(", ")||"none"}),") and entry gateway (",c.jsx("code",{children:B.setupGatewaySockets.join(", ")||"none"}),")."]}),c.jsxs("p",{children:["Post-run IP comparison (baseline phase after all shielded BNB flows complete): direct echo (",c.jsx("code",{children:B.postRunBaselineSockets.join(", ")||"none"}),")",i.ip?` measured ${At(i.ip.directMs)} direct vs ${At(i.ip.viaNymMs)} single Nym run (n=1).`:"."]}),c.jsxs("p",{children:["Saved Node audit targeted ",c.jsxs("code",{children:["n=",i.targetRuns]})," per flow (",B.completedFlows,"/",B.totalFlows," completed; for n=3, ",c.jsx("code",{children:"p95"})," equals the maximum). Direct BSC/opBNB RPC baselines were blocked fail-closed. Empty EIP-1967 slots and 2-block log windows do not establish complete contract safety. SSOT SHA-256:"," ",c.jsx("code",{children:R?pl(R,10,8):"unavailable"})," (",A,")."]})]})]})]})}function ao(i,d,h){const o=new Blob([d],{type:h}),_=URL.createObjectURL(o),E=document.createElement("a");return E.href=_,E.download=i,document.body.appendChild(E),E.click(),E.remove(),window.setTimeout(()=>URL.revokeObjectURL(_),1e3),o.size}function Bb(i){switch(i){case"verified":return"Verified";case"partial":return"Partial";case"unsupported":return"Unsupported";case"error":return"Error";default:return"Not Run"}}function Rb({open:i,onClose:d,proof:h,rawProofJson:o,rawHardenedJson:_=mo,browserReceipts:E,sha256Hex:R,shaStatus:X,hardenedShaVerification:w,localReviewShaVerification:$,ssotValid:L=!0,totalSessionBlocks:y,matrixStatus:V,lastTargetReport:re=null}){const ue=ne.useRef(null),ie=ne.useRef(0),[ce,Se]=ne.useState(null),[pe,H]=ne.useState("body-size-only"),[Q,q]=ne.useState({status:"idle"}),Z=ne.useMemo(()=>_===mo?Eb:fo(_),[_]),B=Q.status==="loaded"?Q.evalResult:Q.status==="idle"?Z:null,k=B?.flowDistinguishabilityInputs??[],xe=ne.useMemo(()=>dh(k,"body-size-only"),[k]),be=ne.useMemo(()=>dh(k,"with-request-count"),[k]),Me=pe==="body-size-only"?xe:be,Ae=[{mode:"body-size-only",label:`Body Size Only (${xe.label})`},{mode:"with-request-count",label:`Request Count Included (${be.label})`}],De=async D=>{const ve=D.target.files?.[0];if(D.target.value="",!ve)return;const et=++ie.current;q({status:"pending",filename:ve.name});try{const Fe=await ve.arrayBuffer();if(ie.current!==et)return;const Xt=await _h(Fe);if(ie.current!==et)return;const St=new TextDecoder("utf-8").decode(Fe),Vl=fo(St);q({status:"loaded",filename:ve.name,raw:St,sha256:Xt,evalResult:Vl})}catch(Fe){if(ie.current!==et)return;q({status:"error",filename:ve.name,error:Fe instanceof Error?Fe.message:"Unable to read uploaded file"})}},_e=()=>{ie.current+=1,q({status:"idle"})},K=ne.useMemo(()=>L?zu(h):{ok:!1,issues:["SSOT validation failed"]},[h,L]),T=L&&K.ok,j=ne.useMemo(()=>T?Du(h):null,[T,h]),G=X??(R===null?"checking":R===ct?"verified":"mismatch"),ge=y??E.length,we=V??Ba();ne.useEffect(()=>{const D=ue.current;D&&(i&&!D.open?D.showModal():!i&&D.open&&D.close())},[i]),ne.useEffect(()=>{const D=ue.current;if(!D)return;const ve=()=>{d()};D.addEventListener("close",ve);const et=typeof HTMLDialogElement<"u"&&!("closedBy"in HTMLDialogElement.prototype),Fe=Xt=>{if(Xt.target!==D)return;const St=D.getBoundingClientRect();St.top<=Xt.clientY&&Xt.clientY<=St.top+St.height&&St.left<=Xt.clientX&&Xt.clientX<=St.left+St.width||D.close()};return et&&D.addEventListener("click",Fe),()=>{D.removeEventListener("close",ve),et&&D.removeEventListener("click",Fe)}},[d]);const Xe=!!(T&&j&&h.verdict==="PASS"&&j.isCompletePass&&G==="verified"),U=!!(T&&j&&h.verdict==="PASS"&&j.isCompletePass&&G==="checking"),A=Xe,f=w?.status??"checking",M=$?.status??"checking",I=!!(Q.status==="idle"&&Z.ok&&Z.consistentWithClaim&&Z.computedVerdict==="PASS"&&f==="verified"),Y=vh(we,re),le=Y.apiStates,me=Y.bannerTone,W=Y.bannerText,F=()=>{if(!A||!T)return;const D=nb(h,E,R,{totalSessionBlocks:ge,shaStatus:G,matrixStatus:we,lastTargetReport:re}),ve=ao("ROUTING_REPORT.md",D,"text/markdown;charset=utf-8");Se(`Prepared ROUTING_REPORT.md (combined Node + browser, ${ve.toLocaleString("en-US")} B)`)},te=()=>{if(!A||!T)return;const D=ao("routing_proof.json",o,"application/json;charset=utf-8");Se(`Prepared routing_proof.json (verbatim Node SSOT, ${D.toLocaleString("en-US")} B)`)},Ye=()=>{if(!I)return;const D=ao("hardened.json",_,"application/json;charset=utf-8");Se(`Prepared hardened.json (verbatim offline hardened receipt, ${D.toLocaleString("en-US")} B)`)};if(!T||!j)return c.jsx("dialog",{ref:ue,className:"report-dialog","aria-labelledby":"routing-report-title",closedby:"any",children:c.jsxs("div",{className:"report-sheet",children:[c.jsxs("div",{className:"report-top",children:[c.jsxs("div",{className:"report-brand-row",children:[c.jsx(Ra,{className:"brand-icon-sm"}),c.jsx("span",{className:"report-brand-name",children:"VeilRPC"})]}),c.jsx("button",{type:"button",className:"dialog-close-btn",onClick:()=>ue.current?.close(),"aria-label":"Close routing report",children:c.jsx(sh,{className:"close-icon"})})]}),c.jsx("h2",{id:"routing-report-title",className:"report-heading",children:"Saved Node Audit & Browser Guard Report"}),c.jsxs("div",{className:"proof-banner proof-banner-warn",role:"alert",children:[c.jsx(En,{className:"banner-icon"}),c.jsx("span",{children:"Fail-closed: saved Node SSOT proof failed structural validation."})]}),c.jsx("ul",{className:"invalid-ssot-list",children:K.issues.map((D,ve)=>c.jsx("li",{children:D},`${ve}-${D}`))}),c.jsxs("div",{className:"report-actions",children:[c.jsxs("button",{type:"button",className:"btn-dark",onClick:F,disabled:!0,children:[c.jsx(uh,{className:"btn-icon"}),c.jsx("span",{children:"Export Combined MD"})]}),c.jsx("button",{type:"button",className:"btn-secondary",onClick:te,disabled:!0,children:c.jsx("span",{children:"Export Node SSOT JSON"})}),c.jsx("span",{className:"download-note download-note-warn",role:"status",children:"Verified exports paused until SSOT integrity and PASS verdict succeed."})]})]})});const ae=Math.max(h.ip?.viaNymMs??0,h.flows.wallet_metadata_shield.p95Ms??0,h.flows.defi_quote_simulation.p95Ms??0,h.flows.contract_safety_agent.p95Ms??0,1),z=D=>!D||D<=0?0:Math.min(1,Math.max(.02,D/ae)),oe=[{name:"Flow 1: Wallet Shield",p50:h.flows.wallet_metadata_shield.p50Ms,p95:h.flows.wallet_metadata_shield.p95Ms,completed:j.flowStats.wallet_metadata_shield.completed},{name:"Flow 2: DeFi Quote",p50:h.flows.defi_quote_simulation.p50Ms,p95:h.flows.defi_quote_simulation.p95Ms,completed:j.flowStats.defi_quote_simulation.completed},{name:"Flow 3: Contract Agent",p50:h.flows.contract_safety_agent.p50Ms,p95:h.flows.contract_safety_agent.p95Ms,completed:j.flowStats.contract_safety_agent.completed}],fe=j.observedChains.length>0?j.observedChains.map(D=>D==="bsc"?"BSC":"opBNB").join(" + "):"No RPC chains",de=G==="verified"?"verified match":G==="mismatch"?"SHA-256 MISMATCH":G==="error"?"hash error":"checking";return c.jsx("dialog",{ref:ue,className:"report-dialog","aria-labelledby":"routing-report-title",closedby:"any",children:c.jsxs("div",{className:"report-sheet",children:[c.jsxs("div",{className:"report-top",children:[c.jsxs("div",{className:"report-brand-row",children:[c.jsx(Ra,{className:"brand-icon-sm"}),c.jsx("span",{className:"report-brand-name",children:"VeilRPC"})]}),c.jsx("button",{type:"button",className:"dialog-close-btn",onClick:()=>ue.current?.close(),"aria-label":"Close routing report",children:c.jsx(sh,{className:"close-icon"})})]}),c.jsx("h2",{id:"routing-report-title",className:"report-heading",children:"Saved Node Audit & Browser Guard Report"}),c.jsxs("div",{className:"kpi-pill-row",children:[c.jsxs("span",{className:Xe?"kpi-pill kpi-pill-emerald":U?"kpi-pill":"kpi-pill kpi-pill-warn",children:[Xe?c.jsx(uo,{className:"kpi-icon"}):U?c.jsx(bo,{className:"kpi-icon"}):c.jsx(En,{className:"kpi-icon"}),c.jsx("span",{children:Xe?`${j.completedFlows}/${j.totalFlows} Flows Shielded, ${j.unexpectedSockets.length} Observed Node Leaks`:U?`${j.completedFlows}/${j.totalFlows} Flows (verifying SHA-256)`:`${j.completedFlows}/${j.totalFlows} Flows (${h.verdict}, ${de})`})]}),c.jsx("span",{className:"kpi-pill",children:h.ip?j.ipDifferent?"Clearnet ≠ Exit IP":"Clearnet == Exit IP":"No IP Echo"}),c.jsxs("span",{className:"kpi-pill tabular",children:[_n(j.maxNodeDecisionMs,2)," Node Block"]}),c.jsx("span",{className:"kpi-pill",children:fe})]}),c.jsxs("section",{className:"report-section","aria-label":"Saved Node latency measurements",children:[c.jsxs("div",{className:"section-head-row",children:[c.jsxs("h3",{className:"section-title",children:["Saved Node Latency (target n=",h.targetRuns," per flow)"]}),c.jsxs("div",{className:"chart-legend",children:[c.jsxs("span",{className:"legend-item",children:[c.jsx("span",{className:"legend-swatch swatch-clearnet","aria-hidden":"true"}),c.jsx("span",{children:"Clearnet"})]}),c.jsxs("span",{className:"legend-item",children:[c.jsx("span",{className:"legend-swatch swatch-single","aria-hidden":"true"}),c.jsx("span",{children:"Nym single run"})]}),c.jsxs("span",{className:"legend-item",children:[c.jsx("span",{className:"legend-swatch swatch-p50","aria-hidden":"true"}),c.jsx("span",{children:"Nym p50"})]}),c.jsxs("span",{className:"legend-item",children:[c.jsx("span",{className:"legend-swatch swatch-p95","aria-hidden":"true"}),c.jsx("span",{children:"Nym p95 (max)"})]})]})]}),c.jsxs("div",{className:"chart-rows",children:[h.ip&&c.jsxs("div",{className:"chart-row",children:[c.jsxs("div",{className:"chart-label",children:["IP Echo (",h.ip.host,", n=1)"]}),c.jsxs("div",{className:"chart-bars",children:[c.jsx("div",{className:"bar-track",children:c.jsx("div",{className:"bar-fill bar-clearnet",style:{transform:`scaleX(${z(h.ip.directMs)})`}})}),c.jsx("div",{className:"bar-track",children:c.jsx("div",{className:"bar-fill bar-single",style:{transform:`scaleX(${z(h.ip.viaNymMs)})`}})})]}),c.jsxs("div",{className:"chart-figures tabular",children:[c.jsxs("span",{className:"fig-muted",children:[At(h.ip.directMs)," clearnet"]}),c.jsxs("span",{className:"fig-primary",children:[At(h.ip.viaNymMs)," Nym (single run)"]})]})]}),oe.map(D=>c.jsxs("div",{className:"chart-row",children:[c.jsx("div",{className:"chart-label",children:D.name}),c.jsxs("div",{className:"chart-bars",children:[c.jsx("div",{className:"bar-track bar-track-blocked",title:"Direct clearnet RPC intentionally blocked fail-closed",children:c.jsx("span",{className:"bar-blocked-label",children:"Direct clearnet RPC blocked"})}),c.jsxs("div",{className:"bar-track",children:[c.jsx("div",{className:"bar-fill bar-p95",style:{transform:`scaleX(${z(D.p95)})`}}),c.jsx("div",{className:"bar-fill bar-p50",style:{transform:`scaleX(${z(D.p50)})`}})]})]}),c.jsxs("div",{className:"chart-figures tabular",children:[c.jsxs("span",{className:"fig-muted",children:[D.completed,"/",h.targetRuns," ok, ",j.unexpectedSockets.length," unexpected"]}),c.jsx("span",{className:"fig-primary",children:D.p50!==null&&D.p95!==null?`${At(D.p50)} / ${At(D.p95)}`:"No completed run"})]})]},D.name))]}),c.jsxs("p",{className:"chart-footnote",children:["Nearest rank across completed saved Node runs (requested n=",h.targetRuns,"; for n=3, p95 equals maximum). Direct BSC/opBNB RPC calls were blocked fail-closed; only"," ",h.ip?`${h.ip.host} ran a single post-run clearnet baseline (+${At(h.ip.deltaMs)}).`:"no post-run clearnet baseline was recorded."]})]}),c.jsxs("section",{className:"report-section","aria-label":"Bypass prevention proof",children:[c.jsx("div",{className:"section-head-row",children:c.jsxs("h3",{className:"section-title",children:[c.jsx(Ra,{className:"inline-icon"}),c.jsx("span",{children:"Bypass Prevention Proof"})]})}),c.jsxs("div",{className:me==="emerald"?"proof-banner proof-banner-emerald":me==="warn"?"proof-banner proof-banner-warn":"proof-banner proof-banner-neutral",children:[me==="emerald"?c.jsx(uo,{className:"banner-icon"}):c.jsx(En,{className:"banner-icon"}),c.jsx("span",{children:W})]}),c.jsx("div",{className:"api-status-grid","aria-label":"Browser egress API verification states",children:ja.map(D=>{const ve=le[D];return c.jsxs("div",{className:`api-status-chip api-status-${ve}`,children:[c.jsx("code",{children:D}),c.jsx("span",{children:Bb(ve)})]},D)})}),c.jsxs("div",{className:"receipt-list",children:[h.receipts.map(D=>c.jsxs("div",{className:"receipt-item",children:[c.jsx(En,{className:"receipt-icon"}),c.jsxs("span",{children:["Saved Node audit blocked direct ",c.jsx("code",{children:D.host})," in"," ",c.jsx("strong",{className:"tabular",children:_n(D.decisionMs,3)})]})]},D.host)),ge>0&&E[0]&&c.jsxs("div",{className:"receipt-item",children:[c.jsx(En,{className:"receipt-icon"}),c.jsxs("span",{children:["Browser guard blocked"," ",c.jsx("strong",{className:"tabular",children:ge})," session calls",ge>E.length?` (recent ${E.length} retained)`:""," ","(latest: ",c.jsx("code",{children:E[0].api})," to"," ",c.jsx("code",{children:E[0].host})," in"," ",c.jsx("strong",{className:"tabular",children:_n(E[0].decisionMs,2)}),")"]})]})]})]}),c.jsxs("section",{className:"report-section","aria-label":"Hardened instrumentation and finite-sample flow distinguishability",children:[c.jsxs("div",{className:"section-head-row",children:[c.jsx("h3",{className:"section-title",children:"Hardened Evidence & Flow Distinguishability"}),c.jsx("div",{className:"dist-toggle",role:"group","aria-label":"Flow distinguishability feature toggle",children:Ae.map(D=>c.jsx("button",{type:"button",className:"run-pill dist-pill","data-active":pe===D.mode,"aria-pressed":pe===D.mode,onClick:()=>H(D.mode),children:D.label},D.mode))})]}),c.jsxs("div",{className:"evidence-split-grid",children:[c.jsxs("div",{className:"evidence-lane",children:[c.jsx("div",{className:"evidence-lane-title",children:"2026-12-16 Pre-Hardening Live Node Run"}),c.jsxs("p",{className:"evidence-lane-copy tabular",children:[j.completedFlows,"/",j.totalFlows," live Nym runs, 87 reads across 27 batches, 0 unexpected main-thread sockets. Predates body padding, jitter, and worker IPC instrumentation."]}),xo.ok&&hl&&c.jsxs("p",{className:"evidence-lane-meta tabular",children:["Bundled B1 Offline Review (",M==="verified"?"SHA-256 verified":M==="checking"?"verifying SHA-256":`UNVERIFIED — SHA-256 ${M}`,"): ",hl.combinationsEvaluated," asset × threshold combinations,"," ",hl.postSelectionExtraRpcCalls," post-selection RPCs, positive control caught"," ",hl.positiveControl.observedExtraReads,"/",hl.combinationsEvaluated,"."]})]}),c.jsxs("div",{className:"evidence-lane",children:[c.jsx("div",{className:"evidence-lane-title",children:Q.status==="idle"?"Offline Hardened Instrumentation (VeilRPC/Hardened/1)":`Provided File: ${Q.filename}`}),Q.status==="pending"?c.jsxs("p",{className:"evidence-lane-copy",role:"status",children:["Reading and hashing ",Q.filename,"…"]}):Q.status==="error"?c.jsxs("p",{className:"evidence-lane-copy",role:"alert",children:["File read error: ",Q.error,"."]}):B?.ok&&B.document?c.jsxs("p",{className:"evidence-lane-copy tabular",children:[Q.status==="idle"?B.computedVerdict==="PASS"&&B.consistentWithClaim?f==="verified"?`Verified PASS (${B.document.source})`:f==="checking"?`Internal PASS — verifying bundled SHA-256 (${B.document.source})`:f==="mismatch"?`UNVERIFIED — bundled SHA-256 MISMATCH (internal check: PASS, ${B.document.source})`:`UNVERIFIED — bundled SHA-256 error (internal check: PASS, ${B.document.source})`:`${B.computedVerdict} (${B.document.source})`:`Internal ${B.computedVerdict} (unpinned upload, ${B.document.source})`,", ",B.totalUniqueBatchReads," unique reads across"," ",B.sentAttempts," sent POSTs,"," ",B.allSent4096ZeroSpread?"4,096 B with 0 B spread":`spread ${B.bodySizeSpreadBytes??"unmeasured"} B`,", ",B.forbiddenSocketCount," forbidden worker sockets."]}):c.jsxs("p",{className:"evidence-lane-copy",children:["Rejected: ",B?.issues[0]??"invalid VeilRPC/Hardened/1 file","."]}),Q.status==="idle"&&c.jsx("p",{className:"evidence-lane-meta tabular",children:f==="verified"?`Bundled receipt SHA-256: verified${w?.digest?` (${pl(w.digest,8,6)})`:""}; export enabled, parent proof pinned.`:f==="checking"?"Bundled receipt SHA-256: checking — full verification and export pending.":f==="mismatch"?`Bundled receipt SHA-256: MISMATCH${w?.digest?` (${pl(w.digest,8,6)})`:""} — differs from pinned digest; verified export disabled.`:"Bundled receipt SHA-256: hash error — full verification unavailable; verified export disabled."}),Q.status==="loaded"&&c.jsxs("p",{className:"evidence-lane-meta tabular",children:[Q.evalResult.ok&&Q.evalResult.consistentWithClaim&&Q.evalResult.computedVerdict==="PASS"?"Provided file internally consistent (unpinned source)":`Provided file check: ${Q.evalResult.computedVerdict}${Q.evalResult.issues[0]?` (${Q.evalResult.issues[0]})`:""}`,Q.sha256?`, SHA-256 ${pl(Q.sha256,8,6)}`:""]})]})]}),c.jsxs("div",{className:"dist-summary-row",children:[c.jsxs("div",{className:"dist-metric tabular",children:[c.jsx("span",{children:"Separable fraction"}),c.jsx("strong",{children:Me.label})]}),c.jsx("div",{className:"dist-groups",children:Me.groups.map(D=>c.jsxs("span",{className:"dist-group-pill tabular",children:[D.key," (",D.flows.length,")"]},D.key))})]}),c.jsxs("p",{className:"chart-footnote",children:[Me.disclaimer," Live hardened execution and live IPR failover remain unmeasured until explicitly approved live runs."]}),c.jsxs("div",{className:"hardened-file-row",children:[c.jsx("label",{htmlFor:"hardened-json-upload",className:"preset-link hardened-upload-label",children:"Verify Hardened JSON File"}),c.jsx("input",{id:"hardened-json-upload",type:"file",accept:"application/json,.json",className:"visually-hidden",onChange:D=>void De(D)}),Q.status!=="idle"&&c.jsx("button",{type:"button",className:"preset-link preset-reset dist-pill",onClick:_e,children:"Reset Receipt"})]})]}),c.jsxs("div",{className:"report-actions",children:[c.jsxs("button",{type:"button",className:"btn-dark",onClick:F,disabled:!A,title:"Includes saved Node audit, browser session receipts, and SHA-256 status",children:[c.jsx(uh,{className:"btn-icon"}),c.jsx("span",{children:"Export Combined MD"})]}),c.jsx("button",{type:"button",className:"btn-secondary",onClick:te,disabled:!A,title:"Verbatim saved Node routing_proof.json SSOT",children:c.jsx("span",{children:"Export Node SSOT JSON"})}),c.jsx("button",{type:"button",className:"btn-secondary",onClick:Ye,disabled:!I,title:"Verbatim verified bundled offline hardened.json (VeilRPC/Hardened/1)",children:c.jsx("span",{children:"Export Hardened JSON"})}),!A&&c.jsx("span",{className:U?"download-note download-note-neutral":"download-note download-note-warn",role:"status",children:U?"Verifying SSOT SHA-256 in browser before enabling verified exports.":"Verified exports paused until SSOT integrity and PASS verdict succeed."}),A&&ce&&c.jsx("span",{className:"download-note",role:"status",children:ce})]}),c.jsxs("details",{className:"scope-details",children:[c.jsxs("summary",{className:"scope-summary",children:[c.jsx("span",{children:"Exceptions, Observed Sockets & Verification Hashes"}),c.jsx(vo,{className:"disclosure-chevron"})]}),c.jsxs("div",{className:"scope-body",children:[c.jsxs("div",{className:"hash-grid",children:[c.jsxs("div",{children:[c.jsxs("span",{className:"hash-label",children:["SSOT SHA-256 (",de,")"]}),c.jsx("code",{className:"hash-code",children:R??`Not computed (expected: ${ct})`})]}),c.jsxs("div",{children:[c.jsxs("span",{className:"hash-label",children:["Bundled Hardened SHA-256 (",f,")"]}),c.jsx("code",{className:"hash-code",children:w?.digest??`Not computed (expected: ${tn.hardened})`})]}),c.jsxs("div",{children:[c.jsxs("span",{className:"hash-label",children:["Bundled Local Review SHA-256 (",M,")"]}),c.jsx("code",{className:"hash-code",children:$?.digest??`Not computed (expected: ${tn.localReview})`})]}),G==="mismatch"&&c.jsxs("div",{children:[c.jsx("span",{className:"hash-label",children:"Expected SSOT SHA-256"}),c.jsx("code",{className:"hash-code",children:ct})]}),h.ip&&c.jsxs(c.Fragment,{children:[c.jsxs("div",{children:[c.jsxs("span",{className:"hash-label",children:["Direct IP HMAC-SHA256 (",h.ip.host,")"]}),c.jsx("code",{className:"hash-code",children:h.ip.direct})]}),c.jsxs("div",{children:[c.jsxs("span",{className:"hash-label",children:["Nym Exit IP HMAC-SHA256 (different: ",String(h.ip.different),")"]}),c.jsx("code",{className:"hash-code",children:h.ip.viaNym})]})]})]}),c.jsxs("div",{className:"ledger-block",children:[c.jsxs("span",{className:"hash-label",children:["Observed Node TCP Sockets (",h.sockets.length," recorded, ",j.appPhaseSocketCount," in app phase, Node ",h.node,", ",h.timestamp,")"]}),c.jsx("ul",{className:"ledger-list",children:h.sockets.map((D,ve)=>c.jsxs("li",{children:[c.jsx("span",{className:"route-tag route-clearnet",children:D.phase}),c.jsxs("code",{children:[D.host,":",D.port]}),c.jsx("span",{className:"ledger-reason",children:D.kind})]},`${D.phase}-${D.host}-${D.port}-${ve}`))})]}),c.jsxs("div",{className:"ledger-block",children:[c.jsxs("span",{className:"hash-label",children:["Declared Route Policy (allowed candidates, setup ",At(h.setupMs,1),")"]}),c.jsx("ul",{className:"ledger-list",children:h.ledger.map((D,ve)=>c.jsxs("li",{children:[c.jsx("span",{className:D.route==="mixnet"?"route-tag route-mixnet":"route-tag route-clearnet",children:D.route}),c.jsx("code",{children:D.destination}),c.jsx("span",{className:"ledger-reason",children:D.reason})]},`${D.route}-${D.kind}-${ve}`))})]})]})]})]})})}const kb=[{key:"wallet_metadata_shield",label:"Wallet Shield"},{key:"defi_quote_simulation",label:"DeFi Quote"},{key:"contract_safety_agent",label:"Contract Agent"}];function po(i,d){if(Object.is(i,d))return!0;if(typeof i!=typeof d||i===null||d===null)return!1;if(Array.isArray(i)||Array.isArray(d)){if(!Array.isArray(i)||!Array.isArray(d)||i.length!==d.length)return!1;for(let h=0;h<i.length;h++)if(!po(i[h],d[h]))return!1;return!0}if(typeof i=="object"&&typeof d=="object"){const h=i,o=d,_=Object.keys(h),E=Object.keys(o);if(_.length!==E.length)return!1;for(const R of _)if(!Object.prototype.hasOwnProperty.call(o,R)||!po(h[R],o[R]))return!1;return!0}return!1}function yh(i){return i.status==="error"?{tone:"warn",summary:`Browser guard check failed on ${i.targetHost}: ${i.errorCount} API check(s) failed (${i.blockedCount}/${i.totalChecks} blocked; prior matrix invalidated).`}:i.status==="unsupported"?{tone:"warn",summary:`Browser guard APIs unsupported on ${i.targetHost}: 0/${i.totalChecks} available (prior matrix invalidated).`}:{tone:"warn",summary:`Partial browser guard check on ${i.targetHost}: ${i.blockedCount}/${i.totalChecks} blocked, ${i.unsupportedCount} unsupported (prior matrix invalidated).`}}function zb({proofInput:i,rawProofJson:d,rawHardenedJson:h=mo,validation:o,initialShaVerification:_}={}){const[E,R]=ne.useState("wallet_metadata_shield"),[X,w]=ne.useState(2),[$,L]=ne.useState(!1),[y,V]=ne.useState(0),[re,ue]=ne.useState([]),[ie,ce]=ne.useState(0),[Se,pe]=ne.useState(()=>_??{status:"checking",digest:null,expected:ct,error:null}),[H,Q]=ne.useState(()=>({status:"checking",digest:null,expected:tn.hardened,error:null})),[q,Z]=ne.useState(()=>({status:"checking",digest:null,expected:tn.localReview,error:null})),[B,k]=ne.useState(!1),[xe,be]=ne.useState(null),[Me,Ae]=ne.useState(()=>Ba(ql.length)),[De,_e]=ne.useState(null),[K,T]=ne.useState(!1),j=ne.useRef(null),G=ne.useRef(0),ge=ne.useRef(0),we=ne.useRef(0),Xe=ne.useMemo(()=>{if(d!==void 0){let ae;if(d===mh)ae=no;else try{ae=JSON.parse(d)}catch{return{raw:d,value:null,parseError:"Raw routing proof JSON could not be parsed"}}return i!==void 0&&!po(ae,i)?{raw:d,value:null,parseError:"Conflicting proofInput and rawProofJson supplied; refusing divergent proof sources"}:{raw:d,value:ae,parseError:null}}if(i===void 0)return{raw:mh,value:no,parseError:null};try{const ae=JSON.stringify(i);return typeof ae!="string"?{raw:"",value:null,parseError:"Injected proofInput could not be serialized to JSON"}:{raw:ae,value:JSON.parse(ae),parseError:null}}catch{return{raw:"",value:null,parseError:"Injected proofInput could not be serialized to JSON"}}},[i,d]),U=Xe.raw,A=Xe.value,f=ne.useMemo(()=>Xe.parseError?{ok:!1,issues:[Xe.parseError]}:o&&!o.ok?o:A===no&&!o?Nb:zu(A),[A,Xe.parseError,o]),M=ne.useMemo(()=>f.ok?Du(A):null,[A,f.ok]);ne.useEffect(()=>{const ae=Cb(window);j.current=ae;const z=ae.subscribe(()=>{ue(ae.receipts()),ce(ae.totalSessionBlocks())});return()=>{G.current+=1,z(),ae.restore(),j.current=null}},[]),ne.useEffect(()=>{if(_)return;let ae=!0;return fi(U).then(z=>{ae&&pe(z===ct?{status:"verified",digest:z,expected:ct,error:null}:{status:"mismatch",digest:z,expected:ct,error:"Computed SHA-256 differs from expected SSOT digest"})}).catch(z=>{ae&&pe({status:"error",digest:null,expected:ct,error:z instanceof Error?z.message:"Unable to compute SHA-256 in browser"})}),()=>{ae=!1}},[_,U]),ne.useEffect(()=>{let ae=!0;return fi(h).then(z=>{ae&&Q(z===tn.hardened?{status:"verified",digest:z,expected:tn.hardened,error:null}:{status:"mismatch",digest:z,expected:tn.hardened,error:"Computed SHA-256 differs from pinned hardened receipt digest"})}).catch(z=>{ae&&Q({status:"error",digest:null,expected:tn.hardened,error:z instanceof Error?z.message:"Unable to compute SHA-256 in browser"})}),fi(_b).then(z=>{ae&&Z(z===tn.localReview?{status:"verified",digest:z,expected:tn.localReview,error:null}:{status:"mismatch",digest:z,expected:tn.localReview,error:"Computed SHA-256 differs from pinned local-review digest"})}).catch(z=>{ae&&Z({status:"error",digest:null,expected:tn.localReview,error:z instanceof Error?z.message:"Unable to compute SHA-256 in browser"})}),()=>{ae=!1}},[h]);const I=ne.useCallback(async()=>{const ae=j.current;if(!ae||K)return;const z=++G.current;we.current=z,T(!0);try{const oe=E==="contract_safety_agent"?"https://opbnb-mainnet-rpc.bnbchain.org/":"https://bsc-rpc.publicnode.com/",fe=await ae.probeTarget(oe);if(G.current!==z)return;_e(fe),Ae(de=>hh(de,fe)),ue(ae.receipts()),ce(ae.totalSessionBlocks()),fe.blockedCount>0&&V(de=>de+1),fe.status!=="verified"&&be(yh(fe))}catch(oe){if(G.current!==z)return;Ae(Ba(ql.length)),_e(null),be({tone:"warn",summary:`Browser leak simulation failed: ${oe instanceof Error?oe.message:"unknown error"}.`})}finally{we.current===z&&T(!1)}},[E,K]),Y=ne.useCallback(async ae=>{const z=j.current;if(!z)throw new Error("Browser leak guard not initialized");const oe=++G.current;z.addBlockedHost(ae);const fe=await z.probeTarget(ae);return G.current!==oe||(_e(fe),Ae(de=>hh(de,fe)),ue(z.receipts()),ce(z.totalSessionBlocks()),fe.blockedCount>0&&V(de=>de+1),fe.status!=="verified"&&be(yh(fe))),fe},[]),le=ne.useCallback(()=>{const ae=j.current;ae&&(G.current+=1,ae.resetCustomHosts(),ae.clearReceipts(),ue([]),ce(0),V(0),be(null),Ae(Ba(ql.length)),_e(null))},[]),me=ne.useCallback(async()=>{const ae=j.current;if(!ae||B)return;const z=++G.current;ge.current=z,k(!0),be(null),_e(null),Ae(Ba(ql.length));try{const oe=await ae.probeMatrix(ql);if(G.current!==z)return;Ae(oe),ue(ae.receipts()),ce(ae.totalSessionBlocks()),oe.blockedCalls>0&&V(Fe=>Fe+1);let fe;try{const Fe=await fi(U);if(G.current!==z)return;fe=Fe===ct?{status:"verified",digest:Fe,expected:ct,error:null}:{status:"mismatch",digest:Fe,expected:ct,error:"Computed SHA-256 differs from expected SSOT digest"}}catch(Fe){if(G.current!==z)return;fe={status:"error",digest:null,expected:ct,error:Fe instanceof Error?Fe.message:"Unable to compute SHA-256 in browser"}}if(G.current!==z)return;pe(fe);const de=typeof WebAssembly=="object"&&typeof WebSocket=="function",D=oe.maxDecisionMs!==null?` (max ${_n(oe.maxDecisionMs,3)})`:"",ve=fe.status==="verified"?"SSOT SHA-256 verified":fe.status==="mismatch"?"SSOT SHA-256 MISMATCH":"SSOT SHA-256 computation error",et=f.ok&&!!M?.isCompletePass;oe.overall==="verified"&&fe.status==="verified"&&et?be({tone:"ok",summary:`Browser guard & SSOT check verified: ${oe.blockedCalls}/${oe.totalChecks} calls blocked across ${oe.targets.length} RPC hosts${D}, ${ve}, ${de?"WASM/WS APIs present":"WASM/WS unavailable"} (no live browser Nym tunnel; on-chain data from saved Node audit).`}):oe.overall==="error"?be({tone:"warn",summary:`Browser guard check failed: ${oe.errorCalls} API error(s), ${oe.blockedCalls}/${oe.totalChecks} blocked${D}, ${ve}.`}):oe.overall==="unsupported"?be({tone:"warn",summary:`Browser guard APIs unsupported in this runtime (0/${oe.totalChecks} available), ${ve}.`}):oe.overall==="partial"?be({tone:"warn",summary:`Partial browser guard check: ${oe.blockedCalls}/${oe.totalChecks} blocked, ${oe.unsupportedCalls} unsupported${D}, ${ve}.`}):be({tone:"warn",summary:`Blocked ${oe.blockedCalls}/${oe.totalChecks} browser egress calls${D}, but ${et?ve:"saved Node SSOT proof is incomplete or invalid"}.`})}catch(oe){if(G.current!==z)return;be({tone:"warn",summary:`Browser guard & SSOT check failed: ${oe instanceof Error?oe.message:"unexpected error"}.`})}finally{ge.current===z&&k(!1)}},[B,M,f.ok,U]);if(!f.ok||!M)return c.jsxs("div",{className:"app-shell",children:[c.jsx("header",{className:"studio-topbar",children:c.jsx("div",{className:"topbar-inner",children:c.jsxs("div",{className:"brand-lockup",children:[c.jsx(Ra,{className:"brand-icon"}),c.jsx("span",{className:"brand-name",children:"VeilRPC"})]})})}),c.jsx("main",{className:"studio-main",children:c.jsxs("section",{className:"invalid-ssot-card",role:"alert","aria-label":"Invalid saved Node SSOT proof",children:[c.jsxs("div",{className:"inspector-status-banner inspector-status-banner-warn",children:[c.jsx(En,{className:"status-icon"}),c.jsx("span",{children:"Fail-closed: saved Node SSOT proof failed structural validation."})]}),c.jsx("h1",{className:"invalid-ssot-title",children:"Saved Node Proof Rejected"}),c.jsx("p",{className:"invalid-ssot-copy",children:"Topology metrics, inspector rendering, and verified report exports are halted because the loaded routing proof does not satisfy core audit schema invariants."}),c.jsx("ul",{className:"invalid-ssot-list",children:f.issues.map((ae,z)=>c.jsx("li",{children:ae},`${z}-${ae}`))})]})})]});const W=A,F=re[0]??null,te=W.receipts.length+ie,Ye=Se.status==="checking"?"Verifying saved Node SSOT SHA-256 digest in browser...":Se.status==="mismatch"?"Saved Node SSOT SHA-256 mismatch detected in browser. Verified status is disabled.":Se.status==="error"?"Browser SHA-256 verification could not run in this environment.":`Inspecting saved Node audit run (${W.timestamp.slice(0,10)}, ${W.verdict}). Run the local browser guard & SHA-256 file check.`;return c.jsxs("div",{className:"app-shell",children:[c.jsx("header",{className:"studio-topbar",children:c.jsxs("div",{className:"topbar-inner",children:[c.jsxs("div",{className:"brand-lockup",children:[c.jsx(Ra,{className:"brand-icon"}),c.jsx("span",{className:"brand-name",children:"VeilRPC"})]}),c.jsx("nav",{className:"flow-segmented","aria-label":"BNB Chain private flows",children:kb.map(ae=>{const z=E===ae.key;return c.jsx("button",{type:"button",className:z?"flow-tab flow-tab-active":"flow-tab","aria-pressed":z,onClick:()=>R(ae.key),children:ae.label},ae.key)})}),c.jsxs("div",{className:"topbar-actions",children:[c.jsx("button",{type:"button",className:"report-trigger",onClick:()=>L(!0),children:"Routing Report"}),c.jsxs("button",{type:"button",className:"btn-primary",onClick:()=>void I(),disabled:K,children:[c.jsx("span",{children:"Simulate Clearnet Leak"}),c.jsx(vo,{className:"cta-chevron"})]})]})]})}),c.jsx("main",{className:"studio-main",children:c.jsxs("div",{className:"studio-container",children:[c.jsxs("section",{className:"stage-column","aria-label":"Conceptual mixnet routing topology",children:[c.jsxs("div",{className:"hero-heading-group",children:[c.jsx("h1",{className:"hero-title",children:"Private BNB Chain RPC over Nym Mixnet"}),c.jsx("p",{className:"hero-subtitle",children:"Inspect saved Node audit snapshots from Nym mixnet runs alongside this browser's fail-closed clearnet leak guard."})]}),c.jsx(ab,{proof:W,activeFlow:E,leakFlashKey:y,lastReceipt:F,totalBlockedCount:te,ssotValid:f.ok,shaStatus:Se.status}),c.jsxs("div",{className:"probe-bar",children:[c.jsxs("button",{type:"button",className:"btn-secondary probe-btn",onClick:()=>void me(),disabled:B,children:[c.jsx(bo,{className:"btn-icon"}),c.jsx("span",{children:B?"Running Guard Check":"Run Browser Guard & SSOT Check"})]}),xe?c.jsx("p",{className:`probe-status probe-status-${xe.tone}`,role:"status",children:xe.summary}):c.jsx("p",{className:"probe-hint",children:Ye})]})]}),c.jsx(jb,{proof:W,activeFlow:E,selectedRun:X,onSelectRun:w,onTestBypassHost:Y,onResetCustom:le,sha256Hex:Se.digest,shaStatus:Se.status,ssotValid:f.ok,browserReceiptCount:re.length,totalSessionBlocks:ie})]})}),c.jsx(Rb,{open:$,onClose:()=>L(!1),proof:W,rawProofJson:U,rawHardenedJson:h,browserReceipts:re,sha256Hex:Se.digest,shaStatus:Se.status,hardenedShaVerification:H,localReviewShaVerification:q,ssotValid:f.ok,totalSessionBlocks:ie,matrixStatus:Me,lastTargetReport:De})]})}zv.createRoot(document.getElementById("root")).render(c.jsx(ne.StrictMode,{children:c.jsx(zb,{})}));
