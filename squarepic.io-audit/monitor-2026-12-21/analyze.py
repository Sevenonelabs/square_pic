import json,re
from pathlib import Path
from urllib.parse import urlsplit
R=Path(r'C:\Users\shiva\Documents\squarepic-next\squarepic.io-audit\monitor-2026-12-21')
def rows(n):
 j=json.loads((R/(n+'.json')).read_text()); assert j.get('ok'),(n,j); return j['data'].get('rows',[])
def met(xs):
 c=sum(x['clicks'] for x in xs);i=sum(x['impressions'] for x in xs)
 return {'clicks':c,'impressions':i,'ctr':c/i if i else 0,'position':sum(x['position']*x['impressions'] for x in xs)/i if i else None}
def fam(u):
 p=urlsplit(u).path
 if p=='/':return 'Home'
 if p.startswith('/resize/'):return 'Resize'
 if p.startswith('/converter/'):return 'Converter pairs'
 if p.startswith('/guides/'):return 'Guides'
 if p in ['/compressor','/converter','/cropper','/upscaler','/image-size-calculator','/4k-wallpaper-resizer','/batch-upscaler','/dpi-converter','/image-to-svg','/photo-enhancer','/pixel-art-upscaler','/sharpen-image']:return 'Tools'
 if p in ['/about','/faq','/support','/privacy','/terms','/author/sevenonelabs']:return 'Information'
 return 'Other/legacy'
def cl(q):
 q=q.lower(); pats=[('Brand variants',r'square\s*pic|squarepic'),('Square image intent',r'square|1:1'),('Compression',r'compress|reduc.*size'),('Upscaling',r'upscal|enlarg|enhanc'),('Conversion',r'convert|\b(png|jpe?g|webp|avif|gif|ico) to\b'),('Cropping',r'crop'),('Platform sizes/content',r'instagram|facebook|linkedin|discord|youtube|reels|stories|tiktok|pinterest|twitter|snapchat|whatsapp|twitch|telegram'),('Sizes/calculator',r'calculat|dimension|aspect|ratio|image size|photo size')]
 for k,p in pats:
  if re.search(p,q):return k
 return 'Other reported queries'
s={'periods':{'previous':['2026-10-24','2026-11-20'],'current':['2026-11-21','2026-12-18']},'totals':{},'families':{},'clusters':{},'inspections':[]}
for p in ['previous','current']:
 s['totals'][p]=rows(p+'-totals')[0]
 for dim,fn,target in [('page',fam,'families'),('query',cl,'clusters')]:
  g={}
  for x in rows(p+'-'+dim):g.setdefault(fn(x['keys'][0]),[]).append(x)
  for k,v in g.items():s[target].setdefault(k,{})[p]=met(v)
for file in R.glob('inspect-*.json'):
 j=json.loads(file.read_text());d=j.get('data',{});i=d.get('indexStatus',{})
 s['inspections'].append({'url':d.get('url'),'coverage':i.get('coverageState'),'lastCrawl':i.get('lastCrawlTime'),'googleCanonical':i.get('googleCanonical'),'userCanonical':i.get('userCanonical')})
(R/'summary.json').write_text(json.dumps(s,indent=2));print(json.dumps({'totals':s['totals'],'families':s['families'],'inspections':s['inspections']},indent=2))
