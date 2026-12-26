import { OutputExample } from "@/components/guides/output-example";
import { PlacementPlanner } from "@/components/guides/placement-planner";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { PlatformIcon } from "@/components/platform-icon";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ArticleSchema, BreadcrumbSchema } from "@/components/schema-scripts";
import { RelatedGuides } from "@/components/guides/related-guides";
import { SITE_URL as SITE } from "@/lib/constants";
const PATH = "/guides/instagram-feed-sizes-2027";
const TITLE = "Instagram Post Sizes 2027: Feed, Carousel & Profile";
const IG_FEED_FILES = [
  { src: "/examples/guides/ig-feed-source.webp", label: "Original 3:2", width: 900, height: 596, size: "136.6 KiB", alt: "Alhambra Partal pavilion arches reflected in calm water at 900 by 596 pixels" },
  { src: "/examples/guides/ig-feed-4x5.webp", label: "4:5 Portrait fit", width: 1080, height: 1350, size: "121.1 KiB", alt: "Same Alhambra pavilion fitted into a 1080 by 1350 Instagram portrait canvas with blurred padding" },
  { src: "/examples/guides/ig-feed-1x1.webp", label: "1:1 Square crop", width: 1080, height: 1080, size: "124.0 KiB", alt: "Centered 1080 by 1080 square crop of the Alhambra pavilion keeping the central arches" },
];
export const metadata = pageMetadata({ title: "Instagram Image Sizes 2027: Posts & Profiles", description: "Plan Instagram images for 2027 with square, portrait and Story working canvases. Check fit, crop and profile-grid previews before publishing.", path: PATH, image: "/og/og-instagram-feed-sizes-2027.png", article: true, publishedTime: "2026-10-09", modifiedTime: "2026-12-12" });
export default function InstagramGuide() {
 return <>
  <BreadcrumbSchema items={[{name:"Home",url:SITE},{name:"Guides",url:`${SITE}/guides`},{name:"Instagram photo sizes",url:`${SITE}${PATH}`}]} />
  <ArticleSchema title={TITLE} description="2027 planning guide. Compare Instagram feed, carousel and profile sizes with square, portrait and landscape canvases. See fit-versus-crop examples and check placement previews." url={`${SITE}${PATH}`} imageUrl={`${SITE}/og/og-instagram-feed-sizes-2027.png`} datePublished="2026-10-09" dateModified="2026-12-12" authorName="SevenOneLabs" authorUrl={`${SITE}/author/sevenonelabs`} />
  <article className="max-w-[680px] w-full mx-auto px-4 py-8 text-[var(--text-tertiary)] leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[var(--text-primary)] [&_h2]:mt-8 [&_h2]:mb-3 [&_a]:text-[var(--accent)] [&_a]:underline">
        <Link href="/guides" className="inline-flex min-h-11 items-center mb-4 text-base font-semibold text-[var(--accent)] hover:underline">&larr; All guides</Link>
   <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] mb-4"><PlatformIcon platform="instagram" />{" "}{TITLE}</h1>
   <p className="text-sm mb-5">Updated December 12, 2026. Working sizes checked October 9, 2026. By <Link href="/author/sevenonelabs">SevenOneLabs</Link>. We checked the presets against the exported images. Instagram Help restricted access, so we could not verify upload limits.</p>
   <p>A square file and its profile-grid preview can show different parts of a photo. Prepare the canvas you need, then check Instagram&apos;s actual preview before posting. Use the sizes below as starting points for your artwork.</p>
        <TableOfContents items={[
  {
    "id": "choose-a-working-canvas",
    "label": "Choose a working canvas",
    "level": 2
  },
  {
    "id": "fit-the-whole-photo-or-crop-the-edges",
    "label": "Fit the whole photo or crop the edges",
    "level": 2
  },
  {
    "id": "check-a-carousel-and-profile-preview",
    "label": "Check a carousel and profile preview",
    "level": 2
  },
  {
    "id": "export-once-from-the-original",
    "label": "Export once from the original",
    "level": 2
  },
  {
    "id": "plan-for-the-grid",
    "label": "Plan a consistent profile grid",
    "level": 2
  }
]} />
   <h2 id="choose-a-working-canvas">Choose a working canvas</h2>
   <ul className="list-disc pl-5 space-y-2"><li><Link href="/resize/instagram?preset=square#resizer">Square Post</Link>: 1080 x 1080, 1:1.</li><li><Link href="/resize/instagram?preset=portrait#resizer">Portrait Post</Link>: 1080 x 1350, 4:5. This preset does not define the maximum supported portrait ratio.</li><li><Link href="/resize/instagram?preset=landscape#resizer">Landscape Post</Link>: 1080 x 566, approximately 1.91:1.</li><li><Link href="/resize/instagram?preset=stories#resizer">Stories/Reels artwork</Link>: 1080 x 1920, 9:16. These are still images, not exported videos.</li><li><Link href="/resize/instagram?preset=profile#resizer">Profile Picture</Link>: 320 x 320 working canvas. Keep the subject central for a circular preview.</li></ul>
   <p className="mt-4">Open the <Link href="/resize/instagram">Instagram image resizer</Link> to use these presets directly. For current upload behavior, consult <a href="https://help.instagram.com/1631821640426723">Instagram&apos;s photo-resolution help</a> and the upload screen. Publishing methods can differ, so preview carousel and feed placement separately.</p>
   <h2 id="fit-the-whole-photo-or-crop-the-edges">Fit the whole photo or crop the edges</h2>
   <OutputExample files={IG_FEED_FILES}>
     Adapting a 3:2 landscape shot for Instagram. <strong>4:5 Portrait fit</strong> (1080 × 1350) keeps the full pavilion width with matching blur bands; <strong>1:1 Square crop</strong> (1080 × 1080) trims the outer side arches to fill the square grid cleanly.{" "}
     <Link href="/resize/instagram">Open Instagram resizer</Link>.
     <span className="mt-2 block text-xs text-[var(--text-tertiary)]">
       Photo: <a href="https://commons.wikimedia.org/wiki/File:Partal_pavilion_bassin_detail_1_edit.jpg">Partal pavilion, Alhambra</a> by Jebulon (CC0).
     </span>
   </OutputExample>
   <p>Choose Solid or Blur and leave Zoom at 100% to retain every edge. Extra padding makes the photo smaller inside the canvas. Crop fills the destination by trimming the source. A 600 x 400 image exported by the square maker becomes a 600 x 600 canvas; the <Link href="/cropper">source-pixel cropper</Link> instead exports only the selected source region.</p>
   <PlacementPlanner platform="instagram" />
      <h2 id="check-a-carousel-and-profile-preview">Check a carousel and profile preview</h2>
   <p>Prepare a consistent canvas for related carousel artwork and review every slide. Keep key text away from edges so you can adjust it when the visible preview changes. Use the <Link href="/guides/instagram-reels-stories-guide">Reels and Stories guide</Link> for vertical artwork and sample overlay checks.</p>
   <h2 id="export-once-from-the-original">Export once from the original</h2>
   <p>JPEG is useful for photographs; PNG retains sharp graphic edges and alpha. Instagram may process the upload again. Avoid repeated lossy exports and check that text remains readable after upload. Enlarging a small file adds pixels but cannot recover missing detail.</p>
   <h2 id="plan-for-the-grid">Plan a consistent profile grid</h2>
   <p>A feed post and its grid thumbnail can display different crops, so compose with a safe center instead of relying on the outer corners. Keep faces, titles and logos within the middle of the canvas and treat the edges as flexible margin. For a carousel, preview the first image separately because it represents the whole post in the feed; the later slides can carry more detail once someone swipes.</p>
   <p className="mt-3">Consistency helps a profile look intentional without making every post identical. Choose a small set of canvases, such as square for product shots and 4:5 for portraits, and keep a similar level of brightness and contrast across the row. If a brand adds text banners, keep the type size large enough to stay readable at grid scale and leave padding on all sides. Save an editable master and export a fresh file for each placement rather than re-uploading a screenshot of a previous post.</p>
   <RelatedGuides current="instagram-feed-sizes-2027" />
  </article>
 </>;
}
