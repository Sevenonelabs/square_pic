import { OutputExample } from "@/components/guides/output-example";
import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import { PlatformIcon } from "@/components/platform-icon";
import { ArticleSchema, BreadcrumbSchema } from "@/components/schema-scripts";
import { PlacementPlanner } from "@/components/guides/placement-planner";
import { PlatformReference } from "@/components/guides/platform-reference";
import { RelatedGuides } from "@/components/guides/related-guides";
import reference from "@/data/social-image-reference.json";
import { SITE_URL } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";
import socialGuides from "@/data/guide-editions-2027.json";

const PLANNING = {
  facebook: {
    sections: [
      { title: "Check a cover with two crops", text: "Start with a 1600 × 900 team photo. A centered 851 × 315 cover keeps about 592 of the original rows, trimming about 154 at each edge. If the tallest person’s hair begins 100 pixels from the top, that crop cuts it off. Fit the photo against a solid background or choose a wider shot." },
      { title: "Choose the placement before resizing", text: "A Page cover, a feed post, an event image and a Story are separate placements. The table gives working canvases for the most common exports. Facebook Help required sign-in during this review, so we have not confirmed current upload minimums or file-size limits. Open the linked documentation and check the uploader for your Page before preparing a campaign." },
      { title: "Prepare a cover that survives mobile crops", text: "Start with a wide composition. Keep the logo, face and short headline near the center, with background space around them. Preview the cover with the profile picture visible, then inspect it on a phone. Do not assume that the full exported rectangle will appear on every screen." },
      { title: "Create separate feed and Story exports", text: "Use the square canvas for a square feed composition and the vertical 9:16 canvas for Story artwork. Reposition text and faces for each version. Stretching the same image into a different ratio distorts the subject. Use fit with padding to retain the whole photo, or crop deliberately when the edges can be removed." },
      { title: "Check ads in Ads Manager", text: "Organic-post canvases do not establish ad requirements. Select the exact ad placement in Ads Manager, check its current specifications and inspect every generated preview. Keep an editable original so a different crop or placement can be exported without rebuilding the design." },
      { title: "Reuse one cover composition on several screens", text: "A Page cover can appear as a wide strip on a desktop and a much shorter crop on a phone. Design the central area first, then add background detail for the wider view. If text becomes tiny on mobile or disappears behind the profile picture, make a second export with fewer words rather than squeezing a longer headline into the source." },
      { title: "Keep a clean master for future cover changes", text: "Save the layered or full-resolution source before exporting. When a campaign ends, you can replace the message while keeping the same framing, colors and subject position. Export a fresh PNG or JPEG from that master instead of editing the previously uploaded file, which may already have been resized or converted by the platform." },
    ],
  },
  pinterest: {
    sections: [
      { title: "Turn a product shot into a Pin and a board cover", text: "Try a 1500 × 1500 product shot. A 1000 × 1500 center crop removes 250 pixels from each side. If the product fills the full width, choose a fitted image with space above and below instead. For a square board cover, return to the original square so you do not crop the sides twice." },
      { title: "Use 2:3 for a standard image Pin", text: "Pinterest's standard image ad specification recommends 1000 x 1500 pixels at 2:3. This gives you a practical starting canvas for a static Pin. The documentation warns that taller images can be cut off in feeds. Keep the product, headline and branding inside the visible composition." },
      { title: "Keep the headline readable in the feed", text: "Preview the Pin at phone width before exporting. Use a short headline with enough contrast against the image, and keep essential details away from the edges. A headline that only works at full resolution will be hard to read when Pinterest reduces the preview." },
      { title: "Treat covers and other ad formats separately", text: "The standard Pin recommendation does not establish a board-cover or profile-photo requirement. We did not confirm those upload dimensions in the linked specification. Use the actual profile or board editor to check its crop. Carousel, collection and video formats also have their own specifications." },
      { title: "Prepare reusable artwork for 2027", text: "Keep the source photo and text editable. Make the standard 2:3 export first, then create separate compositions for any additional formats. Recheck Pinterest's linked specification when scheduling a campaign because the 2027 edition uses documentation available in October 2026." },
      { title: "Design a Pin that reads before it is opened", text: "A Pin appears small in a crowded feed, so one clear subject and one short line of text usually work better than a miniature poster. Leave breathing room around the headline, use strong contrast against the photo, and keep branding small and near an edge. When a user saves the Pin to a board, the board grid may show a differently cropped preview, so test the middle of the image as well as the full frame." },
      { title: "Keep board covers and profile images consistent", text: "A board cover and a profile image have their own display crops and should not be treated as copies of the standard Pin export. Choose a simple image from the board's theme, crop it for the square or circular preview, and check it beside neighboring boards. Keeping the same color family or subject style across covers makes a profile easier to scan without forcing every Pin into one rigid template." },
      { title: "Check the Pin after publishing", text: "Upload the image, open the Pin on a phone and inspect the crop, headline and link preview. If the top or bottom is trimmed in the feed, return to the original canvas and move the text toward the middle instead of re-editing the uploaded copy. Keep the source file and a note of the dimensions that worked so future Pins can reuse the same safe layout." },
    ],
  },
  tiktok: {
    sections: [
      { title: "Check a carousel before exporting every slide", text: "Test the slide with the longest headline first. A 1080 × 1350 portrait fitted into a 1080 × 1920 canvas leaves 285 pixels above and below. Filling the frame cuts about 160 pixels from each side of the original. Check whether the first and last letters still fit before applying that layout to the other slides." },
      { title: "Separate organic artwork from ad specifications", text: "TikTok for Business documents horizontal 1200 x 628, square 640 x 640 and vertical 720 x 1280 images for Standard Carousel ads. Those sizes apply to that ad product. They do not prove that every organic photo post, profile image or video cover needs the same dimensions." },
      { title: "Use a vertical canvas for full-screen artwork", text: "The 1080 x 1920 canvas is a 9:16 working size for vertical artwork. Position the face, product and short headline away from app controls and captions. Check the actual posting preview because controls, visible crops and cover displays can vary by device and publishing flow." },
      { title: "Prepare a consistent carousel", text: "Choose the intended placement before making the slides. Use one composition style and leave enough room around the subject on every image. For Standard Carousel ads, TikTok's linked specification lists JPG or PNG images, 2 to 35 images and a suggested file size of 100 KB or less. Review the current music and campaign requirements separately." },
      { title: "Check profiles and covers in the app", text: "Profile pictures and video-cover previews are separate from carousel ad images. A 200 x 200 profile export is a SquarePic working preset, not a minimum verified by the carousel documentation. Center the subject and check the circular crop at a small display size." },
      { title: "Leave space for captions and interface controls", text: "Vertical images are often covered by a username, caption, music label or action buttons along the bottom and right edge. Keep faces, products and important words away from those zones. Draw a rough safe area in the middle before exporting, and preview the post in the app rather than judging from a desktop image viewer alone." },
      { title: "Match the export to each placement", text: "If the same campaign appears as a vertical organic image and a horizontal carousel ad, create separate compositions for each canvas. Stretching one file to fit both distorts the subject and can make text unreadable. Keep the full-resolution masters and export once per placement so each upload starts from the cleanest available pixels." },
    ],
  },
} as const;

