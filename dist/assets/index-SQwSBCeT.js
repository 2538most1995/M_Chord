var o=Object.create,h=Object.defineProperty,st=Object.getOwnPropertyDescriptor,ct=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of ct(t))!a.call(e,i)&&i!==n&&(r=st(t,i),h(e,i,{get:r&&r.get&&!r.configurable?r.get:()=>t[i],enumerable:!r||r.enumerable}));return e};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var c=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}function y(){}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)},y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var ee=b.prototype=new y;ee.constructor=b,g(ee,v.prototype),ee.isPureReactComponent=!0;var x=Array.isArray;function te(){}var S={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function ne(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function re(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var w=/\/+/g;function ie(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function ae(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ae(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ie(e,0):a,x(o)?(i=``,c!=null&&(i=c.replace(w,`$&/`)+`/`),ae(o,r,i,``,function(e){return e})):o!=null&&(re(o)&&(o=function(e,t){return ne(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(w,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(x(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ie(a,u),c+=ae(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ie(a,u++),c+=ae(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ae(function(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(te,te):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function oe(e,t,n){if(e==null)return e;var r=[],i=0;return ae(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function se(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ce=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function le(e){var t=S.T,n={};n.types=t===null?null:t.types,S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(te,ce)}catch(e){ce(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}}function ue(e){var t=S.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else le(ue.bind(null,e))}var de={map:oe,forEach:function(e,t,n){oe(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return oe(e,function(){t++}),t},toArray:function(e){return oe(e,function(e){return e})||[]},only:function(e){if(!re(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=de,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.addTransitionType=ue,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!C.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return ne(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)C.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return ne(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=re,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:se}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=le,e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.3.1`})),l=e(((e,t)=>{t.exports=c()})),u=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,x||(x=!0,w());else{var t=n(l);t!==null&&oe(ee,t.startTime-e)}}}var x=!1,te=-1,S=5,C=-1;function ne(){return g?!0:!(e.unstable_now()-C<S)}function re(){if(g=!1,x){var t=e.unstable_now();C=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(te),te=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ne());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&oe(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?w():x=!1}}}var w;if(typeof y==`function`)w=function(){y(re)};else if(typeof MessageChannel<`u`){var ie=new MessageChannel,ae=ie.port2;ie.port1.onmessage=re,w=function(){ae.postMessage(null)}}else w=function(){_(re,0)};function oe(t,n){te=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):S=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(te),te=-1):h=!0,oe(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,x||(x=!0,w()))),r},e.unstable_shouldYield=ne,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),d=e(((e,t)=>{t.exports=u()})),f=e((e=>{var t=l();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),p=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=f()})),m=e((e=>{var t=d(),n=l(),r=p();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function o(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function s(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function c(e){if(a(e)!==e)throw Error(i(188))}function u(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=u(e))!==null)return t;e=e.sibling}return null}function f(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&f(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function m(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function h(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function g(e){var t=[null,null],n=m(e);return n===null||_(t,e,n.child,{foundSelf:!1}),t}function _(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&_(e,t,n.child,r))return!0;n=n.sibling}return!1}function v(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var y=null,b=null;function ee(e,t,n){return e===n||e===t&&(y=e,!0)}function x(e,t,n){return e===n?(b=e,!1):e===t&&(b!==null&&(y=e),!0)}function te(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function S(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var C=Object.assign,ne=Symbol.for(`react.element`),re=Symbol.for(`react.transitional.element`),w=Symbol.for(`react.portal`),ie=Symbol.for(`react.fragment`),ae=Symbol.for(`react.strict_mode`),oe=Symbol.for(`react.profiler`),se=Symbol.for(`react.consumer`),ce=Symbol.for(`react.context`),le=Symbol.for(`react.forward_ref`),ue=Symbol.for(`react.suspense`),de=Symbol.for(`react.suspense_list`),fe=Symbol.for(`react.memo`),pe=Symbol.for(`react.lazy`),me=Symbol.for(`react.activity`),he=Symbol.for(`react.legacy_hidden`),ge=Symbol.for(`react.memo_cache_sentinel`),_e=Symbol.for(`react.view_transition`),ve=Symbol.for(`react.recoverable`),ye=Symbol.iterator;function be(e){return typeof e!=`object`||!e?null:typeof(e=ye&&e[ye]||e[`@@iterator`])==`function`?e:null}var xe=Symbol.for(`react.client.reference`);function Se(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===xe?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ie:return`Fragment`;case oe:return`Profiler`;case ae:return`StrictMode`;case ue:return`Suspense`;case de:return`SuspenseList`;case me:return`Activity`;case _e:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case w:return`Portal`;case ce:return e.displayName||`Context`;case se:return(e._context.displayName||`Context`)+`.Consumer`;case le:var t=e.render;return(e=e.displayName)||(e=t.displayName||t.name||``,e=e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case fe:return(t=e.displayName||null)===null?Se(e.type)||`Memo`:t;case pe:t=e._payload,e=e._init;try{return Se(e(t))}catch{}}return null}var Ce=Array.isArray,T=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we={pending:!1,data:null,method:null,action:null},Te=[],Ee=-1;function D(e){return{current:e}}function O(e){0>Ee||(e.current=Te[Ee],Te[Ee]=null,Ee--)}function k(e,t){Ee++,Te[Ee]=e.current,e.current=t}var et=D(null),tt=D(null),nt=D(null),rt=D(null);function it(e,t){switch(k(nt,t),k(tt,e),k(et,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?g6(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=g6(t),e=_6(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}O(et),k(et,e)}function at(){O(et),O(tt),O(nt)}function ot(e){var t=e.memoizedState;t!==null&&(Cx._currentValue=t.memoizedState,k(rt,e)),t=et.current;var n=_6(t,e.type);t!==n&&(k(tt,e),k(et,n))}function st(e){tt.current===e&&(O(et),O(tt)),rt.current===e&&(O(rt),Cx._currentValue=we)}var ct,lt;function ut(e){if(ct===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ct=t&&t[1]||``,lt=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ct+e+lt}var dt=!1;function ft(e,t){if(!e||dt)return``;dt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{dt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ut(n):``}function pt(e,t){switch(e.tag){case 26:case 27:case 5:return ut(e.type);case 16:return ut(`Lazy`);case 13:return e.child!==t&&t!==null?ut(`Suspense Fallback`):ut(`Suspense`);case 19:return ut(`SuspenseList`);case 0:case 15:return ft(e.type,!1);case 11:return ft(e.type.render,!1);case 1:return ft(e.type,!0);case 31:return ut(`Activity`);case 30:return ut(`ViewTransition`);default:return``}}function mt(e){try{var t=``,n=null;do t+=pt(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var ht=Object.prototype.hasOwnProperty,gt=t.unstable_scheduleCallback,_t=t.unstable_cancelCallback,vt=t.unstable_shouldYield,yt=t.unstable_requestPaint,bt=t.unstable_now,xt=t.unstable_getCurrentPriorityLevel,St=t.unstable_ImmediatePriority,Ct=t.unstable_UserBlockingPriority,wt=t.unstable_NormalPriority,Tt=t.unstable_LowPriority,Et=t.unstable_IdlePriority,en=t.log,tn=t.unstable_setDisableYieldValue,nn=null,rn=null;function an(e){if(typeof en==`function`&&tn(e),rn&&typeof rn.setStrictMode==`function`)try{rn.setStrictMode(nn,e)}catch{}}var on=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(sn(e)/cn|0)|0},sn=Math.log,cn=Math.LN2,ln=256,un=262144,dn=4194304;function fn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function pn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=fn(n)):i=fn(o):i=fn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=fn(n)):i=fn(o):i=fn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function mn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function hn(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-on(n),i=1<<r;t|=e[r],n&=~i}return t}function gn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function _n(){var e=dn;return!((dn<<=1)&62914560)&&(dn=4194304),e}function vn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function yn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function bn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-on(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function xn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-on(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Sn(e,t){var n=t&-t;return((n=n&42?1:Cn(n))&(e.suspendedLanes|t))===0?n:0}function Cn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function wn(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Tn(){var e=E.p;return e===0?(e=window.event)===void 0?32:u5(e.type):e}function En(e,t){var n=E.p;try{return E.p=e,t()}finally{E.p=n}}var er=Math.random().toString(36).slice(2),A=`__reactFiber$`+er,tr=`__reactProps$`+er,nr=`__reactContainer$`+er,rr=`__reactEvents$`+er,ir=`__reactListeners$`+er,ar=`__reactHandles$`+er,or=`__reactResources$`+er,sr=`__reactMarker$`+er,cr=`__reactLoad$`+er;function lr(e){delete e[A],delete e[tr],delete e[ir],delete e[ar]}function ur(e){var t;if(t=e[A])return t;for(var n=e.parentNode;n;){if(t=n[nr]||n[A]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=m8(e);e!==null;){if(n=e[A])return n;e=m8(e)}return t}e=n,n=e.parentNode}return null}function dr(e){if(e=e[A]||e[nr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function fr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function pr(e){var t=e[or];return t||(t=e[or]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function j(e){e[sr]=!0}function mr(e){e[cr]=void 0}var hr=new Set,gr={};function _r(e,t){vr(e,t),vr(e+`Capture`,t)}function vr(e,t){for(gr[e]=t,e=0;e<t.length;e++)hr.add(t[e])}var yr=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),br={},xr={},M=!1;function Sr(){var e=M;return M=!1,e}function Cr(e,t,n){if(ht.call(xr,t)||!ht.call(br,t)&&(yr.test(t)?xr[t]=!0:(br[t]=!0,0))){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function wr(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Tr(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function N(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function Er(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ei(e){if(!e._valueTracker){var t=Er(e)?`checked`:`value`;e._valueTracker=function(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e,t,``+e[t])}}function ti(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Er(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var ni=/[\n"\\]/g;function ri(e){return e.replace(ni,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function ii(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+N(t)):e.value!==``+N(t)&&(e.value=``+N(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):oi(e,N(n)):o===`number`&&e.value==t?oi(e,N(e.value)):oi(e,N(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+N(s):e.removeAttribute(`name`)}function ai(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ei(e);return}n=n==null?``:``+N(n),t=t==null?n:``+N(t),s||t===e.value||(e.value=t),e.defaultValue=t}r=r??i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ei(e)}function oi(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function si(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+N(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ci(e,t,n){t!=null&&((t=``+N(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+N(n)}function li(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Ce(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??(n=``),t=n}n=N(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),ei(e)}function ui(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var di=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function fi(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||di.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function pi(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,M=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(fi(e,a,r),M=!0)}else for(var o in t)t.hasOwnProperty(o)&&fi(e,o,t[o])}function mi(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var hi=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),gi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function _i(e){return gi.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function vi(){}var yi=null;function bi(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var xi=null,Si=null;function Ci(e){var t=dr(e);if(t&&(e=t.stateNode)){var n=e[tr]||null;switch(e=t.stateNode,t.type){case`input`:if(ii(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+ri(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[tr]||null;if(!a)throw Error(i(90));ii(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&ti(r)}break;case`textarea`:ci(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&si(e,!!n.multiple,t,!1)}}}var wi=!1;function Ti(e,t,n){if(wi)return e(t,n);wi=!0;try{return e(t)}finally{if(wi=!1,(xi!==null||Si!==null)&&(T2(),xi&&(t=xi,e=Si,Si=xi=null,Ci(t),e)))for(t=0;t<e.length;t++)Ci(e[t])}}function Ei(e,t){var n=e.stateNode;if(n===null)return null;var r=n[tr]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var ea=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,ta=!1;if(ea)try{var na={};Object.defineProperty(na,"passive",{get:function(){ta=!0}}),window.addEventListener(`test`,na,na),window.removeEventListener(`test`,na,na)}catch{ta=!1}var ra=null,ia=null,aa=null;function oa(){if(aa)return aa;var e,t=ia,n=t.length,r,i=`value`in ra?ra.value:ra.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return aa=i.slice(e,1<r?1-r:void 0)}function sa(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ca(){return!0}function la(){return!1}function ua(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?ca:la,this.isPropagationStopped=la,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=ca)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=ca)},persist:function(){},isPersistent:ca}),t}var da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fa=ua(da),pa=C({},da,{view:0,detail:0}),ma=ua(pa),ha,ga,_a,va=C({},pa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:no,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==_a&&(_a&&e.type===`mousemove`?(ha=e.screenX-_a.screenX,ga=e.screenY-_a.screenY):ga=ha=0,_a=e),ha)},movementY:function(e){return`movementY`in e?e.movementY:ga}}),ya=ua(va),ba=ua(C({},va,{dataTransfer:0})),xa=ua(C({},pa,{relatedTarget:0})),Sa=ua(C({},da,{animationName:0,elapsedTime:0,pseudoElement:0})),Ca=ua(C({},da,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),wa=ua(C({},da,{data:0})),Ta={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Ea={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},eo={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function to(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=eo[e])?!!t[e]:!1}function no(){return to}var ro=ua(C({},pa,{key:function(e){if(e.key){var t=Ta[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=sa(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?Ea[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:no,charCode:function(e){return e.type===`keypress`?sa(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?sa(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),io=ua(C({},va,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),ao=ua(C({},da,{submitter:0})),oo=ua(C({},pa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:no})),so=ua(C({},da,{propertyName:0,elapsedTime:0,pseudoElement:0})),co=ua(C({},va,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),lo=ua(C({},da,{newState:0,oldState:0,source:0})),uo=[9,13,27,32],fo=ea&&`CompositionEvent`in window,po=null;ea&&`documentMode`in document&&(po=document.documentMode);var mo=ea&&`TextEvent`in window&&!po,ho=ea&&(!fo||po&&8<po&&11>=po),go=` `,_o=!1;function vo(e,t){switch(e){case`keyup`:return uo.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function yo(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var bo=!1,xo={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function So(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!xo[e.type]:t===`textarea`}function Co(e,t,n,r){xi?Si?Si.push(r):Si=[r]:xi=r,t=t6(t,`onChange`),0<t.length&&(n=new fa(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var wo=null,To=null;function Eo(e){x3(e,0)}function es(e){if(ti(fr(e)))return e}function ts(e,t){if(e===`change`)return t}var ns=!1;if(ea){var rs;if(ea){var is=`oninput`in document;if(!is){var as=document.createElement(`div`);as.setAttribute(`oninput`,`return;`),is=typeof as.oninput==`function`}rs=is}else rs=!1;ns=rs&&(!document.documentMode||9<document.documentMode)}function os(){wo&&(wo.detachEvent(`onpropertychange`,ss),To=wo=null)}function ss(e){if(e.propertyName===`value`&&es(To)){var t=[];Co(t,To,e,bi(e)),Ti(Eo,t)}}function cs(e,t,n){e===`focusin`?(os(),wo=t,To=n,wo.attachEvent(`onpropertychange`,ss)):e===`focusout`&&os()}function ls(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return es(To)}function us(e,t){if(e===`click`)return es(t)}function ds(e,t){if(e===`input`||e===`change`)return es(t)}var fs=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function ps(e,t){if(fs(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!ht.call(t,i)||!fs(e[i],t[i]))return!1}return!0}function ms(e){if((e=e||(typeof document<`u`?document:void 0))===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function hs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function gs(e,t){var n=hs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=hs(n)}}function _s(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?_s(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function vs(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ms(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=ms(e.document)}return t}function ys(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var bs=ea&&`documentMode`in document&&11>=document.documentMode,xs=null,Ss=null,Cs=null,ws=!1;function Ts(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ws||xs==null||xs!==ms(r)||(r=xs,`selectionStart`in r&&ys(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Cs&&ps(Cs,r)||(Cs=r,r=t6(Ss,`onSelect`),0<r.length&&(t=new fa(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=xs)))}function Es(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ec={animationend:Es(`Animation`,`AnimationEnd`),animationiteration:Es(`Animation`,`AnimationIteration`),animationstart:Es(`Animation`,`AnimationStart`),transitionrun:Es(`Transition`,`TransitionRun`),transitionstart:Es(`Transition`,`TransitionStart`),transitioncancel:Es(`Transition`,`TransitionCancel`),transitionend:Es(`Transition`,`TransitionEnd`)},tc={},nc={};ea&&(nc=document.createElement(`div`).style,`AnimationEvent`in window||(delete ec.animationend.animation,delete ec.animationiteration.animation,delete ec.animationstart.animation),`TransitionEvent`in window||delete ec.transitionend.transition);function rc(e){if(tc[e])return tc[e];if(!ec[e])return e;var t=ec[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in nc)return tc[e]=t[n];return e}var ic=rc(`animationend`),ac=rc(`animationiteration`),oc=rc(`animationstart`),sc=rc(`transitionrun`),cc=rc(`transitionstart`),lc=rc(`transitioncancel`),uc=rc(`transitionend`),dc=new Map,fc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);fc.push(`scrollEnd`);function pc(e,t){dc.set(e,t),_r(t,[e])}var mc=0;function hc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=o2.identifierPrefix;var n=mc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function gc(e){if(e==null||typeof e==`string`)return e;var t=null,n=m2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function _c(e,t){return e=gc(e),(t=gc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var vc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},yc=[],bc=0,xc=0;function Sc(){for(var e=bc,t=xc=bc=0;t<e;){var n=yc[t];yc[t++]=null;var r=yc[t];yc[t++]=null;var i=yc[t];yc[t++]=null;var a=yc[t];if(yc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ec(n,i,a)}}function Cc(e,t,n,r){yc[bc++]=e,yc[bc++]=t,yc[bc++]=n,yc[bc++]=r,xc|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function wc(e,t,n,r){return Cc(e,t,n,r),el(e)}function Tc(e,t){return Cc(e,null,null,t),el(e)}function Ec(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-on(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function el(e){if(50<h2)throw h2=0,g2=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var tl={};function nl(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function rl(e,t,n,r){return new nl(e,t,n,r)}function il(e){return!(!(e=e.prototype)||!e.isReactComponent)}function al(e,t){var n=e.alternate;return n===null?(n=rl(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ol(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function sl(e,t,n,r,a,o){var s=0;if(typeof(r=e)==`function`)il(r)&&(s=1);else if(typeof r==`string`)s=function(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}(e,n,et.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case me:return e=rl(31,n,t,a),e.elementType=me,e.lanes=o,e;case ie:return cl(n.children,a,o,t);case ae:s=8,a|=24;break;case oe:return e=rl(12,n,t,a|2),e.elementType=oe,e.lanes=o,e;case ue:return e=rl(13,n,t,a),e.elementType=ue,e.lanes=o,e;case de:return e=rl(19,n,t,a),e.elementType=de,e.lanes=o,e;case he:case _e:return e=a|32,e=rl(30,n,t,e),e.elementType=_e,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ce:s=10;break e;case se:s=9;break e;case le:s=11;break e;case fe:s=14;break e;case pe:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=rl(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function cl(e,t,n,r){return e=rl(7,e,r,t),e.lanes=n,e}function ll(e,t,n){return e=rl(6,e,null,t),e.lanes=n,e}function ul(e){var t=rl(18,null,null,0);return t.stateNode=e,t}function dl(e,t,n){return t=rl(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var fl=new WeakMap;function pl(e,t){if(typeof e==`object`&&e){var n=fl.get(e);return n===void 0?(t={value:e,source:t,stack:mt(t)},fl.set(e,t),t):n}return{value:e,source:t,stack:mt(t)}}var ml=[],hl=0,gl=null,_l=0,vl=[],yl=0,bl=null,xl=1,Sl=``;function Cl(e,t){ml[hl++]=_l,ml[hl++]=gl,gl=e,_l=t}function wl(e,t,n){vl[yl++]=xl,vl[yl++]=Sl,vl[yl++]=bl,bl=e;var r=xl;e=Sl;var i=32-on(r)-1;r&=~(1<<i),n+=1;var a=32-on(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,xl=1<<32-on(t)+i|n<<i|r,Sl=a+e}else xl=1<<a|n<<i|r,Sl=e}function Tl(e){e.return!==null&&(Cl(e,1),wl(e,1,0))}function El(e){for(;e===gl;)gl=ml[--hl],ml[hl]=null,_l=ml[--hl],ml[hl]=null;for(;e===bl;)bl=vl[--yl],vl[yl]=null,Sl=vl[--yl],vl[yl]=null,xl=vl[--yl],vl[yl]=null}function eu(e,t){vl[yl++]=xl,vl[yl++]=Sl,vl[yl++]=bl,xl=t.id,Sl=t.overflow,bl=e}var tu=null,P=null,F=!1,nu=null,ru=!1,iu=Error(i(519));function au(e){throw du(pl(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),iu}function ou(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[A]=e,t[tr]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<y3.length;n++)Q(y3[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),ai(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),li(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||s6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=vi),t=!0):t=!1,t||au(e,!0)}function su(e){for(tu=e.return;tu;)switch(tu.tag){case 5:case 31:case 13:ru=!1;return;case 27:case 3:ru=!0;return;default:tu=tu.return}}function cu(e){if(e!==tu)return!1;if(!F)return su(e),F=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||y6(e.type,e.memoizedProps)),n=!n),n&&P&&au(e),su(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));P=p8(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));P=p8(e)}else t===27?(t=P,eb(e.type)?(e=f8,f8=null,P=e):P=t):P=tu?d8(e.stateNode.nextSibling):null;return!0}function lu(){P=tu=null,F=!1}function uu(){var e=nu;return e!==null&&(Ey===null?Ey=e:Ey.push.apply(Ey,e),nu=null),e}function du(e){nu===null?nu=[e]:nu.push(e)}var fu=D(null),pu=null,mu=null;function hu(e,t,n){k(fu,t._currentValue),t._currentValue=n}function gu(e){e._currentValue=fu.current,O(fu)}function _u(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function vu(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),_u(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(i(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),_u(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),_u(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function yu(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if((s=s.memoizedProps)!==null){var c=a.type;fs(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===rt.current){if((s=a.alternate)===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Cx]:e.push(Cx))}a=a.return}return e!==null&&vu(t,e,n,r),t.flags|=262144,e!==null}function bu(e){for(e=e.firstContext;e!==null;){if(!fs(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function xu(e){pu=e,mu=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function Su(e){return wu(pu,e)}function Cu(e,t){return pu===null&&xu(e),wu(e,t)}function wu(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},mu===null){if(e===null)throw Error(i(308));mu=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else mu=mu.next=t;return n}var Tu=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Eu=t.unstable_scheduleCallback,ed=t.unstable_NormalPriority,I={$$typeof:ce,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function td(){return{controller:new Tu,data:new Map,refCount:0}}function nd(e){e.refCount--,e.refCount===0&&Eu(ed,function(){e.controller.abort()})}function rd(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var id=null,ad=null,od=0,sd=0,cd=null;function ld(){if(--od===0&&(id=null,ad!==null)){cd!==null&&(cd.status=`fulfilled`);var e=ad;ad=null,sd=0,cd=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ud(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var dd=T.S;T.S=function(e,t){if(n2=bt(),typeof t==`object`&&t&&typeof t.then==`function`&&function(e,t){if(ad===null){var n=ad=[];od=0,sd=h3(),cd={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return od++,t.then(ld,ld),t}(e,t),id!==null)for(var n=n3;n!==null;)rd(n,id),n=n.next;if((n=e.types)!==null){for(var r=n3;r!==null;)rd(r,n),r=r.next;if(sd!==0){(r=id)===null&&(r=id=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}dd!==null&&dd(e,t)};var fd=D(null);function pd(){var e=fd.current;return e===null?G.pooledCache:e}function md(e,t){t===null?k(fd,fd.current):k(fd,t.pool)}function hd(){var e=pd();return e===null?null:{parent:I._currentValue,pool:e}}var gd=Error(i(460)),_d=Error(i(474)),vd=Error(i(542)),yd={then:function(){}};function bd(e){return(e=e.status)===`fulfilled`||e===`rejected`}function xd(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(vi,vi),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Td(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(vi,vi);else{if((e=G)!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Td(e),e}throw Cd=t,gd}}function Sd(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Cd=e,gd):e}}var Cd=null;function wd(){if(Cd===null)throw Error(i(459));var e=Cd;return Cd=null,e}function Td(e){if(e===gd||e===vd)throw Error(i(483))}var Ed=null,ef=0;function tf(e){var t=ef;return ef+=1,Ed===null&&(Ed=[]),xd(Ed,e,t)}function nf(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function rf(e,t){throw t.$$typeof===ne?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function af(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=al(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t=t===null||t.tag!==6?ll(n,e.mode,r):a(t,n),t.return=e,t}function l(e,t,n,r){var i=n.type;return i===ie?(e=d(e,t,n.props.children,r,n.key),nf(e,n),e):(t=t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===pe&&Sd(i)===t.type)?a(t,n.props):sl(n.type,n.key,n.props,null,e.mode,r),nf(t,n),t.return=e,t)}function u(e,t,n,r){return t=t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?dl(n,e.mode,r):a(t,n.children||[]),t.return=e,t}function d(e,t,n,r,i){return t=t===null||t.tag!==7?cl(n,e.mode,r,i):a(t,n),t.return=e,t}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=ll(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case re:return n=sl(t.type,t.key,t.props,null,e.mode,n),nf(n,t),n.return=e,n;case w:return t=dl(t,e.mode,n),t.return=e,t;case pe:return t=Sd(t),f(e,t,n)}if(Ce(t)||be(t))return t=cl(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,tf(t),n);if(t.$$typeof===ce)return f(e,Cu(e,t),n);rf(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case re:return n.key===i?l(e,t,n,r):null;case w:return n.key===i?u(e,t,n,r):null;case pe:return n=Sd(n),p(e,t,n,r)}if(Ce(n)||be(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,tf(n),r);if(n.$$typeof===ce)return p(e,t,Cu(e,n),r);rf(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case re:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case w:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case pe:return r=Sd(r),m(e,t,n,r,i)}if(Ce(r)||be(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,tf(r),i);if(r.$$typeof===ce)return m(e,t,n,Cu(t,r),i);rf(t,r)}return null}function h(c,l,u,d){if(typeof u==`object`&&u&&u.type===ie&&u.key===null&&u.props.ref===void 0&&(u=u.props.children),typeof u==`object`&&u){switch(u.$$typeof){case re:e:{for(var g=u.key;l!==null;){if(l.key===g){if((g=u.type)===ie){if(l.tag===7){n(c,l.sibling),d=a(l,u.props.children),nf(d,u),d.return=c,c=d;break e}}else if(l.elementType===g||typeof g==`object`&&g&&g.$$typeof===pe&&Sd(g)===l.type){n(c,l.sibling),d=a(l,u.props),nf(d,u),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=u.type===ie?cl(u.props.children,c.mode,d,u.key):sl(u.type,u.key,u.props,null,c.mode,d),nf(d,u),d.return=c,c=d}return s(c);case w:e:{for(g=u.key;l!==null;){if(l.key===g){if(l.tag===4&&l.stateNode.containerInfo===u.containerInfo&&l.stateNode.implementation===u.implementation){n(c,l.sibling),d=a(l,u.children||[]),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=dl(u,c.mode,d),d.return=c,c=d}return s(c);case pe:return u=Sd(u),h(c,l,u,d)}if(Ce(u))return function(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),F&&Cl(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return F&&Cl(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),F&&Cl(i,h),l}(c,l,u,d);if(be(u)){if(typeof(g=be(u))!=`function`)throw Error(i(150));return u=g.call(u),function(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),F&&Cl(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return F&&Cl(a,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),F&&Cl(a,g),u}(c,l,u,d)}if(typeof u.then==`function`)return h(c,l,tf(u),d);if(u.$$typeof===ce)return h(c,l,Cu(c,u),d);rf(c,u)}return typeof u==`string`&&u!==``||typeof u==`number`||typeof u==`bigint`?(u=``+u,l!==null&&l.tag===6?(n(c,l.sibling),d=a(l,u)):(n(c,l),d=ll(u,c.mode,d)),d.return=c,c=d,s(c)):n(c,l)}return function(e,t,n,r){try{ef=0;var i=h(e,t,n,r);return Ed=null,i}catch(t){if(t===gd||t===vd)throw t;var a=rl(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var of=af(!0),sf=af(!1),cf=!1;function lf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function uf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function df(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ff(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=el(e),Ec(e,null,n),t}return Cc(e,r,t,n),el(e)}function pf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xn(e,n)}}function mf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var hf=!1;function gf(){if(hf){var e=cd;if(e!==null)throw e}}function _f(e,t,n,r){hf=!1;var i=e.updateQueue;cf=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===sd&&(hf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=C({},d,f);break e;case 2:cf=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),by|=o,e.lanes=o,e.memoizedState=d}}function vf(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function yf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)vf(n[e],t)}var bf=D(null),xf=D(0);function Sf(e,t){e=yy,k(xf,e),k(bf,t),yy=e|t.baseLanes}function Cf(){k(xf,yy),k(bf,bf.current)}function wf(){yy=xf.current,O(bf),O(xf)}var Tf=D(null),Ef=null;function ep(e){var t=e.alternate;k(ap,ap.current&1),k(Tf,e),Ef===null&&(t===null||bf.current!==null||t.memoizedState!==null)&&(Ef=e)}function tp(e){k(ap,ap.current),k(Tf,e),Ef===null&&(Ef=e)}function np(e){e.tag===22?(k(ap,ap.current),k(Tf,e),Ef===null&&(Ef=e)):rp()}function rp(){k(ap,ap.current),k(Tf,Tf.current)}function ip(e){O(Tf),Ef===e&&(Ef=null),O(ap)}var ap=D(0);function op(e,t){k(Tf,Tf.current),k(ap,t)}function sp(e){O(ap),O(Tf),Ef===e&&(Ef=null)}function cp(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||c8(n)||l8(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var lp=0,L=null,R=null,up=null,dp=!1,fp=!1,pp=!1,mp=0,hp=0,gp=null,_p=0;function z(){throw Error(i(321))}function vp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!fs(e[n],t[n]))return!1;return!0}function yp(e,t,n,r,i,a){return lp=a,L=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=e===null||e.memoizedState===null?sg:cg,pp=!1,a=n(r,i),pp=!1,fp&&(a=xp(t,n,r,i)),bp(e),a}function bp(e){T.H=og;var t=R!==null&&R.next!==null;if(lp=0,up=R=L=null,dp=!1,hp=0,gp=null,t)throw Error(i(300));e===null||Tg||(e=e.dependencies)!==null&&bu(e)&&(Tg=!0)}function xp(e,t,n,r){L=e;var a=0;do{if(fp&&(gp=null),hp=0,fp=!1,25<=a)throw Error(i(301));if(a+=1,up=R=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}T.H=lg,o=t(n,r)}while(fp);return o}function Sp(){var e=T.H,t=e.useState()[0];return t=typeof t.then==`function`?tm(t):t,e=e.useState()[0],(R===null?null:R.memoizedState)!==e&&(L.flags|=1024),t}function Cp(){var e=mp!==0;return mp=0,e}function wp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Tp(e){if(dp){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}dp=!1}lp=0,up=R=L=null,fp=!1,hp=mp=0,gp=null}function Ep(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return up===null?L.memoizedState=up=e:up=up.next=e,up}function B(){if(R===null){var e=L.alternate;e=e===null?null:e.memoizedState}else e=R.next;var t=up===null?L.memoizedState:up.next;if(t!==null)up=t,R=e;else{if(e===null)throw L.alternate===null?Error(i(467)):Error(i(310));R=e,e={memoizedState:R.memoizedState,baseState:R.baseState,baseQueue:R.baseQueue,queue:R.queue,next:null},up===null?L.memoizedState=up=e:up=up.next=e}return up}function em(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function tm(e){var t=hp;return hp+=1,gp===null&&(gp=[]),e=xd(gp,e,t),t=L,(up===null?t.memoizedState:up.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?sg:cg),e}function nm(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return tm(e);if(e.$$typeof===ve)return;if(e.$$typeof===ce)return Su(e)}throw Error(i(438,String(e)))}function rm(e){var t=null,n=L.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=L.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??(t={data:[],index:0}),n===null&&(n=em(),L.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ge;return t.index++,n}function im(e,t){return typeof t==`function`?t(e):t}function am(e){return om(B(),R,e)}function om(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(lp&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===sd&&(d=!0);else if((lp&p)===p){u=u.next,p===sd&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,L.lanes|=p,by|=p;f=u.action,pp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,L.lanes|=f,by|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!fs(o,e.memoizedState)&&(Tg=!0,d&&(n=cd)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function sm(e){var t=B(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);fs(o,t.memoizedState)||(Tg=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function cm(e,t,n){var r=L,a=B(),o=F;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!fs((R||a).memoizedState,n);if(s&&(a.memoizedState=n,Tg=!0),a=a.queue,oh(dm.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||up!==null&&!!(up.memoizedState.tag&1),th(e?9:8,{destroy:void 0},um.bind(null,r,a,n,t),null),e){if(r.flags|=2048,G===null)throw Error(i(349));o||lp&127||lm(r,t,n)}return n}function lm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=L.updateQueue)===null?(t=em(),L.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function um(e,t,n,r){t.value=n,t.getSnapshot=r,fm(t)&&pm(e)}function dm(e,t,n){return n(function(){fm(t)&&pm(e)})}function fm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!fs(e,n)}catch{return!0}}function pm(e){var t=Tc(e,2);t!==null&&b2(t,e,2)}function mm(e){var t=Ep();if(typeof e==`function`){var n=e;if(e=n(),pp){an(!0);try{n()}finally{an(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:im,lastRenderedState:e},t}function hm(e,t,n,r){return e.baseState=n,om(e,R,typeof r==`function`?r:im)}function gm(e,t,n,r,a){if(rg(e))throw Error(i(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};T.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,_m(t,o)):(o.next=n.next,t.pending=n.next=o)}}function _m(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=T.T,o={};o.types=a===null?null:a.types,T.T=o;try{var s=n(i,r),c=T.S;c!==null&&c(o,s),vm(e,t,s)}catch(n){bm(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),T.T=a}}else try{a=n(i,r),vm(e,t,a)}catch(n){bm(e,t,n)}}function vm(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){ym(e,t,n)},function(n){return bm(e,t,n)}):ym(e,t,n)}function ym(e,t,n){t.status=`fulfilled`,t.value=n,xm(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,_m(e,n)))}function bm(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,xm(t),t=t.next;while(t!==r)}e.action=null}function xm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Sm(e,t){return t}function Cm(e,t){if(F){var n=G.formState;if(n!==null){e:{var r=L;if(F){if(P){t:{for(var i=P,a=ru;i.nodeType!==8;)if(!a||(i=d8(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){P=d8(i.nextSibling),r=i.data===`F!`;break e}}au(r)}r=!1}r&&(t=n[0])}}return n=Ep(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sm,lastRenderedState:t},n.queue=r,n=eg.bind(null,L,r),r.dispatch=n,r=mm(!1),a=ng.bind(null,L,!1,r.queue),r=Ep(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=gm.bind(null,L,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function wm(e){return Tm(B(),R,e)}function Tm(e,t,n){if(t=om(e,t,Sm)[0],e=am(im)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=tm(t)}catch(e){throw e===gd?vd:e}else r=t;t=B();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(L.flags|=2048,th(9,{destroy:void 0},Em.bind(null,i,n),null)),[r,a,e]}function Em(e,t){e.action=t}function eh(e){var t=B(),n=R;if(n!==null)return Tm(t,n,e);B(),t=t.memoizedState,n=B();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function th(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=L.updateQueue)===null&&(t=em(),L.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function nh(){return B().memoizedState}function rh(e,t,n,r){var i=Ep();L.flags|=e,i.memoizedState=th(1|t,{destroy:void 0},n,r===void 0?null:r)}function ih(e,t,n,r){var i=B();r=r===void 0?null:r;var a=i.memoizedState.inst;R!==null&&r!==null&&vp(r,R.memoizedState.deps)?i.memoizedState=th(t,a,n,r):(L.flags|=e,i.memoizedState=th(1|t,a,n,r))}function ah(e,t){rh(8390656,8,e,t)}function oh(e,t){ih(2048,8,e,t)}function sh(e){var t=B().memoizedState;return function(e){L.flags|=4;var t=L.updateQueue;if(t===null)t=em(),L.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}({ref:t,nextImpl:e}),function(){if(W&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function ch(e,t){return ih(4,2,e,t)}function lh(e,t){return ih(4,4,e,t)}function uh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function dh(e,t,n){n=n==null?null:n.concat([e]),ih(4,4,uh.bind(null,t,e),n)}function fh(){}function ph(e,t){var n=B();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&vp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function mh(e,t){var n=B();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&vp(t,r[1]))return r[0];if(r=e(),pp){an(!0);try{e()}finally{an(!1)}}return n.memoizedState=[r,t],r}function hh(e,t,n){return n===void 0||lp&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=v2(),L.lanes|=e,by|=e,n)}function gh(e,t,n,r){return fs(n,t)?n:bf.current===null?!(lp&106)||lp&0x40000000&&!(q&261930)?(Tg=!0,e.memoizedState=n):(e=v2(),L.lanes|=e,by|=e,t):(e=hh(e,n,r),fs(e,t)||(Tg=!0),e)}function _h(e,t,n,r,i){var a=E.p;E.p=a!==0&&8>a?a:8;var o=T.T,s={};s.types=o===null?null:o.types,T.T=s,ng(e,!1,t,n);try{var c=i(),l=T.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?tg(e,t,ud(c,r),_2(e)):tg(e,t,r,_2(e))}catch(n){tg(e,t,{then:function(){},status:`rejected`,reason:n},_2())}finally{E.p=a,o!==null&&s.types!==null&&(o.types=s.types),T.T=o}}function vh(){}function yh(e,t,n,r){if(e.tag!==5)throw Error(i(476));_h(e,bh(e).queue,t,we,n===null?vh:function(){return xh(e),n(r)})}function bh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:we,baseState:we,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:im,lastRenderedState:we},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:im,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function xh(e){var t=bh(e);t.next===null&&(t=e.alternate.memoizedState),tg(e,t.next.queue,{},_2())}function Sh(){return Su(Cx)}function Ch(){return B().memoizedState}function wh(){return B().memoizedState}function Th(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=_2();e=df(n);var r=ff(t,e,n);r!==null&&(b2(r,t,n),pf(r,t,n)),t={cache:td()},e.payload=t;return}t=t.return}}function Eh(e,t,n){var r=_2();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},rg(e)?ig(t,n):(n=wc(e,t,n,r))!==null&&(b2(n,e,r),ag(n,t,r))}function eg(e,t,n){tg(e,t,n,_2())}function tg(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(rg(e))ig(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,fs(s,o))return Cc(e,t,i,0),G===null&&Sc(),!1}catch{}if((n=wc(e,t,i,r))!==null)return b2(n,e,r),ag(n,t,r),!0}return!1}function ng(e,t,n,r){if(r={lane:2,revertLane:h3(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},rg(e)){if(t)throw Error(i(479))}else(t=wc(e,n,r,2))!==null&&b2(t,e,2)}function rg(e){var t=e.alternate;return e===L||t!==null&&t===L}function ig(e,t){fp=dp=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ag(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xn(e,n)}}var og={readContext:Su,use:nm,useCallback:z,useContext:z,useEffect:z,useImperativeHandle:z,useLayoutEffect:z,useInsertionEffect:z,useMemo:z,useReducer:z,useRef:z,useState:z,useDebugValue:z,useDeferredValue:z,useTransition:z,useSyncExternalStore:z,useId:z,useHostTransitionStatus:z,useFormState:z,useActionState:z,useOptimistic:z,useMemoCache:z,useCacheRefresh:z,useEffectEvent:z},sg={readContext:Su,use:nm,useCallback:function(e,t){return Ep().memoizedState=[e,t===void 0?null:t],e},useContext:Su,useEffect:ah,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),rh(4194308,4,uh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return rh(4194308,4,e,t)},useInsertionEffect:function(e,t){rh(4,2,e,t)},useMemo:function(e,t){var n=Ep();t=t===void 0?null:t;var r=e();if(pp){an(!0);try{e()}finally{an(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Ep();if(n!==void 0){var i=n(t);if(pp){an(!0);try{n(t)}finally{an(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Eh.bind(null,L,e),[r.memoizedState,e]},useRef:function(e){var t=Ep();return e={current:e},t.memoizedState=e},useState:function(e){e=mm(e);var t=e.queue,n=eg.bind(null,L,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:fh,useDeferredValue:function(e,t){return hh(Ep(),e,t)},useTransition:function(){var e=mm(!1);return e=_h.bind(null,L,e.queue,!0,!1),Ep().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=L,a=Ep();if(F){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),G===null)throw Error(i(349));q&127||lm(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ah(dm.bind(null,r,o,e),[e]),r.flags|=2048,th(9,{destroy:void 0},um.bind(null,r,o,n,t),null),n},useId:function(){var e=Ep(),t=G.identifierPrefix;if(F){var n=Sl,r=xl;n=(r&~(1<<32-on(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=mp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=_p++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Sh,useFormState:Cm,useActionState:Cm,useOptimistic:function(e){var t=Ep();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=ng.bind(null,L,!0,n),n.dispatch=t,[e,t]},useMemoCache:rm,useCacheRefresh:function(){return Ep().memoizedState=Th.bind(null,L)},useEffectEvent:function(e){var t=Ep(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},cg={readContext:Su,use:nm,useCallback:ph,useContext:Su,useEffect:oh,useImperativeHandle:dh,useInsertionEffect:ch,useLayoutEffect:lh,useMemo:mh,useReducer:am,useRef:nh,useState:function(){return am(im)},useDebugValue:fh,useDeferredValue:function(e,t){return gh(B(),R.memoizedState,e,t)},useTransition:function(){var e=am(im)[0],t=B().memoizedState;return[typeof e==`boolean`?e:tm(e),t]},useSyncExternalStore:cm,useId:Ch,useHostTransitionStatus:Sh,useFormState:wm,useActionState:wm,useOptimistic:function(e,t){return hm(B(),R,e,t)},useMemoCache:rm,useCacheRefresh:wh,useEffectEvent:sh},lg={readContext:Su,use:nm,useCallback:ph,useContext:Su,useEffect:oh,useImperativeHandle:dh,useInsertionEffect:ch,useLayoutEffect:lh,useMemo:mh,useReducer:sm,useRef:nh,useState:function(){return sm(im)},useDebugValue:fh,useDeferredValue:function(e,t){var n=B();return R===null?hh(n,e,t):gh(n,R.memoizedState,e,t)},useTransition:function(){var e=sm(im)[0],t=B().memoizedState;return[typeof e==`boolean`?e:tm(e),t]},useSyncExternalStore:cm,useId:Ch,useHostTransitionStatus:Sh,useFormState:eh,useActionState:eh,useOptimistic:function(e,t){var n=B();return R===null?(n.baseState=e,[e,n.queue.dispatch]):hm(n,R,e,t)},useMemoCache:rm,useCacheRefresh:wh,useEffectEvent:sh};function ug(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:C({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var dg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=_2(),i=df(r);i.payload=t,n!=null&&(i.callback=n),(t=ff(e,i,r))!==null&&(b2(t,e,r),pf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=_2(),i=df(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=ff(e,i,r))!==null&&(b2(t,e,r),pf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=_2(),r=df(n);r.tag=2,t!=null&&(r.callback=t),(t=ff(e,r,n))!==null&&(b2(t,e,n),pf(t,e,n))}};function fg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!ps(n,r)||!ps(i,a):!0}function pg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&dg.enqueueReplaceState(t,t.state,null)}function mg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=C({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function hg(e){vc(e)}function gg(e){console.error(e)}function _g(e){vc(e)}function vg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function yg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function bg(e,t,n){return n=df(n),n.tag=3,n.payload={element:null},n.callback=function(){vg(e,t)},n}function xg(e){return e=df(e),e.tag=3,e}function Sg(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){yg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){yg(t,n,r),typeof i!=`function`&&(a2===null?a2=new Set([this]):a2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Cg(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&yu(t,n,a,!0),(n=Tf.current)!==null){switch(n.tag){case 31:case 13:case 19:return Ef===null?a4():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===yd?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),w4(e,r,a)),!1;case 22:return n.flags|=65536,r===yd?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),w4(e,r,a)),!1}throw Error(i(435,n.tag))}return w4(e,r,a),a4(),!1}if(F)return(t=Tf.current)===null?(r!==iu&&(t=Error(i(423),{cause:r}),du(pl(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=pl(r,n),a=bg(e.stateNode,r,a),mf(e,a),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==iu&&(e=Error(i(422),{cause:r}),du(pl(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=pl(o,n),Ty===null?Ty=[o]:Ty.push(o),Y!==4&&(Y=2),t===null)return!0;r=pl(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=bg(n.stateNode,r,e),mf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(a2===null||!a2.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=xg(a),Sg(a,e,n,r),mf(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var wg=Error(i(461)),Tg=!1;function Eg(e,t,n,r){t.child=e===null?sf(t,null,n,r):of(t,e.child,n,r)}function e_(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return xu(t),r=yp(e,t,n,o,a,i),s=Cp(),e!==null&&!Tg?(wp(e,t,i),e1(e,t,i)):(F&&s&&Tl(t),t.flags|=1,Eg(e,t,r,i),t.child)}function t_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!il(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,n_(e,t,a,r,i)):(e=sl(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!t1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?ps:n,n(o,r)&&e.ref===t.ref)return e1(e,t,i)}return t.flags|=1,e=al(a,r),e.ref=t.ref,e.return=t,t.child=e}function n_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(ps(a,r)&&e.ref===t.ref){if(Tg=!1,t.pendingProps=r=a,t1(e,i))e.flags&131072&&(Tg=!0);else return t.lanes=e.lanes,e1(e,t,i)}}return u_(e,t,n,r,i)}function r_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return a_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&md(t,a===null?null:a.cachePool),a===null?Cf():Sf(t,a),np(t);else return r=t.lanes=536870912,a_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&md(t,null),Cf(),rp()):(md(t,a.cachePool),Sf(t,a),rp(),t.memoizedState=null);return Eg(e,t,i,n),t.child}function i_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function a_(e,t,n,r,i){var a=pd();return a=a===null?null:{parent:I._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&md(t,null),Cf(),np(t),e!==null&&yu(e,t,r,!0),t.childLanes=i,null}function o_(e,t){return t=y_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function s_(e,t,n){return of(t,e.child,null,n),e=o_(t,t.pendingProps),e.flags|=2,ip(t),t.memoizedState=null,e}function c_(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(F){if(r.mode===`hidden`)return e=o_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},i_(null,e);if(tp(t),(e=P)?(e=s8(e,ru),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:bl===null?null:{id:xl,overflow:Sl},retryLane:536870912,hydrationErrors:null},n=ul(e),n.return=t,t.child=n,tu=t,P=null)):e=null,e===null)throw au(t);return t.lanes=536870912,null}return o_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(tp(t),a){if(t.flags&256)t.flags&=-257,t=s_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Tg||yu(e,t,n,!1),a=(n&e.childLanes)!==0,Tg||a){if(bf.current===null){if((r=G)!==null&&(s=Sn(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,Tc(e,s),b2(r,e,s),wg;a4()}t=s_(e,t,n)}else e=o.treeContext,P=d8(s.nextSibling),tu=t,F=!0,nu=null,ru=!1,e!==null&&eu(t,e),t=o_(t,r),t.flags|=0x8001000;return t}return e=al(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function l_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function u_(e,t,n,r,i){return xu(t),n=yp(e,t,n,r,void 0,i),r=Cp(),e!==null&&!Tg?(wp(e,t,i),e1(e,t,i)):(F&&r&&Tl(t),t.flags|=1,Eg(e,t,n,i),t.child)}function d_(e,t,n,r,i,a){return xu(t),t.updateQueue=null,n=xp(t,r,n,i),bp(e),r=Cp(),e!==null&&!Tg?(wp(e,t,a),e1(e,t,a)):(F&&r&&Tl(t),t.flags|=1,Eg(e,t,n,a),t.child)}function f_(e,t,n,r,i){if(xu(t),t.stateNode===null){var a=tl,o=n.contextType;typeof o==`object`&&o&&(a=Su(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=dg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},lf(t),o=n.contextType,a.context=typeof o==`object`&&o?Su(o):tl,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(ug(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&dg.enqueueReplaceState(a,a.state,null),_f(t,r,a,i),gf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=mg(n,s);a.props=c;var l=a.context,u=n.contextType;o=tl,typeof u==`object`&&u&&(o=Su(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&pg(t,a,r,o),cf=!1;var f=t.memoizedState;a.state=f,_f(t,r,a,i),gf(),l=t.memoizedState,s||f!==l||cf?(typeof d==`function`&&(ug(t,n,d,r),l=t.memoizedState),(c=cf||fg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,uf(e,t),o=t.memoizedProps,u=mg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=tl,typeof l==`object`&&l&&(c=Su(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&pg(t,a,r,c),cf=!1,f=t.memoizedState,a.state=f,_f(t,r,a,i),gf();var p=t.memoizedState;o!==d||f!==p||cf||e!==null&&e.dependencies!==null&&bu(e.dependencies)?(typeof s==`function`&&(ug(t,n,s,r),p=t.memoizedState),(u=cf||fg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&bu(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,l_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=of(t,e.child,null,i),t.child=of(t,null,n,i)):Eg(e,t,n,i),t.memoizedState=a.state,e=t.child):e=e1(e,t,i),e}function p_(e,t,n,r){return lu(),t.flags|=256,Eg(e,t,n,r),t.child}var m_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function h_(e){return{baseLanes:e,cachePool:hd()}}function g_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Cy),e}function __(e,t,n){var r=t.pendingProps,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(ap.current&2)),s&&(a=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(F){if(a?ep(t):rp(),(e=P)?(e=s8(e,ru),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:bl===null?null:{id:xl,overflow:Sl},retryLane:536870912,hydrationErrors:null},n=ul(e),n.return=t,t.child=n,tu=t,P=null)):e=null,e===null)throw au(t);return t.lanes=l8(e)?32:536870912,null}return o=r.children,r=r.fallback,a?(rp(),a=t.mode,o=y_({mode:`hidden`,children:o},a),r=cl(r,a,n,null),o.return=t,r.return=t,o.sibling=r,t.child=o,r=t.child,r.memoizedState=h_(n),r.childLanes=g_(e,s,n),t.memoizedState=m_,i_(null,r)):(ep(t),v_(t,o))}var c=e.memoizedState;if(c!==null){var l=c.dehydrated;if(l!==null)return function(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(ep(t),t.flags&=-257,b_(e,t,c)):t.memoizedState===null?(rp(),o=a.fallback,s=t.mode,a=y_({mode:`visible`,children:a.children},s),o=cl(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,of(t,e.child,null,c),a=t.child,a.memoizedState=h_(c),a.childLanes=g_(e,r,c),t.memoizedState=m_,i_(null,a)):(rp(),t.child=e.child,t.flags|=128,null);if(ep(t),l8(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,du({value:a,source:null,stack:null})),b_(e,t,c)}if(Tg||yu(e,t,c,!1),r=(c&e.childLanes)!==0,Tg||r){if(bf.current!==null)return b_(e,t,c);if((r=G)!==null&&(a=Sn(r,c))!==0&&a!==s.retryLane)throw s.retryLane=a,Tc(e,a),b2(r,e,a),wg;return c8(o)||a4(),b_(e,t,c)}return c8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,P=d8(o.nextSibling),tu=t,F=!0,nu=null,ru=!1,e!==null&&eu(t,e),t=v_(t,a.children),t.flags|=0x8001000,t)}(e,t,o,s,r,l,c,n)}return a?(rp(),a=r.fallback,o=t.mode,c=e.child,l=c.sibling,r=al(c,{mode:`hidden`,children:r.children}),r.subtreeFlags=c.subtreeFlags&0x47f00000,l===null?(a=cl(a,o,n,null),a.flags|=2):a=al(l,a),a.return=t,r.return=t,r.sibling=a,t.child=r,i_(null,r),r=t.child,(a=e.child.memoizedState)===null?a=h_(n):((o=a.cachePool)===null?o=hd():(c=I._currentValue,o=o.parent===c?o:{parent:c,pool:c}),a={baseLanes:a.baseLanes|n,cachePool:o}),r.memoizedState=a,r.childLanes=g_(e,s,n),t.memoizedState=m_,i_(e.child,r)):(ep(t),n=e.child,e=n.sibling,n=al(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((s=t.deletions)===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function v_(e,t){return t=y_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function y_(e,t){return e=rl(22,e,null,t),e.lanes=0,e}function b_(e,t,n){return of(t,e.child,null,n),e=v_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function x_(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),_u(e.return,t,n)}function S_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&cp(n)===null&&(t=e),e=e.sibling}return t}function C_(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function w_(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function T_(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=ap.current;if(t.flags&128)return op(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,op(t,o),i===`backwards`&&e!==null?(w_(e),Eg(e,t,r,n),w_(e)):Eg(e,t,r,n),r=F?_l:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&x_(e,n,t);else if(e.tag===19)x_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=S_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,w_(t)),C_(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&cp(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}C_(t,!0,n,null,a,r);break;case`together`:C_(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=S_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),C_(t,!1,i,n,a,r)}return t.child}function E_(e,t,n){var r=t.pendingProps;return hu(t,t.type,r.value),Eg(e,t,r.children,n),t.child}function e1(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),by|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(yu(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=al(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=al(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function t1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&bu(e))}function n1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Tg=!0;else{if(!t1(e,n)&&!(t.flags&128))return Tg=!1,function(e,t,n){switch(t.tag){case 3:it(t,t.stateNode.containerInfo),hu(t,I,e.memoizedState.cache),lu();break;case 27:case 5:ot(t);break;case 4:it(t,t.stateNode.containerInfo);break;case 10:hu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,tp(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return ep(t),t.flags|=128,null;r=yu(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?__(e,t,n):(ep(t),(e=e1(e,t,n))===null?null:e.sibling)}ep(t);break;case 19:if(t.flags&128)return T_(e,t,n);if(i=!!(e.flags&128),(r=(n&t.childLanes)!==0)||(yu(e,t,n,!1),r=(n&t.childLanes)!==0),i){if(r)return T_(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),op(t,ap.current),r)break;return null;case 22:return t.lanes=0,r_(e,t,n,t.pendingProps);case 24:hu(t,I,e.memoizedState.cache)}return e1(e,t,n)}(e,t,n);Tg=!!(e.flags&131072)}}else Tg=!1,F&&t.flags&1048576&&wl(t,_l,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=Sd(t.elementType),t.type=e,typeof e==`function`)il(e)?(r=mg(e,r),t.tag=1,t=f_(null,t,e,r,n)):(t.tag=0,t=u_(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===le){t.tag=11,t=e_(null,t,e,r,n);break e}if(a===fe){t.tag=14,t=t_(null,t,e,r,n);break e}if(a===ce){t.tag=10,t.type=e,t=E_(null,t,n);break e}}throw t=Se(e)||e,Error(i(306,t,``))}}return t;case 0:return u_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=mg(r,t.pendingProps),f_(e,t,r,a,n);case 3:e:{if(it(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,uf(e,t),_f(t,r,null,n);var s=t.memoizedState;if(r=s.cache,hu(t,I,r),r!==o.cache&&vu(t,[I],n,!0),gf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=p_(e,t,r,n);break e}if(r!==a){a=pl(Error(i(424)),t),du(a),t=p_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,P=d8(e.firstChild),tu=t,F=!0,nu=null,ru=!0,n=sf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(lu(),r===a){t=e1(e,t,n);break e}Eg(e,t,r,n)}t=t.child}return t;case 26:return l_(e,t),e===null?(n=w8(t.type,null,t.pendingProps,null))?t.memoizedState=n:F||(t.stateNode=v6(t.type,t.pendingProps,nt.current,t)):t.memoizedState=w8(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ot(t),e===null&&F&&(r=t.stateNode=h8(t.type,t.pendingProps,nt.current),tu=t,ru=!0,a=P,eb(t.type)?(f8=a,P=d8(r.firstChild)):P=a),Eg(e,t,t.pendingProps.children,n),l_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&F&&((a=r=P)&&((r=a8(r,t.type,t.pendingProps,ru))===null?a=!1:(t.stateNode=r,tu=t,P=d8(r.firstChild),ru=!1,a=!0)),a||au(t)),ot(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,y6(a,o)?r=null:s!==null&&y6(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=yp(e,t,Sp,null,null,n),Cx._currentValue=a),l_(e,t),Eg(e,t,r,n),t.child;case 6:return e===null&&F&&((e=n=P)&&((n=o8(n,t.pendingProps,ru))===null?e=!1:(t.stateNode=n,tu=t,P=null,e=!0)),e||au(t)),null;case 13:return __(e,t,n);case 4:return it(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=of(t,null,r,n):Eg(e,t,r,n),t.child;case 11:return e_(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,l_(e,t),Eg(e,t,r,n),t.child;case 8:case 12:return Eg(e,t,t.pendingProps.children,n),t.child;case 10:return E_(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,xu(t),a=Su(a),r=r(a),t.flags|=1,Eg(e,t,r,n),t.child;case 14:return t_(e,t,t.type,t.pendingProps,n);case 15:return n_(e,t,t.type,t.pendingProps,n);case 19:return T_(e,t,n);case 31:return c_(e,t,n);case 22:return r_(e,t,n,t.pendingProps);case 24:return xu(t),r=Su(I),e===null?((a=pd())===null&&(a=G,o=td(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},lf(t),hu(t,I,a)):((e.lanes&n)!==0&&(uf(e,t),_f(t,null,null,n),gf()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,hu(t,I,r),r!==a.cache&&vu(t,[I],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),hu(t,I,r))),Eg(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:F&&Tl(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:l_(e,t),Eg(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function r1(e){e.flags|=4}function i1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?dx(t,r):dx(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(n4())e.flags|=8192;else throw Cd=yd,_d}}else e.flags&=-16777217}function a1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!fx(t)){if(n4())e.flags|=8192;else throw Cd=yd,_d}}function o1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:_n(),e.lanes|=t,wy|=t)}function s1(e,t){if(!F)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function c1(e,t,n){var r=t.pendingProps;switch(El(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),gu(I),at(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(cu(t)?r1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,uu())),V(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(r1(t),o===null?(V(t),i1(t,a,null,r,n)):(V(t),a1(t,o))):o?o===e.memoizedState?(V(t),t.flags&=-16777217):(r1(t),V(t),a1(t,o)):((e=e.memoizedProps)!==r&&r1(t),V(t),i1(t,a,e,r,n)),null;case 27:if(st(t),n=nt.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&r1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}e=et.current,cu(t)?ou(t,e):(e=h8(a,r,n),t.stateNode=e,r1(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(st(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&r1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}if(o=et.current,cu(t))ou(t,o);else{var s=h6(nt.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[A]=t,o[tr]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,l6(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&r1(t)}}return V(t),t.subtreeFlags&=-33554433,i1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&r1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=nt.current,cu(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(a=tu)!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[A]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||s6(e.nodeValue,n)))||au(t,!0)}else e=h6(e).createTextNode(r),e[A]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=cu(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(557));e[A]=t}else lu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=uu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ip(t),t):(ip(t),null);if(t.flags&128)throw Error(i(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=cu(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(i(317));a[A]=t}else lu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),a=!1}else a=uu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(ip(t),t):(ip(t),null)}return ip(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),o1(t,t.updateQueue),V(t),null);case 4:return at(),e===null&&w3(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return gu(t.type),V(t),null;case 19:if(sp(t),(r=t.memoizedState)===null)return V(t),null;if(a=!!(t.flags&128),(o=r.rendering)===null){if(a)s1(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=cp(e))!==null){for(t.flags|=128,s1(r,!1),e=o.updateQueue,t.updateQueue=e,o1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ol(n,e),n=n.sibling;return op(t,ap.current&1|2),F&&Cl(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&bt()>r2&&(t.flags|=128,a=!0,s1(r,!1),t.lanes=4194304)}}else{if(!a){if((e=cp(o))!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,o1(t,e),s1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!F)return V(t),null}else 2*bt()-r.renderingStartTime>r2&&n!==536870912&&(t.flags|=128,a=!0,s1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=bt(),e.sibling=null,o=ap.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||F?op(t,o):(n=o,k(Tf,t),k(ap,n),Ef===null&&(Ef=t)),F&&Cl(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return ip(t),wf(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),(n=t.updateQueue)!==null&&o1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&O(fd),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),gu(I),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(i(156,t.tag))}function l1(e,t){switch(El(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return gu(I),at(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return st(t),null;case 31:if(t.memoizedState!==null){if(ip(t),t.alternate===null)throw Error(i(340));lu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(ip(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));lu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return sp(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return at(),null;case 10:return gu(t.type),null;case 22:case 23:return ip(t),wf(),e!==null&&O(fd),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return gu(I),null;default:return null}}function u1(e,t){switch(El(t),t.tag){case 3:gu(I),at();break;case 26:case 27:case 5:st(t);break;case 4:at();break;case 31:t.memoizedState!==null&&ip(t);break;case 13:ip(t);break;case 19:sp(t);break;case 10:gu(t.type);break;case 22:case 23:ip(t),wf(),e!==null&&O(fd);break;case 24:gu(I)}}function d1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function f1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function p1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{yf(t,n)}catch(t){Z(e,e.return,t)}}}function m1(e,t,n){n.props=mg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function h1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=hc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=db(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new fb(e);f(e.child,!1,e8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function g1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function _1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)n8(e.stateNode,t[n])}function v1(e){for(var t=e.return;t!==null&&(x1(t)&&n8(e.stateNode,t.stateNode),!b1(t));)t=t.return}function y1(e){for(var t=e.return;t!==null&&(x1(t)&&r8(e.stateNode,t.stateNode),!b1(t));)t=t.return}function b1(e){return e.tag===5||e.tag===3||e.tag===27}function x1(e){return e&&e.tag===7&&e.stateNode!==null}function S1(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function C1(e,t,n){try{var r=e.stateNode;d6(r,e.type,n,t),r[tr]=t}catch(t){Z(e,e.return,t)}}function w1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&eb(e.type)||e.tag===4}function T1(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||w1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&eb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function E1(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=vi)),_1(e,r),M=!0;else if(i!==4&&(i===27&&(_1(e,r),r=null,eb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(E1(e,t,n,r),e=e.sibling;e!==null;)E1(e,t,n,r),e=e.sibling}function e0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),_1(e,r),M=!0;else if(i!==4&&(i===27&&(_1(e,r),r=null,eb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(e0(e,t,n,r),e=e.sibling;e!==null;)e0(e,t,n,r),e=e.sibling}function t0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);l6(t,r,n),t[A]=e,t[tr]=n}catch(t){Z(e,e.return,t)}}var n0=!1,r0=null;function i0(e){(e.tag===30||e.subtreeFlags&33554432)&&(n0=!0)}var a0=null;function o0(){var e=a0;return a0=null,e}var s0=0;function c0(e,t,n,r,i){return s0=0,l0(e.child,t,n,r,i)}function l0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=ob(o);r.push(s),s.view&&(a=!0)}else a||ob(o).view&&(a=!0);n0=!0,rb(o,s0===0?t:t+`_`+s0,n),s0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||l0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function u0(e,t){for(;e!==null;)e.tag===5?ib(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||u0(e.child,t),e=e.sibling}function d0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(d0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;(t=_c(t.default,t.share))!==`none`&&(c0(e,n,t,null,!1)||u0(e.child,!1))}e=e.sibling}}function f0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=hc(r,n),a=_c(r.default,n.paired?r.share:r.enter);a===`none`?d0(e):c0(e,i,a,null,!1)?(d0(e),n.paired||t||y2(e,r.onEnter)):u0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)f0(e,t),e=e.sibling;else d0(e)}function p0(e){if(r0!==null&&r0.size!==0){var t=r0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=_c(n.default,n.share);if(a!==`none`&&(c0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,y2(e,n.onShare)):u0(e.child,!1)),t.delete(r),t.size===0)break}}}p0(e)}e=e.sibling}}}function m0(e){if(e.tag===30){var t=e.memoizedProps,n=hc(t,e.stateNode),r=r0===null?void 0:r0.get(n),i=_c(t.default,r===void 0?t.exit:t.share);i!==`none`&&(c0(e,n,i,null,!1)?r===void 0?y2(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,r0.delete(n),y2(e,t.onShare)):u0(e.child,!1)),r0!==null&&p0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)m0(e),e=e.sibling;else r0!==null&&p0(e)}function h0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=hc(t,e.stateNode);t=_c(t.default,t.update),e.flags&=-5,t!==`none`&&c0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&h0(e);e=e.sibling}}function g0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,u0(e.child,!1))}g0(e)}e=e.sibling}}function _0(e){if(e.tag===30)e.stateNode.paired=null,u0(e.child,!1),g0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)_0(e),e=e.sibling;else g0(e)}function v0(e){for(e=e.child;e!==null;)e.tag===30?u0(e.child,!1):e.subtreeFlags&33554432&&v0(e),e=e.sibling}function y0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&s0<a.length){var l=a[s0],u=ob(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&rb(c,s0===0?n:n+`_`+s0,i),s&&e.flags&4||(a0===null&&(a0=[]),a0.push(c,s0===0?r:r+`_`+s0,t.memoizedProps)),s0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:y0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function b0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=hc(n,r),a=_c(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;s0=0,i=y0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||y2(e,n.onUpdate))}else e.subtreeFlags&33554432&&b0(e,t);e=e.sibling}}var x0=!1,H=!1,S0=!1,C0=!1,w0=typeof WeakSet==`function`?WeakSet:Set,T0=null,E0=!1,ev=!1,tv=!1,nv=!1;function rv(e,t,n){if(e=e.containerInfo,p6=r5,e=vs(e),ys(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r=r||{start:0,end:0}}else r=null;for(m6={focusedElem:e,selectionRange:r},r5=!1,n=(n&335544064)===n,T0=t,t=n?9270:1024;T0!==null;){if(e=T0,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&m0(r[a]);if(e.alternate===null&&e.flags&2)n&&i0(e),iv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&m0(r),iv(n);continue}if(r!==null&&r.memoizedState!==null){n&&i0(e),iv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,T0=r):(n&&h0(e),iv(n))}}r0=null}function iv(e){for(;T0!==null;){var t=T0,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=mg(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)i8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:i8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=hc(r.memoizedProps,r.stateNode),a=t.memoizedProps,(a=_c(a.default,a.update))!==`none`&&c0(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if((r=t.sibling)!==null){r.return=t.return,T0=r;break}T0=t.return}}function av(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Cv(e,n),r&4&&d1(5,n);break;case 1:if(Cv(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=mg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&p1(n),r&512&&h1(n,n.return);break;case 3:if(Cv(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{yf(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&t0(n);case 26:case 5:Cv(e,n),t===null&&r&4&&S1(n),r&512&&h1(n,n.return);break;case 12:Cv(e,n);break;case 31:Cv(e,n),r&4&&pv(e,n);break;case 13:Cv(e,n),r&4&&mv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=e3.bind(null,n),u8(e,n));break;case 22:if(!(r=n.memoizedState!==null||x0)){var a=t!==null&&t.memoizedState!==null||H;t=x0,i=H,x0=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Tv(e,n,r)):Cv(e,n),x0=t,H=i}break;case 30:Cv(e,n),r&512&&h1(n,n.return);break;case 7:r&512&&h1(n,n.return);default:Cv(e,n)}}function ov(e,t){for(e=e.child;e!==null;)sv(e,t),e=e.sibling}function sv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}cv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,M=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?nb(s,!0):nb(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&ov(e,t);break;default:ov(e,t)}}function cv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:sv(n,r);break e;case 22:n.memoizedState===null&&cv(n,r);break e;default:cv(n,r)}}e=e.sibling}}function lv(e){var t=e.alternate;t!==null&&(e.alternate=null,lv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&lr(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,uv=!1;function dv(e,t,n){for(n=n.child;n!==null;)fv(e,t,n),n=n.sibling}function fv(e,t,n){if(rn&&typeof rn.onCommitFiberUnmount==`function`)try{rn.onCommitFiberUnmount(nn,n)}catch{}switch(n.tag){case 26:H||g1(n,t),dv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:H||g1(n,t),y1(n);var r=U,i=uv;eb(n.type)&&(U=n.stateNode,uv=!1),dv(e,t,n),g8(n.stateNode,n.type,n.memoizedProps),U=r,uv=i;break;case 5:H||g1(n,t),y1(n);case 6:if(n.tag===6&&y1(n),r=U,i=uv,U=null,dv(e,t,n),U=r,uv=i,U!==null){if(uv)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),M=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),M=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(uv?(e=U,tb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),t7(e)):tb(U,n.stateNode));break;case 4:r=U,i=uv,U=n.stateNode.containerInfo,uv=!0,dv(e,t,n),U=r,uv=i;break;case 0:case 11:case 14:case 15:f1(2,n,t),H||f1(4,n,t),dv(e,t,n);break;case 1:H||(g1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&m1(n,t,r)),dv(e,t,n);break;case 21:dv(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,dv(e,t,n),H=r;break;case 30:g1(n,t),dv(e,t,n);break;case 7:H||g1(n,t),dv(e,t,n);break;default:dv(e,t,n)}}function pv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{t7(e)}catch(e){Z(t,t.return,e)}}}function mv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{t7(e)}catch(e){Z(t,t.return,e)}}function hv(e,t){var n=function(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new w0),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new w0),t;default:throw Error(i(435,e.tag))}}(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=t3.bind(null,e,t);t.then(r,r)}})}function gv(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(eb(l.type)){U=l.stateNode,uv=!1;break e}break;case 5:U=l.stateNode,uv=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,uv=!0;break e}l=l.return}if(U===null)throw Error(i(160));fv(s,c,o),U=null,uv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vv(t,e,n),t=t.sibling}var _v=null;function vv(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}gv(t,e,n),yv(e),a&4&&(f1(3,e,e.return),d1(3,e),f1(5,e,e.return));break;case 1:gv(t,e,n),yv(e),a&512&&(H||r===null||g1(r,r.return)),a&64&&x0&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=_v,gv(t,e,n),yv(e),a&512&&(H||r===null||g1(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(x0)e.stateNode=v6(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:(!(r=a.getElementsByTagName(`title`)[0])||r[sr]||r[A]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),l6(r,t,n),r[A]=e,j(r),t=r;break e;case`link`:if(o=lx(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),l6(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=lx(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),l6(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[A]=e,j(r),t=r}e.stateNode=t}}else x0||ux(o,e.type,e.stateNode)}else e.stateNode=ix(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&C1(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode)===null||H||t.parentNode.removeChild(t):a.count--,n===null?x0||ux(o,e.type,e.stateNode):ix(o,n,e.memoizedProps))}break;case 27:gv(t,e,n),yv(e),a&512&&(H||r===null||g1(r,r.return)),r!==null&&a&4&&C1(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=S0,S0=!1,gv(t,e,n),S0=o,yv(e),a&512&&(H||r===null||g1(r,r.return)),e.flags&32){t=e.stateNode;try{ui(t,``),M=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,C1(e,t,r===null?t:r.memoizedProps)),a&1024&&(C0=!0);break;case 6:if(gv(t,e,n),yv(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,M=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(M=!1,cx=null,o=_v,_v=b8(t.containerInfo),gv(t,e,n),_v=o,yv(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{t7(t.containerInfo)}catch(t){Z(e,e.return,t)}C0&&(C0=!1,bv(e)),M=!1;break;case 4:a=S0,S0=x0,r=Sr(),o=_v,_v=b8(e.stateNode.containerInfo),gv(t,e,n),yv(e),_v=o,M&&ev&&(tv=!0),M=r,S0=a;break;case 12:gv(t,e,n),yv(e);break;case 31:gv(t,e,n),yv(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,hv(e,t));break;case 13:gv(t,e,n),yv(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(t2=bt()),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,hv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=x0,l=H,u=S0;x0=c||o,S0=u||o,H=l||s,gv(t,e,n),H=l,S0=u,x0=c,yv(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||x0||H||(t=s||H,n=x0,r=H,x0=o||x0,H=t,wv(e,2),x0=n,H=r),!o&&S0||ov(e,o)),a&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,hv(e,n));break;case 19:gv(t,e,n),yv(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,hv(e,t));break;case 30:a&512&&(H||r===null||g1(r,r.return)),a=Sr(),o=ev,s=(n&335544064)===n,c=e.memoizedProps,ev=s&&_c(c.default,c.update)!==`none`,gv(t,e,n),yv(e),s&&r!==null&&M&&(e.flags|=4),ev=o,M=a;break;case 21:break;case 7:a&512&&(H||r===null||g1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:gv(t,e,n),yv(e)}}function yv(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(w1(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(x1(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(b1(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;e0(e,T1(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(ui(l,``),n.flags&=-33),e0(e,T1(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;E1(e,T1(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bv(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,r5=!0,t.reset(),r5=!1),e=e.sibling}}function xv(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Sv(t,e),t=t.sibling;else b0(t,!1)}function Sv(e,t){var n=e.alternate;if(n===null)f0(e,!1);else switch(e.tag){case 3:if(nv=E0=!1,o0(),xv(t,e),!E0&&!tv){if((e=a0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];ib(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),nv=!0}a0=null;break;case 5:xv(t,e);break;case 4:r=E0,E0=!1,xv(t,e),E0&&(tv=!0),E0=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?xv(t,e):f0(e,!1));break;case 30:r=E0,i=o0(),E0=!1,xv(t,e),E0&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=hc(a,o),o=hc(n.memoizedProps,o);var s=_c(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,s0=0,t=y0(e,n,t,o,s,a,!0),s0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(y2(e,e.memoizedProps.onUpdate),a0=i):i!==null&&(i.push.apply(i,a0),a0=i),E0=e.flags&32?!0:r;break;default:xv(t,e)}}function Cv(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)av(e,t.alternate,t),t=t.sibling}function wv(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:f1(4,n,n.return),wv(n,r);break;case 1:g1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&m1(n,n.return,i),wv(n,r);break;case 27:r&2&&g8(n.stateNode,n.type,n.memoizedProps);case 5:g1(n,n.return),n.tag!==5&&n.tag!==27||y1(n),wv(n,r);break;case 6:y1(n);break;case 26:g1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),wv(n,r);break;case 22:n.memoizedState===null&&wv(n,r);break;case 30:g1(n,n.return),wv(n,r);break;case 7:g1(n,n.return);default:wv(n,r)}e=e.sibling}}function Tv(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Tv(i,a,n),d1(4,a);break;case 1:if(Tv(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)vf(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&p1(a),h1(a,a.return);break;case 27:n&2&&t0(a);case 5:a.tag!==5&&a.tag!==27||v1(a),Tv(i,a,n),s&&r===null&&o&4&&S1(a),h1(a,a.return);break;case 6:v1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||x0||ux(b8(c.ownerDocument),a.type,c),Tv(i,a,n),s&&r===null&&o&4&&S1(a),h1(a,a.return);break;case 12:Tv(i,a,n);break;case 31:Tv(i,a,n),s&&o&4&&pv(i,a);break;case 13:Tv(i,a,n),s&&o&4&&mv(i,a);break;case 22:a.memoizedState===null&&Tv(i,a,n),h1(a,a.return);break;case 30:Tv(i,a,n),h1(a,a.return);break;case 7:h1(a,a.return);default:Tv(i,a,n)}t=t.sibling}}function Ev(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&nd(n))}function ey(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&nd(e))}function ty(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)ny(e,t,n,r),t=t.sibling;else i&&v0(t)}function ny(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&_0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:ty(e,t,n,r),a&2048&&d1(9,t);break;case 1:ty(e,t,n,r);break;case 3:ty(e,t,n,r),i&&nv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&nd(a)));break;case 12:if(a&2048){ty(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else ty(e,t,n,r);break;case 31:case 13:ty(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&_0(t),o._visibility&2?ty(e,t,n,r):(o._visibility|=2,ry(e,t,n,r,!!(t.subtreeFlags&10256)))):(i&&s!==null&&s.memoizedState===null&&_0(s),o._visibility&2?ty(e,t,n,r):iy(e,t)),a&2048&&Ev(s,t);break;case 24:ty(e,t,n,r),a&2048&&ey(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(u0(a.child,!0),u0(t.child,!0)),ty(e,t,n,r);break;default:ty(e,t,n,r)}}function ry(e,t,n,r,i){for(i=i&&!!(t.subtreeFlags&10256),t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:ry(a,o,s,c,i),d1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,ry(a,o,s,c,i)):u._visibility&2?ry(a,o,s,c,i):iy(a,o),i&&l&2048&&Ev(o.alternate,o);break;case 24:ry(a,o,s,c,i),i&&l&2048&&ey(o.alternate,o);break;default:ry(a,o,s,c,i)}t=t.sibling}}function iy(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:iy(n,r),i&2048&&Ev(r.alternate,r);break;case 24:iy(n,r),i&2048&&ey(r.alternate,r);break;default:iy(n,r)}t=t.sibling}}var ay=8192;function oy(e,t,n){if(e.subtreeFlags&ay)for(e=e.child;e!==null;)sy(e,t,n),e=e.sibling}function sy(e,t,n){switch(e.tag){case 26:oy(e,t,n),e.flags&ay&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&mx(n,e)):hx(n,_v,e.memoizedState,e.memoizedProps));break;case 5:oy(e,t,n),e.flags&ay&&(e=e.stateNode,(t&335544128)===t&&mx(n,e));break;case 3:case 4:var r=_v;_v=b8(e.stateNode.containerInfo),oy(e,t,n),_v=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=ay,ay=16777216,oy(e,t,n),ay=r):oy(e,t,n));break;case 30:if((e.flags&ay)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,r0===null&&(r0=new Map),r0.set(r,i)}oy(e,t,n);break;default:oy(e,t,n)}}function cy(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ly(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];T0=r,fy(r,e)}cy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)uy(e),e=e.sibling}function uy(e){switch(e.tag){case 0:case 11:case 15:ly(e),e.flags&2048&&f1(9,e,e.return);break;case 3:case 12:ly(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,dy(e)):ly(e);break;default:ly(e)}}function dy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];T0=r,fy(r,e)}cy(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:f1(8,t,t.return),dy(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,dy(t));break;default:dy(t)}e=e.sibling}}function fy(e,t){for(;T0!==null;){var n=T0;switch(n.tag){case 0:case 11:case 15:f1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:nd(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,T0=r;else for(n=e;T0!==null;){r=T0;var i=r.sibling,a=r.return;if(lv(r),r===n){T0=null;break}if(i!==null){i.return=a,T0=i;break}T0=a}}}var py={getCacheForType:function(e){var t=Su(I),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Su(I).controller.signal}},my=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,hy=null,gy=!1,_y=!1,vy=!1,yy=0,Y=0,by=0,xy=0,Sy=0,Cy=0,wy=0,Ty=null,Ey=null,e2=!1,t2=0,n2=0,r2=1/0,i2=null,a2=null,X=0,o2=null,s2=null,c2=0,l2=0,u2=null,d2=null,f2=null,p2=null,m2=null,h2=0,g2=null;function _2(){return W&2&&q!==0?q&-q:T.T===null?Tn():h3()}function v2(){if(Cy===0){if(!(q&536870912)||F){var e=un;!((un<<=1)&3932160)&&(un=262144),Cy=e}else Cy=536870912}return(e=Tf.current)!==null&&(e.flags|=32),Cy}function y2(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=db(hc(e.memoizedProps,n))),p2===null&&(p2=[]),p2.push(t.bind(null,r))}}function b2(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(e4(e,0),w2(e,q,Cy,!1)),yn(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(xy|=n),Y===4&&w2(e,q,Cy,!1)),c3(e))}function x2(e,t,n){if(W&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||mn(e,t),a=r?function(e,t){var n=W;W|=2;var r=r4(),a=i4();G!==e||q!==t?(i2=null,r2=bt()+500,e4(e,t)):_y=mn(e,t);e:do try{if(J!==0&&K!==null){t=K;var o=hy;t:switch(J){case 1:J=0,hy=null,d4(e,t,o,1);break;case 2:case 9:if(bd(o)){J=0,hy=null,u4(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),c3(e)},o.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:bd(o)?(J=0,hy=null,u4(t)):(J=0,hy=null,d4(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?fx(s):c.stateNode.complete){J=0,hy=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,f4(u))}break t}}J=0,hy=null,d4(e,t,o,5);break;case 6:J=0,hy=null,d4(e,t,o,6);break;case 8:E2(),Y=6;break e;default:throw Error(i(462))}}c4();break}catch(t){t4(e,t)}while(1);return mu=pu=null,T.H=r,T.A=a,W=n,K===null?(G=null,q=0,Sc(),Y):0}(e,t):o4(e,t,!0),o=r;do{if(a===0){_y&&!r&&w2(e,t,0,!1);break}if(n=e.current.alternate,o&&!C2(n))a=o4(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=Ty;var l=c.current.memoizedState.isDehydrated;if(l&&(e4(c,s).flags|=256),(s=o4(c,s,!1))!==2&&s!==6){if(vy&&!l){c.errorRecoveryDisabledLanes|=o,xy|=o,a=4;break e}o=Ey,Ey=a,o!==null&&(Ey===null?Ey=o:Ey.push.apply(Ey,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){e4(e,0),w2(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:w2(r,t,Cy,!gy);break e;case 2:Ey=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=t2+300-bt(),10<a)){if(w2(r,t,Cy,!gy),pn(r,0,!0)!==0)break e;c2=t,r.timeoutHandle=x6(S2.bind(null,r,n,Ey,i2,e2,t,Cy,xy,wy,gy,o,`Throttled`,-0,0),a);break e}S2(r,n,Ey,i2,e2,t,Cy,xy,wy,gy,o,null,-0,0)}break}}while(1);c3(e)}function S2(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:vi},r0=null,sy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=vx.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?t2-bt():(a&4194048)===a?n2-bt():0,(m=function(e,t){return e.stylesheets&&e.count===0&&xx(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&xx(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&gx===0&&(gx=62500*function(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&f6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&f6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&xx(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>gx?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}(d,m))!==null)?(c2=a,e.cancelPendingCommit=m(m4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),w2(e,a,o,!l)):m4(e,t,a,n,r,i,o,s,c,l,u,d)}function C2(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!fs(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function w2(e,t,n,r){t=hn(e,t),t&=~Sy,t&=~xy,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-on(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&bn(e,n,t)}function T2(){return W&6?!0:(l3(0,!1),!1)}function E2(){if(K!==null){if(J===0)var e=K.return;else e=K,mu=pu=null,Tp(e),Ed=null,ef=0,e=K;for(;e!==null;)u1(e.alternate,e),e=e.return;K=null}}function e4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,S6(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),c2=0,E2(),G=e,K=n=al(e.current,null),q=t,J=0,hy=null,gy=!1,_y=mn(e,t),vy=!1,wy=Cy=Sy=xy=by=Y=0,Ey=Ty=null,e2=!1,yy=hn(e,t),Sc(),n}function t4(e,t){L=null,T.H=og,t===gd||t===vd?(t=wd(),J=3):t===_d?(t=wd(),J=4):J=t===wg?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,hy=t,K===null&&(Y=1,vg(e,pl(t,e.current)))}function n4(){var e=Tf.current;return e===null?!0:(q&4194048)===q?Ef===null:(q&62914560)===q||q&536870912?e===Ef:!1}function r4(){var e=T.H;return T.H=og,e===null?og:e}function i4(){var e=T.A;return T.A=py,e}function a4(){Y=4,gy||(q&4194048)!==q&&Tf.current!==null||(_y=!0),!(by&0x7ffffff)&&!(xy&0x7ffffff)||G===null||w2(G,q,Cy,!1)}function o4(e,t,n){var r=W;W|=2;var i=r4(),a=i4();(G!==e||q!==t)&&(i2=null,e4(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=hy;switch(J){case 8:E2(),o=6;break e;case 3:case 2:case 9:case 6:Tf.current===null&&(t=!0);var l=J;if(J=0,hy=null,d4(e,s,c,l),n&&_y){o=0;break e}break;default:l=J,J=0,hy=null,d4(e,s,c,l)}}s4(),o=Y;break}catch(t){t4(e,t)}while(1);return t&&e.shellSuspendCounter++,mu=pu=null,W=r,T.H=i,T.A=a,K===null&&(G=null,q=0,Sc()),o}function s4(){for(;K!==null;)l4(K)}function c4(){for(;K!==null&&!vt();)l4(K)}function l4(e){var t=n1(e.alternate,e,yy);e.memoizedProps=e.pendingProps,t===null?f4(e):K=t}function u4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=d_(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=d_(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:Tp(t);var r=t;r===tu&&(F?(su(r),r.tag===5&&r.stateNode!=null&&(P=r.stateNode)):(su(r),F=!0));default:u1(n,t),t=K=ol(t,yy),t=n1(n,t,yy)}e.memoizedProps=e.pendingProps,t===null?f4(e):K=t}function d4(e,t,n,r){mu=pu=null,Tp(t),Ed=null,ef=0;var i=t.return;try{if(Cg(e,i,t,n,q)){Y=1,vg(e,pl(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,vg(e,pl(n,e.current)),K=null;return}t.flags&32768?(F||r===1?e=!0:_y||q&536870912?e=!1:(gy=e=!0,(r===2||r===9||r===3||r===6)&&(r=Tf.current)!==null&&r.tag===13&&(r.flags|=16384)),p4(t,e)):f4(t)}function f4(e){var t=e;do{if(t.flags&32768){p4(t,gy);return}e=t.return;var n=c1(t.alternate,t,yy);if(n!==null){K=n;return}if((t=t.sibling)!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function p4(e,t){do{var n=l1(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function m4(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do x4();while(X!==0);if(W&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===G&&(K=G=null,q=0),s2=t,o2=e,c2=n,u2=a,d2=r,function(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(l2=s,s|=xc,function(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-on(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&bn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}(e,n,s,r,i,a),p2=null,(n&335544064)===n?(m2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(m2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return gt(e,t)}(wt,function(){return S4(),null})):(e.callbackNode=null,e.callbackPriority=0),n0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=T.T,T.T=null,i=E.p,E.p=2,a=W,W|=4;try{rv(e,t,n)}finally{W=a,E.p=i,T.T=r}}X=1,n0?f2=function(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=px(f))>gx){s.length=o;break}f=new Promise(lb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}(o,e.containerInfo,m2,_4,v4,g4,y4,S4,h4,null,null):(_4(),v4(),y4())}(e,t,n,s,c,l,f)}}function h4(e){X!==0&&(0,o2.onRecoverableError)(e,{componentStack:null})}function g4(){X===3&&(X=0,Sv(s2,o2),X=4)}function _4(){if(X===1){X=0;var e=o2,t=s2,n=c2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=T.T,T.T=null;var i=E.p;E.p=2;var a=W;W|=4;try{ev=tv=!1,vv(t,e,n),n=m6;var o=vs(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&_s(s.ownerDocument.documentElement,s)){if(c!==null&&ys(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=gs(s,h),v=gs(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}r5=!!p6,m6=p6=null}finally{W=a,E.p=i,T.T=r}}e.current=t,X=2}}function v4(){if(X===2){X=0;var e=o2,t=s2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=T.T,T.T=null;var r=E.p;E.p=2;var i=W;W|=4;try{av(e,t.alternate,t)}finally{W=i,E.p=r,T.T=n}}X=3}}function y4(){if(X===4||X===3){X=0;var e=f2;f2=null,yt();var t=o2,n=s2,r=c2,i=d2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,s2=o2=null,b4(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(a2=null),wn(r),n=n.stateNode,rn&&typeof rn.onCommitFiberRoot==`function`)try{rn.onCommitFiberRoot(nn,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=T.T,a=E.p,E.p=2,T.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{T.T=n,E.p=a}}if(i=p2,o=m2,m2=null,i!==null&&(p2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);c2&3&&x4(),c3(t),a=t.pendingLanes,r&261930&&a&42?t===g2?h2++:(h2=0,g2=t):(h2=0,g2=null),l3(0,!1)}}function b4(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,nd(t))}function x4(){return f2!==null&&(f2.skipTransition(),f2=null),_4(),v4(),y4(),S4()}function S4(){if(X!==5)return!1;var e=o2,t=l2;l2=0;var n=wn(c2),r=T.T,a=E.p;try{E.p=32>n?32:n,T.T=null,n=u2,u2=null;var o=o2,s=c2;if(X=0,s2=o2=null,c2=0,W&6)throw Error(i(331));var c=W;if(W|=4,uy(o.current),ny(o,o.current,s,n),W=c,l3(0,!1),rn&&typeof rn.onPostCommitFiberRoot==`function`)try{rn.onPostCommitFiberRoot(nn,o)}catch{}return!0}finally{E.p=a,T.T=r,b4(e,t)}}function C4(e,t,n){t=pl(n,t),t=bg(e.stateNode,t,2),(e=ff(e,t,2))!==null&&(yn(e,2),c3(e))}function Z(e,t,n){if(e.tag===3)C4(e,e,n);else for(;t!==null;){if(t.tag===3){C4(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(a2===null||!a2.has(r))){e=pl(n,e),n=xg(2),(r=ff(t,n,2))!==null&&(Sg(n,r,t,e),yn(r,2),c3(r));break}}t=t.return}}function w4(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new my;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(vy=!0,i.add(n),e=T4.bind(null,e,t,n),t.then(e,e))}function T4(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>bt()-t2?W&2?Sy|=n:e4(e,0):Sy|=n,wy===q&&(wy=0)),c3(e)}function E4(e,t){t===0&&(t=_n()),(e=Tc(e,t))!==null&&(yn(e,t),c3(e))}function e3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),E4(e,n)}function t3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),E4(e,n)}var n3=null,r3=null,i3=!1,a3=!1,o3=!1,s3=0;function c3(e){e!==r3&&e.next===null&&(r3===null?n3=r3=e:r3=r3.next=e),a3=!0,i3||(i3=!0,T6(function(){W&6?gt(St,u3):d3()}))}function l3(e,t){if(!o3&&a3){o3=!0;do for(var n=!1,r=n3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-on(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,m3(r,a))}else a=q,!((a=pn(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||mn(r,a)||(n=!0,m3(r,a))}r=r.next}while(n);o3=!1}}function u3(){d3()}function d3(){a3=i3=!1;var e=0;s3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==b6&&(b6=e,!0):(b6=null,!1)}()&&(e=s3);for(var t=bt(),n=null,r=n3;r!==null;){var i=r.next,a=f3(r,t);a===0?(r.next=null,n===null?n3=i:n.next=i,i===null&&(r3=n)):(n=r,(e!==0||a&3)&&(a3=!0)),r=i}X!==0&&X!==5||l3(e,!1),s3!==0&&(s3=0)}function f3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-on(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=gn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=pn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&_t(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||mn(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&_t(r),wn(n)){case 2:case 8:n=Ct;break;case 32:n=wt;break;case 268435456:n=Et;break;default:n=wt}return r=p3.bind(null,e),n=gt(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&_t(r),e.callbackPriority=2,e.callbackNode=null,2}function p3(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(x4()&&e.callbackNode!==n)return null;var r=q;return(r=pn(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(x2(e,r,t),f3(e,bt()),e.callbackNode!=null&&e.callbackNode===n?p3.bind(null,e):null)}function m3(e,t){if(x4())return null;x2(e,t,!0)}function h3(){if(s3===0){var e=sd;e===0&&(e=ln,!((ln<<=1)&261888)&&(ln=256)),s3=e}return s3}function g3(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:_i(e)}for(var _3=0;_3<fc.length;_3++){var v3=fc[_3];pc(v3.toLowerCase(),`on`+(v3[0].toUpperCase()+v3.slice(1)))}pc(ic,`onAnimationEnd`),pc(ac,`onAnimationIteration`),pc(oc,`onAnimationStart`),pc(`dblclick`,`onDoubleClick`),pc(`focusin`,`onFocus`),pc(`focusout`,`onBlur`),pc(sc,`onTransitionRun`),pc(cc,`onTransitionStart`),pc(lc,`onTransitionCancel`),pc(uc,`onTransitionEnd`),vr(`onMouseEnter`,[`mouseout`,`mouseover`]),vr(`onMouseLeave`,[`mouseout`,`mouseover`]),vr(`onPointerEnter`,[`pointerout`,`pointerover`]),vr(`onPointerLeave`,[`pointerout`,`pointerover`]),_r(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),_r(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),_r(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),_r(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),_r(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),_r(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var y3=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),b3=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(y3));function x3(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){vc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){vc(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[rr];n===void 0&&(n=t[rr]=new Set);var r=e+`__bubble`;n.has(r)||(T3(t,e,2,!1),n.add(r))}function S3(e,t,n){var r=0;t&&(r|=4),T3(n,e,r,t)}var C3=`_reactListening`+Math.random().toString(36).slice(2);function w3(e){if(!e[C3]){e[C3]=!0,hr.forEach(function(t){t!==`selectionchange`&&(b3.has(t)||S3(t,!1,e),S3(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[C3]||(t[C3]=!0,S3(`selectionchange`,!1,t))}}function T3(e,t,n,r){switch(u5(t)){case 2:var i=i5;break;case 8:i=a5;break;default:i=o5}n=i.bind(null,t,n,e),i=void 0,!ta||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function E3(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=ur(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=o=s;continue e}c=c.parentNode}}r=r.return}Ti(function(){var r=o,i=bi(n),s=[];e:{var c=dc.get(e);if(c!==void 0){var l=fa,u=e;switch(e){case`keypress`:if(sa(n)===0)break e;case`keydown`:case`keyup`:l=ro;break;case`focusin`:u=`focus`,l=xa;break;case`focusout`:u=`blur`,l=xa;break;case`beforeblur`:case`afterblur`:l=xa;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=ya;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=ba;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=oo;break;case ic:case ac:case oc:l=Sa;break;case uc:l=so;break;case`scroll`:case`scrollend`:l=ma;break;case`wheel`:l=co;break;case`copy`:case`cut`:case`paste`:l=Ca;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=io;break;case`submit`:l=ao;break;case`toggle`:case`beforetoggle`:l=lo}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=Ei(m,p))!=null&&d.push(e6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==yi&&(u=n.relatedTarget||n.fromElement)&&(ur(u)||u[nr]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?ur(l):null)!==null&&(f=a(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=ya,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=io,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:fr(c),h=l==null?u:fr(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,ur(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?S(c,l,n6):null,c!==null&&r6(s,u,c,d,!1),l!==null&&f!==null&&r6(s,f,l,d,!0)))}e:{if(c=r?fr(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=ts;else if(So(c)){if(ns)_=ds;else{_=ls;var v=cs}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&mi(r.elementType)&&(_=ts):_=us;if(_&&(_=_(e,r))){Co(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?fr(r):window,e){case`focusin`:(So(v)||v.contentEditable===`true`)&&(xs=v,Ss=r,Cs=null);break;case`focusout`:Cs=Ss=xs=null;break;case`mousedown`:ws=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ws=!1,Ts(s,n,i);break;case`selectionchange`:if(bs)break;case`keydown`:case`keyup`:Ts(s,n,i)}var y;if(fo)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else bo?vo(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(ho&&n.locale!==`ko`&&(bo||b!==`onCompositionStart`?b===`onCompositionEnd`&&bo&&(y=oa()):(ra=i,ia=`value`in ra?ra.value:ra.textContent,bo=!0)),v=t6(r,b),0<v.length&&(b=new wa(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=yo(n))!==null)&&(b.data=y))),(y=mo?function(e,t){switch(e){case`compositionend`:return yo(t);case`keypress`:return t.which===32?(_o=!0,go):null;case`textInput`:return(e=t.data)===go&&_o?null:e;default:return null}}(e,n):function(e,t){if(bo)return e===`compositionend`||!fo&&vo(e,t)?(e=oa(),aa=ia=ra=null,bo=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ho&&t.locale!==`ko`?null:t.data;default:return null}}(e,n))&&(b=t6(r,`onBeforeInput`),0<b.length&&(v=new wa(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),function(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=g3((i[tr]||null).action),o=r.submitter;o&&(t=(t=o[tr]||null)?g3(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new fa(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(s3!==0){var e=new FormData(i,o);yh(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),yh(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}(s,e,r,n,i)}x3(s,t)})}function e6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function t6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=Ei(e,n))!=null&&r.unshift(e6(e,i,a)),(i=Ei(e,t))!=null&&r.push(e6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function n6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function r6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Ei(n,a))!=null&&o.unshift(e6(n,l,c)):i||(l=Ei(n,a))!=null&&o.push(e6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var i6=/\r\n?/g,a6=/\u0000|\uFFFD/g;function o6(e){return(typeof e==`string`?e:``+e).replace(i6,`
`).replace(a6,``)}function s6(e,t){return t=o6(t),o6(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||ui(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&ui(e,``+r);else return;break;case`className`:wr(e,`class`,r);break;case`tabIndex`:wr(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:wr(e,n,r);break;case`style`:pi(e,r,o);return;case`data`:if(t!==`object`){wr(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=_i(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=_i(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=vi);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=_i(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Cr(e,`popover`,r);break;case`xlinkActuate`:Tr(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Tr(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Tr(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Tr(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Tr(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Tr(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Tr(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Tr(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Tr(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Cr(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=hi.get(n)||n,Cr(e,n,r);else return}M=!0}function c6(e,t,n,r,a,o){switch(n){case`style`:pi(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)ui(e,r);else if(typeof r==`number`||typeof r==`bigint`)ui(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=vi);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!gr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[tr]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}M=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Cr(e,n,r)}return}M=!0}function l6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}ai(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a])!=null)switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&si(e,!!r,n,!0):si(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}li(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<y3.length;r++)Q(y3[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(mi(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&c6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&$(e,t,c,r,n,null)}var u6={};function d6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(M=!0),o=m;break;case`name`:m!==f&&(M=!0),a=m;break;case`checked`:m!==f&&(M=!0),u=m;break;case`defaultChecked`:m!==f&&(M=!0),d=m;break;case`value`:m!==f&&(M=!0),s=m;break;case`defaultValue`:m!==f&&(M=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}ii(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(M=!0),p=o;break;case`defaultValue`:o!==l&&(M=!0),c=o;break;case`multiple`:o!==l&&(M=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?si(e,!!n,n?[]:``,!1):si(e,!!n,t,!0)):si(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(M=!0),p=a;break;case`defaultValue`:a!==o&&(M=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}ci(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(M=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(mi(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&c6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||c6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function f6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}var p6=null,m6=null;function h6(e){return e.nodeType===9?e:e.ownerDocument}function g6(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function _6(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function v6(e,t,n,r){return n=h6(n).createElement(e),n[A]=r,n[tr]=t,l6(n,e,t),j(n),n}function y6(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var b6=null,x6=typeof setTimeout==`function`?setTimeout:void 0,S6=typeof clearTimeout==`function`?clearTimeout:void 0,C6=typeof Promise==`function`?Promise:void 0,w6=typeof requestAnimationFrame==`function`?requestAnimationFrame:x6,T6=typeof queueMicrotask==`function`?queueMicrotask:C6===void 0?x6:function(e){return C6.resolve(null).then(e).catch(E6)};function E6(e){setTimeout(function(){throw e})}function eb(e){return e===`head`}function tb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),t7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_8(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_8(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[sr]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_8(e.ownerDocument.body)}n=i}while(n);t7(t)}function nb(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function rb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function ib(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function ab(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function ob(e){return ab(e.getBoundingClientRect(),getComputedStyle(e),e)}function sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return ab(t,n,e)}function cb(e){return e.documentElement.clientHeight}function lb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function ub(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}function db(e){return{name:e,group:new ub(`group`,e),imagePair:new ub(`image-pair`,e),old:new ub(`old`,e),new:new ub(`new`,e)}}function fb(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}function pb(e,t,n,r){return v(e).addEventListener(t,n,r),!1}function mb(e,t,n,r){return v(e).removeEventListener(t,n,r),!1}function hb(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function gb(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function _b(e,t,n,r){if(e.length===0)return-1;r=gb(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&gb(a.optionsOrUseCapture)===r)return i}return-1}function vb(e,t){return e.tag!==6&&(e=v(e),function(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}(e,t))}function yb(e,t){return t.push(e),!1}function bb(e,t){return e.tag===6?!1:(e=v(e))===t||e.contains(t)?(t.blur(),!0):!1}function xb(e,t){return e.tag===6||(e=v(e),t.observe(e)),!1}ub.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:C({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},ub.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},ub.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)},fb.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(_b(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=hb(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),f(this._fragmentFiber.child,!1,pb,e,s,r)}this._eventListeners=a}},fb.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=_b(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=hb(i.optionsOrUseCapture),f(this._fragmentFiber.child,!1,mb,e,n,i),r.splice(t,1),a!==null&&a()}},fb.prototype.dispatchEvent=function(e){var t=m(this._fragmentFiber);if(t===null)return!0;t=v(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,hb(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,hb(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},fb.prototype.focus=function(e){f(this._fragmentFiber.child,!0,vb,e,void 0,void 0)},fb.prototype.focusLast=function(e){var t=[];f(this._fragmentFiber.child,!0,yb,t,void 0,void 0);for(var n=t.length-1;0<=n&&!vb(t[n],e);n--);},fb.prototype.blur=function(){var e=m(this._fragmentFiber);e!==null&&(e=v(e),(e=h6(e).activeElement)!==null&&f(this._fragmentFiber.child,!1,bb,e,void 0,void 0))},fb.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),f(this._fragmentFiber.child,!1,xb,e,void 0,void 0)},fb.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),f(this._fragmentFiber.child,!1,Sb,e,void 0,void 0);for(var n=t=0;n<Cb.length;n++){var r=Cb[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Cb[t++]=r}Cb.length=t}};function Sb(e,t){return e.tag===6||(e=v(e),t.unobserve(e)),!1}var Cb=[],wb=!1;function Tb(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=v(e),t.push.apply(t,e.getClientRects());return!1}function Eb(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fb.prototype.getClientRects=function(){var e=[];return f(this._fragmentFiber.child,!1,Tb,e,void 0,void 0),e},fb.prototype.getRootNode=function(e){var t=m(this._fragmentFiber);return t===null?this:v(t).getRootNode(e)},fb.prototype.compareDocumentPosition=function(e){var t=m(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];f(this._fragmentFiber.child,!1,yb,n,void 0,void 0);var r=v(t);if(n.length===0){if(n=r,h(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=g(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=v(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=v(n[0]),i=v(n[n.length-1]);var a=h(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||function(e,t,n,r,i){var a=ur(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=m(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=S(n,a,te))===null?t=!1:(f(t,!0,ee,a,n),a=y,y=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=S(r,a,te))===null?t=!1:(f(t,!0,x,a,r),a=y,b=y=null,t=a!==null)),t):!1}(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC},fb.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];f(this._fragmentFiber.child,!1,yb,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=g(this._fragmentFiber);if((r=n?r[1]||r[0]||m(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=v(r),Eb(e,n);return}if((r=v(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=v(a),Eb(a,n)):v(a).scrollIntoView(e),r+=n?-1:1}};function e8(e,t){return e=v(e),t8(e,t),!1}function t8(e,t){e.reactFragments??(e.reactFragments=new Set),e.reactFragments.add(t)}function n8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,hb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<Cb.length;i++){var a=Cb[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Cb[r++]=a)}Cb.length=r,n.observe(e)}),t8(e,t))}function r8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,hb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?function(e,t,n){Cb.push({fragmentInstance:e,observer:t,instance:n}),wb||(wb=!0,function(e){w6(function(){w6(function(t){return e(t)})})}(function(){wb=!1;var e=Cb;Cb=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function i8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:i8(n),lr(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function a8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[sr])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=d8(e.nextSibling))===null)break}return null}function o8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=d8(e.nextSibling))===null)return null;return e}function s8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=d8(e.nextSibling))===null)return null;return e}function c8(e){return e.data===`$?`||e.data===`$~`}function l8(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function u8(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function d8(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var f8=null;function p8(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return d8(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function m8(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function h8(e,t,n){switch(t=h6(n),e){case`html`:if(!(e=t.documentElement))throw Error(i(452));return e;case`head`:if(!(e=t.head))throw Error(i(453));return e;case`body`:if(!(e=t.body))throw Error(i(454));return e;default:throw Error(i(451))}}function g8(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,u6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===vi&&(e.onclick=null),lr(e)}function _8(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);lr(e)}var v8=new Map,y8=new Set;function b8(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var x8=E.d;E.d={f:function(){var e=x8.f(),t=T2();return e||t},r:function(e){var t=dr(e);t!==null&&t.tag===5&&t.type===`form`?xh(t):x8.r(e)},D:function(e){x8.D(e),C8(`dns-prefetch`,e,null)},C:function(e,t){x8.C(e,t),C8(`preconnect`,e,t)},L:function(e,t,n){x8.L(e,t,n);var r=S8;if(r&&e&&t){var i=`link[rel="preload"][as="`+ri(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+ri(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+ri(n.imageSizes)+`"]`)):i+=`[href="`+ri(e)+`"]`;var a=i;switch(t){case`style`:a=T8(e);break;case`script`:a=nx(e)}if(!(v8.has(a)||(e=C({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),v8.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(E8(a))||t===`script`&&r.querySelector(rx(a))))){var o=r.createElement(`link`);l6(o,`link`,e),t===`style`&&(o[cr]=!0,o.onload=o.onerror=function(){mr(o)}),j(o),r.head.appendChild(o)}}},m:function(e,t){x8.m(e,t);var n=S8;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+ri(r)+`"][href="`+ri(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=nx(e)}if(!v8.has(a)&&(e=C({rel:`modulepreload`,href:e},t),v8.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(rx(a)))return}r=n.createElement(`link`),l6(r,`link`,e),j(r),n.head.appendChild(r)}}},X:function(e,t){x8.X(e,t);var n=S8;if(n&&e){var r=pr(n).hoistableScripts,i=nx(e),a=r.get(i);a||((a=n.querySelector(rx(i)))||(e=C({src:e,async:!0},t),(t=v8.get(i))&&sx(e,t),a=n.createElement(`script`),j(a),l6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){x8.S(e,t,n);var r=S8;if(r&&e){var i=pr(r).hoistableStyles,a=T8(e);t=t||`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(E8(a)))s.loading=5;else{e=C({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=v8.get(a))&&ox(e,n);var c=o=r.createElement(`link`);j(c),l6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,ax(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){x8.M(e,t);var n=S8;if(n&&e){var r=pr(n).hoistableScripts,i=nx(e),a=r.get(i);a||((a=n.querySelector(rx(i)))||(e=C({src:e,async:!0,type:`module`},t),(t=v8.get(i))&&sx(e,t),a=n.createElement(`script`),j(a),l6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var S8=typeof document>`u`?null:document;function C8(e,t,n){var r=S8;if(r&&typeof t==`string`&&t){var i=ri(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),y8.has(i)||(y8.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),l6(t,`link`,e),j(t),r.head.appendChild(t)))}}function w8(e,t,n,r){var a=(a=nt.current)?b8(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=T8(n.href),t=pr(a).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=T8(n.href);var o=pr(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(E8(e)))?o._p||(s.instance=o,s.state.loading=5):((o=v8.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},v8.set(e,o)),tx(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=nx(n),t=pr(a).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function T8(e){return`href="`+ri(e)+`"`}function E8(e){return`link[rel="stylesheet"][`+e+`]`}function ex(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function tx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[cr]){r.loading=1;return}}else t=e.createElement(`link`),t[cr]=!0,t.onload=t.onerror=mr.bind(null,t),l6(t,`link`,n),j(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function nx(e){return`[src="`+ri(e)+`"]`}function rx(e){return`script[async]`+e}function ix(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+ri(n.href)+`"]`);if(r)return t.instance=r,j(r),r;var a=C({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),j(r),l6(r,`style`,a),ax(r,n.precedence,e),t.instance=r;case`stylesheet`:a=T8(n.href);var o=e.querySelector(E8(a));if(o)return t.state.loading|=4,t.instance=o,j(o),o;r=ex(n),(a=v8.get(a))&&ox(r,a),o=(e.ownerDocument||e).createElement(`link`),j(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),l6(o,`link`,r),t.state.loading|=4,ax(o,n.precedence,e),t.instance=o;case`script`:return o=nx(n.src),(a=e.querySelector(rx(o)))?(t.instance=a,j(a),a):(r=n,(a=v8.get(o))&&(r=C({},n),sx(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),j(a),l6(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,ax(r,n.precedence,e));return t.instance}function ax(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function ox(e,t){e.crossOrigin??(e.crossOrigin=t.crossOrigin),e.referrerPolicy??(e.referrerPolicy=t.referrerPolicy),e.title??(e.title=t.title)}function sx(e,t){e.crossOrigin??(e.crossOrigin=t.crossOrigin),e.referrerPolicy??(e.referrerPolicy=t.referrerPolicy),e.integrity??(e.integrity=t.integrity)}var cx=null;function lx(e,t,n){if(cx===null){var r=new Map,i=cx=new Map;i.set(n,r)}else i=cx,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[sr]||a[A]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function ux(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function dx(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function fx(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function px(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function mx(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=px(t),e.suspenseyImages.push(t)),e=yx.bind(e),t.decode().then(e,e))}function hx(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=T8(r.href),a=t.querySelector(E8(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=vx.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,j(a);return}a=t.ownerDocument||t,r=ex(r),(i=v8.get(i))&&ox(r,i),a=a.createElement(`link`),j(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),l6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=vx.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var gx=0;function _x(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)xx(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function vx(){this.count--,_x(this)}function yx(){this.imgCount--,_x(this)}var bx=null;function xx(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,bx=new Map,t.forEach(Sx,e),bx=null,vx.call(e))}function Sx(e,t){if(!(t.state.loading&4)){var n=bx.get(e);if(n)var r=n.get(null);else{n=new Map,bx.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=vx.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var Cx={$$typeof:ce,Provider:null,Consumer:null,_currentValue:we,_currentValue2:we,_threadCount:0};function wx(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=vn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vn(0),this.hiddenUpdates=vn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function Tx(e,t,n,r,i,a){i=function(e){return e?e=tl:tl}(i),r.context===null?r.context=i:r.pendingContext=i,r=df(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=ff(e,r,t))!==null&&(b2(n,e,t),pf(n,e,t))}function Ex(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function e5(e,t){Ex(e,t),(e=e.alternate)&&Ex(e,t)}function t5(e){if(e.tag===13||e.tag===31){var t=Tc(e,67108864);t!==null&&b2(t,e,67108864),e5(e,67108864)}}function n5(e){if(e.tag===13||e.tag===31){var t=_2();t=Cn(t);var n=Tc(e,t);n!==null&&b2(n,e,t),e5(e,t)}}var r5=!0;function i5(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=2,o5(e,t,n,r)}finally{E.p=a,T.T=i}}function a5(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=8,o5(e,t,n,r)}finally{E.p=a,T.T=i}}function o5(e,t,n,r){if(r5){var i=s5(r);if(i===null)E3(e,t,r,c5,n),y5(e,r);else if(function(e,t,n,r,i){switch(t){case`focusin`:return f5=b5(f5,e,t,n,r,i),!0;case`dragenter`:return p5=b5(p5,e,t,n,r,i),!0;case`mouseover`:return m5=b5(m5,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return h5.set(a,b5(h5.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,g5.set(a,b5(g5.get(a)||null,e,t,n,r,i)),!0}return!1}(i,e,t,n,r))r.stopPropagation();else if(y5(e,r),t&4&&-1<v5.indexOf(e)){for(;i!==null;){var a=dr(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=fn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-on(o);s.entanglements[1]|=c,o&=~c}c3(a),!(W&6)&&(r2=bt()+500,l3(0,!1))}}break;case 31:case 13:(s=Tc(a,2))!==null&&b2(s,a,2),T2(),e5(a,2)}if((a=s5(r))===null&&E3(e,t,r,c5,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else E3(e,t,r,null,n)}}function s5(e){return e=bi(e),l5(e)}var c5=null;function l5(e){if(c5=null,(e=ur(e))!==null){var t=a(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=o(t))!==null)return e;e=null}else if(n===31){if((e=s(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return c5=e,null}function u5(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(xt()){case St:return 2;case Ct:return 8;case wt:case Tt:return 32;case Et:return 268435456;default:return 32}default:return 32}}var d5=!1,f5=null,p5=null,m5=null,h5=new Map,g5=new Map,_5=[],v5=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function y5(e,t){switch(e){case`focusin`:case`focusout`:f5=null;break;case`dragenter`:case`dragleave`:p5=null;break;case`mouseover`:case`mouseout`:m5=null;break;case`pointerover`:case`pointerout`:h5.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:g5.delete(t.pointerId)}}function b5(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=dr(t))!==null&&t5(t)):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i)),e}function x5(e){var t=ur(e.target);if(t!==null){var n=a(t);if(n!==null){if((t=n.tag)===13){if((t=o(n))!==null){e.blockedOn=t,En(e.priority,function(){n5(n)});return}}else if(t===31){if((t=s(n))!==null){e.blockedOn=t,En(e.priority,function(){n5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function S5(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=s5(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);yi=r,n.target.dispatchEvent(r),yi=null}else return(t=dr(n))!==null&&t5(t),e.blockedOn=n,!1;t.shift()}return!0}function C5(e,t,n){S5(e)&&n.delete(t)}function w5(){d5=!1,f5!==null&&S5(f5)&&(f5=null),p5!==null&&S5(p5)&&(p5=null),m5!==null&&S5(m5)&&(m5=null),h5.forEach(C5),g5.forEach(C5)}function T5(e,n){e.blockedOn===n&&(e.blockedOn=null,d5||(d5=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,w5)))}var E5=null;function e7(e){E5!==e&&(E5=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){E5===e&&(E5=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(l5(r||n)===null)continue;break}var a=dr(n);a!==null&&(e.splice(t,3),t-=3,yh(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function t7(e){function t(t){return T5(t,e)}f5!==null&&T5(f5,e),p5!==null&&T5(p5,e),m5!==null&&T5(m5,e),h5.forEach(t),g5.forEach(t);for(var n=0;n<_5.length;n++){var r=_5[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<_5.length&&(n=_5[0]).blockedOn===null;)x5(n),n.blockedOn===null&&_5.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[tr]||null;if(typeof a==`function`)o||e7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[tr]||null)s=o.formAction;else if(l5(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),e7(n)}}}function n7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function r7(e){this._internalRoot=e}function i7(e){this._internalRoot=e}i7.prototype.render=r7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));Tx(t.current,_2(),e,t,null,null)},i7.prototype.unmount=r7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Tx(e.current,2,null,e,null,null),T2(),t[nr]=null}},i7.prototype.unstable_scheduleHydration=function(e){if(e){var t=Tn();e={blockedOn:null,target:e,priority:t};for(var n=0;n<_5.length&&t!==0&&t<_5[n].priority;n++);_5.splice(n,0,e),n===0&&x5(e)}};var a7=n.version;if(a7!==`19.3.1`)throw Error(i(527,a7,`19.3.1`));E.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=function(e){var t=e.alternate;if(!t){if((t=a(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if((r=o.return)!==null){n=r;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return c(o),e;if(s===r)return c(o),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=s;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=s;break}if(u===r){l=!0,r=o,n=s;break}u=u.sibling}if(!l){for(u=s.child;u;){if(u===n){l=!0,n=s,r=o;break}if(u===r){l=!0,r=s,n=o;break}u=u.sibling}if(!l)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}(t),e=e===null?null:u(e),e=e===null?null:e.stateNode};var o7={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:T,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var s7=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!s7.isDisabled&&s7.supportsFiber)try{nn=s7.inject(o7),rn=s7}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i(299));var n=!1,r=``,a=hg,o=gg,s=_g;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=function(e,t,n,r,i,a,o,s,c,l,u,d){return e=new wx(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=rl(3,null,null,t),e.current=a,a.stateNode=e,t=td(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},lf(a),e}(e,1,!1,null,null,n,r,null,a,o,s,n7),e[nr]=t.current,w3(e),new r7(t)}})),t=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=((e,t,n)=>(n=e==null?{}:o(i(e)),s(h(n,`default`,{value:e,enumerable:!0}),e)))(l(),1),_=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M228,128a100,100,0,0,1-98.66,100H128a99.39,99.39,0,0,1-68.62-27.29,12,12,0,0,1,16.48-17.45,76,76,0,1,0-1.57-109c-.13.13-.25.25-.39.37L54.89,92H72a12,12,0,0,1,0,24H24a12,12,0,0,1-12-12V56a12,12,0,0,1,24,0V76.72L57.48,57.06A100,100,0,0,1,228,128Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L60.63,81.29l17,17A8,8,0,0,1,72,112H24a8,8,0,0,1-8-8V56A8,8,0,0,1,29.66,50.3L49.31,70,60.25,60A96,96,0,0,1,224,128Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M222,128a94,94,0,0,1-92.74,94H128a93.43,93.43,0,0,1-64.5-25.65,6,6,0,1,1,8.24-8.72A82,82,0,1,0,70,70l-.19.19L39.44,98H72a6,6,0,0,1,0,12H24a6,6,0,0,1-6-6V56a6,6,0,0,1,12,0V90.34L61.63,61.4A94,94,0,0,1,222,128Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M220,128a92,92,0,0,1-90.77,92H128a91.47,91.47,0,0,1-63.13-25.1,4,4,0,1,1,5.5-5.82A84,84,0,1,0,68.6,68.57l-.13.12L34.3,100H72a4,4,0,0,1,0,8H24a4,4,0,0,1-4-4V56a4,4,0,0,1,8,0V94.89l35-32A92,92,0,0,1,220,128Z`}))]]),v=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M228,128a12,12,0,0,1-12,12H69l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L69,116H216A12,12,0,0,1,228,128Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M112,56V200L40,128Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M216,120H120V56a8,8,0,0,0-13.66-5.66l-72,72a8,8,0,0,0,0,11.32l72,72A8,8,0,0,0,120,200V136h96a8,8,0,0,0,0-16ZM104,180.69,51.31,128,104,75.31Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224,128a8,8,0,0,1-8,8H120v64a8,8,0,0,1-13.66,5.66l-72-72a8,8,0,0,1,0-11.32l72-72A8,8,0,0,1,120,56v64h96A8,8,0,0,1,224,128Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M222,128a6,6,0,0,1-6,6H54.49l61.75,61.76a6,6,0,1,1-8.48,8.48l-72-72a6,6,0,0,1,0-8.48l72-72a6,6,0,0,1,8.48,8.48L54.49,122H216A6,6,0,0,1,222,128Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M220,128a4,4,0,0,1-4,4H49.66l65.17,65.17a4,4,0,0,1-5.66,5.66l-72-72a4,4,0,0,1,0-5.66l72-72a4,4,0,0,1,5.66,5.66L49.66,124H216A4,4,0,0,1,220,128Z`}))]]),y=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,128l-72,72V56Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M221.66,122.34l-72-72A8,8,0,0,0,136,56v64H40a8,8,0,0,0,0,16h96v64a8,8,0,0,0,13.66,5.66l72-72A8,8,0,0,0,221.66,122.34ZM152,180.69V75.31L204.69,128Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M220.24,132.24l-72,72a6,6,0,0,1-8.48-8.48L201.51,134H40a6,6,0,0,1,0-12H201.51L139.76,60.24a6,6,0,0,1,8.48-8.48l72,72A6,6,0,0,1,220.24,132.24Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M218.83,130.83l-72,72a4,4,0,0,1-5.66-5.66L206.34,132H40a4,4,0,0,1,0-8H206.34L141.17,58.83a4,4,0,0,1,5.66-5.66l72,72A4,4,0,0,1,218.83,130.83Z`}))]]),b=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M204,64V168a12,12,0,0,1-24,0V93L72.49,200.49a12,12,0,0,1-17-17L163,76H88a12,12,0,0,1,0-24H192A12,12,0,0,1,204,64Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M192,64V168L88,64Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M192,56H88a8,8,0,0,0-5.66,13.66L128.69,116,58.34,186.34a8,8,0,0,0,11.32,11.32L140,127.31l46.34,46.35A8,8,0,0,0,200,168V64A8,8,0,0,0,192,56Zm-8,92.69-38.34-38.34h0L107.31,72H184Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M200,64V168a8,8,0,0,1-13.66,5.66L140,127.31,69.66,197.66a8,8,0,0,1-11.32-11.32L128.69,116,82.34,69.66A8,8,0,0,1,88,56H192A8,8,0,0,1,200,64Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M198,64V168a6,6,0,0,1-12,0V78.48L68.24,196.24a6,6,0,0,1-8.48-8.48L177.52,70H88a6,6,0,0,1,0-12H192A6,6,0,0,1,198,64Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M196,64V168a4,4,0,0,1-8,0V73.66L66.83,194.83a4,4,0,0,1-5.66-5.66L182.34,68H88a4,4,0,0,1,0-8H192A4,4,0,0,1,196,64Z`}))]]),ee=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M120.49,167.51a12,12,0,0,1,0,17l-32,32a12,12,0,0,1-17,0l-32-32a12,12,0,1,1,17-17L68,179V48a12,12,0,0,1,24,0V179l11.51-11.52A12,12,0,0,1,120.49,167.51Zm96-96-32-32a12,12,0,0,0-17,0l-32,32a12,12,0,0,0,17,17L164,77V208a12,12,0,0,0,24,0V77l11.51,11.52a12,12,0,0,0,17-17Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M176,48V208H80V48Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M117.66,170.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L72,188.69V48a8,8,0,0,1,16,0V188.69l18.34-18.35A8,8,0,0,1,117.66,170.34Zm96-96-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L168,67.31V208a8,8,0,0,0,16,0V67.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M119.39,172.94a8,8,0,0,1-1.73,8.72l-32,32a8,8,0,0,1-11.32,0l-32-32A8,8,0,0,1,48,168H72V48a8,8,0,0,1,16,0V168h24A8,8,0,0,1,119.39,172.94Zm94.27-98.6-32-32a8,8,0,0,0-11.32,0l-32,32A8,8,0,0,0,144,88h24V208a8,8,0,0,0,16,0V88h24a8,8,0,0,0,5.66-13.66Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M116.24,171.76a6,6,0,0,1,0,8.48l-32,32a6,6,0,0,1-8.48,0l-32-32a6,6,0,0,1,8.48-8.48L74,193.51V48a6,6,0,0,1,12,0V193.51l21.76-21.75A6,6,0,0,1,116.24,171.76Zm96-96-32-32a6,6,0,0,0-8.48,0l-32,32a6,6,0,0,0,8.48,8.48L170,62.49V208a6,6,0,0,0,12,0V62.49l21.76,21.75a6,6,0,0,0,8.48-8.48Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M117.66,170.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L72,188.69V48a8,8,0,0,1,16,0V188.69l18.34-18.35A8,8,0,0,1,117.66,170.34Zm96-96-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L168,67.31V208a8,8,0,0,0,16,0V67.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M114.83,173.17a4,4,0,0,1,0,5.66l-32,32a4,4,0,0,1-5.66,0l-32-32a4,4,0,0,1,5.66-5.66L76,198.34V48a4,4,0,0,1,8,0V198.34l25.17-25.17A4,4,0,0,1,114.83,173.17Zm96-96-32-32a4,4,0,0,0-5.66,0l-32,32a4,4,0,0,0,5.66,5.66L172,57.66V208a4,4,0,0,0,8,0V57.66l25.17,25.17a4,4,0,1,0,5.66-5.66Z`}))]]),x=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M208,96l-80,80L48,96Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M215.39,92.94A8,8,0,0,0,208,88H48a8,8,0,0,0-5.66,13.66l80,80a8,8,0,0,0,11.32,0l80-80A8,8,0,0,0,215.39,92.94ZM128,164.69,67.31,104H188.69Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M212.24,100.24l-80,80a6,6,0,0,1-8.48,0l-80-80a6,6,0,0,1,8.48-8.48L128,167.51l75.76-75.75a6,6,0,0,1,8.48,8.48Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M210.83,98.83l-80,80a4,4,0,0,1-5.66,0l-80-80a4,4,0,0,1,5.66-5.66L128,170.34l77.17-77.17a4,4,0,1,1,5.66,5.66Z`}))]]),te=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M160,48V208L80,128Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M163.06,40.61a8,8,0,0,0-8.72,1.73l-80,80a8,8,0,0,0,0,11.32l80,80A8,8,0,0,0,168,208V48A8,8,0,0,0,163.06,40.61ZM152,188.69,91.31,128,152,67.31Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M168,48V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,168,48Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M162.83,205.17a4,4,0,0,1-5.66,5.66l-80-80a4,4,0,0,1,0-5.66l80-80a4,4,0,1,1,5.66,5.66L85.66,128Z`}))]]),S=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M176,128,96,208V48Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M181.66,122.34l-80-80A8,8,0,0,0,88,48V208a8,8,0,0,0,13.66,5.66l80-80A8,8,0,0,0,181.66,122.34ZM104,188.69V67.31L164.69,128Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M178.83,130.83l-80,80a4,4,0,0,1-5.66-5.66L170.34,128,93.17,50.83a4,4,0,0,1,5.66-5.66l80,80A4,4,0,0,1,178.83,130.83Z`}))]]),C=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M228.24,76.24l-128,128a6,6,0,0,1-8.48,0l-56-56a6,6,0,0,1,8.48-8.48L96,191.51,219.76,67.76a6,6,0,0,1,8.48,8.48Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M226.83,74.83l-128,128a4,4,0,0,1-5.66,0l-56-56a4,4,0,0,1,5.66-5.66L96,194.34,221.17,69.17a4,4,0,1,1,5.66,5.66Z`}))]]),ne=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M140,80v41.21l34.17,20.5a12,12,0,1,1-12.34,20.58l-40-24A12,12,0,0,1,116,128V80a12,12,0,0,1,24,0ZM128,28A99.38,99.38,0,0,0,57.24,57.34c-4.69,4.74-9,9.37-13.24,14V64a12,12,0,0,0-24,0v40a12,12,0,0,0,12,12H72a12,12,0,0,0,0-24H57.77C63,86,68.37,80.22,74.26,74.26a76,76,0,1,1,1.58,109,12,12,0,0,0-16.48,17.46A100,100,0,1,0,128,28Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M134,80v44.6l37.09,22.25a6,6,0,0,1-6.18,10.3l-40-24A6,6,0,0,1,122,128V80a6,6,0,0,1,12,0Zm-6-46A93.4,93.4,0,0,0,61.51,61.56c-8.58,8.68-16,17-23.51,25.8V64a6,6,0,0,0-12,0v40a6,6,0,0,0,6,6H72a6,6,0,0,0,0-12H44.73C52.86,88.29,60.79,79.35,70,70a82,82,0,1,1,1.7,117.62,6,6,0,1,0-8.24,8.72A94,94,0,1,0,128,34Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M132,80v45.74l38.06,22.83a4,4,0,0,1-4.12,6.86l-40-24A4,4,0,0,1,124,128V80a4,4,0,0,1,8,0Zm-4-44A91.42,91.42,0,0,0,62.93,63C53.05,73,44.66,82.47,36,92.86V64a4,4,0,0,0-8,0v40a4,4,0,0,0,4,4H72a4,4,0,0,0,0-8H40.47C49.61,89,58.3,79,68.6,68.6a84,84,0,1,1,1.75,120.49,4,4,0,1,0-5.5,5.82A92,92,0,1,0,128,36Z`}))]]),re=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M114.32,49.8A19.79,19.79,0,0,0,81.72,57L29.22,201.41A19.82,19.82,0,0,0,47.75,228a20,20,0,0,0,6.84-1.22L199,174.28a19.79,19.79,0,0,0,7.24-32.6ZM104.19,183.21l-31.4-31.4L82.94,123.9l49.16,49.16Zm-52.42,26.4Zm12-32.91L79.3,192.26l-24.45,8.89ZM157,164,92,99l10-27.58L184.57,154ZM128,40V16a12,12,0,0,1,24,0V40a12,12,0,0,1-24,0Zm116.48,83.51a12,12,0,0,1-17,17l-16-16a12,12,0,0,1,17-17Zm-.69-40.13-24,8a12,12,0,0,1-7.59-22.77l24-8a12,12,0,1,1,7.59,22.77ZM156.6,65.93C159.83,47.47,173.39,36,192,36c6.45,0,8.69-2.49,10-4.92a18,18,0,0,0,2-7.22V24a12,12,0,0,1,24,0c0,14.47-9.59,36-36,36-4.94,0-10.21,1.19-11.76,10.06A12,12,0,0,1,168.43,80a12.35,12.35,0,0,1-2.08-.18A12,12,0,0,1,156.6,65.93Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M58.89,154.89l42.22,42.22-50.63,18.4a7.79,7.79,0,0,1-10-10Zm138.82-4.72L105.83,58.29A7.79,7.79,0,0,0,93,61.14l-14.9,41,75.82,75.82,41-14.9A7.79,7.79,0,0,0,197.71,150.17Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M111.49,52.63a15.8,15.8,0,0,0-26,5.77L33,202.78A15.83,15.83,0,0,0,47.76,224a16,16,0,0,0,5.46-1l144.37-52.5a15.8,15.8,0,0,0,5.78-26Zm-8.33,135.21-35-35,13.16-36.21,58.05,58.05Zm-55,20,14-38.41,24.45,24.45ZM156,168.64,87.36,100l13-35.87,91.43,91.43ZM160,72a37.8,37.8,0,0,1,3.84-15.58C169.14,45.83,179.14,40,192,40c6.7,0,11-2.29,13.65-7.21A22,22,0,0,0,208,23.94,8,8,0,0,1,224,24c0,12.86-8.52,32-32,32-6.7,0-11,2.29-13.65,7.21A22,22,0,0,0,176,72.06,8,8,0,0,1,160,72ZM136,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm101.66,82.34a8,8,0,1,1-11.32,11.31l-16-16a8,8,0,0,1,11.32-11.32Zm4.87-42.75-24,8a8,8,0,0,1-5.06-15.18l24-8a8,8,0,0,1,5.06,15.18Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M111.49,52.63a15.8,15.8,0,0,0-26,5.77L33,202.78A15.83,15.83,0,0,0,47.76,224a16,16,0,0,0,5.46-1l144.37-52.5a15.8,15.8,0,0,0,5.78-26ZM65.14,161.13l19.2-52.79,63.32,63.32-52.8,19.2ZM160,72a37.8,37.8,0,0,1,3.84-15.58C169.14,45.83,179.14,40,192,40c6.7,0,11-2.29,13.65-7.21A22,22,0,0,0,208,23.94,8,8,0,0,1,224,24c0,12.86-8.52,32-32,32-6.7,0-11,2.29-13.65,7.21A22,22,0,0,0,176,72.06,8,8,0,0,1,160,72ZM136,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm101.66,82.34a8,8,0,1,1-11.32,11.31l-16-16a8,8,0,0,1,11.32-11.32Zm4.87-42.75-24,8a8,8,0,0,1-5.06-15.18l24-8a8,8,0,0,1,5.06,15.18Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M110.08,54a13.8,13.8,0,0,0-22.73,5.05L34.85,203.47A13.82,13.82,0,0,0,47.76,222a14,14,0,0,0,4.77-.85l144.38-52.5a13.8,13.8,0,0,0,5-22.73ZM48.43,209.87a1.79,1.79,0,0,1-2.3-2.3L61.31,165.8,90.2,194.68Zm54.21-19.71-36.8-36.81L80.51,113,143,175.49ZM194,156.07a1.74,1.74,0,0,1-1.14,1.3L155.44,171,85,100.55,98.63,63.19a1.72,1.72,0,0,1,1.3-1.14,1.58,1.58,0,0,1,.41,0,1.72,1.72,0,0,1,1.25.53l91.88,91.88A1.73,1.73,0,0,1,194,156.07ZM162,72a35.52,35.52,0,0,1,3.63-14.68C170.57,47.44,179.93,42,192,42c7.47,0,12.53-2.74,15.48-8.38A24.18,24.18,0,0,0,210,24,6,6,0,0,1,216,18h0a6,6,0,0,1,6,6c0,10.38-6.27,30-30,30-7.47,0-12.53,2.74-15.48,8.38A24,24,0,0,0,174,72a6,6,0,0,1-6,6h0A6,6,0,0,1,162,72ZM138,40V16a6,6,0,0,1,12,0V40a6,6,0,0,1-12,0Zm98.24,83.76a6,6,0,1,1-8.48,8.48l-16-16a6,6,0,0,1,8.48-8.48Zm5.66-46.07-24,8a6,6,0,1,1-3.8-11.38l24-8a6,6,0,0,1,3.8,11.38Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M111.49,52.63a15.8,15.8,0,0,0-26,5.77L33,202.78A15.83,15.83,0,0,0,47.76,224a16,16,0,0,0,5.46-1l144.37-52.5a15.8,15.8,0,0,0,5.78-26Zm-8.33,135.21-35-35,13.16-36.21,58.05,58.05Zm-55,20,14-38.41,24.45,24.45ZM156,168.64,87.36,100l13-35.87,91.43,91.43ZM160,72a37.8,37.8,0,0,1,3.84-15.58C169.14,45.83,179.14,40,192,40c6.7,0,11-2.29,13.65-7.21A22,22,0,0,0,208,23.94,8,8,0,0,1,224,24c0,12.86-8.52,32-32,32-6.7,0-11,2.29-13.65,7.21A22,22,0,0,0,176,72.06,8,8,0,0,1,160,72ZM136,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm101.66,82.34a8,8,0,1,1-11.32,11.31l-16-16a8,8,0,0,1,11.32-11.32Zm4.87-42.75-24,8a8,8,0,0,1-5.06-15.18l24-8a8,8,0,0,1,5.06,15.18Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M108.66,55.46a11.79,11.79,0,0,0-19.43,4.31L36.73,204.15a11.81,11.81,0,0,0,11,15.85,11.88,11.88,0,0,0,4.08-.73l144.38-52.5a11.79,11.79,0,0,0,4.31-19.43Zm-6.53,137L63.52,153.87l16.19-44.51,66.92,66.93Zm-53,19.28a3.81,3.81,0,0,1-4.87-4.87l16.27-44.72,33.32,33.32Zm146.8-55.25a3.77,3.77,0,0,1-2.42,2.74l-38.56,14L82.72,101.07l14-38.56a3.77,3.77,0,0,1,2.74-2.42,4.32,4.32,0,0,1,.85-.09A3.65,3.65,0,0,1,103,61.12L194.88,153A3.78,3.78,0,0,1,195.91,156.51ZM220,24c0,9.68-5.85,28-28,28-8.31,0-14.18,3.29-17.42,9.79A26.12,26.12,0,0,0,172,72a4,4,0,0,1-8,0,34.06,34.06,0,0,1,3.42-13.79C170.66,51.73,177.56,44,192,44c19.29,0,20-18,20-20a4,4,0,0,1,4-4h0A4,4,0,0,1,220,24ZM140,40V16a4,4,0,0,1,8,0V40a4,4,0,0,1-8,0Zm94.83,85.17a4,4,0,0,1-5.66,5.66l-16-16a4,4,0,0,1,5.66-5.66Zm6.43-49.37-24,8A4,4,0,0,1,216,84a4,4,0,0,1-1.27-7.79l24-8a4,4,0,0,1,2.53,7.59Z`}))]]),w=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M124,60.78V16a12,12,0,0,0-24,0V60.78a92,92,0,1,0,24,0ZM178.92,140h-23.4c-1.64-20.74-7.36-37-13.81-49.15A68.23,68.23,0,0,1,178.92,140ZM112,215c-7-8.62-17-25.09-19.45-51h38.9C129,189.9,119,206.37,112,215ZM92.55,140C95,114.1,105,97.63,112,89c7,8.62,17,25.09,19.45,51ZM82.29,90.85C75.84,103,70.12,119.26,68.48,140H45.08A68.23,68.23,0,0,1,82.29,90.85ZM45.08,164h23.4c1.64,20.74,7.36,37,13.81,49.15A68.23,68.23,0,0,1,45.08,164Zm96.63,49.15c6.45-12.15,12.17-28.41,13.81-49.15h23.4A68.23,68.23,0,0,1,141.71,213.15ZM256,88a12,12,0,0,1-12,12h-4v4a12,12,0,0,1-24,0v-4h-4a12,12,0,0,1,0-24h4V72a12,12,0,0,1,24,0v4h4A12,12,0,0,1,256,88ZM148,36a12,12,0,0,1,12-12h8V16a12,12,0,0,1,24,0v8h8a12,12,0,0,1,0,24h-8v8a12,12,0,0,1-24,0V48h-8A12,12,0,0,1,148,36Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M192,152a80,80,0,0,1-80,80s32-24,32-80ZM112,72S80,96,80,152h64C144,96,112,72,112,72Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M120,64.37V16a8,8,0,0,0-16,0V64.37a88,88,0,1,0,16,0ZM183.54,144H151.77c-1.51-28.36-10.79-48.36-19.44-61.06A72.16,72.16,0,0,1,183.54,144Zm-95.3,16h47.52c-2,33.52-16.13,52.95-23.76,61.08C104.36,212.93,90.23,193.51,88.24,160Zm0-16c2-33.52,16.13-52.95,23.76-61.08,7.64,8.15,21.77,27.57,23.76,61.08Zm3.43-61.06C83,95.64,73.74,115.64,72.23,144H40.46A72.16,72.16,0,0,1,91.67,82.94ZM40.46,160H72.23c1.51,28.36,10.79,48.36,19.44,61.06A72.16,72.16,0,0,1,40.46,160Zm91.87,61.06c8.65-12.7,17.93-32.7,19.44-61.06h31.77A72.16,72.16,0,0,1,132.33,221.06ZM256,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,256,88ZM152,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H192V64a8,8,0,0,1-16,0V48H160A8,8,0,0,1,152,40Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M120,64.37V16a8,8,0,0,0-16,0V64.37a88,88,0,1,0,16,0ZM183.54,144H151.77c-1.51-28.36-10.79-48.36-19.44-61.06A72.16,72.16,0,0,1,183.54,144Zm-47.78,16c-2,33.52-16.13,52.95-23.76,61.08-7.64-8.15-21.77-27.57-23.76-61.08ZM91.67,82.94C83,95.64,73.74,115.64,72.23,144H40.46A72.16,72.16,0,0,1,91.67,82.94ZM40.46,160H72.23c1.51,28.36,10.79,48.36,19.44,61.06A72.16,72.16,0,0,1,40.46,160ZM256,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,256,88ZM152,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H192V64a8,8,0,0,1-16,0V48H160A8,8,0,0,1,152,40Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M118,66.23V16a6,6,0,0,0-12,0V66.23a86,86,0,1,0,12,0ZM185.74,146H149.87c-1.3-32.59-13-54.15-22.36-66.35A74.15,74.15,0,0,1,185.74,146Zm-99.6,12h51.72c-1.63,37.69-18.33,58.46-25.86,66C104.46,216.45,87.77,195.67,86.14,158Zm0-12c1.63-37.69,18.33-58.46,25.86-66,7.54,7.51,24.23,28.29,25.86,66ZM96.49,79.65C87.11,91.85,75.43,113.41,74.13,146H38.26A74.15,74.15,0,0,1,96.49,79.65ZM38.26,158H74.13c1.3,32.59,13,54.15,22.36,66.35A74.15,74.15,0,0,1,38.26,158Zm89.25,66.35c9.38-12.2,21.06-33.76,22.36-66.35h35.87A74.15,74.15,0,0,1,127.51,224.35ZM254,88a6,6,0,0,1-6,6H238v10a6,6,0,0,1-12,0V94H216a6,6,0,0,1,0-12h10V72a6,6,0,0,1,12,0V82h10A6,6,0,0,1,254,88ZM208,46H190V64a6,6,0,0,1-12,0V46H160a6,6,0,0,1,0-12h18V16a6,6,0,0,1,12,0V34h18a6,6,0,0,1,0,12Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M120,64.37V16a8,8,0,0,0-16,0V64.37a88,88,0,1,0,16,0ZM183.54,144H151.77c-1.51-28.36-10.79-48.36-19.44-61.06A72.16,72.16,0,0,1,183.54,144Zm-95.3,16h47.52c-2,33.52-16.13,52.95-23.76,61.08C104.36,212.93,90.23,193.51,88.24,160Zm0-16c2-33.52,16.13-52.95,23.76-61.08,7.64,8.15,21.77,27.57,23.76,61.08Zm3.43-61.06C83,95.64,73.74,115.64,72.23,144H40.46A72.16,72.16,0,0,1,91.67,82.94ZM40.46,160H72.23c1.51,28.36,10.79,48.36,19.44,61.06A72.16,72.16,0,0,1,40.46,160Zm91.87,61.06c8.65-12.7,17.93-32.7,19.44-61.06h31.77A72.16,72.16,0,0,1,132.33,221.06ZM256,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,256,88ZM152,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H192V64a8,8,0,0,1-16,0V48H160A8,8,0,0,1,152,40Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M116,68.1V16a4,4,0,0,0-8,0V68.1a84,84,0,1,0,8,0ZM187.89,148h-40c-1-37.34-15.73-60.22-25.35-71.25A76.12,76.12,0,0,1,187.89,148ZM112,226.68C105,220,85.26,197.61,84.06,156h55.88C138.74,197.61,119,220,112,226.68ZM84.06,148c1.2-41.61,21-64,27.94-70.68,7,6.64,26.74,29.07,27.94,70.68Zm17.36-71.25c-9.62,11-24.35,33.91-25.35,71.25h-40A76.12,76.12,0,0,1,101.42,76.75ZM36.11,156h40c1,37.34,15.73,60.22,25.35,71.25A76.12,76.12,0,0,1,36.11,156Zm86.47,71.25c9.62-11,24.35-33.91,25.35-71.25h40A76.12,76.12,0,0,1,122.58,227.25ZM252,88a4,4,0,0,1-4,4H236v12a4,4,0,0,1-8,0V92H216a4,4,0,0,1,0-8h12V72a4,4,0,0,1,8,0V84h12A4,4,0,0,1,252,88ZM212,40a4,4,0,0,1-4,4H188V64a4,4,0,0,1-8,0V44H160a4,4,0,0,1,0-8h20V16a4,4,0,0,1,8,0V36h20A4,4,0,0,1,212,40Z`}))]]),ie=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M144,128a16,16,0,1,1-16-16A16,16,0,0,1,144,128ZM60,112a16,16,0,1,0,16,16A16,16,0,0,0,60,112Zm136,0a16,16,0,1,0,16,16A16,16,0,0,0,196,112Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M240,96v64a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V96A16,16,0,0,1,32,80H224A16,16,0,0,1,240,96Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V96A16,16,0,0,0,224,80ZM60,140a12,12,0,1,1,12-12A12,12,0,0,1,60,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,128,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,196,140Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M138,128a10,10,0,1,1-10-10A10,10,0,0,1,138,128ZM60,118a10,10,0,1,0,10,10A10,10,0,0,0,60,118Zm136,0a10,10,0,1,0,10,10A10,10,0,0,0,196,118Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M136,128a8,8,0,1,1-8-8A8,8,0,0,1,136,128Zm-76-8a8,8,0,1,0,8,8A8,8,0,0,0,60,120Zm136,0a8,8,0,1,0,8,8A8,8,0,0,0,196,120Z`}))]]),ae=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M228,144v64a12,12,0,0,1-12,12H40a12,12,0,0,1-12-12V144a12,12,0,0,1,24,0v52H204V144a12,12,0,0,1,24,0Zm-108.49,8.49a12,12,0,0,0,17,0l40-40a12,12,0,0,0-17-17L140,115V32a12,12,0,0,0-24,0v83L96.49,95.51a12,12,0,0,0-17,17Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,48V208H40V48A16,16,0,0,1,56,32H200A16,16,0,0,1,216,48Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,124.69V32a8,8,0,0,0-16,0v92.69L93.66,98.34a8,8,0,0,0-11.32,11.32Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M222,144v64a6,6,0,0,1-6,6H40a6,6,0,0,1-6-6V144a6,6,0,0,1,12,0v58H210V144a6,6,0,0,1,12,0Zm-98.24,4.24a6,6,0,0,0,8.48,0l40-40a6,6,0,0,0-8.48-8.48L134,129.51V32a6,6,0,0,0-12,0v97.51L92.24,99.76a6,6,0,0,0-8.48,8.48Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,124.69V32a8,8,0,0,0-16,0v92.69L93.66,98.34a8,8,0,0,0-11.32,11.32Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M220,144v64a4,4,0,0,1-4,4H40a4,4,0,0,1-4-4V144a4,4,0,0,1,8,0v60H212V144a4,4,0,0,1,8,0Zm-94.83,2.83a4,4,0,0,0,5.66,0l40-40a4,4,0,1,0-5.66-5.66L132,134.34V32a4,4,0,0,0-8,0V134.34L90.83,101.17a4,4,0,0,0-5.66,5.66Z`}))]]),oe=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224.11,31.92A68,68,0,0,0,128,31.87l-70.12,69.3A19.91,19.91,0,0,0,52,115.31V187L23.52,215.51a12,12,0,0,0,17,17L69,204H140.7a19.87,19.87,0,0,0,14.15-5.86l.05,0,69.21-70A68.06,68.06,0,0,0,224.11,31.92Zm-79.21,17A44,44,0,0,1,210,108H165l27.52-27.51a12,12,0,0,0-17-17L124,115V69.54ZM76,117l24-23.72V139L76,163Zm63,63H93l48-48h45.5Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M215.8,119.6l-69.26,70.06a8,8,0,0,1-5.65,2.34H64.2V115.31a8,8,0,0,1,2.34-5.65L112.2,64.52V144l24-24Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M221.28,34.75a64,64,0,0,0-90.49,0L60.69,104A15.9,15.9,0,0,0,56,115.31v73.38L26.34,218.34a8,8,0,0,0,11.32,11.32L67.32,200H140.7A15.92,15.92,0,0,0,152,195.32l0,0,69.23-70A64,64,0,0,0,221.28,34.75ZM142.07,46.06A48,48,0,0,1,211.79,112H155.33l34.35-34.34a8,8,0,0,0-11.32-11.32L120,124.69V67.87ZM72,115.35l32-31.67v57l-32,32ZM140.7,184H83.32l56-56h56.74Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M211.84,134.81l-59.79,60.47,0,0a15.75,15.75,0,0,1-11.2,4.68H75.32L45.66,229.66a8,8,0,0,1-11.32-11.32l22.59-22.58h0L124.7,128H209A4,4,0,0,1,211.84,134.81ZM216.7,30.57a64,64,0,0,0-85.9,4.14l-9.6,9.48A4,4,0,0,0,120,47v63l55-55a8,8,0,0,1,11.31,11.31L140.71,112h88.38a4,4,0,0,0,3.56-2.16A64.08,64.08,0,0,0,216.7,30.57ZM62.83,167.23,104,126.06V70.76a4,4,0,0,0-6.81-2.84L60.69,104A15.9,15.9,0,0,0,56,115.31V164.4A4,4,0,0,0,62.83,167.23Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M238,80A62,62,0,0,0,132.18,36.14L62.1,105.41a13.94,13.94,0,0,0-4.1,9.9v74.21L27.76,219.76a6,6,0,1,0,8.48,8.48L66.48,198h74.21a13.94,13.94,0,0,0,9.9-4.1l0,0,68.83-69.63h0l.39-.4A61.6,61.6,0,0,0,238,80ZM140.64,44.64a50,50,0,0,1,72,69.36H150.48l37.76-37.76a6,6,0,0,0-8.48-8.48l-48,48h0L118,129.52V67ZM70,115.31a2,2,0,0,1,.56-1.39l35.44-35v62.63l-36,36Zm72.09,70.11a2,2,0,0,1-1.4.58H78.48l37.76-37.75h0L138.48,126h62.35Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M221.28,34.75a64,64,0,0,0-90.49,0L60.69,104A15.9,15.9,0,0,0,56,115.31v73.38L26.34,218.34a8,8,0,0,0,11.32,11.32L67.32,200H140.7A15.92,15.92,0,0,0,152,195.32l0,0,69.23-70A64,64,0,0,0,221.28,34.75ZM142.07,46.06A48,48,0,0,1,211.79,112H155.33l34.35-34.34a8,8,0,0,0-11.32-11.32L120,124.69V67.87ZM72,115.35l32-31.67v57l-32,32ZM140.7,184H83.32l56-56h56.74Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M236,80A60,60,0,0,0,133.59,37.56L63.52,106.83A11.9,11.9,0,0,0,60,115.31v75L29.17,221.17a4,4,0,0,0,5.66,5.66L65.66,196h75a12,12,0,0,0,8.48-3.51l0,0L218,122.83h0l.4-.4A59.63,59.63,0,0,0,236,80ZM139.23,43.23A52,52,0,0,1,213.5,116H145.66l41.17-41.17a4,4,0,1,0-5.66-5.66L116,134.34V66.19ZM68,115.31a4,4,0,0,1,1.16-2.81L108,74.1v68.24l-40,40Zm75.51,71.52a4,4,0,0,1-2.82,1.17h-67l64-64h68Z`}))]]),se=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,68H132L105.33,48a20.12,20.12,0,0,0-12-4H40A20,20,0,0,0,20,64V200a20,20,0,0,0,20,20H216.89A19.13,19.13,0,0,0,236,200.89V88A20,20,0,0,0,216,68Zm-4,128H44V68H92l28.8,21.6A12,12,0,0,0,128,92h84Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224,88V200.89a7.11,7.11,0,0,1-7.11,7.11H40a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H93.33a8,8,0,0,1,4.8,1.6L128,80h88A8,8,0,0,1,224,88Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M216,72H130.67L102.93,51.2a16.12,16.12,0,0,0-9.6-3.2H40A16,16,0,0,0,24,64V200a16,16,0,0,0,16,16H216.89A15.13,15.13,0,0,0,232,200.89V88A16,16,0,0,0,216,72Zm0,128H40V64H93.33L123.2,86.4A8,8,0,0,0,128,88h88Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M232,88V200.89A15.13,15.13,0,0,1,216.89,216H40a16,16,0,0,1-16-16V64A16,16,0,0,1,40,48H93.33a16.12,16.12,0,0,1,9.6,3.2L130.67,72H216A16,16,0,0,1,232,88Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,74H130L101.73,52.8a14,14,0,0,0-8.4-2.8H40A14,14,0,0,0,26,64V200a14,14,0,0,0,14,14H216.89A13.12,13.12,0,0,0,230,200.89V88A14,14,0,0,0,216,74Zm2,126.89a1.11,1.11,0,0,1-1.11,1.11H40a2,2,0,0,1-2-2V64a2,2,0,0,1,2-2H93.33a2,2,0,0,1,1.2.4L124.4,84.8A6,6,0,0,0,128,86h88a2,2,0,0,1,2,2Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,72H130.67L102.93,51.2a16.12,16.12,0,0,0-9.6-3.2H40A16,16,0,0,0,24,64V200a16,16,0,0,0,16,16H216.89A15.13,15.13,0,0,0,232,200.89V88A16,16,0,0,0,216,72Zm0,128H40V64H93.33L123.2,86.4A8,8,0,0,0,128,88h88Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,76H129.33l-28.8-21.6a12.05,12.05,0,0,0-7.2-2.4H40A12,12,0,0,0,28,64V200a12,12,0,0,0,12,12H216.89A11.12,11.12,0,0,0,228,200.89V88A12,12,0,0,0,216,76Zm4,124.89a3.12,3.12,0,0,1-3.11,3.11H40a4,4,0,0,1-4-4V64a4,4,0,0,1,4-4H93.33a4,4,0,0,1,2.4.8L125.6,83.2a4,4,0,0,0,2.4.8h88a4,4,0,0,1,4,4Z`}))]]),ce=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M92.49,187.5a12,12,0,1,1-17,17l-24-24a12,12,0,0,1,17-17ZM112,120a24,24,0,1,0,24,24A24,24,0,0,0,112,120ZM252.49,60.48a12,12,0,0,1-14.12,2.12L182,119a73.13,73.13,0,0,1,5.36,18.68c2.51,17.58-2.2,33.35-13.27,44.42a46.11,46.11,0,0,1-15.73,10.29,4.32,4.32,0,0,0-2.39,4c-.53,15.61-6.16,29.22-16.28,39.34C129,246.37,114.5,252,98.13,252a76.73,76.73,0,0,1-10.77-.78c-19.47-2.78-38.73-12.85-54.23-28.35S7.56,188.11,4.78,168.64c-3-20.75,2.56-39.34,15.55-52.33C30.45,106.19,44.06,100.56,59.67,100a4.32,4.32,0,0,0,4-2.39A46.11,46.11,0,0,1,73.93,81.91C85,70.84,100.77,66.13,118.35,68.64A73.13,73.13,0,0,1,137,74L193.4,17.63A12,12,0,0,1,212.49,3.51l40,40A12,12,0,0,1,252.49,60.48ZM221,46,210,35,191,54l11,11Zm-74.31,63.28C135.53,98.09,121.39,92,109.34,92c-7.29,0-13.81,2.21-18.44,6.85A22.16,22.16,0,0,0,86,106.47,28.23,28.23,0,0,1,60.48,124h0c-6.57.22-15.93,2-23.18,9.26-7.52,7.52-10.63,18.87-8.76,32,2.05,14.37,9.71,28.81,21.56,40.66s26.29,19.51,40.66,21.56c13.09,1.87,24.44-1.24,32-8.76,7.25-7.25,9-16.61,9.26-23.18A28.23,28.23,0,0,1,149.53,170a22.16,22.16,0,0,0,7.59-4.94C169.43,152.79,164.67,127.23,146.72,109.28ZM169,98.07,185,82,174,71,157.93,87c2,1.67,3.9,3.42,5.76,5.27S167.29,96.09,169,98.07Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M155.2,100.8c-23-23-55.57-27.63-72.8-10.4a34.21,34.21,0,0,0-7.61,11.66,16.23,16.23,0,0,1-14.72,10C48,112.44,37,116.61,28.8,124.8,7.6,146,13.33,186.12,41.6,214.4s68.39,34,89.6,12.8C139.39,219,143.56,208,144,195.93a16.23,16.23,0,0,1,10-14.72,34.21,34.21,0,0,0,11.66-7.61C182.83,156.37,178.17,123.78,155.2,100.8ZM112,168a24,24,0,1,1,24-24A24,24,0,0,1,112,168Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M249.66,46.34l-40-40a8,8,0,0,0-11.31,11.32L200.69,20,140.52,80.16C117.73,68.3,92.21,69.29,76.75,84.74a42.27,42.27,0,0,0-9.39,14.37A8.24,8.24,0,0,1,59.81,104c-14.59.49-27.26,5.72-36.65,15.11C11.08,131.22,6,148.6,8.74,168.07,11.4,186.7,21.07,205.15,36,220s33.34,24.56,52,27.22A71.13,71.13,0,0,0,98.1,248c15.32,0,28.83-5.23,38.76-15.16,9.39-9.39,14.62-22.06,15.11-36.65a8.24,8.24,0,0,1,4.92-7.55,42.12,42.12,0,0,0,14.37-9.39c15.45-15.46,16.44-41,4.58-63.77L236,55.31l2.34,2.34a8,8,0,1,0,11.32-11.31ZM160,167.93a26.12,26.12,0,0,1-8.95,5.83,24.24,24.24,0,0,0-15,21.89c-.36,10.46-4,19.41-10.43,25.88-8.44,8.43-21,11.95-35.36,9.89C75,229.25,59.73,221.19,47.27,208.73S26.75,181,24.58,165.81c-2-14.37,1.46-26.92,9.89-35.36C40.94,124,49.89,120.37,60.35,120h0a24.22,24.22,0,0,0,21.89-15,26.12,26.12,0,0,1,5.83-9c5.49-5.49,13-8.13,21.38-8.13a49.38,49.38,0,0,1,19.13,4.19L108.5,112.19a32,32,0,1,0,35.31,35.31l20.08-20.08C170.41,142.71,169.47,158.41,160,167.93Zm-10.4-61.48a72.9,72.9,0,0,1,5.93,6.75l-15.42,15.42a32.22,32.22,0,0,0-12.68-12.68l15.42-15.43A73,73,0,0,1,149.55,106.45ZM112,128a16,16,0,0,1,16,16h0a16,16,0,1,1-16-16Zm48.85-32.85a86.94,86.94,0,0,0-6.68-6L176,67.31,188.69,80l-21.83,21.82A86.94,86.94,0,0,0,160.86,95.14ZM200,68.68,187.32,56,212,31.31,224.69,44ZM93.66,194.33a8,8,0,0,1-11.31,11.32l-32-32a8,8,0,0,1,11.32-11.31Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M249.66,46.34l-40-40a8,8,0,0,0-11.32,11.32L200.69,20,140.52,80.16C117.73,68.3,92.21,69.29,76.75,84.74a42.27,42.27,0,0,0-9.39,14.37A8.24,8.24,0,0,1,59.81,104c-14.59.49-27.26,5.72-36.65,15.11C11.08,131.22,6,148.6,8.74,168.07,11.4,186.7,21.07,205.15,36,220s33.34,24.56,52,27.22A71.13,71.13,0,0,0,98.1,248c15.32,0,28.83-5.23,38.76-15.16,9.39-9.39,14.62-22.06,15.11-36.65a8.24,8.24,0,0,1,4.92-7.55,42.22,42.22,0,0,0,14.37-9.39c15.45-15.46,16.44-41,4.58-63.77L236,55.31l2.34,2.35a8,8,0,0,0,11.32-11.32Zm-156,159.31a8,8,0,0,1-11.31,0l-32-32a8,8,0,0,1,11.32-11.31l32,32A8,8,0,0,1,93.66,205.65Zm42.14-45.86a28,28,0,1,1,0-39.59A28,28,0,0,1,135.8,159.79Zm31.06-58a86.94,86.94,0,0,0-6-6.68,85.23,85.23,0,0,0-6.69-6L176,67.31,188.69,80ZM200,68.68,187.32,56,212,31.31,224.69,44Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M248.24,47.76l-40-40a6,6,0,0,0-8.48,8.48L203.52,20,140.9,82.62C118.54,70.42,93.29,71,78.17,86.16a39.94,39.94,0,0,0-9,13.69A10.24,10.24,0,0,1,59.87,106c-14.06.48-26.27,5.5-35.3,14.53C13,132.18,8,149,10.72,167.79,13.32,186,22.78,204,37.37,218.63S70,242.68,88.21,245.28a70,70,0,0,0,9.88.72c14.79,0,27.81-5,37.35-14.57,9-9,14.05-21.23,14.53-35.3a10.24,10.24,0,0,1,6.18-9.35,39.94,39.94,0,0,0,13.69-8.95c15.12-15.12,15.74-40.37,3.54-62.73L236,52.48l3.76,3.76a6,6,0,0,0,8.48-8.48ZM161.36,169.35a28.06,28.06,0,0,1-9.63,6.27A22.22,22.22,0,0,0,138,195.72c-.37,11-4.18,20.39-11,27.22-8.89,8.89-22,12.61-37,10.46-15.65-2.23-31.29-10.49-44.06-23.25s-21-28.41-23.25-44.06c-2.15-15,1.57-28.16,10.46-37.05,6.83-6.84,16.25-10.65,27.22-11h0a22.21,22.21,0,0,0,20.1-13.76,28.12,28.12,0,0,1,6.27-9.62C92.52,88.77,100.57,86,109.44,86A52.74,52.74,0,0,1,132,91.49L109.4,114.12a30,30,0,1,0,32.48,32.48L164.52,124C172.63,140.82,172,158.68,161.36,169.35ZM151,105a73,73,0,0,1,7.17,8.34L139.5,132A30.18,30.18,0,0,0,124,116.5l18.62-18.62A72.16,72.16,0,0,1,151,105ZM112,126a18,18,0,0,1,18,18h0a18,18,0,1,1-18-18Zm47.44-29.44a83.19,83.19,0,0,0-8.28-7.23L176,64.48,191.52,80l-24.84,24.83A84.5,84.5,0,0,0,159.45,96.55Zm40.55-25L184.49,56,212,28.48,227.52,44ZM92.25,195.75a6,6,0,1,1-8.48,8.48l-32-32a6,6,0,0,1,8.48-8.48Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M249.66,46.34l-40-40a8,8,0,0,0-11.31,11.32L200.69,20,140.52,80.16C117.73,68.3,92.21,69.29,76.75,84.74a42.27,42.27,0,0,0-9.39,14.37A8.24,8.24,0,0,1,59.81,104c-14.59.49-27.26,5.72-36.65,15.11C11.08,131.22,6,148.6,8.74,168.07,11.4,186.7,21.07,205.15,36,220s33.34,24.56,52,27.22A71.13,71.13,0,0,0,98.1,248c15.32,0,28.83-5.23,38.76-15.16,9.39-9.39,14.62-22.06,15.11-36.65a8.24,8.24,0,0,1,4.92-7.55,42.12,42.12,0,0,0,14.37-9.39c15.45-15.46,16.44-41,4.58-63.77L236,55.31l2.34,2.34a8,8,0,1,0,11.32-11.31ZM160,167.93a26.12,26.12,0,0,1-8.95,5.83,24.24,24.24,0,0,0-15,21.89c-.36,10.46-4,19.41-10.43,25.88-8.44,8.43-21,11.95-35.36,9.89C75,229.25,59.73,221.19,47.27,208.73S26.75,181,24.58,165.81c-2-14.37,1.46-26.92,9.89-35.36C40.94,124,49.89,120.37,60.35,120h0a24.22,24.22,0,0,0,21.89-15,26.12,26.12,0,0,1,5.83-9c5.49-5.49,13-8.13,21.38-8.13a49.38,49.38,0,0,1,19.13,4.19L108.5,112.19a32,32,0,1,0,35.31,35.31l20.08-20.08C170.41,142.71,169.47,158.41,160,167.93Zm-10.4-61.48a72.9,72.9,0,0,1,5.93,6.75l-15.42,15.42a32.22,32.22,0,0,0-12.68-12.68l15.42-15.43A73,73,0,0,1,149.55,106.45ZM112,128a16,16,0,0,1,16,16h0a16,16,0,1,1-16-16Zm48.85-32.85a86.94,86.94,0,0,0-6.68-6L176,67.31,188.69,80l-21.83,21.82A86.94,86.94,0,0,0,160.86,95.14ZM200,68.68,187.32,56,212,31.31,224.69,44ZM93.66,194.33a8,8,0,0,1-11.31,11.32l-32-32a8,8,0,0,1,11.32-11.31Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M246.83,49.17l-40-40a4,4,0,0,0-5.66,5.66L206.34,20,141.25,85.1c-21.91-12.54-46.89-12.31-61.67,2.47a38.11,38.11,0,0,0-8.5,13A12.24,12.24,0,0,1,59.94,108c-13.55.46-25.29,5.28-34,13.94C14.82,133.14,10.1,149.31,12.7,167.51c2.54,17.77,11.8,35.42,26.08,49.71s31.94,23.54,49.71,26.08a67.39,67.39,0,0,0,9.59.7c14.25,0,26.79-4.82,36-14,8.66-8.67,13.48-20.41,13.94-34a12.24,12.24,0,0,1,7.45-11.14,38.11,38.11,0,0,0,13-8.5c14.78-14.78,15-39.76,2.47-61.67L236,49.66l5.17,5.17a4,4,0,1,0,5.66-5.66ZM162.77,170.76a29.94,29.94,0,0,1-10.3,6.72A20.25,20.25,0,0,0,140,195.79c-.38,11.49-4.39,21.37-11.6,28.57-9.34,9.34-23.1,13.26-38.75,11-16.07-2.29-32.11-10.75-45.18-23.82s-21.53-29.11-23.82-45.18c-2.24-15.65,1.68-29.41,11-38.75,7.2-7.21,17.08-11.22,28.57-11.6h0a20.25,20.25,0,0,0,18.31-12.5,29.94,29.94,0,0,1,6.72-10.3c11.8-11.8,31.84-12,50.14-2.27l-25.09,25.09A28,28,0,1,0,140,145.71L165,120.62C174.81,138.92,174.57,159,162.77,170.76ZM112,124a20,20,0,0,1,20,20h0a20,20,0,1,1-20-20Zm26.71,11.63a28.06,28.06,0,0,0-18.34-18.34l22-22a74.51,74.51,0,0,1,18.35,18.35ZM158,98a81.07,81.07,0,0,0-9.9-8.44L176,61.65,194.34,80l-27.87,27.87A81.07,81.07,0,0,0,158,98Zm42-23.63L181.66,56,212,25.66,230.34,44ZM90.84,197.16a4,4,0,0,1-5.66,5.66l-32-32a4,4,0,0,1,5.66-5.66Z`}))]]),le=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M178,36c-20.09,0-37.92,7.93-50,21.56C115.92,43.93,98.09,36,78,36a66.08,66.08,0,0,0-66,66c0,72.34,105.81,130.14,110.31,132.57a12,12,0,0,0,11.38,0C138.19,232.14,244,174.34,244,102A66.08,66.08,0,0,0,178,36Zm-5.49,142.36A328.69,328.69,0,0,1,128,210.16a328.69,328.69,0,0,1-44.51-31.8C61.82,159.77,36,131.42,36,102A42,42,0,0,1,78,60c17.8,0,32.7,9.4,38.89,24.54a12,12,0,0,0,22.22,0C145.3,69.4,160.2,60,178,60a42,42,0,0,1,42,42C220,131.42,194.18,159.77,172.51,178.36Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M232,102c0,66-104,122-104,122S24,168,24,102A54,54,0,0,1,78,48c22.59,0,41.94,12.31,50,32,8.06-19.69,27.41-32,50-32A54,54,0,0,1,232,102Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M178,42c-21,0-39.26,9.47-50,25.34C117.26,51.47,99,42,78,42a60.07,60.07,0,0,0-60,60c0,29.2,18.2,59.59,54.1,90.31a334.68,334.68,0,0,0,53.06,37,6,6,0,0,0,5.68,0,334.68,334.68,0,0,0,53.06-37C219.8,161.59,238,131.2,238,102A60.07,60.07,0,0,0,178,42ZM128,217.11C111.59,207.64,30,157.72,30,102A48.05,48.05,0,0,1,78,54c20.28,0,37.31,10.83,44.45,28.27a6,6,0,0,0,11.1,0C140.69,64.83,157.72,54,178,54a48.05,48.05,0,0,1,48,48C226,157.72,144.41,207.64,128,217.11Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M178,44c-21.44,0-39.92,10.19-50,27.07C117.92,54.19,99.44,44,78,44a58.07,58.07,0,0,0-58,58c0,28.59,18,58.47,53.4,88.79a333.81,333.81,0,0,0,52.7,36.73,4,4,0,0,0,3.8,0,333.81,333.81,0,0,0,52.7-36.73C218,160.47,236,130.59,236,102A58.07,58.07,0,0,0,178,44ZM128,219.42c-14-8-100-59.35-100-117.42A50.06,50.06,0,0,1,78,52c21.11,0,38.85,11.31,46.3,29.51a4,4,0,0,0,7.4,0C139.15,63.31,156.89,52,178,52a50.06,50.06,0,0,1,50,50C228,160,142,211.46,128,219.42Z`}))]]),ue=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M219.71,117.38a12,12,0,0,0-7.25-8.52L161.28,88.39l10.59-70.61a12,12,0,0,0-20.64-10l-112,120a12,12,0,0,0,4.31,19.33l51.18,20.47L84.13,238.22a12,12,0,0,0,20.64,10l112-120A12,12,0,0,0,219.71,117.38ZM113.6,203.55l6.27-41.77a12,12,0,0,0-7.41-12.92L68.74,131.37,142.4,52.45l-6.27,41.77a12,12,0,0,0,7.41,12.92l43.72,17.49Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M96,240l16-80L48,136,160,16,144,96l64,24Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M213.84,118.63a6,6,0,0,0-3.73-4.25L150.88,92.17l15-75a6,6,0,0,0-10.27-5.27l-112,120a6,6,0,0,0,2.28,9.71l59.23,22.21-15,75a6,6,0,0,0,3.14,6.52A6.07,6.07,0,0,0,96,246a6,6,0,0,0,4.39-1.91l112-120A6,6,0,0,0,213.84,118.63ZM106,220.46l11.85-59.28a6,6,0,0,0-3.77-6.8l-55.6-20.85,91.46-98L138.12,94.82a6,6,0,0,0,3.77,6.8l55.6,20.85Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M211.89,119.09a4,4,0,0,0-2.49-2.84l-60.81-22.8,15.33-76.67a4,4,0,0,0-6.84-3.51l-112,120a4,4,0,0,0-1,3.64,4,4,0,0,0,2.49,2.84l60.81,22.8L92.08,239.22a4,4,0,0,0,6.84,3.51l112-120A4,4,0,0,0,211.89,119.09ZM102.68,227l13.24-66.2a4,4,0,0,0-2.52-4.53L55,134.36,153.32,29l-13.24,66.2a4,4,0,0,0,2.52,4.53L201,121.64Z`}))]]),de=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M87.5,151.52l64-64a12,12,0,0,1,17,17l-64,64a12,12,0,0,1-17-17Zm131-114a60.08,60.08,0,0,0-84.87,0L103.51,67.61a12,12,0,0,0,17,17l30.07-30.06a36,36,0,0,1,50.93,50.92L171.4,135.52a12,12,0,1,0,17,17l30.08-30.06A60.09,60.09,0,0,0,218.45,37.55ZM135.52,171.4l-30.07,30.08a36,36,0,0,1-50.92-50.93l30.06-30.07a12,12,0,0,0-17-17L37.55,133.58a60,60,0,0,0,84.88,84.87l30.06-30.07a12,12,0,0,0-17-17Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M209.94,113.94l-96,96a48,48,0,0,1-67.88-67.88l96-96a48,48,0,0,1,67.88,67.88Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM144.56,173.66l-21.45,21.45a44,44,0,0,1-62.22-62.22l21.45-21.46a8,8,0,0,1,11.32,11.31L72.2,144.2a28,28,0,0,0,39.6,39.6l21.45-21.46a8,8,0,0,1,11.31,11.32Zm-34.9-16a8,8,0,0,1-11.32-11.32l48-48a8,8,0,0,1,11.32,11.32Zm85.45-34.55-21.45,21.45a8,8,0,0,1-11.32-11.31L183.8,111.8a28,28,0,0,0-39.6-39.6L122.74,93.66a8,8,0,0,1-11.31-11.32l21.46-21.45a44,44,0,0,1,62.22,62.22Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M164.25,91.75a6,6,0,0,1,0,8.49l-64,64a6,6,0,0,1-8.49-8.48l64-64A6,6,0,0,1,164.25,91.75ZM214.2,41.8a54.07,54.07,0,0,0-76.38,0L107.75,71.85a6,6,0,0,0,8.49,8.49l30.07-30.06a42,42,0,0,1,59.41,59.41l-30.08,30.07a6,6,0,1,0,8.49,8.49l30.07-30.07A54,54,0,0,0,214.2,41.8ZM139.76,175.64l-30.07,30.08a42,42,0,0,1-59.41-59.41l30.06-30.07a6,6,0,0,0-8.49-8.49l-30,30.07a54,54,0,0,0,76.38,76.39l30.07-30.08a6,6,0,0,0-8.49-8.49Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M162.84,93.16a4,4,0,0,1,0,5.66l-64,64a4,4,0,0,1-5.66-5.66l64-64A4,4,0,0,1,162.84,93.16Zm49.95-49.95a52.07,52.07,0,0,0-73.56,0L109.17,73.27a4,4,0,0,0,5.65,5.66l30.07-30.06a44,44,0,0,1,62.24,62.24l-30.07,30.06a4,4,0,0,0,5.66,5.66l30.07-30.06A52.07,52.07,0,0,0,212.79,43.21ZM141.17,177.06l-30.06,30.07a44,44,0,0,1-62.24-62.24l30.06-30.06a4,4,0,0,0-5.66-5.66L43.21,139.23a52,52,0,0,0,73.56,73.56l30.06-30.07a4,4,0,1,0-5.66-5.66Z`}))]]),fe=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M168,112a56,56,0,1,1-56-56A56,56,0,0,1,168,112Zm61.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88,88,0,1,1,11.32-11.31l50.06,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M228.24,219.76l-51.38-51.38a86.15,86.15,0,1,0-8.48,8.48l51.38,51.38a6,6,0,0,0,8.48-8.48ZM38,112a74,74,0,1,1,74,74A74.09,74.09,0,0,1,38,112Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M226.83,221.17l-52.7-52.7a84.1,84.1,0,1,0-5.66,5.66l52.7,52.7a4,4,0,0,0,5.66-5.66ZM36,112a76,76,0,1,1,76,76A76.08,76.08,0,0,1,36,112Z`}))]]),pe=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M168,12A75.9,75.9,0,0,0,92.49,96.33L23.91,189.85a19.89,19.89,0,0,0,2,26l14.29,14.29a19.89,19.89,0,0,0,26,2l93.52-68.58A76,76,0,1,0,168,12Zm52,76a51.66,51.66,0,0,1-7.75,27.27L140.74,43.75A52,52,0,0,1,220,88ZM54.72,210.71l-9.43-9.43,56.19-76.63a76.46,76.46,0,0,0,29.87,29.87ZM116,88a51.63,51.63,0,0,1,7.75-27.27l71.51,71.51A52,52,0,0,1,116,88Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M156.5,151,59,222.45a8,8,0,0,1-10.38-.79l-14.3-14.3A8,8,0,0,1,33.55,197L105,99.5l0,0A64,64,0,0,0,156.48,151Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M168,16A72.07,72.07,0,0,0,96,88a73.29,73.29,0,0,0,.63,9.42L27.12,192.22A15.93,15.93,0,0,0,28.71,213L43,227.29a15.93,15.93,0,0,0,20.78,1.59l94.81-69.53A73.29,73.29,0,0,0,168,160a72,72,0,1,0,0-144Zm56,72a55.72,55.72,0,0,1-11.16,33.52L134.49,43.16A56,56,0,0,1,224,88ZM54.32,216,40,201.68,102.14,117A72.37,72.37,0,0,0,139,153.86ZM112,88a55.67,55.67,0,0,1,11.16-33.51l78.34,78.34A56,56,0,0,1,112,88Zm-2.35,58.34a8,8,0,0,1,0,11.31l-8,8a8,8,0,1,1-11.31-11.31l8-8A8,8,0,0,1,109.67,146.33Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M115.06,46.36a4,4,0,0,0-6.11.54A71.54,71.54,0,0,0,96,88a73.29,73.29,0,0,0,.63,9.42L27.12,192.22A15.93,15.93,0,0,0,28.71,213L43,227.29a15.93,15.93,0,0,0,20.78,1.59l94.81-69.53A73.29,73.29,0,0,0,168,160a71.54,71.54,0,0,0,41.09-12.93,4,4,0,0,0,.54-6.11Zm2.61,103.28-16,16a8,8,0,1,1-11.31-11.31l16-16a8,8,0,0,1,11.31,11.31Zm109.4-20.56a4,4,0,0,1-6.12.54L126.38,35.05a4,4,0,0,1,.54-6.12A71.93,71.93,0,0,1,227.07,129.08Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M168,18A69.94,69.94,0,0,0,98.74,98l-70,95.46a13.92,13.92,0,0,0,1.39,18.17l14.3,14.3a13.93,13.93,0,0,0,18.17,1.39l95.46-70A70,70,0,1,0,168,18Zm58,70a57.65,57.65,0,0,1-13,36.52L131.49,43A57.95,57.95,0,0,1,226,88ZM55.5,217.59a2,2,0,0,1-2.6-.2L38.61,203.1a2,2,0,0,1-.2-2.6l64.22-87.56a70.32,70.32,0,0,0,40.44,40.43ZM110,88a57.73,57.73,0,0,1,13-36.52L204.53,133A58,58,0,0,1,110,88Zm-1.75,59.75a6,6,0,0,1,0,8.49l-8,8a6,6,0,1,1-8.49-8.49l8-8A6,6,0,0,1,108.26,147.74Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M168,16A72.07,72.07,0,0,0,96,88a73.29,73.29,0,0,0,.63,9.42L27.12,192.22A15.93,15.93,0,0,0,28.71,213L43,227.29a15.93,15.93,0,0,0,20.78,1.59l94.81-69.53A73.29,73.29,0,0,0,168,160a72,72,0,1,0,0-144Zm56,72a55.72,55.72,0,0,1-11.16,33.52L134.49,43.16A56,56,0,0,1,224,88ZM54.32,216,40,201.68,102.14,117A72.37,72.37,0,0,0,139,153.86ZM112,88a55.67,55.67,0,0,1,11.16-33.51l78.34,78.34A56,56,0,0,1,112,88Zm-2.35,58.34a8,8,0,0,1,0,11.31l-8,8a8,8,0,1,1-11.31-11.31l8-8A8,8,0,0,1,109.67,146.33Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M168,20a68.08,68.08,0,0,0-68,68,67.19,67.19,0,0,0,.82,10.49L30.34,194.59a11.94,11.94,0,0,0,1.2,15.58l14.29,14.3a11.95,11.95,0,0,0,15.58,1.19l96.11-70.48A68,68,0,1,0,168,20Zm60,68a59.7,59.7,0,0,1-14.87,39.47L128.54,42.87A59.94,59.94,0,0,1,228,88ZM56.68,219.21a4,4,0,0,1-5.2-.4L37.19,204.52a4,4,0,0,1-.4-5.2l66.46-90.62a68.31,68.31,0,0,0,44.05,44.05ZM108,88a59.77,59.77,0,0,1,14.87-39.47l84.6,84.6A60,60,0,0,1,108,88Zm-1.17,61.17a4,4,0,0,1,0,5.65l-8,8a4,4,0,1,1-5.65-5.65l8-8A4,4,0,0,1,106.84,149.16Z`}))]]),me=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H72a8,8,0,0,1,0-16H184a8,8,0,0,1,0,16Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M222,128a6,6,0,0,1-6,6H40a6,6,0,0,1,0-12H216A6,6,0,0,1,222,128Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M220,128a4,4,0,0,1-4,4H40a4,4,0,0,1,0-8H216A4,4,0,0,1,220,128Z`}))]]),he=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M236.37,139.4a12,12,0,0,0-12-3A84.07,84.07,0,0,1,119.6,31.59a12,12,0,0,0-15-15A108.86,108.86,0,0,0,49.69,55.07,108,108,0,0,0,136,228a107.09,107.09,0,0,0,64.93-21.69,108.86,108.86,0,0,0,38.44-54.94A12,12,0,0,0,236.37,139.4Zm-49.88,47.74A84,84,0,0,1,68.86,69.51,84.93,84.93,0,0,1,92.27,48.29Q92,52.13,92,56A108.12,108.12,0,0,0,200,164q3.87,0,7.71-.27A84.79,84.79,0,0,1,186.49,187.14Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M227.89,147.89A96,96,0,1,1,108.11,28.11,96.09,96.09,0,0,0,227.89,147.89Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M232.13,143.64a6,6,0,0,0-6-1.49A90.07,90.07,0,0,1,113.86,29.85a6,6,0,0,0-7.49-7.48A102.88,102.88,0,0,0,54.48,58.68,102,102,0,0,0,197.32,201.52a102.88,102.88,0,0,0,36.31-51.89A6,6,0,0,0,232.13,143.64Zm-42,48.29a90,90,0,0,1-126-126A90.9,90.9,0,0,1,99.65,37.66,102.06,102.06,0,0,0,218.34,156.35,90.9,90.9,0,0,1,190.1,191.93Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M230.72,145.06a4,4,0,0,0-4-1A92.08,92.08,0,0,1,111.94,29.27a4,4,0,0,0-5-5A100.78,100.78,0,0,0,56.08,59.88a100,100,0,0,0,140,140,100.78,100.78,0,0,0,35.59-50.87A4,4,0,0,0,230.72,145.06ZM191.3,193.53A92,92,0,0,1,62.47,64.7a93,93,0,0,1,39.88-30.35,100.09,100.09,0,0,0,119.3,119.3A93,93,0,0,1,191.3,193.53Z`}))]]),ge=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M215.38,14.54a12,12,0,0,0-10.29-2.18l-128,32A12,12,0,0,0,68,56V159.35A40,40,0,1,0,92,196V113.37l104-26v40A40,40,0,1,0,220,164V24A12,12,0,0,0,215.38,14.54ZM52,212a16,16,0,1,1,16-16A16,16,0,0,1,52,212ZM92,88.63V65.37l104-26V62.63ZM180,180a16,16,0,1,1,16-16A16,16,0,0,1,180,180Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M208,164a28,28,0,1,1-28-28A28,28,0,0,1,208,164ZM52,168a28,28,0,1,0,28,28A28,28,0,0,0,52,168Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M212.92,17.69a8,8,0,0,0-6.86-1.45l-128,32A8,8,0,0,0,72,56V166.08A36,36,0,1,0,88,196V110.25l112-28v51.83A36,36,0,1,0,216,164V24A8,8,0,0,0,212.92,17.69ZM52,216a20,20,0,1,1,20-20A20,20,0,0,1,52,216ZM88,93.75V62.25l112-28v31.5ZM180,184a20,20,0,1,1,20-20A20,20,0,0,1,180,184Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M212.92,17.71a7.89,7.89,0,0,0-6.86-1.46l-128,32A8,8,0,0,0,72,56V166.1A36,36,0,1,0,88,196V102.25l112-28V134.1A36,36,0,1,0,216,164V24A8,8,0,0,0,212.92,17.71Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M211.69,19.27a6,6,0,0,0-5.15-1.09l-128,32A6,6,0,0,0,74,56V170.11A34,34,0,1,0,86,196V108.68l116-29v58.43A34,34,0,1,0,214,164V24A6,6,0,0,0,211.69,19.27ZM52,218a22,22,0,1,1,22-22A22,22,0,0,1,52,218ZM86,96.32V60.68l116-29V67.32ZM180,186a22,22,0,1,1,22-22A22,22,0,0,1,180,186Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M212.92,17.69a8,8,0,0,0-6.86-1.45l-128,32A8,8,0,0,0,72,56V166.08A36,36,0,1,0,88,196V110.25l112-28v51.83A36,36,0,1,0,216,164V24A8,8,0,0,0,212.92,17.69ZM52,216a20,20,0,1,1,20-20A20,20,0,0,1,52,216ZM88,93.75V62.25l112-28v31.5ZM180,184a20,20,0,1,1,20-20A20,20,0,0,1,180,184Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M210.46,20.85a4,4,0,0,0-3.43-.73l-128,32A4,4,0,0,0,76,56V174.87A32,32,0,1,0,84,196V107.12l120-30v65.75A32,32,0,1,0,212,164V24A4,4,0,0,0,210.46,20.85ZM52,220a24,24,0,1,1,24-24A24,24,0,0,1,52,220Zm128-32a24,24,0,1,1,24-24A24,24,0,0,1,180,188ZM84,98.88V59.12l120-30V68.88Z`}))]]),_e=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M236,48a12,12,0,0,1-12,12H212V72a12,12,0,0,1-24,0V60H176a12,12,0,0,1,0-24h12V24a12,12,0,0,1,24,0V36h12A12,12,0,0,1,236,48Zm-16,64v52a40,40,0,1,1-24-36.65V112a12,12,0,0,1,24,0Zm-24,52a16,16,0,1,0-16,16A16,16,0,0,0,196,164ZM92,113.37V196a40,40,0,1,1-24-36.65V56a12,12,0,0,1,9.09-11.64l56-14a12,12,0,0,1,5.82,23.28L92,65.37V88.63l65.09-16.27a12,12,0,0,1,5.82,23.28ZM68,196a16,16,0,1,0-16,16A16,16,0,0,0,68,196Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M208,164a28,28,0,1,1-28-28A28,28,0,0,1,208,164ZM52,168a28,28,0,1,0,28,28A28,28,0,0,0,52,168Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M232,48a8,8,0,0,1-8,8H208V72a8,8,0,0,1-16,0V56H176a8,8,0,0,1,0-16h16V24a8,8,0,0,1,16,0V40h16A8,8,0,0,1,232,48Zm-16,64v52a36,36,0,1,1-16-29.92V112a8,8,0,0,1,16,0Zm-16,52a20,20,0,1,0-20,20A20,20,0,0,0,200,164ZM88,110.25V196a36,36,0,1,1-16-29.92V56a8,8,0,0,1,6.06-7.76l56-14a8,8,0,0,1,3.88,15.52L88,62.25v31.5l70.06-17.51a8,8,0,0,1,3.88,15.52ZM72,196a20,20,0,1,0-20,20A20,20,0,0,0,72,196Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M232,48a8,8,0,0,1-8,8H208V72a8,8,0,0,1-16,0V56H176a8,8,0,0,1,0-16h16V24a8,8,0,0,1,16,0V40h16A8,8,0,0,1,232,48ZM160.6,77.86l-6.76-6.76A32.85,32.85,0,0,1,144,49.33a31.87,31.87,0,0,1,1.67-11.66,4,4,0,0,0-4.76-5.14L78.06,48.25A8,8,0,0,0,72,56V166.1A36,36,0,1,0,52.42,232C72.25,231.77,88,215.13,88,195.3V102.25l70.74-17.69A4,4,0,0,0,160.6,77.86Zm50.11,24.31a31.91,31.91,0,0,1-7.14,1.63,4,4,0,0,0-3.57,4V134.1A36,36,0,1,0,180.42,200c19.83-.23,35.58-16.86,35.58-36.7V106A4,4,0,0,0,210.71,102.17Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M230,48a6,6,0,0,1-6,6H206V72a6,6,0,0,1-12,0V54H176a6,6,0,0,1,0-12h18V24a6,6,0,0,1,12,0V42h18A6,6,0,0,1,230,48Zm-16,64v52a34.06,34.06,0,1,1-12-25.89V112a6,6,0,0,1,12,0Zm-12,52a22,22,0,1,0-22,22A22,22,0,0,0,202,164ZM86,108.68V196a34.06,34.06,0,1,1-12-25.89V56a6,6,0,0,1,4.54-5.82l56-14a6,6,0,1,1,2.92,11.64L86,60.68V96.32l72.54-18.14a6,6,0,1,1,2.92,11.64ZM74,196a22,22,0,1,0-22,22A22,22,0,0,0,74,196Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M232,48a8,8,0,0,1-8,8H208V72a8,8,0,0,1-16,0V56H176a8,8,0,0,1,0-16h16V24a8,8,0,0,1,16,0V40h16A8,8,0,0,1,232,48Zm-16,64v52a36,36,0,1,1-16-29.92V112a8,8,0,0,1,16,0Zm-16,52a20,20,0,1,0-20,20A20,20,0,0,0,200,164ZM88,110.25V196a36,36,0,1,1-16-29.92V56a8,8,0,0,1,6.06-7.76l56-14a8,8,0,0,1,3.88,15.52L88,62.25v31.5l70.06-17.51a8,8,0,0,1,3.88,15.52ZM72,196a20,20,0,1,0-20,20A20,20,0,0,0,72,196Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M228,48a4,4,0,0,1-4,4H204V72a4,4,0,0,1-8,0V52H176a4,4,0,0,1,0-8h20V24a4,4,0,0,1,8,0V44h20A4,4,0,0,1,228,48Zm-16,64v52a32.06,32.06,0,1,1-8-21.13V112a4,4,0,0,1,8,0Zm-8,52a24,24,0,1,0-24,24A24,24,0,0,0,204,164ZM84,107.12V196a32.06,32.06,0,1,1-8-21.13V56a4,4,0,0,1,3-3.88l56-14A4,4,0,0,1,137,45.88L84,59.12V98.88l75-18.76A4,4,0,0,1,161,87.88ZM76,196a24,24,0,1,0-24,24A24,24,0,0,0,76,196Z`}))]]),ve=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M208,48V208a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8h40A8,8,0,0,1,208,48ZM96,40H56a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8H96a8,8,0,0,0,8-8V48A8,8,0,0,0,96,40Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M200,34H160a14,14,0,0,0-14,14V208a14,14,0,0,0,14,14h40a14,14,0,0,0,14-14V48A14,14,0,0,0,200,34Zm2,174a2,2,0,0,1-2,2H160a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2h40a2,2,0,0,1,2,2ZM96,34H56A14,14,0,0,0,42,48V208a14,14,0,0,0,14,14H96a14,14,0,0,0,14-14V48A14,14,0,0,0,96,34Zm2,174a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2H96a2,2,0,0,1,2,2Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M200,36H160a12,12,0,0,0-12,12V208a12,12,0,0,0,12,12h40a12,12,0,0,0,12-12V48A12,12,0,0,0,200,36Zm4,172a4,4,0,0,1-4,4H160a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4h40a4,4,0,0,1,4,4ZM96,36H56A12,12,0,0,0,44,48V208a12,12,0,0,0,12,12H96a12,12,0,0,0,12-12V48A12,12,0,0,0,96,36Zm4,172a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4H96a4,4,0,0,1,4,4Z`}))]]),ye=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M221.66,90.34,192,120,136,64l29.66-29.66a8,8,0,0,1,11.31,0L221.66,79A8,8,0,0,1,221.66,90.34Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM192,108.68,147.31,64l24-24L216,84.68Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M225.9,74.78,181.21,30.09a14,14,0,0,0-19.8,0L38.1,153.41a13.94,13.94,0,0,0-4.1,9.9V208a14,14,0,0,0,14,14H92.69a13.94,13.94,0,0,0,9.9-4.1L225.9,94.58a14,14,0,0,0,0-19.8ZM94.1,209.41a2,2,0,0,1-1.41.59H48a2,2,0,0,1-2-2V163.31a2,2,0,0,1,.59-1.41L136,72.48,183.51,120ZM217.41,86.1,192,111.51,144.49,64,169.9,38.58a2,2,0,0,1,2.83,0l44.68,44.69a2,2,0,0,1,0,2.83Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224.49,76.2,179.8,31.51a12,12,0,0,0-17,0L133.17,61.17h0L39.52,154.83A11.9,11.9,0,0,0,36,163.31V208a12,12,0,0,0,12,12H92.69a12,12,0,0,0,8.48-3.51L224.48,93.17a12,12,0,0,0,0-17Zm-129,134.63A4,4,0,0,1,92.69,212H48a4,4,0,0,1-4-4V163.31a4,4,0,0,1,1.17-2.83L136,69.65,186.34,120ZM218.83,87.51,192,114.34,141.66,64l26.82-26.83a4,4,0,0,1,5.66,0l44.69,44.68a4,4,0,0,1,0,5.66Z`}))]]),be=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M234.49,111.07,90.41,22.94A20,20,0,0,0,60,39.87V216.13a20,20,0,0,0,30.41,16.93l144.08-88.13a19.82,19.82,0,0,0,0-33.86ZM84,208.85V47.15L216.16,128Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M228.23,134.69,84.15,222.81A8,8,0,0,1,72,216.12V39.88a8,8,0,0,1,12.15-6.69l144.08,88.12A7.82,7.82,0,0,1,228.23,134.69Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M231.36,116.19,87.28,28.06a14,14,0,0,0-14.18-.27A13.69,13.69,0,0,0,66,39.87V216.13a13.69,13.69,0,0,0,7.1,12.08,14,14,0,0,0,14.18-.27l144.08-88.13a13.82,13.82,0,0,0,0-23.62Zm-6.26,13.38L81,217.7a2,2,0,0,1-2.06,0,1.78,1.78,0,0,1-1-1.61V39.87a1.78,1.78,0,0,1,1-1.61A2.06,2.06,0,0,1,80,38a2,2,0,0,1,1,.31L225.1,126.43a1.82,1.82,0,0,1,0,3.14Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M230.32,117.9,86.24,29.79a11.91,11.91,0,0,0-12.17-.23A11.71,11.71,0,0,0,68,39.89V216.11a11.71,11.71,0,0,0,6.07,10.33,11.91,11.91,0,0,0,12.17-.23L230.32,138.1a11.82,11.82,0,0,0,0-20.2Zm-4.18,13.37L82.06,219.39a4,4,0,0,1-4.07.07,3.77,3.77,0,0,1-2-3.35V39.89a3.77,3.77,0,0,1,2-3.35,4,4,0,0,1,4.07.07l144.08,88.12a3.8,3.8,0,0,1,0,6.54Z`}))]]),xe=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M222,128a6,6,0,0,1-6,6H134v82a6,6,0,0,1-12,0V134H40a6,6,0,0,1,0-12h82V40a6,6,0,0,1,12,0v82h82A6,6,0,0,1,222,128Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M220,128a4,4,0,0,1-4,4H132v84a4,4,0,0,1-8,0V132H40a4,4,0,0,1,0-8h84V40a4,4,0,0,1,8,0v84h84A4,4,0,0,1,220,128Z`}))]]),Se=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M100,36H56A20,20,0,0,0,36,56v44a20,20,0,0,0,20,20h44a20,20,0,0,0,20-20V56A20,20,0,0,0,100,36ZM96,96H60V60H96ZM200,36H156a20,20,0,0,0-20,20v44a20,20,0,0,0,20,20h44a20,20,0,0,0,20-20V56A20,20,0,0,0,200,36Zm-4,60H160V60h36Zm-96,40H56a20,20,0,0,0-20,20v44a20,20,0,0,0,20,20h44a20,20,0,0,0,20-20V156A20,20,0,0,0,100,136Zm-4,60H60V160H96Zm104-60H156a20,20,0,0,0-20,20v44a20,20,0,0,0,20,20h44a20,20,0,0,0,20-20V156A20,20,0,0,0,200,136Zm-4,60H160V160h36Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M112,56v48a8,8,0,0,1-8,8H56a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8h48A8,8,0,0,1,112,56Zm88-8H152a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8h48a8,8,0,0,0,8-8V56A8,8,0,0,0,200,48Zm-96,96H56a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8h48a8,8,0,0,0,8-8V152A8,8,0,0,0,104,144Zm96,0H152a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8h48a8,8,0,0,0,8-8V152A8,8,0,0,0,200,144Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M200,136H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48ZM104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M104,42H56A14,14,0,0,0,42,56v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V56A14,14,0,0,0,104,42Zm2,62a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V56a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Zm94-62H152a14,14,0,0,0-14,14v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V56A14,14,0,0,0,200,42Zm2,62a2,2,0,0,1-2,2H152a2,2,0,0,1-2-2V56a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Zm-98,34H56a14,14,0,0,0-14,14v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V152A14,14,0,0,0,104,138Zm2,62a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V152a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Zm94-62H152a14,14,0,0,0-14,14v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V152A14,14,0,0,0,200,138Zm2,62a2,2,0,0,1-2,2H152a2,2,0,0,1-2-2V152a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M104,44H56A12,12,0,0,0,44,56v48a12,12,0,0,0,12,12h48a12,12,0,0,0,12-12V56A12,12,0,0,0,104,44Zm4,60a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V56a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4Zm92-60H152a12,12,0,0,0-12,12v48a12,12,0,0,0,12,12h48a12,12,0,0,0,12-12V56A12,12,0,0,0,200,44Zm4,60a4,4,0,0,1-4,4H152a4,4,0,0,1-4-4V56a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4ZM104,140H56a12,12,0,0,0-12,12v48a12,12,0,0,0,12,12h48a12,12,0,0,0,12-12V152A12,12,0,0,0,104,140Zm4,60a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V152a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4Zm92-60H152a12,12,0,0,0-12,12v48a12,12,0,0,0,12,12h48a12,12,0,0,0,12-12V152A12,12,0,0,0,200,140Zm4,60a4,4,0,0,1-4,4H152a4,4,0,0,1-4-4V152a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4Z`}))]]),Ce=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M116,36V20a12,12,0,0,1,24,0V36a12,12,0,0,1-24,0Zm80,92a68,68,0,1,1-68-68A68.07,68.07,0,0,1,196,128Zm-24,0a44,44,0,1,0-44,44A44.05,44.05,0,0,0,172,128ZM51.51,68.49a12,12,0,1,0,17-17l-12-12a12,12,0,0,0-17,17Zm0,119-12,12a12,12,0,0,0,17,17l12-12a12,12,0,1,0-17-17ZM196,72a12,12,0,0,0,8.49-3.51l12-12a12,12,0,0,0-17-17l-12,12A12,12,0,0,0,196,72Zm8.49,115.51a12,12,0,0,0-17,17l12,12a12,12,0,0,0,17-17ZM48,128a12,12,0,0,0-12-12H20a12,12,0,0,0,0,24H36A12,12,0,0,0,48,128Zm80,80a12,12,0,0,0-12,12v16a12,12,0,0,0,24,0V220A12,12,0,0,0,128,208Zm108-92H220a12,12,0,0,0,0,24h16a12,12,0,0,0,0-24Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M184,128a56,56,0,1,1-56-56A56,56,0,0,1,184,128Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M122,40V16a6,6,0,0,1,12,0V40a6,6,0,0,1-12,0Zm68,88a62,62,0,1,1-62-62A62.07,62.07,0,0,1,190,128Zm-12,0a50,50,0,1,0-50,50A50.06,50.06,0,0,0,178,128ZM59.76,68.24a6,6,0,1,0,8.48-8.48l-16-16a6,6,0,0,0-8.48,8.48Zm0,119.52-16,16a6,6,0,1,0,8.48,8.48l16-16a6,6,0,1,0-8.48-8.48ZM192,70a6,6,0,0,0,4.24-1.76l16-16a6,6,0,0,0-8.48-8.48l-16,16A6,6,0,0,0,192,70Zm4.24,117.76a6,6,0,0,0-8.48,8.48l16,16a6,6,0,0,0,8.48-8.48ZM46,128a6,6,0,0,0-6-6H16a6,6,0,0,0,0,12H40A6,6,0,0,0,46,128Zm82,82a6,6,0,0,0-6,6v24a6,6,0,0,0,12,0V216A6,6,0,0,0,128,210Zm112-88H216a6,6,0,0,0,0,12h24a6,6,0,0,0,0-12Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M124,40V16a4,4,0,0,1,8,0V40a4,4,0,0,1-8,0Zm64,88a60,60,0,1,1-60-60A60.07,60.07,0,0,1,188,128Zm-8,0a52,52,0,1,0-52,52A52.06,52.06,0,0,0,180,128ZM61.17,66.83a4,4,0,0,0,5.66-5.66l-16-16a4,4,0,0,0-5.66,5.66Zm0,122.34-16,16a4,4,0,0,0,5.66,5.66l16-16a4,4,0,0,0-5.66-5.66ZM192,68a4,4,0,0,0,2.83-1.17l16-16a4,4,0,1,0-5.66-5.66l-16,16A4,4,0,0,0,192,68Zm2.83,121.17a4,4,0,0,0-5.66,5.66l16,16a4,4,0,0,0,5.66-5.66ZM40,124H16a4,4,0,0,0,0,8H40a4,4,0,0,0,0-8Zm88,88a4,4,0,0,0-4,4v24a4,4,0,0,0,8,0V216A4,4,0,0,0,128,212Zm112-88H216a4,4,0,0,0,0,8h24a4,4,0,0,0,0-8Z`}))]]),T=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,48H180V36A28,28,0,0,0,152,8H104A28,28,0,0,0,76,36V48H40a12,12,0,0,0,0,24h4V208a20,20,0,0,0,20,20H192a20,20,0,0,0,20-20V72h4a12,12,0,0,0,0-24ZM100,36a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4V48H100Zm88,168H68V72H188ZM116,104v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M200,56V208a8,8,0,0,1-8,8H64a8,8,0,0,1-8-8V56Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM112,168a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm0-120H96V40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,50H174V40a22,22,0,0,0-22-22H104A22,22,0,0,0,82,40V50H40a6,6,0,0,0,0,12H50V208a14,14,0,0,0,14,14H192a14,14,0,0,0,14-14V62h10a6,6,0,0,0,0-12ZM94,40a10,10,0,0,1,10-10h48a10,10,0,0,1,10,10V50H94ZM194,208a2,2,0,0,1-2,2H64a2,2,0,0,1-2-2V62H194ZM110,104v64a6,6,0,0,1-12,0V104a6,6,0,0,1,12,0Zm48,0v64a6,6,0,0,1-12,0V104a6,6,0,0,1,12,0Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,52H172V40a20,20,0,0,0-20-20H104A20,20,0,0,0,84,40V52H40a4,4,0,0,0,0,8H52V208a12,12,0,0,0,12,12H192a12,12,0,0,0,12-12V60h12a4,4,0,0,0,0-8ZM92,40a12,12,0,0,1,12-12h48a12,12,0,0,1,12,12V52H92ZM196,208a4,4,0,0,1-4,4H64a4,4,0,0,1-4-4V60H196ZM108,104v64a4,4,0,0,1-8,0V104a4,4,0,0,1,8,0Zm48,0v64a4,4,0,0,1-8,0V104a4,4,0,0,1,8,0Z`}))]]),E=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M228,144v64a12,12,0,0,1-12,12H40a12,12,0,0,1-12-12V144a12,12,0,0,1,24,0v52H204V144a12,12,0,0,1,24,0ZM96.49,80.49,116,61v83a12,12,0,0,0,24,0V61l19.51,19.52a12,12,0,1,0,17-17l-40-40a12,12,0,0,0-17,0l-40,40a12,12,0,1,0,17,17Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,48V208H40V48A16,16,0,0,1,56,32H200A16,16,0,0,1,216,48Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0ZM93.66,77.66,120,51.31V144a8,8,0,0,0,16,0V51.31l26.34,26.35a8,8,0,0,0,11.32-11.32l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,93.66,77.66Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0ZM88,80h32v64a8,8,0,0,0,16,0V80h32a8,8,0,0,0,5.66-13.66l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,88,80Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M222,144v64a6,6,0,0,1-6,6H40a6,6,0,0,1-6-6V144a6,6,0,0,1,12,0v58H210V144a6,6,0,0,1,12,0ZM92.24,76.24,122,46.49V144a6,6,0,0,0,12,0V46.49l29.76,29.75a6,6,0,0,0,8.48-8.48l-40-40a6,6,0,0,0-8.48,0l-40,40a6,6,0,0,0,8.48,8.48Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0ZM93.66,77.66,120,51.31V144a8,8,0,0,0,16,0V51.31l26.34,26.35a8,8,0,0,0,11.32-11.32l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,93.66,77.66Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M220,144v64a4,4,0,0,1-4,4H40a4,4,0,0,1-4-4V144a4,4,0,0,1,8,0v60H212V144a4,4,0,0,1,8,0ZM90.83,74.83,124,41.66V144a4,4,0,0,0,8,0V41.66l33.17,33.17a4,4,0,1,0,5.66-5.66l-40-40a4,4,0,0,0-5.66,0l-40,40a4,4,0,0,0,5.66,5.66Z`}))]]),we=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M60,96v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0ZM88,20A12,12,0,0,0,76,32V224a12,12,0,0,0,24,0V32A12,12,0,0,0,88,20Zm40,32a12,12,0,0,0-12,12V192a12,12,0,0,0,24,0V64A12,12,0,0,0,128,52Zm40,32a12,12,0,0,0-12,12v64a12,12,0,0,0,24,0V96A12,12,0,0,0,168,84Zm40-16a12,12,0,0,0-12,12v96a12,12,0,0,0,24,0V80A12,12,0,0,0,208,68Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M208,96v64H48V96Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M56,96v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0ZM88,24a8,8,0,0,0-8,8V224a8,8,0,0,0,16,0V32A8,8,0,0,0,88,24Zm40,32a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V64A8,8,0,0,0,128,56Zm40,32a8,8,0,0,0-8,8v64a8,8,0,0,0,16,0V96A8,8,0,0,0,168,88Zm40-16a8,8,0,0,0-8,8v96a8,8,0,0,0,16,0V80A8,8,0,0,0,208,72Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM72,152a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32,32a8,8,0,0,1-16,0V72a8,8,0,0,1,16,0Zm32-16a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0Zm32-16a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32,8a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M54,96v64a6,6,0,0,1-12,0V96a6,6,0,0,1,12,0ZM88,26a6,6,0,0,0-6,6V224a6,6,0,0,0,12,0V32A6,6,0,0,0,88,26Zm40,32a6,6,0,0,0-6,6V192a6,6,0,0,0,12,0V64A6,6,0,0,0,128,58Zm40,32a6,6,0,0,0-6,6v64a6,6,0,0,0,12,0V96A6,6,0,0,0,168,90Zm40-16a6,6,0,0,0-6,6v96a6,6,0,0,0,12,0V80A6,6,0,0,0,208,74Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M56,96v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0ZM88,24a8,8,0,0,0-8,8V224a8,8,0,0,0,16,0V32A8,8,0,0,0,88,24Zm40,32a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V64A8,8,0,0,0,128,56Zm40,32a8,8,0,0,0-8,8v64a8,8,0,0,0,16,0V96A8,8,0,0,0,168,88Zm40-16a8,8,0,0,0-8,8v96a8,8,0,0,0,16,0V80A8,8,0,0,0,208,72Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M52,96v64a4,4,0,0,1-8,0V96a4,4,0,0,1,8,0ZM88,28a4,4,0,0,0-4,4V224a4,4,0,0,0,8,0V32A4,4,0,0,0,88,28Zm40,32a4,4,0,0,0-4,4V192a4,4,0,0,0,8,0V64A4,4,0,0,0,128,60Zm40,32a4,4,0,0,0-4,4v64a4,4,0,0,0,8,0V96A4,4,0,0,0,168,92Zm40-16a4,4,0,0,0-4,4v96a4,4,0,0,0,8,0V80A4,4,0,0,0,208,76Z`}))]]),Te=new Map([[`bold`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z`}))],[`duotone`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z`,opacity:`0.2`}),g.createElement(`path`,{d:`M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z`}))],[`fill`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z`}))],[`light`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M204.24,195.76a6,6,0,1,1-8.48,8.48L128,136.49,60.24,204.24a6,6,0,0,1-8.48-8.48L119.51,128,51.76,60.24a6,6,0,0,1,8.48-8.48L128,119.51l67.76-67.75a6,6,0,0,1,8.48,8.48L136.49,128Z`}))],[`regular`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z`}))],[`thin`,g.createElement(g.Fragment,null,g.createElement(`path`,{d:`M202.83,197.17a4,4,0,0,1-5.66,5.66L128,133.66,58.83,202.83a4,4,0,0,1-5.66-5.66L122.34,128,53.17,58.83a4,4,0,0,1,5.66-5.66L128,122.34l69.17-69.17a4,4,0,1,1,5.66,5.66L133.66,128Z`}))]]),Ee=g.createContext({color:`currentColor`,size:`1em`,weight:`regular`,mirrored:!1}),D=g.forwardRef((e,t)=>{let{alt:n,color:r,size:i,weight:a,mirrored:o,children:s,weights:c,...l}=e,{color:u=`currentColor`,size:d,weight:f=`regular`,mirrored:p=!1,...m}=g.useContext(Ee);return g.createElement(`svg`,{ref:t,xmlns:`http://www.w3.org/2000/svg`,width:i??d,height:i??d,fill:r??u,viewBox:`0 0 256 256`,transform:o||p?`scale(-1, 1)`:void 0,...m,...l},!!n&&g.createElement(`title`,null,n),s,c.get(a??f))});D.displayName=`IconBase`;var O=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:_}));O.displayName=`ArrowCounterClockwiseIcon`;var k=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:v}));k.displayName=`ArrowLeftIcon`;var et=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:y}));et.displayName=`ArrowRightIcon`;var tt=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:b}));tt.displayName=`ArrowUpRightIcon`;var nt=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:ee}));nt.displayName=`ArrowsDownUpIcon`;var rt=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:x}));rt.displayName=`CaretDownIcon`;var it=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:te}));it.displayName=`CaretLeftIcon`;var at=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:S}));at.displayName=`CaretRightIcon`;var ot=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:C}));ot.displayName=`CheckIcon`;var n=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:ne}));n.displayName=`ClockCounterClockwiseIcon`;var r=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:re}));r.displayName=`ConfettiIcon`;var lt=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:w}));lt.displayName=`DiscoBallIcon`;var ut=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:ie}));ut.displayName=`DotsThreeIcon`;var dt=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:ae}));dt.displayName=`DownloadSimpleIcon`;var ft=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:oe}));ft.displayName=`FeatherIcon`;var pt=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:se}));pt.displayName=`FolderSimpleIcon`;var mt=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:ce}));mt.displayName=`GuitarIcon`;var ht=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:le}));ht.displayName=`HeartIcon`;var gt=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:ue}));gt.displayName=`LightningIcon`;var _t=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:de}));_t.displayName=`LinkSimpleIcon`;var vt=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:fe}));vt.displayName=`MagnifyingGlassIcon`;var yt=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:pe}));yt.displayName=`MicrophoneStageIcon`;var bt=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:me}));bt.displayName=`MinusIcon`;var xt=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:he}));xt.displayName=`MoonIcon`;var St=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:ge}));St.displayName=`MusicNotesIcon`;var Ct=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:_e}));Ct.displayName=`MusicNotesPlusIcon`;var wt=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:ve}));wt.displayName=`PauseIcon`;var Tt=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:ye}));Tt.displayName=`PencilSimpleIcon`;var Et=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:be}));Et.displayName=`PlayIcon`;var en=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:xe}));en.displayName=`PlusIcon`;var tn=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:Se}));tn.displayName=`SquaresFourIcon`;var nn=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:Ce}));nn.displayName=`SunIcon`;var rn=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:T}));rn.displayName=`TrashIcon`;var an=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:E}));an.displayName=`UploadSimpleIcon`;var on=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:we}));on.displayName=`WaveformIcon`;var sn=g.forwardRef((e,t)=>g.createElement(D,{ref:t,...e,weights:Te}));sn.displayName=`XIcon`;var cn=t(),ln={"Move On แบบใด":{key:`E`,chart:`Intro
E | E | B | B
C#m | C#m | A | A

[E]เธอจากฉันไปไกลจนสุดสายตา
[B]ทิ้งคำร่ำลาให้คุยกับความเหงา
[C#m]อยู่ลำพังแค่คนเดียว
กับตัวเราที่ไร้ความหมา[A]ย ฮื้ม..

[E]ใยเธอลืมสัญญา ว่าเราจะไม่ทิ้งกัน
[B]ความทรงจำงดงามในวันที่เรารักกัน
เก็บมา[C#m]คิดหัวใจยิ่งเจ็บ
ก็ไม่รู้ทำไมไม่ยอม[A]ทิ้งมัน

[C#m]ยัง Move On อยู่ตรงที่เก่า
[A]นอนเศร้าซึมกับความว่างเปล่า
เอามัน[E]ให้พอ.. ยังไม่[B]พอ..

* จะโยนมัน[E]ทิ้งทุกๆ อย่าง
อยากจะหนีๆ ไปให้ห่าง
ไม่ให้เห[B]ลือเลยสักอย่าง
ทำให้มันลบลืมไปจากใจ
[C#m]รักมันทรมาน
ไม่ว่าเราจะเคยต้องการ มันแค่[A]ไหน..
จะโยนมัน[E]ทิ้งทุกๆ อย่าง
เมื่อมีพบก็ต้องมีจาก
แต่ก็เห[B]มือนมีบางอย่าง
มันไม่ยอมลบเลือนจากหัวใจ
[C#m]รักที่เคยให้กัน
แม้จะพยายามทิ้งมัน สักแค่[A]ไหน..
ไม่เคยจะทิ้งมันไปได้เลย

Instru
E | E | B | B
C#m | C#m | A | A

[C#m]ยัง Move On อยู่ตรงที่เก่า
[A]นอนเศร้าซึมกับความว่างเปล่า
เอามัน[E]ให้พอ.. ยังไม่[B]พอ..

* จะโยนมัน[E]ทิ้งทุกๆ อย่าง
อยากจะหนีๆ ไปให้ห่าง
ไม่ให้เห[B]ลือเลยสักอย่าง
ทำให้มันลบลืมไปจากใจ
[C#m]รักมันทรมาน
ไม่ว่าเราจะเคยต้องการ มันแค่[A]ไหน..
จะโยนมัน[E]ทิ้งทุกๆ อย่าง
เมื่อมีพบก็ต้องมีจาก
แต่ก็เห[B]มือนมีบางอย่าง
มันไม่ยอมลบลืมจากหัวใจ
[C#m]รักที่เคยให้กัน
แม้จะพยายามทิ้งมัน สักแค่[A]ไหน..
ไม่เคยจะทิ้งมันไปได้เลย..

[E]ใยเธอลืมสัญญา ว่าเราจะไม่ทิ้งกัน
[Bm]ความทรงจำงดงามในวันที่เรารักกัน
(ทิ้งมันไปได้เลย)
เก็บมา[C#m]คิดหัวใจยิ่งเจ็บ
ก็ไม่รู้ทำไมไม่ยอม[Am]ทิ้งมัน
[E]ยัง Move On อยู่ตรงที่เก่า`},หมากเกมนี้:{key:`Em`,chart:`หากลืมฉันได้ไม่ลำบาก
เธอก็ควรจะจากฉันไป
ส่วนตัวฉันพอเข้าใจ.. (พอเข้าใจ)

[G]คนที่เป็น[Em]อดีต เธอก็[D]ยังไม่ลืม
เธอ[Am]นั้นยังมีใจให้[G]กับเขา
[G]ทำฉัน[Em]ทำทุกอย่าง
ให้เธอ[Am]นั้นลืมเรื่อง[C]เก่า
แต่[Am]มันไม่มีประโยชน์อะ[D]ไร

[Em]แล้วเมื่อ[G]วันหนึ่ง [C]เขาจะกลับเข้า[G]มา
ฉัน[Em]ก็รู้[G]ว่า เธอ[C]รู้สึกเช่น[D]ไร
[Em]แม้ไม่[G]ต้องบอก ก็[C]พอที่จะเข้า[G]ใจ
[Am]ในแววตาของเธอมันบอกอย่าง[D]นั้น.. ฮืม..

* หมาก[Em]เกมนี้ ฉันก็รู้
ว่าจะต้อง[D]ลงเอยอย่างไร
ไม่ต้อง[Am]รอให้จบเกม
ฉันก็[Em]พร้อมจะยอมตัดใจ
หากลืม[C]ฉันได้ไม่[G]ลำบาก
เธอก็[C]ควรจะจาก[G]ฉันไป
ส่วนตัว[Am]ฉันพอเข้าใจ
ฉันมัน[C]แค่ทาง[Em]ผ่าน

Instru
D | Em | D | Em D | D

[G]วันที่ใจ[Em]เธอเจ็บ เธอก็[D]ดึงฉันมา
[Am]เพียงเพื่อลืม[C]เวลาที่ปวด[G]ร้าว
[G]ทำเพื่อ[Em]เธอเท่าไหร่
[Am]ก็คงไม่เหมือนคน[C]เก่า
[Am]เป็นแค่[C]เพียงคนคั่นเว[D]ลา

[Em]แล้วเมื่อ[G]วันหนึ่ง [C]เขาจะกลับเข้า[G]มา
ฉัน[Em]ก็รู้[G]ว่า เธอ[C]รู้สึกเช่น[D]ไร
[Em]แม้ไม่[G]ต้องบอก ก็[C]พอที่จะเข้า[G]ใจ
[Am]ในแววตาของเธอมันบอกอย่าง[D]นั้น.. ฮืม..

* หมาก[Em]เกมนี้ ฉันก็รู้
ว่าจะต้อง[D]ลงเอยอย่างไร
ไม่ต้อง[Am]รอให้จบเกม
ฉันก็[Em]พร้อมจะยอมตัดใจ
หากลืม[C]ฉันได้ไม่[G]ลำบาก
เธอก็[C]ควรจะจาก[G]ฉันไป
ส่วนตัว[Am]ฉันพอเข้าใจ
ฉันมัน[C]แค่ทาง[Em]ผ่าน

[D]คนมันรักจริง รักจน[Em]ลืมเจ็บใจ
[D]ให้เธอนั้น ใช้เป็นทาง[Em]ผ่าน..`},รัก:{key:`G`,chart:`Intro
G | Bm | C | D
G | Bm | Am | D

[G]เหมือนฝนตกตอนหน้าแล้ง
[Bm]เหมือนเห็นสายรุ้งขึ้นกลางแจ้ง
[Am]เหมือนลมหนาวเดือนเมษา
[D]เหมือนว่าใจอ่อนล้ากลับแข็งแกร่ง

[G]เหมือนคนกำลังมีรัก
[Bm]เหมือนคนหลงทางพบคนรู้จัก
[Am]เหมือนเจอของสำคัญที่หล่นหาย
[D]เหมือนร้ายนั้นกลายเป็นดีมาก

[Bm]เหมือน.. ที่[Em]ฉันนั้นได้มาพบ
[Am]กับเธอ.. [D]ชีวิตฉันจึงได้เจอ

* แต่ไม่รู้จะ[G]ขอบคุณ ไม่รู้ทำ[Bm]อย่างไร
ไม่รู้ว่า[Am]สิ่งไหนจะยิ่งใหญ่ควร[D]ค่าพอ
ที่ฉันได้[G]จากเธอ ได้รับโดยไม่[Bm]ต้องขอ
ได้[Bbm]รู้โดยไม่ [Am]ต้องรอ.. [D]ว่ารักคืออะไร

Instru
G | Bm | Am | D

โอ้[Bm]เธอ.. ทำให้[Em]ฉันรู้จัก
[Am]ความรัก ที่ไม่มีเหมือนใคร[D]ใด
[Bm]ได้มา.. มี[Em]เธอนั้นเป็นคนให้
[Am]หัวใจ อยาก[D]ให้เธอรู้

* แต่ไม่รู้จะ[G]ขอบคุณ ไม่รู้ทำ[Bm]อย่างไร
ไม่รู้ว่า[Am]สิ่งไหนจะยิ่งใหญ่ควร[D]ค่าพอ
ที่ฉันได้[G]จากเธอ ได้รับโดยไม่[Bm]ต้องขอ
ได้[Bbm]รู้โดยไม่ [Am]ต้องรอ.. [D]ว่ารักคืออะไร

Instru
G | Bm | Am | D

ว่ารักคืออะไร..

Instru
G | Bm | Am

ได้รู้โดยไม่[D]ต้องรอ ว่ารักคืออะ[G]ไร`},หนีห่าง:{key:`D`,chart:`Intro
D | D | A | A | Bm | Bm | G | G x2

ดวง[D]ตะวันนับคืนราตรีผ่าน[A]ปี
ดาวและเดือนเคลื่อ[Bm]นหมุนผ่านไป ผ่าน[G]มา
[D]ใจเธอยังคงสับสน อยู่บนดาวเค[A]ราะห์ดวงนึง
คอยหมุ[Bm]นผ่านไป รอบ[G]กายฉัน

* นั่ง[D]มองดูดวงดาว ฉันมองเห็นเธอ
สุก[A]สกาว ส่องแสงเรืองรองนับ[Bm]กลางใจ
เธอเหมือนดวงดาวส่องแ[G]สง

** [D]วันดีคืนดีเธอหายลับไป จากดวง[A]ตาฉัน
มองไม่เห็นดวง[Bm]ใจเธอนั้น
เธอเหมือนดวงดาวที่คอยหนี[G]ห่าง

Instru
D | D | A | A | Bm | Bm | G | G x2

( ซ้ำ * , ** , ** )

Instru
D | D | A | A | Bm | Bm | G | G x3`},"100 คือหัวใจของฉัน":{key:`C`,chart:`Intro
C | Em | Am | F G x2
C | C

[C]อยู่คนเดียวมานานกับ[Em]ความเหงาใจ
[Am]วันเวลาผ่านไปก็[Em]นานแสนนาน
[F]ก็ในหัวใจ ฉัน[Em]เองก็ยัง[Am]ต้องการ
ใคร[Dm]สักคน ที่คอย[G]ดูแลและห่วงใย

Instru
C | Em | Am | F G

[C]จนวันหนึ่งที่เธอได้[Em]ผ่านเข้ามา
[Am]ความอ่อนล้าที่มีก็[Em]จางหายไป
[F]คงเป็นเธอที่ทำให้[Em]ฉันเป็นคน[Am]ใหม่
เธอคือหัว[Dm]ใจ ของฉันตั้ง[G]แต่นี้

[F]เธอคือคนที่ฉัน[Em]ตามหา มาแสนนาน
[F]และเป็นคนที่ฉันใฝ่[Em]ฝัน ในหัวใจ
แม้[F]ชีวิตของฉันตอน[Em]นี้
จะเป็น[Dm]เช่นไร และอยากให้รับรู้เอา[G]ไว้

* อยากบอกว่า[F]รัก รักเธอ[Em]เหลือเกิน
แม้วัน[Dm]คืนล่วง[G]เลยพ้นเป็น[C]ปี
แต่คืน[F]นี้ จะบอก[Em]เธอนะคน[Am]ดี
อยากให้[Dm]เธอ เชื่อฉันคน[Fm]นี้..
ฉันรักเธอ

Instru
Am | Em | F | Em
F | Em Am | Dm | F G

* [F]เธอคือคนที่ฉัน[Em]ตามหา มาแสนนาน
[F]และเป็นคนที่ฉันใฝ่[Em]ฝัน ในหัวใจ
แม้[F]ชีวิตของฉันตอน[Em]นี้
จะเป็น[Dm]เช่นไร และอยากให้รับรู้เอา[G]ไว้

อยากบอกว่า[F]รัก รักเธอ[Em]เหลือเกิน
แม้วัน[Dm]คืนล่วง[G]เลยพ้นเป็น[C]ปี
แต่คืน[F]นี้ จะบอก[Em]เธอนะคน[Am]ดี
อยากให้[Dm]เธอ เชื่อฉันคน[G]นี้..

* อยากบอกว่า[F]รัก รักเธอ[Em]เหลือเกิน
แม้วัน[Dm]คืนล่วง[G]เลยพ้นเป็น[C]ปี
แต่คืน[F]นี้ จะบอก[Em]เธอนะคน[Am]ดี
อยากให้[Dm]เธอ เชื่อฉันคน[F]นี้..
ฉันรักเธอ

Instru
Fm | C`},หยุด:{key:`G`,chart:`Intro
Cmaj7 | Bm7 | Am7 D7 | Gmaj7 x3

ฉันนั่ง[Cmaj7]ยิ้มลำพัง หัว[Bm7]เราะลำพัง
[Am7]สดชื่นกว่าทุก[D7]ครั้ง ที่[Gmaj7]ผ่านมา
ตั้งแต่ได้[Cmaj7]พบกับเธอนั้น
[Bm7]เรื่องจริงกับความฝัน
[Am7]เกิดขึ้นด้วย[D7]กันทัน[Gmaj7]ตา

* [Em7]ฉันอยากจะหยุดเวลา[A7]นี้
[Em7]ตั้งแต่วินา[A7]ที ที่ชีวิตมีเธอเข้ามา
[Em7]เธอทำให้คนที่เหนื่อย[A7]ล้า
[D7]นั้นกล้าจะเปิดหัวใจ

** [Cmaj7]หยุด หยุดชีวิต [Bm7]หยุดกับคนนี้
[Am7]แม้ว่าใครจะ[D7]ดี ซัก[Gmaj7]แค่ไหน
[Cmaj7]หยุด หยุดความรัก [Bm7]ทั้งหัวใจ
จะ[Am7]หยุดอยู่กับ[D7]เธอคน[G]เดียว

Instru
Cmaj7 | Bm7 | Am7 D7 | Gmaj7 x2

ฉันนั้น[Cmaj7]รู้ทันที และ[Bm7]รักทันที
[Am7]เธอคือความโชค[D7]ดี ที่[Gmaj7]เข้ามา
ตั้งแต่ได้[Cmaj7]พบกับเธอนั้น
[Bm7]ชีวิตเหมือนความฝัน
[Am7]ที่เกิดขึ้น[D7]ตอนลืม[Gmaj7]ตา

* [Em7]ฉันอยากจะหยุดเวลา[A7]นี้
[Em7]ตั้งแต่วินา[A7]ที ที่ชีวิตมีเธอเข้ามา
[Em7]เธอทำให้คนที่เหนื่อย[A7]ล้า
[D7]นั้นกล้าจะเปิดหัวใจ

** [Cmaj7]หยุด หยุดชีวิต [Bm7]หยุดกับคนนี้
[Am7]แม้ว่าใครจะ[D7]ดี ซัก[Gmaj7]แค่ไหน
[Cmaj7]หยุด หยุดความรัก [Bm7]ทั้งหัวใจ
จะ[Am7]หยุดอยู่กับ[D7]เธอคน[G]เดียว

Instru
Cmaj7 | Bm7 | Am7 D7 | Gmaj7 x2
Em A7 | Em | A7
Em | A7 | D7 | D7

** [Cmaj7]หยุด หยุดชีวิต [Bm7]หยุดกับคนนี้
[Am7]แม้ว่าใครจะ[D7]ดี ซัก[Gmaj7]แค่ไหน
[Cmaj7]หยุด หยุดความรัก [Bm7]ทั้งหัวใจ
จะ[Am7]หยุดอยู่กับ[D7]เธอคน[G]เดียว

** [Cmaj7]หยุด หยุดชีวิต [Bm7]หยุดกับคนนี้
[Am7]แม้ว่าใครจะ[D7]ดี ซัก[Gmaj7]แค่ไหน
[Cmaj7]หยุด หยุดความรัก [Bm7]ทั้งหัวใจ
จะ[Am7]หยุดอยู่กับ[D7]เธอคน[G]เดียว

** [Cmaj7]หยุด หยุดชีวิต [Bm7]หยุดกับคนนี้
[Am7]แม้ว่าใครจะ[D7]ดี ซัก[Gmaj7]แค่ไหน
[Cmaj7]หยุด หยุดความรัก [Bm7]ทั้งหัวใจ
จะ[Am7]หยุดอยู่กับ[D7]เธอคน[G]เดียว

** [Cmaj7]หยุด หยุดชีวิต [Bm7]หยุดกับคนนี้
[Am7]แม้ว่าใครจะ[D7]ดี ซัก[Gmaj7]แค่ไหน
[Cmaj7]หยุด หยุดความรัก [Bm7]ทั้งหัวใจ
จะ[Am7]หยุดอยู่กับ[D7]เธอคน[G]เดียว`},ชีวิตหนี้:{key:`Em`,chart:`Intro
Em | D | Am | Em
Em | D | C | D
Em | Em | C | C

แบก[Em]ชีวิต [D]พอเกิดมาก็เป็น[C]หนี้
อยู่[Em]อย่าง[D]นี้ ทำอย่างไรก็[Em]ไม่พ้น[D]
อยาก[Em]จะมี [D]เงินไม่พอ ต้อง[C]ขอผ่อน
หากเดือด[Em]ร้อน ก็[D]จะยอมสู้[Em]อดทน

* ทำ[C]ยังไงได้ [D]ก็ไม่ได้
[G]เกิดมาบน[D/F#]กองทอง[Em]
พ่อ[C]แม่พี่น้อง[D]ทุกคน
[G]ก็ประชา[D/F#]ชน เดิน[Em]ดิน
หาก[C]ชีวิตนี้ [D]ไม่สิ้น
ก็[G]ดิ้น.. [D/F#]กัน.. ไป..[Em]
[C]ชีวิต[D]นี้ ใช่หนี้อย่าง[Em]เดียว[D]

Instru
Em | D | Am | Em
Em | D | C | D
Em | Em | C | C

เมื่อ[Em]รายรับ [D]มันไม่พอรับราย[C]จ่าย
ต้องกิน[Em]ต้องใช้ [D]ทำอย่างไรก็[Em]กู้เขา[D]
ไม่ใช่[Em]เศรษฐี [D]นามสกุลไม่เป็น[C]ข่าว
แค่คนเดิน[Em]เท้า [D]คนอย่างเราก็ต้อง[Em]ทน

* ทำ[C]ยังไงได้ [D]ก็ไม่ได้
[G]เกิดมาบน[D/F#]กองทอง[Em]
พ่อ[C]แม่พี่น้อง[D]ทุกคน
[G]ก็ประชา[D/F#]ชน เดิน[Em]ดิน
หาก[C]ชีวิตนี้ [D]ไม่สิ้น
ก็[G]ดิ้น.. [D/F#]กัน.. ไป..[Em]
[C]ชีวิต[D]นี้ ใช่หนี้อย่าง[Em]เดียว[D]

* ทำ[C]ยังไงได้ [D]ก็ไม่ได้
[G]เกิดมาบน[D/F#]กองทอง[Em]
พ่อ[C]แม่พี่น้อง[D]ทุกคน
[G]ก็ประชา[D/F#]ชน เดิน[Em]ดิน
หาก[C]ชีวิตนี้ [D]ไม่สิ้น
ก็[G]ดิ้น.. [D/F#]กัน.. ไป..[Em]
[C]ชีวิต[D]นี้ ใช่หนี้อย่าง[Em]เดียว[D]

* ทำ[C]ยังไงได้ [D]ก็ไม่ได้
[G]เกิดมาบน[D/F#]กองทอง[Em]
พ่อ[C]แม่พี่น้อง[D]ทุกคน
[G]ก็ประชา[D/F#]ชน เดิน[Em]ดิน
หาก[C]ชีวิตนี้ [D]ไม่สิ้น
ก็[G]ดิ้น.. [D/F#]กัน.. ไป..[Em]
[C]ชีวิต[D]นี้ ใช่หนี้อย่าง[Em]เดียว[D]

* ทำ[C]ยังไงได้ [D]ก็ไม่ได้
[G]เกิดมาบน[D/F#]กองทอง[Em]
พ่อ[C]แม่พี่น้อง[D]ทุกคน
[G]ก็ประชา[D/F#]ชน เดิน[Em]ดิน
หาก[C]ชีวิตนี้ [D]ไม่สิ้น
ก็[G]ดิ้น.. [D/F#]กัน.. ไป..[Em]
[C]ชีวิต[D]นี้ ใช่หนี้อย่าง[Em]เดียว[D]

Instru
Em`},เล่นของสูง:{key:`D`,chart:`[D]รู้ว่าเสี่ยงแต่คงต้องขอลอง [G]รู้ว่าเหนื่อยถ้าอยากได้ของที่อยู่[Bm]สูง ยังไง[A]จะขอลองดู[G]สักที

Instru
D | D

[D]รู้ว่าเราแตกต่างกันเท่าไร [G]รู้ว่าเธออยู่ไกลอยู่สูงขนาดไหน [Bm]ใครๆ ก็[A]รู้เป็นไปไม่[G]ได้
แต่คำว่า[Bm]รักมันสั่งให้[A]ฉันต้องปีนขึ้น[G]ไป

* ได้เกิดมาเจอเธอ[D]ทั้งที ไม่ว่ายังไงจะลอง[Bm]ดีสักวัน
อยากรักก็ต้อง[G]เสี่ยง ไม่อยากให้[Em]เธอเป็นเพียงภาพในความ[A]ฝัน
ลำบากลำบนไม่สน[D]ใจ ตะเกียกตะกายสักเพียง[Bm]ใด ก็ดีกว่า[Am]ปล่อยเธอไปจาก[G]ฉัน[Gm]
[G]ตก[F#m]หลุม[Em]รักจริงๆ เพราะรัก[A]จริงๆ เธอคงไม่ว่า[D]กัน

[D]แม้ต้อยต่ำแต่ยังมีหัวใจ [G]แม้ต้องเจ็บ แต่มันก็คุ้มก็สุขใจ [Bm]ไม่ผิดใช่[A]ไหมที่ฉันไม่[G]เจียม
แต่คำว่า[Bm]รักมันสั่งให้[A]ฉันทำตามหัว[G]ใจ

( * )

Instru
D | D | G | G x3

[Bm]ใครๆ [A]ก็รู้เป็นไปไม่[G]ได้ แต่คำว่า[Bm]รักมันสั่งให้[A]ฉันทำตามหัว[G]ใจ

( * )

[G]ตก[F#m]หลุม[Em]รักจริงๆ รักเธอ[A]จริงๆ เธอคงไม่ว่า[D]กัน`},ฤดูร้อน:{key:`A`,chart:`Intro
A | G#m | F#m | G#m x2

[A]บ่อยครั้งที่ใจ [G#m]เดิน[F#m]ออกไปไม่[G#m]มองข้างทาง[A]
หยดน้ำ[G#m]ตา อยู่[F#m]กับการไม่[G#m]มีค่า

* [D]ฉันเดินหลงทางอยู่[C#m]กลางผู้คน สับ[Bm]สนวุ่น[A]วาย
[D]หันไปหาเธอไม่[C#m]เจอผู้ใด เมื่อ[Bm]เธอมา[E]จากฉันไป

** ยืน[A]มองท้องฟ้าไม่[G#m]เป็นเช่นเคย ฤดู[F#m]ร้อน ไม่[E]มีเธอเหมือน[D]ก่อน
เหมือน[C#m]เก่า ขาด[Bm]เธอ[E]

( ** )

[A]หยุดทั้งหัวใจ [G#m]เดิน[F#m]ออกไป ไม่[G#m]มีแสงดาว[A]
โอบกอด[G#m]น้ำตา โอบ[F#m]กอดหัวใจ [G#m]กับความเศร้า

( * , ** , ** , ** , ** )

Instru
A | G#m | F#m | G#m x2

[A]บ่อยครั้งที่ใจ [G#m]เปิด[F#m]ออกไปไม่[G#m]ลืมเรื่องราว[A]
ฉากเก่า[G#m]ย้อนมา เดิน[F#m]ผ่านไปไม่[G#m]เป็นเช่นเดิม[A]`},รักเธอหัวทิ่มบ่อ:{key:`G`,chart:`Tune down 1/2 tone to Eb

Intro
G | G | C | D x2

[G]ห่างหาย ห่างกายไม่เคย ห่างใจ ห่างไป ฉันเลย[C]เขียนมาบอก ว่าคิดถึง[G]เธอตลอด
[G]เก็บไว้ เก็บเธอไว้ในดวงใจ ไปไหน ก็มี[C]เธอตลอด รักเธอ[G]หัวทิ่มบ่อ

* [G]ใจ มันเริ่มมีอาการ ไม่เจอเธอนานๆ [C]มันเริ่มมีอาการ เหมือน[D]เดิมตลอด
[G]ตา มันเริ่มที่จะลาย มันเป็นอยู่เรื่อยไป [C]มันเริ่มจะเห็นใคร[D]เหมือนเธอหมด (เลย)[G]

[G]เดินเหิน ยากเกินที่จะ ห้ามใจ เดินไป ก็ยิ้ม[C]ไปตลอด คิดถึง[G]เธอตลอด
[G]ฝากไว้ ฝากใจ ให้มันปลิวไป ปลิวไหว ไปกับ[C]ท่วงทำนอง รักเธอหัวทิ่มบ่อ แค่[G]อยากจะบอกว่า

( * , * )

Instru
G | G | C | C x2

( * , * )`},ภูมิแพ้กรุงเทพ:{key:`A`,chart:`Tune down 1/2 tone to Eb

Intro
A | F#m x3

[A]โรคภูมิแพ้กำเริบจน[F#m]ทนไม่ได้ [A]หมอก็ขอให้หนีจาก[F#m]กรุงเทพไป
พี่[D]เลือกมาจังหวัดนี้เพราะ[F#m]เห็นว่าอากาศ[E]ดีกว่าที่ใด

[A]แน่ใจนะว่ามาเพื่อ[F#m]รักษาตัว [A]ผู้ชายจากกรุงเทพดูน่า[F#m]กลัวทุกคน
สาว[D]สาวในจังหวัดนี้ซื่อซื่อ[F#m]ตามไม่ทันพี่หรอก[E]หนา ไม่ได้มาเพื่อลวงใคร[A]ใช่ไหม

* เมือง[F#m]หลวงควันและฝุ่นมากมาย พี่สูดดม[D]เข้าไปร่างกายก็เป็นภูมิ[A]แพ้
[F#m]ผู้หญิงที่กรุงเทพก็อันตราย เพราะพวกเธอ[D]หลายใจ หัวใจพี่เองก็[E]แพ้

** ตั้งแต่มา[A]เจอเธอเท่านั้นช่าง[F#m]สุขใจเหลือเกิน ขอร้องให้[D]เธออย่าเมินช่วยรักษา[E]ใจ
พี่[A]จ๋าถ้าพูดจริงน้องก็[F#m]คงรับได้ [D]ถ้าไม่ได้มาหลอก [E]น้องก็เต็มใจจะ[A]รักกัน[F#m]
พี่ไม่[D]ได้มาหลอก รักของ[E]เราจะคงอยู่แสนนาน[A]

Instru
A | F#m x2

[A]ถ้าพี่หายดีแล้วอย่า[F#m]ทิ้งน้องไป [A]ถึงพี่หายจะขออยู่[F#m]ยาวให้ได้
พี่[D]รักในจังหวัดนี้รัก[F#m]ษากายใจให้ดี[E]ทั้งสองทาง

[A]แล้วผู้หญิงที่กรุงเทพ[F#m]จะว่าไง [A]เธอเหล่านั้นจิตใจสู้[F#m]น้องไม่ได้
เขา[D]สวยกันจังพี่จ๋า เพราะศัลย[F#m]กรรมหรอกหนาอย่าไปสน[E]ใจ ความงามจริงจริงต้องออก[A]จากข้างใน

( * , ** , * , ** )

Instru
A | F#m | D | E | A | F#m | D

[E]รักของเราจะคงอยู่[A]แสนนาน`},สาวนาสั่งแฟน:{key:`Dm`,chart:`Intro
Dm | Dm | Dm | Dm | Dm | Dm | Dm

หากมีเว[Dm]ลา มาเยี่ยมบ้านนา บ้างเน้อพี่เน้อ อย่ามัวไปเห่อ แสงไฟในเมืองมั่งคั่ง
อย่ามัวไปจ้อง ติดนักร้อง[Gm]คนดัง ทุ่มเงิน[Dm]เป็นตั้ง แล้วก็ยัง[Gm]ไม่ได้ตัว

ได้กินไข่[Dm]ดาว สดสดคาวคาว หอมหอมฟุ้งฟุ้ง อย่าลืมบ้านทุ่ง ที่กินผักบุ้งแกงคั่ว
เจอสาวงามทรง อย่าไปหลง[Gm]ตามัว ไปคว้า[Dm]มามั่ว ระวัง[C]ตัวหน่อย[F]หนา

เก็บเงิน[Dm]ได้เท่าไรแล้วพี่ ลุงมาป้ามี พ่อของพี่บ่นหา
เมื่อไหร่ พี่จะกลับ[Gm]บ้านนา ช่วยส่งข่าว[C]มา ล่วงหน้าจะ[Am]ได้ไหม

* หากพี่กลับ[Dm]มา ซื้อผ้าตาตา ฝากน้องบ้างเน้อ อย่าให้คอยเก้อ นะพี่อยากมีเสื้อใหม่
อย่าพาหญิงงาม กลับมาหยาม[Gm]น้ำใจ หากพา[Dm]มาได้ แต่อย่า[C]ให้สวย[F]เกิน

Instru
Dm | Dm | Dm | Dm | Dm | Dm | Dm

( * )

Outro
Dm F | Dm`},ตั๊กแตนผูกโบว์:{key:`Am`,chart:`Intro
Am F | Em Am x4
Am

* ตั๊กแตน[Am]โย่งโย่ [F]ผูกโบว์ทัดดอก[C]จำปา[Em] ตั๊กแตน[Am]โย่งโย่ [F]ผูกโบว์ทัดดอกจำ[C]ปา
หนุ่มๆ กระ[C]ชุ่มกระชวย โอ๊ย หนุ่มๆ กระชุ่มกระชวย นุ่งกางเกง[Am]ขาก๊วยแบกไหก็[Dm]สุรา

Instru
Am Dm | Am Dm

เช้าเซ[Am]เย็นเซ [F]จึงได้เป๋มา[C]เยี่ยมมา[Em]หา เห็นตอน[Am]ไม่เมา [F]บอกว่าเราไม่งามเลย[C]หนา
ไม่[C]เมาล่ะไม่เห็นมา แต่พอเมาเห็นเราโสภา
ชมว่า[C]สวย ตรงมาทัก ท่าทางตั้งศอกยังบอกน่ารัก นั่นเพราะหนักก็[Dm]สุรา

( * )

Instru
Am Dm | Am Dm

เห็นมา[Am]เป็นเมา [F]ที่ไม่เมานะ[C]ไปไหน[Em]หนา หรือตอน[Am]ไม่เมา [F]พี่มีสาวเจ้านั่งจะ[C]จ๋า
เริ่ม[C]เมาแล้วพี่ถึงมา ถูกใครเขาไล่ถึงมา
ทำเป็น[C]ซึ้ง เอนมาซบ เอ้า ซบก็ซบ เอ้า ซบก็ซบ ฮื้อ สลบคา[Dm]ตา

( * )

Outro
Am Dm | Am`}},un={เพราะมีรักจริง:{key:`Bbm`,chart:`Intro
Bbm | Fm | Bbm | Fm
Bbm | Fm | Gb | Ab | Ab

พี่เป็นแค่หนุ่ม[Bbm]เซอร์ๆแต่งตัวมอม[Fm]แมม ผมเผ้ารุง[Bbm]รังยุ่งเหยิง[Fm]ไปหมด
ดูไม่[Bbm]สะดุดต้อง[Fm]ตาสาวใด เธอ[Gb]ดันมาฉุดดึง[Ab]มือพี่ไว้
เนื้อตัว[Bbm]ก็เหม็นกลิ่นดิน[Fm]กลิ่นโคลน โถน้อง[Bbm]คนงามน่ารัก[Fm]จับใจ
จริงจัง[Gb]แค่ไหน [Ab]ที่เดินเข้ามา

แต่ยัง[Gb]ไงก็ขอบคุณที่[Ab]ชม้อยชายตา[Db]มองกัน แม่[Gb]จอมขวัญ แม่เยาวมาลย์ แม่นวลละ[Ab]ออ

* พี่ก็อยู่ของพี่[Bbm]เฉยๆหนูมาหา[Fm]พี่เอง พี่ก็นั่งของพี่[Bbm]เฉยๆหนูมารัก[Fm]พี่เอง
น้องสาวดูท่าไม่[Bbm]เฉยถ้าไม่รัก[Fm]พี่จริง อย่าหลอก[Gb]ให้รักให้หลงแล้วลาจากกัน[Ab]ได้ไหม
(เพราะพี่รักใครพี่รักจริง)

Instru
Bbm | Fm | Bbm | Fm | Bbm | Fm | Gb | Gb | Ab | Ab

( * , * )

Outro
Bbm | Fm | Bbm | Fm | Bbm | Fm | Gb | Gb | Ab | Ab | Bbm`},จั๊กกิ้มกับต๊กโต:{key:`A`,chart:`Intro
A | A E | Bm | Bm A
A | A | A | A | Bm | Bm | Bm | A

[A]วันนี้จะไปแอ่วเหนือกันนะ จะไปไหว้พระจะขึ้น[Bm]ไปบนดอย
เพื่อนๆต่างก็เฝ้ารอคอย อยากจะไปเที่ยวดอยสักสอง[A]สามวัน
[A]พอดีว่ามีเพื่อนอยู่เชียงใหม่ ก็เลยขอไปพักอยู่[Bm]บ้านมัน
พอไปถึงมันก็ยิ้มให้กัน แล้วบอกให้รีบตามมันขึ้นบ้าน[A]ไปก่อน

* จู่ๆมัน[D]ก็หันมายิ้ม แล้วบอกว่ามีจั๊กกิ้ม[E]กับต๊กโตอยู่ในห้อง[A]นอน
ไอ้เราก็[F#m]ไม่รู้มา[Bm]ก่อน ว่าที่อยู่ในห้องนอนนะมัน[E]คืออะไร
เพื่อนมัน[D]ก็บอกเอาไว้อย่างนี้ แล้วก็[E]เดินหนีออกจากห้อง[A]ไป
เพื่อนมัน[F#m]ออกไปไม่ทัน[Bm]ไร ไม่รู้ว่าเสียงอะ[E]ไร อ่ะ ตุ๊กตุ๊ก [A]ตุ๊กแก

** จั๊กกิ้มก็คือ[A]จิ้งจกส่วนต๊กโตก็คือตุ๊กแก โตมาจนจะ[D]แก่เพิ่งรู้ตุ๊กแก[E]ก็คือต๊ก[A]โต
จั๊กกิ้มก็คือ[A]จิ้งจกส่วนต๊กโตก็คือตุ๊กแก โตมาจนจะ[D]แก่เพิ่งรู้ตุ๊กแก[E]ก็คือต๊ก[A]โต

Instru
A | A | A | A | Bm | Bm | Bm | A

( * , ** )

Instru
A | A | A | A

กลัวก็[D]กลัวแต่ไม่รู้[E]ทำไง ก็เลยหลับไปจนถึง[F#m]เช้าเลย เกิดมาก็[Bm]ไม่เคย จิ้งจกตุ๊กแกเต็มเลยน่ากลัว[E]แต่ก็ขำ
ได้ไปขึ้นดอยได้ไป[D]ไหว้พระ ได้รู้คำ[E]เมืองด้วยนะ รู้มาตั้ง[F#m]สองคำ นึกๆไป[Bm]แล้วมันก็ขำ ไอ้ที่ว่าสองคำคือจั๊ก[E]กิ้มกับต๊ก[A]โต

จั๊กกิ้มก็คือ[A]จิ้งจกส่วนต๊กโตก็คือตุ๊กแก โตมาจนจะ[D]แก่เพิ่งรู้ตุ๊กแก[E]ก็คือต๊ก[A]โต
ต๊กโตก็คือ[A]จิ้งจก เฮ้ย! ต๊กโตก็คือตุ๊กแก เฮ้ย! ถูกแล้ว! เพิ่งรู้ตุ๊กแก[D]ก็คือ[E]ต๊ก[A]โต

( ** )`},ผู้ชายในฝัน:{key:`F`,chart:`Intro
F x8

ตั้งแต่[F]เป็นสาวเต็มกาย หาผู้ชาย[Gm]ถูกใจไม่มี เมื่อคืน[C]ฝันดี[F]น่าตบ ฝันๆ[Dm]ว่าพบผู้ชายยอด[Am]ดี
[Dm]พาไปเที่ยวดู[F]หนัง พา[Dm]ไปนั่งจู๋[Gm]จี๋ [C]แล้วพาไป[F]เที่ยวชมสวน เด็ดดอกลำดวนส่งให้ด้วยซิ
เสียบหูให้ตั้งหลายหน เสียบหล่นเสียบหล่นตั้งห้า[Dm]หกที ต๊กใจตื่น[F]ตอนตีสี่ แหม[Dm]เสียดายจัง
เฮ้อเสียดายจัง

Instru
F x8

* ตีห้าไม่[F]ถึงก็จวน คิดทบทวน[Gm]เรื่องฝันชั้นดี ผู้ชาย[C]อะไร[F]น่าหยิก กระซี้[Dm]กระซิกน่ารักน่า[Am]ตี
[Dm]เพียรมาออดออ[F]เซาะ คำ[Dm]เสนาะมาก[Gm]มี [C]ฝันว่าคิด[F]อยู่หวำหวาม ถ้าถูกลวนลามจะทำไงดี
ความคิดพอหยุดลงปั๊บ หมุบหมับหนุบหนับ เขาจับ[Dm]เขาจี๋
ต๊กใจตื่น[F]มาเสียนี่ [Dm]แหมเสียดายจัง เฮ้อเสียดายจัง

Instru
F x8

( * )

Outro
F | F | F | C | F`},หนูไม่รู้:{key:`Em`,chart:`Intro
Em | G | G | Em | G | D | G | Em

* ขอโทษที โทษ[Em]ที โทษที ที่ไป[G]สีคนมีเจ้า[Em]ของ
ขอโทษที เกือบ[Em]จะตีตราจอง เขา[G]ป่าวร้อง ว่าเขา[Em]โสดซิงซิง[Am] [D]
หนูไม่[G]รู้ ว่ามี[D]แฟน เห็นมาด[Em]แมนสุดเฉียบเนี้ยบนิ้ง หนูไม่[G]รู้ จริง[D]จริง ว่าเขามียอดหญิงคอย[Em]หวง

** ขอโทษที โทษ[Em]ที โทษที ที่ไป[G]สีคนมีคู่[Em]ควง
ขอโทษที ที่ไป[Em]ชอบของหวง ถ้าไม่[G]ท้วงเห็นจะ[Em]แย่แน่เรา[Am] [D]
หนูไม่[G]รู้ ว่าแฟน[D]มี เห็นหล่อ[Em]ดีหนูก็เลยชอบเขา หนูไม่[G]รู้ เพราะหู[D]เบา เขาบอกเขาชอบหนูคน[Em]เดียว
หนูไม่[G]รู้ ว่าแฟน[D]มี เห็นหล่อ[Em]ดีหนูก็เลยชอบเขา หนูไม่[G]รู้ เพราะหู[D]เบา เขาบอกเขามีหนูคน[Em]เดียว

Instru
Em | G | G | Em | G | D | G | Em

( * , ** )

Outro
Em | G | G | Em
( Fade Out )
ก็หนูไม่รู้ ก็หนูไม่รู้ ก็หนูไม่รู้`},กระแซะเข้ามาซิ:{key:`Dm`,chart:`Intro
Bb | C | Dm | Dm x2

* เขยิบๆๆๆ [Dm]เข้ามาซิ กระแซะๆๆๆ [C]เข้ามาซิ เขยิบๆๆๆ [Dm]เข้ามาซิ กระแซะๆๆๆ [C]เข้ามาซิ

Instru
Bb | C | Dm | Dm | F | F | F | F

[Dm]หากว่าคุณรัก ปัก[C]ดวงใจปอง แต่คุณ[Bb]มั่วนั่งมองฉันก็[A]ขอติ
[Dm]ใกล้เข้ามานิด ติด[C]เข้ามาสิ ถ้าจะ[Bb]ริรักสาวต้อง[A]กล้าไว้
[Dm]ลูกกะท้อนหนา ถ้า[C]จะให้หวาน ค่อยๆ[Bb]ทุบรับประทานหวานขึ้น[A]มาได้
[Dm]หากว่าชอบฉัน หมั่น[C]มาเอาใจ จะไป[Bb]ไหนลูกไก่ใน[A]กำมือ

( * )

Instru
Bb | C | Dm | Dm | F | F | F | F

[Dm]มาดก็น่าลุ้น หุ่น[C]ก็เจ๋งแจ๋ว เชื่องดั่ง[Bb]แมวง่วงนอนใน[A]กุฏิ
[Dm]ให้คนมือแปร ขูด[C]มะพร้าวนิด บีบกะ[Bb]ทิเมื่อไหร่จะได้[A]มัน
[Dm]ก็ตัวรักเขา เฝ้า[C]แต่มองตา ห่างตั้ง[Bb]วาสองวาโถยัง[A]ขาสั้น
[Dm]เกิดมาเป็นชาย หาก[C]ว่าอายกัน อีกกี่[Bb]วันจะได้ เจาะ[A]ไข่แดง

( * )

Outro
F | F | F | F
Dm
( Fade Out )`},ปี้จนป่น:{key:`Am`,chart:`Tune down 1/2 tone to Eb

Intro
F | C | G | Am x2
Am | Am | G | G x2

[Am]แค่เธอเดินเข้ามา ก็ทำให้ใจของฉันละลาย มันละ[G]ลาย ละลาย อยากจะกลืนกินเธอทั้งตัว
[Am]เธอไม่ได้มากับใครใช่ไหม หรือว่ายังไงเธอชอบอะไร บอกฉัน[G]นะฉันจะหาให้เธอ
[Am]ฉันไม่ได้รวยเหมือนใครหรอก ไม่ได้มีเหมือนใครหรอก
[G]แค่อยากจะบอกว่า คนอย่างฉันน่ะมันมีแต่รักจริง
[Am]จะไม่มีวันมาทอด[G]มาทิ้ง ให้เธอต้องไป[Am]นั่งเสียใจ

* ถึงหน้าตาไม่[F]ดีแต่ฉันก็มี[C]หัวใจ หัวใจของฉัน[G]ให้เธอไปจน[Am]หมด
ในชีวิตตอน[F]นี้มีเพียงแค่เธอ[C]เท่านั้น โปรดอย่าทิ้ง[G]ขว้างกัน ทำให้หัวใจฉัน[Am]ปี้ป่น

Instru
Am | Am | G | G

** [Am]ได้มาเจอกับเธอในวันที่ ฉันไม่เหลืออะไร เธอจะรับ[G]ได้ไหมในวันที่ฉัน ไม่มีไรเหลือ
[Am]เศรษฐกิจไม่ดี[G]บ้านพี่นั้นอยู่[Am]ลำบาก ข้าวยาก[G]หมากแพงเงินทองไม่[Am]พอใช้
เธอมองกันที่[G]ภายนอก หรือมองกันที่[Am]ภายใน โปรดมองกันที่[G]ใจมองให้ถึง[Am]ข้างใน

( * )

Instru
Am x4
Am | Am | Am | C | C | Am | Am | Am | Am

[Am]แค่ฉันเดินเข้ามาก็พอจะรู้ว่าเธอน่ะมอง เธอน่ะ[G]มอง เธอมอง มองฉันจ้องฉันตาเป็นมัน
[Am]ฉันไม่ได้มากับใครทั้งนั้น ฉันมาคนเดียวฉันมาเอามัน อ่า แค่[G]อยากจะดื่มให้ลืมคนที่ทิ้งไป
[Am]ก็ไม่ได้รวยเหมือนใคร ก็ไม่ได้มีเหมือนใครหรอก แค่อยากจะ[G]บอกว่าคนอย่างฉันน่ะ มันมีแต่รักจริง
[Am]และไม่มีวันจะทอด[G]จะทิ้ง ให้ใครต้องไป[Am]นั่งเสียใจ

( * )

Instru
Am | Am | G | G

( ** , * , * )

Outro
Am | Am | G | G x2
Am`},ดึงดัน:{key:`E`,chart:`Intro
E | G#m | C#m B | A

[E]ฉันก็รักเธอมาตั้งนานแล้ว แ[G#m]ละก็รักเธอมากจนล้นใจ
[C#m]เธอทำไมไยเธอไม่เคยแลไม่เคย[A]มอง
[E]และเธอรักก็เพียงแค่แต่เขา เราก็[G#m]ต้องทำความเข้าใจเอา
[C#m]เพราะรักฉันนั้นไม่ใช่รักเรา เธอ[A]รักเข[B]า

[A]ฉันเสียน้ำ[C#m]ตาให้เธอมากแค่ไหน ทำได้[F#m]เพียงแค่[G#m]ทำใจ ความรัก[A]ฉันหลุดลอยไปสุดสาย[B]ตา

โอ้ใจ[E]เอ๋ยทำไมหัวใจไม่หลาบจำ ดึงดัน[G#m]จะรักเธออยู่
ทั้งที่[C#m]รู้ว่าเขาไม่ใช่ แต่ยังจะรักเขาหมดใจ ปล่อยเขาทำ[A]ร้ายย้ำๆ ซ้ำๆ เดิม[B]อยู่
โอ้ใจ[E]เอ๋ยทำไมรักใครช่างง่ายดาย ใจ[G#m]ง่ายเกินไปไหมเธอ โอ้ใจ[C#m]เอ๋ย โอ้ใจ[A]เอ๋ย ทำไม[B]เจ็บไม่[E]จำ

Instru
C | D

[G]เพราะเธอรักก็เพียงแค่แต่เขา เราก็[Bm]ต้องทำความเข้าใจเอา
[Em]เพราะรักฉันนั้นไม่ใช่รักเรา เธอ[C]รักเข[D]า

[C]ฉันเสียน้ำ[Em]ตาให้เธอมากแค่ไหน ทำได้[Am]เพียงแค่[Bm]ทำใจ ความรัก[C]ฉันหลุดลอยไปสุดสาย[D]ตา

* โอ้ใจ[G]เอ๋ยทำไมหัวใจไม่หลาบจำ ดึงดัน[Bm]จะรักเธออยู่
ทั้งที่[Em]รู้ว่าเขาไม่ใช่ แต่ยังจะรักเขาหมดใจ ปล่อยเขาทำ[C]ร้ายย้ำๆ ซ้ำๆ เดิม[D]อยู่
โอ้ใจ[G]เอ๋ยทำไมรักใครช่างง่ายดาย ใจ[Bm]ง่ายเกินไปไหมเธอ โอ้ใจ[Em]เอ๋ย โอ้ใจ[C]เอ๋ย ทำไม[D]เจ็บไม่จำ

[Am]เจ็บยังไงก็[Bm]รักเธอ ช้ำยังไง[C]ก็รักเธอ ใครจะพูดยังไงก็รักเธอ ก็[D]รัก

Instru
C | Bm | Em | G | C | Bm | Am | D

( * )

[Am]โอ้ ใจ[D]เอ๋ย ทำไมเจ็บไม่จำ

Outro
G | Bm | C D | G`},"หนุ่มบาว - สาวปาน":{key:`A`,chart:`Intro
F#m | E | F#m | E
F#m | F#m | A | A | Bm | Bm | E | E

กรีด[A]ยางอยู่ใต้ไม่ปลอดภัย มาขับวินมอเตอร์ไซค์[E]อยู่ใน กท[F#m]ม.
ไอ้ไข่[D]นุ้ยลูกทักษิณ[A]รูปหล่อ ไม่ชอบเพลงฮาร์ดคอร์ [Bm]ชอบเพลงคารา[E]บาว
ได้[A]แฟนเป็นเด็กแนวสายเดี่ยว แต่อยู่กันเดี๋ยวเดียวก็ออก[E]ลายน้ำ[F#m]เน่า
บอกอยู่กัน[D]ไปก็อดตาย[A]เปล่าๆ เบื่อแล้วคาราบาว[E]อยากจะโมเดิร์น[A]ด๊อก
คน[D]จนก็เลยไม่[A]ยิ่งใหญ่ น้ำ[E]ตาตกในรัก[F#m]มาสุดราง สัญ[D]ญาหน้าฝนมัน[A]เก่า หัวควายต้อง[E]เศร้า สาวเจ้าล้าง[A]บาง

Instru
F#m | F#m | A | A | Bm | Bm | E | E

สาว[A]จันทร์น้องนางจากบ้านนา มาเสี่ยงดวงชะตาเพื่อ[E]จะเจอโชค[F#m]ดี
จบ ม.[D]3 ยังไม่ข้าม [A]ม.4 เลือกอาชีพสตรี[Bm]ขายบริ[E]การ
เป็น[A]บ้านเล็กของเสี่ยใหญ่ เสี่ยไม่เข้าใจทำไม[E]ลื้อชอบเพลง[F#m]ปาน
มันด่าผู้[D]ชายหลายใจ[A]ทั้งวัน เสี่ยชักรำคาญ [E]เลิกกันดีก[A]ว่า
ผู้[D]หญิงทุกคนเอา[A]แต่ใจ น้ำ[E]ตาตกใน ตบ[F#m]มือข้างเดียว เรื่อง[D]ง่ายๆที่ผู้ชาย[A]ไม่รู้ แต่ผู้หญิง[E]เขารู้ ผู้ชายไม่[A]เกี่ยว

* ความเหงาเป็น[F#m]ขั้วบวกขั้วลบ หนุ่มสาวได้มา[D]พบกันใน[E]คืนร้าว[A]ราน
คนเหงา[F#m]ย่อมเข้าใจคนเหงา เมื่อสายตา[D]เศร้าๆ ส่ง[E]ไปทักทาย[A]กัน
หนุ่มขอเพลง[F#m]บาวสาวก็ขอเพลง[Bm]ปาน หนุ่มร้องเพลง[F#m]บาวสาวก็ร้องเพลง[Bm]ปาน
ดอกรักพลิ[E]บาน ณ ตะวัน[A]แดง

Instru
F#m | F#m | A | A | F#m | F#m | E | E

( * )

หนุ่ม[A]สาวสานความสัมพันธ์ ย้ายไปอยู่ด้วยกันอย่าง[E]เข้าอกเข้า[F#m]ใจ
เปิดเพลง[D]ปานฟังด้วยกัน[A]ตอนบ่าย กลับจากวินมอไซค์ [Bm]ก็เปิดคารา[E]บาว
สอง[A]แรงร่วมด้วยช่วยกัน หวังว่าอีกไม่นานมัน[E]ต้องดีกว่า[F#m]เก่า
เปลี่ยนสวรรค์[D]บนดินให้[A]เป็นดาว ว่าจะเปิดร้านเหล้า [E]ชื่อว่าร้านบาว[A]ปาน

** หนุ่ม[D]บาวสาว[A]ปาน หนุ่ม[E]บาวกับสาว[F#m]ปาน สอง[D]กายหัวใจเดียว[A]กัน รวมสร้างตำ[E]นานรักทร[A]หด

( ** )`},ไอติม:{key:`G#m`,chart:`Intro
G#m

[G#m]Hello, ฝรั่งมังค่า อะละปัลก้า เรามาปาร์ตี้ Let's go, are you ready? ตุ๊กตาบาร์บี้ มาดากัสการ์
กุญแจห้องหนูหายก็เลยต้องไปนอนห้องพี่ อยากมีคืนดี ๆ ได้ไหม baby, ชิกาแด๊ปโย่ว

* [G#m]ไอติมแท่งใหญ่ ๆ รสชาติไข่ skibidi Scooby-Doo ขี้ skibidi ขี้จะไหล
บังตกบันไดเลยไม่ได้ขายโรตี อยากมีรักดี ๆ ก็ต้องคง One Love

** [G#m]แท่นแท้แด๊น แท่นแท้แด๊น แท่นแท้แด๊น แท้แด๊น แท้แด๊น แท่นแท้แด๊น แท่นแท้แด๊น (ชัดเจนพี่หลวง)
แท่น แท่นแท้แด๊น แท่นแท้แด๊น (ชัดเจนเณรนุ้ย) แท่น แท่นแท้แด๊น แท่นแท้แด๊น (ชัดเจนอีนุ้ย)
แท่น แท่นแท้แด๊น แท่นแท้แด๊น (สาดไปสมาชิก)

[G#m]นายจ๋ะนายจ๋า วันนี้ไม่มีโรตี มีแต่เอแคลร์ อยากลองชิมไหมคนดี
กินแล้วมีพลัง ปึ๋งปั๋งขึ้นทันที เอแคลร์สอดไส้มาซาลา กินแล้วขี้ทันควัน

( * , ** )

[G#m]ประนมมือ รับพรนะทุกคน
แมว วันนะแมว วันนะแมว วันนะแมว แมว วันนะแมว วันนะแมว วันนะแมว
ถ้ามีคนถามว่า "วันนี้วันอะไร?" บอกไปเลยว่า One Love

( * , ** )

Instru
G#m x4

[G#m]มาซาลา มานีมา รักหนุ่ยดี ไอ้แว่นมึงมานี่มา ไม่มีรสดี มีแต่ไอติมพี่อ่ะ มาดูที่ห้อง เดี๋ยวอมไอติมให้อ่ะ

( * )

[G#m]มูเตลู หางูลงรู เห็ดหูหนูเอามาให้กู โอม โอม โอม โอม
จะอมไหมจ๊ะ จะอ๊ะไหมโอม (มาซาลา เพี้ยง) เฮ้ย เร่งเครื่องเต็มกำลัง
สก๊อก สก๊อก สก๊อก สก๊อก สก๊อก สก๊อก สก๊อก Dop, dop, dop, dop Yes, yes, yes, yes
เห้ย เห้ยเห้ยเห้ยเห้ยเห้ยเห้ยเห้ย เห้ยเห้ยเห้ยเห้ยเห้ยเห้ยเห้ย กำคลัตช์ด่วนเลยวัยรุ่น
เดี๋ยวรถมึงโดด โดด โดดติดง ติดง ดิโดด โดดติดง ติดง ดิโดด ติดง ดิโดด เดี๋ยวรถมึงโดด

( * , * )`},ชวนน้องแต่งงาน:{key:`Am`,chart:`Intro
Am x4
G Em | Am | Em C | Am

ทำไมน้องไม่แต่ง[Am]งาน จะอยู่อีกนานเท่าไหร่
จะครองโสดความสาว ให้หนาว[C]ใจ ไว้คอย[G]ใครเล่า[Am]หนา
ประเดี๋ยวก็แก่[Am]เกินกาล เหมือนเรือขึ้นคานเกยท่า
ใครจะมาเมียงมอง และหมาย[C]ตา ตอนวัย[G]ชราหย่อน[Am]ยาน

* แต่งงานเถิด[C]น้อง อย่ามัวแต่มองข้าม[Am]ผ่าน
เดี๋ยวตายไปยม[F]บาล ไม่สง[Dm]สาร อดขึ้นสวรรค์ เลย[E]หนอ

** ทำไมน้องไม่แต่ง[Am]งาน หรือเธอต้องการคนหล่อ
รูปร่างของพี่ ก็[C]ดีพอ มาเถิด[G]หนอ มาแต่ง[Am]งานกัน

Instru
Am x4
G Em | Am | Em C | Am

( * , ** )

Outro
Am | Am | Em C | Am`},"30 ยังแจ๋ว":{key:`Bb`,chart:`Intro
Bb | Bb | Bb | Bb

พอทราบอายุ[Gm]ขวัญตา น้องเอยพี่[Eb]มานั่งทำตาปริบ [Bb]ปริบ
น้องอายุ[Gm]สามสิบ สาม[F]สิบทำไม[Cm]ยังสวย
ยังเต่ง ยังตึง [Gm]ตึงตัง น้องเอยขาว[Eb]จัง ขาวดังอา[Bb]ม่วย
ยิ้มก็หวาน[Gm]เสียด้วย ปลา[F]ป่วยยังมอง[Bb]ตาแป๋ว

* โถใครจะ[Eb]เชื่อ ว่าแม่บุญเหลืออายุ[Bb]มากแล้ว
สามสิบ[Cm]ยังแจ๋ว [Eb]แจ๋วเสียจน[Gm]น่าจีบ[F]

** โอ้แม่มะพร้าว[Gm]เนื้อตัน น้องเอยมา[Eb]มันเอาเมื่อตอนสาม[Bb]สิบ
โอ๊ยแม่แก้ม[Gm]สองหยิบ สาม[F]สิบดูซิยัง[Bb]สวย

Instru
Bb | Bb | Bb | Bb

( * , ** )

Outro
Bb | Bb | Bb | Bb`},ปูไข่ไก่หลง:{key:`A#m`,chart:`Intro
C# | A#m | G# | G# | A#m

ช่างเถอะคน[A#m]งาม ขอปล่อยตามตามวาส[C#]นา พี่ไม่มีปริญ[A#m]ญา ขวัญตามองหน้าทำ[G#]เมิน
ลืมได้[A#m]ลืมไป [C#]ลืมไปลืมได้[Fm]ก็เชิญ พี่[A#m]จนคนไร้[C#]เงิน เดินย่ำ[G#]ต๊อกน้องบอก[Fm]ว่าโซ[A#m]

Instru
A#m | A#m | C# A#m | D#m Fm | A#m

กอดกับคน[A#m]จน หน้ามนเจ้าบ่นว่า[C#]เหม็น กอดคนดีขี่[A#m]เบนซ์ เนื้อเย็นใจเต้นตา[G#]โต
ชื่นอก[A#m]ชื่นใจ [C#]ชื่นใจหละผัวใหม่[Fm]เป็นโก๋ ตก[A#m]เย็นนั่งเบนซ์[C#]โชว์ โก้อย่าง[G#]นี้ถึงลืม[Fm]พี่ชาว[A#m]นา

Instru
A#m | A#m | C# A#m | D#m Fm | A#m

แม่ปูไข่ไก่[A#m]หลง น้องคงมีไข่เต็ม[C#]ท้อง ว่ายไปตามลำ[A#m]คลอง น้ำนองลอยล่องธา[G#]รา
ไข่ก็[A#m]เต็มตัว [C#]เต็มตัวละผัวก็[Fm]ไม่มา น่า[A#m]อายและขาย[C#]หน้า แม่ปู[G#]จ๋าเป็นดารา[Fm]กลางแปลง[A#m]

Instru
A#m | A#m | C# A#m | D#m Fm | A#m

สิ้นสุดกัน[A#m]ที น้องมีผัวใหม่ไป[C#]นาน แม่ดอกท้อกอ[A#m]หวาน ให้ทานเกื้อหนุนบุญ[G#]แรง
แม่นาย[A#m]ไก่หลง [C#]จากดงหวังจะ[Fm]ส่องแสง ถูก[A#m]กินจนสิ้น[C#]แรง แสงเลย[G#]น้อย นอนตาม[Fm]ซอยโทรม[A#m]โทรม

Outro
C# | Fm | A#m`}},dn={key:`G`,chart:`Intro
G | G | D | D | Em | Em | C | C

* ก็[G]ฉัน..[D]คือ..[Em]เมียน้อย..[C]ของเธอ
ส่วน[G]เขา..คือ[D]ตัวจริง ส่วน[Em]เราแค่ตัวปลอม สุดท้าย[C]ก็ต้องยอมจำนน

โอ้แม่ดอกลำ[G]ดวนเจ้าไม่หวนกลับคืน กว่าเราจะรัก[D]กันในวันวานไม่อาจลืม
น้องเป็นถ่านไฟ[Em]เก่าแต่เขาเป็นไฟในกองฟืน ปากเจ้าบอกว่าคิดถึง[C]เขา แต่มาหาเราแค่บางคืน
แล้วพี่ก็ทิ้งน้อง[G]ไปถึงน้องเป็นควายก็มีน้ำตา เพราะรักพี่จนสุด[D]ใจและสุดเสียดายตลอดมา
วาสนาน้องมี[Em]น้อยแต่ให้เต็มร้อยตลอดมา พี่ทิ้งให้น้องคอย[C]เป็นเมียน้อยตลอดเวลา
เจ้ามีรัก[G]ใหม่แต่ยังไม่ลืมรักเก่า คำว่ารักๆ[D]รักเก่า เอ็งจำได้หรือเปล่า
กว่าเราจะรัก[Em]กัน ไอ้คำๆนั้นพี่จำได้แม่น เจ้าเองปล่อยมือพี่ [C]หรือเป็นเพราะพี่จับไว้ไม่แน่น

( * )

Instru
G | G | D | D | Em | Em | C | C x2

( * )

[G]ฉันได้แค่ตัวเขาได้ทั้งใจ เขาได้เธอไปฉันได้แค่กลัว หน้ามืดตามัว เพราะกลัวเสียเธอไป
[G]ฉันได้แค่มองเขาได้ทั้งใจ เข[D]าได้คู่ครอง ส่วนฉันเป็นควาย
[Em]ที่เสียเธอไป เพราะเธอไปรักควายอีก[C]ตัว

( * )`},fn={key:`Dm`,chart:`Intro
Dm | Dm x2
Dm | A
Dm x8

ยาย[Dm]แล่มอีตอนสาวสาว ผิวขาวตาคมสมใจ ฉันจะเล่ากล่าวตอนย้อนไป อายุแกได้[Gm]วัยจ๊าบพอ[A]ดี
พอ[Dm]ทุ่มตรงแต่งองค์เยื้องกราย ชักแถวเรียงราย หมายไปดูของดี
ลมหนาวก็พัดมายามราตรี ยาย[A]แล่มโสภี ก็ออกมาที่แท่น[Dm]รำ

[Dm]ชีวิตยายแล่มนั้นหนา ต้องพึ่งพาเสียงเพลงย้อมนำ
ฟังแกเล่าความหลังยัง[Gm]จำ แกสู้ทนทำเก็บงำมา[A]หลายปี
ทุก[Dm]คืนต้องมายืนละเลง ร่ายรำทำเพลงด้วยจังหวะดีดี
ยักย้ายส่ายเอวก็มี ซ้าย[A]ทีขวาที จะคืนละกี่กะ[Dm]ตังค์

[Dm]โอย ......

Instru
Dm | Dm | Dm | Dm | Gm | Gm | Gm | Gm | A | A | A | A
A | A | A | A

* บัด[Dm]นี้ยายแล่มแก่เหลา ผมยาวสีขาวเก่าจัง หมดเรี่ยวแรงเฝ้ารัง มีลูกคอย[Gm]นั่งพัดวีเอา[A]ใจ
เป็น[Dm]อาชีพที่ต้องใช้การโชว์ ตั้งแต่เราโตยังหาดูกันไม่ได้
มาดัดแปลงกันแจ๋วแหววสะใจ ถ้าจะดู[A]ก็ไปที่พัทยาพัฒน์[Dm]พงษ์

Instru
Dm | Dm | Dm | Dm | Gm | Gm | Gm | Gm
Dm | Dm | Dm | Dm | A | A | A | A | A | A | A | A

( * )

Outro
Dm x8
Dm C Bb A | Dm`},pn={หมากัด:{key:`Bbm`,chart:`Intro
Ab | Ab | Ab | Ab | Eb | Ab | Ab | Ab | Ab | Eb | Cm | Fm

* โอ้มาเถิด[Fm]หนา กระไร[Bbm]แม่มา โอ้มาเถิด[Fm]หนา กระไร[Bbm]แม่มา เร็วเร็ว[Ab]อย่าช้า เลยนะแม่หน้านวล[Bbm]ใย
คนไหนถ้านึก[Ab]สนุก ลุกขึ้นขยับ ขยับ ขยับ ขยับขยับเข้ามา[Bbm]ไวไว

[Bbm]ตั้งวงกันไว้[Ab]ตรงหน้า จะให้เอกชัยลาไป[Bbm]หรืออย่างไร
ผมมาหลายคน กับนักดนตรีเพื่อน[Ab]บ้าน แฟนแฟนอย่านึกรำคาญ กันเลย[Bbm]สายใจ
พี่มายืน[Ab]รออยู่ที่ข้างรั้ว เลยให้เพื่อนมัน[Bbm]โผล่หัว ไปดูข้างใน
จงเข้า[Ab]ไปดูว่าเขาอยู่หรือเปล่า ถ้าได้ยินหมาเห่า ให้รีบออก[Bbm]มาไวไว
น้องสาวจ๋า[Ab]ดูหมาให้พี่ด้วย อย่าปล่อยให้หมามันกัด ขา ของพี่ได้ ของพี่ได้
อีเขียวก็แง่งหรือว่าอีแดงก็[Bbm]รีบ พี่เลยเอาไม้ทิ่ม ตา [Ab]หมามันไป หมามันไป
แหมหมาของเธอ มันช่างดุเสียจริงด้วย มันชอบกัดแต่ปลาย ขา ของพวก[Bbm]ผู้ชาย พวก[Ab]ผู้ชาย
พี่ก็ซวยเอ๋ย เพื่อนก็ซวย ต่างถูกหมากัด ป่วย จนเดินไม่ไหว จนเดินไม่ไหว
สงสารเพื่อนมันป่วย มันยืนเอามือกุม ขา บอกว่าแทบเป็นไข้

( * )

บ้านพี่นั้นอยู่[Bbm]สุพรรณ บ้านจอมขวัญอยู่[Ab]เมืองเพชร บ้านพี่นั้นอยู่สุพรรณ บ้านจอมขวัญอยู่เมืองเพชร
แล้วพี่อุตส่าห์มา เยี่ยม เธอรู้ไหม เธอรู้ไหม
อุตส่าห์มาเยี่ยม พี่มาจากราชบุรีแล้วอยากจะมาดู หน้า ว่าใหญ่แค่ไหน ว่าใหญ่แค่ไหน
พี่มาเยี่ยมเยือน จนถึงเรือนถึงบ้าน น้องสาวอย่านึกรำคาญพี่เอกชัย
ตั้งแต่วันนั้นตัวฉันก็เลยเข็ด ก็เลยไม่ดอดไป เยี่ยม เธออีก[Bbm]ต่อไป

( * , * )`},รักสาวนครสวรรค์:{key:`Dm`,chart:`Intro
Dm x5

คิดถึงที่[F]รักปาก[Dm]น้ำโพ ที่เคยชวน[F]โชว์ ที่ท่าตะโกตอนงานสงกรานต์
จากไปไกล[F]โพ้น ยังคิดถึง[Dm]คนนครสวรรค์ ศูนย์กลาง ปิง วัง ยม [F]น่าน รวมกระแสธาร ประสานใจคน
พี่คนอี[F]สานถิ่น[Dm]ฐานไกล ได้เจอะจอม[F]ใจ สาวปากน้ำโพ โอ้เหมือนต้องมนต์
หวั่นๆไหว[F]ๆ ว่าเอ๋ยหัวใจ รัก[Dm]นางมากล้น ใฝ่ฝันต้อง[F]การหน้ามล [C]เป็นคู่ชี[Dm]วันเป็นขวัญชีวี

* [Dm]เรารักกันมา หากนับเวลาก็ย่างเข้ามาถึงปีที่สี่
ปรึกษากันว่า เราจะหมายหมั้น แต่งกัน[Gm]ปลายปี หากเป็นไป[Dm]ตามนี้ พี่คงได้เป็นเขย เมืองสี่[F]แคว

** รักและคิด[F]ถึง ปาก[Dm]น้ำโพ อยากกลับไป[F]โอ๋ ไปอ้อนไปออยสำออยเทคแคร์
อยู่ไกลกัน[F]แสน พี่คิดถึงแฟน สาว[Dm]เมืองสี่แคว วันไหนพี่พร้อม[F]แน่ๆ จะอ้อนพ่อแม่ ไปขอทันที...

Instru
F | Dm | F | F | F | Dm | F | Dm

( * , ** )

Outro
Dm x5`},คิดถึงบ้านเกิด:{key:`Bb`,chart:`Intro
Bb | Bb | Bb | Bb | Bb | Bb | Bb | Cm | F | F | F | Bb | Bb | Bb

สายลมโพก[Bb]พริ้ว โพกพริ้ว พัดปลิวละล่อง คิดถึงอู่ทอง ที่เคยนอน หัวใจไหว[Gm]หวั่น
จากมาหลาย[Bb]ปี จากที่ จัง[Gm]หวัดสุพรรณ จระเข้สามพัน ถิ่น[Cm]นั้น ฉัน[Dm]เคยอยู่มา
แดนดินถิ่น[Bb]นี้ ถิ่นนี้ มิมีต้อยต่ำ วัดโพธิธาราม ยัง[Gm]จำ สวยงามสง่า
หลวงปู่เปี้ยน[Bb]นี้ เป็นที่ สัก[Gm]การบูชา รู้จักกันทั่วหน้า หากว่าใคร ไปจระเข้สาม[Bb]พัน

วัดโพธิ[Gm]ธาราม ยังจำ[Bb]มองเห็น ตอนเด็กวิ่งเล่น ร่ม[Gm]เย็น วิ่งเล่นที่นั่น
หลวงปู่คุ้ม[Bb]ครอง ได้เป็นนัก[Gm]ร้องสุพรรณ อยากไปกราบท่าน ไปกราบ รูป[Cm]ปั้นอีก[Dm]ที

ขอพรอีก[Bb]ครั้ง ให้โด่งดัง เหมือน[Gm]เมื่อครั้งก่อน หลวงปู่ช่วย[Bb]วอน ขอพร ให้[Gm]ดังอีกที
ช่วยเสกคา[Bb]ถา ให้แฟนเมต[Gm]ตา ปราณี หลวงปู่ช่วยที ช่วยที ศิษย์วัดโพธิธา[Bb]ราม

Instru
Bb | Bb | Bb | Bb | Bb | Bb | Bb | Cm | F | F | F | Bb | Bb | Bb

( ซ้ำทั้งหมด )

Outro
Bb | Bb | Bb`},เมียห้อยคอยรัก:dn,เมียน้อยคอยรัก:dn,ชาละวัน:{key:`Bm`,chart:`Intro
Bm | Bm | Em | Bm
Bm | D | Em | A Bm | Bm | Bm

ชาละวัน[Bm]กุมภีร์ จระเข้แสนดีอยู่ในถ้ำธารา มีเมียหนึ่งคน นวลน้องหน้ามนคืนนี้ไม่มา
วันหนึ่งเช่นเคย ชาละวันจระเข้เล่นเสด็จน้ำมา เจอผู้หญิงอาบ[Em]น้ำ (เจอผู้หญิงอาบน้ำ)
อุดส่า [A]ดำต่ำ แ[Bm]ละไม่ได้นุ่งผ้า

ชาละวัน[Bm]ดีใจ ดำผุดดำว่ายดอดไปดอดมา ชาละวันดีใจ ดำผุดดำว่ายดอดไปดอดมา
ดอดเข้าไปก็เจอ[Em]เงี่ยง (ดอดเข้าไปก็เจอเงี่ยง) ชาละวันคอเอียง[A]กลับถ้ำธา[Bm]รา

ถ้ำของชาละ[Bm]วัน ติดแอร์คอนดิชันจากอเมริกา ตู้เย็นวิดีโอ เอาไว้ดูโชว์ในยามชรา
เสียงเมียเหมือนเสียง[Em]หมา (เสียงเมียเหมือนเสียงหมา) เสียงพ่อตา[A]เหมือนเสียง[Bm]เหี้ย
ฆ่าพ่อตาเสียให้ตาย แล้วเอาแม่ยาย ทำเมีย

Instru
Bm | D | Em | A Bm | Bm | Bm

โยธาคน[Bm]จน นวลน้องหน้ามนอย่าได้ซอรี่ โยธาคนจน นวลน้องหน้ามนอย่าได้ซอรี่
กว่าจะได้เป็นนาย[Em]ช่าง เหว่อท่วมกาละมัง[A]นายช่างก็ยัง[Bm]มี

หนุมานชาญ[Bm]สมร เมื่อก่อนไว้งอนตอนนี้ไว้เปีย หนุมานชาญสมร เมื่อก่อนไว้งอนตอนนี้ไว้เปีย
พอถึงเมื่อยาม[Em]ดึก (พอถึงเมื่อยามดึก) หนุมานนึกคึก[A]อยากดูดนม[Bm]เมีย

ต้นละมาต้น[Bm]ต้อง ตีหนึ่งตีสองปลุกน้องมาดัน ต้นละมาต้นต้อง ตีหนึ่งตีสองปลุกน้องมาดัน
[Em]ดันล่ะมาดันเปรี้ยว ดันล่ะมาดันเปรี้ยว ถึงน้องปวดเยี่ยว[A]พี่ก็จะ[Bm]ดัน

Instru
Bm | D | Em | A Bm | Bm | Bm

จุดเทียนเวียน[Bm]วน เรามาหลายคนเอ่ยวนเวียน จุดเทียนเวียนวน เรามาหลายคนเอ่ยวนเวียน
หมุนปรับสลับ[Em]เปลี่ยน เรามาจุดเทียน[A]เวียนเอ๋ยเวียน[Bm]วน

จุดเทียนเวียน[Bm]ไขว้ ผู้หญิงนอนใกล้ผู้ชายนอนกรน จุดเทียนเวียนไขว้ ผู้หญิงนอนใกล้ผู้ชายนอนกรน
ผู้หญิงเค้าทำเห[Em]ร็ด (ผู้หญิงเค้าทำเหร็ด) ผู้ชายเค้าติด[A]เครื่องยน[Bm]ต์

อาบน้ำที่สง[Bm]ขลา แว๊บไปผลัดผ้าที่ปากพนัง อาบน้ำที่สงขลา แว๊บไปผลัดผ้าที่ปากพนัง
ทาแป้งให้หน้า[Em]ขาว (ทาแป้งให้หน้าขาว) แล้วไปชัก[A]ว่าวที่กันต[Bm]รัง

รถเครื่องฮอน[Bm]ด้า และยามาฮ่ามีอยู่มากมาย รถเครื่องฮอนด้า และยามาฮ่ามีอยู่มากมาย
จะชวนน้องไปเที่ยวภูเก็[Em]ต (จะชวนน้องไปเที่ยวภูเก็ต) แล้วรุมกัน ..[A]ให้เป็นล[Bm]ม

Outro
Bm | Bm | Em | Bm
Bm | D | Em | A Bm | Bm | Bm`},ยำละแง้น:{key:`Dm`,chart:`[Dm]แง๊นแง๊น แง๊น แง้น แง้น แง้น แง้น แง้นแง้น แง้น แง้น แง้น แง้น แง้น แง้นแง้น
แง้น แง้น แง้น แง้น แง้น แง้น แง้นแง้น แง้น แง้น แง้น แง้น แง้น แง้นแง้น

Instru
Dm | Dm | Dm | Dm | C | C | C | C | Dm

* พี่จะพาน้อง[Dm]สาว บิดแวนแว้นแว้น ละบิดแป้นแป้นแป้น ไปกับมอเตอร์ไซค์
พี่จะพาน้องสาว ละบิดสักร้อยยี่สิบ บิดร้อยสามสิบ เอาให้น้องพอใจ
ถึงรถพี่ไม่แรง จะไม่ยอมให้ใครแซง พี่เอาไว้ซื้อ[C]แกง ขอให้น้องเข้า[Dm]ใจ
พี่จะพาน้องสาวละบิดแวนแว้นแว้น ละบิดแป้นแป้นแป้น มา[C]ร่วมปลูกรัก[A]กับเราสองคน

Instru
Dm | Dm | Dm | Dm

** [Dm]ชวนแม่นวลน้องมาซ้อนมอไซค์ ชวนแม่นวลน้องมาซ้อนมอไซค์
เธอจะไปที่ใดไม่ว่าใกล้ไกล เธอจะไปที่ใดไม่ว่าใกล้ไกล
สัญญาว่าพี่จะรับไป รับรองว่าน้องจะติดใจ แค่น้องมาซ้อนมอไซค์ แค่น้องมาซ้อนมอไซค์
บรึน บรึน บรึน บรึน บรึน บรึน [Gm]บรึน บรึน บรึน บรึน บรึน บรึน
[Dm]น้องซ้อน พี่บิด น้องซ้อน พี่บิด น้องซ้อน พี่บิด น้องซ้อน พี่บิด
บรึน บรึน บรึน บรึน บรึน บรึน [Gm]บรึน บรึน บรึน บรึน บรึน บรึน
[Dm]น้องซ้อน พี่บิด น้องซ้อน พี่บิด น้องซ้อน พี่บิด น้องซ้อน พี่บิด

Instru
Dm | Am | Am | Dm x2

( * )

Instru
Dm | Dm | Dm | Dm

[Dm]บิดเข้าป่า บิดเข้าเขา บิดทุกศุกร์ล่ะกูบิดทุกเสาร์ บิดไฮโล บิดลูกเต๋า บิดปลาทู ล่ะกูบิดปลาเก่า
บิดกระบะ บิดกระบือ เจอจ่าเฉย ล่ะกูบิดกระพือ บิด Botox แล้วหน้ายังตึง บิดแล้วรวย ช่วยแล้วมึง
Shawty Shawty Sorry Sorry จะบิดจนบวช ตำรวจก็บิด คนนั้นก็บิด คนนู้นก็บิด
เดี๋ยวพาไปบิด Let's Go

( ** )

Outro
Dm | Dm | Dm | Dm | C | C | C | C | Dm`},"บินลาละบิน V 2":{key:`G`,chart:`Intro
G | D | Em | C x2

สวัสดีชาวนคร กระผม โยเนียมาเตอร์ฟักเกอร์
ความรักมันก็เหมือนแกงเคยปลา เพราะว่าถ้าเธอจากลา มันก็สะมาดมเซ่

* [G]หล่าว หล่าว หล่าว น้องทำ[D]ให้พี่บ่าว อยากจะคว้าตัว[Em]น้องมาเป็นแฟน[C]
[G]หล่าว หล่าว หล่าว น้องทำ[D]ให้พี่บ่าว ยังคิดถึงแม่[Em]น้องแก้มแดง จาง[C]

** [G]หล่าว หล่าว หล่าว ละ [D]หล่าว ละ หล่าว หล่าว หล่าว อิยา [Em]อิย่า ยา ยา[C]
[G]หล่าว หล่าว หล่าว ละ [D]หล่าว ละ หล่าว หล่าว หล่าว อิยา [Em]อิย่า ยา ยา[C]

*** [G]ฉันชอบเสเพล [D]ละ กินเหล้าเมา[Em]เบียร์ แต่ฉันกินเจเข้าวัดทำ[C]บุญ
[G]ละให้น้ำเข้า[D]ท้อง ละให้น้องได้[Em]บุญ แต่คุณใจเย็นๆ อ่ะเพราะผมล้อเล่น[C]คุณ

Instru
G | D | Em | C x2

บินลาลาบิน ลาลาบิน ลาลาบินลา ผิดเพลงละนิน้อง มึงมาผิดพิธีม่าย
แซมเปิ้ลมันคล้ายกันล่ะหลวง แล้วนี่มันลาลาบินนิ ไอ่นี่เพลงกูเพลงใหม่นิน้อง
เอา งั้นเออ เอาแล้วมึงผิดงานแล้ว ไป ไป

( * , ** )

เธอบอกว่า[G]ปิกกาจูผมเล็กๆน่า[D]รักวาตานาเบ๊ะ พาไปดูการ์ตูน[Em]ที่ห้องอ่ะพาไปดูน้อง[C]อาราเร่ะ
ถ้าอยากจะกิน[G]ของแพงงั้นเธอต้อง[D]กินโอมากาเซะ คิดถึงนะตัว[Em]เธอ ชั้นยังคิดถึงแววตา[C]เล็กๆ
[G]ในวันหนึ่งมีโนบิตะกับชิสิ[D]กะจัง ไปหาโดราเอม่อนเพื่อชวนไปเล่นกับ[Em]สึเนโอะ[C]ซัง
[G]โดเรม่อนโมโหเลยทำข้าวของและทุกๆอย่างพัง โนบิตะหวาดกลัวเลยร้องออกมาว่าโอนี่[C]จัง

( *** )

[G]บินลาลาบิน ลา[D]ลาบิน ลาลาบินลา บินลา[Em]ลาบิน ลาลาบิน ลาลา[C]บินลา
[G]บินลาลาบิน ลา[D]ลาบิน ลาลาบินลา บินลา[Em]ลาบิน ลาลาบิน ลาลา[C]บินลา

( * , * , ** )

Outro
G | D | Em | C x2
น้องไม่รักพี่ พี่ไม่ว่า ให้พี่ได้รักน้องข้างเดียวก็พอ แม่สาลิกาเหอ!! YO YONIA`},คบซ้อน:{key:`C`,chart:`Intro
C | Am | F | G | G
C | C | Am | Am | F | F | G | G

* กลิ่นหอมของเธอเย้า[C]ยวน ชวนฝัน เห็นแล้วมีพลัง [Am]หวั่นไหว
รู้ว่าผ่าน[F]มาไม่นานก็ผ่านไป อีกหนึ่งอึด[G]ใจแล้วเราคงต้องจากลา
ก็รู้ว่าอีก[C]ไม่นาน ลาลับ ก็แค่ลม[Am]พัด พาเธอหลงเข้ามา
อีก 5 นา[F]ทีละก็คงหมดเวลา รีบใส่เสื้อผ้า[G]แล้วเราก็ลาจากไป

** ถ้าจะคบ[C]ซ้อน อ้อนวอนเธอได้มั้ย ไม่ต้องมีใครมา[Am]รู้เรื่องของเรา
ฉันจะเจียม[F]ตัว ยอมกินน้ำใต้เข่า และจะไม่เข้า[G]ไปทำให้เธอต้องหนักใจ
ก็ไม่ต้องมา[C]ทักมาทายรายงานฉัน ไม่ต้องบอกกันวัน[Am]นี้เธออยู่ไหน
จะไม่ถาม[F]เลยว่าเธออยู่กับใคร จะพร้อมเข้าใจและ[G]ก็พร้อมจะรับฟัง ถ้าจะคบซ้อน

Instru
C | C | Am | Am | F | F | G | G

( * , ** )

Outro
C | C | Am | Am | F | F | G | G | C`},"น้อง ๆ":{key:`A`,chart:`Intro
A

ในใจพี่[A]บ่าวมันอยากควงแขนน้อง พี่อยากอิร้องบอกน้อง[F#m]จังหู้ น้องรู้ม่าย[Bm]น้อง ทำไหร[E]ไม่ถูก[A]
ความสุขมัน[A]มีที่ได้เห็นหน้าน้อง พี่อยากอิร้องบอกน้องรู้[F#m]ม่าย มีความสุขอิ[Bm]ตาย ที่ได้[E]เห็นหน้าน้อง[A]
ความสุขมัน[A]มีแฮปปง แฮปปี้ นั่งยิ้มตาปี้ แบบนี้มัน[F#m]หรอย คิดถึงน้อง[Bm]จอย คน[E]ที่ร้อย[A]

* รักแรง[D]น้อง[E]เห้อ น้องๆน่า[A]รัก สวยแรงน้อง[D]เห้อ [E]น้องสาน้อง[A]นัท
ชอบร้อง[D]จริงเห[E]ว้อ น้องเจน[A]พี่ก็[F#m]รัก หัวใจพี่มันจม[Bm]ปลัก เพราะว่า[E]รัก
แล้วว่า[Bm]หัวใจของ[E]พี่ยกให้น้อง[A]ๆ

ในใจพี่[A]บ่าวมันอยากควงแขนน้อง พี่อยากอิร้องน้องสวย[F#m]จังหู้ กินอะไรไป[Bm]ไม่รู้ น้อง[E]โบว์น่ารัก[A]
ความสุขมัน[A]มีแฮปปง แฮปปี้ พันนี้มัน[F#m]หรอย คิดถึงน้อง[Bm]จอย คน[E]ที่ร้อย[A]

( * )

Instru
A | F#m | Bm E | A x2

ในใจพี่[A]บ่าวมันอยากควงแขนน้อง พี่อยากอิร้องบอกน้อง[F#m]จังหู้ น้องรู้ม่าย[Bm]น้อง ทำไหร[E]ไม่ถูก[A]
ความสุขมัน[A]มีแฮปปง แฮปปี้ นั่งยิ้มตาปี้ แบบนี้มัน[F#m]หรอย คิดถึงน้อง[Bm]จอย คน[E]ที่ร้อย[A]

( * , * )

Outro
A | F#m | Bm E | A x2`},หักคอไอ้เท่ง:{key:`F`,chart:`Intro
F | C | F | C | Am | Gm | Am | Am | F

เธอจากไปอยู่[F]กรุง หนุ่มบ้านทุ่งหัวใจวัง[C]เวง ตอนที่เธอจาก[F]ไป พี่หวั่นไหวไม่เคยครื้น[C]เครง
กลัวเธอลืมคนกัน[F]เอง กลัวเธอจะลืมไอ้[C]เท่ง ล่ะโมงเช้ง กรับเพลงปี่[F]ซอ
ไปอยู่กรุงส[F]บาย เขียนจดหมายมาให้คุณ[C]พ่อ ไปอยู่กรุงได้[F]ดีหนุ่มเศรษฐีเขามาพะ[C]นอ
ถูกหลอกมานั่งหน้า[F]งอ รางวัลที่มันชี[C]กอ พนังเทียวพ่อหักคอไอ้[F]เท่ง
หักคอ หักคอไอ้เท่ง หักหักคอ หักคอไอ้เท่ง หักหักคอ หักคอไอ้เท่ง หักหักคอ หักคอไอ้เท่ง

Instru
F | C | F | C | Am | Gm | Am | Am | F

* คนกรุงเรียกลูกซอง[F]สั้น บ้านฉันเขาเรียกไอ้[C]เท่ง
โจร้ายเคยตายโมง[F]เช้ง เข้าปล้นถูกปืนม้อง[C]เท่ง เป้งเป้งถูกไอ้เท่งหัก[F]คอ
หักคอ หักคอไอ้เท่ง หักหักคอ หักคอไอ้เท่ง หักหักคอ หักคอไอ้เท่ง หักหักคอ หักคอไอ้เท่ง

** วอนให้เธอกลับ[F]มาหนุ่มบ้านนาจะให้ฟัง[C]เพลง เมืองปักษ์ใต้วัน[F]นี้มีดนตรีและมีเสียง[C]เพลง
เมืองใต้จะไม่วัง[F]เวง คนใต้ต้องช่วยกัน[C]เอง จบเพลง ไอ้เท่งหัก[F]คอ
หักคอ หักคอไอ้เท่ง หักหักคอ หักคอไอ้เท่ง....หักหักคอ หักคอไอ้เท่ง หักหักคอ หักคอไอ้เท่ง

( ** )

[F]หักหักคอ หักคอไอ้เท่ง หักหักคอ หักคอไอ้เท่ง หักหักคอ หักคอไอ้เท่ง หักหักคอ หักคอไอ้เท่ง

Instru
F | C | F | C | Am | Gm | Am | Am | F

( * , ** , ** )

Outro
F | C | F | C | Am | Gm | Am | Am | F`},"ยิ่งเหย้า ยิ่งหรอย":{key:`Gm`,chart:`Intro
Gm | Cm | Eb | F x2

* [Gm]เฮ้ย ยะ มาต๊ะ เรามาเหย่ากัน เฮ้ย รักกัน เฮ้ย ยะ ฮะ โอ
พี่บ่าวน้องสาว [F]ทู โก ทู เลิฟ โอ้[Gm]โฮ โอเค มาต๊ะ เรามาเหย่ากัน เฮ้ย รักกัน เฮ้ย ยะ ฮะ โอ
พี่บ่าวน้องสาว [F]ทู โก ทู เลิฟ โอ้โฮ โอ[Bb]เค

เจอคน[Gm]สวยจ้าน แล้วใครจะ[Eb]ไม่มอง ก็ขาว[F]พรรค์นั้น แล้วใครจะ[Gm]ไม่จ้อง
หัวใจ[Cm]ของพี่ที่ยังไม่[F]คู่จอง มันอยากได้น้องมา[Bb]เป็นคู่ใจ
ปากแดง[Gm]คิ้วคม น่าชมทุก[Eb]ท่าที น้องเหย่า[F]ใจพี่ อ่ะเธอโหร่บ้าง[Gm]หม้าย
จะถาม[Cm]สักฮิด ว่าเธอคิด[F]อย่างไร เป็นไปได้หม้ายให้[Bb]มารักกัน

** ยิ่งเหย่า [Eb]ยิ่งหรอย เหย่าด้วยกัน ยิ่งเหย่านาน นาน มันยิ่ง[F]หรอย มาแจมแล้วก็จอย[Bb]หัวใจกับฉัน[Gm]
น้องเหย่า[Cm]ให้พี่รัก พี่ก็จะ[F]เหย่า ให้น้องรัก[Bb]พี่เหมือนกัน
ยิ่งเหย่า [Eb]ยิ่งหรอย เหย่าด้วยกัน ยิ่งเหย่านาน นาน มันยิ่ง[F]หรอย มาแจมแล้วก็จอย[Bb]ได้เลยทุกวัน[Gm]
เหย่าดวง[Cm]ใจสองเราให้เข้า[F]กัน ให้มันเป็นรัก[Bb]เอย รักเอย รักเอย

พี่บ่าว[Gm]ขอหน่อย ซะลอยจะ[Eb]ได้แฟน ดูโก้[F]มาดแมน คบไว้ไม่[Gm]มีเชย
แค่กิ๊ก[Cm]ก็เอา ได้ยินหม้าย[F]น้องเอย พี่ขับมาเสยหัว[Bb]ใจแล้วน้อง

Instru
Gm | Cm | Eb | F

( * )

Instru
Gm | Eb | F | Gm | Cm | F | Bb | Bb

( ** , ** , * )`},ยายแล่ม:fn,ยายแล่มิ:fn},mn={วณิพก:{key:`Dm`,chart:`Intro
Dm | Dm | C | Dm x2

เมื่อดวง[Dm]ตาของฉันมันมืดมิด แต่ชีวิต[C]ฉันยังไม่มืด[Dm]ลง
แม้ความ[Dm]รักยังเคยมีมั่นคง จะร้าง[C]ไกลไม่หวนกลับคืน[Dm]มา
ออกย่ำ[Bb]ไปบนทางที่หิวโซ มิรู้คืน[C]รู้วัน[Dm]เวลา ขอเศษ[Gm]เงินเศษทานผู้ผ่านมา เพียงเมตตาฉัน[C]บ้าง เป็นครั้งคราว

Instru
Dm | Dm | C | Dm x2

อยู่ใน[Dm]โลกความมืดอันลึกลับ คงสดับ[C]รับได้แต่สำ[Dm]เนียง
จะมอง[Dm]หามองเห็นก็เป็นเพียง ในความ[C]ฝันยามฉันล้มตัว[Dm]นอน
พอตื่น[Bb]มาพานพบกับความหมาย ยังหาย[C]ใจเนื้อตัวยังผ่าว[Dm]ร้อน
ยังมี[Gm]หวังเห็นดวงตะวันรอน จะมัว[C]นอนนิ่งเฉย อยู่ทำ[Dm]ไม

* จึงมา[Bb]เป็น [A7]วณิพก[Dm]พเนจร เที่ยวเร่[Bb]ร่อน [A7]ร้องเพลงแลกเศษ[Dm]เงิน
ที่เหลือกินเหลือเก็บเป็น[Gm]ส่วนเกิน จะนำ[C]เงินสะสม รักษาดวง[Dm]ตา

Instru
Dm | Dm | C | Dm x2
Bb | F | C | Dm | Bb | F | C | Dm | Dm

( * )

Instru
Dm | Dm | C | Dm x2

หากฉัน[Dm]เป็นตัวแทนความมืดมิด ขอชด[C]ใช้ชีวิตที่เกิด[Dm]มา
เพื่อทด[Dm]แทนทุกท่านที่เมตตา ด้วยนำ[C]พาเสียงเพลงสู่ผู้[Dm]ฟัง
เป็นบท[Bb]เพลงโลกมืดและความหมาย จะกู่[C]ก้องร้องไปไม่หยุด[Dm]ยั้ง
ใครจะว่าร้องเพลงให้[Gm]ควายฟัง ฉันว่า[C]ยังมีคนที่เข้า[Dm]ใจ
ใครจะว่าร้องเพลงให้[Gm]ควายฟัง ฉันว่า[C]ยังมีคนที่เข้า[Dm]ใจ
ใครจะว่าร้องเพลงให้[Gm]ควายฟัง ฉันว่า[C]ยังมีคน [F]ที่เข้าใจ

Outro
Dm | Dm | C | Dm x2
( Fade out )`},หลงวัฒน์:{key:`Am`,chart:`Intro
Am | Am | F | F x4

[Am]จนป่านนี้ไม่มีวี่แวว [F]เป็นไปแล้วทั้งหญิงและชาย บ้างก็[Am]แร็ป บ้างก็เป็นร๊อค เต้นท่า[F]ช็อค ท่าชักท่าโช้ค
[Dm]เกิดเมืองนี้ใช่เกิดเมืองไหน เกิดเมือง[C]ไทยต้องเต้นอย่างไทย
[Dm]เต้นรำวงสามช่าเอาไหม เต้นตามประสา[G]คนไทย

Instru
Am | Am | F | F x2

[Am]อันดนตรีไม่มีพิษภัย [F]แต่ยังไงใคร่ครวญคิดดู ลูกและ[Am]หลานมีเอกลักษณ์ ให้ฟูม[F]ฟักในความเป็นไทย

* เรื่อง[Dm]ของแร็ป เป็นเรื่องคนดำ เรื่องของ[C]ร็อค เป็นเรื่องคนขาว
[Dm]อยู่เมืองนี้มีแค่ไทยลาว กินละ[G]ข้าวเจ้าข้าวเหนียว
ผิดหวังนิดหน่อย น้อยใจในความเป็นไป ไม่รู้เมื่อไรคนไทยถึงจะรักของไทย

** รัฐ[C]บาล [Am]ผู้น่า[C]สงสาร [Am]ก้มหน้าทำ[F]งานยังสู้พ่อค้าไม่[G]ไหว
เอาแร็ป[C]เอาร็อค [Am]ล้างหมอง[C]คนไทย [Am]ค้าขายกำ[F]ไรลูกหลาน[G]ช่างมัน
[C]รัฐ[Am]บาล [C]ผู้น่า[Am]สงสาร ต้องไปดู[F]งานของรัฐบาล[G]เวียงจันทน์
ทั้งแร็ป[C]ทั้งร็อค [Am]เข้มงวด[C]กวดขัน [Am]เพราะกลัวลูก[F]หลานเขาหลงวัฒน[G]ธรรม

Instru
Am | Am | F | F x2
Dm | Dm | C | C | Dm | Dm | G | G

[F]ความเป็นไทยยั่งยืนมานม[G]นาน นับ [C]พัน [G/B]ปี [Am] [G] [F]แต่บัดนี้กำลัง[G]จะถูกหลอมละ[Am]ลาย
[F]ความเป็นไทยในสายธารแห่ง [G]โล กา [C]วินา[G/B]ศ [Am] [G] [F]มีโอกาสถึงล่ม[G]สลายเพราะนาย[Am]ทุน

( * , ** )

ของตน[C]เอง`},บัวลอย:{key:`Bm`,chart:`Intro
Bm | Bm | A G | Bm x2

* บัว[Bm]ลอยเจ้าเพื่อนยาก ทำไมจาก[A]ข้าเร็ว[G]เกินไป[Bm]
บัวลอยไปอยู่ที่ไหน เคยรู้บ้าง[A]ไหมโหนก[G]คิดคำนึง[Bm] ถึงบัวลอย

Instru
Bm | Bm | A G | Bm x2

บัว[Bm]ลอยเขาเป็นชายหนุ่ม ตาเหล่ หลัง[A]งุ้ม เด๋อๆ ด๋าๆ [Bm]รูปร่างแม้ไม่โสภา จิตใจล้ำ[A]ฟ้าดังสมญา[Bm]บัวลอย
เป็น[D]เพื่อนคุยยามเพื่อน[A]ว้าเหว่ เป็นพ่อ[G]ครัวยามเพื่อนหิว[Bm]โหย เป็น[D]หมอใหญ่ยามเพื่อน[A]โอดโอย หาหยูก[G]ยามารักษาบรร[F#7]เทา
บัว[Bm]ลอยถึงวัยเกณฑ์ทหาร พิกลพิการยัง[A]ดีหนึ่งประเภทสอง [Bm]อาสารับใช้ชาติพี่น้อง หัวใจคับ[A]พองกล้าหาญ[Bm]อดทน
เป็น[D]คนหนักเอา[A]เบาสู้ อุต[G]ส่าห์มานะ[Bm]ถ่อมตน ช่วย[D]เหลือเพื่อนๆ [A]ทุกคน ร่วมแต่[G]ทุกข์สุขไม่สน[F#7]ใจ

Instru
Bm | Bm | A G | Bm x2

( * )

Instru
Bm | Bm | A G | Bm x2

วัน[Bm]หนึ่งมีเสียงปืนคำราม บัวลอยถูก[A]หามมาในเปลผ้า[Bm]ใบ ยังละเมอห่วงว่าใครเป็นอะไร คือคำพูดสุด[A]ท้ายของชายชื่อ[Bm]บัวลอย
ตั้ง[D]แต่วันนั้นยัน[A]วันนี้ แสงตะ[G]เกียงริบหรี่ที่บ้านไร่ปลาย[Bm]ดอย ไม่มี[D]ชายคนที่ชื่อ[A]บัวลอย ความเหงา[G]หงอยค่อยเข้าปก[F#7]คลุม

Instru
Bm | Bm | A | Bm x2
D | A | G | Bm | D | A | G | F#7

** โลก[Bm]นี้ไม่สมประกอบ เพราะบางคนชอบ[A]เอาแต่ประ[G]โยชน์ส่วน[Bm]ตน
โลกนี้มีสักกี่คน เป็นบัวหลุด[A]พ้นดั่ง[G]คนชื่อ[Bm]บัวลอย (บัวลอย)

( ** )

Instru
Bm | Bm | A G | Bm x2

( ** )

Outro
Bm | Bm | A G | Bm
( Fade Out )`},หัวใจมักง่ายต้นฉบับ:{key:`F`,chart:`Intro
F Am | Bb C7 x2

มันก็ดีเห[F]มือนกัน [Am]ให้ใจมันเจ็บซะ[Dm]บ้าง มันจะได้[F]เชื่อฟัง [Am]ไม่รักใครง่ายอีก[Dm]แล้ว
มีหมดให้[Bb]หมด [C7]เลยต้องซดน้ำ[F]แห้ว อกหัก[F]เข้า[Dm]แล้ว เจ็บไหมล่ะ[Gm]หัวใจ[C7]
เธอก็อยู่ของ[F]เธอ [Am]ไอ้เรามันแส่หา[Dm]เรื่อง ชอบไปทำ[F]สิ้นเปลือง [Am]เอารักไปฝากทำ[Dm]ไม
แค่เขาทำ[Bb]เขิน [C]ก็คิดเกินไป[F]ใหญ่ [Dm]แล้วไง [Gm]แล้วไง ต้อง[C]มานั่งล้างท่อ[F]น้ำตา

* จดจำไว้[Bb]นะใจเจ้ากรรม ตอกและย้ำให้[F]จำฝังใจ ใส่โอ่งหินฝัง[Dm]ดินเอาไว้ อย่ามักง่าย[G7]รักใครอีก[C7]เด้อ

** คงอีกนานเหมื[F]อนกัน [Am]หัวใจจะหายอัก[Dm]เสบ ถึงจะเจ็บ[F]เจ็บเจ็บ [Am]อย่างไรก็ขอบใจ[Dm]เธอ
ที่ช่วยสั่งช่วย[Bb]สอน [C]หัวใจคน[F]เซ่อ [Dm]พระคุณของ[Gm]เธอ จะจดจำ[C]ฝังใจจน[F]ตาย

ชอบรัก[F]เขาแล้วเขาไม่รัก ชอบอกหักรักเขาข้างเดียว อย่ารักเขาถ้าเขาไม่รัก จะอกหักหัวใจซีดเซียว

Instru
Bb | F | Bb | F | Dm Am | Bb F | G7 | C7

( * , ** )

[Dm]โอ๊ะ โอ้ [Gm]ละเดอ [C7]สะใจหัวใจมักง่าย

Outro
F Am | Bb C7 x2
F`},มือปืน:{key:`Dm`,chart:`Intro
Dm | F | Gm | Bb C x2

ฟางเส้นสุด[Dm]ท้าย ตอนตะวัน[F]บ่ายคล้อยลงมา นายสั่งให้[Gm]ลงมือฆ่า เด็กตา[Bb]ดำๆ[C]
ศรัทธา[Dm]สลาย ความเป็นตาย[F]ไล่เรียงเป็นฉาก จากเริ่มถึง[Gm]นี้ยิ่งนาน
เหนี่ยวไก[Bb]ปืน เหยียบศพข้าม [C]ไปคว้าเอา[Dm]เงิน
ข้ามความจน[F]ที่ฉันหนีหน้า ปาก[Gm]กัดตีนถีบเรื่อยมา ตีรันฟัน[Bb]แทงแกร่งกล้า[C]หนุ่มกระทง[Dm]
ไม่เคยลี้[F]หนีใจผู้ใด แรง[Gm]มาเราก็แรงไป กัดแก่งแย่ง[Bb]ชิงก้อนเงิน [C]จนพบกับ[Dm]นาย
ผู้มาก[F]หลายด้วยบารมีเงิน ยิ่ง[Gm]ใหญ่คับเมืองทุกคน ต้องก้มหัว[Bb]มือกุมต่ำ[C]

* ฝากตัวรับ[Dm]ใช้นาย เป่าหัวผู้ขวาง[F]ทางเดินนาย ส่งไปสู่ความ[Gm]ตาย ชื่อเสียง[Bb]ของฉัน[C]เลื่องลือ[Dm]
ศพแรกผ่าน[Dm]ไป ศพสองศพสามค่อยๆ[F]ผ่านไป หลงผิดคิดภาค[Gm]ภูมิใจ ก่อนเดิน[Bb]มาถึง[C]วันนี้[Dm]

Instru
Dm | F | Gm | Bb C x2
C
Dm | F | Gm | Bb C

เด็กโชค[Dm]ร้าย เขาเห็นนาย[F]ซื้อขายกัญชา นายมองแล้ว[Gm]ส่งสายตา ฉันผวาใจ[Bb]ตกลงตีน[C]
ไปตายซะ[Dm]เถิด หันปืนเข้า[F]หาหัวนาย เหนี่ยวไกแล้ว[Gm]ฉันโล่งใจ ได้กลิ่นไอของ[Bb]ความดีงาม[C]

( * )

[Bb]นี่คือครั้งหนึ่งที่[C]ภูมิใจ ว่าฉันยัง[Dm]เป็นมนุษย์ [Bb]หัวใจลอยล่องไป[C]แสนไกล ขอตกตาย ด้วยมือตัว[Dm]เอง

Outro
Dm | F | Gm | Bb C x2
( Fade out )`},หลงกล:{key:`E`,chart:`Intro
E B/D# | C#m B | A B | A E

[E]คำที่เธอบอก [G#m]คำที่เธอหลอก [Am]แยกไม่ออกจะเชื่อคำ[E]ไหน
[E]ใครก็เตือนอยู่ [G#m]ว่าดูเธอให้แน่ใจ [Am]แต่หูตามันลายแทบไม่รู้[E]ตัว

* เธอใช้[D]เพียงคำพูด[A]ไม่กี่[E]คำ เธอทำ[D]ให้คนใจ[A]ง่ายต้องตาย[B]ใจ

** หลงกล[E]เธอแล้ว[G#m]ทำไง[A]ได้ [B]จะถอน[E]ตัวแต่[G#m]ใจมันไม่ยอม[A]ห่าง
หลงกล[E]เธอแล้ว[G#m]คงต้องยอม[A]เธอทุกอย่าง [B]ลองดู[F#m]อีกที [B]เจ็บ[F#m]นี้ไม่ถึง[B]ตาย

[E]แม้จะเคยเจ็บ [G#m]แม้จะเคยผ่าน [Am]ใช่จะอ่านเธอได้เข้า[E]ใจ
[E]เธอยังยืนยัน [G#m]อย่ามองเธอในแง่ร้าย [Am]เธอไม่ใช่ใครที่น่าหวั่น[E]กลัว

( * , ** )

Instru
E | G#m | Am | E x2

( * , ** )

Outro
E B/D# | C#m B | A B | A E`},เคยรักฉันบ้างไหม:{key:`Dm`,chart:`Intro
Dm | Dm

และแล้ว[Dm]ก็มาถึงวัน วันที่[Gm]เธอต้องไป ใจปวด[C]ร้าว แทบแตกส[F]ลาย[A]
ก็รู้[Dm]ยังรักเธออยู่ แต่ไม่[Gm]รู้จะห้ามยังไง ต้องปล่อย[Bb]ไป เพราะใจสุดจะ[A]รั้ง
ก็เธอ[Dm]เข้ามาเปลี่ยน เปลี่ยนความ[Gm]เป็นฉันแล้วทุกสิ่ง มันไม่จริง[C]ที่เธอ จะจากไป [F]หัวใจเจ็บ[A]ปวด
แค่ไหน[Dm]ไม่มีใครรู้ ต้องเก็บ[Gm]ไว้อยู่ลึกข้างใน อีกนาน[Bb]ไหม อีกเมื่อไหร่ถึงจะ[A]ลืมเธอ

* จะผ่าน[Gm]คืนนี้ยังไง ข้างกายไม่[Dm]มีเธออยู่ อยากบอกให้[Gm]รู้ ฉันคงต้องตายถ้า[Dm]ขาดเธอ
[Gm]อยากกอดเธอไว้นานๆ อีกสัก[Dm]ครั้งก่อนจะจาก มันทร[Bb]มานแทบจะขาด[A]ใจ

** บอกฉัน[Dm]หน่อยได้ไหม ก่อนที่เธอจะ[Bb]จากไป ก่อนที่ลมหาย[C]ใจฉันสิ้นสุด [F]วัน[A]นี้
เคยรัก[Dm]ฉันบ้างไหม อยากจะถามครั้ง[Bb]สุดท้าย ก่อนคืนวันอัน[C]โหดร้ายจะมา[F]ถึง[A]
บอกฉัน[Dm]หน่อยได้ไหม ว่าทำไมต้อง[Bb]หลอกฉัน ถ้าไม่รักก็บอก[C]กันตั้งแต่วันนั้น อย่า[A]ฝันจะได้หัวใจ[Dm]

Instru
Gm | Dm | Gm | Dm | Bb | F | Gm | A

( * , ** )

Outro
Dm x4`},พรหมลิขิต:{key:`G`,chart:`Tune down 1/2 tone to Eb

Intro
G D | F C x2

เหม่อมองบน[G]ฟ้า[D]ไกล จ้อง[F]มองด้วยความสง[C]สัย ว่าใครกันนะ[G]ใคร [D]ที่พา[F]ให้เธอเดินหลงทางมา[C]เจอกับฉัน

* [Bm]มีคนเป็นล้าน[Em]คน ช่างไร้เหตุผล[Bm]จริงจริงที่เราเจอ[Em]กัน
จากเป็นคน[F]ไม่เชื่ออะไร สุดท้ายก็ได้แต่[D]ถามตัวเองซ้ำซ้ำ(อีกครั้ง)

** ตก[G]ลงคือพรหม[Bm]ลิขิตใช่ไหม [Am]ที่เขียนให้[C]เป็นอย่างนั้น [D]ตก[G]ลงให้เรา[Bm]รักกันใช่มั้ย [Am]อย่างนั้นขอ[C]ได้ไหม[D]
[Am]โปรดอย่าทำให้[Bm]เราพลัดพราก ให้เรา[B]รักกัน เนิ่น[Em]นานถึง[D]จน[C]วันตาย [D]ฉันขอได้ไหม

Instru
G D | F C x2

เมื่อก่อนลม[G]หาย[D]ใจ ก็คิด[F]ว่าเป็นของ[C]ฉัน แต่ก็ได้พบ[G]เธอ [D]ก็รู้[F]จริงจริงลมหายใจคือ[C]เธอเท่านั้น

( * , ** )

Instru
G Bm | Am C D x2
C | D

[Bm]คนมีอีกเป็นล้าน[Em]คน ไม่มีเหตุผล[Bm]ที่เธอต้องเลือก[Em]ฉัน จากเป็นคน[F]ไม่เชื่ออะไร สุดท้ายก็ได้แต่ถามตัวเองอีก[D]ครั้ง

( ** )

[C] [D]ฉันขอได้[G]ไหม`},เชือกวิเศษ:{key:`Bm`,chart:`Intro
Bm D | A F#m x2

[Bm]พยายามจนหมดปัญญา ได้เวลา[F#m]ก้มหน้ารับกรรม ยื้อเท่า[G]ไรก็ยิ่งทำ ให้เธอนั้น [D]ลำบากใจ
[Bm]ในแววตาที่เธอมองกัน บอกอะไร[F#m]กับฉันมากมาย ความอึด[G]อัดมันฟ้องใจ ไม่มีทาง [D]เป็นอย่างเดิม

* ต่อให้เชือก[Bm]วิเศษผูกเรา[F#m]เอาไว้ เหนี่ยวรั้งให้[G]ตายคงได้แค่[D]ตัว
ยิ่งห้าม[Bm]เท่าไหร่ ยิ่งยื้อ[F#m]แค่ไหน ยิ่งเห็นแก่[A]ตัว....

** เมื่อรักมันทำ[G]ให้เธอหนักใจ ฝืนไปมัน[A]ก็เท่านั้น เมื่อฉันมันทำ[D]ให้เธอกดดัน [G]ก็พอกัน[A]ที[D]
วัน[G]นี้เราเดินมา[A]สุดทางฝัน ถ้าอย่าง[D]นั้นก็ขอให้เธอ[A/C#]โชคดี [Bm]ไม่ต้องทน [G]อยู่ตรงนี้ [A]ให้ทร[D]มาน

Instru
Bm D | A F#m x2

[Bm]ขอบใจเธอที่ทนกันมา อุตส่าห์[F#m]รอนแรมกับฉันตั้งไกล ฉันมัน[G]มีแค่หัวใจ ทำให้เธอ [D]ได้เท่านี้
[Bm]อย่ากังวล อย่าห่วงอะไร ไม่มี[F#m]ใคร มองเธอไม่ดี ฉันผิด[G]เอง ขอโทษที ที่วันนี้ [D]ดีไม่พอ

( * , ** )

*** แม้ว่ารัก[Bm]นี้ต้องร่ำลา แม้ว่าฉัน[G]คือคนที่เสียน้ำตา ที่แล้ว[D]มา ก็จะไม่เสีย[A]ดาย
[Bm]เพราะชีวิต ที่เคยมีเธอ เพราะชีวิต[G]ครั้งนึงที่ได้รักเธอ [D]ก็คุ้มเกิน[A]พอ

( ** , *** )`},ฝนตกที่หน้าต่าง:{key:`G`,chart:`Tune down 1/2 tone to Eb

Intro
G | Em | Am | D x2

[G]วันนี้[Em]ฝนตก ไหล[Am]ลงที่[D]หน้าต่าง เธอ[G]คิดถึง[Em]ฉันบ้าง ไห[Am]มหนอเ[D]ธอ
[G]เมื่อวัน[Em]จันทร์ที่แล้ว [Am]สองเรายัง[D]ได้เจอ เธอ[C]ส่งยิ้ม[D]มา
[G]นั่งอยู่[Em]คนเดียว เห[Am]ลียวมอง[D]ที่หน้าต่าง หาก[G]มีเธอ[Em]ข้างๆ ก็[Am]คงจะสุข[D]ใจ
[G]เธอคง[Em]ไม่รู้ ว่า[Am]ฉันเองยังไม่[D]มีใคร หาก[C]เป็นเธอ [D]ก็คงเข้า[G]ที

* เธออาจจะมี[C]ใครคนนั้นที่[Bm]แสนดี ส่วนฉันคน[Am]นี้ก็คงจะ[D]เศร้าใจ[G]
[C]เธออาจจะมีแฟนแล้ว[Bm]ก็เป็น[Em]ได้ ก็ยัง[Am]สงสัย ยัง[C]อยากจะ[D]รู้

** [G]หวังแค่เพียง[Em]เธอ มีใจให้[Am]ซักหน่[D]อย เฝ้า[G]แต่รอ[Em]คอย เพียงเธอ[Am]บอกรักมา[D]
[G]สุขใจยิ่ง[Em]นัก ที่ฉัน[Am]ได้เพียงแค่มอง[D]ตากับเธอ [C]ก็สุข[D]สุดหัวใจ[G] [Em] [Am] [D]

Instru
G | Em | Am | D x3
C | D | G

( * , ** )

ก็สุขสุด[G]หัว[Em]ใจ[Am] [D]

Outro
G | Em | Am | D
( Fade Out )`},สิทธิ์ของเธอ:{key:`E`,chart:`Intro
E G#m | C#m | F#m B | E B7sus4 B7

[E]หยุดบอกว่ารักสักทีได้ไหม ถ้า[G#m7]ไม่ได้หมายความ[F#m7]เพียงแค่[B7]ฉัน[E]
[C#m]หยุดบอกได้ไหมว่าคิดถึง[G#m7]กัน [F#m7]คิดถึงทั้งฉันและใครต่อ[Bsus4]ใคร[B]

มันก็[C#m]สิทธิ์ของเธอ [G#m]อยากจะซึ้ง[F#m7]จะดีกับใคร[Bsus4] [B]
เธอก็[C#m]ปล่อยฉันไป [G#m]ไม่เป็นไร[F#m7]แค่คนๆเดียว[Bsus4] [B]

** เมื่อคนอย่าง[E]เธอ เท่า[G#m]ไหร่มันก็[C#m]ไม่พอ และคนอย่างฉัน ก็[F#m]ทนรับมัน[B]ไม่ได้[E] [E7]
ให้เธอหมด[A]ใจ [B]ใจฉันก็[G#m]อยากจะได้จาก[C#m]เธอทั้ง[F#m]ใจ รักกันไป[F#]ส่งๆ คงไม่[B]พอ (ฉันขอ) (ฉันขอลา)

Instru
E | Bsus4 B

[E]ให้บอกว่าเราจบกันดีไหม อย่า[G#m7]ทำให้ฉันแย่[F#m7]ไปกว่า[B7]นี้[E]
[C#m]อยู่ ๆ กันไปก็คงไม่[G#m7]ดี [F#m7]พอกันแค่นี้ให้มันจบ[Bsus4]ไป[B]

เธอก็[C#m]อยู่ของเธอ [G#m]เป็นที่รัก[F#m7]ของใครต่อใคร[Bsus4] [B]
เธอก็[C#m]ปล่อยฉันไป [G#m]ไม่เป็นไร[F#m7]แค่คนๆเดียว[Bsus4] [B]

( ** )

Instru
E G#m | C#m | F#m7 B | E E7
A B | G#m C#m | F#m F# | B G#7

( * , ** )

Outro
E F#m7 | E`}},hn={เธอเป็นแฟนฉันแล้ว:{key:`G`,chart:`Intro
G

ตะวันหลับ[G]ตา ท้องฟ้าก็[Em]ทาสีดำ แต่สิ่งที่[C]ฉันต้องทำ เป็นประ[D]จำ คือคิดถึง[G]เธอ[Em]
ใจฉันเหมือน[Am]นก คอยบินไป[D]นอกหน้าต่างเส[G]มอ อยาก[Em]บินไปบ้าน[Am]เธอ[D]
เธอคงหลับ[G]แล้ว ไม่รู้อะ[Em]ไรบ้างเลย ว่ามีใคร[C]เขาแอบเผย ความใน[D]ใจ เป็นตัวหนัง[G]สือ[Em]
ถ้อยคำว่า[Am]รักฉันเขียนให้[D]เธอโดยไม่[G]หารือ [Em]บางครั้งฉัน[Am]ยังฝึกปรือ บอกรัก[D]เธอหน้าตู้กระ[G]จก

* เธอเป็นแฟนฉัน[C]แล้ว รู้ตัวบ้าง[Bm]ไหม แล้วเมื่อไร[Am]หนอฉันจะได้ เป็น[D]แฟนของเธอ[G] [Em]
ก่อนนอนฉัน[Am]เขียนบันทึกถึง[D]เธอเสมอ [G]อยากบอก[Em]รักเธอ [Am]อย่างเป็นทาง[A7]การแต่ไม่กล้า[D]พอ

** เรื่องราวความ[G]รัก ลงเอยที่ยิ้มหรือ[Em]เศร้า ฉันก็ไม่อาจ[C]เดา คิดมากไปก็[D]กลัวเป็นทุกข์[G] [Em]
มากขึ้นทุก[Am]วัน รักฉันเหมือนเหรียญที่[D]หยอดกระปุก ฉันมี[G]ความ[Em]สุข แม้เป็น[Am]แค่คนที่[D]แอบรักเธอ[G] [D] [Em]

Instru
G | G | Am | G
Am D | G Em | Am D | G

( * , ** )

มากขึ้นทุก[Am]วัน รักฉันเหมือนเหรียญที่[D]หยอดกระปุก ฉันมี[G]ความ[Em]สุข แม้เป็น[Am]แค่คนที่[D]แอบรัก[Cm]เธอ[G]`},ซากอ้อย:{key:`G`,chart:`Tune down 1/2 tone to Eb

Intro
G | G | C D | Bm Em | Am D | G D

อาจเป็นนิ[G]ยามของความรักที่ต้อง[Em]จบ เมื่อคนที่[G]คบปันใจไม่มีชิ้น[D]ดี
เปรียบเปรยตัว[C]ฉันดั่ง[D]อ้อยท่อนหนึ่งที่[Bm]มี หมดหวานแล้ว[Em]ไม่ใยดี ถูกย่ำ[Am]ยีจับ[A7]โยนทิ้งไป[D]

* ใหม่ดูเข้า[G]ทีมีใจให้เขาสิ[Em]ท่า เวลาเขา[G]มาดูท่าว่าเขาปลื้ม[D]เธอ
เลยหักอก[C]ฉัน ความ[D]หวานเมื่อตอนแรก[Bm]เจอ จบลงด้วย[Em]มือของเธอ เพียง[Am]เธอเจอของ[D]เล่นอันใหม่[G]

** เธอบอกให้[C]ฉันยอม[D]รับความจริงที่[Bm]เจอ ให้ฉันเลิก[Em]คิดถึงเธอ หยุด[Am]พร่ำเพ้อและ[D]พอแค่นั้น[G]
โอ้ใจดวง[C]น้อย เธอ[D]เคี้ยวแค่เพียงไม่[Bm]นาน กากใจสิ้น[Em]รสน้ำตาล หมด[Am]ความหวานกลาย[D]เป็นซากอ้อย[G] [D]

Instru
G | Em | G | D | C D | Bm Em | Am D | G D

( * , ** )

โอ้ใจดวง[C]น้อย เธอ[D]เคี้ยวแค่เพียงไม่[Bm]นาน กากใจสิ้น[Em]รสน้ำตาล หมด[Am]ความหวานกลาย[D]เป็นซากอ้อย[C] [G]`},ฝากแฟนผมด้วย:{key:`A`,chart:`Intro
Bm C#m | F#m C#m | D E | A C# | F#m F# | Bm C#m | D E | A E

[A]ผมรักน้องเขา[F#m]จริงนะพี่ คน[D]นี้ให้หมดหัว[E]ใจ [A]ถึงแม้น้องเขา[F#m]มีคนใหม่ คือ[D]พี่ที่มานั่ง[E]รอ
[A]ผมรักน้องเขา[F#m]นานแล้วพี่ คน[D]นี้ผมเลยอยาก[E]ขอ [A]รักที่ผมนั้น[F#m]เป็นคนก่อ ฝาก[D]พี่สาน[E]ต่อได้[A]ไหม

* ก็รู้[A]ว่าน้อง เขาคลั่ง[F#m]ไคล้พี่ รัก[D]พี่ซะจนหมด[E]ใจ ความ[A]สุขน้องเขา ผมขวาง[F#m]ไม่ได้ มีให้[D]แค่คำ[E]อวยพร[A]

** ฝากแฟนผม[Bm]ด้วย ช่วยดู[C#m]แลน้องเขา[F#m]ที หาก[C#m]น้องทำตัวไม่[D]ดี [E]พี่อย่าพึ่งใจ[A]ร้อน[C#]
แฟนผมคน[F#m]นี้ [F#]ยังเด็กค่อน[Bm]ข้างขี้[C#m]งอน ให้เอา[D]น้ำเย็นลูบก่อน [E]แล้วพี่ค่อยสอนก็[A]ได้[E]

*** [A]น้องเขาทิ้งผม[F#m]ไปหาพี่ คน[D]นี้ผมอยากฝาก[E]ไว้ [A]รักน้องเขาเท่า[F#m]ผมได้ไหม ลูก[D]ผู้ชาย[E]ขอกัน[A]

Instru
A F#m | D E x3
A F#m | D E A

( ** , *** , * , ** , *** )

Instru
A F#m | D E x2

[A]รักน้องเขาเท่า[F#m]ผมได้ไหม [D]ลูกผู้[E]ชายขอกัน[A]`},หมูในอวย:{key:`C`,chart:`Intro
C | Dm | G | C | C
Dm | G | C | C

อย่างน้อยก็ควรบอก[Dm]ฉัน [A]อย่างนี้อย่างนั้นก็พูด[C]ไป อย่างน้อยก็ควรบอก[Dm]ไว้ [G]ว่าเธอมีใครอยู่ใน[C]นั้น
บอก[G]ฉัน อย่างคนเคย[F7]รักกัน บอกให้เข้า[C]ใจ
อย่างน้อยก็ควรบอก[Dm]ฉัน [A]ทำอะไรกันไม่เกรง[C]ใจ ให้เขาเข้ามาอยู่[Dm]ในหัวใจ [G]มาทำไมก็ไม่[C]รู้
ปล่อย[G]ฉัน โง่อยู่คน[F7]เดียว... [G]ได้ยัง[C]ไง

* I CAN'T LIVE [Dm]WITHOUT [G]YOU เธอจงมองดูเถิดคน[C]สวย
ไอ้ฉันมันไม่หล่อไม่[Dm]รวย [G]มันหมูในอวยของ[C]เธอ ก็เลยทำ[G]กัน ไม่เกรง[F7]ใจ..[G]กันบ้างเลย[C]

Instru
Dm | G | C | C x2

( * )

อย่างน้อยก็ควรบอก[Dm]ฉัน [G]อย่างน้อยก็ควรบอก[C]กัน
อย่างน้อยก็ควรบอก[Dm]ฉัน [G]อย่างน้อยก็ควรบอก[F]ฉัน[Fm] [C]`},เลี้ยงส่ง:{key:`C`,chart:`Tune down 1/2 tone to Eb

Intro
F G | C Am | F G | F
F G | C Am | F G | C

[Am]เธอไปไม่ลา[G]สักคำ ไม่[F]ทันได้[G]เตรียมใจ [Am]มันกินมันนอน[G]ไม่ได้ น้ำ[F]ตาลยัง[G]ขมปาก
[Am]ทำคนรัก[G]กันให้เจ็บเกือบ[F]ตาย ดั่งเสือที่มันหมด[G]สิ้นลาย เจ็บ[F]มาจนถึงวัน[E]นี้

[Am]ถ้าเธอไม่รัง[G]เกียจกัน พา[F]เขามา[G]ด้วยเลย [Am]มาคุยกันแบบ[G]เปิดเผย เรื่อง[F]เธอกับ[G]คนนั้น
[Am]มีคำถาม[G]เดียวที่อยากจะ[F]ถาม ว่าเขาสมควรแค่[G]ไหนกัน เข้า[F]มาแย่งเธอจาก[E]ฉัน

* ที่เก่าเจ้า[F]เดิมให้มาเจอ ขอให้เธอ[E]อย่าลืมนะ

** เลี้ยง[F]ส่ง ให้[G]ความปวดร้าว[C]ความเศร้าทำเอา[Am]เจ็บ
เลี้ยง[F]ส่ง ให้[G]เธอกับเขา[C]ได้รักกัน[Am]นานๆ
ขอ[F]ให้เธอโชค[G]ดี พ้นจากคนๆ[C]นี้ที่เธอ[Am]ไม่ต้องการ[D7]
เช็คบิลที่[F]ฉันซื้อความเสียใจ ฉันจะจ่าย[G]เอง

Instru
Am | F | G | G

[Am]ทำไมหน้าเศร้า[G]อย่างนั้น งาน[F]เลี้ยงต้อง[G]เลิกรา [Am]เรื่องเราไม่ใช่[G]ปัญหา เพราะ[F]เธอยังมี[G]เขา
[Am]ไม่ควรเศร้า[G]ใจถ้าเลือกจะ[F]ไป ก็ขอให้เธอได้[G]รักกัน ให้[F]นานกว่ารักกับ[E]ฉัน

( * , ** )

Instru
Am | F | G | Asus4 A
F G | C Am | F G | C Am | F G | C Am | D7 | F G

( ** )

Outro
F G | C Am | F G | C`},หัวใจสะออน:{key:`D`,chart:`Intro
D A | G D x2

กว่าจะ[D]รู้จักจำ [A]ใจ[G]ต้องชอกช้ำ[D]อีก [D]กว่าจะคิดเข้า[A]ใจ [G]บางทีมัน ก็สาย[D]เกิน
ผ่าน[D]มาแล้วผ่านไป [A]ยัง[G]ไม่คิดไม่เข็ด [D] [D]ผ่านมาได้ก็บุญ[A]แล้ว เหลือแต่ตัว[G]เปล่าๆ[D]
[D]รักมีไว้ให้[G]ใส่[D]ใจ รักมีไว้[G]ให้เคียง[D]คู่ รักมีไว้[G]ให้เชิด[A]ชู เคียงคู่คนทุก[D]คน

* มีหัวใจ[G]ไม่จำ [A]น้ำคำที่เคยหลอก[D]ลวง [Bm]ไม่เคยห่วงเคย[Em]หวง ว่า[A]ตัวจะช้ำเท่า[D]ไร
ก็หัวใจ[G]เจ้ากรรม [A]ชอกช้ำแล้วยังชอบ[D]ลอง [Bm]ก็ว่าไปตามทำ[Em]นอง ของ[A]คนหัวใจสะ[D]ออน

กว่าจะ[D]รู้สึกตัว [A]ตัว[G]ก็ชอกช้ำอีก [D] [D]เจ็บมาแล้วไม่[A]จำ ไม่[G]จำหัวใจสะ[D]ออน

Instru
D A | G D x4

( * )

** กว่าจะ[D]รู้จักจำ [A]ใจ[G]ต้องชอกช้ำอีก [D] [D]กว่าจะคิดเข้า[A]ใจ [G]บางทีมันก็สายเกิน[D]ไป
ผ่าน[D]มาแล้วผ่านไป [A]ยัง[G]ไม่คิดไม่เข็ด [D] [D]ผ่านมาได้ก็บุญ[A]แล้ว เหลือแต่ตัว[G]เปล่าๆ[D]

( ** , ** , ** )
( Fade out )`},ขี้หึง:{key:`E`,chart:`Tune down 1/2 tone to Eb

Intro
E | E | A | B | C#m | A | B | B x2

[E]ยิ้มให้กับฉันหน่อย แค่หึงเล็ก[G#m]น้อยแค่คอยรัก ได้[A]โปรดอย่า[E]โกรธฉัน ขนาดนั้น อีก[C#m]นานคงขาด[B]ใจ
[E]และไม่ใช่ไม่ไว้ใจ ใจฉัน[G#m]ร้อน หากใครมองนัก ก็[A]เธอช่าง[E]น่ารัก ขนาดนั้น ให้[C#m]มองอยู่ได้[B]ไง

Instru
E | E | A | B

[E]ช่วยเอียงมาหาหน่อย ฉันเฝ้าคอย ที่[G#m]จะบอกรัก ได้[A]โปรดอย่า[E]โกรธฉัน ที่ทำไปนั้น จะ[C#m]ไม่ทำอีกต่อ[B]ไป
[C#m]บางทีฉันก็[B]ยั้งไม่อยู่ [C#m]บางทีฉันก็[B]รู้ แต่ทนไม่ไหว [C#m]บางทีฉันใจร้อนเกินไป โปรด[A]จงเข้าใจ ที่[B]เป็นไปนะ

* เป็นไปด้วย[E]รัก แต่อาจจะขี้หึงเกิน[A]ไป แต่[B]ใจทั้งใจมีแต่[C#m]เธอคนเดียว
รัก[A]เธอคนเดียว ไม่[B]ยอมให้ใครมาเปลี่ยนไป

( * )

[C#m]อยากให้เธอได้[A]รู้ [C#m]เฝ้าดูแล้วเข้า[A]ใจก่อน [C#m]หากใครทำใจฉัน[A]สั่นคลอน เธอ[C#m]จะรู้สึกหึงและ[B]ห่วงไหม

Instru
E | E | A | B | C#m | A | B | B x2

( * , * , * , * )

Outro
E`},น้ำลาย:{key:`G`,chart:`Tune down 1/2 tone to Eb

Intro
G | G
G | G | Em | Em | C | C | D | D

[G]เพียงแค่เธอสบตา เพียง[Em]แค่เธอผ่านมา แค่เพียงได้[C]เคียงข้าง ได้ยินเสียงแค่บางๆ ทำให้ ใจ[D]สั่นสะท้าน
แต่[G]เธอทำให้ต้องผิดหวัง ตอน[Em]ที่เธอบอกฉัน ว่ามันคง[C]ไม่มีวัน ที่เรานั้นได้คู่กัน ก็[D]เพราะเรื่องราวของฉัน

* บ้างก็ว่าฉัน[Em]เป็นคนอย่างนั้น บ้างก็ว่าฉัน[A]เคยทำอย่างนี้ ว่ากันว่าฉัน[C]เป็นคนไม่ดี ว่าแต่ว่าไม่เคย[D]คุยกับฉันซักที

** สรุปว่า[G]ฉันนั้นดูไม่ดี ทั้งที่เธอไม่ดู พอ[Em]ท้าให้เธอได้ดู
เธอก็ดันรู้[C]ดีว่าฉันเป็นอย่างไร จาก[D]น้ำลายของใครต่อใคร

( ** )

Instru
G | G

[G]เพียงแค่เธอบอกมา ว่าเธอ[Em]เห็นมันด้วยสองตา ว่าที่ฉัน[C]ได้ทำไป ได้ทำร้ายหัวใจใคร ไม่[D]ใช่เรื่องราวของฉัน

( * , ** , ** )

[Am]แปลกแต่[C]จริงที่เธอจะ[G]ทิ้งกันไปเพราะ[Em]เหตุนั้น [Am]แปลกแต่[C]จริงที่เราตัด[D]สินกันไปอย่างนั้น

Instru
G | G | Em | Em | C | C | D | D

( * , ** , ** , ** , ** )

Outro
G`},ช่องว่างในหัวใจ:{key:`Am`,chart:`Intro
Am

คงเหมือนเรือ[Am]น้อย ฝ่ามร[F]สุม ก็เหมือนดัง[E]ว่าว ขาดปลิวตาม[Am]ลม
มีความทรง[C]จำ คือความขื่น[F]ขม ใครกันจะ[E]ถมให้ชีวิต[E7]นี้.....เต็ม[Am]

Instru
Am C | Dm F x2

* เคย[Am]เป็นอย่างฉันบ้าง[G]รึเปล่า....[F]พ่อ[G]แม่ทะ[Am]เลาะกัน[G]ทุกวัน[F] [G]
เธอ[Am]เป็นอย่างฉันบ้าง[G]รึเปล่า..[F]ครอบ[G]ครัวแตก[Am]ร้าวไม่[E]ต้องการ[Am]

** อย่าไปจากฉันได้[F]ไหม อยู่กับ[G]ฉัน เพราะฉันไม่มี[C]ใคร
[E]ขอใจจากเธอ[Am]คนนี้ แทนรักที่มัน[G]หายไป ช่วยเติมช่องว่างในหัว[F]ใจ
ก็เพราะ[G]เธอ คือคน[E]สุดท้าย.....ที่[Am]ฉันมี

Instru
Am C | Dm F x2
Am G | F x3
Am E | Am

เรื่องราวของ[Am]ฉัน เธอรับได้[F]มั้ย สิ่งที่ฉัน[E]เป็น ยิ่งกว่านิ[Am]ยาย
เธอคือความ[C]รัก ที่ฉันขาด[F]หาย หากขาดเธอ[E]ไป ฉันคงไม่เหลือ....[E7]ใคร[Am]

( * , ** , ** )`},รั้วทะเล:{key:`Em`,chart:`Intro
Em x8

[Em]ลมทะเลพัดเรื่องราวทะเล ริมทะเลอยู่ไม่ไกลชายฝั่ง ใต้ทะเลเคยมีปะการัง แต่ต้องพังพ่ายไปเพราะใจคน
ในทะเลมีกุ้ง หอย ปลา ปู ปะการังเป็นที่อยู่ที่กิน ทะเลสุข คนสุขทุกแดนดิน ทะเลสิ้น คนเศร้าจนเหงาตา

* ทะเล[D]ก็มีชี[Em]วิต (ชีวิต) ทะเลก็[G]มี [D/F#]หัวใจ [Em](หัวใจ) ไปเที่ยว[D]ทะเลกัน[Em]ไหม (ไป) ไปดำ[G]ดูปะ[D/F#]การัง[Em]

Instru
Em x8

[Em]ลมทะเลพัดความเศร้ามาเยือน คอยย้ำเตือนว่าทะเลจะวิกฤต
ใต้ทะเลต้องล้มตายหลายชีวิต เพราะคนผิดโถมทำลาย ณ ชายฝั่ง
ทำทะเลให้คงเป็นทะเล เติมทะเลด้วยแนวรั้วปะการัง
โลกทะเลจะได้ดูไม่น่าชัง โลกมนุษย์ก็จะยังคงน่าอยู่

( * )

Instru
Em x16
Em | E | E | E

( * , * )

Outro
Em x8`},เป็นแฟนกันตั้งแต่เมื่อไหร่:{key:`A`,chart:`Intro
A | D | A | E | F#m | C#m | Bm E | A

ยอมแพ้ความ[F#m]พยายามที่เธอคิดจะ[C#m]นอกใจ ขอชมได้[Bm]มั้ยว่าเธอสุด[E]ยอดจริง[A]ๆ
ทั้งที่[D]ดูแลอย่างดี รู้ตัวอีก[C#m]ทีก็โดน[F#m]เธอทิ้ง [Bm]เธอไปแอบปิ๊งกันตอน[E]ไหน

* โอ๊ยมัน[Bm]งง โอ๊ยมันโง่ โอ๊ยมัน[C#m]ซวยแท้ๆ คิดแล้ว[D]อยากจะฟ้องแม่[E]ให้มาเล่น[A]เธอ
โอ๊ยมัน[Bm]จุก โอ๊ยมันเจ็บ โอ๊ยมัน[C#m]อยากขวิดเธอ มา[D]เล่นทีเผลอให้ตก[E]ใจ

** ไปเป็นแฟนกันตั้งแต่เมื่อ[A]ไหร่ เวลาตอนไหนเอาไปจีบ[C#m]กัน
พลอดรักกันให้[D]เตลิด เชิญรักกันให้[C#m]ตลอด ใครจะตาย[Bm]ช่างหัว[E]มัน
ไปเป็นแฟนกันให้ฉ่ำหัว[A]ใจ แต่ขอได้มั้ยไปรักกันให้ไกล[C#m]ๆ
โบกมือบ๊ายบายเลย[D]เธอ เจ็บจนหัวใจ[C#m]จะขาด ต้องมาปาด[Bm]น้ำตา [E]โถควายต้องมาร้องไห้โฮ[A]

Instru
A | C#m | Bm E | A

เจ็บแทงคน[F#m]จนใจระทวยยังไม่รู้[C#m]ผิดเรื่องใด เธอทำลง[Bm]ได้ยังไง[E] อยากถามซัก[A]คำ
เสียน้ำ[D]ตาเสียเชิงชาย ไม่รู้จะ[C#m]อายหรือ[F#m]จะขำ [Bm]ที่โดนเธอทำเธอย่ำ[E]ยี

( * , ** )

Instru
A | C#m | Bm E | A | D | C#m F#m | Bm | E

( * , ** )

[Bm]โถควายต้องมา[E]ร้องไห้[A]โฮ[Bm] [E] [A7]`}},gn={เพียงกระซิบ:{key:`D`,chart:`Tune down 1/2 tone to Eb

Intro
D | F#m | Bm | G A x2
D

[D]เพียง กระ[F#m]ซิบบอก [G]บอก[A]ฉันสัก[D]คำ
[G]เธอ[A]ไม่รัก [F#m]ไม่อยาก[Bm]จดจำ [Em]จำจดความสัม[A]พันธ์

[D]ครั้งก่อน เคย[F#m]หวานชื่น [G]ต่าง[A]คนเว้า[D]วอน
[G]รอย[A]ความรัก [F#m]เกินกว่า[Bm]จะถอน [Em]เลือน[A]จากจิต[D]ใจ

* [Em]รักละมุนละ[A]ไมติดตรึง[D]ไว้ในความทรง[Bm]จำ
[Em]ทุกๆการกระ[A]ทำจดจำ[D]ไว้
[Em]พิษรักรอยระ[A]บมขื่นและ[D]ขมระทมทรวง[Bm]ใน
จดจำ[G]ไว้จน[A]ชีพวาย

** หาก [D]ความรัก[F#m]ชื่น [G]ยั่ง[A]ยืนแสน[D]นาน
[G]ใจ[A]ดวงนี้[F#m]คงไม่[Bm]แหลกราญ [Em]ช้ำ[A]ชอกกว่า[D]ใคร

Instru
D | F#m | Bm | G A x2
D

( * , ** )

[Em]ช้ำ[A]ชอกกว่า[D]ใคร[Bm] [Em]ช้ำ[A]ชอกกว่า[D]ใคร[Bm]
[Em]ช้ำ[A]ชอกกว่าใคร[Bb] กว่า[C]ใคร[D]`},กระเป๋าแบนแฟนยิ้ม:{key:`G`,chart:`Intro
Em | Bm | Em | Bm
C | Bm | Em | G x2
C

เกิดในครอบ[G]ครัวระดับปานกลาง แต่ชีวิต[Em]มันดันอยู่ในกรุง เมื่อความรัก[Am]ได้บังเกิด มันก็เลย[D]ต้องทำทุก[G]อย่าง
เก็บเงินทั้ง[G]เดือนมาผ่อนคอนโด กว่าจะได้[Em]โทรศัพท์ไอโฟน ดูหนังที่[Am]ซีนีเพล็กซ์ เดินเล่นกัน[D]ที่เซ็นทรัล[G]เวิลล์[G7]

* หรือว่าความ[C]รักยิ่งใหญ่[D]กว่าเงินในกระ[G]เป๋า ไม่[D/F#]เคยคิด[Em]เลยว่าดอกเบี้ยบาน[Am]ในธนา[D]คารเท่าไหร่[G] [Dm] [G7]
[C]ถ้า[D]เงินไม่มีสัก[G]บาทจะ[D/F#]แต่งกัน[Em]ไหม กับรักที่ทร[Am]หดเกิน[D]ไป กับคนๆ[C]หนึ่ง(โหด[Am]เกินไป [D]กับคนๆหนึ่ง)[G]
(โหด[Am]เกินไป กับ[D]หัวใจ[Am]ของคนๆ[D]หนึ่ง)[G]

Instru
C | D | C | D

ตกเย็นต้อง[G]ไปที่ผับไฮโซ ขับไปด้วย[Em]รถญี่ปุ่นคันโต ก่อนนอนต้อง[Am]มีเมสเสจ พิมพ์บอกเธอ[D]ว่านอนฝัน[G]ดี
อยากไปเหลือ[G]เกินรีสอร์ทดีๆ ได้ตั๋วเครื่อง[Em]บินมาอย่างฟรีๆ อยากมีที[Am]วีรุ่นใหม่ ตรงเข้าไป[D]ที่พาวเวอร์[G]บาย[G7]

( * )

Instru
G | D/F# | Em | D | Am | D | G | G7

ก็มันรักจริงมาจากดวงใจ ไม่เคยสนใจลำบากยังไง ก็เลยต้อง[Am]มาพิสูจน์ ไม่ว่าจะ[D]เป็นเงินเท่า[G]ไหร่[G7]

( * )

Outro
G | D/F# | Em | D | Am | D | G | G7
G | G | D/F# | Em | D | Am | D | Am | D | Am | D | G`},ทนได้ทุกที:{key:`A`,chart:`Intro
D E | C#m F#m | D | Bm E | A | A

เจ็บและช้ำ[Bm]มากี่[E]ครั้ง พลาดและพลั้งมากี่[A]หน หาก[F#m]จะเป็นเธอ[Bm]อีกสักคน [E]มันก็คงไม่ต่าง[A]กันเท่าไร[F#]

* หากเธอ[Bm]คิดทำอย่าง[E]นั้น หากจะ[A]ทิ้งกัน ก็[C#m]คงตาม[F#m]ใจ
เจ็บยัง[Bm]ไงคงไม่ตาย [E]เพราะฉันต้องอยู่[A]อีกนาน

** หากจะตายก็ตาย[D]ไป[E]แล้ว เจอะอีกที[C#m]จะซักเท่า[F#m]ไร (เท่าไร)
ใจเจ็บ[Bm]มาแล้วกี่[E]ครั้ง จะช้ำแค่ไหนไม่เห็น[A]มันตายสักที

*** หนักกว่าเธอก็เจอ[D]มา[E]แล้ว แต่ก็ทนมาได้[C#m]ทุกที ทุก[F#m]ที
ใจมัน[Bm]แกร่งและพร้อม จะ[E]รับคราวนี้ ฉัน[A]คงไม่ตาย

Instru
Bm | E | A | F#m | Bm | E | A | F#

( * , ** , *** )

ใจมัน[Bm]แกร่งและพร้อม จะ[E]รับคราวนี้ ฉัน[A]คงไม่ตาย`},คนหนังเหนียว:{key:`Am`,chart:`Intro
Am | Am | C | F G
Am | C | F | G x3
F | G

[Am]ประตูโรง[C]งานปิดแล้วตัว[F]เรา ปะกะตูปิดอีกแล้วเหรอ(ปิด) ก็ถึง[G]คราวหมองหม่น[Am]สี
หนทางมืด[C]มนจะมีกี่[F]คน (นั่นนะซิ) มาเข้าใจ[G]เห็นใจ
[Am]อยู่เพื่อ[C]งาน ทำเพื่อ[F]เงิน (ได้กี่ตังค์กันเชียวฮะ) เดือนละไม่[G]เท่าไหร่
[Am]ไม่พอยา[C]ไส้เลี้ยงลูกเลี้ยง[F]เมีย ก็มีเมียหลายคนนี่ (มีคนเดียวแต่บ่น)
[F]ได้เป็นวันๆ (บ่นจริงๆแล้วแกอีกต่างหาก)[G]
[Am]เป็นกรรม[C]กรเร่ขายแรง[F]งาน [G]นั่นมันแสนลำบาก
ชีวิต[Am]ทุกข์ยาก[C]ค่าหยูกค่า[F]ยา ค่าโน่นค่า[G]นี่ ค่าน้ำ[Am]ค่าไฟ
บ้านต้อง[C]เช่าล่ะค่าข้าวค่า[F]เหล้า (สำคัญนะค่าเหล้า ขนาดไม่กินเบียะนะ)[G]
แล้วจะ[Am]เหลืออะไรล่ะ สิ้นเดือนสุด[C]ท้ายจะให้ทำยังไง (มันก็นั่นนะซินะ) เพ[F]ราะเขาเลิกจ้างแล้ว[G] [F] [G]

* คิด[C]ขอทาน [F]ละอายใจ[C]อยู่ คิดขอ[F]ทาน ละ[C]อายใจอยู่
สะ สะ สองมือ[F]ยังดี สะ สะ สองขา[C]ยังอยู่ สะ สะ สองมือ[F]ยังดี ก็สองขา[Am]ยังเดิน [G]นั่นเด่ะแต่ใจไม่กล้า[F] [G]
[F]อยากตัด[G]ใจหวนกลับคืนสู่[C]บ้านนา ก็หมด[G]ปัญญาเขาแย่งที่นา[F]ไปแล้ว[G]

Instru
Am | C | F | G x3
F | G

( * )

[Am]ตึกรามใหญ่[C]โตถนนมาก[F]มาย [G]อีกรถรา[Am]ก็ขวักไขว่
ย่ำเดิน[C]เรื่อยไปสายตาจับ[F]จ้อง [G]ที่ป้ายรับ[Am]คนงาน
ค่ำลงแล้ว[C]ร้านรวงก็[F]ปิด (ปิดทำไมห้ะ นั่นนะสิ โธ่กลัว[G]โดนปล้นมั้ง)
แหล่งรา[Am]ตรีเบ่งบานนะ[C]ซิ สถานบริ[F]การสาวน้อยทำงาน (ก็ต้องจ้ำจ้ะ จ้ำจ้ะ)[G]
[F]กันตัวเป็นเกลียว (แล้วมีเงินเหรอ[G]จะไปจ้ำจ้ะกับเค้าเนี่ย)
เป็นชายอย่าง[Am]ฉันมันก็น้อย[C]ใจ(เนี่ยะ[F]น้อยใจ) [G]ขายใครไม่[Am]ออก
เหมือนทุย[C]บ้านนอกจะมีก็[F]แรง [G]ที่เอาไว้[Am]ไถนา
หมดเรี่ยวแรง[C]ยังเข้าโรงฆ่า[F]สัตว์ (เจ็บใจจริงๆเลย) มันยัง[G]ได้ราคา[Am]`},รักคนมีเจ้าของ:{key:`A`,chart:`Intro
A | Asus4 A | A | Asus4 A

ไม่[A]ทราบมันเป็นไรไม่[C#m]รู้ว่ามาไง อา[F#m]การรักเธอ [F#]ก็รู้[Bm]มีคนจองยังบ้า[E]ไปยืนมอง ตก[A]เย็นก็เพ้อ[E]
ยิ้ม[A]ให้เมื่อเจอกันก็[C#m]ฟลุ๊กไปวันๆ ไม่[F#m]กล้าขอเบอร์ [F#]ก็รู้[Bm]เธอมีแฟนไม่ได้[E]จะไปแทนที่คนของ[A]เธอ[A7]

* ไอ้คนมาที[D]หลังก็เศร้าต่อ[E]ไป แต่อดใจไม่[A]ไหวเมื่อได้[E/G#]ใกล้กับ[F#m]เธอ
จะจุกตายอยู่[Bm]แล้วนะ ถ้า[D]รักนี้ไม่ได้บอก[E]เธอ

** หลงรักคนมี[D]เจ้าของแอบมองอยู่[E]ทุกวัน ไปหลงชอบแฟนชาว[C#m]บ้าน
ทั้งที่[F#]รู้ตัว คน[Bm]น่ารัก ถูกใจ[E]นักไม่เคยเป็นอย่าง[A]นี้[A7]
หลงรักคนมีเจ้า[D]ของแอบมองอยู่[E]เช้าเย็น ก็รู้ว่าคงทำได้[C#m]แค่เท่า[F#]นี้ แค่[Bm]พบเธอ คิด[E]ถึงแล้วนอนฝันดี[A]

Instru
A | Asus4 A

ไม่[A]ได้จะเกเรไม่[C#m]คิดไปโมเม แย่ง[F#m]แฟนของใคร [F#]ก็แค่[Bm]เป็นอาการของผู้[E]ที่นานๆจะแอบ[A]รักใคร[E]

Instru
A | C#m | F#m | F# | Bm | E | A | A7

( * , ** )

[D]ได้พบเธอ ได้[E]คิดถึง เลยนอน[A]ฝัน[D]ดี[C#m] [Bm] [A]`},เด็กปั้ม:{key:`F`,chart:`Intro
Bb Gm | F Dm x2
F | Dm | Bb | C7 | F | Bb | C7 | F | C7

ข้อย[F]จากอีสานหลายปี เข้ามาอยู่กรุงศิวิไลซ์[Dm]เลิศฟ้า ทำงานแลกกับเงินเลี้ยงชีวา
บริการ[F]เพิ่มพลัง[Gm]ให้รถรา คนเขาขาน[C7]นามว่าเป็นเด็กปั๊ม[F]น้ำมัน
ตื่นแต่[Dm]เช้าเพราะกลัวไม่ทัน ถ้า[F]ตื่นสาย[Dm]เราพอรู้กัน [F]ค่าแรงงานนั้น[C]มันสำมะคัญจริง[F]เออ
แตรรถ[F]บีบก็รีบลุกโกรกกราก เป็นความลำบากที่ข้อยต้องเจอ
เช้าจนดึกเงียบเย็นยิ่งเซ่อ โอ้ละเหนอข้อย[F]มันง่วง[C7]นอน

Instru
F | Dm | Bb | C7 | F | Bb | C7 | F | C7

* แต่ง[F]ตัวกาบ่แม่นสำอาง ย้อนข้อยบ่มีสตางค์จับ[Dm]จ่ายถ่ายถอน
ชุดทำงานเด็ก[F]ปั๊มนั่นแหละชุด[Gm]นอน คู่ชม คู่[F]ควง คู่เว้า[Gm]วอน ข้อยยังบ่ออน[C7]ซอน ย้อนข้อยมันยัง[F]จน
สิมี[Dm]ไผมาสนใจ[F]เรา ผู้[Dm]อับเฉา เราต้อง[F]จำทน เก็บดวง[Bb]ใจจนจน มอบ[C7]เพื่อคนรัก[F]จริง

** มีรถ[F]เก๋งขี่ก็เข้าทีดีดอก ข้อยคนบ้านนอกคือสิบ่กล้าแอบอิง
ข้อยจึงต้องเฉยดูอยู่นิ่ง เพราะจนทุกสิ่งเลยไม่สุง[F]สิงกับใคร

Instru
Bb Gm | F Dm x2
F | Dm | Bb | C7 | F | Bb | C7 | F | C7

( * , ** )

Outro
F C7 | Bb F`},บุษบา:{key:`Bm`,chart:`Intro
Bm D | G F# x8

[Bm]บุษ[D]บาเกิดมา[G]กับความสด[F#]ใส [Bm]โลก[D]ของเธอนั้น[G]มีดอกไม้ในหัว[F#]ใจ
[Bm]วัน[D]ทั้งวันชื่น[G]ชมชอบร้อยมา[F#]ลัย [Bm]โลก[D]สดใสไป[G]ด้วยมาลัยของ[F#]เธอ
[Bm]ดอก[D]ไม้นานา[G]พรรณ [F#]สี[Bm]สันมาก[D]มายกัน[G]ไป[F#]
[Bm]กลิ่น[D]หอมรัญจวน[G]ใจ [F#]ประ[Bm]ดับไว้ให้[D]โลกนี้สวย[G]งาม[F#]

Instru
Bm D | G F# x4

* [Bm]บรรจง[D]ร้อยเป็นมา[G]ลัย [F#]ส[Bm]นุกสุข[D]ใจหนัก[G]หนา[F#]
[Bm]เป็นประ[D]จำทุกวัน[G]เวลา[F#] ไม่เคย[Bm]เหนื่อยล้า[D]กับมา[G]ลัย[F#]

Instru
Bm D | G F# x4

[Bm]แล้วเธอตื่นมา[D]กับความผิด[G]หวัง ในวัน[F#]นี้ โลก[Bm]ที่เคย[D]ดีไม่มีดอก[G]ไม้เหลือ[F#]อยู่
[Bm]โลก[D]สดใสมัน[G]เป็นอะไรก็[F#]ไม่รู้ [Bm]เห็น[D]เห็นกันอยู่ [G]จู่จู่ก็หาย[F#]ไป
[Bm] [D] [G]ดอกไม้มัน[F#]หายไป [Bm] [D]จาก[G]โลกอันกว้าง[F#]ใหญ่
Bm | D | G | F#

( * )

Instru
Bm D | G F# x8

[Bm]แล้วบุษ[D]บาก็พบว่าความ[G]จริงนั้น [F#]โลก[Bm]ที่มัน[D]ไม่มีดอก[G]ไม้เหลือ[F#]อยู่
[Bm]เพราะ[D]เธอเด็ดไป[G]มากมายเท่าไรก็[F#]ไม่รู้ [Bm]เด็ด[D]ไปไม่เคยดู [G]จะเหลืออยู่ได้[F#]อย่างไร

Instru
Bm D | G F# x4

( * )

Instru
Bm D | G F# x8
Bm D | G F# | Bm D | G | G | G | G | F#`},ขวานบิน:{key:`E`,chart:`Intro
F#m | B | G#m | C#m
A | G#m | F#m B | E C#m | F#m B | E

[F#m]เธอช่างงามกว่าใคร พูดจาก[B]ใจไม่ได้แกล้งอำ ยิ่งกว่า[G#m]นางในฝันไม่มีถ้อย[C#m]คำจะอธิบาย
[F#m]ยอมให้เลยหมดตัวอย่างไม่[B]กลัวที่จะอดตาย หากมี[G#m]เธอข้างกายให้ทำอะไรยัง[C#m]ไงก็ยอม
[F#m]ฉัน เป็นเพียงแค่ชายขี้[G#m]เหงา ได้เจอะน้อง[A]สาว แล้วหัวใจ[B]สั่นห้ามมันไม่[E]ไหว
อยากกดเบอร์[F#m]โทร บอกแม่ว่าเจอสะ[G#m]ใภ้ แต่ว่าทำ[A]ไมทำไมไม่[F#m]มาให้ไวกว่า[B]นี้

* ผิดที่[A]ฉันได้เจอไม้งาม ยามที่[G#m]ขวานของฉันบิ่นลง ไม่อาจ[F#m]ฟันไม้งามให้[B]ลงมาเป็นของ[E]ฉัน
แค่ดวง[A]ใจที่ขึ้นสนิม คิดจะ[G#m]ฟินคงได้[C#m]แค่ฝัน ไม่มี[F#m]ทางได้ฟันเพราะ[B]ขวานของฉันไม่[E]คม

Instru
F#m B

[F#m]คนที่มีบาปกรรม เจอแต่[B]ความเสียใจประจำ มันก็[G#m]อาจมีเพ้อมีฝันแต่เพียงไม่[C#m]นานก็คงรู้ตัว
[F#m]ขอโทษเธอสักคำ หากไป[B]ทำให้เธอต้องกลัว ที่พูด[G#m]จาลิ้นรัว ว่ารงว่ารักอะ[C#m]ไรให้ฟัง

** [F#m]เป็น ได้เพียงแค่ชายขี้[G#m]เหงา ได้เจอะน้อง[A]สาว แล้วหัวใจ[B]สั่นห้ามมันไม่[E]ไหว
อยากกดเบอร์[F#m]โทรบอกแม่ว่าเจอสะ[G#m]ใภ้ แต่ว่าทำ[A]ไมทำไมไม่[F#m]มาให้ไวกว่า[B]นี้

( * )

Instru
A | G#m | F#m B | E | A | G#m C#m | F#m B | E

( ** , * )

แค่ดวง[A]ใจที่ขึ้นสนิม คิดจะ[G#m]ฟินคงได้[C#m]แค่ฝัน ไม่มี[F#m]ทางได้ฟันเพราะ[B]ขวานของฉันไม่[E]คม
หมดทางจะ[F#m]รักกันเพราะ[B]ขวานของฉันไม่[E]คม`},ดีเกินไป:{key:`D`,chart:`Intro
D | A | Bm | G A | D | A | Bm | Bm x2

ก่อน[D]วันนั้น สอง[A]เราผูกพันคล้าย[Bm]เพื่อน เธอเคย[D]เตือน ให้[A]คงดั่งเพื่อนรัก[Bm]ไว้
[D]แต่[A]ในใจคอย[Bm]หวังให้เราผูกพันกันมากกว่า[Em]เพื่อนดี จึงให้[A]เธอทั้งใจ
ผิด[D]ใช่ไหม ที่[A]ฉันห้ามใจไม่[Bm]อยู่ ก็[D]น่าจะ[A]รู้ ที่ทำเพื่อ[Bm]คำว่ารัก
[D]แค่[A]คำที่เธอ[Bm]คอยย้ำคอยห้ามใจฉันมันยิ่งกว่า[Em]เชื้อเพลิง ที่คอย[A]เผาใจ

* เลิกพูดได้[D]ไหม ว่า[A]ฉันดีเกิน[Bm]ไป นั่นหรือเหตุ[G]ผลที่[A]ให้ได้
[D]ไม่รัก[A]ก็อย่าทำ[Bm]เห็นใจ[G] [A]
ถ้า[D]เลือกจะ[A]ไป แค่บอกความ[Bm]จริงเท่านั้น [G]อย่ามาฆ่ากันด้วยคำว่า ดีเกินไป

Instru
D | A | Bm | G A | D | A | Bm | Bm x2

จาก[D]แววตา คิด[A]หรืออ่านใจไม่[Bm]ออก ไม่[D]ต้องปิด[A]บัง ซ้ำเติมด้วย[Bm]คำหวานๆ
[D]ถ้า[A]หากมีใจ[Bm]ต่อว่าแรงๆ ให้ฉันทำใจได้[Em]ง่ายลง ก็อยาก[A]ให้เข้าใจ

( * , * )

Instru
D | A | Bm | G A | D | A | Bm | Bm x2
D | A | Bm | G A

[D]อย่ามาฆ่ากัน[A]ด้วยคำว่า ดีเกิน[Bm]ไป (ว่าดีเกินไป) [D]ฉันมันไม่[A]ดีพอใช่[Bm]ไหม หรือ[G]เธอมีคน[A]ใหม่
[D]อย่ามา[A]ใช้เลยได้คำว่า [Bm]ดีเกินไป[D]`},สาหัส:{key:`F#m`,chart:`Intro
F#m D | F#m D | F#m D | F#m D

[F#m]ฉันมีเรื่อง[D]หนึ่งอึกอัดใจ [F#m]ฉันมีเรื่อง[D]ใหญ่จะบอก
[F#m]เรื่องเดิมเรื่อง[D]เก่าเรื่องเหล่านั้น [F#m]เรื่องเธอกับฉัน[D]ที่คิดไม่ออก

* [A]หากมีวัน[E]ไหนที่เธอถูก[B]ทิ้ง แล้วเธอได้[F#m]เข้าใจ [D] [A]เธอโดนทำ[E]ร้ายให้ใจแหลก[B]เละ แล้วเธอจะ[F#m]รู้[C] [B]
[A]ว่ายังมี[E]ฉันที่เคยชอก[B]ช้ำ เพราะเธอเฝ้า[F#m]ดูอยู่ เธอจะ[D]รู้ ว่าตอน[E]นี้ ฉันสาหัส[F#m] [D] [F#m] ( มัน[D]สาหัส )

Instru
F#m D | F#m D

[F#m]เหมือนคนใกล้[D]ตายกระ[F#m]หายน้ำ [D]เหมือน[F#m]โดนไข้ทำ[D]ให้มันยิ่ง[F#m]ทรุดหนัก[D]
[F#m]เหมือนคนร่อน[D]เร่ไร้[F#m]ที่พึงพัก [D]เหมือน[F#m]คนไร้[D]หลักแต่[F#m]รักจริง[D]

( * )

Instru
F#m D | F#m D | F#m D | F#m D

( * )

[E]เธอโดนทำร้ายให้ใจเหี่ยว ก็เธอคนเดียวที่เป็นอื่น มากมายแค่ไหนฉันขมขื่น เพราะ[C#]เธอ

( * )

มันสา[F#m]หัส[D] [F#m] [D]ฉันสา[F#m]หัส[D] [F#m] [D]มันสา[F#m]หัส`},ไม่อยากพกเมีย:{key:`Fm`,chart:`Intro
Fm | Fm | Fm | Eb | Fm | Fm
Fm x6

ไม่อยากเอาเมียมา[Ab]เลย นะงานเนี้ย ไม่อยากเอาเมียมา[Fm]เลย
กลัวเพื่อนมัน[Fm]เย้ย กลัวเพื่อนมันเย้ย ว่ากลัวเมีย
ใช่จะไม่เอา[Fm]มา ก็ไม่ได้ เพราะว่าไม่[Ab]มีเบี้ย
ต้องขอเบี้ย[Fm]เมีย ต้องขอเบี้ยเมีย มาช่วยงาน
ไม่อยากเอาเมียมา[Ab]เลย แม่ทูนหัว เพราะทำให้ผัวรำ[Fm]คาญ
จะเมาให้[Fm]คลาน จะเมาให้คลาน ก็เกรงใจ
จะคุยกับแม่[Fm]หม้าย ก็ไม่สนุก เมียตาลุก[Ab]เป็นไฟ
ต้องนั่งเป็น[Fm]ใบ้ ต้องนั่งเป็นใบ้ น่ารำคาญ

* ไม่อยากเอามา[Ab]เลย แม่คุณเอ๋ย อยากให้นอนอยู่[Fm]บ้าน
มาแล้วรำ[Fm]คาญ มาแล้วรำคาญ ที่กวนใจ
พอยกแก้วดื่ม[Fm]เหล้า เข้าไปนิด เธอคอยสะ[Ab]กิด.เอาไว้
งานนี้เลย[Fm]ไม่ งานนี้เลยไม่ ไม่ได้เมา

** ไม่อยากเอาเมียมา[Ab]เลย นะงานเนี้ย ไม่อยากพกเมียเลย[Fm]เรา
เพราะไม่ได้[Fm]เมา เพราะไม่ได้เมา ต้องนั่งเซ็ง
ขอกลับก่อนเพื่อน[Fm]เอย อยู่ไม่ได้ ขืนอยู่ไป[Ab]ยิ่งเซ็ง
เมียบ่นเหย็ง[Fm]ๆ เมียบ่นเหย็งๆ ว่าง่วงนอน

Instru
Ab | Ab | Fm | Fm | Fm | Fm | Fm | Fm | Ab | Fm | Fm | Fm

( * , ** )

Outro
Fm x6`}},_n={...ln,...un,...pn,...mn,...hn,...gn,191:{key:`Am`,chart:`Intro
Am | Am | Dm | Dm
G | G | Am | Am G

[Am]ขออภัยวันนี้ที่ผมโทร[Dm]มารบกวน
[Am]เพราะผมมีเหตุร้ายเหตุด่วน
ต้อง[Dm]ขอแจ้งความ
ผมสิ้น[G]ไร้หนทาง
ฝากหมวดช่วยติด[Am]ตามให้[G]ที

[Am]ผมโดนคนหนึ่งคนขโมยสิ่งของ[Dm]สำคัญ
[Am]ของสำคัญสิ่งนั้นก็คือใจ[Dm]ผมคนนี้
ได้แล้วหาย[G]ทันที ฝากคุณพี่ช่วย[Am]ทีล่ะกัน

รูปร่าง[G]พอดี คิ้วดกดำ หน้าตา[C]งาม
เธอชอบพูด[Dm]คำหนึ่งคำ พูดซ้ำๆ ว่า[E]รัก

* จับเธอ[C]ด้วย หมวดช่วยจับหน่อย
อย่าปล่อยให้[G]เธอลอยนวล
อย่าให้เธอเที่ยวไป[F]ก่อกวน
ฉกดวงใจของ[E]ใครต่อใคร
จับเธอ[C]แล้ว หมวดช่วยส่งข่าว
จะเอาของ[G]กลางกลับมา
คนใจร้ายหนี[F]ไปไม่ลา
หมวดช่วยค้นหา[E]เธอให้ที (โว้ว โวว โวว)

[Am]ผมไม่คิดไม่ฝันว่าเธอจะ[Dm]ทำกันได้
[Am]เพราะรักเธอจึงหลงไว้ใจ
เลย[Dm]เป็นอย่างนี้
เห็นหน้าตา[G]ดีๆ เธอไม่น่าหลอก[Am]กันได้ลง

Instru
Am | Am | Dm | Dm
G | G | Am | Am x2

รูปร่าง[G]พอดี คิ้วดกดำ หน้าตา[C]งาม
เธอชอบพูด[Dm]คำหนึ่งคำ พูดซ้ำๆ ว่า[E]รัก

* จับเธอ[C]ด้วย หมวดช่วยจับหน่อย
อย่าปล่อยให้[G]เธอลอยนวล
อย่าให้เธอเที่ยวไป[F]ก่อกวน
ฉกดวงใจของ[E]ใครต่อใคร
จับเธอ[C]แล้ว หมวดช่วยส่งข่าว
จะเอาของ[G]กลางกลับมา
คนใจร้ายหนี[F]ไปไม่ลา
หมวดช่วยค้นหา[E]เธอให้ที (โว้ว โวว โวว)

[Am]ขออภัยวันนี้ที่ผมโทร[Dm]มารบกวน
[Am]เพราะผมมีเหตุร้ายเหตุด่วน
ต้อง[Dm]ขอแจ้งความ
ผมสิ้น[G]ไร้หนทาง ฝาก 191 ตามให้ที
นะ.. เอ้อว !

Instru
Am x4
Am | Am | Dm | Dm
G | G | Am | Am
Am | Am | Dm | Dm

ผมสิ้น[G]ไร้หนทาง ฝาก 191 ตามให้ที

Instru
Am x3`},นะหน้าทอง:{key:`A`,chart:`Intro
A | Amaj7 | D | D x2

[A]ใครต่อใครที่มองเข้ามา [Amaj7]มีแต่คนอิจฉาที่ฉันได้[D]ครองหัวใจของเธอไว้ แต่ฉันยังคงไม่มั่นใจ
[A]รู้แค่เพียงว่าเธอสำคัญ [Amaj7]เป็นสิ่งเดียวที่ฉันไม่มีวัน[D]ยอมให้ใครมาแย่งไป
ขอให้ฉันได้เก็บไว้[A]คนเดียว [Amaj7]

* ฉันจึง[Bm]เป่าคาถาเพื่อให้เธอหลงไหล ให้ทองที่[C#m]แปะหน้าฉัน ทำให้เธอคลั่งไคล้
จะ[F#m]ขอเอาความมารักฉันมาผูกไว้ให้ในหัวใจเธอมี[B7]แต่ฉัน
ฉันจึง[D]เป่าคาถาเพื่อให้เธอหลงรัก ให้[E]ลืมผู้บ่าวเป็นร้อย ที่มันคอยมาทัก
และ[F#m]ขอให้ความรักนี้ไม่มี[E]เสื่อมคลาย โอมมมม

[A]ขอให้เธอรักฉันคนเดียว[E/G#]ตลอดไป [F#m]ไม่มีใครอีกแล้วที่ทำ[D]เธอหวั่นไหว
อยาก[A]ขอให้รักฉันบังสายตา [E/G#]ให้เธอมองมาที่ฉันคน[Bm]เดียวจะได้ไหม
ไม่อยากให้เธอ[D]หลงรักใคร นอกจากฉัน

Instru
A | Amaj7 | D | D

[A]ฉันคงได้แต่ภาวนา [Amaj7]หวังแค่เพียงคาถาที่มี จะ[D]คอยมัดใจของเธอไว้ ขอให้ความรักสดใส
[A]กลัวว่าเธอจะหมดรักกัน [Amaj7]กลัวว่าใครคนนั้นจะ[D]คอยมาทำให้เธอนั้นเปลี่ยนไป
ฉันก็คงต้องปวดใจ[A]คนเดียว [Amaj7]

( * )

[B]ขอให้เธอรักฉันคนเดียว[F#/A#]ตลอดไป [G#m]ไม่มีใครอีกแล้วที่ทำ[E]เธอหวั่นไหว
อยาก[B]ขอให้รักฉันบังสายตา [F#/A#]ให้เธอมองมาที่ฉันคน[C#m]เดียวจะได้ไหม
ไม่อยากให้เธอ[E]หลงรักใคร นอกจากฉัน

(ฉันจึง[B]เป่าคาถาเพื่อให้เธอหลงไหล ให้ทองที่[F#/A#]แปะหน้าฉัน ทำให้เธอคลั่งไคล้)
(ฉันจึง[G#m]เป่าคาถาเพื่อให้เธอหลงรัก ให้[E]ทองที่แปะหน้าฉัน ทำให้เธอคลั่งไคล้)
อยาก[B]ขอให้รักฉันบังสายตา [F#/A#]ให้เธอมองมาที่ฉันคน[C#m]เดียวจะได้ไหม
ไม่อยากให้เธอ[E]หลงรักใคร นอกจาก[B]ฉัน`},ดวงเดือน:{key:`E`,chart:`Intro
E | A | C#m A | B

[E]คืนนี้จันทร์สว่าง แต่[G#m]ใจฉันมันอ้างว้าง
[A]เธอที่เคยเคียงข้าง [B]อยู่ห่างกันแสนไกล

กลาง[E]แสงจันทร์คืนหนึ่ง ก็[G#m]เคยสัญญากันไว้
[A]ขอให้เธอเป็นจันทร์ของใจ [B]ส่องนำทางให้ฉัน

[C#m]วันที่เราห่าง[A]ไกล หัวใจยัง[E]ห่วง ไม่เคยจะ[B]ห่าง
[C#m]คืนที่เราห่าง[A]ไกล หัวใจอ้างว้าง [E]ฉันมีเพียง[B]เธอ

* ก็มันคิด[E]ถึงเธอ อยากบอกกับเธอ[B/Eb]เอาไว้
อยากรู้เธอเป็น[C#m]ยังไง สบายดีอยู่[A]หรือเปล่า
ก็มันคิด[E]ถึงเธอ บอกผ่านคืนที่[B/Eb]เงียบเหงา
ฝากท้องฟ้าและ[C#m]ดวงดาว โอบกอดเธอแทน[A]ฉันที

Instru
E | E | A | A
C#m | B/Eb | A | A

[F#m]คิดฮอดทุกมื้อ [A]บ่ลืมคำสัญ[E]ญา
สิอ่วย[B/Eb]หาคืนเจ้าอีกบ่[F#m]โดน
ยังห่วง[A]หาคือเก่า เฝ้า[B]อดทน คิดฮอดหลาย..

[C#m]วันที่เราห่าง[A]ไกล หัวใจยัง[E]ห่วง ไม่เคยจะ[B]ห่าง
[F#m]คืนที่เราห่าง[A]ไกล หัวใจอ้างว้าง [E]ฉันมีเพียง[B]เธอ

* ก็มันคิด[E]ถึงเธอ อยากบอกกับเธอ[B/Eb]เอาไว้
อยากรู้เธอเป็น[C#m]ยังไง สบายดีอยู่[A]หรือเปล่า
ก็มันคิด[E]ถึงเธอ บอกผ่านคืนที่[B/Eb]เงียบเหงา
ฝากท้องฟ้าและ[C#m]ดวงดาว โอบกอดเธอแทน[A]ฉันที

* ก็มันคิด[E]ถึงเธอ อยากบอกกับเธอ[B/Eb]เอาไว้
อยากรู้เธอเป็น[C#m]ยังไง สบายดีอยู่[A]หรือเปล่า
ก็มันคิด[E]ถึงเธอ บอกผ่านคืนที่[B/Eb]เงียบเหงา
ฝากท้องฟ้าและ[C#m]ดวงดาว โอบกอดเธอแทน[A]ฉันที

Instru
E | E | A | A
C#m | B/Eb | A | A | E
ก็มันคิดถึงเธอ..`},นานเท่าไหร่ก็รอ:{key:`E`,chart:`เมื่อไหร่เธอจะกลับ[F#m]มา
เมื่อไหร่[B]หนา.. ฉันจะได้[E]เจอ
รอคอยเพียงแต่[F#m]เธอ
กลับมา[B]หา.. ฉันอีกสัก[E]ที

เธอ[G#m]ก็รู้.. ดีเต็ม[C#m]อก
ว่ามัน[G#m]เหงา.. สักเท่า[C#m]ไหร่
เมื่อตอนเธอจาก[A]ไป ไกลจริง[B]หนอ

* เธอสั่งให้[A]รอ.. ฉันก็[B]รอ
อย่างมีจุด[C#m]หมาย
และไม่มี[A]ใคร.. ทำให้[B]ใจ
เธอเปลี่ยนไปแน่น[C#m]อน
ถึงจะเหน็บหนา[A]ว.. เหงาเพียง[B]ใด
ไม่ทำให้เธอ[C#m]ใจอ่อน
ถึงแดดลม[F#m]ร้อน ขอเพียงเธอรัก[B]กัน
นานเท่าไรก็[E]รอ

รูปเธอตั้งอยู่หัวน[F#m]อน
และใต้[B]หมอน ก็มีอีกหนึ่ง[E]ใบ
หน้าห้องน้ำนั่น[F#m]ไง
ถ่ายคู่[B]ฉัน วันเลี้ยงส่ง[E]เธอ

เธอ[G#m]ก็รู้.. ดีเต็ม[C#m]อก
ว่ามัน[G#m]เหงา.. สักเท่า[C#m]ไหร่
เมื่อตอนเธอจาก[A]ไป ไกลจริง[B]หนอ

* เธอสั่งให้[A]รอ.. ฉันก็[B]รอ
อย่างมีจุด[C#m]หมาย
และไม่มี[A]ใคร.. ทำให้[B]ใจ
เธอเปลี่ยนไปแน่น[C#m]อน
ถึงจะเหน็บหนา[A]ว.. เหงาเพียง[B]ใด
ไม่ทำให้เธอ[C#m]ใจอ่อน
ถึงแดดลม[F#m]ร้อน ขอเพียงเธอรัก[B]กัน
นานเท่าไรก็[E]รอ

Instru
G#m | C#m | G#m | C#m
A | B

* เธอสั่งให้[A]รอ.. ฉันก็[B]รอ
อย่างมีจุด[C#m]หมาย
และไม่มี[A]ใคร.. ทำให้[B]ใจ
เธอเปลี่ยนไปแน่น[C#m]อน
ถึงจะเหน็บหนา[A]ว.. เหงาเพียง[B]ใด
ไม่ทำให้เธอ[C#m]ใจอ่อน
ถึงแดดลม[F#m]ร้อน
ขอเพียงเธอรัก[B]กัน นานเท่าไรก็[E]รอ
ถึงแดดลม[F#m]ร้อน ขอเพียงเธอรัก[B]กัน
นานเท่าไรก็[A]ร[E]อ..`},ขอเป็นตัวเลือก:{key:`G`,chart:`Intro
G | D | C | D

[G]เผื่อใจ[Em]ไว้ก่อน
อย่า[C]เพิ่งทุ่มเทให้[D]ฉันเลย
[G]ฉันอาจ[Em]ตกเป็น[C]จำเลย
เรื่องทำเธอ[D]เสียใจ
[Bm]หากไม่เป็น[Em]ดังเธอ[Am]หวัง
ที่ตั้งใจ[D]วาดเอา[G]ไว้
สุด[Em]ท้ายคงต้อง[C]กลาย
เป็นผู้ร้าย[D]ทำลายเธอ

Instru
G | Em | C | D

[G]อยากทำ[Em]เพื่อเธอ
อยาก[C]เป็นดั่งคนที่[D]เธอหวัง
[G]แต่ว่า[Em]ใจฉันยัง[C]หวั่น
หวั่นทำเธอ[D]คอยเก้อ
[Bm]กับใจเธอ[Em]ที่ให้[Am]ฉัน
มันมากมาย[D]ซะล้น[C]เอ่อ
ยิ่งมาก[D]ก็ยิ่ง[G]กลัว

* เผื่อใจเอา[Am]ไว้ก่อน [D]เธอยังไม่[Bm]สาย
[Em]ให้โอกาส[Am]ใจ
เธอลองมอง[D]ใครนอกจาก[G]ฉัน
[Em]ขอยอมเป็น[Am]หนึ่งในตัวเลื[D]อก
ของ[Bm]คนที่เธอ[Em]ฝัน
เพียงแค่นั้น[A7]ก่อน อย่าทุ่ม[D]ความสำคัญ

[G]ทนรอสัก[Em]หน่อย
ปล่อย[C]ให้เวลาบอก[D]หัวใจ
[G]ฉันคน[Em]นี้ที่เป็น[C]ไป
ใช่ไหมที่[D]ต้องการ
[Bm]ให้ความ[Em]รักเป็นหนัง[Am]สือ
เพียงแค่[D]เธอค่อยๆ [C]อ่าน
ค้นหา[D]ใจของ[G]เธอ

* เผื่อใจเอา[Am]ไว้ก่อน [D]เธอยังไม่[Bm]สาย
[Em]ให้โอกาส[Am]ใจ
เธอลองมอง[D]ใครนอกจาก[G]ฉัน
[Em]ขอยอมเป็น[Am]หนึ่งในตัวเลื[D]อก
ของ[Bm]คนที่เธอ[Em]ฝัน
เพียงแค่นั้น[A7]ก่อน อย่าทุ่ม[D]ความสำคัญ[C]

[Bm]เจ็บคงมีที่เพียง[C]ฉันและ[D]เธอ
[Bm]แต่เพื่อแลกกับคำ[Em]ตอบ[D]
ตี[C]กรอบให้เธอได้[Am]เจอคนที่[D]ดี

Instru
G | Em | C | D x2
Bm | Em | Am | D
G | Em | C | D | G

* เผื่อใจเอา[Am]ไว้ก่อน [D]เธอยังไม่[Bm]สาย
[Em]ให้โอกาส[Am]ใจ
เธอลองมอง[D]ใครนอกจาก[G]ฉัน
[Em]ขอยอมเป็น[Am]หนึ่งในตัวเลื[D]อก
ของ[Bm]คนที่เธอ[Em]ฝัน
เพียงแค่นั้น[A7]ก่อน อย่าทุ่ม[D]ความสำคัญ

[G]ทนรอสัก[Em]หน่อย
ปล่อย[C]ให้เวลาบอก[D]หัวใจ
[G]ฉันคน[Em]นี้ที่เป็น[C]ไป
ใช่ไหมที่[D]ต้องการ
[Bm]ให้ความ[Em]รักเป็นหนัง[Am]สือ
เพียงแค่[D]เธอค่อยๆ [C]อ่าน
ค้นหา[D]ใจของ[G]เธ[Em]อ..
[Bm]ให้ความ[Em]รักเป็นหนัง[Am]สือ
เพียงแค่[D]เธอค่อยๆ [C]อ่าน
ค้นหา[D]ใจของ[G]เธอ..`},เล่าสู่กันฟัง:{key:`C`,chart:`Intro
C | F | C | F
F G | C Am | F G | C | C

[C]ฉันยังจำเสมอที่เธอเคย[Am]บอกกับฉัน
[C]คิดแล้วยังตื้นตันเกินอธิ[G]บาย
[C]นึกถึงคำๆ นั้นทุกวันที่[Am]ห่างกันไป
เหมือน[C]มันเป็นโยงใยที่ส่งถึง[G]กัน
ไม่ว่า[F]เราจะโชคดี หรือบางที[Em]ที่ร้อง[Am]ไห้
ต่าง[Dm]คน สนใจจะ[G]ฟัง

[C]เพราะว่าในชีวิตเรื่องจริงมัน[Am]ต่างจากฝัน
[C]ฝันไม่เคยมีวันที่เจ็บช้ำ[G]ใจ
มีผู้คน[F]อยู่รอบกาย เหมือนไม่มี[Em]ไม่เห็น[Am]ใคร
แต่[Dm]ใจ ใจฉัน[G]ยังมี[C]เธอ

คืนที่[F]ไร้แสงไฟ วันที่[Em]ใจมัวหม่น
[Dm]ขอเพียงใครสัก[G]คน ห่วงใย[C]กัน
วันที่เสีย[F]น้ำตา วันที่[Em]ฟ้าเปลี่ยน[A7]ผัน
[Dm]เธอก็ยังมี[D7]ฉันอยู่ทั้ง[G]คน

* ฝนที่[F]ตกทาง[G]โน้น หนาวถึง[C]คนทาง[Am]นี้
ยังอยาก[F]ได้ยิน[G]ทุกเรื่อง[C]ราว
ยังนอน[F]ดึกอยู่ใช่[G]ไหม เธอผอมไป[C]หรือ[Am]เปล่า
อย่า[F]ลืมเล่า[G]สู่กัน[C]ฟัง

Instru
F | Em | Dm G | C
F | Em A7 | Dm G | C

คืนที่[F]ไร้แสงไฟ วันที่[Em]ใจมัวหม่น
[Dm]ขอเพียงใครสัก[G]คน ห่วงใย[C]กัน
วันที่เสีย[F]น้ำตา วันที่[Em]ฟ้าเปลี่ยน[A7]ผัน
[Dm]เธอก็ยังมี[D7]ฉันอยู่ทั้ง[G]คน

* ฝนที่[F]ตกทาง[G]โน้น หนาวถึง[C]คนทาง[Am]นี้
ยังอยาก[F]ได้[G]ยินทุกเรื่อง[C]ราว
เธอลำบาก[F]อะไร[G]ไหม เธอสู้[C]ไหวหรือ[Am]เปล่า
อย่า[F]ลืมเล่า[G]สู่กัน[C]ฟัง

* เพราะฝนที่[F]ตกอยู่ทาง[G]โน้น หนาวถึง[C]คนทาง[Am]นี้
ยังอยาก[F]ได้[G]ยินทุกเรื่อง[C]ราว
เธอลำบาก[F]อะไร[G]ไหม เธอสู้[C]ไหวหรือ[Am]เปล่า
อย่า[F]ลืมเล่า[G]สู่กัน[C]ฟัง
เธอยังขาด[F]อะไร[G]ไหม เธอสู้[C]ไหว.. [G/B]หรือ[Am]เปล่า
อย่า[F]ลืมเล่า[G]สู่กัน[C]ฟัง[Am]
เธอ[Dm]ยังมีฉัน[G]อยู่ทั้งค[C]น..`},รักแท้ในคืนหลอกลวง:{key:`G`,chart:`Intro
C D | Bm Em | Am D | G
Am D | G Em | Am D | G

ออกมาคืน[Am]นี้ ฉันไม่[D]ได้ตั้งใจมา[G]เที่ยว[Em]
ออกมาคนเดี[C]ยว มาตา[D]มหาคนที่[Em]ห่าง[D7]ไกล
แต่ว่า[Am]ไม่รู้ไม่รู้[D]เลย ว่า[Bm]เธออยู่[Em]ไหน
หรือ[Am]เธอจะอยู่กับ[A7]ใครในคืน[D7]นี้

มาอยู่ตรง[Am]นี้มาร้าน[D]ที่เธอมาประ[G]จำ[Em]
โอ้แม่งาม[C]ขำ ขอแค่[D]พบเธออีก[Em]สักครั้ง[D7]
อยากบอกให้[Am]รู้คิดถึง[D]เธอ จาก[Bm]กัน คืน[Em]นั้น
เธอ[Am]เอาหัวใจของ[D]ฉันติดมือไป[G]ด้วย

ท่ามกลางผู้[C]คน มาก[D]ล้นในคืน[G]หลอกลวง
มีใจหนึ่ง[C]ดวง มัน[D]คิดไปไกลกว่า[Em]นั้น
อยากเปลี่ยนความ[C]รัก ชั่ว[D]คราว
เปลี่ยน[Bm]ความสัมพันธ์ชั่ว[Em]คืน
เปลี่ยนเป็น[Am]รัก ที่ยั่ง[D]ยืนกับเธอ[G]ตลอดไป

Instru
Am D | G Em | Am D | G

ในค่ำคืน[Am]นี้ ไม่รู้[D]เธอจะมารึ[G]เป[Em]ล่า
ปล่อยคนใจหนาว [C]มาเฝ้า[D]รอเธอด้วย[Em]ความหวัง[D7]
ไม่น่าเชื่อ[Am]เลยว่าเพียงหนึ่ง[D]คืน ที่[Bm]เราได้[Em]เจอ
[Am]ทำให้หัวใจฉัน[D]เพ้อ รักเธออย่าง[G]นี้..

ท่ามกลางผู้[C]คน มาก[D]ล้นในคืน[G]หลอกลวง
มีใจหนึ่ง[C]ดวง มัน[D]คิดไปไกลกว่า[Em]นั้น
อยากเปลี่ยนความ[C]รัก ชั่ว[D]คราว
เปลี่ยน[Bm]ความสัมพันธ์ชั่ว[Em]คืน
เปลี่ยนเป็น[Am]รัก ที่ยั่ง[D]ยืนกับเธอ[G]ตลอดไป

Instru
Am D | G Em | C D | Em D
Am D | Bm Em | Am D | G

ท่ามกลางผู้[C]คน ใน[D]ค่ำในคืน[G]หลอกลวง
มีใจหนึ่ง[C]ดวง มัน[D]คิดไปไกลกว่า[Em]นั้น
อยากเปลี่ยนความ[C]รัก ชั่ว[D]คราว
เปลี่ยน[Bm]ความสัมพันธ์ชั่ว[Em]คืน
เปลี่ยนเป็น[Am]รัก ที่ยั่ง[D]ยืนกับเธอ[G]ตลอดไป

อยากเปลี่ยนความ[C]รัก ชั่ว[D]คราว
เปลี่ยน[Bm]ความสัมพันธ์หลอก[Em]ลวง
เปลี่ยนให้[Am]ใจ สอง[D]ดวงรักกัน[G]ตลอดไป

Instru
C D | Bm Em | Am D | G`},วิทยาลัยหลายใจ:{key:`C`,chart:`Intro
C Em | Am G | F G | C G

ติดเอ็นสะท้าน [C]จาก[Em]บ้านมาห้าหก[Am]ปี
เรียน[G]อะไรคน[F]ดี ถึง[G]จบยากเย็นจริง[C]หนอ[G]
มีคนไป[C]เห็นแม่เนื้อ[Em]เย็นแถว [Am]อตก.
นั่งให้[G]หนุ่ม เคลีย[F]คลอ
นี่[Am]มันหลักสูตรใด[Dm]ห[G]นา

โทรไปกี่[C]ครั้ง กี่[Em]โมงก็ยังติดเรี[Am]ยน
ช่าง[G]ขยันหมั่นเพี[F]ยร สองยาม[G]ไม่ยอมเลิก[C]รา[G]
ถูกความหวั่น[C]ไหว รบเร้า[Em]ใจให้มาเจอ[Am]หน้า
ภาพที่[G]เห็นกับ[F]ตา เหมือน[G]มีดกรีดกลาง[C]หัวใจ

* [Dm]มองเห็นเธอโยก[Em]กายกลางไฟหลาก[Am]สี
ใจแทบ[Em]ขาดตรง[F]นี้ คนเดิม[G]ของพี่ไป[C]ไหน
แก้วเหล้ามือ[Dm]ขวายกมือซ้าย[Em]มา คล้องเอวผู้[Am]ชาย
เทอมนี้[Em]สอบวัน[F]ใด ขอให้[D7]เกรดดีนะ[G]เรา

แม่นักศึก[C]ษา พี่[Em]คงไม่กล้าไป[Am]ทัก
สิ้นสุด[G]กัน ความ[F]รัก พี่[G]คงพักใจอีก[C]ยาว[G]
จะจำเอา[C]ไว้ ว่าวิ[Em]ทลัยที่น้องไป[Am]เข้า
พี่จะ[G]บอกใคร[F]เขา
เข้าเรียน[G]แล้วจะหลาย[C]ใจ[G]

Instru
C Em | Am G | F G | C G x2

* [Dm]มองเห็นเธอโยก[Em]กายกลางไฟหลาก[Am]สี
ใจแทบ[Em]ขาดตรง[F]นี้ คนเดิม[G]ของพี่ไป[C]ไหน
แก้วเหล้ามือ[Dm]ขวายกมือซ้าย[Em]มา คล้องเอวผู้[Am]ชาย
เทอมนี้[Em]สอบวัน[F]ใด ขอ[D7]ให้เกรดดีนะ[G]เรา
แม่นักศึก[C]ษา พี่[Em]คงไม่กล้าไป[Am]ทัก
สิ้นสุด[G]กัน ความ[F]รัก พี่[G]คงพักใจอีก[C]ยาว[G]
จะจำเอา[C]ไว้ ว่าวิ[Em]ทลัยที่น้องไป[Am]เข้า
พี่จะ[G]บอกใคร[F]เขา เข้าเรียน[G]แล้วจะหลาย[C]ใจ..
จะจำเอา[C]ไว้ ว่าวิ[Em]ทลัยที่น้องไป[Am]เข้า
สอนหลักสูตร[G]ดื่ม[F]เหล้า
เข้า[G]ผับ กับควงผู้[C]ชาย[G]

Instru
C Em | Am G | F G | C | C`},รักคงยังไม่พอ:{key:`D`,chart:`Intro
Em | Em | D | D x2

[D]บทชีวิต [F#m]คือบท[G]ละครที่สวรรค์[A]กำหนด [D]ได้บทที่[F#m]เหี้ยมโหด [G]เฝ้าโทษตัว[A]เอง
[Bm]ก่อนจากหากได้ลา ปัญหา[F#m]ฉันคงทุเลา [G]เพียงได้สบตาทุกข์คงบรรเทา[A]

* คำว่า[D]รักคงยังไม่พอ [F#m](คงยังไม่พอ) [G]เธอคงไม่รับ[A]ฟัง
รัก[D]คงยังไม่พอ [F#m](คงยังไม่พอ) [G]แต่อยากจะ[A]ขอ
ได้[Bm]พบได้พูดให้เธอเข้าใจ ให้รู้ใน[F#m]ใจยังรักเธออยู่
แต่กลัว[Em]จะซ้ำเติมทุกข์ให้เธอ[A]เจ็บช้ำ เพราะรักคงยังไม่[D]พอ

Instru
D F#m | G A

[D]หมดความ[F#m]หมาย แต่[G]บทแสดงยัง[A]หายใจอยู่ [D]ถูกคนลบ[F#m]หลู่ [G]บาดใจทุกวัน [A] [Bbm]
[Bm]ปิดฉากไปเสียดีกว่า แสดง[F#m]เป็นคนไร้ค่า [Em]อาจมีสักวันเข้าใจมากกว่านี้[A]

( * )

Instru
Em | Em | D | D x2

[Em]ดั่งเรือใบล่องหาทิศ[D]ทาง แบกภาระสุมจนเต็มลำ [G]ติดตาม[Em]ไปคงไม่ถึง[A]ฝั่ง
[Em]ดูใจดำแต่ฉันหวังดี [D]ที่ต้องทิ้งเธอตามลำพัง [G]ไม่อยากให้[Em]เธอต้องลำบากด้วยกัน[A]
[Em]ความจริงใจสื่อสารลำบาก [D]ฝากความหมายในเพลงบางคำ[G]
เผื่อสักวัน[Em]เธออาจเข้าใจ[A] [G] เผื่อสักวัน[A]เธอให้ อภัย[D]`},คนสุดท้าย:{key:`F`,chart:`Intro
Bb C | F | Gm C | F

ไม่เคยมีใจให้[Am]ใครมาก่อน
[Bb]ไม่เคยอ่อนให้ความรัก[F]เลย
จะมีใครๆ มาก[Am]มายคุ้นเคย
[Bb]แต่ไม่เคยมีใครอย่าง[C]เธอ

ฉันเคย[Bb]บอกกับเธอรึ[C]ยัง
ว่าเธอ[Am]มีความหมายเพียง[Dm]ใด[C]
[Bb]กับคนที่[C]ใจมันด้าน[F]ชา
ฉันเคย[Bb]บอกกับเธอหรือ[C]ยัง
จากวัน[Am]นี้และทุก[Dm]เวลา
[Gm]จะมีแต่[Bb]คำว่ารัก[C]เธอ

จากฉันคน[Bb]เดิม.. [C]จากรัก[Am]ไม่[Dm]เป็น
จะขอเป็น[Gm]คนที่รักเธอ[C]ยิ่งกว่าคน[F]ไหนๆ
จากนี้คือ[Bb]เธอ.. [C]จากนี้จน[Am]วัน[Dm]ตาย
เธอคือสุด[Gm]ท้ายของทั้ง[C]ชีวิตและหัว[F]ใจ

Instru
Gm Am | Bb C
Gm Am | Bb C | C

จากฉันคน[Bb]เดิม.. [C]จากรัก[Am]ไม่[Dm]เป็น
จะขอเป็น[Gm]คนที่รักเธอ[C]ยิ่งกว่าคน[F]ไหนๆ
จากนี้คือ[Bb]เธอ.. [C]จากนี้จน[Am]วัน[Dm]ตาย
เธอคือสุด[Gm]ท้ายของทั้ง[C]ชีวิตและหัว[F]ใจ

ฉันเคย[Bb]บอกกับเธอรึ[C]ยัง
ว่าเธอ[Am]มีความหมายเพียง[Dm]ใด[C]
[Bb]กับคนที่[C]ใจมันด้าน[F]ชา
ฉันเคย[Bb]บอกกับเธอหรือ[C]ยัง
จากวัน[Am]นี้และทุก[Dm]เวลา
[Gm]จะมีแต่[Bb]คำว่ารัก[C]เธอ

จากฉันคน[Bb]เดิม.. [C]จากรัก[Am]ไม่[Dm]เป็น
จะขอเป็น[Gm]คนที่รักเธอ[C]ยิ่งกว่าคน[F]ไหนๆ
จากนี้คือ[Bb]เธอ.. [C]จากนี้จน[Am]วัน[Dm]ตาย
เธอคือสุด[Gm]ท้ายของทั้ง[C]ชีวิตและหัว[F]ใจ
ไม่ว่าวัน[Gm]ไหน ไม่ว่าเมื่อ[C]ไร ฉันรักเธอ

Instru
Bb Bbm | F`},อยากให้อยู่ด้วยไหม:{key:`D`,chart:`Intro
G A | F#m Bm
Em A | D A

[D]ฐานะเพื่อนสนิท [G]อดีตคนรู้[A]ใจ
แค่[D]เห็นเธอร้อง[Bm]ไห้
[G]ทำใจไม่ได้สัก[A]ที

จะไม่[Gm]ถามสักคำว่าใคร
ที่มัน[F#m]ทำให้เธอต้อง[F#]เป็นเช่นวัน[Bm]นี้
ฉันรู้[A]สึกไม่[G]ดี ฉันเป็นห่วง[A]เธอ
* เธออยากให้ฉัน[G]อยู่ด้วย[A]ไหม
เธออยากให้[F#m]ฉันอยู่ด้วย[Bm]ไหม
[Em]จนกว่าที่เจ็บที่[A]เจอมานั้น มัน[D]จะบรร[D7]เทา
เธออยากให้ฉัน[G]อยู่กับเธอ[A]ไหม
ต้องการ[F#m]ใครสักคนหรือ[Bm]เปล่า
[Em]จนกว่าจะผ่านเรื่อง[A]ราวที่ปวดใจ

Instru
D | A

ก็เหมือน[D]กับเมื่อก่อน เมื่อ[G]ตอนเรารัก[A]กัน
เมื่อ[D]ใดเธอไหว[Bm]หวั่น ก็[G]ยังมีฉันทุก[A]ที
จะไม่[Gm]ถามสักคำว่าใคร
ที่มัน[F#m]ทำให้เธอต้อง[F#]เป็นเช่นวัน[Bm]นี้
ฉันรู้[A]สึกไม่[G]ดี ฉันเป็นห่วง[A]เธอ

* เธออยากให้ฉัน[G]อยู่ด้วย[A]ไหม
เธออยากให้[F#m]ฉันอยู่ด้วย[Bm]ไหม
[Em]จนกว่าที่เจ็บที่[A]เจอมานั้น มัน[D]จะบรร[D7]เทา
เธออยากให้ฉัน[G]อยู่กับเธอ[A]ไหม
ต้องการ[F#m]ใครสักคนหรือ[Bm]เปล่า
[Em]จนกว่าจะผ่านเรื่อง[A]ราวที่ปวดใจ

Instru
Bm | A | G | Em A
Bm | A | G Em | A

* เธออยากให้ฉัน[G]อยู่ด้วย[A]ไหม
เธออยากให้[F#m]ฉันอยู่ด้วย[Bm]ไหม
[Em]จนกว่าที่เจ็บที่[A]เจอมานั้น มัน[D]จะบรร[D7]เทา
เธออยากให้ฉัน[G]อยู่กับเธอ[A]ไหม
ต้องการ[F#m]ใครสักคนหรือ[Bm]เปล่า
[Em]จนกว่าจะผ่านเรื่อง[A]ราวที่ปวดใจ
[Em]จนกว่าจะหมด[A]เวลาของเพื่อนใจ

Instru
D | G A | D`},รอยร้าว:{key:`C`,chart:`Intro
C G | Am | F G | C
C Em | Am | F G | C G

[C]อย่า.. [Em]เธออย่าปิดบัง[Am]ฉัน
เพราะว่า[F]มันอาจทำให้[G]ฉัน เข้าใจเธอ[C]ผิด
อย่าให้ความ[F]รักนั้นกระทบ[Em]กระเทือน
[E7]ย้ำเตือนให้[Am]คิด
ปิด[F]บังเท่าไร ยิ่งทรมาน[G]หัวใจ

[C]เหตุ.. [Em]คงเกิดจากวัน[Am]นั้น
เขาเข้า[F]มาเกี่ยวพันเธอ[G]นั้น ก็มีเยื่อ[C]ใย
ตั้งแต่[F]วันนั้นฉันก็[Em]รู้ตัวดี
[E7]เห็นเธอเปลี่ยน[Am]ไป
[F]สบตาครั้งใด ยิ่งดูเหมือนคนห่าง[G]ไกล

* แก้วที่มันร้าว [F]ไม่นานก็คงจะ[Em]แตก
ใจที่มันร้าว [F]ไม่นานก็คงจะ[Em]แหลก
[Dm]แตกสลาย [Em]ไม่มีวัน[G]เหมือนเดิม

Instru
C Em | Am | F G | C G

[C]อยู่.. [Em]มีแต่ความเจ็บ[Am]ช้ำ
ทุกถ้อย[F]คำ พูดจาตอก[G]ย้ำซ้ำเติมที่[C]เก่า
บาดให้[F]รอยร้าวลึกลง [Em]ลึกลงไป
[E7]เหลือเพียงแต่[Am]เรา
สิ่งเดียว[F]รับเอา คือรอยร้าวในหัว[G]ใจ

* แก้วที่มันร้าว [F]ไม่นานก็คงจะ[Em]แตก
ใจที่มัน[F]ร้าว ไม่นานก็คงจะ[Em]แหลก
[Dm]แตกสลาย [Em]ไม่มี[G]วันเหมือน[C]เดิม[E7]
[F]อยู่อย่างตายทั้ง[Fm]เป็น
มันคงจบเกมในไม่[C]ช้า คงจบ[G]ลง

Instru
C Em | Am | F G | C
F Em | E7 Am | F | G

* แก้วที่มันร้าว [F]ไม่นานก็คงจะ[Em]แตก
ใจที่มัน[F]ร้าว ไม่นานก็คงจะ[Em]แหลก
[Dm]แตกสลาย [Em]ไม่มี[G]วันเหมือน[C]เดิม
[Dm]อยากให้เธอ [Fm]คิดก่อนตัดสินใจ

Instru
C Em | Am | F G | C`},โกหกหน้าตาย:{key:`E`,chart:`Intro
E | G#m | A | B
E | A Am | G#m F#m B | E

ปวด[E]ใจดังไฟสุมทรวงทะลวงอก[G#m]ฉัน
เมื่อ[A]เธอมาตัดสัมพั[B]นธ์เอาเมื่อสาย[E]ไป
ใคร[C#m]ไหนจะทันตั้งตัว ยั้ง[G#m]หัวใจ
หลอกให้[F#m]หลงงมงาย [F#]ใจสุดแสน[B]ดำ

อยู่ดี[E]พูดมาดื้อๆ ว่ามี[G#m]เจ้าของ
ช่าง[A]พูดได้อย่างชำ[B]ชอง ไม่ติด[E]ซักคำ
ก่อนจะ[C#m]รักทำไมไม่บอก เล่า[G#m]เท้าความ
ให้เรา[F#m]หลงเดินตาม [B]หลวมตัวถลำ[E]ใจ

* [A]จริงๆ เธอน่ะ[B]เรอะ เธอรู้[G#m]เต็ม[Bm]อก[E]
ไย[A]จึงมาเพ้อ[B]พก โกหก[E]หน้า[E7]ตาย
[A]ใจนึงก็[B]รัก.. [G#m]จับจิต [C#m]ฝังใจ
[F#m]ใจนึง.. [B]ก็แสนจะแค้น[E]เธอ

Instru
E | G#m | A | B
E | G#m | A B | E

ปวด[E]ใจดังไฟสุมทรวงทะลวงอก[G#m]ฉัน
เมื่อ[A]เธอมาตัดสัมพั[B]นธ์เอาเมื่อสาย[E]ไป
ใคร[C#m]ไหนจะทันตั้งตัว ยั้ง[G#m]หัวใจ
หลอกให้[F#m]หลงงมงาย [F#]ใจสุดแสน[B]ดำ

อยู่ดี[E]พูดมาดื้อๆ ว่ามี[G#m]เจ้าของ
ช่าง[A]พูดได้อย่างชำ[B]ชอง ไม่ติด[E]ซักคำ
ก่อนจะ[C#m]รักทำไมไม่บอก เล่า[G#m]เท้าความ
ให้เรา[F#m]หลงเดินตาม [B]หลวมตัวถลำ[E]ใจ

* [A]จริงๆ เธอน่ะ[B]เรอะ เธอรู้[G#m]เต็ม[Bm]อก[E]
[A]ไยจึงมาเพ้อ[B]พก โกหก[E]หน้า[E7]ตาย
[A]ใจนึงก็[B]รัก.. [G#m]จับจิต [C#m]ฝังใจ
[F#m]ใจนึง.. [B]ก็แสนจะแค้น[E]เธอ

* [A]จริงๆ เธอน่ะ[B]เรอะ เธอรู้[G#m]เต็ม[Bm]อก[E]
[A]ไยจึงมาเพ้อ[B]พก โกหก[E]หน้า[E7]ตาย
[A]ใจนึงก็[B]รัก.. [G#m]จับจิต [C#m]ฝังใจ
[F#m]ใจนึง.. [B]ก็แสนจะแค้น[E]เธอ

Instru
F#m B | E`},ขาดความอบอุ่น:{key:`D`,chart:`Intro
Dsus2 | Dsus2 | Bm | Bm

[Dsus2]ถาม ว่าฉันเป็น[Bm]อะไร [Dsus2]ถาม ว่าไม่สบาย[Bm]หรือเปล่า
ฐา[G]นะคนเคยสนิท เธอ[A]ก็คงเป็นห่วงเป็นใย [G]ฉันก็แค่บรรยากาศพาไป[A]
[Dsus2]คืน ที่ฟ้าไม่มี[Bm]ดาว [Dsus2]คน ก็เหงามันไปเรื่อยเปื่อย[Bm]

* ฉันไม่[G]ได้เจ็บได้ป่วย ไม่ต้อง[A]เป็นห่วงเป็นใย [G]แค่ฉันขาดความอบอุ่นทางใจ[A]

** [D]แค่กอดกันก็พอ [A]ถ้าหากจะขอได้ ถ้าขอ[Bm]ได้ ก็ขอ[G]แค่นี้ละกัน
[D]แค่กอดกันก็พอ [A]ที่เหลือก็ปล่อยฉัน [Bm]มันเผลอมันพลาด[G]ของมัน(ไป)

Instru
Dsus2 | Dsus2 | Bm | Bm

[Dsus2]คืน ที่ฟ้าไม่มี[Bm]ดาว [Dsus2]คน ก็เหงามันไปเรื่อยเปื่อย[Bm]

( * , ** )

Instru
D | A | Bm | G x2

( * , ** )

[D]แค่กอดกันก็พอ [A]ถ้าหากจะขอได้ ถ้าขอ[Bm]ได้ ก็ขอ[G]แค่นี้ละกัน
[D]แค่กอดกันก็พอ [A]ฉันขอเธอแค่นั้น [Bm]ที่เหลือก็เรื่องของมัน [G]หัวใจ`},ผู้ชนะ:{key:`C`,chart:`Intro
C | C | F | F x2

หาก[C]ชีวิตคือการดิ้นรน
คนหนึ่ง[Em]คนต้องเดินก้าวไป
ให้เรา[F]รู้เส้นทางแห่งใจ
แล้วก็[G]ไปให้ถึงที่นั่น
เพราะ[C]ชีวิตคือการต่อสู้
ให้เรียน[Em]รู้ด้วยใจตั้งมั่น
เส้นทาง[F]ไกลแค่ไหนช่างมัน
คนช่าง[G]ฝันเท่านั้นทำได้

ฉันคือหนึ่ง[Am]คน.. ที่[Dm]ทนฟันฝ่า
[G]พลังศรัทธาคือ[C]สิ่งดี
[Em]ได้มาเท่า[Am]กัน เหมือน[Dm]กันทุกที่
เตรียม[F]ใจที่มี ให้มั่นคง[G]เข้าไว้
* ขอเพียงแค่[C]ฝันให้ไกล
แล้วไป[Em]ให้ถึงที่จุด[F]หมาย[G]
โปรด[C]จงมั่นใจ ที่[Em]ทำลงไปน่ะถูก[F]แล้ว[G]
อย่า[C]ฟังคำคน อย่า[Em]สนใจใครอย่าเปลี่ยน[F]แนว
คนแน่[G]แน่วเท่านั้นผู้ชนะ..

Instru
C | C | F | F

หากปัญหา[C]เข้ามาถั่งโถม
อย่าไป[Em]โหมให้จงผ่อนคลาย
ค่อยๆ [F]คิดสบายๆ ปล่อยมัน[G]ไปตามเรื่องสักวัน
เพราะ[C]ชีวิตคือการต่อสู้
ให้เรียน[Em]รู้ด้วยใจตั้งมั่น
เส้นทาง[F]ไกลแค่ไหนช่างมัน
คนช่าง[G]ฝันเท่านั้นทำได้
และฉันคือหนึ่ง[Am]คน.. ที่[Dm]ทนฟันฝ่า
[G]พลังศรัทธาคือ[C]สิ่งดี
[Em]ได้มาเท่า[Am]กัน เหมือน[Dm]กันทุกที่
เตรียม[F]ใจที่มี ให้มั่นคง[G]เข้าไว้

* ขอเพียงแค่[C]ฝันให้ไกล
แล้วไป[Em]ให้ถึงที่จุด[F]หมาย[G]
โปรด[C]จงมั่นใจ ที่[Em]ทำลงไปน่ะถูก[F]แล้ว[G]
อย่า[C]ฟังคำคน อย่า[Em]สนใจใครอย่าเปลี่ยน[F]แนว
คนแน่[G]แน่วเท่านั้นผู้[C]ชนะ.. [G]โอ้วเย่

Instru
C | C | Em | Em
F | F | G | G x2

ฉันคือหนึ่ง[Am]คน.. ที่[Dm]ทนฟันฝ่า
[G]พลังศรัทธาคือ[C]สิ่งดี
[Em]ได้มาเท่า[Am]กัน เหมือน[Dm]กันทุกที่
เตรียม[F]ใจที่มี ให้มั่นคง[G]เข้าไว้

* ขอเพียงแค่[C]ฝันให้ไกล
แล้วไป[Em]ให้ถึงที่จุด[F]หมาย[G]
โปรด[C]จงมั่นใจ ที่[Em]ทำลงไปน่ะถูก[F]แล้ว[G]
อย่า[C]ฟังคำคน อย่า[Em]สนใจใครอย่าเปลี่ยน[F]แนว
คนแน่[G]แน่วเท่านั้นผู้[C]ช[G]นะ..

* ขอเพียงแค่[C]ฝันให้ไกล
แล้วไป[Em]ให้ถึงที่จุดหมา[F]ย.. [G]โอ๊ะโอ้ว
โปรด[C]จงมั่นใจ ที่[Em]ทำลงไปน่ะถูก[F]แล้ว.. [G]โอ๊ะโอ้ว
อย่า[C]ฟังคำคน อย่า[Em]สนใจใครอย่าเปลี่ยน[F]แนว
คนแน่[G]แน่วเท่านั้นผู้ชนะ..

Instru
Am G | D | F G | C`},อมพระมาพูด:{key:`Dm`,chart:`Intro
Dm C x7

[Dm]เธอเดินมา[C]หาทำหน้าเศร้า
[Dm]เธอบอกว่า[C]เราไปกันไม่ได้
[Dm]เธอบอกกับ[C]ฉันดีเกินไป [Dm]สำหรับ[C]เธอ
[Dm]คำพูดเธอ[C]นั้นมันง่ายดี
[Dm]ยังโง้นยังงี้[C]ทำหน้าตา
[Dm]ทำเหมือนว่า[C]ฉันเป็นผักปลา [Dm]ไม่ใช่[C]คน

[Gm]แสร้งทำเป็นดี บอกไม่มี[Dm]ไม่มีใครใหม่
อยากจะ[Bb]พักหัวใจ ไม่อยากให้[C]ใครมาพัวพัน

* อมพระมา[Dm]พูดก็ไม่[C]เชื่อ
หน้าเนื้อใจ[Dm]เสืออย่าง[C]เธอ
ใครเตือนไม่[Dm]ฟังว่าอย่า[C]เผลอ มี[Bb]ใจ[C]ให้..
อมพระมา[Dm]พูดก็ไม่[C]เชื่อ
หน้าใสใจ[Dm]เสือเชื่อไม่[C]ได้
ประวัติโชค[Bb]โชนเชือดใจ มากี่[C]คน
เคยนับบ้างไหม

Instru
Dm C x2

[Dm]ถึงแม้ว่า[C]ฉันยังรักอยู่
[Dm]ใครๆ ก็[C]รู้ก็ดูออก
[Dm]แต่จะไม่[C]ยอมให้เธอหลอก [Dm]อีกต่อ[C]ไป..
[Dm]พรุ่งนี้จะ[C]ขอไปให้ไกล
[Dm]ไม่อยากเจอ[C]ใครที่ใจดำ
[Dm]จะไม่เชื่อ[C]คนที่น้ำคำ [Dm]จำใส่[C]ใจ..

[Gm]แสร้งทำเป็นดี บอกไม่มี[Dm]ไม่มีใครใหม่
อยากจะ[Bb]พักหัวใจ ไม่อยากให้[C]ใครมาพัวพัน

* อมพระมา[Dm]พูดก็ไม่[C]เชื่อ
หน้าเนื้อใจ[Dm]เสืออย่าง[C]เธอ
ใครเตือนไม่[Dm]ฟังว่าอย่า[C]เผลอ มี[Bb]ใจ[C]ให้..
อมพระมา[Dm]พูดก็ไม่[C]เชื่อ
หน้าใสใจ[Dm]เสือเชื่อไม่[C]ได้
ประวัติโชค[Bb]โชนเชือดใจ มากี่[C]คน
เคยนับบ้างไหม

Instru
Dm C x6

[Gm]แสร้งทำเป็นดี บอกไม่มี[Dm]ไม่มีใครใหม่
อยากจะ[Bb]พักหัวใจ ไม่อยากให้[C]ใครมาพัวพัน

* อมพระมา[Dm]พูดก็ไม่[C]เชื่อ
หน้าเนื้อใจ[Dm]เสืออย่าง[C]เธอ
ใครเตือนไม่[Dm]ฟังว่าอย่า[C]เผลอ มี[Bb]ใจ[C]ให้..
อมพระมา[Dm]พูดก็ไม่[C]เชื่อ
หน้าใสใจ[Dm]เสือเชื่อไม่[C]ได้
ประวัติโชค[Bb]โชนเชือดใจ มากี่[C]คน
เคยนับบ้างไหม

Instru
Dm C x2

* อมพระมา[Dm]พูดก็ไม่[C]เชื่อ
หน้าเนื้อใจ[Dm]เสืออย่าง[C]เธอ
ใครเตือนไม่[Dm]ฟังว่าอย่า[C]เผลอ มี[Bb]ใจ[C]ให้..
อมพระมา[Dm]พูดก็ไม่[C]เชื่อ
หน้าใสใจ[Dm]เสือเชื่อไม่[C]ได้
ประวัติโชค[Bb]โชนเชือดใจ มากี่[C]คน
เคยนับบ้าง[Dm]ไหม[C]
[Dm]โอว.. เคย[C]นับบ้าง[Dm]ไหม[C]
[Dm]โอ้ โฮ.. [C]อมพระมา[Dm]พูดก็ไม่[C]เชื่อ
อมพระมา[Dm]พูดก็ไม่[C]เชื่อ
อมวัดมา[Dm]พูดก็ไม่[C]เชื่อ
อมพระมา[Dm]พูดก็ไม่[C]เชื่อ ไม่เชื่อ
[Dm]ไม่เชื่อ.. ไม่[C]เชื่อ..
ไม่[Dm]เชื่อ.. เอ้อ เอ่อ[C]เออ..
เอ้อเอ่อ[Dm]เออ.. เอ้อเอ่อ[C]เออ..
เอ้อเอ่อ[Dm]เออ.. เอ้อเอ่อ[C]เออ..

Instru
Dm`},ซมซาน:{key:`G`,chart:`Intro
G | G | Em | Em
C | C | D | D x2

[G]เกิดมาไม่เคย เจอใครเหมือน[Em]เธอ
[C]หลับฝันละเมอ ภาพเธอคอย[D]หลอนทุกคืน
[G]หลับลงคราใด อยากนอนไม่[Em]ยอมตื่น
[C]ก็ทุกค่ำคืน เจอเธอที่ปลาย[D]ฟ้าไกล

[G]ก็ได้แต่เพ้อ แต่ฝัน[Em]ลมลม
[C]ก็หลงชื่นชม โดยเธอไม่[D]รู้ตัว
[G]เจอเธอทีไร จิตใจ[Em]เต้นรัว
[C]ฉันกลัวฉันกลัว กลัวเธอไม่[D]สนใจ

* [Em]อยากเดินเข้าไป บอกว่า[Bm]รักเธอ
[C]เวลาที่เจอที่เธอส่ง[D]ยิ้มมา (โอเย้)
เหมือน[Em]ดั่งโลกนี้ สดใสขึ้น[Bm]ทันตา
[C]ในช่วงเวลาที่ต้องการ[D]ใคร เข้าใจสักคน

Instru
G | G | Em | Em
C | C | D | D x2

* [Em]อยากเดินเข้าไป บอกว่า[Bm]รักเธอ
[C]เวลาที่เจอที่เธอส่ง[D]ยิ้มมา (โอเย้)
เหมือน[Em]ดั่งโลกนี้ สดใสขึ้น[Bm]ทันตา
[C]ในช่วงเวลาที่ต้องการ[D]ใคร..

หาก[G]เธอมีใจ ก็บอกกัน[Em]สักหน่อย
[C]อย่าให้ฉันคอย คอยเธออย่าง[D]นี้เลย
[G]ให้คอยนานๆ มันซมซาน[Em]รู้ไหมเอ่ย
[C]ยิ่งเธอทำเฉย ฉันเองจะ[D]บ้าตาย

* [Em]อยากเดินเข้าไป บอกว่า[Bm]รักเธอ
[C]เวลาที่เจอที่เธอส่ง[D]ยิ้มมา (โอเย้)
เหมือน[Em]ดั่งโลกนี้ สดใสขึ้น[Bm]ทันตา
[C]ในช่วงเวลาที่ต้องการ[D]ใคร เข้าใจสักคน

Instru
G | G | Em | Em
C | C | D | D x2 G`},ละหมาดอารมณ์:{key:`A`,chart:`Intro
A | A | A | A
D | A | E

เสียงละหมาด[A]พัดผ่านลมหนาว
สองหนุ่มสาว[D]ตื่นจากหลับ[A]ฝัน
พี่ชาย[D]ถ่างกอดจุด[A]เกียง
น้องสาว[D]ลับมีดกรีด[A]ยาง
เราชาวสวนยาง[E]เราต้องไปตัด[A]ยาง

จักรยาน[A]ปั่นผ่านลมหนาว
อบอุ่นกลิ่น[D]สาว
แม่กอดพี่บ่าวกลม[A]กลิ้ง
ลม[D]พรือน้องสั่น[A]ระริก
เป็นลม[D]พรือน้องสั่น[A]ระริก
สองมือน้อง[E]หยิก
แม่บอกให้พี่[A]ช้าๆ

ผ้าปา[A]เตะมันขาดตรงที่ริม
เนื้อน้อง[D]นิ่มๆ แม่ยุงรุมไต่[A]ตอม
พี่ชาย[D]แอบมองน้อง[A]สาว
พี่ชาย[D]ละแอบมองน้อง[A]สาว
เห็นเนื้อ[E]ขาวๆ จิทำให้บ่าว[A]ใจเสีย

ก็[D]เรามันข้าวใหม่ปลา[A]มัน
ก็[D]เรามันข้าวใหม่ปลา[A]มัน
วางมีดกรีด[E]ยางแล้วล้มจักร[A]ยาน

จักรยาน[A]ปั่นผ่านลมหนาว
อบอุ่นกลิ่น[D]สาว
แม่กอดพี่บ่าวกลม[A]กลิ้ง
ลม[D]พรือน้องสั่น[A]ระริก
เป็นลม[D]พรือน้องสั่น[A]ระริก
สองมือน้อง[E]หยิก
แม่บอกให้พี่[A]ช้าๆ

ผ้าปา[A]เตะมันขาดตรงที่ริม
เนื้อน้อง[D]นิ่มๆ แม่ยุงรุมไต่[A]ตอม
พี่ชาย[D]ละแอบมองน้อง[A]สาว
พี่ชาย[D]ละแอบมองน้อง[A]สาว
เห็นเนื้อ[E]ขาวๆ จิทำให้บ่าว[A]ใจเสีย

ก็[D]เรามันข้าวใหม่ปลา[A]มัน
ก็[D]เรามันข้าวใหม่ปลา[A]มัน

Instru
E x5

เสียงละหมาด[A]พัดผ่านลมหนาว
สองหนุ่มสาว[D]ตื่นจากหลับ[A]ฝัน
พี่ชาย[D]แอบมองน้อง[A]สาว
พี่ชาย[D]ละแอบมองน้อง[A]สาว
เห็นเนื้อ[E]ขาวๆ จิทำให้บ่าว[A]ใจเสีย

ก็[D]เรามันข้าวใหม่ปลา[A]มัน
ก็[D]เรามันข้าวใหม่ปลา[A]มัน
วางมีดกรีด[E]ยางลง

Instru
A | A | A
D | E | A`},คิดอะไรอยู่:{key:`G`,chart:`Intro
G | G | Em | Em
C | D | G | G

อยู่ๆก็มาหวาน[G]ใส่ เอาอกเอาใจกับ[Em]ฉัน
มาออดมาอ้อนอย่าง[C]นั้น
ฉันดูว่า[D]มันยังไงยังไงอยู่[G]นะ

เปิดปากก็เห็นลิ้น[G]ไก่
ต้องการอะไรหรือ[Em]เปล่า
ทำเป็นมายิงมุข[C]เก่า
ฉันว่าฉัน[D]เดาใจเธอไม่ผิด[G]นะ
มาทำแบบ[C]นี้ดูไม่น่าไว้[Bm]ใจ
เธอต้อง[Am]การอะไรจาก[D]ฉัน
เท่าที่[C]เห็นก็คงพอรู้[Bm]ทัน
เธอมีแผน[Am]การ.. แววตามัน[D]ฟ้อง

* [G]รู้นะ.. ฉัน[Em]รู้นะ..
ว่า[D]เธอ นั้นคิดอะไร[G]อยู่
[G]แววตา.. มี[Em]เลศนัย
หัว[D]ใจ เธอคิดอะไร[G]อยู่

Instru
G | G | Em | Em
C | D | G | G

เปิดปากก็เห็นลิ้น[G]ไก่
ต้องการอะไรหรือ[Em]เปล่า
ทำเป็นมายิงมุข[C]เก่า
ฉันว่าฉัน[D]เดาใจเธอไม่ผิด[G]นะ

มาทำแบบ[C]นี้ดูไม่น่าไว้[Bm]ใจ
เธอต้อง[Am]การอะไรจาก[D]ฉัน
เท่าที่[C]เห็นก็คงพอรู้[Bm]ทัน
เธอมีแผน[Am]การ.. แววตามัน[D]ฟ้อง

* [G]รู้นะ.. ฉัน[Em]รู้นะ..
ว่า[D]เธอ นั้นคิดอะไร[G]อยู่
[G]แววตา.. มี[Em]เลศนัย
หัว[D]ใจ เธอคิดอะไร[G]อยู่

Instru
G | G | Em | Em
C | D | G | G | G

* [G]รู้นะ.. ฉัน[Em]รู้นะ..
ว่า[D]เธอ นั้นคิดอะไร[G]อยู่
[G]แววตา.. มี[Em]เลศนัย
หัว[D]ใจ เธอคิดอะไร[G]อยู่

Instru
G | G | Em | Em
C | D | G | G | G`},คู่กัด:{key:`F`,chart:`Intro
F | Dm | Gm | C
F | Dm | Bb | C

ลิ้นกับ[F]ฟัน พบกันทีไรก็[Dm]เรื่องใหญ่
น้ำกับ[F]ไฟ ถ้าไกลกันได้[Dm]ก็ดี
หมากับ[F]แมวมาเจอกันสู้กัน[Dm]ทุกที
ต่างไม่[Bb]เคยมีวิธีจะพูด[C]จา

นกกิ้งโค[F]รง โผลงมาเกาะตรง[Dm]นกเอี้ยง
อ๋อยอี๋เอี[F]ยง เถียงกันตลอด[Dm]เวลา
เสือกับ[F]สิงห์ก็ข่มกันขอเป็น[Dm]จ้าวป่า
ต่างไม่[C]ยอมจะพูดจาตกลง[F]กัน

* อย่างเธอกับ[Bb]ฉันอันที่จริง
เราก็มีหัวใจให้กัน
แล้วทำไม[F]เธอกับฉัน
คอยขัดกันทุกทีเรื่อยไป
เธอก็[Bb]เสือฉันก็สิงห์ ทั้งที่จริงไม่มีอะไร
รัก[C]กันแต่ทำไมเป็นอย่างงี้

ฉันกับ[F]เธอ ต้องเจอกันอีกตั้ง[Dm]เท่าไหร่
แล้วเมื่อ[F]ไร เมื่อไรจะพูด[Dm]ดีๆ
ฉันก็[F]ยอม เธอก็ยอม ให้กัน[Dm]สักที
จะให้ดี[C]เธอยอมก่อนตกลง[F]ไหม

Instru
F | Dm | Gm | C
F | Dm | Bb C | F
Bb | Bb | F | F
Bb | Bb | C | C

ลิ้นกับ[F]ฟัน พบกันทีไรก็เรื่อง[Dm]ใหญ่
น้ำกับ[F]ไฟ ถ้าไกลกันได้[Dm]ก็ดี
หมากับ[F]แมวมาเจอกันสู้กัน[Dm]ทุกที
ต่างไม่[Bb]เคยมีวิธีจะพูด[C]จา

นกกิ้งโค[F]รง โผลงมาเกาะตรง[Dm]นกเอี้ยง
อ๋อยอี๋เอี[F]ยง เถียงกันตลอด[Dm]เวลา
เสือกับ[F]สิงห์ก็ข่มกันขอเป็น[Dm]จ้าวป่า
ต่างไม่[C]ยอมจะพูดจาตกลง[F]กัน

* อย่างเธอกับ[Bb]ฉันอันที่จริง
เราก็มีหัวใจให้กัน
แล้วทำไม[F]เธอกับฉัน
คอยขัดกันทุกทีเรื่อยไป
เธอก็[Bb]เสือฉันก็สิงห์ ทั้งที่จริงไม่มีอะไร
รัก[C]กันแต่ทำไมเป็นอย่างงี้

ก็ฉันกับ[F]เธอ ต้องเจอกันอีกตั้ง[Dm]เท่าไหร่
แล้วเมื่อ[F]ไร เมื่อไรจะพูด[Dm]ดีๆ
ฉันก็[F]ยอม เธอก็ยอม ให้กัน[Dm]สักที
จะให้[C]ดีเธอยอมก่อนตกลง[F]ไหม
จะให้[C]ดีเธอยอมก่อนตกลง[F]ไหม
แต่จะให้[C]ดีเธอยอมก่อนตกลง[F]ไหม`},มานะ:{key:`Em`,chart:`Intro
Em | Em | Em | Em
Em | Em | C | D
Em | Em | C | D

[Em]ย้ายมาจากบ้านนอก
เลยโดนใคร[C]หลอก เขาดิ้นรน[D]ขวนขวาย
[Em]เข้ามาอยู่ในวัด
หลวงพ่อก็[C]รัก หลวง[D]พี่ก็ไว้ใจ

Instru
Em | Em | C | D

[Em]รำเรียนได้ที่หนึ่ง ใครๆ ก็[C]ทึ่ง
เกียรตินิยม[D]ตั้งสองใบ
[Em]มานะออกจากวัด
ได้งานปุ๊บ[C]ปั๊บ อยู่กระทรวง[D]ในดวงใจ

Instru
Em | Em | C | D

[Em]โอ้มานะ มานะบาก[C]บั่น
[D]ขยันเกินกว่าใคร
[Em]บารมีได้ฟูมฟัก มานะเป็น[C]หลัก
อำนาจ[D]อันยิ่งใหญ่
[Em]ยี่สิบปีผ่านไป เขาสูงเขา[C]ใหญ่
จนมองผ่าน[D]ความดี
[Em]มีเงินมีทองมากมายยังไม่[C]พอ
เขายัง[D]ขอมากกว่านี้
[Em]อยู่ยิ่งนานยิ่งรู้ช่องทาง
จะ[C]เผาจะผลาน แผ่น[D]ดินให้ป่นปี้
[Em]ลืมเขาลืมรสความยากจน
เขา[C]ทิ้งคนจน มุ่ง[D]ไปไม่แลหลัง

Instru
Em | Em | C | D

* [Em]เขากลายเป็นคนเลว
ที่หนึ่ง ที่[C]หนึ่ง ที่หนึ่ง
เกียรตินิยม[D]ตั้งสองใบ
[Em]เขากลายเป็นคนเลว
ที่หนึ่ง ที่[C]หนึ่ง ที่หนึ่ง
เกียรตินิยม[D]ตั้งสองใบ

Instru
Em | Em | C | D x3

[Em]มานะ มารวย มานะ มา[C]รวย
มารวย อยาก[D]รวยกว่าใครๆ
[Em]มานะ มารวย มานะ มา[C]รวย
มารวย อยาก[D]รวยกว่าใครๆ

* [Em]เขากลายเป็นคนเลว
ที่หนึ่ง ที่[C]หนึ่ง ที่หนึ่ง
เกียรตินิยม[D]ตั้งสองใบ
[Em]เทปผีซีดีปลอม ยาบ้า หน้า[C]หมา
มานะเหมา[D]หมดไม่แบ่งใคร

[Em]ย้ายมาจากบ้านนอก
เลยโดนใคร[C]หลอก เขาดิ้นรน[D]ขวนขวาย
[Em]เข้ามาอยู่ในวัด
หลวงพ่อก็[C]รัก หลวง[D]พี่ก็ไว้ใจ
[Em]รำเรียนได้ที่หนึ่ง ใครๆ ก็[C]ทึ่ง
เกียรตินิยม[D]ตั้งสองใบ
[Em]มานะออกจากวัด
ได้งานปุ๊บ[C]ปั๊บ อยู่กระทรวง[D]ในดวงใจ

* [Em]เขากลายเป็นคนเลว
ที่หนึ่ง ที่[C]หนึ่ง ที่หนึ่ง
เกียรตินิยม[D]ตั้งสองใบ
[Em]เขากลายเป็นคนเลว
ที่หนึ่ง ที่[C]หนึ่ง ที่หนึ่ง
เกียรตินิยม[D]ตั้งสองใบ

[Em]มานะ มารวย มานะ มา[C]รวย
มารวย อยาก[D]รวยกว่าใครๆ
[Em]มานะ (มารวย มานะ มา[C]รวย)
(มารวย อยาก[D]รวยกว่าใครๆ)
[Em]มานะ (มารวย มานะ มา[C]รวย)
(มารวย อยาก[D]รวยกว่าใครๆ)

[Em]มานะ มา[C]รวย
เกียรตินิยม[D]ตั้งสองใบ
[Em]มานะ.. มา[C]รว[D]ย..
[Em]เกียรติ[C]นิยม[D]ตั้งสองใบ
[Em]มานะ.. [C]มานะ..
เกียรตินิยม[D]ตั้งสองใบ

Instru
Em`},ยาม:{key:`F#m`,chart:`Intro
F#m x4

เหม่อมอง[F#m]ฟ้า.. อาอ่าอาอ่า
แม้มันเป็นคืนที่[Bm]เหงา
ฝืนใจไม่ยอมให้[D]หาว
[E]ฉันรอจะคุยกับ[F#m]เธอ

อยู่นอก[F#m]รั้ว.. อาอ่าอาอ่า
หัวใจมั่นคง[Bm]เสมอ รักเดียวก็มีแต่[D]เธอ
[E]เมื่อไรจะยอมเข้า[F#m]ใจ..[F#]

[Bm]ดึกดื่นค่ำคืนเธอคงฝันหวานไม่รู้ใครเป็น[F#m]ไง
[Bm]ดึกดื่นค่ำคืนเธอจะนึกถึงบ้างไหมใครมา[F#m]รอ
ฉันเพียงต้องการจะ[D]ขอ
[C#7]ถ้อยคำดีๆ สัก[F#m]คำ..[E]
* ไม่ได้ยินว่า[A]รัก ฉันก็ยังไม่[E]ไป
ต้องหลับใน[D]ตรงนี้ก็[F#m]ตาม
ไม่ได้ยินว่า[A]รัก ฉันจะขอเป็น[E]ยาม
อยู่ประจำ[D]จนเช้าทุก[C#7]วัน..
เฝ้าบ้านให้เธอ

Instru
F#m x4

อยู่นอก[F#m]รั้ว.. อาอ่าอาอ่า
หัวใจมั่นคง[Bm]เสมอ รักเดียวก็มีแต่[D]เธอ
[E]เมื่อไรจะยอมเข้า[F#m]ใจ..[F#]

[Bm]ดึกดื่นค่ำคืนเธอคงฝันหวานไม่รู้ใครเป็น[F#m]ไง
[Bm]ดึกดื่นค่ำคืนเธอจะนึกถึงบ้างไหมใครมา[F#m]รอ
ฉันเพียงต้องการจะ[D]ขอ
[C#7]ถ้อยคำดีๆ สัก[F#m]คำ..[E]
* ไม่ได้ยินว่า[A]รัก ฉันก็ยังไม่[E]ไป
ต้องหลับใน[D]ตรงนี้ก็[F#m]ตาม
ไม่ได้ยินว่า[A]รัก ฉันจะขอเป็น[E]ยาม
อยู่ประจำ[D]จนเช้าทุก[C#7]วัน..

* ไม่ได้ยินว่า[A]รัก ฉันก็ยังไม่[E]ไป
ต้องหลับใน[D]ตรงนี้ก็[F#m]ตาม
ไม่ได้ยินว่า[A]รัก ฉันจะขอเป็น[E]ยาม
อยู่ประจำ[D]จนเช้าทุก[C#7]วัน..
เฝ้าบ้านให้[F#m]เธอ

Instru
D | D | F#m | F#m
D | D | F#m | F#m
F#m | F#m | E

* ไม่ได้ยินว่า[A]รัก ฉันก็ยังไม่[E]ไป
ต้องหลับใน[D]ตรงนี้ก็[F#m]ตาม
ไม่ได้ยินว่า[A]รัก ฉันจะขอเป็น[E]ยาม
อยู่ประจำ[D]จนเช้าทุก[C#7]วัน..

* ไม่ได้ยินว่า[A]รัก ฉันก็ยังไม่[E]ไป
ต้องหลับใน[D]ตรงนี้ก็[F#m]ตาม
ไม่ได้ยินว่า[A]รัก ฉันจะขอเป็น[E]ยาม
อยู่ประจำ[D]จนเช้าทุก[C#7]วัน..
เฝ้าบ้านให้[F#m]เธอ

แม้ทุกๆ คืนต้อง[D]เหงา
[E]ฉันยังมีใจให้[F#m]เธอ
แม้ทุกๆ คืนต้อง[D]หาว
ฉันยังเฝ้ารอ[E]เสมอ หวังให้เธอรักยาม..

Instru
F#m x5`},ตลอดเวลา:{key:`A`,chart:`Intro
A E | F#m E | A E | F#m E | D | E

[A]พักสายตา[E]เถอะนะคนดี [F#m]หลับลงตรงนี้ [E] [A]ที่ๆ มีแต่เรา[E]สองคน [F#m] [E]
[A]ผ่านเรื่องราวผ่าน[E]งานผ่าน[F#m]คน สับสน[E]หลายความ [A]บางเวลา[E]ต้องการสักคน [F#m]
ไว้[E]คอยปลอบ[D]ใจ เข้าใจ[E]พูดคุย

Instru
A E | F#m E | A E | F#m E | D | E

[A]ความรักเอย [E]งดงามอย่างนี้ [F#m]จนชั่ว[E]ชีวิต [A]โหยหาความ[E]รักไม่เคยพอ [F#m] [E]
[A]อยากให้เธอ[E]เคียงข้างอย่างนี้ [F#m]บอกรัก[E]อีกที [A]อยู่ใกล้กัน[E]ตลอดเวลา [F#m] [E]

* [A]พักกาย[E]พักใจ [F#m]หลับตา[E]ฝันดี [A]รักเอย[E]รักที่ [F#m]เข้าใจถึงกัน[E]

( * ) ( Fade out )`},เพราะพี่รักจริง:{key:`Am`,chart:`Intro
Am | Em | Am | Em
Am | Em | F | G | G

พี่เป็นแค่หนุ่มเซ[Am]อร์ๆ
แต่งตัวมอม[Em]แมม
ผมเผ้า[Am]รุงรัง ยุ่งเหยิงไป[Em]หมด
ดูไม่[Am]สะดุด ต้องตาสาว[Em]ใด
เธอดันมา[F]ฉุด ดึงมือพี่[G]ไว้

เนื้อตัวก็[Am]เหม็น กลิ่นดินกลิ่น[Em]โคลน
โถน้องคน[Am]งาม น่ารักจับ[Em]ใจ
จริงจังแค่[F]ไหน.. ที่เดินเข้า[G]มา

แต่ยัง[F]ไงก็ขอบคุณ
ที่ชม้อย[G]ชายตามอง[C]กัน
แม่จอมขวัญ [F]แม่เยาวมาลย์
แม่นวลละ[G]ออ..

* พี่ก็อยู่ของพี่[Am]เฉยๆ หนูมาหาพี่[Em]เอง
พี่ก็นั่งของพี่[Am]เฉยๆ หนูมารักพี่[Em]เอง
น้องสาวดูท่าไม่[Am]เฉย ถ้าไม่รักพี่[Em]จริง
อย่าหลอกให้[F]รักให้หลง
แล้วลาจากกันได้[G]ไหม
เพราะพี่รักใครพี่รักจริง

Instru
Am | Em | Am | Em
Am | Em | F | F | G

* พี่ก็อยู่ของพี่[Am]เฉยๆ หนูมาหาพี่[Em]เอง
พี่ก็นั่งของพี่[Am]เฉยๆ หนูมารักพี่[Em]เอง
น้องสาวดูท่าไม่[Am]เฉย ถ้าไม่รักพี่[Em]จริง
อย่าหลอกให้[F]รักให้หลง
แล้วลาจากกันได้[G]ไหม

* พี่ก็อยู่ของพี่[Am]เฉยๆ หนูมาหาพี่[Em]เอง
พี่ก็นั่งของพี่[Am]เฉยๆ หนูมารักพี่[Em]เอง
น้องสาวดูท่าไม่[Am]เฉย ถ้าไม่รักพี่[Em]จริง
อย่าหลอกให้[F]รักให้หลง
แล้วลาจากกันได้[G]ไหม
เพราะพี่รักใครพี่รักจริง

Instru
Am | Em | Am | Em
Am | Em | F | F | G | G | Am`},ความเชื่อ:{key:`C#m`,chart:`Intro
C#m | B | A | A B

[C#m]มันเกือบจะล้ม มันเหนื่อยมันล้า [B]เหมือนแทบขาดใจ [A]เดินมาจนท้อไม่เจอจุดหมายปลายทางที่ฝัน[B]
[C#m]จะกลับดีไหม ถ้าเดินต่อไป[B]ยากเย็นขนาดนี้ [A]ยังถามใจ[B]

ตลอด[C#m]ชีวิต ฉันเชื่อในสิ่งที่คิด[B] หรือมันจะเป็นอะไรที่ผิด[A] แต่ฉันเองที่หลงทาง[B]

ชีวิต[A]มันต้องเดินตามหาความฝัน[B] [C#m]หกล้ม[E]คลุกคลานเท่าไหร่
[A]มันจะไปจบ[B]ที่ตรงไหน เมื่อเดินเท่าไหร่มันก็[C#m]ไปไม่ถึง[E]

Instru
C#m | B | A | A B

[C#m]เดินต่อช้าๆ ไม่อยากปล่อยฝัน [B]ให้มันหลุดมือ [A]ที่สั่งให้ฉันไปต่อก็คือความเชื่อเท่านั้น[B]
[C#m]ถ้าในวันนี้เรี่ยวแรงยังเหลือ [B]ก็ยังต้องฝืน [A]ต้องก้าวไป[B]

ตลอด[C#m]ชีวิต ฉันเชื่อในสิ่งที่คิด[B] แม้ไม่ว่ามันจะถูกหรือผิด[A] จะขอทำสุดหัวใจ[B]

* ชีวิต[A]มันต้องเดินตามหาความฝัน[B] [C#m]หกล้ม[E]คลุกคลานเท่าไหร่
[A]มันจะไปจบที่ตรงไหน[B] แต่จะยังไงก็ต้องไปให้ถึง[C#m] [E]
[A]ที่สุดถ้ามันจะไม่คุ้ม[B] แต่มันก็ดีที่อย่างน้อย[C#m] ได้จดจำว่าครั้งนึงเคยก้าวไป[E]
[A]แค่คนที่เชื่อในความฝันจะเหน็ดจะเหนื่อยก็ยังต้องเดินต่อไป[C#m] [E]

Instru
A | B | C#m | E x2

** [C#m]ฉัน (แม้) ท้อแท้สักกี่ที ยังมีหวัง [B]แม้พลาดพลั้งสักกี่ครั้งยังฝันไกล
[A]แม้ฉันล้มฉันก็คงไม่ตาย ฉันยังไม่ตายฉัน[B]ยังคงหายใจ

( ** , * )

*** [A]ฉัน (แม้) ท้อแท้สักกี่ที ยังมีหวัง [B]แม้พลาดพลั้งสักกี่ครั้งยังฝันไกล
[C#m]แม้ฉันล้มฉันก็คงไม่ตาย ฉัน[E]ยังไม่ตายฉันยังคงหายใจ

( *** )

Outro
A | B | C#m | C#m x2
Fade Out...`}},vn={"Move On แบบใด":{key:`E`,chart:`Intro
E | E | B | B
C#m | C#m | A | A

Verse
E | B | C#m | A x2

Pre-Chorus
E | B | C#m | A
F#m | G#m | A | B

Chorus
C#m | A | E | B x2
C#m | A | B | E

Solo
C#m | A | E | B x2

Outro
E | B | C#m | A | E`},หมากเกมนี้:{key:`G`,chart:`Intro
Em | C | D | G x2

Verse
G | Em | D | Am
G | Em | D | D
G | Em | Am | C

Chorus
Am | D | G | Em
Am | D | G | G

Solo
Em | C | D | G
Am | D | G | G

Outro
Am | D | G | Em
Am | D | G`},รัก:{key:`G`,chart:`Intro
G | Bm7 | Am7 | D x2

Verse
G | Bm7 | Am7 | D x2
Bm7 | Em7 | Am7 | D

Chorus
G | Bm7 | Am7 | D
G | Bm7 | Bbm7 Am7 | D

Bridge
Bm7 | Em7 | Am7 | D C
Bm7 | Em7 | Am7 | D

Outro
G | Bm7 | Am7 | D | G`},หนีห่าง:{key:`G`,chart:`Intro
G | D | Em | Cmaj7 x2

Verse
G | D | Em | Cmaj7 x4

Chorus
G | D | Em | Cmaj7 x4

Solo
G | D | Em | Cmaj7 x2

Outro
G | D | Em | Cmaj7 | G`},"100 คือหัวใจของฉัน":{key:`C`,chart:`Intro
C | Em | Am7 | F G x2
C | C

Verse
C | Em | Am | Em
F | Em | Am Dm | G

Pre-Chorus
Fmaj7 | Em | Fmaj7 | Em
Fmaj7 | Em Am | Dm7 | G

Chorus
C | Em | Am | Em
Fmaj7 | Em | Am Dm7 | G
Fmaj7 | Em7 | Dm7 | G C

Solo
Am | Em | F | Em
F | Em | Am Dm | G

Outro
F | G | C`},หยุด:{key:`G`,chart:`Intro
Cmaj7 | Bm7 | Am7 | D7 Gmaj7 x2

Verse
Cmaj7 | Bm7 | Am7 | D7 Gmaj7 x2

Pre-Chorus
Em7 | A7 | Em7 | A7
Em7 | A | D7 | D7

Chorus
Cmaj7 | Bm7 | Am7 | D7 Gmaj7 x2

Solo
Cmaj7 | Bm7 | Am7 | D7 Gmaj7 x2

Outro
Cmaj7 | Bm7 | Am7 | D7 | Gmaj7`},ชีวิตหนี้:{key:`Em`,chart:`Intro
Em | D | Am | Em
Em | D | C D | Em

Verse
Em | C | Em | D
Em | C | Em | Em

Chorus
C | D | G | Em x2
C | D | G D/F# | Em

Solo
Em | D | Am | Em
Em | D | C D | Em

Outro
C | D | Em`},เล่นของสูง:{key:`D`,chart:`Intro
D | D | G | G x2

Verse
D | D | G | G
Bm | A | G | G

Pre-Chorus
D | D | G | G
Bm | A | G | G x2

Chorus
D | Bm | G | Em A
D | Bm | G | D

Solo
D | D | G | G
Bm | A | G | A

Bridge
Bm | A | G | G

Outro
Em | A | D | G | D`},ฤดูร้อน:{key:`A`,chart:`Intro
A | F#m | Bm | E x2

Verse
A | F#m | Bm | E x2
C#m | F#m | D | E

Chorus
A | F#m | Bm | E x2
D | E | A | A

Solo
A | F#m | Bm | E x2

Outro
A | F#m | Bm | E | A`},รักเธอหัวทิ่มบ่อ:{key:`G`,chart:`Intro
G | G | C | D x2

Verse
G | C | G | C
G | C | G | D

Pre-Chorus
G | C | G | D x2

Chorus
G | C | D | G x2

Solo
G | C | D | G x2

Outro
G | C | D | G`},ภูมิแพ้กรุงเทพ:{key:`A`,chart:`Intro
A | F#m | D | E x2

Verse
A | F#m | D | E x2

Pre-Chorus
D | E | D | E

Chorus
A | F#m | D | E x2

Solo
A | F#m | D | E x2

Outro
A | F#m | D | E | A`},สาวนาสั่งแฟน:{key:`Bb`,chart:`Intro
Bb | F | Bb | F
Bb Gm | Eb Bb | Cm Dm | Eb F | Bb

Verse
Bb | Dm Eb | Bb Gm | Eb
Dm | Cm F
Bb | Gm | Eb | Bb
Gm | Eb | F | Bb

Chorus
Eb | Bb | Eb | Bb
Eb | Bb | F | Bb

Instru
Bb | F | Bb | F
Bb | F | Bb

Outro
Eb | F | Bb`},ตั๊กแตนผูกโบว์:{key:`Am`,chart:`Intro
Am | F | C | Dm
Am | Em | Am | Am

Verse
Am | F | C | Dm | Am x2

Chorus
Am | F | C | Dm | Am x2

Instru
Am | F | C | Dm | Am

Outro
Am | Em | Am`},เพราะมีรักจริง:{key:`Am`,chart:`Intro
Am | Em | Am | Em
Am | Em | F | G

Verse
Am | Em | Am | Em
Am | Em | F | G

Pre-Chorus
F | G | C | F | G

Chorus
Am | Em | Am | Em
Am | Em | F | G

Instru
Am | Em | Am | Em
Am | Em | F | G

Outro
Am | Em | F | G | Am`},จั๊กกิ้มกับต๊กโต:{key:`A`,chart:`Intro
A | A E | Bm | Bm A
A | A | Bm | A

Verse
A | Bm | A | Bm x2

Pre-Chorus
D | E | A | F#m
Bm | E | A | F#m | Bm

Chorus
A | D | E | A x2

Instru
A | D | E | A x2

Outro
A | D | E | A`},ผู้ชายในฝัน:{key:`C`,chart:`Intro
C | C | F | F
Em Dm | G | C | C

Verse
C | C | Dm | G
C | G | C | C

Chorus
C | C | Dm | G
Am G | C | Em Am | G C

Instru
C | F | G | C

Outro
Em Am | G | C`},หนูไม่รู้:{key:`Em`,chart:`Intro
Em | G | G | Em
G | D | G | Em

Verse
Em | Em | G | D x2

Chorus
G | D | G | D
G | D | Em | Em

Instru
Em | G | D | Em

Outro
G | D | Em`},กระแซะเข้ามาซิ:{key:`Dm`,chart:`Intro
Bb | C | Dm | Dm
F | F | C | Dm

Verse
Dm | C | Dm | C
Dm | C | Dm | A

Chorus
Dm | Bb | C | Dm
Dm | C | A | Dm

Instru
Bb | C | Dm | Dm

Outro
C | A | Dm`},ลืมฮูดซิบ:{key:`Dm`,chart:`Intro
Dm | Dm | Gm Am | Dm
Dm | F | Gm Am | Dm

Verse
Dm | Dm | Gm Am | Dm x2

Chorus
Dm | F | Gm | Am
Dm | Dm | Gm Am | Dm

Instru
Dm | F | Gm Am | Dm

Outro
Gm | Am | Dm`},ใจสิเพ:{key:`F`,chart:`Intro
F | C | Dm | Bb x2
F | F Bb | F

Verse
F | Dm | F | Dm Bb

Pre-Chorus
F | C | F | C

Chorus
F | C | Dm | Bb x2

Instru
F | C | Dm | Bb

Outro
F | Bb | F`},ทุ่งลุยลาย:{key:`Am`,chart:`Intro
Am | Dm | G | Am x2

Verse
Am | Dm | Am | E7
Am | Dm | G | Am

Chorus
C | G | Dm | Am
Am | Dm | E7 | Am

Instru
Am | Dm | G | Am

Outro
Dm | E7 | Am`},ปี้จนป่น:{key:`C`,chart:`Intro
F | C | G | Am x2

Verse
Am | G | Am | G
F | C | G | Am

Chorus
F | C | G | Am x4

Instru
F | C | G | Am x2

Outro
F | C | G | Am`},ดึงดัน:{key:`E`,chart:`Intro
E | G#m | C#m B | A B

Verse
E | G#m | C#m | A B x2

Chorus
E | G#m | C#m | A B x2

Bridge
F#m | G#m | A | B

Solo
E | G#m | C#m B | A B

Outro
E | G#m | C#m | A B | E`},"หนุ่มบาว - สาวปาน":{key:`F#m`,chart:`Intro
F#m | E | D | C#m x2

Verse
F#m | E | D | C#m x2
Bm | C#m | Bm | C#m

Chorus
F#m | E | D | C#m
F#m | E | D C# | F#m

Instru
F#m | E | D | C#m x2

Outro
F#m | E | D C#m | F#m`},ไอติม:{key:`Am`,chart:`Intro
Am | Am | G | G
F | F | E | E

Verse
Am | Dm | G | C x2

Chorus
Am | G | F | E x2

Instru
Am | G | F | E x2

Outro
Am | G | F | E | Am`},ชวนน้องแต่งงาน:{key:`Am`,chart:`Intro
Am | Am | G Em | Am
Am | Em | Am | Am

Verse
Am | C | E | Am
Am | C | G | Am

Chorus
C | Am | F | Dm E
Am | C | G | Am

Instru
Am | C | G | Am

Outro
G | E | Am`},"30 ยังแจ๋ว":{key:`Bb`,chart:`Intro
Bb | Bb | F | Bb

Verse
Gm | Bb | F | Cm
Bb | Bb | F | Bb

Chorus
F | Bb | Gm | Cm F | Bb

Instru
Gm | Eb F | Bb | Gm
Eb | F | Bb | Bb

Outro
Gm | Cm F | Bb`},ปูไข่ไก่หลง:{key:`Am`,chart:`Intro
Am | Am | C | Am x2

Verse
Am | C | Am | Em
Am | C | Dm | Am
Am | C | G | Am

Chorus
Am | C | Am | G
Am | C | Dm | G Em | Am

Instru
Am | C | G | Am

Outro
C | G | Am`},หมากัด:{key:`G`,chart:`Intro
G | Am | G Bm | Em

Verse
Em | Am | Em | Am
D | G | Am | G | Am

Chorus
G | Em | Am | D
G | Em | Am D | G

Instru
G | Am | D | G

Outro
Am | D | G`},รักสาวนครสวรรค์:{key:`Dm`,chart:`Intro
Dm | F | Dm | F

Verse
Dm | Dm | F | C | F
Dm | Dm | Gm | C | Dm

Chorus
Dm | F | C | Dm
Dm | Gm | C | Dm

Instru
Dm | F | C | Dm

Outro
F | C | Dm`},คิดถึงบ้านเกิด:{key:`Bb`,chart:`Intro
Bb | Cm | F | Bb

Verse
Bb | Gm | Cm | F
Bb | Dm | Cm F | Bb

Chorus
Eb | Bb | Gm | Cm F
Bb | Gm | Cm F | Bb

Instru
Bb | Cm | F | Bb

Outro
Cm | F | Bb`},เมียห้อยคอยรัก:{key:`G`,chart:`Intro
G | D | Em | C x2

Verse
G | D | Em | C x4

Chorus
G | D | Em | C x2

Instru
G | D | Em | C

Outro
G | D | Em | C | G`},ชาละวัน:{key:`Bm`,chart:`Intro
Bm | Em | Bm | D
Em | A | Bm | Bm

Verse
Bm | Bm | Em | A Bm x2

Chorus
D | A | Em | Bm
Em | A | Bm | Bm

Instru
Bm | Em | A | Bm

Outro
Em | A | Bm`},ยำละแง้น:{key:`Dm`,chart:`Intro
Dm | Dm | C | Dm x2

Verse
Dm | Dm | Gm | C | Dm

Chorus
Bb | C | Dm | Dm
Bb | C | A | Dm
Dm | C | Dm | Dm x2

Instru
Dm | C | Dm | C

Outro
Dm | C | Dm`},"บินลาละบิน V 2":{key:`G`,chart:`Intro
G | D | Em | C x2

Verse
G | D | Em | C x2

Chorus
G | D | Em | C x4

Instru
G | D | Em | C x2

Outro
G | D | Em | C | G`},เมียน้อยคอยรัก:{key:`G`,chart:`Intro
G | D | Em | C x2

Verse
G | D | Em | C x4

Chorus
G | D | Em | C x2

Instru
G | D | Em | C

Outro
G | D | Em | C | G`},คบซ้อน:{key:`C`,chart:`Intro
C | Am | F | G x2

Verse
C | Am | F | G x2

Chorus
C | Am | F | G x4

Solo
C | Am | F | G x2

Outro
C | Am | F | G | C`},"น้อง ๆ":{key:`G`,chart:`Intro
G | Em | Am D | G x2

Verse
G | Em | Am D | G x3

Chorus
C | D | G | G x3
Em | Am | D | Am D | G

Instru
G | Em | Am D | G

Outro
Am | D | G`},หักคอไอ้เท่ง:{key:`G`,chart:`Intro
G | D | G | D | G

Verse
G | G | D | G x2

Chorus
G | G | D | G x2

Instru
G | D | G | D | G

Outro
D | G`},"ยิ่งเหย้า ยิ่งหรอย":{key:`A`,chart:`Intro
A | F#m | Bm | E x2

Verse
A | F#m | Bm | E x2

Chorus
A | F#m | Bm | E x2
A | A

Instru
A | F#m | Bm | E

Outro
Bm | E | A`},ยายแล่ม:{key:`Am`,chart:`Intro
Am | Am | Am | Am
Am | Am | Am | E

Verse
Am | E7 | Dm | Am
Dm | Am | Am | E

Chorus
Am | E | Dm | Am
Dm | Am | Am | E | Am

Instru
Am | Dm | E | Am

Outro
Am | E | Am`},แม่ฮ้าง:{key:`Em`,chart:`Intro
Em | Em | D | Em x2

Verse
Em | Em | Em | Em
Em | D | D | Em

Chorus
Em | Em | D | Em x2

Instru
Em | D | D | Em x2

Outro
Em | D | Em`},ชมทุ่ง:{key:`Dm`,chart:`Intro
Dm | Dm | Am | Dm x2

Verse
Dm | Bb | C | F
F | Dm | C | Dm

Instru
Dm | Dm | Am | Dm

Chorus
Dm | Bb | C | F
Dm | F | C | Dm

Outro
Dm | Am | Dm`},สวยขยี้ใจ:{key:`C#m`,chart:`Intro
C#m | C#m | C#m | C#m

Verse
C#m | C#m | B | A B | C#m x2

Chorus
A | B | C#m | C#m x2
A | B | E B/D# | C#m
A | B | C#m | C#m

Instru
A | B | C#m | C#m x2
A | B | E B/D# | C#m
A | B | C#m | C#m

Outro
A | B | C#m`},รักจากที่บางปะกง:{key:`A`,chart:`Intro
A | E | Bm E | A

Verse
A | E | Bm E | A x2
D | A | Bm | E

Chorus
A | E | Bm E | A
F#m | C#m | F#m | C#m x2
E | A | E B | E
A | E | B E | A

Instru
A | E | Bm E | A

Outro
B | E | A`},ยายแล่มิ:{key:`Am`,chart:`Intro
Am | Am | Am | Am
Am | Am | Am | E

Verse
Am | E7 | Dm | Am
Dm | Am | Am | E

Chorus
Am | E | Dm | Am
Dm | Am | Am | E | Am

Instru
Am | Dm | E | Am

Outro
Am | E | Am`},วณิพก:{key:`Dm`,chart:`Intro
Dm | Dm | C | Dm x2

Verse
Dm | Dm | Bb | Bb
Gm | C7 | Dm | Dm

Chorus
Bb | A7 | Dm | Dm x2
Gm | C7 | Dm | Dm

Instru
Dm | C | Dm | C

Outro
Dm | Dm | C | Dm`},หลงวัฒน์:{key:`Am`,chart:`Intro
Am | G | F | E x2

Verse
Am | Dm | Am | Am x2
C | G | F | E

Chorus
Am | Dm | Am | Am
C | G | F | E x2

Instru
Am | G | F | E x2

Outro
F | E | Am`},บัวลอย:{key:`Bm`,chart:`Intro
Bm | Bm | A G | Bm x2

Verse
Bm | Bm | A | Bm x2

Chorus
D | A | G | Bm
D | A | G | F#7

Solo
Bm | A | G | F#7
Bm | A | G | Bm

Outro
Bm | A G | Bm`},หัวใจมักง่ายต้นฉบับ:{key:`F`,chart:`Intro
F | Am | Bb | C7 x2

Verse
F | Am | Dm | Dm x2
Bb | C7 | F | Dm
Gm | C7 | F | C7

Chorus
F | Am | Bb | C7
F | Am | Bb C7 | F

Solo
F | Am | Bb | C7 x2

Outro
Bb | C7 | F`},มือปืน:{key:`Dm`,chart:`Intro
Dm | F | Gm | Bb C x2

Verse
Dm | F | Gm | Bb C x4

Chorus
Dm | F | Gm | Bb C x2

Solo
Dm | F | Gm | Bb C x2

Outro
Dm | F | Gm | Bb C | Dm`},หลงกล:{key:`E`,chart:`Intro
E | B/D# | C#m B | A B | A E

Verse
E | G#m | Am | E x2

Pre-Chorus
D | A | E | E
D | A | B | B

Chorus
E | G#m | A | B x2
F#m | B | F#m | B

Solo
E | G#m | A | B x2

Outro
E | B/D# | C#m B | A B | E`},เคยรักฉันบ้างไหม:{key:`Dm`,chart:`Intro
Dm | Dm | Gm | C | F | A

Verse
Dm | Gm | C | F A
Dm | Gm | Bb | A

Pre-Chorus
Gm | Dm x3
Bb | A

Chorus
Dm | Bb | C | F A x2
Dm | Bb | C | A | Dm

Solo
Dm | Gm | C | F A
Dm | Gm | Bb | A

Outro
Dm | Bb | C | A | Dm`},พรหมลิขิต:{key:`G`,chart:`Intro
G Gmaj7 | Fmaj7 Csus2 x2

Verse
G | Gmaj7 | Fmaj7 | Csus2 x2

Pre-Chorus
Bm | Em | Bm | Em
F | F | D | D

Chorus
G | Bm | Am | C D x2
Am | Bm | B | Em D C
D | G

Solo
G | Bm | Am | C D x2

Outro
G Gmaj7 | Fmaj7 Csus2 | G`},เชือกวิเศษ:{key:`Bm`,chart:`Intro
Bm | D | A | F#m x2

Verse
Bm | F#m | G | D x2

Pre-Chorus
Bm | F#m | G | D
Bm | F#m | A | A

Chorus
G | A | D | D
G | A | D F#m | Bm

Solo
Bm | D | A | F#m x2

Outro
G | A | Bm`},ฝนตกที่หน้าต่าง:{key:`G`,chart:`Intro
G | Em | Am | D x2

Verse
G | Em | Am | D x2

Pre-Chorus
C | Bm | Am | D

Chorus
G | Em | Am | D x2
G | G

Solo
G | Em | Am | D x2

Outro
G | Em | Am | D | G`},สิทธิ์ของเธอ:{key:`D`,chart:`Intro
D | F#m | Bm | G A x2

Verse
D | F#m | Bm | G A
Bm | F#m | G | Em A

Chorus
D | F#m | Bm | G A
F#m | Bm | G | A D

Solo
D | F#m | Bm | G A x2

Outro
D | F#m | Bm | G A | D`},เธอเป็นแฟนฉันแล้ว:{key:`G`,chart:`Intro
G | G | Am | G
Am D | G Em | Am D | G

Verse
G | Em | C D | G Em
Am | D | G Em | Am D

Chorus
C | Bm | Am D | G Em
Am | D | G Em | Am D | G

Solo
G | Em | C D | G
Am | D | G | G

Outro
Am | D | G`},ซากอ้อย:{key:`G`,chart:`Intro
G | G | C D | Bm Em
Am D | G D

Verse
G | Em | G | D
C D | Bm Em | Am A7 | D

Chorus
G | Bm | C | D
G | Bm | C D | G

Solo
G | Bm | C | D x2

Outro
Am D | G`},ฝากแฟนผมด้วย:{key:`G`,chart:`Intro
G | Em | C | D x2

Verse
G | Em | C | D x2

Chorus
Am | Bm | Em | Em
Bm | C | D | G B
Em | Am | Bm | C D | G

Solo
G | Em | C | D

Outro
C | D | G`},หมูในอวย:{key:`C`,chart:`Intro
C | Dm | G | C x2

Verse
Dm | A | C | C
Dm | G | C | C
G | F7 | G | C

Chorus
Dm | G | C | C x2
G | F7 | G | C

Solo
C | Dm | G | C x2

Outro
G | F7 | G | C`},เลี้ยงส่ง:{key:`C`,chart:`Intro
F G | C Am x2

Verse
Am | G | F | G
Am | F | E | E

Pre-Chorus
F | F | E | E

Chorus
F | G | C | Am
F | G | Am | Am

Solo
F | G | C | Am x2

Outro
F | G | Am`},หัวใจสะออน:{key:`D`,chart:`Intro
D | A | G | D x2

Verse
D | A | G | D x2

Chorus
G | A | D | Bm
Em | A | D | D
G | A | Bm | Bm
Em | A | D | D

Solo
D | A | G | D x2

Outro
A | G | D`},ขี้หึง:{key:`E`,chart:`Intro
E | E | A | Bsus4
C#m7 | A | Bsus4 | Bsus4 x2

Verse
E | G#m | A | E
C#m | B | E | G#m

Pre-Chorus
C#m | B | C#m | B

Chorus
E | A | B | C#m
A | B | E | E

Solo
E | A | C#m | B x2

Outro
C#m | A | B | E`},น้ำลาย:{key:`G`,chart:`Intro
G | G | Em | Em
Csus2 | Csus2 | Dsus2 | Dsus2

Verse
G | Em | C | D x2

Pre-Chorus
Em | A | Csus2 | Dsus2 x2

Chorus
G | Em | Csus2 | D x2

Solo
G | Em | C | D x2

Outro
G | Em | Csus2 | D | G`},ช่องว่างในหัวใจ:{key:`Am`,chart:`Intro
Am | F | E | Am x2

Verse
Am | F | E | Am
C | F | E | Am

Pre-Chorus
F | G | C | Am
F | G | E7 | E7

Chorus
Am | Dm | G | C
F | Dm | E | Am

Solo
Am | F | E | Am
F | Dm | E | Am

Outro
Am | F | E | Am`},รั้วทะเล:{key:`Em`,chart:`Intro
Em | Em | D | Em x2

Verse
Em | Em | Em | Em
D | Em | D | Em

Chorus
D | Em | G D/F# | Em x2

Solo
Em | D | G D/F# | Em x2

Outro
D | Em`},เป็นแฟนกันตั้งแต่เมื่อไหร่:{key:`A`,chart:`Intro
A | D | A | E x2

Verse
A | D | Bm | E x2

Chorus
A | D | Bm | E
A | D | Bm E | A

Solo
A | D | Bm | E x2

Outro
A | D | E | A`},เพียงกระซิบ:{key:`D`,chart:`Intro
D | F#m | Bm | G A
D | F#m | Bm | G A | D

Verse
D | F#m | G A | D
G | A | F#m | Bm
Em | A | D | D

Chorus
Em | A | D | Bm
Em | A | D | D
Em | A | D | Bm
G | A | D | D

Solo
D | F#m | Bm | G A x2

Outro
Em | A | D`},กระเป๋าแบนแฟนยิ้ม:{key:`G`,chart:`Intro
Em | Bm | Em | Bm
C | Bm | Em | G x2

Verse
Em | Em | Am D | G
Em | Em | Am D | G G7

Chorus
C | D | G | Em
Am | D | G | Dm
C | D | G | Em
Am | D | C | C
Am | D | Am D | G

Solo
Em | Bm | C | D | G

Outro
Am | D | G`},ทนได้ทุกที:{key:`A`,chart:`Intro
D E | C#m F#m | D | Bm E | A

Verse
Bm | E | A | F#m
Bm | E | A | F#

Pre-Chorus
Bm | E | A C#m | F#m
Bm | E | A | A

Chorus
D E | C#m F#m | Bm E | A x2

Solo
D E | C#m F#m | Bm E | A

Outro
Bm | E | A`},คนหนังเหนียว:{key:`Am`,chart:`Intro
Am | C | F | G x3
F | G

Verse
Am | C | F | G x4

Chorus
Am | C | F | G x2

Solo
Am | C | F | G x2

Outro
Am | C | F | G | Am`},รักคนมีเจ้าของ:{key:`A`,chart:`Intro
A | Asus4 A x2

Verse
A | C#m | F#m F# | Bm
E | A | E | A A7

Pre-Chorus
D | E | A E/G# | F#m
Bm | D | E | E

Chorus
D | E | C#m | F#
Bm | E | A | A7
D | E | C#m | F#
Bm | E | A | A

Solo
D | E | C#m | F#
Bm | E | A | A

Outro
Bm | E | A`},เด็กปั้ม:{key:`G`,chart:`Intro
G | Em | Am | D | G

Verse
G | Em | G | Am
G | Am | C | D
Em | G | Em | G
C | D | G | G

Chorus
C | D | G | Em
Am | D | G | G

Instru
G | Em | Am | D | G

Outro
C | D | G`},บุษบา:{key:`Bm`,chart:`Intro
Bm | A | Bm | A x2

Verse
Bm | F#m | Bm | F#m
Bm | F#m | Bm | A

Chorus
Bm | A | Bm | A
D | Bm | A | Bm
Bm | A | Bm | A
Bm | D | F#m A | Bm

Solo
Bm | A | D | A | Bm

Outro
Bm | A | Bm`},ขวานบิน:{key:`E`,chart:`Intro
F#m | B | G#m | C#m
A | G#m | F#m B | E

Verse
F#m | B | G#m | C#m x2

Pre-Chorus
F#m | G#m | F#m | G#m
A E/G# | F#m | B | B

Chorus
A | G#m | F#m B | E
A | G#m | C#m | C#m
F#m | B | E | E

Solo
A | G#m | F#m B | E

Outro
F#m | B | E`},ดีเกินไป:{key:`D`,chart:`Intro
D A | Bm G A | D A | Bm

Verse
D | A | Bm | Bm x2
D | A | Bm | Em
A | A

Chorus
D | A | Bm | G A x2
D | A | Bm | G
G | A | D | D

Solo
D A | Bm G A | D A | Bm x2

Outro
G | A | D`},สาหัส:{key:`F#m`,chart:`Intro
F#m | D | F#m | D x2

Verse
F#m | D | F#m | D x4

Chorus
A | E | Bm | F#m D
A | E | Bm | F#m B
A | E | Bm | F#m D
E | F#m | D | F#m D

Solo
F#m | D | F#m | D x2

Outro
F#m | D | F#m`},ไม่อยากพกเมีย:{key:`Em`,chart:`Intro
Em | Em | Em | D | Em

Verse
Em | G | Em | Em x2

Chorus
G | Em | Em | G
Em | Em | D | Em

Instru
Em | G | D | Em

Outro
Em | D | Em`}},yn=[`เพลงงานเลี้ยง`,`เพลงช้า`,`เพลงเร็ว`,`สามช่า`],bn=[],xn=[`นะหน้าทอง|ยิม|โจอี้ ภูวศิษฐ์
ดวงเดือน|ยิม|โจอี้ ภูวศิษฐ์
Move On แบบใด|ยิม|โจอี้ ภูวศิษฐ์
นานเท่าไหร่ก็รอ|ดรีม
ขอเป็นตัวเลือก|ดรีม|KALA
เล่าสู่กันฟัง|ดรีม|เบิร์ด ธงไชย
รักแท้ในคืนหลอกลวง|ดรีม|ไฮเปอร์
วิทยาลัยหลายใจ|ดรีม|วิด ไฮเปอร์
รักคงยังไม่พอ|ยิม|เสือ ธนพล
คนสุดท้าย|ดรีม|อัสนี วสันต์
อยากให้อยู่ด้วยไหม|ดรีม|อัสนี วสันต์
รอยร้าว|ดรีม|อิทธิ พลางกูร
โกหกหน้าตาย|ยิม|เท่ห์ อุเทน
หมากเกมนี้|ยิม|อินคา
รัก|เดือน
หนีห่าง||เขียนไขและวานิช
100 คือหัวใจของฉัน|ยิม
หยุด|ยิม|Groove Riders
ขาดความอบอุ่น|ยิม|เสือใหญ่
ชีวิตหนี้|ดรีม|เสือ ธนพล
ผู้ชนะ|ดรีม|เสก โลโซ
อมพระมาพูด|ดรีม|เบิร์ด ธงไชย & เสก โลโซ
ซมซาน|ยิม|LOSO
เล่นของสูง|เดือน|Big Ass
ฤดูร้อน|ยิม|Paradox
รักเธอหัวทิ่มบ่อ|ยิม|Hangman|รักเธอหัวทิ่มบ่
ภูมิแพ้กรุงเทพ||ป้าง นครินทร์ & ตั๊กแตน ชลดา
สาวนาสั่งแฟน|เดือน|พุ่มพวง ดวงจันทร์
ตั๊กแตนผูกโบว์|เดือน|พุ่มพวง ดวงจันทร์
เพราะมีรักจริง|ดรีม
ละหมาดอารมณ์|ดรีม
คิดอะไรอยู่||ป้าง นครินทร์
คู่กัด|ดรีม|เบิร์ด ธงไชย
จั๊กกิ้มกับต๊กโต
ผู้ชายในฝัน|เดือน|พุ่มพวง ดวงจันทร์
หนูไม่รู้|เดือน|พุ่มพวง ดวงจันทร์
กระแซะเข้ามาซิ|เดือน|พุ่มพวง ดวงจันทร์
ลืมฮูดซิบ
ใจสิเพ
ทุ่งลุยลาย
ปี้จนป่น
ดึงดัน||COCKTAIL & ตั๊ก ศิริพร
หนุ่มบาว - สาวปาน||คาราบาว & ปาน ธนพร
ไอติม
ชวนน้องแต่งงาน
30 ยังแจ๋ว||ยอดรัก สลักใจ
ปูไข่ไก่หลง||ชาย เมืองสิงห์
หมากัด||เอกชัย ศรีวิชัย
รักสาวนครสวรรค์||สดใส รุ่งโพธิ์ทอง
คิดถึงบ้านเกิด
เมียห้อยคอยรัก
ชาละวัน
ยำละแง้น
บินลาละบิน V 2
เมียน้อยคอยรัก
คบซ้อน
น้อง ๆ
หักคอไอ้เท่ง
ยิ่งเหย้า ยิ่งหรอย
ยายแล่ม
แม่ฮ้าง
ชมทุ่ง||เพลิน พรหมแดน
สวยขยี้ใจ
รักจากที่บางปะกง||สดใส รุ่งโพธิ์ทอง
ยายแล่มิ|||ยายแล่ม
มานะ
191
ยาม||ลาบานูน
วณิพก||คาราบาว
หลงวัฒน์|นิติ|คาราบาว|หลงวัตน์
บัวลอย|นิติ|คาราบาว
ตลอดเวลา||พงษ์สิทธิ์ คำภีร์`,`หัวใจมักง่ายต้นฉบับ|นิติ
มือปืน|นิติ|พงษ์สิทธิ์ คำภีร์
เพราะพี่รักจริง|นิติ
หลงกล|นิติ|หิน เหล็ก ไฟ
เคยรักฉันบ้างไหม|นิติ|LOSO
พรหมลิขิต|นิติ|Big Ass
เชือกวิเศษ|นิติ|ลาบานูน
ฝนตกที่หน้าต่าง|นิติ|LOSO
สิทธิ์ของเธอ|นิติ
@5
เธอเป็นแฟนฉันแล้ว|นิติ|KALA
ซากอ้อย|นิติ
ฝากแฟนผมด้วย|นิติ
@26
หมูในอวย|นิติ
เลี้ยงส่ง|นิติ|So Cool
หัวใจสะออน|นิติ|อัสนี วสันต์`,`ขี้หึง|นิติ|Silly Fools
น้ำลาย|นิติ|Silly Fools
ช่องว่างในหัวใจ|นิติ|เสือ ธนพล
รั้วทะเล|นิติ
เป็นแฟนกันตั้งแต่เมื่อไหร่|นิติ|KALA
ความเชื่อ|นิติ|Bodyslam
เพียงกระซิบ|นิติ|Blackhead
กระเป๋าแบนแฟนยิ้ม|นิติ|The Richman Toy
ทนได้ทุกที|นิติ
คนหนังเหนียว|นิติ
@70
รักคนมีเจ้าของ|นิติ|ไอน้ำ
@71
เด็กปั้ม|นิติ||เด็กปั๊ม
บุษบา|นิติ
ขวานบิน
@63
ดีเกินไป
สาหัส||LOSO`,`ไม่อยากพกเมีย
@47
@69`].map((e,t)=>e.split(`
`).map(e=>{if(e.startsWith(`@`)){let n=bn[Number(e.slice(1))-1];return n.groups.push(t),n.id}let[n,r=``,i=``,a=``]=e.split(`|`),o=String(bn.length+1),s=_n[n]??vn[n];return bn.push({id:o,title:n,singer:r,artist:i,aliases:a,groups:[t],cover:bn.length%25,key:s?.key??(o===`24`?`D`:``),chart:s?.chart??``,sheetLoaded:!!s,link:``}),o})),Sn=e=>e.normalize(`NFKC`).toLowerCase().replace(/[\s.ๆ_-]/g,``);function Cn(e){try{let t=new URL(e);return/^https?:$/.test(t.protocol)&&!t.username&&!t.password}catch{return!1}}function wn(e){if(!Cn(e))return``;try{let t=new URL(e),n=decodeURIComponent(t.pathname).split(`/`).filter(Boolean);if(!n.length||n.includes(`category`))return``;let r=n.at(-1).replace(/\.(?:html?|php)$/i,``).replace(/^\d+[-_]?/,``).replace(/[-_]+/g,` `).replace(/^คอร์ด(?:เพลง)?\s*/,``).replace(/\s*คอร์ด(?:เพลง)?$/,``).trim();return/^(?:index|chord|song|search|chords|คอร์ด)$/i.test(r)?``:r}catch{return``}}var Tn=`C C# D D# E F F# G G# A A# B`.split(` `),En=`C Db D Eb E F Gb G Ab A Bb B`.split(` `),er=`C C# Db D D# Eb E F F# Gb G G# Ab A A# Bb B`.split(` `),A=er.concat(er.map(e=>e+`m`)),tr={C:0,D:2,E:4,F:5,G:7,A:9,B:11},nr=e=>(e%12+12)%12;function rr(e){return nr(tr[e[0]]+([`b`,`♭`].includes(e[1])?-1:+!![`#`,`♯`].includes(e[1])))}var ir=e=>e.includes(`b`)||[`F`,`Dm`,`Gm`,`Cm`,`Fm`].includes(e);function ar(e,t){let n=e.endsWith(`m`),r=nr(rr(e)+t);return(e.includes(`b`)||!e.includes(`#`)&&[3,8,10].includes(r)?En:Tn)[r]+(n?`m`:``)}var or=/^([A-G][b#♯♭]?)((?:(?:maj|min|dim|aug|add|sus|omit|no|m|M|Δ|ø|°|\+|-|[b#♯♭]?\d|\([b#♯♭\d,+-]+\)|\/\d))*)(?:\/([A-G][b#♯♭]?))?$/;function sr(e,t,n=!1,r=!1){let i=or.exec(e);if(!i||nr(t)===0&&!r)return e;let a=e=>(n?En:Tn)[nr(rr(e)+t)];return a(i[1])+i[2]+(i[3]?`/`+a(i[3]):``)}function cr(e,t,n){let r=rr(n)-rr(t),i=t!==n&&ir(n)!==ir(t),a=new Set;return{lines:e.replace(/\r/g,``).split(`
`).map(e=>{let t=[],o=e=>{let o=(e=>sr(e,r,ir(n),i))(e);t.push({text:o,chord:!0}),a.add(o)};if(/\[[^\]]+\]/.test(e)){let n=e.split(/(\[[^\]]+\])/g);if(n.some((e,t)=>t%2&&or.test(e.slice(1,-1))))return n.forEach((e,n)=>{n%2&&or.test(e.slice(1,-1))?o(e.slice(1,-1)):e&&t.push({text:e})}),{inline:!0,parts:t}}let s=e.match(/^(\s*(?:\[[^\]]+\]|(?:intro|verse|chorus|outro|solo|bridge|pre[- ]?chorus|hook|ท่อนฮุก|ท่อนร้อง|ดนตรี|อินโทร)\s*\d*\s*[:：]?)\s*)/i)?.[0]||``,c=e.slice(s.length).split(/(N\.?C\.?|[\s|:,·%]+|\(?[xX×]\d+\)?|\s*\/\s+|\s+\/\s*|\.+)/).filter(Boolean),l=e=>or.test(e.replace(/^\((.*)\)$/,`$1`));return c.some(l)&&c.every(e=>l(e)||/^(?:[\s|:,·%/.]+|\(?[xX×]\d+\)?|N\.?C\.?|-)$/i.test(e))?(s&&t.push({text:s}),c.forEach(e=>{l(e)?e.startsWith(`(`)?(t.push({text:`(`}),o(e.slice(1,-1)),t.push({text:`)`})):o(e):t.push({text:e})})):t.push({text:e}),{inline:!1,parts:t}}),chords:[...a]}}function lr(e,t,n){return!e||!t||!n||t===n?e:cr(e,t,n).lines.map(({inline:e,parts:t})=>t.map(t=>e&&t.chord?`[`+t.text+`]`:t.text).join(``)).join(`
`)}function ur(e){let t={},n=e.replace(/^\s*\{(title|t|artist|subtitle|key)\s*:\s*([^}\n]+)\}\s*$/gim,(e,n,r)=>(t[n.toLowerCase()]=r.trim(),``)).replace(/^\n+/,``).trimEnd(),r=t.key?.replace(/♯/g,`#`).replace(/♭/g,`b`);return{title:t.title||t.t,artist:t.artist||t.subtitle,key:A.includes(r)?r:``,chart:n}}var dr={C:`x32010`,A:`x02220`,G:`320003`,E:`022100`,D:`xx0232`,Am:`x02210`,Em:`022000`,Dm:`xx0231`,C7:`x32310`,A7:`x02020`,G7:`320001`,E7:`020100`,D7:`xx0212`,Am7:`x02010`,Em7:`020000`,Dm7:`xx0211`,B7:`x21202`,Cmaj7:`x32000`,Dmaj7:`xx0222`,Amaj7:`x02120`},fr=`mchord.collection.v1`;function pr(e){let t=JSON.parse(e),n=new Set,r=()=>{throw Error(`ไฟล์ไม่ตรงกับรูปแบบคลังเพลงของ MChord`)};Array.isArray(t?.songs)&&Array.isArray(t.favorites)&&Array.isArray(t.recent)&&typeof t.targets==`object`&&t.targets||r();for(let e of t.songs)(!e||![e.id,e.title,e.singer,e.artist,e.link,e.chart,e.key,e.aliases].every(e=>typeof e==`string`)||!e.title.trim()||!/^\w+$/.test(e.id)||n.has(e.id)||!Array.isArray(e.groups)||!e.groups.every(e=>[0,1,2,3].includes(e))||!Number.isInteger(e.cover)||e.cover<0||e.cover>24||e.link&&!Cn(e.link)||e.key&&!A.includes(e.key))&&r(),n.add(e.id);let i={};for(let[e,r]of Object.entries(t.targets))typeof r==`string`&&n.has(e)&&A.includes(r)&&(i[e]=r);let a=new Map(bn.filter(e=>e.sheetLoaded).map(e=>[e.id,e]));for(let e of t.songs){e.singer===`ยิ้ม`&&(e.singer=`ยิม`);let t=a.get(e.id);if(!t||t.title!==e.title)continue;!e.singer&&t.singer&&(e.singer=t.singer);let n=!!_n[e.title]&&!!vn[e.title]&&e.chart===vn[e.title].chart;!n&&e.chart===t.chart&&e.key&&e.key!==t.key?e.chart=lr(e.chart,t.key,e.key):(n||!e.sheetLoaded&&!e.chart.trim())&&(!n&&e.key?i[e.id]=e.key.replace(/m$/,``)+(t.key.endsWith(`m`)?`m`:``):delete i[e.id],e.chart=t.chart,e.key=t.key,e.sheetLoaded=!0)}return{songs:t.songs,favorites:t.favorites.filter(e=>n.has(e)),recent:t.recent.filter(e=>n.has(e)),targets:i}}var j={songs:bn,favorites:[],recent:[],targets:{}},mr=`./api/index.php`;async function hr(e,t){try{let n=await fetch(`${mr}?action=${e}`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(t)}),r=n.headers.get(`content-type`)||``;return!n.ok||!r.includes(`application/json`)?!1:!!(await n.json())?.ok}catch{return!1}}async function gr(e){for(let t=0;t<e.length;t++)if(!await hr(e[t].action,e[t].payload))return{ok:!1,remaining:e.slice(t)};return{ok:!0,remaining:[]}}async function _r(){try{let e=await fetch(mr,{cache:`no-store`}),t=e.headers.get(`content-type`)||``;if(!e.ok||!t.includes(`application/json`))return null;let n=await e.json();return!n?.ok||!Array.isArray(n.songs)?null:pr(JSON.stringify({songs:n.songs,favorites:Array.isArray(n.favorites)?n.favorites:[],recent:Array.isArray(n.recent)?n.recent:[],targets:n.targets&&typeof n.targets==`object`?n.targets:{}}))}catch{return null}}var vr=e=>hr(`replace_all`,e),yr=`mchord.pendingSync.v1`,br=`mchord.hasBackend.v1`;function xr(e){return e.action===`save_song`?e.payload.song.id:e.action===`replace_all`?null:e.payload.id}function M(e,t){if(t.action===`replace_all`)return[t];let n=xr(t);return t.action===`delete_song`&&n?[...e.filter(e=>e.action===`replace_all`||xr(e)!==n),t]:[...e.filter(e=>e.action!==t.action||xr(e)!==n),t]}function Sr(){try{let e=localStorage.getItem(yr);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t:[]}catch{return[]}}function Cr(){try{return localStorage.getItem(br)===`true`}catch{return!1}}function wr(){try{localStorage.setItem(br,`true`)}catch{}}var Tr=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),N=e(((e,t)=>{t.exports=Tr()}))(),Er=[r,ft,gt,lt];function ei({index:e}){return N.jsx(`span`,{className:`cover`,"aria-hidden":!0,style:{backgroundPosition:e%5*25+`% `+Math.floor(e/5)*25+`%`}})}function ti({name:e}){return e?N.jsxs(`span`,{className:`singer color`+[`ยิม`,`ดรีม`,`เดือน`,`นิติ`].indexOf(e),children:[N.jsx(yt,{size:15,weight:`bold`}),e]}):N.jsx(`span`,{className:`muted`,children:`–`})}function ni({groups:e}){return N.jsxs(`span`,{className:`groups`,children:[e.map(e=>{let t=Er[e];return N.jsxs(`span`,{children:[N.jsx(t,{size:17}),yn[e]]},e)}),!e.length&&`ทั่วไป`]})}function ri({yes:e,toggle:t}){return N.jsx(`button`,{className:`icon heart `+(e?`liked`:``),"aria-label":e?`ลบจากเพลงโปรด`:`เพิ่มในเพลงโปรด`,"aria-pressed":e,onClick:t,children:N.jsx(ht,{size:22,weight:e?`fill`:`regular`})})}function ii({title:e,close:t,children:n,small:r=!1}){let i=g.useRef(null);return g.useEffect(()=>{let e=i.current;return e.showModal(),document.body.style.overflow=`hidden`,()=>{e.close(),document.body.style.overflow=``}},[]),N.jsx(`dialog`,{ref:i,className:r?`small`:``,"aria-label":e,onCancel:e=>{e.preventDefault(),t()},onClick:e=>{e.target===i.current&&t()},children:N.jsxs(`div`,{className:`modal`,children:[N.jsxs(`header`,{children:[N.jsx(`h2`,{children:e}),N.jsx(`button`,{"aria-label":`ปิด`,className:`icon`,onClick:t,children:N.jsx(sn,{})})]}),n]})})}function ai({query:e}){return N.jsx(`div`,{className:`sources`,children:[[`DoChord`,`dochord.com`,`https://www.dochord.com/category/สากล/`],[`Chordtabs`,`chordtabs.in.th`,`https://chordtabs.in.th/`]].map(([t,n,r])=>N.jsxs(`a`,{className:`btn`,href:e.trim()?(t=>`https://www.google.com/search?q=`+encodeURIComponent(`site:`+t+` คอร์ด `+e.trim()))(n):r,target:`_blank`,rel:`noopener noreferrer`,children:[t,N.jsx(tt,{})]},t))})}function oi({song:e,exists:t,singers:n,close:r,save:i,remove:a}){let[o,s]=g.useState(e),[c,l]=g.useState(``),[u,d]=g.useState(!1),[f,p]=g.useState(!1),[m,h]=g.useState(!0),_=g.useRef(null);function v(e){l(``),s(t=>({...t,...e}))}async function y(e){if(e){if(e.size>512e3)return l(`เลือกไฟล์ข้อความไม่เกิน 500 KB`);try{let t=ur(await e.text());if(!t.chart.trim()||t.chart.includes(`\0`))throw Error();v({chart:t.chart,title:o.title||t.title||e.name.replace(/\.[^.]+$/,``),artist:o.artist||t.artist||``,key:t.key||o.key})}catch{l(`อ่านไฟล์ไม่ได้ กรุณาใช้ไฟล์ข้อความ UTF-8`)}}}if(u)return N.jsxs(ii,{title:`ลบเพลงนี้หรือไม่`,close:()=>d(!1),small:!0,children:[N.jsxs(`p`,{children:[`เพลง “`,e.title,`” และคอร์ดที่บันทึกไว้จะถูกลบออกจากทุกหมวดในเครื่องนี้`]}),N.jsxs(`footer`,{children:[N.jsx(`button`,{className:`btn`,onClick:()=>d(!1),children:`ยกเลิก`}),N.jsx(`button`,{className:`primary btn`,onClick:a,children:`ลบเพลง`})]})]});let b=cr(o.chart,`C`,`C`).chords;return N.jsx(ii,{title:t?`แก้ไขเพลง`:`เพิ่มเพลง`,close:r,children:N.jsxs(`form`,{onSubmit:e=>{e.preventDefault(),function(){let e=o.title.trim(),t=o.link.trim(),n=o.chart.trimEnd();if(!e)return l(`กรุณากรอกชื่อเพลง`);if(t&&!Cn(t))return l(`กรุณาใช้ลิงก์ http หรือ https`);if(n&&!o.key)return l(`ระบุคีย์ของคอร์ดที่ใส่ เพื่อใช้ปรับคีย์ตอนอ่าน`);i({...o,title:e,link:t,chart:n,artist:o.artist.trim(),singer:o.singer.trim()})}()},children:[N.jsxs(`div`,{className:`fields`,children:[!t&&!o.title&&!o.key&&!o.singer&&!o.artist&&!o.chart&&!o.link&&N.jsx(`button`,{className:`example wide`,type:`button`,onClick:()=>v(ur(`{title: แบบฝึกเปลี่ยนคีย์}
{artist: MChord}
{key: C}
ฝึกจับคอร์ดทีละตัว

C    Dm    Em
F    G     Am

ฝึกคอร์ดที่เปลี่ยนโน้ตเบส

C/E    G/B    F/A

ลองกด + สองครั้งเพื่อเปลี่ยนจากคีย์ C เป็น D
แล้วกด “เดิม C” เพื่อกลับสู่คีย์เริ่มต้น
`)),children:`ลองใช้แบบฝึกเปลี่ยนคีย์`}),N.jsxs(`div`,{className:`title-field wide`,children:[N.jsx(`button`,{type:`button`,"aria-label":`เลือกภาพปก`,onClick:()=>p(!f),children:N.jsx(ei,{index:o.cover})}),N.jsxs(`label`,{children:[`ชื่อเพลง`,N.jsx(`input`,{placeholder:`พิมพ์ชื่อเพลง`,value:o.title,onChange:e=>v({title:e.target.value})})]})]}),f&&N.jsx(`div`,{className:`covers wide`,children:Array.from({length:25},(e,t)=>N.jsx(`button`,{"aria-label":`ปก `+(t+1),type:`button`,onClick:()=>{v({cover:t}),p(!1)},children:N.jsx(ei,{index:t})},t))}),N.jsxs(`label`,{children:[`ศิลปิน`,N.jsx(`input`,{placeholder:`ชื่อศิลปินหรือวง`,value:o.artist,onChange:e=>v({artist:e.target.value})})]}),N.jsxs(`label`,{children:[`ผู้ร้อง`,N.jsx(`input`,{list:`singers`,placeholder:`เลือกหรือพิมพ์ชื่อ`,value:o.singer,onChange:e=>v({singer:e.target.value})}),N.jsx(`datalist`,{id:`singers`,children:n.map(e=>N.jsx(`option`,{children:e},e))})]}),N.jsx(`div`,{className:`wide choices`,children:yn.map((e,t)=>N.jsx(`button`,{type:`button`,"aria-pressed":o.groups.includes(t),className:`chip`,onClick:()=>v({groups:o.groups.includes(t)?o.groups.filter(e=>e!==t):[...o.groups,t]}),children:e},e))}),N.jsxs(`div`,{className:`wide link`,children:[N.jsxs(`label`,{children:[N.jsxs(`span`,{children:[N.jsx(_t,{}),`ลิงก์ต้นทาง`]}),N.jsx(`input`,{value:o.link,inputMode:`url`,placeholder:`วางลิงก์หน้าเพลงเพื่อบันทึกลงคลัง`,onChange:e=>{let t=e.target.value;v({link:t,title:o.title||wn(t)})}})]}),N.jsx(ai,{query:o.title})]}),N.jsxs(`div`,{className:`wide chart-head`,children:[N.jsxs(`label`,{children:[`คีย์ต้นฉบับ`,N.jsxs(`select`,{value:o.key,onChange:e=>function(e){m&&o.key&&e&&o.chart.trim()?v({key:e,chart:lr(o.chart,o.key,e)}):v({key:e})}(e.target.value),children:[N.jsx(`option`,{value:``,children:`ยังไม่ระบุ`}),A.map(e=>N.jsx(`option`,{children:e},e))]})]}),N.jsx(`input`,{hidden:!0,type:`file`,ref:_,accept:`.txt,.cho,.chordpro,.crd,.pro,text/plain`,onChange:e=>{y(e.target.files?.[0]),e.target.value=``}}),N.jsxs(`button`,{className:`btn`,type:`button`,onClick:()=>_.current?.click(),children:[N.jsx(an,{}),`นำเข้าไฟล์`]})]}),o.key&&o.chart.trim()&&N.jsxs(`label`,{className:`wide check`,children:[N.jsx(`input`,{type:`checkbox`,checked:m,onChange:e=>h(e.target.checked)}),N.jsx(`span`,{children:`ปรับคอร์ดในเนื้อเพลงตามคีย์ที่เปลี่ยน`})]}),N.jsxs(`label`,{className:`wide`,children:[`คอร์ดและเนื้อเพลง`,N.jsx(`textarea`,{spellCheck:`false`,rows:5,placeholder:`วางคอร์ดที่คุณมี เช่น
C    Am    Dm    G7
หรือใส่ [C] หน้าคำที่เปลี่ยนคอร์ด`,value:o.chart,onChange:e=>v({chart:e.target.value}),onPaste:e=>{if(o.chart)return;let t=ur(e.clipboardData.getData(`text`));(t.title||t.artist||t.key)&&(e.preventDefault(),v({title:o.title||t.title||``,artist:o.artist||t.artist||``,chart:t.chart,key:t.key||o.key}))}}),N.jsx(`small`,{children:o.chart?b.length?`พบคอร์ด `+b.join(` · `):`ไม่พบคอร์ด ลองแยกคอร์ดไว้บรรทัดเดียวกัน หรือใช้ [C]`:`รองรับไฟล์ข้อความและ ChordPro ที่คุณมีสิทธิ์ใช้ ลิงก์เก็บไว้เปิดดูที่เว็บต้นทาง`})]})]}),N.jsxs(`footer`,{children:[c&&N.jsx(`strong`,{role:`alert`,children:c}),t&&N.jsx(`button`,{type:`button`,className:`icon remove`,"aria-label":`ลบเพลง`,onClick:()=>d(!0),children:N.jsx(rn,{})}),N.jsx(`button`,{type:`button`,className:`btn`,onClick:r,children:`ยกเลิก`}),N.jsxs(`button`,{type:`submit`,className:`btn primary`,children:[N.jsx(ot,{}),`บันทึกเพลง`]})]})]})})}function si({parts:e}){let t=[];for(let n of e)n.chord?t.push({chord:n.text,lyric:``}):t.length?t[t.length-1].lyric+=n.text:t.push({chord:``,lyric:n.text});return N.jsx(`div`,{className:`lyrics`,children:t.map(({chord:e,lyric:t},n)=>N.jsxs(`span`,{className:`beat`,children:[N.jsx(`b`,{children:e}),t]},n))})}function ci({name:e}){let t=function(e){if(dr[e])return{start:1,frets:dr[e]};let t=/^([A-G][b#♯♭]?)(m|7|m7|maj7)?$/.exec(e);if(!t)return null;let n=nr(rr(t[1])-4),r=nr(rr(t[1])-9),i={"":[`133211`,`x13331`],m:[`133111`,`x13321`],7:[`131211`,`x13131`],m7:[`131111`,`x13121`],maj7:[`132211`,`x13231`]},a=Math.min(n,r),o=i[t[2]||``][+(r<n)];return a===0?{start:1,frets:o.replace(/\d/g,e=>String(e-1))}:{start:a,frets:o}}(e);if(!t)return N.jsx(`div`,{className:`diagram simple`,children:e});let{frets:n,start:r}=t;return N.jsxs(`div`,{className:`diagram`,children:[N.jsx(`b`,{children:e}),N.jsxs(`div`,{className:`neck`,role:`img`,"aria-label":e+` เฟรตเริ่มต้น `+r+` ตำแหน่ง `+n.split(``).join(` `),children:[r>1&&N.jsxs(`small`,{children:[r,`fr`]}),n.split(``).map((e,t)=>N.jsx(`i`,{style:{left:t*20+`%`},children:+e>0?N.jsx(`span`,{style:{top:(e-.5)*25+`%`}}):N.jsx(`em`,{children:e===`x`?`×`:`○`})},t))]})]})}function li({song:e,target:t,setTarget:n,edit:r,back:i,liked:a,toggle:o,next:s,prev:c}){let[l,u]=g.useState(()=>window.innerWidth<540?19:21),[d,f]=g.useState(!1),[p,m]=g.useState(24),h=e.key||`C`,_=t||h,{lines:v,chords:y}=g.useMemo(()=>cr(e.chart,h,_),[e.chart,h,_]),b=e.key?er.map(t=>e.key.endsWith(`m`)?t+`m`:t):er.concat(er.map(e=>e+`m`));return g.useEffect(()=>{if(!d)return;let e=0,t=performance.now(),n=0;function r(i){n+=Math.min(100,i-t)*p/1e3,t=i,n>=1&&(window.scrollBy(0,Math.floor(n)),n%=1),window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-1?f(!1):e=requestAnimationFrame(r)}return e=requestAnimationFrame(r),()=>cancelAnimationFrame(e)},[d,p]),N.jsxs(`main`,{className:`read wrap`,children:[N.jsxs(`div`,{className:`read-top`,children:[N.jsxs(`button`,{onClick:i,children:[N.jsx(k,{}),`กลับคลังเพลง`]}),N.jsx(`button`,{className:`icon`,title:`เพลงก่อนหน้า`,disabled:!c,onClick:c,children:N.jsx(it,{})}),N.jsx(`button`,{className:`icon`,title:`เพลงถัดไป`,disabled:!s,onClick:s,children:N.jsx(at,{})})]}),N.jsxs(`section`,{className:`paper`,children:[N.jsxs(`div`,{className:`song-head`,children:[N.jsx(ei,{index:e.cover}),N.jsxs(`div`,{className:`song-info`,children:[N.jsx(`h1`,{children:e.title}),e.artist&&N.jsx(`div`,{children:e.artist}),N.jsxs(`div`,{className:`meta`,children:[e.singer&&N.jsx(ti,{name:e.singer}),N.jsx(ni,{groups:e.groups})]})]}),N.jsx(ri,{yes:a,toggle:o}),N.jsxs(`button`,{className:`btn`,onClick:r,"aria-label":`แก้ไขเพลง`,children:[N.jsx(Tt,{}),N.jsx(`span`,{children:`แก้ไขเพลง`})]})]}),N.jsxs(`div`,{className:`tools`,children:[N.jsxs(`div`,{className:`control`,children:[N.jsx(`span`,{children:e.key?`คีย์เพลง`:`คีย์ฝึก`}),N.jsxs(`div`,{className:`stepper`,children:[N.jsx(`button`,{"aria-label":`ลดคีย์`,onClick:()=>n(ar(_,-1)),children:N.jsx(bt,{})}),N.jsx(`select`,{"aria-label":`เลือกคีย์`,value:_,onChange:e=>n(e.target.value),children:b.map(e=>N.jsx(`option`,{children:e},e))}),N.jsx(`button`,{"aria-label":`เพิ่มคีย์`,onClick:()=>n(ar(_,1)),children:N.jsx(en,{})})]}),N.jsxs(`button`,{className:`reset`,onClick:()=>n(h),children:[N.jsx(O,{}),e.key?`เดิม `+h:`เริ่มใหม่`]})]}),e.chart&&N.jsxs(N.Fragment,{children:[N.jsxs(`div`,{className:`control`,children:[N.jsxs(`div`,{className:`stepper`,children:[N.jsx(`button`,{disabled:l<=15,"aria-label":`ลดขนาด`,onClick:()=>u(l-2),children:`A-`}),N.jsx(`button`,{disabled:l>=37,"aria-label":`เพิ่มขนาด`,onClick:()=>u(l+2),children:`A+`})]}),N.jsxs(`button`,{className:`btn`,"aria-pressed":d,onClick:()=>f(!d),children:[d?N.jsx(wt,{}):N.jsx(Et,{}),d?`หยุด`:`เลื่อนอัตโนมัติ`]})]}),d&&N.jsx(`input`,{"aria-label":`ความเร็ว`,type:`range`,min:`5`,max:`80`,value:p,onChange:e=>m(+e.target.value)})]})]}),N.jsxs(`div`,{className:`reader-body`,children:[e.link&&N.jsxs(`a`,{className:`btn sourceURL`,href:e.link,target:`_blank`,rel:`noopener noreferrer`,children:[N.jsx(_t,{}),`เปิดเว็บต้นทาง`]}),e.chart?N.jsxs(N.Fragment,{children:[y.length>0&&N.jsxs(`details`,{className:`grips`,children:[N.jsxs(`summary`,{children:[`ผังจับคอร์ด `,N.jsx(`span`,{children:y.join(`  ·  `)})]}),N.jsx(`div`,{className:`diagrams`,children:y.map(e=>N.jsx(ci,{name:e},e))})]}),N.jsx(`div`,{className:`sheet`,style:{fontSize:l},children:v.map(({inline:e,parts:t},n)=>e?N.jsx(si,{parts:t},n):N.jsx(`div`,{className:t.length===1&&!t[0].chord&&/^(Intro|Verse|Pre-?Chorus|Chorus|Hook|Bridge|Solo|Instru|Outro)(\s+\d+)?$/i.test(t[0].text.trim())?`section-label`:``,children:t.map((e,t)=>e.chord?N.jsx(`b`,{children:e.text},t):e.text)},n))})]}):N.jsxs(N.Fragment,{children:[N.jsxs(`div`,{className:`missing`,children:[N.jsxs(`div`,{children:[N.jsx(`h2`,{children:`ยังไม่มีคอร์ดของเพลงนี้`}),N.jsx(`p`,{children:`เพิ่มคอร์ดที่คุณมีเพื่อปรับคีย์และเลื่อนหน้าอัตโนมัติ`})]}),N.jsxs(`button`,{className:`btn primary`,onClick:r,children:[N.jsx(Ct,{}),`เพิ่มคอร์ด`]})]}),N.jsxs(`h3`,{children:[`ผังจับคอร์ดสำหรับฝึกในคีย์ `,_]}),N.jsx(`div`,{className:`diagrams`,children:function(e){let t=e.endsWith(`m`);return(t?[0,3,5,7,8,10]:[0,2,4,5,7,9]).map((n,r)=>(ir(e)?En:Tn)[nr(rr(e)+n)]+((t?[0,2,3]:[1,2,5]).includes(r)?`m`:``))}(_).map(e=>N.jsx(ci,{name:e},e))})]}),N.jsxs(`div`,{className:`lookup`,children:[N.jsx(`h3`,{children:`ค้นหาเพลงนี้บนเว็บอื่น`}),N.jsx(ai,{query:e.title})]})]})]})]})}var ui=[`คลังเพลง`,`เพลงโปรด`,`เปิดล่าสุด`],di=[St,ht,n],fi=[tn,...Er],pi=new Intl.Collator(`th`,{numeric:!0});function mi(e){try{return localStorage.getItem(e)}catch{return null}}function hi(){let e=mi(fr);if(!e)return j;try{return pr(e)}catch{return null}}cn.createRoot(document.getElementById(`root`)).render(N.jsx(function(){let[e]=g.useState(hi),[t,n]=g.useState(e||j),[r,i]=g.useState(`checking`),[a,o]=g.useState(()=>navigator.onLine),[s,c]=g.useState(!1),[l,u]=g.useState(Sr),[d,f]=g.useState(!1),p=g.useRef(l);p.current=l;let m=g.useRef(!1),[h,_]=g.useState(e?``:`เปิดข้อมูลเดิมไม่ได้ กรุณานำเข้าไฟล์สำรอง`),[v,y]=g.useState(mi(`mchord.dark`)===`true`),[b,ee]=g.useState(0),[x,te]=g.useState(``),[S,C]=g.useState(-1),[ne,re]=g.useState(``),[w,ie]=g.useState(!1),[ae,oe]=g.useState(`default`),[se,ce]=g.useState(null),[le,ue]=g.useState(location.hash.slice(1)),[de,fe]=g.useState([]),[pe,me]=g.useState(!1),[he,ge]=g.useState(),[_e,ve]=g.useState(``),ye=g.useRef(null),be=g.useRef(null),xe=g.useRef(0),{songs:Se,favorites:Ce,recent:T,targets:E}=t,we=Se.find(e=>e.id===le),Te=Array.from(new Set([`ยิม`,`ดรีม`,`เดือน`,`นิติ`,...Se.map(e=>e.singer).filter(Boolean)])),Ee=Cn(x.trim()),D=Sn(x),O=Se.filter(e=>(b===0||(b===1?Ce:T).includes(e.id))&&(S<0||e.groups.includes(S))&&(!ne||e.singer===ne)&&(!D||Sn([e.title,e.artist,e.singer,e.aliases,e.link].join(` `)).includes(D))),k=O.filter(e=>e.chart);if(w&&(O=k),ae===`abc`?O.sort((e,t)=>pi.compare(e.title,t.title)):ae===`reverse`&&O.reverse(),ae!==`abc`&&ae!==`reverse`&&(b===2||S>=0)){let e=b===2?T:xn[S],t=t=>e.includes(t)?e.indexOf(t):e.length;O.sort((e,n)=>t(e.id)-t(n.id))}let tt=de.length?de:O.map(e=>e.id),it=tt.indexOf(le);function at(e){p.current=e,u(e),function(e){try{e.length?localStorage.setItem(yr,JSON.stringify(e)):localStorage.removeItem(yr)}catch{}}(e)}async function ot(){if(!m.current){if(!navigator.onLine)i(Cr()?`offline`:`local`);else{m.current=!0,f(!0);try{let t=p.current;if(t.length){let e=await gr(t);if(at(e.remaining),!e.ok){i(Cr()?`offline`:`local`);return}}let r=await _r();if(!r){i(Cr()?`offline`:`local`);return}if(wr(),!r.songs.length){await vr(e||j),i(`mysql`);return}n(r),_(``),i(`mysql`);try{localStorage.setItem(fr,JSON.stringify(r))}catch{}}finally{m.current=!1,f(!1)}}}}g.useEffect(()=>{(function(e){`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`).then(()=>navigator.serviceWorker.ready).then(()=>e()).catch(()=>{})})(()=>c(!0)),ot();let e=()=>{o(!0),ot()},t=()=>{o(!1),i(Cr()?`offline`:`local`)};return window.addEventListener(`online`,e),window.addEventListener(`offline`,t),()=>{window.removeEventListener(`online`,e),window.removeEventListener(`offline`,t)}},[]),g.useEffect(()=>{document.documentElement.dataset.theme=v?`dark`:`light`;try{localStorage.setItem(`mchord.dark`,String(v))}catch{}},[v]),g.useEffect(()=>{document.title=(we?.title||`คลังคอร์ดเพลง`)+` | MChord`},[we]),g.useEffect(()=>{let e=e=>{!document.querySelector(`dialog`)&&e.key===`/`&&document.activeElement!==ye.current&&ye.current&&(e.preventDefault(),ye.current.focus())},t=()=>{ue(location.hash.slice(1)),ce(null),requestAnimationFrame(()=>window.scrollTo(0,location.hash?0:xe.current))};return window.addEventListener(`keydown`,e),window.addEventListener(`popstate`,t),()=>{window.removeEventListener(`keydown`,e),window.removeEventListener(`popstate`,t)}},[]);function st(t,r=!1){if(n(t),e||r||!h)try{localStorage.setItem(fr,JSON.stringify(t)),_(``)}catch{_(`บันทึกลงอุปกรณ์ไม่ได้ กรุณาสำรองข้อมูลก่อนปิดหน้านี้`)}}function ct(e){(r!==`local`||Cr())&&(!navigator.onLine||r!==`mysql`||p.current.length?(at(M(p.current,e)),r===`mysql`&&i(`offline`)):((e,t)=>hr(e,t))(e.action,e.payload).then(t=>{t||(at(M(p.current,e)),i(`offline`))}))}function lt(e){let n=!Ce.includes(e);st({...t,favorites:n?[e,...Ce]:Ce.filter(t=>t!==e)}),ct({action:`toggle_favorite`,payload:{id:e,liked:n}})}function ft(){C(-1),te(``),re(``),oe(`default`),ie(!1)}function ht(e){history.replaceState(null,``,location.pathname+location.search),ue(``),ee(e),ft(),window.scrollTo(0,0)}function gt(e,n=t,r){we?history.replaceState(history.state,``,`#`+e):(xe.current=window.scrollY,fe(r||O.map(e=>e.id)),history.pushState({reader:!0},``,`#`+e)),ue(e),st({...n,recent:[e,...n.recent.filter(t=>t!==e)]}),ct({action:`mark_recent`,payload:{id:e}}),window.scrollTo(0,0)}function _t(){history.state?.reader?history.back():ht(b)}function bt(){let e={id:Date.now().toString(36),title:``,singer:``,artist:``,aliases:``,groups:[],cover:Math.floor(Math.random()*25),key:``,chart:``,link:``};we||(e.title=Ee?wn(x.trim()):x.trim(),Ee&&(e.link=x.trim()),e.singer=ne,S>=0&&(e.groups=[S])),ce(e)}async function Ct(e){if(e)try{if(e.size>1e7)throw Error();ge(pr(await e.text())),ve(``)}catch{ve(`อ่านไฟล์ไม่ได้ กรุณาเลือกไฟล์ JSON ที่สำรองจาก MChord`)}}return N.jsxs(N.Fragment,{children:[N.jsx(`header`,{className:`top`,children:N.jsxs(`div`,{className:`wrap`,children:[N.jsxs(`button`,{className:`brand`,onClick:()=>ht(0),children:[N.jsx(`span`,{children:N.jsx(on,{weight:`bold`,size:26})}),`MChord`]}),N.jsx(`nav`,{children:ui.map((e,t)=>{let n=di[t];return N.jsxs(`button`,{"aria-pressed":b===t,onClick:()=>ht(t),children:[N.jsx(n,{weight:t===b?`fill`:`regular`}),e]},e)})}),N.jsxs(`div`,{className:`actions`,children:[N.jsx(`button`,{className:`icon manage`,"aria-label":`จัดการคลังเพลง`,title:`สำรองและย้ายคลังเพลง`,onClick:()=>me(!0),children:N.jsx(pt,{})}),N.jsx(`button`,{className:`icon`,"aria-label":v?`โหมดสว่าง`:`โหมดมืด`,onClick:()=>y(!v),children:v?N.jsx(nn,{}):N.jsx(xt,{})}),N.jsxs(`button`,{className:`btn primary`,onClick:bt,children:[N.jsx(en,{weight:`bold`}),`เพิ่มเพลง`]})]})]})}),h&&N.jsx(`button`,{className:`warning`,onClick:()=>me(!0),children:h}),we?N.jsx(li,{song:we,target:E[le],setTarget:e=>{let n={...E},r=e===we.key?``:e;r?n[le]=r:delete n[le],st({...t,targets:n}),ct({action:`set_target`,payload:{id:le,key:r}})},edit:()=>ce(we),back:_t,toggle:()=>lt(le),liked:Ce.includes(le),next:it>=0&&tt[it+1]?()=>gt(tt[it+1]):void 0,prev:it>0?()=>gt(tt[it-1]):void 0},le):N.jsxs(`main`,{className:`wrap library`,children:[N.jsxs(`section`,{className:`hero`,children:[N.jsxs(`div`,{children:[N.jsx(`h1`,{children:b===0?`คลังคอร์ดเพลง`:ui[b]}),N.jsxs(`span`,{"aria-live":`polite`,children:[O.length,` เพลง`]})]}),N.jsxs(`div`,{className:`search`,children:[N.jsx(vt,{size:23}),N.jsx(`input`,{"aria-label":`ค้นหาเพลง`,ref:ye,placeholder:`ค้นหาเพลง ศิลปิน ผู้ร้อง หรือวางลิงก์`,value:x,onChange:e=>te(e.target.value)}),x?N.jsx(`button`,{className:`icon`,onClick:()=>te(``),"aria-label":`ล้างคำค้น`,children:N.jsx(sn,{})}):N.jsx(`kbd`,{children:`/`})]})]}),N.jsxs(`div`,{className:`filters`,children:[N.jsx(`div`,{className:`choices`,children:[`ทั้งหมด`,...yn].map((e,t)=>{let n=fi[t];return N.jsxs(`button`,{className:`chip`,"aria-pressed":S===t-1,onClick:()=>C(t-1),children:[N.jsx(n,{weight:S===t-1?`fill`:`regular`}),e]},e)})}),N.jsxs(`div`,{className:`selection`,children:[N.jsxs(`button`,{className:`btn sheet-filter`+(w?` chosen`:``),"aria-pressed":w,onClick:()=>ie(!w),children:[N.jsx(mt,{}),`มีคอร์ด `,k.length]}),N.jsxs(`label`,{className:`btn select `+(ne?`chosen`:``),children:[N.jsx(yt,{}),ne||`ผู้ร้องทั้งหมด`,N.jsx(rt,{size:14}),N.jsxs(`select`,{"aria-label":`กรองผู้ร้อง`,value:ne,onChange:e=>re(e.target.value),children:[N.jsx(`option`,{value:``,children:`ผู้ร้องทั้งหมด`}),Te.map(e=>N.jsx(`option`,{children:e},e))]})]}),N.jsxs(`label`,{className:`btn select sort `+(ae==="default"?``:`chosen`),children:[N.jsx(nt,{}),N.jsx(`span`,{children:ae==="default"?`เรียงลำดับ`:ae===`abc`?`ก ถึง ฮ`:`ใหม่สุด`}),N.jsxs(`select`,{"aria-label":`เรียงลำดับ`,value:ae,onChange:e=>oe(e.target.value),children:[N.jsx(`option`,{value:`default`,children:`ลำดับเดิม`}),N.jsx(`option`,{value:`abc`,children:`ชื่อเพลง ก ถึง ฮ`}),N.jsx(`option`,{value:`reverse`,children:`เพิ่มล่าสุดก่อน`})]})]})]})]}),Ee?N.jsxs(`div`,{className:`external`,children:[N.jsx(`span`,{children:wn(x.trim())||`ลิงก์เพลง`}),N.jsxs(`button`,{className:`btn primary`,onClick:bt,children:[`เพิ่มจากลิงก์`,N.jsx(et,{})]})]}):x.trim()&&N.jsxs(`div`,{className:`external`,children:[N.jsxs(`span`,{children:[`หา “`,x.trim(),`” จากเว็บอื่น`]}),N.jsx(ai,{query:x})]}),N.jsx(`section`,{className:`catalog`,children:O.length?N.jsxs(N.Fragment,{children:[N.jsxs(`div`,{className:`row headings`,children:[N.jsx(`span`,{children:`#`}),N.jsx(`span`,{children:`ชื่อเพลง`}),N.jsx(`span`,{children:`ศิลปิน`}),N.jsx(`span`,{children:`ผู้ร้อง`}),N.jsx(`span`,{children:`หมวดหมู่`})]}),O.map((e,t)=>N.jsxs(`div`,{className:`row track`,children:[N.jsx(`span`,{className:`num`,children:t+1}),N.jsxs(`button`,{className:`title`,"aria-label":e.title,onClick:()=>gt(e.id),children:[N.jsx(ei,{index:e.cover}),N.jsxs(`span`,{children:[e.title,e.chart&&N.jsx(mt,{className:`ready`,"aria-label":`มีคอร์ด`}),e.key&&N.jsx(`small`,{className:`key`,children:E[e.id]||e.key}),N.jsx(`small`,{className:`mobileArtist`,children:e.artist||e.groups.map(e=>yn[e]).join(` · `)})]})]}),N.jsx(`span`,{className:`artist`,children:e.artist||`–`}),N.jsx(`span`,{className:`person`,children:N.jsx(ti,{name:e.singer})}),N.jsx(ni,{groups:e.groups}),N.jsx(ri,{yes:Ce.includes(e.id),toggle:()=>lt(e.id)}),N.jsx(`button`,{className:`icon more`,"aria-label":`จัดการ `+e.title,onClick:()=>ce(e),children:N.jsx(ut,{size:23,weight:`bold`})})]},e.id))]}):N.jsxs(`div`,{className:`empty`,children:[N.jsx(St,{size:44}),N.jsx(`h2`,{children:x||ne||S>=0||w?`ไม่พบเพลงที่ตรงกัน`:[`ยังไม่มีเพลง`,`ยังไม่มีเพลงโปรด`,`ยังไม่ได้เปิดเพลง`][b]}),x||ne||S>=0||w?N.jsx(`button`,{className:`btn`,onClick:ft,children:`ล้างตัวกรอง`}):b===0?null:N.jsxs(`button`,{className:`btn`,onClick:()=>ht(0),children:[`ไปที่คลังเพลง`,N.jsx(et,{})]}),!Ee&&x.trim()&&N.jsx(`button`,{className:`btn primary`,onClick:bt,children:`เพิ่มเพลงนี้`})]})})]}),N.jsx(`footer`,{className:`bottom wrap`,children:N.jsxs(`button`,{onClick:()=>me(!0),children:[N.jsx(pt,{}),`จัดการข้อมูลและสำรองเพลง`,!a||r===`offline`?N.jsx(`span`,{className:`db-badge offline`,children:l.length?`โหมดออฟไลน์ · รอซิงก์ ${l.length}`:`โหมดออฟไลน์`}):r===`mysql`?N.jsx(`span`,{className:`db-badge`,children:`MySQL เชื่อมต่อแล้ว`}):null,s&&a&&r!==`offline`&&N.jsx(`span`,{className:`db-badge ready-offline`,children:`พร้อมใช้ออฟไลน์`})]})}),se&&N.jsx(oi,{song:se,exists:Se.some(e=>e.id===se.id),singers:Te,close:()=>ce(null),save:function(e){let n=Se.find(t=>t.id===e.id),r={...t,targets:{...E},songs:n?Se.map(t=>t.id===e.id?e:t):[...Se,e]};n?.key!==e.key&&delete r.targets[e.id],ce(null),n&&!we?st(r):(n||(ft(),ee(0),fe(r.songs.map(e=>e.id))),gt(e.id,r,r.songs.map(e=>e.id))),ct({action:`save_song`,payload:{song:e}})},remove:function(){if(!se)return;let e=se.id,t=t=>t!==e,n={...E};delete n[e],st({songs:Se.filter(e=>t(e.id)),recent:T.filter(t),favorites:Ce.filter(t),targets:n}),ct({action:`delete_song`,payload:{id:e}}),ce(null),we&&_t()}}),pe&&N.jsx(ii,{title:`จัดการคลังเพลง`,small:!0,close:()=>{me(!1),ge(void 0),ve(``)},children:he?N.jsxs(N.Fragment,{children:[N.jsxs(`p`,{children:[`แทนที่คลังปัจจุบันด้วยข้อมูล `,he.songs.length,` เพลงจากไฟล์สำรองหรือไม่`]}),N.jsxs(`footer`,{children:[N.jsx(`button`,{className:`btn`,onClick:()=>ge(void 0),children:`ยกเลิก`}),N.jsx(`button`,{className:`btn primary`,onClick:()=>{st(he,!0),ct({action:`replace_all`,payload:he}),ge(void 0),me(!1),ht(0)},children:`แทนที่คลัง`})]})]}):N.jsxs(N.Fragment,{children:[N.jsx(`p`,{children:!a||r===`offline`?`ขณะนี้อยู่ในโหมดออฟไลน์ สามารถอ่านคอร์ด ปรับคีย์ และแก้ไขเพลงได้ตามปกติ เมื่อกลับมามีเน็ตระบบจะซิงก์ข้อมูลกลับเข้า MySQL ให้อัตโนมัติ`:r===`mysql`?`คลังเพลงเชื่อมต่อกับฐานข้อมูล MySQL แล้ว ทุกการแก้ไข คีย์เพลง และเพลงโปรดจะซิงก์ร่วมกันทุกอุปกรณ์ สามารถดาวน์โหลดหรือนำเข้าไฟล์สำรอง JSON ได้จากเมนูนี้`:`คลังเพลงบันทึกในเบราว์เซอร์นี้ หากต้องการย้ายไปมือถือหรือ iPad ให้ดาวน์โหลดไฟล์สำรองแล้วเปิดไฟล์ผ่านเมนูนี้บนอุปกรณ์นั้น`}),N.jsxs(`div`,{className:`offline-box`,children:[N.jsx(`strong`,{children:s?`พร้อมเปิดดูแม้ไม่มีเน็ต (PWA)`:`การเปิดใช้งานแบบไม่มีเน็ต (PWA)`}),N.jsx(`span`,{children:s?`แคชตัวเว็บและคอร์ดเพลงไว้ในเครื่องนี้แล้ว กด “เพิ่มไปยังหน้าจอโฮม” บน Safari / Chrome เพื่อเปิดเหมือนแอปได้เลย`:`เมื่อเปิดผ่าน https:// หรือ localhost ตัวเว็บจะแคชไฟล์อัตโนมัติเพื่อเปิดดูได้แม้ไม่มีอินเทอร์เน็ต`})]}),l.length>0&&N.jsx(`button`,{className:`btn primary`,disabled:!a||d,onClick:()=>ot(),children:d?`กำลังซิงก์...`:`ซิงก์รายการที่แก้ไว้ออฟไลน์ (${l.length})`}),N.jsxs(`button`,{className:`btn`,onClick:()=>function(e){let t=document.createElement(`a`);t.href=URL.createObjectURL(new Blob([JSON.stringify(e,null,2)],{type:`application/json`})),t.download=`MChord-`+new Date().toISOString().slice(0,10)+`.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}(t),children:[N.jsx(dt,{}),`ดาวน์โหลดไฟล์สำรอง`]}),N.jsxs(`button`,{className:`btn`,onClick:()=>be.current?.click(),children:[N.jsx(an,{}),`นำเข้าไฟล์สำรอง`]}),N.jsx(`input`,{hidden:!0,type:`file`,accept:`.json`,ref:be,onChange:e=>{Ct(e.target.files?.[0]),e.target.value=``}}),_e&&N.jsx(`p`,{role:`alert`,children:_e})]})})]})},{}));