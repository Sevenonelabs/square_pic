"use client";
import { isImageFile } from "@/lib/image-input";
import { useObjectUrls } from "@/lib/use-object-urls";
import { downloadBlob, downloadImage } from "@/lib/image-export";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ToolPageHeader } from "@/components/ui/tool-page-header";
import { UploadComposer } from "@/components/ui/upload-composer";
import { trackToolEvent } from "@/lib/analytics";
import JSZip from "jszip";
import { formatBytes, truncateMiddle, compressFile, createCompressorPreview, type CompressionSettings, type FileItem } from "@/lib/compressor-utils";

const MAX_SIZE_MB = 30;
const EXAMPLE_SIZE = 100;

const ExampleContext = createContext<{ run: () => void; busy: boolean; error: string } | null>(null);

export function TryCompressionExample() {
  const example = useContext(ExampleContext);
  if (!example) return null;
  return (
    <div className="mt-3">
      <button
        type="button"
        onClick={example.run}
        disabled={example.busy}
        className="inline-flex min-h-11 items-center rounded-lg border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 text-sm font-bold text-[var(--accent)] hover:bg-[var(--accent)]/20 disabled:opacity-50"
      >
        Try this photo
      </button>
      {example.error && <p role="alert" className="mt-2 text-sm text-[var(--danger)]">{example.error}</p>}
    </div>
  );
}

