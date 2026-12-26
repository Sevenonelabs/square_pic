import { BookOpenTextIcon } from "@phosphor-icons/react/dist/ssr";
import { PlatformIcon, PlatformTitle } from "@/components/platform-icon";
import Link from "next/link";
import { GUIDES } from "@/data/guides";

const RELATED: Record<string, string[]> = {
  "png-vs-jpg-vs-webp-vs-svg": ["how-to-convert-webp-to-jpg-or-png", "how-to-compress-image-to-target-size", "how-to-create-a-favicon-ico", "how-to-vectorize-image-to-svg"],
  "aspect-ratio-guide": ["square-image-size", "make-image-square-without-cropping", "social-media-image-sizes-2027"],
  "image-resolution-vs-dpi-vs-ppi": ["how-to-convert-image-to-300-dpi", "how-to-enlarge-a-photo", "aspect-ratio-guide"],
  "how-to-convert-webp-to-jpg-or-png": ["png-vs-jpg-vs-webp-vs-svg", "how-to-compress-image-to-target-size", "how-to-remove-exif-metadata-from-photos"],
  "how-to-create-a-favicon-ico": ["png-vs-jpg-vs-webp-vs-svg", "how-to-vectorize-image-to-svg", "square-image-size"],
  "how-to-remove-exif-metadata-from-photos": ["how-to-compress-image-to-target-size", "how-to-convert-webp-to-jpg-or-png", "how-to-convert-image-to-300-dpi"],
  "how-to-compress-image-to-target-size": ["png-vs-jpg-vs-webp-vs-svg", "how-to-remove-exif-metadata-from-photos", "how-to-enlarge-a-photo"],
  "how-to-bulk-upscale-images": ["how-to-enlarge-a-photo", "how-to-sharpen-blurry-photos", "how-to-make-4k-wallpaper"],
  "how-to-convert-image-to-300-dpi": ["image-resolution-vs-dpi-vs-ppi", "how-to-enlarge-a-photo", "how-to-vectorize-image-to-svg"],
  "how-to-enhance-photo-without-ai": ["how-to-sharpen-blurry-photos", "how-to-make-4k-wallpaper", "how-to-bulk-upscale-images"],
  "how-to-make-4k-wallpaper": ["aspect-ratio-guide", "how-to-enhance-photo-without-ai", "how-to-bulk-upscale-images"],
  "how-to-sharpen-blurry-photos": ["how-to-enhance-photo-without-ai", "how-to-upscale-pixel-art", "how-to-convert-image-to-300-dpi"],
  "how-to-upscale-pixel-art": ["how-to-vectorize-image-to-svg", "how-to-make-4k-wallpaper", "how-to-convert-image-to-300-dpi"],
  "how-to-vectorize-image-to-svg": ["png-vs-jpg-vs-webp-vs-svg", "how-to-create-a-favicon-ico", "how-to-upscale-pixel-art"],
  "square-image-size": ["aspect-ratio-guide", "make-image-square-without-cropping", "how-to-enlarge-a-photo"],
  "how-to-enlarge-a-photo": ["image-resolution-vs-dpi-vs-ppi", "square-image-size", "how-to-enhance-photo-without-ai"],
  "make-image-square-without-cropping": ["square-image-size", "aspect-ratio-guide", "how-to-enlarge-a-photo"],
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
        <h2 className="flex items-center gap-2 text-[1.1rem] font-extrabold text-[var(--text-primary)] mb-4">
          <BookOpenTextIcon size={19} className="text-[var(--accent)]" aria-hidden="true" />
          Related guides
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {related.map((guide) => {
            const hasPlatform = ["Instagram", "Facebook", "Twitter", "LinkedIn", "TikTok", "YouTube", "Pinterest", "Snapchat", "WhatsApp", "Twitch", "Reddit", "Telegram", "Discord"].includes(guide.category);
            return (
              <Link key={guide.path} href={guide.path} className="group bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-4 no-underline transition-all duration-300 hover:bg-[var(--hover)] hover:border-[var(--border)] hover:-translate-y-0.5">
                <span className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {hasPlatform ? <PlatformIcon platform={guide.category} className="size-3.5 shrink-0" /> : <BookOpenTextIcon size={13} aria-hidden="true" />}
                  {guide.category}
                </span>
                <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-1 group-hover:text-[var(--accent)] transition-colors"><PlatformTitle title={guide.title} /></h3>
                <p className="text-[0.875rem] text-[var(--text-tertiary)] leading-relaxed m-0">{guide.description}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
