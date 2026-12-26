import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeftIcon,
  CameraIcon,
  FlaskIcon,
  MagnifyingGlassIcon,
  PencilSimpleIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "@phosphor-icons/react/dist/ssr";
import { PlatformIcon } from "@/components/platform-icon";
import { BreadcrumbSchema, JsonLd } from "@/components/schema-scripts";
import { pageMetadata } from "@/lib/seo";
import { FOUNDER_NAME, FOUNDER_URL, SITE_URL } from "@/lib/constants";

const PATH = "/editorial-standards";
const TITLE = "Editorial Standards and Testing";
const DESCRIPTION =
  "How SevenOneLabs researches, tests, dates and corrects SquarePic's image tools and guides, and how advertising stays separate from editorial work.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const link = "text-[var(--accent)] underline";
const heading = "flex items-center gap-2 text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";

export default function EditorialStandardsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Editorial standards", url: `${SITE_URL}${PATH}` },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: TITLE,
          description: DESCRIPTION,
          url: `${SITE_URL}${PATH}`,
          dateModified: "2026-12-26",
          isPartOf: { "@type": "WebSite", name: "SquarePic", url: SITE_URL },
        }}
      />
      <article className="max-w-[680px] w-full mx-auto px-4 py-10 text-base text-[var(--text-tertiary)] leading-relaxed [&_a]:text-[var(--accent)] [&_a]:underline">
        <Link href="/about" className={`inline-flex min-h-11 items-center gap-1.5 ${link} !no-underline hover:!underline`}>
          <ArrowLeftIcon size={15} aria-hidden="true" />
          About SquarePic
        </Link>
        <h1 className="text-3xl text-[var(--text-primary)] font-extrabold tracking-tight mt-2 mb-4">
          Editorial standards and testing
        </h1>
        <p className="mb-6">
          SquarePic publishes browser image tools and practical guides about image sizes, compression, printing and
          social platforms. This page explains who prepares that material, how it is checked before publishing and how
          errors are corrected.
        </p>

        <h2 className={heading}>
          <UsersIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
          Who writes and builds SquarePic
        </h2>
        <p>
          SquarePic is built and maintained by <Link href="/author/sevenonelabs">SevenOneLabs</Link>, managed by{" "}
          {FOUNDER_NAME} (<a href={FOUNDER_URL} target="_blank" rel="noopener noreferrer">{FOUNDER_URL.replace("https://www.", "").replace("https://", "")}</a>).
          The tools are open source, so the drawing, encoding and export code can be inspected in the{" "}
          <a href="https://github.com/Sevenonelabs/square_pic" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1"><PlatformIcon platform="github" className="size-3.5 shrink-0" />SquarePic repository</a>.
        </p>

        <h2 className={heading}>
          <FlaskIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
          How tools are tested
        </h2>
        <p>
          Each image tool runs in the browser and is checked against real exported files rather than screenshots alone.
          We upload sample images, export every supported format, reopen the downloads and compare dimensions, alpha
          channel and byte size with the source. When a browser cannot produce a format reliably, that output is removed
          instead of being offered with a misleading extension.
        </p>
        <p className="mt-3">
          Several pages contain reproducible results you can repeat yourself: the{" "}
          <Link href="/converter#benchmark">ten-photo format comparison</Link> includes originals, converted files and
          measured sizes, and the worked examples in guides reference the same sample images and settings as the live
          editor.
        </p>

        <h2 className={heading}>
          <CameraIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
          Where the example photos come from
        </h2>
        <p>
          Our fit-and-crop examples use a{" "}
          <a href="https://unsplash.com/photos/woman-in-white-crew-neck-shirt-smiling-IF9TK5Uy-KI">portrait by Jake Nackos</a> and a{" "}
          <a href="https://unsplash.com/photos/unpaired-red-nike-sneaker-164_6wVEHfI">sneaker photo by Ryan Waring</a>,
          both published under the <a href="https://unsplash.com/license" className="inline-flex items-center gap-1"><PlatformIcon platform="unsplash" className="size-3.5 shrink-0" />Unsplash License</a>.
          For the ten-photo conversion test, the <Link href="/converter#sources">credits beside the measurements</Link>{" "}
          identify the creator or source and the usage terms for each original. The downloadable exports let you compare
          the edited images with those originals.
        </p>

        <h2 className={heading}>
          <MagnifyingGlassIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
          How guides are researched
        </h2>
        <ul className="list-disc pl-5 space-y-2 mt-3">
          <li>
            <strong className="text-[var(--text-primary)]">Primary sources first.</strong> Platform dimensions, file
            limits and print rules are taken from the platform&apos;s own help or specification pages, which are linked
            on the guide.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">Requirements are labelled.</strong> Published platform
            requirements are distinguished from SquarePic working canvases and presets. A working canvas is a practical
            export size, not a claim that the platform requires it.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">Gaps are stated.</strong> If a help page requires sign-in or
            cannot be checked, the guide says so instead of filling the gap with a guess.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">Dates are recorded.</strong> Guides show when they were
            published, when they were last reviewed and when their sources were checked.
          </li>
        </ul>

        <h2 className={heading}>
          <PencilSimpleIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
          Corrections and updates
        </h2>
        <p>
          When a platform changes a specification or a reader reports a mistake, we verify the current source, correct
          the page and update its review date. Substantial changes are recorded on the{" "}
          <Link href="/updates">updates and corrections page</Link>. To report a problem, include the page URL, the
          affected claim or tool, your browser and the expected result. Use the{" "}
          <Link href="/support#contact-form">support contact form</Link> or email{" "}
          <a href="mailto:support@squarepic.io">support@squarepic.io</a>. Please do not send private photos or personal
          documents; a public sample file or a short description is enough.
        </p>

        <h2 className={heading}>
          <ShieldCheckIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
          Advertising and independence
        </h2>
        <p>
          SquarePic does not display ads. If advertising is introduced later, placements will be labelled
          &ldquo;Advertisement&rdquo;, stay outside the editing canvas and never change tool results, guide
          recommendations or source citations. Read the <Link href="/privacy">privacy policy</Link> for details about
          analytics and privacy choices.
        </p>
        <p className="mt-3">
          We do not accept payment for links, rankings or positive coverage in guides.
        </p>
      </article>
    </>
  );
}
