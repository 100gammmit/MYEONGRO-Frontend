"use client";

import { useEffect } from "react";

import { useReadingCredits } from "./reading-credit-provider";

// The login screen's one line on what logging in gives: the daily free credits, read from the public
// price list so the number follows the server setting, then the saved records. Until the list
// arrives (or if it cannot be read) the credits are named without the number; with no daily grant
// only the records are mentioned.
export function LoginBenefitLead() {
  const { pricing, requestPricing } = useReadingCredits();

  useEffect(() => {
    requestPricing();
  }, [requestPricing]);

  const grant = pricing?.dailyFreeGrant ?? null;

  return (
    <p className="flow-lead">
      {grant === 0
        ? "로그인하면 리딩이 기록에 남아 다른 기기에서도 이어서 볼 수 있어요."
        : `로그인하면 AI 리딩에 쓰는 크레딧을 매일 ${grant === null ? "" : `${grant}개 `}무료로 받고, 리딩은 기록에 남아 다른 기기에서도 이어서 볼 수 있어요.`}
    </p>
  );
}
