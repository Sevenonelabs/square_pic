"use client";

import { useRef, useId, useState, type DragEvent, type KeyboardEvent } from "react";
import { ImageSquareIcon, UploadSimpleIcon } from "@phosphor-icons/react";

interface Props {
  onFile: (file: File) => void;
  compact?: boolean;
}

export function DropZone({ onFile, compact }: Props) {
  const uploadId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer?.files[0];
    if (file) onFile(file);
  };

  const handleChange = () => {
    const file = inputRef.current?.files?.[0];
    if (file) onFile(file);
    if (inputRef.current) inputRef.current.value = "";
  };

  const openPicker = () => inputRef.current?.click();
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPicker();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Upload your image"
      className={`upload-composer group flex w-full cursor-pointer items-center gap-3.5 text-left ${compact ? "px-4 py-3.5 sm:px-5 sm:py-4" : "px-4 py-4 sm:px-5"} ${dragging ? "is-dragging" : ""}`}
      onKeyDown={handleKeyDown}
      onDragEnter={(e) => { e.preventDefault(); setDragging(true); }}
      onDragOver={(e) => e.preventDefault()}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false); }}
      onDrop={handleDrop}
      onClick={openPicker}
    >
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 place-items-center border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)]"
      >
        <ImageSquareIcon size={20} weight="bold" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block font-semibold leading-snug text-[var(--text-primary)] ${compact ? "text-[15px]" : "text-base"}`}>
          Upload an image
        </span>
        <span className={`block leading-snug text-[var(--text-tertiary)] ${compact ? "text-xs sm:text-[13px]" : "text-[13px] sm:text-sm"}`}>
          <span className="upload-hint-drag">Drop a file here or click to browse. PNG, JPG or WebP, up to 20 MB.</span>
          <span className="upload-hint-touch">Tap to choose a photo. PNG, JPG or WebP, up to 20 MB.</span>
        </span>
      </span>
      <span className="hidden h-11 shrink-0 items-center gap-2 bg-[var(--primary)] px-5 text-sm font-semibold text-[var(--primary-fg)] transition-colors group-hover:bg-[var(--primary-hover)] sm:inline-flex">
        <UploadSimpleIcon aria-hidden="true" size={16} weight="bold" />
        Choose image
      </span>
      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center bg-[var(--primary)] text-[var(--primary-fg)] transition-colors group-hover:bg-[var(--primary-hover)] sm:hidden">
        <UploadSimpleIcon size={18} weight="bold" />
      </span>
      <input
        ref={inputRef}
        id={uploadId}
        aria-label="Upload your image"
        onChange={handleChange}
        type="file"
        hidden
        accept="image/*"
      />
    </div>
  );
}
