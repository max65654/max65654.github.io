/* Streamly habite maintenant à /Streamly/ (26/12/2026). Ce fichier remplace celui de l'ancienne adresse sur les appareils : il ne garde rien, n'efface rien, et mène à la nouvelle.
   Une page encore ouverte (un film en cours) n'est pas touchée : ses fichiers viennent de ce qui est gardé, ou de la nouvelle adresse. */
var V='/cine-tracker/',N='/Streamly/';
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
var PAGE='<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="theme-color" content="#181124"><title>Streamly</title><style>html{background:#181124}</style><script>try{if(!matchMedia("(display-mode: browser)").matches||navigator.standalone)sessionStorage.setItem("ctAncien","1");}catch(_){}location.replace("'+N+'"+location.pathname.slice('+V.length+').replace(/^index\\.html$/,"")+location.search+location.hash);</scr'+'ipt></head><body></body></html>';
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.indexOf(V)!==0||r.headers.has('range'))return;
  if(r.mode==='navigate'){
    e.respondWith((self.navigator.onLine===false?caches.match(location.origin+V):Promise.resolve(null)).catch(function(){return null;}).then(function(c){return c||new Response(PAGE,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}});}));return;}
  e.respondWith(caches.match(r).then(function(c){return c||fetch(N+u.pathname.slice(V.length)+u.search);}));});
self.addEventListener('notificationclick',function(e){e.notification.close();var d=(e.notification.data||{}).url||'./';e.waitUntil(self.clients.openWindow(new URL(String(d).replace(location.origin+V,'').replace(V,''),location.origin+N).href));});
self.addEventListener('message',function(e){if(e.data&&e.data.ct==='qui'&&e.ports[0])e.ports[0].postMessage(1);});
