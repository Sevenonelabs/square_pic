import { OutputExample } from "@/components/guides/output-example";
import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import { PlatformIcon } from "@/components/platform-icon";
import { ArticleSchema, BreadcrumbSchema } from "@/components/schema-scripts";
import { PlacementPlanner } from "@/components/guides/placement-planner";
import { PlatformReference } from "@/components/guides/platform-reference";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ShareButtons } from "@/components/guides/share-buttons";
import reference from "@/data/social-image-reference.json";
import { SITE_URL } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";
import socialGuides from "@/data/guide-editions-2027.json";

const slug = "youtube-banner-thumbnail-sizes";
const year = 2027;
const YOUTUBE_FILES = [
  { src: "/examples/guides/yt-banner-source.webp", label: "Original 3:2", width: 900, height: 600, size: "141.0 KiB", alt: "Close-up black-and-white photo of hands playing an acoustic resonator guitar at 900 by 600 pixels" },
  { src: "/examples/guides/yt-banner-thumb.webp", label: "16:9 Crop (1280 × 720)", width: 1280, height: 720, size: "148.5 KiB", alt: "Same guitar photo cropped to fill a 16:9 YouTube thumbnail canvas at 1280 by 720 pixels" },
  { src: "/examples/guides/yt-banner-art.webp", label: "16:9 Blur fit (1280 × 720)", width: 1280, height: 720, size: "134.3 KiB", alt: "Same guitar photo fitted inside a 16:9 canvas with blurred side bands preserving the full neck and body" },
];
const previewImage = socialGuides["youtube-banner-thumbnail-sizes"].image;
export function youtubeGuideMetadata() {
  return pageMetadata({ title: `YouTube Banner & Thumbnail Sizes ${year}`, description: `YouTube image sizes for ${year}. Check current thumbnail and banner recommendations, safe areas and upload limits against YouTube Help.`, path: `/guides/${slug}-${year}`, image: previewImage, article: true, publishedTime: reference.updated, modifiedTime: "2026-12-12" });
}

