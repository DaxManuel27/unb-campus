import numpy as np,sys,json,shapely,pickle,pyarrow.parquet as pq,rasterio.features as RF,urllib.request,io,math,collections
sys.path.insert(0,'src');from cfg import *
from scipy import ndimage as N
from PIL import Image
from rasterio.transform import Affine
from pyproj import Transformer
T=Transformer.from_crs(4326,2960,always_xy=True).transform;TI=Transformer.from_crs(2960,4326,always_xy=True).transform
def loc(w): return shapely.transform(shapely.from_wkb(w),lambda x,y:tuple(q-o for q,o in zip(T(x,y),(OX,OY))),interleaved=False)
D=shapely.box(X0,Y0,X0+W,Y0+H)
def load(t):
    r=[]
    for q in pq.read_table(f'data/{t}.parquet').to_pylist():
        g=loc(q['geometry'])
        if g.intersects(D):r.append((q,g.intersection(D) if g.is_valid else g.buffer(0).intersection(D)))
    return r
g=np.load('data/g.npz');z=g['z'];I=g['I'];vm=g['vm'];sh=z.shape;tr=Affine(.5,0,X0,0,.5,Y0);tr1=Affine(1,0,X0,0,1,Y0)
R=pickle.load(open('data/bld.pkl','rb'))
fps=[shapely.Polygon(r[3][0],r[3][1:]).buffer(0) for r in R];bmask=RF.rasterize(fps,sh,transform=tr)>0
seg,lu,land,wat,inf=map(load,('segment','land_use','land','water','infrastructure'))
def ras(gs,s=sh,t=tr):
    gs=[q for q in gs if not q.is_empty];return RF.rasterize(gs,s,transform=t)>0 if gs else np.zeros(s,bool)
riv=ras([q for r,q in wat if r['subtype'] in('river','pond','water') and 'olygon' in q.geom_type])
wl=float(np.percentile(z[riv&g['ok']],10)) if (riv&g['ok']).any() else 1.
print('river',riv.mean(),wl)
pond=ras([q for r,q in wat if r['subtype'] in('pond','water') and 'olygon' in q.geom_type])
z=np.where(riv&~pond,np.minimum(z,wl),z)
np.save('data/z2.npy',z)
zs=N.gaussian_filter(z,.8);n=np.pad(zs,1,mode='edge');nd=(n[:-1,:-1]+n[1:,:-1]+n[:-1,1:]+n[1:,1:])/4;nd=nd[::2,::2]
print(nd.shape);HQ=np.round(nd*50).astype(np.uint16)
def gz(x,y):
    return N.map_coordinates(nd,[np.atleast_1d(np.clip(np.asarray(y)-Y0,0,H)),np.atleast_1d(np.clip(np.asarray(x)-X0,0,W))],order=1)
# --- paved
lo,hi=np.percentile(I[~bmask],[1,99]);i=np.clip((I-lo)/(hi-lo),0,1);i=N.median_filter(i,3)
wd=dict(motorway=8,primary=9,secondary=8,tertiary=7.5,residential=6.5,unclassified=6.5,service=4.5,living_street=6)
def elevated(r):return any(l['value']>0 for l in r['level_rules'] or []) and r['class'] not in('motorway','cycleway')
def hidden(r):
    if any(l['value']<0 and (not l['between']) for l in r['level_rules'] or []):return True
    return any(('is_tunnel' in f['values'] or 'is_indoor' in f['values']) and not f['between'] for f in r['road_flags'] or [])
