import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { CompressorTool, TryCompressionExample } from "@/components/compressor/compressor-tool";
import { BreadcrumbSchema, WebAppSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { OutputExample } from "@/components/guides/output-example";
export const metadata: Metadata = pageMetadata({
  "title": "Free Image Compressor: JPG, PNG & WebP",
  "description": "Compress JPG, PNG and WebP images online free. Set a target file size or adjust quality, then export JPEG or WebP. Batch ZIP downloads, with no server uploads.",
  "path": "/compressor",
  "image": "/og/og-compressor.png"
});

const exampleFiles = [
  { src: "/examples/compression-photo-source.jpg", label: "Source JPEG", width: 900, height: 1350, size: "200.9 KB", alt: "Original portrait of a man in a white shirt against a gray background" },
  { src: "/examples/compression-photo-100kb.webp", label: "Exported WebP", width: 900, height: 1350, size: "99.2 KB", alt: "The same portrait after WebP compression" },
];

export default function CompressorPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "Image Compressor", url: `${SITE}/compressor` }]} />
      <WebAppSchema name="SquarePic - Image Compressor" url={SITE + "/compressor"} description="Compress JPG, PNG, and WebP images online with quality slider or target size mode. Batch compress and download as ZIP." />
      <CompressorTool exampleSrc={exampleFiles[0].src}>
        <ToolLinks current="/compressor" />
        <section id="example" className="w-full min-w-0 max-w-[900px] mx-auto px-4 scroll-mt-24">
          <h2 className="text-lg font-extrabold text-[var(--text-primary)]">Compress a photo to under 100 KB</h2>
          <OutputExample files={exampleFiles}>
            In Chrome, <strong>Target Size</strong> set to <strong>100 KB</strong> with <strong>WebP</strong> output reduced this JPEG to 99.2 KB and kept its 900 × 1350 px dimensions.
            Use Target Size for an upload limit, or use the Quality Slider when you want to compare image quality at several settings. Results vary by photo and browser.
            <span className="mt-2 block">Photo by <a href="https://unsplash.com/photos/man-wearing-white-v-neck-shirt-iFgRcqHznqg" className="underline hover:text-[var(--accent)]">Joseph Gonzalez on Unsplash</a>.</span>
            <Link href="/converter#benchmark" className="mt-2 block text-[var(--accent)] underline">See how JPEG and WebP compare on ten photos</Link>
            <TryCompressionExample />
          </OutputExample>
        </section>
      </CompressorTool>

      <section className="w-full min-w-0 max-w-[900px] mx-auto px-4 pb-16">
        <div className="max-w-[680px] mx-auto text-center mb-10">
          <h2 className="text-[clamp(1.1rem,2vw,1.5rem)] font-black tracking-[-1px] text-[var(--text-primary)] mb-3">
            How to Compress Images Like a Pro
          </h2>
          <p className="text-[0.9rem] text-[var(--text-tertiary)] leading-relaxed">
            Image compression reduces file size by removing redundant data while preserving visual quality.
            Smaller images load faster on websites, send quicker in emails, and take up less storage space.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {[
            { title: "Quality vs File Size", desc: "A higher quality setting usually keeps more detail and produces a larger file. Compare your export at its intended display size and check fine texture, text, and gradients before choosing a lower setting." },
            { title: "Target Size Mode", desc: "Need an image under 100 KB? Enable target size mode and set your goal. The compressor automatically adjusts the quality slider to produce a file at or below the target, reducing dimensions if needed. Impossible targets show an error." },
            { title: "Batch Compression", desc: "Compress multiple images at once to save time. Upload several files, set your quality or target size, and download them all as a ZIP archive. Each image is compressed individually for optimal results." },
            { title: "Lossy vs Lossless", desc: "JPEG compression is lossy -- some data is discarded to reduce size. PNG inputs are transcoded to lossy JPEG or WebP here. Choose WebP to retain transparency." },
          ].map((c) => (
            <div key={c.title} className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5">
              <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-2">{c.title}</h3>
              <p className="text-base text-[var(--text-tertiary)] leading-relaxed m-0">{c.desc}</p>
            </div>
          ))}
        </div>

        <p className="max-w-[680px] mx-auto mb-8 text-center text-base text-[var(--text-tertiary)] leading-relaxed">
          Need to hit a specific upload limit? Read the guide on <Link href="/guides/how-to-compress-image-to-target-size" className="text-[var(--accent)] underline">compressing an image to a target file size</Link> for quality-mode versus target-mode examples, format choices, and a pre-upload checklist.
        </p>

        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 mb-10">
            <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-4">Image Compression Format Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-[0.875rem] border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-subtle)]">
                  <th className="text-left font-bold text-[var(--text-primary)] py-2 pr-4">Format</th>
                  <th className="text-left font-bold text-[var(--text-primary)] py-2 px-3">Compression</th>
                  <th className="text-left font-bold text-[var(--text-primary)] py-2 px-3">Best For</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { fmt: "JPEG", comp: "Lossy", best: "Photos and forms that require JPEG" },
                  { fmt: "WebP", comp: "Lossy", best: "Web images and graphics with transparency" },
                ].map((r) => (
                  <tr key={r.fmt} className="border-b border-[var(--border-subtle)]">
                    <td className="font-semibold text-[var(--text-primary)] py-2.5 pr-4">{r.fmt}</td>
                    <td className="text-[var(--text-tertiary)] py-2.5 px-3">{r.comp}</td>
                    <td className="text-[var(--text-tertiary)] py-2.5 px-3">{r.best}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5">
            <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-2">When to Compress Images</h3>
            <ul className="text-base text-[var(--text-tertiary)] leading-relaxed m-0 pl-5 list-disc space-y-1">
              <li><strong className="text-[var(--text-primary)]">Website performance:</strong> Compress hero images and product photos to improve Core Web Vitals and page load times.</li>
              <li><strong className="text-[var(--text-primary)]">Email attachments:</strong> Most email servers reject files over 25 MB. Compression keeps your images within limits.</li>
              <li><strong className="text-[var(--text-primary)]">Social media uploads:</strong> Platforms like Instagram and LinkedIn have file size caps. Pre-compress to ensure smooth uploads.</li>
              <li><strong className="text-[var(--text-primary)]">Cloud storage:</strong> Reduce backup sizes and save on storage costs by compressing images before archiving.</li>
              <li><strong className="text-[var(--text-primary)]">E-commerce product images:</strong> Compressed product photos load faster on shop pages, improving conversion rates and reducing bounce rates on mobile.</li>
              <li><strong className="text-[var(--text-primary)]">CMS and blog uploads:</strong> Most content management systems have upload limits. Pre-compress to avoid hitting file size caps and keep your media library lean.</li>
            </ul>
          </div>
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5">
            <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-2">Compression Best Practices</h3>
            <ul className="text-base text-[var(--text-tertiary)] leading-relaxed m-0 pl-5 list-disc space-y-1">
              <li>Always keep the original file as a backup before compressing.</li>
              <li>Start at quality 80% and adjust down only if the file is still too large.</li>
              <li>Keep the original PNG for lossless storage. This tool exports lossy JPEG or WebP.</li>
              <li>For website hero images, compress to under 200 KB for fast loading on mobile connections.</li>
              <li>Batch compress before uploading to a content management system to save time.</li>
              <li>Compress thumbnails aggressively (quality 40-50%) — they are small and fast loading matters most.</li>
              <li>Re-compress previously optimized images only if you need even smaller files for a specific use case.</li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5">
            <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-2">Common Compression Myths</h3>
            <ul className="text-base text-[var(--text-tertiary)] leading-relaxed m-0 pl-5 list-disc space-y-1">
              <li><strong className="text-[var(--text-primary)]">Myth: Compression always ruins quality.</strong> Lossy compression can look good at the intended display size. Check small text and fine detail against the original before exporting.</li>
              <li><strong className="text-[var(--text-primary)]">Myth: You should never compress PNG.</strong> PNG inputs are converted to JPEG or WebP. Use WebP for transparency; JPEG adds a white background.</li>
              <li><strong className="text-[var(--text-primary)]">Myth: WebP always beats JPEG.</strong> WebP offers better compression at equivalent quality, but JPEG still wins for compatibility and is better for photographs with subtle gradients at high quality settings.</li>
              <li><strong className="text-[var(--text-primary)]">Myth: Compressing once is enough.</strong> Different platforms and use cases need different file sizes. An image for email should be smaller than one for print. Always compress for the specific medium.</li>
            </ul>
          </div>
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5">
            <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-2">Compression & SEO</h3>
            <ul className="text-base text-[var(--text-tertiary)] leading-relaxed m-0 pl-5 list-disc space-y-1">
              <li>Page speed is a confirmed Google ranking factor — compressed images load faster and improve user experience signals.</li>
              <li>Core Web Vitals track Largest Contentful Paint — hero images that are compressed load before the 2.5-second threshold.</li>
              <li>Google Lighthouse flags images that can be compressed further — passing this audit improves your SEO score.</li>
              <li>Smaller images reduce bandwidth costs for your hosting and improve time-to-interactive for mobile visitors on slow networks.</li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5">
            <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-2">Compression Targets by Use Case</h3>
            <ul className="text-base text-[var(--text-tertiary)] leading-relaxed m-0 pl-5 list-disc space-y-1">
              <li><strong className="text-[var(--text-primary)]">Website hero images:</strong> Target under 200 KB at quality 80%. Use WebP format for best quality-to-size ratio.</li>
              <li><strong className="text-[var(--text-primary)]">Product photos:</strong> Compress to 100-300 KB each. Higher quality (85%) for zoomable images, lower for thumbnails.</li>
              <li><strong className="text-[var(--text-primary)]">Email attachments:</strong> Keep images under 500 KB. Most email clients block images over 5-10 MB total.</li>
              <li><strong className="text-[var(--text-primary)]">Social media uploads:</strong> Social platforms apply their own upload caps and compress images after upload. Pre-compress to 1-5 MB for fast uploads with the least quality loss.</li>
              <li><strong className="text-[var(--text-primary)]">Blog thumbnails:</strong> Compress aggressively to 30-50 KB at quality 60%. Small size matters more than perfection.</li>
            </ul>
          </div>
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5">
            <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-2">Quality Settings Guide</h3>
            <ul className="text-base text-[var(--text-tertiary)] leading-relaxed m-0 pl-5 list-disc space-y-1">
              <li><strong className="text-[var(--text-primary)]">90-100%:</strong> Higher quality, with larger files. Keep the original for archival use.</li>
              <li><strong className="text-[var(--text-primary)]">75-90%:</strong> A starting range for hero images and product photos. Check the file size and preview the export before publishing.</li>
              <li><strong className="text-[var(--text-primary)]">60-75%:</strong> Good quality for general web use. Visible only in side-by-side comparisons. Ideal for blog content and galleries.</li>
              <li><strong className="text-[var(--text-primary)]">40-60%:</strong> Acceptable for thumbnails and previews. Some artifacts visible in gradients and skies.</li>
              <li><strong className="text-[var(--text-primary)]">Below 40%:</strong> Heavy compression for extreme size reduction. Suitable for placeholder images, small thumbnails, and low-bandwidth scenarios.</li>
            </ul>
          </div>
        </div>

        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 mt-6">
          <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-2">Private & Secure Compression</h3>
          <p className="text-base text-[var(--text-tertiary)] leading-relaxed m-0">
            All image compression happens locally in your browser using the Canvas API. Your files are never uploaded to any server.
          </p>
        </div>
        <p className="text-base text-[var(--text-tertiary)] text-center mt-8">Last updated: December 2026</p>
        <div className="mt-8 pt-6 border-t border-[var(--border-subtle)]">
          <p className="text-base text-[var(--text-tertiary)] text-center">
            Learn more: <Link href="/guides/social-media-image-sizes-2027" className="text-[var(--accent)] no-underline hover:underline">Social Media Image Sizes 2027</Link> · <Link href="/guides/instagram-feed-sizes-2027" className="text-[var(--accent)] no-underline hover:underline">Instagram Image Sizes</Link> · <Link href="/guides/linkedin-image-sizes-2027" className="text-[var(--accent)] no-underline hover:underline">LinkedIn Image Sizes</Link>
          </p>
        </div>
      </section>
    </>
  );
}

