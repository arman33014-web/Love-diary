var P_=Object.defineProperty;var L_=(s,e,t)=>e in s?P_(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Ue=(s,e,t)=>L_(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const h of l.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();var Au={exports:{}},ja={},bu={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yp;function D_(){if(Yp)return xt;Yp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),h=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),x=Symbol.iterator;function v(N){return N===null||typeof N!="object"?null:(N=x&&N[x]||N["@@iterator"],typeof N=="function"?N:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function S(N,ie,Ae){this.props=N,this.context=ie,this.refs=E,this.updater=Ae||y}S.prototype.isReactComponent={},S.prototype.setState=function(N,ie){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,ie,"setState")},S.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function g(){}g.prototype=S.prototype;function P(N,ie,Ae){this.props=N,this.context=ie,this.refs=E,this.updater=Ae||y}var L=P.prototype=new g;L.constructor=P,M(L,S.prototype),L.isPureReactComponent=!0;var b=Array.isArray,O=Object.prototype.hasOwnProperty,F={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function G(N,ie,Ae){var J,fe={},xe=null,_e=null;if(ie!=null)for(J in ie.ref!==void 0&&(_e=ie.ref),ie.key!==void 0&&(xe=""+ie.key),ie)O.call(ie,J)&&!U.hasOwnProperty(J)&&(fe[J]=ie[J]);var we=arguments.length-2;if(we===1)fe.children=Ae;else if(1<we){for(var Le=Array(we),Ke=0;Ke<we;Ke++)Le[Ke]=arguments[Ke+2];fe.children=Le}if(N&&N.defaultProps)for(J in we=N.defaultProps,we)fe[J]===void 0&&(fe[J]=we[J]);return{$$typeof:s,type:N,key:xe,ref:_e,props:fe,_owner:F.current}}function R(N,ie){return{$$typeof:s,type:N.type,key:ie,ref:N.ref,props:N.props,_owner:N._owner}}function C(N){return typeof N=="object"&&N!==null&&N.$$typeof===s}function z(N){var ie={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(Ae){return ie[Ae]})}var Q=/\/+/g;function $(N,ie){return typeof N=="object"&&N!==null&&N.key!=null?z(""+N.key):ie.toString(36)}function re(N,ie,Ae,J,fe){var xe=typeof N;(xe==="undefined"||xe==="boolean")&&(N=null);var _e=!1;if(N===null)_e=!0;else switch(xe){case"string":case"number":_e=!0;break;case"object":switch(N.$$typeof){case s:case e:_e=!0}}if(_e)return _e=N,fe=fe(_e),N=J===""?"."+$(_e,0):J,b(fe)?(Ae="",N!=null&&(Ae=N.replace(Q,"$&/")+"/"),re(fe,ie,Ae,"",function(Ke){return Ke})):fe!=null&&(C(fe)&&(fe=R(fe,Ae+(!fe.key||_e&&_e.key===fe.key?"":(""+fe.key).replace(Q,"$&/")+"/")+N)),ie.push(fe)),1;if(_e=0,J=J===""?".":J+":",b(N))for(var we=0;we<N.length;we++){xe=N[we];var Le=J+$(xe,we);_e+=re(xe,ie,Ae,Le,fe)}else if(Le=v(N),typeof Le=="function")for(N=Le.call(N),we=0;!(xe=N.next()).done;)xe=xe.value,Le=J+$(xe,we++),_e+=re(xe,ie,Ae,Le,fe);else if(xe==="object")throw ie=String(N),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return _e}function se(N,ie,Ae){if(N==null)return N;var J=[],fe=0;return re(N,J,"","",function(xe){return ie.call(Ae,xe,fe++)}),J}function ee(N){if(N._status===-1){var ie=N._result;ie=ie(),ie.then(function(Ae){(N._status===0||N._status===-1)&&(N._status=1,N._result=Ae)},function(Ae){(N._status===0||N._status===-1)&&(N._status=2,N._result=Ae)}),N._status===-1&&(N._status=0,N._result=ie)}if(N._status===1)return N._result.default;throw N._result}var he={current:null},H={transition:null},oe={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:H,ReactCurrentOwner:F};function q(){throw Error("act(...) is not supported in production builds of React.")}return xt.Children={map:se,forEach:function(N,ie,Ae){se(N,function(){ie.apply(this,arguments)},Ae)},count:function(N){var ie=0;return se(N,function(){ie++}),ie},toArray:function(N){return se(N,function(ie){return ie})||[]},only:function(N){if(!C(N))throw Error("React.Children.only expected to receive a single React element child.");return N}},xt.Component=S,xt.Fragment=t,xt.Profiler=a,xt.PureComponent=P,xt.StrictMode=r,xt.Suspense=p,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=oe,xt.act=q,xt.cloneElement=function(N,ie,Ae){if(N==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+N+".");var J=M({},N.props),fe=N.key,xe=N.ref,_e=N._owner;if(ie!=null){if(ie.ref!==void 0&&(xe=ie.ref,_e=F.current),ie.key!==void 0&&(fe=""+ie.key),N.type&&N.type.defaultProps)var we=N.type.defaultProps;for(Le in ie)O.call(ie,Le)&&!U.hasOwnProperty(Le)&&(J[Le]=ie[Le]===void 0&&we!==void 0?we[Le]:ie[Le])}var Le=arguments.length-2;if(Le===1)J.children=Ae;else if(1<Le){we=Array(Le);for(var Ke=0;Ke<Le;Ke++)we[Ke]=arguments[Ke+2];J.children=we}return{$$typeof:s,type:N.type,key:fe,ref:xe,props:J,_owner:_e}},xt.createContext=function(N){return N={$$typeof:h,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},N.Provider={$$typeof:l,_context:N},N.Consumer=N},xt.createElement=G,xt.createFactory=function(N){var ie=G.bind(null,N);return ie.type=N,ie},xt.createRef=function(){return{current:null}},xt.forwardRef=function(N){return{$$typeof:u,render:N}},xt.isValidElement=C,xt.lazy=function(N){return{$$typeof:m,_payload:{_status:-1,_result:N},_init:ee}},xt.memo=function(N,ie){return{$$typeof:f,type:N,compare:ie===void 0?null:ie}},xt.startTransition=function(N){var ie=H.transition;H.transition={};try{N()}finally{H.transition=ie}},xt.unstable_act=q,xt.useCallback=function(N,ie){return he.current.useCallback(N,ie)},xt.useContext=function(N){return he.current.useContext(N)},xt.useDebugValue=function(){},xt.useDeferredValue=function(N){return he.current.useDeferredValue(N)},xt.useEffect=function(N,ie){return he.current.useEffect(N,ie)},xt.useId=function(){return he.current.useId()},xt.useImperativeHandle=function(N,ie,Ae){return he.current.useImperativeHandle(N,ie,Ae)},xt.useInsertionEffect=function(N,ie){return he.current.useInsertionEffect(N,ie)},xt.useLayoutEffect=function(N,ie){return he.current.useLayoutEffect(N,ie)},xt.useMemo=function(N,ie){return he.current.useMemo(N,ie)},xt.useReducer=function(N,ie,Ae){return he.current.useReducer(N,ie,Ae)},xt.useRef=function(N){return he.current.useRef(N)},xt.useState=function(N){return he.current.useState(N)},xt.useSyncExternalStore=function(N,ie,Ae){return he.current.useSyncExternalStore(N,ie,Ae)},xt.useTransition=function(){return he.current.useTransition()},xt.version="18.3.1",xt}var qp;function id(){return qp||(qp=1,bu.exports=D_()),bu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $p;function N_(){if($p)return ja;$p=1;var s=id(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function h(u,p,f){var m,x={},v=null,y=null;f!==void 0&&(v=""+f),p.key!==void 0&&(v=""+p.key),p.ref!==void 0&&(y=p.ref);for(m in p)r.call(p,m)&&!l.hasOwnProperty(m)&&(x[m]=p[m]);if(u&&u.defaultProps)for(m in p=u.defaultProps,p)x[m]===void 0&&(x[m]=p[m]);return{$$typeof:e,type:u,key:v,ref:y,props:x,_owner:a.current}}return ja.Fragment=t,ja.jsx=h,ja.jsxs=h,ja}var Kp;function I_(){return Kp||(Kp=1,Au.exports=N_()),Au.exports}var Z=I_(),$e=id(),hl={},Ru={exports:{}},Hn={},Pu={exports:{}},Lu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zp;function U_(){return Zp||(Zp=1,(function(s){function e(H,oe){var q=H.length;H.push(oe);e:for(;0<q;){var N=q-1>>>1,ie=H[N];if(0<a(ie,oe))H[N]=oe,H[q]=ie,q=N;else break e}}function t(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var oe=H[0],q=H.pop();if(q!==oe){H[0]=q;e:for(var N=0,ie=H.length,Ae=ie>>>1;N<Ae;){var J=2*(N+1)-1,fe=H[J],xe=J+1,_e=H[xe];if(0>a(fe,q))xe<ie&&0>a(_e,fe)?(H[N]=_e,H[xe]=q,N=xe):(H[N]=fe,H[J]=q,N=J);else if(xe<ie&&0>a(_e,q))H[N]=_e,H[xe]=q,N=xe;else break e}}return oe}function a(H,oe){var q=H.sortIndex-oe.sortIndex;return q!==0?q:H.id-oe.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var h=Date,u=h.now();s.unstable_now=function(){return h.now()-u}}var p=[],f=[],m=1,x=null,v=3,y=!1,M=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(H){for(var oe=t(f);oe!==null;){if(oe.callback===null)r(f);else if(oe.startTime<=H)r(f),oe.sortIndex=oe.expirationTime,e(p,oe);else break;oe=t(f)}}function b(H){if(E=!1,L(H),!M)if(t(p)!==null)M=!0,ee(O);else{var oe=t(f);oe!==null&&he(b,oe.startTime-H)}}function O(H,oe){M=!1,E&&(E=!1,g(G),G=-1),y=!0;var q=v;try{for(L(oe),x=t(p);x!==null&&(!(x.expirationTime>oe)||H&&!z());){var N=x.callback;if(typeof N=="function"){x.callback=null,v=x.priorityLevel;var ie=N(x.expirationTime<=oe);oe=s.unstable_now(),typeof ie=="function"?x.callback=ie:x===t(p)&&r(p),L(oe)}else r(p);x=t(p)}if(x!==null)var Ae=!0;else{var J=t(f);J!==null&&he(b,J.startTime-oe),Ae=!1}return Ae}finally{x=null,v=q,y=!1}}var F=!1,U=null,G=-1,R=5,C=-1;function z(){return!(s.unstable_now()-C<R)}function Q(){if(U!==null){var H=s.unstable_now();C=H;var oe=!0;try{oe=U(!0,H)}finally{oe?$():(F=!1,U=null)}}else F=!1}var $;if(typeof P=="function")$=function(){P(Q)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,se=re.port2;re.port1.onmessage=Q,$=function(){se.postMessage(null)}}else $=function(){S(Q,0)};function ee(H){U=H,F||(F=!0,$())}function he(H,oe){G=S(function(){H(s.unstable_now())},oe)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(H){H.callback=null},s.unstable_continueExecution=function(){M||y||(M=!0,ee(O))},s.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<H?Math.floor(1e3/H):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return t(p)},s.unstable_next=function(H){switch(v){case 1:case 2:case 3:var oe=3;break;default:oe=v}var q=v;v=oe;try{return H()}finally{v=q}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(H,oe){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var q=v;v=H;try{return oe()}finally{v=q}},s.unstable_scheduleCallback=function(H,oe,q){var N=s.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?N+q:N):q=N,H){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=q+ie,H={id:m++,callback:oe,priorityLevel:H,startTime:q,expirationTime:ie,sortIndex:-1},q>N?(H.sortIndex=q,e(f,H),t(p)===null&&H===t(f)&&(E?(g(G),G=-1):E=!0,he(b,q-N))):(H.sortIndex=ie,e(p,H),M||y||(M=!0,ee(O))),H},s.unstable_shouldYield=z,s.unstable_wrapCallback=function(H){var oe=v;return function(){var q=v;v=oe;try{return H.apply(this,arguments)}finally{v=q}}}})(Lu)),Lu}var Qp;function k_(){return Qp||(Qp=1,Pu.exports=U_()),Pu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jp;function F_(){if(Jp)return Hn;Jp=1;var s=id(),e=k_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){h(n,i),h(n+"Capture",i)}function h(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},x={};function v(n){return p.call(x,n)?!0:p.call(m,n)?!1:f.test(n)?x[n]=!0:(m[n]=!0,!1)}function y(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,o,c){if(i===null||typeof i>"u"||y(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function E(n,i,o,c,d,_,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=_,this.removeEmptyString=T}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];S[i]=new E(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var g=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(g,P);S[i]=new E(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(g,P);S[i]=new E(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(g,P);S[i]=new E(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function L(n,i,o,c){var d=S.hasOwnProperty(i)?S[i]:null;(d!==null?d.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,o,d,c)&&(o=null),c||d===null?v(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):d.mustUseProperty?n[d.propertyName]=o===null?d.type===3?!1:"":o:(i=d.attributeName,c=d.attributeNamespace,o===null?n.removeAttribute(i):(d=d.type,o=d===3||d===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var b=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),F=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),z=Symbol.for("react.context"),Q=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),se=Symbol.for("react.memo"),ee=Symbol.for("react.lazy"),he=Symbol.for("react.offscreen"),H=Symbol.iterator;function oe(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var q=Object.assign,N;function ie(n){if(N===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);N=i&&i[1]||""}return`
`+N+n}var Ae=!1;function J(n,i){if(!n||Ae)return"";Ae=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ae){var c=ae}Reflect.construct(n,[],i)}else{try{i.call()}catch(ae){c=ae}n.call(i.prototype)}else{try{throw Error()}catch(ae){c=ae}n()}}catch(ae){if(ae&&c&&typeof ae.stack=="string"){for(var d=ae.stack.split(`
`),_=c.stack.split(`
`),T=d.length-1,I=_.length-1;1<=T&&0<=I&&d[T]!==_[I];)I--;for(;1<=T&&0<=I;T--,I--)if(d[T]!==_[I]){if(T!==1||I!==1)do if(T--,I--,0>I||d[T]!==_[I]){var B=`
`+d[T].replace(" at new "," at ");return n.displayName&&B.includes("<anonymous>")&&(B=B.replace("<anonymous>",n.displayName)),B}while(1<=T&&0<=I);break}}}finally{Ae=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?ie(n):""}function fe(n){switch(n.tag){case 5:return ie(n.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function xe(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case U:return"Fragment";case F:return"Portal";case R:return"Profiler";case G:return"StrictMode";case $:return"Suspense";case re:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case z:return(n.displayName||"Context")+".Consumer";case C:return(n._context.displayName||"Context")+".Provider";case Q:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case se:return i=n.displayName||null,i!==null?i:xe(n.type)||"Memo";case ee:i=n._payload,n=n._init;try{return xe(n(i))}catch{}}return null}function _e(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xe(i);case 8:return i===G?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function we(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Le(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ke(n){var i=Le(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var d=o.get,_=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(T){c=""+T,_.call(this,T)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function St(n){n._valueTracker||(n._valueTracker=Ke(n))}function ct(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=Le(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function Tt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function k(n,i){var o=i.checked;return q({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function it(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=we(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Qe(n,i){i=i.checked,i!=null&&L(n,"checked",i,!1)}function rt(n,i){Qe(n,i);var o=we(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?vt(n,i.type,o):i.hasOwnProperty("defaultValue")&&vt(n,i.type,we(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ge(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function vt(n,i,o){(i!=="number"||Tt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var je=Array.isArray;function D(n,i,o,c){if(n=n.options,i){i={};for(var d=0;d<o.length;d++)i["$"+o[d]]=!0;for(o=0;o<n.length;o++)d=i.hasOwnProperty("$"+n[o].value),n[o].selected!==d&&(n[o].selected=d),d&&c&&(n[o].defaultSelected=!0)}else{for(o=""+we(o),i=null,d=0;d<n.length;d++){if(n[d].value===o){n[d].selected=!0,c&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function w(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return q({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ne(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(je(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:we(o)}}function me(n,i){var o=we(i.value),c=we(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function ge(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function de(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ve(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?de(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ce,Fe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,d){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ce=Ce||document.createElement("div"),Ce.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ce.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function _t(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Be=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(n){Be.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Ee[i]=Ee[n]})});function et(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Ee.hasOwnProperty(n)&&Ee[n]?(""+i).trim():i+"px"}function st(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,d=et(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,d):n[o]=d}}var He=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yt(n,i){if(i){if(He[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ut(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Nt=null;function j(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var be=null,ue=null,pe=null;function Ne(n){if(n=Pa(n)){if(typeof be!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Co(i),be(n.stateNode,n.type,i))}}function De(n){ue?pe?pe.push(n):pe=[n]:ue=n}function ht(){if(ue){var n=ue,i=pe;if(pe=ue=null,Ne(n),i)for(n=0;n<i.length;n++)Ne(i[n])}}function Ot(n,i){return n(i)}function en(){}var At=!1;function Un(n,i,o){if(At)return n(i,o);At=!0;try{return Ot(n,i,o)}finally{At=!1,(ue!==null||pe!==null)&&(en(),ht())}}function An(n,i){var o=n.stateNode;if(o===null)return null;var c=Co(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var hs=!1;if(u)try{var er={};Object.defineProperty(er,"passive",{get:function(){hs=!0}}),window.addEventListener("test",er,er),window.removeEventListener("test",er,er)}catch{hs=!1}function Ni(n,i,o,c,d,_,T,I,B){var ae=Array.prototype.slice.call(arguments,3);try{i.apply(o,ae)}catch(ye){this.onError(ye)}}var Ii=!1,Nr=null,Ir=!1,tr=null,ro={onError:function(n){Ii=!0,Nr=n}};function ds(n,i,o,c,d,_,T,I,B){Ii=!1,Nr=null,Ni.apply(ro,arguments)}function so(n,i,o,c,d,_,T,I,B){if(ds.apply(this,arguments),Ii){if(Ii){var ae=Nr;Ii=!1,Nr=null}else throw Error(t(198));Ir||(Ir=!0,tr=ae)}}function Mi(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function ao(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function oo(n){if(Mi(n)!==n)throw Error(t(188))}function Kl(n){var i=n.alternate;if(!i){if(i=Mi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var d=o.return;if(d===null)break;var _=d.alternate;if(_===null){if(c=d.return,c!==null){o=c;continue}break}if(d.child===_.child){for(_=d.child;_;){if(_===o)return oo(d),n;if(_===c)return oo(d),i;_=_.sibling}throw Error(t(188))}if(o.return!==c.return)o=d,c=_;else{for(var T=!1,I=d.child;I;){if(I===o){T=!0,o=d,c=_;break}if(I===c){T=!0,c=d,o=_;break}I=I.sibling}if(!T){for(I=_.child;I;){if(I===o){T=!0,o=_,c=d;break}if(I===c){T=!0,c=_,o=d;break}I=I.sibling}if(!T)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function lo(n){return n=Kl(n),n!==null?co(n):null}function co(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=co(n);if(i!==null)return i;n=n.sibling}return null}var A=e.unstable_scheduleCallback,Y=e.unstable_cancelCallback,le=e.unstable_shouldYield,ce=e.unstable_requestPaint,V=e.unstable_now,Me=e.unstable_getCurrentPriorityLevel,Re=e.unstable_ImmediatePriority,ke=e.unstable_UserBlockingPriority,Oe=e.unstable_NormalPriority,at=e.unstable_LowPriority,ot=e.unstable_IdlePriority,Ze=null,dt=null;function Rt(n){if(dt&&typeof dt.onCommitFiberRoot=="function")try{dt.onCommitFiberRoot(Ze,n,void 0,(n.current.flags&128)===128)}catch{}}var Pt=Math.clz32?Math.clz32:Je,Ht=Math.log,wt=Math.LN2;function Je(n){return n>>>=0,n===0?32:31-(Ht(n)/wt|0)|0}var Yt=64,Et=4194304;function hn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function oi(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,d=n.suspendedLanes,_=n.pingedLanes,T=o&268435455;if(T!==0){var I=T&~d;I!==0?c=hn(I):(_&=T,_!==0&&(c=hn(_)))}else T=o&~d,T!==0?c=hn(T):_!==0&&(c=hn(_));if(c===0)return 0;if(i!==0&&i!==c&&(i&d)===0&&(d=c&-c,_=i&-i,d>=_||d===16&&(_&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-Pt(i),d=1<<o,c|=n[o],i&=~d;return c}function bn(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ur(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,d=n.expirationTimes,_=n.pendingLanes;0<_;){var T=31-Pt(_),I=1<<T,B=d[T];B===-1?((I&o)===0||(I&c)!==0)&&(d[T]=bn(I,i)):B<=i&&(n.expiredLanes|=I),_&=~I}}function It(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Rn(){var n=Yt;return Yt<<=1,(Yt&4194240)===0&&(Yt=64),n}function gn(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function Kt(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Pt(i),n[i]=o}function _n(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var d=31-Pt(o),_=1<<d;i[d]=0,c[d]=-1,n[d]=-1,o&=~_}}function kr(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-Pt(o),d=1<<c;d&i|n[c]&i&&(n[c]|=i),o&=~d}}var Mt=0;function Td(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var wd,Zl,Cd,Ad,bd,Ql=!1,uo=[],nr=null,ir=null,rr=null,pa=new Map,ma=new Map,sr=[],Qg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Rd(n,i){switch(n){case"focusin":case"focusout":nr=null;break;case"dragenter":case"dragleave":ir=null;break;case"mouseover":case"mouseout":rr=null;break;case"pointerover":case"pointerout":pa.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ma.delete(i.pointerId)}}function ga(n,i,o,c,d,_){return n===null||n.nativeEvent!==_?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:_,targetContainers:[d]},i!==null&&(i=Pa(i),i!==null&&Zl(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function Jg(n,i,o,c,d){switch(i){case"focusin":return nr=ga(nr,n,i,o,c,d),!0;case"dragenter":return ir=ga(ir,n,i,o,c,d),!0;case"mouseover":return rr=ga(rr,n,i,o,c,d),!0;case"pointerover":var _=d.pointerId;return pa.set(_,ga(pa.get(_)||null,n,i,o,c,d)),!0;case"gotpointercapture":return _=d.pointerId,ma.set(_,ga(ma.get(_)||null,n,i,o,c,d)),!0}return!1}function Pd(n){var i=Fr(n.target);if(i!==null){var o=Mi(i);if(o!==null){if(i=o.tag,i===13){if(i=ao(o),i!==null){n.blockedOn=i,bd(n.priority,function(){Cd(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ho(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=ec(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);Nt=c,o.target.dispatchEvent(c),Nt=null}else return i=Pa(o),i!==null&&Zl(i),n.blockedOn=o,!1;i.shift()}return!0}function Ld(n,i,o){ho(n)&&o.delete(i)}function e0(){Ql=!1,nr!==null&&ho(nr)&&(nr=null),ir!==null&&ho(ir)&&(ir=null),rr!==null&&ho(rr)&&(rr=null),pa.forEach(Ld),ma.forEach(Ld)}function _a(n,i){n.blockedOn===i&&(n.blockedOn=null,Ql||(Ql=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,e0)))}function va(n){function i(d){return _a(d,n)}if(0<uo.length){_a(uo[0],n);for(var o=1;o<uo.length;o++){var c=uo[o];c.blockedOn===n&&(c.blockedOn=null)}}for(nr!==null&&_a(nr,n),ir!==null&&_a(ir,n),rr!==null&&_a(rr,n),pa.forEach(i),ma.forEach(i),o=0;o<sr.length;o++)c=sr[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<sr.length&&(o=sr[0],o.blockedOn===null);)Pd(o),o.blockedOn===null&&sr.shift()}var fs=b.ReactCurrentBatchConfig,fo=!0;function t0(n,i,o,c){var d=Mt,_=fs.transition;fs.transition=null;try{Mt=1,Jl(n,i,o,c)}finally{Mt=d,fs.transition=_}}function n0(n,i,o,c){var d=Mt,_=fs.transition;fs.transition=null;try{Mt=4,Jl(n,i,o,c)}finally{Mt=d,fs.transition=_}}function Jl(n,i,o,c){if(fo){var d=ec(n,i,o,c);if(d===null)_c(n,i,c,po,o),Rd(n,c);else if(Jg(d,n,i,o,c))c.stopPropagation();else if(Rd(n,c),i&4&&-1<Qg.indexOf(n)){for(;d!==null;){var _=Pa(d);if(_!==null&&wd(_),_=ec(n,i,o,c),_===null&&_c(n,i,c,po,o),_===d)break;d=_}d!==null&&c.stopPropagation()}else _c(n,i,c,null,o)}}var po=null;function ec(n,i,o,c){if(po=null,n=j(c),n=Fr(n),n!==null)if(i=Mi(n),i===null)n=null;else if(o=i.tag,o===13){if(n=ao(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return po=n,null}function Dd(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Me()){case Re:return 1;case ke:return 4;case Oe:case at:return 16;case ot:return 536870912;default:return 16}default:return 16}}var ar=null,tc=null,mo=null;function Nd(){if(mo)return mo;var n,i=tc,o=i.length,c,d="value"in ar?ar.value:ar.textContent,_=d.length;for(n=0;n<o&&i[n]===d[n];n++);var T=o-n;for(c=1;c<=T&&i[o-c]===d[_-c];c++);return mo=d.slice(n,1<c?1-c:void 0)}function go(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function _o(){return!0}function Id(){return!1}function jn(n){function i(o,c,d,_,T){this._reactName=o,this._targetInst=d,this.type=c,this.nativeEvent=_,this.target=T,this.currentTarget=null;for(var I in n)n.hasOwnProperty(I)&&(o=n[I],this[I]=o?o(_):_[I]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?_o:Id,this.isPropagationStopped=Id,this}return q(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=_o)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=_o)},persist:function(){},isPersistent:_o}),i}var ps={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nc=jn(ps),ya=q({},ps,{view:0,detail:0}),i0=jn(ya),ic,rc,xa,vo=q({},ya,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ac,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==xa&&(xa&&n.type==="mousemove"?(ic=n.screenX-xa.screenX,rc=n.screenY-xa.screenY):rc=ic=0,xa=n),ic)},movementY:function(n){return"movementY"in n?n.movementY:rc}}),Ud=jn(vo),r0=q({},vo,{dataTransfer:0}),s0=jn(r0),a0=q({},ya,{relatedTarget:0}),sc=jn(a0),o0=q({},ps,{animationName:0,elapsedTime:0,pseudoElement:0}),l0=jn(o0),c0=q({},ps,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),u0=jn(c0),h0=q({},ps,{data:0}),kd=jn(h0),d0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},f0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},p0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function m0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=p0[n])?!!i[n]:!1}function ac(){return m0}var g0=q({},ya,{key:function(n){if(n.key){var i=d0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=go(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?f0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ac,charCode:function(n){return n.type==="keypress"?go(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?go(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),_0=jn(g0),v0=q({},vo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fd=jn(v0),y0=q({},ya,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ac}),x0=jn(y0),S0=q({},ps,{propertyName:0,elapsedTime:0,pseudoElement:0}),M0=jn(S0),E0=q({},vo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),T0=jn(E0),w0=[9,13,27,32],oc=u&&"CompositionEvent"in window,Sa=null;u&&"documentMode"in document&&(Sa=document.documentMode);var C0=u&&"TextEvent"in window&&!Sa,Od=u&&(!oc||Sa&&8<Sa&&11>=Sa),zd=" ",Bd=!1;function Hd(n,i){switch(n){case"keyup":return w0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gd(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ms=!1;function A0(n,i){switch(n){case"compositionend":return Gd(i);case"keypress":return i.which!==32?null:(Bd=!0,zd);case"textInput":return n=i.data,n===zd&&Bd?null:n;default:return null}}function b0(n,i){if(ms)return n==="compositionend"||!oc&&Hd(n,i)?(n=Nd(),mo=tc=ar=null,ms=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Od&&i.locale!=="ko"?null:i.data;default:return null}}var R0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vd(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!R0[n.type]:i==="textarea"}function Wd(n,i,o,c){De(c),i=Eo(i,"onChange"),0<i.length&&(o=new nc("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var Ma=null,Ea=null;function P0(n){cf(n,0)}function yo(n){var i=xs(n);if(ct(i))return n}function L0(n,i){if(n==="change")return i}var jd=!1;if(u){var lc;if(u){var cc="oninput"in document;if(!cc){var Xd=document.createElement("div");Xd.setAttribute("oninput","return;"),cc=typeof Xd.oninput=="function"}lc=cc}else lc=!1;jd=lc&&(!document.documentMode||9<document.documentMode)}function Yd(){Ma&&(Ma.detachEvent("onpropertychange",qd),Ea=Ma=null)}function qd(n){if(n.propertyName==="value"&&yo(Ea)){var i=[];Wd(i,Ea,n,j(n)),Un(P0,i)}}function D0(n,i,o){n==="focusin"?(Yd(),Ma=i,Ea=o,Ma.attachEvent("onpropertychange",qd)):n==="focusout"&&Yd()}function N0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return yo(Ea)}function I0(n,i){if(n==="click")return yo(i)}function U0(n,i){if(n==="input"||n==="change")return yo(i)}function k0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var li=typeof Object.is=="function"?Object.is:k0;function Ta(n,i){if(li(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var d=o[c];if(!p.call(i,d)||!li(n[d],i[d]))return!1}return!0}function $d(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Kd(n,i){var o=$d(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=$d(o)}}function Zd(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Zd(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Qd(){for(var n=window,i=Tt();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=Tt(n.document)}return i}function uc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function F0(n){var i=Qd(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&Zd(o.ownerDocument.documentElement,o)){if(c!==null&&uc(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=o.textContent.length,_=Math.min(c.start,d);c=c.end===void 0?_:Math.min(c.end,d),!n.extend&&_>c&&(d=c,c=_,_=d),d=Kd(o,_);var T=Kd(o,c);d&&T&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),_>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var O0=u&&"documentMode"in document&&11>=document.documentMode,gs=null,hc=null,wa=null,dc=!1;function Jd(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;dc||gs==null||gs!==Tt(c)||(c=gs,"selectionStart"in c&&uc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),wa&&Ta(wa,c)||(wa=c,c=Eo(hc,"onSelect"),0<c.length&&(i=new nc("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=gs)))}function xo(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var _s={animationend:xo("Animation","AnimationEnd"),animationiteration:xo("Animation","AnimationIteration"),animationstart:xo("Animation","AnimationStart"),transitionend:xo("Transition","TransitionEnd")},fc={},ef={};u&&(ef=document.createElement("div").style,"AnimationEvent"in window||(delete _s.animationend.animation,delete _s.animationiteration.animation,delete _s.animationstart.animation),"TransitionEvent"in window||delete _s.transitionend.transition);function So(n){if(fc[n])return fc[n];if(!_s[n])return n;var i=_s[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in ef)return fc[n]=i[o];return n}var tf=So("animationend"),nf=So("animationiteration"),rf=So("animationstart"),sf=So("transitionend"),af=new Map,of="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function or(n,i){af.set(n,i),l(i,[n])}for(var pc=0;pc<of.length;pc++){var mc=of[pc],z0=mc.toLowerCase(),B0=mc[0].toUpperCase()+mc.slice(1);or(z0,"on"+B0)}or(tf,"onAnimationEnd"),or(nf,"onAnimationIteration"),or(rf,"onAnimationStart"),or("dblclick","onDoubleClick"),or("focusin","onFocus"),or("focusout","onBlur"),or(sf,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ca="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),H0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ca));function lf(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,so(c,i,void 0,n),n.currentTarget=null}function cf(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],d=c.event;c=c.listeners;e:{var _=void 0;if(i)for(var T=c.length-1;0<=T;T--){var I=c[T],B=I.instance,ae=I.currentTarget;if(I=I.listener,B!==_&&d.isPropagationStopped())break e;lf(d,I,ae),_=B}else for(T=0;T<c.length;T++){if(I=c[T],B=I.instance,ae=I.currentTarget,I=I.listener,B!==_&&d.isPropagationStopped())break e;lf(d,I,ae),_=B}}}if(Ir)throw n=tr,Ir=!1,tr=null,n}function zt(n,i){var o=i[Ec];o===void 0&&(o=i[Ec]=new Set);var c=n+"__bubble";o.has(c)||(uf(i,n,2,!1),o.add(c))}function gc(n,i,o){var c=0;i&&(c|=4),uf(o,n,c,i)}var Mo="_reactListening"+Math.random().toString(36).slice(2);function Aa(n){if(!n[Mo]){n[Mo]=!0,r.forEach(function(o){o!=="selectionchange"&&(H0.has(o)||gc(o,!1,n),gc(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Mo]||(i[Mo]=!0,gc("selectionchange",!1,i))}}function uf(n,i,o,c){switch(Dd(i)){case 1:var d=t0;break;case 4:d=n0;break;default:d=Jl}o=d.bind(null,i,o,n),d=void 0,!hs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),c?d!==void 0?n.addEventListener(i,o,{capture:!0,passive:d}):n.addEventListener(i,o,!0):d!==void 0?n.addEventListener(i,o,{passive:d}):n.addEventListener(i,o,!1)}function _c(n,i,o,c,d){var _=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var I=c.stateNode.containerInfo;if(I===d||I.nodeType===8&&I.parentNode===d)break;if(T===4)for(T=c.return;T!==null;){var B=T.tag;if((B===3||B===4)&&(B=T.stateNode.containerInfo,B===d||B.nodeType===8&&B.parentNode===d))return;T=T.return}for(;I!==null;){if(T=Fr(I),T===null)return;if(B=T.tag,B===5||B===6){c=_=T;continue e}I=I.parentNode}}c=c.return}Un(function(){var ae=_,ye=j(o),Se=[];e:{var ve=af.get(n);if(ve!==void 0){var Ie=nc,We=n;switch(n){case"keypress":if(go(o)===0)break e;case"keydown":case"keyup":Ie=_0;break;case"focusin":We="focus",Ie=sc;break;case"focusout":We="blur",Ie=sc;break;case"beforeblur":case"afterblur":Ie=sc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ie=Ud;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ie=s0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ie=x0;break;case tf:case nf:case rf:Ie=l0;break;case sf:Ie=M0;break;case"scroll":Ie=i0;break;case"wheel":Ie=T0;break;case"copy":case"cut":case"paste":Ie=u0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ie=Fd}var Xe=(i&4)!==0,Zt=!Xe&&n==="scroll",K=Xe?ve!==null?ve+"Capture":null:ve;Xe=[];for(var W=ae,te;W!==null;){te=W;var Te=te.stateNode;if(te.tag===5&&Te!==null&&(te=Te,K!==null&&(Te=An(W,K),Te!=null&&Xe.push(ba(W,Te,te)))),Zt)break;W=W.return}0<Xe.length&&(ve=new Ie(ve,We,null,o,ye),Se.push({event:ve,listeners:Xe}))}}if((i&7)===0){e:{if(ve=n==="mouseover"||n==="pointerover",Ie=n==="mouseout"||n==="pointerout",ve&&o!==Nt&&(We=o.relatedTarget||o.fromElement)&&(Fr(We)||We[Ui]))break e;if((Ie||ve)&&(ve=ye.window===ye?ye:(ve=ye.ownerDocument)?ve.defaultView||ve.parentWindow:window,Ie?(We=o.relatedTarget||o.toElement,Ie=ae,We=We?Fr(We):null,We!==null&&(Zt=Mi(We),We!==Zt||We.tag!==5&&We.tag!==6)&&(We=null)):(Ie=null,We=ae),Ie!==We)){if(Xe=Ud,Te="onMouseLeave",K="onMouseEnter",W="mouse",(n==="pointerout"||n==="pointerover")&&(Xe=Fd,Te="onPointerLeave",K="onPointerEnter",W="pointer"),Zt=Ie==null?ve:xs(Ie),te=We==null?ve:xs(We),ve=new Xe(Te,W+"leave",Ie,o,ye),ve.target=Zt,ve.relatedTarget=te,Te=null,Fr(ye)===ae&&(Xe=new Xe(K,W+"enter",We,o,ye),Xe.target=te,Xe.relatedTarget=Zt,Te=Xe),Zt=Te,Ie&&We)t:{for(Xe=Ie,K=We,W=0,te=Xe;te;te=vs(te))W++;for(te=0,Te=K;Te;Te=vs(Te))te++;for(;0<W-te;)Xe=vs(Xe),W--;for(;0<te-W;)K=vs(K),te--;for(;W--;){if(Xe===K||K!==null&&Xe===K.alternate)break t;Xe=vs(Xe),K=vs(K)}Xe=null}else Xe=null;Ie!==null&&hf(Se,ve,Ie,Xe,!1),We!==null&&Zt!==null&&hf(Se,Zt,We,Xe,!0)}}e:{if(ve=ae?xs(ae):window,Ie=ve.nodeName&&ve.nodeName.toLowerCase(),Ie==="select"||Ie==="input"&&ve.type==="file")var Ye=L0;else if(Vd(ve))if(jd)Ye=U0;else{Ye=N0;var tt=D0}else(Ie=ve.nodeName)&&Ie.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&(Ye=I0);if(Ye&&(Ye=Ye(n,ae))){Wd(Se,Ye,o,ye);break e}tt&&tt(n,ve,ae),n==="focusout"&&(tt=ve._wrapperState)&&tt.controlled&&ve.type==="number"&&vt(ve,"number",ve.value)}switch(tt=ae?xs(ae):window,n){case"focusin":(Vd(tt)||tt.contentEditable==="true")&&(gs=tt,hc=ae,wa=null);break;case"focusout":wa=hc=gs=null;break;case"mousedown":dc=!0;break;case"contextmenu":case"mouseup":case"dragend":dc=!1,Jd(Se,o,ye);break;case"selectionchange":if(O0)break;case"keydown":case"keyup":Jd(Se,o,ye)}var nt;if(oc)e:{switch(n){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else ms?Hd(n,o)&&(lt="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(lt="onCompositionStart");lt&&(Od&&o.locale!=="ko"&&(ms||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&ms&&(nt=Nd()):(ar=ye,tc="value"in ar?ar.value:ar.textContent,ms=!0)),tt=Eo(ae,lt),0<tt.length&&(lt=new kd(lt,n,null,o,ye),Se.push({event:lt,listeners:tt}),nt?lt.data=nt:(nt=Gd(o),nt!==null&&(lt.data=nt)))),(nt=C0?A0(n,o):b0(n,o))&&(ae=Eo(ae,"onBeforeInput"),0<ae.length&&(ye=new kd("onBeforeInput","beforeinput",null,o,ye),Se.push({event:ye,listeners:ae}),ye.data=nt))}cf(Se,i)})}function ba(n,i,o){return{instance:n,listener:i,currentTarget:o}}function Eo(n,i){for(var o=i+"Capture",c=[];n!==null;){var d=n,_=d.stateNode;d.tag===5&&_!==null&&(d=_,_=An(n,o),_!=null&&c.unshift(ba(n,_,d)),_=An(n,i),_!=null&&c.push(ba(n,_,d))),n=n.return}return c}function vs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function hf(n,i,o,c,d){for(var _=i._reactName,T=[];o!==null&&o!==c;){var I=o,B=I.alternate,ae=I.stateNode;if(B!==null&&B===c)break;I.tag===5&&ae!==null&&(I=ae,d?(B=An(o,_),B!=null&&T.unshift(ba(o,B,I))):d||(B=An(o,_),B!=null&&T.push(ba(o,B,I)))),o=o.return}T.length!==0&&n.push({event:i,listeners:T})}var G0=/\r\n?/g,V0=/\u0000|\uFFFD/g;function df(n){return(typeof n=="string"?n:""+n).replace(G0,`
`).replace(V0,"")}function To(n,i,o){if(i=df(i),df(n)!==i&&o)throw Error(t(425))}function wo(){}var vc=null,yc=null;function xc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Sc=typeof setTimeout=="function"?setTimeout:void 0,W0=typeof clearTimeout=="function"?clearTimeout:void 0,ff=typeof Promise=="function"?Promise:void 0,j0=typeof queueMicrotask=="function"?queueMicrotask:typeof ff<"u"?function(n){return ff.resolve(null).then(n).catch(X0)}:Sc;function X0(n){setTimeout(function(){throw n})}function Mc(n,i){var o=i,c=0;do{var d=o.nextSibling;if(n.removeChild(o),d&&d.nodeType===8)if(o=d.data,o==="/$"){if(c===0){n.removeChild(d),va(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=d}while(o);va(i)}function lr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function pf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var ys=Math.random().toString(36).slice(2),Ei="__reactFiber$"+ys,Ra="__reactProps$"+ys,Ui="__reactContainer$"+ys,Ec="__reactEvents$"+ys,Y0="__reactListeners$"+ys,q0="__reactHandles$"+ys;function Fr(n){var i=n[Ei];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Ui]||o[Ei]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=pf(n);n!==null;){if(o=n[Ei])return o;n=pf(n)}return i}n=o,o=n.parentNode}return null}function Pa(n){return n=n[Ei]||n[Ui],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function xs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Co(n){return n[Ra]||null}var Tc=[],Ss=-1;function cr(n){return{current:n}}function Bt(n){0>Ss||(n.current=Tc[Ss],Tc[Ss]=null,Ss--)}function Ft(n,i){Ss++,Tc[Ss]=n.current,n.current=i}var ur={},vn=cr(ur),kn=cr(!1),Or=ur;function Ms(n,i){var o=n.type.contextTypes;if(!o)return ur;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var d={},_;for(_ in o)d[_]=i[_];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function Fn(n){return n=n.childContextTypes,n!=null}function Ao(){Bt(kn),Bt(vn)}function mf(n,i,o){if(vn.current!==ur)throw Error(t(168));Ft(vn,i),Ft(kn,o)}function gf(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var d in c)if(!(d in i))throw Error(t(108,_e(n)||"Unknown",d));return q({},o,c)}function bo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ur,Or=vn.current,Ft(vn,n),Ft(kn,kn.current),!0}function _f(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=gf(n,i,Or),c.__reactInternalMemoizedMergedChildContext=n,Bt(kn),Bt(vn),Ft(vn,n)):Bt(kn),Ft(kn,o)}var ki=null,Ro=!1,wc=!1;function vf(n){ki===null?ki=[n]:ki.push(n)}function $0(n){Ro=!0,vf(n)}function hr(){if(!wc&&ki!==null){wc=!0;var n=0,i=Mt;try{var o=ki;for(Mt=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}ki=null,Ro=!1}catch(d){throw ki!==null&&(ki=ki.slice(n+1)),A(Re,hr),d}finally{Mt=i,wc=!1}}return null}var Es=[],Ts=0,Po=null,Lo=0,Jn=[],ei=0,zr=null,Fi=1,Oi="";function Br(n,i){Es[Ts++]=Lo,Es[Ts++]=Po,Po=n,Lo=i}function yf(n,i,o){Jn[ei++]=Fi,Jn[ei++]=Oi,Jn[ei++]=zr,zr=n;var c=Fi;n=Oi;var d=32-Pt(c)-1;c&=~(1<<d),o+=1;var _=32-Pt(i)+d;if(30<_){var T=d-d%5;_=(c&(1<<T)-1).toString(32),c>>=T,d-=T,Fi=1<<32-Pt(i)+d|o<<d|c,Oi=_+n}else Fi=1<<_|o<<d|c,Oi=n}function Cc(n){n.return!==null&&(Br(n,1),yf(n,1,0))}function Ac(n){for(;n===Po;)Po=Es[--Ts],Es[Ts]=null,Lo=Es[--Ts],Es[Ts]=null;for(;n===zr;)zr=Jn[--ei],Jn[ei]=null,Oi=Jn[--ei],Jn[ei]=null,Fi=Jn[--ei],Jn[ei]=null}var Xn=null,Yn=null,Gt=!1,ci=null;function xf(n,i){var o=ri(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function Sf(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Xn=n,Yn=lr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Xn=n,Yn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=zr!==null?{id:Fi,overflow:Oi}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=ri(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,Xn=n,Yn=null,!0):!1;default:return!1}}function bc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Rc(n){if(Gt){var i=Yn;if(i){var o=i;if(!Sf(n,i)){if(bc(n))throw Error(t(418));i=lr(o.nextSibling);var c=Xn;i&&Sf(n,i)?xf(c,o):(n.flags=n.flags&-4097|2,Gt=!1,Xn=n)}}else{if(bc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Gt=!1,Xn=n}}}function Mf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Xn=n}function Do(n){if(n!==Xn)return!1;if(!Gt)return Mf(n),Gt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!xc(n.type,n.memoizedProps)),i&&(i=Yn)){if(bc(n))throw Ef(),Error(t(418));for(;i;)xf(n,i),i=lr(i.nextSibling)}if(Mf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){Yn=lr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}Yn=null}}else Yn=Xn?lr(n.stateNode.nextSibling):null;return!0}function Ef(){for(var n=Yn;n;)n=lr(n.nextSibling)}function ws(){Yn=Xn=null,Gt=!1}function Pc(n){ci===null?ci=[n]:ci.push(n)}var K0=b.ReactCurrentBatchConfig;function La(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var d=c,_=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===_?i.ref:(i=function(T){var I=d.refs;T===null?delete I[_]:I[_]=T},i._stringRef=_,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function No(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Tf(n){var i=n._init;return i(n._payload)}function wf(n){function i(K,W){if(n){var te=K.deletions;te===null?(K.deletions=[W],K.flags|=16):te.push(W)}}function o(K,W){if(!n)return null;for(;W!==null;)i(K,W),W=W.sibling;return null}function c(K,W){for(K=new Map;W!==null;)W.key!==null?K.set(W.key,W):K.set(W.index,W),W=W.sibling;return K}function d(K,W){return K=yr(K,W),K.index=0,K.sibling=null,K}function _(K,W,te){return K.index=te,n?(te=K.alternate,te!==null?(te=te.index,te<W?(K.flags|=2,W):te):(K.flags|=2,W)):(K.flags|=1048576,W)}function T(K){return n&&K.alternate===null&&(K.flags|=2),K}function I(K,W,te,Te){return W===null||W.tag!==6?(W=Su(te,K.mode,Te),W.return=K,W):(W=d(W,te),W.return=K,W)}function B(K,W,te,Te){var Ye=te.type;return Ye===U?ye(K,W,te.props.children,Te,te.key):W!==null&&(W.elementType===Ye||typeof Ye=="object"&&Ye!==null&&Ye.$$typeof===ee&&Tf(Ye)===W.type)?(Te=d(W,te.props),Te.ref=La(K,W,te),Te.return=K,Te):(Te=il(te.type,te.key,te.props,null,K.mode,Te),Te.ref=La(K,W,te),Te.return=K,Te)}function ae(K,W,te,Te){return W===null||W.tag!==4||W.stateNode.containerInfo!==te.containerInfo||W.stateNode.implementation!==te.implementation?(W=Mu(te,K.mode,Te),W.return=K,W):(W=d(W,te.children||[]),W.return=K,W)}function ye(K,W,te,Te,Ye){return W===null||W.tag!==7?(W=qr(te,K.mode,Te,Ye),W.return=K,W):(W=d(W,te),W.return=K,W)}function Se(K,W,te){if(typeof W=="string"&&W!==""||typeof W=="number")return W=Su(""+W,K.mode,te),W.return=K,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case O:return te=il(W.type,W.key,W.props,null,K.mode,te),te.ref=La(K,null,W),te.return=K,te;case F:return W=Mu(W,K.mode,te),W.return=K,W;case ee:var Te=W._init;return Se(K,Te(W._payload),te)}if(je(W)||oe(W))return W=qr(W,K.mode,te,null),W.return=K,W;No(K,W)}return null}function ve(K,W,te,Te){var Ye=W!==null?W.key:null;if(typeof te=="string"&&te!==""||typeof te=="number")return Ye!==null?null:I(K,W,""+te,Te);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case O:return te.key===Ye?B(K,W,te,Te):null;case F:return te.key===Ye?ae(K,W,te,Te):null;case ee:return Ye=te._init,ve(K,W,Ye(te._payload),Te)}if(je(te)||oe(te))return Ye!==null?null:ye(K,W,te,Te,null);No(K,te)}return null}function Ie(K,W,te,Te,Ye){if(typeof Te=="string"&&Te!==""||typeof Te=="number")return K=K.get(te)||null,I(W,K,""+Te,Ye);if(typeof Te=="object"&&Te!==null){switch(Te.$$typeof){case O:return K=K.get(Te.key===null?te:Te.key)||null,B(W,K,Te,Ye);case F:return K=K.get(Te.key===null?te:Te.key)||null,ae(W,K,Te,Ye);case ee:var tt=Te._init;return Ie(K,W,te,tt(Te._payload),Ye)}if(je(Te)||oe(Te))return K=K.get(te)||null,ye(W,K,Te,Ye,null);No(W,Te)}return null}function We(K,W,te,Te){for(var Ye=null,tt=null,nt=W,lt=W=0,cn=null;nt!==null&&lt<te.length;lt++){nt.index>lt?(cn=nt,nt=null):cn=nt.sibling;var Lt=ve(K,nt,te[lt],Te);if(Lt===null){nt===null&&(nt=cn);break}n&&nt&&Lt.alternate===null&&i(K,nt),W=_(Lt,W,lt),tt===null?Ye=Lt:tt.sibling=Lt,tt=Lt,nt=cn}if(lt===te.length)return o(K,nt),Gt&&Br(K,lt),Ye;if(nt===null){for(;lt<te.length;lt++)nt=Se(K,te[lt],Te),nt!==null&&(W=_(nt,W,lt),tt===null?Ye=nt:tt.sibling=nt,tt=nt);return Gt&&Br(K,lt),Ye}for(nt=c(K,nt);lt<te.length;lt++)cn=Ie(nt,K,lt,te[lt],Te),cn!==null&&(n&&cn.alternate!==null&&nt.delete(cn.key===null?lt:cn.key),W=_(cn,W,lt),tt===null?Ye=cn:tt.sibling=cn,tt=cn);return n&&nt.forEach(function(xr){return i(K,xr)}),Gt&&Br(K,lt),Ye}function Xe(K,W,te,Te){var Ye=oe(te);if(typeof Ye!="function")throw Error(t(150));if(te=Ye.call(te),te==null)throw Error(t(151));for(var tt=Ye=null,nt=W,lt=W=0,cn=null,Lt=te.next();nt!==null&&!Lt.done;lt++,Lt=te.next()){nt.index>lt?(cn=nt,nt=null):cn=nt.sibling;var xr=ve(K,nt,Lt.value,Te);if(xr===null){nt===null&&(nt=cn);break}n&&nt&&xr.alternate===null&&i(K,nt),W=_(xr,W,lt),tt===null?Ye=xr:tt.sibling=xr,tt=xr,nt=cn}if(Lt.done)return o(K,nt),Gt&&Br(K,lt),Ye;if(nt===null){for(;!Lt.done;lt++,Lt=te.next())Lt=Se(K,Lt.value,Te),Lt!==null&&(W=_(Lt,W,lt),tt===null?Ye=Lt:tt.sibling=Lt,tt=Lt);return Gt&&Br(K,lt),Ye}for(nt=c(K,nt);!Lt.done;lt++,Lt=te.next())Lt=Ie(nt,K,lt,Lt.value,Te),Lt!==null&&(n&&Lt.alternate!==null&&nt.delete(Lt.key===null?lt:Lt.key),W=_(Lt,W,lt),tt===null?Ye=Lt:tt.sibling=Lt,tt=Lt);return n&&nt.forEach(function(R_){return i(K,R_)}),Gt&&Br(K,lt),Ye}function Zt(K,W,te,Te){if(typeof te=="object"&&te!==null&&te.type===U&&te.key===null&&(te=te.props.children),typeof te=="object"&&te!==null){switch(te.$$typeof){case O:e:{for(var Ye=te.key,tt=W;tt!==null;){if(tt.key===Ye){if(Ye=te.type,Ye===U){if(tt.tag===7){o(K,tt.sibling),W=d(tt,te.props.children),W.return=K,K=W;break e}}else if(tt.elementType===Ye||typeof Ye=="object"&&Ye!==null&&Ye.$$typeof===ee&&Tf(Ye)===tt.type){o(K,tt.sibling),W=d(tt,te.props),W.ref=La(K,tt,te),W.return=K,K=W;break e}o(K,tt);break}else i(K,tt);tt=tt.sibling}te.type===U?(W=qr(te.props.children,K.mode,Te,te.key),W.return=K,K=W):(Te=il(te.type,te.key,te.props,null,K.mode,Te),Te.ref=La(K,W,te),Te.return=K,K=Te)}return T(K);case F:e:{for(tt=te.key;W!==null;){if(W.key===tt)if(W.tag===4&&W.stateNode.containerInfo===te.containerInfo&&W.stateNode.implementation===te.implementation){o(K,W.sibling),W=d(W,te.children||[]),W.return=K,K=W;break e}else{o(K,W);break}else i(K,W);W=W.sibling}W=Mu(te,K.mode,Te),W.return=K,K=W}return T(K);case ee:return tt=te._init,Zt(K,W,tt(te._payload),Te)}if(je(te))return We(K,W,te,Te);if(oe(te))return Xe(K,W,te,Te);No(K,te)}return typeof te=="string"&&te!==""||typeof te=="number"?(te=""+te,W!==null&&W.tag===6?(o(K,W.sibling),W=d(W,te),W.return=K,K=W):(o(K,W),W=Su(te,K.mode,Te),W.return=K,K=W),T(K)):o(K,W)}return Zt}var Cs=wf(!0),Cf=wf(!1),Io=cr(null),Uo=null,As=null,Lc=null;function Dc(){Lc=As=Uo=null}function Nc(n){var i=Io.current;Bt(Io),n._currentValue=i}function Ic(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function bs(n,i){Uo=n,Lc=As=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(On=!0),n.firstContext=null)}function ti(n){var i=n._currentValue;if(Lc!==n)if(n={context:n,memoizedValue:i,next:null},As===null){if(Uo===null)throw Error(t(308));As=n,Uo.dependencies={lanes:0,firstContext:n}}else As=As.next=n;return i}var Hr=null;function Uc(n){Hr===null?Hr=[n]:Hr.push(n)}function Af(n,i,o,c){var d=i.interleaved;return d===null?(o.next=o,Uc(i)):(o.next=d.next,d.next=o),i.interleaved=o,zi(n,c)}function zi(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var dr=!1;function kc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function bf(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Bi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function fr(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(bt&2)!==0){var d=c.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),c.pending=i,zi(n,o)}return d=c.interleaved,d===null?(i.next=i,Uc(c)):(i.next=d.next,d.next=i),c.interleaved=i,zi(n,o)}function ko(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,kr(n,o)}}function Rf(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var d=null,_=null;if(o=o.firstBaseUpdate,o!==null){do{var T={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};_===null?d=_=T:_=_.next=T,o=o.next}while(o!==null);_===null?d=_=i:_=_.next=i}else d=_=i;o={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:_,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function Fo(n,i,o,c){var d=n.updateQueue;dr=!1;var _=d.firstBaseUpdate,T=d.lastBaseUpdate,I=d.shared.pending;if(I!==null){d.shared.pending=null;var B=I,ae=B.next;B.next=null,T===null?_=ae:T.next=ae,T=B;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,I=ye.lastBaseUpdate,I!==T&&(I===null?ye.firstBaseUpdate=ae:I.next=ae,ye.lastBaseUpdate=B))}if(_!==null){var Se=d.baseState;T=0,ye=ae=B=null,I=_;do{var ve=I.lane,Ie=I.eventTime;if((c&ve)===ve){ye!==null&&(ye=ye.next={eventTime:Ie,lane:0,tag:I.tag,payload:I.payload,callback:I.callback,next:null});e:{var We=n,Xe=I;switch(ve=i,Ie=o,Xe.tag){case 1:if(We=Xe.payload,typeof We=="function"){Se=We.call(Ie,Se,ve);break e}Se=We;break e;case 3:We.flags=We.flags&-65537|128;case 0:if(We=Xe.payload,ve=typeof We=="function"?We.call(Ie,Se,ve):We,ve==null)break e;Se=q({},Se,ve);break e;case 2:dr=!0}}I.callback!==null&&I.lane!==0&&(n.flags|=64,ve=d.effects,ve===null?d.effects=[I]:ve.push(I))}else Ie={eventTime:Ie,lane:ve,tag:I.tag,payload:I.payload,callback:I.callback,next:null},ye===null?(ae=ye=Ie,B=Se):ye=ye.next=Ie,T|=ve;if(I=I.next,I===null){if(I=d.shared.pending,I===null)break;ve=I,I=ve.next,ve.next=null,d.lastBaseUpdate=ve,d.shared.pending=null}}while(!0);if(ye===null&&(B=Se),d.baseState=B,d.firstBaseUpdate=ae,d.lastBaseUpdate=ye,i=d.shared.interleaved,i!==null){d=i;do T|=d.lane,d=d.next;while(d!==i)}else _===null&&(d.shared.lanes=0);Wr|=T,n.lanes=T,n.memoizedState=Se}}function Pf(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],d=c.callback;if(d!==null){if(c.callback=null,c=o,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var Da={},Ti=cr(Da),Na=cr(Da),Ia=cr(Da);function Gr(n){if(n===Da)throw Error(t(174));return n}function Fc(n,i){switch(Ft(Ia,i),Ft(Na,n),Ft(Ti,Da),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ve(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ve(i,n)}Bt(Ti),Ft(Ti,i)}function Rs(){Bt(Ti),Bt(Na),Bt(Ia)}function Lf(n){Gr(Ia.current);var i=Gr(Ti.current),o=Ve(i,n.type);i!==o&&(Ft(Na,n),Ft(Ti,o))}function Oc(n){Na.current===n&&(Bt(Ti),Bt(Na))}var Wt=cr(0);function Oo(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var zc=[];function Bc(){for(var n=0;n<zc.length;n++)zc[n]._workInProgressVersionPrimary=null;zc.length=0}var zo=b.ReactCurrentDispatcher,Hc=b.ReactCurrentBatchConfig,Vr=0,jt=null,tn=null,on=null,Bo=!1,Ua=!1,ka=0,Z0=0;function yn(){throw Error(t(321))}function Gc(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!li(n[o],i[o]))return!1;return!0}function Vc(n,i,o,c,d,_){if(Vr=_,jt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,zo.current=n===null||n.memoizedState===null?t_:n_,n=o(c,d),Ua){_=0;do{if(Ua=!1,ka=0,25<=_)throw Error(t(301));_+=1,on=tn=null,i.updateQueue=null,zo.current=i_,n=o(c,d)}while(Ua)}if(zo.current=Vo,i=tn!==null&&tn.next!==null,Vr=0,on=tn=jt=null,Bo=!1,i)throw Error(t(300));return n}function Wc(){var n=ka!==0;return ka=0,n}function wi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?jt.memoizedState=on=n:on=on.next=n,on}function ni(){if(tn===null){var n=jt.alternate;n=n!==null?n.memoizedState:null}else n=tn.next;var i=on===null?jt.memoizedState:on.next;if(i!==null)on=i,tn=n;else{if(n===null)throw Error(t(310));tn=n,n={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},on===null?jt.memoizedState=on=n:on=on.next=n}return on}function Fa(n,i){return typeof i=="function"?i(n):i}function jc(n){var i=ni(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=tn,d=c.baseQueue,_=o.pending;if(_!==null){if(d!==null){var T=d.next;d.next=_.next,_.next=T}c.baseQueue=d=_,o.pending=null}if(d!==null){_=d.next,c=c.baseState;var I=T=null,B=null,ae=_;do{var ye=ae.lane;if((Vr&ye)===ye)B!==null&&(B=B.next={lane:0,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null}),c=ae.hasEagerState?ae.eagerState:n(c,ae.action);else{var Se={lane:ye,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null};B===null?(I=B=Se,T=c):B=B.next=Se,jt.lanes|=ye,Wr|=ye}ae=ae.next}while(ae!==null&&ae!==_);B===null?T=c:B.next=I,li(c,i.memoizedState)||(On=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=B,o.lastRenderedState=c}if(n=o.interleaved,n!==null){d=n;do _=d.lane,jt.lanes|=_,Wr|=_,d=d.next;while(d!==n)}else d===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function Xc(n){var i=ni(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,d=o.pending,_=i.memoizedState;if(d!==null){o.pending=null;var T=d=d.next;do _=n(_,T.action),T=T.next;while(T!==d);li(_,i.memoizedState)||(On=!0),i.memoizedState=_,i.baseQueue===null&&(i.baseState=_),o.lastRenderedState=_}return[_,c]}function Df(){}function Nf(n,i){var o=jt,c=ni(),d=i(),_=!li(c.memoizedState,d);if(_&&(c.memoizedState=d,On=!0),c=c.queue,Yc(kf.bind(null,o,c,n),[n]),c.getSnapshot!==i||_||on!==null&&on.memoizedState.tag&1){if(o.flags|=2048,Oa(9,Uf.bind(null,o,c,d,i),void 0,null),ln===null)throw Error(t(349));(Vr&30)!==0||If(o,i,d)}return d}function If(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=jt.updateQueue,i===null?(i={lastEffect:null,stores:null},jt.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function Uf(n,i,o,c){i.value=o,i.getSnapshot=c,Ff(i)&&Of(n)}function kf(n,i,o){return o(function(){Ff(i)&&Of(n)})}function Ff(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!li(n,o)}catch{return!0}}function Of(n){var i=zi(n,1);i!==null&&fi(i,n,1,-1)}function zf(n){var i=wi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Fa,lastRenderedState:n},i.queue=n,n=n.dispatch=e_.bind(null,jt,n),[i.memoizedState,n]}function Oa(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=jt.updateQueue,i===null?(i={lastEffect:null,stores:null},jt.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function Bf(){return ni().memoizedState}function Ho(n,i,o,c){var d=wi();jt.flags|=n,d.memoizedState=Oa(1|i,o,void 0,c===void 0?null:c)}function Go(n,i,o,c){var d=ni();c=c===void 0?null:c;var _=void 0;if(tn!==null){var T=tn.memoizedState;if(_=T.destroy,c!==null&&Gc(c,T.deps)){d.memoizedState=Oa(i,o,_,c);return}}jt.flags|=n,d.memoizedState=Oa(1|i,o,_,c)}function Hf(n,i){return Ho(8390656,8,n,i)}function Yc(n,i){return Go(2048,8,n,i)}function Gf(n,i){return Go(4,2,n,i)}function Vf(n,i){return Go(4,4,n,i)}function Wf(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function jf(n,i,o){return o=o!=null?o.concat([n]):null,Go(4,4,Wf.bind(null,i,n),o)}function qc(){}function Xf(n,i){var o=ni();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Gc(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function Yf(n,i){var o=ni();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Gc(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function qf(n,i,o){return(Vr&21)===0?(n.baseState&&(n.baseState=!1,On=!0),n.memoizedState=o):(li(o,i)||(o=Rn(),jt.lanes|=o,Wr|=o,n.baseState=!0),i)}function Q0(n,i){var o=Mt;Mt=o!==0&&4>o?o:4,n(!0);var c=Hc.transition;Hc.transition={};try{n(!1),i()}finally{Mt=o,Hc.transition=c}}function $f(){return ni().memoizedState}function J0(n,i,o){var c=_r(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},Kf(n))Zf(i,o);else if(o=Af(n,i,o,c),o!==null){var d=Ln();fi(o,n,c,d),Qf(o,i,c)}}function e_(n,i,o){var c=_r(n),d={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(Kf(n))Zf(i,d);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=i.lastRenderedReducer,_!==null))try{var T=i.lastRenderedState,I=_(T,o);if(d.hasEagerState=!0,d.eagerState=I,li(I,T)){var B=i.interleaved;B===null?(d.next=d,Uc(i)):(d.next=B.next,B.next=d),i.interleaved=d;return}}catch{}finally{}o=Af(n,i,d,c),o!==null&&(d=Ln(),fi(o,n,c,d),Qf(o,i,c))}}function Kf(n){var i=n.alternate;return n===jt||i!==null&&i===jt}function Zf(n,i){Ua=Bo=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function Qf(n,i,o){if((o&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,kr(n,o)}}var Vo={readContext:ti,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useInsertionEffect:yn,useLayoutEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useMutableSource:yn,useSyncExternalStore:yn,useId:yn,unstable_isNewReconciler:!1},t_={readContext:ti,useCallback:function(n,i){return wi().memoizedState=[n,i===void 0?null:i],n},useContext:ti,useEffect:Hf,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,Ho(4194308,4,Wf.bind(null,i,n),o)},useLayoutEffect:function(n,i){return Ho(4194308,4,n,i)},useInsertionEffect:function(n,i){return Ho(4,2,n,i)},useMemo:function(n,i){var o=wi();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=wi();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=J0.bind(null,jt,n),[c.memoizedState,n]},useRef:function(n){var i=wi();return n={current:n},i.memoizedState=n},useState:zf,useDebugValue:qc,useDeferredValue:function(n){return wi().memoizedState=n},useTransition:function(){var n=zf(!1),i=n[0];return n=Q0.bind(null,n[1]),wi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=jt,d=wi();if(Gt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),ln===null)throw Error(t(349));(Vr&30)!==0||If(c,i,o)}d.memoizedState=o;var _={value:o,getSnapshot:i};return d.queue=_,Hf(kf.bind(null,c,_,n),[n]),c.flags|=2048,Oa(9,Uf.bind(null,c,_,o,i),void 0,null),o},useId:function(){var n=wi(),i=ln.identifierPrefix;if(Gt){var o=Oi,c=Fi;o=(c&~(1<<32-Pt(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=ka++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=Z0++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},n_={readContext:ti,useCallback:Xf,useContext:ti,useEffect:Yc,useImperativeHandle:jf,useInsertionEffect:Gf,useLayoutEffect:Vf,useMemo:Yf,useReducer:jc,useRef:Bf,useState:function(){return jc(Fa)},useDebugValue:qc,useDeferredValue:function(n){var i=ni();return qf(i,tn.memoizedState,n)},useTransition:function(){var n=jc(Fa)[0],i=ni().memoizedState;return[n,i]},useMutableSource:Df,useSyncExternalStore:Nf,useId:$f,unstable_isNewReconciler:!1},i_={readContext:ti,useCallback:Xf,useContext:ti,useEffect:Yc,useImperativeHandle:jf,useInsertionEffect:Gf,useLayoutEffect:Vf,useMemo:Yf,useReducer:Xc,useRef:Bf,useState:function(){return Xc(Fa)},useDebugValue:qc,useDeferredValue:function(n){var i=ni();return tn===null?i.memoizedState=n:qf(i,tn.memoizedState,n)},useTransition:function(){var n=Xc(Fa)[0],i=ni().memoizedState;return[n,i]},useMutableSource:Df,useSyncExternalStore:Nf,useId:$f,unstable_isNewReconciler:!1};function ui(n,i){if(n&&n.defaultProps){i=q({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function $c(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:q({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var Wo={isMounted:function(n){return(n=n._reactInternals)?Mi(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=Ln(),d=_r(n),_=Bi(c,d);_.payload=i,o!=null&&(_.callback=o),i=fr(n,_,d),i!==null&&(fi(i,n,d,c),ko(i,n,d))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=Ln(),d=_r(n),_=Bi(c,d);_.tag=1,_.payload=i,o!=null&&(_.callback=o),i=fr(n,_,d),i!==null&&(fi(i,n,d,c),ko(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=Ln(),c=_r(n),d=Bi(o,c);d.tag=2,i!=null&&(d.callback=i),i=fr(n,d,c),i!==null&&(fi(i,n,c,o),ko(i,n,c))}};function Jf(n,i,o,c,d,_,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,_,T):i.prototype&&i.prototype.isPureReactComponent?!Ta(o,c)||!Ta(d,_):!0}function ep(n,i,o){var c=!1,d=ur,_=i.contextType;return typeof _=="object"&&_!==null?_=ti(_):(d=Fn(i)?Or:vn.current,c=i.contextTypes,_=(c=c!=null)?Ms(n,d):ur),i=new i(o,_),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Wo,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=_),i}function tp(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&Wo.enqueueReplaceState(i,i.state,null)}function Kc(n,i,o,c){var d=n.stateNode;d.props=o,d.state=n.memoizedState,d.refs={},kc(n);var _=i.contextType;typeof _=="object"&&_!==null?d.context=ti(_):(_=Fn(i)?Or:vn.current,d.context=Ms(n,_)),d.state=n.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&($c(n,i,_,o),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&Wo.enqueueReplaceState(d,d.state,null),Fo(n,o,d,c),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function Ps(n,i){try{var o="",c=i;do o+=fe(c),c=c.return;while(c);var d=o}catch(_){d=`
Error generating stack: `+_.message+`
`+_.stack}return{value:n,source:i,stack:d,digest:null}}function Zc(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function Qc(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var r_=typeof WeakMap=="function"?WeakMap:Map;function np(n,i,o){o=Bi(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){Zo||(Zo=!0,fu=c),Qc(n,i)},o}function ip(n,i,o){o=Bi(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var d=i.value;o.payload=function(){return c(d)},o.callback=function(){Qc(n,i)}}var _=n.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(o.callback=function(){Qc(n,i),typeof c!="function"&&(mr===null?mr=new Set([this]):mr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),o}function rp(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new r_;var d=new Set;c.set(i,d)}else d=c.get(i),d===void 0&&(d=new Set,c.set(i,d));d.has(o)||(d.add(o),n=v_.bind(null,n,i,o),i.then(n,n))}function sp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function ap(n,i,o,c,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Bi(-1,1),i.tag=2,fr(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var s_=b.ReactCurrentOwner,On=!1;function Pn(n,i,o,c){i.child=n===null?Cf(i,null,o,c):Cs(i,n.child,o,c)}function op(n,i,o,c,d){o=o.render;var _=i.ref;return bs(i,d),c=Vc(n,i,o,c,_,d),o=Wc(),n!==null&&!On?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Hi(n,i,d)):(Gt&&o&&Cc(i),i.flags|=1,Pn(n,i,c,d),i.child)}function lp(n,i,o,c,d){if(n===null){var _=o.type;return typeof _=="function"&&!xu(_)&&_.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=_,cp(n,i,_,c,d)):(n=il(o.type,null,c,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(_=n.child,(n.lanes&d)===0){var T=_.memoizedProps;if(o=o.compare,o=o!==null?o:Ta,o(T,c)&&n.ref===i.ref)return Hi(n,i,d)}return i.flags|=1,n=yr(_,c),n.ref=i.ref,n.return=i,i.child=n}function cp(n,i,o,c,d){if(n!==null){var _=n.memoizedProps;if(Ta(_,c)&&n.ref===i.ref)if(On=!1,i.pendingProps=c=_,(n.lanes&d)!==0)(n.flags&131072)!==0&&(On=!0);else return i.lanes=n.lanes,Hi(n,i,d)}return Jc(n,i,o,c,d)}function up(n,i,o){var c=i.pendingProps,d=c.children,_=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(Ds,qn),qn|=o;else{if((o&1073741824)===0)return n=_!==null?_.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ft(Ds,qn),qn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=_!==null?_.baseLanes:o,Ft(Ds,qn),qn|=c}else _!==null?(c=_.baseLanes|o,i.memoizedState=null):c=o,Ft(Ds,qn),qn|=c;return Pn(n,i,d,o),i.child}function hp(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function Jc(n,i,o,c,d){var _=Fn(o)?Or:vn.current;return _=Ms(i,_),bs(i,d),o=Vc(n,i,o,c,_,d),c=Wc(),n!==null&&!On?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Hi(n,i,d)):(Gt&&c&&Cc(i),i.flags|=1,Pn(n,i,o,d),i.child)}function dp(n,i,o,c,d){if(Fn(o)){var _=!0;bo(i)}else _=!1;if(bs(i,d),i.stateNode===null)Xo(n,i),ep(i,o,c),Kc(i,o,c,d),c=!0;else if(n===null){var T=i.stateNode,I=i.memoizedProps;T.props=I;var B=T.context,ae=o.contextType;typeof ae=="object"&&ae!==null?ae=ti(ae):(ae=Fn(o)?Or:vn.current,ae=Ms(i,ae));var ye=o.getDerivedStateFromProps,Se=typeof ye=="function"||typeof T.getSnapshotBeforeUpdate=="function";Se||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(I!==c||B!==ae)&&tp(i,T,c,ae),dr=!1;var ve=i.memoizedState;T.state=ve,Fo(i,c,T,d),B=i.memoizedState,I!==c||ve!==B||kn.current||dr?(typeof ye=="function"&&($c(i,o,ye,c),B=i.memoizedState),(I=dr||Jf(i,o,I,c,ve,B,ae))?(Se||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=B),T.props=c,T.state=B,T.context=ae,c=I):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,bf(n,i),I=i.memoizedProps,ae=i.type===i.elementType?I:ui(i.type,I),T.props=ae,Se=i.pendingProps,ve=T.context,B=o.contextType,typeof B=="object"&&B!==null?B=ti(B):(B=Fn(o)?Or:vn.current,B=Ms(i,B));var Ie=o.getDerivedStateFromProps;(ye=typeof Ie=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(I!==Se||ve!==B)&&tp(i,T,c,B),dr=!1,ve=i.memoizedState,T.state=ve,Fo(i,c,T,d);var We=i.memoizedState;I!==Se||ve!==We||kn.current||dr?(typeof Ie=="function"&&($c(i,o,Ie,c),We=i.memoizedState),(ae=dr||Jf(i,o,ae,c,ve,We,B)||!1)?(ye||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,We,B),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,We,B)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||I===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||I===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=We),T.props=c,T.state=We,T.context=B,c=ae):(typeof T.componentDidUpdate!="function"||I===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||I===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),c=!1)}return eu(n,i,o,c,_,d)}function eu(n,i,o,c,d,_){hp(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return d&&_f(i,o,!1),Hi(n,i,_);c=i.stateNode,s_.current=i;var I=T&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=Cs(i,n.child,null,_),i.child=Cs(i,null,I,_)):Pn(n,i,I,_),i.memoizedState=c.state,d&&_f(i,o,!0),i.child}function fp(n){var i=n.stateNode;i.pendingContext?mf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&mf(n,i.context,!1),Fc(n,i.containerInfo)}function pp(n,i,o,c,d){return ws(),Pc(d),i.flags|=256,Pn(n,i,o,c),i.child}var tu={dehydrated:null,treeContext:null,retryLane:0};function nu(n){return{baseLanes:n,cachePool:null,transitions:null}}function mp(n,i,o){var c=i.pendingProps,d=Wt.current,_=!1,T=(i.flags&128)!==0,I;if((I=T)||(I=n!==null&&n.memoizedState===null?!1:(d&2)!==0),I?(_=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Ft(Wt,d&1),n===null)return Rc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,_?(c=i.mode,_=i.child,T={mode:"hidden",children:T},(c&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=T):_=rl(T,c,0,null),n=qr(n,c,o,null),_.return=i,n.return=i,_.sibling=n,i.child=_,i.child.memoizedState=nu(o),i.memoizedState=tu,n):iu(i,T));if(d=n.memoizedState,d!==null&&(I=d.dehydrated,I!==null))return a_(n,i,T,c,I,d,o);if(_){_=c.fallback,T=i.mode,d=n.child,I=d.sibling;var B={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==d?(c=i.child,c.childLanes=0,c.pendingProps=B,i.deletions=null):(c=yr(d,B),c.subtreeFlags=d.subtreeFlags&14680064),I!==null?_=yr(I,_):(_=qr(_,T,o,null),_.flags|=2),_.return=i,c.return=i,c.sibling=_,i.child=c,c=_,_=i.child,T=n.child.memoizedState,T=T===null?nu(o):{baseLanes:T.baseLanes|o,cachePool:null,transitions:T.transitions},_.memoizedState=T,_.childLanes=n.childLanes&~o,i.memoizedState=tu,c}return _=n.child,n=_.sibling,c=yr(_,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function iu(n,i){return i=rl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function jo(n,i,o,c){return c!==null&&Pc(c),Cs(i,n.child,null,o),n=iu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function a_(n,i,o,c,d,_,T){if(o)return i.flags&256?(i.flags&=-257,c=Zc(Error(t(422))),jo(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(_=c.fallback,d=i.mode,c=rl({mode:"visible",children:c.children},d,0,null),_=qr(_,d,T,null),_.flags|=2,c.return=i,_.return=i,c.sibling=_,i.child=c,(i.mode&1)!==0&&Cs(i,n.child,null,T),i.child.memoizedState=nu(T),i.memoizedState=tu,_);if((i.mode&1)===0)return jo(n,i,T,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var I=c.dgst;return c=I,_=Error(t(419)),c=Zc(_,c,void 0),jo(n,i,T,c)}if(I=(T&n.childLanes)!==0,On||I){if(c=ln,c!==null){switch(T&-T){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|T))!==0?0:d,d!==0&&d!==_.retryLane&&(_.retryLane=d,zi(n,d),fi(c,n,d,-1))}return yu(),c=Zc(Error(t(421))),jo(n,i,T,c)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=y_.bind(null,n),d._reactRetry=i,null):(n=_.treeContext,Yn=lr(d.nextSibling),Xn=i,Gt=!0,ci=null,n!==null&&(Jn[ei++]=Fi,Jn[ei++]=Oi,Jn[ei++]=zr,Fi=n.id,Oi=n.overflow,zr=i),i=iu(i,c.children),i.flags|=4096,i)}function gp(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Ic(n.return,i,o)}function ru(n,i,o,c,d){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:d}:(_.isBackwards=i,_.rendering=null,_.renderingStartTime=0,_.last=c,_.tail=o,_.tailMode=d)}function _p(n,i,o){var c=i.pendingProps,d=c.revealOrder,_=c.tail;if(Pn(n,i,c.children,o),c=Wt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&gp(n,o,i);else if(n.tag===19)gp(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Ft(Wt,c),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(o=i.child,d=null;o!==null;)n=o.alternate,n!==null&&Oo(n)===null&&(d=o),o=o.sibling;o=d,o===null?(d=i.child,i.child=null):(d=o.sibling,o.sibling=null),ru(i,!1,d,o,_);break;case"backwards":for(o=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&Oo(n)===null){i.child=d;break}n=d.sibling,d.sibling=o,o=d,d=n}ru(i,!0,o,null,_);break;case"together":ru(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Xo(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Hi(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),Wr|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=yr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=yr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function o_(n,i,o){switch(i.tag){case 3:fp(i),ws();break;case 5:Lf(i);break;case 1:Fn(i.type)&&bo(i);break;case 4:Fc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,d=i.memoizedProps.value;Ft(Io,c._currentValue),c._currentValue=d;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ft(Wt,Wt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?mp(n,i,o):(Ft(Wt,Wt.current&1),n=Hi(n,i,o),n!==null?n.sibling:null);Ft(Wt,Wt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(n.flags&128)!==0){if(c)return _p(n,i,o);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Ft(Wt,Wt.current),c)break;return null;case 22:case 23:return i.lanes=0,up(n,i,o)}return Hi(n,i,o)}var vp,su,yp,xp;vp=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},su=function(){},yp=function(n,i,o,c){var d=n.memoizedProps;if(d!==c){n=i.stateNode,Gr(Ti.current);var _=null;switch(o){case"input":d=k(n,d),c=k(n,c),_=[];break;case"select":d=q({},d,{value:void 0}),c=q({},c,{value:void 0}),_=[];break;case"textarea":d=w(n,d),c=w(n,c),_=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=wo)}yt(o,c);var T;o=null;for(ae in d)if(!c.hasOwnProperty(ae)&&d.hasOwnProperty(ae)&&d[ae]!=null)if(ae==="style"){var I=d[ae];for(T in I)I.hasOwnProperty(T)&&(o||(o={}),o[T]="")}else ae!=="dangerouslySetInnerHTML"&&ae!=="children"&&ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&ae!=="autoFocus"&&(a.hasOwnProperty(ae)?_||(_=[]):(_=_||[]).push(ae,null));for(ae in c){var B=c[ae];if(I=d!=null?d[ae]:void 0,c.hasOwnProperty(ae)&&B!==I&&(B!=null||I!=null))if(ae==="style")if(I){for(T in I)!I.hasOwnProperty(T)||B&&B.hasOwnProperty(T)||(o||(o={}),o[T]="");for(T in B)B.hasOwnProperty(T)&&I[T]!==B[T]&&(o||(o={}),o[T]=B[T])}else o||(_||(_=[]),_.push(ae,o)),o=B;else ae==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,I=I?I.__html:void 0,B!=null&&I!==B&&(_=_||[]).push(ae,B)):ae==="children"?typeof B!="string"&&typeof B!="number"||(_=_||[]).push(ae,""+B):ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&(a.hasOwnProperty(ae)?(B!=null&&ae==="onScroll"&&zt("scroll",n),_||I===B||(_=[])):(_=_||[]).push(ae,B))}o&&(_=_||[]).push("style",o);var ae=_;(i.updateQueue=ae)&&(i.flags|=4)}},xp=function(n,i,o,c){o!==c&&(i.flags|=4)};function za(n,i){if(!Gt)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function xn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var d=n.child;d!==null;)o|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)o|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function l_(n,i,o){var c=i.pendingProps;switch(Ac(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xn(i),null;case 1:return Fn(i.type)&&Ao(),xn(i),null;case 3:return c=i.stateNode,Rs(),Bt(kn),Bt(vn),Bc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Do(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ci!==null&&(gu(ci),ci=null))),su(n,i),xn(i),null;case 5:Oc(i);var d=Gr(Ia.current);if(o=i.type,n!==null&&i.stateNode!=null)yp(n,i,o,c,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return xn(i),null}if(n=Gr(Ti.current),Do(i)){c=i.stateNode,o=i.type;var _=i.memoizedProps;switch(c[Ei]=i,c[Ra]=_,n=(i.mode&1)!==0,o){case"dialog":zt("cancel",c),zt("close",c);break;case"iframe":case"object":case"embed":zt("load",c);break;case"video":case"audio":for(d=0;d<Ca.length;d++)zt(Ca[d],c);break;case"source":zt("error",c);break;case"img":case"image":case"link":zt("error",c),zt("load",c);break;case"details":zt("toggle",c);break;case"input":it(c,_),zt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!_.multiple},zt("invalid",c);break;case"textarea":ne(c,_),zt("invalid",c)}yt(o,_),d=null;for(var T in _)if(_.hasOwnProperty(T)){var I=_[T];T==="children"?typeof I=="string"?c.textContent!==I&&(_.suppressHydrationWarning!==!0&&To(c.textContent,I,n),d=["children",I]):typeof I=="number"&&c.textContent!==""+I&&(_.suppressHydrationWarning!==!0&&To(c.textContent,I,n),d=["children",""+I]):a.hasOwnProperty(T)&&I!=null&&T==="onScroll"&&zt("scroll",c)}switch(o){case"input":St(c),Ge(c,_,!0);break;case"textarea":St(c),ge(c);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(c.onclick=wo)}c=d,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=de(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(o,{is:c.is}):(n=T.createElement(o),o==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,o),n[Ei]=i,n[Ra]=c,vp(n,i,!1,!1),i.stateNode=n;e:{switch(T=ut(o,c),o){case"dialog":zt("cancel",n),zt("close",n),d=c;break;case"iframe":case"object":case"embed":zt("load",n),d=c;break;case"video":case"audio":for(d=0;d<Ca.length;d++)zt(Ca[d],n);d=c;break;case"source":zt("error",n),d=c;break;case"img":case"image":case"link":zt("error",n),zt("load",n),d=c;break;case"details":zt("toggle",n),d=c;break;case"input":it(n,c),d=k(n,c),zt("invalid",n);break;case"option":d=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},d=q({},c,{value:void 0}),zt("invalid",n);break;case"textarea":ne(n,c),d=w(n,c),zt("invalid",n);break;default:d=c}yt(o,d),I=d;for(_ in I)if(I.hasOwnProperty(_)){var B=I[_];_==="style"?st(n,B):_==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,B!=null&&Fe(n,B)):_==="children"?typeof B=="string"?(o!=="textarea"||B!=="")&&_t(n,B):typeof B=="number"&&_t(n,""+B):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(a.hasOwnProperty(_)?B!=null&&_==="onScroll"&&zt("scroll",n):B!=null&&L(n,_,B,T))}switch(o){case"input":St(n),Ge(n,c,!1);break;case"textarea":St(n),ge(n);break;case"option":c.value!=null&&n.setAttribute("value",""+we(c.value));break;case"select":n.multiple=!!c.multiple,_=c.value,_!=null?D(n,!!c.multiple,_,!1):c.defaultValue!=null&&D(n,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=wo)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return xn(i),null;case 6:if(n&&i.stateNode!=null)xp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=Gr(Ia.current),Gr(Ti.current),Do(i)){if(c=i.stateNode,o=i.memoizedProps,c[Ei]=i,(_=c.nodeValue!==o)&&(n=Xn,n!==null))switch(n.tag){case 3:To(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&To(c.nodeValue,o,(n.mode&1)!==0)}_&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[Ei]=i,i.stateNode=c}return xn(i),null;case 13:if(Bt(Wt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Gt&&Yn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Ef(),ws(),i.flags|=98560,_=!1;else if(_=Do(i),c!==null&&c.dehydrated!==null){if(n===null){if(!_)throw Error(t(318));if(_=i.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Ei]=i}else ws(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;xn(i),_=!1}else ci!==null&&(gu(ci),ci=null),_=!0;if(!_)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Wt.current&1)!==0?nn===0&&(nn=3):yu())),i.updateQueue!==null&&(i.flags|=4),xn(i),null);case 4:return Rs(),su(n,i),n===null&&Aa(i.stateNode.containerInfo),xn(i),null;case 10:return Nc(i.type._context),xn(i),null;case 17:return Fn(i.type)&&Ao(),xn(i),null;case 19:if(Bt(Wt),_=i.memoizedState,_===null)return xn(i),null;if(c=(i.flags&128)!==0,T=_.rendering,T===null)if(c)za(_,!1);else{if(nn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Oo(n),T!==null){for(i.flags|=128,za(_,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)_=o,n=c,_.flags&=14680066,T=_.alternate,T===null?(_.childLanes=0,_.lanes=n,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=T.childLanes,_.lanes=T.lanes,_.child=T.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=T.memoizedProps,_.memoizedState=T.memoizedState,_.updateQueue=T.updateQueue,_.type=T.type,n=T.dependencies,_.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return Ft(Wt,Wt.current&1|2),i.child}n=n.sibling}_.tail!==null&&V()>Ns&&(i.flags|=128,c=!0,za(_,!1),i.lanes=4194304)}else{if(!c)if(n=Oo(T),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),za(_,!0),_.tail===null&&_.tailMode==="hidden"&&!T.alternate&&!Gt)return xn(i),null}else 2*V()-_.renderingStartTime>Ns&&o!==1073741824&&(i.flags|=128,c=!0,za(_,!1),i.lanes=4194304);_.isBackwards?(T.sibling=i.child,i.child=T):(o=_.last,o!==null?o.sibling=T:i.child=T,_.last=T)}return _.tail!==null?(i=_.tail,_.rendering=i,_.tail=i.sibling,_.renderingStartTime=V(),i.sibling=null,o=Wt.current,Ft(Wt,c?o&1|2:o&1),i):(xn(i),null);case 22:case 23:return vu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(qn&1073741824)!==0&&(xn(i),i.subtreeFlags&6&&(i.flags|=8192)):xn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function c_(n,i){switch(Ac(i),i.tag){case 1:return Fn(i.type)&&Ao(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Rs(),Bt(kn),Bt(vn),Bc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Oc(i),null;case 13:if(Bt(Wt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ws()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Bt(Wt),null;case 4:return Rs(),null;case 10:return Nc(i.type._context),null;case 22:case 23:return vu(),null;case 24:return null;default:return null}}var Yo=!1,Sn=!1,u_=typeof WeakSet=="function"?WeakSet:Set,ze=null;function Ls(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){qt(n,i,c)}else o.current=null}function au(n,i,o){try{o()}catch(c){qt(n,i,c)}}var Sp=!1;function h_(n,i){if(vc=fo,n=Qd(),uc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var d=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{o.nodeType,_.nodeType}catch{o=null;break e}var T=0,I=-1,B=-1,ae=0,ye=0,Se=n,ve=null;t:for(;;){for(var Ie;Se!==o||d!==0&&Se.nodeType!==3||(I=T+d),Se!==_||c!==0&&Se.nodeType!==3||(B=T+c),Se.nodeType===3&&(T+=Se.nodeValue.length),(Ie=Se.firstChild)!==null;)ve=Se,Se=Ie;for(;;){if(Se===n)break t;if(ve===o&&++ae===d&&(I=T),ve===_&&++ye===c&&(B=T),(Ie=Se.nextSibling)!==null)break;Se=ve,ve=Se.parentNode}Se=Ie}o=I===-1||B===-1?null:{start:I,end:B}}else o=null}o=o||{start:0,end:0}}else o=null;for(yc={focusedElem:n,selectionRange:o},fo=!1,ze=i;ze!==null;)if(i=ze,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,ze=n;else for(;ze!==null;){i=ze;try{var We=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(We!==null){var Xe=We.memoizedProps,Zt=We.memoizedState,K=i.stateNode,W=K.getSnapshotBeforeUpdate(i.elementType===i.type?Xe:ui(i.type,Xe),Zt);K.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var te=i.stateNode.containerInfo;te.nodeType===1?te.textContent="":te.nodeType===9&&te.documentElement&&te.removeChild(te.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Te){qt(i,i.return,Te)}if(n=i.sibling,n!==null){n.return=i.return,ze=n;break}ze=i.return}return We=Sp,Sp=!1,We}function Ba(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&n)===n){var _=d.destroy;d.destroy=void 0,_!==void 0&&au(i,o,_)}d=d.next}while(d!==c)}}function qo(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function ou(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function Mp(n){var i=n.alternate;i!==null&&(n.alternate=null,Mp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ei],delete i[Ra],delete i[Ec],delete i[Y0],delete i[q0])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Ep(n){return n.tag===5||n.tag===3||n.tag===4}function Tp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Ep(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function lu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=wo));else if(c!==4&&(n=n.child,n!==null))for(lu(n,i,o),n=n.sibling;n!==null;)lu(n,i,o),n=n.sibling}function cu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(cu(n,i,o),n=n.sibling;n!==null;)cu(n,i,o),n=n.sibling}var dn=null,hi=!1;function pr(n,i,o){for(o=o.child;o!==null;)wp(n,i,o),o=o.sibling}function wp(n,i,o){if(dt&&typeof dt.onCommitFiberUnmount=="function")try{dt.onCommitFiberUnmount(Ze,o)}catch{}switch(o.tag){case 5:Sn||Ls(o,i);case 6:var c=dn,d=hi;dn=null,pr(n,i,o),dn=c,hi=d,dn!==null&&(hi?(n=dn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):dn.removeChild(o.stateNode));break;case 18:dn!==null&&(hi?(n=dn,o=o.stateNode,n.nodeType===8?Mc(n.parentNode,o):n.nodeType===1&&Mc(n,o),va(n)):Mc(dn,o.stateNode));break;case 4:c=dn,d=hi,dn=o.stateNode.containerInfo,hi=!0,pr(n,i,o),dn=c,hi=d;break;case 0:case 11:case 14:case 15:if(!Sn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var _=d,T=_.destroy;_=_.tag,T!==void 0&&((_&2)!==0||(_&4)!==0)&&au(o,i,T),d=d.next}while(d!==c)}pr(n,i,o);break;case 1:if(!Sn&&(Ls(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(I){qt(o,i,I)}pr(n,i,o);break;case 21:pr(n,i,o);break;case 22:o.mode&1?(Sn=(c=Sn)||o.memoizedState!==null,pr(n,i,o),Sn=c):pr(n,i,o);break;default:pr(n,i,o)}}function Cp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new u_),i.forEach(function(c){var d=x_.bind(null,n,c);o.has(c)||(o.add(c),c.then(d,d))})}}function di(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var d=o[c];try{var _=n,T=i,I=T;e:for(;I!==null;){switch(I.tag){case 5:dn=I.stateNode,hi=!1;break e;case 3:dn=I.stateNode.containerInfo,hi=!0;break e;case 4:dn=I.stateNode.containerInfo,hi=!0;break e}I=I.return}if(dn===null)throw Error(t(160));wp(_,T,d),dn=null,hi=!1;var B=d.alternate;B!==null&&(B.return=null),d.return=null}catch(ae){qt(d,i,ae)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Ap(i,n),i=i.sibling}function Ap(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(di(i,n),Ci(n),c&4){try{Ba(3,n,n.return),qo(3,n)}catch(Xe){qt(n,n.return,Xe)}try{Ba(5,n,n.return)}catch(Xe){qt(n,n.return,Xe)}}break;case 1:di(i,n),Ci(n),c&512&&o!==null&&Ls(o,o.return);break;case 5:if(di(i,n),Ci(n),c&512&&o!==null&&Ls(o,o.return),n.flags&32){var d=n.stateNode;try{_t(d,"")}catch(Xe){qt(n,n.return,Xe)}}if(c&4&&(d=n.stateNode,d!=null)){var _=n.memoizedProps,T=o!==null?o.memoizedProps:_,I=n.type,B=n.updateQueue;if(n.updateQueue=null,B!==null)try{I==="input"&&_.type==="radio"&&_.name!=null&&Qe(d,_),ut(I,T);var ae=ut(I,_);for(T=0;T<B.length;T+=2){var ye=B[T],Se=B[T+1];ye==="style"?st(d,Se):ye==="dangerouslySetInnerHTML"?Fe(d,Se):ye==="children"?_t(d,Se):L(d,ye,Se,ae)}switch(I){case"input":rt(d,_);break;case"textarea":me(d,_);break;case"select":var ve=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!_.multiple;var Ie=_.value;Ie!=null?D(d,!!_.multiple,Ie,!1):ve!==!!_.multiple&&(_.defaultValue!=null?D(d,!!_.multiple,_.defaultValue,!0):D(d,!!_.multiple,_.multiple?[]:"",!1))}d[Ra]=_}catch(Xe){qt(n,n.return,Xe)}}break;case 6:if(di(i,n),Ci(n),c&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,_=n.memoizedProps;try{d.nodeValue=_}catch(Xe){qt(n,n.return,Xe)}}break;case 3:if(di(i,n),Ci(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{va(i.containerInfo)}catch(Xe){qt(n,n.return,Xe)}break;case 4:di(i,n),Ci(n);break;case 13:di(i,n),Ci(n),d=n.child,d.flags&8192&&(_=d.memoizedState!==null,d.stateNode.isHidden=_,!_||d.alternate!==null&&d.alternate.memoizedState!==null||(du=V())),c&4&&Cp(n);break;case 22:if(ye=o!==null&&o.memoizedState!==null,n.mode&1?(Sn=(ae=Sn)||ye,di(i,n),Sn=ae):di(i,n),Ci(n),c&8192){if(ae=n.memoizedState!==null,(n.stateNode.isHidden=ae)&&!ye&&(n.mode&1)!==0)for(ze=n,ye=n.child;ye!==null;){for(Se=ze=ye;ze!==null;){switch(ve=ze,Ie=ve.child,ve.tag){case 0:case 11:case 14:case 15:Ba(4,ve,ve.return);break;case 1:Ls(ve,ve.return);var We=ve.stateNode;if(typeof We.componentWillUnmount=="function"){c=ve,o=ve.return;try{i=c,We.props=i.memoizedProps,We.state=i.memoizedState,We.componentWillUnmount()}catch(Xe){qt(c,o,Xe)}}break;case 5:Ls(ve,ve.return);break;case 22:if(ve.memoizedState!==null){Pp(Se);continue}}Ie!==null?(Ie.return=ve,ze=Ie):Pp(Se)}ye=ye.sibling}e:for(ye=null,Se=n;;){if(Se.tag===5){if(ye===null){ye=Se;try{d=Se.stateNode,ae?(_=d.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(I=Se.stateNode,B=Se.memoizedProps.style,T=B!=null&&B.hasOwnProperty("display")?B.display:null,I.style.display=et("display",T))}catch(Xe){qt(n,n.return,Xe)}}}else if(Se.tag===6){if(ye===null)try{Se.stateNode.nodeValue=ae?"":Se.memoizedProps}catch(Xe){qt(n,n.return,Xe)}}else if((Se.tag!==22&&Se.tag!==23||Se.memoizedState===null||Se===n)&&Se.child!==null){Se.child.return=Se,Se=Se.child;continue}if(Se===n)break e;for(;Se.sibling===null;){if(Se.return===null||Se.return===n)break e;ye===Se&&(ye=null),Se=Se.return}ye===Se&&(ye=null),Se.sibling.return=Se.return,Se=Se.sibling}}break;case 19:di(i,n),Ci(n),c&4&&Cp(n);break;case 21:break;default:di(i,n),Ci(n)}}function Ci(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(Ep(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(_t(d,""),c.flags&=-33);var _=Tp(n);cu(n,_,d);break;case 3:case 4:var T=c.stateNode.containerInfo,I=Tp(n);lu(n,I,T);break;default:throw Error(t(161))}}catch(B){qt(n,n.return,B)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function d_(n,i,o){ze=n,bp(n)}function bp(n,i,o){for(var c=(n.mode&1)!==0;ze!==null;){var d=ze,_=d.child;if(d.tag===22&&c){var T=d.memoizedState!==null||Yo;if(!T){var I=d.alternate,B=I!==null&&I.memoizedState!==null||Sn;I=Yo;var ae=Sn;if(Yo=T,(Sn=B)&&!ae)for(ze=d;ze!==null;)T=ze,B=T.child,T.tag===22&&T.memoizedState!==null?Lp(d):B!==null?(B.return=T,ze=B):Lp(d);for(;_!==null;)ze=_,bp(_),_=_.sibling;ze=d,Yo=I,Sn=ae}Rp(n)}else(d.subtreeFlags&8772)!==0&&_!==null?(_.return=d,ze=_):Rp(n)}}function Rp(n){for(;ze!==null;){var i=ze;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Sn||qo(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Sn)if(o===null)c.componentDidMount();else{var d=i.elementType===i.type?o.memoizedProps:ui(i.type,o.memoizedProps);c.componentDidUpdate(d,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var _=i.updateQueue;_!==null&&Pf(i,_,c);break;case 3:var T=i.updateQueue;if(T!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}Pf(i,T,o)}break;case 5:var I=i.stateNode;if(o===null&&i.flags&4){o=I;var B=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":B.autoFocus&&o.focus();break;case"img":B.src&&(o.src=B.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ae=i.alternate;if(ae!==null){var ye=ae.memoizedState;if(ye!==null){var Se=ye.dehydrated;Se!==null&&va(Se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Sn||i.flags&512&&ou(i)}catch(ve){qt(i,i.return,ve)}}if(i===n){ze=null;break}if(o=i.sibling,o!==null){o.return=i.return,ze=o;break}ze=i.return}}function Pp(n){for(;ze!==null;){var i=ze;if(i===n){ze=null;break}var o=i.sibling;if(o!==null){o.return=i.return,ze=o;break}ze=i.return}}function Lp(n){for(;ze!==null;){var i=ze;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{qo(4,i)}catch(B){qt(i,o,B)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var d=i.return;try{c.componentDidMount()}catch(B){qt(i,d,B)}}var _=i.return;try{ou(i)}catch(B){qt(i,_,B)}break;case 5:var T=i.return;try{ou(i)}catch(B){qt(i,T,B)}}}catch(B){qt(i,i.return,B)}if(i===n){ze=null;break}var I=i.sibling;if(I!==null){I.return=i.return,ze=I;break}ze=i.return}}var f_=Math.ceil,$o=b.ReactCurrentDispatcher,uu=b.ReactCurrentOwner,ii=b.ReactCurrentBatchConfig,bt=0,ln=null,Qt=null,fn=0,qn=0,Ds=cr(0),nn=0,Ha=null,Wr=0,Ko=0,hu=0,Ga=null,zn=null,du=0,Ns=1/0,Gi=null,Zo=!1,fu=null,mr=null,Qo=!1,gr=null,Jo=0,Va=0,pu=null,el=-1,tl=0;function Ln(){return(bt&6)!==0?V():el!==-1?el:el=V()}function _r(n){return(n.mode&1)===0?1:(bt&2)!==0&&fn!==0?fn&-fn:K0.transition!==null?(tl===0&&(tl=Rn()),tl):(n=Mt,n!==0||(n=window.event,n=n===void 0?16:Dd(n.type)),n)}function fi(n,i,o,c){if(50<Va)throw Va=0,pu=null,Error(t(185));Kt(n,o,c),((bt&2)===0||n!==ln)&&(n===ln&&((bt&2)===0&&(Ko|=o),nn===4&&vr(n,fn)),Bn(n,c),o===1&&bt===0&&(i.mode&1)===0&&(Ns=V()+500,Ro&&hr()))}function Bn(n,i){var o=n.callbackNode;Ur(n,i);var c=oi(n,n===ln?fn:0);if(c===0)o!==null&&Y(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&Y(o),i===1)n.tag===0?$0(Np.bind(null,n)):vf(Np.bind(null,n)),j0(function(){(bt&6)===0&&hr()}),o=null;else{switch(Td(c)){case 1:o=Re;break;case 4:o=ke;break;case 16:o=Oe;break;case 536870912:o=ot;break;default:o=Oe}o=Hp(o,Dp.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function Dp(n,i){if(el=-1,tl=0,(bt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(Is()&&n.callbackNode!==o)return null;var c=oi(n,n===ln?fn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=nl(n,c);else{i=c;var d=bt;bt|=2;var _=Up();(ln!==n||fn!==i)&&(Gi=null,Ns=V()+500,Xr(n,i));do try{g_();break}catch(I){Ip(n,I)}while(!0);Dc(),$o.current=_,bt=d,Qt!==null?i=0:(ln=null,fn=0,i=nn)}if(i!==0){if(i===2&&(d=It(n),d!==0&&(c=d,i=mu(n,d))),i===1)throw o=Ha,Xr(n,0),vr(n,c),Bn(n,V()),o;if(i===6)vr(n,c);else{if(d=n.current.alternate,(c&30)===0&&!p_(d)&&(i=nl(n,c),i===2&&(_=It(n),_!==0&&(c=_,i=mu(n,_))),i===1))throw o=Ha,Xr(n,0),vr(n,c),Bn(n,V()),o;switch(n.finishedWork=d,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Yr(n,zn,Gi);break;case 3:if(vr(n,c),(c&130023424)===c&&(i=du+500-V(),10<i)){if(oi(n,0)!==0)break;if(d=n.suspendedLanes,(d&c)!==c){Ln(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=Sc(Yr.bind(null,n,zn,Gi),i);break}Yr(n,zn,Gi);break;case 4:if(vr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,d=-1;0<c;){var T=31-Pt(c);_=1<<T,T=i[T],T>d&&(d=T),c&=~_}if(c=d,c=V()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*f_(c/1960))-c,10<c){n.timeoutHandle=Sc(Yr.bind(null,n,zn,Gi),c);break}Yr(n,zn,Gi);break;case 5:Yr(n,zn,Gi);break;default:throw Error(t(329))}}}return Bn(n,V()),n.callbackNode===o?Dp.bind(null,n):null}function mu(n,i){var o=Ga;return n.current.memoizedState.isDehydrated&&(Xr(n,i).flags|=256),n=nl(n,i),n!==2&&(i=zn,zn=o,i!==null&&gu(i)),n}function gu(n){zn===null?zn=n:zn.push.apply(zn,n)}function p_(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var d=o[c],_=d.getSnapshot;d=d.value;try{if(!li(_(),d))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function vr(n,i){for(i&=~hu,i&=~Ko,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-Pt(i),c=1<<o;n[o]=-1,i&=~c}}function Np(n){if((bt&6)!==0)throw Error(t(327));Is();var i=oi(n,0);if((i&1)===0)return Bn(n,V()),null;var o=nl(n,i);if(n.tag!==0&&o===2){var c=It(n);c!==0&&(i=c,o=mu(n,c))}if(o===1)throw o=Ha,Xr(n,0),vr(n,i),Bn(n,V()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Yr(n,zn,Gi),Bn(n,V()),null}function _u(n,i){var o=bt;bt|=1;try{return n(i)}finally{bt=o,bt===0&&(Ns=V()+500,Ro&&hr())}}function jr(n){gr!==null&&gr.tag===0&&(bt&6)===0&&Is();var i=bt;bt|=1;var o=ii.transition,c=Mt;try{if(ii.transition=null,Mt=1,n)return n()}finally{Mt=c,ii.transition=o,bt=i,(bt&6)===0&&hr()}}function vu(){qn=Ds.current,Bt(Ds)}function Xr(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,W0(o)),Qt!==null)for(o=Qt.return;o!==null;){var c=o;switch(Ac(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Ao();break;case 3:Rs(),Bt(kn),Bt(vn),Bc();break;case 5:Oc(c);break;case 4:Rs();break;case 13:Bt(Wt);break;case 19:Bt(Wt);break;case 10:Nc(c.type._context);break;case 22:case 23:vu()}o=o.return}if(ln=n,Qt=n=yr(n.current,null),fn=qn=i,nn=0,Ha=null,hu=Ko=Wr=0,zn=Ga=null,Hr!==null){for(i=0;i<Hr.length;i++)if(o=Hr[i],c=o.interleaved,c!==null){o.interleaved=null;var d=c.next,_=o.pending;if(_!==null){var T=_.next;_.next=d,c.next=T}o.pending=c}Hr=null}return n}function Ip(n,i){do{var o=Qt;try{if(Dc(),zo.current=Vo,Bo){for(var c=jt.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}Bo=!1}if(Vr=0,on=tn=jt=null,Ua=!1,ka=0,uu.current=null,o===null||o.return===null){nn=1,Ha=i,Qt=null;break}e:{var _=n,T=o.return,I=o,B=i;if(i=fn,I.flags|=32768,B!==null&&typeof B=="object"&&typeof B.then=="function"){var ae=B,ye=I,Se=ye.tag;if((ye.mode&1)===0&&(Se===0||Se===11||Se===15)){var ve=ye.alternate;ve?(ye.updateQueue=ve.updateQueue,ye.memoizedState=ve.memoizedState,ye.lanes=ve.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var Ie=sp(T);if(Ie!==null){Ie.flags&=-257,ap(Ie,T,I,_,i),Ie.mode&1&&rp(_,ae,i),i=Ie,B=ae;var We=i.updateQueue;if(We===null){var Xe=new Set;Xe.add(B),i.updateQueue=Xe}else We.add(B);break e}else{if((i&1)===0){rp(_,ae,i),yu();break e}B=Error(t(426))}}else if(Gt&&I.mode&1){var Zt=sp(T);if(Zt!==null){(Zt.flags&65536)===0&&(Zt.flags|=256),ap(Zt,T,I,_,i),Pc(Ps(B,I));break e}}_=B=Ps(B,I),nn!==4&&(nn=2),Ga===null?Ga=[_]:Ga.push(_),_=T;do{switch(_.tag){case 3:_.flags|=65536,i&=-i,_.lanes|=i;var K=np(_,B,i);Rf(_,K);break e;case 1:I=B;var W=_.type,te=_.stateNode;if((_.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||te!==null&&typeof te.componentDidCatch=="function"&&(mr===null||!mr.has(te)))){_.flags|=65536,i&=-i,_.lanes|=i;var Te=ip(_,I,i);Rf(_,Te);break e}}_=_.return}while(_!==null)}Fp(o)}catch(Ye){i=Ye,Qt===o&&o!==null&&(Qt=o=o.return);continue}break}while(!0)}function Up(){var n=$o.current;return $o.current=Vo,n===null?Vo:n}function yu(){(nn===0||nn===3||nn===2)&&(nn=4),ln===null||(Wr&268435455)===0&&(Ko&268435455)===0||vr(ln,fn)}function nl(n,i){var o=bt;bt|=2;var c=Up();(ln!==n||fn!==i)&&(Gi=null,Xr(n,i));do try{m_();break}catch(d){Ip(n,d)}while(!0);if(Dc(),bt=o,$o.current=c,Qt!==null)throw Error(t(261));return ln=null,fn=0,nn}function m_(){for(;Qt!==null;)kp(Qt)}function g_(){for(;Qt!==null&&!le();)kp(Qt)}function kp(n){var i=Bp(n.alternate,n,qn);n.memoizedProps=n.pendingProps,i===null?Fp(n):Qt=i,uu.current=null}function Fp(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=l_(o,i,qn),o!==null){Qt=o;return}}else{if(o=c_(o,i),o!==null){o.flags&=32767,Qt=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{nn=6,Qt=null;return}}if(i=i.sibling,i!==null){Qt=i;return}Qt=i=n}while(i!==null);nn===0&&(nn=5)}function Yr(n,i,o){var c=Mt,d=ii.transition;try{ii.transition=null,Mt=1,__(n,i,o,c)}finally{ii.transition=d,Mt=c}return null}function __(n,i,o,c){do Is();while(gr!==null);if((bt&6)!==0)throw Error(t(327));o=n.finishedWork;var d=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var _=o.lanes|o.childLanes;if(_n(n,_),n===ln&&(Qt=ln=null,fn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Qo||(Qo=!0,Hp(Oe,function(){return Is(),null})),_=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||_){_=ii.transition,ii.transition=null;var T=Mt;Mt=1;var I=bt;bt|=4,uu.current=null,h_(n,o),Ap(o,n),F0(yc),fo=!!vc,yc=vc=null,n.current=o,d_(o),ce(),bt=I,Mt=T,ii.transition=_}else n.current=o;if(Qo&&(Qo=!1,gr=n,Jo=d),_=n.pendingLanes,_===0&&(mr=null),Rt(o.stateNode),Bn(n,V()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)d=i[o],c(d.value,{componentStack:d.stack,digest:d.digest});if(Zo)throw Zo=!1,n=fu,fu=null,n;return(Jo&1)!==0&&n.tag!==0&&Is(),_=n.pendingLanes,(_&1)!==0?n===pu?Va++:(Va=0,pu=n):Va=0,hr(),null}function Is(){if(gr!==null){var n=Td(Jo),i=ii.transition,o=Mt;try{if(ii.transition=null,Mt=16>n?16:n,gr===null)var c=!1;else{if(n=gr,gr=null,Jo=0,(bt&6)!==0)throw Error(t(331));var d=bt;for(bt|=4,ze=n.current;ze!==null;){var _=ze,T=_.child;if((ze.flags&16)!==0){var I=_.deletions;if(I!==null){for(var B=0;B<I.length;B++){var ae=I[B];for(ze=ae;ze!==null;){var ye=ze;switch(ye.tag){case 0:case 11:case 15:Ba(8,ye,_)}var Se=ye.child;if(Se!==null)Se.return=ye,ze=Se;else for(;ze!==null;){ye=ze;var ve=ye.sibling,Ie=ye.return;if(Mp(ye),ye===ae){ze=null;break}if(ve!==null){ve.return=Ie,ze=ve;break}ze=Ie}}}var We=_.alternate;if(We!==null){var Xe=We.child;if(Xe!==null){We.child=null;do{var Zt=Xe.sibling;Xe.sibling=null,Xe=Zt}while(Xe!==null)}}ze=_}}if((_.subtreeFlags&2064)!==0&&T!==null)T.return=_,ze=T;else e:for(;ze!==null;){if(_=ze,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:Ba(9,_,_.return)}var K=_.sibling;if(K!==null){K.return=_.return,ze=K;break e}ze=_.return}}var W=n.current;for(ze=W;ze!==null;){T=ze;var te=T.child;if((T.subtreeFlags&2064)!==0&&te!==null)te.return=T,ze=te;else e:for(T=W;ze!==null;){if(I=ze,(I.flags&2048)!==0)try{switch(I.tag){case 0:case 11:case 15:qo(9,I)}}catch(Ye){qt(I,I.return,Ye)}if(I===T){ze=null;break e}var Te=I.sibling;if(Te!==null){Te.return=I.return,ze=Te;break e}ze=I.return}}if(bt=d,hr(),dt&&typeof dt.onPostCommitFiberRoot=="function")try{dt.onPostCommitFiberRoot(Ze,n)}catch{}c=!0}return c}finally{Mt=o,ii.transition=i}}return!1}function Op(n,i,o){i=Ps(o,i),i=np(n,i,1),n=fr(n,i,1),i=Ln(),n!==null&&(Kt(n,1,i),Bn(n,i))}function qt(n,i,o){if(n.tag===3)Op(n,n,o);else for(;i!==null;){if(i.tag===3){Op(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(mr===null||!mr.has(c))){n=Ps(o,n),n=ip(i,n,1),i=fr(i,n,1),n=Ln(),i!==null&&(Kt(i,1,n),Bn(i,n));break}}i=i.return}}function v_(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=Ln(),n.pingedLanes|=n.suspendedLanes&o,ln===n&&(fn&o)===o&&(nn===4||nn===3&&(fn&130023424)===fn&&500>V()-du?Xr(n,0):hu|=o),Bn(n,i)}function zp(n,i){i===0&&((n.mode&1)===0?i=1:(i=Et,Et<<=1,(Et&130023424)===0&&(Et=4194304)));var o=Ln();n=zi(n,i),n!==null&&(Kt(n,i,o),Bn(n,o))}function y_(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),zp(n,o)}function x_(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,d=n.memoizedState;d!==null&&(o=d.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),zp(n,o)}var Bp;Bp=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||kn.current)On=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return On=!1,o_(n,i,o);On=(n.flags&131072)!==0}else On=!1,Gt&&(i.flags&1048576)!==0&&yf(i,Lo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Xo(n,i),n=i.pendingProps;var d=Ms(i,vn.current);bs(i,o),d=Vc(null,i,c,n,d,o);var _=Wc();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Fn(c)?(_=!0,bo(i)):_=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,kc(i),d.updater=Wo,i.stateNode=d,d._reactInternals=i,Kc(i,c,n,o),i=eu(null,i,c,!0,_,o)):(i.tag=0,Gt&&_&&Cc(i),Pn(null,i,d,o),i=i.child),i;case 16:c=i.elementType;e:{switch(Xo(n,i),n=i.pendingProps,d=c._init,c=d(c._payload),i.type=c,d=i.tag=M_(c),n=ui(c,n),d){case 0:i=Jc(null,i,c,n,o);break e;case 1:i=dp(null,i,c,n,o);break e;case 11:i=op(null,i,c,n,o);break e;case 14:i=lp(null,i,c,ui(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ui(c,d),Jc(n,i,c,d,o);case 1:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ui(c,d),dp(n,i,c,d,o);case 3:e:{if(fp(i),n===null)throw Error(t(387));c=i.pendingProps,_=i.memoizedState,d=_.element,bf(n,i),Fo(i,c,null,o);var T=i.memoizedState;if(c=T.element,_.isDehydrated)if(_={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=_,i.memoizedState=_,i.flags&256){d=Ps(Error(t(423)),i),i=pp(n,i,c,o,d);break e}else if(c!==d){d=Ps(Error(t(424)),i),i=pp(n,i,c,o,d);break e}else for(Yn=lr(i.stateNode.containerInfo.firstChild),Xn=i,Gt=!0,ci=null,o=Cf(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(ws(),c===d){i=Hi(n,i,o);break e}Pn(n,i,c,o)}i=i.child}return i;case 5:return Lf(i),n===null&&Rc(i),c=i.type,d=i.pendingProps,_=n!==null?n.memoizedProps:null,T=d.children,xc(c,d)?T=null:_!==null&&xc(c,_)&&(i.flags|=32),hp(n,i),Pn(n,i,T,o),i.child;case 6:return n===null&&Rc(i),null;case 13:return mp(n,i,o);case 4:return Fc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Cs(i,null,c,o):Pn(n,i,c,o),i.child;case 11:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ui(c,d),op(n,i,c,d,o);case 7:return Pn(n,i,i.pendingProps,o),i.child;case 8:return Pn(n,i,i.pendingProps.children,o),i.child;case 12:return Pn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,d=i.pendingProps,_=i.memoizedProps,T=d.value,Ft(Io,c._currentValue),c._currentValue=T,_!==null)if(li(_.value,T)){if(_.children===d.children&&!kn.current){i=Hi(n,i,o);break e}}else for(_=i.child,_!==null&&(_.return=i);_!==null;){var I=_.dependencies;if(I!==null){T=_.child;for(var B=I.firstContext;B!==null;){if(B.context===c){if(_.tag===1){B=Bi(-1,o&-o),B.tag=2;var ae=_.updateQueue;if(ae!==null){ae=ae.shared;var ye=ae.pending;ye===null?B.next=B:(B.next=ye.next,ye.next=B),ae.pending=B}}_.lanes|=o,B=_.alternate,B!==null&&(B.lanes|=o),Ic(_.return,o,i),I.lanes|=o;break}B=B.next}}else if(_.tag===10)T=_.type===i.type?null:_.child;else if(_.tag===18){if(T=_.return,T===null)throw Error(t(341));T.lanes|=o,I=T.alternate,I!==null&&(I.lanes|=o),Ic(T,o,i),T=_.sibling}else T=_.child;if(T!==null)T.return=_;else for(T=_;T!==null;){if(T===i){T=null;break}if(_=T.sibling,_!==null){_.return=T.return,T=_;break}T=T.return}_=T}Pn(n,i,d.children,o),i=i.child}return i;case 9:return d=i.type,c=i.pendingProps.children,bs(i,o),d=ti(d),c=c(d),i.flags|=1,Pn(n,i,c,o),i.child;case 14:return c=i.type,d=ui(c,i.pendingProps),d=ui(c.type,d),lp(n,i,c,d,o);case 15:return cp(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ui(c,d),Xo(n,i),i.tag=1,Fn(c)?(n=!0,bo(i)):n=!1,bs(i,o),ep(i,c,d),Kc(i,c,d,o),eu(null,i,c,!0,n,o);case 19:return _p(n,i,o);case 22:return up(n,i,o)}throw Error(t(156,i.tag))};function Hp(n,i){return A(n,i)}function S_(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ri(n,i,o,c){return new S_(n,i,o,c)}function xu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function M_(n){if(typeof n=="function")return xu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Q)return 11;if(n===se)return 14}return 2}function yr(n,i){var o=n.alternate;return o===null?(o=ri(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function il(n,i,o,c,d,_){var T=2;if(c=n,typeof n=="function")xu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case U:return qr(o.children,d,_,i);case G:T=8,d|=8;break;case R:return n=ri(12,o,i,d|2),n.elementType=R,n.lanes=_,n;case $:return n=ri(13,o,i,d),n.elementType=$,n.lanes=_,n;case re:return n=ri(19,o,i,d),n.elementType=re,n.lanes=_,n;case he:return rl(o,d,_,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case C:T=10;break e;case z:T=9;break e;case Q:T=11;break e;case se:T=14;break e;case ee:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ri(T,o,i,d),i.elementType=n,i.type=c,i.lanes=_,i}function qr(n,i,o,c){return n=ri(7,n,c,i),n.lanes=o,n}function rl(n,i,o,c){return n=ri(22,n,c,i),n.elementType=he,n.lanes=o,n.stateNode={isHidden:!1},n}function Su(n,i,o){return n=ri(6,n,null,i),n.lanes=o,n}function Mu(n,i,o){return i=ri(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function E_(n,i,o,c,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=gn(0),this.expirationTimes=gn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gn(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function Eu(n,i,o,c,d,_,T,I,B){return n=new E_(n,i,o,I,B),i===1?(i=1,_===!0&&(i|=8)):i=0,_=ri(3,null,null,i),n.current=_,_.stateNode=n,_.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},kc(_),n}function T_(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:F,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function Gp(n){if(!n)return ur;n=n._reactInternals;e:{if(Mi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Fn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(Fn(o))return gf(n,o,i)}return i}function Vp(n,i,o,c,d,_,T,I,B){return n=Eu(o,c,!0,n,d,_,T,I,B),n.context=Gp(null),o=n.current,c=Ln(),d=_r(o),_=Bi(c,d),_.callback=i??null,fr(o,_,d),n.current.lanes=d,Kt(n,d,c),Bn(n,c),n}function sl(n,i,o,c){var d=i.current,_=Ln(),T=_r(d);return o=Gp(o),i.context===null?i.context=o:i.pendingContext=o,i=Bi(_,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=fr(d,i,T),n!==null&&(fi(n,d,T,_),ko(n,d,T)),T}function al(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Wp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function Tu(n,i){Wp(n,i),(n=n.alternate)&&Wp(n,i)}function w_(){return null}var jp=typeof reportError=="function"?reportError:function(n){console.error(n)};function wu(n){this._internalRoot=n}ol.prototype.render=wu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));sl(n,i,null,null)},ol.prototype.unmount=wu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;jr(function(){sl(null,n,null,null)}),i[Ui]=null}};function ol(n){this._internalRoot=n}ol.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ad();n={blockedOn:null,target:n,priority:i};for(var o=0;o<sr.length&&i!==0&&i<sr[o].priority;o++);sr.splice(o,0,n),o===0&&Pd(n)}};function Cu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ll(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Xp(){}function C_(n,i,o,c,d){if(d){if(typeof c=="function"){var _=c;c=function(){var ae=al(T);_.call(ae)}}var T=Vp(i,c,n,0,null,!1,!1,"",Xp);return n._reactRootContainer=T,n[Ui]=T.current,Aa(n.nodeType===8?n.parentNode:n),jr(),T}for(;d=n.lastChild;)n.removeChild(d);if(typeof c=="function"){var I=c;c=function(){var ae=al(B);I.call(ae)}}var B=Eu(n,0,!1,null,null,!1,!1,"",Xp);return n._reactRootContainer=B,n[Ui]=B.current,Aa(n.nodeType===8?n.parentNode:n),jr(function(){sl(i,B,o,c)}),B}function cl(n,i,o,c,d){var _=o._reactRootContainer;if(_){var T=_;if(typeof d=="function"){var I=d;d=function(){var B=al(T);I.call(B)}}sl(i,T,n,d)}else T=C_(o,i,n,d,c);return al(T)}wd=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=hn(i.pendingLanes);o!==0&&(kr(i,o|1),Bn(i,V()),(bt&6)===0&&(Ns=V()+500,hr()))}break;case 13:jr(function(){var c=zi(n,1);if(c!==null){var d=Ln();fi(c,n,1,d)}}),Tu(n,1)}},Zl=function(n){if(n.tag===13){var i=zi(n,134217728);if(i!==null){var o=Ln();fi(i,n,134217728,o)}Tu(n,134217728)}},Cd=function(n){if(n.tag===13){var i=_r(n),o=zi(n,i);if(o!==null){var c=Ln();fi(o,n,i,c)}Tu(n,i)}},Ad=function(){return Mt},bd=function(n,i){var o=Mt;try{return Mt=n,i()}finally{Mt=o}},be=function(n,i,o){switch(i){case"input":if(rt(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var d=Co(c);if(!d)throw Error(t(90));ct(c),rt(c,d)}}}break;case"textarea":me(n,o);break;case"select":i=o.value,i!=null&&D(n,!!o.multiple,i,!1)}},Ot=_u,en=jr;var A_={usingClientEntryPoint:!1,Events:[Pa,xs,Co,De,ht,_u]},Wa={findFiberByHostInstance:Fr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},b_={bundleType:Wa.bundleType,version:Wa.version,rendererPackageName:Wa.rendererPackageName,rendererConfig:Wa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:b.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=lo(n),n===null?null:n.stateNode},findFiberByHostInstance:Wa.findFiberByHostInstance||w_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ul=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ul.isDisabled&&ul.supportsFiber)try{Ze=ul.inject(b_),dt=ul}catch{}}return Hn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=A_,Hn.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Cu(i))throw Error(t(200));return T_(n,i,null,o)},Hn.createRoot=function(n,i){if(!Cu(n))throw Error(t(299));var o=!1,c="",d=jp;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=Eu(n,1,!1,null,null,o,!1,c,d),n[Ui]=i.current,Aa(n.nodeType===8?n.parentNode:n),new wu(i)},Hn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=lo(i),n=n===null?null:n.stateNode,n},Hn.flushSync=function(n){return jr(n)},Hn.hydrate=function(n,i,o){if(!ll(i))throw Error(t(200));return cl(null,n,i,!0,o)},Hn.hydrateRoot=function(n,i,o){if(!Cu(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,d=!1,_="",T=jp;if(o!=null&&(o.unstable_strictMode===!0&&(d=!0),o.identifierPrefix!==void 0&&(_=o.identifierPrefix),o.onRecoverableError!==void 0&&(T=o.onRecoverableError)),i=Vp(i,null,n,1,o??null,d,!1,_,T),n[Ui]=i.current,Aa(n),c)for(n=0;n<c.length;n++)o=c[n],d=o._getVersion,d=d(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,d]:i.mutableSourceEagerHydrationData.push(o,d);return new ol(i)},Hn.render=function(n,i,o){if(!ll(i))throw Error(t(200));return cl(null,n,i,!1,o)},Hn.unmountComponentAtNode=function(n){if(!ll(n))throw Error(t(40));return n._reactRootContainer?(jr(function(){cl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ui]=null})}),!0):!1},Hn.unstable_batchedUpdates=_u,Hn.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!ll(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return cl(n,i,o,!1,c)},Hn.version="18.3.1-next-f1338f8080-20240426",Hn}var em;function O_(){if(em)return Ru.exports;em=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Ru.exports=F_(),Ru.exports}var tm;function z_(){if(tm)return hl;tm=1;var s=O_();return hl.createRoot=s.createRoot,hl.hydrateRoot=s.hydrateRoot,hl}var B_=z_();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),dg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var G_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_=$e.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:a="",children:l,iconNode:h,...u},p)=>$e.createElement("svg",{ref:p,...G_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:dg("lucide",a),...u},[...h.map(([f,m])=>$e.createElement(f,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mn=(s,e)=>{const t=$e.forwardRef(({className:r,...a},l)=>$e.createElement(V_,{ref:l,iconNode:e,className:dg(`lucide-${H_(s)}`,r),...a}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=mn("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=mn("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=mn("BookMarked",[["path",{d:"M10 2v8l3-3 3 3V2",key:"sqw3rj"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",key:"k3hazp"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=mn("BookOpenText",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M16 12h2",key:"7q9ll5"}],["path",{d:"M16 8h2",key:"msurwy"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}],["path",{d:"M6 12h2",key:"32wvfc"}],["path",{d:"M6 8h2",key:"30oboj"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=mn("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=mn("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=mn("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=mn("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=mn("List",[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=mn("Music2",[["circle",{cx:"8",cy:"18",r:"4",key:"1fc0mg"}],["path",{d:"M12 18V2l7 4",key:"g04rme"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=mn("PenLine",[["path",{d:"M12 20h9",key:"t2du7b"}],["path",{d:"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",key:"1ykcvy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=mn("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=mn("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=mn("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=mn("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=mn("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rd=mn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),nm={diaryTitle:"Specially For You, Anika",openingInstruction:"[OPENING INSTRUCTION: Click or tap the diary to open]",introduction:{heading:"Introduction",date:"[17/12/2026]",paragraphs:["[Anika meriii jaan ye  Diary me apke liye likh rha hu or ye puri banayi bhi mene apke liye hai me jab bhi apke liye ye open krta hu or likhta hu to mere face pe bhot pyari smile a jati hai or me chhata hu meriii ye smile kbhi kam na ho hamesha aise hi rhe mere face me or me janta hu ap bhi yhi chhati ho ap mujhse bhot jada pyar krti ho me janta hu jaan bs kbhii mera bharosa nhi todna mujhe kbhi aadhe raste me chhodke na jana apka pyara bcchaa apko be intehaa mohabbat krta hai agar merii mohabbat me koi kami ho to mujhe batana me wesa hi ban jaunga lekin kbhiii mujhe dhoka nhii dena jaan meeko apni biwi pe pura bharosa hai ap kbhii aisa nhiii krogi and i proud of it a lot i know you love me a lot ap meriii puri kaynat hai merii puri duniya meko sbse jada rona ata hai to meko ap sbse phele yaad ati ho meraa dil jb udas hota hai tb bhi ap hi mere zehen ka sbse phela khayal hoti ho me jaan apse jo ishq mujhe hai syd wo ishq kbhii kisi ko kisi se na hua ho merii pyariii babuuuu me apse bhot jada pyar krta hu merii shona hamesha aise hi merii rhena hamesha meriii banke ap jo bologi me wo karunga apse bhot pyar krta hai apka pyara bccha me computer se likh rha hu isliye me koi emoji use nhi kr pa rha but i me apko bata du mere chhere pe ek pyari smile hai or dil me sirf ap mera dil jo khera hai me bs wahi likh rha hu ab me aako har ek chij batana chhata hu jaan   ]"]},entries:[{id:"entry-1",heading:"[I Want to tell you everything 1]",date:"[DATE]",paragraphs:["[Jaan apko yaad hai jb ham mile the tb tab me ek toota hua ladka tha mera dil lakho tukdo me toota hua tha bhale hi me tb apse normally baat krta tha mene apko kuch nhi bataya tha lekin ap wo ladki thi jisne mujhe zindagi me pheli baar bola tha ke (mai hu na) mereko himmat di thi mujhe bhikhre hue to savara tha me itna bura toota hua tha ke merii zindagi me koi aisa din nhiii rha hoga ke me roye bina soya hou meko sb jgha se bs nafrat mil rhi thi ghar wale bhi shi se nhi bolte the mere to papa bhi mujhse 6 7 mhino se nhi bol rhe the me itna dukhi rheta tha merii life me koii nhi tha mere pass sbkuch tha lekin koi aisa nhi tha jo mujhe pyar kar sake merii har zaroorat ki chij puri ho jati thi lekin mujhe kbhii pyar nhii mil pata tha kahi se bhi or me bs aise hi udas rheta hu or jb jb akela hota tha meriii ankheon se beshumar anshu nikalte the but jab ap merii life me ayi me apse baat krta tha or pata hai jaannuu jab apne mujhe pheli bar meraa bcchaa bola tha to mere dil ko bhot jada khusi hui thi itni jada khusi ke syd me nhi bata skta kyuki aisa laga tha ke kisi ne to mujhe apna smjha or abhi ye sb type krte hue merii ankho se phirse anshu agye jaan ap  mere liye kya ho na me kbhi explain nhi kr skta apne mujhe ajtk jitna bhi pyar kiya hai mujhe ajtk itna pyar kbhi naseeb nhi hua me bhot khuskismat hu ke ap mujhe mili ho syd allah se meraa dukh dekha na gya to unhone apko meriii zindagi me bheja taki me or mayoos or udas na rhu ap jb jb meko pyar krti ho mereko bhot jada khusi hoti hai meko ajj bhi yaad hai kese jab ek bar ap bata rhi thi ke ap mujhse pyar krti ho to mujhe kese khusi hori thi mere khusi ke anshu bhi wo pheli bar aye the me bhot jada khus hu apke sath jaan me jb bhi apse baat krta hu me sidha 14 saal piche chala jata hu wapas ek bcche ki trh ban jata hu apne mujhe mera bachpana lautaya pata hai jaan mene ajtk kbhiii bachpan me bhiii kisi chij ke liye zid nhii ki lekin me apse zidd bhi kr leta hu mene ajtk kbhii zidd isliye nhi ki kyuki merii zidd mere ghar me kbhiii puri nhi hoti jldi se agar hoti hai to time lagta hai bhot jada or me sachme suru se hi sare bccho se alag tha me kisi bchhe ki trh sharat nhi krta tha apni mummy ki sarii batein manta tha time se har kaam krta tha ap meriii wo khusi ho jaan jiske baad mujhe or koii khusi nhi chahiye ap mere liye sbkuch ho merii sarii khusi ap se hai]"]},{id:"entry-2",heading:"[I Want to tell you everything 2]",date:"[18/12/2026]",paragraphs:["[ Mene ajtk nhii socha tha ke koii mujhe itna pyar bhi kr skta hai apke aane ke baad se me bhot jada khus rheta hu ekdum khus bs me chhata hu meriii ye khusi kabhii ap kam na hone do me apko bhot jada pyar krta hu jaaan itna jada pyar ke agar ap mera hath aise hi pakde rakho to me purii duniya jeet lu but me hamesha yhiii chhata hu ap bhi mujhse aise hi pyar kro i love you sooo muchhh jaan meeko to rona ane lgta hai sbkuch likhte hue bolte hue meraa dil waqai bhot saaf or kazor najuk hai bhale hi mera sareer dikhne me takatwar lagta ho lekin mera dil bhot nazuk hai jaan mene apko phele bhi bataya hai bhot bar jaan meko abhi apko hug krne ka mann krne laga mere anshu nikal rhe hai merii pyariii babuuu ap mujhse kbhiii dur mat jana me bhot buri trh toot jaunga mujhe smbhalne wala bhi koiii nhii hai apke alawa me koiii nhiii hai mera ap mujhe dant lena chahe to thappad bhi mar lena me kuch nhi bolunga lekin kbhii mujhe chhodke nhiii jana me ji nhi paunga apke bina aisa hua to apki ksm merii jaan me syd bhot buri trh dipression me chala jaunga ya fir pgl ho jaunga ya mar jaunga in teeno me se ek hi hoga me apko itna chhata hu itna pyar krta hu apko agar kbhi bhi mere pyar me koii akmi lage ya lage ke mujhe aisa nhi wesa hona chahiye tha to ap mujhe batana ap jese boloi me wese ban jaunga par kbhiii mujhe chhodke nhii jana me sbkuch bardasht kr skta hu jaan lekin apka dur jana nhi kr paunga pata hai jaanuuu jab bhi ham call pe hote hai na or me apki wo pyari hasi sunta hu mere dil ko ander se bhot jada khusi hoti hai itni khusi ke mano jese wo me apke dil ki khusi ko mhesoos kar skta hu you are my piece my princess my love and my everything  ]"]}],finalMessage:{heading:"I love you more then my own life",date:"[19/12/2026]",paragraphs:["[Ap janti ho meriii pyariii babuuu apse me kitna jada pyar krta hu to bs app aise hi hamesha merii rhena or kbhii mujhse dur mat jana merii shona apka pyara billu apka pyara bccchaaa apki nanni si jaan apka pyar apka arman apka husband apki puri duniyaa love you sooo much my love mujhe apki har ek chij bhot jada psnd hai apke sath daily call pe sona apse pyari pyari batein karna apko pyare pyare nicknames se bulana or merii shona merii pyarii babuuu  merii jaan meriii mommy merii baby my princess you are very mean to me i love you so much bs aise hi meraa hath kaske pakad ke rakhna love you soo muchh jaan ]"]},musicConfiguration:{src:"/audio/background-music.mp3",title:"Background Music",defaultVolume:.45,loop:!0}},yi={darkBrown:"#3B2418",leatherBrown:"#5A3825",antiqueGold:"#C6A15B",creamPaper:"#F1E5CC",darkInk:"#251A12",subtleInk:"#5A4535",softGold:"#A98749"},qe={width:1024,height:1408,worldWidth:2.15,worldHeight:2.956,marginTop:118,marginBottom:124,marginInner:122,marginOuter:96,footerY:1326,bodyFontFamily:'"EB Garamond", Georgia, "Times New Roman", serif',displayFontFamily:'"Cormorant Garamond", Georgia, "Times New Roman", serif',sectionLabelFontSize:22,sectionLabelLineHeight:34,headingFontSize:44,headingLineHeight:54,dateFontSize:25,dateLineHeight:36,bodyFontSize:31,bodyLineHeight:49,paragraphGap:24,entryTopGap:54,ruleHeight:26,afterHeaderGap:22,footerFontSize:25},Du=qe.width-qe.marginInner-qe.marginOuter,iv=qe.height-qe.marginTop-qe.marginBottom;function rv(){const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d");if(!e)throw new Error("Could not initialize 2D canvas context for text pagination.");return e}function sv(s,e,t){const r=[];let a="";for(const l of e){const h=a+l;a.length>0&&s.measureText(h).width>t?(r.push(a),a=l):a=h}return a&&r.push(a),r}function Nu(s,e,t,r){s.font=t;const a=[],l=e.replace(/\r\n/g,`
`).split(`
`);for(const h of l){const u=h.trim();if(!u){a.push({text:""});continue}const p=u.split(/\s+/);let f="";for(const m of p){if(s.measureText(m).width>r){f&&(a.push({text:f}),f="");const y=sv(s,m,r);for(let M=0;M<y.length;M+=1)M<y.length-1?a.push({text:y[M]}):f=y[M];continue}const v=f?`${f} ${m}`:m;f&&s.measureText(v).width>r?(a.push({text:f}),f=m):f=v}f&&a.push({text:f})}return a}function av(s){const e=t=>[t.heading??"",t.date??"",...t.paragraphs].join(" ").trim().split(/\s+/).filter(Boolean).length;return e(s.introduction)+s.entries.reduce((t,r)=>t+e(r),0)+e(s.finalMessage)}function ov(s){const e=rv(),t=`600 ${qe.sectionLabelFontSize}px ${qe.displayFontFamily}`,r=`600 ${qe.headingFontSize}px ${qe.displayFontFamily}`,a=`italic 500 ${qe.dateFontSize}px ${qe.bodyFontFamily}`,l=`400 ${qe.bodyFontSize}px ${qe.bodyFontFamily}`,h=qe.marginTop+iv,u=[],p=[];let f=[],m=[],x=s.diaryTitle,v=qe.marginTop;const y=(g=!1)=>{!g&&f.length===0||(u.push({pageNumber:u.length+1,blocks:f,accessibleBlocks:m,sectionTitle:x}),f=[],m=[],v=qe.marginTop)},M=g=>{v>qe.marginTop&&v+g>h&&y()},E=g=>{const P=!!(g.heading&&g.heading.trim().length>0),L=!!(g.date&&g.date.trim().length>0),b=g.paragraphs.some(O=>O.trim().length>0);return P||L||b},S=(g,P)=>{var $,re,se;if(!E(g))return;P.startOnNewPage&&f.length>0?y():!P.startOnNewPage&&f.length>0&&(v+=qe.entryTopGap);const L=(($=g.heading)==null?void 0:$.trim())??"",b=((re=g.date)==null?void 0:re.trim())??"",O=((se=P.sectionLabel)==null?void 0:se.trim())??"",F=L?Nu(e,L,r,Du):[],U=b?Nu(e,b,a,Du):[],G=(O?qe.sectionLabelLineHeight+8:0)+F.length*qe.headingLineHeight+(U.length>0?U.length*qe.dateLineHeight+6:0)+qe.ruleHeight+qe.afterHeaderGap,R=qe.bodyLineHeight*2;M(G+R);const C=u.length+1,z=L||O||`Section ${p.length+1}`;if(x=z,p.push({id:P.id,label:z,date:b||void 0,section:P.kind,startPage:C}),O&&(f.push({kind:"section-label",y:v,text:O.toUpperCase(),font:t,color:yi.softGold}),m.push({kind:"section-label",text:O}),v+=qe.sectionLabelLineHeight+6),F.length>0){for(const ee of F)f.push({kind:"heading",y:v,text:ee.text,font:r,color:yi.darkBrown}),v+=qe.headingLineHeight;m.push({kind:"heading",text:L})}if(U.length>0){v+=4;for(const ee of U)f.push({kind:"date",y:v,text:ee.text,font:a,color:yi.subtleInk}),v+=qe.dateLineHeight;m.push({kind:"date",text:b})}(O||F.length>0||U.length>0)&&(v+=8,f.push({kind:"rule",y:v}),m.push({kind:"rule",text:""}),v+=qe.ruleHeight+qe.afterHeaderGap-8);const Q=g.paragraphs.filter(ee=>ee!==void 0);for(let ee=0;ee<Q.length;ee+=1){const he=Q[ee];if(!he.trim()){v>qe.marginTop&&(v=Math.min(h,v+qe.bodyLineHeight*.65));continue}const oe=Nu(e,he,l,Du);let q=[];for(let N=0;N<oe.length;N+=1){const ie=oe[N];v+qe.bodyLineHeight>h&&(q.length>0&&(m.push({kind:"paragraph",text:q.join(" ").trim()}),q=[]),y(),x=z),ie.text===""?(q.length>0&&(m.push({kind:"paragraph",text:q.join(" ").trim()}),q=[]),v+=qe.bodyLineHeight*.6):(f.push({kind:"paragraph-line",y:v,text:ie.text,font:l,color:yi.darkInk}),q.push(ie.text),v+=qe.bodyLineHeight)}q.length>0&&m.push({kind:"paragraph",text:q.join(" ").trim()}),ee<Q.length-1&&(v+=qe.paragraphGap)}P.appendEndOrnament&&(v+72>h&&(y(),x=z),v+=42,f.push({kind:"end-ornament",y:v}),v+=30)};return S(s.introduction,{id:"introduction",kind:"introduction",sectionLabel:"Opening",startOnNewPage:!0}),s.entries.forEach((g,P)=>{S(g,{id:g.id||`entry-${P+1}`,kind:"entry",sectionLabel:`Entry ${P+1}`,startOnNewPage:!0})}),S(s.finalMessage,{id:"final-message",kind:"final",sectionLabel:"Closing",startOnNewPage:!0,appendEndOrnament:!0}),y(u.length===0),{pages:u,totalPages:u.length,index:p,totalWords:av(s)}}function lv(s){return{pageNumber:s,blocks:[],accessibleBlocks:[],sectionTitle:"",isBlank:!0}}function Ol(s){return s<=1?1:Math.floor(s/2)+1}function cv(s){const e=Math.max(1,s);return e===1?0:Math.floor(e/2)}function dl(s,e){const t=e.length;if(s<=0)return{leftPage:null,rightPage:e[0]??lv(1)};const r=s*2,a=s*2+1;return{leftPage:r<=t?e[r-1]:null,rightPage:a<=t?e[a-1]:null}}const sd="anika-3d-diary-content-v1";function uv(s){try{const e=window.localStorage.getItem(sd);if(!e)return{content:s,isCustomized:!1};const t=JSON.parse(e);return typeof t!="object"||t===null||typeof t.diaryTitle!="string"||!t.introduction||!Array.isArray(t.entries)||!t.finalMessage?{content:s,isCustomized:!1}:{content:{diaryTitle:t.diaryTitle,openingInstruction:typeof t.openingInstruction=="string"?t.openingInstruction:s.openingInstruction,introduction:{heading:t.introduction.heading??"",date:t.introduction.date??"",paragraphs:Array.isArray(t.introduction.paragraphs)?t.introduction.paragraphs:[""]},entries:t.entries.map((r,a)=>({id:r.id||`entry-${a+1}`,heading:r.heading??"",date:r.date??"",paragraphs:Array.isArray(r.paragraphs)?r.paragraphs:[""]})),finalMessage:{heading:t.finalMessage.heading??"",date:t.finalMessage.date??"",paragraphs:Array.isArray(t.finalMessage.paragraphs)?t.finalMessage.paragraphs:[""]},musicConfiguration:{...s.musicConfiguration,...t.musicConfiguration??{}}},isCustomized:!0}}catch{return{content:s,isCustomized:!1}}}function hv(s){try{return window.localStorage.setItem(sd,JSON.stringify(s)),!0}catch{return!1}}function dv(){try{window.localStorage.removeItem(sd)}catch{}}function fv(s){return`import type { DiaryContent } from '../types/diary';

/**
 * Exported from the Anika 3D Personal Diary editor.
 * Replace src/data/diaryContent.ts with this file to make your edits permanent.
 */
export const diaryContent: DiaryContent = ${JSON.stringify(s,null,2)};
`}function pv(s){const e=fv(s),t=new Blob([e],{type:"text/typescript;charset=utf-8"}),r=URL.createObjectURL(t),a=document.createElement("a");a.href=r,a.download="diaryContent.ts",document.body.appendChild(a),a.click(),a.remove(),URL.revokeObjectURL(r)}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ad="171",Js={ROTATE:0,DOLLY:1,PAN:2},Zs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mv=0,im=1,gv=2,gg=1,_g=2,qi=3,Lr=0,Vn=1,_i=2,Rr=0,ea=1,rm=2,sm=3,am=4,_v=5,is=100,vv=101,yv=102,xv=103,Sv=104,Mv=200,Ev=201,Tv=202,wv=203,gh=204,_h=205,Cv=206,Av=207,bv=208,Rv=209,Pv=210,Lv=211,Dv=212,Nv=213,Iv=214,vh=0,yh=1,xh=2,ra=3,Sh=4,Mh=5,Eh=6,Th=7,vg=0,Uv=1,kv=2,Pr=0,Fv=1,Ov=2,zv=3,yg=4,Bv=5,Hv=6,Gv=7,xg=300,sa=301,aa=302,wh=303,Ch=304,ql=306,ta=1e3,ss=1001,Ah=1002,Si=1003,Vv=1004,fl=1005,Ri=1006,Iu=1007,as=1008,Ji=1009,Sg=1010,Mg=1011,Ja=1012,od=1013,os=1014,Ki=1015,to=1016,ld=1017,cd=1018,oa=1020,Eg=35902,Tg=1021,wg=1022,xi=1023,Cg=1024,Ag=1025,na=1026,la=1027,bg=1028,ud=1029,Rg=1030,hd=1031,dd=1033,zl=33776,Bl=33777,Hl=33778,Gl=33779,bh=35840,Rh=35841,Ph=35842,Lh=35843,Dh=36196,Nh=37492,Ih=37496,Uh=37808,kh=37809,Fh=37810,Oh=37811,zh=37812,Bh=37813,Hh=37814,Gh=37815,Vh=37816,Wh=37817,jh=37818,Xh=37819,Yh=37820,qh=37821,Vl=36492,$h=36494,Kh=36495,Pg=36283,Zh=36284,Qh=36285,Jh=36286,Wv=3200,jv=3201,Lg=0,Xv=1,$i="",wn="srgb",ca="srgb-linear",jl="linear",Ut="srgb",Us=7680,om=519,Yv=512,qv=513,$v=514,Dg=515,Kv=516,Zv=517,Qv=518,Jv=519,lm=35044,cm="300 es",Zi=2e3,Xl=2001;class us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,h=a.length;l<h;l++)a[l].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let um=1234567;const Za=Math.PI/180,eo=180/Math.PI;function ha(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[r&255]+Mn[r>>8&255]+Mn[r>>16&255]+Mn[r>>24&255]).toLowerCase()}function gt(s,e,t){return Math.max(e,Math.min(t,s))}function fd(s,e){return(s%e+e)%e}function ey(s,e,t,r,a){return r+(s-e)*(a-r)/(t-e)}function ty(s,e,t){return s!==e?(t-s)/(e-s):0}function Qa(s,e,t){return(1-t)*s+t*e}function ny(s,e,t,r){return Qa(s,e,1-Math.exp(-t*r))}function iy(s,e=1){return e-Math.abs(fd(s,e*2)-e)}function ry(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function sy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ay(s,e){return s+Math.floor(Math.random()*(e-s+1))}function oy(s,e){return s+Math.random()*(e-s)}function ly(s){return s*(.5-Math.random())}function cy(s){s!==void 0&&(um=s);let e=um+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function uy(s){return s*Za}function hy(s){return s*eo}function dy(s){return(s&s-1)===0&&s!==0}function fy(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function py(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function my(s,e,t,r,a){const l=Math.cos,h=Math.sin,u=l(t/2),p=h(t/2),f=l((e+r)/2),m=h((e+r)/2),x=l((e-r)/2),v=h((e-r)/2),y=l((r-e)/2),M=h((r-e)/2);switch(a){case"XYX":s.set(u*m,p*x,p*v,u*f);break;case"YZY":s.set(p*v,u*m,p*x,u*f);break;case"ZXZ":s.set(p*x,p*v,u*m,u*f);break;case"XZX":s.set(u*m,p*M,p*y,u*f);break;case"YXY":s.set(p*y,u*m,p*M,u*f);break;case"ZYZ":s.set(p*M,p*y,u*m,u*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function $s(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ts={DEG2RAD:Za,RAD2DEG:eo,generateUUID:ha,clamp:gt,euclideanModulo:fd,mapLinear:ey,inverseLerp:ty,lerp:Qa,damp:ny,pingpong:iy,smoothstep:ry,smootherstep:sy,randInt:ay,randFloat:oy,randFloatSpread:ly,seededRandom:cy,degToRad:uy,radToDeg:hy,isPowerOfTwo:dy,ceilPowerOfTwo:fy,floorPowerOfTwo:py,setQuaternionFromProperEuler:my,normalize:Dn,denormalize:$s};class ft{constructor(e=0,t=0){ft.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(gt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,h=this.y-e.y;return this.x=l*r-h*a+e.x,this.y=l*a+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pt{constructor(e,t,r,a,l,h,u,p,f){pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,h,u,p,f)}set(e,t,r,a,l,h,u,p,f){const m=this.elements;return m[0]=e,m[1]=a,m[2]=u,m[3]=t,m[4]=l,m[5]=p,m[6]=r,m[7]=h,m[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,h=r[0],u=r[3],p=r[6],f=r[1],m=r[4],x=r[7],v=r[2],y=r[5],M=r[8],E=a[0],S=a[3],g=a[6],P=a[1],L=a[4],b=a[7],O=a[2],F=a[5],U=a[8];return l[0]=h*E+u*P+p*O,l[3]=h*S+u*L+p*F,l[6]=h*g+u*b+p*U,l[1]=f*E+m*P+x*O,l[4]=f*S+m*L+x*F,l[7]=f*g+m*b+x*U,l[2]=v*E+y*P+M*O,l[5]=v*S+y*L+M*F,l[8]=v*g+y*b+M*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],h=e[4],u=e[5],p=e[6],f=e[7],m=e[8];return t*h*m-t*u*f-r*l*m+r*u*p+a*l*f-a*h*p}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],h=e[4],u=e[5],p=e[6],f=e[7],m=e[8],x=m*h-u*f,v=u*p-m*l,y=f*l-h*p,M=t*x+r*v+a*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=x*E,e[1]=(a*f-m*r)*E,e[2]=(u*r-a*h)*E,e[3]=v*E,e[4]=(m*t-a*p)*E,e[5]=(a*l-u*t)*E,e[6]=y*E,e[7]=(r*p-f*t)*E,e[8]=(h*t-r*l)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,h,u){const p=Math.cos(l),f=Math.sin(l);return this.set(r*p,r*f,-r*(p*h+f*u)+h+e,-a*f,a*p,-a*(-f*h+p*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(Uu.makeScale(e,t)),this}rotate(e){return this.premultiply(Uu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Uu=new pt;function Ng(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Yl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function gy(){const s=Yl("canvas");return s.style.display="block",s}const hm={};function Ks(s){s in hm||(hm[s]=!0,console.warn(s))}function _y(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function vy(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yy(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const dm=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fm=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xy(){const s={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(a,l,h){return this.enabled===!1||l===h||!l||!h||(this.spaces[l].transfer===Ut&&(a.r=Qi(a.r),a.g=Qi(a.g),a.b=Qi(a.b)),this.spaces[l].primaries!==this.spaces[h].primaries&&(a.applyMatrix3(this.spaces[l].toXYZ),a.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ut&&(a.r=ia(a.r),a.g=ia(a.g),a.b=ia(a.b))),a},fromWorkingColorSpace:function(a,l){return this.convert(a,this.workingColorSpace,l)},toWorkingColorSpace:function(a,l){return this.convert(a,l,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===$i?jl:this.spaces[a].transfer},getLuminanceCoefficients:function(a,l=this.workingColorSpace){return a.fromArray(this.spaces[l].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,l,h){return a.copy(this.spaces[l].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[ca]:{primaries:e,whitePoint:r,transfer:jl,toXYZ:dm,fromXYZ:fm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:r,transfer:Ut,toXYZ:dm,fromXYZ:fm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),s}const Dt=xy();function Qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ia(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ks;class Sy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ks===void 0&&(ks=Yl("canvas")),ks.width=e.width,ks.height=e.height;const r=ks.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Yl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let h=0;h<l.length;h++)l[h]=Qi(l[h]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Qi(t[r]/255)*255):t[r]=Qi(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let My=0;class Ig{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=ha(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let h=0,u=a.length;h<u;h++)a[h].isDataTexture?l.push(ku(a[h].image)):l.push(ku(a[h]))}else l=ku(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function ku(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sy.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ey=0;class In extends us{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,r=ss,a=ss,l=Ri,h=as,u=xi,p=Ji,f=In.DEFAULT_ANISOTROPY,m=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=ha(),this.name="",this.source=new Ig(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=h,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=p,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ta:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case Ah:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ta:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case Ah:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=xg;In.DEFAULT_ANISOTROPY=1;class $t{constructor(e=0,t=0,r=0,a=1){$t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,h=e.elements;return this.x=h[0]*t+h[4]*r+h[8]*a+h[12]*l,this.y=h[1]*t+h[5]*r+h[9]*a+h[13]*l,this.z=h[2]*t+h[6]*r+h[10]*a+h[14]*l,this.w=h[3]*t+h[7]*r+h[11]*a+h[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const p=e.elements,f=p[0],m=p[4],x=p[8],v=p[1],y=p[5],M=p[9],E=p[2],S=p[6],g=p[10];if(Math.abs(m-v)<.01&&Math.abs(x-E)<.01&&Math.abs(M-S)<.01){if(Math.abs(m+v)<.1&&Math.abs(x+E)<.1&&Math.abs(M+S)<.1&&Math.abs(f+y+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(f+1)/2,b=(y+1)/2,O=(g+1)/2,F=(m+v)/4,U=(x+E)/4,G=(M+S)/4;return L>b&&L>O?L<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(L),a=F/r,l=U/r):b>O?b<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(b),r=F/a,l=G/a):O<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(O),r=U/l,a=G/l),this.set(r,a,l,t),this}let P=Math.sqrt((S-M)*(S-M)+(x-E)*(x-E)+(v-m)*(v-m));return Math.abs(P)<.001&&(P=1),this.x=(S-M)/P,this.y=(x-E)/P,this.z=(v-m)/P,this.w=Math.acos((f+y+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ty extends us{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new In(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let u=0;u<h;u++)this.textures[u]=l.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Ig(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ls extends Ty{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Ug extends In{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Si,this.minFilter=Si,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wy extends In{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Si,this.minFilter=Si,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cs{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,h,u){let p=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];const v=l[h+0],y=l[h+1],M=l[h+2],E=l[h+3];if(u===0){e[t+0]=p,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u===1){e[t+0]=v,e[t+1]=y,e[t+2]=M,e[t+3]=E;return}if(x!==E||p!==v||f!==y||m!==M){let S=1-u;const g=p*v+f*y+m*M+x*E,P=g>=0?1:-1,L=1-g*g;if(L>Number.EPSILON){const O=Math.sqrt(L),F=Math.atan2(O,g*P);S=Math.sin(S*F)/O,u=Math.sin(u*F)/O}const b=u*P;if(p=p*S+v*b,f=f*S+y*b,m=m*S+M*b,x=x*S+E*b,S===1-u){const O=1/Math.sqrt(p*p+f*f+m*m+x*x);p*=O,f*=O,m*=O,x*=O}}e[t]=p,e[t+1]=f,e[t+2]=m,e[t+3]=x}static multiplyQuaternionsFlat(e,t,r,a,l,h){const u=r[a],p=r[a+1],f=r[a+2],m=r[a+3],x=l[h],v=l[h+1],y=l[h+2],M=l[h+3];return e[t]=u*M+m*x+p*y-f*v,e[t+1]=p*M+m*v+f*x-u*y,e[t+2]=f*M+m*y+u*v-p*x,e[t+3]=m*M-u*x-p*v-f*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,h=e._order,u=Math.cos,p=Math.sin,f=u(r/2),m=u(a/2),x=u(l/2),v=p(r/2),y=p(a/2),M=p(l/2);switch(h){case"XYZ":this._x=v*m*x+f*y*M,this._y=f*y*x-v*m*M,this._z=f*m*M+v*y*x,this._w=f*m*x-v*y*M;break;case"YXZ":this._x=v*m*x+f*y*M,this._y=f*y*x-v*m*M,this._z=f*m*M-v*y*x,this._w=f*m*x+v*y*M;break;case"ZXY":this._x=v*m*x-f*y*M,this._y=f*y*x+v*m*M,this._z=f*m*M+v*y*x,this._w=f*m*x-v*y*M;break;case"ZYX":this._x=v*m*x-f*y*M,this._y=f*y*x+v*m*M,this._z=f*m*M-v*y*x,this._w=f*m*x+v*y*M;break;case"YZX":this._x=v*m*x+f*y*M,this._y=f*y*x+v*m*M,this._z=f*m*M-v*y*x,this._w=f*m*x-v*y*M;break;case"XZY":this._x=v*m*x-f*y*M,this._y=f*y*x-v*m*M,this._z=f*m*M+v*y*x,this._w=f*m*x+v*y*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],h=t[1],u=t[5],p=t[9],f=t[2],m=t[6],x=t[10],v=r+u+x;if(v>0){const y=.5/Math.sqrt(v+1);this._w=.25/y,this._x=(m-p)*y,this._y=(l-f)*y,this._z=(h-a)*y}else if(r>u&&r>x){const y=2*Math.sqrt(1+r-u-x);this._w=(m-p)/y,this._x=.25*y,this._y=(a+h)/y,this._z=(l+f)/y}else if(u>x){const y=2*Math.sqrt(1+u-r-x);this._w=(l-f)/y,this._x=(a+h)/y,this._y=.25*y,this._z=(p+m)/y}else{const y=2*Math.sqrt(1+x-r-u);this._w=(h-a)/y,this._x=(l+f)/y,this._y=(p+m)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,h=e._w,u=t._x,p=t._y,f=t._z,m=t._w;return this._x=r*m+h*u+a*f-l*p,this._y=a*m+h*p+l*u-r*f,this._z=l*m+h*f+r*p-a*u,this._w=h*m-r*u-a*p-l*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,h=this._w;let u=h*e._w+r*e._x+a*e._y+l*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=h,this._x=r,this._y=a,this._z=l,this;const p=1-u*u;if(p<=Number.EPSILON){const y=1-t;return this._w=y*h+t*this._w,this._x=y*r+t*this._x,this._y=y*a+t*this._y,this._z=y*l+t*this._z,this.normalize(),this}const f=Math.sqrt(p),m=Math.atan2(f,u),x=Math.sin((1-t)*m)/f,v=Math.sin(t*m)/f;return this._w=h*x+this._w*v,this._x=r*x+this._x*v,this._y=a*x+this._y*v,this._z=l*x+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,r=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,h=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*h,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*h,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*h,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,h=e.y,u=e.z,p=e.w,f=2*(h*a-u*r),m=2*(u*t-l*a),x=2*(l*r-h*t);return this.x=t+p*f+h*x-u*m,this.y=r+p*m+u*f-l*x,this.z=a+p*x+l*m-h*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,h=t.x,u=t.y,p=t.z;return this.x=a*p-l*u,this.y=l*h-r*p,this.z=r*u-a*h,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Fu.copy(this).projectOnVector(e),this.sub(Fu)}reflect(e){return this.sub(Fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(gt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fu=new X,pm=new cs;class no{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let h=0,u=l.count;h<u;h++)e.isMesh===!0?e.getVertexPosition(h,pi):pi.fromBufferAttribute(l,h),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),pl.copy(r.boundingBox)),pl.applyMatrix4(e.matrixWorld),this.union(pl)}const a=e.children;for(let l=0,h=a.length;l<h;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xa),ml.subVectors(this.max,Xa),Fs.subVectors(e.a,Xa),Os.subVectors(e.b,Xa),zs.subVectors(e.c,Xa),Sr.subVectors(Os,Fs),Mr.subVectors(zs,Os),$r.subVectors(Fs,zs);let t=[0,-Sr.z,Sr.y,0,-Mr.z,Mr.y,0,-$r.z,$r.y,Sr.z,0,-Sr.x,Mr.z,0,-Mr.x,$r.z,0,-$r.x,-Sr.y,Sr.x,0,-Mr.y,Mr.x,0,-$r.y,$r.x,0];return!Ou(t,Fs,Os,zs,ml)||(t=[1,0,0,0,1,0,0,0,1],!Ou(t,Fs,Os,zs,ml))?!1:(gl.crossVectors(Sr,Mr),t=[gl.x,gl.y,gl.z],Ou(t,Fs,Os,zs,ml))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Vi=[new X,new X,new X,new X,new X,new X,new X,new X],pi=new X,pl=new no,Fs=new X,Os=new X,zs=new X,Sr=new X,Mr=new X,$r=new X,Xa=new X,ml=new X,gl=new X,Kr=new X;function Ou(s,e,t,r,a){for(let l=0,h=s.length-3;l<=h;l+=3){Kr.fromArray(s,l);const u=a.x*Math.abs(Kr.x)+a.y*Math.abs(Kr.y)+a.z*Math.abs(Kr.z),p=e.dot(Kr),f=t.dot(Kr),m=r.dot(Kr);if(Math.max(-Math.max(p,f,m),Math.min(p,f,m))>u)return!1}return!0}const Cy=new no,Ya=new X,zu=new X;class pd{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Cy.setFromPoints(e).getCenter(r);let a=0;for(let l=0,h=e.length;l<h;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);const t=Ya.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Ya,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(zu)),this.expandByPoint(Ya.copy(e.center).sub(zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wi=new X,Bu=new X,_l=new X,Er=new X,Hu=new X,vl=new X,Gu=new X;class md{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){Bu.copy(e).add(t).multiplyScalar(.5),_l.copy(t).sub(e).normalize(),Er.copy(this.origin).sub(Bu);const l=e.distanceTo(t)*.5,h=-this.direction.dot(_l),u=Er.dot(this.direction),p=-Er.dot(_l),f=Er.lengthSq(),m=Math.abs(1-h*h);let x,v,y,M;if(m>0)if(x=h*p-u,v=h*u-p,M=l*m,x>=0)if(v>=-M)if(v<=M){const E=1/m;x*=E,v*=E,y=x*(x+h*v+2*u)+v*(h*x+v+2*p)+f}else v=l,x=Math.max(0,-(h*v+u)),y=-x*x+v*(v+2*p)+f;else v=-l,x=Math.max(0,-(h*v+u)),y=-x*x+v*(v+2*p)+f;else v<=-M?(x=Math.max(0,-(-h*l+u)),v=x>0?-l:Math.min(Math.max(-l,-p),l),y=-x*x+v*(v+2*p)+f):v<=M?(x=0,v=Math.min(Math.max(-l,-p),l),y=v*(v+2*p)+f):(x=Math.max(0,-(h*l+u)),v=x>0?l:Math.min(Math.max(-l,-p),l),y=-x*x+v*(v+2*p)+f);else v=h>0?-l:l,x=Math.max(0,-(h*v+u)),y=-x*x+v*(v+2*p)+f;return r&&r.copy(this.origin).addScaledVector(this.direction,x),a&&a.copy(Bu).addScaledVector(_l,v),y}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);const r=Wi.dot(this.direction),a=Wi.dot(Wi)-r*r,l=e.radius*e.radius;if(a>l)return null;const h=Math.sqrt(l-a),u=r-h,p=r+h;return p<0?null:u<0?this.at(p,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,h,u,p;const f=1/this.direction.x,m=1/this.direction.y,x=1/this.direction.z,v=this.origin;return f>=0?(r=(e.min.x-v.x)*f,a=(e.max.x-v.x)*f):(r=(e.max.x-v.x)*f,a=(e.min.x-v.x)*f),m>=0?(l=(e.min.y-v.y)*m,h=(e.max.y-v.y)*m):(l=(e.max.y-v.y)*m,h=(e.min.y-v.y)*m),r>h||l>a||((l>r||isNaN(r))&&(r=l),(h<a||isNaN(a))&&(a=h),x>=0?(u=(e.min.z-v.z)*x,p=(e.max.z-v.z)*x):(u=(e.max.z-v.z)*x,p=(e.min.z-v.z)*x),r>p||u>a)||((u>r||r!==r)&&(r=u),(p<a||a!==a)&&(a=p),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,r,a,l){Hu.subVectors(t,e),vl.subVectors(r,e),Gu.crossVectors(Hu,vl);let h=this.direction.dot(Gu),u;if(h>0){if(a)return null;u=1}else if(h<0)u=-1,h=-h;else return null;Er.subVectors(this.origin,e);const p=u*this.direction.dot(vl.crossVectors(Er,vl));if(p<0)return null;const f=u*this.direction.dot(Hu.cross(Er));if(f<0||p+f>h)return null;const m=-u*Er.dot(Gu);return m<0?null:this.at(m/h,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(e,t,r,a,l,h,u,p,f,m,x,v,y,M,E,S){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,h,u,p,f,m,x,v,y,M,E,S)}set(e,t,r,a,l,h,u,p,f,m,x,v,y,M,E,S){const g=this.elements;return g[0]=e,g[4]=t,g[8]=r,g[12]=a,g[1]=l,g[5]=h,g[9]=u,g[13]=p,g[2]=f,g[6]=m,g[10]=x,g[14]=v,g[3]=y,g[7]=M,g[11]=E,g[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/Bs.setFromMatrixColumn(e,0).length(),l=1/Bs.setFromMatrixColumn(e,1).length(),h=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*h,t[9]=r[9]*h,t[10]=r[10]*h,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,h=Math.cos(r),u=Math.sin(r),p=Math.cos(a),f=Math.sin(a),m=Math.cos(l),x=Math.sin(l);if(e.order==="XYZ"){const v=h*m,y=h*x,M=u*m,E=u*x;t[0]=p*m,t[4]=-p*x,t[8]=f,t[1]=y+M*f,t[5]=v-E*f,t[9]=-u*p,t[2]=E-v*f,t[6]=M+y*f,t[10]=h*p}else if(e.order==="YXZ"){const v=p*m,y=p*x,M=f*m,E=f*x;t[0]=v+E*u,t[4]=M*u-y,t[8]=h*f,t[1]=h*x,t[5]=h*m,t[9]=-u,t[2]=y*u-M,t[6]=E+v*u,t[10]=h*p}else if(e.order==="ZXY"){const v=p*m,y=p*x,M=f*m,E=f*x;t[0]=v-E*u,t[4]=-h*x,t[8]=M+y*u,t[1]=y+M*u,t[5]=h*m,t[9]=E-v*u,t[2]=-h*f,t[6]=u,t[10]=h*p}else if(e.order==="ZYX"){const v=h*m,y=h*x,M=u*m,E=u*x;t[0]=p*m,t[4]=M*f-y,t[8]=v*f+E,t[1]=p*x,t[5]=E*f+v,t[9]=y*f-M,t[2]=-f,t[6]=u*p,t[10]=h*p}else if(e.order==="YZX"){const v=h*p,y=h*f,M=u*p,E=u*f;t[0]=p*m,t[4]=E-v*x,t[8]=M*x+y,t[1]=x,t[5]=h*m,t[9]=-u*m,t[2]=-f*m,t[6]=y*x+M,t[10]=v-E*x}else if(e.order==="XZY"){const v=h*p,y=h*f,M=u*p,E=u*f;t[0]=p*m,t[4]=-x,t[8]=f*m,t[1]=v*x+E,t[5]=h*m,t[9]=y*x-M,t[2]=M*x-y,t[6]=u*m,t[10]=E*x+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ay,e,by)}lookAt(e,t,r){const a=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Tr.crossVectors(r,$n),Tr.lengthSq()===0&&(Math.abs(r.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Tr.crossVectors(r,$n)),Tr.normalize(),yl.crossVectors($n,Tr),a[0]=Tr.x,a[4]=yl.x,a[8]=$n.x,a[1]=Tr.y,a[5]=yl.y,a[9]=$n.y,a[2]=Tr.z,a[6]=yl.z,a[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,h=r[0],u=r[4],p=r[8],f=r[12],m=r[1],x=r[5],v=r[9],y=r[13],M=r[2],E=r[6],S=r[10],g=r[14],P=r[3],L=r[7],b=r[11],O=r[15],F=a[0],U=a[4],G=a[8],R=a[12],C=a[1],z=a[5],Q=a[9],$=a[13],re=a[2],se=a[6],ee=a[10],he=a[14],H=a[3],oe=a[7],q=a[11],N=a[15];return l[0]=h*F+u*C+p*re+f*H,l[4]=h*U+u*z+p*se+f*oe,l[8]=h*G+u*Q+p*ee+f*q,l[12]=h*R+u*$+p*he+f*N,l[1]=m*F+x*C+v*re+y*H,l[5]=m*U+x*z+v*se+y*oe,l[9]=m*G+x*Q+v*ee+y*q,l[13]=m*R+x*$+v*he+y*N,l[2]=M*F+E*C+S*re+g*H,l[6]=M*U+E*z+S*se+g*oe,l[10]=M*G+E*Q+S*ee+g*q,l[14]=M*R+E*$+S*he+g*N,l[3]=P*F+L*C+b*re+O*H,l[7]=P*U+L*z+b*se+O*oe,l[11]=P*G+L*Q+b*ee+O*q,l[15]=P*R+L*$+b*he+O*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],h=e[1],u=e[5],p=e[9],f=e[13],m=e[2],x=e[6],v=e[10],y=e[14],M=e[3],E=e[7],S=e[11],g=e[15];return M*(+l*p*x-a*f*x-l*u*v+r*f*v+a*u*y-r*p*y)+E*(+t*p*y-t*f*v+l*h*v-a*h*y+a*f*m-l*p*m)+S*(+t*f*x-t*u*y-l*h*x+r*h*y+l*u*m-r*f*m)+g*(-a*u*m-t*p*x+t*u*v+a*h*x-r*h*v+r*p*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],h=e[4],u=e[5],p=e[6],f=e[7],m=e[8],x=e[9],v=e[10],y=e[11],M=e[12],E=e[13],S=e[14],g=e[15],P=x*S*f-E*v*f+E*p*y-u*S*y-x*p*g+u*v*g,L=M*v*f-m*S*f-M*p*y+h*S*y+m*p*g-h*v*g,b=m*E*f-M*x*f+M*u*y-h*E*y-m*u*g+h*x*g,O=M*x*p-m*E*p-M*u*v+h*E*v+m*u*S-h*x*S,F=t*P+r*L+a*b+l*O;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/F;return e[0]=P*U,e[1]=(E*v*l-x*S*l-E*a*y+r*S*y+x*a*g-r*v*g)*U,e[2]=(u*S*l-E*p*l+E*a*f-r*S*f-u*a*g+r*p*g)*U,e[3]=(x*p*l-u*v*l-x*a*f+r*v*f+u*a*y-r*p*y)*U,e[4]=L*U,e[5]=(m*S*l-M*v*l+M*a*y-t*S*y-m*a*g+t*v*g)*U,e[6]=(M*p*l-h*S*l-M*a*f+t*S*f+h*a*g-t*p*g)*U,e[7]=(h*v*l-m*p*l+m*a*f-t*v*f-h*a*y+t*p*y)*U,e[8]=b*U,e[9]=(M*x*l-m*E*l-M*r*y+t*E*y+m*r*g-t*x*g)*U,e[10]=(h*E*l-M*u*l+M*r*f-t*E*f-h*r*g+t*u*g)*U,e[11]=(m*u*l-h*x*l-m*r*f+t*x*f+h*r*y-t*u*y)*U,e[12]=O*U,e[13]=(m*E*a-M*x*a+M*r*v-t*E*v-m*r*S+t*x*S)*U,e[14]=(M*u*a-h*E*a-M*r*p+t*E*p+h*r*S-t*u*S)*U,e[15]=(h*x*a-m*u*a+m*r*p-t*x*p-h*r*v+t*u*v)*U,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,h=e.x,u=e.y,p=e.z,f=l*h,m=l*u;return this.set(f*h+r,f*u-a*p,f*p+a*u,0,f*u+a*p,m*u+r,m*p-a*h,0,f*p-a*u,m*p+a*h,l*p*p+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,h){return this.set(1,r,l,0,e,1,h,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,h=t._y,u=t._z,p=t._w,f=l+l,m=h+h,x=u+u,v=l*f,y=l*m,M=l*x,E=h*m,S=h*x,g=u*x,P=p*f,L=p*m,b=p*x,O=r.x,F=r.y,U=r.z;return a[0]=(1-(E+g))*O,a[1]=(y+b)*O,a[2]=(M-L)*O,a[3]=0,a[4]=(y-b)*F,a[5]=(1-(v+g))*F,a[6]=(S+P)*F,a[7]=0,a[8]=(M+L)*U,a[9]=(S-P)*U,a[10]=(1-(v+E))*U,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=Bs.set(a[0],a[1],a[2]).length();const h=Bs.set(a[4],a[5],a[6]).length(),u=Bs.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],mi.copy(this);const f=1/l,m=1/h,x=1/u;return mi.elements[0]*=f,mi.elements[1]*=f,mi.elements[2]*=f,mi.elements[4]*=m,mi.elements[5]*=m,mi.elements[6]*=m,mi.elements[8]*=x,mi.elements[9]*=x,mi.elements[10]*=x,t.setFromRotationMatrix(mi),r.x=l,r.y=h,r.z=u,this}makePerspective(e,t,r,a,l,h,u=Zi){const p=this.elements,f=2*l/(t-e),m=2*l/(r-a),x=(t+e)/(t-e),v=(r+a)/(r-a);let y,M;if(u===Zi)y=-(h+l)/(h-l),M=-2*h*l/(h-l);else if(u===Xl)y=-h/(h-l),M=-h*l/(h-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return p[0]=f,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=m,p[9]=v,p[13]=0,p[2]=0,p[6]=0,p[10]=y,p[14]=M,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,a,l,h,u=Zi){const p=this.elements,f=1/(t-e),m=1/(r-a),x=1/(h-l),v=(t+e)*f,y=(r+a)*m;let M,E;if(u===Zi)M=(h+l)*x,E=-2*x;else if(u===Xl)M=l*x,E=-1*x;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return p[0]=2*f,p[4]=0,p[8]=0,p[12]=-v,p[1]=0,p[5]=2*m,p[9]=0,p[13]=-y,p[2]=0,p[6]=0,p[10]=E,p[14]=-M,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Bs=new X,mi=new Vt,Ay=new X(0,0,0),by=new X(1,1,1),Tr=new X,yl=new X,$n=new X,mm=new Vt,gm=new cs;class Li{constructor(e=0,t=0,r=0,a=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],h=a[4],u=a[8],p=a[1],f=a[5],m=a[9],x=a[2],v=a[6],y=a[10];switch(t){case"XYZ":this._y=Math.asin(gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,y),this._z=Math.atan2(-h,l)):(this._x=Math.atan2(v,f),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(u,y),this._z=Math.atan2(p,f)):(this._y=Math.atan2(-x,l),this._z=0);break;case"ZXY":this._x=Math.asin(gt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-x,y),this._z=Math.atan2(-h,f)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-gt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(v,y),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-h,f));break;case"YZX":this._z=Math.asin(gt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-m,f),this._y=Math.atan2(-x,l)):(this._x=0,this._y=Math.atan2(u,y));break;case"XZY":this._z=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(v,f),this._y=Math.atan2(u,l)):(this._x=Math.atan2(-m,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return mm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gm.setFromEuler(this),this.setFromQuaternion(gm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class gd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ry=0;const _m=new X,Hs=new cs,ji=new Vt,xl=new X,qa=new X,Py=new X,Ly=new cs,vm=new X(1,0,0),ym=new X(0,1,0),xm=new X(0,0,1),Sm={type:"added"},Dy={type:"removed"},Gs={type:"childadded",child:null},Vu={type:"childremoved",child:null};class pn extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new X,t=new Li,r=new cs,a=new X(1,1,1);function l(){r.setFromEuler(t,!1)}function h(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Vt},normalMatrix:{value:new pt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(vm,e)}rotateY(e){return this.rotateOnAxis(ym,e)}rotateZ(e){return this.rotateOnAxis(xm,e)}translateOnAxis(e,t){return _m.copy(e).applyQuaternion(this.quaternion),this.position.add(_m.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vm,e)}translateY(e){return this.translateOnAxis(ym,e)}translateZ(e){return this.translateOnAxis(xm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?xl.copy(e):xl.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(qa,xl,this.up):ji.lookAt(xl,qa,this.up),this.quaternion.setFromRotationMatrix(ji),a&&(ji.extractRotation(a.matrixWorld),Hs.setFromRotationMatrix(ji),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sm),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dy),Vu.child=e,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sm),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const h=this.children[r].getObjectByProperty(e,t);if(h!==void 0)return h}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,h=a.length;l<h;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,e,Py),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,Ly,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,h=a.length;l<h;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(u,p){return u[p.uuid]===void 0&&(u[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const p=u.shapes;if(Array.isArray(p))for(let f=0,m=p.length;f<m;f++){const x=p[f];l(e.shapes,x)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let p=0,f=this.material.length;p<f;p++)u.push(l(e.materials,this.material[p]));a.material=u}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let u=0;u<this.children.length;u++)a.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let u=0;u<this.animations.length;u++){const p=this.animations[u];a.animations.push(l(e.animations,p))}}if(t){const u=h(e.geometries),p=h(e.materials),f=h(e.textures),m=h(e.images),x=h(e.shapes),v=h(e.skeletons),y=h(e.animations),M=h(e.nodes);u.length>0&&(r.geometries=u),p.length>0&&(r.materials=p),f.length>0&&(r.textures=f),m.length>0&&(r.images=m),x.length>0&&(r.shapes=x),v.length>0&&(r.skeletons=v),y.length>0&&(r.animations=y),M.length>0&&(r.nodes=M)}return r.object=a,r;function h(u){const p=[];for(const f in u){const m=u[f];delete m.metadata,p.push(m)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}pn.DEFAULT_UP=new X(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gi=new X,Xi=new X,Wu=new X,Yi=new X,Vs=new X,Ws=new X,Mm=new X,ju=new X,Xu=new X,Yu=new X,qu=new $t,$u=new $t,Ku=new $t;class vi{constructor(e=new X,t=new X,r=new X){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),gi.subVectors(e,t),a.cross(gi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){gi.subVectors(a,t),Xi.subVectors(r,t),Wu.subVectors(e,t);const h=gi.dot(gi),u=gi.dot(Xi),p=gi.dot(Wu),f=Xi.dot(Xi),m=Xi.dot(Wu),x=h*f-u*u;if(x===0)return l.set(0,0,0),null;const v=1/x,y=(f*p-u*m)*v,M=(h*m-u*p)*v;return l.set(1-y-M,M,y)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,r,a,l,h,u,p){return this.getBarycoord(e,t,r,a,Yi)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(l,Yi.x),p.addScaledVector(h,Yi.y),p.addScaledVector(u,Yi.z),p)}static getInterpolatedAttribute(e,t,r,a,l,h){return qu.setScalar(0),$u.setScalar(0),Ku.setScalar(0),qu.fromBufferAttribute(e,t),$u.fromBufferAttribute(e,r),Ku.fromBufferAttribute(e,a),h.setScalar(0),h.addScaledVector(qu,l.x),h.addScaledVector($u,l.y),h.addScaledVector(Ku,l.z),h}static isFrontFacing(e,t,r,a){return gi.subVectors(r,t),Xi.subVectors(e,t),gi.cross(Xi).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),gi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return vi.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let h,u;Vs.subVectors(a,r),Ws.subVectors(l,r),ju.subVectors(e,r);const p=Vs.dot(ju),f=Ws.dot(ju);if(p<=0&&f<=0)return t.copy(r);Xu.subVectors(e,a);const m=Vs.dot(Xu),x=Ws.dot(Xu);if(m>=0&&x<=m)return t.copy(a);const v=p*x-m*f;if(v<=0&&p>=0&&m<=0)return h=p/(p-m),t.copy(r).addScaledVector(Vs,h);Yu.subVectors(e,l);const y=Vs.dot(Yu),M=Ws.dot(Yu);if(M>=0&&y<=M)return t.copy(l);const E=y*f-p*M;if(E<=0&&f>=0&&M<=0)return u=f/(f-M),t.copy(r).addScaledVector(Ws,u);const S=m*M-y*x;if(S<=0&&x-m>=0&&y-M>=0)return Mm.subVectors(l,a),u=(x-m)/(x-m+(y-M)),t.copy(a).addScaledVector(Mm,u);const g=1/(S+E+v);return h=E*g,u=v*g,t.copy(r).addScaledVector(Vs,h).addScaledVector(Ws,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},Sl={h:0,s:0,l:0};function Zu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ct{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Dt.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=Dt.workingColorSpace){if(e=fd(e,1),t=gt(t,0,1),r=gt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,h=2*r-l;this.r=Zu(h,l,e+1/3),this.g=Zu(h,l,e),this.b=Zu(h,l,e-1/3)}return Dt.toWorkingColorSpace(this,a),this}setStyle(e,t=wn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const h=a[1],u=a[2];switch(h){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],h=l.length;if(h===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(h===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){const r=kg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return Dt.fromWorkingColorSpace(En.copy(this),e),Math.round(gt(En.r*255,0,255))*65536+Math.round(gt(En.g*255,0,255))*256+Math.round(gt(En.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(En.copy(this),t);const r=En.r,a=En.g,l=En.b,h=Math.max(r,a,l),u=Math.min(r,a,l);let p,f;const m=(u+h)/2;if(u===h)p=0,f=0;else{const x=h-u;switch(f=m<=.5?x/(h+u):x/(2-h-u),h){case r:p=(a-l)/x+(a<l?6:0);break;case a:p=(l-r)/x+2;break;case l:p=(r-a)/x+4;break}p/=6}return e.h=p,e.s=f,e.l=m,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=wn){Dt.fromWorkingColorSpace(En.copy(this),e);const t=En.r,r=En.g,a=En.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(Sl);const r=Qa(wr.h,Sl.h,t),a=Qa(wr.s,Sl.s,t),l=Qa(wr.l,Sl.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new Ct;Ct.NAMES=kg;let Ny=0;class io extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=ha(),this.name="",this.type="Material",this.blending=ea,this.side=Lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=_h,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ea&&(r.blending=this.blending),this.side!==Lr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==gh&&(r.blendSrc=this.blendSrc),this.blendDst!==_h&&(r.blendDst=this.blendDst),this.blendEquation!==is&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==ra&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==om&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const h=[];for(const u in l){const p=l[u];delete p.metadata,h.push(p)}return h}if(t){const l=a(e.textures),h=a(e.images);l.length>0&&(r.textures=l),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fg extends io{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=vg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jt=new X,Ml=new ft;class Pi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=lm,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Ml.fromBufferAttribute(this,t),Ml.applyMatrix3(e),this.setXY(t,Ml.x,Ml.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=$s(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Dn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$s(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$s(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$s(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$s(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),r=Dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),r=Dn(r,this.array),a=Dn(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),r=Dn(r,this.array),a=Dn(a,this.array),l=Dn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lm&&(e.usage=this.usage),e}}class Og extends Pi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class zg extends Pi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Wn extends Pi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Iy=0;const si=new Vt,Qu=new pn,js=new X,Kn=new no,$a=new no,un=new X;class Di extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ng(e)?zg:Og)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new pt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,r){return si.makeTranslation(e,t,r),this.applyMatrix4(si),this}scale(e,t,r){return si.makeScale(e,t,r),this.applyMatrix4(si),this}lookAt(e){return Qu.lookAt(e),Qu.updateMatrix(),this.applyMatrix4(Qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const h=e[a];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Wn(r,3))}else{const r=Math.min(e.length,t.count);for(let a=0;a<r;a++){const l=e[a];t.setXYZ(a,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new no);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Kn.setFromBufferAttribute(l),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pd);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const r=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let l=0,h=t.length;l<h;l++){const u=t[l];$a.setFromBufferAttribute(u),this.morphTargetsRelative?(un.addVectors(Kn.min,$a.min),Kn.expandByPoint(un),un.addVectors(Kn.max,$a.max),Kn.expandByPoint(un)):(Kn.expandByPoint($a.min),Kn.expandByPoint($a.max))}Kn.getCenter(r);let a=0;for(let l=0,h=e.count;l<h;l++)un.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(un));if(t)for(let l=0,h=t.length;l<h;l++){const u=t[l],p=this.morphTargetsRelative;for(let f=0,m=u.count;f<m;f++)un.fromBufferAttribute(u,f),p&&(js.fromBufferAttribute(e,f),un.add(js)),a=Math.max(a,r.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pi(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),u=[],p=[];for(let G=0;G<r.count;G++)u[G]=new X,p[G]=new X;const f=new X,m=new X,x=new X,v=new ft,y=new ft,M=new ft,E=new X,S=new X;function g(G,R,C){f.fromBufferAttribute(r,G),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,C),v.fromBufferAttribute(l,G),y.fromBufferAttribute(l,R),M.fromBufferAttribute(l,C),m.sub(f),x.sub(f),y.sub(v),M.sub(v);const z=1/(y.x*M.y-M.x*y.y);isFinite(z)&&(E.copy(m).multiplyScalar(M.y).addScaledVector(x,-y.y).multiplyScalar(z),S.copy(x).multiplyScalar(y.x).addScaledVector(m,-M.x).multiplyScalar(z),u[G].add(E),u[R].add(E),u[C].add(E),p[G].add(S),p[R].add(S),p[C].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let G=0,R=P.length;G<R;++G){const C=P[G],z=C.start,Q=C.count;for(let $=z,re=z+Q;$<re;$+=3)g(e.getX($+0),e.getX($+1),e.getX($+2))}const L=new X,b=new X,O=new X,F=new X;function U(G){O.fromBufferAttribute(a,G),F.copy(O);const R=u[G];L.copy(R),L.sub(O.multiplyScalar(O.dot(R))).normalize(),b.crossVectors(F,R);const z=b.dot(p[G])<0?-1:1;h.setXYZW(G,L.x,L.y,L.z,z)}for(let G=0,R=P.length;G<R;++G){const C=P[G],z=C.start,Q=C.count;for(let $=z,re=z+Q;$<re;$+=3)U(e.getX($+0)),U(e.getX($+1)),U(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Pi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,y=r.count;v<y;v++)r.setXYZ(v,0,0,0);const a=new X,l=new X,h=new X,u=new X,p=new X,f=new X,m=new X,x=new X;if(e)for(let v=0,y=e.count;v<y;v+=3){const M=e.getX(v+0),E=e.getX(v+1),S=e.getX(v+2);a.fromBufferAttribute(t,M),l.fromBufferAttribute(t,E),h.fromBufferAttribute(t,S),m.subVectors(h,l),x.subVectors(a,l),m.cross(x),u.fromBufferAttribute(r,M),p.fromBufferAttribute(r,E),f.fromBufferAttribute(r,S),u.add(m),p.add(m),f.add(m),r.setXYZ(M,u.x,u.y,u.z),r.setXYZ(E,p.x,p.y,p.z),r.setXYZ(S,f.x,f.y,f.z)}else for(let v=0,y=t.count;v<y;v+=3)a.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),h.fromBufferAttribute(t,v+2),m.subVectors(h,l),x.subVectors(a,l),m.cross(x),r.setXYZ(v+0,m.x,m.y,m.z),r.setXYZ(v+1,m.x,m.y,m.z),r.setXYZ(v+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(u,p){const f=u.array,m=u.itemSize,x=u.normalized,v=new f.constructor(p.length*m);let y=0,M=0;for(let E=0,S=p.length;E<S;E++){u.isInterleavedBufferAttribute?y=p[E]*u.data.stride+u.offset:y=p[E]*m;for(let g=0;g<m;g++)v[M++]=f[y++]}return new Pi(v,m,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Di,r=this.index.array,a=this.attributes;for(const u in a){const p=a[u],f=e(p,r);t.setAttribute(u,f)}const l=this.morphAttributes;for(const u in l){const p=[],f=l[u];for(let m=0,x=f.length;m<x;m++){const v=f[m],y=e(v,r);p.push(y)}t.morphAttributes[u]=p}t.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let u=0,p=h.length;u<p;u++){const f=h[u];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const f in p)p[f]!==void 0&&(e[f]=p[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const p in r){const f=r[p];e.data.attributes[p]=f.toJSON(e.data)}const a={};let l=!1;for(const p in this.morphAttributes){const f=this.morphAttributes[p],m=[];for(let x=0,v=f.length;x<v;x++){const y=f[x];m.push(y.toJSON(e.data))}m.length>0&&(a[p]=m,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const f in a){const m=a[f];this.setAttribute(f,m.clone(t))}const l=e.morphAttributes;for(const f in l){const m=[],x=l[f];for(let v=0,y=x.length;v<y;v++)m.push(x[v].clone(t));this.morphAttributes[f]=m}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let f=0,m=h.length;f<m;f++){const x=h[f];this.addGroup(x.start,x.count,x.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Em=new Vt,Zr=new md,El=new pd,Tm=new X,Tl=new X,wl=new X,Cl=new X,Ju=new X,Al=new X,wm=new X,bl=new X;class Xt extends pn{constructor(e=new Di,t=new Fg){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,h=a.length;l<h;l++){const u=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,h=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const u=this.morphTargetInfluences;if(l&&u){Al.set(0,0,0);for(let p=0,f=l.length;p<f;p++){const m=u[p],x=l[p];m!==0&&(Ju.fromBufferAttribute(x,e),h?Al.addScaledVector(Ju,m):Al.addScaledVector(Ju.sub(t),m))}t.add(Al)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),El.copy(r.boundingSphere),El.applyMatrix4(l),Zr.copy(e.ray).recast(e.near),!(El.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(El,Tm)===null||Zr.origin.distanceToSquared(Tm)>(e.far-e.near)**2))&&(Em.copy(l).invert(),Zr.copy(e.ray).applyMatrix4(Em),!(r.boundingBox!==null&&Zr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,r){let a;const l=this.geometry,h=this.material,u=l.index,p=l.attributes.position,f=l.attributes.uv,m=l.attributes.uv1,x=l.attributes.normal,v=l.groups,y=l.drawRange;if(u!==null)if(Array.isArray(h))for(let M=0,E=v.length;M<E;M++){const S=v[M],g=h[S.materialIndex],P=Math.max(S.start,y.start),L=Math.min(u.count,Math.min(S.start+S.count,y.start+y.count));for(let b=P,O=L;b<O;b+=3){const F=u.getX(b),U=u.getX(b+1),G=u.getX(b+2);a=Rl(this,g,e,r,f,m,x,F,U,G),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=S.materialIndex,t.push(a))}}else{const M=Math.max(0,y.start),E=Math.min(u.count,y.start+y.count);for(let S=M,g=E;S<g;S+=3){const P=u.getX(S),L=u.getX(S+1),b=u.getX(S+2);a=Rl(this,h,e,r,f,m,x,P,L,b),a&&(a.faceIndex=Math.floor(S/3),t.push(a))}}else if(p!==void 0)if(Array.isArray(h))for(let M=0,E=v.length;M<E;M++){const S=v[M],g=h[S.materialIndex],P=Math.max(S.start,y.start),L=Math.min(p.count,Math.min(S.start+S.count,y.start+y.count));for(let b=P,O=L;b<O;b+=3){const F=b,U=b+1,G=b+2;a=Rl(this,g,e,r,f,m,x,F,U,G),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=S.materialIndex,t.push(a))}}else{const M=Math.max(0,y.start),E=Math.min(p.count,y.start+y.count);for(let S=M,g=E;S<g;S+=3){const P=S,L=S+1,b=S+2;a=Rl(this,h,e,r,f,m,x,P,L,b),a&&(a.faceIndex=Math.floor(S/3),t.push(a))}}}}function Uy(s,e,t,r,a,l,h,u){let p;if(e.side===Vn?p=r.intersectTriangle(h,l,a,!0,u):p=r.intersectTriangle(a,l,h,e.side===Lr,u),p===null)return null;bl.copy(u),bl.applyMatrix4(s.matrixWorld);const f=t.ray.origin.distanceTo(bl);return f<t.near||f>t.far?null:{distance:f,point:bl.clone(),object:s}}function Rl(s,e,t,r,a,l,h,u,p,f){s.getVertexPosition(u,Tl),s.getVertexPosition(p,wl),s.getVertexPosition(f,Cl);const m=Uy(s,e,t,r,Tl,wl,Cl,wm);if(m){const x=new X;vi.getBarycoord(wm,Tl,wl,Cl,x),a&&(m.uv=vi.getInterpolatedAttribute(a,u,p,f,x,new ft)),l&&(m.uv1=vi.getInterpolatedAttribute(l,u,p,f,x,new ft)),h&&(m.normal=vi.getInterpolatedAttribute(h,u,p,f,x,new X),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const v={a:u,b:p,c:f,normal:new X,materialIndex:0};vi.getNormal(Tl,wl,Cl,v.normal),m.face=v,m.barycoord=x}return m}class bi extends Di{constructor(e=1,t=1,r=1,a=1,l=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:h};const u=this;a=Math.floor(a),l=Math.floor(l),h=Math.floor(h);const p=[],f=[],m=[],x=[];let v=0,y=0;M("z","y","x",-1,-1,r,t,e,h,l,0),M("z","y","x",1,-1,r,t,-e,h,l,1),M("x","z","y",1,1,e,r,t,a,h,2),M("x","z","y",1,-1,e,r,-t,a,h,3),M("x","y","z",1,-1,e,t,r,a,l,4),M("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(p),this.setAttribute("position",new Wn(f,3)),this.setAttribute("normal",new Wn(m,3)),this.setAttribute("uv",new Wn(x,2));function M(E,S,g,P,L,b,O,F,U,G,R){const C=b/U,z=O/G,Q=b/2,$=O/2,re=F/2,se=U+1,ee=G+1;let he=0,H=0;const oe=new X;for(let q=0;q<ee;q++){const N=q*z-$;for(let ie=0;ie<se;ie++){const Ae=ie*C-Q;oe[E]=Ae*P,oe[S]=N*L,oe[g]=re,f.push(oe.x,oe.y,oe.z),oe[E]=0,oe[S]=0,oe[g]=F>0?1:-1,m.push(oe.x,oe.y,oe.z),x.push(ie/U),x.push(1-q/G),he+=1}}for(let q=0;q<G;q++)for(let N=0;N<U;N++){const ie=v+N+se*q,Ae=v+N+se*(q+1),J=v+(N+1)+se*(q+1),fe=v+(N+1)+se*q;p.push(ie,Ae,fe),p.push(Ae,J,fe),H+=6}u.addGroup(y,H,R),y+=H,v+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ua(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function Nn(s){const e={};for(let t=0;t<s.length;t++){const r=ua(s[t]);for(const a in r)e[a]=r[a]}return e}function ky(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Bg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const Fy={clone:ua,merge:Nn};var Oy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dr extends io{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oy,this.fragmentShader=zy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=ky(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const h=this.uniforms[a].value;h&&h.isTexture?t.uniforms[a]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?t.uniforms[a]={type:"c",value:h.getHex()}:h&&h.isVector2?t.uniforms[a]={type:"v2",value:h.toArray()}:h&&h.isVector3?t.uniforms[a]={type:"v3",value:h.toArray()}:h&&h.isVector4?t.uniforms[a]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?t.uniforms[a]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?t.uniforms[a]={type:"m4",value:h.toArray()}:t.uniforms[a]={value:h}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Hg extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cr=new X,Cm=new ft,Am=new ft;class ai extends Hg{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,Am),t.subVectors(Am,Cm)}setViewOffset(e,t,r,a,l,h){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Za*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,f=h.fullHeight;l+=h.offsetX*a/p,t-=h.offsetY*r/f,a*=h.width/p,r*=h.height/f}const u=this.filmOffset;u!==0&&(l+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Xs=-90,Ys=1;class By extends pn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new ai(Xs,Ys,e,t);a.layers=this.layers,this.add(a);const l=new ai(Xs,Ys,e,t);l.layers=this.layers,this.add(l);const h=new ai(Xs,Ys,e,t);h.layers=this.layers,this.add(h);const u=new ai(Xs,Ys,e,t);u.layers=this.layers,this.add(u);const p=new ai(Xs,Ys,e,t);p.layers=this.layers,this.add(p);const f=new ai(Xs,Ys,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,h,u,p]=t;for(const f of t)this.remove(f);if(e===Zi)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Xl)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,h,u,p,f,m]=this.children,x=e.getRenderTarget(),v=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,h),e.setRenderTarget(r,2,a),e.render(t,u),e.setRenderTarget(r,3,a),e.render(t,p),e.setRenderTarget(r,4,a),e.render(t,f),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,a),e.render(t,m),e.setRenderTarget(x,v,y),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Gg extends In{constructor(e,t,r,a,l,h,u,p,f,m){e=e!==void 0?e:[],t=t!==void 0?t:sa,super(e,t,r,a,l,h,u,p,f,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hy extends ls{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new Gg(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ri}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new bi(5,5,5),l=new Dr({name:"CubemapFromEquirect",uniforms:ua(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Vn,blending:Rr});l.uniforms.tEquirect.value=t;const h=new Xt(a,l),u=t.minFilter;return t.minFilter===as&&(t.minFilter=Ri),new By(1,10,this).update(e,h),t.minFilter=u,h.geometry.dispose(),h.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(t,r,a);e.setRenderTarget(l)}}class _d{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new Ct(e),this.near=t,this.far=r}clone(){return new _d(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gy extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const eh=new X,Vy=new X,Wy=new pt;class Ar{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=eh.subVectors(r,t).cross(Vy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(eh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Wy.getNormalMatrix(e),a=this.coplanarPoint(eh).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qr=new pd,Pl=new X;class vd{constructor(e=new Ar,t=new Ar,r=new Ar,a=new Ar,l=new Ar,h=new Ar){this.planes=[e,t,r,a,l,h]}set(e,t,r,a,l,h){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(r),u[3].copy(a),u[4].copy(l),u[5].copy(h),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Zi){const r=this.planes,a=e.elements,l=a[0],h=a[1],u=a[2],p=a[3],f=a[4],m=a[5],x=a[6],v=a[7],y=a[8],M=a[9],E=a[10],S=a[11],g=a[12],P=a[13],L=a[14],b=a[15];if(r[0].setComponents(p-l,v-f,S-y,b-g).normalize(),r[1].setComponents(p+l,v+f,S+y,b+g).normalize(),r[2].setComponents(p+h,v+m,S+M,b+P).normalize(),r[3].setComponents(p-h,v-m,S-M,b-P).normalize(),r[4].setComponents(p-u,v-x,S-E,b-L).normalize(),t===Zi)r[5].setComponents(p+u,v+x,S+E,b+L).normalize();else if(t===Xl)r[5].setComponents(u,x,E,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){return Qr.center.set(0,0,0),Qr.radius=.7071067811865476,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(Pl.x=a.normal.x>0?e.max.x:e.min.x,Pl.y=a.normal.y>0?e.max.y:e.min.y,Pl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class br extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class ed extends In{constructor(e,t,r,a,l,h,u,p,f){super(e,t,r,a,l,h,u,p,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vg extends In{constructor(e,t,r,a,l,h,u,p,f,m=na){if(m!==na&&m!==la)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===na&&(r=os),r===void 0&&m===la&&(r=oa),super(null,a,l,h,u,p,m,r,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:Si,this.minFilter=p!==void 0?p:Si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class jy{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,a=this.getPoint(0),l=0;t.push(0);for(let h=1;h<=e;h++)r=this.getPoint(h/e),l+=r.distanceTo(a),t.push(l),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let a=0;const l=r.length;let h;t?h=t:h=e*r[l-1];let u=0,p=l-1,f;for(;u<=p;)if(a=Math.floor(u+(p-u)/2),f=r[a]-h,f<0)u=a+1;else if(f>0)p=a-1;else{p=a;break}if(a=p,r[a]===h)return a/(l-1);const m=r[a],v=r[a+1]-m,y=(h-m)/v;return(a+y)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const h=this.getPoint(a),u=this.getPoint(l),p=t||(h.isVector2?new ft:new X);return p.copy(u).sub(h).normalize(),p}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new X,a=[],l=[],h=[],u=new X,p=new Vt;for(let y=0;y<=e;y++){const M=y/e;a[y]=this.getTangentAt(M,new X)}l[0]=new X,h[0]=new X;let f=Number.MAX_VALUE;const m=Math.abs(a[0].x),x=Math.abs(a[0].y),v=Math.abs(a[0].z);m<=f&&(f=m,r.set(1,0,0)),x<=f&&(f=x,r.set(0,1,0)),v<=f&&r.set(0,0,1),u.crossVectors(a[0],r).normalize(),l[0].crossVectors(a[0],u),h[0].crossVectors(a[0],l[0]);for(let y=1;y<=e;y++){if(l[y]=l[y-1].clone(),h[y]=h[y-1].clone(),u.crossVectors(a[y-1],a[y]),u.length()>Number.EPSILON){u.normalize();const M=Math.acos(gt(a[y-1].dot(a[y]),-1,1));l[y].applyMatrix4(p.makeRotationAxis(u,M))}h[y].crossVectors(a[y],l[y])}if(t===!0){let y=Math.acos(gt(l[0].dot(l[e]),-1,1));y/=e,a[0].dot(u.crossVectors(l[0],l[e]))>0&&(y=-y);for(let M=1;M<=e;M++)l[M].applyMatrix4(p.makeRotationAxis(a[M],y*M)),h[M].crossVectors(a[M],l[M])}return{tangents:a,normals:l,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function yd(){let s=0,e=0,t=0,r=0;function a(l,h,u,p){s=l,e=u,t=-3*l+3*h-2*u-p,r=2*l-2*h+u+p}return{initCatmullRom:function(l,h,u,p,f){a(h,u,f*(u-l),f*(p-h))},initNonuniformCatmullRom:function(l,h,u,p,f,m,x){let v=(h-l)/f-(u-l)/(f+m)+(u-h)/m,y=(u-h)/m-(p-h)/(m+x)+(p-u)/x;v*=m,y*=m,a(h,u,v,y)},calc:function(l){const h=l*l,u=h*l;return s+e*l+t*h+r*u}}}const Ll=new X,th=new yd,nh=new yd,ih=new yd;class Xy extends jy{constructor(e=[],t=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=a}getPoint(e,t=new X){const r=t,a=this.points,l=a.length,h=(l-(this.closed?0:1))*e;let u=Math.floor(h),p=h-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/l)+1)*l:p===0&&u===l-1&&(u=l-2,p=1);let f,m;this.closed||u>0?f=a[(u-1)%l]:(Ll.subVectors(a[0],a[1]).add(a[0]),f=Ll);const x=a[u%l],v=a[(u+1)%l];if(this.closed||u+2<l?m=a[(u+2)%l]:(Ll.subVectors(a[l-1],a[l-2]).add(a[l-1]),m=Ll),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let M=Math.pow(f.distanceToSquared(x),y),E=Math.pow(x.distanceToSquared(v),y),S=Math.pow(v.distanceToSquared(m),y);E<1e-4&&(E=1),M<1e-4&&(M=E),S<1e-4&&(S=E),th.initNonuniformCatmullRom(f.x,x.x,v.x,m.x,M,E,S),nh.initNonuniformCatmullRom(f.y,x.y,v.y,m.y,M,E,S),ih.initNonuniformCatmullRom(f.z,x.z,v.z,m.z,M,E,S)}else this.curveType==="catmullrom"&&(th.initCatmullRom(f.x,x.x,v.x,m.x,this.tension),nh.initCatmullRom(f.y,x.y,v.y,m.y,this.tension),ih.initCatmullRom(f.z,x.z,v.z,m.z,this.tension));return r.set(th.calc(p),nh.calc(p),ih.calc(p)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new X().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class xd extends Di{constructor(e=1,t=1,r=1,a=32,l=1,h=!1,u=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:h,thetaStart:u,thetaLength:p};const f=this;a=Math.floor(a),l=Math.floor(l);const m=[],x=[],v=[],y=[];let M=0;const E=[],S=r/2;let g=0;P(),h===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(m),this.setAttribute("position",new Wn(x,3)),this.setAttribute("normal",new Wn(v,3)),this.setAttribute("uv",new Wn(y,2));function P(){const b=new X,O=new X;let F=0;const U=(t-e)/r;for(let G=0;G<=l;G++){const R=[],C=G/l,z=C*(t-e)+e;for(let Q=0;Q<=a;Q++){const $=Q/a,re=$*p+u,se=Math.sin(re),ee=Math.cos(re);O.x=z*se,O.y=-C*r+S,O.z=z*ee,x.push(O.x,O.y,O.z),b.set(se,U,ee).normalize(),v.push(b.x,b.y,b.z),y.push($,1-C),R.push(M++)}E.push(R)}for(let G=0;G<a;G++)for(let R=0;R<l;R++){const C=E[R][G],z=E[R+1][G],Q=E[R+1][G+1],$=E[R][G+1];(e>0||R!==0)&&(m.push(C,z,$),F+=3),(t>0||R!==l-1)&&(m.push(z,Q,$),F+=3)}f.addGroup(g,F,0),g+=F}function L(b){const O=M,F=new ft,U=new X;let G=0;const R=b===!0?e:t,C=b===!0?1:-1;for(let Q=1;Q<=a;Q++)x.push(0,S*C,0),v.push(0,C,0),y.push(.5,.5),M++;const z=M;for(let Q=0;Q<=a;Q++){const re=Q/a*p+u,se=Math.cos(re),ee=Math.sin(re);U.x=R*ee,U.y=S*C,U.z=R*se,x.push(U.x,U.y,U.z),v.push(0,C,0),F.x=se*.5+.5,F.y=ee*.5*C+.5,y.push(F.x,F.y),M++}for(let Q=0;Q<a;Q++){const $=O+Q,re=z+Q;b===!0?m.push(re,re+1,$):m.push(re+1,re,$),G+=3}f.addGroup(g,G,b===!0?1:2),g+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xd(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class da extends Di{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,h=t/2,u=Math.floor(r),p=Math.floor(a),f=u+1,m=p+1,x=e/u,v=t/p,y=[],M=[],E=[],S=[];for(let g=0;g<m;g++){const P=g*v-h;for(let L=0;L<f;L++){const b=L*x-l;M.push(b,-P,0),E.push(0,0,1),S.push(L/u),S.push(1-g/p)}}for(let g=0;g<p;g++)for(let P=0;P<u;P++){const L=P+f*g,b=P+f*(g+1),O=P+1+f*(g+1),F=P+1+f*g;y.push(L,b,F),y.push(b,O,F)}this.setIndex(y),this.setAttribute("position",new Wn(M,3)),this.setAttribute("normal",new Wn(E,3)),this.setAttribute("uv",new Wn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zn extends io{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lg,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yy extends io{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qy extends io{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Wg extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class $y extends Wg{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const rh=new Vt,bm=new X,Rm=new X;class Ky{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vd,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(bm),Rm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rm),t.updateMatrixWorld(),rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rh),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class jg extends Hg{constructor(e=-1,t=1,r=1,a=-1,l=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=h,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,h=r+e,u=a+t,p=a-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=f*this.view.offsetX,h=l+f*this.view.width,u-=m*this.view.offsetY,p=u-m*this.view.height}this.projectionMatrix.makeOrthographic(l,h,u,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Zy extends Ky{constructor(){super(new jg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sh extends Wg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Zy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Qy extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Pm=new Vt;class Jy{constructor(e,t,r=0,a=1/0){this.ray=new md(e,t),this.near=r,this.far=a,this.camera=null,this.layers=new gd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pm),this}intersectObject(e,t=!0,r=[]){return td(e,this,r,t),r.sort(Lm),r}intersectObjects(e,t=!0,r=[]){for(let a=0,l=e.length;a<l;a++)td(e[a],this,r,t);return r.sort(Lm),r}}function Lm(s,e){return s.distance-e.distance}function td(s,e,t,r){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(a=!1),a===!0&&r===!0){const l=s.children;for(let h=0,u=l.length;h<u;h++)td(l[h],e,t,!0)}}class Dm{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=gt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(gt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ex extends us{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Nm(s,e,t,r){const a=tx(r);switch(t){case Tg:return s*e;case Cg:return s*e;case Ag:return s*e*2;case bg:return s*e/a.components*a.byteLength;case ud:return s*e/a.components*a.byteLength;case Rg:return s*e*2/a.components*a.byteLength;case hd:return s*e*2/a.components*a.byteLength;case wg:return s*e*3/a.components*a.byteLength;case xi:return s*e*4/a.components*a.byteLength;case dd:return s*e*4/a.components*a.byteLength;case zl:case Bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hl:case Gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rh:case Lh:return Math.max(s,16)*Math.max(e,8)/4;case bh:case Ph:return Math.max(s,8)*Math.max(e,8)/2;case Dh:case Nh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ih:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Uh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case jh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Xh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Yh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case qh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Vl:case $h:case Kh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Pg:case Zh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Qh:case Jh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tx(s){switch(s){case Ji:case Sg:return{byteLength:1,components:1};case Ja:case Mg:case to:return{byteLength:2,components:1};case ld:case cd:return{byteLength:2,components:4};case os:case od:case Ki:return{byteLength:4,components:1};case Eg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ad}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ad);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xg(){let s=null,e=!1,t=null,r=null;function a(l,h){t(l,h),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function nx(s){const e=new WeakMap;function t(u,p){const f=u.array,m=u.usage,x=f.byteLength,v=s.createBuffer();s.bindBuffer(p,v),s.bufferData(p,f,m),u.onUploadCallback();let y;if(f instanceof Float32Array)y=s.FLOAT;else if(f instanceof Uint16Array)u.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=s.SHORT;else if(f instanceof Uint32Array)y=s.UNSIGNED_INT;else if(f instanceof Int32Array)y=s.INT;else if(f instanceof Int8Array)y=s.BYTE;else if(f instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:v,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:x}}function r(u,p,f){const m=p.array,x=p.updateRanges;if(s.bindBuffer(f,u),x.length===0)s.bufferSubData(f,0,m);else{x.sort((y,M)=>y.start-M.start);let v=0;for(let y=1;y<x.length;y++){const M=x[v],E=x[y];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++v,x[v]=E)}x.length=v+1;for(let y=0,M=x.length;y<M;y++){const E=x[y];s.bufferSubData(f,E.start*m.BYTES_PER_ELEMENT,m,E.start,E.count)}p.clearUpdateRanges()}p.onUploadCallback()}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);const p=e.get(u);p&&(s.deleteBuffer(p.buffer),e.delete(u))}function h(u,p){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const m=e.get(u);(!m||m.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const f=e.get(u);if(f===void 0)e.set(u,t(u,p));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,u,p),f.version=u.version}}return{get:a,remove:l,update:h}}var ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rx=`#ifdef USE_ALPHAHASH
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
#endif`,sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cx=`#ifdef USE_AOMAP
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
#endif`,ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hx=`#ifdef USE_BATCHING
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
#endif`,dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gx=`#ifdef USE_IRIDESCENCE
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cx=`#define PI 3.141592653589793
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
} // validated`,Ax=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bx=`vec3 transformedNormal = objectNormal;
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
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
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
}`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qx=`uniform bool receiveShadow;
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
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eS=`PhysicalMaterial material;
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
#endif`,tS=`struct PhysicalMaterial {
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
}`,nS=`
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
#endif`,iS=`#if defined( RE_IndirectDiffuse )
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
#endif`,rS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,aS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dS=`#if defined( USE_POINTS_UV )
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
#endif`,fS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_S=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vS=`#ifdef USE_MORPHTARGETS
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
#endif`,yS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,SS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,MS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ES=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wS=`#ifdef USE_NORMALMAP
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
#endif`,CS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,AS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,RS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,PS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,LS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,DS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,NS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,US=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,HS=`float getShadowMask() {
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
}`,GS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VS=`#ifdef USE_SKINNING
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
#endif`,WS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jS=`#ifdef USE_SKINNING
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
#endif`,XS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$S=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,KS=`#ifdef USE_TRANSMISSION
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
#endif`,ZS=`#ifdef USE_TRANSMISSION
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
#endif`,QS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iM=`uniform sampler2D t2D;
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
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`#include <common>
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
}`,cM=`#if DEPTH_PACKING == 3200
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
}`,uM=`#define DISTANCE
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
}`,hM=`#define DISTANCE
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
}`,dM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pM=`uniform float scale;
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
}`,mM=`uniform vec3 diffuse;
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
}`,gM=`#include <common>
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
}`,_M=`uniform vec3 diffuse;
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
}`,vM=`#define LAMBERT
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
}`,yM=`#define LAMBERT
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
}`,xM=`#define MATCAP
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
}`,SM=`#define MATCAP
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
}`,MM=`#define NORMAL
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
}`,EM=`#define NORMAL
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
}`,TM=`#define PHONG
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
}`,wM=`#define PHONG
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
}`,CM=`#define STANDARD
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
}`,AM=`#define STANDARD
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
}`,bM=`#define TOON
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
}`,RM=`#define TOON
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
}`,PM=`uniform float size;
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
}`,LM=`uniform vec3 diffuse;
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
}`,DM=`#include <common>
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
}`,NM=`uniform vec3 color;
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
}`,IM=`uniform float rotation;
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
}`,UM=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:ix,alphahash_pars_fragment:rx,alphamap_fragment:sx,alphamap_pars_fragment:ax,alphatest_fragment:ox,alphatest_pars_fragment:lx,aomap_fragment:cx,aomap_pars_fragment:ux,batching_pars_vertex:hx,batching_vertex:dx,begin_vertex:fx,beginnormal_vertex:px,bsdfs:mx,iridescence_fragment:gx,bumpmap_pars_fragment:_x,clipping_planes_fragment:vx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:xx,clipping_planes_vertex:Sx,color_fragment:Mx,color_pars_fragment:Ex,color_pars_vertex:Tx,color_vertex:wx,common:Cx,cube_uv_reflection_fragment:Ax,defaultnormal_vertex:bx,displacementmap_pars_vertex:Rx,displacementmap_vertex:Px,emissivemap_fragment:Lx,emissivemap_pars_fragment:Dx,colorspace_fragment:Nx,colorspace_pars_fragment:Ix,envmap_fragment:Ux,envmap_common_pars_fragment:kx,envmap_pars_fragment:Fx,envmap_pars_vertex:Ox,envmap_physical_pars_fragment:$x,envmap_vertex:zx,fog_vertex:Bx,fog_pars_vertex:Hx,fog_fragment:Gx,fog_pars_fragment:Vx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:jx,lights_lambert_fragment:Xx,lights_lambert_pars_fragment:Yx,lights_pars_begin:qx,lights_toon_fragment:Kx,lights_toon_pars_fragment:Zx,lights_phong_fragment:Qx,lights_phong_pars_fragment:Jx,lights_physical_fragment:eS,lights_physical_pars_fragment:tS,lights_fragment_begin:nS,lights_fragment_maps:iS,lights_fragment_end:rS,logdepthbuf_fragment:sS,logdepthbuf_pars_fragment:aS,logdepthbuf_pars_vertex:oS,logdepthbuf_vertex:lS,map_fragment:cS,map_pars_fragment:uS,map_particle_fragment:hS,map_particle_pars_fragment:dS,metalnessmap_fragment:fS,metalnessmap_pars_fragment:pS,morphinstance_vertex:mS,morphcolor_vertex:gS,morphnormal_vertex:_S,morphtarget_pars_vertex:vS,morphtarget_vertex:yS,normal_fragment_begin:xS,normal_fragment_maps:SS,normal_pars_fragment:MS,normal_pars_vertex:ES,normal_vertex:TS,normalmap_pars_fragment:wS,clearcoat_normal_fragment_begin:CS,clearcoat_normal_fragment_maps:AS,clearcoat_pars_fragment:bS,iridescence_pars_fragment:RS,opaque_fragment:PS,packing:LS,premultiplied_alpha_fragment:DS,project_vertex:NS,dithering_fragment:IS,dithering_pars_fragment:US,roughnessmap_fragment:kS,roughnessmap_pars_fragment:FS,shadowmap_pars_fragment:OS,shadowmap_pars_vertex:zS,shadowmap_vertex:BS,shadowmask_pars_fragment:HS,skinbase_vertex:GS,skinning_pars_vertex:VS,skinning_vertex:WS,skinnormal_vertex:jS,specularmap_fragment:XS,specularmap_pars_fragment:YS,tonemapping_fragment:qS,tonemapping_pars_fragment:$S,transmission_fragment:KS,transmission_pars_fragment:ZS,uv_pars_fragment:QS,uv_pars_vertex:JS,uv_vertex:eM,worldpos_vertex:tM,background_vert:nM,background_frag:iM,backgroundCube_vert:rM,backgroundCube_frag:sM,cube_vert:aM,cube_frag:oM,depth_vert:lM,depth_frag:cM,distanceRGBA_vert:uM,distanceRGBA_frag:hM,equirect_vert:dM,equirect_frag:fM,linedashed_vert:pM,linedashed_frag:mM,meshbasic_vert:gM,meshbasic_frag:_M,meshlambert_vert:vM,meshlambert_frag:yM,meshmatcap_vert:xM,meshmatcap_frag:SM,meshnormal_vert:MM,meshnormal_frag:EM,meshphong_vert:TM,meshphong_frag:wM,meshphysical_vert:CM,meshphysical_frag:AM,meshtoon_vert:bM,meshtoon_frag:RM,points_vert:PM,points_frag:LM,shadow_vert:DM,shadow_frag:NM,sprite_vert:IM,sprite_frag:UM},Pe={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Ai={basic:{uniforms:Nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ct(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Nn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Nn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ct(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Nn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Nn([Pe.points,Pe.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Nn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Nn([Pe.common,Pe.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Nn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Nn([Pe.sprite,Pe.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:Nn([Pe.common,Pe.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:Nn([Pe.lights,Pe.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Ai.physical={uniforms:Nn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const Dl={r:0,b:0,g:0},Jr=new Li,kM=new Vt;function FM(s,e,t,r,a,l,h){const u=new Ct(0);let p=l===!0?0:1,f,m,x=null,v=0,y=null;function M(L){let b=L.isScene===!0?L.background:null;return b&&b.isTexture&&(b=(L.backgroundBlurriness>0?t:e).get(b)),b}function E(L){let b=!1;const O=M(L);O===null?g(u,p):O&&O.isColor&&(g(O,1),b=!0);const F=s.xr.getEnvironmentBlendMode();F==="additive"?r.buffers.color.setClear(0,0,0,1,h):F==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(s.autoClear||b)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(L,b){const O=M(b);O&&(O.isCubeTexture||O.mapping===ql)?(m===void 0&&(m=new Xt(new bi(1,1,1),new Dr({name:"BackgroundCubeMaterial",uniforms:ua(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(F,U,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),Jr.copy(b.backgroundRotation),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),m.material.uniforms.envMap.value=O,m.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(kM.makeRotationFromEuler(Jr)),m.material.toneMapped=Dt.getTransfer(O.colorSpace)!==Ut,(x!==O||v!==O.version||y!==s.toneMapping)&&(m.material.needsUpdate=!0,x=O,v=O.version,y=s.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null)):O&&O.isTexture&&(f===void 0&&(f=new Xt(new da(2,2),new Dr({name:"BackgroundMaterial",uniforms:ua(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(f)),f.material.uniforms.t2D.value=O,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.toneMapped=Dt.getTransfer(O.colorSpace)!==Ut,O.matrixAutoUpdate===!0&&O.updateMatrix(),f.material.uniforms.uvTransform.value.copy(O.matrix),(x!==O||v!==O.version||y!==s.toneMapping)&&(f.material.needsUpdate=!0,x=O,v=O.version,y=s.toneMapping),f.layers.enableAll(),L.unshift(f,f.geometry,f.material,0,0,null))}function g(L,b){L.getRGB(Dl,Bg(s)),r.buffers.color.setClear(Dl.r,Dl.g,Dl.b,b,h)}function P(){m!==void 0&&(m.geometry.dispose(),m.material.dispose()),f!==void 0&&(f.geometry.dispose(),f.material.dispose())}return{getClearColor:function(){return u},setClearColor:function(L,b=1){u.set(L),p=b,g(u,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,g(u,p)},render:E,addToRenderList:S,dispose:P}}function OM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=v(null);let l=a,h=!1;function u(C,z,Q,$,re){let se=!1;const ee=x($,Q,z);l!==ee&&(l=ee,f(l.object)),se=y(C,$,Q,re),se&&M(C,$,Q,re),re!==null&&e.update(re,s.ELEMENT_ARRAY_BUFFER),(se||h)&&(h=!1,b(C,z,Q,$),re!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function p(){return s.createVertexArray()}function f(C){return s.bindVertexArray(C)}function m(C){return s.deleteVertexArray(C)}function x(C,z,Q){const $=Q.wireframe===!0;let re=r[C.id];re===void 0&&(re={},r[C.id]=re);let se=re[z.id];se===void 0&&(se={},re[z.id]=se);let ee=se[$];return ee===void 0&&(ee=v(p()),se[$]=ee),ee}function v(C){const z=[],Q=[],$=[];for(let re=0;re<t;re++)z[re]=0,Q[re]=0,$[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Q,attributeDivisors:$,object:C,attributes:{},index:null}}function y(C,z,Q,$){const re=l.attributes,se=z.attributes;let ee=0;const he=Q.getAttributes();for(const H in he)if(he[H].location>=0){const q=re[H];let N=se[H];if(N===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(N=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(N=C.instanceColor)),q===void 0||q.attribute!==N||N&&q.data!==N.data)return!0;ee++}return l.attributesNum!==ee||l.index!==$}function M(C,z,Q,$){const re={},se=z.attributes;let ee=0;const he=Q.getAttributes();for(const H in he)if(he[H].location>=0){let q=se[H];q===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));const N={};N.attribute=q,q&&q.data&&(N.data=q.data),re[H]=N,ee++}l.attributes=re,l.attributesNum=ee,l.index=$}function E(){const C=l.newAttributes;for(let z=0,Q=C.length;z<Q;z++)C[z]=0}function S(C){g(C,0)}function g(C,z){const Q=l.newAttributes,$=l.enabledAttributes,re=l.attributeDivisors;Q[C]=1,$[C]===0&&(s.enableVertexAttribArray(C),$[C]=1),re[C]!==z&&(s.vertexAttribDivisor(C,z),re[C]=z)}function P(){const C=l.newAttributes,z=l.enabledAttributes;for(let Q=0,$=z.length;Q<$;Q++)z[Q]!==C[Q]&&(s.disableVertexAttribArray(Q),z[Q]=0)}function L(C,z,Q,$,re,se,ee){ee===!0?s.vertexAttribIPointer(C,z,Q,re,se):s.vertexAttribPointer(C,z,Q,$,re,se)}function b(C,z,Q,$){E();const re=$.attributes,se=Q.getAttributes(),ee=z.defaultAttributeValues;for(const he in se){const H=se[he];if(H.location>=0){let oe=re[he];if(oe===void 0&&(he==="instanceMatrix"&&C.instanceMatrix&&(oe=C.instanceMatrix),he==="instanceColor"&&C.instanceColor&&(oe=C.instanceColor)),oe!==void 0){const q=oe.normalized,N=oe.itemSize,ie=e.get(oe);if(ie===void 0)continue;const Ae=ie.buffer,J=ie.type,fe=ie.bytesPerElement,xe=J===s.INT||J===s.UNSIGNED_INT||oe.gpuType===od;if(oe.isInterleavedBufferAttribute){const _e=oe.data,we=_e.stride,Le=oe.offset;if(_e.isInstancedInterleavedBuffer){for(let Ke=0;Ke<H.locationSize;Ke++)g(H.location+Ke,_e.meshPerAttribute);C.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ke=0;Ke<H.locationSize;Ke++)S(H.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,Ae);for(let Ke=0;Ke<H.locationSize;Ke++)L(H.location+Ke,N/H.locationSize,J,q,we*fe,(Le+N/H.locationSize*Ke)*fe,xe)}else{if(oe.isInstancedBufferAttribute){for(let _e=0;_e<H.locationSize;_e++)g(H.location+_e,oe.meshPerAttribute);C.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let _e=0;_e<H.locationSize;_e++)S(H.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Ae);for(let _e=0;_e<H.locationSize;_e++)L(H.location+_e,N/H.locationSize,J,q,N*fe,N/H.locationSize*_e*fe,xe)}}else if(ee!==void 0){const q=ee[he];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(H.location,q);break;case 3:s.vertexAttrib3fv(H.location,q);break;case 4:s.vertexAttrib4fv(H.location,q);break;default:s.vertexAttrib1fv(H.location,q)}}}}P()}function O(){G();for(const C in r){const z=r[C];for(const Q in z){const $=z[Q];for(const re in $)m($[re].object),delete $[re];delete z[Q]}delete r[C]}}function F(C){if(r[C.id]===void 0)return;const z=r[C.id];for(const Q in z){const $=z[Q];for(const re in $)m($[re].object),delete $[re];delete z[Q]}delete r[C.id]}function U(C){for(const z in r){const Q=r[z];if(Q[C.id]===void 0)continue;const $=Q[C.id];for(const re in $)m($[re].object),delete $[re];delete Q[C.id]}}function G(){R(),h=!0,l!==a&&(l=a,f(l.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:u,reset:G,resetDefaultState:R,dispose:O,releaseStatesOfGeometry:F,releaseStatesOfProgram:U,initAttributes:E,enableAttribute:S,disableUnusedAttributes:P}}function zM(s,e,t){let r;function a(f){r=f}function l(f,m){s.drawArrays(r,f,m),t.update(m,r,1)}function h(f,m,x){x!==0&&(s.drawArraysInstanced(r,f,m,x),t.update(m,r,x))}function u(f,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,m,0,x);let y=0;for(let M=0;M<x;M++)y+=m[M];t.update(y,r,1)}function p(f,m,x,v){if(x===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let M=0;M<f.length;M++)h(f[M],m[M],v[M]);else{y.multiDrawArraysInstancedWEBGL(r,f,0,m,0,v,0,x);let M=0;for(let E=0;E<x;E++)M+=m[E]*v[E];t.update(M,r,1)}}this.setMode=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function BM(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function h(U){return!(U!==xi&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(U){const G=U===to&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Ji&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Ki&&!G)}function p(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const m=p(f);m!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",m,"instead."),f=m);const x=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),O=M>0,F=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:u,precision:f,logarithmicDepthBuffer:x,reverseDepthBuffer:v,maxTextures:y,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:S,maxAttributes:g,maxVertexUniforms:P,maxVaryings:L,maxFragmentUniforms:b,vertexTextures:O,maxSamples:F}}function HM(s){const e=this;let t=null,r=0,a=!1,l=!1;const h=new Ar,u=new pt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(x,v){const y=x.length!==0||v||r!==0||a;return a=v,r=x.length,y},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,v){t=m(x,v,0)},this.setState=function(x,v,y){const M=x.clippingPlanes,E=x.clipIntersection,S=x.clipShadows,g=s.get(x);if(!a||M===null||M.length===0||l&&!S)l?m(null):f();else{const P=l?0:r,L=P*4;let b=g.clippingState||null;p.value=b,b=m(M,v,L,y);for(let O=0;O!==L;++O)b[O]=t[O];g.clippingState=b,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=P}};function f(){p.value!==t&&(p.value=t,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(x,v,y,M){const E=x!==null?x.length:0;let S=null;if(E!==0){if(S=p.value,M!==!0||S===null){const g=y+E*4,P=v.matrixWorldInverse;u.getNormalMatrix(P),(S===null||S.length<g)&&(S=new Float32Array(g));for(let L=0,b=y;L!==E;++L,b+=4)h.copy(x[L]).applyMatrix4(P,u),h.normal.toArray(S,b),S[b+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}function GM(s){let e=new WeakMap;function t(h,u){return u===wh?h.mapping=sa:u===Ch&&(h.mapping=aa),h}function r(h){if(h&&h.isTexture){const u=h.mapping;if(u===wh||u===Ch)if(e.has(h)){const p=e.get(h).texture;return t(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const f=new Hy(p.height);return f.fromEquirectangularTexture(s,h),e.set(h,f),h.addEventListener("dispose",a),t(f.texture,h.mapping)}else return null}}return h}function a(h){const u=h.target;u.removeEventListener("dispose",a);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}const Qs=4,Im=[.125,.215,.35,.446,.526,.582],rs=20,ah=new jg,Um=new Ct;let oh=null,lh=0,ch=0,uh=!1;const ns=(1+Math.sqrt(5))/2,qs=1/ns,km=[new X(-ns,qs,0),new X(ns,qs,0),new X(-qs,0,ns),new X(qs,0,ns),new X(0,ns,-qs),new X(0,ns,qs),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class Fm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){oh=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oh,lh,ch),this._renderer.xr.enabled=uh,e.scissorTest=!1,Nl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sa||e.mapping===aa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oh=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:to,format:xi,colorSpace:ca,depthBuffer:!1},a=Om(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Om(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=VM(l)),this._blurMaterial=WM(l,e,t)}return a}_compileMaterial(e){const t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,ah)}_sceneToCubeUV(e,t,r,a){const u=new ai(90,1,t,r),p=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,v=m.toneMapping;m.getClearColor(Um),m.toneMapping=Pr,m.autoClear=!1;const y=new Fg({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),M=new Xt(new bi,y);let E=!1;const S=e.background;S?S.isColor&&(y.color.copy(S),e.background=null,E=!0):(y.color.copy(Um),E=!0);for(let g=0;g<6;g++){const P=g%3;P===0?(u.up.set(0,p[g],0),u.lookAt(f[g],0,0)):P===1?(u.up.set(0,0,p[g]),u.lookAt(0,f[g],0)):(u.up.set(0,p[g],0),u.lookAt(0,0,f[g]));const L=this._cubeSize;Nl(a,P*L,g>2?L:0,L,L),m.setRenderTarget(a),E&&m.render(M,u),m.render(e,u)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=v,m.autoClear=x,e.background=S}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===sa||e.mapping===aa;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zm());const l=a?this._cubemapMaterial:this._equirectMaterial,h=new Xt(this._lodPlanes[0],l),u=l.uniforms;u.envMap.value=e;const p=this._cubeSize;Nl(t,0,0,3*p,2*p),r.setRenderTarget(t),r.render(h,ah)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const h=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),u=km[(a-l-1)%km.length];this._blur(e,l-1,l,h,u)}t.autoClear=r}_blur(e,t,r,a,l){const h=this._pingPongRenderTarget;this._halfBlur(e,h,t,r,a,"latitudinal",l),this._halfBlur(h,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,h,u){const p=this._renderer,f=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,x=new Xt(this._lodPlanes[a],f),v=f.uniforms,y=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*y):2*Math.PI/(2*rs-1),E=l/M,S=isFinite(l)?1+Math.floor(m*E):rs;S>rs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${rs}`);const g=[];let P=0;for(let U=0;U<rs;++U){const G=U/E,R=Math.exp(-G*G/2);g.push(R),U===0?P+=R:U<S&&(P+=2*R)}for(let U=0;U<g.length;U++)g[U]=g[U]/P;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=g,v.latitudinal.value=h==="latitudinal",u&&(v.poleAxis.value=u);const{_lodMax:L}=this;v.dTheta.value=M,v.mipInt.value=L-r;const b=this._sizeLods[a],O=3*b*(a>L-Qs?a-L+Qs:0),F=4*(this._cubeSize-b);Nl(t,O,F,3*b,2*b),p.setRenderTarget(t),p.render(x,ah)}}function VM(s){const e=[],t=[],r=[];let a=s;const l=s-Qs+1+Im.length;for(let h=0;h<l;h++){const u=Math.pow(2,a);t.push(u);let p=1/u;h>s-Qs?p=Im[h-s+Qs-1]:h===0&&(p=0),r.push(p);const f=1/(u-2),m=-f,x=1+f,v=[m,m,x,m,x,x,m,m,x,x,m,x],y=6,M=6,E=3,S=2,g=1,P=new Float32Array(E*M*y),L=new Float32Array(S*M*y),b=new Float32Array(g*M*y);for(let F=0;F<y;F++){const U=F%3*2/3-1,G=F>2?0:-1,R=[U,G,0,U+2/3,G,0,U+2/3,G+1,0,U,G,0,U+2/3,G+1,0,U,G+1,0];P.set(R,E*M*F),L.set(v,S*M*F);const C=[F,F,F,F,F,F];b.set(C,g*M*F)}const O=new Di;O.setAttribute("position",new Pi(P,E)),O.setAttribute("uv",new Pi(L,S)),O.setAttribute("faceIndex",new Pi(b,g)),e.push(O),a>Qs&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Om(s,e,t){const r=new ls(s,e,t);return r.texture.mapping=ql,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Nl(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function WM(s,e,t){const r=new Float32Array(rs),a=new X(0,1,0);return new Dr({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Sd(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function zm(){return new Dr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sd(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function Bm(){return new Dr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function Sd(){return`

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
	`}function jM(s){let e=new WeakMap,t=null;function r(u){if(u&&u.isTexture){const p=u.mapping,f=p===wh||p===Ch,m=p===sa||p===aa;if(f||m){let x=e.get(u);const v=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==v)return t===null&&(t=new Fm(s)),x=f?t.fromEquirectangular(u,x):t.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{const y=u.image;return f&&y&&y.height>0||m&&y&&a(y)?(t===null&&(t=new Fm(s)),x=f?t.fromEquirectangular(u):t.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",l),x.texture):null}}}return u}function a(u){let p=0;const f=6;for(let m=0;m<f;m++)u[m]!==void 0&&p++;return p===f}function l(u){const p=u.target;p.removeEventListener("dispose",l);const f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:h}}function XM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&Ks("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function YM(s,e,t,r){const a={},l=new WeakMap;function h(x){const v=x.target;v.index!==null&&e.remove(v.index);for(const M in v.attributes)e.remove(v.attributes[M]);v.removeEventListener("dispose",h),delete a[v.id];const y=l.get(v);y&&(e.remove(y),l.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function u(x,v){return a[v.id]===!0||(v.addEventListener("dispose",h),a[v.id]=!0,t.memory.geometries++),v}function p(x){const v=x.attributes;for(const y in v)e.update(v[y],s.ARRAY_BUFFER)}function f(x){const v=[],y=x.index,M=x.attributes.position;let E=0;if(y!==null){const P=y.array;E=y.version;for(let L=0,b=P.length;L<b;L+=3){const O=P[L+0],F=P[L+1],U=P[L+2];v.push(O,F,F,U,U,O)}}else if(M!==void 0){const P=M.array;E=M.version;for(let L=0,b=P.length/3-1;L<b;L+=3){const O=L+0,F=L+1,U=L+2;v.push(O,F,F,U,U,O)}}else return;const S=new(Ng(v)?zg:Og)(v,1);S.version=E;const g=l.get(x);g&&e.remove(g),l.set(x,S)}function m(x){const v=l.get(x);if(v){const y=x.index;y!==null&&v.version<y.version&&f(x)}else f(x);return l.get(x)}return{get:u,update:p,getWireframeAttribute:m}}function qM(s,e,t){let r;function a(v){r=v}let l,h;function u(v){l=v.type,h=v.bytesPerElement}function p(v,y){s.drawElements(r,y,l,v*h),t.update(y,r,1)}function f(v,y,M){M!==0&&(s.drawElementsInstanced(r,y,l,v*h,M),t.update(y,r,M))}function m(v,y,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,l,v,0,M);let S=0;for(let g=0;g<M;g++)S+=y[g];t.update(S,r,1)}function x(v,y,M,E){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let g=0;g<v.length;g++)f(v[g]/h,y[g],E[g]);else{S.multiDrawElementsInstancedWEBGL(r,y,0,l,v,0,E,0,M);let g=0;for(let P=0;P<M;P++)g+=y[P]*E[P];t.update(g,r,1)}}this.setMode=a,this.setIndex=u,this.render=p,this.renderInstances=f,this.renderMultiDraw=m,this.renderMultiDrawInstances=x}function $M(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,h,u){switch(t.calls++,h){case s.TRIANGLES:t.triangles+=u*(l/3);break;case s.LINES:t.lines+=u*(l/2);break;case s.LINE_STRIP:t.lines+=u*(l-1);break;case s.LINE_LOOP:t.lines+=u*l;break;case s.POINTS:t.points+=u*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function KM(s,e,t){const r=new WeakMap,a=new $t;function l(h,u,p){const f=h.morphTargetInfluences,m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,x=m!==void 0?m.length:0;let v=r.get(u);if(v===void 0||v.count!==x){let C=function(){G.dispose(),r.delete(u),u.removeEventListener("dispose",C)};var y=C;v!==void 0&&v.texture.dispose();const M=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,g=u.morphAttributes.position||[],P=u.morphAttributes.normal||[],L=u.morphAttributes.color||[];let b=0;M===!0&&(b=1),E===!0&&(b=2),S===!0&&(b=3);let O=u.attributes.position.count*b,F=1;O>e.maxTextureSize&&(F=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const U=new Float32Array(O*F*4*x),G=new Ug(U,O,F,x);G.type=Ki,G.needsUpdate=!0;const R=b*4;for(let z=0;z<x;z++){const Q=g[z],$=P[z],re=L[z],se=O*F*4*z;for(let ee=0;ee<Q.count;ee++){const he=ee*R;M===!0&&(a.fromBufferAttribute(Q,ee),U[se+he+0]=a.x,U[se+he+1]=a.y,U[se+he+2]=a.z,U[se+he+3]=0),E===!0&&(a.fromBufferAttribute($,ee),U[se+he+4]=a.x,U[se+he+5]=a.y,U[se+he+6]=a.z,U[se+he+7]=0),S===!0&&(a.fromBufferAttribute(re,ee),U[se+he+8]=a.x,U[se+he+9]=a.y,U[se+he+10]=a.z,U[se+he+11]=re.itemSize===4?a.w:1)}}v={count:x,texture:G,size:new ft(O,F)},r.set(u,v),u.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",h.morphTexture,t);else{let M=0;for(let S=0;S<f.length;S++)M+=f[S];const E=u.morphTargetsRelative?1:1-M;p.getUniforms().setValue(s,"morphTargetBaseInfluence",E),p.getUniforms().setValue(s,"morphTargetInfluences",f)}p.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),p.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:l}}function ZM(s,e,t,r){let a=new WeakMap;function l(p){const f=r.render.frame,m=p.geometry,x=e.get(p,m);if(a.get(x)!==f&&(e.update(x),a.set(x,f)),p.isInstancedMesh&&(p.hasEventListener("dispose",u)===!1&&p.addEventListener("dispose",u),a.get(p)!==f&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),a.set(p,f))),p.isSkinnedMesh){const v=p.skeleton;a.get(v)!==f&&(v.update(),a.set(v,f))}return x}function h(){a=new WeakMap}function u(p){const f=p.target;f.removeEventListener("dispose",u),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:l,dispose:h}}const Yg=new In,Hm=new Vg(1,1),qg=new Ug,$g=new wy,Kg=new Gg,Gm=[],Vm=[],Wm=new Float32Array(16),jm=new Float32Array(9),Xm=new Float32Array(4);function fa(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=Gm[a];if(l===void 0&&(l=new Float32Array(a),Gm[a]=l),e!==0){r.toArray(l,0);for(let h=1,u=0;h!==e;++h)u+=t,s[h].toArray(l,u)}return l}function sn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function an(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function $l(s,e){let t=Vm[e];t===void 0&&(t=new Int32Array(e),Vm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function QM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function JM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2fv(this.addr,e),an(t,e)}}function eE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;s.uniform3fv(this.addr,e),an(t,e)}}function tE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4fv(this.addr,e),an(t,e)}}function nE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(sn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(sn(t,r))return;Xm.set(r),s.uniformMatrix2fv(this.addr,!1,Xm),an(t,r)}}function iE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(sn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(sn(t,r))return;jm.set(r),s.uniformMatrix3fv(this.addr,!1,jm),an(t,r)}}function rE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(sn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(sn(t,r))return;Wm.set(r),s.uniformMatrix4fv(this.addr,!1,Wm),an(t,r)}}function sE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function aE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2iv(this.addr,e),an(t,e)}}function oE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3iv(this.addr,e),an(t,e)}}function lE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4iv(this.addr,e),an(t,e)}}function cE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function uE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2uiv(this.addr,e),an(t,e)}}function hE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3uiv(this.addr,e),an(t,e)}}function dE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4uiv(this.addr,e),an(t,e)}}function fE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(Hm.compareFunction=Dg,l=Hm):l=Yg,t.setTexture2D(e||l,a)}function pE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||$g,a)}function mE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||Kg,a)}function gE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||qg,a)}function _E(s){switch(s){case 5126:return QM;case 35664:return JM;case 35665:return eE;case 35666:return tE;case 35674:return nE;case 35675:return iE;case 35676:return rE;case 5124:case 35670:return sE;case 35667:case 35671:return aE;case 35668:case 35672:return oE;case 35669:case 35673:return lE;case 5125:return cE;case 36294:return uE;case 36295:return hE;case 36296:return dE;case 35678:case 36198:case 36298:case 36306:case 35682:return fE;case 35679:case 36299:case 36307:return pE;case 35680:case 36300:case 36308:case 36293:return mE;case 36289:case 36303:case 36311:case 36292:return gE}}function vE(s,e){s.uniform1fv(this.addr,e)}function yE(s,e){const t=fa(e,this.size,2);s.uniform2fv(this.addr,t)}function xE(s,e){const t=fa(e,this.size,3);s.uniform3fv(this.addr,t)}function SE(s,e){const t=fa(e,this.size,4);s.uniform4fv(this.addr,t)}function ME(s,e){const t=fa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function EE(s,e){const t=fa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function TE(s,e){const t=fa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function wE(s,e){s.uniform1iv(this.addr,e)}function CE(s,e){s.uniform2iv(this.addr,e)}function AE(s,e){s.uniform3iv(this.addr,e)}function bE(s,e){s.uniform4iv(this.addr,e)}function RE(s,e){s.uniform1uiv(this.addr,e)}function PE(s,e){s.uniform2uiv(this.addr,e)}function LE(s,e){s.uniform3uiv(this.addr,e)}function DE(s,e){s.uniform4uiv(this.addr,e)}function NE(s,e,t){const r=this.cache,a=e.length,l=$l(t,a);sn(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let h=0;h!==a;++h)t.setTexture2D(e[h]||Yg,l[h])}function IE(s,e,t){const r=this.cache,a=e.length,l=$l(t,a);sn(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let h=0;h!==a;++h)t.setTexture3D(e[h]||$g,l[h])}function UE(s,e,t){const r=this.cache,a=e.length,l=$l(t,a);sn(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let h=0;h!==a;++h)t.setTextureCube(e[h]||Kg,l[h])}function kE(s,e,t){const r=this.cache,a=e.length,l=$l(t,a);sn(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let h=0;h!==a;++h)t.setTexture2DArray(e[h]||qg,l[h])}function FE(s){switch(s){case 5126:return vE;case 35664:return yE;case 35665:return xE;case 35666:return SE;case 35674:return ME;case 35675:return EE;case 35676:return TE;case 5124:case 35670:return wE;case 35667:case 35671:return CE;case 35668:case 35672:return AE;case 35669:case 35673:return bE;case 5125:return RE;case 36294:return PE;case 36295:return LE;case 36296:return DE;case 35678:case 36198:case 36298:case 36306:case 35682:return NE;case 35679:case 36299:case 36307:return IE;case 35680:case 36300:case 36308:case 36293:return UE;case 36289:case 36303:case 36311:case 36292:return kE}}class OE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=_E(t.type)}}class zE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FE(t.type)}}class BE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,h=a.length;l!==h;++l){const u=a[l];u.setValue(e,t[u.id],r)}}}const hh=/(\w+)(\])?(\[|\.)?/g;function Ym(s,e){s.seq.push(e),s.map[e.id]=e}function HE(s,e,t){const r=s.name,a=r.length;for(hh.lastIndex=0;;){const l=hh.exec(r),h=hh.lastIndex;let u=l[1];const p=l[2]==="]",f=l[3];if(p&&(u=u|0),f===void 0||f==="["&&h+2===a){Ym(t,f===void 0?new OE(u,s,e):new zE(u,s,e));break}else{let x=t.map[u];x===void 0&&(x=new BE(u),Ym(t,x)),t=x}}}class Wl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),h=e.getUniformLocation(t,l.name);HE(l,h,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,h=t.length;l!==h;++l){const u=t[l],p=r[u.id];p.needsUpdate!==!1&&u.setValue(e,p.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const h=e[a];h.id in t&&r.push(h)}return r}}function qm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const GE=37297;let VE=0;function WE(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let h=a;h<l;h++){const u=h+1;r.push(`${u===e?">":" "} ${u}: ${t[h]}`)}return r.join(`
`)}const $m=new pt;function jE(s){Dt._getMatrix($m,Dt.workingColorSpace,s);const e=`mat3( ${$m.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(s)){case jl:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Km(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const h=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+WE(s.getShaderSource(e),h)}else return a}function XE(s,e){const t=jE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function YE(s,e){let t;switch(e){case Fv:t="Linear";break;case Ov:t="Reinhard";break;case zv:t="Cineon";break;case yg:t="ACESFilmic";break;case Hv:t="AgX";break;case Gv:t="Neutral";break;case Bv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Il=new X;function qE(){Dt.getLuminanceCoefficients(Il);const s=Il.x.toFixed(4),e=Il.y.toFixed(4),t=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $E(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function KE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function ZE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),h=l.name;let u=1;l.type===s.FLOAT_MAT2&&(u=2),l.type===s.FLOAT_MAT3&&(u=3),l.type===s.FLOAT_MAT4&&(u=4),t[h]={type:l.type,location:s.getAttribLocation(e,h),locationSize:u}}return t}function Ka(s){return s!==""}function Zm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const QE=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(s){return s.replace(QE,e1)}const JE=new Map;function e1(s,e){let t=mt[e];if(t===void 0){const r=JE.get(e);if(r!==void 0)t=mt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return nd(t)}const t1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jm(s){return s.replace(t1,n1)}function n1(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function eg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function i1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===gg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===_g?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qi&&(e="SHADOWMAP_TYPE_VSM"),e}function r1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case sa:case aa:e="ENVMAP_TYPE_CUBE";break;case ql:e="ENVMAP_TYPE_CUBE_UV";break}return e}function s1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case aa:e="ENVMAP_MODE_REFRACTION";break}return e}function a1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case vg:e="ENVMAP_BLENDING_MULTIPLY";break;case Uv:e="ENVMAP_BLENDING_MIX";break;case kv:e="ENVMAP_BLENDING_ADD";break}return e}function o1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function l1(s,e,t,r){const a=s.getContext(),l=t.defines;let h=t.vertexShader,u=t.fragmentShader;const p=i1(t),f=r1(t),m=s1(t),x=a1(t),v=o1(t),y=$E(t),M=KE(l),E=a.createProgram();let S,g,P=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ka).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ka).join(`
`),g.length>0&&(g+=`
`)):(S=[eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),g=[eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMap?"#define "+x:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pr?"#define TONE_MAPPING":"",t.toneMapping!==Pr?mt.tonemapping_pars_fragment:"",t.toneMapping!==Pr?YE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,XE("linearToOutputTexel",t.outputColorSpace),qE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),h=nd(h),h=Zm(h,t),h=Qm(h,t),u=nd(u),u=Zm(u,t),u=Qm(u,t),h=Jm(h),u=Jm(u),t.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",t.glslVersion===cm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const L=P+S+h,b=P+g+u,O=qm(a,a.VERTEX_SHADER,L),F=qm(a,a.FRAGMENT_SHADER,b);a.attachShader(E,O),a.attachShader(E,F),t.index0AttributeName!==void 0?a.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(E,0,"position"),a.linkProgram(E);function U(z){if(s.debug.checkShaderErrors){const Q=a.getProgramInfoLog(E).trim(),$=a.getShaderInfoLog(O).trim(),re=a.getShaderInfoLog(F).trim();let se=!0,ee=!0;if(a.getProgramParameter(E,a.LINK_STATUS)===!1)if(se=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,E,O,F);else{const he=Km(a,O,"vertex"),H=Km(a,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(E,a.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+Q+`
`+he+`
`+H)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):($===""||re==="")&&(ee=!1);ee&&(z.diagnostics={runnable:se,programLog:Q,vertexShader:{log:$,prefix:S},fragmentShader:{log:re,prefix:g}})}a.deleteShader(O),a.deleteShader(F),G=new Wl(a,E),R=ZE(a,E)}let G;this.getUniforms=function(){return G===void 0&&U(this),G};let R;this.getAttributes=function(){return R===void 0&&U(this),R};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=a.getProgramParameter(E,GE)),C},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=VE++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=O,this.fragmentShader=F,this}let c1=0;class u1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(a)===!1&&(h.add(a),a.usedTimes++),h.has(l)===!1&&(h.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new h1(e),t.set(e,r)),r}}class h1{constructor(e){this.id=c1++,this.code=e,this.usedTimes=0}}function d1(s,e,t,r,a,l,h){const u=new gd,p=new u1,f=new Set,m=[],x=a.logarithmicDepthBuffer,v=a.vertexTextures;let y=a.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(R){return f.add(R),R===0?"uv":`uv${R}`}function S(R,C,z,Q,$){const re=Q.fog,se=$.geometry,ee=R.isMeshStandardMaterial?Q.environment:null,he=(R.isMeshStandardMaterial?t:e).get(R.envMap||ee),H=he&&he.mapping===ql?he.image.height:null,oe=M[R.type];R.precision!==null&&(y=a.getMaxPrecision(R.precision),y!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",y,"instead."));const q=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,N=q!==void 0?q.length:0;let ie=0;se.morphAttributes.position!==void 0&&(ie=1),se.morphAttributes.normal!==void 0&&(ie=2),se.morphAttributes.color!==void 0&&(ie=3);let Ae,J,fe,xe;if(oe){const At=Ai[oe];Ae=At.vertexShader,J=At.fragmentShader}else Ae=R.vertexShader,J=R.fragmentShader,p.update(R),fe=p.getVertexShaderID(R),xe=p.getFragmentShaderID(R);const _e=s.getRenderTarget(),we=s.state.buffers.depth.getReversed(),Le=$.isInstancedMesh===!0,Ke=$.isBatchedMesh===!0,St=!!R.map,ct=!!R.matcap,Tt=!!he,k=!!R.aoMap,it=!!R.lightMap,Qe=!!R.bumpMap,rt=!!R.normalMap,Ge=!!R.displacementMap,vt=!!R.emissiveMap,je=!!R.metalnessMap,D=!!R.roughnessMap,w=R.anisotropy>0,ne=R.clearcoat>0,me=R.dispersion>0,ge=R.iridescence>0,de=R.sheen>0,Ve=R.transmission>0,Ce=w&&!!R.anisotropyMap,Fe=ne&&!!R.clearcoatMap,_t=ne&&!!R.clearcoatNormalMap,Ee=ne&&!!R.clearcoatRoughnessMap,Be=ge&&!!R.iridescenceMap,et=ge&&!!R.iridescenceThicknessMap,st=de&&!!R.sheenColorMap,He=de&&!!R.sheenRoughnessMap,yt=!!R.specularMap,ut=!!R.specularColorMap,Nt=!!R.specularIntensityMap,j=Ve&&!!R.transmissionMap,be=Ve&&!!R.thicknessMap,ue=!!R.gradientMap,pe=!!R.alphaMap,Ne=R.alphaTest>0,De=!!R.alphaHash,ht=!!R.extensions;let Ot=Pr;R.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Ot=s.toneMapping);const en={shaderID:oe,shaderType:R.type,shaderName:R.name,vertexShader:Ae,fragmentShader:J,defines:R.defines,customVertexShaderID:fe,customFragmentShaderID:xe,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:y,batching:Ke,batchingColor:Ke&&$._colorsTexture!==null,instancing:Le,instancingColor:Le&&$.instanceColor!==null,instancingMorph:Le&&$.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:ca,alphaToCoverage:!!R.alphaToCoverage,map:St,matcap:ct,envMap:Tt,envMapMode:Tt&&he.mapping,envMapCubeUVHeight:H,aoMap:k,lightMap:it,bumpMap:Qe,normalMap:rt,displacementMap:v&&Ge,emissiveMap:vt,normalMapObjectSpace:rt&&R.normalMapType===Xv,normalMapTangentSpace:rt&&R.normalMapType===Lg,metalnessMap:je,roughnessMap:D,anisotropy:w,anisotropyMap:Ce,clearcoat:ne,clearcoatMap:Fe,clearcoatNormalMap:_t,clearcoatRoughnessMap:Ee,dispersion:me,iridescence:ge,iridescenceMap:Be,iridescenceThicknessMap:et,sheen:de,sheenColorMap:st,sheenRoughnessMap:He,specularMap:yt,specularColorMap:ut,specularIntensityMap:Nt,transmission:Ve,transmissionMap:j,thicknessMap:be,gradientMap:ue,opaque:R.transparent===!1&&R.blending===ea&&R.alphaToCoverage===!1,alphaMap:pe,alphaTest:Ne,alphaHash:De,combine:R.combine,mapUv:St&&E(R.map.channel),aoMapUv:k&&E(R.aoMap.channel),lightMapUv:it&&E(R.lightMap.channel),bumpMapUv:Qe&&E(R.bumpMap.channel),normalMapUv:rt&&E(R.normalMap.channel),displacementMapUv:Ge&&E(R.displacementMap.channel),emissiveMapUv:vt&&E(R.emissiveMap.channel),metalnessMapUv:je&&E(R.metalnessMap.channel),roughnessMapUv:D&&E(R.roughnessMap.channel),anisotropyMapUv:Ce&&E(R.anisotropyMap.channel),clearcoatMapUv:Fe&&E(R.clearcoatMap.channel),clearcoatNormalMapUv:_t&&E(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&E(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&E(R.iridescenceMap.channel),iridescenceThicknessMapUv:et&&E(R.iridescenceThicknessMap.channel),sheenColorMapUv:st&&E(R.sheenColorMap.channel),sheenRoughnessMapUv:He&&E(R.sheenRoughnessMap.channel),specularMapUv:yt&&E(R.specularMap.channel),specularColorMapUv:ut&&E(R.specularColorMap.channel),specularIntensityMapUv:Nt&&E(R.specularIntensityMap.channel),transmissionMapUv:j&&E(R.transmissionMap.channel),thicknessMapUv:be&&E(R.thicknessMap.channel),alphaMapUv:pe&&E(R.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(rt||w),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!se.attributes.uv&&(St||pe),fog:!!re,useFog:R.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:x,reverseDepthBuffer:we,skinning:$.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:ie,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ot,decodeVideoTexture:St&&R.map.isVideoTexture===!0&&Dt.getTransfer(R.map.colorSpace)===Ut,decodeVideoTextureEmissive:vt&&R.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(R.emissiveMap.colorSpace)===Ut,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===_i,flipSided:R.side===Vn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:ht&&R.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&R.extensions.multiDraw===!0||Ke)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return en.vertexUv1s=f.has(1),en.vertexUv2s=f.has(2),en.vertexUv3s=f.has(3),f.clear(),en}function g(R){const C=[];if(R.shaderID?C.push(R.shaderID):(C.push(R.customVertexShaderID),C.push(R.customFragmentShaderID)),R.defines!==void 0)for(const z in R.defines)C.push(z),C.push(R.defines[z]);return R.isRawShaderMaterial===!1&&(P(C,R),L(C,R),C.push(s.outputColorSpace)),C.push(R.customProgramCacheKey),C.join()}function P(R,C){R.push(C.precision),R.push(C.outputColorSpace),R.push(C.envMapMode),R.push(C.envMapCubeUVHeight),R.push(C.mapUv),R.push(C.alphaMapUv),R.push(C.lightMapUv),R.push(C.aoMapUv),R.push(C.bumpMapUv),R.push(C.normalMapUv),R.push(C.displacementMapUv),R.push(C.emissiveMapUv),R.push(C.metalnessMapUv),R.push(C.roughnessMapUv),R.push(C.anisotropyMapUv),R.push(C.clearcoatMapUv),R.push(C.clearcoatNormalMapUv),R.push(C.clearcoatRoughnessMapUv),R.push(C.iridescenceMapUv),R.push(C.iridescenceThicknessMapUv),R.push(C.sheenColorMapUv),R.push(C.sheenRoughnessMapUv),R.push(C.specularMapUv),R.push(C.specularColorMapUv),R.push(C.specularIntensityMapUv),R.push(C.transmissionMapUv),R.push(C.thicknessMapUv),R.push(C.combine),R.push(C.fogExp2),R.push(C.sizeAttenuation),R.push(C.morphTargetsCount),R.push(C.morphAttributeCount),R.push(C.numDirLights),R.push(C.numPointLights),R.push(C.numSpotLights),R.push(C.numSpotLightMaps),R.push(C.numHemiLights),R.push(C.numRectAreaLights),R.push(C.numDirLightShadows),R.push(C.numPointLightShadows),R.push(C.numSpotLightShadows),R.push(C.numSpotLightShadowsWithMaps),R.push(C.numLightProbes),R.push(C.shadowMapType),R.push(C.toneMapping),R.push(C.numClippingPlanes),R.push(C.numClipIntersection),R.push(C.depthPacking)}function L(R,C){u.disableAll(),C.supportsVertexTextures&&u.enable(0),C.instancing&&u.enable(1),C.instancingColor&&u.enable(2),C.instancingMorph&&u.enable(3),C.matcap&&u.enable(4),C.envMap&&u.enable(5),C.normalMapObjectSpace&&u.enable(6),C.normalMapTangentSpace&&u.enable(7),C.clearcoat&&u.enable(8),C.iridescence&&u.enable(9),C.alphaTest&&u.enable(10),C.vertexColors&&u.enable(11),C.vertexAlphas&&u.enable(12),C.vertexUv1s&&u.enable(13),C.vertexUv2s&&u.enable(14),C.vertexUv3s&&u.enable(15),C.vertexTangents&&u.enable(16),C.anisotropy&&u.enable(17),C.alphaHash&&u.enable(18),C.batching&&u.enable(19),C.dispersion&&u.enable(20),C.batchingColor&&u.enable(21),R.push(u.mask),u.disableAll(),C.fog&&u.enable(0),C.useFog&&u.enable(1),C.flatShading&&u.enable(2),C.logarithmicDepthBuffer&&u.enable(3),C.reverseDepthBuffer&&u.enable(4),C.skinning&&u.enable(5),C.morphTargets&&u.enable(6),C.morphNormals&&u.enable(7),C.morphColors&&u.enable(8),C.premultipliedAlpha&&u.enable(9),C.shadowMapEnabled&&u.enable(10),C.doubleSided&&u.enable(11),C.flipSided&&u.enable(12),C.useDepthPacking&&u.enable(13),C.dithering&&u.enable(14),C.transmission&&u.enable(15),C.sheen&&u.enable(16),C.opaque&&u.enable(17),C.pointsUvs&&u.enable(18),C.decodeVideoTexture&&u.enable(19),C.decodeVideoTextureEmissive&&u.enable(20),C.alphaToCoverage&&u.enable(21),R.push(u.mask)}function b(R){const C=M[R.type];let z;if(C){const Q=Ai[C];z=Fy.clone(Q.uniforms)}else z=R.uniforms;return z}function O(R,C){let z;for(let Q=0,$=m.length;Q<$;Q++){const re=m[Q];if(re.cacheKey===C){z=re,++z.usedTimes;break}}return z===void 0&&(z=new l1(s,C,R,l),m.push(z)),z}function F(R){if(--R.usedTimes===0){const C=m.indexOf(R);m[C]=m[m.length-1],m.pop(),R.destroy()}}function U(R){p.remove(R)}function G(){p.dispose()}return{getParameters:S,getProgramCacheKey:g,getUniforms:b,acquireProgram:O,releaseProgram:F,releaseShaderCache:U,programs:m,dispose:G}}function f1(){let s=new WeakMap;function e(h){return s.has(h)}function t(h){let u=s.get(h);return u===void 0&&(u={},s.set(h,u)),u}function r(h){s.delete(h)}function a(h,u,p){s.get(h)[u]=p}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function p1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function tg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ng(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function h(x,v,y,M,E,S){let g=s[e];return g===void 0?(g={id:x.id,object:x,geometry:v,material:y,groupOrder:M,renderOrder:x.renderOrder,z:E,group:S},s[e]=g):(g.id=x.id,g.object=x,g.geometry=v,g.material=y,g.groupOrder=M,g.renderOrder=x.renderOrder,g.z=E,g.group=S),e++,g}function u(x,v,y,M,E,S){const g=h(x,v,y,M,E,S);y.transmission>0?r.push(g):y.transparent===!0?a.push(g):t.push(g)}function p(x,v,y,M,E,S){const g=h(x,v,y,M,E,S);y.transmission>0?r.unshift(g):y.transparent===!0?a.unshift(g):t.unshift(g)}function f(x,v){t.length>1&&t.sort(x||p1),r.length>1&&r.sort(v||tg),a.length>1&&a.sort(v||tg)}function m(){for(let x=e,v=s.length;x<v;x++){const y=s[x];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:u,unshift:p,finish:m,sort:f}}function m1(){let s=new WeakMap;function e(r,a){const l=s.get(r);let h;return l===void 0?(h=new ng,s.set(r,[h])):a>=l.length?(h=new ng,l.push(h)):h=l[a],h}function t(){s=new WeakMap}return{get:e,dispose:t}}function g1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new Ct};break;case"SpotLight":t={position:new X,direction:new X,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":t={color:new Ct,position:new X,halfWidth:new X,halfHeight:new X};break}return s[e.id]=t,t}}}function _1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let v1=0;function y1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function x1(s){const e=new g1,t=_1(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new X);const a=new X,l=new Vt,h=new Vt;function u(f){let m=0,x=0,v=0;for(let R=0;R<9;R++)r.probe[R].set(0,0,0);let y=0,M=0,E=0,S=0,g=0,P=0,L=0,b=0,O=0,F=0,U=0;f.sort(y1);for(let R=0,C=f.length;R<C;R++){const z=f[R],Q=z.color,$=z.intensity,re=z.distance,se=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)m+=Q.r*$,x+=Q.g*$,v+=Q.b*$;else if(z.isLightProbe){for(let ee=0;ee<9;ee++)r.probe[ee].addScaledVector(z.sh.coefficients[ee],$);U++}else if(z.isDirectionalLight){const ee=e.get(z);if(ee.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const he=z.shadow,H=t.get(z);H.shadowIntensity=he.intensity,H.shadowBias=he.bias,H.shadowNormalBias=he.normalBias,H.shadowRadius=he.radius,H.shadowMapSize=he.mapSize,r.directionalShadow[y]=H,r.directionalShadowMap[y]=se,r.directionalShadowMatrix[y]=z.shadow.matrix,P++}r.directional[y]=ee,y++}else if(z.isSpotLight){const ee=e.get(z);ee.position.setFromMatrixPosition(z.matrixWorld),ee.color.copy(Q).multiplyScalar($),ee.distance=re,ee.coneCos=Math.cos(z.angle),ee.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ee.decay=z.decay,r.spot[E]=ee;const he=z.shadow;if(z.map&&(r.spotLightMap[O]=z.map,O++,he.updateMatrices(z),z.castShadow&&F++),r.spotLightMatrix[E]=he.matrix,z.castShadow){const H=t.get(z);H.shadowIntensity=he.intensity,H.shadowBias=he.bias,H.shadowNormalBias=he.normalBias,H.shadowRadius=he.radius,H.shadowMapSize=he.mapSize,r.spotShadow[E]=H,r.spotShadowMap[E]=se,b++}E++}else if(z.isRectAreaLight){const ee=e.get(z);ee.color.copy(Q).multiplyScalar($),ee.halfWidth.set(z.width*.5,0,0),ee.halfHeight.set(0,z.height*.5,0),r.rectArea[S]=ee,S++}else if(z.isPointLight){const ee=e.get(z);if(ee.color.copy(z.color).multiplyScalar(z.intensity),ee.distance=z.distance,ee.decay=z.decay,z.castShadow){const he=z.shadow,H=t.get(z);H.shadowIntensity=he.intensity,H.shadowBias=he.bias,H.shadowNormalBias=he.normalBias,H.shadowRadius=he.radius,H.shadowMapSize=he.mapSize,H.shadowCameraNear=he.camera.near,H.shadowCameraFar=he.camera.far,r.pointShadow[M]=H,r.pointShadowMap[M]=se,r.pointShadowMatrix[M]=z.shadow.matrix,L++}r.point[M]=ee,M++}else if(z.isHemisphereLight){const ee=e.get(z);ee.skyColor.copy(z.color).multiplyScalar($),ee.groundColor.copy(z.groundColor).multiplyScalar($),r.hemi[g]=ee,g++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_FLOAT_1,r.rectAreaLTC2=Pe.LTC_FLOAT_2):(r.rectAreaLTC1=Pe.LTC_HALF_1,r.rectAreaLTC2=Pe.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=x,r.ambient[2]=v;const G=r.hash;(G.directionalLength!==y||G.pointLength!==M||G.spotLength!==E||G.rectAreaLength!==S||G.hemiLength!==g||G.numDirectionalShadows!==P||G.numPointShadows!==L||G.numSpotShadows!==b||G.numSpotMaps!==O||G.numLightProbes!==U)&&(r.directional.length=y,r.spot.length=E,r.rectArea.length=S,r.point.length=M,r.hemi.length=g,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=b+O-F,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=U,G.directionalLength=y,G.pointLength=M,G.spotLength=E,G.rectAreaLength=S,G.hemiLength=g,G.numDirectionalShadows=P,G.numPointShadows=L,G.numSpotShadows=b,G.numSpotMaps=O,G.numLightProbes=U,r.version=v1++)}function p(f,m){let x=0,v=0,y=0,M=0,E=0;const S=m.matrixWorldInverse;for(let g=0,P=f.length;g<P;g++){const L=f[g];if(L.isDirectionalLight){const b=r.directional[x];b.direction.setFromMatrixPosition(L.matrixWorld),a.setFromMatrixPosition(L.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(S),x++}else if(L.isSpotLight){const b=r.spot[y];b.position.setFromMatrixPosition(L.matrixWorld),b.position.applyMatrix4(S),b.direction.setFromMatrixPosition(L.matrixWorld),a.setFromMatrixPosition(L.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(S),y++}else if(L.isRectAreaLight){const b=r.rectArea[M];b.position.setFromMatrixPosition(L.matrixWorld),b.position.applyMatrix4(S),h.identity(),l.copy(L.matrixWorld),l.premultiply(S),h.extractRotation(l),b.halfWidth.set(L.width*.5,0,0),b.halfHeight.set(0,L.height*.5,0),b.halfWidth.applyMatrix4(h),b.halfHeight.applyMatrix4(h),M++}else if(L.isPointLight){const b=r.point[v];b.position.setFromMatrixPosition(L.matrixWorld),b.position.applyMatrix4(S),v++}else if(L.isHemisphereLight){const b=r.hemi[E];b.direction.setFromMatrixPosition(L.matrixWorld),b.direction.transformDirection(S),E++}}}return{setup:u,setupView:p,state:r}}function ig(s){const e=new x1(s),t=[],r=[];function a(m){f.camera=m,t.length=0,r.length=0}function l(m){t.push(m)}function h(m){r.push(m)}function u(){e.setup(t)}function p(m){e.setupView(t,m)}const f={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:f,setupLights:u,setupLightsView:p,pushLight:l,pushShadow:h}}function S1(s){let e=new WeakMap;function t(a,l=0){const h=e.get(a);let u;return h===void 0?(u=new ig(s),e.set(a,[u])):l>=h.length?(u=new ig(s),h.push(u)):u=h[l],u}function r(){e=new WeakMap}return{get:t,dispose:r}}const M1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
}`;function T1(s,e,t){let r=new vd;const a=new ft,l=new ft,h=new $t,u=new Yy({depthPacking:jv}),p=new qy,f={},m=t.maxTextureSize,x={[Lr]:Vn,[Vn]:Lr,[_i]:_i},v=new Dr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:M1,fragmentShader:E1}),y=v.clone();y.defines.HORIZONTAL_PASS=1;const M=new Di;M.setAttribute("position",new Pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Xt(M,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gg;let g=this.type;this.render=function(F,U,G){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;const R=s.getRenderTarget(),C=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),Q=s.state;Q.setBlending(Rr),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const $=g!==qi&&this.type===qi,re=g===qi&&this.type!==qi;for(let se=0,ee=F.length;se<ee;se++){const he=F[se],H=he.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);const oe=H.getFrameExtents();if(a.multiply(oe),l.copy(H.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(l.x=Math.floor(m/oe.x),a.x=l.x*oe.x,H.mapSize.x=l.x),a.y>m&&(l.y=Math.floor(m/oe.y),a.y=l.y*oe.y,H.mapSize.y=l.y)),H.map===null||$===!0||re===!0){const N=this.type!==qi?{minFilter:Si,magFilter:Si}:{};H.map!==null&&H.map.dispose(),H.map=new ls(a.x,a.y,N),H.map.texture.name=he.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const q=H.getViewportCount();for(let N=0;N<q;N++){const ie=H.getViewport(N);h.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),Q.viewport(h),H.updateMatrices(he,N),r=H.getFrustum(),b(U,G,H.camera,he,this.type)}H.isPointLightShadow!==!0&&this.type===qi&&P(H,G),H.needsUpdate=!1}g=this.type,S.needsUpdate=!1,s.setRenderTarget(R,C,z)};function P(F,U){const G=e.update(E);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,y.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new ls(a.x,a.y)),v.uniforms.shadow_pass.value=F.map.texture,v.uniforms.resolution.value=F.mapSize,v.uniforms.radius.value=F.radius,s.setRenderTarget(F.mapPass),s.clear(),s.renderBufferDirect(U,null,G,v,E,null),y.uniforms.shadow_pass.value=F.mapPass.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,s.setRenderTarget(F.map),s.clear(),s.renderBufferDirect(U,null,G,y,E,null)}function L(F,U,G,R){let C=null;const z=G.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(z!==void 0)C=z;else if(C=G.isPointLight===!0?p:u,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const Q=C.uuid,$=U.uuid;let re=f[Q];re===void 0&&(re={},f[Q]=re);let se=re[$];se===void 0&&(se=C.clone(),re[$]=se,U.addEventListener("dispose",O)),C=se}if(C.visible=U.visible,C.wireframe=U.wireframe,R===qi?C.side=U.shadowSide!==null?U.shadowSide:U.side:C.side=U.shadowSide!==null?U.shadowSide:x[U.side],C.alphaMap=U.alphaMap,C.alphaTest=U.alphaTest,C.map=U.map,C.clipShadows=U.clipShadows,C.clippingPlanes=U.clippingPlanes,C.clipIntersection=U.clipIntersection,C.displacementMap=U.displacementMap,C.displacementScale=U.displacementScale,C.displacementBias=U.displacementBias,C.wireframeLinewidth=U.wireframeLinewidth,C.linewidth=U.linewidth,G.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const Q=s.properties.get(C);Q.light=G}return C}function b(F,U,G,R,C){if(F.visible===!1)return;if(F.layers.test(U.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&C===qi)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,F.matrixWorld);const $=e.update(F),re=F.material;if(Array.isArray(re)){const se=$.groups;for(let ee=0,he=se.length;ee<he;ee++){const H=se[ee],oe=re[H.materialIndex];if(oe&&oe.visible){const q=L(F,oe,R,C);F.onBeforeShadow(s,F,U,G,$,q,H),s.renderBufferDirect(G,null,$,q,F,H),F.onAfterShadow(s,F,U,G,$,q,H)}}}else if(re.visible){const se=L(F,re,R,C);F.onBeforeShadow(s,F,U,G,$,se,null),s.renderBufferDirect(G,null,$,se,F,null),F.onAfterShadow(s,F,U,G,$,se,null)}}const Q=F.children;for(let $=0,re=Q.length;$<re;$++)b(Q[$],U,G,R,C)}function O(F){F.target.removeEventListener("dispose",O);for(const G in f){const R=f[G],C=F.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}const w1={[vh]:yh,[xh]:Eh,[Sh]:Th,[ra]:Mh,[yh]:vh,[Eh]:xh,[Th]:Sh,[Mh]:ra};function C1(s,e){function t(){let j=!1;const be=new $t;let ue=null;const pe=new $t(0,0,0,0);return{setMask:function(Ne){ue!==Ne&&!j&&(s.colorMask(Ne,Ne,Ne,Ne),ue=Ne)},setLocked:function(Ne){j=Ne},setClear:function(Ne,De,ht,Ot,en){en===!0&&(Ne*=Ot,De*=Ot,ht*=Ot),be.set(Ne,De,ht,Ot),pe.equals(be)===!1&&(s.clearColor(Ne,De,ht,Ot),pe.copy(be))},reset:function(){j=!1,ue=null,pe.set(-1,0,0,0)}}}function r(){let j=!1,be=!1,ue=null,pe=null,Ne=null;return{setReversed:function(De){if(be!==De){const ht=e.get("EXT_clip_control");be?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT);const Ot=Ne;Ne=null,this.setClear(Ot)}be=De},getReversed:function(){return be},setTest:function(De){De?_e(s.DEPTH_TEST):we(s.DEPTH_TEST)},setMask:function(De){ue!==De&&!j&&(s.depthMask(De),ue=De)},setFunc:function(De){if(be&&(De=w1[De]),pe!==De){switch(De){case vh:s.depthFunc(s.NEVER);break;case yh:s.depthFunc(s.ALWAYS);break;case xh:s.depthFunc(s.LESS);break;case ra:s.depthFunc(s.LEQUAL);break;case Sh:s.depthFunc(s.EQUAL);break;case Mh:s.depthFunc(s.GEQUAL);break;case Eh:s.depthFunc(s.GREATER);break;case Th:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=De}},setLocked:function(De){j=De},setClear:function(De){Ne!==De&&(be&&(De=1-De),s.clearDepth(De),Ne=De)},reset:function(){j=!1,ue=null,pe=null,Ne=null,be=!1}}}function a(){let j=!1,be=null,ue=null,pe=null,Ne=null,De=null,ht=null,Ot=null,en=null;return{setTest:function(At){j||(At?_e(s.STENCIL_TEST):we(s.STENCIL_TEST))},setMask:function(At){be!==At&&!j&&(s.stencilMask(At),be=At)},setFunc:function(At,Un,An){(ue!==At||pe!==Un||Ne!==An)&&(s.stencilFunc(At,Un,An),ue=At,pe=Un,Ne=An)},setOp:function(At,Un,An){(De!==At||ht!==Un||Ot!==An)&&(s.stencilOp(At,Un,An),De=At,ht=Un,Ot=An)},setLocked:function(At){j=At},setClear:function(At){en!==At&&(s.clearStencil(At),en=At)},reset:function(){j=!1,be=null,ue=null,pe=null,Ne=null,De=null,ht=null,Ot=null,en=null}}}const l=new t,h=new r,u=new a,p=new WeakMap,f=new WeakMap;let m={},x={},v=new WeakMap,y=[],M=null,E=!1,S=null,g=null,P=null,L=null,b=null,O=null,F=null,U=new Ct(0,0,0),G=0,R=!1,C=null,z=null,Q=null,$=null,re=null;const se=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ee=!1,he=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(H)[1]),ee=he>=1):H.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),ee=he>=2);let oe=null,q={};const N=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),Ae=new $t().fromArray(N),J=new $t().fromArray(ie);function fe(j,be,ue,pe){const Ne=new Uint8Array(4),De=s.createTexture();s.bindTexture(j,De),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ht=0;ht<ue;ht++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(be,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,Ne):s.texImage2D(be+ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ne);return De}const xe={};xe[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),xe[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xe[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),h.setClear(1),u.setClear(0),_e(s.DEPTH_TEST),h.setFunc(ra),Qe(!1),rt(im),_e(s.CULL_FACE),k(Rr);function _e(j){m[j]!==!0&&(s.enable(j),m[j]=!0)}function we(j){m[j]!==!1&&(s.disable(j),m[j]=!1)}function Le(j,be){return x[j]!==be?(s.bindFramebuffer(j,be),x[j]=be,j===s.DRAW_FRAMEBUFFER&&(x[s.FRAMEBUFFER]=be),j===s.FRAMEBUFFER&&(x[s.DRAW_FRAMEBUFFER]=be),!0):!1}function Ke(j,be){let ue=y,pe=!1;if(j){ue=v.get(be),ue===void 0&&(ue=[],v.set(be,ue));const Ne=j.textures;if(ue.length!==Ne.length||ue[0]!==s.COLOR_ATTACHMENT0){for(let De=0,ht=Ne.length;De<ht;De++)ue[De]=s.COLOR_ATTACHMENT0+De;ue.length=Ne.length,pe=!0}}else ue[0]!==s.BACK&&(ue[0]=s.BACK,pe=!0);pe&&s.drawBuffers(ue)}function St(j){return M!==j?(s.useProgram(j),M=j,!0):!1}const ct={[is]:s.FUNC_ADD,[vv]:s.FUNC_SUBTRACT,[yv]:s.FUNC_REVERSE_SUBTRACT};ct[xv]=s.MIN,ct[Sv]=s.MAX;const Tt={[Mv]:s.ZERO,[Ev]:s.ONE,[Tv]:s.SRC_COLOR,[gh]:s.SRC_ALPHA,[Pv]:s.SRC_ALPHA_SATURATE,[bv]:s.DST_COLOR,[Cv]:s.DST_ALPHA,[wv]:s.ONE_MINUS_SRC_COLOR,[_h]:s.ONE_MINUS_SRC_ALPHA,[Rv]:s.ONE_MINUS_DST_COLOR,[Av]:s.ONE_MINUS_DST_ALPHA,[Lv]:s.CONSTANT_COLOR,[Dv]:s.ONE_MINUS_CONSTANT_COLOR,[Nv]:s.CONSTANT_ALPHA,[Iv]:s.ONE_MINUS_CONSTANT_ALPHA};function k(j,be,ue,pe,Ne,De,ht,Ot,en,At){if(j===Rr){E===!0&&(we(s.BLEND),E=!1);return}if(E===!1&&(_e(s.BLEND),E=!0),j!==_v){if(j!==S||At!==R){if((g!==is||b!==is)&&(s.blendEquation(s.FUNC_ADD),g=is,b=is),At)switch(j){case ea:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rm:s.blendFunc(s.ONE,s.ONE);break;case sm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case am:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case ea:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case sm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case am:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}P=null,L=null,O=null,F=null,U.set(0,0,0),G=0,S=j,R=At}return}Ne=Ne||be,De=De||ue,ht=ht||pe,(be!==g||Ne!==b)&&(s.blendEquationSeparate(ct[be],ct[Ne]),g=be,b=Ne),(ue!==P||pe!==L||De!==O||ht!==F)&&(s.blendFuncSeparate(Tt[ue],Tt[pe],Tt[De],Tt[ht]),P=ue,L=pe,O=De,F=ht),(Ot.equals(U)===!1||en!==G)&&(s.blendColor(Ot.r,Ot.g,Ot.b,en),U.copy(Ot),G=en),S=j,R=!1}function it(j,be){j.side===_i?we(s.CULL_FACE):_e(s.CULL_FACE);let ue=j.side===Vn;be&&(ue=!ue),Qe(ue),j.blending===ea&&j.transparent===!1?k(Rr):k(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),h.setFunc(j.depthFunc),h.setTest(j.depthTest),h.setMask(j.depthWrite),l.setMask(j.colorWrite);const pe=j.stencilWrite;u.setTest(pe),pe&&(u.setMask(j.stencilWriteMask),u.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),u.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),vt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):we(s.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(j){C!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),C=j)}function rt(j){j!==mv?(_e(s.CULL_FACE),j!==z&&(j===im?s.cullFace(s.BACK):j===gv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):we(s.CULL_FACE),z=j}function Ge(j){j!==Q&&(ee&&s.lineWidth(j),Q=j)}function vt(j,be,ue){j?(_e(s.POLYGON_OFFSET_FILL),($!==be||re!==ue)&&(s.polygonOffset(be,ue),$=be,re=ue)):we(s.POLYGON_OFFSET_FILL)}function je(j){j?_e(s.SCISSOR_TEST):we(s.SCISSOR_TEST)}function D(j){j===void 0&&(j=s.TEXTURE0+se-1),oe!==j&&(s.activeTexture(j),oe=j)}function w(j,be,ue){ue===void 0&&(oe===null?ue=s.TEXTURE0+se-1:ue=oe);let pe=q[ue];pe===void 0&&(pe={type:void 0,texture:void 0},q[ue]=pe),(pe.type!==j||pe.texture!==be)&&(oe!==ue&&(s.activeTexture(ue),oe=ue),s.bindTexture(j,be||xe[j]),pe.type=j,pe.texture=be)}function ne(){const j=q[oe];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ge(){try{s.compressedTexImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function de(){try{s.texSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ve(){try{s.texSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ce(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _t(){try{s.texStorage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ee(){try{s.texStorage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Be(){try{s.texImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function et(){try{s.texImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function st(j){Ae.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),Ae.copy(j))}function He(j){J.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),J.copy(j))}function yt(j,be){let ue=f.get(be);ue===void 0&&(ue=new WeakMap,f.set(be,ue));let pe=ue.get(j);pe===void 0&&(pe=s.getUniformBlockIndex(be,j.name),ue.set(j,pe))}function ut(j,be){const pe=f.get(be).get(j);p.get(be)!==pe&&(s.uniformBlockBinding(be,pe,j.__bindingPointIndex),p.set(be,pe))}function Nt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),h.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},oe=null,q={},x={},v=new WeakMap,y=[],M=null,E=!1,S=null,g=null,P=null,L=null,b=null,O=null,F=null,U=new Ct(0,0,0),G=0,R=!1,C=null,z=null,Q=null,$=null,re=null,Ae.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),l.reset(),h.reset(),u.reset()}return{buffers:{color:l,depth:h,stencil:u},enable:_e,disable:we,bindFramebuffer:Le,drawBuffers:Ke,useProgram:St,setBlending:k,setMaterial:it,setFlipSided:Qe,setCullFace:rt,setLineWidth:Ge,setPolygonOffset:vt,setScissorTest:je,activeTexture:D,bindTexture:w,unbindTexture:ne,compressedTexImage2D:me,compressedTexImage3D:ge,texImage2D:Be,texImage3D:et,updateUBOMapping:yt,uniformBlockBinding:ut,texStorage2D:_t,texStorage3D:Ee,texSubImage2D:de,texSubImage3D:Ve,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Fe,scissor:st,viewport:He,reset:Nt}}function A1(s,e,t,r,a,l,h){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ft,m=new WeakMap;let x;const v=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(D,w){return y?new OffscreenCanvas(D,w):Yl("canvas")}function E(D,w,ne){let me=1;const ge=je(D);if((ge.width>ne||ge.height>ne)&&(me=ne/Math.max(ge.width,ge.height)),me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const de=Math.floor(me*ge.width),Ve=Math.floor(me*ge.height);x===void 0&&(x=M(de,Ve));const Ce=w?M(de,Ve):x;return Ce.width=de,Ce.height=Ve,Ce.getContext("2d").drawImage(D,0,0,de,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+de+"x"+Ve+")."),Ce}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),D;return D}function S(D){return D.generateMipmaps}function g(D){s.generateMipmap(D)}function P(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(D,w,ne,me,ge=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let de=w;if(w===s.RED&&(ne===s.FLOAT&&(de=s.R32F),ne===s.HALF_FLOAT&&(de=s.R16F),ne===s.UNSIGNED_BYTE&&(de=s.R8)),w===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.R8UI),ne===s.UNSIGNED_SHORT&&(de=s.R16UI),ne===s.UNSIGNED_INT&&(de=s.R32UI),ne===s.BYTE&&(de=s.R8I),ne===s.SHORT&&(de=s.R16I),ne===s.INT&&(de=s.R32I)),w===s.RG&&(ne===s.FLOAT&&(de=s.RG32F),ne===s.HALF_FLOAT&&(de=s.RG16F),ne===s.UNSIGNED_BYTE&&(de=s.RG8)),w===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.RG8UI),ne===s.UNSIGNED_SHORT&&(de=s.RG16UI),ne===s.UNSIGNED_INT&&(de=s.RG32UI),ne===s.BYTE&&(de=s.RG8I),ne===s.SHORT&&(de=s.RG16I),ne===s.INT&&(de=s.RG32I)),w===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(de=s.RGB16UI),ne===s.UNSIGNED_INT&&(de=s.RGB32UI),ne===s.BYTE&&(de=s.RGB8I),ne===s.SHORT&&(de=s.RGB16I),ne===s.INT&&(de=s.RGB32I)),w===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(de=s.RGBA16UI),ne===s.UNSIGNED_INT&&(de=s.RGBA32UI),ne===s.BYTE&&(de=s.RGBA8I),ne===s.SHORT&&(de=s.RGBA16I),ne===s.INT&&(de=s.RGBA32I)),w===s.RGB&&ne===s.UNSIGNED_INT_5_9_9_9_REV&&(de=s.RGB9_E5),w===s.RGBA){const Ve=ge?jl:Dt.getTransfer(me);ne===s.FLOAT&&(de=s.RGBA32F),ne===s.HALF_FLOAT&&(de=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(de=Ve===Ut?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT_4_4_4_4&&(de=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(de=s.RGB5_A1)}return(de===s.R16F||de===s.R32F||de===s.RG16F||de===s.RG32F||de===s.RGBA16F||de===s.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function b(D,w){let ne;return D?w===null||w===os||w===oa?ne=s.DEPTH24_STENCIL8:w===Ki?ne=s.DEPTH32F_STENCIL8:w===Ja&&(ne=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===os||w===oa?ne=s.DEPTH_COMPONENT24:w===Ki?ne=s.DEPTH_COMPONENT32F:w===Ja&&(ne=s.DEPTH_COMPONENT16),ne}function O(D,w){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Si&&D.minFilter!==Ri?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function F(D){const w=D.target;w.removeEventListener("dispose",F),G(w),w.isVideoTexture&&m.delete(w)}function U(D){const w=D.target;w.removeEventListener("dispose",U),C(w)}function G(D){const w=r.get(D);if(w.__webglInit===void 0)return;const ne=D.source,me=v.get(ne);if(me){const ge=me[w.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&R(D),Object.keys(me).length===0&&v.delete(ne)}r.remove(D)}function R(D){const w=r.get(D);s.deleteTexture(w.__webglTexture);const ne=D.source,me=v.get(ne);delete me[w.__cacheKey],h.memory.textures--}function C(D){const w=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(w.__webglFramebuffer[me]))for(let ge=0;ge<w.__webglFramebuffer[me].length;ge++)s.deleteFramebuffer(w.__webglFramebuffer[me][ge]);else s.deleteFramebuffer(w.__webglFramebuffer[me]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[me])}else{if(Array.isArray(w.__webglFramebuffer))for(let me=0;me<w.__webglFramebuffer.length;me++)s.deleteFramebuffer(w.__webglFramebuffer[me]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let me=0;me<w.__webglColorRenderbuffer.length;me++)w.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[me]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ne=D.textures;for(let me=0,ge=ne.length;me<ge;me++){const de=r.get(ne[me]);de.__webglTexture&&(s.deleteTexture(de.__webglTexture),h.memory.textures--),r.remove(ne[me])}r.remove(D)}let z=0;function Q(){z=0}function $(){const D=z;return D>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+a.maxTextures),z+=1,D}function re(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function se(D,w){const ne=r.get(D);if(D.isVideoTexture&&Ge(D),D.isRenderTargetTexture===!1&&D.version>0&&ne.__version!==D.version){const me=D.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(ne,D,w);return}}t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+w)}function ee(D,w){const ne=r.get(D);if(D.version>0&&ne.__version!==D.version){J(ne,D,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+w)}function he(D,w){const ne=r.get(D);if(D.version>0&&ne.__version!==D.version){J(ne,D,w);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+w)}function H(D,w){const ne=r.get(D);if(D.version>0&&ne.__version!==D.version){fe(ne,D,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+w)}const oe={[ta]:s.REPEAT,[ss]:s.CLAMP_TO_EDGE,[Ah]:s.MIRRORED_REPEAT},q={[Si]:s.NEAREST,[Vv]:s.NEAREST_MIPMAP_NEAREST,[fl]:s.NEAREST_MIPMAP_LINEAR,[Ri]:s.LINEAR,[Iu]:s.LINEAR_MIPMAP_NEAREST,[as]:s.LINEAR_MIPMAP_LINEAR},N={[Yv]:s.NEVER,[Jv]:s.ALWAYS,[qv]:s.LESS,[Dg]:s.LEQUAL,[$v]:s.EQUAL,[Qv]:s.GEQUAL,[Kv]:s.GREATER,[Zv]:s.NOTEQUAL};function ie(D,w){if(w.type===Ki&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ri||w.magFilter===Iu||w.magFilter===fl||w.magFilter===as||w.minFilter===Ri||w.minFilter===Iu||w.minFilter===fl||w.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,oe[w.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,oe[w.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,oe[w.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,q[w.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,q[w.minFilter]),w.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,N[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Si||w.minFilter!==fl&&w.minFilter!==as||w.type===Ki&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,a.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function Ae(D,w){let ne=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",F));const me=w.source;let ge=v.get(me);ge===void 0&&(ge={},v.set(me,ge));const de=re(w);if(de!==D.__cacheKey){ge[de]===void 0&&(ge[de]={texture:s.createTexture(),usedTimes:0},h.memory.textures++,ne=!0),ge[de].usedTimes++;const Ve=ge[D.__cacheKey];Ve!==void 0&&(ge[D.__cacheKey].usedTimes--,Ve.usedTimes===0&&R(w)),D.__cacheKey=de,D.__webglTexture=ge[de].texture}return ne}function J(D,w,ne){let me=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(me=s.TEXTURE_3D);const ge=Ae(D,w),de=w.source;t.bindTexture(me,D.__webglTexture,s.TEXTURE0+ne);const Ve=r.get(de);if(de.version!==Ve.__version||ge===!0){t.activeTexture(s.TEXTURE0+ne);const Ce=Dt.getPrimaries(Dt.workingColorSpace),Fe=w.colorSpace===$i?null:Dt.getPrimaries(w.colorSpace),_t=w.colorSpace===$i||Ce===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Ee=E(w.image,!1,a.maxTextureSize);Ee=vt(w,Ee);const Be=l.convert(w.format,w.colorSpace),et=l.convert(w.type);let st=L(w.internalFormat,Be,et,w.colorSpace,w.isVideoTexture);ie(me,w);let He;const yt=w.mipmaps,ut=w.isVideoTexture!==!0,Nt=Ve.__version===void 0||ge===!0,j=de.dataReady,be=O(w,Ee);if(w.isDepthTexture)st=b(w.format===la,w.type),Nt&&(ut?t.texStorage2D(s.TEXTURE_2D,1,st,Ee.width,Ee.height):t.texImage2D(s.TEXTURE_2D,0,st,Ee.width,Ee.height,0,Be,et,null));else if(w.isDataTexture)if(yt.length>0){ut&&Nt&&t.texStorage2D(s.TEXTURE_2D,be,st,yt[0].width,yt[0].height);for(let ue=0,pe=yt.length;ue<pe;ue++)He=yt[ue],ut?j&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,He.width,He.height,Be,et,He.data):t.texImage2D(s.TEXTURE_2D,ue,st,He.width,He.height,0,Be,et,He.data);w.generateMipmaps=!1}else ut?(Nt&&t.texStorage2D(s.TEXTURE_2D,be,st,Ee.width,Ee.height),j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Be,et,Ee.data)):t.texImage2D(s.TEXTURE_2D,0,st,Ee.width,Ee.height,0,Be,et,Ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ut&&Nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,st,yt[0].width,yt[0].height,Ee.depth);for(let ue=0,pe=yt.length;ue<pe;ue++)if(He=yt[ue],w.format!==xi)if(Be!==null)if(ut){if(j)if(w.layerUpdates.size>0){const Ne=Nm(He.width,He.height,w.format,w.type);for(const De of w.layerUpdates){const ht=He.data.subarray(De*Ne/He.data.BYTES_PER_ELEMENT,(De+1)*Ne/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,De,He.width,He.height,1,Be,ht)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,He.width,He.height,Ee.depth,Be,He.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,st,He.width,He.height,Ee.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?j&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,He.width,He.height,Ee.depth,Be,et,He.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,st,He.width,He.height,Ee.depth,0,Be,et,He.data)}else{ut&&Nt&&t.texStorage2D(s.TEXTURE_2D,be,st,yt[0].width,yt[0].height);for(let ue=0,pe=yt.length;ue<pe;ue++)He=yt[ue],w.format!==xi?Be!==null?ut?j&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,He.width,He.height,Be,He.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,st,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?j&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,He.width,He.height,Be,et,He.data):t.texImage2D(s.TEXTURE_2D,ue,st,He.width,He.height,0,Be,et,He.data)}else if(w.isDataArrayTexture)if(ut){if(Nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,st,Ee.width,Ee.height,Ee.depth),j)if(w.layerUpdates.size>0){const ue=Nm(Ee.width,Ee.height,w.format,w.type);for(const pe of w.layerUpdates){const Ne=Ee.data.subarray(pe*ue/Ee.data.BYTES_PER_ELEMENT,(pe+1)*ue/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,Ee.width,Ee.height,1,Be,et,Ne)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Be,et,Ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,st,Ee.width,Ee.height,Ee.depth,0,Be,et,Ee.data);else if(w.isData3DTexture)ut?(Nt&&t.texStorage3D(s.TEXTURE_3D,be,st,Ee.width,Ee.height,Ee.depth),j&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Be,et,Ee.data)):t.texImage3D(s.TEXTURE_3D,0,st,Ee.width,Ee.height,Ee.depth,0,Be,et,Ee.data);else if(w.isFramebufferTexture){if(Nt)if(ut)t.texStorage2D(s.TEXTURE_2D,be,st,Ee.width,Ee.height);else{let ue=Ee.width,pe=Ee.height;for(let Ne=0;Ne<be;Ne++)t.texImage2D(s.TEXTURE_2D,Ne,st,ue,pe,0,Be,et,null),ue>>=1,pe>>=1}}else if(yt.length>0){if(ut&&Nt){const ue=je(yt[0]);t.texStorage2D(s.TEXTURE_2D,be,st,ue.width,ue.height)}for(let ue=0,pe=yt.length;ue<pe;ue++)He=yt[ue],ut?j&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Be,et,He):t.texImage2D(s.TEXTURE_2D,ue,st,Be,et,He);w.generateMipmaps=!1}else if(ut){if(Nt){const ue=je(Ee);t.texStorage2D(s.TEXTURE_2D,be,st,ue.width,ue.height)}j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Be,et,Ee)}else t.texImage2D(s.TEXTURE_2D,0,st,Be,et,Ee);S(w)&&g(me),Ve.__version=de.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function fe(D,w,ne){if(w.image.length!==6)return;const me=Ae(D,w),ge=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+ne);const de=r.get(ge);if(ge.version!==de.__version||me===!0){t.activeTexture(s.TEXTURE0+ne);const Ve=Dt.getPrimaries(Dt.workingColorSpace),Ce=w.colorSpace===$i?null:Dt.getPrimaries(w.colorSpace),Fe=w.colorSpace===$i||Ve===Ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const _t=w.isCompressedTexture||w.image[0].isCompressedTexture,Ee=w.image[0]&&w.image[0].isDataTexture,Be=[];for(let pe=0;pe<6;pe++)!_t&&!Ee?Be[pe]=E(w.image[pe],!0,a.maxCubemapSize):Be[pe]=Ee?w.image[pe].image:w.image[pe],Be[pe]=vt(w,Be[pe]);const et=Be[0],st=l.convert(w.format,w.colorSpace),He=l.convert(w.type),yt=L(w.internalFormat,st,He,w.colorSpace),ut=w.isVideoTexture!==!0,Nt=de.__version===void 0||me===!0,j=ge.dataReady;let be=O(w,et);ie(s.TEXTURE_CUBE_MAP,w);let ue;if(_t){ut&&Nt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,be,yt,et.width,et.height);for(let pe=0;pe<6;pe++){ue=Be[pe].mipmaps;for(let Ne=0;Ne<ue.length;Ne++){const De=ue[Ne];w.format!==xi?st!==null?ut?j&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,0,0,De.width,De.height,st,De.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,yt,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,0,0,De.width,De.height,st,He,De.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,yt,De.width,De.height,0,st,He,De.data)}}}else{if(ue=w.mipmaps,ut&&Nt){ue.length>0&&be++;const pe=je(Be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,be,yt,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Ee){ut?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Be[pe].width,Be[pe].height,st,He,Be[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,yt,Be[pe].width,Be[pe].height,0,st,He,Be[pe].data);for(let Ne=0;Ne<ue.length;Ne++){const ht=ue[Ne].image[pe].image;ut?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,0,0,ht.width,ht.height,st,He,ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,yt,ht.width,ht.height,0,st,He,ht.data)}}else{ut?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,st,He,Be[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,yt,st,He,Be[pe]);for(let Ne=0;Ne<ue.length;Ne++){const De=ue[Ne];ut?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,0,0,st,He,De.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,yt,st,He,De.image[pe])}}}S(w)&&g(s.TEXTURE_CUBE_MAP),de.__version=ge.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function xe(D,w,ne,me,ge,de){const Ve=l.convert(ne.format,ne.colorSpace),Ce=l.convert(ne.type),Fe=L(ne.internalFormat,Ve,Ce,ne.colorSpace),_t=r.get(w),Ee=r.get(ne);if(Ee.__renderTarget=w,!_t.__hasExternalTextures){const Be=Math.max(1,w.width>>de),et=Math.max(1,w.height>>de);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?t.texImage3D(ge,de,Fe,Be,et,w.depth,0,Ve,Ce,null):t.texImage2D(ge,de,Fe,Be,et,0,Ve,Ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),rt(w)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,ge,Ee.__webglTexture,0,Qe(w)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,ge,Ee.__webglTexture,de),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(D,w,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,D),w.depthBuffer){const me=w.depthTexture,ge=me&&me.isDepthTexture?me.type:null,de=b(w.stencilBuffer,ge),Ve=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=Qe(w);rt(w)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce,de,w.width,w.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,de,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,de,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ve,s.RENDERBUFFER,D)}else{const me=w.textures;for(let ge=0;ge<me.length;ge++){const de=me[ge],Ve=l.convert(de.format,de.colorSpace),Ce=l.convert(de.type),Fe=L(de.internalFormat,Ve,Ce,de.colorSpace),_t=Qe(w);ne&&rt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t,Fe,w.width,w.height):rt(w)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t,Fe,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function we(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(w.depthTexture);me.__renderTarget=w,(!me.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),se(w.depthTexture,0);const ge=me.__webglTexture,de=Qe(w);if(w.depthTexture.format===na)rt(w)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ge,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ge,0);else if(w.depthTexture.format===la)rt(w)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ge,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Le(D){const w=r.get(D),ne=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const me=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),me){const ge=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,me.removeEventListener("dispose",ge)};me.addEventListener("dispose",ge),w.__depthDisposeCallback=ge}w.__boundDepthTexture=me}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");we(w.__webglFramebuffer,D)}else if(ne){w.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[me]),w.__webglDepthbuffer[me]===void 0)w.__webglDepthbuffer[me]=s.createRenderbuffer(),_e(w.__webglDepthbuffer[me],D,!1);else{const ge=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,de)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),_e(w.__webglDepthbuffer,D,!1);else{const me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,ge)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(D,w,ne){const me=r.get(D);w!==void 0&&xe(me.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&Le(D)}function St(D){const w=D.texture,ne=r.get(D),me=r.get(w);D.addEventListener("dispose",U);const ge=D.textures,de=D.isWebGLCubeRenderTarget===!0,Ve=ge.length>1;if(Ve||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=w.version,h.memory.textures++),de){ne.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(w.mipmaps&&w.mipmaps.length>0){ne.__webglFramebuffer[Ce]=[];for(let Fe=0;Fe<w.mipmaps.length;Fe++)ne.__webglFramebuffer[Ce][Fe]=s.createFramebuffer()}else ne.__webglFramebuffer[Ce]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Ce=0;Ce<w.mipmaps.length;Ce++)ne.__webglFramebuffer[Ce]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Ve)for(let Ce=0,Fe=ge.length;Ce<Fe;Ce++){const _t=r.get(ge[Ce]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),h.memory.textures++)}if(D.samples>0&&rt(D)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Ce=0;Ce<ge.length;Ce++){const Fe=ge[Ce];ne.__webglColorRenderbuffer[Ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[Ce]);const _t=l.convert(Fe.format,Fe.colorSpace),Ee=l.convert(Fe.type),Be=L(Fe.internalFormat,_t,Ee,Fe.colorSpace,D.isXRRenderTarget===!0),et=Qe(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,Be,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,ne.__webglColorRenderbuffer[Ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(ne.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(de){t.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),ie(s.TEXTURE_CUBE_MAP,w);for(let Ce=0;Ce<6;Ce++)if(w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)xe(ne.__webglFramebuffer[Ce][Fe],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Fe);else xe(ne.__webglFramebuffer[Ce],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);S(w)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let Ce=0,Fe=ge.length;Ce<Fe;Ce++){const _t=ge[Ce],Ee=r.get(_t);t.bindTexture(s.TEXTURE_2D,Ee.__webglTexture),ie(s.TEXTURE_2D,_t),xe(ne.__webglFramebuffer,D,_t,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,0),S(_t)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let Ce=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ce=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ce,me.__webglTexture),ie(Ce,w),w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)xe(ne.__webglFramebuffer[Fe],D,w,s.COLOR_ATTACHMENT0,Ce,Fe);else xe(ne.__webglFramebuffer,D,w,s.COLOR_ATTACHMENT0,Ce,0);S(w)&&g(Ce),t.unbindTexture()}D.depthBuffer&&Le(D)}function ct(D){const w=D.textures;for(let ne=0,me=w.length;ne<me;ne++){const ge=w[ne];if(S(ge)){const de=P(D),Ve=r.get(ge).__webglTexture;t.bindTexture(de,Ve),g(de),t.unbindTexture()}}}const Tt=[],k=[];function it(D){if(D.samples>0){if(rt(D)===!1){const w=D.textures,ne=D.width,me=D.height;let ge=s.COLOR_BUFFER_BIT;const de=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ve=r.get(D),Ce=w.length>1;if(Ce)for(let Fe=0;Fe<w.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),Ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ve.__webglColorRenderbuffer[Fe]);const _t=r.get(w[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_t,0)}s.blitFramebuffer(0,0,ne,me,0,0,ne,me,ge,s.NEAREST),p===!0&&(Tt.length=0,k.length=0,Tt.push(s.COLOR_ATTACHMENT0+Fe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Tt.push(de),k.push(de),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,k)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ce)for(let Fe=0;Fe<w.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,Ve.__webglColorRenderbuffer[Fe]);const _t=r.get(w[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,_t,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&p){const w=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Qe(D){return Math.min(a.maxSamples,D.samples)}function rt(D){const w=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ge(D){const w=h.render.frame;m.get(D)!==w&&(m.set(D,w),D.update())}function vt(D,w){const ne=D.colorSpace,me=D.format,ge=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ne!==ca&&ne!==$i&&(Dt.getTransfer(ne)===Ut?(me!==xi||ge!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),w}function je(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(f.width=D.displayWidth,f.height=D.displayHeight):(f.width=D.width,f.height=D.height),f}this.allocateTextureUnit=$,this.resetTextureUnits=Q,this.setTexture2D=se,this.setTexture2DArray=ee,this.setTexture3D=he,this.setTextureCube=H,this.rebindTextures=Ke,this.setupRenderTarget=St,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=rt}function b1(s,e){function t(r,a=$i){let l;const h=Dt.getTransfer(a);if(r===Ji)return s.UNSIGNED_BYTE;if(r===ld)return s.UNSIGNED_SHORT_4_4_4_4;if(r===cd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Eg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Sg)return s.BYTE;if(r===Mg)return s.SHORT;if(r===Ja)return s.UNSIGNED_SHORT;if(r===od)return s.INT;if(r===os)return s.UNSIGNED_INT;if(r===Ki)return s.FLOAT;if(r===to)return s.HALF_FLOAT;if(r===Tg)return s.ALPHA;if(r===wg)return s.RGB;if(r===xi)return s.RGBA;if(r===Cg)return s.LUMINANCE;if(r===Ag)return s.LUMINANCE_ALPHA;if(r===na)return s.DEPTH_COMPONENT;if(r===la)return s.DEPTH_STENCIL;if(r===bg)return s.RED;if(r===ud)return s.RED_INTEGER;if(r===Rg)return s.RG;if(r===hd)return s.RG_INTEGER;if(r===dd)return s.RGBA_INTEGER;if(r===zl||r===Bl||r===Hl||r===Gl)if(h===Ut)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===zl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Bl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Hl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Gl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===zl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Bl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Hl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Gl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===bh||r===Rh||r===Ph||r===Lh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===bh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Rh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ph)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Lh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Dh||r===Nh||r===Ih)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Dh||r===Nh)return h===Ut?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Ih)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Uh||r===kh||r===Fh||r===Oh||r===zh||r===Bh||r===Hh||r===Gh||r===Vh||r===Wh||r===jh||r===Xh||r===Yh||r===qh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Uh)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===kh)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Fh)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Oh)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===zh)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Bh)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Hh)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Gh)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Vh)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Wh)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===jh)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Xh)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Yh)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===qh)return h===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Vl||r===$h||r===Kh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Vl)return h===Ut?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===$h)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Kh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Pg||r===Zh||r===Qh||r===Jh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Vl)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Zh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Qh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Jh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===oa?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const R1={type:"move"};class dh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new br,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new br,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new br,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,h=null;const u=this._targetRay,p=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){h=!0;for(const E of e.hand.values()){const S=t.getJointPose(E,r),g=this._getHandJoint(f,E);S!==null&&(g.matrix.fromArray(S.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=S.radius),g.visible=S!==null}const m=f.joints["index-finger-tip"],x=f.joints["thumb-tip"],v=m.position.distanceTo(x.position),y=.02,M=.005;f.inputState.pinching&&v>y+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&v<=y-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1));u!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(R1)))}return u!==null&&(u.visible=a!==null),p!==null&&(p.visible=l!==null),f!==null&&(f.visible=h!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new br;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const P1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L1=`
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

}`;class D1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new In,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Dr({vertexShader:P1,fragmentShader:L1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new da(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class N1 extends us{constructor(e,t){super();const r=this;let a=null,l=1,h=null,u="local-floor",p=1,f=null,m=null,x=null,v=null,y=null,M=null;const E=new D1,S=t.getContextAttributes();let g=null,P=null;const L=[],b=[],O=new ft;let F=null;const U=new ai;U.viewport=new $t;const G=new ai;G.viewport=new $t;const R=[U,G],C=new Qy;let z=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=L[J];return fe===void 0&&(fe=new dh,L[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=L[J];return fe===void 0&&(fe=new dh,L[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=L[J];return fe===void 0&&(fe=new dh,L[J]=fe),fe.getHandSpace()};function $(J){const fe=b.indexOf(J.inputSource);if(fe===-1)return;const xe=L[fe];xe!==void 0&&(xe.update(J.inputSource,J.frame,f||h),xe.dispatchEvent({type:J.type,data:J.inputSource}))}function re(){a.removeEventListener("select",$),a.removeEventListener("selectstart",$),a.removeEventListener("selectend",$),a.removeEventListener("squeeze",$),a.removeEventListener("squeezestart",$),a.removeEventListener("squeezeend",$),a.removeEventListener("end",re),a.removeEventListener("inputsourceschange",se);for(let J=0;J<L.length;J++){const fe=b[J];fe!==null&&(b[J]=null,L[J].disconnect(fe))}z=null,Q=null,E.reset(),e.setRenderTarget(g),y=null,v=null,x=null,a=null,P=null,Ae.stop(),r.isPresenting=!1,e.setPixelRatio(F),e.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){u=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||h},this.setReferenceSpace=function(J){f=J},this.getBaseLayer=function(){return v!==null?v:y},this.getBinding=function(){return x},this.getFrame=function(){return M},this.getSession=function(){return a},this.setSession=async function(J){if(a=J,a!==null){if(g=e.getRenderTarget(),a.addEventListener("select",$),a.addEventListener("selectstart",$),a.addEventListener("selectend",$),a.addEventListener("squeeze",$),a.addEventListener("squeezestart",$),a.addEventListener("squeezeend",$),a.addEventListener("end",re),a.addEventListener("inputsourceschange",se),S.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(O),a.renderState.layers===void 0){const fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(a,t,fe),a.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),P=new ls(y.framebufferWidth,y.framebufferHeight,{format:xi,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let fe=null,xe=null,_e=null;S.depth&&(_e=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=S.stencil?la:na,xe=S.stencil?oa:os);const we={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:l};x=new XRWebGLBinding(a,t),v=x.createProjectionLayer(we),a.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),P=new ls(v.textureWidth,v.textureHeight,{format:xi,type:Ji,depthTexture:new Vg(v.textureWidth,v.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(p),f=null,h=await a.requestReferenceSpace(u),Ae.setContext(a),Ae.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function se(J){for(let fe=0;fe<J.removed.length;fe++){const xe=J.removed[fe],_e=b.indexOf(xe);_e>=0&&(b[_e]=null,L[_e].disconnect(xe))}for(let fe=0;fe<J.added.length;fe++){const xe=J.added[fe];let _e=b.indexOf(xe);if(_e===-1){for(let Le=0;Le<L.length;Le++)if(Le>=b.length){b.push(xe),_e=Le;break}else if(b[Le]===null){b[Le]=xe,_e=Le;break}if(_e===-1)break}const we=L[_e];we&&we.connect(xe)}}const ee=new X,he=new X;function H(J,fe,xe){ee.setFromMatrixPosition(fe.matrixWorld),he.setFromMatrixPosition(xe.matrixWorld);const _e=ee.distanceTo(he),we=fe.projectionMatrix.elements,Le=xe.projectionMatrix.elements,Ke=we[14]/(we[10]-1),St=we[14]/(we[10]+1),ct=(we[9]+1)/we[5],Tt=(we[9]-1)/we[5],k=(we[8]-1)/we[0],it=(Le[8]+1)/Le[0],Qe=Ke*k,rt=Ke*it,Ge=_e/(-k+it),vt=Ge*-k;if(fe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(vt),J.translateZ(Ge),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),we[10]===-1)J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const je=Ke+Ge,D=St+Ge,w=Qe-vt,ne=rt+(_e-vt),me=ct*St/D*je,ge=Tt*St/D*je;J.projectionMatrix.makePerspective(w,ne,me,ge,je,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function oe(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(a===null)return;let fe=J.near,xe=J.far;E.texture!==null&&(E.depthNear>0&&(fe=E.depthNear),E.depthFar>0&&(xe=E.depthFar)),C.near=G.near=U.near=fe,C.far=G.far=U.far=xe,(z!==C.near||Q!==C.far)&&(a.updateRenderState({depthNear:C.near,depthFar:C.far}),z=C.near,Q=C.far),U.layers.mask=J.layers.mask|2,G.layers.mask=J.layers.mask|4,C.layers.mask=U.layers.mask|G.layers.mask;const _e=J.parent,we=C.cameras;oe(C,_e);for(let Le=0;Le<we.length;Le++)oe(we[Le],_e);we.length===2?H(C,U,G):C.projectionMatrix.copy(U.projectionMatrix),q(J,C,_e)};function q(J,fe,xe){xe===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(xe.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=eo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(v===null&&y===null))return p},this.setFoveation=function(J){p=J,v!==null&&(v.fixedFoveation=J),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=J)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(C)};let N=null;function ie(J,fe){if(m=fe.getViewerPose(f||h),M=fe,m!==null){const xe=m.views;y!==null&&(e.setRenderTargetFramebuffer(P,y.framebuffer),e.setRenderTarget(P));let _e=!1;xe.length!==C.cameras.length&&(C.cameras.length=0,_e=!0);for(let Le=0;Le<xe.length;Le++){const Ke=xe[Le];let St=null;if(y!==null)St=y.getViewport(Ke);else{const Tt=x.getViewSubImage(v,Ke);St=Tt.viewport,Le===0&&(e.setRenderTargetTextures(P,Tt.colorTexture,v.ignoreDepthValues?void 0:Tt.depthStencilTexture),e.setRenderTarget(P))}let ct=R[Le];ct===void 0&&(ct=new ai,ct.layers.enable(Le),ct.viewport=new $t,R[Le]=ct),ct.matrix.fromArray(Ke.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Ke.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(St.x,St.y,St.width,St.height),Le===0&&(C.matrix.copy(ct.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),_e===!0&&C.cameras.push(ct)}const we=a.enabledFeatures;if(we&&we.includes("depth-sensing")){const Le=x.getDepthInformation(xe[0]);Le&&Le.isValid&&Le.texture&&E.init(e,Le,a.renderState)}}for(let xe=0;xe<L.length;xe++){const _e=b[xe],we=L[xe];_e!==null&&we!==void 0&&we.update(_e,fe,f||h)}N&&N(J,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),M=null}const Ae=new Xg;Ae.setAnimationLoop(ie),this.setAnimationLoop=function(J){N=J},this.dispose=function(){}}}const es=new Li,I1=new Vt;function U1(s,e){function t(S,g){S.matrixAutoUpdate===!0&&S.updateMatrix(),g.value.copy(S.matrix)}function r(S,g){g.color.getRGB(S.fogColor.value,Bg(s)),g.isFog?(S.fogNear.value=g.near,S.fogFar.value=g.far):g.isFogExp2&&(S.fogDensity.value=g.density)}function a(S,g,P,L,b){g.isMeshBasicMaterial||g.isMeshLambertMaterial?l(S,g):g.isMeshToonMaterial?(l(S,g),x(S,g)):g.isMeshPhongMaterial?(l(S,g),m(S,g)):g.isMeshStandardMaterial?(l(S,g),v(S,g),g.isMeshPhysicalMaterial&&y(S,g,b)):g.isMeshMatcapMaterial?(l(S,g),M(S,g)):g.isMeshDepthMaterial?l(S,g):g.isMeshDistanceMaterial?(l(S,g),E(S,g)):g.isMeshNormalMaterial?l(S,g):g.isLineBasicMaterial?(h(S,g),g.isLineDashedMaterial&&u(S,g)):g.isPointsMaterial?p(S,g,P,L):g.isSpriteMaterial?f(S,g):g.isShadowMaterial?(S.color.value.copy(g.color),S.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function l(S,g){S.opacity.value=g.opacity,g.color&&S.diffuse.value.copy(g.color),g.emissive&&S.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(S.map.value=g.map,t(g.map,S.mapTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,t(g.alphaMap,S.alphaMapTransform)),g.bumpMap&&(S.bumpMap.value=g.bumpMap,t(g.bumpMap,S.bumpMapTransform),S.bumpScale.value=g.bumpScale,g.side===Vn&&(S.bumpScale.value*=-1)),g.normalMap&&(S.normalMap.value=g.normalMap,t(g.normalMap,S.normalMapTransform),S.normalScale.value.copy(g.normalScale),g.side===Vn&&S.normalScale.value.negate()),g.displacementMap&&(S.displacementMap.value=g.displacementMap,t(g.displacementMap,S.displacementMapTransform),S.displacementScale.value=g.displacementScale,S.displacementBias.value=g.displacementBias),g.emissiveMap&&(S.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,S.emissiveMapTransform)),g.specularMap&&(S.specularMap.value=g.specularMap,t(g.specularMap,S.specularMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest);const P=e.get(g),L=P.envMap,b=P.envMapRotation;L&&(S.envMap.value=L,es.copy(b),es.x*=-1,es.y*=-1,es.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),S.envMapRotation.value.setFromMatrix4(I1.makeRotationFromEuler(es)),S.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=g.reflectivity,S.ior.value=g.ior,S.refractionRatio.value=g.refractionRatio),g.lightMap&&(S.lightMap.value=g.lightMap,S.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,S.lightMapTransform)),g.aoMap&&(S.aoMap.value=g.aoMap,S.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,S.aoMapTransform))}function h(S,g){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,g.map&&(S.map.value=g.map,t(g.map,S.mapTransform))}function u(S,g){S.dashSize.value=g.dashSize,S.totalSize.value=g.dashSize+g.gapSize,S.scale.value=g.scale}function p(S,g,P,L){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,S.size.value=g.size*P,S.scale.value=L*.5,g.map&&(S.map.value=g.map,t(g.map,S.uvTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,t(g.alphaMap,S.alphaMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest)}function f(S,g){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,S.rotation.value=g.rotation,g.map&&(S.map.value=g.map,t(g.map,S.mapTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,t(g.alphaMap,S.alphaMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest)}function m(S,g){S.specular.value.copy(g.specular),S.shininess.value=Math.max(g.shininess,1e-4)}function x(S,g){g.gradientMap&&(S.gradientMap.value=g.gradientMap)}function v(S,g){S.metalness.value=g.metalness,g.metalnessMap&&(S.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,S.metalnessMapTransform)),S.roughness.value=g.roughness,g.roughnessMap&&(S.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,S.roughnessMapTransform)),g.envMap&&(S.envMapIntensity.value=g.envMapIntensity)}function y(S,g,P){S.ior.value=g.ior,g.sheen>0&&(S.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),S.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(S.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,S.sheenColorMapTransform)),g.sheenRoughnessMap&&(S.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,S.sheenRoughnessMapTransform))),g.clearcoat>0&&(S.clearcoat.value=g.clearcoat,S.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(S.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,S.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(S.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vn&&S.clearcoatNormalScale.value.negate())),g.dispersion>0&&(S.dispersion.value=g.dispersion),g.iridescence>0&&(S.iridescence.value=g.iridescence,S.iridescenceIOR.value=g.iridescenceIOR,S.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(S.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,S.iridescenceMapTransform)),g.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),g.transmission>0&&(S.transmission.value=g.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),g.transmissionMap&&(S.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,S.transmissionMapTransform)),S.thickness.value=g.thickness,g.thicknessMap&&(S.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=g.attenuationDistance,S.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(S.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(S.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=g.specularIntensity,S.specularColor.value.copy(g.specularColor),g.specularColorMap&&(S.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,S.specularColorMapTransform)),g.specularIntensityMap&&(S.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,g){g.matcap&&(S.matcap.value=g.matcap)}function E(S,g){const P=e.get(g).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function k1(s,e,t,r){let a={},l={},h=[];const u=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(P,L){const b=L.program;r.uniformBlockBinding(P,b)}function f(P,L){let b=a[P.id];b===void 0&&(M(P),b=m(P),a[P.id]=b,P.addEventListener("dispose",S));const O=L.program;r.updateUBOMapping(P,O);const F=e.render.frame;l[P.id]!==F&&(v(P),l[P.id]=F)}function m(P){const L=x();P.__bindingPointIndex=L;const b=s.createBuffer(),O=P.__size,F=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,O,F),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,L,b),b}function x(){for(let P=0;P<u;P++)if(h.indexOf(P)===-1)return h.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(P){const L=a[P.id],b=P.uniforms,O=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let F=0,U=b.length;F<U;F++){const G=Array.isArray(b[F])?b[F]:[b[F]];for(let R=0,C=G.length;R<C;R++){const z=G[R];if(y(z,F,R,O)===!0){const Q=z.__offset,$=Array.isArray(z.value)?z.value:[z.value];let re=0;for(let se=0;se<$.length;se++){const ee=$[se],he=E(ee);typeof ee=="number"||typeof ee=="boolean"?(z.__data[0]=ee,s.bufferSubData(s.UNIFORM_BUFFER,Q+re,z.__data)):ee.isMatrix3?(z.__data[0]=ee.elements[0],z.__data[1]=ee.elements[1],z.__data[2]=ee.elements[2],z.__data[3]=0,z.__data[4]=ee.elements[3],z.__data[5]=ee.elements[4],z.__data[6]=ee.elements[5],z.__data[7]=0,z.__data[8]=ee.elements[6],z.__data[9]=ee.elements[7],z.__data[10]=ee.elements[8],z.__data[11]=0):(ee.toArray(z.__data,re),re+=he.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Q,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(P,L,b,O){const F=P.value,U=L+"_"+b;if(O[U]===void 0)return typeof F=="number"||typeof F=="boolean"?O[U]=F:O[U]=F.clone(),!0;{const G=O[U];if(typeof F=="number"||typeof F=="boolean"){if(G!==F)return O[U]=F,!0}else if(G.equals(F)===!1)return G.copy(F),!0}return!1}function M(P){const L=P.uniforms;let b=0;const O=16;for(let U=0,G=L.length;U<G;U++){const R=Array.isArray(L[U])?L[U]:[L[U]];for(let C=0,z=R.length;C<z;C++){const Q=R[C],$=Array.isArray(Q.value)?Q.value:[Q.value];for(let re=0,se=$.length;re<se;re++){const ee=$[re],he=E(ee),H=b%O,oe=H%he.boundary,q=H+oe;b+=oe,q!==0&&O-q<he.storage&&(b+=O-q),Q.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=b,b+=he.storage}}}const F=b%O;return F>0&&(b+=O-F),P.__size=b,P.__cache={},this}function E(P){const L={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(L.boundary=4,L.storage=4):P.isVector2?(L.boundary=8,L.storage=8):P.isVector3||P.isColor?(L.boundary=16,L.storage=12):P.isVector4?(L.boundary=16,L.storage=16):P.isMatrix3?(L.boundary=48,L.storage=48):P.isMatrix4?(L.boundary=64,L.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),L}function S(P){const L=P.target;L.removeEventListener("dispose",S);const b=h.indexOf(L.__bindingPointIndex);h.splice(b,1),s.deleteBuffer(a[L.id]),delete a[L.id],delete l[L.id]}function g(){for(const P in a)s.deleteBuffer(a[P]);h=[],a={},l={}}return{bind:p,update:f,dispose:g}}class F1{constructor(e={}){const{canvas:t=gy(),context:r=null,depth:a=!0,stencil:l=!1,alpha:h=!1,antialias:u=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:f=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:x=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=h;const M=new Uint32Array(4),E=new Int32Array(4);let S=null,g=null;const P=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=Pr,this.toneMappingExposure=1;const b=this;let O=!1,F=0,U=0,G=null,R=-1,C=null;const z=new $t,Q=new $t;let $=null;const re=new Ct(0);let se=0,ee=t.width,he=t.height,H=1,oe=null,q=null;const N=new $t(0,0,ee,he),ie=new $t(0,0,ee,he);let Ae=!1;const J=new vd;let fe=!1,xe=!1;const _e=new Vt,we=new Vt,Le=new X,Ke=new $t,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function Tt(){return G===null?H:1}let k=r;function it(A,Y){return t.getContext(A,Y)}try{const A={alpha:!0,depth:a,stencil:l,antialias:u,premultipliedAlpha:p,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ad}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",De,!1),k===null){const Y="webgl2";if(k=it(Y,A),k===null)throw it(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Qe,rt,Ge,vt,je,D,w,ne,me,ge,de,Ve,Ce,Fe,_t,Ee,Be,et,st,He,yt,ut,Nt,j;function be(){Qe=new XM(k),Qe.init(),ut=new b1(k,Qe),rt=new BM(k,Qe,e,ut),Ge=new C1(k,Qe),rt.reverseDepthBuffer&&v&&Ge.buffers.depth.setReversed(!0),vt=new $M(k),je=new f1,D=new A1(k,Qe,Ge,je,rt,ut,vt),w=new GM(b),ne=new jM(b),me=new nx(k),Nt=new OM(k,me),ge=new YM(k,me,vt,Nt),de=new ZM(k,ge,me,vt),st=new KM(k,rt,D),Ee=new HM(je),Ve=new d1(b,w,ne,Qe,rt,Nt,Ee),Ce=new U1(b,je),Fe=new m1,_t=new S1(Qe),et=new FM(b,w,ne,Ge,de,y,p),Be=new T1(b,de,rt),j=new k1(k,vt,rt,Ge),He=new zM(k,Qe,vt),yt=new qM(k,Qe,vt),vt.programs=Ve.programs,b.capabilities=rt,b.extensions=Qe,b.properties=je,b.renderLists=Fe,b.shadowMap=Be,b.state=Ge,b.info=vt}be();const ue=new N1(b,k);this.xr=ue,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=Qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(ee,he,!1))},this.getSize=function(A){return A.set(ee,he)},this.setSize=function(A,Y,le=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=A,he=Y,t.width=Math.floor(A*H),t.height=Math.floor(Y*H),le===!0&&(t.style.width=A+"px",t.style.height=Y+"px"),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(ee*H,he*H).floor()},this.setDrawingBufferSize=function(A,Y,le){ee=A,he=Y,H=le,t.width=Math.floor(A*le),t.height=Math.floor(Y*le),this.setViewport(0,0,A,Y)},this.getCurrentViewport=function(A){return A.copy(z)},this.getViewport=function(A){return A.copy(N)},this.setViewport=function(A,Y,le,ce){A.isVector4?N.set(A.x,A.y,A.z,A.w):N.set(A,Y,le,ce),Ge.viewport(z.copy(N).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(ie)},this.setScissor=function(A,Y,le,ce){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,Y,le,ce),Ge.scissor(Q.copy(ie).multiplyScalar(H).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(A){Ge.setScissorTest(Ae=A)},this.setOpaqueSort=function(A){oe=A},this.setTransparentSort=function(A){q=A},this.getClearColor=function(A){return A.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor.apply(et,arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha.apply(et,arguments)},this.clear=function(A=!0,Y=!0,le=!0){let ce=0;if(A){let V=!1;if(G!==null){const Me=G.texture.format;V=Me===dd||Me===hd||Me===ud}if(V){const Me=G.texture.type,Re=Me===Ji||Me===os||Me===Ja||Me===oa||Me===ld||Me===cd,ke=et.getClearColor(),Oe=et.getClearAlpha(),at=ke.r,ot=ke.g,Ze=ke.b;Re?(M[0]=at,M[1]=ot,M[2]=Ze,M[3]=Oe,k.clearBufferuiv(k.COLOR,0,M)):(E[0]=at,E[1]=ot,E[2]=Ze,E[3]=Oe,k.clearBufferiv(k.COLOR,0,E))}else ce|=k.COLOR_BUFFER_BIT}Y&&(ce|=k.DEPTH_BUFFER_BIT),le&&(ce|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",De,!1),et.dispose(),Fe.dispose(),_t.dispose(),je.dispose(),w.dispose(),ne.dispose(),de.dispose(),Nt.dispose(),j.dispose(),Ve.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",hs),ue.removeEventListener("sessionend",er),Ni.stop()};function pe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const A=vt.autoReset,Y=Be.enabled,le=Be.autoUpdate,ce=Be.needsUpdate,V=Be.type;be(),vt.autoReset=A,Be.enabled=Y,Be.autoUpdate=le,Be.needsUpdate=ce,Be.type=V}function De(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ht(A){const Y=A.target;Y.removeEventListener("dispose",ht),Ot(Y)}function Ot(A){en(A),je.remove(A)}function en(A){const Y=je.get(A).programs;Y!==void 0&&(Y.forEach(function(le){Ve.releaseProgram(le)}),A.isShaderMaterial&&Ve.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,le,ce,V,Me){Y===null&&(Y=St);const Re=V.isMesh&&V.matrixWorld.determinant()<0,ke=ao(A,Y,le,ce,V);Ge.setMaterial(ce,Re);let Oe=le.index,at=1;if(ce.wireframe===!0){if(Oe=ge.getWireframeAttribute(le),Oe===void 0)return;at=2}const ot=le.drawRange,Ze=le.attributes.position;let dt=ot.start*at,Rt=(ot.start+ot.count)*at;Me!==null&&(dt=Math.max(dt,Me.start*at),Rt=Math.min(Rt,(Me.start+Me.count)*at)),Oe!==null?(dt=Math.max(dt,0),Rt=Math.min(Rt,Oe.count)):Ze!=null&&(dt=Math.max(dt,0),Rt=Math.min(Rt,Ze.count));const Pt=Rt-dt;if(Pt<0||Pt===1/0)return;Nt.setup(V,ce,ke,le,Oe);let Ht,wt=He;if(Oe!==null&&(Ht=me.get(Oe),wt=yt,wt.setIndex(Ht)),V.isMesh)ce.wireframe===!0?(Ge.setLineWidth(ce.wireframeLinewidth*Tt()),wt.setMode(k.LINES)):wt.setMode(k.TRIANGLES);else if(V.isLine){let Je=ce.linewidth;Je===void 0&&(Je=1),Ge.setLineWidth(Je*Tt()),V.isLineSegments?wt.setMode(k.LINES):V.isLineLoop?wt.setMode(k.LINE_LOOP):wt.setMode(k.LINE_STRIP)}else V.isPoints?wt.setMode(k.POINTS):V.isSprite&&wt.setMode(k.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)wt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))wt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Je=V._multiDrawStarts,Yt=V._multiDrawCounts,Et=V._multiDrawCount,hn=Oe?me.get(Oe).bytesPerElement:1,oi=je.get(ce).currentProgram.getUniforms();for(let bn=0;bn<Et;bn++)oi.setValue(k,"_gl_DrawID",bn),wt.render(Je[bn]/hn,Yt[bn])}else if(V.isInstancedMesh)wt.renderInstances(dt,Pt,V.count);else if(le.isInstancedBufferGeometry){const Je=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Yt=Math.min(le.instanceCount,Je);wt.renderInstances(dt,Pt,Yt)}else wt.render(dt,Pt)};function At(A,Y,le){A.transparent===!0&&A.side===_i&&A.forceSinglePass===!1?(A.side=Vn,A.needsUpdate=!0,ds(A,Y,le),A.side=Lr,A.needsUpdate=!0,ds(A,Y,le),A.side=_i):ds(A,Y,le)}this.compile=function(A,Y,le=null){le===null&&(le=A),g=_t.get(le),g.init(Y),L.push(g),le.traverseVisible(function(V){V.isLight&&V.layers.test(Y.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),A!==le&&A.traverseVisible(function(V){V.isLight&&V.layers.test(Y.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),g.setupLights();const ce=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Me=V.material;if(Me)if(Array.isArray(Me))for(let Re=0;Re<Me.length;Re++){const ke=Me[Re];At(ke,le,V),ce.add(ke)}else At(Me,le,V),ce.add(Me)}),L.pop(),g=null,ce},this.compileAsync=function(A,Y,le=null){const ce=this.compile(A,Y,le);return new Promise(V=>{function Me(){if(ce.forEach(function(Re){je.get(Re).currentProgram.isReady()&&ce.delete(Re)}),ce.size===0){V(A);return}setTimeout(Me,10)}Qe.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Un=null;function An(A){Un&&Un(A)}function hs(){Ni.stop()}function er(){Ni.start()}const Ni=new Xg;Ni.setAnimationLoop(An),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(A){Un=A,ue.setAnimationLoop(A),A===null?Ni.stop():Ni.start()},ue.addEventListener("sessionstart",hs),ue.addEventListener("sessionend",er),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(Y),Y=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,Y,G),g=_t.get(A,L.length),g.init(Y),L.push(g),we.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.setFromProjectionMatrix(we),xe=this.localClippingEnabled,fe=Ee.init(this.clippingPlanes,xe),S=Fe.get(A,P.length),S.init(),P.push(S),ue.enabled===!0&&ue.isPresenting===!0){const Me=b.xr.getDepthSensingMesh();Me!==null&&Ii(Me,Y,-1/0,b.sortObjects)}Ii(A,Y,0,b.sortObjects),S.finish(),b.sortObjects===!0&&S.sort(oe,q),ct=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ct&&et.addToRenderList(S,A),this.info.render.frame++,fe===!0&&Ee.beginShadows();const le=g.state.shadowsArray;Be.render(le,A,Y),fe===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const ce=S.opaque,V=S.transmissive;if(g.setupLights(),Y.isArrayCamera){const Me=Y.cameras;if(V.length>0)for(let Re=0,ke=Me.length;Re<ke;Re++){const Oe=Me[Re];Ir(ce,V,A,Oe)}ct&&et.render(A);for(let Re=0,ke=Me.length;Re<ke;Re++){const Oe=Me[Re];Nr(S,A,Oe,Oe.viewport)}}else V.length>0&&Ir(ce,V,A,Y),ct&&et.render(A),Nr(S,A,Y);G!==null&&(D.updateMultisampleRenderTarget(G),D.updateRenderTargetMipmap(G)),A.isScene===!0&&A.onAfterRender(b,A,Y),Nt.resetDefaultState(),R=-1,C=null,L.pop(),L.length>0?(g=L[L.length-1],fe===!0&&Ee.setGlobalState(b.clippingPlanes,g.state.camera)):g=null,P.pop(),P.length>0?S=P[P.length-1]:S=null};function Ii(A,Y,le,ce){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)le=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||J.intersectsSprite(A)){ce&&Ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(we);const Re=de.update(A),ke=A.material;ke.visible&&S.push(A,Re,ke,le,Ke.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||J.intersectsObject(A))){const Re=de.update(A),ke=A.material;if(ce&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ke.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ke.copy(Re.boundingSphere.center)),Ke.applyMatrix4(A.matrixWorld).applyMatrix4(we)),Array.isArray(ke)){const Oe=Re.groups;for(let at=0,ot=Oe.length;at<ot;at++){const Ze=Oe[at],dt=ke[Ze.materialIndex];dt&&dt.visible&&S.push(A,Re,dt,le,Ke.z,Ze)}}else ke.visible&&S.push(A,Re,ke,le,Ke.z,null)}}const Me=A.children;for(let Re=0,ke=Me.length;Re<ke;Re++)Ii(Me[Re],Y,le,ce)}function Nr(A,Y,le,ce){const V=A.opaque,Me=A.transmissive,Re=A.transparent;g.setupLightsView(le),fe===!0&&Ee.setGlobalState(b.clippingPlanes,le),ce&&Ge.viewport(z.copy(ce)),V.length>0&&tr(V,Y,le),Me.length>0&&tr(Me,Y,le),Re.length>0&&tr(Re,Y,le),Ge.buffers.depth.setTest(!0),Ge.buffers.depth.setMask(!0),Ge.buffers.color.setMask(!0),Ge.setPolygonOffset(!1)}function Ir(A,Y,le,ce){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ce.id]===void 0&&(g.state.transmissionRenderTarget[ce.id]=new ls(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?to:Ji,minFilter:as,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));const Me=g.state.transmissionRenderTarget[ce.id],Re=ce.viewport||z;Me.setSize(Re.z,Re.w);const ke=b.getRenderTarget();b.setRenderTarget(Me),b.getClearColor(re),se=b.getClearAlpha(),se<1&&b.setClearColor(16777215,.5),b.clear(),ct&&et.render(le);const Oe=b.toneMapping;b.toneMapping=Pr;const at=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),g.setupLightsView(ce),fe===!0&&Ee.setGlobalState(b.clippingPlanes,ce),tr(A,le,ce),D.updateMultisampleRenderTarget(Me),D.updateRenderTargetMipmap(Me),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Ze=0,dt=Y.length;Ze<dt;Ze++){const Rt=Y[Ze],Pt=Rt.object,Ht=Rt.geometry,wt=Rt.material,Je=Rt.group;if(wt.side===_i&&Pt.layers.test(ce.layers)){const Yt=wt.side;wt.side=Vn,wt.needsUpdate=!0,ro(Pt,le,ce,Ht,wt,Je),wt.side=Yt,wt.needsUpdate=!0,ot=!0}}ot===!0&&(D.updateMultisampleRenderTarget(Me),D.updateRenderTargetMipmap(Me))}b.setRenderTarget(ke),b.setClearColor(re,se),at!==void 0&&(ce.viewport=at),b.toneMapping=Oe}function tr(A,Y,le){const ce=Y.isScene===!0?Y.overrideMaterial:null;for(let V=0,Me=A.length;V<Me;V++){const Re=A[V],ke=Re.object,Oe=Re.geometry,at=ce===null?Re.material:ce,ot=Re.group;ke.layers.test(le.layers)&&ro(ke,Y,le,Oe,at,ot)}}function ro(A,Y,le,ce,V,Me){A.onBeforeRender(b,Y,le,ce,V,Me),A.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(b,Y,le,ce,A,Me),V.transparent===!0&&V.side===_i&&V.forceSinglePass===!1?(V.side=Vn,V.needsUpdate=!0,b.renderBufferDirect(le,Y,ce,V,A,Me),V.side=Lr,V.needsUpdate=!0,b.renderBufferDirect(le,Y,ce,V,A,Me),V.side=_i):b.renderBufferDirect(le,Y,ce,V,A,Me),A.onAfterRender(b,Y,le,ce,V,Me)}function ds(A,Y,le){Y.isScene!==!0&&(Y=St);const ce=je.get(A),V=g.state.lights,Me=g.state.shadowsArray,Re=V.state.version,ke=Ve.getParameters(A,V.state,Me,Y,le),Oe=Ve.getProgramCacheKey(ke);let at=ce.programs;ce.environment=A.isMeshStandardMaterial?Y.environment:null,ce.fog=Y.fog,ce.envMap=(A.isMeshStandardMaterial?ne:w).get(A.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,at===void 0&&(A.addEventListener("dispose",ht),at=new Map,ce.programs=at);let ot=at.get(Oe);if(ot!==void 0){if(ce.currentProgram===ot&&ce.lightsStateVersion===Re)return Mi(A,ke),ot}else ke.uniforms=Ve.getUniforms(A),A.onBeforeCompile(ke,b),ot=Ve.acquireProgram(ke,Oe),at.set(Oe,ot),ce.uniforms=ke.uniforms;const Ze=ce.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ze.clippingPlanes=Ee.uniform),Mi(A,ke),ce.needsLights=Kl(A),ce.lightsStateVersion=Re,ce.needsLights&&(Ze.ambientLightColor.value=V.state.ambient,Ze.lightProbe.value=V.state.probe,Ze.directionalLights.value=V.state.directional,Ze.directionalLightShadows.value=V.state.directionalShadow,Ze.spotLights.value=V.state.spot,Ze.spotLightShadows.value=V.state.spotShadow,Ze.rectAreaLights.value=V.state.rectArea,Ze.ltc_1.value=V.state.rectAreaLTC1,Ze.ltc_2.value=V.state.rectAreaLTC2,Ze.pointLights.value=V.state.point,Ze.pointLightShadows.value=V.state.pointShadow,Ze.hemisphereLights.value=V.state.hemi,Ze.directionalShadowMap.value=V.state.directionalShadowMap,Ze.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ze.spotShadowMap.value=V.state.spotShadowMap,Ze.spotLightMatrix.value=V.state.spotLightMatrix,Ze.spotLightMap.value=V.state.spotLightMap,Ze.pointShadowMap.value=V.state.pointShadowMap,Ze.pointShadowMatrix.value=V.state.pointShadowMatrix),ce.currentProgram=ot,ce.uniformsList=null,ot}function so(A){if(A.uniformsList===null){const Y=A.currentProgram.getUniforms();A.uniformsList=Wl.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function Mi(A,Y){const le=je.get(A);le.outputColorSpace=Y.outputColorSpace,le.batching=Y.batching,le.batchingColor=Y.batchingColor,le.instancing=Y.instancing,le.instancingColor=Y.instancingColor,le.instancingMorph=Y.instancingMorph,le.skinning=Y.skinning,le.morphTargets=Y.morphTargets,le.morphNormals=Y.morphNormals,le.morphColors=Y.morphColors,le.morphTargetsCount=Y.morphTargetsCount,le.numClippingPlanes=Y.numClippingPlanes,le.numIntersection=Y.numClipIntersection,le.vertexAlphas=Y.vertexAlphas,le.vertexTangents=Y.vertexTangents,le.toneMapping=Y.toneMapping}function ao(A,Y,le,ce,V){Y.isScene!==!0&&(Y=St),D.resetTextureUnits();const Me=Y.fog,Re=ce.isMeshStandardMaterial?Y.environment:null,ke=G===null?b.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ca,Oe=(ce.isMeshStandardMaterial?ne:w).get(ce.envMap||Re),at=ce.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ot=!!le.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Ze=!!le.morphAttributes.position,dt=!!le.morphAttributes.normal,Rt=!!le.morphAttributes.color;let Pt=Pr;ce.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Pt=b.toneMapping);const Ht=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,wt=Ht!==void 0?Ht.length:0,Je=je.get(ce),Yt=g.state.lights;if(fe===!0&&(xe===!0||A!==C)){const Kt=A===C&&ce.id===R;Ee.setState(ce,A,Kt)}let Et=!1;ce.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Yt.state.version||Je.outputColorSpace!==ke||V.isBatchedMesh&&Je.batching===!1||!V.isBatchedMesh&&Je.batching===!0||V.isBatchedMesh&&Je.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Je.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Je.instancing===!1||!V.isInstancedMesh&&Je.instancing===!0||V.isSkinnedMesh&&Je.skinning===!1||!V.isSkinnedMesh&&Je.skinning===!0||V.isInstancedMesh&&Je.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Je.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Je.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Je.instancingMorph===!1&&V.morphTexture!==null||Je.envMap!==Oe||ce.fog===!0&&Je.fog!==Me||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Ee.numPlanes||Je.numIntersection!==Ee.numIntersection)||Je.vertexAlphas!==at||Je.vertexTangents!==ot||Je.morphTargets!==Ze||Je.morphNormals!==dt||Je.morphColors!==Rt||Je.toneMapping!==Pt||Je.morphTargetsCount!==wt)&&(Et=!0):(Et=!0,Je.__version=ce.version);let hn=Je.currentProgram;Et===!0&&(hn=ds(ce,Y,V));let oi=!1,bn=!1,Ur=!1;const It=hn.getUniforms(),Rn=Je.uniforms;if(Ge.useProgram(hn.program)&&(oi=!0,bn=!0,Ur=!0),ce.id!==R&&(R=ce.id,bn=!0),oi||C!==A){Ge.buffers.depth.getReversed()?(_e.copy(A.projectionMatrix),vy(_e),yy(_e),It.setValue(k,"projectionMatrix",_e)):It.setValue(k,"projectionMatrix",A.projectionMatrix),It.setValue(k,"viewMatrix",A.matrixWorldInverse);const _n=It.map.cameraPosition;_n!==void 0&&_n.setValue(k,Le.setFromMatrixPosition(A.matrixWorld)),rt.logarithmicDepthBuffer&&It.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&It.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,bn=!0,Ur=!0)}if(V.isSkinnedMesh){It.setOptional(k,V,"bindMatrix"),It.setOptional(k,V,"bindMatrixInverse");const Kt=V.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),It.setValue(k,"boneTexture",Kt.boneTexture,D))}V.isBatchedMesh&&(It.setOptional(k,V,"batchingTexture"),It.setValue(k,"batchingTexture",V._matricesTexture,D),It.setOptional(k,V,"batchingIdTexture"),It.setValue(k,"batchingIdTexture",V._indirectTexture,D),It.setOptional(k,V,"batchingColorTexture"),V._colorsTexture!==null&&It.setValue(k,"batchingColorTexture",V._colorsTexture,D));const gn=le.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&st.update(V,le,hn),(bn||Je.receiveShadow!==V.receiveShadow)&&(Je.receiveShadow=V.receiveShadow,It.setValue(k,"receiveShadow",V.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Rn.envMap.value=Oe,Rn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&Y.environment!==null&&(Rn.envMapIntensity.value=Y.environmentIntensity),bn&&(It.setValue(k,"toneMappingExposure",b.toneMappingExposure),Je.needsLights&&oo(Rn,Ur),Me&&ce.fog===!0&&Ce.refreshFogUniforms(Rn,Me),Ce.refreshMaterialUniforms(Rn,ce,H,he,g.state.transmissionRenderTarget[A.id]),Wl.upload(k,so(Je),Rn,D)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Wl.upload(k,so(Je),Rn,D),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&It.setValue(k,"center",V.center),It.setValue(k,"modelViewMatrix",V.modelViewMatrix),It.setValue(k,"normalMatrix",V.normalMatrix),It.setValue(k,"modelMatrix",V.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){const Kt=ce.uniformsGroups;for(let _n=0,kr=Kt.length;_n<kr;_n++){const Mt=Kt[_n];j.update(Mt,hn),j.bind(Mt,hn)}}return hn}function oo(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function Kl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,Y,le){je.get(A.texture).__webglTexture=Y,je.get(A.depthTexture).__webglTexture=le;const ce=je.get(A);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=le===void 0,ce.__autoAllocateDepthBuffer||Qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,Y){const le=je.get(A);le.__webglFramebuffer=Y,le.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,le=0){G=A,F=Y,U=le;let ce=!0,V=null,Me=!1,Re=!1;if(A){const Oe=je.get(A);if(Oe.__useDefaultFramebuffer!==void 0)Ge.bindFramebuffer(k.FRAMEBUFFER,null),ce=!1;else if(Oe.__webglFramebuffer===void 0)D.setupRenderTarget(A);else if(Oe.__hasExternalTextures)D.rebindTextures(A,je.get(A.texture).__webglTexture,je.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ze=A.depthTexture;if(Oe.__boundDepthTexture!==Ze){if(Ze!==null&&je.has(Ze)&&(A.width!==Ze.image.width||A.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(A)}}const at=A.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Re=!0);const ot=je.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ot[Y])?V=ot[Y][le]:V=ot[Y],Me=!0):A.samples>0&&D.useMultisampledRTT(A)===!1?V=je.get(A).__webglMultisampledFramebuffer:Array.isArray(ot)?V=ot[le]:V=ot,z.copy(A.viewport),Q.copy(A.scissor),$=A.scissorTest}else z.copy(N).multiplyScalar(H).floor(),Q.copy(ie).multiplyScalar(H).floor(),$=Ae;if(Ge.bindFramebuffer(k.FRAMEBUFFER,V)&&ce&&Ge.drawBuffers(A,V),Ge.viewport(z),Ge.scissor(Q),Ge.setScissorTest($),Me){const Oe=je.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Oe.__webglTexture,le)}else if(Re){const Oe=je.get(A.texture),at=Y||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.__webglTexture,le||0,at)}R=-1},this.readRenderTargetPixels=function(A,Y,le,ce,V,Me,Re){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(ke=ke[Re]),ke){Ge.bindFramebuffer(k.FRAMEBUFFER,ke);try{const Oe=A.texture,at=Oe.format,ot=Oe.type;if(!rt.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-ce&&le>=0&&le<=A.height-V&&k.readPixels(Y,le,ce,V,ut.convert(at),ut.convert(ot),Me)}finally{const Oe=G!==null?je.get(G).__webglFramebuffer:null;Ge.bindFramebuffer(k.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(A,Y,le,ce,V,Me,Re){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(ke=ke[Re]),ke){const Oe=A.texture,at=Oe.format,ot=Oe.type;if(!rt.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=A.width-ce&&le>=0&&le<=A.height-V){Ge.bindFramebuffer(k.FRAMEBUFFER,ke);const Ze=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ze),k.bufferData(k.PIXEL_PACK_BUFFER,Me.byteLength,k.STREAM_READ),k.readPixels(Y,le,ce,V,ut.convert(at),ut.convert(ot),0);const dt=G!==null?je.get(G).__webglFramebuffer:null;Ge.bindFramebuffer(k.FRAMEBUFFER,dt);const Rt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await _y(k,Rt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ze),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Me),k.deleteBuffer(Ze),k.deleteSync(Rt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,Y=null,le=0){A.isTexture!==!0&&(Ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1]);const ce=Math.pow(2,-le),V=Math.floor(A.image.width*ce),Me=Math.floor(A.image.height*ce),Re=Y!==null?Y.x:0,ke=Y!==null?Y.y:0;D.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,le,0,0,Re,ke,V,Me),Ge.unbindTexture()};const lo=k.createFramebuffer(),co=k.createFramebuffer();this.copyTextureToTexture=function(A,Y,le=null,ce=null,V=0,Me=null){A.isTexture!==!0&&(Ks("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,A=arguments[1],Y=arguments[2],Me=arguments[3]||0,le=null),Me===null&&(V!==0?(Ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=V,V=0):Me=0);let Re,ke,Oe,at,ot,Ze,dt,Rt,Pt;const Ht=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(le!==null)Re=le.max.x-le.min.x,ke=le.max.y-le.min.y,Oe=le.isBox3?le.max.z-le.min.z:1,at=le.min.x,ot=le.min.y,Ze=le.isBox3?le.min.z:0;else{const gn=Math.pow(2,-V);Re=Math.floor(Ht.width*gn),ke=Math.floor(Ht.height*gn),A.isDataArrayTexture?Oe=Ht.depth:A.isData3DTexture?Oe=Math.floor(Ht.depth*gn):Oe=1,at=0,ot=0,Ze=0}ce!==null?(dt=ce.x,Rt=ce.y,Pt=ce.z):(dt=0,Rt=0,Pt=0);const wt=ut.convert(Y.format),Je=ut.convert(Y.type);let Yt;Y.isData3DTexture?(D.setTexture3D(Y,0),Yt=k.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(D.setTexture2DArray(Y,0),Yt=k.TEXTURE_2D_ARRAY):(D.setTexture2D(Y,0),Yt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Y.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Y.unpackAlignment);const Et=k.getParameter(k.UNPACK_ROW_LENGTH),hn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),oi=k.getParameter(k.UNPACK_SKIP_PIXELS),bn=k.getParameter(k.UNPACK_SKIP_ROWS),Ur=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ht.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ht.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,at),k.pixelStorei(k.UNPACK_SKIP_ROWS,ot),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ze);const It=A.isDataArrayTexture||A.isData3DTexture,Rn=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){const gn=je.get(A),Kt=je.get(Y),_n=je.get(gn.__renderTarget),kr=je.get(Kt.__renderTarget);Ge.bindFramebuffer(k.READ_FRAMEBUFFER,_n.__webglFramebuffer),Ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,kr.__webglFramebuffer);for(let Mt=0;Mt<Oe;Mt++)It&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,je.get(A).__webglTexture,V,Ze+Mt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,je.get(Y).__webglTexture,Me,Pt+Mt)),k.blitFramebuffer(at,ot,Re,ke,dt,Rt,Re,ke,k.DEPTH_BUFFER_BIT,k.NEAREST);Ge.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||je.has(A)){const gn=je.get(A),Kt=je.get(Y);Ge.bindFramebuffer(k.READ_FRAMEBUFFER,lo),Ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,co);for(let _n=0;_n<Oe;_n++)It?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,gn.__webglTexture,V,Ze+_n):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gn.__webglTexture,V),Rn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Kt.__webglTexture,Me,Pt+_n):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Kt.__webglTexture,Me),V!==0?k.blitFramebuffer(at,ot,Re,ke,dt,Rt,Re,ke,k.COLOR_BUFFER_BIT,k.NEAREST):Rn?k.copyTexSubImage3D(Yt,Me,dt,Rt,Pt+_n,at,ot,Re,ke):k.copyTexSubImage2D(Yt,Me,dt,Rt,at,ot,Re,ke);Ge.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Rn?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Yt,Me,dt,Rt,Pt,Re,ke,Oe,wt,Je,Ht.data):Y.isCompressedArrayTexture?k.compressedTexSubImage3D(Yt,Me,dt,Rt,Pt,Re,ke,Oe,wt,Ht.data):k.texSubImage3D(Yt,Me,dt,Rt,Pt,Re,ke,Oe,wt,Je,Ht):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Me,dt,Rt,Re,ke,wt,Je,Ht.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Me,dt,Rt,Ht.width,Ht.height,wt,Ht.data):k.texSubImage2D(k.TEXTURE_2D,Me,dt,Rt,Re,ke,wt,Je,Ht);k.pixelStorei(k.UNPACK_ROW_LENGTH,Et),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,hn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,oi),k.pixelStorei(k.UNPACK_SKIP_ROWS,bn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ur),Me===0&&Y.generateMipmaps&&k.generateMipmap(Yt),Ge.unbindTexture()},this.copyTextureToTexture3D=function(A,Y,le=null,ce=null,V=0){return A.isTexture!==!0&&(Ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,ce=arguments[1]||null,A=arguments[2],Y=arguments[3],V=arguments[4]||0),Ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,Y,le,ce,V)},this.initRenderTarget=function(A){je.get(A).__webglFramebuffer===void 0&&D.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?D.setTextureCube(A,0):A.isData3DTexture?D.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?D.setTexture2DArray(A,0):D.setTexture2D(A,0),Ge.unbindTexture()},this.resetState=function(){F=0,U=0,G=null,Ge.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}const rg={type:"change"},Md={type:"start"},Zg={type:"end"},Ul=new md,sg=new Ar,O1=Math.cos(70*ts.DEG2RAD),rn=new X,Gn=2*Math.PI,kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fh=1e-6;class z1 extends ex{constructor(e,t=null){super(e,t),this.state=kt.NONE,this.enabled=!0,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Js.ROTATE,MIDDLE:Js.DOLLY,RIGHT:Js.PAN},this.touches={ONE:Zs.ROTATE,TWO:Zs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new cs,this._lastTargetPosition=new X,this._quat=new cs().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Dm,this._sphericalDelta=new Dm,this._scale=1,this._panOffset=new X,this._rotateStart=new ft,this._rotateEnd=new ft,this._rotateDelta=new ft,this._panStart=new ft,this._panEnd=new ft,this._panDelta=new ft,this._dollyStart=new ft,this._dollyEnd=new ft,this._dollyDelta=new ft,this._dollyDirection=new X,this._mouse=new ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=H1.bind(this),this._onPointerDown=B1.bind(this),this._onPointerUp=G1.bind(this),this._onContextMenu=$1.bind(this),this._onMouseWheel=j1.bind(this),this._onKeyDown=X1.bind(this),this._onTouchStart=Y1.bind(this),this._onTouchMove=q1.bind(this),this._onMouseDown=V1.bind(this),this._onMouseMove=W1.bind(this),this._interceptControlDown=K1.bind(this),this._interceptControlUp=Z1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(rg),this.update(),this.state=kt.NONE}update(e=null){const t=this.object.position;rn.copy(t).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(r)&&isFinite(a)&&(r<-Math.PI?r+=Gn:r>Math.PI&&(r-=Gn),a<-Math.PI?a+=Gn:a>Math.PI&&(a-=Gn),r<=a?this._spherical.theta=Math.max(r,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+a)/2?Math.max(r,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=h!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),t.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const u=rn.length();h=this._clampDistance(u*this._scale);const p=u-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),l=!!p}else if(this.object.isOrthographicCamera){const u=new X(this._mouse.x,this._mouse.y,0);u.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=p!==this.object.zoom;const f=new X(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(u),this.object.updateMatrixWorld(),h=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Ul.origin.copy(this.object.position),Ul.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ul.direction))<O1?this.object.lookAt(this.target):(sg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ul.intersectPlane(sg,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>fh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fh||this._lastTargetPosition.distanceToSquared(this.target)>fh?(this.dispatchEvent(rg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gn/60*this.autoRotateSpeed*e:Gn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){rn.setFromMatrixColumn(t,0),rn.multiplyScalar(-e),this._panOffset.add(rn)}_panUp(e,t){this.screenSpacePanning===!0?rn.setFromMatrixColumn(t,1):(rn.setFromMatrixColumn(t,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(e),this._panOffset.add(rn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;rn.copy(a).sub(this.target);let l=rn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),a=e-r.left,l=t-r.top,h=r.width,u=r.height;this._mouse.x=a/h*2-1,this._mouse.y=-(l/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(r,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(r,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),a=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(a,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(r,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+t.x)*.5,u=(e.pageY+t.y)*.5;this._updateZoomParameters(h,u)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ft,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function B1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function H1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function G1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zg),this.state=kt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function V1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=kt.DOLLY;break;case Js.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=kt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=kt.ROTATE}break;case Js.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=kt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=kt.PAN}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(Md)}function W1(s){switch(this.state){case kt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case kt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case kt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function j1(s){this.enabled===!1||this.enableZoom===!1||this.state!==kt.NONE||(s.preventDefault(),this.dispatchEvent(Md),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Zg))}function X1(s){this.enabled!==!1&&this._handleKeyDown(s)}function Y1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Zs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=kt.TOUCH_ROTATE;break;case Zs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=kt.TOUCH_PAN;break;default:this.state=kt.NONE}break;case 2:switch(this.touches.TWO){case Zs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=kt.TOUCH_DOLLY_PAN;break;case Zs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=kt.TOUCH_DOLLY_ROTATE;break;default:this.state=kt.NONE}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(Md)}function q1(s){switch(this._trackPointer(s),this.state){case kt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case kt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case kt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case kt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=kt.NONE}}function $1(s){this.enabled!==!1&&s.preventDefault()}function K1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Z1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Q1(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}class J1{constructor(e){Ue(this,"basePaperCanvas");Ue(this,"endpaperCanvas");Ue(this,"maxAnisotropy");Ue(this,"cache",new Map);Ue(this,"maxEntries",20);this.maxAnisotropy=e,this.basePaperCanvas=this.createBasePaperCanvas(),this.endpaperCanvas=this.createEndpaperCanvas()}createBasePaperCanvas(){const{width:e,height:t}=qe,r=document.createElement("canvas");r.width=e,r.height=t;const a=r.getContext("2d"),l=Q1(2026);a.fillStyle=yi.creamPaper,a.fillRect(0,0,e,t);const h=a.createRadialGradient(e*.5,t*.48,e*.22,e*.5,t*.5,t*.68);h.addColorStop(0,"rgba(255, 250, 238, 0.28)"),h.addColorStop(.75,"rgba(225, 205, 168, 0.08)"),h.addColorStop(1,"rgba(176, 146, 102, 0.28)"),a.fillStyle=h,a.fillRect(0,0,e,t);for(let u=0;u<4200;u+=1){const p=l()*e,f=l()*t,m=.8+l()*1.8;a.fillStyle=l()>.5?`rgba(128, 102, 68, ${.025+l()*.035})`:`rgba(255, 250, 240, ${.04+l()*.05})`,a.fillRect(p,f,m,m)}for(let u=0;u<360;u+=1){const p=l()*e,f=l()*t,m=4+l()*16,x=l()*Math.PI*2;a.strokeStyle=l()>.45?"rgba(148, 118, 82, 0.05)":"rgba(255, 252, 244, 0.08)",a.lineWidth=.8,a.beginPath(),a.moveTo(p,f),a.lineTo(p+Math.cos(x)*m,f+Math.sin(x)*m),a.stroke()}return r}createEndpaperCanvas(){const{width:e,height:t}=qe,r=document.createElement("canvas");r.width=e,r.height=t;const a=r.getContext("2d");a.drawImage(this.basePaperCanvas,0,0),a.fillStyle="rgba(196, 168, 124, 0.14)",a.fillRect(0,0,e,t),a.strokeStyle="rgba(166, 130, 68, 0.46)",a.lineWidth=2.4,a.strokeRect(72,72,e-144,t-144),a.lineWidth=1.2,a.strokeRect(86,86,e-172,t-172);const l=a.createLinearGradient(e-135,0,e,0);l.addColorStop(0,"rgba(60, 36, 20, 0)"),l.addColorStop(.7,"rgba(60, 36, 20, 0.10)"),l.addColorStop(1,"rgba(42, 24, 12, 0.30)"),a.fillStyle=l,a.fillRect(e-135,0,135,t);const h=e*.5,u=t*.5;return a.strokeStyle="rgba(166, 130, 68, 0.52)",a.fillStyle="rgba(166, 130, 68, 0.52)",a.lineWidth=1.8,a.beginPath(),a.moveTo(h-110,u),a.lineTo(h-22,u),a.moveTo(h+22,u),a.lineTo(h+110,u),a.stroke(),a.beginPath(),a.moveTo(h,u-10),a.lineTo(h+10,u),a.lineTo(h,u+10),a.lineTo(h-10,u),a.closePath(),a.stroke(),a.beginPath(),a.arc(h,u,3,0,Math.PI*2),a.fill(),r}getEndpaperTexture(){const e="__endpaper__",t=this.cache.get(e);if(t)return t;const r=new ed(this.endpaperCanvas);return r.colorSpace=wn,r.anisotropy=this.maxAnisotropy,r.needsUpdate=!0,this.cache.set(e,r),r}getPageTexture(e,t,r,a){if(!e)return this.getEndpaperTexture();const l=`${a}:${t}:${e.pageNumber}:${e.isBlank?"b":"p"}:${r}`,h=this.cache.get(l);if(h)return this.cache.delete(l),this.cache.set(l,h),h;const{width:u,height:p}=qe,f=document.createElement("canvas");f.width=u,f.height=p;const m=f.getContext("2d");if(m.drawImage(this.basePaperCanvas,0,0),t==="left"){const S=m.createLinearGradient(u-140,0,u,0);S.addColorStop(0,"rgba(54, 34, 18, 0)"),S.addColorStop(.68,"rgba(54, 34, 18, 0.08)"),S.addColorStop(1,"rgba(40, 22, 10, 0.27)"),m.fillStyle=S,m.fillRect(u-140,0,140,p);const g=m.createLinearGradient(0,0,28,0);g.addColorStop(0,"rgba(130, 98, 56, 0.16)"),g.addColorStop(1,"rgba(130, 98, 56, 0)"),m.fillStyle=g,m.fillRect(0,0,28,p)}else{const S=m.createLinearGradient(0,0,140,0);S.addColorStop(0,"rgba(40, 22, 10, 0.27)"),S.addColorStop(.32,"rgba(54, 34, 18, 0.08)"),S.addColorStop(1,"rgba(54, 34, 18, 0)"),m.fillStyle=S,m.fillRect(0,0,140,p);const g=m.createLinearGradient(u-28,0,u,0);g.addColorStop(0,"rgba(130, 98, 56, 0)"),g.addColorStop(1,"rgba(130, 98, 56, 0.16)"),m.fillStyle=g,m.fillRect(u-28,0,28,p)}const x=t==="left"?qe.marginOuter:qe.marginInner,v=t==="left"?qe.marginInner:qe.marginOuter,y=u-x-v,M=x+y/2;if(!e.isBlank){m.strokeStyle="rgba(182, 148, 86, 0.22)",m.lineWidth=1.1,m.strokeRect(x-30,qe.marginTop-42,y+60,p-qe.marginTop-qe.marginBottom+94),m.textBaseline="top",m.textAlign="left";for(const g of e.blocks){if(g.kind==="rule"){const P=g.y+8;m.strokeStyle="rgba(182, 146, 82, 0.65)",m.fillStyle=yi.antiqueGold,m.lineWidth=1.5,m.beginPath(),m.moveTo(x,P),m.lineTo(M-18,P),m.moveTo(M+18,P),m.lineTo(x+y,P),m.stroke(),m.beginPath(),m.moveTo(M,P-5.5),m.lineTo(M+5.5,P),m.lineTo(M,P+5.5),m.lineTo(M-5.5,P),m.closePath(),m.fill();continue}if(g.kind==="end-ornament"){const P=g.y;m.strokeStyle="rgba(176, 138, 72, 0.68)",m.fillStyle="rgba(176, 138, 72, 0.68)",m.lineWidth=1.3,m.beginPath(),m.moveTo(M-90,P),m.lineTo(M-24,P),m.moveTo(M+24,P),m.lineTo(M+90,P),m.stroke(),[-12,0,12].forEach((L,b)=>{const O=b===1?6:3.5;m.beginPath(),m.moveTo(M+L,P-O),m.lineTo(M+L+O,P),m.lineTo(M+L,P+O),m.lineTo(M+L-O,P),m.closePath(),m.fill()});continue}if(m.font=g.font,m.fillStyle=g.color,g.kind==="section-label"){const P=g.text.split("");let L=x;for(const b of P)m.fillText(b,L,g.y),L+=m.measureText(b).width+3.2}else m.fillText(g.text,x,g.y)}m.font=`italic 500 ${qe.footerFontSize}px ${qe.bodyFontFamily}`,m.fillStyle="rgba(94, 75, 59, 0.76)",m.textAlign="center",m.textBaseline="middle";const S=`${e.pageNumber}`;m.fillText(S,M,qe.footerY),m.strokeStyle="rgba(182, 146, 82, 0.48)",m.lineWidth=1,m.beginPath(),m.moveTo(M-58,qe.footerY),m.lineTo(M-28,qe.footerY),m.moveTo(M+28,qe.footerY),m.lineTo(M+58,qe.footerY),m.stroke()}const E=new ed(f);if(E.colorSpace=wn,E.anisotropy=this.maxAnisotropy,E.needsUpdate=!0,this.cache.set(l,E),this.cache.size>this.maxEntries){const S=this.cache.keys().next().value;if(S&&S!=="__endpaper__"){const g=this.cache.get(S);g==null||g.dispose(),this.cache.delete(S)}}return E}clearPages(){for(const[e,t]of this.cache.entries())e!=="__endpaper__"&&(t.dispose(),this.cache.delete(e))}dispose(){for(const e of this.cache.values())e.dispose();this.cache.clear()}}function Ed(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Cn(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const r=t.getContext("2d");if(!r)throw new Error("Could not create 2D canvas context for procedural texture.");return[t,r]}function Tn(s,e,t){const r=new ed(s);return r.colorSpace=e?wn:$i,r.anisotropy=t,r.needsUpdate=!0,r}function ag(s,e,t){const r=Ed(t),[a,l]=Cn(s,e),[h,u]=Cn(s,e),[p,f]=Cn(s,e),m=l.createLinearGradient(0,0,s,e);m.addColorStop(0,"#4A2D1E"),m.addColorStop(.42,yi.leatherBrown),m.addColorStop(.75,"#462A1B"),m.addColorStop(1,yi.darkBrown),l.fillStyle=m,l.fillRect(0,0,s,e),u.fillStyle="#808080",u.fillRect(0,0,s,e),f.fillStyle="#C8C8C8",f.fillRect(0,0,s,e);for(let y=0;y<65;y+=1){const M=r()*s,E=r()*e,S=60+r()*210,g=r()>.45,P=l.createRadialGradient(M,E,4,M,E,S);P.addColorStop(0,g?"rgba(116, 73, 46, 0.16)":"rgba(32, 17, 10, 0.22)"),P.addColorStop(1,"rgba(0, 0, 0, 0)"),l.fillStyle=P,l.beginPath(),l.arc(M,E,S,0,Math.PI*2),l.fill();const L=f.createRadialGradient(M,E,4,M,E,S);L.addColorStop(0,g?"rgba(165, 165, 165, 0.18)":"rgba(225, 225, 225, 0.16)"),L.addColorStop(1,"rgba(195, 195, 195, 0)"),f.fillStyle=L,f.beginPath(),f.arc(M,E,S,0,Math.PI*2),f.fill()}const x=Math.floor(s*e/145);for(let y=0;y<x;y+=1){const M=r()*s,E=r()*e,S=2.6+r()*4.8,g=2.2+r()*4,P=r()*Math.PI,L=r();l.save(),l.translate(M,E),l.rotate(P),l.fillStyle=L>.5?"rgba(28, 14, 8, 0.20)":"rgba(122, 78, 49, 0.10)",l.beginPath(),l.ellipse(0,0,S,g,0,0,Math.PI*2),l.fill(),l.fillStyle=`rgba(110, 70, 44, ${.06+r()*.08})`,l.beginPath(),l.ellipse(-S*.18,-g*.18,S*.55,g*.52,0,0,Math.PI*2),l.fill(),l.restore(),u.save(),u.translate(M,E),u.rotate(P),u.fillStyle=`rgba(${Math.floor(145+r()*65)}, ${Math.floor(145+r()*65)}, ${Math.floor(145+r()*65)}, 0.45)`,u.beginPath(),u.ellipse(0,0,S*.9,g*.9,0,0,Math.PI*2),u.fill(),u.restore(),f.save(),f.translate(M,E),f.rotate(P),f.fillStyle="rgba(148, 148, 148, 0.16)",f.beginPath(),f.ellipse(0,0,S*.72,g*.72,0,0,Math.PI*2),f.fill(),f.restore()}for(let y=0;y<42;y+=1){const M=r()*s,E=r()*e,S=(r()-.5)*Math.PI,g=40+r()*140,P=M+Math.cos(S)*g,L=E+Math.sin(S)*g,b=(M+P)/2+(r()-.5)*32,O=(E+L)/2+(r()-.5)*32;l.strokeStyle="rgba(26, 13, 7, 0.18)",l.lineWidth=.8+r()*1.1,l.beginPath(),l.moveTo(M,E),l.quadraticCurveTo(b,O,P,L),l.stroke(),u.strokeStyle="rgba(65, 65, 65, 0.35)",u.lineWidth=1.2,u.beginPath(),u.moveTo(M,E),u.quadraticCurveTo(b,O,P,L),u.stroke()}const v=l.createRadialGradient(s*.48,e*.46,s*.25,s*.5,e*.5,e*.65);return v.addColorStop(0,"rgba(0, 0, 0, 0)"),v.addColorStop(1,"rgba(22, 11, 6, 0.55)"),l.fillStyle=v,l.fillRect(0,0,s,e),{albedoCanvas:a,bumpCanvas:h,roughCanvas:p}}function kl(s,e,t,r,a,l,h){s.save(),s.translate(e,t),s.scale(r,a),s.strokeStyle=l,s.fillStyle=l,s.lineWidth=h,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(0,88),s.lineTo(0,0),s.lineTo(88,0),s.stroke(),s.beginPath(),s.moveTo(14,70),s.lineTo(14,14),s.lineTo(70,14),s.stroke(),s.beginPath(),s.moveTo(14,52),s.bezierCurveTo(34,48,48,34,52,14),s.stroke(),s.beginPath(),s.moveTo(14,14),s.lineTo(38,38),s.stroke(),s.beginPath(),s.moveTo(42,34),s.lineTo(50,42),s.lineTo(42,50),s.lineTo(34,42),s.closePath(),s.fill(),s.restore()}function eT(s,e,t){const r=e.trim().split(/\s+/).filter(Boolean);if(r.length===0)return["Specially For You, Anika"];if(e.trim()==="Specially For You, Anika")return["Specially","For You,","Anika"];const a=[];let l="";for(const h of r){const u=l?`${l} ${h}`:h;l&&s.measureText(u).width>t?(a.push(l),l=h):l=u}return l&&a.push(l),a}function og(s,e){const a=ag(1024,1408,4219),l=Tn(a.albedoCanvas,!0,e),h=Tn(a.bumpCanvas,!1,e),u=Tn(a.roughCanvas,!1,e),[p,f]=Cn(1024,1408);f.drawImage(a.albedoCanvas,0,0);const[m,x]=Cn(1024,1408);x.drawImage(a.bumpCanvas,0,0);const[v,y]=Cn(1024,1408);y.drawImage(a.roughCanvas,0,0);const[M,E]=Cn(1024,1408);E.fillStyle="#0D0D0D",E.fillRect(0,0,1024,1408);const S=f.createLinearGradient(0,0,125,0);S.addColorStop(0,"rgba(18, 9, 4, 0.42)"),S.addColorStop(.58,"rgba(18, 9, 4, 0.08)"),S.addColorStop(.68,"rgba(18, 9, 4, 0.48)"),S.addColorStop(.76,"rgba(116, 74, 46, 0.22)"),S.addColorStop(1,"rgba(0, 0, 0, 0)"),f.fillStyle=S,f.fillRect(0,0,125,1408),x.fillStyle="rgba(40, 40, 40, 0.65)",x.fillRect(78,0,10,1408);const g=f.createLinearGradient(120,180,904,1228);g.addColorStop(0,"#DFBE74"),g.addColorStop(.32,yi.antiqueGold),g.addColorStop(.58,"#E3C681"),g.addColorStop(.84,"#B38D48"),g.addColorStop(1,"#D6B46A");const P=(k,it,Qe,rt,Ge,vt)=>{const D=Qe+48,w=Qe,ne=1024-Qe*2-48,me=1408-Qe*2;k.strokeStyle=it,k.lineWidth=Ge,k.strokeRect(D,w,ne,me);const ge=rt+48,de=rt,Ve=1024-rt*2-48,Ce=1408-rt*2;k.lineWidth=vt,k.strokeRect(ge,de,Ve,Ce),kl(k,ge+10,de+10,1,1,it,vt*.9),kl(k,ge+Ve-10,de+10,-1,1,it,vt*.9),kl(k,ge+10,de+Ce-10,1,-1,it,vt*.9),kl(k,ge+Ve-10,de+Ce-10,-1,-1,it,vt*.9)};f.save(),f.translate(2,3),P(f,"rgba(18, 9, 4, 0.72)",72,92,5.5,2.8),f.restore(),P(f,g,72,92,4.5,2.4),P(E,"#E8E8E8",72,92,5,3),P(y,"#3D3D3D",72,92,5,3),P(x,"#303030",72,92,7.5,5),P(x,"#DCDCDC",72,92,3.2,2);const L=1024*.5+24,b=1408*.44,O=(k,it,Qe,rt,Ge)=>{k.strokeStyle=rt,k.fillStyle=rt,k.lineWidth=Ge,k.beginPath(),k.moveTo(L-Qe,it),k.lineTo(L-18,it),k.moveTo(L+18,it),k.lineTo(L+Qe,it),k.stroke(),k.beginPath(),k.moveTo(L,it-7),k.lineTo(L+7,it),k.lineTo(L,it+7),k.lineTo(L-7,it),k.closePath(),k.fill()},F=90,U=112,G=`600 ${F}px ${qe.displayFontFamily}`;f.font=G;const R=eT(f,s,714),C=R.length*U,z=b-C/2-58,Q=b+C/2+44;f.save(),f.translate(1.5,2.5),O(f,z,175,"rgba(18, 9, 4, 0.78)",3.5),O(f,Q,175,"rgba(18, 9, 4, 0.78)",3.5),f.restore(),O(f,z,175,g,2.6),O(f,Q,175,g,2.6),O(E,z,175,"#E6E6E6",3.4),O(E,Q,175,"#E6E6E6",3.4),O(y,z,175,"#3A3A3A",3.4),O(y,Q,175,"#3A3A3A",3.4),O(x,z,175,"#2E2E2E",5),O(x,Q,175,"#2E2E2E",5);const $=(k,it,Qe=0,rt=0,Ge=F)=>{k.font=`600 ${Ge}px ${qe.displayFontFamily}`,k.textAlign="center",k.textBaseline="middle",k.fillStyle=it,R.forEach((vt,je)=>{const D=b-C/2+(je+.5)*U;R.length===3&&je===2&&vt.toLowerCase()==="anika"?k.font=`700 ${Math.round(Ge*1.18)}px ${qe.displayFontFamily}`:k.font=`600 ${Ge}px ${qe.displayFontFamily}`,k.fillText(vt,L+Qe,D+rt)})};$(f,"rgba(16, 8, 4, 0.85)",2.5,4),$(f,"#8E6D33",1,1.5),$(f,g,0,0),$(f,"rgba(255, 240, 196, 0.35)",-.8,-.8),$(E,"#EFEFEF",0,0),$(y,"#353535",0,0),$(x,"#202020",1.5,2.5),$(x,"#E8E8E8",0,0);const re=1188;f.save(),f.strokeStyle="rgba(198, 161, 91, 0.78)",f.fillStyle=g,f.lineWidth=2,f.beginPath(),f.moveTo(L,re-14),f.lineTo(L+14,re),f.lineTo(L,re+14),f.lineTo(L-14,re),f.closePath(),f.stroke(),f.beginPath(),f.arc(L,re,4,0,Math.PI*2),f.fill(),f.restore();const se=256,ee=1408,he=ag(se,ee,8191),[H,oe]=Cn(se,ee);oe.drawImage(he.albedoCanvas,0,0);const[q,N]=Cn(se,ee);N.drawImage(he.bumpCanvas,0,0);const[ie,Ae]=Cn(se,ee);Ae.fillStyle="#0D0D0D",Ae.fillRect(0,0,se,ee);const J=oe.createLinearGradient(0,0,se,0);J.addColorStop(0,"rgba(18, 9, 4, 0.55)"),J.addColorStop(.28,"rgba(116, 73, 46, 0.14)"),J.addColorStop(.5,"rgba(130, 82, 52, 0.22)"),J.addColorStop(.75,"rgba(20, 10, 5, 0.12)"),J.addColorStop(1,"rgba(18, 9, 4, 0.55)"),oe.fillStyle=J,oe.fillRect(0,0,se,ee);const fe=[180,420,704,988,1228],xe=oe.createLinearGradient(0,0,se,0);xe.addColorStop(0,"#9E7B3B"),xe.addColorStop(.5,"#E4C882"),xe.addColorStop(1,"#9E7B3B");for(const k of fe){const it=oe.createLinearGradient(0,k-22,0,k+22);it.addColorStop(0,"rgba(16, 8, 4, 0.65)"),it.addColorStop(.32,"rgba(116, 72, 46, 0.35)"),it.addColorStop(.55,"rgba(138, 90, 58, 0.30)"),it.addColorStop(1,"rgba(16, 8, 4, 0.7)"),oe.fillStyle=it,oe.fillRect(0,k-22,se,44),oe.fillStyle=xe,oe.fillRect(22,k-29,se-44,4),oe.fillRect(22,k+25,se-44,4),Ae.fillStyle="#E8E8E8",Ae.fillRect(22,k-29,se-44,5),Ae.fillRect(22,k+25,se-44,5);const Qe=N.createLinearGradient(0,k-24,0,k+24);Qe.addColorStop(0,"#383838"),Qe.addColorStop(.5,"#EBEBEB"),Qe.addColorStop(1,"#383838"),N.fillStyle=Qe,N.fillRect(0,k-24,se,48)}const _e=Tn(p,!0,e),we=Tn(M,!1,e),Le=Tn(v,!1,e),Ke=Tn(m,!1,e),St=Tn(H,!0,e),ct=Tn(ie,!1,e),Tt=Tn(q,!1,e);return{plainMap:l,frontMap:_e,frontMetalnessMap:we,frontRoughnessMap:Le,frontBumpMap:Ke,plainBumpMap:h,plainRoughnessMap:u,spineMap:St,spineMetalnessMap:ct,spineBumpMap:Tt,dispose:()=>{l.dispose(),_e.dispose(),we.dispose(),Le.dispose(),Ke.dispose(),h.dispose(),u.dispose(),St.dispose(),ct.dispose(),Tt.dispose()}}}function tT(s){const r=Ed(991),[a,l]=Cn(512,512),[h,u]=Cn(512,512),[p,f]=Cn(512,512),m=l.createLinearGradient(0,0,512,0);m.addColorStop(0,"#B58D45"),m.addColorStop(.5,"#D8B76E"),m.addColorStop(1,"#A9823C"),l.fillStyle=m,l.fillRect(0,0,512,512),u.fillStyle="#808080",u.fillRect(0,0,512,512),f.fillStyle="#525252",f.fillRect(0,0,512,512);for(let M=0;M<512;M+=2){const E=r();l.fillStyle=E>.55?`rgba(246, 224, 168, ${.18+r()*.16})`:`rgba(116, 84, 34, ${.18+r()*.2})`,l.fillRect(0,M,512,1+(r()>.7?1:0));const S=Math.floor(90+E*110);u.fillStyle=`rgb(${S}, ${S}, ${S})`,u.fillRect(0,M,512,1);const g=Math.floor(62+(1-E)*55);f.fillStyle=`rgb(${g}, ${g}, ${g})`,f.fillRect(0,M,512,1)}const x=Tn(a,!0,s),v=Tn(h,!1,s),y=Tn(p,!1,s);return x.wrapS=x.wrapT=ta,v.wrapS=v.wrapT=ta,y.wrapS=y.wrapT=ta,{map:x,bumpMap:v,roughnessMap:y,dispose:()=>{x.dispose(),v.dispose(),y.dispose()}}}function nT(s){const r=Ed(3107),[a,l]=Cn(1024,1024),[h,u]=Cn(1024,1024),p=l.createRadialGradient(1024*.5,1024*.5,40,1024*.5,1024*.5,1024*.6);p.addColorStop(0,"#322016"),p.addColorStop(.55,"#21140E"),p.addColorStop(1,"#120B07"),l.fillStyle=p,l.fillRect(0,0,1024,1024),u.fillStyle="#B8B8B8",u.fillRect(0,0,1024,1024);for(let x=0;x<360;x+=1){const v=r()*1024,y=.8+r()*3.2;l.strokeStyle=r()>.5?"rgba(66, 42, 27, 0.16)":"rgba(14, 8, 4, 0.24)",l.lineWidth=y,l.beginPath(),l.moveTo(0,v);const M=(r()-.5)*14;l.bezierCurveTo(1024*.3,v+M,1024*.7,v-M,1024,v+(r()-.5)*8),l.stroke(),u.strokeStyle=r()>.5?"rgba(155, 155, 155, 0.14)":"rgba(215, 215, 215, 0.12)",u.lineWidth=y,u.stroke()}const f=Tn(a,!0,s),m=Tn(h,!1,s);return{map:f,roughnessMap:m,dispose:()=>{f.dispose(),m.dispose()}}}function iT(s){const[r,a]=Cn(128,512),l=a.createLinearGradient(0,0,128,0);l.addColorStop(0,"#9E7936"),l.addColorStop(.2,"#CFA95F"),l.addColorStop(.5,"#E2C37E"),l.addColorStop(.8,"#C8A158"),l.addColorStop(1,"#8F6C2F"),a.fillStyle=l,a.fillRect(0,0,128,512),a.strokeStyle="rgba(255, 240, 198, 0.12)",a.lineWidth=1;for(let h=-128;h<640;h+=5)a.beginPath(),a.moveTo(0,h),a.lineTo(128,h+128*.35),a.stroke();return a.fillStyle="rgba(110, 82, 34, 0.55)",a.fillRect(0,0,6,512),a.fillRect(122,0,6,512),Tn(r,!0,s)}const Qn={pageW:qe.worldWidth,pageH:qe.worldHeight,coverPadX:.12,coverPadY:.115,coverThick:.068,stackMaxThick:.44,stackMinVisible:.018,pageSegX:28,pageSegY:12};function lg(s){return s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2}function rT(s){return 1-Math.pow(1-s,3)}function Fl(s){const{pageW:e,pageH:t,pageSegX:r,pageSegY:a}=Qn,l=new da(e,t,r,a);return l.translate(s==="right"?e/2:-e/2,0,0),l.rotateX(-Math.PI/2),l}function cg(s,e,t){const r=s.attributes.position,{pageW:a}=Qn;for(let l=0;l<r.count;l+=1){const h=r.getX(l),u=Math.min(1,Math.max(0,(e==="right"?h:-h)/a)),p=Math.sin(Math.pow(u,.72)*Math.PI)*t;r.setY(l,p)}r.needsUpdate=!0,s.computeVertexNormals()}function sT(s,e,t){const l=s/2,h=[],u=[],p=[];for(let x=0;x<=1;x+=1){const v=x/1,y=-1.593+v*e;for(let M=0;M<=24;M+=1){const E=M/24,S=Math.PI*.5+E*Math.PI,g=Math.cos(S)*t,P=l+Math.sin(S)*l;h.push(g,P,y),u.push(E,1-v)}}const f=25;for(let x=0;x<1;x+=1)for(let v=0;v<24;v+=1){const y=x*f+v,M=y+1,E=y+f,S=E+1;p.push(y,E,M,M,E,S)}const m=new Di;return m.setAttribute("position",new Wn(h,3)),m.setAttribute("uv",new Wn(u,2)),m.setIndex(p),m.computeVertexNormals(),m}function ug(s){const{pageH:e,stackMaxThick:t,coverThick:r}=Qn,a=e/2,l=r+t*.94,h=[new X(.18,l-.04,-a*.96),new X(.28,l-.03,-a*.1),new X(.34,l-.03,a*.65),new X(.38,l-.08,a+.035),new X(.41,l*.48,a+.11),new X(.46,.022,a+.24),new X(.56,.012,a+.52),new X(.48,.01,a+.8)],u=[new X(0,r+.03,-a*.98),new X(0,r+.035,-a*.15),new X(0,r+.035,a*.52),new X(0,r+.025,a+.03),new X(.01,.038,a+.16),new X(.03,.014,a+.42),new X(.08,.011,a+.72),new X(.02,.01,a+.96)],p=h.map((S,g)=>S.clone().lerp(u[g],s)),f=new Xy(p),m=36,x=.14,v=[],y=[],M=[];for(let S=0;S<=m;S+=1){const g=S/m,P=f.getPoint(g),L=f.getTangent(g).normalize(),b=new X(0,1,0),O=new X().crossVectors(L,b);O.lengthSq()<.001?O.set(1,0,0):O.normalize();const F=g>.94?(g-.94)/.06:0,U=P.clone().addScaledVector(O,-x/2),G=P.clone().addScaledVector(L,-F*.09),R=P.clone().addScaledVector(O,x/2);if(v.push(U.x,U.y,U.z),v.push(G.x,G.y,G.z),v.push(R.x,R.y,R.z),y.push(0,g,.5,g,1,g),S<m){const C=S*3,z=C+3;M.push(C,z,C+1,C+1,z,z+1),M.push(C+1,z+1,C+2,C+2,z+1,z+2)}}const E=new Di;return E.setAttribute("position",new Wn(v,3)),E.setAttribute("uv",new Wn(y,2)),E.setIndex(M),E.computeVertexNormals(),E}class aT{constructor(e,t,r={}){Ue(this,"container");Ue(this,"renderer");Ue(this,"scene");Ue(this,"camera");Ue(this,"controls");Ue(this,"callbacks");Ue(this,"isMobile");Ue(this,"leatherTextures");Ue(this,"gildedTextures");Ue(this,"deskTextures");Ue(this,"ribbonTexture");Ue(this,"pageCache");Ue(this,"bookRoot",new br);Ue(this,"spineGroup",new br);Ue(this,"frontCoverHinge",new br);Ue(this,"leftStackMesh");Ue(this,"rightStackMesh");Ue(this,"leftStaticPage");Ue(this,"rightStaticPage");Ue(this,"turningGroup",new br);Ue(this,"turningFrontMesh");Ue(this,"turningBackMesh");Ue(this,"turningFrontBase");Ue(this,"turningBackBase");Ue(this,"ribbonMesh");Ue(this,"frontCoverMesh");Ue(this,"closedHitMeshes",[]);Ue(this,"leftStaticMat");Ue(this,"rightStaticMat");Ue(this,"turningFrontMat");Ue(this,"turningBackMat");Ue(this,"stackEdgeMaterial");Ue(this,"stackCreamTopMaterial");Ue(this,"frontCoverFrontMat");Ue(this,"pages",[]);Ue(this,"contentRevision",0);Ue(this,"currentSpread",0);Ue(this,"isOpen",!1);Ue(this,"openProgress",0);Ue(this,"targetOpenProgress",0);Ue(this,"focusSide","both");Ue(this,"turnAnim",null);Ue(this,"pendingSpread",null);Ue(this,"animFrameId",0);Ue(this,"lastTime",0);Ue(this,"isDisposed",!1);Ue(this,"ribbonRebuildProgress",-1);Ue(this,"cameraGoalPos",new X(.75,5.2,4.15));Ue(this,"cameraGoalTarget",new X(0,.25,.08));Ue(this,"cameraTweenActive",!0);Ue(this,"userIsOrbiting",!1);Ue(this,"raycaster",new Jy);Ue(this,"pointer",new ft);Ue(this,"pointerDownPos",{x:0,y:0});Ue(this,"pointerDownTime",0);Ue(this,"activePointerId",null);Ue(this,"handleContextLost",e=>{var t,r;e.preventDefault(),(r=(t=this.callbacks).onWebGLContextLost)==null||r.call(t)});Ue(this,"handleResize",()=>{if(this.isDisposed)return;const e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.updateCameraGoal(!1)});Ue(this,"handlePointerMove",e=>{if(!(this.isDisposed||this.userIsOrbiting))if(this.updatePointerCoords(e),this.raycaster.setFromCamera(this.pointer,this.camera),this.isOpen){const t=this.raycaster.intersectObjects([this.leftStaticPage,this.rightStaticPage],!1);this.renderer.domElement.style.cursor=t.length>0?"pointer":"grab"}else{const t=this.raycaster.intersectObjects(this.closedHitMeshes,!0);this.renderer.domElement.style.cursor=t.length>0?"pointer":"grab"}});Ue(this,"handlePointerDown",e=>{this.activePointerId=e.pointerId,this.pointerDownPos={x:e.clientX,y:e.clientY},this.pointerDownTime=performance.now()});Ue(this,"handlePointerUp",e=>{var p,f,m,x,v,y,M,E;if(this.activePointerId!==e.pointerId)return;this.activePointerId=null;const t=e.clientX-this.pointerDownPos.x,r=e.clientY-this.pointerDownPos.y,a=Math.hypot(t,r),l=performance.now()-this.pointerDownTime;if(this.isOpen&&l<420&&Math.abs(t)>58&&Math.abs(r)<50){(f=(p=this.callbacks).onPageZoneClick)==null||f.call(p,t<0?"next":"prev");return}if(a>8||l>450)return;if(this.updatePointerCoords(e),this.raycaster.setFromCamera(this.pointer,this.camera),!this.isOpen){this.raycaster.intersectObjects(this.closedHitMeshes,!0).length>0&&((x=(m=this.callbacks).onCoverClick)==null||x.call(m));return}const h=this.leftStaticPage.visible?this.raycaster.intersectObject(this.leftStaticPage,!1):[],u=this.rightStaticPage.visible?this.raycaster.intersectObject(this.rightStaticPage,!1):[];h.length>0?(y=(v=this.callbacks).onPageZoneClick)==null||y.call(v,"prev"):u.length>0&&((E=(M=this.callbacks).onPageZoneClick)==null||E.call(M,"next"))});Ue(this,"animate",e=>{var r,a,l,h;if(this.isDisposed)return;this.animFrameId=requestAnimationFrame(this.animate);const t=Math.min(.05,Math.max(.001,(e-this.lastTime)/1e3));if(this.lastTime=e,Math.abs(this.openProgress-this.targetOpenProgress)>8e-4){const u=this.targetOpenProgress>this.openProgress?1.15:1.35,p=t*u;this.targetOpenProgress>this.openProgress?this.openProgress=Math.min(this.targetOpenProgress,this.openProgress+p):this.openProgress=Math.max(this.targetOpenProgress,this.openProgress-p),this.syncGeometryToState(),Math.abs(this.openProgress-this.targetOpenProgress)<=8e-4&&(this.openProgress=this.targetOpenProgress,this.syncGeometryToState(),(a=(r=this.callbacks).onOpenStateComplete)==null||a.call(r,this.openProgress>=.5))}if(this.openProgress<.05?this.bookRoot.rotation.y=Math.sin(e*45e-5)*.018:this.bookRoot.rotation.y=ts.lerp(this.bookRoot.rotation.y,0,t*6),this.turnAnim){this.turnAnim.progress+=t/this.turnAnim.duration;const u=Math.min(1,this.turnAnim.progress),p=this.turnAnim.direction==="next"?u:1-u;if(this.updateTurningLeafPose(p),u>=1){const f=this.turnAnim.toSpread;if(this.currentSpread=f,this.turnAnim=null,this.turningGroup.visible=!1,this.applySpreadTextures(f),this.syncGeometryToState(),(h=(l=this.callbacks).onTurnComplete)==null||h.call(l,f),this.pendingSpread!==null&&this.pendingSpread!==f){const m=this.pendingSpread;this.pendingSpread=null,this.goToSpread(m,!0)}else this.pendingSpread=null}}if(this.cameraTweenActive){const u=rT(Math.min(1,t*4.2));this.camera.position.lerp(this.cameraGoalPos,u),this.controls.target.lerp(this.cameraGoalTarget,u),this.camera.position.distanceTo(this.cameraGoalPos)<.015&&this.controls.target.distanceTo(this.cameraGoalTarget)<.015&&(this.cameraTweenActive=!1)}this.controls.update(),this.renderer.render(this.scene,this.camera)});this.container=e,this.callbacks=r,this.isMobile=window.innerWidth<768;const a=Math.max(1,e.clientWidth),l=Math.max(1,e.clientHeight);this.renderer=new F1({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.isMobile?1.5:2)),this.renderer.setSize(a,l),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=_g,this.renderer.toneMapping=yg,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=wn,e.appendChild(this.renderer.domElement);const h=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());this.scene=new Gy,this.scene.background=new Ct("#160E09"),this.scene.fog=new _d("#160E09",11,22),this.camera=new ai(34,a/l,.1,45),this.camera.position.set(.85,5.1,4.15),this.controls=new z1(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.enablePan=!1,this.controls.minDistance=2.6,this.controls.maxDistance=11.2,this.controls.minPolarAngle=.06,this.controls.maxPolarAngle=Math.PI*.42,this.controls.minAzimuthAngle=-Math.PI*.36,this.controls.maxAzimuthAngle=Math.PI*.36,this.controls.target.set(0,.24,.08),this.controls.addEventListener("start",()=>{this.userIsOrbiting=!0,this.cameraTweenActive=!1}),this.controls.addEventListener("end",()=>{this.userIsOrbiting=!1}),this.leatherTextures=og(t,h),this.gildedTextures=tT(h),this.deskTextures=nT(h),this.ribbonTexture=iT(h),this.pageCache=new J1(h);const u=new da(24,18),p=new Zn({map:this.deskTextures.map,roughnessMap:this.deskTextures.roughnessMap,roughness:.78,metalness:.06}),f=new Xt(u,p);f.rotation.x=-Math.PI/2,f.position.y=0,f.receiveShadow=!0,this.scene.add(f);const m=new $y("#FFF0D4","#3A2315",.78);this.scene.add(m);const x=new sh("#FFE5B8",1.85);x.position.set(4.2,7.6,4.4),x.castShadow=!0;const v=this.isMobile?1024:2048;x.shadow.mapSize.set(v,v),x.shadow.camera.near=1,x.shadow.camera.far=18;const y=4.5;x.shadow.camera.left=-y,x.shadow.camera.right=y,x.shadow.camera.top=y,x.shadow.camera.bottom=-y,x.shadow.bias=-5e-4,x.shadow.normalBias=.015,this.scene.add(x);const M=new sh("#F2CFA0",.68);M.position.set(-4.8,3.8,-3.2),this.scene.add(M);const E=new sh("#FFF3DC",.26);E.position.set(0,8,1.5),this.scene.add(E);const S=new Zn({map:this.leatherTextures.plainMap,bumpMap:this.leatherTextures.plainBumpMap,bumpScale:.018,roughnessMap:this.leatherTextures.plainRoughnessMap,roughness:.78,metalness:.08});this.frontCoverFrontMat=new Zn({map:this.leatherTextures.frontMap,metalnessMap:this.leatherTextures.frontMetalnessMap,roughnessMap:this.leatherTextures.frontRoughnessMap,bumpMap:this.leatherTextures.frontBumpMap,bumpScale:.022,roughness:.84,metalness:.92});const g=new Zn({map:this.pageCache.getEndpaperTexture(),roughness:.9,metalness:.02}),P=new Zn({map:this.leatherTextures.spineMap,metalnessMap:this.leatherTextures.spineMetalnessMap,bumpMap:this.leatherTextures.spineBumpMap,bumpScale:.026,roughness:.68,metalness:.88,side:_i});this.stackEdgeMaterial=new Zn({map:this.gildedTextures.map,bumpMap:this.gildedTextures.bumpMap,bumpScale:.012,roughnessMap:this.gildedTextures.roughnessMap,roughness:.36,metalness:.78}),this.stackCreamTopMaterial=new Zn({color:yi.creamPaper,roughness:.92,metalness:0}),this.leftStaticMat=new Zn({color:"#FFFFFF",roughness:.9,metalness:.01}),this.rightStaticMat=new Zn({color:"#FFFFFF",roughness:.9,metalness:.01}),this.turningFrontMat=new Zn({color:"#FFFFFF",roughness:.9,metalness:.01}),this.turningBackMat=new Zn({color:"#FFFFFF",roughness:.9,metalness:.01});const{pageW:L,pageH:b,coverPadX:O,coverPadY:F,coverThick:U,stackMaxThick:G}=Qn,R=L+O,C=b+F*2,z=U*2+G,Q=new bi(R,U,C),$=[S,S,g,S,S,S],re=new Xt(Q,$);re.position.set(R/2,U/2,0),re.castShadow=!0,re.receiveShadow=!0,this.bookRoot.add(re),this.closedHitMeshes.push(re);const se=sT(z,C,.14),ee=new Xt(se,P);ee.position.set(0,0,0),ee.castShadow=!0,ee.receiveShadow=!0,this.spineGroup.add(ee),this.closedHitMeshes.push(ee);const he=new Xt(new bi(.16,U,C),S);he.position.set(0,U/2,0),he.receiveShadow=!0,this.bookRoot.add(he);const H=new Zn({color:yi.antiqueGold,roughness:.58,metalness:.52}),oe=new xd(.032,.032,.08,12);oe.rotateZ(Math.PI/2);const q=new Xt(oe,H);q.position.set(.02,U+G-.02,-b/2+.015);const N=q.clone();N.position.z=b/2-.015,this.spineGroup.add(q,N),this.bookRoot.add(this.spineGroup),this.frontCoverHinge.position.set(0,z-U*.5,0);const ie=new bi(R,U,C),Ae=[S,S,this.frontCoverFrontMat,g,S,S];this.frontCoverMesh=new Xt(ie,Ae),this.frontCoverMesh.position.set(R/2,0,0),this.frontCoverMesh.castShadow=!0,this.frontCoverMesh.receiveShadow=!0,this.frontCoverHinge.add(this.frontCoverMesh),this.closedHitMeshes.push(this.frontCoverMesh),this.bookRoot.add(this.frontCoverHinge);const J=new bi(L,1,b),fe=[this.stackEdgeMaterial,this.stackCreamTopMaterial,this.stackCreamTopMaterial,this.stackCreamTopMaterial,this.stackEdgeMaterial,this.stackEdgeMaterial];this.rightStackMesh=new Xt(J,fe),this.rightStackMesh.castShadow=!0,this.rightStackMesh.receiveShadow=!0,this.bookRoot.add(this.rightStackMesh),this.closedHitMeshes.push(this.rightStackMesh);const xe=new bi(L,1,b),_e=[this.stackCreamTopMaterial,this.stackEdgeMaterial,this.stackCreamTopMaterial,this.stackCreamTopMaterial,this.stackEdgeMaterial,this.stackEdgeMaterial];this.leftStackMesh=new Xt(xe,_e),this.leftStackMesh.castShadow=!0,this.leftStackMesh.receiveShadow=!0,this.leftStackMesh.visible=!1,this.bookRoot.add(this.leftStackMesh);const we=Fl("left");cg(we,"left",.055),this.leftStaticPage=new Xt(we,this.leftStaticMat),this.leftStaticPage.castShadow=!0,this.leftStaticPage.receiveShadow=!0,this.leftStaticPage.visible=!1,this.bookRoot.add(this.leftStaticPage);const Le=Fl("right");cg(Le,"right",.055),this.rightStaticPage=new Xt(Le,this.rightStaticMat),this.rightStaticPage.castShadow=!0,this.rightStaticPage.receiveShadow=!0,this.bookRoot.add(this.rightStaticPage);const Ke=Fl("right"),St=Fl("right"),ct=St.index;for(let it=0;it<ct.count;it+=3){const Qe=ct.getX(it+1),rt=ct.getX(it+2);ct.setX(it+1,rt),ct.setX(it+2,Qe)}ct.needsUpdate=!0;const Tt=St.attributes.uv;for(let it=0;it<Tt.count;it+=1)Tt.setX(it,1-Tt.getX(it));Tt.needsUpdate=!0,St.computeVertexNormals(),this.turningFrontBase=new Float32Array(Ke.attributes.position.array),this.turningBackBase=new Float32Array(St.attributes.position.array),this.turningFrontMesh=new Xt(Ke,this.turningFrontMat),this.turningBackMesh=new Xt(St,this.turningBackMat),this.turningFrontMesh.castShadow=!0,this.turningFrontMesh.receiveShadow=!0,this.turningBackMesh.castShadow=!0,this.turningBackMesh.receiveShadow=!0,this.turningGroup.add(this.turningFrontMesh,this.turningBackMesh),this.turningGroup.visible=!1,this.bookRoot.add(this.turningGroup);const k=new Zn({map:this.ribbonTexture,roughness:.42,metalness:.56,side:_i});this.ribbonMesh=new Xt(ug(0),k),this.ribbonMesh.castShadow=!0,this.ribbonMesh.receiveShadow=!0,this.bookRoot.add(this.ribbonMesh),this.scene.add(this.bookRoot),this.syncGeometryToState(),this.updateCameraGoal(!0),this.bindEvents(),this.lastTime=performance.now(),this.animate(this.lastTime)}bindEvents(){window.addEventListener("resize",this.handleResize);const e=this.renderer.domElement;e.addEventListener("pointerdown",this.handlePointerDown),e.addEventListener("pointerup",this.handlePointerUp),e.addEventListener("pointermove",this.handlePointerMove),e.addEventListener("webglcontextlost",this.handleContextLost)}updatePointerCoords(e){const t=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1}setPages(e,t){this.pages=e,this.contentRevision=t,this.pageCache.clearPages();const r=Math.max(0,Ol(e.length)-1);this.currentSpread>r&&(this.currentSpread=r),this.applySpreadTextures(this.currentSpread),this.syncGeometryToState()}updateCoverTitle(e){const t=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),r=og(e,t),a=this.frontCoverFrontMat.map,l=this.frontCoverFrontMat.metalnessMap,h=this.frontCoverFrontMat.roughnessMap,u=this.frontCoverFrontMat.bumpMap;this.frontCoverFrontMat.map=r.frontMap,this.frontCoverFrontMat.metalnessMap=r.frontMetalnessMap,this.frontCoverFrontMat.roughnessMap=r.frontRoughnessMap,this.frontCoverFrontMat.bumpMap=r.frontBumpMap,this.frontCoverFrontMat.needsUpdate=!0,a==null||a.dispose(),l==null||l.dispose(),h==null||h.dispose(),u==null||u.dispose(),r.plainMap.dispose(),r.plainBumpMap.dispose(),r.plainRoughnessMap.dispose(),r.spineMap.dispose(),r.spineMetalnessMap.dispose(),r.spineBumpMap.dispose()}setOpen(e){this.isOpen=e,this.targetOpenProgress=e?1:0,this.updateCameraGoal(!1)}setFocusSide(e){this.focusSide!==e&&(this.focusSide=e,this.isOpen&&this.updateCameraGoal(!1))}resetCamera(){this.updateCameraGoal(!1)}goToSpread(e,t=!0){const r=Math.max(0,Ol(this.pages.length)-1),a=Math.max(0,Math.min(r,e));if(!t||!this.isOpen||this.openProgress<.72){this.turnAnim=null,this.pendingSpread=null,this.turningGroup.visible=!1,this.currentSpread=a,this.applySpreadTextures(a),this.syncGeometryToState();return}if(a===this.currentSpread&&!this.turnAnim)return;if(this.turnAnim){this.pendingSpread=a;return}const l=a>this.currentSpread?"next":"prev",h=dl(this.currentSpread,this.pages),u=dl(a,this.pages),p=this.pages.length;l==="next"?(this.turningFrontMat.map=this.pageCache.getPageTexture(h.rightPage,"right",p,this.contentRevision),this.turningBackMat.map=this.pageCache.getPageTexture(u.leftPage,"left",p,this.contentRevision),this.turningFrontMat.needsUpdate=!0,this.turningBackMat.needsUpdate=!0,this.rightStaticMat.map=this.pageCache.getPageTexture(u.rightPage,"right",p,this.contentRevision),this.rightStaticMat.needsUpdate=!0):(this.turningBackMat.map=this.pageCache.getPageTexture(h.leftPage,"left",p,this.contentRevision),this.turningFrontMat.map=this.pageCache.getPageTexture(u.rightPage,"right",p,this.contentRevision),this.turningFrontMat.needsUpdate=!0,this.turningBackMat.needsUpdate=!0,this.leftStaticMat.map=this.pageCache.getPageTexture(u.leftPage,"left",p,this.contentRevision),this.leftStaticMat.needsUpdate=!0),this.turningGroup.visible=!0,this.turnAnim={direction:l,fromSpread:this.currentSpread,toSpread:a,progress:0,duration:Math.abs(a-this.currentSpread)>1?.56:.72,targetLeftPage:u.leftPage,targetRightPage:u.rightPage},this.updateTurningLeafPose(l==="next"?0:1)}applySpreadTextures(e){const t=dl(e,this.pages),r=this.pages.length;this.leftStaticMat.map=this.pageCache.getPageTexture(t.leftPage,"left",r,this.contentRevision),this.leftStaticMat.needsUpdate=!0,this.rightStaticMat.map=this.pageCache.getPageTexture(t.rightPage,"right",r,this.contentRevision),this.rightStaticMat.needsUpdate=!0}updateCameraGoal(e){const t=Math.max(1,this.container.clientWidth),r=Math.max(1,this.container.clientHeight),a=t/r,l=a<.88;if(this.isOpen)if(l&&this.focusSide!=="both"){const h=this.focusSide==="left"?-1.075:Qn.pageW*.5,u=Math.max(4.1,3.6/Math.max(a,.45));this.cameraGoalPos.set(h,u*.96,u*.36),this.cameraGoalTarget.set(h,.22,.08)}else{const h=Qn.pageW*2.24,u=Qn.pageH*1.24,p=ts.degToRad(this.camera.fov),f=u/(2*Math.tan(p/2)),m=2*Math.atan(Math.tan(p/2)*a),x=h/(2*Math.tan(m/2)),v=Math.max(f,x,4.35);this.cameraGoalPos.set(0,v*.92,v*.42),this.cameraGoalTarget.set(0,.22,.12)}else{const h=l?1.52:Math.max(1.06,1.38/Math.max(a,.82));this.cameraGoalPos.set(.72*h,4.65*h,3.55*h),this.cameraGoalTarget.set(.04,.28,.36)}e?(this.camera.position.copy(this.cameraGoalPos),this.controls.target.copy(this.cameraGoalTarget),this.controls.update(),this.cameraTweenActive=!1):this.cameraTweenActive=!0}getStackHeights(e){const t=Math.max(1,Ol(this.pages.length)),r=t<=1?.15:Math.min(1,e/(t-1)),a=Qn.stackMaxThick-Qn.stackMinVisible*2,l=Qn.stackMinVisible+a*(.12+.78*r),h=Qn.stackMinVisible+a*(.9-.78*r);return{leftH:l,rightH:h}}syncGeometryToState(){const{pageW:e,coverThick:t,stackMaxThick:r}=Qn,a=lg(this.openProgress);this.bookRoot.position.x=ts.lerp(-e*.5,0,a);const l=Math.PI-.03,h=a*l;this.frontCoverHinge.rotation.z=h;const u=t+r+t*.5,p=t*.5;this.frontCoverHinge.position.y=ts.lerp(u,p,a);const f=ts.lerp(1,.08,a);this.spineGroup.scale.set(f,f,1),this.spineGroup.visible=a<.88;const{leftH:m,rightH:x}=this.getStackHeights(this.currentSpread),v=r,y=dl(this.currentSpread,this.pages),M=y.rightPage!==null,E=ts.lerp(v,M?x:.008,a);this.rightStackMesh.visible=this.openProgress<.5||M,this.rightStackMesh.scale.y=E,this.rightStackMesh.position.set(e/2,t+E/2,0),this.rightStaticPage.position.set(0,t+(M?E+.004:.004),0),this.rightStaticPage.visible=this.openProgress>.04&&M;const S=y.leftPage!==null,g=this.openProgress>.36;if(this.leftStackMesh.visible=g&&S,this.leftStaticPage.visible=g&&S,g&&S&&(this.leftStackMesh.scale.y=m,this.leftStackMesh.position.set(-e/2,t+m/2,0),this.leftStaticPage.position.set(0,t+m+.004,0)),Math.abs(a-this.ribbonRebuildProgress)>.015){this.ribbonRebuildProgress=a;const P=this.ribbonMesh.geometry;this.ribbonMesh.geometry=ug(a),P.dispose()}}updateTurningLeafPose(e){const{pageW:t,pageH:r,coverThick:a}=Qn,{leftH:l,rightH:h}=this.getStackHeights(this.currentSpread),u=a+Math.max(l,h)+.025;this.turningGroup.position.set(0,u,0);const p=lg(e),f=Math.sin(e*Math.PI),m=p*Math.PI,x=(v,y,M)=>{const E=v.geometry.attributes.position;for(let S=0;S<E.count;S+=1){const g=y[S*3],P=y[S*3+2],L=Math.min(1,Math.max(0,g/t)),b=P/(r/2)*.5,O=m-f*L*.24+f*b*L*.14,F=Math.cos(O),U=Math.sin(O),G=Math.sin(L*Math.PI)*f*.28,R=Math.sin(Math.pow(L,.72)*Math.PI)*.055*(1-f),C=g,z=G+R,Q=C*F-z*U,$=C*U+z*F,re=-U*M,se=F*M;E.setXYZ(S,Q+re,$+se+f*.04,P)}E.needsUpdate=!0,v.geometry.computeVertexNormals()};x(this.turningFrontMesh,this.turningFrontBase,.0025),x(this.turningBackMesh,this.turningBackBase,-.0025)}dispose(){this.isDisposed=!0,cancelAnimationFrame(this.animFrameId),window.removeEventListener("resize",this.handleResize);const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.handlePointerDown),e.removeEventListener("pointerup",this.handlePointerUp),e.removeEventListener("pointermove",this.handlePointerMove),e.removeEventListener("webglcontextlost",this.handleContextLost),this.controls.dispose(),this.leatherTextures.dispose(),this.gildedTextures.dispose(),this.deskTextures.dispose(),this.ribbonTexture.dispose(),this.pageCache.dispose(),this.scene.traverse(t=>{t instanceof Xt&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(r=>r.dispose()):t.material.dispose())}),this.renderer.dispose(),e.parentElement===this.container&&this.container.removeChild(e)}}const oT=$e.forwardRef(function({diaryTitle:e,pages:t,contentRevision:r,isOpen:a,currentSpread:l,focusSide:h,onCoverClick:u,onPageZoneClick:p,onTurnComplete:f,onOpenStateComplete:m},x){const v=$e.useRef(null),y=$e.useRef(null),M=$e.useRef(e),[E,S]=$e.useState(!1),g=$e.useRef({onCoverClick:u,onPageZoneClick:p,onTurnComplete:f,onOpenStateComplete:m});return g.current={onCoverClick:u,onPageZoneClick:p,onTurnComplete:f,onOpenStateComplete:m},$e.useImperativeHandle(x,()=>({resetCamera:()=>{var P;(P=y.current)==null||P.resetCamera()}})),$e.useEffect(()=>{const P=v.current;if(!P)return;const L=new aT(P,M.current,{onCoverClick:()=>g.current.onCoverClick(),onPageZoneClick:b=>g.current.onPageZoneClick(b),onTurnComplete:b=>g.current.onTurnComplete(b),onOpenStateComplete:b=>g.current.onOpenStateComplete(b),onWebGLContextLost:()=>S(!0)});return y.current=L,()=>{L.dispose(),y.current=null}},[]),$e.useEffect(()=>{var P;(P=y.current)==null||P.setPages(t,r)},[t,r]),$e.useEffect(()=>{var P;M.current!==e&&(M.current=e,(P=y.current)==null||P.updateCoverTitle(e))},[e]),$e.useEffect(()=>{var P;(P=y.current)==null||P.setOpen(a)},[a]),$e.useEffect(()=>{var P;(P=y.current)==null||P.goToSpread(l,!0)},[l]),$e.useEffect(()=>{var P;(P=y.current)==null||P.setFocusSide(h)},[h]),E?Z.jsxs("div",{className:"fallback-card",role:"alert",children:[Z.jsx("p",{className:"fallback-eyebrow",children:"Graphics Context Reset"}),Z.jsx("h2",{children:"WebGL paused on this device."}),Z.jsx("p",{children:"You can reload the page or use the flat reading view to continue reading."}),Z.jsx("button",{type:"button",className:"gold-btn",onClick:()=>window.location.reload(),children:"Reload Diary"})]}):Z.jsx("div",{ref:v,className:"diary-canvas-host","aria-label":"Interactive 3D leather diary"})});function lT({currentPage:s,totalPages:e,currentSpread:t,isPortraitMobile:r,indexItems:a,showReaderOverlay:l,onPrev:h,onNext:u,onJumpToPage:p,onCloseDiary:f,onResetCamera:m,onToggleReaderOverlay:x}){const[v,y]=$e.useState(!1),[M,E]=$e.useState(!1),[S,g]=$e.useState("");let P=`Page ${s} of ${e}`;if(!r&&e>1)if(t===0)P=`Page 1 of ${e}`;else{const F=t*2,U=F+1;P=U<=e?`Pages ${F}–${U} of ${e}`:`Page ${F} of ${e}`}const L=r?s>1:t>0,b=r?s<e:t*2+1<e,O=F=>{F.preventDefault();const U=Number.parseInt(S,10);if(!Number.isNaN(U)){const G=Math.max(1,Math.min(e,U));p(G)}y(!1),g("")};return Z.jsxs("div",{className:"controls-layer",children:[M&&Z.jsxs("div",{className:"popover-panel toc-panel",role:"dialog","aria-label":"Contents",children:[Z.jsxs("div",{className:"popover-header",children:[Z.jsx("span",{children:"Contents"}),Z.jsx("button",{type:"button",className:"icon-btn",onClick:()=>E(!1),"aria-label":"Close contents",children:Z.jsx(rd,{size:15})})]}),Z.jsx("ul",{className:"toc-list",children:a.map(F=>Z.jsx("li",{children:Z.jsxs("button",{type:"button",className:"toc-item",onClick:()=>{p(F.startPage),E(!1)},children:[Z.jsx("span",{className:"toc-item__title",children:F.label}),Z.jsxs("span",{className:"toc-item__page",children:["p. ",F.startPage]})]})},F.id))})]}),v&&Z.jsxs("form",{className:"popover-panel jump-panel",onSubmit:O,"aria-label":"Jump to page",children:[Z.jsxs("label",{htmlFor:"jump-page-input",className:"jump-label",children:["Go to page (1–",e,")"]}),Z.jsxs("div",{className:"jump-row",children:[Z.jsx("input",{id:"jump-page-input",type:"number",min:1,max:e,value:S,placeholder:String(s),onChange:F=>g(F.target.value),autoFocus:!0}),Z.jsx("button",{type:"submit",className:"gold-btn gold-btn--small",children:"Go"})]})]}),Z.jsxs("nav",{className:"diary-dock","aria-label":"Diary navigation",children:[Z.jsx("button",{type:"button",className:"dock-btn",onClick:h,disabled:!L,"aria-label":"Previous page",title:"Previous page",children:Z.jsx(fg,{size:18,strokeWidth:1.75})}),Z.jsx("button",{type:"button",className:"dock-counter",onClick:()=>{y(F=>!F),E(!1)},"aria-label":"Jump to a specific page",title:"Click to jump to a page",children:P}),Z.jsx("button",{type:"button",className:"dock-btn",onClick:u,disabled:!b,"aria-label":"Next page",title:"Next page",children:Z.jsx(pg,{size:18,strokeWidth:1.75})}),Z.jsx("span",{className:"dock-divider","aria-hidden":"true"}),Z.jsx("button",{type:"button",className:`dock-btn ${M?"dock-btn--active":""}`,onClick:()=>{E(F=>!F),y(!1)},"aria-label":"Contents",title:"Contents",children:Z.jsx(K_,{size:16,strokeWidth:1.75})}),Z.jsx("button",{type:"button",className:`dock-btn ${l?"dock-btn--active":""}`,onClick:x,"aria-label":"Toggle accessible reading view",title:l?"Return to 3D view":"Flat reading view",children:Z.jsx(q_,{size:16,strokeWidth:1.75})}),Z.jsx("button",{type:"button",className:"dock-btn",onClick:m,"aria-label":"Reset camera view",title:"Center view",children:Z.jsx(mg,{size:15,strokeWidth:1.75})}),Z.jsx("button",{type:"button",className:"dock-btn",onClick:f,"aria-label":"Close diary",title:"Close diary",children:Z.jsx(X_,{size:16,strokeWidth:1.75})})]})]})}function cT({config:s}){const e=$e.useRef(null),[t,r]=$e.useState("idle"),[a,l]=$e.useState(s.defaultVolume??.45),[h,u]=$e.useState(!1),[p,f]=$e.useState(null);$e.useEffect(()=>{const y=e.current;y&&(y.volume=Math.max(0,Math.min(1,a)))},[a]),$e.useEffect(()=>{r("idle"),f(null)},[s.src]),$e.useEffect(()=>{if(!p)return;const y=window.setTimeout(()=>f(null),5e3);return()=>window.clearTimeout(y)},[p]);const m=async()=>{const y=e.current;if(y){if(t==="playing"){y.pause(),r("paused");return}try{y.loop=s.loop,y.volume=Math.max(0,Math.min(1,a)),await y.play(),r("playing"),f(null)}catch{r("missing"),f(`No audio file found at public${s.src}`)}}},x=()=>{t==="playing"&&(r("missing"),f(`Place your file at public${s.src}`))},v=t==="playing";return Z.jsxs("div",{className:"music-control",onMouseEnter:()=>u(!0),onMouseLeave:()=>u(!1),children:[Z.jsx("audio",{ref:e,src:s.src,preload:"none",loop:s.loop,onError:x,onEnded:()=>{s.loop||r("paused")}}),h&&v&&Z.jsx("div",{className:"music-volume-pop","aria-label":"Music volume",children:Z.jsx("input",{type:"range",min:0,max:1,step:.05,value:a,onChange:y=>l(Number(y.target.value)),"aria-label":"Volume"})}),Z.jsxs("button",{type:"button",className:`hud-pill ${v?"hud-pill--active":""}`,onClick:m,"aria-label":v?"Pause background music":"Play background music","aria-pressed":v,title:t==="missing"?`Add your file at public${s.src}`:s.title,children:[v?Z.jsx(tv,{size:15,strokeWidth:1.75}):t==="missing"?Z.jsx(Z_,{size:15,strokeWidth:1.75}):Z.jsx(nv,{size:15,strokeWidth:1.75}),Z.jsx("span",{className:"hud-pill__label",children:v?"Music On":t==="missing"?"No Audio":"Music"})]}),p&&Z.jsx("div",{className:"music-notice",role:"status",children:p})]})}function ph(s){return s.join(`

`)}function mh(s){const e=s.replace(/\r\n/g,`
`).split(/\n{2,}/);return e.length>0?e:[""]}function uT({content:s,isCustomized:e,totalPages:t,totalWords:r,onChange:a,onReset:l,onClose:h}){const[u,p]=$e.useState("entries"),f=(y,M)=>{const E=s.entries.map((S,g)=>g===y?{...S,...M}:S);a({...s,entries:E})},m=()=>{const y=`entry-${Date.now()}`;a({...s,entries:[...s.entries,{id:y,heading:`[ENTRY HEADING ${s.entries.length+1}]`,date:"[DATE]",paragraphs:["[MY NEXT MESSAGE]"]}]})},x=y=>{a({...s,entries:s.entries.filter((M,E)=>E!==y)})},v=(y,M)=>{const E=y+M;if(E<0||E>=s.entries.length)return;const S=[...s.entries],[g]=S.splice(y,1);S.splice(E,0,g),a({...s,entries:S})};return Z.jsxs("aside",{className:"editor-drawer",role:"dialog","aria-label":"Diary content editor",children:[Z.jsxs("header",{className:"editor-header",children:[Z.jsxs("div",{children:[Z.jsx("p",{className:"editor-eyebrow",children:"Personal Content"}),Z.jsx("h2",{children:"Edit Diary"})]}),Z.jsx("button",{type:"button",className:"icon-btn",onClick:h,"aria-label":"Close editor",children:Z.jsx(rd,{size:18})})]}),Z.jsxs("div",{className:"editor-stats",children:[Z.jsxs("span",{children:[t," ",t===1?"page":"pages"]}),Z.jsx("span",{children:"•"}),Z.jsxs("span",{children:[r," ",r===1?"word":"words"]}),e&&Z.jsxs(Z.Fragment,{children:[Z.jsx("span",{children:"•"}),Z.jsx("span",{className:"editor-badge",children:"Saved locally"})]})]}),Z.jsxs("div",{className:"editor-tabs",role:"tablist",children:[Z.jsx("button",{type:"button",role:"tab","aria-selected":u==="general",className:u==="general"?"tab-active":"",onClick:()=>p("general"),children:"Cover & Intro"}),Z.jsxs("button",{type:"button",role:"tab","aria-selected":u==="entries",className:u==="entries"?"tab-active":"",onClick:()=>p("entries"),children:["Entries (",s.entries.length,")"]}),Z.jsx("button",{type:"button",role:"tab","aria-selected":u==="closing",className:u==="closing"?"tab-active":"",onClick:()=>p("closing"),children:"Closing & Audio"})]}),Z.jsxs("div",{className:"editor-scroll",children:[u==="general"&&Z.jsxs("div",{className:"editor-section",children:[Z.jsxs("label",{className:"field-label",children:["Cover Title",Z.jsx("input",{type:"text",value:s.diaryTitle,onChange:y=>a({...s,diaryTitle:y.target.value})})]}),Z.jsxs("label",{className:"field-label",children:["Opening Instruction",Z.jsx("input",{type:"text",value:s.openingInstruction,onChange:y=>a({...s,openingInstruction:y.target.value})})]}),Z.jsx("hr",{className:"editor-sep"}),Z.jsxs("label",{className:"field-label",children:["Introduction Heading",Z.jsx("input",{type:"text",value:s.introduction.heading??"",onChange:y=>a({...s,introduction:{...s.introduction,heading:y.target.value}})})]}),Z.jsxs("label",{className:"field-label",children:["Introduction Date (optional)",Z.jsx("input",{type:"text",value:s.introduction.date??"",onChange:y=>a({...s,introduction:{...s.introduction,date:y.target.value}})})]}),Z.jsxs("label",{className:"field-label",children:["Introduction Text (blank line separates paragraphs)",Z.jsx("textarea",{rows:7,value:ph(s.introduction.paragraphs),onChange:y=>a({...s,introduction:{...s.introduction,paragraphs:mh(y.target.value)}})})]})]}),u==="entries"&&Z.jsxs("div",{className:"editor-section",children:[Z.jsx("p",{className:"editor-hint",children:"Long entries automatically flow across as many cream pages as needed. Separate paragraphs with a blank line."}),s.entries.map((y,M)=>Z.jsxs("div",{className:"entry-card",children:[Z.jsxs("div",{className:"entry-card__head",children:[Z.jsxs("span",{children:["Entry ",M+1]}),Z.jsxs("div",{className:"entry-card__actions",children:[Z.jsx("button",{type:"button",className:"icon-btn",onClick:()=>v(M,-1),disabled:M===0,title:"Move up","aria-label":"Move entry up",children:Z.jsx(j_,{size:13})}),Z.jsx("button",{type:"button",className:"icon-btn",onClick:()=>v(M,1),disabled:M===s.entries.length-1,title:"Move down","aria-label":"Move entry down",children:Z.jsx(W_,{size:13})}),Z.jsx("button",{type:"button",className:"icon-btn icon-btn--danger",onClick:()=>x(M),title:"Remove entry","aria-label":"Remove entry",children:Z.jsx(ev,{size:13})})]})]}),Z.jsx("input",{type:"text",placeholder:"Optional heading",value:y.heading??"",onChange:E=>f(M,{heading:E.target.value})}),Z.jsx("input",{type:"text",placeholder:"Optional date",value:y.date??"",onChange:E=>f(M,{date:E.target.value})}),Z.jsx("textarea",{rows:5,placeholder:"Write your message here...",value:ph(y.paragraphs),onChange:E=>f(M,{paragraphs:mh(E.target.value)})})]},y.id)),Z.jsxs("button",{type:"button",className:"gold-btn gold-btn--full",onClick:m,children:[Z.jsx(J_,{size:15}),"Add Entry"]})]}),u==="closing"&&Z.jsxs("div",{className:"editor-section",children:[Z.jsxs("label",{className:"field-label",children:["Final Message Heading",Z.jsx("input",{type:"text",value:s.finalMessage.heading??"",onChange:y=>a({...s,finalMessage:{...s.finalMessage,heading:y.target.value}})})]}),Z.jsxs("label",{className:"field-label",children:["Final Message Date (optional)",Z.jsx("input",{type:"text",value:s.finalMessage.date??"",onChange:y=>a({...s,finalMessage:{...s.finalMessage,date:y.target.value}})})]}),Z.jsxs("label",{className:"field-label",children:["Final Message Text",Z.jsx("textarea",{rows:7,value:ph(s.finalMessage.paragraphs),onChange:y=>a({...s,finalMessage:{...s.finalMessage,paragraphs:mh(y.target.value)}})})]}),Z.jsx("hr",{className:"editor-sep"}),Z.jsxs("label",{className:"field-label",children:["Music File Path",Z.jsx("input",{type:"text",value:s.musicConfiguration.src,onChange:y=>a({...s,musicConfiguration:{...s.musicConfiguration,src:y.target.value}})})]}),Z.jsxs("p",{className:"editor-hint",children:["Place your own MP3 at ",Z.jsx("code",{children:"public/audio/background-music.mp3"}),"."]})]})]}),Z.jsxs("footer",{className:"editor-footer",children:[Z.jsxs("button",{type:"button",className:"subtle-btn",onClick:l,disabled:!e,title:"Discard browser edits and reload src/data/diaryContent.ts",children:[Z.jsx(mg,{size:14}),"Reset"]}),Z.jsxs("button",{type:"button",className:"gold-btn",onClick:()=>pv(s),title:"Download updated src/data/diaryContent.ts",children:[Z.jsx($_,{size:14}),"Export .ts"]})]})]})}function hg({page:s,totalPages:e,onPrev:t,onNext:r,onClose:a}){return Z.jsx("div",{className:"reader-backdrop",role:"dialog","aria-modal":"true","aria-label":`Page ${s.pageNumber}`,children:Z.jsxs("article",{className:"reader-sheet",children:[Z.jsxs("div",{className:"reader-sheet__top",children:[Z.jsxs("span",{className:"reader-sheet__meta",children:["Page ",s.pageNumber," of ",e]}),Z.jsx("button",{type:"button",className:"reader-close",onClick:a,"aria-label":"Return to 3D diary",children:Z.jsx(rd,{size:18})})]}),Z.jsx("div",{className:"reader-sheet__body",children:s.accessibleBlocks.map((l,h)=>l.kind==="section-label"?Z.jsx("p",{className:"reader-label",children:l.text},h):l.kind==="heading"?Z.jsx("h2",{className:"reader-heading",children:l.text},h):l.kind==="date"?Z.jsx("p",{className:"reader-date",children:l.text},h):l.kind==="rule"?Z.jsx("hr",{className:"reader-rule"},h):Z.jsx("p",{className:"reader-paragraph",children:l.text},h))}),Z.jsxs("div",{className:"reader-sheet__footer",children:[Z.jsxs("button",{type:"button",className:"reader-nav-btn",onClick:t,disabled:s.pageNumber<=1,children:[Z.jsx(fg,{size:16}),"Previous"]}),Z.jsxs("span",{className:"reader-sheet__num",children:["— ",s.pageNumber," —"]}),Z.jsxs("button",{type:"button",className:"reader-nav-btn",onClick:r,disabled:s.pageNumber>=e,children:["Next",Z.jsx(pg,{size:16})]})]})]})})}class hT extends $e.Component{constructor(){super(...arguments);Ue(this,"state",{hasError:!1,message:""})}static getDerivedStateFromError(t){return{hasError:!0,message:t.message||"An unexpected rendering error occurred."}}componentDidCatch(t,r){console.error("Diary rendering error:",t,r)}render(){return this.state.hasError?this.props.fallback?this.props.fallback:Z.jsxs("div",{className:"fallback-card",role:"alert",children:[Z.jsx("p",{className:"fallback-eyebrow",children:"3D View Unavailable"}),Z.jsx("h2",{children:"The diary could not initialize 3D graphics."}),Z.jsx("p",{children:this.state.message}),Z.jsx("button",{type:"button",className:"gold-btn",onClick:()=>this.setState({hasError:!1,message:""}),children:"Try Again"})]}):this.props.children}}function dT(){const[s,e]=$e.useState(()=>typeof window<"u"&&window.innerWidth/Math.max(1,window.innerHeight)<.88);return $e.useEffect(()=>{const t=()=>{e(window.innerWidth/Math.max(1,window.innerHeight)<.88)};return window.addEventListener("resize",t),()=>window.removeEventListener("resize",t)},[]),s}function fT(){const s=$e.useMemo(()=>uv(nm),[]),[e,t]=$e.useState(s.content),[r,a]=$e.useState(s.isCustomized),[l,h]=$e.useState(1),[u,p]=$e.useState(0),[f,m]=$e.useState(!1),[x,v]=$e.useState(1),[y,M]=$e.useState(!1),[E,S]=$e.useState(!1),g=dT(),P=$e.useRef(null);$e.useEffect(()=>{if(typeof document>"u"||!("fonts"in document))return;let q=!0;return document.fonts.ready.then(()=>{q&&(p(N=>N+1),h(N=>N+1))}),()=>{q=!1}},[]);const L=$e.useMemo(()=>ov(e),[e,u]),{pages:b,totalPages:O,index:F,totalWords:U}=L,G=Ol(O);$e.useEffect(()=>{x>O&&v(Math.max(1,O))},[x,O]);const R=$e.useMemo(()=>Math.min(G-1,cv(x)),[x,G]),C=$e.useMemo(()=>g?x<=1?"right":x%2===0?"left":"right":"both",[g,x]),z=$e.useCallback(()=>{m(!0)},[]),Q=$e.useCallback(()=>{S(!1),m(!1)},[]),$=$e.useCallback(q=>{const N=Math.max(1,Math.min(O,q));v(N),f||m(!0)},[O,f]),re=$e.useCallback(()=>{if(f)if(g||E)v(q=>Math.max(1,q-1));else{const q=Math.max(0,R-1);v(q===0?1:q*2)}},[f,g,E,R]),se=$e.useCallback(()=>{if(!f){m(!0);return}if(g||E)v(q=>Math.min(O,q+1));else{const q=Math.min(G-1,R+1);v(q===0?1:Math.min(O,q*2))}},[f,g,E,R,G,O]),ee=$e.useCallback(q=>{q==="prev"?re():se()},[re,se]),he=$e.useCallback(q=>{t(q),a(!0),h(N=>N+1),hv(q)},[]),H=$e.useCallback(()=>{dv(),t(nm),a(!1),h(q=>q+1),v(1)},[]);$e.useEffect(()=>{const q=N=>{const ie=N.target,Ae=ie&&(ie.tagName==="INPUT"||ie.tagName==="TEXTAREA"||ie.isContentEditable);if(N.key==="Escape"){y?M(!1):E?S(!1):f&&Q();return}Ae||y||(N.key==="ArrowRight"||N.key==="PageDown"?(N.preventDefault(),se()):N.key==="ArrowLeft"||N.key==="PageUp"?(N.preventDefault(),re()):N.key==="Home"&&f?(N.preventDefault(),$(1)):N.key==="End"&&f?(N.preventDefault(),$(O)):N.key==="Enter"&&!f&&z())};return window.addEventListener("keydown",q),()=>window.removeEventListener("keydown",q)},[y,E,f,se,re,Q,z,$,O]);const oe=b[Math.max(0,Math.min(b.length-1,x-1))];return Z.jsxs("main",{className:`diary-app ${y?"diary-app--editing":""}`,children:[Z.jsx("div",{className:"ambient-glow","aria-hidden":"true"}),Z.jsxs("header",{className:"top-bar",children:[Z.jsxs("div",{className:"brand-mark","aria-label":e.diaryTitle,children:[Z.jsx("span",{className:"brand-mark__dot","aria-hidden":"true"}),Z.jsx("span",{className:"brand-mark__text",children:e.diaryTitle})]}),Z.jsxs("div",{className:"top-bar__actions",children:[Z.jsx(cT,{config:e.musicConfiguration}),Z.jsxs("button",{type:"button",className:`hud-pill ${y?"hud-pill--active":""}`,onClick:()=>M(q=>!q),"aria-expanded":y,"aria-label":"Edit diary content",title:"Edit personal messages",children:[Z.jsx(Q_,{size:15,strokeWidth:1.75}),Z.jsx("span",{className:"hud-pill__label",children:"Edit"})]})]})]}),Z.jsx("section",{className:"stage-area","aria-label":"3D Diary Stage",children:Z.jsx(hT,{fallback:oe?Z.jsx(hg,{page:oe,totalPages:O,onPrev:re,onNext:se,onClose:()=>{}}):null,children:Z.jsx(oT,{ref:P,diaryTitle:e.diaryTitle,pages:b,contentRevision:l,isOpen:f,currentSpread:R,focusSide:C,onCoverClick:z,onPageZoneClick:ee,onTurnComplete:()=>{},onOpenStateComplete:()=>{}})})}),!f&&Z.jsxs("div",{className:"opening-overlay",children:[Z.jsx("p",{className:"opening-instruction",children:e.openingInstruction}),Z.jsxs("button",{type:"button",className:"open-diary-btn",onClick:z,children:[Z.jsx(Y_,{size:16,strokeWidth:1.6}),Z.jsx("span",{children:"Open Diary"})]})]}),f&&!E&&Z.jsx(lT,{currentPage:x,totalPages:O,currentSpread:R,isPortraitMobile:g,indexItems:F,showReaderOverlay:E,onPrev:re,onNext:se,onJumpToPage:$,onCloseDiary:Q,onResetCamera:()=>{var q;return(q=P.current)==null?void 0:q.resetCamera()},onToggleReaderOverlay:()=>S(q=>!q)}),f&&E&&oe&&Z.jsx(hg,{page:oe,totalPages:O,onPrev:re,onNext:se,onClose:()=>S(!1)}),y&&Z.jsx(uT,{content:e,isCustomized:r,totalPages:O,totalWords:U,onChange:he,onReset:H,onClose:()=>M(!1)})]})}B_.createRoot(document.getElementById("root")).render(Z.jsx($e.StrictMode,{children:Z.jsx(fT,{})}));
