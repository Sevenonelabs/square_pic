export type FaqCategoryId =
  | "getting-started"
  | "privacy-metadata"
  | "formats-limits"
  | "enhance-print-vector"
  | "social-support";

export interface FaqLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FaqItem {
  id: string;
  category: FaqCategoryId;
  question: string;
  /** Plain text rendered verbatim on the page and inside FAQPage JSON-LD. */
  answer: string;
  links?: FaqLink[];
}

export interface FaqCategory {
  id: FaqCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface ToolLimitRow {
  tool: string;
  href: string;
  maxInput: string;
  batch: string;
  outputs: string;
}

export const FAQ_LAST_REVIEWED = "December 26, 2026";
export const FAQ_LAST_REVIEWED_ISO = "2026-12-26";

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "getting-started",
    label: "Getting started",
    shortLabel: "Getting started",
    description: "Making square photos, pricing, accounts, devices, and exact output sizes.",
  },
  {
    id: "privacy-metadata",
    label: "Privacy and metadata",
    shortLabel: "Privacy",
    description: "How local browser processing, EXIF stripping, analytics, and transparency work.",
  },
  {
    id: "formats-limits",
    label: "Formats, limits, and batch work",
    shortLabel: "Formats & limits",
    description: "Supported file types, upload caps, ZIP exports, animations, and compression behavior.",
  },
  {
    id: "enhance-print-vector",
    label: "Upscaling, print, and vector tools",
    shortLabel: "Upscale, print & SVG",
    description: "Non-AI upscaling, pixel art, SVG tracing, 300 DPI metadata, sharpening, and wallpapers.",
  },
  {
    id: "social-support",
    label: "Social media and support",
    shortLabel: "Social & support",
    description: "Platform presets, size calculations, source code, bug reports, and corrections.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  // Getting started
  {
    id: "make-square-image-online",
    category: "getting-started",
    question: "How do I make a square image online?",
    answer:
      "Open the Square Image editor and select your photo. Choose Blur, Solid, or Transparent padding and keep Zoom at 100% if you want to keep the full photo. Pick 1080, 1200, or a custom square edge from 1 to 4096 pixels, then select Download & Share to save a PNG, JPEG, or WebP file.",
    links: [
      { label: "Open Square Image editor", href: "/" },
      { label: "Read Square Image docs", href: "/docs/square-image" },
    ],
  },
  {
    id: "make-square-without-cropping",
    category: "getting-started",
    question: "How can I make a photo square without cropping?",
    answer:
      "Pick Blur, Solid, or Transparent mode and leave Zoom at 100%. SquarePic fits the entire photo inside a 1:1 canvas and fills the empty sides with padding. Raising Zoom above 100% can trim edges, and Crop mode applies a centered crop instead of adding padding.",
    links: [
      { label: "Square without cropping guide", href: "/guides/make-image-square-without-cropping" },
    ],
  },
  {
    id: "blur-solid-transparent-crop-difference",
    category: "getting-started",
    question: "What is the difference between Blur, Solid, Transparent, and Crop?",
    answer:
      "Blur fills empty space with a blurred copy of your photo. Solid fills it with a color you choose. Transparent leaves the padding empty and switches export to PNG. Crop zooms to fill the square with a centered crop, which trims edges whenever your source photo is not already 1:1. Crop does not detect faces or subjects automatically.",
  },
  {
    id: "exact-square-size",
    category: "getting-started",
    question: "Can I set an exact square pixel size?",
    answer:
      "Yes. Use the 1080 or 1200 preset, or enter a whole number from 1 to 4096 in the custom square edge field and select Apply. Original size matches your source image's longest edge, capped at 4096 pixels with a notice when capped. The editor displays the final output dimensions before you download.",
  },
  {
    id: "free-account-watermarks",
    category: "getting-started",
    question: "Is SquarePic free, and does it require an account or add watermarks?",
    answer:
      "Every SquarePic tool is free with no account, no subscription, and no watermark on downloaded files. All 14 tools open immediately in the browser.",
  },
  {
    id: "mobile-browser-support",
    category: "getting-started",
    question: "Does SquarePic work on phones and tablets?",
    answer:
      "Yes. SquarePic runs in current versions of Chrome, Safari, Firefox, and Edge on desktop and mobile devices. Because editing uses device memory, very large exports or big PNG batches work more reliably on a laptop or desktop, or in smaller groups of 10 to 20 files on a phone.",
  },

  // Privacy and metadata
  {
    id: "images-uploaded-to-server",
    category: "privacy-metadata",
    question: "Are my images uploaded to a server?",
    answer:
      "No. SquarePic decodes, edits, compresses, converts, and exports images inside your browser using HTML5 Canvas, ImageData buffers, and client-side JavaScript. Your photos, original filenames, and pixel data never leave your device and are cleared from temporary memory when you refresh or close the tab.",
    links: [{ label: "Read the privacy policy", href: "/privacy" }],
  },
  {
    id: "exif-gps-metadata-removed",
    category: "privacy-metadata",
    question: "Does SquarePic remove EXIF and GPS metadata from photos?",
    answer:
      "Yes for tools that re-encode through HTML5 Canvas, including the Square Image editor, Image Cropper, Image Compressor, Image Converter, Upscalers, Photo Enhancer, and Sharpen Image. Re-encoding drops camera EXIF, timestamps, and GPS location tags. In the 300 DPI Converter, Metadata-only mode edits density headers in place instead of re-encoding pixels, so use Resample mode or run the file through another editor first if you want EXIF removed.",
    links: [
      { label: "EXIF removal guide", href: "/guides/how-to-remove-exif-metadata-from-photos" },
    ],
  },
  {
    id: "analytics-cookies-ads",
    category: "privacy-metadata",
    question: "Does SquarePic use analytics, cookies, or ads?",
    answer:
      "Optional Google Analytics 4 is off by default and only loads if you turn it on in the Privacy Policy. When enabled, it tracks page views and fixed tool categories such as output format, never filenames, image dimensions, or pixel data. Vercel Analytics and Speed Insights collect hosting and page-speed metrics, and browser localStorage saves your theme, sidebar, and analytics choice locally. SquarePic does not currently show ads.",
    links: [{ label: "Manage analytics preference", href: "/privacy#analytics" }],
  },
  {
    id: "transparent-logo-background",
    category: "privacy-metadata",
    question: "How do I keep a logo background transparent?",
    answer:
      "In the Square Image editor, choose Transparent mode. The checkerboard marks empty pixels, and exporting as PNG keeps both the new padding and any transparency already in your logo. Transparent mode does not remove a solid background baked into the original image. If you export as JPEG instead, transparent areas are filled with white because JPEG has no alpha channel.",
  },

  // Formats, limits, and batch work
  {
    id: "supported-formats",
    category: "formats-limits",
    question: "Which image formats can I open and export?",
    answer:
      "Input support depends on your browser's image decoder and typically covers JPEG, PNG, WebP, GIF, AVIF, and BMP. The Image Converter exports JPEG, PNG, WebP, and a single-size PNG-backed 256x256 ICO favicon. AVIF, BMP, GIF, and TIFF output are not currently available. Other editors export PNG, JPEG, and WebP, except the Image Compressor (JPEG and WebP), 300 DPI Converter (PNG and JPEG), Pixel Art Upscaler (PNG and WebP), and SVG Vectorizer (SVG and 4K PNG).",
    links: [
      { label: "Open Image Converter", href: "/converter" },
      { label: "PNG vs JPG vs WebP vs SVG", href: "/guides/png-vs-jpg-vs-webp-vs-svg" },
    ],
  },
  {
    id: "file-size-limits",
    category: "formats-limits",
    question: "Is there a file size limit for uploads?",
    answer:
      "Limits depend on the tool. The Square Image editor and Social Media Resizer cap uploads at 20 MB. The Image Compressor, Image Converter, 4K Image Upscaler, Batch Image Upscaler, Photo Enhancer, and Sharpen Image cap files at 30 MB each. Tools without a fixed upload cap still depend on your browser's HTML5 Canvas memory limits, which cap upscaled outputs at 40 million pixels or 16,384 pixels per side. See the tool limits table below for a full breakdown.",
    links: [{ label: "Jump to limits table", href: "#tool-limits" }],
  },
  {
    id: "batch-processing-zip",
    category: "formats-limits",
    question: "Which tools support batch processing and ZIP downloads?",
    answer:
      "Three tools process multiple images in one session: the Image Compressor, Image Converter, and Batch Image Upscaler. The Image Compressor and Batch Image Upscaler can bundle outputs into a single ZIP file inside your browser using JSZip. The Pixel Art Upscaler also exports a single sprite as an Asset Pack ZIP containing 1x, 2x, 4x, 8x, and 16x copies. All other tools edit one image at a time for direct control over framing and sliders.",
    links: [
      { label: "Image Compressor", href: "/compressor" },
      { label: "Image Converter", href: "/converter" },
      { label: "Batch Image Upscaler", href: "/batch-upscaler" },
    ],
  },
  {
    id: "animated-gif-webp",
    category: "formats-limits",
    question: "What happens if I upload an animated GIF or animated WebP?",
    answer:
      "Canvas-based editors decode one frame and export a still image. Animation timing and extra frames are not preserved on export.",
  },
  {
    id: "compressor-target-size-shrunk-or-larger",
    category: "formats-limits",
    question: "Why did compression shrink my pixel dimensions or make a file larger?",
    answer:
      "In Target Size mode, the Image Compressor runs an 8-step binary search between 5% and 95% quality. If even 5% quality exceeds your KB or MB limit, it scales width and height down by 0.8x per pass until the file fits. If a compressed file turns out larger than your original, the original is usually already compressed tightly. Try switching to WebP or lowering the quality slider, and always keep your original file because both JPEG and WebP exports are lossy.",
    links: [
      { label: "Target-size compression guide", href: "/guides/how-to-compress-image-to-target-size" },
    ],
  },
  {
    id: "transparency-turned-white-jpeg",
    category: "formats-limits",
    question: "Why did a transparent PNG turn white after converting or compressing?",
    answer:
      "JPEG does not support alpha transparency. Whenever you export a transparent PNG or WebP to JPEG, SquarePic fills transparent pixels with solid white. Switch the output format to PNG or WebP if you need to keep transparency.",
  },

  // Upscaling, print, and vector tools
  {
    id: "deterministic-no-ai",
    category: "enhance-print-vector",
    question: "Do SquarePic's upscaler, enhancer, and sharpen tools use AI?",
    answer:
      "No. Every enhancement tool runs deterministic pixel math in your browser. The 4K Image Upscaler pairs high-quality Canvas resampling with a 3x3 unsharp sharpening pass. The Photo Enhancer applies histogram Auto Levels, Clarity, Contrast, Brightness, Saturation, and Denoise. Sharpen Image uses a separable two-pass box-blur unsharp mask with a noise threshold. None of them invent textures or alter faces and text.",
    links: [
      { label: "Enhance without AI guide", href: "/guides/how-to-enhance-photo-without-ai" },
      { label: "Sharpen blurry photos guide", href: "/guides/how-to-sharpen-blurry-photos" },
    ],
  },
  {
    id: "upscaler-4k-limits",
    category: "enhance-print-vector",
    question: "Why does the 4K Image Upscaler block some small or huge images?",
    answer:
      "The 4K Image Upscaler enforces an 8x maximum enlargement factor, a 40 million pixel ceiling, and a 16,384 pixel edge limit so the browser tab does not crash from memory pressure. Because of the 8x cap, the 4K (3840 px longest edge) preset requires a source image whose longest edge is at least 480 pixels. For smaller images, choose 2x or 4x instead.",
    links: [{ label: "Open 4K Image Upscaler", href: "/upscaler" }],
  },
  {
    id: "pixel-art-nearest-neighbor",
    category: "enhance-print-vector",
    question: "How should I enlarge pixel art or 8-bit sprites without blur?",
    answer:
      "Use the Pixel Art Upscaler instead of the standard photo upscaler. It disables smoothing (nearest-neighbor sampling) and multiplies each pixel by an integer factor such as 2x, 4x, 8x, or 16x (clamped from 1x to 64x) so edges stay crisp without uneven pixels. It also extracts up to 64 palette colors, adds optional grids, 1px outlines, or CRT scanlines, and omits JPEG export to avoid fuzzy artifacts.",
    links: [
      { label: "Open Pixel Art Upscaler", href: "/pixel-art-upscaler" },
      { label: "Pixel art upscaling guide", href: "/guides/how-to-upscale-pixel-art" },
    ],
  },
  {
    id: "svg-vectorizer-photos-vs-logos",
    category: "enhance-print-vector",
    question: "Does the SVG Vectorizer work on photographs?",
    answer:
      "It is built for logos, icons, monograms, sketches, and flat illustrations. Using a client-side Potrace port, Monochrome mode thresholds artwork manually or via Auto (Otsu), while Color mode traces 2, 4, 8, or 16 quantized color layers into cubic Bezier curves. Realistic photos produce stylized, posterized vector layers rather than photorealistic detail.",
    links: [
      { label: "Open SVG Vectorizer", href: "/image-to-svg" },
      { label: "Vectorize to SVG guide", href: "/guides/how-to-vectorize-image-to-svg" },
    ],
  },
  {
    id: "dpi-metadata-vs-resample",
    category: "enhance-print-vector",
    question: "What is the difference between Metadata-only and Resample in the 300 DPI Converter?",
    answer:
      "Metadata-only keeps your original pixel count and writes the requested DPI (1 to 2400) directly into the PNG pHYs chunk or JPEG JFIF APP0 density header without re-encoding pixels. Resample scales the canvas to hit the exact pixel count required for a physical print size at your target DPI. Because WebP does not use those standard density chunks, export as PNG or JPEG for print labs. Keep in mind that changing DPI metadata alone does not add sharpness: a 4x6 inch print at 300 DPI needs at least 1200x1800 pixels.",
    links: [
      { label: "Open 300 DPI Converter", href: "/dpi-converter" },
      { label: "300 DPI printing guide", href: "/guides/how-to-convert-image-to-300-dpi" },
    ],
  },
  {
    id: "photo-enhancer-vs-sharpen",
    category: "enhance-print-vector",
    question: "Should I use Photo Enhancer or Sharpen Image?",
    answer:
      "Use Photo Enhancer when a picture looks flat, dim, washed out, or grainy, because it combines Auto Levels, Clarity, Contrast, Brightness, Saturation, and Denoise. Use Sharpen Image when colors already look right and you want unsharp-mask Radius (1 to 5 px) and Threshold (0 to 50) control to crisp up soft edges, scans, or text without boosting noise in smooth skies or skin.",
    links: [
      { label: "Photo Enhancer", href: "/photo-enhancer" },
      { label: "Sharpen Image", href: "/sharpen-image" },
    ],
  },
  {
    id: "4k-wallpaper-resizer",
    category: "enhance-print-vector",
    question: "Can I resize a vertical phone photo into a 4K desktop wallpaper?",
    answer:
      "Yes. In the 4K Wallpaper Resizer, pick a preset such as 4K UHD (3840x2160), Ultrawide (3440x1440), or Dual 4K (7680x2160), then choose Blur mode. Blur fills the empty sides with a softened copy of the photo and includes a Darken slider (0% to 60%) so desktop icons stay readable over bright scenes. Crop mode fills the entire frame with X and Y pan controls instead.",
    links: [
      { label: "Open 4K Wallpaper Resizer", href: "/4k-wallpaper-resizer" },
      { label: "4K wallpaper guide", href: "/guides/how-to-make-4k-wallpaper" },
    ],
  },

  // Social media and support
  {
    id: "social-media-platforms",
    category: "social-support",
    question: "Which social media platforms have built-in presets?",
    answer:
      "SquarePic includes preset sizes for 13 platforms: Instagram, Facebook, X/Twitter, LinkedIn, TikTok, YouTube, Pinterest, Snapchat, WhatsApp, Twitch, Reddit, Telegram, and Discord. Our 2027 planning guides label confirmed platform requirements separately from SquarePic working canvases and record when each source was checked.",
    links: [
      { label: "Open Social Media Resizer", href: "/resize/instagram" },
      { label: "Social media sizes 2027", href: "/guides/social-media-image-sizes-2027" },
    ],
  },
  {
    id: "instagram-square-photos",
    category: "social-support",
    question: "Can I make square Instagram photos without losing the edges?",
    answer:
      "Yes. Choose a 1:1 preset and use Blur or Solid padding with Zoom at 100%. Instagram can crop profile grids, feed previews, and Stories differently across devices, so double-check the upload preview inside Instagram before publishing.",
    links: [
      { label: "Instagram resizer", href: "/resize/instagram" },
      { label: "Instagram sizes 2027", href: "/guides/instagram-feed-sizes-2027" },
    ],
  },
  {
    id: "image-size-calculator-file-size",
    category: "social-support",
    question: "Can the Image Size Calculator predict final KB or MB file size?",
    answer:
      "No. Compressed byte size depends on image detail, format, and quality level. The calculator handles whole dimensions from 1 to 100,000 pixels to find aspect ratios, megapixels, proportional resize dimensions, print sizes at 72, 200, or 300 PPI, matching social presets, and uncompressed RGBA canvas memory. Use the Image Compressor to target an exact KB or MB file size.",
    links: [
      { label: "Open Image Size Calculator", href: "/image-size-calculator" },
    ],
  },
  {
    id: "open-source-comparison",
    category: "social-support",
    question: "Is SquarePic open source, and how does it compare to other editors?",
    answer:
      "Yes. SquarePic's source code is public on GitHub under SevenOneLabs, managed by Shivam. Unlike editors that require uploads, logins, or watermarks, SquarePic runs every tool locally in the browser and publishes reproducible format benchmarks, tool documentation, and dated editorial notes so you can check how each output is produced.",
    links: [
      { label: "View GitHub repository", href: "https://github.com/Sevenonelabs/square_pic", external: true },
      { label: "Format benchmark", href: "/converter#benchmark" },
      { label: "Editorial standards", href: "/editorial-standards" },
    ],
  },
  {
    id: "contact-support-report-bug",
    category: "social-support",
    question: "How do I contact support or report a bug or wrong dimension?",
    answer:
      "Use the form on the Support or Contact page to prepare a prefilled email draft to support@squarepic.io, which opens in your email app for you to review and send. No message is submitted to SquarePic servers from the form itself. Include the tool or guide URL, your browser, input dimensions, settings, and what you expected to see. Do not attach private photos; a short description or public sample filename is enough.",
    links: [
      { label: "Open Support contact form", href: "/support#contact-form" },
      { label: "View Updates & corrections", href: "/updates" },
    ],
  },
];