const PLATFORM_EXAMPLES = {
  facebook: {
    files: [
      { src: "/examples/guides/fb-cover-source.webp", label: "Original 3:2", width: 900, height: 598, size: "71.8 KiB", alt: "General Rafael Urdaneta Bridge spanning calm water at 900 by 598 pixels" },
      { src: "/examples/guides/fb-cover-fit.webp", label: "Solid fit (851 × 315)", width: 851, height: 315, size: "24.9 KiB", alt: "Bridge fitted inside an 851 by 315 Facebook Page cover keeping the full tower height" },
      { src: "/examples/guides/fb-cover-crop.webp", label: "Centered crop (851 × 315)", width: 851, height: 315, size: "24.4 KiB", alt: "Centered 851 by 315 Facebook cover crop trimming the top of the bridge tower and lower water" },
    ],
    note: "Fitting a 3:2 photo into a wide 851 × 315 Page cover preserves the full bridge towers with side padding. Cropping fills the strip edge to edge but trims the top peak of the first tower.",
    creditLabel: "General Rafael Urdaneta Bridge",
    creditAuthor: "Wilfredo Rodríguez (CC0)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:General_Rafael_Urdaneta_Bridge_view_from_the_lake_to_Cabimas_side.jpg",
  },
  pinterest: {
    files: [
      { src: "/examples/guides/pin-flower-source.webp", label: "Original (600 × 788)", width: 600, height: 788, size: "60.7 KiB", alt: "Bright pink Alcea rosea flower photographed against a light background" },
      { src: "/examples/guides/pin-flower-2x3.webp", label: "2:3 Pin (1000 × 1500)", width: 1000, height: 1500, size: "86.5 KiB", alt: "Flower placed inside a standard 1000 by 1500 Pinterest Pin canvas with soft padding" },
      { src: "/examples/guides/pin-flower-1x1.webp", label: "1:1 Board cover", width: 1000, height: 1000, size: "84.3 KiB", alt: "Same flower cropped to a centered 1000 by 1000 square board cover" },
    ],
    note: "Compare a tall 2:3 standard Pin (1000 × 1500) with a 1:1 square board cover. Returning to the original file for the board cover avoids cropping the petals twice.",
    creditLabel: "Alcea rosea",
    creditAuthor: "George Chernilevsky (CC BY 4.0)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Alcea_rosea_2025_G1.jpg",
  },
  tiktok: {
    files: [
      { src: "/examples/guides/tt-door-source.webp", label: "Original 2:3", width: 600, height: 890, size: "151.0 KiB", alt: "Colorful painted wooden door mural in Funchal at 600 by 890 pixels" },
      { src: "/examples/guides/tt-door-fit.webp", label: "9:16 Blur fit (1080 × 1920)", width: 1080, height: 1920, size: "199.1 KiB", alt: "Painted door fitted inside a 1080 by 1920 vertical TikTok frame with matching blurred edges" },
      { src: "/examples/guides/tt-door-crop.webp", label: "9:16 Crop (1080 × 1920)", width: 1080, height: 1920, size: "207.9 KiB", alt: "Painted door cropped edge to edge to fill a 1080 by 1920 vertical TikTok frame" },
    ],
    note: "Comparing Blur fit vs Crop on a 2:3 vertical photo at 1080 × 1920 (9:16). Blur fit preserves the entire doorway border, while Crop fills the full phone screen by trimming the outer frame.",
    creditLabel: "ArT of opEN doors, Funchal",
    creditAuthor: "Wikimedia Commons (CC BY-SA 3.0)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:ArT_of_opEN_doors_project_-_Rua_de_Santa_Maria_-_Funchal_37.jpg",
  },
} as const;

