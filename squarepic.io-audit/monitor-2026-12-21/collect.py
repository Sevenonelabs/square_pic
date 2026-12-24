import json,subprocess
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
R=Path(__file__).resolve().parent; CLI=str(Path.home()/'AppData/Roaming/npm/gsc.cmd'); site='sc-domain:squarepic.io'
tasks=[('property',['sites','get',site,'--format','json'])]
for period,(start,end) in {'current':('2026-11-21','2026-12-18'),'previous':('2026-10-24','2026-11-20')}.items():
 for dim in ['totals','page','query']:
  args=['analytics','query','--site',site,'--start',start,'--end',end,'--type','web','--limit','25000','--format','json']
  if dim!='totals':args+=['--dimension',dim]
  tasks.append((period+'-'+dim,args))
tasks.append(('sitemaps',['sitemaps','list','--site',site,'--format','json']))
for label,path in [('home','/'),('resize-linkedin','/resize/linkedin'),('converter-png-jpg','/converter/png-to-jpg'),('cropper','/cropper'),('upscaler','/upscaler'),('calculator','/image-size-calculator'),('guide-reels','/guides/instagram-reels-stories-guide'),('about','/about')]:tasks.append(('inspect-'+label,['inspect','https://www.squarepic.io'+path,'--site',site,'--format','json']))
def run(t):
 n,args=t
 try:
  p=subprocess.run([CLI,*args],capture_output=True,text=True,encoding='utf8',timeout=120); d=json.loads(p.stdout.lstrip('\ufeff'))
 except Exception as e:d={'ok':False,'error':str(e)}
 (R/(n+'.json')).write_text(json.dumps(d,indent=2),encoding='utf8');print(n,d.get('ok'),flush=True)
with ThreadPoolExecutor(max_workers=4) as pool:list(pool.map(run,tasks))
