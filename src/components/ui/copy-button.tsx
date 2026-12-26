"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CopyButton({
  text,
  copyCurrentUrl = false,
  label,
  copiedLabel,
  className,
}: {
  text?: string;
  copyCurrentUrl?: boolean;
  label: string;
  copiedLabel: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const value = copyCurrentUrl
      ? typeof window !== "undefined"
        ? window.location.href
        : ""
      : (text ?? "");
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable — silent graceful fallback
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={cn(
        "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-muted bg-paper px-4 font-sans text-sm font-semibold text-ink transition-[color,background-color,border-color] duration-200 hover:border-accent hover:text-accent",
        copied && "border-accent bg-accent text-paper hover:text-paper",
        className,
      )}
    >
      {copied ? (
        <>
          <Check aria-hidden className="size-4" strokeWidth={2} />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy aria-hidden className="size-4" strokeWidth={1.75} />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