export type PlanningPlatform = keyof typeof PLANNING;

export function platformPlanningMetadata(id: PlanningPlatform) {
  const page = socialGuides[`${id}-image-sizes`];
  return pageMetadata({ title: page.title, description: page.description, path: `/guides/${id}-image-sizes-2027`, image: page.image, article: true, publishedTime: reference.updated, modifiedTime: "2026-12-12" });
}

export function PlatformPlanningGuide({ id }: { id: PlanningPlatform }) {
  const page = { ...PLANNING[id], ...socialGuides[`${id}-image-sizes`] };
  const platform = reference.platforms.find((item) => item.id === id)!;
  const slug = `${id}-image-sizes`;
  const path = `/guides/${slug}-2027`;
  const link = "text-[var(--accent)] underline";
  return <>
    <BreadcrumbSchema items={[{ name: "Home", url: SITE_URL }, { name: "Guides", url: `${SITE_URL}/guides` }, { name: page.title, url: `${SITE_URL}${path}` }]} />
    <ArticleSchema title={page.title} description={page.description} url={`${SITE_URL}${path}`} imageUrl={`${SITE_URL}${page.image}`} datePublished={reference.updated} dateModified="2026-12-12" authorName="SevenOneLabs" authorUrl={`${SITE_URL}/author/sevenonelabs`} />
    <article className="max-w-[800px] w-full mx-auto px-4 py-8 text-[var(--text-secondary)] leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[var(--text-primary)] [&_h2]:mt-8 [&_h2]:mb-3">
      <Link href="/guides" className={`${link} inline-flex min-h-11 items-center gap-1.5 mb-4 no-underline hover:underline`}>
        <ArrowLeftIcon size={15} aria-hidden="true" />
        All guides
      </Link>
      <h1 className="text-3xl font-extrabold text-[var(--text-primary)] mb-4"><PlatformIcon platform={id} className="mr-2 size-[0.95em] align-[-0.1em]" />{page.title}</h1>
      <p>Updated <time dateTime="2026-12-12">December 12, 2026</time> · By <Link href="/author/sevenonelabs" className={link}>SevenOneLabs</Link></p>
      <p>{page.description}</p>
      <h2>{platform.name} image sizes for 2027 planning</h2>
      <PlatformReference platform={platform} />
      <PlacementPlanner platform={id} />
      {page.sections.map((section, idx) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <p>{section.text}</p>
          {idx === 0 && (
            <OutputExample files={[...PLATFORM_EXAMPLES[id].files]}>
              {PLATFORM_EXAMPLES[id].note}{" "}
              <Link href={`/resize/${platform.tool}`} className={link}>Open {platform.name} resizer</Link>.
              <span className="mt-2 block text-xs text-[var(--text-tertiary)]">
                Photo: <a href={PLATFORM_EXAMPLES[id].creditUrl} className="underline hover:text-[var(--accent)]">{PLATFORM_EXAMPLES[id].creditLabel}</a> · {PLATFORM_EXAMPLES[id].creditAuthor}.
              </span>
            </OutputExample>
          )}
        </section>
      ))}
      <h2>Resize and check the download</h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li>Open the <Link href={`/resize/${platform.tool}`} className={link}>{platform.name} image resizer</Link> and choose the target placement.</li>
        <li>Use a preset for a working canvas, or set custom dimensions to match the current platform specification.</li>
        <li>Choose fit with padding to keep the whole photo, or crop to fill the frame.</li>
        <li>Export a supported format, check the file dimensions and inspect the destination&apos;s upload preview.</li>
      </ol>
      <RelatedGuides current={`${slug}-2027`} />
    </article>
  </>;
}
