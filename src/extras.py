# curbs, sidewalk joints, parking lines and the surface-kind map (site/extras.bin, site/ground3.webp)
import numpy as np,sys,json,shapely,pyarrow.parquet as pq,rasterio.features as RF,math,struct
sys.path.insert(0,'src');from cfg import *
from scipy import ndimage as N
from PIL import Image
from skimage import measure
from rasterio.transform import Affine
from pyproj import Transformer
T=Transformer.from_crs(4326,2960,always_xy=True).transform
def loc(w): return shapely.transform(shapely.from_wkb(w),lambda x,y:tuple(q-o for q,o in zip(T(x,y),(OX,OY))),interleaved=False)
J=json.load(open('site/campus.json'));X0,Y0,W,H=J['dom'];U=.05
Dm=shapely.box(X0,Y0,X0+W,Y0+H)
seg=[]
for q in pq.read_table('data/segment.parquet').to_pylist():
    g=loc(q['geometry'])
    if g.intersects(Dm):seg.append((q,g.intersection(Dm)))
m=np.load('data/masks.npz');i=m['i'];asp=m['asp'];pav=m['pav'];sh=asp.shape
tr=Affine(.5,0,X0,0,.5,Y0);tr1=Affine(1,0,X0,0,1,Y0)
G=np.array(Image.open('site/ground.webp')).astype(np.float32)
A=(G[...,0]/255-.502)*3.19;PV=(G[...,1]/255-.502)*3.19          # metres inside asphalt / paving, same decoding as the shader
fps=[shapely.Polygon(np.array(b['p']).reshape(-1,2)*U).buffer(0) for b in J['b']];bst=shapely.STRtree(fps)
can=np.load('data/g.npz');vm=can['vm'];z=can['z'];canopy=np.where(vm>-90,vm-z,0)>2.5
idx=lambda x,y:(int(np.clip((y-Y0)*2,0,sh[0]-1)),int(np.clip((x-X0)*2,0,sh[1]-1)))
wd=dict(motorway=8,primary=9,secondary=8,tertiary=7.5,residential=6.5,unclassified=6.5,service=4.5,living_street=6)
roads=[(r,l) for r,q in seg if r['subtype']=='road' and r['class'] in wd for l in getattr(q,'geoms',[q]) if l.geom_type=='LineString']
main=[l for r,l in roads if r['class'] not in('service','motorway')];mst=shapely.STRtree(main);rall=[l for r,l in roads];rst=shapely.STRtree(rall)
foot=[(r['class'],l) for r,q in seg if r['subtype']=='road' and r['class'] in('footway','path','cycleway','pedestrian','track','unknown') for l in getattr(q,'geoms',[q]) if l.geom_type=='LineString' and l.length>.5]
# --- concrete or asphalt, per path
kind=[];vals=[]
for c,l in foot:
    s=np.arange(.5,l.length,1.);p=[l.interpolate(t) for t in s];v=[i[idx(q.x,q.y)] for q in p if pav[idx(q.x,q.y)] and not canopy[idx(q.x,q.y)]]
    near=np.mean([main[mst.nearest(q)].distance(q)<9 for q in p[::3] or [l.centroid]]);md=np.median(v) if len(v)>4 else None
    k=2 if c in('path','track') else 1 if near>.6 or (md is not None and md>.60) else 0
    if k==0 and md is None and l.length<14:k=1
    kind.append(k);vals.append(md)
