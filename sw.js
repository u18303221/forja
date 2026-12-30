const V='forja-v39',FILES=['./','index.html','coach.js','food.js','panel.js','mind.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','3d/h3d.js','3d/moves.js','3d/three.js','3d/GLTFLoader.js','3d/BufferGeometryUtils.js'],
  BODY=['m','f'].flatMap(k=>[k+'.gltf',k+'h.gltf',k+'.jpg',k+'n.jpg']).map(f=>'3d/'+f);
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'}))).then(()=>Promise.all(BODY.map(f=>c.add(f).catch(()=>{}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  const m=/\/(coach|food|panel|mind)\.js$/.exec(u.pathname),page=m||q.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname),key=m?m[1]+'.js':'index.html';
  if(page){ // la app: primero internet (siempre la última versión), si no hay, la copia guardada
    e.respondWith(new Promise(res=>{let done=false;const fb=()=>{if(!done){done=true;res(caches.match(key).then(h=>h||fetch(q)))}};
      const t=setTimeout(fb,4000);
      fetch(q,{cache:'no-store'}).then(r=>{clearTimeout(t);if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(key,c))}if(!done){done=true;res(r.ok?r:caches.match(key).then(h=>h||r))}}).catch(()=>{clearTimeout(t);fb()})}));return}
  const net=fetch(q).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(q,c)))}return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(q,{ignoreSearch:true}).then(hit=>hit||net.catch(()=>caches.match('index.html'))))});
