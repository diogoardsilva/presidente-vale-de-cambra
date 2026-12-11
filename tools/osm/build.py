import json, math, re, sys
import numpy as np
from PIL import Image, ImageDraw
SRC='/home/claude/osm/vdc.json'; G=json.load(open('/home/claude/osm/game.json'))
geo=open('/home/claude/vdc2/data/geo.js').read(); GEO=json.loads(geo[geo.index('{'):geo.rindex('}')+1])
B=GEO['B']; PPK=125  # pixels per km (8 m)
W=int((B[2]-B[0])*PPK)+1; H=int((B[3]-B[1])*PPK)+1
C=math.cos(40.833*math.pi/180)
def km(lat,lon): return ((lon+8.335)*111.32*C, (40.833-lat)*110.574)
def px(lat,lon):
    x,y=km(lat,lon); return ((x-B[0])*PPK,(y-B[1])*PPK)
E=json.load(open(SRC))['elements']
# ---- base from game grids ----
NX,NY=G['NX'],G['NY']; el=np.array(G['el'],dtype=np.float32).reshape(NY,NX)/1000; fo=np.array(G['fo'],dtype=np.int16).reshape(NY,NX)
# game tile = 0.1 km; tile (i,j) covers km B0+i*0.1
def up(a):
    ys=(np.arange(H)/PPK)/0.1; xs=(np.arange(W)/PPK)/0.1
    yi=np.clip(ys,0,NY-1.001); xi=np.clip(xs,0,NX-1.001)
    y0=np.floor(yi).astype(int); x0=np.floor(xi).astype(int); fy=(yi-y0)[:,None]; fx=(xi-x0)[None,:]
    a=a.astype(np.float32)
    return (a[y0][:,x0]*(1-fy)*(1-fx)+a[y0+1][:,x0]*fy*(1-fx)+a[y0][:,x0+1]*(1-fy)*fx+a[y0+1][:,x0+1]*fy*fx)
E2=up(el)
gy,gx=np.gradient(E2); shade=np.clip(1+(-gx*0.8-gy*1.2)*60,0.72,1.22)
rng=np.random.default_rng(7)
FOR=up((fo>0).astype(np.float32))
img=np.zeros((H,W,3),dtype=np.float32)
grass=np.array([126,160,86]); forest=np.array([63,104,52]); forest2=np.array([52,90,44]); high=np.array([140,150,96])
noise=rng.random((H,W))
isF=(FOR+ (noise-0.5)*0.35)>0.5
img[:]=grass
img[isF]=np.where((noise[isF]<0.5)[:,None],forest,forest2)
hi=E2>0.72; img[hi&~isF]=high
# tree speckles
sp=(noise>0.93)&isF; img[sp]=[88,130,66]
sp2=(noise<0.05)&isF; img[sp2]=[34,62,30]
base=Image.fromarray(np.clip(img*shade[...,None],0,255).astype(np.uint8),'RGB').convert('RGBA')
d=ImageDraw.Draw(base)
def ring(e):
    g=e.get('geometry'); 
    return [px(p['lat'],p['lon']) for p in g] if g else None
LAND={'forest':(58,98,48),'residential':(201,193,174),'farmland':(170,184,98),'grass':(124,180,82),'vineyard':(140,166,70),'industrial':(176,172,164),'farmyard':(184,170,130),'cemetery':(138,154,122),'religious':(196,188,170),'meadow':(146,180,92),'garages':(170,166,160),'recreation_ground':(110,176,80),'quarry':(170,160,146),'orchard':(132,170,76),'construction':(184,168,140),'commercial':(196,180,170),'conservation':(90,130,70),'military':(150,150,120)}
NAT={'wood':(58,98,48),'scrub':(124,140,80),'bare_rock':(160,154,140),'grassland':(150,180,96),'wetland':(110,150,130),'heath':(140,140,90),'beach':(220,206,160)}
order=[]
for e in E:
    t=e.get('tags',{})
    if e['type']!='way' or 'geometry' not in e: continue
    if 'landuse' in t and t['landuse'] in LAND: order.append((0 if t['landuse'] in('forest',) else 1,LAND[t['landuse']],e,t['landuse']))
    elif t.get('natural') in NAT: order.append((0,NAT[t['natural']],e,t['natural']))
