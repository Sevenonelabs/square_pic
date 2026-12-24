# SquarePic monitoring — 7 December 2026

Production origin: https://www.squarepic.io. Search Console property explicitly verified as `sc-domain:squarepic.io`, permission `siteOwner`. Source and production were inspected read-only.

## Production validation

The live validator passed: 68 sitemap pages, two valid XML sitemaps, 23 distinct preview images, and 66 `llms.txt` links. The November 30 failure on `/pixel-art-upscaler` (66-character title) no longer occurs. Compared with the November 16 inventory, the main sitemap grew from 54 to 68 pages, preview images from 22 to 23, and llms links from 52 to 66. The validator also checks page canonicals, social metadata/images, JSON-LD and HowTo removal.

## Search performance

Finalized 28-day periods: October 10–November 6 and November 7–December 4. Search Analytics data has several days of reporting lag; November 7–December 4 is the latest complete period available.

| Metric | Previous | Current | Change |
|---|---:|---:|---:|
| Clicks | 420 | 2,447 | +482.6% |
| Impressions | 27,843 | 59,745 | +114.6% |
| CTR | 1.51% | 4.10% | +2.59 percentage points |
| Average position | 10.16 | 10.34 | +0.18 |

Clicks and impressions rose sharply, led by tools, guides, resize pages and converter pairs. Average position moved slightly lower (higher number). The magnitude merits a follow-up check next period; these aggregate changes do not establish cause. Page and query dimensions omit anonymized traffic and do not sum to dimensionless site totals.

## Page families

Values are clicks / impressions / CTR / impression-weighted average position.

| Family | Previous | Current |
|---|---:|---:|
| Home | 330 / 20,499 / 1.61% / 6.97 | 449 / 21,974 / 2.04% / 7.32 |
| Resize | 24 / 2,523 / 0.95% / 8.76 | 121 / 6,992 / 1.73% / 10.84 |
| Converter pairs | 5 / 252 / 1.98% / 48.70 | 8 / 1,845 / 0.43% / 20.84 |
| Tools | 37 / 3,089 / 1.20% / 21.75 | 1,661 / 19,586 / 8.48% / 10.56 |
| Guides | 23 / 1,939 / 1.19% / 20.85 | 165 / 10,243 / 1.61% / 12.77 |
| Information | 3 / 408 / 0.74% / 6.05 | 5 / 359 / 1.39% / 5.47 |
| Other/legacy | 0 / 100 / 0.00% / 12.68 | 53 / 775 / 6.84% / 23.08 |

## Query intent

Heuristic clusters of returned query rows only.

| Intent | Previous | Current |
|---|---:|---:|
| Brand variants | 101 / 3,337 / 3.03% / 5.77 | 155 / 3,193 / 4.85% / 5.83 |
| Square image intent | 73 / 10,973 / 0.67% / 7.88 | 89 / 12,620 / 0.71% / 8.13 |
| Platform sizes/content | 7 / 488 / 1.43% / 16.24 | 48 / 2,235 / 2.15% / 14.73 |
| Conversion | 4 / 192 / 2.08% / 53.53 | 69 / 1,781 / 3.87% / 17.37 |
| Upscaling | 7 / 416 / 1.68% / 47.55 | 624 / 4,889 / 12.76% / 11.35 |
| Compression | 1 / 41 / 2.44% / 73.80 | 0 / 256 / 0.00% / 59.61 |
| Other reported queries | 6 / 710 / 0.85% / 20.85 | 62 / 2,248 / 2.76% / 22.27 |
| Sizes/calculator | 1 / 563 / 0.18% / 45.82 | 8 / 1,094 / 0.73% / 24.98 |
| Cropping | 0 / 1 / 0.00% / 8.00 | 0 / 20 / 0.00% / 23.90 |

## URL Inspection sample

All eight fixed sample URLs are submitted and indexed. Google-selected canonicals match declared canonicals.

| URL | Coverage | Last crawl (UTC) | Canonical match |
|---|---|---|---|
| `/about` | Submitted and indexed | 2026-12-03T16:46:42Z | Yes |
| `/image-size-calculator` | Submitted and indexed | 2026-11-28T04:48:17Z | Yes |
| `/converter/png-to-jpg` | Submitted and indexed | 2026-11-19T13:58:23Z | Yes |
| `/cropper` | Submitted and indexed | 2026-12-02T16:47:16Z | Yes |
| `/guides/instagram-reels-stories-guide` | Submitted and indexed | 2026-12-05T03:11:44Z | Yes |
| `/` | Submitted and indexed | 2026-12-06T16:08:56Z | Yes |
| `/resize/linkedin` | Submitted and indexed | 2026-12-02T17:11:57Z | Yes |
| `/upscaler` | Submitted and indexed | 2026-12-06T06:04:46Z | Yes |

## Limits

No new Lighthouse or CrUX measurements were taken. CrUX field INP was not inferred from Lighthouse lab TBT. The earlier noted PNG-to-JPG description exceeded the validator limit on November 30, but this run passed it. Raw API responses and validation JSON are stored here.
