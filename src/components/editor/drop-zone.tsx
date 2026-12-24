"use client";

import { useRef, useId, useState, type DragEvent, type KeyboardEvent } from "react";
import { PlusIcon, UploadSimpleIcon } from "@phosphor-icons/react";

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
      className={`upload-composer group flex w-full cursor-pointer items-center gap-3 text-left ${compact ? "px-3 py-2.5 sm:px-4 sm:py-3" : "px-4 py-3.5"} ${dragging ? "is-dragging" : ""}`}
      onKeyDown={handleKeyDown}
      onDragEnter={(e) => { e.preventDefault(); setDragging(true); }}
      onDragOver={(e) => e.preventDefault()}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false); }}
      onDrop={handleDrop}
      onClick={openPicker}
    >
      <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--accent-soft)] text-[var(--text-secondary)] ring-1 ring-inset ring-[var(--border-subtle)] transition-colors group-hover:bg-[var(--hover-strong)] group-hover:text-[var(--text-primary)]">
        <PlusIcon size={18} weight="bold" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block font-medium leading-snug text-[var(--text-primary)] ${compact ? "text-[15px]" : "text-base"}`}>
          Upload an image
        </span>
        <span className={`block truncate text-[var(--text-tertiary)] ${compact ? "text-xs" : "text-sm"}`}>
          Drop a file here or browse · PNG, JPG, WebP · up to 20 MB
        </span>
      </span>
      <span className="hidden h-10 shrink-0 items-center gap-1.5 rounded-full bg-[var(--primary)] px-4 text-sm font-medium text-[var(--primary-fg)] transition-colors group-hover:bg-[var(--primary-hover)] sm:inline-flex">
        <UploadSimpleIcon aria-hidden="true" size={16} weight="bold" />
        Choose image
      </span>
      <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--primary)] text-[var(--primary-fg)] sm:hidden">
        <UploadSimpleIcon size={17} weight="bold" />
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
