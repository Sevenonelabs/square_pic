import { PlatformTitle } from "@/components/platform-icon";
import Link from "next/link";
import { GUIDES } from "@/data/guides";

const RELATED: Record<string, string[]> = {
  "how-to-compress-image-to-target-size": ["how-to-enlarge-a-photo", "how-to-sharpen-blurry-photos", "how-to-convert-image-to-300-dpi"],
  "how-to-bulk-upscale-images": ["how-to-enlarge-a-photo", "how-to-sharpen-blurry-photos", "how-to-make-4k-wallpaper"],
  "how-to-convert-image-to-300-dpi": ["how-to-enlarge-a-photo", "how-to-vectorize-image-to-svg", "how-to-bulk-upscale-images"],
  "how-to-enhance-photo-without-ai": ["how-to-sharpen-blurry-photos", "how-to-make-4k-wallpaper", "how-to-bulk-upscale-images"],
  "how-to-make-4k-wallpaper": ["how-to-upscale-pixel-art", "how-to-enhance-photo-without-ai", "how-to-bulk-upscale-images"],
  "how-to-sharpen-blurry-photos": ["how-to-enhance-photo-without-ai", "how-to-upscale-pixel-art", "how-to-convert-image-to-300-dpi"],
  "how-to-upscale-pixel-art": ["how-to-vectorize-image-to-svg", "how-to-make-4k-wallpaper", "how-to-convert-image-to-300-dpi"],
  "how-to-vectorize-image-to-svg": ["how-to-upscale-pixel-art", "how-to-sharpen-blurry-photos", "how-to-convert-image-to-300-dpi"],
  "square-image-size": ["make-image-square-without-cropping", "how-to-enlarge-a-photo"],
  "how-to-enlarge-a-photo": ["square-image-size", "how-to-enhance-photo-without-ai", "how-to-vectorize-image-to-svg"],
  "make-image-square-without-cropping": ["square-image-size", "how-to-enlarge-a-photo"],
  "instagram-feed-sizes-2027": ["instagram-reels-stories-guide", "facebook-image-sizes-2027", "pinterest-image-sizes-2027"],
  "instagram-reels-stories-guide": ["instagram-feed-sizes-2027", "tiktok-image-sizes-2027"],
  "linkedin-image-sizes-2027": ["facebook-image-sizes-2027", "discord-image-sizes-2027", "youtube-banner-thumbnail-sizes-2027"],
  "youtube-banner-thumbnail-sizes-2027": ["tiktok-image-sizes-2027", "linkedin-image-sizes-2027", "discord-image-sizes-2027"],
  "tiktok-image-sizes-2027": ["instagram-reels-stories-guide", "youtube-banner-thumbnail-sizes-2027", "pinterest-image-sizes-2027"],
  "facebook-image-sizes-2027": ["instagram-feed-sizes-2027", "linkedin-image-sizes-2027", "pinterest-image-sizes-2027"],
  "pinterest-image-sizes-2027": ["instagram-feed-sizes-2027", "facebook-image-sizes-2027", "tiktok-image-sizes-2027"],
  "discord-image-sizes-2027": ["youtube-banner-thumbnail-sizes-2027", "linkedin-image-sizes-2027"],
};

export function RelatedGuides({ current }: { current: string }) {
  const key = current.replace(/^\/guides\//, "");
  const paths = RELATED[key];
  if (!paths) return null;
  const related = paths.flatMap((slug) => {
    const path = `/guides/${slug}`;
    const guide = GUIDES.find((item) => item.path === path);
    return guide ? [guide] : [];
  });
  const social = key.endsWith("-2027") || key === "instagram-reels-stories-guide";

  return (
    <>
      {social && <p className="mt-6 text-base text-[var(--text-tertiary)] leading-relaxed">
        Preparing artwork for more than one platform? Compare these dimensions with the{" "}
        <Link href="/guides/social-media-image-sizes-2027" className="text-[var(--accent)] underline">social media image sizes and PDF cheat sheet</Link>.
      </p>}
      <section aria-label="Related guides" className="border-t border-[var(--border-subtle)] pt-8 mt-8">
        <h2 className="text-[1.1rem] font-extrabold text-[var(--text-primary)] mb-4">Related guides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {related.map((guide) => (
            <Link key={guide.path} href={guide.path} className="group bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-4 no-underline transition-all duration-300 hover:bg-[var(--hover)] hover:border-[var(--border)] hover:-translate-y-0.5">
              <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-1 group-hover:text-[var(--accent)] transition-colors"><PlatformTitle title={guide.title} /></h3>
              <p className="text-[0.875rem] text-[var(--text-tertiary)] leading-relaxed m-0">{guide.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
