import type { Metadata } from "next";
import Link from "next/link";
import { ToolIconByHref } from "@/components/tool-glyph";

export const metadata: Metadata = {
  title: "Page Not Found (404) | SquarePic",
  description: "This page does not exist. SquarePic is a free online tool that makes square images, converts, compresses, and crops images. No uploads, no signup.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex-1 flex items-center justify-center px-6">
      <div className="text-center max-w-[600px]">
        <div className="text-[5rem] font-extrabold leading-none text-[var(--accent)] mb-4">404</div>
        <h1 className="text-[1.75rem] font-extrabold mb-4">This page doesn&apos;t exist</h1>
        <p className="text-[1rem] text-[var(--text-tertiary)] mb-8 max-w-[400px] mx-auto leading-relaxed">
          The link you followed might be broken, or the page may have been moved. Try one of our free tools below instead.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/" className="inline-flex items-center justify-center gap-2 bg-[var(--primary)] text-[var(--primary-fg)] px-7 py-3 rounded-md text-base font-extrabold no-underline shadow-[var(--shadow-sm)] transition-all hover:brightness-110">
            <ToolIconByHref href="/" size={18} />
            Square Image Editor
          </Link>
          <Link href="/converter" className="inline-flex items-center justify-center gap-2 bg-[var(--hover)] text-[var(--text-tertiary)] px-7 py-3 rounded-md text-base font-semibold border border-[var(--border-subtle)] no-underline transition-all hover:text-[var(--text-primary)] hover:bg-[var(--hover-strong)]">
            <ToolIconByHref href="/converter" size={18} />
            Image Converter
          </Link>
          <Link href="/compressor" className="inline-flex items-center justify-center gap-2 bg-[var(--hover)] text-[var(--text-tertiary)] px-7 py-3 rounded-md text-base font-semibold border border-[var(--border-subtle)] no-underline transition-all hover:text-[var(--text-primary)] hover:bg-[var(--hover-strong)]">
            <ToolIconByHref href="/compressor" size={18} />
            Image Compressor
          </Link>
        </div>
      </div>
    </div>
  );
}
