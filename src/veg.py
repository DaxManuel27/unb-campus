import numpy as np,sys,json,shapely,pyarrow.parquet as pq,rasterio.features as RF
sys.path.insert(0,'src');from cfg import *
from scipy import ndimage as N
from rasterio.transform import Affine
from pyproj import Transformer
T=Transformer.from_crs(4326,2960,always_xy=True).transform
def loc(w): return shapely.transform(shapely.from_wkb(w),lambda x,y:tuple(q-o for q,o in zip(T(x,y),(OX,OY))),interleaved=False)
g=np.load('data/g.npz');z=g['z'];vm=g['vm'];tr=Affine(.5,0,X0,0,.5,Y0);sh=z.shape
b=np.load('data/B.npy');m=np.zeros(sh,bool);m[(b[:,1]*2).astype(int),(b[:,0]*2).astype(int)]=1;bm=N.binary_dilation(m,iterations=2)
ch=np.where(vm>-90,vm-z,0);ch[bm]=0;ch=np.clip(ch,0,38)
cf=N.grey_closing(ch,3);s=N.gaussian_filter(cf,1.6);t=[]
s2=N.gaussian_filter(cf,1.0)
pk=np.zeros(sh,bool)
for lo,hi,w,a in((3,8,5,s2),(8,14,7,s),(14,40,9,s)):pk|=(N.maximum_filter(a,w)==a)&(a>=lo)&(a<hi)
L,n=N.label(pk);cm=np.array(N.maximum_position(s,L,range(1,n+1)));lab=np.zeros(sh,np.int32);lab[cm[:,0],cm[:,1]]=np.arange(1,n+1)
d,ii=N.distance_transform_edt(lab==0,return_indices=True);own=lab[tuple(ii)];top=np.r_[0,N.maximum(cf,L,range(1,n+1))]
own=np.where((cf>.35*top[own])&(d<18)&(cf>2),own,0)
ar=np.bincount(own.ravel(),minlength=n+1)*.25;rad=np.sqrt(ar/np.pi);mean=np.bincount(own.ravel(),cf.ravel(),n+1)/np.maximum(ar*4,1)
tz=z[cm[:,0],cm[:,1]]
for i in range(n):
    r=rad[i+1];h=top[i+1]
    if r<.8 or h<3:continue
    slope=(h-mean[i+1])/r;con=slope>1.55 or (h/r>7 and slope>1.2)
    t.append((cm[i,1]/2+X0,cm[i,0]/2+Y0,h,min(r*1.12,8),int(con),slope))
t=np.array(t);print('trees',len(t),'conifer',t[:,4].mean(),'h',np.percentile(t[:,2],[5,50,95]),'r',np.percentile(t[:,3],[5,50,95]),'slope',np.percentile(t[:,5],[10,25,50,75,90]))
np.save('data/trees.npy',t)
# cars
park=[];road=[]
for r in pq.read_table('data/infrastructure.parquet').to_pylist():
    if r['class']=='parking':
        p=loc(r['geometry'])
        if p.area>50:park.append(p)
for r in pq.read_table('data/segment.parquet').to_pylist():
    if r['subtype']=='road' and r['class'] in('service','residential','tertiary','unclassified'):road.append(loc(r['geometry']).buffer(4.5))
pm=RF.rasterize([(p,1) for p in road]+[(p.buffer(1),2) for p in park],sh,transform=tr)
I=g['I'];c=(ch>.75)&(ch<2.3)&(pm>0)&(N.maximum_filter(ch,5)<2.9)
c=N.binary_opening(c,iterations=1);L,n=N.label(c);cars=[]
for i,sl in enumerate(N.find_objects(L)):
    q=np.argwhere(L[sl]==i+1);a=len(q)*.25
    if a<4 or a>400:continue
    y=q[:,0]/2+sl[0].start/2+Y0;x=q[:,1]/2+sl[1].start/2+X0;p=np.c_[x,y];mu=p.mean(0);w_,v=np.linalg.eigh(np.cov((p-mu).T));u=(p-mu)@v
    l0=np.ptp(u[:,1])+.5;l1=np.ptp(u[:,0])+.5
    if l1<1.2:continue
    if a<11 and 3<l0<6.2 and l1<2.7:cars.append((*mu,np.arctan2(v[1,1],v[0,1]),ch[sl][L[sl]==i+1].max()))
    elif l0>4.5:
        # row(s) of cars: car axis perpendicular to row
        rows=max(1,round(l1/5.2));k=max(1,round(l0/2.75))
        for rr in range(rows):
            for kk in range(k):
                uu=u[:,1].min()+(kk+.5)*l0/k;vv=u[:,0].min()+(rr+.5)*l1/rows
                hit=((np.abs(u[:,1]-uu)<1)&(np.abs(u[:,0]-vv)<2)).sum()
                if hit>14:cars.append((*(mu+v[:,1]*uu+v[:,0]*vv),np.arctan2(v[1,0],v[0,0]),1.5))
print('cars',len(cars));np.save('data/cars.npy',np.array(cars))
# shrubs
s=(cf>.7)&(cf<3)&(pm==0)&~(N.maximum_filter(cf,7)>=3);ss=N.gaussian_filter(cf,1)*s;pk=(N.maximum_filter(ss,5)==ss)&(ss>.6);a=np.argwhere(pk);print('shrubs',len(a))
np.save('data/shrubs.npy',np.c_[a[:,1]/2+X0,a[:,0]/2+Y0,cf[a[:,0],a[:,1]]])