rd=[(r,q) for r,q in seg if r['subtype']=='road' and r['class'] in wd];ft=[(r,q) for r,q in seg if r['subtype']=='road' and r['class'] in('footway','path','cycleway','pedestrian','steps','track','unknown') and not hidden(r) and not elevated(r)]
park=[q for r,q in inf if r['class']=='parking' and 'olygon' in q.geom_type]
core=ras([q.buffer(wd[r['class']]/2*.8) for r,q in rd]);near=ras([q.buffer(wd[r['class']]/2+3.5) for r,q in rd]+[p.buffer(2.5) for p in park])
turf=ras([q for r,q in lu if r['class']=='pitch' and r['names'] and r['names']['primary']=='BMO Field'])
print('int roads',np.percentile(i[core],[10,50,90]),'grass',np.percentile(i[ras([q for r,q in lu if r['class']=='grass'])],[10,50,90]))
dark=i<.68
asp=core|(near&dark)|ras([p.buffer(-.5) for p in park])&(i<.72);asp&=~turf
asp=N.binary_opening(N.binary_closing(asp,iterations=2),iterations=1);asp=N.gaussian_filter(asp.astype(np.float32),.9)>.5
fw=lambda r:(1.0 if r['class']=='path' else 1.5 if r['class'] in('cycleway','track','pedestrian') else 1.0)
pc=ras([q.buffer(fw(r)*.85) for r,q in ft]);pn=ras([q.buffer(fw(r)+1.6) for r,q in ft]+[q.buffer(1) for r,q in lu if r['subtype']=='pedestrian']+[p.buffer(7) for p,r in zip(fps,R) if r[0]['camp']])
grav=ras([q.buffer(1) for r,q in ft if r['class'] in('path','track')])
pav=pc|(pn&(i<.74))|ras([q for r,q in lu if r['subtype']=='pedestrian' and 'olygon' in q.geom_type]);pav&=~asp;pav=N.binary_opening(N.binary_closing(pav,iterations=1),iterations=1);pav=N.gaussian_filter(pav.astype(np.float32),.8)>.5;pav&=~turf
def sdf(m):
    s=N.gaussian_filter((N.distance_transform_edt(m)-N.distance_transform_edt(~m)).clip(-9,9)*.5,.8)  # metres, + inside
    return np.clip(128+s*80,0,255).astype(np.uint8)
det=np.clip((i-N.gaussian_filter(i,12))*1.1+.5,0,1)*.5+i*.5
tm=turf;loc_=N.percentile_filter(i[::2,::2],40,25).repeat(2,0).repeat(2,1)[:sh[0],:sh[1]];det=np.where(tm,np.clip((i-loc_)/.35,0,1),det)
Image.fromarray(np.stack([sdf(asp),sdf(pav),(np.round(N.gaussian_filter(det,.7)*20)*12.75).astype(np.uint8)],-1)).save('site/ground.webp',lossless=True,method=3)
can=np.where(vm>-90,vm-z,0)>2.5;cd=N.gaussian_filter(can.astype(np.float32),5)[::2,::2]
wood=ras([q for r,q in land if r['subtype']=='forest' and 'olygon' in q.geom_type],(H,W),tr1);wd2=np.clip(cd*.35+N.gaussian_filter((wood|(N.gaussian_filter(can.astype(np.float32),10)[::2,::2]>.72)).astype(np.float32),2)*.75,0,1)
bed=ras([q for r,q in lu if r['class'] in('flowerbed',)],(H,W),tr1)|ras([q for r,q in land if r['subtype']=='shrub' and 'olygon' in q.geom_type],(H,W),tr1)
pit=N.gaussian_filter(turf[::2,::2].astype(np.float32),.6)*1.
mix=np.maximum(pit*255,riv[::2,::2]*0)
Image.fromarray(np.stack([wd2*255,mix,np.maximum(riv[::2,::2]*255,bed*110)],-1).astype(np.uint8)).save('site/ground2.webp',lossless=True)
np.savez('data/masks.npz',asp=asp,pav=pav,i=i)
Image.fromarray((np.stack([asp*.5+bmask*.5,pav*.9,i*.6],-1)[::-1]*255).astype(np.uint8)).save('out/paved.png')
# --- vectors
c1=lambda v:int(round(v*20))   # 5cm units
J={}
J['b']=[]
nst=shapely.STRtree(fps)
for kb,(info,walls,roofs,fp) in enumerate(R):
    b=dict(n=info['n'] and info['n'].replace('Kinesiolgy','Kinesiology'),c=info['c'],s=info['s'],f=info['f'],k=int(bool(info['camp'])),g=c1(info['g']),t=c1(info['t']),a=int(info['a']))
    if not info['n'] and info['a']<600:
        h=[int(j) for j in nst.query(fps[kb].buffer(1.6)) if R[j][0]['n'] and fps[j].distance(fps[kb])<1.6]
        if h:b['h']=h[0]+1
    b['w']=[c1(v) for w in walls for v in w[:12]];b['e']=''.join(str(w[12]) for w in walls)
    b['r']=[[[c1(v) for v in vv],tt,int(sl*100)] for vv,tt,sl in roofs if tt]
    b['p']=[c1(v) for q in shapely.Polygon(fp[0]).simplify(.3).exterior.coords[:-1] for v in q]
    J['b'].append({k:v for k,v in b.items() if v not in(None,0)})
