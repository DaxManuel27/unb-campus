# Writes ref/<idx>-<slug>/plan.png, data.json, scan.npz for every building we will hand-model.
import json,re,numpy as np,math,sys,os,shapely
sys.path.insert(0,'src')
import bld
from PIL import Image,ImageDraw
from scipy import ndimage as N
from pyproj import Transformer
from cfg import *
TI=Transformer.from_crs(2960,4326,always_xy=True).transform
G=dict(A=[64,1276,1337,68,13,22,66],B=[1,42,75,112,73,1345,158,825],C=[11,496,43,16,76,21,18],D=[14,25,44,82,72,23,27,370],E=[17,127,71,97,77,109,107,84,87,58,411,859],F=[5,12,6,78,41,119,167,8],G=[0,2,15,26,103,28,31,70,95,51],H=[34,35,46,50,52,56,61,65,62,134])
J=json.load(open('site/campus.json'));U=.05;B=J['b'];named={i for v in G.values() for i in v}
def poly(i):p=B[i]['p'];return shapely.Polygon([(p[k]*U,p[k+1]*U) for k in range(0,len(p),2)]).buffer(0)
P={i:poly(i) for i in range(len(B)) if B[i].get('k') or B[i].get('h')}
CAMP=shapely.Polygon([(-420,-120),(-360,330),(-200,560),(-100,860),(200,860),(420,560),(520,150),(380,20),(200,-160),(-250,-160)])
for i,q in P.items():
    if i in named or B[i].get('n') or not CAMP.contains(q.centroid):continue
    g=min(G,key=lambda g:min(q.distance(P[j]) for j in G[g]));d=min(q.distance(P[j]) for j in G[g]);G[g].append(i)