export const TOOL_LIMIT_ROWS: ToolLimitRow[] = [
  {
    tool: "Square Image editor",
    href: "/",
    maxInput: "20 MB",
    batch: "Single",
    outputs: "PNG, JPEG, WebP (up to 4096 px)",
  },
  {
    tool: "Social Media Resizer",
    href: "/resize/instagram",
    maxInput: "20 MB",
    batch: "Single",
    outputs: "PNG, JPEG, WebP",
  },
  {
    tool: "Image Compressor",
    href: "/compressor",
    maxInput: "30 MB / file",
    batch: "Yes (ZIP)",
    outputs: "JPEG, WebP",
  },
  {
    tool: "Image Converter",
    href: "/converter",
    maxInput: "30 MB / file",
    batch: "Yes",
    outputs: "PNG, JPEG, WebP, 256x256 ICO",
  },
  {
    tool: "4K Image Upscaler",
    href: "/upscaler",
    maxInput: "30 MB",
    batch: "Single",
    outputs: "PNG, JPEG, WebP (8x, 40 MP cap)",
  },
  {
    tool: "Batch Image Upscaler",
    href: "/batch-upscaler",
    maxInput: "30 MB / file",
    batch: "Yes (ZIP)",
    outputs: "PNG, JPEG, WebP (8x, 40 MP cap)",
  },
  {
    tool: "Photo Enhancer",
    href: "/photo-enhancer",
    maxInput: "30 MB",
    batch: "Single",
    outputs: "PNG, JPEG, WebP",
  },
  {
    tool: "Sharpen Image",
    href: "/sharpen-image",
    maxInput: "30 MB",
    batch: "Single",
    outputs: "PNG, JPEG, WebP",
  },
  {
    tool: "300 DPI Converter",
    href: "/dpi-converter",
    maxInput: "Browser RAM",
    batch: "Single",
    outputs: "PNG, JPEG (1 to 2400 DPI)",
  },
  {
    tool: "4K Wallpaper Resizer",
    href: "/4k-wallpaper-resizer",
    maxInput: "Browser RAM",
    batch: "Single",
    outputs: "PNG, JPEG, WebP (100 to 8192 px)",
  },
  {
    tool: "Pixel Art Upscaler",
    href: "/pixel-art-upscaler",
    maxInput: "Browser RAM",
    batch: "Single + ZIP",
    outputs: "PNG, WebP (1x to 64x integer)",
  },
  {
    tool: "SVG Vectorizer",
    href: "/image-to-svg",
    maxInput: "Browser RAM",
    batch: "Single",
    outputs: "SVG, 4K PNG, JSX",
  },
  {
    tool: "Image Cropper",
    href: "/cropper",
    maxInput: "Browser RAM",
    batch: "Single",
    outputs: "PNG, JPEG, WebP",
  },
];
