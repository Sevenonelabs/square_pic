import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { ToolIconByHref } from "@/components/tool-glyph";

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
      badge: "Edge contrast",
      title: "Image Sharpener",
      desc: "Compare edge contrast before and after sharpening a photo or scan.",
      cta: "Sharpen Image →",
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
      badge: "Sharpening",
      title: "Image Sharpener",
      desc: "Adjust edge contrast and protect smooth areas of a photo or document scan.",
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
      desc: "Scale your edited photo to 2x, 4x, or 4K resolution for print or high-DPI retina screens.",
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
    <section aria-label="Related workflows" className="mx-auto mb-4 w-full max-w-[1000px] px-4">
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <h2 className="m-0 mb-3 text-[15px] font-semibold text-[var(--text-primary)]">
          Related workflows
        </h2>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 no-underline transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--hover)]"
            >
              <div className="mb-2 flex items-center gap-2.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <ToolIconByHref href={item.href} size={17} />
                </span>
                <span className="text-xs font-medium text-[var(--accent)]">{item.badge}</span>
              </div>
              <span className="text-[15px] font-medium text-[var(--text-primary)]">{item.title}</span>
              <span className="mt-1 text-[13px] leading-relaxed text-[var(--text-tertiary)]">{item.desc}</span>
              <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-[var(--accent)] transition-transform group-hover:translate-x-0.5">
                {item.cta.replace(/\s*→$/, "")}
                <ArrowRightIcon aria-hidden="true" size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
