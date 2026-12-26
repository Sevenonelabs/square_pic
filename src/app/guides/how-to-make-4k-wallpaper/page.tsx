import { OutputExample } from "@/components/guides/output-example";
import Link from "next/link";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/how-to-make-4k-wallpaper";
const TITLE = "How to Make a 4K Wallpaper from Any Photo";
const DESCRIPTION = "Learn how to turn any photo into a 4K UHD or 21:9 Ultrawide wallpaper without black bars or distorted stretching using blur background fill and cropping.";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";

const WALLPAPER_FILES = [
  { src: "/examples/guides/wallpaper-nebula-source.jpg", label: "Original (1.39:1)", width: 900, height: 649, size: "296.6 KiB", alt: "NASA Spitzer infrared view of the Milky Way galactic center in a near-4:3 aspect ratio" },
  { src: "/examples/guides/wallpaper-nebula-blur.webp", label: "16:9 Blur Fill", width: 1920, height: 1080, size: "431.8 KiB", alt: "Milky Way photo fitted to 1920 by 1080 Full HD using ambient blur fill sides" },
  { src: "/examples/guides/wallpaper-nebula-crop.webp", label: "16:9 Fill & Crop", width: 1920, height: 1080, size: "487.3 KiB", alt: "Milky Way photo cropped to fill the full 1920 by 1080 widescreen frame" },
];

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-home.png",
  article: true,
  publishedTime: "2026-11-28", modifiedTime: "2026-12-26",
});

