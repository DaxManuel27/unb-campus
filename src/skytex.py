# upper half of two CC0 skies -> site/tex/sky.webp, rows: summer, fall+winter. sun column moved to u=.5
import cv2,numpy as np
O=[]
for h in('kloofendal_48d_partly_cloudy','kloofendal_38d_partly_cloudy'):
    a=cv2.imread(f'dl/hd4/{h}.hdr',-1).astype(np.float32);H,W=a.shape[:2];l=cv2.GaussianBlur(a.mean(2),(0,0),4);y,x=np.unravel_index(l.argmax(),l.shape)
    el=90-180*(y+.5)/H;u=np.roll(a,W//2-x,1)[:H//2]
    lum=u.mean(2);b=np.maximum(u[...,0],1e-4);q=np.clip(u[...,2]/b,0,1)
    # clear-sky red/blue ratio per elevation and direction = local low percentile
    sm=cv2.resize(q,(256,128),interpolation=cv2.INTER_AREA);t=np.pad(sm,((0,0),(48,48)),mode='wrap');lo=np.zeros_like(t);
    lo=cv2.erode(cv2.GaussianBlur(t,(0,0),1),np.ones((21,61)));lo=cv2.GaussianBlur(lo,(0,0),12)[:,48:-48]
    lo=cv2.resize(lo,(W,H//2),interpolation=cv2.INTER_CUBIC);A=np.clip((q-lo-.05)/np.maximum(.93-lo-.05,.05),0,1)
    Lk=np.percentile(lum[A>.8],70);L=np.clip(lum/Lk/2,0,1)**(1/2.2)     # bright cloud = .73
    print(h,'el %.1f'%el,'clear ratio',lo.min(),lo.max(),'cover',(A>.5).mean(),'Lk',Lk)
    for p in(L,A):O.append(cv2.resize(p,(4096,1024),interpolation=cv2.INTER_AREA))
o=np.vstack(O)
from PIL import Image
g=Image.fromarray((o*255+.5).astype('uint8')).convert('RGB');g.save('site/tex/sky.webp',quality=88,method=6);g.resize((1400,1400)).save('out/n/sky.jpg')
