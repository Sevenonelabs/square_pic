# SquarePic production

Production is this Next.js application on Vercel at https://www.squarepic.io.
The sibling `Phase_3 - Copy` Vite/Hostinger application is a legacy checkout.
Its FTP workflow is manual only and must not serve the production domain.
Apache `.htaccess` changes do not apply to Vercel.

`src/lib/constants.ts` supplies the application origin. If `SITE_URL` is set
in Vercel, use `https://www.squarepic.io` without a trailing slash. Vercel's
domain configuration should redirect apex and HTTP traffic to that origin.
Next also redirects apex requests for all paths to the www host.

## Release checks

```sh
npm ci
npx tsc --noEmit
npm run build
npm run check:seo -- --start-server --output seo-validation.json
```

The SEO checker requires Python 3. It validates both declared XML sitemaps,
every main-sitemap page, canonical URLs, title and description lengths,
social images and their dimensions, JSON-LD, and llms.txt links. The GitHub
SEO workflow runs it on pull requests and pushes to main. Configure the
`validate` check as required in branch protection if release gating is needed.

After a Vercel release, run:

```sh
npm run check:seo -- --base https://www.squarepic.io --output seo-validation.json
```

Check HTTP, apex, and www redirects for the home page and a nested page.
Open the site in a browser and confirm GA4 collection requests succeed with
no CSP violations. Vercel Analytics and Speed Insights endpoints return 404
under `next start`; verify those integrations on Vercel.

The CSP lives in `next.config.ts`. The Next application has no competing
HTML meta policy. Existing inline allowances are preserved for Next's
hydration and analytics setup. Google country domains must be listed
individually if another locale requires them. See
[Google's CSP guide](https://developers.google.com/tag-platform/security/guides/csp).

The image sitemap emits supported image-location tags only and XML-escapes
URLs. Titles and captions were removed according to
[Google's image sitemap documentation](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps).

## Search monitoring

The `gsc` CLI is authenticated with read-only Search Console access and defaults
to the verified `sc-domain:squarepic.io` property. Use that property explicitly
when collecting reports. The separate Google helper's OAuth token still needs
reauthentication; use `gsc` for this baseline.

The October 7 baseline, saved API responses, implemented changes, and release
checks are in [the GSC report](docs/gsc-2026-10-07/REPORT.md). The CLI uses Google
Application Default Credentials; refresh them with `gsc auth login --readonly`
if required. On this Windows machine, `.config/gcloud` is a junction to the
standard AppData gcloud configuration directory for SDK compatibility.

The [Discord continuation](docs/gsc-2026-10-07/DISCORD.md) records refreshed
query ownership, verified banner/splash specifications, and the measurement
baseline. The October 8 release and its production verification are recorded in
[the action-plan execution report](squarepic.io-audit/EXECUTION-REPORT.md).

Tool regressions require Python, Pillow, Playwright and Chromium. Set
`CHROME_PATH` if the bundled browser path differs:

```sh
python scripts/verify-tools.py http://localhost:3100 local
python scripts/verify-tools.py https://www.squarepic.io production
python scripts/verify-release.py https://www.squarepic.io production-final
python scripts/capture-layout.py https://www.squarepic.io production-final --repeat
python scripts/verify-editor-viewport.py https://www.squarepic.io editor-production
python scripts/verify-editor-actions.py https://www.squarepic.io editor-actions-production
```

The editor checks cover loaded square and vertical canvases, touch, rotation,
sharing recovery and native dialog focus in Chromium, Firefox and WebKit.
Set `BROWSER_ENGINE=firefox` or `BROWSER_ENGINE=webkit` to run the complete tool
regression suite in another engine. WebKit on Windows is a lab check; an actual
iPhone/Safari device pass remains separate.

`.vercelignore` excludes audit traces, local documentation and environment files
from deployment uploads. Configure production secrets through Vercel's environment
settings. The release source manifest records uncommitted file hashes alongside
the base commit because this release includes reviewed local changes.

Compare finalized 28-day periods before and after release. Record clicks,
impressions, CTR, and weighted average position for `/resize/`, converter
pairs, tools, guides, and information pages. Keep a separate dimensionless
query for site totals; query rows omit some anonymized traffic.

### Square image title tests and upscaler downloads

Release the square-size guide first. Use URL Inspection to confirm Google has
crawled `/guides/square-image-size` since release. Compare 14 full, finalized
days after that crawl with the 14 days before the release. In Search Console,
use Web search and the exact canonical page filter. Compare page totals and
the same exact query, `square size`, for clicks, impressions, CTR, and average
position. Release the homepage title change in `src/app/layout.tsx` after the
guide review. Repeat the comparison for the homepage using `square image`
and `make image square` with a fresh pre-release baseline.

Search Console baseline for November 16–29, 2026:

| Page or exact query | Clicks | Impressions | CTR | Avg. position |
| --- | ---: | ---: | ---: | ---: |
| Square-size guide | 4 | 2,142 | 0.19% | 8.06 |
| `square size` on the guide | 1 | 289 | 0.35% | 7.44 |
| `square image` on the homepage | 7 | 1,240 | 0.56% | 8.63 |
| `make image square` on the homepage | 5 | 510 | 0.98% | 7.29 |
| Upscaler | 673 | 4,858 | 13.85% | 7.05 |

For the same date ranges, use a GA4 session segment for `google / organic`
sessions that landed on `/upscaler`. Count sessions with at least one
`tool_download` on `/upscaler` and divide by all sessions in the segment for
the export rate. Report total download events separately to capture repeat
exports. The event also sends `tool_name=upscaler` for properties that expose
that parameter as a custom dimension. Use Search Console clicks as a separate
traffic count alongside those GA4 metrics.

The [October 8 page keyword report](docs/gsc-keywords-2026-10-08/REPORT.md)
maps all 50 sitemap pages to reviewed titles, H1s, descriptions and slug decisions.
It includes refreshed GSC evidence, before/after rendered copy and seven permanent
redirects for legacy URLs that returned 404. These copy and redirect changes are
verified locally and require a subsequent production release.

Group queries by intent, including making an image square, platform sizes,
format conversion, compression, cropping, and upscaling. Check a consistent
URL sample from each family with URL Inspection for indexing, Google-selected
canonicals, and last crawl dates. Sitemap submitted counts are not indexed
URL counts.

Re-audit immediately after release and compare search performance after
enough finalized data has accumulated. Review mobile and desktop CrUX LCP,
INP, and CLS separately from Lighthouse lab results. llms.txt is a navigation
aid for AI tools; do not treat it as a Google ranking requirement.
