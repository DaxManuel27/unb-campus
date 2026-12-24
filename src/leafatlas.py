# builds site/tex/leaf.webp (4x4 tiles of 512, colour normalised to mean .5, alpha = coverage)
import cv2,glob,numpy as np,math,sys
rng=np.random.default_rng(7);D='dl/'
def rd(p):return cv2.imread(glob.glob(p)[0]).astype(np.float32)/255
def lin(c):return c**2.2
def comps(col,op,minA,rot=0,box=None):
    m=(op>.4).astype('uint8')
    if box:
        z=np.zeros_like(m);x0,y0,x1,y1=[int(v*m.shape[0]) for v in box];z[y0:y1,x0:x1]=m[y0:y1,x0:x1];m=z
    n,l,s,_=cv2.connectedComponentsWithStats(m);o=[]
    for i in range(1,n):
        x,y,w,h,a=s[i]
        if a<minA:continue
        k=cv2.dilate((l==i).astype('uint8'),np.ones((3,3)))[y:y+h,x:x+w];c=col[y:y+h,x:x+w].copy();A=op[y:y+h,x:x+w]*k
        if rot:c=np.rot90(c,rot).copy();A=np.rot90(A,rot).copy()
        # premultiplied RGBA, base (stem) at the bottom
        ys=np.argwhere(A[int(A.shape[0]*.97):]>.4);bx=ys[:,1].mean() if len(ys) else A.shape[1]/2
        o.append((np.dstack([lin(c)*A[...,None],A]),bx))
    return o
def ls(n,**k):return comps(rd(f'{D}ls{n}/*_Color.jpg'),rd(f'{D}ls{n}/*_Opacity.jpg')[...,0],k.pop('minA',4000),**k)
S=1024
class Tile:
    def __init__(s):s.c=np.zeros((S,S,4),np.float32)
    def put(s,sp,x,y,h,ang,sq=1,shade=1,tint=(1,1,1),shadow=.5):
        im,bx=sp;H,W=im.shape[:2];k=h/H
        # mip down first so thin needles stay smooth
        while k<.5:im=cv2.pyrDown(im);H,W=im.shape[:2];bx/=2;k=h/H
        ca,sa=math.cos(ang),math.sin(ang)
        # local: u across (squeezed), v up from the base; screen angle measured from up, clockwise
        M=np.array([[k*sq*ca,-k*sa*1.0,0],[k*sq*sa,k*ca,0]],np.float32)
        M[0,2]=x-M[0,0]*bx-M[0,1]*H;M[1,2]=y-M[1,0]*bx-M[1,1]*H
        r=cv2.warpAffine(im,M,(S,S),flags=cv2.INTER_LINEAR)
        r[...,:3]*=shade*np.array(tint,np.float32)
        if shadow:
            sh=cv2.GaussianBlur(np.roll(r[...,3],(9,5),(0,1)),(0,0),9);s.c[...,:3]*=(1-shadow*sh)[...,None]
        s.c=r+s.c*(1-r[...,3:4])
    def stem(s,pts,w0,w1,col=None):
        col=STEM if col is None else col
        n=len(pts)-1;L=np.zeros((S,S),np.float32)
        for i in range(n):
            w=w0+(w1-w0)*i/n;cv2.line(L,tuple(int(v*16) for v in pts[i]),tuple(int(v*16) for v in pts[i+1]),1.,max(1,round(w)),cv2.LINE_AA,4)
        L=cv2.GaussianBlur(L,(0,0),.7);c=np.array(col,np.float32)*(1+.5*np.linspace(-1,1,S)[None,:,None]*0)
        s.c=np.dstack([L[...,None]*c,L])+s.c*(1-L[...,None])
def curve(x,y,a,L,bend,n=14):
    p=[(x,y)]
    for i in range(n):a+=bend/n+rng.normal(0,.03);x+=math.sin(a)*L/n;y-=math.cos(a)*L/n;p.append((x,y))
    return p,a
R=lambda a,b:rng.uniform(a,b)
STEM=(.1,.1,.1)
def mc(sp,k=.5):
    a=sum(x[0][...,3].sum() for x in sp);return tuple(sum(x[0][...,:3].sum((0,1)) for x in sp)/a*k)
