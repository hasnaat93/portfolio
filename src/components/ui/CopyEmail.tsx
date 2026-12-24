"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "./icons";

/** The address as a mail link, with a button that copies it for people who don't use a desktop mail app. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard access can be blocked. The address is still visible and selectable beside the button.
    }
  };

  return (
    <span className="inline-flex items-center gap-1">
      <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center transition-colors duration-300 hover:text-volt">
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className="grid size-11 place-items-center rounded-full text-haze transition-colors duration-300 hover:bg-plate-high/70 hover:text-frost"
      >
        {copied ? <Check className="text-glace" /> : <Copy />}
      </button>
      <span role="status" className="text-glace">
        {copied && "Copied"}
      </span>
    </span>
  );
}
