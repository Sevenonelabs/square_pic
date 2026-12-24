# SquarePic monitoring — 14 December 2026

Production: https://www.squarepic.io. Search Console property explicitly verified as `sc-domain:squarepic.io`, permission `siteOwner`. Production source and live site were inspected read-only.

## Live SEO validation

Validation passed for all 60 main-sitemap pages, two XML sitemaps, 16 preview images, and 58 `llms.txt` links. Compared with December 7, the sitemap inventory moved from 68 to 60 pages, preview images from 23 to 16, and `llms.txt` links from 66 to 58. All checks in the validator passed, including metadata lengths, canonicals, social images, JSON-LD and absence of HowTo markup. This confirms a production change since the previous check; deployment timing was not established.

## Search performance

Finalized 28-day periods: October 17–November 13 and November 14–December 11. Latest data ends December 11.

| Metric | Previous | Current | Change |
|---|---:|---:|---:|
| Clicks | 539 | 4,108 | +662.2% |
| Impressions | 33,027 | 79,809 | +141.6% |
| CTR | 1.63% | 5.15% | +3.52 percentage points |
| Average position | 10.51 | 10.04 | -0.47 |

Clicks rose by more than six times and impressions more than doubled, while average position improved slightly. Tool pages contributed most of the reported clicks. The size of this increase warrants checking whether it persists in the next finalized period; this report does not infer a cause. Dimensioned page and query rows omit anonymized searches and are not expected to sum to dimensionless totals.

## Page families

Values: clicks / impressions / CTR / impression-weighted average position.

| Family | Previous | Current |
|---|---:|---:|
| Home | 346 / 20,804 / 1.66% / 6.85 | 608 / 26,532 / 2.29% / 7.31 |
| Resize | 33 / 2,979 / 1.11% / 8.62 | 170 / 9,786 / 1.74% / 11.06 |
| Converter pairs | 5 / 969 / 0.52% / 20.76 | 20 / 2,078 / 0.96% / 26.40 |
| Tools | 118 / 5,968 / 1.98% / 18.01 | 2,980 / 26,115 / 11.41% / 9.13 |
| Guides | 34 / 2,710 / 1.25% / 19.65 | 201 / 17,190 / 1.17% / 11.40 |
| Information | 5 / 374 / 1.34% / 6.21 | 9 / 396 / 2.27% / 5.70 |
| Other/legacy | 0 / 90 / 0.00% / 14.69 | 161 / 2,103 / 7.66% / 19.72 |

## Query intent

Heuristic groups of returned query rows.

| Intent | Previous | Current |
|---|---:|---:|
| Brand variants | 117 / 3,480 / 3.36% / 5.74 | 191 / 3,342 / 5.72% / 5.50 |
| Platform sizes/content | 10 / 634 / 1.58% / 14.37 | 52 / 3,341 / 1.56% / 14.39 |
| Square image intent | 66 / 10,972 / 0.60% / 7.74 | 121 / 15,230 / 0.79% / 7.97 |
| Upscaling | 32 / 892 / 3.59% / 31.88 | 1,217 / 7,203 / 16.90% / 9.08 |
| Conversion | 4 / 876 / 0.46% / 19.79 | 146 / 2,016 / 7.24% / 20.97 |
| Compression | 1 / 295 / 0.34% / 61.64 | 0 / 7 / 0.00% / 57.43 |
| Other reported queries | 10 / 942 / 1.06% / 22.43 | 117 / 2,901 / 4.03% / 20.79 |
| Sizes/calculator | 2 / 681 / 0.29% / 41.73 | 10 / 1,110 / 0.90% / 22.43 |
| Cropping | 0 / 5 / 0.00% / 13.60 | 0 / 25 / 0.00% / 21.12 |

## URL Inspection sample

All eight sampled URLs are submitted and indexed, with matching declared and Google-selected canonicals.

| URL | Coverage | Last crawl UTC |
|---|---|---|
| `/about` | Submitted and indexed | 2026-12-03T16:46:42Z |
| `/image-size-calculator` | Submitted and indexed | 2026-12-10T17:48:27Z |
| `/converter/png-to-jpg` | Submitted and indexed | 2026-12-11T16:51:49Z |
| `/cropper` | Submitted and indexed | 2026-12-13T07:47:17Z |
| `/guides/instagram-reels-stories-guide` | Submitted and indexed | 2026-12-05T03:11:44Z |
| `/` | Submitted and indexed | 2026-12-12T16:15:28Z |
| `/resize/linkedin` | Submitted and indexed | 2026-12-02T17:11:57Z |
| `/upscaler` | Submitted and indexed | 2026-12-13T23:21:54Z |

The PNG-to-JPG converter remains indexed after its November 19 indexing change. No sampled URL has a new indexing or canonical issue. Sitemap counts from GSC are submitted totals, not indexed URL totals; full response is preserved in `sitemaps.json`.

## Measurement limits

No new Lighthouse or CrUX run was performed. CrUX field INP was not inferred from Lighthouse lab TBT. The validator result, raw Search Console API responses, and inspection sample are retained in this folder. No source or production settings were changed.
