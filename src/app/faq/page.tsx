import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  BookOpenTextIcon,
  CheckIcon,
  EnvelopeSimpleIcon,
  GaugeIcon,
  QuestionIcon,
  WrenchIcon,
} from "@phosphor-icons/react/dist/ssr";
import { BreadcrumbSchema, FAQPageSchema } from "@/components/schema-scripts";
import { FaqExplorer } from "@/components/faq/faq-explorer";
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  FAQ_LAST_REVIEWED,
  FAQ_LAST_REVIEWED_ISO,
  TOOL_LIMIT_ROWS,
} from "@/app/faq/faq-data";
import { SITE_URL as SITE } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: "FAQ: Image Tools, Formats & Privacy",
  description:
    "Answers about SquarePic's 14 browser image tools: square padding, compression, upscaling, 300 DPI, SVG tracing, formats, limits, and privacy.",
  path: "/faq",
  modifiedTime: FAQ_LAST_REVIEWED_ISO,
});

const HIGHLIGHTS = [
  { label: "Browser tools", value: "14 free" },
  { label: "Upload limits", value: "20 to 30 MB" },
  { label: "Server uploads", value: "0 files" },
  { label: "Account needed", value: "None" },
];

export default function FAQPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE },
          { name: "FAQ", url: `${SITE}/faq` },
        ]}
      />
      <FAQPageSchema
        questions={FAQ_ITEMS.map((item) => ({
          question: item.question,
          answer: item.answer,
        }))}
      />

      <div className="mx-auto w-full max-w-[960px] px-4 pb-16 pt-8 max-md:pt-6">
        {/* Header */}
        <header className="mb-8 border-b border-[var(--border-subtle)] pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            <QuestionIcon size={15} aria-hidden="true" />
            <span>Help center</span>
          </div>
          <h1 className="mb-3 mt-2.5 text-balance text-[clamp(1.9rem,3.8vw,2.7rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)]">
            Frequently asked questions
          </h1>
          <p className="m-0 max-w-[660px] text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {FAQ_ITEMS.length} verified answers covering SquarePic&apos;s browser image tools,
            privacy behavior, file limits, supported formats, print DPI, and social media presets.
            Reviewed {FAQ_LAST_REVIEWED}.
          </p>

          <dl className="m-0 mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {HIGHLIGHTS.map((stat) => (
              <div
                key={stat.label}
                className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3"
              >
                <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--text-tertiary)]">
                  {stat.label}
                </dt>
                <dd className="m-0 mt-0.5 text-base font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <ul className="m-0 mt-5 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-xs text-[var(--text-tertiary)]">
            {[
              "Processed locally with HTML5 Canvas",
              "No watermarks on downloads",
              "Open-source code on GitHub",
            ].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <CheckIcon size={13} weight="bold" className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </header>

        {/* Interactive search, topic filter, and accordions */}
        <FaqExplorer categories={FAQ_CATEGORIES} items={FAQ_ITEMS} />

        {/* Quick reference table */}
        <section
          id="tool-limits"
          aria-labelledby="tool-limits-heading"
          className="mt-14 scroll-mt-20 border-t border-[var(--border-subtle)] pt-10"
        >
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="tool-limits-heading"
                className="m-0 flex items-center gap-2 text-lg font-semibold tracking-[-0.015em] text-[var(--text-primary)]"
              >
                <GaugeIcon size={18} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
                Tool limits and export formats at a glance
              </h2>
              <p className="m-0 mt-1 text-sm text-[var(--text-tertiary)]">
                Current input caps, batch options, and export formats verified from the live tool code.
              </p>
            </div>
            <Link
              href="/docs"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] no-underline hover:underline"
            >
              Full tool docs
              <ArrowRightIcon size={12} aria-hidden="true" />
            </Link>
          </div>

          <div className="overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--bg-surface)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-tertiary)]">
                  <th className="px-4 py-3 font-semibold">Tool</th>
                  <th className="px-4 py-3 font-semibold">Max input</th>
                  <th className="px-4 py-3 font-semibold">Batch</th>
                  <th className="px-4 py-3 font-semibold">Output formats</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {TOOL_LIMIT_ROWS.map((row) => (
                  <tr key={row.tool} className="transition-colors hover:bg-[var(--hover)]">
                    <td className="px-4 py-2.5 font-medium">
                      <Link
                        href={row.href}
                        className="text-[var(--text-primary)] no-underline hover:text-[var(--accent)] hover:underline"
                      >
                        {row.tool}
                      </Link>
                    </td>
                    <td className="px-4 py-2.5 text-[var(--text-secondary)]">{row.maxInput}</td>
                    <td className="px-4 py-2.5 text-[var(--text-secondary)]">{row.batch}</td>
                    <td className="px-4 py-2.5 text-[var(--text-tertiary)]">{row.outputs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="m-0 mt-3 text-xs leading-relaxed text-[var(--text-tertiary)]">
            The{" "}
            <Link href="/image-size-calculator" className="text-[var(--accent)] underline">
              Image Size Calculator
            </Link>{" "}
            takes whole dimensions from 1 to 100,000 pixels and does not load or export image files.
          </p>
        </section>

        {/* Next steps / still stuck */}
        <section
          aria-labelledby="more-help-heading"
          className="mt-12 grid gap-4 border-t border-[var(--border-subtle)] pt-10 md:grid-cols-3"
        >
          <Link
            href="/docs"
            className="group flex flex-col border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 no-underline transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
          >
            <span className="mb-3 grid size-9 place-items-center bg-[var(--accent-soft)] text-[var(--accent)]">
              <WrenchIcon size={18} aria-hidden="true" />
            </span>
            <h2 id="more-help-heading" className="m-0 text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
              Tool documentation
            </h2>
            <p className="m-0 mb-4 mt-1.5 flex-1 text-xs leading-relaxed text-[var(--text-tertiary)]">
              Every slider, preset, format tradeoff, and limit explained per tool.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)]">
              Browse docs
              <ArrowRightIcon size={12} aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/guides"
            className="group flex flex-col border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 no-underline transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
          >
            <span className="mb-3 grid size-9 place-items-center bg-[var(--accent-soft)] text-[var(--accent)]">
              <BookOpenTextIcon size={18} aria-hidden="true" />
            </span>
            <h2 className="m-0 text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
              Guides and size charts
            </h2>
            <p className="m-0 mb-4 mt-1.5 flex-1 text-xs leading-relaxed text-[var(--text-tertiary)]">
              Step-by-step tutorials and dated 2027 social media dimension guides.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)]">
              Read guides
              <ArrowRightIcon size={12} aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/support#contact-form"
            className="group flex flex-col border border-[var(--primary)] bg-[var(--primary)] p-5 text-[var(--primary-fg)] no-underline transition-opacity hover:opacity-95"
          >
            <span className="mb-3 grid size-9 place-items-center bg-[var(--primary-fg)]/12 text-[var(--primary-fg)]">
              <EnvelopeSimpleIcon size={18} aria-hidden="true" />
            </span>
            <h2 className="m-0 text-sm font-semibold text-[var(--primary-fg)]">
              Still need help?
            </h2>
            <p className="m-0 mb-4 mt-1.5 flex-1 text-xs leading-relaxed text-[var(--primary-fg)]/80">
              Send a bug report, wrong dimension, or question using the email draft form.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary-fg)]">
              Open support form
              <ArrowRightIcon size={12} aria-hidden="true" />
            </span>
          </Link>
        </section>
      </div>
    </>
  );
}
