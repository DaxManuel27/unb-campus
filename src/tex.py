import json,urllib.request,os,io
from concurrent.futures import ThreadPoolExecutor
def get(u):return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'campus-model/1.0'}),timeout=60).read()
N='red_brick_03 brick_wall_001 brick_wall_003 brick_wall_10 brick_wall_13 large_red_bricks factory_brick large_sandstone_blocks_01 stone_wall_04 castle_wall_slates concrete_wall_008 concrete_wall_004 roof_slates_02 roof_slates_03 grey_roof_01 roof_07 roof_09 leafy_grass sparse_grass grass_path_2 withered_grass aerial_grass_rock forest_leaves_02 forest_ground_04 asphalt_02 asphalt_04 clean_asphalt aerial_asphalt_01 concrete_pavement concrete_floor_worn_001 gravel_floor_02 white_planks_clean pine_bark bark_brown_02 snow_02 brushed_concrete'.split()
def f(n):
    try:
        t=json.loads(get('https://api.polyhaven.com/info/'+n));os.makedirs('tex',exist_ok=True);b=get(f'https://cdn.polyhaven.com/asset_img/thumbs/{n}.png?width=300') if 0 else None
        F=json.loads(get('https://api.polyhaven.com/files/'+n));r=[]
        for k in('Diffuse','nor_gl','Rough'):
            if k in F:
                u=F[k]['1k']['jpg']['url'];open(f'tex/{n}_{k}.jpg','wb').write(get(u));r.append(k)
        return n,t.get('dimensions'),r
    except Exception as e:return n,str(e)[:80],[]
with ThreadPoolExecutor(8) as P:R=list(P.map(f,N))
json.dump({n:d for n,d,r in R if r},open('tex/dims.json','w'))
for r in R:print(*r)
from PIL import Image,ImageDraw
K=[n for n,d,r in R if r];W=Image.new('RGB',(8*200,((len(K)+7)//8)*220));D=ImageDraw.Draw(W)
for i,n in enumerate(K):W.paste(Image.open(f'tex/{n}_Diffuse.jpg').convert('RGB').resize((198,198)),(i%8*200,i//8*220));D.text((i%8*200,i//8*220+200),n,fill='white')
W.save('out/tex.jpg')
