import { GUIDES } from "@/data/guides";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbSchema, JsonLd } from "@/components/schema-scripts";
import { FOUNDER_NAME, FOUNDER_URL, SITE_URL as SITE } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  "title": "SevenOneLabs: The Team Behind SquarePic",
  "description": "Learn how SevenOneLabs, managed by Shivam (7shivam1.blog), builds SquarePic, tests image exports and checks social media sizing guidance.",
  "path": "/author/sevenonelabs"
});

export default function AuthorPage() {
  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Home", url: SITE },
        { name: "SevenOneLabs", url: `${SITE}/author/sevenonelabs` },
      ]} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        name: "SevenOneLabs",
        description: "The software development lab behind SquarePic.",
        url: `${SITE}/author/sevenonelabs`,
        mainEntity: {
          "@type": "Organization",
          "@id": `${SITE}/author/sevenonelabs#organization`,
          name: "SevenOneLabs",
          url: `${SITE}/author/sevenonelabs`,
          sameAs: ["https://github.com/Sevenonelabs"],
          founder: { "@type": "Person", name: FOUNDER_NAME, url: FOUNDER_URL },
        },
      }} />
      <article className="max-w-[680px] w-full mx-auto px-4 py-8">
        <div className="mb-8">
          <span className="text-[0.875rem] font-bold tracking-[0.12em] text-[var(--accent)] bg-[var(--accent)]/8 border border-[var(--accent)]/15 px-2 py-0.5 rounded-sm">
            AUTHOR
          </span>
          <h1 className="text-[1.8rem] font-extrabold tracking-tight mt-3 mb-2">SevenOneLabs</h1>
          <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed m-0">
            SevenOneLabs builds SquarePic and publishes its image editing guides under this shared byline. It is managed by {FOUNDER_NAME}, who also writes at <a href={FOUNDER_URL} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] underline">www.7shivam1.blog</a>.
          </p>
        </div>

        <section className="mb-8 space-y-4 leading-relaxed text-[var(--text-secondary)] [&_a]:text-[var(--accent)] [&_a]:underline">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Development and testing</h2>
          <p>Our work on SquarePic includes the canvas renderer, browser image encoders and preset dimensions. Browse the <a href="https://github.com/Sevenonelabs">SevenOneLabs GitHub profile</a> or follow the <a href="https://github.com/Sevenonelabs/square_pic/commits/master/">project history</a> to see changes to the tools.</p>
          <p>For the <Link href="/converter#benchmark">format comparison</Link>, we ran SquarePic’s converter on ten public samples, reopened each export and compared its dimensions, byte count and decoded pixels with the original. The downloads let you check a result in your own browser.</p>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">How we handle size recommendations</h2>
          <p>The <Link href="/guides/social-media-image-sizes-2027">platform guide</Link> distinguishes published requirements from our working canvas sizes. We link the sources and record when they were checked. When a help page requires sign-in, we flag the gap. A successful export only verifies the file we produced.</p>
          <p>For corrections, include the guide URL, the affected placement and a link to the current platform documentation. For export issues, include the sample name and browser. <Link href="/support#contact-form">Send a correction</Link>. Our full process is documented in the <Link href="/editorial-standards">editorial standards</Link>, and confirmed changes are listed on the <Link href="/updates">updates page</Link>.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-[1.1rem] font-extrabold text-[var(--text-primary)] mb-4">Guides by SevenOneLabs</h2>
          <div className="flex flex-col gap-4">
            {GUIDES.map((g) => (
              <Link
                key={g.path}
                href={g.path}
                className="group block bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-4 no-underline transition-all duration-300 hover:bg-[var(--hover)] hover:border-[var(--border)] hover:-translate-y-0.5"
              >
                <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-1 group-hover:text-[var(--accent)] transition-colors">{g.title}</h3>
                <p className="text-base text-[var(--text-tertiary)] leading-relaxed m-0">{g.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5">
          <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-2">Open Source</h3>
          <p className="text-base text-[var(--text-tertiary)] leading-relaxed m-0">
            SquarePic is open source. View the code, report issues, or contribute on{" "}
            <a href="https://github.com/Sevenonelabs/square_pic" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] no-underline hover:underline">GitHub</a>.{" "}
            Questions or feedback? Use the{" "}
            <Link href="/support#contact-form" className="text-[var(--accent)] no-underline hover:underline">SquarePic support contact form</Link>.
          </p>
        </div>
      </article>
    </>
  );
}
