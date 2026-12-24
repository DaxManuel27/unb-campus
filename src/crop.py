import laspy,numpy as np,sys,time
sys.path.insert(0,'src');from cfg import *
t=sys.argv[1];f=laspy.open(f'data/las/nb_2024_{t}.copc.laz',laz_backend=laspy.LazBackend.Lazrs)
S=2;w,h=W*S,H*S
gs=np.zeros(w*h);gn=np.zeros(w*h,np.int32);gi=np.zeros(w*h)
vm=np.full(w*h,-99,np.float32);b=[];v=[];o=[];ug=[];wr=[]
for c in f.chunk_iterator(6000000):
    x=np.asarray(c.x)-OX-X0;y=np.asarray(c.y)-OY-Y0
    m=(x>=0)&(y>=0)&(x<W)&(y<H)
    if not m.any():continue
    x=x[m];y=y[m];z=np.asarray(c.z)[m];k=np.asarray(c.classification)[m];I=np.asarray(c.intensity)[m]
    ij=(y*S).astype(np.int64)*w+(x*S).astype(np.int64)
    g=k==2;gs+=np.bincount(ij[g],z[g],w*h);gn+=np.bincount(ij[g],minlength=w*h).astype(np.int32);gi+=np.bincount(ij[g],I[g].astype(float),w*h)
    q=(k==5)|(k==4);np.maximum.at(vm,ij[q],z[q].astype(np.float32))
    P=np.c_[x,y,z].astype(np.float32)
    b.append(P[k==6]);q5=np.flatnonzero(k==5);v.append(P[q5[::4]]);o.append(np.c_[P,k][(k==1)|(k==17)|(k==3)&(np.random.rand(len(k))<.2)])
np.savez(f'data/c_{t}.npz',gs=gs,gn=gn,gi=gi,vm=vm,b=np.concatenate(b),v=np.concatenate(v),o=np.concatenate(o))
print(t,sum(map(len,b)),sum(map(len,v)),gn.sum(),flush=True)
