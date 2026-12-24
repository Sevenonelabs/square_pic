# SquarePic production

[SquarePic](https://www.squarepic.io) runs on our VPS. Deploy through
[Coolify deployment logs](https://coolify.dynamitedocs.com/project/ezwp2owsw6rhsrf76rrnposo/environment/e4k6ccpwmvki5tnrbipmhlnh/application/7wcmpgzlvnpxly1htsilfjhp/deployment)
under **SquarePic → production → SquarePic** on server `localhost`.
Coolify builds `Sevenonelabs/square_pic` from `codex/squarepic-vps`.
Push only that branch for a VPS release. Pushing `master` can trigger a
separate Vercel build. Do not use the Vercel CLI or the legacy Hostinger
FTP workflow for production.

Manage secrets in the application's **Environment Variables** in Coolify.
If set, `SITE_URL` must be `https://www.squarepic.io` without a trailing slash.
Keep both domains routed to the VPS. HTTP and apex requests should redirect
to HTTPS on `www.squarepic.io` while preserving the path.

## Release checks

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm check:seo --start-server --output seo-validation.json
```

The SEO checker requires Python 3. It validates both declared XML sitemaps,
every main-sitemap page, canonical URLs, title and description lengths,
social images and their dimensions, JSON-LD, and llms.txt links. The GitHub
SEO workflow runs it on pull requests and pushes to `master`. Configure the
`validate` check as required in branch protection if release gating is needed.

## Deploy through Coolify

Commit the intended changes on local `master` and confirm the working tree
is clean. Review the commits going into production before merging. Stop if
a command fails or the branch contains unrelated changes.

```sh
git fetch origin
git log --oneline origin/codex/squarepic-vps..master
git switch codex/squarepic-vps
git merge --ff-only origin/codex/squarepic-vps
git merge --no-edit master
git diff --stat master HEAD
```

Preserve the VPS branch's `Dockerfile`, `.dockerignore`, and conditional
standalone output in `next.config.ts`. The Dockerfile builds with
`STANDALONE_BUILD=1` and checks the homepage on container port 3000.
Review any other differences before pushing.

```sh
git rev-parse HEAD
git push origin codex/squarepic-vps
git switch master
```

1. Save the SHA printed above. In Coolify, check **Deployment Logs** for
   that SHA. If no deployment is queued, running or successful for it,
   click **Redeploy** once.
2. Confirm the import log shows the expected branch and SHA. Wait for the
   new container to pass its health check and for **Rolling update completed**.
3. Verify the public site below. Report the deployed SHA and Coolify log link.
   If the build fails, inspect the logs and confirm which version is serving
   traffic. If a live regression requires rollback, use **Rollback** to select
   the previous known-good image if available, then repeat the live checks.

## Verify production

Check a page or asset specific to the release on https://www.squarepic.io.
Run the live SEO checks after the traffic switch.

```sh
pnpm check:seo --base https://www.squarepic.io --output seo-validation.json
```

Check HTTP, apex, and www redirects for the home page and a nested page.
Open the site in a browser and confirm GA4 collection requests succeed with
no CSP violations.

The CSP lives in `next.config.ts`. The Next application has no competing
HTML meta policy. Existing inline allowances are preserved for Next's
hydration and analytics setup. Google country domains must be listed
individually if another locale requires them. See
[Google's CSP guide](https://developers.google.com/tag-platform/security/guides/csp).

The image sitemap emits supported image-location tags only and XML-escapes
URLs. Titles and captions were removed according to
[Google's image sitemap documentation](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps).

## Guide ads

AdSense is off by default. To enable placements, set `ADSENSE_PUBLISHER_ID`
to your `ca-pub-…` ID and `ADSENSE_GUIDE_SLOT_ID` to the numeric ID of a
responsive display ad unit in Coolify's **Environment Variables**, then redeploy. Optionally set
`ADSENSE_HOME_SLOT_ID` to a separate unit for the homepage; it falls back to
the guide slot when unset.

Optionally set `ADSENSE_EXPORT_SLOT_ID` for the post-download placement on
tool pages and `ADSENSE_RAIL_SLOT_ID` for the sticky guide rail; both fall back
to the guide slot when unset.

The AdSense loader is no longer in `<head>`. It is injected on demand by
`src/lib/adsense-client.ts` only after a visitor allows ads, and only on pages
with a mounted placement. `src/components/ads/ad-consent-banner.tsx` gates ads
for EEA, UK and Swiss visitors (estimated by timezone): they must accept ad
cookies before any ad request, and choosing "Continue without ads" leaves ads
off. The choice is stored under `squarepic-ad-consent` and can be changed from
the privacy page. The loader also carries `data-npa-on-unknown-consent`.

Manual placements are: guide in-article units and the sticky guide rail (shown
when a guide has at least three sections), the homepage banner, and the
post-download unit on tool pages. Keep Auto ads off in AdSense so the site uses
only these manual placements. Before enabling ads, still configure a message in
AdSense Privacy & messaging so Google's certified CMP handles the EEA/UK/CH
consent record alongside the site banner. See
[display ad setup](https://support.google.com/adsense/answer/9274025)
and [Google's consent requirements](https://support.google.com/adsense/answer/13554116).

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

Compare finalized 28-day periods before and after release. Record clicks,
impressions, CTR, and weighted average position for `/resize/`, converter
pairs, tools, guides, and information pages. Keep a separate dimensionless
query for site totals; query rows omit some anonymized traffic.

### Square image title tests and upscaler downloads

Use URL Inspection to confirm Google has crawled `/guides/square-image-size`
and the homepage since their title changes. For each page, compare 14 full,
finalized days after that crawl with the 14 days before its release. In Search
Console, use Web search and the exact canonical page filter. Compare page totals
and the exact query `square size` for the guide, and `square image` and
`make image square` for the homepage. Track clicks, impressions, CTR, and
average position.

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
