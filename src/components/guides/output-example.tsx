import Image from "next/image";
import type { ReactNode } from "react";

type ExampleFile = {
  src: string;
  label: string;
  alt: string;
  width: number;
  height: number;
  size: string;
};

export function OutputExample({ files, children, showTransparency = false }: { files: ExampleFile[]; children: ReactNode; showTransparency?: boolean }) {
  return (
    <figure className="my-6 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-3 sm:p-4">
      <div className={files.length === 2 ? "grid grid-cols-2 gap-3 sm:gap-4" : "grid grid-cols-1 gap-4 sm:grid-cols-3"}>
        {files.map(({ src, label, alt, width, height, size }) => (
          <div key={src} className="min-w-0">
            <div className={`aspect-[4/3] overflow-hidden rounded-lg ${showTransparency ? "bg-[#cbd5e1] [background-image:conic-gradient(#e2e8f0_25%,#cbd5e1_0_50%,#e2e8f0_0_75%,#cbd5e1_0)] [background-size:16px_16px]" : "bg-[var(--bg-stage)]"}`}>
              <Image
                src={src}
                unoptimized={src.startsWith("/examples/lab/") || src.startsWith("/examples/guides/")}
                alt={alt}
                width={width}
                height={height}
                sizes={files.length === 2 ? "(max-width: 900px) 45vw, 420px" : "(max-width: 639px) 90vw, (max-width: 900px) 30vw, 280px"}
                className={`h-full w-full object-contain ${src.includes("potion") || src.includes("pixel-knight-1x") || src.includes("pixel-knight-nearest") ? "[image-rendering:pixelated]" : ""}`}
              />
            </div>
            <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">{label}</p>
            <p className="text-sm text-[var(--text-tertiary)]">{width} × {height} px · {size}</p>
            <a href={src} download aria-label={`Download ${label}`} className="inline-flex min-h-11 items-center text-sm text-[var(--accent)] underline">
              Download
            </a>
          </div>
        ))}
      </div>
      <figcaption className="mt-2 border-t border-[var(--border)] pt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
        {children}
      </figcaption>
    </figure>
  );
}
