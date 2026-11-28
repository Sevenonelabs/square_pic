import Link from "next/link";

interface SynergyItem {
  href: string;
  badge: string;
  title: string;
  desc: string;
  cta: string;
}

const SYNERGY_MAP: Record<string, SynergyItem[]> = {
  "/upscaler": [
    {
      href: "/batch-upscaler",
      badge: "Bulk Workflow",
      title: "Batch Image Upscaler",
      desc: "Need to upscale an entire folder of 10–50 photos at once? Queue bulk upscales with one-click ZIP download.",
      cta: "Open Batch Upscaler →",
    },
    {
      href: "/photo-enhancer",
      badge: "Quality Polish",
      title: "Non-AI Photo Enhancer",
      desc: "Want to boost micro-clarity, stretch dynamic range, and enrich colors without altering pixel dimensions?",
      cta: "Enhance Quality →",
    },
  ],
  "/batch-upscaler": [
    {
      href: "/upscaler",
      badge: "Interactive Preview",
      title: "Single 4K Image Upscaler",
      desc: "Working with a single hero image? Use the interactive split comparison slider to inspect pixel-level fidelity.",
      cta: "Open 4K Upscaler →",
    },
    {
      href: "/sharpen-image",
      badge: "Deblur & Focus",
      title: "Image Sharpen & Deblur Tool",
      desc: "Fix out-of-focus camera shake, soft scans, and blurry lettering before or after upscaling.",
      cta: "Deblur Image →",
    },
  ],
  "/photo-enhancer": [
    {
      href: "/upscaler",
      badge: "Resolution Boost",
      title: "4K Image Upscaler",
      desc: "Ready to enlarge your enhanced photo? Upscale to 2x, 4x, or standard 3840px 4K UHD without generative AI.",
      cta: "Upscale to 4K →",
    },
    {
      href: "/sharpen-image",
      badge: "Deblur Kernel",
      title: "Image Sharpen & Deblur Tool",
      desc: "Need specialized noise-gated deblurring for soft focus, motion blur, or scanned documents?",
      cta: "Sharpen Soft Edges →",
    },
  ],
  "/sharpen-image": [
    {
      href: "/photo-enhancer",
      badge: "Full Enhancement",
      title: "Non-AI Photo Enhancer",
      desc: "Combine sharpness with auto-levels dynamic range stretch, contrast tuning, and vibrant color enrichment.",
      cta: "Enhance Tone & Colors →",
    },
    {
      href: "/upscaler",
      badge: "4K Magnification",
      title: "4K Image Upscaler",
      desc: "Scale your restored, deblurred photo to 2x, 4x, or 4K resolution for print or high-DPI retina screens.",
      cta: "Upscale to 4K →",
    },
  ],
  "/dpi-converter": [
    {
      href: "/upscaler",
      badge: "Print Resolution",
      title: "4K Image Upscaler",
      desc: "Need more pixels for large 16x20\" or 24x36\" poster prints? Upscale your image up to 4K or 4x without AI blur.",
      cta: "Upscale for Large Print →",
    },
    {
      href: "/4k-wallpaper-resizer",
      badge: "Display Setup",
      title: "4K Wallpaper Resizer",
      desc: "Formatting for screens instead of paper? Fit and crop your artwork for 4K desktop or 21:9 Ultrawide displays.",
      cta: "Make 4K Wallpaper →",
    },
  ],
  "/4k-wallpaper-resizer": [
    {
      href: "/upscaler",
      badge: "Resolution Boost",
      title: "4K Image Upscaler",
      desc: "Low-res image looking soft on your 4K display? Enlarge it with our 4K Image Upscaler before setting as desktop wallpaper.",
      cta: "Upscale to 4K UHD →",
    },
    {
      href: "/dpi-converter",
      badge: "Physical Print",
      title: "300 DPI Converter & Print Size Calculator",
      desc: "Also want to frame your wallpaper art physically? Calculate exact frame dimensions and embed 300 DPI metadata.",
      cta: "Convert to 300 DPI →",
    },
  ],
  "/pixel-art-upscaler": [
    {
      href: "/image-to-svg",
      badge: "Infinite Vector",
      title: "SVG Vectorizer & Tracer",
      desc: "Want mathematical scalability for retro icons and logos? Convert raster sprites into clean SVG vector paths.",
      cta: "Convert Sprite to SVG →",
    },
    {
      href: "/upscaler",
      badge: "Photo Upscaler",
      title: "4K Non-AI Image Upscaler",
      desc: "Working with photographic images rather than retro sprites? Use our 4K bicubic enhancer for smooth photo enlargement.",
      cta: "Upscale Photos to 4K →",
    },
  ],
  "/image-to-svg": [
    {
      href: "/pixel-art-upscaler",
      badge: "Retro Sprites",
      title: "Pixel Art & Sprite Upscaler",
      desc: "Want to keep 8-bit retro pixel blocks instead of curved Bezier vectors? Enlarge with pure nearest-neighbor scaling.",
      cta: "Open Pixel Art Upscaler →",
    },
    {
      href: "/converter",
      badge: "Format Converter",
      title: "Image Format Converter",
      desc: "Need to convert raster images between PNG, JPG, WebP, or ICO favicons before vectorizing?",
      cta: "Open Format Converter →",
    },
  ],
};

export function ToolSynergyBanner({ current }: { current: string }) {
  const items = SYNERGY_MAP[current];
  if (!items || items.length === 0) return null;

  return (
    <div className="max-w-[1200px] mx-auto px-5 mb-8">
      <div className="border border-[rgba(255,255,255,0.08)] bg-gradient-to-b from-[rgba(255,255,255,0.02)] to-[rgba(255,255,255,0.005)] rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#e6edf5] m-0">
            Recommended Companion Workflows
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between p-4 rounded-xl border border-white/5 bg-white/[0.015] hover:bg-white/[0.035] hover:border-[var(--accent)]/30 transition-all duration-200 no-underline"
            >
              <div>
                <div className="inline-flex items-center px-2 py-0.5 rounded text-[0.7rem] font-bold bg-[var(--accent)]/10 text-[var(--accent)] mb-2">
                  {item.badge}
                </div>
                <h4 className="text-base font-bold text-[#e6edf5] group-hover:text-[var(--accent)] transition-colors m-0 mb-1">
                  {item.title}
                </h4>
                <p className="text-xs text-[#8d9aaa] leading-relaxed m-0">
                  {item.desc}
                </p>
              </div>
              <div className="mt-3 text-xs font-bold text-[var(--accent)] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                {item.cta}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