print('paths concrete/asphalt/trail metres',[int(sum(l.length for (c,l),k in zip(foot,kind) if k==q)) for q in(1,0,2)])
hz=lambda k:RF.rasterize([l.buffer(2.2) for (c,l),q in zip(foot,kind) if q==k],(H,W),transform=tr1)>0
con,bk,trl=hz(1),hz(0),hz(2)
base=np.where(N.distance_transform_edt(~con)<=N.distance_transform_edt(~bk),1.,0.)
base=np.where(con,1.,np.where(bk,0.,base));base[trl&~con&~bk]=0
bm=RF.rasterize(fps,(H,W),transform=tr1)>0;db=N.distance_transform_edt(~bm)
hh=np.zeros((H,W),np.float32)
con8=N.gaussian_filter(base,.7);tr8=N.gaussian_filter((trl&~con&~bk).astype(np.float32),1.)
# paving that belongs to no path but hugs a wall is mostly a bed or worn strip: keep, only shade
occ=np.exp(-np.maximum(N.gaussian_filter(np.minimum(db,20),.6)-.3,0)/2.2)
Image.fromarray((np.stack([con8,tr8,occ],-1)*255).astype(np.uint8)).save('site/ground3.webp',quality=88,method=6)
# --- curbs
CAMP=shapely.Polygon([(-640,-260),(-600,480),(-300,560),(-120,1000),(300,1190),(820,560),(980,-350),(-300,-380)]);shapely.prepare(CAMP)
F=N.gaussian_filter(A,1.0)
cp=[]                                              # places where a path or drive leaves the asphalt: dropped curb
for c,l in foot:
    s=np.arange(0,l.length,.4);q=[l.interpolate(t) for t in s];a=np.array([A[idx(p.x,p.y)]>0 for p in q])
    for k in np.nonzero(a[1:]!=a[:-1])[0]:cp.append((q[k].x,q[k].y))
for x,n,a in J['cross']:cp.append((x*U,n*U))
from scipy.spatial import cKDTree
ck=cKDTree(np.array(cp));strong=[]
curbs=[];tot=0
for c in measure.find_contours(F,0.0):
    p=np.stack([X0+(c[:,1]+.5)*.5,Y0+(c[:,0]+.5)*.5],1)
    closed=np.allclose(p[0],p[-1])
    L=np.hypot(*np.diff(p,axis=0).T).sum()
    if L<16:continue
    for _ in range(3):
        q=p.copy();q[1:-1]=(p[:-2]+2*p[1:-1]+p[2:])/4
        if closed:q[0]=q[-1]=(p[-2]+2*p[0]+p[1])/4
        p=q
    l=shapely.LineString(p).simplify(.05);l=shapely.segmentize(l,1.6);p=np.array(l.coords)
    cur=shapely.contains_xy(CAMP,p[:,0],p[:,1])
    d=np.array([main[mst.nearest(shapely.Point(a))].distance(shapely.Point(a)) for a in p])
    ok=cur|(d<7.5)
    # flush where a drive joins and beside a building wall
    db_=np.array([db[min(H-1,max(0,int(y-Y0))),min(W-1,max(0,int(x-X0)))] for x,y in p])
    h=np.clip((ck.query(p)[0]-1.3)/1.0,0,1)*ok*(db_>1.2)
    # inside = asphalt; orient so asphalt is on the left
    g=l.interpolate(.5,normalized=True);a=np.gradient(p,axis=0);nrm=np.stack([-a[:,1],a[:,0]],1)/np.maximum(np.hypot(a[:,0],a[:,1]),1e-6)[:,None]
    s=np.mean([F[idx(*(p[k]+nrm[k]*.7))]-F[idx(*(p[k]-nrm[k]*.7))] for k in range(0,len(p),3)])
    if s<0:p=p[::-1];h=h[::-1];ok=ok[::-1]
    run=[]
    for q,hh_,o in zip(p,h,ok):
        if o:run.append((q[0],q[1],hh_))
        else:
            if len(run)>4:curbs.append(run)
            run=[]
    if len(run)>4:curbs.append(run)
print('curbs',len(curbs),sum(map(len,curbs)))
# --- joints across concrete walks (x, n, angle across, left width, right width)
jo=[];grid={}
def width(x,y,dx,dy):
    t=0
    while t<4.2 and PV[idx(x+dx*(t+.1),y+dy*(t+.1))]>.02:t+=.1
    return t
