import { edition2027ForPath } from "@/lib/guide-editions";

export interface Guide {
  path: string;
  title: string;
  description: string;
  date: string;
}

const ORIGINAL_GUIDES: Guide[] = [
  {
    path: "/guides/square-image-size",
    title: "Square Image Sizes in Pixels: 1080×1080, 1200×1200 & More",
    description: "Calculate square padding, crop loss and enlargement for your photo. Compare pixel dimensions and print sizes.",
    date: "2026-10-09",
  },
  {
    path: "/guides/how-to-enlarge-a-photo",
    title: "How to Enlarge a Photo for Screens and Printing",
    description: "Use the print planner to calculate required pixels, source PPI and a supported enlargement. Check quality before exporting.",
    date: "2026-10-09",
  },
  {
    path: "/guides/make-image-square-without-cropping",
    title: "How to Make an Image Square Without Cropping",
    description: "Learn how to make an image square without cropping. Follow photo examples, compare blur and solid padding, calculate borders and choose PNG, JPG or WebP export.",
    date: "2026-10-07",
  },
  {
    path: "/guides/social-media-image-sizes-2026",
    title: "Social Media Image Sizes 2026: Cheat Sheet",
    description: "Compare social media image sizes for 2026 across 13 platforms. Find post, profile, banner and Story dimensions, aspect ratios and links to free image resizers.",
    date: "2026-07-19",
  },
  {
    path: "/guides/instagram-feed-sizes-2026",
    title: "Instagram Post Sizes 2026: Feed, Carousel & Profile",
    description: "Compare Instagram feed, carousel and profile sizes with square, portrait and landscape canvases. See fit-versus-crop examples and check placement previews.",
    date: "2026-07-19",
  },
  {
    path: "/guides/instagram-reels-stories-guide",
    title: "Instagram Reels & Stories Dimensions and Safe Zones",
    description: "Compare Instagram Reels and Stories dimensions, 9:16 format and safe-zone checks. Plan 1080x1920 artwork, review cover crops and keep text clear of controls.",
    date: "2026-10-07",
  },
  {
    path: "/guides/linkedin-image-sizes-2026",
    title: "LinkedIn Image Sizes 2026: Posts, Banners & Profiles",
    description: "Find LinkedIn post, profile and banner image sizes. Compare personal covers and company Pages, check aspect ratios and follow official image specifications.",
    date: "2026-07-19",
  },
  {
    path: "/guides/youtube-banner-thumbnail-sizes-2026",
    title: "YouTube Banner & Thumbnail Sizes: Channel Art",
    description: "Compare YouTube channel art, banner and thumbnail sizes for 2026. Find image dimensions, aspect ratios, profile sizes and guidance for device previews.",
    date: "2026-07-19",
  },
  {
    path: "/guides/tiktok-image-sizes-2026",
    title: "TikTok Image Sizes: Posts, Profiles & Covers",
    description: "Compare TikTok image dimensions for photo posts, profiles and video-cover artwork. Find aspect ratios, vertical canvases and export tips for each placement.",
    date: "2026-07-19",
  },
  {
    path: "/guides/facebook-image-sizes-2026",
    title: "Facebook Image Sizes 2026: Covers, Posts & Profiles",
    description: "Compare Facebook cover photo, post and profile picture dimensions. Find image aspect ratios, mobile crop guidance and export tips for different placements.",
    date: "2026-07-19",
  },
  {
    path: "/guides/pinterest-image-sizes-2026",
    title: "Pinterest Image Sizes 2026: Pins & Board Covers",
    description: "Compare Pinterest pin dimensions, 2:3 aspect ratios, board covers and profile pictures. Find working image sizes and export tips for static Pinterest artwork.",
    date: "2026-07-19",
  },
  {
    path: "/guides/discord-image-sizes-2026",
    title: "Discord Server Banner Size & Invite Splash",
    description: "Find Discord server banner size, invite splash dimensions and server icon presets. Check Boost access and troubleshoot an image missing from your invite link.",
    date: "2026-10-07",
  },
  {
    path: "/guides/how-to-enhance-photo-without-ai",
    title: "How to Enhance Photo Quality Without AI",
    description: "Learn how to improve photo clarity, dynamic range, and colors without AI hallucinations or waxy skin. Practical guide to non-AI image enhancement.",
    date: "2026-11-28",
  },
  {
    path: "/guides/how-to-sharpen-blurry-photos",
    title: "How to Sharpen Blurry Photos and Deblur Images",
    description: "Fix soft-focus photos, camera shake, and blurry text scans using precision unsharp masking and noise threshold control.",
    date: "2026-11-28",
  },
  {
    path: "/guides/how-to-bulk-upscale-images",
    title: "How to Bulk Upscale Images to 4K Online",
    description: "Batch upscale collections of photos, e-commerce listings, and product shots to 4K resolution online free without credit caps.",
    date: "2026-11-28",
  },
  {
    path: "/guides/how-to-convert-image-to-300-dpi",
    title: "How to Convert Image to 300 DPI for Printing",
    description: "Learn how to convert any 72 DPI image to 300 DPI for physical printing. Calculate exact pixels and print dimensions without Photoshop.",
    date: "2026-11-28",
  },
  {
    path: "/guides/how-to-make-4k-wallpaper",
    title: "How to Make a 4K Wallpaper from Any Photo",
    description: "Turn any photo into a 4K UHD or 21:9 Ultrawide wallpaper without black bars or distorted stretching using blur background fill.",
    date: "2026-11-28",
  },
  {
    path: "/guides/how-to-upscale-pixel-art",
    title: "How to Upscale Pixel Art Without Blur or Distortion",
    description: "Learn how to upscale retro pixel art, 8-bit game sprites, and Minecraft textures without blur using nearest-neighbor scaling.",
    date: "2026-11-28",
  },
  {
    path: "/guides/how-to-vectorize-image-to-svg",
    title: "How to Vectorize an Image to Scalable SVG Curves",
    description: "Complete guide to vectorizing PNG, JPG, and raster logos into scalable SVG paths using client-side Potrace edge tracing.",
    date: "2026-11-28",
  },
];

export const GUIDES: Guide[] = [
  ...ORIGINAL_GUIDES.filter((guide) => guide.path.endsWith("-2026")).map((guide) => {
    const edition = edition2027ForPath(guide.path);
    return { ...guide, path: guide.path.replace(/-2026$/, "-2027"), title: edition.title, description: edition.description, date: "2026-10-09" };
  }),
  ...ORIGINAL_GUIDES,
];

export const CATEGORY_KEYWORDS: Record<string, string[]> = {
  "photo-editing": [
    "make-image-square",
    "square-image-size",
    "how-to-enlarge-a-photo",
    "how-to-enhance-photo-without-ai",
    "how-to-sharpen-blurry-photos",
    "how-to-bulk-upscale-images",
    "how-to-convert-image-to-300-dpi",
    "how-to-make-4k-wallpaper",
    "how-to-upscale-pixel-art",
    "how-to-vectorize-image-to-svg",
  ],
  instagram: ["instagram"],
  linkedin: ["linkedin"],
  youtube: ["youtube"],
  tiktok: ["tiktok"],
  facebook: ["facebook"],
  pinterest: ["pinterest"],
  discord: ["discord"],
  "social-media": ["social-media"],
};

export function guidesForCategory(category: string): Guide[] {
  const keywords = CATEGORY_KEYWORDS[category.toLowerCase()];
  if (!keywords) return [];
  return GUIDES.filter((g) => keywords.some((k) => g.path.toLowerCase().includes(k)));
}
