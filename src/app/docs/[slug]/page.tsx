import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowsLeftRightIcon,
  BookOpenTextIcon,
  CheckCircleIcon,
  CpuIcon,
  ExportIcon,
  FileImageIcon,
  ImagesIcon,
  InfoIcon,
  LightbulbIcon,
  ListChecksIcon,
  QuestionIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  StackIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react/dist/ssr";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL as SITE } from "@/lib/constants";
import { BreadcrumbSchema, JsonLd } from "@/components/schema-scripts";
import { getToolDocBySlug, TOOL_DOCS } from "@/data/tool-docs";
import { TOOL_CATALOG } from "@/data/tool-catalog";
import { ToolGlyph } from "@/components/tool-glyph";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return TOOL_DOCS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = getToolDocBySlug(slug);
  if (!doc) return {};
  return pageMetadata({
    title: `${doc.title} Docs`,
    description: doc.summary.slice(0, 158),
    path: `/docs/${doc.slug}`,
  });
}

export default async function ToolDocPage({ params }: Props) {
  const { slug } = await params;
  const doc = getToolDocBySlug(slug);
  if (!doc) notFound();

  const catalogEntry = TOOL_CATALOG.find((t) => t.href === doc.toolHref);
  const related = TOOL_DOCS.filter((d) => d.category === doc.category && d.slug !== doc.slug).slice(0, 3);

  const tocItems = [
    { href: "#overview", label: "Overview" },
    ...(doc.visualExample ? [{ href: "#visual-example", label: "Visual Example" }] : []),
    { href: "#how-it-works", label: "How It Works Locally" },
    { href: "#use-cases", label: "When to Use" },
    { href: "#controls", label: "Controls & Options" },
    { href: "#usage", label: "Step-by-Step Usage" },
    { href: "#tips", label: "Best Practices" },
    { href: "#limits", label: "Limits & Privacy" },
    ...(doc.faqs.length > 0 ? [{ href: "#faqs", label: "FAQs" }] : []),
  ];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE },
          { name: "Documentation", url: `${SITE}/docs` },
          { name: doc.title, url: `${SITE}/docs/${doc.slug}` },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: `${doc.title} Documentation`,
          description: doc.summary,
          url: `${SITE}/docs/${doc.slug}`,
          dateModified: "2026-12-26",
          author: { "@type": "Organization", name: "SevenOneLabs", url: `${SITE}/author/sevenonelabs` },
          isPartOf: { "@type": "WebSite", name: "SquarePic", url: SITE },
        }}
      />
      {doc.faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: doc.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }}
        />
      )}

      <article className="mx-auto w-full max-w-[1000px] px-4 pb-16 pt-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/docs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] no-underline hover:underline"
          >
            <ArrowLeftIcon size={15} aria-hidden="true" />
            All tool documentation
          </Link>
          <Link
            href={doc.toolHref}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--primary)] px-4 text-sm font-semibold text-[var(--primary-fg)] no-underline transition-colors hover:bg-[var(--primary-hover)]"
          >
            Open {doc.title}
            <ArrowRightIcon size={15} aria-hidden="true" />
          </Link>
        </div>

        <header className="mb-8 border-b border-[var(--border-subtle)] pb-6">
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            Tool Reference
          </p>
          <div className="mb-3 mt-2.5 flex items-center gap-3.5">
            {catalogEntry && (
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <ToolGlyph path={catalogEntry.icon} size={22} filled={catalogEntry.iconFilled} />
              </span>
            )}
            <h1 className="m-0 text-[clamp(1.75rem,3.4vw,2.4rem)] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
              {doc.title}
            </h1>
          </div>
          <p className="m-0 max-w-[740px] text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {doc.summary}
          </p>
          <p className="m-0 mt-2 text-xs text-[var(--text-tertiary)]">
            Updated <time dateTime="2026-12-26">December 26, 2026</time> · Checked against SquarePic source code
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                <ShieldCheckIcon size={14} className="text-[var(--accent)]" aria-hidden="true" />
                Processing
              </span>
              <span className="mt-1 block text-sm font-semibold text-[var(--text-primary)]">
                100% Local Browser
              </span>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                <StackIcon size={14} className="text-[var(--accent)]" aria-hidden="true" />
                Batch Mode
              </span>
              <span className="mt-1 block text-sm font-semibold text-[var(--text-primary)]">
                {doc.batchSupported ? "Multiple files" : "Single image"}
              </span>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                <FileImageIcon size={14} className="text-[var(--accent)]" aria-hidden="true" />
                Input Formats
              </span>
              <span className="mt-1 block text-xs leading-snug text-[var(--text-secondary)]">
                {doc.formats.input}
              </span>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                <ExportIcon size={14} className="text-[var(--accent)]" aria-hidden="true" />
                Export Formats
              </span>
              <span className="mt-1 block text-xs leading-snug text-[var(--text-secondary)]">
                {doc.formats.output}
              </span>
            </div>
          </div>
        </header>

        <nav aria-label="On this page" className="mb-8 flex flex-wrap gap-2 lg:hidden">
          {tocItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] no-underline transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_230px] lg:items-start">
          <div className="space-y-9">
            <section id="overview" className="scroll-mt-8">
              <h2 className="mb-2.5 flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
                <InfoIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
                Overview
              </h2>
              <p className="m-0 text-[15px] leading-relaxed text-[var(--text-tertiary)]">
                {doc.overview}
              </p>
            </section>

            {doc.visualExample && (
              <section id="visual-example" className="scroll-mt-8">
                <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
                  <ImagesIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
                  Visual Example
                </h2>
                <figure className="m-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                  <div className={`grid gap-3 ${doc.visualExample.beforeSrc ? "sm:grid-cols-2" : "grid-cols-1"}`}>
                    {doc.visualExample.beforeSrc && (
                      <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-stage)] p-2">
                        <span className="mb-1.5 inline-block rounded bg-black/60 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                          {doc.visualExample.beforeLabel ?? "Before"}
                        </span>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={doc.visualExample.beforeSrc}
                          alt={`${doc.title} input example`}
                          loading="lazy"
                          className={`mx-auto max-h-56 w-full rounded-lg object-contain ${
                            doc.visualExample.pixelated ? "[image-rendering:pixelated]" : ""
                          }`}
                        />
                      </div>
                    )}
                    <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-stage)] p-2">
                      <span className="mb-1.5 inline-block rounded bg-[var(--accent)] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                        {doc.visualExample.afterLabel}
                      </span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={doc.visualExample.afterSrc}
                        alt={`${doc.title} output example`}
                        loading="lazy"
                        className={`mx-auto max-h-56 w-full rounded-lg object-contain ${
                          doc.visualExample.pixelated ? "[image-rendering:pixelated]" : ""
                        }`}
                      />
                    </div>
                  </div>
                  <figcaption className="mt-3 border-t border-[var(--border-subtle)] pt-2.5 text-xs leading-relaxed text-[var(--text-tertiary)]">
                    {doc.visualExample.caption}
                  </figcaption>
                </figure>
              </section>
            )}

            <section id="how-it-works" className="scroll-mt-8">
              <h2 className="mb-2.5 flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
                <CpuIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
                How It Works Locally
              </h2>
              <p className="m-0 text-[15px] leading-relaxed text-[var(--text-tertiary)]">
                {doc.howItWorks}
              </p>
            </section>

            <section id="use-cases" className="scroll-mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                <h2 className="m-0 mb-2.5 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                  <CheckCircleIcon size={17} className="text-[var(--accent)]" aria-hidden="true" />
                  Best Suited For
                </h2>
                <ul className="m-0 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[var(--text-tertiary)]">
                  {doc.useCases.map((uc, i) => (
                    <li key={i}>{uc}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                <h2 className="m-0 mb-2.5 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                  <ArrowsLeftRightIcon size={17} className="text-[var(--accent)]" aria-hidden="true" />
                  When to Use Another Tool
                </h2>
                <ul className="m-0 list-none space-y-2 p-0 text-sm leading-relaxed text-[var(--text-tertiary)]">
                  {doc.alternativeTools.map((alt) => (
                    <li key={alt.href}>
                      <Link href={alt.href} className="font-semibold text-[var(--accent)] no-underline hover:underline">
                        {alt.label}
                      </Link>{" "}
                      — {alt.reason}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section id="controls" className="scroll-mt-8">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
                <SlidersHorizontalIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
                Controls &amp; Options
              </h2>
              <div className="space-y-3">
                {doc.controls.map((ctrl) => (
                  <div key={ctrl.name} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="m-0 text-sm font-semibold text-[var(--text-primary)]">{ctrl.name}</h3>
                      {ctrl.options && (
                        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                          {ctrl.options}
                        </span>
                      )}
                    </div>
                    <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">{ctrl.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="usage" className="scroll-mt-8">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
                <ListChecksIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
                Step-by-Step Usage
              </h2>
              <ol className="m-0 list-decimal space-y-2.5 pl-5 text-[15px] leading-relaxed text-[var(--text-tertiary)]">
                {doc.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </section>

            <section id="tips" className="scroll-mt-8">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
                <LightbulbIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
                Best Practices &amp; Notes
              </h2>
              <ul className="m-0 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--text-tertiary)]">
                {doc.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </section>

            <section id="limits" className="scroll-mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <h2 className="m-0 mb-2.5 flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
                <WarningCircleIcon size={18} className="text-[var(--accent)]" aria-hidden="true" />
                Limits &amp; Privacy Behavior
              </h2>
              <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-tertiary)]">
                {doc.limits.map((limit, i) => (
                  <li key={i}>{limit}</li>
                ))}
              </ul>
            </section>

            {doc.faqs.length > 0 && (
              <section id="faqs" className="scroll-mt-8">
                <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
                  <QuestionIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {doc.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                    >
                      <h3 className="m-0 mb-1 text-sm font-semibold text-[var(--text-primary)]">{faq.question}</h3>
                      <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(doc.relatedGuide || (doc.relatedGuides && doc.relatedGuides.length > 0)) && (
              <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                <p className="m-0 mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  <BookOpenTextIcon size={15} aria-hidden="true" />
                  Related Guides
                </p>
                <div className="space-y-2.5">
                  {[
                    ...(doc.relatedGuide ? [doc.relatedGuide] : []),
                    ...(doc.relatedGuides ?? []),
                  ].map((guide) => (
                    <div key={guide.href} className="flex flex-wrap items-center justify-between gap-3">
                      <p className="m-0 text-sm font-medium text-[var(--text-primary)]">{guide.label}</p>
                      <Link
                        href={guide.href}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] no-underline hover:underline"
                      >
                        Read guide
                        <ArrowRightIcon size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="hidden lg:sticky lg:top-20 lg:block">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <p className="m-0 mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                On This Page
              </p>
              <nav aria-label="Section navigation">
                <ul className="m-0 list-none space-y-2 p-0 text-sm">
                  {tocItems.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--accent)]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                <Link
                  href={doc.toolHref}
                  className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--primary)] px-3 text-xs font-semibold text-[var(--primary-fg)] no-underline transition-colors hover:bg-[var(--primary-hover)]"
                >
                  Launch Tool
                  <ArrowRightIcon size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-12 border-t border-[var(--border-subtle)] pt-8">
            <h2 className="mb-4 text-base font-semibold text-[var(--text-primary)]">Related Tool Docs</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {related.map((item) => {
                const relIcon = TOOL_CATALOG.find((t) => t.href === item.toolHref);
                return (
                  <Link
                    key={item.slug}
                    href={`/docs/${item.slug}`}
                    className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 no-underline transition-colors hover:border-[var(--border-strong)]"
                  >
                    {relIcon && (
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                        <ToolGlyph path={relIcon.icon} size={16} filled={relIcon.iconFilled} />
                      </span>
                    )}
                    <div>
                      <span className="block text-sm font-semibold text-[var(--text-primary)]">{item.title}</span>
                      <span className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
                        Read documentation
                        <ArrowRightIcon size={11} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
