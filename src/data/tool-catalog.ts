export interface CatalogTool {
  href: string;
  label: string;
  shortLabel: string;
  desc: string;
  category: ToolCategoryId;
  color: string;
  /** SVG path data drawn on a 24px grid. Kept as data so server and client components can share the catalog. */
  icon: string;
  /** Render as a solid glyph instead of an outline (used for the pixel-art mark). */
  iconFilled?: boolean;
}

export type ToolCategoryId = "edit" | "optimize" | "enhance";

export const TOOL_CATEGORIES: { id: ToolCategoryId; label: string; heading: string }[] = [
  { id: "edit", label: "Edit & resize", heading: "Edit & resize" },
  { id: "optimize", label: "Convert & compress", heading: "Convert & compress" },
  { id: "enhance", label: "Enhance", heading: "Enhance & upscale" },
];

export const TOOL_CATALOG: CatalogTool[] = [
  {
    href: "/",
    label: "Square Image",
    shortLabel: "Square image",
    desc: "Fit any photo into a square without cropping",
    category: "edit",
    color: "#0891b2",
    icon: "M5.5 4h13A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-13A1.5 1.5 0 0 1 5.5 4zM15.5 8.25h.01M4.5 16.5l4-4 3 3 2.5-2.5 5.5 5.5",
  },
  {
    href: "/cropper",
    label: "Image Cropper",
    shortLabel: "Crop image",
    desc: "Free-form cropping and preset aspect ratios",
    category: "edit",
    color: "#d97706",
    icon: "M7 3v12.5A2.5 2.5 0 0 0 9.5 18H21M3 7h12.5A2.5 2.5 0 0 1 18 9.5V21",
  },
  {
    href: "/resize/instagram",
    label: "Social Media Resizer",
    shortLabel: "Social resizer",
    desc: "Ready-made sizes for every platform",
    category: "edit",
    color: "#db2777",
    icon: "M5 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM14 4h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM13 14h6a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z",
  },
  {
    href: "/4k-wallpaper-resizer",
    label: "4K Wallpaper Resizer",
    shortLabel: "Wallpaper resizer",
    desc: "Fit 4K, ultrawide and mobile screens",
    category: "edit",
    color: "#0d9488",
    icon: "M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM9 21h6M12 17v4M15.5 8.25h.01M3 14.5l4.5-4.5 3 3L13 10.5l5 5",
  },
  {
    href: "/dpi-converter",
    label: "300 DPI Converter",
    shortLabel: "DPI converter",
    desc: "Print sizes and 300 DPI metadata",
    category: "edit",
    color: "#7c3aed",
    icon: "M7 8V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5V8M7 17H5.5A2.5 2.5 0 0 1 3 14.5v-4A2.5 2.5 0 0 1 5.5 8h13a2.5 2.5 0 0 1 2.5 2.5v4a2.5 2.5 0 0 1-2.5 2.5H17M7 13h10v6.5A1.5 1.5 0 0 1 15.5 21h-7A1.5 1.5 0 0 1 7 19.5V13zM17 11.5h.01",
  },
  {
    href: "/image-size-calculator",
    label: "Image Size Calculator",
    shortLabel: "Size calculator",
    desc: "Aspect ratios and proportional dimensions",
    category: "edit",
    color: "#0284c7",
    icon: "M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 7h8v3.5H8zM8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h.01M15.5 18h.01",
  },
  {
    href: "/compressor",
    label: "Image Compressor",
    shortLabel: "Compress image",
    desc: "Shrink file size by quality or target size",
    category: "optimize",
    color: "#16a34a",
    icon: "M3 12h7.5M7 8.5L10.5 12 7 15.5M21 12h-7.5M17 8.5L13.5 12 17 15.5",
  },
  {
    href: "/converter",
    label: "Image Converter",
    shortLabel: "Convert image",
    desc: "JPG, PNG, WebP and ICO in one place",
    category: "optimize",
    color: "#0d9488",
    icon: "M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4",
  },
  {
    href: "/image-to-svg",
    label: "SVG Vectorizer",
    shortLabel: "Vectorize to SVG",
    desc: "Turn raster artwork into scalable SVG curves",
    category: "optimize",
    color: "#7c3aed",
    icon: "M2.5 15.5h5.5V21H2.5zM16 3h5.5v5.5H16zM8 18.25C13.5 18.25 10.5 5.75 16 5.75",
  },
  {
    href: "/upscaler",
    label: "4K Image Upscaler",
    shortLabel: "Upscale to 4K",
    desc: "Enlarge 2×, 3×, 4× or to a 3840 px edge",
    category: "enhance",
    color: "#0891b2",
    icon: "M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15M12 16.5v-9M8.5 11L12 7.5 15.5 11",
  },
  {
    href: "/batch-upscaler",
    label: "Batch Image Upscaler",
    shortLabel: "Batch upscale",
    desc: "Upscale a folder of images and export a ZIP",
    category: "enhance",
    color: "#0284c7",
    icon: "M8 7V5.5A1.5 1.5 0 0 1 9.5 4h9A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H17M5.5 8h8A1.5 1.5 0 0 1 15 9.5v9a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 4 18.5v-9A1.5 1.5 0 0 1 5.5 8zM9.5 17v-5.5M6.5 14.5l3-3 3 3",
  },
  {
    href: "/photo-enhancer",
    label: "Photo Enhancer",
    shortLabel: "Enhance photo",
    desc: "Clarity, dynamic range and color without AI",
    category: "enhance",
    color: "#d97706",
    icon: "M10 4.5c.7 4.6 2.9 6.8 7.5 7.5-4.6.7-6.8 2.9-7.5 7.5-.7-4.6-2.9-6.8-7.5-7.5C7.1 11.3 9.3 9.1 10 4.5zM18 3.5v5M15.5 6h5",
  },
  {
    href: "/sharpen-image",
    label: "Sharpen Image",
    shortLabel: "Sharpen image",
    desc: "Bring back edge detail in photos and scans",
    category: "enhance",
    color: "#dc2626",
    icon: "M4 20V5l15 15H4zM18 3.5v4M16 5.5h4",
  },
  {
    href: "/pixel-art-upscaler",
    label: "Pixel Art Upscaler",
    shortLabel: "Pixel art upscaler",
    desc: "Crisp nearest-neighbor scaling up to 16×",
    category: "enhance",
    color: "#16a34a",
    icon: "M10 1.125h4.5v4.5H10zM4.25 6.875h4.5V11.375h-4.5zM9.75 6.875h4.5V11.375h-4.5zM15.25 6.875h4.5V11.375h-4.5zM9.75 12.625h4.5v9.25h-4.5z",
    iconFilled: true,
  },
];

export const PINNED_HREFS = ["/", "/compressor", "/converter", "/cropper", "/upscaler"];
