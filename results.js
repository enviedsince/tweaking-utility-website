// results page
{all('[data-logo]').forEach(e=>e.src=LOGO);const pgEl=document.querySelector('[data-page=results]');
const FEET=[['mouse','Your hands','Every click has to reach the game first. A slow polling rate or a sleeping USB port gets in the way.','Mouse polling rate','Disable Mouse Acceleration, Keep USB Devices Awake, Reduce Keyboard Repeat Delay','Hardware','Peripherals'],
['gamepad-2','Your frames','A good average can hide bad stutter, so the test looks at the slowest frames of your real game too.','Frame-time test with average FPS, 1% lows and 0.1% lows','Game Mode, Disable Background Game Capture, Hardware-Accelerated GPU Scheduling','Toolkit','Benchmark'],
['layers','The background','Launchers, updaters and Windows services keep working while you play.','Live processor, graphics and memory use on Home','Turn Off Background Apps, Services, Autoruns','Debloating','Services'],
['timer','Windows itself','Drivers interrupt the processor and the system timer decides how often Windows reacts.','Latency check with interrupt load, DPC load and timer precision','Timer Resolution, MSI Mode, Disable Dynamic Tick','Advanced','Timer Resolution'],
['wifi','Your connection','Ping can look fine until somebody starts a download.','Bufferbloat grade, region ping and DNS benchmark','Bufferbloat Control, Adapter Tuner, Network Priority','Networking','Bufferbloat'],
['cpu','The hardware','Parts that run below what you paid for, like a 240 Hz monitor set to 144 Hz.','Benchmark and PC Checkup','BIOS guide, Disable CPU Core Parking, Disable CPU Power Throttling','Toolkit','Health']];
const feet=$('feet');feet.insertAdjacentHTML('beforeend',FEET.map((f,i)=>`<article class="foot"><div class="dp">${i+1}<small>ft</small></div><div class="tx"><h3>${f[1]}</h3><p>${f[2]}</p><dl><dt>Find it</dt><dd>${f[3]}</dd><dt>Bury it</dt><dd>${f[4]}</dd></dl><a href="#tour" data-sec="${f[5]}" data-st="${f[6]}">Try it in the demo</a></div><canvas aria-hidden="true"></canvas></article>`).join(''));
// the sword digs down as you scroll
const dig=()=>{if(pgEl.hidden)return;const r=feet.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.6-r.top)/r.height));feet.style.setProperty('--p',p);feet.querySelectorAll('.foot').forEach(e=>e.classList.toggle('lit',e.offsetTop+60<p*r.height))};addEventListener('scroll',dig,{passive:true});
// run fn every frame, only while el is on screen
const live=(el,fn)=>{let on=0,id;const f=n=>{fn(n);id=requestAnimationFrame(f)};new IntersectionObserver(e=>{const v=e.at(-1).isIntersecting;if(v==on)return;on=v;v?id=requestAnimationFrame(f):cancelAnimationFrame(id)}).observe(el)};
// icons drawn in binary, filling from the ground up
const binary=(c,src,N)=>{const im=new Image();im.onload=()=>{const o=document.createElement('canvas');o.width=o.height=N;const ox=o.getContext('2d');const h=N-8,w=h*im.width/im.height;ox.drawImage(im,(N-w)/2,4,w,h);const d=ox.getImageData(0,0,N,N).data,bit=Array.from({length:N*N},()=>Math.random()<.5?0:1);let x,t0,last=0;
live(c,n=>{if(!x){x=cv(c)[0];t0=n}if(n-last<70)return;last=n;const W=c.clientWidth,g=W/N,up=N-(n-t0)/45;x.clearRect(0,0,W,W);x.font=`700 ${g*1.05}px ui-monospace,Consolas,monospace`;x.textAlign='center';x.textBaseline='middle';for(let i=0;i<N*N;i++){const cx=i%N,cy=i/N|0,a=d[i*4+3]/255;if(Math.random()<.02)bit[i]^=1;const lit=a>.25&&cy>up;if(!lit&&(cx+cy)%2)continue;x.fillStyle=lit?(Math.random()<.02?'#fff':`rgba(140,220,255,${.45+a*.55})`):'#4fa8d026';x.fillText(bit[i],(cx+.5)*g,(cy+.5)*g)}})};
im.src=src};
feet.querySelectorAll('.foot canvas').forEach((c,k)=>binary(c,'data:image/svg+xml,'+encodeURIComponent(I[FEET[k][0]].replace(/currentColor/g,'#fff').replace(/stroke-width="2"/,'stroke-width="2.6"')),30));binary($('ebin'),LOGO,50);
// hero line: spikes run into the logo and come out flat
const SH=[[0,0],[.3,0],[.36,.1],[.42,0],[.46,-.18],[.5,1],[.55,-.4],[.6,0],[1,0]],rnd=k=>{const s=Math.sin(k*127.1)*43758.5;return s-Math.floor(s)};
// one heartbeat per unit of u
const beatAt=u=>{const k=Math.floor(u),f=u-k,j=SH.findIndex(s=>s[0]>=f),a=SH[Math.max(0,j-1)],b=SH[j];return(a==b?0:a[1]+(b[1]-a[1])*(f-a[0])/(b[0]-a[0]))*(.3+.7*rnd(k))};
{let X,W,H;const c=$('ecg');onResize(()=>{if(c.clientWidth)[X,W,H]=cv(c)}).observe(c);
live(c,n=>{if(!X)return;X.clearRect(0,0,W,H);const P=Math.max(90,W/13),t=n*.07,mid=W/2,y0=H/2,y=x=>y0-beatAt((x-t)/P)*Math.max(0,Math.min(1,(mid-H*.16-x)/(W*.09)))*H*.44;
const g=X.createLinearGradient(0,0,W,0);g.addColorStop(0,'#b9d6e600');g.addColorStop(.2,'#d6ebf7');g.addColorStop(.5,'#fff');g.addColorStop(.8,'#8fd8ff');g.addColorStop(1,'#8fd8ff00');X.strokeStyle=g;X.lineWidth=2.5;X.lineJoin='round';X.beginPath();for(let x=0;x<=W;x+=2)X.lineTo(x,y(x));gs(X,16,'#38b4ff')})}
// menu line: full bar = a line along the bottom that climbs over the links; small menu = the same line wrapped around the pill.
// both shapes are sampled at the same points and blended by the menu's spring value k, so it morphs both ways
{const c=$('nln'),pill=$('nv'),bar=nvb.querySelector('.in'),N=420;let X,W,H;
const outline=(x,y,w,h,r)=>{const p=[],a=(cx,cy,f,t)=>{for(let i=0;i<=14;i++){const q=f+(t-f)*i/14;p.push([cx+r*Math.cos(q),cy+r*Math.sin(q)])}};p.push([x,y+h/2]);a(x+r,y+r,Math.PI,1.5*Math.PI);a(x+w-r,y+r,1.5*Math.PI,2*Math.PI);a(x+w-r,y+h-r,0,.5*Math.PI);a(x+r,y+h-r,.5*Math.PI,Math.PI);p.push([x,y+h/2]);
const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const T=L.at(-1);
return d=>{d=((d%T)+T)%T;let i=1;while(L[i]<d)i++;const u=(d-L[i-1])/(L[i]-L[i-1]||1),A=p[i-1],B=p[i],tx=(B[0]-A[0])/(L[i]-L[i-1]||1),ty=(B[1]-A[1])/(L[i]-L[i-1]||1);return[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,ty,-tx,T]}};
live(c,n=>{if(c.clientWidth!=W)[X,W,H]=cv(c);X.clearRect(0,0,W,H);const cr=c.getBoundingClientRect(),pr=pill.getBoundingClientRect(),br=bar.getBoundingClientRect(),has=pr.width>0,L=pr.left-cr.left,R=pr.right-cr.left,k=Math.max(0,Math.min(1,+nvb.style.getPropertyValue('--k')||0)),e=k*k*(3-2*k),ease=v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v)),t=n*.06;
// full shape
const full=x=>{const u=has?ease((x-L+74)/60)*ease((R+74-x)/60):0;return 76-67*u-beatAt((x-t)/120)*(30-24*u)*(1-.8*4*u*(1-u))};
// pill shape: top half carries the full line, bottom half closes the loop as k grows
const o=outline(br.left-cr.left,br.top-cr.top,br.width,br.height,Math.min(br.height/2,21)),T=o(0)[4],beat=d=>beatAt((d-n*.045)/95)*9;
const pt=(s,d)=>{const q=o(d),b=beat(d),fx=s*W,fy=full(fx);return[fx+(q[0]+q[2]*b-fx)*e,fy+(q[1]+q[3]*b-fy)*e]};
const g=X.createLinearGradient(0,0,W,0);g.addColorStop(0,`rgba(143,216,255,${e})`);g.addColorStop(.12,'#8fd8ff');g.addColorStop(.5,'#f2fbff');g.addColorStop(.88,'#8fd8ff');g.addColorStop(1,`rgba(143,216,255,${e})`);X.strokeStyle=g;X.lineWidth=2;X.lineJoin='round';X.beginPath();
for(let i=0;i<=N;i++){const s=i/N;X.lineTo(...pt(s,s*T/2))}
if(e>.01)for(let i=1;i<=N*e;i++){const d=T/2+i/N*T/2,q=o(d),b=beat(d);X.lineTo(q[0]+q[2]*b,q[1]+q[3]*b)}
gs(X,12,'#38b4ff')})}
// living backgrounds: rising souls, rolling fog and falling binary on every dark blue background
{const R=Math.random,
// sprites drawn once: a glyph or a glow is copied each frame instead of rebuilt (fillText and gradients are slow per frame)
spr=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c},
GL=['0','1'].map(ch=>spr(24,32,(x,w,h)=>{x.font='24px "JetBrains Mono",Consolas,monospace';x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgb(108,200,255)';x.fillText(ch,w/2,h/2)})),
SO=spr(64,64,(x,w)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(234,250,255,1)');g.addColorStop(.35,'rgba(127,212,255,.6)');g.addColorStop(1,'rgba(47,168,255,0)');x.fillStyle=g;x.fillRect(0,0,w,w)});
document.fonts.ready.then(()=>GL.forEach((c,i)=>{const x=c.getContext('2d');x.clearRect(0,0,24,32);x.font='24px "JetBrains Mono",Consolas,monospace';x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgb(108,200,255)';x.fillText(String(i),12,16)}));
const alive=host=>{if(!host)return;const box=document.createElement('div'),c=document.createElement('canvas');box.className='alive';box.setAttribute('aria-hidden','true');
box.append(c);const s=host.querySelector(':scope>canvas[id$=st],:scope>canvas#stars,:scope>canvas#sst2');s?s.after(box):host.prepend(box);
let X,W,H,last=0;const souls=Array.from({length:12},()=>({x:R(),y:R(),v:.04+R()*.06,s:1+R()*2.2,w:R()*6})),rain=Array.from({length:26},()=>({x:R(),y:R(),v:.03+R()*.05,b:R()<.5?0:1})),fog=[0,1,2].map(k=>({y:.55+k*.13,v:6+k*5,o:R()}));
live(c,n=>{if(c.clientWidth!=W||c.clientHeight!=H)[X,W,H]=cv(c,1);if(!W||!H)return;const dt=Math.min(50,n-(last||n))/1000;last=n;const t=n/1000;X.clearRect(0,0,W,H);
for(const r of rain){r.y+=r.v*dt;if(r.y>1){r.y=0;r.x=R()}if(R()<.02)r.b^=1;const px=r.x*W,py=r.y*H*.75;for(let k=0;k<6;k++){const a=(.32-k*.05)*(1-r.y);if(a<=0)continue;X.globalAlpha=a;X.drawImage(GL[k?((px+k*7+n/90|0)%2):r.b],px-6,py-k*14-12,12,16)}}
for(const f of fog){const cx=((t*f.v+f.o*W)%(W*1.6))-W*.3,y=H*f.y,r=W*.45,g=X.createRadialGradient(cx,y,10,cx,y,r);g.addColorStop(0,'rgba(140,200,235,.11)');g.addColorStop(1,'rgba(140,200,235,0)');X.fillStyle=g;X.fillRect(cx-r,y-r,r*2,r*2)}
for(const s of souls){s.y-=s.v*dt;if(s.y<0){s.y=1;s.x=R()}const px=s.x*W+Math.sin(t*1.4+s.w)*10,py=H*(.15+.8*s.y),a=Math.min(1,s.y*1.5)*Math.min(1,(1-s.y)*6),r=s.s*5;if(a<=0)continue;X.globalAlpha=a;X.drawImage(SO,px-r,py-r,r*2,r*2)}X.globalAlpha=1})};
{const ro=new ResizeObserver(es=>es.forEach(e=>e.target.style.setProperty('--tw',e.borderBoxSize[0].inlineSize+'px')));all('.stones>div,.tomb,.cry').forEach(e=>ro.observe(e,{box:'border-box'}))}
['.hero','[data-page=results] .rh','[data-page=faq] .rh','[data-page=about] .rh','[data-page=soul] .rh','.sr','.rend','.big'].forEach(q=>alive(document.querySelector(q)))}
onResize(()=>{if($('rst').clientWidth){stars('rst',innerHeight);hill('rhl',2.1,14)}dig()}).observe(pgEl);onResize(()=>{if($('fst').clientWidth){stars('fst',innerHeight);hill('fhl',4.2,12)}}).observe($('fst'));
// a heartbeat that keeps running along a canvas; neighbours on the same row line up. a, b: strength at the left and right end
const heart=(c,a=.5,b=a)=>{let X,W,H;live(c,n=>{if(c.clientWidth!=W)[X,W,H]=cv(c);const x0=c.getBoundingClientRect().left;X.clearRect(0,0,W,H);X.strokeStyle='#bfe8ff';X.lineWidth=2;X.lineJoin='round';X.beginPath();for(let x=0;x<=W;x+=1.5)X.lineTo(x,H*.64-beatAt((x0+x-n*.06)/110)*H*(a+(b-a)*x/W));gs(X,10,'#38b4ff')})};
// numbered steps joined by heartbeat lines
const proc=(id,s)=>{$(id).innerHTML=s.map((v,i)=>`<div><i>${i+1}<canvas aria-hidden="true"></canvas></i><h3>${v[0]}</h3><p class="mu" style="margin-top:6px">${v[1]}</p></div>`).join('');$(id).querySelectorAll('canvas').forEach(c=>heart(c,.56))};
proc('st4',[['Claim your soul','Pay for Immortal on our Discord.'],['Open the coffin','Run the installer. Windows asks for administrator rights, because tweaks need them.'],['Wake up','Make an account in the app and you get your account key. Already have one? Sign in.'],['Bury something','Run Smart Scan, read the plan and apply it. Every original value is saved first.']]);
// the rail on the left: heartbeat down to the sword, dark below it
{const c=$('rln');let X,W,H;live(c,n=>{if(c.clientHeight!=H)[X,W,H]=cv(c);const r=c.getBoundingClientRect(),y0=Math.max(0,-r.top-20),y1=Math.min(H,innerHeight-r.top+20),tip=feet.style.getPropertyValue('--p')*H,m=W/2;X.clearRect(0,y0,W,y1-y0);X.shadowBlur=0;X.strokeStyle='#1d2c37';X.lineWidth=2;X.beginPath();X.moveTo(m,Math.max(y0,tip));X.lineTo(m,y1);X.stroke();X.strokeStyle='#bfe8ff';X.lineJoin='round';X.beginPath();for(let y=y0;y<=Math.min(y1,tip);y+=1.5)X.lineTo(m+beatAt((y-n*.06)/110)*24*Math.min(1,(tip-y)/60),y);gs(X,10,'#38b4ff')})}
// steps: the pulse gets weaker and the last one is flat
$('mt').innerHTML=[['Take the pulse','Run the benchmark before you change anything. That is your baseline.'],['Change one thing','One tweak or one preset. Restart if it asks you to.'],['Same scene, again','Same game, same spot, same settings. Close what wasn\'t open before.'],['Keep it or revert it','Better? Keep it. No difference? One click puts the old value back.']].map(s=>`<div><canvas aria-hidden="true"></canvas><h3>${s[0]}</h3><p class="mu" style="margin-top:6px">${s[1]}</p></div>`).join('');$('mt').querySelectorAll('canvas').forEach((c,i)=>heart(c,[.55,.4,.22,.06][i],[.4,.22,.06,0][i]));
// browser benchmark: [name, unit, higher is better, decimals]
const T=[['Frames','per second',1,0],['Slowest frames','ms',0,1],['Timer delay','ms',0,2],['Single-core','M ops/s',1,0],['Memory','GB/s',1,1]],sl=ms=>new Promise(f=>setTimeout(f,ms)),med=a=>[...a].sort((p,q)=>p-q)[a.length>>1];let base=null,cur=null,busy=0,fr=[];try{const b=JSON.parse(localStorage.sepBench||'null');if(Array.isArray(b)&&b.length==5&&b.every(Number.isFinite))base=b}catch{}
const keep=b=>{base=b;try{localStorage.sepBench=JSON.stringify(b)}catch{}},show=()=>{$('tl').innerHTML=T.map((t,i)=>{const v=(cur||base)?.[i];let d='';if(v!=null&&!cur)d='<u class="mu">Baseline</u>';else if(cur&&cur!=base){const p=(v/base[i]-1)*100,good=p>0==!!t[2];d=Math.abs(p)<15?'<u class="mu">About the same</u>':`<u style="color:${good?'#4fe08f':'#ffb27a'}">${p>0?'+':''}${p.toFixed(0)}%, ${good?'better':'worse'}</u>`}else if(cur)d='<u class="mu">Baseline</u>';return`<div><span>${t[0]}</span><b>${v==null?'–':v.toFixed(t[3])}</b><small>${t[1]}</small>${d||'<u></u>'}<span>${t[2]?'Higher':'Lower'} is better</span></div>`}).join('');$('lbn').hidden=!base};show();
// live frame-time line
{let X,W,H,p=0,m=0,cnt=0,beats=[];const c=$('ftl');live(c,n=>{if(c.clientWidth!=W)[X,W,H]=cv(c);const d=n-p;if(p&&d<400){fr.push(d);if(fr.length>120)fr.shift();if(cnt++%20==0)m=med(fr);// a frame 35% slower than usual becomes a heartbeat, taller the slower it was; close ones merge
if(cnt>30&&d>m*1.35){const a=Math.min(1,.3+.35*Math.log2(d/m)),l=beats.at(-1);l&&n-l.t<230?l.a=Math.max(l.a,a):beats.push({t:n,a})}}p=n;beats=beats.filter(b=>n-b.t<6500);
const px=W/6000,B=52,y0=H*.66,Y=x=>{for(const b of beats){const u=(x-(W-(n-b.t)*px))/B+1;if(u>0&&u<1)return y0-beatAt(u)/.3*b.a*H*.52}return y0};X.clearRect(0,0,W,H);const g=X.createLinearGradient(0,0,W,0);g.addColorStop(0,'#8fd8ff00');g.addColorStop(.15,'#8fd8ff');g.addColorStop(1,'#f2fbff');X.strokeStyle=g;X.lineWidth=2.5;X.lineJoin='round';X.beginPath();for(let x=0;x<=W-4;x+=1.5)X.lineTo(x,Y(x));gs(X,14,'#38b4ff');X.fillStyle='#fff';X.beginPath();X.arc(W-6,Y(W-6),4,0,7);X.fill();X.shadowBlur=0;X.fillStyle='#9aabb6';X.font='14px "Plus Jakarta Sans",sans-serif';X.fillText(`${d.toFixed(1)} ms per frame`,0,16)})}
const tFrames=()=>new Promise(f=>{const a=[];let p=0;const t0=performance.now(),s=n=>{if(p)a.push(n-p);p=n;if(performance.now()-t0<2200)return requestAnimationFrame(s);a.sort((x,y)=>x-y);const w=a.slice(-Math.max(3,Math.ceil(a.length*.01)));f(a.length<20?null:[1000/med(a),w.reduce((x,y)=>x+y)/w.length])};requestAnimationFrame(s);setTimeout(()=>f(null),6000)}),
// each timer starts from a message so the browser does not stretch it to 4 ms
tTimer=async()=>{const a=[],ch=new MessageChannel;for(let i=0;i<120;i++)a.push(await new Promise(f=>{ch.port1.onmessage=()=>{const t=performance.now();setTimeout(()=>f(performance.now()-t-1),1)};ch.port2.postMessage(0)}));ch.port1.close();return Math.max(.01,a.reduce((x,y)=>x+y)/a.length)},
best=async fn=>{let b=0;for(const e=performance.now()+1000;performance.now()<e;){b=Math.max(b,fn());await sl(0)}return b},
tCore=()=>best(()=>{let h=2166136261;const t=performance.now();for(let i=0;i<6e6;i++)h=Math.imul(h^i,16777619);const r=6/((performance.now()-t)/1000);return h==1?0:r}),
tMem=()=>{const n=32e6,a=new Uint8Array(n).fill(7),b=new Uint8Array(n);return best(()=>{const t=performance.now();b.set(a);return n/1e9/(Math.max(.1,performance.now()-t)/1000)})};
$('lbr').onclick=async()=>{if(busy)return;busy=1;$('lbr').disabled=$('lbn').disabled=true;const say=m=>$('lbm').textContent=m,off=()=>say('The test needs this tab in front. Run it again.');try{say('Watching frames');const f=await tFrames();if(!f||document.hidden)return off();say('Timing Windows timers');const t=await tTimer();say('Working one core');await sl(60);const c=await tCore();say('Moving memory');await sl(60);const m=await tMem();if(document.hidden)return off();cur=[f[0],f[1],t,c,m];if(!base)keep(cur);show();say(cur==base?'Baseline saved in this browser. Change something, then run it again.':'Done. Compared with your baseline.')}catch{say('Your browser blocked part of the test.')}finally{busy=0;$('lbr').disabled=$('lbn').disabled=false}};
$('lbn').onclick=()=>{if(!cur)return $('lbr').click(keep(null));keep(cur);show();$('lbm').textContent='New baseline saved.'};
let ev=[];$('pad').addEventListener('pointermove',e=>{const n=performance.now();for(const c of e.getCoalescedEvents?.()??[e])ev.push(c.timeStamp);ev=ev.filter(t=>n-t<500);if(ev.length>20)$('phz').textContent=ev.length*2})
@@file:about.js@@
@@file:seize.js@@
}
