"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon, CopyIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react";
import { PlatformIcon } from "@/components/platform-icon";

const supportEmail = ["support", "squarepic.io"].join("@");

export function ContactForm() {
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const fieldClass = "w-full min-h-11 rounded-md border border-[var(--border-strong)] bg-black/20 px-3 py-2 text-base text-[var(--text-primary)]";

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get("subject") || "").trim();
    const body = String(data.get("message") || "").trim();
    if (!subject || !body) {
      setMessage("Enter a subject and a message before opening your email draft.");
      return;
    }
    window.location.href = `mailto:${supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMessage("Email draft requested. Review it in your email app. If no app opens, you can copy the support email address below.");
  }

  async function copySupportEmail() {
    try {
      await navigator.clipboard.writeText(supportEmail);
      setCopied(true);
      setMessage("Support email address copied.");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setMessage(`Support email address: ${supportEmail}`);
    }
  }

  return (
    <form onSubmit={openDraft} aria-label="Contact SquarePic support" className="space-y-4">
      <p className="text-base text-[var(--text-secondary)]">Describe your question below. Your email app opens the draft for you to review and send.</p>
      <div>
        <label htmlFor="contact-subject" className="block text-base font-semibold mb-1">Subject</label>
        <input id="contact-subject" name="subject" required maxLength={150} className={fieldClass} placeholder="Question about an image tool" />
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-base font-semibold mb-1">Message</label>
        <textarea id="contact-message" name="message" required maxLength={5000} rows={5} className={fieldClass} placeholder="Include the tool, browser and what happened. Please do not include private photos or passwords." />
      </div>
      <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[var(--primary)] px-4 py-2 text-base font-bold text-[var(--primary-fg)] hover:brightness-110">
        <EnvelopeSimpleIcon size={18} aria-hidden="true" />
        Open email draft
      </button>
      <p role="status" className="text-sm text-[var(--text-secondary)]">{message}</p>
      <div className="text-base text-[var(--text-secondary)]">
        <p>No email app configured?</p>
        <div className="flex flex-wrap gap-x-5">
          <button type="button" onClick={copySupportEmail} className="inline-flex min-h-11 items-center gap-1.5 text-[var(--accent)] underline">
            {copied ? <CheckIcon size={16} weight="bold" aria-hidden="true" /> : <CopyIcon size={16} aria-hidden="true" />}
            {copied ? "Copied email address" : "Copy support email address"}
          </button>
          <a href="https://github.com/Sevenonelabs/square_pic/issues" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-[var(--accent)] underline">
            <PlatformIcon platform="github" className="size-4 shrink-0" />
            Ask for help on GitHub
          </a>
        </div>
        <p>GitHub issues are public.</p>
      </div>
    </form>
  );
}
