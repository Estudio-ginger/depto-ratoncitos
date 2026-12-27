var C='casa-12b8efc99d',L=['./','app.webmanifest','icono-192.png','icono-180.png'];
addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(L)}).then(function(){return skipWaiting()}))});
addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('casa-')===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return clients.claim()}))});
addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(function(r){if(r.ok){var k=r.clone();caches.open(C).then(function(c){c.put('./',k)})}return r}).catch(function(){return caches.match('./')}));
else e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request)}))});
