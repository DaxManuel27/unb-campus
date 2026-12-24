import cv2,numpy as np
from PIL import Image
r=np.random.default_rng(3)
def sv(a,n,s,q):Image.fromarray(np.clip(cv2.resize(a,(s,s),interpolation=cv2.INTER_AREA),0,255).astype('uint8')).save(f'site/tex/{n}.webp',quality=q,method=6)
for i,n in enumerate(('bark_brown_02','pine_bark')):
    c=np.array(Image.open(f'tex/{n}_Diffuse.jpg').convert('RGB')).astype(np.float32);m=np.array(Image.open(f'tex/{n}_nor_gl.jpg').convert('RGB')).astype(np.float32)
    print(n,c.mean((0,1)),c.shape);sv(c,f'bark{i}',1024,82);sv(m,f'bark{i}n',512,85)
S=1024
def noise(fx,fy,oct=4):
    o=np.zeros((S,S),np.float32);a=1
    for k in range(oct):
        X,Y=int(fx*2**k),int(fy*2**k);g=r.random((Y,X)).astype(np.float32);g=np.pad(g,2,mode='wrap');b=cv2.resize(g,((X+4)*S//X,(Y+4)*S//Y),interpolation=cv2.INTER_CUBIC);b=b[2*S//Y:2*S//Y+S,2*S//X:2*S//X+S];o+=a*b;a*=.5
    return (o-o.min())/(o.max()-o.min())
n=noise(4,6);f=noise(3,40,3);c=np.stack([226-34*n-26*f,219-38*n-30*f,206-46*n-34*f],2);h=.5+.2*f
def put(x,y,w,t,col,k,dep):
    global c,h
    yy,xx=np.mgrid[0:S,0:S].astype(np.float32);dx=(xx-x+S/2)%S-S/2;dy=(yy-y+S/2)%S-S/2;dy=dy+3*np.sin(dx*.05+x);m=np.clip(1.4-np.sqrt((dx/w)**2+(dy/t)**2),0,1)*k;c=c*(1-m[...,None])+np.array(col)*m[...,None];h=h-dep*m
for i in range(260):put(r.random()*S,r.random()*S,r.uniform(12,85),r.uniform(2,5),(84,72,62),r.uniform(.5,.95),.35)
for i in range(9):put(r.random()*S,r.random()*S,r.uniform(50,120),r.uniform(16,42),(44,38,34),.95,.4)
for i in range(16):put(r.random()*S,r.random()*S,r.uniform(80,200),r.uniform(6,14),(196,160,128),.5,-.12)
c*=(.93+.14*noise(60,120,2))[...,None];sv(c,'bark2',1024,82)
gx=(np.roll(h,-1,1)-np.roll(h,1,1))*3;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*3;q=1/np.sqrt(gx*gx+gy*gy+1);sv(np.stack([(-gx*q*.5+.5)*255,(gy*q*.5+.5)*255,(q*.5+.5)*255],2),'bark2n',512,85)
