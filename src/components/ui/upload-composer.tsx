"use client";

import { useId, useRef, useState, type DragEvent, type KeyboardEvent, type RefObject } from "react";
import { ImageSquareIcon, UploadSimpleIcon } from "@phosphor-icons/react";

interface UploadComposerProps {
  onFiles: (files: FileList) => void;
  inputRef?: RefObject<HTMLInputElement | null>;
  accept?: string;
  multiple?: boolean;
  title?: string;
  hint?: string;
  buttonLabel?: string;
  className?: string;
  disabled?: boolean;
}

/**
 * Shared upload surface for the single-file and batch tools.
 * It follows the chat-composer look used by the square editor.
 */
export function UploadComposer({
  onFiles,
  inputRef,
  accept = "image/*",
  multiple = false,
  title = "Upload an image",
  hint = "Drop a file here or browse. PNG, JPG or WebP, up to 20 MB.",
  buttonLabel = "Choose image",
  className = "",
  disabled = false,
}: UploadComposerProps) {
  const fallbackId = useId();
  const internalRef = useRef<HTMLInputElement>(null);
  const ref = inputRef ?? internalRef;
  const [dragging, setDragging] = useState(false);

  const openPicker = () => {
    if (!disabled) ref.current?.click();
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    if (event.dataTransfer?.files?.length) onFiles(event.dataTransfer.files);
  };

  const handleChange = () => {
    const input = ref.current;
    if (input?.files?.length) onFiles(input.files);
    if (input) input.value = "";
  };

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
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      aria-label={buttonLabel}
      className={`upload-composer group flex w-full cursor-pointer items-center gap-3 px-3 py-2.5 text-left sm:px-4 ${dragging ? "is-dragging" : ""} ${disabled ? "cursor-not-allowed opacity-60" : ""} ${className}`}
      onKeyDown={handleKeyDown}
      onDragEnter={(event) => { event.preventDefault(); if (!disabled) setDragging(true); }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setDragging(false); }}
      onDrop={handleDrop}
      onClick={openPicker}
    >
      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)]">
        <ImageSquareIcon size={20} weight="bold" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold leading-snug text-[var(--text-primary)]">{title}</span>
        <span className="block text-xs leading-snug text-[var(--text-tertiary)] sm:text-[13px]">{hint}</span>
      </span>
      <span className="hidden h-11 shrink-0 items-center gap-2 bg-[var(--primary)] px-5 text-sm font-semibold text-[var(--primary-fg)] transition-colors group-hover:bg-[var(--primary-hover)] sm:inline-flex">
        <UploadSimpleIcon aria-hidden="true" size={16} weight="bold" />
        {buttonLabel}
      </span>
      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center bg-[var(--primary)] text-[var(--primary-fg)] transition-colors group-hover:bg-[var(--primary-hover)] sm:hidden">
        <UploadSimpleIcon size={18} weight="bold" />
      </span>
      <input
        ref={ref}
        id={fallbackId}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleChange}
      />
    </div>
  );
}
