"use client";

import type { ZodiacSlug } from "@/domain/zodiac-fortune/slugs";
import { trackEvent } from "@/infrastructure/analytics-client";

import { ShareFailure, ShareIcon, ShareManualLink, linkShareStyles } from "../link-share-parts";
import { useLinkShare } from "../use-link-share";
import styles from "./zodiac.module.css";

interface ZodiacShareButtonProps {
  slug: ZodiacSlug;
  name: string;
  year: number;
  summary: string;
}

/** The sign's page address, tagged so visits from shared links show up as their own campaign. */
export function zodiacShareUrl(origin: string, slug: ZodiacSlug, year: number): string {
  const url = new URL(`/zodiac/${slug}`, origin);
  url.search = new URLSearchParams({
    utm_source: "share",
    utm_medium: "zodiac",
    utm_campaign: `${year}_zodiac`,
    utm_content: slug,
  }).toString();
  return url.href;
}

export function ZodiacShareButton({ slug, name, year, summary }: ZodiacShareButtonProps) {
  const title = `${year} ${name} 신년운세`;
  const { share, copy, working, feedback, showManualLink } = useLinkShare({
    title,
    text: `${title}: ${summary}`,
    onShared: (method) => trackEvent({ name: "share", params: { method, content_type: "zodiac_fortune", zodiac_sign: slug } }),
  });
  // Read at click time: the page is pre-rendered, so the origin is only known in the browser.
  const linkUrl = () => zodiacShareUrl(window.location.origin, slug, year);

  return (
    <div className={`${linkShareStyles.share} ${styles.share}`}>
      <button className="secondary-button full-button" aria-disabled={working || undefined} onClick={() => void share(linkUrl())} type="button">
        <ShareIcon />
        {name} 운세 공유하기
      </button>
      <p className={linkShareStyles.shareStatus} role="status">
        {feedback === "copied" ? "링크를 복사했어요" : ""}
      </p>
      <ShareFailure feedback={feedback} />
      {showManualLink ? <ShareManualLink url={linkUrl()} working={working} onCopy={() => void copy(linkUrl())} /> : null}
    </div>
  );
}
