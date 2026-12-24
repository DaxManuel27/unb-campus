# bakes the tiling photo textures into two stacks (albedo detail with mean 0.5, normal xy) for the building material
import numpy as np
from PIL import Image
L=['red_brick_03','castle_wall_slates','large_sandstone_blocks_01','concrete_wall_008','brushed_concrete','grey_roof_01','roof_slates_02','gravel_floor_02']
CH=[.75,.7,.5,.3,.3,.4,.35,.4];S=1024;A=[];N=[]
for n,c in zip(L,CH):
    a=np.asarray(Image.open(f'tex/{n}_Diffuse.jpg').convert('RGB').resize((S,S),3)).astype(np.float32)/255;a=a**2.2;g=a.mean(2,keepdims=True);a=g+(a/a.mean((0,1))*g.mean()-g)*c
    # flatten very large blotches so that tiling is not obvious
    lo=np.asarray(Image.fromarray((np.clip(g[...,0]/g.max(),0,1)*255).astype('uint8')).resize((4,4),4).resize((S,S),3)).astype(np.float32);lo/=lo.mean();a/=(.35+.65*lo)[...,None]
    a=a/a.mean();
    if n.startswith('castle'):l=a.mean(2,keepdims=True);a*=np.where(l>1.35,1.35+(l-1.35)*.3,l)/l
    a=np.clip(a*.32,0,1)**(1/2.2);A.append((a*255).astype('uint8'))
    N.append(np.asarray(Image.open(f'tex/{n}_nor_gl.jpg').convert('RGB').resize((S,S),3)))
Image.fromarray(np.concatenate(A)).save('site/tex/wall.webp',quality=82,method=4);Image.fromarray(np.concatenate(N)).save('site/tex/wallnor.webp',quality=82,method=4)
