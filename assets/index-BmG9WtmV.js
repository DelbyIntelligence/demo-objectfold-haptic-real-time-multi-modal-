(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function U_(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Wf={exports:{}},bo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mg;function Ty(){if(mg)return bo;mg=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:f,ref:l!==void 0?l:null,props:c}}return bo.Fragment=t,bo.jsx=i,bo.jsxs=i,bo}var gg;function Ay(){return gg||(gg=1,Wf.exports=Ty()),Wf.exports}var T=Ay(),qf={exports:{}},ee={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _g;function Ry(){if(_g)return ee;_g=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),g=Symbol.iterator;function y(P){return P===null||typeof P!="object"?null:(P=g&&P[g]||P["@@iterator"],typeof P=="function"?P:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,S={};function v(P,it,Mt){this.props=P,this.context=it,this.refs=S,this.updater=Mt||E}v.prototype.isReactComponent={},v.prototype.setState=function(P,it){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,it,"setState")},v.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function O(){}O.prototype=v.prototype;function N(P,it,Mt){this.props=P,this.context=it,this.refs=S,this.updater=Mt||E}var U=N.prototype=new O;U.constructor=N,b(U,v.prototype),U.isPureReactComponent=!0;var Q=Array.isArray;function F(){}var z={H:null,A:null,T:null,S:null},G=Object.prototype.hasOwnProperty;function D(P,it,Mt){var J=Mt.ref;return{$$typeof:o,type:P,key:it,ref:J!==void 0?J:null,props:Mt}}function C(P,it){return D(P.type,it,P.props)}function I(P){return typeof P=="object"&&P!==null&&P.$$typeof===o}function $(P){var it={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(Mt){return it[Mt]})}var nt=/\/+/g;function ut(P,it){return typeof P=="object"&&P!==null&&P.key!=null?$(""+P.key):it.toString(36)}function ct(P){switch(P.status){case"fulfilled":return P.value;case"rejected":throw P.reason;default:switch(typeof P.status=="string"?P.then(F,F):(P.status="pending",P.then(function(it){P.status==="pending"&&(P.status="fulfilled",P.value=it)},function(it){P.status==="pending"&&(P.status="rejected",P.reason=it)})),P.status){case"fulfilled":return P.value;case"rejected":throw P.reason}}throw P}function B(P,it,Mt,J,ht){var bt=typeof P;(bt==="undefined"||bt==="boolean")&&(P=null);var yt=!1;if(P===null)yt=!0;else switch(bt){case"bigint":case"string":case"number":yt=!0;break;case"object":switch(P.$$typeof){case o:case t:yt=!0;break;case _:return yt=P._init,B(yt(P._payload),it,Mt,J,ht)}}if(yt)return ht=ht(P),yt=J===""?"."+ut(P,0):J,Q(ht)?(Mt="",yt!=null&&(Mt=yt.replace(nt,"$&/")+"/"),B(ht,it,Mt,"",function(ne){return ne})):ht!=null&&(I(ht)&&(ht=C(ht,Mt+(ht.key==null||P&&P.key===ht.key?"":(""+ht.key).replace(nt,"$&/")+"/")+yt)),it.push(ht)),1;yt=0;var Ht=J===""?".":J+":";if(Q(P))for(var It=0;It<P.length;It++)J=P[It],bt=Ht+ut(J,It),yt+=B(J,it,Mt,bt,ht);else if(It=y(P),typeof It=="function")for(P=It.call(P),It=0;!(J=P.next()).done;)J=J.value,bt=Ht+ut(J,It++),yt+=B(J,it,Mt,bt,ht);else if(bt==="object"){if(typeof P.then=="function")return B(ct(P),it,Mt,J,ht);throw it=String(P),Error("Objects are not valid as a React child (found: "+(it==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":it)+"). If you meant to render a collection of children, use an array instead.")}return yt}function X(P,it,Mt){if(P==null)return P;var J=[],ht=0;return B(P,J,"","",function(bt){return it.call(Mt,bt,ht++)}),J}function Z(P){if(P._status===-1){var it=P._result;it=it(),it.then(function(Mt){(P._status===0||P._status===-1)&&(P._status=1,P._result=Mt)},function(Mt){(P._status===0||P._status===-1)&&(P._status=2,P._result=Mt)}),P._status===-1&&(P._status=0,P._result=it)}if(P._status===1)return P._result.default;throw P._result}var xt=typeof reportError=="function"?reportError:function(P){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var it=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof P=="object"&&P!==null&&typeof P.message=="string"?String(P.message):String(P),error:P});if(!window.dispatchEvent(it))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",P);return}console.error(P)},Et={map:X,forEach:function(P,it,Mt){X(P,function(){it.apply(this,arguments)},Mt)},count:function(P){var it=0;return X(P,function(){it++}),it},toArray:function(P){return X(P,function(it){return it})||[]},only:function(P){if(!I(P))throw Error("React.Children.only expected to receive a single React element child.");return P}};return ee.Activity=x,ee.Children=Et,ee.Component=v,ee.Fragment=i,ee.Profiler=l,ee.PureComponent=N,ee.StrictMode=s,ee.Suspense=p,ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,ee.__COMPILER_RUNTIME={__proto__:null,c:function(P){return z.H.useMemoCache(P)}},ee.cache=function(P){return function(){return P.apply(null,arguments)}},ee.cacheSignal=function(){return null},ee.cloneElement=function(P,it,Mt){if(P==null)throw Error("The argument must be a React element, but you passed "+P+".");var J=b({},P.props),ht=P.key;if(it!=null)for(bt in it.key!==void 0&&(ht=""+it.key),it)!G.call(it,bt)||bt==="key"||bt==="__self"||bt==="__source"||bt==="ref"&&it.ref===void 0||(J[bt]=it[bt]);var bt=arguments.length-2;if(bt===1)J.children=Mt;else if(1<bt){for(var yt=Array(bt),Ht=0;Ht<bt;Ht++)yt[Ht]=arguments[Ht+2];J.children=yt}return D(P.type,ht,J)},ee.createContext=function(P){return P={$$typeof:f,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null},P.Provider=P,P.Consumer={$$typeof:c,_context:P},P},ee.createElement=function(P,it,Mt){var J,ht={},bt=null;if(it!=null)for(J in it.key!==void 0&&(bt=""+it.key),it)G.call(it,J)&&J!=="key"&&J!=="__self"&&J!=="__source"&&(ht[J]=it[J]);var yt=arguments.length-2;if(yt===1)ht.children=Mt;else if(1<yt){for(var Ht=Array(yt),It=0;It<yt;It++)Ht[It]=arguments[It+2];ht.children=Ht}if(P&&P.defaultProps)for(J in yt=P.defaultProps,yt)ht[J]===void 0&&(ht[J]=yt[J]);return D(P,bt,ht)},ee.createRef=function(){return{current:null}},ee.forwardRef=function(P){return{$$typeof:d,render:P}},ee.isValidElement=I,ee.lazy=function(P){return{$$typeof:_,_payload:{_status:-1,_result:P},_init:Z}},ee.memo=function(P,it){return{$$typeof:m,type:P,compare:it===void 0?null:it}},ee.startTransition=function(P){var it=z.T,Mt={};z.T=Mt;try{var J=P(),ht=z.S;ht!==null&&ht(Mt,J),typeof J=="object"&&J!==null&&typeof J.then=="function"&&J.then(F,xt)}catch(bt){xt(bt)}finally{it!==null&&Mt.types!==null&&(it.types=Mt.types),z.T=it}},ee.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},ee.use=function(P){return z.H.use(P)},ee.useActionState=function(P,it,Mt){return z.H.useActionState(P,it,Mt)},ee.useCallback=function(P,it){return z.H.useCallback(P,it)},ee.useContext=function(P){return z.H.useContext(P)},ee.useDebugValue=function(){},ee.useDeferredValue=function(P,it){return z.H.useDeferredValue(P,it)},ee.useEffect=function(P,it){return z.H.useEffect(P,it)},ee.useEffectEvent=function(P){return z.H.useEffectEvent(P)},ee.useId=function(){return z.H.useId()},ee.useImperativeHandle=function(P,it,Mt){return z.H.useImperativeHandle(P,it,Mt)},ee.useInsertionEffect=function(P,it){return z.H.useInsertionEffect(P,it)},ee.useLayoutEffect=function(P,it){return z.H.useLayoutEffect(P,it)},ee.useMemo=function(P,it){return z.H.useMemo(P,it)},ee.useOptimistic=function(P,it){return z.H.useOptimistic(P,it)},ee.useReducer=function(P,it,Mt){return z.H.useReducer(P,it,Mt)},ee.useRef=function(P){return z.H.useRef(P)},ee.useState=function(P){return z.H.useState(P)},ee.useSyncExternalStore=function(P,it,Mt){return z.H.useSyncExternalStore(P,it,Mt)},ee.useTransition=function(){return z.H.useTransition()},ee.version="19.2.5",ee}var vg;function yd(){return vg||(vg=1,qf.exports=Ry()),qf.exports}var Ne=yd();const Cy=U_(Ne);var Yf={exports:{}},To={},Zf={exports:{}},Kf={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xg;function wy(){return xg||(xg=1,(function(o){function t(B,X){var Z=B.length;B.push(X);t:for(;0<Z;){var xt=Z-1>>>1,Et=B[xt];if(0<l(Et,X))B[xt]=X,B[Z]=Et,Z=xt;else break t}}function i(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var X=B[0],Z=B.pop();if(Z!==X){B[0]=Z;t:for(var xt=0,Et=B.length,P=Et>>>1;xt<P;){var it=2*(xt+1)-1,Mt=B[it],J=it+1,ht=B[J];if(0>l(Mt,Z))J<Et&&0>l(ht,Mt)?(B[xt]=ht,B[J]=Z,xt=J):(B[xt]=Mt,B[it]=Z,xt=it);else if(J<Et&&0>l(ht,Z))B[xt]=ht,B[J]=Z,xt=J;else break t}}return X}function l(B,X){var Z=B.sortIndex-X.sortIndex;return Z!==0?Z:B.id-X.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var f=Date,d=f.now();o.unstable_now=function(){return f.now()-d}}var p=[],m=[],_=1,x=null,g=3,y=!1,E=!1,b=!1,S=!1,v=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function U(B){for(var X=i(m);X!==null;){if(X.callback===null)s(m);else if(X.startTime<=B)s(m),X.sortIndex=X.expirationTime,t(p,X);else break;X=i(m)}}function Q(B){if(b=!1,U(B),!E)if(i(p)!==null)E=!0,F||(F=!0,$());else{var X=i(m);X!==null&&ct(Q,X.startTime-B)}}var F=!1,z=-1,G=5,D=-1;function C(){return S?!0:!(o.unstable_now()-D<G)}function I(){if(S=!1,F){var B=o.unstable_now();D=B;var X=!0;try{t:{E=!1,b&&(b=!1,O(z),z=-1),y=!0;var Z=g;try{e:{for(U(B),x=i(p);x!==null&&!(x.expirationTime>B&&C());){var xt=x.callback;if(typeof xt=="function"){x.callback=null,g=x.priorityLevel;var Et=xt(x.expirationTime<=B);if(B=o.unstable_now(),typeof Et=="function"){x.callback=Et,U(B),X=!0;break e}x===i(p)&&s(p),U(B)}else s(p);x=i(p)}if(x!==null)X=!0;else{var P=i(m);P!==null&&ct(Q,P.startTime-B),X=!1}}break t}finally{x=null,g=Z,y=!1}X=void 0}}finally{X?$():F=!1}}}var $;if(typeof N=="function")$=function(){N(I)};else if(typeof MessageChannel<"u"){var nt=new MessageChannel,ut=nt.port2;nt.port1.onmessage=I,$=function(){ut.postMessage(null)}}else $=function(){v(I,0)};function ct(B,X){z=v(function(){B(o.unstable_now())},X)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return g},o.unstable_next=function(B){switch(g){case 1:case 2:case 3:var X=3;break;default:X=g}var Z=g;g=X;try{return B()}finally{g=Z}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(B,X){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var Z=g;g=B;try{return X()}finally{g=Z}},o.unstable_scheduleCallback=function(B,X,Z){var xt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?xt+Z:xt):Z=xt,B){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=Z+Et,B={id:_++,callback:X,priorityLevel:B,startTime:Z,expirationTime:Et,sortIndex:-1},Z>xt?(B.sortIndex=Z,t(m,B),i(p)===null&&B===i(m)&&(b?(O(z),z=-1):b=!0,ct(Q,Z-xt))):(B.sortIndex=Et,t(p,B),E||y||(E=!0,F||(F=!0,$()))),B},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(B){var X=g;return function(){var Z=g;g=X;try{return B.apply(this,arguments)}finally{g=Z}}}})(Kf)),Kf}var yg;function Dy(){return yg||(yg=1,Zf.exports=wy()),Zf.exports}var Qf={exports:{}},Tn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mg;function Uy(){if(Mg)return Tn;Mg=1;var o=yd();function t(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)m+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,_){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:x==null?null:""+x,children:p,containerInfo:m,implementation:_}}var f=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Tn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Tn.createPortal=function(p,m){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return c(p,m,null,_)},Tn.flushSync=function(p){var m=f.T,_=s.p;try{if(f.T=null,s.p=2,p)return p()}finally{f.T=m,s.p=_,s.d.f()}},Tn.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(p,m))},Tn.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},Tn.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var _=m.as,x=d(_,m.crossOrigin),g=typeof m.integrity=="string"?m.integrity:void 0,y=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;_==="style"?s.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:x,integrity:g,fetchPriority:y}):_==="script"&&s.d.X(p,{crossOrigin:x,integrity:g,fetchPriority:y,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Tn.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var _=d(m.as,m.crossOrigin);s.d.M(p,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&s.d.M(p)},Tn.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var _=m.as,x=d(_,m.crossOrigin);s.d.L(p,_,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Tn.preloadModule=function(p,m){if(typeof p=="string")if(m){var _=d(m.as,m.crossOrigin);s.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else s.d.m(p)},Tn.requestFormReset=function(p){s.d.r(p)},Tn.unstable_batchedUpdates=function(p,m){return p(m)},Tn.useFormState=function(p,m,_){return f.H.useFormState(p,m,_)},Tn.useFormStatus=function(){return f.H.useHostTransitionStatus()},Tn.version="19.2.5",Tn}var Sg;function Ny(){if(Sg)return Qf.exports;Sg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Qf.exports=Uy(),Qf.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Eg;function Ly(){if(Eg)return To;Eg=1;var o=Dy(),t=yd(),i=Ny();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function f(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var u=a.return;if(u===null)break;var h=u.alternate;if(h===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===h.child){for(h=u.child;h;){if(h===a)return p(u),e;if(h===r)return p(u),n;h=h.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=h;else{for(var M=!1,A=u.child;A;){if(A===a){M=!0,a=u,r=h;break}if(A===r){M=!0,r=u,a=h;break}A=A.sibling}if(!M){for(A=h.child;A;){if(A===a){M=!0,a=h,r=u;break}if(A===r){M=!0,r=h,a=u;break}A=A.sibling}if(!M)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}var x=Object.assign,g=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),b=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),O=Symbol.for("react.consumer"),N=Symbol.for("react.context"),U=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),z=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),D=Symbol.for("react.activity"),C=Symbol.for("react.memo_cache_sentinel"),I=Symbol.iterator;function $(e){return e===null||typeof e!="object"?null:(e=I&&e[I]||e["@@iterator"],typeof e=="function"?e:null)}var nt=Symbol.for("react.client.reference");function ut(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===nt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case b:return"Fragment";case v:return"Profiler";case S:return"StrictMode";case Q:return"Suspense";case F:return"SuspenseList";case D:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case N:return e.displayName||"Context";case O:return(e._context.displayName||"Context")+".Consumer";case U:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case z:return n=e.displayName||null,n!==null?n:ut(e.type)||"Memo";case G:n=e._payload,e=e._init;try{return ut(e(n))}catch{}}return null}var ct=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z={pending:!1,data:null,method:null,action:null},xt=[],Et=-1;function P(e){return{current:e}}function it(e){0>Et||(e.current=xt[Et],xt[Et]=null,Et--)}function Mt(e,n){Et++,xt[Et]=e.current,e.current=n}var J=P(null),ht=P(null),bt=P(null),yt=P(null);function Ht(e,n){switch(Mt(bt,n),Mt(ht,e),Mt(J,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?F0(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=F0(n),e=I0(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}it(J),Mt(J,e)}function It(){it(J),it(ht),it(bt)}function ne(e){e.memoizedState!==null&&Mt(yt,e);var n=J.current,a=I0(n,e.type);n!==a&&(Mt(ht,e),Mt(J,a))}function Le(e){ht.current===e&&(it(J),it(ht)),yt.current===e&&(it(yt),yo._currentValue=Z)}var fe,ke;function Y(e){if(fe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);fe=n&&n[1]||"",ke=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fe+e+ke}var Sn=!1;function ce(e,n){if(!e||Sn)return"";Sn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(lt){var at=lt}Reflect.construct(e,[],_t)}else{try{_t.call()}catch(lt){at=lt}e.call(_t.prototype)}}else{try{throw Error()}catch(lt){at=lt}(_t=e())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(lt){if(lt&&at&&typeof lt.stack=="string")return[lt.stack,at.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=r.DetermineComponentFrameRoot(),M=h[0],A=h[1];if(M&&A){var H=M.split(`
`),et=A.split(`
`);for(u=r=0;r<H.length&&!H[r].includes("DetermineComponentFrameRoot");)r++;for(;u<et.length&&!et[u].includes("DetermineComponentFrameRoot");)u++;if(r===H.length||u===et.length)for(r=H.length-1,u=et.length-1;1<=r&&0<=u&&H[r]!==et[u];)u--;for(;1<=r&&0<=u;r--,u--)if(H[r]!==et[u]){if(r!==1||u!==1)do if(r--,u--,0>u||H[r]!==et[u]){var dt=`
`+H[r].replace(" at new "," at ");return e.displayName&&dt.includes("<anonymous>")&&(dt=dt.replace("<anonymous>",e.displayName)),dt}while(1<=r&&0<=u);break}}}finally{Sn=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Y(a):""}function pe(e,n){switch(e.tag){case 26:case 27:case 5:return Y(e.type);case 16:return Y("Lazy");case 13:return e.child!==n&&n!==null?Y("Suspense Fallback"):Y("Suspense");case 19:return Y("SuspenseList");case 0:case 15:return ce(e.type,!1);case 11:return ce(e.type.render,!1);case 1:return ce(e.type,!0);case 31:return Y("Activity");default:return""}}function Zt(e){try{var n="",a=null;do n+=pe(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ce=Object.prototype.hasOwnProperty,qt=o.unstable_scheduleCallback,L=o.unstable_cancelCallback,R=o.unstable_shouldYield,st=o.unstable_requestPaint,pt=o.unstable_now,St=o.unstable_getCurrentPriorityLevel,gt=o.unstable_ImmediatePriority,jt=o.unstable_UserBlockingPriority,Ut=o.unstable_NormalPriority,zt=o.unstable_LowPriority,me=o.unstable_IdlePriority,At=o.log,Pt=o.unstable_setDisableYieldValue,Yt=null,Xt=null;function Ot(e){if(typeof At=="function"&&Pt(e),Xt&&typeof Xt.setStrictMode=="function")try{Xt.setStrictMode(Yt,e)}catch{}}var Jt=Math.clz32?Math.clz32:j,ae=Math.log,Oe=Math.LN2;function j(e){return e>>>=0,e===0?32:31-(ae(e)/Oe|0)|0}var Rt=256,ft=262144,vt=4194304;function Ct(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Nt(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var u=0,h=e.suspendedLanes,M=e.pingedLanes;e=e.warmLanes;var A=r&134217727;return A!==0?(r=A&~h,r!==0?u=Ct(r):(M&=A,M!==0?u=Ct(M):a||(a=A&~e,a!==0&&(u=Ct(a))))):(A=r&~h,A!==0?u=Ct(A):M!==0?u=Ct(M):a||(a=r&~e,a!==0&&(u=Ct(a)))),u===0?0:n!==0&&n!==u&&(n&h)===0&&(h=u&-u,a=n&-n,h>=a||h===32&&(a&4194048)!==0)?n:u}function $t(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function je(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rn(){var e=vt;return vt<<=1,(vt&62914560)===0&&(vt=4194304),e}function Me(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function mn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function fi(e,n,a,r,u,h){var M=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var A=e.entanglements,H=e.expirationTimes,et=e.hiddenUpdates;for(a=M&~a;0<a;){var dt=31-Jt(a),_t=1<<dt;A[dt]=0,H[dt]=-1;var at=et[dt];if(at!==null)for(et[dt]=null,dt=0;dt<at.length;dt++){var lt=at[dt];lt!==null&&(lt.lane&=-536870913)}a&=~_t}r!==0&&Nr(e,r,0),h!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=h&~(M&~n))}function Nr(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-Jt(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Lr(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-Jt(a),u=1<<r;u&n|e[r]&n&&(e[r]|=n),a&=~u}}function Ei(e,n){var a=n&-n;return a=(a&42)!==0?1:Xa(a),(a&(e.suspendedLanes|n))!==0?0:a}function Xa(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function bs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Or(){var e=X.p;return e!==0?e:(e=window.event,e===void 0?32:lg(e.type))}function Wa(e,n){var a=X.p;try{return X.p=e,n()}finally{X.p=a}}var hi=Math.random().toString(36).slice(2),qe="__reactFiber$"+hi,gn="__reactProps$"+hi,Ni="__reactContainer$"+hi,zr="__reactEvents$"+hi,Ic="__reactListeners$"+hi,Hc="__reactHandles$"+hi,w="__reactResources$"+hi,W="__reactMarker$"+hi;function ot(e){delete e[qe],delete e[gn],delete e[zr],delete e[Ic],delete e[Hc]}function rt(e){var n=e[qe];if(n)return n;for(var a=e.parentNode;a;){if(n=a[Ni]||a[qe]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=W0(e);e!==null;){if(a=e[qe])return a;e=W0(e)}return n}e=a,a=e.parentNode}return null}function q(e){if(e=e[qe]||e[Ni]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Tt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function wt(e){var n=e[w];return n||(n=e[w]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Dt(e){e[W]=!0}var Gt=new Set,te={};function Qt(e,n){Bt(e,n),Bt(e+"Capture",n)}function Bt(e,n){for(te[e]=n,e=0;e<n.length;e++)Gt.add(n[e])}var ye=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),we={},ze={};function En(e){return Ce.call(ze,e)?!0:Ce.call(we,e)?!1:ye.test(e)?ze[e]=!0:(we[e]=!0,!1)}function ve(e,n,a){if(En(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Vt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function on(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+r)}}function ie(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Dn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function la(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,h=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(M){a=""+M,h.call(this,M)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(M){a=""+M},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function _n(e){if(!e._valueTracker){var n=Dn(e)?"checked":"value";e._valueTracker=la(e,n,""+e[n])}}function ca(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=Dn(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}function Re(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Jn=/[\n"\\]/g;function fn(e){return e.replace(Jn,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function bn(e,n,a,r,u,h,M,A){e.name="",M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?e.type=M:e.removeAttribute("type"),n!=null?M==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ie(n)):e.value!==""+ie(n)&&(e.value=""+ie(n)):M!=="submit"&&M!=="reset"||e.removeAttribute("value"),n!=null?$n(e,M,ie(n)):a!=null?$n(e,M,ie(a)):r!=null&&e.removeAttribute("value"),u==null&&h!=null&&(e.defaultChecked=!!h),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?e.name=""+ie(A):e.removeAttribute("name")}function di(e,n,a,r,u,h,M,A){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),n!=null||a!=null){if(!(h!=="submit"&&h!=="reset"||n!=null)){_n(e);return}a=a!=null?""+ie(a):"",n=n!=null?""+ie(n):a,A||n===e.value||(e.value=n),e.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=A?e.checked:!!r,e.defaultChecked=!!r,M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"&&(e.name=M),_n(e)}function $n(e,n,a){n==="number"&&Re(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Li(e,n,a,r){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&r&&(e[a].defaultSelected=!0)}else{for(a=""+ie(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Ld(e,n,a){if(n!=null&&(n=""+ie(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+ie(a):""}function Od(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ie(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),_n(e)}function Ts(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var yv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function zd(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||yv.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Pd(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="");for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&zd(e,u,r)}else for(var h in n)n.hasOwnProperty(h)&&zd(e,h,n[h])}function Gc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Sv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ho(e){return Sv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Oi(){}var Vc=null;function kc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var As=null,Rs=null;function Bd(e){var n=q(e);if(n&&(e=n.stateNode)){var a=e[gn]||null;t:switch(e=n.stateNode,n.type){case"input":if(bn(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+fn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var u=r[gn]||null;if(!u)throw Error(s(90));bn(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&ca(r)}break t;case"textarea":Ld(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Li(e,!!a.multiple,n,!1)}}}var jc=!1;function Fd(e,n,a){if(jc)return e(n,a);jc=!0;try{var r=e(n);return r}finally{if(jc=!1,(As!==null||Rs!==null)&&(Rl(),As&&(n=As,e=Rs,Rs=As=null,Bd(n),e)))for(n=0;n<e.length;n++)Bd(e[n])}}function Pr(e,n){var a=e.stateNode;if(a===null)return null;var r=a[gn]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var zi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xc=!1;if(zi)try{var Br={};Object.defineProperty(Br,"passive",{get:function(){Xc=!0}}),window.addEventListener("test",Br,Br),window.removeEventListener("test",Br,Br)}catch{Xc=!1}var ua=null,Wc=null,Go=null;function Id(){if(Go)return Go;var e,n=Wc,a=n.length,r,u="value"in ua?ua.value:ua.textContent,h=u.length;for(e=0;e<a&&n[e]===u[e];e++);var M=a-e;for(r=1;r<=M&&n[a-r]===u[h-r];r++);return Go=u.slice(e,1<r?1-r:void 0)}function Vo(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ko(){return!0}function Hd(){return!1}function Un(e){function n(a,r,u,h,M){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=h,this.target=M,this.currentTarget=null;for(var A in e)e.hasOwnProperty(A)&&(a=e[A],this[A]=a?a(h):h[A]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?ko:Hd,this.isPropagationStopped=Hd,this}return x(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ko)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ko)},persist:function(){},isPersistent:ko}),n}var qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jo=Un(qa),Fr=x({},qa,{view:0,detail:0}),Ev=Un(Fr),qc,Yc,Ir,Xo=x({},Fr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ir&&(Ir&&e.type==="mousemove"?(qc=e.screenX-Ir.screenX,Yc=e.screenY-Ir.screenY):Yc=qc=0,Ir=e),qc)},movementY:function(e){return"movementY"in e?e.movementY:Yc}}),Gd=Un(Xo),bv=x({},Xo,{dataTransfer:0}),Tv=Un(bv),Av=x({},Fr,{relatedTarget:0}),Zc=Un(Av),Rv=x({},qa,{animationName:0,elapsedTime:0,pseudoElement:0}),Cv=Un(Rv),wv=x({},qa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Dv=Un(wv),Uv=x({},qa,{data:0}),Vd=Un(Uv),Nv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Lv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ov={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zv(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Ov[e])?!!n[e]:!1}function Kc(){return zv}var Pv=x({},Fr,{key:function(e){if(e.key){var n=Nv[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Vo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Lv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kc,charCode:function(e){return e.type==="keypress"?Vo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Vo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Bv=Un(Pv),Fv=x({},Xo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),kd=Un(Fv),Iv=x({},Fr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kc}),Hv=Un(Iv),Gv=x({},qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vv=Un(Gv),kv=x({},Xo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),jv=Un(kv),Xv=x({},qa,{newState:0,oldState:0}),Wv=Un(Xv),qv=[9,13,27,32],Qc=zi&&"CompositionEvent"in window,Hr=null;zi&&"documentMode"in document&&(Hr=document.documentMode);var Yv=zi&&"TextEvent"in window&&!Hr,jd=zi&&(!Qc||Hr&&8<Hr&&11>=Hr),Xd=" ",Wd=!1;function qd(e,n){switch(e){case"keyup":return qv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Yd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Cs=!1;function Zv(e,n){switch(e){case"compositionend":return Yd(n);case"keypress":return n.which!==32?null:(Wd=!0,Xd);case"textInput":return e=n.data,e===Xd&&Wd?null:e;default:return null}}function Kv(e,n){if(Cs)return e==="compositionend"||!Qc&&qd(e,n)?(e=Id(),Go=Wc=ua=null,Cs=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return jd&&n.locale!=="ko"?null:n.data;default:return null}}var Qv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Qv[e.type]:n==="textarea"}function Kd(e,n,a,r){As?Rs?Rs.push(r):Rs=[r]:As=r,n=Ol(n,"onChange"),0<n.length&&(a=new jo("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Gr=null,Vr=null;function Jv(e){N0(e,0)}function Wo(e){var n=Tt(e);if(ca(n))return e}function Qd(e,n){if(e==="change")return n}var Jd=!1;if(zi){var Jc;if(zi){var $c="oninput"in document;if(!$c){var $d=document.createElement("div");$d.setAttribute("oninput","return;"),$c=typeof $d.oninput=="function"}Jc=$c}else Jc=!1;Jd=Jc&&(!document.documentMode||9<document.documentMode)}function tp(){Gr&&(Gr.detachEvent("onpropertychange",ep),Vr=Gr=null)}function ep(e){if(e.propertyName==="value"&&Wo(Vr)){var n=[];Kd(n,Vr,e,kc(e)),Fd(Jv,n)}}function $v(e,n,a){e==="focusin"?(tp(),Gr=n,Vr=a,Gr.attachEvent("onpropertychange",ep)):e==="focusout"&&tp()}function tx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Wo(Vr)}function ex(e,n){if(e==="click")return Wo(n)}function nx(e,n){if(e==="input"||e==="change")return Wo(n)}function ix(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Vn=typeof Object.is=="function"?Object.is:ix;function kr(e,n){if(Vn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!Ce.call(n,u)||!Vn(e[u],n[u]))return!1}return!0}function np(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ip(e,n){var a=np(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=np(a)}}function ap(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?ap(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function sp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Re(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Re(e.document)}return n}function tu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var ax=zi&&"documentMode"in document&&11>=document.documentMode,ws=null,eu=null,jr=null,nu=!1;function rp(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;nu||ws==null||ws!==Re(r)||(r=ws,"selectionStart"in r&&tu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),jr&&kr(jr,r)||(jr=r,r=Ol(eu,"onSelect"),0<r.length&&(n=new jo("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=ws)))}function Ya(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Ds={animationend:Ya("Animation","AnimationEnd"),animationiteration:Ya("Animation","AnimationIteration"),animationstart:Ya("Animation","AnimationStart"),transitionrun:Ya("Transition","TransitionRun"),transitionstart:Ya("Transition","TransitionStart"),transitioncancel:Ya("Transition","TransitionCancel"),transitionend:Ya("Transition","TransitionEnd")},iu={},op={};zi&&(op=document.createElement("div").style,"AnimationEvent"in window||(delete Ds.animationend.animation,delete Ds.animationiteration.animation,delete Ds.animationstart.animation),"TransitionEvent"in window||delete Ds.transitionend.transition);function Za(e){if(iu[e])return iu[e];if(!Ds[e])return e;var n=Ds[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in op)return iu[e]=n[a];return e}var lp=Za("animationend"),cp=Za("animationiteration"),up=Za("animationstart"),sx=Za("transitionrun"),rx=Za("transitionstart"),ox=Za("transitioncancel"),fp=Za("transitionend"),hp=new Map,au="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");au.push("scrollEnd");function pi(e,n){hp.set(e,n),Qt(n,[e])}var qo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ti=[],Us=0,su=0;function Yo(){for(var e=Us,n=su=Us=0;n<e;){var a=ti[n];ti[n++]=null;var r=ti[n];ti[n++]=null;var u=ti[n];ti[n++]=null;var h=ti[n];if(ti[n++]=null,r!==null&&u!==null){var M=r.pending;M===null?u.next=u:(u.next=M.next,M.next=u),r.pending=u}h!==0&&dp(a,u,h)}}function Zo(e,n,a,r){ti[Us++]=e,ti[Us++]=n,ti[Us++]=a,ti[Us++]=r,su|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ru(e,n,a,r){return Zo(e,n,a,r),Ko(e)}function Ka(e,n){return Zo(e,null,null,n),Ko(e)}function dp(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var u=!1,h=e.return;h!==null;)h.childLanes|=a,r=h.alternate,r!==null&&(r.childLanes|=a),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(u=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,u&&n!==null&&(u=31-Jt(a),e=h.hiddenUpdates,r=e[u],r===null?e[u]=[n]:r.push(n),n.lane=a|536870912),h):null}function Ko(e){if(50<ho)throw ho=0,gf=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Ns={};function lx(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kn(e,n,a,r){return new lx(e,n,a,r)}function ou(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Pi(e,n){var a=e.alternate;return a===null?(a=kn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function pp(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Qo(e,n,a,r,u,h){var M=0;if(r=e,typeof e=="function")ou(e)&&(M=1);else if(typeof e=="string")M=dy(e,a,J.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case D:return e=kn(31,a,n,u),e.elementType=D,e.lanes=h,e;case b:return Qa(a.children,u,h,n);case S:M=8,u|=24;break;case v:return e=kn(12,a,n,u|2),e.elementType=v,e.lanes=h,e;case Q:return e=kn(13,a,n,u),e.elementType=Q,e.lanes=h,e;case F:return e=kn(19,a,n,u),e.elementType=F,e.lanes=h,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case N:M=10;break t;case O:M=9;break t;case U:M=11;break t;case z:M=14;break t;case G:M=16,r=null;break t}M=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=kn(M,a,n,u),n.elementType=e,n.type=r,n.lanes=h,n}function Qa(e,n,a,r){return e=kn(7,e,r,n),e.lanes=a,e}function lu(e,n,a){return e=kn(6,e,null,n),e.lanes=a,e}function mp(e){var n=kn(18,null,null,0);return n.stateNode=e,n}function cu(e,n,a){return n=kn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var gp=new WeakMap;function ei(e,n){if(typeof e=="object"&&e!==null){var a=gp.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Zt(n)},gp.set(e,n),n)}return{value:e,source:n,stack:Zt(n)}}var Ls=[],Os=0,Jo=null,Xr=0,ni=[],ii=0,fa=null,bi=1,Ti="";function Bi(e,n){Ls[Os++]=Xr,Ls[Os++]=Jo,Jo=e,Xr=n}function _p(e,n,a){ni[ii++]=bi,ni[ii++]=Ti,ni[ii++]=fa,fa=e;var r=bi;e=Ti;var u=32-Jt(r)-1;r&=~(1<<u),a+=1;var h=32-Jt(n)+u;if(30<h){var M=u-u%5;h=(r&(1<<M)-1).toString(32),r>>=M,u-=M,bi=1<<32-Jt(n)+u|a<<u|r,Ti=h+e}else bi=1<<h|a<<u|r,Ti=e}function uu(e){e.return!==null&&(Bi(e,1),_p(e,1,0))}function fu(e){for(;e===Jo;)Jo=Ls[--Os],Ls[Os]=null,Xr=Ls[--Os],Ls[Os]=null;for(;e===fa;)fa=ni[--ii],ni[ii]=null,Ti=ni[--ii],ni[ii]=null,bi=ni[--ii],ni[ii]=null}function vp(e,n){ni[ii++]=bi,ni[ii++]=Ti,ni[ii++]=fa,bi=n.id,Ti=n.overflow,fa=e}var vn=null,Ge=null,xe=!1,ha=null,ai=!1,hu=Error(s(519));function da(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Wr(ei(n,e)),hu}function xp(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[qe]=e,n[gn]=r,a){case"dialog":de("cancel",n),de("close",n);break;case"iframe":case"object":case"embed":de("load",n);break;case"video":case"audio":for(a=0;a<mo.length;a++)de(mo[a],n);break;case"source":de("error",n);break;case"img":case"image":case"link":de("error",n),de("load",n);break;case"details":de("toggle",n);break;case"input":de("invalid",n),di(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":de("invalid",n);break;case"textarea":de("invalid",n),Od(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||P0(n.textContent,a)?(r.popover!=null&&(de("beforetoggle",n),de("toggle",n)),r.onScroll!=null&&de("scroll",n),r.onScrollEnd!=null&&de("scrollend",n),r.onClick!=null&&(n.onclick=Oi),n=!0):n=!1,n||da(e,!0)}function yp(e){for(vn=e.return;vn;)switch(vn.tag){case 5:case 31:case 13:ai=!1;return;case 27:case 3:ai=!0;return;default:vn=vn.return}}function zs(e){if(e!==vn)return!1;if(!xe)return yp(e),xe=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Uf(e.type,e.memoizedProps)),a=!a),a&&Ge&&da(e),yp(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ge=X0(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ge=X0(e)}else n===27?(n=Ge,Ra(e.type)?(e=Pf,Pf=null,Ge=e):Ge=n):Ge=vn?ri(e.stateNode.nextSibling):null;return!0}function Ja(){Ge=vn=null,xe=!1}function du(){var e=ha;return e!==null&&(zn===null?zn=e:zn.push.apply(zn,e),ha=null),e}function Wr(e){ha===null?ha=[e]:ha.push(e)}var pu=P(null),$a=null,Fi=null;function pa(e,n,a){Mt(pu,n._currentValue),n._currentValue=a}function Ii(e){e._currentValue=pu.current,it(pu)}function mu(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function gu(e,n,a,r){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var h=u.dependencies;if(h!==null){var M=u.child;h=h.firstContext;t:for(;h!==null;){var A=h;h=u;for(var H=0;H<n.length;H++)if(A.context===n[H]){h.lanes|=a,A=h.alternate,A!==null&&(A.lanes|=a),mu(h.return,a,e),r||(M=null);break t}h=A.next}}else if(u.tag===18){if(M=u.return,M===null)throw Error(s(341));M.lanes|=a,h=M.alternate,h!==null&&(h.lanes|=a),mu(M,a,e),M=null}else M=u.child;if(M!==null)M.return=u;else for(M=u;M!==null;){if(M===e){M=null;break}if(u=M.sibling,u!==null){u.return=M.return,M=u;break}M=M.return}u=M}}function Ps(e,n,a,r){e=null;for(var u=n,h=!1;u!==null;){if(!h){if((u.flags&524288)!==0)h=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var M=u.alternate;if(M===null)throw Error(s(387));if(M=M.memoizedProps,M!==null){var A=u.type;Vn(u.pendingProps.value,M.value)||(e!==null?e.push(A):e=[A])}}else if(u===yt.current){if(M=u.alternate,M===null)throw Error(s(387));M.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(yo):e=[yo])}u=u.return}e!==null&&gu(n,e,a,r),n.flags|=262144}function $o(e){for(e=e.firstContext;e!==null;){if(!Vn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ts(e){$a=e,Fi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function xn(e){return Mp($a,e)}function tl(e,n){return $a===null&&ts(e),Mp(e,n)}function Mp(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Fi===null){if(e===null)throw Error(s(308));Fi=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Fi=Fi.next=n;return a}var cx=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},ux=o.unstable_scheduleCallback,fx=o.unstable_NormalPriority,$e={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function _u(){return{controller:new cx,data:new Map,refCount:0}}function qr(e){e.refCount--,e.refCount===0&&ux(fx,function(){e.controller.abort()})}var Yr=null,vu=0,Bs=0,Fs=null;function hx(e,n){if(Yr===null){var a=Yr=[];vu=0,Bs=Sf(),Fs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return vu++,n.then(Sp,Sp),n}function Sp(){if(--vu===0&&Yr!==null){Fs!==null&&(Fs.status="fulfilled");var e=Yr;Yr=null,Bs=0,Fs=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function dx(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Ep=B.S;B.S=function(e,n){r0=pt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&hx(e,n),Ep!==null&&Ep(e,n)};var es=P(null);function xu(){var e=es.current;return e!==null?e:He.pooledCache}function el(e,n){n===null?Mt(es,es.current):Mt(es,n.pool)}function bp(){var e=xu();return e===null?null:{parent:$e._currentValue,pool:e}}var Is=Error(s(460)),yu=Error(s(474)),nl=Error(s(542)),il={then:function(){}};function Tp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ap(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Oi,Oi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Cp(e),e;default:if(typeof n.status=="string")n.then(Oi,Oi);else{if(e=He,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Cp(e),e}throw is=n,Is}}function ns(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(is=a,Is):a}}var is=null;function Rp(){if(is===null)throw Error(s(459));var e=is;return is=null,e}function Cp(e){if(e===Is||e===nl)throw Error(s(483))}var Hs=null,Zr=0;function al(e){var n=Zr;return Zr+=1,Hs===null&&(Hs=[]),Ap(Hs,e,n)}function Kr(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function sl(e,n){throw n.$$typeof===g?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function wp(e){function n(K,V){if(e){var tt=K.deletions;tt===null?(K.deletions=[V],K.flags|=16):tt.push(V)}}function a(K,V){if(!e)return null;for(;V!==null;)n(K,V),V=V.sibling;return null}function r(K){for(var V=new Map;K!==null;)K.key!==null?V.set(K.key,K):V.set(K.index,K),K=K.sibling;return V}function u(K,V){return K=Pi(K,V),K.index=0,K.sibling=null,K}function h(K,V,tt){return K.index=tt,e?(tt=K.alternate,tt!==null?(tt=tt.index,tt<V?(K.flags|=67108866,V):tt):(K.flags|=67108866,V)):(K.flags|=1048576,V)}function M(K){return e&&K.alternate===null&&(K.flags|=67108866),K}function A(K,V,tt,mt){return V===null||V.tag!==6?(V=lu(tt,K.mode,mt),V.return=K,V):(V=u(V,tt),V.return=K,V)}function H(K,V,tt,mt){var Wt=tt.type;return Wt===b?dt(K,V,tt.props.children,mt,tt.key):V!==null&&(V.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===G&&ns(Wt)===V.type)?(V=u(V,tt.props),Kr(V,tt),V.return=K,V):(V=Qo(tt.type,tt.key,tt.props,null,K.mode,mt),Kr(V,tt),V.return=K,V)}function et(K,V,tt,mt){return V===null||V.tag!==4||V.stateNode.containerInfo!==tt.containerInfo||V.stateNode.implementation!==tt.implementation?(V=cu(tt,K.mode,mt),V.return=K,V):(V=u(V,tt.children||[]),V.return=K,V)}function dt(K,V,tt,mt,Wt){return V===null||V.tag!==7?(V=Qa(tt,K.mode,mt,Wt),V.return=K,V):(V=u(V,tt),V.return=K,V)}function _t(K,V,tt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=lu(""+V,K.mode,tt),V.return=K,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case y:return tt=Qo(V.type,V.key,V.props,null,K.mode,tt),Kr(tt,V),tt.return=K,tt;case E:return V=cu(V,K.mode,tt),V.return=K,V;case G:return V=ns(V),_t(K,V,tt)}if(ct(V)||$(V))return V=Qa(V,K.mode,tt,null),V.return=K,V;if(typeof V.then=="function")return _t(K,al(V),tt);if(V.$$typeof===N)return _t(K,tl(K,V),tt);sl(K,V)}return null}function at(K,V,tt,mt){var Wt=V!==null?V.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Wt!==null?null:A(K,V,""+tt,mt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case y:return tt.key===Wt?H(K,V,tt,mt):null;case E:return tt.key===Wt?et(K,V,tt,mt):null;case G:return tt=ns(tt),at(K,V,tt,mt)}if(ct(tt)||$(tt))return Wt!==null?null:dt(K,V,tt,mt,null);if(typeof tt.then=="function")return at(K,V,al(tt),mt);if(tt.$$typeof===N)return at(K,V,tl(K,tt),mt);sl(K,tt)}return null}function lt(K,V,tt,mt,Wt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return K=K.get(tt)||null,A(V,K,""+mt,Wt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case y:return K=K.get(mt.key===null?tt:mt.key)||null,H(V,K,mt,Wt);case E:return K=K.get(mt.key===null?tt:mt.key)||null,et(V,K,mt,Wt);case G:return mt=ns(mt),lt(K,V,tt,mt,Wt)}if(ct(mt)||$(mt))return K=K.get(tt)||null,dt(V,K,mt,Wt,null);if(typeof mt.then=="function")return lt(K,V,tt,al(mt),Wt);if(mt.$$typeof===N)return lt(K,V,tt,tl(V,mt),Wt);sl(V,mt)}return null}function Ft(K,V,tt,mt){for(var Wt=null,Ee=null,kt=V,re=V=0,_e=null;kt!==null&&re<tt.length;re++){kt.index>re?(_e=kt,kt=null):_e=kt.sibling;var be=at(K,kt,tt[re],mt);if(be===null){kt===null&&(kt=_e);break}e&&kt&&be.alternate===null&&n(K,kt),V=h(be,V,re),Ee===null?Wt=be:Ee.sibling=be,Ee=be,kt=_e}if(re===tt.length)return a(K,kt),xe&&Bi(K,re),Wt;if(kt===null){for(;re<tt.length;re++)kt=_t(K,tt[re],mt),kt!==null&&(V=h(kt,V,re),Ee===null?Wt=kt:Ee.sibling=kt,Ee=kt);return xe&&Bi(K,re),Wt}for(kt=r(kt);re<tt.length;re++)_e=lt(kt,K,re,tt[re],mt),_e!==null&&(e&&_e.alternate!==null&&kt.delete(_e.key===null?re:_e.key),V=h(_e,V,re),Ee===null?Wt=_e:Ee.sibling=_e,Ee=_e);return e&&kt.forEach(function(Na){return n(K,Na)}),xe&&Bi(K,re),Wt}function Kt(K,V,tt,mt){if(tt==null)throw Error(s(151));for(var Wt=null,Ee=null,kt=V,re=V=0,_e=null,be=tt.next();kt!==null&&!be.done;re++,be=tt.next()){kt.index>re?(_e=kt,kt=null):_e=kt.sibling;var Na=at(K,kt,be.value,mt);if(Na===null){kt===null&&(kt=_e);break}e&&kt&&Na.alternate===null&&n(K,kt),V=h(Na,V,re),Ee===null?Wt=Na:Ee.sibling=Na,Ee=Na,kt=_e}if(be.done)return a(K,kt),xe&&Bi(K,re),Wt;if(kt===null){for(;!be.done;re++,be=tt.next())be=_t(K,be.value,mt),be!==null&&(V=h(be,V,re),Ee===null?Wt=be:Ee.sibling=be,Ee=be);return xe&&Bi(K,re),Wt}for(kt=r(kt);!be.done;re++,be=tt.next())be=lt(kt,K,re,be.value,mt),be!==null&&(e&&be.alternate!==null&&kt.delete(be.key===null?re:be.key),V=h(be,V,re),Ee===null?Wt=be:Ee.sibling=be,Ee=be);return e&&kt.forEach(function(by){return n(K,by)}),xe&&Bi(K,re),Wt}function Fe(K,V,tt,mt){if(typeof tt=="object"&&tt!==null&&tt.type===b&&tt.key===null&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case y:t:{for(var Wt=tt.key;V!==null;){if(V.key===Wt){if(Wt=tt.type,Wt===b){if(V.tag===7){a(K,V.sibling),mt=u(V,tt.props.children),mt.return=K,K=mt;break t}}else if(V.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===G&&ns(Wt)===V.type){a(K,V.sibling),mt=u(V,tt.props),Kr(mt,tt),mt.return=K,K=mt;break t}a(K,V);break}else n(K,V);V=V.sibling}tt.type===b?(mt=Qa(tt.props.children,K.mode,mt,tt.key),mt.return=K,K=mt):(mt=Qo(tt.type,tt.key,tt.props,null,K.mode,mt),Kr(mt,tt),mt.return=K,K=mt)}return M(K);case E:t:{for(Wt=tt.key;V!==null;){if(V.key===Wt)if(V.tag===4&&V.stateNode.containerInfo===tt.containerInfo&&V.stateNode.implementation===tt.implementation){a(K,V.sibling),mt=u(V,tt.children||[]),mt.return=K,K=mt;break t}else{a(K,V);break}else n(K,V);V=V.sibling}mt=cu(tt,K.mode,mt),mt.return=K,K=mt}return M(K);case G:return tt=ns(tt),Fe(K,V,tt,mt)}if(ct(tt))return Ft(K,V,tt,mt);if($(tt)){if(Wt=$(tt),typeof Wt!="function")throw Error(s(150));return tt=Wt.call(tt),Kt(K,V,tt,mt)}if(typeof tt.then=="function")return Fe(K,V,al(tt),mt);if(tt.$$typeof===N)return Fe(K,V,tl(K,tt),mt);sl(K,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,V!==null&&V.tag===6?(a(K,V.sibling),mt=u(V,tt),mt.return=K,K=mt):(a(K,V),mt=lu(tt,K.mode,mt),mt.return=K,K=mt),M(K)):a(K,V)}return function(K,V,tt,mt){try{Zr=0;var Wt=Fe(K,V,tt,mt);return Hs=null,Wt}catch(kt){if(kt===Is||kt===nl)throw kt;var Ee=kn(29,kt,null,K.mode);return Ee.lanes=mt,Ee.return=K,Ee}finally{}}}var as=wp(!0),Dp=wp(!1),ma=!1;function Mu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Su(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ga(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function _a(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Te&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Ko(e),dp(e,null,a),n}return Zo(e,r,n,a),Ko(e)}function Qr(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Lr(e,a)}}function Eu(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,h=null;if(a=a.firstBaseUpdate,a!==null){do{var M={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};h===null?u=h=M:h=h.next=M,a=a.next}while(a!==null);h===null?u=h=n:h=h.next=n}else u=h=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:h,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var bu=!1;function Jr(){if(bu){var e=Fs;if(e!==null)throw e}}function $r(e,n,a,r){bu=!1;var u=e.updateQueue;ma=!1;var h=u.firstBaseUpdate,M=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var H=A,et=H.next;H.next=null,M===null?h=et:M.next=et,M=H;var dt=e.alternate;dt!==null&&(dt=dt.updateQueue,A=dt.lastBaseUpdate,A!==M&&(A===null?dt.firstBaseUpdate=et:A.next=et,dt.lastBaseUpdate=H))}if(h!==null){var _t=u.baseState;M=0,dt=et=H=null,A=h;do{var at=A.lane&-536870913,lt=at!==A.lane;if(lt?(ge&at)===at:(r&at)===at){at!==0&&at===Bs&&(bu=!0),dt!==null&&(dt=dt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Ft=e,Kt=A;at=n;var Fe=a;switch(Kt.tag){case 1:if(Ft=Kt.payload,typeof Ft=="function"){_t=Ft.call(Fe,_t,at);break t}_t=Ft;break t;case 3:Ft.flags=Ft.flags&-65537|128;case 0:if(Ft=Kt.payload,at=typeof Ft=="function"?Ft.call(Fe,_t,at):Ft,at==null)break t;_t=x({},_t,at);break t;case 2:ma=!0}}at=A.callback,at!==null&&(e.flags|=64,lt&&(e.flags|=8192),lt=u.callbacks,lt===null?u.callbacks=[at]:lt.push(at))}else lt={lane:at,tag:A.tag,payload:A.payload,callback:A.callback,next:null},dt===null?(et=dt=lt,H=_t):dt=dt.next=lt,M|=at;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;lt=A,A=lt.next,lt.next=null,u.lastBaseUpdate=lt,u.shared.pending=null}}while(!0);dt===null&&(H=_t),u.baseState=H,u.firstBaseUpdate=et,u.lastBaseUpdate=dt,h===null&&(u.shared.lanes=0),Sa|=M,e.lanes=M,e.memoizedState=_t}}function Up(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function Np(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Up(a[e],n)}var Gs=P(null),rl=P(0);function Lp(e,n){e=Yi,Mt(rl,e),Mt(Gs,n),Yi=e|n.baseLanes}function Tu(){Mt(rl,Yi),Mt(Gs,Gs.current)}function Au(){Yi=rl.current,it(Gs),it(rl)}var jn=P(null),si=null;function va(e){var n=e.alternate;Mt(Qe,Qe.current&1),Mt(jn,e),si===null&&(n===null||Gs.current!==null||n.memoizedState!==null)&&(si=e)}function Ru(e){Mt(Qe,Qe.current),Mt(jn,e),si===null&&(si=e)}function Op(e){e.tag===22?(Mt(Qe,Qe.current),Mt(jn,e),si===null&&(si=e)):xa()}function xa(){Mt(Qe,Qe.current),Mt(jn,jn.current)}function Xn(e){it(jn),si===e&&(si=null),it(Qe)}var Qe=P(0);function ol(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Of(a)||zf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Hi=0,se=null,Pe=null,tn=null,ll=!1,Vs=!1,ss=!1,cl=0,to=0,ks=null,px=0;function Ye(){throw Error(s(321))}function Cu(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Vn(e[a],n[a]))return!1;return!0}function wu(e,n,a,r,u,h){return Hi=h,se=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,B.H=e===null||e.memoizedState===null?_m:ju,ss=!1,h=a(r,u),ss=!1,Vs&&(h=Pp(n,a,r,u)),zp(e),h}function zp(e){B.H=io;var n=Pe!==null&&Pe.next!==null;if(Hi=0,tn=Pe=se=null,ll=!1,to=0,ks=null,n)throw Error(s(300));e===null||en||(e=e.dependencies,e!==null&&$o(e)&&(en=!0))}function Pp(e,n,a,r){se=e;var u=0;do{if(Vs&&(ks=null),to=0,Vs=!1,25<=u)throw Error(s(301));if(u+=1,tn=Pe=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}B.H=vm,h=n(a,r)}while(Vs);return h}function mx(){var e=B.H,n=e.useState()[0];return n=typeof n.then=="function"?eo(n):n,e=e.useState()[0],(Pe!==null?Pe.memoizedState:null)!==e&&(se.flags|=1024),n}function Du(){var e=cl!==0;return cl=0,e}function Uu(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Nu(e){if(ll){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}ll=!1}Hi=0,tn=Pe=se=null,Vs=!1,to=cl=0,ks=null}function Cn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tn===null?se.memoizedState=tn=e:tn=tn.next=e,tn}function Je(){if(Pe===null){var e=se.alternate;e=e!==null?e.memoizedState:null}else e=Pe.next;var n=tn===null?se.memoizedState:tn.next;if(n!==null)tn=n,Pe=e;else{if(e===null)throw se.alternate===null?Error(s(467)):Error(s(310));Pe=e,e={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},tn===null?se.memoizedState=tn=e:tn=tn.next=e}return tn}function ul(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function eo(e){var n=to;return to+=1,ks===null&&(ks=[]),e=Ap(ks,e,n),n=se,(tn===null?n.memoizedState:tn.next)===null&&(n=n.alternate,B.H=n===null||n.memoizedState===null?_m:ju),e}function fl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return eo(e);if(e.$$typeof===N)return xn(e)}throw Error(s(438,String(e)))}function Lu(e){var n=null,a=se.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=se.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=ul(),se.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=C;return n.index++,a}function Gi(e,n){return typeof n=="function"?n(e):n}function hl(e){var n=Je();return Ou(n,Pe,e)}function Ou(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=e.baseQueue,h=r.pending;if(h!==null){if(u!==null){var M=u.next;u.next=h.next,h.next=M}n.baseQueue=u=h,r.pending=null}if(h=e.baseState,u===null)e.memoizedState=h;else{n=u.next;var A=M=null,H=null,et=n,dt=!1;do{var _t=et.lane&-536870913;if(_t!==et.lane?(ge&_t)===_t:(Hi&_t)===_t){var at=et.revertLane;if(at===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null}),_t===Bs&&(dt=!0);else if((Hi&at)===at){et=et.next,at===Bs&&(dt=!0);continue}else _t={lane:0,revertLane:et.revertLane,gesture:null,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null},H===null?(A=H=_t,M=h):H=H.next=_t,se.lanes|=at,Sa|=at;_t=et.action,ss&&a(h,_t),h=et.hasEagerState?et.eagerState:a(h,_t)}else at={lane:_t,revertLane:et.revertLane,gesture:et.gesture,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null},H===null?(A=H=at,M=h):H=H.next=at,se.lanes|=_t,Sa|=_t;et=et.next}while(et!==null&&et!==n);if(H===null?M=h:H.next=A,!Vn(h,e.memoizedState)&&(en=!0,dt&&(a=Fs,a!==null)))throw a;e.memoizedState=h,e.baseState=M,e.baseQueue=H,r.lastRenderedState=h}return u===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function zu(e){var n=Je(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,u=a.pending,h=n.memoizedState;if(u!==null){a.pending=null;var M=u=u.next;do h=e(h,M.action),M=M.next;while(M!==u);Vn(h,n.memoizedState)||(en=!0),n.memoizedState=h,n.baseQueue===null&&(n.baseState=h),a.lastRenderedState=h}return[h,r]}function Bp(e,n,a){var r=se,u=Je(),h=xe;if(h){if(a===void 0)throw Error(s(407));a=a()}else a=n();var M=!Vn((Pe||u).memoizedState,a);if(M&&(u.memoizedState=a,en=!0),u=u.queue,Fu(Hp.bind(null,r,u,e),[e]),u.getSnapshot!==n||M||tn!==null&&tn.memoizedState.tag&1){if(r.flags|=2048,js(9,{destroy:void 0},Ip.bind(null,r,u,a,n),null),He===null)throw Error(s(349));h||(Hi&127)!==0||Fp(r,n,a)}return a}function Fp(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=se.updateQueue,n===null?(n=ul(),se.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Ip(e,n,a,r){n.value=a,n.getSnapshot=r,Gp(n)&&Vp(e)}function Hp(e,n,a){return a(function(){Gp(n)&&Vp(e)})}function Gp(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Vn(e,a)}catch{return!0}}function Vp(e){var n=Ka(e,2);n!==null&&Pn(n,e,2)}function Pu(e){var n=Cn();if(typeof e=="function"){var a=e;if(e=a(),ss){Ot(!0);try{a()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gi,lastRenderedState:e},n}function kp(e,n,a,r){return e.baseState=a,Ou(e,Pe,typeof r=="function"?r:Gi)}function gx(e,n,a,r,u){if(ml(e))throw Error(s(485));if(e=n.action,e!==null){var h={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(M){h.listeners.push(M)}};B.T!==null?a(!0):h.isTransition=!1,r(h),a=n.pending,a===null?(h.next=n.pending=h,jp(n,h)):(h.next=a.next,n.pending=a.next=h)}}function jp(e,n){var a=n.action,r=n.payload,u=e.state;if(n.isTransition){var h=B.T,M={};B.T=M;try{var A=a(u,r),H=B.S;H!==null&&H(M,A),Xp(e,n,A)}catch(et){Bu(e,n,et)}finally{h!==null&&M.types!==null&&(h.types=M.types),B.T=h}}else try{h=a(u,r),Xp(e,n,h)}catch(et){Bu(e,n,et)}}function Xp(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Wp(e,n,r)},function(r){return Bu(e,n,r)}):Wp(e,n,a)}function Wp(e,n,a){n.status="fulfilled",n.value=a,qp(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,jp(e,a)))}function Bu(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,qp(n),n=n.next;while(n!==r)}e.action=null}function qp(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Yp(e,n){return n}function Zp(e,n){if(xe){var a=He.formState;if(a!==null){t:{var r=se;if(xe){if(Ge){e:{for(var u=Ge,h=ai;u.nodeType!==8;){if(!h){u=null;break e}if(u=ri(u.nextSibling),u===null){u=null;break e}}h=u.data,u=h==="F!"||h==="F"?u:null}if(u){Ge=ri(u.nextSibling),r=u.data==="F!";break t}}da(r)}r=!1}r&&(n=a[0])}}return a=Cn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yp,lastRenderedState:n},a.queue=r,a=pm.bind(null,se,r),r.dispatch=a,r=Pu(!1),h=ku.bind(null,se,!1,r.queue),r=Cn(),u={state:n,dispatch:null,action:e,pending:null},r.queue=u,a=gx.bind(null,se,u,h,a),u.dispatch=a,r.memoizedState=e,[n,a,!1]}function Kp(e){var n=Je();return Qp(n,Pe,e)}function Qp(e,n,a){if(n=Ou(e,n,Yp)[0],e=hl(Gi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=eo(n)}catch(M){throw M===Is?nl:M}else r=n;n=Je();var u=n.queue,h=u.dispatch;return a!==n.memoizedState&&(se.flags|=2048,js(9,{destroy:void 0},_x.bind(null,u,a),null)),[r,h,e]}function _x(e,n){e.action=n}function Jp(e){var n=Je(),a=Pe;if(a!==null)return Qp(n,a,e);Je(),n=n.memoizedState,a=Je();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function js(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=se.updateQueue,n===null&&(n=ul(),se.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function $p(){return Je().memoizedState}function dl(e,n,a,r){var u=Cn();se.flags|=e,u.memoizedState=js(1|n,{destroy:void 0},a,r===void 0?null:r)}function pl(e,n,a,r){var u=Je();r=r===void 0?null:r;var h=u.memoizedState.inst;Pe!==null&&r!==null&&Cu(r,Pe.memoizedState.deps)?u.memoizedState=js(n,h,a,r):(se.flags|=e,u.memoizedState=js(1|n,h,a,r))}function tm(e,n){dl(8390656,8,e,n)}function Fu(e,n){pl(2048,8,e,n)}function vx(e){se.flags|=4;var n=se.updateQueue;if(n===null)n=ul(),se.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function em(e){var n=Je().memoizedState;return vx({ref:n,nextImpl:e}),function(){if((Te&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function nm(e,n){return pl(4,2,e,n)}function im(e,n){return pl(4,4,e,n)}function am(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function sm(e,n,a){a=a!=null?a.concat([e]):null,pl(4,4,am.bind(null,n,e),a)}function Iu(){}function rm(e,n){var a=Je();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Cu(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function om(e,n){var a=Je();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Cu(n,r[1]))return r[0];if(r=e(),ss){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[r,n],r}function Hu(e,n,a){return a===void 0||(Hi&1073741824)!==0&&(ge&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=l0(),se.lanes|=e,Sa|=e,a)}function lm(e,n,a,r){return Vn(a,n)?a:Gs.current!==null?(e=Hu(e,a,r),Vn(e,n)||(en=!0),e):(Hi&42)===0||(Hi&1073741824)!==0&&(ge&261930)===0?(en=!0,e.memoizedState=a):(e=l0(),se.lanes|=e,Sa|=e,n)}function cm(e,n,a,r,u){var h=X.p;X.p=h!==0&&8>h?h:8;var M=B.T,A={};B.T=A,ku(e,!1,n,a);try{var H=u(),et=B.S;if(et!==null&&et(A,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var dt=dx(H,r);no(e,n,dt,Yn(e))}else no(e,n,r,Yn(e))}catch(_t){no(e,n,{then:function(){},status:"rejected",reason:_t},Yn())}finally{X.p=h,M!==null&&A.types!==null&&(M.types=A.types),B.T=M}}function xx(){}function Gu(e,n,a,r){if(e.tag!==5)throw Error(s(476));var u=um(e).queue;cm(e,u,n,Z,a===null?xx:function(){return fm(e),a(r)})}function um(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Z,baseState:Z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gi,lastRenderedState:Z},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gi,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function fm(e){var n=um(e);n.next===null&&(n=e.alternate.memoizedState),no(e,n.next.queue,{},Yn())}function Vu(){return xn(yo)}function hm(){return Je().memoizedState}function dm(){return Je().memoizedState}function yx(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Yn();e=ga(a);var r=_a(n,e,a);r!==null&&(Pn(r,n,a),Qr(r,n,a)),n={cache:_u()},e.payload=n;return}n=n.return}}function Mx(e,n,a){var r=Yn();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ml(e)?mm(n,a):(a=ru(e,n,a,r),a!==null&&(Pn(a,e,r),gm(a,n,r)))}function pm(e,n,a){var r=Yn();no(e,n,a,r)}function no(e,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ml(e))mm(n,u);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=n.lastRenderedReducer,h!==null))try{var M=n.lastRenderedState,A=h(M,a);if(u.hasEagerState=!0,u.eagerState=A,Vn(A,M))return Zo(e,n,u,0),He===null&&Yo(),!1}catch{}finally{}if(a=ru(e,n,u,r),a!==null)return Pn(a,e,r),gm(a,n,r),!0}return!1}function ku(e,n,a,r){if(r={lane:2,revertLane:Sf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ml(e)){if(n)throw Error(s(479))}else n=ru(e,a,r,2),n!==null&&Pn(n,e,2)}function ml(e){var n=e.alternate;return e===se||n!==null&&n===se}function mm(e,n){Vs=ll=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function gm(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Lr(e,a)}}var io={readContext:xn,use:fl,useCallback:Ye,useContext:Ye,useEffect:Ye,useImperativeHandle:Ye,useLayoutEffect:Ye,useInsertionEffect:Ye,useMemo:Ye,useReducer:Ye,useRef:Ye,useState:Ye,useDebugValue:Ye,useDeferredValue:Ye,useTransition:Ye,useSyncExternalStore:Ye,useId:Ye,useHostTransitionStatus:Ye,useFormState:Ye,useActionState:Ye,useOptimistic:Ye,useMemoCache:Ye,useCacheRefresh:Ye};io.useEffectEvent=Ye;var _m={readContext:xn,use:fl,useCallback:function(e,n){return Cn().memoizedState=[e,n===void 0?null:n],e},useContext:xn,useEffect:tm,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,dl(4194308,4,am.bind(null,n,e),a)},useLayoutEffect:function(e,n){return dl(4194308,4,e,n)},useInsertionEffect:function(e,n){dl(4,2,e,n)},useMemo:function(e,n){var a=Cn();n=n===void 0?null:n;var r=e();if(ss){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Cn();if(a!==void 0){var u=a(n);if(ss){Ot(!0);try{a(n)}finally{Ot(!1)}}}else u=n;return r.memoizedState=r.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},r.queue=e,e=e.dispatch=Mx.bind(null,se,e),[r.memoizedState,e]},useRef:function(e){var n=Cn();return e={current:e},n.memoizedState=e},useState:function(e){e=Pu(e);var n=e.queue,a=pm.bind(null,se,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Iu,useDeferredValue:function(e,n){var a=Cn();return Hu(a,e,n)},useTransition:function(){var e=Pu(!1);return e=cm.bind(null,se,e.queue,!0,!1),Cn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=se,u=Cn();if(xe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),He===null)throw Error(s(349));(ge&127)!==0||Fp(r,n,a)}u.memoizedState=a;var h={value:a,getSnapshot:n};return u.queue=h,tm(Hp.bind(null,r,h,e),[e]),r.flags|=2048,js(9,{destroy:void 0},Ip.bind(null,r,h,a,n),null),a},useId:function(){var e=Cn(),n=He.identifierPrefix;if(xe){var a=Ti,r=bi;a=(r&~(1<<32-Jt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=px++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Vu,useFormState:Zp,useActionState:Zp,useOptimistic:function(e){var n=Cn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ku.bind(null,se,!0,a),a.dispatch=n,[e,n]},useMemoCache:Lu,useCacheRefresh:function(){return Cn().memoizedState=yx.bind(null,se)},useEffectEvent:function(e){var n=Cn(),a={impl:e};return n.memoizedState=a,function(){if((Te&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},ju={readContext:xn,use:fl,useCallback:rm,useContext:xn,useEffect:Fu,useImperativeHandle:sm,useInsertionEffect:nm,useLayoutEffect:im,useMemo:om,useReducer:hl,useRef:$p,useState:function(){return hl(Gi)},useDebugValue:Iu,useDeferredValue:function(e,n){var a=Je();return lm(a,Pe.memoizedState,e,n)},useTransition:function(){var e=hl(Gi)[0],n=Je().memoizedState;return[typeof e=="boolean"?e:eo(e),n]},useSyncExternalStore:Bp,useId:hm,useHostTransitionStatus:Vu,useFormState:Kp,useActionState:Kp,useOptimistic:function(e,n){var a=Je();return kp(a,Pe,e,n)},useMemoCache:Lu,useCacheRefresh:dm};ju.useEffectEvent=em;var vm={readContext:xn,use:fl,useCallback:rm,useContext:xn,useEffect:Fu,useImperativeHandle:sm,useInsertionEffect:nm,useLayoutEffect:im,useMemo:om,useReducer:zu,useRef:$p,useState:function(){return zu(Gi)},useDebugValue:Iu,useDeferredValue:function(e,n){var a=Je();return Pe===null?Hu(a,e,n):lm(a,Pe.memoizedState,e,n)},useTransition:function(){var e=zu(Gi)[0],n=Je().memoizedState;return[typeof e=="boolean"?e:eo(e),n]},useSyncExternalStore:Bp,useId:hm,useHostTransitionStatus:Vu,useFormState:Jp,useActionState:Jp,useOptimistic:function(e,n){var a=Je();return Pe!==null?kp(a,Pe,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Lu,useCacheRefresh:dm};vm.useEffectEvent=em;function Xu(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:x({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Wu={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=Yn(),u=ga(r);u.payload=n,a!=null&&(u.callback=a),n=_a(e,u,r),n!==null&&(Pn(n,e,r),Qr(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=Yn(),u=ga(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=_a(e,u,r),n!==null&&(Pn(n,e,r),Qr(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Yn(),r=ga(a);r.tag=2,n!=null&&(r.callback=n),n=_a(e,r,a),n!==null&&(Pn(n,e,a),Qr(n,e,a))}};function xm(e,n,a,r,u,h,M){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,h,M):n.prototype&&n.prototype.isPureReactComponent?!kr(a,r)||!kr(u,h):!0}function ym(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&Wu.enqueueReplaceState(n,n.state,null)}function rs(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=x({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function Mm(e){qo(e)}function Sm(e){console.error(e)}function Em(e){qo(e)}function gl(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function bm(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function qu(e,n,a){return a=ga(a),a.tag=3,a.payload={element:null},a.callback=function(){gl(e,n)},a}function Tm(e){return e=ga(e),e.tag=3,e}function Am(e,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var h=r.value;e.payload=function(){return u(h)},e.callback=function(){bm(n,a,r)}}var M=a.stateNode;M!==null&&typeof M.componentDidCatch=="function"&&(e.callback=function(){bm(n,a,r),typeof u!="function"&&(Ea===null?Ea=new Set([this]):Ea.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function Sx(e,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ps(n,a,u,!0),a=jn.current,a!==null){switch(a.tag){case 31:case 13:return si===null?Cl():a.alternate===null&&Ze===0&&(Ze=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===il?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),xf(e,r,u)),!1;case 22:return a.flags|=65536,r===il?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),xf(e,r,u)),!1}throw Error(s(435,a.tag))}return xf(e,r,u),Cl(),!1}if(xe)return n=jn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==hu&&(e=Error(s(422),{cause:r}),Wr(ei(e,a)))):(r!==hu&&(n=Error(s(423),{cause:r}),Wr(ei(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,r=ei(r,a),u=qu(e.stateNode,r,u),Eu(e,u),Ze!==4&&(Ze=2)),!1;var h=Error(s(520),{cause:r});if(h=ei(h,a),fo===null?fo=[h]:fo.push(h),Ze!==4&&(Ze=2),n===null)return!0;r=ei(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=qu(a.stateNode,r,e),Eu(a,e),!1;case 1:if(n=a.type,h=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Ea===null||!Ea.has(h))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Tm(u),Am(u,e,a,r),Eu(a,u),!1}a=a.return}while(a!==null);return!1}var Yu=Error(s(461)),en=!1;function yn(e,n,a,r){n.child=e===null?Dp(n,null,a,r):as(n,e.child,a,r)}function Rm(e,n,a,r,u){a=a.render;var h=n.ref;if("ref"in r){var M={};for(var A in r)A!=="ref"&&(M[A]=r[A])}else M=r;return ts(n),r=wu(e,n,a,M,h,u),A=Du(),e!==null&&!en?(Uu(e,n,u),Vi(e,n,u)):(xe&&A&&uu(n),n.flags|=1,yn(e,n,r,u),n.child)}function Cm(e,n,a,r,u){if(e===null){var h=a.type;return typeof h=="function"&&!ou(h)&&h.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=h,wm(e,n,h,r,u)):(e=Qo(a.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(h=e.child,!nf(e,u)){var M=h.memoizedProps;if(a=a.compare,a=a!==null?a:kr,a(M,r)&&e.ref===n.ref)return Vi(e,n,u)}return n.flags|=1,e=Pi(h,r),e.ref=n.ref,e.return=n,n.child=e}function wm(e,n,a,r,u){if(e!==null){var h=e.memoizedProps;if(kr(h,r)&&e.ref===n.ref)if(en=!1,n.pendingProps=r=h,nf(e,u))(e.flags&131072)!==0&&(en=!0);else return n.lanes=e.lanes,Vi(e,n,u)}return Zu(e,n,a,r,u)}function Dm(e,n,a,r){var u=r.children,h=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(h=h!==null?h.baseLanes|a:a,e!==null){for(r=n.child=e.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~h}else r=0,n.child=null;return Um(e,n,h,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&el(n,h!==null?h.cachePool:null),h!==null?Lp(n,h):Tu(),Op(n);else return r=n.lanes=536870912,Um(e,n,h!==null?h.baseLanes|a:a,a,r)}else h!==null?(el(n,h.cachePool),Lp(n,h),xa(),n.memoizedState=null):(e!==null&&el(n,null),Tu(),xa());return yn(e,n,u,a),n.child}function ao(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Um(e,n,a,r,u){var h=xu();return h=h===null?null:{parent:$e._currentValue,pool:h},n.memoizedState={baseLanes:a,cachePool:h},e!==null&&el(n,null),Tu(),Op(n),e!==null&&Ps(e,n,r,!0),n.childLanes=u,null}function _l(e,n){return n=xl({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Nm(e,n,a){return as(n,e.child,null,a),e=_l(n,n.pendingProps),e.flags|=2,Xn(n),n.memoizedState=null,e}function Ex(e,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(xe){if(r.mode==="hidden")return e=_l(n,r),n.lanes=536870912,ao(null,e);if(Ru(n),(e=Ge)?(e=j0(e,ai),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:fa!==null?{id:bi,overflow:Ti}:null,retryLane:536870912,hydrationErrors:null},a=mp(e),a.return=n,n.child=a,vn=n,Ge=null)):e=null,e===null)throw da(n);return n.lanes=536870912,null}return _l(n,r)}var h=e.memoizedState;if(h!==null){var M=h.dehydrated;if(Ru(n),u)if(n.flags&256)n.flags&=-257,n=Nm(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(en||Ps(e,n,a,!1),u=(a&e.childLanes)!==0,en||u){if(r=He,r!==null&&(M=Ei(r,a),M!==0&&M!==h.retryLane))throw h.retryLane=M,Ka(e,M),Pn(r,e,M),Yu;Cl(),n=Nm(e,n,a)}else e=h.treeContext,Ge=ri(M.nextSibling),vn=n,xe=!0,ha=null,ai=!1,e!==null&&vp(n,e),n=_l(n,r),n.flags|=4096;return n}return e=Pi(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function vl(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Zu(e,n,a,r,u){return ts(n),a=wu(e,n,a,r,void 0,u),r=Du(),e!==null&&!en?(Uu(e,n,u),Vi(e,n,u)):(xe&&r&&uu(n),n.flags|=1,yn(e,n,a,u),n.child)}function Lm(e,n,a,r,u,h){return ts(n),n.updateQueue=null,a=Pp(n,r,a,u),zp(e),r=Du(),e!==null&&!en?(Uu(e,n,h),Vi(e,n,h)):(xe&&r&&uu(n),n.flags|=1,yn(e,n,a,h),n.child)}function Om(e,n,a,r,u){if(ts(n),n.stateNode===null){var h=Ns,M=a.contextType;typeof M=="object"&&M!==null&&(h=xn(M)),h=new a(r,h),n.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=Wu,n.stateNode=h,h._reactInternals=n,h=n.stateNode,h.props=r,h.state=n.memoizedState,h.refs={},Mu(n),M=a.contextType,h.context=typeof M=="object"&&M!==null?xn(M):Ns,h.state=n.memoizedState,M=a.getDerivedStateFromProps,typeof M=="function"&&(Xu(n,a,M,r),h.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(M=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),M!==h.state&&Wu.enqueueReplaceState(h,h.state,null),$r(n,r,h,u),Jr(),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){h=n.stateNode;var A=n.memoizedProps,H=rs(a,A);h.props=H;var et=h.context,dt=a.contextType;M=Ns,typeof dt=="object"&&dt!==null&&(M=xn(dt));var _t=a.getDerivedStateFromProps;dt=typeof _t=="function"||typeof h.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,dt||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(A||et!==M)&&ym(n,h,r,M),ma=!1;var at=n.memoizedState;h.state=at,$r(n,r,h,u),Jr(),et=n.memoizedState,A||at!==et||ma?(typeof _t=="function"&&(Xu(n,a,_t,r),et=n.memoizedState),(H=ma||xm(n,a,H,r,at,et,M))?(dt||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=et),h.props=r,h.state=et,h.context=M,r=H):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{h=n.stateNode,Su(e,n),M=n.memoizedProps,dt=rs(a,M),h.props=dt,_t=n.pendingProps,at=h.context,et=a.contextType,H=Ns,typeof et=="object"&&et!==null&&(H=xn(et)),A=a.getDerivedStateFromProps,(et=typeof A=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(M!==_t||at!==H)&&ym(n,h,r,H),ma=!1,at=n.memoizedState,h.state=at,$r(n,r,h,u),Jr();var lt=n.memoizedState;M!==_t||at!==lt||ma||e!==null&&e.dependencies!==null&&$o(e.dependencies)?(typeof A=="function"&&(Xu(n,a,A,r),lt=n.memoizedState),(dt=ma||xm(n,a,dt,r,at,lt,H)||e!==null&&e.dependencies!==null&&$o(e.dependencies))?(et||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(r,lt,H),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(r,lt,H)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||M===e.memoizedProps&&at===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&at===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=lt),h.props=r,h.state=lt,h.context=H,r=dt):(typeof h.componentDidUpdate!="function"||M===e.memoizedProps&&at===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&at===e.memoizedState||(n.flags|=1024),r=!1)}return h=r,vl(e,n),r=(n.flags&128)!==0,h||r?(h=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:h.render(),n.flags|=1,e!==null&&r?(n.child=as(n,e.child,null,u),n.child=as(n,null,a,u)):yn(e,n,a,u),n.memoizedState=h.state,e=n.child):e=Vi(e,n,u),e}function zm(e,n,a,r){return Ja(),n.flags|=256,yn(e,n,a,r),n.child}var Ku={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qu(e){return{baseLanes:e,cachePool:bp()}}function Ju(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=qn),e}function Pm(e,n,a){var r=n.pendingProps,u=!1,h=(n.flags&128)!==0,M;if((M=h)||(M=e!==null&&e.memoizedState===null?!1:(Qe.current&2)!==0),M&&(u=!0,n.flags&=-129),M=(n.flags&32)!==0,n.flags&=-33,e===null){if(xe){if(u?va(n):xa(),(e=Ge)?(e=j0(e,ai),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:fa!==null?{id:bi,overflow:Ti}:null,retryLane:536870912,hydrationErrors:null},a=mp(e),a.return=n,n.child=a,vn=n,Ge=null)):e=null,e===null)throw da(n);return zf(e)?n.lanes=32:n.lanes=536870912,null}var A=r.children;return r=r.fallback,u?(xa(),u=n.mode,A=xl({mode:"hidden",children:A},u),r=Qa(r,u,a,null),A.return=n,r.return=n,A.sibling=r,n.child=A,r=n.child,r.memoizedState=Qu(a),r.childLanes=Ju(e,M,a),n.memoizedState=Ku,ao(null,r)):(va(n),$u(n,A))}var H=e.memoizedState;if(H!==null&&(A=H.dehydrated,A!==null)){if(h)n.flags&256?(va(n),n.flags&=-257,n=tf(e,n,a)):n.memoizedState!==null?(xa(),n.child=e.child,n.flags|=128,n=null):(xa(),A=r.fallback,u=n.mode,r=xl({mode:"visible",children:r.children},u),A=Qa(A,u,a,null),A.flags|=2,r.return=n,A.return=n,r.sibling=A,n.child=r,as(n,e.child,null,a),r=n.child,r.memoizedState=Qu(a),r.childLanes=Ju(e,M,a),n.memoizedState=Ku,n=ao(null,r));else if(va(n),zf(A)){if(M=A.nextSibling&&A.nextSibling.dataset,M)var et=M.dgst;M=et,r=Error(s(419)),r.stack="",r.digest=M,Wr({value:r,source:null,stack:null}),n=tf(e,n,a)}else if(en||Ps(e,n,a,!1),M=(a&e.childLanes)!==0,en||M){if(M=He,M!==null&&(r=Ei(M,a),r!==0&&r!==H.retryLane))throw H.retryLane=r,Ka(e,r),Pn(M,e,r),Yu;Of(A)||Cl(),n=tf(e,n,a)}else Of(A)?(n.flags|=192,n.child=e.child,n=null):(e=H.treeContext,Ge=ri(A.nextSibling),vn=n,xe=!0,ha=null,ai=!1,e!==null&&vp(n,e),n=$u(n,r.children),n.flags|=4096);return n}return u?(xa(),A=r.fallback,u=n.mode,H=e.child,et=H.sibling,r=Pi(H,{mode:"hidden",children:r.children}),r.subtreeFlags=H.subtreeFlags&65011712,et!==null?A=Pi(et,A):(A=Qa(A,u,a,null),A.flags|=2),A.return=n,r.return=n,r.sibling=A,n.child=r,ao(null,r),r=n.child,A=e.child.memoizedState,A===null?A=Qu(a):(u=A.cachePool,u!==null?(H=$e._currentValue,u=u.parent!==H?{parent:H,pool:H}:u):u=bp(),A={baseLanes:A.baseLanes|a,cachePool:u}),r.memoizedState=A,r.childLanes=Ju(e,M,a),n.memoizedState=Ku,ao(e.child,r)):(va(n),a=e.child,e=a.sibling,a=Pi(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(M=n.deletions,M===null?(n.deletions=[e],n.flags|=16):M.push(e)),n.child=a,n.memoizedState=null,a)}function $u(e,n){return n=xl({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function xl(e,n){return e=kn(22,e,null,n),e.lanes=0,e}function tf(e,n,a){return as(n,e.child,null,a),e=$u(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Bm(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),mu(e.return,n,a)}function ef(e,n,a,r,u,h){var M=e.memoizedState;M===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:h}:(M.isBackwards=n,M.rendering=null,M.renderingStartTime=0,M.last=r,M.tail=a,M.tailMode=u,M.treeForkCount=h)}function Fm(e,n,a){var r=n.pendingProps,u=r.revealOrder,h=r.tail;r=r.children;var M=Qe.current,A=(M&2)!==0;if(A?(M=M&1|2,n.flags|=128):M&=1,Mt(Qe,M),yn(e,n,r,a),r=xe?Xr:0,!A&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Bm(e,a,n);else if(e.tag===19)Bm(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&ol(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),ef(n,!1,u,a,h,r);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&ol(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}ef(n,!0,a,null,h,r);break;case"together":ef(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function Vi(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Sa|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Ps(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Pi(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Pi(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function nf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&$o(e)))}function bx(e,n,a){switch(n.tag){case 3:Ht(n,n.stateNode.containerInfo),pa(n,$e,e.memoizedState.cache),Ja();break;case 27:case 5:ne(n);break;case 4:Ht(n,n.stateNode.containerInfo);break;case 10:pa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Ru(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(va(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Pm(e,n,a):(va(n),e=Vi(e,n,a),e!==null?e.sibling:null);va(n);break;case 19:var u=(e.flags&128)!==0;if(r=(a&n.childLanes)!==0,r||(Ps(e,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Fm(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Mt(Qe,Qe.current),r)break;return null;case 22:return n.lanes=0,Dm(e,n,a,n.pendingProps);case 24:pa(n,$e,e.memoizedState.cache)}return Vi(e,n,a)}function Im(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)en=!0;else{if(!nf(e,a)&&(n.flags&128)===0)return en=!1,bx(e,n,a);en=(e.flags&131072)!==0}else en=!1,xe&&(n.flags&1048576)!==0&&_p(n,Xr,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=ns(n.elementType),n.type=e,typeof e=="function")ou(e)?(r=rs(e,r),n.tag=1,n=Om(null,n,e,r,a)):(n.tag=0,n=Zu(null,n,e,r,a));else{if(e!=null){var u=e.$$typeof;if(u===U){n.tag=11,n=Rm(null,n,e,r,a);break t}else if(u===z){n.tag=14,n=Cm(null,n,e,r,a);break t}}throw n=ut(e)||e,Error(s(306,n,""))}}return n;case 0:return Zu(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=rs(r,n.pendingProps),Om(e,n,r,u,a);case 3:t:{if(Ht(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var h=n.memoizedState;u=h.element,Su(e,n),$r(n,r,null,a);var M=n.memoizedState;if(r=M.cache,pa(n,$e,r),r!==h.cache&&gu(n,[$e],a,!0),Jr(),r=M.element,h.isDehydrated)if(h={element:r,isDehydrated:!1,cache:M.cache},n.updateQueue.baseState=h,n.memoizedState=h,n.flags&256){n=zm(e,n,r,a);break t}else if(r!==u){u=ei(Error(s(424)),n),Wr(u),n=zm(e,n,r,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ge=ri(e.firstChild),vn=n,xe=!0,ha=null,ai=!0,a=Dp(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Ja(),r===u){n=Vi(e,n,a);break t}yn(e,n,r,a)}n=n.child}return n;case 26:return vl(e,n),e===null?(a=K0(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(a=n.type,e=n.pendingProps,r=zl(bt.current).createElement(a),r[qe]=n,r[gn]=e,Mn(r,a,e),Dt(r),n.stateNode=r):n.memoizedState=K0(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return ne(n),e===null&&xe&&(r=n.stateNode=q0(n.type,n.pendingProps,bt.current),vn=n,ai=!0,u=Ge,Ra(n.type)?(Pf=u,Ge=ri(r.firstChild)):Ge=u),yn(e,n,n.pendingProps.children,a),vl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&xe&&((u=r=Ge)&&(r=ty(r,n.type,n.pendingProps,ai),r!==null?(n.stateNode=r,vn=n,Ge=ri(r.firstChild),ai=!1,u=!0):u=!1),u||da(n)),ne(n),u=n.type,h=n.pendingProps,M=e!==null?e.memoizedProps:null,r=h.children,Uf(u,h)?r=null:M!==null&&Uf(u,M)&&(n.flags|=32),n.memoizedState!==null&&(u=wu(e,n,mx,null,null,a),yo._currentValue=u),vl(e,n),yn(e,n,r,a),n.child;case 6:return e===null&&xe&&((e=a=Ge)&&(a=ey(a,n.pendingProps,ai),a!==null?(n.stateNode=a,vn=n,Ge=null,e=!0):e=!1),e||da(n)),null;case 13:return Pm(e,n,a);case 4:return Ht(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=as(n,null,r,a):yn(e,n,r,a),n.child;case 11:return Rm(e,n,n.type,n.pendingProps,a);case 7:return yn(e,n,n.pendingProps,a),n.child;case 8:return yn(e,n,n.pendingProps.children,a),n.child;case 12:return yn(e,n,n.pendingProps.children,a),n.child;case 10:return r=n.pendingProps,pa(n,n.type,r.value),yn(e,n,r.children,a),n.child;case 9:return u=n.type._context,r=n.pendingProps.children,ts(n),u=xn(u),r=r(u),n.flags|=1,yn(e,n,r,a),n.child;case 14:return Cm(e,n,n.type,n.pendingProps,a);case 15:return wm(e,n,n.type,n.pendingProps,a);case 19:return Fm(e,n,a);case 31:return Ex(e,n,a);case 22:return Dm(e,n,a,n.pendingProps);case 24:return ts(n),r=xn($e),e===null?(u=xu(),u===null&&(u=He,h=_u(),u.pooledCache=h,h.refCount++,h!==null&&(u.pooledCacheLanes|=a),u=h),n.memoizedState={parent:r,cache:u},Mu(n),pa(n,$e,u)):((e.lanes&a)!==0&&(Su(e,n),$r(n,null,null,a),Jr()),u=e.memoizedState,h=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),pa(n,$e,r)):(r=h.cache,pa(n,$e,r),r!==u.cache&&gu(n,[$e],a,!0))),yn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ki(e){e.flags|=4}function af(e,n,a,r,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(h0())e.flags|=8192;else throw is=il,yu}else e.flags&=-16777217}function Hm(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!eg(n))if(h0())e.flags|=8192;else throw is=il,yu}function yl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?rn():536870912,e.lanes|=n,Ys|=n)}function so(e,n){if(!xe)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ve(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&65011712,r|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function Tx(e,n,a){var r=n.pendingProps;switch(fu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(n),null;case 1:return Ve(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ii($e),It(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(zs(n)?ki(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,du())),Ve(n),null;case 26:var u=n.type,h=n.memoizedState;return e===null?(ki(n),h!==null?(Ve(n),Hm(n,h)):(Ve(n),af(n,u,null,r,a))):h?h!==e.memoizedState?(ki(n),Ve(n),Hm(n,h)):(Ve(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&ki(n),Ve(n),af(n,u,e,r,a)),null;case 27:if(Le(n),a=bt.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&ki(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ve(n),null}e=J.current,zs(n)?xp(n):(e=q0(u,r,a),n.stateNode=e,ki(n))}return Ve(n),null;case 5:if(Le(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&ki(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ve(n),null}if(h=J.current,zs(n))xp(n);else{var M=zl(bt.current);switch(h){case 1:h=M.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:h=M.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":h=M.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":h=M.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":h=M.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof r.is=="string"?M.createElement("select",{is:r.is}):M.createElement("select"),r.multiple?h.multiple=!0:r.size&&(h.size=r.size);break;default:h=typeof r.is=="string"?M.createElement(u,{is:r.is}):M.createElement(u)}}h[qe]=n,h[gn]=r;t:for(M=n.child;M!==null;){if(M.tag===5||M.tag===6)h.appendChild(M.stateNode);else if(M.tag!==4&&M.tag!==27&&M.child!==null){M.child.return=M,M=M.child;continue}if(M===n)break t;for(;M.sibling===null;){if(M.return===null||M.return===n)break t;M=M.return}M.sibling.return=M.return,M=M.sibling}n.stateNode=h;t:switch(Mn(h,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ki(n)}}return Ve(n),af(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&ki(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=bt.current,zs(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,u=vn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}e[qe]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||P0(e.nodeValue,a)),e||da(n,!0)}else e=zl(e).createTextNode(r),e[qe]=n,n.stateNode=e}return Ve(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=zs(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[qe]=n}else Ja(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ve(n),e=!1}else a=du(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Xn(n),n):(Xn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ve(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=zs(n),r!==null&&r.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[qe]=n}else Ja(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ve(n),u=!1}else u=du(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Xn(n),n):(Xn(n),null)}return Xn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),h=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(h=r.memoizedState.cachePool.pool),h!==u&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),yl(n,n.updateQueue),Ve(n),null);case 4:return It(),e===null&&Af(n.stateNode.containerInfo),Ve(n),null;case 10:return Ii(n.type),Ve(n),null;case 19:if(it(Qe),r=n.memoizedState,r===null)return Ve(n),null;if(u=(n.flags&128)!==0,h=r.rendering,h===null)if(u)so(r,!1);else{if(Ze!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(h=ol(e),h!==null){for(n.flags|=128,so(r,!1),e=h.updateQueue,n.updateQueue=e,yl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)pp(a,e),a=a.sibling;return Mt(Qe,Qe.current&1|2),xe&&Bi(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&pt()>Tl&&(n.flags|=128,u=!0,so(r,!1),n.lanes=4194304)}else{if(!u)if(e=ol(h),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,yl(n,e),so(r,!0),r.tail===null&&r.tailMode==="hidden"&&!h.alternate&&!xe)return Ve(n),null}else 2*pt()-r.renderingStartTime>Tl&&a!==536870912&&(n.flags|=128,u=!0,so(r,!1),n.lanes=4194304);r.isBackwards?(h.sibling=n.child,n.child=h):(e=r.last,e!==null?e.sibling=h:n.child=h,r.last=h)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=pt(),e.sibling=null,a=Qe.current,Mt(Qe,u?a&1|2:a&1),xe&&Bi(n,r.treeForkCount),e):(Ve(n),null);case 22:case 23:return Xn(n),Au(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Ve(n),n.subtreeFlags&6&&(n.flags|=8192)):Ve(n),a=n.updateQueue,a!==null&&yl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&it(es),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ii($e),Ve(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Ax(e,n){switch(fu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ii($e),It(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Le(n),null;case 31:if(n.memoizedState!==null){if(Xn(n),n.alternate===null)throw Error(s(340));Ja()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Xn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ja()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return it(Qe),null;case 4:return It(),null;case 10:return Ii(n.type),null;case 22:case 23:return Xn(n),Au(),e!==null&&it(es),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ii($e),null;case 25:return null;default:return null}}function Gm(e,n){switch(fu(n),n.tag){case 3:Ii($e),It();break;case 26:case 27:case 5:Le(n);break;case 4:It();break;case 31:n.memoizedState!==null&&Xn(n);break;case 13:Xn(n);break;case 19:it(Qe);break;case 10:Ii(n.type);break;case 22:case 23:Xn(n),Au(),e!==null&&it(es);break;case 24:Ii($e)}}function ro(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&e)===e){r=void 0;var h=a.create,M=a.inst;r=h(),M.destroy=r}a=a.next}while(a!==u)}}catch(A){Ue(n,n.return,A)}}function ya(e,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var h=u.next;r=h;do{if((r.tag&e)===e){var M=r.inst,A=M.destroy;if(A!==void 0){M.destroy=void 0,u=n;var H=a,et=A;try{et()}catch(dt){Ue(u,H,dt)}}}r=r.next}while(r!==h)}}catch(dt){Ue(n,n.return,dt)}}function Vm(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Np(n,a)}catch(r){Ue(e,e.return,r)}}}function km(e,n,a){a.props=rs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Ue(e,n,r)}}function oo(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(u){Ue(e,n,u)}}function Ai(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Ue(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ue(e,n,u)}else a.current=null}function jm(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Ue(e,e.return,u)}}function sf(e,n,a){try{var r=e.stateNode;Yx(r,e.type,a,n),r[gn]=n}catch(u){Ue(e,e.return,u)}}function Xm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ra(e.type)||e.tag===4}function rf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Xm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ra(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function of(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Oi));else if(r!==4&&(r===27&&Ra(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(of(e,n,a),e=e.sibling;e!==null;)of(e,n,a),e=e.sibling}function Ml(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(r!==4&&(r===27&&Ra(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Ml(e,n,a),e=e.sibling;e!==null;)Ml(e,n,a),e=e.sibling}function Wm(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Mn(n,r,a),n[qe]=e,n[gn]=a}catch(h){Ue(e,e.return,h)}}var ji=!1,nn=!1,lf=!1,qm=typeof WeakSet=="function"?WeakSet:Set,hn=null;function Rx(e,n){if(e=e.containerInfo,wf=Vl,e=sp(e),tu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var u=r.anchorOffset,h=r.focusNode;r=r.focusOffset;try{a.nodeType,h.nodeType}catch{a=null;break t}var M=0,A=-1,H=-1,et=0,dt=0,_t=e,at=null;e:for(;;){for(var lt;_t!==a||u!==0&&_t.nodeType!==3||(A=M+u),_t!==h||r!==0&&_t.nodeType!==3||(H=M+r),_t.nodeType===3&&(M+=_t.nodeValue.length),(lt=_t.firstChild)!==null;)at=_t,_t=lt;for(;;){if(_t===e)break e;if(at===a&&++et===u&&(A=M),at===h&&++dt===r&&(H=M),(lt=_t.nextSibling)!==null)break;_t=at,at=_t.parentNode}_t=lt}a=A===-1||H===-1?null:{start:A,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(Df={focusedElem:e,selectionRange:a},Vl=!1,hn=n;hn!==null;)if(n=hn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,hn=e;else for(;hn!==null;){switch(n=hn,h=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&h!==null){e=void 0,a=n,u=h.memoizedProps,h=h.memoizedState,r=a.stateNode;try{var Ft=rs(a.type,u);e=r.getSnapshotBeforeUpdate(Ft,h),r.__reactInternalSnapshotBeforeUpdate=e}catch(Kt){Ue(a,a.return,Kt)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)Lf(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Lf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=n.sibling,e!==null){e.return=n.return,hn=e;break}hn=n.return}}function Ym(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Wi(e,a),r&4&&ro(5,a);break;case 1:if(Wi(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(M){Ue(a,a.return,M)}else{var u=rs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(M){Ue(a,a.return,M)}}r&64&&Vm(a),r&512&&oo(a,a.return);break;case 3:if(Wi(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Np(e,n)}catch(M){Ue(a,a.return,M)}}break;case 27:n===null&&r&4&&Wm(a);case 26:case 5:Wi(e,a),n===null&&r&4&&jm(a),r&512&&oo(a,a.return);break;case 12:Wi(e,a);break;case 31:Wi(e,a),r&4&&Qm(e,a);break;case 13:Wi(e,a),r&4&&Jm(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Px.bind(null,a),ny(e,a))));break;case 22:if(r=a.memoizedState!==null||ji,!r){n=n!==null&&n.memoizedState!==null||nn,u=ji;var h=nn;ji=r,(nn=n)&&!h?qi(e,a,(a.subtreeFlags&8772)!==0):Wi(e,a),ji=u,nn=h}break;case 30:break;default:Wi(e,a)}}function Zm(e){var n=e.alternate;n!==null&&(e.alternate=null,Zm(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ot(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Xe=null,Nn=!1;function Xi(e,n,a){for(a=a.child;a!==null;)Km(e,n,a),a=a.sibling}function Km(e,n,a){if(Xt&&typeof Xt.onCommitFiberUnmount=="function")try{Xt.onCommitFiberUnmount(Yt,a)}catch{}switch(a.tag){case 26:nn||Ai(a,n),Xi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:nn||Ai(a,n);var r=Xe,u=Nn;Ra(a.type)&&(Xe=a.stateNode,Nn=!1),Xi(e,n,a),_o(a.stateNode),Xe=r,Nn=u;break;case 5:nn||Ai(a,n);case 6:if(r=Xe,u=Nn,Xe=null,Xi(e,n,a),Xe=r,Nn=u,Xe!==null)if(Nn)try{(Xe.nodeType===9?Xe.body:Xe.nodeName==="HTML"?Xe.ownerDocument.body:Xe).removeChild(a.stateNode)}catch(h){Ue(a,n,h)}else try{Xe.removeChild(a.stateNode)}catch(h){Ue(a,n,h)}break;case 18:Xe!==null&&(Nn?(e=Xe,V0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),nr(e)):V0(Xe,a.stateNode));break;case 4:r=Xe,u=Nn,Xe=a.stateNode.containerInfo,Nn=!0,Xi(e,n,a),Xe=r,Nn=u;break;case 0:case 11:case 14:case 15:ya(2,a,n),nn||ya(4,a,n),Xi(e,n,a);break;case 1:nn||(Ai(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&km(a,n,r)),Xi(e,n,a);break;case 21:Xi(e,n,a);break;case 22:nn=(r=nn)||a.memoizedState!==null,Xi(e,n,a),nn=r;break;default:Xi(e,n,a)}}function Qm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{nr(e)}catch(a){Ue(n,n.return,a)}}}function Jm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{nr(e)}catch(a){Ue(n,n.return,a)}}function Cx(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new qm),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new qm),n;default:throw Error(s(435,e.tag))}}function Sl(e,n){var a=Cx(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=Bx.bind(null,e,r);r.then(u,u)}})}function Ln(e,n){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r],h=e,M=n,A=M;t:for(;A!==null;){switch(A.tag){case 27:if(Ra(A.type)){Xe=A.stateNode,Nn=!1;break t}break;case 5:Xe=A.stateNode,Nn=!1;break t;case 3:case 4:Xe=A.stateNode.containerInfo,Nn=!0;break t}A=A.return}if(Xe===null)throw Error(s(160));Km(h,M,u),Xe=null,Nn=!1,h=u.alternate,h!==null&&(h.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)$m(n,e),n=n.sibling}var mi=null;function $m(e,n){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Ln(n,e),On(e),r&4&&(ya(3,e,e.return),ro(3,e),ya(5,e,e.return));break;case 1:Ln(n,e),On(e),r&512&&(nn||a===null||Ai(a,a.return)),r&64&&ji&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?r:a.concat(r))));break;case 26:var u=mi;if(Ln(n,e),On(e),r&512&&(nn||a===null||Ai(a,a.return)),r&4){var h=a!==null?a.memoizedState:null;if(r=e.memoizedState,a===null)if(r===null)if(e.stateNode===null){t:{r=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(r){case"title":h=u.getElementsByTagName("title")[0],(!h||h[W]||h[qe]||h.namespaceURI==="http://www.w3.org/2000/svg"||h.hasAttribute("itemprop"))&&(h=u.createElement(r),u.head.insertBefore(h,u.querySelector("head > title"))),Mn(h,r,a),h[qe]=e,Dt(h),r=h;break t;case"link":var M=$0("link","href",u).get(r+(a.href||""));if(M){for(var A=0;A<M.length;A++)if(h=M[A],h.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&h.getAttribute("rel")===(a.rel==null?null:a.rel)&&h.getAttribute("title")===(a.title==null?null:a.title)&&h.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){M.splice(A,1);break e}}h=u.createElement(r),Mn(h,r,a),u.head.appendChild(h);break;case"meta":if(M=$0("meta","content",u).get(r+(a.content||""))){for(A=0;A<M.length;A++)if(h=M[A],h.getAttribute("content")===(a.content==null?null:""+a.content)&&h.getAttribute("name")===(a.name==null?null:a.name)&&h.getAttribute("property")===(a.property==null?null:a.property)&&h.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&h.getAttribute("charset")===(a.charSet==null?null:a.charSet)){M.splice(A,1);break e}}h=u.createElement(r),Mn(h,r,a),u.head.appendChild(h);break;default:throw Error(s(468,r))}h[qe]=e,Dt(h),r=h}e.stateNode=r}else tg(u,e.type,e.stateNode);else e.stateNode=J0(u,r,e.memoizedProps);else h!==r?(h===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):h.count--,r===null?tg(u,e.type,e.stateNode):J0(u,r,e.memoizedProps)):r===null&&e.stateNode!==null&&sf(e,e.memoizedProps,a.memoizedProps)}break;case 27:Ln(n,e),On(e),r&512&&(nn||a===null||Ai(a,a.return)),a!==null&&r&4&&sf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Ln(n,e),On(e),r&512&&(nn||a===null||Ai(a,a.return)),e.flags&32){u=e.stateNode;try{Ts(u,"")}catch(Ft){Ue(e,e.return,Ft)}}r&4&&e.stateNode!=null&&(u=e.memoizedProps,sf(e,u,a!==null?a.memoizedProps:u)),r&1024&&(lf=!0);break;case 6:if(Ln(n,e),On(e),r&4){if(e.stateNode===null)throw Error(s(162));r=e.memoizedProps,a=e.stateNode;try{a.nodeValue=r}catch(Ft){Ue(e,e.return,Ft)}}break;case 3:if(Fl=null,u=mi,mi=Pl(n.containerInfo),Ln(n,e),mi=u,On(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{nr(n.containerInfo)}catch(Ft){Ue(e,e.return,Ft)}lf&&(lf=!1,t0(e));break;case 4:r=mi,mi=Pl(e.stateNode.containerInfo),Ln(n,e),On(e),mi=r;break;case 12:Ln(n,e),On(e);break;case 31:Ln(n,e),On(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Sl(e,r)));break;case 13:Ln(n,e),On(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(bl=pt()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Sl(e,r)));break;case 22:u=e.memoizedState!==null;var H=a!==null&&a.memoizedState!==null,et=ji,dt=nn;if(ji=et||u,nn=dt||H,Ln(n,e),nn=dt,ji=et,On(e),r&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||H||ji||nn||os(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){H=a=n;try{if(h=H.stateNode,u)M=h.style,typeof M.setProperty=="function"?M.setProperty("display","none","important"):M.display="none";else{A=H.stateNode;var _t=H.memoizedProps.style,at=_t!=null&&_t.hasOwnProperty("display")?_t.display:null;A.style.display=at==null||typeof at=="boolean"?"":(""+at).trim()}}catch(Ft){Ue(H,H.return,Ft)}}}else if(n.tag===6){if(a===null){H=n;try{H.stateNode.nodeValue=u?"":H.memoizedProps}catch(Ft){Ue(H,H.return,Ft)}}}else if(n.tag===18){if(a===null){H=n;try{var lt=H.stateNode;u?k0(lt,!0):k0(H.stateNode,!1)}catch(Ft){Ue(H,H.return,Ft)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=e.updateQueue,r!==null&&(a=r.retryQueue,a!==null&&(r.retryQueue=null,Sl(e,a))));break;case 19:Ln(n,e),On(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Sl(e,r)));break;case 30:break;case 21:break;default:Ln(n,e),On(e)}}function On(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(Xm(r)){a=r;break}r=r.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,h=rf(e);Ml(e,h,u);break;case 5:var M=a.stateNode;a.flags&32&&(Ts(M,""),a.flags&=-33);var A=rf(e);Ml(e,A,M);break;case 3:case 4:var H=a.stateNode.containerInfo,et=rf(e);of(e,et,H);break;default:throw Error(s(161))}}catch(dt){Ue(e,e.return,dt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function t0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;t0(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function Wi(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Ym(e,n.alternate,n),n=n.sibling}function os(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:ya(4,n,n.return),os(n);break;case 1:Ai(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&km(n,n.return,a),os(n);break;case 27:_o(n.stateNode);case 26:case 5:Ai(n,n.return),os(n);break;case 22:n.memoizedState===null&&os(n);break;case 30:os(n);break;default:os(n)}e=e.sibling}}function qi(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,u=e,h=n,M=h.flags;switch(h.tag){case 0:case 11:case 15:qi(u,h,a),ro(4,h);break;case 1:if(qi(u,h,a),r=h,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(et){Ue(r,r.return,et)}if(r=h,u=r.updateQueue,u!==null){var A=r.stateNode;try{var H=u.shared.hiddenCallbacks;if(H!==null)for(u.shared.hiddenCallbacks=null,u=0;u<H.length;u++)Up(H[u],A)}catch(et){Ue(r,r.return,et)}}a&&M&64&&Vm(h),oo(h,h.return);break;case 27:Wm(h);case 26:case 5:qi(u,h,a),a&&r===null&&M&4&&jm(h),oo(h,h.return);break;case 12:qi(u,h,a);break;case 31:qi(u,h,a),a&&M&4&&Qm(u,h);break;case 13:qi(u,h,a),a&&M&4&&Jm(u,h);break;case 22:h.memoizedState===null&&qi(u,h,a),oo(h,h.return);break;case 30:break;default:qi(u,h,a)}n=n.sibling}}function cf(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&qr(a))}function uf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&qr(e))}function gi(e,n,a,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)e0(e,n,a,r),n=n.sibling}function e0(e,n,a,r){var u=n.flags;switch(n.tag){case 0:case 11:case 15:gi(e,n,a,r),u&2048&&ro(9,n);break;case 1:gi(e,n,a,r);break;case 3:gi(e,n,a,r),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&qr(e)));break;case 12:if(u&2048){gi(e,n,a,r),e=n.stateNode;try{var h=n.memoizedProps,M=h.id,A=h.onPostCommit;typeof A=="function"&&A(M,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(H){Ue(n,n.return,H)}}else gi(e,n,a,r);break;case 31:gi(e,n,a,r);break;case 13:gi(e,n,a,r);break;case 23:break;case 22:h=n.stateNode,M=n.alternate,n.memoizedState!==null?h._visibility&2?gi(e,n,a,r):lo(e,n):h._visibility&2?gi(e,n,a,r):(h._visibility|=2,Xs(e,n,a,r,(n.subtreeFlags&10256)!==0||!1)),u&2048&&cf(M,n);break;case 24:gi(e,n,a,r),u&2048&&uf(n.alternate,n);break;default:gi(e,n,a,r)}}function Xs(e,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var h=e,M=n,A=a,H=r,et=M.flags;switch(M.tag){case 0:case 11:case 15:Xs(h,M,A,H,u),ro(8,M);break;case 23:break;case 22:var dt=M.stateNode;M.memoizedState!==null?dt._visibility&2?Xs(h,M,A,H,u):lo(h,M):(dt._visibility|=2,Xs(h,M,A,H,u)),u&&et&2048&&cf(M.alternate,M);break;case 24:Xs(h,M,A,H,u),u&&et&2048&&uf(M.alternate,M);break;default:Xs(h,M,A,H,u)}n=n.sibling}}function lo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,u=r.flags;switch(r.tag){case 22:lo(a,r),u&2048&&cf(r.alternate,r);break;case 24:lo(a,r),u&2048&&uf(r.alternate,r);break;default:lo(a,r)}n=n.sibling}}var co=8192;function Ws(e,n,a){if(e.subtreeFlags&co)for(e=e.child;e!==null;)n0(e,n,a),e=e.sibling}function n0(e,n,a){switch(e.tag){case 26:Ws(e,n,a),e.flags&co&&e.memoizedState!==null&&py(a,mi,e.memoizedState,e.memoizedProps);break;case 5:Ws(e,n,a);break;case 3:case 4:var r=mi;mi=Pl(e.stateNode.containerInfo),Ws(e,n,a),mi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=co,co=16777216,Ws(e,n,a),co=r):Ws(e,n,a));break;default:Ws(e,n,a)}}function i0(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function uo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];hn=r,s0(r,e)}i0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)a0(e),e=e.sibling}function a0(e){switch(e.tag){case 0:case 11:case 15:uo(e),e.flags&2048&&ya(9,e,e.return);break;case 3:uo(e);break;case 12:uo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,El(e)):uo(e);break;default:uo(e)}}function El(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];hn=r,s0(r,e)}i0(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ya(8,n,n.return),El(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,El(n));break;default:El(n)}e=e.sibling}}function s0(e,n){for(;hn!==null;){var a=hn;switch(a.tag){case 0:case 11:case 15:ya(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:qr(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,hn=r;else t:for(a=e;hn!==null;){r=hn;var u=r.sibling,h=r.return;if(Zm(r),r===a){hn=null;break t}if(u!==null){u.return=h,hn=u;break t}hn=h}}}var wx={getCacheForType:function(e){var n=xn($e),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return xn($e).controller.signal}},Dx=typeof WeakMap=="function"?WeakMap:Map,Te=0,He=null,he=null,ge=0,De=0,Wn=null,Ma=!1,qs=!1,ff=!1,Yi=0,Ze=0,Sa=0,ls=0,hf=0,qn=0,Ys=0,fo=null,zn=null,df=!1,bl=0,r0=0,Tl=1/0,Al=null,Ea=null,ln=0,ba=null,Zs=null,Zi=0,pf=0,mf=null,o0=null,ho=0,gf=null;function Yn(){return(Te&2)!==0&&ge!==0?ge&-ge:B.T!==null?Sf():Or()}function l0(){if(qn===0)if((ge&536870912)===0||xe){var e=ft;ft<<=1,(ft&3932160)===0&&(ft=262144),qn=e}else qn=536870912;return e=jn.current,e!==null&&(e.flags|=32),qn}function Pn(e,n,a){(e===He&&(De===2||De===9)||e.cancelPendingCommit!==null)&&(Ks(e,0),Ta(e,ge,qn,!1)),mn(e,a),((Te&2)===0||e!==He)&&(e===He&&((Te&2)===0&&(ls|=a),Ze===4&&Ta(e,ge,qn,!1)),Ri(e))}function c0(e,n,a){if((Te&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||$t(e,n),u=r?Lx(e,n):vf(e,n,!0),h=r;do{if(u===0){qs&&!r&&Ta(e,n,0,!1);break}else{if(a=e.current.alternate,h&&!Ux(a)){u=vf(e,n,!1),h=!1;continue}if(u===2){if(h=n,e.errorRecoveryDisabledLanes&h)var M=0;else M=e.pendingLanes&-536870913,M=M!==0?M:M&536870912?536870912:0;if(M!==0){n=M;t:{var A=e;u=fo;var H=A.current.memoizedState.isDehydrated;if(H&&(Ks(A,M).flags|=256),M=vf(A,M,!1),M!==2){if(ff&&!H){A.errorRecoveryDisabledLanes|=h,ls|=h,u=4;break t}h=zn,zn=u,h!==null&&(zn===null?zn=h:zn.push.apply(zn,h))}u=M}if(h=!1,u!==2)continue}}if(u===1){Ks(e,0),Ta(e,n,0,!0);break}t:{switch(r=e,h=u,h){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Ta(r,n,qn,!Ma);break t;case 2:zn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=bl+300-pt(),10<u)){if(Ta(r,n,qn,!Ma),Nt(r,0,!0)!==0)break t;Zi=n,r.timeoutHandle=H0(u0.bind(null,r,a,zn,Al,df,n,qn,ls,Ys,Ma,h,"Throttled",-0,0),u);break t}u0(r,a,zn,Al,df,n,qn,ls,Ys,Ma,h,null,-0,0)}}break}while(!0);Ri(e)}function u0(e,n,a,r,u,h,M,A,H,et,dt,_t,at,lt){if(e.timeoutHandle=-1,_t=n.subtreeFlags,_t&8192||(_t&16785408)===16785408){_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Oi},n0(n,h,_t);var Ft=(h&62914560)===h?bl-pt():(h&4194048)===h?r0-pt():0;if(Ft=my(_t,Ft),Ft!==null){Zi=h,e.cancelPendingCommit=Ft(v0.bind(null,e,n,h,a,r,u,M,A,H,dt,_t,null,at,lt)),Ta(e,h,M,!et);return}}v0(e,n,h,a,r,u,M,A,H)}function Ux(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],h=u.getSnapshot;u=u.value;try{if(!Vn(h(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ta(e,n,a,r){n&=~hf,n&=~ls,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var u=n;0<u;){var h=31-Jt(u),M=1<<h;r[h]=-1,u&=~M}a!==0&&Nr(e,a,n)}function Rl(){return(Te&6)===0?(po(0),!1):!0}function _f(){if(he!==null){if(De===0)var e=he.return;else e=he,Fi=$a=null,Nu(e),Hs=null,Zr=0,e=he;for(;e!==null;)Gm(e.alternate,e),e=e.return;he=null}}function Ks(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Qx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Zi=0,_f(),He=e,he=a=Pi(e.current,null),ge=n,De=0,Wn=null,Ma=!1,qs=$t(e,n),ff=!1,Ys=qn=hf=ls=Sa=Ze=0,zn=fo=null,df=!1,(n&8)!==0&&(n|=n&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=n;0<r;){var u=31-Jt(r),h=1<<u;n|=e[u],r&=~h}return Yi=n,Yo(),a}function f0(e,n){se=null,B.H=io,n===Is||n===nl?(n=Rp(),De=3):n===yu?(n=Rp(),De=4):De=n===Yu?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Wn=n,he===null&&(Ze=1,gl(e,ei(n,e.current)))}function h0(){var e=jn.current;return e===null?!0:(ge&4194048)===ge?si===null:(ge&62914560)===ge||(ge&536870912)!==0?e===si:!1}function d0(){var e=B.H;return B.H=io,e===null?io:e}function p0(){var e=B.A;return B.A=wx,e}function Cl(){Ze=4,Ma||(ge&4194048)!==ge&&jn.current!==null||(qs=!0),(Sa&134217727)===0&&(ls&134217727)===0||He===null||Ta(He,ge,qn,!1)}function vf(e,n,a){var r=Te;Te|=2;var u=d0(),h=p0();(He!==e||ge!==n)&&(Al=null,Ks(e,n)),n=!1;var M=Ze;t:do try{if(De!==0&&he!==null){var A=he,H=Wn;switch(De){case 8:_f(),M=6;break t;case 3:case 2:case 9:case 6:jn.current===null&&(n=!0);var et=De;if(De=0,Wn=null,Qs(e,A,H,et),a&&qs){M=0;break t}break;default:et=De,De=0,Wn=null,Qs(e,A,H,et)}}Nx(),M=Ze;break}catch(dt){f0(e,dt)}while(!0);return n&&e.shellSuspendCounter++,Fi=$a=null,Te=r,B.H=u,B.A=h,he===null&&(He=null,ge=0,Yo()),M}function Nx(){for(;he!==null;)m0(he)}function Lx(e,n){var a=Te;Te|=2;var r=d0(),u=p0();He!==e||ge!==n?(Al=null,Tl=pt()+500,Ks(e,n)):qs=$t(e,n);t:do try{if(De!==0&&he!==null){n=he;var h=Wn;e:switch(De){case 1:De=0,Wn=null,Qs(e,n,h,1);break;case 2:case 9:if(Tp(h)){De=0,Wn=null,g0(n);break}n=function(){De!==2&&De!==9||He!==e||(De=7),Ri(e)},h.then(n,n);break t;case 3:De=7;break t;case 4:De=5;break t;case 7:Tp(h)?(De=0,Wn=null,g0(n)):(De=0,Wn=null,Qs(e,n,h,7));break;case 5:var M=null;switch(he.tag){case 26:M=he.memoizedState;case 5:case 27:var A=he;if(M?eg(M):A.stateNode.complete){De=0,Wn=null;var H=A.sibling;if(H!==null)he=H;else{var et=A.return;et!==null?(he=et,wl(et)):he=null}break e}}De=0,Wn=null,Qs(e,n,h,5);break;case 6:De=0,Wn=null,Qs(e,n,h,6);break;case 8:_f(),Ze=6;break t;default:throw Error(s(462))}}Ox();break}catch(dt){f0(e,dt)}while(!0);return Fi=$a=null,B.H=r,B.A=u,Te=a,he!==null?0:(He=null,ge=0,Yo(),Ze)}function Ox(){for(;he!==null&&!R();)m0(he)}function m0(e){var n=Im(e.alternate,e,Yi);e.memoizedProps=e.pendingProps,n===null?wl(e):he=n}function g0(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Lm(a,n,n.pendingProps,n.type,void 0,ge);break;case 11:n=Lm(a,n,n.pendingProps,n.type.render,n.ref,ge);break;case 5:Nu(n);default:Gm(a,n),n=he=pp(n,Yi),n=Im(a,n,Yi)}e.memoizedProps=e.pendingProps,n===null?wl(e):he=n}function Qs(e,n,a,r){Fi=$a=null,Nu(n),Hs=null,Zr=0;var u=n.return;try{if(Sx(e,u,n,a,ge)){Ze=1,gl(e,ei(a,e.current)),he=null;return}}catch(h){if(u!==null)throw he=u,h;Ze=1,gl(e,ei(a,e.current)),he=null;return}n.flags&32768?(xe||r===1?e=!0:qs||(ge&536870912)!==0?e=!1:(Ma=e=!0,(r===2||r===9||r===3||r===6)&&(r=jn.current,r!==null&&r.tag===13&&(r.flags|=16384))),_0(n,e)):wl(n)}function wl(e){var n=e;do{if((n.flags&32768)!==0){_0(n,Ma);return}e=n.return;var a=Tx(n.alternate,n,Yi);if(a!==null){he=a;return}if(n=n.sibling,n!==null){he=n;return}he=n=e}while(n!==null);Ze===0&&(Ze=5)}function _0(e,n){do{var a=Ax(e.alternate,e);if(a!==null){a.flags&=32767,he=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){he=e;return}he=e=a}while(e!==null);Ze=6,he=null}function v0(e,n,a,r,u,h,M,A,H){e.cancelPendingCommit=null;do Dl();while(ln!==0);if((Te&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));if(h=n.lanes|n.childLanes,h|=su,fi(e,a,h,M,A,H),e===He&&(he=He=null,ge=0),Zs=n,ba=e,Zi=a,pf=h,mf=u,o0=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Fx(Ut,function(){return E0(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=B.T,B.T=null,u=X.p,X.p=2,M=Te,Te|=4;try{Rx(e,n,a)}finally{Te=M,X.p=u,B.T=r}}ln=1,x0(),y0(),M0()}}function x0(){if(ln===1){ln=0;var e=ba,n=Zs,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=B.T,B.T=null;var r=X.p;X.p=2;var u=Te;Te|=4;try{$m(n,e);var h=Df,M=sp(e.containerInfo),A=h.focusedElem,H=h.selectionRange;if(M!==A&&A&&A.ownerDocument&&ap(A.ownerDocument.documentElement,A)){if(H!==null&&tu(A)){var et=H.start,dt=H.end;if(dt===void 0&&(dt=et),"selectionStart"in A)A.selectionStart=et,A.selectionEnd=Math.min(dt,A.value.length);else{var _t=A.ownerDocument||document,at=_t&&_t.defaultView||window;if(at.getSelection){var lt=at.getSelection(),Ft=A.textContent.length,Kt=Math.min(H.start,Ft),Fe=H.end===void 0?Kt:Math.min(H.end,Ft);!lt.extend&&Kt>Fe&&(M=Fe,Fe=Kt,Kt=M);var K=ip(A,Kt),V=ip(A,Fe);if(K&&V&&(lt.rangeCount!==1||lt.anchorNode!==K.node||lt.anchorOffset!==K.offset||lt.focusNode!==V.node||lt.focusOffset!==V.offset)){var tt=_t.createRange();tt.setStart(K.node,K.offset),lt.removeAllRanges(),Kt>Fe?(lt.addRange(tt),lt.extend(V.node,V.offset)):(tt.setEnd(V.node,V.offset),lt.addRange(tt))}}}}for(_t=[],lt=A;lt=lt.parentNode;)lt.nodeType===1&&_t.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<_t.length;A++){var mt=_t[A];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}Vl=!!wf,Df=wf=null}finally{Te=u,X.p=r,B.T=a}}e.current=n,ln=2}}function y0(){if(ln===2){ln=0;var e=ba,n=Zs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=B.T,B.T=null;var r=X.p;X.p=2;var u=Te;Te|=4;try{Ym(e,n.alternate,n)}finally{Te=u,X.p=r,B.T=a}}ln=3}}function M0(){if(ln===4||ln===3){ln=0,st();var e=ba,n=Zs,a=Zi,r=o0;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?ln=5:(ln=0,Zs=ba=null,S0(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Ea=null),bs(a),n=n.stateNode,Xt&&typeof Xt.onCommitFiberRoot=="function")try{Xt.onCommitFiberRoot(Yt,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=B.T,u=X.p,X.p=2,B.T=null;try{for(var h=e.onRecoverableError,M=0;M<r.length;M++){var A=r[M];h(A.value,{componentStack:A.stack})}}finally{B.T=n,X.p=u}}(Zi&3)!==0&&Dl(),Ri(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===gf?ho++:(ho=0,gf=e):ho=0,po(0)}}function S0(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,qr(n)))}function Dl(){return x0(),y0(),M0(),E0()}function E0(){if(ln!==5)return!1;var e=ba,n=pf;pf=0;var a=bs(Zi),r=B.T,u=X.p;try{X.p=32>a?32:a,B.T=null,a=mf,mf=null;var h=ba,M=Zi;if(ln=0,Zs=ba=null,Zi=0,(Te&6)!==0)throw Error(s(331));var A=Te;if(Te|=4,a0(h.current),e0(h,h.current,M,a),Te=A,po(0,!1),Xt&&typeof Xt.onPostCommitFiberRoot=="function")try{Xt.onPostCommitFiberRoot(Yt,h)}catch{}return!0}finally{X.p=u,B.T=r,S0(e,n)}}function b0(e,n,a){n=ei(a,n),n=qu(e.stateNode,n,2),e=_a(e,n,2),e!==null&&(mn(e,2),Ri(e))}function Ue(e,n,a){if(e.tag===3)b0(e,e,a);else for(;n!==null;){if(n.tag===3){b0(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ea===null||!Ea.has(r))){e=ei(a,e),a=Tm(2),r=_a(n,a,2),r!==null&&(Am(a,r,n,e),mn(r,2),Ri(r));break}}n=n.return}}function xf(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new Dx;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(ff=!0,u.add(a),e=zx.bind(null,e,n,a),n.then(e,e))}function zx(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,He===e&&(ge&a)===a&&(Ze===4||Ze===3&&(ge&62914560)===ge&&300>pt()-bl?(Te&2)===0&&Ks(e,0):hf|=a,Ys===ge&&(Ys=0)),Ri(e)}function T0(e,n){n===0&&(n=rn()),e=Ka(e,n),e!==null&&(mn(e,n),Ri(e))}function Px(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),T0(e,a)}function Bx(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),T0(e,a)}function Fx(e,n){return qt(e,n)}var Ul=null,Js=null,yf=!1,Nl=!1,Mf=!1,Aa=0;function Ri(e){e!==Js&&e.next===null&&(Js===null?Ul=Js=e:Js=Js.next=e),Nl=!0,yf||(yf=!0,Hx())}function po(e,n){if(!Mf&&Nl){Mf=!0;do for(var a=!1,r=Ul;r!==null;){if(e!==0){var u=r.pendingLanes;if(u===0)var h=0;else{var M=r.suspendedLanes,A=r.pingedLanes;h=(1<<31-Jt(42|e)+1)-1,h&=u&~(M&~A),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(a=!0,w0(r,h))}else h=ge,h=Nt(r,r===He?h:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(h&3)===0||$t(r,h)||(a=!0,w0(r,h));r=r.next}while(a);Mf=!1}}function Ix(){A0()}function A0(){Nl=yf=!1;var e=0;Aa!==0&&Kx()&&(e=Aa);for(var n=pt(),a=null,r=Ul;r!==null;){var u=r.next,h=R0(r,n);h===0?(r.next=null,a===null?Ul=u:a.next=u,u===null&&(Js=a)):(a=r,(e!==0||(h&3)!==0)&&(Nl=!0)),r=u}ln!==0&&ln!==5||po(e),Aa!==0&&(Aa=0)}function R0(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var M=31-Jt(h),A=1<<M,H=u[M];H===-1?((A&a)===0||(A&r)!==0)&&(u[M]=je(A,n)):H<=n&&(e.expiredLanes|=A),h&=~A}if(n=He,a=ge,a=Nt(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(De===2||De===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&L(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||$t(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&L(r),bs(a)){case 2:case 8:a=jt;break;case 32:a=Ut;break;case 268435456:a=me;break;default:a=Ut}return r=C0.bind(null,e),a=qt(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&L(r),e.callbackPriority=2,e.callbackNode=null,2}function C0(e,n){if(ln!==0&&ln!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Dl()&&e.callbackNode!==a)return null;var r=ge;return r=Nt(e,e===He?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(c0(e,r,n),R0(e,pt()),e.callbackNode!=null&&e.callbackNode===a?C0.bind(null,e):null)}function w0(e,n){if(Dl())return null;c0(e,n,!0)}function Hx(){Jx(function(){(Te&6)!==0?qt(gt,Ix):A0()})}function Sf(){if(Aa===0){var e=Bs;e===0&&(e=Rt,Rt<<=1,(Rt&261888)===0&&(Rt=256)),Aa=e}return Aa}function D0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ho(""+e)}function U0(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function Gx(e,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var h=D0((u[gn]||null).action),M=r.submitter;M&&(n=(n=M[gn]||null)?D0(n.formAction):M.getAttribute("formAction"),n!==null&&(h=n,M=null));var A=new jo("action","action",null,r,u);e.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Aa!==0){var H=M?U0(u,M):new FormData(u);Gu(a,{pending:!0,data:H,method:u.method,action:h},null,H)}}else typeof h=="function"&&(A.preventDefault(),H=M?U0(u,M):new FormData(u),Gu(a,{pending:!0,data:H,method:u.method,action:h},h,H))},currentTarget:u}]})}}for(var Ef=0;Ef<au.length;Ef++){var bf=au[Ef],Vx=bf.toLowerCase(),kx=bf[0].toUpperCase()+bf.slice(1);pi(Vx,"on"+kx)}pi(lp,"onAnimationEnd"),pi(cp,"onAnimationIteration"),pi(up,"onAnimationStart"),pi("dblclick","onDoubleClick"),pi("focusin","onFocus"),pi("focusout","onBlur"),pi(sx,"onTransitionRun"),pi(rx,"onTransitionStart"),pi(ox,"onTransitionCancel"),pi(fp,"onTransitionEnd"),Bt("onMouseEnter",["mouseout","mouseover"]),Bt("onMouseLeave",["mouseout","mouseover"]),Bt("onPointerEnter",["pointerout","pointerover"]),Bt("onPointerLeave",["pointerout","pointerover"]),Qt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Qt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Qt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Qt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var mo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),jx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mo));function N0(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],u=r.event;r=r.listeners;t:{var h=void 0;if(n)for(var M=r.length-1;0<=M;M--){var A=r[M],H=A.instance,et=A.currentTarget;if(A=A.listener,H!==h&&u.isPropagationStopped())break t;h=A,u.currentTarget=et;try{h(u)}catch(dt){qo(dt)}u.currentTarget=null,h=H}else for(M=0;M<r.length;M++){if(A=r[M],H=A.instance,et=A.currentTarget,A=A.listener,H!==h&&u.isPropagationStopped())break t;h=A,u.currentTarget=et;try{h(u)}catch(dt){qo(dt)}u.currentTarget=null,h=H}}}}function de(e,n){var a=n[zr];a===void 0&&(a=n[zr]=new Set);var r=e+"__bubble";a.has(r)||(L0(n,e,2,!1),a.add(r))}function Tf(e,n,a){var r=0;n&&(r|=4),L0(a,e,r,n)}var Ll="_reactListening"+Math.random().toString(36).slice(2);function Af(e){if(!e[Ll]){e[Ll]=!0,Gt.forEach(function(a){a!=="selectionchange"&&(jx.has(a)||Tf(a,!1,e),Tf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Ll]||(n[Ll]=!0,Tf("selectionchange",!1,n))}}function L0(e,n,a,r){switch(lg(n)){case 2:var u=vy;break;case 8:u=xy;break;default:u=Gf}a=u.bind(null,n,a,e),u=void 0,!Xc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Rf(e,n,a,r,u){var h=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var M=r.tag;if(M===3||M===4){var A=r.stateNode.containerInfo;if(A===u)break;if(M===4)for(M=r.return;M!==null;){var H=M.tag;if((H===3||H===4)&&M.stateNode.containerInfo===u)return;M=M.return}for(;A!==null;){if(M=rt(A),M===null)return;if(H=M.tag,H===5||H===6||H===26||H===27){r=h=M;continue t}A=A.parentNode}}r=r.return}Fd(function(){var et=h,dt=kc(a),_t=[];t:{var at=hp.get(e);if(at!==void 0){var lt=jo,Ft=e;switch(e){case"keypress":if(Vo(a)===0)break t;case"keydown":case"keyup":lt=Bv;break;case"focusin":Ft="focus",lt=Zc;break;case"focusout":Ft="blur",lt=Zc;break;case"beforeblur":case"afterblur":lt=Zc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=Gd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=Tv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=Hv;break;case lp:case cp:case up:lt=Cv;break;case fp:lt=Vv;break;case"scroll":case"scrollend":lt=Ev;break;case"wheel":lt=jv;break;case"copy":case"cut":case"paste":lt=Dv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=kd;break;case"toggle":case"beforetoggle":lt=Wv}var Kt=(n&4)!==0,Fe=!Kt&&(e==="scroll"||e==="scrollend"),K=Kt?at!==null?at+"Capture":null:at;Kt=[];for(var V=et,tt;V!==null;){var mt=V;if(tt=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||tt===null||K===null||(mt=Pr(V,K),mt!=null&&Kt.push(go(V,mt,tt))),Fe)break;V=V.return}0<Kt.length&&(at=new lt(at,Ft,null,a,dt),_t.push({event:at,listeners:Kt}))}}if((n&7)===0){t:{if(at=e==="mouseover"||e==="pointerover",lt=e==="mouseout"||e==="pointerout",at&&a!==Vc&&(Ft=a.relatedTarget||a.fromElement)&&(rt(Ft)||Ft[Ni]))break t;if((lt||at)&&(at=dt.window===dt?dt:(at=dt.ownerDocument)?at.defaultView||at.parentWindow:window,lt?(Ft=a.relatedTarget||a.toElement,lt=et,Ft=Ft?rt(Ft):null,Ft!==null&&(Fe=c(Ft),Kt=Ft.tag,Ft!==Fe||Kt!==5&&Kt!==27&&Kt!==6)&&(Ft=null)):(lt=null,Ft=et),lt!==Ft)){if(Kt=Gd,mt="onMouseLeave",K="onMouseEnter",V="mouse",(e==="pointerout"||e==="pointerover")&&(Kt=kd,mt="onPointerLeave",K="onPointerEnter",V="pointer"),Fe=lt==null?at:Tt(lt),tt=Ft==null?at:Tt(Ft),at=new Kt(mt,V+"leave",lt,a,dt),at.target=Fe,at.relatedTarget=tt,mt=null,rt(dt)===et&&(Kt=new Kt(K,V+"enter",Ft,a,dt),Kt.target=tt,Kt.relatedTarget=Fe,mt=Kt),Fe=mt,lt&&Ft)e:{for(Kt=Xx,K=lt,V=Ft,tt=0,mt=K;mt;mt=Kt(mt))tt++;mt=0;for(var Wt=V;Wt;Wt=Kt(Wt))mt++;for(;0<tt-mt;)K=Kt(K),tt--;for(;0<mt-tt;)V=Kt(V),mt--;for(;tt--;){if(K===V||V!==null&&K===V.alternate){Kt=K;break e}K=Kt(K),V=Kt(V)}Kt=null}else Kt=null;lt!==null&&O0(_t,at,lt,Kt,!1),Ft!==null&&Fe!==null&&O0(_t,Fe,Ft,Kt,!0)}}t:{if(at=et?Tt(et):window,lt=at.nodeName&&at.nodeName.toLowerCase(),lt==="select"||lt==="input"&&at.type==="file")var Ee=Qd;else if(Zd(at))if(Jd)Ee=nx;else{Ee=tx;var kt=$v}else lt=at.nodeName,!lt||lt.toLowerCase()!=="input"||at.type!=="checkbox"&&at.type!=="radio"?et&&Gc(et.elementType)&&(Ee=Qd):Ee=ex;if(Ee&&(Ee=Ee(e,et))){Kd(_t,Ee,a,dt);break t}kt&&kt(e,at,et),e==="focusout"&&et&&at.type==="number"&&et.memoizedProps.value!=null&&$n(at,"number",at.value)}switch(kt=et?Tt(et):window,e){case"focusin":(Zd(kt)||kt.contentEditable==="true")&&(ws=kt,eu=et,jr=null);break;case"focusout":jr=eu=ws=null;break;case"mousedown":nu=!0;break;case"contextmenu":case"mouseup":case"dragend":nu=!1,rp(_t,a,dt);break;case"selectionchange":if(ax)break;case"keydown":case"keyup":rp(_t,a,dt)}var re;if(Qc)t:{switch(e){case"compositionstart":var _e="onCompositionStart";break t;case"compositionend":_e="onCompositionEnd";break t;case"compositionupdate":_e="onCompositionUpdate";break t}_e=void 0}else Cs?qd(e,a)&&(_e="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(_e="onCompositionStart");_e&&(jd&&a.locale!=="ko"&&(Cs||_e!=="onCompositionStart"?_e==="onCompositionEnd"&&Cs&&(re=Id()):(ua=dt,Wc="value"in ua?ua.value:ua.textContent,Cs=!0)),kt=Ol(et,_e),0<kt.length&&(_e=new Vd(_e,e,null,a,dt),_t.push({event:_e,listeners:kt}),re?_e.data=re:(re=Yd(a),re!==null&&(_e.data=re)))),(re=Yv?Zv(e,a):Kv(e,a))&&(_e=Ol(et,"onBeforeInput"),0<_e.length&&(kt=new Vd("onBeforeInput","beforeinput",null,a,dt),_t.push({event:kt,listeners:_e}),kt.data=re)),Gx(_t,e,et,a,dt)}N0(_t,n)})}function go(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Ol(e,n){for(var a=n+"Capture",r=[];e!==null;){var u=e,h=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||h===null||(u=Pr(e,a),u!=null&&r.unshift(go(e,u,h)),u=Pr(e,n),u!=null&&r.push(go(e,u,h))),e.tag===3)return r;e=e.return}return[]}function Xx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function O0(e,n,a,r,u){for(var h=n._reactName,M=[];a!==null&&a!==r;){var A=a,H=A.alternate,et=A.stateNode;if(A=A.tag,H!==null&&H===r)break;A!==5&&A!==26&&A!==27||et===null||(H=et,u?(et=Pr(a,h),et!=null&&M.unshift(go(a,et,H))):u||(et=Pr(a,h),et!=null&&M.push(go(a,et,H)))),a=a.return}M.length!==0&&e.push({event:n,listeners:M})}var Wx=/\r\n?/g,qx=/\u0000|\uFFFD/g;function z0(e){return(typeof e=="string"?e:""+e).replace(Wx,`
`).replace(qx,"")}function P0(e,n){return n=z0(n),z0(e)===n}function Be(e,n,a,r,u,h){switch(a){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||Ts(e,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&Ts(e,""+r);break;case"className":Vt(e,"class",r);break;case"tabIndex":Vt(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Vt(e,a,r);break;case"style":Pd(e,r,h);break;case"data":if(n!=="object"){Vt(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Ho(""+r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(a==="formAction"?(n!=="input"&&Be(e,n,"name",u.name,u,null),Be(e,n,"formEncType",u.formEncType,u,null),Be(e,n,"formMethod",u.formMethod,u,null),Be(e,n,"formTarget",u.formTarget,u,null)):(Be(e,n,"encType",u.encType,u,null),Be(e,n,"method",u.method,u,null),Be(e,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Ho(""+r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Oi);break;case"onScroll":r!=null&&de("scroll",e);break;case"onScrollEnd":r!=null&&de("scrollend",e);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Ho(""+r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""+r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":de("beforetoggle",e),de("toggle",e),ve(e,"popover",r);break;case"xlinkActuate":on(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":on(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":on(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":on(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":on(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":on(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":on(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":on(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":on(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ve(e,"is",r);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Mv.get(a)||a,ve(e,a,r))}}function Cf(e,n,a,r,u,h){switch(a){case"style":Pd(e,r,h);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof r=="string"?Ts(e,r):(typeof r=="number"||typeof r=="bigint")&&Ts(e,""+r);break;case"onScroll":r!=null&&de("scroll",e);break;case"onScrollEnd":r!=null&&de("scrollend",e);break;case"onClick":r!=null&&(e.onclick=Oi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!te.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),h=e[gn]||null,h=h!=null?h[a]:null,typeof h=="function"&&e.removeEventListener(n,h,u),typeof r=="function")){typeof h!="function"&&h!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,r,u);break t}a in e?e[a]=r:r===!0?e.setAttribute(a,""):ve(e,a,r)}}}function Mn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",e),de("load",e);var r=!1,u=!1,h;for(h in a)if(a.hasOwnProperty(h)){var M=a[h];if(M!=null)switch(h){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(e,n,h,M,a,null)}}u&&Be(e,n,"srcSet",a.srcSet,a,null),r&&Be(e,n,"src",a.src,a,null);return;case"input":de("invalid",e);var A=h=M=u=null,H=null,et=null;for(r in a)if(a.hasOwnProperty(r)){var dt=a[r];if(dt!=null)switch(r){case"name":u=dt;break;case"type":M=dt;break;case"checked":H=dt;break;case"defaultChecked":et=dt;break;case"value":h=dt;break;case"defaultValue":A=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(s(137,n));break;default:Be(e,n,r,dt,a,null)}}di(e,h,A,H,et,M,u,!1);return;case"select":de("invalid",e),r=M=h=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":h=A;break;case"defaultValue":M=A;break;case"multiple":r=A;default:Be(e,n,u,A,a,null)}n=h,a=M,e.multiple=!!r,n!=null?Li(e,!!r,n,!1):a!=null&&Li(e,!!r,a,!0);return;case"textarea":de("invalid",e),h=u=r=null;for(M in a)if(a.hasOwnProperty(M)&&(A=a[M],A!=null))switch(M){case"value":r=A;break;case"defaultValue":u=A;break;case"children":h=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Be(e,n,M,A,a,null)}Od(e,r,u,h);return;case"option":for(H in a)if(a.hasOwnProperty(H)&&(r=a[H],r!=null))switch(H){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Be(e,n,H,r,a,null)}return;case"dialog":de("beforetoggle",e),de("toggle",e),de("cancel",e),de("close",e);break;case"iframe":case"object":de("load",e);break;case"video":case"audio":for(r=0;r<mo.length;r++)de(mo[r],e);break;case"image":de("error",e),de("load",e);break;case"details":de("toggle",e);break;case"embed":case"source":case"link":de("error",e),de("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(et in a)if(a.hasOwnProperty(et)&&(r=a[et],r!=null))switch(et){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(e,n,et,r,a,null)}return;default:if(Gc(n)){for(dt in a)a.hasOwnProperty(dt)&&(r=a[dt],r!==void 0&&Cf(e,n,dt,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&Be(e,n,A,r,a,null))}function Yx(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,h=null,M=null,A=null,H=null,et=null,dt=null;for(lt in a){var _t=a[lt];if(a.hasOwnProperty(lt)&&_t!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":H=_t;default:r.hasOwnProperty(lt)||Be(e,n,lt,null,r,_t)}}for(var at in r){var lt=r[at];if(_t=a[at],r.hasOwnProperty(at)&&(lt!=null||_t!=null))switch(at){case"type":h=lt;break;case"name":u=lt;break;case"checked":et=lt;break;case"defaultChecked":dt=lt;break;case"value":M=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:lt!==_t&&Be(e,n,at,lt,r,_t)}}bn(e,M,A,H,et,dt,h,u);return;case"select":lt=M=A=at=null;for(h in a)if(H=a[h],a.hasOwnProperty(h)&&H!=null)switch(h){case"value":break;case"multiple":lt=H;default:r.hasOwnProperty(h)||Be(e,n,h,null,r,H)}for(u in r)if(h=r[u],H=a[u],r.hasOwnProperty(u)&&(h!=null||H!=null))switch(u){case"value":at=h;break;case"defaultValue":A=h;break;case"multiple":M=h;default:h!==H&&Be(e,n,u,h,r,H)}n=A,a=M,r=lt,at!=null?Li(e,!!a,at,!1):!!r!=!!a&&(n!=null?Li(e,!!a,n,!0):Li(e,!!a,a?[]:"",!1));return;case"textarea":lt=at=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Be(e,n,A,null,r,u)}for(M in r)if(u=r[M],h=a[M],r.hasOwnProperty(M)&&(u!=null||h!=null))switch(M){case"value":at=u;break;case"defaultValue":lt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==h&&Be(e,n,M,u,r,h)}Ld(e,at,lt);return;case"option":for(var Ft in a)if(at=a[Ft],a.hasOwnProperty(Ft)&&at!=null&&!r.hasOwnProperty(Ft))switch(Ft){case"selected":e.selected=!1;break;default:Be(e,n,Ft,null,r,at)}for(H in r)if(at=r[H],lt=a[H],r.hasOwnProperty(H)&&at!==lt&&(at!=null||lt!=null))switch(H){case"selected":e.selected=at&&typeof at!="function"&&typeof at!="symbol";break;default:Be(e,n,H,at,r,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)at=a[Kt],a.hasOwnProperty(Kt)&&at!=null&&!r.hasOwnProperty(Kt)&&Be(e,n,Kt,null,r,at);for(et in r)if(at=r[et],lt=a[et],r.hasOwnProperty(et)&&at!==lt&&(at!=null||lt!=null))switch(et){case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:Be(e,n,et,at,r,lt)}return;default:if(Gc(n)){for(var Fe in a)at=a[Fe],a.hasOwnProperty(Fe)&&at!==void 0&&!r.hasOwnProperty(Fe)&&Cf(e,n,Fe,void 0,r,at);for(dt in r)at=r[dt],lt=a[dt],!r.hasOwnProperty(dt)||at===lt||at===void 0&&lt===void 0||Cf(e,n,dt,at,r,lt);return}}for(var K in a)at=a[K],a.hasOwnProperty(K)&&at!=null&&!r.hasOwnProperty(K)&&Be(e,n,K,null,r,at);for(_t in r)at=r[_t],lt=a[_t],!r.hasOwnProperty(_t)||at===lt||at==null&&lt==null||Be(e,n,_t,at,r,lt)}function B0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Zx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],h=u.transferSize,M=u.initiatorType,A=u.duration;if(h&&A&&B0(M)){for(M=0,A=u.responseEnd,r+=1;r<a.length;r++){var H=a[r],et=H.startTime;if(et>A)break;var dt=H.transferSize,_t=H.initiatorType;dt&&B0(_t)&&(H=H.responseEnd,M+=dt*(H<A?1:(A-et)/(H-et)))}if(--r,n+=8*(h+M)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var wf=null,Df=null;function zl(e){return e.nodeType===9?e:e.ownerDocument}function F0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function I0(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Uf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Nf=null;function Kx(){var e=window.event;return e&&e.type==="popstate"?e===Nf?!1:(Nf=e,!0):(Nf=null,!1)}var H0=typeof setTimeout=="function"?setTimeout:void 0,Qx=typeof clearTimeout=="function"?clearTimeout:void 0,G0=typeof Promise=="function"?Promise:void 0,Jx=typeof queueMicrotask=="function"?queueMicrotask:typeof G0<"u"?function(e){return G0.resolve(null).then(e).catch($x)}:H0;function $x(e){setTimeout(function(){throw e})}function Ra(e){return e==="head"}function V0(e,n){var a=n,r=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(u),nr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")_o(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,_o(a);for(var h=a.firstChild;h;){var M=h.nextSibling,A=h.nodeName;h[W]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&h.rel.toLowerCase()==="stylesheet"||a.removeChild(h),h=M}}else a==="body"&&_o(e.ownerDocument.body);a=u}while(a);nr(n)}function k0(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function Lf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Lf(a),ot(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function ty(e,n,a,r){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[W])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var h=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=ri(e.nextSibling),e===null)break}return null}function ey(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ri(e.nextSibling),e===null))return null;return e}function j0(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ri(e.nextSibling),e===null))return null;return e}function Of(e){return e.data==="$?"||e.data==="$~"}function zf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ny(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function ri(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Pf=null;function X0(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return ri(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function W0(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function q0(e,n,a){switch(n=zl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function _o(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ot(e)}var oi=new Map,Y0=new Set;function Pl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Ki=X.d;X.d={f:iy,r:ay,D:sy,C:ry,L:oy,m:ly,X:uy,S:cy,M:fy};function iy(){var e=Ki.f(),n=Rl();return e||n}function ay(e){var n=q(e);n!==null&&n.tag===5&&n.type==="form"?fm(n):Ki.r(e)}var $s=typeof document>"u"?null:document;function Z0(e,n,a){var r=$s;if(r&&typeof n=="string"&&n){var u=fn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Y0.has(u)||(Y0.add(u),e={rel:e,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Mn(n,"link",e),Dt(n),r.head.appendChild(n)))}}function sy(e){Ki.D(e),Z0("dns-prefetch",e,null)}function ry(e,n){Ki.C(e,n),Z0("preconnect",e,n)}function oy(e,n,a){Ki.L(e,n,a);var r=$s;if(r&&e&&n){var u='link[rel="preload"][as="'+fn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+fn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+fn(a.imageSizes)+'"]')):u+='[href="'+fn(e)+'"]';var h=u;switch(n){case"style":h=tr(e);break;case"script":h=er(e)}oi.has(h)||(e=x({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),oi.set(h,e),r.querySelector(u)!==null||n==="style"&&r.querySelector(vo(h))||n==="script"&&r.querySelector(xo(h))||(n=r.createElement("link"),Mn(n,"link",e),Dt(n),r.head.appendChild(n)))}}function ly(e,n){Ki.m(e,n);var a=$s;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+fn(r)+'"][href="'+fn(e)+'"]',h=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=er(e)}if(!oi.has(h)&&(e=x({rel:"modulepreload",href:e},n),oi.set(h,e),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(xo(h)))return}r=a.createElement("link"),Mn(r,"link",e),Dt(r),a.head.appendChild(r)}}}function cy(e,n,a){Ki.S(e,n,a);var r=$s;if(r&&e){var u=wt(r).hoistableStyles,h=tr(e);n=n||"default";var M=u.get(h);if(!M){var A={loading:0,preload:null};if(M=r.querySelector(vo(h)))A.loading=5;else{e=x({rel:"stylesheet",href:e,"data-precedence":n},a),(a=oi.get(h))&&Bf(e,a);var H=M=r.createElement("link");Dt(H),Mn(H,"link",e),H._p=new Promise(function(et,dt){H.onload=et,H.onerror=dt}),H.addEventListener("load",function(){A.loading|=1}),H.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Bl(M,n,r)}M={type:"stylesheet",instance:M,count:1,state:A},u.set(h,M)}}}function uy(e,n){Ki.X(e,n);var a=$s;if(a&&e){var r=wt(a).hoistableScripts,u=er(e),h=r.get(u);h||(h=a.querySelector(xo(u)),h||(e=x({src:e,async:!0},n),(n=oi.get(u))&&Ff(e,n),h=a.createElement("script"),Dt(h),Mn(h,"link",e),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},r.set(u,h))}}function fy(e,n){Ki.M(e,n);var a=$s;if(a&&e){var r=wt(a).hoistableScripts,u=er(e),h=r.get(u);h||(h=a.querySelector(xo(u)),h||(e=x({src:e,async:!0,type:"module"},n),(n=oi.get(u))&&Ff(e,n),h=a.createElement("script"),Dt(h),Mn(h,"link",e),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},r.set(u,h))}}function K0(e,n,a,r){var u=(u=bt.current)?Pl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=tr(a.href),a=wt(u).hoistableStyles,r=a.get(n),r||(r={type:"style",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=tr(a.href);var h=wt(u).hoistableStyles,M=h.get(e);if(M||(u=u.ownerDocument||u,M={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,M),(h=u.querySelector(vo(e)))&&!h._p&&(M.instance=h,M.state.loading=5),oi.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},oi.set(e,a),h||hy(u,e,a,M.state))),n&&r===null)throw Error(s(528,""));return M}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=er(a),a=wt(u).hoistableScripts,r=a.get(n),r||(r={type:"script",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function tr(e){return'href="'+fn(e)+'"'}function vo(e){return'link[rel="stylesheet"]['+e+"]"}function Q0(e){return x({},e,{"data-precedence":e.precedence,precedence:null})}function hy(e,n,a,r){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=e.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),Mn(n,"link",a),Dt(n),e.head.appendChild(n))}function er(e){return'[src="'+fn(e)+'"]'}function xo(e){return"script[async]"+e}function J0(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+fn(a.href)+'"]');if(r)return n.instance=r,Dt(r),r;var u=x({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Dt(r),Mn(r,"style",u),Bl(r,a.precedence,e),n.instance=r;case"stylesheet":u=tr(a.href);var h=e.querySelector(vo(u));if(h)return n.state.loading|=4,n.instance=h,Dt(h),h;r=Q0(a),(u=oi.get(u))&&Bf(r,u),h=(e.ownerDocument||e).createElement("link"),Dt(h);var M=h;return M._p=new Promise(function(A,H){M.onload=A,M.onerror=H}),Mn(h,"link",r),n.state.loading|=4,Bl(h,a.precedence,e),n.instance=h;case"script":return h=er(a.src),(u=e.querySelector(xo(h)))?(n.instance=u,Dt(u),u):(r=a,(u=oi.get(h))&&(r=x({},a),Ff(r,u)),e=e.ownerDocument||e,u=e.createElement("script"),Dt(u),Mn(u,"link",r),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Bl(r,a.precedence,e));return n.instance}function Bl(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,h=u,M=0;M<r.length;M++){var A=r[M];if(A.dataset.precedence===n)h=A;else if(h!==u)break}h?h.parentNode.insertBefore(e,h.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Bf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Ff(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Fl=null;function $0(e,n,a){if(Fl===null){var r=new Map,u=Fl=new Map;u.set(a,r)}else u=Fl,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var h=a[u];if(!(h[W]||h[qe]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var M=h.getAttribute(n)||"";M=e+M;var A=r.get(M);A?A.push(h):r.set(M,[h])}}return r}function tg(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function dy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function eg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function py(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=tr(r.href),h=n.querySelector(vo(u));if(h){n=h._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Il.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=h,Dt(h);return}h=n.ownerDocument||n,r=Q0(r),(u=oi.get(u))&&Bf(r,u),h=h.createElement("link"),Dt(h);var M=h;M._p=new Promise(function(A,H){M.onload=A,M.onerror=H}),Mn(h,"link",r),a.instance=h}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Il.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var If=0;function my(e,n){return e.stylesheets&&e.count===0&&Gl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Gl(e,e.stylesheets),e.unsuspend){var h=e.unsuspend;e.unsuspend=null,h()}},6e4+n);0<e.imgBytes&&If===0&&(If=62500*Zx());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Gl(e,e.stylesheets),e.unsuspend)){var h=e.unsuspend;e.unsuspend=null,h()}},(e.imgBytes>If?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function Il(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Gl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Hl=null;function Gl(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Hl=new Map,n.forEach(gy,e),Hl=null,Il.call(e))}function gy(e,n){if(!(n.state.loading&4)){var a=Hl.get(e);if(a)var r=a.get(null);else{a=new Map,Hl.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<u.length;h++){var M=u[h];(M.nodeName==="LINK"||M.getAttribute("media")!=="not all")&&(a.set(M.dataset.precedence,M),r=M)}r&&a.set(null,r)}u=n.instance,M=u.getAttribute("data-precedence"),h=a.get(M)||r,h===r&&a.set(null,u),a.set(M,u),this.count++,r=Il.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),h?h.parentNode.insertBefore(u,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var yo={$$typeof:N,Provider:null,Consumer:null,_currentValue:Z,_currentValue2:Z,_threadCount:0};function _y(e,n,a,r,u,h,M,A,H){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Me(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Me(0),this.hiddenUpdates=Me(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=h,this.onRecoverableError=M,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.incompleteTransitions=new Map}function ng(e,n,a,r,u,h,M,A,H,et,dt,_t){return e=new _y(e,n,a,M,H,et,dt,_t,A),n=1,h===!0&&(n|=24),h=kn(3,null,null,n),e.current=h,h.stateNode=e,n=_u(),n.refCount++,e.pooledCache=n,n.refCount++,h.memoizedState={element:r,isDehydrated:a,cache:n},Mu(h),e}function ig(e){return e?(e=Ns,e):Ns}function ag(e,n,a,r,u,h){u=ig(u),r.context===null?r.context=u:r.pendingContext=u,r=ga(n),r.payload={element:a},h=h===void 0?null:h,h!==null&&(r.callback=h),a=_a(e,r,n),a!==null&&(Pn(a,e,n),Qr(a,e,n))}function sg(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Hf(e,n){sg(e,n),(e=e.alternate)&&sg(e,n)}function rg(e){if(e.tag===13||e.tag===31){var n=Ka(e,67108864);n!==null&&Pn(n,e,67108864),Hf(e,67108864)}}function og(e){if(e.tag===13||e.tag===31){var n=Yn();n=Xa(n);var a=Ka(e,n);a!==null&&Pn(a,e,n),Hf(e,n)}}var Vl=!0;function vy(e,n,a,r){var u=B.T;B.T=null;var h=X.p;try{X.p=2,Gf(e,n,a,r)}finally{X.p=h,B.T=u}}function xy(e,n,a,r){var u=B.T;B.T=null;var h=X.p;try{X.p=8,Gf(e,n,a,r)}finally{X.p=h,B.T=u}}function Gf(e,n,a,r){if(Vl){var u=Vf(r);if(u===null)Rf(e,n,r,kl,a),cg(e,r);else if(My(u,e,n,a,r))r.stopPropagation();else if(cg(e,r),n&4&&-1<yy.indexOf(e)){for(;u!==null;){var h=q(u);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var M=Ct(h.pendingLanes);if(M!==0){var A=h;for(A.pendingLanes|=2,A.entangledLanes|=2;M;){var H=1<<31-Jt(M);A.entanglements[1]|=H,M&=~H}Ri(h),(Te&6)===0&&(Tl=pt()+500,po(0))}}break;case 31:case 13:A=Ka(h,2),A!==null&&Pn(A,h,2),Rl(),Hf(h,2)}if(h=Vf(r),h===null&&Rf(e,n,r,kl,a),h===u)break;u=h}u!==null&&r.stopPropagation()}else Rf(e,n,r,null,a)}}function Vf(e){return e=kc(e),kf(e)}var kl=null;function kf(e){if(kl=null,e=rt(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=f(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return kl=e,null}function lg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(St()){case gt:return 2;case jt:return 8;case Ut:case zt:return 32;case me:return 268435456;default:return 32}default:return 32}}var jf=!1,Ca=null,wa=null,Da=null,Mo=new Map,So=new Map,Ua=[],yy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function cg(e,n){switch(e){case"focusin":case"focusout":Ca=null;break;case"dragenter":case"dragleave":wa=null;break;case"mouseover":case"mouseout":Da=null;break;case"pointerover":case"pointerout":Mo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":So.delete(n.pointerId)}}function Eo(e,n,a,r,u,h){return e===null||e.nativeEvent!==h?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:h,targetContainers:[u]},n!==null&&(n=q(n),n!==null&&rg(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function My(e,n,a,r,u){switch(n){case"focusin":return Ca=Eo(Ca,e,n,a,r,u),!0;case"dragenter":return wa=Eo(wa,e,n,a,r,u),!0;case"mouseover":return Da=Eo(Da,e,n,a,r,u),!0;case"pointerover":var h=u.pointerId;return Mo.set(h,Eo(Mo.get(h)||null,e,n,a,r,u)),!0;case"gotpointercapture":return h=u.pointerId,So.set(h,Eo(So.get(h)||null,e,n,a,r,u)),!0}return!1}function ug(e){var n=rt(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){e.blockedOn=n,Wa(e.priority,function(){og(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,Wa(e.priority,function(){og(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function jl(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Vf(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);Vc=r,a.target.dispatchEvent(r),Vc=null}else return n=q(a),n!==null&&rg(n),e.blockedOn=a,!1;n.shift()}return!0}function fg(e,n,a){jl(e)&&a.delete(n)}function Sy(){jf=!1,Ca!==null&&jl(Ca)&&(Ca=null),wa!==null&&jl(wa)&&(wa=null),Da!==null&&jl(Da)&&(Da=null),Mo.forEach(fg),So.forEach(fg)}function Xl(e,n){e.blockedOn===n&&(e.blockedOn=null,jf||(jf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Sy)))}var Wl=null;function hg(e){Wl!==e&&(Wl=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Wl===e&&(Wl=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],u=e[n+2];if(typeof r!="function"){if(kf(r||a)===null)continue;break}var h=q(a);h!==null&&(e.splice(n,3),n-=3,Gu(h,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function nr(e){function n(H){return Xl(H,e)}Ca!==null&&Xl(Ca,e),wa!==null&&Xl(wa,e),Da!==null&&Xl(Da,e),Mo.forEach(n),So.forEach(n);for(var a=0;a<Ua.length;a++){var r=Ua[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ua.length&&(a=Ua[0],a.blockedOn===null);)ug(a),a.blockedOn===null&&Ua.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],h=a[r+1],M=u[gn]||null;if(typeof h=="function")M||hg(a);else if(M){var A=null;if(h&&h.hasAttribute("formAction")){if(u=h,M=h[gn]||null)A=M.formAction;else if(kf(u)!==null)continue}else A=M.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),hg(a)}}}function dg(){function e(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(M){return u=M})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Xf(e){this._internalRoot=e}ql.prototype.render=Xf.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=Yn();ag(a,r,e,n,null,null)},ql.prototype.unmount=Xf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;ag(e.current,2,null,e,null,null),Rl(),n[Ni]=null}};function ql(e){this._internalRoot=e}ql.prototype.unstable_scheduleHydration=function(e){if(e){var n=Or();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Ua.length&&n!==0&&n<Ua[a].priority;a++);Ua.splice(a,0,e),a===0&&ug(e)}};var pg=t.version;if(pg!=="19.2.5")throw Error(s(527,pg,"19.2.5"));X.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var Ey={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Yl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yl.isDisabled&&Yl.supportsFiber)try{Yt=Yl.inject(Ey),Xt=Yl}catch{}}return To.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",u=Mm,h=Sm,M=Em;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(h=n.onCaughtError),n.onRecoverableError!==void 0&&(M=n.onRecoverableError)),n=ng(e,1,!1,null,null,a,r,null,u,h,M,dg),e[Ni]=n.current,Af(e),new Xf(n)},To.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,u="",h=Mm,M=Sm,A=Em,H=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(h=a.onUncaughtError),a.onCaughtError!==void 0&&(M=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=ng(e,1,!0,n,a??null,r,u,H,h,M,A,dg),n.context=ig(null),a=n.current,r=Yn(),r=Xa(r),u=ga(r),u.callback=null,_a(a,u,r),a=r,n.current.lanes=a,mn(n,a),Ri(n),e[Ni]=n.current,Af(e),new ql(n)},To.version="19.2.5",To}var bg;function Oy(){if(bg)return Yf.exports;bg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Yf.exports=Ly(),Yf.exports}var zy=Oy();const Py=U_(zy);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Md="170",By=0,Tg=1,Fy=2,N_=1,L_=2,na=3,ka=0,Hn=1,ia=2,Ha=0,vr=1,Ag=2,Rg=3,Cg=4,Iy=5,_s=100,Hy=101,Gy=102,Vy=103,ky=104,jy=200,Xy=201,Wy=202,qy=203,Lh=204,Oh=205,Yy=206,Zy=207,Ky=208,Qy=209,Jy=210,$y=211,tM=212,eM=213,nM=214,zh=0,Ph=1,Bh=2,Sr=3,Fh=4,Ih=5,Hh=6,Gh=7,O_=0,iM=1,aM=2,Ga=0,sM=1,rM=2,oM=3,lM=4,cM=5,uM=6,fM=7,z_=300,Er=301,br=302,Vh=303,kh=304,Nc=306,jh=1e3,xs=1001,Xh=1002,Si=1003,hM=1004,Zl=1005,wi=1006,Jf=1007,ys=1008,oa=1009,P_=1010,B_=1011,zo=1012,Sd=1013,Ms=1014,aa=1015,Po=1016,Ed=1017,bd=1018,Tr=1020,F_=35902,I_=1021,H_=1022,Mi=1023,G_=1024,V_=1025,xr=1026,Ar=1027,k_=1028,Td=1029,j_=1030,Ad=1031,Rd=1033,yc=33776,Mc=33777,Sc=33778,Ec=33779,Wh=35840,qh=35841,Yh=35842,Zh=35843,Kh=36196,Qh=37492,Jh=37496,$h=37808,td=37809,ed=37810,nd=37811,id=37812,ad=37813,sd=37814,rd=37815,od=37816,ld=37817,cd=37818,ud=37819,fd=37820,hd=37821,bc=36492,dd=36494,pd=36495,X_=36283,md=36284,gd=36285,_d=36286,dM=3200,pM=3201,W_=0,mM=1,Ia="",ci="srgb",Cr="srgb-linear",Lc="linear",Ie="srgb",ir=7680,wg=519,gM=512,_M=513,vM=514,q_=515,xM=516,yM=517,MM=518,SM=519,Dg=35044,Ug="300 es",sa=2e3,Ac=2001;class wr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,t);t.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$f=Math.PI/180,vd=180/Math.PI;function Bo(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(An[o&255]+An[o>>8&255]+An[o>>16&255]+An[o>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[i&63|128]+An[i>>8&255]+"-"+An[i>>16&255]+An[i>>24&255]+An[s&255]+An[s>>8&255]+An[s>>16&255]+An[s>>24&255]).toLowerCase()}function Fn(o,t,i){return Math.max(t,Math.min(i,o))}function EM(o,t){return(o%t+t)%t}function th(o,t,i){return(1-i)*o+i*t}function Ao(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Bn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ae{constructor(t=0,i=0){Ae.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Fn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,f=this.y-t.y;return this.x=c*s-f*l+t.x,this.y=c*l+f*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oe{constructor(t,i,s,l,c,f,d,p,m){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,f,d,p,m)}set(t,i,s,l,c,f,d,p,m){const _=this.elements;return _[0]=t,_[1]=l,_[2]=d,_[3]=i,_[4]=c,_[5]=p,_[6]=s,_[7]=f,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,f=s[0],d=s[3],p=s[6],m=s[1],_=s[4],x=s[7],g=s[2],y=s[5],E=s[8],b=l[0],S=l[3],v=l[6],O=l[1],N=l[4],U=l[7],Q=l[2],F=l[5],z=l[8];return c[0]=f*b+d*O+p*Q,c[3]=f*S+d*N+p*F,c[6]=f*v+d*U+p*z,c[1]=m*b+_*O+x*Q,c[4]=m*S+_*N+x*F,c[7]=m*v+_*U+x*z,c[2]=g*b+y*O+E*Q,c[5]=g*S+y*N+E*F,c[8]=g*v+y*U+E*z,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],f=t[4],d=t[5],p=t[6],m=t[7],_=t[8];return i*f*_-i*d*m-s*c*_+s*d*p+l*c*m-l*f*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],f=t[4],d=t[5],p=t[6],m=t[7],_=t[8],x=_*f-d*m,g=d*p-_*c,y=m*c-f*p,E=i*x+s*g+l*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=x*b,t[1]=(l*m-_*s)*b,t[2]=(d*s-l*f)*b,t[3]=g*b,t[4]=(_*i-l*p)*b,t[5]=(l*c-d*i)*b,t[6]=y*b,t[7]=(s*p-m*i)*b,t[8]=(f*i-s*c)*b,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,f,d){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*f+m*d)+f+t,-l*m,l*p,-l*(-m*f+p*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(eh.makeScale(t,i)),this}rotate(t){return this.premultiply(eh.makeRotation(-t)),this}translate(t,i){return this.premultiply(eh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const eh=new oe;function Y_(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Rc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function bM(){const o=Rc("canvas");return o.style.display="block",o}const Ng={};function No(o){o in Ng||(Ng[o]=!0,console.warn(o))}function TM(o,t,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function AM(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function RM(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Se={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(o,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===Ie&&(o.r=ra(o.r),o.g=ra(o.g),o.b=ra(o.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[t].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Ie&&(o.r=yr(o.r),o.g=yr(o.g),o.b=yr(o.b))),o},fromWorkingColorSpace:function(o,t){return this.convert(o,this.workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ia?Lc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,t=this.workingColorSpace){return o.fromArray(this.spaces[t].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,t,i){return o.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function ra(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function yr(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const Lg=[.64,.33,.3,.6,.15,.06],Og=[.2126,.7152,.0722],zg=[.3127,.329],Pg=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bg=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se.define({[Cr]:{primaries:Lg,whitePoint:zg,transfer:Lc,toXYZ:Pg,fromXYZ:Bg,luminanceCoefficients:Og,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:Lg,whitePoint:zg,transfer:Ie,toXYZ:Pg,fromXYZ:Bg,luminanceCoefficients:Og,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}});let ar;class CM{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ar===void 0&&(ar=Rc("canvas")),ar.width=t.width,ar.height=t.height;const s=ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ar}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Rc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=ra(c[f]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ra(i[s]/255)*255):i[s]=ra(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wM=0;class Z_{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wM++}),this.uuid=Bo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,d=l.length;f<d;f++)l[f].isDataTexture?c.push(nh(l[f].image)):c.push(nh(l[f]))}else c=nh(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function nh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?CM.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let DM=0;class Gn extends wr{constructor(t=Gn.DEFAULT_IMAGE,i=Gn.DEFAULT_MAPPING,s=xs,l=xs,c=wi,f=ys,d=Mi,p=oa,m=Gn.DEFAULT_ANISOTROPY,_=Ia){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:DM++}),this.uuid=Bo(),this.name="",this.source=new Z_(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==z_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jh:t.x=t.x-Math.floor(t.x);break;case xs:t.x=t.x<0?0:1;break;case Xh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jh:t.y=t.y-Math.floor(t.y);break;case xs:t.y=t.y<0?0:1;break;case Xh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=z_;Gn.DEFAULT_ANISOTROPY=1;class Ke{constructor(t=0,i=0,s=0,l=1){Ke.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,f=t.elements;return this.x=f[0]*i+f[4]*s+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*s+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*s+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*s+f[11]*l+f[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,m=p[0],_=p[4],x=p[8],g=p[1],y=p[5],E=p[9],b=p[2],S=p[6],v=p[10];if(Math.abs(_-g)<.01&&Math.abs(x-b)<.01&&Math.abs(E-S)<.01){if(Math.abs(_+g)<.1&&Math.abs(x+b)<.1&&Math.abs(E+S)<.1&&Math.abs(m+y+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(m+1)/2,U=(y+1)/2,Q=(v+1)/2,F=(_+g)/4,z=(x+b)/4,G=(E+S)/4;return N>U&&N>Q?N<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(N),l=F/s,c=z/s):U>Q?U<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(U),s=F/l,c=G/l):Q<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(Q),s=z/c,l=G/c),this.set(s,l,c,i),this}let O=Math.sqrt((S-E)*(S-E)+(x-b)*(x-b)+(g-_)*(g-_));return Math.abs(O)<.001&&(O=1),this.x=(S-E)/O,this.y=(x-b)/O,this.z=(g-_)/O,this.w=Math.acos((m+y+v-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class UM extends wr{constructor(t=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Ke(0,0,t,i),this.scissorTest=!1,this.viewport=new Ke(0,0,t,i);const l={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Gn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const f=s.count;for(let d=0;d<f;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,l=t.textures.length;s<l;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new Z_(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ss extends UM{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class K_ extends Gn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Si,this.minFilter=Si,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class NM extends Gn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Si,this.minFilter=Si,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Es{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,f,d){let p=s[l+0],m=s[l+1],_=s[l+2],x=s[l+3];const g=c[f+0],y=c[f+1],E=c[f+2],b=c[f+3];if(d===0){t[i+0]=p,t[i+1]=m,t[i+2]=_,t[i+3]=x;return}if(d===1){t[i+0]=g,t[i+1]=y,t[i+2]=E,t[i+3]=b;return}if(x!==b||p!==g||m!==y||_!==E){let S=1-d;const v=p*g+m*y+_*E+x*b,O=v>=0?1:-1,N=1-v*v;if(N>Number.EPSILON){const Q=Math.sqrt(N),F=Math.atan2(Q,v*O);S=Math.sin(S*F)/Q,d=Math.sin(d*F)/Q}const U=d*O;if(p=p*S+g*U,m=m*S+y*U,_=_*S+E*U,x=x*S+b*U,S===1-d){const Q=1/Math.sqrt(p*p+m*m+_*_+x*x);p*=Q,m*=Q,_*=Q,x*=Q}}t[i]=p,t[i+1]=m,t[i+2]=_,t[i+3]=x}static multiplyQuaternionsFlat(t,i,s,l,c,f){const d=s[l],p=s[l+1],m=s[l+2],_=s[l+3],x=c[f],g=c[f+1],y=c[f+2],E=c[f+3];return t[i]=d*E+_*x+p*y-m*g,t[i+1]=p*E+_*g+m*x-d*y,t[i+2]=m*E+_*y+d*g-p*x,t[i+3]=_*E-d*x-p*g-m*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,f=t._order,d=Math.cos,p=Math.sin,m=d(s/2),_=d(l/2),x=d(c/2),g=p(s/2),y=p(l/2),E=p(c/2);switch(f){case"XYZ":this._x=g*_*x+m*y*E,this._y=m*y*x-g*_*E,this._z=m*_*E+g*y*x,this._w=m*_*x-g*y*E;break;case"YXZ":this._x=g*_*x+m*y*E,this._y=m*y*x-g*_*E,this._z=m*_*E-g*y*x,this._w=m*_*x+g*y*E;break;case"ZXY":this._x=g*_*x-m*y*E,this._y=m*y*x+g*_*E,this._z=m*_*E+g*y*x,this._w=m*_*x-g*y*E;break;case"ZYX":this._x=g*_*x-m*y*E,this._y=m*y*x+g*_*E,this._z=m*_*E-g*y*x,this._w=m*_*x+g*y*E;break;case"YZX":this._x=g*_*x+m*y*E,this._y=m*y*x+g*_*E,this._z=m*_*E-g*y*x,this._w=m*_*x-g*y*E;break;case"XZY":this._x=g*_*x-m*y*E,this._y=m*y*x-g*_*E,this._z=m*_*E+g*y*x,this._w=m*_*x+g*y*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],f=i[1],d=i[5],p=i[9],m=i[2],_=i[6],x=i[10],g=s+d+x;if(g>0){const y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(_-p)*y,this._y=(c-m)*y,this._z=(f-l)*y}else if(s>d&&s>x){const y=2*Math.sqrt(1+s-d-x);this._w=(_-p)/y,this._x=.25*y,this._y=(l+f)/y,this._z=(c+m)/y}else if(d>x){const y=2*Math.sqrt(1+d-s-x);this._w=(c-m)/y,this._x=(l+f)/y,this._y=.25*y,this._z=(p+_)/y}else{const y=2*Math.sqrt(1+x-s-d);this._w=(f-l)/y,this._x=(c+m)/y,this._y=(p+_)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fn(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,f=t._w,d=i._x,p=i._y,m=i._z,_=i._w;return this._x=s*_+f*d+l*m-c*p,this._y=l*_+f*p+c*d-s*m,this._z=c*_+f*m+s*p-l*d,this._w=f*_-s*d-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,c=this._z,f=this._w;let d=f*t._w+s*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=f,this._x=s,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const y=1-i;return this._w=y*f+i*this._w,this._x=y*s+i*this._x,this._y=y*l+i*this._y,this._z=y*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),_=Math.atan2(m,d),x=Math.sin((1-i)*_)/m,g=Math.sin(i*_)/m;return this._w=f*x+this._w*g,this._x=s*x+this._x*g,this._y=l*x+this._y*g,this._z=c*x+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,i=0,s=0){k.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Fg.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Fg.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,f=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*f,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,f=t.y,d=t.z,p=t.w,m=2*(f*l-d*s),_=2*(d*i-c*l),x=2*(c*s-f*i);return this.x=i+p*m+f*x-d*_,this.y=s+p*_+d*m-c*x,this.z=l+p*x+c*_-f*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,f=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*f-s*p,this.z=s*d-l*f,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return ih.copy(this).projectOnVector(t),this.sub(ih)}reflect(t){return this.sub(ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Fn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ih=new k,Fg=new Es;class Fo{constructor(t=new k(1/0,1/0,1/0),i=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(_i.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(_i.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=_i.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let f=0,d=c.count;f<d;f++)t.isMesh===!0?t.getVertexPosition(f,_i):_i.fromBufferAttribute(c,f),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kl.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Kl.copy(s.boundingBox)),Kl.applyMatrix4(t.matrixWorld),this.union(Kl)}const l=t.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ro),Ql.subVectors(this.max,Ro),sr.subVectors(t.a,Ro),rr.subVectors(t.b,Ro),or.subVectors(t.c,Ro),La.subVectors(rr,sr),Oa.subVectors(or,rr),cs.subVectors(sr,or);let i=[0,-La.z,La.y,0,-Oa.z,Oa.y,0,-cs.z,cs.y,La.z,0,-La.x,Oa.z,0,-Oa.x,cs.z,0,-cs.x,-La.y,La.x,0,-Oa.y,Oa.x,0,-cs.y,cs.x,0];return!ah(i,sr,rr,or,Ql)||(i=[1,0,0,0,1,0,0,0,1],!ah(i,sr,rr,or,Ql))?!1:(Jl.crossVectors(La,Oa),i=[Jl.x,Jl.y,Jl.z],ah(i,sr,rr,or,Ql))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Qi=[new k,new k,new k,new k,new k,new k,new k,new k],_i=new k,Kl=new Fo,sr=new k,rr=new k,or=new k,La=new k,Oa=new k,cs=new k,Ro=new k,Ql=new k,Jl=new k,us=new k;function ah(o,t,i,s,l){for(let c=0,f=o.length-3;c<=f;c+=3){us.fromArray(o,c);const d=l.x*Math.abs(us.x)+l.y*Math.abs(us.y)+l.z*Math.abs(us.z),p=t.dot(us),m=i.dot(us),_=s.dot(us);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>d)return!1}return!0}const LM=new Fo,Co=new k,sh=new k;class Oc{constructor(t=new k,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):LM.setFromPoints(t).getCenter(s);let l=0;for(let c=0,f=t.length;c<f;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Co.subVectors(t,this.center);const i=Co.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Co,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Co.copy(t.center).add(sh)),this.expandByPoint(Co.copy(t.center).sub(sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ji=new k,rh=new k,$l=new k,za=new k,oh=new k,tc=new k,lh=new k;class Q_{constructor(t=new k,i=new k(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ji.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,i),Ji.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){rh.copy(t).add(i).multiplyScalar(.5),$l.copy(i).sub(t).normalize(),za.copy(this.origin).sub(rh);const c=t.distanceTo(i)*.5,f=-this.direction.dot($l),d=za.dot(this.direction),p=-za.dot($l),m=za.lengthSq(),_=Math.abs(1-f*f);let x,g,y,E;if(_>0)if(x=f*p-d,g=f*d-p,E=c*_,x>=0)if(g>=-E)if(g<=E){const b=1/_;x*=b,g*=b,y=x*(x+f*g+2*d)+g*(f*x+g+2*p)+m}else g=c,x=Math.max(0,-(f*g+d)),y=-x*x+g*(g+2*p)+m;else g=-c,x=Math.max(0,-(f*g+d)),y=-x*x+g*(g+2*p)+m;else g<=-E?(x=Math.max(0,-(-f*c+d)),g=x>0?-c:Math.min(Math.max(-c,-p),c),y=-x*x+g*(g+2*p)+m):g<=E?(x=0,g=Math.min(Math.max(-c,-p),c),y=g*(g+2*p)+m):(x=Math.max(0,-(f*c+d)),g=x>0?c:Math.min(Math.max(-c,-p),c),y=-x*x+g*(g+2*p)+m);else g=f>0?-c:c,x=Math.max(0,-(f*g+d)),y=-x*x+g*(g+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,x),l&&l.copy(rh).addScaledVector($l,g),y}intersectSphere(t,i){Ji.subVectors(t.center,this.origin);const s=Ji.dot(this.direction),l=Ji.dot(Ji)-s*s,c=t.radius*t.radius;if(l>c)return null;const f=Math.sqrt(c-l),d=s-f,p=s+f;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,f,d,p;const m=1/this.direction.x,_=1/this.direction.y,x=1/this.direction.z,g=this.origin;return m>=0?(s=(t.min.x-g.x)*m,l=(t.max.x-g.x)*m):(s=(t.max.x-g.x)*m,l=(t.min.x-g.x)*m),_>=0?(c=(t.min.y-g.y)*_,f=(t.max.y-g.y)*_):(c=(t.max.y-g.y)*_,f=(t.min.y-g.y)*_),s>f||c>l||((c>s||isNaN(s))&&(s=c),(f<l||isNaN(l))&&(l=f),x>=0?(d=(t.min.z-g.z)*x,p=(t.max.z-g.z)*x):(d=(t.max.z-g.z)*x,p=(t.min.z-g.z)*x),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,i,s,l,c){oh.subVectors(i,t),tc.subVectors(s,t),lh.crossVectors(oh,tc);let f=this.direction.dot(lh),d;if(f>0){if(l)return null;d=1}else if(f<0)d=-1,f=-f;else return null;za.subVectors(this.origin,t);const p=d*this.direction.dot(tc.crossVectors(za,tc));if(p<0)return null;const m=d*this.direction.dot(oh.cross(za));if(m<0||p+m>f)return null;const _=-d*za.dot(lh);return _<0?null:this.at(_/f,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(t,i,s,l,c,f,d,p,m,_,x,g,y,E,b,S){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,f,d,p,m,_,x,g,y,E,b,S)}set(t,i,s,l,c,f,d,p,m,_,x,g,y,E,b,S){const v=this.elements;return v[0]=t,v[4]=i,v[8]=s,v[12]=l,v[1]=c,v[5]=f,v[9]=d,v[13]=p,v[2]=m,v[6]=_,v[10]=x,v[14]=g,v[3]=y,v[7]=E,v[11]=b,v[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/lr.setFromMatrixColumn(t,0).length(),c=1/lr.setFromMatrixColumn(t,1).length(),f=1/lr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*f,i[9]=s[9]*f,i[10]=s[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,f=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),_=Math.cos(c),x=Math.sin(c);if(t.order==="XYZ"){const g=f*_,y=f*x,E=d*_,b=d*x;i[0]=p*_,i[4]=-p*x,i[8]=m,i[1]=y+E*m,i[5]=g-b*m,i[9]=-d*p,i[2]=b-g*m,i[6]=E+y*m,i[10]=f*p}else if(t.order==="YXZ"){const g=p*_,y=p*x,E=m*_,b=m*x;i[0]=g+b*d,i[4]=E*d-y,i[8]=f*m,i[1]=f*x,i[5]=f*_,i[9]=-d,i[2]=y*d-E,i[6]=b+g*d,i[10]=f*p}else if(t.order==="ZXY"){const g=p*_,y=p*x,E=m*_,b=m*x;i[0]=g-b*d,i[4]=-f*x,i[8]=E+y*d,i[1]=y+E*d,i[5]=f*_,i[9]=b-g*d,i[2]=-f*m,i[6]=d,i[10]=f*p}else if(t.order==="ZYX"){const g=f*_,y=f*x,E=d*_,b=d*x;i[0]=p*_,i[4]=E*m-y,i[8]=g*m+b,i[1]=p*x,i[5]=b*m+g,i[9]=y*m-E,i[2]=-m,i[6]=d*p,i[10]=f*p}else if(t.order==="YZX"){const g=f*p,y=f*m,E=d*p,b=d*m;i[0]=p*_,i[4]=b-g*x,i[8]=E*x+y,i[1]=x,i[5]=f*_,i[9]=-d*_,i[2]=-m*_,i[6]=y*x+E,i[10]=g-b*x}else if(t.order==="XZY"){const g=f*p,y=f*m,E=d*p,b=d*m;i[0]=p*_,i[4]=-x,i[8]=m*_,i[1]=g*x+b,i[5]=f*_,i[9]=y*x-E,i[2]=E*x-y,i[6]=d*_,i[10]=b*x+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(OM,t,zM)}lookAt(t,i,s){const l=this.elements;return Zn.subVectors(t,i),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Pa.crossVectors(s,Zn),Pa.lengthSq()===0&&(Math.abs(s.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Pa.crossVectors(s,Zn)),Pa.normalize(),ec.crossVectors(Zn,Pa),l[0]=Pa.x,l[4]=ec.x,l[8]=Zn.x,l[1]=Pa.y,l[5]=ec.y,l[9]=Zn.y,l[2]=Pa.z,l[6]=ec.z,l[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,f=s[0],d=s[4],p=s[8],m=s[12],_=s[1],x=s[5],g=s[9],y=s[13],E=s[2],b=s[6],S=s[10],v=s[14],O=s[3],N=s[7],U=s[11],Q=s[15],F=l[0],z=l[4],G=l[8],D=l[12],C=l[1],I=l[5],$=l[9],nt=l[13],ut=l[2],ct=l[6],B=l[10],X=l[14],Z=l[3],xt=l[7],Et=l[11],P=l[15];return c[0]=f*F+d*C+p*ut+m*Z,c[4]=f*z+d*I+p*ct+m*xt,c[8]=f*G+d*$+p*B+m*Et,c[12]=f*D+d*nt+p*X+m*P,c[1]=_*F+x*C+g*ut+y*Z,c[5]=_*z+x*I+g*ct+y*xt,c[9]=_*G+x*$+g*B+y*Et,c[13]=_*D+x*nt+g*X+y*P,c[2]=E*F+b*C+S*ut+v*Z,c[6]=E*z+b*I+S*ct+v*xt,c[10]=E*G+b*$+S*B+v*Et,c[14]=E*D+b*nt+S*X+v*P,c[3]=O*F+N*C+U*ut+Q*Z,c[7]=O*z+N*I+U*ct+Q*xt,c[11]=O*G+N*$+U*B+Q*Et,c[15]=O*D+N*nt+U*X+Q*P,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],f=t[1],d=t[5],p=t[9],m=t[13],_=t[2],x=t[6],g=t[10],y=t[14],E=t[3],b=t[7],S=t[11],v=t[15];return E*(+c*p*x-l*m*x-c*d*g+s*m*g+l*d*y-s*p*y)+b*(+i*p*y-i*m*g+c*f*g-l*f*y+l*m*_-c*p*_)+S*(+i*m*x-i*d*y-c*f*x+s*f*y+c*d*_-s*m*_)+v*(-l*d*_-i*p*x+i*d*g+l*f*x-s*f*g+s*p*_)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],f=t[4],d=t[5],p=t[6],m=t[7],_=t[8],x=t[9],g=t[10],y=t[11],E=t[12],b=t[13],S=t[14],v=t[15],O=x*S*m-b*g*m+b*p*y-d*S*y-x*p*v+d*g*v,N=E*g*m-_*S*m-E*p*y+f*S*y+_*p*v-f*g*v,U=_*b*m-E*x*m+E*d*y-f*b*y-_*d*v+f*x*v,Q=E*x*p-_*b*p-E*d*g+f*b*g+_*d*S-f*x*S,F=i*O+s*N+l*U+c*Q;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/F;return t[0]=O*z,t[1]=(b*g*c-x*S*c-b*l*y+s*S*y+x*l*v-s*g*v)*z,t[2]=(d*S*c-b*p*c+b*l*m-s*S*m-d*l*v+s*p*v)*z,t[3]=(x*p*c-d*g*c-x*l*m+s*g*m+d*l*y-s*p*y)*z,t[4]=N*z,t[5]=(_*S*c-E*g*c+E*l*y-i*S*y-_*l*v+i*g*v)*z,t[6]=(E*p*c-f*S*c-E*l*m+i*S*m+f*l*v-i*p*v)*z,t[7]=(f*g*c-_*p*c+_*l*m-i*g*m-f*l*y+i*p*y)*z,t[8]=U*z,t[9]=(E*x*c-_*b*c-E*s*y+i*b*y+_*s*v-i*x*v)*z,t[10]=(f*b*c-E*d*c+E*s*m-i*b*m-f*s*v+i*d*v)*z,t[11]=(_*d*c-f*x*c-_*s*m+i*x*m+f*s*y-i*d*y)*z,t[12]=Q*z,t[13]=(_*b*l-E*x*l+E*s*g-i*b*g-_*s*S+i*x*S)*z,t[14]=(E*d*l-f*b*l-E*s*p+i*b*p+f*s*S-i*d*S)*z,t[15]=(f*x*l-_*d*l+_*s*p-i*x*p-f*s*g+i*d*g)*z,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,f=t.x,d=t.y,p=t.z,m=c*f,_=c*d;return this.set(m*f+s,m*d-l*p,m*p+l*d,0,m*d+l*p,_*d+s,_*p-l*f,0,m*p-l*d,_*p+l*f,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,f){return this.set(1,s,c,0,t,1,f,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,f=i._y,d=i._z,p=i._w,m=c+c,_=f+f,x=d+d,g=c*m,y=c*_,E=c*x,b=f*_,S=f*x,v=d*x,O=p*m,N=p*_,U=p*x,Q=s.x,F=s.y,z=s.z;return l[0]=(1-(b+v))*Q,l[1]=(y+U)*Q,l[2]=(E-N)*Q,l[3]=0,l[4]=(y-U)*F,l[5]=(1-(g+v))*F,l[6]=(S+O)*F,l[7]=0,l[8]=(E+N)*z,l[9]=(S-O)*z,l[10]=(1-(g+b))*z,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let c=lr.set(l[0],l[1],l[2]).length();const f=lr.set(l[4],l[5],l[6]).length(),d=lr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],vi.copy(this);const m=1/c,_=1/f,x=1/d;return vi.elements[0]*=m,vi.elements[1]*=m,vi.elements[2]*=m,vi.elements[4]*=_,vi.elements[5]*=_,vi.elements[6]*=_,vi.elements[8]*=x,vi.elements[9]*=x,vi.elements[10]*=x,i.setFromRotationMatrix(vi),s.x=c,s.y=f,s.z=d,this}makePerspective(t,i,s,l,c,f,d=sa){const p=this.elements,m=2*c/(i-t),_=2*c/(s-l),x=(i+t)/(i-t),g=(s+l)/(s-l);let y,E;if(d===sa)y=-(f+c)/(f-c),E=-2*f*c/(f-c);else if(d===Ac)y=-f/(f-c),E=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=_,p[9]=g,p[13]=0,p[2]=0,p[6]=0,p[10]=y,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,c,f,d=sa){const p=this.elements,m=1/(i-t),_=1/(s-l),x=1/(f-c),g=(i+t)*m,y=(s+l)*_;let E,b;if(d===sa)E=(f+c)*x,b=-2*x;else if(d===Ac)E=c*x,b=-1*x;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-g,p[1]=0,p[5]=2*_,p[9]=0,p[13]=-y,p[2]=0,p[6]=0,p[10]=b,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const lr=new k,vi=new We,OM=new k(0,0,0),zM=new k(1,1,1),Pa=new k,ec=new k,Zn=new k,Ig=new We,Hg=new Es;class Ui{constructor(t=0,i=0,s=0,l=Ui.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],f=l[4],d=l[8],p=l[1],m=l[5],_=l[9],x=l[2],g=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Fn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,y),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(g,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-x,c),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-x,y),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Fn(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(Fn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-x,c)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Fn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return Ig.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ig,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Hg.setFromEuler(this),this.setFromQuaternion(Hg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ui.DEFAULT_ORDER="XYZ";class J_{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let PM=0;const Gg=new k,cr=new Es,$i=new We,nc=new k,wo=new k,BM=new k,FM=new Es,Vg=new k(1,0,0),kg=new k(0,1,0),jg=new k(0,0,1),Xg={type:"added"},IM={type:"removed"},ur={type:"childadded",child:null},ch={type:"childremoved",child:null};class pn extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:PM++}),this.uuid=Bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const t=new k,i=new Ui,s=new Es,l=new k(1,1,1);function c(){s.setFromEuler(i,!1)}function f(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new We},normalMatrix:{value:new oe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new J_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return cr.setFromAxisAngle(t,i),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,i){return cr.setFromAxisAngle(t,i),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(Vg,t)}rotateY(t){return this.rotateOnAxis(kg,t)}rotateZ(t){return this.rotateOnAxis(jg,t)}translateOnAxis(t,i){return Gg.copy(t).applyQuaternion(this.quaternion),this.position.add(Gg.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Vg,t)}translateY(t){return this.translateOnAxis(kg,t)}translateZ(t){return this.translateOnAxis(jg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?nc.copy(t):nc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(wo,nc,this.up):$i.lookAt(nc,wo,this.up),this.quaternion.setFromRotationMatrix($i),l&&($i.extractRotation(l.matrixWorld),cr.setFromRotationMatrix($i),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xg),ur.child=t,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(IM),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xg),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const f=this.children[s].getObjectByProperty(t,i);if(f!==void 0)return f}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,BM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,FM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const x=p[m];c(t.shapes,x)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(t.materials,this.material[p]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(t.animations,p))}}if(i){const d=f(t.geometries),p=f(t.materials),m=f(t.textures),_=f(t.images),x=f(t.shapes),g=f(t.skeletons),y=f(t.animations),E=f(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),x.length>0&&(s.shapes=x),g.length>0&&(s.skeletons=g),y.length>0&&(s.animations=y),E.length>0&&(s.nodes=E)}return s.object=l,s;function f(d){const p=[];for(const m in d){const _=d[m];delete _.metadata,p.push(_)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}pn.DEFAULT_UP=new k(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xi=new k,ta=new k,uh=new k,ea=new k,fr=new k,hr=new k,Wg=new k,fh=new k,hh=new k,dh=new k,ph=new Ke,mh=new Ke,gh=new Ke;class yi{constructor(t=new k,i=new k,s=new k){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),xi.subVectors(t,i),l.cross(xi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){xi.subVectors(l,i),ta.subVectors(s,i),uh.subVectors(t,i);const f=xi.dot(xi),d=xi.dot(ta),p=xi.dot(uh),m=ta.dot(ta),_=ta.dot(uh),x=f*m-d*d;if(x===0)return c.set(0,0,0),null;const g=1/x,y=(m*p-d*_)*g,E=(f*_-d*p)*g;return c.set(1-y-E,E,y)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,ea)===null?!1:ea.x>=0&&ea.y>=0&&ea.x+ea.y<=1}static getInterpolation(t,i,s,l,c,f,d,p){return this.getBarycoord(t,i,s,l,ea)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,ea.x),p.addScaledVector(f,ea.y),p.addScaledVector(d,ea.z),p)}static getInterpolatedAttribute(t,i,s,l,c,f){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(t,i),mh.fromBufferAttribute(t,s),gh.fromBufferAttribute(t,l),f.setScalar(0),f.addScaledVector(ph,c.x),f.addScaledVector(mh,c.y),f.addScaledVector(gh,c.z),f}static isFrontFacing(t,i,s,l){return xi.subVectors(s,i),ta.subVectors(t,i),xi.cross(ta).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),ta.subVectors(this.a,this.b),xi.cross(ta).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return yi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return yi.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return yi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let f,d;fr.subVectors(l,s),hr.subVectors(c,s),fh.subVectors(t,s);const p=fr.dot(fh),m=hr.dot(fh);if(p<=0&&m<=0)return i.copy(s);hh.subVectors(t,l);const _=fr.dot(hh),x=hr.dot(hh);if(_>=0&&x<=_)return i.copy(l);const g=p*x-_*m;if(g<=0&&p>=0&&_<=0)return f=p/(p-_),i.copy(s).addScaledVector(fr,f);dh.subVectors(t,c);const y=fr.dot(dh),E=hr.dot(dh);if(E>=0&&y<=E)return i.copy(c);const b=y*m-p*E;if(b<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(s).addScaledVector(hr,d);const S=_*E-y*x;if(S<=0&&x-_>=0&&y-E>=0)return Wg.subVectors(c,l),d=(x-_)/(x-_+(y-E)),i.copy(l).addScaledVector(Wg,d);const v=1/(S+b+g);return f=b*v,d=g*v,i.copy(s).addScaledVector(fr,f).addScaledVector(hr,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ba={h:0,s:0,l:0},ic={h:0,s:0,l:0};function _h(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class ue{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,i),this}setRGB(t,i,s,l=Se.workingColorSpace){return this.r=t,this.g=i,this.b=s,Se.toWorkingColorSpace(this,l),this}setHSL(t,i,s,l=Se.workingColorSpace){if(t=EM(t,1),i=Fn(i,0,1),s=Fn(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,f=2*s-c;this.r=_h(f,c,t+1/3),this.g=_h(f,c,t),this.b=_h(f,c,t-1/3)}return Se.toWorkingColorSpace(this,l),this}setStyle(t,i=ci){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const f=l[1],d=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=ci){const s=$_[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ra(t.r),this.g=ra(t.g),this.b=ra(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ci){return Se.fromWorkingColorSpace(Rn.copy(this),t),Math.round(Fn(Rn.r*255,0,255))*65536+Math.round(Fn(Rn.g*255,0,255))*256+Math.round(Fn(Rn.b*255,0,255))}getHexString(t=ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Se.workingColorSpace){Se.fromWorkingColorSpace(Rn.copy(this),i);const s=Rn.r,l=Rn.g,c=Rn.b,f=Math.max(s,l,c),d=Math.min(s,l,c);let p,m;const _=(d+f)/2;if(d===f)p=0,m=0;else{const x=f-d;switch(m=_<=.5?x/(f+d):x/(2-f-d),f){case s:p=(l-c)/x+(l<c?6:0);break;case l:p=(c-s)/x+2;break;case c:p=(s-l)/x+4;break}p/=6}return t.h=p,t.s=m,t.l=_,t}getRGB(t,i=Se.workingColorSpace){return Se.fromWorkingColorSpace(Rn.copy(this),i),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=ci){Se.fromWorkingColorSpace(Rn.copy(this),t);const i=Rn.r,s=Rn.g,l=Rn.b;return t!==ci?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Ba),this.setHSL(Ba.h+t,Ba.s+i,Ba.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Ba),t.getHSL(ic);const s=th(Ba.h,ic.h,i),l=th(Ba.s,ic.s,i),c=th(Ba.l,ic.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new ue;ue.NAMES=$_;let HM=0;class Dr extends wr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:HM++}),this.uuid=Bo(),this.name="",this.blending=vr,this.side=ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Oh,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(s.blending=this.blending),this.side!==ka&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Lh&&(s.blendSrc=this.blendSrc),this.blendDst!==Oh&&(s.blendDst=this.blendDst),this.blendEquation!==_s&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wg&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(s.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const f=[];for(const d in c){const p=c[d];delete p.metadata,f.push(p)}return f}if(i){const c=l(t.textures),f=l(t.images);c.length>0&&(s.textures=c),f.length>0&&(s.images=f)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Cd extends Dr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=O_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const an=new k,ac=new Ae;class Di{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=Dg,this.updateRanges=[],this.gpuType=aa,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)ac.fromBufferAttribute(this,i),ac.applyMatrix3(t),this.setXY(i,ac.x,ac.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyMatrix3(t),this.setXYZ(i,an.x,an.y,an.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyMatrix4(t),this.setXYZ(i,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyNormalMatrix(t),this.setXYZ(i,an.x,an.y,an.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.transformDirection(t),this.setXYZ(i,an.x,an.y,an.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Ao(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Bn(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Ao(i,this.array)),i}setX(t,i){return this.normalized&&(i=Bn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Ao(i,this.array)),i}setY(t,i){return this.normalized&&(i=Bn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Ao(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Bn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Ao(i,this.array)),i}setW(t,i){return this.normalized&&(i=Bn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array),l=Bn(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array),l=Bn(l,this.array),c=Bn(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dg&&(t.usage=this.usage),t}}class tv extends Di{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class ev extends Di{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class sn extends Di{constructor(t,i,s){super(new Float32Array(t),i,s)}}let GM=0;const li=new We,vh=new pn,dr=new k,Kn=new Fo,Do=new Fo,dn=new k;class Qn extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:GM++}),this.uuid=Bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Y_(t)?ev:tv)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new oe().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,i,s){return li.makeTranslation(t,i,s),this.applyMatrix4(li),this}scale(t,i,s){return li.makeScale(t,i,s),this.applyMatrix4(li),this}lookAt(t){return vh.lookAt(t),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const f=t[l];s.push(f.x,f.y,f.z||0)}this.setAttribute("position",new sn(s,3))}else{for(let s=0,l=i.count;s<l;s++){const c=t[s];i.setXYZ(s,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Kn.setFromBufferAttribute(c),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oc);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const s=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),i)for(let c=0,f=i.length;c<f;c++){const d=i[c];Do.setFromBufferAttribute(d),this.morphTargetsRelative?(dn.addVectors(Kn.min,Do.min),Kn.expandByPoint(dn),dn.addVectors(Kn.max,Do.max),Kn.expandByPoint(dn)):(Kn.expandByPoint(Do.min),Kn.expandByPoint(Do.max))}Kn.getCenter(s);let l=0;for(let c=0,f=t.count;c<f;c++)dn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(dn));if(i)for(let c=0,f=i.length;c<f;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)dn.fromBufferAttribute(d,m),p&&(dr.fromBufferAttribute(t,m),dn.add(dr)),l=Math.max(l,s.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Di(new Float32Array(4*s.count),4));const f=this.getAttribute("tangent"),d=[],p=[];for(let G=0;G<s.count;G++)d[G]=new k,p[G]=new k;const m=new k,_=new k,x=new k,g=new Ae,y=new Ae,E=new Ae,b=new k,S=new k;function v(G,D,C){m.fromBufferAttribute(s,G),_.fromBufferAttribute(s,D),x.fromBufferAttribute(s,C),g.fromBufferAttribute(c,G),y.fromBufferAttribute(c,D),E.fromBufferAttribute(c,C),_.sub(m),x.sub(m),y.sub(g),E.sub(g);const I=1/(y.x*E.y-E.x*y.y);isFinite(I)&&(b.copy(_).multiplyScalar(E.y).addScaledVector(x,-y.y).multiplyScalar(I),S.copy(x).multiplyScalar(y.x).addScaledVector(_,-E.x).multiplyScalar(I),d[G].add(b),d[D].add(b),d[C].add(b),p[G].add(S),p[D].add(S),p[C].add(S))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let G=0,D=O.length;G<D;++G){const C=O[G],I=C.start,$=C.count;for(let nt=I,ut=I+$;nt<ut;nt+=3)v(t.getX(nt+0),t.getX(nt+1),t.getX(nt+2))}const N=new k,U=new k,Q=new k,F=new k;function z(G){Q.fromBufferAttribute(l,G),F.copy(Q);const D=d[G];N.copy(D),N.sub(Q.multiplyScalar(Q.dot(D))).normalize(),U.crossVectors(F,D);const I=U.dot(p[G])<0?-1:1;f.setXYZW(G,N.x,N.y,N.z,I)}for(let G=0,D=O.length;G<D;++G){const C=O[G],I=C.start,$=C.count;for(let nt=I,ut=I+$;nt<ut;nt+=3)z(t.getX(nt+0)),z(t.getX(nt+1)),z(t.getX(nt+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Di(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let g=0,y=s.count;g<y;g++)s.setXYZ(g,0,0,0);const l=new k,c=new k,f=new k,d=new k,p=new k,m=new k,_=new k,x=new k;if(t)for(let g=0,y=t.count;g<y;g+=3){const E=t.getX(g+0),b=t.getX(g+1),S=t.getX(g+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,b),f.fromBufferAttribute(i,S),_.subVectors(f,c),x.subVectors(l,c),_.cross(x),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,b),m.fromBufferAttribute(s,S),d.add(_),p.add(_),m.add(_),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(b,p.x,p.y,p.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let g=0,y=i.count;g<y;g+=3)l.fromBufferAttribute(i,g+0),c.fromBufferAttribute(i,g+1),f.fromBufferAttribute(i,g+2),_.subVectors(f,c),x.subVectors(l,c),_.cross(x),s.setXYZ(g+0,_.x,_.y,_.z),s.setXYZ(g+1,_.x,_.y,_.z),s.setXYZ(g+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)dn.fromBufferAttribute(t,i),dn.normalize(),t.setXYZ(i,dn.x,dn.y,dn.z)}toNonIndexed(){function t(d,p){const m=d.array,_=d.itemSize,x=d.normalized,g=new m.constructor(p.length*_);let y=0,E=0;for(let b=0,S=p.length;b<S;b++){d.isInterleavedBufferAttribute?y=p[b]*d.data.stride+d.offset:y=p[b]*_;for(let v=0;v<_;v++)g[E++]=m[y++]}return new Di(g,_,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Qn,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,s);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let _=0,x=m.length;_<x;_++){const g=m[_],y=t(g,s);p.push(y)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let d=0,p=f.length;d<p;d++){const m=f[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let x=0,g=m.length;x<g;x++){const y=m[x];_.push(y.toJSON(t.data))}_.length>0&&(l[p]=_,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(i));const l=t.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const c=t.morphAttributes;for(const m in c){const _=[],x=c[m];for(let g=0,y=x.length;g<y;g++)_.push(x[g].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let m=0,_=f.length;m<_;m++){const x=f[m];this.addGroup(x.start,x.count,x.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qg=new We,fs=new Q_,sc=new Oc,Yg=new k,rc=new k,oc=new k,lc=new k,xh=new k,cc=new k,Zg=new k,uc=new k;class In extends pn{constructor(t=new Qn,i=new Cd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,f=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){cc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const _=d[p],x=c[p];_!==0&&(xh.fromBufferAttribute(x,t),f?cc.addScaledVector(xh,_):cc.addScaledVector(xh.sub(i),_))}i.add(cc)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),sc.copy(s.boundingSphere),sc.applyMatrix4(c),fs.copy(t.ray).recast(t.near),!(sc.containsPoint(fs.origin)===!1&&(fs.intersectSphere(sc,Yg)===null||fs.origin.distanceToSquared(Yg)>(t.far-t.near)**2))&&(qg.copy(c).invert(),fs.copy(t.ray).applyMatrix4(qg),!(s.boundingBox!==null&&fs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,fs)))}_computeIntersections(t,i,s){let l;const c=this.geometry,f=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,_=c.attributes.uv1,x=c.attributes.normal,g=c.groups,y=c.drawRange;if(d!==null)if(Array.isArray(f))for(let E=0,b=g.length;E<b;E++){const S=g[E],v=f[S.materialIndex],O=Math.max(S.start,y.start),N=Math.min(d.count,Math.min(S.start+S.count,y.start+y.count));for(let U=O,Q=N;U<Q;U+=3){const F=d.getX(U),z=d.getX(U+1),G=d.getX(U+2);l=fc(this,v,t,s,m,_,x,F,z,G),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),b=Math.min(d.count,y.start+y.count);for(let S=E,v=b;S<v;S+=3){const O=d.getX(S),N=d.getX(S+1),U=d.getX(S+2);l=fc(this,f,t,s,m,_,x,O,N,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(f))for(let E=0,b=g.length;E<b;E++){const S=g[E],v=f[S.materialIndex],O=Math.max(S.start,y.start),N=Math.min(p.count,Math.min(S.start+S.count,y.start+y.count));for(let U=O,Q=N;U<Q;U+=3){const F=U,z=U+1,G=U+2;l=fc(this,v,t,s,m,_,x,F,z,G),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),b=Math.min(p.count,y.start+y.count);for(let S=E,v=b;S<v;S+=3){const O=S,N=S+1,U=S+2;l=fc(this,f,t,s,m,_,x,O,N,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function VM(o,t,i,s,l,c,f,d){let p;if(t.side===Hn?p=s.intersectTriangle(f,c,l,!0,d):p=s.intersectTriangle(l,c,f,t.side===ka,d),p===null)return null;uc.copy(d),uc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(uc);return m<i.near||m>i.far?null:{distance:m,point:uc.clone(),object:o}}function fc(o,t,i,s,l,c,f,d,p,m){o.getVertexPosition(d,rc),o.getVertexPosition(p,oc),o.getVertexPosition(m,lc);const _=VM(o,t,i,s,rc,oc,lc,Zg);if(_){const x=new k;yi.getBarycoord(Zg,rc,oc,lc,x),l&&(_.uv=yi.getInterpolatedAttribute(l,d,p,m,x,new Ae)),c&&(_.uv1=yi.getInterpolatedAttribute(c,d,p,m,x,new Ae)),f&&(_.normal=yi.getInterpolatedAttribute(f,d,p,m,x,new k),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const g={a:d,b:p,c:m,normal:new k,materialIndex:0};yi.getNormal(rc,oc,lc,g.normal),_.face=g,_.barycoord=x}return _}class Va extends Qn{constructor(t=1,i=1,s=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:f};const d=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const p=[],m=[],_=[],x=[];let g=0,y=0;E("z","y","x",-1,-1,s,i,t,f,c,0),E("z","y","x",1,-1,s,i,-t,f,c,1),E("x","z","y",1,1,t,s,i,l,f,2),E("x","z","y",1,-1,t,s,-i,l,f,3),E("x","y","z",1,-1,t,i,s,l,c,4),E("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new sn(m,3)),this.setAttribute("normal",new sn(_,3)),this.setAttribute("uv",new sn(x,2));function E(b,S,v,O,N,U,Q,F,z,G,D){const C=U/z,I=Q/G,$=U/2,nt=Q/2,ut=F/2,ct=z+1,B=G+1;let X=0,Z=0;const xt=new k;for(let Et=0;Et<B;Et++){const P=Et*I-nt;for(let it=0;it<ct;it++){const Mt=it*C-$;xt[b]=Mt*O,xt[S]=P*N,xt[v]=ut,m.push(xt.x,xt.y,xt.z),xt[b]=0,xt[S]=0,xt[v]=F>0?1:-1,_.push(xt.x,xt.y,xt.z),x.push(it/z),x.push(1-Et/G),X+=1}}for(let Et=0;Et<G;Et++)for(let P=0;P<z;P++){const it=g+P+ct*Et,Mt=g+P+ct*(Et+1),J=g+(P+1)+ct*(Et+1),ht=g+(P+1)+ct*Et;p.push(it,Mt,ht),p.push(Mt,J,ht),Z+=6}d.addGroup(y,Z,D),y+=Z,g+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rr(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function wn(o){const t={};for(let i=0;i<o.length;i++){const s=Rr(o[i]);for(const l in s)t[l]=s[l]}return t}function kM(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function nv(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}const jM={clone:Rr,merge:wn};var XM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,WM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ja extends Dr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=XM,this.fragmentShader=WM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=kM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class iv extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=sa}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fa=new k,Kg=new Ae,Qg=new Ae;class ui extends iv{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=vd*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($f*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vd*2*Math.atan(Math.tan($f*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Fa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fa.x,Fa.y).multiplyScalar(-t/Fa.z),Fa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Fa.x,Fa.y).multiplyScalar(-t/Fa.z)}getViewSize(t,i){return this.getViewBounds(t,Kg,Qg),i.subVectors(Qg,Kg)}setViewOffset(t,i,s,l,c,f){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan($f*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;c+=f.offsetX*l/p,i-=f.offsetY*s/m,l*=f.width/p,s*=f.height/m}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const pr=-90,mr=1;class qM extends pn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ui(pr,mr,t,i);l.layers=this.layers,this.add(l);const c=new ui(pr,mr,t,i);c.layers=this.layers,this.add(c);const f=new ui(pr,mr,t,i);f.layers=this.layers,this.add(f);const d=new ui(pr,mr,t,i);d.layers=this.layers,this.add(d);const p=new ui(pr,mr,t,i);p.layers=this.layers,this.add(p);const m=new ui(pr,mr,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,f,d,p]=i;for(const m of i)this.remove(m);if(t===sa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Ac)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,f,d,p,m,_]=this.children,x=t.getRenderTarget(),g=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const b=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,c),t.setRenderTarget(s,1,l),t.render(i,f),t.setRenderTarget(s,2,l),t.render(i,d),t.setRenderTarget(s,3,l),t.render(i,p),t.setRenderTarget(s,4,l),t.render(i,m),s.texture.generateMipmaps=b,t.setRenderTarget(s,5,l),t.render(i,_),t.setRenderTarget(x,g,y),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class av extends Gn{constructor(t,i,s,l,c,f,d,p,m,_){t=t!==void 0?t:[],i=i!==void 0?i:Er,super(t,i,s,l,c,f,d,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class YM extends Ss{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new av(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:wi}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Va(5,5,5),c=new ja({name:"CubemapFromEquirect",uniforms:Rr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Hn,blending:Ha});c.uniforms.tEquirect.value=i;const f=new In(l,c),d=i.minFilter;return i.minFilter===ys&&(i.minFilter=wi),new qM(1,10,this).update(t,f),i.minFilter=d,f.geometry.dispose(),f.material.dispose(),this}clear(t,i,s,l){const c=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(i,s,l);t.setRenderTarget(c)}}const yh=new k,ZM=new k,KM=new oe;class ms{constructor(t=new k(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=yh.subVectors(s,i).cross(ZM.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(yh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||KM.getNormalMatrix(t),l=this.coplanarPoint(yh).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hs=new Oc,hc=new k;class wd{constructor(t=new ms,i=new ms,s=new ms,l=new ms,c=new ms,f=new ms){this.planes=[t,i,s,l,c,f]}set(t,i,s,l,c,f){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(f),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=sa){const s=this.planes,l=t.elements,c=l[0],f=l[1],d=l[2],p=l[3],m=l[4],_=l[5],x=l[6],g=l[7],y=l[8],E=l[9],b=l[10],S=l[11],v=l[12],O=l[13],N=l[14],U=l[15];if(s[0].setComponents(p-c,g-m,S-y,U-v).normalize(),s[1].setComponents(p+c,g+m,S+y,U+v).normalize(),s[2].setComponents(p+f,g+_,S+E,U+O).normalize(),s[3].setComponents(p-f,g-_,S-E,U-O).normalize(),s[4].setComponents(p-d,g-x,S-b,U-N).normalize(),i===sa)s[5].setComponents(p+d,g+x,S+b,U+N).normalize();else if(i===Ac)s[5].setComponents(d,x,b,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),hs.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(hc.x=l.normal.x>0?t.max.x:t.min.x,hc.y=l.normal.y>0?t.max.y:t.min.y,hc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(hc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function sv(){let o=null,t=!1,i=null,s=null;function l(c,f){i(c,f),s=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function QM(o){const t=new WeakMap;function i(d,p){const m=d.array,_=d.usage,x=m.byteLength,g=o.createBuffer();o.bindBuffer(p,g),o.bufferData(p,m,_),d.onUploadCallback();let y;if(m instanceof Float32Array)y=o.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=o.SHORT;else if(m instanceof Uint32Array)y=o.UNSIGNED_INT;else if(m instanceof Int32Array)y=o.INT;else if(m instanceof Int8Array)y=o.BYTE;else if(m instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:g,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:x}}function s(d,p,m){const _=p.array,x=p.updateRanges;if(o.bindBuffer(m,d),x.length===0)o.bufferSubData(m,0,_);else{x.sort((y,E)=>y.start-E.start);let g=0;for(let y=1;y<x.length;y++){const E=x[g],b=x[y];b.start<=E.start+E.count+1?E.count=Math.max(E.count,b.start+b.count-E.start):(++g,x[g]=b)}x.length=g+1;for(let y=0,E=x.length;y<E;y++){const b=x[y];o.bufferSubData(m,b.start*_.BYTES_PER_ELEMENT,_,b.start,b.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(o.deleteBuffer(p.buffer),t.delete(d))}function f(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=t.get(d);(!_||_.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:f}}class Io extends Qn{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,f=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,_=p+1,x=t/d,g=i/p,y=[],E=[],b=[],S=[];for(let v=0;v<_;v++){const O=v*g-f;for(let N=0;N<m;N++){const U=N*x-c;E.push(U,-O,0),b.push(0,0,1),S.push(N/d),S.push(1-v/p)}}for(let v=0;v<p;v++)for(let O=0;O<d;O++){const N=O+m*v,U=O+m*(v+1),Q=O+1+m*(v+1),F=O+1+m*v;y.push(N,U,F),y.push(U,Q,F)}this.setIndex(y),this.setAttribute("position",new sn(E,3)),this.setAttribute("normal",new sn(b,3)),this.setAttribute("uv",new sn(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Io(t.width,t.height,t.widthSegments,t.heightSegments)}}var JM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$M=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rS=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,oS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,dS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_S=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yS=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,MS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,SS=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ES=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,bS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,TS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,AS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,RS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,CS="gl_FragColor = linearToOutputTexel( gl_FragColor );",wS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,DS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,US=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,NS=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,LS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,OS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,BS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,FS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,IS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,HS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,GS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,VS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,jS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,XS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,WS=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,YS=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ZS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,KS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,QS=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,JS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$S=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,o1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,p1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,g1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,M1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,R1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,O1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,P1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,B1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,I1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,G1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,X1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,W1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,K1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Q1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,aE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,rE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,oE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,uE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_E=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ME=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,SE=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EE=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,TE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,AE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,RE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,wE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,DE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:JM,alphahash_pars_fragment:$M,alphamap_fragment:tS,alphamap_pars_fragment:eS,alphatest_fragment:nS,alphatest_pars_fragment:iS,aomap_fragment:aS,aomap_pars_fragment:sS,batching_pars_vertex:rS,batching_vertex:oS,begin_vertex:lS,beginnormal_vertex:cS,bsdfs:uS,iridescence_fragment:fS,bumpmap_pars_fragment:hS,clipping_planes_fragment:dS,clipping_planes_pars_fragment:pS,clipping_planes_pars_vertex:mS,clipping_planes_vertex:gS,color_fragment:_S,color_pars_fragment:vS,color_pars_vertex:xS,color_vertex:yS,common:MS,cube_uv_reflection_fragment:SS,defaultnormal_vertex:ES,displacementmap_pars_vertex:bS,displacementmap_vertex:TS,emissivemap_fragment:AS,emissivemap_pars_fragment:RS,colorspace_fragment:CS,colorspace_pars_fragment:wS,envmap_fragment:DS,envmap_common_pars_fragment:US,envmap_pars_fragment:NS,envmap_pars_vertex:LS,envmap_physical_pars_fragment:jS,envmap_vertex:OS,fog_vertex:zS,fog_pars_vertex:PS,fog_fragment:BS,fog_pars_fragment:FS,gradientmap_pars_fragment:IS,lightmap_pars_fragment:HS,lights_lambert_fragment:GS,lights_lambert_pars_fragment:VS,lights_pars_begin:kS,lights_toon_fragment:XS,lights_toon_pars_fragment:WS,lights_phong_fragment:qS,lights_phong_pars_fragment:YS,lights_physical_fragment:ZS,lights_physical_pars_fragment:KS,lights_fragment_begin:QS,lights_fragment_maps:JS,lights_fragment_end:$S,logdepthbuf_fragment:t1,logdepthbuf_pars_fragment:e1,logdepthbuf_pars_vertex:n1,logdepthbuf_vertex:i1,map_fragment:a1,map_pars_fragment:s1,map_particle_fragment:r1,map_particle_pars_fragment:o1,metalnessmap_fragment:l1,metalnessmap_pars_fragment:c1,morphinstance_vertex:u1,morphcolor_vertex:f1,morphnormal_vertex:h1,morphtarget_pars_vertex:d1,morphtarget_vertex:p1,normal_fragment_begin:m1,normal_fragment_maps:g1,normal_pars_fragment:_1,normal_pars_vertex:v1,normal_vertex:x1,normalmap_pars_fragment:y1,clearcoat_normal_fragment_begin:M1,clearcoat_normal_fragment_maps:S1,clearcoat_pars_fragment:E1,iridescence_pars_fragment:b1,opaque_fragment:T1,packing:A1,premultiplied_alpha_fragment:R1,project_vertex:C1,dithering_fragment:w1,dithering_pars_fragment:D1,roughnessmap_fragment:U1,roughnessmap_pars_fragment:N1,shadowmap_pars_fragment:L1,shadowmap_pars_vertex:O1,shadowmap_vertex:z1,shadowmask_pars_fragment:P1,skinbase_vertex:B1,skinning_pars_vertex:F1,skinning_vertex:I1,skinnormal_vertex:H1,specularmap_fragment:G1,specularmap_pars_fragment:V1,tonemapping_fragment:k1,tonemapping_pars_fragment:j1,transmission_fragment:X1,transmission_pars_fragment:W1,uv_pars_fragment:q1,uv_pars_vertex:Y1,uv_vertex:Z1,worldpos_vertex:K1,background_vert:Q1,background_frag:J1,backgroundCube_vert:$1,backgroundCube_frag:tE,cube_vert:eE,cube_frag:nE,depth_vert:iE,depth_frag:aE,distanceRGBA_vert:sE,distanceRGBA_frag:rE,equirect_vert:oE,equirect_frag:lE,linedashed_vert:cE,linedashed_frag:uE,meshbasic_vert:fE,meshbasic_frag:hE,meshlambert_vert:dE,meshlambert_frag:pE,meshmatcap_vert:mE,meshmatcap_frag:gE,meshnormal_vert:_E,meshnormal_frag:vE,meshphong_vert:xE,meshphong_frag:yE,meshphysical_vert:ME,meshphysical_frag:SE,meshtoon_vert:EE,meshtoon_frag:bE,points_vert:TE,points_frag:AE,shadow_vert:RE,shadow_frag:CE,sprite_vert:wE,sprite_frag:DE},Lt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Ci={basic:{uniforms:wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:wn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:wn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:wn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:wn([Lt.points,Lt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:wn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:wn([Lt.common,Lt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:wn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:wn([Lt.sprite,Lt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:wn([Lt.common,Lt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:wn([Lt.lights,Lt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ci.physical={uniforms:wn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const dc={r:0,b:0,g:0},ds=new Ui,UE=new We;function NE(o,t,i,s,l,c,f){const d=new ue(0);let p=c===!0?0:1,m,_,x=null,g=0,y=null;function E(O){let N=O.isScene===!0?O.background:null;return N&&N.isTexture&&(N=(O.backgroundBlurriness>0?i:t).get(N)),N}function b(O){let N=!1;const U=E(O);U===null?v(d,p):U&&U.isColor&&(v(U,1),N=!0);const Q=o.xr.getEnvironmentBlendMode();Q==="additive"?s.buffers.color.setClear(0,0,0,1,f):Q==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,f),(o.autoClear||N)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(O,N){const U=E(N);U&&(U.isCubeTexture||U.mapping===Nc)?(_===void 0&&(_=new In(new Va(1,1,1),new ja({name:"BackgroundCubeMaterial",uniforms:Rr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(Q,F,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),ds.copy(N.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),_.material.uniforms.envMap.value=U,_.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(UE.makeRotationFromEuler(ds)),_.material.toneMapped=Se.getTransfer(U.colorSpace)!==Ie,(x!==U||g!==U.version||y!==o.toneMapping)&&(_.material.needsUpdate=!0,x=U,g=U.version,y=o.toneMapping),_.layers.enableAll(),O.unshift(_,_.geometry,_.material,0,0,null)):U&&U.isTexture&&(m===void 0&&(m=new In(new Io(2,2),new ja({name:"BackgroundMaterial",uniforms:Rr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ka,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=U,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.toneMapped=Se.getTransfer(U.colorSpace)!==Ie,U.matrixAutoUpdate===!0&&U.updateMatrix(),m.material.uniforms.uvTransform.value.copy(U.matrix),(x!==U||g!==U.version||y!==o.toneMapping)&&(m.material.needsUpdate=!0,x=U,g=U.version,y=o.toneMapping),m.layers.enableAll(),O.unshift(m,m.geometry,m.material,0,0,null))}function v(O,N){O.getRGB(dc,nv(o)),s.buffers.color.setClear(dc.r,dc.g,dc.b,N,f)}return{getClearColor:function(){return d},setClearColor:function(O,N=1){d.set(O),p=N,v(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(O){p=O,v(d,p)},render:b,addToRenderList:S}}function LE(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=g(null);let c=l,f=!1;function d(C,I,$,nt,ut){let ct=!1;const B=x(nt,$,I);c!==B&&(c=B,m(c.object)),ct=y(C,nt,$,ut),ct&&E(C,nt,$,ut),ut!==null&&t.update(ut,o.ELEMENT_ARRAY_BUFFER),(ct||f)&&(f=!1,U(C,I,$,nt),ut!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(ut).buffer))}function p(){return o.createVertexArray()}function m(C){return o.bindVertexArray(C)}function _(C){return o.deleteVertexArray(C)}function x(C,I,$){const nt=$.wireframe===!0;let ut=s[C.id];ut===void 0&&(ut={},s[C.id]=ut);let ct=ut[I.id];ct===void 0&&(ct={},ut[I.id]=ct);let B=ct[nt];return B===void 0&&(B=g(p()),ct[nt]=B),B}function g(C){const I=[],$=[],nt=[];for(let ut=0;ut<i;ut++)I[ut]=0,$[ut]=0,nt[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:$,attributeDivisors:nt,object:C,attributes:{},index:null}}function y(C,I,$,nt){const ut=c.attributes,ct=I.attributes;let B=0;const X=$.getAttributes();for(const Z in X)if(X[Z].location>=0){const Et=ut[Z];let P=ct[Z];if(P===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(P=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(P=C.instanceColor)),Et===void 0||Et.attribute!==P||P&&Et.data!==P.data)return!0;B++}return c.attributesNum!==B||c.index!==nt}function E(C,I,$,nt){const ut={},ct=I.attributes;let B=0;const X=$.getAttributes();for(const Z in X)if(X[Z].location>=0){let Et=ct[Z];Et===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(Et=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(Et=C.instanceColor));const P={};P.attribute=Et,Et&&Et.data&&(P.data=Et.data),ut[Z]=P,B++}c.attributes=ut,c.attributesNum=B,c.index=nt}function b(){const C=c.newAttributes;for(let I=0,$=C.length;I<$;I++)C[I]=0}function S(C){v(C,0)}function v(C,I){const $=c.newAttributes,nt=c.enabledAttributes,ut=c.attributeDivisors;$[C]=1,nt[C]===0&&(o.enableVertexAttribArray(C),nt[C]=1),ut[C]!==I&&(o.vertexAttribDivisor(C,I),ut[C]=I)}function O(){const C=c.newAttributes,I=c.enabledAttributes;for(let $=0,nt=I.length;$<nt;$++)I[$]!==C[$]&&(o.disableVertexAttribArray($),I[$]=0)}function N(C,I,$,nt,ut,ct,B){B===!0?o.vertexAttribIPointer(C,I,$,ut,ct):o.vertexAttribPointer(C,I,$,nt,ut,ct)}function U(C,I,$,nt){b();const ut=nt.attributes,ct=$.getAttributes(),B=I.defaultAttributeValues;for(const X in ct){const Z=ct[X];if(Z.location>=0){let xt=ut[X];if(xt===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(xt=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(xt=C.instanceColor)),xt!==void 0){const Et=xt.normalized,P=xt.itemSize,it=t.get(xt);if(it===void 0)continue;const Mt=it.buffer,J=it.type,ht=it.bytesPerElement,bt=J===o.INT||J===o.UNSIGNED_INT||xt.gpuType===Sd;if(xt.isInterleavedBufferAttribute){const yt=xt.data,Ht=yt.stride,It=xt.offset;if(yt.isInstancedInterleavedBuffer){for(let ne=0;ne<Z.locationSize;ne++)v(Z.location+ne,yt.meshPerAttribute);C.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let ne=0;ne<Z.locationSize;ne++)S(Z.location+ne);o.bindBuffer(o.ARRAY_BUFFER,Mt);for(let ne=0;ne<Z.locationSize;ne++)N(Z.location+ne,P/Z.locationSize,J,Et,Ht*ht,(It+P/Z.locationSize*ne)*ht,bt)}else{if(xt.isInstancedBufferAttribute){for(let yt=0;yt<Z.locationSize;yt++)v(Z.location+yt,xt.meshPerAttribute);C.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let yt=0;yt<Z.locationSize;yt++)S(Z.location+yt);o.bindBuffer(o.ARRAY_BUFFER,Mt);for(let yt=0;yt<Z.locationSize;yt++)N(Z.location+yt,P/Z.locationSize,J,Et,P*ht,P/Z.locationSize*yt*ht,bt)}}else if(B!==void 0){const Et=B[X];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(Z.location,Et);break;case 3:o.vertexAttrib3fv(Z.location,Et);break;case 4:o.vertexAttrib4fv(Z.location,Et);break;default:o.vertexAttrib1fv(Z.location,Et)}}}}O()}function Q(){G();for(const C in s){const I=s[C];for(const $ in I){const nt=I[$];for(const ut in nt)_(nt[ut].object),delete nt[ut];delete I[$]}delete s[C]}}function F(C){if(s[C.id]===void 0)return;const I=s[C.id];for(const $ in I){const nt=I[$];for(const ut in nt)_(nt[ut].object),delete nt[ut];delete I[$]}delete s[C.id]}function z(C){for(const I in s){const $=s[I];if($[C.id]===void 0)continue;const nt=$[C.id];for(const ut in nt)_(nt[ut].object),delete nt[ut];delete $[C.id]}}function G(){D(),f=!0,c!==l&&(c=l,m(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:G,resetDefaultState:D,dispose:Q,releaseStatesOfGeometry:F,releaseStatesOfProgram:z,initAttributes:b,enableAttribute:S,disableUnusedAttributes:O}}function OE(o,t,i){let s;function l(m){s=m}function c(m,_){o.drawArrays(s,m,_),i.update(_,s,1)}function f(m,_,x){x!==0&&(o.drawArraysInstanced(s,m,_,x),i.update(_,s,x))}function d(m,_,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,_,0,x);let y=0;for(let E=0;E<x;E++)y+=_[E];i.update(y,s,1)}function p(m,_,x,g){if(x===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let E=0;E<m.length;E++)f(m[E],_[E],g[E]);else{y.multiDrawArraysInstancedWEBGL(s,m,0,_,0,g,0,x);let E=0;for(let b=0;b<x;b++)E+=_[b]*g[b];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function zE(o,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(z){return!(z!==Mi&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const G=z===Po&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==oa&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==aa&&!G)}function p(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const x=i.logarithmicDepthBuffer===!0,g=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),Q=E>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:x,reverseDepthBuffer:g,maxTextures:y,maxVertexTextures:E,maxTextureSize:b,maxCubemapSize:S,maxAttributes:v,maxVertexUniforms:O,maxVaryings:N,maxFragmentUniforms:U,vertexTextures:Q,maxSamples:F}}function PE(o){const t=this;let i=null,s=0,l=!1,c=!1;const f=new ms,d=new oe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(x,g){const y=x.length!==0||g||s!==0||l;return l=g,s=x.length,y},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(x,g){i=_(x,g,0)},this.setState=function(x,g,y){const E=x.clippingPlanes,b=x.clipIntersection,S=x.clipShadows,v=o.get(x);if(!l||E===null||E.length===0||c&&!S)c?_(null):m();else{const O=c?0:s,N=O*4;let U=v.clippingState||null;p.value=U,U=_(E,g,N,y);for(let Q=0;Q!==N;++Q)U[Q]=i[Q];v.clippingState=U,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=O}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function _(x,g,y,E){const b=x!==null?x.length:0;let S=null;if(b!==0){if(S=p.value,E!==!0||S===null){const v=y+b*4,O=g.matrixWorldInverse;d.getNormalMatrix(O),(S===null||S.length<v)&&(S=new Float32Array(v));for(let N=0,U=y;N!==b;++N,U+=4)f.copy(x[N]).applyMatrix4(O,d),f.normal.toArray(S,U),S[U+3]=f.constant}p.value=S,p.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,S}}function BE(o){let t=new WeakMap;function i(f,d){return d===Vh?f.mapping=Er:d===kh&&(f.mapping=br),f}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===Vh||d===kh)if(t.has(f)){const p=t.get(f).texture;return i(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new YM(p.height);return m.fromEquirectangularTexture(o,f),t.set(f,m),f.addEventListener("dispose",l),i(m.texture,f.mapping)}else return null}}return f}function l(f){const d=f.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(){t=new WeakMap}return{get:s,dispose:c}}class rv extends iv{constructor(t=-1,i=1,s=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,f=s+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,f=c+m*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,f,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const _r=4,Jg=[.125,.215,.35,.446,.526,.582],vs=20,Mh=new rv,$g=new ue;let Sh=null,Eh=0,bh=0,Th=!1;const gs=(1+Math.sqrt(5))/2,gr=1/gs,t_=[new k(-gs,gr,0),new k(gs,gr,0),new k(-gr,0,gs),new k(gr,0,gs),new k(0,gs,-gr),new k(0,gs,gr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class e_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100){Sh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sh,Eh,bh),this._renderer.xr.enabled=Th,t.scissorTest=!1,pc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Er||t.mapping===br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:Po,format:Mi,colorSpace:Cr,depthBuffer:!1},l=n_(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=n_(t,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=FE(c)),this._blurMaterial=IE(c,t,i)}return l}_compileMaterial(t){const i=new In(this._lodPlanes[0],t);this._renderer.compile(i,Mh)}_sceneToCubeUV(t,i,s,l){const d=new ui(90,1,i,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],_=this._renderer,x=_.autoClear,g=_.toneMapping;_.getClearColor($g),_.toneMapping=Ga,_.autoClear=!1;const y=new Cd({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),E=new In(new Va,y);let b=!1;const S=t.background;S?S.isColor&&(y.color.copy(S),t.background=null,b=!0):(y.color.copy($g),b=!0);for(let v=0;v<6;v++){const O=v%3;O===0?(d.up.set(0,p[v],0),d.lookAt(m[v],0,0)):O===1?(d.up.set(0,0,p[v]),d.lookAt(0,m[v],0)):(d.up.set(0,p[v],0),d.lookAt(0,0,m[v]));const N=this._cubeSize;pc(l,O*N,v>2?N:0,N,N),_.setRenderTarget(l),b&&_.render(E,d),_.render(t,d)}E.geometry.dispose(),E.material.dispose(),_.toneMapping=g,_.autoClear=x,t.background=S}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===Er||t.mapping===br;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=a_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=i_());const c=l?this._cubemapMaterial:this._equirectMaterial,f=new In(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const p=this._cubeSize;pc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(f,Mh)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=t_[(l-c-1)%t_.length];this._blur(t,c-1,c,f,d)}i.autoClear=s}_blur(t,i,s,l,c){const f=this._pingPongRenderTarget;this._halfBlur(t,f,i,s,l,"latitudinal",c),this._halfBlur(f,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,f,d){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,x=new In(this._lodPlanes[l],m),g=m.uniforms,y=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*vs-1),b=c/E,S=isFinite(c)?1+Math.floor(_*b):vs;S>vs&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${vs}`);const v=[];let O=0;for(let z=0;z<vs;++z){const G=z/b,D=Math.exp(-G*G/2);v.push(D),z===0?O+=D:z<S&&(O+=2*D)}for(let z=0;z<v.length;z++)v[z]=v[z]/O;g.envMap.value=t.texture,g.samples.value=S,g.weights.value=v,g.latitudinal.value=f==="latitudinal",d&&(g.poleAxis.value=d);const{_lodMax:N}=this;g.dTheta.value=E,g.mipInt.value=N-s;const U=this._sizeLods[l],Q=3*U*(l>N-_r?l-N+_r:0),F=4*(this._cubeSize-U);pc(i,Q,F,3*U,2*U),p.setRenderTarget(i),p.render(x,Mh)}}function FE(o){const t=[],i=[],s=[];let l=o;const c=o-_r+1+Jg.length;for(let f=0;f<c;f++){const d=Math.pow(2,l);i.push(d);let p=1/d;f>o-_r?p=Jg[f-o+_r-1]:f===0&&(p=0),s.push(p);const m=1/(d-2),_=-m,x=1+m,g=[_,_,x,_,x,x,_,_,x,x,_,x],y=6,E=6,b=3,S=2,v=1,O=new Float32Array(b*E*y),N=new Float32Array(S*E*y),U=new Float32Array(v*E*y);for(let F=0;F<y;F++){const z=F%3*2/3-1,G=F>2?0:-1,D=[z,G,0,z+2/3,G,0,z+2/3,G+1,0,z,G,0,z+2/3,G+1,0,z,G+1,0];O.set(D,b*E*F),N.set(g,S*E*F);const C=[F,F,F,F,F,F];U.set(C,v*E*F)}const Q=new Qn;Q.setAttribute("position",new Di(O,b)),Q.setAttribute("uv",new Di(N,S)),Q.setAttribute("faceIndex",new Di(U,v)),t.push(Q),l>_r&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function n_(o,t,i){const s=new Ss(o,t,i);return s.texture.mapping=Nc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function pc(o,t,i,s,l){o.viewport.set(t,i,s,l),o.scissor.set(t,i,s,l)}function IE(o,t,i){const s=new Float32Array(vs),l=new k(0,1,0);return new ja({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ha,depthTest:!1,depthWrite:!1})}function i_(){return new ja({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ha,depthTest:!1,depthWrite:!1})}function a_(){return new ja({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ha,depthTest:!1,depthWrite:!1})}function Dd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function HE(o){let t=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===Vh||p===kh,_=p===Er||p===br;if(m||_){let x=t.get(d);const g=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new e_(o)),x=m?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{const y=d.image;return m&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new e_(o)),x=m?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",c),x.texture):null}}}return d}function l(d){let p=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function GE(o){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&No("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function VE(o,t,i,s){const l={},c=new WeakMap;function f(x){const g=x.target;g.index!==null&&t.remove(g.index);for(const E in g.attributes)t.remove(g.attributes[E]);for(const E in g.morphAttributes){const b=g.morphAttributes[E];for(let S=0,v=b.length;S<v;S++)t.remove(b[S])}g.removeEventListener("dispose",f),delete l[g.id];const y=c.get(g);y&&(t.remove(y),c.delete(g)),s.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function d(x,g){return l[g.id]===!0||(g.addEventListener("dispose",f),l[g.id]=!0,i.memory.geometries++),g}function p(x){const g=x.attributes;for(const E in g)t.update(g[E],o.ARRAY_BUFFER);const y=x.morphAttributes;for(const E in y){const b=y[E];for(let S=0,v=b.length;S<v;S++)t.update(b[S],o.ARRAY_BUFFER)}}function m(x){const g=[],y=x.index,E=x.attributes.position;let b=0;if(y!==null){const O=y.array;b=y.version;for(let N=0,U=O.length;N<U;N+=3){const Q=O[N+0],F=O[N+1],z=O[N+2];g.push(Q,F,F,z,z,Q)}}else if(E!==void 0){const O=E.array;b=E.version;for(let N=0,U=O.length/3-1;N<U;N+=3){const Q=N+0,F=N+1,z=N+2;g.push(Q,F,F,z,z,Q)}}else return;const S=new(Y_(g)?ev:tv)(g,1);S.version=b;const v=c.get(x);v&&t.remove(v),c.set(x,S)}function _(x){const g=c.get(x);if(g){const y=x.index;y!==null&&g.version<y.version&&m(x)}else m(x);return c.get(x)}return{get:d,update:p,getWireframeAttribute:_}}function kE(o,t,i){let s;function l(g){s=g}let c,f;function d(g){c=g.type,f=g.bytesPerElement}function p(g,y){o.drawElements(s,y,c,g*f),i.update(y,s,1)}function m(g,y,E){E!==0&&(o.drawElementsInstanced(s,y,c,g*f,E),i.update(y,s,E))}function _(g,y,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,c,g,0,E);let S=0;for(let v=0;v<E;v++)S+=y[v];i.update(S,s,1)}function x(g,y,E,b){if(E===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let v=0;v<g.length;v++)m(g[v]/f,y[v],b[v]);else{S.multiDrawElementsInstancedWEBGL(s,y,0,c,g,0,b,0,E);let v=0;for(let O=0;O<E;O++)v+=y[O]*b[O];i.update(v,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=x}function jE(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,f,d){switch(i.calls++,f){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function XE(o,t,i){const s=new WeakMap,l=new Ke;function c(f,d,p){const m=f.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,x=_!==void 0?_.length:0;let g=s.get(d);if(g===void 0||g.count!==x){let C=function(){G.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var y=C;g!==void 0&&g.texture.dispose();const E=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],O=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let U=0;E===!0&&(U=1),b===!0&&(U=2),S===!0&&(U=3);let Q=d.attributes.position.count*U,F=1;Q>t.maxTextureSize&&(F=Math.ceil(Q/t.maxTextureSize),Q=t.maxTextureSize);const z=new Float32Array(Q*F*4*x),G=new K_(z,Q,F,x);G.type=aa,G.needsUpdate=!0;const D=U*4;for(let I=0;I<x;I++){const $=v[I],nt=O[I],ut=N[I],ct=Q*F*4*I;for(let B=0;B<$.count;B++){const X=B*D;E===!0&&(l.fromBufferAttribute($,B),z[ct+X+0]=l.x,z[ct+X+1]=l.y,z[ct+X+2]=l.z,z[ct+X+3]=0),b===!0&&(l.fromBufferAttribute(nt,B),z[ct+X+4]=l.x,z[ct+X+5]=l.y,z[ct+X+6]=l.z,z[ct+X+7]=0),S===!0&&(l.fromBufferAttribute(ut,B),z[ct+X+8]=l.x,z[ct+X+9]=l.y,z[ct+X+10]=l.z,z[ct+X+11]=ut.itemSize===4?l.w:1)}}g={count:x,texture:G,size:new Ae(Q,F)},s.set(d,g),d.addEventListener("dispose",C)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",f.morphTexture,i);else{let E=0;for(let S=0;S<m.length;S++)E+=m[S];const b=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",b),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",g.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",g.size)}return{update:c}}function WE(o,t,i,s){let l=new WeakMap;function c(p){const m=s.render.frame,_=p.geometry,x=t.get(p,_);if(l.get(x)!==m&&(t.update(x),l.set(x,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const g=p.skeleton;l.get(g)!==m&&(g.update(),l.set(g,m))}return x}function f(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:f}}class ov extends Gn{constructor(t,i,s,l,c,f,d,p,m,_=xr){if(_!==xr&&_!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&_===xr&&(s=Ms),s===void 0&&_===Ar&&(s=Tr),super(null,l,c,f,d,p,_,s,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=d!==void 0?d:Si,this.minFilter=p!==void 0?p:Si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const lv=new Gn,s_=new ov(1,1),cv=new K_,uv=new NM,fv=new av,r_=[],o_=[],l_=new Float32Array(16),c_=new Float32Array(9),u_=new Float32Array(4);function Ur(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let c=r_[l];if(c===void 0&&(c=new Float32Array(l),r_[l]=c),t!==0){s.toArray(c,0);for(let f=1,d=0;f!==t;++f)d+=i,o[f].toArray(c,d)}return c}function cn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function un(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function zc(o,t){let i=o_[t];i===void 0&&(i=new Int32Array(t),o_[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function qE(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function YE(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(cn(i,t))return;o.uniform2fv(this.addr,t),un(i,t)}}function ZE(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(cn(i,t))return;o.uniform3fv(this.addr,t),un(i,t)}}function KE(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(cn(i,t))return;o.uniform4fv(this.addr,t),un(i,t)}}function QE(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(cn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),un(i,t)}else{if(cn(i,s))return;u_.set(s),o.uniformMatrix2fv(this.addr,!1,u_),un(i,s)}}function JE(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(cn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),un(i,t)}else{if(cn(i,s))return;c_.set(s),o.uniformMatrix3fv(this.addr,!1,c_),un(i,s)}}function $E(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(cn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),un(i,t)}else{if(cn(i,s))return;l_.set(s),o.uniformMatrix4fv(this.addr,!1,l_),un(i,s)}}function tb(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function eb(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(cn(i,t))return;o.uniform2iv(this.addr,t),un(i,t)}}function nb(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(cn(i,t))return;o.uniform3iv(this.addr,t),un(i,t)}}function ib(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(cn(i,t))return;o.uniform4iv(this.addr,t),un(i,t)}}function ab(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function sb(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(cn(i,t))return;o.uniform2uiv(this.addr,t),un(i,t)}}function rb(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(cn(i,t))return;o.uniform3uiv(this.addr,t),un(i,t)}}function ob(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(cn(i,t))return;o.uniform4uiv(this.addr,t),un(i,t)}}function lb(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(s_.compareFunction=q_,c=s_):c=lv,i.setTexture2D(t||c,l)}function cb(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||uv,l)}function ub(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||fv,l)}function fb(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||cv,l)}function hb(o){switch(o){case 5126:return qE;case 35664:return YE;case 35665:return ZE;case 35666:return KE;case 35674:return QE;case 35675:return JE;case 35676:return $E;case 5124:case 35670:return tb;case 35667:case 35671:return eb;case 35668:case 35672:return nb;case 35669:case 35673:return ib;case 5125:return ab;case 36294:return sb;case 36295:return rb;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return lb;case 35679:case 36299:case 36307:return cb;case 35680:case 36300:case 36308:case 36293:return ub;case 36289:case 36303:case 36311:case 36292:return fb}}function db(o,t){o.uniform1fv(this.addr,t)}function pb(o,t){const i=Ur(t,this.size,2);o.uniform2fv(this.addr,i)}function mb(o,t){const i=Ur(t,this.size,3);o.uniform3fv(this.addr,i)}function gb(o,t){const i=Ur(t,this.size,4);o.uniform4fv(this.addr,i)}function _b(o,t){const i=Ur(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function vb(o,t){const i=Ur(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function xb(o,t){const i=Ur(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function yb(o,t){o.uniform1iv(this.addr,t)}function Mb(o,t){o.uniform2iv(this.addr,t)}function Sb(o,t){o.uniform3iv(this.addr,t)}function Eb(o,t){o.uniform4iv(this.addr,t)}function bb(o,t){o.uniform1uiv(this.addr,t)}function Tb(o,t){o.uniform2uiv(this.addr,t)}function Ab(o,t){o.uniform3uiv(this.addr,t)}function Rb(o,t){o.uniform4uiv(this.addr,t)}function Cb(o,t,i){const s=this.cache,l=t.length,c=zc(i,l);cn(s,c)||(o.uniform1iv(this.addr,c),un(s,c));for(let f=0;f!==l;++f)i.setTexture2D(t[f]||lv,c[f])}function wb(o,t,i){const s=this.cache,l=t.length,c=zc(i,l);cn(s,c)||(o.uniform1iv(this.addr,c),un(s,c));for(let f=0;f!==l;++f)i.setTexture3D(t[f]||uv,c[f])}function Db(o,t,i){const s=this.cache,l=t.length,c=zc(i,l);cn(s,c)||(o.uniform1iv(this.addr,c),un(s,c));for(let f=0;f!==l;++f)i.setTextureCube(t[f]||fv,c[f])}function Ub(o,t,i){const s=this.cache,l=t.length,c=zc(i,l);cn(s,c)||(o.uniform1iv(this.addr,c),un(s,c));for(let f=0;f!==l;++f)i.setTexture2DArray(t[f]||cv,c[f])}function Nb(o){switch(o){case 5126:return db;case 35664:return pb;case 35665:return mb;case 35666:return gb;case 35674:return _b;case 35675:return vb;case 35676:return xb;case 5124:case 35670:return yb;case 35667:case 35671:return Mb;case 35668:case 35672:return Sb;case 35669:case 35673:return Eb;case 5125:return bb;case 36294:return Tb;case 36295:return Ab;case 36296:return Rb;case 35678:case 36198:case 36298:case 36306:case 35682:return Cb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Db;case 36289:case 36303:case 36311:case 36292:return Ub}}class Lb{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=hb(i.type)}}class Ob{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Nb(i.type)}}class zb{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const Ah=/(\w+)(\])?(\[|\.)?/g;function f_(o,t){o.seq.push(t),o.map[t.id]=t}function Pb(o,t,i){const s=o.name,l=s.length;for(Ah.lastIndex=0;;){const c=Ah.exec(s),f=Ah.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&f+2===l){f_(i,m===void 0?new Lb(d,o,t):new Ob(d,o,t));break}else{let x=i.map[d];x===void 0&&(x=new zb(d),f_(i,x)),i=x}}}class Tc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=t.getActiveUniform(i,l),f=t.getUniformLocation(i,c.name);Pb(c,f,this)}}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,f=i.length;c!==f;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const f=t[l];f.id in i&&s.push(f)}return s}}function h_(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const Bb=37297;let Fb=0;function Ib(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let f=l;f<c;f++){const d=f+1;s.push(`${d===t?">":" "} ${d}: ${i[f]}`)}return s.join(`
`)}const d_=new oe;function Hb(o){Se._getMatrix(d_,Se.workingColorSpace,o);const t=`mat3( ${d_.elements.map(i=>i.toFixed(4))} )`;switch(Se.getTransfer(o)){case Lc:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function p_(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),l=o.getShaderInfoLog(t).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const f=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+Ib(o.getShaderSource(t),f)}else return l}function Gb(o,t){const i=Hb(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Vb(o,t){let i;switch(t){case sM:i="Linear";break;case rM:i="Reinhard";break;case oM:i="Cineon";break;case lM:i="ACESFilmic";break;case uM:i="AgX";break;case fM:i="Neutral";break;case cM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const mc=new k;function kb(){Se.getLuminanceCoefficients(mc);const o=mc.x.toFixed(4),t=mc.y.toFixed(4),i=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jb(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function Xb(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function Wb(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(t,l),f=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[f]={type:c.type,location:o.getAttribLocation(t,f),locationSize:d}}return i}function Lo(o){return o!==""}function m_(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function g_(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qb=/^[ \t]*#include +<([\w\d./]+)>/gm;function xd(o){return o.replace(qb,Zb)}const Yb=new Map;function Zb(o,t){let i=le[t];if(i===void 0){const s=Yb.get(t);if(s!==void 0)i=le[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return xd(i)}const Kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function __(o){return o.replace(Kb,Qb)}function Qb(o,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function v_(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jb(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===N_?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===L_?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===na&&(t="SHADOWMAP_TYPE_VSM"),t}function $b(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Er:case br:t="ENVMAP_TYPE_CUBE";break;case Nc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tT(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case br:t="ENVMAP_MODE_REFRACTION";break}return t}function eT(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case O_:t="ENVMAP_BLENDING_MULTIPLY";break;case iM:t="ENVMAP_BLENDING_MIX";break;case aM:t="ENVMAP_BLENDING_ADD";break}return t}function nT(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function iT(o,t,i,s){const l=o.getContext(),c=i.defines;let f=i.vertexShader,d=i.fragmentShader;const p=Jb(i),m=$b(i),_=tT(i),x=eT(i),g=nT(i),y=jb(i),E=Xb(c),b=l.createProgram();let S,v,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Lo).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Lo).join(`
`),v.length>0&&(v+=`
`)):(S=[v_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),v=[v_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+x:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ga?"#define TONE_MAPPING":"",i.toneMapping!==Ga?le.tonemapping_pars_fragment:"",i.toneMapping!==Ga?Vb("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Gb("linearToOutputTexel",i.outputColorSpace),kb(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Lo).join(`
`)),f=xd(f),f=m_(f,i),f=g_(f,i),d=xd(d),d=m_(d,i),d=g_(d,i),f=__(f),d=__(d),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",i.glslVersion===Ug?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Ug?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const N=O+S+f,U=O+v+d,Q=h_(l,l.VERTEX_SHADER,N),F=h_(l,l.FRAGMENT_SHADER,U);l.attachShader(b,Q),l.attachShader(b,F),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function z(I){if(o.debug.checkShaderErrors){const $=l.getProgramInfoLog(b).trim(),nt=l.getShaderInfoLog(Q).trim(),ut=l.getShaderInfoLog(F).trim();let ct=!0,B=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(ct=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,b,Q,F);else{const X=p_(l,Q,"vertex"),Z=p_(l,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+$+`
`+X+`
`+Z)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(nt===""||ut==="")&&(B=!1);B&&(I.diagnostics={runnable:ct,programLog:$,vertexShader:{log:nt,prefix:S},fragmentShader:{log:ut,prefix:v}})}l.deleteShader(Q),l.deleteShader(F),G=new Tc(l,b),D=Wb(l,b)}let G;this.getUniforms=function(){return G===void 0&&z(this),G};let D;this.getAttributes=function(){return D===void 0&&z(this),D};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(b,Bb)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Fb++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=Q,this.fragmentShader=F,this}let aT=0;class sT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),f=this._getShaderCacheForMaterial(t);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new rT(t),i.set(t,s)),s}}class rT{constructor(t){this.id=aT++,this.code=t,this.usedTimes=0}}function oT(o,t,i,s,l,c,f){const d=new J_,p=new sT,m=new Set,_=[],x=l.logarithmicDepthBuffer,g=l.vertexTextures;let y=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(D){return m.add(D),D===0?"uv":`uv${D}`}function S(D,C,I,$,nt){const ut=$.fog,ct=nt.geometry,B=D.isMeshStandardMaterial?$.environment:null,X=(D.isMeshStandardMaterial?i:t).get(D.envMap||B),Z=X&&X.mapping===Nc?X.image.height:null,xt=E[D.type];D.precision!==null&&(y=l.getMaxPrecision(D.precision),y!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",y,"instead."));const Et=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,P=Et!==void 0?Et.length:0;let it=0;ct.morphAttributes.position!==void 0&&(it=1),ct.morphAttributes.normal!==void 0&&(it=2),ct.morphAttributes.color!==void 0&&(it=3);let Mt,J,ht,bt;if(xt){const Me=Ci[xt];Mt=Me.vertexShader,J=Me.fragmentShader}else Mt=D.vertexShader,J=D.fragmentShader,p.update(D),ht=p.getVertexShaderID(D),bt=p.getFragmentShaderID(D);const yt=o.getRenderTarget(),Ht=o.state.buffers.depth.getReversed(),It=nt.isInstancedMesh===!0,ne=nt.isBatchedMesh===!0,Le=!!D.map,fe=!!D.matcap,ke=!!X,Y=!!D.aoMap,Sn=!!D.lightMap,ce=!!D.bumpMap,pe=!!D.normalMap,Zt=!!D.displacementMap,Ce=!!D.emissiveMap,qt=!!D.metalnessMap,L=!!D.roughnessMap,R=D.anisotropy>0,st=D.clearcoat>0,pt=D.dispersion>0,St=D.iridescence>0,gt=D.sheen>0,jt=D.transmission>0,Ut=R&&!!D.anisotropyMap,zt=st&&!!D.clearcoatMap,me=st&&!!D.clearcoatNormalMap,At=st&&!!D.clearcoatRoughnessMap,Pt=St&&!!D.iridescenceMap,Yt=St&&!!D.iridescenceThicknessMap,Xt=gt&&!!D.sheenColorMap,Ot=gt&&!!D.sheenRoughnessMap,Jt=!!D.specularMap,ae=!!D.specularColorMap,Oe=!!D.specularIntensityMap,j=jt&&!!D.transmissionMap,Rt=jt&&!!D.thicknessMap,ft=!!D.gradientMap,vt=!!D.alphaMap,Ct=D.alphaTest>0,Nt=!!D.alphaHash,$t=!!D.extensions;let je=Ga;D.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(je=o.toneMapping);const rn={shaderID:xt,shaderType:D.type,shaderName:D.name,vertexShader:Mt,fragmentShader:J,defines:D.defines,customVertexShaderID:ht,customFragmentShaderID:bt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:y,batching:ne,batchingColor:ne&&nt._colorsTexture!==null,instancing:It,instancingColor:It&&nt.instanceColor!==null,instancingMorph:It&&nt.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:yt===null?o.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Cr,alphaToCoverage:!!D.alphaToCoverage,map:Le,matcap:fe,envMap:ke,envMapMode:ke&&X.mapping,envMapCubeUVHeight:Z,aoMap:Y,lightMap:Sn,bumpMap:ce,normalMap:pe,displacementMap:g&&Zt,emissiveMap:Ce,normalMapObjectSpace:pe&&D.normalMapType===mM,normalMapTangentSpace:pe&&D.normalMapType===W_,metalnessMap:qt,roughnessMap:L,anisotropy:R,anisotropyMap:Ut,clearcoat:st,clearcoatMap:zt,clearcoatNormalMap:me,clearcoatRoughnessMap:At,dispersion:pt,iridescence:St,iridescenceMap:Pt,iridescenceThicknessMap:Yt,sheen:gt,sheenColorMap:Xt,sheenRoughnessMap:Ot,specularMap:Jt,specularColorMap:ae,specularIntensityMap:Oe,transmission:jt,transmissionMap:j,thicknessMap:Rt,gradientMap:ft,opaque:D.transparent===!1&&D.blending===vr&&D.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ct,alphaHash:Nt,combine:D.combine,mapUv:Le&&b(D.map.channel),aoMapUv:Y&&b(D.aoMap.channel),lightMapUv:Sn&&b(D.lightMap.channel),bumpMapUv:ce&&b(D.bumpMap.channel),normalMapUv:pe&&b(D.normalMap.channel),displacementMapUv:Zt&&b(D.displacementMap.channel),emissiveMapUv:Ce&&b(D.emissiveMap.channel),metalnessMapUv:qt&&b(D.metalnessMap.channel),roughnessMapUv:L&&b(D.roughnessMap.channel),anisotropyMapUv:Ut&&b(D.anisotropyMap.channel),clearcoatMapUv:zt&&b(D.clearcoatMap.channel),clearcoatNormalMapUv:me&&b(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&b(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&b(D.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&b(D.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&b(D.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&b(D.sheenRoughnessMap.channel),specularMapUv:Jt&&b(D.specularMap.channel),specularColorMapUv:ae&&b(D.specularColorMap.channel),specularIntensityMapUv:Oe&&b(D.specularIntensityMap.channel),transmissionMapUv:j&&b(D.transmissionMap.channel),thicknessMapUv:Rt&&b(D.thicknessMap.channel),alphaMapUv:vt&&b(D.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(pe||R),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:nt.isPoints===!0&&!!ct.attributes.uv&&(Le||vt),fog:!!ut,useFog:D.fog===!0,fogExp2:!!ut&&ut.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:x,reverseDepthBuffer:Ht,skinning:nt.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:it,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:je,decodeVideoTexture:Le&&D.map.isVideoTexture===!0&&Se.getTransfer(D.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ce&&D.emissiveMap.isVideoTexture===!0&&Se.getTransfer(D.emissiveMap.colorSpace)===Ie,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===ia,flipSided:D.side===Hn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:$t&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&D.extensions.multiDraw===!0||ne)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return rn.vertexUv1s=m.has(1),rn.vertexUv2s=m.has(2),rn.vertexUv3s=m.has(3),m.clear(),rn}function v(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const I in D.defines)C.push(I),C.push(D.defines[I]);return D.isRawShaderMaterial===!1&&(O(C,D),N(C,D),C.push(o.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function O(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function N(D,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),D.push(d.mask)}function U(D){const C=E[D.type];let I;if(C){const $=Ci[C];I=jM.clone($.uniforms)}else I=D.uniforms;return I}function Q(D,C){let I;for(let $=0,nt=_.length;$<nt;$++){const ut=_[$];if(ut.cacheKey===C){I=ut,++I.usedTimes;break}}return I===void 0&&(I=new iT(o,C,D,c),_.push(I)),I}function F(D){if(--D.usedTimes===0){const C=_.indexOf(D);_[C]=_[_.length-1],_.pop(),D.destroy()}}function z(D){p.remove(D)}function G(){p.dispose()}return{getParameters:S,getProgramCacheKey:v,getUniforms:U,acquireProgram:Q,releaseProgram:F,releaseShaderCache:z,programs:_,dispose:G}}function lT(){let o=new WeakMap;function t(f){return o.has(f)}function i(f){let d=o.get(f);return d===void 0&&(d={},o.set(f,d)),d}function s(f){o.delete(f)}function l(f,d,p){o.get(f)[d]=p}function c(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function cT(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function x_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function y_(){const o=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function f(x,g,y,E,b,S){let v=o[t];return v===void 0?(v={id:x.id,object:x,geometry:g,material:y,groupOrder:E,renderOrder:x.renderOrder,z:b,group:S},o[t]=v):(v.id=x.id,v.object=x,v.geometry=g,v.material=y,v.groupOrder=E,v.renderOrder=x.renderOrder,v.z=b,v.group=S),t++,v}function d(x,g,y,E,b,S){const v=f(x,g,y,E,b,S);y.transmission>0?s.push(v):y.transparent===!0?l.push(v):i.push(v)}function p(x,g,y,E,b,S){const v=f(x,g,y,E,b,S);y.transmission>0?s.unshift(v):y.transparent===!0?l.unshift(v):i.unshift(v)}function m(x,g){i.length>1&&i.sort(x||cT),s.length>1&&s.sort(g||x_),l.length>1&&l.sort(g||x_)}function _(){for(let x=t,g=o.length;x<g;x++){const y=o[x];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:p,finish:_,sort:m}}function uT(){let o=new WeakMap;function t(s,l){const c=o.get(s);let f;return c===void 0?(f=new y_,o.set(s,[f])):l>=c.length?(f=new y_,c.push(f)):f=c[l],f}function i(){o=new WeakMap}return{get:t,dispose:i}}function fT(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new k,color:new ue};break;case"SpotLight":i={position:new k,direction:new k,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new k,color:new ue,distance:0,decay:0};break;case"HemisphereLight":i={direction:new k,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":i={color:new ue,position:new k,halfWidth:new k,halfHeight:new k};break}return o[t.id]=i,i}}}function hT(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let dT=0;function pT(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function mT(o){const t=new fT,i=hT(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new k);const l=new k,c=new We,f=new We;function d(m){let _=0,x=0,g=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let y=0,E=0,b=0,S=0,v=0,O=0,N=0,U=0,Q=0,F=0,z=0;m.sort(pT);for(let D=0,C=m.length;D<C;D++){const I=m[D],$=I.color,nt=I.intensity,ut=I.distance,ct=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)_+=$.r*nt,x+=$.g*nt,g+=$.b*nt;else if(I.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(I.sh.coefficients[B],nt);z++}else if(I.isDirectionalLight){const B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const X=I.shadow,Z=i.get(I);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,s.directionalShadow[y]=Z,s.directionalShadowMap[y]=ct,s.directionalShadowMatrix[y]=I.shadow.matrix,O++}s.directional[y]=B,y++}else if(I.isSpotLight){const B=t.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy($).multiplyScalar(nt),B.distance=ut,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,s.spot[b]=B;const X=I.shadow;if(I.map&&(s.spotLightMap[Q]=I.map,Q++,X.updateMatrices(I),I.castShadow&&F++),s.spotLightMatrix[b]=X.matrix,I.castShadow){const Z=i.get(I);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,s.spotShadow[b]=Z,s.spotShadowMap[b]=ct,U++}b++}else if(I.isRectAreaLight){const B=t.get(I);B.color.copy($).multiplyScalar(nt),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),s.rectArea[S]=B,S++}else if(I.isPointLight){const B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){const X=I.shadow,Z=i.get(I);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,s.pointShadow[E]=Z,s.pointShadowMap[E]=ct,s.pointShadowMatrix[E]=I.shadow.matrix,N++}s.point[E]=B,E++}else if(I.isHemisphereLight){const B=t.get(I);B.skyColor.copy(I.color).multiplyScalar(nt),B.groundColor.copy(I.groundColor).multiplyScalar(nt),s.hemi[v]=B,v++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=x,s.ambient[2]=g;const G=s.hash;(G.directionalLength!==y||G.pointLength!==E||G.spotLength!==b||G.rectAreaLength!==S||G.hemiLength!==v||G.numDirectionalShadows!==O||G.numPointShadows!==N||G.numSpotShadows!==U||G.numSpotMaps!==Q||G.numLightProbes!==z)&&(s.directional.length=y,s.spot.length=b,s.rectArea.length=S,s.point.length=E,s.hemi.length=v,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=U+Q-F,s.spotLightMap.length=Q,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=z,G.directionalLength=y,G.pointLength=E,G.spotLength=b,G.rectAreaLength=S,G.hemiLength=v,G.numDirectionalShadows=O,G.numPointShadows=N,G.numSpotShadows=U,G.numSpotMaps=Q,G.numLightProbes=z,s.version=dT++)}function p(m,_){let x=0,g=0,y=0,E=0,b=0;const S=_.matrixWorldInverse;for(let v=0,O=m.length;v<O;v++){const N=m[v];if(N.isDirectionalLight){const U=s.directional[x];U.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),x++}else if(N.isSpotLight){const U=s.spot[y];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),y++}else if(N.isRectAreaLight){const U=s.rectArea[E];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(S),f.identity(),c.copy(N.matrixWorld),c.premultiply(S),f.extractRotation(c),U.halfWidth.set(N.width*.5,0,0),U.halfHeight.set(0,N.height*.5,0),U.halfWidth.applyMatrix4(f),U.halfHeight.applyMatrix4(f),E++}else if(N.isPointLight){const U=s.point[g];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(S),g++}else if(N.isHemisphereLight){const U=s.hemi[b];U.direction.setFromMatrixPosition(N.matrixWorld),U.direction.transformDirection(S),b++}}}return{setup:d,setupView:p,state:s}}function M_(o){const t=new mT(o),i=[],s=[];function l(_){m.camera=_,i.length=0,s.length=0}function c(_){i.push(_)}function f(_){s.push(_)}function d(){t.setup(i)}function p(_){t.setupView(i,_)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:f}}function gT(o){let t=new WeakMap;function i(l,c=0){const f=t.get(l);let d;return f===void 0?(d=new M_(o),t.set(l,[d])):c>=f.length?(d=new M_(o),f.push(d)):d=f[c],d}function s(){t=new WeakMap}return{get:i,dispose:s}}class _T extends Dr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vT extends Dr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const xT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function MT(o,t,i){let s=new wd;const l=new Ae,c=new Ae,f=new Ke,d=new _T({depthPacking:pM}),p=new vT,m={},_=i.maxTextureSize,x={[ka]:Hn,[Hn]:ka,[ia]:ia},g=new ja({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:xT,fragmentShader:yT}),y=g.clone();y.defines.HORIZONTAL_PASS=1;const E=new Qn;E.setAttribute("position",new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new In(E,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=N_;let v=this.type;this.render=function(F,z,G){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;const D=o.getRenderTarget(),C=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),$=o.state;$.setBlending(Ha),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const nt=v!==na&&this.type===na,ut=v===na&&this.type!==na;for(let ct=0,B=F.length;ct<B;ct++){const X=F[ct],Z=X.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const xt=Z.getFrameExtents();if(l.multiply(xt),c.copy(Z.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/xt.x),l.x=c.x*xt.x,Z.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/xt.y),l.y=c.y*xt.y,Z.mapSize.y=c.y)),Z.map===null||nt===!0||ut===!0){const P=this.type!==na?{minFilter:Si,magFilter:Si}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Ss(l.x,l.y,P),Z.map.texture.name=X.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const Et=Z.getViewportCount();for(let P=0;P<Et;P++){const it=Z.getViewport(P);f.set(c.x*it.x,c.y*it.y,c.x*it.z,c.y*it.w),$.viewport(f),Z.updateMatrices(X,P),s=Z.getFrustum(),U(z,G,Z.camera,X,this.type)}Z.isPointLightShadow!==!0&&this.type===na&&O(Z,G),Z.needsUpdate=!1}v=this.type,S.needsUpdate=!1,o.setRenderTarget(D,C,I)};function O(F,z){const G=t.update(b);g.defines.VSM_SAMPLES!==F.blurSamples&&(g.defines.VSM_SAMPLES=F.blurSamples,y.defines.VSM_SAMPLES=F.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Ss(l.x,l.y)),g.uniforms.shadow_pass.value=F.map.texture,g.uniforms.resolution.value=F.mapSize,g.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(z,null,G,g,b,null),y.uniforms.shadow_pass.value=F.mapPass.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(z,null,G,y,b,null)}function N(F,z,G,D){let C=null;const I=G.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(I!==void 0)C=I;else if(C=G.isPointLight===!0?p:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const $=C.uuid,nt=z.uuid;let ut=m[$];ut===void 0&&(ut={},m[$]=ut);let ct=ut[nt];ct===void 0&&(ct=C.clone(),ut[nt]=ct,z.addEventListener("dispose",Q)),C=ct}if(C.visible=z.visible,C.wireframe=z.wireframe,D===na?C.side=z.shadowSide!==null?z.shadowSide:z.side:C.side=z.shadowSide!==null?z.shadowSide:x[z.side],C.alphaMap=z.alphaMap,C.alphaTest=z.alphaTest,C.map=z.map,C.clipShadows=z.clipShadows,C.clippingPlanes=z.clippingPlanes,C.clipIntersection=z.clipIntersection,C.displacementMap=z.displacementMap,C.displacementScale=z.displacementScale,C.displacementBias=z.displacementBias,C.wireframeLinewidth=z.wireframeLinewidth,C.linewidth=z.linewidth,G.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const $=o.properties.get(C);$.light=G}return C}function U(F,z,G,D,C){if(F.visible===!1)return;if(F.layers.test(z.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&C===na)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,F.matrixWorld);const nt=t.update(F),ut=F.material;if(Array.isArray(ut)){const ct=nt.groups;for(let B=0,X=ct.length;B<X;B++){const Z=ct[B],xt=ut[Z.materialIndex];if(xt&&xt.visible){const Et=N(F,xt,D,C);F.onBeforeShadow(o,F,z,G,nt,Et,Z),o.renderBufferDirect(G,null,nt,Et,F,Z),F.onAfterShadow(o,F,z,G,nt,Et,Z)}}}else if(ut.visible){const ct=N(F,ut,D,C);F.onBeforeShadow(o,F,z,G,nt,ct,null),o.renderBufferDirect(G,null,nt,ct,F,null),F.onAfterShadow(o,F,z,G,nt,ct,null)}}const $=F.children;for(let nt=0,ut=$.length;nt<ut;nt++)U($[nt],z,G,D,C)}function Q(F){F.target.removeEventListener("dispose",Q);for(const G in m){const D=m[G],C=F.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const ST={[zh]:Ph,[Bh]:Hh,[Fh]:Gh,[Sr]:Ih,[Ph]:zh,[Hh]:Bh,[Gh]:Fh,[Ih]:Sr};function ET(o,t){function i(){let j=!1;const Rt=new Ke;let ft=null;const vt=new Ke(0,0,0,0);return{setMask:function(Ct){ft!==Ct&&!j&&(o.colorMask(Ct,Ct,Ct,Ct),ft=Ct)},setLocked:function(Ct){j=Ct},setClear:function(Ct,Nt,$t,je,rn){rn===!0&&(Ct*=je,Nt*=je,$t*=je),Rt.set(Ct,Nt,$t,je),vt.equals(Rt)===!1&&(o.clearColor(Ct,Nt,$t,je),vt.copy(Rt))},reset:function(){j=!1,ft=null,vt.set(-1,0,0,0)}}}function s(){let j=!1,Rt=!1,ft=null,vt=null,Ct=null;return{setReversed:function(Nt){if(Rt!==Nt){const $t=t.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const je=Ct;Ct=null,this.setClear(je)}Rt=Nt},getReversed:function(){return Rt},setTest:function(Nt){Nt?yt(o.DEPTH_TEST):Ht(o.DEPTH_TEST)},setMask:function(Nt){ft!==Nt&&!j&&(o.depthMask(Nt),ft=Nt)},setFunc:function(Nt){if(Rt&&(Nt=ST[Nt]),vt!==Nt){switch(Nt){case zh:o.depthFunc(o.NEVER);break;case Ph:o.depthFunc(o.ALWAYS);break;case Bh:o.depthFunc(o.LESS);break;case Sr:o.depthFunc(o.LEQUAL);break;case Fh:o.depthFunc(o.EQUAL);break;case Ih:o.depthFunc(o.GEQUAL);break;case Hh:o.depthFunc(o.GREATER);break;case Gh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=Nt}},setLocked:function(Nt){j=Nt},setClear:function(Nt){Ct!==Nt&&(Rt&&(Nt=1-Nt),o.clearDepth(Nt),Ct=Nt)},reset:function(){j=!1,ft=null,vt=null,Ct=null,Rt=!1}}}function l(){let j=!1,Rt=null,ft=null,vt=null,Ct=null,Nt=null,$t=null,je=null,rn=null;return{setTest:function(Me){j||(Me?yt(o.STENCIL_TEST):Ht(o.STENCIL_TEST))},setMask:function(Me){Rt!==Me&&!j&&(o.stencilMask(Me),Rt=Me)},setFunc:function(Me,mn,fi){(ft!==Me||vt!==mn||Ct!==fi)&&(o.stencilFunc(Me,mn,fi),ft=Me,vt=mn,Ct=fi)},setOp:function(Me,mn,fi){(Nt!==Me||$t!==mn||je!==fi)&&(o.stencilOp(Me,mn,fi),Nt=Me,$t=mn,je=fi)},setLocked:function(Me){j=Me},setClear:function(Me){rn!==Me&&(o.clearStencil(Me),rn=Me)},reset:function(){j=!1,Rt=null,ft=null,vt=null,Ct=null,Nt=null,$t=null,je=null,rn=null}}}const c=new i,f=new s,d=new l,p=new WeakMap,m=new WeakMap;let _={},x={},g=new WeakMap,y=[],E=null,b=!1,S=null,v=null,O=null,N=null,U=null,Q=null,F=null,z=new ue(0,0,0),G=0,D=!1,C=null,I=null,$=null,nt=null,ut=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,X=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Z)[1]),B=X>=1):Z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),B=X>=2);let xt=null,Et={};const P=o.getParameter(o.SCISSOR_BOX),it=o.getParameter(o.VIEWPORT),Mt=new Ke().fromArray(P),J=new Ke().fromArray(it);function ht(j,Rt,ft,vt){const Ct=new Uint8Array(4),Nt=o.createTexture();o.bindTexture(j,Nt),o.texParameteri(j,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(j,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let $t=0;$t<ft;$t++)j===o.TEXTURE_3D||j===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(Rt+$t,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return Nt}const bt={};bt[o.TEXTURE_2D]=ht(o.TEXTURE_2D,o.TEXTURE_2D,1),bt[o.TEXTURE_CUBE_MAP]=ht(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[o.TEXTURE_2D_ARRAY]=ht(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),bt[o.TEXTURE_3D]=ht(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),d.setClear(0),yt(o.DEPTH_TEST),f.setFunc(Sr),ce(!1),pe(Tg),yt(o.CULL_FACE),Y(Ha);function yt(j){_[j]!==!0&&(o.enable(j),_[j]=!0)}function Ht(j){_[j]!==!1&&(o.disable(j),_[j]=!1)}function It(j,Rt){return x[j]!==Rt?(o.bindFramebuffer(j,Rt),x[j]=Rt,j===o.DRAW_FRAMEBUFFER&&(x[o.FRAMEBUFFER]=Rt),j===o.FRAMEBUFFER&&(x[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ne(j,Rt){let ft=y,vt=!1;if(j){ft=g.get(Rt),ft===void 0&&(ft=[],g.set(Rt,ft));const Ct=j.textures;if(ft.length!==Ct.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let Nt=0,$t=Ct.length;Nt<$t;Nt++)ft[Nt]=o.COLOR_ATTACHMENT0+Nt;ft.length=Ct.length,vt=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,vt=!0);vt&&o.drawBuffers(ft)}function Le(j){return E!==j?(o.useProgram(j),E=j,!0):!1}const fe={[_s]:o.FUNC_ADD,[Hy]:o.FUNC_SUBTRACT,[Gy]:o.FUNC_REVERSE_SUBTRACT};fe[Vy]=o.MIN,fe[ky]=o.MAX;const ke={[jy]:o.ZERO,[Xy]:o.ONE,[Wy]:o.SRC_COLOR,[Lh]:o.SRC_ALPHA,[Jy]:o.SRC_ALPHA_SATURATE,[Ky]:o.DST_COLOR,[Yy]:o.DST_ALPHA,[qy]:o.ONE_MINUS_SRC_COLOR,[Oh]:o.ONE_MINUS_SRC_ALPHA,[Qy]:o.ONE_MINUS_DST_COLOR,[Zy]:o.ONE_MINUS_DST_ALPHA,[$y]:o.CONSTANT_COLOR,[tM]:o.ONE_MINUS_CONSTANT_COLOR,[eM]:o.CONSTANT_ALPHA,[nM]:o.ONE_MINUS_CONSTANT_ALPHA};function Y(j,Rt,ft,vt,Ct,Nt,$t,je,rn,Me){if(j===Ha){b===!0&&(Ht(o.BLEND),b=!1);return}if(b===!1&&(yt(o.BLEND),b=!0),j!==Iy){if(j!==S||Me!==D){if((v!==_s||U!==_s)&&(o.blendEquation(o.FUNC_ADD),v=_s,U=_s),Me)switch(j){case vr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ag:o.blendFunc(o.ONE,o.ONE);break;case Rg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Cg:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case vr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ag:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Rg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Cg:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}O=null,N=null,Q=null,F=null,z.set(0,0,0),G=0,S=j,D=Me}return}Ct=Ct||Rt,Nt=Nt||ft,$t=$t||vt,(Rt!==v||Ct!==U)&&(o.blendEquationSeparate(fe[Rt],fe[Ct]),v=Rt,U=Ct),(ft!==O||vt!==N||Nt!==Q||$t!==F)&&(o.blendFuncSeparate(ke[ft],ke[vt],ke[Nt],ke[$t]),O=ft,N=vt,Q=Nt,F=$t),(je.equals(z)===!1||rn!==G)&&(o.blendColor(je.r,je.g,je.b,rn),z.copy(je),G=rn),S=j,D=!1}function Sn(j,Rt){j.side===ia?Ht(o.CULL_FACE):yt(o.CULL_FACE);let ft=j.side===Hn;Rt&&(ft=!ft),ce(ft),j.blending===vr&&j.transparent===!1?Y(Ha):Y(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),f.setFunc(j.depthFunc),f.setTest(j.depthTest),f.setMask(j.depthWrite),c.setMask(j.colorWrite);const vt=j.stencilWrite;d.setTest(vt),vt&&(d.setMask(j.stencilWriteMask),d.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),d.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Ce(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?yt(o.SAMPLE_ALPHA_TO_COVERAGE):Ht(o.SAMPLE_ALPHA_TO_COVERAGE)}function ce(j){C!==j&&(j?o.frontFace(o.CW):o.frontFace(o.CCW),C=j)}function pe(j){j!==By?(yt(o.CULL_FACE),j!==I&&(j===Tg?o.cullFace(o.BACK):j===Fy?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ht(o.CULL_FACE),I=j}function Zt(j){j!==$&&(B&&o.lineWidth(j),$=j)}function Ce(j,Rt,ft){j?(yt(o.POLYGON_OFFSET_FILL),(nt!==Rt||ut!==ft)&&(o.polygonOffset(Rt,ft),nt=Rt,ut=ft)):Ht(o.POLYGON_OFFSET_FILL)}function qt(j){j?yt(o.SCISSOR_TEST):Ht(o.SCISSOR_TEST)}function L(j){j===void 0&&(j=o.TEXTURE0+ct-1),xt!==j&&(o.activeTexture(j),xt=j)}function R(j,Rt,ft){ft===void 0&&(xt===null?ft=o.TEXTURE0+ct-1:ft=xt);let vt=Et[ft];vt===void 0&&(vt={type:void 0,texture:void 0},Et[ft]=vt),(vt.type!==j||vt.texture!==Rt)&&(xt!==ft&&(o.activeTexture(ft),xt=ft),o.bindTexture(j,Rt||bt[j]),vt.type=j,vt.texture=Rt)}function st(){const j=Et[xt];j!==void 0&&j.type!==void 0&&(o.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function pt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function St(){try{o.compressedTexImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function gt(){try{o.texSubImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function jt(){try{o.texSubImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ut(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function zt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function me(){try{o.texStorage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function At(){try{o.texStorage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Pt(){try{o.texImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Yt(){try{o.texImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Xt(j){Mt.equals(j)===!1&&(o.scissor(j.x,j.y,j.z,j.w),Mt.copy(j))}function Ot(j){J.equals(j)===!1&&(o.viewport(j.x,j.y,j.z,j.w),J.copy(j))}function Jt(j,Rt){let ft=m.get(Rt);ft===void 0&&(ft=new WeakMap,m.set(Rt,ft));let vt=ft.get(j);vt===void 0&&(vt=o.getUniformBlockIndex(Rt,j.name),ft.set(j,vt))}function ae(j,Rt){const vt=m.get(Rt).get(j);p.get(Rt)!==vt&&(o.uniformBlockBinding(Rt,vt,j.__bindingPointIndex),p.set(Rt,vt))}function Oe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),f.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},xt=null,Et={},x={},g=new WeakMap,y=[],E=null,b=!1,S=null,v=null,O=null,N=null,U=null,Q=null,F=null,z=new ue(0,0,0),G=0,D=!1,C=null,I=null,$=null,nt=null,ut=null,Mt.set(0,0,o.canvas.width,o.canvas.height),J.set(0,0,o.canvas.width,o.canvas.height),c.reset(),f.reset(),d.reset()}return{buffers:{color:c,depth:f,stencil:d},enable:yt,disable:Ht,bindFramebuffer:It,drawBuffers:ne,useProgram:Le,setBlending:Y,setMaterial:Sn,setFlipSided:ce,setCullFace:pe,setLineWidth:Zt,setPolygonOffset:Ce,setScissorTest:qt,activeTexture:L,bindTexture:R,unbindTexture:st,compressedTexImage2D:pt,compressedTexImage3D:St,texImage2D:Pt,texImage3D:Yt,updateUBOMapping:Jt,uniformBlockBinding:ae,texStorage2D:me,texStorage3D:At,texSubImage2D:gt,texSubImage3D:jt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:zt,scissor:Xt,viewport:Ot,reset:Oe}}function S_(o,t,i,s){const l=bT(s);switch(i){case I_:return o*t;case G_:return o*t;case V_:return o*t*2;case k_:return o*t/l.components*l.byteLength;case Td:return o*t/l.components*l.byteLength;case j_:return o*t*2/l.components*l.byteLength;case Ad:return o*t*2/l.components*l.byteLength;case H_:return o*t*3/l.components*l.byteLength;case Mi:return o*t*4/l.components*l.byteLength;case Rd:return o*t*4/l.components*l.byteLength;case yc:case Mc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Sc:case Ec:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case qh:case Zh:return Math.max(o,16)*Math.max(t,8)/4;case Wh:case Yh:return Math.max(o,8)*Math.max(t,8)/2;case Kh:case Qh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Jh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case $h:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case td:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case ed:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case nd:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case id:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case ad:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case sd:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case rd:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case od:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case ld:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case cd:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case ud:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case fd:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case hd:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case bc:case dd:case pd:return Math.ceil(o/4)*Math.ceil(t/4)*16;case X_:case md:return Math.ceil(o/4)*Math.ceil(t/4)*8;case gd:case _d:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function bT(o){switch(o){case oa:case P_:return{byteLength:1,components:1};case zo:case B_:case Po:return{byteLength:2,components:1};case Ed:case bd:return{byteLength:2,components:4};case Ms:case Sd:case aa:return{byteLength:4,components:1};case F_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function TT(o,t,i,s,l,c,f){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ae,_=new WeakMap;let x;const g=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(L,R){return y?new OffscreenCanvas(L,R):Rc("canvas")}function b(L,R,st){let pt=1;const St=qt(L);if((St.width>st||St.height>st)&&(pt=st/Math.max(St.width,St.height)),pt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const gt=Math.floor(pt*St.width),jt=Math.floor(pt*St.height);x===void 0&&(x=E(gt,jt));const Ut=R?E(gt,jt):x;return Ut.width=gt,Ut.height=jt,Ut.getContext("2d").drawImage(L,0,0,gt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+gt+"x"+jt+")."),Ut}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),L;return L}function S(L){return L.generateMipmaps}function v(L){o.generateMipmap(L)}function O(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(L,R,st,pt,St=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let gt=R;if(R===o.RED&&(st===o.FLOAT&&(gt=o.R32F),st===o.HALF_FLOAT&&(gt=o.R16F),st===o.UNSIGNED_BYTE&&(gt=o.R8)),R===o.RED_INTEGER&&(st===o.UNSIGNED_BYTE&&(gt=o.R8UI),st===o.UNSIGNED_SHORT&&(gt=o.R16UI),st===o.UNSIGNED_INT&&(gt=o.R32UI),st===o.BYTE&&(gt=o.R8I),st===o.SHORT&&(gt=o.R16I),st===o.INT&&(gt=o.R32I)),R===o.RG&&(st===o.FLOAT&&(gt=o.RG32F),st===o.HALF_FLOAT&&(gt=o.RG16F),st===o.UNSIGNED_BYTE&&(gt=o.RG8)),R===o.RG_INTEGER&&(st===o.UNSIGNED_BYTE&&(gt=o.RG8UI),st===o.UNSIGNED_SHORT&&(gt=o.RG16UI),st===o.UNSIGNED_INT&&(gt=o.RG32UI),st===o.BYTE&&(gt=o.RG8I),st===o.SHORT&&(gt=o.RG16I),st===o.INT&&(gt=o.RG32I)),R===o.RGB_INTEGER&&(st===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),st===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),st===o.UNSIGNED_INT&&(gt=o.RGB32UI),st===o.BYTE&&(gt=o.RGB8I),st===o.SHORT&&(gt=o.RGB16I),st===o.INT&&(gt=o.RGB32I)),R===o.RGBA_INTEGER&&(st===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),st===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),st===o.UNSIGNED_INT&&(gt=o.RGBA32UI),st===o.BYTE&&(gt=o.RGBA8I),st===o.SHORT&&(gt=o.RGBA16I),st===o.INT&&(gt=o.RGBA32I)),R===o.RGB&&st===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),R===o.RGBA){const jt=St?Lc:Se.getTransfer(pt);st===o.FLOAT&&(gt=o.RGBA32F),st===o.HALF_FLOAT&&(gt=o.RGBA16F),st===o.UNSIGNED_BYTE&&(gt=jt===Ie?o.SRGB8_ALPHA8:o.RGBA8),st===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),st===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function U(L,R){let st;return L?R===null||R===Ms||R===Tr?st=o.DEPTH24_STENCIL8:R===aa?st=o.DEPTH32F_STENCIL8:R===zo&&(st=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ms||R===Tr?st=o.DEPTH_COMPONENT24:R===aa?st=o.DEPTH_COMPONENT32F:R===zo&&(st=o.DEPTH_COMPONENT16),st}function Q(L,R){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Si&&L.minFilter!==wi?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function F(L){const R=L.target;R.removeEventListener("dispose",F),G(R),R.isVideoTexture&&_.delete(R)}function z(L){const R=L.target;R.removeEventListener("dispose",z),C(R)}function G(L){const R=s.get(L);if(R.__webglInit===void 0)return;const st=L.source,pt=g.get(st);if(pt){const St=pt[R.__cacheKey];St.usedTimes--,St.usedTimes===0&&D(L),Object.keys(pt).length===0&&g.delete(st)}s.remove(L)}function D(L){const R=s.get(L);o.deleteTexture(R.__webglTexture);const st=L.source,pt=g.get(st);delete pt[R.__cacheKey],f.memory.textures--}function C(L){const R=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(R.__webglFramebuffer[pt]))for(let St=0;St<R.__webglFramebuffer[pt].length;St++)o.deleteFramebuffer(R.__webglFramebuffer[pt][St]);else o.deleteFramebuffer(R.__webglFramebuffer[pt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[pt])}else{if(Array.isArray(R.__webglFramebuffer))for(let pt=0;pt<R.__webglFramebuffer.length;pt++)o.deleteFramebuffer(R.__webglFramebuffer[pt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let pt=0;pt<R.__webglColorRenderbuffer.length;pt++)R.__webglColorRenderbuffer[pt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[pt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const st=L.textures;for(let pt=0,St=st.length;pt<St;pt++){const gt=s.get(st[pt]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),f.memory.textures--),s.remove(st[pt])}s.remove(L)}let I=0;function $(){I=0}function nt(){const L=I;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),I+=1,L}function ut(L){const R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function ct(L,R){const st=s.get(L);if(L.isVideoTexture&&Zt(L),L.isRenderTargetTexture===!1&&L.version>0&&st.__version!==L.version){const pt=L.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(st,L,R);return}}i.bindTexture(o.TEXTURE_2D,st.__webglTexture,o.TEXTURE0+R)}function B(L,R){const st=s.get(L);if(L.version>0&&st.__version!==L.version){J(st,L,R);return}i.bindTexture(o.TEXTURE_2D_ARRAY,st.__webglTexture,o.TEXTURE0+R)}function X(L,R){const st=s.get(L);if(L.version>0&&st.__version!==L.version){J(st,L,R);return}i.bindTexture(o.TEXTURE_3D,st.__webglTexture,o.TEXTURE0+R)}function Z(L,R){const st=s.get(L);if(L.version>0&&st.__version!==L.version){ht(st,L,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,st.__webglTexture,o.TEXTURE0+R)}const xt={[jh]:o.REPEAT,[xs]:o.CLAMP_TO_EDGE,[Xh]:o.MIRRORED_REPEAT},Et={[Si]:o.NEAREST,[hM]:o.NEAREST_MIPMAP_NEAREST,[Zl]:o.NEAREST_MIPMAP_LINEAR,[wi]:o.LINEAR,[Jf]:o.LINEAR_MIPMAP_NEAREST,[ys]:o.LINEAR_MIPMAP_LINEAR},P={[gM]:o.NEVER,[SM]:o.ALWAYS,[_M]:o.LESS,[q_]:o.LEQUAL,[vM]:o.EQUAL,[MM]:o.GEQUAL,[xM]:o.GREATER,[yM]:o.NOTEQUAL};function it(L,R){if(R.type===aa&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===wi||R.magFilter===Jf||R.magFilter===Zl||R.magFilter===ys||R.minFilter===wi||R.minFilter===Jf||R.minFilter===Zl||R.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,xt[R.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,xt[R.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,xt[R.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,Et[R.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,Et[R.minFilter]),R.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,P[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Si||R.minFilter!==Zl&&R.minFilter!==ys||R.type===aa&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const st=t.get("EXT_texture_filter_anisotropic");o.texParameterf(L,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function Mt(L,R){let st=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",F));const pt=R.source;let St=g.get(pt);St===void 0&&(St={},g.set(pt,St));const gt=ut(R);if(gt!==L.__cacheKey){St[gt]===void 0&&(St[gt]={texture:o.createTexture(),usedTimes:0},f.memory.textures++,st=!0),St[gt].usedTimes++;const jt=St[L.__cacheKey];jt!==void 0&&(St[L.__cacheKey].usedTimes--,jt.usedTimes===0&&D(R)),L.__cacheKey=gt,L.__webglTexture=St[gt].texture}return st}function J(L,R,st){let pt=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(pt=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(pt=o.TEXTURE_3D);const St=Mt(L,R),gt=R.source;i.bindTexture(pt,L.__webglTexture,o.TEXTURE0+st);const jt=s.get(gt);if(gt.version!==jt.__version||St===!0){i.activeTexture(o.TEXTURE0+st);const Ut=Se.getPrimaries(Se.workingColorSpace),zt=R.colorSpace===Ia?null:Se.getPrimaries(R.colorSpace),me=R.colorSpace===Ia||Ut===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let At=b(R.image,!1,l.maxTextureSize);At=Ce(R,At);const Pt=c.convert(R.format,R.colorSpace),Yt=c.convert(R.type);let Xt=N(R.internalFormat,Pt,Yt,R.colorSpace,R.isVideoTexture);it(pt,R);let Ot;const Jt=R.mipmaps,ae=R.isVideoTexture!==!0,Oe=jt.__version===void 0||St===!0,j=gt.dataReady,Rt=Q(R,At);if(R.isDepthTexture)Xt=U(R.format===Ar,R.type),Oe&&(ae?i.texStorage2D(o.TEXTURE_2D,1,Xt,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,Xt,At.width,At.height,0,Pt,Yt,null));else if(R.isDataTexture)if(Jt.length>0){ae&&Oe&&i.texStorage2D(o.TEXTURE_2D,Rt,Xt,Jt[0].width,Jt[0].height);for(let ft=0,vt=Jt.length;ft<vt;ft++)Ot=Jt[ft],ae?j&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Ot.width,Ot.height,Pt,Yt,Ot.data):i.texImage2D(o.TEXTURE_2D,ft,Xt,Ot.width,Ot.height,0,Pt,Yt,Ot.data);R.generateMipmaps=!1}else ae?(Oe&&i.texStorage2D(o.TEXTURE_2D,Rt,Xt,At.width,At.height),j&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,At.width,At.height,Pt,Yt,At.data)):i.texImage2D(o.TEXTURE_2D,0,Xt,At.width,At.height,0,Pt,Yt,At.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ae&&Oe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Xt,Jt[0].width,Jt[0].height,At.depth);for(let ft=0,vt=Jt.length;ft<vt;ft++)if(Ot=Jt[ft],R.format!==Mi)if(Pt!==null)if(ae){if(j)if(R.layerUpdates.size>0){const Ct=S_(Ot.width,Ot.height,R.format,R.type);for(const Nt of R.layerUpdates){const $t=Ot.data.subarray(Nt*Ct/Ot.data.BYTES_PER_ELEMENT,(Nt+1)*Ct/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,Nt,Ot.width,Ot.height,1,Pt,$t)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Ot.width,Ot.height,At.depth,Pt,Ot.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ft,Xt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?j&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Ot.width,Ot.height,At.depth,Pt,Yt,Ot.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ft,Xt,Ot.width,Ot.height,At.depth,0,Pt,Yt,Ot.data)}else{ae&&Oe&&i.texStorage2D(o.TEXTURE_2D,Rt,Xt,Jt[0].width,Jt[0].height);for(let ft=0,vt=Jt.length;ft<vt;ft++)Ot=Jt[ft],R.format!==Mi?Pt!==null?ae?j&&i.compressedTexSubImage2D(o.TEXTURE_2D,ft,0,0,Ot.width,Ot.height,Pt,Ot.data):i.compressedTexImage2D(o.TEXTURE_2D,ft,Xt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?j&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Ot.width,Ot.height,Pt,Yt,Ot.data):i.texImage2D(o.TEXTURE_2D,ft,Xt,Ot.width,Ot.height,0,Pt,Yt,Ot.data)}else if(R.isDataArrayTexture)if(ae){if(Oe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Xt,At.width,At.height,At.depth),j)if(R.layerUpdates.size>0){const ft=S_(At.width,At.height,R.format,R.type);for(const vt of R.layerUpdates){const Ct=At.data.subarray(vt*ft/At.data.BYTES_PER_ELEMENT,(vt+1)*ft/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,At.width,At.height,1,Pt,Yt,Ct)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Pt,Yt,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Xt,At.width,At.height,At.depth,0,Pt,Yt,At.data);else if(R.isData3DTexture)ae?(Oe&&i.texStorage3D(o.TEXTURE_3D,Rt,Xt,At.width,At.height,At.depth),j&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Pt,Yt,At.data)):i.texImage3D(o.TEXTURE_3D,0,Xt,At.width,At.height,At.depth,0,Pt,Yt,At.data);else if(R.isFramebufferTexture){if(Oe)if(ae)i.texStorage2D(o.TEXTURE_2D,Rt,Xt,At.width,At.height);else{let ft=At.width,vt=At.height;for(let Ct=0;Ct<Rt;Ct++)i.texImage2D(o.TEXTURE_2D,Ct,Xt,ft,vt,0,Pt,Yt,null),ft>>=1,vt>>=1}}else if(Jt.length>0){if(ae&&Oe){const ft=qt(Jt[0]);i.texStorage2D(o.TEXTURE_2D,Rt,Xt,ft.width,ft.height)}for(let ft=0,vt=Jt.length;ft<vt;ft++)Ot=Jt[ft],ae?j&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Pt,Yt,Ot):i.texImage2D(o.TEXTURE_2D,ft,Xt,Pt,Yt,Ot);R.generateMipmaps=!1}else if(ae){if(Oe){const ft=qt(At);i.texStorage2D(o.TEXTURE_2D,Rt,Xt,ft.width,ft.height)}j&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,Yt,At)}else i.texImage2D(o.TEXTURE_2D,0,Xt,Pt,Yt,At);S(R)&&v(pt),jt.__version=gt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function ht(L,R,st){if(R.image.length!==6)return;const pt=Mt(L,R),St=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+st);const gt=s.get(St);if(St.version!==gt.__version||pt===!0){i.activeTexture(o.TEXTURE0+st);const jt=Se.getPrimaries(Se.workingColorSpace),Ut=R.colorSpace===Ia?null:Se.getPrimaries(R.colorSpace),zt=R.colorSpace===Ia||jt===Ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const me=R.isCompressedTexture||R.image[0].isCompressedTexture,At=R.image[0]&&R.image[0].isDataTexture,Pt=[];for(let vt=0;vt<6;vt++)!me&&!At?Pt[vt]=b(R.image[vt],!0,l.maxCubemapSize):Pt[vt]=At?R.image[vt].image:R.image[vt],Pt[vt]=Ce(R,Pt[vt]);const Yt=Pt[0],Xt=c.convert(R.format,R.colorSpace),Ot=c.convert(R.type),Jt=N(R.internalFormat,Xt,Ot,R.colorSpace),ae=R.isVideoTexture!==!0,Oe=gt.__version===void 0||pt===!0,j=St.dataReady;let Rt=Q(R,Yt);it(o.TEXTURE_CUBE_MAP,R);let ft;if(me){ae&&Oe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,Jt,Yt.width,Yt.height);for(let vt=0;vt<6;vt++){ft=Pt[vt].mipmaps;for(let Ct=0;Ct<ft.length;Ct++){const Nt=ft[Ct];R.format!==Mi?Xt!==null?ae?j&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Nt.width,Nt.height,Xt,Nt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,Jt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Nt.width,Nt.height,Xt,Ot,Nt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,Jt,Nt.width,Nt.height,0,Xt,Ot,Nt.data)}}}else{if(ft=R.mipmaps,ae&&Oe){ft.length>0&&Rt++;const vt=qt(Pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,Jt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){ae?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Pt[vt].width,Pt[vt].height,Xt,Ot,Pt[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Jt,Pt[vt].width,Pt[vt].height,0,Xt,Ot,Pt[vt].data);for(let Ct=0;Ct<ft.length;Ct++){const $t=ft[Ct].image[vt].image;ae?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,$t.width,$t.height,Xt,Ot,$t.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,Jt,$t.width,$t.height,0,Xt,Ot,$t.data)}}else{ae?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Xt,Ot,Pt[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Jt,Xt,Ot,Pt[vt]);for(let Ct=0;Ct<ft.length;Ct++){const Nt=ft[Ct];ae?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,Xt,Ot,Nt.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,Jt,Xt,Ot,Nt.image[vt])}}}S(R)&&v(o.TEXTURE_CUBE_MAP),gt.__version=St.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function bt(L,R,st,pt,St,gt){const jt=c.convert(st.format,st.colorSpace),Ut=c.convert(st.type),zt=N(st.internalFormat,jt,Ut,st.colorSpace),me=s.get(R),At=s.get(st);if(At.__renderTarget=R,!me.__hasExternalTextures){const Pt=Math.max(1,R.width>>gt),Yt=Math.max(1,R.height>>gt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,gt,zt,Pt,Yt,R.depth,0,jt,Ut,null):i.texImage2D(St,gt,zt,Pt,Yt,0,jt,Ut,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),pe(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,pt,St,At.__webglTexture,0,ce(R)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,pt,St,At.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function yt(L,R,st){if(o.bindRenderbuffer(o.RENDERBUFFER,L),R.depthBuffer){const pt=R.depthTexture,St=pt&&pt.isDepthTexture?pt.type:null,gt=U(R.stencilBuffer,St),jt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=ce(R);pe(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ut,gt,R.width,R.height):st?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ut,gt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,gt,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,L)}else{const pt=R.textures;for(let St=0;St<pt.length;St++){const gt=pt[St],jt=c.convert(gt.format,gt.colorSpace),Ut=c.convert(gt.type),zt=N(gt.internalFormat,jt,Ut,gt.colorSpace),me=ce(R);st&&pe(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,me,zt,R.width,R.height):pe(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,me,zt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,zt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ht(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=s.get(R.depthTexture);pt.__renderTarget=R,(!pt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ct(R.depthTexture,0);const St=pt.__webglTexture,gt=ce(R);if(R.depthTexture.format===xr)pe(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(R.depthTexture.format===Ar)pe(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function It(L){const R=s.get(L),st=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){const pt=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),pt){const St=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,pt.removeEventListener("dispose",St)};pt.addEventListener("dispose",St),R.__depthDisposeCallback=St}R.__boundDepthTexture=pt}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");Ht(R.__webglFramebuffer,L)}else if(st){R.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[pt]),R.__webglDepthbuffer[pt]===void 0)R.__webglDepthbuffer[pt]=o.createRenderbuffer(),yt(R.__webglDepthbuffer[pt],L,!1);else{const St=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=R.__webglDepthbuffer[pt];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),yt(R.__webglDepthbuffer,L,!1);else{const pt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,St=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,St),o.framebufferRenderbuffer(o.FRAMEBUFFER,pt,o.RENDERBUFFER,St)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function ne(L,R,st){const pt=s.get(L);R!==void 0&&bt(pt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),st!==void 0&&It(L)}function Le(L){const R=L.texture,st=s.get(L),pt=s.get(R);L.addEventListener("dispose",z);const St=L.textures,gt=L.isWebGLCubeRenderTarget===!0,jt=St.length>1;if(jt||(pt.__webglTexture===void 0&&(pt.__webglTexture=o.createTexture()),pt.__version=R.version,f.memory.textures++),gt){st.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(R.mipmaps&&R.mipmaps.length>0){st.__webglFramebuffer[Ut]=[];for(let zt=0;zt<R.mipmaps.length;zt++)st.__webglFramebuffer[Ut][zt]=o.createFramebuffer()}else st.__webglFramebuffer[Ut]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){st.__webglFramebuffer=[];for(let Ut=0;Ut<R.mipmaps.length;Ut++)st.__webglFramebuffer[Ut]=o.createFramebuffer()}else st.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Ut=0,zt=St.length;Ut<zt;Ut++){const me=s.get(St[Ut]);me.__webglTexture===void 0&&(me.__webglTexture=o.createTexture(),f.memory.textures++)}if(L.samples>0&&pe(L)===!1){st.__webglMultisampledFramebuffer=o.createFramebuffer(),st.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let Ut=0;Ut<St.length;Ut++){const zt=St[Ut];st.__webglColorRenderbuffer[Ut]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,st.__webglColorRenderbuffer[Ut]);const me=c.convert(zt.format,zt.colorSpace),At=c.convert(zt.type),Pt=N(zt.internalFormat,me,At,zt.colorSpace,L.isXRRenderTarget===!0),Yt=ce(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,Pt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,st.__webglColorRenderbuffer[Ut])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(st.__webglDepthRenderbuffer=o.createRenderbuffer(),yt(st.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,pt.__webglTexture),it(o.TEXTURE_CUBE_MAP,R);for(let Ut=0;Ut<6;Ut++)if(R.mipmaps&&R.mipmaps.length>0)for(let zt=0;zt<R.mipmaps.length;zt++)bt(st.__webglFramebuffer[Ut][zt],L,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,zt);else bt(st.__webglFramebuffer[Ut],L,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);S(R)&&v(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(jt){for(let Ut=0,zt=St.length;Ut<zt;Ut++){const me=St[Ut],At=s.get(me);i.bindTexture(o.TEXTURE_2D,At.__webglTexture),it(o.TEXTURE_2D,me),bt(st.__webglFramebuffer,L,me,o.COLOR_ATTACHMENT0+Ut,o.TEXTURE_2D,0),S(me)&&v(o.TEXTURE_2D)}i.unbindTexture()}else{let Ut=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ut=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ut,pt.__webglTexture),it(Ut,R),R.mipmaps&&R.mipmaps.length>0)for(let zt=0;zt<R.mipmaps.length;zt++)bt(st.__webglFramebuffer[zt],L,R,o.COLOR_ATTACHMENT0,Ut,zt);else bt(st.__webglFramebuffer,L,R,o.COLOR_ATTACHMENT0,Ut,0);S(R)&&v(Ut),i.unbindTexture()}L.depthBuffer&&It(L)}function fe(L){const R=L.textures;for(let st=0,pt=R.length;st<pt;st++){const St=R[st];if(S(St)){const gt=O(L),jt=s.get(St).__webglTexture;i.bindTexture(gt,jt),v(gt),i.unbindTexture()}}}const ke=[],Y=[];function Sn(L){if(L.samples>0){if(pe(L)===!1){const R=L.textures,st=L.width,pt=L.height;let St=o.COLOR_BUFFER_BIT;const gt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=s.get(L),Ut=R.length>1;if(Ut)for(let zt=0;zt<R.length;zt++)i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let zt=0;zt<R.length;zt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Ut){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[zt]);const me=s.get(R[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,me,0)}o.blitFramebuffer(0,0,st,pt,0,0,st,pt,St,o.NEAREST),p===!0&&(ke.length=0,Y.length=0,ke.push(o.COLOR_ATTACHMENT0+zt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ke.push(gt),Y.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Y)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ke))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ut)for(let zt=0;zt<R.length;zt++){i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,jt.__webglColorRenderbuffer[zt]);const me=s.get(R[zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,me,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const R=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function ce(L){return Math.min(l.maxSamples,L.samples)}function pe(L){const R=s.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Zt(L){const R=f.render.frame;_.get(L)!==R&&(_.set(L,R),L.update())}function Ce(L,R){const st=L.colorSpace,pt=L.format,St=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||st!==Cr&&st!==Ia&&(Se.getTransfer(st)===Ie?(pt!==Mi||St!==oa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),R}function qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=nt,this.resetTextureUnits=$,this.setTexture2D=ct,this.setTexture2DArray=B,this.setTexture3D=X,this.setTextureCube=Z,this.rebindTextures=ne,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Sn,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=pe}function AT(o,t){function i(s,l=Ia){let c;const f=Se.getTransfer(l);if(s===oa)return o.UNSIGNED_BYTE;if(s===Ed)return o.UNSIGNED_SHORT_4_4_4_4;if(s===bd)return o.UNSIGNED_SHORT_5_5_5_1;if(s===F_)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===P_)return o.BYTE;if(s===B_)return o.SHORT;if(s===zo)return o.UNSIGNED_SHORT;if(s===Sd)return o.INT;if(s===Ms)return o.UNSIGNED_INT;if(s===aa)return o.FLOAT;if(s===Po)return o.HALF_FLOAT;if(s===I_)return o.ALPHA;if(s===H_)return o.RGB;if(s===Mi)return o.RGBA;if(s===G_)return o.LUMINANCE;if(s===V_)return o.LUMINANCE_ALPHA;if(s===xr)return o.DEPTH_COMPONENT;if(s===Ar)return o.DEPTH_STENCIL;if(s===k_)return o.RED;if(s===Td)return o.RED_INTEGER;if(s===j_)return o.RG;if(s===Ad)return o.RG_INTEGER;if(s===Rd)return o.RGBA_INTEGER;if(s===yc||s===Mc||s===Sc||s===Ec)if(f===Ie)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===yc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Mc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Sc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ec)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===yc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Mc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Sc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ec)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Wh||s===qh||s===Yh||s===Zh)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Wh)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===qh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Yh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Zh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Kh||s===Qh||s===Jh)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Kh||s===Qh)return f===Ie?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Jh)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===$h||s===td||s===ed||s===nd||s===id||s===ad||s===sd||s===rd||s===od||s===ld||s===cd||s===ud||s===fd||s===hd)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===$h)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===td)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===ed)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===nd)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===id)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ad)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===sd)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===rd)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===od)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ld)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===cd)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ud)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===fd)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===hd)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===bc||s===dd||s===pd)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===bc)return f===Ie?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===dd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===pd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===X_||s===md||s===gd||s===_d)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===bc)return c.COMPRESSED_RED_RGTC1_EXT;if(s===md)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===gd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===_d)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Tr?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}class RT extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Oo extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const CT={type:"move"};class Rh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,f=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){f=!0;for(const b of t.hand.values()){const S=i.getJointPose(b,s),v=this._getHandJoint(m,b);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}const _=m.joints["index-finger-tip"],x=m.joints["thumb-tip"],g=_.position.distanceTo(x.position),y=.02,E=.005;m.inputState.pinching&&g>y+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&g<=y-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(CT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new Oo;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const wT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class UT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){const l=new Gn,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new ja({vertexShader:wT,fragmentShader:DT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new In(new Io(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class NT extends wr{constructor(t,i){super();const s=this;let l=null,c=1,f=null,d="local-floor",p=1,m=null,_=null,x=null,g=null,y=null,E=null;const b=new UT,S=i.getContextAttributes();let v=null,O=null;const N=[],U=[],Q=new Ae;let F=null;const z=new ui;z.viewport=new Ke;const G=new ui;G.viewport=new Ke;const D=[z,G],C=new RT;let I=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ht=N[J];return ht===void 0&&(ht=new Rh,N[J]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(J){let ht=N[J];return ht===void 0&&(ht=new Rh,N[J]=ht),ht.getGripSpace()},this.getHand=function(J){let ht=N[J];return ht===void 0&&(ht=new Rh,N[J]=ht),ht.getHandSpace()};function nt(J){const ht=U.indexOf(J.inputSource);if(ht===-1)return;const bt=N[ht];bt!==void 0&&(bt.update(J.inputSource,J.frame,m||f),bt.dispatchEvent({type:J.type,data:J.inputSource}))}function ut(){l.removeEventListener("select",nt),l.removeEventListener("selectstart",nt),l.removeEventListener("selectend",nt),l.removeEventListener("squeeze",nt),l.removeEventListener("squeezestart",nt),l.removeEventListener("squeezeend",nt),l.removeEventListener("end",ut),l.removeEventListener("inputsourceschange",ct);for(let J=0;J<N.length;J++){const ht=U[J];ht!==null&&(U[J]=null,N[J].disconnect(ht))}I=null,$=null,b.reset(),t.setRenderTarget(v),y=null,g=null,x=null,l=null,O=null,Mt.stop(),s.isPresenting=!1,t.setPixelRatio(F),t.setSize(Q.width,Q.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){c=J,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(J){m=J},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return x},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(J){if(l=J,l!==null){if(v=t.getRenderTarget(),l.addEventListener("select",nt),l.addEventListener("selectstart",nt),l.addEventListener("selectend",nt),l.addEventListener("squeeze",nt),l.addEventListener("squeezestart",nt),l.addEventListener("squeezeend",nt),l.addEventListener("end",ut),l.addEventListener("inputsourceschange",ct),S.xrCompatible!==!0&&await i.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(Q),l.renderState.layers===void 0){const ht={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,ht),l.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),O=new Ss(y.framebufferWidth,y.framebufferHeight,{format:Mi,type:oa,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil})}else{let ht=null,bt=null,yt=null;S.depth&&(yt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ht=S.stencil?Ar:xr,bt=S.stencil?Tr:Ms);const Ht={colorFormat:i.RGBA8,depthFormat:yt,scaleFactor:c};x=new XRWebGLBinding(l,i),g=x.createProjectionLayer(Ht),l.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),O=new Ss(g.textureWidth,g.textureHeight,{format:Mi,type:oa,depthTexture:new ov(g.textureWidth,g.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await l.requestReferenceSpace(d),Mt.setContext(l),Mt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ct(J){for(let ht=0;ht<J.removed.length;ht++){const bt=J.removed[ht],yt=U.indexOf(bt);yt>=0&&(U[yt]=null,N[yt].disconnect(bt))}for(let ht=0;ht<J.added.length;ht++){const bt=J.added[ht];let yt=U.indexOf(bt);if(yt===-1){for(let It=0;It<N.length;It++)if(It>=U.length){U.push(bt),yt=It;break}else if(U[It]===null){U[It]=bt,yt=It;break}if(yt===-1)break}const Ht=N[yt];Ht&&Ht.connect(bt)}}const B=new k,X=new k;function Z(J,ht,bt){B.setFromMatrixPosition(ht.matrixWorld),X.setFromMatrixPosition(bt.matrixWorld);const yt=B.distanceTo(X),Ht=ht.projectionMatrix.elements,It=bt.projectionMatrix.elements,ne=Ht[14]/(Ht[10]-1),Le=Ht[14]/(Ht[10]+1),fe=(Ht[9]+1)/Ht[5],ke=(Ht[9]-1)/Ht[5],Y=(Ht[8]-1)/Ht[0],Sn=(It[8]+1)/It[0],ce=ne*Y,pe=ne*Sn,Zt=yt/(-Y+Sn),Ce=Zt*-Y;if(ht.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ce),J.translateZ(Zt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ht[10]===-1)J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const qt=ne+Zt,L=Le+Zt,R=ce-Ce,st=pe+(yt-Ce),pt=fe*Le/L*qt,St=ke*Le/L*qt;J.projectionMatrix.makePerspective(R,st,pt,St,qt,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function xt(J,ht){ht===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ht.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(l===null)return;let ht=J.near,bt=J.far;b.texture!==null&&(b.depthNear>0&&(ht=b.depthNear),b.depthFar>0&&(bt=b.depthFar)),C.near=G.near=z.near=ht,C.far=G.far=z.far=bt,(I!==C.near||$!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,$=C.far),z.layers.mask=J.layers.mask|2,G.layers.mask=J.layers.mask|4,C.layers.mask=z.layers.mask|G.layers.mask;const yt=J.parent,Ht=C.cameras;xt(C,yt);for(let It=0;It<Ht.length;It++)xt(Ht[It],yt);Ht.length===2?Z(C,z,G):C.projectionMatrix.copy(z.projectionMatrix),Et(J,C,yt)};function Et(J,ht,bt){bt===null?J.matrix.copy(ht.matrixWorld):(J.matrix.copy(bt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ht.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=vd*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(g===null&&y===null))return p},this.setFoveation=function(J){p=J,g!==null&&(g.fixedFoveation=J),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=J)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(C)};let P=null;function it(J,ht){if(_=ht.getViewerPose(m||f),E=ht,_!==null){const bt=_.views;y!==null&&(t.setRenderTargetFramebuffer(O,y.framebuffer),t.setRenderTarget(O));let yt=!1;bt.length!==C.cameras.length&&(C.cameras.length=0,yt=!0);for(let It=0;It<bt.length;It++){const ne=bt[It];let Le=null;if(y!==null)Le=y.getViewport(ne);else{const ke=x.getViewSubImage(g,ne);Le=ke.viewport,It===0&&(t.setRenderTargetTextures(O,ke.colorTexture,g.ignoreDepthValues?void 0:ke.depthStencilTexture),t.setRenderTarget(O))}let fe=D[It];fe===void 0&&(fe=new ui,fe.layers.enable(It),fe.viewport=new Ke,D[It]=fe),fe.matrix.fromArray(ne.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ne.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Le.x,Le.y,Le.width,Le.height),It===0&&(C.matrix.copy(fe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),yt===!0&&C.cameras.push(fe)}const Ht=l.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const It=x.getDepthInformation(bt[0]);It&&It.isValid&&It.texture&&b.init(t,It,l.renderState)}}for(let bt=0;bt<N.length;bt++){const yt=U[bt],Ht=N[bt];yt!==null&&Ht!==void 0&&Ht.update(yt,ht,m||f)}P&&P(J,ht),ht.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ht}),E=null}const Mt=new sv;Mt.setAnimationLoop(it),this.setAnimationLoop=function(J){P=J},this.dispose=function(){}}}const ps=new Ui,LT=new We;function OT(o,t){function i(S,v){S.matrixAutoUpdate===!0&&S.updateMatrix(),v.value.copy(S.matrix)}function s(S,v){v.color.getRGB(S.fogColor.value,nv(o)),v.isFog?(S.fogNear.value=v.near,S.fogFar.value=v.far):v.isFogExp2&&(S.fogDensity.value=v.density)}function l(S,v,O,N,U){v.isMeshBasicMaterial||v.isMeshLambertMaterial?c(S,v):v.isMeshToonMaterial?(c(S,v),x(S,v)):v.isMeshPhongMaterial?(c(S,v),_(S,v)):v.isMeshStandardMaterial?(c(S,v),g(S,v),v.isMeshPhysicalMaterial&&y(S,v,U)):v.isMeshMatcapMaterial?(c(S,v),E(S,v)):v.isMeshDepthMaterial?c(S,v):v.isMeshDistanceMaterial?(c(S,v),b(S,v)):v.isMeshNormalMaterial?c(S,v):v.isLineBasicMaterial?(f(S,v),v.isLineDashedMaterial&&d(S,v)):v.isPointsMaterial?p(S,v,O,N):v.isSpriteMaterial?m(S,v):v.isShadowMaterial?(S.color.value.copy(v.color),S.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(S,v){S.opacity.value=v.opacity,v.color&&S.diffuse.value.copy(v.color),v.emissive&&S.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(S.map.value=v.map,i(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.bumpMap&&(S.bumpMap.value=v.bumpMap,i(v.bumpMap,S.bumpMapTransform),S.bumpScale.value=v.bumpScale,v.side===Hn&&(S.bumpScale.value*=-1)),v.normalMap&&(S.normalMap.value=v.normalMap,i(v.normalMap,S.normalMapTransform),S.normalScale.value.copy(v.normalScale),v.side===Hn&&S.normalScale.value.negate()),v.displacementMap&&(S.displacementMap.value=v.displacementMap,i(v.displacementMap,S.displacementMapTransform),S.displacementScale.value=v.displacementScale,S.displacementBias.value=v.displacementBias),v.emissiveMap&&(S.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,S.emissiveMapTransform)),v.specularMap&&(S.specularMap.value=v.specularMap,i(v.specularMap,S.specularMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest);const O=t.get(v),N=O.envMap,U=O.envMapRotation;N&&(S.envMap.value=N,ps.copy(U),ps.x*=-1,ps.y*=-1,ps.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),S.envMapRotation.value.setFromMatrix4(LT.makeRotationFromEuler(ps)),S.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=v.reflectivity,S.ior.value=v.ior,S.refractionRatio.value=v.refractionRatio),v.lightMap&&(S.lightMap.value=v.lightMap,S.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,S.lightMapTransform)),v.aoMap&&(S.aoMap.value=v.aoMap,S.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,S.aoMapTransform))}function f(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,v.map&&(S.map.value=v.map,i(v.map,S.mapTransform))}function d(S,v){S.dashSize.value=v.dashSize,S.totalSize.value=v.dashSize+v.gapSize,S.scale.value=v.scale}function p(S,v,O,N){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.size.value=v.size*O,S.scale.value=N*.5,v.map&&(S.map.value=v.map,i(v.map,S.uvTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function m(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.rotation.value=v.rotation,v.map&&(S.map.value=v.map,i(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function _(S,v){S.specular.value.copy(v.specular),S.shininess.value=Math.max(v.shininess,1e-4)}function x(S,v){v.gradientMap&&(S.gradientMap.value=v.gradientMap)}function g(S,v){S.metalness.value=v.metalness,v.metalnessMap&&(S.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,S.metalnessMapTransform)),S.roughness.value=v.roughness,v.roughnessMap&&(S.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,S.roughnessMapTransform)),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)}function y(S,v,O){S.ior.value=v.ior,v.sheen>0&&(S.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),S.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(S.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,S.sheenColorMapTransform)),v.sheenRoughnessMap&&(S.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,S.sheenRoughnessMapTransform))),v.clearcoat>0&&(S.clearcoat.value=v.clearcoat,S.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(S.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,S.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(S.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Hn&&S.clearcoatNormalScale.value.negate())),v.dispersion>0&&(S.dispersion.value=v.dispersion),v.iridescence>0&&(S.iridescence.value=v.iridescence,S.iridescenceIOR.value=v.iridescenceIOR,S.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(S.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,S.iridescenceMapTransform)),v.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),v.transmission>0&&(S.transmission.value=v.transmission,S.transmissionSamplerMap.value=O.texture,S.transmissionSamplerSize.value.set(O.width,O.height),v.transmissionMap&&(S.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,S.transmissionMapTransform)),S.thickness.value=v.thickness,v.thicknessMap&&(S.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=v.attenuationDistance,S.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(S.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(S.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=v.specularIntensity,S.specularColor.value.copy(v.specularColor),v.specularColorMap&&(S.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,S.specularColorMapTransform)),v.specularIntensityMap&&(S.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,v){v.matcap&&(S.matcap.value=v.matcap)}function b(S,v){const O=t.get(v).light;S.referencePosition.value.setFromMatrixPosition(O.matrixWorld),S.nearDistance.value=O.shadow.camera.near,S.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function zT(o,t,i,s){let l={},c={},f=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,N){const U=N.program;s.uniformBlockBinding(O,U)}function m(O,N){let U=l[O.id];U===void 0&&(E(O),U=_(O),l[O.id]=U,O.addEventListener("dispose",S));const Q=N.program;s.updateUBOMapping(O,Q);const F=t.render.frame;c[O.id]!==F&&(g(O),c[O.id]=F)}function _(O){const N=x();O.__bindingPointIndex=N;const U=o.createBuffer(),Q=O.__size,F=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,Q,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,U),U}function x(){for(let O=0;O<d;O++)if(f.indexOf(O)===-1)return f.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(O){const N=l[O.id],U=O.uniforms,Q=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let F=0,z=U.length;F<z;F++){const G=Array.isArray(U[F])?U[F]:[U[F]];for(let D=0,C=G.length;D<C;D++){const I=G[D];if(y(I,F,D,Q)===!0){const $=I.__offset,nt=Array.isArray(I.value)?I.value:[I.value];let ut=0;for(let ct=0;ct<nt.length;ct++){const B=nt[ct],X=b(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,o.bufferSubData(o.UNIFORM_BUFFER,$+ut,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,ut),ut+=X.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,$,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(O,N,U,Q){const F=O.value,z=N+"_"+U;if(Q[z]===void 0)return typeof F=="number"||typeof F=="boolean"?Q[z]=F:Q[z]=F.clone(),!0;{const G=Q[z];if(typeof F=="number"||typeof F=="boolean"){if(G!==F)return Q[z]=F,!0}else if(G.equals(F)===!1)return G.copy(F),!0}return!1}function E(O){const N=O.uniforms;let U=0;const Q=16;for(let z=0,G=N.length;z<G;z++){const D=Array.isArray(N[z])?N[z]:[N[z]];for(let C=0,I=D.length;C<I;C++){const $=D[C],nt=Array.isArray($.value)?$.value:[$.value];for(let ut=0,ct=nt.length;ut<ct;ut++){const B=nt[ut],X=b(B),Z=U%Q,xt=Z%X.boundary,Et=Z+xt;U+=xt,Et!==0&&Q-Et<X.storage&&(U+=Q-Et),$.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=U,U+=X.storage}}}const F=U%Q;return F>0&&(U+=Q-F),O.__size=U,O.__cache={},this}function b(O){const N={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(N.boundary=4,N.storage=4):O.isVector2?(N.boundary=8,N.storage=8):O.isVector3||O.isColor?(N.boundary=16,N.storage=12):O.isVector4?(N.boundary=16,N.storage=16):O.isMatrix3?(N.boundary=48,N.storage=48):O.isMatrix4?(N.boundary=64,N.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),N}function S(O){const N=O.target;N.removeEventListener("dispose",S);const U=f.indexOf(N.__bindingPointIndex);f.splice(U,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function v(){for(const O in l)o.deleteBuffer(l[O]);f=[],l={},c={}}return{bind:p,update:m,dispose:v}}class PT{constructor(t={}){const{canvas:i=bM(),context:s=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:x=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let y;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=s.getContextAttributes().alpha}else y=f;const E=new Uint32Array(4),b=new Int32Array(4);let S=null,v=null;const O=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ci,this.toneMapping=Ga,this.toneMappingExposure=1;const U=this;let Q=!1,F=0,z=0,G=null,D=-1,C=null;const I=new Ke,$=new Ke;let nt=null;const ut=new ue(0);let ct=0,B=i.width,X=i.height,Z=1,xt=null,Et=null;const P=new Ke(0,0,B,X),it=new Ke(0,0,B,X);let Mt=!1;const J=new wd;let ht=!1,bt=!1;const yt=new We,Ht=new We,It=new k,ne=new Ke,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function ke(){return G===null?Z:1}let Y=s;function Sn(w,W){return i.getContext(w,W)}try{const w={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:x};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Md}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Ct,!1),i.addEventListener("webglcontextcreationerror",Nt,!1),Y===null){const W="webgl2";if(Y=Sn(W,w),Y===null)throw Sn(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ce,pe,Zt,Ce,qt,L,R,st,pt,St,gt,jt,Ut,zt,me,At,Pt,Yt,Xt,Ot,Jt,ae,Oe,j;function Rt(){ce=new GE(Y),ce.init(),ae=new AT(Y,ce),pe=new zE(Y,ce,t,ae),Zt=new ET(Y,ce),pe.reverseDepthBuffer&&g&&Zt.buffers.depth.setReversed(!0),Ce=new jE(Y),qt=new lT,L=new TT(Y,ce,Zt,qt,pe,ae,Ce),R=new BE(U),st=new HE(U),pt=new QM(Y),Oe=new LE(Y,pt),St=new VE(Y,pt,Ce,Oe),gt=new WE(Y,St,pt,Ce),Xt=new XE(Y,pe,L),At=new PE(qt),jt=new oT(U,R,st,ce,pe,Oe,At),Ut=new OT(U,qt),zt=new uT,me=new gT(ce),Yt=new NE(U,R,st,Zt,gt,y,p),Pt=new MT(U,gt,pe),j=new zT(Y,Ce,pe,Zt),Ot=new OE(Y,ce,Ce),Jt=new kE(Y,ce,Ce),Ce.programs=jt.programs,U.capabilities=pe,U.extensions=ce,U.properties=qt,U.renderLists=zt,U.shadowMap=Pt,U.state=Zt,U.info=Ce}Rt();const ft=new NT(U,Y);this.xr=ft,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const w=ce.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ce.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(w){w!==void 0&&(Z=w,this.setSize(B,X,!1))},this.getSize=function(w){return w.set(B,X)},this.setSize=function(w,W,ot=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,X=W,i.width=Math.floor(w*Z),i.height=Math.floor(W*Z),ot===!0&&(i.style.width=w+"px",i.style.height=W+"px"),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(B*Z,X*Z).floor()},this.setDrawingBufferSize=function(w,W,ot){B=w,X=W,Z=ot,i.width=Math.floor(w*ot),i.height=Math.floor(W*ot),this.setViewport(0,0,w,W)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(P)},this.setViewport=function(w,W,ot,rt){w.isVector4?P.set(w.x,w.y,w.z,w.w):P.set(w,W,ot,rt),Zt.viewport(I.copy(P).multiplyScalar(Z).round())},this.getScissor=function(w){return w.copy(it)},this.setScissor=function(w,W,ot,rt){w.isVector4?it.set(w.x,w.y,w.z,w.w):it.set(w,W,ot,rt),Zt.scissor($.copy(it).multiplyScalar(Z).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(w){Zt.setScissorTest(Mt=w)},this.setOpaqueSort=function(w){xt=w},this.setTransparentSort=function(w){Et=w},this.getClearColor=function(w){return w.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(w=!0,W=!0,ot=!0){let rt=0;if(w){let q=!1;if(G!==null){const Tt=G.texture.format;q=Tt===Rd||Tt===Ad||Tt===Td}if(q){const Tt=G.texture.type,wt=Tt===oa||Tt===Ms||Tt===zo||Tt===Tr||Tt===Ed||Tt===bd,Dt=Yt.getClearColor(),Gt=Yt.getClearAlpha(),te=Dt.r,Qt=Dt.g,Bt=Dt.b;wt?(E[0]=te,E[1]=Qt,E[2]=Bt,E[3]=Gt,Y.clearBufferuiv(Y.COLOR,0,E)):(b[0]=te,b[1]=Qt,b[2]=Bt,b[3]=Gt,Y.clearBufferiv(Y.COLOR,0,b))}else rt|=Y.COLOR_BUFFER_BIT}W&&(rt|=Y.DEPTH_BUFFER_BIT),ot&&(rt|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Ct,!1),i.removeEventListener("webglcontextcreationerror",Nt,!1),zt.dispose(),me.dispose(),qt.dispose(),R.dispose(),st.dispose(),gt.dispose(),Oe.dispose(),j.dispose(),jt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Nr),ft.removeEventListener("sessionend",Lr),Ei.stop()};function vt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Q=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),Q=!1;const w=Ce.autoReset,W=Pt.enabled,ot=Pt.autoUpdate,rt=Pt.needsUpdate,q=Pt.type;Rt(),Ce.autoReset=w,Pt.enabled=W,Pt.autoUpdate=ot,Pt.needsUpdate=rt,Pt.type=q}function Nt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $t(w){const W=w.target;W.removeEventListener("dispose",$t),je(W)}function je(w){rn(w),qt.remove(w)}function rn(w){const W=qt.get(w).programs;W!==void 0&&(W.forEach(function(ot){jt.releaseProgram(ot)}),w.isShaderMaterial&&jt.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,ot,rt,q,Tt){W===null&&(W=Le);const wt=q.isMesh&&q.matrixWorld.determinant()<0,Dt=zr(w,W,ot,rt,q);Zt.setMaterial(rt,wt);let Gt=ot.index,te=1;if(rt.wireframe===!0){if(Gt=St.getWireframeAttribute(ot),Gt===void 0)return;te=2}const Qt=ot.drawRange,Bt=ot.attributes.position;let ye=Qt.start*te,we=(Qt.start+Qt.count)*te;Tt!==null&&(ye=Math.max(ye,Tt.start*te),we=Math.min(we,(Tt.start+Tt.count)*te)),Gt!==null?(ye=Math.max(ye,0),we=Math.min(we,Gt.count)):Bt!=null&&(ye=Math.max(ye,0),we=Math.min(we,Bt.count));const ze=we-ye;if(ze<0||ze===1/0)return;Oe.setup(q,rt,Dt,ot,Gt);let En,ve=Ot;if(Gt!==null&&(En=pt.get(Gt),ve=Jt,ve.setIndex(En)),q.isMesh)rt.wireframe===!0?(Zt.setLineWidth(rt.wireframeLinewidth*ke()),ve.setMode(Y.LINES)):ve.setMode(Y.TRIANGLES);else if(q.isLine){let Vt=rt.linewidth;Vt===void 0&&(Vt=1),Zt.setLineWidth(Vt*ke()),q.isLineSegments?ve.setMode(Y.LINES):q.isLineLoop?ve.setMode(Y.LINE_LOOP):ve.setMode(Y.LINE_STRIP)}else q.isPoints?ve.setMode(Y.POINTS):q.isSprite&&ve.setMode(Y.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ve.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))ve.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Vt=q._multiDrawStarts,on=q._multiDrawCounts,ie=q._multiDrawCount,Dn=Gt?pt.get(Gt).bytesPerElement:1,la=qt.get(rt).currentProgram.getUniforms();for(let _n=0;_n<ie;_n++)la.setValue(Y,"_gl_DrawID",_n),ve.render(Vt[_n]/Dn,on[_n])}else if(q.isInstancedMesh)ve.renderInstances(ye,ze,q.count);else if(ot.isInstancedBufferGeometry){const Vt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,on=Math.min(ot.instanceCount,Vt);ve.renderInstances(ye,ze,on)}else ve.render(ye,ze)};function Me(w,W,ot){w.transparent===!0&&w.side===ia&&w.forceSinglePass===!1?(w.side=Hn,w.needsUpdate=!0,qe(w,W,ot),w.side=ka,w.needsUpdate=!0,qe(w,W,ot),w.side=ia):qe(w,W,ot)}this.compile=function(w,W,ot=null){ot===null&&(ot=w),v=me.get(ot),v.init(W),N.push(v),ot.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),w!==ot&&w.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();const rt=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Tt=q.material;if(Tt)if(Array.isArray(Tt))for(let wt=0;wt<Tt.length;wt++){const Dt=Tt[wt];Me(Dt,ot,q),rt.add(Dt)}else Me(Tt,ot,q),rt.add(Tt)}),N.pop(),v=null,rt},this.compileAsync=function(w,W,ot=null){const rt=this.compile(w,W,ot);return new Promise(q=>{function Tt(){if(rt.forEach(function(wt){qt.get(wt).currentProgram.isReady()&&rt.delete(wt)}),rt.size===0){q(w);return}setTimeout(Tt,10)}ce.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let mn=null;function fi(w){mn&&mn(w)}function Nr(){Ei.stop()}function Lr(){Ei.start()}const Ei=new sv;Ei.setAnimationLoop(fi),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(w){mn=w,ft.setAnimationLoop(w),w===null?Ei.stop():Ei.start()},ft.addEventListener("sessionstart",Nr),ft.addEventListener("sessionend",Lr),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(W),W=ft.getCamera()),w.isScene===!0&&w.onBeforeRender(U,w,W,G),v=me.get(w,N.length),v.init(W),N.push(v),Ht.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),J.setFromProjectionMatrix(Ht),bt=this.localClippingEnabled,ht=At.init(this.clippingPlanes,bt),S=zt.get(w,O.length),S.init(),O.push(S),ft.enabled===!0&&ft.isPresenting===!0){const Tt=U.xr.getDepthSensingMesh();Tt!==null&&Xa(Tt,W,-1/0,U.sortObjects)}Xa(w,W,0,U.sortObjects),S.finish(),U.sortObjects===!0&&S.sort(xt,Et),fe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,fe&&Yt.addToRenderList(S,w),this.info.render.frame++,ht===!0&&At.beginShadows();const ot=v.state.shadowsArray;Pt.render(ot,w,W),ht===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=S.opaque,q=S.transmissive;if(v.setupLights(),W.isArrayCamera){const Tt=W.cameras;if(q.length>0)for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Gt=Tt[wt];Or(rt,q,w,Gt)}fe&&Yt.render(w);for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Gt=Tt[wt];bs(S,w,Gt,Gt.viewport)}}else q.length>0&&Or(rt,q,w,W),fe&&Yt.render(w),bs(S,w,W);G!==null&&(L.updateMultisampleRenderTarget(G),L.updateRenderTargetMipmap(G)),w.isScene===!0&&w.onAfterRender(U,w,W),Oe.resetDefaultState(),D=-1,C=null,N.pop(),N.length>0?(v=N[N.length-1],ht===!0&&At.setGlobalState(U.clippingPlanes,v.state.camera)):v=null,O.pop(),O.length>0?S=O[O.length-1]:S=null};function Xa(w,W,ot,rt){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)ot=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){rt&&ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ht);const wt=gt.update(w),Dt=w.material;Dt.visible&&S.push(w,wt,Dt,ot,ne.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){const wt=gt.update(w),Dt=w.material;if(rt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ne.copy(w.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ne.copy(wt.boundingSphere.center)),ne.applyMatrix4(w.matrixWorld).applyMatrix4(Ht)),Array.isArray(Dt)){const Gt=wt.groups;for(let te=0,Qt=Gt.length;te<Qt;te++){const Bt=Gt[te],ye=Dt[Bt.materialIndex];ye&&ye.visible&&S.push(w,wt,ye,ot,ne.z,Bt)}}else Dt.visible&&S.push(w,wt,Dt,ot,ne.z,null)}}const Tt=w.children;for(let wt=0,Dt=Tt.length;wt<Dt;wt++)Xa(Tt[wt],W,ot,rt)}function bs(w,W,ot,rt){const q=w.opaque,Tt=w.transmissive,wt=w.transparent;v.setupLightsView(ot),ht===!0&&At.setGlobalState(U.clippingPlanes,ot),rt&&Zt.viewport(I.copy(rt)),q.length>0&&Wa(q,W,ot),Tt.length>0&&Wa(Tt,W,ot),wt.length>0&&Wa(wt,W,ot),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Or(w,W,ot,rt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[rt.id]===void 0&&(v.state.transmissionRenderTarget[rt.id]=new Ss(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Po:oa,minFilter:ys,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));const Tt=v.state.transmissionRenderTarget[rt.id],wt=rt.viewport||I;Tt.setSize(wt.z,wt.w);const Dt=U.getRenderTarget();U.setRenderTarget(Tt),U.getClearColor(ut),ct=U.getClearAlpha(),ct<1&&U.setClearColor(16777215,.5),U.clear(),fe&&Yt.render(ot);const Gt=U.toneMapping;U.toneMapping=Ga;const te=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),v.setupLightsView(rt),ht===!0&&At.setGlobalState(U.clippingPlanes,rt),Wa(w,ot,rt),L.updateMultisampleRenderTarget(Tt),L.updateRenderTargetMipmap(Tt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Bt=0,ye=W.length;Bt<ye;Bt++){const we=W[Bt],ze=we.object,En=we.geometry,ve=we.material,Vt=we.group;if(ve.side===ia&&ze.layers.test(rt.layers)){const on=ve.side;ve.side=Hn,ve.needsUpdate=!0,hi(ze,ot,rt,En,ve,Vt),ve.side=on,ve.needsUpdate=!0,Qt=!0}}Qt===!0&&(L.updateMultisampleRenderTarget(Tt),L.updateRenderTargetMipmap(Tt))}U.setRenderTarget(Dt),U.setClearColor(ut,ct),te!==void 0&&(rt.viewport=te),U.toneMapping=Gt}function Wa(w,W,ot){const rt=W.isScene===!0?W.overrideMaterial:null;for(let q=0,Tt=w.length;q<Tt;q++){const wt=w[q],Dt=wt.object,Gt=wt.geometry,te=rt===null?wt.material:rt,Qt=wt.group;Dt.layers.test(ot.layers)&&hi(Dt,W,ot,Gt,te,Qt)}}function hi(w,W,ot,rt,q,Tt){w.onBeforeRender(U,W,ot,rt,q,Tt),w.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(U,W,ot,rt,w,Tt),q.transparent===!0&&q.side===ia&&q.forceSinglePass===!1?(q.side=Hn,q.needsUpdate=!0,U.renderBufferDirect(ot,W,rt,q,w,Tt),q.side=ka,q.needsUpdate=!0,U.renderBufferDirect(ot,W,rt,q,w,Tt),q.side=ia):U.renderBufferDirect(ot,W,rt,q,w,Tt),w.onAfterRender(U,W,ot,rt,q,Tt)}function qe(w,W,ot){W.isScene!==!0&&(W=Le);const rt=qt.get(w),q=v.state.lights,Tt=v.state.shadowsArray,wt=q.state.version,Dt=jt.getParameters(w,q.state,Tt,W,ot),Gt=jt.getProgramCacheKey(Dt);let te=rt.programs;rt.environment=w.isMeshStandardMaterial?W.environment:null,rt.fog=W.fog,rt.envMap=(w.isMeshStandardMaterial?st:R).get(w.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,te===void 0&&(w.addEventListener("dispose",$t),te=new Map,rt.programs=te);let Qt=te.get(Gt);if(Qt!==void 0){if(rt.currentProgram===Qt&&rt.lightsStateVersion===wt)return Ni(w,Dt),Qt}else Dt.uniforms=jt.getUniforms(w),w.onBeforeCompile(Dt,U),Qt=jt.acquireProgram(Dt,Gt),te.set(Gt,Qt),rt.uniforms=Dt.uniforms;const Bt=rt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Bt.clippingPlanes=At.uniform),Ni(w,Dt),rt.needsLights=Hc(w),rt.lightsStateVersion=wt,rt.needsLights&&(Bt.ambientLightColor.value=q.state.ambient,Bt.lightProbe.value=q.state.probe,Bt.directionalLights.value=q.state.directional,Bt.directionalLightShadows.value=q.state.directionalShadow,Bt.spotLights.value=q.state.spot,Bt.spotLightShadows.value=q.state.spotShadow,Bt.rectAreaLights.value=q.state.rectArea,Bt.ltc_1.value=q.state.rectAreaLTC1,Bt.ltc_2.value=q.state.rectAreaLTC2,Bt.pointLights.value=q.state.point,Bt.pointLightShadows.value=q.state.pointShadow,Bt.hemisphereLights.value=q.state.hemi,Bt.directionalShadowMap.value=q.state.directionalShadowMap,Bt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Bt.spotShadowMap.value=q.state.spotShadowMap,Bt.spotLightMatrix.value=q.state.spotLightMatrix,Bt.spotLightMap.value=q.state.spotLightMap,Bt.pointShadowMap.value=q.state.pointShadowMap,Bt.pointShadowMatrix.value=q.state.pointShadowMatrix),rt.currentProgram=Qt,rt.uniformsList=null,Qt}function gn(w){if(w.uniformsList===null){const W=w.currentProgram.getUniforms();w.uniformsList=Tc.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function Ni(w,W){const ot=qt.get(w);ot.outputColorSpace=W.outputColorSpace,ot.batching=W.batching,ot.batchingColor=W.batchingColor,ot.instancing=W.instancing,ot.instancingColor=W.instancingColor,ot.instancingMorph=W.instancingMorph,ot.skinning=W.skinning,ot.morphTargets=W.morphTargets,ot.morphNormals=W.morphNormals,ot.morphColors=W.morphColors,ot.morphTargetsCount=W.morphTargetsCount,ot.numClippingPlanes=W.numClippingPlanes,ot.numIntersection=W.numClipIntersection,ot.vertexAlphas=W.vertexAlphas,ot.vertexTangents=W.vertexTangents,ot.toneMapping=W.toneMapping}function zr(w,W,ot,rt,q){W.isScene!==!0&&(W=Le),L.resetTextureUnits();const Tt=W.fog,wt=rt.isMeshStandardMaterial?W.environment:null,Dt=G===null?U.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Cr,Gt=(rt.isMeshStandardMaterial?st:R).get(rt.envMap||wt),te=rt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Qt=!!ot.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Bt=!!ot.morphAttributes.position,ye=!!ot.morphAttributes.normal,we=!!ot.morphAttributes.color;let ze=Ga;rt.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ze=U.toneMapping);const En=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ve=En!==void 0?En.length:0,Vt=qt.get(rt),on=v.state.lights;if(ht===!0&&(bt===!0||w!==C)){const bn=w===C&&rt.id===D;At.setState(rt,w,bn)}let ie=!1;rt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==on.state.version||Vt.outputColorSpace!==Dt||q.isBatchedMesh&&Vt.batching===!1||!q.isBatchedMesh&&Vt.batching===!0||q.isBatchedMesh&&Vt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Vt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Vt.instancing===!1||!q.isInstancedMesh&&Vt.instancing===!0||q.isSkinnedMesh&&Vt.skinning===!1||!q.isSkinnedMesh&&Vt.skinning===!0||q.isInstancedMesh&&Vt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Vt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Vt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Vt.instancingMorph===!1&&q.morphTexture!==null||Vt.envMap!==Gt||rt.fog===!0&&Vt.fog!==Tt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==At.numPlanes||Vt.numIntersection!==At.numIntersection)||Vt.vertexAlphas!==te||Vt.vertexTangents!==Qt||Vt.morphTargets!==Bt||Vt.morphNormals!==ye||Vt.morphColors!==we||Vt.toneMapping!==ze||Vt.morphTargetsCount!==ve)&&(ie=!0):(ie=!0,Vt.__version=rt.version);let Dn=Vt.currentProgram;ie===!0&&(Dn=qe(rt,W,q));let la=!1,_n=!1,ca=!1;const Re=Dn.getUniforms(),Jn=Vt.uniforms;if(Zt.useProgram(Dn.program)&&(la=!0,_n=!0,ca=!0),rt.id!==D&&(D=rt.id,_n=!0),la||C!==w){Zt.buffers.depth.getReversed()?(yt.copy(w.projectionMatrix),AM(yt),RM(yt),Re.setValue(Y,"projectionMatrix",yt)):Re.setValue(Y,"projectionMatrix",w.projectionMatrix),Re.setValue(Y,"viewMatrix",w.matrixWorldInverse);const di=Re.map.cameraPosition;di!==void 0&&di.setValue(Y,It.setFromMatrixPosition(w.matrixWorld)),pe.logarithmicDepthBuffer&&Re.setValue(Y,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Re.setValue(Y,"isOrthographic",w.isOrthographicCamera===!0),C!==w&&(C=w,_n=!0,ca=!0)}if(q.isSkinnedMesh){Re.setOptional(Y,q,"bindMatrix"),Re.setOptional(Y,q,"bindMatrixInverse");const bn=q.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Re.setValue(Y,"boneTexture",bn.boneTexture,L))}q.isBatchedMesh&&(Re.setOptional(Y,q,"batchingTexture"),Re.setValue(Y,"batchingTexture",q._matricesTexture,L),Re.setOptional(Y,q,"batchingIdTexture"),Re.setValue(Y,"batchingIdTexture",q._indirectTexture,L),Re.setOptional(Y,q,"batchingColorTexture"),q._colorsTexture!==null&&Re.setValue(Y,"batchingColorTexture",q._colorsTexture,L));const fn=ot.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&Xt.update(q,ot,Dn),(_n||Vt.receiveShadow!==q.receiveShadow)&&(Vt.receiveShadow=q.receiveShadow,Re.setValue(Y,"receiveShadow",q.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Jn.envMap.value=Gt,Jn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&W.environment!==null&&(Jn.envMapIntensity.value=W.environmentIntensity),_n&&(Re.setValue(Y,"toneMappingExposure",U.toneMappingExposure),Vt.needsLights&&Ic(Jn,ca),Tt&&rt.fog===!0&&Ut.refreshFogUniforms(Jn,Tt),Ut.refreshMaterialUniforms(Jn,rt,Z,X,v.state.transmissionRenderTarget[w.id]),Tc.upload(Y,gn(Vt),Jn,L)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Tc.upload(Y,gn(Vt),Jn,L),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Re.setValue(Y,"center",q.center),Re.setValue(Y,"modelViewMatrix",q.modelViewMatrix),Re.setValue(Y,"normalMatrix",q.normalMatrix),Re.setValue(Y,"modelMatrix",q.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const bn=rt.uniformsGroups;for(let di=0,$n=bn.length;di<$n;di++){const Li=bn[di];j.update(Li,Dn),j.bind(Li,Dn)}}return Dn}function Ic(w,W){w.ambientLightColor.needsUpdate=W,w.lightProbe.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function Hc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,W,ot){qt.get(w.texture).__webglTexture=W,qt.get(w.depthTexture).__webglTexture=ot;const rt=qt.get(w);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=ot===void 0,rt.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,W){const ot=qt.get(w);ot.__webglFramebuffer=W,ot.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,ot=0){G=w,F=W,z=ot;let rt=!0,q=null,Tt=!1,wt=!1;if(w){const Gt=qt.get(w);if(Gt.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer(Y.FRAMEBUFFER,null),rt=!1;else if(Gt.__webglFramebuffer===void 0)L.setupRenderTarget(w);else if(Gt.__hasExternalTextures)L.rebindTextures(w,qt.get(w.texture).__webglTexture,qt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Bt=w.depthTexture;if(Gt.__boundDepthTexture!==Bt){if(Bt!==null&&qt.has(Bt)&&(w.width!==Bt.image.width||w.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(w)}}const te=w.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(wt=!0);const Qt=qt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Qt[W])?q=Qt[W][ot]:q=Qt[W],Tt=!0):w.samples>0&&L.useMultisampledRTT(w)===!1?q=qt.get(w).__webglMultisampledFramebuffer:Array.isArray(Qt)?q=Qt[ot]:q=Qt,I.copy(w.viewport),$.copy(w.scissor),nt=w.scissorTest}else I.copy(P).multiplyScalar(Z).floor(),$.copy(it).multiplyScalar(Z).floor(),nt=Mt;if(Zt.bindFramebuffer(Y.FRAMEBUFFER,q)&&rt&&Zt.drawBuffers(w,q),Zt.viewport(I),Zt.scissor($),Zt.setScissorTest(nt),Tt){const Gt=qt.get(w.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+W,Gt.__webglTexture,ot)}else if(wt){const Gt=qt.get(w.texture),te=W||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Gt.__webglTexture,ot||0,te)}D=-1},this.readRenderTargetPixels=function(w,W,ot,rt,q,Tt,wt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){Zt.bindFramebuffer(Y.FRAMEBUFFER,Dt);try{const Gt=w.texture,te=Gt.format,Qt=Gt.type;if(!pe.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-rt&&ot>=0&&ot<=w.height-q&&Y.readPixels(W,ot,rt,q,ae.convert(te),ae.convert(Qt),Tt)}finally{const Gt=G!==null?qt.get(G).__webglFramebuffer:null;Zt.bindFramebuffer(Y.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(w,W,ot,rt,q,Tt,wt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){const Gt=w.texture,te=Gt.format,Qt=Gt.type;if(!pe.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=w.width-rt&&ot>=0&&ot<=w.height-q){Zt.bindFramebuffer(Y.FRAMEBUFFER,Dt);const Bt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Bt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Tt.byteLength,Y.STREAM_READ),Y.readPixels(W,ot,rt,q,ae.convert(te),ae.convert(Qt),0);const ye=G!==null?qt.get(G).__webglFramebuffer:null;Zt.bindFramebuffer(Y.FRAMEBUFFER,ye);const we=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await TM(Y,we,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Bt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Tt),Y.deleteBuffer(Bt),Y.deleteSync(we),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,W=null,ot=0){w.isTexture!==!0&&(No("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1]);const rt=Math.pow(2,-ot),q=Math.floor(w.image.width*rt),Tt=Math.floor(w.image.height*rt),wt=W!==null?W.x:0,Dt=W!==null?W.y:0;L.setTexture2D(w,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ot,0,0,wt,Dt,q,Tt),Zt.unbindTexture()},this.copyTextureToTexture=function(w,W,ot=null,rt=null,q=0){w.isTexture!==!0&&(No("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,w=arguments[1],W=arguments[2],q=arguments[3]||0,ot=null);let Tt,wt,Dt,Gt,te,Qt,Bt,ye,we;const ze=w.isCompressedTexture?w.mipmaps[q]:w.image;ot!==null?(Tt=ot.max.x-ot.min.x,wt=ot.max.y-ot.min.y,Dt=ot.isBox3?ot.max.z-ot.min.z:1,Gt=ot.min.x,te=ot.min.y,Qt=ot.isBox3?ot.min.z:0):(Tt=ze.width,wt=ze.height,Dt=ze.depth||1,Gt=0,te=0,Qt=0),rt!==null?(Bt=rt.x,ye=rt.y,we=rt.z):(Bt=0,ye=0,we=0);const En=ae.convert(W.format),ve=ae.convert(W.type);let Vt;W.isData3DTexture?(L.setTexture3D(W,0),Vt=Y.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(L.setTexture2DArray(W,0),Vt=Y.TEXTURE_2D_ARRAY):(L.setTexture2D(W,0),Vt=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,W.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,W.unpackAlignment);const on=Y.getParameter(Y.UNPACK_ROW_LENGTH),ie=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),Dn=Y.getParameter(Y.UNPACK_SKIP_PIXELS),la=Y.getParameter(Y.UNPACK_SKIP_ROWS),_n=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,ze.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ze.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Gt),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,te),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Qt);const ca=w.isDataArrayTexture||w.isData3DTexture,Re=W.isDataArrayTexture||W.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Jn=qt.get(w),fn=qt.get(W),bn=qt.get(Jn.__renderTarget),di=qt.get(fn.__renderTarget);Zt.bindFramebuffer(Y.READ_FRAMEBUFFER,bn.__webglFramebuffer),Zt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let $n=0;$n<Dt;$n++)ca&&Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,qt.get(w).__webglTexture,q,Qt+$n),w.isDepthTexture?(Re&&Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,qt.get(W).__webglTexture,q,we+$n),Y.blitFramebuffer(Gt,te,Tt,wt,Bt,ye,Tt,wt,Y.DEPTH_BUFFER_BIT,Y.NEAREST)):Re?Y.copyTexSubImage3D(Vt,q,Bt,ye,we+$n,Gt,te,Tt,wt):Y.copyTexSubImage2D(Vt,q,Bt,ye,we+$n,Gt,te,Tt,wt);Zt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Re?w.isDataTexture||w.isData3DTexture?Y.texSubImage3D(Vt,q,Bt,ye,we,Tt,wt,Dt,En,ve,ze.data):W.isCompressedArrayTexture?Y.compressedTexSubImage3D(Vt,q,Bt,ye,we,Tt,wt,Dt,En,ze.data):Y.texSubImage3D(Vt,q,Bt,ye,we,Tt,wt,Dt,En,ve,ze):w.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,q,Bt,ye,Tt,wt,En,ve,ze.data):w.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,q,Bt,ye,ze.width,ze.height,En,ze.data):Y.texSubImage2D(Y.TEXTURE_2D,q,Bt,ye,Tt,wt,En,ve,ze);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,on),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ie),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Dn),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,la),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,_n),q===0&&W.generateMipmaps&&Y.generateMipmap(Vt),Zt.unbindTexture()},this.copyTextureToTexture3D=function(w,W,ot=null,rt=null,q=0){return w.isTexture!==!0&&(No("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,rt=arguments[1]||null,w=arguments[2],W=arguments[3],q=arguments[4]||0),No('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,W,ot,rt,q)},this.initRenderTarget=function(w){qt.get(w).__webglFramebuffer===void 0&&L.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?L.setTextureCube(w,0):w.isData3DTexture?L.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?L.setTexture2DArray(w,0):L.setTexture2D(w,0),Zt.unbindTexture()},this.resetState=function(){F=0,z=0,G=null,Zt.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=Se._getDrawingBufferColorSpace(t),i.unpackColorSpace=Se._getUnpackColorSpace()}}class Ud{constructor(t,i=1,s=1e3){this.isFog=!0,this.name="",this.color=new ue(t),this.near=i,this.far=s}clone(){return new Ud(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class BT extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Pc extends Dr{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Cc=new k,wc=new k,E_=new We,Uo=new Q_,gc=new Oc,Ch=new k,b_=new k;class hv extends pn{constructor(t=new Qn,i=new Pc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)Cc.fromBufferAttribute(i,l-1),wc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Cc.distanceTo(wc);t.setAttribute("lineDistance",new sn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,f=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),gc.copy(s.boundingSphere),gc.applyMatrix4(l),gc.radius+=c,t.ray.intersectsSphere(gc)===!1)return;E_.copy(l).invert(),Uo.copy(t.ray).applyMatrix4(E_);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=this.isLineSegments?2:1,_=s.index,g=s.attributes.position;if(_!==null){const y=Math.max(0,f.start),E=Math.min(_.count,f.start+f.count);for(let b=y,S=E-1;b<S;b+=m){const v=_.getX(b),O=_.getX(b+1),N=_c(this,t,Uo,p,v,O);N&&i.push(N)}if(this.isLineLoop){const b=_.getX(E-1),S=_.getX(y),v=_c(this,t,Uo,p,b,S);v&&i.push(v)}}else{const y=Math.max(0,f.start),E=Math.min(g.count,f.start+f.count);for(let b=y,S=E-1;b<S;b+=m){const v=_c(this,t,Uo,p,b,b+1);v&&i.push(v)}if(this.isLineLoop){const b=_c(this,t,Uo,p,E-1,y);b&&i.push(b)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function _c(o,t,i,s,l,c){const f=o.geometry.attributes.position;if(Cc.fromBufferAttribute(f,l),wc.fromBufferAttribute(f,c),i.distanceSqToSegment(Cc,wc,Ch,b_)>s)return;Ch.applyMatrix4(o.matrixWorld);const p=t.ray.origin.distanceTo(Ch);if(!(p<t.near||p>t.far))return{distance:p,point:b_.clone().applyMatrix4(o.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:o}}const T_=new k,A_=new k;class dv extends hv{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)T_.fromBufferAttribute(i,l),A_.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+T_.distanceTo(A_);t.setAttribute("lineDistance",new sn(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bc extends Qn{constructor(t=1,i=1,s=1,l=32,c=1,f=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:f,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const _=[],x=[],g=[],y=[];let E=0;const b=[],S=s/2;let v=0;O(),f===!1&&(t>0&&N(!0),i>0&&N(!1)),this.setIndex(_),this.setAttribute("position",new sn(x,3)),this.setAttribute("normal",new sn(g,3)),this.setAttribute("uv",new sn(y,2));function O(){const U=new k,Q=new k;let F=0;const z=(i-t)/s;for(let G=0;G<=c;G++){const D=[],C=G/c,I=C*(i-t)+t;for(let $=0;$<=l;$++){const nt=$/l,ut=nt*p+d,ct=Math.sin(ut),B=Math.cos(ut);Q.x=I*ct,Q.y=-C*s+S,Q.z=I*B,x.push(Q.x,Q.y,Q.z),U.set(ct,z,B).normalize(),g.push(U.x,U.y,U.z),y.push(nt,1-C),D.push(E++)}b.push(D)}for(let G=0;G<l;G++)for(let D=0;D<c;D++){const C=b[D][G],I=b[D+1][G],$=b[D+1][G+1],nt=b[D][G+1];(t>0||D!==0)&&(_.push(C,I,nt),F+=3),(i>0||D!==c-1)&&(_.push(I,$,nt),F+=3)}m.addGroup(v,F,0),v+=F}function N(U){const Q=E,F=new Ae,z=new k;let G=0;const D=U===!0?t:i,C=U===!0?1:-1;for(let $=1;$<=l;$++)x.push(0,S*C,0),g.push(0,C,0),y.push(.5,.5),E++;const I=E;for(let $=0;$<=l;$++){const ut=$/l*p+d,ct=Math.cos(ut),B=Math.sin(ut);z.x=D*B,z.y=S*C,z.z=D*ct,x.push(z.x,z.y,z.z),g.push(0,C,0),F.x=ct*.5+.5,F.y=B*.5*C+.5,y.push(F.x,F.y),E++}for(let $=0;$<l;$++){const nt=Q+$,ut=I+$;U===!0?_.push(ut,ut+1,nt):_.push(ut+1,ut,nt),G+=3}m.addGroup(v,G,U===!0?1:2),v+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dc extends Qn{constructor(t=1,i=32,s=16,l=0,c=Math.PI*2,f=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:f,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(f+d,Math.PI);let m=0;const _=[],x=new k,g=new k,y=[],E=[],b=[],S=[];for(let v=0;v<=s;v++){const O=[],N=v/s;let U=0;v===0&&f===0?U=.5/i:v===s&&p===Math.PI&&(U=-.5/i);for(let Q=0;Q<=i;Q++){const F=Q/i;x.x=-t*Math.cos(l+F*c)*Math.sin(f+N*d),x.y=t*Math.cos(f+N*d),x.z=t*Math.sin(l+F*c)*Math.sin(f+N*d),E.push(x.x,x.y,x.z),g.copy(x).normalize(),b.push(g.x,g.y,g.z),S.push(F+U,1-N),O.push(m++)}_.push(O)}for(let v=0;v<s;v++)for(let O=0;O<i;O++){const N=_[v][O+1],U=_[v][O],Q=_[v+1][O],F=_[v+1][O+1];(v!==0||f>0)&&y.push(N,U,F),(v!==s-1||p<Math.PI)&&y.push(U,Q,F)}this.setIndex(y),this.setAttribute("position",new sn(E,3)),this.setAttribute("normal",new sn(b,3)),this.setAttribute("uv",new sn(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vc extends Dr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=W_,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class pv extends pn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const wh=new We,R_=new k,C_=new k;class FT{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wd,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;R_.setFromMatrixPosition(t.matrixWorld),i.position.copy(R_),C_.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(C_),i.updateMatrixWorld(),wh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class IT extends FT{constructor(){super(new rv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dh extends pv{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new IT}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class HT extends pv{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class GT extends dv{constructor(t=10,i=10,s=4473924,l=8947848){s=new ue(s),l=new ue(l);const c=i/2,f=t/i,d=t/2,p=[],m=[];for(let g=0,y=0,E=-d;g<=i;g++,E+=f){p.push(-d,0,E,d,0,E),p.push(E,0,-d,E,0,d);const b=g===c?s:l;b.toArray(m,y),y+=3,b.toArray(m,y),y+=3,b.toArray(m,y),y+=3,b.toArray(m,y),y+=3}const _=new Qn;_.setAttribute("position",new sn(p,3)),_.setAttribute("color",new sn(m,3));const x=new Pc({vertexColors:!0,toneMapped:!1});super(_,x),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const w_=new k;let xc,Uh;class VT extends pn{constructor(t=new k(0,0,1),i=new k(0,0,0),s=1,l=16776960,c=s*.2,f=c*.2){super(),this.type="ArrowHelper",xc===void 0&&(xc=new Qn,xc.setAttribute("position",new sn([0,0,0,0,1,0],3)),Uh=new Bc(0,.5,1,5,1),Uh.translate(0,-.5,0)),this.position.copy(i),this.line=new hv(xc,new Pc({color:l,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new In(Uh,new Cd({color:l,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(s,c,f)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{w_.set(t.z,0,-t.x).normalize();const i=Math.acos(t.y);this.quaternion.setFromAxisAngle(w_,i)}}setLength(t,i=t*.2,s=i*.2){this.line.scale.set(1,Math.max(1e-4,t-i),1),this.line.updateMatrix(),this.cone.scale.set(s,i,s),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class kT extends dv{constructor(t=1){const i=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],s=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],l=new Qn;l.setAttribute("position",new sn(i,3)),l.setAttribute("color",new sn(s,3));const c=new Pc({vertexColors:!0,toneMapped:!1});super(l,c),this.type="AxesHelper"}setColors(t,i,s){const l=new ue,c=this.geometry.attributes.color.array;return l.set(t),l.toArray(c,0),l.toArray(c,3),l.set(i),l.toArray(c,6),l.toArray(c,9),l.set(s),l.toArray(c,12),l.toArray(c,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Md}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Md);function jT({selectedObject:o,graspPlans:t,isDropping:i}){const s=Ne.useRef(null),l=Ne.useRef(null),c=Ne.useRef(null),f=Ne.useRef(null),d=Ne.useRef(null),p=Ne.useRef([]),m=Ne.useRef(null),[_,x]=Ne.useState("baseline");return Ne.useEffect(()=>{if(!s.current)return;const g=new BT;g.background=new ue(986900),g.fog=new Ud(986900,10,50),l.current=g;const y=new ui(50,s.current.clientWidth/s.current.clientHeight,.1,100);y.position.set(1,1,1.5),y.lookAt(0,0,0),f.current=y;const E=new PT({antialias:!0,alpha:!0});E.setSize(s.current.clientWidth,s.current.clientHeight),E.setPixelRatio(Math.min(window.devicePixelRatio,2)),E.shadowMap.enabled=!0,E.shadowMap.type=L_,s.current.appendChild(E.domElement),c.current=E;const b=new HT(6514417,.4);g.add(b);const S=new Dh(16777215,.8);S.position.set(2,3,2),S.castShadow=!0,S.shadow.mapSize.width=2048,S.shadow.mapSize.height=2048,g.add(S);const v=new Dh(9133302,.3);v.position.set(-2,1,-1),g.add(v);const O=new Dh(11032055,.4);O.position.set(0,2,-2),g.add(O);const N=new Io(5,5),U=new vc({color:1579035,roughness:.8,metalness:.2}),Q=new In(N,U);Q.rotation.x=-Math.PI/2,Q.receiveShadow=!0,g.add(Q);const F=new GT(5,20,4144966,2565930);F.material.opacity=.3,F.material.transparent=!0,g.add(F);const z=new kT(.3);z.position.set(-1.5,.01,-1.5),g.add(z);let G=0;const D=()=>{G+=.01,d.current&&!i&&(d.current.rotation.y=G*.3);const I=1.5;y.position.x=Math.cos(G*.1)*I*.3+I*.7,y.position.z=Math.sin(G*.1)*I*.3+I*.7,y.lookAt(0,.2,0),E.render(g,y),m.current=requestAnimationFrame(D)};D();const C=()=>{if(!s.current)return;const I=s.current.clientWidth,$=s.current.clientHeight;y.aspect=I/$,y.updateProjectionMatrix(),E.setSize(I,$)};return window.addEventListener("resize",C),()=>{window.removeEventListener("resize",C),m.current&&cancelAnimationFrame(m.current),s.current&&E.domElement&&s.current.removeChild(E.domElement),E.dispose()}},[]),Ne.useEffect(()=>{if(!l.current||!o)return;d.current&&(l.current.remove(d.current),d.current.geometry.dispose(),d.current.material.dispose());let g;const{type:y,size:E,radius:b,height:S}=o.geometry;y==="box"?g=new Va(E[0],E[1],E[2]):y==="cylinder"?g=new Bc(b,b,S,32):y==="sphere"?g=new Dc(b,32,32):g=new Va(.1,.1,.1);const v=new vc({color:new ue(o.color[0],o.color[1],o.color[2]),roughness:.5,metalness:.3}),O=new In(g,v);O.position.y=.3,O.castShadow=!0,O.receiveShadow=!0,d.current=O,l.current.add(O)},[o]),Ne.useEffect(()=>{if(!i||!d.current)return;const g=1.5,y=.15,E=500,b=Date.now(),S=()=>{const v=Date.now()-b,O=Math.min(v/E,1),N=O*O;if(d.current.position.y=g+(y-g)*N,d.current.rotation.x=N*Math.PI*2,d.current.rotation.z=N*Math.PI*1.5,O>=1){d.current.position.y=y,setTimeout(()=>{d.current&&(d.current.position.y=y+.03,setTimeout(()=>{d.current&&(d.current.position.y=y)},100))},50);return}requestAnimationFrame(S)};S()},[i]),Ne.useEffect(()=>{if(!l.current||!t||Object.keys(t).length===0){p.current.forEach(I=>{l.current.remove(I),I.geometry&&I.geometry.dispose(),I.material&&I.material.dispose()}),p.current=[];return}p.current.forEach(I=>{l.current.remove(I),I.geometry&&I.geometry.dispose(),I.material&&I.material.dispose()}),p.current=[];const g=t[_];if(!g||g.length===0)return;const y=g[0],E=new Oo,b=new Va(.02,.05,.03),S=new vc({color:6514417,emissive:6514417,emissiveIntensity:.3,transparent:!0,opacity:.8}),v=new In(b,S);v.position.x=y.width/2,E.add(v);const O=v.clone();O.position.x=-y.width/2,E.add(O);const N=new k(...y.approach).normalize(),U=new k(...y.position),Q=.2,F=11032055,z=new VT(N,U,Q,F,.05,.03);l.current.add(z),p.current.push(z),E.position.set(...y.position),E.lookAt(y.position[0]+y.approach[0],y.position[1]+y.approach[1],y.position[2]+y.approach[2]),l.current.add(E),p.current.push(E);const G=new Dc(.015,16,16),D=new vc({color:1096065,emissive:1096065,emissiveIntensity:.5}),C=new In(G,D);C.position.set(...y.position),l.current.add(C),p.current.push(C)},[t,_]),T.jsxs("div",{className:"scene3d-wrapper",children:[T.jsx("div",{ref:s,className:"scene3d-container"}),t&&Object.keys(t).length>0&&T.jsxs("div",{className:"grasp-selector",children:[T.jsx("label",{children:"Visualize Grasp:"}),T.jsxs("select",{value:_,onChange:g=>x(g.target.value),children:[T.jsx("option",{value:"baseline",children:"GraspNet Baseline"}),T.jsx("option",{value:"propertyConditioned",children:"Property-Conditioned"}),T.jsx("option",{value:"uncertaintyAware",children:"Uncertainty-Aware"})]})]}),T.jsxs("div",{className:"scene-info",children:[T.jsxs("div",{className:"info-item",children:[T.jsx("span",{className:"info-label",children:"Object:"}),T.jsx("span",{className:"info-value",children:(o==null?void 0:o.name)||"None"})]}),T.jsxs("div",{className:"info-item",children:[T.jsx("span",{className:"info-label",children:"Status:"}),T.jsx("span",{className:`info-value ${i?"dropping":""}`,children:i?"Dropping...":"Ready"})]})]})]})}function XT({predictedProperties:o,groundTruth:t,audioSpectrum:i,tactileData:s,onPlaySound:l,playingAudio:c}){if(!o)return T.jsxs("div",{className:"property-dashboard",children:[T.jsx("div",{className:"panel-header",children:T.jsx("h2",{children:"Property Predictions"})}),T.jsxs("div",{className:"empty-state",children:[T.jsxs("svg",{width:"64",height:"64",viewBox:"0 0 64 64",fill:"none",children:[T.jsx("circle",{cx:"32",cy:"32",r:"30",stroke:"currentColor",strokeWidth:"2",opacity:"0.2"}),T.jsx("path",{d:"M32 20V44M20 32H44",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}),T.jsx("p",{children:"Drop an object to see predictions"})]})]});const f=[{name:"Mass",predicted:o.mass,groundTruth:t.mass,unit:"kg",icon:"⚖️",color:"#6366f1"},{name:"Compliance",predicted:o.compliance,groundTruth:t.compliance,unit:"",range:[0,1],icon:"🔄",color:"#8b5cf6"},{name:"Friction",predicted:o.friction,groundTruth:t.friction,unit:"μ",icon:"📐",color:"#a855f7"},{name:"Fragility",predicted:o.fragility,groundTruth:t.fragility,unit:"",range:[0,1],icon:"💎",color:"#c026d3"}],d=(p,m)=>Math.abs(p-m)/Math.max(m,.01)*100;return T.jsxs("div",{className:"property-dashboard",children:[T.jsxs("div",{className:"panel-header",children:[T.jsx("h2",{children:"Property Predictions"}),T.jsxs("div",{className:"confidence-badge",style:{background:`linear-gradient(135deg,
            rgba(${o.confidence*99}, ${o.confidence*102}, 241, 0.2),
            rgba(${o.confidence*168}, ${o.confidence*85}, 247, 0.2)
          )`,borderColor:`rgba(${o.confidence*99}, ${o.confidence*102}, 241, 0.5)`},children:["Confidence: ",(o.confidence*100).toFixed(0),"%"]})]}),T.jsxs("div",{className:"dashboard-content",children:[T.jsx("div",{className:"property-grid",children:f.map(p=>{const m=d(p.predicted,p.groundTruth),_=m<20;return T.jsxs("div",{className:"property-card",children:[T.jsxs("div",{className:"property-header",children:[T.jsx("span",{className:"property-icon",children:p.icon}),T.jsx("span",{className:"property-name",children:p.name})]}),T.jsxs("div",{className:"property-values",children:[T.jsxs("div",{className:"value-row",children:[T.jsx("span",{className:"value-label",children:"Predicted:"}),T.jsxs("span",{className:"value-number",style:{color:p.color},children:[p.predicted.toFixed(2)," ",p.unit]})]}),T.jsxs("div",{className:"value-row",children:[T.jsx("span",{className:"value-label",children:"Ground Truth:"}),T.jsxs("span",{className:"value-number",children:[p.groundTruth.toFixed(2)," ",p.unit]})]}),T.jsxs("div",{className:"value-row",children:[T.jsx("span",{className:"value-label",children:"Error:"}),T.jsxs("span",{className:`value-number ${_?"good":"poor"}`,children:[m.toFixed(1),"%"]})]})]}),T.jsxs("div",{className:"property-bar",children:[T.jsx("div",{className:"bar-fill predicted",style:{width:`${p.predicted/(p.range?p.range[1]:Math.max(p.predicted,p.groundTruth)*1.2)*100}%`,background:p.color}}),T.jsx("div",{className:"bar-marker",style:{left:`${p.groundTruth/(p.range?p.range[1]:Math.max(p.predicted,p.groundTruth)*1.2)*100}%`}})]})]},p.name)})}),T.jsxs("div",{className:"com-visualization",children:[T.jsx("h3",{children:"Mass Distribution"}),T.jsx("div",{className:"com-grid",children:o.massDistribution.map((p,m)=>T.jsx("div",{className:"com-cell",style:{opacity:.3+p*.7,background:"linear-gradient(135deg, #6366f1, #8b5cf6)"},title:`Octant ${m+1}: ${(p*100).toFixed(1)}%`,children:T.jsxs("span",{children:[(p*100).toFixed(0),"%"]})},m))}),T.jsxs("div",{className:"com-info",children:[T.jsx("span",{children:"Center of Mass:"}),T.jsxs("span",{className:"com-coords",children:["[",o.centerOfMass.map(p=>p.toFixed(2)).join(", "),"]"]})]})]}),i&&T.jsxs("div",{className:"spectrum-section",children:[T.jsxs("div",{className:"section-header",children:[T.jsx("h3",{children:"Impact Audio Spectrum"}),T.jsx("button",{className:"play-button",onClick:l,disabled:c,children:c?"⏸️ Playing...":"▶️ Play Sound"})]}),T.jsx("div",{className:"spectrum-visualization",children:i.amplitudes.slice(0,50).map((p,m)=>{const _=Math.min(p*1e3,100);return T.jsx("div",{className:"spectrum-bar",style:{height:`${_}%`,background:`linear-gradient(180deg,
                        rgba(99, 102, 241, ${.3+_/200}),
                        rgba(168, 85, 247, ${.3+_/200})
                      )`}},m)})}),T.jsxs("div",{className:"spectrum-labels",children:[T.jsx("span",{children:"Low Freq"}),T.jsx("span",{children:"Mid Freq"}),T.jsx("span",{children:"High Freq"})]})]}),s&&T.jsxs("div",{className:"tactile-section",children:[T.jsx("h3",{children:"Tactile Contact Signature"}),T.jsx("div",{className:"tactile-chart",children:T.jsxs("svg",{viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[T.jsx("defs",{children:T.jsxs("linearGradient",{id:"forceGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[T.jsx("stop",{offset:"0%",stopColor:"#6366f1"}),T.jsx("stop",{offset:"100%",stopColor:"#a855f7"})]})}),T.jsx("path",{d:`M 0 100 ${s.forces.map((p,m)=>{const _=m/s.forces.length*300,x=100-p/Math.max(...s.forces)*80;return`L ${_} ${x}`}).join(" ")} L 300 100 Z`,fill:"url(#forceGradient)",opacity:"0.3"}),T.jsx("polyline",{points:s.forces.map((p,m)=>{const _=m/s.forces.length*300,x=100-p/Math.max(...s.forces)*80;return`${_},${x}`}).join(" "),fill:"none",stroke:"url(#forceGradient)",strokeWidth:"2"})]})}),T.jsxs("div",{className:"tactile-stats",children:[T.jsxs("div",{className:"stat",children:[T.jsx("span",{children:"Max Force:"}),T.jsxs("span",{children:[Math.max(...s.forces).toFixed(1)," N"]})]}),T.jsxs("div",{className:"stat",children:[T.jsx("span",{children:"Duration:"}),T.jsxs("span",{children:[s.duration.toFixed(3)," s"]})]}),T.jsxs("div",{className:"stat",children:[T.jsx("span",{children:"Contact Area:"}),T.jsxs("span",{children:[(s.contactArea*1e3).toFixed(1)," mm²"]})]})]})]})]})]})}class WT{constructor(t,i,s,l,c){this.position=t,this.orientation=i,this.width=s,this.force=l,this.approach=c,this.score=0}}class Fc{constructor(){this.name="GraspNet Baseline",this.description="Geometry-only grasp planning using point cloud features"}planGrasps(t){const{geometry:i,boundingBox:s}=t,l=this.generateGeometricCandidates(i,s);return l.forEach(c=>{c.score=this.scoreGeometric(c,i,s)}),l.sort((c,f)=>f.score-c.score),l.slice(0,10)}generateGeometricCandidates(t,i){const s=[],{center:l,size:c}=i,f=50;for(let d=0;d<f;d++){const p=Math.random()*Math.PI*2,m=Math.acos(2*Math.random()-1),_=Math.max(c.x,c.y,c.z)/2,x=l.x+_*Math.sin(m)*Math.cos(p),g=l.y+_*Math.sin(m)*Math.sin(p),y=l.z+_*Math.cos(m),E=new k(x-l.x,g-l.y,y-l.z).normalize(),b=this.computeGraspOrientation(E),S=50,v=Math.min(c.x,c.y,c.z)*1.2;s.push(new WT([x,g,y],b,v,S,[E.x,E.y,E.z]))}return s}scoreGeometric(t,i,s){let l=0;const c=this.evaluateAntipodalQuality(t,i);l+=c*30;const f=this.evaluateForceClosureBasic(t);l+=f*25;const d=this.evaluateApproach(t,s);l+=d*20;const p=this.evaluateStability(t,s);l+=p*15;const m=this.evaluateReachability(t);return l+=m*10,l}evaluateAntipodalQuality(t,i){const[s,l,c]=t.position,f=new k(...t.approach);return new k(s-f.x*t.width,l-f.y*t.width,c-f.z*t.width),Math.abs(f.dot(f))}evaluateForceClosureBasic(t){const i=new k(...t.approach);return .5+.5*Math.abs(i.dot(new k(0,-1,0)))}evaluateApproach(t,i){new k(...t.approach);const l=new k(...t.position).distanceTo(new k(i.center.x,i.center.y,i.center.z)),c=Math.max(i.size.x,i.size.y,i.size.z);return Math.min(l/c,1)}evaluateStability(t,i){const s=new k(...t.position),l=new k(i.center.x,i.center.y,i.center.z),c=s.distanceTo(l),f=Math.max(i.size.x,i.size.y,i.size.z);return 1-Math.min(c/f,1)}evaluateReachability(t){const[i,s,l]=t.position,c=Math.sqrt(i*i+l*l),f=Math.exp(-Math.abs(s-.5)/.3),d=Math.exp(-Math.abs(c-.6)/.4);return(f+d)/2}computeGraspOrientation(t){const i=new k(0,1,0),s=new k().crossVectors(t,i).normalize(),l=new k().crossVectors(s,t).normalize(),c=new We;c.makeBasis(s,l,t);const f=new Es().setFromRotationMatrix(c);return[f.x,f.y,f.z,f.w]}}class Nd{constructor(){this.name="Property-Conditioned",this.description="Adapts grip force based on inferred mass, fragility, and friction",this.baselinePlanner=new Fc}planGrasps(t,i,s={}){const{forceMargin:l=1.5,fragilityThreshold:c=.7}=s,f=this.baselinePlanner.generateGeometricCandidates(t.geometry,t.boundingBox);return f.forEach(d=>{const p=this.computeRequiredForce(i.mass,i.friction,i.centerOfMass,d),m=this.computeMaxSafeForce(i.fragility,i.compliance,t.boundingBox);d.force=Math.min(p*l,m),d.score=this.scoreWithProperties(d,t,i,p,m)}),f.sort((d,p)=>p.score-d.score),f.slice(0,10)}computeRequiredForce(t,i,s,l){const f=t*9.81,d=Math.max(i,.1),p=new k(...l.approach),m=new k(0,-1,0),_=Math.abs(p.dot(m)),x=new k(...l.position),g=new k(...s),E=1+x.distanceTo(g)*.5;return f*E/(2*d*Math.max(_,.1))}computeMaxSafeForce(t,i,s){const c=1-t*.8,f=1+i*.3,d=Math.max(s.size.x,s.size.y,s.size.z),p=Math.sqrt(d/.1),m=100*c*f*p;return Math.max(m,5)}scoreWithProperties(t,i,s,l,c){let f=this.baselinePlanner.scoreGeometric(t,i.geometry,i.boundingBox);const d=l<c?1:c/l;f*=d;const p=this.evaluateCOMAlignment(t,s.centerOfMass);f+=p*15;const m=s.fragility*(l/c);return f-=m*10,Math.max(f,0)}evaluateCOMAlignment(t,i){const s=new k(...t.position),l=new k(...i),c=s.distanceTo(l);return Math.exp(-c/.2)}}class mv{constructor(){this.name="Uncertainty-Aware",this.description="Triggers exploratory probing when property predictions are uncertain",this.propertyPlanner=new Nd,this.baselinePlanner=new Fc}planGrasps(t,i,s={}){const{confidenceThreshold:l=.7,explorationBonus:c=.3,conservativeFactor:f=.8}=s;return(i.confidence||.5)<l?this.planWithExploration(t,i,s):this.propertyPlanner.planGrasps(t,i,s)}planWithExploration(t,i,s){const{conservativeFactor:l=.8,explorationBonus:c=.3}=s,f=this.baselinePlanner.generateGeometricCandidates(t.geometry,t.boundingBox);return f.forEach(d=>{const p=this.propertyPlanner.computeRequiredForce(i.mass,i.friction,i.centerOfMass,d);d.force=p*l;const m=this.baselinePlanner.scoreGeometric(d,t.geometry,t.boundingBox),_=this.computeExplorationValue(d,i,t.boundingBox);d.score=m+_*c*100,d.exploratory=!0,d.probeSequence=this.generateProbeSequence(d,i)}),f.sort((d,p)=>p.score-d.score),f.slice(0,10)}computeExplorationValue(t,i,s){let l=0;const c=new k(...t.position),f=new k(s.center.x,s.center.y,s.center.z),d=c.distanceTo(f),p=Math.max(s.size.x,s.size.y,s.size.z),m=d/p;l+=m*.4;const _=new k(...t.approach),x=Math.abs(_.dot(new k(1,1,1).normalize()));l+=(1-x)*.3;const g=this.estimateCOMUncertainty(i.massDistribution);return l+=g*.3,l}estimateCOMUncertainty(t){return-t.reduce((s,l)=>s+(l>0?l*Math.log(l):0),0)/Math.log(8)}generateProbeSequence(t,i){const s=[];return s.push({type:"compliance_probe",force:5,duration:.5,measure:["contact_deformation","force_response"]}),s.push({type:"fragility_probe",force:15,duration:1,measure:["acoustic_emission","structural_integrity"]}),s.push({type:"dynamic_probe",forceProfile:[10,20,10,20],frequency:2,duration:2,measure:["slip_events","dynamic_friction","inertial_response"]}),s}updatePropertiesFromProbe(t,i){const s={...t};return i.forEach(l=>{switch(l.type){case"compliance_probe":const c=l.measured.contact_deformation,f=l.force,d=c/f;s.compliance=(t.compliance+d)/2;break;case"fragility_probe":const p=l.measured.acoustic_emission,m=Math.min(p/100,1);s.fragility=(t.fragility+m)/2;break;case"dynamic_probe":const x=.8-l.measured.slip_events*.1;s.friction=(t.friction+x)/2;break}}),s.confidence=Math.min(t.confidence+.2,.95),s}}class gv{static executeGrasp(t,i,s){var E;const l=s,c=this.computeActualRequiredForce(l,t),f=t.force>=c*.9,d=this.computeActualMaxSafeForce(l),p=t.force<=d*1.1,m=this.evaluateGeometricExecution(t,i),_=f&&p&&m>.6,x=Math.max(0,(t.force-d)/d),g=x>.2,y=t.exploratory?5+(((E=t.probeSequence)==null?void 0:E.length)||0)*2:1.5;return{success:_,damaged:g,graspTime:y,forceSufficient:f,forceSafe:p,geometricQuality:m,damageRisk:x}}static computeActualRequiredForce(t,i){const l=t.mass*9.81,c=t.friction,f=new k(...i.approach),d=new k(0,-1,0),p=Math.abs(f.dot(d));return l/(2*Math.max(c,.05)*Math.max(p,.1))}static computeActualMaxSafeForce(t){return 100*(1-t.fragility*.8)}static evaluateGeometricExecution(t,i){return .7+Math.random()*.3}}function qT({graspPlans:o,predictedProperties:t,groundTruth:i,selectedObject:s}){if(!o||Object.keys(o).length===0)return null;const c=[{key:"baseline",name:"GraspNet Baseline",description:"Geometry-only planning",color:"#6366f1"},{key:"propertyConditioned",name:"Property-Conditioned",description:"Adapts force based on properties",color:"#8b5cf6"},{key:"uncertaintyAware",name:"Uncertainty-Aware",description:"Exploratory when uncertain",color:"#a855f7"}].map(f=>{var _,x,g;const d=o[f.key];if(!d||d.length===0)return null;const p=d[0],m=gv.executeGrasp(p,{geometry:s.geometry,boundingBox:{center:{x:0,y:0,z:0},size:{x:((_=s.geometry.size)==null?void 0:_[0])||s.geometry.radius*2||.1,y:((x=s.geometry.size)==null?void 0:x[1])||s.geometry.radius*2||.1,z:((g=s.geometry.size)==null?void 0:g[2])||s.geometry.radius*2||.1}}},i);return{...f,grasp:p,execution:m,numCandidates:d.length}}).filter(Boolean);return T.jsxs("div",{className:"grasp-comparison",children:[T.jsxs("div",{className:"panel-header",children:[T.jsx("h2",{children:"Grasp Planner Comparison"}),T.jsxs("div",{className:"legend",children:[T.jsxs("div",{className:"legend-item",children:[T.jsx("div",{className:"legend-dot success"}),T.jsx("span",{children:"Success"})]}),T.jsxs("div",{className:"legend-item",children:[T.jsx("div",{className:"legend-dot damaged"}),T.jsx("span",{children:"Damaged"})]}),T.jsxs("div",{className:"legend-item",children:[T.jsx("div",{className:"legend-dot failed"}),T.jsx("span",{children:"Failed"})]})]})]}),T.jsxs("div",{className:"comparison-content",children:[T.jsx("div",{className:"planner-grid",children:c.map(f=>T.jsxs("div",{className:`planner-card ${f.execution.success?"success":f.execution.damaged?"damaged":"failed"}`,children:[T.jsxs("div",{className:"planner-header",style:{borderLeftColor:f.color},children:[T.jsxs("div",{children:[T.jsx("h3",{children:f.name}),T.jsx("p",{children:f.description})]}),T.jsx("div",{className:"status-indicator",style:{background:f.color},children:f.execution.success&&!f.execution.damaged?"✓":f.execution.damaged?"⚠":"✗"})]}),T.jsxs("div",{className:"metrics-grid",children:[T.jsxs("div",{className:"metric",children:[T.jsx("span",{className:"metric-label",children:"Grasp Quality"}),T.jsx("div",{className:"metric-bar-container",children:T.jsx("div",{className:"metric-bar",style:{width:`${f.grasp.score}%`,background:f.color}})}),T.jsxs("span",{className:"metric-value",children:[f.grasp.score.toFixed(1),"/100"]})]}),T.jsxs("div",{className:"metric",children:[T.jsx("span",{className:"metric-label",children:"Grip Force"}),T.jsx("div",{className:"metric-bar-container",children:T.jsx("div",{className:"metric-bar",style:{width:`${Math.min(f.grasp.force/100*100,100)}%`,background:f.color}})}),T.jsxs("span",{className:"metric-value",children:[f.grasp.force.toFixed(1)," N"]})]}),T.jsxs("div",{className:"metric",children:[T.jsx("span",{className:"metric-label",children:"Grasp Time"}),T.jsx("div",{className:"metric-bar-container",children:T.jsx("div",{className:"metric-bar",style:{width:`${Math.min(f.execution.graspTime/10*100,100)}%`,background:f.color}})}),T.jsxs("span",{className:"metric-value",children:[f.execution.graspTime.toFixed(2)," s"]})]}),T.jsxs("div",{className:"metric",children:[T.jsx("span",{className:"metric-label",children:"Damage Risk"}),T.jsx("div",{className:"metric-bar-container",children:T.jsx("div",{className:"metric-bar damage-bar",style:{width:`${f.execution.damageRisk*100}%`,background:f.execution.damageRisk>.5?"#ef4444":"#f59e0b"}})}),T.jsxs("span",{className:"metric-value",children:[(f.execution.damageRisk*100).toFixed(1),"%"]})]})]}),T.jsxs("div",{className:"execution-details",children:[T.jsxs("div",{className:"detail-row",children:[T.jsx("span",{children:"Force Sufficient:"}),T.jsx("span",{className:f.execution.forceSufficient?"pass":"fail",children:f.execution.forceSufficient?"✓ Yes":"✗ No"})]}),T.jsxs("div",{className:"detail-row",children:[T.jsx("span",{children:"Force Safe:"}),T.jsx("span",{className:f.execution.forceSafe?"pass":"fail",children:f.execution.forceSafe?"✓ Yes":"✗ No"})]}),T.jsxs("div",{className:"detail-row",children:[T.jsx("span",{children:"Geometric Quality:"}),T.jsxs("span",{children:[(f.execution.geometricQuality*100).toFixed(0),"%"]})]}),f.grasp.exploratory&&T.jsxs("div",{className:"detail-row exploratory",children:[T.jsx("span",{children:"Mode:"}),T.jsx("span",{children:"🔍 Exploratory"})]})]}),T.jsxs("div",{className:"grasp-details",children:[T.jsx("h4",{children:"Grasp Parameters"}),T.jsxs("div",{className:"params-grid",children:[T.jsxs("div",{className:"param",children:[T.jsx("span",{children:"Position:"}),T.jsxs("span",{className:"param-value",children:["[",f.grasp.position.map(d=>d.toFixed(2)).join(", "),"]"]})]}),T.jsxs("div",{className:"param",children:[T.jsx("span",{children:"Width:"}),T.jsxs("span",{className:"param-value",children:[(f.grasp.width*1e3).toFixed(0)," mm"]})]}),T.jsxs("div",{className:"param",children:[T.jsx("span",{children:"Candidates:"}),T.jsx("span",{className:"param-value",children:f.numCandidates})]})]})]})]},f.key))}),T.jsxs("div",{className:"summary-panel",children:[T.jsx("h3",{children:"Performance Summary"}),T.jsxs("div",{className:"summary-grid",children:[T.jsxs("div",{className:"summary-card",children:[T.jsx("div",{className:"summary-header",children:"Success Rate"}),T.jsx("div",{className:"summary-body",children:c.map(f=>T.jsxs("div",{className:"summary-row",children:[T.jsxs("span",{children:[f.name,":"]}),T.jsx("span",{className:f.execution.success&&!f.execution.damaged?"success":"failed",children:f.execution.success&&!f.execution.damaged?"100%":"0%"})]},f.key))})]}),T.jsxs("div",{className:"summary-card",children:[T.jsx("div",{className:"summary-header",children:"Avg Grasp Time"}),T.jsx("div",{className:"summary-body",children:c.map(f=>T.jsxs("div",{className:"summary-row",children:[T.jsxs("span",{children:[f.name,":"]}),T.jsxs("span",{children:[f.execution.graspTime.toFixed(2)," s"]})]},f.key))})]}),T.jsxs("div",{className:"summary-card",children:[T.jsx("div",{className:"summary-header",children:"Damage Assessment"}),T.jsx("div",{className:"summary-body",children:c.map(f=>T.jsxs("div",{className:"summary-row",children:[T.jsxs("span",{children:[f.name,":"]}),T.jsx("span",{className:f.execution.damaged?"damaged":"safe",children:f.execution.damaged?"Damaged":"Safe"})]},f.key))})]})]}),T.jsxs("div",{className:"insights",children:[T.jsx("h4",{children:"💡 Insights"}),T.jsxs("ul",{children:[t.confidence<.7&&T.jsx("li",{children:"Low confidence triggered exploratory behavior in Uncertainty-Aware planner"}),i.fragility>.7&&T.jsx("li",{children:"High fragility: Property-Conditioned planner reduced grip force to prevent damage"}),c.some(f=>!f.execution.forceSufficient)&&T.jsx("li",{children:"Some planners underestimated required grip force due to prediction errors"}),c.some(f=>f.execution.damaged)&&T.jsx("li",{children:"⚠ Damage detected: Property awareness is critical for fragile objects"}),c.every(f=>f.execution.success&&!f.execution.damaged)&&T.jsx("li",{children:"✅ All planners succeeded! Property predictions enabled safe grasping"})]})]})]})]})]})}const Mr=[{id:"wooden_box_small",name:"Small Wooden Box",category:"box",geometry:{type:"box",size:[.1,.08,.1]},color:[.6,.4,.2],groundTruth:{mass:.3,compliance:.15,friction:.7,fragility:.1,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"cardboard_box",name:"Cardboard Box",category:"box",geometry:{type:"box",size:[.15,.12,.15]},color:[.8,.7,.5],groundTruth:{mass:.1,compliance:.5,friction:.6,fragility:.4,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"metal_tin",name:"Metal Tin",category:"box",geometry:{type:"cylinder",radius:.06,height:.1},color:[.7,.7,.75],groundTruth:{mass:.4,compliance:.08,friction:.4,fragility:.15,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,-.02,0]}},{id:"plastic_container",name:"Plastic Container",category:"box",geometry:{type:"box",size:[.12,.08,.12]},color:[.3,.6,.8],groundTruth:{mass:.15,compliance:.35,friction:.5,fragility:.3,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"glass_box",name:"Glass Display Box",category:"box",geometry:{type:"box",size:[.1,.1,.1]},color:[.9,.95,1],groundTruth:{mass:.6,compliance:.02,friction:.3,fragility:.95,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"wooden_crate",name:"Wooden Crate",category:"box",geometry:{type:"box",size:[.2,.15,.2]},color:[.5,.35,.2],groundTruth:{mass:1.2,compliance:.2,friction:.75,fragility:.1,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"foam_box",name:"Foam Packaging Box",category:"box",geometry:{type:"box",size:[.15,.1,.15]},color:[.95,.95,.95],groundTruth:{mass:.02,compliance:.95,friction:.8,fragility:.05,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"steel_box",name:"Steel Box",category:"box",geometry:{type:"box",size:[.12,.08,.12]},color:[.6,.65,.7],groundTruth:{mass:2.5,compliance:.01,friction:.45,fragility:.02,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"bamboo_box",name:"Bamboo Box",category:"box",geometry:{type:"box",size:[.11,.09,.11]},color:[.7,.6,.4],groundTruth:{mass:.25,compliance:.25,friction:.65,fragility:.2,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"rubber_container",name:"Rubber Container",category:"box",geometry:{type:"box",size:[.13,.07,.13]},color:[.2,.2,.2],groundTruth:{mass:.35,compliance:.75,friction:.9,fragility:.05,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"glass_bottle",name:"Glass Bottle",category:"bottle",geometry:{type:"cylinder",radius:.04,height:.25},color:[.85,.95,.9],groundTruth:{mass:.3,compliance:.02,friction:.35,fragility:.95,massDistribution:[.05,.05,.05,.05,.2,.2,.2,.2],centerOfMass:[0,-.08,0]}},{id:"plastic_bottle",name:"Plastic Water Bottle",category:"bottle",geometry:{type:"cylinder",radius:.035,height:.22},color:[.9,.9,.95],groundTruth:{mass:.05,compliance:.4,friction:.5,fragility:.25,massDistribution:[.08,.08,.08,.08,.17,.17,.17,.17],centerOfMass:[0,-.05,0]}},{id:"metal_cylinder",name:"Metal Cylinder",category:"bottle",geometry:{type:"cylinder",radius:.05,height:.15},color:[.65,.7,.75],groundTruth:{mass:1.5,compliance:.01,friction:.4,fragility:.05,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"ceramic_vase",name:"Ceramic Vase",category:"bottle",geometry:{type:"cylinder",radius:.06,height:.2},color:[.95,.9,.85],groundTruth:{mass:.45,compliance:.05,friction:.6,fragility:.85,massDistribution:[.08,.08,.08,.08,.17,.17,.17,.17],centerOfMass:[0,-.06,0]}},{id:"aluminum_can",name:"Aluminum Can",category:"bottle",geometry:{type:"cylinder",radius:.033,height:.12},color:[.75,.75,.8],groundTruth:{mass:.015,compliance:.15,friction:.35,fragility:.3,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"wine_bottle",name:"Wine Bottle",category:"bottle",geometry:{type:"cylinder",radius:.038,height:.3},color:[.2,.4,.3],groundTruth:{mass:.5,compliance:.02,friction:.35,fragility:.9,massDistribution:[.03,.03,.03,.03,.22,.22,.22,.22],centerOfMass:[0,-.1,0]}},{id:"steel_pipe",name:"Steel Pipe Section",category:"bottle",geometry:{type:"cylinder",radius:.025,height:.3},color:[.55,.6,.65],groundTruth:{mass:.8,compliance:.005,friction:.45,fragility:.02,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"pvc_pipe",name:"PVC Pipe",category:"bottle",geometry:{type:"cylinder",radius:.03,height:.25},color:[.9,.9,.9],groundTruth:{mass:.12,compliance:.2,friction:.5,fragility:.15,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"wooden_cylinder",name:"Wooden Rolling Pin",category:"bottle",geometry:{type:"cylinder",radius:.04,height:.35},color:[.55,.4,.25],groundTruth:{mass:.4,compliance:.15,friction:.7,fragility:.1,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"spray_bottle",name:"Spray Bottle",category:"bottle",geometry:{type:"cylinder",radius:.045,height:.18},color:[.4,.7,.5],groundTruth:{mass:.25,compliance:.3,friction:.55,fragility:.35,massDistribution:[.1,.1,.1,.1,.15,.15,.15,.15],centerOfMass:[0,-.03,0]}},{id:"metal_wrench",name:"Metal Wrench",category:"tool",geometry:{type:"box",size:[.25,.03,.04]},color:[.6,.65,.7],groundTruth:{mass:.8,compliance:.01,friction:.5,fragility:.05,massDistribution:[.05,.05,.1,.1,.15,.15,.2,.2],centerOfMass:[.08,0,0]}},{id:"screwdriver",name:"Screwdriver",category:"tool",geometry:{type:"cylinder",radius:.015,height:.2},color:[.9,.3,.2],groundTruth:{mass:.15,compliance:.05,friction:.55,fragility:.1,massDistribution:[.15,.15,.15,.15,.1,.1,.1,.1],centerOfMass:[0,.04,0]}},{id:"hammer",name:"Hammer",category:"tool",geometry:{type:"box",size:[.15,.25,.04]},color:[.55,.6,.65],groundTruth:{mass:1.2,compliance:.02,friction:.6,fragility:.05,massDistribution:[.05,.05,.05,.05,.2,.2,.2,.2],centerOfMass:[0,.1,0]}},{id:"pliers",name:"Pliers",category:"tool",geometry:{type:"box",size:[.18,.08,.03]},color:[.5,.55,.6],groundTruth:{mass:.35,compliance:.03,friction:.55,fragility:.08,massDistribution:[.1,.1,.1,.1,.15,.15,.15,.15],centerOfMass:[.03,0,0]}},{id:"tape_measure",name:"Tape Measure",category:"tool",geometry:{type:"cylinder",radius:.035,height:.05},color:[.95,.8,.2],groundTruth:{mass:.18,compliance:.12,friction:.6,fragility:.2,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"utility_knife",name:"Utility Knife",category:"tool",geometry:{type:"box",size:[.15,.03,.02]},color:[.85,.7,.2],groundTruth:{mass:.08,compliance:.08,friction:.5,fragility:.15,massDistribution:[.15,.15,.15,.15,.1,.1,.1,.1],centerOfMass:[.03,0,0]}},{id:"wooden_mallet",name:"Wooden Mallet",category:"tool",geometry:{type:"box",size:[.12,.22,.08]},color:[.5,.35,.2],groundTruth:{mass:.6,compliance:.18,friction:.75,fragility:.12,massDistribution:[.08,.08,.08,.08,.17,.17,.17,.17],centerOfMass:[0,.06,0]}},{id:"allen_keys",name:"Allen Key Set",category:"tool",geometry:{type:"box",size:[.1,.05,.08]},color:[.6,.65,.7],groundTruth:{mass:.25,compliance:.02,friction:.45,fragility:.05,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"level_tool",name:"Spirit Level",category:"tool",geometry:{type:"box",size:[.3,.04,.04]},color:[.9,.85,.3],groundTruth:{mass:.4,compliance:.1,friction:.5,fragility:.3,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"drill_bit",name:"Drill Bit",category:"tool",geometry:{type:"cylinder",radius:.01,height:.15},color:[.5,.55,.6],groundTruth:{mass:.05,compliance:.005,friction:.4,fragility:.1,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"rubber_ball",name:"Rubber Ball",category:"soft",geometry:{type:"sphere",radius:.06},color:[.9,.2,.2],groundTruth:{mass:.15,compliance:.85,friction:.85,fragility:.02,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"foam_block",name:"Foam Block",category:"soft",geometry:{type:"box",size:[.1,.1,.1]},color:[.3,.6,.9],groundTruth:{mass:.02,compliance:.95,friction:.75,fragility:.01,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"sponge",name:"Kitchen Sponge",category:"soft",geometry:{type:"box",size:[.11,.06,.07]},color:[.95,.9,.3],groundTruth:{mass:.01,compliance:.98,friction:.9,fragility:.01,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"tennis_ball",name:"Tennis Ball",category:"soft",geometry:{type:"sphere",radius:.033},color:[.7,.95,.3],groundTruth:{mass:.058,compliance:.7,friction:.7,fragility:.05,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"stress_ball",name:"Stress Ball",category:"soft",geometry:{type:"sphere",radius:.05},color:[.5,.3,.8],groundTruth:{mass:.08,compliance:.92,friction:.8,fragility:.02,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"yoga_block",name:"Yoga Block",category:"soft",geometry:{type:"box",size:[.23,.15,.1]},color:[.4,.2,.6],groundTruth:{mass:.15,compliance:.65,friction:.85,fragility:.05,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"pillow",name:"Small Pillow",category:"soft",geometry:{type:"box",size:[.25,.08,.25]},color:[.95,.95,.95],groundTruth:{mass:.25,compliance:.88,friction:.7,fragility:.01,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"silicone_mat",name:"Silicone Mat (Rolled)",category:"soft",geometry:{type:"cylinder",radius:.04,height:.15},color:[.2,.7,.8],groundTruth:{mass:.4,compliance:.6,friction:.95,fragility:.02,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"bean_bag",name:"Small Bean Bag",category:"soft",geometry:{type:"sphere",radius:.08},color:[.8,.3,.3],groundTruth:{mass:.3,compliance:.75,friction:.8,fragility:.05,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,-.02,0]}},{id:"nerf_dart",name:"Nerf Dart",category:"soft",geometry:{type:"cylinder",radius:.01,height:.07},color:[.95,.5,.1],groundTruth:{mass:.001,compliance:.8,friction:.6,fragility:.1,massDistribution:[.15,.15,.15,.15,.1,.1,.1,.1],centerOfMass:[0,.02,0]}},{id:"glass_ornament",name:"Glass Ornament",category:"fragile",geometry:{type:"sphere",radius:.04},color:[.9,.95,1],groundTruth:{mass:.05,compliance:.01,friction:.25,fragility:.98,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"ceramic_egg",name:"Ceramic Egg",category:"fragile",geometry:{type:"sphere",radius:.03},color:[.95,.93,.9],groundTruth:{mass:.08,compliance:.03,friction:.55,fragility:.9,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"light_bulb",name:"Light Bulb",category:"fragile",geometry:{type:"sphere",radius:.03},color:[.95,.95,.85],groundTruth:{mass:.025,compliance:.02,friction:.3,fragility:.99,massDistribution:[.1,.1,.1,.1,.15,.15,.15,.15],centerOfMass:[0,-.01,0]}},{id:"porcelain_figurine",name:"Porcelain Figurine",category:"fragile",geometry:{type:"box",size:[.06,.12,.05]},color:[.98,.96,.94],groundTruth:{mass:.15,compliance:.02,friction:.5,fragility:.95,massDistribution:[.08,.08,.08,.08,.17,.17,.17,.17],centerOfMass:[0,-.03,0]}},{id:"crystal_glass",name:"Crystal Glass",category:"fragile",geometry:{type:"cylinder",radius:.04,height:.12},color:[.95,.98,1],groundTruth:{mass:.2,compliance:.01,friction:.3,fragility:.92,massDistribution:[.1,.1,.1,.1,.15,.15,.15,.15],centerOfMass:[0,-.03,0]}},{id:"china_cup",name:"China Teacup",category:"fragile",geometry:{type:"cylinder",radius:.045,height:.06},color:[1,.98,.96],groundTruth:{mass:.12,compliance:.03,friction:.5,fragility:.88,massDistribution:[.12,.12,.12,.12,.13,.13,.13,.13],centerOfMass:[0,-.02,0]}},{id:"mirror_tile",name:"Small Mirror Tile",category:"fragile",geometry:{type:"box",size:[.1,.005,.1]},color:[.85,.9,.95],groundTruth:{mass:.08,compliance:.01,friction:.25,fragility:.97,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"glass_coaster",name:"Glass Coaster",category:"fragile",geometry:{type:"cylinder",radius:.05,height:.008},color:[.9,.95,.98],groundTruth:{mass:.1,compliance:.01,friction:.35,fragility:.93,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"eggshell",name:"Decorated Eggshell",category:"fragile",geometry:{type:"sphere",radius:.025},color:[.95,.9,.85],groundTruth:{mass:.003,compliance:.05,friction:.4,fragility:1,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}},{id:"glass_marble",name:"Glass Marble",category:"fragile",geometry:{type:"sphere",radius:.015},color:[.3,.6,.9],groundTruth:{mass:.01,compliance:.005,friction:.2,fragility:.85,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}}];function YT(){return[...new Set(Mr.map(o=>o.category))]}function ZT(o=50){return[...Mr].sort(()=>Math.random()-.5).slice(0,Math.min(o,Mr.length))}class _v{constructor(){this.visionEncoder=this.initVisionEncoder(),this.audioEncoder=this.initAudioEncoder(),this.tactileEncoder=this.initTactileEncoder(),this.fusionLayer=this.initFusionLayer(),this.propertyDecoder=this.initPropertyDecoder()}initVisionEncoder(){return{conv1:{weights:this.randomWeights(64,3,7,7),bias:this.randomWeights(64)},conv2:{weights:this.randomWeights(128,64,5,5),bias:this.randomWeights(128)},conv3:{weights:this.randomWeights(256,128,3,3),bias:this.randomWeights(256)},fc:{weights:this.randomWeights(512,256),bias:this.randomWeights(512)}}}initAudioEncoder(){return{conv1:{weights:this.randomWeights(32,1,5,5),bias:this.randomWeights(32)},conv2:{weights:this.randomWeights(64,32,3,3),bias:this.randomWeights(64)},lstm:{weightsIh:this.randomWeights(256,64),weightsHh:this.randomWeights(256,256)},fc:{weights:this.randomWeights(512,256),bias:this.randomWeights(512)}}}initTactileEncoder(){return{fc1:{weights:this.randomWeights(128,32),bias:this.randomWeights(128)},fc2:{weights:this.randomWeights(256,128),bias:this.randomWeights(256)},fc3:{weights:this.randomWeights(512,256),bias:this.randomWeights(512)}}}initFusionLayer(){return{queryWeights:this.randomWeights(512,512),keyWeights:this.randomWeights(512,512),valueWeights:this.randomWeights(512,512),outputWeights:this.randomWeights(512,512)}}initPropertyDecoder(){return{fc1:{weights:this.randomWeights(256,512),bias:this.randomWeights(256)},fc2:{weights:this.randomWeights(128,256),bias:this.randomWeights(128)},massHead:{weights:this.randomWeights(1,128),bias:[0]},complianceHead:{weights:this.randomWeights(1,128),bias:[0]},frictionHead:{weights:this.randomWeights(1,128),bias:[0]},fragilityHead:{weights:this.randomWeights(1,128),bias:[0]},massDistHead:{weights:this.randomWeights(8,128),bias:this.randomWeights(8)}}}randomWeights(...t){const i=t.reduce((s,l)=>s*l,1);return Array.from({length:i},()=>(Math.random()-.5)*.2)}predict(t){const{visualFeatures:i,audioSpectrum:s,tactileSignature:l,noise:c=0}=t,f=this.encodeVision(i),d=this.encodeAudio(s),p=this.encodeTactile(l),m=this.fuseFeatures([f,d,p]),_=this.decodeProperties(m);c>0&&Object.keys(_).forEach(g=>{g!=="confidence"&&g!=="massDistribution"&&(_[g]+=(Math.random()-.5)*c)});const x=this.calculateConfidence([f,d,p]);return{..._,confidence:x}}encodeVision(t){const{color:i,geometry:s,texture:l}=t;let c=[...i,...s,...l];return c=this.relu(this.matmul(c,this.visionEncoder.fc.weights)),this.normalize(c)}encodeAudio(t){const{frequencies:i,amplitudes:s,duration:l}=t,c=this.computeSpectralCentroid(i,s),f=this.computeSpectralRolloff(i,s),d=this.computeSpectralFlux(s),p=this.computeZeroCrossingRate(s),m=[c/1e3,f/1e3,d*10,p,l/100,Math.log(Math.max(...s)+1e-8),...this.computeMFCC(i,s)];return this.normalize(m)}encodeTactile(t){const{forces:i,accelerations:s,contactArea:l,duration:c}=t,f=Math.max(...i),d=i.reduce((g,y)=>g+y,0)/i.length,p=this.variance(i),m=Math.max(...s.map(Math.abs)),_=this.computeImpulseDuration(i),x=[f/100,d/100,Math.sqrt(p)/100,m/1e3,l/1e3,c/100,_/100];return this.normalize(x)}fuseFeatures(t){const i=this.computeAttentionWeights(t);let s=new Array(512).fill(0);return t.forEach((l,c)=>{const f=this.padOrTruncate(l,512);for(let d=0;d<512;d++)s[d]+=f[d]*i[c]}),s}computeAttentionWeights(t){const s=t.map(c=>Math.sqrt(c.reduce((f,d)=>f+d*d,0))).map(c=>Math.exp(c)),l=s.reduce((c,f)=>c+f,0);return s.map(c=>c/l)}decodeProperties(t){const i=this.relu(this.fcLayer(t,this.propertyDecoder.fc1)),s=this.relu(this.fcLayer(i,this.propertyDecoder.fc2)),l=this.sigmoid(this.fcLayer(s,this.propertyDecoder.massHead)[0])*10,c=this.sigmoid(this.fcLayer(s,this.propertyDecoder.complianceHead)[0]),f=this.sigmoid(this.fcLayer(s,this.propertyDecoder.frictionHead)[0])*1.5,d=this.sigmoid(this.fcLayer(s,this.propertyDecoder.fragilityHead)[0]),p=this.softmax(this.fcLayer(s,this.propertyDecoder.massDistHead));return{mass:l,compliance:c,friction:f,fragility:d,massDistribution:p,centerOfMass:this.computeCenterOfMass(p)}}calculateConfidence(t){const i=t.map(d=>Math.sqrt(d.reduce((p,m)=>p+m*m,0))),s=i.reduce((d,p)=>d+p,0)/i.length,l=this.variance(i),c=1-Math.min(l/(s*s+1e-8),1),f=Math.tanh(s);return c*.6+f*.4}matmul(t,i){const s=i.length/t.length,l=new Array(s).fill(0);for(let c=0;c<s;c++)for(let f=0;f<t.length;f++)l[c]+=t[f]*i[c*t.length+f];return l}fcLayer(t,i){const{weights:s,bias:l}=i,c=l.length,f=t.length,d=[...l];for(let p=0;p<c;p++)for(let m=0;m<f;m++)d[p]+=t[m]*s[p*f+m];return d}relu(t){return t.map(i=>Math.max(0,i))}sigmoid(t){return 1/(1+Math.exp(-t))}softmax(t){const i=t.map(l=>Math.exp(l)),s=i.reduce((l,c)=>l+c,0);return i.map(l=>l/s)}normalize(t){const i=Math.sqrt(t.reduce((s,l)=>s+l*l,0));return t.map(s=>s/(i+1e-8))}padOrTruncate(t,i){return t.length>=i?t.slice(0,i):[...t,...new Array(i-t.length).fill(0)]}variance(t){const i=t.reduce((s,l)=>s+l,0)/t.length;return t.reduce((s,l)=>s+(l-i)**2,0)/t.length}computeSpectralCentroid(t,i){let s=0,l=0;for(let c=0;c<t.length;c++)s+=t[c]*i[c],l+=i[c];return s/(l+1e-8)}computeSpectralRolloff(t,i){const l=.85*i.reduce((f,d)=>f+d*d,0);let c=0;for(let f=0;f<i.length;f++)if(c+=i[f]*i[f],c>=l)return t[f];return t[t.length-1]}computeSpectralFlux(t){let i=0;for(let s=1;s<t.length;s++){const l=t[s]-t[s-1];i+=l*l}return Math.sqrt(i/t.length)}computeZeroCrossingRate(t){let i=0;for(let s=1;s<t.length;s++)(t[s]>=0&&t[s-1]<0||t[s]<0&&t[s-1]>=0)&&i++;return i/t.length}computeMFCC(t,i){const l=new Array(6).fill(0);for(let c=0;c<6;c++){for(let f=0;f<i.length;f++)l[c]+=i[f]*Math.cos(Math.PI*c*(f+.5)/i.length);l[c]=l[c]/Math.sqrt(i.length)}return l}computeImpulseDuration(t){const i=Math.max(...t)*.1;let s=0,l=t.length;for(let c=0;c<t.length;c++)if(t[c]>i){s=c;break}for(let c=t.length-1;c>=0;c--)if(t[c]>i){l=c;break}return l-s}computeCenterOfMass(t){const i=[[-1,-1,-1],[1,-1,-1],[-1,1,-1],[1,1,-1],[-1,-1,1],[1,-1,1],[-1,1,1],[1,1,1]],s=[0,0,0];for(let l=0;l<8;l++)for(let c=0;c<3;c++)s[c]+=t[l]*i[l][c];return s}}class vv{constructor(){this.audioContext=null,this.sampleRate=44100}initAudioContext(){return this.audioContext||(this.audioContext=new(window.AudioContext||window.webkitAudioContext)),this.audioContext}synthesizeImpact(t,i){const{mass:s,compliance:l,friction:c,fragility:f}=t,{velocity:d=2,angle:p=Math.PI/4,surfaceHardness:m=.5}=i,_=this.computeImpactForce(s,d,l,m),x=this.inferMaterialType(l,f),g=this.generateModes(s,l,x),y=this.synthesizeModalWaveform(g,_,l),E=this.computeSpectrum(y);return c<.5&&Math.abs(Math.cos(p))<.5&&this.addSlidingNoise(y,c,_),{waveform:y,spectrum:E,duration:y.length/this.sampleRate,impactForce:_,modes:g}}computeImpactForce(t,i,s,l){const c=(1-s)*l*1e6,f=Math.sqrt(t/c),d=t*i/f;return Math.min(d,1e4)}inferMaterialType(t,i){return i>.7?"glass":t>.7?"rubber":t<.3&&i<.3?"metal":t>.4&&i<.5?"wood":"plastic"}generateModes(t,i,s){const l=(1-i)*1e3,c=1/(2*Math.PI)*Math.sqrt(l/t),f=[],d=s==="metal"?12:s==="glass"?8:5,p=this.getMaterialParams(s);for(let m=0;m<d;m++){const _=p.modeRatios[m]||(m+1)**2,x=c*_,y=p.damping*(1+m*.3),E=p.baseAmplitude*Math.exp(-m*.4);f.push({frequency:Math.min(x,this.sampleRate/2-100),dampingRatio:y,amplitude:E})}return f}getMaterialParams(t){const i={metal:{modeRatios:[1,2.756,5.404,8.933,13.344,18.64,24.81,31.86,39.77,48.55,58.19,68.69],damping:.01,baseAmplitude:1},glass:{modeRatios:[1,2.2,4.1,6.8,10.2,14.3,19.1,24.6],damping:.02,baseAmplitude:.8},wood:{modeRatios:[1,2.3,4.5,7.2,10.5],damping:.05,baseAmplitude:.7},plastic:{modeRatios:[1,2.1,3.9,6.5,9.8],damping:.08,baseAmplitude:.6},rubber:{modeRatios:[1,1.8,3.2,5.1,7.5],damping:.15,baseAmplitude:.4}};return i[t]||i.plastic}synthesizeModalWaveform(t,i,s){const l=t.reduce((_,x)=>_+x.dampingRatio,0)/t.length,c=Math.min(2/l,3),f=Math.floor(c*this.sampleRate),d=new Float32Array(f);t.forEach(_=>{const{frequency:x,dampingRatio:g,amplitude:y}=_,E=2*Math.PI*x,b=E*Math.sqrt(1-g*g);for(let S=0;S<f;S++){const v=S/this.sampleRate,O=Math.exp(-g*E*v),N=Math.sin(b*v);d[S]+=y*i*O*N/1e3}});const p=Math.max(2,Math.floor(s*100));for(let _=0;_<Math.min(p,f);_++){const x=_/this.sampleRate,g=p/this.sampleRate,y=Math.sin(Math.PI*x/g);d[_]+=y*i*.1}const m=Math.max(...Array.from(d).map(Math.abs));if(m>0)for(let _=0;_<d.length;_++)d[_]/=m;return d}computeSpectrum(t){const i={frequencies:[],amplitudes:[]},s=256,l=this.sampleRate/2;for(let c=0;c<s;c++){const f=c/s*l;i.frequencies.push(f);let d=0,p=0;const m=Math.floor(t.length/512);for(let x=0;x<t.length;x+=m){const g=-2*Math.PI*f*(x/this.sampleRate);d+=t[x]*Math.cos(g),p+=t[x]*Math.sin(g)}const _=Math.sqrt(d*d+p*p)/t.length;i.amplitudes.push(_)}return i}addSlidingNoise(t,i,s){const l=(1-i)*s*.01;for(let c=0;c<t.length;c++){const f=(Math.random()-.5)*2,d=c/this.sampleRate,p=Math.exp(-d*5);t[c]+=f*l*p}}playSound(t,i=.5){const s=this.initAudioContext(),l=s.createBuffer(1,t.length,this.sampleRate);l.getChannelData(0).set(t);const f=s.createBufferSource();f.buffer=l;const d=s.createGain();return d.gain.value=Math.min(i,1),f.connect(d),d.connect(s.destination),f.start(),f}extractAudioFeatures(t){const{frequencies:i,amplitudes:s}=t;return{frequencies:i,amplitudes:s,duration:s.length/this.sampleRate}}}class xv{static simulateTactileContact(t,i){const{mass:s,compliance:l,friction:c}=t,{velocity:f,duration:d=.1,contactArea:p=.001}=i,m=100,_=new Array(m),x=new Array(m),g=s*f/d;for(let b=0;b<m;b++){const S=b/m*d,v=1-Math.exp(-S/(d*.2)),O=Math.exp(-(S-d*.2)/(d*.3)),N=v*O;_[b]=g*N;const U=-f/d*(1-S/d);x[b]=U+(Math.random()-.5)*U*.1}const y=l*10;for(let b=0;b<m;b++)_[b]+=(Math.random()-.5)*y;const E=(1-c)*5;for(let b=1;b<m-1;b++)_[b]+=Math.sin(b*E)*g*.05;return{forces:_,accelerations:x,contactArea:p,duration:d}}}class Uc{constructor(){this.gravity=new k(0,-9.81,0),this.groundLevel=0,this.restitution=.5,this.timestep=1/60}simulateDrop(t,i,s){const{mass:l,compliance:c,friction:f}=s,d=new k(0,i,0),p=new k(0,0,0),m=new k((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2),_=[],x=[];let g=0;const y=5;for(;g<y;){const E=this.gravity.clone();if(p.addScaledVector(E,this.timestep),d.addScaledVector(p,this.timestep),d.y<=this.groundLevel){const b=p.length(),S=Math.acos(Math.abs(p.y)/b);x.push({time:g,position:d.clone(),velocity:b,angle:S,normal:new k(0,1,0),angularVelocity:m.clone()});const v=this.computeRestitution(c,b);if(p.y=-p.y*v,p.x*=1-f*.5,p.z*=1-f*.5,m.multiplyScalar(1-f),d.y=this.groundLevel,Math.abs(p.y)<.01&&b<.1)break}_.push({time:g,position:d.clone(),velocity:p.clone(),angularVelocity:m.clone()}),g+=this.timestep}return{trajectory:_,impactData:x,finalPosition:d.clone(),finalOrientation:this.integrateAngularMotion(m,g)}}computeRestitution(t,i){const s=.3+(1-t)*.5,l=Math.exp(-i*.1);return Math.min(s*l,.9)}integrateAngularMotion(t,i){const s=t.clone().normalize(),l=t.length()*i,c=new Es;return c.setFromAxisAngle(s,l),c}simulateGraspLift(t,i,s,l=2){const{mass:c,centerOfMass:f,friction:d,compliance:p}=s,m=[];let _=0;const x=new k(...i.position),g=new k(...i.approach),y=x.clone(),E=x.clone().addScaledVector(g,-i.width),b=new k(...f);for(;_<l;){const S=c*9.81,v=b.clone().sub(y),O=b.clone().sub(E),N=v.length()*S*Math.sin(Math.PI/4),U=O.length()*S*Math.sin(Math.PI/4),Q=i.force,F=Q*d,z=S/2,G=z>F,D=Math.abs(N-U),C=Q*i.width*.5,I=D>C,$=!G&&!I;m.push({time:_,stable:$,slipping:G,rotating:I,gripForce:Q,requiredForce:z/d,torqueBalance:C-D}),_+=this.timestep}return{states:m,overallStability:m.filter(S=>S.stable).length/m.length,slipOccurred:m.some(S=>S.slipping),rotationOccurred:m.some(S=>S.rotating)}}static extractVisualFeatures(t,i){var y,E;const{size:s}=i,l=s.x*s.y*s.z,c=s.x/s.y,f=s.y/s.z,d=s.x/s.z,p=Math.cbrt(l)/Math.max(s.x,s.y,s.z),m=[.5,.5,.5],_=((E=(y=t.attributes)==null?void 0:y.position)==null?void 0:E.count)||0,x=Math.log(_+1)/10,g=[.5,.5,.5];return{color:[...m,p,l/1e3],geometry:[c,f,d,x,_/1e3],texture:[...g,.5]}}static computeGroundTruthProperties(t){const i={wooden_box:{mass:.5,compliance:.2,friction:.6,fragility:.1,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]},glass_bottle:{mass:.3,compliance:.05,friction:.4,fragility:.9,massDistribution:[.05,.05,.05,.05,.2,.2,.2,.2],centerOfMass:[0,-.3,0]},rubber_ball:{mass:.2,compliance:.9,friction:.8,fragility:.05,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]},metal_wrench:{mass:.8,compliance:.05,friction:.5,fragility:.1,massDistribution:[.05,.05,.1,.1,.15,.15,.2,.2],centerOfMass:[.2,0,0]},plastic_cup:{mass:.05,compliance:.4,friction:.5,fragility:.5,massDistribution:[.15,.15,.15,.15,.1,.1,.1,.1],centerOfMass:[0,-.1,0]},foam_cube:{mass:.02,compliance:.95,friction:.7,fragility:.01,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]},ceramic_mug:{mass:.4,compliance:.1,friction:.6,fragility:.8,massDistribution:[.1,.1,.1,.1,.15,.15,.15,.15],centerOfMass:[0,-.2,0]},steel_plate:{mass:1.2,compliance:.02,friction:.4,fragility:.05,massDistribution:[.125,.125,.125,.125,.125,.125,.125,.125],centerOfMass:[0,0,0]}};return i[t]||i.wooden_box}}const KT=new _v,D_=new vv,Nh={baseline:new Fc,propertyConditioned:new Nd,uncertaintyAware:new mv};function QT({sensorNoise:o,confidenceThreshold:t,forceMargin:i}){const[s,l]=Ne.useState(Mr[0]),[c,f]=Ne.useState(!1),[d,p]=Ne.useState(null),[m,_]=Ne.useState({}),[x,g]=Ne.useState(null),[y,E]=Ne.useState(null),[b,S]=Ne.useState("all"),[v,O]=Ne.useState(!1),N=["all",...YT()],U=G=>{l(G),p(null),_({}),g(null),E(null)},Q=async()=>{var X,Z,xt,Et,P,it;if(c)return;f(!0),p(null),_({});const C=new Uc().simulateDrop(s,1.5,s.groundTruth).impactData[0],I=D_.synthesizeImpact(s.groundTruth,{velocity:C.velocity,angle:C.angle,surfaceHardness:.8});g(I.spectrum);const $=xv.simulateTactileContact(s.groundTruth,{velocity:C.velocity,duration:.1,contactArea:.001});E($);const nt=Uc.extractVisualFeatures(s.geometry,{center:{x:0,y:0,z:0},size:{x:((X=s.geometry.size)==null?void 0:X[0])||s.geometry.radius*2||.1,y:((Z=s.geometry.size)==null?void 0:Z[1])||s.geometry.radius*2||.1,z:((xt=s.geometry.size)==null?void 0:xt[2])||s.geometry.radius*2||.1}}),ut=KT.predict({visualFeatures:nt,audioSpectrum:I.spectrum,tactileSignature:$,noise:o});p(ut);const ct={geometry:s.geometry,boundingBox:{center:{x:0,y:0,z:0},size:{x:((Et=s.geometry.size)==null?void 0:Et[0])||s.geometry.radius*2||.1,y:((P=s.geometry.size)==null?void 0:P[1])||s.geometry.radius*2||.1,z:((it=s.geometry.size)==null?void 0:it[2])||s.geometry.radius*2||.1}}},B={};B.baseline=Nh.baseline.planGrasps(ct),B.propertyConditioned=Nh.propertyConditioned.planGrasps(ct,ut,{forceMargin:i,fragilityThreshold:.7}),B.uncertaintyAware=Nh.uncertaintyAware.planGrasps(ct,ut,{confidenceThreshold:t,explorationBonus:.3,conservativeFactor:.8}),_(B),setTimeout(()=>f(!1),500)},F=()=>{if(!x||v)return;O(!0);const G=1.5,D=44100,C=Math.floor(G*D),I=new Float32Array(C);for(let $=0;$<C;$++){const nt=$/D;let ut=0;for(let ct=0;ct<Math.min(x.frequencies.length,20);ct++){const B=x.frequencies[ct],X=x.amplitudes[ct];ut+=X*Math.sin(2*Math.PI*B*nt)*Math.exp(-nt*3)}I[$]=ut*.1}D_.playSound(I,.3),setTimeout(()=>O(!1),G*1e3)},z=b==="all"?Mr:Mr.filter(G=>G.category===b);return T.jsxs("div",{className:"simulation-view",children:[T.jsxs("div",{className:"view-grid",children:[T.jsxs("div",{className:"panel scene-panel",children:[T.jsxs("div",{className:"panel-header",children:[T.jsx("h2",{children:"Interactive Scene"}),T.jsx("button",{className:`action-button ${c?"disabled":""}`,onClick:Q,disabled:c,children:c?T.jsxs(T.Fragment,{children:[T.jsx("div",{className:"spinner"}),"Simulating..."]}):T.jsxs(T.Fragment,{children:[T.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",children:T.jsx("path",{d:"M8 2L8 14M8 14L12 10M8 14L4 10"})}),"Drop Object"]})})]}),T.jsx("div",{className:"scene-container",children:T.jsx(jT,{selectedObject:s,graspPlans:m,isDropping:c})})]}),T.jsx("div",{className:"panel property-panel",children:T.jsx(XT,{predictedProperties:d,groundTruth:s.groundTruth,audioSpectrum:x,tactileData:y,onPlaySound:F,playingAudio:v})})]}),Object.keys(m).length>0&&T.jsx("div",{className:"panel grasp-comparison-panel",children:T.jsx(qT,{graspPlans:m,predictedProperties:d,groundTruth:s.groundTruth,selectedObject:s})}),T.jsxs("div",{className:"object-selector",children:[T.jsx("h3",{children:"Select Object"}),T.jsx("div",{className:"category-tabs",children:N.map(G=>T.jsx("button",{className:`category-tab ${b===G?"active":""}`,onClick:()=>S(G),children:G},G))}),T.jsx("div",{className:"object-grid",children:z.map(G=>T.jsxs("button",{className:`object-card ${s.id===G.id?"selected":""}`,onClick:()=>U(G),children:[T.jsx("div",{className:"object-preview",style:{background:`linear-gradient(135deg,
                  rgb(${G.color[0]*255}, ${G.color[1]*255}, ${G.color[2]*255}),
                  rgb(${G.color[0]*200}, ${G.color[1]*200}, ${G.color[2]*200})
                )`}}),T.jsxs("div",{className:"object-info",children:[T.jsx("div",{className:"object-name",children:G.name}),T.jsxs("div",{className:"object-stats",children:[T.jsxs("span",{children:["Mass: ",G.groundTruth.mass.toFixed(2),"kg"]}),T.jsxs("span",{children:["Fragility: ",(G.groundTruth.fragility*100).toFixed(0),"%"]})]})]})]},G.id))})]})]})}const JT=new _v,$T=new vv,tA={baseline:new Fc,propertyConditioned:new Nd,uncertaintyAware:new mv};function eA({sensorNoise:o,confidenceThreshold:t,forceMargin:i}){const[s,l]=Ne.useState(!1),[c,f]=Ne.useState(0),[d,p]=Ne.useState(null),[m,_]=Ne.useState(50),x=async()=>{var b,S,v,O,N,U;l(!0),f(0),p(null);const g=ZT(m),y={baseline:{successes:0,damages:0,totalTime:0,failures:[]},propertyConditioned:{successes:0,damages:0,totalTime:0,failures:[]},uncertaintyAware:{successes:0,damages:0,totalTime:0,failures:[]}};for(let Q=0;Q<g.length;Q++){const F=g[Q],D=new Uc().simulateDrop(F,1.5,F.groundTruth).impactData[0],C=$T.synthesizeImpact(F.groundTruth,{velocity:D.velocity,angle:D.angle,surfaceHardness:.8}),I=xv.simulateTactileContact(F.groundTruth,{velocity:D.velocity,duration:.1,contactArea:.001}),$=Uc.extractVisualFeatures(F.geometry,{center:{x:0,y:0,z:0},size:{x:((b=F.geometry.size)==null?void 0:b[0])||F.geometry.radius*2||.1,y:((S=F.geometry.size)==null?void 0:S[1])||F.geometry.radius*2||.1,z:((v=F.geometry.size)==null?void 0:v[2])||F.geometry.radius*2||.1}}),nt=JT.predict({visualFeatures:$,audioSpectrum:C.spectrum,tactileSignature:I,noise:o}),ut={geometry:F.geometry,boundingBox:{center:{x:0,y:0,z:0},size:{x:((O=F.geometry.size)==null?void 0:O[0])||F.geometry.radius*2||.1,y:((N=F.geometry.size)==null?void 0:N[1])||F.geometry.radius*2||.1,z:((U=F.geometry.size)==null?void 0:U[2])||F.geometry.radius*2||.1}}};for(const[ct,B]of Object.entries(tA)){let X;if(ct==="baseline"?X=B.planGrasps(ut):ct==="propertyConditioned"?X=B.planGrasps(ut,nt,{forceMargin:i,fragilityThreshold:.7}):X=B.planGrasps(ut,nt,{confidenceThreshold:t,explorationBonus:.3}),X&&X.length>0){const Z=X[0],xt=gv.executeGrasp(Z,ut,F.groundTruth);xt.success&&!xt.damaged?y[ct].successes++:xt.damaged?y[ct].damages++:y[ct].failures.push(F.name),y[ct].totalTime+=xt.graspTime}}f((Q+1)/g.length*100),await new Promise(ct=>setTimeout(ct,0))}const E={};for(const[Q,F]of Object.entries(y)){const z=m;E[Q]={successRate:F.successes/z*100,damageRate:F.damages/z*100,failureRate:(z-F.successes-F.damages)/z*100,avgGraspTime:F.totalTime/z,failures:F.failures}}p(E),l(!1)};return T.jsxs("div",{className:"benchmark-view",children:[T.jsxs("div",{className:"benchmark-header",children:[T.jsxs("div",{children:[T.jsx("h2",{children:"Benchmark Mode"}),T.jsx("p",{children:"Compare grasp planner performance across diverse objects"})]}),T.jsxs("div",{className:"benchmark-controls",children:[T.jsxs("div",{className:"control-group",children:[T.jsxs("label",{children:[T.jsx("span",{children:"Number of Objects"}),T.jsx("span",{className:"value",children:m})]}),T.jsx("input",{type:"range",min:"10",max:"50",step:"5",value:m,onChange:g=>_(parseInt(g.target.value)),disabled:s})]}),T.jsx("button",{className:`run-button ${s?"running":""}`,onClick:x,disabled:s,children:s?T.jsxs(T.Fragment,{children:[T.jsx("div",{className:"spinner"}),"Running... ",c.toFixed(0),"%"]}):T.jsxs(T.Fragment,{children:[T.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",children:T.jsx("path",{d:"M4 3L12 8L4 13V3Z"})}),"Run Benchmark"]})})]})]}),s&&T.jsx("div",{className:"progress-bar",children:T.jsx("div",{className:"progress-fill",style:{width:`${c}%`}})}),d&&T.jsxs("div",{className:"results-section",children:[T.jsxs("div",{className:"result-card",children:[T.jsx("h3",{children:"Success Rate"}),T.jsx("div",{className:"chart-container",children:T.jsx("div",{className:"bar-chart",children:Object.entries(d).map(([g,y])=>T.jsxs("div",{className:"bar-group",children:[T.jsx("div",{className:"bar-label",children:g==="baseline"?"GraspNet":g==="propertyConditioned"?"Property":"Uncertainty"}),T.jsx("div",{className:"bar-wrapper",children:T.jsx("div",{className:"bar success",style:{height:`${y.successRate}%`},children:T.jsxs("span",{className:"bar-value",children:[y.successRate.toFixed(1),"%"]})})})]},g))})})]}),T.jsxs("div",{className:"result-card",children:[T.jsx("h3",{children:"Damage Rate (Lower is Better)"}),T.jsx("div",{className:"chart-container",children:T.jsx("div",{className:"bar-chart",children:Object.entries(d).map(([g,y])=>T.jsxs("div",{className:"bar-group",children:[T.jsx("div",{className:"bar-label",children:g==="baseline"?"GraspNet":g==="propertyConditioned"?"Property":"Uncertainty"}),T.jsx("div",{className:"bar-wrapper",children:T.jsx("div",{className:"bar damage",style:{height:`${Math.max(y.damageRate,2)}%`},children:T.jsxs("span",{className:"bar-value",children:[y.damageRate.toFixed(1),"%"]})})})]},g))})})]}),T.jsxs("div",{className:"result-card",children:[T.jsx("h3",{children:"Average Grasp Time"}),T.jsx("div",{className:"chart-container",children:T.jsx("div",{className:"bar-chart",children:Object.entries(d).map(([g,y])=>T.jsxs("div",{className:"bar-group",children:[T.jsx("div",{className:"bar-label",children:g==="baseline"?"GraspNet":g==="propertyConditioned"?"Property":"Uncertainty"}),T.jsx("div",{className:"bar-wrapper",children:T.jsx("div",{className:"bar time",style:{height:`${y.avgGraspTime/10*100}%`},children:T.jsxs("span",{className:"bar-value",children:[y.avgGraspTime.toFixed(2),"s"]})})})]},g))})})]}),T.jsxs("div",{className:"result-card full-width",children:[T.jsx("h3",{children:"Detailed Metrics"}),T.jsxs("table",{className:"metrics-table",children:[T.jsx("thead",{children:T.jsxs("tr",{children:[T.jsx("th",{children:"Planner"}),T.jsx("th",{children:"Success Rate"}),T.jsx("th",{children:"Damage Rate"}),T.jsx("th",{children:"Failure Rate"}),T.jsx("th",{children:"Avg Time"}),T.jsx("th",{children:"Score"})]})}),T.jsx("tbody",{children:Object.entries(d).map(([g,y])=>{const E=y.successRate-y.damageRate*2-y.avgGraspTime*5,b=g==="baseline"?"GraspNet Baseline":g==="propertyConditioned"?"Property-Conditioned":"Uncertainty-Aware";return T.jsxs("tr",{children:[T.jsx("td",{className:"planner-name",children:b}),T.jsxs("td",{className:"success",children:[y.successRate.toFixed(1),"%"]}),T.jsxs("td",{className:"damage",children:[y.damageRate.toFixed(1),"%"]}),T.jsxs("td",{children:[y.failureRate.toFixed(1),"%"]}),T.jsxs("td",{children:[y.avgGraspTime.toFixed(2),"s"]}),T.jsx("td",{className:"score",children:E.toFixed(1)})]},g)})})]})]}),T.jsxs("div",{className:"result-card full-width findings",children:[T.jsx("h3",{children:"🏆 Key Findings"}),T.jsxs("div",{className:"findings-grid",children:[T.jsxs("div",{className:"finding",children:[T.jsx("div",{className:"finding-icon",children:"✅"}),T.jsxs("div",{className:"finding-content",children:[T.jsxs("h4",{children:["Winner: ",Object.entries(d).reduce((g,[y,E])=>{const b=E.successRate-E.damageRate*2;return b>g.score?{key:y,score:b}:g},{key:"",score:-1/0}).key==="baseline"?"GraspNet Baseline":Object.entries(d).reduce((g,[y,E])=>{const b=E.successRate-E.damageRate*2;return b>g.score?{key:y,score:b}:g},{key:"",score:-1/0}).key==="propertyConditioned"?"Property-Conditioned":"Uncertainty-Aware"]}),T.jsx("p",{children:"Highest success rate with minimal damage"})]})]}),T.jsxs("div",{className:"finding",children:[T.jsx("div",{className:"finding-icon",children:"⚡"}),T.jsxs("div",{className:"finding-content",children:[T.jsxs("h4",{children:["Fastest: ",Object.entries(d).reduce((g,[y,E])=>E.avgGraspTime<g.time?{key:y,time:E.avgGraspTime}:g,{key:"",time:1/0}).key==="baseline"?"GraspNet Baseline":Object.entries(d).reduce((g,[y,E])=>E.avgGraspTime<g.time?{key:y,time:E.avgGraspTime}:g,{key:"",time:1/0}).key==="propertyConditioned"?"Property-Conditioned":"Uncertainty-Aware"]}),T.jsx("p",{children:"Shortest average grasp execution time"})]})]}),T.jsxs("div",{className:"finding",children:[T.jsx("div",{className:"finding-icon",children:"🛡️"}),T.jsxs("div",{className:"finding-content",children:[T.jsxs("h4",{children:["Safest: ",Object.entries(d).reduce((g,[y,E])=>E.damageRate<g.rate?{key:y,rate:E.damageRate}:g,{key:"",rate:1/0}).key==="baseline"?"GraspNet Baseline":Object.entries(d).reduce((g,[y,E])=>E.damageRate<g.rate?{key:y,rate:E.damageRate}:g,{key:"",rate:1/0}).key==="propertyConditioned"?"Property-Conditioned":"Uncertainty-Aware"]}),T.jsx("p",{children:"Lowest damage rate on fragile objects"})]})]})]}),T.jsx("div",{className:"conclusion",children:T.jsxs("p",{children:[T.jsx("strong",{children:"Conclusion:"})," Property-aware grasp planning significantly improves success rates and reduces damage on fragile objects. The multi-modal fusion model enables accurate property prediction, allowing planners to adapt grip forces and strategies accordingly."]})})]})]}),!d&&!s&&T.jsxs("div",{className:"empty-benchmark",children:[T.jsxs("svg",{width:"80",height:"80",viewBox:"0 0 80 80",fill:"none",children:[T.jsx("rect",{x:"10",y:"30",width:"15",height:"40",rx:"2",fill:"currentColor",opacity:"0.3"}),T.jsx("rect",{x:"32",y:"20",width:"15",height:"50",rx:"2",fill:"currentColor",opacity:"0.6"}),T.jsx("rect",{x:"54",y:"35",width:"15",height:"35",rx:"2",fill:"currentColor",opacity:"0.9"})]}),T.jsx("p",{children:"Run benchmark to compare planner performance"})]})]})}function nA(){const[o,t]=Ne.useState("simulation"),[i,s]=Ne.useState(.05),[l,c]=Ne.useState(.7),[f,d]=Ne.useState(1.5);return T.jsxs("div",{className:"app",children:[T.jsx("header",{className:"header",children:T.jsxs("div",{className:"header-content",children:[T.jsxs("div",{className:"logo-section",children:[T.jsx("div",{className:"logo-icon",children:T.jsxs("svg",{width:"32",height:"32",viewBox:"0 0 32 32",fill:"none",children:[T.jsx("rect",{width:"32",height:"32",rx:"6",fill:"url(#gradient)"}),T.jsx("path",{d:"M16 8L22 14H18V24H14V14H10L16 8Z",fill:"white"}),T.jsx("defs",{children:T.jsxs("linearGradient",{id:"gradient",x1:"0",y1:"0",x2:"32",y2:"32",children:[T.jsx("stop",{stopColor:"#6366f1"}),T.jsx("stop",{offset:"1",stopColor:"#8b5cf6"})]})})]})}),T.jsxs("div",{children:[T.jsx("h1",{className:"logo-title",children:"OBJECTFOLD-HAPTIC"}),T.jsx("p",{className:"logo-subtitle",children:"Multi-Modal Grasp Planning Engine"})]})]}),T.jsxs("div",{className:"brand-section",children:[T.jsx("div",{className:"brand-logo",children:"DELBY AI"}),T.jsx("div",{className:"brand-tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]})]})}),T.jsxs("nav",{className:"nav",children:[T.jsxs("button",{className:`nav-button ${o==="simulation"?"active":""}`,onClick:()=>t("simulation"),children:[T.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"currentColor",children:[T.jsx("circle",{cx:"10",cy:"10",r:"8",opacity:"0.2"}),T.jsx("circle",{cx:"10",cy:"10",r:"3"})]}),"Interactive Simulation"]}),T.jsxs("button",{className:`nav-button ${o==="benchmark"?"active":""}`,onClick:()=>t("benchmark"),children:[T.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"currentColor",children:[T.jsx("rect",{x:"2",y:"6",width:"4",height:"12",opacity:"0.4"}),T.jsx("rect",{x:"8",y:"3",width:"4",height:"15",opacity:"0.7"}),T.jsx("rect",{x:"14",y:"8",width:"4",height:"10",opacity:"1"})]}),"Benchmark Mode"]})]}),T.jsxs("div",{className:"global-controls",children:[T.jsxs("div",{className:"control-group",children:[T.jsxs("label",{children:[T.jsx("span",{children:"Sensor Noise"}),T.jsx("span",{className:"value",children:i.toFixed(2)})]}),T.jsx("input",{type:"range",min:"0",max:"0.5",step:"0.01",value:i,onChange:p=>s(parseFloat(p.target.value))})]}),T.jsxs("div",{className:"control-group",children:[T.jsxs("label",{children:[T.jsx("span",{children:"Confidence Threshold"}),T.jsx("span",{className:"value",children:l.toFixed(2)})]}),T.jsx("input",{type:"range",min:"0.5",max:"0.95",step:"0.05",value:l,onChange:p=>c(parseFloat(p.target.value))})]}),T.jsxs("div",{className:"control-group",children:[T.jsxs("label",{children:[T.jsx("span",{children:"Force Margin"}),T.jsxs("span",{className:"value",children:[f.toFixed(1),"x"]})]}),T.jsx("input",{type:"range",min:"1.0",max:"3.0",step:"0.1",value:f,onChange:p=>d(parseFloat(p.target.value))})]})]}),T.jsx("main",{className:"main-content",children:o==="simulation"?T.jsx(QT,{sensorNoise:i,confidenceThreshold:l,forceMargin:f}):T.jsx(eA,{sensorNoise:i,confidenceThreshold:l,forceMargin:f})}),T.jsx("footer",{className:"footer",children:T.jsxs("p",{children:["Built by ",T.jsx("strong",{children:"Delby AI"})," • Real-time multi-modal object property inference for adaptive grasp planning • Vision + Audio + Tactile Fusion"]})})]})}Py.createRoot(document.getElementById("root")).render(T.jsx(Cy.StrictMode,{children:T.jsx(nA,{})}));
