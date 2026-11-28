import { SITE_URL as SITE } from "@/lib/constants";
import { edition2027ForPath } from "@/lib/guide-editions";

function escapeXml(value: string) {
  return value.replace(/[<>&"']/g, (char) => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;",
  })[char]!);
}

const IMAGE_ENTRIES = [
  { page: "/guides/square-image-size", image: "/og/og-home.png" },
  { page: "/guides/how-to-enlarge-a-photo", image: "/og/og-upscaler.png" },
  { page: "", image: "/og/og-home.png" },
  { page: "/compressor", image: "/og/og-compressor.png" },
  { page: "/converter", image: "/og/og-converter.png" },
  { page: "/cropper", image: "/og/og-cropper.png" },
  { page: "/upscaler", image: "/og/og-upscaler.png" },
  { page: "/photo-enhancer", image: "/og/og-photo-enhancer.png" },
  { page: "/batch-upscaler", image: "/og/og-upscaler.png" },
  { page: "/sharpen-image", image: "/og/og-photo-enhancer.png" },
  { page: "/dpi-converter", image: "/og/og-converter.png" },
  { page: "/4k-wallpaper-resizer", image: "/og/og-cropper.png" },
  { page: "/pixel-art-upscaler", image: "/og/og-upscaler.png" },
  { page: "/image-to-svg", image: "/og/og-converter.png" },
  { page: "/guides/how-to-enhance-photo-without-ai", image: "/og/og-photo-enhancer.png" },
  { page: "/guides/how-to-sharpen-blurry-photos", image: "/og/og-photo-enhancer.png" },
  { page: "/guides/how-to-bulk-upscale-images", image: "/og/og-upscaler.png" },
  { page: "/guides/how-to-convert-image-to-300-dpi", image: "/og/og-converter.png" },
  { page: "/guides/how-to-make-4k-wallpaper", image: "/og/og-cropper.png" },
  { page: "/guides/how-to-upscale-pixel-art", image: "/og/og-upscaler.png" },
  { page: "/guides/how-to-vectorize-image-to-svg", image: "/og/og-converter.png" },
  { page: "/about", image: "/images/logo-256.png" },
  { page: "/guides/social-media-image-sizes-2026", image: "/og/og-social-media-image-sizes.png" },
  { page: "/guides/instagram-feed-sizes-2026", image: "/og/og-instagram-feed-sizes.png" },
  { page: "/guides/facebook-image-sizes-2026", image: "/og/og-facebook-image-sizes.png" },
  { page: "/guides/pinterest-image-sizes-2026", image: "/og/og-pinterest-image-sizes.png" },
  { page: "/guides/discord-image-sizes-2026", image: "/og/og-discord-image-sizes.png" },
  { page: "/guides/linkedin-image-sizes-2026", image: "/og/og-linkedin-image-sizes.png" },
  { page: "/guides/youtube-banner-thumbnail-sizes-2026", image: "/og/og-youtube-banner-thumbnail.png" },
  { page: "/guides/tiktok-image-sizes-2026", image: "/og/og-tiktok-image-sizes.png" },
  { page: "/guides/instagram-reels-stories-guide", image: "/og/og-instagram-reels-stories.png" },
];

export async function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[...IMAGE_ENTRIES, ...IMAGE_ENTRIES.filter((entry) => entry.page.endsWith("-2026")).map((entry) => ({ image: edition2027ForPath(entry.page).image, page: entry.page.replace(/-2026$/, "-2027") }))].map(
  (e) => `  <url>
    <loc>${escapeXml(e.page ? new URL(e.page, SITE).href : new URL(SITE).origin)}</loc>
    <image:image>
      <image:loc>${escapeXml(new URL(e.image, SITE).href)}</image:loc>
    </image:image>
  </url>`
).join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, must-revalidate",
    },
  });
}