t=np.load('data/trees.npy');inb=RF.rasterize([p.buffer(.8) for p in fps],sh,transform=tr);k=inb[((t[:,1]-Y0)*2).astype(int),((t[:,0]-X0)*2).astype(int)]==0;t=t[k]
J['tree']=[int(round(v)) for a in t for v in(a[0]*10,a[1]*10,a[2]*10,a[3]*10,int(a[5]>.85))]
s=np.load('data/shrubs.npy');CAMP=shapely.Polygon([(-620,-200),(-560,480),(-250,500),(-100,1000),(250,1000),(800,480),(950,-350),(-300,-350)]);shapely.prepare(CAMP)
k=shapely.contains_xy(CAMP,s[:,0],s[:,1])&~asp[((s[:,1]-Y0)*2).astype(int),((s[:,0]-X0)*2).astype(int)]&~N.binary_dilation(turf,iterations=6)[((s[:,1]-Y0)*2).astype(int),((s[:,0]-X0)*2).astype(int)]&~pav[((s[:,1]-Y0)*2).astype(int),((s[:,0]-X0)*2).astype(int)];s=s[k];print('shrubs',len(s))
J['shrub']=[int(round(v*10)) for a in s for v in a]
c=np.load('data/cars.npy');J['car']=[int(round(v)) for a in c for v in(a[0]*20,a[1]*20,a[2]*100)]
pt=lambda cls:[int(round(v*20)) for r,q in inf if r['class'] in cls and q.geom_type=='Point' for v in(q.x,q.y)]
J['lamp']=pt(['street_lamp']);J['bench']=pt(['bench']);J['bus']=pt(['bus_stop']);J['light']=pt(['lighting']);J['pole']=pt(['power_pole']);J['bin']=pt(['waste_basket']);J['stop']=pt(['stop']);J['rack']=pt(['bicycle_parking'])
def lines(cls,src=inf,key='class'):
    o=[]
    for r,q in src:
        if r[key] in cls:
            if q.geom_type=='Polygon':q=q.exterior
            for l in getattr(q,'geoms',[q]):
                if l.geom_type=='LineString' and l.length>.5:o.append([int(round(v*20)) for c_ in shapely.segmentize(l,4).coords for v in c_[:2]])
    return o
J['fence']=lines(['fence','guard_rail']);J['hedge']=lines(['hedge']);J['wall']=lines(['wall','retaining_wall'])
J['step']=[]
for r,q in ft:
    if r['class']=='steps' and q.geom_type=='LineString':
        w_=(r['width_rules'] or [{}])[0].get('value') or 2.2;J['step'].append([int(w_*20)]+[int(round(v*20)) for c_ in q.coords for v in c_[:2]])
J['road']=[[r['class'],(r['names'] or {}).get('primary')]+[int(round(v*20)) for c_ in l.simplify(.2).coords for v in c_[:2]] for r,q in rd for l in getattr(q,'geoms',[q]) if l.geom_type=='LineString']
J['path']=[[int(round(v*20)) for c_ in l.simplify(.3).coords for v in c_[:2]] for r,q in ft for l in getattr(q,'geoms',[q]) if l.geom_type=='LineString']
J['cross']=[]
rt=[q for r,q in rd if r['class']!='motorway'];st=shapely.STRtree(rt)
for r,q in inf:
    if r['class']=='crossing' and q.geom_type=='Point' and 'unmarked' not in str(r.get('source_tags') or ''):
        j=st.nearest(q);L=rt[j]
        if L.distance(q)<1:
            d=L.project(q);a,b=L.interpolate(max(0,d-1)),L.interpolate(d+1);J['cross'].append([int(round(v)) for v in(q.x*20,q.y*20,math.atan2(b.y-a.y,b.x-a.x)*100)])
