import { PlatformIcon, PlatformTitle } from "@/components/platform-icon";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbSchema, JsonLd } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { GUIDES } from "@/data/guides";

export const metadata: Metadata = pageMetadata({
  "title": "Social Media Image Size Guides & Photo Tutorials",
  "description": "Browse social media image sizes and photo editing tutorials. Compare post, profile and banner dimensions, or learn to make a photo square without cropping.",
  "path": "/guides",
  "image": "/og/og-social-media-image-sizes.png"
});

const ALL_CATEGORIES = ["All", "Photo Editing", "Social Media", "Instagram", "Facebook", "LinkedIn", "YouTube", "TikTok", "Pinterest", "Discord"] as const;

function categorySlug(cat: string): string {
  return cat.toLowerCase().replaceAll(" ", "-");
}

export default async function GuidesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const activeCategory = ALL_CATEGORIES.find((name) => categorySlug(name) === category) ?? "All";
  const filtered = activeCategory === "All" ? GUIDES : GUIDES.filter((g) => g.category === activeCategory);

  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Home", url: SITE },
        { name: "Guides", url: `${SITE}/guides` },
      ]} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "SquarePic Guides & Tutorials",
        description: "Learn how to resize, crop, compress, and convert images for every platform.",
        url: `${SITE}/guides`,
        about: { "@type": "Thing", name: "Image Editing Guides" },
      }} />
      <section className="max-w-[1120px] w-full mx-auto px-3 sm:px-4 py-4 sm:py-6">
        <div className="shrink-0 text-center mb-2 sm:mb-3">
          <h1 className="text-[clamp(1.5rem,3.2vw,2.4rem)] font-extrabold tracking-tight mb-1 sm:mb-2">Social Media Image Size Guides & Photo Tutorials</h1>
          <p className="text-[0.875rem] sm:text-[0.95rem] text-[#8d9aaa] max-w-[660px] mx-auto mb-2 sm:mb-3 leading-relaxed">
            Compare social media sizes, plan a crop or follow a photo editing tutorial. The 2027 planning guides use sources checked in October 2026.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-2.5 sm:gap-3.5 mb-2.5 sm:mb-3.5 shrink-0">
          <Link href="/guides/social-media-image-sizes-2027" className="border border-[var(--accent)]/25 bg-[var(--accent)]/5 p-3.5 sm:p-4 rounded-lg hover:bg-[var(--accent)]/10 transition-colors">
            <span className="text-xs sm:text-sm font-semibold text-[var(--accent)]">Find your image size</span>
            <h2 className="text-base sm:text-lg font-bold mt-0.5 mb-1">Social media image sizes and free PDF</h2>
            <p className="text-xs sm:text-sm text-[#abb8c7]">13 platforms, source links and an update date.</p>
          </Link>
          <Link href="/guides/make-image-square-without-cropping" className="border border-white/10 bg-white/[0.025] p-3.5 sm:p-4 rounded-lg hover:bg-white/5 transition-colors">
            <span className="text-xs sm:text-sm font-semibold text-[var(--accent)]">Start with a photo</span>
            <h2 className="text-base sm:text-lg font-bold mt-0.5 mb-1">Make a square without losing the edges</h2>
            <p className="text-xs sm:text-sm text-[#abb8c7]">Follow visual examples and choose fit or crop.</p>
          </Link>
        </div>

        <nav aria-label="Guide categories" className="flex flex-wrap justify-center gap-1.5 sm:gap-2 shrink-0">
          {ALL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            const slug = cat === "All" ? "" : categorySlug(cat);
            return (
              <Link
                key={cat}
                aria-current={isActive ? "page" : undefined}
                href={slug ? `/guides?category=${encodeURIComponent(slug)}` : "/guides"}
                className={`inline-flex items-center gap-1.5 min-h-8 sm:min-h-9 text-[0.8rem] sm:text-[0.875rem] font-semibold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md no-underline transition-all duration-200 ${
                  isActive
                    ? "bg-[var(--accent)] text-black"
                    : "text-[#8d9aaa] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] hover:text-[#e6edf5] hover:border-[rgba(255,255,255,0.12)]"
                }`}
              >
                <PlatformIcon platform={cat} />{cat}
              </Link>
            );
          })}
        </nav>
      </section>

      <div className="max-w-[1120px] w-full mx-auto px-4 py-8">

        <p className="text-sm text-[#abb8c7] mb-4">{filtered.length} {filtered.length === 1 ? "guide" : "guides"}{activeCategory !== "All" ? ` for ${activeCategory}` : " to explore"}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {filtered.map((g) => (
            <Link
              key={g.path}
              href={g.path}
              className="group block bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.06)] rounded-xl p-6 no-underline transition-all duration-300 hover:bg-[rgba(255,255,255,0.03)] hover:border-[rgba(255,255,255,0.10)] hover:-translate-y-0.5"
            >
              <div className="flex flex-col gap-3">
                <div className="min-w-0">
                  <span className="text-[1rem] font-bold tracking-[0.12em] text-[var(--accent)] bg-[var(--accent)]/8 border border-[var(--accent)]/15 px-2 py-0.5 rounded-sm">
                    {g.category}
                  </span>
                  <h2 className="text-xl font-extrabold text-[#e6edf5] mt-2 mb-1.5 group-hover:text-[var(--accent)] transition-colors">
                    <PlatformTitle title={g.title} />
                  </h2>
                  <p className="text-[1rem] text-[#8d9aaa] leading-relaxed m-0">{g.description}</p>
                </div>
                <span className="text-sm text-[#abb8c7] font-semibold shrink-0 pt-1">{g.readTime}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <p className="text-[1rem] text-[#8d9aaa]">
            Have a suggestion for a new guide?{" "}
            <Link href="/support" className="text-[var(--accent)] no-underline hover:underline">Let us know</Link>.
          </p>
        </div>
      </div>
    </>
  );
}
