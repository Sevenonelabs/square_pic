import { OutputExample } from "@/components/guides/output-example";
import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenTextIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react/dist/ssr";
import { CheatSheetPreview } from "@/components/guides/cheat-sheet-preview";
import { ArticleSchema, BreadcrumbSchema, JsonLd } from "@/components/schema-scripts";
import { ShareButtons } from "@/components/guides/share-buttons";
import { PlacementPlanner } from "@/components/guides/placement-planner";
import { PlatformReference } from "@/components/guides/platform-reference";
import { PlatformIcon } from "@/components/platform-icon";
import reference from "@/data/social-image-reference.json";
import { SITE_URL } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";
import socialGuides from "@/data/guide-editions-2027.json";
import { GUIDES } from "@/data/guides";

const year = 2027;
const previewImage = socialGuides["social-media-image-sizes"].image;
const SOCIAL_RATIO_FILES = [
  { src: "/examples/guides/social-bridge-16x9.webp", label: "16:9 Landscape (960 × 540)", width: 960, height: 540, size: "68.2 KiB", alt: "Cable-stayed Aare bridge cropped to 16:9 landscape for banners and thumbnails" },
  { src: "/examples/guides/social-bridge-1x1.webp", label: "1:1 Square fit (720 × 720)", width: 720, height: 720, size: "54.3 KiB", alt: "Same bridge fitted inside a 1:1 square with solid light top and bottom bands" },
  { src: "/examples/guides/social-bridge-9x16.webp", label: "9:16 Vertical fit (540 × 960)", width: 540, height: 960, size: "39.4 KiB", alt: "Same bridge fitted into a 9:16 vertical Story frame with blurred background fill" },
];

export function socialGuideMetadata() {
  return pageMetadata({
    title: `Social Media Image Sizes ${year}: PDF Cheat Sheet`,
    description: `Social media image sizes for ${year} across 13 platforms. Compare source-checked dimensions and working canvases. Download the free PDF cheat sheet.`,
    path: `/guides/social-media-image-sizes-${year}`,
    image: previewImage, article: true, modifiedTime: "2026-12-12",
    publishedTime: reference.updated,
  });
}

