/* Mitteilungen aufs Handy, sonst nichts */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(d.title||"Two Bro's",{body:d.body||'',icon:'icon.png',tag:d.tag||'tb',data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL(e.notification.data.url,self.registration.scope).href;e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l[0];if(c){c.postMessage({auf:'einkauf'});return c.focus()}return self.clients.openWindow(u)}))});
