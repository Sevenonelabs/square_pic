import json
from pathlib import Path
R=Path(r'C:\Users\shiva\Documents\squarepic-next\squarepic.io-audit\monitor-2026-12-21');s=json.loads((R/'summary.json').read_text())
def f(x):return f"{x['clicks']:,} / {x['impressions']:,} / {x['ctr']*100:.2f}% / {x['position']:.2f}" if x else '—'
def pc(a,b):return f"{(b/a-1)*100:+.1f}%" if a else '—'
a,b=s['totals']['previous'],s['totals']['current']
L=['# SquarePic monitoring — 21 December 2026','','## Live validation','','The live validator passed for 60 sitemap pages, two XML sitemaps, 16 preview images and 58 `llms.txt` links. Inventory and validation results match December 14. No further release was confirmed.','', '## Search performance','','The verified `sc-domain:squarepic.io` property returned finalized Search Analytics data. Previous period October 24–November 20, current period November 21–December 18. Both span 28 days.','', '| Metric | Previous | Current | Change |','|---|---:|---:|---:|',f"| Clicks | {a['clicks']:,} | {b['clicks']:,} | {pc(a['clicks'],b['clicks'])} |",f"| Impressions | {a['impressions']:,} | {b['impressions']:,} | {pc(a['impressions'],b['impressions'])} |",f"| CTR | {a['ctr']*100:.2f}% | {b['ctr']*100:.2f}% | {(b['ctr']-a['ctr'])*100:+.2f} percentage points |",f"| Average position | {a['position']:.2f} | {b['position']:.2f} | {b['position']-a['position']:+.2f} |",'', 'The increase is concentrated in `/upscaler`, which received 4,650 reported page clicks, and `/photo-enhancer`, which received 382. Query rows include strong demand for image enhancement without AI. These figures do not establish a cause. Page and query reports can omit anonymized traffic.','', '## Page families','','Values show clicks / impressions / CTR / impression-weighted position. The tool group includes the newer tool routes.','', '| Family | Previous | Current |','|---|---:|---:|']
for k in ['Home','Resize','Converter pairs','Tools','Guides','Information','Other/legacy']:
 x=s['families'].get(k,{});L.append(f"| {k} | {f(x.get('previous'))} | {f(x.get('current'))} |")
L+=['','## Query intent','','Groups are heuristic and cover returned query rows.','','| Intent | Previous | Current |','|---|---:|---:|']
for k,x in s['clusters'].items():L.append(f"| {k} | {f(x.get('previous'))} | {f(x.get('current'))} |")
L+=['','## URL Inspection','','All eight sampled URLs remain submitted and indexed with matching Google and declared canonicals.','','| URL | Last crawl UTC |','|---|---|']
for x in s['inspections']:L.append(f"| `{x['url'].replace('https://www.squarepic.io','')}` | {x.get('lastCrawl') or '—'} |")
L+=['','## Measurement limits','','No new Lighthouse or CrUX run was performed. Field INP was not inferred from lab TBT. Raw Search Console responses and validation output are saved with this report. Source and production remained read-only.','']
(R/'REPORT.md').write_text('\n'.join(L),encoding='utf8')
