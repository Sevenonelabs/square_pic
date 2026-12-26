"use client";
import { isImageFile, matchesImageFormat } from "@/lib/image-input";
import { useObjectUrls } from "@/lib/use-object-urls";

import { useState, useRef, useCallback } from "react";
import { motion } from "motion/react";
import { ToolPageHeader } from "@/components/ui/tool-page-header";
import { UploadComposer } from "@/components/ui/upload-composer";
import { convertImage } from "@/lib/convert-image";
import { formatBytes, loadImage } from "@/lib/compressor-utils";
import { downloadImage, OUTPUT_FORMATS, type OutputFormat } from "@/lib/image-export";
import { trackToolEvent } from "@/lib/analytics";
import { runConcurrent } from "@/lib/async-utils";

type Format = OutputFormat;

interface FileItem {
  id: string;
  file: File;
  name: string;
  size: number;
  src: string;
  imgElement: HTMLImageElement | null;
  targetFormat: Format;
  quality: number;
  status: "ready" | "converting" | "done" | "error";
  convertedBlob: Blob | null;
  error?: string;
}

function sizeChange(before: number, after: number) {
  if (after === before) return "same size";
  if (!before) return "larger";
  const difference = Math.abs(after - before) * 100 / before;
  return `${difference < 0.1 ? "<0.1" : Number(difference.toFixed(1))}% ${after < before ? "smaller" : "larger"}`;
}

const FORMAT_CATEGORIES: { label: string; formats: { value: string; label: string }[] }[] = [
  {
    label: "Image", formats: [
      { value: "jpeg", label: "JPEG" }, { value: "png", label: "PNG" }, { value: "webp", label: "WebP" },
      { value: "bmp", label: "BMP" }, { value: "avif", label: "AVIF" },
    ]
  },
  {
    label: "Legacy", formats: [
      { value: "gif", label: "GIF" }, { value: "ico", label: "ICO" }, { value: "tiff", label: "TIFF" },
    ]
  },
];

async function convertFile(item: FileItem): Promise<Blob> {
  const img = item.imgElement ?? await loadImage(item.src);
  return convertImage(img, item.targetFormat, item.quality);
}

const MAX_CONCURRENCY = 4;

