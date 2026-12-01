import Image from "next/image";
import Link from "next/link";
import { StartupRecommendations } from "@/components/layout/startup-recommendations";

const NAV = [
  { href: "/about", label: "About" },
  { href: "/support", label: "Support" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

const POPULAR_TOOLS = [
  { href: "/", label: "Square Image" },
  { href: "/upscaler", label: "4K Upscaler" },
  { href: "/batch-upscaler", label: "Batch Upscaler" },
  { href: "/photo-enhancer", label: "Photo Enhancer" },
  { href: "/pixel-art-upscaler", label: "Pixel Art Upscaler" },
  { href: "/image-to-svg", label: "SVG Vectorizer" },
  { href: "/dpi-converter", label: "300 DPI Converter" },
  { href: "/compressor", label: "Compressor" },
  { href: "/cropper", label: "Cropper" },
  { href: "/guides", label: "Guides" },
];

export function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.06)] mt-auto px-6 py-8 max-md:px-4">
      <div className="max-w-[1100px] mx-auto grid grid-cols-[1fr_auto_1fr] items-center gap-6 max-md:grid-cols-1 max-md:text-center max-md:gap-5">
        <div className="flex flex-col gap-1 text-left max-md:items-center max-md:text-center">
          <span className="flex items-center gap-2 text-lg font-extrabold text-[#e6edf5] tracking-tight">
            <span className="w-[20px] h-[20px] rounded shrink-0 border-[2.5px] border-[var(--accent)]" />
            SquarePic
          </span>
          <p className="text-[0.875rem] text-[#8d9aaa] m-0 leading-relaxed max-w-xs max-md:max-w-none">
            Free online square image maker and image editor. Fast, private, and watermark-free.
          </p>
          <a
            href="https://www.google.com/preferences/source?q=www.squarepic.io"
            className="mt-2 inline-flex w-fit rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <Image
              src="/images/google-preferred-source-dark.png"
              alt="Add SquarePic as a preferred source on Google"
              width={338}
              height={107}
              className="h-auto w-[169px]"
              unoptimized
            />
          </a>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3 max-md:gap-x-4">
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center text-[0.875rem] font-semibold uppercase tracking-[0.05em] text-[#8d9aaa] no-underline transition-colors hover:text-[var(--accent)] max-md:text-[0.875rem]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex justify-end max-md:justify-center">
          <div className="inline-flex items-center gap-1.5 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] px-3 py-1.5 rounded-md text-[0.875rem] font-semibold text-[var(--accent)]">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Secure Local Processing
          </div>
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto mt-6 pt-5 border-t border-[rgba(255,255,255,0.04)]">
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-[0.8125rem] text-[#718096]">
          <span className="font-semibold text-[#8d9aaa]">Tools:</span>
          {POPULAR_TOOLS.map((t, idx) => (
            <span key={t.href} className="inline-flex items-center">
              <Link href={t.href} className="hover:text-[var(--accent)] text-[#8d9aaa] no-underline transition-colors">
                {t.label}
              </Link>
              {idx < POPULAR_TOOLS.length - 1 && <span className="ml-4 text-white/10">·</span>}
            </span>
          ))}
        </div>
      </div>

      <p className="text-center text-[0.875rem] text-[#8d9aaa] tracking-[0.02em] mt-6 pt-4 border-t border-[rgba(255,255,255,0.04)] max-md:text-[0.875rem]">
        &copy; 2026 SquarePic - Free online square image maker.
        <span className="mx-2">&middot;</span>
        <Link href="/support#contact-form" className="inline-flex min-h-11 items-center text-[var(--accent)] no-underline hover:underline">Contact the SquarePic team</Link>
      </p>
      <StartupRecommendations />
    </footer>
  );
}
