import '@astrojs/internal-helpers/path';
import 'kleur/colors';
import { q as NOOP_MIDDLEWARE_HEADER, v as decodeKey } from './chunks/astro/server_DJ4uARTZ.mjs';
import 'clsx';
import 'es-module-lexer';
import 'html-escaper';

const NOOP_MIDDLEWARE_FN = async (_ctx, next) => {
  const response = await next();
  response.headers.set(NOOP_MIDDLEWARE_HEADER, "true");
  return response;
};

const codeToStatusMap = {
  // Implemented from IANA HTTP Status Code Registry
  // https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  PAYMENT_REQUIRED: 402,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  NOT_ACCEPTABLE: 406,
  PROXY_AUTHENTICATION_REQUIRED: 407,
  REQUEST_TIMEOUT: 408,
  CONFLICT: 409,
  GONE: 410,
  LENGTH_REQUIRED: 411,
  PRECONDITION_FAILED: 412,
  CONTENT_TOO_LARGE: 413,
  URI_TOO_LONG: 414,
  UNSUPPORTED_MEDIA_TYPE: 415,
  RANGE_NOT_SATISFIABLE: 416,
  EXPECTATION_FAILED: 417,
  MISDIRECTED_REQUEST: 421,
  UNPROCESSABLE_CONTENT: 422,
  LOCKED: 423,
  FAILED_DEPENDENCY: 424,
  TOO_EARLY: 425,
  UPGRADE_REQUIRED: 426,
  PRECONDITION_REQUIRED: 428,
  TOO_MANY_REQUESTS: 429,
  REQUEST_HEADER_FIELDS_TOO_LARGE: 431,
  UNAVAILABLE_FOR_LEGAL_REASONS: 451,
  INTERNAL_SERVER_ERROR: 500,
  NOT_IMPLEMENTED: 501,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504,
  HTTP_VERSION_NOT_SUPPORTED: 505,
  VARIANT_ALSO_NEGOTIATES: 506,
  INSUFFICIENT_STORAGE: 507,
  LOOP_DETECTED: 508,
  NETWORK_AUTHENTICATION_REQUIRED: 511
};
Object.entries(codeToStatusMap).reduce(
  // reverse the key-value pairs
  (acc, [key, value]) => ({ ...acc, [value]: key }),
  {}
);

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/","cacheDir":"file:///C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/node_modules/.astro/","outDir":"file:///C:/Users/m515/AppData/Local/Temp/claude/s/526768067038/scratchpad/sub/","srcDir":"file:///C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/","publicDir":"file:///C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/public/","buildClientDir":"file:///C:/Users/m515/AppData/Local/Temp/claude/s/526768067038/scratchpad/sub/client/","buildServerDir":"file:///C:/Users/m515/AppData/Local/Temp/claude/s/526768067038/scratchpad/sub/server/","adapterName":"","routes":[{"file":"file:///C:/Users/m515/AppData/Local/Temp/claude/s/526768067038/scratchpad/sub/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/C:/Program Files/Git/veon-demo-ozon-ltd/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/pages/index.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-renderers":"renderers.mjs","\u0000noop-actions":"_noop-actions.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-manifest":"manifest_BRSUvJNk.mjs","C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_BxgCI2TI.mjs","C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Header.astro?astro&type=script&index=0&lang.ts":"_astro/Header.astro_astro_type_script_index_0_lang.BWVz1e2s.js","C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Houses.astro?astro&type=script&index=0&lang.ts":"_astro/Houses.astro_astro_type_script_index_0_lang.DpPrh9NR.js","C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/pages/index.astro?astro&type=script&index=0&lang.ts":"_astro/index.astro_astro_type_script_index_0_lang.CErFZlMQ.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Header.astro?astro&type=script&index=0&lang.ts","const i=document.querySelector(\"[data-header]\"),m=document.getElementById(\"hero\"),d=document.getElementById(\"kontakty\"),n=document.querySelector(\"[data-bar]\");let s=!1;const r=()=>{s=!1;const t=window.scrollY,c=t>Math.min(window.innerHeight,m.offsetHeight)-120;if(i.classList.toggle(\"is-solid\",t>16),i.classList.toggle(\"is-past\",c),n&&d){const a=c&&d.getBoundingClientRect().top>window.innerHeight-72;n.classList.toggle(\"is-shown\",a),n.inert=!a}},l=()=>{s||(s=!0,requestAnimationFrame(r))};addEventListener(\"scroll\",l,{passive:!0});addEventListener(\"resize\",l);r();const e=document.getElementById(\"menu\"),u=document.querySelector(\"[data-menu-open]\");let o=!1;u.addEventListener(\"click\",()=>e.showModal());document.querySelector(\"[data-menu-close]\").addEventListener(\"click\",()=>e.close());e.addEventListener(\"click\",t=>{t.target.closest('a[href^=\"#\"]')&&(o=!0,e.close())});e.addEventListener(\"close\",()=>{o||u.focus({preventScroll:!0}),o=!1});matchMedia(\"(min-width: 68.75rem)\").addEventListener(\"change\",t=>{t.matches&&e.open&&e.close()});"],["C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Houses.astro?astro&type=script&index=0&lang.ts","const d=e=>document.querySelector(e),r=[...document.querySelectorAll(\"[data-list] > li\")],h=[...document.querySelectorAll(\"[data-filter] input\")],L=d(\"[data-found]\"),E=d(\"[data-reset]\"),g=d(\"[data-more]\"),y=d(\"[data-tail]\"),w=d(\"[data-empty]\"),l=matchMedia(\"(max-width: 43.7499rem)\"),v=matchMedia(\"(min-width: 68.75rem)\"),S=matchMedia(\"(prefers-reduced-motion: reduce)\"),A=\"cubic-bezier(.2, .7, .2, 1)\";let f=!1;const $=()=>l.matches?6:v.matches?8:9,p=e=>h.find(n=>n.name===e&&n.checked)?.value??\"\";function c(e){const n=new Map(r.filter(t=>!t.hidden).map(t=>[t,t.getBoundingClientRect()])),a={area:p(\"area\"),beds:p(\"beds\"),plot:p(\"plot\")},s=r.filter(t=>(!a.area||t.dataset.area===a.area)&&(!a.beds||t.dataset.beds===a.beds)&&(!a.plot||t.dataset.plot===a.plot)),m=f?s:s.slice(0,$()),u=s.length-m.length;if(r.forEach(t=>{t.hidden=!m.includes(t)}),L.textContent=`Знайдено ${s.length} із 17 проєктів`,E.hidden=!(a.area||a.beds||a.plot)||s.length===0,g.hidden=u===0,g.textContent=`Показати ще ${u}`,y.classList.toggle(\"is-full\",u===0),y.hidden=s.length===0,w.hidden=s.length>0,!(!e||S.matches))for(const t of m){t.getAnimations().forEach(k=>k.cancel());const o=n.get(t),i=t.getBoundingClientRect();o?!l.matches&&(o.x!==i.x||o.y!==i.y)&&t.animate([{transform:`translate(${o.x-i.x}px, ${o.y-i.y}px)`},{transform:\"none\"}],{duration:320,easing:A}):t.animate([{opacity:0},{opacity:1}],{duration:l.matches?180:320,easing:\"linear\"})}}const x=e=>{h.forEach(n=>{n.checked=n.value===(n.name===\"area\"?e:\"\")}),f=!1};h.forEach(e=>e.addEventListener(\"change\",()=>{f=!1,c(!0)}));const b=()=>{x(\"\"),c(!0),h[0].focus({preventScroll:!0})};E.addEventListener(\"click\",b);d(\"[data-reset-empty]\").addEventListener(\"click\",b);g.addEventListener(\"click\",()=>{const e=r.filter(a=>!a.hidden).length;f=!0,c(!0);const n=r.filter(a=>!a.hidden)[e];n.tabIndex=-1,n.focus({preventScroll:!0})});document.querySelectorAll(\"[data-pick-area]\").forEach(e=>e.addEventListener(\"click\",()=>{x(e.dataset.pickArea),c(!1)}));[l,v].forEach(e=>e.addEventListener(\"change\",()=>c(!1)));addEventListener(\"pageshow\",e=>{e.persisted&&c(!1)});c(!1);"],["C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/pages/index.astro?astro&type=script&index=0&lang.ts","const r=document.querySelectorAll(\"[data-reveal]\");if(matchMedia(\"(prefers-reduced-motion: reduce)\").matches||!(\"IntersectionObserver\"in window))r.forEach(e=>e.classList.add(\"is-visible\"));else{const e=new IntersectionObserver(s=>{for(const t of s)t.isIntersecting&&(t.target.classList.add(\"is-visible\"),e.unobserve(t.target))},{rootMargin:\"0px 0px -12% 0px\",threshold:.2});r.forEach(s=>e.observe(s))}"]],"assets":["/C:/Program Files/Git/veon-demo-ozon-ltd/file:///C:/Users/m515/AppData/Local/Temp/claude/s/526768067038/scratchpad/sub/index.html"],"buildFormat":"directory","checkOrigin":false,"serverIslandNameMap":[],"key":"zjIiPHtYsVy1yM87G/egHQ2mHlB8aOiu8+ECgHYxKTY="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
