import numpy as np,glob,sys
sys.path.insert(0,'src');from cfg import *
from scipy import ndimage as N
from PIL import Image
fs=sorted(glob.glob('data/c_*.npz'));w,h=W*2,H*2
gs=0;gn=0;gi=0;vm=np.full(w*h,-99,np.float32);B=[];V=[];O=[]
for f in fs:
    d=np.load(f);gs=gs+d['gs'];gn=gn+d['gn'];gi=gi+d['gi'];vm=np.maximum(vm,d['vm']);B.append(d['b']);V.append(d['v']);O.append(d['o'])
np.save('data/B.npy',np.concatenate(B));np.save('data/V.npy',np.concatenate(V));np.save('data/O.npy',np.concatenate(O))
sh=(h,w);gs=gs.reshape(sh);gn=gn.reshape(sh);gi=gi.reshape(sh);vm=vm.reshape(sh)
ok=gn>0;z=np.where(ok,gs/np.maximum(gn,1),0);I=np.where(ok,gi/np.maximum(gn,1),0)
# hole fill: nearest then smooth inside holes
def fill(a,ok,it=60):
    i=N.distance_transform_edt(~ok,return_distances=False,return_indices=True);f=a[tuple(i)].astype(np.float32)
    for s in (12,5,2):
        g=N.gaussian_filter(f,s);f=np.where(ok,a,g).astype(np.float32)
    return f
z=fill(z,ok);I=fill(I,ok)
np.savez('data/g.npz',z=z,I=I,ok=ok,vm=vm)
print(ok.mean(),z.min(),z.max(),np.percentile(I,[1,50,99]))
gy,gx=np.gradient(z,.5);s=np.clip(.6+(-gx*.6+gy*-.6)*.8,0,1.3)/1.3
i=np.clip((I-np.percentile(I,1))/(np.percentile(I,99)-np.percentile(I,1)),0,1)
b=np.concatenate(B);m=np.zeros(sh,bool);m[(b[:,1]*2).astype(int),(b[:,0]*2).astype(int)]=1
rgb=np.stack([np.where(m,.8,i*s*1.2),np.where(m,.3,i*s*1.2+(vm>-90)*.15),i*s*1.2],-1)
Image.fromarray((np.clip(rgb,0,1)[::-1]*255).astype(np.uint8)).resize((1900,1900),1).save('out/map.jpg')
