self.addEventListener("install",function(e){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(clients.claim())});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET")return;
e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open("casa-v1").then(function(x){x.put(e.request,c)}).catch(function(){});return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match("./")})}))});
self.addEventListener("push",function(e){var d={};try{d=e.data.json()}catch(x){}e.waitUntil(self.registration.showNotification(d.t||"Nuestra casa",{body:d.b||"",icon:"icon-192.png",badge:"badge.png",tag:d.tag||"casa",renotify:true}))});
self.addEventListener("notificationclick",function(e){e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){return l.length?l[0].focus():clients.openWindow("./")}))});
