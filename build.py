import re,base64
t=open('src.html',encoding='utf-8').read();t=re.sub(r'@@file:([\w.]+)@@',lambda x:open(x[1],encoding='utf-8').read(),t);t=re.sub(r'@@file:([\w.]+)@@',lambda x:open(x[1],encoding='utf-8').read(),t);m={'webp':'image/webp','jpg':'image/jpeg'}
uri=lambda f:f"data:{m[f.split('.')[-1]]};base64,"+base64.b64encode(open(f,'rb').read()).decode()
svg=lambda n:re.sub(r'\s+',' ',re.sub(r'<!--.*?-->|\sclass="[^"]*"','',open(f'vendor/icons/{n}.svg',encoding='utf-8').read(),flags=re.S)).strip().replace('<svg','<svg aria-hidden="true"')
alias={'bar-chart-3':'chart-column'}
names=[n for n in 'check x gauge cpu trash-2 app-window network sliders-horizontal crosshair monitor-play laptop shield shield-check history shield-alert rotate-cw eye activity gamepad-2 timer wifi stethoscope mouse feather lock scan-search mouse-pointer-2 menu search zap keyboard bell-off circuit-board eraser usb layers house archive-restore package headset wrench lock sparkles monitor-cog memory-stick hard-drive settings bar-chart-3 info play plus download upload trophy newspaper panel-left clock monitor copy rotate-ccw chevron-up flag globe radar'.split()]
t=t.replace('@@ICONS@@',','.join(f"'{n}':'{svg(alias.get(n,n))}'" for n in names))
t=re.sub(r'%%([\w-]+)%%',lambda x:svg(x[1]),t)
N='vendor/fonts'
t=t.replace('@@FONTS@@',''.join(f"@font-face{{font-family:'{f}';font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(open(N+p,'rb').read()).decode()}) format('woff2')}}" for f,w,p in (('Pirata One','400','/pirata-one-latin-400-normal.woff2'),('JetBrains Mono','500 700','/jetbrains-mono-latin-600-normal.woff2'),('Grenze Gotisch','700','/grenze-gotisch-latin-700-normal.woff2'),('Cinzel','600','/cinzel-latin-600-normal.woff2'),('Plus Jakarta Sans','200 800','/plus-jakarta-sans-latin-wght-normal.woff2'))))
shots='home smartscan bench presets general buffer advanced'.split()
t=t.replace('@@IMGS@@',','.join(f"{n}:'{uri(n+'.jpg')}'" for n in shots))
# embed each screenshot once: page <img>s take theirs from the script
t=re.sub(r'src="@@(\w+)\.jpg@@"',lambda x:f'data-i="{x[1]}"' if x[1] in shots else x[0],t)
t=t.replace("const NAV=","all('[data-i]').forEach(e=>e.src=IMG[e.dataset.i]);const NAV=",1)
t=re.sub(r'@@([\w.]+)@@',lambda x:uri(x[1]),t)
__import__('os').makedirs('dist',exist_ok=True);open('dist/index.html','w',encoding='utf-8').write(t);[__import__('shutil').copy(f,'dist/') for f in ('reveal.mp4','Seputility-Setup-4.4.0.exe')];print(len(t)//1024,'KB')
