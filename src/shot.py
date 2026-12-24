import asyncio,sys,json,os
from playwright.async_api import async_playwright
# usage: shot.py name js ... ; js run before each frame
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import http.server,threading,functools
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='site');H.log_message=lambda *a:None
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory=os.path.abspath('site'),**k)
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        w,h=map(int,os.environ.get('SZ','1100x620').split('x'))
        pg=await b.new_page(viewport=dict(width=w,height=h))
        pg.on('console',lambda m:print('[c]',m.text[:600]) if m.type in('error','warning') and 'GPU stall' not in m.text else None);pg.on('pageerror',lambda e:print('[e]',str(e)[:800]))
        await pg.add_init_script('self.HOLD=1')
        # the site must run offline: anything that is not served locally is refused and reported
        async def r(route):
            print('[external]',route.request.url[:200]);await route.abort()
        await pg.route(lambda u:not u.startswith(('http://127','blob:','data:')),r)
        await pg.goto(f'http://127.0.0.1:{srv.server_port}/')
        await pg.wait_for_function("!document.getElementById('go').disabled||/Could/.test(document.getElementById('go').textContent)",timeout=180000)
        a=sys.argv[1:]
        for n,js in zip(a[::2],a[1::2]):
            v=await pg.evaluate("(async()=>{const {P,goto,frame,key,step,setSeason,jump,begin,hud,labels,D,T,fly}=DBG;"+js+";if(!window.NOF)frame(true)})().then(()=>JSON.stringify({x:+DBG.P.x.toFixed(1),n:+DBG.P.n.toFixed(1),c:DBG.ren.info.render.calls,t:DBG.ren.info.render.triangles,o:window.OUT}))");print(n,v)
            if n!='-':await pg.screenshot(path=f'out/{n}.jpg',quality=85,type='jpeg')
        await b.close()
asyncio.run(main())