export function CompressorTool({ exampleSrc, children }: { exampleSrc: string; children: ReactNode }) {
  const { create: createUrl, revoke: revokeUrl, clear: clearUrls, has: hasUrl } = useObjectUrls();
  const running = useRef(false);
  const previewWork = useRef<Promise<void> | null>(null);
  const exampleRequest = useRef<AbortController | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [notice, setNotice] = useState("");
  const [exampleError, setExampleError] = useState("");
  const [files, setFiles] = useState<FileItem[]>([]);
  const [mode, setMode] = useState<"slider" | "size">("slider");
  const [sliderQuality, setSliderQuality] = useState(60);
  const [targetFormat, setTargetFormat] = useState<"jpeg" | "webp">("jpeg");
  const [targetSizeValue, setTargetSizeValue] = useState(EXAMPLE_SIZE);
  const [targetSizeUnit, setTargetSizeUnit] = useState<"KB" | "MB">("KB");
  const [compressing, setCompressing] = useState(false);
  const revision = useRef(0);
  const invalidateResults = useCallback(() => {
    revision.current++;
    setFiles((prev) => prev.map((f) => ({ ...f, status: "ready", compressedBlob: null, newSize: null, width: undefined, height: undefined, error: undefined })));
  }, []);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => exampleRequest.current?.abort(), []);

  const createFileItem = useCallback((file: Blob, name: string): FileItem => ({
    id: Math.random().toString(36).substring(2, 11),
    name,
    size: file.size,
    src: createUrl(file),
    status: "ready",
    compressedBlob: null,
    newSize: null,
  }), [createUrl]);

  const addFiles = useCallback((fileList: FileList) => {
    setNotice("");
    const newItems: FileItem[] = [];
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      if (!isImageFile(file)) { setNotice("Choose image files, such as PNG, JPEG or WebP."); continue; }
      if (file.size > MAX_SIZE_MB * 1024 * 1024) { setNotice(`Choose images no larger than ${MAX_SIZE_MB} MB per file.`); continue; }
      trackToolEvent("upload_accepted", "compressor");
      newItems.push(createFileItem(file, file.name));
    }
    if (newItems.length > 0) setFiles((prev) => [...prev, ...newItems]);
  }, [createFileItem]);

  const removeFile = useCallback((item: FileItem) => {
    revokeUrl(item.src);
    setFiles((prev) => prev.filter((f) => f.id !== item.id));
  }, [revokeUrl]);

  const clearAll = useCallback(() => {
    revision.current++;
    exampleRequest.current?.abort();
    clearUrls();
    setFiles([]);
  }, [clearUrls]);

  const updateItem = useCallback((id: string, update: Partial<FileItem>) => {
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, ...update } : f)));
  }, []);

  useEffect(() => {
    if (compressing || running.current || previewWork.current) return;
    const item = files.find((file) => file.previewSrc === undefined);
    if (!item) return;

    // The grid holds small thumbnails. Decode only one original at a time.
    previewWork.current = (async () => {
      let previewSrc: string | null = null;
      try {
        previewSrc = await createCompressorPreview(item.src);
      } catch {
        // Compression reports decode errors when the user runs it.
      }
      previewWork.current = null;
      updateItem(item.id, { previewSrc });
    })();
  }, [compressing, files, updateItem]);

  const compressItems = async (items: FileItem[], settings: CompressionSettings) => {
    const jobRevision = revision.current;
    await previewWork.current;
    for (const item of items) {
      if (revision.current !== jobRevision) break;
      if (!hasUrl(item.src)) continue;
      updateItem(item.id, { status: "compressing", error: undefined });
      try {
        const result = await compressFile(item.src, settings);
        if (revision.current !== jobRevision || !hasUrl(item.src)) continue;
        trackToolEvent("processing_success", "compressor", settings.targetFormat);
        updateItem(item.id, { status: "done", compressedBlob: result.blob, newSize: result.size, width: result.width, height: result.height });
      } catch (error) {
        if (revision.current !== jobRevision || !hasUrl(item.src)) continue;
        trackToolEvent("processing_error", "compressor", settings.targetFormat);
        updateItem(item.id, { status: "error", error: error instanceof Error ? error.message : "Compression failed." });
      }
    }
  };

  const runCompression = async () => {
    if (running.current) return;
    running.current = true;
    setCompressing(true);
    try {
      await compressItems(files.filter((file) => file.status !== "done"), { mode, sliderQuality, targetFormat, targetSizeValue, targetSizeUnit });
    } finally {
      running.current = false;
      setCompressing(false);
    }
  };

  const tryExample = async () => {
    if (running.current) return;
    running.current = true;
    setCompressing(true);
    setExampleError("");
    const controller = new AbortController();
    exampleRequest.current = controller;
    const loadRevision = revision.current;
    try {
      let item = files.find((file) => file.isExample);
      if (!item) {
        const response = await fetch(exampleSrc, { signal: controller.signal });
        if (!response.ok) throw new Error("Could not load the sample.");
        const photo = await response.blob();
        if (controller.signal.aborted || revision.current !== loadRevision) return;
        item = { ...createFileItem(photo, "compression-photo-source.jpg"), isExample: true };
        const sample = item;
        setFiles((prev) => [...prev, sample]);
      }
      if (mode !== "size" || targetFormat !== "webp" || targetSizeValue !== EXAMPLE_SIZE || targetSizeUnit !== "KB") {
        invalidateResults();
      }
      setMode("size");
      setTargetFormat("webp");
      setTargetSizeValue(EXAMPLE_SIZE);
      setTargetSizeUnit("KB");
      headingRef.current?.focus();
      await compressItems([item], {
        mode: "size", sliderQuality, targetFormat: "webp", targetSizeValue: EXAMPLE_SIZE, targetSizeUnit: "KB",
      });
    } catch {
      if (!controller.signal.aborted) setExampleError("Could not load the sample photo. Try again.");
    } finally {
      exampleRequest.current = null;
      running.current = false;
      setCompressing(false);
    }
  };

  const downloadZip = useCallback(async () => {
    const done = files.filter((f) => f.status === "done" && f.compressedBlob);
    if (done.length === 0) return;
    try {
      const zip = new JSZip();
      const usedNames = new Set<string>();
      done.forEach((item) => {
        const ext = item.compressedBlob!.type === "image/webp" ? "webp" : "jpg";
        const cleanName = item.name.substring(0, item.name.lastIndexOf(".")) || item.name;
        const base = `${cleanName}_compressed`;
        let filename = `${base}.${ext}`;
        let suffix = 2;
        while (usedNames.has(filename.toLowerCase())) filename = `${base}_${suffix++}.${ext}`;
        usedNames.add(filename.toLowerCase());
        zip.file(filename, item.compressedBlob!);
      });
      const content = await zip.generateAsync({ type: "blob" });
      downloadBlob(content, "compressed_images.zip");
      done.forEach((item) => trackToolEvent("download", "compressor", item.compressedBlob!.type.split("/")[1]));
    } catch {
      setNotice("Could not create the ZIP. Download each image separately or try again.");
    }
  }, [files]);

  const anyDone = files.some((f) => f.status === "done");

  const tool = (
    <div className="max-w-[960px] w-full mx-auto px-3 sm:px-4 md:px-5 py-4 sm:py-6">
      {notice && <p role="alert" className="mx-auto mb-4 max-w-[680px] rounded-2xl border border-[var(--danger)]/25 bg-[var(--danger)]/10 px-4 py-3 text-sm text-[var(--danger)]">{notice}</p>}
      {files.length === 0 && (
        <ToolPageHeader
          headingRef={headingRef}
          headingTabIndex={-1}
          title="Free Image Compressor for JPG, PNG & WebP"
          description="Shrink JPG, PNG or WebP images by quality or target size. Export JPEG or WebP, individually or as a ZIP — all in your browser."
        />
      )}

      {files.length === 0 && (
        <div className="mx-auto w-full max-w-[660px] pb-10">
          <UploadComposer
            inputRef={inputRef}
            multiple
            onFiles={(list) => { if (list.length) addFiles(list); }}
            title="Upload images to compress"
            hint={`PNG, JPG or WebP · up to ${MAX_SIZE_MB} MB each · batch supported`}
            buttonLabel="Choose images"
          />
        </div>
      )}

      {files.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full"
        >
          <input ref={inputRef} type="file" hidden multiple accept="image/*" onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ""; }} />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="mb-4 flex flex-wrap items-center justify-between gap-3"
          >
            <span className="text-sm text-[var(--text-tertiary)]">{files.length} file{files.length !== 1 ? "s" : ""}</span>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => inputRef.current?.click()}
                className="h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--hover)] px-4 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">
                + Select images
              </button>
              {anyDone && (
                <button type="button" onClick={downloadZip}
                  className="h-10 rounded-full bg-[var(--primary)] px-4 text-[13px] font-medium text-[var(--primary-fg)] transition-colors hover:bg-[var(--primary-hover)]">
                  Download ZIP
                </button>
              )}
            </div>
          </motion.div>
          <div className="grid grid-cols-1 gap-6 pb-12 md:grid-cols-[300px_1fr] md:items-start">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="self-start rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 md:sticky md:top-[calc(var(--site-header)+12px)]"
            >
              <div className="setting-label mb-3">Settings</div>

              <div className="mb-4 flex gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sunken)] p-1">
                {(["slider", "size"] as const).map((m) => (
                  <button key={m} onClick={() => { invalidateResults(); setMode(m); }}
                    className={`flex-1 bg-transparent border-none text-[0.875rem] font-semibold px-2 py-1.5 rounded-lg cursor-pointer transition-all ${
                      mode === m ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]" : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {m === "slider" ? "Quality Slider" : "Target Size"}
                  </button>
                ))}
              </div>

              {mode === "slider" ? (
                <div className="mb-3">
                  <div className="flex items-center justify-between text-[0.875rem] text-[var(--text-tertiary)] font-semibold mb-1.5">
                    <span>Quality</span>
                    <span>{sliderQuality}%</span>
                  </div>
                  <input type="range" min={5} max={95} value={sliderQuality}
                    aria-label="Compression quality" onChange={(e) => { invalidateResults(); setSliderQuality(Number(e.target.value)); }} />
                </div>
              ) : (
                <div className="space-y-2 mb-3">
                  <div className="flex flex-wrap gap-2">
                    <input type="number" min={1} value={targetSizeValue}
                      aria-label="Target size" onChange={(e) => { invalidateResults(); setTargetSizeValue(Number(e.target.value)); }}
                      className="h-10 min-w-0 flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]" />
                    <select value={targetSizeUnit}
                      aria-label="Target size unit" onChange={(e) => { invalidateResults(); setTargetSizeUnit(e.target.value as "KB" | "MB"); }}
                      className="h-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 text-sm text-[var(--text-primary)] outline-none"
                    >
                      <option value="KB">KB</option>
                      <option value="MB">MB</option>
                    </select>
                  </div>
                  <div className="flex gap-1 flex-wrap">
                    {[50, 100, 200, 500].map((v) => (
                      <button key={v} onClick={() => { invalidateResults(); setTargetSizeValue(v); setTargetSizeUnit("KB"); }}
                        className={`text-[0.875rem] font-bold px-2 py-1 rounded-sm border transition-all ${
                          targetSizeValue === v && targetSizeUnit === "KB"
                            ? "border-[var(--accent)]/25 bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "bg-transparent border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                        }`}
                      >{v}KB</button>
                    ))}
                    {[1, 2].map((v) => (
                      <button key={`${v}MB`} onClick={() => { invalidateResults(); setTargetSizeValue(v); setTargetSizeUnit("MB"); }}
                        className={`text-[0.875rem] font-bold px-2 py-1 rounded-sm border transition-all ${
                          targetSizeValue === v && targetSizeUnit === "MB"
                            ? "border-[var(--accent)]/25 bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "bg-transparent border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                        }`}
                      >{v}MB</button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-3">
                <span className="mb-1.5 block text-[13px] font-medium text-[var(--text-tertiary)]">Output format</span>
                <div className="flex gap-1">
                  {(["jpeg", "webp"] as const).map((fmt) => (
                    <button key={fmt} onClick={() => { invalidateResults(); setTargetFormat(fmt); }}
                      className={`flex-1 text-[0.875rem] font-bold px-2 py-1.5 rounded-sm border transition-all ${
                        targetFormat === fmt
                          ? "border-[var(--accent)]/25 bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "bg-transparent border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                      }`}
                    >{fmt.toUpperCase()}</button>
                  ))}
                </div>
              </div>

              <button onClick={runCompression} disabled={compressing || files.length === 0}
                className="w-full bg-[var(--primary)] text-[var(--primary-fg)] border-none py-2.5 rounded-lg font-extrabold text-sm cursor-pointer transition-all hover:brightness-110 active:brightness-125 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 shadow-[var(--shadow-sm)]"
              >
                {compressing ? "Compressing..." : "Compress All"}
              </button>
              <button onClick={clearAll}
                className="mt-2 h-9 w-full cursor-pointer rounded-full text-[13px] font-medium text-[var(--text-tertiary)] transition-colors hover:bg-[var(--danger)]/10 hover:text-[var(--danger)]">
                Clear All Files
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="grid grid-cols-[repeat(auto-fill,minmax(min(170px,100%),1fr))] gap-3 content-start"
            >
              {files.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 flex flex-col gap-2 transition-colors hover:bg-[var(--hover)]"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[0.875rem] font-bold text-[var(--text-primary)] truncate flex-1" title={item.name}>{truncateMiddle(item.name)}</span>
                    <span className="text-[0.875rem] text-[var(--text-tertiary)] shrink-0">{formatBytes(item.size)}</span>
                    <button onClick={() => removeFile(item)}
                      className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-full text-[var(--text-tertiary)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--danger)]">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    </button>
                  </div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-stage)]">
                    {item.previewSrc && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.previewSrc} className="w-full h-full object-cover" alt={item.name} loading="lazy" decoding="async" />
                    )}
                    {item.status === "compressing" && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
                      </div>
                    )}
                  </div>
                  <div className="text-[0.875rem] text-center text-[var(--text-tertiary)]">
                    New Size: <strong className="text-[var(--text-primary)]">
                      {item.status === "compressing" ? "..." : item.status === "done" && item.newSize !== null ? formatBytes(item.newSize) : item.status === "error" ? <span className="text-[var(--danger)]">Failed</span> : "--"}
                    </strong>
                    {item.status === "done" && item.newSize !== null && item.size > 0 && (
                      <span className={`${item.newSize <= item.size ? "text-[var(--success)]" : "text-[var(--text-tertiary)]"} font-extrabold ml-1`}>{item.newSize <= item.size ? "-" : "+"}{Math.abs(Math.round(((item.size - item.newSize) / item.size) * 100))}%</span>
                    )}
                  </div>
                  {item.width && <p className="text-sm text-[var(--text-tertiary)]" role="status">Output: {item.width} x {item.height} px. {item.compressedBlob?.type === "image/webp" ? "Transparency preserved." : "White background."}</p>}
                  {item.error && <p role="alert" className="text-sm text-[var(--danger)]">{item.error}</p>}
                  <button
                    onClick={() => {
                      if (!item.compressedBlob) return;
                      const ext = item.compressedBlob.type === "image/webp" ? "webp" : "jpg";
                      const name = item.name.substring(0, item.name.lastIndexOf(".")) || item.name;
                      downloadImage(item.compressedBlob, `${name}_compressed`);
                      trackToolEvent("download", "compressor", ext);
                    }}
                    disabled={item.status !== "done"}
                    className="h-9 w-full rounded-full bg-[var(--primary)] text-[13px] font-medium text-[var(--primary-fg)] transition-colors hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Download
                  </button>
                </motion.div>
              ))}

              <div onClick={() => inputRef.current?.click()}
                className="border-2 border-dashed border-[var(--border-subtle)] rounded-lg flex flex-col items-center justify-center cursor-pointer p-5 gap-1.5 min-h-[180px] transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)]/5"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" className="opacity-80">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
                </svg>
                <span className="text-[0.875rem] font-bold text-[var(--text-primary)]">Add Images</span>
              </div>
            </motion.div>
          </div>

        </motion.div>
      )}
    </div>
  );

  return (
    <ExampleContext.Provider value={{ run: tryExample, busy: compressing, error: exampleError }}>
      {tool}
      {children}
    </ExampleContext.Provider>
  );
}
