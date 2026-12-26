import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { getImageProps, type ImageProps } from "next/image";
import {
  ArrowRightIcon,
  ArrowSquareOutIcon,
  ChartBarIcon,
  CheckIcon,
  ClockCounterClockwiseIcon,
  EyeIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react/dist/ssr";
import { BreadcrumbSchema, JsonLd } from "@/components/schema-scripts";
import { PlatformIcon } from "@/components/platform-icon";
import { ToolGlyph } from "@/components/tool-glyph";
import { SquareOutputExample } from "@/components/guides/square-output-example";
import { TOOL_CATALOG } from "@/data/tool-catalog";
import { FOUNDER_NAME, FOUNDER_URL, SITE_URL as SITE } from "@/lib/constants";

const DESCRIPTION =
  "SquarePic is a free browser image editor by SevenOneLabs, managed by Shivam (7shivam1.blog). Crop, upscale, compress, and convert photos locally.";

export const metadata: Metadata = pageMetadata({
  title: "About SquarePic",
  description: DESCRIPTION,
  path: "/about",
});

function ExampleImage(props: ImageProps) {
  const { style, ...image } = getImageProps(props).props;
  void style;
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...image} alt={props.alt} />;
}

function toolIcon(href: string) {
  return TOOL_CATALOG.find((tool) => tool.href === href)?.icon ?? "";
}

const TOOLS = [
  {
    href: "/",
    title: "Square Image",
    desc: "Fit a rectangular photo into a square with blur, solid, or transparent padding.",
    badge: "Start here",
  },
  {
    href: "/cropper",
    title: "Image Cropper",
    desc: "Frame precisely with free-form cropping or preset aspect ratios.",
  },
  {
    href: "/upscaler",
    title: "4K Image Upscaler",
    desc: "Enlarge 2×, 3×, 4× or up to a 3840 px edge — entirely in the browser.",
  },
  {
    href: "/compressor",
    title: "Image Compressor",
    desc: "Shrink by quality or aim for an exact file-size target.",
  },
];

const HERO_FRAMES = [
  {
    src: "/examples/portrait-source.webp",
    tag: "Original",
    label: "900 × 1350 portrait",
    alt: "Original portrait photo of a woman in a white shirt against a light gray background",
    width: 900,
    height: 1350,
    aspect: "aspect-[2/3]",
  },
  {
    src: "/examples/portrait-fit.webp",
    tag: "Fit",
    label: "1350 × 1350 square",
    alt: "The full portrait fitted into a square with background added on both sides",
    width: 1350,
    height: 1350,
    aspect: "aspect-square",
  },
  {
    src: "/examples/portrait-crop.webp",
    tag: "Crop",
    label: "1350 × 1350 square",
    alt: "The portrait cropped to a square with the top and bottom trimmed",
    width: 1350,
    height: 1350,
    aspect: "aspect-square",
  },
];

const PROOF_LINKS = [
  {
    href: "/converter#benchmark",
    title: "Format comparison",
    desc: "Ten public photos, their converted files, and a measurement spreadsheet.",
    external: false,
  },
  {
    href: "/editorial-standards",
    title: "Editorial standards",
    desc: "How tools are tested and how guide sources are checked and dated.",
    external: false,
  },
  {
    href: "https://github.com/Sevenonelabs/square_pic",
    title: "Open source",
    desc: "The editor's drawing, encoding, and export code is public on GitHub.",
    external: true,
  },
  {
    href: "/updates",
    title: "Updates & corrections",
    desc: "Recent tool changes and confirmed corrections, recorded in one place.",
    external: false,
  },
];

