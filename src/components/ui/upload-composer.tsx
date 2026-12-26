"use client";

import Image from "next/image";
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
  showSamples?: boolean;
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
  showSamples = false,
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

  const upload = (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      aria-label={buttonLabel}
      className={`upload-composer group flex w-full cursor-pointer items-center gap-3.5 px-4 py-4 text-left sm:px-5 ${dragging ? "is-dragging" : ""} ${disabled ? "cursor-not-allowed opacity-60" : ""} ${className}`}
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

  if (!showSamples) return upload;
  return (
    <div className="w-full">
      {upload}
      <SamplePhotos onFiles={onFiles} disabled={disabled} />
    </div>
  );
}

const photos = [
  ["Portrait", "portrait-source.webp"],
  ["Sneaker", "product-sneaker-source.webp"],
  ["Coffee", "lab/coffee.png"],
] as const;

function SamplePhotos({ onFiles, disabled }: Pick<UploadComposerProps, "onFiles" | "disabled">) {
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  async function openSample(name: string) {
    setLoading(true);
    setFailed(false);
    try {
      const response = await fetch(`/examples/${name}`);
      if (!response.ok) throw new Error();
      const blob = await response.blob();
      const selection = new DataTransfer();
      selection.items.add(new File([blob], name.split("/").pop()!, { type: blob.type }));
      onFiles(selection.files);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto mt-5 max-w-[380px] text-center">
      <p className="mb-3 text-sm text-[var(--text-secondary)]" role="status">
        {failed ? "Could not load the sample. Try again." : loading ? "Opening photo…" : "Or try a sample photo"}
      </p>
      <div className="grid grid-cols-3 gap-3">
        {photos.map(([label, name]) => (
          <button key={name} type="button" disabled={disabled || loading} onClick={() => openSample(name)}
            className="group text-[13px] font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)] disabled:opacity-60">
            <Image src={`/examples/${name}`} alt="" width={240} height={180}
              className="mb-1.5 aspect-[4/3] w-full border border-[var(--border-subtle)] object-cover group-hover:border-[var(--accent)]" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
