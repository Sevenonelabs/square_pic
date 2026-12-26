import socialGuides from "@/data/guide-editions-2027.json";

export interface Guide {
  path: string;
  title: string;
  description: string;
  date: string;
  category: string;
  readTime: string;
}

const categories: Record<keyof typeof socialGuides, string> = {
  "social-media-image-sizes": "Social Media",
  "instagram-feed-sizes": "Instagram",
  "facebook-image-sizes": "Facebook",
  "linkedin-image-sizes": "LinkedIn",
  "youtube-banner-thumbnail-sizes": "YouTube",
  "tiktok-image-sizes": "TikTok",
  "pinterest-image-sizes": "Pinterest",
  "discord-image-sizes": "Discord",
};

export const GUIDES: Guide[] = [
  ...Object.entries(socialGuides).map(([slug, guide]) => ({
    ...guide,
    path: `/guides/${slug}-2027`,
    date: "2026-10-09",
    category: categories[slug as keyof typeof socialGuides],
  })),
  {
    path: "/guides/square-image-size",
    title: "Square Image Size in Pixels and 1:1 Aspect Ratio",
    description: "Calculate square padding, crop loss and enlargement for your photo. Compare pixel dimensions and print sizes.",
    date: "2026-10-09",
    category: "Photo Editing",
    readTime: "5 min",
  },
  {
    path: "/guides/how-to-enlarge-a-photo",
    title: "How to Enlarge a Photo for Screens and Printing",
    description: "Use the print planner to calculate required pixels, source PPI and a supported enlargement. Check quality before exporting.",
    date: "2026-10-09",
    category: "Photo Editing",
    readTime: "5 min",
  },
  {
    path: "/guides/make-image-square-without-cropping",
    title: "How to Make an Image Square Without Cropping",
    description: "Learn how to make an image square without cropping. Follow photo examples, compare blur and solid padding, calculate borders and choose PNG, JPG or WebP export.",
    date: "2026-10-07",
    category: "Photo Editing",
    readTime: "6 min",
  },
  {
    path: "/guides/instagram-reels-stories-guide",
    title: "Instagram Reels & Stories Dimensions and Safe Zones",
    description: "Compare Instagram Reels and Stories dimensions, 9:16 format and safe-zone checks. Plan 1080x1920 artwork, review cover crops and keep text clear of controls.",
    date: "2026-10-07",
    category: "Instagram",
    readTime: "6 min",
  },
  {
    path: "/guides/how-to-enhance-photo-without-ai",
    title: "How to Enhance Photo Quality Without AI",
    description: "Learn how to improve photo clarity, dynamic range, and colors without AI hallucinations or waxy skin. Practical guide to non-AI image enhancement.",
    date: "2026-11-28",
    category: "Photo Editing",
    readTime: "6 min",
  },
  {
    path: "/guides/how-to-sharpen-blurry-photos",
    title: "How to Sharpen Photos and Scans Without Halos",
    description: "Compare sharpening settings for photos and text, spot halos and decide when to go back to the original.",
    date: "2026-11-28",
    category: "Photo Editing",
    readTime: "6 min",
  },
  {
    path: "/guides/how-to-bulk-upscale-images",
    title: "How to Bulk Upscale Images to 4K Online",
    description: "Batch upscale collections of photos, e-commerce listings, and product shots to 4K resolution online free without credit caps.",
    date: "2026-11-28",
    category: "Photo Editing",
    readTime: "7 min",
  },
  {
    path: "/guides/how-to-convert-image-to-300-dpi",
    title: "How to Convert Image to 300 DPI for Printing",
    description: "Learn how to convert any 72 DPI image to 300 DPI for physical printing. Calculate exact pixels and print dimensions without Photoshop.",
    date: "2026-11-28",
    category: "Photo Editing",
    readTime: "5 min",
  },
  {
    path: "/guides/how-to-make-4k-wallpaper",
    title: "How to Make a 4K Wallpaper from Any Photo",
    description: "Turn any photo into a 4K UHD or 21:9 Ultrawide wallpaper without black bars or distorted stretching using blur background fill.",
    date: "2026-11-28",
    category: "Photo Editing",
    readTime: "6 min",
  },
  {
    path: "/guides/how-to-upscale-pixel-art",
    title: "How to Upscale Pixel Art Without Blur or Distortion",
    description: "Learn how to upscale retro pixel art, 8-bit game sprites, and Minecraft textures without blur using nearest-neighbor scaling.",
    date: "2026-11-28",
    category: "Photo Editing",
    readTime: "5 min",
  },
  {
    path: "/guides/how-to-vectorize-image-to-svg",
    title: "How to Vectorize an Image to Scalable SVG Curves",
    description: "Complete guide to vectorizing PNG, JPG, and raster logos into scalable SVG paths using client-side Potrace edge tracing.",
    date: "2026-11-28",
    category: "Photo Editing",
    readTime: "6 min",
  },
  {
    path: "/guides/how-to-compress-image-to-target-size",
    title: "How to Compress an Image to a Target File Size",
    description: "Compress a JPG, PNG or WebP image to an exact KB or MB target. Compare quality and target-size modes, pick JPEG or WebP, and check the result.",
    date: "2026-12-26",
    category: "Photo Editing",
    readTime: "7 min",
  },
  {
    path: "/guides/png-vs-jpg-vs-webp-vs-svg",
    title: "PNG vs JPG vs WebP vs SVG: Image Format Guide",
    description: "Compare PNG, JPG, WebP, and SVG by compression, transparency, file size, and best use. Pick the right format for web, print, and logos.",
    date: "2026-12-26",
    category: "Formats & Specs",
    readTime: "6 min",
  },
  {
    path: "/guides/aspect-ratio-guide",
    title: "Image Aspect Ratios Explained: 1:1 to 21:9",
    description: "Learn how image aspect ratios work (1:1, 4:5, 3:2, 16:9, 9:16, 21:9). Calculate ratios with GCD, compare crop loss, and resize without stretching.",
    date: "2026-12-26",
    category: "Formats & Specs",
    readTime: "6 min",
  },
  {
    path: "/guides/image-resolution-vs-dpi-vs-ppi",
    title: "Resolution vs DPI vs PPI: Print & Web Guide",
    description: "Understand pixel resolution, DPI, and PPI without guesswork. Learn why 72 DPI does not matter on screens and how many pixels 300 DPI prints need.",
    date: "2026-12-26",
    category: "Formats & Specs",
    readTime: "5 min",
  },
  {
    path: "/guides/how-to-convert-webp-to-jpg-or-png",
    title: "How to Convert WebP to JPG or PNG",
    description: "Convert WebP images to JPG or PNG locally in your browser. Handle transparency safely, avoid quality loss, and understand animated WebP limits.",
    date: "2026-12-26",
    category: "Formats & Specs",
    readTime: "5 min",
  },
  {
    path: "/guides/how-to-create-a-favicon-ico",
    title: "How to Create a Favicon ICO From PNG or JPG",
    description: "Create a 256x256 PNG-backed ICO favicon from a PNG or JPG logo in your browser. Copy clean HTML head tags for modern browsers and Apple Touch icons.",
    date: "2026-12-26",
    category: "Formats & Specs",
    readTime: "5 min",
  },
  {
    path: "/guides/how-to-remove-exif-metadata-from-photos",
    title: "How to Remove EXIF Metadata From Photos",
    description: "Strip EXIF camera tags and GPS coordinates from photos locally using browser canvas re-encoding. Check trade-offs for DPI, color profiles, and quality.",
    date: "2026-12-26",
    category: "Photo Editing",
    readTime: "5 min",
  },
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
    "how-to-compress-image-to-target-size",
    "how-to-remove-exif-metadata-from-photos",
  ],
  "formats-specs": [
    "png-vs-jpg-vs-webp-vs-svg",
    "aspect-ratio-guide",
    "image-resolution-vs-dpi-vs-ppi",
    "how-to-convert-webp-to-jpg-or-png",
    "how-to-create-a-favicon-ico",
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
