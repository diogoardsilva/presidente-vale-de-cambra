import json, math, re
E=json.load(open('/home/claude/osm/vdc.json'))['elements']
geo=open('/home/claude/vdc2/data/geo.js').read(); GEO=json.loads(geo[geo.index('{'):geo.rindex('}')+1])
C=math.cos(40.833*math.pi/180)
def km(lat,lon): return (round((lon+8.335)*111.32*C,3), round((40.833-lat)*110.574,3))
def pip(p,P):
    c=False; j=len(P)-1
    for i in range(len(P)):
        a,b=P[i],P[j]
        if (a[1]>p[1])!=(b[1]>p[1]) and p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0]: c=not c
        j=i
    return c
def freg(p):
    for k,f in GEO['F'].items():
        if pip(p,f['poly']): return k
    return None
def center(e):
    if e['type']=='node': return km(e['lat'],e['lon'])
    g=e.get('geometry') or []
    if not g:
        b=e.get('bounds'); 
        return km((b['minlat']+b['maxlat'])/2,(b['minlon']+b['maxlon'])/2) if b else None
    return km(sum(p['lat'] for p in g)/len(g), sum(p['lon'] for p in g)/len(g))
def area(e):
    g=e.get('geometry') or []
    if len(g)<3: return 0
    P=[km(p['lat'],p['lon']) for p in g]
    return abs(sum(P[i][0]*P[i-1][1]-P[i-1][0]*P[i][1] for i in range(len(P))))/2*1e6
SHOP={'hairdresser':'Cabeleireiro','clothes':'Loja de roupa','convenience':'Mercearia','car_repair':'Oficina automóvel','bakery':'Padaria','supermarket':'Supermercado','jewelry':'Ourivesaria','doityourself':'Drogaria e bricolage','shoes':'Sapataria','florist':'Florista','car':'Stand de automóveis','electronics':'Eletrónica','books':'Livraria','department_store':'Loja','butcher':'Talho','confectionery':'Pastelaria','optician':'Ótica','furniture':'Móveis','beauty':'Estética','hardware':'Ferragens','mobile_phone':'Telemóveis','pastry':'Pastelaria','gift':'Presentes','variety_store':'Bazar','car_parts':'Peças auto','tyres':'Pneus','pet':'Animais','sports':'Desporto','computer':'Informática','stationery':'Papelaria','kiosk':'Quiosque','greengrocer':'Frutaria','wine':'Garrafeira','travel_agency':'Agência de viagens','funeral_directors':'Agência funerária','agrarian':'Produtos agrícolas','motorcycle':'Motas','bicycle':'Bicicletas','tobacco':'Tabacaria','laundry':'Lavandaria','dry_cleaning':'Lavandaria','toys':'Brinquedos','interior_decoration':'Decoração','kitchen':'Cozinhas','tailor':'Alfaiate','photo':'Fotografia','cosmetics':'Perfumaria','chemist':'Drogaria','paint':'Tintas','garden_centre':'Jardinagem','bed':'Colchoaria','fabric':'Tecidos','music':'Música','copyshop':'Reprografia','massage':'Massagens','medical_supply':'Ortopedia','seafood':'Peixaria','deli':'Charcutaria','alcohol':'Bebidas','trade':'Materiais de construção','farm':'Produtos da quinta'}
AM={'restaurant':('Restaurante',9),'cafe':('Café',3),'bar':('Bar',3),'fast_food':('Comida rápida',5),'pharmacy':('Farmácia',7),'bank':('Banco',8),'fuel':('Posto de combustível',5),'dentist':('Clínica dentária',6),'clinic':('Clínica',12),'veterinary':('Veterinário',4),'car_wash':('Lavagem auto',2),'pub':('Bar',3),'ice_cream':('Gelataria',3),'driving_school':('Escola de condução',4),'doctors':('Consultório',4),'nightclub':('Discoteca',8),'post_office':('Correios',5),'marketplace':('Mercado',6),'events_venue':('Salão de festas',8),'nursing_home':('Lar',30),'childcare':('Creche',10),'language_school':('Escola de línguas',4),'music_school':('Escola de música',4)}
OFF={'insurance':'Seguros','estate_agent':'Imobiliária','lawyer':'Advogados','accountant':'Contabilidade','company':'Empresa','architect':'Arquitetura','notary':'Notário','employment_agency':'Emprego','it':'Informática','consulting':'Consultoria'}
biz=[]; seen=set()
for e in E:
    t=e.get('tags',{}); n=t.get('name')
    if not n: continue
    tipo=None; setor=None; emp=4
    if 'shop' in t: tipo='loja'; setor=SHOP.get(t['shop'],'Comércio'); emp=8 if t['shop'] in('supermarket','department_store','doityourself','car','trade') else 3
    elif t.get('amenity') in AM: tipo='loja'; setor,emp=AM[t['amenity']]
    elif 'office' in t: tipo='serv'; setor=OFF.get(t['office'],'Escritório'); emp=5
    elif 'craft' in t: tipo='loja'; setor='Oficina'; emp=4
    elif t.get('tourism') in('hotel','guest_house','apartment','hostel','motel','chalet'): tipo='loja'; setor='Alojamento'; emp=6 if t['tourism']=='hotel' else 2
    elif t.get('man_made')=='works' or 'industrial' in t or t.get('building') in('industrial','manufacture','warehouse') or t.get('landuse')=='industrial':
        if t.get('landuse')=='industrial' and re.search(r'zona industrial|parque',n,re.I): continue
        tipo='fab'; setor={'sawmill':'Serração','factory':'Fábrica','food':'Indústria alimentar','dairy':'Laticínios'}.get(t.get('industrial') or t.get('product',''),'Indústria'); emp=max(10,min(600,int(area(e)/90)))
    else: continue
    if re.match(r'(zi |zona |p[oó]lo |parque |armaz[eé]m da c[aâ]mara)',n,re.I): continue
    c=center(e)
    if not c: continue
    f=freg(c)
    if not f: continue
    key=(n.lower(),setor)
    if key in seen: continue
    seen.add(key)
    biz.append([n,tipo,setor,f,c[0],c[1],emp])
