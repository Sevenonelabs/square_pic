"use client";

import { useRef, useId, type DragEvent } from "react";

interface Props {
  onFile: (file: File) => void;
  compact?: boolean;
}

export function DropZone({ onFile, compact }: Props) {
  const uploadId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer?.files[0];
    if (file) onFile(file);
  };

  const handleChange = () => {
    const file = inputRef.current?.files?.[0];
    if (file) onFile(file);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div
      className={`w-full ${compact ? "max-w-[280px] py-1.5 px-3" : "max-w-[380px] py-3.5 px-4"} mx-auto flex flex-col items-center justify-center gap-1.5 cursor-pointer bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),rgba(255,255,255,0.015))] border-2 border-dashed border-white/15 rounded-xl transition-all duration-300 hover:border-[var(--accent)]/70 hover:bg-[var(--accent)]/[0.03] hover:shadow-[0_0_24px_rgba(0,0,0,0.5)] group`}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <div className="flex flex-col items-center justify-center gap-1 cursor-pointer w-full">
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}
          className={`inline-flex items-center ${compact ? "min-h-7 sm:min-h-8 px-3.5 py-1 text-xs" : "min-h-8 sm:min-h-9 px-4 py-1.5 text-xs sm:text-sm"} gap-1.5 bg-[var(--accent)] text-black font-black tracking-wide uppercase rounded-md cursor-pointer transition-all duration-200 hover:brightness-110 active:scale-95 shadow-[0_2px_12px_var(--accent-glow)]`}
        >
          <svg aria-hidden="true" className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
          Upload Image
        </button>
        <div className="flex items-center justify-center gap-1 text-[0.68rem] text-[#8d9aaa] font-medium leading-none">
          <span>drop photo or browse</span>
          <span className="opacity-40">•</span>
          <span>up to 20MB</span>
        </div>
      </div>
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