export function SocialMediaGuide() {
  const title = `Social Media Image Sizes ${year}: Free PDF Cheat Sheet`;
  const path = `/guides/social-media-image-sizes-${year}`;
  const link = "text-[var(--accent)] underline";
  const spokes = GUIDES.filter((guide) => guide.path !== path && (guide.path.endsWith(`-${year}`) || guide.path === "/guides/instagram-reels-stories-guide"));
  return <>
    <BreadcrumbSchema items={[{ name: "Home", url: SITE_URL }, { name: "Guides", url: `${SITE_URL}/guides` }, { name: `Social media image sizes ${year}`, url: `${SITE_URL}${path}` }]} />
    <ArticleSchema title={title} description={`Image dimensions for 13 platforms with official source links and a downloadable ${year} PDF.`} url={`${SITE_URL}${path}`} imageUrl={`${SITE_URL}${previewImage}`} datePublished={reference.updated} dateModified="2026-12-12" authorName="SevenOneLabs" authorUrl={`${SITE_URL}/author/sevenonelabs`} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: `Social media image size guides ${year}`, itemListElement: spokes.map((guide, index) => ({ "@type": "ListItem", position: index + 1, name: guide.title, url: `${SITE_URL}${guide.path}` })) }} />
    <article id="top" className="max-w-[880px] w-full mx-auto px-4 py-8">
      <Link href="/guides" className={`${link} inline-flex min-h-11 items-center gap-1.5 mb-4 no-underline hover:underline`}>
        <ArrowLeftIcon size={15} aria-hidden="true" />
        All guides
      </Link>
      <h1 className="text-[clamp(1.8rem,4vw,2.5rem)] font-extrabold tracking-tight mb-3">{title}</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-5">Published October 9, 2026 · Updated <time dateTime="2026-12-12">December 12, 2026</time> · By <Link href="/author/sevenonelabs" className={link}>SevenOneLabs</Link></p>
      <p className="text-base text-[var(--text-secondary)] leading-relaxed">Compare post, profile and banner sizes across 13 social platforms. Each row says whether it comes from platform documentation or is a SquarePic working canvas. All dimensions are in pixels, width first.</p>
      <CheatSheetPreview year={year} />
      <section aria-labelledby="review-heading" className="mb-8">
        <h2 id="review-heading" className="flex items-center gap-2 text-xl font-bold mb-3">
          <ShieldCheckIcon size={20} className="text-[var(--accent)]" aria-hidden="true" />
          How we checked the sizes
        </h2>
        <p className="text-base leading-relaxed text-[var(--text-secondary)]">We compared dimensions with the official help and business documentation linked under each platform on October 9, 2026. A recommendation is a suggested upload size; a minimum is a lower bound. Ad specifications apply to the named ad placement. Working canvases are useful export sizes, not platform requirements. Instagram and Facebook Help restricted access during this check, so those rows remain labeled as working canvases.</p>
        <p className="text-base leading-relaxed text-[var(--text-secondary)] mt-3">For 2027 campaigns, retain your original artwork and make separate exports for each placement. Start with the sizes below, then recheck the platform source when scheduling a campaign. This edition does not predict unannounced 2027 changes.</p>
      </section>
      <PlacementPlanner />
      <OutputExample files={SOCIAL_RATIO_FILES}>
        One 3:2 master photograph exported for three common placement families: <strong>16:9</strong> horizontal banner/thumbnail, <strong>1:1</strong> square feed post, and <strong>9:16</strong> vertical Story canvas. Keep a clean master so every placement gets its own intentional crop or fit.
        <span className="mt-2 block text-xs text-[var(--text-tertiary)]">
          Photo: <a href="https://commons.wikimedia.org/wiki/File:A5_Aarebruecke.jpg" className="underline hover:text-[var(--accent)]">A5 Aarebruecke</a> by Ikiwaner (CC BY-SA 3.0).
        </span>
      </OutputExample>
      <nav aria-label="Jump to platform" className="flex flex-wrap gap-2 mb-8">
        {reference.platforms.map((platform) => (
          <a
            key={platform.id}
            href={`#${platform.id}`}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-sm font-medium text-[var(--text-secondary)] no-underline transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <PlatformIcon platform={platform.id} className="size-4 shrink-0" />
            {platform.name}
          </a>
        ))}
      </nav>
      {reference.platforms.map((platform) => <section key={platform.id} id={platform.id} className="mb-10 scroll-mt-20">
        <h2 className="flex items-center gap-2 text-2xl font-bold mb-2"><PlatformIcon platform={platform.id} size={24} /> {platform.name} image sizes</h2>
        <PlatformReference platform={platform} />
        <div className="flex flex-wrap gap-4">
          <Link href={`/resize/${platform.tool}`} className={`${link} inline-flex min-h-11 items-center gap-1.5`}>
            <PlatformIcon platform={platform.id} className="size-4 shrink-0" />
            Resize for {platform.name}
            <ArrowRightIcon size={14} aria-hidden="true" />
          </Link>
          {"guide" in platform && <Link href={`/guides/${platform.guide}-${year}`} className={`${link} inline-flex min-h-11 items-center gap-1.5`}>
            <BookOpenTextIcon size={16} aria-hidden="true" />
            Full {platform.name} guide for {year}
          </Link>}
        </div>
        {platform.id === "instagram" && <p className="text-base text-[var(--text-secondary)] mt-3">For vertical artwork, follow the <Link href="/guides/instagram-reels-stories-guide" className={link}>Instagram Reels and Stories dimensions guide</Link> to check the 9:16 canvas and overlay previews.</p>}
      </section>)}
      <section aria-labelledby="prepare-photo-heading" className="mb-8">
        <h2 id="prepare-photo-heading" className="text-xl font-bold mb-3">Prepare your photo for the chosen size</h2>
        <p className="text-base text-[var(--text-secondary)] leading-relaxed">For a 1:1 placement, use the <Link href="/guides/square-image-size" className={link}>square image size guide</Link> to calculate the output edge and crop loss. Follow <Link href="/guides/make-image-square-without-cropping" className={link}>how to make a photo square without cropping</Link> when the whole subject needs to remain visible.</p>
        <p className="text-base text-[var(--text-secondary)] leading-relaxed mt-3">If the source is smaller than the intended export, read <Link href="/guides/how-to-enlarge-a-photo" className={link}>how to enlarge a photo</Link> before increasing its dimensions. Extra pixels do not restore missing detail. Use the <Link href="/image-size-calculator" className={link}>image size calculator</Link> to compare aspect ratios before choosing a preset.</p>
      </section>
      <section className="border-t border-[var(--border)] pt-6 mb-8">
        <h2 className="flex items-center gap-2 text-xl font-bold mb-3">
          <CheckCircleIcon size={20} className="text-[var(--accent)]" aria-hidden="true" />
          Before you publish
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-base text-[var(--text-secondary)]">
          <li>Preview on desktop and mobile. A correctly sized upload can still be cropped.</li>
          <li>Keep text and faces away from edges, profile-photo overlaps and app controls.</li>
          <li>Use JPEG for photos or PNG for sharp text when the destination accepts it. Check each placement&apos;s file-size limit.</li>
          <li>Some editor presets are working sizes. Use custom dimensions when the source lists a different upload recommendation.</li>
        </ul>
      </section>
      <ShareButtons path={path} title={title} />
    </article>
  </>;
}
