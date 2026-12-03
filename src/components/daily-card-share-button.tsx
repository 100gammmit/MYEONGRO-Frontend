"use client";

import { useEffect, useState } from "react";

import type { DailyCardContent } from "@/domain/daily-card-free";
import { trackEvent } from "@/infrastructure/analytics-client";

import styles from "./daily-card-experience.module.css";
import { ShareFailure, ShareIcon, ShareManualLink, linkShareStyles } from "./link-share-parts";
import { useLinkShare } from "./use-link-share";

type ShareLink = { status: "loading" | "error" } | { status: "ready"; url: string };

const SHARE_ERROR = "공유 링크를 만들지 못했어요. 잠시 뒤 다시 시도해 주세요.";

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
  const { share, copy, working, feedback, showManualLink } = useLinkShare({
    title: `오늘의 카드: ${content.cardName}`,
    text: `오늘의 카드: ${content.cardName} · ${content.title}`,
    onShared: (method) => trackEvent({ name: "share", params: { method, content_type: "daily_card" } }),
  });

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

  function activate() {
    if (link.status === "error") {
      setLink({ status: "loading" });
      setAttempt((value) => value + 1);
    } else if (link.status === "ready") {
      void share(link.url);
    }
  }

  const preparing = link.status === "loading";
  const buttonLabel = preparing ? "공유 링크 준비 중" : link.status === "error" ? "공유 링크 다시 불러오기" : "오늘의 카드 공유하기";

  return (
    <div className={`${linkShareStyles.share} ${styles.share}`}>
      <button className="primary-button full-button" aria-disabled={preparing || working || undefined} onClick={activate} type="button">
        <ShareIcon />
        {buttonLabel}
      </button>
      <p className={linkShareStyles.shareStatus} role="status">
        {preparing ? <span className="sr-only">공유 링크 준비 중</span> : null}
        {feedback === "copied" ? "링크를 복사했어요" : ""}
      </p>
      {link.status === "error" ? <p className="form-error" role="alert">{SHARE_ERROR}</p> : null}
      <ShareFailure feedback={feedback} />
      {showManualLink && link.status === "ready" ? (
        <ShareManualLink url={link.url} working={working} onCopy={() => void copy(link.url)} />
      ) : null}
    </div>
  );
}
