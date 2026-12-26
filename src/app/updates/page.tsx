import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon, ClockCounterClockwiseIcon, FlagIcon } from "@phosphor-icons/react/dist/ssr";
import { BreadcrumbSchema, JsonLd } from "@/components/schema-scripts";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/updates";
const TITLE = "Site Updates and Corrections";
const DESCRIPTION =
  "A dated log of new SquarePic tools, guide refreshes, testing notes and corrections, so visitors can see what changed and when.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

type Update = {
  date: string;
  displayDate: string;
  title: string;
  body: React.ReactNode;
};

const UPDATES: Update[] = [
  {
    date: "2026-12-24",
    displayDate: "December 24, 2026",
    title: "Editorial standards, updates log and cleaner browsing",
    body: (
      <>
        Published the <Link href="/editorial-standards">editorial standards</Link> and this updates log, and removed the
        timed bookmark prompt and third-party favorites badge so pages stay focused on the tools and guides.
      </>
    ),
  },
  {
    date: "2026-12-24",
    displayDate: "December 24, 2026",
    title: "Target-size compression guide and refreshed editor",
    body: (
      <>
        Added <Link href="/guides/how-to-compress-image-to-target-size">a guide to compressing an image to a target file size</Link>,
        covering the difference between quality and target-size modes, JPEG and WebP output, and checking the downloaded
        file. The square editor received refreshed SquarePic branding, clearer upload controls and new portrait fit and
        crop examples.
      </>
    ),
  },
  {
    date: "2026-12-12",
    displayDate: "December 12, 2026",
    title: "Guide consolidation and reproducible examples",
    body: (
      <>
        Consolidated overlapping size guides into the current set, added worked examples that reference the same sample
        images as the editor, and corrected image export issues found during testing. Each worked example shows the
        source dimensions, chosen settings and resulting output dimensions so the result can be reproduced.
      </>
    ),
  },
  {
    date: "2026-12-05",
    displayDate: "December 5, 2026",
    title: "Compression improvements",
    body: (
      <>
        Updated the <Link href="/compressor">image compressor</Link> with clearer target-size handling and result
        reporting. Manual ad placements were prepared for guides, the homepage and post-download tool pages, separate
        from the editing controls.
      </>
    ),
  },
  {
    date: "2026-12-01",
    displayDate: "December 1, 2026",
    title: "Homepage clarity and bookmark prompt",
    body: (
      <>
        Clarified the homepage title and introduction around fitting a photo into a square without cropping, and added
        an optional shortcut prompt for saving the site to bookmarks. No changes were made to how images are processed.
      </>
    ),
  },
  {
    date: "2026-11-28",
    displayDate: "November 28, 2026",
    title: "Seven new image tools and companion guides",
    body: (
      <>
        Added the <Link href="/photo-enhancer">photo enhancer</Link>, <Link href="/batch-upscaler">batch upscaler</Link>,{" "}
        <Link href="/sharpen-image">sharpen image</Link> tool, <Link href="/dpi-converter">300 DPI converter</Link>,{" "}
        <Link href="/4k-wallpaper-resizer">4K wallpaper resizer</Link>, <Link href="/pixel-art-upscaler">pixel art upscaler</Link>{" "}
        and <Link href="/image-to-svg">SVG vectorizer</Link>, each with a step-by-step guide. Pixel art scaling uses
        nearest-neighbour sampling and the vectorizer traces edges into SVG paths in the browser.
      </>
    ),
  },
  {
    date: "2026-10-21",
    displayDate: "October 21, 2026",
    title: "Expanded converter explanations",
    body: (
      <>
        Expanded each supported format-pair page with the practical trade-offs of that conversion, including
        transparency handling, quality settings and how to check the result. Unavailable exports were removed from the
        converter instead of producing a file with the wrong format.
      </>
    ),
  },
  {
    date: "2026-10-09",
    displayDate: "October 9, 2026",
    title: "2027 size planners and printable cheat sheets",
    body: (
      <>
        Published the <Link href="/guides/social-media-image-sizes-2027">social media image sizes guide</Link> with
        downloadable PDF cheat sheets and per-platform planning pages. The pages separate dimensions stated in platform
        documentation from SquarePic working canvases and link the sources that were checked.
      </>
    ),
  },
  {
    date: "2026-10-08",
    displayDate: "October 8, 2026",
    title: "Tool reliability fixes",
    body: (
      <>
        Fixed export reliability issues found in testing, including crop coordinates, unsupported converter outputs and
        compressor settings. Corrections are reflected on the affected tool pages and the{" "}
        <Link href="/converter#benchmark">format benchmark</Link>.
      </>
    ),
  },
];

const link = "text-[var(--accent)] underline";
const heading = "text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";

export default function UpdatesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Updates", url: `${SITE_URL}${PATH}` },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: TITLE,
          description: DESCRIPTION,
          url: `${SITE_URL}${PATH}`,
          dateModified: UPDATES[0].date,
          isPartOf: { "@type": "WebSite", name: "SquarePic", url: SITE_URL },
        }}
      />
      <article className="max-w-[680px] w-full mx-auto px-4 py-10 text-base text-[var(--text-tertiary)] leading-relaxed [&_a]:text-[var(--accent)] [&_a]:underline">
        <Link href="/about" className={`inline-flex min-h-11 items-center gap-1.5 ${link} !no-underline hover:!underline`}>
          <ArrowLeftIcon size={15} aria-hidden="true" />
          About SquarePic
        </Link>
        <div className="mt-2 mb-4 flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <ClockCounterClockwiseIcon size={20} aria-hidden="true" />
          </span>
          <h1 className="m-0 text-3xl text-[var(--text-primary)] font-extrabold tracking-tight">
            Site updates and corrections
          </h1>
        </div>
        <p className="mb-6">
          This log records meaningful changes to SquarePic tools, guides and specifications. For how tools and guides
          are checked before publishing, read the <Link href="/editorial-standards">editorial standards</Link>.
        </p>

        <ol className="space-y-8 list-none p-0 m-0">
          {UPDATES.map((update) => (
            <li key={update.date} className="border-l-2 border-[var(--border)] pl-4">
              <time
                dateTime={update.date}
                className="block text-sm font-semibold uppercase tracking-wide text-[var(--accent)]"
              >
                {update.displayDate}
              </time>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mt-1 mb-2">{update.title}</h2>
              <p className="m-0">{update.body}</p>
            </li>
          ))}
        </ol>

        <h2 className={`${heading} flex items-center gap-2`}>
          <FlagIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
          Report a correction
        </h2>
        <p>
          Found a size that changed or a result that does not match? Send the page URL, browser and expected result
          through the <Link href="/support#contact-form">support contact form</Link>. Confirmed corrections are applied
          to the page and its review date, and larger changes are added to this log.
        </p>
      </article>
    </>
  );
}