out={}
for g,L in G.items():
    for i in L:
        b=B[i];pl=P[i];n=b.get('n') or f'unnamed {i}';slug=re.sub(r'[^a-z0-9]+','-',n.lower()).strip('-')
        c=np.array(pl.exterior.coords)[:-1]
        if not pl.exterior.is_ccw:c=c[::-1]
        cx,cy=pl.centroid.coords[0];a=bld.angle(pl);r=math.radians(a);co,si=math.cos(r),math.sin(r)
        lx=(c[:,0]-cx)*co+(c[:,1]-cy)*si;ly=-(c[:,0]-cx)*si+(c[:,1]-cy)*co
        x0,x1,y0,y1=lx.min()-2,lx.max()+2,ly.min()-2,ly.max()+2;S=.5;w,h=int((x1-x0)/S)+1,int((y1-y0)/S)+1
        q=bld.pts(*(v+d for v,d in zip(pl.bounds,(-3,-3,3,3))));X=(q[:,0]-cx)*co+(q[:,1]-cy)*si;Y=-(q[:,0]-cx)*si+(q[:,1]-cy)*co
        ii=((X-x0)/S).astype(int);jj=((Y-y0)/S).astype(int);k=(ii>=0)&(jj>=0)&(ii<w)&(jj<h);z=np.full((h,w),np.nan,np.float32);zz=np.full((h,w),-1e3,np.float32);np.maximum.at(zz,(jj[k],ii[k]),q[k,2]);base=b['g']*U;z=np.where(zz>-900,zz-base,np.nan)
        d=f'ref/{g}/{slug}';os.makedirs(d,exist_ok=True)
        gx,gy=np.meshgrid(x0+(np.arange(w)+.5)*S,y0+(np.arange(h)+.5)*S);gr=(bld.gz((gx*co-gy*si+cx).ravel(),(gx*si+gy*co+cy).ravel())).reshape(h,w)-base
        np.savez_compressed(d+'/scan.npz',z=z,ground=gr,x0=x0,y0=y0,S=S)
        F=[]
        for e in range(len(c)):
            f=(e+1)%len(c);L_=math.hypot(*(c[f]-c[e]));t=(c[f]-c[e])/L_;br=math.degrees(math.atan2(t[1],-t[0]))%360 # compass of outward normal (dy,-dx)
            br=math.degrees(math.atan2(t[1],-t[0]));br=(math.degrees(math.atan2(t[1],-t[0])))%360
            mid=(c[e]+c[f])/2;no=np.array([t[1],-t[0]]);gd=bld.gz([c[e][0]+no[0]*.7,c[f][0]+no[0]*.7],[c[e][1]+no[1]*.7,c[f][1]+no[1]*.7])-base
            ds=np.linspace(.1,.9,7);tops=[]
            for s in ds:
                pt=c[e]+(c[f]-c[e])*s-no*1.0;ax=(pt[0]-cx)*co+(pt[1]-cy)*si;ay=-(pt[0]-cx)*si+(pt[1]-cy)*co;v=z[max(0,int((ay-y0)/S)-1):int((ay-y0)/S)+2,max(0,int((ax-x0)/S)-1):int((ax-x0)/S)+2]
                tops.append(float(np.nanmedian(v)) if np.isfinite(v).any() else None)
            view=mid+no*max(18,min(L_*.7,45));lo,la=TI(view[0]+OX,view[1]+OY);bear=math.degrees(math.atan2(no[0],no[1]))%360
            F.append(dict(i=e,a=[round(float(lx[e]),2),round(float(ly[e]),2)],b=[round(float(lx[f]),2),round(float(ly[f]),2)],len=round(L_,2),faces=round(bear),ground=[round(float(v),2) for v in gd],top=[None if v is None else round(v,1) for v in tops],streetview=f'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint={la:.6f},{lo:.6f}&heading={(bear+180)%360:.0f}&pitch=8'))
        lo,la=TI(cx+OX,cy+OY)
        json.dump(dict(idx=i,name=n,slug=slug,group=g,centroid=[round(cx,2),round(cy,2)],angle_deg=round(a,3),base_elev=round(base,2),lat=round(la,6),lon=round(lo,6),osm_floors=b.get('f'),max_height=round(float(np.nanmax(z)),1),poly=[[round(float(u),2),round(float(v),2)] for u,v in zip(lx,ly)],faces=F),open(d+'/data.json','w'),indent=0)
        # plan picture: heights coloured, faces numbered
        s=max(6,min(24,int(900/max(w,h))));v=np.nan_to_num(z,nan=-1);mx=max(np.nanpercentile(z,99),3);import colorsys
        im=np.zeros((h,w,3),np.uint8)
        t=np.clip(v/mx,0,1);im[...,0]=40+200*t;im[...,1]=60+120*np.sin(t*3.1);im[...,2]=200-190*t;im[v<0]=(20,20,20)
        I=Image.fromarray(im[::-1]).resize((w*s,h*s),0);D=ImageDraw.Draw(I);px=lambda x,y:((x-x0)/S*s,(h-(y-y0)/S)*s)
        for f in F:
            D.line([px(*f['a']),px(*f['b'])],fill='white',width=2)
            if f['len']>1.5:m=((f['a'][0]+f['b'][0])/2,(f['a'][1]+f['b'][1])/2);D.text(px(*m),str(f['i']),fill='yellow',font_size=16)
        for yy in np.arange(math.ceil(y0/6)*6,y1,6):
            for xx in np.arange(math.ceil(x0/6)*6,x1,6):
                jy,ix=int((yy-y0)/S),int((xx-x0)/S)
                if v[jy,ix]>0:D.text(px(xx,yy),f'{v[jy,ix]:.1f}',fill='white',font_size=12)
        no=math.radians(90-a);ox,oy=50,50;D.line([(ox,oy),(ox+35*math.cos(no),oy-35*math.sin(no))],fill='red',width=4);D.text((ox+40*math.cos(no),oy-40*math.sin(no)),'N',fill='red',font_size=18)
        I.save(d+'/plan.png');out.setdefault(g,[]).append(f'{slug}({i})')
for g,l in out.items():print(g,len(l),' '.join(l))
