import Link from "next/link";
import { SquareImageTool } from "@/components/editor/square-image-tool";
import { ShareButtons } from "@/components/guides/share-buttons";
import { ToolLinks } from "@/components/layout/tool-links";
import { SquareOutputExample } from "@/components/guides/square-output-example";
import { JsonLd } from "@/components/schema-scripts";
import { AdUnit } from "@/components/ads/ad-unit";
import { getAdSettings } from "@/lib/adsense";

export default function Home() {
  const ads = getAdSettings();
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "SquarePic",
        url: "https://www.squarepic.io",
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "SquarePic",
        url: "https://www.squarepic.io",
        description: "Free online image editing toolkit. Square image maker, 4K upscaler, photo enhancer, batch upscaler, pixel art upscaler, SVG vectorizer, compressor, and converter. Privacy-first, no uploads.",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        dateModified: "2026-12-24",
      }} />
      <SquareImageTool />

      <ToolLinks />

      <div className="mx-auto w-full max-w-[1000px] px-4 pb-4">
        <ShareButtons path="/" title="Make an image square without cropping with SquarePic" />
      </div>

      {ads ? <AdUnit publisher={ads.publisher} slot={ads.homeSlot} className="w-full max-w-[900px] mx-auto px-4 my-6" /> : null}

      <section aria-labelledby="fit-crop-comparison" className="mx-auto mt-4 w-full min-w-0 max-w-[1000px] px-4">
        <h2 id="fit-crop-comparison" className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">Keep the whole photo or crop the edges</h2>
        <SquareOutputExample compact kind="portrait" />
      </section>

      <section className="mx-auto w-full min-w-0 max-w-[1000px] px-4 pb-16">
        <div className="mx-auto mb-9 mt-12 max-w-[680px] text-center">
          <h2 className="mb-3 text-[clamp(1.4rem,2.4vw,1.85rem)] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
            Make Any Photo Square in Seconds
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--text-tertiary)]">
            A square image has equal width and height, such as 1080 × 1080 pixels, with a 1:1 aspect ratio.
            To turn a portrait or landscape photo into a square without cutting off the subject,
            select Blur, Solid or Transparent and keep Zoom at 100%. These modes fit the photo inside a square canvas.
            Crop fills the square by trimming the edges. Use the preview to choose which result suits your photo.
            {" "}<Link href="/guides/square-image-size#planner" className="text-[var(--accent)] hover:underline">Calculate square padding and crop loss</Link> before choosing an output size.
          </p>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-7 border-y border-[var(--border-subtle)] py-8 md:grid-cols-3">
          {[
            { step: "1", title: "Upload Your Image", desc: "Select any image from your device. SquarePic supports JPEG, PNG, WebP, and more. Files up to 20 MB." },
            { step: "2", title: "Choose Your Style", desc: "Blur, Solid and Transparent fit the whole image at 100% zoom. Crop fills the square with a centered crop. Choose a square size and check the preview." },
            { step: "3", title: "Download & Share", desc: "Export your square image as PNG, JPEG, or WebP. Ready to upload to Instagram, LinkedIn, Facebook, or any platform." },
          ].map((c) => (
            <div key={c.step}>
              <span className="mb-2 block text-[13px] font-medium tabular-nums text-[var(--accent)]">Step {c.step}</span>
              <h3 className="mb-1.5 text-[15px] font-semibold text-[var(--text-primary)]">{c.title}</h3>
              <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <h3 className="mb-3 text-[15px] font-semibold text-[var(--text-primary)]">Ways to make a square image</h3>
            <ul className="m-0 list-disc space-y-2 pl-4 text-sm leading-relaxed text-[var(--text-tertiary)]">
              <li><strong className="text-[var(--text-primary)]">Blur:</strong> Uses a blurred copy of your photo to fill the background around the fitted image.</li>
              <li><strong className="text-[var(--text-primary)]">Solid Fill:</strong> Adds a solid color background. Choose from preset colors or pick any custom color. Best for product photos and clean branding.</li>
              <li><strong className="text-[var(--text-primary)]">Transparent:</strong> Adds transparent padding for logos and artwork. The checkerboard shows empty space and is not part of the exported PNG.</li>
              <li><strong className="text-[var(--text-primary)]">Crop:</strong> Fills the square with a centered crop. Check the preview because subjects near an edge can be cut off.</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-[15px] font-semibold text-[var(--text-primary)]">Best Uses for Square Images</h3>
            <ul className="m-0 list-disc space-y-2 pl-4 text-sm leading-relaxed text-[var(--text-tertiary)]">
              <li><strong className="text-[var(--text-primary)]">Instagram feed posts:</strong> Use the 1080 × 1080 square preset. Review Instagram&apos;s separate grid preview before publishing.</li>
              <li><strong className="text-[var(--text-primary)]">Profile pictures:</strong> Keep faces and logos near the center so they also fit a circular avatar preview.</li>
              <li><strong className="text-[var(--text-primary)]">LinkedIn & Facebook posts:</strong> Use a square canvas for consistent framing, and check the destination&apos;s preview before publishing.</li>
              <li><strong className="text-[var(--text-primary)]">Product photos:</strong> Use the same square canvas and padding across a catalog for consistent image framing.</li>
              <li><strong className="text-[var(--text-primary)]">Website thumbnails & favicons:</strong> Square thumbnails create tidy grid layouts, and favicons and app icons must be perfectly square.</li>
              <li><strong className="text-[var(--text-primary)]">Quote graphics & branded content:</strong> One square format keeps your entire feed or grid looking cohesive.</li>
            </ul>
          </div>
        </div>

        <div className="mb-12 overflow-hidden rounded-2xl border border-[var(--border-subtle)] p-6">
          <h3 className="mb-4 text-[15px] font-semibold text-[var(--text-primary)]">Square Photos and Other Image Shapes</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-[0.875rem] border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-subtle)]">
                  <th className="text-left font-bold text-[var(--text-primary)] py-2 pr-3">Editor preset</th>
                  <th className="text-left font-bold text-[var(--text-primary)] py-2 px-3">Width × height</th>
                  <th className="text-left font-bold text-[var(--text-primary)] py-2 px-3">Aspect ratio</th>
                  <th className="text-left font-bold text-[var(--text-primary)] py-2 pl-3">Shape</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { plat: "Instagram square post", prof: "1080 × 1080", post: "1:1", fmt: "Square" },
                  { plat: "LinkedIn square post", prof: "1200 × 1200", post: "1:1", fmt: "Square" },
                  { plat: "Instagram portrait post", prof: "1080 × 1350", post: "4:5", fmt: "Portrait" },
                  { plat: "Stories / Reels", prof: "1080 × 1920", post: "9:16", fmt: "Vertical" },
                  { plat: "YouTube thumbnail", prof: "1280 × 720", post: "16:9", fmt: "Landscape" },
                ].map((r) => (
                  <tr key={r.plat} className="border-b border-[var(--border-subtle)]">
                    <td className="font-semibold text-[var(--text-primary)] py-2.5 pr-3">{r.plat}</td>
                    <td className="text-[var(--text-tertiary)] py-2.5 px-3">{r.prof}</td>
                    <td className="text-[var(--text-tertiary)] py-2.5 px-3">{r.post}</td>
                    <td className="text-[var(--text-tertiary)] py-2.5 pl-3">{r.fmt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <h3 className="mb-2 text-[15px] font-semibold text-[var(--text-primary)]">Why Make Images Square?</h3>
            <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">
              A 1:1 canvas is useful for avatars, square posts, and product grids.
              A portrait or landscape photo can fit inside it with added background, keeping its proportions.
              Other placements use different shapes, so choose a platform preset when you need a banner or vertical Story.
              <Link href="/image-size-calculator" className="text-[var(--accent)] hover:underline"> Calculate your image&apos;s aspect ratio</Link> before changing its dimensions.
            </p>
          </div>
          <div>
            <h3 className="mb-2 text-[15px] font-semibold text-[var(--text-primary)]">Square Image Best Practices</h3>
            <ul className="m-0 list-disc space-y-2 pl-4 text-sm leading-relaxed text-[var(--text-tertiary)]">
              <li>Center your main subject — square cropping removes edges, not the middle.</li>
              <li>Use high resolution source images (at least 1080x1080) for sharp results.</li>
              <li>Match the blur background color to your brand palette for consistent social media aesthetics.</li>
              <li>Add padding to prevent important content from touching the edges.</li>
              <li>Preview your square image at actual size before posting to check readability.</li>
              <li>Use the same square format across all profile pictures for brand consistency.</li>
              <li>Check how your square image reads at thumbnail size — most posts are first seen small in a feed.</li>
              <li>SquarePic also resizes, crops, compresses, and converts images — use the platform presets to prep any photo in seconds.</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h3 className="mb-2 text-[15px] font-semibold text-[var(--text-primary)]">Private &amp; Secure — No Uploads</h3>
          <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">
            SquarePic processes every image locally in your browser using HTML5 Canvas. Your photos never leave your device.
            Image files stay on your device. Website analytics make network requests; see the <Link href="/privacy" className="text-[var(--accent)] hover:underline">privacy policy</Link> for details.
          </p>
        </div>

        <div className="border-t border-[var(--border)] mt-12 pt-8">
          <SquareOutputExample kind="product" />
          
          <div className="text-center my-8">
            <h2 className="text-[26px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[var(--text-tertiary)] mt-1.5 max-w-[500px] mx-auto">
              Everything you need to know about making photos square and exporting without cropping.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                q: "How do I make a picture square without cropping?",
                a: "Select Blur, Solid or Transparent, leave Zoom at 100%, and choose a square size. Padding fills the empty space around your photo so the entire subject stays in frame.",
              },
              {
                q: "Will a square photo look stretched?",
                a: "No. SquarePic preserves original proportions. Padding adds space; cropping removes edges. Neither method ever distorts or stretches your photo.",
              },
              {
                q: "Should I export PNG or JPEG?",
                a: "Use JPEG for photos when file size matters. Use PNG for text, logos, transparency, and lossless output.",
              },
              {
                q: "How do I make a square logo with a transparent background?",
                a: "Choose Transparent. SquarePic fits your logo inside the square and automatically selects PNG to preserve transparent padding.",
              },
              {
                q: "What size will my square image be?",
                a: "Choose 1080 × 1080 (standard social), 1200 × 1200, or enter a custom square edge from 1 to 4096 pixels. The editor shows actual live export dimensions.",
              },
              {
                q: "Are my photos uploaded to a server?",
                a: "Never. All processing is 100% local inside your browser using HTML5 Canvas. Your photos never leave your device.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="rounded-2xl border border-[var(--border-subtle)] p-5 transition-colors hover:bg-[var(--hover)]"
              >
                <h3 className="mb-2 text-[15px] font-semibold text-[var(--text-primary)]">{faq.q}</h3>
                <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">{faq.a}</p>
              </div>
            ))}
          </div>

          <p className="text-sm text-[var(--text-tertiary)] text-center mt-6">
            Looking for photo tutorials? Read our{" "}
            <Link href="/guides/make-image-square-without-cropping" className="text-[var(--accent)] hover:underline font-semibold">
              guide to making an image square without cropping
            </Link>.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[var(--border)] pb-4 mb-4">
            <div>
              <h3 className="text-base font-bold text-[var(--text-primary)] m-0">Popular Social Media Resizers & Guides</h3>
              <p className="text-xs text-[var(--text-tertiary)] mt-0.5 m-0">Compare working sizes and check crops before posting</p>
            </div>
            <span className="text-xs text-[var(--text-tertiary)] font-medium shrink-0 bg-[var(--hover)] px-2.5 py-1 rounded-full border border-[var(--border)]">
              Updated: October 2026
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {[
              { href: "/guides/social-media-image-sizes-2027", label: "Image Sizes 2027", badge: "Guide" },
              { href: "/resize/instagram", label: "Instagram Square", badge: "Tool" },
              { href: "/resize/whatsapp", label: "WhatsApp Resizer", badge: "Tool" },
              { href: "/resize/linkedin", label: "LinkedIn Resizer", badge: "Tool" },
              { href: "/guides/instagram-reels-stories-guide", label: "Reels & Stories", badge: "Guide" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-left no-underline transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--hover)]"
              >
                <span className="text-xs font-medium text-[var(--accent)]">{item.badge}</span>
                <span className="text-sm font-medium text-[var(--text-primary)]">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