export function YouTubeGuide() {
  const title = `YouTube Banner & Thumbnail Sizes ${year}: Channel Art`;
  const path = `/guides/${slug}-${year}`;
  const link = "text-[var(--accent)] underline";
  return <>
    <BreadcrumbSchema items={[{ name: "Home", url: SITE_URL }, { name: "Guides", url: `${SITE_URL}/guides` }, { name: title, url: `${SITE_URL}${path}` }]} />
    <ArticleSchema title={title} description="YouTube thumbnail and banner dimensions, safe areas and upload limits with official sources." url={`${SITE_URL}${path}`} imageUrl={`${SITE_URL}${previewImage}`} datePublished={reference.updated} dateModified="2026-12-12" authorName="SevenOneLabs" authorUrl={`${SITE_URL}/author/sevenonelabs`} />
    <article className="max-w-[800px] w-full mx-auto px-4 py-8 text-[var(--text-secondary)] leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[var(--text-primary)] [&_h2]:mt-8 [&_h2]:mb-3">
      <Link href="/guides" className={`${link} inline-flex min-h-11 items-center gap-1.5 mb-4 no-underline hover:underline`}>
        <ArrowLeftIcon size={15} aria-hidden="true" />
        All guides
      </Link>
      <h1 className="text-3xl font-extrabold text-[var(--text-primary)] mb-4"><PlatformIcon platform="youtube" className="mr-2 size-[0.95em] align-[-0.1em]" />{title}</h1>
      <p>Updated <time dateTime="2026-12-12">December 12, 2026</time> · By <Link href="/author/sevenonelabs" className={link}>SevenOneLabs</Link></p>
      <p>Use a different export for your channel banner and each video thumbnail. YouTube&apos;s current thumbnail recommendation is larger than the older 1280 x 720 preset still found in many guides.</p>
      <h2>YouTube image sizes at a glance</h2>
      <PlatformReference platform={reference.platforms.find((platform) => platform.id === "youtube")!} />
      <PlacementPlanner platform="youtube" />
      <h2>Channel banner and safe area</h2>
      <p>Prepare a 2560 x 1440 banner. YouTube allows a minimum 2048 x 1152 upload and a file up to 6 MB. At that minimum size, the safe area for text and logos is 1235 x 338. Scaling that area to a 2560-pixel canvas gives approximately 1544 x 423, but the uploader preview is the final check. The safe area is part of the banner, not a separate cover image.</p>
      <p className="mt-3">Keep your channel name and logo centered. Use the outer area for background artwork because phones, desktop windows and TVs show different crops. Check every device preview before saving.</p>
      <OutputExample files={YOUTUBE_FILES}>
        Fitting a 3:2 photo to YouTube&apos;s 16:9 aspect ratio. <strong>16:9 Crop</strong> fills a video thumbnail cleanly edge to edge; <strong>16:9 Blur fit</strong> retains the full original height when you want extra breathing room along the sides.{" "}
        <Link href="/resize/youtube" className={link}>Open YouTube resizer</Link>.
        <span className="mt-2 block text-xs text-[var(--text-tertiary)]">
          Photo: <a href="https://commons.wikimedia.org/wiki/File:Man_playing_an_acoustic_brazilian_guitar_(Viol%C3%A3o)_on_Marco_Zero_Square,_Refice,_Pernambuco,_Brazil.jpg" className="underline hover:text-[var(--accent)]">Acoustic guitar, Marco Zero Square</a> by Wilfredo Rodríguez (CC0).
        </span>
      </OutputExample>
      <h2>Video thumbnails and upload limits</h2>
      <p>YouTube Help recommends 3840 x 2160 for video thumbnails at 16:9. The minimum width is 640 pixels. JPG and PNG are listed formats. Current limits depend on the upload device: mobile video thumbnails must be under 2 MB, while desktop video, Shorts and podcast thumbnails have a 50 MB limit. Mobile podcast thumbnails have a 10 MB limit.</p>
      <p className="mt-3">Keep the subject and headline readable at a small preview size. The 1280 x 720 editor preset remains a smaller working export; choose custom dimensions to follow the current recommendation. A larger canvas cannot recover detail missing from the original photo.</p>
      <h2>Profile picture and Shorts</h2>
      <p>The channel-branding article says a profile picture renders at 98 x 98 pixels and should be no larger than 15 MB. An 800 x 800 square is a working canvas, not a published minimum. Center the face or logo for the circular crop.</p>
      <p className="mt-3">YouTube&apos;s thumbnail article lists 2160 x 3840 at 9:16 for Shorts artwork. Cover controls and visible crops vary by publishing flow and device. Check YouTube Studio&apos;s current options for your account before preparing a separate cover.</p>
      <h2>Make thumbnail text readable at small sizes</h2>
      <p>Thumbnails usually appear much smaller than the 3840 x 2160 recommendation suggests. A face, a product and two or three large words are easier to recognize in a crowded sidebar than a detailed scene with tiny labels. Use bold shapes with clear separation between text and background, and avoid placing important elements near the bottom-right corner where the duration badge can cover them.</p>
      <p className="mt-3">Export a thumbnail from the original photo rather than from the finished video preview if possible. A video player overlay or an earlier compression pass can add blur before you start. Compare the result at a small preview size on desktop and mobile, and check the file size limit for the device you use to upload. The <Link href="/guides/how-to-compress-image-to-target-size" className="underline">file-size compression guide</Link> explains how to meet a cap without changing dimensions unless necessary.</p>
      <h2>Keep separate masters for channel art</h2>
      <p>Store the banner, profile picture and thumbnail sources separately. A banner often works best as a wide background with a centered logo, while a thumbnail is a close-up with a clear subject. If you later change your channel name or style, edit the master files and export each placement again. Keep a full-resolution copy outside the upload folder so you are not forced to start from a platform-compressed version.</p>
      <h2>Prepare and check your export</h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li>Open the <Link href="/resize/youtube" className={link}>YouTube image resizer</Link> and choose the intended placement.</li>
        <li>Set custom width and height if you need dimensions beyond the preset.</li>
        <li>Use fit with padding to retain the whole image, or crop to fill the frame.</li>
        <li>Export a supported format, then check the file size and the actual upload preview.</li>
      </ol>
      <ShareButtons path={path} title={title} />
      <RelatedGuides current={`${slug}-${year}`} />
    </article>
  </>;
}
