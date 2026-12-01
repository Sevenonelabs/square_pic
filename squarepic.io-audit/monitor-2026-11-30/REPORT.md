# SquarePic monitoring — 30 November 2026

Production origin: https://www.squarepic.io. Search Console property explicitly verified as `sc-domain:squarepic.io` with siteOwner access. The production source is `C:\Users\shiva\Documents\squarepic-next`; no source or production changes were made.

## Search performance

Finalized periods: October 3–30 (previous) and October 31–November 27 (current).

| Metric | Previous | Current | Change |
|---|---:|---:|---:|
| Clicks | 369 | 1,136 | +207.9% |
| Impressions | 26,122 | 41,628 | +59.4% |
| CTR | 1.41% | 2.73% | +1.32 percentage points |
| Avg. position | 9.71 | 10.14 | +0.44 |

Clicks and impressions rose sharply, while average position moved slightly lower (higher number). Tool pages account for most of the click increase (24 to 601); converter-pair clicks rose from 1 to 12. This comparison does not establish what caused the gains.

## Page families

Values: clicks / impressions / CTR / impression-weighted position.

| Family | Previous | Current |
|---|---:|---:|
| Home | 310 / 20,757 / 1.49% / 7.13 | 371 / 18,976 / 1.96% / 7.13 |
| Resize | 20 / 2,092 / 0.96% / 9.05 | 81 / 4,851 / 1.67% / 9.59 |
| Converter pairs | 1 / 157 / 0.64% / 44.54 | 12 / 1,401 / 0.86% / 19.61 |
| Tools | 24 / 2,173 / 1.10% / 23.89 | 601 / 11,217 / 5.36% / 12.17 |
| Guides | 14 / 1,409 / 0.99% / 21.32 | 68 / 5,549 / 1.23% / 14.20 |
| Information | 2 / 361 / 0.55% / 6.12 | 4 / 349 / 1.15% / 5.71 |
| Other/legacy | 0 / 105 / 0.00% / 12.50 | 0 / 63 / 0.00% / 9.84 |

## Query intent

Heuristic groups of returned query rows only; anonymized queries can be omitted.

| Intent | Previous | Current |
|---|---:|---:|
| Brand variants | 89 / 3,314 / 2.69% / 5.85 | 149 / 3,159 / 4.72% / 5.91 |
| Square image intent | 85 / 11,350 / 0.75% / 7.97 | 62 / 10,465 / 0.59% / 8.26 |
| Platform sizes/content | 4 / 401 / 1.00% / 19.82 | 38 / 1,428 / 2.66% / 14.41 |
| Upscaling | 6 / 287 / 2.09% / 48.23 | 173 / 2,736 / 6.32% / 15.36 |
| Other reported queries | 5 / 612 / 0.82% / 19.83 | 26 / 1,500 / 1.73% / 22.15 |
| Conversion | 0 / 117 / 0.00% / 49.32 | 32 / 1,358 / 2.36% / 18.20 |
| Sizes/calculator | 0 / 522 / 0.00% / 44.87 | 4 / 860 / 0.47% / 30.85 |
| Compression | 0 / 3 / 0.00% / 47.67 | 1 / 294 / 0.34% / 61.56 |
| Cropping | 0 / 1 / 0.00% / 8.00 | 0 / 11 / 0.00% / 17.45 |

## URL inspection sample

All eight sampled URLs are now submitted and indexed. Each has a matching Google-selected and declared canonical. `/converter/png-to-jpg` changed from discovered/not indexed on November 16 to indexed on November 19.

| URL | Last crawl UTC | Status |
|---|---|---|
| `/about` | 2026-11-18T00:09:13Z | Submitted and indexed |
| `/image-size-calculator` | 2026-11-28T04:48:17Z | Submitted and indexed |
| `/converter/png-to-jpg` | 2026-11-19T13:58:23Z | Submitted and indexed |
| `/cropper` | 2026-11-29T08:17:29Z | Submitted and indexed |
| `/guides/instagram-reels-stories-guide` | 2026-11-20T11:54:47Z | Submitted and indexed |
| `/` | 2026-11-29T22:52:32Z | Submitted and indexed |
| `/resize/linkedin` | 2026-11-18T08:56:15Z | Submitted and indexed |
| `/upscaler` | 2026-11-29T08:17:29Z | Submitted and indexed |

## Live SEO validation

The standard validator stopped on `/pixel-art-upscaler`: its title is 66 characters, above the 60-character limit. This is a new failure relative to the November 16 validation. The earlier `/converter/png-to-jpg` description was not reached in this run, so its current state is unconfirmed.

Previous direct inventory check on November 16 found 54 main sitemap pages, 25 image sitemap entries / 50 image locations, and 52 llms.txt links. The validator stopped before collecting a comparable full inventory today; no change is inferred. Search Console sitemap response is in `sitemaps.json`.

No Lighthouse or CrUX run was done. Field INP was not inferred from Lighthouse lab TBT. Raw Search Console responses and inspection results are saved in this folder.
