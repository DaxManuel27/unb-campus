# ground texture stacks: site/tex/ground.webp (albedo relative to its mean) and groundnor.webp (normal xy, height)
import numpy as np,glob,os
from PIL import Image
from scipy import ndimage as N
S=1024
A=lambda n,k:glob.glob(f'tex/acg/{n}/*_{k}.jpg')[0]
P=lambda n:(f'tex/{n}_Diffuse.jpg',f'tex/{n}_nor_gl.jpg',None)
G=lambda n:(A(n,'Color'),A(n,'NormalGL'),A(n,'Displacement'))
L=[('grass',G('Grass004'),1.),('asphalt',P('asphalt_04'),.9),('cracked',P('asphalt_02'),1.),('concrete',P('brushed_concrete'),.9),('gravel',P('gravel_floor_02'),1.),('forest',P('forest_leaves_02'),1.),('soil',P('forest_ground_04'),1.),('snow',G('Snow006'),1.)]
lin=lambda a:np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4)
srgb=lambda a:np.where(a<=.0031308,a*12.92,1.055*np.clip(a,1e-6,None)**(1/2.4)-.055)
ims=[];nms=[]
op=lambda f:np.asarray(Image.open(f).convert('RGB').resize((S,S),Image.LANCZOS)).astype(np.float32)/255
for n,(c,b,h),k in L:
    a=lin(op(c));bl=N.gaussian_filter(a,(S/7,S/7,0),mode='wrap');a=a/np.maximum(bl,.004)*(.35*bl/bl.mean((0,1))+.65);a/=a.mean((0,1))
    if n=='cracked':a=a.mean(-1,keepdims=True).repeat(3,-1)
    ims.append((srgb(np.clip(a*.3,0,1))*255).round().astype(np.uint8))
    q=op(b);H=np.asarray(Image.open(h).convert('F').resize((S,S))) if h else a.mean(-1);H=np.asarray(H,np.float32);H=N.gaussian_filter(H,1,mode='wrap');lo,hi=np.percentile(H,[2,98]);H=np.clip((H-lo)/(hi-lo),0,1)
    nms.append((np.stack([q[...,0],q[...,1],H],-1)*255).round().astype(np.uint8));print(n,a.std())
w=Image.open('site/tex/wall.webp').convert('RGB');wn=Image.open('site/tex/wallnor.webp').convert('RGB');s=w.width;print('wall',w.size)
ims.append(np.asarray(w.crop((0,5*s,s,6*s)).resize((S,S))));nms.append(np.asarray(wn.crop((0,5*s,s,6*s)).resize((S,S))))
Image.fromarray(np.concatenate(ims)).save('site/tex/ground.webp',quality=76,method=6);Image.fromarray(np.concatenate(nms)).resize((512,512*len(nms)),Image.LANCZOS).save('site/tex/groundnor.webp',quality=84,method=6)
print([os.path.getsize('site/tex/'+f)//1000 for f in('ground.webp','groundnor.webp')])
