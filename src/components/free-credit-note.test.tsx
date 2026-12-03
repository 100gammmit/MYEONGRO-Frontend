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

import { FreeCreditNote } from "./free-credit-note";

const costs = {
  tarot: { mind_three_card: 3, relationship_three_card: 3, choice_five_card: 4 },
  saju: 4,
};

describe("FreeCreditNote", () => {
  beforeEach(() => {
    credits.pricing = null;
    credits.requestPricing.mockClear();
  });

  it("names the daily grant from the public price list", () => {
    credits.pricing = { dailyFreeGrant: 10, costs };
    render(<FreeCreditNote />);

    expect(credits.requestPricing).toHaveBeenCalled();
    expect(screen.getByText("로그인하면 AI 리딩에 쓰는 크레딧을 매일 10개 무료로 받아요")).toBeInTheDocument();
  });

  it("keeps the offer without a number until the price list is known", () => {
    render(<FreeCreditNote />);

    expect(screen.getByText("로그인하면 AI 리딩에 쓰는 크레딧을 매일 무료로 받아요")).toBeInTheDocument();
  });

  it("says nothing when there is no daily grant", () => {
    credits.pricing = { dailyFreeGrant: 0, costs };
    const { container } = render(<FreeCreditNote />);

    expect(container).toBeEmptyDOMElement();
  });
});
