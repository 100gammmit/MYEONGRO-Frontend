import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { ReadingCreditPricing } from "@/domain/reading-credit";

const credits = vi.hoisted(() => ({
  pricing: null as ReadingCreditPricing | null,
  requestPricing: vi.fn(),
}));

vi.mock("./reading-credit-provider", () => ({
  useReadingCredits: () => credits,
}));

import { LoginBenefitLead } from "./login-benefit-lead";

const costs = {
  tarot: { mind_three_card: 3, relationship_three_card: 3, choice_five_card: 4 },
  saju: 4,
};

describe("LoginBenefitLead", () => {
  beforeEach(() => {
    credits.pricing = null;
    credits.requestPricing.mockClear();
  });

  it("names the daily grant from the public price list, then the saved records", () => {
    credits.pricing = { dailyFreeGrant: 10, costs };
    render(<LoginBenefitLead />);

    expect(credits.requestPricing).toHaveBeenCalled();
    expect(screen.getByText(
      "로그인하면 AI 리딩에 쓰는 크레딧을 매일 10개 무료로 받고, 리딩은 기록에 남아 다른 기기에서도 이어서 볼 수 있어요.",
    )).toBeInTheDocument();
  });

  it("names the credits without a number until the price list is known", () => {
    render(<LoginBenefitLead />);

    expect(screen.getByText(
      "로그인하면 AI 리딩에 쓰는 크레딧을 매일 무료로 받고, 리딩은 기록에 남아 다른 기기에서도 이어서 볼 수 있어요.",
    )).toBeInTheDocument();
  });

  it("mentions only the saved records when there is no daily grant", () => {
    credits.pricing = { dailyFreeGrant: 0, costs };
    render(<LoginBenefitLead />);

    expect(screen.getByText("로그인하면 리딩이 기록에 남아 다른 기기에서도 이어서 볼 수 있어요.")).toBeInTheDocument();
    expect(screen.queryByText(/크레딧/)).not.toBeInTheDocument();
  });
});
