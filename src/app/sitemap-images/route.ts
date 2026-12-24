import { SITE_URL as SITE } from "@/lib/constants";
import socialGuides from "@/data/guide-editions-2027.json";

function escapeXml(value: string) {
  return value.replace(/[<>&"']/g, (char) => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;",
  })[char]!);
}

const IMAGE_ENTRIES = [
  ...Object.entries(socialGuides).map(([slug, guide]) => ({
    page: `/guides/${slug}-2027`, image: guide.image,
  })),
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
  { page: "/guides/how-to-compress-image-to-target-size", image: "/og/og-compressor.png" },
  { page: "/about", image: "/images/logo-256.png" },
  { page: "/contact", image: "/images/logo-256.png" },
  { page: "/guides/instagram-reels-stories-guide", image: "/og/og-instagram-reels-stories.png" },
];

export async function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${IMAGE_ENTRIES.map(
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
