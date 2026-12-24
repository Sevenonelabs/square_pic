"use client";

import {
  useRef,
  useState,
  useEffect,
  useCallback,
  useLayoutEffect,
  forwardRef,
  useImperativeHandle,
  memo,
} from "react";
import { canvasBlob } from "@/lib/image-export";
import { isImageFile } from "@/lib/image-input";
import { useImageLoader } from "@/lib/use-image-loader";
import { trackToolEvent } from "@/lib/analytics";
import { getExportDimensions, renderToCanvas, type EditorState } from "@/lib/editor-renderer";
import { DropZone } from "./drop-zone";

interface Props {
  state: EditorState;
  onStateChange: (update: Partial<EditorState>) => void;
  onError: (message: string | null) => void;
  onRequestNewImage?: () => void;
  toolName?: "square" | "resizer";
}

export interface EditorCanvasHandle {
  exportToBlob: (mime: string, maxSize?: number) => Promise<Blob | null>;
}

const MAX_SIZE_MB = 20;

function computeDisplaySize(
  targetW: number,
  targetH: number,
  image: HTMLImageElement,
  containerW: number,
  containerH: number,
) {
  const nativeW = targetW > 0 ? targetW : Math.max(image.width, image.height);
  const nativeH = targetH > 0 ? targetH : nativeW;
  const scale = Math.min(containerW / nativeW, containerH / nativeH, 1);
  return { w: Math.round(Math.max(1, nativeW * scale)), h: Math.round(Math.max(1, nativeH * scale)) };
}

const EditorCanvasInner = forwardRef<EditorCanvasHandle, Props>(
  function EditorCanvasInner({ state, onStateChange, onError, onRequestNewImage, toolName = "square" }, ref) {
    const { loadImage, clearImage } = useImageLoader();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const hasImage = state.image !== null;
    const renderScheduled = useRef(false);
    const [loading, setLoading] = useState(false);
    const renderState = useRef(state);
    renderState.current = state;
    const firstImageRef = useRef(true);

    const doRender = useCallback(() => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      const container = containerRef.current;
      const s = renderState.current;
      if (!ctx || !canvas || !s.image || !container) return;

      const padding = getComputedStyle(container);
      const cw = container.clientWidth - parseFloat(padding.paddingLeft) - parseFloat(padding.paddingRight);
      const ch = container.clientHeight - parseFloat(padding.paddingTop) - parseFloat(padding.paddingBottom);
      if (cw <= 0 || ch <= 0) return;

      const { w: dispW, h: dispH } = computeDisplaySize(
        s.targetWidth,
        s.targetHeight,
        s.image,
        cw,
        ch,
      );

      canvas.style.width = `${dispW}px`;
      canvas.style.height = `${dispH}px`;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const bufferW = Math.round(dispW * pixelRatio);
      const bufferH = Math.round(dispH * pixelRatio);
      if (canvas.width !== bufferW || canvas.height !== bufferH) {
        canvas.width = bufferW;
        canvas.height = bufferH;
      }

      try {
        renderToCanvas(ctx, canvas, s, bufferW, bufferH);
      } catch (e) {
        console.error("Canvas render error:", e);
      }
    }, []);

    const scheduleRender = useCallback(() => {
      if (renderScheduled.current) return;
      renderScheduled.current = true;
      requestAnimationFrame(() => {
        renderScheduled.current = false;
        doRender();
      });
    }, [doRender]);

    useLayoutEffect(() => {
      if (hasImage) {
        if (firstImageRef.current) {
          firstImageRef.current = false;
          doRender();
        }
      } else {
        firstImageRef.current = true;
      }
    }, [hasImage, doRender]);

    useEffect(() => {
      if (hasImage && !firstImageRef.current) {
        scheduleRender();
      }
    }, [hasImage, scheduleRender, state]);

    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;
      const ro = new ResizeObserver(() => {
        if (renderState.current.image) scheduleRender();
      });
      ro.observe(container);
      return () => ro.disconnect();
    }, [scheduleRender]);

    const exportToBlob = useCallback(
      async (mime: string, maxSize?: number): Promise<Blob | null> => {
        const s = renderState.current;
        const img = s.image;
        if (!img) return null;

        const { width: outW, height: outH } = getExportDimensions(s, maxSize);

        const offscreen = document.createElement("canvas");
        offscreen.width = outW;
        offscreen.height = outH;
        const ctx = offscreen.getContext("2d");
        if (!ctx) return null;

        renderToCanvas(ctx, offscreen, s, outW, outH);
        if (mime === "image/jpeg") {
          ctx.globalCompositeOperation = "destination-over";
          ctx.fillStyle = "#fff";
          ctx.fillRect(0, 0, outW, outH);
        }

        return canvasBlob(offscreen, mime);
      },
      [],
    );

    useImperativeHandle(ref, () => ({ exportToBlob }), [exportToBlob]);

    const handleFile = useCallback(
      (file: File) => {
        if (!isImageFile(file)) {
          onError("Choose an image file, such as PNG, JPEG or WebP.");
          return;
        }
        if (file.size > MAX_SIZE_MB * 1024 * 1024) {
          onError(`Choose an image under ${MAX_SIZE_MB} MB and try again.`);
          return;
        }
        setLoading(true);
        onError(null);
        loadImage(file, (img) => {
          setLoading(false);
          trackToolEvent("upload_accepted", toolName);
          onStateChange({ image: img });
        }, () => {
          setLoading(false);
          trackToolEvent("processing_error", toolName);
          onError("This image could not be opened. Choose another image and try again.");
        });
      },
      [onStateChange, onError, toolName, loadImage],
    );

    const handleReset = useCallback(() => {
      onError(null);
      if (onRequestNewImage) {
        onRequestNewImage();
        return;
      }
      clearImage();
      const s = renderState.current;
      if (s.image) {
        URL.revokeObjectURL(s.image.src);
      }
      onStateChange({ image: null });
    }, [onRequestNewImage, onStateChange, onError, clearImage]);

    return (
      <div
        ref={containerRef}
        className="editor-canvas-container relative flex h-full max-h-full min-h-0 w-full min-w-0 flex-1 items-center justify-center overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-stage)] p-3 will-change-transform sm:p-4"
      >
        {loading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[var(--bg-stage)]/90 backdrop-blur-sm">
            <div className="size-7 animate-spin rounded-full border-2 border-[var(--accent)] border-t-transparent" />
            <span className="text-sm font-medium text-[var(--text-secondary)]">Loading image…</span>
          </div>
        )}
        <canvas
          ref={canvasRef}
          className={`${hasImage ? "block" : "hidden"} max-h-full max-w-full object-contain shadow-[var(--shadow-md)] ${state.mode === "transparent" ? "transparency-grid" : ""}`}
        />
        {!hasImage && !loading && <DropZone onFile={handleFile} />}
        {hasImage && (
          <button
            type="button"
            onClick={handleReset}
            className="absolute right-3 top-3 z-20 inline-flex h-11 items-center border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-[13px] font-medium text-[var(--text-primary)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--hover)] md:h-9"
          >
            New Image
          </button>
        )}
      </div>
    );
  },
);

export const EditorCanvas = memo(EditorCanvasInner);
