"""Gera o site (docs/) a partir de jogo/: app instalável (PWA) que funciona sem internet."""
import os, shutil, hashlib, json, re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=os.path.join(R,'jogo'); OUT=os.path.join(R,'docs')
if os.path.exists(OUT): shutil.rmtree(OUT)
shutil.copytree(SRC,OUT)
for f in os.listdir(os.path.join(R,'assets')): shutil.copy(os.path.join(R,'assets',f),os.path.join(OUT,f))
NOME="Presidente da Câmara: Vale de Cambra"; CURTO="Presidente VDC"
json.dump({"name":NOME,"short_name":CURTO,"description":"Governa a Câmara de Vale de Cambra: eleições, obras, ruas, empresas e multijogador.",
 "lang":"pt-PT","start_url":"./","scope":"./","display":"fullscreen","orientation":"any","background_color":"#0d1520","theme_color":"#0d1520",
 "icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},
 open(os.path.join(OUT,'manifest.webmanifest'),'w'),ensure_ascii=False,indent=1)
files=[]
for d,_,fs in os.walk(OUT):
    for f in fs: files.append(os.path.relpath(os.path.join(d,f),OUT).replace(os.sep,'/'))
h=hashlib.sha1()
for f in sorted(files): h.update(open(os.path.join(OUT,f),'rb').read())
ver=h.hexdigest()[:10]
open(os.path.join(OUT,'sw.js'),'w').write(f'''/* guarda o jogo no aparelho para abrir sem internet; versão {ver} */
const V="vdc-{ver}"; const F={json.dumps(["./"]+sorted(files))};
self.addEventListener("install",e=>{{ e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())); }});
self.addEventListener("activate",e=>{{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())); }});
self.addEventListener("fetch",e=>{{ const u=new URL(e.request.url); if(e.request.method!=="GET"||u.origin!==location.origin) return;
 e.respondWith(caches.match(e.request,{{ignoreSearch:true}}).then(r=>r||fetch(e.request).then(n=>{{ const c=n.clone(); caches.open(V).then(x=>x.put(e.request,c)); return n; }}))); }});
''')
idx=open(os.path.join(OUT,'index.html')).read()
head='''<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="icon" type="image/png" href="icon-192.png">
<meta name="theme-color" content="#0d1520">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Presidente VDC">
<script>if("serviceWorker" in navigator&&location.protocol==="https:") addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));</script>
'''
idx=idx.replace('</head>',head+'</head>',1)
open(os.path.join(OUT,'index.html'),'w').write(idx)
open(os.path.join(OUT,'.nojekyll'),'w').write('')
print('site gerado, versão',ver,len(files),'ficheiros')
