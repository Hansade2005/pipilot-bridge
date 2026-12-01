/*! pipilot-bridge v13 | PiPilot AI app builder live-preview bridge.
    Loaded via <script src> from jsDelivr. DO NOT remove that script tag from
    index.html (or the framework head) — it powers the builder preview tools. */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).htmlToImage={})}(this,(function(t){"use strict";function e(t,e,n,r){return new(n||(n=Promise))((function(i,o){function u(t){try{a(r.next(t))}catch(t){o(t)}}function c(t){try{a(r.throw(t))}catch(t){o(t)}}function a(t){var e;t.done?i(t.value):(e=t.value,e instanceof n?e:new n((function(t){t(e)}))).then(u,c)}a((r=r.apply(t,e||[])).next())}))}function n(t,e){var n,r,i,o,u={label:0,sent:function(){if(1&i[0])throw i[1];return i[1]},trys:[],ops:[]};return o={next:c(0),throw:c(1),return:c(2)},"function"==typeof Symbol&&(o[Symbol.iterator]=function(){return this}),o;function c(c){return function(a){return function(c){if(n)throw new TypeError("Generator is already executing.");for(;o&&(o=0,c[0]&&(u=0)),u;)try{if(n=1,r&&(i=2&c[0]?r.return:c[0]?r.throw||((i=r.return)&&i.call(r),0):r.next)&&!(i=i.call(r,c[1])).done)return i;switch(r=0,i&&(c=[2&c[0],i.value]),c[0]){case 0:case 1:i=c;break;case 4:return u.label++,{value:c[1],done:!1};case 5:u.label++,r=c[1],c=[0];continue;case 7:c=u.ops.pop(),u.trys.pop();continue;default:if(!(i=u.trys,(i=i.length>0&&i[i.length-1])||6!==c[0]&&2!==c[0])){u=0;continue}if(3===c[0]&&(!i||c[1]>i[0]&&c[1]<i[3])){u.label=c[1];break}if(6===c[0]&&u.label<i[1]){u.label=i[1],i=c;break}if(i&&u.label<i[2]){u.label=i[2],u.ops.push(c);break}i[2]&&u.ops.pop(),u.trys.pop();continue}c=e.call(t,u)}catch(t){c=[6,t],r=0}finally{n=i=0}if(5&c[0])throw c[1];return{value:c[0]?c[1]:void 0,done:!0}}([c,a])}}}var r,i=(r=0,function(){return r+=1,"u".concat("0000".concat((Math.random()*Math.pow(36,4)<<0).toString(36)).slice(-4)).concat(r)});function o(t){for(var e=[],n=0,r=t.length;n<r;n++)e.push(t[n]);return e}var u=null;function c(t){return void 0===t&&(t={}),u||(u=t.includeStyleProperties?t.includeStyleProperties:o(window.getComputedStyle(document.documentElement)))}function a(t,e){var n=(t.ownerDocument.defaultView||window).getComputedStyle(t).getPropertyValue(e);return n?parseFloat(n.replace("px","")):0}function s(t,e){void 0===e&&(e={});var n,r,i,o=e.width||(r=a(n=t,"border-left-width"),i=a(n,"border-right-width"),n.clientWidth+r+i),u=e.height||function(t){var e=a(t,"border-top-width"),n=a(t,"border-bottom-width");return t.clientHeight+e+n}(t);return{width:o,height:u}}var l=16384;function f(t,e){return void 0===e&&(e={}),t.toBlob?new Promise((function(n){t.toBlob(n,e.type?e.type:"image/png",e.quality?e.quality:1)})):new Promise((function(n){for(var r=window.atob(t.toDataURL(e.type?e.type:void 0,e.quality?e.quality:void 0).split(",")[1]),i=r.length,o=new Uint8Array(i),u=0;u<i;u+=1)o[u]=r.charCodeAt(u);n(new Blob([o],{type:e.type?e.type:"image/png"}))}))}function h(t){return new Promise((function(e,n){var r=new Image;r.onload=function(){r.decode().then((function(){requestAnimationFrame((function(){return e(r)}))}))},r.onerror=n,r.crossOrigin="anonymous",r.decoding="async",r.src=t}))}function d(t){return e(this,void 0,void 0,(function(){return n(this,(function(e){return[2,Promise.resolve().then((function(){return(new XMLSerializer).serializeToString(t)})).then(encodeURIComponent).then((function(t){return"data:image/svg+xml;charset=utf-8,".concat(t)}))]}))}))}function v(t,r,i){return e(this,void 0,void 0,(function(){var e,o,u;return n(this,(function(n){return e="http://www.w3.org/2000/svg",o=document.createElementNS(e,"svg"),u=document.createElementNS(e,"foreignObject"),o.setAttribute("width","".concat(r)),o.setAttribute("height","".concat(i)),o.setAttribute("viewBox","0 0 ".concat(r," ").concat(i)),u.setAttribute("width","100%"),u.setAttribute("height","100%"),u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("externalResourcesRequired","true"),o.appendChild(u),u.appendChild(t),[2,d(o)]}))}))}var p=function(t,e){if(t instanceof e)return!0;var n=Object.getPrototypeOf(t);return null!==n&&(n.constructor.name===e.name||p(n,e))};function g(t,e,n,r){var i=".".concat(t,":").concat(e),o=n.cssText?function(t){var e=t.getPropertyValue("content");return"".concat(t.cssText," content: '").concat(e.replace(/'|"/g,""),"';")}(n):function(t,e){return c(e).map((function(e){var n=t.getPropertyValue(e),r=t.getPropertyPriority(e);return"".concat(e,": ").concat(n).concat(r?" !important":"",";")})).join(" ")}(n,r);return document.createTextNode("".concat(i,"{").concat(o,"}"))}function m(t,e,n,r){var o=window.getComputedStyle(t,n),u=o.getPropertyValue("content");if(""!==u&&"none"!==u){var c=i();try{e.className="".concat(e.className," ").concat(c)}catch(t){return}var a=document.createElement("style");a.appendChild(g(c,n,o,r)),e.appendChild(a)}}var w="application/font-woff",y="image/jpeg",b={woff:w,woff2:w,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:y,jpeg:y,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function S(t){var e=function(t){var e=/\.([^./]*?)$/g.exec(t);return e?e[1]:""}(t).toLowerCase();return b[e]||""}function E(t){return-1!==t.search(/^(data:)/)}function x(t,e){return"data:".concat(e,";base64,").concat(t)}function C(t,r,i){return e(this,void 0,void 0,(function(){var e,o;return n(this,(function(n){switch(n.label){case 0:return[4,fetch(t,r)];case 1:if(404===(e=n.sent()).status)throw new Error('Resource "'.concat(e.url,'" not found'));return[4,e.blob()];case 2:return o=n.sent(),[2,new Promise((function(t,n){var r=new FileReader;r.onerror=n,r.onloadend=function(){try{t(i({res:e,result:r.result}))}catch(t){n(t)}},r.readAsDataURL(o)}))]}}))}))}var P={};function R(t,r,i){return e(this,void 0,void 0,(function(){var e,o,u,c,a;return n(this,(function(n){switch(n.label){case 0:if(e=function(t,e,n){var r=t.replace(/\?.*/,"");return n&&(r=t),/ttf|otf|eot|woff2?/i.test(r)&&(r=r.replace(/.*\//,"")),e?"[".concat(e,"]").concat(r):r}(t,r,i.includeQueryParams),null!=P[e])return[2,P[e]];i.cacheBust&&(t+=(/\?/.test(t)?"&":"?")+(new Date).getTime()),n.label=1;case 1:return n.trys.push([1,3,,4]),[4,C(t,i.fetchRequestInit,(function(t){var e=t.res,n=t.result;return r||(r=e.headers.get("Content-Type")||""),function(t){return t.split(/,/)[1]}(n)}))];case 2:return u=n.sent(),o=x(u,r),[3,4];case 3:return c=n.sent(),o=i.imagePlaceholder||"",a="Failed to fetch resource: ".concat(t),c&&(a="string"==typeof c?c:c.message),a&&console.warn(a),[3,4];case 4:return P[e]=o,[2,o]}}))}))}function T(t){return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){return"data:,"===(e=t.toDataURL())?[2,t.cloneNode(!1)]:[2,h(e)]}))}))}function A(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return t.currentSrc?(e=document.createElement("canvas"),i=e.getContext("2d"),e.width=t.clientWidth,e.height=t.clientHeight,null==i||i.drawImage(t,0,0,e.width,e.height),[2,h(e.toDataURL())]):(o=t.poster,u=S(o),[4,R(o,u,r)]);case 1:return[2,h(n.sent())]}}))}))}function k(t,r){var i;return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return e.trys.push([0,3,,4]),(null===(i=null==t?void 0:t.contentDocument)||void 0===i?void 0:i.body)?[4,I(t.contentDocument.body,r,!0)]:[3,2];case 1:return[2,e.sent()];case 2:return[3,4];case 3:return e.sent(),[3,4];case 4:return[2,t.cloneNode(!1)]}}))}))}var L=function(t){return null!=t.tagName&&"SVG"===t.tagName.toUpperCase()};function N(t,e,n){return p(e,Element)&&(function(t,e,n){var r=e.style;if(r){var i=window.getComputedStyle(t);i.cssText?(r.cssText=i.cssText,r.transformOrigin=i.transformOrigin):c(n).forEach((function(n){var o=i.getPropertyValue(n);if("font-size"===n&&o.endsWith("px")){var u=Math.floor(parseFloat(o.substring(0,o.length-2)))-.1;o="".concat(u,"px")}p(t,HTMLIFrameElement)&&"display"===n&&"inline"===o&&(o="block"),"d"===n&&e.getAttribute("d")&&(o="path(".concat(e.getAttribute("d"),")")),r.setProperty(n,o,i.getPropertyPriority(n))}))}}(t,e,n),function(t,e,n){m(t,e,":before",n),m(t,e,":after",n)}(t,e,n),function(t,e){p(t,HTMLTextAreaElement)&&(e.innerHTML=t.value),p(t,HTMLInputElement)&&e.setAttribute("value",t.value)}(t,e),function(t,e){if(p(t,HTMLSelectElement)){var n=e,r=Array.from(n.children).find((function(e){return t.value===e.getAttribute("value")}));r&&r.setAttribute("selected","")}}(t,e)),e}function I(t,r,i){return e(this,void 0,void 0,(function(){return n(this,(function(u){return i||!r.filter||r.filter(t)?[2,Promise.resolve(t).then((function(t){return function(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){return p(t,HTMLCanvasElement)?[2,T(t)]:p(t,HTMLVideoElement)?[2,A(t,r)]:p(t,HTMLIFrameElement)?[2,k(t,r)]:[2,t.cloneNode(L(t))]}))}))}(t,r)})).then((function(i){return function(t,r,i){var u,c;return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){switch(n.label){case 0:return L(r)?[2,r]:(e=[],0===(e=null!=(a=t).tagName&&"SLOT"===a.tagName.toUpperCase()&&t.assignedNodes?o(t.assignedNodes()):p(t,HTMLIFrameElement)&&(null===(u=t.contentDocument)||void 0===u?void 0:u.body)?o(t.contentDocument.body.childNodes):o((null!==(c=t.shadowRoot)&&void 0!==c?c:t).childNodes)).length||p(t,HTMLVideoElement)?[2,r]:[4,e.reduce((function(t,e){return t.then((function(){return I(e,i)})).then((function(t){t&&r.appendChild(t)}))}),Promise.resolve())]);case 1:return n.sent(),[2,r]}var a}))}))}(t,i,r)})).then((function(e){return N(t,e,r)})).then((function(t){return function(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u,c,a,s,l,f,h,d,v,p;return n(this,(function(n){switch(n.label){case 0:if(0===(e=t.querySelectorAll?t.querySelectorAll("use"):[]).length)return[2,t];i={},p=0,n.label=1;case 1:return p<e.length?(o=e[p],(u=o.getAttribute("xlink:href"))?(c=t.querySelector(u),a=document.querySelector(u),c||!a||i[u]?[3,3]:(s=i,l=u,[4,I(a,r,!0)])):[3,3]):[3,4];case 2:s[l]=n.sent(),n.label=3;case 3:return p++,[3,1];case 4:if((f=Object.values(i)).length){for(h="http://www.w3.org/1999/xhtml",(d=document.createElementNS(h,"svg")).setAttribute("xmlns",h),d.style.position="absolute",d.style.width="0",d.style.height="0",d.style.overflow="hidden",d.style.display="none",v=document.createElementNS(h,"defs"),d.appendChild(v),p=0;p<f.length;p++)v.appendChild(f[p]);t.appendChild(d)}return[2,t]}}))}))}(t,r)}))]:[2,null]}))}))}var D=/url\((['"]?)([^'"]+?)\1\)/g,H=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,M=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function F(t,r,i,o,u){return e(this,void 0,void 0,(function(){var e,c,a,s;return n(this,(function(n){switch(n.label){case 0:return n.trys.push([0,5,,6]),e=i?function(t,e){if(t.match(/^[a-z]+:\/\//i))return t;if(t.match(/^\/\//))return window.location.protocol+t;if(t.match(/^[a-z]+:/i))return t;var n=document.implementation.createHTMLDocument(),r=n.createElement("base"),i=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(i),e&&(r.href=e),i.href=t,i.href}(r,i):r,c=S(r),a=void 0,u?[4,u(e)]:[3,2];case 1:return s=n.sent(),a=x(s,c),[3,4];case 2:return[4,R(e,c,o)];case 3:a=n.sent(),n.label=4;case 4:return[2,t.replace((l=r,f=l.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1"),new RegExp("(url\\(['\"]?)(".concat(f,")(['\"]?\\))"),"g")),"$1".concat(a,"$3"))];case 5:return n.sent(),[3,6];case 6:return[2,t]}var l,f}))}))}function V(t){return-1!==t.search(D)}function q(t,r,i){return e(this,void 0,void 0,(function(){var e,o;return n(this,(function(n){return V(t)?(e=function(t,e){var n=e.preferredFontFormat;return n?t.replace(M,(function(t){for(;;){var e=H.exec(t)||[],r=e[0],i=e[2];if(!i)return"";if(i===n)return"src: ".concat(r,";")}})):t}(t,i),o=function(t){var e=[];return t.replace(D,(function(t,n,r){return e.push(r),t})),e.filter((function(t){return!E(t)}))}(e),[2,o.reduce((function(t,e){return t.then((function(t){return F(t,e,r,i)}))}),Promise.resolve(e))]):[2,t]}))}))}function U(t,r,i){var o;return e(this,void 0,void 0,(function(){var e,u;return n(this,(function(n){switch(n.label){case 0:return(e=null===(o=r.style)||void 0===o?void 0:o.getPropertyValue(t))?[4,q(e,null,i)]:[3,2];case 1:return u=n.sent(),r.style.setProperty(t,u,r.style.getPropertyPriority(t)),[2,!0];case 2:return[2,!1]}}))}))}function j(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){switch(n.label){case 0:return[4,U("background",t,r)];case 1:return n.sent()?[3,3]:[4,U("background-image",t,r)];case 2:n.sent(),n.label=3;case 3:return[4,U("mask",t,r)];case 4:return(i=n.sent())?[3,6]:[4,U("-webkit-mask",t,r)];case 5:i=n.sent(),n.label=6;case 6:return(e=i)?[3,8]:[4,U("mask-image",t,r)];case 7:e=n.sent(),n.label=8;case 8:return e?[3,10]:[4,U("-webkit-mask-image",t,r)];case 9:n.sent(),n.label=10;case 10:return[2]}}))}))}function O(t,r){return e(this,void 0,void 0,(function(){var e,i,o;return n(this,(function(n){switch(n.label){case 0:return(e=p(t,HTMLImageElement))&&!E(t.src)||p(t,SVGImageElement)&&!E(t.href.baseVal)?[4,R(i=e?t.src:t.href.baseVal,S(i),r)]:[2];case 1:return o=n.sent(),[4,new Promise((function(n,i){t.onload=n,t.onerror=r.onImageErrorHandler?function(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];try{n(r.onImageErrorHandler.apply(r,t))}catch(t){i(t)}}:i;var u=t;u.decode&&(u.decode=n),"lazy"===u.loading&&(u.loading="eager"),e?(t.srcset="",t.src=o):t.href.baseVal=o}))];case 2:return n.sent(),[2]}}))}))}function B(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){switch(n.label){case 0:return e=o(t.childNodes),i=e.map((function(t){return z(t,r)})),[4,Promise.all(i).then((function(){return t}))];case 1:return n.sent(),[2]}}))}))}function z(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return p(t,Element)?[4,j(t,r)]:[3,4];case 1:return e.sent(),[4,O(t,r)];case 2:return e.sent(),[4,B(t,r)];case 3:e.sent(),e.label=4;case 4:return[2]}}))}))}var W={};function $(t){return e(this,void 0,void 0,(function(){var e,r;return n(this,(function(n){switch(n.label){case 0:return null!=(e=W[t])?[2,e]:[4,fetch(t)];case 1:return[4,n.sent().text()];case 2:return r=n.sent(),e={url:t,cssText:r},W[t]=e,[2,e]}}))}))}function G(t,r){return e(this,void 0,void 0,(function(){var i,o,u,c,a=this;return n(this,(function(s){return i=t.cssText,o=/url\(["']?([^"')]+)["']?\)/g,u=i.match(/url\([^)]+\)/g)||[],c=u.map((function(u){return e(a,void 0,void 0,(function(){var e;return n(this,(function(n){return(e=u.replace(o,"$1")).startsWith("https://")||(e=new URL(e,t.url).href),[2,C(e,r.fetchRequestInit,(function(t){var e=t.result;return i=i.replace(u,"url(".concat(e,")")),[u,e]}))]}))}))})),[2,Promise.all(c).then((function(){return i}))]}))}))}function _(t){if(null==t)return[];for(var e=[],n=t.replace(/(\/\*[\s\S]*?\*\/)/gi,""),r=new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})","gi");;){if(null===(u=r.exec(n)))break;e.push(u[0])}n=n.replace(r,"");for(var i=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");;){var u;if(null===(u=i.exec(n))){if(null===(u=o.exec(n)))break;i.lastIndex=o.lastIndex}else o.lastIndex=i.lastIndex;e.push(u[0])}return e}function J(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){return e=[],i=[],t.forEach((function(e){if("cssRules"in e)try{o(e.cssRules||[]).forEach((function(t,n){if(t.type===CSSRule.IMPORT_RULE){var o=n+1,u=$(t.href).then((function(t){return G(t,r)})).then((function(t){return _(t).forEach((function(t){try{e.insertRule(t,t.startsWith("@import")?o+=1:e.cssRules.length)}catch(e){console.error("Error inserting rule from remote css",{rule:t,error:e})}}))})).catch((function(t){console.error("Error loading remote css",t.toString())}));i.push(u)}}))}catch(o){var n=t.find((function(t){return null==t.href}))||document.styleSheets[0];null!=e.href&&i.push($(e.href).then((function(t){return G(t,r)})).then((function(t){return _(t).forEach((function(t){n.insertRule(t,n.cssRules.length)}))})).catch((function(t){console.error("Error loading remote stylesheet",t)}))),console.error("Error inlining remote css file",o)}})),[2,Promise.all(i).then((function(){return t.forEach((function(t){if("cssRules"in t)try{o(t.cssRules||[]).forEach((function(t){e.push(t)}))}catch(e){console.error("Error while reading CSS rules from ".concat(t.href),e)}})),e}))]}))}))}function Q(t){return t.filter((function(t){return t.type===CSSRule.FONT_FACE_RULE})).filter((function(t){return V(t.style.getPropertyValue("src"))}))}function X(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:if(null==t.ownerDocument)throw new Error("Provided element is not within a Document");return[4,J(o(t.ownerDocument.styleSheets),r)];case 1:return[2,Q(e.sent())]}}))}))}function K(t){return t.trim().replace(/["']/g,"")}function Y(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){switch(n.label){case 0:return[4,X(t,r)];case 1:return e=n.sent(),i=function(t){var e=new Set;return function t(n){(n.style.fontFamily||getComputedStyle(n).fontFamily).split(",").forEach((function(t){e.add(K(t))})),Array.from(n.children).forEach((function(e){e instanceof HTMLElement&&t(e)}))}(t),e}(t),[4,Promise.all(e.filter((function(t){return i.has(K(t.style.fontFamily))})).map((function(t){var e=t.parentStyleSheet?t.parentStyleSheet.href:null;return q(t.cssText,e,r)})))];case 2:return[2,n.sent().join("\n")]}}))}))}function Z(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u,c;return n(this,(function(n){switch(n.label){case 0:return null==r.fontEmbedCSS?[3,1]:(i=r.fontEmbedCSS,[3,5]);case 1:return r.skipFonts?(o=null,[3,4]):[3,2];case 2:return[4,Y(t,r)];case 3:o=n.sent(),n.label=4;case 4:i=o,n.label=5;case 5:return(e=i)&&(u=document.createElement("style"),c=document.createTextNode(e),u.appendChild(c),t.firstChild?t.insertBefore(u,t.firstChild):t.appendChild(u)),[2]}}))}))}function tt(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return e=s(t,r),i=e.width,o=e.height,[4,I(t,r,!0)];case 1:return[4,Z(u=n.sent(),r)];case 2:return n.sent(),[4,z(u,r)];case 3:return n.sent(),function(t,e){var n=t.style;e.backgroundColor&&(n.backgroundColor=e.backgroundColor),e.width&&(n.width="".concat(e.width,"px")),e.height&&(n.height="".concat(e.height,"px"));var r=e.style;null!=r&&Object.keys(r).forEach((function(t){n[t]=r[t]}))}(u,r),[4,v(u,i,o)];case 4:return[2,n.sent()]}}))}))}function et(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u,c,a,f,d,v;return n(this,(function(n){switch(n.label){case 0:return e=s(t,r),i=e.width,o=e.height,[4,tt(t,r)];case 1:return[4,h(n.sent())];case 2:return u=n.sent(),c=document.createElement("canvas"),a=c.getContext("2d"),f=r.pixelRatio||function(){var t,e;try{e=process}catch(t){}var n=e&&e.env?e.env.devicePixelRatio:null;return n&&(t=parseInt(n,10),Number.isNaN(t)&&(t=1)),t||window.devicePixelRatio||1}(),d=r.canvasWidth||i,v=r.canvasHeight||o,c.width=d*f,c.height=v*f,r.skipAutoScale||function(t){(t.width>l||t.height>l)&&(t.width>l&&t.height>l?t.width>t.height?(t.height*=l/t.width,t.width=l):(t.width*=l/t.height,t.height=l):t.width>l?(t.height*=l/t.width,t.width=l):(t.width*=l/t.height,t.height=l))}(c),c.style.width="".concat(d),c.style.height="".concat(v),r.backgroundColor&&(a.fillStyle=r.backgroundColor,a.fillRect(0,0,c.width,c.height)),a.drawImage(u,0,0,c.width,c.height),[2,c]}}))}))}t.getFontEmbedCSS=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){return[2,Y(t,r)]}))}))},t.toBlob=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,et(t,r)];case 1:return[4,f(e.sent())];case 2:return[2,e.sent()]}}))}))},t.toCanvas=et,t.toJpeg=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,et(t,r)];case 1:return[2,e.sent().toDataURL("image/jpeg",r.quality||1)]}}))}))},t.toPixelData=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return e=s(t,r),i=e.width,o=e.height,[4,et(t,r)];case 1:return u=n.sent(),[2,u.getContext("2d").getImageData(0,0,i,o).data]}}))}))},t.toPng=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,et(t,r)];case 1:return[2,e.sent().toDataURL()]}}))}))},t.toSvg=tt}));
//# sourceMappingURL=html-to-image.js.map

/* pipilot-bridge core — the live-preview bridge for the PiPilot AI app builder.
   Gives the builder (parent window) eyes + hands inside the running app over
   postMessage: console/error capture, DOM read, screenshots, an accessibility
   snapshot, real user interactions, network + storage inspection, and more.
   This file is concatenated AFTER the html-to-image UMD bundle (which sets the
   `htmlToImage` global) into the hosted pipilot-bridge.js. */
(function () {
  // Only run inside the builder preview iframe. In a standalone/deployed page
  // (parent === self) there is no builder to talk to, so do nothing — zero
  // overhead and no console/fetch patching in production.
  if (window.parent === window) return;
  // Idempotency guard: the bridge is now injected via WebContainer.setPreviewScript,
  // so if a legacy project ALSO carries the old <script src> in its HTML, don't run
  // (or patch console/fetch) twice. `window.__fag` is set once below on first load.
  if (window.__fag) return;

  function post(p) { try { parent.postMessage(p, '*'); } catch (e) {} }
  function send(kind, message, stack) { post({ __fagPreview: true, kind: kind, message: String(message), stack: stack ? String(stack) : '' }); }

  // ── Ring buffers the agent can query: network, console, errors ──
  var _net = [], _con = [], _err = [];
  function ring(arr, item, cap) { arr.push(item); if (arr.length > cap) arr.shift(); }
  window.__fag = { net: _net, con: _con, err: _err };

  ['log', 'info', 'warn', 'error'].forEach(function (level) {
    var orig = console[level];
    console[level] = function () {
      try {
        var text = Array.prototype.map.call(arguments, function (a) { try { return typeof a === 'string' ? a : JSON.stringify(a); } catch (e) { return String(a); } }).join(' ');
        ring(_con, { level: level, text: text, t: Date.now() }, 100);
        post({ __fagConsole: true, level: level, text: text });
      } catch (e) {}
      return orig.apply(console, arguments);
    };
  });
  // ── HMR-aware error reporting ──
  // While Vite applies a hot update, modules re-evaluate in a half-updated graph and throw
  // transient errors that are gone a moment later. Hold errors during an update: drop them if the
  // update lands, report them if it never does (a stuck update IS a real problem). A 402 (quota /
  // billing) is the app's own business, never a code error. A HMR socket that never attaches
  // (sandbox asleep or restarting) is reported as such, not as an app crash.
  var _hmrBusy = false, _hmrTimer = 0, _held = [];
  function _flushHeld() { var h = _held; _held = []; h.forEach(function (x) { send(x[0], x[1], x[2]); }); }
  function _hmrStart() { _hmrBusy = true; _held = []; clearTimeout(_hmrTimer); _hmrTimer = setTimeout(function () { _hmrBusy = false; _flushHeld(); post({ __fagHmr: 'stuck' }); }, 10000); }
  function _hmrDone() { if (!_hmrBusy) return; _hmrBusy = false; clearTimeout(_hmrTimer); var n = _held.length; _held = []; if (n) post({ __fagHmr: 'suppressed', count: n }); }
  try {
    var _WS = window.WebSocket;
    if (_WS) {
      var PW = function (url, protocols) {
        var ws = protocols === undefined ? new _WS(url) : new _WS(url, protocols);
        try {
          var isVite = String(protocols || '').indexOf('vite-hmr') !== -1 || /[?&]token=|__vite|vite-hmr/.test(String(url));
          if (isVite) {
            ws.addEventListener('open', function () { post({ __fagHmr: 'connected' }); });
            ws.addEventListener('message', function (ev) { try { var d = JSON.parse(ev.data); if (d && (d.type === 'update' || d.type === 'full-reload')) _hmrStart(); } catch (e) {} });
            ws.addEventListener('close', function () { post({ __fagHmr: 'disconnected' }); });
          }
        } catch (e) {}
        return ws;
      };
      PW.prototype = _WS.prototype; PW.CONNECTING = 0; PW.OPEN = 1; PW.CLOSING = 2; PW.CLOSED = 3;
      window.WebSocket = PW;
    }
    // Vite logs "[vite] hot updated: …" once an update has been applied.
    var _dbg = console.debug;
    console.debug = function () { try { if (String(arguments[0]).indexOf('[vite]') !== -1 && String(arguments[0]).indexOf('hot updated') !== -1) _hmrDone(); } catch (e) {} return _dbg.apply(console, arguments); };
  } catch (e) {}
  function _is402(r) { try { return !!r && ((r.response && r.response.status === 402) || r.status === 402); } catch (e) { return false; } }
  function report(kind, message, stack) { if (_hmrBusy) { _held.push([kind, message, stack]); return; } send(kind, message, stack); }
  window.addEventListener('error', function (e) { var m = e.error == null && typeof e.message === 'string' ? e.message : String((e.error && e.error.message) || e.message); ring(_err, { message: m, stack: e.error && e.error.stack ? String(e.error.stack) : '', t: Date.now() }, 40); if (_is402(e.error)) return; report('error', m, e.error && e.error.stack); });
  window.addEventListener('unhandledrejection', function (e) { var r = e.reason; var m; try { m = (r && r.message) || String(r); } catch (x) { m = Object.prototype.toString.call(r); } ring(_err, { message: String(m), stack: r && r.stack ? String(r.stack) : '', t: Date.now() }, 40); if (_is402(r)) return; if (r instanceof TypeError && String(r.message).indexOf('send') !== -1 && String(r.stack || '').indexOf('vite') !== -1) { post({ __fagHmr: 'attach-failed', error: String(m) }); return; } report('unhandledrejection', m, r && r.stack); });
  // On every (re)load tell the parent to drop stale logs, so the console buffer
  // reflects only the freshly-loaded page (no leftover pre-fix errors).
  post({ __fagReset: true });
  window.addEventListener('load', function () { post({ __fagReset: true }); });

  // ── Network capture: patch fetch + XHR so the agent can inspect API calls ──
  var _now = function () { return (window.performance && performance.now) ? performance.now() : Date.now(); };
  if (window.fetch) {
    var _fetch = window.fetch;
    window.fetch = function (input, init) {
      var url = (typeof input === 'string' ? input : (input && input.url)) || '';
      var method = ((init && init.method) || (typeof input === 'object' && input && input.method) || 'GET').toUpperCase();
      var t0 = _now();
      return _fetch.apply(this, arguments).then(function (res) {
        ring(_net, { type: 'fetch', method: method, url: String(url), status: res.status, ok: res.ok, ms: Math.round(_now() - t0), t: Date.now() }, 60);
        return res;
      }, function (e) {
        ring(_net, { type: 'fetch', method: method, url: String(url), status: 0, error: String((e && e.message) || e), ms: Math.round(_now() - t0), t: Date.now() }, 60);
        throw e;
      });
    };
  }
  (function () {
    var XO = window.XMLHttpRequest && window.XMLHttpRequest.prototype;
    if (!XO || !XO.open || !XO.send) return;
    var _open = XO.open, _send = XO.send;
    XO.open = function (method, url) { this.__fagM = (method || 'GET').toUpperCase(); this.__fagU = String(url || ''); return _open.apply(this, arguments); };
    XO.send = function () {
      var self = this, t0 = _now();
      this.addEventListener('loadend', function () {
        ring(_net, { type: 'xhr', method: self.__fagM || 'GET', url: self.__fagU || '', status: self.status, ok: self.status >= 200 && self.status < 400, ms: Math.round(_now() - t0), t: Date.now() }, 60);
      });
      return _send.apply(this, arguments);
    };
  })();

  // ── Helpers ──
  function $q(s) { return document.querySelector(s); }
  function must(s) { var el = $q(s); if (!el) throw new Error('No element matches: ' + s); return el; }
  function clamp(t, n) { t = t || ''; return t.length > n ? t.slice(0, n) + '…' : t; }
  function centerOf(el) { var r = el.getBoundingClientRect(); return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) }; }
  // Dispatch a full, framework-friendly pointer + mouse sequence (React-safe).
  function realClick(el, button) {
    try { el.scrollIntoView({ block: 'center', inline: 'center' }); } catch (e) {}
    var c = centerOf(el);
    var base = { bubbles: true, cancelable: true, composed: true, clientX: c.x, clientY: c.y, button: button || 0, view: window };
    try { el.dispatchEvent(new PointerEvent('pointerdown', Object.assign({ pointerId: 1, isPrimary: true }, base))); } catch (e) {}
    el.dispatchEvent(new MouseEvent('mousedown', base));
    try { el.dispatchEvent(new PointerEvent('pointerup', Object.assign({ pointerId: 1, isPrimary: true }, base))); } catch (e) {}
    el.dispatchEvent(new MouseEvent('mouseup', base));
    el.dispatchEvent(new MouseEvent('click', base));
  }
  // React tracks input state internally — assigning el.value is ignored. Use the
  // native setter so the framework's onChange actually fires.
  function setNativeValue(el, value) {
    var proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    var d = Object.getOwnPropertyDescriptor(proto, 'value');
    if (d && d.set) d.set.call(el, value); else el.value = value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function pressKeyOn(el, key, mods) {
    mods = mods || {}; var t = el || document.activeElement || document.body;
    var o = { bubbles: true, cancelable: true, key: key, ctrlKey: !!mods.ctrl, shiftKey: !!mods.shift, altKey: !!mods.alt, metaKey: !!mods.meta };
    t.dispatchEvent(new KeyboardEvent('keydown', o));
    t.dispatchEvent(new KeyboardEvent('keyup', o));
  }
  function safe(v) { try { return JSON.parse(JSON.stringify(v === undefined ? null : v)); } catch (e) { return String(v); } }

  // Resolve a target element from EITHER a [ref=eN] handle (from snapshot) or a
  // CSS selector. Refs are the reliable path — the agent picks them from the
  // accessibility snapshot instead of guessing selectors.
  function target(a) {
    var el = a && a.ref ? document.querySelector('[data-fag-ref="' + a.ref + '"]')
           : a && a.selector ? $q(a.selector) : null;
    if (!el) throw new Error('No element for ' + (a && a.ref ? 'ref ' + a.ref : a && a.selector ? a.selector : '(no ref/selector)'));
    return el;
  }
  // ── Accessibility snapshot (Playwright-style ref tree) ──
  function roleOf(el) {
    var r = el.getAttribute('role'); if (r) return r;
    var tag = el.tagName.toLowerCase();
    if (tag === 'a' && el.hasAttribute('href')) return 'link';
    if (tag === 'button') return 'button';
    if (tag === 'input') { var t = (el.getAttribute('type') || 'text').toLowerCase();
      if (t === 'checkbox') return 'checkbox'; if (t === 'radio') return 'radio';
      if (t === 'submit' || t === 'button' || t === 'reset') return 'button';
      if (t === 'range') return 'slider'; return 'textbox'; }
    if (tag === 'textarea') return 'textbox';
    if (tag === 'select') return 'combobox';
    if (tag === 'img') return 'img';
    if (/^h[1-6]$/.test(tag)) return 'heading';
    if (tag === 'nav') return 'navigation'; if (tag === 'main') return 'main';
    if (tag === 'header') return 'banner'; if (tag === 'footer') return 'contentinfo';
    if (tag === 'ul' || tag === 'ol') return 'list'; if (tag === 'li') return 'listitem';
    if (tag === 'form') return 'form'; if (tag === 'label') return 'label'; if (tag === 'table') return 'table';
    return null;
  }
  function isInteractive(el) {
    var t = el.tagName.toLowerCase();
    return t === 'a' || t === 'button' || t === 'input' || t === 'textarea' || t === 'select'
      || el.hasAttribute('onclick') || el.getAttribute('role') === 'button' || (el.tabIndex != null && el.tabIndex >= 0);
  }
  function accName(el) {
    var n = el.getAttribute('aria-label'); if (n) return n;
    var lb = el.getAttribute('aria-labelledby'); if (lb) { var rr = document.getElementById(lb); if (rr) return (rr.innerText || '').trim(); }
    if (el.tagName === 'IMG') return el.getAttribute('alt') || '';
    if (el.tagName === 'INPUT') { var ty = (el.getAttribute('type') || '').toLowerCase();
      if (ty === 'submit' || ty === 'button') return el.value || '';
      return el.getAttribute('placeholder') || el.getAttribute('aria-label') || el.getAttribute('name') || ''; }
    var own = ''; for (var i = 0; i < el.childNodes.length; i++) { var c = el.childNodes[i]; if (c.nodeType === 3) own += c.nodeValue; }
    own = own.trim(); if (own) return own;
    var tit = el.getAttribute('title'); if (tit) return tit;
    return (el.innerText || '').trim();
  }
  function isVisible(el) {
    var s = getComputedStyle(el); if (s.display === 'none' || s.visibility === 'hidden' || s.opacity === '0') return false;
    var r = el.getBoundingClientRect(); return r.width > 0 || r.height > 0;
  }
  // Build the accessibility ref tree (also re-assigns the data-fag-ref handles).
  function buildSnapshot() {
    var old = document.querySelectorAll('[data-fag-ref]');
    for (var k = 0; k < old.length; k++) old[k].removeAttribute('data-fag-ref');
    var lines = []; var n = 0; var CAP = 200;
    function walk(el, depth) {
      if (lines.length >= CAP) return;
      for (var i = 0; i < el.children.length; i++) {
        var c = el.children[i]; var tag = c.tagName.toLowerCase();
        if (tag === 'script' || tag === 'style' || tag === 'noscript') continue;
        if (!isVisible(c)) continue;
        var role = roleOf(c); var emit = role || isInteractive(c); var childDepth = depth;
        if (emit) {
          var name = accName(c).replace(/\s+/g, ' ').trim(); if (name.length > 60) name = name.slice(0, 60) + '…';
          var ref = 'e' + (++n); c.setAttribute('data-fag-ref', ref);
          var pad = ''; for (var dd = 0; dd < depth; dd++) pad += '  ';
          lines.push(pad + '- ' + (role || 'generic') + (name ? ' "' + name + '"' : '') + ' [ref=' + ref + ']');
          childDepth = depth + 1;
        }
        walk(c, childDepth);
      }
    }
    walk(document.body, 0);
    return lines.join('\n') || '(no interactive elements found)';
  }
  function pageScroll() {
    var se = document.scrollingElement || document.documentElement;
    return { y: se.scrollTop, height: se.scrollHeight, viewport: se.clientHeight,
      atBottom: Math.ceil(se.scrollTop + se.clientHeight) >= se.scrollHeight, atTop: se.scrollTop <= 0 };
  }
  // Let the app re-render / navigate after an action, then report the new state
  // (fresh snapshot + scroll position) so the agent can continue by ref.
  function stateAfter(label) {
    return new Promise(function (res) {
      requestAnimationFrame(function () { setTimeout(function () {
        res({ ok: label, url: location.href, title: document.title, scroll: pageScroll(), snapshot: buildSnapshot() });
      }, 150); });
    });
  }

  // ── Interactive Inspect mode (user clicks an element → builder gets it) ──
  var _inspOn = false, _inspOv = null, _inspMove = null, _inspClick = null;
  function cssPath(el) {
    if (!el || el.nodeType !== 1) return '';
    if (el.id) return '#' + el.id;
    var parts = [], node = el;
    while (node && node.nodeType === 1 && node !== document.body && parts.length < 5) {
      var sel = node.tagName.toLowerCase();
      if (node.className && typeof node.className === 'string') {
        var c = node.className.trim().split(/\s+/).filter(Boolean).slice(0, 2);
        if (c.length) sel += '.' + c.join('.');
      }
      var p = node.parentNode;
      if (p && p.children) {
        var same = Array.prototype.filter.call(p.children, function (s) { return s.tagName === node.tagName; });
        if (same.length > 1) sel += ':nth-of-type(' + (Array.prototype.indexOf.call(p.children, node) + 1) + ')';
      }
      parts.unshift(sel); node = node.parentNode;
    }
    return parts.join(' > ');
  }
  function startInspect() {
    if (_inspOn) return; _inspOn = true;
    var ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;z-index:2147483646;pointer-events:none;border:2px solid #22c55e;background:rgba(34,197,94,.12);border-radius:3px;transition:all .04s;';
    document.documentElement.appendChild(ov); _inspOv = ov;
    _inspMove = function (e) {
      var el = e.target; if (!el || el === ov) return;
      var r = el.getBoundingClientRect();
      ov.style.top = r.top + 'px'; ov.style.left = r.left + 'px'; ov.style.width = r.width + 'px'; ov.style.height = r.height + 'px';
    };
    _inspClick = function (e) {
      e.preventDefault(); e.stopPropagation();
      var el = e.target; if (!el || el.nodeType !== 1) return;
      var cls = (el.className && typeof el.className === 'string') ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
      var name = el.tagName.toLowerCase() + (el.id ? '#' + el.id : cls);
      post({ __fagInspect: true, element: { selector: cssPath(el), html: (el.outerHTML || '').slice(0, 2000), name: name } });
      stopInspect();
    };
    document.addEventListener('mousemove', _inspMove, true);
    document.addEventListener('click', _inspClick, true);
    document.body.style.cursor = 'crosshair';
  }
  function stopInspect() {
    _inspOn = false; try { document.body.style.cursor = ''; } catch (e) {}
    if (_inspOv) { try { _inspOv.remove(); } catch (e) {} _inspOv = null; }
    if (_inspMove) document.removeEventListener('mousemove', _inspMove, true);
    if (_inspClick) document.removeEventListener('click', _inspClick, true);
  }

  var COMMANDS = {
    // Playwright-style accessibility snapshot: a YAML-ish tree of roles + names
    // with stable [ref=eN] handles the agent then passes to click/fill/etc.
    snapshot: function () { return buildSnapshot(); },
    // Toggle user-driven element picking (the builder's Inspect button).
    inspectMode: function (a) { if (a && a.on) startInspect(); else stopInspect(); return { ok: a && a.on ? 'inspect on' : 'inspect off' }; },
    inspect: function (a) {
      if (!a.selector && !a.ref) return { url: location.href, title: document.title, text: clamp(document.body && document.body.innerText, 4000) };
      var el = target(a); var cs = getComputedStyle(el); var r = el.getBoundingClientRect();
      var keys = ['color', 'background-color', 'font-size', 'font-family', 'font-weight', 'line-height', 'display', 'padding', 'margin', 'border', 'border-radius', 'width', 'height', 'position', 'opacity', 'box-shadow'];
      var styles = {}; keys.forEach(function (k) { styles[k] = cs.getPropertyValue(k); });
      var attrs = {}; for (var i = 0; i < el.attributes.length; i++) attrs[el.attributes[i].name] = el.attributes[i].value;
      return { tag: el.tagName.toLowerCase(), text: clamp(el.innerText, 500), rect: { x: r.x, y: r.y, w: r.width, h: r.height }, styles: styles, attributes: attrs };
    },
    // Interactions return the RESULTING page state (fresh snapshot + scroll), so
    // the agent immediately sees the effect and continues by ref.
    click: function (a) { realClick(target(a), a.button || 0); return stateAfter('clicked ' + (a.ref || a.selector)); },
    fill: function (a) { setNativeValue(target(a), a.value == null ? '' : String(a.value)); return stateAfter('filled ' + (a.ref || a.selector)); },
    pressKey: function (a) { pressKeyOn((a.ref || a.selector) ? target(a) : null, a.key, a.modifiers); return stateAfter('pressed ' + a.key); },
    scroll: function (a) {
      var el = (a.ref || a.selector) ? target(a) : null; var to = a.to;
      if (to === 'bottom') { var h = el ? el.scrollHeight : document.body.scrollHeight; if (el) el.scrollTop = h; else window.scrollTo({ top: h }); }
      else if (to === 'top') { if (el) el.scrollTop = 0; else window.scrollTo({ top: 0 }); }
      else { var nn = Number(to) || 0; if (el) el.scrollTop = nn; else window.scrollTo({ top: nn }); }
      return stateAfter('scrolled ' + to + (el ? ' (elementScrollTop=' + el.scrollTop + ')' : ''));
    },
    // Arbitrary JS escape hatch (submit forms, inject scripts, drive scrollbars,
    // anything). Result is JSON-sanitized for postMessage.
    evaluate: function (a) { return Promise.resolve((0, eval)(a.code)).then(safe); },

    // ── Powerful additions ──────────────────────────────────────────────────
    // Hover an element (reveals menus / tooltips / hover states).
    hover: function (a) {
      var el = target(a); try { el.scrollIntoView({ block: 'center' }); } catch (e) {}
      var c = centerOf(el), base = { bubbles: true, cancelable: true, clientX: c.x, clientY: c.y, view: window };
      ['pointerover', 'pointerenter', 'mouseover', 'mouseenter', 'mousemove'].forEach(function (t) {
        try { el.dispatchEvent(t.indexOf('pointer') === 0 ? new PointerEvent(t, base) : new MouseEvent(t, base)); } catch (e) {}
      });
      return stateAfter('hovered ' + (a.ref || a.selector));
    },
    // Wait until a selector exists (or text appears) before continuing — for
    // async data loads, route changes, modals, etc. Returns the fresh state.
    waitFor: function (a) {
      var timeout = Math.min(20000, (a && a.timeout) || 6000), start = Date.now();
      return new Promise(function (res, rej) {
        (function check() {
          var ok = a.selector ? !!$q(a.selector) : a.text ? (document.body.innerText || '').indexOf(a.text) >= 0 : true;
          if (ok) { stateAfter('waited for ' + (a.selector || a.text || '')).then(res); return; }
          if (Date.now() - start > timeout) { rej(new Error('timeout (' + timeout + 'ms) waiting for ' + (a.selector || a.text || ''))); return; }
          setTimeout(check, 120);
        })();
      });
    },
    // Navigate the SPA (pushState + popstate) or hard-load an absolute URL.
    navigate: function (a) {
      var to = a.to || a.url || a.path || '/';
      if (/^https?:/i.test(to)) { location.href = to; } else { history.pushState({}, '', to); window.dispatchEvent(new PopStateEvent('popstate')); }
      return stateAfter('navigated to ' + to);
    },
    // Set a <select> value / toggle a checkbox or radio.
    selectOption: function (a) { setNativeValue(target(a), a.value == null ? '' : String(a.value)); return stateAfter('selected ' + a.value); },
    check: function (a) { var el = target(a), want = a.checked !== false; if (!!el.checked !== want) realClick(el, 0); return stateAfter((want ? 'checked ' : 'unchecked ') + (a.ref || a.selector)); },
    // Read text of an element (or the whole page) without a full DOM dump.
    getText: function (a) { var el = (a.ref || a.selector) ? target(a) : document.body; return clamp(el.innerText, (a && a.max) || 4000); },
    // Summarize EVERY element matching a selector (text + rect + visibility) —
    // great for verifying lists/grids/repeated components rendered correctly.
    queryAll: function (a) {
      var els = document.querySelectorAll(a.selector), out = [];
      for (var i = 0; i < els.length && i < 60; i++) { var r = els[i].getBoundingClientRect(); out.push({ i: i, text: clamp(els[i].innerText, 80), rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, visible: isVisible(els[i]) }); }
      return { count: els.length, items: out };
    },
    // Briefly flash-highlight an element (visual debugging of layout/selectors).
    highlight: function (a) {
      var el = target(a); try { el.scrollIntoView({ block: 'center' }); } catch (e) {}
      var r = el.getBoundingClientRect(), ov = document.createElement('div');
      ov.style.cssText = 'position:fixed;z-index:2147483646;pointer-events:none;border:2px solid #f59e0b;background:rgba(245,158,11,.18);border-radius:3px;transition:opacity .3s;top:' + r.top + 'px;left:' + r.left + 'px;width:' + r.width + 'px;height:' + r.height + 'px;';
      document.documentElement.appendChild(ov);
      setTimeout(function () { ov.style.opacity = '0'; setTimeout(function () { try { ov.remove(); } catch (e) {} }, 300); }, 1200);
      return { ok: 'highlighted ' + (a.ref || a.selector) };
    },
    // Recent network requests (fetch + XHR): method, url, status, timing.
    network: function (a) { var lim = (a && a.limit) || 40; return _net.slice(-lim); },
    // Recent console output (buffered in-page) and recent uncaught errors.
    consoleHistory: function (a) { var lim = (a && a.limit) || 50; return _con.slice(-lim); },
    errors: function () { return _err.slice(-30); },
    // App storage — localStorage, sessionStorage, cookies (debug persistence).
    storage: function () {
      function dump(s) { var o = {}; try { for (var i = 0; i < s.length; i++) { var k = s.key(i); o[k] = clamp(s.getItem(k), 2000); } } catch (e) {} return o; }
      return { localStorage: dump(window.localStorage), sessionStorage: dump(window.sessionStorage), cookies: document.cookie };
    },
    // Page performance: paint + navigation timings + resource count.
    perf: function () {
      var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
      var paint = {}; (performance.getEntriesByType ? performance.getEntriesByType('paint') : []).forEach(function (p) { paint[p.name] = Math.round(p.startTime); });
      return { domContentLoaded: Math.round(nav.domContentLoadedEventEnd || 0), load: Math.round(nav.loadEventEnd || 0), firstPaint: paint['first-paint'] || null, firstContentfulPaint: paint['first-contentful-paint'] || null, resources: (performance.getEntriesByType ? performance.getEntriesByType('resource').length : 0) };
    },
    // Quick accessibility scan: missing alts, unlabeled buttons/inputs.
    a11yScan: function () {
      var issues = [];
      document.querySelectorAll('img:not([alt])').forEach(function (im, i) { if (i < 12) issues.push('<img> missing alt: ' + cssPath(im)); });
      document.querySelectorAll('button, [role=button]').forEach(function (b, i) { if (i < 40 && !(b.innerText || '').trim() && !b.getAttribute('aria-label') && !b.getAttribute('title')) issues.push('button without accessible name: ' + cssPath(b)); });
      document.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button])').forEach(function (inp, i) { if (i < 25) { var id = inp.id, lab = id && document.querySelector('label[for="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]'); if (!lab && !inp.getAttribute('aria-label') && !inp.getAttribute('placeholder')) issues.push('input without label: ' + cssPath(inp)); } });
      return { count: issues.length, issues: issues.slice(0, 40) };
    },
  };

  window.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.__fagReq === 'dom') {
      // Serialising documentElement raw and slicing was WRONG: <head> is dominated by the Vite
      // dev client and — because our templates run @tailwindcss/browser@4, a RUNTIME JIT — a
      // generated <style> that on its own dwarfs any sane budget. The slice was consumed
      // entirely by head boilerplate and <body> never survived, so the agent asked for the
      // rendered app and got the empty shell instead.
      //
      // So: strip the things that are never useful for reading a UI (script/style/link bodies),
      // and if it still doesn't fit, fall back to <body> alone — the rendered app is the point.
      var strip = function (node) {
        var kill = node.querySelectorAll('script, style, link, noscript, template');
        for (var i = 0; i < kill.length; i++) { if (kill[i].parentNode) kill[i].parentNode.removeChild(kill[i]); }
        return node.outerHTML || '';
      };
      var clean = function (el) {
        if (!el) return '';
        try { return strip(el.cloneNode(true)); } catch (err) { return el.outerHTML || ''; }
      };
      var CAP = 24000;
      var html = clean(document.documentElement);
      if (html.length > CAP) {
        var bodyOnly = clean(document.body);
        // Prefer a COMPLETE body over a truncated document — a half-serialised tree is worse
        // than no head at all, because unclosed tags read as broken markup.
        html = bodyOnly.length <= CAP
          ? '<!-- head omitted (scripts/styles stripped, too large) -->\n' + bodyOnly
          : bodyOnly.slice(0, CAP) + '\n<!-- …truncated… -->';
      }
      post({ __fagRes: 'dom', id: d.id, html: html });
    } else if (d.__fagReq === 'shot') {
      (async function () {
        // Export shots embed the page's web fonts. html-to-image's own embedding cannot read
        // cross-origin stylesheets (Google Fonts), so captures fell back to Georgia/system fonts.
        // Build the @font-face CSS ourselves: only families the page has loaded, only the Latin
        // subset, each font file inlined as a data URL. Cached for the page's lifetime.
        function fontEmbedCss() {
          if (window.__fagFontCss) return window.__fagFontCss;
          window.__fagFontCss = (async function () {
            var norm = function (s) { return String(s || '').replace(/["']/g, '').trim().toLowerCase(); };
            var used = {};
            try { document.fonts.forEach(function (f) { if (f.status === 'loaded') used[norm(f.family)] = 1; }); } catch (e) {}
            var blocks = [];
            var sheets = Array.prototype.slice.call(document.styleSheets);
            for (var i = 0; i < sheets.length; i++) {
              var sh = sheets[i];
              try {
                var rules = sh.cssRules;
                for (var j = 0; j < rules.length; j++) if (rules[j].type === 5) blocks.push({ css: rules[j].cssText, base: sh.href || location.href });
                continue;
              } catch (e) { /* cross-origin: fetch it below */ }
              if (!sh.href) continue;
              try {
                var text = await (await fetch(sh.href)).text();
                var found = text.match(/@font-face\s*\{[^}]*\}/g) || [];
                for (var k = 0; k < found.length; k++) blocks.push({ css: found[k], base: sh.href });
              } catch (e) {}
            }
            var toData = async function (u) {
              try {
                var blob = await (await fetch(u)).blob();
                return await new Promise(function (res) { var fr = new FileReader(); fr.onload = function () { res(fr.result); }; fr.onerror = function () { res(''); }; fr.readAsDataURL(blob); });
              } catch (e) { return ''; }
            };
            var out = [];
            for (var b = 0; b < blocks.length; b++) {
              var css = blocks[b].css;
              var fam = (/font-family:\s*([^;]+)/i.exec(css) || [])[1];
              if (!fam || !used[norm(fam)]) continue;
              var range = (/unicode-range:\s*([^;}]+)/i.exec(css) || [])[1];
              if (range && range.indexOf('U+0000') < 0 && range.toUpperCase().indexOf('U+0-') < 0) continue; // Latin only
              var refs = css.match(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g) || [];
              var ok = true;
              for (var r = 0; r < refs.length; r++) {
                var raw = /url\(\s*(['"]?)([^'")]+)\1\s*\)/.exec(refs[r])[2];
                if (raw.indexOf('data:') === 0) continue;
                var abs; try { abs = new URL(raw, blocks[b].base).href; } catch (e) { ok = false; break; }
                var data = await toData(abs);
                if (!data) { ok = false; break; }
                css = css.split(refs[r]).join('url("' + data + '")');
              }
              if (ok) out.push(css);
            }
            return out.join('\n');
          })();
          return window.__fagFontCss;
        }
        // html-to-image (bundled into this file, no extra request) renders via SVG
        // foreignObject, so modern CSS colors (oklch/oklab, Tailwind v4) work.
        function bg(el) { var c = getComputedStyle(el).backgroundColor; return (c && c !== 'transparent' && c !== 'rgba(0, 0, 0, 0)') ? c : ''; }
        function errStr(e) {
          if (!e) return 'unknown error';
          if (typeof e === 'string') return e;
          if (e.message) return e.message;
          if (e.target && (e.target.src || e.target.href)) return 'failed to load resource: ' + (e.target.src || e.target.href);
          if (e.type) return 'capture error (' + e.type + ')';
          try { return JSON.stringify(e); } catch (x) { return 'capture failed'; }
        }
        var H = (typeof htmlToImage !== 'undefined' && htmlToImage) || window.htmlToImage;
        if (!H || !H.toJpeg) { post({ __fagRes: 'shot', id: d.id, error: 'screenshot library unavailable' }); return; }
        var PLACEHOLDER = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
        // Default: a light preview shot (thumbnails, agent screenshots). An export asks for more via
        // d.opts: { pixelRatio (capped 1..5), quality (0.5..1), fonts: true to embed web fonts }.
        var want = d.opts || {};
        var opts = {
          quality: want.quality ? Math.min(1, Math.max(0.5, +want.quality)) : 0.7,
          pixelRatio: want.pixelRatio ? Math.min(5, Math.max(1, +want.pixelRatio)) : 0.6,
          skipFonts: !want.fonts,
          backgroundColor: bg(document.body) || bg(document.documentElement) || '#ffffff',
          imagePlaceholder: PLACEHOLDER,
        };
        if (want.fonts) {
          var fcss = '';
          try { fcss = await fontEmbedCss(); } catch (e) {}
          if (fcss) opts.fontEmbedCSS = fcss; else opts.skipFonts = true;
        }
        try {
          post({ __fagRes: 'shot', id: d.id, dataUrl: await H.toJpeg(document.body, opts) });
        } catch (err) {
          try {
            var o2 = {}; for (var k in opts) o2[k] = opts[k];
            o2.skipFonts = true; // a font that cannot be fetched is the usual culprit
            o2.filter = function (node) { return !(node && node.tagName === 'IMG'); };
            post({ __fagRes: 'shot', id: d.id, dataUrl: await H.toJpeg(document.body, o2) });
          } catch (err2) {
            post({ __fagRes: 'shot', id: d.id, error: errStr(err2) });
          }
        }
      })();
    } else if (d.__fagReq === 'cmd') {
      Promise.resolve().then(function () {
        var fn = COMMANDS[d.cmd];
        if (!fn) throw new Error('unknown command: ' + d.cmd);
        return fn(d.args || {});
      }).then(function (result) {
        post({ __fagRes: 'cmd', id: d.id, result: result === undefined ? null : result });
      }).catch(function (err) {
        post({ __fagRes: 'cmd', id: d.id, error: String((err && err.message) || err) });
      });
    }
  });
})();
