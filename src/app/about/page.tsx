import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbSchema, JsonLd } from "@/components/schema-scripts";
import { FOUNDER_NAME, FOUNDER_URL, SITE_URL as SITE } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  "title": "About SquarePic",
  "description": "Meet SquarePic, the free image editor from SevenOneLabs, managed by Shivam (7shivam1.blog). Resize, crop, compress, and convert photos locally in your browser.",
  "path": "/about"
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "About", url: `${SITE}/about` }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "AboutPage", name: "About SquarePic", description: "SquarePic is a free online tool that crops and creates images into square format for social media. Make any image square for Instagram and social media.", url: `${SITE}/about` }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${SITE}/author/sevenonelabs#organization`,
        name: "SevenOneLabs",
        url: `${SITE}/author/sevenonelabs`,
        sameAs: ["https://github.com/Sevenonelabs"],
        founder: { "@type": "Person", name: FOUNDER_NAME, url: FOUNDER_URL },
      }} />
      <article className="max-w-[680px] w-full mx-auto px-4 py-10 space-y-5 leading-relaxed text-[var(--text-secondary)] [&_a]:text-[var(--accent)] [&_a]:underline [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[var(--text-primary)] [&_h2]:pt-4">
        <h1 className="text-3xl text-[var(--text-primary)] font-extrabold tracking-tight">About SquarePic</h1>
        <p>SquarePic is a free browser image editor built by <Link href="/author/sevenonelabs">SevenOneLabs</Link> and managed by {FOUNDER_NAME} (<a href={FOUNDER_URL} target="_blank" rel="noopener noreferrer">7shivam1.blog</a>). Its starting point is a practical question. How do you fit a rectangular photo into a square without cutting off the subject?</p>
        <h2>Who manages SquarePic</h2>
        <p>{FOUNDER_NAME} manages SquarePic and SevenOneLabs. He also writes about software and the web at <a href={FOUNDER_URL} target="_blank" rel="noopener noreferrer">www.7shivam1.blog</a>. The tools are built around a simple preference: image editing should happen on your own device, with clear results you can verify before downloading.</p>
        <p>Try the <Link href="/#fit-crop-comparison">portrait example</Link>. A centered square crop of a 900 × 1350 portrait discards 225 rows at each end before resizing. Fitting the entire photo into a 1350 × 1350 square adds 225 pixels on either side. You can download both versions to judge the framing.</p>
        <h2>What the editor can change</h2>
        <p>Use the <Link href="/cropper">cropper</Link> for framing, the <Link href="/upscaler">upscaler</Link> for pixel dimensions and the <Link href="/compressor">compressor</Link> for upload limits. If a printer asks for 300 DPI, check the pixel count first. Changing the density tag alone leaves the picture unchanged.</p>
        <h2>Where your photo goes</h2>
        <p>The tools decode and process selected files in your browser. Images stay on your device unless you choose to share them. Large exports can run out of memory, especially on a phone. Save your work before closing the tab and keep your original.</p>
        <p>Loading a page makes network requests. Read our <Link href="/privacy">privacy policy</Link> for information about analytics, third-party services and the contact form.</p>
        <h2>How to check our results</h2>
        <p>Our <Link href="/converter#benchmark">ten-photo format comparison</Link> includes each original, the converted files and a measurement spreadsheet. The public <a href="https://github.com/Sevenonelabs/square_pic">SquarePic repository</a> shows how the editor draws and exports images.</p>
        <p>Our <Link href="/editorial-standards">editorial standards</Link> explain how tools are tested, how guide sources are checked and how advertising stays separate from editorial work. Recent tool and guide changes are recorded on the <Link href="/updates">updates page</Link>.</p>
        <p>Spot an incorrect size or a different result? <Link href="/support#contact-form">Report it to SevenOneLabs</Link> with the page, browser, source dimensions, settings and expected result. A public sample filename is enough to reproduce an example. Please keep private photos out of your message.</p>
      </article>
    </>
  );
}
