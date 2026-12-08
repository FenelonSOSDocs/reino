// Guarda a tela para abrir rápido e instalar no celular. Os dados (saldo, estoque, resgates) sempre vêm da API, nunca daqui.
// 08/12: a tela abre direto do que está guardado e a versão nova é baixada por trás (vale na próxima abertura).
// As fontes do Google ficam guardadas de vez.
const V="reino-v4",FONTES="reino-fontes-v1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"])));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==FONTES).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com"){
    e.respondWith(caches.open(FONTES).then(c=>c.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok||x.type==="opaque")c.put(r,x.clone());return x}))));return}
  if(u.origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:r.mode==="navigate"}).then(m=>{
    const rede=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>m);
    if(m){e.waitUntil(rede);return m}return rede})))});
