"use client";

import { PlatformIcon } from "@/components/platform-icon";
import { useState, useCallback, useEffect, useRef, useId } from "react";
import { ArrowArcLeftIcon, ArrowArcRightIcon, ImagesIcon, PaletteIcon, SquareIcon, ShareNetworkIcon, SlidersHorizontalIcon, CaretDownIcon, ImageSquareIcon, ShieldCheckIcon, XIcon } from "@phosphor-icons/react";
import { EditorCanvas, type EditorCanvasHandle } from "@/components/editor/canvas";
import { DropZone } from "@/components/editor/drop-zone";
import { getExportDimensions, MAX_EXPORT_EDGE, type EditorState } from "@/lib/editor-renderer";
import { trackEvent, trackToolEvent } from "@/lib/analytics";
import { isImageFile } from "@/lib/image-input";
import { useImageLoader } from "@/lib/use-image-loader";
import { downloadImage } from "@/lib/image-export";
import SOCIAL_PRESETS from "@/data/social-presets.json";

const panels = [
  ["Style", PaletteIcon], ["Square", SquareIcon],
  ["Social", ShareNetworkIcon], ["Adjust", SlidersHorizontalIcon],
] as const;

type Snapshot = { state: EditorState; platform: string | null; edge: string };

type ExportFormat = "png" | "jpeg" | "webp";

const FORMATS: { value: ExportFormat; label: string; ext: string; mime: string }[] = [
  { value: "png", label: "PNG", ext: "png", mime: "image/png" },
  { value: "jpeg", label: "JPEG", ext: "jpg", mime: "image/jpeg" },
  { value: "webp", label: "WebP", ext: "webp", mime: "image/webp" },
];

