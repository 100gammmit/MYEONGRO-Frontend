"use client";

import { useEffect, useRef, useState } from "react";

import type { ShareMethod } from "@/infrastructure/analytics-client";

export type ShareFeedback = "idle" | "copied" | "share-error" | "copy-error";

const COPIED_NOTE_MS = 3000;

function isAbort(error: unknown): boolean {
  return error instanceof DOMException && error.name === "AbortError";
}

// Desktop browsers also offer a share sheet, but it rarely lists the messengers people paste links
// into there, so only touch-first devices get it; everywhere else the link is copied.
function prefersShareSheet(): boolean {
  return typeof navigator.share === "function" && window.matchMedia?.("(pointer: coarse)").matches === true;
}

interface LinkShareOptions {
  /** Title and text handed to the share sheet with the link. */
  title: string;
  text: string;
  /** Runs once the sheet finished or the link was copied. */
  onShared: (method: ShareMethod) => void;
}

/**
 * Shares a link through the phone's share sheet or copies it, and keeps the note that follows:
 * "copied" for a few seconds, or an error that reveals a manual copy fallback.
 */
export function useLinkShare({ title, text, onShared }: LinkShareOptions) {
  const [working, setWorking] = useState(false);
  const [feedback, setFeedback] = useState<ShareFeedback>("idle");
  const [showManualLink, setShowManualLink] = useState(false);
  const inFlight = useRef(false);

  useEffect(() => {
    if (feedback !== "copied") return;
    const timer = window.setTimeout(() => setFeedback("idle"), COPIED_NOTE_MS);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function run(method: ShareMethod, url: string) {
    if (inFlight.current) return;
    inFlight.current = true;
    setWorking(true);
    setFeedback("idle");
    try {
      // Call the browser API before awaiting anything, while the click is still active.
      if (method === "share_sheet") {
        await navigator.share({ title, text, url });
      } else {
        await navigator.clipboard.writeText(url);
        setFeedback("copied");
      }
      onShared(method);
    } catch (error) {
      if (method === "share_sheet" && isAbort(error)) return;
      setShowManualLink(true);
      setFeedback(method === "share_sheet" ? "share-error" : "copy-error");
    } finally {
      inFlight.current = false;
      setWorking(false);
    }
  }

  return {
    /** Opens the share sheet on a touch device and copies the link elsewhere. */
    share: (url: string) => run(prefersShareSheet() ? "share_sheet" : "copy_link", url),
    copy: (url: string) => run("copy_link", url),
    working,
    feedback,
    showManualLink,
  };
}
