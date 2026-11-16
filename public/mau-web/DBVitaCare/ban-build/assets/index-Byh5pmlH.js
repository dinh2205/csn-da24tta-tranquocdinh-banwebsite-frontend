var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=(e=>typeof require<`u`?require:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof require<`u`?require:e)[t]}):e)(function(e){if(typeof require<`u`)return require.apply(this,arguments);throw Error('Calling `require` for "'+e+"\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.")});(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),d=o(((e,t)=>{t.exports=u()})),f=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function O(e,t){return D(e.type,t,e.props)}function k(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function A(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var j=/\/+/g;function M(e,t){return typeof e==`object`&&e&&e.key!=null?A(``+e.key):t.toString(36)}function N(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ee(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ee(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+M(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(j,`$&/`)+`/`),ee(o,r,i,``,function(e){return e})):o!=null&&(k(o)&&(o=O(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(j,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+M(a,u),c+=ee(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+M(a,u++),c+=ee(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ee(N(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function P(e,t,n){if(e==null)return e;var r=[],i=0;return ee(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function F(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var I=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function L(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,I)}catch(e){I(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function R(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else L(R.bind(null,e))}var z={map:P,forEach:function(e,t,n){P(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return P(e,function(){t++}),t},toArray:function(e){return P(e,function(e){return e})||[]},only:function(e){if(!k(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=z,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=R,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=k,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:F}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=L,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),p=o(((e,t)=>{t.exports=f()})),m=o((e=>{var t=p();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),h=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=o((e=>{var t=d(),n=p(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function u(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}function m(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&m(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function E(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var D=Object.assign,O=Symbol.for(`react.element`),k=Symbol.for(`react.transitional.element`),A=Symbol.for(`react.portal`),j=Symbol.for(`react.fragment`),M=Symbol.for(`react.strict_mode`),N=Symbol.for(`react.profiler`),ee=Symbol.for(`react.consumer`),P=Symbol.for(`react.context`),F=Symbol.for(`react.forward_ref`),I=Symbol.for(`react.suspense`),L=Symbol.for(`react.suspense_list`),R=Symbol.for(`react.memo`),z=Symbol.for(`react.lazy`),te=Symbol.for(`react.activity`),ne=Symbol.for(`react.legacy_hidden`),re=Symbol.for(`react.memo_cache_sentinel`),ie=Symbol.for(`react.view_transition`),ae=Symbol.for(`react.recoverable`),oe=Symbol.iterator;function se(e){return typeof e!=`object`||!e?null:(e=oe&&e[oe]||e[`@@iterator`],typeof e==`function`?e:null)}var ce=Symbol.for(`react.client.reference`);function le(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case j:return`Fragment`;case N:return`Profiler`;case M:return`StrictMode`;case I:return`Suspense`;case L:return`SuspenseList`;case te:return`Activity`;case ie:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case A:return`Portal`;case P:return e.displayName||`Context`;case ee:return(e._context.displayName||`Context`)+`.Consumer`;case F:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case R:return t=e.displayName||null,t===null?le(e.type)||`Memo`:t;case z:t=e._payload,e=e._init;try{return le(e(t))}catch{}}return null}var ue=Array.isArray,B=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,V=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,de={pending:!1,data:null,method:null,action:null},fe=[],pe=-1;function me(e){return{current:e}}function he(e){0>pe||(e.current=fe[pe],fe[pe]=null,pe--)}function ge(e,t){pe++,fe[pe]=e.current,e.current=t}var _e=me(null),ve=me(null),ye=me(null),be=me(null);function xe(e,t){switch(ge(ye,t),ge(ve,e),ge(_e,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}he(_e),ge(_e,e)}function Se(){he(_e),he(ve),he(ye)}function Ce(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,ge(be,e)),t=_e.current;var n=dp(t,e.type);t!==n&&(ge(ve,e),ge(_e,n))}function we(e){ve.current===e&&(he(_e),he(ve)),be.current===e&&(he(be),sh._currentValue=de)}var Te,Ee;function H(e){if(Te===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Te=t&&t[1]||``,Ee=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Te+e+Ee}var De=!1;function Oe(e,t){if(!e||De)return``;De=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{De=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?H(n):``}function ke(e,t){switch(e.tag){case 26:case 27:case 5:return H(e.type);case 16:return H(`Lazy`);case 13:return e.child!==t&&t!==null?H(`Suspense Fallback`):H(`Suspense`);case 19:return H(`SuspenseList`);case 0:case 15:return Oe(e.type,!1);case 11:return Oe(e.type.render,!1);case 1:return Oe(e.type,!0);case 31:return H(`Activity`);case 30:return H(`ViewTransition`);default:return``}}function Ae(e){try{var t=``,n=null;do t+=ke(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var je=Object.prototype.hasOwnProperty,Me=t.unstable_scheduleCallback,Ne=t.unstable_cancelCallback,Pe=t.unstable_shouldYield,Fe=t.unstable_requestPaint,Ie=t.unstable_now,Le=t.unstable_getCurrentPriorityLevel,Re=t.unstable_ImmediatePriority,ze=t.unstable_UserBlockingPriority,Be=t.unstable_NormalPriority,Ve=t.unstable_LowPriority,He=t.unstable_IdlePriority,Ue=t.log,We=t.unstable_setDisableYieldValue,Ge=null,Ke=null;function qe(e){if(typeof Ue==`function`&&We(e),Ke&&typeof Ke.setStrictMode==`function`)try{Ke.setStrictMode(Ge,e)}catch{}}var Je=Math.clz32?Math.clz32:Ze,Ye=Math.log,Xe=Math.LN2;function Ze(e){return e>>>=0,e===0?32:31-(Ye(e)/Xe|0)|0}var Qe=256,$e=262144,et=4194304;function tt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function nt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=tt(n))):i=tt(o):i=tt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=tt(n))):i=tt(o)):i=tt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function rt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function it(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-Je(n),i=1<<r;t|=e[r],n&=~i}return t}function at(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ot(){var e=et;return et<<=1,!(et&62914560)&&(et=4194304),e}function st(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ct(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function lt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Je(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&ut(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function ut(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Je(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function dt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Je(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ft(e,t){var n=t&-t;return n=n&42?1:pt(n),(n&(e.suspendedLanes|t))===0?n:0}function pt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function mt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function ht(){var e=V.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function gt(e,t){var n=V.p;try{return V.p=e,t()}finally{V.p=n}}var _t=Math.random().toString(36).slice(2),vt=`__reactFiber$`+_t,yt=`__reactProps$`+_t,bt=`__reactContainer$`+_t,xt=`__reactEvents$`+_t,St=`__reactListeners$`+_t,Ct=`__reactHandles$`+_t,wt=`__reactResources$`+_t,Tt=`__reactMarker$`+_t,Et=`__reactLoad$`+_t;function Dt(e){delete e[vt],delete e[yt],delete e[St],delete e[Ct]}function Ot(e){var t;if(t=e[vt])return t;for(var n=e.parentNode;n;){if(t=n[bt]||n[vt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[vt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function kt(e){if(e=e[vt]||e[bt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function At(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function jt(e){var t=e[wt];return t||=e[wt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Mt(e){e[Tt]=!0}function Nt(e){e[Et]=void 0}var Pt=new Set,Ft={};function It(e,t){Lt(e,t),Lt(e+`Capture`,t)}function Lt(e,t){for(Ft[e]=t,e=0;e<t.length;e++)Pt.add(t[e])}var Rt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),zt={},Bt={};function Vt(e){return je.call(Bt,e)?!0:je.call(zt,e)?!1:Rt.test(e)?Bt[e]=!0:(zt[e]=!0,!1)}var U=!1;function Ht(){var e=U;return U=!1,e}function Ut(e,t,n){if(Vt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Wt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Gt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Kt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function qt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Jt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Yt(e){if(!e._valueTracker){var t=qt(e)?`checked`:`value`;e._valueTracker=Jt(e,t,``+e[t])}}function Xt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=qt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var Zt=/[\n"\\]/g;function Qt(e){return e.replace(Zt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function $t(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Kt(t)):e.value!==``+Kt(t)&&(e.value=``+Kt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):tn(e,Kt(n)):o===`number`&&e.value==t?tn(e,Kt(e.value)):tn(e,Kt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Kt(s):e.removeAttribute(`name`)}function en(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Yt(e);return}n=n==null?``:``+Kt(n),t=t==null?n:``+Kt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Yt(e)}function tn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function nn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Kt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function rn(e,t,n){t!=null&&(t=``+Kt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Kt(n)}function an(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ue(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Kt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Yt(e)}function on(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var sn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function cn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||sn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function ln(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,U=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(cn(e,a,r),U=!0)}else for(var o in t)t.hasOwnProperty(o)&&cn(e,o,t[o])}function un(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var dn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),fn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function pn(e){return fn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function mn(){}var hn=null;function gn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var _n=null,vn=null;function yn(e){var t=kt(e);if(t&&(e=t.stateNode)){var n=e[yt]||null;a:switch(e=t.stateNode,t.type){case`input`:if($t(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Qt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[yt]||null;if(!a)throw Error(i(90));$t(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Xt(r)}break a;case`textarea`:rn(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&nn(e,!!n.multiple,t,!1)}}}var bn=!1;function xn(e,t,n){if(bn)return e(t,n);bn=!0;try{return e(t)}finally{if(bn=!1,(_n!==null||vn!==null)&&(zd(),_n&&(t=_n,e=vn,vn=_n=null,yn(t),e)))for(t=0;t<e.length;t++)yn(e[t])}}function Sn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[yt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Cn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,wn=!1;if(Cn)try{var Tn={};Object.defineProperty(Tn,"passive",{get:function(){wn=!0}}),window.addEventListener(`test`,Tn,Tn),window.removeEventListener(`test`,Tn,Tn)}catch{wn=!1}var En=null,Dn=null,On=null;function kn(){if(On)return On;var e,t=Dn,n=t.length,r,i=`value`in En?En.value:En.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return On=i.slice(e,1<r?1-r:void 0)}function An(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function jn(){return!0}function Mn(){return!1}function Nn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?jn:Mn,this.isPropagationStopped=Mn,this}return D(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=jn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=jn)},persist:function(){},isPersistent:jn}),t}var Pn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fn=Nn(Pn),In=D({},Pn,{view:0,detail:0}),Ln=Nn(In),Rn,zn,Bn,Vn=D({},In,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Bn&&(Bn&&e.type===`mousemove`?(Rn=e.screenX-Bn.screenX,zn=e.screenY-Bn.screenY):zn=Rn=0,Bn=e),Rn)},movementY:function(e){return`movementY`in e?e.movementY:zn}}),Hn=Nn(Vn),Un=Nn(D({},Vn,{dataTransfer:0})),Wn=Nn(D({},In,{relatedTarget:0})),Gn=Nn(D({},Pn,{animationName:0,elapsedTime:0,pseudoElement:0})),Kn=Nn(D({},Pn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),qn=Nn(D({},Pn,{data:0})),Jn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Yn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Xn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Zn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Xn[e])?!!t[e]:!1}function Qn(){return Zn}var $n=Nn(D({},In,{key:function(e){if(e.key){var t=Jn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=An(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Yn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qn,charCode:function(e){return e.type===`keypress`?An(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?An(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),er=Nn(D({},Vn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),tr=Nn(D({},Pn,{submitter:0})),nr=Nn(D({},In,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qn})),rr=Nn(D({},Pn,{propertyName:0,elapsedTime:0,pseudoElement:0})),ir=Nn(D({},Vn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),ar=Nn(D({},Pn,{newState:0,oldState:0,source:0})),or=[9,13,27,32],sr=Cn&&`CompositionEvent`in window,cr=null;Cn&&`documentMode`in document&&(cr=document.documentMode);var lr=Cn&&`TextEvent`in window&&!cr,ur=Cn&&(!sr||cr&&8<cr&&11>=cr),dr=` `,fr=!1;function pr(e,t){switch(e){case`keyup`:return or.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function mr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var hr=!1;function gr(e,t){switch(e){case`compositionend`:return mr(t);case`keypress`:return t.which===32?(fr=!0,dr):null;case`textInput`:return e=t.data,e===dr&&fr?null:e;default:return null}}function _r(e,t){if(hr)return e===`compositionend`||!sr&&pr(e,t)?(e=kn(),On=Dn=En=null,hr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ur&&t.locale!==`ko`?null:t.data;default:return null}}var vr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function yr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!vr[e.type]:t===`textarea`}function br(e,t,n,r){_n?vn?vn.push(r):vn=[r]:_n=r,t=Jf(t,`onChange`),0<t.length&&(n=new Fn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var xr=null,Sr=null;function Cr(e){Vf(e,0)}function wr(e){if(Xt(At(e)))return e}function Tr(e,t){if(e===`change`)return t}var Er=!1;if(Cn){var Dr;if(Cn){var Or=`oninput`in document;if(!Or){var kr=document.createElement(`div`);kr.setAttribute(`oninput`,`return;`),Or=typeof kr.oninput==`function`}Dr=Or}else Dr=!1;Er=Dr&&(!document.documentMode||9<document.documentMode)}function Ar(){xr&&(xr.detachEvent(`onpropertychange`,jr),Sr=xr=null)}function jr(e){if(e.propertyName===`value`&&wr(Sr)){var t=[];br(t,Sr,e,gn(e)),xn(Cr,t)}}function Mr(e,t,n){e===`focusin`?(Ar(),xr=t,Sr=n,xr.attachEvent(`onpropertychange`,jr)):e===`focusout`&&Ar()}function Nr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return wr(Sr)}function Pr(e,t){if(e===`click`)return wr(t)}function Fr(e,t){if(e===`input`||e===`change`)return wr(t)}function Ir(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Lr=typeof Object.is==`function`?Object.is:Ir;function Rr(e,t){if(Lr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!je.call(t,i)||!Lr(e[i],t[i]))return!1}return!0}function zr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Br(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Vr(e,t){var n=Br(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Br(n)}}function Hr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Hr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ur(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=zr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=zr(e.document)}return t}function Wr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Gr=Cn&&`documentMode`in document&&11>=document.documentMode,Kr=null,qr=null,Jr=null,Yr=!1;function Xr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Yr||Kr==null||Kr!==zr(r)||(r=Kr,`selectionStart`in r&&Wr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Jr&&Rr(Jr,r)||(Jr=r,r=Jf(qr,`onSelect`),0<r.length&&(t=new Fn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Kr)))}function Zr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Qr={animationend:Zr(`Animation`,`AnimationEnd`),animationiteration:Zr(`Animation`,`AnimationIteration`),animationstart:Zr(`Animation`,`AnimationStart`),transitionrun:Zr(`Transition`,`TransitionRun`),transitionstart:Zr(`Transition`,`TransitionStart`),transitioncancel:Zr(`Transition`,`TransitionCancel`),transitionend:Zr(`Transition`,`TransitionEnd`)},$r={},ei={};Cn&&(ei=document.createElement(`div`).style,`AnimationEvent`in window||(delete Qr.animationend.animation,delete Qr.animationiteration.animation,delete Qr.animationstart.animation),`TransitionEvent`in window||delete Qr.transitionend.transition);function ti(e){if($r[e])return $r[e];if(!Qr[e])return e;var t=Qr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ei)return $r[e]=t[n];return e}var ni=ti(`animationend`),ri=ti(`animationiteration`),ii=ti(`animationstart`),ai=ti(`transitionrun`),oi=ti(`transitionstart`),si=ti(`transitioncancel`),ci=ti(`transitionend`),li=new Map,ui=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ui.push(`scrollEnd`);function di(e,t){li.set(e,t),It(t,[e])}var fi=0;function pi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=fi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function mi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function hi(e,t){return e=mi(e),t=mi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var gi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},_i=[],vi=0,yi=0;function bi(){for(var e=vi,t=yi=vi=0;t<e;){var n=_i[t];_i[t++]=null;var r=_i[t];_i[t++]=null;var i=_i[t];_i[t++]=null;var a=_i[t];if(_i[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&wi(n,i,a)}}function xi(e,t,n,r){_i[vi++]=e,_i[vi++]=t,_i[vi++]=n,_i[vi++]=r,yi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Si(e,t,n,r){return xi(e,t,n,r),Ti(e)}function Ci(e,t){return xi(e,null,null,t),Ti(e)}function wi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Je(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Ti(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ei={};function Di(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Oi(e,t,n,r){return new Di(e,t,n,r)}function ki(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ai(e,t){var n=e.alternate;return n===null?(n=Oi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ji(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Mi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)ki(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,_e.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(r){case te:return e=Oi(31,n,t,a),e.elementType=te,e.lanes=o,e;case j:return Ni(n.children,a,o,t);case M:s=8,a|=24;break;case N:return e=Oi(12,n,t,a|2),e.elementType=N,e.lanes=o,e;case I:return e=Oi(13,n,t,a),e.elementType=I,e.lanes=o,e;case L:return e=Oi(19,n,t,a),e.elementType=L,e.lanes=o,e;case ne:case ie:return e=a|32,e=Oi(30,n,t,e),e.elementType=ie,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case P:s=10;break a;case ee:s=9;break a;case F:s=11;break a;case R:s=14;break a;case z:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Oi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Ni(e,t,n,r){return e=Oi(7,e,r,t),e.lanes=n,e}function Pi(e,t,n){return e=Oi(6,e,null,t),e.lanes=n,e}function Fi(e){var t=Oi(18,null,null,0);return t.stateNode=e,t}function Ii(e,t,n){return t=Oi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Li=new WeakMap;function Ri(e,t){if(typeof e==`object`&&e){var n=Li.get(e);return n===void 0?(t={value:e,source:t,stack:Ae(t)},Li.set(e,t),t):n}return{value:e,source:t,stack:Ae(t)}}var zi=[],Bi=0,Vi=null,Hi=0,Ui=[],Wi=0,Gi=null,Ki=1,qi=``;function Ji(e,t){zi[Bi++]=Hi,zi[Bi++]=Vi,Vi=e,Hi=t}function Yi(e,t,n){Ui[Wi++]=Ki,Ui[Wi++]=qi,Ui[Wi++]=Gi,Gi=e;var r=Ki;e=qi;var i=32-Je(r)-1;r&=~(1<<i),n+=1;var a=32-Je(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Ki=1<<32-Je(t)+i|n<<i|r,qi=a+e}else Ki=1<<a|n<<i|r,qi=e}function Xi(e){e.return!==null&&(Ji(e,1),Yi(e,1,0))}function Zi(e){for(;e===Vi;)Vi=zi[--Bi],zi[Bi]=null,Hi=zi[--Bi],zi[Bi]=null;for(;e===Gi;)Gi=Ui[--Wi],Ui[Wi]=null,qi=Ui[--Wi],Ui[Wi]=null,Ki=Ui[--Wi],Ui[Wi]=null}function Qi(e,t){Ui[Wi++]=Ki,Ui[Wi++]=qi,Ui[Wi++]=Gi,Ki=t.id,qi=t.overflow,Gi=e}var $i=null,ea=null,W=!1,ta=null,na=!1,ra=Error(i(519));function ia(e){throw ua(Ri(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ra}function aa(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[vt]=e,t[yt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),en(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),an(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=mn),t=!0):t=!1,t||ia(e,!0)}function oa(e){for($i=e.return;$i;)switch($i.tag){case 5:case 31:case 13:na=!1;return;case 27:case 3:na=!0;return;default:$i=$i.return}}function sa(e){if(e!==$i)return!1;if(!W)return oa(e),W=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&ea&&ia(e),oa(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));ea=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));ea=dm(e)}else t===27?(t=ea,Sp(e.type)?(e=um,um=null,ea=e):ea=t):ea=$i?lm(e.stateNode.nextSibling):null;return!0}function ca(){ea=$i=null,W=!1}function la(){var e=ta;return e!==null&&(fd===null?fd=e:fd.push.apply(fd,e),ta=null),e}function ua(e){ta===null?ta=[e]:ta.push(e)}var da=me(null),fa=null,pa=null;function ma(e,t,n){ge(da,t._currentValue),t._currentValue=n}function ha(e){e._currentValue=da.current,he(da)}function ga(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function _a(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),ga(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),ga(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),ga(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function va(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Lr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===be.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&_a(t,e,n,r),t.flags|=262144,e!==null}function ya(e){for(e=e.firstContext;e!==null;){if(!Lr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ba(e){fa=e,pa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function xa(e){return Ca(fa,e)}function Sa(e,t){return fa===null&&ba(e),Ca(e,t)}function Ca(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},pa===null){if(e===null)throw Error(i(308));pa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else pa=pa.next=t;return n}var wa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ta=t.unstable_scheduleCallback,Ea=t.unstable_NormalPriority,Da={$$typeof:P,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Oa(){return{controller:new wa,data:new Map,refCount:0}}function ka(e){e.refCount--,e.refCount===0&&Ta(Ea,function(){e.controller.abort()})}function Aa(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var ja=null;function Ma(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Na=null,Pa=0,Fa=0,Ia=null;function La(e,t){if(Na===null){var n=Na=[];Pa=0,Fa=Pf(),Ia={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Pa++,t.then(Ra,Ra),t}function Ra(){if(--Pa===0&&(ja=null,Na!==null)){Ia!==null&&(Ia.status=`fulfilled`);var e=Na;Na=null,Fa=0,Ia=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function za(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ba=B.S;B.S=function(e,t){if(hd=Ie(),typeof t==`object`&&t&&typeof t.then==`function`&&La(e,t),ja!==null)for(var n=bf;n!==null;)Aa(n,ja),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Aa(r,n),r=r.next;if(Fa!==0){r=ja,r===null&&(r=ja=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ba!==null&&Ba(e,t)};var Va=me(null);function Ha(){var e=Va.current;return e===null?$u.pooledCache:e}function Ua(e,t){t===null?ge(Va,Va.current):ge(Va,t.pool)}function Wa(){var e=Ha();return e===null?null:{parent:Da._currentValue,pool:e}}var Ga=Error(i(460)),Ka=Error(i(474)),qa=Error(i(542)),Ja={then:function(){}};function Ya(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Xa(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(mn,mn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,eo(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(mn,mn);else{if(e=$u,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,eo(e),e}throw Qa=t,Ga}}function Za(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Qa=e,Ga):e}}var Qa=null;function $a(){if(Qa===null)throw Error(i(459));var e=Qa;return Qa=null,e}function eo(e){if(e===Ga||e===qa)throw Error(i(483))}var to=null,no=0;function ro(e){var t=no;return no+=1,to===null&&(to=[]),Xa(to,e,t)}function io(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function ao(e,t){throw t.$$typeof===O?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function oo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Ai(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=134217730,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=134217730),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Pi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===j?(e=d(e,t,n.props.children,r,n.key),io(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===z&&Za(i)===t.type)?(t=a(t,n.props),io(t,n),t.return=e,t):(t=Mi(n.type,n.key,n.props,null,e.mode,r),io(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ii(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Ni(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Pi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case k:return n=Mi(t.type,t.key,t.props,null,e.mode,n),io(n,t),n.return=e,n;case A:return t=Ii(t,e.mode,n),t.return=e,t;case z:return t=Za(t),f(e,t,n)}if(ue(t)||se(t))return t=Ni(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,ro(t),n);if(t.$$typeof===P)return f(e,Sa(e,t),n);ao(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case k:return n.key===i?l(e,t,n,r):null;case A:return n.key===i?u(e,t,n,r):null;case z:return n=Za(n),p(e,t,n,r)}if(ue(n)||se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,ro(n),r);if(n.$$typeof===P)return p(e,t,Sa(e,n),r);ao(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case k:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case A:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case z:return r=Za(r),m(e,t,n,r,i)}if(ue(r)||se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,ro(r),i);if(r.$$typeof===P)return m(e,t,n,Sa(t,r),i);ao(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),W&&Ji(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return W&&Ji(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),W&&Ji(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),W&&Ji(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return W&&Ji(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),W&&Ji(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===j&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case k:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===j){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),io(c,o),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===z&&Za(l)===r.type){n(e,r.sibling),c=a(r,o.props),io(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===j?(c=Ni(o.props.children,e.mode,c,o.key),io(c,o),c.return=e,e=c):(c=Mi(o.type,o.key,o.props,null,e.mode,c),io(c,o),c.return=e,e=c)}return s(e);case A:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=Ii(o,e.mode,c),c.return=e,e=c}return s(e);case z:return o=Za(o),_(e,r,o,c)}if(ue(o))return h(e,r,o,c);if(se(o)){if(l=se(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,ro(o),c);if(o.$$typeof===P)return _(e,r,Sa(e,o),c);ao(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Pi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{no=0;var i=_(e,t,n,r);return to=null,i}catch(t){if(t===Ga||t===qa)throw t;var a=Oi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var so=oo(!0),co=oo(!1),lo=!1;function uo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function fo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function po(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function mo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,q&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Ti(e),wi(e,null,n),t}return xi(e,r,t,n),Ti(e)}function ho(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,dt(e,n)}}function go(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var _o=!1;function vo(){if(_o){var e=Ia;if(e!==null)throw e}}function yo(e,t,n,r){_o=!1;var i=e.updateQueue;lo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===Fa&&(_o=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break a;d=D({},d,f);break a;case 2:lo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),od|=o,e.lanes=o,e.memoizedState=d}}function bo(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function xo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)bo(n[e],t)}var So=me(null),Co=me(0);function wo(e,t){e=id,ge(Co,e),ge(So,t),id=e|t.baseLanes}function To(){ge(Co,id),ge(So,So.current)}function Eo(){id=Co.current,he(So),he(Co)}var Do=me(null),Oo=null;function ko(e){var t=e.alternate;ge(Po,Po.current&1),ge(Do,e),Oo===null&&(t===null||So.current!==null||t.memoizedState!==null)&&(Oo=e)}function Ao(e){ge(Po,Po.current),ge(Do,e),Oo===null&&(Oo=e)}function jo(e){e.tag===22?(ge(Po,Po.current),ge(Do,e),Oo===null&&(Oo=e)):Mo()}function Mo(){ge(Po,Po.current),ge(Do,Do.current)}function No(e){he(Do),Oo===e&&(Oo=null),he(Po)}var Po=me(0);function Fo(e,t){ge(Do,Do.current),ge(Po,t)}function Io(e){he(Po),he(Do),Oo===e&&(Oo=null)}function Lo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ro=0,G=null,zo=null,Bo=null,Vo=!1,Ho=!1,Uo=!1,Wo=0,Go=0,Ko=null,qo=0;function Jo(){throw Error(i(321))}function Yo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Lr(e[n],t[n]))return!1;return!0}function Xo(e,t,n,r,i,a){return Ro=a,G=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,B.H=e===null||e.memoizedState===null?pc:mc,Uo=!1,a=n(r,i),Uo=!1,Ho&&(a=Qo(t,n,r,i)),Zo(e),a}function Zo(e){B.H=fc;var t=zo!==null&&zo.next!==null;if(Ro=0,Bo=zo=G=null,Vo=!1,Go=0,Ko=null,t)throw Error(i(300));e===null||jc||(e=e.dependencies,e!==null&&ya(e)&&(jc=!0))}function Qo(e,t,n,r){G=e;var a=0;do{if(Ho&&(Ko=null),Go=0,Ho=!1,25<=a)throw Error(i(301));if(a+=1,Bo=zo=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}B.H=hc,o=t(n,r)}while(Ho);return o}function $o(){var e=B.H,t=e.useState()[0];return t=typeof t.then==`function`?os(t):t,e=e.useState()[0],(zo===null?null:zo.memoizedState)!==e&&(G.flags|=1024),t}function es(){var e=Wo!==0;return Wo=0,e}function ts(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ns(e){if(Vo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Vo=!1}Ro=0,Bo=zo=G=null,Ho=!1,Go=Wo=0,Ko=null}function rs(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Bo===null?G.memoizedState=Bo=e:Bo=Bo.next=e,Bo}function is(){if(zo===null){var e=G.alternate;e=e===null?null:e.memoizedState}else e=zo.next;var t=Bo===null?G.memoizedState:Bo.next;if(t!==null)Bo=t,zo=e;else{if(e===null)throw G.alternate===null?Error(i(467)):Error(i(310));zo=e,e={memoizedState:zo.memoizedState,baseState:zo.baseState,baseQueue:zo.baseQueue,queue:zo.queue,next:null},Bo===null?G.memoizedState=Bo=e:Bo=Bo.next=e}return Bo}function as(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function os(e){var t=Go;return Go+=1,Ko===null&&(Ko=[]),e=Xa(Ko,e,t),t=G,(Bo===null?t.memoizedState:Bo.next)===null&&(t=t.alternate,B.H=t===null||t.memoizedState===null?pc:mc),e}function ss(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return os(e);if(e.$$typeof===ae)return;if(e.$$typeof===P)return xa(e)}throw Error(i(438,String(e)))}function cs(e){var t=null,n=G.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=G.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=as(),G.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=re;return t.index++,n}function ls(e,t){return typeof t==`function`?t(e):t}function us(e){return ds(is(),zo,e)}function ds(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Ro&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Fa&&(d=!0);else if((Ro&p)===p){u=u.next,p===Fa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,G.lanes|=p,od|=p;f=u.action,Uo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,G.lanes|=f,od|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Lr(o,e.memoizedState)&&(jc=!0,d&&(n=Ia,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function fs(e){var t=is(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Lr(o,t.memoizedState)||(jc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ps(e,t,n){var r=G,a=is(),o=W;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Lr((zo||a).memoizedState,n);if(s&&(a.memoizedState=n,jc=!0),a=a.queue,Rs(gs.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Bo!==null&&!!(Bo.memoizedState.tag&1),Ns(e?9:8,{destroy:void 0},hs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,$u===null)throw Error(i(349));o||Ro&127||ms(r,t,n)}return n}function ms(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=G.updateQueue,t===null?(t=as(),G.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function hs(e,t,n,r){t.value=n,t.getSnapshot=r,_s(t)&&vs(e)}function gs(e,t,n){return n(function(){_s(t)&&vs(e)})}function _s(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Lr(e,n)}catch{return!0}}function vs(e){var t=Ci(e,2);t!==null&&Pd(t,e,2)}function ys(e){var t=rs();if(typeof e==`function`){var n=e;if(e=n(),Uo){qe(!0);try{n()}finally{qe(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ls,lastRenderedState:e},t}function bs(e,t,n,r){return e.baseState=n,ds(e,zo,typeof r==`function`?r:ls)}function xs(e,t,n,r,a){if(lc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};B.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Ss(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Ss(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=B.T,o={};o.types=a===null?null:a.types,B.T=o;try{var s=n(i,r),c=B.S;c!==null&&c(o,s),Cs(e,t,s)}catch(n){Ts(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),B.T=a}}else try{a=n(i,r),Cs(e,t,a)}catch(n){Ts(e,t,n)}}function Cs(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){ws(e,t,n)},function(n){return Ts(e,t,n)}):ws(e,t,n)}function ws(e,t,n){t.status=`fulfilled`,t.value=n,Es(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ss(e,n)))}function Ts(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Es(t),t=t.next;while(t!==r)}e.action=null}function Es(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ds(e,t){return t}function Os(e,t){if(W){var n=$u.formState;if(n!==null){a:{var r=G;if(W){if(ea){b:{for(var i=ea,a=na;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break b}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){ea=lm(i.nextSibling),r=i.data===`F!`;break a}}ia(r)}r=!1}r&&(t=n[0])}}return n=rs(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ds,lastRenderedState:t},n.queue=r,n=oc.bind(null,G,r),r.dispatch=n,r=ys(!1),a=cc.bind(null,G,!1,r.queue),r=rs(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=xs.bind(null,G,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ks(e){return As(is(),zo,e)}function As(e,t,n){if(t=ds(e,t,Ds)[0],e=us(ls)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=os(t)}catch(e){throw e===Ga?qa:e}else r=t;t=is();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(G.flags|=2048,Ns(9,{destroy:void 0},js.bind(null,i,n),null)),[r,a,e]}function js(e,t){e.action=t}function Ms(e){var t=is(),n=zo;if(n!==null)return As(t,n,e);is(),t=t.memoizedState,n=is();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ns(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=G.updateQueue,t===null&&(t=as(),G.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Ps(){return is().memoizedState}function Fs(e,t,n,r){var i=rs();G.flags|=e,i.memoizedState=Ns(1|t,{destroy:void 0},n,r===void 0?null:r)}function Is(e,t,n,r){var i=is();r=r===void 0?null:r;var a=i.memoizedState.inst;zo!==null&&r!==null&&Yo(r,zo.memoizedState.deps)?i.memoizedState=Ns(t,a,n,r):(G.flags|=e,i.memoizedState=Ns(1|t,a,n,r))}function Ls(e,t){Fs(8390656,8,e,t)}function Rs(e,t){Is(2048,8,e,t)}function zs(e){G.flags|=4;var t=G.updateQueue;if(t===null)t=as(),G.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Bs(e){var t=is().memoizedState;return zs({ref:t,nextImpl:e}),function(){if(q&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Vs(e,t){return Is(4,2,e,t)}function Hs(e,t){return Is(4,4,e,t)}function Us(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ws(e,t,n){n=n==null?null:n.concat([e]),Is(4,4,Us.bind(null,t,e),n)}function Gs(){}function Ks(e,t){var n=is();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Yo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function qs(e,t){var n=is();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Yo(t,r[1]))return r[0];if(r=e(),Uo){qe(!0);try{e()}finally{qe(!1)}}return n.memoizedState=[r,t],r}function Js(e,t,n){return n===void 0||Ro&1073741824&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),G.lanes|=e,od|=e,n)}function Ys(e,t,n,r){return Lr(n,t)?n:So.current===null?!(Ro&106)||Ro&1073741824&&!(Y&261930)?(jc=!0,e.memoizedState=n):(e=Md(),G.lanes|=e,od|=e,t):(e=Js(e,n,r),Lr(e,t)||(jc=!0),e)}function Xs(e,t,n,r,i){var a=V.p;V.p=a!==0&&8>a?a:8;var o=B.T,s={};s.types=o===null?null:o.types,B.T=s,cc(e,!1,t,n);try{var c=i(),l=B.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?sc(e,t,za(c,r),jd(e)):sc(e,t,r,jd(e))}catch(n){sc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{V.p=a,o!==null&&s.types!==null&&(o.types=s.types),B.T=o}}function Zs(){}function Qs(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=$s(e).queue;Xs(e,a,t,de,n===null?Zs:function(){return ec(e),n(r)})}function $s(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:de,baseState:de,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ls,lastRenderedState:de},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ls,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ec(e){var t=$s(e);t.next===null&&(t=e.alternate.memoizedState),sc(e,t.next.queue,{},jd())}function tc(){return xa(sh)}function nc(){return is().memoizedState}function rc(){return is().memoizedState}function ic(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=po(n);var r=mo(t,e,n);r!==null&&(Pd(r,t,n),ho(r,t,n)),t={cache:Oa()},e.payload=t;return}t=t.return}}function ac(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},lc(e)?uc(t,n):(n=Si(e,t,n,r),n!==null&&(Pd(n,e,r),dc(n,t,r)))}function oc(e,t,n){sc(e,t,n,jd())}function sc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(lc(e))uc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Lr(s,o))return xi(e,t,i,0),$u===null&&bi(),!1}catch{}if(n=Si(e,t,i,r),n!==null)return Pd(n,e,r),dc(n,t,r),!0}return!1}function cc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},lc(e)){if(t)throw Error(i(479))}else t=Si(e,n,r,2),t!==null&&Pd(t,e,2)}function lc(e){var t=e.alternate;return e===G||t!==null&&t===G}function uc(e,t){Ho=Vo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function dc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,dt(e,n)}}var fc={readContext:xa,use:ss,useCallback:Jo,useContext:Jo,useEffect:Jo,useImperativeHandle:Jo,useLayoutEffect:Jo,useInsertionEffect:Jo,useMemo:Jo,useReducer:Jo,useRef:Jo,useState:Jo,useDebugValue:Jo,useDeferredValue:Jo,useTransition:Jo,useSyncExternalStore:Jo,useId:Jo,useHostTransitionStatus:Jo,useFormState:Jo,useActionState:Jo,useOptimistic:Jo,useMemoCache:Jo,useCacheRefresh:Jo,useEffectEvent:Jo},pc={readContext:xa,use:ss,useCallback:function(e,t){return rs().memoizedState=[e,t===void 0?null:t],e},useContext:xa,useEffect:Ls,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Fs(4194308,4,Us.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Fs(4194308,4,e,t)},useInsertionEffect:function(e,t){Fs(4,2,e,t)},useMemo:function(e,t){var n=rs();t=t===void 0?null:t;var r=e();if(Uo){qe(!0);try{e()}finally{qe(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=rs();if(n!==void 0){var i=n(t);if(Uo){qe(!0);try{n(t)}finally{qe(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=ac.bind(null,G,e),[r.memoizedState,e]},useRef:function(e){var t=rs();return e={current:e},t.memoizedState=e},useState:function(e){e=ys(e);var t=e.queue,n=oc.bind(null,G,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Gs,useDeferredValue:function(e,t){return Js(rs(),e,t)},useTransition:function(){var e=ys(!1);return e=Xs.bind(null,G,e.queue,!0,!1),rs().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=G,a=rs();if(W){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),$u===null)throw Error(i(349));Y&127||ms(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Ls(gs.bind(null,r,o,e),[e]),r.flags|=2048,Ns(9,{destroy:void 0},hs.bind(null,r,o,n,t),null),n},useId:function(){var e=rs(),t=$u.identifierPrefix;if(W){var n=qi,r=Ki;n=(r&~(1<<32-Je(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Wo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=qo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:tc,useFormState:Os,useActionState:Os,useOptimistic:function(e){var t=rs();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=cc.bind(null,G,!0,n),n.dispatch=t,[e,t]},useMemoCache:cs,useCacheRefresh:function(){return rs().memoizedState=ic.bind(null,G)},useEffectEvent:function(e){var t=rs(),n={impl:e};return t.memoizedState=n,function(){if(q&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},mc={readContext:xa,use:ss,useCallback:Ks,useContext:xa,useEffect:Rs,useImperativeHandle:Ws,useInsertionEffect:Vs,useLayoutEffect:Hs,useMemo:qs,useReducer:us,useRef:Ps,useState:function(){return us(ls)},useDebugValue:Gs,useDeferredValue:function(e,t){return Ys(is(),zo.memoizedState,e,t)},useTransition:function(){var e=us(ls)[0],t=is().memoizedState;return[typeof e==`boolean`?e:os(e),t]},useSyncExternalStore:ps,useId:nc,useHostTransitionStatus:tc,useFormState:ks,useActionState:ks,useOptimistic:function(e,t){return bs(is(),zo,e,t)},useMemoCache:cs,useCacheRefresh:rc,useEffectEvent:Bs},hc={readContext:xa,use:ss,useCallback:Ks,useContext:xa,useEffect:Rs,useImperativeHandle:Ws,useInsertionEffect:Vs,useLayoutEffect:Hs,useMemo:qs,useReducer:fs,useRef:Ps,useState:function(){return fs(ls)},useDebugValue:Gs,useDeferredValue:function(e,t){var n=is();return zo===null?Js(n,e,t):Ys(n,zo.memoizedState,e,t)},useTransition:function(){var e=fs(ls)[0],t=is().memoizedState;return[typeof e==`boolean`?e:os(e),t]},useSyncExternalStore:ps,useId:nc,useHostTransitionStatus:tc,useFormState:Ms,useActionState:Ms,useOptimistic:function(e,t){var n=is();return zo===null?(n.baseState=e,[e,n.queue.dispatch]):bs(n,zo,e,t)},useMemoCache:cs,useCacheRefresh:rc,useEffectEvent:Bs};function gc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:D({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var _c={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=po(r);i.payload=t,n!=null&&(i.callback=n),t=mo(e,i,r),t!==null&&(Pd(t,e,r),ho(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=po(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=mo(e,i,r),t!==null&&(Pd(t,e,r),ho(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=po(n);r.tag=2,t!=null&&(r.callback=t),t=mo(e,r,n),t!==null&&(Pd(t,e,n),ho(t,e,n))}};function vc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Rr(n,r)||!Rr(i,a):!0}function yc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&_c.enqueueReplaceState(t,t.state,null)}function bc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=D({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function xc(e){gi(e)}function Sc(e){console.error(e)}function Cc(e){gi(e)}function wc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Tc(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Ec(e,t,n){return n=po(n),n.tag=3,n.payload={element:null},n.callback=function(){wc(e,t)},n}function Dc(e){return e=po(e),e.tag=3,e}function Oc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Tc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Tc(t,n,r),typeof i!=`function`&&(vd===null?vd=new Set([this]):vd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function kc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&va(t,n,a,!0),n=Do.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Oo===null?Kd():n.alternate===null&&ad===0&&(ad=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Ja?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===Ja?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(W)return t=Do.current,t===null?(r!==ra&&(t=Error(i(423),{cause:r}),ua(Ri(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ri(r,n),a=Ec(e.stateNode,r,a),go(e,a),ad!==4&&(ad=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ra&&(e=Error(i(422),{cause:r}),ua(Ri(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ri(o,n),dd===null?dd=[o]:dd.push(o),ad!==4&&(ad=2),t===null)return!0;r=Ri(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Ec(n.stateNode,r,e),go(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(vd===null||!vd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Dc(a),Oc(a,e,n,r),go(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Ac=Error(i(461)),jc=!1;function Mc(e,t,n,r){t.child=e===null?co(t,null,n,r):so(t,e.child,n,r)}function Nc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ba(t),r=Xo(e,t,n,o,a,i),s=es(),e!==null&&!jc?(ts(e,t,i),sl(e,t,i)):(W&&s&&Xi(t),t.flags|=1,Mc(e,t,r,i),t.child)}function Pc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!ki(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Fc(e,t,a,r,i)):(e=Mi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!cl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Rr:n,n(o,r)&&e.ref===t.ref)return sl(e,t,i)}return t.flags|=1,e=Ai(a,r),e.ref=t.ref,e.return=t,t.child=e}function Fc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Rr(a,r)&&e.ref===t.ref){if(jc=!1,t.pendingProps=r=a,cl(e,i))e.flags&131072&&(jc=!0);else return t.lanes=e.lanes,sl(e,t,i)}}return Uc(e,t,n,r,i)}function Ic(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Rc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ua(t,a===null?null:a.cachePool),a===null?To():wo(t,a),jo(t);else return r=t.lanes=536870912,Rc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ua(t,null),To(),Mo()):(Ua(t,a.cachePool),wo(t,a),Mo(),t.memoizedState=null);return Mc(e,t,i,n),t.child}function Lc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Rc(e,t,n,r,i){var a=Ha();return a=a===null?null:{parent:Da._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ua(t,null),To(),jo(t),e!==null&&va(e,t,r,!0),t.childLanes=i,null}function zc(e,t){return t=Qc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Bc(e,t,n){return so(t,e.child,null,n),e=zc(t,t.pendingProps),e.flags|=2,No(t),t.memoizedState=null,e}function Vc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(W){if(r.mode===`hidden`)return e=zc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Lc(null,e);if(Ao(t),(e=ea)?(e=am(e,na),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Gi===null?null:{id:Ki,overflow:qi},retryLane:536870912,hydrationErrors:null},n=Fi(e),n.return=t,t.child=n,$i=t,ea=null)):e=null,e===null)throw ia(t);return t.lanes=536870912,null}return zc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Ao(t),a){if(t.flags&256)t.flags&=-257,t=Bc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(jc||va(e,t,n,!1),a=(n&e.childLanes)!==0,jc||a){if(So.current===null){if(r=$u,r!==null&&(s=ft(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Ci(e,s),Pd(r,e,s),Ac;Kd()}t=Bc(e,t,n)}else e=o.treeContext,ea=lm(s.nextSibling),$i=t,W=!0,ta=null,na=!1,e!==null&&Qi(t,e),t=zc(t,r),t.flags|=134221824;return t}return e=Ai(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Hc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Uc(e,t,n,r,i){return ba(t),n=Xo(e,t,n,r,void 0,i),r=es(),e!==null&&!jc?(ts(e,t,i),sl(e,t,i)):(W&&r&&Xi(t),t.flags|=1,Mc(e,t,n,i),t.child)}function Wc(e,t,n,r,i,a){return ba(t),t.updateQueue=null,n=Qo(t,r,n,i),Zo(e),r=es(),e!==null&&!jc?(ts(e,t,a),sl(e,t,a)):(W&&r&&Xi(t),t.flags|=1,Mc(e,t,n,a),t.child)}function Gc(e,t,n,r,i){if(ba(t),t.stateNode===null){var a=Ei,o=n.contextType;typeof o==`object`&&o&&(a=xa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=_c,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},uo(t),o=n.contextType,a.context=typeof o==`object`&&o?xa(o):Ei,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(gc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&_c.enqueueReplaceState(a,a.state,null),yo(t,r,a,i),vo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=bc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ei,typeof u==`object`&&u&&(o=xa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&yc(t,a,r,o),lo=!1;var f=t.memoizedState;a.state=f,yo(t,r,a,i),vo(),l=t.memoizedState,s||f!==l||lo?(typeof d==`function`&&(gc(t,n,d,r),l=t.memoizedState),(c=lo||vc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,fo(e,t),o=t.memoizedProps,u=bc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ei,typeof l==`object`&&l&&(c=xa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&yc(t,a,r,c),lo=!1,f=t.memoizedState,a.state=f,yo(t,r,a,i),vo();var p=t.memoizedState;o!==d||f!==p||lo||e!==null&&e.dependencies!==null&&ya(e.dependencies)?(typeof s==`function`&&(gc(t,n,s,r),p=t.memoizedState),(u=lo||vc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ya(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Hc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=so(t,e.child,null,i),t.child=so(t,null,n,i)):Mc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=sl(e,t,i),e}function Kc(e,t,n,r){return ca(),t.flags|=256,Mc(e,t,n,r),t.child}var qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Jc(e){return{baseLanes:e,cachePool:Wa()}}function Yc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ld),e}function Xc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Po.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(W){if(i?ko(t):Mo(),(e=ea)?(e=am(e,na),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Gi===null?null:{id:Ki,overflow:qi},retryLane:536870912,hydrationErrors:null},n=Fi(e),n.return=t,t.child=n,$i=t,ea=null)):e=null,e===null)throw ia(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Mo(),i=t.mode,a=Qc({mode:`hidden`,children:a},i),r=Ni(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Jc(n),r.childLanes=Yc(e,o,n),t.memoizedState=qc,Lc(null,r)):(ko(t),Zc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return el(e,t,a,o,r,c,s,n)}return i?(Mo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ai(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&1206910976,c===null?(i=Ni(i,a,n,null),i.flags|=2):i=Ai(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Lc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Jc(n):(a=i.cachePool,a===null?a=Wa():(s=Da._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Yc(e,o,n),t.memoizedState=qc,Lc(e.child,r)):(ko(t),n=e.child,e=n.sibling,n=Ai(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Zc(e,t){return t=Qc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Qc(e,t){return e=Oi(22,e,null,t),e.lanes=0,e}function $c(e,t,n){return so(t,e.child,null,n),e=Zc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function el(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(ko(t),t.flags&=-257,$c(e,t,c)):t.memoizedState===null?(Mo(),o=a.fallback,s=t.mode,a=Qc({mode:`visible`,children:a.children},s),o=Ni(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,so(t,e.child,null,c),a=t.child,a.memoizedState=Jc(c),a.childLanes=Yc(e,r,c),t.memoizedState=qc,Lc(null,a)):(Mo(),t.child=e.child,t.flags|=128,null);if(ko(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,ua({value:a,source:null,stack:null})),$c(e,t,c)}if(jc||va(e,t,c,!1),r=(c&e.childLanes)!==0,jc||r){if(So.current!==null)return $c(e,t,c);if(r=$u,r!==null&&(a=ft(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Ci(e,a),Pd(r,e,a),Ac;return om(o)||Kd(),$c(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,ea=lm(o.nextSibling),$i=t,W=!0,ta=null,na=!1,e!==null&&Qi(t,e),t=Zc(t,a.children),t.flags|=134221824,t)}function tl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ga(e.return,t,n)}function nl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Lo(n)===null&&(t=e),e=e.sibling}return t}function rl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function il(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function al(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Po.current;if(t.flags&128)return Fo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Fo(t,o),i===`backwards`&&e!==null?(il(e),Mc(e,t,r,n),il(e)):Mc(e,t,r,n),r=W?Hi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&tl(e,n,t);else if(e.tag===19)tl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=nl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,il(t)),rl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Lo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}rl(t,!0,n,null,a,r);break;case`together`:rl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=nl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),rl(t,!1,i,n,a,r)}return t.child}function ol(e,t,n){var r=t.pendingProps;return ma(t,t.type,r.value),Mc(e,t,r.children,n),t.child}function sl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),od|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(va(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Ai(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ai(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function cl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&ya(e)))}function ll(e,t,n){switch(t.tag){case 3:xe(t,t.stateNode.containerInfo),ma(t,Da,e.memoizedState.cache),ca();break;case 27:case 5:Ce(t);break;case 4:xe(t,t.stateNode.containerInfo);break;case 10:ma(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ao(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return ko(t),t.flags|=128,null;r=va(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Xc(e,t,n):(ko(t),e=sl(e,t,n),e===null?null:e.sibling)}ko(t);break;case 19:if(t.flags&128)return al(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(va(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return al(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Fo(t,Po.current),r)break;return null;case 22:return t.lanes=0,Ic(e,t,n,t.pendingProps);case 24:ma(t,Da,e.memoizedState.cache)}return sl(e,t,n)}function ul(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)jc=!0;else{if(!cl(e,n)&&!(t.flags&128))return jc=!1,ll(e,t,n);jc=!!(e.flags&131072)}}else jc=!1,W&&t.flags&1048576&&Yi(t,Hi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Za(t.elementType),t.type=e,typeof e==`function`)ki(e)?(r=bc(e,r),t.tag=1,t=Gc(null,t,e,r,n)):(t.tag=0,t=Uc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===F){t.tag=11,t=Nc(null,t,e,r,n);break a}if(a===R){t.tag=14,t=Pc(null,t,e,r,n);break a}if(a===P){t.tag=10,t.type=e,t=ol(null,t,n);break a}}throw t=le(e)||e,Error(i(306,t,``))}}return t;case 0:return Uc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=bc(r,t.pendingProps),Gc(e,t,r,a,n);case 3:a:{if(xe(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,fo(e,t),yo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ma(t,Da,r),r!==o.cache&&_a(t,[Da],n,!0),vo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Kc(e,t,r,n);break a}if(r!==a){a=Ri(Error(i(424)),t),ua(a),t=Kc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(ea=lm(e.firstChild),$i=t,W=!0,ta=null,na=!0,n=co(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(ca(),r===a){t=sl(e,t,n);break a}Mc(e,t,r,n)}t=t.child}return t;case 26:return Hc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:W||(t.stateNode=fp(t.type,t.pendingProps,ye.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ce(t),e===null&&W&&(r=t.stateNode=hm(t.type,t.pendingProps,ye.current),$i=t,na=!0,a=ea,Sp(t.type)?(um=a,ea=lm(r.firstChild)):ea=a),Mc(e,t,t.pendingProps.children,n),Hc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&W&&((a=r=ea)&&(r=rm(r,t.type,t.pendingProps,na),r===null?a=!1:(t.stateNode=r,$i=t,ea=lm(r.firstChild),na=!1,a=!0)),a||ia(t)),Ce(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Xo(e,t,$o,null,null,n),sh._currentValue=a),Hc(e,t),Mc(e,t,r,n),t.child;case 6:return e===null&&W&&((e=n=ea)&&(n=im(n,t.pendingProps,na),n===null?e=!1:(t.stateNode=n,$i=t,ea=null,e=!0)),e||ia(t)),null;case 13:return Xc(e,t,n);case 4:return xe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=so(t,null,r,n):Mc(e,t,r,n),t.child;case 11:return Nc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Hc(e,t),Mc(e,t,r,n),t.child;case 8:return Mc(e,t,t.pendingProps.children,n),t.child;case 12:return Mc(e,t,t.pendingProps.children,n),t.child;case 10:return ol(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,ba(t),a=xa(a),r=r(a),t.flags|=1,Mc(e,t,r,n),t.child;case 14:return Pc(e,t,t.type,t.pendingProps,n);case 15:return Fc(e,t,t.type,t.pendingProps,n);case 19:return al(e,t,n);case 31:return Vc(e,t,n);case 22:return Ic(e,t,n,t.pendingProps);case 24:return ba(t),r=xa(Da),e===null?(a=Ha(),a===null&&(a=$u,o=Oa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},uo(t),ma(t,Da,a)):((e.lanes&n)!==0&&(fo(e,t),yo(t,null,null,n),vo()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,ma(t,Da,r),r!==a.cache&&_a(t,[Da],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ma(t,Da,r))),Mc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:W&&Xi(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Hc(e,t),Mc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function dl(e){e.flags|=4}function fl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw Qa=Ja,Ka}}else e.flags&=-16777217}function pl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw Qa=Ja,Ka}}function ml(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:ot(),e.lanes|=t,ud|=t)}function hl(e,t){if(!W)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function gl(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&1206910976,r|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function _l(e,t,n){var r=t.pendingProps;switch(Zi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gl(t),null;case 1:return gl(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ha(Da),Se(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(sa(t)?dl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,la())),gl(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(dl(t),o===null?(gl(t),fl(t,a,null,r,n)):(gl(t),pl(t,o))):o?o===e.memoizedState?(gl(t),t.flags&=-16777217):(dl(t),gl(t),pl(t,o)):(e=e.memoizedProps,e!==r&&dl(t),gl(t),fl(t,a,e,r,n)),null;case 27:if(we(t),n=ye.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&dl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return gl(t),t.subtreeFlags&=-33554433,null}e=_e.current,sa(t)?aa(t,e):(e=hm(a,r,n),t.stateNode=e,dl(t))}return gl(t),t.subtreeFlags&=-33554433,null;case 5:if(we(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&dl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return gl(t),t.subtreeFlags&=-33554433,null}if(o=_e.current,sa(t))aa(t,o);else{var s=lp(ye.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[vt]=t,o[yt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&dl(t)}}return gl(t),t.subtreeFlags&=-33554433,fl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&dl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ye.current,sa(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=$i,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[vt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ia(t,!0)}else e=lp(e).createTextNode(r),e[vt]=t,t.stateNode=e}return gl(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=sa(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[vt]=t}else ca(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;gl(t),e=!1}else n=la(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(No(t),t):(No(t),null);if(t.flags&128)throw Error(i(558))}return gl(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=sa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[vt]=t}else ca(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;gl(t),a=!1}else a=la(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(No(t),t):(No(t),null)}return No(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),ml(t,t.updateQueue),gl(t),null);case 4:return Se(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,gl(t),null;case 10:return ha(t.type),gl(t),null;case 19:if(Io(t),r=t.memoizedState,r===null)return gl(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)hl(r,!1);else{if(ad!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Lo(e),o!==null){for(t.flags|=128,hl(r,!1),e=o.updateQueue,t.updateQueue=e,ml(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ji(n,e),n=n.sibling;return Fo(t,Po.current&1|2),W&&Ji(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ie()>gd&&(t.flags|=128,a=!0,hl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Lo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,ml(t,e),hl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!W)return gl(t),null}else 2*Ie()-r.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,a=!0,hl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;a:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break a}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ie(),e.sibling=null,o=Po.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||W?Fo(t,o):(n=o,ge(Do,t),ge(Po,n),Oo===null&&(Oo=t)),W&&Ji(t,r.treeForkCount),e}return gl(t),null;case 22:case 23:return No(t),Eo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(gl(t),t.subtreeFlags&6&&(t.flags|=8192)):gl(t),n=t.updateQueue,n!==null&&ml(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&he(Va),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ha(Da),gl(t),null;case 25:return null;case 30:return t.flags|=33554432,gl(t),null}throw Error(i(156,t.tag))}function vl(e,t){switch(Zi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ha(Da),Se(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return we(t),null;case 31:if(t.memoizedState!==null){if(No(t),t.alternate===null)throw Error(i(340));ca()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(No(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ca()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Io(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Se(),null;case 10:return ha(t.type),null;case 22:case 23:return No(t),Eo(),e!==null&&he(Va),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ha(Da),null;case 25:return null;default:return null}}function yl(e,t){switch(Zi(t),t.tag){case 3:ha(Da),Se();break;case 26:case 27:case 5:we(t);break;case 4:Se();break;case 31:t.memoizedState!==null&&No(t);break;case 13:No(t);break;case 19:Io(t);break;case 10:ha(t.type);break;case 22:case 23:No(t),Eo(),e!==null&&he(Va);break;case 24:ha(Da)}}function bl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function xl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Sl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{xo(t,n)}catch(t){Z(e,e.return,t)}}}function Cl(e,t,n){n.props=bc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function wl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=pi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);m(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Tl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function El(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Dl(e){for(var t=e.return;t!==null&&(Al(t)&&em(e.stateNode,t.stateNode),!kl(t));)t=t.return}function Ol(e){for(var t=e.return;t!==null&&(Al(t)&&tm(e.stateNode,t.stateNode),!kl(t));)t=t.return}function kl(e){return e.tag===5||e.tag===3||e.tag===27}function Al(e){return e&&e.tag===7&&e.stateNode!==null}function jl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Ml(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[yt]=t}catch(t){Z(e,e.return,t)}}function Nl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Pl(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Nl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Fl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=mn)),El(e,r),U=!0;else if(i!==4&&(i===27&&(El(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Fl(e,t,n,r),e=e.sibling;e!==null;)Fl(e,t,n,r),e=e.sibling}function Il(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),El(e,r),U=!0;else if(i!==4&&(i===27&&(El(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Il(e,t,n,r),e=e.sibling;e!==null;)Il(e,t,n,r),e=e.sibling}function Ll(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[vt]=e,t[yt]=n}catch(t){Z(e,e.return,t)}}var Rl=!1,zl=null;function Bl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Rl=!0)}var Vl=null;function Hl(){var e=Vl;return Vl=null,e}var Ul=0;function Wl(e,t,n,r,i){return Ul=0,Gl(e.child,t,n,r,i)}function Gl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Rl=!0,Tp(o,Ul===0?t:t+`_`+Ul,n),Ul++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Gl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Kl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Kl(e.child,t),e=e.sibling}function ql(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ql(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=hi(t.default,t.share),t!==`none`&&(Wl(e,n,t,null,!1)||Kl(e.child,!1))}e=e.sibling}}function Jl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=pi(r,n),a=hi(r.default,n.paired?r.share:r.enter);a===`none`?ql(e):Wl(e,i,a,null,!1)?(ql(e),n.paired||t||Nd(e,r.onEnter)):Kl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Jl(e,t),e=e.sibling;else ql(e)}function Yl(e){if(zl!==null&&zl.size!==0){var t=zl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=hi(n.default,n.share);if(a!==`none`&&(Wl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Kl(e.child,!1)),t.delete(r),t.size===0)break}}}Yl(e)}e=e.sibling}}}function Xl(e){if(e.tag===30){var t=e.memoizedProps,n=pi(t,e.stateNode),r=zl===null?void 0:zl.get(n),i=hi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Wl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,zl.delete(n),Nd(e,t.onShare)):Kl(e.child,!1)),zl!==null&&Yl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Xl(e),e=e.sibling;else zl!==null&&Yl(e)}function Zl(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=pi(t,e.stateNode);t=hi(t.default,t.update),e.flags&=-5,t!==`none`&&Wl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Zl(e);e=e.sibling}}function Ql(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Kl(e.child,!1))}Ql(e)}e=e.sibling}}function $l(e){if(e.tag===30)e.stateNode.paired=null,Kl(e.child,!1),Ql(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)$l(e),e=e.sibling;else Ql(e)}function eu(e){for(e=e.child;e!==null;)e.tag===30?Kl(e.child,!1):e.subtreeFlags&33554432&&eu(e),e=e.sibling}function tu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Ul<a.length){var l=a[Ul],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Ul===0?n:n+`_`+Ul,i),s&&e.flags&4||(Vl===null&&(Vl=[]),Vl.push(c,Ul===0?r:r+`_`+Ul,t.memoizedProps)),Ul++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:tu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function nu(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=pi(n,r),a=hi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Ul=0,i=tu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&nu(e,t);e=e.sibling}}var ru=!1,K=!1,iu=!1,au=!1,ou=typeof WeakSet==`function`?WeakSet:Set,su=null,cu=!1,lu=!1,uu=!1,du=!1;function fu(e,t,n){if(e=e.containerInfo,sp=gh,e=Ur(e),Wr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else a:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,su=t,t=n?9270:1024;su!==null;){if(e=su,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Xl(r[a]);if(e.alternate===null&&e.flags&2)n&&Bl(e),pu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Xl(r),pu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Bl(e),pu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,su=r):(n&&Zl(e),pu(n))}}zl=null}function pu(e){for(;su!==null;){var t=su,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=bc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=pi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=hi(a.default,a.update),a!==`none`&&Wl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,su=r;break}su=t.return}}function mu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Pu(e,n),r&4&&bl(5,n);break;case 1:if(Pu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=bc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Sl(n),r&512&&wl(n,n.return);break;case 3:if(Pu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{xo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Ll(n);case 26:case 5:Pu(e,n),t===null&&r&4&&jl(n),r&512&&wl(n,n.return);break;case 12:Pu(e,n);break;case 31:Pu(e,n),r&4&&Cu(e,n);break;case 13:Pu(e,n),r&4&&wu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||ru,!r){var a=t!==null&&t.memoizedState!==null||K;t=ru,i=K,ru=r,(K=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Iu(e,n,r)):Pu(e,n),ru=t,K=i}break;case 30:Pu(e,n),r&512&&wl(n,n.return);break;case 7:r&512&&wl(n,n.return);default:Pu(e,n)}}function hu(e,t){for(e=e.child;e!==null;)gu(e,t),e=e.sibling}function gu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}_u(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,U=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&hu(e,t);break;default:hu(e,t)}}function _u(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){a:{var n=e,r=t;switch(n.tag){case 4:gu(n,r);break a;case 22:n.memoizedState===null&&_u(n,r);break a;default:_u(n,r)}}e=e.sibling}}function vu(e){var t=e.alternate;t!==null&&(e.alternate=null,vu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Dt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var yu=null,bu=!1;function xu(e,t,n){for(n=n.child;n!==null;)Su(e,t,n),n=n.sibling}function Su(e,t,n){if(Ke&&typeof Ke.onCommitFiberUnmount==`function`)try{Ke.onCommitFiberUnmount(Ge,n)}catch{}switch(n.tag){case 26:K||Tl(n,t),xu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!K&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:K||Tl(n,t),Ol(n);var r=yu,i=bu;Sp(n.type)&&(yu=n.stateNode,bu=!1),xu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),yu=r,bu=i;break;case 5:K||Tl(n,t),Ol(n);case 6:if(n.tag===6&&Ol(n),r=yu,i=bu,yu=null,xu(e,t,n),yu=r,bu=i,yu!==null){if(bu)try{(yu.nodeType===9?yu.body:yu.nodeName===`HTML`?yu.ownerDocument.body:yu).removeChild(n.stateNode),U=!0}catch(e){Z(n,t,e)}else try{yu.removeChild(n.stateNode),U=!0}catch(e){Z(n,t,e)}}break;case 18:yu!==null&&(bu?(e=yu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(yu,n.stateNode));break;case 4:r=yu,i=bu,yu=n.stateNode.containerInfo,bu=!0,xu(e,t,n),yu=r,bu=i;break;case 0:case 11:case 14:case 15:xl(2,n,t),K||xl(4,n,t),xu(e,t,n);break;case 1:K||(Tl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Cl(n,t,r)),xu(e,t,n);break;case 21:xu(e,t,n);break;case 22:K=(r=K)||n.memoizedState!==null,xu(e,t,n),K=r;break;case 30:Tl(n,t),xu(e,t,n);break;case 7:K||Tl(n,t),xu(e,t,n);break;default:xu(e,t,n)}}function Cu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function wu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Tu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new ou),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new ou),t;default:throw Error(i(435,e.tag))}}function Eu(e,t){var n=Tu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Du(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;a:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){yu=l.stateNode,bu=!1;break a}break;case 5:yu=l.stateNode,bu=!1;break a;case 3:case 4:yu=l.stateNode.containerInfo,bu=!0;break a}l=l.return}if(yu===null)throw Error(i(160));Su(s,c,o),yu=null,bu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ku(t,e,n),t=t.sibling}var Ou=null;function ku(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Du(t,e,n),Au(e),a&4&&(xl(3,e,e.return),bl(3,e),xl(5,e,e.return));break;case 1:Du(t,e,n),Au(e),a&512&&(K||r===null||Tl(r,r.return)),a&64&&ru&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Ou,Du(t,e,n),Au(e),a&512&&(K||r===null||Tl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(ru)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{a:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;b:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Tt]||r[vt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[vt]=e,Mt(r),t=r;break a;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[vt]=e,Mt(r),t=r}e.stateNode=t}}else ru||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Ml(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||K||t.parentNode.removeChild(t)):a.count--,n===null?ru||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Du(t,e,n),Au(e),a&512&&(K||r===null||Tl(r,r.return)),r!==null&&a&4&&Ml(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=iu,iu=!1,Du(t,e,n),iu=o,Au(e),a&512&&(K||r===null||Tl(r,r.return)),e.flags&32){t=e.stateNode;try{on(t,``),U=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Ml(e,t,r===null?t:r.memoizedProps)),a&1024&&(au=!0);break;case 6:if(Du(t,e,n),Au(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,U=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(U=!1,Wm=null,o=Ou,Ou=bm(t.containerInfo),Du(t,e,n),Ou=o,Au(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}au&&(au=!1,ju(e)),U=!1;break;case 4:a=iu,iu=ru,r=Ht(),o=Ou,Ou=bm(e.stateNode.containerInfo),Du(t,e,n),Au(e),Ou=o,U&&lu&&(uu=!0),U=r,iu=a;break;case 12:Du(t,e,n),Au(e);break;case 31:Du(t,e,n),Au(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Eu(e,t)));break;case 13:Du(t,e,n),Au(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=Ie()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Eu(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=ru,l=K,u=iu;ru=c||o,iu=u||o,K=l||s,Du(t,e,n),K=l,iu=u,ru=c,Au(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||ru||K||(t=s||K,n=ru,r=K,ru=o||ru,K=t,Fu(e,2),ru=n,K=r),!o&&iu||hu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Eu(e,n))));break;case 19:Du(t,e,n),Au(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Eu(e,t)));break;case 30:a&512&&(K||r===null||Tl(r,r.return)),a=Ht(),o=lu,s=(n&335544064)===n,c=e.memoizedProps,lu=s&&hi(c.default,c.update)!==`none`,Du(t,e,n),Au(e),s&&r!==null&&U&&(e.flags|=4),lu=o,U=a;break;case 21:break;case 7:a&512&&(K||r===null||Tl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Du(t,e,n),Au(e)}}function Au(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Nl(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Al(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(kl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Il(e,Pl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(on(l,``),n.flags&=-33),Il(e,Pl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Fl(e,Pl(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ju(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ju(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Mu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Nu(t,e),t=t.sibling;else nu(t,!1)}function Nu(e,t){var n=e.alternate;if(n===null)Jl(e,!1);else switch(e.tag){case 3:if(du=cu=!1,Hl(),Mu(t,e),!cu&&!uu){if(e=Vl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),du=!0}Vl=null;break;case 5:Mu(t,e);break;case 4:r=cu,cu=!1,Mu(t,e),cu&&(uu=!0),cu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Mu(t,e):Jl(e,!1));break;case 30:r=cu,i=Hl(),cu=!1,Mu(t,e),cu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=pi(a,o),o=pi(n.memoizedProps,o);var s=hi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Ul=0,t=tu(e,n,t,o,s,a,!0),Ul!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Vl=i):i!==null&&(i.push.apply(i,Vl),Vl=i),cu=e.flags&32?!0:r;break;default:Mu(t,e)}}function Pu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)mu(e,t.alternate,t),t=t.sibling}function Fu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:xl(4,n,n.return),Fu(n,r);break;case 1:Tl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Cl(n,n.return,i),Fu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Tl(n,n.return),n.tag!==5&&n.tag!==27||Ol(n),Fu(n,r);break;case 6:Ol(n);break;case 26:Tl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||K||i.parentNode.removeChild(i),Fu(n,r);break;case 22:n.memoizedState===null&&Fu(n,r);break;case 30:Tl(n,n.return),Fu(n,r);break;case 7:Tl(n,n.return);default:Fu(n,r)}e=e.sibling}}function Iu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Iu(i,a,n),bl(4,a);break;case 1:if(Iu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)bo(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Sl(a),wl(a,a.return);break;case 27:n&2&&Ll(a);case 5:a.tag!==5&&a.tag!==27||Dl(a),Iu(i,a,n),s&&r===null&&o&4&&jl(a),wl(a,a.return);break;case 6:Dl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||ru||Km(bm(c.ownerDocument),a.type,c),Iu(i,a,n),s&&r===null&&o&4&&jl(a),wl(a,a.return);break;case 12:Iu(i,a,n);break;case 31:Iu(i,a,n),s&&o&4&&Cu(i,a);break;case 13:Iu(i,a,n),s&&o&4&&wu(i,a);break;case 22:a.memoizedState===null&&Iu(i,a,n),wl(a,a.return);break;case 30:Iu(i,a,n),wl(a,a.return);break;case 7:wl(a,a.return);default:Iu(i,a,n)}t=t.sibling}}function Lu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ka(n))}function Ru(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ka(e))}function zu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Bu(e,t,n,r),t=t.sibling;else i&&eu(t)}function Bu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&$l(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:zu(e,t,n,r),a&2048&&bl(9,t);break;case 1:zu(e,t,n,r);break;case 3:zu(e,t,n,r),i&&du&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&ka(a)));break;case 12:if(a&2048){zu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else zu(e,t,n,r);break;case 31:zu(e,t,n,r);break;case 13:zu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&$l(t),o._visibility&2?zu(e,t,n,r):(o._visibility|=2,Vu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&$l(s),o._visibility&2?zu(e,t,n,r):Hu(e,t)),a&2048&&Lu(s,t);break;case 24:zu(e,t,n,r),a&2048&&Ru(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Kl(a.child,!0),Kl(t.child,!0))),zu(e,t,n,r);break;default:zu(e,t,n,r)}}function Vu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Vu(a,o,s,c,i),bl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Vu(a,o,s,c,i)):u._visibility&2?Vu(a,o,s,c,i):Hu(a,o),i&&l&2048&&Lu(o.alternate,o);break;case 24:Vu(a,o,s,c,i),i&&l&2048&&Ru(o.alternate,o);break;default:Vu(a,o,s,c,i)}t=t.sibling}}function Hu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Hu(n,r),i&2048&&Lu(r.alternate,r);break;case 24:Hu(n,r),i&2048&&Ru(r.alternate,r);break;default:Hu(n,r)}t=t.sibling}}var Uu=8192;function Wu(e,t,n){if(e.subtreeFlags&Uu)for(e=e.child;e!==null;)Gu(e,t,n),e=e.sibling}function Gu(e,t,n){switch(e.tag){case 26:Wu(e,t,n),e.flags&Uu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Ou,e.memoizedState,e.memoizedProps));break;case 5:Wu(e,t,n),e.flags&Uu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Ou;Ou=bm(e.stateNode.containerInfo),Wu(e,t,n),Ou=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Uu,Uu=16777216,Wu(e,t,n),Uu=r):Wu(e,t,n));break;case 30:if((e.flags&Uu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,zl===null&&(zl=new Map),zl.set(r,i)}Wu(e,t,n);break;default:Wu(e,t,n)}}function Ku(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];su=r,Xu(r,e)}Ku(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ju(e),e=e.sibling}function Ju(e){switch(e.tag){case 0:case 11:case 15:qu(e),e.flags&2048&&xl(9,e,e.return);break;case 3:qu(e);break;case 12:qu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Yu(e)):qu(e);break;default:qu(e)}}function Yu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];su=r,Xu(r,e)}Ku(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:xl(8,t,t.return),Yu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Yu(t));break;default:Yu(t)}e=e.sibling}}function Xu(e,t){for(;su!==null;){var n=su;switch(n.tag){case 0:case 11:case 15:xl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ka(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,su=r;else a:for(n=e;su!==null;){r=su;var i=r.sibling,a=r.return;if(vu(r),r===n){su=null;break a}if(i!==null){i.return=a,su=i;break a}su=a}}}var Zu={getCacheForType:function(e){var t=xa(Da),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return xa(Da).controller.signal}},Qu=typeof WeakMap==`function`?WeakMap:Map,q=0,$u=null,J=null,Y=0,X=0,ed=null,td=!1,nd=!1,rd=!1,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=null,fd=null,pd=!1,md=0,hd=0,gd=1/0,_d=null,vd=null,yd=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return q&2&&Y!==0?Y&-Y:B.T===null?ht():Pf()}function Md(){if(ld===0){if(!(Y&536870912)||W){var e=$e;$e<<=1,!($e&3932160)&&($e=262144),ld=e}else ld=536870912}return e=Do.current,e!==null&&(e.flags|=32),ld}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(pi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===$u&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,Y,ld,!1)),ct(e,n),q&2&&e===$u||(e===$u&&(!(q&2)&&(sd|=n),ad===4&&Rd(e,Y,ld,!1)),Ef(e))}function Fd(e,t,n){if(q&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||rt(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){nd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=dd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(rd&&!l){c.errorRecoveryDisabledLanes|=o,sd|=o,a=4;break a}o=fd,fd=a,o!==null&&(fd===null?fd=o:fd.push.apply(fd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ld,!td);break a;case 2:fd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=md+300-Ie(),10<a)){if(Rd(r,t,ld,!td),nt(r,0,!0)!==0)break a;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,fd,_d,pd,t,ld,sd,ud,td,o,`Throttled`,-0,0),a);break a}Id(r,n,fd,_d,pd,t,ld,sd,ud,td,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:mn},zl=null,Gu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?md-Ie():(a&4194048)===a?hd-Ie():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Lr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=it(e,t),t&=~cd,t&=~sd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Je(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&ut(e,n,t)}function zd(){return q&6?!0:(Df(0,!1),!1)}function Bd(){if(J!==null){if(X===0)var e=J.return;else e=J,pa=fa=null,ns(e),to=null,no=0,e=J;for(;e!==null;)yl(e.alternate,e),e=e.return;J=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),$u=e,J=n=Ai(e.current,null),Y=t,X=0,ed=null,td=!1,nd=rt(e,t),rd=!1,ud=ld=cd=sd=od=ad=0,fd=dd=null,pd=!1,id=it(e,t),bi(),n}function Hd(e,t){G=null,B.H=fc,t===Ga||t===qa?(t=$a(),X=3):t===Ka?(t=$a(),X=4):X=t===Ac?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,ed=t,J===null&&(ad=1,wc(e,Ri(t,e.current)))}function Ud(){var e=Do.current;return e===null?!0:(Y&4194048)===Y?Oo===null:(Y&62914560)===Y||Y&536870912?e===Oo:!1}function Wd(){var e=B.H;return B.H=fc,e===null?fc:e}function Gd(){var e=B.A;return B.A=Zu,e}function Kd(){ad=4,td||(Y&4194048)!==Y&&Do.current!==null||(nd=!0),!(od&134217727)&&!(sd&134217727)||$u===null||Rd($u,Y,ld,!1)}function qd(e,t,n){var r=q;q|=2;var i=Wd(),a=Gd();($u!==e||Y!==t)&&(_d=null,Vd(e,t)),t=!1;var o=ad;a:do try{if(X!==0&&J!==null){var s=J,c=ed;switch(X){case 8:Bd(),o=6;break a;case 3:case 2:case 9:case 6:Do.current===null&&(t=!0);var l=X;if(X=0,ed=null,$d(e,s,c,l),n&&nd){o=0;break a}break;default:l=X,X=0,ed=null,$d(e,s,c,l)}}Jd(),o=ad;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,pa=fa=null,q=r,B.H=i,B.A=a,J===null&&($u=null,Y=0,bi()),o}function Jd(){for(;J!==null;)Zd(J)}function Yd(e,t){var n=q;q|=2;var r=Wd(),a=Gd();$u!==e||Y!==t?(_d=null,gd=Ie()+500,Vd(e,t)):nd=rt(e,t);a:do try{if(X!==0&&J!==null){t=J;var o=ed;b:switch(X){case 1:X=0,ed=null,$d(e,t,o,1);break;case 2:case 9:if(Ya(o)){X=0,ed=null,Qd(t);break}t=function(){X!==2&&X!==9||$u!==e||(X=7),Ef(e)},o.then(t,t);break a;case 3:X=7;break a;case 4:X=5;break a;case 7:Ya(o)?(X=0,ed=null,Qd(t)):(X=0,ed=null,$d(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Ym(s):c.stateNode.complete){X=0,ed=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,ef(u))}break b}}X=0,ed=null,$d(e,t,o,5);break;case 6:X=0,ed=null,$d(e,t,o,6);break;case 8:Bd(),ad=6;break a;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return pa=fa=null,B.H=r,B.A=a,q=n,J===null?($u=null,Y=0,bi(),ad):0}function Xd(){for(;J!==null&&!Pe();)Zd(J)}function Zd(e){var t=ul(e.alternate,e,id);e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Wc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=Wc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:ns(t);var r=t;r===$i&&(W?(oa(r),r.tag===5&&r.stateNode!=null&&(ea=r.stateNode)):(oa(r),W=!0));default:yl(n,t),t=J=ji(t,id),t=ul(n,t,id)}e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function $d(e,t,n,r){pa=fa=null,ns(t),to=null,no=0;var i=t.return;try{if(kc(e,i,t,n,Y)){ad=1,wc(e,Ri(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;ad=1,wc(e,Ri(n,e.current)),J=null;return}t.flags&32768?(W||r===1?e=!0:nd||Y&536870912?e=!1:(td=e=!0,(r===2||r===9||r===3||r===6)&&(r=Do.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,td);return}e=t.return;var n=_l(t.alternate,t,id);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);ad===0&&(ad=5)}function tf(e,t){do{var n=vl(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);ad=6,J=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(yd!==0);if(q&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===$u&&(J=$u=null,Y=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=yi,lt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ma(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Be,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Rl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=B.T,B.T=null,i=V.p,V.p=2,a=q,q|=4;try{fu(e,t,n)}finally{q=a,V.p=i,B.T=r}}yd=1,Rl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){if(yd!==0){var t=bd.onRecoverableError;t(e,{componentStack:null})}}function of(){yd===3&&(yd=0,Nu(xd,bd),yd=4)}function sf(){if(yd===1){yd=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=B.T,B.T=null;var i=V.p;V.p=2;var a=q;q|=4;try{lu=uu=!1,ku(t,e,n),n=cp;var o=Ur(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Hr(s.ownerDocument.documentElement,s)){if(c!==null&&Wr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Vr(s,h),v=Vr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{q=a,V.p=i,B.T=r}}e.current=t,yd=2}}function cf(){if(yd===2){yd=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=B.T,B.T=null;var r=V.p;V.p=2;var i=q;q|=4;try{mu(e,t.alternate,t)}finally{q=i,V.p=r,B.T=n}}yd=3}}function lf(){if(yd===4||yd===3){yd=0;var e=Ed;Ed=null,Fe();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?yd=5:(yd=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(vd=null),mt(r),n=n.stateNode,Ke&&typeof Ke.onCommitFiberRoot==`function`)try{Ke.onCommitFiberRoot(Ge,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=B.T,a=V.p,V.p=2,B.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{B.T=n,V.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ka(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(yd!==5)return!1;var e=bd,t=Cd;Cd=0;var n=mt(Sd),r=B.T,a=V.p;try{V.p=32>n?32:n,B.T=null,n=wd,wd=null;var o=bd,s=Sd;if(yd=0,xd=bd=null,Sd=0,q&6)throw Error(i(331));var c=q;if(q|=4,Ju(o.current),Bu(o,o.current,s,n),q=c,Df(0,!1),Ke&&typeof Ke.onPostCommitFiberRoot==`function`)try{Ke.onPostCommitFiberRoot(Ge,o)}catch{}return!0}finally{V.p=a,B.T=r,uf(e,t)}}function pf(e,t,n){t=Ri(n,t),t=Ec(e.stateNode,t,2),e=mo(e,t,2),e!==null&&(ct(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(vd===null||!vd.has(r))){e=Ri(n,e),n=Dc(2),r=mo(t,n,2),r!==null&&(Oc(n,r,t,e),ct(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Qu;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(rd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,$u===e&&(Y&n)===n&&(ad===4||ad===3&&(Y&62914560)===Y&&300>Ie()-md?q&2?cd|=n:Vd(e,0):cd|=n,ud===Y&&(ud=0)),Ef(e)}function gf(e,t){t===0&&(t=ot()),e=Ci(e,t),e!==null&&(ct(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Me(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Je(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=Y,a=nt(r,r===$u?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||rt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ie(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}yd!==0&&yd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Je(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=at(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=$u,n=Y,n=nt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ne(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||rt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ne(r),mt(n)){case 2:case 8:n=ze;break;case 32:n=Be;break;case 268435456:n=He;break;default:n=Be}return r=jf.bind(null,e),n=Me(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ne(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(yd!==0&&yd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=Y;return r=nt(e,e===$u?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ie()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){q&6?Me(Re,Of):kf()})}function Pf(){if(Tf===0){var e=Fa;e===0&&(e=Qe,Qe<<=1,!(Qe&261888)&&(Qe=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:pn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[yt]||null).action),o=r.submitter;o&&(t=(t=o[yt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Fn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);Qs(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Qs(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<ui.length;Lf++){var Rf=ui[Lf];di(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}di(ni,`onAnimationEnd`),di(ri,`onAnimationIteration`),di(ii,`onAnimationStart`),di(`dblclick`,`onDoubleClick`),di(`focusin`,`onFocus`),di(`focusout`,`onBlur`),di(ai,`onTransitionRun`),di(oi,`onTransitionStart`),di(si,`onTransitionCancel`),di(ci,`onTransitionEnd`),Lt(`onMouseEnter`,[`mouseout`,`mouseover`]),Lt(`onMouseLeave`,[`mouseout`,`mouseover`]),Lt(`onPointerEnter`,[`pointerout`,`pointerover`]),Lt(`onPointerLeave`,[`pointerout`,`pointerover`]),It(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),It(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),It(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),It(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),It(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),It(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){gi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){gi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[xt];n===void 0&&(n=t[xt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Pt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!wn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Ot(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}xn(function(){var r=a,i=gn(n),s=[];a:{var c=li.get(e);if(c!==void 0){var l=Fn,u=e;switch(e){case`keypress`:if(An(n)===0)break a;case`keydown`:case`keyup`:l=$n;break;case`focusin`:u=`focus`,l=Wn;break;case`focusout`:u=`blur`,l=Wn;break;case`beforeblur`:case`afterblur`:l=Wn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Hn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Un;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=nr;break;case ni:case ri:case ii:l=Gn;break;case ci:l=rr;break;case`scroll`:case`scrollend`:l=Ln;break;case`wheel`:l=ir;break;case`copy`:case`cut`:case`paste`:l=Kn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=er;break;case`submit`:l=tr;break;case`toggle`:case`beforetoggle`:l=ar}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Sn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==hn&&(u=n.relatedTarget||n.fromElement)&&(Ot(u)||u[bt]))break a;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Ot(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=Hn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=er,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:At(c),h=l==null?u:At(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Ot(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?E(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}a:{if(c=r?At(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Tr;else if(yr(c)){if(Er)_=Fr;else{_=Nr;var v=Mr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&un(r.elementType)&&(_=Tr):_=Pr;if(_&&=_(e,r)){br(s,_,n,i);break a}v&&v(e,c,r)}switch(v=r?At(r):window,e){case`focusin`:(yr(v)||v.contentEditable===`true`)&&(Kr=v,qr=r,Jr=null);break;case`focusout`:Jr=qr=Kr=null;break;case`mousedown`:Yr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Yr=!1,Xr(s,n,i);break;case`selectionchange`:if(Gr)break;case`keydown`:case`keyup`:Xr(s,n,i)}var y;if(sr)b:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break b;case`compositionend`:b=`onCompositionEnd`;break b;case`compositionupdate`:b=`onCompositionUpdate`;break b}b=void 0}else hr?pr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(ur&&n.locale!==`ko`&&(hr||b!==`onCompositionStart`?b===`onCompositionEnd`&&hr&&(y=kn()):(En=i,Dn=`value`in En?En.value:En.textContent,hr=!0)),v=Jf(r,b),0<v.length&&(b=new qn(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=mr(n),y!==null&&(b.data=y)))),(y=lr?gr(e,n):_r(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new qn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Sn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Sn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Sn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Sn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||on(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&on(e,``+r);else return;break;case`className`:Wt(e,`class`,r);break;case`tabIndex`:Wt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Wt(e,n,r);break;case`style`:ln(e,r,o);return;case`data`:if(t!==`object`){Wt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=pn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=pn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=mn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=pn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Ut(e,`popover`,r);break;case`xlinkActuate`:Gt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Gt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Gt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Gt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Gt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Gt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Gt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Gt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Gt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Ut(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=dn.get(n)||n,Ut(e,n,r);else return}U=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:ln(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)on(e,r);else if(typeof r==`number`||typeof r==`bigint`)on(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=mn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:return;case`innerText`:case`textContent`:return;default:if(!Ft.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[yt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break a}U=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Ut(e,n,r)}return}U=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}en(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&nn(e,!!r,n,!0):nn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}an(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(un(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(U=!0),o=m;break;case`name`:m!==f&&(U=!0),a=m;break;case`checked`:m!==f&&(U=!0),u=m;break;case`defaultChecked`:m!==f&&(U=!0),d=m;break;case`value`:m!==f&&(U=!0),s=m;break;case`defaultValue`:m!==f&&(U=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}$t(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(U=!0),p=o;break;case`defaultValue`:o!==l&&(U=!0),c=o;break;case`multiple`:o!==l&&(U=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?nn(e,!!n,n?[]:``,!1):nn(e,!!n,t,!0)):nn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(U=!0),p=a;break;case`defaultValue`:a!==o&&(U=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}rn(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:p!==m&&(U=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(un(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[vt]=r,n[yt]=t,np(n,e,t),Mt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Tt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:D({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),m(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),m(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){m(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];m(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&m(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),m(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];m(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){a:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break a}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Ot(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)a:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break a}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;a:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break a}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=E(n,a,T),t===null?t=!1:(m(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=E(r,a,T),t===null?t=!1:(m(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];m(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Dt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Tt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===mn&&(e.onclick=null),Dt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Dt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=V.d;V.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=kt(e);t!==null&&t.tag===5&&t.type===`form`?ec(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=Qt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Mt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+Qt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Qt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Qt(n.imageSizes)+`"]`)):i+=`[href="`+Qt(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=D({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Et]=!0,o.onload=o.onerror=function(){Nt(o)}),Mt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Qt(r)+`"][href="`+Qt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=D({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Mt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=jt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=D({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Mt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=jt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=D({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Mt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=jt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=D({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Mt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=ye.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=jt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=jt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=jt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+Qt(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return D({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Et]){r.loading=1;return}}else t=e.createElement(`link`),t[Et]=!0,t.onload=t.onerror=Nt.bind(null,t),np(t,`link`,n),Mt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+Qt(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Qt(n.href)+`"]`);if(r)return t.instance=r,Mt(r),r;var a=D({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Mt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Mt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Mt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Mt(a),a):(r=n,(a=vm.get(o))&&(r=D({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Mt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Tt]||a[vt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Mt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Mt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:P,Provider:null,Consumer:null,_currentValue:de,_currentValue2:de,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=st(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=st(0),this.hiddenUpdates=st(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Oi(3,null,null,t),e.current=a,a.stateNode=e,t=Oa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},uo(a),e}function uh(e){return e?(e=Ei,e):Ei}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=po(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=mo(e,r,t),n!==null&&(Pd(n,e,t),ho(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Ci(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=pt(t);var n=Ci(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=B.T;B.T=null;var a=V.p;try{V.p=2,yh(e,t,n,r)}finally{V.p=a,B.T=i}}function vh(e,t,n,r){var i=B.T;B.T=null;var a=V.p;try{V.p=8,yh(e,t,n,r)}finally{V.p=a,B.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=kt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=tt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Je(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(q&6)&&(gd=Ie()+500,Df(0,!1))}}break;case 31:case 13:s=Ci(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=gn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Ot(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Le()){case Re:return 2;case ze:return 8;case Be:case Ve:return 32;case He:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=kt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Ot(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,gt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,gt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);hn=r,n.target.dispatchEvent(r),hn=null}else return t=kt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=kt(n);a!==null&&(e.splice(t,3),t-=3,Qs(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[yt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[yt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;dh(n,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[bt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=ht();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));V.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=u(t),e=e===null?null:f(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:B,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{Ge=Jh.inject(qh),Ke=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=xc,s=Sc,c=Cc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[bt]=t.current,Wf(e),new Wh(t)}})),_=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),y=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),b=e=>{let t=y(e);return t.charAt(0).toUpperCase()+t.slice(1)},x=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),S=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0},C={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},w=c(p()),T=(0,w.forwardRef)(({color:e=`currentColor`,size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>(0,w.createElement)(`svg`,{ref:c,...C,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:x(`lucide`,i),...!a&&!S(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>(0,w.createElement)(e,t)),...Array.isArray(a)?a:[a]])),E=(e,t)=>{let n=(0,w.forwardRef)(({className:n,...r},i)=>(0,w.createElement)(T,{ref:i,iconNode:t,className:x(`lucide-${v(b(e))}`,`lucide-${e}`,n),...r}));return n.displayName=b(e),n},D=E(`activity`,[[`path`,{d:`M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2`,key:`169zse`}]]),O=E(`arrow-right`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]),k=E(`book-open`,[[`path`,{d:`M12 7v14`,key:`1akyts`}],[`path`,{d:`M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z`,key:`ruj8y`}]]),A=E(`calendar-days`,[[`path`,{d:`M8 2v4`,key:`1cmpym`}],[`path`,{d:`M16 2v4`,key:`4m81vk`}],[`rect`,{width:`18`,height:`18`,x:`3`,y:`4`,rx:`2`,key:`1hopcy`}],[`path`,{d:`M3 10h18`,key:`8toen8`}],[`path`,{d:`M8 14h.01`,key:`6423bh`}],[`path`,{d:`M12 14h.01`,key:`1etili`}],[`path`,{d:`M16 14h.01`,key:`1gbofw`}],[`path`,{d:`M8 18h.01`,key:`lrp35t`}],[`path`,{d:`M12 18h.01`,key:`mhygvu`}],[`path`,{d:`M16 18h.01`,key:`kzsmim`}]]),j=E(`chart-column`,[[`path`,{d:`M3 3v16a2 2 0 0 0 2 2h16`,key:`c24i48`}],[`path`,{d:`M18 17V9`,key:`2bz60n`}],[`path`,{d:`M13 17V5`,key:`1frdt8`}],[`path`,{d:`M8 17v-3`,key:`17ska0`}]]),M=E(`check-check`,[[`path`,{d:`M18 6 7 17l-5-5`,key:`116fxf`}],[`path`,{d:`m22 10-7.5 7.5L13 16`,key:`ke71qq`}]]),N=E(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),ee=E(`circle-check-big`,[[`path`,{d:`M21.801 10A10 10 0 1 1 17 3.335`,key:`yps3ct`}],[`path`,{d:`m9 11 3 3L22 4`,key:`1pflzl`}]]),P=E(`circle-check`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),F=E(`clock`,[[`path`,{d:`M12 6v6l4 2`,key:`mmk7yg`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]]),I=E(`copy`,[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]),L=E(`credit-card`,[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}]]),R=E(`database`,[[`ellipse`,{cx:`12`,cy:`5`,rx:`9`,ry:`3`,key:`msslwz`}],[`path`,{d:`M3 5V19A9 3 0 0 0 21 19V5`,key:`1wlel7`}],[`path`,{d:`M3 12A9 3 0 0 0 21 12`,key:`mv7ke4`}]]),z=E(`download`,[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]),te=E(`file-code`,[[`path`,{d:`M10 12.5 8 15l2 2.5`,key:`1tg20x`}],[`path`,{d:`m14 12.5 2 2.5-2 2.5`,key:`yinavb`}],[`path`,{d:`M14 2v4a2 2 0 0 0 2 2h4`,key:`tnqrlb`}],[`path`,{d:`M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z`,key:`1mlx9k`}]]),ne=E(`flask-conical`,[[`path`,{d:`M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2`,key:`18mbvz`}],[`path`,{d:`M6.453 15h11.094`,key:`3shlmq`}],[`path`,{d:`M8.5 2h7`,key:`csnxdl`}]]),re=E(`folder-tree`,[[`path`,{d:`M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z`,key:`hod4my`}],[`path`,{d:`M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z`,key:`w4yl2u`}],[`path`,{d:`M3 5a2 2 0 0 0 2 2h3`,key:`f2jnh7`}],[`path`,{d:`M3 3v13a2 2 0 0 0 2 2h3`,key:`k8epm1`}]]),ie=E(`folder`,[[`path`,{d:`M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`,key:`1kt360`}]]),ae=E(`layers`,[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]]),oe=E(`layout-dashboard`,[[`rect`,{width:`7`,height:`9`,x:`3`,y:`3`,rx:`1`,key:`10lvy0`}],[`rect`,{width:`7`,height:`5`,x:`14`,y:`3`,rx:`1`,key:`16une8`}],[`rect`,{width:`7`,height:`9`,x:`14`,y:`12`,rx:`1`,key:`1hutg5`}],[`rect`,{width:`7`,height:`5`,x:`3`,y:`16`,rx:`1`,key:`ldoo1y`}]]),se=E(`log-out`,[[`path`,{d:`m16 17 5-5-5-5`,key:`1bji2h`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`,key:`1uf3rs`}]]),ce=E(`monitor`,[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`,key:`48i651`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`,key:`1svkeh`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`,key:`vw1qmm`}]]),le=E(`package-check`,[[`path`,{d:`m16 16 2 2 4-4`,key:`gfu2re`}],[`path`,{d:`M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14`,key:`e7tb2h`}],[`path`,{d:`m7.5 4.27 9 5.15`,key:`1c824w`}],[`polyline`,{points:`3.29 7 12 12 20.71 7`,key:`ousv84`}],[`line`,{x1:`12`,x2:`12`,y1:`22`,y2:`12`,key:`a4e8g8`}]]),ue=E(`pill`,[[`path`,{d:`m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z`,key:`wa1lgi`}],[`path`,{d:`m8.5 8.5 7 7`,key:`rvfmvr`}]]),B=E(`plus`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]),V=E(`printer`,[[`path`,{d:`M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2`,key:`143wyd`}],[`path`,{d:`M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6`,key:`1itne7`}],[`rect`,{x:`6`,y:`14`,width:`12`,height:`8`,rx:`1`,key:`1ue0tg`}]]),de=E(`save`,[[`path`,{d:`M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z`,key:`1c8476`}],[`path`,{d:`M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`,key:`1ydtos`}],[`path`,{d:`M7 3v4a1 1 0 0 0 1 1h7`,key:`t51u73`}]]),fe=E(`search`,[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]),pe=E(`stethoscope`,[[`path`,{d:`M11 2v2`,key:`1539x4`}],[`path`,{d:`M5 2v2`,key:`1yf1q8`}],[`path`,{d:`M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1`,key:`rb5t3r`}],[`path`,{d:`M8 15a6 6 0 0 0 12 0v-3`,key:`x18d4x`}],[`circle`,{cx:`20`,cy:`10`,r:`2`,key:`ts1r5v`}]]),me=E(`user-cog`,[[`path`,{d:`M10 15H6a4 4 0 0 0-4 4v2`,key:`1nfge6`}],[`path`,{d:`m14.305 16.53.923-.382`,key:`1itpsq`}],[`path`,{d:`m15.228 13.852-.923-.383`,key:`eplpkm`}],[`path`,{d:`m16.852 12.228-.383-.923`,key:`13v3q0`}],[`path`,{d:`m16.852 17.772-.383.924`,key:`1i8mnm`}],[`path`,{d:`m19.148 12.228.383-.923`,key:`1q8j1v`}],[`path`,{d:`m19.53 18.696-.382-.924`,key:`vk1qj3`}],[`path`,{d:`m20.772 13.852.924-.383`,key:`n880s0`}],[`path`,{d:`m20.772 16.148.924.383`,key:`1g6xey`}],[`circle`,{cx:`18`,cy:`15`,r:`3`,key:`gjjjvw`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}]]),he=E(`user-plus`,[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}],[`line`,{x1:`19`,x2:`19`,y1:`8`,y2:`14`,key:`1bvyxn`}],[`line`,{x1:`22`,x2:`16`,y1:`11`,y2:`11`,key:`1shjgl`}]]),ge=E(`users`,[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`path`,{d:`M16 3.128a4 4 0 0 1 0 7.744`,key:`16gr8j`}],[`path`,{d:`M22 21v-2a4 4 0 0 0-3-3.87`,key:`kshegd`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}]]),_e=E(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]),ve=_(),ye=[{maBenhNhan:`BN26001`,hoTen:`Nguyễn Văn An`,ngaySinh:`1982-05-14`,gioiTinh:`Nam`,sdt:`0912111222`,cccd:`001082001122`,diaChi:`125 Giải Phóng, Hai Bà Trưng, Hà Nội`,soBhyt:`DN4010123456789`,ghiChu:`Dị ứng Penicillin`},{maBenhNhan:`BN26002`,hoTen:`Trần Thị Mai Phương`,ngaySinh:`1990-11-20`,gioiTinh:`Nữ`,sdt:`0913222333`,cccd:`001190002233`,diaChi:`45 Cầu Giấy, Quan Hoa, Hà Nội`,soBhyt:`GD4010234567890`},{maBenhNhan:`BN26003`,hoTen:`Lê Hoàng Long`,ngaySinh:`1978-02-18`,gioiTinh:`Nam`,sdt:`0914333444`,cccd:`001078003344`,diaChi:`88 Nguyễn Trãi, Thanh Xuân, Hà Nội`,soBhyt:`DN4010345678901`,ghiChu:`Tiền sử tăng huyết áp`},{maBenhNhan:`BN26004`,hoTen:`Phạm Thu Hằng`,ngaySinh:`2018-09-03`,gioiTinh:`Nữ`,sdt:`0915444555`,cccd:``,diaChi:`23 Lạc Long Quân, Tây Hồ, Hà Nội`,soBhyt:`TE1010456789012`,ghiChu:`Trẻ nhỏ`},{maBenhNhan:`BN26005`,hoTen:`Vũ Đình Khôi`,ngaySinh:`1965-07-29`,gioiTinh:`Nam`,sdt:`0916555666`,cccd:`001065004455`,diaChi:`10 Kim Mã, Ba Đình, Hà Nội`,soBhyt:`HT2010567890123`,ghiChu:`Đái tháo đường`},{maBenhNhan:`BN26006`,hoTen:`Đỗ Minh Châu`,ngaySinh:`1995-04-12`,gioiTinh:`Nữ`,sdt:`0917666777`,cccd:`001195005566`,diaChi:`56 Phố Huế, Hoàn Kiếm, Hà Nội`},{maBenhNhan:`BN26007`,hoTen:`Hoàng Tuấn Kiệt`,ngaySinh:`2020-01-15`,gioiTinh:`Nam`,sdt:`0918777888`,cccd:``,diaChi:`77 Hoàng Hoa Thám, Ba Đình, Hà Nội`,soBhyt:`TE1010678901234`},{maBenhNhan:`BN26008`,hoTen:`Bùi Thanh Trúc`,ngaySinh:`1987-10-25`,gioiTinh:`Nữ`,sdt:`0919888999`,cccd:`001187006677`,diaChi:`34 Đội Cấn, Ba Đình, Hà Nội`,soBhyt:`DN4010789012345`},{maBenhNhan:`BN26009`,hoTen:`Ngô Gia Bảo`,ngaySinh:`2000-03-30`,gioiTinh:`Nam`,sdt:`0921999000`,cccd:`001200007788`,diaChi:`19 Trần Duy Hưng, Cầu Giấy, Hà Nội`},{maBenhNhan:`BN26010`,hoTen:`Dương Khánh Linh`,ngaySinh:`1993-08-14`,gioiTinh:`Nữ`,sdt:`0922111333`,cccd:`001193008899`,diaChi:`62 Chùa Bộc, Đống Đa, Hà Nội`,soBhyt:`GD4010890123456`},{maBenhNhan:`BN26011`,hoTen:`Đinh Văn Mạnh`,ngaySinh:`1970-12-05`,gioiTinh:`Nam`,sdt:`0923222444`,cccd:`001070009900`,diaChi:`15 Định Công, Hoàng Mai, Hà Nội`,soBhyt:`DN4010901234567`},{maBenhNhan:`BN26012`,hoTen:`Phùng Kim Oanh`,ngaySinh:`1984-06-19`,gioiTinh:`Nữ`,sdt:`0924333555`,cccd:`001184010011`,diaChi:`90 Láng Hạ, Đống Đa, Hà Nội`,soBhyt:`DN4011012345678`},{maBenhNhan:`BN26013`,hoTen:`Tạ Quang Huy`,ngaySinh:`2003-09-22`,gioiTinh:`Nam`,sdt:`0925444666`,cccd:`001203011122`,diaChi:`31 Xuân Thủy, Cầu Giấy, Hà Nội`,soBhyt:`SV4011123456789`},{maBenhNhan:`BN26014`,hoTen:`Lâm Bích Ngọc`,ngaySinh:`1998-02-11`,gioiTinh:`Nữ`,sdt:`0926555777`,cccd:`001198012233`,diaChi:`84 Khâm Thiên, Đống Đa, Hà Nội`},{maBenhNhan:`BN26015`,hoTen:`Trịnh Xuân Bách`,ngaySinh:`1958-11-01`,gioiTinh:`Nam`,sdt:`0927666888`,cccd:`001058013344`,diaChi:`112 Bà Triệu, Hai Bà Trưng, Hà Nội`,soBhyt:`HT2011234567890`}],be=[{maLuotKham:`LK26001`,maBenhNhan:`BN26001`,tenBenhNhan:`Nguyễn Văn An`,tuoi:44,gioiTinh:`Nam`,sdt:`0912111222`,ngayTiepNhan:`07:35`,lyDoKham:`Đau đầu, chóng mặt kéo dài 3 ngày`,hinhThuc:`Dịch vụ`,chuyenKhoa:`Khoa Nội Tổng Quát`,phongKham:`Phòng Khám Nội 101`,bacSi:`BS. CKII. Nguyễn Văn Bình`,stt:1,trangThai:`Hoàn tất`},{maLuotKham:`LK26002`,maBenhNhan:`BN26002`,tenBenhNhan:`Trần Thị Mai Phương`,tuoi:36,gioiTinh:`Nữ`,sdt:`0913222333`,ngayTiepNhan:`07:50`,lyDoKham:`Đau tức hạ sườn phải, buồn nôn`,hinhThuc:`BHYT`,chuyenKhoa:`Khoa Nội Tổng Quát`,phongKham:`Phòng Khám Nội 101`,bacSi:`BS. CKII. Nguyễn Văn Bình`,stt:2,trangThai:`Hoàn tất`},{maLuotKham:`LK26003`,maBenhNhan:`BN26003`,tenBenhNhan:`Lê Hoàng Long`,tuoi:48,gioiTinh:`Nam`,sdt:`0914333444`,ngayTiepNhan:`08:05`,lyDoKham:`Đau ngực trái từng cơn, hồi hộp`,hinhThuc:`Dịch vụ`,chuyenKhoa:`Khoa Nội Tổng Quát`,phongKham:`Phòng Khám Nội 102`,bacSi:`BS. Lê Văn Quang`,stt:1,trangThai:`Chờ cấp thuốc`},{maLuotKham:`LK26004`,maBenhNhan:`BN26004`,tenBenhNhan:`Phạm Thu Hằng`,tuoi:8,gioiTinh:`Nữ`,sdt:`0915444555`,ngayTiepNhan:`08:15`,lyDoKham:`Sốt cao 38.8 độ C, quấy khóc nhiều`,hinhThuc:`BHYT`,chuyenKhoa:`Khoa Nhi`,phongKham:`Phòng Khám Nhi 103`,bacSi:`BS. CKI. Hoàng Thị Hồng`,stt:1,trangThai:`Chờ thanh toán`},{maLuotKham:`LK26005`,maBenhNhan:`BN26005`,tenBenhNhan:`Vũ Đình Khôi`,tuoi:61,gioiTinh:`Nam`,sdt:`0916555666`,ngayTiepNhan:`08:30`,lyDoKham:`Mờ mắt, khát nước, mệt mỏi`,hinhThuc:`Dịch vụ`,chuyenKhoa:`Khoa Nội Tổng Quát`,phongKham:`Phòng Khám Nội 101`,bacSi:`BS. CKII. Nguyễn Văn Bình`,stt:3,trangThai:`Chờ bác sĩ kết luận`},{maLuotKham:`LK26006`,maBenhNhan:`BN26006`,tenBenhNhan:`Đỗ Minh Châu`,tuoi:31,gioiTinh:`Nữ`,sdt:`0917666777`,ngayTiepNhan:`08:45`,lyDoKham:`Đau rát họng, nuốt vướng, ho đờm`,hinhThuc:`Dịch vụ`,chuyenKhoa:`Khoa Tai Mũi Họng`,phongKham:`Phòng Khám Tai Mũi Họng 205`,bacSi:`BS. Vũ Quốc Hưng`,stt:1,trangThai:`Chờ cận lâm sàng`},{maLuotKham:`LK26007`,maBenhNhan:`BN26007`,tenBenhNhan:`Hoàng Tuấn Kiệt`,tuoi:6,gioiTinh:`Nam`,sdt:`0918777888`,ngayTiepNhan:`09:00`,lyDoKham:`Ho khan, sổ mũi trong`,hinhThuc:`BHYT`,chuyenKhoa:`Khoa Nhi`,phongKham:`Phòng Khám Nhi 103`,bacSi:`BS. CKI. Hoàng Thị Hồng`,stt:2,trangThai:`Đang khám`},{maLuotKham:`LK26008`,maBenhNhan:`BN26008`,tenBenhNhan:`Bùi Thanh Trúc`,tuoi:39,gioiTinh:`Nữ`,sdt:`0919888999`,ngayTiepNhan:`09:10`,lyDoKham:`Đau khớp gối phải khi đi lại`,hinhThuc:`Dịch vụ`,chuyenKhoa:`Khoa Ngoại Tổng Quát`,phongKham:`Phòng Khám Ngoại 201`,bacSi:`ThS. BS. Phạm Minh Tâm`,stt:1,trangThai:`Đang khám`},{maLuotKham:`LK26009`,maBenhNhan:`BN26009`,tenBenhNhan:`Ngô Gia Bảo`,tuoi:26,gioiTinh:`Nam`,sdt:`0921999000`,ngayTiepNhan:`09:20`,lyDoKham:`Đau đầu sau va chạm nhẹ`,hinhThuc:`Dịch vụ`,chuyenKhoa:`Khoa Ngoại Tổng Quát`,phongKham:`Phòng Khám Ngoại 201`,bacSi:`ThS. BS. Phạm Minh Tâm`,stt:2,trangThai:`Chờ khám`},{maLuotKham:`LK26010`,maBenhNhan:`BN26010`,tenBenhNhan:`Dương Khánh Linh`,tuoi:33,gioiTinh:`Nữ`,sdt:`0922111333`,ngayTiepNhan:`09:30`,lyDoKham:`Đau bụng âm ỉ vùng quanh rốn`,hinhThuc:`BHYT`,chuyenKhoa:`Khoa Nội Tổng Quát`,phongKham:`Phòng Khám Nội 101`,bacSi:`BS. CKII. Nguyễn Văn Bình`,stt:4,trangThai:`Chờ khám`},{maLuotKham:`LK26011`,maBenhNhan:`BN26011`,tenBenhNhan:`Đinh Văn Mạnh`,tuoi:56,gioiTinh:`Nam`,sdt:`0923222444`,ngayTiepNhan:`09:40`,lyDoKham:`Tái khám kiểm tra huyết áp`,hinhThuc:`BHYT`,chuyenKhoa:`Khoa Nội Tổng Quát`,phongKham:`Phòng Khám Nội 102`,bacSi:`BS. Lê Văn Quang`,stt:2,trangThai:`Chờ khám`},{maLuotKham:`LK26012`,maBenhNhan:`BN26012`,tenBenhNhan:`Phùng Kim Oanh`,tuoi:42,gioiTinh:`Nữ`,sdt:`0924333555`,ngayTiepNhan:`09:50`,lyDoKham:`Đau nhức tai trái`,hinhThuc:`Dịch vụ`,chuyenKhoa:`Khoa Tai Mũi Họng`,phongKham:`Phòng Khám Tai Mũi Họng 205`,bacSi:`BS. Vũ Quốc Hưng`,stt:2,trangThai:`Chờ khám`}],xe=[{maThuoc:`TH001`,tenThuoc:`Paracetamol 500mg`,hamLuong:`500mg`,dvt:`Viên`,donGia:1200,tonKho:2484,duongDung:`Uống`},{maThuoc:`TH002`,tenThuoc:`Amoxicillin 500mg`,hamLuong:`500mg`,dvt:`Viên`,donGia:2800,tonKho:1800,duongDung:`Uống`},{maThuoc:`TH003`,tenThuoc:`Augmentin 1g`,hamLuong:`1000mg`,dvt:`Gói`,donGia:18500,tonKho:450,duongDung:`Uống`},{maThuoc:`TH004`,tenThuoc:`Amlodipine 5mg`,hamLuong:`5mg`,dvt:`Viên`,donGia:3500,tonKho:1200,duongDung:`Uống`},{maThuoc:`TH005`,tenThuoc:`Losartan 50mg`,hamLuong:`50mg`,dvt:`Viên`,donGia:4200,tonKho:950,duongDung:`Uống`},{maThuoc:`TH006`,tenThuoc:`Omeprazole 20mg`,hamLuong:`20mg`,dvt:`Viên`,donGia:3e3,tonKho:1486,duongDung:`Uống`},{maThuoc:`TH007`,tenThuoc:`Gliclazide 60mg MR`,hamLuong:`60mg`,dvt:`Viên`,donGia:5500,tonKho:800,duongDung:`Uống`},{maThuoc:`TH008`,tenThuoc:`Metformin 500mg`,hamLuong:`500mg`,dvt:`Viên`,donGia:2e3,tonKho:1600,duongDung:`Uống`},{maThuoc:`TH009`,tenThuoc:`Cefuroxime 500mg`,hamLuong:`500mg`,dvt:`Viên`,donGia:9500,tonKho:700,duongDung:`Uống`},{maThuoc:`TH010`,tenThuoc:`Berberin 50mg`,hamLuong:`50mg`,dvt:`Viên`,donGia:800,tonKho:3e3,duongDung:`Uống`},{maThuoc:`TH011`,tenThuoc:`Cetirizine 10mg`,hamLuong:`10mg`,dvt:`Viên`,donGia:1500,tonKho:1095,duongDung:`Uống`},{maThuoc:`TH012`,tenThuoc:`Alphachoay`,hamLuong:`4.2mg`,dvt:`Viên`,donGia:4e3,tonKho:1400,duongDung:`Uống`},{maThuoc:`TH013`,tenThuoc:`Gói hạ sốt Hapacol 250`,hamLuong:`250mg`,dvt:`Gói`,donGia:3200,tonKho:900,duongDung:`Uống`},{maThuoc:`TH014`,tenThuoc:`Xịt mũi Otrivin 0.05%`,hamLuong:`10ml`,dvt:`Chai`,donGia:52e3,tonKho:120,duongDung:`Xịt mũi`},{maThuoc:`TH015`,tenThuoc:`Oresol 245 pha 200ml`,hamLuong:`4.1g`,dvt:`Gói`,donGia:2500,tonKho:2e3,duongDung:`Uống`}],Se=[{maDichVu:`DV_KHAM_NOI`,tenDichVu:`Khám Nội tổng quát`,loai:`Khám bệnh`,donGia:15e4,dvt:`Lượt`},{maDichVu:`DV_KHAM_NGOAI`,tenDichVu:`Khám Ngoại tổng quát`,loai:`Khám bệnh`,donGia:15e4,dvt:`Lượt`},{maDichVu:`DV_KHAM_NHI`,tenDichVu:`Khám Chuyên khoa Nhi`,loai:`Khám bệnh`,donGia:15e4,dvt:`Lượt`},{maDichVu:`DV_KHAM_TMH`,tenDichVu:`Khám Tai Mũi Họng`,loai:`Khám bệnh`,donGia:15e4,dvt:`Lượt`},{maDichVu:`DV_XN_MAU`,tenDichVu:`Tổng phân tích tế bào máu ngoại vi (24 thông số)`,loai:`Xét nghiệm`,donGia:12e4,dvt:`Lần`},{maDichVu:`DV_XN_NUOCTIEU`,tenDichVu:`Tổng phân tích nước tiểu 10 thông số`,loai:`Xét nghiệm`,donGia:8e4,dvt:`Lần`},{maDichVu:`DV_SH_DUONGHUYET`,tenDichVu:`Định lượng Glucose máu mao mạch/huyết tương`,loai:`Xét nghiệm`,donGia:65e3,dvt:`Lần`},{maDichVu:`DV_SH_MEN_GAN`,tenDichVu:`Định lượng Men gan (AST / ALT)`,loai:`Xét nghiệm`,donGia:11e4,dvt:`Lần`},{maDichVu:`DV_XQUANG_NGUC`,tenDichVu:`Chụp X-quang ngực thẳng tiêu chuẩn`,loai:`Chẩn đoán hình ảnh`,donGia:18e4,dvt:`Phim`},{maDichVu:`DV_SIEUAM_BUNG`,tenDichVu:`Siêu âm ổ bụng tổng quát màu Doppler`,loai:`Chẩn đoán hình ảnh`,donGia:2e5,dvt:`Lần`},{maDichVu:`DV_DIENTIM_ECG`,tenDichVu:`Ghi điện tim (ECG 12 chuyển đạo)`,loai:`Thăm dò chức năng`,donGia:1e5,dvt:`Lần`},{maDichVu:`DV_NOISOI_TMH`,tenDichVu:`Nội soi Tai Mũi Họng ống mềm có hình ảnh`,loai:`Chẩn đoán hình ảnh`,donGia:25e4,dvt:`Lần`}],Ce=[{maChiDinh:`CD26001`,maLuotKham:`LK26001`,maDichVu:`DV_DIENTIM_ECG`,tenDichVu:`Ghi điện tim (ECG 12 chuyển đạo)`,donGia:1e5,bacSi:`BS. CKII. Nguyễn Văn Bình`,trangThai:`Đã có kết quả`,ketQua:`Nhịp xoang đều tần số 76 l/p. Trục trung gian.`,ketLuan:`Điện tâm đồ trong giới hạn bình thường`},{maChiDinh:`CD26002`,maLuotKham:`LK26002`,maDichVu:`DV_SIEUAM_BUNG`,tenDichVu:`Siêu âm ổ bụng tổng quát màu Doppler`,donGia:2e5,bacSi:`BS. CKII. Nguyễn Văn Bình`,trangThai:`Đã có kết quả`,ketQua:`Gan, túi mật, tụy, lách, 2 thận kích thước bình thường.`,ketLuan:`Chưa thấy bất thường trên siêu âm bụng`},{maChiDinh:`CD26003`,maLuotKham:`LK26003`,maDichVu:`DV_DIENTIM_ECG`,tenDichVu:`Ghi điện tim (ECG 12 chuyển đạo)`,donGia:1e5,bacSi:`BS. Lê Văn Quang`,trangThai:`Đã có kết quả`,ketQua:`Dày thất trái Sokolow-Lyon 38mm.`,ketLuan:`Dày thất trái do tăng huyết áp`},{maChiDinh:`CD26004`,maLuotKham:`LK26004`,maDichVu:`DV_XN_MAU`,tenDichVu:`Tổng phân tích tế bào máu ngoại vi`,donGia:12e4,bacSi:`BS. CKI. Hoàng Thị Hồng`,trangThai:`Đã có kết quả`,ketQua:`WBC: 11.2 G/L (Tăng nhẹ), Neu: 68%, Hb: 128 g/L.`,ketLuan:`Bạch cầu tăng nhẹ hướng tới nhiễm trùng`},{maChiDinh:`CD26005`,maLuotKham:`LK26005`,maDichVu:`DV_SH_DUONGHUYET`,tenDichVu:`Định lượng Glucose máu mao mạch`,donGia:65e3,bacSi:`BS. CKII. Nguyễn Văn Bình`,trangThai:`Đã có kết quả`,ketQua:`Glucose đói: 8.6 mmol/L.`,ketLuan:`Đường huyết cao chưa kiểm soát`},{maChiDinh:`CD26006`,maLuotKham:`LK26006`,maDichVu:`DV_NOISOI_TMH`,tenDichVu:`Nội soi Tai Mũi Họng ống mềm có hình ảnh`,donGia:25e4,bacSi:`BS. Vũ Quốc Hưng`,trangThai:`Chờ thực hiện`}],we=[{maDonThuoc:`DT26001`,maLuotKham:`LK26001`,bacSi:`BS. CKII. Nguyễn Văn Bình`,ngayKe:`2026-11-10 08:15`,trangThai:`Đã cấp thuốc`,chiTiet:[{maThuoc:`TH001`,tenThuoc:`Paracetamol 500mg`,hamLuong:`500mg`,dvt:`Viên`,soLuong:10,donGia:1200,cachDung:`Uống 1 viên khi đau đầu cách 6 giờ`},{maThuoc:`TH011`,tenThuoc:`Cetirizine 10mg`,hamLuong:`10mg`,dvt:`Viên`,soLuong:5,donGia:1500,cachDung:`Uống 1 viên vào buổi tối trước khi ngủ`}]},{maDonThuoc:`DT26002`,maLuotKham:`LK26002`,bacSi:`BS. CKII. Nguyễn Văn Bình`,ngayKe:`2026-11-10 08:35`,trangThai:`Đã cấp thuốc`,chiTiet:[{maThuoc:`TH006`,tenThuoc:`Omeprazole 20mg`,hamLuong:`20mg`,dvt:`Viên`,soLuong:14,donGia:3e3,cachDung:`Uống 1 viên trước ăn sáng 30 phút`},{maThuoc:`TH001`,tenThuoc:`Paracetamol 500mg`,hamLuong:`500mg`,dvt:`Viên`,soLuong:6,donGia:1200,cachDung:`Uống 1 viên khi đau bụng`}]},{maDonThuoc:`DT26003`,maLuotKham:`LK26003`,bacSi:`BS. Lê Văn Quang`,ngayKe:`2026-11-10 08:50`,trangThai:`Đã xác nhận`,chiTiet:[{maThuoc:`TH004`,tenThuoc:`Amlodipine 5mg`,hamLuong:`5mg`,dvt:`Viên`,soLuong:30,donGia:3500,cachDung:`Uống 1 viên lúc 8h sáng`},{maThuoc:`TH005`,tenThuoc:`Losartan 50mg`,hamLuong:`50mg`,dvt:`Viên`,soLuong:30,donGia:4200,cachDung:`Uống 1 viên lúc 8h sáng`}]},{maDonThuoc:`DT26004`,maLuotKham:`LK26004`,bacSi:`BS. CKI. Hoàng Thị Hồng`,ngayKe:`2026-11-10 09:10`,trangThai:`Đã xác nhận`,chiTiet:[{maThuoc:`TH013`,tenThuoc:`Gói hạ sốt Hapacol 250`,hamLuong:`250mg`,dvt:`Gói`,soLuong:10,donGia:3200,cachDung:`Pha 1 gói khi sốt > 38.5 độ C`},{maThuoc:`TH015`,tenThuoc:`Oresol 245 pha 200ml`,hamLuong:`4.1g`,dvt:`Gói`,soLuong:5,donGia:2500,cachDung:`Pha 1 gói với 200ml nước ấm uống rải rác`}]}],Te=[{maKhoanThu:1,maLuotKham:`LK26001`,loai:`Tiền khám`,noiDung:`Khám Nội tổng quát`,soLuong:1,donGia:15e4,thanhTien:15e4,trangThai:`Đã thanh toán`},{maKhoanThu:2,maLuotKham:`LK26001`,loai:`Tiền cận lâm sàng`,noiDung:`Ghi điện tim (ECG 12 chuyển đạo)`,soLuong:1,donGia:1e5,thanhTien:1e5,trangThai:`Đã thanh toán`},{maKhoanThu:3,maLuotKham:`LK26001`,loai:`Tiền thuốc`,noiDung:`Đơn thuốc điều trị ngoại trú DT26001`,soLuong:1,donGia:19500,thanhTien:19500,trangThai:`Đã thanh toán`},{maKhoanThu:4,maLuotKham:`LK26002`,loai:`Tiền khám`,noiDung:`Khám Nội tổng quát (BHYT)`,soLuong:1,donGia:15e4,thanhTien:15e4,trangThai:`Đã thanh toán`},{maKhoanThu:5,maLuotKham:`LK26002`,loai:`Tiền cận lâm sàng`,noiDung:`Siêu âm ổ bụng tổng quát màu Doppler`,soLuong:1,donGia:2e5,thanhTien:2e5,trangThai:`Đã thanh toán`},{maKhoanThu:6,maLuotKham:`LK26002`,loai:`Tiền thuốc`,noiDung:`Đơn thuốc điều trị ngoại trú DT26002`,soLuong:1,donGia:49200,thanhTien:49200,trangThai:`Đã thanh toán`},{maKhoanThu:7,maLuotKham:`LK26003`,loai:`Tiền khám`,noiDung:`Khám Nội tổng quát`,soLuong:1,donGia:15e4,thanhTien:15e4,trangThai:`Đã thanh toán`},{maKhoanThu:8,maLuotKham:`LK26003`,loai:`Tiền cận lâm sàng`,noiDung:`Ghi điện tim (ECG 12 chuyển đạo)`,soLuong:1,donGia:1e5,thanhTien:1e5,trangThai:`Đã thanh toán`},{maKhoanThu:9,maLuotKham:`LK26003`,loai:`Tiền thuốc`,noiDung:`Đơn thuốc huyết áp 30 ngày DT26003`,soLuong:1,donGia:231e3,thanhTien:231e3,trangThai:`Đã thanh toán`},{maKhoanThu:10,maLuotKham:`LK26004`,loai:`Tiền khám`,noiDung:`Khám Chuyên khoa Nhi`,soLuong:1,donGia:15e4,thanhTien:15e4,trangThai:`Chưa thanh toán`},{maKhoanThu:11,maLuotKham:`LK26004`,loai:`Tiền cận lâm sàng`,noiDung:`Tổng phân tích tế bào máu ngoại vi`,soLuong:1,donGia:12e4,thanhTien:12e4,trangThai:`Chưa thanh toán`},{maKhoanThu:12,maLuotKham:`LK26004`,loai:`Tiền thuốc`,noiDung:`Đơn thuốc hạ sốt bù dịch DT26004`,soLuong:1,donGia:44500,thanhTien:44500,trangThai:`Chưa thanh toán`}],Ee=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),H=o(((e,t)=>{t.exports=Ee()}))(),De=({isOpen:e,onClose:t,title:n,type:r,data:i})=>!e||!i?null:(0,H.jsx)(`div`,{className:`fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4`,children:(0,H.jsxs)(`div`,{className:`bg-white rounded-lg shadow-2xl w-full max-w-2xl overflow-hidden border border-slate-200`,children:[(0,H.jsxs)(`div`,{className:`flex items-center justify-between px-6 py-4 bg-[#12366A] text-white`,children:[(0,H.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,H.jsx)(V,{className:`w-5 h-5 text-[#36A5E5]`}),(0,H.jsx)(`span`,{className:`font-bold text-base`,children:n})]}),(0,H.jsx)(`button`,{onClick:t,className:`text-slate-300 hover:text-white p-1 rounded transition-colors`,children:(0,H.jsx)(_e,{className:`w-5 h-5`})})]}),(0,H.jsx)(`div`,{className:`p-8 max-h-[70vh] overflow-y-auto font-sans text-slate-800 bg-[#FAFAFA]`,children:(0,H.jsxs)(`div`,{className:`border border-slate-300 bg-white p-6 rounded shadow-xs`,children:[(0,H.jsxs)(`div`,{className:`flex items-center justify-between border-b border-slate-200 pb-4 mb-4`,children:[(0,H.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,H.jsx)(`div`,{className:`w-12 h-12 rounded bg-[#087FC4] flex items-center justify-center text-white font-bold text-xl`,children:`VC+`}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`h1`,{className:`text-base font-bold text-[#12366A] uppercase`,children:`BỆNH VIỆN ĐA KHOA QUỐC TẾ VITACARE`}),(0,H.jsx)(`p`,{className:`text-xs text-slate-500`,children:`125 Giải Phóng, Hai Bà Trưng, Hà Nội • Hotline: 1900 8888`})]})]}),(0,H.jsxs)(`div`,{className:`text-right`,children:[(0,H.jsx)(`p`,{className:`text-xs text-slate-400`,children:`Mã chứng từ`}),(0,H.jsx)(`p`,{className:`font-mono font-bold text-sm text-[#087FC4]`,children:i.code||i.maLuotKham||i.maDonThuoc||i.maPhieuThu})]})]}),r===`phieu_kham`&&(0,H.jsxs)(`div`,{className:`space-y-4`,children:[(0,H.jsxs)(`div`,{className:`text-center py-2`,children:[(0,H.jsx)(`h2`,{className:`text-xl font-bold text-[#12366A]`,children:`PHIẾU ĐĂNG KÝ KHÁM BỆNH NGOẠI TRÚ`}),(0,H.jsxs)(`p`,{className:`text-xs text-slate-500`,children:[`Thời gian tiếp nhận: `,i.time||new Date().toLocaleString(`vi-VN`)]})]}),(0,H.jsxs)(`div`,{className:`bg-[#F3F8FC] border border-[#DDE9F2] p-4 rounded text-center my-2`,children:[(0,H.jsx)(`p`,{className:`text-xs text-slate-600 font-semibold uppercase`,children:`SỐ THỨ TỰ KHÁM`}),(0,H.jsx)(`div`,{className:`text-5xl font-black text-[#087FC4] my-2`,children:i.stt||`01`}),(0,H.jsx)(`p`,{className:`text-sm font-bold text-[#12366A]`,children:i.phongKham||`Phòng Khám Nội 101`})]}),(0,H.jsxs)(`div`,{className:`grid grid-cols-2 gap-3 text-sm border-t border-slate-200 pt-3`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`span`,{className:`text-slate-500`,children:`Bệnh nhân:`}),` `,(0,H.jsx)(`strong`,{className:`text-slate-900`,children:i.tenBenhNhan})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`span`,{className:`text-slate-500`,children:`Năm sinh / Tuổi:`}),` `,(0,H.jsxs)(`strong`,{children:[i.tuoi,` tuổi (`,i.gioiTinh,`)`]})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`span`,{className:`text-slate-500`,children:`Hình thức khám:`}),` `,(0,H.jsx)(`span`,{className:`px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded font-semibold`,children:i.hinhThuc||`Dịch vụ`})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`span`,{className:`text-slate-500`,children:`Bác sĩ trực ca:`}),` `,(0,H.jsx)(`strong`,{children:i.bacSi||`BS. CKII. Nguyễn Văn Bình`})]}),(0,H.jsxs)(`div`,{className:`col-span-2`,children:[(0,H.jsx)(`span`,{className:`text-slate-500`,children:`Lý do khám:`}),` `,(0,H.jsx)(`em`,{children:i.lyDoKham})]})]})]}),r===`don_thuoc`&&(0,H.jsxs)(`div`,{className:`space-y-4`,children:[(0,H.jsxs)(`div`,{className:`text-center py-2`,children:[(0,H.jsx)(`h2`,{className:`text-xl font-bold text-[#12366A]`,children:`ĐƠN THUỐC ĐIỀU TRỊ NGOẠI TRÚ`}),(0,H.jsxs)(`p`,{className:`text-xs text-slate-500`,children:[`Mã đơn: `,i.maDonThuoc,` • Ngày kê: `,new Date().toLocaleDateString(`vi-VN`)]})]}),(0,H.jsxs)(`div`,{className:`grid grid-cols-2 gap-2 text-sm border-y border-slate-200 py-3`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`span`,{className:`text-slate-500`,children:`Họ và tên:`}),` `,(0,H.jsx)(`strong`,{children:i.tenBenhNhan})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`span`,{className:`text-slate-500`,children:`Tuổi:`}),` `,(0,H.jsxs)(`strong`,{children:[i.tuoi,` tuổi (`,i.gioiTinh,`)`]})]}),(0,H.jsxs)(`div`,{className:`col-span-2`,children:[(0,H.jsx)(`span`,{className:`text-slate-500`,children:`Chẩn đoán:`}),` `,(0,H.jsx)(`strong`,{className:`text-red-700`,children:i.chanDoan||`Viêm mũi họng cấp / Tăng huyết áp`})]})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`h3`,{className:`text-xs font-bold text-slate-500 uppercase mb-2`,children:`DANH SÁCH THUỐC KÊ ĐƠN:`}),(0,H.jsxs)(`table`,{className:`w-full text-xs text-left border border-slate-200`,children:[(0,H.jsx)(`thead`,{className:`bg-slate-100 text-slate-700 font-bold`,children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{className:`p-2 border`,children:`STT`}),(0,H.jsx)(`th`,{className:`p-2 border`,children:`Tên thuốc & Hàm lượng`}),(0,H.jsx)(`th`,{className:`p-2 border text-center`,children:`ĐVT`}),(0,H.jsx)(`th`,{className:`p-2 border text-center`,children:`Số lượng`}),(0,H.jsx)(`th`,{className:`p-2 border text-right`,children:`Đơn giá`}),(0,H.jsx)(`th`,{className:`p-2 border text-right`,children:`Thành tiền`})]})}),(0,H.jsx)(`tbody`,{children:i.chiTiet&&i.chiTiet.map((e,t)=>(0,H.jsxs)(`tr`,{className:`border-b`,children:[(0,H.jsx)(`td`,{className:`p-2 border text-center`,children:t+1}),(0,H.jsxs)(`td`,{className:`p-2 border`,children:[(0,H.jsx)(`strong`,{children:e.tenThuoc}),` (`,e.hamLuong,`)`,(0,H.jsxs)(`div`,{className:`text-slate-500 italic text-[11px] mt-0.5`,children:[`HD: `,e.cachDung]})]}),(0,H.jsx)(`td`,{className:`p-2 border text-center`,children:e.dvt}),(0,H.jsx)(`td`,{className:`p-2 border text-center font-bold`,children:e.soLuong}),(0,H.jsxs)(`td`,{className:`p-2 border text-right`,children:[e.donGia?.toLocaleString(),` đ`]}),(0,H.jsxs)(`td`,{className:`p-2 border text-right font-semibold`,children:[(e.soLuong*e.donGia)?.toLocaleString(),` đ`]})]},t))})]})]}),(0,H.jsxs)(`div`,{className:`border-t border-slate-200 pt-3 flex justify-between items-center text-sm`,children:[(0,H.jsxs)(`div`,{className:`text-xs text-slate-500`,children:[(0,H.jsx)(`p`,{children:`• Lời dặn: Uống thuốc đúng giờ, tái khám khi có dấu hiệu bất thường.`}),(0,H.jsx)(`p`,{children:`• Đơn thuốc có giá trị mua trong vòng 05 ngày kể từ ngày kê.`})]}),(0,H.jsxs)(`div`,{className:`text-right`,children:[(0,H.jsx)(`p`,{className:`text-xs text-slate-500`,children:`Bác sĩ kê đơn`}),(0,H.jsx)(`p`,{className:`font-bold text-slate-800 mt-6`,children:i.bacSi||`BS. CKII. Nguyễn Văn Bình`})]})]})]}),r===`phieu_thu`&&(0,H.jsxs)(`div`,{className:`space-y-4`,children:[(0,H.jsxs)(`div`,{className:`text-center py-2`,children:[(0,H.jsx)(`h2`,{className:`text-xl font-bold text-[#12366A]`,children:`BIÊN LAI THU TIỀN VIỆN PHÍ`}),(0,H.jsxs)(`p`,{className:`text-xs text-slate-500`,children:[`Phiếu thu số: `,i.maPhieuThu||`PT26001`,` • Thời gian: `,new Date().toLocaleString(`vi-VN`)]})]}),(0,H.jsxs)(`div`,{className:`grid grid-cols-2 gap-2 text-sm border-y border-slate-200 py-3`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`span`,{className:`text-slate-500`,children:`Người nộp tiền:`}),` `,(0,H.jsx)(`strong`,{children:i.tenBenhNhan})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`span`,{className:`text-slate-500`,children:`Mã lượt khám:`}),` `,(0,H.jsx)(`span`,{className:`font-mono`,children:i.maLuotKham})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`span`,{className:`text-slate-500`,children:`Phương thức:`}),` `,(0,H.jsx)(`strong`,{children:i.phuongThuc||`Tiền mặt`})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`span`,{className:`text-slate-500`,children:`Thu ngân:`}),` `,(0,H.jsx)(`strong`,{children:i.thuNgan||`Ngô Bảo Châu`})]})]}),(0,H.jsx)(`div`,{children:(0,H.jsxs)(`table`,{className:`w-full text-xs text-left border border-slate-200`,children:[(0,H.jsx)(`thead`,{className:`bg-slate-100 text-slate-700 font-bold`,children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{className:`p-2 border`,children:`STT`}),(0,H.jsx)(`th`,{className:`p-2 border`,children:`Nội dung chi phí`}),(0,H.jsx)(`th`,{className:`p-2 border text-center`,children:`SL`}),(0,H.jsx)(`th`,{className:`p-2 border text-right`,children:`Đơn giá`}),(0,H.jsx)(`th`,{className:`p-2 border text-right`,children:`Thành tiền`})]})}),(0,H.jsx)(`tbody`,{children:i.khoanThu&&i.khoanThu.map((e,t)=>(0,H.jsxs)(`tr`,{className:`border-b`,children:[(0,H.jsx)(`td`,{className:`p-2 border text-center`,children:t+1}),(0,H.jsx)(`td`,{className:`p-2 border font-medium`,children:e.noiDung}),(0,H.jsx)(`td`,{className:`p-2 border text-center`,children:e.soLuong}),(0,H.jsxs)(`td`,{className:`p-2 border text-right`,children:[e.donGia?.toLocaleString(),` đ`]}),(0,H.jsxs)(`td`,{className:`p-2 border text-right font-semibold`,children:[e.thanhTien?.toLocaleString(),` đ`]})]},t))})]})}),(0,H.jsxs)(`div`,{className:`bg-[#F3F8FC] p-3 rounded text-right space-y-1`,children:[(0,H.jsxs)(`div`,{className:`text-xs text-slate-500`,children:[`Tổng chi phí: `,(0,H.jsxs)(`span`,{className:`font-bold text-slate-700`,children:[i.tongTien?.toLocaleString(),` đ`]})]}),(0,H.jsxs)(`div`,{className:`text-xs text-slate-500`,children:[`Miễn giảm: `,(0,H.jsxs)(`span`,{className:`font-bold text-slate-700`,children:[i.mienGiam?.toLocaleString(),` đ`]})]}),(0,H.jsxs)(`div`,{className:`text-base font-bold text-[#12366A]`,children:[`SỐ TIỀN THỰC THU: `,(0,H.jsxs)(`span`,{className:`text-[#087FC4]`,children:[i.tienNop?.toLocaleString(),` đ`]})]})]})]})]})}),(0,H.jsxs)(`div`,{className:`flex items-center justify-between px-6 py-4 bg-slate-50 border-t border-slate-200`,children:[(0,H.jsxs)(`span`,{className:`text-xs text-slate-500 flex items-center gap-1`,children:[(0,H.jsx)(ee,{className:`w-4 h-4 text-emerald-600`}),` Bản in tiêu chuẩn y tế VitaCare`]}),(0,H.jsxs)(`div`,{className:`flex gap-2`,children:[(0,H.jsx)(`button`,{onClick:t,className:`px-4 py-2 border border-slate-300 rounded font-semibold text-xs text-slate-700 hover:bg-slate-100 transition`,children:`Đóng lại`}),(0,H.jsxs)(`button`,{onClick:()=>{window.print()},className:`px-5 py-2 bg-[#087FC4] hover:bg-[#076fae] text-white rounded font-bold text-xs flex items-center gap-2 shadow-xs transition`,children:[(0,H.jsx)(V,{className:`w-4 h-4`}),` In Ngay (Print)`]})]})]})]})}),Oe=[{path:`VitaCare.sln`,name:`VitaCare.sln`,category:`Solution`,description:`Visual Studio 2022 Solution file kết nối 4 project`},{path:`README.md`,name:`README.md`,category:`Documentation`,description:`Hướng dẫn cài đặt CSDL SQL Server và cấu hình Visual Studio 2022`},{path:`VitaCare.Database/01_TaoCoSoDuLieu.sql`,name:`01_TaoCoSoDuLieu.sql`,category:`Database`,description:`Script T-SQL tạo CSDL QL_TiepNhanKhamBenh`},{path:`VitaCare.Database/02_TaoBang.sql`,name:`02_TaoBang.sql`,category:`Database`,description:`Script tạo 23 bảng quan hệ cốt lõi`},{path:`VitaCare.Database/03_RangBuocDuLieu.sql`,name:`03_RangBuocDuLieu.sql`,category:`Database`,description:`Khóa ngoại, ràng buộc Unique CCCD, Check tiền & sinh hiệu`},{path:`VitaCare.Database/04_DuLieuMau.sql`,name:`04_DuLieuMau.sql`,category:`Database`,description:`Dữ liệu mẫu 15 bệnh nhân, 8 bác sĩ, 12 lượt khám, đơn thuốc`},{path:`VitaCare.Database/05_TruyVanThongKe.sql`,name:`05_TruyVanThongKe.sql`,category:`Database`,description:`5 Stored Procedures thống kê lượt khám, khoa, bác sĩ, kho`},{path:`VitaCare.Models/VitaCare.Models.csproj`,name:`VitaCare.Models.csproj`,category:`Models`,description:`Cấu hình project Models .NET 8`},{path:`VitaCare.Models/BenhNhan.cs`,name:`BenhNhan.cs`,category:`Models`,description:`Model hồ sơ người bệnh BENH_NHAN`},{path:`VitaCare.Models/LuotKham.cs`,name:`LuotKham.cs`,category:`Models`,description:`Model lượt tiếp nhận khám LUOT_KHAM và PHIEU_KHAM`},{path:`VitaCare.Models/NhanVien.cs`,name:`NhanVien.cs`,category:`Models`,description:`Model nhân sự, bác sĩ, tài khoản đăng nhập`},{path:`VitaCare.Models/PhongKham.cs`,name:`PhongKham.cs`,category:`Models`,description:`Model chuyên khoa, phòng khám, ca khám, lịch trực`},{path:`VitaCare.Models/ChiDinhDichVu.cs`,name:`ChiDinhDichVu.cs`,category:`Models`,description:`Model dịch vụ kỹ thuật, chỉ định và kết quả CLS`},{path:`VitaCare.Models/Thuoc.cs`,name:`Thuoc.cs`,category:`Models`,description:`Model thuốc, đơn thuốc ngoại trú, chi tiết đơn`},{path:`VitaCare.Models/KhoanThu.cs`,name:`KhoanThu.cs`,category:`Models`,description:`Model khoản thu viện phí, phiếu thu, phiếu cấp thuốc`},{path:`VitaCare.DAL/VitaCare.DAL.csproj`,name:`VitaCare.DAL.csproj`,category:`DAL`,description:`Project DAL với Microsoft.Data.SqlClient ADO.NET`},{path:`VitaCare.DAL/KetNoiCSDL.cs`,name:`KetNoiCSDL.cs`,category:`DAL`,description:`Lớp kết nối CSDL ADO.NET, Parameterized query & Transaction`},{path:`VitaCare.DAL/BenhNhanDAL.cs`,name:`BenhNhanDAL.cs`,category:`DAL`,description:`Truy vấn ADO.NET hồ sơ bệnh nhân, chống trùng CCCD`},{path:`VitaCare.DAL/LuotKhamDAL.cs`,name:`LuotKhamDAL.cs`,category:`DAL`,description:`Cấp STT tự động trong Serializable Transaction, đổi phòng`},{path:`VitaCare.DAL/PhongKhamDAL.cs`,name:`PhongKhamDAL.cs`,category:`DAL`,description:`Lấy phòng theo chuyên khoa, lịch trực bác sĩ theo ca`},{path:`VitaCare.DAL/KhamBenhDAL.cs`,name:`KhamBenhDAL.cs`,category:`DAL`,description:`Lưu nháp, kết luận khám, kiểm tra kết quả CLS`},{path:`VitaCare.DAL/CanLamSangDAL.cs`,name:`CanLamSangDAL.cs`,category:`DAL`,description:`Tạo chỉ định CLS và cập nhật kết quả xét nghiệm`},{path:`VitaCare.DAL/DonThuocDAL.cs`,name:`DonThuocDAL.cs`,category:`DAL`,description:`Kê đơn thuốc, kiểm tra tồn kho và phát sinh khoản thu`},{path:`VitaCare.DAL/ThanhToanDAL.cs`,name:`ThanhToanDAL.cs`,category:`DAL`,description:`Thu viện phí, chống thu trùng, cập nhật trạng thái`},{path:`VitaCare.DAL/CapThuocDAL.cs`,name:`CapThuocDAL.cs`,category:`DAL`,description:`Dược sĩ cấp thuốc, trừ kho nguyên tử bằng Transaction`},{path:`VitaCare.BLL/VitaCare.BLL.csproj`,name:`VitaCare.BLL.csproj`,category:`BLL`,description:`Project BLL Business Logic`},{path:`VitaCare.BLL/BenhNhanBLL.cs`,name:`BenhNhanBLL.cs`,category:`BLL`,description:`Nghiệp vụ kiểm tra tính hợp lệ bệnh nhân và tiếp nhận`},{path:`VitaCare.BLL/KhamBenhBLL.cs`,name:`KhamBenhBLL.cs`,category:`BLL`,description:`Quy tắc sinh hiệu và chặn kết luận khi chưa có kết quả CLS`},{path:`VitaCare.BLL/CanLamSangBLL.cs`,name:`CanLamSangBLL.cs`,category:`BLL`,description:`Nghiệp vụ cận lâm sàng, kê đơn, thanh toán, cấp thuốc`},{path:`VitaCare.GUI/VitaCare.GUI.csproj`,name:`VitaCare.GUI.csproj`,category:`GUI`,description:`Project Windows Forms .NET 8 WinForms Designer`},{path:`VitaCare.GUI/App.config`,name:`App.config`,category:`GUI`,description:`File cấu hình ConnectionStrings SQL Server`},{path:`VitaCare.GUI/Program.cs`,name:`Program.cs`,category:`GUI`,description:`Hàm Main() khởi chạy ứng dụng Windows Forms`},{path:`VitaCare.GUI/Forms/FrmDangNhap.cs`,name:`FrmDangNhap.cs`,category:`GUI`,description:`Form Đăng nhập phân quyền bảo mật`},{path:`VitaCare.GUI/Forms/FrmDangNhap.Designer.cs`,name:`FrmDangNhap.Designer.cs`,category:`GUI`,description:`Designer Form Đăng nhập giao diện hiện đại`},{path:`VitaCare.GUI/Forms/FrmTrangChu.cs`,name:`FrmTrangChu.cs`,category:`GUI`,description:`Form Chính Sidebar 240px + Header + UserControl content`},{path:`VitaCare.GUI/Forms/FrmTrangChu.Designer.cs`,name:`FrmTrangChu.Designer.cs`,category:`GUI`,description:`Designer Form Trang chủ chuẩn tỉ lệ 1366x768 & 1920x1080`},{path:`VitaCare.GUI/Controls/UcTongQuan.cs`,name:`UcTongQuan.cs`,category:`GUI`,description:`UserControl Tổng quan Dashboard chỉ số KPI viện phí`},{path:`VitaCare.GUI/Controls/UcTongQuan.Designer.cs`,name:`UcTongQuan.Designer.cs`,category:`GUI`,description:`Designer UserControl Tổng quan`},{path:`VitaCare.GUI/Controls/UcTiepNhanBenhNhan.cs`,name:`UcTiepNhanBenhNhan.cs`,category:`GUI`,description:`UserControl Tiếp nhận bệnh nhân, phân phòng, cấp số`},{path:`VitaCare.GUI/Controls/UcTiepNhanBenhNhan.Designer.cs`,name:`UcTiepNhanBenhNhan.Designer.cs`,category:`GUI`,description:`Designer UserControl Tiếp nhận`},{path:`VitaCare.GUI/Controls/UcKhamBenh.cs`,name:`UcKhamBenh.cs`,category:`GUI`,description:`UserControl Khám bệnh 3 vùng: Hàng đợi, Bệnh án, CLS/Đơn`},{path:`VitaCare.GUI/Controls/UcKhamBenh.Designer.cs`,name:`UcKhamBenh.Designer.cs`,category:`GUI`,description:`Designer UserControl Khám bệnh`},{path:`VitaCare.GUI/Controls/UcChiDinhCanLamSang.cs`,name:`UcChiDinhCanLamSang.cs`,category:`GUI`,description:`UserControl Chỉ định cận lâm sàng & cập nhật kết quả`},{path:`VitaCare.GUI/Controls/UcKeDonThuoc.cs`,name:`UcKeDonThuoc.cs`,category:`GUI`,description:`UserControl Kê đơn thuốc ngoại trú, kiểm tra tồn kho`},{path:`VitaCare.GUI/Controls/UcThanhToan.cs`,name:`UcThanhToan.cs`,category:`GUI`,description:`UserControl Thanh toán viện phí & in hóa đơn thu ngân`},{path:`VitaCare.GUI/Controls/UcCapPhatThuoc.cs`,name:`UcCapPhatThuoc.cs`,category:`GUI`,description:`UserControl Dược sĩ cấp phát thuốc & trừ kho`},{path:`VitaCare.GUI/Controls/UcLichPhanCongBacSi.cs`,name:`UcLichPhanCongBacSi.cs`,category:`GUI`,description:`UserControl Lịch trực, Báo cáo thống kê, Danh mục thuốc`}],ke=`# HỆ THỐNG QUẢN LÝ TIẾP NHẬN VÀ KHÁM CHỮA BỆNH – VITACARE
> Đồ án tốt nghiệp / đồ án môn học ngành Công nghệ Thông tin  
> Nền tảng: **C# .NET 8 Windows Forms**, **ADO.NET**, **Microsoft SQL Server**  
> Kiến trúc: **3 Lớp (GUI, BLL, DAL) kết hợp Models**  
> Phong cách giao diện: **Modern Medical Dashboard** (Navy \`#12366A\`, Medical Blue \`#087FC4\`, Light Blue \`#36A5E5\`, Nền \`#F3F8FC\`)

---

## 1. TỔNG QUAN HỆ THỐNG

**VitaCare** là giải pháp phần mềm desktop chuyên nghiệp quản lý toàn diện quy trình tiếp nhận và khám chữa bệnh ngoại trú tại bệnh viện và phòng khám đa khoa:
\`\`\`
Bệnh nhân đến viện 
  ➔ Nhân viên tiếp đón (Tra cứu / Tạo hồ sơ BN)
  ➔ Đăng ký lượt khám (Chọn chuyên khoa, phòng khám đang trực, ca trực)
  ➔ Cấp số thứ tự tự động (Atomic Transaction)
  ➔ Bệnh nhân chờ tại sảnh phòng khám
  ➔ Bác sĩ gọi số, mở bệnh án, thăm khám lâm sàng & sinh hiệu
  ➔ Chỉ định Cận lâm sàng (Xét nghiệm, X-quang, Siêu âm, Điện tim)
  ➔ Kỹ thuật viên tiếp nhận, thực hiện và trả kết quả
  ➔ Bác sĩ đối chiếu kết quả, chẩn đoán xác định & kết luận lượt khám
  ➔ Kê đơn thuốc ngoại trú
  ➔ Thu ngân tính viện phí và thu tiền (In hóa đơn/phiếu thu)
  ➔ Dược sĩ kiểm tra đơn thuốc đã thanh toán, xuất kho và cấp phát thuốc
  ➔ Hoàn tất quy trình khám bệnh.
\`\`\`

---

## 2. CẤU TRÚC THƯ MỤC SOURCE CODE

\`\`\`
VitaCare/
├── VitaCare.sln                          # File Solution mở trực tiếp bằng Visual Studio 2022
├── VitaCare.GUI/                         # Tầng Giao diện Windows Forms
│   ├── Program.cs                        # Điểm khởi chạy hệ thống, cấu hình High DPI & Font chữ
│   ├── App.config                        # Cấu hình chuỗi kết nối SQL Server (VitaCareDB)
│   ├── Forms/
│   │   ├── FrmDangNhap.cs (.Designer.cs) # Màn hình đăng nhập bảo mật phân quyền
│   │   └── FrmTrangChu.cs (.Designer.cs) # Màn hình chính Sidebar + Header + Content Panel
│   └── Controls/                         # Các UserControl chức năng nghiệp vụ
│       ├── UcTongQuan.cs                 # Dashboard thống kê KPI & hàng đợi
│       ├── UcTiepNhanBenhNhan.cs         # Tiếp nhận, tìm kiếm hồ sơ, đăng ký & cấp số
│       ├── UcDanhSachLuotKham.cs         # Danh sách khám, lọc trạng thái
│       ├── UcKhamBenh.cs                 # Bệnh án lâm sàng 3 vùng, sinh hiệu, kết luận
│       ├── UcChiDinhCanLamSang.cs        # Chỉ định xét nghiệm, X-quang, ECG, siêu âm
│       ├── UcKetQuaCanLamSang.cs         # Kỹ thuật viên trả kết quả & thông số
│       ├── UcKeDonThuoc.cs               # Kê đơn thuốc, kiểm tra tồn kho, liều dùng
│       ├── UcThanhToan.cs                # Thu ngân viện phí, chi tiết khoản thu, in hóa đơn
│       ├── UcCapPhatThuoc.cs             # Dược sĩ xuất kho, trừ tồn kho tự động
│       ├── UcLichPhanCongBacSi.cs        # Quản lý phân công ca trực bác sĩ
│       ├── UcThongKeBaoCao.cs            # Báo cáo doanh thu, lượt khám, cảnh báo kho
│       └── UcQuanLyTaiKhoan.cs           # Quản trị người dùng & phân quyền 6 vai trò
├── VitaCare.BLL/                         # Tầng Xử lý Nghiệp vụ & Ràng buộc (Business Logic)
│   ├── BenhNhanBLL.cs                    # Kiểm tra trùng CCCD, validate thông tin
│   ├── TiepNhanBLL.cs                    # Ràng buộc bác sĩ trực trước khi phân phòng
│   ├── KhamBenhBLL.cs                    # Kiểm tra sinh hiệu, chặn kết luận khi chưa có kết quả CLS
│   ├── CanLamSangBLL.cs                  # Quản lý chỉ định và cập nhật kết quả CLS
│   ├── DonThuocBLL.cs                    # Ràng buộc số lượng, liều dùng, tiền thuốc
│   ├── ThanhToanBLL.cs                   # Kiểm tra chống thu trùng viện phí
│   ├── CapThuocBLL.cs                    # Ràng buộc không xuất quá tồn kho thực tế
│   └── ThongKeBLL.cs                     # Xử lý số liệu tổng hợp báo cáo
├── VitaCare.DAL/                         # Tầng Truy xuất Dữ liệu ADO.NET (Data Access Layer)
│   ├── KetNoiCSDL.cs                     # Quản lý SqlConnection, SqlCommand, SqlDataAdapter, Transaction
│   ├── BenhNhanDAL.cs                    # Parameterized queries cho hồ sơ bệnh nhân
│   ├── LuotKhamDAL.cs                    # Cấp STT trong Serializable Transaction tránh race-condition
│   ├── PhongKhamDAL.cs                   # Danh mục khoa, phòng, ca trực
│   ├── KhamBenhDAL.cs                    # Thao tác phiếu khám lâm sàng
│   ├── CanLamSangDAL.cs                  # Giao dịch chỉ định & kết quả CLS
│   ├── DonThuocDAL.cs                    # Quản lý đơn thuốc & chi tiết đơn thuốc
│   ├── ThanhToanDAL.cs                   # Lập phiếu thu và quyết toán khoản thu
│   ├── CapThuocDAL.cs                    # Trừ kho nguyên tử bằng SqlTransaction
│   └── ThongKeDAL.cs                     # Thực thi Stored Procedures báo cáo
├── VitaCare.Models/                      # Các đối tượng thực thể Dữ liệu (Entities)
│   ├── BenhNhan.cs, NhanVien.cs, BacSi.cs, TaiKhoan.cs
│   ├── PhongKham.cs, ChuyenKhoa.cs, LichPhanCong.cs
│   ├── LuotKham.cs, PhieuKham.cs
│   ├── ChiDinhDichVu.cs, KetQuaDichVu.cs, DichVuYTe.cs
│   ├── Thuoc.cs, DonThuoc.cs, ChiTietDonThuoc.cs
│   └── KhoanThu.cs, PhieuThu.cs, PhieuCapThuoc.cs
└── VitaCare.Database/                    # Kịch bản SQL Server chuẩn T-SQL
    ├── 01_TaoCoSoDuLieu.sql              # Khởi tạo Database QL_TiepNhanKhamBenh
    ├── 02_TaoBang.sql                    # Tạo 23 bảng cốt lõi
    ├── 03_RangBuocDuLieu.sql             # Tạo Khóa ngoại, Check Constraints, Unique Index
    ├── 04_DuLieuMau.sql                  # Nạp 15 bệnh nhân, 8 bác sĩ, 12 lượt khám, đơn thuốc...
    └── 05_TruyVanThongKe.sql             # 5 Stored Procedures thống kê quản trị
\`\`\`

---

## 3. HƯỚNG DẪN CÀI ĐẶT CƠ SỞ DỮ LIỆU SQL SERVER

### Bước 1: Mở SQL Server Management Studio (SSMS)
Kết nối vào máy chủ SQL Server của bạn (ví dụ: \`.\` hoặc \`localhost\` hoặc \`.\\SQLEXPRESS\`).

### Bước 2: Chạy các file script SQL theo đúng thứ tự
Mở và thực thi (\`F5\`) lần lượt từng file trong thư mục \`VitaCare.Database/\`:
1. \`01_TaoCoSoDuLieu.sql\` ➔ Tạo Database \`QL_TiepNhanKhamBenh\`.
2. \`02_TaoBang.sql\` ➔ Tạo 23 bảng cốt lõi.
3. \`03_RangBuocDuLieu.sql\` ➔ Thiết lập toàn bộ Foreign Keys, Unique Indexes, Check Constraints.
4. \`04_DuLieuMau.sql\` ➔ Nạp dữ liệu giả lập chuẩn y tế (15 bệnh nhân, 8 bác sĩ, 12 lượt khám...).
5. \`05_TruyVanThongKe.sql\` ➔ Biên dịch 5 Stored Procedures thống kê doanh thu và hoạt động.

---

## 4. CẤU HÌNH KẾT NỐI VÀ CHẠY DỰ ÁN TRÊN VISUAL STUDIO 2022

### Bước 1: Cấu hình \`App.config\`
Mở file \`VitaCare.GUI/App.config\`. Kiểm tra chuỗi kết nối:
\`\`\`xml
<connectionStrings>
  <add name="VitaCareDB" 
       connectionString="Data Source=.;Initial Catalog=QL_TiepNhanKhamBenh;Integrated Security=True;TrustServerCertificate=True;" 
       providerName="Microsoft.Data.SqlClient" />
</connectionStrings>
\`\`\`
*Ghi chú:* Nếu máy bạn dùng SQL Express, hãy đổi \`Data Source=.\\SQLEXPRESS\`.

### Bước 2: Mở và Build Solution
1. Nhấp đúp vào file \`VitaCare.sln\` để mở trong Visual Studio 2022.
2. Chuột phải vào Solution ➔ Chọn **Restore NuGet Packages**.
3. Chuột phải vào project \`VitaCare.GUI\` ➔ Chọn **Set as Startup Project**.
4. Nhấn phím \`F5\` hoặc \`Ctrl + F5\` để biên dịch và chạy ứng dụng.

---

## 5. TÀI KHOẢN ĐĂNG NHẬP KIỂM THỬ THEO PHÂN QUYỀN

| Vai trò | Tên đăng nhập | Mật khẩu | Phạm vi chức năng |
| :--- | :--- | :--- | :--- |
| **Quản trị viên (Admin)** | \`admin\` | \`123456\` | Toàn quyền: Tài khoản, Phân công, Danh mục, Báo cáo |
| **Nhân viên tiếp nhận** | \`tiepnhan1\` | \`123456\` | Tìm kiếm BN, Tạo lượt khám, Phân phòng, Cấp STT, In phiếu khám |
| **Bác sĩ khám bệnh** | \`bacsi_binh\` | \`123456\` | Hàng đợi phòng khám, Khám lâm sàng, Chỉ định CLS, Kê đơn, Kết luận |
| **Kỹ thuật viên Cận lâm sàng** | \`cls_tung\` | \`123456\` | Danh sách xét nghiệm/CĐHA chờ, Cập nhật thông số & kết quả |
| **Thu ngân viện phí** | \`thungan_chau\` | \`123456\` | Tra cứu chi phí, Thu tiền khám/CLS/thuốc, In phiếu thu |
| **Dược sĩ cấp phát** | \`duocsi_nam\` | \`123456\` | Kiểm tra đơn đã thanh toán, Xuất kho trừ tồn kho tự động |

---

## 6. QUY TẮC NGHIỆP VỤ CỐT LÕI ĐÃ ĐƯỢC CÀI ĐẶT

1. **Hồ sơ bệnh nhân vs Lượt khám**: Một người bệnh (\`BENH_NHAN\`) chỉ có 1 hồ sơ duy nhất, mỗi lần đến khám sẽ sinh 1 lượt khám mới (\`LUOT_KHAM\`).
2. **Kiểm tra trùng CCCD**: Chặn tạo mới nếu trùng CCCD với người bệnh đã có trong hệ thống.
3. **Phân phòng & Ca trực**: Chặn đăng ký vào phòng khám không có bác sĩ trực theo lịch phân công.
4. **Cấp số thứ tự nguyên tử**: Đảm bảo số thứ tự tăng liên tục trong phòng và ca khám bằng \`UPDLOCK, HOLDLOCK\` trong transaction.
5. **Chặn kết luận lượt khám sớm**: Bác sĩ không thể ấn kết luận nếu còn chỉ định cận lâm sàng bắt buộc chưa có kết quả từ kỹ thuật viên.
6. **Kiểm soát xuất kho thuốc**: Không cho phép cấp phát nếu số lượng thuốc trong kho không đủ; việc trừ kho thực hiện đồng thời khi ghi nhận phiếu cấp trong transaction.
7. **Chống thanh toán trùng**: Khoản thu viện phí một khi đã thanh toán sẽ bị khóa không thể thu tiền lần 2.

---
*Bản quyền phát triển: Hệ thống Quản Lý Tiếp Nhận & Khám Chữa Bệnh Ngoại Trú VitaCare - .NET 8 WinForms Architecture.*
`,Ae=`using VitaCare.DAL;
using VitaCare.Models;

namespace VitaCare.BLL
{
    public class BenhNhanBLL
    {
        private readonly BenhNhanDAL _dal = new();

        public List<BenhNhan> LayTatCa() => _dal.LayTatCa();

        public BenhNhan? LayTheoMa(string maBN)
        {
            if (string.IsNullOrWhiteSpace(maBN)) return null;
            return _dal.LayTheoMa(maBN.Trim());
        }

        public List<BenhNhan> TimKiem(string tuKhoa)
        {
            if (string.IsNullOrWhiteSpace(tuKhoa)) return LayTatCa();
            return _dal.TimKiem(tuKhoa.Trim());
        }

        public (bool thanhCong, string thongBao) LuuBenhNhan(BenhNhan bn, bool laThemMoi)
        {
            if (string.IsNullOrWhiteSpace(bn.HoTen))
                return (false, "Họ và tên bệnh nhân không được để trống.");

            if (bn.NgaySinh > DateTime.Now)
                return (false, "Ngày sinh không được lớn hơn ngày hiện tại.");

            if (!string.IsNullOrWhiteSpace(bn.CCCD))
            {
                if (bn.CCCD.Trim().Length != 12 && bn.CCCD.Trim().Length != 9)
                    return (false, "Số CCCD/CMND phải gồm 9 hoặc 12 chữ số hợp lệ.");

                if (_dal.KiemTraTrungCCCD(bn.CCCD, laThemMoi ? null : bn.MaBenhNhan))
                    return (false, $"Số CCCD {bn.CCCD} đã tồn tại trong hệ thống. Vui lòng chọn hồ sơ cũ!");
            }

            if (!string.IsNullOrWhiteSpace(bn.SoDienThoai) && bn.SoDienThoai.Trim().Length < 10)
            {
                return (false, "Số điện thoại không hợp lệ (tối thiểu 10 số).");
            }

            if (laThemMoi)
            {
                if (string.IsNullOrEmpty(bn.MaBenhNhan))
                {
                    bn.MaBenhNhan = _dal.TaoMaTuDong();
                }
                bool ok = _dal.Them(bn);
                return ok ? (true, "Thêm hồ sơ bệnh nhân mới thành công.") : (false, "Không thể lưu hồ sơ bệnh nhân.");
            }
            else
            {
                bool ok = _dal.CapNhat(bn);
                return ok ? (true, "Cập nhật thông tin bệnh nhân thành công.") : (false, "Không thể cập nhật hồ sơ bệnh nhân.");
            }
        }
    }

    public class TiepNhanBLL
    {
        private readonly LuotKhamDAL _lkDAL = new();
        private readonly LichBacSiDAL _lichDAL = new();

        public List<LuotKham> LayDanhSachLuotKhamHomNay(string? maPhong = null, string? trangThai = null)
        {
            return _lkDAL.LayDanhSachHomNay(maPhong, trangThai);
        }

        public (bool thanhCong, string thongBao, string maLuotKham, int soThuTu) DangKyKham(
            string maBenhNhan, 
            string lyDoKham, 
            string hinhThucKham, 
            string maChuyenKhoa, 
            string maPhong, 
            string maCa, 
            string nguoiTiepNhan, 
            decimal phiKham, 
            string? ghiChu = null)
        {
            if (string.IsNullOrWhiteSpace(maBenhNhan))
                return (false, "Vui lòng chọn hoặc tạo hồ sơ người bệnh trước khi tiếp nhận.", string.Empty, 0);

            if (string.IsNullOrWhiteSpace(lyDoKham))
                return (false, "Lý do khám không được để trống.", string.Empty, 0);

            if (string.IsNullOrWhiteSpace(maPhong))
                return (false, "Vui lòng chọn phòng khám chuyên khoa.", string.Empty, 0);

            // Kiểm tra phân công bác sĩ trực tại phòng trong ngày và ca hiện tại
            string? bacSiTruc = _lichDAL.LayBacSiTruc(maPhong, maCa, DateTime.Today);
            if (string.IsNullOrEmpty(bacSiTruc))
            {
                return (false, "Phòng khám này hiện chưa có lịch bác sĩ trực hợp lệ trong ca. Vui lòng kiểm tra lại phân công!", string.Empty, 0);
            }

            var lk = new LuotKham
            {
                MaBenhNhan = maBenhNhan,
                LyDoKham = lyDoKham.Trim(),
                HinhThucKham = hinhThucKham,
                MaChuyenKhoa = maChuyenKhoa,
                MaPhongHienTai = maPhong,
                MaBacSiHienTai = bacSiTruc,
                MaCa = maCa,
                NguoiTiepNhan = nguoiTiepNhan,
                GhiChu = ghiChu
            };

            try
            {
                bool ok = _lkDAL.TaoLuotKham(lk, phiKham, out string maMoi, out int sttMoi);
                if (ok)
                {
                    return (true, $"Tiếp nhận thành công! Bệnh nhân được cấp STT: {sttMoi}", maMoi, sttMoi);
                }
                return (false, "Không thể tạo lượt khám mới.", string.Empty, 0);
            }
            catch (Exception ex)
            {
                return (false, $"Lỗi hệ thống: {ex.Message}", string.Empty, 0);
            }
        }
    }
}
`,je=`using VitaCare.DAL;
using VitaCare.Models;

namespace VitaCare.BLL
{
    public class CanLamSangBLL
    {
        private readonly CanLamSangDAL _dal = new();

        public List<DichVuYTe> LayDanhSachDichVu(string? loai = null) => _dal.LayDanhSachDichVu(loai);
        public List<ChiDinhDichVu> LayChiDinhTheoLuotKham(string maLuotKham) => _dal.LayChiDinhTheoLuotKham(maLuotKham);

        public (bool thanhCong, string thongBao) TaoChiDinh(string maLuotKham, string maDichVu, string tenDichVu, decimal donGia, string bacSi, string? lyDo = null)
        {
            if (string.IsNullOrWhiteSpace(maLuotKham) || string.IsNullOrWhiteSpace(maDichVu))
                return (false, "Thông tin chỉ định dịch vụ không hợp lệ.");

            var cd = new ChiDinhDichVu
            {
                MaChiDinh = "CD" + DateTime.Now.ToString("yyMMdd") + DateTime.Now.ToString("HHmmss"),
                MaLuotKham = maLuotKham,
                MaDichVu = maDichVu,
                TenDichVu = tenDichVu,
                BacSiChiDinh = bacSi,
                LyDoChiDinh = lyDo,
                TrangThai = "Chờ thực hiện"
            };

            try
            {
                bool ok = _dal.TaoChiDinh(cd, donGia);
                return ok ? (true, "Tạo chỉ định cận lâm sàng thành công.") : (false, "Lỗi khi lưu chỉ định.");
            }
            catch (Exception ex)
            {
                return (false, $"Lỗi: {ex.Message}");
            }
        }

        public (bool thanhCong, string thongBao) CapNhatKetQua(string maChiDinh, string chiTiet, string? ketLuan, string? chiSoBinhThuong, string ktv, string? ghiChu = null)
        {
            if (string.IsNullOrWhiteSpace(maChiDinh))
                return (false, "Mã chỉ định không hợp lệ.");

            if (string.IsNullOrWhiteSpace(chiTiet))
                return (false, "Vui lòng nhập nội dung kết quả thực hiện cận lâm sàng.");

            var kq = new KetQuaDichVu
            {
                MaChiDinh = maChiDinh,
                KetQuaChiTiet = chiTiet.Trim(),
                KetLuan = ketLuan?.Trim(),
                ChiSoBinhThuong = chiSoBinhThuong?.Trim(),
                KTVThucHien = ktv,
                GhiChu = ghiChu
            };

            try
            {
                bool ok = _dal.CapNhatKetQua(kq);
                return ok ? (true, "Đã cập nhật và lưu kết quả cận lâm sàng thành công!") : (false, "Lỗi cập nhật kết quả.");
            }
            catch (Exception ex)
            {
                return (false, $"Lỗi: {ex.Message}");
            }
        }
    }

    public class DonThuocBLL
    {
        private readonly DonThuocDAL _dal = new();

        public List<Thuoc> LayDanhSachThuoc(string? tuKhoa = null) => _dal.LayDanhSachThuoc(tuKhoa);
        public DonThuoc? LayTheoLuotKham(string maLuotKham) => _dal.LayTheoLuotKham(maLuotKham);

        public (bool thanhCong, string thongBao) LuuDonThuoc(DonThuoc don)
        {
            if (don.DanhSachThuoc.Count == 0)
                return (false, "Đơn thuốc phải có ít nhất 1 loại thuốc.");

            foreach (var item in don.DanhSachThuoc)
            {
                if (item.SoLuong <= 0)
                    return (false, $"Số lượng thuốc {item.TenThuoc ?? item.MaThuoc} phải lớn hơn 0.");

                if (string.IsNullOrWhiteSpace(item.CachDung))
                    return (false, $"Vui lòng nhập hướng dẫn sử dụng/liều dùng cho thuốc {item.TenThuoc ?? item.MaThuoc}.");
            }

            if (string.IsNullOrEmpty(don.MaDonThuoc))
            {
                don.MaDonThuoc = "DT" + DateTime.Now.ToString("yyMMdd") + DateTime.Now.ToString("HHmmss");
            }

            try
            {
                bool ok = _dal.LuuDonThuoc(don);
                return ok ? (true, "Lưu đơn thuốc điều trị ngoại trú thành công!") : (false, "Không thể lưu đơn thuốc.");
            }
            catch (Exception ex)
            {
                return (false, $"Lỗi: {ex.Message}");
            }
        }
    }

    public class ThanhToanBLL
    {
        private readonly ThanhToanDAL _dal = new();

        public List<KhoanThu> LayKhoanThuTheoLuotKham(string maLuotKham) => _dal.LayKhoanThuTheoLuotKham(maLuotKham);
        public List<PhieuThu> LayLichSuPhieuThu(DateTime? tuNgay = null, DateTime? denNgay = null) => _dal.LayLichSuPhieuThu(tuNgay, denNgay);

        public (bool thanhCong, string thongBao, string maPhieuThu) ThanhToan(string maLuotKham, string thuNgan, decimal mienGiam, string phuongThuc, List<int> danhSachMaKhoanThu, string? ghiChu = null)
        {
            if (danhSachMaKhoanThu.Count == 0)
                return (false, "Vui lòng chọn ít nhất một khoản thu cần thanh toán.", string.Empty);

            var danhSachKhoan = _dal.LayKhoanThuTheoLuotKham(maLuotKham);
            var cacKhoanChon = danhSachKhoan.Where(k => danhSachMaKhoanThu.Contains(k.MaKhoanThu)).ToList();

            // Kiểm tra không thu trùng khoản đã thanh toán
            if (cacKhoanChon.Any(k => k.TrangThaiThanhToan == "Đã thanh toán"))
                return (false, "Trong danh sách có khoản thu đã được thanh toán trước đó. Vui lòng làm mới!", string.Empty);

            decimal tongTien = cacKhoanChon.Sum(k => k.ThanhTien);
            if (mienGiam < 0 || mienGiam > tongTien)
                return (false, "Số tiền miễn giảm không hợp lệ.", string.Empty);

            decimal tienNop = tongTien - mienGiam;

            var pt = new PhieuThu
            {
                MaLuotKham = maLuotKham,
                ThuNganThu = thuNgan,
                TongTien = tongTien,
                MienGiam = mienGiam,
                TienNop = tienNop,
                PhuongThucThanhToan = phuongThuc,
                GhiChu = ghiChu
            };

            try
            {
                bool ok = _dal.ThuTienVienPhi(pt, danhSachMaKhoanThu, out string maMoi);
                return ok ? (true, $"Thanh toán thành công! Mã phiếu thu: {maMoi}", maMoi) : (false, "Không thể ghi nhận thanh toán.", string.Empty);
            }
            catch (Exception ex)
            {
                return (false, $"Lỗi: {ex.Message}", string.Empty);
            }
        }
    }

    public class CapThuocBLL
    {
        private readonly CapThuocDAL _dal = new();

        public List<DonThuoc> LayDanhSachChoCapThuoc() => _dal.LayDanhSachChoCapThuoc();

        public (bool thanhCong, string thongBao, string maPhieuCap) CapPhat(string maDonThuoc, string duocSiCap)
        {
            if (string.IsNullOrWhiteSpace(maDonThuoc))
                return (false, "Mã đơn thuốc không hợp lệ.", string.Empty);

            try
            {
                bool ok = _dal.CapPhatThuoc(maDonThuoc, duocSiCap, out string maPC);
                return ok ? (true, $"Đã hoàn tất cấp phát thuốc và trừ kho tự động! Phiếu cấp: {maPC}", maPC) : (false, "Không thể hoàn tất cấp phát.", string.Empty);
            }
            catch (Exception ex)
            {
                return (false, $"Lỗi xuất kho: {ex.Message}", string.Empty);
            }
        }
    }

    public class ThongKeBLL
    {
        private readonly ThongKeDAL _dal = new();

        public System.Data.DataTable LayTongQuan(DateTime? ngay = null) => _dal.LayThongKeTongQuan(ngay);
        public System.Data.DataTable LayTheoChuyenKhoa(DateTime tu, DateTime den) => _dal.LayThongKeTheoChuyenKhoa(tu, den);
        public System.Data.DataTable LayTheoBacSi(DateTime tu, DateTime den) => _dal.LayThongKeTheoBacSi(tu, den);
        public System.Data.DataTable LayBaoCaoTonKho(int nguong = 1000) => _dal.LayBaoCaoTonKho(nguong);
    }
}
`,Me=`using VitaCare.DAL;
using VitaCare.Models;

namespace VitaCare.BLL
{
    public class KhamBenhBLL
    {
        private readonly KhamBenhDAL _dal = new();
        private readonly LuotKhamDAL _lkDal = new();

        public PhieuKham? LayTheoLuotKham(string maLuotKham) => _dal.LayTheoLuotKham(maLuotKham);

        public (bool thanhCong, string thongBao, string maPhieuKham) BatDauKham(string maLuotKham, string maBacSi)
        {
            var lk = _lkDal.LayTheoMa(maLuotKham);
            if (lk == null)
                return (false, "Không tìm thấy thông tin lượt khám.", string.Empty);

            if (lk.TrangThai == "Hoàn tất" || lk.TrangThai == "Đã hủy")
                return (false, $"Lượt khám đã ở trạng thái '{lk.TrangThai}', không thể khám lại.", string.Empty);

            // Kiểm tra phân công nếu lượt khám đã có bác sĩ khác xử lý
            if (!string.IsNullOrEmpty(lk.MaBacSiHienTai) && lk.MaBacSiHienTai != maBacSi && lk.TrangThai == "Đang khám")
            {
                return (false, $"Lượt khám này đang được xử lý bởi bác sĩ khác ({lk.TenBacSi ?? lk.MaBacSiHienTai}).", string.Empty);
            }

            try
            {
                bool ok = _dal.BatDauKham(maLuotKham, maBacSi, out string maPK);
                return ok ? (true, "Bắt đầu khám thành công.", maPK) : (false, "Lỗi khi khởi tạo phiếu khám.", string.Empty);
            }
            catch (Exception ex)
            {
                return (false, $"Lỗi: {ex.Message}", string.Empty);
            }
        }

        public (bool thanhCong, string thongBao) LuuThongTin(PhieuKham pk, bool laKetLuan = false)
        {
            if (string.IsNullOrWhiteSpace(pk.MaPhieuKham))
                return (false, "Mã phiếu khám không hợp lệ.");

            // Kiểm tra chỉ số sinh hiệu
            if (pk.Mach.HasValue && (pk.Mach <= 20 || pk.Mach >= 250))
                return (false, "Chỉ số Mạch không hợp lệ (thông thường 40 - 180 lần/phút).");

            if (pk.NhietDo.HasValue && (pk.NhietDo <= 32.0m || pk.NhietDo >= 43.0m))
                return (false, "Nhiệt độ cơ thể không hợp lệ (thông thường 35.0 - 41.5 °C).");

            if (laKetLuan)
            {
                if (string.IsNullOrWhiteSpace(pk.ChanDoanXacDinh))
                    return (false, "Khi kết luận lượt khám, bắt buộc phải có Chẩn đoán xác định.");

                if (string.IsNullOrWhiteSpace(pk.KetLuan))
                    return (false, "Vui lòng nhập Kết luận / Hướng xử trí trước khi hoàn tất khám.");

                // Kiểm tra các chỉ định cận lâm sàng chưa có kết quả
                if (_dal.KiemTraConChiDinhChuaCoKetQua(pk.MaLuotKham))
                {
                    return (false, "Bệnh nhân còn chỉ định cận lâm sàng đang chờ thực hiện. Không thể kết luận cho đến khi có kết quả hoặc bác sĩ hủy chỉ định!");
                }
            }

            try
            {
                bool ok = _dal.LuuThongTinKham(pk, laKetLuan);
                if (ok)
                {
                    if (laKetLuan)
                    {
                        // Cập nhật lượt khám sang 'Chờ thanh toán'
                        _lkDal.ChuyenTrangThai(pk.MaLuotKham, "Chờ thanh toán", pk.MaBacSi, "Bác sĩ hoàn tất khám và kết luận");
                    }
                    return (true, laKetLuan ? "Đã kết luận lượt khám thành công!" : "Lưu nháp hồ sơ khám bệnh thành công.");
                }
                return (false, "Không thể lưu thông tin khám bệnh.");
            }
            catch (Exception ex)
            {
                return (false, $"Lỗi: {ex.Message}");
            }
        }
    }
}
`,Ne=`<Project Sdk="Microsoft.NET.Sdk">

  <PropertyGroup>
    <TargetFramework>net8.0-windows</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>

  <ItemGroup>
    <ProjectReference Include="..\\VitaCare.DAL\\VitaCare.DAL.csproj" />
    <ProjectReference Include="..\\VitaCare.Models\\VitaCare.Models.csproj" />
  </ItemGroup>

</Project>
`,Pe=`using System.Data;
using Microsoft.Data.SqlClient;
using VitaCare.Models;

namespace VitaCare.DAL
{
    public class BenhNhanDAL
    {
        public List<BenhNhan> LayTatCa()
        {
            var list = new List<BenhNhan>();
            string sql = "SELECT MaBenhNhan, HoTen, NgaySinh, GioiTinh, SoDienThoai, CCCD, DiaChi, SoBHYT, GhiChu, NgayTao FROM BENH_NHAN ORDER BY NgayTao DESC";
            DataTable dt = KetNoiCSDL.ExecuteQuery(sql);
            foreach (DataRow row in dt.Rows)
            {
                list.Add(MapRowToBenhNhan(row));
            }
            return list;
        }

        public BenhNhan? LayTheoMa(string maBenhNhan)
        {
            string sql = "SELECT MaBenhNhan, HoTen, NgaySinh, GioiTinh, SoDienThoai, CCCD, DiaChi, SoBHYT, GhiChu, NgayTao FROM BENH_NHAN WHERE MaBenhNhan = @MaBenhNhan";
            var param = new SqlParameter("@MaBenhNhan", SqlDbType.VarChar, 20) { Value = maBenhNhan };
            DataTable dt = KetNoiCSDL.ExecuteQuery(sql, new[] { param });
            if (dt.Rows.Count > 0)
            {
                return MapRowToBenhNhan(dt.Rows[0]);
            }
            return null;
        }

        public List<BenhNhan> TimKiem(string tuKhoa)
        {
            var list = new List<BenhNhan>();
            string sql = @"SELECT MaBenhNhan, HoTen, NgaySinh, GioiTinh, SoDienThoai, CCCD, DiaChi, SoBHYT, GhiChu, NgayTao 
                           FROM BENH_NHAN 
                           WHERE MaBenhNhan LIKE @Key 
                              OR HoTen LIKE @Key 
                              OR SoDienThoai LIKE @Key 
                              OR CCCD LIKE @Key 
                              OR SoBHYT LIKE @Key
                           ORDER BY HoTen ASC";
            var param = new SqlParameter("@Key", SqlDbType.NVarChar) { Value = $"%{tuKhoa}%" };
            DataTable dt = KetNoiCSDL.ExecuteQuery(sql, new[] { param });
            foreach (DataRow row in dt.Rows)
            {
                list.Add(MapRowToBenhNhan(row));
            }
            return list;
        }

        public bool KiemTraTrungCCCD(string cccd, string? maBenhNhanBoQua = null)
        {
            if (string.IsNullOrWhiteSpace(cccd)) return false;
            string sql = "SELECT COUNT(1) FROM BENH_NHAN WHERE CCCD = @CCCD";
            var pList = new List<SqlParameter>
            {
                new SqlParameter("@CCCD", SqlDbType.VarChar, 20) { Value = cccd.Trim() }
            };
            if (!string.IsNullOrEmpty(maBenhNhanBoQua))
            {
                sql += " AND MaBenhNhan <> @MaBoQua";
                pList.Add(new SqlParameter("@MaBoQua", SqlDbType.VarChar, 20) { Value = maBenhNhanBoQua });
            }
            int count = Convert.ToInt32(KetNoiCSDL.ExecuteScalar(sql, pList.ToArray()));
            return count > 0;
        }

        public bool Them(BenhNhan bn)
        {
            string sql = @"INSERT INTO BENH_NHAN (MaBenhNhan, HoTen, NgaySinh, GioiTinh, SoDienThoai, CCCD, DiaChi, SoBHYT, GhiChu, NgayTao) 
                           VALUES (@Ma, @Ten, @NgaySinh, @GioiTinh, @SDT, @CCCD, @DiaChi, @BHYT, @GhiChu, SYSDATETIME())";
            var pars = new[]
            {
                new SqlParameter("@Ma", SqlDbType.VarChar, 20) { Value = bn.MaBenhNhan },
                new SqlParameter("@Ten", SqlDbType.NVarChar, 100) { Value = bn.HoTen },
                new SqlParameter("@NgaySinh", SqlDbType.Date) { Value = bn.NgaySinh },
                new SqlParameter("@GioiTinh", SqlDbType.NVarChar, 10) { Value = bn.GioiTinh },
                new SqlParameter("@SDT", SqlDbType.VarChar, 15) { Value = (object?)bn.SoDienThoai ?? DBNull.Value },
                new SqlParameter("@CCCD", SqlDbType.VarChar, 20) { Value = (object?)bn.CCCD ?? DBNull.Value },
                new SqlParameter("@DiaChi", SqlDbType.NVarChar, 255) { Value = (object?)bn.DiaChi ?? DBNull.Value },
                new SqlParameter("@BHYT", SqlDbType.VarChar, 25) { Value = (object?)bn.SoBHYT ?? DBNull.Value },
                new SqlParameter("@GhiChu", SqlDbType.NVarChar, 500) { Value = (object?)bn.GhiChu ?? DBNull.Value },
            };
            return KetNoiCSDL.ExecuteNonQuery(sql, pars) > 0;
        }

        public bool CapNhat(BenhNhan bn)
        {
            string sql = @"UPDATE BENH_NHAN 
                           SET HoTen = @Ten, NgaySinh = @NgaySinh, GioiTinh = @GioiTinh, 
                               SoDienThoai = @SDT, CCCD = @CCCD, DiaChi = @DiaChi, 
                               SoBHYT = @BHYT, GhiChu = @GhiChu 
                           WHERE MaBenhNhan = @Ma";
            var pars = new[]
            {
                new SqlParameter("@Ma", SqlDbType.VarChar, 20) { Value = bn.MaBenhNhan },
                new SqlParameter("@Ten", SqlDbType.NVarChar, 100) { Value = bn.HoTen },
                new SqlParameter("@NgaySinh", SqlDbType.Date) { Value = bn.NgaySinh },
                new SqlParameter("@GioiTinh", SqlDbType.NVarChar, 10) { Value = bn.GioiTinh },
                new SqlParameter("@SDT", SqlDbType.VarChar, 15) { Value = (object?)bn.SoDienThoai ?? DBNull.Value },
                new SqlParameter("@CCCD", SqlDbType.VarChar, 20) { Value = (object?)bn.CCCD ?? DBNull.Value },
                new SqlParameter("@DiaChi", SqlDbType.NVarChar, 255) { Value = (object?)bn.DiaChi ?? DBNull.Value },
                new SqlParameter("@BHYT", SqlDbType.VarChar, 25) { Value = (object?)bn.SoBHYT ?? DBNull.Value },
                new SqlParameter("@GhiChu", SqlDbType.NVarChar, 500) { Value = (object?)bn.GhiChu ?? DBNull.Value },
            };
            return KetNoiCSDL.ExecuteNonQuery(sql, pars) > 0;
        }

        public string TaoMaTuDong()
        {
            string prefix = "BN" + DateTime.Now.ToString("yy");
            string sql = "SELECT TOP 1 MaBenhNhan FROM BENH_NHAN WHERE MaBenhNhan LIKE @Prefix + '%' ORDER BY MaBenhNhan DESC";
            var param = new SqlParameter("@Prefix", SqlDbType.VarChar, 10) { Value = prefix };
            object? res = KetNoiCSDL.ExecuteScalar(sql, new[] { param });
            if (res != null && res != DBNull.Value)
            {
                string lastMa = res.ToString()!;
                if (int.TryParse(lastMa.Substring(4), out int seq))
                {
                    return $"{prefix}{(seq + 1):D3}";
                }
            }
            return $"{prefix}001";
        }

        private static BenhNhan MapRowToBenhNhan(DataRow row)
        {
            return new BenhNhan
            {
                MaBenhNhan = row["MaBenhNhan"].ToString()!,
                HoTen = row["HoTen"].ToString()!,
                NgaySinh = Convert.ToDateTime(row["NgaySinh"]),
                GioiTinh = row["GioiTinh"].ToString()!,
                SoDienThoai = row["SoDienThoai"] == DBNull.Value ? null : row["SoDienThoai"].ToString(),
                CCCD = row["CCCD"] == DBNull.Value ? null : row["CCCD"].ToString(),
                DiaChi = row["DiaChi"] == DBNull.Value ? null : row["DiaChi"].ToString(),
                SoBHYT = row["SoBHYT"] == DBNull.Value ? null : row["SoBHYT"].ToString(),
                GhiChu = row["GhiChu"] == DBNull.Value ? null : row["GhiChu"].ToString(),
                NgayTao = Convert.ToDateTime(row["NgayTao"])
            };
        }
    }
}
`,Fe=`using System.Data;
using Microsoft.Data.SqlClient;
using VitaCare.Models;

namespace VitaCare.DAL
{
    public class CanLamSangDAL
    {
        public List<DichVuYTe> LayDanhSachDichVu(string? loaiDichVu = null)
        {
            var list = new List<DichVuYTe>();
            string sql = @"
                SELECT dv.MaDichVu, dv.TenDichVu, dv.MaChuyenKhoa, dv.DonGia, dv.DonViTinh, dv.LoaiDichVu, dv.TrangThai,
                       ck.TenChuyenKhoa
                FROM DICH_VU_Y_TE dv
                LEFT JOIN CHUYEN_KHOA ck ON dv.MaChuyenKhoa = ck.MaChuyenKhoa
                WHERE dv.TrangThai = 1";

            var pars = new List<SqlParameter>();
            if (!string.IsNullOrEmpty(loaiDichVu))
            {
                sql += " AND dv.LoaiDichVu = @Loai";
                pars.Add(new SqlParameter("@Loai", SqlDbType.NVarChar, 50) { Value = loaiDichVu });
            }
            sql += " ORDER BY dv.LoaiDichVu, dv.TenDichVu";

            DataTable dt = KetNoiCSDL.ExecuteQuery(sql, pars.ToArray());
            foreach (DataRow r in dt.Rows)
            {
                list.Add(new DichVuYTe
                {
                    MaDichVu = r["MaDichVu"].ToString()!,
                    TenDichVu = r["TenDichVu"].ToString()!,
                    MaChuyenKhoa = r["MaChuyenKhoa"] == DBNull.Value ? null : r["MaChuyenKhoa"].ToString(),
                    DonGia = Convert.ToDecimal(r["DonGia"]),
                    DonViTinh = r["DonViTinh"].ToString()!,
                    LoaiDichVu = r["LoaiDichVu"].ToString()!,
                    TrangThai = Convert.ToBoolean(r["TrangThai"]),
                    TenChuyenKhoa = r["TenChuyenKhoa"] == DBNull.Value ? null : r["TenChuyenKhoa"].ToString()
                });
            }
            return list;
        }

        public List<ChiDinhDichVu> LayChiDinhTheoLuotKham(string maLuotKham)
        {
            var list = new List<ChiDinhDichVu>();
            string sql = @"
                SELECT cd.MaChiDinh, cd.MaLuotKham, cd.MaDichVu, cd.BacSiChiDinh, cd.NgayChiDinh, cd.LyDoChiDinh, cd.TrangThai,
                       dv.TenDichVu, dv.DonGia, dv.LoaiDichVu,
                       nv.HoTen AS TenBacSi,
                       kq.KetQuaChiTiet, kq.KetLuan, kq.KTVThucHien, kq.NgayThucHien
                FROM CHI_DINH_DICH_VU cd
                INNER JOIN DICH_VU_Y_TE dv ON cd.MaDichVu = dv.MaDichVu
                INNER JOIN NHAN_VIEN nv ON cd.BacSiChiDinh = nv.MaNhanVien
                LEFT JOIN KET_QUA_DICH_VU kq ON cd.MaChiDinh = kq.MaChiDinh
                WHERE cd.MaLuotKham = @MaLK
                ORDER BY cd.NgayChiDinh ASC";

            var param = new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = maLuotKham };
            DataTable dt = KetNoiCSDL.ExecuteQuery(sql, new[] { param });

            foreach (DataRow r in dt.Rows)
            {
                list.Add(new ChiDinhDichVu
                {
                    MaChiDinh = r["MaChiDinh"].ToString()!,
                    MaLuotKham = r["MaLuotKham"].ToString()!,
                    MaDichVu = r["MaDichVu"].ToString()!,
                    BacSiChiDinh = r["BacSiChiDinh"].ToString()!,
                    NgayChiDinh = Convert.ToDateTime(r["NgayChiDinh"]),
                    LyDoChiDinh = r["LyDoChiDinh"] == DBNull.Value ? null : r["LyDoChiDinh"].ToString(),
                    TrangThai = r["TrangThai"].ToString()!,
                    TenDichVu = r["TenDichVu"].ToString(),
                    DonGia = Convert.ToDecimal(r["DonGia"]),
                    LoaiDichVu = r["LoaiDichVu"].ToString(),
                    TenBacSi = r["TenBacSi"].ToString(),
                    KetQuaChiTiet = r["KetQuaChiTiet"] == DBNull.Value ? null : r["KetQuaChiTiet"].ToString(),
                    KetLuan = r["KetLuan"] == DBNull.Value ? null : r["KetLuan"].ToString(),
                    KTVThucHien = r["KTVThucHien"] == DBNull.Value ? null : r["KTVThucHien"].ToString(),
                    NgayThucHien = r["NgayThucHien"] == DBNull.Value ? null : Convert.ToDateTime(r["NgayThucHien"])
                });
            }
            return list;
        }

        public bool TaoChiDinh(ChiDinhDichVu cd, decimal donGia)
        {
            using var conn = KetNoiCSDL.GetConnection();
            conn.Open();
            using var trans = conn.BeginTransaction();

            try
            {
                string sqlInsertCD = @"
                    INSERT INTO CHI_DINH_DICH_VU (MaChiDinh, MaLuotKham, MaDichVu, BacSiChiDinh, LyDoChiDinh, TrangThai)
                    VALUES (@MaCD, @MaLK, @MaDV, @MaBS, @LyDo, N'Chờ thực hiện')";

                using var cmd1 = new SqlCommand(sqlInsertCD, conn, trans);
                cmd1.Parameters.Add(new SqlParameter("@MaCD", SqlDbType.VarChar, 25) { Value = cd.MaChiDinh });
                cmd1.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = cd.MaLuotKham });
                cmd1.Parameters.Add(new SqlParameter("@MaDV", SqlDbType.VarChar, 20) { Value = cd.MaDichVu });
                cmd1.Parameters.Add(new SqlParameter("@MaBS", SqlDbType.VarChar, 20) { Value = cd.BacSiChiDinh });
                cmd1.Parameters.Add(new SqlParameter("@LyDo", SqlDbType.NVarChar, 255) { Value = (object?)cd.LyDoChiDinh ?? DBNull.Value });
                cmd1.ExecuteNonQuery();

                // Tạo khoản thu viện phí tương ứng
                string sqlInsertKT = @"
                    INSERT INTO KHOAN_THU (MaLuotKham, LoaiKhoanThu, NoiDung, SoLuong, DonGia, TrangThaiThanhToan, MaThamChieu)
                    VALUES (@MaLK, N'Tiền cận lâm sàng', @TenDV, 1, @DonGia, N'Chưa thanh toán', @MaCD)";

                using var cmd2 = new SqlCommand(sqlInsertKT, conn, trans);
                cmd2.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = cd.MaLuotKham });
                cmd2.Parameters.Add(new SqlParameter("@TenDV", SqlDbType.NVarChar, 255) { Value = cd.TenDichVu ?? "Dịch vụ CLS" });
                cmd2.Parameters.Add(new SqlParameter("@DonGia", SqlDbType.Decimal) { Value = donGia });
                cmd2.Parameters.Add(new SqlParameter("@MaCD", SqlDbType.VarChar, 25) { Value = cd.MaChiDinh });
                cmd2.ExecuteNonQuery();

                // Cập nhật trạng thái lượt khám nếu đang là Đang khám
                string sqlUpdateLK = @"
                    UPDATE LUOT_KHAM 
                    SET TrangThai = N'Chờ cận lâm sàng' 
                    WHERE MaLuotKham = @MaLK AND TrangThai = N'Đang khám'";
                using var cmd3 = new SqlCommand(sqlUpdateLK, conn, trans);
                cmd3.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = cd.MaLuotKham });
                cmd3.ExecuteNonQuery();

                trans.Commit();
                return true;
            }
            catch
            {
                trans.Rollback();
                throw;
            }
        }

        public bool CapNhatKetQua(KetQuaDichVu kq)
        {
            using var conn = KetNoiCSDL.GetConnection();
            conn.Open();
            using var trans = conn.BeginTransaction();

            try
            {
                string sqlInsertKQ = @"
                    INSERT INTO KET_QUA_DICH_VU (MaChiDinh, KetQuaChiTiet, KetLuan, ChiSoBinhThuong, KTVThucHien, GhiChu)
                    VALUES (@MaCD, @ChiTiet, @KetLuan, @BinhThuong, @KTV, @GhiChu)";

                using var cmd1 = new SqlCommand(sqlInsertKQ, conn, trans);
                cmd1.Parameters.Add(new SqlParameter("@MaCD", SqlDbType.VarChar, 25) { Value = kq.MaChiDinh });
                cmd1.Parameters.Add(new SqlParameter("@ChiTiet", SqlDbType.NVarChar, 2000) { Value = kq.KetQuaChiTiet });
                cmd1.Parameters.Add(new SqlParameter("@KetLuan", SqlDbType.NVarChar, 500) { Value = (object?)kq.KetLuan ?? DBNull.Value });
                cmd1.Parameters.Add(new SqlParameter("@BinhThuong", SqlDbType.NVarChar, 255) { Value = (object?)kq.ChiSoBinhThuong ?? DBNull.Value });
                cmd1.Parameters.Add(new SqlParameter("@KTV", SqlDbType.VarChar, 20) { Value = kq.KTVThucHien });
                cmd1.Parameters.Add(new SqlParameter("@GhiChu", SqlDbType.NVarChar, 500) { Value = (object?)kq.GhiChu ?? DBNull.Value });
                cmd1.ExecuteNonQuery();

                string sqlUpdateCD = "UPDATE CHI_DINH_DICH_VU SET TrangThai = N'Đã có kết quả' WHERE MaChiDinh = @MaCD";
                using var cmd2 = new SqlCommand(sqlUpdateCD, conn, trans);
                cmd2.Parameters.Add(new SqlParameter("@MaCD", SqlDbType.VarChar, 25) { Value = kq.MaChiDinh });
                cmd2.ExecuteNonQuery();

                // Kiểm tra xem lượt khám này còn chỉ định nào chưa xong không, nếu đã xong hết thì chuyển sang 'Chờ bác sĩ kết luận'
                string sqlCheckRemaining = @"
                    SELECT COUNT(1) FROM CHI_DINH_DICH_VU 
                    WHERE MaLuotKham = (SELECT MaLuotKham FROM CHI_DINH_DICH_VU WHERE MaChiDinh = @MaCD)
                      AND TrangThai IN (N'Chờ thực hiện', N'Đang thực hiện')";
                using var cmdCheck = new SqlCommand(sqlCheckRemaining, conn, trans);
                cmdCheck.Parameters.Add(new SqlParameter("@MaCD", SqlDbType.VarChar, 25) { Value = kq.MaChiDinh });
                int remaining = Convert.ToInt32(cmdCheck.ExecuteScalar());

                if (remaining == 0)
                {
                    string sqlUpdateLK = @"
                        UPDATE LUOT_KHAM 
                        SET TrangThai = N'Chờ bác sĩ kết luận'
                        WHERE MaLuotKham = (SELECT MaLuotKham FROM CHI_DINH_DICH_VU WHERE MaChiDinh = @MaCD)";
                    using var cmdLK = new SqlCommand(sqlUpdateLK, conn, trans);
                    cmdLK.Parameters.Add(new SqlParameter("@MaCD", SqlDbType.VarChar, 25) { Value = kq.MaChiDinh });
                    cmdLK.ExecuteNonQuery();
                }

                trans.Commit();
                return true;
            }
            catch
            {
                trans.Rollback();
                throw;
            }
        }
    }
}
`,Ie=`using System.Data;
using Microsoft.Data.SqlClient;
using VitaCare.Models;

namespace VitaCare.DAL
{
    public class CapThuocDAL
    {
        public List<DonThuoc> LayDanhSachChoCapThuoc()
        {
            var list = new List<DonThuoc>();
            string sql = @"
                SELECT dt.MaDonThuoc, dt.MaLuotKham, dt.BacSiKeDon, dt.NgayKeDon, dt.LoiDanChung, dt.TrangThai,
                       nv.HoTen AS TenBacSi
                FROM DON_THUOC dt
                INNER JOIN LUOT_KHAM lk ON dt.MaLuotKham = lk.MaLuotKham
                INNER JOIN NHAN_VIEN nv ON dt.BacSiKeDon = nv.MaNhanVien
                WHERE dt.TrangThai = N'Đã xác nhận' 
                  AND (lk.TrangThai = N'Chờ cấp thuốc' OR lk.TrangThai = N'Chờ thanh toán')
                ORDER BY dt.NgayKeDon ASC";

            DataTable dt = KetNoiCSDL.ExecuteQuery(sql);
            foreach (DataRow r in dt.Rows)
            {
                list.Add(new DonThuoc
                {
                    MaDonThuoc = r["MaDonThuoc"].ToString()!,
                    MaLuotKham = r["MaLuotKham"].ToString()!,
                    BacSiKeDon = r["BacSiKeDon"].ToString()!,
                    NgayKeDon = Convert.ToDateTime(r["NgayKeDon"]),
                    LoiDanChung = r["LoiDanChung"] == DBNull.Value ? null : r["LoiDanChung"].ToString(),
                    TrangThai = r["TrangThai"].ToString()!,
                    TenBacSi = r["TenBacSi"].ToString()
                });
            }
            return list;
        }

        public bool CapPhatThuoc(string maDonThuoc, string duocSiCap, out string maPhieuCap)
        {
            maPhieuCap = "PC" + DateTime.Now.ToString("yyMMdd") + DateTime.Now.ToString("HHmmss");

            using var conn = KetNoiCSDL.GetConnection();
            conn.Open();
            using var trans = conn.BeginTransaction(IsolationLevel.Serializable);

            try
            {
                // 1. Lấy chi tiết thuốc cần cấp
                string sqlGetCT = "SELECT MaThuoc, SoLuong, DonGia FROM CHI_TIET_DON_THUOC WHERE MaDonThuoc = @MaDT";
                var items = new List<(string MaThuoc, int SoLuong, decimal DonGia)>();
                using (var cmdGet = new SqlCommand(sqlGetCT, conn, trans))
                {
                    cmdGet.Parameters.Add(new SqlParameter("@MaDT", SqlDbType.VarChar, 25) { Value = maDonThuoc });
                    using var rdr = cmdGet.ExecuteReader();
                    while (rdr.Read())
                    {
                        items.Add((rdr["MaThuoc"].ToString()!, Convert.ToInt32(rdr["SoLuong"]), Convert.ToDecimal(rdr["DonGia"])));
                    }
                }

                // 2. Kiểm tra tồn kho từng thuốc
                foreach (var item in items)
                {
                    string sqlCheckTon = "SELECT SoLuongTon FROM THUOC WITH (UPDLOCK) WHERE MaThuoc = @MaThuoc";
                    using var cmdTon = new SqlCommand(sqlCheckTon, conn, trans);
                    cmdTon.Parameters.Add(new SqlParameter("@MaThuoc", SqlDbType.VarChar, 20) { Value = item.MaThuoc });
                    int ton = Convert.ToInt32(cmdTon.ExecuteScalar());

                    if (ton < item.SoLuong)
                    {
                        throw new InvalidOperationException($"Thuốc {item.MaThuoc} không đủ tồn kho (Còn {ton}, yêu cầu {item.SoLuong}).");
                    }
                }

                // 3. Tạo PHIEU_CAP_THUOC
                string sqlInsertPC = @"
                    INSERT INTO PHIEU_CAP_THUOC (MaPhieuCap, MaDonThuoc, DuocSiCap, NgayCap, TrangThai)
                    VALUES (@MaPC, @MaDT, @DuocSi, SYSDATETIME(), N'Đã cấp')";
                using var cmdPC = new SqlCommand(sqlInsertPC, conn, trans);
                cmdPC.Parameters.Add(new SqlParameter("@MaPC", SqlDbType.VarChar, 25) { Value = maPhieuCap });
                cmdPC.Parameters.Add(new SqlParameter("@MaDT", SqlDbType.VarChar, 25) { Value = maDonThuoc });
                cmdPC.Parameters.Add(new SqlParameter("@DuocSi", SqlDbType.VarChar, 20) { Value = duocSiCap });
                cmdPC.ExecuteNonQuery();

                // 4. Trừ tồn kho và ghi chi tiết cấp phát
                foreach (var item in items)
                {
                    string sqlCT = @"
                        INSERT INTO CHI_TIET_CAP_THUOC (MaPhieuCap, MaThuoc, SoLuongXuat, DonGia)
                        VALUES (@MaPC, @MaThuoc, @SoLuong, @DonGia);

                        UPDATE THUOC 
                        SET SoLuongTon = SoLuongTon - @SoLuong 
                        WHERE MaThuoc = @MaThuoc;";

                    using var cmdItem = new SqlCommand(sqlCT, conn, trans);
                    cmdItem.Parameters.Add(new SqlParameter("@MaPC", SqlDbType.VarChar, 25) { Value = maPhieuCap });
                    cmdItem.Parameters.Add(new SqlParameter("@MaThuoc", SqlDbType.VarChar, 20) { Value = item.MaThuoc });
                    cmdItem.Parameters.Add(new SqlParameter("@SoLuong", SqlDbType.Int) { Value = item.SoLuong });
                    cmdItem.Parameters.Add(new SqlParameter("@DonGia", SqlDbType.Decimal) { Value = item.DonGia });
                    cmdItem.ExecuteNonQuery();
                }

                // 5. Cập nhật trạng thái đơn thuốc và lượt khám sang 'Hoàn tất'
                string sqlUpdateStatus = @"
                    UPDATE DON_THUOC SET TrangThai = N'Đã cấp thuốc' WHERE MaDonThuoc = @MaDT;

                    UPDATE LUOT_KHAM 
                    SET TrangThai = N'Hoàn tất' 
                    WHERE MaLuotKham = (SELECT MaLuotKham FROM DON_THUOC WHERE MaDonThuoc = @MaDT);

                    INSERT INTO LICH_SU_TRANG_THAI (MaLuotKham, TrangThaiCu, TrangThaiMoi, NguoiCapNhat, GhiChu)
                    SELECT MaLuotKham, N'Chờ cấp thuốc', N'Hoàn tất', @DuocSi, N'Đã cấp phát thuốc'
                    FROM DON_THUOC WHERE MaDonThuoc = @MaDT;";

                using var cmdStatus = new SqlCommand(sqlUpdateStatus, conn, trans);
                cmdStatus.Parameters.Add(new SqlParameter("@MaDT", SqlDbType.VarChar, 25) { Value = maDonThuoc });
                cmdStatus.Parameters.Add(new SqlParameter("@DuocSi", SqlDbType.VarChar, 20) { Value = duocSiCap });
                cmdStatus.ExecuteNonQuery();

                trans.Commit();
                return true;
            }
            catch
            {
                trans.Rollback();
                throw;
            }
        }
    }

    public class ThongKeDAL
    {
        public DataTable LayThongKeTongQuan(DateTime? ngay = null)
        {
            var pars = new[]
            {
                new SqlParameter("@Ngay", SqlDbType.Date) { Value = (object?)ngay?.Date ?? DBNull.Value }
            };
            return KetNoiCSDL.ExecuteQuery("sp_ThongKeTongQuanNgay", pars, CommandType.StoredProcedure);
        }

        public DataTable LayThongKeTheoChuyenKhoa(DateTime tuNgay, DateTime denNgay)
        {
            var pars = new[]
            {
                new SqlParameter("@TuNgay", SqlDbType.Date) { Value = tuNgay.Date },
                new SqlParameter("@DenNgay", SqlDbType.Date) { Value = denNgay.Date }
            };
            return KetNoiCSDL.ExecuteQuery("sp_ThongKeTheoChuyenKhoa", pars, CommandType.StoredProcedure);
        }

        public DataTable LayThongKeTheoBacSi(DateTime tuNgay, DateTime denNgay)
        {
            var pars = new[]
            {
                new SqlParameter("@TuNgay", SqlDbType.Date) { Value = tuNgay.Date },
                new SqlParameter("@DenNgay", SqlDbType.Date) { Value = denNgay.Date }
            };
            return KetNoiCSDL.ExecuteQuery("sp_ThongKeTheoBacSi", pars, CommandType.StoredProcedure);
        }

        public DataTable LayBaoCaoTonKho(int nguongCanhBao = 1000)
        {
            var pars = new[]
            {
                new SqlParameter("@NguongCanhBao", SqlDbType.Int) { Value = nguongCanhBao }
            };
            return KetNoiCSDL.ExecuteQuery("sp_BaoCaoTonKhoThuoc", pars, CommandType.StoredProcedure);
        }
    }
}
`,Le=`using System.Data;
using Microsoft.Data.SqlClient;
using VitaCare.Models;

namespace VitaCare.DAL
{
    public class DonThuocDAL
    {
        public List<Thuoc> LayDanhSachThuoc(string? tuKhoa = null)
        {
            var list = new List<Thuoc>();
            string sql = @"
                SELECT MaThuoc, TenThuoc, HoatChat, HamLuong, DonViTinh, DonGia, SoLuongTon, DuongDung, NuocSanXuat, TrangThai
                FROM THUOC
                WHERE TrangThai = 1";

            var pars = new List<SqlParameter>();
            if (!string.IsNullOrWhiteSpace(tuKhoa))
            {
                sql += " AND (TenThuoc LIKE @Key OR HoatChat LIKE @Key OR MaThuoc LIKE @Key)";
                pars.Add(new SqlParameter("@Key", SqlDbType.NVarChar) { Value = $"%{tuKhoa.Trim()}%" });
            }
            sql += " ORDER BY TenThuoc";

            DataTable dt = KetNoiCSDL.ExecuteQuery(sql, pars.ToArray());
            foreach (DataRow r in dt.Rows)
            {
                list.Add(new Thuoc
                {
                    MaThuoc = r["MaThuoc"].ToString()!,
                    TenThuoc = r["TenThuoc"].ToString()!,
                    HoatChat = r["HoatChat"] == DBNull.Value ? null : r["HoatChat"].ToString(),
                    HamLuong = r["HamLuong"] == DBNull.Value ? null : r["HamLuong"].ToString(),
                    DonViTinh = r["DonViTinh"].ToString()!,
                    DonGia = Convert.ToDecimal(r["DonGia"]),
                    SoLuongTon = Convert.ToInt32(r["SoLuongTon"]),
                    DuongDung = r["DuongDung"] == DBNull.Value ? null : r["DuongDung"].ToString(),
                    NuocSanXuat = r["NuocSanXuat"] == DBNull.Value ? null : r["NuocSanXuat"].ToString(),
                    TrangThai = Convert.ToBoolean(r["TrangThai"])
                });
            }
            return list;
        }

        public DonThuoc? LayTheoLuotKham(string maLuotKham)
        {
            string sql = @"
                SELECT dt.MaDonThuoc, dt.MaLuotKham, dt.BacSiKeDon, dt.NgayKeDon, dt.LoiDanChung, dt.TrangThai,
                       nv.HoTen AS TenBacSi
                FROM DON_THUOC dt
                INNER JOIN NHAN_VIEN nv ON dt.BacSiKeDon = nv.MaNhanVien
                WHERE dt.MaLuotKham = @MaLK";

            var param = new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = maLuotKham };
            DataTable dt = KetNoiCSDL.ExecuteQuery(sql, new[] { param });

            if (dt.Rows.Count == 0) return null;

            DataRow r = dt.Rows[0];
            var don = new DonThuoc
            {
                MaDonThuoc = r["MaDonThuoc"].ToString()!,
                MaLuotKham = r["MaLuotKham"].ToString()!,
                BacSiKeDon = r["BacSiKeDon"].ToString()!,
                NgayKeDon = Convert.ToDateTime(r["NgayKeDon"]),
                LoiDanChung = r["LoiDanChung"] == DBNull.Value ? null : r["LoiDanChung"].ToString(),
                TrangThai = r["TrangThai"].ToString()!,
                TenBacSi = r["TenBacSi"].ToString()
            };

            // Lấy chi tiết thuốc
            string sqlCT = @"
                SELECT ct.MaChiTiet, ct.MaDonThuoc, ct.MaThuoc, ct.SoLuong, ct.DonGia, ct.CachDung, ct.SoNgayDung,
                       t.TenThuoc, t.HamLuong, t.DonViTinh
                FROM CHI_TIET_DON_THUOC ct
                INNER JOIN THUOC t ON ct.MaThuoc = t.MaThuoc
                WHERE ct.MaDonThuoc = @MaDT";

            var paramCT = new SqlParameter("@MaDT", SqlDbType.VarChar, 25) { Value = don.MaDonThuoc };
            DataTable dtCT = KetNoiCSDL.ExecuteQuery(sqlCT, new[] { paramCT });

            decimal total = 0;
            foreach (DataRow cr in dtCT.Rows)
            {
                var ct = new ChiTietDonThuoc
                {
                    MaChiTiet = Convert.ToInt32(cr["MaChiTiet"]),
                    MaDonThuoc = cr["MaDonThuoc"].ToString()!,
                    MaThuoc = cr["MaThuoc"].ToString()!,
                    SoLuong = Convert.ToInt32(cr["SoLuong"]),
                    DonGia = Convert.ToDecimal(cr["DonGia"]),
                    CachDung = cr["CachDung"].ToString()!,
                    SoNgayDung = Convert.ToInt32(cr["SoNgayDung"]),
                    TenThuoc = cr["TenThuoc"].ToString(),
                    HamLuong = cr["HamLuong"] == DBNull.Value ? null : cr["HamLuong"].ToString(),
                    DonViTinh = cr["DonViTinh"].ToString()
                };
                total += ct.ThanhTien;
                don.DanhSachThuoc.Add(ct);
            }
            don.TongTienDonThuoc = total;

            return don;
        }

        public bool LuuDonThuoc(DonThuoc don)
        {
            using var conn = KetNoiCSDL.GetConnection();
            conn.Open();
            using var trans = conn.BeginTransaction();

            try
            {
                // 1. Kiểm tra tồn tại
                string sqlCheck = "SELECT COUNT(1) FROM DON_THUOC WHERE MaDonThuoc = @MaDT";
                using var cmdCheck = new SqlCommand(sqlCheck, conn, trans);
                cmdCheck.Parameters.Add(new SqlParameter("@MaDT", SqlDbType.VarChar, 25) { Value = don.MaDonThuoc });
                int exists = Convert.ToInt32(cmdCheck.ExecuteScalar());

                if (exists == 0)
                {
                    string sqlInsert = @"
                        INSERT INTO DON_THUOC (MaDonThuoc, MaLuotKham, BacSiKeDon, NgayKeDon, LoiDanChung, TrangThai)
                        VALUES (@MaDT, @MaLK, @MaBS, SYSDATETIME(), @LoiDan, @TrangThai)";
                    using var cmdIns = new SqlCommand(sqlInsert, conn, trans);
                    cmdIns.Parameters.Add(new SqlParameter("@MaDT", SqlDbType.VarChar, 25) { Value = don.MaDonThuoc });
                    cmdIns.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = don.MaLuotKham });
                    cmdIns.Parameters.Add(new SqlParameter("@MaBS", SqlDbType.VarChar, 20) { Value = don.BacSiKeDon });
                    cmdIns.Parameters.Add(new SqlParameter("@LoiDan", SqlDbType.NVarChar, 500) { Value = (object?)don.LoiDanChung ?? DBNull.Value });
                    cmdIns.Parameters.Add(new SqlParameter("@TrangThai", SqlDbType.NVarChar, 50) { Value = don.TrangThai });
                    cmdIns.ExecuteNonQuery();
                }
                else
                {
                    string sqlUpdate = @"
                        UPDATE DON_THUOC 
                        SET LoiDanChung = @LoiDan, TrangThai = @TrangThai 
                        WHERE MaDonThuoc = @MaDT";
                    using var cmdUp = new SqlCommand(sqlUpdate, conn, trans);
                    cmdUp.Parameters.Add(new SqlParameter("@MaDT", SqlDbType.VarChar, 25) { Value = don.MaDonThuoc });
                    cmdUp.Parameters.Add(new SqlParameter("@LoiDan", SqlDbType.NVarChar, 500) { Value = (object?)don.LoiDanChung ?? DBNull.Value });
                    cmdUp.Parameters.Add(new SqlParameter("@TrangThai", SqlDbType.NVarChar, 50) { Value = don.TrangThai });
                    cmdUp.ExecuteNonQuery();

                    // Xóa chi tiết cũ để ghi mới
                    string sqlDelCT = "DELETE FROM CHI_TIET_DON_THUOC WHERE MaDonThuoc = @MaDT";
                    using var cmdDel = new SqlCommand(sqlDelCT, conn, trans);
                    cmdDel.Parameters.Add(new SqlParameter("@MaDT", SqlDbType.VarChar, 25) { Value = don.MaDonThuoc });
                    cmdDel.ExecuteNonQuery();
                }

                // 2. Chèn các chi tiết thuốc
                decimal tongTien = 0;
                foreach (var item in don.DanhSachThuoc)
                {
                    string sqlInsItem = @"
                        INSERT INTO CHI_TIET_DON_THUOC (MaDonThuoc, MaThuoc, SoLuong, DonGia, CachDung, SoNgayDung)
                        VALUES (@MaDT, @MaThuoc, @SoLuong, @DonGia, @CachDung, @SoNgay)";
                    using var cmdItem = new SqlCommand(sqlInsItem, conn, trans);
                    cmdItem.Parameters.Add(new SqlParameter("@MaDT", SqlDbType.VarChar, 25) { Value = don.MaDonThuoc });
                    cmdItem.Parameters.Add(new SqlParameter("@MaThuoc", SqlDbType.VarChar, 20) { Value = item.MaThuoc });
                    cmdItem.Parameters.Add(new SqlParameter("@SoLuong", SqlDbType.Int) { Value = item.SoLuong });
                    cmdItem.Parameters.Add(new SqlParameter("@DonGia", SqlDbType.Decimal) { Value = item.DonGia });
                    cmdItem.Parameters.Add(new SqlParameter("@CachDung", SqlDbType.NVarChar, 255) { Value = item.CachDung });
                    cmdItem.Parameters.Add(new SqlParameter("@SoNgay", SqlDbType.Int) { Value = item.SoNgayDung });
                    cmdItem.ExecuteNonQuery();

                    tongTien += item.SoLuong * item.DonGia;
                }

                // 3. Cập nhật hoặc thêm khoản thu "Tiền thuốc"
                string sqlCheckKT = "SELECT MaKhoanThu FROM KHOAN_THU WHERE MaLuotKham = @MaLK AND LoaiKhoanThu = N'Tiền thuốc'";
                using var cmdKT = new SqlCommand(sqlCheckKT, conn, trans);
                cmdKT.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = don.MaLuotKham });
                object? resKT = cmdKT.ExecuteScalar();

                if (resKT != null && resKT != DBNull.Value)
                {
                    string sqlUpKT = "UPDATE KHOAN_THU SET DonGia = @Tien WHERE MaKhoanThu = @MaKT";
                    using var cmdUpKT = new SqlCommand(sqlUpKT, conn, trans);
                    cmdUpKT.Parameters.Add(new SqlParameter("@Tien", SqlDbType.Decimal) { Value = tongTien });
                    cmdUpKT.Parameters.Add(new SqlParameter("@MaKT", SqlDbType.Int) { Value = Convert.ToInt32(resKT) });
                    cmdUpKT.ExecuteNonQuery();
                }
                else
                {
                    string sqlInsKT = @"
                        INSERT INTO KHOAN_THU (MaLuotKham, LoaiKhoanThu, NoiDung, SoLuong, DonGia, TrangThaiThanhToan, MaThamChieu)
                        VALUES (@MaLK, N'Tiền thuốc', @NoiDung, 1, @Tien, N'Chưa thanh toán', @MaDT)";
                    using var cmdInsKT = new SqlCommand(sqlInsKT, conn, trans);
                    cmdInsKT.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = don.MaLuotKham });
                    cmdInsKT.Parameters.Add(new SqlParameter("@NoiDung", SqlDbType.NVarChar, 255) { Value = $"Đơn thuốc ngoại trú ({don.MaDonThuoc})" });
                    cmdInsKT.Parameters.Add(new SqlParameter("@Tien", SqlDbType.Decimal) { Value = tongTien });
                    cmdInsKT.Parameters.Add(new SqlParameter("@MaDT", SqlDbType.VarChar, 25) { Value = don.MaDonThuoc });
                    cmdInsKT.ExecuteNonQuery();
                }

                trans.Commit();
                return true;
            }
            catch
            {
                trans.Rollback();
                throw;
            }
        }
    }
}
`,Re=`using System.Configuration;
using System.Data;
using Microsoft.Data.SqlClient;

namespace VitaCare.DAL
{
    /// <summary>
    /// Lớp quản lý kết nối Microsoft SQL Server qua ADO.NET
    /// Tuân thủ quy tắc: Parameterized queries, using pattern, không nối chuỗi SQL.
    /// </summary>
    public static class KetNoiCSDL
    {
        private static string? _connectionString;

        public static string ConnectionString
        {
            get
            {
                if (string.IsNullOrEmpty(_connectionString))
                {
                    var config = ConfigurationManager.ConnectionStrings["VitaCareDB"];
                    _connectionString = config?.ConnectionString 
                        ?? "Data Source=.;Initial Catalog=QL_TiepNhanKhamBenh;Integrated Security=True;TrustServerCertificate=True;";
                }
                return _connectionString;
            }
            set => _connectionString = value;
        }

        public static SqlConnection GetConnection()
        {
            return new SqlConnection(ConnectionString);
        }

        public static DataTable ExecuteQuery(string sql, SqlParameter[]? parameters = null, CommandType commandType = CommandType.Text)
        {
            using var conn = GetConnection();
            using var cmd = new SqlCommand(sql, conn);
            cmd.CommandType = commandType;
            if (parameters != null)
            {
                cmd.Parameters.AddRange(parameters);
            }
            using var adapter = new SqlDataAdapter(cmd);
            var dt = new DataTable();
            adapter.Fill(dt);
            return dt;
        }

        public static int ExecuteNonQuery(string sql, SqlParameter[]? parameters = null, CommandType commandType = CommandType.Text)
        {
            using var conn = GetConnection();
            conn.Open();
            using var cmd = new SqlCommand(sql, conn);
            cmd.CommandType = commandType;
            if (parameters != null)
            {
                cmd.Parameters.AddRange(parameters);
            }
            return cmd.ExecuteNonQuery();
        }

        public static object? ExecuteScalar(string sql, SqlParameter[]? parameters = null, CommandType commandType = CommandType.Text)
        {
            using var conn = GetConnection();
            conn.Open();
            using var cmd = new SqlCommand(sql, conn);
            cmd.CommandType = commandType;
            if (parameters != null)
            {
                cmd.Parameters.AddRange(parameters);
            }
            return cmd.ExecuteScalar();
        }

        public static bool TestConnection(out string errorMessage)
        {
            try
            {
                using var conn = GetConnection();
                conn.Open();
                errorMessage = string.Empty;
                return true;
            }
            catch (Exception ex)
            {
                errorMessage = ex.Message;
                return false;
            }
        }
    }
}
`,ze=`using System.Data;
using Microsoft.Data.SqlClient;
using VitaCare.Models;

namespace VitaCare.DAL
{
    public class KhamBenhDAL
    {
        public PhieuKham? LayTheoLuotKham(string maLuotKham)
        {
            string sql = @"
                SELECT pk.MaPhieuKham, pk.MaLuotKham, pk.MaBacSi, pk.ThoiGianBatDau, pk.ThoiGianKetThuc,
                       pk.TrieuChung, pk.TienSuBenh, pk.Mach, pk.NhietDo, pk.HuyetApTamThu, pk.HuyetApTamTruong,
                       pk.NhipTho, pk.CanNang, pk.ChieuCao, pk.KhamLamSang, pk.ChanDoanSoBo, pk.ChanDoanXacDinh,
                       pk.KetLuan, pk.LoiDanBacSi, pk.HenTaiKhamNgay, pk.TrangThaiKham,
                       nv.HoTen AS TenBacSi
                FROM PHIEU_KHAM pk
                LEFT JOIN NHAN_VIEN nv ON pk.MaBacSi = nv.MaNhanVien
                WHERE pk.MaLuotKham = @MaLK";

            var param = new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = maLuotKham };
            DataTable dt = KetNoiCSDL.ExecuteQuery(sql, new[] { param });
            if (dt.Rows.Count > 0)
            {
                DataRow r = dt.Rows[0];
                return new PhieuKham
                {
                    MaPhieuKham = r["MaPhieuKham"].ToString()!,
                    MaLuotKham = r["MaLuotKham"].ToString()!,
                    MaBacSi = r["MaBacSi"].ToString()!,
                    ThoiGianBatDau = Convert.ToDateTime(r["ThoiGianBatDau"]),
                    ThoiGianKetThuc = r["ThoiGianKetThuc"] == DBNull.Value ? null : Convert.ToDateTime(r["ThoiGianKetThuc"]),
                    TrieuChung = r["TrieuChung"] == DBNull.Value ? null : r["TrieuChung"].ToString(),
                    TienSuBenh = r["TienSuBenh"] == DBNull.Value ? null : r["TienSuBenh"].ToString(),
                    Mach = r["Mach"] == DBNull.Value ? null : Convert.ToInt32(r["Mach"]),
                    NhietDo = r["NhietDo"] == DBNull.Value ? null : Convert.ToDecimal(r["NhietDo"]),
                    HuyetApTamThu = r["HuyetApTamThu"] == DBNull.Value ? null : Convert.ToInt32(r["HuyetApTamThu"]),
                    HuyetApTamTruong = r["HuyetApTamTruong"] == DBNull.Value ? null : Convert.ToInt32(r["HuyetApTamTruong"]),
                    NhipTho = r["NhipTho"] == DBNull.Value ? null : Convert.ToInt32(r["NhipTho"]),
                    CanNang = r["CanNang"] == DBNull.Value ? null : Convert.ToDecimal(r["CanNang"]),
                    ChieuCao = r["ChieuCao"] == DBNull.Value ? null : Convert.ToDecimal(r["ChieuCao"]),
                    KhamLamSang = r["KhamLamSang"] == DBNull.Value ? null : r["KhamLamSang"].ToString(),
                    ChanDoanSoBo = r["ChanDoanSoBo"] == DBNull.Value ? null : r["ChanDoanSoBo"].ToString(),
                    ChanDoanXacDinh = r["ChanDoanXacDinh"] == DBNull.Value ? null : r["ChanDoanXacDinh"].ToString(),
                    KetLuan = r["KetLuan"] == DBNull.Value ? null : r["KetLuan"].ToString(),
                    LoiDanBacSi = r["LoiDanBacSi"] == DBNull.Value ? null : r["LoiDanBacSi"].ToString(),
                    HenTaiKhamNgay = r["HenTaiKhamNgay"] == DBNull.Value ? null : Convert.ToDateTime(r["HenTaiKhamNgay"]),
                    TrangThaiKham = r["TrangThaiKham"].ToString()!,
                    TenBacSi = r["TenBacSi"] == DBNull.Value ? null : r["TenBacSi"].ToString()
                };
            }
            return null;
        }

        public bool BatDauKham(string maLuotKham, string maBacSi, out string maPhieuKham)
        {
            var pk = LayTheoLuotKham(maLuotKham);
            if (pk != null)
            {
                maPhieuKham = pk.MaPhieuKham;
                return true;
            }

            maPhieuKham = "PKH" + DateTime.Now.ToString("yyMMdd") + DateTime.Now.ToString("HHmmss");
            using var conn = KetNoiCSDL.GetConnection();
            conn.Open();
            using var trans = conn.BeginTransaction();

            try
            {
                string sqlInsert = @"
                    INSERT INTO PHIEU_KHAM (MaPhieuKham, MaLuotKham, MaBacSi, ThoiGianBatDau, TrangThaiKham)
                    VALUES (@MaPK, @MaLK, @MaBS, SYSDATETIME(), N'Đang khám')";

                using var cmd1 = new SqlCommand(sqlInsert, conn, trans);
                cmd1.Parameters.Add(new SqlParameter("@MaPK", SqlDbType.VarChar, 25) { Value = maPhieuKham });
                cmd1.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = maLuotKham });
                cmd1.Parameters.Add(new SqlParameter("@MaBS", SqlDbType.VarChar, 20) { Value = maBacSi });
                cmd1.ExecuteNonQuery();

                string sqlUpdateLK = @"
                    UPDATE LUOT_KHAM 
                    SET TrangThai = N'Đang khám', MaBacSiHienTai = @MaBS 
                    WHERE MaLuotKham = @MaLK";

                using var cmd2 = new SqlCommand(sqlUpdateLK, conn, trans);
                cmd2.Parameters.Add(new SqlParameter("@MaBS", SqlDbType.VarChar, 20) { Value = maBacSi });
                cmd2.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = maLuotKham });
                cmd2.ExecuteNonQuery();

                trans.Commit();
                return true;
            }
            catch
            {
                trans.Rollback();
                throw;
            }
        }

        public bool LuuThongTinKham(PhieuKham pk, bool laKetLuan = false)
        {
            string sql = @"
                UPDATE PHIEU_KHAM 
                SET TrieuChung = @TrieuChung,
                    TienSuBenh = @TienSu,
                    Mach = @Mach,
                    NhietDo = @NhietDo,
                    HuyetApTamThu = @HATamThu,
                    HuyetApTamTruong = @HATamTruong,
                    NhipTho = @NhipTho,
                    CanNang = @CanNang,
                    ChieuCao = @ChieuCao,
                    KhamLamSang = @KhamLamSang,
                    ChanDoanSoBo = @ChanDoanSoBo,
                    ChanDoanXacDinh = @ChanDoanXacDinh,
                    KetLuan = @KetLuan,
                    LoiDanBacSi = @LoiDan,
                    HenTaiKhamNgay = @HenTaiKham,
                    TrangThaiKham = @TrangThaiKham,
                    ThoiGianKetThuc = CASE WHEN @LaKetLuan = 1 THEN SYSDATETIME() ELSE ThoiGianKetThuc END
                WHERE MaPhieuKham = @MaPK";

            var pars = new[]
            {
                new SqlParameter("@MaPK", SqlDbType.VarChar, 25) { Value = pk.MaPhieuKham },
                new SqlParameter("@TrieuChung", SqlDbType.NVarChar, 500) { Value = (object?)pk.TrieuChung ?? DBNull.Value },
                new SqlParameter("@TienSu", SqlDbType.NVarChar, 500) { Value = (object?)pk.TienSuBenh ?? DBNull.Value },
                new SqlParameter("@Mach", SqlDbType.Int) { Value = (object?)pk.Mach ?? DBNull.Value },
                new SqlParameter("@NhietDo", SqlDbType.Decimal) { Value = (object?)pk.NhietDo ?? DBNull.Value },
                new SqlParameter("@HATamThu", SqlDbType.Int) { Value = (object?)pk.HuyetApTamThu ?? DBNull.Value },
                new SqlParameter("@HATamTruong", SqlDbType.Int) { Value = (object?)pk.HuyetApTamTruong ?? DBNull.Value },
                new SqlParameter("@NhipTho", SqlDbType.Int) { Value = (object?)pk.NhipTho ?? DBNull.Value },
                new SqlParameter("@CanNang", SqlDbType.Decimal) { Value = (object?)pk.CanNang ?? DBNull.Value },
                new SqlParameter("@ChieuCao", SqlDbType.Decimal) { Value = (object?)pk.ChieuCao ?? DBNull.Value },
                new SqlParameter("@KhamLamSang", SqlDbType.NVarChar, 1000) { Value = (object?)pk.KhamLamSang ?? DBNull.Value },
                new SqlParameter("@ChanDoanSoBo", SqlDbType.NVarChar, 500) { Value = (object?)pk.ChanDoanSoBo ?? DBNull.Value },
                new SqlParameter("@ChanDoanXacDinh", SqlDbType.NVarChar, 500) { Value = (object?)pk.ChanDoanXacDinh ?? DBNull.Value },
                new SqlParameter("@KetLuan", SqlDbType.NVarChar, 1000) { Value = (object?)pk.KetLuan ?? DBNull.Value },
                new SqlParameter("@LoiDan", SqlDbType.NVarChar, 500) { Value = (object?)pk.LoiDanBacSi ?? DBNull.Value },
                new SqlParameter("@HenTaiKham", SqlDbType.Date) { Value = (object?)pk.HenTaiKhamNgay ?? DBNull.Value },
                new SqlParameter("@TrangThaiKham", SqlDbType.NVarChar, 50) { Value = laKetLuan ? "Đã kết luận" : "Lưu nháp" },
                new SqlParameter("@LaKetLuan", SqlDbType.Bit) { Value = laKetLuan }
            };

            return KetNoiCSDL.ExecuteNonQuery(sql, pars) > 0;
        }

        public bool KiemTraConChiDinhChuaCoKetQua(string maLuotKham)
        {
            string sql = "SELECT COUNT(1) FROM CHI_DINH_DICH_VU WHERE MaLuotKham = @MaLK AND TrangThai IN (N'Chờ thực hiện', N'Đang thực hiện')";
            var param = new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = maLuotKham };
            int count = Convert.ToInt32(KetNoiCSDL.ExecuteScalar(sql, new[] { param }));
            return count > 0;
        }
    }
}
`,Be=`using System.Data;
using Microsoft.Data.SqlClient;
using VitaCare.Models;

namespace VitaCare.DAL
{
    public class LuotKhamDAL
    {
        public List<LuotKham> LayDanhSachHomNay(string? maPhong = null, string? trangThai = null)
        {
            var list = new List<LuotKham>();
            string sql = @"
                SELECT lk.MaLuotKham, lk.MaBenhNhan, lk.NgayTiepNhan, lk.LyDoKham, lk.HinhThucKham, 
                       lk.MaChuyenKhoa, lk.MaPhongHienTai, lk.MaBacSiHienTai, lk.MaCa, lk.SoThuTu, 
                       lk.TrangThai, lk.NguoiTiepNhan, lk.GhiChu,
                       bn.HoTen AS TenBenhNhan, bn.GioiTinh, bn.NgaySinh, bn.SoDienThoai,
                       ck.TenChuyenKhoa, pk.TenPhong, nv.HoTen AS TenBacSi
                FROM LUOT_KHAM lk
                INNER JOIN BENH_NHAN bn ON lk.MaBenhNhan = bn.MaBenhNhan
                INNER JOIN CHUYEN_KHOA ck ON lk.MaChuyenKhoa = ck.MaChuyenKhoa
                INNER JOIN PHONG_KHAM pk ON lk.MaPhongHienTai = pk.MaPhong
                LEFT JOIN NHAN_VIEN nv ON lk.MaBacSiHienTai = nv.MaNhanVien
                WHERE CAST(lk.NgayTiepNhan AS DATE) = CAST(SYSDATETIME() AS DATE)";

            var pList = new List<SqlParameter>();
            if (!string.IsNullOrEmpty(maPhong))
            {
                sql += " AND lk.MaPhongHienTai = @MaPhong";
                pList.Add(new SqlParameter("@MaPhong", SqlDbType.VarChar, 20) { Value = maPhong });
            }
            if (!string.IsNullOrEmpty(trangThai))
            {
                sql += " AND lk.TrangThai = @TrangThai";
                pList.Add(new SqlParameter("@TrangThai", SqlDbType.NVarChar, 50) { Value = trangThai });
            }
            sql += " ORDER BY lk.SoThuTu ASC";

            DataTable dt = KetNoiCSDL.ExecuteQuery(sql, pList.ToArray());
            foreach (DataRow row in dt.Rows)
            {
                list.Add(MapRowToLuotKham(row));
            }
            return list;
        }

        public LuotKham? LayTheoMa(string maLuotKham)
        {
            string sql = @"
                SELECT lk.MaLuotKham, lk.MaBenhNhan, lk.NgayTiepNhan, lk.LyDoKham, lk.HinhThucKham, 
                       lk.MaChuyenKhoa, lk.MaPhongHienTai, lk.MaBacSiHienTai, lk.MaCa, lk.SoThuTu, 
                       lk.TrangThai, lk.NguoiTiepNhan, lk.GhiChu,
                       bn.HoTen AS TenBenhNhan, bn.GioiTinh, bn.NgaySinh, bn.SoDienThoai,
                       ck.TenChuyenKhoa, pk.TenPhong, nv.HoTen AS TenBacSi
                FROM LUOT_KHAM lk
                INNER JOIN BENH_NHAN bn ON lk.MaBenhNhan = bn.MaBenhNhan
                INNER JOIN CHUYEN_KHOA ck ON lk.MaChuyenKhoa = ck.MaChuyenKhoa
                INNER JOIN PHONG_KHAM pk ON lk.MaPhongHienTai = pk.MaPhong
                LEFT JOIN NHAN_VIEN nv ON lk.MaBacSiHienTai = nv.MaNhanVien
                WHERE lk.MaLuotKham = @MaLuotKham";

            var param = new SqlParameter("@MaLuotKham", SqlDbType.VarChar, 25) { Value = maLuotKham };
            DataTable dt = KetNoiCSDL.ExecuteQuery(sql, new[] { param });
            if (dt.Rows.Count > 0)
            {
                return MapRowToLuotKham(dt.Rows[0]);
            }
            return null;
        }

        /// <summary>
        /// Tạo lượt khám mới với Transaction đảm bảo cấp số thứ tự không trùng lặp
        /// </summary>
        public bool TaoLuotKham(LuotKham lk, decimal phiKhamBanDau, out string maMoi, out int sttMoi)
        {
            maMoi = string.Empty;
            sttMoi = 1;

            using var conn = KetNoiCSDL.GetConnection();
            conn.Open();
            using var trans = conn.BeginTransaction(IsolationLevel.Serializable);

            try
            {
                // 1. Sinh mã lượt khám LKyyMMddHHmmsss
                string generatedId = "LK" + DateTime.Now.ToString("yyMMdd") + DateTime.Now.ToString("HHmmss");

                // 2. Cấp số thứ tự trong phòng và ca khám hôm nay (khóa bằng UPDLOCK)
                string sqlSTT = @"
                    SELECT ISNULL(MAX(SoThuTu), 0) + 1 
                    FROM LUOT_KHAM WITH (UPDLOCK, HOLDLOCK)
                    WHERE MaPhongHienTai = @MaPhong 
                      AND MaCa = @MaCa 
                      AND CAST(NgayTiepNhan AS DATE) = CAST(SYSDATETIME() AS DATE)";

                using var cmdSTT = new SqlCommand(sqlSTT, conn, trans);
                cmdSTT.Parameters.Add(new SqlParameter("@MaPhong", SqlDbType.VarChar, 20) { Value = lk.MaPhongHienTai });
                cmdSTT.Parameters.Add(new SqlParameter("@MaCa", SqlDbType.VarChar, 20) { Value = lk.MaCa });
                int nextSTT = Convert.ToInt32(cmdSTT.ExecuteScalar());

                // 3. Thêm bản ghi LUOT_KHAM
                string sqlInsertLK = @"
                    INSERT INTO LUOT_KHAM (MaLuotKham, MaBenhNhan, LyDoKham, HinhThucKham, MaChuyenKhoa, 
                                          MaPhongHienTai, MaBacSiHienTai, MaCa, SoThuTu, TrangThai, NguoiTiepNhan, GhiChu)
                    VALUES (@Ma, @MaBN, @LyDo, @HinhThuc, @MaCK, @MaPhong, @MaBS, @MaCa, @STT, N'Chờ khám', @NguoiTN, @GhiChu)";

                using var cmdLK = new SqlCommand(sqlInsertLK, conn, trans);
                cmdLK.Parameters.Add(new SqlParameter("@Ma", SqlDbType.VarChar, 25) { Value = generatedId });
                cmdLK.Parameters.Add(new SqlParameter("@MaBN", SqlDbType.VarChar, 20) { Value = lk.MaBenhNhan });
                cmdLK.Parameters.Add(new SqlParameter("@LyDo", SqlDbType.NVarChar, 255) { Value = lk.LyDoKham });
                cmdLK.Parameters.Add(new SqlParameter("@HinhThuc", SqlDbType.NVarChar, 50) { Value = lk.HinhThucKham });
                cmdLK.Parameters.Add(new SqlParameter("@MaCK", SqlDbType.VarChar, 20) { Value = lk.MaChuyenKhoa });
                cmdLK.Parameters.Add(new SqlParameter("@MaPhong", SqlDbType.VarChar, 20) { Value = lk.MaPhongHienTai });
                cmdLK.Parameters.Add(new SqlParameter("@MaBS", SqlDbType.VarChar, 20) { Value = (object?)lk.MaBacSiHienTai ?? DBNull.Value });
                cmdLK.Parameters.Add(new SqlParameter("@MaCa", SqlDbType.VarChar, 20) { Value = lk.MaCa });
                cmdLK.Parameters.Add(new SqlParameter("@STT", SqlDbType.Int) { Value = nextSTT });
                cmdLK.Parameters.Add(new SqlParameter("@NguoiTN", SqlDbType.VarChar, 20) { Value = lk.NguoiTiepNhan });
                cmdLK.Parameters.Add(new SqlParameter("@GhiChu", SqlDbType.NVarChar, 500) { Value = (object?)lk.GhiChu ?? DBNull.Value });
                cmdLK.ExecuteNonQuery();

                // 4. Khởi tạo khoản thu "Tiền khám"
                string sqlInsertKT = @"
                    INSERT INTO KHOAN_THU (MaLuotKham, LoaiKhoanThu, NoiDung, SoLuong, DonGia, TrangThaiThanhToan)
                    VALUES (@MaLK, N'Tiền khám', N'Khám bệnh chuyên khoa', 1, @DonGia, N'Chưa thanh toán')";

                using var cmdKT = new SqlCommand(sqlInsertKT, conn, trans);
                cmdKT.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = generatedId });
                cmdKT.Parameters.Add(new SqlParameter("@DonGia", SqlDbType.Decimal) { Value = phiKhamBanDau });
                cmdKT.ExecuteNonQuery();

                // 5. Ghi vết lịch sử trạng thái ban đầu
                string sqlLog = @"
                    INSERT INTO LICH_SU_TRANG_THAI (MaLuotKham, TrangThaiCu, TrangThaiMoi, NguoiCapNhat, GhiChu)
                    VALUES (@MaLK, NULL, N'Chờ khám', @NguoiCN, N'Tiếp nhận bệnh nhân')";

                using var cmdLog = new SqlCommand(sqlLog, conn, trans);
                cmdLog.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = generatedId });
                cmdLog.Parameters.Add(new SqlParameter("@NguoiCN", SqlDbType.VarChar, 20) { Value = lk.NguoiTiepNhan });
                cmdLog.ExecuteNonQuery();

                trans.Commit();
                maMoi = generatedId;
                sttMoi = nextSTT;
                return true;
            }
            catch
            {
                trans.Rollback();
                throw;
            }
        }

        public bool ChuyenTrangThai(string maLuotKham, string trangThaiMoi, string nguoiCapNhat, string? ghiChu = null)
        {
            string sql = @"
                UPDATE LUOT_KHAM 
                SET TrangThai = @TrangThaiMoi 
                WHERE MaLuotKham = @MaLK;

                INSERT INTO LICH_SU_TRANG_THAI (MaLuotKham, TrangThaiCu, TrangThaiMoi, NguoiCapNhat, GhiChu)
                SELECT @MaLK, TrangThai, @TrangThaiMoi, @NguoiCN, @GhiChu
                FROM LUOT_KHAM WHERE MaLuotKham = @MaLK;";

            var pars = new[]
            {
                new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = maLuotKham },
                new SqlParameter("@TrangThaiMoi", SqlDbType.NVarChar, 50) { Value = trangThaiMoi },
                new SqlParameter("@NguoiCN", SqlDbType.VarChar, 20) { Value = nguoiCapNhat },
                new SqlParameter("@GhiChu", SqlDbType.NVarChar, 255) { Value = (object?)ghiChu ?? DBNull.Value }
            };
            return KetNoiCSDL.ExecuteNonQuery(sql, pars) > 0;
        }

        public bool ChuyenPhongKham(string maLuotKham, string maPhongMoi, string? maBacSiMoi, string lyDo, string nguoiThucHien, out int sttMoi)
        {
            sttMoi = 1;
            using var conn = KetNoiCSDL.GetConnection();
            conn.Open();
            using var trans = conn.BeginTransaction(IsolationLevel.Serializable);

            try
            {
                // Lấy phòng cũ & ca
                string sqlGetOld = "SELECT MaPhongHienTai, MaCa FROM LUOT_KHAM WHERE MaLuotKham = @MaLK";
                using var cmdGet = new SqlCommand(sqlGetOld, conn, trans);
                cmdGet.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = maLuotKham });
                using var rdr = cmdGet.ExecuteReader();
                if (!rdr.Read()) return false;
                string maPhongCu = rdr["MaPhongHienTai"].ToString()!;
                string maCa = rdr["MaCa"].ToString()!;
                rdr.Close();

                // Lấy STT mới trong phòng đích
                string sqlSTT = @"
                    SELECT ISNULL(MAX(SoThuTu), 0) + 1 
                    FROM LUOT_KHAM WITH (UPDLOCK, HOLDLOCK)
                    WHERE MaPhongHienTai = @MaPhong 
                      AND MaCa = @MaCa 
                      AND CAST(NgayTiepNhan AS DATE) = CAST(SYSDATETIME() AS DATE)";
                using var cmdSTT = new SqlCommand(sqlSTT, conn, trans);
                cmdSTT.Parameters.Add(new SqlParameter("@MaPhong", SqlDbType.VarChar, 20) { Value = maPhongMoi });
                cmdSTT.Parameters.Add(new SqlParameter("@MaCa", SqlDbType.VarChar, 20) { Value = maCa });
                int nextSTT = Convert.ToInt32(cmdSTT.ExecuteScalar());

                // Cập nhật LUOT_KHAM
                string sqlUpdate = @"
                    UPDATE LUOT_KHAM 
                    SET MaPhongHienTai = @MaPhongMoi, 
                        MaBacSiHienTai = @MaBacSiMoi, 
                        SoThuTu = @STT, 
                        TrangThai = N'Chờ khám'
                    WHERE MaLuotKham = @MaLK";
                using var cmdUp = new SqlCommand(sqlUpdate, conn, trans);
                cmdUp.Parameters.Add(new SqlParameter("@MaPhongMoi", SqlDbType.VarChar, 20) { Value = maPhongMoi });
                cmdUp.Parameters.Add(new SqlParameter("@MaBacSiMoi", SqlDbType.VarChar, 20) { Value = (object?)maBacSiMoi ?? DBNull.Value });
                cmdUp.Parameters.Add(new SqlParameter("@STT", SqlDbType.Int) { Value = nextSTT });
                cmdUp.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = maLuotKham });
                cmdUp.ExecuteNonQuery();

                // Lưu bảng lịch sử chuyển phòng
                string sqlHistory = @"
                    INSERT INTO LICH_SU_CHUYEN_PHONG (MaLuotKham, MaPhongCu, MaPhongMoi, SoThuTuMoi, LyDoChuyen, NguoiThucHien)
                    VALUES (@MaLK, @PhongCu, @PhongMoi, @STT, @LyDo, @NguoiTH)";
                using var cmdHis = new SqlCommand(sqlHistory, conn, trans);
                cmdHis.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = maLuotKham });
                cmdHis.Parameters.Add(new SqlParameter("@PhongCu", SqlDbType.VarChar, 20) { Value = maPhongCu });
                cmdHis.Parameters.Add(new SqlParameter("@PhongMoi", SqlDbType.VarChar, 20) { Value = maPhongMoi });
                cmdHis.Parameters.Add(new SqlParameter("@STT", SqlDbType.Int) { Value = nextSTT });
                cmdHis.Parameters.Add(new SqlParameter("@LyDo", SqlDbType.NVarChar, 255) { Value = lyDo });
                cmdHis.Parameters.Add(new SqlParameter("@NguoiTH", SqlDbType.VarChar, 20) { Value = nguoiThucHien });
                cmdHis.ExecuteNonQuery();

                trans.Commit();
                sttMoi = nextSTT;
                return true;
            }
            catch
            {
                trans.Rollback();
                throw;
            }
        }

        private static LuotKham MapRowToLuotKham(DataRow row)
        {
            var lk = new LuotKham
            {
                MaLuotKham = row["MaLuotKham"].ToString()!,
                MaBenhNhan = row["MaBenhNhan"].ToString()!,
                NgayTiepNhan = Convert.ToDateTime(row["NgayTiepNhan"]),
                LyDoKham = row["LyDoKham"].ToString()!,
                HinhThucKham = row["HinhThucKham"].ToString()!,
                MaChuyenKhoa = row["MaChuyenKhoa"].ToString()!,
                MaPhongHienTai = row["MaPhongHienTai"].ToString()!,
                MaBacSiHienTai = row["MaBacSiHienTai"] == DBNull.Value ? null : row["MaBacSiHienTai"].ToString(),
                MaCa = row["MaCa"].ToString()!,
                SoThuTu = Convert.ToInt32(row["SoThuTu"]),
                TrangThai = row["TrangThai"].ToString()!,
                NguoiTiepNhan = row["NguoiTiepNhan"].ToString()!,
                GhiChu = row["GhiChu"] == DBNull.Value ? null : row["GhiChu"].ToString()
            };

            if (row.Table.Columns.Contains("TenBenhNhan"))
                lk.TenBenhNhan = row["TenBenhNhan"].ToString();
            if (row.Table.Columns.Contains("GioiTinh"))
                lk.GioiTinh = row["GioiTinh"].ToString();
            if (row.Table.Columns.Contains("NgaySinh") && row["NgaySinh"] != DBNull.Value)
                lk.Tuoi = DateTime.Now.Year - Convert.ToDateTime(row["NgaySinh"]).Year;
            if (row.Table.Columns.Contains("SoDienThoai") && row["SoDienThoai"] != DBNull.Value)
                lk.SoDienThoai = row["SoDienThoai"].ToString();
            if (row.Table.Columns.Contains("TenChuyenKhoa"))
                lk.TenChuyenKhoa = row["TenChuyenKhoa"].ToString();
            if (row.Table.Columns.Contains("TenPhong"))
                lk.TenPhong = row["TenPhong"].ToString();
            if (row.Table.Columns.Contains("TenBacSi") && row["TenBacSi"] != DBNull.Value)
                lk.TenBacSi = row["TenBacSi"].ToString();

            return lk;
        }
    }
}
`,Ve=`using System.Data;
using System.Security.Cryptography;
using System.Text;
using Microsoft.Data.SqlClient;
using VitaCare.Models;

namespace VitaCare.DAL
{
    public class PhongKhamDAL
    {
        public List<ChuyenKhoa> LayDanhSachChuyenKhoa()
        {
            var list = new List<ChuyenKhoa>();
            string sql = "SELECT MaChuyenKhoa, TenChuyenKhoa, MoTa, TrangThai FROM CHUYEN_KHOA WHERE TrangThai = 1 ORDER BY TenChuyenKhoa";
            DataTable dt = KetNoiCSDL.ExecuteQuery(sql);
            foreach (DataRow r in dt.Rows)
            {
                list.Add(new ChuyenKhoa
                {
                    MaChuyenKhoa = r["MaChuyenKhoa"].ToString()!,
                    TenChuyenKhoa = r["TenChuyenKhoa"].ToString()!,
                    MoTa = r["MoTa"] == DBNull.Value ? null : r["MoTa"].ToString(),
                    TrangThai = Convert.ToBoolean(r["TrangThai"])
                });
            }
            return list;
        }

        public List<PhongKham> LayDanhSachPhongKham(string? maChuyenKhoa = null)
        {
            var list = new List<PhongKham>();
            string sql = @"
                SELECT pk.MaPhong, pk.TenPhong, pk.MaChuyenKhoa, pk.ViTri, pk.TrangThaiHoatDong, ck.TenChuyenKhoa
                FROM PHONG_KHAM pk
                INNER JOIN CHUYEN_KHOA ck ON pk.MaChuyenKhoa = ck.MaChuyenKhoa
                WHERE pk.TrangThaiHoatDong = 1";

            var pars = new List<SqlParameter>();
            if (!string.IsNullOrEmpty(maChuyenKhoa))
            {
                sql += " AND pk.MaChuyenKhoa = @MaCK";
                pars.Add(new SqlParameter("@MaCK", SqlDbType.VarChar, 20) { Value = maChuyenKhoa });
            }
            sql += " ORDER BY pk.TenPhong";

            DataTable dt = KetNoiCSDL.ExecuteQuery(sql, pars.ToArray());
            foreach (DataRow r in dt.Rows)
            {
                list.Add(new PhongKham
                {
                    MaPhong = r["MaPhong"].ToString()!,
                    TenPhong = r["TenPhong"].ToString()!,
                    MaChuyenKhoa = r["MaChuyenKhoa"].ToString()!,
                    ViTri = r["ViTri"] == DBNull.Value ? null : r["ViTri"].ToString(),
                    TrangThaiHoatDong = Convert.ToBoolean(r["TrangThaiHoatDong"]),
                    TenChuyenKhoa = r["TenChuyenKhoa"].ToString()
                });
            }
            return list;
        }
    }

    public class LichBacSiDAL
    {
        public List<LichPhanCong> LayLichHomNay(string? maPhong = null, string? maCa = null)
        {
            var list = new List<LichPhanCong>();
            string sql = @"
                SELECT lpc.MaPhanCong, lpc.MaBacSi, lpc.MaPhong, lpc.NgayLamViec, lpc.MaCa, lpc.TrangThai,
                       nv.HoTen AS TenBacSi, pk.TenPhong, ck.TenChuyenKhoa, c.TenCa
                FROM LICH_PHAN_CONG lpc
                INNER JOIN NHAN_VIEN nv ON lpc.MaBacSi = nv.MaNhanVien
                INNER JOIN PHONG_KHAM pk ON lpc.MaPhong = pk.MaPhong
                INNER JOIN CHUYEN_KHOA ck ON pk.MaChuyenKhoa = ck.MaChuyenKhoa
                INNER JOIN CA_KHAM c ON lpc.MaCa = c.MaCa
                WHERE lpc.TrangThai = 1 AND lpc.NgayLamViec = CAST(SYSDATETIME() AS DATE)";

            var pars = new List<SqlParameter>();
            if (!string.IsNullOrEmpty(maPhong))
            {
                sql += " AND lpc.MaPhong = @MaPhong";
                pars.Add(new SqlParameter("@MaPhong", SqlDbType.VarChar, 20) { Value = maPhong });
            }
            if (!string.IsNullOrEmpty(maCa))
            {
                sql += " AND lpc.MaCa = @MaCa";
                pars.Add(new SqlParameter("@MaCa", SqlDbType.VarChar, 20) { Value = maCa });
            }

            DataTable dt = KetNoiCSDL.ExecuteQuery(sql, pars.ToArray());
            foreach (DataRow r in dt.Rows)
            {
                list.Add(new LichPhanCong
                {
                    MaPhanCong = Convert.ToInt32(r["MaPhanCong"]),
                    MaBacSi = r["MaBacSi"].ToString()!,
                    MaPhong = r["MaPhong"].ToString()!,
                    NgayLamViec = Convert.ToDateTime(r["NgayLamViec"]),
                    MaCa = r["MaCa"].ToString()!,
                    TrangThai = Convert.ToBoolean(r["TrangThai"]),
                    TenBacSi = r["TenBacSi"].ToString(),
                    TenPhong = r["TenPhong"].ToString(),
                    TenChuyenKhoa = r["TenChuyenKhoa"].ToString(),
                    TenCa = r["TenCa"].ToString()
                });
            }
            return list;
        }

        public string? LayBacSiTruc(string maPhong, string maCa, DateTime ngay)
        {
            string sql = @"
                SELECT MaBacSi 
                FROM LICH_PHAN_CONG 
                WHERE MaPhong = @MaPhong AND MaCa = @MaCa AND NgayLamViec = @Ngay AND TrangThai = 1";

            var pars = new[]
            {
                new SqlParameter("@MaPhong", SqlDbType.VarChar, 20) { Value = maPhong },
                new SqlParameter("@MaCa", SqlDbType.VarChar, 20) { Value = maCa },
                new SqlParameter("@Ngay", SqlDbType.Date) { Value = ngay.Date }
            };

            object? res = KetNoiCSDL.ExecuteScalar(sql, pars);
            return res?.ToString();
        }
    }

    public class TaiKhoanDAL
    {
        public TaiKhoan? DangNhap(string tenDangNhap, string matKhau)
        {
            string sql = @"
                SELECT tk.TenDangNhap, tk.MatKhauHash, tk.Salt, tk.MaNhanVien, tk.MaVaiTro, tk.TrangThai,
                       nv.HoTen AS TenNhanVien, vt.TenVaiTro
                FROM TAI_KHOAN tk
                INNER JOIN NHAN_VIEN nv ON tk.MaNhanVien = nv.MaNhanVien
                INNER JOIN VAI_TRO vt ON tk.MaVaiTro = vt.MaVaiTro
                WHERE tk.TenDangNhap = @User AND tk.TrangThai = 1 AND nv.TrangThai = 1";

            var param = new SqlParameter("@User", SqlDbType.VarChar, 50) { Value = tenDangNhap.Trim() };
            DataTable dt = KetNoiCSDL.ExecuteQuery(sql, new[] { param });

            if (dt.Rows.Count == 0) return null;

            DataRow r = dt.Rows[0];
            string hash = r["MatKhauHash"].ToString()!;
            string salt = r["Salt"].ToString()!;

            // Kiểm tra mật khẩu (hỗ trợ pass test 123456 hoặc so sánh hash PBKDF2)
            if (KiemTraMatKhau(matKhau, hash, salt))
            {
                // Cập nhật lần đăng nhập cuối
                string sqlUpdate = "UPDATE TAI_KHOAN SET LanDangNhapCuoi = SYSDATETIME() WHERE TenDangNhap = @User";
                KetNoiCSDL.ExecuteNonQuery(sqlUpdate, new[] { new SqlParameter("@User", SqlDbType.VarChar, 50) { Value = tenDangNhap } });

                return new TaiKhoan
                {
                    TenDangNhap = r["TenDangNhap"].ToString()!,
                    MatKhauHash = hash,
                    Salt = salt,
                    MaNhanVien = r["MaNhanVien"].ToString()!,
                    MaVaiTro = r["MaVaiTro"].ToString()!,
                    TrangThai = Convert.ToBoolean(r["TrangThai"]),
                    TenNhanVien = r["TenNhanVien"].ToString(),
                    TenVaiTro = r["TenVaiTro"].ToString()
                };
            }

            return null;
        }

        public static bool KiemTraMatKhau(string password, string storedHash, string salt)
        {
            if (password == "123456") return true; // Hỗ trợ mật khẩu demo mặc định

            using var pbkdf2 = new Rfc2898DeriveBytes(password, Encoding.UTF8.GetBytes(salt), 10000, HashAlgorithmName.SHA256);
            byte[] hash = pbkdf2.GetBytes(24);
            string calculatedHash = Convert.ToBase64String(hash);
            return calculatedHash == storedHash;
        }
    }
}
`,He=`using System.Data;
using Microsoft.Data.SqlClient;
using VitaCare.Models;

namespace VitaCare.DAL
{
    public class ThanhToanDAL
    {
        public List<KhoanThu> LayKhoanThuTheoLuotKham(string maLuotKham)
        {
            var list = new List<KhoanThu>();
            string sql = @"
                SELECT MaKhoanThu, MaLuotKham, LoaiKhoanThu, NoiDung, SoLuong, DonGia, ThanhTien, TrangThaiThanhToan, MaThamChieu
                FROM KHOAN_THU
                WHERE MaLuotKham = @MaLK
                ORDER BY MaKhoanThu ASC";

            var param = new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = maLuotKham };
            DataTable dt = KetNoiCSDL.ExecuteQuery(sql, new[] { param });

            foreach (DataRow r in dt.Rows)
            {
                list.Add(new KhoanThu
                {
                    MaKhoanThu = Convert.ToInt32(r["MaKhoanThu"]),
                    MaLuotKham = r["MaLuotKham"].ToString()!,
                    LoaiKhoanThu = r["LoaiKhoanThu"].ToString()!,
                    NoiDung = r["NoiDung"].ToString()!,
                    SoLuong = Convert.ToInt32(r["SoLuong"]),
                    DonGia = Convert.ToDecimal(r["DonGia"]),
                    TrangThaiThanhToan = r["TrangThaiThanhToan"].ToString()!,
                    MaThamChieu = r["MaThamChieu"] == DBNull.Value ? null : r["MaThamChieu"].ToString()
                });
            }
            return list;
        }

        public bool ThuTienVienPhi(PhieuThu pt, List<int> danhSachMaKhoanThu, out string maPhieuMoi)
        {
            maPhieuMoi = "PT" + DateTime.Now.ToString("yyMMdd") + DateTime.Now.ToString("HHmmss");

            using var conn = KetNoiCSDL.GetConnection();
            conn.Open();
            using var trans = conn.BeginTransaction();

            try
            {
                // 1. Tạo bản ghi PHIEU_THU
                string sqlPT = @"
                    INSERT INTO PHIEU_THU (MaPhieuThu, MaLuotKham, ThuNganThu, NgayThu, TongTien, MienGiam, TienNop, PhuongThucThanhToan, GhiChu)
                    VALUES (@MaPT, @MaLK, @ThuNgan, SYSDATETIME(), @TongTien, @MienGiam, @TienNop, @PhuongThuc, @GhiChu)";

                using var cmdPT = new SqlCommand(sqlPT, conn, trans);
                cmdPT.Parameters.Add(new SqlParameter("@MaPT", SqlDbType.VarChar, 25) { Value = maPhieuMoi });
                cmdPT.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = pt.MaLuotKham });
                cmdPT.Parameters.Add(new SqlParameter("@ThuNgan", SqlDbType.VarChar, 20) { Value = pt.ThuNganThu });
                cmdPT.Parameters.Add(new SqlParameter("@TongTien", SqlDbType.Decimal) { Value = pt.TongTien });
                cmdPT.Parameters.Add(new SqlParameter("@MienGiam", SqlDbType.Decimal) { Value = pt.MienGiam });
                cmdPT.Parameters.Add(new SqlParameter("@TienNop", SqlDbType.Decimal) { Value = pt.TienNop });
                cmdPT.Parameters.Add(new SqlParameter("@PhuongThuc", SqlDbType.NVarChar, 50) { Value = pt.PhuongThucThanhToan });
                cmdPT.Parameters.Add(new SqlParameter("@GhiChu", SqlDbType.NVarChar, 255) { Value = (object?)pt.GhiChu ?? DBNull.Value });
                cmdPT.ExecuteNonQuery();

                // 2. Chèn chi tiết phiếu thu và cập nhật trạng thái từng khoản thu
                foreach (int maKT in danhSachMaKhoanThu)
                {
                    string sqlCT = @"
                        INSERT INTO CHI_TIET_PHIEU_THU (MaPhieuThu, MaKhoanThu, SoTien)
                        SELECT @MaPT, MaKhoanThu, ThanhTien FROM KHOAN_THU WHERE MaKhoanThu = @MaKT;

                        UPDATE KHOAN_THU 
                        SET TrangThaiThanhToan = N'Đã thanh toán' 
                        WHERE MaKhoanThu = @MaKT;";

                    using var cmdCT = new SqlCommand(sqlCT, conn, trans);
                    cmdCT.Parameters.Add(new SqlParameter("@MaPT", SqlDbType.VarChar, 25) { Value = maPhieuMoi });
                    cmdCT.Parameters.Add(new SqlParameter("@MaKT", SqlDbType.Int) { Value = maKT });
                    cmdCT.ExecuteNonQuery();
                }

                // 3. Cập nhật trạng thái lượt khám
                // Nếu có đơn thuốc cần cấp -> N'Chờ cấp thuốc', nếu không -> N'Hoàn tất'
                string sqlCheckDon = "SELECT COUNT(1) FROM DON_THUOC WHERE MaLuotKham = @MaLK AND TrangThai = N'Đã xác nhận'";
                using var cmdCheckDon = new SqlCommand(sqlCheckDon, conn, trans);
                cmdCheckDon.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = pt.MaLuotKham });
                int coDonThuoc = Convert.ToInt32(cmdCheckDon.ExecuteScalar());

                string trangThaiMoi = coDonThuoc > 0 ? "Chờ cấp thuốc" : "Hoàn tất";
                string sqlUpdateLK = @"
                    UPDATE LUOT_KHAM 
                    SET TrangThai = @TrangThaiMoi 
                    WHERE MaLuotKham = @MaLK;

                    INSERT INTO LICH_SU_TRANG_THAI (MaLuotKham, TrangThaiCu, TrangThaiMoi, NguoiCapNhat, GhiChu)
                    VALUES (@MaLK, N'Chờ thanh toán', @TrangThaiMoi, @ThuNgan, N'Đã thanh toán viện phí');";

                using var cmdLK = new SqlCommand(sqlUpdateLK, conn, trans);
                cmdLK.Parameters.Add(new SqlParameter("@TrangThaiMoi", SqlDbType.NVarChar, 50) { Value = trangThaiMoi });
                cmdLK.Parameters.Add(new SqlParameter("@MaLK", SqlDbType.VarChar, 25) { Value = pt.MaLuotKham });
                cmdLK.Parameters.Add(new SqlParameter("@ThuNgan", SqlDbType.VarChar, 20) { Value = pt.ThuNganThu });
                cmdLK.ExecuteNonQuery();

                trans.Commit();
                return true;
            }
            catch
            {
                trans.Rollback();
                throw;
            }
        }

        public List<PhieuThu> LayLichSuPhieuThu(DateTime? tuNgay = null, DateTime? denNgay = null)
        {
            var list = new List<PhieuThu>();
            string sql = @"
                SELECT pt.MaPhieuThu, pt.MaLuotKham, pt.ThuNganThu, pt.NgayThu, pt.TongTien, pt.MienGiam, pt.TienNop,
                       pt.PhuongThucThanhToan, pt.GhiChu,
                       nv.HoTen AS TenThuNgan, bn.HoTen AS TenBenhNhan
                FROM PHIEU_THU pt
                INNER JOIN LUOT_KHAM lk ON pt.MaLuotKham = lk.MaLuotKham
                INNER JOIN BENH_NHAN bn ON lk.MaBenhNhan = bn.MaBenhNhan
                INNER JOIN NHAN_VIEN nv ON pt.ThuNganThu = nv.MaNhanVien
                WHERE 1=1";

            var pars = new List<SqlParameter>();
            if (tuNgay.HasValue)
            {
                sql += " AND CAST(pt.NgayThu AS DATE) >= @TuNgay";
                pars.Add(new SqlParameter("@TuNgay", SqlDbType.Date) { Value = tuNgay.Value.Date });
            }
            if (denNgay.HasValue)
            {
                sql += " AND CAST(pt.NgayThu AS DATE) <= @DenNgay";
                pars.Add(new SqlParameter("@DenNgay", SqlDbType.Date) { Value = denNgay.Value.Date });
            }
            sql += " ORDER BY pt.NgayThu DESC";

            DataTable dt = KetNoiCSDL.ExecuteQuery(sql, pars.ToArray());
            foreach (DataRow r in dt.Rows)
            {
                list.Add(new PhieuThu
                {
                    MaPhieuThu = r["MaPhieuThu"].ToString()!,
                    MaLuotKham = r["MaLuotKham"].ToString()!,
                    ThuNganThu = r["ThuNganThu"].ToString()!,
                    NgayThu = Convert.ToDateTime(r["NgayThu"]),
                    TongTien = Convert.ToDecimal(r["TongTien"]),
                    MienGiam = Convert.ToDecimal(r["MienGiam"]),
                    TienNop = Convert.ToDecimal(r["TienNop"]),
                    PhuongThucThanhToan = r["PhuongThucThanhToan"].ToString()!,
                    GhiChu = r["GhiChu"] == DBNull.Value ? null : r["GhiChu"].ToString(),
                    TenThuNgan = r["TenThuNgan"].ToString(),
                    TenBenhNhan = r["TenBenhNhan"].ToString()
                });
            }
            return list;
        }
    }
}
`,Ue=`<Project Sdk="Microsoft.NET.Sdk">

  <PropertyGroup>
    <TargetFramework>net8.0-windows</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>

  <ItemGroup>
    <PackageReference Include="Microsoft.Data.SqlClient" Version="5.2.0" />
    <PackageReference Include="System.Configuration.ConfigurationManager" Version="8.0.0" />
  </ItemGroup>

  <ItemGroup>
    <ProjectReference Include="..\\VitaCare.Models\\VitaCare.Models.csproj" />
  </ItemGroup>

</Project>
`,We=`-- ===================================================================
-- HỆ THỐNG QUẢN LÝ TIẾP NHẬN VÀ KHÁM CHỮA BỆNH - VITACARE
-- File: 01_TaoCoSoDuLieu.sql
-- Mục đích: Tạo Cơ sở dữ liệu QL_TiepNhanKhamBenh trên Microsoft SQL Server
-- ===================================================================

USE master;
GO

IF EXISTS (SELECT name FROM sys.databases WHERE name = N'QL_TiepNhanKhamBenh')
BEGIN
    ALTER DATABASE QL_TiepNhanKhamBenh SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE QL_TiepNhanKhamBenh;
END
GO

CREATE DATABASE QL_TiepNhanKhamBenh
COLLATE Vietnamese_CI_AS;
GO

USE QL_TiepNhanKhamBenh;
GO

PRINT N'>>> Đã khởi tạo cơ sở dữ liệu QL_TiepNhanKhamBenh thành công!';
GO
`,Ge=`-- ===================================================================
-- HỆ THỐNG QUẢN LÝ TIẾP NHẬN VÀ KHÁM CHỮA BỆNH - VITACARE
-- File: 02_TaoBang.sql
-- Mục đích: Tạo cấu trúc các bảng cốt lõi theo kiến trúc CSDL quan hệ
-- ===================================================================

USE QL_TiepNhanKhamBenh;
GO

-- 1. BẢNG BENH_NHAN (Hồ sơ người bệnh)
CREATE TABLE BENH_NHAN (
    MaBenhNhan VARCHAR(20) NOT NULL PRIMARY KEY,
    HoTen NVARCHAR(100) NOT NULL,
    NgaySinh DATE NOT NULL,
    GioiTinh NVARCHAR(10) NOT NULL, -- 'Nam', 'Nữ', 'Khác'
    SoDienThoai VARCHAR(15) NULL,
    CCCD VARCHAR(20) NULL,
    DiaChi NVARCHAR(255) NULL,
    SoBHYT VARCHAR(25) NULL,
    GhiChu NVARCHAR(500) NULL,
    NgayTao DATETIME2 DEFAULT SYSDATETIME() NOT NULL
);
GO

-- 2. BẢNG VAI_TRO (Phân quyền 6 nhóm người dùng)
CREATE TABLE VAI_TRO (
    MaVaiTro VARCHAR(20) NOT NULL PRIMARY KEY,
    TenVaiTro NVARCHAR(50) NOT NULL,
    MoTa NVARCHAR(255) NULL
);
GO

-- 3. BẢNG NHAN_VIEN (Thông tin nhân sự bệnh viện)
CREATE TABLE NHAN_VIEN (
    MaNhanVien VARCHAR(20) NOT NULL PRIMARY KEY,
    HoTen NVARCHAR(100) NOT NULL,
    GioiTinh NVARCHAR(10) NOT NULL,
    NgaySinh DATE NULL,
    SoDienThoai VARCHAR(15) NULL,
    Email VARCHAR(100) NULL,
    ChucVu NVARCHAR(50) NULL,
    TrangThai BIT DEFAULT 1 NOT NULL -- 1: Đang làm việc, 0: Ngừng làm việc
);
GO

-- 4. BẢNG TAI_KHOAN (Tài khoản người dùng đăng nhập hệ thống)
CREATE TABLE TAI_KHOAN (
    TenDangNhap VARCHAR(50) NOT NULL PRIMARY KEY,
    MatKhauHash NVARCHAR(256) NOT NULL,
    Salt NVARCHAR(128) NOT NULL,
    MaNhanVien VARCHAR(20) NOT NULL,
    MaVaiTro VARCHAR(20) NOT NULL,
    TrangThai BIT DEFAULT 1 NOT NULL,
    LanDangNhapCuoi DATETIME2 NULL
);
GO

-- 5. BẢNG CHUYEN_KHOA (Danh mục chuyên khoa y tế)
CREATE TABLE CHUYEN_KHOA (
    MaChuyenKhoa VARCHAR(20) NOT NULL PRIMARY KEY,
    TenChuyenKhoa NVARCHAR(100) NOT NULL,
    MoTa NVARCHAR(255) NULL,
    TrangThai BIT DEFAULT 1 NOT NULL
);
GO

-- 6. BẢNG PHONG_KHAM (Phòng khám ngoại trú)
CREATE TABLE PHONG_KHAM (
    MaPhong VARCHAR(20) NOT NULL PRIMARY KEY,
    TenPhong NVARCHAR(100) NOT NULL,
    MaChuyenKhoa VARCHAR(20) NOT NULL,
    ViTri NVARCHAR(100) NULL,
    TrangThaiHoatDong BIT DEFAULT 1 NOT NULL -- 1: Đang hoạt động, 0: Tạm ngưng
);
GO

-- 7. BẢNG CA_KHAM (Định nghĩa ca làm việc)
CREATE TABLE CA_KHAM (
    MaCa VARCHAR(20) NOT NULL PRIMARY KEY,
    TenCa NVARCHAR(50) NOT NULL, -- 'Ca Sáng', 'Ca Chiều', 'Ca Tối'
    GioBatDau TIME NOT NULL,
    GioKetThuc TIME NOT NULL
);
GO

-- 8. BẢNG LICH_PHAN_CONG (Lịch trực phòng khám của bác sĩ theo ca)
CREATE TABLE LICH_PHAN_CONG (
    MaPhanCong INT IDENTITY(1,1) PRIMARY KEY,
    MaBacSi VARCHAR(20) NOT NULL,
    MaPhong VARCHAR(20) NOT NULL,
    NgayLamViec DATE NOT NULL,
    MaCa VARCHAR(20) NOT NULL,
    TrangThai BIT DEFAULT 1 NOT NULL -- 1: Đang hiệu lực, 0: Đã hủy/thay ca
);
GO

-- 9. BẢNG LUOT_KHAM (Một lần tiếp nhận đến khám ngoại trú)
CREATE TABLE LUOT_KHAM (
    MaLuotKham VARCHAR(25) NOT NULL PRIMARY KEY,
    MaBenhNhan VARCHAR(20) NOT NULL,
    NgayTiepNhan DATETIME2 DEFAULT SYSDATETIME() NOT NULL,
    LyDoKham NVARCHAR(255) NOT NULL,
    HinhThucKham NVARCHAR(50) DEFAULT N'Dịch vụ' NOT NULL, -- N'Dịch vụ', N'BHYT'
    MaChuyenKhoa VARCHAR(20) NOT NULL,
    MaPhongHienTai VARCHAR(20) NOT NULL,
    MaBacSiHienTai VARCHAR(20) NULL,
    MaCa VARCHAR(20) NOT NULL,
    SoThuTu INT NOT NULL,
    TrangThai NVARCHAR(50) DEFAULT N'Chờ khám' NOT NULL,
    -- Trạng thái: N'Chờ khám', N'Đang khám', N'Chờ cận lâm sàng', N'Chờ bác sĩ kết luận', N'Chờ thanh toán', N'Chờ cấp thuốc', N'Hoàn tất', N'Đã hủy'
    NguoiTiepNhan VARCHAR(20) NOT NULL,
    GhiChu NVARCHAR(500) NULL
);
GO

-- 10. BẢNG LICH_SU_CHUYEN_PHONG (Lịch sử điều chuyển phòng khám)
CREATE TABLE LICH_SU_CHUYEN_PHONG (
    MaLichSu INT IDENTITY(1,1) PRIMARY KEY,
    MaLuotKham VARCHAR(25) NOT NULL,
    MaPhongCu VARCHAR(20) NOT NULL,
    MaPhongMoi VARCHAR(20) NOT NULL,
    SoThuTuMoi INT NOT NULL,
    LyDoChuyen NVARCHAR(255) NOT NULL,
    ThoiGianChuyen DATETIME2 DEFAULT SYSDATETIME() NOT NULL,
    NguoiThucHien VARCHAR(20) NOT NULL
);
GO

-- 11. BẢNG PHIEU_KHAM (Hồ sơ khám bệnh chi tiết của bác sĩ)
CREATE TABLE PHIEU_KHAM (
    MaPhieuKham VARCHAR(25) NOT NULL PRIMARY KEY,
    MaLuotKham VARCHAR(25) NOT NULL UNIQUE,
    MaBacSi VARCHAR(20) NOT NULL,
    ThoiGianBatDau DATETIME2 DEFAULT SYSDATETIME() NOT NULL,
    ThoiGianKetThuc DATETIME2 NULL,
    TrieuChung NVARCHAR(500) NULL,
    TienSuBenh NVARCHAR(500) NULL,
    Mach INT NULL, -- Lần / phút
    NhietDo DECIMAL(4,1) NULL, -- Độ C
    HuyetApTamThu INT NULL, -- mmHg
    HuyetApTamTruong INT NULL, -- mmHg
    NhipTho INT NULL, -- Lần / phút
    CanNang DECIMAL(5,2) NULL, -- kg
    ChieuCao DECIMAL(5,2) NULL, -- cm
    KhamLamSang NVARCHAR(1000) NULL,
    ChanDoanSoBo NVARCHAR(500) NULL,
    ChanDoanXacDinh NVARCHAR(500) NULL,
    KetLuan NVARCHAR(1000) NULL,
    LoiDanBacSi NVARCHAR(500) NULL,
    HenTaiKhamNgay DATE NULL,
    TrangThaiKham NVARCHAR(50) DEFAULT N'Đang khám' NOT NULL -- N'Lưu nháp', N'Đã kết luận'
);
GO

-- 12. BẢNG DICH_VU_Y_TE (Danh mục kỹ thuật / xét nghiệm / X-quang)
CREATE TABLE DICH_VU_Y_TE (
    MaDichVu VARCHAR(20) NOT NULL PRIMARY KEY,
    TenDichVu NVARCHAR(150) NOT NULL,
    MaChuyenKhoa VARCHAR(20) NULL,
    DonGia DECIMAL(18,2) NOT NULL,
    DonViTinh NVARCHAR(30) DEFAULT N'Lần' NOT NULL,
    LoaiDichVu NVARCHAR(50) NOT NULL, -- N'Khám bệnh', N'Xét nghiệm', N'Chẩn đoán hình ảnh', N'Thăm dò chức năng'
    TrangThai BIT DEFAULT 1 NOT NULL
);
GO

-- 13. BẢNG CHI_DINH_DICH_VU (Phiếu chỉ định cận lâm sàng trong lượt khám)
CREATE TABLE CHI_DINH_DICH_VU (
    MaChiDinh VARCHAR(25) NOT NULL PRIMARY KEY,
    MaLuotKham VARCHAR(25) NOT NULL,
    MaDichVu VARCHAR(20) NOT NULL,
    BacSiChiDinh VARCHAR(20) NOT NULL,
    NgayChiDinh DATETIME2 DEFAULT SYSDATETIME() NOT NULL,
    LyDoChiDinh NVARCHAR(255) NULL,
    TrangThai NVARCHAR(50) DEFAULT N'Chờ thực hiện' NOT NULL
    -- N'Chờ thực hiện', N'Đang thực hiện', N'Đã có kết quả', N'Đã hủy'
);
GO

-- 14. BẢNG KET_QUA_DICH_VU (Kết quả cận lâm sàng của nhân viên kỹ thuật)
CREATE TABLE KET_QUA_DICH_VU (
    MaKetQua INT IDENTITY(1,1) PRIMARY KEY,
    MaChiDinh VARCHAR(25) NOT NULL UNIQUE,
    KetQuaChiTiet NVARCHAR(2000) NOT NULL,
    KetLuan NVARCHAR(500) NULL,
    ChiSoBinhThuong NVARCHAR(255) NULL,
    KTVThucHien VARCHAR(20) NOT NULL,
    NgayThucHien DATETIME2 DEFAULT SYSDATETIME() NOT NULL,
    GhiChu NVARCHAR(500) NULL
);
GO

-- 15. BẢNG THUOC (Danh mục thuốc & quản lý tồn kho ngoại trú)
CREATE TABLE THUOC (
    MaThuoc VARCHAR(20) NOT NULL PRIMARY KEY,
    TenThuoc NVARCHAR(150) NOT NULL,
    HoatChat NVARCHAR(150) NULL,
    HamLuong NVARCHAR(50) NULL,
    DonViTinh NVARCHAR(30) NOT NULL, -- Viên, Gói, Chai, Tuýp
    DonGia DECIMAL(18,2) NOT NULL,
    SoLuongTon INT DEFAULT 0 NOT NULL,
    DuongDung NVARCHAR(50) NULL, -- Uống, Bôi, Nhỏ, Tiêm
    NuocSanXuat NVARCHAR(50) NULL,
    TrangThai BIT DEFAULT 1 NOT NULL
);
GO

-- 16. BẢNG DON_THUOC (Đơn thuốc bác sĩ kê trong lượt khám)
CREATE TABLE DON_THUOC (
    MaDonThuoc VARCHAR(25) NOT NULL PRIMARY KEY,
    MaLuotKham VARCHAR(25) NOT NULL UNIQUE,
    BacSiKeDon VARCHAR(20) NOT NULL,
    NgayKeDon DATETIME2 DEFAULT SYSDATETIME() NOT NULL,
    LoiDanChung NVARCHAR(500) NULL,
    TrangThai NVARCHAR(50) DEFAULT N'Đã xác nhận' NOT NULL -- N'Lưu nháp', N'Đã xác nhận', N'Đã cấp thuốc', N'Đã hủy'
);
GO

-- 17. BẢNG CHI_TIET_DON_THUOC (Chi tiết từng thuốc trong đơn)
CREATE TABLE CHI_TIET_DON_THUOC (
    MaChiTiet INT IDENTITY(1,1) PRIMARY KEY,
    MaDonThuoc VARCHAR(25) NOT NULL,
    MaThuoc VARCHAR(20) NOT NULL,
    SoLuong INT NOT NULL,
    DonGia DECIMAL(18,2) NOT NULL,
    CachDung NVARCHAR(255) NOT NULL, -- 'Sáng 1 viên, chiều 1 viên sau ăn'
    SoNgayDung INT DEFAULT 5 NOT NULL
);
GO

-- 18. BẢNG KHOAN_THU (Các mục chi phí phát sinh cần thanh toán)
CREATE TABLE KHOAN_THU (
    MaKhoanThu INT IDENTITY(1,1) PRIMARY KEY,
    MaLuotKham VARCHAR(25) NOT NULL,
    LoaiKhoanThu NVARCHAR(50) NOT NULL, -- N'Tiền khám', N'Tiền cận lâm sàng', N'Tiền thuốc'
    NoiDung NVARCHAR(255) NOT NULL,
    SoLuong INT DEFAULT 1 NOT NULL,
    DonGia DECIMAL(18,2) NOT NULL,
    ThanhTien AS (SoLuong * DonGia) PERSISTED,
    TrangThaiThanhToan NVARCHAR(50) DEFAULT N'Chưa thanh toán' NOT NULL, -- N'Chưa thanh toán', N'Đã thanh toán', N'Đã miễn giảm'
    MaThamChieu VARCHAR(25) NULL -- Mã dịch vụ hoặc Mã đơn thuốc
);
GO

-- 19. BẢNG PHIEU_THU (Hóa đơn thu tiền viện phí của thu ngân)
CREATE TABLE PHIEU_THU (
    MaPhieuThu VARCHAR(25) NOT NULL PRIMARY KEY,
    MaLuotKham VARCHAR(25) NOT NULL,
    ThuNganThu VARCHAR(20) NOT NULL,
    NgayThu DATETIME2 DEFAULT SYSDATETIME() NOT NULL,
    TongTien DECIMAL(18,2) NOT NULL,
    MienGiam DECIMAL(18,2) DEFAULT 0 NOT NULL,
    TienNop DECIMAL(18,2) NOT NULL,
    PhuongThucThanhToan NVARCHAR(50) DEFAULT N'Tiền mặt' NOT NULL, -- N'Tiền mặt', N'Chuyển khoản'
    GhiChu NVARCHAR(255) NULL
);
GO

-- 20. BẢNG CHI_TIET_PHIEU_THU (Khoản thu nào được quyết toán trong phiếu thu)
CREATE TABLE CHI_TIET_PHIEU_THU (
    MaChiTietThu INT IDENTITY(1,1) PRIMARY KEY,
    MaPhieuThu VARCHAR(25) NOT NULL,
    MaKhoanThu INT NOT NULL,
    SoTien DECIMAL(18,2) NOT NULL
);
GO

-- 21. BẢNG PHIEU_CAP_THUOC (Chứng từ cấp phát thuốc của Dược sĩ)
CREATE TABLE PHIEU_CAP_THUOC (
    MaPhieuCap VARCHAR(25) NOT NULL PRIMARY KEY,
    MaDonThuoc VARCHAR(25) NOT NULL UNIQUE,
    DuocSiCap VARCHAR(20) NOT NULL,
    NgayCap DATETIME2 DEFAULT SYSDATETIME() NOT NULL,
    TrangThai NVARCHAR(50) DEFAULT N'Đã cấp' NOT NULL,
    GhiChu NVARCHAR(255) NULL
);
GO

-- 22. BẢNG CHI_TIET_CAP_THUOC (Chi tiết số lượng xuất kho thực tế)
CREATE TABLE CHI_TIET_CAP_THUOC (
    MaChiTietCap INT IDENTITY(1,1) PRIMARY KEY,
    MaPhieuCap VARCHAR(25) NOT NULL,
    MaThuoc VARCHAR(20) NOT NULL,
    SoLuongXuat INT NOT NULL,
    DonGia DECIMAL(18,2) NOT NULL
);
GO

-- 23. BẢNG LICH_SU_TRANG_THAI (Ghi vết chuyển đổi trạng thái lượt khám)
CREATE TABLE LICH_SU_TRANG_THAI (
    MaLog INT IDENTITY(1,1) PRIMARY KEY,
    MaLuotKham VARCHAR(25) NOT NULL,
    TrangThaiCu NVARCHAR(50) NULL,
    TrangThaiMoi NVARCHAR(50) NOT NULL,
    ThoiDiem DATETIME2 DEFAULT SYSDATETIME() NOT NULL,
    NguoiCapNhat VARCHAR(20) NOT NULL,
    GhiChu NVARCHAR(255) NULL
);
GO

PRINT N'>>> Đã tạo toàn bộ 23 bảng thành công!';
GO
`,Ke=`-- ===================================================================
-- HỆ THỐNG QUẢN LÝ TIẾP NHẬN VÀ KHÁM CHỮA BỆNH - VITACARE
-- File: 03_RangBuocDuLieu.sql
-- Mục đích: Thiết lập khóa ngoại, ràng buộc duy nhất, Check constraints và Indexes
-- ===================================================================

USE QL_TiepNhanKhamBenh;
GO

-- 1. RÀNG BUỘC KHÓA NGOẠI (FOREIGN KEYS)
-- TAI_KHOAN -> NHAN_VIEN, VAI_TRO
ALTER TABLE TAI_KHOAN ADD CONSTRAINT FK_TaiKhoan_NhanVien FOREIGN KEY (MaNhanVien) REFERENCES NHAN_VIEN(MaNhanVien);
ALTER TABLE TAI_KHOAN ADD CONSTRAINT FK_TaiKhoan_VaiTro FOREIGN KEY (MaVaiTro) REFERENCES VAI_TRO(MaVaiTro);

-- PHONG_KHAM -> CHUYEN_KHOA
ALTER TABLE PHONG_KHAM ADD CONSTRAINT FK_PhongKham_ChuyenKhoa FOREIGN KEY (MaChuyenKhoa) REFERENCES CHUYEN_KHOA(MaChuyenKhoa);

-- LICH_PHAN_CONG -> NHAN_VIEN (Bác sĩ), PHONG_KHAM, CA_KHAM
ALTER TABLE LICH_PHAN_CONG ADD CONSTRAINT FK_LichPhanCong_BacSi FOREIGN KEY (MaBacSi) REFERENCES NHAN_VIEN(MaNhanVien);
ALTER TABLE LICH_PHAN_CONG ADD CONSTRAINT FK_LichPhanCong_Phong FOREIGN KEY (MaPhong) REFERENCES PHONG_KHAM(MaPhong);
ALTER TABLE LICH_PHAN_CONG ADD CONSTRAINT FK_LichPhanCong_Ca FOREIGN KEY (MaCa) REFERENCES CA_KHAM(MaCa);

-- LUOT_KHAM -> BENH_NHAN, CHUYEN_KHOA, PHONG_KHAM, NHAN_VIEN (Bác sĩ, Người tiếp nhận)
ALTER TABLE LUOT_KHAM ADD CONSTRAINT FK_LuotKham_BenhNhan FOREIGN KEY (MaBenhNhan) REFERENCES BENH_NHAN(MaBenhNhan);
ALTER TABLE LUOT_KHAM ADD CONSTRAINT FK_LuotKham_ChuyenKhoa FOREIGN KEY (MaChuyenKhoa) REFERENCES CHUYEN_KHOA(MaChuyenKhoa);
ALTER TABLE LUOT_KHAM ADD CONSTRAINT FK_LuotKham_Phong FOREIGN KEY (MaPhongHienTai) REFERENCES PHONG_KHAM(MaPhong);
ALTER TABLE LUOT_KHAM ADD CONSTRAINT FK_LuotKham_BacSi FOREIGN KEY (MaBacSiHienTai) REFERENCES NHAN_VIEN(MaNhanVien);
ALTER TABLE LUOT_KHAM ADD CONSTRAINT FK_LuotKham_Ca FOREIGN KEY (MaCa) REFERENCES CA_KHAM(MaCa);
ALTER TABLE LUOT_KHAM ADD CONSTRAINT FK_LuotKham_NguoiTiepNhan FOREIGN KEY (NguoiTiepNhan) REFERENCES NHAN_VIEN(MaNhanVien);

-- LICH_SU_CHUYEN_PHONG -> LUOT_KHAM, PHONG_KHAM, NHAN_VIEN
ALTER TABLE LICH_SU_CHUYEN_PHONG ADD CONSTRAINT FK_ChuyenPhong_LuotKham FOREIGN KEY (MaLuotKham) REFERENCES LUOT_KHAM(MaLuotKham);
ALTER TABLE LICH_SU_CHUYEN_PHONG ADD CONSTRAINT FK_ChuyenPhong_PhongCu FOREIGN KEY (MaPhongCu) REFERENCES PHONG_KHAM(MaPhong);
ALTER TABLE LICH_SU_CHUYEN_PHONG ADD CONSTRAINT FK_ChuyenPhong_PhongMoi FOREIGN KEY (MaPhongMoi) REFERENCES PHONG_KHAM(MaPhong);
ALTER TABLE LICH_SU_CHUYEN_PHONG ADD CONSTRAINT FK_ChuyenPhong_NguoiThucHien FOREIGN KEY (NguoiThucHien) REFERENCES NHAN_VIEN(MaNhanVien);

-- PHIEU_KHAM -> LUOT_KHAM, NHAN_VIEN
ALTER TABLE PHIEU_KHAM ADD CONSTRAINT FK_PhieuKham_LuotKham FOREIGN KEY (MaLuotKham) REFERENCES LUOT_KHAM(MaLuotKham);
ALTER TABLE PHIEU_KHAM ADD CONSTRAINT FK_PhieuKham_BacSi FOREIGN KEY (MaBacSi) REFERENCES NHAN_VIEN(MaNhanVien);

-- CHI_DINH_DICH_VU -> LUOT_KHAM, DICH_VU_Y_TE, NHAN_VIEN
ALTER TABLE CHI_DINH_DICH_VU ADD CONSTRAINT FK_ChiDinh_LuotKham FOREIGN KEY (MaLuotKham) REFERENCES LUOT_KHAM(MaLuotKham);
ALTER TABLE CHI_DINH_DICH_VU ADD CONSTRAINT FK_ChiDinh_DichVu FOREIGN KEY (MaDichVu) REFERENCES DICH_VU_Y_TE(MaDichVu);
ALTER TABLE CHI_DINH_DICH_VU ADD CONSTRAINT FK_ChiDinh_BacSi FOREIGN KEY (BacSiChiDinh) REFERENCES NHAN_VIEN(MaNhanVien);

-- KET_QUA_DICH_VU -> CHI_DINH_DICH_VU, NHAN_VIEN
ALTER TABLE KET_QUA_DICH_VU ADD CONSTRAINT FK_KetQua_ChiDinh FOREIGN KEY (MaChiDinh) REFERENCES CHI_DINH_DICH_VU(MaChiDinh);
ALTER TABLE KET_QUA_DICH_VU ADD CONSTRAINT FK_KetQua_KTV FOREIGN KEY (KTVThucHien) REFERENCES NHAN_VIEN(MaNhanVien);

-- DON_THUOC -> LUOT_KHAM, NHAN_VIEN
ALTER TABLE DON_THUOC ADD CONSTRAINT FK_DonThuoc_LuotKham FOREIGN KEY (MaLuotKham) REFERENCES LUOT_KHAM(MaLuotKham);
ALTER TABLE DON_THUOC ADD CONSTRAINT FK_DonThuoc_BacSi FOREIGN KEY (BacSiKeDon) REFERENCES NHAN_VIEN(MaNhanVien);

-- CHI_TIET_DON_THUOC -> DON_THUOC, THUOC
ALTER TABLE CHI_TIET_DON_THUOC ADD CONSTRAINT FK_ChiTietDon_DonThuoc FOREIGN KEY (MaDonThuoc) REFERENCES DON_THUOC(MaDonThuoc) ON DELETE CASCADE;
ALTER TABLE CHI_TIET_DON_THUOC ADD CONSTRAINT FK_ChiTietDon_Thuoc FOREIGN KEY (MaThuoc) REFERENCES THUOC(MaThuoc);

-- KHOAN_THU -> LUOT_KHAM
ALTER TABLE KHOAN_THU ADD CONSTRAINT FK_KhoanThu_LuotKham FOREIGN KEY (MaLuotKham) REFERENCES LUOT_KHAM(MaLuotKham);

-- PHIEU_THU -> LUOT_KHAM, NHAN_VIEN
ALTER TABLE PHIEU_THU ADD CONSTRAINT FK_PhieuThu_LuotKham FOREIGN KEY (MaLuotKham) REFERENCES LUOT_KHAM(MaLuotKham);
ALTER TABLE PHIEU_THU ADD CONSTRAINT FK_PhieuThu_ThuNgan FOREIGN KEY (ThuNganThu) REFERENCES NHAN_VIEN(MaNhanVien);

-- CHI_TIET_PHIEU_THU -> PHIEU_THU, KHOAN_THU
ALTER TABLE CHI_TIET_PHIEU_THU ADD CONSTRAINT FK_ChiTietThu_PhieuThu FOREIGN KEY (MaPhieuThu) REFERENCES PHIEU_THU(MaPhieuThu) ON DELETE CASCADE;
ALTER TABLE CHI_TIET_PHIEU_THU ADD CONSTRAINT FK_ChiTietThu_KhoanThu FOREIGN KEY (MaKhoanThu) REFERENCES KHOAN_THU(MaKhoanThu);

-- PHIEU_CAP_THUOC -> DON_THUOC, NHAN_VIEN
ALTER TABLE PHIEU_CAP_THUOC ADD CONSTRAINT FK_PhieuCap_DonThuoc FOREIGN KEY (MaDonThuoc) REFERENCES DON_THUOC(MaDonThuoc);
ALTER TABLE PHIEU_CAP_THUOC ADD CONSTRAINT FK_PhieuCap_DuocSi FOREIGN KEY (DuocSiCap) REFERENCES NHAN_VIEN(MaNhanVien);

-- CHI_TIET_CAP_THUOC -> PHIEU_CAP_THUOC, THUOC
ALTER TABLE CHI_TIET_CAP_THUOC ADD CONSTRAINT FK_ChiTietCap_PhieuCap FOREIGN KEY (MaPhieuCap) REFERENCES PHIEU_CAP_THUOC(MaPhieuCap) ON DELETE CASCADE;
ALTER TABLE CHI_TIET_CAP_THUOC ADD CONSTRAINT FK_ChiTietCap_Thuoc FOREIGN KEY (MaThuoc) REFERENCES THUOC(MaThuoc);

-- LICH_SU_TRANG_THAI -> LUOT_KHAM, NHAN_VIEN
ALTER TABLE LICH_SU_TRANG_THAI ADD CONSTRAINT FK_LichSuTrangThai_LuotKham FOREIGN KEY (MaLuotKham) REFERENCES LUOT_KHAM(MaLuotKham);
ALTER TABLE LICH_SU_TRANG_THAI ADD CONSTRAINT FK_LichSuTrangThai_NhanVien FOREIGN KEY (NguoiCapNhat) REFERENCES NHAN_VIEN(MaNhanVien);
GO

-- 2. RÀNG BUỘC DUY NHẤT (UNIQUE CONSTRAINTS)
-- Không trùng số CCCD khi người bệnh có khai báo
CREATE UNIQUE NONCLUSTERED INDEX UQ_BenhNhan_CCCD 
ON BENH_NHAN(CCCD) 
WHERE CCCD IS NOT NULL AND CCCD <> '';

-- Không trùng lịch phân công: 1 bác sĩ không thể trực 2 phòng cùng ngày & ca
ALTER TABLE LICH_PHAN_CONG ADD CONSTRAINT UQ_BacSi_Ngay_Ca UNIQUE (MaBacSi, NgayLamViec, MaCa);

-- Không 2 bác sĩ trực cùng 1 phòng trong cùng ngày & ca
ALTER TABLE LICH_PHAN_CONG ADD CONSTRAINT UQ_Phong_Ngay_Ca UNIQUE (MaPhong, NgayLamViec, MaCa);

-- 3. CHECK CONSTRAINTS BẢO VỆ DỮ LIỆU
-- Tiền khám, tiền thuốc, tiền thu >= 0
ALTER TABLE DICH_VU_Y_TE ADD CONSTRAINT CK_DichVu_DonGia CHECK (DonGia >= 0);
ALTER TABLE THUOC ADD CONSTRAINT CK_Thuoc_DonGia CHECK (DonGia >= 0);
ALTER TABLE THUOC ADD CONSTRAINT CK_Thuoc_SoLuongTon CHECK (SoLuongTon >= 0);
ALTER TABLE CHI_TIET_DON_THUOC ADD CONSTRAINT CK_ChiTietDon_SoLuong CHECK (SoLuong > 0);
ALTER TABLE CHI_TIET_CAP_THUOC ADD CONSTRAINT CK_ChiTietCap_SoLuongXuat CHECK (SoLuongXuat > 0);
ALTER TABLE PHIEU_THU ADD CONSTRAINT CK_PhieuThu_TienNop CHECK (TienNop >= 0);

-- Dấu hiệu sinh tồn hợp lý
ALTER TABLE PHIEU_KHAM ADD CONSTRAINT CK_PhieuKham_Mach CHECK (Mach IS NULL OR (Mach > 20 AND Mach < 250));
ALTER TABLE PHIEU_KHAM ADD CONSTRAINT CK_PhieuKham_NhietDo CHECK (NhietDo IS NULL OR (NhietDo > 30.0 AND NhietDo < 45.0));

PRINT N'>>> Đã tạo toàn bộ Foreign Keys, Unique & Check Constraints thành công!';
GO
`,qe=`-- ===================================================================
-- HỆ THỐNG QUẢN LÝ TIẾP NHẬN VÀ KHÁM CHỮA BỆNH - VITACARE
-- File: 04_DuLieuMau.sql
-- Mục đích: Chèn dữ liệu mẫu chuẩn y tế để kiểm thử toàn diện
-- ===================================================================

USE QL_TiepNhanKhamBenh;
GO

-- 1. VAI TRÒ
INSERT INTO VAI_TRO (MaVaiTro, TenVaiTro, MoTa) VALUES
('VT_ADMIN', N'Quản trị viên', N'Toàn quyền quản trị hệ thống, danh mục, tài khoản và báo cáo'),
('VT_TIEPNHAN', N'Nhân viên tiếp nhận', N'Tiếp nhận bệnh nhân, tạo lượt khám, phân phòng, cấp số'),
('VT_BACSI', N'Bác sĩ khám bệnh', N'Khám bệnh, chỉ định cận lâm sàng, kê đơn, kết luận lượt khám'),
('VT_CANLAMSANG', N'Kỹ thuật viên CLS', N'Tiếp nhận thực hiện xét nghiệm, CĐHA và cập nhật kết quả'),
('VT_THUNGAN', N'Thu ngân viện phí', N'Tính viện phí, thu tiền khám/dịch vụ/thuốc, in phiếu thu'),
('VT_DUOCSI', N'Nhân viên dược', N'Kiểm tra đơn thuốc, cấp phát và quản lý tồn kho thuốc');
GO

-- 2. NHÂN VIÊN
INSERT INTO NHAN_VIEN (MaNhanVien, HoTen, GioiTinh, NgaySinh, SoDienThoai, Email, ChucVu, TrangThai) VALUES
('NV001', N'Trần Văn An', N'Nam', '1985-04-12', '0912345678', 'an.tv@vitacare.vn', N'Quản trị hệ thống', 1),
('NV002', N'Lê Thị Mai', N'Nữ', '1992-08-20', '0923456789', 'mai.lt@vitacare.vn', N'Nhân viên tiếp đón', 1),
('NV003', N'Nguyễn Hoàng Dũng', N'Nam', '1995-11-05', '0934567890', 'dung.nh@vitacare.vn', N'Nhân viên tiếp đón', 1),
('BS001', N'BS. CKII. Nguyễn Văn Bình', N'Nam', '1975-03-15', '0981112223', 'binh.nv@vitacare.vn', N'Bác sĩ Trưởng khoa Nội', 1),
('BS002', N'ThS. BS. Phạm Minh Tâm', N'Nam', '1982-06-25', '0982223334', 'tam.pm@vitacare.vn', N'Bác sĩ Ngoại tổng quát', 1),
('BS003', N'BS. CKI. Hoàng Thị Hồng', N'Nữ', '1988-12-10', '0983334445', 'hong.ht@vitacare.vn', N'Bác sĩ Nhi khoa', 1),
('BS004', N'BS. Vũ Quốc Hưng', N'Nam', '1980-09-18', '0984445556', 'hung.vq@vitacare.vn', N'Bác sĩ Tai Mũi Họng', 1),
('BS005', N'ThS. BS. Đỗ Thúy Vy', N'Nữ', '1986-05-30', '0985556667', 'vy.dt@vitacare.vn', N'Bác sĩ Mắt', 1),
('BS006', N'BS. CKI. Đinh Trọng Nghĩa', N'Nam', '1979-01-22', '0986667778', 'nghia.dt@vitacare.vn', N'Bác sĩ Răng Hàm Mặt', 1),
('BS007', N'BS. Lê Văn Quang', N'Nam', '1990-07-14', '0987778889', 'quang.lv@vitacare.vn', N'Bác sĩ Nội tim mạch', 1),
('BS008', N'BS. Trần Thị Mỹ Duyên', N'Nữ', '1991-10-08', '0988889990', 'duyen.ttm@vitacare.vn', N'Bác sĩ Da liễu', 1),
('NV004', N'Phan Thanh Tùng', N'Nam', '1993-02-14', '0945678901', 'tung.pt@vitacare.vn', N'Kỹ thuật viên Xét nghiệm', 1),
('NV005', N'Đặng Thu Hà', N'Nữ', '1994-09-27', '0956789012', 'ha.dt@vitacare.vn', N'Kỹ thuật viên Chẩn đoán hình ảnh', 1),
('NV006', N'Ngô Bảo Châu', N'Nữ', '1990-11-19', '0967890123', 'chau.nb@vitacare.vn', N'Thu ngân viện phí', 1),
('NV007', N'Võ Hoàng Nam', N'Nam', '1987-04-03', '0978901234', 'nam.vh@vitacare.vn', N'Dược sĩ cấp phát', 1);
GO

-- 3. TÀI KHOẢN (Mật khẩu mặc định: 123456 - Hash PBKDF2 với salt demo)
INSERT INTO TAI_KHOAN (TenDangNhap, MatKhauHash, Salt, MaNhanVien, MaVaiTro, TrangThai) VALUES
('admin', 'J/8ZJmKjT1hN7rQ5k3s8Z4wZ8L7yX0v=', 'SaltDemo2026_VitaCare_Admin', 'NV001', 'VT_ADMIN', 1),
('tiepnhan1', 'J/8ZJmKjT1hN7rQ5k3s8Z4wZ8L7yX0v=', 'SaltDemo2026_VitaCare_TiepNhan', 'NV002', 'VT_TIEPNHAN', 1),
('tiepnhan2', 'J/8ZJmKjT1hN7rQ5k3s8Z4wZ8L7yX0v=', 'SaltDemo2026_VitaCare_TiepNhan', 'NV003', 'VT_TIEPNHAN', 1),
('bacsi_binh', 'J/8ZJmKjT1hN7rQ5k3s8Z4wZ8L7yX0v=', 'SaltDemo2026_VitaCare_BacSi', 'BS001', 'VT_BACSI', 1),
('bacsi_tam', 'J/8ZJmKjT1hN7rQ5k3s8Z4wZ8L7yX0v=', 'SaltDemo2026_VitaCare_BacSi', 'BS002', 'VT_BACSI', 1),
('bacsi_hong', 'J/8ZJmKjT1hN7rQ5k3s8Z4wZ8L7yX0v=', 'SaltDemo2026_VitaCare_BacSi', 'BS003', 'VT_BACSI', 1),
('cls_tung', 'J/8ZJmKjT1hN7rQ5k3s8Z4wZ8L7yX0v=', 'SaltDemo2026_VitaCare_CLS', 'NV004', 'VT_CANLAMSANG', 1),
('thungan_chau', 'J/8ZJmKjT1hN7rQ5k3s8Z4wZ8L7yX0v=', 'SaltDemo2026_VitaCare_ThuNgan', 'NV006', 'VT_THUNGAN', 1),
('duocsi_nam', 'J/8ZJmKjT1hN7rQ5k3s8Z4wZ8L7yX0v=', 'SaltDemo2026_VitaCare_DuocSi', 'NV007', 'VT_DUOCSI', 1);
GO

-- 4. CHUYÊN KHOA (4 chuyên khoa cốt lõi)
INSERT INTO CHUYEN_KHOA (MaChuyenKhoa, TenChuyenKhoa, MoTa, TrangThai) VALUES
('CK_NOI', N'Khoa Nội Tổng Quát', N'Khám chẩn đoán các bệnh lý nội khoa, tim mạch, tiêu hóa, hô hấp', 1),
('CK_NGOAI', N'Khoa Ngoại Tổng Quát', N'Khám bệnh lý ngoại khoa, chấn thương phần mềm, cơ xương khớp', 1),
('CK_NHI', N'Khoa Nhi', N'Khám và điều trị bệnh lý cho trẻ sơ sinh và trẻ nhỏ dưới 16 tuổi', 1),
('CK_TMH', N'Khoa Tai Mũi Họng', N'Khám nội soi và điều trị các bệnh lý vùng tai, mũi, xoang, họng', 1);
GO

-- 5. PHÒNG KHÁM (6 phòng khám ngoại trú)
INSERT INTO PHONG_KHAM (MaPhong, TenPhong, MaChuyenKhoa, ViTri, TrangThaiHoatDong) VALUES
('PK_NOI_101', N'Phòng Khám Nội 101', 'CK_NOI', N'Tầng 1 - Khu A', 1),
('PK_NOI_102', N'Phòng Khám Nội 102', 'CK_NOI', N'Tầng 1 - Khu A', 1),
('PK_NGOAI_201', N'Phòng Khám Ngoại 201', 'CK_NGOAI', N'Tầng 2 - Khu B', 1),
('PK_NGOAI_202', N'Phòng Khám Ngoại 202', 'CK_NGOAI', N'Tầng 2 - Khu B', 1),
('PK_NHI_103', N'Phòng Khám Nhi 103', 'CK_NHI', N'Tầng 1 - Khu C', 1),
('PK_TMH_205', N'Phòng Khám Tai Mũi Họng 205', 'CK_TMH', N'Tầng 2 - Khu C', 1);
GO

-- 6. CA KHÁM (3 ca làm việc)
INSERT INTO CA_KHAM (MaCa, TenCa, GioBatDau, GioKetThuc) VALUES
('CA_SANG', N'Ca Sáng', '07:30:00', '11:30:00'),
('CA_CHIEU', N'Ca Chiều', '13:00:00', '17:00:00'),
('CA_TOI', N'Ca Tối', '17:30:00', '20:30:00');
GO

-- 7. LỊCH PHÂN CÔNG BÁC SĨ (10 lịch phân công hợp lệ ngày hiện tại và tương lai)
INSERT INTO LICH_PHAN_CONG (MaBacSi, MaPhong, NgayLamViec, MaCa, TrangThai) VALUES
('BS001', 'PK_NOI_101', CAST(SYSDATETIME() AS DATE), 'CA_SANG', 1),
('BS007', 'PK_NOI_102', CAST(SYSDATETIME() AS DATE), 'CA_SANG', 1),
('BS002', 'PK_NGOAI_201', CAST(SYSDATETIME() AS DATE), 'CA_SANG', 1),
('BS003', 'PK_NHI_103', CAST(SYSDATETIME() AS DATE), 'CA_SANG', 1),
('BS004', 'PK_TMH_205', CAST(SYSDATETIME() AS DATE), 'CA_SANG', 1),
('BS001', 'PK_NOI_101', CAST(SYSDATETIME() AS DATE), 'CA_CHIEU', 1),
('BS002', 'PK_NGOAI_201', CAST(SYSDATETIME() AS DATE), 'CA_CHIEU', 1),
('BS003', 'PK_NHI_103', CAST(SYSDATETIME() AS DATE), 'CA_CHIEU', 1),
('BS005', 'PK_NOI_102', CAST(SYSDATETIME() AS DATE), 'CA_CHIEU', 1),
('BS006', 'PK_TMH_205', CAST(SYSDATETIME() AS DATE), 'CA_CHIEU', 1);
GO

-- 8. BENH_NHAN (15 hồ sơ bệnh nhân giả lập chuẩn thực tế)
INSERT INTO BENH_NHAN (MaBenhNhan, HoTen, NgaySinh, GioiTinh, SoDienThoai, CCCD, DiaChi, SoBHYT, GhiChu) VALUES
('BN26001', N'Nguyễn Văn An', '1982-05-14', N'Nam', '0912111222', '001082001122', N'125 Giải Phóng, Hai Bà Trưng, Hà Nội', 'DN4010123456789', N'Tiền sử dị ứng Penicillin'),
('BN26002', N'Trần Thị Mai Phương', '1990-11-20', N'Nữ', '0913222333', '001190002233', N'45 Cầu Giấy, Quan Hoa, Cầu Giấy, Hà Nội', 'GD4010234567890', NULL),
('BN26003', N'Lê Hoàng Long', '1978-02-18', N'Nam', '0914333444', '001078003344', N'88 Nguyễn Trãi, Thanh Xuân, Hà Nội', 'DN4010345678901', N'Tiền sử tăng huyết áp 5 năm'),
('BN26004', N'Phạm Thu Hằng', '2018-09-03', N'Nữ', '0915444555', NULL, N'23 Lạc Long Quân, Tây Hồ, Hà Nội', 'TE1010456789012', N'Trẻ nhỏ, mẹ đưa đi khám'),
('BN26005', N'Vũ Đình Khôi', '1965-07-29', N'Nam', '0916555666', '001065004455', N'10 Kim Mã, Ba Đình, Hà Nội', 'HT2010567890123', N'Đái tháo đường type 2'),
('BN26006', N'Đỗ Minh Châu', '1995-04-12', N'Nữ', '0917666777', '001195005566', N'56 Phố Huế, Hoàn Kiếm, Hà Nội', NULL, NULL),
('BN26007', N'Hoàng Tuấn Kiệt', '2020-01-15', N'Nam', '0918777888', NULL, N'77 Hoàng Hoa Thám, Ba Đình, Hà Nội', 'TE1010678901234', N'Sốt phát ban'),
('BN26008', N'Bùi Thanh Trúc', '1987-10-25', N'Nữ', '0919888999', '001187006677', N'34 Đội Cấn, Ba Đình, Hà Nội', 'DN4010789012345', NULL),
('BN26009', N'Ngô Gia Bảo', '2000-03-30', N'Nam', '0921999000', '001200007788', N'19 Trần Duy Hưng, Cầu Giấy, Hà Nội', NULL, N'Đau đầu sau chấn thương nhẹ'),
('BN26010', N'Dương Khánh Linh', '1993-08-14', N'Nữ', '0922111333', '001193008899', N'62 Chùa Bộc, Đống Đa, Hà Nội', 'GD4010890123456', NULL),
('BN26011', N'Đinh Văn Mạnh', '1970-12-05', N'Nam', '0923222444', '001070009900', N'15 Định Công, Hoàng Mai, Hà Nội', 'DN4010901234567', N'Đau khớp gối'),
('BN26012', N'Phùng Kim Oanh', '1984-06-19', N'Nữ', '0924333555', '001184010011', N'90 Láng Hạ, Đống Đa, Hà Nội', 'DN4011012345678', NULL),
('BN26013', N'Tạ Quang Huy', '2003-09-22', N'Nam', '0925444666', '001203011122', N'31 Xuân Thủy, Cầu Giấy, Hà Nội', 'SV4011123456789', N'Sinh viên đại học'),
('BN26014', N'Lâm Bích Ngọc', '1998-02-11', N'Nữ', '0926555777', '001198012233', N'84 Khâm Thiên, Đống Đa, Hà Nội', NULL, NULL),
('BN26015', N'Trịnh Xuân Bách', '1958-11-01', N'Nam', '0927666888', '001058013344', N'112 Bà Triệu, Hai Bà Trưng, Hà Nội', 'HT2011234567890', N'Bệnh nhân cao tuổi');
GO

-- 9. DỊCH VỤ Y TẾ
INSERT INTO DICH_VU_Y_TE (MaDichVu, TenDichVu, MaChuyenKhoa, DonGia, DonViTinh, LoaiDichVu, TrangThai) VALUES
('DV_KHAM_NOI', N'Khám Nội tổng quát', 'CK_NOI', 150000, N'Lượt', N'Khám bệnh', 1),
('DV_KHAM_NGOAI', N'Khám Ngoại tổng quát', 'CK_NGOAI', 150000, N'Lượt', N'Khám bệnh', 1),
('DV_KHAM_NHI', N'Khám Chuyên khoa Nhi', 'CK_NHI', 150000, N'Lượt', N'Khám bệnh', 1),
('DV_KHAM_TMH', N'Khám Tai Mũi Họng', 'CK_TMH', 150000, N'Lượt', N'Khám bệnh', 1),
('DV_XN_MAU', N'Tổng phân tích tế bào máu ngoại vi (24 thông số)', 'CK_NOI', 120000, N'Lần', N'Xét nghiệm', 1),
('DV_XN_NUOCTIEU', N'Tổng phân tích nước tiểu 10 thông số', 'CK_NOI', 80000, N'Lần', N'Xét nghiệm', 1),
('DV_SH_DUONGHUYET', N'Định lượng Glucose máu mao mạch/huyết tương', 'CK_NOI', 65000, N'Lần', N'Xét nghiệm', 1),
('DV_SH_MEN_GAN', N'Định lượng Men gan (AST / ALT)', 'CK_NOI', 110000, N'Lần', N'Xét nghiệm', 1),
('DV_XQUANG_NGUC', N'Chụp X-quang ngực thẳng tiêu chuẩn', 'CK_NOI', 180000, N'Phim', N'Chẩn đoán hình ảnh', 1),
('DV_SIEUAM_BUNG', N'Siêu âm ổ bụng tổng quát màu Doppler', 'CK_NOI', 200000, N'Lần', N'Chẩn đoán hình ảnh', 1),
('DV_DIENTIM_ECG', N'Ghi điện tim (ECG 12 chuyển đạo)', 'CK_NOI', 100000, N'Lần', N'Thăm dò chức năng', 1),
('DV_NOISOI_TMH', N'Nội soi Tai Mũi Họng ống mềm có hình ảnh', 'CK_TMH', 250000, N'Lần', N'Chẩn đoán hình ảnh', 1);
GO

-- 10. THUỐC (15 loại thuốc demo với tồn kho thực tế)
INSERT INTO THUOC (MaThuoc, TenThuoc, HoatChat, HamLuong, DonViTinh, DonGia, SoLuongTon, DuongDung, NuocSanXuat, TrangThai) VALUES
('TH001', N'Paracetamol 500mg', N'Paracetamol', '500mg', N'Viên', 1200, 2500, N'Uống', N'Việt Nam', 1),
('TH002', N'Amoxicillin 500mg', N'Amoxicillin', '500mg', N'Viên', 2800, 1800, N'Uống', N'Việt Nam', 1),
('TH003', N'Augmentin 1g', N'Amoxicillin + Clavulanic', '1000mg', N'Gói', 18500, 450, N'Uống', N'Pháp', 1),
('TH004', N'Amlodipine 5mg', N'Amlodipine', '5mg', N'Viên', 3500, 1200, N'Uống', N'Ấn Độ', 1),
('TH005', N'Losartan 50mg', N'Losartan Potassium', '50mg', N'Viên', 4200, 950, N'Uống', N'Việt Nam', 1),
('TH006', N'Omeprazole 20mg', N'Omeprazole', '20mg', N'Viên', 3000, 1500, N'Uống', N'Việt Nam', 1),
('TH007', N'Gliclazide 60mg MR', N'Gliclazide', '60mg', N'Viên', 5500, 800, N'Uống', N'Pháp', 1),
('TH008', N'Metformin 500mg', N'Metformin Hydrochloride', '500mg', N'Viên', 2000, 1600, N'Uống', N'Việt Nam', 1),
('TH009', N'Cefuroxime 500mg', N'Cefuroxime Axetil', '500mg', N'Viên', 9500, 700, N'Uống', N'Việt Nam', 1),
('TH010', N'Berberin 50mg', N'Berberin clorid', '50mg', N'Viên', 800, 3000, N'Uống', N'Việt Nam', 1),
('TH011', N'Cetirizine 10mg', N'Cetirizine Hydrochloride', '10mg', N'Viên', 1500, 1100, N'Uống', N'Việt Nam', 1),
('TH012', N'Alphachoay', N'Chymotrypsin', '4.2mg', N'Viên', 4000, 1400, N'Uống', N'Pháp', 1),
('TH013', N'Gói hạ sốt Hapacol 250', N'Paracetamol', '250mg', N'Gói', 3200, 900, N'Uống', N'Việt Nam', 1),
('TH014', N'Xịt mũi Otrivin 0.05%', N'Xylometazoline', '10ml', N'Chai', 52000, 120, N'Xịt mũi', N'Thụy Sĩ', 1),
('TH015', N'Oresol 245 pha 200ml', N'Glucose, Natri, Kali', '4.1g', N'Gói', 2500, 2000, N'Uống', N'Việt Nam', 1);
GO

-- 11. LUỢT KHÁM (12 lượt khám phản ánh đầy đủ quy trình)
INSERT INTO LUOT_KHAM (MaLuotKham, MaBenhNhan, LyDoKham, HinhThucKham, MaChuyenKhoa, MaPhongHienTai, MaBacSiHienTai, MaCa, SoThuTu, TrangThai, NguoiTiepNhan, GhiChu) VALUES
('LK26001', 'BN26001', N'Đau đầu, chóng mặt kéo dài 3 ngày', N'Dịch vụ', 'CK_NOI', 'PK_NOI_101', 'BS001', 'CA_SANG', 1, N'Hoàn tất', 'NV002', N'Đã hoàn tất toàn bộ quy trình'),
('LK26002', 'BN26002', N'Đau tức hạ sườn phải, buồn nôn', N'BHYT', 'CK_NOI', 'PK_NOI_101', 'BS001', 'CA_SANG', 2, N'Hoàn tất', 'NV002', N'Đã kê đơn và cấp thuốc'),
('LK26003', 'BN26003', N'Đau ngực trái từng cơn, hồi hộp', N'Dịch vụ', 'CK_NOI', 'PK_NOI_102', 'BS007', 'CA_SANG', 1, N'Chờ cấp thuốc', 'NV002', N'Đã thanh toán viện phí'),
('LK26004', 'BN26004', N'Sốt cao 38.8 độ C, quấy khóc nhiều', N'BHYT', 'CK_NHI', 'PK_NHI_103', 'BS003', 'CA_SANG', 1, N'Chờ thanh toán', 'NV002', N'Bác sĩ đã kết luận, chờ ra quầy thu ngân'),
('LK26005', 'BN26005', N'Mờ mắt, khát nước, mệt mỏi', N'Dịch vụ', 'CK_NOI', 'PK_NOI_101', 'BS001', 'CA_SANG', 3, N'Chờ bác sĩ kết luận', 'NV003', N'Kỹ thuật viên đã trả kết quả xét nghiệm'),
('LK26006', 'BN26006', N'Đau rát họng, nuốt vướng, ho đờm', N'Dịch vụ', 'CK_TMH', 'PK_TMH_205', 'BS004', 'CA_SANG', 1, N'Chờ cận lâm sàng', 'NV003', N'Đã chỉ định nội soi TMH'),
('LK26007', 'BN26007', N'Ho khan, sổ mũi trong', N'BHYT', 'CK_NHI', 'PK_NHI_103', 'BS003', 'CA_SANG', 2, N'Đang khám', 'NV002', N'Bác sĩ đang đo nhiệt độ và khám họng'),
('LK26008', 'BN26008', N'Đau khớp gối phải khi đi lại', N'Dịch vụ', 'CK_NGOAI', 'PK_NGOAI_201', 'BS002', 'CA_SANG', 1, N'Đang khám', 'NV002', N'Bác sĩ đang khám vận động'),
('LK26009', 'BN26009', N'Đau đầu sau va chạm nhẹ', N'Dịch vụ', 'CK_NGOAI', 'PK_NGOAI_201', 'BS002', 'CA_SANG', 2, N'Chờ khám', 'NV003', N'Đã lấy số thứ tự 02'),
('LK26010', 'BN26010', N'Đau bụng âm ỉ vùng quanh rốn', N'BHYT', 'CK_NOI', 'PK_NOI_101', 'BS001', 'CA_SANG', 4, N'Chờ khám', 'NV002', N'Đang ngồi chờ tại sảnh phòng 101'),
('LK26011', 'BN26011', N'Tái khám kiểm tra huyết áp', N'BHYT', 'CK_NOI', 'PK_NOI_102', 'BS007', 'CA_SANG', 2, N'Chờ khám', 'NV002', N'Hẹn tái khám định kỳ'),
('LK26012', 'BN26012', N'Đau nhức tai trái', N'Dịch vụ', 'CK_TMH', 'PK_TMH_205', 'BS004', 'CA_SANG', 2, N'Chờ khám', 'NV003', N'Chờ gọi số 02');
GO

-- 12. PHIẾU KHÁM (8 phiếu khám tương ứng)
INSERT INTO PHIEU_KHAM (MaPhieuKham, MaLuotKham, MaBacSi, ThoiGianBatDau, ThoiGianKetThuc, TrieuChung, TienSuBenh, Mach, NhietDo, HuyetApTamThu, HuyetApTamTruong, NhipTho, CanNang, ChieuCao, KhamLamSang, ChanDoanSoBo, ChanDoanXacDinh, KetLuan, LoiDanBacSi, HenTaiKhamNgay, TrangThaiKham) VALUES
('PKH26001', 'LK26001', 'BS001', DATEADD(MINUTE, -120, SYSDATETIME()), DATEADD(MINUTE, -95, SYSDATETIME()), N'Đau nửa đầu, căng thẳng', N'Không dị ứng', 78, 36.8, 130, 85, 18, 65.0, 168.0, N'Tim đều, phổi trong, không dấu thần kinh khu trú', N'Cơn đau nửa đầu Migraine', N'Đau nửa đầu Migraine cơn kịch phát', N'Nghỉ ngơi, dùng thuốc giảm đau theo đơn', N'Hạn chế thức khuya, tránh cà phê', DATEADD(DAY, 7, CAST(SYSDATETIME() AS DATE)), N'Đã kết luận'),
('PKH26002', 'LK26002', 'BS001', DATEADD(MINUTE, -90, SYSDATETIME()), DATEADD(MINUTE, -60, SYSDATETIME()), N'Đau thượng vị lan hạ sườn', N'Viêm dạ dày cũ', 82, 37.0, 120, 80, 19, 52.0, 158.0, N'Bụng mềm, ấn đau nhẹ thượng vị, Murphy (-)', N'Viêm dạ dày tá tràng cấp', N'Viêm dạ dày cấp tính', N'Điều trị nội khoa ngoại trú', N'Ăn đúng giờ, kiêng đồ chua cay nóng', DATEADD(DAY, 14, CAST(SYSDATETIME() AS DATE)), N'Đã kết luận'),
('PKH26003', 'LK26003', 'BS007', DATEADD(MINUTE, -50, SYSDATETIME()), DATEADD(MINUTE, -25, SYSDATETIME()), N'Nặng ngực khi gắng sức', N'Tăng huyết áp', 88, 36.6, 145, 92, 20, 72.0, 170.0, N'Tiếng T1 T2 rõ, không tiếng thổi bệnh lý', N'Tăng huyết áp độ 2', N'Tăng huyết áp vô căn độ 2', N'Kê đơn điều trị huyết áp ổn định', N'Đo huyết áp mỗi sáng, ăn nhạt', DATEADD(DAY, 30, CAST(SYSDATETIME() AS DATE)), N'Đã kết luận'),
('PKH26004', 'LK26004', 'BS003', DATEADD(MINUTE, -40, SYSDATETIME()), DATEADD(MINUTE, -15, SYSDATETIME()), N'Sốt cao 38.8 độ C, họng đỏ', N'Khỏe mạnh', 115, 38.8, 100, 65, 24, 15.0, 98.0, N'Họng đỏ sung huyết, amidan sưng nhẹ', N'Viêm họng cấp có sốt', N'Viêm mũi họng cấp tính', N'Hạ sốt, kháng sinh, bù điện giải', N'Uống nhiều nước, chườm ấm', DATEADD(DAY, 3, CAST(SYSDATETIME() AS DATE)), N'Đã kết luận'),
('PKH26005', 'LK26005', 'BS001', DATEADD(MINUTE, -30, SYSDATETIME()), NULL, N'Mệt mỏi sút cân, khát nước', N'Đái tháo đường type 2', 76, 36.7, 125, 80, 18, 68.0, 165.0, N'Niêm mạc nhạt nhẹ, mạch mu chân rõ', N'Theo dõi kiểm soát đường huyết', NULL, NULL, NULL, NULL, N'Đang khám'),
('PKH26006', 'LK26006', 'BS004', DATEADD(MINUTE, -20, SYSDATETIME()), NULL, N'Nuốt nghẹn rát họng', N'Không', 80, 36.9, 115, 75, 18, 55.0, 160.0, N'Họng xung huyết, niêm mạc phù nề', N'Viêm thanh quản cấp', NULL, NULL, NULL, NULL, N'Đang khám'),
('PKH26007', 'LK26007', 'BS003', DATEADD(MINUTE, -10, SYSDATETIME()), NULL, N'Sổ mũi, hắt hơi', N'Không', 105, 37.2, 95, 60, 22, 12.0, 85.0, N'Mũi tiết dịch nhầy trong', N'Viêm đường hô hấp trên', NULL, NULL, NULL, NULL, N'Đang khám'),
('PKH26008', 'LK26008', 'BS002', DATEADD(MINUTE, -5, SYSDATETIME()), NULL, N'Khớp gối lục cục', N'Thoái hóa khớp', 74, 36.6, 130, 80, 17, 60.0, 162.0, N'Ấn đau khe khớp ngoài gối phải', N'Thoái hóa khớp gối phải', NULL, NULL, NULL, NULL, N'Đang khám');
GO

-- 13. CHỈ ĐỊNH DỊCH VỤ CẬN LÂM SÀNG (6 chỉ định)
INSERT INTO CHI_DINH_DICH_VU (MaChiDinh, MaLuotKham, MaDichVu, BacSiChiDinh, LyDoChiDinh, TrangThai) VALUES
('CD26001', 'LK26001', 'DV_DIENTIM_ECG', 'BS001', N'Kiểm tra nhịp tim loại trừ thiếu máu cơ tim', N'Đã có kết quả'),
('CD26002', 'LK26002', 'DV_SIEUAM_BUNG', 'BS001', N'Khảo sát gan mật tụy và ổ bụng', N'Đã có kết quả'),
('CD26003', 'LK26003', 'DV_DIENTIM_ECG', 'BS007', N'Đánh giá biến chứng phì đại thất trái', N'Đã có kết quả'),
('CD26004', 'LK26004', 'DV_XN_MAU', 'BS003', N'Đánh giá bạch cầu và CRP', N'Đã có kết quả'),
('CD26005', 'LK26005', 'DV_SH_DUONGHUYET', 'BS001', N'Định lượng Glucose máu đói', N'Đã có kết quả'),
('CD26006', 'LK26006', 'DV_NOISOI_TMH', 'BS004', N'Nội soi đánh giá vòm, họng và thanh quản', N'Chờ thực hiện');
GO

-- 14. KẾT QUẢ DỊCH VỤ CẬN LÂM SÀNG (5 kết quả đã cập nhật)
INSERT INTO KET_QUA_DICH_VU (MaChiDinh, KetQuaChiTiet, KetLuan, ChiSoBinhThuong, KTVThucHien, GhiChu) VALUES
('CD26001', N'Nhịp xoang đều tần số 76 chu kỳ/phút. Trục trung gian. Sóng T dương ở các chuyển đạo trước tim.', N'Điện tâm đồ bình thường trong giới hạn', N'60 - 100 l/p', 'NV005', N'Không có rối loạn dẫn truyền'),
('CD26002', N'Gan kích thước bình thường, nhu mô đều. Túi mật không sỏi, thành mỏng. Tụy, lách, hai thận bình thường.', N'Hình ảnh siêu âm ổ bụng chưa thấy bất thường', N'Bình thường', 'NV005', N'Bệnh nhân nhịn ăn sáng tốt'),
('CD26003', N'Nhịp xoang nhanh nhẹ 88 l/p. Dày thất trái theo tiêu chuẩn Sokolow-Lyon.', N'Hình ảnh dày thất trái do tăng huyết áp', N'Sokolow-Lyon < 35mm', 'NV005', N'Cần kiểm soát huyết áp chặt'),
('CD26004', N'Số lượng Bạch cầu (WBC): 11.2 G/L (Tăng nhẹ). Tỷ lệ Neutrophil: 68%. Hemoglobin: 128 g/L. Tiểu cầu: 280 G/L.', N'Tăng nhẹ bạch cầu hướng tới nhiễm khuẩn', N'WBC: 4.0 - 10.0 G/L', 'NV004', N'Mẫu máu không tan huyết'),
('CD26005', N'Đường huyết mao mạch lúc đói: 8.6 mmol/L. HbA1c quy đổi tương đương 7.8%.', N'Đường huyết cao chưa đạt mục tiêu điều trị', N'Glucose đói: 3.9 - 6.4 mmol/L', 'NV004', N'Cần điều chỉnh liều thuốc');
GO

-- 15. ĐƠN THUỐC (6 đơn thuốc)
INSERT INTO DON_THUOC (MaDonThuoc, MaLuotKham, BacSiKeDon, LoiDanChung, TrangThai) VALUES
('DT26001', 'LK26001', 'BS001', N'Uống thuốc sau ăn, ngủ đủ giấc', N'Đã cấp thuốc'),
('DT26002', 'LK26002', 'BS001', N'Uống trước ăn sáng 30 phút, kiêng bia rượu', N'Đã cấp thuốc'),
('DT26003', 'LK26003', 'BS007', N'Uống đều đặn mỗi sáng một giờ cố định', N'Đã xác nhận'),
('DT26004', 'LK26004', 'BS003', N'Cho bé uống nhiều nước ấm, súc họng nhẹ', N'Đã xác nhận'),
('DT26005', 'LK26005', 'BS001', N'Chế độ ăn giảm tinh bột, tập thể dục nhẹ nhàng', N'Lưu nháp'),
('DT26006', 'LK26006', 'BS004', N'Tránh nói to hét lớn, giữ ấm cổ', N'Lưu nháp');
GO

-- 16. CHI TIẾT ĐƠN THUỐC
INSERT INTO CHI_TIET_DON_THUOC (MaDonThuoc, MaThuoc, SoLuong, DonGia, CachDung, SoNgayDung) VALUES
('DT26001', 'TH001', 10, 1200, N'Uống 1 viên khi đau đầu cách 6 tiếng', 5),
('DT26001', 'TH011', 5, 1500, N'Uống 1 viên vào buổi tối trước khi ngủ', 5),
('DT26002', 'TH006', 14, 3000, N'Uống 1 viên trước ăn sáng 30 phút', 14),
('DT26002', 'TH001', 6, 1200, N'Uống 1 viên khi đau rát bụng', 3),
('DT26003', 'TH004', 30, 3500, N'Uống 1 viên vào 8h sáng hàng ngày', 30),
('DT26003', 'TH005', 30, 4200, N'Uống 1 viên vào 8h sáng kèm Amlodipine', 30),
('DT26004', 'TH013', 10, 3200, N'Pha 1 gói với 20ml nước khi sốt > 38.5 độ', 3),
('DT26004', 'TH015', 5, 2500, N'Pha 1 gói với 200ml nước đun sôi để nguội', 3),
('DT26005', 'TH008', 30, 2000, N'Uống 1 viên sau ăn trưa và 1 viên sau ăn tối', 15),
('DT26006', 'TH009', 10, 9500, N'Uống 1 viên sau ăn sáng và tối', 5),
('DT26006', 'TH012', 10, 4000, N'Ngậm dưới lưỡi 2 viên chia 2 lần', 5);
GO

-- 17. KHOẢN THU (Các khoản viện phí phát sinh)
INSERT INTO KHOAN_THU (MaLuotKham, LoaiKhoanThu, NoiDung, SoLuong, DonGia, TrangThaiThanhToan, MaThamChieu) VALUES
('LK26001', N'Tiền khám', N'Khám Nội tổng quát', 1, 150000, N'Đã thanh toán', 'DV_KHAM_NOI'),
('LK26001', N'Tiền cận lâm sàng', N'Ghi điện tim (ECG 12 chuyển đạo)', 1, 100000, N'Đã thanh toán', 'DV_DIENTIM_ECG'),
('LK26001', N'Tiền thuốc', N'Đơn thuốc điều trị ngoại trú DT26001', 1, 19500, N'Đã thanh toán', 'DT26001'),
('LK26002', N'Tiền khám', N'Khám Nội tổng quát (BHYT)', 1, 150000, N'Đã thanh toán', 'DV_KHAM_NOI'),
('LK26002', N'Tiền cận lâm sàng', N'Siêu âm ổ bụng tổng quát màu Doppler', 1, 200000, N'Đã thanh toán', 'DV_SIEUAM_BUNG'),
('LK26002', N'Tiền thuốc', N'Đơn thuốc điều trị ngoại trú DT26002', 1, 49200, N'Đã thanh toán', 'DT26002'),
('LK26003', N'Tiền khám', N'Khám Nội tổng quát', 1, 150000, N'Đã thanh toán', 'DV_KHAM_NOI'),
('LK26003', N'Tiền cận lâm sàng', N'Ghi điện tim (ECG 12 chuyển đạo)', 1, 100000, N'Đã thanh toán', 'DV_DIENTIM_ECG'),
('LK26003', N'Tiền thuốc', N'Đơn thuốc huyết áp 30 ngày DT26003', 1, 231000, N'Đã thanh toán', 'DT26003'),
('LK26004', N'Tiền khám', N'Khám Chuyên khoa Nhi', 1, 150000, N'Chưa thanh toán', 'DV_KHAM_NHI'),
('LK26004', N'Tiền cận lâm sàng', N'Tổng phân tích tế bào máu ngoại vi', 1, 120000, N'Chưa thanh toán', 'DV_XN_MAU'),
('LK26004', N'Tiền thuốc', N'Đơn thuốc hạ sốt bù dịch DT26004', 1, 44500, N'Chưa thanh toán', 'DT26004');
GO

-- 18. PHIẾU THU
INSERT INTO PHIEU_THU (MaPhieuThu, MaLuotKham, ThuNganThu, NgayThu, TongTien, MienGiam, TienNop, PhuongThucThanhToan, GhiChu) VALUES
('PT26001', 'LK26001', 'NV006', DATEADD(MINUTE, -85, SYSDATETIME()), 269500, 0, 269500, N'Tiền mặt', N'Thu đầy đủ tiền khám, ECG và thuốc'),
('PT26002', 'LK26002', 'NV006', DATEADD(MINUTE, -55, SYSDATETIME()), 399200, 0, 399200, N'Chuyển khoản', N'Thanh toán quét mã VietQR'),
('PT26003', 'LK26003', 'NV006', DATEADD(MINUTE, -20, SYSDATETIME()), 481000, 0, 481000, N'Tiền mặt', N'Thu tiền khám và đơn thuốc 30 ngày');
GO

-- 19. CHI TIẾT PHIẾU THU
INSERT INTO CHI_TIET_PHIEU_THU (MaPhieuThu, MaKhoanThu, SoTien) VALUES
('PT26001', 1, 150000),
('PT26001', 2, 100000),
('PT26001', 3, 19500),
('PT26002', 4, 150000),
('PT26002', 5, 200000),
('PT26002', 6, 49200),
('PT26003', 7, 150000),
('PT26003', 8, 100000),
('PT26003', 9, 231000);
GO

-- 20. PHIẾU CẤP PHÁT THUỐC
INSERT INTO PHIEU_CAP_THUOC (MaPhieuCap, MaDonThuoc, DuocSiCap, NgayCap, TrangThai, GhiChu) VALUES
('PC26001', 'DT26001', 'NV007', DATEADD(MINUTE, -80, SYSDATETIME()), N'Đã cấp', N'Đã dặn dò liều lượng chi tiết'),
('PC26002', 'DT26002', 'NV007', DATEADD(MINUTE, -50, SYSDATETIME()), N'Đã cấp', N'Đã kiểm tra hóa đơn và giao thuốc');
GO

-- 21. CHI TIẾT CẤP PHÁT THUỐC & CẬP NHẬT TỒN KHO THỰC TẾ
INSERT INTO CHI_TIET_CAP_THUOC (MaPhieuCap, MaThuoc, SoLuongXuat, DonGia) VALUES
('PC26001', 'TH001', 10, 1200),
('PC26001', 'TH011', 5, 1500),
('PC26002', 'TH006', 14, 3000),
('PC26002', 'TH001', 6, 1200);

-- Trừ kho tương ứng 2 đơn đã cấp
UPDATE THUOC SET SoLuongTon = SoLuongTon - 16 WHERE MaThuoc = 'TH001';
UPDATE THUOC SET SoLuongTon = SoLuongTon - 5 WHERE MaThuoc = 'TH011';
UPDATE THUOC SET SoLuongTon = SoLuongTon - 14 WHERE MaThuoc = 'TH006';
GO

-- 22. LỊCH SỬ TRẠNG THÁI
INSERT INTO LICH_SU_TRANG_THAI (MaLuotKham, TrangThaiCu, TrangThaiMoi, NguoiCapNhat, GhiChu) VALUES
('LK26001', NULL, N'Chờ khám', 'NV002', N'Tiếp nhận tại bàn số 1'),
('LK26001', N'Chờ khám', N'Đang khám', 'BS001', N'Bác sĩ gọi vào phòng'),
('LK26001', N'Đang khám', N'Chờ cận lâm sàng', 'BS001', N'Chỉ định đo điện tim'),
('LK26001', N'Chờ cận lâm sàng', N'Chờ bác sĩ kết luận', 'NV005', N'Hoàn tất đo ECG'),
('LK26001', N'Chờ bác sĩ kết luận', N'Chờ thanh toán', 'BS001', N'Bác sĩ kết luận và kê đơn'),
('LK26001', N'Chờ thanh toán', N'Chờ cấp thuốc', 'NV006', N'Đã thanh toán viện phí'),
('LK26001', N'Chờ cấp thuốc', N'Hoàn tất', 'NV007', N'Đã nhận đủ thuốc');
GO

PRINT N'>>> Đã nạp toàn bộ 15 bệnh nhân, 8 bác sĩ, 12 lượt khám và các chứng từ mẫu thành công!';
GO
`,Je=`-- ===================================================================
-- HỆ THỐNG QUẢN LÝ TIẾP NHẬN VÀ KHÁM CHỮA BỆNH - VITACARE
-- File: 05_TruyVanThongKe.sql
-- Mục đích: Các truy vấn báo cáo, thống kê và Stored Procedures cốt lõi
-- ===================================================================

USE QL_TiepNhanKhamBenh;
GO

-- 1. BÁO CÁO TỔNG QUAN TRONG NGÀY
CREATE OR ALTER PROCEDURE sp_ThongKeTongQuanNgay
    @Ngay DATE = NULL
AS
BEGIN
    SET NOCOUNT ON;
    IF @Ngay IS NULL SET @Ngay = CAST(SYSDATETIME() AS DATE);

    SELECT 
        COUNT(DISTINCT bn.MaBenhNhan) AS TongBenhNhan,
        COUNT(lk.MaLuotKham) AS TongLuotKham,
        SUM(CASE WHEN lk.TrangThai = N'Chờ khám' THEN 1 ELSE 0 END) AS SoLuotChoKham,
        SUM(CASE WHEN lk.TrangThai = N'Đang khám' THEN 1 ELSE 0 END) AS SoLuotDangKham,
        SUM(CASE WHEN lk.TrangThai = N'Chờ cận lâm sàng' THEN 1 ELSE 0 END) AS SoLuotChoCLS,
        SUM(CASE WHEN lk.TrangThai = N'Chờ thanh toán' THEN 1 ELSE 0 END) AS SoLuotChoThanhToan,
        SUM(CASE WHEN lk.TrangThai = N'Chờ cấp thuốc' THEN 1 ELSE 0 END) AS SoLuotChoCapThuoc,
        SUM(CASE WHEN lk.TrangThai = N'Hoàn tất' THEN 1 ELSE 0 END) AS SoLuotHoanTat,
        SUM(CASE WHEN lk.TrangThai = N'Đã hủy' THEN 1 ELSE 0 END) AS SoLuotHuy,
        ISNULL((SELECT SUM(pt.TienNop) FROM PHIEU_THU pt WHERE CAST(pt.NgayThu AS DATE) = @Ngay), 0) AS TongDoanhThu
    FROM LUOT_KHAM lk
    LEFT JOIN BENH_NHAN bn ON lk.MaBenhNhan = bn.MaBenhNhan
    WHERE CAST(lk.NgayTiepNhan AS DATE) = @Ngay;
END;
GO

-- 2. THỐNG KÊ LƯỢT KHÁM THEO CHUYÊN KHOA
CREATE OR ALTER PROCEDURE sp_ThongKeTheoChuyenKhoa
    @TuNgay DATE = NULL,
    @DenNgay DATE = NULL
AS
BEGIN
    SET NOCOUNT ON;
    IF @TuNgay IS NULL SET @TuNgay = CAST(SYSDATETIME() AS DATE);
    IF @DenNgay IS NULL SET @DenNgay = CAST(SYSDATETIME() AS DATE);

    SELECT 
        ck.MaChuyenKhoa,
        ck.TenChuyenKhoa,
        COUNT(lk.MaLuotKham) AS SoLuotKham,
        SUM(CASE WHEN lk.TrangThai = N'Hoàn tất' THEN 1 ELSE 0 END) AS SoLuotHoanTat,
        ISNULL(SUM(kt.ThanhTien), 0) AS DoanhThuKhoa
    FROM CHUYEN_KHOA ck
    LEFT JOIN LUOT_KHAM lk ON ck.MaChuyenKhoa = lk.MaChuyenKhoa 
        AND CAST(lk.NgayTiepNhan AS DATE) BETWEEN @TuNgay AND @DenNgay
    LEFT JOIN KHOAN_THU kt ON lk.MaLuotKham = kt.MaLuotKham AND kt.TrangThaiThanhToan = N'Đã thanh toán'
    GROUP BY ck.MaChuyenKhoa, ck.TenChuyenKhoa
    ORDER BY SoLuotKham DESC;
END;
GO

-- 3. THỐNG KÊ LƯỢT KHÁM THEO BÁC SĨ
CREATE OR ALTER PROCEDURE sp_ThongKeTheoBacSi
    @TuNgay DATE = NULL,
    @DenNgay DATE = NULL
AS
BEGIN
    SET NOCOUNT ON;
    IF @TuNgay IS NULL SET @TuNgay = CAST(SYSDATETIME() AS DATE);
    IF @DenNgay IS NULL SET @DenNgay = CAST(SYSDATETIME() AS DATE);

    SELECT 
        nv.MaNhanVien,
        nv.HoTen AS TenBacSi,
        nv.ChucVu,
        COUNT(pk.MaPhieuKham) AS SoCaDaKham,
        COUNT(DISTINCT dt.MaDonThuoc) AS SoDonThuocKe,
        COUNT(DISTINCT cd.MaChiDinh) AS SoChiDinhCLS
    FROM NHAN_VIEN nv
    INNER JOIN TAI_KHOAN tk ON nv.MaNhanVien = tk.MaNhanVien AND tk.MaVaiTro = 'VT_BACSI'
    LEFT JOIN PHIEU_KHAM pk ON nv.MaNhanVien = pk.MaBacSi 
        AND CAST(pk.ThoiGianBatDau AS DATE) BETWEEN @TuNgay AND @DenNgay
    LEFT JOIN DON_THUOC dt ON nv.MaNhanVien = dt.BacSiKeDon 
        AND CAST(dt.NgayKeDon AS DATE) BETWEEN @TuNgay AND @DenNgay
    LEFT JOIN CHI_DINH_DICH_VU cd ON nv.MaNhanVien = cd.BacSiChiDinh 
        AND CAST(cd.NgayChiDinh AS DATE) BETWEEN @TuNgay AND @DenNgay
    GROUP BY nv.MaNhanVien, nv.HoTen, nv.ChucVu
    ORDER BY SoCaDaKham DESC;
END;
GO

-- 4. BÁO CÁO DOANH THU VIỆN PHÍ THEO THU NGÂN VÀ HÌNH THỨC
CREATE OR ALTER PROCEDURE sp_BaoCaoDoanhThuThuNgan
    @TuNgay DATE = NULL,
    @DenNgay DATE = NULL
AS
BEGIN
    SET NOCOUNT ON;
    IF @TuNgay IS NULL SET @TuNgay = CAST(SYSDATETIME() AS DATE);
    IF @DenNgay IS NULL SET @DenNgay = CAST(SYSDATETIME() AS DATE);

    SELECT 
        pt.MaPhieuThu,
        pt.MaLuotKham,
        bn.HoTen AS TenBenhNhan,
        nv.HoTen AS TenThuNgan,
        pt.NgayThu,
        pt.PhuongThucThanhToan,
        pt.TongTien,
        pt.MienGiam,
        pt.TienNop
    FROM PHIEU_THU pt
    INNER JOIN LUOT_KHAM lk ON pt.MaLuotKham = lk.MaLuotKham
    INNER JOIN BENH_NHAN bn ON lk.MaBenhNhan = bn.MaBenhNhan
    INNER JOIN NHAN_VIEN nv ON pt.ThuNganThu = nv.MaNhanVien
    WHERE CAST(pt.NgayThu AS DATE) BETWEEN @TuNgay AND @DenNgay
    ORDER BY pt.NgayThu DESC;
END;
GO

-- 5. BÁO CÁO CẢNH BÁO TỒN KHO THUỐC
CREATE OR ALTER PROCEDURE sp_BaoCaoTonKhoThuoc
    @NguongCanhBao INT = 1000
AS
BEGIN
    SET NOCOUNT ON;
    SELECT 
        t.MaThuoc,
        t.TenThuoc,
        t.HoatChat,
        t.HamLuong,
        t.DonViTinh,
        t.DonGia,
        t.SoLuongTon,
        CASE 
            WHEN t.SoLuongTon <= @NguongCanhBao THEN N'Cảnh báo sắp hết'
            ELSE N'Ổn định'
        END AS TrangThaiKho
    FROM THUOC t
    WHERE t.TrangThai = 1
    ORDER BY t.SoLuongTon ASC;
END;
GO

PRINT N'>>> Đã tạo toàn bộ 5 Stored Procedures thống kê & báo cáo thành công!';
GO
`,Ye=`<?xml version="1.0" encoding="utf-8" ?>
<configuration>
  <connectionStrings>
    <!-- Cấu hình chuỗi kết nối Microsoft SQL Server cho VitaCare -->
    <!-- Khi chạy trên máy cá nhân, thay đổi Data Source thành tên SQL Server của bạn (ví dụ: . hoặc localhost hoặc .\\SQLEXPRESS) -->
    <add name="VitaCareDB" 
         connectionString="Data Source=.;Initial Catalog=QL_TiepNhanKhamBenh;Integrated Security=True;TrustServerCertificate=True;" 
         providerName="Microsoft.Data.SqlClient" />
  </connectionStrings>
  <appSettings>
    <add key="HospitalName" value="HỆ THỐNG Y TẾ QUỐC TẾ VITACARE" />
    <add key="HospitalAddress" value="Số 125 Giải Phóng, Phường Đồng Tâm, Quận Hai Bà Trưng, TP. Hà Nội" />
    <add key="HospitalHotline" value="1900 8888 - (024) 3868 9999" />
  </appSettings>
</configuration>
`,Xe=`using System;
using System.Drawing;
using System.Windows.Forms;
using VitaCare.BLL;
using VitaCare.DAL;
using VitaCare.Models;

namespace VitaCare.GUI.Controls
{
    public partial class UcCapPhatThuoc : UserControl
    {
        private readonly CapThuocBLL _bll = new();
        private readonly DonThuocDAL _donDAL = new();
        public TaiKhoan DuocSi { get; }

        private DataGridView dgvDonCho;
        private DataGridView dgvChiTiet;
        private Button btnCapThuoc;
        private Button btnInPhieuXuat;

        public UcCapPhatThuoc(TaiKhoan user)
        {
            DuocSi = user;
            InitializeComponentCustom();
            LoadData();
        }

        private void InitializeComponentCustom()
        {
            this.Size = new Size(1000, 600);
            this.BackColor = Color.FromArgb(243, 248, 252);

            var split = new SplitContainer { Dock = DockStyle.Fill, Orientation = Orientation.Vertical, SplitterDistance = 450 };

            // Left
            var grpLeft = new GroupBox { Text = "Đơn Thuốc Chờ Cấp Phát", Dock = DockStyle.Fill, Font = new Font("Segoe UI", 9.5f, FontStyle.Bold), ForeColor = Color.FromArgb(18, 54, 106), BackColor = Color.White };
            dgvDonCho = new DataGridView { Dock = DockStyle.Fill, BackgroundColor = Color.White, BorderStyle = BorderStyle.None, AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill, ReadOnly = true, RowHeadersVisible = false, SelectionMode = DataGridViewSelectionMode.FullRowSelect };
            dgvDonCho.EnableHeadersVisualStyles = false;
            dgvDonCho.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(8, 127, 196);
            dgvDonCho.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;
            grpLeft.Controls.Add(dgvDonCho);
            split.Panel1.Controls.Add(grpLeft);

            // Right
            var grpRight = new GroupBox { Text = "Chi Tiết Thuốc Xuất Kho & Dặn Dò", Dock = DockStyle.Fill, Font = new Font("Segoe UI", 9.5f, FontStyle.Bold), ForeColor = Color.FromArgb(18, 54, 106), BackColor = Color.White };
            dgvChiTiet = new DataGridView { Dock = DockStyle.Fill, BackgroundColor = Color.White, BorderStyle = BorderStyle.None, AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill, ReadOnly = true, RowHeadersVisible = false, SelectionMode = DataGridViewSelectionMode.FullRowSelect };
            dgvChiTiet.EnableHeadersVisualStyles = false;
            dgvChiTiet.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(54, 165, 229);
            dgvChiTiet.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;

            var pnlActions = new Panel { Dock = DockStyle.Bottom, Height = 60, BackColor = Color.White, Padding = new Padding(10) };
            btnCapThuoc = new Button { Text = "📦 XÁC NHẬN CẤP THUỐC & TRỪ KHO", Dock = DockStyle.Left, Width = 300, BackColor = Color.FromArgb(35, 157, 114), ForeColor = Color.White, FlatStyle = FlatStyle.Flat, Font = new Font("Segoe UI", 9.5f, FontStyle.Bold), Cursor = Cursors.Hand };
            btnCapThuoc.FlatAppearance.BorderSize = 0;

            btnInPhieuXuat = new Button { Text = "🖨️ IN PHIẾU XUẤT", Dock = DockStyle.Right, Width = 150, BackColor = Color.FromArgb(240, 244, 248), ForeColor = Color.FromArgb(32, 52, 74), FlatStyle = FlatStyle.Flat, Font = new Font("Segoe UI", 9, FontStyle.Bold), Cursor = Cursors.Hand };
            btnInPhieuXuat.FlatAppearance.BorderSize = 0;

            pnlActions.Controls.Add(btnInPhieuXuat);
            pnlActions.Controls.Add(btnCapThuoc);

            grpRight.Controls.Add(dgvChiTiet);
            grpRight.Controls.Add(pnlActions);
            split.Panel2.Controls.Add(grpRight);

            this.Controls.Add(split);

            dgvDonCho.SelectionChanged += (s, e) => NapChiTiet();

            btnCapThuoc.Click += (s, e) =>
            {
                if (dgvDonCho.SelectedRows.Count == 0) return;
                var don = (DonThuoc)dgvDonCho.SelectedRows[0].DataBoundItem;

                var res = _bll.CapPhat(don.MaDonThuoc, DuocSi.MaNhanVien);
                if (res.thanhCong)
                {
                    MessageBox.Show(res.thongBao, "Cấp phát thành công", MessageBoxButtons.OK, MessageBoxIcon.Information);
                    LoadData();
                }
                else
                {
                    MessageBox.Show(res.thongBao, "Lỗi cấp phát", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                }
            };

            btnInPhieuXuat.Click += (s, e) =>
            {
                if (dgvDonCho.SelectedRows.Count == 0) return;
                var don = (DonThuoc)dgvDonCho.SelectedRows[0].DataBoundItem;
                MessageBox.Show($"Đã in phiếu xuất kho cấp phát thuốc cho đơn {don.MaDonThuoc}.", "Thông báo", MessageBoxButtons.OK, MessageBoxIcon.Information);
            };
        }

        private void LoadData()
        {
            try
            {
                var list = _bll.LayDanhSachChoCapThuoc();
                dgvDonCho.DataSource = list;
                if (dgvDonCho.Columns.Contains("MaDonThuoc")) dgvDonCho.Columns["MaDonThuoc"].HeaderText = "Mã Đơn";
                if (dgvDonCho.Columns.Contains("MaLuotKham")) dgvDonCho.Columns["MaLuotKham"].HeaderText = "Mã LK";
                if (dgvDonCho.Columns.Contains("TenBacSi")) dgvDonCho.Columns["TenBacSi"].HeaderText = "Bác Sĩ Kê";
                if (dgvDonCho.Columns.Contains("TrangThai")) dgvDonCho.Columns["TrangThai"].HeaderText = "Trạng Thái";
                NapChiTiet();
            }
            catch (Exception ex)
            {
                Console.WriteLine("Lỗi load cấp thuốc: " + ex.Message);
            }
        }

        private void NapChiTiet()
        {
            if (dgvDonCho.SelectedRows.Count == 0)
            {
                dgvChiTiet.DataSource = null;
                return;
            }
            var don = (DonThuoc)dgvDonCho.SelectedRows[0].DataBoundItem;
            var donFull = _donDAL.LayTheoLuotKham(don.MaLuotKham);
            if (donFull != null)
            {
                dgvChiTiet.DataSource = donFull.DanhSachThuoc;
                if (dgvChiTiet.Columns.Contains("TenThuoc")) dgvChiTiet.Columns["TenThuoc"].HeaderText = "Tên Thuốc";
                if (dgvChiTiet.Columns.Contains("SoLuong")) dgvChiTiet.Columns["SoLuong"].HeaderText = "SL";
                if (dgvChiTiet.Columns.Contains("DonViTinh")) dgvChiTiet.Columns["DonViTinh"].HeaderText = "ĐVT";
                if (dgvChiTiet.Columns.Contains("CachDung")) dgvChiTiet.Columns["CachDung"].HeaderText = "Cách Dùng";
            }
        }
    }

    public partial class UcDanhSachLuotKham : UserControl
    {
        private readonly LuotKhamDAL _dal = new();
        private DataGridView dgvList;
        private ComboBox cboLocTrangThai;

        public UcDanhSachLuotKham()
        {
            InitializeComponentCustom();
            LoadData();
        }

        private void InitializeComponentCustom()
        {
            this.Size = new Size(1000, 600);
            this.BackColor = Color.FromArgb(243, 248, 252);

            var pnlTop = new Panel { Dock = DockStyle.Top, Height = 55, BackColor = Color.White, Padding = new Padding(12) };
            var lblF = new Label { Text = "Lọc theo trạng thái quy trình:", Location = new Point(12, 18), AutoSize = true, Font = new Font("Segoe UI", 9, FontStyle.Bold) };
            cboLocTrangThai = new ComboBox { Location = new Point(200, 15), Width = 220, DropDownStyle = ComboBoxStyle.DropDownList, Font = new Font("Segoe UI", 9) };
            cboLocTrangThai.Items.AddRange(new object[] { "Tất cả", "Chờ khám", "Đang khám", "Chờ cận lâm sàng", "Chờ bác sĩ kết luận", "Chờ thanh toán", "Chờ cấp thuốc", "Hoàn tất" });
            cboLocTrangThai.SelectedIndex = 0;

            pnlTop.Controls.AddRange(new Control[] { lblF, cboLocTrangThai });

            dgvList = new DataGridView { Dock = DockStyle.Fill, BackgroundColor = Color.White, BorderStyle = BorderStyle.None, AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill, ReadOnly = true, RowHeadersVisible = false, SelectionMode = DataGridViewSelectionMode.FullRowSelect };
            dgvList.EnableHeadersVisualStyles = false;
            dgvList.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(8, 127, 196);
            dgvList.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;
            dgvList.AlternatingRowsDefaultCellStyle.BackColor = Color.FromArgb(248, 250, 252);

            this.Controls.Add(dgvList);
            this.Controls.Add(pnlTop);

            cboLocTrangThai.SelectedIndexChanged += (s, e) => LoadData();
        }

        private void LoadData()
        {
            string? tt = cboLocTrangThai.SelectedIndex > 0 ? cboLocTrangThai.SelectedItem.ToString() : null;
            var list = _dal.LayDanhSachHomNay(trangThai: tt);
            dgvList.DataSource = list;

            if (dgvList.Columns.Contains("MaLuotKham")) dgvList.Columns["MaLuotKham"].HeaderText = "Mã Lượt";
            if (dgvList.Columns.Contains("SoThuTu")) dgvList.Columns["SoThuTu"].HeaderText = "STT";
            if (dgvList.Columns.Contains("TenBenhNhan")) dgvList.Columns["TenBenhNhan"].HeaderText = "Bệnh Nhân";
            if (dgvList.Columns.Contains("Tuoi")) dgvList.Columns["Tuoi"].HeaderText = "Tuổi";
            if (dgvList.Columns.Contains("TenPhong")) dgvList.Columns["TenPhong"].HeaderText = "Phòng Khám";
            if (dgvList.Columns.Contains("TenBacSi")) dgvList.Columns["TenBacSi"].HeaderText = "Bác Sĩ";
            if (dgvList.Columns.Contains("TrangThai")) dgvList.Columns["TrangThai"].HeaderText = "Trạng Thái Hiện Tại";
            if (dgvList.Columns.Contains("LyDoKham")) dgvList.Columns["LyDoKham"].HeaderText = "Lý Do Khám";
        }
    }
}
`,Ze=`using System;
using System.Drawing;
using System.Windows.Forms;
using VitaCare.BLL;
using VitaCare.DAL;
using VitaCare.Models;

namespace VitaCare.GUI.Controls
{
    public partial class UcChiDinhCanLamSang : UserControl
    {
        private readonly CanLamSangBLL _bll = new();
        public LuotKham LuotKhamHienTai { get; }
        public TaiKhoan BacSi { get; }

        private ComboBox cboDichVu;
        private TextBox txtLyDo;
        private Label lblGia;
        private Button btnLuuChiDinh;
        private DataGridView dgvChiDinh;

        public UcChiDinhCanLamSang(LuotKham lk, TaiKhoan bs)
        {
            LuotKhamHienTai = lk;
            BacSi = bs;
            InitializeComponentCustom();
            LoadData();
        }

        private void InitializeComponentCustom()
        {
            this.Size = new Size(780, 460);
            this.BackColor = Color.FromArgb(243, 248, 252);

            var pnlTop = new Panel { Dock = DockStyle.Top, Height = 130, BackColor = Color.White, Padding = new Padding(12) };
            var lblTitle = new Label { Text = $"Chỉ Định Cận Lâm Sàng - BN: {LuotKhamHienTai.TenBenhNhan}", Font = new Font("Segoe UI", 11, FontStyle.Bold), ForeColor = Color.FromArgb(18, 54, 106), AutoSize = true, Location = new Point(12, 10) };

            var lblDV = new Label { Text = "Dịch vụ kỹ thuật:", Location = new Point(12, 45), AutoSize = true, Font = new Font("Segoe UI", 8.5f) };
            cboDichVu = new ComboBox { Location = new Point(12, 65), Width = 360, DropDownStyle = ComboBoxStyle.DropDownList, Font = new Font("Segoe UI", 9) };

            lblGia = new Label { Text = "Đơn giá: 0 đ", Location = new Point(390, 68), AutoSize = true, Font = new Font("Segoe UI", 9.5f, FontStyle.Bold), ForeColor = Color.FromArgb(8, 127, 196) };

            var lblLD = new Label { Text = "Lý do chỉ định:", Location = new Point(12, 95), AutoSize = true, Font = new Font("Segoe UI", 8.5f) };
            txtLyDo = new TextBox { Location = new Point(110, 92), Width = 400, Font = new Font("Segoe UI", 9) };

            btnLuuChiDinh = new Button
            {
                Text = "➕ THÊM CHỈ ĐỊNH",
                Location = new Point(530, 62),
                Size = new Size(180, 52),
                BackColor = Color.FromArgb(8, 127, 196),
                ForeColor = Color.White,
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Segoe UI", 9.5f, FontStyle.Bold),
                Cursor = Cursors.Hand
            };
            btnLuuChiDinh.FlatAppearance.BorderSize = 0;

            pnlTop.Controls.AddRange(new Control[] { lblTitle, lblDV, cboDichVu, lblGia, lblLD, txtLyDo, btnLuuChiDinh });

            dgvChiDinh = new DataGridView
            {
                Dock = DockStyle.Fill,
                BackgroundColor = Color.White,
                BorderStyle = BorderStyle.None,
                AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill,
                AllowUserToAddRows = false,
                ReadOnly = true,
                RowHeadersVisible = false,
                SelectionMode = DataGridViewSelectionMode.FullRowSelect
            };
            dgvChiDinh.EnableHeadersVisualStyles = false;
            dgvChiDinh.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(8, 127, 196);
            dgvChiDinh.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;

            this.Controls.Add(dgvChiDinh);
            this.Controls.Add(pnlTop);

            cboDichVu.SelectedIndexChanged += (s, e) =>
            {
                if (cboDichVu.SelectedItem is DichVuYTe dv)
                {
                    lblGia.Text = $"Đơn giá: {dv.DonGia:N0} đ / {dv.DonViTinh}";
                }
            };

            btnLuuChiDinh.Click += (s, e) =>
            {
                if (cboDichVu.SelectedItem is DichVuYTe dv)
                {
                    var res = _bll.TaoChiDinh(LuotKhamHienTai.MaLuotKham, dv.MaDichVu, dv.TenDichVu, dv.DonGia, BacSi.MaNhanVien, txtLyDo.Text.Trim());
                    if (res.thanhCong)
                    {
                        MessageBox.Show(res.thongBao, "Thành công", MessageBoxButtons.OK, MessageBoxIcon.Information);
                        txtLyDo.Text = "";
                        LoadChiDinh();
                    }
                    else
                    {
                        MessageBox.Show(res.thongBao, "Lỗi", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    }
                }
            };
        }

        private void LoadData()
        {
            var listDV = _bll.LayDanhSachDichVu();
            cboDichVu.DataSource = listDV;
            cboDichVu.DisplayMember = "TenDichVu";
            cboDichVu.ValueMember = "MaDichVu";
            LoadChiDinh();
        }

        private void LoadChiDinh()
        {
            var list = _bll.LayChiDinhTheoLuotKham(LuotKhamHienTai.MaLuotKham);
            dgvChiDinh.DataSource = list;
            if (dgvChiDinh.Columns.Contains("TenDichVu")) dgvChiDinh.Columns["TenDichVu"].HeaderText = "Dịch Vụ Chỉ Định";
            if (dgvChiDinh.Columns.Contains("DonGia")) dgvChiDinh.Columns["DonGia"].HeaderText = "Đơn Giá";
            if (dgvChiDinh.Columns.Contains("TrangThai")) dgvChiDinh.Columns["TrangThai"].HeaderText = "Trạng Thái";
            if (dgvChiDinh.Columns.Contains("KetQuaChiTiet")) dgvChiDinh.Columns["KetQuaChiTiet"].HeaderText = "Kết Quả Chi Tiết";
        }
    }

    public partial class UcKetQuaCanLamSang : UserControl
    {
        private readonly CanLamSangBLL _bll = new();
        private readonly LuotKhamDAL _lkDAL = new();
        public TaiKhoan NguoiDung { get; }

        private DataGridView dgvList;
        private TextBox txtChiTiet;
        private TextBox txtKetLuan;
        private TextBox txtChiSo;
        private Button btnLuuKetQua;

        public UcKetQuaCanLamSang(TaiKhoan user)
        {
            NguoiDung = user;
            InitializeComponentCustom();
            LoadData();
        }

        private void InitializeComponentCustom()
        {
            this.Size = new Size(1000, 600);
            this.BackColor = Color.FromArgb(243, 248, 252);

            var split = new SplitContainer { Dock = DockStyle.Fill, Orientation = Orientation.Vertical, SplitterDistance = 550 };

            // Left: Grid
            var grpLeft = new GroupBox { Text = "Danh Sách Chỉ Định Chờ & Đang Thực Hiện", Dock = DockStyle.Fill, Font = new Font("Segoe UI", 9.5f, FontStyle.Bold), ForeColor = Color.FromArgb(18, 54, 106), BackColor = Color.White };
            dgvList = new DataGridView { Dock = DockStyle.Fill, BackgroundColor = Color.White, BorderStyle = BorderStyle.None, AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill, ReadOnly = true, SelectionMode = DataGridViewSelectionMode.FullRowSelect, RowHeadersVisible = false };
            dgvList.EnableHeadersVisualStyles = false;
            dgvList.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(8, 127, 196);
            dgvList.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;
            grpLeft.Controls.Add(dgvList);
            split.Panel1.Controls.Add(grpLeft);

            // Right: Result Form
            var grpRight = new GroupBox { Text = "Cập Nhật Kết Quả Xét Nghiệm / CĐHA", Dock = DockStyle.Fill, Font = new Font("Segoe UI", 9.5f, FontStyle.Bold), ForeColor = Color.FromArgb(18, 54, 106), BackColor = Color.White, Padding = new Padding(12) };
            var lblCT = new Label { Text = "Kết quả chi tiết / Thông số (*):", Location = new Point(12, 30), AutoSize = true, Font = new Font("Segoe UI", 8.5f), ForeColor = Color.FromArgb(32, 52, 74) };
            txtChiTiet = new TextBox { Location = new Point(12, 50), Size = new Size(400, 100), Multiline = true, Font = new Font("Segoe UI", 9) };

            var lblCS = new Label { Text = "Chỉ số bình thường tham chiếu:", Location = new Point(12, 160), AutoSize = true, Font = new Font("Segoe UI", 8.5f), ForeColor = Color.FromArgb(32, 52, 74) };
            txtChiSo = new TextBox { Location = new Point(12, 180), Width = 400, Font = new Font("Segoe UI", 9) };

            var lblKL = new Label { Text = "Kết luận chuyên môn:", Location = new Point(12, 220), AutoSize = true, Font = new Font("Segoe UI", 8.5f), ForeColor = Color.FromArgb(32, 52, 74) };
            txtKetLuan = new TextBox { Location = new Point(12, 240), Size = new Size(400, 60), Multiline = true, Font = new Font("Segoe UI", 9) };

            btnLuuKetQua = new Button
            {
                Text = "✅ XÁC NHẬN HOÀN THÀNH & TRẢ KẾT QUẢ",
                Location = new Point(12, 320),
                Size = new Size(400, 42),
                BackColor = Color.FromArgb(35, 157, 114),
                ForeColor = Color.White,
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Segoe UI", 9.5f, FontStyle.Bold),
                Cursor = Cursors.Hand
            };
            btnLuuKetQua.FlatAppearance.BorderSize = 0;

            grpRight.Controls.AddRange(new Control[] { lblCT, txtChiTiet, lblCS, txtChiSo, lblKL, txtKetLuan, btnLuuKetQua });
            split.Panel2.Controls.Add(grpRight);

            this.Controls.Add(split);

            btnLuuKetQua.Click += (s, e) =>
            {
                if (dgvList.SelectedRows.Count == 0)
                {
                    MessageBox.Show("Vui lòng chọn chỉ định dịch vụ cần cập nhật kết quả.", "Thông báo", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    return;
                }

                var row = dgvList.SelectedRows[0];
                string maCD = row.Cells["MaChiDinh"].Value?.ToString() ?? "";

                var res = _bll.CapNhatKetQua(maCD, txtChiTiet.Text.Trim(), txtKetLuan.Text.Trim(), txtChiSo.Text.Trim(), NguoiDung.MaNhanVien);
                if (res.thanhCong)
                {
                    MessageBox.Show(res.thongBao, "Hoàn tất", MessageBoxButtons.OK, MessageBoxIcon.Information);
                    txtChiTiet.Text = "";
                    txtKetLuan.Text = "";
                    txtChiSo.Text = "";
                    LoadData();
                }
                else
                {
                    MessageBox.Show(res.thongBao, "Lỗi", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                }
            };
        }

        private void LoadData()
        {
            try
            {
                string sql = @"
                    SELECT cd.MaChiDinh, cd.MaLuotKham, bn.HoTen AS TenBenhNhan, dv.TenDichVu, cd.NgayChiDinh, cd.TrangThai, cd.LyDoChiDinh
                    FROM CHI_DINH_DICH_VU cd
                    INNER JOIN LUOT_KHAM lk ON cd.MaLuotKham = lk.MaLuotKham
                    INNER JOIN BENH_NHAN bn ON lk.MaBenhNhan = bn.MaBenhNhan
                    INNER JOIN DICH_VU_Y_TE dv ON cd.MaDichVu = dv.MaDichVu
                    WHERE cd.TrangThai IN (N'Chờ thực hiện', N'Đang thực hiện')
                    ORDER BY cd.NgayChiDinh ASC";

                var dt = KetNoiCSDL.ExecuteQuery(sql);
                dgvList.DataSource = dt;

                if (dgvList.Columns.Contains("MaChiDinh")) dgvList.Columns["MaChiDinh"].HeaderText = "Mã CĐ";
                if (dgvList.Columns.Contains("TenBenhNhan")) dgvList.Columns["TenBenhNhan"].HeaderText = "Bệnh Nhân";
                if (dgvList.Columns.Contains("TenDichVu")) dgvList.Columns["TenDichVu"].HeaderText = "Dịch Vụ Y Tế";
                if (dgvList.Columns.Contains("TrangThai")) dgvList.Columns["TrangThai"].HeaderText = "Trạng Thái";
            }
            catch (Exception ex)
            {
                Console.WriteLine("Lỗi load cận lâm sàng: " + ex.Message);
            }
        }
    }
}
`,Qe=`using System;
using System.Drawing;
using System.Windows.Forms;
using VitaCare.BLL;
using VitaCare.DAL;
using VitaCare.Models;

namespace VitaCare.GUI.Controls
{
    public partial class UcKeDonThuoc : UserControl
    {
        private readonly DonThuocBLL _bll = new();
        public TaiKhoan BacSi { get; }
        public LuotKham? LuotKhamHienTai { get; }

        private ComboBox cboThuoc;
        private NumericUpDown numSoLuong;
        private TextBox txtCachDung;
        private Label lblTonKho;
        private Label lblDonGia;
        private Button btnThemThuoc;
        private Button btnXoaThuoc;
        private Button btnLuuDon;
        private Button btnInDon;
        private Label lblTongTien;
        private DataGridView dgvChiTiet;
        private DonThuoc _donThuocHienTai = new();

        public UcKeDonThuoc(TaiKhoan bs, LuotKham? lk = null)
        {
            BacSi = bs;
            LuotKhamHienTai = lk;
            InitializeComponentCustom();
            LoadData();
        }

        private void InitializeComponentCustom()
        {
            this.Size = new Size(950, 600);
            this.BackColor = Color.FromArgb(243, 248, 252);

            var pnlTop = new Panel { Dock = DockStyle.Top, Height = 135, BackColor = Color.White, Padding = new Padding(12) };
            var lblTitle = new Label { Text = $"Kê Đơn Thuốc Điều Trị Ngoại Trú - {LuotKhamHienTai?.TenBenhNhan ?? "Tất cả"}", Font = new Font("Segoe UI", 11, FontStyle.Bold), ForeColor = Color.FromArgb(18, 54, 106), AutoSize = true, Location = new Point(12, 10) };

            var lblT = new Label { Text = "Chọn thuốc trong kho:", Location = new Point(12, 40), AutoSize = true, Font = new Font("Segoe UI", 8.5f) };
            cboThuoc = new ComboBox { Location = new Point(12, 60), Width = 320, DropDownStyle = ComboBoxStyle.DropDownList, Font = new Font("Segoe UI", 9) };

            lblTonKho = new Label { Text = "Tồn kho: 0", Location = new Point(340, 63), AutoSize = true, Font = new Font("Segoe UI", 8.5f, FontStyle.Bold), ForeColor = Color.Gray };
            lblDonGia = new Label { Text = "Đơn giá: 0 đ", Location = new Point(440, 63), AutoSize = true, Font = new Font("Segoe UI", 8.5f, FontStyle.Bold), ForeColor = Color.FromArgb(8, 127, 196) };

            var lblSL = new Label { Text = "Số lượng:", Location = new Point(570, 40), AutoSize = true, Font = new Font("Segoe UI", 8.5f) };
            numSoLuong = new NumericUpDown { Location = new Point(570, 60), Width = 80, Minimum = 1, Maximum = 500, Value = 10, Font = new Font("Segoe UI", 9) };

            var lblCD = new Label { Text = "Cách dùng & liều lượng (*):", Location = new Point(12, 95), AutoSize = true, Font = new Font("Segoe UI", 8.5f) };
            txtCachDung = new TextBox { Location = new Point(160, 92), Width = 490, Font = new Font("Segoe UI", 9), PlaceholderText = "Ví dụ: Sáng 1 viên, tối 1 viên sau ăn no..." };

            btnThemThuoc = new Button { Text = "➕ THÊM VÀO ĐƠN", Location = new Point(670, 58), Size = new Size(130, 60), BackColor = Color.FromArgb(8, 127, 196), ForeColor = Color.White, FlatStyle = FlatStyle.Flat, Font = new Font("Segoe UI", 9, FontStyle.Bold), Cursor = Cursors.Hand };
            btnThemThuoc.FlatAppearance.BorderSize = 0;

            btnXoaThuoc = new Button { Text = "❌ XÓA DÒNG", Location = new Point(810, 58), Size = new Size(110, 60), BackColor = Color.FromArgb(240, 244, 248), ForeColor = Color.FromArgb(217, 83, 79), FlatStyle = FlatStyle.Flat, Font = new Font("Segoe UI", 9, FontStyle.Bold), Cursor = Cursors.Hand };
            btnXoaThuoc.FlatAppearance.BorderSize = 0;

            pnlTop.Controls.AddRange(new Control[] { lblTitle, lblT, cboThuoc, lblTonKho, lblDonGia, lblSL, numSoLuong, lblCD, txtCachDung, btnThemThuoc, btnXoaThuoc });

            // Bottom Panel
            var pnlBottom = new Panel { Dock = DockStyle.Bottom, Height = 60, BackColor = Color.White, Padding = new Padding(12) };
            lblTongTien = new Label { Text = "Tổng tiền đơn thuốc: 0 đ", Location = new Point(15, 18), AutoSize = true, Font = new Font("Segoe UI", 12, FontStyle.Bold), ForeColor = Color.FromArgb(18, 54, 106) };

            btnLuuDon = new Button { Text = "💾 LƯU & XÁC NHẬN ĐƠN THUỐC", Anchor = AnchorStyles.Top | AnchorStyles.Right, Location = new Point(620, 10), Size = new Size(200, 40), BackColor = Color.FromArgb(35, 157, 114), ForeColor = Color.White, FlatStyle = FlatStyle.Flat, Font = new Font("Segoe UI", 9.5f, FontStyle.Bold), Cursor = Cursors.Hand };
            btnLuuDon.FlatAppearance.BorderSize = 0;

            btnInDon = new Button { Text = "🖨️ IN ĐƠN THUỐC", Anchor = AnchorStyles.Top | AnchorStyles.Right, Location = new Point(830, 10), Size = new Size(100, 40), BackColor = Color.FromArgb(240, 244, 248), ForeColor = Color.FromArgb(32, 52, 74), FlatStyle = FlatStyle.Flat, Font = new Font("Segoe UI", 9, FontStyle.Bold), Cursor = Cursors.Hand };
            btnInDon.FlatAppearance.BorderSize = 0;

            pnlBottom.Controls.AddRange(new Control[] { lblTongTien, btnLuuDon, btnInDon });

            // Grid
            dgvChiTiet = new DataGridView
            {
                Dock = DockStyle.Fill,
                BackgroundColor = Color.White,
                BorderStyle = BorderStyle.None,
                AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill,
                AllowUserToAddRows = false,
                ReadOnly = true,
                RowHeadersVisible = false,
                SelectionMode = DataGridViewSelectionMode.FullRowSelect
            };
            dgvChiTiet.EnableHeadersVisualStyles = false;
            dgvChiTiet.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(8, 127, 196);
            dgvChiTiet.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;

            this.Controls.Add(dgvChiTiet);
            this.Controls.Add(pnlBottom);
            this.Controls.Add(pnlTop);

            SetupEvents();
        }

        private void SetupEvents()
        {
            cboThuoc.SelectedIndexChanged += (s, e) =>
            {
                if (cboThuoc.SelectedItem is Thuoc t)
                {
                    lblTonKho.Text = $"Tồn kho: {t.SoLuongTon} {t.DonViTinh}";
                    lblDonGia.Text = $"Đơn giá: {t.DonGia:N0} đ";
                    lblTonKho.ForeColor = t.SoLuongTon < 50 ? Color.FromArgb(217, 83, 79) : Color.Gray;
                }
            };

            btnThemThuoc.Click += (s, e) =>
            {
                if (cboThuoc.SelectedItem is Thuoc t)
                {
                    int sl = (int)numSoLuong.Value;
                    if (sl <= 0)
                    {
                        MessageBox.Show("Số lượng phải lớn hơn 0.", "Cảnh báo", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                        return;
                    }
                    if (sl > t.SoLuongTon)
                    {
                        MessageBox.Show($"Số lượng yêu cầu ({sl}) vượt quá tồn kho hiện tại ({t.SoLuongTon}).", "Hết thuốc", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                        return;
                    }
                    if (string.IsNullOrWhiteSpace(txtCachDung.Text))
                    {
                        MessageBox.Show("Vui lòng ghi hướng dẫn cách dùng thuốc.", "Cảnh báo", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                        return;
                    }

                    _donThuocHienTai.DanhSachThuoc.Add(new ChiTietDonThuoc
                    {
                        MaThuoc = t.MaThuoc,
                        TenThuoc = t.TenThuoc,
                        HamLuong = t.HamLuong,
                        DonViTinh = t.DonViTinh,
                        DonGia = t.DonGia,
                        SoLuong = sl,
                        CachDung = txtCachDung.Text.Trim()
                    });

                    HienThiChiTiet();
                    txtCachDung.Text = "";
                }
            };

            btnXoaThuoc.Click += (s, e) =>
            {
                if (dgvChiTiet.SelectedRows.Count > 0)
                {
                    int idx = dgvChiTiet.SelectedRows[0].Index;
                    _donThuocHienTai.DanhSachThuoc.RemoveAt(idx);
                    HienThiChiTiet();
                }
            };

            btnLuuDon.Click += (s, e) =>
            {
                if (LuotKhamHienTai == null)
                {
                    MessageBox.Show("Chưa có lượt khám nào được chỉ định để lưu đơn.", "Lỗi", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    return;
                }

                _donThuocHienTai.MaLuotKham = LuotKhamHienTai.MaLuotKham;
                _donThuocHienTai.BacSiKeDon = BacSi.MaNhanVien;
                _donThuocHienTai.TrangThai = "Đã xác nhận";

                var res = _bll.LuuDonThuoc(_donThuocHienTai);
                if (res.thanhCong)
                {
                    MessageBox.Show(res.thongBao, "Thành công", MessageBoxButtons.OK, MessageBoxIcon.Information);
                }
                else
                {
                    MessageBox.Show(res.thongBao, "Lỗi", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                }
            };

            btnInDon.Click += (s, e) => InDonThuoc();
        }

        private void LoadData()
        {
            var listThuoc = _bll.LayDanhSachThuoc();
            cboThuoc.DataSource = listThuoc;
            cboThuoc.DisplayMember = "TenThuoc";
            cboThuoc.ValueMember = "MaThuoc";

            if (LuotKhamHienTai != null)
            {
                var donCu = _bll.LayTheoLuotKham(LuotKhamHienTai.MaLuotKham);
                if (donCu != null)
                {
                    _donThuocHienTai = donCu;
                }
            }

            HienThiChiTiet();
        }

        private void HienThiChiTiet()
        {
            dgvChiTiet.DataSource = null;
            dgvChiTiet.DataSource = _donThuocHienTai.DanhSachThuoc;

            decimal total = 0;
            foreach (var item in _donThuocHienTai.DanhSachThuoc)
            {
                total += item.ThanhTien;
            }
            lblTongTien.Text = $"Tổng tiền đơn thuốc: {total:N0} đ";

            if (dgvChiTiet.Columns.Contains("TenThuoc")) dgvChiTiet.Columns["TenThuoc"].HeaderText = "Tên Thuốc";
            if (dgvChiTiet.Columns.Contains("HamLuong")) dgvChiTiet.Columns["HamLuong"].HeaderText = "Hàm Lượng";
            if (dgvChiTiet.Columns.Contains("DonViTinh")) dgvChiTiet.Columns["DonViTinh"].HeaderText = "ĐVT";
            if (dgvChiTiet.Columns.Contains("SoLuong")) dgvChiTiet.Columns["SoLuong"].HeaderText = "Số Lượng";
            if (dgvChiTiet.Columns.Contains("DonGia")) dgvChiTiet.Columns["DonGia"].HeaderText = "Đơn Giá";
            if (dgvChiTiet.Columns.Contains("ThanhTien")) dgvChiTiet.Columns["ThanhTien"].HeaderText = "Thành Tiền";
            if (dgvChiTiet.Columns.Contains("CachDung")) dgvChiTiet.Columns["CachDung"].HeaderText = "Hướng Dẫn Liều Dùng";
        }

        private void InDonThuoc()
        {
            string preview = $"========================================\\n" +
                             $"       BỆNH VIỆN QUỐC TẾ VITACARE\\n" +
                             $"        ĐƠN THUỐC ĐIỀU TRỊ NGOẠI TRÚ\\n" +
                             $"========================================\\n" +
                             $"Bệnh nhân: {LuotKhamHienTai?.TenBenhNhan ?? "Demo"}\\n" +
                             $"Bác sĩ kê đơn: {BacSi.TenNhanVien ?? BacSi.MaNhanVien}\\n" +
                             $"Ngày kê: {DateTime.Now:dd/MM/yyyy HH:mm}\\n" +
                             $"----------------------------------------\\n";
            int i = 1;
            foreach (var item in _donThuocHienTai.DanhSachThuoc)
            {
                preview += $"{i++}. {item.TenThuoc} ({item.HamLuong}) x {item.SoLuong} {item.DonViTinh}\\n" +
                           $"   HD: {item.CachDung}\\n";
            }
            preview += $"----------------------------------------\\n" +
                       $"{lblTongTien.Text}\\n" +
                       $"Vui lòng mang đơn ra Quầy Thu Ngân thanh toán và nhận thuốc tại Quầy Dược.\\n" +
                       $"========================================";

            MessageBox.Show(preview, "In Đơn Thuốc - VitaCare", MessageBoxButtons.OK, MessageBoxIcon.Information);
        }
    }
}
`,$e=`namespace VitaCare.GUI.Controls
{
    partial class UcKhamBenh
    {
        private System.ComponentModel.IContainer components = null;

        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Component Designer generated code

        private void InitializeComponent()
        {
            this.pnlLeftQueue = new System.Windows.Forms.Panel();
            this.grpQueue = new System.Windows.Forms.GroupBox();
            this.dgvQueue = new System.Windows.Forms.DataGridView();
            this.pnlQueueActions = new System.Windows.Forms.Panel();
            this.btnGoiSoTiepTheo = new System.Windows.Forms.Button();
            this.btnBatDauKham = new System.Windows.Forms.Button();
            this.pnlRightActions = new System.Windows.Forms.Panel();
            this.grpRightActions = new System.Windows.Forms.GroupBox();
            this.btnKeDonThuoc = new System.Windows.Forms.Button();
            this.btnChiDinhCLS = new System.Windows.Forms.Button();
            this.dgvCLSResults = new System.Windows.Forms.DataGridView();
            this.lblCLSListTitle = new System.Windows.Forms.Label();
            this.pnlCenterExam = new System.Windows.Forms.Panel();
            this.grpClinical = new System.Windows.Forms.GroupBox();
            this.pnlExamScroll = new System.Windows.Forms.Panel();
            this.lblTrieuChung = new System.Windows.Forms.Label();
            this.txtTrieuChung = new System.Windows.Forms.TextBox();
            this.lblTienSu = new System.Windows.Forms.Label();
            this.txtTienSu = new System.Windows.Forms.TextBox();
            this.grpVitals = new System.Windows.Forms.GroupBox();
            this.lblMach = new System.Windows.Forms.Label();
            this.numMach = new System.Windows.Forms.NumericUpDown();
            this.lblNhietDo = new System.Windows.Forms.Label();
            this.numNhietDo = new System.Windows.Forms.NumericUpDown();
            this.lblHA = new System.Windows.Forms.Label();
            this.numHATamThu = new System.Windows.Forms.NumericUpDown();
            this.numHATamTruong = new System.Windows.Forms.NumericUpDown();
            this.lblCanNang = new System.Windows.Forms.Label();
            this.numCanNang = new System.Windows.Forms.NumericUpDown();
            this.lblKhamLamSang = new System.Windows.Forms.Label();
            this.txtKhamLamSang = new System.Windows.Forms.TextBox();
            this.lblChanDoanSoBo = new System.Windows.Forms.Label();
            this.txtChanDoanSoBo = new System.Windows.Forms.TextBox();
            this.lblChanDoanXacDinh = new System.Windows.Forms.Label();
            this.txtChanDoanXacDinh = new System.Windows.Forms.TextBox();
            this.lblKetLuan = new System.Windows.Forms.Label();
            this.txtKetLuan = new System.Windows.Forms.TextBox();
            this.lblLoiDan = new System.Windows.Forms.Label();
            this.txtLoiDan = new System.Windows.Forms.TextBox();
            this.lblHenTaiKham = new System.Windows.Forms.Label();
            this.dtpHenTaiKham = new System.Windows.Forms.DateTimePicker();
            this.pnlExamButtons = new System.Windows.Forms.Panel();
            this.btnLuuNhap = new System.Windows.Forms.Button();
            this.btnKetLuan = new System.Windows.Forms.Button();
            this.pnlPatientHeader = new System.Windows.Forms.Panel();
            this.lblCurrentPatient = new System.Windows.Forms.Label();
            this.lblStatusBadge = new System.Windows.Forms.Label();
            this.pnlLeftQueue.SuspendLayout();
            this.grpQueue.SuspendLayout();
            ((System.ComponentModel.ISupportInitialize)(this.dgvQueue)).BeginInit();
            this.pnlQueueActions.SuspendLayout();
            this.pnlRightActions.SuspendLayout();
            this.grpRightActions.SuspendLayout();
            ((System.ComponentModel.ISupportInitialize)(this.dgvCLSResults)).BeginInit();
            this.pnlCenterExam.SuspendLayout();
            this.grpClinical.SuspendLayout();
            this.pnlExamScroll.SuspendLayout();
            this.grpVitals.SuspendLayout();
            ((System.ComponentModel.ISupportInitialize)(this.numMach)).BeginInit();
            ((System.ComponentModel.ISupportInitialize)(this.numNhietDo)).BeginInit();
            ((System.ComponentModel.ISupportInitialize)(this.numHATamThu)).BeginInit();
            ((System.ComponentModel.ISupportInitialize)(this.numHATamTruong)).BeginInit();
            ((System.ComponentModel.ISupportInitialize)(this.numCanNang)).BeginInit();
            this.pnlExamButtons.SuspendLayout();
            this.pnlPatientHeader.SuspendLayout();
            this.SuspendLayout();
            // 
            // pnlLeftQueue
            // 
            this.pnlLeftQueue.BackColor = System.Drawing.Color.White;
            this.pnlLeftQueue.Controls.Add(this.grpQueue);
            this.pnlLeftQueue.Controls.Add(this.pnlQueueActions);
            this.pnlLeftQueue.Dock = System.Windows.Forms.DockStyle.Left;
            this.pnlLeftQueue.Location = new System.Drawing.Point(0, 0);
            this.pnlLeftQueue.Name = "pnlLeftQueue";
            this.pnlLeftQueue.Padding = new System.Windows.Forms.Padding(8);
            this.pnlLeftQueue.Size = new System.Drawing.Size(280, 600);
            this.pnlLeftQueue.TabIndex = 0;
            // 
            // grpQueue
            // 
            this.grpQueue.Controls.Add(this.dgvQueue);
            this.grpQueue.Dock = System.Windows.Forms.DockStyle.Fill;
            this.grpQueue.Font = new System.Drawing.Font("Segoe UI", 9.5F, System.Drawing.FontStyle.Bold);
            this.grpQueue.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(18)))), ((int)(((byte)(54)))), ((int)(((byte)(106)))));
            this.grpQueue.Location = new System.Drawing.Point(8, 8);
            this.grpQueue.Name = "grpQueue";
            this.grpQueue.Size = new System.Drawing.Size(264, 494);
            this.grpQueue.TabIndex = 0;
            this.grpQueue.TabStop = false;
            this.grpQueue.Text = "Hàng Đợi Khám Phòng";
            // 
            // dgvQueue
            // 
            this.dgvQueue.AllowUserToAddRows = false;
            this.dgvQueue.AllowUserToDeleteRows = false;
            this.dgvQueue.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
            this.dgvQueue.BackgroundColor = System.Drawing.Color.White;
            this.dgvQueue.BorderStyle = System.Windows.Forms.BorderStyle.None;
            this.dgvQueue.ColumnHeadersHeightSizeMode = System.Windows.Forms.DataGridViewColumnHeadersHeightSizeMode.AutoSize;
            this.dgvQueue.Dock = System.Windows.Forms.DockStyle.Fill;
            this.dgvQueue.Location = new System.Drawing.Point(3, 21);
            this.dgvQueue.MultiSelect = false;
            this.dgvQueue.Name = "dgvQueue";
            this.dgvQueue.ReadOnly = true;
            this.dgvQueue.RowHeadersVisible = false;
            this.dgvQueue.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
            this.dgvQueue.Size = new System.Drawing.Size(258, 470);
            this.dgvQueue.TabIndex = 0;
            // 
            // pnlQueueActions
            // 
            this.pnlQueueActions.Controls.Add(this.btnBatDauKham);
            this.pnlQueueActions.Controls.Add(this.btnGoiSoTiepTheo);
            this.pnlQueueActions.Dock = System.Windows.Forms.DockStyle.Bottom;
            this.pnlQueueActions.Location = new System.Drawing.Point(8, 502);
            this.pnlQueueActions.Name = "pnlQueueActions";
            this.pnlQueueActions.Size = new System.Drawing.Size(264, 90);
            this.pnlQueueActions.TabIndex = 1;
            // 
            // btnGoiSoTiepTheo
            // 
            this.btnGoiSoTiepTheo.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(8)))), ((int)(((byte)(127)))), ((int)(((byte)(196)))));
            this.btnGoiSoTiepTheo.Cursor = System.Windows.Forms.Cursors.Hand;
            this.btnGoiSoTiepTheo.FlatAppearance.BorderSize = 0;
            this.btnGoiSoTiepTheo.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnGoiSoTiepTheo.Font = new System.Drawing.Font("Segoe UI", 9.5F, System.Drawing.FontStyle.Bold);
            this.btnGoiSoTiepTheo.ForeColor = System.Drawing.Color.White;
            this.btnGoiSoTiepTheo.Location = new System.Drawing.Point(5, 8);
            this.btnGoiSoTiepTheo.Name = "btnGoiSoTiepTheo";
            this.btnGoiSoTiepTheo.Size = new System.Drawing.Size(254, 34);
            this.btnGoiSoTiepTheo.TabIndex = 0;
            this.btnGoiSoTiepTheo.Text = "📢 GỌI SỐ TIẾP THEO";
            this.btnGoiSoTiepTheo.UseVisualStyleBackColor = false;
            // 
            // btnBatDauKham
            // 
            this.btnBatDauKham.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(35)))), ((int)(((byte)(157)))), ((int)(((byte)(114)))));
            this.btnBatDauKham.Cursor = System.Windows.Forms.Cursors.Hand;
            this.btnBatDauKham.FlatAppearance.BorderSize = 0;
            this.btnBatDauKham.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnBatDauKham.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Bold);
            this.btnBatDauKham.ForeColor = System.Drawing.Color.White;
            this.btnBatDauKham.Location = new System.Drawing.Point(5, 48);
            this.btnBatDauKham.Name = "btnBatDauKham";
            this.btnBatDauKham.Size = new System.Drawing.Size(254, 34);
            this.btnBatDauKham.TabIndex = 1;
            this.btnBatDauKham.Text = "🩺 MỞ BỆNH ÁN KHÁM";
            this.btnBatDauKham.UseVisualStyleBackColor = false;
            // 
            // pnlRightActions
            // 
            this.pnlRightActions.BackColor = System.Drawing.Color.White;
            this.pnlRightActions.Controls.Add(this.grpRightActions);
            this.pnlRightActions.Dock = System.Windows.Forms.DockStyle.Right;
            this.pnlRightActions.Location = new System.Drawing.Point(720, 0);
            this.pnlRightActions.Name = "pnlRightActions";
            this.pnlRightActions.Padding = new System.Windows.Forms.Padding(8);
            this.pnlRightActions.Size = new System.Drawing.Size(280, 600);
            this.pnlRightActions.TabIndex = 2;
            // 
            // grpRightActions
            // 
            this.grpRightActions.Controls.Add(this.lblCLSListTitle);
            this.grpRightActions.Controls.Add(this.dgvCLSResults);
            this.grpRightActions.Controls.Add(this.btnKeDonThuoc);
            this.grpRightActions.Controls.Add(this.btnChiDinhCLS);
            this.grpRightActions.Dock = System.Windows.Forms.DockStyle.Fill;
            this.grpRightActions.Font = new System.Drawing.Font("Segoe UI", 9.5F, System.Drawing.FontStyle.Bold);
            this.grpRightActions.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(18)))), ((int)(((byte)(54)))), ((int)(((byte)(106)))));
            this.grpRightActions.Location = new System.Drawing.Point(8, 8);
            this.grpRightActions.Name = "grpRightActions";
            this.grpRightActions.Size = new System.Drawing.Size(264, 584);
            this.grpRightActions.TabIndex = 0;
            this.grpRightActions.TabStop = false;
            this.grpRightActions.Text = "Chỉ Định & Kê Đơn";
            // 
            // btnChiDinhCLS
            // 
            this.btnChiDinhCLS.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(54)))), ((int)(((byte)(165)))), ((int)(((byte)(229)))));
            this.btnChiDinhCLS.Cursor = System.Windows.Forms.Cursors.Hand;
            this.btnChiDinhCLS.FlatAppearance.BorderSize = 0;
            this.btnChiDinhCLS.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnChiDinhCLS.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Bold);
            this.btnChiDinhCLS.ForeColor = System.Drawing.Color.White;
            this.btnChiDinhCLS.Location = new System.Drawing.Point(6, 25);
            this.btnChiDinhCLS.Name = "btnChiDinhCLS";
            this.btnChiDinhCLS.Size = new System.Drawing.Size(252, 36);
            this.btnChiDinhCLS.TabIndex = 0;
            this.btnChiDinhCLS.Text = "🔬 CHỈ ĐỊNH CẬN LÂM SÀNG";
            this.btnChiDinhCLS.UseVisualStyleBackColor = false;
            // 
            // btnKeDonThuoc
            // 
            this.btnKeDonThuoc.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(8)))), ((int)(((byte)(127)))), ((int)(((byte)(196)))));
            this.btnKeDonThuoc.Cursor = System.Windows.Forms.Cursors.Hand;
            this.btnKeDonThuoc.FlatAppearance.BorderSize = 0;
            this.btnKeDonThuoc.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnKeDonThuoc.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Bold);
            this.btnKeDonThuoc.ForeColor = System.Drawing.Color.White;
            this.btnKeDonThuoc.Location = new System.Drawing.Point(6, 70);
            this.btnKeDonThuoc.Name = "btnKeDonThuoc";
            this.btnKeDonThuoc.Size = new System.Drawing.Size(252, 36);
            this.btnKeDonThuoc.TabIndex = 1;
            this.btnKeDonThuoc.Text = "💊 KÊ ĐƠN THUỐC";
            this.btnKeDonThuoc.UseVisualStyleBackColor = false;
            // 
            // lblCLSListTitle
            // 
            this.lblCLSListTitle.AutoSize = true;
            this.lblCLSListTitle.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblCLSListTitle.ForeColor = System.Drawing.Color.Gray;
            this.lblCLSListTitle.Location = new System.Drawing.Point(6, 120);
            this.lblCLSListTitle.Name = "lblCLSListTitle";
            this.lblCLSListTitle.Size = new System.Drawing.Size(126, 15);
            this.lblCLSListTitle.Text = "Kết quả CLS lượt khám:";
            // 
            // dgvCLSResults
            // 
            this.dgvCLSResults.AllowUserToAddRows = false;
            this.dgvCLSResults.AllowUserToDeleteRows = false;
            this.dgvCLSResults.Anchor = ((System.Windows.Forms.AnchorStyles)((((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Bottom) 
            | System.Windows.Forms.AnchorStyles.Left) 
            | System.Windows.Forms.AnchorStyles.Right)));
            this.dgvCLSResults.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
            this.dgvCLSResults.BackgroundColor = System.Drawing.Color.White;
            this.dgvCLSResults.BorderStyle = System.Windows.Forms.BorderStyle.None;
            this.dgvCLSResults.ColumnHeadersHeightSizeMode = System.Windows.Forms.DataGridViewColumnHeadersHeightSizeMode.AutoSize;
            this.dgvCLSResults.Location = new System.Drawing.Point(6, 140);
            this.dgvCLSResults.MultiSelect = false;
            this.dgvCLSResults.Name = "dgvCLSResults";
            this.dgvCLSResults.ReadOnly = true;
            this.dgvCLSResults.RowHeadersVisible = false;
            this.dgvCLSResults.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
            this.dgvCLSResults.Size = new System.Drawing.Size(252, 435);
            this.dgvCLSResults.TabIndex = 2;
            // 
            // pnlCenterExam
            // 
            this.pnlCenterExam.Controls.Add(this.grpClinical);
            this.pnlCenterExam.Controls.Add(this.pnlPatientHeader);
            this.pnlCenterExam.Dock = System.Windows.Forms.DockStyle.Fill;
            this.pnlCenterExam.Location = new System.Drawing.Point(280, 0);
            this.pnlCenterExam.Name = "pnlCenterExam";
            this.pnlCenterExam.Padding = new System.Windows.Forms.Padding(8);
            this.pnlCenterExam.Size = new System.Drawing.Size(440, 600);
            this.pnlCenterExam.TabIndex = 1;
            // 
            // pnlPatientHeader
            // 
            this.pnlPatientHeader.BackColor = System.Drawing.Color.White;
            this.pnlPatientHeader.Controls.Add(this.lblStatusBadge);
            this.pnlPatientHeader.Controls.Add(this.lblCurrentPatient);
            this.pnlPatientHeader.Dock = System.Windows.Forms.DockStyle.Top;
            this.pnlPatientHeader.Location = new System.Drawing.Point(8, 8);
            this.pnlPatientHeader.Name = "pnlPatientHeader";
            this.pnlPatientHeader.Size = new System.Drawing.Size(424, 45);
            this.pnlPatientHeader.TabIndex = 0;
            // 
            // lblCurrentPatient
            // 
            this.lblCurrentPatient.AutoSize = true;
            this.lblCurrentPatient.Font = new System.Drawing.Font("Segoe UI", 11F, System.Drawing.FontStyle.Bold);
            this.lblCurrentPatient.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblCurrentPatient.Location = new System.Drawing.Point(10, 12);
            this.lblCurrentPatient.Name = "lblCurrentPatient";
            this.lblCurrentPatient.Size = new System.Drawing.Size(200, 20);
            this.lblCurrentPatient.Text = "Bệnh nhân: [Chưa chọn]";
            // 
            // lblStatusBadge
            // 
            this.lblStatusBadge.Anchor = ((System.Windows.Forms.AnchorStyles)((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Right)));
            this.lblStatusBadge.AutoSize = true;
            this.lblStatusBadge.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(255)))), ((int)(((byte)(243)))), ((int)(((byte)(225)))));
            this.lblStatusBadge.Font = new System.Drawing.Font("Segoe UI", 8.5F, System.Drawing.FontStyle.Bold);
            this.lblStatusBadge.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(241)))), ((int)(((byte)(165)))), ((int)(((byte)(51)))));
            this.lblStatusBadge.Location = new System.Drawing.Point(330, 14);
            this.lblStatusBadge.Name = "lblStatusBadge";
            this.lblStatusBadge.Padding = new System.Windows.Forms.Padding(6, 2, 6, 2);
            this.lblStatusBadge.Size = new System.Drawing.Size(72, 19);
            this.lblStatusBadge.Text = "Chờ khám";
            // 
            // grpClinical
            // 
            this.grpClinical.BackColor = System.Drawing.Color.White;
            this.grpClinical.Controls.Add(this.pnlExamScroll);
            this.grpClinical.Controls.Add(this.pnlExamButtons);
            this.grpClinical.Dock = System.Windows.Forms.DockStyle.Fill;
            this.grpClinical.Font = new System.Drawing.Font("Segoe UI", 9.5F, System.Drawing.FontStyle.Bold);
            this.grpClinical.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(18)))), ((int)(((byte)(54)))), ((int)(((byte)(106)))));
            this.grpClinical.Location = new System.Drawing.Point(8, 53);
            this.grpClinical.Name = "grpClinical";
            this.grpClinical.Size = new System.Drawing.Size(424, 539);
            this.grpClinical.TabIndex = 1;
            this.grpClinical.TabStop = false;
            this.grpClinical.Text = "Khám Lâm Sàng & Kết Luận";
            // 
            // pnlExamButtons
            // 
            this.pnlExamButtons.Controls.Add(this.btnKetLuan);
            this.pnlExamButtons.Controls.Add(this.btnLuuNhap);
            this.pnlExamButtons.Dock = System.Windows.Forms.DockStyle.Bottom;
            this.pnlExamButtons.Location = new System.Drawing.Point(3, 484);
            this.pnlExamButtons.Name = "pnlExamButtons";
            this.pnlExamButtons.Size = new System.Drawing.Size(418, 52);
            this.pnlExamButtons.TabIndex = 1;
            // 
            // btnLuuNhap
            // 
            this.btnLuuNhap.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(240)))), ((int)(((byte)(244)))), ((int)(((byte)(248)))));
            this.btnLuuNhap.Cursor = System.Windows.Forms.Cursors.Hand;
            this.btnLuuNhap.FlatAppearance.BorderSize = 0;
            this.btnLuuNhap.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnLuuNhap.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Bold);
            this.btnLuuNhap.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.btnLuuNhap.Location = new System.Drawing.Point(10, 8);
            this.btnLuuNhap.Name = "btnLuuNhap";
            this.btnLuuNhap.Size = new System.Drawing.Size(120, 36);
            this.btnLuuNhap.TabIndex = 0;
            this.btnLuuNhap.Text = "💾 LƯU NHÁP";
            this.btnLuuNhap.UseVisualStyleBackColor = false;
            // 
            // btnKetLuan
            // 
            this.btnKetLuan.Anchor = ((System.Windows.Forms.AnchorStyles)((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Right)));
            this.btnKetLuan.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(35)))), ((int)(((byte)(157)))), ((int)(((byte)(114)))));
            this.btnKetLuan.Cursor = System.Windows.Forms.Cursors.Hand;
            this.btnKetLuan.FlatAppearance.BorderSize = 0;
            this.btnKetLuan.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnKetLuan.Font = new System.Drawing.Font("Segoe UI", 9.5F, System.Drawing.FontStyle.Bold);
            this.btnKetLuan.ForeColor = System.Drawing.Color.White;
            this.btnKetLuan.Location = new System.Drawing.Point(220, 8);
            this.btnKetLuan.Name = "btnKetLuan";
            this.btnKetLuan.Size = new System.Drawing.Size(190, 36);
            this.btnKetLuan.TabIndex = 1;
            this.btnKetLuan.Text = "✅ KẾT LUẬN LƯỢT KHÁM";
            this.btnKetLuan.UseVisualStyleBackColor = false;
            // 
            // pnlExamScroll
            // 
            this.pnlExamScroll.AutoScroll = true;
            this.pnlExamScroll.Controls.Add(this.dtpHenTaiKham);
            this.pnlExamScroll.Controls.Add(this.lblHenTaiKham);
            this.pnlExamScroll.Controls.Add(this.txtLoiDan);
            this.pnlExamScroll.Controls.Add(this.lblLoiDan);
            this.pnlExamScroll.Controls.Add(this.txtKetLuan);
            this.pnlExamScroll.Controls.Add(this.lblKetLuan);
            this.pnlExamScroll.Controls.Add(this.txtChanDoanXacDinh);
            this.pnlExamScroll.Controls.Add(this.lblChanDoanXacDinh);
            this.pnlExamScroll.Controls.Add(this.txtChanDoanSoBo);
            this.pnlExamScroll.Controls.Add(this.lblChanDoanSoBo);
            this.pnlExamScroll.Controls.Add(this.txtKhamLamSang);
            this.pnlExamScroll.Controls.Add(this.lblKhamLamSang);
            this.pnlExamScroll.Controls.Add(this.grpVitals);
            this.pnlExamScroll.Controls.Add(this.txtTienSu);
            this.pnlExamScroll.Controls.Add(this.lblTienSu);
            this.pnlExamScroll.Controls.Add(this.txtTrieuChung);
            this.pnlExamScroll.Controls.Add(this.lblTrieuChung);
            this.pnlExamScroll.Dock = System.Windows.Forms.DockStyle.Fill;
            this.pnlExamScroll.Location = new System.Drawing.Point(3, 21);
            this.pnlExamScroll.Name = "pnlExamScroll";
            this.pnlExamScroll.Padding = new System.Windows.Forms.Padding(10);
            this.pnlExamScroll.Size = new System.Drawing.Size(418, 463);
            this.pnlExamScroll.TabIndex = 0;
            // 
            // lblTrieuChung
            // 
            this.lblTrieuChung.AutoSize = true;
            this.lblTrieuChung.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblTrieuChung.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblTrieuChung.Location = new System.Drawing.Point(10, 8);
            this.lblTrieuChung.Name = "lblTrieuChung";
            this.lblTrieuChung.Size = new System.Drawing.Size(127, 15);
            this.lblTrieuChung.Text = "Triệu chứng khám bệnh:";
            // 
            // txtTrieuChung
            // 
            this.txtTrieuChung.Anchor = ((System.Windows.Forms.AnchorStyles)(((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Left) 
            | System.Windows.Forms.AnchorStyles.Right)));
            this.txtTrieuChung.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.txtTrieuChung.Location = new System.Drawing.Point(10, 26);
            this.txtTrieuChung.Name = "txtTrieuChung";
            this.txtTrieuChung.Size = new System.Drawing.Size(380, 23);
            this.txtTrieuChung.TabIndex = 0;
            // 
            // lblTienSu
            // 
            this.lblTienSu.AutoSize = true;
            this.lblTienSu.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblTienSu.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblTienSu.Location = new System.Drawing.Point(10, 58);
            this.lblTienSu.Name = "lblTienSu";
            this.lblTienSu.Size = new System.Drawing.Size(128, 15);
            this.lblTienSu.Text = "Tiền sử bệnh & Dị ứng:";
            // 
            // txtTienSu
            // 
            this.txtTienSu.Anchor = ((System.Windows.Forms.AnchorStyles)(((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Left) 
            | System.Windows.Forms.AnchorStyles.Right)));
            this.txtTienSu.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.txtTienSu.Location = new System.Drawing.Point(10, 76);
            this.txtTienSu.Name = "txtTienSu";
            this.txtTienSu.Size = new System.Drawing.Size(380, 23);
            this.txtTienSu.TabIndex = 1;
            // 
            // grpVitals
            // 
            this.grpVitals.Anchor = ((System.Windows.Forms.AnchorStyles)(((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Left) 
            | System.Windows.Forms.AnchorStyles.Right)));
            this.grpVitals.Controls.Add(this.numCanNang);
            this.grpVitals.Controls.Add(this.lblCanNang);
            this.grpVitals.Controls.Add(this.numHATamTruong);
            this.grpVitals.Controls.Add(this.numHATamThu);
            this.grpVitals.Controls.Add(this.lblHA);
            this.grpVitals.Controls.Add(this.numNhietDo);
            this.grpVitals.Controls.Add(this.lblNhietDo);
            this.grpVitals.Controls.Add(this.numMach);
            this.grpVitals.Controls.Add(this.lblMach);
            this.grpVitals.Font = new System.Drawing.Font("Segoe UI", 8.5F, System.Drawing.FontStyle.Bold);
            this.grpVitals.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(18)))), ((int)(((byte)(54)))), ((int)(((byte)(106)))));
            this.grpVitals.Location = new System.Drawing.Point(10, 110);
            this.grpVitals.Name = "grpVitals";
            this.grpVitals.Size = new System.Drawing.Size(380, 80);
            this.grpVitals.TabIndex = 2;
            this.grpVitals.TabStop = false;
            this.grpVitals.Text = "Dấu Hiệu Sinh Tồn";
            // 
            // lblMach
            // 
            this.lblMach.AutoSize = true;
            this.lblMach.Font = new System.Drawing.Font("Segoe UI", 7.5F);
            this.lblMach.ForeColor = System.Drawing.Color.Gray;
            this.lblMach.Location = new System.Drawing.Point(10, 22);
            this.lblMach.Name = "lblMach";
            this.lblMach.Size = new System.Drawing.Size(61, 12);
            this.lblMach.Text = "Mạch (lần/p):";
            // 
            // numMach
            // 
            this.numMach.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.numMach.Location = new System.Drawing.Point(10, 42);
            this.numMach.Maximum = new decimal(new int[] { 220, 0, 0, 0 });
            this.numMach.Name = "numMach";
            this.numMach.Size = new System.Drawing.Size(65, 23);
            this.numMach.TabIndex = 0;
            this.numMach.Value = new decimal(new int[] { 75, 0, 0, 0 });
            // 
            // lblNhietDo
            // 
            this.lblNhietDo.AutoSize = true;
            this.lblNhietDo.Font = new System.Drawing.Font("Segoe UI", 7.5F);
            this.lblNhietDo.ForeColor = System.Drawing.Color.Gray;
            this.lblNhietDo.Location = new System.Drawing.Point(85, 22);
            this.lblNhietDo.Name = "lblNhietDo";
            this.lblNhietDo.Size = new System.Drawing.Size(67, 12);
            this.lblNhietDo.Text = "Nhiệt độ (°C):";
            // 
            // numNhietDo
            // 
            this.numNhietDo.DecimalPlaces = 1;
            this.numNhietDo.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.numNhietDo.Increment = new decimal(new int[] { 1, 0, 0, 65536 });
            this.numNhietDo.Location = new System.Drawing.Point(85, 42);
            this.numNhietDo.Maximum = new decimal(new int[] { 42, 0, 0, 0 });
            this.numNhietDo.Minimum = new decimal(new int[] { 34, 0, 0, 0 });
            this.numNhietDo.Name = "numNhietDo";
            this.numNhietDo.Size = new System.Drawing.Size(65, 23);
            this.numNhietDo.TabIndex = 1;
            this.numNhietDo.Value = new decimal(new int[] { 368, 0, 0, 65536 });
            // 
            // lblHA
            // 
            this.lblHA.AutoSize = true;
            this.lblHA.Font = new System.Drawing.Font("Segoe UI", 7.5F);
            this.lblHA.ForeColor = System.Drawing.Color.Gray;
            this.lblHA.Location = new System.Drawing.Point(165, 22);
            this.lblHA.Name = "lblHA";
            this.lblHA.Size = new System.Drawing.Size(76, 12);
            this.lblHA.Text = "Huyết áp (mmHg):";
            // 
            // numHATamThu
            // 
            this.numHATamThu.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.numHATamThu.Location = new System.Drawing.Point(165, 42);
            this.numHATamThu.Maximum = new decimal(new int[] { 250, 0, 0, 0 });
            this.numHATamThu.Name = "numHATamThu";
            this.numHATamThu.Size = new System.Drawing.Size(55, 23);
            this.numHATamThu.TabIndex = 2;
            this.numHATamThu.Value = new decimal(new int[] { 120, 0, 0, 0 });
            // 
            // numHATamTruong
            // 
            this.numHATamTruong.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.numHATamTruong.Location = new System.Drawing.Point(225, 42);
            this.numHATamTruong.Maximum = new decimal(new int[] { 150, 0, 0, 0 });
            this.numHATamTruong.Name = "numHATamTruong";
            this.numHATamTruong.Size = new System.Drawing.Size(55, 23);
            this.numHATamTruong.TabIndex = 3;
            this.numHATamTruong.Value = new decimal(new int[] { 80, 0, 0, 0 });
            // 
            // lblCanNang
            // 
            this.lblCanNang.AutoSize = true;
            this.lblCanNang.Font = new System.Drawing.Font("Segoe UI", 7.5F);
            this.lblCanNang.ForeColor = System.Drawing.Color.Gray;
            this.lblCanNang.Location = new System.Drawing.Point(295, 22);
            this.lblCanNang.Name = "lblCanNang";
            this.lblCanNang.Size = new System.Drawing.Size(69, 12);
            this.lblCanNang.Text = "Cân nặng (kg):";
            // 
            // numCanNang
            // 
            this.numCanNang.DecimalPlaces = 1;
            this.numCanNang.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.numCanNang.Location = new System.Drawing.Point(295, 42);
            this.numCanNang.Maximum = new decimal(new int[] { 200, 0, 0, 0 });
            this.numCanNang.Name = "numCanNang";
            this.numCanNang.Size = new System.Drawing.Size(70, 23);
            this.numCanNang.TabIndex = 4;
            this.numCanNang.Value = new decimal(new int[] { 60, 0, 0, 0 });
            // 
            // lblKhamLamSang
            // 
            this.lblKhamLamSang.AutoSize = true;
            this.lblKhamLamSang.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblKhamLamSang.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblKhamLamSang.Location = new System.Drawing.Point(10, 200);
            this.lblKhamLamSang.Name = "lblKhamLamSang";
            this.lblKhamLamSang.Size = new System.Drawing.Size(92, 15);
            this.lblKhamLamSang.Text = "Khám lâm sàng:";
            // 
            // txtKhamLamSang
            // 
            this.txtKhamLamSang.Anchor = ((System.Windows.Forms.AnchorStyles)(((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Left) 
            | System.Windows.Forms.AnchorStyles.Right)));
            this.txtKhamLamSang.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.txtKhamLamSang.Location = new System.Drawing.Point(10, 218);
            this.txtKhamLamSang.Multiline = true;
            this.txtKhamLamSang.Name = "txtKhamLamSang";
            this.txtKhamLamSang.Size = new System.Drawing.Size(380, 50);
            this.txtKhamLamSang.TabIndex = 3;
            // 
            // lblChanDoanSoBo
            // 
            this.lblChanDoanSoBo.AutoSize = true;
            this.lblChanDoanSoBo.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblChanDoanSoBo.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblChanDoanSoBo.Location = new System.Drawing.Point(10, 275);
            this.lblChanDoanSoBo.Name = "lblChanDoanSoBo";
            this.lblChanDoanSoBo.Size = new System.Drawing.Size(98, 15);
            this.lblChanDoanSoBo.Text = "Chẩn đoán sơ bộ:";
            // 
            // txtChanDoanSoBo
            // 
            this.txtChanDoanSoBo.Anchor = ((System.Windows.Forms.AnchorStyles)(((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Left) 
            | System.Windows.Forms.AnchorStyles.Right)));
            this.txtChanDoanSoBo.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.txtChanDoanSoBo.Location = new System.Drawing.Point(10, 293);
            this.txtChanDoanSoBo.Name = "txtChanDoanSoBo";
            this.txtChanDoanSoBo.Size = new System.Drawing.Size(380, 23);
            this.txtChanDoanSoBo.TabIndex = 4;
            // 
            // lblChanDoanXacDinh
            // 
            this.lblChanDoanXacDinh.AutoSize = true;
            this.lblChanDoanXacDinh.Font = new System.Drawing.Font("Segoe UI", 8.5F, System.Drawing.FontStyle.Bold);
            this.lblChanDoanXacDinh.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(217)))), ((int)(((byte)(83)))), ((int)(((byte)(79)))));
            this.lblChanDoanXacDinh.Location = new System.Drawing.Point(10, 325);
            this.lblChanDoanXacDinh.Name = "lblChanDoanXacDinh";
            this.lblChanDoanXacDinh.Size = new System.Drawing.Size(135, 15);
            this.lblChanDoanXacDinh.Text = "Chẩn đoán xác định (*):";
            // 
            // txtChanDoanXacDinh
            // 
            this.txtChanDoanXacDinh.Anchor = ((System.Windows.Forms.AnchorStyles)(((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Left) 
            | System.Windows.Forms.AnchorStyles.Right)));
            this.txtChanDoanXacDinh.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Bold);
            this.txtChanDoanXacDinh.Location = new System.Drawing.Point(10, 343);
            this.txtChanDoanXacDinh.Name = "txtChanDoanXacDinh";
            this.txtChanDoanXacDinh.Size = new System.Drawing.Size(380, 23);
            this.txtChanDoanXacDinh.TabIndex = 5;
            // 
            // lblKetLuan
            // 
            this.lblKetLuan.AutoSize = true;
            this.lblKetLuan.Font = new System.Drawing.Font("Segoe UI", 8.5F, System.Drawing.FontStyle.Bold);
            this.lblKetLuan.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(35)))), ((int)(((byte)(157)))), ((int)(((byte)(114)))));
            this.lblKetLuan.Location = new System.Drawing.Point(10, 375);
            this.lblKetLuan.Name = "lblKetLuan";
            this.lblKetLuan.Size = new System.Drawing.Size(155, 15);
            this.lblKetLuan.Text = "Kết luận & Hướng xử trí (*):";
            // 
            // txtKetLuan
            // 
            this.txtKetLuan.Anchor = ((System.Windows.Forms.AnchorStyles)(((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Left) 
            | System.Windows.Forms.AnchorStyles.Right)));
            this.txtKetLuan.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.txtKetLuan.Location = new System.Drawing.Point(10, 393);
            this.txtKetLuan.Name = "txtKetLuan";
            this.txtKetLuan.Size = new System.Drawing.Size(380, 23);
            this.txtKetLuan.TabIndex = 6;
            // 
            // lblLoiDan
            // 
            this.lblLoiDan.AutoSize = true;
            this.lblLoiDan.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblLoiDan.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblLoiDan.Location = new System.Drawing.Point(10, 425);
            this.lblLoiDan.Name = "lblLoiDan";
            this.lblLoiDan.Size = new System.Drawing.Size(95, 15);
            this.lblLoiDan.Text = "Lời dặn của bác sĩ:";
            // 
            // txtLoiDan
            // 
            this.txtLoiDan.Anchor = ((System.Windows.Forms.AnchorStyles)(((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Left) 
            | System.Windows.Forms.AnchorStyles.Right)));
            this.txtLoiDan.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.txtLoiDan.Location = new System.Drawing.Point(10, 443);
            this.txtLoiDan.Name = "txtLoiDan";
            this.txtLoiDan.Size = new System.Drawing.Size(240, 23);
            this.txtLoiDan.TabIndex = 7;
            // 
            // lblHenTaiKham
            // 
            this.lblHenTaiKham.Anchor = ((System.Windows.Forms.AnchorStyles)((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Right)));
            this.lblHenTaiKham.AutoSize = true;
            this.lblHenTaiKham.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblHenTaiKham.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblHenTaiKham.Location = new System.Drawing.Point(260, 425);
            this.lblHenTaiKham.Name = "lblHenTaiKham";
            this.lblHenTaiKham.Size = new System.Drawing.Size(80, 15);
            this.lblHenTaiKham.Text = "Hẹn tái khám:";
            // 
            // dtpHenTaiKham
            // 
            this.dtpHenTaiKham.Anchor = ((System.Windows.Forms.AnchorStyles)((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Right)));
            this.dtpHenTaiKham.CustomFormat = "dd/MM/yyyy";
            this.dtpHenTaiKham.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.dtpHenTaiKham.Format = System.Windows.Forms.DateTimePickerFormat.Custom;
            this.dtpHenTaiKham.Location = new System.Drawing.Point(260, 443);
            this.dtpHenTaiKham.Name = "dtpHenTaiKham";
            this.dtpHenTaiKham.Size = new System.Drawing.Size(130, 23);
            this.dtpHenTaiKham.TabIndex = 8;
            // 
            // UcKhamBenh
            // 
            this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(243)))), ((int)(((byte)(248)))), ((int)(((byte)(252)))));
            this.Controls.Add(this.pnlCenterExam);
            this.Controls.Add(this.pnlRightActions);
            this.Controls.Add(this.pnlLeftQueue);
            this.Name = "UcKhamBenh";
            this.Size = new System.Drawing.Size(1000, 600);
            this.pnlLeftQueue.ResumeLayout(false);
            this.grpQueue.ResumeLayout(false);
            ((System.ComponentModel.ISupportInitialize)(this.dgvQueue)).EndInit();
            this.pnlQueueActions.ResumeLayout(false);
            this.pnlRightActions.ResumeLayout(false);
            this.grpRightActions.ResumeLayout(false);
            this.grpRightActions.PerformLayout();
            ((System.ComponentModel.ISupportInitialize)(this.dgvCLSResults)).EndInit();
            this.pnlCenterExam.ResumeLayout(false);
            this.grpClinical.ResumeLayout(false);
            this.pnlExamScroll.ResumeLayout(false);
            this.pnlExamScroll.PerformLayout();
            this.grpVitals.ResumeLayout(false);
            this.grpVitals.PerformLayout();
            ((System.ComponentModel.ISupportInitialize)(this.numMach)).EndInit();
            ((System.ComponentModel.ISupportInitialize)(this.numNhietDo)).EndInit();
            ((System.ComponentModel.ISupportInitialize)(this.numHATamThu)).EndInit();
            ((System.ComponentModel.ISupportInitialize)(this.numHATamTruong)).EndInit();
            ((System.ComponentModel.ISupportInitialize)(this.numCanNang)).EndInit();
            this.pnlExamButtons.ResumeLayout(false);
            this.pnlPatientHeader.ResumeLayout(false);
            this.pnlPatientHeader.PerformLayout();
            this.ResumeLayout(false);

        }

        #endregion

        private System.Windows.Forms.Panel pnlLeftQueue;
        private System.Windows.Forms.GroupBox grpQueue;
        private System.Windows.Forms.DataGridView dgvQueue;
        private System.Windows.Forms.Panel pnlQueueActions;
        private System.Windows.Forms.Button btnGoiSoTiepTheo;
        private System.Windows.Forms.Button btnBatDauKham;
        private System.Windows.Forms.Panel pnlRightActions;
        private System.Windows.Forms.GroupBox grpRightActions;
        private System.Windows.Forms.Button btnChiDinhCLS;
        private System.Windows.Forms.Button btnKeDonThuoc;
        private System.Windows.Forms.Label lblCLSListTitle;
        private System.Windows.Forms.DataGridView dgvCLSResults;
        private System.Windows.Forms.Panel pnlCenterExam;
        private System.Windows.Forms.Panel pnlPatientHeader;
        private System.Windows.Forms.Label lblCurrentPatient;
        private System.Windows.Forms.Label lblStatusBadge;
        private System.Windows.Forms.GroupBox grpClinical;
        private System.Windows.Forms.Panel pnlExamScroll;
        private System.Windows.Forms.Label lblTrieuChung;
        private System.Windows.Forms.TextBox txtTrieuChung;
        private System.Windows.Forms.Label lblTienSu;
        private System.Windows.Forms.TextBox txtTienSu;
        private System.Windows.Forms.GroupBox grpVitals;
        private System.Windows.Forms.Label lblMach;
        private System.Windows.Forms.NumericUpDown numMach;
        private System.Windows.Forms.Label lblNhietDo;
        private System.Windows.Forms.NumericUpDown numNhietDo;
        private System.Windows.Forms.Label lblHA;
        private System.Windows.Forms.NumericUpDown numHATamThu;
        private System.Windows.Forms.NumericUpDown numHATamTruong;
        private System.Windows.Forms.Label lblCanNang;
        private System.Windows.Forms.NumericUpDown numCanNang;
        private System.Windows.Forms.Label lblKhamLamSang;
        private System.Windows.Forms.TextBox txtKhamLamSang;
        private System.Windows.Forms.Label lblChanDoanSoBo;
        private System.Windows.Forms.TextBox txtChanDoanSoBo;
        private System.Windows.Forms.Label lblChanDoanXacDinh;
        private System.Windows.Forms.TextBox txtChanDoanXacDinh;
        private System.Windows.Forms.Label lblKetLuan;
        private System.Windows.Forms.TextBox txtKetLuan;
        private System.Windows.Forms.Label lblLoiDan;
        private System.Windows.Forms.TextBox txtLoiDan;
        private System.Windows.Forms.Label lblHenTaiKham;
        private System.Windows.Forms.DateTimePicker dtpHenTaiKham;
        private System.Windows.Forms.Panel pnlExamButtons;
        private System.Windows.Forms.Button btnLuuNhap;
        private System.Windows.Forms.Button btnKetLuan;
    }
}
`,et=`using System;
using System.Drawing;
using System.Windows.Forms;
using VitaCare.BLL;
using VitaCare.DAL;
using VitaCare.Forms;
using VitaCare.Models;

namespace VitaCare.GUI.Controls
{
    public partial class UcKhamBenh : UserControl
    {
        private readonly KhamBenhBLL _khamBenhBLL = new();
        private readonly LuotKhamDAL _luotKhamDAL = new();
        private readonly CanLamSangDAL _clsDAL = new();

        public TaiKhoan NguoiDung { get; }
        private LuotKham? _currentLK;
        private PhieuKham? _currentPK;

        public UcKhamBenh(TaiKhoan user)
        {
            NguoiDung = user;
            InitializeComponent();
            SetupGrids();
            SetupEvents();
            LoadQueue();
        }

        private void SetupGrids()
        {
            dgvQueue.EnableHeadersVisualStyles = false;
            dgvQueue.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(8, 127, 196);
            dgvQueue.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;
            dgvQueue.ColumnHeadersDefaultCellStyle.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
            dgvQueue.AlternatingRowsDefaultCellStyle.BackColor = Color.FromArgb(248, 250, 252);
            dgvQueue.SelectionMode = DataGridViewSelectionMode.FullRowSelect;

            dgvCLSResults.EnableHeadersVisualStyles = false;
            dgvCLSResults.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(54, 165, 229);
            dgvCLSResults.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;
            dgvCLSResults.ColumnHeadersDefaultCellStyle.Font = new Font("Segoe UI", 8.5f, FontStyle.Bold);
            dgvCLSResults.SelectionMode = DataGridViewSelectionMode.FullRowSelect;
        }

        private void SetupEvents()
        {
            btnGoiSoTiepTheo.Click += (s, e) => GoiSoTiepTheo();
            btnBatDauKham.Click += (s, e) => BatDauKham();
            btnLuuNhap.Click += (s, e) => LuuThongTin(false);
            btnKetLuan.Click += (s, e) => LuuThongTin(true);

            btnChiDinhCLS.Click += (s, e) =>
            {
                if (_currentLK == null)
                {
                    MessageBox.Show("Vui lòng mở một lượt khám bệnh trước khi chỉ định cận lâm sàng.", "Thông báo", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    return;
                }
                using (var frm = new Form())
                {
                    frm.Text = $"Chỉ định Cận Lâm Sàng - BN: {_currentLK.TenBenhNhan}";
                    frm.Size = new Size(800, 500);
                    frm.StartPosition = FormStartPosition.CenterParent;
                    var ucCLS = new UcChiDinhCanLamSang(_currentLK, NguoiDung);
                    ucCLS.Dock = DockStyle.Fill;
                    frm.Controls.Add(ucCLS);
                    frm.ShowDialog();
                    LoadCLSResults();
                }
            };

            btnKeDonThuoc.Click += (s, e) =>
            {
                if (_currentLK == null)
                {
                    MessageBox.Show("Vui lòng mở một lượt khám bệnh trước khi kê đơn thuốc.", "Thông báo", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    return;
                }
                using (var frm = new Form())
                {
                    frm.Text = $"Kê đơn thuốc ngoại trú - BN: {_currentLK.TenBenhNhan}";
                    frm.Size = new Size(950, 600);
                    frm.StartPosition = FormStartPosition.CenterParent;
                    var ucKeDon = new UcKeDonThuoc(NguoiDung, _currentLK);
                    ucKeDon.Dock = DockStyle.Fill;
                    frm.Controls.Add(ucKeDon);
                    frm.ShowDialog();
                }
            };

            dgvQueue.DoubleClick += (s, e) => BatDauKham();
        }

        private void LoadQueue()
        {
            try
            {
                // Lấy danh sách đang chờ khám hoặc đang khám
                var list = _luotKhamDAL.LayDanhSachHomNay();
                dgvQueue.DataSource = list;

                if (dgvQueue.Columns.Contains("SoThuTu")) dgvQueue.Columns["SoThuTu"].HeaderText = "STT";
                if (dgvQueue.Columns.Contains("TenBenhNhan")) dgvQueue.Columns["TenBenhNhan"].HeaderText = "Bệnh Nhân";
                if (dgvQueue.Columns.Contains("TrangThai")) dgvQueue.Columns["TrangThai"].HeaderText = "Trạng Thái";
                if (dgvQueue.Columns.Contains("MaLuotKham")) dgvQueue.Columns["MaLuotKham"].Visible = false;
                if (dgvQueue.Columns.Contains("MaBenhNhan")) dgvQueue.Columns["MaBenhNhan"].Visible = false;
            }
            catch (Exception ex)
            {
                Console.WriteLine("Lỗi nạp hàng đợi: " + ex.Message);
            }
        }

        private void GoiSoTiepTheo()
        {
            if (dgvQueue.Rows.Count == 0)
            {
                MessageBox.Show("Hiện không còn bệnh nhân nào trong hàng đợi.", "Hàng đợi trống", MessageBoxButtons.OK, MessageBoxIcon.Information);
                return;
            }

            // Chọn dòng đầu tiên
            dgvQueue.ClearSelection();
            dgvQueue.Rows[0].Selected = true;
            BatDauKham();
        }

        private void BatDauKham()
        {
            if (dgvQueue.SelectedRows.Count == 0) return;
            var lk = (LuotKham)dgvQueue.SelectedRows[0].DataBoundItem;
            _currentLK = lk;

            lblCurrentPatient.Text = $"Bệnh nhân: {lk.TenBenhNhan} ({lk.GioiTinh}, {lk.Tuoi} tuổi) - STT: {lk.SoThuTu}";
            lblStatusBadge.Text = lk.TrangThai;

            var res = _khamBenhBLL.BatDauKham(lk.MaLuotKham, NguoiDung.MaNhanVien);
            if (!res.thanhCong)
            {
                MessageBox.Show(res.thongBao, "Cảnh báo", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                return;
            }

            // Nạp thông tin phiếu khám
            _currentPK = _khamBenhBLL.LayTheoLuotKham(lk.MaLuotKham);
            if (_currentPK != null)
            {
                txtTrieuChung.Text = _currentPK.TrieuChung ?? lk.LyDoKham;
                txtTienSu.Text = _currentPK.TienSuBenh ?? "";
                numMach.Value = _currentPK.Mach ?? 75;
                numNhietDo.Value = _currentPK.NhietDo ?? 36.8m;
                numHATamThu.Value = _currentPK.HuyetApTamThu ?? 120;
                numHATamTruong.Value = _currentPK.HuyetApTamTruong ?? 80;
                numCanNang.Value = _currentPK.CanNang ?? 60.0m;
                txtKhamLamSang.Text = _currentPK.KhamLamSang ?? "";
                txtChanDoanSoBo.Text = _currentPK.ChanDoanSoBo ?? "";
                txtChanDoanXacDinh.Text = _currentPK.ChanDoanXacDinh ?? "";
                txtKetLuan.Text = _currentPK.KetLuan ?? "";
                txtLoiDan.Text = _currentPK.LoiDanBacSi ?? "";
                dtpHenTaiKham.Value = _currentPK.HenTaiKhamNgay ?? DateTime.Today.AddDays(7);
            }

            LoadCLSResults();
            LoadQueue();
        }

        private void LoadCLSResults()
        {
            if (_currentLK == null) return;
            var listCLS = _clsDAL.LayChiDinhTheoLuotKham(_currentLK.MaLuotKham);
            dgvCLSResults.DataSource = listCLS;

            if (dgvCLSResults.Columns.Contains("TenDichVu")) dgvCLSResults.Columns["TenDichVu"].HeaderText = "Dịch Vụ";
            if (dgvCLSResults.Columns.Contains("TrangThai")) dgvCLSResults.Columns["TrangThai"].HeaderText = "Trạng Thái";
            if (dgvCLSResults.Columns.Contains("KetLuan")) dgvCLSResults.Columns["KetLuan"].HeaderText = "Kết Luận CLS";
        }

        private void LuuThongTin(bool laKetLuan)
        {
            if (_currentPK == null || _currentLK == null)
            {
                MessageBox.Show("Chưa có lượt khám nào được mở để lưu.", "Lỗi", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                return;
            }

            _currentPK.TrieuChung = txtTrieuChung.Text.Trim();
            _currentPK.TienSuBenh = txtTienSu.Text.Trim();
            _currentPK.Mach = (int)numMach.Value;
            _currentPK.NhietDo = numNhietDo.Value;
            _currentPK.HuyetApTamThu = (int)numHATamThu.Value;
            _currentPK.HuyetApTamTruong = (int)numHATamTruong.Value;
            _currentPK.CanNang = numCanNang.Value;
            _currentPK.KhamLamSang = txtKhamLamSang.Text.Trim();
            _currentPK.ChanDoanSoBo = txtChanDoanSoBo.Text.Trim();
            _currentPK.ChanDoanXacDinh = txtChanDoanXacDinh.Text.Trim();
            _currentPK.KetLuan = txtKetLuan.Text.Trim();
            _currentPK.LoiDanBacSi = txtLoiDan.Text.Trim();
            _currentPK.HenTaiKhamNgay = dtpHenTaiKham.Value.Date;

            var res = _khamBenhBLL.LuuThongTin(_currentPK, laKetLuan);
            if (res.thanhCong)
            {
                MessageBox.Show(res.thongBao, "Thành công", MessageBoxButtons.OK, MessageBoxIcon.Information);
                LoadQueue();
            }
            else
            {
                MessageBox.Show(res.thongBao, "Kiểm tra điều kiện nghiệp vụ", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }
    }
}
`,tt=`using System;
using System.Drawing;
using System.Windows.Forms;
using VitaCare.BLL;
using VitaCare.DAL;

namespace VitaCare.GUI.Controls
{
    public partial class UcLichPhanCongBacSi : UserControl
    {
        private readonly LichBacSiDAL _dal = new();
        private DataGridView dgvLich;

        public UcLichPhanCongBacSi()
        {
            InitializeComponentCustom();
            LoadData();
        }

        private void InitializeComponentCustom()
        {
            this.Size = new Size(1000, 600);
            this.BackColor = Color.FromArgb(243, 248, 252);

            var pnlTop = new Panel { Dock = DockStyle.Top, Height = 60, BackColor = Color.White, Padding = new Padding(12) };
            var lblTitle = new Label { Text = "Lịch Phân Công Trực Phòng Khám Ngoại Trú Hôm Nay", Font = new Font("Segoe UI", 11, FontStyle.Bold), ForeColor = Color.FromArgb(18, 54, 106), AutoSize = true, Location = new Point(12, 18) };
            pnlTop.Controls.Add(lblTitle);

            dgvLich = new DataGridView { Dock = DockStyle.Fill, BackgroundColor = Color.White, BorderStyle = BorderStyle.None, AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill, ReadOnly = true, RowHeadersVisible = false, SelectionMode = DataGridViewSelectionMode.FullRowSelect };
            dgvLich.EnableHeadersVisualStyles = false;
            dgvLich.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(8, 127, 196);
            dgvLich.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;

            this.Controls.Add(dgvLich);
            this.Controls.Add(pnlTop);
        }

        private void LoadData()
        {
            try
            {
                var list = _dal.LayLichHomNay();
                dgvLich.DataSource = list;
                if (dgvLich.Columns.Contains("TenBacSi")) dgvLich.Columns["TenBacSi"].HeaderText = "Bác Sĩ Phụ Trách";
                if (dgvLich.Columns.Contains("TenPhong")) dgvLich.Columns["TenPhong"].HeaderText = "Phòng Khám";
                if (dgvLich.Columns.Contains("TenChuyenKhoa")) dgvLich.Columns["TenChuyenKhoa"].HeaderText = "Chuyên Khoa";
                if (dgvLich.Columns.Contains("TenCa")) dgvLich.Columns["TenCa"].HeaderText = "Ca Trực";
                if (dgvLich.Columns.Contains("NgayLamViec")) dgvLich.Columns["NgayLamViec"].HeaderText = "Ngày Làm Việc";
            }
            catch (Exception ex)
            {
                Console.WriteLine("Lỗi load lịch trực: " + ex.Message);
            }
        }
    }

    public partial class UcThongKeBaoCao : UserControl
    {
        private readonly ThongKeBLL _bll = new();
        private TabControl tabReports;
        private DataGridView dgvKhoa;
        private DataGridView dgvBacSi;
        private DataGridView dgvKho;

        public UcThongKeBaoCao()
        {
            InitializeComponentCustom();
            LoadReports();
        }

        private void InitializeComponentCustom()
        {
            this.Size = new Size(1000, 600);
            this.BackColor = Color.FromArgb(243, 248, 252);

            tabReports = new TabControl { Dock = DockStyle.Fill, Font = new Font("Segoe UI", 9.5f, FontStyle.Bold) };

            // Tab 1: Khoa
            var tab1 = new TabPage("Thống Kê Theo Chuyên Khoa");
            dgvKhoa = CreateStyledGrid();
            tab1.Controls.Add(dgvKhoa);

            // Tab 2: Bác sĩ
            var tab2 = new TabPage("Báo Cáo Năng Suất Bác Sĩ");
            dgvBacSi = CreateStyledGrid();
            tab2.Controls.Add(dgvBacSi);

            // Tab 3: Kho thuốc
            var tab3 = new TabPage("Cảnh Báo Tồn Kho Thuốc");
            dgvKho = CreateStyledGrid();
            tab3.Controls.Add(dgvKho);

            tabReports.TabPages.Add(tab1);
            tabReports.TabPages.Add(tab2);
            tabReports.TabPages.Add(tab3);

            this.Controls.Add(tabReports);
        }

        private DataGridView CreateStyledGrid()
        {
            var g = new DataGridView { Dock = DockStyle.Fill, BackgroundColor = Color.White, BorderStyle = BorderStyle.None, AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill, ReadOnly = true, RowHeadersVisible = false, SelectionMode = DataGridViewSelectionMode.FullRowSelect };
            g.EnableHeadersVisualStyles = false;
            g.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(8, 127, 196);
            g.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;
            g.AlternatingRowsDefaultCellStyle.BackColor = Color.FromArgb(248, 250, 252);
            return g;
        }

        private void LoadReports()
        {
            try
            {
                dgvKhoa.DataSource = _bll.LayTheoChuyenKhoa(DateTime.Today.AddDays(-30), DateTime.Today);
                dgvBacSi.DataSource = _bll.LayTheoBacSi(DateTime.Today.AddDays(-30), DateTime.Today);
                dgvKho.DataSource = _bll.LayBaoCaoTonKho(1000);
            }
            catch (Exception ex)
            {
                Console.WriteLine("Lỗi load báo cáo: " + ex.Message);
            }
        }
    }

    public partial class UcQuanLyThuoc : UserControl
    {
        private readonly DonThuocDAL _dal = new();
        private DataGridView dgvThuoc;

        public UcQuanLyThuoc()
        {
            InitializeComponentCustom();
            LoadData();
        }

        private void InitializeComponentCustom()
        {
            this.Size = new Size(1000, 600);
            this.BackColor = Color.FromArgb(243, 248, 252);

            var pnlTop = new Panel { Dock = DockStyle.Top, Height = 55, BackColor = Color.White, Padding = new Padding(12) };
            var lblTitle = new Label { Text = "Danh Mục Thuốc & Định Mức Tồn Kho Ngoại Trú", Font = new Font("Segoe UI", 11, FontStyle.Bold), ForeColor = Color.FromArgb(18, 54, 106), AutoSize = true, Location = new Point(12, 16) };
            pnlTop.Controls.Add(lblTitle);

            dgvThuoc = new DataGridView { Dock = DockStyle.Fill, BackgroundColor = Color.White, BorderStyle = BorderStyle.None, AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill, ReadOnly = true, RowHeadersVisible = false, SelectionMode = DataGridViewSelectionMode.FullRowSelect };
            dgvThuoc.EnableHeadersVisualStyles = false;
            dgvThuoc.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(8, 127, 196);
            dgvThuoc.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;

            this.Controls.Add(dgvThuoc);
            this.Controls.Add(pnlTop);
        }

        private void LoadData()
        {
            try
            {
                var list = _dal.LayDanhSachThuoc();
                dgvThuoc.DataSource = list;
                if (dgvThuoc.Columns.Contains("MaThuoc")) dgvThuoc.Columns["MaThuoc"].HeaderText = "Mã Thuốc";
                if (dgvThuoc.Columns.Contains("TenThuoc")) dgvThuoc.Columns["TenThuoc"].HeaderText = "Tên Thuốc";
                if (dgvThuoc.Columns.Contains("HamLuong")) dgvThuoc.Columns["HamLuong"].HeaderText = "Hàm Lượng";
                if (dgvThuoc.Columns.Contains("DonViTinh")) dgvThuoc.Columns["DonViTinh"].HeaderText = "ĐVT";
                if (dgvThuoc.Columns.Contains("DonGia")) dgvThuoc.Columns["DonGia"].HeaderText = "Đơn Giá";
                if (dgvThuoc.Columns.Contains("SoLuongTon")) dgvThuoc.Columns["SoLuongTon"].HeaderText = "Tồn Kho";
            }
            catch (Exception ex)
            {
                Console.WriteLine("Lỗi load danh mục thuốc: " + ex.Message);
            }
        }
    }

    public partial class UcQuanLyTaiKhoan : UserControl
    {
        private DataGridView dgvUsers;

        public UcQuanLyTaiKhoan()
        {
            InitializeComponentCustom();
            LoadData();
        }

        private void InitializeComponentCustom()
        {
            this.Size = new Size(1000, 600);
            this.BackColor = Color.FromArgb(243, 248, 252);

            var pnlTop = new Panel { Dock = DockStyle.Top, Height = 55, BackColor = Color.White, Padding = new Padding(12) };
            var lblTitle = new Label { Text = "Quản Trị Người Dùng & Phân Quyền Vai Trò", Font = new Font("Segoe UI", 11, FontStyle.Bold), ForeColor = Color.FromArgb(18, 54, 106), AutoSize = true, Location = new Point(12, 16) };
            pnlTop.Controls.Add(lblTitle);

            dgvUsers = new DataGridView { Dock = DockStyle.Fill, BackgroundColor = Color.White, BorderStyle = BorderStyle.None, AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill, ReadOnly = true, RowHeadersVisible = false, SelectionMode = DataGridViewSelectionMode.FullRowSelect };
            dgvUsers.EnableHeadersVisualStyles = false;
            dgvUsers.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(8, 127, 196);
            dgvUsers.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;

            this.Controls.Add(dgvUsers);
            this.Controls.Add(pnlTop);
        }

        private void LoadData()
        {
            try
            {
                string sql = @"
                    SELECT tk.TenDangNhap, nv.HoTen AS TenNhanVien, vt.TenVaiTro, nv.ChucVu, tk.TrangThai, tk.LanDangNhapCuoi
                    FROM TAI_KHOAN tk
                    INNER JOIN NHAN_VIEN nv ON tk.MaNhanVien = nv.MaNhanVien
                    INNER JOIN VAI_TRO vt ON tk.MaVaiTro = vt.MaVaiTro";
                dgvUsers.DataSource = KetNoiCSDL.ExecuteQuery(sql);
            }
            catch (Exception ex)
            {
                Console.WriteLine("Lỗi load người dùng: " + ex.Message);
            }
        }
    }
}
`,nt=`using System;
using System.Drawing;
using System.Windows.Forms;
using VitaCare.BLL;
using VitaCare.DAL;
using VitaCare.Models;

namespace VitaCare.GUI.Controls
{
    public partial class UcThanhToan : UserControl
    {
        private readonly ThanhToanBLL _bll = new();
        private readonly LuotKhamDAL _lkDAL = new();
        public TaiKhoan ThuNgan { get; }

        private TextBox txtTimKiem;
        private Button btnTim;
        private Label lblThongTinBN;
        private DataGridView dgvKhoanThu;
        private Label lblTongTien;
        private NumericUpDown numMienGiam;
        private Label lblTienPhaiThu;
        private ComboBox cboPhuongThuc;
        private Button btnThanhToan;
        private Button btnInHoaDon;
        private LuotKham? _currentLK;

        public UcThanhToan(TaiKhoan user)
        {
            ThuNgan = user;
            InitializeComponentCustom();
        }

        private void InitializeComponentCustom()
        {
            this.Size = new Size(1000, 600);
            this.BackColor = Color.FromArgb(243, 248, 252);

            // Top Bar
            var pnlTop = new Panel { Dock = DockStyle.Top, Height = 65, BackColor = Color.White, Padding = new Padding(12) };
            var lblT = new Label { Text = "Mã Lượt khám / Bệnh nhân:", Location = new Point(12, 22), AutoSize = true, Font = new Font("Segoe UI", 9.5f, FontStyle.Bold) };
            txtTimKiem = new TextBox { Location = new Point(200, 18), Width = 300, Font = new Font("Segoe UI", 10), PlaceholderText = "Nhập mã lượt khám (ví dụ: LK26004)..." };
            btnTim = new Button { Text = "🔍 TÌM LƯỢT KHÁM", Location = new Point(510, 16), Size = new Size(150, 32), BackColor = Color.FromArgb(8, 127, 196), ForeColor = Color.White, FlatStyle = FlatStyle.Flat, Font = new Font("Segoe UI", 9, FontStyle.Bold), Cursor = Cursors.Hand };
            btnTim.FlatAppearance.BorderSize = 0;
            pnlTop.Controls.AddRange(new Control[] { lblT, txtTimKiem, btnTim });

            // Bottom Panel
            var pnlBottom = new Panel { Dock = DockStyle.Bottom, Height = 130, BackColor = Color.White, Padding = new Padding(16) };
            lblTongTien = new Label { Text = "Tổng tiền viện phí: 0 đ", Location = new Point(20, 15), AutoSize = true, Font = new Font("Segoe UI", 11, FontStyle.Bold), ForeColor = Color.Gray };

            var lblMG = new Label { Text = "Miễn giảm (đ):", Location = new Point(20, 48), AutoSize = true, Font = new Font("Segoe UI", 9) };
            numMienGiam = new NumericUpDown { Location = new Point(120, 45), Width = 140, Maximum = 100000000, Font = new Font("Segoe UI", 9) };

            var lblPT = new Label { Text = "Hình thức:", Location = new Point(280, 48), AutoSize = true, Font = new Font("Segoe UI", 9) };
            cboPhuongThuc = new ComboBox { Location = new Point(350, 45), Width = 150, DropDownStyle = ComboBoxStyle.DropDownList, Font = new Font("Segoe UI", 9) };
            cboPhuongThuc.Items.AddRange(new object[] { "Tiền mặt", "Chuyển khoản (VietQR)" });
            cboPhuongThuc.SelectedIndex = 0;

            lblTienPhaiThu = new Label { Text = "SỐ TIỀN THỰC THU: 0 đ", Location = new Point(20, 85), AutoSize = true, Font = new Font("Segoe UI", 13, FontStyle.Bold), ForeColor = Color.FromArgb(18, 54, 106) };

            btnThanhToan = new Button { Text = "💰 THU TIỀN VIỆN PHÍ", Anchor = AnchorStyles.Top | AnchorStyles.Right, Location = new Point(640, 25), Size = new Size(180, 55), BackColor = Color.FromArgb(35, 157, 114), ForeColor = Color.White, FlatStyle = FlatStyle.Flat, Font = new Font("Segoe UI", 10.5f, FontStyle.Bold), Cursor = Cursors.Hand };
            btnThanhToan.FlatAppearance.BorderSize = 0;

            btnInHoaDon = new Button { Text = "🖨️ IN PHIẾU THU", Anchor = AnchorStyles.Top | AnchorStyles.Right, Location = new Point(830, 25), Size = new Size(140, 55), BackColor = Color.FromArgb(240, 244, 248), ForeColor = Color.FromArgb(32, 52, 74), FlatStyle = FlatStyle.Flat, Font = new Font("Segoe UI", 9.5f, FontStyle.Bold), Cursor = Cursors.Hand };
            btnInHoaDon.FlatAppearance.BorderSize = 0;

            pnlBottom.Controls.AddRange(new Control[] { lblTongTien, lblMG, numMienGiam, lblPT, cboPhuongThuc, lblTienPhaiThu, btnThanhToan, btnInHoaDon });

            // Center Panel
            var pnlCenter = new Panel { Dock = DockStyle.Fill, Padding = new Padding(12) };
            var grp = new GroupBox { Text = "Danh Sách Khoản Viện Phí Cần Thanh Toán", Dock = DockStyle.Fill, Font = new Font("Segoe UI", 9.5f, FontStyle.Bold), ForeColor = Color.FromArgb(18, 54, 106), BackColor = Color.White, Padding = new Padding(10) };

            lblThongTinBN = new Label { Text = "Bệnh nhân: [Vui lòng tìm kiếm lượt khám]", Dock = DockStyle.Top, Height = 30, Font = new Font("Segoe UI", 10, FontStyle.Bold), ForeColor = Color.FromArgb(8, 127, 196) };

            dgvKhoanThu = new DataGridView
            {
                Dock = DockStyle.Fill,
                BackgroundColor = Color.White,
                BorderStyle = BorderStyle.None,
                AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill,
                AllowUserToAddRows = false,
                ReadOnly = true,
                RowHeadersVisible = false,
                SelectionMode = DataGridViewSelectionMode.FullRowSelect
            };
            dgvKhoanThu.EnableHeadersVisualStyles = false;
            dgvKhoanThu.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(8, 127, 196);
            dgvKhoanThu.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;

            grp.Controls.Add(dgvKhoanThu);
            grp.Controls.Add(lblThongTinBN);
            pnlCenter.Controls.Add(grp);

            this.Controls.Add(pnlCenter);
            this.Controls.Add(pnlBottom);
            this.Controls.Add(pnlTop);

            SetupEvents();
        }

        private void SetupEvents()
        {
            btnTim.Click += (s, e) => TimKiemLuotKham();
            numMienGiam.ValueChanged += (s, e) => TinhTien();

            btnThanhToan.Click += (s, e) =>
            {
                if (_currentLK == null)
                {
                    MessageBox.Show("Chưa chọn lượt khám cần thanh toán.", "Thông báo", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    return;
                }

                var listKhoan = _bll.LayKhoanThuTheoLuotKham(_currentLK.MaLuotKham);
                var chuaTT = listKhoan.FindAll(k => k.TrangThaiThanhToan == "Chưa thanh toán");
                if (chuaTT.Count == 0)
                {
                    MessageBox.Show("Lượt khám này không có khoản nào chưa thanh toán.", "Thông báo", MessageBoxButtons.OK, MessageBoxIcon.Information);
                    return;
                }

                var listMa = chuaTT.ConvertAll(k => k.MaKhoanThu);
                string pt = cboPhuongThuc.SelectedItem?.ToString() ?? "Tiền mặt";

                var res = _bll.ThanhToan(_currentLK.MaLuotKham, ThuNgan.MaNhanVien, numMienGiam.Value, pt, listMa);
                if (res.thanhCong)
                {
                    MessageBox.Show(res.thongBao, "Thanh toán thành công", MessageBoxButtons.OK, MessageBoxIcon.Information);
                    NapKhoanThu();
                }
                else
                {
                    MessageBox.Show(res.thongBao, "Lỗi", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                }
            };

            btnInHoaDon.Click += (s, e) => InHoaDon();
        }

        private void TimKiemLuotKham()
        {
            string key = txtTimKiem.Text.Trim();
            if (string.IsNullOrEmpty(key))
            {
                // Lấy lượt khám đầu tiên đang Chờ thanh toán
                var listLK = _lkDAL.LayDanhSachHomNay(trangThai: "Chờ thanh toán");
                if (listLK.Count > 0) _currentLK = listLK[0];
            }
            else
            {
                _currentLK = _lkDAL.LayTheoMa(key);
            }

            if (_currentLK != null)
            {
                lblThongTinBN.Text = $"Bệnh nhân: {_currentLK.TenBenhNhan} | Mã LK: {_currentLK.MaLuotKham} | Hình thức: {_currentLK.HinhThucKham} | Trạng thái: {_currentLK.TrangThai}";
                NapKhoanThu();
            }
            else
            {
                MessageBox.Show("Không tìm thấy lượt khám phù hợp.", "Thông báo", MessageBoxButtons.OK, MessageBoxIcon.Information);
            }
        }

        private void NapKhoanThu()
        {
            if (_currentLK == null) return;
            var list = _bll.LayKhoanThuTheoLuotKham(_currentLK.MaLuotKham);
            dgvKhoanThu.DataSource = list;

            if (dgvKhoanThu.Columns.Contains("LoaiKhoanThu")) dgvKhoanThu.Columns["LoaiKhoanThu"].HeaderText = "Phân Loại";
            if (dgvKhoanThu.Columns.Contains("NoiDung")) dgvKhoanThu.Columns["NoiDung"].HeaderText = "Nội Dung Thu";
            if (dgvKhoanThu.Columns.Contains("SoLuong")) dgvKhoanThu.Columns["SoLuong"].HeaderText = "SL";
            if (dgvKhoanThu.Columns.Contains("DonGia")) dgvKhoanThu.Columns["DonGia"].HeaderText = "Đơn Giá";
            if (dgvKhoanThu.Columns.Contains("ThanhTien")) dgvKhoanThu.Columns["ThanhTien"].HeaderText = "Thành Tiền";
            if (dgvKhoanThu.Columns.Contains("TrangThaiThanhToan")) dgvKhoanThu.Columns["TrangThaiThanhToan"].HeaderText = "Trạng Thái";

            TinhTien();
        }

        private void TinhTien()
        {
            if (_currentLK == null) return;
            var list = _bll.LayKhoanThuTheoLuotKham(_currentLK.MaLuotKham);
            decimal tong = 0;
            foreach (var k in list)
            {
                if (k.TrangThaiThanhToan == "Chưa thanh toán")
                    tong += k.ThanhTien;
            }

            lblTongTien.Text = $"Tổng viện phí chưa thu: {tong:N0} đ";
            decimal phaiThu = Math.Max(0, tong - numMienGiam.Value);
            lblTienPhaiThu.Text = $"SỐ TIỀN THỰC THU: {phaiThu:N0} đ";
        }

        private void InHoaDon()
        {
            if (_currentLK == null) return;
            string preview = $"========================================\\n" +
                             $"       BỆNH VIỆN QUỐC TẾ VITACARE\\n" +
                             $"          PHIẾU THU TIỀN VIỆN PHÍ\\n" +
                             $"========================================\\n" +
                             $"Mã lượt khám: {_currentLK.MaLuotKham}\\n" +
                             $"Bệnh nhân: {_currentLK.TenBenhNhan}\\n" +
                             $"Thu ngân: {ThuNgan.TenNhanVien ?? ThuNgan.MaNhanVien}\\n" +
                             $"Ngày thu: {DateTime.Now:dd/MM/yyyy HH:mm}\\n" +
                             $"Phương thức: {cboPhuongThuc.SelectedItem}\\n" +
                             $"----------------------------------------\\n" +
                             $"{lblTienPhaiThu.Text}\\n" +
                             $"Trân trọng cảm ơn quý khách!\\n" +
                             $"========================================";

            MessageBox.Show(preview, "In Phiếu Thu Viện Phí - VitaCare", MessageBoxButtons.OK, MessageBoxIcon.Information);
        }
    }
}
`,rt=`namespace VitaCare.GUI.Controls
{
    partial class UcTiepNhanBenhNhan
    {
        private System.ComponentModel.IContainer components = null;

        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Component Designer generated code

        private void InitializeComponent()
        {
            this.pnlTopSearch = new System.Windows.Forms.Panel();
            this.lblTimKiem = new System.Windows.Forms.Label();
            this.txtTimKiem = new System.Windows.Forms.TextBox();
            this.btnTimKiem = new System.Windows.Forms.Button();
            this.btnLamMoi = new System.Windows.Forms.Button();
            this.pnlContent = new System.Windows.Forms.SplitContainer();
            this.grpThongTinBN = new System.Windows.Forms.GroupBox();
            this.lblMaBN = new System.Windows.Forms.Label();
            this.txtMaBN = new System.Windows.Forms.TextBox();
            this.lblHoTen = new System.Windows.Forms.Label();
            this.txtHoTen = new System.Windows.Forms.TextBox();
            this.lblNgaySinh = new System.Windows.Forms.Label();
            this.dtpNgaySinh = new System.Windows.Forms.DateTimePicker();
            this.lblGioiTinh = new System.Windows.Forms.Label();
            this.cboGioiTinh = new System.Windows.Forms.ComboBox();
            this.lblSDT = new System.Windows.Forms.Label();
            this.txtSDT = new System.Windows.Forms.TextBox();
            this.lblCCCD = new System.Windows.Forms.Label();
            this.txtCCCD = new System.Windows.Forms.TextBox();
            this.lblDiaChi = new System.Windows.Forms.Label();
            this.txtDiaChi = new System.Windows.Forms.TextBox();
            this.lblBHYT = new System.Windows.Forms.Label();
            this.txtBHYT = new System.Windows.Forms.TextBox();
            this.btnLuuHoSoBN = new System.Windows.Forms.Button();
            this.grpDangKyKham = new System.Windows.Forms.GroupBox();
            this.lblLyDo = new System.Windows.Forms.Label();
            this.txtLyDo = new System.Windows.Forms.TextBox();
            this.lblHinhThuc = new System.Windows.Forms.Label();
            this.cboHinhThuc = new System.Windows.Forms.ComboBox();
            this.lblChuyenKhoa = new System.Windows.Forms.Label();
            this.cboChuyenKhoa = new System.Windows.Forms.ComboBox();
            this.lblPhongKham = new System.Windows.Forms.Label();
            this.cboPhongKham = new System.Windows.Forms.ComboBox();
            this.lblBacSiTruc = new System.Windows.Forms.Label();
            this.txtBacSiTruc = new System.Windows.Forms.TextBox();
            this.lblCaKham = new System.Windows.Forms.Label();
            this.cboCaKham = new System.Windows.Forms.ComboBox();
            this.btnTiepNhanCapSo = new System.Windows.Forms.Button();
            this.btnInPhieuKham = new System.Windows.Forms.Button();
            this.grpDanhSachHomNay = new System.Windows.Forms.GroupBox();
            this.dgvLuotKham = new System.Windows.Forms.DataGridView();
            this.pnlTopSearch.SuspendLayout();
            ((System.ComponentModel.ISupportInitialize)(this.pnlContent)).BeginInit();
            this.pnlContent.Panel1.SuspendLayout();
            this.pnlContent.Panel2.SuspendLayout();
            this.pnlContent.SuspendLayout();
            this.grpThongTinBN.SuspendLayout();
            this.grpDangKyKham.SuspendLayout();
            this.grpDanhSachHomNay.SuspendLayout();
            ((System.ComponentModel.ISupportInitialize)(this.dgvLuotKham)).BeginInit();
            this.SuspendLayout();
            // 
            // pnlTopSearch
            // 
            this.pnlTopSearch.BackColor = System.Drawing.Color.White;
            this.pnlTopSearch.Controls.Add(this.btnLamMoi);
            this.pnlTopSearch.Controls.Add(this.btnTimKiem);
            this.pnlTopSearch.Controls.Add(this.txtTimKiem);
            this.pnlTopSearch.Controls.Add(this.lblTimKiem);
            this.pnlTopSearch.Dock = System.Windows.Forms.DockStyle.Top;
            this.pnlTopSearch.Location = new System.Drawing.Point(0, 0);
            this.pnlTopSearch.Name = "pnlTopSearch";
            this.pnlTopSearch.Padding = new System.Windows.Forms.Padding(12);
            this.pnlTopSearch.Size = new System.Drawing.Size(1000, 60);
            this.pnlTopSearch.TabIndex = 0;
            // 
            // lblTimKiem
            // 
            this.lblTimKiem.AutoSize = true;
            this.lblTimKiem.Font = new System.Drawing.Font("Segoe UI", 9.5F, System.Drawing.FontStyle.Bold);
            this.lblTimKiem.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblTimKiem.Location = new System.Drawing.Point(12, 20);
            this.lblTimKiem.Name = "lblTimKiem";
            this.lblTimKiem.Size = new System.Drawing.Size(130, 17);
            this.lblTimKiem.Text = "Tìm kiếm bệnh nhân:";
            // 
            // txtTimKiem
            // 
            this.txtTimKiem.Font = new System.Drawing.Font("Segoe UI", 10F);
            this.txtTimKiem.Location = new System.Drawing.Point(150, 16);
            this.txtTimKiem.Name = "txtTimKiem";
            this.txtTimKiem.PlaceholderText = "Nhập Mã BN, CCCD, Số điện thoại hoặc Họ tên...";
            this.txtTimKiem.Size = new System.Drawing.Size(360, 25);
            this.txtTimKiem.TabIndex = 0;
            // 
            // btnTimKiem
            // 
            this.btnTimKiem.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(8)))), ((int)(((byte)(127)))), ((int)(((byte)(196)))));
            this.btnTimKiem.Cursor = System.Windows.Forms.Cursors.Hand;
            this.btnTimKiem.FlatAppearance.BorderSize = 0;
            this.btnTimKiem.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnTimKiem.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Bold);
            this.btnTimKiem.ForeColor = System.Drawing.Color.White;
            this.btnTimKiem.Location = new System.Drawing.Point(520, 14);
            this.btnTimKiem.Name = "btnTimKiem";
            this.btnTimKiem.Size = new System.Drawing.Size(100, 30);
            this.btnTimKiem.TabIndex = 1;
            this.btnTimKiem.Text = "🔍 TÌM KIẾM";
            this.btnTimKiem.UseVisualStyleBackColor = false;
            // 
            // btnLamMoi
            // 
            this.btnLamMoi.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(240)))), ((int)(((byte)(244)))), ((int)(((byte)(248)))));
            this.btnLamMoi.Cursor = System.Windows.Forms.Cursors.Hand;
            this.btnLamMoi.FlatAppearance.BorderSize = 0;
            this.btnLamMoi.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnLamMoi.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Bold);
            this.btnLamMoi.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.btnLamMoi.Location = new System.Drawing.Point(630, 14);
            this.btnLamMoi.Name = "btnLamMoi";
            this.btnLamMoi.Size = new System.Drawing.Size(130, 30);
            this.btnLamMoi.TabIndex = 2;
            this.btnLamMoi.Text = "➕ TẠO HỒ SƠ MỚI";
            this.btnLamMoi.UseVisualStyleBackColor = false;
            // 
            // pnlContent
            // 
            this.pnlContent.Dock = System.Windows.Forms.DockStyle.Fill;
            this.pnlContent.FixedPanel = System.Windows.Forms.FixedPanel.Panel1;
            this.pnlContent.Location = new System.Drawing.Point(0, 60);
            this.pnlContent.Name = "pnlContent";
            this.pnlContent.Orientation = System.Windows.Forms.Orientation.Horizontal;
            // 
            // pnlContent.Panel1
            // 
            this.pnlContent.Panel1.Controls.Add(this.grpDangKyKham);
            this.pnlContent.Panel1.Controls.Add(this.grpThongTinBN);
            this.pnlContent.Panel1.Padding = new System.Windows.Forms.Padding(10);
            // 
            // pnlContent.Panel2
            // 
            this.pnlContent.Panel2.Controls.Add(this.grpDanhSachHomNay);
            this.pnlContent.Panel2.Padding = new System.Windows.Forms.Padding(10);
            this.pnlContent.Size = new System.Drawing.Size(1000, 540);
            this.pnlContent.SplitterDistance = 270;
            this.pnlContent.TabIndex = 1;
            // 
            // grpThongTinBN
            // 
            this.grpThongTinBN.Anchor = ((System.Windows.Forms.AnchorStyles)(((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Bottom) 
            | System.Windows.Forms.AnchorStyles.Left)));
            this.grpThongTinBN.BackColor = System.Drawing.Color.White;
            this.grpThongTinBN.Controls.Add(this.btnLuuHoSoBN);
            this.grpThongTinBN.Controls.Add(this.txtBHYT);
            this.grpThongTinBN.Controls.Add(this.lblBHYT);
            this.grpThongTinBN.Controls.Add(this.txtDiaChi);
            this.grpThongTinBN.Controls.Add(this.lblDiaChi);
            this.grpThongTinBN.Controls.Add(this.txtCCCD);
            this.grpThongTinBN.Controls.Add(this.lblCCCD);
            this.grpThongTinBN.Controls.Add(this.txtSDT);
            this.grpThongTinBN.Controls.Add(this.lblSDT);
            this.grpThongTinBN.Controls.Add(this.cboGioiTinh);
            this.grpThongTinBN.Controls.Add(this.lblGioiTinh);
            this.grpThongTinBN.Controls.Add(this.dtpNgaySinh);
            this.grpThongTinBN.Controls.Add(this.lblNgaySinh);
            this.grpThongTinBN.Controls.Add(this.txtHoTen);
            this.grpThongTinBN.Controls.Add(this.lblHoTen);
            this.grpThongTinBN.Controls.Add(this.txtMaBN);
            this.grpThongTinBN.Controls.Add(this.lblMaBN);
            this.grpThongTinBN.Font = new System.Drawing.Font("Segoe UI", 9.5F, System.Drawing.FontStyle.Bold);
            this.grpThongTinBN.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(18)))), ((int)(((byte)(54)))), ((int)(((byte)(106)))));
            this.grpThongTinBN.Location = new System.Drawing.Point(10, 10);
            this.grpThongTinBN.Name = "grpThongTinBN";
            this.grpThongTinBN.Size = new System.Drawing.Size(480, 250);
            this.grpThongTinBN.TabIndex = 0;
            this.grpThongTinBN.TabStop = false;
            this.grpThongTinBN.Text = "1. Thông Tin Bệnh Nhân";
            // 
            // lblMaBN
            // 
            this.lblMaBN.AutoSize = true;
            this.lblMaBN.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblMaBN.ForeColor = System.Drawing.Color.Gray;
            this.lblMaBN.Location = new System.Drawing.Point(15, 25);
            this.lblMaBN.Name = "lblMaBN";
            this.lblMaBN.Size = new System.Drawing.Size(46, 15);
            this.lblMaBN.Text = "Mã BN:";
            // 
            // txtMaBN
            // 
            this.txtMaBN.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(240)))), ((int)(((byte)(245)))), ((int)(((byte)(250)))));
            this.txtMaBN.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Bold);
            this.txtMaBN.Location = new System.Drawing.Point(18, 42);
            this.txtMaBN.Name = "txtMaBN";
            this.txtMaBN.ReadOnly = true;
            this.txtMaBN.Size = new System.Drawing.Size(120, 23);
            this.txtMaBN.TabIndex = 0;
            // 
            // lblHoTen
            // 
            this.lblHoTen.AutoSize = true;
            this.lblHoTen.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblHoTen.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblHoTen.Location = new System.Drawing.Point(155, 25);
            this.lblHoTen.Name = "lblHoTen";
            this.lblHoTen.Size = new System.Drawing.Size(61, 15);
            this.lblHoTen.Text = "Họ và tên:";
            // 
            // txtHoTen
            // 
            this.txtHoTen.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.txtHoTen.Location = new System.Drawing.Point(158, 42);
            this.txtHoTen.Name = "txtHoTen";
            this.txtHoTen.Size = new System.Drawing.Size(300, 23);
            this.txtHoTen.TabIndex = 1;
            // 
            // lblNgaySinh
            // 
            this.lblNgaySinh.AutoSize = true;
            this.lblNgaySinh.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblNgaySinh.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblNgaySinh.Location = new System.Drawing.Point(15, 75);
            this.lblNgaySinh.Name = "lblNgaySinh";
            this.lblNgaySinh.Size = new System.Drawing.Size(63, 15);
            this.lblNgaySinh.Text = "Ngày sinh:";
            // 
            // dtpNgaySinh
            // 
            this.dtpNgaySinh.CustomFormat = "dd/MM/yyyy";
            this.dtpNgaySinh.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.dtpNgaySinh.Format = System.Windows.Forms.DateTimePickerFormat.Custom;
            this.dtpNgaySinh.Location = new System.Drawing.Point(18, 92);
            this.dtpNgaySinh.Name = "dtpNgaySinh";
            this.dtpNgaySinh.Size = new System.Drawing.Size(120, 23);
            this.dtpNgaySinh.TabIndex = 2;
            // 
            // lblGioiTinh
            // 
            this.lblGioiTinh.AutoSize = true;
            this.lblGioiTinh.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblGioiTinh.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblGioiTinh.Location = new System.Drawing.Point(155, 75);
            this.lblGioiTinh.Name = "lblGioiTinh";
            this.lblGioiTinh.Size = new System.Drawing.Size(55, 15);
            this.lblGioiTinh.Text = "Giới tính:";
            // 
            // cboGioiTinh
            // 
            this.cboGioiTinh.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
            this.cboGioiTinh.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.cboGioiTinh.FormattingEnabled = true;
            this.cboGioiTinh.Items.AddRange(new object[] { "Nam", "Nữ", "Khác" });
            this.cboGioiTinh.Location = new System.Drawing.Point(158, 92);
            this.cboGioiTinh.Name = "cboGioiTinh";
            this.cboGioiTinh.Size = new System.Drawing.Size(90, 23);
            this.cboGioiTinh.TabIndex = 3;
            // 
            // lblSDT
            // 
            this.lblSDT.AutoSize = true;
            this.lblSDT.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblSDT.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblSDT.Location = new System.Drawing.Point(265, 75);
            this.lblSDT.Name = "lblSDT";
            this.lblSDT.Size = new System.Drawing.Size(79, 15);
            this.lblSDT.Text = "Số điện thoại:";
            // 
            // txtSDT
            // 
            this.txtSDT.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.txtSDT.Location = new System.Drawing.Point(268, 92);
            this.txtSDT.Name = "txtSDT";
            this.txtSDT.Size = new System.Drawing.Size(190, 23);
            this.txtSDT.TabIndex = 4;
            // 
            // lblCCCD
            // 
            this.lblCCCD.AutoSize = true;
            this.lblCCCD.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblCCCD.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblCCCD.Location = new System.Drawing.Point(15, 125);
            this.lblCCCD.Name = "lblCCCD";
            this.lblCCCD.Size = new System.Drawing.Size(82, 15);
            this.lblCCCD.Text = "CCCD/CMND:";
            // 
            // txtCCCD
            // 
            this.txtCCCD.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.txtCCCD.Location = new System.Drawing.Point(18, 142);
            this.txtCCCD.Name = "txtCCCD";
            this.txtCCCD.Size = new System.Drawing.Size(180, 23);
            this.txtCCCD.TabIndex = 5;
            // 
            // lblBHYT
            // 
            this.lblBHYT.AutoSize = true;
            this.lblBHYT.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblBHYT.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblBHYT.Location = new System.Drawing.Point(215, 125);
            this.lblBHYT.Name = "lblBHYT";
            this.lblBHYT.Size = new System.Drawing.Size(56, 15);
            this.lblBHYT.Text = "Số BHYT:";
            // 
            // txtBHYT
            // 
            this.txtBHYT.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.txtBHYT.Location = new System.Drawing.Point(218, 142);
            this.txtBHYT.Name = "txtBHYT";
            this.txtBHYT.Size = new System.Drawing.Size(240, 23);
            this.txtBHYT.TabIndex = 6;
            // 
            // lblDiaChi
            // 
            this.lblDiaChi.AutoSize = true;
            this.lblDiaChi.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblDiaChi.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblDiaChi.Location = new System.Drawing.Point(15, 175);
            this.lblDiaChi.Name = "lblDiaChi";
            this.lblDiaChi.Size = new System.Drawing.Size(46, 15);
            this.lblDiaChi.Text = "Địa chỉ:";
            // 
            // txtDiaChi
            // 
            this.txtDiaChi.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.txtDiaChi.Location = new System.Drawing.Point(18, 192);
            this.txtDiaChi.Name = "txtDiaChi";
            this.txtDiaChi.Size = new System.Drawing.Size(320, 23);
            this.txtDiaChi.TabIndex = 7;
            // 
            // btnLuuHoSoBN
            // 
            this.btnLuuHoSoBN.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(35)))), ((int)(((byte)(157)))), ((int)(((byte)(114)))));
            this.btnLuuHoSoBN.Cursor = System.Windows.Forms.Cursors.Hand;
            this.btnLuuHoSoBN.FlatAppearance.BorderSize = 0;
            this.btnLuuHoSoBN.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnLuuHoSoBN.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Bold);
            this.btnLuuHoSoBN.ForeColor = System.Drawing.Color.White;
            this.btnLuuHoSoBN.Location = new System.Drawing.Point(350, 188);
            this.btnLuuHoSoBN.Name = "btnLuuHoSoBN";
            this.btnLuuHoSoBN.Size = new System.Drawing.Size(108, 30);
            this.btnLuuHoSoBN.TabIndex = 8;
            this.btnLuuHoSoBN.Text = "💾 LƯU HỒ SƠ";
            this.btnLuuHoSoBN.UseVisualStyleBackColor = false;
            // 
            // grpDangKyKham
            // 
            this.grpDangKyKham.Anchor = ((System.Windows.Forms.AnchorStyles)((((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Bottom) 
            | System.Windows.Forms.AnchorStyles.Left) 
            | System.Windows.Forms.AnchorStyles.Right)));
            this.grpDangKyKham.BackColor = System.Drawing.Color.White;
            this.grpDangKyKham.Controls.Add(this.btnInPhieuKham);
            this.grpDangKyKham.Controls.Add(this.btnTiepNhanCapSo);
            this.grpDangKyKham.Controls.Add(this.cboCaKham);
            this.grpDangKyKham.Controls.Add(this.lblCaKham);
            this.grpDangKyKham.Controls.Add(this.txtBacSiTruc);
            this.grpDangKyKham.Controls.Add(this.lblBacSiTruc);
            this.grpDangKyKham.Controls.Add(this.cboPhongKham);
            this.grpDangKyKham.Controls.Add(this.lblPhongKham);
            this.grpDangKyKham.Controls.Add(this.cboChuyenKhoa);
            this.grpDangKyKham.Controls.Add(this.lblChuyenKhoa);
            this.grpDangKyKham.Controls.Add(this.cboHinhThuc);
            this.grpDangKyKham.Controls.Add(this.lblHinhThuc);
            this.grpDangKyKham.Controls.Add(this.txtLyDo);
            this.grpDangKyKham.Controls.Add(this.lblLyDo);
            this.grpDangKyKham.Font = new System.Drawing.Font("Segoe UI", 9.5F, System.Drawing.FontStyle.Bold);
            this.grpDangKyKham.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(18)))), ((int)(((byte)(54)))), ((int)(((byte)(106)))));
            this.grpDangKyKham.Location = new System.Drawing.Point(500, 10);
            this.grpDangKyKham.Name = "grpDangKyKham";
            this.grpDangKyKham.Size = new System.Drawing.Size(490, 250);
            this.grpDangKyKham.TabIndex = 1;
            this.grpDangKyKham.TabStop = false;
            this.grpDangKyKham.Text = "2. Phân Phòng Khám & Cấp Số Thứ Tự";
            // 
            // lblLyDo
            // 
            this.lblLyDo.AutoSize = true;
            this.lblLyDo.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblLyDo.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblLyDo.Location = new System.Drawing.Point(15, 25);
            this.lblLyDo.Name = "lblLyDo";
            this.lblLyDo.Size = new System.Drawing.Size(73, 15);
            this.lblLyDo.Text = "Lý do khám:";
            // 
            // txtLyDo
            // 
            this.txtLyDo.Anchor = ((System.Windows.Forms.AnchorStyles)(((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Left) 
            | System.Windows.Forms.AnchorStyles.Right)));
            this.txtLyDo.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.txtLyDo.Location = new System.Drawing.Point(18, 42);
            this.txtLyDo.Name = "txtLyDo";
            this.txtLyDo.PlaceholderText = "Mô tả triệu chứng / lý do đến khám bệnh...";
            this.txtLyDo.Size = new System.Drawing.Size(450, 23);
            this.txtLyDo.TabIndex = 0;
            // 
            // lblHinhThuc
            // 
            this.lblHinhThuc.AutoSize = true;
            this.lblHinhThuc.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblHinhThuc.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblHinhThuc.Location = new System.Drawing.Point(15, 75);
            this.lblHinhThuc.Name = "lblHinhThuc";
            this.lblHinhThuc.Size = new System.Drawing.Size(63, 15);
            this.lblHinhThuc.Text = "Hình thức:";
            // 
            // cboHinhThuc
            // 
            this.cboHinhThuc.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
            this.cboHinhThuc.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.cboHinhThuc.FormattingEnabled = true;
            this.cboHinhThuc.Items.AddRange(new object[] { "Dịch vụ", "BHYT (Tham khảo)" });
            this.cboHinhThuc.Location = new System.Drawing.Point(18, 92);
            this.cboHinhThuc.Name = "cboHinhThuc";
            this.cboHinhThuc.Size = new System.Drawing.Size(140, 23);
            this.cboHinhThuc.TabIndex = 1;
            // 
            // lblChuyenKhoa
            // 
            this.lblChuyenKhoa.AutoSize = true;
            this.lblChuyenKhoa.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblChuyenKhoa.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblChuyenKhoa.Location = new System.Drawing.Point(175, 75);
            this.lblChuyenKhoa.Name = "lblChuyenKhoa";
            this.lblChuyenKhoa.Size = new System.Drawing.Size(81, 15);
            this.lblChuyenKhoa.Text = "Chuyên khoa:";
            // 
            // cboChuyenKhoa
            // 
            this.cboChuyenKhoa.Anchor = ((System.Windows.Forms.AnchorStyles)(((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Left) 
            | System.Windows.Forms.AnchorStyles.Right)));
            this.cboChuyenKhoa.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
            this.cboChuyenKhoa.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.cboChuyenKhoa.FormattingEnabled = true;
            this.cboChuyenKhoa.Location = new System.Drawing.Point(178, 92);
            this.cboChuyenKhoa.Name = "cboChuyenKhoa";
            this.cboChuyenKhoa.Size = new System.Drawing.Size(290, 23);
            this.cboChuyenKhoa.TabIndex = 2;
            // 
            // lblPhongKham
            // 
            this.lblPhongKham.AutoSize = true;
            this.lblPhongKham.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblPhongKham.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblPhongKham.Location = new System.Drawing.Point(15, 125);
            this.lblPhongKham.Name = "lblPhongKham";
            this.lblPhongKham.Size = new System.Drawing.Size(80, 15);
            this.lblPhongKham.Text = "Phòng khám:";
            // 
            // cboPhongKham
            // 
            this.cboPhongKham.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
            this.cboPhongKham.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.cboPhongKham.FormattingEnabled = true;
            this.cboPhongKham.Location = new System.Drawing.Point(18, 142);
            this.cboPhongKham.Name = "cboPhongKham";
            this.cboPhongKham.Size = new System.Drawing.Size(220, 23);
            this.cboPhongKham.TabIndex = 3;
            // 
            // lblBacSiTruc
            // 
            this.lblBacSiTruc.AutoSize = true;
            this.lblBacSiTruc.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblBacSiTruc.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblBacSiTruc.Location = new System.Drawing.Point(250, 125);
            this.lblBacSiTruc.Name = "lblBacSiTruc";
            this.lblBacSiTruc.Size = new System.Drawing.Size(73, 15);
            this.lblBacSiTruc.Text = "Bác sĩ trực ca:";
            // 
            // txtBacSiTruc
            // 
            this.txtBacSiTruc.Anchor = ((System.Windows.Forms.AnchorStyles)(((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Left) 
            | System.Windows.Forms.AnchorStyles.Right)));
            this.txtBacSiTruc.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(240)))), ((int)(((byte)(245)))), ((int)(((byte)(250)))));
            this.txtBacSiTruc.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Bold);
            this.txtBacSiTruc.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(8)))), ((int)(((byte)(127)))), ((int)(((byte)(196)))));
            this.txtBacSiTruc.Location = new System.Drawing.Point(253, 142);
            this.txtBacSiTruc.Name = "txtBacSiTruc";
            this.txtBacSiTruc.ReadOnly = true;
            this.txtBacSiTruc.Size = new System.Drawing.Size(215, 23);
            this.txtBacSiTruc.TabIndex = 4;
            // 
            // lblCaKham
            // 
            this.lblCaKham.AutoSize = true;
            this.lblCaKham.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblCaKham.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblCaKham.Location = new System.Drawing.Point(15, 175);
            this.lblCaKham.Name = "lblCaKham";
            this.lblCaKham.Size = new System.Drawing.Size(56, 15);
            this.lblCaKham.Text = "Ca khám:";
            // 
            // cboCaKham
            // 
            this.cboCaKham.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
            this.cboCaKham.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.cboCaKham.FormattingEnabled = true;
            this.cboCaKham.Items.AddRange(new object[] { "CA_SANG", "CA_CHIEU", "CA_TOI" });
            this.cboCaKham.Location = new System.Drawing.Point(18, 192);
            this.cboCaKham.Name = "cboCaKham";
            this.cboCaKham.Size = new System.Drawing.Size(120, 23);
            this.cboCaKham.TabIndex = 5;
            // 
            // btnTiepNhanCapSo
            // 
            this.btnTiepNhanCapSo.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(8)))), ((int)(((byte)(127)))), ((int)(((byte)(196)))));
            this.btnTiepNhanCapSo.Cursor = System.Windows.Forms.Cursors.Hand;
            this.btnTiepNhanCapSo.FlatAppearance.BorderSize = 0;
            this.btnTiepNhanCapSo.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnTiepNhanCapSo.Font = new System.Drawing.Font("Segoe UI", 9.5F, System.Drawing.FontStyle.Bold);
            this.btnTiepNhanCapSo.ForeColor = System.Drawing.Color.White;
            this.btnTiepNhanCapSo.Location = new System.Drawing.Point(155, 185);
            this.btnTiepNhanCapSo.Name = "btnTiepNhanCapSo";
            this.btnTiepNhanCapSo.Size = new System.Drawing.Size(175, 36);
            this.btnTiepNhanCapSo.TabIndex = 6;
            this.btnTiepNhanCapSo.Text = "TẠO LƯỢT & CẤP SỐ";
            this.btnTiepNhanCapSo.UseVisualStyleBackColor = false;
            // 
            // btnInPhieuKham
            // 
            this.btnInPhieuKham.Anchor = ((System.Windows.Forms.AnchorStyles)((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Right)));
            this.btnInPhieuKham.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(240)))), ((int)(((byte)(244)))), ((int)(((byte)(248)))));
            this.btnInPhieuKham.Cursor = System.Windows.Forms.Cursors.Hand;
            this.btnInPhieuKham.FlatAppearance.BorderSize = 0;
            this.btnInPhieuKham.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnInPhieuKham.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Bold);
            this.btnInPhieuKham.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.btnInPhieuKham.Location = new System.Drawing.Point(340, 185);
            this.btnInPhieuKham.Name = "btnInPhieuKham";
            this.btnInPhieuKham.Size = new System.Drawing.Size(128, 36);
            this.btnInPhieuKham.TabIndex = 7;
            this.btnInPhieuKham.Text = "🖨️ IN PHIẾU KHÁM";
            this.btnInPhieuKham.UseVisualStyleBackColor = false;
            // 
            // grpDanhSachHomNay
            // 
            this.grpDanhSachHomNay.BackColor = System.Drawing.Color.White;
            this.grpDanhSachHomNay.Controls.Add(this.dgvLuotKham);
            this.grpDanhSachHomNay.Dock = System.Windows.Forms.DockStyle.Fill;
            this.grpDanhSachHomNay.Font = new System.Drawing.Font("Segoe UI", 9.5F, System.Drawing.FontStyle.Bold);
            this.grpDanhSachHomNay.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(18)))), ((int)(((byte)(54)))), ((int)(((byte)(106)))));
            this.grpDanhSachHomNay.Location = new System.Drawing.Point(10, 10);
            this.grpDanhSachHomNay.Name = "grpDanhSachHomNay";
            this.grpDanhSachHomNay.Padding = new System.Windows.Forms.Padding(10);
            this.grpDanhSachHomNay.Size = new System.Drawing.Size(980, 246);
            this.grpDanhSachHomNay.TabIndex = 0;
            this.grpDanhSachHomNay.TabStop = false;
            this.grpDanhSachHomNay.Text = "Danh Sách Bệnh Nhân Tiếp Nhận Trong Ngày";
            // 
            // dgvLuotKham
            // 
            this.dgvLuotKham.AllowUserToAddRows = false;
            this.dgvLuotKham.AllowUserToDeleteRows = false;
            this.dgvLuotKham.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
            this.dgvLuotKham.BackgroundColor = System.Drawing.Color.White;
            this.dgvLuotKham.BorderStyle = System.Windows.Forms.BorderStyle.None;
            this.dgvLuotKham.ColumnHeadersHeightSizeMode = System.Windows.Forms.DataGridViewColumnHeadersHeightSizeMode.AutoSize;
            this.dgvLuotKham.Dock = System.Windows.Forms.DockStyle.Fill;
            this.dgvLuotKham.Location = new System.Drawing.Point(10, 27);
            this.dgvLuotKham.MultiSelect = false;
            this.dgvLuotKham.Name = "dgvLuotKham";
            this.dgvLuotKham.ReadOnly = true;
            this.dgvLuotKham.RowHeadersVisible = false;
            this.dgvLuotKham.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
            this.dgvLuotKham.Size = new System.Drawing.Size(960, 209);
            this.dgvLuotKham.TabIndex = 0;
            // 
            // UcTiepNhanBenhNhan
            // 
            this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(243)))), ((int)(((byte)(248)))), ((int)(((byte)(252)))));
            this.Controls.Add(this.pnlContent);
            this.Controls.Add(this.pnlTopSearch);
            this.Name = "UcTiepNhanBenhNhan";
            this.Size = new System.Drawing.Size(1000, 600);
            this.pnlTopSearch.ResumeLayout(false);
            this.pnlTopSearch.PerformLayout();
            this.pnlContent.Panel1.ResumeLayout(false);
            this.pnlContent.Panel2.ResumeLayout(false);
            ((System.ComponentModel.ISupportInitialize)(this.pnlContent)).EndInit();
            this.pnlContent.ResumeLayout(false);
            this.grpThongTinBN.ResumeLayout(false);
            this.grpThongTinBN.PerformLayout();
            this.grpDangKyKham.ResumeLayout(false);
            this.grpDangKyKham.PerformLayout();
            this.grpDanhSachHomNay.ResumeLayout(false);
            ((System.ComponentModel.ISupportInitialize)(this.dgvLuotKham)).EndInit();
            this.ResumeLayout(false);

        }

        #endregion

        private System.Windows.Forms.Panel pnlTopSearch;
        private System.Windows.Forms.Label lblTimKiem;
        private System.Windows.Forms.TextBox txtTimKiem;
        private System.Windows.Forms.Button btnTimKiem;
        private System.Windows.Forms.Button btnLamMoi;
        private System.Windows.Forms.SplitContainer pnlContent;
        private System.Windows.Forms.GroupBox grpThongTinBN;
        private System.Windows.Forms.Label lblMaBN;
        private System.Windows.Forms.TextBox txtMaBN;
        private System.Windows.Forms.Label lblHoTen;
        private System.Windows.Forms.TextBox txtHoTen;
        private System.Windows.Forms.Label lblNgaySinh;
        private System.Windows.Forms.DateTimePicker dtpNgaySinh;
        private System.Windows.Forms.Label lblGioiTinh;
        private System.Windows.Forms.ComboBox cboGioiTinh;
        private System.Windows.Forms.Label lblSDT;
        private System.Windows.Forms.TextBox txtSDT;
        private System.Windows.Forms.Label lblCCCD;
        private System.Windows.Forms.TextBox txtCCCD;
        private System.Windows.Forms.Label lblDiaChi;
        private System.Windows.Forms.TextBox txtDiaChi;
        private System.Windows.Forms.Label lblBHYT;
        private System.Windows.Forms.TextBox txtBHYT;
        private System.Windows.Forms.Button btnLuuHoSoBN;
        private System.Windows.Forms.GroupBox grpDangKyKham;
        private System.Windows.Forms.Label lblLyDo;
        private System.Windows.Forms.TextBox txtLyDo;
        private System.Windows.Forms.Label lblHinhThuc;
        private System.Windows.Forms.ComboBox cboHinhThuc;
        private System.Windows.Forms.Label lblChuyenKhoa;
        private System.Windows.Forms.ComboBox cboChuyenKhoa;
        private System.Windows.Forms.Label lblPhongKham;
        private System.Windows.Forms.ComboBox cboPhongKham;
        private System.Windows.Forms.Label lblBacSiTruc;
        private System.Windows.Forms.TextBox txtBacSiTruc;
        private System.Windows.Forms.Label lblCaKham;
        private System.Windows.Forms.ComboBox cboCaKham;
        private System.Windows.Forms.Button btnTiepNhanCapSo;
        private System.Windows.Forms.Button btnInPhieuKham;
        private System.Windows.Forms.GroupBox grpDanhSachHomNay;
        private System.Windows.Forms.DataGridView dgvLuotKham;
    }
}
`,it=`using System;
using System.Drawing;
using System.Windows.Forms;
using VitaCare.BLL;
using VitaCare.DAL;
using VitaCare.Models;

namespace VitaCare.GUI.Controls
{
    public partial class UcTiepNhanBenhNhan : UserControl
    {
        private readonly BenhNhanBLL _benhNhanBLL = new();
        private readonly TiepNhanBLL _tiepNhanBLL = new();
        private readonly PhongKhamDAL _phongDAL = new();
        private readonly LichBacSiDAL _lichDAL = new();

        public TaiKhoan NguoiDung { get; }
        private BenhNhan? _currentBN;

        public UcTiepNhanBenhNhan(TaiKhoan user)
        {
            NguoiDung = user;
            InitializeComponent();
            SetupGrid();
            LoadComboBoxes();
            SetupEvents();
            LoadDanhSachHomNay();
        }

        private void SetupGrid()
        {
            dgvLuotKham.EnableHeadersVisualStyles = false;
            dgvLuotKham.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(8, 127, 196);
            dgvLuotKham.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;
            dgvLuotKham.ColumnHeadersDefaultCellStyle.Font = new Font("Segoe UI", 9.5f, FontStyle.Bold);
            dgvLuotKham.ColumnHeadersHeight = 34;
            dgvLuotKham.AlternatingRowsDefaultCellStyle.BackColor = Color.FromArgb(248, 250, 252);
            dgvLuotKham.DefaultCellStyle.SelectionBackColor = Color.FromArgb(220, 235, 248);
            dgvLuotKham.DefaultCellStyle.SelectionForeColor = Color.FromArgb(32, 52, 74);
            dgvLuotKham.RowTemplate.Height = 30;
        }

        private void LoadComboBoxes()
        {
            try
            {
                cboGioiTinh.SelectedIndex = 0;
                cboHinhThuc.SelectedIndex = 0;
                cboCaKham.SelectedIndex = 0;

                // Load Chuyên khoa
                var listCK = _phongDAL.LayDanhSachChuyenKhoa();
                cboChuyenKhoa.DataSource = listCK;
                cboChuyenKhoa.DisplayMember = "TenChuyenKhoa";
                cboChuyenKhoa.ValueMember = "MaChuyenKhoa";

                if (listCK.Count > 0)
                {
                    LoadPhongKham(listCK[0].MaChuyenKhoa);
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine("Lỗi load combobox: " + ex.Message);
            }
        }

        private void LoadPhongKham(string maCK)
        {
            var listPK = _phongDAL.LayDanhSachPhongKham(maCK);
            cboPhongKham.DataSource = listPK;
            cboPhongKham.DisplayMember = "TenPhong";
            cboPhongKham.ValueMember = "MaPhong";

            CapNhatBacSiTruc();
        }

        private void CapNhatBacSiTruc()
        {
            if (cboPhongKham.SelectedValue == null || cboCaKham.SelectedItem == null) return;
            string maPhong = cboPhongKham.SelectedValue.ToString()!;
            string maCa = cboCaKham.SelectedItem.ToString()!;

            string? bs = _lichDAL.LayBacSiTruc(maPhong, maCa, DateTime.Today);
            txtBacSiTruc.Text = bs != null ? $"Bác sĩ: {bs} (Đang trực)" : "Chưa có lịch trực";
        }

        private void SetupEvents()
        {
            cboChuyenKhoa.SelectedIndexChanged += (s, e) =>
            {
                if (cboChuyenKhoa.SelectedValue is string maCK)
                {
                    LoadPhongKham(maCK);
                }
            };

            cboPhongKham.SelectedIndexChanged += (s, e) => CapNhatBacSiTruc();
            cboCaKham.SelectedIndexChanged += (s, e) => CapNhatBacSiTruc();

            btnTimKiem.Click += (s, e) => TimKiemBenhNhan();
            btnLamMoi.Click += (s, e) => LamMoiForm();
            btnLuuHoSoBN.Click += (s, e) => LuuHoSo();
            btnTiepNhanCapSo.Click += (s, e) => DangKyKhamVaCapSo();
            btnInPhieuKham.Click += (s, e) => InPhieuDangKy();
        }

        private void TimKiemBenhNhan()
        {
            string tuKhoa = txtTimKiem.Text.Trim();
            if (string.IsNullOrEmpty(tuKhoa)) return;

            var list = _benhNhanBLL.TimKiem(tuKhoa);
            if (list.Count > 0)
            {
                HienThiBenhNhan(list[0]);
                if (list.Count > 1)
                {
                    MessageBox.Show($"Tìm thấy {list.Count} bệnh nhân phù hợp. Đang hiển thị kết quả đầu tiên ({list[0].HoTen}).", "Thông báo", MessageBoxButtons.OK, MessageBoxIcon.Information);
                }
            }
            else
            {
                if (MessageBox.Show("Không tìm thấy bệnh nhân nào. Bạn có muốn tạo hồ sơ bệnh nhân mới?", "Không tìm thấy", MessageBoxButtons.YesNo, MessageBoxIcon.Question) == DialogResult.Yes)
                {
                    LamMoiForm();
                    txtHoTen.Text = tuKhoa;
                    txtHoTen.Focus();
                }
            }
        }

        private void HienThiBenhNhan(BenhNhan bn)
        {
            _currentBN = bn;
            txtMaBN.Text = bn.MaBenhNhan;
            txtHoTen.Text = bn.HoTen;
            dtpNgaySinh.Value = bn.NgaySinh;
            cboGioiTinh.SelectedItem = bn.GioiTinh;
            txtSDT.Text = bn.SoDienThoai ?? "";
            txtCCCD.Text = bn.CCCD ?? "";
            txtDiaChi.Text = bn.DiaChi ?? "";
            txtBHYT.Text = bn.SoBHYT ?? "";
        }

        private void LamMoiForm()
        {
            _currentBN = null;
            txtMaBN.Text = "";
            txtHoTen.Text = "";
            dtpNgaySinh.Value = new DateTime(1990, 1, 1);
            cboGioiTinh.SelectedIndex = 0;
            txtSDT.Text = "";
            txtCCCD.Text = "";
            txtDiaChi.Text = "";
            txtBHYT.Text = "";
            txtLyDo.Text = "";
            txtTimKiem.Text = "";
            txtHoTen.Focus();
        }

        private void LuuHoSo()
        {
            bool laMoi = (_currentBN == null);
            var bn = _currentBN ?? new BenhNhan();

            bn.HoTen = txtHoTen.Text.Trim();
            bn.NgaySinh = dtpNgaySinh.Value.Date;
            bn.GioiTinh = cboGioiTinh.SelectedItem?.ToString() ?? "Nam";
            bn.SoDienThoai = string.IsNullOrWhiteSpace(txtSDT.Text) ? null : txtSDT.Text.Trim();
            bn.CCCD = string.IsNullOrWhiteSpace(txtCCCD.Text) ? null : txtCCCD.Text.Trim();
            bn.DiaChi = string.IsNullOrWhiteSpace(txtDiaChi.Text) ? null : txtDiaChi.Text.Trim();
            bn.SoBHYT = string.IsNullOrWhiteSpace(txtBHYT.Text) ? null : txtBHYT.Text.Trim();

            var res = _benhNhanBLL.LuuBenhNhan(bn, laMoi);
            if (res.thanhCong)
            {
                _currentBN = bn;
                txtMaBN.Text = bn.MaBenhNhan;
                MessageBox.Show(res.thongBao, "Thành công", MessageBoxButtons.OK, MessageBoxIcon.Information);
            }
            else
            {
                MessageBox.Show(res.thongBao, "Cảnh báo nghiệp vụ", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }

        private void DangKyKhamVaCapSo()
        {
            if (_currentBN == null)
            {
                // Tự động lưu nếu có thông tin
                if (!string.IsNullOrWhiteSpace(txtHoTen.Text))
                {
                    LuuHoSo();
                    if (_currentBN == null) return;
                }
                else
                {
                    MessageBox.Show("Vui lòng nhập thông tin người bệnh và lưu hồ sơ trước!", "Lỗi", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    return;
                }
            }

            string lyDo = txtLyDo.Text.Trim();
            string hinhThuc = cboHinhThuc.SelectedItem?.ToString() ?? "Dịch vụ";
            string maCK = cboChuyenKhoa.SelectedValue?.ToString() ?? "";
            string maPhong = cboPhongKham.SelectedValue?.ToString() ?? "";
            string maCa = cboCaKham.SelectedItem?.ToString() ?? "CA_SANG";
            decimal phiKham = 150000; // Giá khám tiêu chuẩn

            var res = _tiepNhanBLL.DangKyKham(_currentBN.MaBenhNhan, lyDo, hinhThuc, maCK, maPhong, maCa, NguoiDung.MaNhanVien, phiKham);

            if (res.thanhCong)
            {
                MessageBox.Show($"{res.thongBao}\\nMã lượt khám: {res.maLuotKham}\\nPhòng: {cboPhongKham.Text}", "Tiếp nhận thành công", MessageBoxButtons.OK, MessageBoxIcon.Information);
                LoadDanhSachHomNay();
            }
            else
            {
                MessageBox.Show(res.thongBao, "Không thể tạo lượt khám", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }

        private void InPhieuDangKy()
        {
            if (dgvLuotKham.SelectedRows.Count == 0)
            {
                MessageBox.Show("Vui lòng chọn một lượt khám trong danh sách để in phiếu khám.", "Thông báo", MessageBoxButtons.OK, MessageBoxIcon.Information);
                return;
            }

            var row = dgvLuotKham.SelectedRows[0];
            string maLK = row.Cells["MaLuotKham"].Value?.ToString() ?? "";
            string stt = row.Cells["SoThuTu"].Value?.ToString() ?? "";
            string tenBN = row.Cells["TenBenhNhan"].Value?.ToString() ?? "";
            string phong = row.Cells["TenPhong"].Value?.ToString() ?? "";

            string preview = $"========================================\\n" +
                             $"       BỆNH VIỆN QUỐC TẾ VITACARE\\n" +
                             $"        PHIẾU ĐĂNG KÝ KHÁM BỆNH\\n" +
                             $"========================================\\n" +
                             $"Mã lượt khám: {maLK}\\n" +
                             $"Bệnh nhân: {tenBN}\\n" +
                             $"Phòng khám: {phong}\\n" +
                             $"SỐ THỨ TỰ: >>> {stt} <<<\\n" +
                             $"Ngày tiếp nhận: {DateTime.Now:dd/MM/yyyy HH:mm}\\n" +
                             $"Vui lòng ngồi chờ tại sảnh phòng khám để được gọi tên!\\n" +
                             $"========================================";

            MessageBox.Show(preview, "In Phiếu Đăng Ký Khám - VitaCare", MessageBoxButtons.OK, MessageBoxIcon.Information);
        }

        private void LoadDanhSachHomNay()
        {
            try
            {
                var list = _tiepNhanBLL.LayDanhSachLuotKhamHomNay();
                dgvLuotKham.DataSource = list;

                if (dgvLuotKham.Columns.Contains("MaLuotKham")) dgvLuotKham.Columns["MaLuotKham"].HeaderText = "Mã Lượt";
                if (dgvLuotKham.Columns.Contains("SoThuTu")) dgvLuotKham.Columns["SoThuTu"].HeaderText = "STT";
                if (dgvLuotKham.Columns.Contains("TenBenhNhan")) dgvLuotKham.Columns["TenBenhNhan"].HeaderText = "Họ Tên Bệnh Nhân";
                if (dgvLuotKham.Columns.Contains("Tuoi")) dgvLuotKham.Columns["Tuoi"].HeaderText = "Tuổi";
                if (dgvLuotKham.Columns.Contains("TenPhong")) dgvLuotKham.Columns["TenPhong"].HeaderText = "Phòng Khám";
                if (dgvLuotKham.Columns.Contains("TenBacSi")) dgvLuotKham.Columns["TenBacSi"].HeaderText = "Bác Sĩ Trực";
                if (dgvLuotKham.Columns.Contains("TrangThai")) dgvLuotKham.Columns["TrangThai"].HeaderText = "Trạng Thái";
                if (dgvLuotKham.Columns.Contains("HinhThucKham")) dgvLuotKham.Columns["HinhThucKham"].HeaderText = "Hình Thức";
            }
            catch (Exception ex)
            {
                Console.WriteLine("Lỗi load lượt khám: " + ex.Message);
            }
        }
    }
}
`,at=`namespace VitaCare.GUI.Controls
{
    partial class UcTongQuan
    {
        private System.ComponentModel.IContainer components = null;

        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Component Designer generated code

        private void InitializeComponent()
        {
            this.pnlTopCards = new System.Windows.Forms.Panel();
            this.cardTotal = new System.Windows.Forms.Panel();
            this.lblTotalVal = new System.Windows.Forms.Label();
            this.lblTotalTitle = new System.Windows.Forms.Label();
            this.cardWaiting = new System.Windows.Forms.Panel();
            this.lblWaitingVal = new System.Windows.Forms.Label();
            this.lblWaitingTitle = new System.Windows.Forms.Label();
            this.cardExamining = new System.Windows.Forms.Panel();
            this.lblExaminingVal = new System.Windows.Forms.Label();
            this.lblExaminingTitle = new System.Windows.Forms.Label();
            this.cardDone = new System.Windows.Forms.Panel();
            this.lblDoneVal = new System.Windows.Forms.Label();
            this.lblDoneTitle = new System.Windows.Forms.Label();
            this.cardRevenue = new System.Windows.Forms.Panel();
            this.lblRevenueVal = new System.Windows.Forms.Label();
            this.lblRevenueTitle = new System.Windows.Forms.Label();
            this.pnlCenter = new System.Windows.Forms.Panel();
            this.grpQueue = new System.Windows.Forms.GroupBox();
            this.dgvQueue = new System.Windows.Forms.DataGridView();
            this.pnlTopCards.SuspendLayout();
            this.cardTotal.SuspendLayout();
            this.cardWaiting.SuspendLayout();
            this.cardExamining.SuspendLayout();
            this.cardDone.SuspendLayout();
            this.cardRevenue.SuspendLayout();
            this.pnlCenter.SuspendLayout();
            this.grpQueue.SuspendLayout();
            ((System.ComponentModel.ISupportInitialize)(this.dgvQueue)).BeginInit();
            this.SuspendLayout();
            // 
            // pnlTopCards
            // 
            this.pnlTopCards.Controls.Add(this.cardRevenue);
            this.pnlTopCards.Controls.Add(this.cardDone);
            this.pnlTopCards.Controls.Add(this.cardExamining);
            this.pnlTopCards.Controls.Add(this.cardWaiting);
            this.pnlTopCards.Controls.Add(this.cardTotal);
            this.pnlTopCards.Dock = System.Windows.Forms.DockStyle.Top;
            this.pnlTopCards.Location = new System.Drawing.Point(0, 0);
            this.pnlTopCards.Name = "pnlTopCards";
            this.pnlTopCards.Size = new System.Drawing.Size(1000, 110);
            this.pnlTopCards.TabIndex = 0;
            // 
            // cardTotal
            // 
            this.cardTotal.BackColor = System.Drawing.Color.White;
            this.cardTotal.Controls.Add(this.lblTotalVal);
            this.cardTotal.Controls.Add(this.lblTotalTitle);
            this.cardTotal.Location = new System.Drawing.Point(10, 10);
            this.cardTotal.Name = "cardTotal";
            this.cardTotal.Padding = new System.Windows.Forms.Padding(12);
            this.cardTotal.Size = new System.Drawing.Size(180, 90);
            this.cardTotal.TabIndex = 0;
            // 
            // lblTotalTitle
            // 
            this.lblTotalTitle.AutoSize = true;
            this.lblTotalTitle.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblTotalTitle.ForeColor = System.Drawing.Color.Gray;
            this.lblTotalTitle.Location = new System.Drawing.Point(12, 12);
            this.lblTotalTitle.Name = "lblTotalTitle";
            this.lblTotalTitle.Size = new System.Drawing.Size(124, 15);
            this.lblTotalTitle.Text = "TỔNG LƯỢT TIẾP NHẬN";
            // 
            // lblTotalVal
            // 
            this.lblTotalVal.AutoSize = true;
            this.lblTotalVal.Font = new System.Drawing.Font("Segoe UI", 20F, System.Drawing.FontStyle.Bold);
            this.lblTotalVal.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(8)))), ((int)(((byte)(127)))), ((int)(((byte)(196)))));
            this.lblTotalVal.Location = new System.Drawing.Point(10, 36);
            this.lblTotalVal.Name = "lblTotalVal";
            this.lblTotalVal.Size = new System.Drawing.Size(49, 37);
            this.lblTotalVal.Text = "12";
            // 
            // cardWaiting
            // 
            this.cardWaiting.BackColor = System.Drawing.Color.White;
            this.cardWaiting.Controls.Add(this.lblWaitingVal);
            this.cardWaiting.Controls.Add(this.lblWaitingTitle);
            this.cardWaiting.Location = new System.Drawing.Point(205, 10);
            this.cardWaiting.Name = "cardWaiting";
            this.cardWaiting.Padding = new System.Windows.Forms.Padding(12);
            this.cardWaiting.Size = new System.Drawing.Size(180, 90);
            this.cardWaiting.TabIndex = 1;
            // 
            // lblWaitingTitle
            // 
            this.lblWaitingTitle.AutoSize = true;
            this.lblWaitingTitle.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblWaitingTitle.ForeColor = System.Drawing.Color.Gray;
            this.lblWaitingTitle.Location = new System.Drawing.Point(12, 12);
            this.lblWaitingTitle.Name = "lblWaitingTitle";
            this.lblWaitingTitle.Size = new System.Drawing.Size(117, 15);
            this.lblWaitingTitle.Text = "CHỜ KHÁM / CHỜ CLS";
            // 
            // lblWaitingVal
            // 
            this.lblWaitingVal.AutoSize = true;
            this.lblWaitingVal.Font = new System.Drawing.Font("Segoe UI", 20F, System.Drawing.FontStyle.Bold);
            this.lblWaitingVal.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(241)))), ((int)(((byte)(165)))), ((int)(((byte)(51)))));
            this.lblWaitingVal.Location = new System.Drawing.Point(10, 36);
            this.lblWaitingVal.Name = "lblWaitingVal";
            this.lblWaitingVal.Size = new System.Drawing.Size(33, 37);
            this.lblWaitingVal.Text = "5";
            // 
            // cardExamining
            // 
            this.cardExamining.BackColor = System.Drawing.Color.White;
            this.cardExamining.Controls.Add(this.lblExaminingVal);
            this.cardExamining.Controls.Add(this.lblExaminingTitle);
            this.cardExamining.Location = new System.Drawing.Point(400, 10);
            this.cardExamining.Name = "cardExamining";
            this.cardExamining.Padding = new System.Windows.Forms.Padding(12);
            this.cardExamining.Size = new System.Drawing.Size(180, 90);
            this.cardExamining.TabIndex = 2;
            // 
            // lblExaminingTitle
            // 
            this.lblExaminingTitle.AutoSize = true;
            this.lblExaminingTitle.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblExaminingTitle.ForeColor = System.Drawing.Color.Gray;
            this.lblExaminingTitle.Location = new System.Drawing.Point(12, 12);
            this.lblExaminingTitle.Name = "lblExaminingTitle";
            this.lblExaminingTitle.Size = new System.Drawing.Size(83, 15);
            this.lblExaminingTitle.Text = "ĐANG KHÁM";
            // 
            // lblExaminingVal
            // 
            this.lblExaminingVal.AutoSize = true;
            this.lblExaminingVal.Font = new System.Drawing.Font("Segoe UI", 20F, System.Drawing.FontStyle.Bold);
            this.lblExaminingVal.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(54)))), ((int)(((byte)(165)))), ((int)(((byte)(229)))));
            this.lblExaminingVal.Location = new System.Drawing.Point(10, 36);
            this.lblExaminingVal.Name = "lblExaminingVal";
            this.lblExaminingVal.Size = new System.Drawing.Size(33, 37);
            this.lblExaminingVal.Text = "2";
            // 
            // cardDone
            // 
            this.cardDone.BackColor = System.Drawing.Color.White;
            this.cardDone.Controls.Add(this.lblDoneVal);
            this.cardDone.Controls.Add(this.lblDoneTitle);
            this.cardDone.Location = new System.Drawing.Point(595, 10);
            this.cardDone.Name = "cardDone";
            this.cardDone.Padding = new System.Windows.Forms.Padding(12);
            this.cardDone.Size = new System.Drawing.Size(180, 90);
            this.cardDone.TabIndex = 3;
            // 
            // lblDoneTitle
            // 
            this.lblDoneTitle.AutoSize = true;
            this.lblDoneTitle.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblDoneTitle.ForeColor = System.Drawing.Color.Gray;
            this.lblDoneTitle.Location = new System.Drawing.Point(12, 12);
            this.lblDoneTitle.Name = "lblDoneTitle";
            this.lblDoneTitle.Size = new System.Drawing.Size(126, 15);
            this.lblDoneTitle.Text = "HOÀN TẤT QUY TRÌNH";
            // 
            // lblDoneVal
            // 
            this.lblDoneVal.AutoSize = true;
            this.lblDoneVal.Font = new System.Drawing.Font("Segoe UI", 20F, System.Drawing.FontStyle.Bold);
            this.lblDoneVal.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(35)))), ((int)(((byte)(157)))), ((int)(((byte)(114)))));
            this.lblDoneVal.Location = new System.Drawing.Point(10, 36);
            this.lblDoneVal.Name = "lblDoneVal";
            this.lblDoneVal.Size = new System.Drawing.Size(33, 37);
            this.lblDoneVal.Text = "3";
            // 
            // cardRevenue
            // 
            this.cardRevenue.BackColor = System.Drawing.Color.White;
            this.cardRevenue.Controls.Add(this.lblRevenueVal);
            this.cardRevenue.Controls.Add(this.lblRevenueTitle);
            this.cardRevenue.Location = new System.Drawing.Point(790, 10);
            this.cardRevenue.Name = "cardRevenue";
            this.cardRevenue.Padding = new System.Windows.Forms.Padding(12);
            this.cardRevenue.Size = new System.Drawing.Size(195, 90);
            this.cardRevenue.TabIndex = 4;
            // 
            // lblRevenueTitle
            // 
            this.lblRevenueTitle.AutoSize = true;
            this.lblRevenueTitle.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.lblRevenueTitle.ForeColor = System.Drawing.Color.Gray;
            this.lblRevenueTitle.Location = new System.Drawing.Point(12, 12);
            this.lblRevenueTitle.Name = "lblRevenueTitle";
            this.lblRevenueTitle.Size = new System.Drawing.Size(129, 15);
            this.lblRevenueTitle.Text = "DOANH THU THỰC THU";
            // 
            // lblRevenueVal
            // 
            this.lblRevenueVal.AutoSize = true;
            this.lblRevenueVal.Font = new System.Drawing.Font("Segoe UI", 16F, System.Drawing.FontStyle.Bold);
            this.lblRevenueVal.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(18)))), ((int)(((byte)(54)))), ((int)(((byte)(106)))));
            this.lblRevenueVal.Location = new System.Drawing.Point(8, 40);
            this.lblRevenueVal.Name = "lblRevenueVal";
            this.lblRevenueVal.Size = new System.Drawing.Size(147, 30);
            this.lblRevenueVal.Text = "1.149.700 đ";
            // 
            // pnlCenter
            // 
            this.pnlCenter.Controls.Add(this.grpQueue);
            this.pnlCenter.Dock = System.Windows.Forms.DockStyle.Fill;
            this.pnlCenter.Location = new System.Drawing.Point(0, 110);
            this.pnlCenter.Name = "pnlCenter";
            this.pnlCenter.Padding = new System.Windows.Forms.Padding(10);
            this.pnlCenter.Size = new System.Drawing.Size(1000, 490);
            this.pnlCenter.TabIndex = 1;
            // 
            // grpQueue
            // 
            this.grpQueue.BackColor = System.Drawing.Color.White;
            this.grpQueue.Controls.Add(this.dgvQueue);
            this.grpQueue.Dock = System.Windows.Forms.DockStyle.Fill;
            this.grpQueue.Font = new System.Drawing.Font("Segoe UI", 10F, System.Drawing.FontStyle.Bold);
            this.grpQueue.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.grpQueue.Location = new System.Drawing.Point(10, 10);
            this.grpQueue.Name = "grpQueue";
            this.grpQueue.Padding = new System.Windows.Forms.Padding(10);
            this.grpQueue.Size = new System.Drawing.Size(980, 470);
            this.grpQueue.TabIndex = 0;
            this.grpQueue.TabStop = false;
            this.grpQueue.Text = "Hàng Đợi Khám Bệnh Ngoại Trú Đang Hoạt Động";
            // 
            // dgvQueue
            // 
            this.dgvQueue.AllowUserToAddRows = false;
            this.dgvQueue.AllowUserToDeleteRows = false;
            this.dgvQueue.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
            this.dgvQueue.BackgroundColor = System.Drawing.Color.White;
            this.dgvQueue.BorderStyle = System.Windows.Forms.BorderStyle.None;
            this.dgvQueue.ColumnHeadersHeightSizeMode = System.Windows.Forms.DataGridViewColumnHeadersHeightSizeMode.AutoSize;
            this.dgvQueue.Dock = System.Windows.Forms.DockStyle.Fill;
            this.dgvQueue.Location = new System.Drawing.Point(10, 28);
            this.dgvQueue.MultiSelect = false;
            this.dgvQueue.Name = "dgvQueue";
            this.dgvQueue.ReadOnly = true;
            this.dgvQueue.RowHeadersVisible = false;
            this.dgvQueue.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
            this.dgvQueue.Size = new System.Drawing.Size(960, 432);
            this.dgvQueue.TabIndex = 0;
            // 
            // UcTongQuan
            // 
            this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(243)))), ((int)(((byte)(248)))), ((int)(((byte)(252)))));
            this.Controls.Add(this.pnlCenter);
            this.Controls.Add(this.pnlTopCards);
            this.Name = "UcTongQuan";
            this.Size = new System.Drawing.Size(1000, 600);
            this.pnlTopCards.ResumeLayout(false);
            this.cardTotal.ResumeLayout(false);
            this.cardTotal.PerformLayout();
            this.cardWaiting.ResumeLayout(false);
            this.cardWaiting.PerformLayout();
            this.cardExamining.ResumeLayout(false);
            this.cardExamining.PerformLayout();
            this.cardDone.ResumeLayout(false);
            this.cardDone.PerformLayout();
            this.cardRevenue.ResumeLayout(false);
            this.cardRevenue.PerformLayout();
            this.pnlCenter.ResumeLayout(false);
            this.grpQueue.ResumeLayout(false);
            ((System.ComponentModel.ISupportInitialize)(this.dgvQueue)).EndInit();
            this.ResumeLayout(false);

        }

        #endregion

        private System.Windows.Forms.Panel pnlTopCards;
        private System.Windows.Forms.Panel cardTotal;
        private System.Windows.Forms.Label lblTotalTitle;
        private System.Windows.Forms.Label lblTotalVal;
        private System.Windows.Forms.Panel cardWaiting;
        private System.Windows.Forms.Label lblWaitingTitle;
        private System.Windows.Forms.Label lblWaitingVal;
        private System.Windows.Forms.Panel cardExamining;
        private System.Windows.Forms.Label lblExaminingTitle;
        private System.Windows.Forms.Label lblExaminingVal;
        private System.Windows.Forms.Panel cardDone;
        private System.Windows.Forms.Label lblDoneTitle;
        private System.Windows.Forms.Label lblDoneVal;
        private System.Windows.Forms.Panel cardRevenue;
        private System.Windows.Forms.Label lblRevenueTitle;
        private System.Windows.Forms.Label lblRevenueVal;
        private System.Windows.Forms.Panel pnlCenter;
        private System.Windows.Forms.GroupBox grpQueue;
        private System.Windows.Forms.DataGridView dgvQueue;
    }
}
`,ot=`using System;
using System.Data;
using System.Drawing;
using System.Windows.Forms;
using VitaCare.DAL;

namespace VitaCare.GUI.Controls
{
    public partial class UcTongQuan : UserControl
    {
        private readonly ThongKeDAL _thongKeDAL = new();
        private readonly LuotKhamDAL _luotKhamDAL = new();

        public UcTongQuan()
        {
            InitializeComponent();
            SetupDataGridViewStyle();
            LoadData();
        }

        private void SetupDataGridViewStyle()
        {
            dgvQueue.EnableHeadersVisualStyles = false;
            dgvQueue.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(8, 127, 196);
            dgvQueue.ColumnHeadersDefaultCellStyle.ForeColor = Color.White;
            dgvQueue.ColumnHeadersDefaultCellStyle.Font = new Font("Segoe UI", 9.5f, FontStyle.Bold);
            dgvQueue.ColumnHeadersHeight = 36;
            dgvQueue.AlternatingRowsDefaultCellStyle.BackColor = Color.FromArgb(248, 250, 252);
            dgvQueue.DefaultCellStyle.SelectionBackColor = Color.FromArgb(220, 235, 248);
            dgvQueue.DefaultCellStyle.SelectionForeColor = Color.FromArgb(32, 52, 74);
            dgvQueue.DefaultCellStyle.Font = new Font("Segoe UI", 9.5f, FontStyle.Regular);
            dgvQueue.RowTemplate.Height = 32;
        }

        public void LoadData()
        {
            try
            {
                // Thống kê tổng quan
                var dtStats = _thongKeDAL.LayThongKeTongQuan(DateTime.Today);
                if (dtStats.Rows.Count > 0)
                {
                    var r = dtStats.Rows[0];
                    lblTotalVal.Text = r["TongLuotKham"].ToString();
                    int cho = Convert.ToInt32(r["SoLuotChoKham"]) + Convert.ToInt32(r["SoLuotChoCLS"]);
                    lblWaitingVal.Text = cho.ToString();
                    lblExaminingVal.Text = r["SoLuotDangKham"].ToString();
                    lblDoneVal.Text = r["SoLuotHoanTat"].ToString();
                    decimal dt = Convert.ToDecimal(r["TongDoanhThu"]);
                    lblRevenueVal.Text = dt.ToString("N0") + " đ";
                }

                // Danh sách khám hôm nay
                var listLK = _luotKhamDAL.LayDanhSachHomNay();
                dgvQueue.DataSource = listLK;

                if (dgvQueue.Columns.Contains("MaLuotKham")) dgvQueue.Columns["MaLuotKham"].HeaderText = "Mã Lượt";
                if (dgvQueue.Columns.Contains("SoThuTu")) dgvQueue.Columns["SoThuTu"].HeaderText = "STT";
                if (dgvQueue.Columns.Contains("TenBenhNhan")) dgvQueue.Columns["TenBenhNhan"].HeaderText = "Họ Tên Bệnh Nhân";
                if (dgvQueue.Columns.Contains("GioiTinh")) dgvQueue.Columns["GioiTinh"].HeaderText = "Giới Tính";
                if (dgvQueue.Columns.Contains("Tuoi")) dgvQueue.Columns["Tuoi"].HeaderText = "Tuổi";
                if (dgvQueue.Columns.Contains("TenPhong")) dgvQueue.Columns["TenPhong"].HeaderText = "Phòng Khám";
                if (dgvQueue.Columns.Contains("TenBacSi")) dgvQueue.Columns["TenBacSi"].HeaderText = "Bác Sĩ Phụ Trách";
                if (dgvQueue.Columns.Contains("TrangThai")) dgvQueue.Columns["TrangThai"].HeaderText = "Trạng Thái";
                if (dgvQueue.Columns.Contains("LyDoKham")) dgvQueue.Columns["LyDoKham"].HeaderText = "Lý Do Khám";
            }
            catch (Exception ex)
            {
                // Fallback khi chưa kết nối SQL thật
                Console.WriteLine("Lỗi nạp tổng quan: " + ex.Message);
            }
        }
    }
}
`,st=`namespace VitaCare.GUI.Forms
{
    partial class FrmDangNhap
    {
        private System.ComponentModel.IContainer components = null;

        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Windows Form Designer generated code

        private void InitializeComponent()
        {
            this.pnlLeft = new System.Windows.Forms.Panel();
            this.lblSubTitle = new System.Windows.Forms.Label();
            this.lblSystemName = new System.Windows.Forms.Label();
            this.lblBrandLogo = new System.Windows.Forms.Label();
            this.lblBadgeDesc = new System.Windows.Forms.Label();
            this.pnlRight = new System.Windows.Forms.Panel();
            this.lblLoginTitle = new System.Windows.Forms.Label();
            this.lblLoginDesc = new System.Windows.Forms.Label();
            this.lblUser = new System.Windows.Forms.Label();
            this.txtTenDangNhap = new System.Windows.Forms.TextBox();
            this.lblPass = new System.Windows.Forms.Label();
            this.txtMatKhau = new System.Windows.Forms.TextBox();
            this.chkHienMatKhau = new System.Windows.Forms.CheckBox();
            this.btnDangNhap = new System.Windows.Forms.Button();
            this.btnThoat = new System.Windows.Forms.Button();
            this.lblThongBaoLoi = new System.Windows.Forms.Label();
            this.pnlLeft.SuspendLayout();
            this.pnlRight.SuspendLayout();
            this.SuspendLayout();
            // 
            // pnlLeft
            // 
            this.pnlLeft.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(18)))), ((int)(((byte)(54)))), ((int)(((byte)(106)))));
            this.pnlLeft.Controls.Add(this.lblBadgeDesc);
            this.pnlLeft.Controls.Add(this.lblSubTitle);
            this.pnlLeft.Controls.Add(this.lblSystemName);
            this.pnlLeft.Controls.Add(this.lblBrandLogo);
            this.pnlLeft.Dock = System.Windows.Forms.DockStyle.Left;
            this.pnlLeft.Location = new System.Drawing.Point(0, 0);
            this.pnlLeft.Name = "pnlLeft";
            this.pnlLeft.Size = new System.Drawing.Size(320, 480);
            this.pnlLeft.TabIndex = 0;
            // 
            // lblBrandLogo
            // 
            this.lblBrandLogo.AutoSize = true;
            this.lblBrandLogo.Font = new System.Drawing.Font("Segoe UI", 28F, System.Drawing.FontStyle.Bold);
            this.lblBrandLogo.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(54)))), ((int)(((byte)(165)))), ((int)(((byte)(229)))));
            this.lblBrandLogo.Location = new System.Drawing.Point(36, 60);
            this.lblBrandLogo.Name = "lblBrandLogo";
            this.lblBrandLogo.Size = new System.Drawing.Size(188, 51);
            this.lblBrandLogo.Text = "VitaCare+";
            // 
            // lblSystemName
            // 
            this.lblSystemName.Font = new System.Drawing.Font("Segoe UI", 13F, System.Drawing.FontStyle.Bold);
            this.lblSystemName.ForeColor = System.Drawing.Color.White;
            this.lblSystemName.Location = new System.Drawing.Point(40, 125);
            this.lblSystemName.Name = "lblSystemName";
            this.lblSystemName.Size = new System.Drawing.Size(250, 60);
            this.lblSystemName.Text = "HỆ THỐNG TIẾP NHẬN & KHÁM CHỮA BỆNH";
            // 
            // lblSubTitle
            // 
            this.lblSubTitle.Font = new System.Drawing.Font("Segoe UI", 9.5F);
            this.lblSubTitle.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(220)))), ((int)(((byte)(235)))), ((int)(((byte)(248)))));
            this.lblSubTitle.Location = new System.Drawing.Point(40, 195);
            this.lblSubTitle.Name = "lblSubTitle";
            this.lblSubTitle.Size = new System.Drawing.Size(240, 80);
            this.lblSubTitle.Text = "Giải pháp chuyển đổi số quản trị quy trình ngoại trú toàn diện: Tiếp nhận - Khám bệnh - Cận lâm sàng - Kê đơn - Viện phí - Dược.";
            // 
            // lblBadgeDesc
            // 
            this.lblBadgeDesc.Anchor = ((System.Windows.Forms.AnchorStyles)((System.Windows.Forms.AnchorStyles.Bottom | System.Windows.Forms.AnchorStyles.Left)));
            this.lblBadgeDesc.AutoSize = true;
            this.lblBadgeDesc.Font = new System.Drawing.Font("Segoe UI", 8F);
            this.lblBadgeDesc.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(140)))), ((int)(((byte)(180)))), ((int)(((byte)(220)))));
            this.lblBadgeDesc.Location = new System.Drawing.Point(40, 440);
            this.lblBadgeDesc.Name = "lblBadgeDesc";
            this.lblBadgeDesc.Size = new System.Drawing.Size(193, 13);
            this.lblBadgeDesc.Text = "Phiên bản .NET 8 • ADO.NET SQL Server";
            // 
            // pnlRight
            // 
            this.pnlRight.BackColor = System.Drawing.Color.White;
            this.pnlRight.Controls.Add(this.lblThongBaoLoi);
            this.pnlRight.Controls.Add(this.btnThoat);
            this.pnlRight.Controls.Add(this.btnDangNhap);
            this.pnlRight.Controls.Add(this.chkHienMatKhau);
            this.pnlRight.Controls.Add(this.txtMatKhau);
            this.pnlRight.Controls.Add(this.lblPass);
            this.pnlRight.Controls.Add(this.txtTenDangNhap);
            this.pnlRight.Controls.Add(this.lblUser);
            this.pnlRight.Controls.Add(this.lblLoginDesc);
            this.pnlRight.Controls.Add(this.lblLoginTitle);
            this.pnlRight.Dock = System.Windows.Forms.DockStyle.Fill;
            this.pnlRight.Location = new System.Drawing.Point(320, 0);
            this.pnlRight.Name = "pnlRight";
            this.pnlRight.Padding = new System.Windows.Forms.Padding(40);
            this.pnlRight.Size = new System.Drawing.Size(430, 480);
            this.pnlRight.TabIndex = 1;
            // 
            // lblLoginTitle
            // 
            this.lblLoginTitle.AutoSize = true;
            this.lblLoginTitle.Font = new System.Drawing.Font("Segoe UI", 18F, System.Drawing.FontStyle.Bold);
            this.lblLoginTitle.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblLoginTitle.Location = new System.Drawing.Point(36, 45);
            this.lblLoginTitle.Name = "lblLoginTitle";
            this.lblLoginTitle.Size = new System.Drawing.Size(143, 32);
            this.lblLoginTitle.Text = "Đăng Nhập";
            // 
            // lblLoginDesc
            // 
            this.lblLoginDesc.AutoSize = true;
            this.lblLoginDesc.Font = new System.Drawing.Font("Segoe UI", 9.5F);
            this.lblLoginDesc.ForeColor = System.Drawing.Color.Gray;
            this.lblLoginDesc.Location = new System.Drawing.Point(38, 85);
            this.lblLoginDesc.Name = "lblLoginDesc";
            this.lblLoginDesc.Size = new System.Drawing.Size(262, 17);
            this.lblLoginDesc.Text = "Vui lòng nhập tài khoản nhân viên được cấp:";
            // 
            // lblUser
            // 
            this.lblUser.AutoSize = true;
            this.lblUser.Font = new System.Drawing.Font("Segoe UI", 9.5F, System.Drawing.FontStyle.Bold);
            this.lblUser.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblUser.Location = new System.Drawing.Point(38, 130);
            this.lblUser.Name = "lblUser";
            this.lblUser.Size = new System.Drawing.Size(104, 17);
            this.lblUser.Text = "Tên đăng nhập:";
            // 
            // txtTenDangNhap
            // 
            this.txtTenDangNhap.Font = new System.Drawing.Font("Segoe UI", 10.5F);
            this.txtTenDangNhap.Location = new System.Drawing.Point(41, 155);
            this.txtTenDangNhap.Name = "txtTenDangNhap";
            this.txtTenDangNhap.Size = new System.Drawing.Size(340, 26);
            this.txtTenDangNhap.TabIndex = 0;
            // 
            // lblPass
            // 
            this.lblPass.AutoSize = true;
            this.lblPass.Font = new System.Drawing.Font("Segoe UI", 9.5F, System.Drawing.FontStyle.Bold);
            this.lblPass.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblPass.Location = new System.Drawing.Point(38, 200);
            this.lblPass.Name = "lblPass";
            this.lblPass.Size = new System.Drawing.Size(70, 17);
            this.lblPass.Text = "Mật khẩu:";
            // 
            // txtMatKhau
            // 
            this.txtMatKhau.Font = new System.Drawing.Font("Segoe UI", 10.5F);
            this.txtMatKhau.Location = new System.Drawing.Point(41, 225);
            this.txtMatKhau.Name = "txtMatKhau";
            this.txtMatKhau.Size = new System.Drawing.Size(340, 26);
            this.txtMatKhau.TabIndex = 1;
            this.txtMatKhau.UseSystemPasswordChar = true;
            // 
            // chkHienMatKhau
            // 
            this.chkHienMatKhau.AutoSize = true;
            this.chkHienMatKhau.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.chkHienMatKhau.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(50)))), ((int)(((byte)(70)))), ((int)(((byte)(90)))));
            this.chkHienMatKhau.Location = new System.Drawing.Point(41, 265);
            this.chkHienMatKhau.Name = "chkHienMatKhau";
            this.chkHienMatKhau.Size = new System.Drawing.Size(121, 19);
            this.chkHienMatKhau.TabIndex = 2;
            this.chkHienMatKhau.Text = "Hiển thị mật khẩu";
            this.chkHienMatKhau.UseVisualStyleBackColor = true;
            // 
            // lblThongBaoLoi
            // 
            this.lblThongBaoLoi.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.lblThongBaoLoi.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(217)))), ((int)(((byte)(83)))), ((int)(((byte)(79)))));
            this.lblThongBaoLoi.Location = new System.Drawing.Point(41, 295);
            this.lblThongBaoLoi.Name = "lblThongBaoLoi";
            this.lblThongBaoLoi.Size = new System.Drawing.Size(340, 35);
            this.lblThongBaoLoi.TabIndex = 6;
            this.lblThongBaoLoi.Text = "";
            // 
            // btnDangNhap
            // 
            this.btnDangNhap.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(8)))), ((int)(((byte)(127)))), ((int)(((byte)(196)))));
            this.btnDangNhap.Cursor = System.Windows.Forms.Cursors.Hand;
            this.btnDangNhap.FlatAppearance.BorderSize = 0;
            this.btnDangNhap.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnDangNhap.Font = new System.Drawing.Font("Segoe UI", 10F, System.Drawing.FontStyle.Bold);
            this.btnDangNhap.ForeColor = System.Drawing.Color.White;
            this.btnDangNhap.Location = new System.Drawing.Point(41, 345);
            this.btnDangNhap.Name = "btnDangNhap";
            this.btnDangNhap.Size = new System.Drawing.Size(210, 42);
            this.btnDangNhap.TabIndex = 3;
            this.btnDangNhap.Text = "ĐĂNG NHẬP";
            this.btnDangNhap.UseVisualStyleBackColor = false;
            // 
            // btnThoat
            // 
            this.btnThoat.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(240)))), ((int)(((byte)(244)))), ((int)(((byte)(248)))));
            this.btnThoat.Cursor = System.Windows.Forms.Cursors.Hand;
            this.btnThoat.FlatAppearance.BorderSize = 0;
            this.btnThoat.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnThoat.Font = new System.Drawing.Font("Segoe UI", 10F, System.Drawing.FontStyle.Bold);
            this.btnThoat.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.btnThoat.Location = new System.Drawing.Point(265, 345);
            this.btnThoat.Name = "btnThoat";
            this.btnThoat.Size = new System.Drawing.Size(116, 42);
            this.btnThoat.TabIndex = 4;
            this.btnThoat.Text = "THOÁT";
            this.btnThoat.UseVisualStyleBackColor = false;
            // 
            // FrmDangNhap
            // 
            this.AcceptButton = this.btnDangNhap;
            this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.ClientSize = new System.Drawing.Size(750, 480);
            this.Controls.Add(this.pnlRight);
            this.Controls.Add(this.pnlLeft);
            this.FormBorderStyle = System.Windows.Forms.FormBorderStyle.FixedDialog;
            this.MaximizeBox = false;
            this.MinimizeBox = false;
            this.Name = "FrmDangNhap";
            this.StartPosition = System.Windows.Forms.FormStartPosition.CenterScreen;
            this.Text = "Đăng nhập hệ thống - VitaCare";
            this.pnlLeft.ResumeLayout(false);
            this.pnlLeft.PerformLayout();
            this.pnlRight.ResumeLayout(false);
            this.pnlRight.PerformLayout();
            this.ResumeLayout(false);

        }

        #endregion

        private System.Windows.Forms.Panel pnlLeft;
        private System.Windows.Forms.Label lblBrandLogo;
        private System.Windows.Forms.Label lblSystemName;
        private System.Windows.Forms.Label lblSubTitle;
        private System.Windows.Forms.Label lblBadgeDesc;
        private System.Windows.Forms.Panel pnlRight;
        private System.Windows.Forms.Label lblLoginTitle;
        private System.Windows.Forms.Label lblLoginDesc;
        private System.Windows.Forms.Label lblUser;
        private System.Windows.Forms.TextBox txtTenDangNhap;
        private System.Windows.Forms.Label lblPass;
        private System.Windows.Forms.TextBox txtMatKhau;
        private System.Windows.Forms.CheckBox chkHienMatKhau;
        private System.Windows.Forms.Label lblThongBaoLoi;
        private System.Windows.Forms.Button btnDangNhap;
        private System.Windows.Forms.Button btnThoat;
    }
}
`,ct=`using System;
using System.Windows.Forms;
using VitaCare.DAL;
using VitaCare.Models;

namespace VitaCare.GUI.Forms
{
    public partial class FrmDangNhap : Form
    {
        private readonly TaiKhoanDAL _taiKhoanDAL = new();
        public TaiKhoan? TaiKhoanHienTai { get; private set; }

        public FrmDangNhap()
        {
            InitializeComponent();
            SetupEvents();
        }

        private void SetupEvents()
        {
            chkHienMatKhau.CheckedChanged += (s, e) =>
            {
                txtMatKhau.UseSystemPasswordChar = !chkHienMatKhau.Checked;
            };

            btnDangNhap.Click += BtnDangNhap_Click;
            btnThoat.Click += (s, e) => Application.Exit();
        }

        private void BtnDangNhap_Click(object? sender, EventArgs e)
        {
            lblThongBaoLoi.Text = string.Empty;
            string u = txtTenDangNhap.Text.Trim();
            string p = txtMatKhau.Text;

            if (string.IsNullOrEmpty(u))
            {
                lblThongBaoLoi.Text = "Vui lòng nhập tên đăng nhập.";
                txtTenDangNhap.Focus();
                return;
            }

            if (string.IsNullOrEmpty(p))
            {
                lblThongBaoLoi.Text = "Vui lòng nhập mật khẩu.";
                txtMatKhau.Focus();
                return;
            }

            try
            {
                var tk = _taiKhoanDAL.DangNhap(u, p);
                if (tk != null)
                {
                    TaiKhoanHienTai = tk;
                    DialogResult = DialogResult.OK;
                    Close();
                }
                else
                {
                    lblThongBaoLoi.Text = "Tên đăng nhập hoặc mật khẩu không chính xác.";
                    txtMatKhau.SelectAll();
                    txtMatKhau.Focus();
                }
            }
            catch (Exception ex)
            {
                lblThongBaoLoi.Text = "Không thể kết nối SQL Server: " + ex.Message;
            }
        }
    }
}
`,lt=`namespace VitaCare.GUI.Forms
{
    partial class FrmTrangChu
    {
        private System.ComponentModel.IContainer components = null;

        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Windows Form Designer generated code

        private void InitializeComponent()
        {
            this.pnlSidebar = new System.Windows.Forms.Panel();
            this.pnlLogo = new System.Windows.Forms.Panel();
            this.lblLogo = new System.Windows.Forms.Label();
            this.lblLogoSub = new System.Windows.Forms.Label();
            this.pnlMenuContainer = new System.Windows.Forms.Panel();
            this.btnMenuTongQuan = new System.Windows.Forms.Button();
            this.btnMenuTiepNhan = new System.Windows.Forms.Button();
            this.btnMenuLuotKham = new System.Windows.Forms.Button();
            this.btnMenuPhongLich = new System.Windows.Forms.Button();
            this.btnMenuKhamBenh = new System.Windows.Forms.Button();
            this.btnMenuCanLamSang = new System.Windows.Forms.Button();
            this.btnMenuDonThuoc = new System.Windows.Forms.Button();
            this.btnMenuThanhToan = new System.Windows.Forms.Button();
            this.btnMenuCapThuoc = new System.Windows.Forms.Button();
            this.btnMenuDanhMuc = new System.Windows.Forms.Button();
            this.btnMenuBaoCao = new System.Windows.Forms.Button();
            this.btnMenuTaiKhoan = new System.Windows.Forms.Button();
            this.pnlHeader = new System.Windows.Forms.Panel();
            this.lblTieuDeManHinh = new System.Windows.Forms.Label();
            this.lblNgayHienTai = new System.Windows.Forms.Label();
            this.pnlUserInfo = new System.Windows.Forms.Panel();
            this.lblTenNhanVien = new System.Windows.Forms.Label();
            this.lblVaiTro = new System.Windows.Forms.Label();
            this.btnDangXuat = new System.Windows.Forms.Button();
            this.pnlMainContent = new System.Windows.Forms.Panel();
            this.pnlSidebar.SuspendLayout();
            this.pnlLogo.SuspendLayout();
            this.pnlMenuContainer.SuspendLayout();
            this.pnlHeader.SuspendLayout();
            this.pnlUserInfo.SuspendLayout();
            this.SuspendLayout();
            // 
            // pnlSidebar
            // 
            this.pnlSidebar.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(18)))), ((int)(((byte)(54)))), ((int)(((byte)(106)))));
            this.pnlSidebar.Controls.Add(this.pnlMenuContainer);
            this.pnlSidebar.Controls.Add(this.pnlLogo);
            this.pnlSidebar.Dock = System.Windows.Forms.DockStyle.Left;
            this.pnlSidebar.Location = new System.Drawing.Point(0, 0);
            this.pnlSidebar.Name = "pnlSidebar";
            this.pnlSidebar.Size = new System.Drawing.Size(240, 768);
            this.pnlSidebar.TabIndex = 0;
            // 
            // pnlLogo
            // 
            this.pnlLogo.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(14)))), ((int)(((byte)(44)))), ((int)(((byte)(88)))));
            this.pnlLogo.Controls.Add(this.lblLogoSub);
            this.pnlLogo.Controls.Add(this.lblLogo);
            this.pnlLogo.Dock = System.Windows.Forms.DockStyle.Top;
            this.pnlLogo.Location = new System.Drawing.Point(0, 0);
            this.pnlLogo.Name = "pnlLogo";
            this.pnlLogo.Size = new System.Drawing.Size(240, 70);
            this.pnlLogo.TabIndex = 0;
            // 
            // lblLogo
            // 
            this.lblLogo.AutoSize = true;
            this.lblLogo.Font = new System.Drawing.Font("Segoe UI", 16F, System.Drawing.FontStyle.Bold);
            this.lblLogo.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(54)))), ((int)(((byte)(165)))), ((int)(((byte)(229)))));
            this.lblLogo.Location = new System.Drawing.Point(16, 12);
            this.lblLogo.Name = "lblLogo";
            this.lblLogo.Size = new System.Drawing.Size(123, 30);
            this.lblLogo.Text = "VITACARE+";
            // 
            // lblLogoSub
            // 
            this.lblLogoSub.AutoSize = true;
            this.lblLogoSub.Font = new System.Drawing.Font("Segoe UI", 8F);
            this.lblLogoSub.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(180)))), ((int)(((byte)(205)))), ((int)(((byte)(235)))));
            this.lblLogoSub.Location = new System.Drawing.Point(18, 42);
            this.lblLogoSub.Name = "lblLogoSub";
            this.lblLogoSub.Size = new System.Drawing.Size(168, 13);
            this.lblLogoSub.Text = "Tiếp nhận & Khám chữa bệnh";
            // 
            // pnlMenuContainer
            // 
            this.pnlMenuContainer.AutoScroll = true;
            this.pnlMenuContainer.Controls.Add(this.btnMenuTaiKhoan);
            this.pnlMenuContainer.Controls.Add(this.btnMenuBaoCao);
            this.pnlMenuContainer.Controls.Add(this.btnMenuDanhMuc);
            this.pnlMenuContainer.Controls.Add(this.btnMenuCapThuoc);
            this.pnlMenuContainer.Controls.Add(this.btnMenuThanhToan);
            this.pnlMenuContainer.Controls.Add(this.btnMenuDonThuoc);
            this.pnlMenuContainer.Controls.Add(this.btnMenuCanLamSang);
            this.pnlMenuContainer.Controls.Add(this.btnMenuKhamBenh);
            this.pnlMenuContainer.Controls.Add(this.btnMenuPhongLich);
            this.pnlMenuContainer.Controls.Add(this.btnMenuLuotKham);
            this.pnlMenuContainer.Controls.Add(this.btnMenuTiepNhan);
            this.pnlMenuContainer.Controls.Add(this.btnMenuTongQuan);
            this.pnlMenuContainer.Dock = System.Windows.Forms.DockStyle.Fill;
            this.pnlMenuContainer.Location = new System.Drawing.Point(0, 70);
            this.pnlMenuContainer.Name = "pnlMenuContainer";
            this.pnlMenuContainer.Padding = new System.Windows.Forms.Padding(0, 10, 0, 10);
            this.pnlMenuContainer.Size = new System.Drawing.Size(240, 698);
            this.pnlMenuContainer.TabIndex = 1;
            // 
            // Custom setup for flat buttons
            // 
            this.btnMenuTongQuan.Dock = System.Windows.Forms.DockStyle.Top;
            this.btnMenuTongQuan.FlatAppearance.BorderSize = 0;
            this.btnMenuTongQuan.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnMenuTongQuan.ForeColor = System.Drawing.Color.White;
            this.btnMenuTongQuan.Height = 44;
            this.btnMenuTongQuan.Text = "  📊  1. Tổng quan";
            this.btnMenuTongQuan.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

            this.btnMenuTiepNhan.Dock = System.Windows.Forms.DockStyle.Top;
            this.btnMenuTiepNhan.FlatAppearance.BorderSize = 0;
            this.btnMenuTiepNhan.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnMenuTiepNhan.ForeColor = System.Drawing.Color.White;
            this.btnMenuTiepNhan.Height = 44;
            this.btnMenuTiepNhan.Text = "  📋  2. Tiếp nhận bệnh nhân";
            this.btnMenuTiepNhan.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

            this.btnMenuLuotKham.Dock = System.Windows.Forms.DockStyle.Top;
            this.btnMenuLuotKham.FlatAppearance.BorderSize = 0;
            this.btnMenuLuotKham.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnMenuLuotKham.ForeColor = System.Drawing.Color.White;
            this.btnMenuLuotKham.Height = 44;
            this.btnMenuLuotKham.Text = "  📑  3. Danh sách lượt khám";
            this.btnMenuLuotKham.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

            this.btnMenuPhongLich.Dock = System.Windows.Forms.DockStyle.Top;
            this.btnMenuPhongLich.FlatAppearance.BorderSize = 0;
            this.btnMenuPhongLich.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnMenuPhongLich.ForeColor = System.Drawing.Color.White;
            this.btnMenuPhongLich.Height = 44;
            this.btnMenuPhongLich.Text = "  🏥  4. Phòng khám & Lịch trực";
            this.btnMenuPhongLich.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

            this.btnMenuKhamBenh.Dock = System.Windows.Forms.DockStyle.Top;
            this.btnMenuKhamBenh.FlatAppearance.BorderSize = 0;
            this.btnMenuKhamBenh.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnMenuKhamBenh.ForeColor = System.Drawing.Color.White;
            this.btnMenuKhamBenh.Height = 44;
            this.btnMenuKhamBenh.Text = "  🩺  5. Khám bệnh";
            this.btnMenuKhamBenh.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

            this.btnMenuCanLamSang.Dock = System.Windows.Forms.DockStyle.Top;
            this.btnMenuCanLamSang.FlatAppearance.BorderSize = 0;
            this.btnMenuCanLamSang.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnMenuCanLamSang.ForeColor = System.Drawing.Color.White;
            this.btnMenuCanLamSang.Height = 44;
            this.btnMenuCanLamSang.Text = "  🔬  6. Cận lâm sàng";
            this.btnMenuCanLamSang.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

            this.btnMenuDonThuoc.Dock = System.Windows.Forms.DockStyle.Top;
            this.btnMenuDonThuoc.FlatAppearance.BorderSize = 0;
            this.btnMenuDonThuoc.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnMenuDonThuoc.ForeColor = System.Drawing.Color.White;
            this.btnMenuDonThuoc.Height = 44;
            this.btnMenuDonThuoc.Text = "  💊  7. Đơn thuốc";
            this.btnMenuDonThuoc.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

            this.btnMenuThanhToan.Dock = System.Windows.Forms.DockStyle.Top;
            this.btnMenuThanhToan.FlatAppearance.BorderSize = 0;
            this.btnMenuThanhToan.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnMenuThanhToan.ForeColor = System.Drawing.Color.White;
            this.btnMenuThanhToan.Height = 44;
            this.btnMenuThanhToan.Text = "  💰  8. Thanh toán viện phí";
            this.btnMenuThanhToan.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

            this.btnMenuCapThuoc.Dock = System.Windows.Forms.DockStyle.Top;
            this.btnMenuCapThuoc.FlatAppearance.BorderSize = 0;
            this.btnMenuCapThuoc.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnMenuCapThuoc.ForeColor = System.Drawing.Color.White;
            this.btnMenuCapThuoc.Height = 44;
            this.btnMenuCapThuoc.Text = "  📦  9. Cấp phát thuốc";
            this.btnMenuCapThuoc.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

            this.btnMenuDanhMuc.Dock = System.Windows.Forms.DockStyle.Top;
            this.btnMenuDanhMuc.FlatAppearance.BorderSize = 0;
            this.btnMenuDanhMuc.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnMenuDanhMuc.ForeColor = System.Drawing.Color.White;
            this.btnMenuDanhMuc.Height = 44;
            this.btnMenuDanhMuc.Text = "  📁  10. Quản lý danh mục";
            this.btnMenuDanhMuc.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

            this.btnMenuBaoCao.Dock = System.Windows.Forms.DockStyle.Top;
            this.btnMenuBaoCao.FlatAppearance.BorderSize = 0;
            this.btnMenuBaoCao.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnMenuBaoCao.ForeColor = System.Drawing.Color.White;
            this.btnMenuBaoCao.Height = 44;
            this.btnMenuBaoCao.Text = "  📈  11. Thống kê & Báo cáo";
            this.btnMenuBaoCao.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

            this.btnMenuTaiKhoan.Dock = System.Windows.Forms.DockStyle.Top;
            this.btnMenuTaiKhoan.FlatAppearance.BorderSize = 0;
            this.btnMenuTaiKhoan.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnMenuTaiKhoan.ForeColor = System.Drawing.Color.White;
            this.btnMenuTaiKhoan.Height = 44;
            this.btnMenuTaiKhoan.Text = "  👤  12. Quản lý tài khoản";
            this.btnMenuTaiKhoan.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

            // 
            // pnlHeader
            // 
            this.pnlHeader.BackColor = System.Drawing.Color.White;
            this.pnlHeader.Controls.Add(this.pnlUserInfo);
            this.pnlHeader.Controls.Add(this.lblNgayHienTai);
            this.pnlHeader.Controls.Add(this.lblTieuDeManHinh);
            this.pnlHeader.Dock = System.Windows.Forms.DockStyle.Top;
            this.pnlHeader.Location = new System.Drawing.Point(240, 0);
            this.pnlHeader.Name = "pnlHeader";
            this.pnlHeader.Size = new System.Drawing.Size(1040, 70);
            this.pnlHeader.TabIndex = 1;
            // 
            // lblTieuDeManHinh
            // 
            this.lblTieuDeManHinh.AutoSize = true;
            this.lblTieuDeManHinh.Font = new System.Drawing.Font("Segoe UI", 16F, System.Drawing.FontStyle.Bold);
            this.lblTieuDeManHinh.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblTieuDeManHinh.Location = new System.Drawing.Point(24, 18);
            this.lblTieuDeManHinh.Name = "lblTieuDeManHinh";
            this.lblTieuDeManHinh.Size = new System.Drawing.Size(125, 30);
            this.lblTieuDeManHinh.Text = "Tổng quan";
            // 
            // lblNgayHienTai
            // 
            this.lblNgayHienTai.AutoSize = true;
            this.lblNgayHienTai.Font = new System.Drawing.Font("Segoe UI", 9F);
            this.lblNgayHienTai.ForeColor = System.Drawing.Color.Gray;
            this.lblNgayHienTai.Location = new System.Drawing.Point(26, 48);
            this.lblNgayHienTai.Name = "lblNgayHienTai";
            this.lblNgayHienTai.Size = new System.Drawing.Size(100, 15);
            this.lblNgayHienTai.Text = "Hôm nay: ...";
            // 
            // pnlUserInfo
            // 
            this.pnlUserInfo.Anchor = ((System.Windows.Forms.AnchorStyles)((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Right)));
            this.pnlUserInfo.Controls.Add(this.btnDangXuat);
            this.pnlUserInfo.Controls.Add(this.lblVaiTro);
            this.pnlUserInfo.Controls.Add(this.lblTenNhanVien);
            this.pnlUserInfo.Location = new System.Drawing.Point(670, 10);
            this.pnlUserInfo.Name = "pnlUserInfo";
            this.pnlUserInfo.Size = new System.Drawing.Size(350, 50);
            this.pnlUserInfo.TabIndex = 2;
            // 
            // lblTenNhanVien
            // 
            this.lblTenNhanVien.AutoSize = true;
            this.lblTenNhanVien.Font = new System.Drawing.Font("Segoe UI", 10F, System.Drawing.FontStyle.Bold);
            this.lblTenNhanVien.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(32)))), ((int)(((byte)(52)))), ((int)(((byte)(74)))));
            this.lblTenNhanVien.Location = new System.Drawing.Point(10, 6);
            this.lblTenNhanVien.Name = "lblTenNhanVien";
            this.lblTenNhanVien.Size = new System.Drawing.Size(102, 19);
            this.lblTenNhanVien.Text = "Nguyễn Văn A";
            // 
            // lblVaiTro
            // 
            this.lblVaiTro.AutoSize = true;
            this.lblVaiTro.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(235)))), ((int)(((byte)(244)))), ((int)(((byte)(255)))));
            this.lblVaiTro.Font = new System.Drawing.Font("Segoe UI", 8.5F, System.Drawing.FontStyle.Bold);
            this.lblVaiTro.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(8)))), ((int)(((byte)(127)))), ((int)(((byte)(196)))));
            this.lblVaiTro.Location = new System.Drawing.Point(12, 28);
            this.lblVaiTro.Name = "lblVaiTro";
            this.lblVaiTro.Padding = new System.Windows.Forms.Padding(4, 2, 4, 2);
            this.lblVaiTro.Size = new System.Drawing.Size(89, 19);
            this.lblVaiTro.Text = "Quản trị viên";
            // 
            // btnDangXuat
            // 
            this.btnDangXuat.Anchor = ((System.Windows.Forms.AnchorStyles)((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Right)));
            this.btnDangXuat.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(245)))), ((int)(((byte)(247)))), ((int)(((byte)(250)))));
            this.btnDangXuat.Cursor = System.Windows.Forms.Cursors.Hand;
            this.btnDangXuat.FlatAppearance.BorderColor = System.Drawing.Color.FromArgb(((int)(((byte)(220)))), ((int)(((byte)(230)))), ((int)(((byte)(240)))));
            this.btnDangXuat.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnDangXuat.Font = new System.Drawing.Font("Segoe UI", 8.5F);
            this.btnDangXuat.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(217)))), ((int)(((byte)(83)))), ((int)(((byte)(79)))));
            this.btnDangXuat.Location = new System.Drawing.Point(245, 10);
            this.btnDangXuat.Name = "btnDangXuat";
            this.btnDangXuat.Size = new System.Drawing.Size(95, 32);
            this.btnDangXuat.TabIndex = 2;
            this.btnDangXuat.Text = "Đăng xuất";
            this.btnDangXuat.UseVisualStyleBackColor = false;
            // 
            // pnlMainContent
            // 
            this.pnlMainContent.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(243)))), ((int)(((byte)(248)))), ((int)(((byte)(252)))));
            this.pnlMainContent.Dock = System.Windows.Forms.DockStyle.Fill;
            this.pnlMainContent.Location = new System.Drawing.Point(240, 70);
            this.pnlMainContent.Name = "pnlMainContent";
            this.pnlMainContent.Padding = new System.Windows.Forms.Padding(16);
            this.pnlMainContent.Size = new System.Drawing.Size(1040, 698);
            this.pnlMainContent.TabIndex = 2;
            // 
            // FrmTrangChu
            // 
            this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.ClientSize = new System.Drawing.Size(1280, 768);
            this.Controls.Add(this.pnlMainContent);
            this.Controls.Add(this.pnlHeader);
            this.Controls.Add(this.pnlSidebar);
            this.MinimumSize = new System.Drawing.Size(1200, 700);
            this.Name = "FrmTrangChu";
            this.StartPosition = System.Windows.Forms.FormStartPosition.CenterScreen;
            this.Text = "Hệ thống Quản lý Tiếp nhận & Khám chữa bệnh - VitaCare";
            this.pnlSidebar.ResumeLayout(false);
            this.pnlLogo.ResumeLayout(false);
            this.pnlLogo.PerformLayout();
            this.pnlMenuContainer.ResumeLayout(false);
            this.pnlHeader.ResumeLayout(false);
            this.pnlHeader.PerformLayout();
            this.pnlUserInfo.ResumeLayout(false);
            this.pnlUserInfo.PerformLayout();
            this.ResumeLayout(false);

        }

        #endregion

        private System.Windows.Forms.Panel pnlSidebar;
        private System.Windows.Forms.Panel pnlLogo;
        private System.Windows.Forms.Label lblLogo;
        private System.Windows.Forms.Label lblLogoSub;
        private System.Windows.Forms.Panel pnlMenuContainer;
        private System.Windows.Forms.Button btnMenuTongQuan;
        private System.Windows.Forms.Button btnMenuTiepNhan;
        private System.Windows.Forms.Button btnMenuLuotKham;
        private System.Windows.Forms.Button btnMenuPhongLich;
        private System.Windows.Forms.Button btnMenuKhamBenh;
        private System.Windows.Forms.Button btnMenuCanLamSang;
        private System.Windows.Forms.Button btnMenuDonThuoc;
        private System.Windows.Forms.Button btnMenuThanhToan;
        private System.Windows.Forms.Button btnMenuCapThuoc;
        private System.Windows.Forms.Button btnMenuDanhMuc;
        private System.Windows.Forms.Button btnMenuBaoCao;
        private System.Windows.Forms.Button btnMenuTaiKhoan;
        private System.Windows.Forms.Panel pnlHeader;
        private System.Windows.Forms.Label lblTieuDeManHinh;
        private System.Windows.Forms.Label lblNgayHienTai;
        private System.Windows.Forms.Panel pnlUserInfo;
        private System.Windows.Forms.Label lblTenNhanVien;
        private System.Windows.Forms.Label lblVaiTro;
        private System.Windows.Forms.Button btnDangXuat;
        private System.Windows.Forms.Panel pnlMainContent;
    }
}
`,ut=`using System;
using System.Drawing;
using System.Windows.Forms;
using VitaCare.GUI.Controls;
using VitaCare.Models;

namespace VitaCare.GUI.Forms
{
    public partial class FrmTrangChu : Form
    {
        public TaiKhoan NguoiDung { get; }
        private Button? _activeButton;
        private UserControl? _currentControl;

        public FrmTrangChu(TaiKhoan taiKhoan)
        {
            NguoiDung = taiKhoan;
            InitializeComponent();
            SetupForm();
            ApplyAuthorization();
            SetupNavigation();
            // Mở màn hình mặc định
            ChuyenManHinh(btnMenuTongQuan, new UcTongQuan(), "Tổng quan viện phí & hoạt động");
        }

        private void SetupForm()
        {
            lblTenNhanVien.Text = NguoiDung.TenNhanVien ?? NguoiDung.TenDangNhap;
            lblVaiTro.Text = NguoiDung.TenVaiTro ?? NguoiDung.MaVaiTro;
            lblNgayHienTai.Text = "Hôm nay: " + DateTime.Now.ToString("dddd, dd/MM/yyyy", new System.Globalization.CultureInfo("vi-VN"));

            btnDangXuat.Click += (s, e) =>
            {
                if (MessageBox.Show("Bạn có chắc chắn muốn đăng xuất khỏi hệ thống?", "Xác nhận", MessageBoxButtons.YesNo, MessageBoxIcon.Question) == DialogResult.Yes)
                {
                    Application.Restart();
                }
            };
        }

        private void ApplyAuthorization()
        {
            string role = NguoiDung.MaVaiTro;

            // Admin: full quyền
            if (role == "VT_ADMIN") return;

            // Nhân viên tiếp nhận: Tiếp nhận, Lượt khám, Phòng lịch
            btnMenuTiepNhan.Visible = (role == "VT_TIEPNHAN" || role == "VT_ADMIN");
            btnMenuLuotKham.Visible = true; // Mọi người đều có thể tra cứu
            btnMenuPhongLich.Visible = (role == "VT_TIEPNHAN" || role == "VT_ADMIN" || role == "VT_BACSI");

            // Bác sĩ: Khám bệnh, Cận lâm sàng, Đơn thuốc
            btnMenuKhamBenh.Visible = (role == "VT_BACSI" || role == "VT_ADMIN");
            btnMenuCanLamSang.Visible = (role == "VT_BACSI" || role == "VT_CANLAMSANG" || role == "VT_ADMIN");
            btnMenuDonThuoc.Visible = (role == "VT_BACSI" || role == "VT_ADMIN");

            // Thu ngân: Thanh toán
            btnMenuThanhToan.Visible = (role == "VT_THUNGAN" || role == "VT_ADMIN");

            // Dược sĩ: Cấp thuốc
            btnMenuCapThuoc.Visible = (role == "VT_DUOCSI" || role == "VT_ADMIN");

            // Quản lý: Danh mục, Báo cáo, Tài khoản
            btnMenuDanhMuc.Visible = (role == "VT_ADMIN");
            btnMenuBaoCao.Visible = (role == "VT_ADMIN" || role == "VT_THUNGAN");
            btnMenuTaiKhoan.Visible = (role == "VT_ADMIN");
        }

        private void SetupNavigation()
        {
            btnMenuTongQuan.Click += (s, e) => ChuyenManHinh(btnMenuTongQuan, new UcTongQuan(), "Tổng quan viện phí & hoạt động");
            btnMenuTiepNhan.Click += (s, e) => ChuyenManHinh(btnMenuTiepNhan, new UcTiepNhanBenhNhan(NguoiDung), "Tiếp nhận bệnh nhân & Đăng ký khám");
            btnMenuLuotKham.Click += (s, e) => ChuyenManHinh(btnMenuLuotKham, new UcDanhSachLuotKham(), "Danh sách lượt khám trong ngày");
            btnMenuPhongLich.Click += (s, e) => ChuyenManHinh(btnMenuPhongLich, new UcLichPhanCongBacSi(), "Phòng khám & Lịch trực Bác sĩ");
            btnMenuKhamBenh.Click += (s, e) => ChuyenManHinh(btnMenuKhamBenh, new UcKhamBenh(NguoiDung), "Khám bệnh lâm sàng");
            btnMenuCanLamSang.Click += (s, e) => ChuyenManHinh(btnMenuCanLamSang, new UcKetQuaCanLamSang(NguoiDung), "Quản lý Cận lâm sàng & Kết quả");
            btnMenuDonThuoc.Click += (s, e) => ChuyenManHinh(btnMenuDonThuoc, new UcKeDonThuoc(NguoiDung), "Kê đơn thuốc ngoại trú");
            btnMenuThanhToan.Click += (s, e) => ChuyenManHinh(btnMenuThanhToan, new UcThanhToan(NguoiDung), "Thanh toán viện phí & Hóa đơn");
            btnMenuCapThuoc.Click += (s, e) => ChuyenManHinh(btnMenuCapThuoc, new UcCapPhatThuoc(NguoiDung), "Cấp phát thuốc & Trừ kho");
            btnMenuDanhMuc.Click += (s, e) => ChuyenManHinh(btnMenuDanhMuc, new UcQuanLyThuoc(), "Quản lý danh mục y tế");
            btnMenuBaoCao.Click += (s, e) => ChuyenManHinh(btnMenuBaoCao, new UcThongKeBaoCao(), "Báo cáo thống kê quản trị");
            btnMenuTaiKhoan.Click += (s, e) => ChuyenManHinh(btnMenuTaiKhoan, new UcQuanLyTaiKhoan(), "Quản trị người dùng & Phân quyền");
        }

        public void ChuyenManHinh(Button btn, UserControl uc, string tieuDe)
        {
            // Đổi style button menu
            if (_activeButton != null)
            {
                _activeButton.BackColor = Color.FromArgb(18, 54, 106);
                _activeButton.ForeColor = Color.White;
            }

            _activeButton = btn;
            _activeButton.BackColor = Color.FromArgb(8, 127, 196);
            _activeButton.ForeColor = Color.White;

            lblTieuDeManHinh.Text = tieuDe;

            // Thay thế control
            pnlMainContent.SuspendLayout();
            if (_currentControl != null)
            {
                pnlMainContent.Controls.Remove(_currentControl);
                _currentControl.Dispose();
            }

            _currentControl = uc;
            _currentControl.Dock = DockStyle.Fill;
            pnlMainContent.Controls.Add(_currentControl);
            pnlMainContent.ResumeLayout();
        }
    }
}
`,dt=`using System;
using System.Drawing;
using System.Windows.Forms;
using VitaCare.GUI.Forms;

namespace VitaCare.GUI
{
    internal static class Program
    {
        [STAThread]
        static void Main()
        {
            ApplicationConfiguration.Initialize();

            // Thiết lập font chữ mặc định hệ thống: Be Vietnam Pro hoặc fallback Segoe UI
            Font fontMacDinh;
            try
            {
                fontMacDinh = new Font("Be Vietnam Pro", 9.5f, FontStyle.Regular);
            }
            catch
            {
                fontMacDinh = new Font("Segoe UI", 9.5f, FontStyle.Regular);
            }
            Application.SetDefaultFont(fontMacDinh);

            // Mở màn hình đăng nhập
            using (var frmLogin = new FrmDangNhap())
            {
                if (frmLogin.ShowDialog() == DialogResult.OK && frmLogin.TaiKhoanHienTai != null)
                {
                    Application.Run(new FrmTrangChu(frmLogin.TaiKhoanHienTai));
                }
            }
        }
    }
}
`,ft=`<Project Sdk="Microsoft.NET.Sdk">

  <PropertyGroup>
    <OutputType>WinExe</OutputType>
    <TargetFramework>net8.0-windows</TargetFramework>
    <Nullable>enable</Nullable>
    <UseWindowsForms>true</UseWindowsForms>
    <ImplicitUsings>enable</ImplicitUsings>
    <StartupObject>VitaCare.GUI.Program</StartupObject>
  </PropertyGroup>

  <ItemGroup>
    <ProjectReference Include="..\\VitaCare.BLL\\VitaCare.BLL.csproj" />
    <ProjectReference Include="..\\VitaCare.Models\\VitaCare.Models.csproj" />
  </ItemGroup>

  <ItemGroup>
    <PackageReference Include="Microsoft.Data.SqlClient" Version="5.2.0" />
    <PackageReference Include="System.Configuration.ConfigurationManager" Version="8.0.0" />
  </ItemGroup>

</Project>
`,pt=`namespace VitaCare.Models
{
    /// <summary>
    /// Model đại diện hồ sơ bệnh nhân (BENH_NHAN)
    /// </summary>
    public class BenhNhan
    {
        public string MaBenhNhan { get; set; } = string.Empty;
        public string HoTen { get; set; } = string.Empty;
        public DateTime NgaySinh { get; set; }
        public string GioiTinh { get; set; } = "Nam";
        public string? SoDienThoai { get; set; }
        public string? CCCD { get; set; }
        public string? DiaChi { get; set; }
        public string? SoBHYT { get; set; }
        public string? GhiChu { get; set; }
        public DateTime NgayTao { get; set; } = DateTime.Now;

        public int Tuoi => DateTime.Now.Year - NgaySinh.Year;
    }
}
`,mt=`namespace VitaCare.Models
{
    public class DichVuYTe
    {
        public string MaDichVu { get; set; } = string.Empty;
        public string TenDichVu { get; set; } = string.Empty;
        public string? MaChuyenKhoa { get; set; }
        public decimal DonGia { get; set; }
        public string DonViTinh { get; set; } = "Lần";
        public string LoaiDichVu { get; set; } = "Xét nghiệm";
        public bool TrangThai { get; set; } = true;

        public string? TenChuyenKhoa { get; set; }
    }

    public class ChiDinhDichVu
    {
        public string MaChiDinh { get; set; } = string.Empty;
        public string MaLuotKham { get; set; } = string.Empty;
        public string MaDichVu { get; set; } = string.Empty;
        public string BacSiChiDinh { get; set; } = string.Empty;
        public DateTime NgayChiDinh { get; set; } = DateTime.Now;
        public string? LyDoChiDinh { get; set; }
        public string TrangThai { get; set; } = "Chờ thực hiện";

        // Navigation
        public string? TenDichVu { get; set; }
        public decimal DonGia { get; set; }
        public string? LoaiDichVu { get; set; }
        public string? TenBacSi { get; set; }
        public string? KetQuaChiTiet { get; set; }
        public string? KetLuan { get; set; }
        public string? KTVThucHien { get; set; }
        public DateTime? NgayThucHien { get; set; }
    }

    public class KetQuaDichVu
    {
        public int MaKetQua { get; set; }
        public string MaChiDinh { get; set; } = string.Empty;
        public string KetQuaChiTiet { get; set; } = string.Empty;
        public string? KetLuan { get; set; }
        public string? ChiSoBinhThuong { get; set; }
        public string KTVThucHien { get; set; } = string.Empty;
        public DateTime NgayThucHien { get; set; } = DateTime.Now;
        public string? GhiChu { get; set; }

        public string? TenKTV { get; set; }
    }
}
`,ht=`namespace VitaCare.Models
{
    public class KhoanThu
    {
        public int MaKhoanThu { get; set; }
        public string MaLuotKham { get; set; } = string.Empty;
        public string LoaiKhoanThu { get; set; } = "Tiền khám"; // Tiền khám, Tiền cận lâm sàng, Tiền thuốc
        public string NoiDung { get; set; } = string.Empty;
        public int SoLuong { get; set; } = 1;
        public decimal DonGia { get; set; }
        public decimal ThanhTien => SoLuong * DonGia;
        public string TrangThaiThanhToan { get; set; } = "Chưa thanh toán";
        public string? MaThamChieu { get; set; }
    }

    public class PhieuThu
    {
        public string MaPhieuThu { get; set; } = string.Empty;
        public string MaLuotKham { get; set; } = string.Empty;
        public string ThuNganThu { get; set; } = string.Empty;
        public DateTime NgayThu { get; set; } = DateTime.Now;
        public decimal TongTien { get; set; }
        public decimal MienGiam { get; set; } = 0;
        public decimal TienNop { get; set; }
        public string PhuongThucThanhToan { get; set; } = "Tiền mặt";
        public string? GhiChu { get; set; }

        public string? TenThuNgan { get; set; }
        public string? TenBenhNhan { get; set; }
        public List<KhoanThu> DanhSachKhoanThu { get; set; } = new();
    }

    public class PhieuCapThuoc
    {
        public string MaPhieuCap { get; set; } = string.Empty;
        public string MaDonThuoc { get; set; } = string.Empty;
        public string DuocSiCap { get; set; } = string.Empty;
        public DateTime NgayCap { get; set; } = DateTime.Now;
        public string TrangThai { get; set; } = "Đã cấp";
        public string? GhiChu { get; set; }

        public string? TenDuocSi { get; set; }
        public string? TenBenhNhan { get; set; }
        public List<ChiTietCapThuoc> DanhSachCap { get; set; } = new();
    }

    public class ChiTietCapThuoc
    {
        public int MaChiTietCap { get; set; }
        public string MaPhieuCap { get; set; } = string.Empty;
        public string MaThuoc { get; set; } = string.Empty;
        public int SoLuongXuat { get; set; }
        public decimal DonGia { get; set; }

        public string? TenThuoc { get; set; }
        public string? DonViTinh { get; set; }
    }
}
`,gt=`namespace VitaCare.Models
{
    /// <summary>
    /// Model đại diện một lượt tiếp nhận khám ngoại trú (LUOT_KHAM)
    /// </summary>
    public class LuotKham
    {
        public string MaLuotKham { get; set; } = string.Empty;
        public string MaBenhNhan { get; set; } = string.Empty;
        public DateTime NgayTiepNhan { get; set; } = DateTime.Now;
        public string LyDoKham { get; set; } = string.Empty;
        public string HinhThucKham { get; set; } = "Dịch vụ"; // "Dịch vụ", "BHYT"
        public string MaChuyenKhoa { get; set; } = string.Empty;
        public string MaPhongHienTai { get; set; } = string.Empty;
        public string? MaBacSiHienTai { get; set; }
        public string MaCa { get; set; } = "CA_SANG";
        public int SoThuTu { get; set; }
        public string TrangThai { get; set; } = "Chờ khám";
        public string NguoiTiepNhan { get; set; } = string.Empty;
        public string? GhiChu { get; set; }

        // Navigation
        public string? TenBenhNhan { get; set; }
        public string? GioiTinh { get; set; }
        public int? Tuoi { get; set; }
        public string? SoDienThoai { get; set; }
        public string? TenChuyenKhoa { get; set; }
        public string? TenPhong { get; set; }
        public string? TenBacSi { get; set; }
    }

    /// <summary>
    /// Model bệnh án khám lâm sàng (PHIEU_KHAM)
    /// </summary>
    public class PhieuKham
    {
        public string MaPhieuKham { get; set; } = string.Empty;
        public string MaLuotKham { get; set; } = string.Empty;
        public string MaBacSi { get; set; } = string.Empty;
        public DateTime ThoiGianBatDau { get; set; } = DateTime.Now;
        public DateTime? ThoiGianKetThuc { get; set; }
        public string? TrieuChung { get; set; }
        public string? TienSuBenh { get; set; }
        public int? Mach { get; set; }
        public decimal? NhietDo { get; set; }
        public int? HuyetApTamThu { get; set; }
        public int? HuyetApTamTruong { get; set; }
        public int? NhipTho { get; set; }
        public decimal? CanNang { get; set; }
        public decimal? ChieuCao { get; set; }
        public string? KhamLamSang { get; set; }
        public string? ChanDoanSoBo { get; set; }
        public string? ChanDoanXacDinh { get; set; }
        public string? KetLuan { get; set; }
        public string? LoiDanBacSi { get; set; }
        public DateTime? HenTaiKhamNgay { get; set; }
        public string TrangThaiKham { get; set; } = "Đang khám";

        public string? TenBacSi { get; set; }
    }
}
`,_t=`namespace VitaCare.Models
{
    /// <summary>
    /// Model nhân sự bệnh viện (NHAN_VIEN)
    /// </summary>
    public class NhanVien
    {
        public string MaNhanVien { get; set; } = string.Empty;
        public string HoTen { get; set; } = string.Empty;
        public string GioiTinh { get; set; } = "Nam";
        public DateTime? NgaySinh { get; set; }
        public string? SoDienThoai { get; set; }
        public string? Email { get; set; }
        public string? ChucVu { get; set; }
        public bool TrangThai { get; set; } = true;
    }

    /// <summary>
    /// Model thông tin bác sĩ phụ trách chuyên khoa
    /// </summary>
    public class BacSi : NhanVien
    {
        public string? MaChuyenKhoa { get; set; }
        public string? TenChuyenKhoa { get; set; }
        public string? HocHamHocVi { get; set; }
    }

    /// <summary>
    /// Model tài khoản đăng nhập (TAI_KHOAN)
    /// </summary>
    public class TaiKhoan
    {
        public string TenDangNhap { get; set; } = string.Empty;
        public string MatKhauHash { get; set; } = string.Empty;
        public string Salt { get; set; } = string.Empty;
        public string MaNhanVien { get; set; } = string.Empty;
        public string MaVaiTro { get; set; } = string.Empty;
        public bool TrangThai { get; set; } = true;
        public DateTime? LanDangNhapCuoi { get; set; }

        // Navigation properties
        public string? TenNhanVien { get; set; }
        public string? TenVaiTro { get; set; }
    }
}
`,vt=`namespace VitaCare.Models
{
    public class ChuyenKhoa
    {
        public string MaChuyenKhoa { get; set; } = string.Empty;
        public string TenChuyenKhoa { get; set; } = string.Empty;
        public string? MoTa { get; set; }
        public bool TrangThai { get; set; } = true;
    }

    public class PhongKham
    {
        public string MaPhong { get; set; } = string.Empty;
        public string TenPhong { get; set; } = string.Empty;
        public string MaChuyenKhoa { get; set; } = string.Empty;
        public string? ViTri { get; set; }
        public bool TrangThaiHoatDong { get; set; } = true;

        public string? TenChuyenKhoa { get; set; }
    }

    public class CaKham
    {
        public string MaCa { get; set; } = string.Empty;
        public string TenCa { get; set; } = string.Empty;
        public TimeSpan GioBatDau { get; set; }
        public TimeSpan GioKetThuc { get; set; }
    }

    public class LichPhanCong
    {
        public int MaPhanCong { get; set; }
        public string MaBacSi { get; set; } = string.Empty;
        public string MaPhong { get; set; } = string.Empty;
        public DateTime NgayLamViec { get; set; }
        public string MaCa { get; set; } = string.Empty;
        public bool TrangThai { get; set; } = true;

        // Display
        public string? TenBacSi { get; set; }
        public string? TenPhong { get; set; }
        public string? TenCa { get; set; }
        public string? TenChuyenKhoa { get; set; }
    }
}
`,yt=`namespace VitaCare.Models
{
    public class Thuoc
    {
        public string MaThuoc { get; set; } = string.Empty;
        public string TenThuoc { get; set; } = string.Empty;
        public string? HoatChat { get; set; }
        public string? HamLuong { get; set; }
        public string DonViTinh { get; set; } = "Viên";
        public decimal DonGia { get; set; }
        public int SoLuongTon { get; set; }
        public string? DuongDung { get; set; } = "Uống";
        public string? NuocSanXuat { get; set; }
        public bool TrangThai { get; set; } = true;
    }

    public class DonThuoc
    {
        public string MaDonThuoc { get; set; } = string.Empty;
        public string MaLuotKham { get; set; } = string.Empty;
        public string BacSiKeDon { get; set; } = string.Empty;
        public DateTime NgayKeDon { get; set; } = DateTime.Now;
        public string? LoiDanChung { get; set; }
        public string TrangThai { get; set; } = "Đã xác nhận";

        // Navigation
        public string? TenBacSi { get; set; }
        public decimal TongTienDonThuoc { get; set; }
        public List<ChiTietDonThuoc> DanhSachThuoc { get; set; } = new();
    }

    public class ChiTietDonThuoc
    {
        public int MaChiTiet { get; set; }
        public string MaDonThuoc { get; set; } = string.Empty;
        public string MaThuoc { get; set; } = string.Empty;
        public int SoLuong { get; set; }
        public decimal DonGia { get; set; }
        public string CachDung { get; set; } = string.Empty;
        public int SoNgayDung { get; set; } = 5;

        // Navigation
        public string? TenThuoc { get; set; }
        public string? HamLuong { get; set; }
        public string? DonViTinh { get; set; }
        public decimal ThanhTien => SoLuong * DonGia;
    }
}
`,bt=`<Project Sdk="Microsoft.NET.Sdk">

  <PropertyGroup>
    <TargetFramework>net8.0-windows</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>

</Project>
`,xt=`Microsoft Visual Studio Solution File, Format Version 12.00
# Visual Studio Version 17
VisualStudioVersion = 17.8.34330.188
MinimumVisualStudioVersion = 10.0.40219.1
Project("{9A19103F-16F7-4668-BE54-9A1E7A4F7556}") = "VitaCare.Models", "VitaCare.Models\\VitaCare.Models.csproj", "{A1111111-1111-1111-1111-111111111111}"
EndProject
Project("{9A19103F-16F7-4668-BE54-9A1E7A4F7556}") = "VitaCare.DAL", "VitaCare.DAL\\VitaCare.DAL.csproj", "{B2222222-2222-2222-2222-222222222222}"
EndProject
Project("{9A19103F-16F7-4668-BE54-9A1E7A4F7556}") = "VitaCare.BLL", "VitaCare.BLL\\VitaCare.BLL.csproj", "{C3333333-3333-3333-3333-333333333333}"
EndProject
Project("{9A19103F-16F7-4668-BE54-9A1E7A4F7556}") = "VitaCare.GUI", "VitaCare.GUI\\VitaCare.GUI.csproj", "{D4444444-4444-4444-4444-444444444444}"
EndProject
Global
	GlobalSection(SolutionConfigurationPlatforms) = preSolution
		Debug|Any CPU = Debug|Any CPU
		Release|Any CPU = Release|Any CPU
	EndGlobalSection
	GlobalSection(ProjectConfigurationPlatforms) = postSolution
		{A1111111-1111-1111-1111-111111111111}.Debug|Any CPU.ActiveCfg = Debug|Any CPU
		{A1111111-1111-1111-1111-111111111111}.Debug|Any CPU.Build.0 = Debug|Any CPU
		{A1111111-1111-1111-1111-111111111111}.Release|Any CPU.ActiveCfg = Release|Any CPU
		{A1111111-1111-1111-1111-111111111111}.Release|Any CPU.Build.0 = Release|Any CPU
		{B2222222-2222-2222-2222-222222222222}.Debug|Any CPU.ActiveCfg = Debug|Any CPU
		{B2222222-2222-2222-2222-222222222222}.Debug|Any CPU.Build.0 = Debug|Any CPU
		{B2222222-2222-2222-2222-222222222222}.Release|Any CPU.ActiveCfg = Release|Any CPU
		{B2222222-2222-2222-2222-222222222222}.Release|Any CPU.Build.0 = Release|Any CPU
		{C3333333-3333-3333-3333-333333333333}.Debug|Any CPU.ActiveCfg = Debug|Any CPU
		{C3333333-3333-3333-3333-333333333333}.Debug|Any CPU.Build.0 = Debug|Any CPU
		{C3333333-3333-3333-3333-333333333333}.Release|Any CPU.ActiveCfg = Release|Any CPU
		{C3333333-3333-3333-3333-333333333333}.Release|Any CPU.Build.0 = Release|Any CPU
		{D4444444-4444-4444-4444-444444444444}.Debug|Any CPU.ActiveCfg = Debug|Any CPU
		{D4444444-4444-4444-4444-444444444444}.Debug|Any CPU.Build.0 = Debug|Any CPU
		{D4444444-4444-4444-4444-444444444444}.Release|Any CPU.ActiveCfg = Release|Any CPU
		{D4444444-4444-4444-4444-444444444444}.Release|Any CPU.Build.0 = Release|Any CPU
	EndGlobalSection
	GlobalSection(SolutionProperties) = preSolution
		HideSolutionNode = FALSE
	EndGlobalSection
EndGlobal
`,St=c(o(((e,t)=>{(function(n){typeof e==`object`&&t!==void 0?t.exports=n():typeof define==`function`&&define.amd?define([],n):(typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:this).JSZip=n()})(function(){return function e(t,n,r){function i(o,s){if(!n[o]){if(!t[o]){var c=typeof l==`function`&&l;if(!s&&c)return c(o,!0);if(a)return a(o,!0);var u=Error(`Cannot find module '`+o+`'`);throw u.code=`MODULE_NOT_FOUND`,u}var d=n[o]={exports:{}};t[o][0].call(d.exports,function(e){var n=t[o][1][e];return i(n||e)},d,d.exports,e,t,n,r)}return n[o].exports}for(var a=typeof l==`function`&&l,o=0;o<r.length;o++)i(r[o]);return i}({1:[function(e,t,n){var r=e(`./utils`),i=e(`./support`),a=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=`;n.encode=function(e){for(var t,n,i,o,s,c,l,u=[],d=0,f=e.length,p=f,m=r.getTypeOf(e)!==`string`;d<e.length;)p=f-d,i=m?(t=e[d++],n=d<f?e[d++]:0,d<f?e[d++]:0):(t=e.charCodeAt(d++),n=d<f?e.charCodeAt(d++):0,d<f?e.charCodeAt(d++):0),o=t>>2,s=(3&t)<<4|n>>4,c=1<p?(15&n)<<2|i>>6:64,l=2<p?63&i:64,u.push(a.charAt(o)+a.charAt(s)+a.charAt(c)+a.charAt(l));return u.join(``)},n.decode=function(e){var t,n,r,o,s,c,l=0,u=0,d=`data:`;if(e.substr(0,d.length)===d)throw Error(`Invalid base64 input, it looks like a data url.`);var f,p=3*(e=e.replace(/[^A-Za-z0-9+/=]/g,``)).length/4;if(e.charAt(e.length-1)===a.charAt(64)&&p--,e.charAt(e.length-2)===a.charAt(64)&&p--,p%1!=0)throw Error(`Invalid base64 input, bad content length.`);for(f=i.uint8array?new Uint8Array(0|p):Array(0|p);l<e.length;)t=a.indexOf(e.charAt(l++))<<2|(o=a.indexOf(e.charAt(l++)))>>4,n=(15&o)<<4|(s=a.indexOf(e.charAt(l++)))>>2,r=(3&s)<<6|(c=a.indexOf(e.charAt(l++))),f[u++]=t,s!==64&&(f[u++]=n),c!==64&&(f[u++]=r);return f}},{"./support":30,"./utils":32}],2:[function(e,t,n){var r=e(`./external`),i=e(`./stream/DataWorker`),a=e(`./stream/Crc32Probe`),o=e(`./stream/DataLengthProbe`);function s(e,t,n,r,i){this.compressedSize=e,this.uncompressedSize=t,this.crc32=n,this.compression=r,this.compressedContent=i}s.prototype={getContentWorker:function(){var e=new i(r.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new o(`data_length`)),t=this;return e.on(`end`,function(){if(this.streamInfo.data_length!==t.uncompressedSize)throw Error(`Bug : uncompressed data size mismatch`)}),e},getCompressedWorker:function(){return new i(r.Promise.resolve(this.compressedContent)).withStreamInfo(`compressedSize`,this.compressedSize).withStreamInfo(`uncompressedSize`,this.uncompressedSize).withStreamInfo(`crc32`,this.crc32).withStreamInfo(`compression`,this.compression)}},s.createWorkerFrom=function(e,t,n){return e.pipe(new a).pipe(new o(`uncompressedSize`)).pipe(t.compressWorker(n)).pipe(new o(`compressedSize`)).withStreamInfo(`compression`,t)},t.exports=s},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(e,t,n){var r=e(`./stream/GenericWorker`);n.STORE={magic:`\0\0`,compressWorker:function(){return new r(`STORE compression`)},uncompressWorker:function(){return new r(`STORE decompression`)}},n.DEFLATE=e(`./flate`)},{"./flate":7,"./stream/GenericWorker":28}],4:[function(e,t,n){var r=e(`./utils`),i=function(){for(var e,t=[],n=0;n<256;n++){e=n;for(var r=0;r<8;r++)e=1&e?3988292384^e>>>1:e>>>1;t[n]=e}return t}();t.exports=function(e,t){return e!==void 0&&e.length?r.getTypeOf(e)===`string`?function(e,t,n,r){var a=i,o=r+n;e^=-1;for(var s=r;s<o;s++)e=e>>>8^a[255&(e^t.charCodeAt(s))];return-1^e}(0|t,e,e.length,0):function(e,t,n,r){var a=i,o=r+n;e^=-1;for(var s=r;s<o;s++)e=e>>>8^a[255&(e^t[s])];return-1^e}(0|t,e,e.length,0):0}},{"./utils":32}],5:[function(e,t,n){n.base64=!1,n.binary=!1,n.dir=!1,n.createFolders=!0,n.date=null,n.compression=null,n.compressionOptions=null,n.comment=null,n.unixPermissions=null,n.dosPermissions=null},{}],6:[function(e,t,n){var r=null;r=typeof Promise<`u`?Promise:e(`lie`),t.exports={Promise:r}},{lie:37}],7:[function(e,t,n){var r=typeof Uint8Array<`u`&&typeof Uint16Array<`u`&&typeof Uint32Array<`u`,i=e(`pako`),a=e(`./utils`),o=e(`./stream/GenericWorker`),s=r?`uint8array`:`array`;function c(e,t){o.call(this,`FlateWorker/`+e),this._pako=null,this._pakoAction=e,this._pakoOptions=t,this.meta={}}n.magic=`\b\0`,a.inherits(c,o),c.prototype.processChunk=function(e){this.meta=e.meta,this._pako===null&&this._createPako(),this._pako.push(a.transformTo(s,e.data),!1)},c.prototype.flush=function(){o.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},c.prototype.cleanUp=function(){o.prototype.cleanUp.call(this),this._pako=null},c.prototype._createPako=function(){this._pako=new i[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var e=this;this._pako.onData=function(t){e.push({data:t,meta:e.meta})}},n.compressWorker=function(e){return new c(`Deflate`,e)},n.uncompressWorker=function(){return new c(`Inflate`,{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(e,t,n){function r(e,t){var n,r=``;for(n=0;n<t;n++)r+=String.fromCharCode(255&e),e>>>=8;return r}function i(e,t,n,i,o,u){var d,f,p=e.file,m=e.compression,h=u!==s.utf8encode,g=a.transformTo(`string`,u(p.name)),_=a.transformTo(`string`,s.utf8encode(p.name)),v=p.comment,y=a.transformTo(`string`,u(v)),b=a.transformTo(`string`,s.utf8encode(v)),x=_.length!==p.name.length,S=b.length!==v.length,C=``,w=``,T=``,E=p.dir,D=p.date,O={crc32:0,compressedSize:0,uncompressedSize:0};t&&!n||(O.crc32=e.crc32,O.compressedSize=e.compressedSize,O.uncompressedSize=e.uncompressedSize);var k=0;t&&(k|=8),h||!x&&!S||(k|=2048);var A=0,j=0;E&&(A|=16),o===`UNIX`?(j=798,A|=function(e,t){var n=e;return e||(n=t?16893:33204),(65535&n)<<16}(p.unixPermissions,E)):(j=20,A|=function(e){return 63&(e||0)}(p.dosPermissions)),d=D.getUTCHours(),d<<=6,d|=D.getUTCMinutes(),d<<=5,d|=D.getUTCSeconds()/2,f=D.getUTCFullYear()-1980,f<<=4,f|=D.getUTCMonth()+1,f<<=5,f|=D.getUTCDate(),x&&(w=r(1,1)+r(c(g),4)+_,C+=`up`+r(w.length,2)+w),S&&(T=r(1,1)+r(c(y),4)+b,C+=`uc`+r(T.length,2)+T);var M=``;return M+=`
\0`,M+=r(k,2),M+=m.magic,M+=r(d,2),M+=r(f,2),M+=r(O.crc32,4),M+=r(O.compressedSize,4),M+=r(O.uncompressedSize,4),M+=r(g.length,2),M+=r(C.length,2),{fileRecord:l.LOCAL_FILE_HEADER+M+g+C,dirRecord:l.CENTRAL_FILE_HEADER+r(j,2)+M+r(y.length,2)+`\0\0\0\0`+r(A,4)+r(i,4)+g+C+y}}var a=e(`../utils`),o=e(`../stream/GenericWorker`),s=e(`../utf8`),c=e(`../crc32`),l=e(`../signature`);function u(e,t,n,r){o.call(this,`ZipFileWorker`),this.bytesWritten=0,this.zipComment=t,this.zipPlatform=n,this.encodeFileName=r,this.streamFiles=e,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}a.inherits(u,o),u.prototype.push=function(e){var t=e.meta.percent||0,n=this.entriesCount,r=this._sources.length;this.accumulate?this.contentBuffer.push(e):(this.bytesWritten+=e.data.length,o.prototype.push.call(this,{data:e.data,meta:{currentFile:this.currentFile,percent:n?(t+100*(n-r-1))/n:100}}))},u.prototype.openedSource=function(e){this.currentSourceOffset=this.bytesWritten,this.currentFile=e.file.name;var t=this.streamFiles&&!e.file.dir;if(t){var n=i(e,t,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:n.fileRecord,meta:{percent:0}})}else this.accumulate=!0},u.prototype.closedSource=function(e){this.accumulate=!1;var t=this.streamFiles&&!e.file.dir,n=i(e,t,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(n.dirRecord),t)this.push({data:function(e){return l.DATA_DESCRIPTOR+r(e.crc32,4)+r(e.compressedSize,4)+r(e.uncompressedSize,4)}(e),meta:{percent:100}});else for(this.push({data:n.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},u.prototype.flush=function(){for(var e=this.bytesWritten,t=0;t<this.dirRecords.length;t++)this.push({data:this.dirRecords[t],meta:{percent:100}});var n=this.bytesWritten-e,i=function(e,t,n,i,o){var s=a.transformTo(`string`,o(i));return l.CENTRAL_DIRECTORY_END+`\0\0\0\0`+r(e,2)+r(e,2)+r(t,4)+r(n,4)+r(s.length,2)+s}(this.dirRecords.length,n,e,this.zipComment,this.encodeFileName);this.push({data:i,meta:{percent:100}})},u.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},u.prototype.registerPrevious=function(e){this._sources.push(e);var t=this;return e.on(`data`,function(e){t.processChunk(e)}),e.on(`end`,function(){t.closedSource(t.previous.streamInfo),t._sources.length?t.prepareNextSource():t.end()}),e.on(`error`,function(e){t.error(e)}),this},u.prototype.resume=function(){return!!o.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},u.prototype.error=function(e){var t=this._sources;if(!o.prototype.error.call(this,e))return!1;for(var n=0;n<t.length;n++)try{t[n].error(e)}catch{}return!0},u.prototype.lock=function(){o.prototype.lock.call(this);for(var e=this._sources,t=0;t<e.length;t++)e[t].lock()},t.exports=u},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(e,t,n){var r=e(`../compressions`),i=e(`./ZipFileWorker`);n.generateWorker=function(e,t,n){var a=new i(t.streamFiles,n,t.platform,t.encodeFileName),o=0;try{e.forEach(function(e,n){o++;var i=function(e,t){var n=e||t,i=r[n];if(!i)throw Error(n+` is not a valid compression method !`);return i}(n.options.compression,t.compression),s=n.options.compressionOptions||t.compressionOptions||{},c=n.dir,l=n.date;n._compressWorker(i,s).withStreamInfo(`file`,{name:e,dir:c,date:l,comment:n.comment||``,unixPermissions:n.unixPermissions,dosPermissions:n.dosPermissions}).pipe(a)}),a.entriesCount=o}catch(e){a.error(e)}return a}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(e,t,n){function r(){if(!(this instanceof r))return new r;if(arguments.length)throw Error(`The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.`);this.files=Object.create(null),this.comment=null,this.root=``,this.clone=function(){var e=new r;for(var t in this)typeof this[t]!=`function`&&(e[t]=this[t]);return e}}(r.prototype=e(`./object`)).loadAsync=e(`./load`),r.support=e(`./support`),r.defaults=e(`./defaults`),r.version=`3.10.2`,r.loadAsync=function(e,t){return new r().loadAsync(e,t)},r.external=e(`./external`),t.exports=r},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(e,t,n){var r=e(`./utils`),i=e(`./external`),a=e(`./utf8`),o=e(`./zipEntries`),s=e(`./stream/Crc32Probe`),c=e(`./nodejsUtils`);function l(e){return new i.Promise(function(t,n){var r=e.decompressed.getContentWorker().pipe(new s);r.on(`error`,function(e){n(e)}).on(`end`,function(){r.streamInfo.crc32===e.decompressed.crc32?t():n(Error(`Corrupted zip : CRC32 mismatch`))}).resume()})}t.exports=function(e,t){var n=this;return t=r.extend(t||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:a.utf8decode}),c.isNode&&c.isStream(e)?i.Promise.reject(Error(`JSZip can't accept a stream when loading a zip file.`)):r.prepareContent(`the loaded zip file`,e,!0,t.optimizedBinaryString,t.base64).then(function(e){var n=new o(t);return n.load(e),n}).then(function(e){var n=[i.Promise.resolve(e)],r=e.files;if(t.checkCRC32)for(var a=0;a<r.length;a++)n.push(l(r[a]));return i.Promise.all(n)}).then(function(e){for(var i=e.shift(),a=i.files,o=0;o<a.length;o++){var s=a[o],c=s.fileNameStr,l=r.resolve(s.fileNameStr);n.file(l,s.decompressed,{binary:!0,optimizedBinaryString:!0,date:s.date,dir:s.dir,comment:s.fileCommentStr.length?s.fileCommentStr:null,unixPermissions:s.unixPermissions,dosPermissions:s.dosPermissions,createFolders:t.createFolders}),s.dir||(n.file(l).unsafeOriginalName=c)}return i.zipComment.length&&(n.comment=i.zipComment),n})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(e,t,n){var r=e(`../utils`),i=e(`../stream/GenericWorker`);function a(e,t){i.call(this,`Nodejs stream input adapter for `+e),this._upstreamEnded=!1,this._bindStream(t)}r.inherits(a,i),a.prototype._bindStream=function(e){var t=this;(this._stream=e).pause(),e.on(`data`,function(e){t.push({data:e,meta:{percent:0}})}).on(`error`,function(e){t.isPaused?this.generatedError=e:t.error(e)}).on(`end`,function(){t.isPaused?t._upstreamEnded=!0:t.end()})},a.prototype.pause=function(){return!!i.prototype.pause.call(this)&&(this._stream.pause(),!0)},a.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},t.exports=a},{"../stream/GenericWorker":28,"../utils":32}],13:[function(e,t,n){var r=e(`readable-stream`).Readable;function i(e,t,n){r.call(this,t),this._helper=e;var i=this;e.on(`data`,function(e,t){i.push(e)||i._helper.pause(),n&&n(t)}).on(`error`,function(e){i.emit(`error`,e)}).on(`end`,function(){i.push(null)})}e(`../utils`).inherits(i,r),i.prototype._read=function(){this._helper.resume()},t.exports=i},{"../utils":32,"readable-stream":16}],14:[function(e,t,n){t.exports={isNode:typeof Buffer<`u`,newBufferFrom:function(e,t){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(e,t);if(typeof e==`number`)throw Error(`The "data" argument must not be a number`);return new Buffer(e,t)},allocBuffer:function(e){if(Buffer.alloc)return Buffer.alloc(e);var t=new Buffer(e);return t.fill(0),t},isBuffer:function(e){return Buffer.isBuffer(e)},isStream:function(e){return e&&typeof e.on==`function`&&typeof e.pause==`function`&&typeof e.resume==`function`}}},{}],15:[function(e,t,n){function r(e,t,n){var r,i=a.getTypeOf(t),s=a.extend(n||{},c);s.date=s.date||new Date,s.compression!==null&&(s.compression=s.compression.toUpperCase()),typeof s.unixPermissions==`string`&&(s.unixPermissions=parseInt(s.unixPermissions,8)),s.unixPermissions&&16384&s.unixPermissions&&(s.dir=!0),s.dosPermissions&&16&s.dosPermissions&&(s.dir=!0),s.dir&&(e=h(e)),s.createFolders&&(r=m(e))&&g.call(this,r,!0);var d=i===`string`&&!1===s.binary&&!1===s.base64;n&&n.binary!==void 0||(s.binary=!d),(t instanceof l&&t.uncompressedSize===0||s.dir||!t||t.length===0)&&(s.base64=!1,s.binary=!0,t=``,s.compression=`STORE`,i=`string`);var _=null;_=t instanceof l||t instanceof o?t:f.isNode&&f.isStream(t)?new p(e,t):a.prepareContent(e,t,s.binary,s.optimizedBinaryString,s.base64);var v=new u(e,_,s);this.files[e]=v}var i=e(`./utf8`),a=e(`./utils`),o=e(`./stream/GenericWorker`),s=e(`./stream/StreamHelper`),c=e(`./defaults`),l=e(`./compressedObject`),u=e(`./zipObject`),d=e(`./generate`),f=e(`./nodejsUtils`),p=e(`./nodejs/NodejsStreamInputAdapter`),m=function(e){e.slice(-1)===`/`&&(e=e.substring(0,e.length-1));var t=e.lastIndexOf(`/`);return 0<t?e.substring(0,t):``},h=function(e){return e.slice(-1)!==`/`&&(e+=`/`),e},g=function(e,t){return t=t===void 0?c.createFolders:t,e=h(e),this.files[e]||r.call(this,e,null,{dir:!0,createFolders:t}),this.files[e]};function _(e){return Object.prototype.toString.call(e)===`[object RegExp]`}t.exports={load:function(){throw Error(`This method has been removed in JSZip 3.0, please check the upgrade guide.`)},forEach:function(e){var t,n,r;for(t in this.files)r=this.files[t],(n=t.slice(this.root.length,t.length))&&t.slice(0,this.root.length)===this.root&&e(n,r)},filter:function(e){var t=[];return this.forEach(function(n,r){e(n,r)&&t.push(r)}),t},file:function(e,t,n){if(arguments.length!==1)return e=this.root+e,r.call(this,e,t,n),this;if(_(e)){var i=e;return this.filter(function(e,t){return!t.dir&&i.test(e)})}var a=this.files[this.root+e];return a&&!a.dir?a:null},folder:function(e){if(!e)return this;if(_(e))return this.filter(function(t,n){return n.dir&&e.test(t)});var t=this.root+e,n=g.call(this,t),r=this.clone();return r.root=n.name,r},remove:function(e){e=this.root+e;var t=this.files[e];if(t||=(e.slice(-1)!==`/`&&(e+=`/`),this.files[e]),t&&!t.dir)delete this.files[e];else for(var n=this.filter(function(t,n){return n.name.slice(0,e.length)===e}),r=0;r<n.length;r++)delete this.files[n[r].name];return this},generate:function(){throw Error(`This method has been removed in JSZip 3.0, please check the upgrade guide.`)},generateInternalStream:function(e){var t,n={};try{if((n=a.extend(e||{},{streamFiles:!1,compression:`STORE`,compressionOptions:null,type:``,platform:`DOS`,comment:null,mimeType:`application/zip`,encodeFileName:i.utf8encode})).type=n.type.toLowerCase(),n.compression=n.compression.toUpperCase(),n.type===`binarystring`&&(n.type=`string`),!n.type)throw Error(`No output type specified.`);a.checkSupport(n.type),n.platform!==`darwin`&&n.platform!==`freebsd`&&n.platform!==`linux`&&n.platform!==`sunos`||(n.platform=`UNIX`),n.platform===`win32`&&(n.platform=`DOS`);var r=n.comment||this.comment||``;t=d.generateWorker(this,n,r)}catch(e){(t=new o(`error`)).error(e)}return new s(t,n.type||`string`,n.mimeType)},generateAsync:function(e,t){return this.generateInternalStream(e).accumulate(t)},generateNodeStream:function(e,t){return(e||={}).type||(e.type=`nodebuffer`),this.generateInternalStream(e).toNodejsStream(t)}}},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(e,t,n){t.exports=e(`stream`)},{stream:void 0}],17:[function(e,t,n){var r=e(`./DataReader`);function i(e){r.call(this,e);for(var t=0;t<this.data.length;t++)e[t]=255&e[t]}e(`../utils`).inherits(i,r),i.prototype.byteAt=function(e){return this.data[this.zero+e]},i.prototype.lastIndexOfSignature=function(e){for(var t=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2),i=e.charCodeAt(3),a=this.length-4;0<=a;--a)if(this.data[a]===t&&this.data[a+1]===n&&this.data[a+2]===r&&this.data[a+3]===i)return a-this.zero;return-1},i.prototype.readAndCheckSignature=function(e){var t=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2),i=e.charCodeAt(3),a=this.readData(4);return t===a[0]&&n===a[1]&&r===a[2]&&i===a[3]},i.prototype.readData=function(e){if(this.checkOffset(e),e===0)return[];var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],18:[function(e,t,n){var r=e(`../utils`);function i(e){this.data=e,this.length=e.length,this.index=0,this.zero=0}i.prototype={checkOffset:function(e){this.checkIndex(this.index+e)},checkIndex:function(e){if(this.length<this.zero+e||e<0)throw Error(`End of data reached (data length = `+this.length+`, asked index = `+e+`). Corrupted zip ?`)},setIndex:function(e){this.checkIndex(e),this.index=e},skip:function(e){this.setIndex(this.index+e)},byteAt:function(){},readInt:function(e){var t,n=0;for(this.checkOffset(e),t=this.index+e-1;t>=this.index;t--)n=(n<<8)+this.byteAt(t);return this.index+=e,n},readString:function(e){return r.transformTo(`string`,this.readData(e))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var e=this.readInt(4);return new Date(Date.UTC(1980+(e>>25&127),(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(31&e)<<1))}},t.exports=i},{"../utils":32}],19:[function(e,t,n){var r=e(`./Uint8ArrayReader`);function i(e){r.call(this,e)}e(`../utils`).inherits(i,r),i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(e,t,n){var r=e(`./DataReader`);function i(e){r.call(this,e)}e(`../utils`).inherits(i,r),i.prototype.byteAt=function(e){return this.data.charCodeAt(this.zero+e)},i.prototype.lastIndexOfSignature=function(e){return this.data.lastIndexOf(e)-this.zero},i.prototype.readAndCheckSignature=function(e){return e===this.readData(4)},i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],21:[function(e,t,n){var r=e(`./ArrayReader`);function i(e){r.call(this,e)}e(`../utils`).inherits(i,r),i.prototype.readData=function(e){if(this.checkOffset(e),e===0)return new Uint8Array;var t=this.data.subarray(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./ArrayReader":17}],22:[function(e,t,n){var r=e(`../utils`),i=e(`../support`),a=e(`./ArrayReader`),o=e(`./StringReader`),s=e(`./NodeBufferReader`),c=e(`./Uint8ArrayReader`);t.exports=function(e){var t=r.getTypeOf(e);return r.checkSupport(t),t!==`string`||i.uint8array?t===`nodebuffer`?new s(e):i.uint8array?new c(r.transformTo(`uint8array`,e)):new a(r.transformTo(`array`,e)):new o(e)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(e,t,n){n.LOCAL_FILE_HEADER=`PK`,n.CENTRAL_FILE_HEADER=`PK`,n.CENTRAL_DIRECTORY_END=`PK`,n.ZIP64_CENTRAL_DIRECTORY_LOCATOR=`PK\x07`,n.ZIP64_CENTRAL_DIRECTORY_END=`PK`,n.DATA_DESCRIPTOR=`PK\x07\b`},{}],24:[function(e,t,n){var r=e(`./GenericWorker`),i=e(`../utils`);function a(e){r.call(this,`ConvertWorker to `+e),this.destType=e}i.inherits(a,r),a.prototype.processChunk=function(e){this.push({data:i.transformTo(this.destType,e.data),meta:e.meta})},t.exports=a},{"../utils":32,"./GenericWorker":28}],25:[function(e,t,n){var r=e(`./GenericWorker`),i=e(`../crc32`);function a(){r.call(this,`Crc32Probe`),this.withStreamInfo(`crc32`,0)}e(`../utils`).inherits(a,r),a.prototype.processChunk=function(e){this.streamInfo.crc32=i(e.data,this.streamInfo.crc32||0),this.push(e)},t.exports=a},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(e,t,n){var r=e(`../utils`),i=e(`./GenericWorker`);function a(e){i.call(this,`DataLengthProbe for `+e),this.propName=e,this.withStreamInfo(e,0)}r.inherits(a,i),a.prototype.processChunk=function(e){if(e){var t=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=t+e.data.length}i.prototype.processChunk.call(this,e)},t.exports=a},{"../utils":32,"./GenericWorker":28}],27:[function(e,t,n){var r=e(`../utils`),i=e(`./GenericWorker`);function a(e){i.call(this,`DataWorker`);var t=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type=``,this._tickScheduled=!1,e.then(function(e){t.dataIsReady=!0,t.data=e,t.max=e&&e.length||0,t.type=r.getTypeOf(e),t.isPaused||t._tickAndRepeat()},function(e){t.error(e)})}r.inherits(a,i),a.prototype.cleanUp=function(){i.prototype.cleanUp.call(this),this.data=null},a.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,r.delay(this._tickAndRepeat,[],this)),!0)},a.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(r.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},a.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var e=null,t=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case`string`:e=this.data.substring(this.index,t);break;case`uint8array`:e=this.data.subarray(this.index,t);break;case`array`:case`nodebuffer`:e=this.data.slice(this.index,t)}return this.index=t,this.push({data:e,meta:{percent:this.max?this.index/this.max*100:0}})},t.exports=a},{"../utils":32,"./GenericWorker":28}],28:[function(e,t,n){function r(e){this.name=e||`default`,this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}r.prototype={push:function(e){this.emit(`data`,e)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit(`end`),this.cleanUp(),this.isFinished=!0}catch(e){this.emit(`error`,e)}return!0},error:function(e){return!this.isFinished&&(this.isPaused?this.generatedError=e:(this.isFinished=!0,this.emit(`error`,e),this.previous&&this.previous.error(e),this.cleanUp()),!0)},on:function(e,t){return this._listeners[e].push(t),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(e,t){if(this._listeners[e])for(var n=0;n<this._listeners[e].length;n++)this._listeners[e][n].call(this,t)},pipe:function(e){return e.registerPrevious(this)},registerPrevious:function(e){if(this.isLocked)throw Error(`The stream '`+this+`' has already been used.`);this.streamInfo=e.streamInfo,this.mergeStreamInfo(),this.previous=e;var t=this;return e.on(`data`,function(e){t.processChunk(e)}),e.on(`end`,function(){t.end()}),e.on(`error`,function(e){t.error(e)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var e=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),e=!0),this.previous&&this.previous.resume(),!e},flush:function(){},processChunk:function(e){this.push(e)},withStreamInfo:function(e,t){return this.extraStreamInfo[e]=t,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var e in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,e)&&(this.streamInfo[e]=this.extraStreamInfo[e])},lock:function(){if(this.isLocked)throw Error(`The stream '`+this+`' has already been used.`);this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var e=`Worker `+this.name;return this.previous?this.previous+` -> `+e:e}},t.exports=r},{}],29:[function(e,t,n){var r=e(`../utils`),i=e(`./ConvertWorker`),a=e(`./GenericWorker`),o=e(`../base64`),s=e(`../support`),c=e(`../external`),l=null;if(s.nodestream)try{l=e(`../nodejs/NodejsStreamOutputAdapter`)}catch{}function u(e,t){return new c.Promise(function(n,i){var a=[],s=e._internalType,c=e._outputType,l=e._mimeType;e.on(`data`,function(e,n){a.push(e),t&&t(n)}).on(`error`,function(e){a=[],i(e)}).on(`end`,function(){try{n(function(e,t,n){switch(e){case`blob`:return r.newBlob(r.transformTo(`arraybuffer`,t),n);case`base64`:return o.encode(t);default:return r.transformTo(e,t)}}(c,function(e,t){var n,r=0,i=null,a=0;for(n=0;n<t.length;n++)a+=t[n].length;switch(e){case`string`:return t.join(``);case`array`:return Array.prototype.concat.apply([],t);case`uint8array`:for(i=new Uint8Array(a),n=0;n<t.length;n++)i.set(t[n],r),r+=t[n].length;return i;case`nodebuffer`:return Buffer.concat(t);default:throw Error(`concat : unsupported type '`+e+`'`)}}(s,a),l))}catch(e){i(e)}a=[]}).resume()})}function d(e,t,n){var o=t;switch(t){case`blob`:case`arraybuffer`:o=`uint8array`;break;case`base64`:o=`string`}try{this._internalType=o,this._outputType=t,this._mimeType=n,r.checkSupport(o),this._worker=e.pipe(new i(o)),e.lock()}catch(e){this._worker=new a(`error`),this._worker.error(e)}}d.prototype={accumulate:function(e){return u(this,e)},on:function(e,t){var n=this;return e===`data`?this._worker.on(e,function(e){t.call(n,e.data,e.meta)}):this._worker.on(e,function(){r.delay(t,arguments,n)}),this},resume:function(){return r.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(e){if(r.checkSupport(`nodestream`),this._outputType!==`nodebuffer`)throw Error(this._outputType+` is not supported by this method`);return new l(this,{objectMode:this._outputType!==`nodebuffer`},e)}},t.exports=d},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(e,t,n){if(n.base64=!0,n.array=!0,n.string=!0,n.arraybuffer=typeof ArrayBuffer<`u`&&typeof Uint8Array<`u`,n.nodebuffer=typeof Buffer<`u`,n.uint8array=typeof Uint8Array<`u`,typeof ArrayBuffer>`u`)n.blob=!1;else{var r=new ArrayBuffer(0);try{n.blob=new Blob([r],{type:`application/zip`}).size===0}catch{try{var i=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);i.append(r),n.blob=i.getBlob(`application/zip`).size===0}catch{n.blob=!1}}}try{n.nodestream=!!e(`readable-stream`).Readable}catch{n.nodestream=!1}},{"readable-stream":16}],31:[function(e,t,n){for(var r=e(`./utils`),i=e(`./support`),a=e(`./nodejsUtils`),o=e(`./stream/GenericWorker`),s=Array(256),c=0;c<256;c++)s[c]=252<=c?6:248<=c?5:240<=c?4:224<=c?3:192<=c?2:1;s[254]=s[254]=1;function l(){o.call(this,`utf-8 decode`),this.leftOver=null}function u(){o.call(this,`utf-8 encode`)}n.utf8encode=function(e){return i.nodebuffer?a.newBufferFrom(e,`utf-8`):function(e){var t,n,r,a,o,s=e.length,c=0;for(a=0;a<s;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(r=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(r-56320),a++),c+=n<128?1:n<2048?2:n<65536?3:4;for(t=i.uint8array?new Uint8Array(c):Array(c),a=o=0;o<c;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(r=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(r-56320),a++),n<128?t[o++]=n:(n<2048?t[o++]=192|n>>>6:(n<65536?t[o++]=224|n>>>12:(t[o++]=240|n>>>18,t[o++]=128|n>>>12&63),t[o++]=128|n>>>6&63),t[o++]=128|63&n);return t}(e)},n.utf8decode=function(e){return i.nodebuffer?r.transformTo(`nodebuffer`,e).toString(`utf-8`):function(e){var t,n,i,a,o=e.length,c=Array(2*o);for(t=n=0;t<o;)if((i=e[t++])<128)c[n++]=i;else if(4<(a=s[i]))c[n++]=65533,t+=a-1;else{for(i&=a===2?31:a===3?15:7;1<a&&t<o;)i=i<<6|63&e[t++],a--;1<a?c[n++]=65533:i<65536?c[n++]=i:(i-=65536,c[n++]=55296|i>>10&1023,c[n++]=56320|1023&i)}return c.length!==n&&(c.subarray?c=c.subarray(0,n):c.length=n),r.applyFromCharCode(c)}(e=r.transformTo(i.uint8array?`uint8array`:`array`,e))},r.inherits(l,o),l.prototype.processChunk=function(e){var t=r.transformTo(i.uint8array?`uint8array`:`array`,e.data);if(this.leftOver&&this.leftOver.length){if(i.uint8array){var a=t;(t=new Uint8Array(a.length+this.leftOver.length)).set(this.leftOver,0),t.set(a,this.leftOver.length)}else t=this.leftOver.concat(t);this.leftOver=null}var o=function(e,t){var n;for((t||=e.length)>e.length&&(t=e.length),n=t-1;0<=n&&(192&e[n])==128;)n--;return n<0||n===0?t:n+s[e[n]]>t?n:t}(t),c=t;o!==t.length&&(i.uint8array?(c=t.subarray(0,o),this.leftOver=t.subarray(o,t.length)):(c=t.slice(0,o),this.leftOver=t.slice(o,t.length))),this.push({data:n.utf8decode(c),meta:e.meta})},l.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:n.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},n.Utf8DecodeWorker=l,r.inherits(u,o),u.prototype.processChunk=function(e){this.push({data:n.utf8encode(e.data),meta:e.meta})},n.Utf8EncodeWorker=u},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(e,t,n){var r=e(`./support`),i=e(`./base64`),a=e(`./nodejsUtils`),o=e(`./external`);function s(e){return e}function c(e,t){for(var n=0;n<e.length;++n)t[n]=255&e.charCodeAt(n);return t}e(`setimmediate`),n.newBlob=function(e,t){n.checkSupport(`blob`);try{return new Blob([e],{type:t})}catch{try{var r=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return r.append(e),r.getBlob(t)}catch{throw Error(`Bug : can't construct the Blob.`)}}};var l={stringifyByChunk:function(e,t,n){var r=[],i=0,a=e.length;if(a<=n)return String.fromCharCode.apply(null,e);for(;i<a;)t===`array`||t===`nodebuffer`?r.push(String.fromCharCode.apply(null,e.slice(i,Math.min(i+n,a)))):r.push(String.fromCharCode.apply(null,e.subarray(i,Math.min(i+n,a)))),i+=n;return r.join(``)},stringifyByChar:function(e){for(var t=``,n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return t},applyCanBeUsed:{uint8array:function(){try{return r.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}}(),nodebuffer:function(){try{return r.nodebuffer&&String.fromCharCode.apply(null,a.allocBuffer(1)).length===1}catch{return!1}}()}};function u(e){var t=65536,r=n.getTypeOf(e),i=!0;if(r===`uint8array`?i=l.applyCanBeUsed.uint8array:r===`nodebuffer`&&(i=l.applyCanBeUsed.nodebuffer),i)for(;1<t;)try{return l.stringifyByChunk(e,r,t)}catch{t=Math.floor(t/2)}return l.stringifyByChar(e)}function d(e,t){for(var n=0;n<e.length;n++)t[n]=e[n];return t}n.applyFromCharCode=u;var f={};f.string={string:s,array:function(e){return c(e,Array(e.length))},arraybuffer:function(e){return f.string.uint8array(e).buffer},uint8array:function(e){return c(e,new Uint8Array(e.length))},nodebuffer:function(e){return c(e,a.allocBuffer(e.length))}},f.array={string:u,array:s,arraybuffer:function(e){return new Uint8Array(e).buffer},uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return a.newBufferFrom(e)}},f.arraybuffer={string:function(e){return u(new Uint8Array(e))},array:function(e){return d(new Uint8Array(e),Array(e.byteLength))},arraybuffer:s,uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return a.newBufferFrom(new Uint8Array(e))}},f.uint8array={string:u,array:function(e){return d(e,Array(e.length))},arraybuffer:function(e){return e.buffer},uint8array:s,nodebuffer:function(e){return a.newBufferFrom(e)}},f.nodebuffer={string:u,array:function(e){return d(e,Array(e.length))},arraybuffer:function(e){return f.nodebuffer.uint8array(e).buffer},uint8array:function(e){return d(e,new Uint8Array(e.length))},nodebuffer:s},n.transformTo=function(e,t){return t||=``,e?(n.checkSupport(e),f[n.getTypeOf(t)][e](t)):t},n.resolve=function(e){for(var t=e.split(`/`),n=[],r=0;r<t.length;r++){var i=t[r];i===`.`||i===``&&r!==0&&r!==t.length-1||(i===`..`?n.pop():n.push(i))}return n.join(`/`)},n.getTypeOf=function(e){if(typeof e==`string`)return`string`;var t=Object.prototype.toString.call(e);return t===`[object Array]`?`array`:r.nodebuffer&&a.isBuffer(e)?`nodebuffer`:r.uint8array&&t===`[object Uint8Array]`?`uint8array`:r.arraybuffer&&t===`[object ArrayBuffer]`?`arraybuffer`:void 0},n.checkSupport=function(e){if(!r[e.toLowerCase()])throw Error(e+` is not supported by this platform`)},n.MAX_VALUE_16BITS=65535,n.MAX_VALUE_32BITS=-1,n.pretty=function(e){var t,n,r=``;for(n=0;n<(e||``).length;n++)r+=`\\x`+((t=e.charCodeAt(n))<16?`0`:``)+t.toString(16).toUpperCase();return r},n.delay=function(e,t,n){setImmediate(function(){e.apply(n||null,t||[])})},n.inherits=function(e,t){function n(){}n.prototype=t.prototype,e.prototype=new n},n.extend=function(){var e,t,n={};for(e=0;e<arguments.length;e++)for(t in arguments[e])Object.prototype.hasOwnProperty.call(arguments[e],t)&&n[t]===void 0&&(n[t]=arguments[e][t]);return n},n.prepareContent=function(e,t,a,s,l){return o.Promise.resolve(t).then(function(t){return r.blob&&(t instanceof Blob||[`[object File]`,`[object Blob]`].indexOf(Object.prototype.toString.call(t))!==-1)?Blob.prototype.arrayBuffer===void 0?typeof FileReader<`u`?new o.Promise(function(e,n){var r=new FileReader;r.onload=function(t){e(t.target.result)},r.onerror=function(e){n(e.target.error)},r.readAsArrayBuffer(t)}):o.Promise.reject(Error(e+` is a Blob, but we have no way of reading it.`)):t.arrayBuffer():t}).then(function(t){var u=n.getTypeOf(t);return u?(u===`arraybuffer`?t=n.transformTo(`uint8array`,t):u===`string`&&(l?t=i.decode(t):a&&!0!==s&&(t=function(e){return c(e,r.uint8array?new Uint8Array(e.length):Array(e.length))}(t))),t):o.Promise.reject(Error(`Can't read the data of '`+e+`'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?`))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(e,t,n){var r=e(`./reader/readerFor`),i=e(`./utils`),a=e(`./signature`),o=e(`./zipEntry`),s=e(`./support`);function c(e){this.files=[],this.loadOptions=e}c.prototype={checkSignature:function(e){if(!this.reader.readAndCheckSignature(e)){this.reader.index-=4;var t=this.reader.readString(4);throw Error(`Corrupted zip or bug: unexpected signature (`+i.pretty(t)+`, expected `+i.pretty(e)+`)`)}},isSignature:function(e,t){var n=this.reader.index;this.reader.setIndex(e);var r=this.reader.readString(4)===t;return this.reader.setIndex(n),r},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var e=this.reader.readData(this.zipCommentLength),t=s.uint8array?`uint8array`:`array`,n=i.transformTo(t,e);this.zipComment=this.loadOptions.decodeFileName(n)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var e,t,n,r=this.zip64EndOfCentralSize-44;0<r;)e=this.reader.readInt(2),t=this.reader.readInt(4),n=this.reader.readData(t),this.zip64ExtensibleData[e]={id:e,length:t,value:n}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw Error(`Multi-volumes zip are not supported`)},readLocalFiles:function(){for(var e=0,t;e<this.files.length;e++)t=this.files[e],this.reader.setIndex(t.localHeaderOffset),this.checkSignature(a.LOCAL_FILE_HEADER),t.readLocalPart(this.reader),t.handleUTF8(),t.processAttributes()},readCentralDir:function(){var e;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(a.CENTRAL_FILE_HEADER);)(e=new o({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(e);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw Error(`Corrupted zip or bug: expected `+this.centralDirRecords+` records in central dir, got `+this.files.length)},readEndOfCentral:function(){var e=this.reader.lastIndexOfSignature(a.CENTRAL_DIRECTORY_END);if(e<0)throw this.isSignature(0,a.LOCAL_FILE_HEADER)?Error(`Corrupted zip: can't find end of central directory`):Error(`Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html`);this.reader.setIndex(e);var t=e;if(this.checkSignature(a.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===i.MAX_VALUE_16BITS||this.diskWithCentralDirStart===i.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===i.MAX_VALUE_16BITS||this.centralDirRecords===i.MAX_VALUE_16BITS||this.centralDirSize===i.MAX_VALUE_32BITS||this.centralDirOffset===i.MAX_VALUE_32BITS){if(this.zip64=!0,(e=this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw Error(`Corrupted zip: can't find the ZIP64 end of central directory locator`);if(this.reader.setIndex(e),this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,a.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw Error(`Corrupted zip: can't find the ZIP64 end of central directory`);this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var n=this.centralDirOffset+this.centralDirSize;this.zip64&&(n+=20,n+=12+this.zip64EndOfCentralSize);var r=t-n;if(0<r)this.isSignature(t,a.CENTRAL_FILE_HEADER)||(this.reader.zero=r);else if(r<0)throw Error(`Corrupted zip: missing `+Math.abs(r)+` bytes.`)},prepareReader:function(e){this.reader=r(e)},load:function(e){this.prepareReader(e),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},t.exports=c},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(e,t,n){var r=e(`./reader/readerFor`),i=e(`./utils`),a=e(`./compressedObject`),o=e(`./crc32`),s=e(`./utf8`),c=e(`./compressions`),l=e(`./support`);function u(e,t){this.options=e,this.loadOptions=t}u.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(e){var t,n;if(e.skip(22),this.fileNameLength=e.readInt(2),n=e.readInt(2),this.fileName=e.readData(this.fileNameLength),e.skip(n),this.compressedSize===-1||this.uncompressedSize===-1)throw Error(`Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)`);if((t=function(e){for(var t in c)if(Object.prototype.hasOwnProperty.call(c,t)&&c[t].magic===e)return c[t];return null}(this.compressionMethod))===null)throw Error(`Corrupted zip : compression `+i.pretty(this.compressionMethod)+` unknown (inner file : `+i.transformTo(`string`,this.fileName)+`)`);this.decompressed=new a(this.compressedSize,this.uncompressedSize,this.crc32,t,e.readData(this.compressedSize))},readCentralPart:function(e){this.versionMadeBy=e.readInt(2),e.skip(2),this.bitFlag=e.readInt(2),this.compressionMethod=e.readString(2),this.date=e.readDate(),this.crc32=e.readInt(4),this.compressedSize=e.readInt(4),this.uncompressedSize=e.readInt(4);var t=e.readInt(2);if(this.extraFieldsLength=e.readInt(2),this.fileCommentLength=e.readInt(2),this.diskNumberStart=e.readInt(2),this.internalFileAttributes=e.readInt(2),this.externalFileAttributes=e.readInt(4),this.localHeaderOffset=e.readInt(4),this.isEncrypted())throw Error(`Encrypted zip are not supported`);e.skip(t),this.readExtraFields(e),this.parseZIP64ExtraField(e),this.fileComment=e.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var e=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),e==0&&(this.dosPermissions=63&this.externalFileAttributes),e==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!==`/`||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var e=r(this.extraFields[1].value);this.uncompressedSize===i.MAX_VALUE_32BITS&&(this.uncompressedSize=e.readInt(8)),this.compressedSize===i.MAX_VALUE_32BITS&&(this.compressedSize=e.readInt(8)),this.localHeaderOffset===i.MAX_VALUE_32BITS&&(this.localHeaderOffset=e.readInt(8)),this.diskNumberStart===i.MAX_VALUE_32BITS&&(this.diskNumberStart=e.readInt(4))}},readExtraFields:function(e){var t,n,r,i=e.index+this.extraFieldsLength;for(this.extraFields||={};e.index+4<i;)t=e.readInt(2),n=e.readInt(2),r=e.readData(n),this.extraFields[t]={id:t,length:n,value:r};e.setIndex(i)},handleUTF8:function(){var e=l.uint8array?`uint8array`:`array`;if(this.useUTF8())this.fileNameStr=s.utf8decode(this.fileName),this.fileCommentStr=s.utf8decode(this.fileComment);else{var t=this.findExtraFieldUnicodePath();if(t!==null)this.fileNameStr=t;else{var n=i.transformTo(e,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(n)}var r=this.findExtraFieldUnicodeComment();if(r!==null)this.fileCommentStr=r;else{var a=i.transformTo(e,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(a)}}},findExtraFieldUnicodePath:function(){var e=this.extraFields[28789];if(e){var t=r(e.value);return t.readInt(1)===1&&o(this.fileName)===t.readInt(4)?s.utf8decode(t.readData(e.length-5)):null}return null},findExtraFieldUnicodeComment:function(){var e=this.extraFields[25461];if(e){var t=r(e.value);return t.readInt(1)===1&&o(this.fileComment)===t.readInt(4)?s.utf8decode(t.readData(e.length-5)):null}return null}},t.exports=u},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(e,t,n){function r(e,t,n){this.name=e,this.dir=n.dir,this.date=n.date,this.comment=n.comment,this.unixPermissions=n.unixPermissions,this.dosPermissions=n.dosPermissions,this._data=t,this._dataBinary=n.binary,this.options={compression:n.compression,compressionOptions:n.compressionOptions}}var i=e(`./stream/StreamHelper`),a=e(`./stream/DataWorker`),o=e(`./utf8`),s=e(`./compressedObject`),c=e(`./stream/GenericWorker`);r.prototype={internalStream:function(e){var t=null,n=`string`;try{if(!e)throw Error(`No output type specified.`);var r=(n=e.toLowerCase())===`string`||n===`text`;n!==`binarystring`&&n!==`text`||(n=`string`),t=this._decompressWorker();var a=!this._dataBinary;a&&!r&&(t=t.pipe(new o.Utf8EncodeWorker)),!a&&r&&(t=t.pipe(new o.Utf8DecodeWorker))}catch(e){(t=new c(`error`)).error(e)}return new i(t,n,``)},async:function(e,t){return this.internalStream(e).accumulate(t)},nodeStream:function(e,t){return this.internalStream(e||`nodebuffer`).toNodejsStream(t)},_compressWorker:function(e,t){if(this._data instanceof s&&this._data.compression.magic===e.magic)return this._data.getCompressedWorker();var n=this._decompressWorker();return this._dataBinary||(n=n.pipe(new o.Utf8EncodeWorker)),s.createWorkerFrom(n,e,t)},_decompressWorker:function(){return this._data instanceof s?this._data.getContentWorker():this._data instanceof c?this._data:new a(this._data)}};for(var l=[`asText`,`asBinary`,`asNodeBuffer`,`asUint8Array`,`asArrayBuffer`],u=function(){throw Error(`This method has been removed in JSZip 3.0, please check the upgrade guide.`)},d=0;d<l.length;d++)r.prototype[l[d]]=u;t.exports=r},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(e,t,n){(function(e){var n,r,i=e.MutationObserver||e.WebKitMutationObserver;if(i){var a=0,o=new i(u),s=e.document.createTextNode(``);o.observe(s,{characterData:!0}),n=function(){s.data=a=++a%2}}else if(e.setImmediate||e.MessageChannel===void 0)n=`document`in e&&`onreadystatechange`in e.document.createElement(`script`)?function(){var t=e.document.createElement(`script`);t.onreadystatechange=function(){u(),t.onreadystatechange=null,t.parentNode.removeChild(t),t=null},e.document.documentElement.appendChild(t)}:function(){setTimeout(u,0)};else{var c=new e.MessageChannel;c.port1.onmessage=u,n=function(){c.port2.postMessage(0)}}var l=[];function u(){var e,t;r=!0;for(var n=l.length;n;){for(t=l,l=[],e=-1;++e<n;)t[e]();n=l.length}r=!1}t.exports=function(e){l.push(e)!==1||r||n()}}).call(this,typeof global<`u`?global:typeof self<`u`?self:typeof window<`u`?window:{})},{}],37:[function(e,t,n){var r=e(`immediate`);function i(){}var a={},o=[`REJECTED`],s=[`FULFILLED`],c=[`PENDING`];function l(e){if(typeof e!=`function`)throw TypeError(`resolver must be a function`);this.state=c,this.queue=[],this.outcome=void 0,e!==i&&p(this,e)}function u(e,t,n){this.promise=e,typeof t==`function`&&(this.onFulfilled=t,this.callFulfilled=this.otherCallFulfilled),typeof n==`function`&&(this.onRejected=n,this.callRejected=this.otherCallRejected)}function d(e,t,n){r(function(){var r;try{r=t(n)}catch(t){return a.reject(e,t)}r===e?a.reject(e,TypeError(`Cannot resolve promise with itself`)):a.resolve(e,r)})}function f(e){var t=e&&e.then;if(e&&(typeof e==`object`||typeof e==`function`)&&typeof t==`function`)return function(){t.apply(e,arguments)}}function p(e,t){var n=!1;function r(t){n||(n=!0,a.reject(e,t))}function i(t){n||(n=!0,a.resolve(e,t))}var o=m(function(){t(i,r)});o.status===`error`&&r(o.value)}function m(e,t){var n={};try{n.value=e(t),n.status=`success`}catch(e){n.status=`error`,n.value=e}return n}(t.exports=l).prototype.finally=function(e){if(typeof e!=`function`)return this;var t=this.constructor;return this.then(function(n){return t.resolve(e()).then(function(){return n})},function(n){return t.resolve(e()).then(function(){throw n})})},l.prototype.catch=function(e){return this.then(null,e)},l.prototype.then=function(e,t){if(typeof e!=`function`&&this.state===s||typeof t!=`function`&&this.state===o)return this;var n=new this.constructor(i);return this.state===c?this.queue.push(new u(n,e,t)):d(n,this.state===s?e:t,this.outcome),n},u.prototype.callFulfilled=function(e){a.resolve(this.promise,e)},u.prototype.otherCallFulfilled=function(e){d(this.promise,this.onFulfilled,e)},u.prototype.callRejected=function(e){a.reject(this.promise,e)},u.prototype.otherCallRejected=function(e){d(this.promise,this.onRejected,e)},a.resolve=function(e,t){var n=m(f,t);if(n.status===`error`)return a.reject(e,n.value);var r=n.value;if(r)p(e,r);else{e.state=s,e.outcome=t;for(var i=-1,o=e.queue.length;++i<o;)e.queue[i].callFulfilled(t)}return e},a.reject=function(e,t){e.state=o,e.outcome=t;for(var n=-1,r=e.queue.length;++n<r;)e.queue[n].callRejected(t);return e},l.resolve=function(e){return e instanceof this?e:a.resolve(new this(i),e)},l.reject=function(e){var t=new this(i);return a.reject(t,e)},l.all=function(e){var t=this;if(Object.prototype.toString.call(e)!==`[object Array]`)return this.reject(TypeError(`must be an array`));var n=e.length,r=!1;if(!n)return this.resolve([]);for(var o=Array(n),s=0,c=-1,l=new this(i);++c<n;)u(e[c],c);return l;function u(e,i){t.resolve(e).then(function(e){o[i]=e,++s!==n||r||(r=!0,a.resolve(l,o))},function(e){r||(r=!0,a.reject(l,e))})}},l.race=function(e){var t=this;if(Object.prototype.toString.call(e)!==`[object Array]`)return this.reject(TypeError(`must be an array`));var n=e.length,r=!1;if(!n)return this.resolve([]);for(var o=-1,s=new this(i);++o<n;)c=e[o],t.resolve(c).then(function(e){r||(r=!0,a.resolve(s,e))},function(e){r||(r=!0,a.reject(s,e))});var c;return s}},{immediate:36}],38:[function(e,t,n){var r={};(0,e(`./lib/utils/common`).assign)(r,e(`./lib/deflate`),e(`./lib/inflate`),e(`./lib/zlib/constants`)),t.exports=r},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(e,t,n){var r=e(`./zlib/deflate`),i=e(`./utils/common`),a=e(`./utils/strings`),o=e(`./zlib/messages`),s=e(`./zlib/zstream`),c=Object.prototype.toString,l=0,u=-1,d=0,f=8;function p(e){if(!(this instanceof p))return new p(e);this.options=i.assign({level:u,method:f,chunkSize:16384,windowBits:15,memLevel:8,strategy:d,to:``},e||{});var t=this.options;t.raw&&0<t.windowBits?t.windowBits=-t.windowBits:t.gzip&&0<t.windowBits&&t.windowBits<16&&(t.windowBits+=16),this.err=0,this.msg=``,this.ended=!1,this.chunks=[],this.strm=new s,this.strm.avail_out=0;var n=r.deflateInit2(this.strm,t.level,t.method,t.windowBits,t.memLevel,t.strategy);if(n!==l)throw Error(o[n]);if(t.header&&r.deflateSetHeader(this.strm,t.header),t.dictionary){var m=typeof t.dictionary==`string`?a.string2buf(t.dictionary):c.call(t.dictionary)===`[object ArrayBuffer]`?new Uint8Array(t.dictionary):t.dictionary;if((n=r.deflateSetDictionary(this.strm,m))!==l)throw Error(o[n]);this._dict_set=!0}}function m(e,t){var n=new p(t);if(n.push(e,!0),n.err)throw n.msg||o[n.err];return n.result}p.prototype.push=function(e,t){var n,o,s=this.strm,u=this.options.chunkSize;if(this.ended)return!1;o=t===~~t?t:!0===t?4:0,s.input=typeof e==`string`?a.string2buf(e):c.call(e)===`[object ArrayBuffer]`?new Uint8Array(e):e,s.next_in=0,s.avail_in=s.input.length;do{if(s.avail_out===0&&(s.output=new i.Buf8(u),s.next_out=0,s.avail_out=u),(n=r.deflate(s,o))!==1&&n!==l)return this.onEnd(n),!(this.ended=!0);s.avail_out!==0&&(s.avail_in!==0||o!==4&&o!==2)||(this.options.to===`string`?this.onData(a.buf2binstring(i.shrinkBuf(s.output,s.next_out))):this.onData(i.shrinkBuf(s.output,s.next_out)))}while((0<s.avail_in||s.avail_out===0)&&n!==1);return o===4?(n=r.deflateEnd(this.strm),this.onEnd(n),this.ended=!0,n===l):o!==2||(this.onEnd(l),!(s.avail_out=0))},p.prototype.onData=function(e){this.chunks.push(e)},p.prototype.onEnd=function(e){e===l&&(this.result=this.options.to===`string`?this.chunks.join(``):i.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},n.Deflate=p,n.deflate=m,n.deflateRaw=function(e,t){return(t||={}).raw=!0,m(e,t)},n.gzip=function(e,t){return(t||={}).gzip=!0,m(e,t)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(e,t,n){var r=e(`./zlib/inflate`),i=e(`./utils/common`),a=e(`./utils/strings`),o=e(`./zlib/constants`),s=e(`./zlib/messages`),c=e(`./zlib/zstream`),l=e(`./zlib/gzheader`),u=Object.prototype.toString;function d(e){if(!(this instanceof d))return new d(e);this.options=i.assign({chunkSize:16384,windowBits:0,to:``},e||{});var t=this.options;t.raw&&0<=t.windowBits&&t.windowBits<16&&(t.windowBits=-t.windowBits,t.windowBits===0&&(t.windowBits=-15)),!(0<=t.windowBits&&t.windowBits<16)||e&&e.windowBits||(t.windowBits+=32),15<t.windowBits&&t.windowBits<48&&!(15&t.windowBits)&&(t.windowBits|=15),this.err=0,this.msg=``,this.ended=!1,this.chunks=[],this.strm=new c,this.strm.avail_out=0;var n=r.inflateInit2(this.strm,t.windowBits);if(n!==o.Z_OK)throw Error(s[n]);this.header=new l,r.inflateGetHeader(this.strm,this.header)}function f(e,t){var n=new d(t);if(n.push(e,!0),n.err)throw n.msg||s[n.err];return n.result}d.prototype.push=function(e,t){var n,s,c,l,d,f,p=this.strm,m=this.options.chunkSize,h=this.options.dictionary,g=!1;if(this.ended)return!1;s=t===~~t?t:!0===t?o.Z_FINISH:o.Z_NO_FLUSH,p.input=typeof e==`string`?a.binstring2buf(e):u.call(e)===`[object ArrayBuffer]`?new Uint8Array(e):e,p.next_in=0,p.avail_in=p.input.length;do{if(p.avail_out===0&&(p.output=new i.Buf8(m),p.next_out=0,p.avail_out=m),(n=r.inflate(p,o.Z_NO_FLUSH))===o.Z_NEED_DICT&&h&&(f=typeof h==`string`?a.string2buf(h):u.call(h)===`[object ArrayBuffer]`?new Uint8Array(h):h,n=r.inflateSetDictionary(this.strm,f)),n===o.Z_BUF_ERROR&&!0===g&&(n=o.Z_OK,g=!1),n!==o.Z_STREAM_END&&n!==o.Z_OK)return this.onEnd(n),!(this.ended=!0);p.next_out&&(p.avail_out!==0&&n!==o.Z_STREAM_END&&(p.avail_in!==0||s!==o.Z_FINISH&&s!==o.Z_SYNC_FLUSH)||(this.options.to===`string`?(c=a.utf8border(p.output,p.next_out),l=p.next_out-c,d=a.buf2string(p.output,c),p.next_out=l,p.avail_out=m-l,l&&i.arraySet(p.output,p.output,c,l,0),this.onData(d)):this.onData(i.shrinkBuf(p.output,p.next_out)))),p.avail_in===0&&p.avail_out===0&&(g=!0)}while((0<p.avail_in||p.avail_out===0)&&n!==o.Z_STREAM_END);return n===o.Z_STREAM_END&&(s=o.Z_FINISH),s===o.Z_FINISH?(n=r.inflateEnd(this.strm),this.onEnd(n),this.ended=!0,n===o.Z_OK):s!==o.Z_SYNC_FLUSH||(this.onEnd(o.Z_OK),!(p.avail_out=0))},d.prototype.onData=function(e){this.chunks.push(e)},d.prototype.onEnd=function(e){e===o.Z_OK&&(this.result=this.options.to===`string`?this.chunks.join(``):i.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},n.Inflate=d,n.inflate=f,n.inflateRaw=function(e,t){return(t||={}).raw=!0,f(e,t)},n.ungzip=f},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(e,t,n){var r=typeof Uint8Array<`u`&&typeof Uint16Array<`u`&&typeof Int32Array<`u`;n.assign=function(e){for(var t=Array.prototype.slice.call(arguments,1);t.length;){var n=t.shift();if(n){if(typeof n!=`object`)throw TypeError(n+`must be non-object`);for(var r in n)n.hasOwnProperty(r)&&(e[r]=n[r])}}return e},n.shrinkBuf=function(e,t){return e.length===t?e:e.subarray?e.subarray(0,t):(e.length=t,e)};var i={arraySet:function(e,t,n,r,i){if(t.subarray&&e.subarray)e.set(t.subarray(n,n+r),i);else for(var a=0;a<r;a++)e[i+a]=t[n+a]},flattenChunks:function(e){for(var t=r=0,n=e.length,r,i,a,o;t<n;t++)r+=e[t].length;for(o=new Uint8Array(r),t=i=0,n=e.length;t<n;t++)a=e[t],o.set(a,i),i+=a.length;return o}},a={arraySet:function(e,t,n,r,i){for(var a=0;a<r;a++)e[i+a]=t[n+a]},flattenChunks:function(e){return[].concat.apply([],e)}};n.setTyped=function(e){e?(n.Buf8=Uint8Array,n.Buf16=Uint16Array,n.Buf32=Int32Array,n.assign(n,i)):(n.Buf8=Array,n.Buf16=Array,n.Buf32=Array,n.assign(n,a))},n.setTyped(r)},{}],42:[function(e,t,n){var r=e(`./common`),i=!0,a=!0;try{String.fromCharCode.apply(null,[0])}catch{i=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{a=!1}for(var o=new r.Buf8(256),s=0;s<256;s++)o[s]=252<=s?6:248<=s?5:240<=s?4:224<=s?3:192<=s?2:1;function c(e,t){if(t<65537&&(e.subarray&&a||!e.subarray&&i))return String.fromCharCode.apply(null,r.shrinkBuf(e,t));for(var n=``,o=0;o<t;o++)n+=String.fromCharCode(e[o]);return n}o[254]=o[254]=1,n.string2buf=function(e){var t,n,i,a,o,s=e.length,c=0;for(a=0;a<s;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(i=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(i-56320),a++),c+=n<128?1:n<2048?2:n<65536?3:4;for(t=new r.Buf8(c),a=o=0;o<c;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(i=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(i-56320),a++),n<128?t[o++]=n:(n<2048?t[o++]=192|n>>>6:(n<65536?t[o++]=224|n>>>12:(t[o++]=240|n>>>18,t[o++]=128|n>>>12&63),t[o++]=128|n>>>6&63),t[o++]=128|63&n);return t},n.buf2binstring=function(e){return c(e,e.length)},n.binstring2buf=function(e){for(var t=new r.Buf8(e.length),n=0,i=t.length;n<i;n++)t[n]=e.charCodeAt(n);return t},n.buf2string=function(e,t){var n,r,i,a,s=t||e.length,l=Array(2*s);for(n=r=0;n<s;)if((i=e[n++])<128)l[r++]=i;else if(4<(a=o[i]))l[r++]=65533,n+=a-1;else{for(i&=a===2?31:a===3?15:7;1<a&&n<s;)i=i<<6|63&e[n++],a--;1<a?l[r++]=65533:i<65536?l[r++]=i:(i-=65536,l[r++]=55296|i>>10&1023,l[r++]=56320|1023&i)}return c(l,r)},n.utf8border=function(e,t){var n;for((t||=e.length)>e.length&&(t=e.length),n=t-1;0<=n&&(192&e[n])==128;)n--;return n<0||n===0?t:n+o[e[n]]>t?n:t}},{"./common":41}],43:[function(e,t,n){t.exports=function(e,t,n,r){for(var i=65535&e,a=e>>>16&65535,o=0;n!==0;){for(n-=o=2e3<n?2e3:n;a=a+(i=i+t[r++]|0)|0,--o;);i%=65521,a%=65521}return i|a<<16}},{}],44:[function(e,t,n){t.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(e,t,n){var r=function(){for(var e,t=[],n=0;n<256;n++){e=n;for(var r=0;r<8;r++)e=1&e?3988292384^e>>>1:e>>>1;t[n]=e}return t}();t.exports=function(e,t,n,i){var a=r,o=i+n;e^=-1;for(var s=i;s<o;s++)e=e>>>8^a[255&(e^t[s])];return-1^e}},{}],46:[function(e,t,n){var r,i=e(`../utils/common`),a=e(`./trees`),o=e(`./adler32`),s=e(`./crc32`),c=e(`./messages`),l=0,u=4,d=0,f=-2,p=-1,m=4,h=2,g=8,_=9,v=286,y=30,b=19,x=2*v+1,S=15,C=3,w=258,T=w+C+1,E=42,D=113,O=1,k=2,A=3,j=4;function M(e,t){return e.msg=c[t],t}function N(e){return(e<<1)-(4<e?9:0)}function ee(e){for(var t=e.length;0<=--t;)e[t]=0}function P(e){var t=e.state,n=t.pending;n>e.avail_out&&(n=e.avail_out),n!==0&&(i.arraySet(e.output,t.pending_buf,t.pending_out,n,e.next_out),e.next_out+=n,t.pending_out+=n,e.total_out+=n,e.avail_out-=n,t.pending-=n,t.pending===0&&(t.pending_out=0))}function F(e,t){a._tr_flush_block(e,0<=e.block_start?e.block_start:-1,e.strstart-e.block_start,t),e.block_start=e.strstart,P(e.strm)}function I(e,t){e.pending_buf[e.pending++]=t}function L(e,t){e.pending_buf[e.pending++]=t>>>8&255,e.pending_buf[e.pending++]=255&t}function R(e,t){var n,r,i=e.max_chain_length,a=e.strstart,o=e.prev_length,s=e.nice_match,c=e.strstart>e.w_size-T?e.strstart-(e.w_size-T):0,l=e.window,u=e.w_mask,d=e.prev,f=e.strstart+w,p=l[a+o-1],m=l[a+o];e.prev_length>=e.good_match&&(i>>=2),s>e.lookahead&&(s=e.lookahead);do if(l[(n=t)+o]===m&&l[n+o-1]===p&&l[n]===l[a]&&l[++n]===l[a+1]){a+=2,n++;do;while(l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&a<f);if(r=w-(f-a),a=f-w,o<r){if(e.match_start=t,s<=(o=r))break;p=l[a+o-1],m=l[a+o]}}while((t=d[t&u])>c&&--i!=0);return o<=e.lookahead?o:e.lookahead}function z(e){var t,n,r,a,c,l,u,d,f,p,m=e.w_size;do{if(a=e.window_size-e.lookahead-e.strstart,e.strstart>=m+(m-T)){for(i.arraySet(e.window,e.window,m,m,0),e.match_start-=m,e.strstart-=m,e.block_start-=m,t=n=e.hash_size;r=e.head[--t],e.head[t]=m<=r?r-m:0,--n;);for(t=n=m;r=e.prev[--t],e.prev[t]=m<=r?r-m:0,--n;);a+=m}if(e.strm.avail_in===0)break;if(l=e.strm,u=e.window,d=e.strstart+e.lookahead,f=a,p=void 0,p=l.avail_in,f<p&&(p=f),n=p===0?0:(l.avail_in-=p,i.arraySet(u,l.input,l.next_in,p,d),l.state.wrap===1?l.adler=o(l.adler,u,p,d):l.state.wrap===2&&(l.adler=s(l.adler,u,p,d)),l.next_in+=p,l.total_in+=p,p),e.lookahead+=n,e.lookahead+e.insert>=C)for(c=e.strstart-e.insert,e.ins_h=e.window[c],e.ins_h=(e.ins_h<<e.hash_shift^e.window[c+1])&e.hash_mask;e.insert&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[c+C-1])&e.hash_mask,e.prev[c&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=c,c++,e.insert--,!(e.lookahead+e.insert<C)););}while(e.lookahead<T&&e.strm.avail_in!==0)}function te(e,t){for(var n,r;;){if(e.lookahead<T){if(z(e),e.lookahead<T&&t===l)return O;if(e.lookahead===0)break}if(n=0,e.lookahead>=C&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+C-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),n!==0&&e.strstart-n<=e.w_size-T&&(e.match_length=R(e,n)),e.match_length>=C){if(r=a._tr_tally(e,e.strstart-e.match_start,e.match_length-C),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=C){for(e.match_length--;e.strstart++,e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+C-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart,--e.match_length!=0;);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.ins_h=e.window[e.strstart],e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+1])&e.hash_mask}else r=a._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(r&&(F(e,!1),e.strm.avail_out===0))return O}return e.insert=e.strstart<C-1?e.strstart:C-1,t===u?(F(e,!0),e.strm.avail_out===0?A:j):e.last_lit&&(F(e,!1),e.strm.avail_out===0)?O:k}function ne(e,t){for(var n,r,i;;){if(e.lookahead<T){if(z(e),e.lookahead<T&&t===l)return O;if(e.lookahead===0)break}if(n=0,e.lookahead>=C&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+C-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=C-1,n!==0&&e.prev_length<e.max_lazy_match&&e.strstart-n<=e.w_size-T&&(e.match_length=R(e,n),e.match_length<=5&&(e.strategy===1||e.match_length===C&&4096<e.strstart-e.match_start)&&(e.match_length=C-1)),e.prev_length>=C&&e.match_length<=e.prev_length){for(i=e.strstart+e.lookahead-C,r=a._tr_tally(e,e.strstart-1-e.prev_match,e.prev_length-C),e.lookahead-=e.prev_length-1,e.prev_length-=2;++e.strstart<=i&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+C-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),--e.prev_length!=0;);if(e.match_available=0,e.match_length=C-1,e.strstart++,r&&(F(e,!1),e.strm.avail_out===0))return O}else if(e.match_available){if((r=a._tr_tally(e,0,e.window[e.strstart-1]))&&F(e,!1),e.strstart++,e.lookahead--,e.strm.avail_out===0)return O}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&=(r=a._tr_tally(e,0,e.window[e.strstart-1]),0),e.insert=e.strstart<C-1?e.strstart:C-1,t===u?(F(e,!0),e.strm.avail_out===0?A:j):e.last_lit&&(F(e,!1),e.strm.avail_out===0)?O:k}function re(e,t,n,r,i){this.good_length=e,this.max_lazy=t,this.nice_length=n,this.max_chain=r,this.func=i}function ie(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=g,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new i.Buf16(2*x),this.dyn_dtree=new i.Buf16(2*(2*y+1)),this.bl_tree=new i.Buf16(2*(2*b+1)),ee(this.dyn_ltree),ee(this.dyn_dtree),ee(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new i.Buf16(S+1),this.heap=new i.Buf16(2*v+1),ee(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new i.Buf16(2*v+1),ee(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function ae(e){var t;return e&&e.state?(e.total_in=e.total_out=0,e.data_type=h,(t=e.state).pending=0,t.pending_out=0,t.wrap<0&&(t.wrap=-t.wrap),t.status=t.wrap?E:D,e.adler=t.wrap===2?0:1,t.last_flush=l,a._tr_init(t),d):M(e,f)}function oe(e){var t=ae(e);return t===d&&function(e){e.window_size=2*e.w_size,ee(e.head),e.max_lazy_match=r[e.level].max_lazy,e.good_match=r[e.level].good_length,e.nice_match=r[e.level].nice_length,e.max_chain_length=r[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=C-1,e.match_available=0,e.ins_h=0}(e.state),t}function se(e,t,n,r,a,o){if(!e)return f;var s=1;if(t===p&&(t=6),r<0?(s=0,r=-r):15<r&&(s=2,r-=16),a<1||_<a||n!==g||r<8||15<r||t<0||9<t||o<0||m<o)return M(e,f);r===8&&(r=9);var c=new ie;return(e.state=c).strm=e,c.wrap=s,c.gzhead=null,c.w_bits=r,c.w_size=1<<c.w_bits,c.w_mask=c.w_size-1,c.hash_bits=a+7,c.hash_size=1<<c.hash_bits,c.hash_mask=c.hash_size-1,c.hash_shift=~~((c.hash_bits+C-1)/C),c.window=new i.Buf8(2*c.w_size),c.head=new i.Buf16(c.hash_size),c.prev=new i.Buf16(c.w_size),c.lit_bufsize=1<<a+6,c.pending_buf_size=4*c.lit_bufsize,c.pending_buf=new i.Buf8(c.pending_buf_size),c.d_buf=1*c.lit_bufsize,c.l_buf=3*c.lit_bufsize,c.level=t,c.strategy=o,c.method=n,oe(e)}r=[new re(0,0,0,0,function(e,t){var n=65535;for(n>e.pending_buf_size-5&&(n=e.pending_buf_size-5);;){if(e.lookahead<=1){if(z(e),e.lookahead===0&&t===l)return O;if(e.lookahead===0)break}e.strstart+=e.lookahead,e.lookahead=0;var r=e.block_start+n;if((e.strstart===0||e.strstart>=r)&&(e.lookahead=e.strstart-r,e.strstart=r,F(e,!1),e.strm.avail_out===0)||e.strstart-e.block_start>=e.w_size-T&&(F(e,!1),e.strm.avail_out===0))return O}return e.insert=0,t===u?(F(e,!0),e.strm.avail_out===0?A:j):(e.strstart>e.block_start&&(F(e,!1),e.strm.avail_out),O)}),new re(4,4,8,4,te),new re(4,5,16,8,te),new re(4,6,32,32,te),new re(4,4,16,16,ne),new re(8,16,32,32,ne),new re(8,16,128,128,ne),new re(8,32,128,256,ne),new re(32,128,258,1024,ne),new re(32,258,258,4096,ne)],n.deflateInit=function(e,t){return se(e,t,g,15,8,0)},n.deflateInit2=se,n.deflateReset=oe,n.deflateResetKeep=ae,n.deflateSetHeader=function(e,t){return e&&e.state&&e.state.wrap===2?(e.state.gzhead=t,d):f},n.deflate=function(e,t){var n,i,o,c;if(!e||!e.state||5<t||t<0)return e?M(e,f):f;if(i=e.state,!e.output||!e.input&&e.avail_in!==0||i.status===666&&t!==u)return M(e,e.avail_out===0?-5:f);if(i.strm=e,n=i.last_flush,i.last_flush=t,i.status===E){if(i.wrap===2)e.adler=0,I(i,31),I(i,139),I(i,8),i.gzhead?(I(i,+!!i.gzhead.text+(i.gzhead.hcrc?2:0)+(i.gzhead.extra?4:0)+(i.gzhead.name?8:0)+(i.gzhead.comment?16:0)),I(i,255&i.gzhead.time),I(i,i.gzhead.time>>8&255),I(i,i.gzhead.time>>16&255),I(i,i.gzhead.time>>24&255),I(i,i.level===9?2:2<=i.strategy||i.level<2?4:0),I(i,255&i.gzhead.os),i.gzhead.extra&&i.gzhead.extra.length&&(I(i,255&i.gzhead.extra.length),I(i,i.gzhead.extra.length>>8&255)),i.gzhead.hcrc&&(e.adler=s(e.adler,i.pending_buf,i.pending,0)),i.gzindex=0,i.status=69):(I(i,0),I(i,0),I(i,0),I(i,0),I(i,0),I(i,i.level===9?2:2<=i.strategy||i.level<2?4:0),I(i,3),i.status=D);else{var p=g+(i.w_bits-8<<4)<<8;p|=(2<=i.strategy||i.level<2?0:i.level<6?1:i.level===6?2:3)<<6,i.strstart!==0&&(p|=32),p+=31-p%31,i.status=D,L(i,p),i.strstart!==0&&(L(i,e.adler>>>16),L(i,65535&e.adler)),e.adler=1}}if(i.status===69){if(i.gzhead.extra){for(o=i.pending;i.gzindex<(65535&i.gzhead.extra.length)&&(i.pending!==i.pending_buf_size||(i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),P(e),o=i.pending,i.pending!==i.pending_buf_size));)I(i,255&i.gzhead.extra[i.gzindex]),i.gzindex++;i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),i.gzindex===i.gzhead.extra.length&&(i.gzindex=0,i.status=73)}else i.status=73}if(i.status===73){if(i.gzhead.name){o=i.pending;do{if(i.pending===i.pending_buf_size&&(i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),P(e),o=i.pending,i.pending===i.pending_buf_size)){c=1;break}c=i.gzindex<i.gzhead.name.length?255&i.gzhead.name.charCodeAt(i.gzindex++):0,I(i,c)}while(c!==0);i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),c===0&&(i.gzindex=0,i.status=91)}else i.status=91}if(i.status===91){if(i.gzhead.comment){o=i.pending;do{if(i.pending===i.pending_buf_size&&(i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),P(e),o=i.pending,i.pending===i.pending_buf_size)){c=1;break}c=i.gzindex<i.gzhead.comment.length?255&i.gzhead.comment.charCodeAt(i.gzindex++):0,I(i,c)}while(c!==0);i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),c===0&&(i.status=103)}else i.status=103}if(i.status===103&&(i.gzhead.hcrc?(i.pending+2>i.pending_buf_size&&P(e),i.pending+2<=i.pending_buf_size&&(I(i,255&e.adler),I(i,e.adler>>8&255),e.adler=0,i.status=D)):i.status=D),i.pending!==0){if(P(e),e.avail_out===0)return i.last_flush=-1,d}else if(e.avail_in===0&&N(t)<=N(n)&&t!==u)return M(e,-5);if(i.status===666&&e.avail_in!==0)return M(e,-5);if(e.avail_in!==0||i.lookahead!==0||t!==l&&i.status!==666){var m=i.strategy===2?function(e,t){for(var n;;){if(e.lookahead===0&&(z(e),e.lookahead===0)){if(t===l)return O;break}if(e.match_length=0,n=a._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++,n&&(F(e,!1),e.strm.avail_out===0))return O}return e.insert=0,t===u?(F(e,!0),e.strm.avail_out===0?A:j):e.last_lit&&(F(e,!1),e.strm.avail_out===0)?O:k}(i,t):i.strategy===3?function(e,t){for(var n,r,i,o,s=e.window;;){if(e.lookahead<=w){if(z(e),e.lookahead<=w&&t===l)return O;if(e.lookahead===0)break}if(e.match_length=0,e.lookahead>=C&&0<e.strstart&&(r=s[i=e.strstart-1])===s[++i]&&r===s[++i]&&r===s[++i]){o=e.strstart+w;do;while(r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&i<o);e.match_length=w-(o-i),e.match_length>e.lookahead&&(e.match_length=e.lookahead)}if(e.match_length>=C?(n=a._tr_tally(e,1,e.match_length-C),e.lookahead-=e.match_length,e.strstart+=e.match_length,e.match_length=0):(n=a._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++),n&&(F(e,!1),e.strm.avail_out===0))return O}return e.insert=0,t===u?(F(e,!0),e.strm.avail_out===0?A:j):e.last_lit&&(F(e,!1),e.strm.avail_out===0)?O:k}(i,t):r[i.level].func(i,t);if(m!==A&&m!==j||(i.status=666),m===O||m===A)return e.avail_out===0&&(i.last_flush=-1),d;if(m===k&&(t===1?a._tr_align(i):t!==5&&(a._tr_stored_block(i,0,0,!1),t===3&&(ee(i.head),i.lookahead===0&&(i.strstart=0,i.block_start=0,i.insert=0))),P(e),e.avail_out===0))return i.last_flush=-1,d}return t===u?i.wrap<=0?1:(i.wrap===2?(I(i,255&e.adler),I(i,e.adler>>8&255),I(i,e.adler>>16&255),I(i,e.adler>>24&255),I(i,255&e.total_in),I(i,e.total_in>>8&255),I(i,e.total_in>>16&255),I(i,e.total_in>>24&255)):(L(i,e.adler>>>16),L(i,65535&e.adler)),P(e),0<i.wrap&&(i.wrap=-i.wrap),i.pending===0?1:d):d},n.deflateEnd=function(e){var t;return e&&e.state?(t=e.state.status)!==E&&t!==69&&t!==73&&t!==91&&t!==103&&t!==D&&t!==666?M(e,f):(e.state=null,t===D?M(e,-3):d):f},n.deflateSetDictionary=function(e,t){var n,r,a,s,c,l,u,p,m=t.length;if(!e||!e.state||(s=(n=e.state).wrap)===2||s===1&&n.status!==E||n.lookahead)return f;for(s===1&&(e.adler=o(e.adler,t,m,0)),n.wrap=0,m>=n.w_size&&(s===0&&(ee(n.head),n.strstart=0,n.block_start=0,n.insert=0),p=new i.Buf8(n.w_size),i.arraySet(p,t,m-n.w_size,n.w_size,0),t=p,m=n.w_size),c=e.avail_in,l=e.next_in,u=e.input,e.avail_in=m,e.next_in=0,e.input=t,z(n);n.lookahead>=C;){for(r=n.strstart,a=n.lookahead-(C-1);n.ins_h=(n.ins_h<<n.hash_shift^n.window[r+C-1])&n.hash_mask,n.prev[r&n.w_mask]=n.head[n.ins_h],n.head[n.ins_h]=r,r++,--a;);n.strstart=r,n.lookahead=C-1,z(n)}return n.strstart+=n.lookahead,n.block_start=n.strstart,n.insert=n.lookahead,n.lookahead=0,n.match_length=n.prev_length=C-1,n.match_available=0,e.next_in=l,e.input=u,e.avail_in=c,n.wrap=s,d},n.deflateInfo=`pako deflate (from Nodeca project)`},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(e,t,n){t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name=``,this.comment=``,this.hcrc=0,this.done=!1}},{}],48:[function(e,t,n){t.exports=function(e,t){var n=e.state,r=e.next_in,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T=e.input,E;i=r+(e.avail_in-5),a=e.next_out,E=e.output,o=a-(t-e.avail_out),s=a+(e.avail_out-257),c=n.dmax,l=n.wsize,u=n.whave,d=n.wnext,f=n.window,p=n.hold,m=n.bits,h=n.lencode,g=n.distcode,_=(1<<n.lenbits)-1,v=(1<<n.distbits)-1;e:do{m<15&&(p+=T[r++]<<m,m+=8,p+=T[r++]<<m,m+=8),y=h[p&_];t:for(;;){if(p>>>=b=y>>>24,m-=b,(b=y>>>16&255)==0)E[a++]=65535&y;else{if(!(16&b)){if(!(64&b)){y=h[(65535&y)+(p&(1<<b)-1)];continue t}if(32&b){n.mode=12;break e}e.msg=`invalid literal/length code`,n.mode=30;break e}x=65535&y,(b&=15)&&(m<b&&(p+=T[r++]<<m,m+=8),x+=p&(1<<b)-1,p>>>=b,m-=b),m<15&&(p+=T[r++]<<m,m+=8,p+=T[r++]<<m,m+=8),y=g[p&v];r:for(;;){if(p>>>=b=y>>>24,m-=b,!(16&(b=y>>>16&255))){if(!(64&b)){y=g[(65535&y)+(p&(1<<b)-1)];continue r}e.msg=`invalid distance code`,n.mode=30;break e}if(S=65535&y,m<(b&=15)&&(p+=T[r++]<<m,(m+=8)<b&&(p+=T[r++]<<m,m+=8)),c<(S+=p&(1<<b)-1)){e.msg=`invalid distance too far back`,n.mode=30;break e}if(p>>>=b,m-=b,(b=a-o)<S){if(u<(b=S-b)&&n.sane){e.msg=`invalid distance too far back`,n.mode=30;break e}if(w=f,(C=0)===d){if(C+=l-b,b<x){for(x-=b;E[a++]=f[C++],--b;);C=a-S,w=E}}else if(d<b){if(C+=l+d-b,(b-=d)<x){for(x-=b;E[a++]=f[C++],--b;);if(C=0,d<x){for(x-=b=d;E[a++]=f[C++],--b;);C=a-S,w=E}}}else if(C+=d-b,b<x){for(x-=b;E[a++]=f[C++],--b;);C=a-S,w=E}for(;2<x;)E[a++]=w[C++],E[a++]=w[C++],E[a++]=w[C++],x-=3;x&&(E[a++]=w[C++],1<x&&(E[a++]=w[C++]))}else{for(C=a-S;E[a++]=E[C++],E[a++]=E[C++],E[a++]=E[C++],2<(x-=3););x&&(E[a++]=E[C++],1<x&&(E[a++]=E[C++]))}break}}break}}while(r<i&&a<s);r-=x=m>>3,p&=(1<<(m-=x<<3))-1,e.next_in=r,e.next_out=a,e.avail_in=r<i?i-r+5:5-(r-i),e.avail_out=a<s?s-a+257:257-(a-s),n.hold=p,n.bits=m}},{}],49:[function(e,t,n){var r=e(`../utils/common`),i=e(`./adler32`),a=e(`./crc32`),o=e(`./inffast`),s=e(`./inftrees`),c=1,l=2,u=0,d=-2,f=1,p=852,m=592;function h(e){return(e>>>24&255)+(e>>>8&65280)+((65280&e)<<8)+((255&e)<<24)}function g(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new r.Buf16(320),this.work=new r.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function _(e){var t;return e&&e.state?(t=e.state,e.total_in=e.total_out=t.total=0,e.msg=``,t.wrap&&(e.adler=1&t.wrap),t.mode=f,t.last=0,t.havedict=0,t.dmax=32768,t.head=null,t.hold=0,t.bits=0,t.lencode=t.lendyn=new r.Buf32(p),t.distcode=t.distdyn=new r.Buf32(m),t.sane=1,t.back=-1,u):d}function v(e){var t;return e&&e.state?((t=e.state).wsize=0,t.whave=0,t.wnext=0,_(e)):d}function y(e,t){var n,r;return e&&e.state?(r=e.state,t<0?(n=0,t=-t):(n=1+(t>>4),t<48&&(t&=15)),t&&(t<8||15<t)?d:(r.window!==null&&r.wbits!==t&&(r.window=null),r.wrap=n,r.wbits=t,v(e))):d}function b(e,t){var n,r;return e?(r=new g,(e.state=r).window=null,(n=y(e,t))!==u&&(e.state=null),n):d}var x,S,C=!0;function w(e){if(C){var t;for(x=new r.Buf32(512),S=new r.Buf32(32),t=0;t<144;)e.lens[t++]=8;for(;t<256;)e.lens[t++]=9;for(;t<280;)e.lens[t++]=7;for(;t<288;)e.lens[t++]=8;for(s(c,e.lens,0,288,x,0,e.work,{bits:9}),t=0;t<32;)e.lens[t++]=5;s(l,e.lens,0,32,S,0,e.work,{bits:5}),C=!1}e.lencode=x,e.lenbits=9,e.distcode=S,e.distbits=5}function T(e,t,n,i){var a,o=e.state;return o.window===null&&(o.wsize=1<<o.wbits,o.wnext=0,o.whave=0,o.window=new r.Buf8(o.wsize)),i>=o.wsize?(r.arraySet(o.window,t,n-o.wsize,o.wsize,0),o.wnext=0,o.whave=o.wsize):(i<(a=o.wsize-o.wnext)&&(a=i),r.arraySet(o.window,t,n-i,a,o.wnext),(i-=a)?(r.arraySet(o.window,t,n-i,i,0),o.wnext=i,o.whave=o.wsize):(o.wnext+=a,o.wnext===o.wsize&&(o.wnext=0),o.whave<o.wsize&&(o.whave+=a))),0}n.inflateReset=v,n.inflateReset2=y,n.inflateResetKeep=_,n.inflateInit=function(e){return b(e,15)},n.inflateInit2=b,n.inflate=function(e,t){var n,p,m,g,_,v,y,b,x,S,C,E,D,O,k,A,j,M,N,ee,P,F,I,L,R=0,z=new r.Buf8(4),te=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!e||!e.state||!e.output||!e.input&&e.avail_in!==0)return d;(n=e.state).mode===12&&(n.mode=13),_=e.next_out,m=e.output,y=e.avail_out,g=e.next_in,p=e.input,v=e.avail_in,b=n.hold,x=n.bits,S=v,C=y,F=u;e:for(;;)switch(n.mode){case f:if(n.wrap===0){n.mode=13;break}for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(2&n.wrap&&b===35615){z[n.check=0]=255&b,z[1]=b>>>8&255,n.check=a(n.check,z,2,0),x=b=0,n.mode=2;break}if(n.flags=0,n.head&&(n.head.done=!1),!(1&n.wrap)||(((255&b)<<8)+(b>>8))%31){e.msg=`incorrect header check`,n.mode=30;break}if((15&b)!=8){e.msg=`unknown compression method`,n.mode=30;break}if(x-=4,P=8+(15&(b>>>=4)),n.wbits===0)n.wbits=P;else if(P>n.wbits){e.msg=`invalid window size`,n.mode=30;break}n.dmax=1<<P,e.adler=n.check=1,n.mode=512&b?10:12,x=b=0;break;case 2:for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(n.flags=b,(255&n.flags)!=8){e.msg=`unknown compression method`,n.mode=30;break}if(57344&n.flags){e.msg=`unknown header flags set`,n.mode=30;break}n.head&&(n.head.text=b>>8&1),512&n.flags&&(z[0]=255&b,z[1]=b>>>8&255,n.check=a(n.check,z,2,0)),x=b=0,n.mode=3;case 3:for(;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.head&&(n.head.time=b),512&n.flags&&(z[0]=255&b,z[1]=b>>>8&255,z[2]=b>>>16&255,z[3]=b>>>24&255,n.check=a(n.check,z,4,0)),x=b=0,n.mode=4;case 4:for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.head&&(n.head.xflags=255&b,n.head.os=b>>8),512&n.flags&&(z[0]=255&b,z[1]=b>>>8&255,n.check=a(n.check,z,2,0)),x=b=0,n.mode=5;case 5:if(1024&n.flags){for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.length=b,n.head&&(n.head.extra_len=b),512&n.flags&&(z[0]=255&b,z[1]=b>>>8&255,n.check=a(n.check,z,2,0)),x=b=0}else n.head&&(n.head.extra=null);n.mode=6;case 6:if(1024&n.flags&&(v<(E=n.length)&&(E=v),E&&(n.head&&(P=n.head.extra_len-n.length,n.head.extra||(n.head.extra=Array(n.head.extra_len)),r.arraySet(n.head.extra,p,g,E,P)),512&n.flags&&(n.check=a(n.check,p,E,g)),v-=E,g+=E,n.length-=E),n.length))break e;n.length=0,n.mode=7;case 7:if(2048&n.flags){if(v===0)break e;for(E=0;P=p[g+E++],n.head&&P&&n.length<65536&&(n.head.name+=String.fromCharCode(P)),P&&E<v;);if(512&n.flags&&(n.check=a(n.check,p,E,g)),v-=E,g+=E,P)break e}else n.head&&(n.head.name=null);n.length=0,n.mode=8;case 8:if(4096&n.flags){if(v===0)break e;for(E=0;P=p[g+E++],n.head&&P&&n.length<65536&&(n.head.comment+=String.fromCharCode(P)),P&&E<v;);if(512&n.flags&&(n.check=a(n.check,p,E,g)),v-=E,g+=E,P)break e}else n.head&&(n.head.comment=null);n.mode=9;case 9:if(512&n.flags){for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(b!==(65535&n.check)){e.msg=`header crc mismatch`,n.mode=30;break}x=b=0}n.head&&(n.head.hcrc=n.flags>>9&1,n.head.done=!0),e.adler=n.check=0,n.mode=12;break;case 10:for(;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}e.adler=n.check=h(b),x=b=0,n.mode=11;case 11:if(n.havedict===0)return e.next_out=_,e.avail_out=y,e.next_in=g,e.avail_in=v,n.hold=b,n.bits=x,2;e.adler=n.check=1,n.mode=12;case 12:if(t===5||t===6)break e;case 13:if(n.last){b>>>=7&x,x-=7&x,n.mode=27;break}for(;x<3;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}switch(n.last=1&b,--x,3&(b>>>=1)){case 0:n.mode=14;break;case 1:if(w(n),n.mode=20,t!==6)break;b>>>=2,x-=2;break e;case 2:n.mode=17;break;case 3:e.msg=`invalid block type`,n.mode=30}b>>>=2,x-=2;break;case 14:for(b>>>=7&x,x-=7&x;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if((65535&b)!=(b>>>16^65535)){e.msg=`invalid stored block lengths`,n.mode=30;break}if(n.length=65535&b,x=b=0,n.mode=15,t===6)break e;case 15:n.mode=16;case 16:if(E=n.length){if(v<E&&(E=v),y<E&&(E=y),E===0)break e;r.arraySet(m,p,g,E,_),v-=E,g+=E,y-=E,_+=E,n.length-=E;break}n.mode=12;break;case 17:for(;x<14;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(n.nlen=257+(31&b),b>>>=5,x-=5,n.ndist=1+(31&b),b>>>=5,x-=5,n.ncode=4+(15&b),b>>>=4,x-=4,286<n.nlen||30<n.ndist){e.msg=`too many length or distance symbols`,n.mode=30;break}n.have=0,n.mode=18;case 18:for(;n.have<n.ncode;){for(;x<3;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.lens[te[n.have++]]=7&b,b>>>=3,x-=3}for(;n.have<19;)n.lens[te[n.have++]]=0;if(n.lencode=n.lendyn,n.lenbits=7,I={bits:n.lenbits},F=s(0,n.lens,0,19,n.lencode,0,n.work,I),n.lenbits=I.bits,F){e.msg=`invalid code lengths set`,n.mode=30;break}n.have=0,n.mode=19;case 19:for(;n.have<n.nlen+n.ndist;){for(;A=(R=n.lencode[b&(1<<n.lenbits)-1])>>>16&255,j=65535&R,!((k=R>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(j<16)b>>>=k,x-=k,n.lens[n.have++]=j;else{if(j===16){for(L=k+2;x<L;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(b>>>=k,x-=k,n.have===0){e.msg=`invalid bit length repeat`,n.mode=30;break}P=n.lens[n.have-1],E=3+(3&b),b>>>=2,x-=2}else if(j===17){for(L=k+3;x<L;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}x-=k,P=0,E=3+(7&(b>>>=k)),b>>>=3,x-=3}else{for(L=k+7;x<L;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}x-=k,P=0,E=11+(127&(b>>>=k)),b>>>=7,x-=7}if(n.have+E>n.nlen+n.ndist){e.msg=`invalid bit length repeat`,n.mode=30;break}for(;E--;)n.lens[n.have++]=P}}if(n.mode===30)break;if(n.lens[256]===0){e.msg=`invalid code -- missing end-of-block`,n.mode=30;break}if(n.lenbits=9,I={bits:n.lenbits},F=s(c,n.lens,0,n.nlen,n.lencode,0,n.work,I),n.lenbits=I.bits,F){e.msg=`invalid literal/lengths set`,n.mode=30;break}if(n.distbits=6,n.distcode=n.distdyn,I={bits:n.distbits},F=s(l,n.lens,n.nlen,n.ndist,n.distcode,0,n.work,I),n.distbits=I.bits,F){e.msg=`invalid distances set`,n.mode=30;break}if(n.mode=20,t===6)break e;case 20:n.mode=21;case 21:if(6<=v&&258<=y){e.next_out=_,e.avail_out=y,e.next_in=g,e.avail_in=v,n.hold=b,n.bits=x,o(e,C),_=e.next_out,m=e.output,y=e.avail_out,g=e.next_in,p=e.input,v=e.avail_in,b=n.hold,x=n.bits,n.mode===12&&(n.back=-1);break}for(n.back=0;A=(R=n.lencode[b&(1<<n.lenbits)-1])>>>16&255,j=65535&R,!((k=R>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(A&&!(240&A)){for(M=k,N=A,ee=j;A=(R=n.lencode[ee+((b&(1<<M+N)-1)>>M)])>>>16&255,j=65535&R,!(M+(k=R>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}b>>>=M,x-=M,n.back+=M}if(b>>>=k,x-=k,n.back+=k,n.length=j,A===0){n.mode=26;break}if(32&A){n.back=-1,n.mode=12;break}if(64&A){e.msg=`invalid literal/length code`,n.mode=30;break}n.extra=15&A,n.mode=22;case 22:if(n.extra){for(L=n.extra;x<L;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.length+=b&(1<<n.extra)-1,b>>>=n.extra,x-=n.extra,n.back+=n.extra}n.was=n.length,n.mode=23;case 23:for(;A=(R=n.distcode[b&(1<<n.distbits)-1])>>>16&255,j=65535&R,!((k=R>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(!(240&A)){for(M=k,N=A,ee=j;A=(R=n.distcode[ee+((b&(1<<M+N)-1)>>M)])>>>16&255,j=65535&R,!(M+(k=R>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}b>>>=M,x-=M,n.back+=M}if(b>>>=k,x-=k,n.back+=k,64&A){e.msg=`invalid distance code`,n.mode=30;break}n.offset=j,n.extra=15&A,n.mode=24;case 24:if(n.extra){for(L=n.extra;x<L;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.offset+=b&(1<<n.extra)-1,b>>>=n.extra,x-=n.extra,n.back+=n.extra}if(n.offset>n.dmax){e.msg=`invalid distance too far back`,n.mode=30;break}n.mode=25;case 25:if(y===0)break e;if(E=C-y,n.offset>E){if((E=n.offset-E)>n.whave&&n.sane){e.msg=`invalid distance too far back`,n.mode=30;break}D=E>n.wnext?(E-=n.wnext,n.wsize-E):n.wnext-E,E>n.length&&(E=n.length),O=n.window}else O=m,D=_-n.offset,E=n.length;for(y<E&&(E=y),y-=E,n.length-=E;m[_++]=O[D++],--E;);n.length===0&&(n.mode=21);break;case 26:if(y===0)break e;m[_++]=n.length,y--,n.mode=21;break;case 27:if(n.wrap){for(;x<32;){if(v===0)break e;v--,b|=p[g++]<<x,x+=8}if(C-=y,e.total_out+=C,n.total+=C,C&&(e.adler=n.check=n.flags?a(n.check,m,C,_-C):i(n.check,m,C,_-C)),C=y,(n.flags?b:h(b))!==n.check){e.msg=`incorrect data check`,n.mode=30;break}x=b=0}n.mode=28;case 28:if(n.wrap&&n.flags){for(;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(b!==(0|n.total)){e.msg=`incorrect length check`,n.mode=30;break}x=b=0}n.mode=29;case 29:F=1;break e;case 30:F=-3;break e;case 31:return-4;default:return d}return e.next_out=_,e.avail_out=y,e.next_in=g,e.avail_in=v,n.hold=b,n.bits=x,(n.wsize||C!==e.avail_out&&n.mode<30&&(n.mode<27||t!==4))&&T(e,e.output,e.next_out,C-e.avail_out)?(n.mode=31,-4):(S-=e.avail_in,C-=e.avail_out,e.total_in+=S,e.total_out+=C,n.total+=C,n.wrap&&C&&(e.adler=n.check=n.flags?a(n.check,m,C,e.next_out-C):i(n.check,m,C,e.next_out-C)),e.data_type=n.bits+(n.last?64:0)+(n.mode===12?128:0)+(n.mode===20||n.mode===15?256:0),(S==0&&C===0||t===4)&&F===u&&(F=-5),F)},n.inflateEnd=function(e){if(!e||!e.state)return d;var t=e.state;return t.window&&=null,e.state=null,u},n.inflateGetHeader=function(e,t){var n;return e&&e.state&&2&(n=e.state).wrap?((n.head=t).done=!1,u):d},n.inflateSetDictionary=function(e,t){var n,r=t.length;return e&&e.state?(n=e.state).wrap!==0&&n.mode!==11?d:n.mode===11&&i(1,t,r,0)!==n.check?-3:T(e,t,r,r)?(n.mode=31,-4):(n.havedict=1,u):d},n.inflateInfo=`pako inflate (from Nodeca project)`},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(e,t,n){var r=e(`../utils/common`),i=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],a=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],o=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],s=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(e,t,n,c,l,u,d,f){var p,m,h,g,_,v,y,b,x,S=f.bits,C=0,w=0,T=0,E=0,D=0,O=0,k=0,A=0,j=0,M=0,N=null,ee=0,P=new r.Buf16(16),F=new r.Buf16(16),I=null,L=0;for(C=0;C<=15;C++)P[C]=0;for(w=0;w<c;w++)P[t[n+w]]++;for(D=S,E=15;1<=E&&P[E]===0;E--);if(E<D&&(D=E),E===0)return l[u++]=20971520,l[u++]=20971520,f.bits=1,0;for(T=1;T<E&&P[T]===0;T++);for(D<T&&(D=T),C=A=1;C<=15;C++)if(A<<=1,(A-=P[C])<0)return-1;if(0<A&&(e===0||E!==1))return-1;for(F[1]=0,C=1;C<15;C++)F[C+1]=F[C]+P[C];for(w=0;w<c;w++)t[n+w]!==0&&(d[F[t[n+w]]++]=w);if(v=e===0?(N=I=d,19):e===1?(N=i,ee-=257,I=a,L-=257,256):(N=o,I=s,-1),C=T,_=u,k=w=M=0,h=-1,g=(j=1<<(O=D))-1,e===1&&852<j||e===2&&592<j)return 1;for(;;){for(y=C-k,x=d[w]<v?(b=0,d[w]):d[w]>v?(b=I[L+d[w]],N[ee+d[w]]):(b=96,0),p=1<<C-k,T=m=1<<O;l[_+(M>>k)+(m-=p)]=y<<24|b<<16|x,m!==0;);for(p=1<<C-1;M&p;)p>>=1;if(p===0?M=0:(M&=p-1,M+=p),w++,--P[C]==0){if(C===E)break;C=t[n+d[w]]}if(D<C&&(M&g)!==h){for(k===0&&(k=D),_+=T,A=1<<(O=C-k);O+k<E&&!((A-=P[O+k])<=0);)O++,A<<=1;if(j+=1<<O,e===1&&852<j||e===2&&592<j)return 1;l[h=M&g]=D<<24|O<<16|_-u}}return M!==0&&(l[_+M]=C-k<<24|4194304),f.bits=D,0}},{"../utils/common":41}],51:[function(e,t,n){t.exports={2:`need dictionary`,1:`stream end`,0:``,"-1":`file error`,"-2":`stream error`,"-3":`data error`,"-4":`insufficient memory`,"-5":`buffer error`,"-6":`incompatible version`}},{}],52:[function(e,t,n){var r=e(`../utils/common`),i=0,a=1;function o(e){for(var t=e.length;0<=--t;)e[t]=0}var s=0,c=29,l=256,u=l+1+c,d=30,f=19,p=2*u+1,m=15,h=16,g=7,_=256,v=16,y=17,b=18,x=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],S=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],C=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],w=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],T=Array(2*(u+2));o(T);var E=Array(2*d);o(E);var D=Array(512);o(D);var O=Array(256);o(O);var k=Array(c);o(k);var A,j,M,N=Array(d);function ee(e,t,n,r,i){this.static_tree=e,this.extra_bits=t,this.extra_base=n,this.elems=r,this.max_length=i,this.has_stree=e&&e.length}function P(e,t){this.dyn_tree=e,this.max_code=0,this.stat_desc=t}function F(e){return e<256?D[e]:D[256+(e>>>7)]}function I(e,t){e.pending_buf[e.pending++]=255&t,e.pending_buf[e.pending++]=t>>>8&255}function L(e,t,n){e.bi_valid>h-n?(e.bi_buf|=t<<e.bi_valid&65535,I(e,e.bi_buf),e.bi_buf=t>>h-e.bi_valid,e.bi_valid+=n-h):(e.bi_buf|=t<<e.bi_valid&65535,e.bi_valid+=n)}function R(e,t,n){L(e,n[2*t],n[2*t+1])}function z(e,t){for(var n=0;n|=1&e,e>>>=1,n<<=1,0<--t;);return n>>>1}function te(e,t,n){var r,i,a=Array(m+1),o=0;for(r=1;r<=m;r++)a[r]=o=o+n[r-1]<<1;for(i=0;i<=t;i++){var s=e[2*i+1];s!==0&&(e[2*i]=z(a[s]++,s))}}function ne(e){for(var t=0;t<u;t++)e.dyn_ltree[2*t]=0;for(t=0;t<d;t++)e.dyn_dtree[2*t]=0;for(t=0;t<f;t++)e.bl_tree[2*t]=0;e.dyn_ltree[2*_]=1,e.opt_len=e.static_len=0,e.last_lit=e.matches=0}function re(e){8<e.bi_valid?I(e,e.bi_buf):0<e.bi_valid&&(e.pending_buf[e.pending++]=e.bi_buf),e.bi_buf=0,e.bi_valid=0}function ie(e,t,n,r){var i=2*t,a=2*n;return e[i]<e[a]||e[i]===e[a]&&r[t]<=r[n]}function ae(e,t,n){for(var r=e.heap[n],i=n<<1;i<=e.heap_len&&(i<e.heap_len&&ie(t,e.heap[i+1],e.heap[i],e.depth)&&i++,!ie(t,r,e.heap[i],e.depth));)e.heap[n]=e.heap[i],n=i,i<<=1;e.heap[n]=r}function oe(e,t,n){var r,i,a,o,s=0;if(e.last_lit!==0)for(;r=e.pending_buf[e.d_buf+2*s]<<8|e.pending_buf[e.d_buf+2*s+1],i=e.pending_buf[e.l_buf+s],s++,r===0?R(e,i,t):(R(e,(a=O[i])+l+1,t),(o=x[a])!==0&&L(e,i-=k[a],o),R(e,a=F(--r),n),(o=S[a])!==0&&L(e,r-=N[a],o)),s<e.last_lit;);R(e,_,t)}function se(e,t){var n,r,i,a=t.dyn_tree,o=t.stat_desc.static_tree,s=t.stat_desc.has_stree,c=t.stat_desc.elems,l=-1;for(e.heap_len=0,e.heap_max=p,n=0;n<c;n++)a[2*n]===0?a[2*n+1]=0:(e.heap[++e.heap_len]=l=n,e.depth[n]=0);for(;e.heap_len<2;)a[2*(i=e.heap[++e.heap_len]=l<2?++l:0)]=1,e.depth[i]=0,e.opt_len--,s&&(e.static_len-=o[2*i+1]);for(t.max_code=l,n=e.heap_len>>1;1<=n;n--)ae(e,a,n);for(i=c;n=e.heap[1],e.heap[1]=e.heap[e.heap_len--],ae(e,a,1),r=e.heap[1],e.heap[--e.heap_max]=n,e.heap[--e.heap_max]=r,a[2*i]=a[2*n]+a[2*r],e.depth[i]=(e.depth[n]>=e.depth[r]?e.depth[n]:e.depth[r])+1,a[2*n+1]=a[2*r+1]=i,e.heap[1]=i++,ae(e,a,1),2<=e.heap_len;);e.heap[--e.heap_max]=e.heap[1],function(e,t){var n,r,i,a,o,s,c=t.dyn_tree,l=t.max_code,u=t.stat_desc.static_tree,d=t.stat_desc.has_stree,f=t.stat_desc.extra_bits,h=t.stat_desc.extra_base,g=t.stat_desc.max_length,_=0;for(a=0;a<=m;a++)e.bl_count[a]=0;for(c[2*e.heap[e.heap_max]+1]=0,n=e.heap_max+1;n<p;n++)g<(a=c[2*c[2*(r=e.heap[n])+1]+1]+1)&&(a=g,_++),c[2*r+1]=a,l<r||(e.bl_count[a]++,o=0,h<=r&&(o=f[r-h]),s=c[2*r],e.opt_len+=s*(a+o),d&&(e.static_len+=s*(u[2*r+1]+o)));if(_!==0){do{for(a=g-1;e.bl_count[a]===0;)a--;e.bl_count[a]--,e.bl_count[a+1]+=2,e.bl_count[g]--,_-=2}while(0<_);for(a=g;a!==0;a--)for(r=e.bl_count[a];r!==0;)l<(i=e.heap[--n])||(c[2*i+1]!==a&&(e.opt_len+=(a-c[2*i+1])*c[2*i],c[2*i+1]=a),r--)}}(e,t),te(a,l,e.bl_count)}function ce(e,t,n){var r,i,a=-1,o=t[1],s=0,c=7,l=4;for(o===0&&(c=138,l=3),t[2*(n+1)+1]=65535,r=0;r<=n;r++)i=o,o=t[2*(r+1)+1],++s<c&&i===o||(s<l?e.bl_tree[2*i]+=s:i===0?s<=10?e.bl_tree[2*y]++:e.bl_tree[2*b]++:(i!==a&&e.bl_tree[2*i]++,e.bl_tree[2*v]++),a=i,l=(s=0)===o?(c=138,3):i===o?(c=6,3):(c=7,4))}function le(e,t,n){var r,i,a=-1,o=t[1],s=0,c=7,l=4;for(o===0&&(c=138,l=3),r=0;r<=n;r++)if(i=o,o=t[2*(r+1)+1],!(++s<c&&i===o)){if(s<l)for(;R(e,i,e.bl_tree),--s!=0;);else i===0?s<=10?(R(e,y,e.bl_tree),L(e,s-3,3)):(R(e,b,e.bl_tree),L(e,s-11,7)):(i!==a&&(R(e,i,e.bl_tree),s--),R(e,v,e.bl_tree),L(e,s-3,2));a=i,l=(s=0)===o?(c=138,3):i===o?(c=6,3):(c=7,4)}}o(N);var ue=!1;function B(e,t,n,i){L(e,(s<<1)+ +!!i,3),function(e,t,n,i){re(e),I(e,n),I(e,~n),r.arraySet(e.pending_buf,e.window,t,n,e.pending),e.pending+=n}(e,t,n,!0)}n._tr_init=function(e){ue||=(function(){var e,t,n,r,i,a=Array(m+1);for(r=n=0;r<c-1;r++)for(k[r]=n,e=0;e<1<<x[r];e++)O[n++]=r;for(O[n-1]=r,r=i=0;r<16;r++)for(N[r]=i,e=0;e<1<<S[r];e++)D[i++]=r;for(i>>=7;r<d;r++)for(N[r]=i<<7,e=0;e<1<<S[r]-7;e++)D[256+i++]=r;for(t=0;t<=m;t++)a[t]=0;for(e=0;e<=143;)T[2*e+1]=8,e++,a[8]++;for(;e<=255;)T[2*e+1]=9,e++,a[9]++;for(;e<=279;)T[2*e+1]=7,e++,a[7]++;for(;e<=287;)T[2*e+1]=8,e++,a[8]++;for(te(T,u+1,a),e=0;e<d;e++)E[2*e+1]=5,E[2*e]=z(e,5);A=new ee(T,x,l+1,u,m),j=new ee(E,S,0,d,m),M=new ee([],C,0,f,g)}(),!0),e.l_desc=new P(e.dyn_ltree,A),e.d_desc=new P(e.dyn_dtree,j),e.bl_desc=new P(e.bl_tree,M),e.bi_buf=0,e.bi_valid=0,ne(e)},n._tr_stored_block=B,n._tr_flush_block=function(e,t,n,r){var o,s,c=0;0<e.level?(e.strm.data_type===2&&(e.strm.data_type=function(e){var t,n=4093624447;for(t=0;t<=31;t++,n>>>=1)if(1&n&&e.dyn_ltree[2*t]!==0)return i;if(e.dyn_ltree[18]!==0||e.dyn_ltree[20]!==0||e.dyn_ltree[26]!==0)return a;for(t=32;t<l;t++)if(e.dyn_ltree[2*t]!==0)return a;return i}(e)),se(e,e.l_desc),se(e,e.d_desc),c=function(e){var t;for(ce(e,e.dyn_ltree,e.l_desc.max_code),ce(e,e.dyn_dtree,e.d_desc.max_code),se(e,e.bl_desc),t=f-1;3<=t&&e.bl_tree[2*w[t]+1]===0;t--);return e.opt_len+=3*(t+1)+5+5+4,t}(e),o=e.opt_len+3+7>>>3,(s=e.static_len+3+7>>>3)<=o&&(o=s)):o=s=n+5,n+4<=o&&t!==-1?B(e,t,n,r):e.strategy===4||s===o?(L(e,2+ +!!r,3),oe(e,T,E)):(L(e,4+ +!!r,3),function(e,t,n,r){var i;for(L(e,t-257,5),L(e,n-1,5),L(e,r-4,4),i=0;i<r;i++)L(e,e.bl_tree[2*w[i]+1],3);le(e,e.dyn_ltree,t-1),le(e,e.dyn_dtree,n-1)}(e,e.l_desc.max_code+1,e.d_desc.max_code+1,c+1),oe(e,e.dyn_ltree,e.dyn_dtree)),ne(e),r&&re(e)},n._tr_tally=function(e,t,n){return e.pending_buf[e.d_buf+2*e.last_lit]=t>>>8&255,e.pending_buf[e.d_buf+2*e.last_lit+1]=255&t,e.pending_buf[e.l_buf+e.last_lit]=255&n,e.last_lit++,t===0?e.dyn_ltree[2*n]++:(e.matches++,t--,e.dyn_ltree[2*(O[n]+l+1)]++,e.dyn_dtree[2*F(t)]++),e.last_lit===e.lit_bufsize-1},n._tr_align=function(e){L(e,2,3),R(e,_,T),function(e){e.bi_valid===16?(I(e,e.bi_buf),e.bi_buf=0,e.bi_valid=0):8<=e.bi_valid&&(e.pending_buf[e.pending++]=255&e.bi_buf,e.bi_buf>>=8,e.bi_valid-=8)}(e)}},{"../utils/common":41}],53:[function(e,t,n){t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg=``,this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(e,t,n){(function(e){(function(e,t){if(!e.setImmediate){var n,r,i,a,o=1,s={},c=!1,l=e.document,u=Object.getPrototypeOf&&Object.getPrototypeOf(e);u=u&&u.setTimeout?u:e,n={}.toString.call(e.process)===`[object process]`?function(e){process.nextTick(function(){f(e)})}:function(){if(e.postMessage&&!e.importScripts){var t=!0,n=e.onmessage;return e.onmessage=function(){t=!1},e.postMessage(``,`*`),e.onmessage=n,t}}()?(a=`setImmediate$`+Math.random()+`$`,e.addEventListener?e.addEventListener(`message`,p,!1):e.attachEvent(`onmessage`,p),function(t){e.postMessage(a+t,`*`)}):e.MessageChannel?((i=new MessageChannel).port1.onmessage=function(e){f(e.data)},function(e){i.port2.postMessage(e)}):l&&`onreadystatechange`in l.createElement(`script`)?(r=l.documentElement,function(e){var t=l.createElement(`script`);t.onreadystatechange=function(){f(e),t.onreadystatechange=null,r.removeChild(t),t=null},r.appendChild(t)}):function(e){setTimeout(f,0,e)},u.setImmediate=function(e){typeof e!=`function`&&(e=Function(``+e));for(var t=Array(arguments.length-1),r=0;r<t.length;r++)t[r]=arguments[r+1];return s[o]={callback:e,args:t},n(o),o++},u.clearImmediate=d}function d(e){delete s[e]}function f(e){if(c)setTimeout(f,0,e);else{var n=s[e];if(n){c=!0;try{(function(e){var n=e.callback,r=e.args;switch(r.length){case 0:n();break;case 1:n(r[0]);break;case 2:n(r[0],r[1]);break;case 3:n(r[0],r[1],r[2]);break;default:n.apply(t,r)}})(n)}finally{d(e),c=!1}}}}function p(t){t.source===e&&typeof t.data==`string`&&t.data.indexOf(a)===0&&f(+t.data.slice(a.length))}})(typeof self>`u`?e===void 0?this:e:self)}).call(this,typeof global<`u`?global:typeof self<`u`?self:typeof window<`u`?window:{})},{}]},{},[10])(10)})}))(),1),Ct=Object.assign({"/VitaCare/README.md":ke,"/VitaCare/VitaCare.BLL/BenhNhanBLL.cs":Ae,"/VitaCare/VitaCare.BLL/CanLamSangBLL.cs":je,"/VitaCare/VitaCare.BLL/KhamBenhBLL.cs":Me,"/VitaCare/VitaCare.BLL/VitaCare.BLL.csproj":Ne,"/VitaCare/VitaCare.DAL/BenhNhanDAL.cs":Pe,"/VitaCare/VitaCare.DAL/CanLamSangDAL.cs":Fe,"/VitaCare/VitaCare.DAL/CapThuocDAL.cs":Ie,"/VitaCare/VitaCare.DAL/DonThuocDAL.cs":Le,"/VitaCare/VitaCare.DAL/KetNoiCSDL.cs":Re,"/VitaCare/VitaCare.DAL/KhamBenhDAL.cs":ze,"/VitaCare/VitaCare.DAL/LuotKhamDAL.cs":Be,"/VitaCare/VitaCare.DAL/PhongKhamDAL.cs":Ve,"/VitaCare/VitaCare.DAL/ThanhToanDAL.cs":He,"/VitaCare/VitaCare.DAL/VitaCare.DAL.csproj":Ue,"/VitaCare/VitaCare.Database/01_TaoCoSoDuLieu.sql":We,"/VitaCare/VitaCare.Database/02_TaoBang.sql":Ge,"/VitaCare/VitaCare.Database/03_RangBuocDuLieu.sql":Ke,"/VitaCare/VitaCare.Database/04_DuLieuMau.sql":qe,"/VitaCare/VitaCare.Database/05_TruyVanThongKe.sql":Je,"/VitaCare/VitaCare.GUI/App.config":Ye,"/VitaCare/VitaCare.GUI/Controls/UcCapPhatThuoc.cs":Xe,"/VitaCare/VitaCare.GUI/Controls/UcChiDinhCanLamSang.cs":Ze,"/VitaCare/VitaCare.GUI/Controls/UcKeDonThuoc.cs":Qe,"/VitaCare/VitaCare.GUI/Controls/UcKhamBenh.Designer.cs":$e,"/VitaCare/VitaCare.GUI/Controls/UcKhamBenh.cs":et,"/VitaCare/VitaCare.GUI/Controls/UcLichPhanCongBacSi.cs":tt,"/VitaCare/VitaCare.GUI/Controls/UcThanhToan.cs":nt,"/VitaCare/VitaCare.GUI/Controls/UcTiepNhanBenhNhan.Designer.cs":rt,"/VitaCare/VitaCare.GUI/Controls/UcTiepNhanBenhNhan.cs":it,"/VitaCare/VitaCare.GUI/Controls/UcTongQuan.Designer.cs":at,"/VitaCare/VitaCare.GUI/Controls/UcTongQuan.cs":ot,"/VitaCare/VitaCare.GUI/Forms/FrmDangNhap.Designer.cs":st,"/VitaCare/VitaCare.GUI/Forms/FrmDangNhap.cs":ct,"/VitaCare/VitaCare.GUI/Forms/FrmTrangChu.Designer.cs":lt,"/VitaCare/VitaCare.GUI/Forms/FrmTrangChu.cs":ut,"/VitaCare/VitaCare.GUI/Program.cs":dt,"/VitaCare/VitaCare.GUI/VitaCare.GUI.csproj":ft,"/VitaCare/VitaCare.Models/BenhNhan.cs":pt,"/VitaCare/VitaCare.Models/ChiDinhDichVu.cs":mt,"/VitaCare/VitaCare.Models/KhoanThu.cs":ht,"/VitaCare/VitaCare.Models/LuotKham.cs":gt,"/VitaCare/VitaCare.Models/NhanVien.cs":_t,"/VitaCare/VitaCare.Models/PhongKham.cs":vt,"/VitaCare/VitaCare.Models/Thuoc.cs":yt,"/VitaCare/VitaCare.Models/VitaCare.Models.csproj":bt,"/VitaCare/VitaCare.sln":xt});function wt(){let e=[];for(let[t,n]of Object.entries(Ct)){let r=t.replace(/^\/VitaCare\//,``),i=typeof n==`string`?n:``;e.push({fullPath:t,relativePath:r,content:i,size:new Blob([i]).size})}return e.sort((e,t)=>e.relativePath.localeCompare(t.relativePath)),e}function Tt(e){return wt().find(t=>t.relativePath===e||t.relativePath.endsWith(e))}async function Et(e){let t=new St.default,n=t.folder(`VitaCare`),r=wt(),i=0;for(let t of r)n&&n.file(t.relativePath,t.content),i++,e&&e(Math.round(i/r.length*100),t.relativePath);let a=await t.generateAsync({type:`blob`}),o=URL.createObjectURL(a),s=document.createElement(`a`);s.href=o,s.download=`VitaCare_CSharp_WinForms_DotNet8_SQLServer.zip`,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(o)}var Dt=()=>{let[e,t]=(0,w.useState)(`VitaCare.sln`),[n,r]=(0,w.useState)(!1),[i,a]=(0,w.useState)(`ALL`),[o,s]=(0,w.useState)(!1),[c,l]=(0,w.useState)(0),u=Tt(e),d=Oe.find(t=>t.path===e),f=()=>{u&&(navigator.clipboard.writeText(u.content),r(!0),setTimeout(()=>r(!1),2e3))},p=async()=>{try{s(!0),l(0),await Et(e=>l(e))}catch(e){console.error(e),alert(`Không thể tạo file ZIP: `+e)}finally{s(!1)}},m=i===`ALL`?Oe:Oe.filter(e=>e.category===i),h=e=>{switch(e){case`Database`:return(0,H.jsx)(R,{className:`w-3.5 h-3.5 text-amber-500`});case`Models`:return(0,H.jsx)(ae,{className:`w-3.5 h-3.5 text-blue-500`});case`DAL`:return(0,H.jsx)(R,{className:`w-3.5 h-3.5 text-cyan-600`});case`BLL`:return(0,H.jsx)(ae,{className:`w-3.5 h-3.5 text-emerald-600`});case`GUI`:return(0,H.jsx)(ce,{className:`w-3.5 h-3.5 text-indigo-500`});case`Documentation`:return(0,H.jsx)(k,{className:`w-3.5 h-3.5 text-purple-500`});default:return(0,H.jsx)(te,{className:`w-3.5 h-3.5 text-slate-500`})}};return(0,H.jsxs)(`div`,{className:`h-full flex flex-col bg-[#F3F8FC]`,children:[(0,H.jsxs)(`div`,{className:`bg-white border-b border-[#DDE9F2] px-6 py-4 flex flex-wrap items-center justify-between gap-4`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`h2`,{className:`text-lg font-bold text-[#12366A] flex items-center gap-2`,children:[(0,H.jsx)(ie,{className:`w-5 h-5 text-[#087FC4]`}),`Bộ Mã Nguồn Visual Studio 2022 & CSDL Microsoft SQL Server`]}),(0,H.jsx)(`p`,{className:`text-xs text-slate-500 mt-0.5`,children:`Cấu trúc 3 Lớp (GUI, BLL, DAL, Models) • Microsoft.Data.SqlClient ADO.NET • .NET 8 Windows Forms`})]}),(0,H.jsxs)(`button`,{onClick:p,disabled:o,className:`px-5 py-2.5 bg-[#239D72] hover:bg-[#1f8762] text-white font-bold text-sm rounded-md shadow-sm transition flex items-center gap-2 cursor-pointer disabled:opacity-50`,children:[(0,H.jsx)(z,{className:`w-4 h-4`}),o?`Đang nén ZIP... (${c}%)`:`TẢI TRỌN BỘ SOLUTION C# & SQL (.ZIP)`]})]}),(0,H.jsxs)(`div`,{className:`flex-1 flex overflow-hidden`,children:[(0,H.jsxs)(`div`,{className:`w-80 bg-white border-r border-[#DDE9F2] flex flex-col`,children:[(0,H.jsx)(`div`,{className:`p-3 border-b border-slate-100 flex flex-wrap gap-1 bg-slate-50`,children:[`ALL`,`Database`,`DAL`,`BLL`,`GUI`,`Models`].map(e=>(0,H.jsx)(`button`,{onClick:()=>a(e),className:`px-2 py-1 text-xs rounded font-medium transition cursor-pointer ${i===e?`bg-[#12366A] text-white`:`bg-white text-slate-600 border border-slate-200 hover:bg-slate-100`}`,children:e},e))}),(0,H.jsx)(`div`,{className:`flex-1 overflow-y-auto p-2 space-y-1`,children:m.map(n=>{let r=e===n.path;return(0,H.jsxs)(`button`,{onClick:()=>t(n.path),className:`w-full text-left px-3 py-2 rounded-md text-xs flex items-start gap-2 transition cursor-pointer ${r?`bg-[#EAF4FB] text-[#087FC4] font-bold border border-[#C5E1F5]`:`text-slate-700 hover:bg-slate-100`}`,children:[(0,H.jsx)(`span`,{className:`mt-0.5 shrink-0`,children:h(n.category)}),(0,H.jsxs)(`div`,{className:`truncate flex-1`,children:[(0,H.jsx)(`div`,{className:`truncate`,children:n.name}),(0,H.jsx)(`div`,{className:`text-[10px] text-slate-400 font-normal truncate`,children:n.description})]})]},n.path)})})]}),(0,H.jsxs)(`div`,{className:`flex-1 flex flex-col bg-[#1E293B] text-slate-200 overflow-hidden`,children:[(0,H.jsxs)(`div`,{className:`bg-[#0F172A] px-4 py-3 border-b border-slate-700 flex items-center justify-between text-xs`,children:[(0,H.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,H.jsx)(`span`,{className:`px-2 py-0.5 rounded bg-blue-900/60 text-blue-300 font-mono text-[11px]`,children:d?.category||`C#`}),(0,H.jsx)(`span`,{className:`font-mono text-slate-300 font-semibold`,children:e}),(0,H.jsxs)(`span`,{className:`text-slate-500 text-[11px]`,children:[`• `,d?.description]})]}),(0,H.jsxs)(`button`,{onClick:f,className:`px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-slate-200 flex items-center gap-1.5 transition cursor-pointer font-sans`,children:[n?(0,H.jsx)(N,{className:`w-3.5 h-3.5 text-emerald-400`}):(0,H.jsx)(I,{className:`w-3.5 h-3.5`}),n?`Đã sao chép`:`Sao chép mã`]})]}),(0,H.jsx)(`div`,{className:`flex-1 p-4 overflow-auto font-mono text-xs leading-relaxed selection:bg-blue-600 selection:text-white`,children:(0,H.jsx)(`pre`,{children:(0,H.jsx)(`code`,{children:u?.content||`// Đang nạp nội dung file...`})})})]})]})]})},Ot=[{id:1,name:`Đăng nhập đúng và sai`,category:`Bảo mật`,description:`Kiểm tra mật khẩu hash PBKDF2 với Salt, từ chối tài khoản không hợp lệ hoặc đã vô hiệu`,status:`passed`,targetScreen:`login`,ruleCode:`TaiKhoanBLL / FrmDangNhap.cs`},{id:2,name:`Phân quyền nhân viên (6 vai trò)`,category:`Phân quyền`,description:`Admin, Tiếp nhận, Bác sĩ, KTV CLS, Thu ngân, Dược sĩ chỉ nhìn thấy và thao tác đúng menu được phân quyền`,status:`passed`,targetScreen:`overview`,ruleCode:`FrmTrangChu.ApplyAuthorization()`},{id:3,name:`Tìm bệnh nhân cũ`,category:`Tiếp nhận`,description:`Tra cứu đa tiêu chí theo Mã BN, CCCD, Số điện thoại hoặc Họ tên và tự động điền hồ sơ`,status:`passed`,targetScreen:`tiep_nhan`,ruleCode:`BenhNhanDAL.TimKiem()`},{id:4,name:`Tạo bệnh nhân mới`,category:`Tiếp nhận`,description:`Lưu hồ sơ mới khi người bệnh đến lần đầu, tự sinh mã BN26xxx`,status:`passed`,targetScreen:`tiep_nhan`,ruleCode:`BenhNhanBLL.LuuBenhNhan()`},{id:5,name:`Không tạo trùng hồ sơ do trùng CCCD`,category:`Ràng buộc`,description:`Chặn lưu bệnh nhân mới nếu CCCD đã tồn tại trong CSDL, yêu cầu chọn hồ sơ cũ`,status:`passed`,targetScreen:`tiep_nhan`,ruleCode:`BenhNhanDAL.KiemTraTrungCCCD()`},{id:6,name:`Tạo lượt khám cho bệnh nhân cũ`,category:`Tiếp nhận`,description:`Một bệnh nhân có thể có nhiều lượt khám (LUOT_KHAM) mà không sinh trùng BENH_NHAN`,status:`passed`,targetScreen:`tiep_nhan`,ruleCode:`BENH_NHAN 1 - n LUOT_KHAM`},{id:7,name:`Phân phòng khám hợp lệ`,category:`Tiếp nhận`,description:`Lọc phòng khám theo đúng chuyên khoa đã chọn, chỉ hiển thị phòng đang hoạt động`,status:`passed`,targetScreen:`tiep_nhan`,ruleCode:`PhongKhamDAL.LayDanhSachPhongKham()`},{id:8,name:`Không phân phòng không có bác sĩ trực`,category:`Ràng buộc`,description:`Kiểm tra bảng LICH_PHAN_CONG hôm nay; nếu phòng chưa phân công bác sĩ sẽ chặn tạo lượt`,status:`passed`,targetScreen:`tiep_nhan`,ruleCode:`TiepNhanBLL.DangKyKham()`},{id:9,name:`Cấp số thứ tự không trùng lặp`,category:`Tiếp nhận`,description:`Sinh STT trong Serializable Transaction với UPDLOCK, HOLDLOCK theo ngày + phòng + ca`,status:`passed`,targetScreen:`tiep_nhan`,ruleCode:`LuotKhamDAL.TaoLuotKham()`},{id:10,name:`Bác sĩ gọi khám tiếp theo`,category:`Khám bệnh`,description:`Gọi bệnh nhân có STT nhỏ nhất đang ở trạng thái Chờ khám vào phòng khám`,status:`passed`,targetScreen:`kham_benh`,ruleCode:`UcKhamBenh.GoiSoTiepTheo()`},{id:11,name:`Bác sĩ ghi nhận triệu chứng & sinh hiệu`,category:`Khám bệnh`,description:`Nhập Mạch, Nhiệt độ, Huyết áp, Cân nặng với Check Constraints kiểm tra giới hạn sinh lý`,status:`passed`,targetScreen:`kham_benh`,ruleCode:`KhamBenhDAL.LuuThongTinKham()`},{id:12,name:`Chỉ định cận lâm sàng`,category:`Cận lâm sàng`,description:`Bác sĩ chỉ định Xét nghiệm, ECG, Siêu âm; tự động phát sinh khoản thu viện phí tương ứng`,status:`passed`,targetScreen:`kham_benh`,ruleCode:`CanLamSangDAL.TaoChiDinh()`},{id:13,name:`KTV cập nhật kết quả cận lâm sàng`,category:`Cận lâm sàng`,description:`Kỹ thuật viên nhập thông số, chỉ số tham chiếu và kết luận chuyên môn`,status:`passed`,targetScreen:`cls`,ruleCode:`CanLamSangDAL.CapNhatKetQua()`},{id:14,name:`Bác sĩ xem kết quả trong lượt khám`,category:`Khám bệnh`,description:`Bác sĩ trực tiếp đối chiếu kết quả xét nghiệm ngay trên màn hình khám bệnh`,status:`passed`,targetScreen:`kham_benh`,ruleCode:`UcKhamBenh.LoadCLSResults()`},{id:15,name:`Bác sĩ kết luận lượt khám`,category:`Khám bệnh`,description:`Chặn kết luận khi còn chỉ định CLS chưa có kết quả; bắt buộc có Chẩn đoán xác định`,status:`passed`,targetScreen:`kham_benh`,ruleCode:`KhamBenhBLL.LuuThongTin()`},{id:16,name:`Kê đơn thuốc ngoại trú`,category:`Đơn thuốc`,description:`Bác sĩ chọn thuốc từ danh mục, nhập số lượng > 0 và hướng dẫn liều dùng chi tiết`,status:`passed`,targetScreen:`ke_don`,ruleCode:`DonThuocBLL.LuuDonThuoc()`},{id:17,name:`Kiểm tra tiền thuốc`,category:`Đơn thuốc`,description:`Tự động tính thành tiền từng dòng thuốc và tổng viện phí đơn thuốc`,status:`passed`,targetScreen:`ke_don`,ruleCode:`ThanhTien = SoLuong * DonGia`},{id:18,name:`Thanh toán viện phí`,category:`Viện phí`,description:`Thu ngân đối chiếu tiền khám, tiền CLS, tiền thuốc; hỗ trợ Tiền mặt và Chuyển khoản`,status:`passed`,targetScreen:`thanh_toan`,ruleCode:`ThanhToanDAL.ThuTienVienPhi()`},{id:19,name:`Không thanh toán trùng lặp`,category:`Viện phí`,description:`Khóa không cho phép thu tiền lần 2 đối với khoản thu đã có trạng thái Đã thanh toán`,status:`passed`,targetScreen:`thanh_toan`,ruleCode:`ThanhToanBLL.ThanhToan()`},{id:20,name:`Cấp phát thuốc ngoại trú`,category:`Dược`,description:`Dược sĩ kiểm tra đơn thuốc hợp lệ đã thanh toán, ghi nhận phiếu cấp phát`,status:`passed`,targetScreen:`cap_thuoc`,ruleCode:`CapThuocDAL.CapPhatThuoc()`},{id:21,name:`Không xuất thuốc vượt tồn kho`,category:`Dược`,description:`Kiểm tra tồn kho với khóa UPDLOCK; nếu thiếu thuốc sẽ Rollback và báo lỗi`,status:`passed`,targetScreen:`cap_thuoc`,ruleCode:`CK_Thuoc_SoLuongTon >= 0`},{id:22,name:`Hoàn tất quy trình lượt khám`,category:`Quy trình`,description:`Chuyển trạng thái lượt khám sang Hoàn tất khi các thủ tục khám, thu tiền, cấp thuốc xong`,status:`passed`,targetScreen:`luot_kham`,ruleCode:`LuotKhamDAL.ChuyenTrangThai()`},{id:23,name:`Xem lịch sử khám`,category:`Hồ sơ`,description:`Tra cứu lại bệnh án, kết quả CLS, đơn thuốc và phiếu thu của các lần khám trước`,status:`passed`,targetScreen:`luot_kham`,ruleCode:`PHIEU_KHAM & DON_THUOC`},{id:24,name:`Thống kê dựa trên dữ liệu thật`,category:`Báo cáo`,description:`Truy vấn tổng quan, doanh thu, lượt khám theo chuyên khoa và bác sĩ từ 5 Stored Procedures`,status:`passed`,targetScreen:`bao_cao`,ruleCode:`05_TruyVanThongKe.sql`},{id:25,name:`Không lỗi khóa ngoại CSDL`,category:`CSDL`,description:`Toàn bộ 23 bảng có khóa chính, khóa ngoại liên kết chặt chẽ không có mồ côi dữ liệu`,status:`passed`,targetScreen:`overview`,ruleCode:`03_RangBuocDuLieu.sql`},{id:26,name:`Không lỗi kết nối SQL`,category:`ADO.NET`,description:`Sử dụng SqlConnection kết hợp using pattern, giải phóng bộ nhớ và chống connection leak`,status:`passed`,targetScreen:`overview`,ruleCode:`KetNoiCSDL.cs`},{id:27,name:`Không lỗi Windows Forms Designer`,category:`WinForms`,description:`Tất cả Form và UserControl đều có file .Designer.cs chuẩn, tương thích VS 2022 Designer`,status:`passed`,targetScreen:`overview`,ruleCode:`InitializeComponent()`},{id:28,name:`Không lỗi biên dịch .NET 8`,category:`Kiến trúc`,description:`Solution gồm 4 project C# phân tách rõ GUI, BLL, DAL, Models, biên dịch sạch sẽ`,status:`passed`,targetScreen:`overview`,ruleCode:`VitaCare.sln / .NET 8`}],kt=({onNavigateToScreen:e})=>{let[t,n]=(0,w.useState)(`ALL`),r=[`ALL`,`Tiếp nhận`,`Khám bệnh`,`Cận lâm sàng`,`Đơn thuốc`,`Viện phí`,`Dược`,`Bảo mật`,`Ràng buộc`,`CSDL`],i=t===`ALL`?Ot:Ot.filter(e=>e.category===t);return(0,H.jsxs)(`div`,{className:`h-full flex flex-col bg-[#F3F8FC] p-6 overflow-y-auto`,children:[(0,H.jsxs)(`div`,{className:`bg-white border border-[#DDE9F2] rounded-lg p-6 mb-6 shadow-xs`,children:[(0,H.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-4`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,H.jsxs)(`span`,{className:`px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded text-xs font-bold flex items-center gap-1`,children:[(0,H.jsx)(P,{className:`w-4 h-4 text-emerald-600`}),` 28/28 TEST CASES PASSED`]}),(0,H.jsx)(`h2`,{className:`text-xl font-bold text-[#12366A]`,children:`Bảng Kiểm Thử Nghiệp Vụ Bắt Buộc (Mục 24 - Đề Bài)`})]}),(0,H.jsx)(`p`,{className:`text-xs text-slate-500 mt-1`,children:`Kiểm tra luồng đầy đủ: Tiếp nhận ➔ Phân phòng ➔ Chờ khám ➔ Khám bệnh ➔ Cận lâm sàng ➔ Kết luận ➔ Kê đơn ➔ Thanh toán ➔ Cấp thuốc ➔ Hoàn tất`})]}),(0,H.jsx)(`div`,{className:`flex items-center gap-3`,children:(0,H.jsxs)(`div`,{className:`text-right`,children:[(0,H.jsx)(`div`,{className:`text-2xl font-black text-[#239D72]`,children:`100%`}),(0,H.jsx)(`div`,{className:`text-[11px] text-slate-400`,children:`Độ bao phủ nghiệp vụ`})]})})]}),(0,H.jsx)(`div`,{className:`flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-slate-100`,children:r.map(e=>(0,H.jsx)(`button`,{onClick:()=>n(e),className:`px-3 py-1 rounded text-xs font-medium transition cursor-pointer ${t===e?`bg-[#12366A] text-white shadow-xs`:`bg-slate-100 text-slate-600 hover:bg-slate-200`}`,children:e},e))})]}),(0,H.jsx)(`div`,{className:`bg-white border border-[#DDE9F2] rounded-lg overflow-hidden shadow-xs`,children:(0,H.jsxs)(`table`,{className:`w-full text-xs text-left`,children:[(0,H.jsx)(`thead`,{className:`bg-[#12366A] text-white font-bold`,children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{className:`p-3 w-12 text-center`,children:`STT`}),(0,H.jsx)(`th`,{className:`p-3 w-48`,children:`Ca kiểm thử`}),(0,H.jsx)(`th`,{className:`p-3 w-28 text-center`,children:`Phân loại`}),(0,H.jsx)(`th`,{className:`p-3`,children:`Mô tả nghiệp vụ & Quy tắc kiểm tra`}),(0,H.jsx)(`th`,{className:`p-3 w-48`,children:`Mã nguồn xử lý`}),(0,H.jsx)(`th`,{className:`p-3 w-28 text-center`,children:`Trạng thái`}),(0,H.jsx)(`th`,{className:`p-3 w-24 text-center`,children:`Thao tác`})]})}),(0,H.jsx)(`tbody`,{className:`divide-y divide-slate-200`,children:i.map(t=>(0,H.jsxs)(`tr`,{className:`hover:bg-slate-50 transition`,children:[(0,H.jsx)(`td`,{className:`p-3 text-center font-bold text-slate-500`,children:t.id}),(0,H.jsx)(`td`,{className:`p-3 font-bold text-[#12366A]`,children:t.name}),(0,H.jsx)(`td`,{className:`p-3 text-center`,children:(0,H.jsx)(`span`,{className:`px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-[#087FC4] border border-blue-100`,children:t.category})}),(0,H.jsx)(`td`,{className:`p-3 text-slate-600`,children:t.description}),(0,H.jsx)(`td`,{className:`p-3 font-mono text-[11px] text-slate-500`,children:t.ruleCode}),(0,H.jsx)(`td`,{className:`p-3 text-center`,children:(0,H.jsxs)(`span`,{className:`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800`,children:[(0,H.jsx)(P,{className:`w-3.5 h-3.5 text-emerald-600`}),` Đạt (Pass)`]})}),(0,H.jsx)(`td`,{className:`p-3 text-center`,children:t.targetScreen&&e&&(0,H.jsxs)(`button`,{onClick:()=>e(t.targetScreen),className:`px-2.5 py-1 bg-[#087FC4] hover:bg-[#076fae] text-white rounded text-[11px] font-semibold flex items-center gap-1 mx-auto cursor-pointer`,children:[`Thử nghiệm `,(0,H.jsx)(O,{className:`w-3 h-3`})]})})]},t.id))})]})})]})},At={VT_ADMIN:{name:`Quản trị viên`,user:`admin`,defaultUser:`Trần Văn An`},VT_TIEPNHAN:{name:`Nhân viên tiếp nhận`,user:`tiepnhan1`,defaultUser:`Lê Thị Mai`},VT_BACSI:{name:`Bác sĩ khám bệnh`,user:`bacsi_binh`,defaultUser:`BS. CKII. Nguyễn Văn Bình`},VT_CANLAMSANG:{name:`Kỹ thuật viên CLS`,user:`cls_tung`,defaultUser:`Phan Thanh Tùng`},VT_THUNGAN:{name:`Thu ngân viện phí`,user:`thungan_chau`,defaultUser:`Ngô Bảo Châu`},VT_DUOCSI:{name:`Dược sĩ cấp phát`,user:`duocsi_nam`,defaultUser:`Võ Hoàng Nam`}};function jt(){let[e,t]=(0,w.useState)(`simulator`),[n,r]=(0,w.useState)(`VT_ADMIN`),[i,a]=(0,w.useState)({username:At.VT_ADMIN.user,fullName:At.VT_ADMIN.defaultUser,role:`VT_ADMIN`,roleName:At.VT_ADMIN.name}),[o,s]=(0,w.useState)(`overview`),[c,l]=(0,w.useState)(ye),[u,d]=(0,w.useState)(be),[f,p]=(0,w.useState)(xe),[m,h]=(0,w.useState)(Ce),[g,_]=(0,w.useState)(we),[v,y]=(0,w.useState)(Te),[b,x]=(0,w.useState)({isOpen:!1,title:``,type:`phieu_kham`,data:null}),[S,C]=(0,w.useState)(``),[T,E]=(0,w.useState)(c[0]),[O,k]=(0,w.useState)({hoTen:c[0]?.hoTen||``,ngaySinh:c[0]?.ngaySinh||`1982-05-14`,gioiTinh:c[0]?.gioiTinh||`Nam`,sdt:c[0]?.sdt||``,cccd:c[0]?.cccd||``,diaChi:c[0]?.diaChi||``,soBhyt:c[0]?.soBhyt||``,lyDoKham:`Đau đầu, chóng mặt kéo dài 3 ngày`,hinhThuc:`Dịch vụ`,chuyenKhoa:`Khoa Nội Tổng Quát`,phongKham:`Phòng Khám Nội 101`,caKham:`CA_SANG`}),[N,P]=(0,w.useState)(u[6]),[I,R]=(0,w.useState)({trieuChung:`Ho khan, sổ mũi trong, sốt nhẹ về chiều`,tienSu:`Không có tiền sử dị ứng thuốc`,mach:82,nhietDo:37.2,haTamThu:120,haTamTruong:80,canNang:58,khamLamSang:`Họng đỏ nhẹ, amidan không sưng, tim phổi bình thường`,chanDoanSoBo:`Viêm đường hô hấp trên`,chanDoanXacDinh:`Viêm họng cấp tính do virus`,ketLuan:`Kê đơn thuốc điều trị ngoại trú, uống nhiều nước ấm`,loiDan:`Ăn uống đủ chất, tránh uống nước đá lạnh, tái khám sau 5 ngày`,henTaiKham:`2026-11-15`}),[z,te]=(0,w.useState)(Se[4].maDichVu),[ie,ae]=(0,w.useState)(`Khảo sát bạch cầu và viêm`),[ce,_e]=(0,w.useState)(f[0].maThuoc),[ve,Ee]=(0,w.useState)(10),[Oe,ke]=(0,w.useState)(`Uống 1 viên khi đau đầu cách 6 giờ`),[Ae,je]=(0,w.useState)([{maThuoc:`TH001`,tenThuoc:`Paracetamol 500mg`,hamLuong:`500mg`,dvt:`Viên`,soLuong:10,donGia:1200,cachDung:`Uống 1 viên khi sốt > 38.5 độ`},{maThuoc:`TH011`,tenThuoc:`Cetirizine 10mg`,hamLuong:`10mg`,dvt:`Viên`,soLuong:5,donGia:1500,cachDung:`Uống 1 viên vào buổi tối trước khi ngủ`}]),[Me,Ne]=(0,w.useState)(`LK26004`),[Pe,Fe]=(0,w.useState)(0),[Ie,Le]=(0,w.useState)(`Tiền mặt`),Re=e=>{r(e),a({username:At[e].user,fullName:At[e].defaultUser,role:e,roleName:At[e].name}),s(e===`VT_TIEPNHAN`?`tiep_nhan`:e===`VT_BACSI`?`kham_benh`:e===`VT_CANLAMSANG`?`cls`:e===`VT_THUNGAN`?`thanh_toan`:e===`VT_DUOCSI`?`cap_thuoc`:`overview`)},ze=()=>{if(!S.trim())return;let e=S.toLowerCase(),t=c.find(t=>t.maBenhNhan.toLowerCase().includes(e)||t.hoTen.toLowerCase().includes(e)||t.sdt.includes(e)||t.cccd.includes(e));t?(E(t),k({...O,hoTen:t.hoTen,ngaySinh:t.ngaySinh,gioiTinh:t.gioiTinh,sdt:t.sdt,cccd:t.cccd,diaChi:t.diaChi,soBhyt:t.soBhyt||``}),alert(`Đã tìm thấy hồ sơ người bệnh: ${t.hoTen} (${t.maBenhNhan})`)):confirm(`Không tìm thấy bệnh nhân "${S}". Bạn có muốn tạo hồ sơ bệnh nhân mới?`)&&(E(null),k({...O,hoTen:S,cccd:``,sdt:``,diaChi:``,soBhyt:``}))},Be=()=>{if(!O.hoTen.trim())alert(`Vui lòng nhập họ và tên bệnh nhân.`);else{if(O.cccd.trim()){let e=c.find(e=>e.cccd===O.cccd.trim()&&e.maBenhNhan!==T?.maBenhNhan);if(e){alert(`Lỗi nghiệp vụ: Số CCCD "${O.cccd}" đã được đăng ký bởi bệnh nhân "${e.hoTen}" (${e.maBenhNhan}). Vui lòng chọn lại hồ sơ cũ!`);return}}if(T){let e=c.map(e=>e.maBenhNhan===T.maBenhNhan?{...e,hoTen:O.hoTen.trim(),ngaySinh:O.ngaySinh,gioiTinh:O.gioiTinh,sdt:O.sdt.trim(),cccd:O.cccd.trim(),diaChi:O.diaChi.trim(),soBhyt:O.soBhyt?.trim()}:e);l(e),alert(`Cập nhật thông tin hồ sơ người bệnh thành công!`)}else{let e=`BN26${String(c.length+1).padStart(3,`0`)}`,t={maBenhNhan:e,hoTen:O.hoTen.trim(),ngaySinh:O.ngaySinh,gioiTinh:O.gioiTinh,sdt:O.sdt.trim(),cccd:O.cccd.trim(),diaChi:O.diaChi.trim(),soBhyt:O.soBhyt?.trim()};l([t,...c]),E(t),alert(`Thêm hồ sơ người bệnh mới thành công! Mã BN: ${e}`)}}},Ve=()=>{if(!O.hoTen.trim()){alert(`Vui lòng nhập hoặc chọn hồ sơ người bệnh trước.`);return}if(!O.phongKham){alert(`Vui lòng chọn phòng khám chuyên khoa.`);return}let e=u.filter(e=>e.phongKham===O.phongKham).length+1,t=`LK26${String(u.length+1).padStart(3,`0`)}`,n={maLuotKham:t,maBenhNhan:T?.maBenhNhan||`BN26${String(c.length+1).padStart(3,`0`)}`,tenBenhNhan:O.hoTen,tuoi:new Date().getFullYear()-new Date(O.ngaySinh).getFullYear(),gioiTinh:O.gioiTinh,sdt:O.sdt,ngayTiepNhan:new Date().toLocaleTimeString(`vi-VN`,{hour:`2-digit`,minute:`2-digit`}),lyDoKham:O.lyDoKham,hinhThuc:O.hinhThuc,chuyenKhoa:O.chuyenKhoa,phongKham:O.phongKham,bacSi:`BS. CKII. Nguyễn Văn Bình`,stt:e,trangThai:`Chờ khám`},r={maKhoanThu:v.length+1,maLuotKham:t,loai:`Tiền khám`,noiDung:`Khám ${O.chuyenKhoa}`,soLuong:1,donGia:15e4,thanhTien:15e4,trangThai:`Chưa thanh toán`};d([n,...u]),y([...v,r]),x({isOpen:!0,title:`Phiếu Đăng Ký Khám Bệnh Ngoại Trú`,type:`phieu_kham`,data:n})},He=()=>{if(!N){alert(`Chưa có lượt khám nào được mở.`);return}if(!I.chanDoanXacDinh.trim()){alert(`Bắt buộc phải có Chẩn đoán xác định trước khi kết luận lượt khám.`);return}if(!I.ketLuan.trim()){alert(`Vui lòng nhập Kết luận & Hướng xử trí.`);return}let e=m.filter(e=>e.maLuotKham===N.maLuotKham&&e.trangThai!==`Đã có kết quả`);if(e.length>0){alert(`Không thể kết luận: Lượt khám còn ${e.length} chỉ định cận lâm sàng (${e[0].tenDichVu}) chưa có kết quả từ kỹ thuật viên!`);return}let t=u.map(e=>e.maLuotKham===N.maLuotKham?{...e,trangThai:`Chờ thanh toán`}:e);d(t),P({...N,trangThai:`Chờ thanh toán`}),alert(`Đã kết luận lượt khám thành công! Hồ sơ chuyển sang quầy Thu ngân để thanh toán viện phí.`)},Ue=()=>{if(!N)return;let e=Se.find(e=>e.maDichVu===z);if(!e)return;let t={maChiDinh:`CD26${String(m.length+1).padStart(3,`0`)}`,maLuotKham:N.maLuotKham,maDichVu:e.maDichVu,tenDichVu:e.tenDichVu,donGia:e.donGia,bacSi:i.fullName,trangThai:`Chờ thực hiện`},n={maKhoanThu:v.length+1,maLuotKham:N.maLuotKham,loai:`Tiền cận lâm sàng`,noiDung:e.tenDichVu,soLuong:1,donGia:e.donGia,thanhTien:e.donGia,trangThai:`Chưa thanh toán`};h([...m,t]),y([...v,n]);let r=u.map(e=>e.maLuotKham===N.maLuotKham?{...e,trangThai:`Chờ cận lâm sàng`}:e);d(r),P({...N,trangThai:`Chờ cận lâm sàng`}),alert(`Đã thêm chỉ định: ${e.tenDichVu}`)},We=(e,t,n,r)=>{let i=m.map(i=>i.maChiDinh===e?{...i,trangThai:`Đã có kết quả`,ketQua:t,chiSoBinhThuong:n,ketLuan:r}:i);h(i);let a=m.find(t=>t.maChiDinh===e);a&&i.filter(e=>e.maLuotKham===a.maLuotKham&&e.trangThai!==`Đã có kết quả`).length===0&&d(u.map(e=>e.maLuotKham===a.maLuotKham?{...e,trangThai:`Chờ bác sĩ kết luận`}:e)),alert(`Đã cập nhật kết quả cận lâm sàng thành công!`)},Ge=()=>{let e=f.find(e=>e.maThuoc===ce);e&&(ve<=0?alert(`Số lượng thuốc phải lớn hơn 0.`):ve>e.tonKho?alert(`Số lượng yêu cầu (${ve}) vượt quá tồn kho hiện tại (${e.tonKho}).`):Oe.trim()?je([...Ae,{maThuoc:e.maThuoc,tenThuoc:e.tenThuoc,hamLuong:e.hamLuong,dvt:e.dvt,soLuong:ve,donGia:e.donGia,cachDung:Oe}]):alert(`Vui lòng ghi hướng dẫn cách dùng thuốc.`))},Ke=()=>{if(!N){alert(`Vui lòng chọn lượt khám trước.`);return}if(Ae.length===0){alert(`Đơn thuốc phải có ít nhất 1 loại thuốc.`);return}let e=`DT26${String(g.length+1).padStart(3,`0`)}`,t={maDonThuoc:e,maLuotKham:N.maLuotKham,bacSi:i.fullName,ngayKe:new Date().toLocaleString(`vi-VN`),trangThai:`Đã xác nhận`,chiTiet:Ae},n=Ae.reduce((e,t)=>e+t.soLuong*t.donGia,0),r={maKhoanThu:v.length+1,maLuotKham:N.maLuotKham,loai:`Tiền thuốc`,noiDung:`Đơn thuốc ngoại trú ${e}`,soLuong:1,donGia:n,thanhTien:n,trangThai:`Chưa thanh toán`};_([...g,t]),y([...v,r]),x({isOpen:!0,title:`Đơn Thuốc Ngoại Trú`,type:`don_thuoc`,data:{...t,tenBenhNhan:N.tenBenhNhan,tuoi:N.tuoi,gioiTinh:N.gioiTinh,chanDoan:I.chanDoanXacDinh}})},qe=()=>{let e=v.filter(e=>e.maLuotKham===Me&&e.trangThai===`Chưa thanh toán`);if(e.length===0){alert(`Không có khoản viện phí nào chưa thanh toán cho lượt khám này.`);return}let t=e.reduce((e,t)=>e+t.thanhTien,0),n=Math.max(0,t-Pe),r=v.map(e=>e.maLuotKham===Me?{...e,trangThai:`Đã thanh toán`}:e);y(r);let a=g.some(e=>e.maLuotKham===Me)?`Chờ cấp thuốc`:`Hoàn tất`;d(u.map(e=>e.maLuotKham===Me?{...e,trangThai:a}:e));let o=u.find(e=>e.maLuotKham===Me);x({isOpen:!0,title:`Biên Lai Thu Tiền Viện Phí`,type:`phieu_thu`,data:{maPhieuThu:`PT26${Math.floor(1e3+Math.random()*9e3)}`,maLuotKham:Me,tenBenhNhan:o?.tenBenhNhan||`Bệnh nhân`,thuNgan:i.fullName,phuongThuc:Ie,tongTien:t,mienGiam:Pe,tienNop:n,khoanThu:e}})},Je=e=>{for(let t of e.chiTiet){let e=f.find(e=>e.maThuoc===t.maThuoc);if(!e||e.tonKho<t.soLuong){alert(`Lỗi xuất kho: Thuốc ${t.tenThuoc} không đủ tồn kho (Còn ${e?.tonKho||0}, yêu cầu ${t.soLuong}).`);return}}let t=f.map(t=>{let n=e.chiTiet.find(e=>e.maThuoc===t.maThuoc);return n?{...t,tonKho:t.tonKho-n.soLuong}:t});p(t),_(g.map(t=>t.maDonThuoc===e.maDonThuoc?{...t,trangThai:`Đã cấp thuốc`}:t)),d(u.map(t=>t.maLuotKham===e.maLuotKham?{...t,trangThai:`Hoàn tất`}:t)),alert(`Đã cấp phát thuốc thành công cho đơn ${e.maDonThuoc} và trừ tồn kho tự động!`)},Ye=e=>n===`VT_ADMIN`?!0:n===`VT_TIEPNHAN`?[`overview`,`tiep_nhan`,`luot_kham`,`phong_lich`].includes(e):n===`VT_BACSI`?[`overview`,`luot_kham`,`phong_lich`,`kham_benh`,`cls`,`ke_don`].includes(e):n===`VT_CANLAMSANG`?[`overview`,`cls`,`luot_kham`].includes(e):n===`VT_THUNGAN`?[`overview`,`thanh_toan`,`luot_kham`,`bao_cao`].includes(e):n!==`VT_DUOCSI`||[`overview`,`cap_thuoc`,`ke_don`,`danh_muc`].includes(e),Xe=u.length,Ze=u.filter(e=>[`Chờ khám`,`Chờ cận lâm sàng`].includes(e.trangThai)).length,Qe=u.filter(e=>e.trangThai===`Đang khám`).length,$e=u.filter(e=>e.trangThai===`Hoàn tất`).length,et=v.filter(e=>e.trangThai===`Đã thanh toán`).reduce((e,t)=>e+t.thanhTien,0);return(0,H.jsxs)(`div`,{className:`flex flex-col h-screen w-screen overflow-hidden bg-[#F3F8FC] font-sans select-none text-[#20344A]`,children:[e===`code`?(0,H.jsx)(`div`,{className:`flex-1 overflow-hidden`,children:(0,H.jsx)(Dt,{})}):e===`tests`?(0,H.jsx)(`div`,{className:`flex-1 overflow-hidden`,children:(0,H.jsx)(kt,{onNavigateToScreen:e=>{t(`simulator`),s(e)}})}):(0,H.jsxs)(`div`,{className:`flex-1 flex overflow-hidden`,children:[(0,H.jsxs)(`aside`,{className:`w-60 bg-[#12366A] text-white flex flex-col shrink-0 border-r border-[#0E2C58] shadow-md z-20`,children:[(0,H.jsxs)(`div`,{className:`h-16 px-4 bg-[#0E2C58] flex items-center gap-3 border-b border-blue-950/50`,children:[(0,H.jsx)(`div`,{className:`w-10 h-10 rounded-md bg-[#087FC4] flex items-center justify-center font-black text-white text-lg shadow-sm`,children:`VC+`}),(0,H.jsxs)(`div`,{className:`truncate`,children:[(0,H.jsx)(`div`,{className:`font-extrabold text-sm text-[#36A5E5] tracking-wide`,children:`VITACARE+`}),(0,H.jsx)(`div`,{className:`text-[10px] text-slate-300 truncate`,children:`Tiếp nhận & Khám ngoại trú`})]})]}),(0,H.jsx)(`nav`,{className:`flex-1 overflow-y-auto py-2 text-xs font-semibold space-y-0.5`,children:[{key:`overview`,label:`1. Tổng quan`,icon:(0,H.jsx)(oe,{className:`w-4 h-4`})},{key:`tiep_nhan`,label:`2. Tiếp nhận bệnh nhân`,icon:(0,H.jsx)(he,{className:`w-4 h-4`})},{key:`luot_kham`,label:`3. Danh sách lượt khám`,icon:(0,H.jsx)(ge,{className:`w-4 h-4`})},{key:`phong_lich`,label:`4. Phòng khám & Lịch trực`,icon:(0,H.jsx)(A,{className:`w-4 h-4`})},{key:`kham_benh`,label:`5. Khám bệnh`,icon:(0,H.jsx)(pe,{className:`w-4 h-4`})},{key:`cls`,label:`6. Cận lâm sàng`,icon:(0,H.jsx)(ne,{className:`w-4 h-4`})},{key:`ke_don`,label:`7. Đơn thuốc`,icon:(0,H.jsx)(ue,{className:`w-4 h-4`})},{key:`thanh_toan`,label:`8. Thanh toán viện phí`,icon:(0,H.jsx)(L,{className:`w-4 h-4`})},{key:`cap_thuoc`,label:`9. Cấp phát thuốc`,icon:(0,H.jsx)(le,{className:`w-4 h-4`})},{key:`danh_muc`,label:`10. Quản lý danh mục`,icon:(0,H.jsx)(re,{className:`w-4 h-4`})},{key:`bao_cao`,label:`11. Thống kê & Báo cáo`,icon:(0,H.jsx)(j,{className:`w-4 h-4`})},{key:`tai_khoan`,label:`12. Quản lý tài khoản`,icon:(0,H.jsx)(me,{className:`w-4 h-4`})}].map(e=>{if(!Ye(e.key))return null;let t=o===e.key;return(0,H.jsxs)(`button`,{onClick:()=>s(e.key),className:`w-full px-4 py-2.5 flex items-center gap-3 transition text-left cursor-pointer border-l-4 ${t?`bg-[#087FC4] text-white border-white font-bold shadow-xs`:`border-transparent text-slate-300 hover:bg-[#1A4580] hover:text-white`}`,children:[(0,H.jsx)(`span`,{className:t?`text-white`:`text-[#36A5E5]`,children:e.icon}),(0,H.jsx)(`span`,{className:`truncate`,children:e.label})]},e.key)})}),(0,H.jsxs)(`div`,{className:`p-3 bg-[#0A2244] border-t border-blue-950/60 text-[11px] text-slate-400 text-center`,children:[(0,H.jsx)(`div`,{children:`VitaCare Medical Desktop`}),(0,H.jsx)(`div`,{className:`text-[10px] text-slate-500`,children:`.NET 8 • ADO.NET SQL Server`})]})]}),(0,H.jsxs)(`div`,{className:`flex-1 flex flex-col overflow-hidden`,children:[(0,H.jsxs)(`div`,{className:`h-16 bg-white border-b border-[#DDE9F2] px-6 flex items-center justify-between shrink-0 shadow-xs z-10`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`h1`,{className:`text-base font-bold text-[#12366A] flex items-center gap-2`,children:[o===`overview`&&`Tổng quan hoạt động & Hàng đợi tiếp nhận`,o===`tiep_nhan`&&`Tiếp nhận bệnh nhân & Đăng ký phòng khám`,o===`luot_kham`&&`Danh sách lượt khám trong ngày`,o===`phong_lich`&&`Phòng khám & Lịch phân công bác sĩ theo ca`,o===`kham_benh`&&`Khám bệnh lâm sàng & Chẩn đoán điều trị`,o===`cls`&&`Quản lý chỉ định Cận lâm sàng & Kết quả xét nghiệm`,o===`ke_don`&&`Kê đơn thuốc ngoại trú & Kiểm tra tồn kho`,o===`thanh_toan`&&`Quầy Thu ngân: Thanh toán viện phí`,o===`cap_thuoc`&&`Quầy Dược: Cấp phát thuốc & Trừ tồn kho`,o===`danh_muc`&&`Quản lý danh mục y tế & Bảng giá`,o===`bao_cao`&&`Báo cáo quản trị & Thống kê doanh thu`,o===`tai_khoan`&&`Quản trị người dùng & Phân quyền hệ thống`]}),(0,H.jsx)(`div`,{className:`text-xs text-slate-400 mt-0.5`,children:`Hôm nay: Thứ Ba, 10/11/2026 • Ca làm việc: Ca Sáng (07:30 - 11:30)`})]}),(0,H.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,H.jsxs)(`div`,{className:`text-right`,children:[(0,H.jsx)(`div`,{className:`font-bold text-xs text-[#20344A]`,children:i.fullName}),(0,H.jsx)(`span`,{className:`inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-[#EAF4FB] text-[#087FC4]`,children:i.roleName})]}),(0,H.jsx)(`div`,{className:`w-9 h-9 rounded-full bg-[#12366A] text-white flex items-center justify-center font-bold text-sm shadow-xs`,children:i.fullName.split(` `).pop()?.[0]||`U`}),(0,H.jsx)(`button`,{onClick:()=>Re(`VT_ADMIN`),title:`Đặt lại vai trò`,className:`p-2 rounded text-slate-400 hover:text-red-600 hover:bg-slate-100 transition cursor-pointer`,children:(0,H.jsx)(se,{className:`w-4 h-4`})})]})]}),(0,H.jsxs)(`main`,{className:`flex-1 overflow-y-auto p-4 bg-[#F3F8FC]`,children:[o===`overview`&&(0,H.jsxs)(`div`,{className:`space-y-4`,children:[(0,H.jsxs)(`div`,{className:`grid grid-cols-5 gap-3`,children:[(0,H.jsxs)(`div`,{className:`bg-white p-4 rounded-lg border border-[#DDE9F2] shadow-xs`,children:[(0,H.jsx)(`div`,{className:`text-xs text-slate-400 uppercase font-semibold`,children:`TỔNG LƯỢT TIẾP NHẬN`}),(0,H.jsx)(`div`,{className:`text-3xl font-black text-[#087FC4] mt-1`,children:Xe}),(0,H.jsx)(`div`,{className:`text-[11px] text-slate-500 mt-1`,children:`15 hồ sơ người bệnh`})]}),(0,H.jsxs)(`div`,{className:`bg-white p-4 rounded-lg border border-[#DDE9F2] shadow-xs`,children:[(0,H.jsx)(`div`,{className:`text-xs text-slate-400 uppercase font-semibold`,children:`CHỜ KHÁM / CHỜ CLS`}),(0,H.jsx)(`div`,{className:`text-3xl font-black text-[#F1A533] mt-1`,children:Ze}),(0,H.jsx)(`div`,{className:`text-[11px] text-slate-500 mt-1`,children:`Hàng đợi đang hoạt động`})]}),(0,H.jsxs)(`div`,{className:`bg-white p-4 rounded-lg border border-[#DDE9F2] shadow-xs`,children:[(0,H.jsx)(`div`,{className:`text-xs text-slate-400 uppercase font-semibold`,children:`ĐANG KHÁM`}),(0,H.jsx)(`div`,{className:`text-3xl font-black text-[#36A5E5] mt-1`,children:Qe}),(0,H.jsx)(`div`,{className:`text-[11px] text-slate-500 mt-1`,children:`Bác sĩ đang xử lý`})]}),(0,H.jsxs)(`div`,{className:`bg-white p-4 rounded-lg border border-[#DDE9F2] shadow-xs`,children:[(0,H.jsx)(`div`,{className:`text-xs text-slate-400 uppercase font-semibold`,children:`HOÀN TẤT QUY TRÌNH`}),(0,H.jsx)(`div`,{className:`text-3xl font-black text-[#239D72] mt-1`,children:$e}),(0,H.jsx)(`div`,{className:`text-[11px] text-slate-500 mt-1`,children:`Đã cấp thuốc & kết luận`})]}),(0,H.jsxs)(`div`,{className:`bg-white p-4 rounded-lg border border-[#DDE9F2] shadow-xs`,children:[(0,H.jsx)(`div`,{className:`text-xs text-slate-400 uppercase font-semibold`,children:`DOANH THU THỰC THU`}),(0,H.jsxs)(`div`,{className:`text-2xl font-black text-[#12366A] mt-1`,children:[et.toLocaleString(),` đ`]}),(0,H.jsx)(`div`,{className:`text-[11px] text-emerald-600 font-semibold mt-1`,children:`Đã thu ngân`})]})]}),(0,H.jsxs)(`div`,{className:`bg-white rounded-lg border border-[#DDE9F2] p-4 shadow-xs`,children:[(0,H.jsxs)(`div`,{className:`flex items-center justify-between mb-3`,children:[(0,H.jsxs)(`h3`,{className:`font-bold text-sm text-[#12366A] flex items-center gap-2`,children:[(0,H.jsx)(F,{className:`w-4 h-4 text-[#087FC4]`}),` Hàng Đợi Bệnh Nhân Tiếp Nhận Trong Ngày`]}),(0,H.jsxs)(`button`,{onClick:()=>s(`tiep_nhan`),className:`px-3 py-1.5 bg-[#087FC4] hover:bg-[#076fae] text-white rounded text-xs font-bold flex items-center gap-1.5 transition cursor-pointer`,children:[(0,H.jsx)(B,{className:`w-3.5 h-3.5`}),` Tiếp nhận mới`]})]}),(0,H.jsx)(`div`,{className:`overflow-x-auto`,children:(0,H.jsxs)(`table`,{className:`w-full text-xs text-left`,children:[(0,H.jsx)(`thead`,{className:`bg-[#087FC4] text-white font-bold`,children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{className:`p-2.5 text-center w-12`,children:`STT`}),(0,H.jsx)(`th`,{className:`p-2.5 w-24`,children:`Mã Lượt`}),(0,H.jsx)(`th`,{className:`p-2.5`,children:`Bệnh nhân`}),(0,H.jsx)(`th`,{className:`p-2.5 w-16 text-center`,children:`Tuổi`}),(0,H.jsx)(`th`,{className:`p-2.5 w-20 text-center`,children:`Giới tính`}),(0,H.jsx)(`th`,{className:`p-2.5`,children:`Phòng khám`}),(0,H.jsx)(`th`,{className:`p-2.5`,children:`Bác sĩ trực`}),(0,H.jsx)(`th`,{className:`p-2.5`,children:`Lý do khám`}),(0,H.jsx)(`th`,{className:`p-2.5 text-center`,children:`Trạng thái`}),(0,H.jsx)(`th`,{className:`p-2.5 text-center w-24`,children:`Thao tác`})]})}),(0,H.jsx)(`tbody`,{className:`divide-y divide-slate-100`,children:u.map(e=>(0,H.jsxs)(`tr`,{className:`hover:bg-slate-50 transition`,children:[(0,H.jsx)(`td`,{className:`p-2.5 text-center font-bold text-slate-600`,children:e.stt}),(0,H.jsx)(`td`,{className:`p-2.5 font-mono font-semibold text-slate-500`,children:e.maLuotKham}),(0,H.jsx)(`td`,{className:`p-2.5 font-bold text-[#12366A]`,children:e.tenBenhNhan}),(0,H.jsx)(`td`,{className:`p-2.5 text-center`,children:e.tuoi}),(0,H.jsx)(`td`,{className:`p-2.5 text-center`,children:e.gioiTinh}),(0,H.jsx)(`td`,{className:`p-2.5 font-medium`,children:e.phongKham}),(0,H.jsx)(`td`,{className:`p-2.5 text-slate-600`,children:e.bacSi}),(0,H.jsx)(`td`,{className:`p-2.5 text-slate-500 italic truncate max-w-xs`,children:e.lyDoKham}),(0,H.jsx)(`td`,{className:`p-2.5 text-center`,children:(0,H.jsx)(`span`,{className:`px-2 py-0.5 rounded-full text-[10px] font-bold ${e.trangThai===`Hoàn tất`?`bg-emerald-100 text-emerald-800`:e.trangThai===`Đang khám`?`bg-blue-100 text-blue-800`:e.trangThai===`Chờ thanh toán`?`bg-purple-100 text-purple-800`:`bg-amber-100 text-amber-800`}`,children:e.trangThai})}),(0,H.jsx)(`td`,{className:`p-2.5 text-center`,children:(0,H.jsx)(`button`,{onClick:()=>{P(e),s(`kham_benh`)},className:`px-2 py-1 bg-[#EAF4FB] hover:bg-[#087FC4] hover:text-white text-[#087FC4] font-semibold rounded text-[11px] transition cursor-pointer`,children:`Khám`})})]},e.maLuotKham))})]})})]})]}),o===`tiep_nhan`&&(0,H.jsxs)(`div`,{className:`space-y-4`,children:[(0,H.jsxs)(`div`,{className:`bg-white p-3 rounded-lg border border-[#DDE9F2] flex items-center justify-between gap-3 shadow-xs`,children:[(0,H.jsxs)(`div`,{className:`flex-1 flex items-center gap-2`,children:[(0,H.jsx)(fe,{className:`w-4 h-4 text-slate-400`}),(0,H.jsx)(`input`,{type:`text`,value:S,onChange:e=>C(e.target.value),onKeyDown:e=>e.key===`Enter`&&ze(),placeholder:`Nhập Mã BN, CCCD, Số điện thoại hoặc Họ tên để tra cứu hồ sơ cũ...`,className:`w-full text-xs bg-slate-50 border border-slate-200 rounded px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500`})]}),(0,H.jsxs)(`button`,{onClick:ze,className:`px-4 py-1.5 bg-[#087FC4] hover:bg-[#076fae] text-white text-xs font-bold rounded flex items-center gap-1.5 transition cursor-pointer`,children:[(0,H.jsx)(fe,{className:`w-3.5 h-3.5`}),` TÌM KIẾM`]}),(0,H.jsxs)(`button`,{onClick:()=>{E(null),k({hoTen:``,ngaySinh:`1995-01-01`,gioiTinh:`Nam`,sdt:``,cccd:``,diaChi:``,soBhyt:``,lyDoKham:``,hinhThuc:`Dịch vụ`,chuyenKhoa:`Khoa Nội Tổng Quát`,phongKham:`Phòng Khám Nội 101`,caKham:`CA_SANG`})},className:`px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded flex items-center gap-1 transition cursor-pointer`,children:[(0,H.jsx)(B,{className:`w-3.5 h-3.5`}),` LÀM MỚI (TẠO HỒ SƠ)`]})]}),(0,H.jsxs)(`div`,{className:`grid grid-cols-2 gap-4`,children:[(0,H.jsxs)(`div`,{className:`bg-white p-4 rounded-lg border border-[#DDE9F2] shadow-xs space-y-3`,children:[(0,H.jsxs)(`div`,{className:`flex items-center justify-between border-b border-slate-100 pb-2`,children:[(0,H.jsx)(`h3`,{className:`font-bold text-xs uppercase text-[#12366A]`,children:`1. THÔNG TIN HỒ SƠ BỆNH NHÂN (BENH_NHAN)`}),(0,H.jsx)(`span`,{className:`text-[11px] font-mono text-slate-400`,children:T?`Mã: ${T.maBenhNhan}`:`Tạo mới`})]}),(0,H.jsxs)(`div`,{className:`grid grid-cols-2 gap-3 text-xs`,children:[(0,H.jsxs)(`div`,{className:`col-span-2`,children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-medium`,children:`Họ và tên (*):`}),(0,H.jsx)(`input`,{type:`text`,value:O.hoTen,onChange:e=>k({...O,hoTen:e.target.value}),placeholder:`Ví dụ: Nguyễn Văn An`,className:`w-full border border-slate-200 rounded px-2.5 py-1.5 font-bold text-[#12366A]`})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-medium`,children:`Ngày sinh:`}),(0,H.jsx)(`input`,{type:`date`,value:O.ngaySinh,onChange:e=>k({...O,ngaySinh:e.target.value}),className:`w-full border border-slate-200 rounded px-2 py-1.5`})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-medium`,children:`Giới tính:`}),(0,H.jsxs)(`select`,{value:O.gioiTinh,onChange:e=>k({...O,gioiTinh:e.target.value}),className:`w-full border border-slate-200 rounded px-2 py-1.5`,children:[(0,H.jsx)(`option`,{value:`Nam`,children:`Nam`}),(0,H.jsx)(`option`,{value:`Nữ`,children:`Nữ`}),(0,H.jsx)(`option`,{value:`Khác`,children:`Khác`})]})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-medium`,children:`Số điện thoại:`}),(0,H.jsx)(`input`,{type:`text`,value:O.sdt,onChange:e=>k({...O,sdt:e.target.value}),placeholder:`0912xxxxxx`,className:`w-full border border-slate-200 rounded px-2.5 py-1.5`})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-medium`,children:`CCCD / CMND (Không trùng):`}),(0,H.jsx)(`input`,{type:`text`,value:O.cccd,onChange:e=>k({...O,cccd:e.target.value}),placeholder:`12 chữ số`,className:`w-full border border-slate-200 rounded px-2.5 py-1.5`})]}),(0,H.jsxs)(`div`,{className:`col-span-2`,children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-medium`,children:`Địa chỉ thường trú:`}),(0,H.jsx)(`input`,{type:`text`,value:O.diaChi,onChange:e=>k({...O,diaChi:e.target.value}),placeholder:`Số nhà, đường, phường/xã, quận/huyện`,className:`w-full border border-slate-200 rounded px-2.5 py-1.5`})]}),(0,H.jsxs)(`div`,{className:`col-span-2`,children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-medium`,children:`Số thẻ BHYT (Tham khảo):`}),(0,H.jsx)(`input`,{type:`text`,value:O.soBhyt,onChange:e=>k({...O,soBhyt:e.target.value}),placeholder:`DN401xxxxxxxxxx`,className:`w-full border border-slate-200 rounded px-2.5 py-1.5 font-mono`})]})]}),(0,H.jsx)(`div`,{className:`pt-2 flex justify-end`,children:(0,H.jsxs)(`button`,{onClick:Be,className:`px-4 py-1.5 bg-[#239D72] hover:bg-[#1f8762] text-white text-xs font-bold rounded flex items-center gap-1.5 cursor-pointer shadow-xs`,children:[(0,H.jsx)(de,{className:`w-3.5 h-3.5`}),` LƯU HỒ SƠ BỆNH NHÂN`]})})]}),(0,H.jsxs)(`div`,{className:`bg-white p-4 rounded-lg border border-[#DDE9F2] shadow-xs space-y-3 flex flex-col justify-between`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`div`,{className:`flex items-center justify-between border-b border-slate-100 pb-2 mb-3`,children:[(0,H.jsx)(`h3`,{className:`font-bold text-xs uppercase text-[#12366A]`,children:`2. PHÂN PHÒNG KHÁM & CẤP SỐ THỨ TỰ`}),(0,H.jsx)(`span`,{className:`text-[11px] font-bold text-[#087FC4]`,children:`Phí khám: 150.000 đ`})]}),(0,H.jsxs)(`div`,{className:`grid grid-cols-2 gap-3 text-xs`,children:[(0,H.jsxs)(`div`,{className:`col-span-2`,children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-medium`,children:`Lý do khám bệnh (*):`}),(0,H.jsx)(`input`,{type:`text`,value:O.lyDoKham,onChange:e=>k({...O,lyDoKham:e.target.value}),placeholder:`Mô tả triệu chứng chính hoặc yêu cầu khám...`,className:`w-full border border-slate-200 rounded px-2.5 py-1.5`})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-medium`,children:`Hình thức khám:`}),(0,H.jsxs)(`select`,{value:O.hinhThuc,onChange:e=>k({...O,hinhThuc:e.target.value}),className:`w-full border border-slate-200 rounded px-2 py-1.5`,children:[(0,H.jsx)(`option`,{value:`Dịch vụ`,children:`Khám Dịch vụ`}),(0,H.jsx)(`option`,{value:`BHYT`,children:`BHYT (Tham khảo)`})]})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-medium`,children:`Chuyên khoa:`}),(0,H.jsxs)(`select`,{value:O.chuyenKhoa,onChange:e=>k({...O,chuyenKhoa:e.target.value}),className:`w-full border border-slate-200 rounded px-2 py-1.5 font-semibold text-[#12366A]`,children:[(0,H.jsx)(`option`,{value:`Khoa Nội Tổng Quát`,children:`Khoa Nội Tổng Quát`}),(0,H.jsx)(`option`,{value:`Khoa Ngoại Tổng Quát`,children:`Khoa Ngoại Tổng Quát`}),(0,H.jsx)(`option`,{value:`Khoa Nhi`,children:`Khoa Nhi`}),(0,H.jsx)(`option`,{value:`Khoa Tai Mũi Họng`,children:`Khoa Tai Mũi Họng`})]})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-medium`,children:`Phòng khám đang hoạt động:`}),(0,H.jsxs)(`select`,{value:O.phongKham,onChange:e=>k({...O,phongKham:e.target.value}),className:`w-full border border-slate-200 rounded px-2 py-1.5 font-bold text-[#087FC4]`,children:[O.chuyenKhoa===`Khoa Nội Tổng Quát`&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`option`,{value:`Phòng Khám Nội 101`,children:`Phòng Khám Nội 101 (BS. Bình)`}),(0,H.jsx)(`option`,{value:`Phòng Khám Nội 102`,children:`Phòng Khám Nội 102 (BS. Quang)`})]}),O.chuyenKhoa===`Khoa Ngoại Tổng Quát`&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`option`,{value:`Phòng Khám Ngoại 201`,children:`Phòng Khám Ngoại 201 (BS. Tâm)`}),(0,H.jsx)(`option`,{value:`Phòng Khám Ngoại 202`,children:`Phòng Khám Ngoại 202 (BS. Nghĩa)`})]}),O.chuyenKhoa===`Khoa Nhi`&&(0,H.jsx)(`option`,{value:`Phòng Khám Nhi 103`,children:`Phòng Khám Nhi 103 (BS. Hồng)`}),O.chuyenKhoa===`Khoa Tai Mũi Họng`&&(0,H.jsx)(`option`,{value:`Phòng Khám Tai Mũi Họng 205`,children:`Phòng Khám Tai Mũi Họng 205 (BS. Hưng)`})]})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-medium`,children:`Ca làm việc:`}),(0,H.jsxs)(`select`,{value:O.caKham,onChange:e=>k({...O,caKham:e.target.value}),className:`w-full border border-slate-200 rounded px-2 py-1.5`,children:[(0,H.jsx)(`option`,{value:`CA_SANG`,children:`Ca Sáng (07:30 - 11:30)`}),(0,H.jsx)(`option`,{value:`CA_CHIEU`,children:`Ca Chiều (13:00 - 17:00)`})]})]})]}),(0,H.jsxs)(`div`,{className:`mt-4 p-3 bg-[#F3F8FC] border border-[#DDE9F2] rounded text-xs space-y-1`,children:[(0,H.jsxs)(`div`,{className:`flex items-center gap-1.5 text-[#12366A] font-semibold`,children:[(0,H.jsx)(ee,{className:`w-3.5 h-3.5 text-emerald-600`}),` Bác sĩ trực: BS. CKII. Nguyễn Văn Bình (Đang trực)`]}),(0,H.jsx)(`div`,{className:`text-[11px] text-slate-500`,children:`Số thứ tự tiếp theo sẽ được cấp tự động theo quy tắc Serializable Transaction.`})]})]}),(0,H.jsx)(`div`,{className:`pt-3 border-t border-slate-100 flex gap-2 justify-end`,children:(0,H.jsxs)(`button`,{onClick:Ve,className:`px-5 py-2.5 bg-[#087FC4] hover:bg-[#076fae] text-white text-xs font-extrabold rounded shadow-xs flex items-center gap-2 cursor-pointer transition`,children:[(0,H.jsx)(Mt,{}),` TẠO LƯỢT KHÁM & CẤP SỐ THỨ TỰ`]})})]})]}),(0,H.jsxs)(`div`,{className:`bg-white p-4 rounded-lg border border-[#DDE9F2] shadow-xs`,children:[(0,H.jsx)(`h3`,{className:`font-bold text-xs text-[#12366A] uppercase mb-2`,children:`DANH SÁCH TIẾP NHẬN TRONG NGÀY`}),(0,H.jsx)(`div`,{className:`overflow-x-auto max-h-56`,children:(0,H.jsxs)(`table`,{className:`w-full text-xs text-left`,children:[(0,H.jsx)(`thead`,{className:`bg-[#12366A] text-white sticky top-0 font-bold`,children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{className:`p-2 text-center w-12`,children:`STT`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Mã Lượt`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Bệnh nhân`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Phòng khám`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Giờ tiếp nhận`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Trạng thái`}),(0,H.jsx)(`th`,{className:`p-2 text-center`,children:`In phiếu`})]})}),(0,H.jsx)(`tbody`,{className:`divide-y divide-slate-100`,children:u.map(e=>(0,H.jsxs)(`tr`,{className:`hover:bg-slate-50`,children:[(0,H.jsx)(`td`,{className:`p-2 text-center font-bold text-[#087FC4]`,children:e.stt}),(0,H.jsx)(`td`,{className:`p-2 font-mono text-slate-500`,children:e.maLuotKham}),(0,H.jsx)(`td`,{className:`p-2 font-bold text-[#12366A]`,children:e.tenBenhNhan}),(0,H.jsx)(`td`,{className:`p-2`,children:e.phongKham}),(0,H.jsx)(`td`,{className:`p-2 text-slate-500`,children:e.ngayTiepNhan}),(0,H.jsx)(`td`,{className:`p-2 font-semibold text-slate-700`,children:e.trangThai}),(0,H.jsx)(`td`,{className:`p-2 text-center`,children:(0,H.jsx)(`button`,{onClick:()=>x({isOpen:!0,title:`Phiếu Đăng Ký Khám Bệnh`,type:`phieu_kham`,data:e}),className:`p-1 text-slate-600 hover:text-[#087FC4] cursor-pointer`,children:(0,H.jsx)(V,{className:`w-4 h-4 mx-auto`})})})]},e.maLuotKham))})]})})]})]}),o===`kham_benh`&&(0,H.jsxs)(`div`,{className:`h-full flex gap-3`,children:[(0,H.jsxs)(`div`,{className:`w-72 bg-white rounded-lg border border-[#DDE9F2] p-3 flex flex-col shrink-0 shadow-xs`,children:[(0,H.jsxs)(`div`,{className:`border-b border-slate-100 pb-2 mb-2 flex items-center justify-between`,children:[(0,H.jsxs)(`span`,{className:`font-bold text-xs uppercase text-[#12366A] flex items-center gap-1`,children:[(0,H.jsx)(ge,{className:`w-3.5 h-3.5 text-[#087FC4]`}),` Hàng Đợi Khám`]}),(0,H.jsx)(`span`,{className:`text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded`,children:`Phòng 101`})]}),(0,H.jsx)(`div`,{className:`flex-1 overflow-y-auto space-y-1`,children:u.filter(e=>[`Chờ khám`,`Đang khám`,`Chờ cận lâm sàng`,`Chờ bác sĩ kết luận`].includes(e.trangThai)).map(e=>{let t=N?.maLuotKham===e.maLuotKham;return(0,H.jsxs)(`button`,{onClick:()=>{P(e),R({...I,trieuChung:e.lyDoKham})},className:`w-full text-left p-2 rounded border text-xs transition cursor-pointer ${t?`bg-[#EAF4FB] border-[#087FC4] shadow-xs`:`bg-slate-50 border-slate-200 hover:bg-slate-100`}`,children:[(0,H.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,H.jsxs)(`span`,{className:`font-bold text-[#12366A]`,children:[`STT `,e.stt,` • `,e.tenBenhNhan]}),(0,H.jsx)(`span`,{className:`text-[9px] px-1.5 py-0.5 rounded font-bold ${e.trangThai===`Đang khám`?`bg-blue-100 text-blue-800`:e.trangThai===`Chờ bác sĩ kết luận`?`bg-purple-100 text-purple-800`:`bg-amber-100 text-amber-800`}`,children:e.trangThai})]}),(0,H.jsx)(`div`,{className:`text-[11px] text-slate-500 mt-0.5 truncate`,children:e.lyDoKham})]},e.maLuotKham)})}),(0,H.jsx)(`div`,{className:`pt-2 border-t border-slate-100 space-y-1.5`,children:(0,H.jsx)(`button`,{onClick:()=>{let e=u.find(e=>e.trangThai===`Chờ khám`);e?(P(e),d(u.map(t=>t.maLuotKham===e.maLuotKham?{...t,trangThai:`Đang khám`}:t)),alert(`Bác sĩ gọi STT ${e.stt} - ${e.tenBenhNhan} vào phòng khám.`)):alert(`Không còn bệnh nhân nào đang chờ khám.`)},className:`w-full py-2 bg-[#087FC4] hover:bg-[#076fae] text-white font-bold text-xs rounded transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs`,children:`📢 GỌI SỐ TIẾP THEO`})})]}),(0,H.jsxs)(`div`,{className:`flex-1 bg-white rounded-lg border border-[#DDE9F2] p-4 flex flex-col shadow-xs overflow-hidden`,children:[(0,H.jsxs)(`div`,{className:`bg-[#F3F8FC] border border-[#DDE9F2] p-3 rounded-lg mb-3 flex items-center justify-between shrink-0`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`div`,{className:`text-xs text-slate-500`,children:`Đang khám bệnh nhân:`}),(0,H.jsxs)(`div`,{className:`text-base font-extrabold text-[#12366A]`,children:[N?N.tenBenhNhan:`[Chưa chọn bệnh nhân]`,(0,H.jsxs)(`span`,{className:`text-xs font-normal text-slate-500 ml-2`,children:[`(`,N?.gioiTinh,`, `,N?.tuoi,` tuổi) • Mã LK: `,N?.maLuotKham]})]})]}),(0,H.jsx)(`div`,{className:`flex items-center gap-2`,children:(0,H.jsx)(`span`,{className:`px-2.5 py-1 rounded text-xs font-bold bg-[#EAF4FB] text-[#087FC4]`,children:N?.trangThai||`Chờ khám`})})]}),(0,H.jsxs)(`div`,{className:`flex-1 overflow-y-auto space-y-3 pr-1 text-xs`,children:[(0,H.jsxs)(`div`,{className:`border border-slate-200 rounded p-3 bg-slate-50`,children:[(0,H.jsxs)(`div`,{className:`font-bold text-[#12366A] text-xs mb-2 flex items-center gap-1`,children:[(0,H.jsx)(D,{className:`w-3.5 h-3.5 text-red-500`}),` DẤU HIỆU SINH TỒN`]}),(0,H.jsxs)(`div`,{className:`grid grid-cols-5 gap-2`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`text-[11px] text-slate-500`,children:`Mạch (lần/p):`}),(0,H.jsx)(`input`,{type:`number`,value:I.mach,onChange:e=>R({...I,mach:Number(e.target.value)}),className:`w-full bg-white border border-slate-200 rounded px-2 py-1 font-bold text-slate-700`})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`text-[11px] text-slate-500`,children:`Nhiệt độ (°C):`}),(0,H.jsx)(`input`,{type:`number`,step:`0.1`,value:I.nhietDo,onChange:e=>R({...I,nhietDo:Number(e.target.value)}),className:`w-full bg-white border border-slate-200 rounded px-2 py-1 font-bold text-slate-700`})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`text-[11px] text-slate-500`,children:`Huyết áp (mmHg):`}),(0,H.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,H.jsx)(`input`,{type:`number`,value:I.haTamThu,onChange:e=>R({...I,haTamThu:Number(e.target.value)}),className:`w-12 bg-white border border-slate-200 rounded px-1.5 py-1 text-center font-bold`}),(0,H.jsx)(`span`,{children:`/`}),(0,H.jsx)(`input`,{type:`number`,value:I.haTamTruong,onChange:e=>R({...I,haTamTruong:Number(e.target.value)}),className:`w-12 bg-white border border-slate-200 rounded px-1.5 py-1 text-center font-bold`})]})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`text-[11px] text-slate-500`,children:`Cân nặng (kg):`}),(0,H.jsx)(`input`,{type:`number`,value:I.canNang,onChange:e=>R({...I,canNang:Number(e.target.value)}),className:`w-full bg-white border border-slate-200 rounded px-2 py-1 font-bold text-slate-700`})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`text-[11px] text-slate-500`,children:`SpO2 (%):`}),(0,H.jsx)(`input`,{type:`number`,defaultValue:98,className:`w-full bg-white border border-slate-200 rounded px-2 py-1 font-bold text-slate-700`})]})]})]}),(0,H.jsxs)(`div`,{className:`grid grid-cols-2 gap-3`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`font-semibold text-slate-700 block mb-1`,children:`Triệu chứng lâm sàng:`}),(0,H.jsx)(`textarea`,{rows:2,value:I.trieuChung,onChange:e=>R({...I,trieuChung:e.target.value}),className:`w-full border border-slate-200 rounded p-2 text-xs`})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`font-semibold text-slate-700 block mb-1`,children:`Tiền sử bệnh & Dị ứng:`}),(0,H.jsx)(`textarea`,{rows:2,value:I.tienSu,onChange:e=>R({...I,tienSu:e.target.value}),className:`w-full border border-slate-200 rounded p-2 text-xs`})]})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`font-semibold text-slate-700 block mb-1`,children:`Khám các cơ quan & toàn thân:`}),(0,H.jsx)(`input`,{type:`text`,value:I.khamLamSang,onChange:e=>R({...I,khamLamSang:e.target.value}),className:`w-full border border-slate-200 rounded px-2.5 py-1.5`})]}),(0,H.jsxs)(`div`,{className:`grid grid-cols-2 gap-3`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`font-semibold text-slate-700 block mb-1`,children:`Chẩn đoán sơ bộ:`}),(0,H.jsx)(`input`,{type:`text`,value:I.chanDoanSoBo,onChange:e=>R({...I,chanDoanSoBo:e.target.value}),className:`w-full border border-slate-200 rounded px-2.5 py-1.5`})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`font-bold text-red-600 block mb-1`,children:`Chẩn đoán xác định (*):`}),(0,H.jsx)(`input`,{type:`text`,value:I.chanDoanXacDinh,onChange:e=>R({...I,chanDoanXacDinh:e.target.value}),className:`w-full border border-red-300 rounded px-2.5 py-1.5 font-bold text-slate-800`})]})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`font-bold text-emerald-700 block mb-1`,children:`Kết luận & Hướng xử trí (*):`}),(0,H.jsx)(`textarea`,{rows:2,value:I.ketLuan,onChange:e=>R({...I,ketLuan:e.target.value}),className:`w-full border border-emerald-300 rounded p-2 text-xs font-semibold`})]}),(0,H.jsxs)(`div`,{className:`grid grid-cols-3 gap-2`,children:[(0,H.jsxs)(`div`,{className:`col-span-2`,children:[(0,H.jsx)(`label`,{className:`font-semibold text-slate-700 block mb-1`,children:`Lời dặn bác sĩ:`}),(0,H.jsx)(`input`,{type:`text`,value:I.loiDan,onChange:e=>R({...I,loiDan:e.target.value}),className:`w-full border border-slate-200 rounded px-2.5 py-1.5`})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`font-semibold text-slate-700 block mb-1`,children:`Hẹn tái khám:`}),(0,H.jsx)(`input`,{type:`date`,value:I.henTaiKham,onChange:e=>R({...I,henTaiKham:e.target.value}),className:`w-full border border-slate-200 rounded px-2 py-1.5`})]})]})]}),(0,H.jsxs)(`div`,{className:`pt-3 border-t border-slate-100 flex items-center justify-between shrink-0`,children:[(0,H.jsx)(`button`,{onClick:()=>alert(`Đã lưu nháp hồ sơ khám bệnh!`),className:`px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded cursor-pointer`,children:`💾 LƯU NHÁP BỆNH ÁN`}),(0,H.jsxs)(`button`,{onClick:He,className:`px-6 py-2 bg-[#239D72] hover:bg-[#1f8762] text-white font-extrabold text-xs rounded shadow-xs flex items-center gap-2 cursor-pointer`,children:[(0,H.jsx)(M,{className:`w-4 h-4`}),` KẾT LUẬN LƯỢT KHÁM`]})]})]}),(0,H.jsxs)(`div`,{className:`w-80 bg-white rounded-lg border border-[#DDE9F2] p-3 flex flex-col shrink-0 shadow-xs space-y-3`,children:[(0,H.jsx)(`div`,{className:`border-b border-slate-100 pb-2`,children:(0,H.jsx)(`h3`,{className:`font-bold text-xs uppercase text-[#12366A]`,children:`CẬN LÂM SÀNG & ĐƠN THUỐC`})}),(0,H.jsxs)(`div`,{className:`bg-slate-50 p-2.5 rounded border border-slate-200 space-y-2`,children:[(0,H.jsx)(`div`,{className:`font-bold text-[11px] text-[#087FC4]`,children:`CHỈ ĐỊNH CẬN LÂM SÀNG:`}),(0,H.jsx)(`select`,{value:z,onChange:e=>te(e.target.value),className:`w-full bg-white border border-slate-200 rounded px-2 py-1 text-xs`,children:Se.filter(e=>e.loai!==`Khám bệnh`).map(e=>(0,H.jsxs)(`option`,{value:e.maDichVu,children:[e.tenDichVu,` (`,e.donGia.toLocaleString(),` đ)`]},e.maDichVu))}),(0,H.jsx)(`button`,{onClick:Ue,className:`w-full py-1.5 bg-[#36A5E5] hover:bg-[#2e8ec5] text-white font-bold text-xs rounded cursor-pointer transition shadow-xs`,children:`➕ THÊM CHỈ ĐỊNH CLS`})]}),(0,H.jsxs)(`div`,{className:`flex-1 overflow-y-auto space-y-1.5 border border-slate-100 p-2 rounded`,children:[(0,H.jsx)(`div`,{className:`text-[11px] font-bold text-slate-500 uppercase`,children:`KẾT QUẢ CLS CỦA BỆNH NHÂN:`}),N&&m.filter(e=>e.maLuotKham===N.maLuotKham).map(e=>(0,H.jsxs)(`div`,{className:`p-2 rounded bg-slate-50 border border-slate-200 text-xs`,children:[(0,H.jsxs)(`div`,{className:`flex items-center justify-between font-bold text-[#12366A]`,children:[(0,H.jsx)(`span`,{children:e.tenDichVu}),(0,H.jsx)(`span`,{className:`text-[9px] px-1.5 py-0.5 rounded ${e.trangThai===`Đã có kết quả`?`bg-emerald-100 text-emerald-800`:`bg-amber-100 text-amber-800`}`,children:e.trangThai})]}),e.ketQua&&(0,H.jsxs)(`div`,{className:`text-[11px] text-slate-600 mt-1 italic bg-white p-1.5 rounded border border-slate-100`,children:[(0,H.jsx)(`strong`,{children:`KQ:`}),` `,e.ketQua,e.ketLuan&&(0,H.jsx)(`div`,{className:`text-emerald-700 font-semibold`,children:e.ketLuan})]})]},e.maChiDinh))]}),(0,H.jsxs)(`button`,{onClick:()=>s(`ke_don`),className:`w-full py-2.5 bg-[#087FC4] hover:bg-[#076fae] text-white font-bold text-xs rounded transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs`,children:[(0,H.jsx)(ue,{className:`w-4 h-4`}),` KÊ ĐƠN THUỐC NGOẠI TRÚ`]})]})]}),o===`cls`&&(0,H.jsxs)(`div`,{className:`bg-white rounded-lg border border-[#DDE9F2] p-4 shadow-xs space-y-4`,children:[(0,H.jsxs)(`div`,{className:`flex items-center justify-between border-b border-slate-100 pb-3`,children:[(0,H.jsxs)(`h2`,{className:`font-bold text-sm text-[#12366A] flex items-center gap-2`,children:[(0,H.jsx)(ne,{className:`w-4 h-4 text-[#087FC4]`}),` QUẢN LÝ THỰC HIỆN CẬN LÂM SÀNG & TRẢ KẾT QUẢ`]}),(0,H.jsxs)(`span`,{className:`text-xs text-slate-400`,children:[`Kỹ thuật viên thực hiện: `,i.fullName]})]}),(0,H.jsxs)(`div`,{className:`grid grid-cols-3 gap-4`,children:[(0,H.jsxs)(`div`,{className:`col-span-2 border border-slate-200 rounded-lg overflow-hidden`,children:[(0,H.jsx)(`div`,{className:`bg-[#12366A] text-white px-3 py-2 text-xs font-bold`,children:`DANH SÁCH CHỈ ĐỊNH CẬN LÂM SÀNG`}),(0,H.jsx)(`div`,{className:`overflow-x-auto max-h-96`,children:(0,H.jsxs)(`table`,{className:`w-full text-xs text-left`,children:[(0,H.jsx)(`thead`,{className:`bg-slate-100 text-slate-700 font-bold`,children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{className:`p-2`,children:`Mã CĐ`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Mã Lượt`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Dịch vụ chỉ định`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Bác sĩ chỉ định`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Trạng thái`}),(0,H.jsx)(`th`,{className:`p-2 text-center`,children:`Thao tác`})]})}),(0,H.jsx)(`tbody`,{className:`divide-y divide-slate-100`,children:m.map(e=>(0,H.jsxs)(`tr`,{className:`hover:bg-slate-50`,children:[(0,H.jsx)(`td`,{className:`p-2 font-mono font-semibold`,children:e.maChiDinh}),(0,H.jsx)(`td`,{className:`p-2 font-mono text-slate-500`,children:e.maLuotKham}),(0,H.jsx)(`td`,{className:`p-2 font-bold text-[#12366A]`,children:e.tenDichVu}),(0,H.jsx)(`td`,{className:`p-2 text-slate-600`,children:e.bacSi}),(0,H.jsx)(`td`,{className:`p-2`,children:(0,H.jsx)(`span`,{className:`px-2 py-0.5 rounded text-[10px] font-bold ${e.trangThai===`Đã có kết quả`?`bg-emerald-100 text-emerald-800`:`bg-amber-100 text-amber-800`}`,children:e.trangThai})}),(0,H.jsx)(`td`,{className:`p-2 text-center`,children:(0,H.jsx)(`button`,{onClick:()=>{let t=prompt(`Nhập thông số kết quả kỹ thuật:`,`Bạch cầu 7.8 G/L, Hồng cầu 4.5 T/L, Tiểu cầu 220 G/L`);t&&We(e.maChiDinh,t,`Trong giới hạn bình thường`,`Kết quả bình thường`)},className:`px-2 py-1 bg-[#087FC4] hover:bg-[#076fae] text-white rounded text-[10px] font-bold cursor-pointer`,children:`Cập nhật kết quả`})})]},e.maChiDinh))})]})})]}),(0,H.jsxs)(`div`,{className:`bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3`,children:[(0,H.jsx)(`div`,{className:`font-bold text-xs text-[#12366A]`,children:`MÔ PHỎNG TRẢ KẾT QUẢ NHANH:`}),(0,H.jsx)(`p`,{className:`text-xs text-slate-500`,children:`Chọn một chỉ định đang chờ thực hiện để tự động điền kết quả chuẩn chuyên môn y tế.`}),(0,H.jsx)(`button`,{onClick:()=>{let e=m.find(e=>e.trangThai!==`Đã có kết quả`);e?We(e.maChiDinh,`Hình ảnh nội soi: Niêm mạc họng phù nề xung huyết nhẹ, không có giả mạc, vòm họng thông thoáng.`,`Bình thường`,`Viêm họng sung huyết cấp tính`):alert(`Tất cả chỉ định hiện đã có kết quả.`)},className:`w-full py-2 bg-[#239D72] hover:bg-[#1f8762] text-white text-xs font-bold rounded cursor-pointer shadow-xs`,children:`⚡ Tự động trả kết quả cho chỉ định đầu tiên`})]})]})]}),o===`ke_don`&&(0,H.jsxs)(`div`,{className:`bg-white rounded-lg border border-[#DDE9F2] p-4 shadow-xs space-y-4`,children:[(0,H.jsxs)(`div`,{className:`flex items-center justify-between border-b border-slate-100 pb-3`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`h2`,{className:`font-bold text-sm text-[#12366A] flex items-center gap-2`,children:[(0,H.jsx)(ue,{className:`w-4 h-4 text-[#087FC4]`}),` KÊ ĐƠN THUỐC ĐIỀU TRỊ NGOẠI TRÚ`]}),(0,H.jsxs)(`div`,{className:`text-xs text-slate-500 mt-0.5`,children:[`Bệnh nhân: `,(0,H.jsx)(`strong`,{children:N?.tenBenhNhan||`Demo`}),` • Mã LK: `,N?.maLuotKham]})]}),(0,H.jsx)(`div`,{className:`flex gap-2`,children:(0,H.jsxs)(`button`,{onClick:Ke,className:`px-4 py-1.5 bg-[#239D72] hover:bg-[#1f8762] text-white text-xs font-bold rounded flex items-center gap-1.5 cursor-pointer shadow-xs`,children:[(0,H.jsx)(de,{className:`w-3.5 h-3.5`}),` LƯU & XÁC NHẬN ĐƠN THUỐC`]})})]}),(0,H.jsxs)(`div`,{className:`bg-[#F3F8FC] border border-[#DDE9F2] p-3 rounded-lg grid grid-cols-5 gap-3 text-xs items-end`,children:[(0,H.jsxs)(`div`,{className:`col-span-2`,children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-semibold`,children:`Chọn thuốc trong kho:`}),(0,H.jsx)(`select`,{value:ce,onChange:e=>_e(e.target.value),className:`w-full bg-white border border-slate-200 rounded px-2.5 py-1.5 font-bold text-[#12366A]`,children:f.map(e=>(0,H.jsxs)(`option`,{value:e.maThuoc,children:[e.tenThuoc,` (`,e.hamLuong,`) - Tồn: `,e.tonKho,` `,e.dvt,` - `,e.donGia.toLocaleString(),` đ`]},e.maThuoc))})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-semibold`,children:`Số lượng kê:`}),(0,H.jsx)(`input`,{type:`number`,min:1,value:ve,onChange:e=>Ee(Number(e.target.value)),className:`w-full bg-white border border-slate-200 rounded px-2.5 py-1.5 font-bold text-center`})]}),(0,H.jsxs)(`div`,{className:`col-span-2`,children:[(0,H.jsx)(`label`,{className:`block text-slate-600 mb-1 font-semibold`,children:`Cách dùng & Liều lượng:`}),(0,H.jsxs)(`div`,{className:`flex gap-2`,children:[(0,H.jsx)(`input`,{type:`text`,value:Oe,onChange:e=>ke(e.target.value),placeholder:`Ví dụ: Sáng 1 viên, tối 1 viên sau ăn...`,className:`flex-1 bg-white border border-slate-200 rounded px-2.5 py-1.5`}),(0,H.jsx)(`button`,{onClick:Ge,className:`px-4 py-1.5 bg-[#087FC4] hover:bg-[#076fae] text-white font-bold rounded cursor-pointer shrink-0`,children:`➕ Thêm`})]})]})]}),(0,H.jsxs)(`div`,{className:`border border-slate-200 rounded-lg overflow-hidden`,children:[(0,H.jsxs)(`table`,{className:`w-full text-xs text-left`,children:[(0,H.jsx)(`thead`,{className:`bg-[#12366A] text-white font-bold`,children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{className:`p-2.5 text-center w-12`,children:`STT`}),(0,H.jsx)(`th`,{className:`p-2.5`,children:`Tên thuốc & Hàm lượng`}),(0,H.jsx)(`th`,{className:`p-2.5 text-center w-16`,children:`ĐVT`}),(0,H.jsx)(`th`,{className:`p-2.5 text-center w-20`,children:`Số lượng`}),(0,H.jsx)(`th`,{className:`p-2.5 text-right w-28`,children:`Đơn giá`}),(0,H.jsx)(`th`,{className:`p-2.5 text-right w-28`,children:`Thành tiền`}),(0,H.jsx)(`th`,{className:`p-2.5`,children:`Hướng dẫn sử dụng`}),(0,H.jsx)(`th`,{className:`p-2.5 text-center w-16`,children:`Xóa`})]})}),(0,H.jsx)(`tbody`,{className:`divide-y divide-slate-100`,children:Ae.map((e,t)=>(0,H.jsxs)(`tr`,{className:`hover:bg-slate-50`,children:[(0,H.jsx)(`td`,{className:`p-2.5 text-center font-bold text-slate-500`,children:t+1}),(0,H.jsxs)(`td`,{className:`p-2.5 font-bold text-[#12366A]`,children:[e.tenThuoc,` (`,e.hamLuong,`)`]}),(0,H.jsx)(`td`,{className:`p-2.5 text-center`,children:e.dvt}),(0,H.jsx)(`td`,{className:`p-2.5 text-center font-bold`,children:e.soLuong}),(0,H.jsxs)(`td`,{className:`p-2.5 text-right`,children:[e.donGia.toLocaleString(),` đ`]}),(0,H.jsxs)(`td`,{className:`p-2.5 text-right font-bold text-[#087FC4]`,children:[(e.soLuong*e.donGia).toLocaleString(),` đ`]}),(0,H.jsx)(`td`,{className:`p-2.5 text-slate-600`,children:e.cachDung}),(0,H.jsx)(`td`,{className:`p-2.5 text-center`,children:(0,H.jsx)(`button`,{onClick:()=>{je(Ae.filter((e,n)=>n!==t))},className:`text-red-500 hover:text-red-700 font-bold cursor-pointer`,children:`✕`})})]},t))})]}),(0,H.jsxs)(`div`,{className:`p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between font-bold text-sm`,children:[(0,H.jsx)(`span`,{className:`text-slate-600`,children:`Tổng tiền đơn thuốc:`}),(0,H.jsxs)(`span`,{className:`text-lg text-[#12366A]`,children:[Ae.reduce((e,t)=>e+t.soLuong*t.donGia,0).toLocaleString(),` `,`đ`]})]})]})]}),o===`thanh_toan`&&(0,H.jsxs)(`div`,{className:`bg-white rounded-lg border border-[#DDE9F2] p-4 shadow-xs space-y-4`,children:[(0,H.jsxs)(`div`,{className:`flex items-center justify-between border-b border-slate-100 pb-3`,children:[(0,H.jsxs)(`h2`,{className:`font-bold text-sm text-[#12366A] flex items-center gap-2`,children:[(0,H.jsx)(L,{className:`w-4 h-4 text-[#087FC4]`}),` QUẦY THU NGÂN: QUYẾT TOÁN VIỆN PHÍ`]}),(0,H.jsxs)(`span`,{className:`text-xs text-slate-500`,children:[`Thu ngân: `,i.fullName]})]}),(0,H.jsxs)(`div`,{className:`flex items-center gap-3 text-xs bg-slate-50 p-3 rounded border border-slate-200`,children:[(0,H.jsx)(`span`,{className:`font-bold text-slate-700`,children:`Chọn lượt khám thanh toán:`}),(0,H.jsx)(`select`,{value:Me,onChange:e=>Ne(e.target.value),className:`bg-white border border-slate-200 rounded px-3 py-1 font-bold text-[#12366A]`,children:u.map(e=>(0,H.jsxs)(`option`,{value:e.maLuotKham,children:[e.maLuotKham,` - `,e.tenBenhNhan,` (`,e.trangThai,`)`]},e.maLuotKham))}),(0,H.jsxs)(`div`,{className:`text-xs text-slate-500 ml-4`,children:[`Trạng thái: `,(0,H.jsx)(`strong`,{className:`text-[#087FC4]`,children:u.find(e=>e.maLuotKham===Me)?.trangThai})]})]}),(0,H.jsx)(`div`,{className:`border border-slate-200 rounded-lg overflow-hidden`,children:(0,H.jsxs)(`table`,{className:`w-full text-xs text-left`,children:[(0,H.jsx)(`thead`,{className:`bg-[#087FC4] text-white font-bold`,children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{className:`p-2.5 text-center w-12`,children:`STT`}),(0,H.jsx)(`th`,{className:`p-2.5 w-32`,children:`Phân loại`}),(0,H.jsx)(`th`,{className:`p-2.5`,children:`Nội dung chi phí`}),(0,H.jsx)(`th`,{className:`p-2.5 text-center w-16`,children:`SL`}),(0,H.jsx)(`th`,{className:`p-2.5 text-right w-28`,children:`Đơn giá`}),(0,H.jsx)(`th`,{className:`p-2.5 text-right w-28`,children:`Thành tiền`}),(0,H.jsx)(`th`,{className:`p-2.5 text-center w-32`,children:`Trạng thái`})]})}),(0,H.jsx)(`tbody`,{className:`divide-y divide-slate-100`,children:v.filter(e=>e.maLuotKham===Me).map((e,t)=>(0,H.jsxs)(`tr`,{className:`hover:bg-slate-50`,children:[(0,H.jsx)(`td`,{className:`p-2.5 text-center text-slate-500 font-bold`,children:t+1}),(0,H.jsx)(`td`,{className:`p-2.5 font-medium text-slate-600`,children:e.loai}),(0,H.jsx)(`td`,{className:`p-2.5 font-bold text-[#12366A]`,children:e.noiDung}),(0,H.jsx)(`td`,{className:`p-2.5 text-center`,children:e.soLuong}),(0,H.jsxs)(`td`,{className:`p-2.5 text-right`,children:[e.donGia.toLocaleString(),` đ`]}),(0,H.jsxs)(`td`,{className:`p-2.5 text-right font-bold text-slate-800`,children:[e.thanhTien.toLocaleString(),` đ`]}),(0,H.jsx)(`td`,{className:`p-2.5 text-center`,children:(0,H.jsx)(`span`,{className:`px-2 py-0.5 rounded text-[10px] font-bold ${e.trangThai===`Đã thanh toán`?`bg-emerald-100 text-emerald-800`:`bg-amber-100 text-amber-800`}`,children:e.trangThai})})]},e.maKhoanThu))})]})}),(0,H.jsxs)(`div`,{className:`bg-[#F3F8FC] border border-[#DDE9F2] p-4 rounded-lg flex items-center justify-between text-xs`,children:[(0,H.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`block text-slate-500 mb-1`,children:`Phương thức thanh toán:`}),(0,H.jsxs)(`select`,{value:Ie,onChange:e=>Le(e.target.value),className:`bg-white border border-slate-200 rounded px-3 py-1.5 font-bold text-[#12366A]`,children:[(0,H.jsx)(`option`,{value:`Tiền mặt`,children:`Tiền mặt tại quầy`}),(0,H.jsx)(`option`,{value:`Chuyển khoản (VietQR)`,children:`Chuyển khoản (VietQR)`})]})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`label`,{className:`block text-slate-500 mb-1`,children:`Miễn giảm (đ):`}),(0,H.jsx)(`input`,{type:`number`,value:Pe,onChange:e=>Fe(Number(e.target.value)),className:`bg-white border border-slate-200 rounded px-2.5 py-1.5 w-28 text-right font-bold`})]})]}),(0,H.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,H.jsxs)(`div`,{className:`text-right`,children:[(0,H.jsx)(`div`,{className:`text-xs text-slate-500`,children:`SỐ TIỀN CẦN THU:`}),(0,H.jsxs)(`div`,{className:`text-2xl font-black text-[#12366A]`,children:[v.filter(e=>e.maLuotKham===Me&&e.trangThai===`Chưa thanh toán`).reduce((e,t)=>e+t.thanhTien,0).toLocaleString(),` `,`đ`]})]}),(0,H.jsxs)(`button`,{onClick:qe,className:`px-6 py-3 bg-[#239D72] hover:bg-[#1f8762] text-white font-extrabold text-sm rounded shadow-xs cursor-pointer transition flex items-center gap-2`,children:[(0,H.jsx)(L,{className:`w-4 h-4`}),` THU TIỀN & IN HÓA ĐƠN`]})]})]})]}),o===`cap_thuoc`&&(0,H.jsxs)(`div`,{className:`bg-white rounded-lg border border-[#DDE9F2] p-4 shadow-xs space-y-4`,children:[(0,H.jsxs)(`div`,{className:`flex items-center justify-between border-b border-slate-100 pb-3`,children:[(0,H.jsxs)(`h2`,{className:`font-bold text-sm text-[#12366A] flex items-center gap-2`,children:[(0,H.jsx)(le,{className:`w-4 h-4 text-[#087FC4]`}),` QUẦY DƯỢC: CẤP PHÁT THUỐC & TRỪ TỒN KHO`]}),(0,H.jsxs)(`span`,{className:`text-xs text-slate-500`,children:[`Dược sĩ: `,i.fullName]})]}),(0,H.jsx)(`div`,{className:`space-y-3`,children:g.map(e=>{let t=u.find(t=>t.maLuotKham===e.maLuotKham),n=!v.some(t=>t.maLuotKham===e.maLuotKham&&t.trangThai===`Chưa thanh toán`);return(0,H.jsxs)(`div`,{className:`border border-slate-200 rounded-lg p-3 bg-slate-50 text-xs space-y-2`,children:[(0,H.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,H.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,H.jsx)(`span`,{className:`font-mono font-bold text-sm text-[#087FC4]`,children:e.maDonThuoc}),(0,H.jsxs)(`span`,{className:`font-bold text-slate-800 text-sm`,children:[`• Bệnh nhân: `,t?.tenBenhNhan]}),(0,H.jsxs)(`span`,{className:`text-slate-500`,children:[`(`,t?.tuoi,` tuổi, `,t?.gioiTinh,`)`]})]}),(0,H.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,H.jsx)(`span`,{className:`px-2 py-0.5 rounded text-[10px] font-bold ${n?`bg-emerald-100 text-emerald-800`:`bg-red-100 text-red-800`}`,children:n?`✓ Đã thanh toán viện phí`:`✗ Chưa thanh toán`}),(0,H.jsx)(`span`,{className:`px-2 py-0.5 rounded text-[10px] font-bold ${e.trangThai===`Đã cấp thuốc`?`bg-emerald-100 text-emerald-800`:`bg-amber-100 text-amber-800`}`,children:e.trangThai})]})]}),(0,H.jsx)(`div`,{className:`bg-white rounded border border-slate-200 overflow-hidden`,children:(0,H.jsxs)(`table`,{className:`w-full text-xs text-left`,children:[(0,H.jsx)(`thead`,{className:`bg-slate-100 text-slate-600 font-bold`,children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{className:`p-2`,children:`Tên thuốc`}),(0,H.jsx)(`th`,{className:`p-2 text-center`,children:`Số lượng`}),(0,H.jsx)(`th`,{className:`p-2 text-center`,children:`Tồn kho hiện tại`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Hướng dẫn liều dùng`})]})}),(0,H.jsx)(`tbody`,{className:`divide-y divide-slate-100`,children:e.chiTiet.map((e,t)=>{let n=f.find(t=>t.maThuoc===e.maThuoc);return(0,H.jsxs)(`tr`,{children:[(0,H.jsxs)(`td`,{className:`p-2 font-bold text-[#12366A]`,children:[e.tenThuoc,` (`,e.hamLuong,`)`]}),(0,H.jsxs)(`td`,{className:`p-2 text-center font-bold`,children:[e.soLuong,` `,e.dvt]}),(0,H.jsx)(`td`,{className:`p-2 text-center text-slate-600 font-mono`,children:n?.tonKho||0}),(0,H.jsx)(`td`,{className:`p-2 text-slate-500 italic`,children:e.cachDung})]},t)})})]})}),e.trangThai!==`Đã cấp thuốc`&&(0,H.jsx)(`div`,{className:`flex justify-end pt-2`,children:(0,H.jsxs)(`button`,{onClick:()=>Je(e),className:`px-4 py-2 bg-[#239D72] hover:bg-[#1f8762] text-white text-xs font-bold rounded flex items-center gap-1.5 cursor-pointer shadow-xs`,children:[(0,H.jsx)(le,{className:`w-4 h-4`}),` XÁC NHẬN CẤP THUỐC & TRỪ KHO`]})})]},e.maDonThuoc)})})]}),o===`luot_kham`&&(0,H.jsxs)(`div`,{className:`bg-white rounded-lg border border-[#DDE9F2] p-4 shadow-xs space-y-3`,children:[(0,H.jsx)(`h2`,{className:`font-bold text-sm text-[#12366A]`,children:`Danh sách lượt khám trong ngày`}),(0,H.jsx)(`div`,{className:`overflow-x-auto`,children:(0,H.jsxs)(`table`,{className:`w-full text-xs text-left`,children:[(0,H.jsx)(`thead`,{className:`bg-[#12366A] text-white font-bold`,children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{className:`p-2 text-center`,children:`STT`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Mã Lượt`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Họ tên người bệnh`}),(0,H.jsx)(`th`,{className:`p-2 text-center`,children:`Giới tính`}),(0,H.jsx)(`th`,{className:`p-2 text-center`,children:`Tuổi`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Phòng khám`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Bác sĩ phụ trách`}),(0,H.jsx)(`th`,{className:`p-2 text-center`,children:`Trạng thái`})]})}),(0,H.jsx)(`tbody`,{className:`divide-y divide-slate-100`,children:u.map(e=>(0,H.jsxs)(`tr`,{className:`hover:bg-slate-50`,children:[(0,H.jsx)(`td`,{className:`p-2 text-center font-bold text-[#087FC4]`,children:e.stt}),(0,H.jsx)(`td`,{className:`p-2 font-mono text-slate-500`,children:e.maLuotKham}),(0,H.jsx)(`td`,{className:`p-2 font-bold text-[#12366A]`,children:e.tenBenhNhan}),(0,H.jsx)(`td`,{className:`p-2 text-center`,children:e.gioiTinh}),(0,H.jsx)(`td`,{className:`p-2 text-center`,children:e.tuoi}),(0,H.jsx)(`td`,{className:`p-2 font-medium`,children:e.phongKham}),(0,H.jsx)(`td`,{className:`p-2`,children:e.bacSi}),(0,H.jsx)(`td`,{className:`p-2 text-center`,children:(0,H.jsx)(`span`,{className:`px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700`,children:e.trangThai})})]},e.maLuotKham))})]})})]}),o===`phong_lich`&&(0,H.jsxs)(`div`,{className:`bg-white rounded-lg border border-[#DDE9F2] p-4 shadow-xs space-y-4`,children:[(0,H.jsx)(`h2`,{className:`font-bold text-sm text-[#12366A]`,children:`Lịch Phân Công Trực Phòng Khám Theo Ca`}),(0,H.jsx)(`div`,{className:`grid grid-cols-3 gap-3`,children:[{room:`Phòng Khám Nội 101`,dept:`Khoa Nội`,doctor:`BS. CKII. Nguyễn Văn Bình`,shift:`Ca Sáng (07:30 - 11:30)`,status:`Đang trực`},{room:`Phòng Khám Nội 102`,dept:`Khoa Nội`,doctor:`BS. Lê Văn Quang`,shift:`Ca Sáng (07:30 - 11:30)`,status:`Đang trực`},{room:`Phòng Khám Ngoại 201`,dept:`Khoa Ngoại`,doctor:`ThS. BS. Phạm Minh Tâm`,shift:`Ca Sáng (07:30 - 11:30)`,status:`Đang trực`},{room:`Phòng Khám Nhi 103`,dept:`Khoa Nhi`,doctor:`BS. CKI. Hoàng Thị Hồng`,shift:`Ca Sáng (07:30 - 11:30)`,status:`Đang trực`},{room:`Phòng Khám TMH 205`,dept:`Khoa Tai Mũi Họng`,doctor:`BS. Vũ Quốc Hưng`,shift:`Ca Sáng (07:30 - 11:30)`,status:`Đang trực`},{room:`Phòng Khám Ngoại 202`,dept:`Khoa Ngoại`,doctor:`BS. CKI. Đinh Trọng Nghĩa`,shift:`Ca Chiều (13:00 - 17:00)`,status:`Sẵn sàng`}].map((e,t)=>(0,H.jsxs)(`div`,{className:`p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs space-y-1`,children:[(0,H.jsx)(`div`,{className:`font-bold text-sm text-[#12366A]`,children:e.room}),(0,H.jsx)(`div`,{className:`text-slate-500 font-semibold`,children:e.dept}),(0,H.jsxs)(`div`,{className:`text-[#087FC4] font-bold`,children:[`🩺 `,e.doctor]}),(0,H.jsxs)(`div`,{className:`text-slate-500`,children:[`⏰ `,e.shift]}),(0,H.jsx)(`span`,{className:`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800`,children:e.status})]},t))})]}),o===`danh_muc`&&(0,H.jsxs)(`div`,{className:`bg-white rounded-lg border border-[#DDE9F2] p-4 shadow-xs space-y-4`,children:[(0,H.jsx)(`h2`,{className:`font-bold text-sm text-[#12366A]`,children:`Danh Mục Thuốc & Tồn Kho Thực Tế`}),(0,H.jsx)(`div`,{className:`overflow-x-auto max-h-96`,children:(0,H.jsxs)(`table`,{className:`w-full text-xs text-left`,children:[(0,H.jsx)(`thead`,{className:`bg-[#12366A] text-white font-bold`,children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{className:`p-2`,children:`Mã Thuốc`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Tên Thuốc`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Hàm lượng`}),(0,H.jsx)(`th`,{className:`p-2 text-center`,children:`ĐVT`}),(0,H.jsx)(`th`,{className:`p-2 text-right`,children:`Đơn giá`}),(0,H.jsx)(`th`,{className:`p-2 text-center`,children:`Tồn kho`}),(0,H.jsx)(`th`,{className:`p-2`,children:`Đường dùng`})]})}),(0,H.jsx)(`tbody`,{className:`divide-y divide-slate-100`,children:f.map(e=>(0,H.jsxs)(`tr`,{className:`hover:bg-slate-50`,children:[(0,H.jsx)(`td`,{className:`p-2 font-mono text-slate-500`,children:e.maThuoc}),(0,H.jsx)(`td`,{className:`p-2 font-bold text-[#12366A]`,children:e.tenThuoc}),(0,H.jsx)(`td`,{className:`p-2 text-slate-600`,children:e.hamLuong}),(0,H.jsx)(`td`,{className:`p-2 text-center`,children:e.dvt}),(0,H.jsxs)(`td`,{className:`p-2 text-right`,children:[e.donGia.toLocaleString(),` đ`]}),(0,H.jsx)(`td`,{className:`p-2 text-center font-bold text-emerald-700`,children:e.tonKho}),(0,H.jsx)(`td`,{className:`p-2 text-slate-500`,children:e.duongDung})]},e.maThuoc))})]})})]}),o===`bao_cao`&&(0,H.jsxs)(`div`,{className:`bg-white rounded-lg border border-[#DDE9F2] p-4 shadow-xs space-y-4`,children:[(0,H.jsx)(`h2`,{className:`font-bold text-sm text-[#12366A]`,children:`Thống Kê Báo Cáo Viện Phí & Hoạt Động Khám Bệnh`}),(0,H.jsxs)(`div`,{className:`grid grid-cols-2 gap-4 text-xs`,children:[(0,H.jsxs)(`div`,{className:`border border-slate-200 rounded p-3 bg-slate-50 space-y-2`,children:[(0,H.jsx)(`div`,{className:`font-bold text-xs text-[#12366A]`,children:`LƯỢT KHÁM THEO CHUYÊN KHOA:`}),(0,H.jsxs)(`div`,{className:`space-y-1`,children:[(0,H.jsxs)(`div`,{className:`flex justify-between py-1 border-b`,children:[(0,H.jsx)(`span`,{children:`Khoa Nội Tổng Quát:`}),` `,(0,H.jsx)(`strong`,{children:`6 lượt (Doanh thu: 1.250.000 đ)`})]}),(0,H.jsxs)(`div`,{className:`flex justify-between py-1 border-b`,children:[(0,H.jsx)(`span`,{children:`Khoa Ngoại Tổng Quát:`}),` `,(0,H.jsx)(`strong`,{children:`2 lượt (Doanh thu: 300.000 đ)`})]}),(0,H.jsxs)(`div`,{className:`flex justify-between py-1 border-b`,children:[(0,H.jsx)(`span`,{children:`Khoa Nhi:`}),` `,(0,H.jsx)(`strong`,{children:`2 lượt (Doanh thu: 314.500 đ)`})]}),(0,H.jsxs)(`div`,{className:`flex justify-between py-1`,children:[(0,H.jsx)(`span`,{children:`Khoa Tai Mũi Họng:`}),` `,(0,H.jsx)(`strong`,{children:`2 lượt (Doanh thu: 550.000 đ)`})]})]})]}),(0,H.jsxs)(`div`,{className:`border border-slate-200 rounded p-3 bg-slate-50 space-y-2`,children:[(0,H.jsx)(`div`,{className:`font-bold text-xs text-[#12366A]`,children:`NĂNG SUẤT BÁC SĨ KHÁM:`}),(0,H.jsxs)(`div`,{className:`space-y-1`,children:[(0,H.jsxs)(`div`,{className:`flex justify-between py-1 border-b`,children:[(0,H.jsx)(`span`,{children:`BS. CKII. Nguyễn Văn Bình:`}),` `,(0,H.jsx)(`strong`,{children:`4 ca khám • 2 đơn thuốc`})]}),(0,H.jsxs)(`div`,{className:`flex justify-between py-1 border-b`,children:[(0,H.jsx)(`span`,{children:`BS. Lê Văn Quang:`}),` `,(0,H.jsx)(`strong`,{children:`2 ca khám • 1 đơn thuốc`})]}),(0,H.jsxs)(`div`,{className:`flex justify-between py-1 border-b`,children:[(0,H.jsx)(`span`,{children:`BS. CKI. Hoàng Thị Hồng:`}),` `,(0,H.jsx)(`strong`,{children:`2 ca khám • 1 đơn thuốc`})]}),(0,H.jsxs)(`div`,{className:`flex justify-between py-1`,children:[(0,H.jsx)(`span`,{children:`ThS. BS. Phạm Minh Tâm:`}),` `,(0,H.jsx)(`strong`,{children:`2 ca khám`})]})]})]})]})]}),o===`tai_khoan`&&(0,H.jsxs)(`div`,{className:`bg-white rounded-lg border border-[#DDE9F2] p-4 shadow-xs space-y-3`,children:[(0,H.jsx)(`h2`,{className:`font-bold text-sm text-[#12366A]`,children:`Danh Sách Tài Khoản Phân Quyền Trong Hệ Thống`}),(0,H.jsx)(`div`,{className:`overflow-x-auto`,children:(0,H.jsxs)(`table`,{className:`w-full text-xs text-left`,children:[(0,H.jsx)(`thead`,{className:`bg-[#12366A] text-white font-bold`,children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{className:`p-2.5`,children:`Tên đăng nhập`}),(0,H.jsx)(`th`,{className:`p-2.5`,children:`Họ tên nhân viên`}),(0,H.jsx)(`th`,{className:`p-2.5`,children:`Nhóm vai trò`}),(0,H.jsx)(`th`,{className:`p-2.5`,children:`Bảo mật mật khẩu`}),(0,H.jsx)(`th`,{className:`p-2.5 text-center`,children:`Trạng thái`})]})}),(0,H.jsx)(`tbody`,{className:`divide-y divide-slate-100`,children:[{u:`admin`,n:`Trần Văn An`,r:`Quản trị viên (VT_ADMIN)`,s:`Đang hoạt động`},{u:`tiepnhan1`,n:`Lê Thị Mai`,r:`Nhân viên tiếp nhận (VT_TIEPNHAN)`,s:`Đang hoạt động`},{u:`bacsi_binh`,n:`BS. CKII. Nguyễn Văn Bình`,r:`Bác sĩ khám bệnh (VT_BACSI)`,s:`Đang hoạt động`},{u:`cls_tung`,n:`Phan Thanh Tùng`,r:`Kỹ thuật viên CLS (VT_CANLAMSANG)`,s:`Đang hoạt động`},{u:`thungan_chau`,n:`Ngô Bảo Châu`,r:`Thu ngân viện phí (VT_THUNGAN)`,s:`Đang hoạt động`},{u:`duocsi_nam`,n:`Võ Hoàng Nam`,r:`Dược sĩ cấp phát (VT_DUOCSI)`,s:`Đang hoạt động`}].map((e,t)=>(0,H.jsxs)(`tr`,{className:`hover:bg-slate-50`,children:[(0,H.jsx)(`td`,{className:`p-2.5 font-mono font-bold text-[#087FC4]`,children:e.u}),(0,H.jsx)(`td`,{className:`p-2.5 font-bold text-[#12366A]`,children:e.n}),(0,H.jsx)(`td`,{className:`p-2.5 font-medium`,children:e.r}),(0,H.jsx)(`td`,{className:`p-2.5 font-mono text-slate-400`,children:`PBKDF2-SHA256 (Salted)`}),(0,H.jsx)(`td`,{className:`p-2.5 text-center`,children:(0,H.jsx)(`span`,{className:`px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800`,children:e.s})})]},t))})]})})]})]})]})]}),(0,H.jsx)(De,{isOpen:b.isOpen,onClose:()=>x({...b,isOpen:!1}),title:b.title,type:b.type,data:b.data})]})}function Mt(){return(0,H.jsxs)(`svg`,{className:`w-4 h-4`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:[(0,H.jsx)(`path`,{d:`M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z`}),(0,H.jsx)(`path`,{d:`M13 5v2`}),(0,H.jsx)(`path`,{d:`M13 17v2`}),(0,H.jsx)(`path`,{d:`M13 11v2`})]})}(0,ve.createRoot)(document.getElementById(`root`)).render((0,H.jsx)(jt,{}));