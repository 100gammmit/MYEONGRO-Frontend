"use client";

import { useEffect, useRef, useState } from "react";

import type { DailyCardContent } from "@/domain/daily-card-free";
import { trackEvent } from "@/infrastructure/analytics-client";

import styles from "./daily-card-experience.module.css";

type ShareLink = { status: "loading" | "error" } | { status: "ready"; url: string };
type Feedback = "idle" | "copied" | "share-error" | "copy-error";

const SHARE_ERROR = "공유 링크를 만들지 못했어요. 잠시 뒤 다시 시도해 주세요.";
const COPIED_NOTE_MS = 3000;

async function fetchShareUrl(cardId: string, variantIndex: number, signal: AbortSignal): Promise<string> {
  const response = await fetch("/api/tarot/daily-card-shares", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ cardId, variantIndex }),
    signal,
  });
  const body: unknown = response.ok ? await response.json() : null;
  const path = (body as { path?: unknown } | null)?.path;
  if (typeof path !== "string" || !path.startsWith("/tarot/daily/")) throw new Error(SHARE_ERROR);
  return new URL(path, window.location.origin).href;
}

function isAbort(error: unknown): boolean {
  return error instanceof DOMException && error.name === "AbortError";
}

// Desktop browsers also offer a share sheet, but it rarely lists the messengers people paste links
// into there, so only touch-first devices get it; everywhere else the link is copied.
function prefersShareSheet(): boolean {
  return typeof navigator.share === "function" && window.matchMedia?.("(pointer: coarse)").matches === true;
}

interface DailyCardShareButtonProps {
  cardId: string;
  variantIndex: number;
  content: DailyCardContent;
}

export function DailyCardShareButton(props: DailyCardShareButtonProps) {
  return <ShareControls key={`${props.cardId}:${props.variantIndex}`} {...props} />;
}

function ShareControls({ cardId, variantIndex, content }: DailyCardShareButtonProps) {
  const [link, setLink] = useState<ShareLink>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [working, setWorking] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>("idle");
  const [showManualLink, setShowManualLink] = useState(false);
  const inFlight = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    async function prepareLink() {
      try {
        const url = await fetchShareUrl(cardId, variantIndex, controller.signal);
        if (!controller.signal.aborted) setLink({ status: "ready", url });
      } catch {
        if (!controller.signal.aborted) setLink({ status: "error" });
      }
    }
    void prepareLink();
    return () => controller.abort();
  }, [cardId, variantIndex, attempt]);

  useEffect(() => {
    if (feedback !== "copied") return;
    const timer = window.setTimeout(() => setFeedback("idle"), COPIED_NOTE_MS);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function shareLink(method: "share_sheet" | "copy_link", url: string) {
    if (inFlight.current) return;
    inFlight.current = true;
    setWorking(true);
    setFeedback("idle");
    try {
      // Call the browser API before awaiting anything, while the click is still active.
      if (method === "share_sheet") {
        await navigator.share({ title: `오늘의 카드: ${content.cardName}`, text: `오늘의 카드: ${content.cardName} · ${content.title}`, url });
      } else {
        await navigator.clipboard.writeText(url);
        setFeedback("copied");
      }
      trackEvent({ name: "share", params: { method, content_type: "daily_card" } });
    } catch (error) {
      if (method === "share_sheet" && isAbort(error)) return;
      setShowManualLink(true);
      setFeedback(method === "share_sheet" ? "share-error" : "copy-error");
    } finally {
      inFlight.current = false;
      setWorking(false);
    }
  }

  function activate() {
    if (link.status === "error") {
      setLink({ status: "loading" });
      setAttempt((value) => value + 1);
    } else if (link.status === "ready") {
      void shareLink(prefersShareSheet() ? "share_sheet" : "copy_link", link.url);
    }
  }

  const preparing = link.status === "loading";
  const buttonLabel = preparing ? "공유 링크 준비 중" : link.status === "error" ? "공유 링크 다시 불러오기" : "오늘의 카드 공유하기";

  return (
    <div className={styles.share}>
      <button className="primary-button full-button" aria-disabled={preparing || working || undefined} onClick={activate} type="button">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
        </svg>
        {buttonLabel}
      </button>
      <p className={styles.shareStatus} role="status">
        {preparing ? <span className="sr-only">공유 링크 준비 중</span> : null}
        {feedback === "copied" ? "링크를 복사했어요" : ""}
      </p>
      {link.status === "error" ? <p className="form-error" role="alert">{SHARE_ERROR}</p> : null}
      {feedback === "share-error" ? <p className="form-error" role="alert">공유창을 열지 못했어요. 링크를 복사해 공유할 수 있어요.</p> : null}
      {feedback === "copy-error" ? <p className="form-error" role="alert">자동으로 복사하지 못했어요. 아래 링크를 직접 복사해 주세요.</p> : null}
      {showManualLink && link.status === "ready" ? (
        <div className={styles.shareManual}>
          <button className="secondary-button full-button" aria-disabled={working || undefined} onClick={() => void shareLink("copy_link", link.url)} type="button">
            링크 복사
          </button>
          <label className="field">
            공유 링크
            <input type="text" value={link.url} readOnly onFocus={(event) => event.currentTarget.select()} />
          </label>
        </div>
      ) : null}
    </div>
  );
}