export function ConverterTool({
  initialFormat = "webp",
  inputFormat,
  showHeading = true,
  title,
  subtitle,
  backLink,
}: {
  initialFormat?: Format;
  inputFormat?: string;
  showHeading?: boolean;
  title?: string;
  subtitle?: string;
  backLink?: { href: string; label: string };
}) {
  const { create: createUrl, revoke: revokeUrl, clear: clearUrls, has: hasUrl } = useObjectUrls();
  const versions = useRef(new Map<string, number>());
  const running = useRef(false);
  const [files, setFiles] = useState<FileItem[]>([]);
  const [openFormatId, setOpenFormatId] = useState<string | null>(null);
  const [converting, setConverting] = useState(false);
  const [notice, setNotice] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const formatRef = useRef<HTMLDivElement>(null);

  const addFiles = useCallback((fileList: FileList) => {
    setNotice("");
    const newItems: FileItem[] = [];
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      if (!isImageFile(file)) { setNotice("Choose image files, such as PNG, JPEG or WebP."); continue; }
      if (file.size > 30 * 1024 * 1024) { setNotice("Choose images no larger than 30 MB per file."); continue; }
      if (inputFormat && !matchesImageFormat(file, inputFormat)) { setNotice(`Choose a ${inputFormat.toUpperCase()} image for this conversion.`); continue; }
      trackToolEvent("upload_accepted", "converter");
      const id = Math.random().toString(36).substring(2, 11);
      const src = createUrl(file);
      versions.current.set(id, 0);
      newItems.push({ id, file, name: file.name, size: file.size, src, imgElement: null, targetFormat: initialFormat, quality: 0.8, status: "ready", convertedBlob: null });
    }
    if (newItems.length > 0) setFiles((p) => [...p, ...newItems]);
  }, [initialFormat, inputFormat, createUrl]);

  const updateItem = useCallback((id: string, update: Partial<FileItem>) => {
    if (update.targetFormat || update.quality !== undefined) versions.current.set(id, (versions.current.get(id) ?? 0) + 1);
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, ...(update.targetFormat || update.quality !== undefined ? { status: "ready" as const, convertedBlob: null, error: undefined } : {}), ...update } : f)));
  }, []);

  const removeFile = useCallback((id: string) => {
    versions.current.delete(id);
    setFiles((prev) => {
      const item = prev.find((f) => f.id === id);
      if (item) revokeUrl(item.src);
      return prev.filter((f) => f.id !== id);
    });
    setOpenFormatId((open) => open === id ? null : open);
  }, [revokeUrl]);

  const startConversion = useCallback(async () => {
    if (running.current) return;
    running.current = true;
    setConverting(true);
    setOpenFormatId(null);
    const pending = files.filter((f) => f.status !== "done").map((item) => ({ item, version: versions.current.get(item.id) }));

    try {
      await runConcurrent(pending, async ({ item, version }) => {
        const isCurrent = () => hasUrl(item.src) && versions.current.get(item.id) === version;
        if (!isCurrent()) return;
        updateItem(item.id, { status: "converting", error: undefined });
        try {
          const blob = await convertFile(item);
          if (!isCurrent()) return;
          trackToolEvent("processing_success", "converter", item.targetFormat);
          updateItem(item.id, { status: "done", convertedBlob: blob });
        } catch (error) {
          if (!isCurrent()) return;
          trackToolEvent("processing_error", "converter", item.targetFormat);
          updateItem(item.id, { status: "error", error: error instanceof Error ? error.message : "Conversion failed." });
        }
      }, MAX_CONCURRENCY);
    } finally {
      running.current = false;
      setConverting(false);
    }
  }, [files, updateItem, hasUrl]);

  const clearAll = useCallback(() => {
    clearUrls();
    versions.current.clear();
    setOpenFormatId(null);
    setFiles([]);
  }, [clearUrls]);

  const downloadFile = useCallback((item: FileItem) => {
    if (!item.convertedBlob) return;
    const name = item.name.substring(0, item.name.lastIndexOf(".")) || item.name;
    downloadImage(item.convertedBlob, name);
    trackToolEvent("download", "converter", item.targetFormat);
  }, []);

  const downloadAll = useCallback(() => {
    files.filter((f) => f.status === "done" && f.convertedBlob).forEach(downloadFile);
  }, [files, downloadFile]);

  const anyDone = files.some((f) => f.status === "done");

  return (
    <div className="max-w-[960px] w-full mx-auto px-3 sm:px-4 md:px-5 py-4 sm:py-6">
      {files.length === 0 && (
        <ToolPageHeader
          showHeading={showHeading}
          backLink={backLink}
          title={title || "Free Image Converter for JPG, PNG, WebP & ICO"}
          description={subtitle || "Export JPEG, PNG, WebP or a single-size ICO. JPEG fills transparency with white, while other exports keep the source dimensions."}
        />
      )}

      {notice && (
        <p role="status" className="mx-auto mb-4 max-w-[680px] rounded-2xl border border-[var(--danger)]/25 bg-[var(--danger)]/10 px-4 py-3 text-sm text-[var(--danger)]">{notice}</p>
      )}
      {files.length === 0 && (
        <div className="mx-auto w-full max-w-[660px] pb-10">
          <UploadComposer
            showSamples={!inputFormat}
            inputRef={inputRef}
            multiple
            accept={inputFormat ? `image/${inputFormat === "jpg" ? "jpeg" : inputFormat}` : "image/*"}
            onFiles={(list) => { if (list.length) addFiles(list); }}
            title="Upload images to convert"
            hint={`${inputFormat ? (inputFormat === "jpg" ? "JPG or JPEG" : inputFormat.toUpperCase()) : "Browser-readable images"} · up to 30 MB each · batch supported`}
            buttonLabel="Choose images"
          />
        </div>
      )}

      {files.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex flex-1 min-h-0 flex-col gap-2 overflow-y-auto"
        >
          <input ref={inputRef} type="file" hidden multiple accept={inputFormat ? `image/${inputFormat === "jpg" ? "jpeg" : inputFormat}` : "image/*"} onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ""; }} />
          {files.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 transition-colors hover:bg-[var(--hover)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} className="size-12 shrink-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-stage)] object-cover" alt={item.name} />
              <div className="flex-1 min-w-0 basis-[120px]">
                <div className="text-[0.875rem] font-bold text-[var(--text-primary)] truncate max-w-[200px]">{item.name}</div>
                <div className="text-sm text-[var(--text-secondary)]">
                  {formatBytes(item.size)}
                  {item.convertedBlob && (
                    <span role="status" className="block text-[var(--text-primary)]">
                      → {formatBytes(item.convertedBlob.size)} ({sizeChange(item.size, item.convertedBlob.size)})
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center flex-wrap gap-2">
                <div className="relative">
                  <button
                    disabled={converting}
                    onClick={() => setOpenFormatId(openFormatId === item.id ? null : item.id)}
                    className="flex h-9 min-w-[76px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--hover)]"
                  >
                    {item.targetFormat.toUpperCase()}
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="6 9 12 15 18 9" /></svg>
                  </button>

                  {openFormatId === item.id && (
                    <>
                      <div className="fixed inset-0 z-40"
                    onClick={() => setOpenFormatId(null)} />
                      <div ref={formatRef} className="absolute right-0 top-full z-50 mt-1.5 w-[220px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-menu)] p-2 shadow-[var(--shadow-lg)]">
                        {FORMAT_CATEGORIES.map((cat) => (
                          <div key={cat.label}>
                            <div className="px-2 py-1.5 text-xs font-medium text-[var(--text-tertiary)]">{cat.label}</div>
                            <div className="grid grid-cols-2 gap-1 mb-1">
                              {cat.formats.map((fmt) => (
                                <button
                                  key={fmt.value}
                                  disabled={!OUTPUT_FORMATS.includes(fmt.value as Format)}
                                  title={!OUTPUT_FORMATS.includes(fmt.value as Format) ? "Encoder unavailable" : undefined}
                                  onClick={() => { updateItem(item.id, { targetFormat: fmt.value as Format }); setOpenFormatId(null); }}
                                  className={`text-[0.875rem] font-bold px-2 py-1.5 rounded-md border cursor-pointer text-center transition-all disabled:opacity-30 disabled:cursor-not-allowed ${
                                    item.targetFormat === fmt.value
                                      ? "border-[var(--accent)]/25 bg-[var(--accent-soft)] text-[var(--accent)]"
                                      : "bg-[var(--hover)] border-transparent text-[var(--text-primary)] hover:bg-[var(--hover-strong)]"
                                  }`}
                                >{fmt.label}</button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {(item.targetFormat === "jpeg" || item.targetFormat === "webp") && (
                  <div className="flex items-center gap-1.5 bg-[var(--bg-sunken)] border border-[var(--border-subtle)] rounded-md px-2 py-1">
                    <span className="text-[0.875rem] text-[var(--text-tertiary)] font-bold uppercase tracking-wide">Q</span>
                    <input
                      aria-label="Output quality" disabled={converting} type="range" min={10} max={100} value={Math.round(item.quality * 100)}
                      onChange={(e) => updateItem(item.id, { quality: Number(e.target.value) / 100 })}
                      className="h-6 w-16"
                    />
                    <span className="text-[0.875rem] text-[var(--text-tertiary)] font-semibold w-7 text-right">{Math.round(item.quality * 100)}%</span>
                  </div>
                )}

                <button aria-label={`Remove ${item.name}`} onClick={() => removeFile(item.id)} className="bg-transparent border-none text-[var(--text-tertiary)] cursor-pointer p-1.5 rounded-sm transition-all hover:text-[var(--danger)]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                </button>
              </div>

              <div className="flex items-center gap-2 flex-wrap min-w-0">
                {item.status === "converting" && (
                  <div className="flex items-center gap-1.5 text-[0.875rem] font-bold text-[var(--accent)]">
                    <div className="w-3.5 h-3.5 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
                    Converting...
                  </div>
                )}
                {item.status === "done" && <span className="text-[0.875rem] font-bold text-[var(--success)]">Done</span>}
                {item.status === "error" && <span className="text-[0.875rem] font-bold text-[var(--danger)]" role="alert">{item.error || "Conversion failed"}</span>}
                {item.status === "done" && (
                  <button onClick={() => downloadFile(item)}
                    className="h-9 rounded-full bg-[var(--primary)] px-4 text-[13px] font-medium text-[var(--primary-fg)] transition-colors hover:bg-[var(--primary-hover)]"
                  >
                    Download
                  </button>
                )}
              </div>
            </motion.div>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="text-[0.875rem] text-[var(--text-tertiary)] font-semibold">{files.length} file{files.length !== 1 ? "s" : ""}</span>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => inputRef.current?.click()}
                className="h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--hover)] px-4 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">
                + Select Images
              </button>
              {anyDone && (
                <button onClick={downloadAll}
                  className="h-10 rounded-full bg-[var(--primary)] px-4 text-[13px] font-medium text-[var(--primary-fg)] transition-colors hover:bg-[var(--primary-hover)]">
                  Download All
                </button>
              )}
              <button onClick={clearAll}
                className="h-10 rounded-full px-4 text-[13px] font-medium text-[var(--text-tertiary)] transition-colors hover:bg-[var(--danger)]/10 hover:text-[var(--danger)]">
                Clear All
              </button>
              <button onClick={startConversion} disabled={converting}
                className="h-10 rounded-full bg-[var(--primary)] px-4 text-[13px] font-medium text-[var(--primary-fg)] transition-colors hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-40">
                {converting ? "Converting..." : "Convert All"}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
