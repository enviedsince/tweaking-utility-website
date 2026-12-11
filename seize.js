// lost soul page
$('shac').onclick=()=>navigator.clipboard?.writeText($('sha').textContent).then(()=>$('shac').textContent='Copied',()=>{});
onResize(()=>{if($('sst2').clientWidth){stars('sst2',innerHeight);hill('shl2',5.1,14)}}).observe($('sst2'));
proc('pproc',[['Open a ticket','Press Seize lifetime. It opens our Discord, where you open a ticket.'],['Pay one of us','Pay with Wise, Skrill or crypto. We answer in the ticket.'],['Become immortal','We unlock everything on your Seputility account. Questions stay in the same ticket.']]);proc('aproc',[['Pick your tweaks','Turn tweaks on one by one or use a preset. Each one shows what it changes.'],['Your old setting is saved','Before a tweak applies, Seputility keeps a backup of what it replaces.'],['It applies','High-risk tweaks ask first. You can make the app ask before every one of them.'],['Undo any time','Open System Restore, then Tweak Backups, and undo one tweak or all of them.']]);proc('sproc',[['Download it','Get the installer from the button above.'],['Open the coffin','Run it. Windows asks for administrator rights, because tweaks need them.'],['Follow the light','Make an account in the app. You get your account key there.']]);
// heartbeat behind the plans
{const c=$('sln');let X,W,H;onResize(()=>{if(c.clientWidth)[X,W,H]=cv(c)}).observe(c);live(c,n=>{if(!X)return;X.clearRect(0,0,W,H);const g=X.createLinearGradient(0,0,W,0);g.addColorStop(0,'#8fd8ff00');g.addColorStop(.15,'#d6f1ff');g.addColorStop(.85,'#d6f1ff');g.addColorStop(1,'#8fd8ff00');X.strokeStyle=g;X.lineWidth=2.5;X.lineJoin='round';X.beginPath();for(let x=0;x<=W;x+=2)X.lineTo(x,H*.56-beatAt((x-n*.09)/130)*H*.46);gs(X,16,'#38b4ff')})}
// bottom artwork: the wireframe mountain grows SEPUTILITY out of itself. A heartbeat ring runs through the grid every few seconds
{const el=document.querySelector('.big'),c=document.createElement('canvas');c.className='terra';c.setAttribute('aria-hidden','true');el.prepend(c);
const MW=640,MH=120,mk=document.createElement('canvas');mk.width=MW;mk.height=MH;const mx=mk.getContext('2d');let md=null;
let two=0;const build=()=>{mx.clearRect(0,0,MW,MH);mx.textAlign='center';mx.textBaseline='middle';mx.fillStyle='#fff';mx.filter='blur(1.5px)';if(two){mx.font='600 56px Cinzel, Georgia, serif';mx.save();mx.scale(1.9,1);mx.fillText('SEPU',MW/3.8,30);mx.fillText('TILITY',MW/3.8,92);mx.restore()}else{mx.font='600 92px Cinzel, Georgia, serif';mx.fillText('SEPUTILITY',MW/2,MH/2+6)}mx.filter='none';md=mx.getImageData(0,0,MW,MH).data};
document.fonts.load('600 40px Cinzel').finally(build);
// height of the letters at mask coords (0..1), smoothly sampled
const hgt=(u,v)=>{if(!md||u<0||u>1||v<0||v>1)return 0;const X=u*(MW-1),Y=v*(MH-1),x0=X|0,y0=Y|0,fx=X-x0,fy=Y-y0,a=(x,y)=>md[(Math.min(MH-1,y)*MW+Math.min(MW-1,x))*4+3]/255;return(a(x0,y0)*(1-fx)+a(x0+1,y0)*fx)*(1-fy)+(a(x0,y0+1)*(1-fx)+a(x0+1,y0+1)*fx)*fy};
let X,W,H,t0=0,seen=0;
live(c,n=>{if(c.clientWidth!=W||c.clientHeight!=H)[X,W,H]=cv(c);if(!W||!H)return;if(!seen){seen=1;t0=n}const t=n/1000,age=(n-t0)/1000,rise=Math.min(1,age/2.6),grow=(1-Math.pow(1-rise,3))*(.94+.06*Math.sin(t*.8)),ph=(t%3.8)/3.8,mob=W<700,NX=mob?110:240,NZ=mob?52:80;if(mob!=two){two=mob;build()}
X.clearRect(0,0,W,H);X.lineJoin='round';
// world: u across, v from back (0) to front (1); letters sit in the middle band of depth
const P=(u,v)=>{const per=.42+.58*v,hl=hgt(.5+(u-.5)/(mob?.98:.8),(v-(mob?.08:.12))/(mob?.84:.72))*grow,hill=(Math.sin(u*7.3+1.1)*.5+Math.sin(u*13.1+v*5)*.25+.75)*.045*(1-v*.6),wave=Math.sin(u*11+t*1.1+v*6)*.006,h=hl*(mob?.11:.13)+hill+wave,sx=W/2+(u-.5)*W*1.35*per,sy=H*.18+v*H*.74-h*H*per;return[sx,sy,hl]};
const G=[];for(let j=0;j<=NZ;j++){const v=j/NZ,ring=Math.exp(-Math.pow((v-ph*1.3+.15)*9,2)),pts=[];for(let i=0;i<=NX;i++)pts.push(P(i/NX,v));G.push(pts);
X.beginPath();pts.forEach(p=>X.lineTo(p[0],p[1]));X.strokeStyle=`rgba(${90+90*v+120*ring},${170+60*v+40*ring},255,${.1+.5*v+.5*ring})`;X.lineWidth=.8+.7*v;X.stroke();
// letter tops glow brighter
X.beginPath();let on=0;for(const p of pts){if(p[2]>.5){on?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]);on=1}else on=0}X.strokeStyle=`rgba(225,247,255,${(.35+.55*v)*grow+.4*ring})`;X.lineWidth=1.2+v;gs(X,mob?3:7,'#6cc8ff')}
X.strokeStyle='rgba(108,200,255,.1)';X.lineWidth=1;X.beginPath();for(let i=0;i<=NX;i+=mob?3:4)G.forEach((r,j)=>j?X.lineTo(r[i][0],r[i][1]):X.moveTo(r[i][0],r[i][1]));X.stroke()})}
