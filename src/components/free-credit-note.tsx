"use client";

import { useEffect } from "react";

import { useReadingCredits } from "./reading-credit-provider";

// What logging in gives a guest, read from the public price list so the number follows the server
// setting. Until the list arrives (or if it cannot be read) the line is shown without the number;
// a grant of zero means there is nothing to offer, so the line is left out.
export function FreeCreditNote() {
  const { pricing, requestPricing } = useReadingCredits();

  useEffect(() => {
    requestPricing();
  }, [requestPricing]);

  const grant = pricing?.dailyFreeGrant ?? null;
  if (grant === 0) return null;

  return (
    <p className="auth-credit-note">
      {grant === null
        ? "로그인하면 AI 리딩에 쓰는 크레딧을 매일 무료로 받아요"
        : `로그인하면 AI 리딩에 쓰는 크레딧을 매일 ${grant}개 무료로 받아요`}
    </p>
  );
}
