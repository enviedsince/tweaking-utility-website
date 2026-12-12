import re,base64,os,shutil,json
# Where the site lives. When the custom domain is connected, set SITE to it and BASE to '/'.
SITE,BASE='https://sepulchretweaks.pro','/'
EXE='Seputility-Setup-4.5.0.exe'
os.makedirs('dist/i',exist_ok=True)
t=open('src.html',encoding='utf-8').read();t=re.sub(r'@@file:([\w.]+)@@',lambda x:open(x[1],encoding='utf-8').read(),t);t=re.sub(r'@@file:([\w.]+)@@',lambda x:open(x[1],encoding='utf-8').read(),t)
# pictures are separate files now, so the page itself stays small and they load when needed
import sys
PREVIEW='preview' in sys.argv  # one self-contained file for the Claude previews
m={'webp':'image/webp','jpg':'image/jpeg','png':'image/png'}
def uri(f):
    if PREVIEW:return f"data:{m[f.split('.')[-1]]};base64,"+base64.b64encode(open(f,'rb').read()).decode()
    shutil.copy(f,'dist/i/');return BASE+'i/'+f
svg=lambda n:re.sub(r'\s+',' ',re.sub(r'<!--.*?-->|\sclass="[^"]*"','',open(f'vendor/icons/{n}.svg',encoding='utf-8').read(),flags=re.S)).strip().replace('<svg','<svg aria-hidden="true"')
alias={'bar-chart-3':'chart-column'}
names=[n for n in 'check x gauge cpu trash-2 app-window network sliders-horizontal crosshair monitor-play laptop shield shield-check history shield-alert rotate-cw eye activity gamepad-2 timer wifi stethoscope mouse feather lock scan-search mouse-pointer-2 menu search zap keyboard bell-off circuit-board eraser usb layers house archive-restore package headset wrench lock sparkles monitor-cog memory-stick hard-drive settings bar-chart-3 info play plus download upload trophy newspaper panel-left clock monitor copy rotate-ccw chevron-up flag globe radar'.split()]
t=t.replace('@@ICONS@@',','.join(f"'{n}':'{svg(alias.get(n,n))}'" for n in names))
t=re.sub(r'%%([\w-]+)%%',lambda x:svg(x[1]),t)
N='vendor/fonts'
t=t.replace('@@FONTS@@',''.join(f"@font-face{{font-family:'{f}';font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(open(N+p,'rb').read()).decode()}) format('woff2')}}" for f,w,p in (('Pirata One','400','/pirata-one-latin-400-normal.woff2'),('JetBrains Mono','500 700','/jetbrains-mono-latin-600-normal.woff2'),('Grenze Gotisch','700','/grenze-gotisch-latin-700-normal.woff2'),('Cinzel','600','/cinzel-latin-600-normal.woff2'),('Plus Jakarta Sans','200 800','/plus-jakarta-sans-latin-wght-normal.woff2'))))
shots='home smartscan bench presets general buffer advanced'.split()
t=t.replace('@@IMGS@@',','.join(f"{n}:'{uri(n+'.jpg')}'" for n in shots))
t=re.sub(r'src="@@(\w+)\.jpg@@"',lambda x:f'data-i="{x[1]}"' if x[1] in shots else x[0],t)
t=t.replace("const NAV=","all('[data-i]').forEach(e=>e.src=IMG[e.dataset.i]);const NAV=",1)
# every picture below the first screen waits until it is near
t=re.sub(r'<img (?![^>]*logobig)',r'<img loading="lazy" decoding="async" ',t)
# one entry per public page: address, tab title, search description
PAGES={'home':('Seputility: Windows tweaking utility for gaming PCs','Tune Windows and bury the lag. 200+ tweaks for gaming, privacy and networking, each one backed up before it is made, with undo for every change.'),
'tour':('Tour the app - Seputility','Click through a working copy of the Seputility app: Smart Scan, General, Hardware, Networking, Advanced, Debloating and System Restore.'),
'presets':('Presets - Seputility','Ready-made sets of tweaks for this PC, competitive play, streaming, laptops, privacy and a safe first start.'),
'results':('Results - Seputility','How Seputility measures a PC: benchmark before and after, Bufferbloat grade, latency and frame times, all on your own machine.'),
'about':('About - Seputility','Who builds Seputility, what stays alive when you use it and what is dead to us.'),
'faq':('FAQ - Seputility','Answers about buying, the app, safety and accounts. Pick a stone or search.'),
'soul':('Download for free - Seputility','Download Seputility for free. Lost souls get 134 of 221 tweaks, free forever with an account.'),
'privacy':('Privacy Policy - Seputility','What data Seputility keeps, where it is stored and for how long.'),
'terms':('Terms of Service - Seputility','The terms for using and buying Seputility.')}
TT={p:v[0] for p,v in PAGES.items()};TT.update(lost='Page not found - Seputility',signin='Sign in - Seputility',checkout='Checkout - Seputility',thanks='Thank you - Seputility',account='Your account - Seputility')
t=t.replace('@@BASE@@',BASE).replace('@@TITLES@@',json.dumps(TT))
# links become real addresses so search engines can follow them
t=re.sub(r'href="#(\w+)"',lambda x:f'href="{BASE}#get"' if x[1]=='get' else f'href="{BASE}{"" if x[1]=="home" else x[1]+"/"}"' if x[1] in TT else x[0],t)
VB='' if PREVIEW else BASE
t=t.replace('src="reveal.mp4"',f'src="{VB}reveal.mp4"').replace('preload="metadata"','preload="none"').replace(f'href="{EXE}"',f'href="{VB}{EXE}"')
t=re.sub(r'@@([\w.]+)@@',lambda x:uri(x[1]),t)
og=SITE+BASE+'i/og.jpg'
if not PREVIEW:shutil.copy('og.jpg','dist/i/');shutil.copy('icon180.png','dist/i/')
ld=json.dumps({"@context":"https://schema.org","@type":"SoftwareApplication","name":"Seputility","operatingSystem":"Windows","applicationCategory":"UtilitiesApplication","url":SITE+BASE,"image":og,"offers":[{"@type":"Offer","name":"Lost souls","price":"0","priceCurrency":"USD"},{"@type":"Offer","name":"Immortals lifetime","price":"19.99","priceCurrency":"USD"}]})
def page(p,noindex=False):
    title,desc=PAGES.get(p,PAGES['home']);url=SITE+BASE+('' if p=='home' else p+'/')
    head=(f'<title>{title}</title><meta name="description" content="{desc}"><link rel="canonical" href="{url}">'
      f'<meta property="og:type" content="website"><meta property="og:site_name" content="Seputility"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{url}"><meta property="og:image" content="{og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
      f'<meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@SepulchreTweaks"><meta name="theme-color" content="#05070a"><link rel="apple-touch-icon" href="{BASE}i/icon180.png">'
      +('<meta name="robots" content="noindex">' if noindex else f'<script type="application/ld+json">{ld}</script>'))
    return t.replace('<title>Seputility</title>',head,1)
if PREVIEW:open('preview.html','w',encoding='utf-8').write(page('home'));print('preview',os.path.getsize('preview.html')//1024,'KB');sys.exit()
for p in PAGES:
    d='dist' if p=='home' else f'dist/{p}';os.makedirs(d,exist_ok=True);open(d+'/index.html','w',encoding='utf-8').write(page(p))
open('dist/404.html','w',encoding='utf-8').write(page('home',True))
open('dist/robots.txt','w').write(f'User-agent: *\nAllow: /\nSitemap: {SITE+BASE}sitemap.xml\n')
open('dist/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{SITE+BASE}{"" if p=="home" else p+"/"}</loc></url>' for p in PAGES)+'</urlset>\n')
for f in ('reveal.mp4',EXE):shutil.copy(f,'dist/')
shutil.copy('favicon.ico','dist/');open('dist/CNAME','w').write(SITE.split('//')[1]+'\n')
assert '@@' not in t and t.count('<title>Seputility</title>')==1
print(len(t)//1024,'KB page,',sum(os.path.getsize('dist/i/'+f) for f in os.listdir('dist/i'))//1024,'KB pictures')
