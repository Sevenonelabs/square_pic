import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { CONVERSIONS } from "./converter/[slug]/converter-data";
import { TOOL_DOCS } from "@/data/tool-docs";

const STATIC_PAGES = [
  { path: "", priority: 1.0, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/compressor", priority: 0.9, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/converter", priority: 0.9, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/cropper", priority: 0.9, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/upscaler", priority: 0.9, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/photo-enhancer", priority: 0.9, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/batch-upscaler", priority: 0.9, freq: "weekly" as const, modified: "2026-12-26" },
  { path: "/sharpen-image", priority: 0.9, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/dpi-converter", priority: 0.9, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/4k-wallpaper-resizer", priority: 0.9, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/pixel-art-upscaler", priority: 0.9, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/image-to-svg", priority: 0.9, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/guides", priority: 0.7, freq: "weekly" as const, modified: "2026-12-26" },
  { path: "/guides/square-image-size", priority: 0.8, freq: "monthly" as const, modified: "2026-12-26" },
  { path: "/guides/how-to-enlarge-a-photo", priority: 0.8, freq: "monthly" as const, modified: "2026-12-24" },
  { path: "/guides/how-to-enhance-photo-without-ai", priority: 0.8, freq: "weekly" as const, modified: "2026-12-26" },
  { path: "/guides/how-to-sharpen-blurry-photos", priority: 0.8, freq: "weekly" as const, modified: "2026-12-26" },
  { path: "/guides/how-to-bulk-upscale-images", priority: 0.8, freq: "weekly" as const, modified: "2026-12-26" },
  { path: "/guides/how-to-convert-image-to-300-dpi", priority: 0.8, freq: "weekly" as const, modified: "2026-12-26" },
  { path: "/guides/how-to-make-4k-wallpaper", priority: 0.8, freq: "weekly" as const, modified: "2026-12-26" },
  { path: "/guides/how-to-upscale-pixel-art", priority: 0.8, freq: "weekly" as const, modified: "2026-12-26" },
  { path: "/guides/how-to-vectorize-image-to-svg", priority: 0.8, freq: "weekly" as const, modified: "2026-12-26" },
  { path: "/guides/how-to-compress-image-to-target-size", priority: 0.8, freq: "monthly" as const, modified: "2026-12-26" },
  { path: "/guides/png-vs-jpg-vs-webp-vs-svg", priority: 0.8, freq: "monthly" as const, modified: "2026-12-26" },
  { path: "/guides/aspect-ratio-guide", priority: 0.8, freq: "monthly" as const, modified: "2026-12-26" },
  { path: "/guides/image-resolution-vs-dpi-vs-ppi", priority: 0.8, freq: "monthly" as const, modified: "2026-12-26" },
  { path: "/guides/how-to-convert-webp-to-jpg-or-png", priority: 0.8, freq: "monthly" as const, modified: "2026-12-26" },
  { path: "/guides/how-to-create-a-favicon-ico", priority: 0.8, freq: "monthly" as const, modified: "2026-12-26" },
  { path: "/guides/how-to-remove-exif-metadata-from-photos", priority: 0.8, freq: "monthly" as const, modified: "2026-12-26" },
  { path: "/guides/make-image-square-without-cropping", priority: 0.8, freq: "monthly" as const, modified: "2026-12-24" },
  { path: "/guides/social-media-image-sizes-2027", priority: 0.8, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/guides/instagram-feed-sizes-2027", priority: 0.8, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/guides/instagram-reels-stories-guide", priority: 0.8, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/guides/linkedin-image-sizes-2027", priority: 0.8, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/guides/youtube-banner-thumbnail-sizes-2027", priority: 0.8, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/guides/tiktok-image-sizes-2027", priority: 0.8, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/guides/facebook-image-sizes-2027", priority: 0.8, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/guides/pinterest-image-sizes-2027", priority: 0.8, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/guides/discord-image-sizes-2027", priority: 0.8, freq: "weekly" as const, modified: "2026-12-12" },
  { path: "/image-size-calculator", priority: 0.7, freq: "weekly" as const, modified: "2026-12-26" },
  { path: "/docs", priority: 0.7, freq: "weekly" as const, modified: "2026-12-26" },
  { path: "/about", priority: 0.5, freq: "monthly" as const, modified: "2026-12-24" },
  { path: "/author/sevenonelabs", priority: 0.4, freq: "monthly" as const, modified: "2026-12-12" },
  { path: "/editorial-standards", priority: 0.4, freq: "monthly" as const, modified: "2026-12-26" },
  { path: "/updates", priority: 0.4, freq: "weekly" as const, modified: "2026-12-24" },
  { path: "/contact", priority: 0.4, freq: "monthly" as const, modified: "2026-12-24" },
  { path: "/faq", priority: 0.5, freq: "monthly" as const, modified: "2026-10-08" },
  { path: "/support", priority: 0.4, freq: "monthly" as const, modified: "2026-12-24" },
  { path: "/privacy", priority: 0.3, freq: "monthly" as const, modified: "2026-12-26" },
  { path: "/terms", priority: 0.3, freq: "monthly" as const, modified: "2026-12-24" },
  { path: "/disclaimer", priority: 0.3, freq: "monthly" as const, modified: "2026-12-24" },
];

const SLUG_MAP: Record<string, string> = {
  instagram: "instagram", facebook: "facebook", "x-twitter": "x-twitter",
  linkedin: "linkedin", tiktok: "tiktok", youtube: "youtube",
  pinterest: "pinterest", snapchat: "snapchat", whatsapp: "whatsapp",
  twitch: "twitch", reddit: "reddit", telegram: "telegram", discord: "discord",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = SITE_URL;

  const staticEntries = STATIC_PAGES.map((p) => ({
    url: p.path ? new URL(p.path, siteUrl).href : new URL(siteUrl).origin,
    lastModified: p.modified,
    changeFrequency: p.freq,
    priority: p.priority,
  }));

  const platformEntries = Object.entries(SLUG_MAP).map(([slug]) => ({
    url: `${siteUrl}/resize/${slug}`,
    lastModified: "2026-12-26",
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const formatEntries = Object.keys(CONVERSIONS).map((pair) => ({
    url: `${siteUrl}/converter/${pair}`,
    lastModified: "2026-12-26",
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const docEntries = TOOL_DOCS.map((doc) => ({
    url: `${siteUrl}/docs/${doc.slug}`,
    lastModified: "2026-12-26",
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...platformEntries, ...formatEntries, ...docEntries];
}
