import json
from pathlib import Path
R=Path(r'C:\Users\shiva\Documents\squarepic-next\squarepic.io-audit\monitor-2026-11-30'); s=json.loads((R/'summary.json').read_text()); sm=json.loads((R/'sitemaps.json').read_text())
def f(x):return f"{x['clicks']:,} / {x['impressions']:,} / {x['ctr']*100:.2f}% / {x['position']:.2f}" if x else '—'
def pct(a,b):return f"{(b/a-1)*100:+.1f}%" if a else '—'
a,b=s['totals']['previous'],s['totals']['current']
L=['# SquarePic monitoring — 30 November 2026','','Production origin: https://www.squarepic.io. Search Console property explicitly verified as `sc-domain:squarepic.io` with siteOwner access. The production source is `C:\\Users\\shiva\\Documents\\squarepic-next`; no source or production changes were made.','', '## Search performance','','Finalized periods: October 3–30 (previous) and October 31–November 27 (current).','', '| Metric | Previous | Current | Change |','|---|---:|---:|---:|',f"| Clicks | {a['clicks']:,} | {b['clicks']:,} | {pct(a['clicks'],b['clicks'])} |",f"| Impressions | {a['impressions']:,} | {b['impressions']:,} | {pct(a['impressions'],b['impressions'])} |",f"| CTR | {a['ctr']*100:.2f}% | {b['ctr']*100:.2f}% | {(b['ctr']-a['ctr'])*100:+.2f} percentage points |",f"| Avg. position | {a['position']:.2f} | {b['position']:.2f} | {b['position']-a['position']:+.2f} |",'', 'Clicks and impressions rose sharply, while average position moved slightly lower (higher number). Tool pages account for most of the click increase (24 to 601); converter-pair clicks rose from 1 to 12. This comparison does not establish what caused the gains.','', '## Page families','','Values: clicks / impressions / CTR / impression-weighted position.','', '| Family | Previous | Current |','|---|---:|---:|']
for k in ['Home','Resize','Converter pairs','Tools','Guides','Information','Other/legacy']:
 x=s['families'].get(k,{})
 L.append(f"| {k} | {f(x.get('previous'))} | {f(x.get('current'))} |")
L += ['', '## Query intent', '', 'Heuristic groups of returned query rows only; anonymized queries can be omitted.','', '| Intent | Previous | Current |','|---|---:|---:|']
for k,x in s['clusters'].items():L.append(f"| {k} | {f(x.get('previous'))} | {f(x.get('current'))} |")
L += ['', '## URL inspection sample','','All eight sampled URLs are now submitted and indexed. Each has a matching Google-selected and declared canonical. `/converter/png-to-jpg` changed from discovered/not indexed on November 16 to indexed on November 19.','', '| URL | Last crawl UTC | Status |','|---|---|---|']
for x in s['inspections']:
 L.append(f"| `{x['url'].replace('https://www.squarepic.io','')}` | {x.get('lastCrawl') or '—'} | {x.get('coverage') or '—'} |")
L += ['', '## Live SEO validation','','The standard validator stopped on `/pixel-art-upscaler`: its title is 66 characters, above the 60-character limit. This is a new failure relative to the November 16 validation. The earlier `/converter/png-to-jpg` description was not reached in this run, so its current state is unconfirmed.','', 'Previous direct inventory check on November 16 found 54 main sitemap pages, 25 image sitemap entries / 50 image locations, and 52 llms.txt links. The validator stopped before collecting a comparable full inventory today; no change is inferred. Search Console sitemap response is in `sitemaps.json`.','', 'No Lighthouse or CrUX run was done. Field INP was not inferred from Lighthouse lab TBT. Raw Search Console responses and inspection results are saved in this folder.','']
(R/'REPORT.md').write_text('\n'.join(L),encoding='utf8')
print('report saved')