def leafy(sp,lh,twigs,per,spread=1.0,opp=True,hang=0,seed=0):
    """a leafy twig: stem from the bottom centre, side twigs, leaves in three depth layers"""
    global STEM;STEM=mc(sp)
    t=Tile();main,a=curve(S/2,S-6,R(-.05,.05),S*.72,R(-.2,.2));tw=[(main,1.)]
    for i in range(twigs):
        f=.12+.8*i/twigs;j=int(f*14);sd=1 if i%2 else -1;q,_=curve(*main[j],sd*R(.6,1.15)*spread,S*(.44-.20*f)*R(.8,1.15),-sd*R(.1,.5)+sd*hang);tw.append((q,.6))
    slots=[]
    for q,_ in tw:
        n=len(q)-1
        for k in range(per):
            f=.22+.8*k/per;j=min(n-1,int(f*n));ax=math.atan2(q[j+1][0]-q[j][0],-(q[j+1][1]-q[j][1]))
            for sd in((-1,1) if opp else (1 if k%2 else -1,)):slots.append((*q[j],ax+sd*R(.5,1.35)))
        slots.append((*q[-1],math.atan2(q[-1][0]-q[-2][0],-(q[-1][1]-q[-2][1]))+R(-.3,.3)))
    rng.shuffle(slots);n=len(slots)
    lay=[slots[:n//3],slots[n//3:2*n//3],slots[2*n//3:]]
    for li,l in enumerate(lay):
        if li==1:
            for q,w in tw:t.stem(q,9*w+1,3)
        for x,y,a in l:
            h=lh*R(.72,1.15);ex,ey=x+math.sin(a)*h,y-math.cos(a)*h
            if not(18<ex<S-18 and 18<ey<S-10):
                a*=.35;ex,ey=x+math.sin(a)*h,y-math.cos(a)*h
                if not(18<ex<S-18 and 18<ey<S-10):continue
            g=R(.78,1.2)*(.62,.85,1.08)[li];t.put(sp[rng.integers(len(sp))],x,y,h,a,R(.5,1),g,(R(.7,1.1),1,R(.85,1.25)))
    return t.c
def needles(sp,main_h,rows,side_h,ang=(.7,1.0),col=None,top=None,layers=2):
    global STEM;STEM=mc(sp,.6)
    t=Tile();q,_=curve(S/2,S-4,0,S*.80,R(-.06,.06))
    for l in range(layers):
        for i in range(rows):
            f=(i+.5*l+.2)/rows;j=min(13,int(f*13.9));x,y=q[j]
            for sd in(-1,1):
                a=sd*R(*ang)*(1.08-.45*f);h=side_h*(1.12-.62*f)*R(.85,1.1)*(1 if l else .92)
                lim=(S/2-22)/max(.15,abs(math.sin(a)));t.put(sp[rng.integers(len(sp))],x,y,min(h,lim),a,R(.75,1),(.62 if l==0 and layers>1 else 1)*R(.85,1.15),(1,1,1),.35)
        t.stem(q,10,4,col)
    t.put((top or sp)[0],*q[10],main_h,R(-.08,.08),1,1.1)
    return t.c
def twigs(n,depth,w,seed,spread=.75,fill=1.):
    t=Tile()
    def br(x,y,a,L,w,d):
        q,b=curve(x,y,a,L,R(-.5,.5));t.stem(q,w,max(1.3,w*.55),tuple(np.array((.16,.18,.20))*R(.7,1.25)))
        if d:
            for i in range(n):
                f=.3+.7*(i+R(0,.6))/n;j=min(13,int(f*14));br(*q[j],a+(1 if i%2 else -1)*R(.4,1)*spread,L*R(.45,.68),w*.6,d-1)
    br(S/2,S-3,0,S*.52*fill,w,depth);return t.c
maple=ls('010');elm=ls('014');beech=ls('024');ced=ls('019',rot=3);laur=ls('022');box=ls('002')
f=rd(D+'tw/fir_tree_01_twig_diff.jpg');fa=rd(D+'tw/fir_tree_01_twig_alpha.jpg')[...,0]
fir=comps(f,fa,6000,box=(.17,.03,.99,.84));fir=[s for s in fir if s[0].shape!=(262,216,4)]
laur=[s for s in laur if s[0][...,1].sum()>s[0][...,2].sum()*1.12]
f=rd(D+'tw/pine_tree_01_twig_diff.jpg');fa=rd(D+'tw/pine_tree_01_twig_alpha.jpg')[...,0]
pine=comps(f,fa,20000,box=(.03,.03,.225,.45))
print([len(x) for x in(maple,elm,beech,ced,laur,box,fir,pine)],[s[0].shape for s in fir])
fir.sort(key=lambda s:-s[0].shape[0]);big=fir[:3];small=[s for s in fir if s[0].shape[0]<560] or fir
T=[leafy(maple,172,9,6,1.0),leafy(maple,158,10,6,1.1),leafy(elm,122,11,9,1.0,False),leafy(beech,96,11,11,1.0,False,.35),
   needles(big,300,8,430),needles(big,260,7,470,(.8,1.15)),needles(pine,420,5,470,(.5,1.0)),needles(pine,470,4,500,(.35,.85)),
   twigs(5,3,17,1),twigs(6,3,11,2,.6),needles(ced,420,6,470,(.45,.8)),leafy(box,170,10,6,.9),
   leafy(laur,235,8,5,1.1,False),leafy(beech,135,9,8,1.1,False),needles(fir[2:5] if len(fir)>4 else fir,250,10,300,(.6,1.0)),twigs(6,3,10,3,.95)]
O=np.zeros((2048,2048,4),np.uint8)
for i,c in enumerate(T):
    a=c[...,3];c=cv2.resize(c,(512,512),interpolation=cv2.INTER_AREA);a=np.clip(c[...,3],0,1);rgb=c[...,:3]
    m=rgb.sum((0,1))/a.sum();
    # keep part of the hue variation, remove the average colour
    d=c.copy();acc=c[...,:3].copy();A=a.copy();cur,ca=acc,A    # dilate by push-pull
    out=acc.copy();w=A.copy();s=1.5
    while w.min()<1e-3 and s<300:
        b=cv2.GaussianBlur(acc,(0,0),s);bw=cv2.GaussianBlur(A,(0,0),s);n=(1-np.clip(w,0,1));out+=b/np.maximum(bw,1e-6)[...,None]*n[...,None]*(bw>1e-5)[...,None];w=np.where(bw>1e-5,1,w);s*=2
    px=np.where(a[...,None]>.5,rgb/np.maximum(a,1e-3)[...,None],out/np.maximum(w,1e-3)[...,None])/m*.2
    px=np.where(w[...,None]>.5,px,.2);px=np.clip(px,0,1)**(1/2.2)
    y,x=divmod(i,4);O[y*512:y*512+512,x*512:x*512+512]=np.dstack([px,a])*255+.5
    print(i,'coverage %.2f'%(a>.4).mean())
from PIL import Image
im=Image.fromarray(O[...,[2,1,0,3]]);im.save('site/tex/leaf.webp',quality=88,exact=True,method=6)
bg=Image.new('RGB',(2048,2048),(120,160,220));bg.paste(im,(0,0),im);bg.resize((1400,1400)).save('out/n/atlas.jpg',quality=88)
