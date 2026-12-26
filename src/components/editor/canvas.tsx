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
import { getExportDimensions, imagePlacement, renderToCanvas, type EditorState } from "@/lib/editor-renderer";
import { DropZone } from "./drop-zone";

interface Props {
  state: EditorState;
  onStateChange: (update: Partial<EditorState>) => void;
  onError: (message: string | null) => void;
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
  function EditorCanvasInner({ state, onStateChange, onError, toolName = "square" }, ref) {
    const { loadImage } = useImageLoader();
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

    const pointers = useRef(new Map<number, { x: number; y: number }>());
    function gesture() {
      const [a, b = a] = pointers.current.values();
      return {
        x: (a.x + b.x) / 2,
        y: (a.y + b.y) / 2,
        span: Math.hypot(a.x - b.x, a.y - b.y),
      };
    }

    function move(event: React.PointerEvent<HTMLCanvasElement>) {
      if (!pointers.current.has(event.pointerId)) return;
      const before = gesture();
      pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
      const after = gesture();
      const rect = event.currentTarget.getBoundingClientRect();
      const current = renderState.current;
      const placement = imagePlacement(current, rect.width, rect.height);
      const min = current.mode === "crop" ? 100 : 50;
      const zoom = Math.max(min, current.imageScale);
      const imageScale = before.span > 1
        ? Math.max(min, Math.min(200, zoom * after.span / before.span)) : zoom;
      // Keep the image point beneath the pinch midpoint fixed while scaling.
      const shift = (offset: number, start: number, end: number, length: number) =>
        end / length - 0.5 - (start / length - 0.5 - offset) * imageScale / zoom;
      const offsetX = shift(placement.offsetX, before.x - rect.left, after.x - rect.left, rect.width);
      const offsetY = shift(placement.offsetY, before.y - rect.top, after.y - rect.top, rect.height);
      const next = imagePlacement({ ...current, imageScale, offsetX, offsetY }, rect.width, rect.height);
      const update = { imageScale, offsetX: next.offsetX, offsetY: next.offsetY };
      renderState.current = { ...current, ...update };
      onStateChange(update);
    }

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
          aria-label="Image preview. Drag to position or pinch to zoom."
          onPointerDown={event => {
            if (event.button !== 0 || pointers.current.size >= 2) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
          }}
          onPointerMove={move}
          onLostPointerCapture={event => pointers.current.delete(event.pointerId)}
          className={`${hasImage ? "block" : "hidden"} touch-none cursor-grab active:cursor-grabbing max-h-full max-w-full object-contain shadow-[var(--shadow-md)] ${state.mode === "transparent" ? "transparency-grid" : ""}`}
        />
        {!hasImage && !loading && <DropZone onFile={handleFile} />}
      </div>
    );
  },
);

export const EditorCanvas = memo(EditorCanvasInner);
