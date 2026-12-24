import numpy as np,sys,json,shapely,pyarrow.parquet as pq,rasterio.features as RF,mapbox_earcut as E,multiprocessing as mp,warnings
warnings.filterwarnings('ignore')
sys.path.insert(0,'src');from cfg import *
from scipy import ndimage as N
from shapely import affinity as A
from shapely.geometry import shape,Polygon,LineString,Point
from pyproj import Transformer
T=Transformer.from_crs(4326,2960,always_xy=True).transform
def loc(w): return shapely.transform(shapely.from_wkb(w),lambda x,y:tuple(q-o for q,o in zip(T(x,y),(OX,OY))),interleaved=False)
G=np.load('data/g.npz')['z']
B=np.load('data/B.npy');B[:,0]+=X0;B[:,1]+=Y0
CELL=20;ci=((B[:,1]-Y0)//CELL).astype(int)*1000+((B[:,0]-X0)//CELL).astype(int);o=np.argsort(ci,kind='stable');B=B[o];ci=ci[o]
def pts(x0,y0,x1,y1):
    r=[]
    for j in range(int((y0-Y0)//CELL),int((y1-Y0)//CELL)+1):
        a=np.searchsorted(ci,j*1000+max(0,int((x0-X0)//CELL)));b=np.searchsorted(ci,j*1000+max(0,int((x1-X0)//CELL)),side='right');r.append(B[a:b])
    p=np.concatenate(r) if r else B[:0]
    return p[(p[:,0]>=x0)&(p[:,0]<=x1)&(p[:,1]>=y0)&(p[:,1]<=y1)]
def gz(x,y):
    fx=np.clip((np.asarray(x)-X0)*2-.5,0,W*2-2);fy=np.clip((np.asarray(y)-Y0)*2-.5,0,H*2-2)
    return N.map_coordinates(G,[np.atleast_1d(fy),np.atleast_1d(fx)],order=1)
CAMP=shapely.Polygon([(-620,-200),(-560,480),(-250,500),(-100,1000),(250,1000),(800,480),(950,-350),(-300,-350)])
def angle(p):
    c=np.asarray(p.exterior.coords);d=np.diff(c,axis=0);l=np.hypot(*d.T);a=np.arctan2(d[:,1],d[:,0])*4
    return np.degrees(np.arctan2((l*np.sin(a)).sum(),(l*np.cos(a)).sum())/4)
def proc(job):
    idx,p,info=job
    try:return one(idx,p,info)
    except Exception as e:return ('err',info.get('n'),repr(e))
def one(idx,p,info):
    camp=info['camp'];S=.5
    if p.geom_type=='MultiPolygon':p=max(p.geoms,key=lambda g:g.area)
    p=Polygon(p.exterior,[r for r in p.interiors if Polygon(r).area>6]).simplify(.15)
    x0,y0,x1,y1=p.bounds;q=pts(x0-4,y0-4,x1+4,y1+4)
    if len(q)<30:return None
    # align footprint
    if info.get('osm'):
        w,h=int((x1-x0+8)/S)+1,int((y1-y0+8)/S)+1;m=np.zeros((h,w),np.float32);m[((q[:,1]-y0+4)/S).astype(int),((q[:,0]-x0+4)/S).astype(int)]=1
        tr=rasterio_tr(x0-4,y0-4,S);f=RF.rasterize([p],(h,w),transform=tr).astype(np.float32)
        best=(-1e9,0,0)
        for dy in range(-6,7):
            for dx in range(-6,7):
                s=(np.roll(np.roll(f,dy,0),dx,1)*(m*2-1)).sum()-.02*f.sum()*np.hypot(dx,dy)/3
                if s>best[0]:best=(s,dx,dy)
        p=A.translate(p,best[1]*S,best[2]*S)
    cx,cy=p.centroid.coords[0];an=angle(p);R=A.rotate(A.translate(p,-cx,-cy),-an,origin=(0,0))
    c,s=np.cos(np.radians(-an)),np.sin(np.radians(-an));dx,dy=q[:,0]-cx,q[:,1]-cy;X=dx*c-dy*s;Y=dx*s+dy*c
    x0,y0,x1,y1=R.bounds;x0-=1;y0-=1;w,h=int((x1-x0+1)/S)+1,int((y1-y0+1)/S)+1
    i=((X-x0)/S).astype(int);j=((Y-y0)/S).astype(int);k=(i>=0)&(j>=0)&(i<w)&(j<h)
    z=np.full((h,w),-1e3,np.float32);np.maximum.at(z,(j[k],i[k]),q[k,2]);has=z>-900
    if has.sum()<12:return None
    dist,ii=N.distance_transform_edt(~has,return_indices=True);z=z[tuple(ii)]
    z=N.median_filter(z,3)
    ins=RF.rasterize([R.buffer(.7)],(h,w),transform=rasterio_tr(x0,y0,S),all_touched=True)>0
    per=np.array([p.exterior.interpolate(t,normalized=True).coords[0] for t in np.linspace(0,1,40)]);gg=gz(per[:,0],per[:,1]);g0=float(np.median(gg));gmin=float(gg.min())
    ins&=(z-gmin>1.6)
    lab=np.zeros((h,w),np.int32);planes=[None];un=ins.copy()
    yy,xx=np.mgrid[:h,:w]*S;tol=.22 if camp else .4;mn=14 if camp else 40
    zx=N.uniform_filter(N.sobel(z,1)/8/S,3);zy=N.uniform_filter(N.sobel(z,0)/8/S,3)
    rough=N.uniform_filter(np.abs(z-N.uniform_filter(z,5)),3)+100*(~N.binary_erosion(ins,iterations=1))
    tried=np.zeros_like(un);n=0
    for it in range(150 if camp else 24):
        cand=un&~tried
        if cand.sum()<mn:break
        r=np.where(cand,rough,1e9);sj,si=np.unravel_index(np.argmin(r),r.shape)
        a=np.array([zx[sj,si],zy[sj,si],0]);a[2]=z[sj,si]-a[0]*xx[sj,si]-a[1]*yy[sj,si];ok=False
        if r[sj,si]>50:break
        for t in range(6):
            m=un&(np.abs(z-(a[0]*xx+a[1]*yy+a[2]))<tol*(1.6 if t<2 else 1));L,_=N.label(m)
            if not L[sj,si]:break
            m=L==L[sj,si]
            if m.sum()<mn:break
            M=np.c_[xx[m],yy[m],np.ones(m.sum())];a=np.linalg.lstsq(M,z[m],rcond=None)[0];ok=True
        if ok and m.sum()>=mn:
            if np.hypot(a[0],a[1])<.045:a=np.array([0,0,np.median(z[m])])
            if np.hypot(a[0],a[1])>4:tried|=m;continue
            m=N.binary_closing(m)&un|m;n+=1;lab[m]=n;planes.append(a);un&=~m
        else:tried[max(0,sj-1):sj+2,max(0,si-1):si+2]=1
    if n==0:
        m=ins if ins.any() else np.ones_like(ins);n=1;lab[m]=1;planes.append(np.array([0,0,float(np.median(z[m]))]))
    PL=np.array([[0,0,1e6]]+[list(a) for a in planes[1:]])
    # grow into unassigned using best plane among neighbours
    for it in range(400):
        u=(lab==0)
        if not u.any():break
        bestd=np.full((h,w),1e9);bl=np.zeros_like(lab)
        for sh,ax in ((1,0),(-1,0),(1,1),(-1,1)):
            l=np.roll(lab,sh,ax);d=np.abs(z-(PL[l,0]*xx+PL[l,1]*yy+PL[l,2]))+(l==0)*1e6
            b=d<bestd;bestd[b]=d[b];bl[b]=l[b]
        t=u&(bl>0)
        if not t.any():break
        lab[t]=bl[t]
    # tidy: majority filter
    lab=np.where(N.generic_filter(lab,lambda v:0,1)==0,lab,lab) if 0 else lab
    # merge near-equal flat adjacent
    sh=[(shape(g),int(v)) for g,v in RF.shapes(lab.astype(np.int32),transform=rasterio_tr(x0,y0,S),connectivity=4)]
    P=np.array([g for g,_ in sh],dtype=object);V=[v for _,v in sh]
    if len(P)>1:P=shapely.coverage_simplify(P,.9 if camp else 1.6)
    regs=[]
    for g,v in zip(P,V):
        g=g.intersection(R) if g.is_valid else g.buffer(0).intersection(R)
        for a in getattr(g,'geoms',[g]):
            if a.geom_type=='Polygon' and a.area>.15:regs.append((a,v))
    if not regs:return None
    def pz(v,x,y):
        a=PL[v];return a[0]*(x-x0-S/2)+a[1]*(y-y0-S/2)+a[2]
    zlo,zhi=float(np.percentile(z[ins],0.5)) if ins.any() else 0,float(z[ins].max()) if ins.any() else 1e3
    cl=lambda q:float(min(max(q,zlo-.3),zhi+.3))
    lines=shapely.unary_union([a.boundary for a,_ in regs]);segs=[]
    for L in getattr(lines,'geoms',[lines]):
        c_=list(L.coords);segs+=list(zip(c_[:-1],c_[1:]))
    tree=shapely.STRtree([a for a,_ in regs]);co,si_=np.cos(np.radians(an)),np.sin(np.radians(an))
    wx=lambda x,y:(x*co-y*si_+cx,x*si_+y*co+cy)
    def at(x,y):
        for t in tree.query(Point(x,y)):
            if regs[t][0].contains(Point(x,y)):return regs[t][1]
        return 0
    edges=[]
    for r in [R.exterior]+list(R.interiors):
        c_=list(r.coords);edges+=[(a,b) for a,b in zip(c_[:-1],c_[1:])]
    walls=[]
    for (ax,ay),(bx,by) in segs:
        l=np.hypot(bx-ax,by-ay)
        if l<.02:continue
        nx,ny=-(by-ay)/l,(bx-ax)/l;mx,my=(ax+bx)/2,(ay+by)/2;e=min(.06,l/4)
        Lr,Rr=at(mx+nx*e,my+ny*e),at(mx-nx*e,my-ny*e)
        if Lr==Rr:continue
        # want solid on left, facing right
        ha=[cl(pz(Lr,ax,ay)),cl(pz(Lr,bx,by))] if Lr else [-1e3]*2;hb=[cl(pz(Rr,ax,ay)),cl(pz(Rr,bx,by))] if Rr else [-1e3]*2
        if sum(hb)>sum(ha):ax,ay,bx,by=bx,by,ax,ay;ha,hb=hb[::-1],ha[::-1];ext=Lr==0
        else:ext=Rr==0
        (px,py),(qx,qy)=wx(ax,ay),wx(bx,by);g=gz([px,qx],[py,qy])
        if ext:
            u,ln=0,l
            for (ex,ey),(fx,fy) in edges:
                L_=np.hypot(fx-ex,fy-ey)
                if L_<.05:continue
                tx,ty=(fx-ex)/L_,(fy-ey)/L_
                if abs((ax-ex)*ty-(ay-ey)*tx)<.05 and abs((bx-ex)*ty-(by-ey)*tx)<.05 and -.05<=(mx-ex)*tx+(my-ey)*ty<=L_+.05:
                    ta=(ax-ex)*tx+(ay-ey)*ty;tb=(bx-ex)*tx+(by-ey)*ty
                    u=ta if tb>ta else L_-ta;ln=L_;break
            lo=[g[0]-.8,g[1]-.8]
            if min(ha)-min(g)<.3:continue
            walls.append((px,py,qx,qy,lo[0],lo[1],ha[0],ha[1],u,ln,g[0],g[1],1))
        else:
            if max(ha[0]-hb[0],ha[1]-hb[1])<.06:continue
            walls.append((px,py,qx,qy,min(hb[0],ha[0])-.05,min(hb[1],ha[1])-.05,ha[0],ha[1],0,l,hb[0],hb[1],0))
    roofs=[]
    for a,v in regs:
        rings=[np.asarray(r.coords)[:-1] for r in [a.exterior]+list(a.interiors)];vv=np.concatenate(rings);tri=E.triangulate_float64(vv,np.cumsum([len(r) for r in rings]).astype(np.uint32)).tolist()
        sl=float(np.hypot(PL[v][0],PL[v][1]));out=[]
        for x,y in vv:
            X_,Y_=wx(x,y);out+=[X_,Y_,cl(pz(v,x,y))]
        # upward winding
        t2=[]
        for t in range(0,len(tri),3):
            i0,i1,i2=tri[t:t+3];d=(vv[i1][0]-vv[i0][0])*(vv[i2][1]-vv[i0][1])-(vv[i2][0]-vv[i0][0])*(vv[i1][1]-vv[i0][1])
            t2+=[i0,i1,i2] if d>0 else [i0,i2,i1]
        roofs.append((out,t2,sl))
    fp=[[wx(x,y) for x,y in r.coords] for r in [R.exterior]+list(R.interiors)]
    info=dict(info);info.update(i=idx,g=g0,gm=gmin,t=zhi,a=p.area);return (info,walls,roofs,fp)
from rasterio.transform import Affine
def rasterio_tr(x,y,s):return Affine(s,0,x,0,s,y)
if __name__=='__main__':
    D=shapely.box(X0+5,Y0+5,X0+W-5,Y0+H-5);jobs=[];polys=[]
    for r in pq.read_table('data/building.parquet').to_pylist():
        p=loc(r['geometry'])
        if not D.contains(p) or p.area<8:continue
        polys.append(p);nm=r['names'] and r['names']['primary']
        jobs.append((r['id'],p,dict(n=nm,s=r['subtype'],c=r['class'],f=r['num_floors'],rs=r['roof_shape'],m=r['facade_material'],osm=1,camp=bool(CAMP.contains(p.centroid)) and p.area>45 and (p.area>350 or bool(nm)) or bool(nm))))
    # LiDAR buildings missing from OSM
    m=np.zeros((H*2,W*2),bool);m[((B[:,1]-Y0)*2).astype(int),((B[:,0]-X0)*2).astype(int)]=1;m=N.binary_opening(N.binary_closing(m,iterations=2),iterations=2)
    ex=RF.rasterize([p.buffer(2) for p in polys],m.shape,transform=Affine(.5,0,X0,0,.5,Y0))>0
    k=0
    for g,v in RF.shapes(N.binary_opening(m&~ex,iterations=3).astype(np.uint8),transform=Affine(.5,0,X0,0,.5,Y0)):
        g=shape(g)
        if v and g.area>40:
            g=g.simplify(.9);mr=g.minimum_rotated_rectangle
            if g.area/mr.area>.8:g=mr
            if D.contains(g):jobs.append((f'L{k}',g,dict(n=None,s=None,c=None,f=None,rs=None,m=None,camp=g.area>250)));k+=1
    print(len(jobs),'buildings, lidar-only',k,flush=True)
    if len(sys.argv)>1:jobs=[j for j in jobs if j[2]['n'] and sys.argv[1] in j[2]['n']]
    jobs.sort(key=lambda j:-j[1].area)
    with mp.Pool(4) as P:R=P.map(proc,jobs,chunksize=4)
    err=[r for r in R if r and r[0]=='err'];print('err',len(err),err[:5],'none',sum(r is None for r in R))
    R=[r for r in R if r and r[0]!='err']
    import pickle;pickle.dump(R,open('data/bld.pkl' if len(sys.argv)<2 else 'data/bt.pkl','wb'))
    print(len(R),'walls',sum(len(r[1]) for r in R),'rooftris',sum(len(q[1])//3 for r in R for q in r[2]))
    for r in sorted(R,key=lambda r:-len(r[1]))[:12]:print(r[0]['n'],len(r[1]),len(r[2]),round(r[0]['t']-r[0]['g'],1))
