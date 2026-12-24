"use client";

import { useId, useRef, useState, type DragEvent, type KeyboardEvent, type RefObject } from "react";
import { PlusIcon, UploadSimpleIcon } from "@phosphor-icons/react";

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
  hint = "Drop a file here or browse · PNG, JPG, WebP · up to 30 MB",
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
      <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--accent-soft)] text-[var(--text-secondary)] ring-1 ring-inset ring-[var(--border-subtle)] transition-colors group-hover:bg-[var(--hover-strong)] group-hover:text-[var(--text-primary)]">
        <PlusIcon size={18} weight="bold" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-medium leading-snug text-[var(--text-primary)]">{title}</span>
        <span className="block truncate text-xs text-[var(--text-tertiary)] sm:text-[13px]">{hint}</span>
      </span>
      <span className="hidden h-10 shrink-0 items-center gap-1.5 rounded-full bg-[var(--primary)] px-4 text-sm font-medium text-[var(--primary-fg)] transition-colors group-hover:bg-[var(--primary-hover)] sm:inline-flex">
        <UploadSimpleIcon aria-hidden="true" size={16} weight="bold" />
        {buttonLabel}
      </span>
      <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--primary)] text-[var(--primary-fg)] sm:hidden">
        <UploadSimpleIcon size={17} weight="bold" />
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