const eyebrow = "m-0 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]";
const h2 = "m-0 text-[clamp(1.35rem,2.2vw,1.75rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--text-primary)]";

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "About", url: `${SITE}/about` }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About SquarePic",
          description: DESCRIPTION,
          url: `${SITE}/about`,
          dateModified: "2026-12-24",
          isPartOf: { "@type": "WebSite", name: "SquarePic", url: SITE },
          mainEntity: { "@id": `${SITE}/author/sevenonelabs#organization` },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": `${SITE}/author/sevenonelabs#organization`,
          name: "SevenOneLabs",
          url: `${SITE}/author/sevenonelabs`,
          logo: `${SITE}/images/logo-256.png`,
          sameAs: ["https://github.com/Sevenonelabs"],
          founder: { "@type": "Person", name: FOUNDER_NAME, url: FOUNDER_URL },
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: "support@squarepic.io",
            url: `${SITE}/support#contact-form`,
          },
        }}
      />

      <div className="mx-auto w-full max-w-[1000px] px-4 pb-16 pt-8 max-md:pt-6">
        {/* Hero */}
        <section
          aria-labelledby="about-title"
          className="grid gap-10 border-b border-[var(--border-subtle)] pb-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center"
        >
          <div>
            <p className={eyebrow}>About SquarePic</p>
            <h1
              id="about-title"
              className="mb-4 mt-3 text-balance text-[clamp(2rem,4.4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]"
            >
              Fit the whole photo. Keep it on your device.
            </h1>
            <p className="m-0 max-w-[560px] text-pretty text-[17px] leading-relaxed text-[var(--text-secondary)]">
              SquarePic is a free browser image editor built by{" "}
              <Link href="/author/sevenonelabs" className="font-medium text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-2 hover:decoration-[var(--accent)]">
                SevenOneLabs
              </Link>{" "}
              and managed by {FOUNDER_NAME}. It started with one practical question: how do you fit a
              rectangular photo into a square without cutting off the subject? The answer is a preview
              you can check before downloading — with no uploads, no account, and no watermark.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center gap-2 bg-[var(--primary)] px-5 text-sm font-semibold text-[var(--primary-fg)] no-underline transition-colors hover:bg-[var(--primary-hover)]"
              >
                Make a square image
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <a
                href="#portrait-example"
                className="inline-flex min-h-11 items-center gap-2 border border-[var(--border-strong)] px-5 text-sm font-semibold text-[var(--text-primary)] no-underline transition-colors hover:bg-[var(--hover)]"
              >
                Compare fit vs. crop
              </a>
            </div>

            <ul className="m-0 mt-8 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-[13px] text-[var(--text-secondary)]">
              {["Runs in your browser", "Open source", "Free, no sign-up"].map((fact) => (
                <li key={fact} className="flex items-center gap-2">
                  <CheckIcon aria-hidden="true" size={14} weight="bold" className="shrink-0 text-[var(--accent)]" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          <figure className="m-0 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <div className="grid grid-cols-[0.82fr_1fr_1fr] items-end gap-3">
              {HERO_FRAMES.map((frame) => (
                <div key={frame.tag}>
                  <div className={`relative ${frame.aspect} overflow-hidden border border-[var(--border)] bg-[var(--bg-stage)]`}>
                    <span className="absolute left-2 top-2 z-10 bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                      {frame.tag}
                    </span>
                    <ExampleImage
                      src={frame.src}
                      alt={frame.alt}
                      width={frame.width}
                      height={frame.height}
                      sizes="(max-width: 1023px) 30vw, 150px"
                      className="size-full object-cover"
                    />
                  </div>
                  <p className="m-0 mt-2 text-[11px] font-medium leading-snug text-[var(--text-secondary)]">{frame.label}</p>
                </div>
              ))}
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[var(--border-subtle)] pt-3 text-xs leading-relaxed text-[var(--text-tertiary)]">
              <span>One portrait, two valid answers: pad to fit or crop to fill.</span>
              <a
                href="https://unsplash.com/photos/IF9TK5Uy-KI"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-tertiary)] underline hover:text-[var(--text-primary)]"
              >
                Photo: Jake Nackos
              </a>
            </figcaption>
          </figure>
        </section>

        {/* Tools */}
        <section id="tools" aria-labelledby="tools-title" className="scroll-mt-8 py-12">
          <div className="mb-7 max-w-[620px]">
            <p className={eyebrow}>The toolkit</p>
            <h2 id="tools-title" className={`${h2} mt-3`}>
              Four tools, one browser tab
            </h2>
            <p className="m-0 mt-3 text-[15px] leading-relaxed text-[var(--text-tertiary)]">
              Pick a tool, drop in a photo, and check the live preview before exporting. The editor
              handles the everyday jobs without sending your files anywhere.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLS.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex flex-col border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 no-underline transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]"
              >
                <div className="mb-4 flex items-start justify-between gap-2">
                  <span className="grid size-10 shrink-0 place-items-center bg-[var(--accent-soft)] text-[var(--accent)]">
                    <ToolGlyph path={toolIcon(tool.href)} size={20} />
                  </span>
                  {tool.badge && (
                    <span className="border border-[var(--accent)]/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <h3 className="m-0 text-[15px] font-semibold leading-snug text-[var(--text-primary)]">
                  {tool.title}
                </h3>
                <p className="m-0 mb-5 mt-1.5 flex-1 text-[13px] leading-relaxed text-[var(--text-tertiary)]">
                  {tool.desc}
                </p>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--accent)]">
                  Open tool
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                    &rarr;
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Privacy */}
        <section
          aria-labelledby="privacy-title"
          className="grid gap-5 border border-[var(--border)] bg-[var(--bg-surface)] p-6 md:grid-cols-[auto_1fr] md:gap-6 md:p-8"
        >
          <span className="grid size-12 place-items-center bg-[var(--accent-soft)] text-[var(--accent)]">
            <ShieldCheckIcon aria-hidden="true" size={26} />
          </span>
          <div>
            <h2 id="privacy-title" className={`${h2} mb-3`}>
              Your photos stay on your device
            </h2>
            <p className="m-0 max-w-[720px] text-[15px] leading-relaxed text-[var(--text-secondary)]">
              SquarePic decodes, edits, and exports images in your browser using HTML5 Canvas. Your
              files are not uploaded to a server, and you do not need an account to use any tool.
            </p>
            <p className="m-0 mt-3 max-w-[720px] text-[13px] leading-relaxed text-[var(--text-tertiary)]">
              Large exports can run out of memory, especially on a phone — save your work before
              closing the tab and keep your original. Loading any page makes network requests; read
              our{" "}
              <Link href="/privacy" className="text-[var(--accent)] underline">
                privacy policy
              </Link>{" "}
              for how analytics and third-party services are handled.
            </p>
          </div>
        </section>

        {/* Vision & Mission */}
        <section id="vision" aria-labelledby="vision-title" className="border-b border-[var(--border-subtle)] py-12">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className={`${eyebrow} flex items-center gap-1.5`}>
                <EyeIcon aria-hidden="true" size={14} />
                Our Vision
              </p>
              <h2 id="vision-title" className={`${h2} mt-3`}>
                Fast, private image tools that respect your device
              </h2>
              <p className="m-0 mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Our vision for SquarePic is simple: everyday image editing should feel instant,
                transparent, and private. You should not have to create an account, install heavy
                desktop software, or upload personal photos to an unknown server just to make a
                photo square, compress a JPEG, or convert an image to 300 DPI.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <h3 className="m-0 text-base font-semibold text-[var(--text-primary)]">What guides our roadmap</h3>
              <ul className="m-0 mt-3 list-disc space-y-2 pl-4 text-sm leading-relaxed text-[var(--text-tertiary)]">
                <li><strong className="text-[var(--text-primary)]">Local-first processing:</strong> Keep decoding, editing, and exporting inside your browser whenever possible.</li>
                <li><strong className="text-[var(--text-primary)]">Clear documentation:</strong> Explain every tool&apos;s controls, formats, and limits in dedicated <Link href="/docs" className="text-[var(--accent)] underline">documentation pages</Link>.</li>
                <li><strong className="text-[var(--text-primary)]">Honest, verifiable results:</strong> Publish open-source code, real file comparisons, and dated platform guides.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Portrait example */}
        <section id="portrait-example" aria-labelledby="example-title" className="scroll-mt-8 py-12">
          <div className="mx-auto max-w-[760px]">
            <div className="mb-2 max-w-[680px]">
              <p className={eyebrow}>Worked example</p>
              <h2 id="example-title" className={`${h2} mt-3`}>
                See why fit and crop give different results
              </h2>
              <p className="m-0 mt-3 text-[15px] leading-relaxed text-[var(--text-tertiary)]">
                Take a 900 × 1350 portrait. A centered square crop trims 225 rows from the top and
                bottom before resizing. Fitting the entire photo into a 1350 × 1350 square adds 225
                pixels on each side instead. Download both versions below and judge the framing
                yourself.
              </p>
            </div>
            <SquareOutputExample compact kind="portrait" />
          </div>
        </section>

        {/* Founder and proof */}
        <section
          aria-labelledby="team-title"
          className="grid gap-8 border-t border-[var(--border-subtle)] pt-12 lg:grid-cols-[0.85fr_1.15fr]"
        >
          <div className="self-start border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <p className={eyebrow}>Who builds it</p>
            <div className="mt-5 flex items-center gap-4">
              <ExampleImage
                src="/images/founder-shivam.png"
                alt="Shivam, founder of SevenOneLabs and creator of SquarePic"
                width={64}
                height={64}
                className="size-16 shrink-0 rounded-xl border border-[var(--border)] object-cover"
              />
              <div>
                <h2 id="team-title" className="m-0 text-lg font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                  {FOUNDER_NAME}
                </h2>
                <p className="m-0 text-[13px] text-[var(--text-tertiary)]">Founder, SevenOneLabs</p>
              </div>
            </div>
            <p className="m-0 mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              SquarePic is designed, built, and maintained by SevenOneLabs, the studio run by{" "}
              {FOUNDER_NAME}. He writes about software and the web at{" "}
              <a
                href={FOUNDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-2 hover:decoration-[var(--accent)]"
              >
                7shivam1.blog
              </a>
              , and the editor&apos;s source stays public.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
              <Link href="/author/sevenonelabs" className="text-[var(--accent)] no-underline hover:underline">
                About SevenOneLabs &rarr;
              </Link>
              <a
                href="https://github.com/Sevenonelabs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--accent)] no-underline hover:underline"
              >
                <PlatformIcon platform="github" className="size-4 shrink-0" />
                GitHub
                <ArrowSquareOutIcon aria-hidden="true" size={13} />
              </a>
            </div>
          </div>

          <div>
            <h2 className={`${h2} mb-6`}>How to check our results</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROOF_LINKS.map((item) => {
                const icon =
                  item.href === "/converter#benchmark" ? (
                    <ChartBarIcon size={17} aria-hidden="true" />
                  ) : item.href === "/editorial-standards" ? (
                    <ShieldCheckIcon size={17} aria-hidden="true" />
                  ) : item.external ? (
                    <PlatformIcon platform="github" size={17} />
                  ) : (
                    <ClockCounterClockwiseIcon size={17} aria-hidden="true" />
                  );
                const inner = (
                  <>
                    <div className="mb-2 flex items-center gap-2.5">
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                        {icon}
                      </span>
                      <h3 className="m-0 flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)]">
                        {item.title}
                        <ArrowRightIcon aria-hidden="true" size={13} className="text-[var(--accent)] transition-transform group-hover:translate-x-0.5" />
                      </h3>
                    </div>
                    <p className="m-0 text-[13px] leading-relaxed text-[var(--text-tertiary)]">{item.desc}</p>
                  </>
                );
                return item.external ? (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 no-underline transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]"
                  >
                    {inner}
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group block border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 no-underline transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]"
                  >
                    {inner}
                  </Link>
                );
              })}
            </div>
            <p className="m-0 mt-5 text-[13px] leading-relaxed text-[var(--text-tertiary)]">
              Spot an incorrect size or a result that looks wrong?{" "}
              <Link href="/support#contact-form" className="font-medium text-[var(--accent)] underline">
                Report it to SevenOneLabs
              </Link>{" "}
              with the page, browser, source dimensions, settings, and expected result. A public
              sample filename is enough to reproduce an example — please keep private photos out of
              your message.
            </p>
          </div>
        </section>

        {/* Final CTA */}
        <section
          aria-labelledby="cta-title"
          className="mt-12 flex flex-col items-start justify-between gap-5 bg-[var(--primary)] p-6 text-[var(--primary-fg)] md:flex-row md:items-center md:p-8"
        >
          <div>
            <h2 id="cta-title" className="m-0 text-[clamp(1.25rem,2.2vw,1.6rem)] font-semibold tracking-[-0.02em]">
              Try it with one photo
            </h2>
            <p className="m-0 mt-1.5 max-w-[460px] text-sm leading-relaxed text-[var(--primary-fg)]/75">
              Drop in an image, pick fit or crop, and check the preview before you download.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-4">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 bg-[var(--primary-fg)] px-5 text-sm font-semibold text-[var(--primary)] no-underline transition-opacity hover:opacity-90"
            >
              Open the square editor
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              href="/#tools"
              className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--primary-fg)]/85 underline decoration-[var(--primary-fg)]/35 underline-offset-4 transition-colors hover:text-[var(--primary-fg)] hover:decoration-[var(--primary-fg)]"
            >
              Browse all tools
            </Link>
          </div>
        </section>

        <p className="m-0 mt-6 text-xs text-[var(--text-tertiary)]">
          Last reviewed December 24, 2026 · Built by SevenOneLabs.
        </p>
      </div>
    </>
  );
}
