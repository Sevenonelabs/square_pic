"use client";
import { isImageFile } from "@/lib/image-input";
import { useObjectUrls } from "@/lib/use-object-urls";
import { downloadBlob, downloadImage } from "@/lib/image-export";

import { useState, useRef, useCallback } from "react";
import { motion } from "motion/react";
import { trackToolEvent } from "@/lib/analytics";
import JSZip from "jszip";
import { formatBytes, truncateMiddle, compressFile, type FileItem } from "@/lib/compressor-utils";
import { runConcurrent } from "@/lib/async-utils";

const MAX_SIZE_MB = 30;
const MAX_CONCURRENCY = 4;

export function CompressorTool() {
  const { create: createUrl, revoke: revokeUrl, clear: clearUrls, has: hasUrl } = useObjectUrls();
  const running = useRef(false);
  const [notice, setNotice] = useState("");
  const [files, setFiles] = useState<FileItem[]>([]);
  const [mode, setMode] = useState<"slider" | "size">("slider");
  const [sliderQuality, setSliderQuality] = useState(60);
  const [targetFormat, setTargetFormat] = useState<"jpeg" | "webp">("jpeg");
  const [targetSizeValue, setTargetSizeValue] = useState(100);
  const [targetSizeUnit, setTargetSizeUnit] = useState<"KB" | "MB">("KB");
  const [compressing, setCompressing] = useState(false);
  const revision = useRef(0);
  const invalidateResults = useCallback(() => {
    revision.current++;
    setFiles((prev) => prev.map((f) => ({ ...f, status: "ready", compressedBlob: null, newSize: null, width: undefined, height: undefined, error: undefined })));
  }, []);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = useCallback((fileList: FileList) => {
    setNotice("");
    const newItems: FileItem[] = [];
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      if (!isImageFile(file)) { setNotice("Choose image files, such as PNG, JPEG or WebP."); continue; }
      if (file.size > MAX_SIZE_MB * 1024 * 1024) { setNotice(`Choose images no larger than ${MAX_SIZE_MB} MB per file.`); continue; }
      trackToolEvent("upload_accepted", "compressor");
      const id = Math.random().toString(36).substring(2, 11);
      const src = createUrl(file);
      newItems.push({ id, file, name: file.name, size: file.size, src, imgElement: null, status: "ready", compressedBlob: null, newSize: null });
    }
    if (newItems.length > 0) setFiles((prev) => [...prev, ...newItems]);
  }, [createUrl]);

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => {
      const item = prev.find((f) => f.id === id);
      if (item) revokeUrl(item.src);
      return prev.filter((f) => f.id !== id);
    });
  }, [revokeUrl]);

  const clearAll = useCallback(() => {
    revision.current++;
    clearUrls();
    setFiles([]);
  }, [clearUrls]);

  const updateItem = useCallback((id: string, update: Partial<FileItem>) => {
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, ...update } : f)));
  }, []);

  const runCompression = useCallback(async () => {
    if (running.current) return;
    running.current = true;
    setCompressing(true);
    const jobRevision = revision.current;
    const pending = files.filter((f) => f.status !== "done");

    try {
      await runConcurrent(pending, async (item) => {
        try {
          if (revision.current !== jobRevision || !hasUrl(item.src)) return;
          updateItem(item.id, { status: "compressing", error: undefined });
          const result = await compressFile(item, mode, sliderQuality, targetFormat, targetSizeValue, targetSizeUnit);
          if (revision.current !== jobRevision || !hasUrl(item.src)) return;
          trackToolEvent("processing_success", "compressor", targetFormat);
          updateItem(item.id, { status: "done", compressedBlob: result.blob, newSize: result.size, width: result.width, height: result.height });
        } catch (error) {
          if (revision.current !== jobRevision || !hasUrl(item.src)) return;
          trackToolEvent("processing_error", "compressor", targetFormat);
          updateItem(item.id, { status: "error", error: error instanceof Error ? error.message : "Compression failed." });
        }
      }, MAX_CONCURRENCY);
    } finally {
      running.current = false;
      setCompressing(false);
    }
  }, [files, mode, sliderQuality, targetFormat, targetSizeValue, targetSizeUnit, updateItem, hasUrl]);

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

  return (
    <div className="max-w-[960px] w-full mx-auto px-3 sm:px-4 md:px-5 py-4 sm:py-6">
      {notice && <p role="alert" className="text-xs sm:text-sm text-[#f43f5e] mb-2 shrink-0">{notice}</p>}
      <motion.div
        initial={{ opacity: 0.99 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.015)] p-3 sm:p-4 mb-3 sm:mb-4 shrink-0"
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/20 to-transparent" />
        <h1 className="text-[1.35rem] sm:text-[1.65rem] font-extrabold tracking-tight mb-1 leading-snug">Free Image Compressor for JPG, PNG & WebP</h1>
        <p className="text-xs sm:text-[0.92rem] text-[#8d9aaa] max-w-[600px] leading-relaxed line-clamp-2 sm:line-clamp-none">
          Reduce JPG, PNG or WebP inputs to lossy JPEG or WebP. JPEG fills transparent pixels with white; WebP preserves alpha. Target size may reduce dimensions. PNG input is transcoded, not compressed losslessly.
        </p>
      </motion.div>

      <div className={files.length === 0 ? "flex flex-col items-center justify-center gap-3 py-4 sm:py-6 max-w-xl mx-auto w-full" : "mb-4"}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}
          className={`border-2 border-dashed rounded-xl py-3 px-4 text-center cursor-pointer transition-all mb-2 w-full max-w-[380px] mx-auto flex flex-col items-center justify-center gap-1.5 ${
            files.length > 0
              ? "border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.15)]"
              : "border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.015)] hover:border-[var(--accent)] hover:bg-[var(--accent)]/5"
          }`}
        >
          <div className="w-8 h-8 mx-auto flex items-center justify-center rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]">
            <svg aria-hidden="true" className="w-4 h-4 text-[var(--accent)] opacity-80" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <p className="text-xs sm:text-sm font-bold mb-0">Drop images or <span className="text-[var(--accent)] underline">browse</span></p>
          <p className="text-[0.7rem] text-[#8d9aaa] mb-0">Max {MAX_SIZE_MB}MB • 100% In-Browser Privacy</p>
          <input ref={inputRef} type="file" hidden multiple accept="image/*" onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ""; }} />
        </motion.div>
      </div>

      {files.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full"
        >
          <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6 items-start pt-2 pb-12">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-lg p-4 md:sticky md:top-[calc(var(--site-header)+12px)] self-start"
            >
              <div className="text-[0.875rem] tracking-[0.12em] uppercase font-bold text-[#8d9aaa] mb-3">Settings</div>

              <div className="flex gap-1 bg-[rgba(0,0,0,0.25)] p-[3px] rounded-md border border-[rgba(255,255,255,0.06)] mb-3">
                {(["slider", "size"] as const).map((m) => (
                  <button key={m} onClick={() => { invalidateResults(); setMode(m); }}
                    className={`flex-1 bg-transparent border-none text-[0.875rem] font-semibold px-2 py-1.5 rounded-sm cursor-pointer transition-all ${
                      mode === m ? "bg-[rgba(255,255,255,0.08)] text-white" : "text-[#8d9aaa] hover:text-[#e6edf5]"
                    }`}
                  >
                    {m === "slider" ? "Quality Slider" : "Target Size"}
                  </button>
                ))}
              </div>

              {mode === "slider" ? (
                <div className="mb-3">
                  <div className="flex items-center justify-between text-[0.875rem] text-[#8d9aaa] font-semibold mb-1.5">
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
                      className="min-w-0 flex-1 bg-[rgba(0,0,0,0.25)] border border-[rgba(255,255,255,0.06)] rounded-md px-2 py-1.5 text-[0.875rem] text-[#e6edf5] outline-none focus:border-[var(--accent)]" />
                    <select value={targetSizeUnit}
                      aria-label="Target size unit" onChange={(e) => { invalidateResults(); setTargetSizeUnit(e.target.value as "KB" | "MB"); }}
                      className="bg-[rgba(0,0,0,0.25)] border border-[rgba(255,255,255,0.06)] rounded-md px-2 py-1.5 text-[0.875rem] text-[#e6edf5] outline-none"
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
                            ? "bg-[var(--accent)]/10 border-[var(--accent)]/20 text-[var(--accent)]"
                            : "bg-transparent border-[rgba(255,255,255,0.06)] text-[#8d9aaa] hover:text-[#e6edf5]"
                        }`}
                      >{v}KB</button>
                    ))}
                    {[1, 2].map((v) => (
                      <button key={`${v}MB`} onClick={() => { invalidateResults(); setTargetSizeValue(v); setTargetSizeUnit("MB"); }}
                        className={`text-[0.875rem] font-bold px-2 py-1 rounded-sm border transition-all ${
                          targetSizeValue === v && targetSizeUnit === "MB"
                            ? "bg-[var(--accent)]/10 border-[var(--accent)]/20 text-[var(--accent)]"
                            : "bg-transparent border-[rgba(255,255,255,0.06)] text-[#8d9aaa] hover:text-[#e6edf5]"
                        }`}
                      >{v}MB</button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-3">
                <span className="text-[0.875rem] font-semibold text-[#8d9aaa] block mb-1.5 uppercase tracking-[0.08em]">Output Format</span>
                <div className="flex gap-1">
                  {(["jpeg", "webp"] as const).map((fmt) => (
                    <button key={fmt} onClick={() => { invalidateResults(); setTargetFormat(fmt); }}
                      className={`flex-1 text-[0.875rem] font-bold px-2 py-1.5 rounded-sm border transition-all ${
                        targetFormat === fmt
                          ? "bg-[var(--accent)]/10 border-[var(--accent)]/20 text-[var(--accent)]"
                          : "bg-transparent border-[rgba(255,255,255,0.06)] text-[#8d9aaa] hover:text-[#e6edf5]"
                      }`}
                    >{fmt.toUpperCase()}</button>
                  ))}
                </div>
              </div>

              <button onClick={runCompression} disabled={compressing || files.length === 0}
                className="w-full bg-[var(--accent)] text-black border-none py-2.5 rounded-lg font-extrabold text-sm cursor-pointer transition-all hover:brightness-110 active:brightness-125 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 shadow-[0_4px_16px_var(--accent-glow)]"
              >
                {compressing ? "Compressing..." : "Compress All"}
              </button>
              <button onClick={clearAll}
                className="w-full bg-transparent border border-[rgba(255,255,255,0.06)] text-[#8d9aaa] py-1.5 rounded-md text-sm font-semibold cursor-pointer mt-2 hover:text-[#f43f5e] hover:border-[rgba(244,63,94,0.2)]">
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
                  className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-lg p-3 flex flex-col gap-2 transition-all hover:bg-[rgba(255,255,255,0.04)]"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[0.875rem] font-bold text-[#e6edf5] truncate flex-1" title={item.name}>{truncateMiddle(item.name)}</span>
                    <span className="text-[0.875rem] text-[#8d9aaa] shrink-0">{formatBytes(item.size)}</span>
                    <button onClick={() => removeFile(item.id)}
                      className="bg-[rgba(0,0,0,0.6)] border-none text-[#8d9aaa] w-5 h-5 rounded-full flex items-center justify-center cursor-pointer transition-all hover:text-[#f43f5e] shrink-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    </button>
                  </div>
                  <div className="relative w-full aspect-[16/10] rounded-md overflow-hidden bg-black border border-[rgba(255,255,255,0.05)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.src} className="w-full h-full object-cover" alt={item.name} />
                    {item.status === "compressing" && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
                      </div>
                    )}
                  </div>
                  <div className="text-[0.875rem] text-center text-[#8d9aaa]">
                    New Size: <strong className="text-[#e6edf5]">
                      {item.status === "compressing" ? "..." : item.status === "done" && item.newSize !== null ? formatBytes(item.newSize) : item.status === "error" ? <span className="text-[#f43f5e]">Failed</span> : "--"}
                    </strong>
                    {item.status === "done" && item.newSize !== null && item.size > 0 && (
                      <span className={`${item.newSize <= item.size ? "text-[#10b981]" : "text-[#8d9aaa]"} font-extrabold ml-1`}>{item.newSize <= item.size ? "-" : "+"}{Math.abs(Math.round(((item.size - item.newSize) / item.size) * 100))}%</span>
                    )}
                  </div>
                  {item.width && <p className="text-sm text-[#8d9aaa]" role="status">Output: {item.width} x {item.height} px. {item.compressedBlob?.type === "image/webp" ? "Transparency preserved." : "White background."}</p>}
                  {item.error && <p role="alert" className="text-sm text-[#f43f5e]">{item.error}</p>}
                  <button
                    onClick={() => {
                      if (!item.compressedBlob) return;
                      const ext = item.compressedBlob.type === "image/webp" ? "webp" : "jpg";
                      const name = item.name.substring(0, item.name.lastIndexOf(".")) || item.name;
                      downloadImage(item.compressedBlob, `${name}_compressed`);
                      trackToolEvent("download", "compressor", ext);
                    }}
                    disabled={item.status !== "done"}
                    className="w-full bg-[var(--accent)] text-black border-none py-1.5 rounded-md text-[0.875rem] font-extrabold cursor-pointer transition-all hover:brightness-110 active:brightness-125 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100"
                  >
                    Download
                  </button>
                </motion.div>
              ))}

              <div onClick={() => inputRef.current?.click()}
                className="border-2 border-dashed border-[rgba(255,255,255,0.06)] rounded-lg flex flex-col items-center justify-center cursor-pointer p-5 gap-1.5 min-h-[180px] transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)]/5"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" className="opacity-80">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
                </svg>
                <span className="text-[0.875rem] font-bold text-[#e6edf5]">Add Images</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="flex flex-wrap items-center justify-between gap-3 mb-3"
          >
            <span className="text-[0.875rem] text-[#8d9aaa] font-semibold">{files.length} file{files.length !== 1 ? "s" : ""}</span>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => inputRef.current?.click()}
                className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] text-[#8d9aaa] px-3 py-1.5 rounded-md text-[0.875rem] font-semibold cursor-pointer hover:text-[#e6edf5]">
                + Select Images
              </button>
              {anyDone && (
                <button onClick={downloadZip}
                  className="bg-[var(--accent)] text-black px-3 py-1.5 rounded-md text-[0.875rem] font-extrabold cursor-pointer hover:brightness-110 active:brightness-125 shadow-[0_4px_12px_var(--accent-glow)]">
                  Download ZIP
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
