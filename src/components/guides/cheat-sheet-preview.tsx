"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  CaretLeftIcon,
  CaretRightIcon,
  DownloadSimpleIcon,
  EyeIcon,
  FilePdfIcon,
  MagnifyingGlassPlusIcon,
  XIcon,
} from "@phosphor-icons/react";

const PDF_PAGES = [
  { page: 1, label: "IG, FB & X", description: "Instagram, Facebook & X (Twitter) sizes" },
  { page: 2, label: "LI, TT & YT", description: "LinkedIn, TikTok, YouTube & banner safe area" },
  { page: 3, label: "Pin – Twitch", description: "Pinterest, Snapchat, WhatsApp & Twitch sizes" },
  { page: 4, label: "Community", description: "Reddit, Telegram, Discord & aspect-ratio guide" },
  { page: 5, label: "Sources 1–6", description: "Placement notes and clickable sources (1–6)" },
  { page: 6, label: "Sources 7–13", description: "Placement notes and clickable sources (7–13)" },
] as const;

export function CheatSheetPreview({ year }: { year: number }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activePage, setActivePage] = useState(1);
  const [isOpen, setIsOpen] = useState(false);

  const pdfHref = `/downloads/squarepic-social-media-image-sizes-${year}-cheat-sheet.pdf`;
  const pdfFilename = `squarepic-social-media-image-sizes-${year}-cheat-sheet.pdf`;
  const currentMeta = PDF_PAGES[activePage - 1];
  const getPageSrc = (page: number) =>
    `/downloads/previews/social-media-image-sizes-${year}-page-${page}.webp`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function openPreview(page = 1) {
    setActivePage(page);
    setIsOpen(true);
  }

  function closePreview() {
    setIsOpen(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActivePage((p) => Math.max(1, p - 1));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setActivePage((p) => Math.min(PDF_PAGES.length, p + 1));
    }
  }

  function handleBackdropClick(event: React.MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) {
      closePreview();
    }
  }

  return (
    <>
      <section
        aria-labelledby="download-heading"
        className="my-8 border border-[var(--accent)]/30 bg-[var(--accent)]/5 p-5 sm:p-6"
      >
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_224px] md:items-center">
          <div className="min-w-0">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center bg-[var(--accent-soft)] text-[var(--accent)]">
                <FilePdfIcon size={18} aria-hidden="true" />
              </span>
              <h2
                id="download-heading"
                className="m-0! text-xl! font-bold text-[var(--text-primary)]"
              >
                Keep the {year} cheat sheet
              </h2>
            </div>

            <p className="mb-4! text-base! leading-relaxed text-[var(--text-secondary)]">
              A six-page printable SquarePic PDF with clear dimension tables, aspect-ratio
              diagrams, placement notes and clickable platform sources. Squarepic.io and the full
              guide URL appear on every page. Free download, no sign-up.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={pdfHref}
                download={pdfFilename}
                type="application/pdf"
                className="inline-flex min-h-11 items-center justify-center gap-2 bg-[var(--primary)] px-5 py-2.5 text-sm font-bold text-[var(--primary-fg)] no-underline hover:bg-[var(--primary-hover)]"
              >
                <DownloadSimpleIcon size={18} weight="bold" aria-hidden="true" />
                Download {year} cheat sheet (PDF)
              </a>

              <button
                type="button"
                onClick={() => openPreview(1)}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <EyeIcon size={16} aria-hidden="true" />
                Preview all 6 pages
              </button>
            </div>

            <p className="mt-3! mb-0! text-xs! text-[var(--text-tertiary)]">
              6-page A4 PDF · 68 KB · Updated October 9, 2026
            </p>

            <p className="mt-3! mb-0! text-sm!">
              <a
                className="inline-flex items-center gap-1.5 text-[var(--accent)] underline"
                href="/downloads/squarepic-social-media-image-sizes-2026-cheat-sheet.pdf"
                download
              >
                <FilePdfIcon size={15} aria-hidden="true" />
                Download the archived 2026 PDF
              </a>
            </p>
          </div>

          <div className="mx-auto w-full max-w-[236px] md:mx-0 md:max-w-[224px]">
            <button
              type="button"
              onClick={() => openPreview(1)}
              aria-label={`Preview all 6 pages of the ${year} Social Media Image Sizes PDF cheat sheet`}
              className="group relative block w-full cursor-pointer border-0 bg-transparent p-0 pr-2 pb-2 text-left"
            >
              {/* Stacked sheet layers so the thumbnail unmistakably reads as a multi-page PDF */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 right-0 bottom-0 left-2 border border-[var(--border)] bg-[var(--bg-surface)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 right-1 bottom-1 left-1 border border-[var(--border)] bg-[var(--bg-elevated)]"
              />
              <span className="relative block overflow-hidden border border-[var(--border-strong)] bg-white shadow-[var(--shadow-md)] transition-[transform,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[var(--shadow-lg)]">
                <Image
                  src={getPageSrc(1)}
                  alt={`Preview of page 1 of the ${year} SquarePic Social Media Image Sizes PDF cheat sheet covering Instagram, Facebook, and X dimensions`}
                  width={1000}
                  height={1415}
                  sizes="(max-width: 767px) 236px, 224px"
                  className="block h-auto w-full"
                />
                <span className="flex items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-2 text-xs font-medium text-[var(--text-primary)]">
                  <span>Page 1 of 6</span>
                  <span className="inline-flex items-center gap-1 text-[var(--accent)] group-hover:underline">
                    <MagnifyingGlassPlusIcon size={14} aria-hidden="true" />
                    Preview
                  </span>
                </span>
              </span>
            </button>
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        onClose={closePreview}
        onKeyDown={handleKeyDown}
        onClick={handleBackdropClick}
        aria-labelledby="pdf-preview-dialog-title"
        className="editor-dialog w-[min(94vw,760px)] max-w-none border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-0 text-[var(--text-primary)] shadow-[var(--shadow-lg)]"
      >
        {isOpen && (
          <div className="flex max-h-[90dvh] flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3">
              <div className="min-w-0">
                <p
                  id="pdf-preview-dialog-title"
                  className="m-0! text-sm! font-bold text-[var(--text-primary)]"
                >
                  {year} Cheat Sheet Preview · Page {activePage} of {PDF_PAGES.length}
                </p>
                <p className="m-0! text-xs! text-[var(--text-tertiary)]">
                  {currentMeta.description}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={pdfHref}
                  download={pdfFilename}
                  type="application/pdf"
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 bg-[var(--primary)] px-3.5 py-2 text-xs font-bold text-[var(--primary-fg)] no-underline hover:bg-[var(--primary-hover)]"
                >
                  <DownloadSimpleIcon size={15} weight="bold" aria-hidden="true" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={closePreview}
                  aria-label="Close PDF preview"
                  className="grid size-10 cursor-pointer place-items-center border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                >
                  <XIcon size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="tool-scrollbar flex min-h-0 flex-1 items-start justify-center overflow-auto bg-[var(--bg-stage)] p-4">
              <div className="w-full max-w-[540px] border border-[var(--border-strong)] bg-white shadow-[var(--shadow-md)]">
                <Image
                  key={activePage}
                  src={getPageSrc(activePage)}
                  alt={`Page ${activePage} of ${PDF_PAGES.length}: ${currentMeta.description}`}
                  width={1000}
                  height={1415}
                  sizes="(max-width: 767px) 88vw, 540px"
                  className="block h-auto w-full"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
                {PDF_PAGES.map(({ page, label }) => {
                  const isActive = page === activePage;
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setActivePage(page)}
                      aria-current={isActive ? "true" : undefined}
                      className={`inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1 border px-2.5 text-xs font-medium transition-colors ${
                        isActive
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                          : "border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span>{String(page).padStart(2, "0")}</span>
                      <span className="hidden sm:inline">{label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setActivePage((p) => Math.max(1, p - 1))}
                  disabled={activePage === 1}
                  aria-label="Previous page"
                  className="inline-flex min-h-9 cursor-pointer items-center gap-1 border border-[var(--border)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <CaretLeftIcon size={14} aria-hidden="true" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setActivePage((p) => Math.min(PDF_PAGES.length, p + 1))}
                  disabled={activePage === PDF_PAGES.length}
                  aria-label="Next page"
                  className="inline-flex min-h-9 cursor-pointer items-center gap-1 border border-[var(--border)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <CaretRightIcon size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
