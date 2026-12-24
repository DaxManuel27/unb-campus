python3 src/${RUN:-shot.py} - "window.NOF=1;begin();
const inB=()=>D.b.findIndex(b=>Math.abs(b.x-P.x)<150&&DBG.inside(b,P.x,P.n));let bad=0,badl=[],nan=0,dist=0,stuck=0;let seed=5;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const ids=D.b.map((b,i)=>i).filter(i=>D.b[i].k&&D.b[i].n&&D.b[i].door);let spawnBad=[];
for(const i of ids){goto(i);let q=inB();if(q>=0)spawnBad.push(D.b[i].n+'>'+(D.b[q].n||q));
 key.ShiftLeft=true;key.KeyW=true;for(let s=0;s<4;s++){P.yaw=R()*6.28;const x=P.x,n=P.n;for(let k=0;k<120;k++){step(1/30)}const d=Math.hypot(P.x-x,P.n-n);dist+=d;if(d<.5)stuck++;if(!isFinite(P.y+P.x))nan++;q=inB();if(q>=0&&badl.length<15){bad++;badl.push([D.b[q].n||q,P.x|0,P.n|0])}}}
key.KeyW=false;window.OUT={n:ids.length,bad,badl,nan,dist:dist|0,stuck,spawnBad}" 2>&1 | grep -vE 'Driver|FAILED'