export default function Make4kWallpaperGuide() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: "Make 4K Wallpaper", url: `${SITE_URL}${PATH}` },
        ]}
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        url={`${SITE_URL}${PATH}`}
        imageUrl={`${SITE_URL}/og/og-home.png`}
        datePublished="2026-11-28"
        dateModified="2026-12-26"
        authorName="SevenOneLabs"
        authorUrl={`${SITE_URL}/author/sevenonelabs`}
      />
      <article className="max-w-[680px] w-full mx-auto px-4 py-8 text-base text-[var(--text-tertiary)] leading-relaxed">
        <Link href="/guides" className={`inline-flex min-h-11 items-center ${link}`}>
          &larr; All guides
        </Link>
        <h1 className="text-[1.8rem] font-extrabold text-[var(--text-primary)] tracking-tight mt-4 mb-3">
          {TITLE}
        </h1>
        <p className="mb-6">
          Published November 28, 2026 · Updated December 26, 2026 · By <Link href="/author/sevenonelabs" className={link}>SevenOneLabs</Link>
        </p>

        <p className="mb-6">
          Setting a custom desktop background sounds simple until you load a photo that doesn&apos;t match your monitor&apos;s aspect ratio. The result is usually disappointing: either black bars on the sides, an awkward forced stretch that distorts faces and objects, or an automatic crop that cuts off half of your picture.
        </p>
        <p className="mb-6">
          In this guide, you will learn standard 4K and ultrawide resolutions, and how to create clean, high-resolution wallpapers using smart cropping and ambient blur fills.
        </p>

        <TableOfContents
          items={[
            { id: "wallpaper-dimensions", label: "Common wallpaper dimensions", level: 2 },
            { id: "blur-fill", label: "The Solution for Non-Widescreen Photos: Blur Fill", level: 2 },
            { id: "how-to-resize", label: "How to Create a 4K Wallpaper Online Free", level: 2 },
            { id: "choose-framing", label: "Blur Fill or Fill & Crop? Match the photo to the screen", level: 2 },
            { id: "check-before-saving", label: "Check sharpness, desktop icons and file size", level: 2 },
          ]}
        />

        <h2 id="wallpaper-dimensions" className={heading}>Common wallpaper dimensions</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="text-left mb-2 font-semibold text-[var(--text-primary)]">Display presets in SquarePic&apos;s 4K Wallpaper Resizer</caption>
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th scope="col" className="py-2 pr-3">Preset</th>
                <th scope="col" className="py-2 pr-3">Pixels</th>
                <th scope="col" className="py-2 pr-3">Ratio</th>
                <th scope="col" className="py-2">Common display</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Full HD", "1920 × 1080", "16:9", "Standard 1080p laptop or monitor"],
                ["2K QHD", "2560 × 1440", "16:9", "1440p monitor or 27-inch display"],
                ["4K UHD", "3840 × 2160", "16:9", "4K desktop monitor or TV"],
                ["4K DCI", "4096 × 2160", "17:9", "Cinema 4K production display"],
                ["Ultrawide QHD", "3440 × 1440", "21:9", "34-inch curved ultrawide monitor"],
                ["Super Ultrawide", "5120 × 1440", "32:9", "49-inch dual-QHD display"],
                ["Dual 4K", "7680 × 2160", "32:9", "Side-by-side dual 4K monitors"],
                ["iPhone Pro Max", "1290 × 2796", "9:19.5", "6.7-inch OLED lock screen"],
                ["iPhone Pro", "1179 × 2556", "9:19.5", "6.1-inch OLED lock screen"],
                ["Android QHD+", "1440 × 3200", "9:20", "High-DPI Android phones"],
                ["iPad Pro 12.9", "2048 × 2732", "3:4", "Tablet retina display"],
              ].map(([name, px, ratio, use]) => (
                <tr key={name} className="border-b border-[var(--border-subtle)]">
                  <th scope="row" className="py-2 pr-3 font-semibold text-[var(--text-primary)]">{name}</th>
                  <td className="py-2 pr-3">{px}</td>
                  <td className="py-2 pr-3">{ratio}</td>
                  <td className="py-2">{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="blur-fill" className={heading}>The Solution for Non-Widescreen Photos: Blur Fill</h2>
        <p className="mb-4">
          What should you do if your favorite photo is a vertical phone portrait (9:16) or a square (1:1)?
        </p>
        <p className="mb-4">
          Instead of cropping out 60% of your photo or living with black sidebars, use <strong>Ambient Blur Fill</strong>. The tool places your complete photo in the center at 100% sharpness, while smoothly expanding a blurred, color-matched version of your image to fill the 3840 × 2160 widescreen canvas.
        </p>
        <p className="mb-6">
          Adjust the blur radius (5 to 60 px) and darken overlay (0 to 60%) so desktop icons stay readable against the background. Avoid Stretch mode for photographs because it distorts faces and objects.
        </p>
        <OutputExample files={WALLPAPER_FILES}>
          <strong>Blur Fill</strong> keeps every vertical edge of the original Milky Way frame while seamlessly extending the colors to 1920 × 1080 (radius 24 px, darken 20%). <strong>Fill &amp; Crop</strong> fills the entire monitor edge to edge by trimming the top and bottom.{" "}
          <Link href="/4k-wallpaper-resizer" className={link}>Try both modes in the 4K Wallpaper Resizer</Link>.
          <span className="mt-2 block text-xs text-[var(--text-tertiary)]">
            Source image: <a href="https://commons.wikimedia.org/wiki/File:Milky_Way_IR_Spitzer.jpg" className="underline hover:text-[var(--accent)]">Milky Way IR Spitzer</a> by NASA/JPL-Caltech/S. Stolovy (Public domain).
          </span>
        </OutputExample>

        <h2 id="how-to-resize" className={heading}>How to Create a 4K Wallpaper Online Free</h2>
        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li>
            Visit the <Link href="/4k-wallpaper-resizer" className={link}>SquarePic 4K Wallpaper Resizer & Cropper</Link>.
          </li>
          <li>Upload your photo or artwork.</li>
          <li>Select your monitor preset (e.g. <em>4K UHD 3840 × 2160</em> or <em>Ultrawide 3440 × 1440</em>).</li>
          <li>Choose your framing style: <strong>Blur Fill</strong> (to keep the whole photo) or <strong>Fill & Crop</strong> (to cover the full screen).</li>
          <li>Toggle the <em>Windows</em> or <em>macOS</em> preview overlay to ensure your desktop taskbar or dock won&apos;t obscure the subject.</li>
          <li>Click <strong>Download Wallpaper</strong> to save in lossless PNG or high-res JPG.</li>
        </ol>

        <h2 id="choose-framing" className={heading}>Blur Fill or Fill & Crop? Match the photo to the screen</h2>
        <p className="mb-4">
          Choose the framing method based on what the photo is for and where its important content sits. Blur Fill keeps every edge of the original picture and fills the remaining canvas with an enlarged, blurred version of the same image. It works well for portraits, phone screenshots, product photos and artwork where cutting the sides would remove part of the subject.
        </p>
        <p className="mb-4">
          Fill &amp; Crop enlarges the picture until it reaches every edge of the screen and trims the overhanging sides. This gives a clean, full-bleed background with no blurred borders. It is the better choice for landscapes, architecture, textures and abstract scenes that have spare space around the edges. Before accepting a crop, look at the center of the image and ask whether the main subject still fits comfortably.
        </p>
        <p className="mb-6">
          Mixed sources need a little judgment. A vertical 9:16 phone portrait placed directly into a 32:9 super-ultrawide canvas keeps a very small sharp center with wide blurred bands on both sides. If the subject becomes too small, crop a tighter square or landscape version in the <Link href="/cropper" className={link}>image cropper</Link> first, then use that as the wallpaper source. A landscape photo with a wide sky often crops cleanly, while a group photo with people near the edges is usually safer with Blur Fill.
        </p>

        <h2 id="check-before-saving" className={heading}>Check sharpness, desktop icons and file size</h2>
        <p className="mb-4">
          A wallpaper sits behind icons, windows and docks, so inspect it in context rather than only at full-screen preview. Enabling the Windows or macOS overlay shows where the taskbar and dock will sit. Keep faces and key details above or away from those strips. On Windows, the desktop icons usually gather along the left edge; on macOS they often align to the top right. If a bright area behind them makes labels hard to read, adjust the blur or darkening slightly, or choose a different crop.
        </p>
        <p className="mb-4">
          Resolution matters as much as framing. A 1920 x 1080 source does not contain enough pixels to fill a 3840 x 2160 screen without enlargement. SquarePic draws the full requested dimensions, but a small source can look softer when viewed closely. For the cleanest result, start with a photo that is already at or above the target size. If you must enlarge a smaller image first, read <Link href="/guides/how-to-enlarge-a-photo" className={link}>how to enlarge a photo</Link> and inspect the result at 100% before using it as a wallpaper.
        </p>
        <p className="mb-4">
          File size is the last check. A 4K PNG is lossless and can easily reach tens of megabytes depending on the detail in the photo. That is fine for a local desktop file, but a JPEG or WebP export at a sensible quality level is more practical when storage or transfer matters. Blurred areas compress well, while detailed landscapes need a higher quality setting. Compare the icon area and sharp subject at the intended screen size before deciding.
        </p>
        <p className="mb-6">
          Once saved, set the image as your background and look at a few real windows on top of it. A wallpaper that looks striking by itself can still be distracting while reading text. Slightly darker blur fills and calmer edge areas usually work better for daily use. Re-export with a different preset if the first version feels busy; the original file stays untouched on your device.
        </p>

        <RelatedGuides current={PATH} />
      </article>
    </>
  );
}
