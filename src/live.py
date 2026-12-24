# Real-loop test as a first-time visitor, served by a plain "python3 -m http.server" with everything else blocked. Laptop pass, then a phone pass.
import asyncio,subprocess,time,json,socket,os
from playwright.async_api import async_playwright
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));s=socket.socket();s.bind(('127.0.0.1',0));PORT=s.getsockname()[1];s.close()
srv=subprocess.Popen(['python3','-m','http.server',str(PORT),'--bind','127.0.0.1','-d','site'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
q="JSON.stringify([DBG.P.x,DBG.P.n,DBG.P.y,DBG.P.yaw,+DBG.P.fly].map(v=>+(+v).toFixed(2)))"
async def page(b,**k):
    c=await b.new_context(**k);pg=await c.new_page();pg.n=[];pg.err=[];pg.set_default_timeout(120000)
    pg.on('console',lambda m:pg.err.append(m.text[:300]) if m.type in('error','warning') and 'GPU stall' not in m.text else None);pg.on('pageerror',lambda e:pg.err.append('PAGE '+str(e)[:500]));pg.on('requestfinished',lambda r:pg.n.append(r.url))
    async def no(r):pg.err.append('EXTERNAL '+r.request.url[:200]);await r.abort()
    await pg.route(lambda u:not u.startswith((f'http://127.0.0.1:{PORT}','blob:','data:')),no)
    t=time.time();await pg.goto(f'http://127.0.0.1:{PORT}/',wait_until='commit');await pg.wait_for_timeout(300)
    await pg.wait_for_function("!document.getElementById('go').disabled",timeout=300000);print(f'ready after {time.time()-t:.1f} s, {len(pg.n)} requests');return c,pg
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-precise-memory-info','--js-flags=--expose-gc'])
        c,pg=await page(b,viewport=dict(width=700,height=420));E=pg.evaluate;W=pg.wait_for_timeout;K=pg.keyboard
        await W(1500);await pg.screenshot(path='out/l1.jpg',type='jpeg');print('start',await E(q));await pg.click('#go');await E('for(let i=0;i<3;i++)DBG.lower()');await W(500)   # software rendering: use the lowest quality step
       
        await K.down('w');await W(6000);await K.up('w');print('walk',await E(q));await K.down('Shift');await K.down('w');await W(6000);await K.up('w');await K.up('Shift');print('run',await E(q))
        a=await E('DBG.P.yaw');await pg.mouse.move(250,250);await pg.mouse.down();await pg.mouse.move(400,270,steps=4);await pg.mouse.up();await W(300);print('mouse turned',round(await E('DBG.P.yaw')-a,2),'locked',await E('!!document.pointerLockElement'));await E('document.exitPointerLock()')
        y=await E('DBG.P.y');await K.down('Space');m=0
        for _ in range(8):await W(120);m=max(m,await E('DBG.P.y')-y)
        await K.up('Space');print('jump height',round(m,2));await W(1500)
        await K.press('f');await K.down('Space');await W(2500);await K.up('Space');print('fly',await E(q));await pg.screenshot(path='out/l2.jpg',type='jpeg');await K.press('f');await W(4000);print('landed',await E(q))
        await K.press('m');await W(500);await pg.screenshot(path='out/l3.jpg',type='jpeg');await pg.fill('#find','zzz');print('no match:',await pg.inner_text('#list'));await pg.fill('#find','library');print('list',(await pg.inner_text('#list')).replace('\n',' / '));await K.press('Enter');await W(2500)
        if await pg.is_visible('#map'):print('Enter does nothing');await pg.click('#list button');await W(2500)
        print('teleport',await E(q),await pg.inner_text('#where'));await pg.screenshot(path='out/l4.jpg',type='jpeg')
        await K.press('m');bx=await pg.locator('#big').bounding_box();await pg.mouse.click(bx['x']+bx['width']*.4,bx['y']+bx['height']*.3);await W(2500);print('map click',await E(q),(await pg.inner_text('#where')).replace('\n',' / '))
        await K.press('m');await K.press('Escape');await W(400);print('Escape closes map',not await pg.is_visible('#map'))
        await pg.click('#blab');print(await pg.inner_text('#blab'),await E("[...document.querySelectorAll('.lab')].filter(e=>!e.hidden).length"));await pg.click('#blab')
        for _ in range(3):await pg.click('#bseason');await W(1500);print(await pg.inner_text('#bseason'))
        await pg.click('#bfull');await W(800);print('full screen',await E('!!document.fullscreenElement'));await E('document.fullscreenElement&&document.exitFullscreen()');await W(500)
        # memory while running back and forth over the campus, after a first lap that builds everything
        mem="(async()=>{gc();await new Promise(r=>setTimeout(r,300));gc();const i=DBG.ren.info;return [+(performance.memory.usedJSHeapSize/1e6).toFixed(1),i.memory.geometries,i.memory.textures,i.programs.length]})()"
        lap="(async()=>{const ids=DBG.D.b.map((b,i)=>b.slug?i:-1).filter(i=>i>=0);for(let k=0;k<ids.length;k+=6){DBG.goto(ids[k]);for(let j=0;j<2;j++)await new Promise(r=>requestAnimationFrame(r))}})()"
        for i in range(3):await E(lap);print('lap',i,'heap MB, geometries, textures, programs',await E(mem))
        r=await E("(async()=>{gc();const a=performance.memory.usedJSHeapSize;DBG.key.KeyW=true;let n=0;const t=performance.now();while(performance.now()-t<8000){await new Promise(r=>requestAnimationFrame(r));n++}DBG.key.KeyW=false;return [n,(performance.memory.usedJSHeapSize-a)/n/1024]})()");print('frames',r[0],'garbage per frame KB',round(r[1],1))
        print('console:',pg.err or 'clean');await c.close()
        c,pg=await page(b,viewport=dict(width=390,height=844),device_scale_factor=1,is_mobile=True,has_touch=True);await pg.wait_for_timeout(1500);await pg.screenshot(path='out/l5.jpg',type='jpeg');await pg.tap('#go');await pg.evaluate('for(let i=0;i<3;i++)DBG.lower()');await pg.wait_for_timeout(2500);await pg.screenshot(path='out/l6.jpg',type='jpeg')
        await pg.evaluate("{const s=document.getElementById('stick'),r=s.getBoundingClientRect();s.setPointerCapture=()=>{};s.dispatchEvent(new PointerEvent('pointerdown',{pointerId:7,clientX:r.left+64,clientY:r.top+10}))}");a=await pg.evaluate(q);await pg.wait_for_timeout(3000);print('phone stick',a,await pg.evaluate(q));await pg.evaluate("document.getElementById('stick').dispatchEvent(new PointerEvent('pointerup',{pointerId:7}))")
        await pg.tap('#bmap');await pg.wait_for_timeout(500);await pg.screenshot(path='out/l7.jpg',type='jpeg');print('phone console:',pg.err or 'clean')
        await pg.set_viewport_size(dict(width=844,height=390));await pg.tap('#close');await pg.wait_for_timeout(1500);await pg.screenshot(path='out/l8.jpg',type='jpeg');await b.close()
try:asyncio.run(main())
finally:srv.terminate()
