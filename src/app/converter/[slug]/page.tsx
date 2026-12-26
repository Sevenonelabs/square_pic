import { ConversionExample } from "@/components/guides/worked-example";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbSchema, WebAppSchema, FAQPageSchema } from "@/components/schema-scripts";
import { ConverterTool } from "@/components/converter/converter-tool";
import type { OutputFormat } from "@/lib/image-export";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { CONVERSIONS } from "./converter-data";

type Props = { params: Promise<{ slug: string }> };
const retired = ["png", "jpg", "webp"].flatMap((input) => [`${input}-to-gif`, `${input}-to-avif`]);
const label = (format: string) => format === "jpg" ? "JPEG" : format === "webp" ? "WebP" : format.toUpperCase();
const pairName = (slug: string) => slug.split("-to-").map(label).join(" to ");
const link = "text-[var(--accent)] underline";
const heading = "mt-7 mb-2 text-xl font-bold text-[var(--text-primary)]";

function conversion(slug: string) {
  if (Object.hasOwn(CONVERSIONS, slug)) return CONVERSIONS[slug as keyof typeof CONVERSIONS];
  if (retired.includes(slug)) return null;
  notFound();
}

export function generateStaticParams() {
  return [...Object.keys(CONVERSIONS), ...retired].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = conversion(slug);
  const name = pairName(slug);
  return {
    ...pageMetadata({
      title: guide ? `${name} Converter Online Free` : `${name} Export Unavailable`,
      description: guide?.description ?? `${name} export is unavailable. Choose PNG, JPEG, WebP or ICO for still images in the browser converter.`,
      path: `/converter/${slug}`,
      image: "/og/og-converter.png",
    }),
    ...(!guide ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function FormatToFormatPage({ params }: Props) {
  const { slug } = await params;
  const guide = conversion(slug);
  const name = pairName(slug);
  const [from, to] = slug.split("-to-");
  if (!guide) {
    return (
      <section className="mx-auto max-w-[680px] px-5 py-12">
        <h1 className="mb-4 text-2xl font-bold">{name} export is unavailable</h1>
        <p>SquarePic can export still images as JPEG, PNG, WebP or ICO. {to === "gif" ? "Use an animation editor if you need a moving GIF." : "Try WebP if you need a smaller web image and your destination accepts it."}</p>
        <Link className={`mt-5 inline-block ${link}`} href="/converter">Compare supported formats</Link>
      </section>
    );
  }

  const url = `${SITE}/converter/${slug}`;
  const output = (to === "jpg" ? "jpeg" : to) as OutputFormat;
  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Home", url: SITE },
        { name: "Image Converter", url: `${SITE}/converter` },
        { name, url },
      ]} />
      <WebAppSchema name={`${name} Converter`} url={url} description={guide.description} dateModified="2026-12-26" />
      <FAQPageSchema questions={[{ question: guide.question, answer: guide.answer }]} />
      <ConverterTool
        key={slug}
        initialFormat={output}
        inputFormat={from}
        title={`${name} Converter`}
        subtitle={guide.description}
        backLink={{ href: "/converter", label: "← All image conversions" }}
      />
      <ConversionExample slug={slug} />
      <section className="mx-auto w-full max-w-[760px] px-5 pb-10 leading-relaxed text-[var(--text-secondary)]">
        <h2 className={heading}>{guide.heading}</h2>
        <p>{guide.example}</p>
        <p className="mt-3">{guide.check}</p>
        <h2 className={heading}>{guide.question}</h2>
        <p>{guide.answer}</p>
        <p className="mt-4">
          {to === "ico" ? <Link className={link} href="/cropper">Crop a square icon first</Link>
            : to === "png" ? <Link className={link} href="/image-size-calculator">Check the image dimensions for your layout</Link>
            : <Link className={link} href="/compressor">Compress an image to a file size target</Link>}
        </p>
        <h2 className={heading}>Other conversions from {label(from)}</h2>
        <div className="flex flex-wrap gap-2">
          {Object.keys(CONVERSIONS).filter((other) => other !== slug && other.startsWith(`${from}-`)).map((other) => {
            const [f, t] = other.split("-to-").map(label);
            return (
              <Link
                key={other}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--text-secondary)] no-underline transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                href={`/converter/${other}`}
              >
                <span>{f}</span>
                <ArrowRightIcon size={12} className="text-[var(--accent)]" aria-hidden="true" />
                <span>{t}</span>
              </Link>
            );
          })}
        </div>
      </section>
      <ToolLinks current="/converter" />
    </>
  );
}
