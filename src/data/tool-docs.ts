import { TOOL_CATEGORIES, type ToolCategoryId } from "@/data/tool-catalog";

export interface ToolDocControl {
  name: string;
  options?: string;
  description: string;
}

export interface ToolDocFaq {
  question: string;
  answer: string;
}

export interface ToolDocAlternative {
  label: string;
  href: string;
  reason: string;
}

export interface ToolDocVisualExample {
  beforeSrc?: string;
  beforeLabel?: string;
  afterSrc: string;
  afterLabel: string;
  caption: string;
  pixelated?: boolean;
}

export interface ToolDoc {
  slug: string;
  title: string;
  toolHref: string;
  category: ToolCategoryId;
  summary: string;
  overview: string;
  howItWorks: string;
  formats: {
    input: string;
    output: string;
  };
  batchSupported: boolean;
  visualExample?: ToolDocVisualExample;
  useCases: string[];
  alternativeTools: ToolDocAlternative[];
  controls: ToolDocControl[];
  steps: string[];
  tips: string[];
  limits: string[];
  faqs: ToolDocFaq[];
  relatedGuide?: {
    label: string;
    href: string;
  };
  relatedGuides?: {
    label: string;
    href: string;
  }[];
}

export const TOOL_DOCS: ToolDoc[] = [
  {
    slug: "square-image",
    title: "Square Image Maker",
    toolHref: "/",
    category: "edit",
    summary:
      "Fit any portrait or landscape photo into a 1:1 square canvas with blur, solid color, or transparent padding, or crop to fill.",
    overview:
      "Many social profiles, product grids, and app icons require a 1:1 square aspect ratio. Cropping a rectangular photo directly often cuts off heads, text, or product edges. The Square Image Maker places your full photo inside a square canvas and fills the remaining space—or lets you frame a centered crop with live preview.",
    howItWorks:
      "When you select an image, the browser decodes it locally into an HTML5 Canvas element. In Blur mode, SquarePic draws a scaled, Gaussian-blurred copy of your photo onto the square background before centering the sharp original on top. In Solid or Transparent mode, it fills or clears the background canvas and scales your photo proportionally without stretching.",
    formats: {
      input: "JPEG, PNG, WebP, GIF, AVIF, BMP (up to 20 MB)",
      output: "PNG (with alpha transparency), JPEG, WebP",
    },
    batchSupported: false,
    visualExample: {
      beforeSrc: "/examples/portrait-source.webp",
      beforeLabel: "Original portrait",
      afterSrc: "/examples/portrait-blur.webp",
      afterLabel: "1:1 Square (Blur)",
      caption: "Rectangular portrait framed into a 1:1 square canvas using Blur padding—keeping the full subject intact.",
    },
    useCases: [
      "Centering rectangular product photos on clean white or transparent e-commerce canvases.",
      "Preparing circular profile avatars with breathing room around faces or logos.",
    ],
    alternativeTools: [
      {
        label: "Image Cropper",
        href: "/docs/image-cropper",
        reason: "when you want a custom free-form or non-square ratio like 4:5 or 16:9.",
      },
      {
        label: "Social Media Resizer",
        href: "/docs/social-media-resizer",
        reason: "when you need exact platform-specific banner, story, or thumbnail sizes.",
      },
    ],
    controls: [
      {
        name: "Background Mode",
        options: "Blur · Solid · Transparent · Crop",
        description:
          "Choose Blur (mirrored blurred photo backdrop), Solid (custom hex or preset color), Transparent (alpha PNG padding), or Crop (centered 1:1 fill).",
      },
      {
        name: "Output Size",
        options: "Presets (1080×1080, 1200×1200) or 1–4096 px",
        description:
          "Pick common social presets or enter any custom square dimension up to 4096 × 4096 px.",
      },
      {
        name: "Blur Intensity & Zoom",
        options: "Sliders",
        description:
          "Adjust background blur radius and fine-tune image zoom or padding inside the square frame.",
      },
      {
        name: "Export Format & Quality",
        options: "PNG · JPEG · WebP",
        description:
          "Download as lossless PNG or adjust the quality slider for JPEG and WebP.",
      },
    ],
    steps: [
      "Drop or select your photo in the editor upload area.",
      "Pick Blur, Solid, Transparent, or Crop depending on whether you want padding or edge trimming.",
      "Choose a target square size (such as 1080 × 1080 for social feeds) and inspect the live preview.",
      "Select PNG, JPEG, or WebP and click Download to save the square file to your device.",
    ],
    tips: [
      "Use Transparent mode with PNG export for logos and icons so they adapt to any page background.",
      "Keep important faces or text centered when using circular profile avatars.",
      "Use JPEG or WebP for photographs when you need smaller file sizes for the web.",
    ],
    limits: [
      "Recommended maximum input size: 20 MB.",
      "Maximum square output edge: 4096 × 4096 px.",
      "Canvas re-encoding strips camera EXIF and GPS metadata on export.",
    ],
    faqs: [
      {
        question: "Why does Transparent mode export with a solid background in JPEG?",
        answer:
          "JPEG does not support an alpha transparency channel. Switch the export format to PNG or WebP to preserve transparent padding.",
      },
      {
        question: "Does making an image square reduce its sharpness?",
        answer:
          "No, as long as you choose an output size equal to or larger than your source image's longer edge (up to 4096 px).",
      },
    ],
    relatedGuide: {
      label: "How to make an image square without cropping",
      href: "/guides/make-image-square-without-cropping",
    },
  },
  {
    slug: "image-cropper",
    title: "Image Cropper",
    toolHref: "/cropper",
    category: "edit",
    summary:
      "Crop photos with free-form handles or locked aspect ratios such as 1:1, 4:5, 16:9, and 9:16.",
    overview:
      "The Image Cropper lets you remove unwanted edges, fix composition, or prepare an image for a specific platform aspect ratio. You can drag corner and edge handles freely or lock the selection to standard ratios.",
    howItWorks:
      "Crop coordinates are calculated in source-pixel space on the client. On export, the selected rectangular region is copied onto a fresh HTML5 Canvas at full native resolution without re-encoding intermediate previews. PNG and WebP preserve transparency, while JPEG fills transparent areas with white.",
    formats: {
      input: "JPEG, PNG, WebP, GIF, AVIF",
      output: "PNG, JPEG, WebP",
    },
    batchSupported: false,
    visualExample: {
      beforeSrc: "/examples/lab/coffee.png",
      beforeLabel: "Original frame",
      afterSrc: "/examples/lab/coffee-crop.png",
      afterLabel: "Cropped region",
      caption: "Tightly cropped composition exported at native source pixel resolution.",
    },
    useCases: [
      "Trimming distracting edges or background clutter out of photos and screenshots.",
      "Locking framing to 4:5 for Instagram portrait posts or 16:9 for widescreen presentations.",
      "Extracting a clean rectangular region at full source pixel resolution.",
    ],
    alternativeTools: [
      {
        label: "Square Image Maker",
        href: "/docs/square-image",
        reason: "if you want a 1:1 square without cutting off any part of the photo.",
      },
      {
        label: "4K Wallpaper Resizer",
        href: "/docs/4k-wallpaper-resizer",
        reason: "if you need exact 4K, QHD, ultrawide, or mobile screen resolutions.",
      },
    ],
    controls: [
      {
        name: "Aspect Ratio Presets",
        options: "Free · 1:1 · 4:5 · 16:9 · 9:16 · 4:3 · 3:2",
        description:
          "Switch between free-form cropping and locked standard aspect ratios.",
      },
      {
        name: "Interactive Crop Box",
        options: "Drag & corner/edge handles",
        description:
          "Drag inside the box to reposition, or drag corners and edges to resize while viewing the live export pixel dimensions.",
      },
      {
        name: "Output Format & Quality",
        options: "PNG · JPEG · WebP",
        description:
          "Choose PNG for lossless crops or JPEG/WebP with an adjustable quality slider.",
      },
    ],
    steps: [
      "Upload or drop an image into the cropper workspace.",
      "Select Free-form or a preset aspect ratio.",
      "Drag the crop frame over the exact area you want to keep.",
      "Choose your export format and click Export Crop to download.",
    ],
    tips: [
      "Start with the highest-resolution original available so cropped regions remain sharp.",
      "Use 4:5 for vertical Instagram feed posts to maximize screen space without cropping.",
    ],
    limits: [
      "Exports at native source pixel resolution of the selected crop region.",
      "JPEG exports fill transparent pixels with white.",
      "EXIF metadata is stripped during Canvas export.",
    ],
    faqs: [
      {
        question: "Are my cropped dimensions exact pixels from the original photo?",
        answer:
          "Yes. The export size readout shows the exact pixel width and height extracted from your source image.",
      },
      {
        question: "Can I keep a transparent background after cropping a PNG?",
        answer:
          "Yes—export as PNG or WebP to preserve alpha transparency.",
      },
    ],
  },
  {
    slug: "social-media-resizer",
    title: "Social Media Resizer",
    toolHref: "/resize/instagram",
    category: "edit",
    summary:
      "Resize and frame photos using verified presets for Instagram, LinkedIn, YouTube, TikTok, X, Facebook, and more.",
    overview:
      "Each social network expects different dimensions for profile pictures, feed posts, banners, thumbnails, and Stories. The Social Media Resizer provides platform-specific presets across 13 networks so you can prepare assets without memorizing pixel dimensions.",
    howItWorks:
      "Selecting a platform and placement sets the target canvas width and height. Your photo is rendered locally inside that canvas using either fit-with-padding or cover-crop framing, preserving aspect ratio without distortion.",
    formats: {
      input: "JPEG, PNG, WebP, GIF, AVIF",
      output: "PNG, JPEG, WebP",
    },
    batchSupported: false,
    visualExample: {
      beforeSrc: "/examples/portrait-source.webp",
      beforeLabel: "Source photo",
      afterSrc: "/examples/lab/instagram-fit.webp",
      afterLabel: "Instagram preset",
      caption: "Source image framed into an Instagram feed preset without cropping subject edges.",
    },
    useCases: [
      "Formatting YouTube thumbnails (1280×720), channel banners, and LinkedIn cover images.",
      "Preparing Instagram feed posts, Stories, and Reels covers with safe-zone awareness.",
      "Adapting a single hero graphic across 13 social platforms quickly.",
    ],
    alternativeTools: [
      {
        label: "Image Size Calculator",
        href: "/docs/image-size-calculator",
        reason: "if you only want to check aspect ratios and matching platform presets before editing.",
      },
      {
        label: "Image Compressor",
        href: "/docs/image-compressor",
        reason: "if a social portal rejects your file for exceeding a KB/MB upload limit.",
      },
    ],
    controls: [
      {
        name: "Platform Selector",
        options: "13 platforms",
        description:
          "Switch between Instagram, Facebook, X/Twitter, LinkedIn, TikTok, YouTube, Pinterest, Snapchat, WhatsApp, Twitch, Reddit, Telegram, and Discord.",
      },
      {
        name: "Placement Preset",
        options: "Avatar · Post · Cover/Banner · Story/Reel · Thumbnail",
        description:
          "Pick placement dimensions tailored to the selected platform.",
      },
      {
        name: "Fit vs. Fill Framing",
        options: "Fit with padding · Crop to fill",
        description:
          "Fit the entire image inside the preset with background padding, or crop to fill the frame.",
      },
    ],
    steps: [
      "Open the platform page you are preparing graphics for (e.g., Instagram, LinkedIn, YouTube).",
      "Upload your source image and choose the placement preset.",
      "Review the live preview to confirm no text or faces are near safe-zone edges.",
      "Download the resized image and upload it to the platform.",
    ],
    tips: [
      "Always check platform safe zones on mobile and desktop for banners and cover photos.",
      "Cross-check our Social Media Image Sizes guide for the latest published platform notes.",
    ],
    limits: [
      "Exports one placement size at a time locally in your browser.",
      "Social networks still apply their own server-side compression after upload.",
    ],
    faqs: [
      {
        question: "Do social platforms still compress uploaded images?",
        answer:
          "Yes, most platforms re-encode uploads, but starting with the exact target pixel dimensions prevents awkward automatic cropping and reduces server-side downscaling artifacts.",
      },
      {
        question: "Where do the preset dimensions come from?",
        answer:
          "Presets combine confirmed platform documentation with standard working canvases documented in our 2027 social media size guides.",
      },
    ],
    relatedGuide: {
      label: "Social media image sizes 2027 guide",
      href: "/guides/social-media-image-sizes-2027",
    },
  },
  {
    slug: "4k-wallpaper-resizer",
    title: "4K Wallpaper Resizer",
    toolHref: "/4k-wallpaper-resizer",
    category: "edit",
    summary:
      "Fit or crop photos to 4K UHD (3840 × 2160), QHD, ultrawide 21:9, and mobile phone screen resolutions.",
    overview:
      "Standard camera photos rarely match 16:9 desktop monitors or tall smartphone screens. The 4K Wallpaper Resizer prepares crisp backgrounds for 4K TVs, ultrawide displays, laptops, and phones without awkward stretching.",
    howItWorks:
      "The tool configures a canvas at exact display pixel dimensions (such as 3840 × 2160 or 3440 × 1440, clamped to 100 to 8192 px per side) and renders your source image with high-quality canvas smoothing, optional ambient blur with darken control, solid framing, pan-adjustable cover cropping, or stretch fill.",
    formats: {
      input: "JPEG, PNG, WebP, AVIF",
      output: "PNG, JPEG, WebP",
    },
    batchSupported: false,
    visualExample: {
      afterSrc: "/examples/lab/launch-4k.webp",
      afterLabel: "4K UHD (3840 × 2160)",
      caption: "4K desktop wallpaper framed for 16:9 UHD displays without stretching.",
    },
    useCases: [
      "Turning vertical phone photos into 16:9 desktop or 4K TV wallpapers with ambient blur.",
      "Framing landscape shots for 21:9 ultrawide (3440 × 1440) or 32:9 dual-monitor setups.",
      "Sizing lock-screen wallpapers for iPhone, Android QHD+, and iPad Pro displays.",
    ],
    alternativeTools: [
      {
        label: "4K Image Upscaler",
        href: "/docs/4k-image-upscaler",
        reason: "if your source photo is small and needs 2× to 4× sharpening before becoming a wallpaper.",
      },
    ],
    controls: [
      {
        name: "Display Presets",
        options: "Desktop · Ultrawide · Mobile & Tablet",
        description:
          "Desktop: 4K UHD (3840 × 2160), 2K QHD (2560 × 1440), Full HD (1920 × 1080), 4K DCI (4096 × 2160). Ultrawide: 3440 × 1440, 5120 × 1440, Dual 4K (7680 × 2160), Dual 1080p (3840 × 1080). Mobile: iPhone Pro Max (1290 × 2796), iPhone Pro (1179 × 2556), Android QHD+ (1440 × 3200), iPad Pro 12.9 (2048 × 2732).",
      },
      {
        name: "Fit Mode",
        options: "Blur · Crop · Solid · Stretch",
        description:
          "Choose Blur (blurred backdrop with 5 to 60 px blur radius and 0 to 60% darken slider), Crop (fill frame with 0 to 100% X/Y pan), Solid (custom background color), or Stretch (not recommended for photos because it distorts proportions).",
      },
      {
        name: "Export Format & Quality",
        options: "PNG · JPEG · WebP",
        description:
          "Download as lossless PNG or JPEG/WebP with adjustable quality.",
      },
    ],
    steps: [
      "Upload the photo you want to turn into a wallpaper.",
      "Select your monitor or phone resolution preset.",
      "Choose Blur, Crop, or Solid framing and adjust pan or blur intensity if needed.",
      "Export as PNG, JPEG, or WebP.",
    ],
    tips: [
      "For 4K displays, start with a photo at least 2500 px wide for best sharpness.",
      "If your photo is vertical and your monitor is horizontal, Blur padding avoids losing the top and bottom of the scene.",
    ],
    limits: [
      "Output canvas matches the chosen screen preset (e.g., 3840 × 2160 for 4K UHD).",
      "Does not generate missing pixels via AI; use 4K Image Upscaler first for very small sources.",
    ],
    faqs: [
      {
        question: "How do I keep desktop icons readable over a bright wallpaper?",
        answer:
          "In Blur mode, use the Darken slider to dim the blurred backdrop slightly without affecting your main photo.",
      },
    ],
    relatedGuide: {
      label: "How to make a 4K wallpaper from any photo",
      href: "/guides/how-to-make-4k-wallpaper",
    },
  },
  {
    slug: "300-dpi-converter",
    title: "300 DPI Converter",
    toolHref: "/dpi-converter",
    category: "edit",
    summary:
      "Embed 300 DPI print metadata or resample pixel dimensions, and evaluate print quality across standard photo and paper sizes.",
    overview:
      "Print shops, publishers, and submission portals often require images tagged at 300 DPI (dots per inch). The 300 DPI Converter lets you either update the physical resolution metadata without altering pixels, or resample the image to hit exact print dimensions at 300 DPI.",
    howItWorks:
      "In Metadata-only mode, SquarePic writes the requested DPI directly into the file bytes in your browser—updating the PNG pHYs chunk (pixels per meter) or JPEG JFIF APP0 density header without re-encoding pixels. In Resample mode, it scales the canvas to the target pixel count for your chosen physical print size and DPI.",
    formats: {
      input: "JPEG, PNG, WebP",
      output: "JPEG, PNG (with embedded DPI metadata)",
    },
    batchSupported: false,
    visualExample: {
      beforeSrc: "/examples/lab/coffee.png",
      beforeLabel: "72 DPI web image",
      afterSrc: "/examples/lab/coffee-300.png",
      afterLabel: "300 DPI print export",
      caption: "Image tagged with 300 DPI density metadata (PNG pHYs / JPEG JFIF APP0) for print workflows.",
    },
    useCases: [
      "Tagging 72 DPI web exports as 300 DPI for print shops, book interiors, or academic journals.",
      "Checking whether a photo has enough pixels for 4×6, 8×10, A4, or 24×36 poster prints.",
      "Resampling an artwork to exact physical dimensions in inches or centimeters.",
    ],
    alternativeTools: [
      {
        label: "4K Image Upscaler",
        href: "/docs/4k-image-upscaler",
        reason: "if the Print Size Evaluator shows 'Pixelated (<150 DPI)' and you want sharpened enlargement first.",
      },
    ],
    controls: [
      {
        name: "Target DPI & Units",
        options: "72 · 150 · 300 · Custom (1–2400 DPI) · in / cm",
        description:
          "Choose standard print or screen DPI (or any custom value) and toggle physical measurements between inches and centimeters.",
      },
      {
        name: "Processing Mode",
        options: "Metadata-only · Resample",
        description:
          "Metadata-only keeps original pixel dimensions and updates the PNG/JPEG density header; Resample scales the pixel dimensions to match the print size.",
      },
      {
        name: "Print Size Evaluator",
        options: "Photo · Poster · ISO (A6–A1) · Square",
        description:
          "Checks your image against standard print sizes with ratings from Ultra HD (300+ DPI) down to Pixelated (<150 DPI).",
      },
      {
        name: "Export Format & Quality",
        options: "PNG · JPEG",
        description:
          "Export as PNG or JPEG (with adjustable JPG quality when saving as JPEG).",
      },
    ],
    steps: [
      "Upload your image to inspect its current pixel dimensions and print quality ratings.",
      "Select 300 DPI (or enter a custom DPI) and choose Metadata-only or Resample mode.",
      "Check the physical width and height in inches or centimeters.",
      "Download the updated PNG or JPEG with embedded DPI metadata.",
    ],
    tips: [
      "Changing DPI metadata alone does not add detail—for a 4 × 6 inch print at 300 DPI, you need at least 1200 × 1800 pixels.",
      "Choose the same output format as your original file in Metadata-only mode to avoid unnecessary re-encoding.",
    ],
    limits: [
      "WebP does not use standard PNG pHYs or JPEG JFIF DPI chunks; export as PNG or JPEG for embedded print DPI metadata.",
      "Supported DPI metadata range: 1 to 2400 DPI.",
    ],
    faqs: [
      {
        question: "Why doesn't Windows or macOS always show 300 DPI in quick preview?",
        answer:
          "Some OS file previews ignore density headers or cache old thumbnails, whereas print software like Photoshop, Lightroom, InDesign, and print-shop portals read the embedded JFIF APP0 and PNG pHYs chunks directly.",
      },
    ],
    relatedGuide: {
      label: "How to convert image to 300 DPI for printing",
      href: "/guides/how-to-convert-image-to-300-dpi",
    },
    relatedGuides: [
      {
        label: "Resolution vs DPI vs PPI explained",
        href: "/guides/image-resolution-vs-dpi-vs-ppi",
      },
    ],
  },
  {
    slug: "image-size-calculator",
    title: "Image Size Calculator",
    toolHref: "/image-size-calculator",
    category: "edit",
    summary:
      "Calculate aspect ratios, megapixels, proportional width or height, print sizes at 72/200/300 PPI, and matching platform presets.",
    overview:
      "Before resizing or cropping a set of images, check the exact pixel math. The Image Size Calculator simplifies aspect ratios, calculates proportional width or height in either direction, converts pixels to physical print sizes in inches and cm, estimates uncompressed RGBA canvas memory, and matches presets across 13 social platforms.",
    howItWorks:
      "Pure client-side math using greatest-common-divisor (GCD) ratio simplification, proportional rounding, PPI division, and width × height × 4 bytes for uncompressed RGBA memory. No image upload or server call happens.",
    formats: {
      input: "Whole pixel dimensions from 1 to 100,000 px",
      output: "Calculated pixel dimensions, ratio, MP, print size (in/cm), and matching presets",
    },
    batchSupported: false,
    useCases: [
      "Finding the exact proportional height or width when resizing a 1200 × 800 photo.",
      "Checking physical print dimensions in inches and cm at 72, 200, or 300 PPI.",
      "Finding social media placements that share your photo's native aspect ratio.",
    ],
    alternativeTools: [
      {
        label: "300 DPI Converter",
        href: "/docs/300-dpi-converter",
        reason: "if you want to embed 300 DPI density metadata inside an actual PNG or JPEG file.",
      },
    ],
    controls: [
      {
        name: "Quick Size Chips",
        options: "1080×1080 · 1080×1350 · 1080×1920 · 1200×630 · 1920×1080 · 3840×2160",
        description:
          "Load common social, web, and 4K dimensions with one click.",
      },
      {
        name: "Original Dimensions",
        options: "Width × Height (1 to 100,000 px)",
        description:
          "Enter source width and height to view the simplified aspect ratio, orientation, total pixels/MP, shape preview box, 300 PPI print size, and uncompressed RGBA memory.",
      },
      {
        name: "Proportional Resize Lock",
        options: "Set width · Set height",
        description:
          "Choose whether to lock a new width or a new height to compute the matching dimension and scale factor without distortion.",
      },
      {
        name: "Matching Platform Presets",
        options: "Exact match & same-ratio list",
        description:
          "Lists exact-dimension matches and same-ratio presets across 13 social platforms.",
      },
    ],
    steps: [
      "Enter your original image width and height in pixels, or click a quick preset chip.",
      "Review the simplified aspect ratio, megapixels, shape preview, and 72/200/300 PPI print sizes.",
      "Toggle Set width or Set height to compute a proportional resize dimension.",
      "Click any matching platform preset to open the editor preloaded with those dimensions.",
    ],
    tips: [
      "Use the calculator before exporting large print or banner assets to avoid unexpected cropping.",
    ],
    limits: [
      "Calculates pixel geometry, print size, and uncompressed canvas RAM only. It does not predict compressed JPG or WebP byte size.",
    ],
    faqs: [
      {
        question: "Can the calculator predict exact KB or MB file size?",
        answer:
          "No. Compressed file size depends on image complexity, format, and quality setting. The RGBA figure estimates uncompressed canvas memory in RAM. Use the Image Compressor to reach an exact KB or MB target.",
      },
    ],
    relatedGuide: {
      label: "Image aspect ratios explained (1:1, 4:5, 16:9, 9:16, 21:9)",
      href: "/guides/aspect-ratio-guide",
    },
    relatedGuides: [
      {
        label: "Square image size in pixels and 1:1 ratio",
        href: "/guides/square-image-size",
      },
    ],
  },
  {
    slug: "image-compressor",
    title: "Image Compressor",
    toolHref: "/compressor",
    category: "optimize",
    summary:
      "Shrink PNG, JPG, and WebP images (up to 30 MB each) by quality slider or target KB/MB size. Export JPEG or WebP in single or batch mode.",
    overview:
      "Large image files slow down websites and bounce off email or form upload limits. The Image Compressor re-encodes PNG, JPEG, and WebP images into smaller JPEG or WebP files right in your browser, individually or in batches, with an automated target-size mode for strict KB limits.",
    howItWorks:
      "SquarePic decodes each file locally and re-encodes it through HTML5 Canvas `toBlob` into JPEG (with white background fill for transparency) or WebP. In Quality Slider mode, it encodes once at 5% to 95%. In Target Size mode, it runs an 8-step binary search between 5% and 95% quality. If even 5% exceeds the target, it scales dimensions by 0.8× per pass until the file fits or hits a 1×1 minimum.",
    formats: {
      input: "PNG, JPEG, WebP (up to 30 MB each)",
      output: "JPEG, WebP (lossy export)",
    },
    batchSupported: true,
    visualExample: {
      beforeSrc: "/examples/compression-photo-source.jpg",
      beforeLabel: "Original JPEG",
      afterSrc: "/examples/compression-photo-100kb.webp",
      afterLabel: "Compressed WebP (<100 KB)",
      caption: "High-resolution photograph compressed under a 100 KB cap in Target Size mode using WebP.",
    },
    useCases: [
      "Hitting strict upload caps (such as 50 KB, 100 KB, or 200 KB) on passport, job, or government portals.",
      "Shrinking blog hero images and product photos to WebP for faster page loads.",
      "Compressing multiple images at once without uploading private documents.",
    ],
    alternativeTools: [
      {
        label: "Image Converter",
        href: "/docs/image-converter",
        reason: "if you need lossless PNG output, 256×256 ICO favicons, or per-file format conversion.",
      },
    ],
    controls: [
      {
        name: "Compression Mode",
        options: "Quality Slider (5% to 95%) · Target Size (KB / MB)",
        description:
          "Pick a fixed quality percentage or let binary search target an exact KB or MB cap.",
      },
      {
        name: "Output Format",
        options: "JPEG · WebP",
        description:
          "WebP usually produces smaller files at similar visual quality and keeps transparency. JPEG works on older forms and fills transparency with white.",
      },
      {
        name: "Batch Queue & ZIP Export",
        options: "Individual download · Download ZIP",
        description:
          "Compare original vs. compressed size and output dimensions for each file, then download individually or as a single ZIP.",
      },
    ],
    steps: [
      "Drop one or more PNG, JPG, or WebP images (up to 30 MB each) into the compressor.",
      "Choose Quality Slider mode or switch to Target Size and enter a KB or MB limit.",
      "Select JPEG or WebP output and run compression.",
      "Check both the final byte size and pixel dimensions, then download individually or as a ZIP.",
    ],
    tips: [
      "Keep your original file before compressing because both JPEG and WebP exports are lossy.",
      "For strict government or portal upload limits (e.g., 100 KB or 200 KB), use Target Size mode and check the resulting pixel dimensions.",
      "Canvas re-encoding strips original camera EXIF and GPS metadata from the exported file.",
    ],
    limits: [
      "Maximum input file size: 30 MB per file.",
      "Outputs JPEG or WebP only (does not export lossless PNG).",
      "Very small KB targets can trigger automatic 0.8× proportional downscaling steps when 5% quality is still too large.",
    ],
    faqs: [
      {
        question: "Can I export a compressed PNG from the Image Compressor?",
        answer:
          "No. This tool exports lossy JPEG or WebP. Use the Image Converter if you need a lossless PNG copy.",
      },
      {
        question: "Why did my image dimensions shrink in Target Size mode?",
        answer:
          "When lowering quality down to 5% still cannot fit inside your KB or MB limit, the compressor reduces width and height by 20% per step until the file fits.",
      },
    ],
    relatedGuide: {
      label: "How to compress an image to a target file size",
      href: "/guides/how-to-compress-image-to-target-size",
    },
    relatedGuides: [
      {
        label: "Remove EXIF and GPS metadata from photos",
        href: "/guides/how-to-remove-exif-metadata-from-photos",
      },
    ],
  },
  {
    slug: "image-converter",
    title: "Image Converter",
    toolHref: "/converter",
    category: "optimize",
    summary:
      "Convert single or batch images between JPG, PNG, WebP, and 256×256 ICO favicon formats locally.",
    overview:
      "Different workflows require different file formats: PNG for lossless transparency, JPG for universal photo compatibility, WebP for fast web delivery, and ICO for browser favicons. The Image Converter handles single files or batches in one tab, alongside dedicated format-pair routes.",
    howItWorks:
      "Your browser decodes each source file (up to 30 MB) into raw pixel data and re-encodes it into the target format using native Canvas encoders—and a dedicated PNG-backed 256×256 ICO container builder for favicons. When exporting to JPEG, transparent pixels are automatically filled with white.",
    formats: {
      input: "JPEG, PNG, WebP, GIF, BMP, AVIF, SVG (up to 30 MB each)",
      output: "PNG, JPEG, WebP, ICO (256 × 256)",
    },
    batchSupported: true,
    visualExample: {
      beforeSrc: "/examples/lab/astronaut.png",
      beforeLabel: "Source PNG",
      afterSrc: "/examples/lab/astronaut-export.webp",
      afterLabel: "Converted WebP",
      caption: "Client-side format conversion from PNG to WebP with adjustable quality.",
    },
    useCases: [
      "Converting WebP downloads into JPG or PNG for desktop apps and upload forms.",
      "Batch-converting PNG or JPG assets to WebP for web performance.",
      "Generating a 256×256 `.ico` favicon directly from a PNG or JPG logo.",
    ],
    alternativeTools: [
      {
        label: "SVG Vectorizer",
        href: "/docs/svg-vectorizer",
        reason: "if you want to trace a raster PNG/JPG logo into scalable vector SVG paths.",
      },
      {
        label: "Image Compressor",
        href: "/docs/image-compressor",
        reason: "if you need to hit a specific KB or MB file size limit.",
      },
    ],
    controls: [
      {
        name: "Target Format",
        options: "PNG · JPEG · WebP · ICO",
        description:
          "Pick the output format independently for each queued file.",
      },
      {
        name: "Quality Setting",
        options: "Slider (JPEG & WebP)",
        description:
          "Adjust compression quality for lossy formats (default 80%).",
      },
    ],
    steps: [
      "Select or drop one or more images you want to convert.",
      "Choose the destination format (JPG, PNG, WebP, or ICO).",
      "Adjust quality if exporting JPEG or WebP.",
      "Click Download to save the converted file and compare the before/after byte size.",
    ],
    tips: [
      "Use WebP for websites to improve Core Web Vitals and Largest Contentful Paint.",
      "Use PNG to ICO or JPG to ICO to generate a ready-to-use 256×256 favicon.",
    ],
    limits: [
      "Supports batch files up to 30 MB each.",
      "ICO output produces a single-size PNG-backed 256 × 256 favicon.",
      "Animated WebP/GIF inputs export as a still frame.",
    ],
    faqs: [
      {
        question: "What happens to transparent backgrounds when converting PNG to JPG?",
        answer:
          "Because JPEG has no alpha channel, transparent pixels are automatically filled with a clean white background.",
      },
    ],
    relatedGuide: {
      label: "PNG vs JPG vs WebP vs SVG: which image format to use",
      href: "/guides/png-vs-jpg-vs-webp-vs-svg",
    },
    relatedGuides: [
      {
        label: "How to convert WebP to JPG or PNG",
        href: "/guides/how-to-convert-webp-to-jpg-or-png",
      },
      {
        label: "How to create a favicon ICO from PNG or JPG",
        href: "/guides/how-to-create-a-favicon-ico",
      },
    ],
  },
  {
    slug: "svg-vectorizer",
    title: "SVG Vectorizer",
    toolHref: "/image-to-svg",
    category: "optimize",
    summary:
      "Trace raster logos, icons, and illustrations into clean, infinitely scalable monochrome or color SVG vector paths.",
    overview:
      "Raster images (PNG, JPG) pixelate when scaled up for posters, signage, or retina displays. The SVG Vectorizer traces logos, sketches, and illustrations into mathematical Bezier curves saved as an SVG file—supporting both crisp Monochrome tracing and multi-layer Color tracing.",
    howItWorks:
      "Powered by a client-side JavaScript port of the Potrace vectorization algorithm. In Monochrome mode, the image is thresholded (manually or via automatic Otsu thresholding) into a binary bitmap, contours are traced, and corners are smoothed into cubic Bezier curves. In Color mode, quantized color layers are traced and stacked with interactive color swatches.",
    formats: {
      input: "PNG, JPEG, WebP, BMP, GIF",
      output: "SVG (Scalable Vector Graphics)",
    },
    batchSupported: false,
    visualExample: {
      beforeSrc: "/examples/vector-mountain-source.png",
      beforeLabel: "Raster PNG",
      afterSrc: "/examples/vector-mountain-traced.svg",
      afterLabel: "Traced SVG curves",
      caption: "Raster artwork traced into smooth, infinitely scalable SVG Bezier paths with Potrace.",
    },
    useCases: [
      "Converting flat PNG logos, monograms, and hand-drawn ink signatures into crisp SVGs.",
      "Preparing icons and illustrations for Figma, Illustrator, laser cutting, or plotter workflows.",
      "Eliminating jagged edges on small graphics before printing large signage.",
    ],
    alternativeTools: [
      {
        label: "Pixel Art Upscaler",
        href: "/docs/pixel-art-upscaler",
        reason: "if your graphic is retro pixel art that should stay blocky rather than smoothed into curves.",
      },
    ],
    controls: [
      {
        name: "Tracing Presets & Mode",
        options: "Logo & Badge · Clean Silhouette · Detailed Line Art · 4-Tone Poster · Vibrant Illustration",
        description:
          "Pick one of five built-in presets or switch manually between Monochrome and Color tracing (2, 4, 8, or 16 palette colors).",
      },
      {
        name: "Brightness Threshold",
        options: "0 to 255 or Auto (Otsu)",
        description:
          "In Monochrome mode, set a manual brightness cutoff or use Auto (Otsu) to compute the cutoff automatically.",
      },
      {
        name: "Despeckle (Turdsize) & Curve Optimization",
        options: "Turdsize 0 to 100 · Alphamax 0.0 to 1.34 · Opttolerance 0.1 to 1.0",
        description:
          "Suppress stray specks, tune corner sharpness vs. smooth arcs, and control Bezier optimization tolerance.",
      },
      {
        name: "Split View & Exports",
        options: "SVG · 4K PNG · Copy SVG · Copy React JSX",
        description:
          "Compare original raster vs. traced vector with a split slider, inspect generated code, and download as SVG or 4K PNG.",
      },
    ],
    steps: [
      "Upload a high-contrast logo, sketch, or icon.",
      "Pick a tracing preset or choose Monochrome or Color mode (2, 4, 8, or 16 colors).",
      "Adjust Brightness Threshold (or Auto Otsu), Despeckle, and Alphamax until edges look clean.",
      "Inspect the split comparison view, then download `.svg`, 4K PNG, or copy SVG / React JSX code.",
    ],
    tips: [
      "Works best on logos, line art, icons, and signatures with clear contrast.",
      "Crop tightly around the subject first for cleaner SVG viewBox bounds.",
    ],
    limits: [
      "Designed for flat artwork, logos, and line art—complex photographs produce posterized vector layers.",
    ],
    faqs: [
      {
        question: "Is SVG Vectorizer suitable for realistic photographs?",
        answer:
          "Potrace is designed for flat graphics, logos, line art, and illustrations. Vectorizing complex photographs produces stylized posterized shapes rather than photorealistic detail.",
      },
    ],
    relatedGuide: {
      label: "How to vectorize an image into scalable SVG curves",
      href: "/guides/how-to-vectorize-image-to-svg",
    },
  },
  {
    slug: "4k-image-upscaler",
    title: "4K Image Upscaler",
    toolHref: "/upscaler",
    category: "enhance",
    summary:
      "Enlarge images 2×, 3×, 4×, or to a 3840 px 4K edge with crisp resampling, sharpening levels, and split comparison.",
    overview:
      "Small images look blurry or blocky when printed or displayed on modern high-DPI screens. The 4K Image Upscaler scales images up to 4× or 3840 px locally without uploading private photos to an AI cloud server or inventing fake textures.",
    howItWorks:
      "Uses high-quality HTML5 Canvas resampling paired with a 3×3 box-average unsharp sharpening pass (`Off` = 0, `Subtle` = 0.35, `Crisp` = 0.65, `Ultra` = 1.0). Enforces limits of 8× max scale, 40 million output pixels, and 16,384 px per side.",
    formats: {
      input: "JPEG, PNG, WebP (up to 30 MB)",
      output: "PNG, JPEG, WebP",
    },
    batchSupported: false,
    visualExample: {
      beforeSrc: "/examples/lab/cat-1x.png",
      beforeLabel: "Original 1×",
      afterSrc: "/examples/lab/cat-2x.png",
      afterLabel: "Upscaled 2×",
      caption: "Deterministic Canvas resampling with Crisp edge enhancement—no AI hallucinations.",
    },
    useCases: [
      "Enlarging portraits, product shots, or documents for 4K displays or 300 DPI printing without AI face distortion.",
      "Sharpening an already-large 4K image at 1× scale.",
      "Comparing upscaled edge clarity against the original using the split slider.",
    ],
    alternativeTools: [
      {
        label: "Batch Image Upscaler",
        href: "/docs/batch-image-upscaler",
        reason: "if you have multiple images to upscale at once and want a ZIP download.",
      },
      {
        label: "Pixel Art Upscaler",
        href: "/docs/pixel-art-upscaler",
        reason: "if you are enlarging retro sprites or pixel icons that need hard nearest-neighbor edges.",
      },
    ],
    controls: [
      {
        name: "Scale Factor",
        options: "1× · 2× · 3× · 4× · 4K (3840 px)",
        description:
          "Choose an integer multiplier or Fit to 4K longest edge (use 1× to sharpen images already at 3840 px+).",
      },
      {
        name: "Sharpen Level",
        options: "Off · Subtle · Crisp · Ultra",
        description:
          "Control post-upscale edge clarity.",
      },
      {
        name: "View Mode & Split Slider",
        options: "Original · Upscaled · Compare",
        description:
          "Inspect fine detail side-by-side with an interactive split-slider.",
      },
      {
        name: "Export Format & Quality",
        options: "PNG · JPEG · WebP",
        description:
          "Download as lossless PNG or quality-adjusted JPEG/WebP.",
      },
    ],
    steps: [
      "Upload the small image you want to enlarge.",
      "Select 2×, 3×, 4×, or 4K preset (or 1× if your image is already 3840 px+).",
      "Choose a Sharpen level and inspect the before/after comparison slider.",
      "Select PNG, JPEG, or WebP and download the upscaled image.",
    ],
    tips: [
      "If you are enlarging pixel art or retro game sprites, use the dedicated Pixel Art Upscaler instead so edges stay razor-sharp.",
    ],
    limits: [
      "Maximum enlargement factor: 8× (for the 4K 3840 px preset, start with a long edge of at least 480 px).",
      "Maximum input file size: 30 MB.",
      "Browser safety cap: 40 million total pixels or 16,384 px per side.",
      "Non-AI deterministic resampling preserves real geometry and does not invent missing textures.",
    ],
    faqs: [
      {
        question: "Why is there a 40-megapixel / 16,384 px limit?",
        answer:
          "Browsers enforce maximum HTML5 Canvas dimensions to prevent tab crashes and out-of-memory errors on mobile and desktop devices.",
      },
    ],
    relatedGuide: {
      label: "How to enlarge a photo for screens and printing",
      href: "/guides/how-to-enlarge-a-photo",
    },
  },
  {
    slug: "batch-image-upscaler",
    title: "Batch Image Upscaler",
    toolHref: "/batch-upscaler",
    category: "enhance",
    summary:
      "Upscale multiple images at once to 2×, 3×, 4×, or 4K in your browser and download them individually or as a ZIP.",
    overview:
      "When you have a folder of product photos, thumbnails, or scans that all need enlarging, doing them one by one is slow. The Batch Image Upscaler processes an entire queue locally and packages the results into a single ZIP file.",
    howItWorks:
      "Files are queued and processed up to two at a time in browser memory with your chosen scale factor and sharpen level to keep RAM usage predictable, then bundled client-side using JSZip into a single downloadable archive.",
    formats: {
      input: "Multiple JPEG, PNG, or WebP files (up to 30 MB each)",
      output: "Individual PNG, JPEG, WebP files or a bulk ZIP archive",
    },
    batchSupported: true,
    visualExample: {
      beforeSrc: "/examples/lab/coffee.png",
      beforeLabel: "Queued source",
      afterSrc: "/examples/lab/coffee-2x.png",
      afterLabel: "Batch 2× output",
      caption: "Batch-processed images upscaled in browser memory and packaged into a ZIP.",
    },
    useCases: [
      "Enlarging an entire set of e-commerce product photos or blog thumbnails to 2× or 4K.",
      "Applying uniform Crisp sharpening across a batch of document scans.",
      "Exporting a ready-to-share ZIP archive without server uploads.",
    ],
    alternativeTools: [
      {
        label: "4K Image Upscaler",
        href: "/docs/4k-image-upscaler",
        reason: "if you want a live before/after split comparison slider on a single photo.",
      },
    ],
    controls: [
      {
        name: "Batch Scale & Sharpen",
        options: "2× · 3× · 4× · 4K | Off · Subtle · Crisp · Ultra",
        description:
          "Apply uniform scaling and edge sharpening across all queued images.",
      },
      {
        name: "Output Format & Quality",
        options: "PNG · JPEG · WebP",
        description:
          "Choose export format (with quality slider for JPEG/WebP).",
      },
      {
        name: "Progress Queue & ZIP Export",
        options: "Per-file download or Download All (ZIP)",
        description:
          "Monitor per-file pixel dimensions and status, and download individually or as a single ZIP.",
      },
    ],
    steps: [
      "Select or drag a set of images into the batch queue.",
      "Choose your target scale factor (2×, 3×, 4×, or 4K), sharpen level, and output format.",
      "Wait for the completed count and check any errors before downloading.",
      "Download individual files or click Download All (ZIP).",
    ],
    tips: [
      "On mobile devices or older laptops, keep batches to 10–20 large images at a time to avoid browser memory limits.",
    ],
    limits: [
      "Maximum enlargement factor: 8× (for the 4K 3840 px preset, start with a long edge of at least 480 px).",
      "Maximum input file size: 30 MB per file.",
      "Each image is still subject to browser Canvas limits (40 MP / 16,384 px per side).",
      "Very large batches in PNG format consume more browser RAM when building the ZIP.",
    ],
    faqs: [
      {
        question: "Are my batch images uploaded anywhere to build the ZIP?",
        answer:
          "No. The ZIP archive is assembled completely in your browser's memory using JSZip.",
      },
    ],
    relatedGuide: {
      label: "How to bulk upscale multiple images to 4K",
      href: "/guides/how-to-bulk-upscale-images",
    },
  },
  {
    slug: "photo-enhancer",
    title: "Photo Enhancer",
    toolHref: "/photo-enhancer",
    category: "enhance",
    summary:
      "Improve clarity, contrast, brightness, saturation, and noise reduction with deterministic non-AI adjustments.",
    overview:
      "Sometimes a photo looks flat, underexposed, or noisy—and you want natural tonal correction rather than AI face-swapping or hallucinated details. The Photo Enhancer gives you real-time deterministic presets and five precision sliders with a live split comparison.",
    howItWorks:
      "Applies pixel-level Clarity, Contrast, Brightness, Saturation, and Denoise adjustments directly on ImageData buffers in your browser, with zero server round-trips.",
    formats: {
      input: "JPEG, PNG, WebP, AVIF",
      output: "PNG, JPEG, WebP",
    },
    batchSupported: false,
    visualExample: {
      beforeSrc: "/examples/lab/rocket.jpg",
      beforeLabel: "Original photo",
      afterSrc: "/examples/lab/rocket-auto.png",
      afterLabel: "Auto enhanced",
      caption: "Deterministic Clarity, Contrast, and Saturation adjustments with natural color fidelity.",
    },
    useCases: [
      "Brightening underexposed indoor photos and lifting contrast without altering faces.",
      "Adding micro-contrast (Clarity) and subtle Denoise to smartphone shots.",
      "Quickly color-correcting product photos before publishing.",
    ],
    alternativeTools: [
      {
        label: "Sharpen Image",
        href: "/docs/sharpen-image",
        reason: "if you need dedicated unsharp-mask Radius and Threshold controls for text or soft edges.",
      },
    ],
    controls: [
      {
        name: "Enhancement Presets",
        options: "Auto Enhance · High Clarity · Vivid & Punchy · Subtle Retouch · Custom",
        description:
          "Four built-in starting points (Auto Enhance enables Auto Levels with Clarity 45, Contrast 12, Saturation 15, Denoise 10). Moving any slider switches to Custom.",
      },
      {
        name: "Auto Levels & 5 Sliders",
        options: "Clarity 0 to 100 · Brightness/Contrast/Saturation -100 to 100 · Denoise 0 to 100",
        description:
          "Toggle histogram Auto Levels (0.5% clip) and fine-tune micro-edge contrast, exposure, tonal range, color richness, and grain reduction.",
      },
      {
        name: "Split Comparison View",
        options: "Compare · Enhanced · Original",
        description:
          "Drag the interactive split slider to inspect micro-textures against the original.",
      },
      {
        name: "Export Options",
        options: "PNG · JPEG · WebP",
        description:
          "Export as lossless PNG or JPEG/WebP with adjustable quality.",
      },
    ],
    steps: [
      "Open a photo in the enhancer.",
      "Pick a preset or dial in Clarity, Contrast, Brightness, Saturation, and Denoise sliders.",
      "Drag the comparison slider left and right to verify natural skin tones and details.",
      "Download the enhanced photo.",
    ],
    tips: [
      "Subtle adjustments (+10 to +20 Clarity and Contrast) usually look more natural than extreme slider values.",
    ],
    limits: [
      "100% deterministic pixel math—does not perform generative AI inpainting or face reconstruction.",
    ],
    faqs: [
      {
        question: "Does the Photo Enhancer use generative AI?",
        answer:
          "No. Every adjustment is mathematical and deterministic, so faces, text, and fine textures are never altered or invented.",
      },
    ],
    relatedGuide: {
      label: "How to enhance photo quality without AI",
      href: "/guides/how-to-enhance-photo-without-ai",
    },
  },
  {
    slug: "sharpen-image",
    title: "Sharpen Image",
    toolHref: "/sharpen-image",
    category: "enhance",
    summary:
      "Restore crisp edge definition in slightly soft photos, screenshots, and scanned documents using unsharp masking.",
    overview:
      "Camera handshake, downscaling, or lens softness can leave edges looking mushy. The Sharpen Image tool uses an unsharp-mask convolution kernel to boost local edge contrast cleanly while protecting smooth areas from grain.",
    howItWorks:
      "Runs a separable two-pass box blur (horizontal then vertical) over the image buffer to create an unsharp reference copy, then adds back the high-frequency difference scaled by Amount and Radius. Pixels with differences below Threshold stay untouched to prevent amplifying flat-area noise.",
    formats: {
      input: "JPEG, PNG, WebP, AVIF",
      output: "PNG, JPEG, WebP",
    },
    batchSupported: false,
    visualExample: {
      beforeSrc: "/examples/lab/cat-1x.png",
      beforeLabel: "Soft original",
      afterSrc: "/examples/lab/cat-focus.png",
      afterLabel: "Sharpened edges",
      caption: "Unsharp-mask edge contrast restoration with Threshold protection on smooth areas.",
    },
    useCases: [
      "Making scanned documents, receipts, and slightly soft screenshots easier to read.",
      "Recovering crispness in photos that became soft after downscaling.",
      "Targeting edges selectively with Threshold so skies and skin stay smooth.",
    ],
    alternativeTools: [
      {
        label: "Photo Enhancer",
        href: "/docs/photo-enhancer",
        reason: "if your photo also needs brightness, contrast, saturation, or noise reduction.",
      },
      {
        label: "4K Image Upscaler",
        href: "/docs/4k-image-upscaler",
        reason: "if you need to enlarge the pixel dimensions at the same time.",
      },
    ],
    controls: [
      {
        name: "Sharpen Presets",
        options: "Camera Blur · Soft Scans · Text Clarity · Subtle Pop",
        description:
          "Camera Blur (130%, 2 px, threshold 4), Soft Scans (95%, 1 px, threshold 3), Text Clarity (180%, 1 px, threshold 1), Subtle Pop (60%, 1 px, threshold 6).",
      },
      {
        name: "Sharpen Amount",
        options: "0% to 250%",
        description:
          "Controls how strongly edge contrast is boosted along detected transitions.",
      },
      {
        name: "Radius & Threshold",
        options: "Radius 1 to 5 px · Threshold 0 to 50",
        description:
          "Radius sets edge band width in pixels. Threshold skips differences below the cutoff so skies and skin stay smooth.",
      },
    ],
    steps: [
      "Upload the soft photo or document scan.",
      "Increase Amount gradually while watching fine text or hair details.",
      "Adjust Threshold if flat backgrounds start showing noise.",
      "Export as PNG, JPEG, or WebP.",
    ],
    tips: [
      "Zoom to 100% when judging sharpness so you don't over-sharpen and create white halos.",
    ],
    limits: [
      "Unsharp masking enhances existing edge contrast; it cannot reconstruct severely smeared motion blur.",
    ],
    faqs: [
      {
        question: "Can sharpening fix severe motion blur?",
        answer:
          "Unsharp masking restores micro-contrast in slightly soft-focus photos and scans, but cannot reconstruct completely smeared motion-blurred pixels.",
      },
    ],
    relatedGuide: {
      label: "How to sharpen blurry photos and deblur images",
      href: "/guides/how-to-sharpen-blurry-photos",
    },
  },
  {
    slug: "pixel-art-upscaler",
    title: "Pixel Art Upscaler",
    toolHref: "/pixel-art-upscaler",
    category: "enhance",
    summary:
      "Scale retro sprites, 8-bit/16-bit art, and pixel icons up to 16× (or custom) with nearest-neighbor scaling, outlines, CRT scanlines, and palette extraction.",
    overview:
      "Standard image resizers blur pixel art into a muddy mess because they blend neighboring pixels together. The Pixel Art Upscaler disables smoothing, multiplies each pixel into an exact integer block, and includes sprite-specific tools like palette extraction, pixel grid overlays, 1px outlines, and retro CRT scanlines.",
    howItWorks:
      "Sets `imageSmoothingEnabled = false` on the HTML5 Canvas (nearest-neighbor sampling) and scales by exact integer multipliers so every original pixel becomes a crisp `N × N` square, with optional post-scale pixel grid, CRT scanlines, and 1-pixel sprite outline passes.",
    formats: {
      input: "PNG, GIF, WebP, JPEG",
      output: "PNG, WebP (plus multi-scale ZIP export)",
    },
    batchSupported: false,
    visualExample: {
      beforeSrc: "/examples/lab/potion.png",
      beforeLabel: "1× Sprite",
      afterSrc: "/examples/lab/potion-8x.png",
      afterLabel: "8× Nearest-Neighbor",
      caption: "Integer 8× nearest-neighbor scaling preserving razor-sharp pixel blocks without blur.",
      pixelated: true,
    },
    useCases: [
      "Enlarging 16×16 or 32×32 game sprites for Unity, Godot, portfolios, or high-DPI avatars.",
      "Extracting a sprite's exact hex color palette and pixel usage distribution.",
      "Adding a 1px sprite outline, pixel grid, or CRT scanline effect before exporting.",
    ],
    alternativeTools: [
      {
        label: "SVG Vectorizer",
        href: "/docs/svg-vectorizer",
        reason: "if you want smooth Bezier vector curves instead of hard square pixels.",
      },
    ],
    controls: [
      {
        name: "Integer Scale Factor",
        options: "2× · 4× · 8× · 16× (or custom)",
        description:
          "Enlarge sprites using exact integer multiples for razor-sharp pixel blocks.",
      },
      {
        name: "Sprite Palette Extractor",
        options: "Up to 64 unique colors",
        description:
          "Automatically extracts hex colors and their pixel usage percentages from your sprite.",
      },
      {
        name: "Pixel Grid & Retro Effects",
        options: "Grid · CRT Scanlines · 1px Outline",
        description:
          "Toggle a pixel grid overlay, retro CRT scanlines, or a 1px sprite outline with a custom color.",
      },
      {
        name: "Transforms & Background",
        options: "Flip H/V · Rotate 90° · Transparent/Dark/Light/Custom",
        description:
          "Flip or rotate in 90° steps and preview on Transparent, Dark, Light, or Custom backgrounds.",
      },
      {
        name: "Split Comparison & Export",
        options: "PNG · WebP · Asset Pack ZIP (1×, 2×, 4×, 8×, 16×)",
        description:
          "Compare original vs. upscaled with a split slider. Download PNG, WebP, or an Asset Pack ZIP containing 1×, 2×, 4×, 8×, and 16× exports together.",
      },
    ],
    steps: [
      "Upload your pixel art sprite or icon.",
      "Select an integer multiplier (2×, 4×, 8×, or 16×).",
      "Optionally enable Pixel Grid, 1px Outline, CRT Scanlines, or inspect the extracted color palette.",
      "Download as PNG (or WebP) to keep razor-sharp pixel edges.",
    ],
    tips: [
      "Always export pixel art as PNG rather than JPEG—JPEG compression adds fuzzy artifacts around hard pixel edges.",
    ],
    limits: [
      "Scale factor is clamped between 1× and 64×.",
      "JPEG export is intentionally omitted to prevent compression ringing around pixel edges.",
    ],
    faqs: [
      {
        question: "Why should I only use integer scales like 2×, 4×, or 8× for pixel art?",
        answer:
          "Non-integer scales (like 1.5×) force some original pixels to be 1 px wide and others 2 px wide, creating uneven 'mixels' that distort sprite proportions.",
      },
    ],
    relatedGuide: {
      label: "How to upscale pixel art without blur",
      href: "/guides/how-to-upscale-pixel-art",
    },
  },
];

export function getToolDocBySlug(slug: string): ToolDoc | undefined {
  return TOOL_DOCS.find((doc) => doc.slug === slug);
}

export function getDocsByCategory() {
  return TOOL_CATEGORIES.map((cat) => ({
    ...cat,
    docs: TOOL_DOCS.filter((doc) => doc.category === cat.id),
  }));
}
