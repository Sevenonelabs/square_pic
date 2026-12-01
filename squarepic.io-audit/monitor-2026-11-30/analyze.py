import json,re
from pathlib import Path
from urllib.parse import urlsplit
R=Path(r'C:\Users\shiva\Documents\squarepic-next\squarepic.io-audit\monitor-2026-11-30')
def load(n): return json.loads((R/(n+'.json')).read_text(encoding='utf8'))
def rows(n):
 j=load(n); assert j.get('ok'),(n,j); return j['data'].get('rows',[])
def metric(xs):
 c=sum(x['clicks'] for x in xs); i=sum(x['impressions'] for x in xs)
 return {'clicks':c,'impressions':i,'ctr':c/i if i else 0,'position':sum(x['position']*x['impressions'] for x in xs)/i if i else None}
def family(u):
 p=urlsplit(u).path
 if p=='/':return 'Home'
 if p.startswith('/resize/'):return 'Resize'
 if p.startswith('/converter/'):return 'Converter pairs'
 if p.startswith('/guides/'):return 'Guides'
 if p in ['/compressor','/converter','/cropper','/upscaler','/image-size-calculator']:return 'Tools'
 if p in ['/about','/faq','/support','/privacy','/terms','/author/sevenonelabs']:return 'Information'
 return 'Other/legacy'
def cluster(q):
 q=q.lower()
 for name,pat in [('Brand variants',r'square\s*pic|squarepic'),('Square image intent',r'square|1:1'),('Compression',r'compress|reduc.*size'),('Upscaling',r'upscal|enlarg|enhanc'),('Conversion',r'convert|\b(png|jpe?g|webp|avif|gif|ico) to\b'),('Cropping',r'crop'),('Platform sizes/content',r'instagram|facebook|linkedin|discord|youtube|reels|stories|tiktok|pinterest|twitter|snapchat|whatsapp|twitch|telegram'),('Sizes/calculator',r'calculat|dimension|aspect|ratio|image size|photo size')]:
  if re.search(pat,q):return name
 return 'Other reported queries'
s={'periods':{'previous':['2026-10-03','2026-10-30'],'current':['2026-10-31','2026-11-27']},'totals':{},'families':{},'clusters':{},'inspections':[]}
for per in ['previous','current']:
 s['totals'][per]=rows(per+'-totals')[0]
 for dim,fn,target in [('page',family,'families'),('query',cluster,'clusters')]:
  groups={}
  for row in rows(per+'-'+dim):groups.setdefault(fn(row['keys'][0]),[]).append(row)
  for k,v in groups.items():s[target].setdefault(k,{})[per]=metric(v)
for f in R.glob('inspect-*.json'):
 j=json.loads(f.read_text(encoding='utf8')); d=j.get('data',{}); st=d.get('indexStatus',{})
 s['inspections'].append({'label':f.stem,'url':d.get('url'),'coverage':st.get('coverageState'),'lastCrawl':st.get('lastCrawlTime'),'googleCanonical':st.get('googleCanonical'),'userCanonical':st.get('userCanonical'),'indexed':d.get('indexed')})
(R/'summary.json').write_text(json.dumps(s,indent=2),encoding='utf8')
print(json.dumps({'totals':s['totals'],'families':s['families'],'inspections':s['inspections']},indent=2))
