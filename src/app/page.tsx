import Link from "next/link";
import { SquareImageTool } from "@/components/editor/square-image-tool";
import { ShareButtons } from "@/components/guides/share-buttons";
import { ToolLinks } from "@/components/layout/tool-links";
import { SquareOutputExample } from "@/components/guides/square-output-example";
import { JsonLd } from "@/components/schema-scripts";

export default function Home() {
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
        dateModified: "2026-11-28",
      }} />
      <SquareImageTool />
      <div className="w-full max-w-[1200px] mx-auto px-4 pt-5">
        <ShareButtons path="/" title="Make an image square without cropping with SquarePic" />
      </div>

      <ToolLinks />

      <section aria-labelledby="fit-crop-comparison" className="w-full min-w-0 max-w-[900px] mx-auto px-4 mt-6">
        <h2 id="fit-crop-comparison" className="text-lg font-extrabold text-[#e6edf5]">Keep the whole photo or crop the edges</h2>
        <SquareOutputExample compact kind="portrait" />
      </section>

      <section className="w-full min-w-0 max-w-[900px] mx-auto px-4 pb-16">
        <div className="max-w-[680px] mx-auto text-center mb-10">
          <h2 className="text-[clamp(1.1rem,2vw,1.5rem)] font-black tracking-[-1px] text-[#e6edf5] mb-3">
            Make Any Photo Square in Seconds
          </h2>
          <p className="text-[0.9rem] text-[#8d9aaa] leading-relaxed">
            A square image has equal width and height, such as 1080 × 1080 pixels, with a 1:1 aspect ratio.
            To turn a portrait or landscape photo into a square without cutting off the subject,
            select Blur, Solid or Transparent and keep Zoom at 100%. These modes fit the photo inside a square canvas.
            Crop fills the square by trimming the edges. Use the preview to choose which result suits your photo.
            {" "}<Link href="/guides/square-image-size#planner" className="text-[var(--accent)] hover:underline">Calculate square padding and crop loss</Link> before choosing an output size.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {[
            { step: "1", title: "Upload Your Image", desc: "Select any image from your device. SquarePic supports JPEG, PNG, WebP, and more. Files up to 20 MB." },
            { step: "2", title: "Choose Your Style", desc: "Blur, Solid and Transparent fit the whole image at 100% zoom. Crop fills the square with a centered crop. Choose a square size and check the preview." },
            { step: "3", title: "Download & Share", desc: "Export your square image as PNG, JPEG, or WebP. Ready to upload to Instagram, LinkedIn, Facebook, or any platform." },
          ].map((c) => (
            <div key={c.step} className="bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 text-center">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-[var(--accent)]/10 text-[var(--accent)] text-[0.875rem] font-extrabold mb-3">{c.step}</span>
              <h3 className="text-[0.875rem] font-extrabold text-[#e6edf5] mb-2">{c.title}</h3>
              <p className="text-base text-[#8d9aaa] leading-relaxed m-0">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          <div className="bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.06)] rounded-xl p-5">
            <h3 className="text-[0.875rem] font-extrabold text-[#e6edf5] mb-2">Ways to make a square image</h3>
            <ul className="text-base text-[#8d9aaa] leading-relaxed m-0 pl-4 space-y-1">
              <li><strong className="text-[#e6edf5]">Blur:</strong> Uses a blurred copy of your photo to fill the background around the fitted image.</li>
              <li><strong className="text-[#e6edf5]">Solid Fill:</strong> Adds a solid color background. Choose from preset colors or pick any custom color. Best for product photos and clean branding.</li>
              <li><strong className="text-[#e6edf5]">Transparent:</strong> Adds transparent padding for logos and artwork. The checkerboard shows empty space and is not part of the exported PNG.</li>
              <li><strong className="text-[#e6edf5]">Crop:</strong> Fills the square with a centered crop. Check the preview because subjects near an edge can be cut off.</li>
            </ul>
          </div>
          <div className="bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.06)] rounded-xl p-5">
            <h3 className="text-[0.875rem] font-extrabold text-[#e6edf5] mb-2">Best Uses for Square Images</h3>
            <ul className="text-base text-[#8d9aaa] leading-relaxed m-0 pl-4 space-y-1">
              <li><strong className="text-[#e6edf5]">Instagram feed posts:</strong> Use the 1080 × 1080 square preset. Review Instagram&apos;s separate grid preview before publishing.</li>
              <li><strong className="text-[#e6edf5]">Profile pictures:</strong> Keep faces and logos near the center so they also fit a circular avatar preview.</li>
              <li><strong className="text-[#e6edf5]">LinkedIn & Facebook posts:</strong> Use a square canvas for consistent framing, and check the destination&apos;s preview before publishing.</li>
              <li><strong className="text-[#e6edf5]">Product photos:</strong> Use the same square canvas and padding across a catalog for consistent image framing.</li>
              <li><strong className="text-[#e6edf5]">Website thumbnails & favicons:</strong> Square thumbnails create tidy grid layouts, and favicons and app icons must be perfectly square.</li>
              <li><strong className="text-[#e6edf5]">Quote graphics & branded content:</strong> One square format keeps your entire feed or grid looking cohesive.</li>
            </ul>
          </div>
        </div>

        <div className="bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.06)] rounded-xl p-6 mb-10">
          <h3 className="text-[0.875rem] font-extrabold text-[#e6edf5] mb-4">Square Photos and Other Image Shapes</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-[0.875rem] border-collapse">
              <thead>
                <tr className="border-b border-[rgba(255,255,255,0.06)]">
                  <th className="text-left font-bold text-[#e6edf5] py-2 pr-3">Editor preset</th>
                  <th className="text-left font-bold text-[#e6edf5] py-2 px-3">Width × height</th>
                  <th className="text-left font-bold text-[#e6edf5] py-2 px-3">Aspect ratio</th>
                  <th className="text-left font-bold text-[#e6edf5] py-2 pl-3">Shape</th>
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
                  <tr key={r.plat} className="border-b border-[rgba(255,255,255,0.03)]">
                    <td className="font-semibold text-[#e6edf5] py-2.5 pr-3">{r.plat}</td>
                    <td className="text-[#8d9aaa] py-2.5 px-3">{r.prof}</td>
                    <td className="text-[#8d9aaa] py-2.5 px-3">{r.post}</td>
                    <td className="text-[#8d9aaa] py-2.5 pl-3">{r.fmt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.06)] rounded-xl p-5">
            <h3 className="text-[0.875rem] font-extrabold text-[#e6edf5] mb-2">Why Make Images Square?</h3>
            <p className="text-base text-[#8d9aaa] leading-relaxed m-0">
              A 1:1 canvas is useful for avatars, square posts, and product grids.
              A portrait or landscape photo can fit inside it with added background, keeping its proportions.
              Other placements use different shapes, so choose a platform preset when you need a banner or vertical Story.
              <Link href="/image-size-calculator" className="text-[var(--accent)] hover:underline"> Calculate your image&apos;s aspect ratio</Link> before changing its dimensions.
            </p>
          </div>
          <div className="bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.06)] rounded-xl p-5">
            <h3 className="text-[0.875rem] font-extrabold text-[#e6edf5] mb-2">Square Image Best Practices</h3>
            <ul className="text-base text-[#8d9aaa] leading-relaxed m-0 pl-4 space-y-1">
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

        <div className="bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 mt-6">
          <h3 className="text-[0.875rem] font-extrabold text-[#e6edf5] mb-2">Private & Secure — No Uploads</h3>
          <p className="text-base text-[#8d9aaa] leading-relaxed m-0">
            SquarePic processes every image locally in your browser using HTML5 Canvas. Your photos never leave your device.
            Image files stay on your device. Website analytics make network requests; see the <Link href="/privacy" className="text-[var(--accent)] hover:underline">privacy policy</Link> for details.
          </p>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <SquareOutputExample kind="product" />
          
          <div className="text-center my-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#e6edf5] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#8d9aaa] mt-1.5 max-w-[500px] mx-auto">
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
                className="rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-all hover:border-white/20 hover:bg-white/[0.035]"
              >
                <h3 className="font-bold text-base text-[#e6edf5] mb-2">{faq.q}</h3>
                <p className="text-sm text-[#8d9aaa] leading-relaxed m-0">{faq.a}</p>
              </div>
            ))}
          </div>

          <p className="text-sm text-[#8d9aaa] text-center mt-6">
            Looking for photo tutorials? Read our{" "}
            <Link href="/guides/make-image-square-without-cropping" className="text-[var(--accent)] hover:underline font-semibold">
              guide to making an image square without cropping
            </Link>.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-4 mb-4">
            <div>
              <h3 className="text-base font-bold text-[#e6edf5] m-0">Popular Social Media Resizers & Guides</h3>
              <p className="text-xs text-[#8d9aaa] mt-0.5 m-0">Compare working sizes and check crops before posting</p>
            </div>
            <span className="text-xs text-[#8d9aaa] font-medium shrink-0 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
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
                className="group flex flex-col gap-1 rounded-xl border border-white/10 bg-white/[0.02] p-3 text-left transition-all hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/5 hover:-translate-y-0.5"
              >
                <span className="text-[0.7rem] font-bold uppercase tracking-wider text-[var(--accent)]">{item.badge}</span>
                <span className="text-sm font-bold text-[#e6edf5] group-hover:text-white transition-colors">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