order.sort(key=lambda o:o[0])
for _,col,e,k in order:
    pts=ring(e)
    if len(pts)>2:
        d.polygon(pts,fill=col)
        if k in('vineyard','orchard'):
            xs=[p[0] for p in pts]; ys=[p[1] for p in pts]
            # rows
            m=Image.new('L',base.size,0); ImageDraw.Draw(m).polygon(pts,fill=255)
            x0,x1,y0,y1=int(min(xs)),int(max(xs)),int(min(ys)),int(max(ys))
            for yy in range(y0,y1+1,2):
                for xx in range(x0,x1+1):
                    if 0<=xx<W and 0<=yy<H and m.getpixel((xx,yy)): base.putpixel((xx,yy),(98,130,50,255))
        if k in('forest','wood'):
            xs=[p[0] for p in pts]; ys=[p[1] for p in pts]
# parks / pitches
for e in E:
    t=e.get('tags',{}); 
    if e['type']!='way' or 'geometry' not in e: continue
    l=t.get('leisure')
    if l in('park','garden','playground'): d.polygon(ring(e),fill=(110,180,80))
    elif l in('pitch','stadium','sports_centre'):
        d.polygon(ring(e),fill=(86,160,70)); d.line(ring(e)+[ring(e)[0]],fill=(230,240,220),width=1)
    elif l=='swimming_pool': d.polygon(ring(e),fill=(90,180,230))
# water
WC=(74,144,200); WC2=(56,120,180)
for e in E:
    t=e.get('tags',{})
    if e['type']=='way' and 'geometry' in e and t.get('natural')=='water': d.polygon(ring(e),fill=WC)
for e in E:
    t=e.get('tags',{}); w=t.get('waterway')
    if e['type']=='way' and 'geometry' in e and w in('river','stream','canal','ditch'):
        wd={'river':4,'canal':2,'stream':1,'ditch':1}[w]
        d.line(ring(e),fill=WC if w!='stream' else WC2,width=wd)
# roads
RC={'motorway':(224,150,60,6),'trunk':(232,170,70,5),'primary':(242,200,75,4),'primary_link':(242,200,75,3),'secondary':(246,222,120,4),'tertiary':(248,236,170,3),'tertiary_link':(248,236,170,2),'unclassified':(244,240,228,2),'residential':(244,240,228,2),'living_street':(236,228,210,2),'pedestrian':(226,214,190,2),'service':(236,232,220,1),'track':(176,148,104,1),'path':(196,170,120,1),'footway':(214,196,160,1),'cycleway':(80,160,100,1),'steps':(200,180,150,1),'bridleway':(176,148,104,1)}
rank=['track','path','footway','bridleway','steps','cycleway','service','pedestrian','living_street','residential','unclassified','tertiary_link','tertiary','secondary','primary_link','primary','trunk','motorway']
ways=[e for e in E if e['type']=='way' and 'geometry' in e and e.get('tags',{}).get('highway') in RC]
ways.sort(key=lambda e:rank.index(e['tags']['highway']))
for pas in (0,1):
    for e in ways:
        h=e['tags']['highway']; c=RC[h]; pts=ring(e)
        if h in('track','path','footway','bridleway','steps'):
            if pas==1:
                for k,(a,b) in enumerate(zip(pts,pts[1:])):
                    d.line([a,b],fill=c[:3],width=1)
            continue
        if pas==0 and c[3]>=2: d.line(pts,fill=(90,84,70),width=c[3]+2)
        if pas==1: d.line(pts,fill=c[:3],width=c[3])
# buildings
nb=0; cent=[]
for e in E:
    t=e.get('tags',{})
    if e['type']=='way' and 'geometry' in e and 'building' in t:
        pts=ring(e)
        if len(pts)<3: continue
        b=t['building']; nb+=1
        xs0=[p[0] for p in pts]; ys0=[p[1] for p in pts]; ar=0.5*abs(sum(xs0[i]*ys0[i-1]-xs0[i-1]*ys0[i] for i in range(len(pts))))
        if b=='yes' and ar>22: b='industrial'
        col=(184,92,62) if b in('house','yes','residential','detached','garage','shed','barn','farm_auxiliary') else (150,158,168) if b in('industrial','manufacture','warehouse','commercial','retail') else (236,232,220) if b in('church','chapel','school','public') else (120,110,100) if b=='ruins' else (200,110,70)
        d.polygon(pts,fill=col,outline=(70,50,40))
        xs=[p[0] for p in pts]; ys=[p[1] for p in pts]; cent.append((sum(xs)/len(xs),sum(ys)/len(ys)))
# concelho mask
mask=Image.new('L',base.size,0); md=ImageDraw.Draw(mask)
for f in GEO['F'].values():
    md.polygon([((x-B[0])*PPK,(y-B[1])*PPK) for x,y in f['poly']],fill=255)
base.putalpha(mask)
q=base.quantize(colors=96,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE)
q.save('/home/claude/vdc2/data/mapa.png',optimize=False)
print('img',W,H,'buildings',nb)