places=[]
for e in E:
    t=e.get('tags',{})
    if e['type']=='node' and 'place' in t and t.get('name'):
        c=km(e['lat'],e['lon']); places.append([t['name'],t['place'],c[0],c[1]])
# estradas principais para o trânsito
roads=[]
for e in E:
    t=e.get('tags',{})
    if e['type']=='way' and t.get('highway') in('primary','secondary','tertiary') and e.get('geometry'):
        P=[km(p['lat'],p['lon']) for p in e['geometry']]
        L=sum(math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]) for i in range(1,len(P)))
        if L>0.7: roads.append({'n':t.get('name',''),'h':t['highway'][0],'p':[[round(x,2),round(y,2)] for x,y in P]})
roads.sort(key=lambda r:-len(r['p'])); roads=roads[:60]
nb=sum(1 for e in E if 'building' in e.get('tags',{}))
nr=sum(1 for e in E if 'highway' in e.get('tags',{}))
open('/home/claude/vdc2/data/osm.js','w').write('window.OSM='+json.dumps({'biz':biz,'places':places,'roads':roads,'nb':nb,'nr':nr,'ppk':125},ensure_ascii=False,separators=(',',':'))+';')
import collections
print(len(biz),collections.Counter(b[1] for b in biz),len(places),len(roads))
print([b[:4] for b in biz if b[1]=='fab'][:40])
# ---- ligar as ruas do jogo ao traçado real ----
import unicodedata
def norm(s):
    s=unicodedata.normalize('NFD',s.lower()); s=''.join(c for c in s if unicodedata.category(c)!='Mn')
    s=re.sub(r'\b(r\.|rua)\b','rua',s); s=re.sub(r'\b(av\.|avenida)\b','avenida',s); s=re.sub(r'\b(trav\.|travessa)\b','travessa',s)
    s=re.sub(r'\b(dr\.?|doutor)\b','doutor',s); s=re.sub(r'\b(eng\.?|engenheiro)\b','engenheiro',s); s=re.sub(r'\b(d\.|dom|dona)\b','d',s)
    s=re.sub(r'[^a-z0-9 ]',' ',s); return ' '.join(s.split())
rj=open('/home/claude/vdc2/data/ruas.js').read(); RUAS=json.loads(rj[rj.index('['):rj.rindex(']')+1])
byname={}
for e in E:
    t=e.get('tags',{})
    if e['type']=='way' and 'highway' in t and t.get('name') and e.get('geometry'):
        byname.setdefault(norm(t['name']),[]).append([km(p['lat'],p['lon']) for p in e['geometry']])
plc={norm(p[0]):(p[2],p[3]) for p in places}
geo_r={}; hit=0
for i,r in enumerate(RUAS):
    ws=byname.get(norm(r[0]))
    if not ws: continue
    # se houver ruas com o mesmo nome em sítios diferentes, escolher as perto do lugar
    ref=plc.get(norm(r[1] or '')) or plc.get(norm(r[2] or ''))
    if ref and len(ws)>1:
        def dist(w): cx=sum(p[0] for p in w)/len(w); cy=sum(p[1] for p in w)/len(w); return math.hypot(cx-ref[0],cy-ref[1])
        ws=sorted(ws,key=dist); d0=dist(ws[0]); ws=[w for w in ws if dist(w)<d0+0.8]
    geo_r[i]=[[[round(x,3),round(y,3)] for x,y in w] for w in ws[:6]]; hit+=1
s=open('/home/claude/vdc2/data/osm.js').read()[:-1]
s=s[:-1]+',"ruas":'+json.dumps(geo_r,separators=(',',':'))+'};'
open('/home/claude/vdc2/data/osm.js','w').write(s)
print('ruas ligadas',hit,'de',len(RUAS))