function supportsFileSharing(file: File): boolean {
  try {
    return typeof navigator.share === "function"
      && typeof navigator.canShare === "function"
      && navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}

export interface ToolAsHeroLayoutProps {
  state: EditorState;
  onStateChange: (update: Partial<EditorState>) => void;
  headline: string;
  highlightWord?: string;
  microcopy?: string;
  badge?: string;
  colorSwatches: string[];
  downloadFilename?: string;
  downloadEventName?: string;
  initialPlatform?: string;
  showHeading?: boolean;
}

const MAX_SIZE_MB = 20;
const STYLE_MODES = ["blur", "solid", "transparent", "crop"] as const;
const STYLE_LABELS = { blur: "Blur", solid: "Solid", transparent: "Transparent", crop: "Crop" };
const SAMPLE_MODES: { mode: "blur" | "solid" | "transparent"; label: string; file: string }[] = [
  { mode: "blur", label: "Blur", file: "/examples/portrait-blur.webp" },
  { mode: "solid", label: "Solid", file: "/examples/portrait-solid.webp" },
  { mode: "transparent", label: "Transparent", file: "/examples/portrait-transparent.webp" },
];

export function ToolAsHeroLayout({
  state,
  onStateChange,
  headline,
  microcopy,
  badge,
  colorSwatches,
  downloadFilename = "squarepic-photo",
  downloadEventName = "editor-square-image",
  initialPlatform,
  showHeading = true,
}: ToolAsHeroLayoutProps) {
  const { loadImage } = useImageLoader();
  const Heading = showHeading ? "h1" : "h2";
  const SettingsHeading = showHeading ? "h2" : "h3";
  const SettingHeading = showHeading ? "h3" : "h4";
  const settingsTitleId = useId();
  const toolName = initialPlatform ? "resizer" : "square";
  const { width: exportWidth, height: exportHeight, limited: exportLimited } = getExportDimensions(state);
  const hasImage = state.image !== null;
  const [mobilePanel, setMobilePanel] = useState(initialPlatform ? "Social" : "Style");
  const [uploading, setUploading] = useState(false);
  const [socialPlatform, setSocialPlatform] = useState<string | null>(initialPlatform ?? null);
  const [selectedExportFormat, setExportFormat] = useState<ExportFormat>("png");
  const exportFormat = state.mode === "transparent" ? "png" : selectedExportFormat;
  const [squareEdge, setSquareEdge] = useState("");
  const [past, setPast] = useState<Snapshot[]>([]);
  const [future, setFuture] = useState<Snapshot[]>([]);
  const recorded = useRef(false);
  const snapshot = { state, platform: socialPlatform, edge: squareEdge };

  function edit(change: Partial<EditorState>) {
    if (!Object.entries(change).some(([key, value]) => state[key as keyof EditorState] !== value)) return;
    if (!recorded.current) {
      setPast(previous => [...previous.slice(-49), snapshot]);
      setFuture([]);
      recorded.current = true;
    }
    onStateChange(change);
  }

  function restore(redo: boolean) {
    const target = (redo ? future : past).at(-1);
    if (!target) return;
    (redo ? setFuture : setPast)(entries => entries.slice(0, -1));
    (redo ? setPast : setFuture)(entries => [...entries, snapshot]);
    setSocialPlatform(target.platform);
    setSquareEdge(target.edge);
    onStateChange(target.state);
  }

  const startImage = useCallback((image: HTMLImageElement, mode: EditorState["mode"]) => {
    setPast([]);
    setFuture([]);
    onStateChange({ image, mode, offsetX: 0, offsetY: 0, imageScale: 100 });
  }, [onStateChange]);

  const validSquareEdge = /^\d+$/.test(squareEdge) && Number(squareEdge) >= 1 && Number(squareEdge) <= MAX_EXPORT_EDGE;
  const [exportModal, setExportModal] = useState<{ open: boolean; blob: Blob | null; url: string }>({ open: false, blob: null, url: "" });
  const [canShareImage, setCanShareImage] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [undoState, setUndoState] = useState<EditorState | null>(null);
  const undoTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const undoButtonRef = useRef<HTMLButtonElement>(null);
  const [error, setError] = useState<string | null>(null);
  const workspaceRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const exportButtonRef = useRef<HTMLButtonElement>(null);
  const editorRef = useRef<EditorCanvasHandle>(null);

  const presets = SOCIAL_PRESETS as Record<string, {
    label: string; description: string;
    types: Record<string, { label: string; w: number; h: number; aspect: string }>;
  }>;

  const activeTypes = socialPlatform ? presets[socialPlatform]?.types : null;

  const mobilePreset = activeTypes && Object.keys(activeTypes).find(key =>
    activeTypes[key].w === state.targetWidth && activeTypes[key].h === state.targetHeight);
  const activePresetLabel = (() => {
    if (!state.targetWidth || !state.targetHeight) return null;
    const candidates = socialPlatform ? [presets[socialPlatform]] : Object.values(presets);
    for (const pv of candidates) {
      for (const [, tv] of Object.entries(pv.types)) {
        if (tv.w === state.targetWidth && tv.h === state.targetHeight) return `${pv.label} - ${tv.label}`;
      }
    }
    return `${state.targetWidth}×${state.targetHeight}`;
  })();

  const handleFile = useCallback(
    (file: File) => {
      if (!isImageFile(file)) {
        setError("Choose an image file, such as PNG, JPEG or WebP.");
        return;
      }
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        setError(`This image exceeds ${MAX_SIZE_MB} MB. Choose a smaller image and try again.`);
        return;
      }
      setError(null);
      setUploading(true);
      loadImage(file, (img) => {
        setUploading(false);
        setUndoState(null);
        trackToolEvent("upload_accepted", toolName, undefined, { mode: state.mode, source: "upload" });
        startImage(img, state.mode);
      }, () => {
        setUploading(false);
        trackToolEvent("processing_error", toolName);
        setError("This image could not be opened. Choose another image or save it as PNG or JPEG and try again.");
      });
    },
    [startImage, toolName, state.mode, loadImage]
  );

  const handleTrySample = (mode?: "blur" | "solid" | "transparent") => {
    setError(null);
    setUploading(true);
    const nextMode = mode ?? state.mode;
    loadImage("/examples/portrait-source.webp", (img) => {
      setUploading(false);
      setUndoState(null);
      trackToolEvent("upload_accepted", toolName, undefined, { mode: nextMode, source: "sample" });
      startImage(img, nextMode);
    }, () => { setUploading(false); setError("The sample could not be opened. Upload your own image to try the editor."); });
  };

  const handleNewImageRequest = useCallback(() => {
    if (!state.image) return;
    setUndoState(state);
    onStateChange({ image: null });
  }, [state, onStateChange]);

  const handleUndoNewImage = useCallback(() => {
    if (!undoState) return;
    onStateChange(undoState);
    setUndoState(null);
  }, [undoState, onStateChange]);

  const getFullBlob = useCallback(async (): Promise<Blob | null> => {
    if (!editorRef.current) return null;
    const fmt = FORMATS.find((f) => f.value === exportFormat)!;
    return editorRef.current.exportToBlob(fmt.mime);
  }, [exportFormat]);

  const handleOpenExportModal = async () => {
    if (!editorRef.current || !state.image) return;
    setError(null);
    setModalLoading(true);
    try {
      const fmt = FORMATS.find((f) => f.value === exportFormat)!;
      const blob = await editorRef.current.exportToBlob(fmt.mime);
      if (!blob) throw new Error("Image preview failed");
      const file = new File([blob], `${downloadFilename}.${fmt.ext}`, { type: blob.type });
      setCanShareImage(supportsFileSharing(file));
      trackToolEvent("processing_success", toolName, exportFormat, { mode: state.mode });
      const url = URL.createObjectURL(blob);
      setExportModal({ open: true, blob, url });
    } catch {
      trackToolEvent("processing_error", toolName, exportFormat);
      setError("Image preview failed. Try another export format, then select Download & Share again.");
    } finally {
      setModalLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!state.image) return;
    try {
      const blob = exportModal.blob ?? await getFullBlob();
      if (!blob) throw new Error("Image export failed");
      downloadImage(blob, downloadFilename);
      trackToolEvent("download", toolName, exportFormat, { mode: state.mode });
    } catch {
      trackToolEvent("processing_error", toolName, exportFormat);
      setError("Download failed. Try another export format, then select Download & Share again.");
    }
    setExportModal({ open: false, blob: null, url: "" });
  };

  const handleShareNative = async () => {
    setError(null);
    try {
      // The preview is prepared before the click, preserving native share's
      // user activation on Safari and other browsers that require it.
      const blob = exportModal.blob;
      if (!blob) throw new Error("Image export failed");
      const fmt = FORMATS.find((f) => f.value === exportFormat)!;
      const file = new File([blob], `${downloadFilename}.${fmt.ext}`, { type: blob.type });
      if (!supportsFileSharing(file)) {
        setCanShareImage(false);
        return;
      }
      await navigator.share({ title: "SquarePic", files: [file] });
      trackEvent("share", `${downloadEventName}-native`);
      setExportModal({ open: false, blob: null, url: "" });
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return;
      setError("Sharing failed. Use Download to save the image, then attach it in your app.");
    }
  };

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setToast("Page link copied to clipboard");
      trackEvent("share", `${downloadEventName}-link`);
    } catch {
      setError("Could not copy the link. Copy the address from your browser instead.");
    }
  }, [downloadEventName]);

  const handleCopyImage = useCallback(async () => {
    setError(null);
    try {
      if (!editorRef.current) return;
      // Clipboard image support is PNG. Pass the pending blob directly so
      // Safari retains the click's user activation while encoding finishes.
      const png = exportFormat === "png" && exportModal.blob
        ? exportModal.blob
        : editorRef.current.exportToBlob("image/png").then((blob) => {
          if (!blob) throw new Error("Image copy failed");
          return blob;
        });
      await navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
      setToast("Image copied to clipboard — paste it anywhere");
      trackEvent("share", `${downloadEventName}-clipboard`);
    } catch {
      setError("Your browser could not copy this image. Use Download to save it instead.");
    }
  }, [exportFormat, downloadEventName, exportModal.blob]);

  useEffect(() => {
    if (!toast) return;
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(toastTimer.current);
  }, [toast]);

  useEffect(() => {
    if (!undoState) return;
    undoButtonRef.current?.focus({ preventScroll: true });
    clearTimeout(undoTimer.current);
    undoTimer.current = setTimeout(() => setUndoState(null), 8000);
    return () => clearTimeout(undoTimer.current);
  }, [undoState]);

  useEffect(() => {
    if (!hasImage) return;
    const frame = requestAnimationFrame(() => workspaceRef.current?.scrollIntoView({ block: "start", behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, [hasImage]);

  useEffect(() => {
    const url = exportModal.url;
    return () => { if (url) URL.revokeObjectURL(url); };
  }, [exportModal.url]);

  useEffect(() => {
    if (!exportModal.open) return;
    const dialog = dialogRef.current;
    dialog?.showModal();
    const button = exportButtonRef.current;
    return () => { dialog?.close(); button?.focus({ preventScroll: true }); };
  }, [exportModal.open]);

  const modeDescription = state.mode === "crop"
    ? "Drag to reframe. Pinch to zoom."
    : state.mode === "transparent"
      ? "Transparent padding, exported as PNG."
      : "Keeps the full image inside the frame.";

  const platformSizeOptions = activeTypes && (
    <div className="flex flex-col gap-0.5">
      {Object.entries(activeTypes).map(([tk, tv]) => {
        const isActive = state.targetWidth === tv.w && state.targetHeight === tv.h;
        return (
          <button
            key={tk}
            type="button"
            aria-pressed={isActive}
            onClick={() => edit({ targetWidth: tv.w, targetHeight: tv.h })}
            className={`flex min-h-10 items-center justify-between gap-2 rounded-xl px-3 text-left text-[13px] transition-colors ${
              isActive
                ? "bg-[var(--accent-soft)] font-medium text-[var(--accent)] ring-1 ring-inset ring-[var(--accent)]/25"
                : "text-[var(--text-secondary)] hover:bg-[var(--hover)] hover:text-[var(--text-primary)]"
            }`}
          >
            <span className="truncate">{tv.label}</span>
            <span className="shrink-0 text-xs tabular-nums opacity-70">{tv.w}x{tv.h}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <section ref={workspaceRef} data-loaded={hasImage} className="image-editor-workspace mx-auto w-full max-w-[1080px] scroll-mt-3 px-4 max-md:px-3">
      {hasImage && <Heading className="sr-only">{headline}</Heading>}

      {error && !exportModal.open && (
        <div role="alert" className="editor-error mx-auto mb-3 flex max-w-[680px] items-start gap-3 rounded-2xl border border-[var(--danger)]/25 bg-[var(--danger)]/10 px-4 py-3 text-sm text-[var(--danger)]">
          <span className="flex-1">{error}</span>
          <button type="button" aria-label="Dismiss error" onClick={() => setError(null)} className="shrink-0 rounded-full p-0.5 hover:bg-[var(--hover)]">
            <XIcon aria-hidden="true" size={16} />
          </button>
        </div>
      )}

      {!hasImage ? (
        <div className="relative isolate flex flex-col items-center overflow-hidden pb-8 pt-8 text-center sm:pt-10">
          <div aria-hidden="true" className="hero-backdrop pointer-events-none absolute inset-0 -z-10" />
          {badge ? (
            <span className="mb-5 inline-flex items-center border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-tertiary)]">
              {badge}
            </span>
          ) : (
            <span className="mb-5 inline-flex items-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-[var(--shadow-sm)]">
              <ShieldCheckIcon aria-hidden="true" size={15} weight="fill" className="text-[var(--accent)]" />
              100% in your browser. No uploads. Free.
            </span>
          )}
          <Heading className="m-0 max-w-[760px] text-balance text-[clamp(2rem,4.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)]">
            {initialPlatform && <><PlatformIcon platform={initialPlatform} className="mr-2 size-[0.95em] align-[-0.08em]" />{" "}</>}
            {headline}
          </Heading>
          {microcopy && (
            <p className="mt-3.5 max-w-[600px] text-pretty text-[15px] leading-relaxed text-[var(--text-tertiary)]">
              {microcopy}
            </p>
          )}

          {activeTypes && (
            <div className="mt-6 flex max-w-[680px] flex-wrap items-center justify-center gap-2">
              {Object.entries(activeTypes).map(([tk, tv]) => {
                const isSelected = state.targetWidth === tv.w && state.targetHeight === tv.h;
                return (
                  <button
                    key={tk}
                    type="button"
                    onClick={() => edit({ targetWidth: tv.w, targetHeight: tv.h })}
                    aria-pressed={isSelected}
                    className={`inline-flex min-h-9 items-center gap-2 rounded-full border px-3.5 text-[13px] font-medium transition-colors ${
                      isSelected
                        ? "border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span>{tv.label}</span>
                    <span className="text-xs tabular-nums opacity-65">{tv.w}x{tv.h}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="relative mt-7 w-full max-w-[660px]">
            {uploading && (
              <div className="absolute inset-0 z-10 flex items-center justify-center gap-3 bg-[var(--bg-elevated)]/90 backdrop-blur-sm">
                <span className="size-5 animate-spin rounded-full border-2 border-[var(--accent)] border-t-transparent" />
                <span className="text-sm font-medium text-[var(--text-secondary)]">Loading image…</span>
              </div>
            )}
            <DropZone onFile={handleFile} compact />
          </div>

          {!initialPlatform ? (
            <div className="mt-5 flex w-full max-w-[380px] flex-col items-center">
              <p className="mb-2.5 text-[13px] font-medium text-[var(--text-tertiary)]">Or try a sample in any style</p>
              <div className="grid w-full grid-cols-3 gap-2.5">
                {SAMPLE_MODES.map((sample) => (
                  <button
                    key={sample.mode}
                    type="button"
                    onClick={() => handleTrySample(sample.mode)}
                    disabled={uploading}
                    aria-label={`Try the sample image in ${sample.label} mode`}
                    className="group flex flex-col border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1.5 text-left transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span className={`relative block aspect-square overflow-hidden border border-[var(--border-subtle)] ${sample.mode === "transparent" ? "transparency-grid" : "bg-[var(--bg-stage)]"}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={sample.file}
                        alt=""
                        width={480}
                        height={480}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover"
                      />
                    </span>
                    <span className="mt-1.5 block px-0.5 pb-0.5 text-center text-[13px] font-semibold leading-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                      {sample.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => handleTrySample()}
              disabled={uploading}
              className="mt-5 inline-flex min-h-11 items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] disabled:opacity-50"
            >
              <ImageSquareIcon aria-hidden="true" size={16} />
              Try with a sample image
            </button>
          )}
        </div>
      ) : (
        <div
          onPointerDownCapture={event => { if (event.isPrimary) recorded.current = false; }}
          onKeyDownCapture={() => { recorded.current = false; }}
          onClickCapture={event => { if (event.target instanceof Element && event.target.closest("button")) recorded.current = false; }}
          className="editor-shell relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2 shadow-[var(--shadow-sm)] md:p-3">
          <div className="editor-stage flex w-full flex-row gap-3 max-md:flex-col max-md:gap-2">
            <div className="editor-preview relative flex min-h-0 min-w-0 flex-1 items-center justify-center">
              <EditorCanvas ref={editorRef} state={state} onStateChange={edit} toolName={toolName} onError={setError} />
            </div>

            <aside className="editor-controls flex w-[324px] shrink-0 flex-col gap-3 pt-1 compact-editor:w-full compact-editor:pt-0 xl:w-[340px]">
              <div className="flex shrink-0 items-center gap-1">
                <button type="button" aria-label="Undo" title="Undo" disabled={!past.length} onClick={() => restore(false)}
                  className="grid size-10 place-items-center hover:bg-[var(--bg-surface)] disabled:opacity-30">
                  <ArrowArcLeftIcon size={20} />
                </button>
                <button type="button" aria-label="Redo" title="Redo" disabled={!future.length} onClick={() => restore(true)}
                  className="grid size-10 place-items-center hover:bg-[var(--bg-surface)] disabled:opacity-30">
                  <ArrowArcRightIcon size={20} />
                </button>
                <div role="status" className="min-w-0 flex-1 text-center text-sm font-semibold tabular-nums">
                  <span className="sr-only">Output: </span>{exportWidth} × {exportHeight} px
                  {exportLimited && <span className="block text-xs text-[var(--warning)]">{MAX_EXPORT_EDGE} px limit per side</span>}
                </div>
                <button type="button" aria-label="New Image" title="New Image" onClick={() => { setError(null); handleNewImageRequest(); }}
                  className="grid size-10 place-items-center hover:bg-[var(--bg-surface)]">
                  <ImagesIcon size={21} />
                </button>
              </div>
              <div className="hidden compact-editor:grid shrink-0 grid-flow-col auto-cols-fr bg-[var(--bg-sunken)]" role="group" aria-label="Editing options">
                {panels.map(([panel, Icon]) => initialPlatform && panel === "Square" ? null : (
                  <button key={panel} type="button" aria-pressed={mobilePanel === panel}
                    onClick={() => setMobilePanel(panel)}
                    className="flex flex-col items-center justify-center gap-0.5 border-b-2 border-transparent text-xs font-medium text-[var(--text-secondary)] aria-pressed:border-[var(--accent)] aria-pressed:bg-[var(--accent-soft)] aria-pressed:text-[var(--accent)]">
                    <Icon size={17} weight={mobilePanel === panel ? "fill" : "regular"} />
                    {panel}
                  </button>
                ))}
              </div>
              <div className="editor-settings tool-scrollbar flex flex-col gap-4" role="region" aria-labelledby={settingsTitleId} tabIndex={0}>
                <SettingsHeading className="sr-only" id={settingsTitleId}>Image settings</SettingsHeading>

                <div className={mobilePanel === "Style" ? "" : "compact-editor:hidden"}>
                  <SettingHeading className="setting-label mb-2">Style</SettingHeading>
                  <div className="grid grid-cols-4 gap-1 compact-editor:grid-cols-[1fr_1fr_auto_1fr] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sunken)] p-1">
                    {STYLE_MODES.map((m) => (
                      <button
                        key={m}
                        type="button"
                        aria-pressed={state.mode === m}
                        onClick={() => edit({ mode: m, imageScale: m === "crop" ? Math.max(100, state.imageScale) : state.imageScale })}
                        className={`h-9 rounded-lg px-1 text-[12px] font-medium transition-colors xl:text-[13px] ${
                          state.mode === m
                            ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]"
                            : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {STYLE_LABELS[m]}
                      </button>
                    ))}
                  </div>
                  <p className="mb-0 mt-2 compact-editor:mt-1 text-xs leading-relaxed text-[var(--text-tertiary)]">{modeDescription}</p>

                  {state.mode === "blur" && (
                    <div className="mt-3">
                      <div className="mb-1 flex items-center justify-between text-[13px] text-[var(--text-secondary)]">
                        <span>Blur intensity</span>
                        <span className="tabular-nums text-[var(--text-tertiary)]">{state.blurAmount}px</span>
                      </div>
                      <input aria-label="Blur intensity" type="range" min="0" max="100" value={state.blurAmount}
                        onChange={(e) => edit({ blurAmount: Number(e.target.value) })} />
                    </div>
                  )}

                  {state.mode === "solid" && (
                    <div className="mt-3 compact-editor:mt-1 compact-editor:grid compact-editor:grid-cols-[1fr_40px] compact-editor:gap-1">
                      <div className="mb-2 compact-editor:sr-only flex items-center justify-between text-[13px] text-[var(--text-secondary)]">
                        <span>Background color</span>
                        <span className="font-mono text-xs uppercase text-[var(--text-tertiary)]">{state.backgroundColor}</span>
                      </div>
                      <div className="mb-2 compact-editor:mb-0 grid grid-cols-8 gap-1.5">
                        {colorSwatches.map((c) => (
                          <button
                            key={c}
                            type="button"
                            aria-label={`Background ${c}`}
                            aria-pressed={state.backgroundColor === c}
                            onClick={() => edit({ backgroundColor: c })}
                            className="background-swatch aspect-square w-full cursor-pointer border-2"
                            data-background-swatch={c.toLowerCase()}
                          />
                        ))}
                      </div>
                      <input className="compact-editor:w-full compact-editor:self-center" aria-label="Background color" type="color" value={state.backgroundColor}
                        onChange={(e) => edit({ backgroundColor: e.target.value })} />
                    </div>
                  )}
                </div>

                {!initialPlatform && (
                  <div className={mobilePanel === "Square" ? "" : "compact-editor:hidden"}>
                    <SettingHeading className="setting-label mb-2">Square size</SettingHeading>
                    <div className="flex flex-wrap gap-1.5">
                      {[0, 1080, 1200].map((edge) => {
                        const active = state.targetWidth === edge && state.targetHeight === edge;
                        return (
                          <button
                            key={edge}
                            type="button"
                            aria-pressed={active}
                            onClick={() => { edit({ targetWidth: edge, targetHeight: edge }); setSquareEdge(""); setSocialPlatform(null); }}
                            className={`h-9 rounded-full border px-3 text-[13px] compact-editor:px-1 compact-editor:text-xs font-medium transition-colors ${
                              active
                                ? "border-[var(--border-strong)] bg-[var(--bg-surface-2)] text-[var(--text-primary)]"
                                : "border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            {edge ? `${edge} × ${edge}` : "Original"}
                          </button>
                        );
                      })}
                    </div>
                    <form
                      className="mt-2 flex gap-2"
                      onSubmit={(e) => { e.preventDefault(); if (validSquareEdge) { const edge = Number(squareEdge); edit({ targetWidth: edge, targetHeight: edge }); setSocialPlatform(null); } }}
                    >
                      <label htmlFor="square-edge" className="sr-only">Custom square edge in pixels</label>
                      <input
                        id="square-edge"
                        type="number"
                        min="1"
                        max={MAX_EXPORT_EDGE}
                        step="1"
                        inputMode="numeric"
                        value={squareEdge}
                        placeholder="Custom size (px)"
                        onChange={(e) => setSquareEdge(e.target.value)}
                        aria-describedby="square-edge-help"
                        aria-invalid={squareEdge !== "" && !validSquareEdge}
                        className="h-10 min-w-0 flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-[13px] text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-tertiary)] focus:border-[var(--border-strong)]"
                      />
                      <button
                        type="submit"
                        disabled={!validSquareEdge}
                        className="h-10 shrink-0 rounded-xl bg-[var(--bg-surface-2)] px-3.5 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--hover-strong)] disabled:opacity-40"
                      >
                        Apply
                      </button>
                    </form>
                    <p id="square-edge-help" className={`mb-0 mt-1.5 text-xs ${squareEdge && !validSquareEdge ? "text-[var(--danger)]" : "text-[var(--text-tertiary)]"}`}>
                      {squareEdge && !validSquareEdge ? "Enter a whole number from 1 to 4096." : "1–4096 px per side."}
                    </p>
                  </div>
                )}

                <div className={mobilePanel === "Social" ? "" : "compact-editor:hidden"}>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <SettingHeading className="setting-label">Size</SettingHeading>
                    {activePresetLabel && (
                      <span className="flex min-w-0 items-center gap-1.5">
                        <span className="max-w-[140px] truncate text-xs text-[var(--text-tertiary)]" title={activePresetLabel}>{activePresetLabel}</span>
                        <button
                          type="button"
                          onClick={() => { edit({ targetWidth: 0, targetHeight: 0 }); setSocialPlatform(null); }}
                          className="shrink-0 rounded-full px-2 py-0.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text-primary)]"
                        >
                          Clear
                        </button>
                      </span>
                    )}
                  </div>
                  <select aria-label="Social media size" className="w-full border border-[var(--border)] bg-[var(--bg-elevated)] hidden compact-editor:block"
                    value={mobilePreset ? JSON.stringify([socialPlatform, mobilePreset]) : ""}
                    onChange={event => {
                      const [platform, key] = JSON.parse(event.target.value);
                      const size = presets[platform].types[key];
                      setSocialPlatform(platform);
                      edit({ targetWidth: size.w, targetHeight: size.h });
                    }}>
                    <option disabled value="">Choose a platform and size</option>
                    {Object.entries(presets).map(([platform, preset]) => (
                      <optgroup key={platform} label={preset.label}>
                        {Object.entries(preset.types).map(([key, size]) => (
                          <option key={key} value={JSON.stringify([platform, key])}>{preset.label} {size.label} &middot; {size.w}&times;{size.h}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  <div className="compact-editor:hidden">
                    <div className="mb-2 flex flex-wrap gap-1.5">
                      {Object.entries(presets).map(([key, val]) => (
                        <button
                          key={key}
                          type="button"
                          aria-pressed={socialPlatform === key}
                          onClick={() => setSocialPlatform(socialPlatform === key ? null : key)}
                          className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium transition-colors ${
                            socialPlatform === key
                              ? "border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]"
                              : "border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          <PlatformIcon platform={key} className="size-3.5 shrink-0" />
                          <span>{val.label}</span>
                        </button>
                      ))}
                    </div>
                    {activeTypes ? (
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1">
                        {platformSizeOptions}
                      </div>
                    ) : (
                      <p className="m-0 rounded-xl border border-dashed border-[var(--border)] px-3 py-3 text-xs text-[var(--text-tertiary)]">
                        Pick a platform to choose a ready-made size.
                      </p>
                    )}
                  </div>
                </div>

                <div className={state.mode === "crop" ? "hidden" : mobilePanel === "Adjust" ? "" : "compact-editor:hidden"}>
                  <div className="mb-1 flex items-center justify-between text-[13px] text-[var(--text-secondary)]">
                    <SettingHeading className="setting-label">Padding</SettingHeading>
                    <span className="tabular-nums text-[var(--text-tertiary)]">{state.paddingPercent}%</span>
                  </div>
                  <input aria-label="Padding" type="range" min="0" max="40" value={state.paddingPercent}
                    onChange={(e) => edit({ paddingPercent: Number(e.target.value) })} />
                </div>

                <details open={mobilePanel === "Adjust"} className={`group ${mobilePanel === "Adjust" ? "" : "compact-editor:hidden"} rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]`}>
                  <summary className="compact-editor:hidden flex min-h-11 items-center justify-between gap-2 rounded-xl px-3 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">
                    More options
                    <CaretDownIcon aria-hidden="true" size={15} className="chevron text-[var(--text-tertiary)]" />
                  </summary>
                  <div className="flex flex-col gap-4 border-t border-[var(--border-subtle)] p-3">
                    <div>
                      <div className="mb-1 flex items-center justify-between text-[13px] text-[var(--text-secondary)]">
                        <span>Zoom</span>
                        <span className="tabular-nums text-[var(--text-tertiary)]">{Math.round(state.imageScale)}%</span>
                      </div>
                      <input aria-label="Zoom" type="range" min={state.mode === "crop" ? 100 : 50} max="200" value={state.imageScale}
                        onChange={(e) => edit({ imageScale: Number(e.target.value) })} />
                    </div>
                    <div>
                      <div className="mb-1 flex items-center justify-between text-[13px] text-[var(--text-secondary)]">
                        <span>Corner radius</span>
                        <span className="tabular-nums text-[var(--text-tertiary)]">{state.cornerRadius}px</span>
                      </div>
                      <input aria-label="Edge radius" type="range" min="0" max="100" value={state.cornerRadius}
                        onChange={(e) => edit({ cornerRadius: Number(e.target.value) })} />
                    </div>
                  </div>
                </details>
              </div>

              {/* Export stays outside the scrolling settings. */}
              <div className="editor-export shrink-0 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 compact-editor:grid compact-editor:grid-cols-[auto_1fr] compact-editor:gap-1 compact-editor:p-1">
                <div className="mb-2.5 flex items-center justify-between gap-2 compact-editor:contents">
                  <select
                    aria-label="Export format"
                    value={exportFormat}
                    disabled={state.mode === "transparent"}
                    onChange={(event) => setExportFormat(event.target.value as ExportFormat)}
                    className="h-9 shrink-0 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-[13px] font-medium text-[var(--text-primary)] outline-none disabled:opacity-60"
                  >
                    {FORMATS.map((fmt) => <option key={fmt.value} value={fmt.value}>{fmt.label}</option>)}
                  </select>
                </div>
                <button
                  ref={exportButtonRef}
                  type="button"
                  onClick={handleOpenExportModal}
                  disabled={modalLoading}
                  className="h-11 w-full rounded-full bg-[var(--primary)] px-4 text-sm font-semibold text-[var(--primary-fg)] transition-colors hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {modalLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg aria-hidden="true" className="size-4 shrink-0 animate-spin" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                      Exporting…
                    </span>
                  ) : "Download & Share"}
                </button>
              </div>
            </aside>
          </div>
        </div>
      )}

      {exportModal.open && (
        <dialog ref={dialogRef} aria-labelledby="export-title"
          className="editor-dialog fixed z-50 w-[calc(100%_-_24px)] max-h-[90dvh] max-w-lg border-none bg-transparent p-0 text-inherit"
          onCancel={() => setExportModal({ open: false, blob: null, url: "" })}
          onKeyDown={(e) => {
            if (e.key !== "Tab") return;
            const dialog = dialogRef.current;
            if (!dialog) return;
            const focusables = Array.from(dialog.querySelectorAll<HTMLElement>(
              'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
            )).filter((el) => el.getClientRects().length > 0);
            if (!focusables.length) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            const active = document.activeElement;
            if (e.shiftKey) {
              if (active === first || !dialog.contains(active)) {
                e.preventDefault();
                last.focus();
              }
            } else if (active === last || !dialog.contains(active)) {
              e.preventDefault();
              first.focus();
            }
          }}
          onClick={(e) => { if (e.target === e.currentTarget) setExportModal({ open: false, blob: null, url: "" }); }}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="tool-scrollbar max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[var(--shadow-lg)]"
          >
            <div className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 id="export-title" className="m-0 text-base font-semibold text-[var(--text-primary)]">Export</h2>
                <button
                  type="button"
                  aria-label="Close export"
                  onClick={() => { setExportModal({ open: false, blob: null, url: "" }); }}
                  className="grid size-9 place-items-center rounded-full text-[var(--text-tertiary)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text-primary)]"
                >
                  <XIcon aria-hidden="true" size={18} />
                </button>
              </div>

              <div className="mb-3 flex h-[min(35dvh,280px)] items-center justify-center overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-stage)]">
                {exportModal.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={exportModal.url} alt="Preview" className={`max-h-full max-w-full object-contain ${state.mode === "transparent" ? "transparency-grid" : ""}`} />
                ) : (
                  <div className="flex size-8 items-center justify-center"><svg className="size-5 animate-spin text-[var(--accent)]" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg></div>
                )}
              </div>

              <div className="mb-4 flex items-center justify-between text-[13px] text-[var(--text-tertiary)]">
                <span className="font-medium tabular-nums text-[var(--text-secondary)]">{exportWidth} × {exportHeight} px</span>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-medium">{exportFormat.toUpperCase()}</span>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="h-11 w-full rounded-full bg-[var(--primary)] px-4 text-sm font-semibold text-[var(--primary-fg)] transition-colors hover:bg-[var(--primary-hover)]"
                >
                  Download {exportFormat.toUpperCase()}
                </button>

                {canShareImage && <button type="button" onClick={handleShareNative}
                  className="h-11 w-full rounded-full border border-[var(--border)] text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--hover)]">
                  Share image
                </button>}
                <p className="m-0 px-1 text-[13px] leading-relaxed text-[var(--text-tertiary)]">{canShareImage
                  ? "Choose an app in your device's share menu. You can also download or copy the image."
                  : "Download the image and attach it in your app, or use Copy Image to paste it."}</p>
                {error && <p role="alert" className="m-0 rounded-xl bg-[var(--danger)]/10 p-3 text-sm text-[var(--danger)]">{error}</p>}

                <button
                  type="button"
                  onClick={handleCopyImage}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--border)] text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--hover)]"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" /></svg>
                  Copy Image
                </button>

                <div className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-1.5 pl-3.5 pr-1.5">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-[var(--text-tertiary)]"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" /></svg>
                  <span className="min-w-0 flex-1 truncate font-mono text-xs text-[var(--text-tertiary)]" title={typeof window !== "undefined" ? window.location.href : "squarepic.io"}>
                    {typeof window !== "undefined" ? window.location.href : "squarepic.io"}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="h-9 shrink-0 rounded-full bg-[var(--bg-elevated)] px-3.5 text-xs font-medium text-[var(--text-primary)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--hover-strong)]"
                  >
                    Copy page link
                  </button>
                </div>
              </div>
            </div>
          </div>
        </dialog>
      )}

      {undoState && (
        <div role="status" className="fixed bottom-6 left-1/2 z-50 flex w-max max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-3 border border-[var(--border)] bg-[var(--primary)] px-4 py-2.5 text-[13px] font-medium text-[var(--primary-fg)] shadow-[var(--shadow-md)]">
          <span>Image removed. Nothing was uploaded.</span>
          <button
            ref={undoButtonRef}
            type="button"
            onClick={handleUndoNewImage}
            className="inline-flex min-h-9 shrink-0 items-center bg-[var(--bg-elevated)] px-3 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--hover)]"
          >
            Undo
          </button>
        </div>
      )}

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-50 w-max max-w-[calc(100vw-24px)] -translate-x-1/2 bg-[var(--primary)] px-4 py-2.5 text-[13px] font-medium text-[var(--primary-fg)] shadow-[var(--shadow-md)]">
          {toast}
        </div>
      )}
    </section>
  );
}