bmo=[q for r,q in lu if r['class']=='pitch' and r['names'] and r['names']['primary']=='BMO Field'][0].minimum_rotated_rectangle;bc=np.array(bmo.exterior.coords)[:-1]
e0,e1=bc[1]-bc[0],bc[2]-bc[1];
if np.hypot(*e0)<np.hypot(*e1):e0,e1=e1,e0
J['field']=[float(bc[:,0].mean()),float(bc[:,1].mean()),math.atan2(e0[1],e0[0]),float(np.hypot(*e0)),float(np.hypot(*e1))];print('field',J['field'])
J['area']=[[r['names']['primary'],int(q.centroid.x*20),int(q.centroid.y*20)] for r,q in lu if r['names'] and r['class'] not in('university','residential')]
# doors
ext=[];own=[]
for k,(info,walls,_,_) in enumerate(R):
    if info['camp'] and info['a']>100:
        for w in walls:
            if w[12] and math.hypot(w[2]-w[0],w[3]-w[1])>1.8 and min(w[6]-w[10],w[7]-w[11])>2.6:ext.append(shapely.LineString([w[:2],w[2:4]]));own.append(k)
st=shapely.STRtree(ext);dr=[]
for r,q in ft:
    if q.geom_type!='LineString':continue
    for e in(q.coords[0],q.coords[-1]):
        p=shapely.Point(e[:2]);j=st.nearest(p);L=ext[j]
        if L.distance(p)<2.5:
            d=min(max(L.project(p),.9),L.length-.9);o=L.interpolate(d);a=L.coords
            an=math.atan2(a[1][1]-a[0][1],a[1][0]-a[0][0]);Z=shapely.Point(o.x+1.3*math.sin(an),o.y-1.3*math.cos(an))
            if any(fps[int(k_)].intersects(Z) for k_ in nst.query(Z)):continue
            if all(math.hypot(o.x-x[0],o.y-x[1])>3.5 for x in dr):dr.append((o.x,o.y,math.atan2(a[1][1]-a[0][1],a[1][0]-a[0][0]),L.length,own[j]))
J['door']=[int(round(v)) for d in dr for v in(d[0]*20,d[1]*20,d[2]*100,min(d[3],9)*20,d[4])]
print({k:len(v) for k,v in J.items()})
# backdrop
def ter(zm,x,y):
    return np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(f'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{zm}/{x}/{y}.png').read())).convert('RGB')).astype(float)
zm=12;cx,cy=OX+150,OY+350;M=81;st_=160;gx=(np.arange(M)-M//2)*st_+150;gy=(np.arange(M)-M//2)*st_+350
XX,YY=np.meshgrid(gx,gy);lon,lat=TI(XX+OX,YY+OY);n_=2**zm;px=(lon+180)/360*n_;py=(1-np.arcsinh(np.tan(np.radians(lat)))/np.pi)/2*n_
tx0,ty0=int(px.min()),int(py.min());mos=np.block([[ (lambda a:a[...,0]*256+a[...,1]+a[...,2]/256-32768)(ter(zm,tx,ty)) for tx in range(tx0,int(px.max())+1)] for ty in range(ty0,int(py.max())+1)])
bz=N.map_coordinates(N.gaussian_filter(mos,2),[(py-ty0)*256,(px-tx0)*256],order=1);print('back',bz.min(),bz.max())
ins=(XX>X0)&(XX<X0+W)&(YY>Y0)&(YY<Y0+H);print('offset',np.median(bz[ins]-gz(XX[ins],YY[ins])))
J['back']=dict(x=int(gx[0]),y=int(gy[0]),s=st_,n=M,z=[int(round((v-1.4)*10)) for v in bz.ravel()])
J['wl']=wl;J['dom']=[X0,Y0,W,H]
json.dump(J,open('site/campus.json','w'),separators=(',',':'),ensure_ascii=False)
import zlib,base64
dq=np.diff(HQ.astype(np.int32),axis=1,prepend=0).astype(np.int16);zz=((dq<<1)^(dq>>15)).astype(np.uint16)
raw=np.concatenate([(zz&255).astype(np.uint8).ravel(),(zz>>8).astype(np.uint8).ravel()]).tobytes()
json.dump(dict(w=nd.shape[1],h=nd.shape[0],unit=.02,note='row deltas, zigzag, low bytes then high bytes, deflate, base64',z=base64.b64encode(zlib.compress(raw,9)).decode()),open('site/height.json','w'))
