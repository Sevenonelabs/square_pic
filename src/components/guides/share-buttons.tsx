"use client";

import { useState } from "react";
import { CheckIcon, LinkSimpleIcon, ShareNetworkIcon } from "@phosphor-icons/react";
import { PlatformIcon } from "@/components/platform-icon";
import { SITE_URL } from "@/lib/constants";

export function ShareButtons({ path, title }: { path: string; title: string }) {
  const url = `${SITE_URL}${path}`;
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  const links = [
    { key: "twitter", label: "X", href: `https://twitter.com/intent/tweet?text=${text}&url=${encodedUrl}` },
    { key: "facebook", label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { key: "linkedin", label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { key: "whatsapp", label: "WhatsApp", href: `https://wa.me/?text=${text}%20${encodedUrl}` },
  ];
  const control = "inline-flex min-h-9 items-center justify-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-[13px] font-medium text-[var(--text-secondary)] no-underline transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]";

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setMessage("Page link copied.");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setMessage("Copy this page link from the field below.");
    }
  }

  async function share() {
    if (typeof navigator.share !== "function") {
      setMessage("Choose a social link or copy the page link.");
      return;
    }
    try {
      await navigator.share({ title, url });
      setMessage("Page shared.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setMessage("Sharing is unavailable. Choose a social link or copy the page link.");
    }
  }

  return (
    <div aria-label="Share this page" className="flex flex-wrap items-center gap-2">
      <span className="mr-1 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-tertiary)]">
        <ShareNetworkIcon aria-hidden="true" size={14} />
        Share this page
      </span>
      {links.map(({ key, label, href }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={control}>
          <PlatformIcon platform={key} className="size-3.5 shrink-0" />
          Share on {label}
        </a>
      ))}
      <button type="button" onClick={copyLink} className={control}>
        {copied ? (
          <CheckIcon aria-hidden="true" size={14} weight="bold" className="text-[var(--accent)]" />
        ) : (
          <LinkSimpleIcon aria-hidden="true" size={14} />
        )}
        {copied ? "Copied" : "Copy page link"}
      </button>
      <button type="button" onClick={share} className={control}>
        <ShareNetworkIcon aria-hidden="true" size={14} />
        More sharing options
      </button>
      <span role="status" className="basis-full min-h-6 text-[13px] text-[var(--text-tertiary)]">{message}</span>
      {message.startsWith("Copy this") && <input aria-label="Page link to copy" value={url} readOnly onFocus={(event) => event.currentTarget.select()} className="basis-full min-h-11 rounded-xl border border-[var(--border)] bg-[var(--bg-sunken)] px-3 text-base text-[var(--text-primary)]" />}
    </div>
  );
}
