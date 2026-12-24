# python3 src/see.py <slug> [view ...]     views: n ne e se s sw w nw (from the air), f<face>[,distance[,u[,height]]] (street view of footprint face), x,y,z>x,y,z (local eye>target)
# Writes out/see/<slug>.jpg (views plus height difference map) and prints fit numbers and kit warnings. env SZ=900x600, NAME=other output name
import asyncio,sys,json,os,glob,base64,io,threading,http.server
import numpy as np
from PIL import Image,ImageDraw
from playwright.async_api import async_playwright
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory=os.path.abspath('site'),**k)
    def translate_path(s,p):
        q=p.split('?')[0]
        if q=='/studio.html':return os.path.abspath('studio.html')
        if q.startswith('/three.'):return os.path.abspath('three/package/build')+q
        return super().translate_path(p)
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
slug=sys.argv[1];views=sys.argv[2:] or ['ne','sw'];w,h=map(int,os.environ.get('SZ','900x600').split('x'))
R=glob.glob(f'ref/*/{slug}/')[0];d=json.load(open(R+'data.json'));place=[d['idx'],*d['centroid'],d['angle_deg'],d['base_elev'],*[v for p in d['poly'] for v in p]]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport=dict(width=w,height=h));pg.on('console',lambda m:print('[c]',m.text[:500]) if m.type in('error','warning') and 'favicon' not in m.text and 'GPU stall' not in m.text else None);pg.on('pageerror',lambda e:print('[e]',str(e)[:900]))
        await pg.goto(f'http://127.0.0.1:{srv.server_port}/studio.html');await pg.wait_for_function('self.READY',timeout=60000)
        r=await pg.evaluate('([s,p])=>ST.load(s,p)',[slug,place])
        for x in dict.fromkeys(r['warn']):print('WARN',x)
        print('triangles',r['tris'])
        im=[Image.open(io.BytesIO(base64.b64decode((await pg.evaluate('([v,w,h])=>ST.view(v,w,h)',[v,w,h])).split(',')[1]))) for v in views]
        z=np.load(R+'scan.npz');H,W=z['z'].shape;m=np.array(await pg.evaluate('a=>ST.height(...a)',[float(z['x0']),float(z['y0']),float(z['S']),W,H]),np.float32).reshape(H,W)
        s=z['z'];g=z['ground'];A=np.isfinite(s)&(s>g+1.8);B=(m>-900)&(m>g+1.8);I=A&B;df=(m-s)[I]
        if I.any():print(f'fit: overlap (IoU) {I.sum()/(A|B).sum():.2f}; height error median {np.median(df):+.2f} m, mean abs {np.abs(df).mean():.2f} m, within 0.7 m {np.mean(np.abs(df)<.7)*100:.0f}%; missing {(A&~B).sum()*.25:.0f} m2, extra {(B&~A).sum()*.25:.0f} m2')
        c=np.full((H,W,3),30,np.uint8);e=np.clip(np.nan_to_num(m-s)/3,-1,1);c[I]=np.stack([255*(1-np.clip(-e,0,1)),255*(1-np.abs(e)),255*(1-np.clip(e,0,1))],-1)[I].astype('uint8');c[A&~B]=(255,0,255);c[B&~A]=(0,200,0)
        k=min(w/W,h/H);D=Image.new('RGB',(w,h));D.paste(Image.fromarray(c[::-1]).resize((int(W*k),int(H*k)),0));q=ImageDraw.Draw(D);px=lambda x,y:((x-float(z['x0']))/.5*k,(H-(y-float(z['y0']))/.5)*k)
        for f in d['faces']:q.line([px(*f['a']),px(*f['b'])],fill=(90,90,90));q.text(px((f['a'][0]+f['b'][0])/2,(f['a'][1]+f['b'][1])/2),str(f['i']),fill='black' if f['len']>3 else 'gray')
        q.text((4,h-14),'model minus scan: red too high, blue too low (full at 3 m), magenta missing, green extra',fill='white');im.append(D)
        n=len(im);cols=1 if n==1 else 2;S=Image.new('RGB',(w*cols,h*((n+cols-1)//cols)))
        for i,(a,v) in enumerate(zip(im,views+['fit'])):ImageDraw.Draw(a).text((4,4),v,fill='red');S.paste(a,(i%cols*w,i//cols*h))
        os.makedirs('out/see',exist_ok=True);o=f"out/see/{os.environ.get('NAME',slug)}.jpg";S.save(o,quality=88);print('saved',o);await b.close()
asyncio.run(main())