for kk,((c,l),k) in enumerate(zip(foot,kind)):
    if k!=1 or l.length<3:continue
    for t in np.arange(.75,l.length,1.5):
        p=l.interpolate(t);q=l.interpolate(min(t+.4,l.length));o=l.interpolate(max(t-.4,0));a=math.atan2(q.y-o.y,q.x-o.x)
        if PV[idx(p.x,p.y)]<.25:continue
        key=(int(p.x//1.2),int(p.y//1.2))
        if any(grid.get((key[0]+u,key[1]+v),kk)!=kk for u in(-1,0,1) for v in(-1,0,1)):continue
        grid[key]=kk;ax,ay=-math.sin(a),math.cos(a);wl,wr=width(p.x,p.y,ax,ay),width(p.x,p.y,-ax,-ay)
        wl=min(wl,2.6);wr=min(wr,2.6)
        if wl+wr<.8:continue
        jo.append((p.x,p.y,math.atan2(ay,ax),wl,wr))
print('joints',len(jo))
# --- parking lines from the cars the scan saw
cars=np.array(J['car']).reshape(-1,3)*[U,U,.01];st=[]
clear=lambda x,y,ca,sa:all(A[idx(x+ca*u,y+sa*u)]>.15 for u in(-2.2,-1,0,1,2.2))
cs=cKDTree(cars[:,:2]);seen=[]
for x,y,a in cars:
    r=rall[rst.nearest(shapely.Point(x,y))];ca,sa=math.cos(a),math.sin(a)
    if r.distance(shapely.Point(x,y))<2.6:continue
    # parallel neighbours side by side make a row
    nb=[j for j in cs.query_ball_point((x,y),3.6) if abs(math.sin(cars[j,2]-a))<.2 and 2<abs(-(cars[j,0]-x)*sa+(cars[j,1]-y)*ca)]
    row=[j for j in cs.query_ball_point((x,y),9) if abs(math.sin(cars[j,2]-a))<.3]
    if not nb or len(row)<3:continue
    a=.5*math.atan2(np.sin(2*cars[row,2]).sum(),np.cos(2*cars[row,2]).sum());ca,sa=math.cos(a),math.sin(a)
    for k in range(-3,4):
        o=(k+.5)*2.65 if k>=0 else (k+.5)*2.65
        X,Y=x-sa*o,y+ca*o
        if abs(k+.5)>1 and not clear(X,Y,ca,sa):continue
        if abs(k+.5)>1 and rall[rst.nearest(shapely.Point(X,Y))].distance(shapely.Point(X,Y))<3.2:continue
        if clear(X,Y,ca*.8,sa*.8):st.append((X,Y,a%math.pi,abs(k+.5)))
st.sort(key=lambda s:s[3]);keep=[];gd={}
for X,Y,a,_ in st:
    k=(int(X//2),int(Y//2))
    if any(math.hypot(X-p[0],Y-p[1])<1.75 and (abs(-(X-p[0])*math.sin(a)+(Y-p[1])*math.cos(a))<1.75) for u in(-1,0,1) for v in(-1,0,1) for p in gd.get((k[0]+u,k[1]+v),[])):continue
    gd.setdefault(k,[]).append((X,Y));keep.append((X,Y,a))
print('stall lines',len(keep))
q=lambda v,o:int(np.clip(round((v-o)/1900*65535),0,65535))
o=[];co=[]
for r in curbs:
    o.append(len(r))
    for x,y,h in r:co+=[q(x,X0),q(y,Y0),int(h*255)]
B=[np.array(o,'<u2'),np.array(co,'<u2'),np.array([v for x,y,a,l,r in jo for v in(q(x,X0),q(y,Y0),int((a%(2*math.pi))/(2*math.pi)*65535),int(l*1000),int(r*1000))],'<u2'),np.array([v for x,y,a in keep for v in(q(x,X0),q(y,Y0),int((a%(2*math.pi))/(2*math.pi)*65535))],'<u2')]
import zlib
raw=np.array([len(b) for b in B],'<u4').tobytes()+b''.join(b.tobytes() for b in B)
open('site/extras.bin','wb').write(zlib.compress(raw,9));print('bytes',len(raw),len(zlib.compress(raw,9)))
np.savez('data/extras_dbg.npz',jo=np.array(jo),st=np.array(keep),base=base)
if 'v' in sys.argv:
    def nr(name,R=60):
        b=[q for q in J['b'] if q.get('n')==name][0];p=np.array(b['p']).reshape(-1,2).mean(0)*U
        for (c,l),k,v in zip(foot,kind,vals):
            d=l.distance(shapely.Point(p))
            if d<R:print(name[:12],c,int(l.length),k,v and round(v,2),[int(t) for t in np.array(l.interpolate(.5,normalized=True).coords[0])-p])
    nr('Sir Howard Douglas Hall');nr('Bridges House');nr('Tilley Hall',50)
