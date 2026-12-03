import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { vi } from "vitest";

import { MAJOR_ARCANA, TAROT_SPREADS } from "@/domain/tarot";

import { TarotReadingResult } from "./tarot-reading-result";
import { AI_GENERATED_NOTICE } from "./ai-generated-notice";

function revealAll(count: number) {
  for (let index = 0; index < count; index += 1) {
    fireEvent.click(screen.getByRole("button", { name: "이 카드 공개" }));
  }
}

function standardResult(spreadType: "mind_three_card" | "choice_five_card") {
  return {
    readingMode: "standard" as const,
    questionRedirected: false,
    title: "오늘의 리딩",
    summary: "오늘의 흐름을 확인했어요.",
    sections: TAROT_SPREADS[spreadType].positions.map((position) => ({
      position: position.id,
      heading: `${position.label} 해석`,
      body: "천천히 살펴보세요.",
    })),
    disclaimer: "자기 성찰을 위한 참고 정보입니다.",
  };
}

describe("TarotReadingResult", () => {
  it("opens with the title and summary above the cards, which are then turned one by one", () => {
    render(
      <TarotReadingResult
        cardIds={MAJOR_ARCANA.slice(0, 3).map((card) => card.id)}
        result={standardResult("mind_three_card")}
        spreadType="mind_three_card"
      />,
    );

    expect(screen.getByRole("heading", { level: 1, name: "오늘의 리딩" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "리딩 요약" })).toHaveTextContent("오늘의 흐름을 확인했어요.");
    expect(screen.getByText("자기 성찰을 위한 참고 정보입니다.")).toBeInTheDocument();
    expect(screen.getAllByText("아직 공개하지 않은 카드예요.")).toHaveLength(3);
    expect(screen.getAllByRole("button", { name: "이 카드 공개" })).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: "이 카드 공개" }));
    // The button leaves with its click; focus lands on the interpretation it opened.
    expect(document.activeElement?.tagName).toBe("H3");
    revealAll(2);

    expect(screen.queryByText("아직 공개하지 않은 카드예요.")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "이 카드 공개" })).not.toBeInTheDocument();
  });

  it("splits a choice reading into its criteria and the two options side by side", () => {
    render(
      <TarotReadingResult
        cardIds={MAJOR_ARCANA.slice(0, 5).map((card) => card.id)}
        record={{ backHref: "/records", backLabel: "내 기록", dateLabel: "2026. 11. 11." }}
        result={standardResult("choice_five_card")}
        spreadType="choice_five_card"
      />,
    );

    const criteria = screen.getByRole("region", { name: "선택의 기준" });
    const compare = screen.getByRole("region", { name: "두 선택 비교" });
    expect(criteria.querySelectorAll("li")).toHaveLength(3);
    expect(compare.querySelectorAll("li")).toHaveLength(2);
    expect(compare).toHaveTextContent("선택 A");
    expect(compare).toHaveTextContent("선택 B");
  });

  it("reveals the persisted result and links a new reading to the tarot entry route", () => {
    const definition = TAROT_SPREADS.mind_three_card;
    render(
      <TarotReadingResult
        cardIds={MAJOR_ARCANA.slice(0, 3).map((card) => card.id)}
        result={{
          readingMode: "standard",
          questionRedirected: false,
          title: "오늘의 리딩",
          summary: "오늘의 흐름을 확인했어요.",
          sections: definition.positions.map((position) => ({
            position: position.id,
            heading: "마음의 흐름",
            body: "천천히 살펴보세요.",
          })),
          disclaimer: "자기 성찰을 위한 참고 정보입니다.",
        }}
        spreadType="mind_three_card"
      />,
    );

    revealAll(3);

    expect(screen.getByRole("heading", { level: 1, name: "오늘의 리딩" })).toBeInTheDocument();
    expect(screen.getByText("오늘의 흐름을 확인했어요.")).toBeInTheDocument();
    expect(screen.queryByText("오늘부터 시도할 작은 행동")).not.toBeInTheDocument();
    // Each card's reading sits under the "카드별 해석" section heading.
    expect(screen.getByRole("heading", { level: 2, name: "카드별 해석" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3, name: "마음의 흐름" })).toHaveLength(3);
    expect(screen.getByLabelText("생성형 AI 사용 안내")).toHaveTextContent(AI_GENERATED_NOTICE);
    expect(screen.getByRole("link", { name: "새로운 리딩 시작" }))
      .toHaveAttribute("href", "/tarot");
    expect(screen.getByRole("link", { name: "내 기록 보기" }))
      .toHaveAttribute("href", "/records");
    expect(screen.getByRole("link", { name: /AI 사주 리딩 보기/ })).toHaveAttribute("href", "/saju");
  });

  it("turns each revealed card from its back to the illustrated front, then names it", async () => {
    const definition = TAROT_SPREADS.mind_three_card;
    const { container } = render(
      <TarotReadingResult
        cardIds={MAJOR_ARCANA.slice(0, 3).map((card) => card.id)}
        result={{
          readingMode: "standard",
          questionRedirected: false,
          title: "오늘의 리딩",
          summary: "오늘의 흐름을 확인했어요.",
          sections: definition.positions.map((position) => ({
            position: position.id,
            heading: "마음의 흐름",
            body: "천천히 살펴보세요.",
          })),
          disclaimer: "자기 성찰을 위한 참고 정보입니다.",
        }}
        spreadType="mind_three_card"
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "이 카드 공개" }));

    const card = screen.getByLabelText(`${definition.positions[0].label}: ${MAJOR_ARCANA[0].name}`);
    expect(card.querySelector(".card-flip-back")).toHaveAttribute("aria-hidden", "true");
    expect(card.querySelector(".card-flip-front img"))
      .toHaveAttribute("src", "/images/tarot/major-arcana/major-00-fool-480.webp");
    const caption = card.querySelector(".tarot-card-caption");
    expect(caption).toHaveTextContent(`0 · ${MAJOR_ARCANA[0].name}`);
    expect(caption).not.toHaveClass("shown");
    await waitFor(() => expect(container.querySelector(".card-flip-inner")).toHaveClass("flipped"));
    expect(caption).toHaveClass("shown");
  });

  it("requests every drawn front before the first card is revealed", () => {
    const definition = TAROT_SPREADS.mind_three_card;
    const cards = MAJOR_ARCANA.slice(10, 13);
    const requested: string[] = [];
    const srcSetter = vi.spyOn(HTMLImageElement.prototype, "src", "set")
      .mockImplementation(function (value: string) {
        requested.push(value);
      });
    render(
      <TarotReadingResult
        cardIds={cards.map((card) => card.id)}
        result={{
          readingMode: "standard",
          questionRedirected: false,
          title: "오늘의 리딩",
          summary: "오늘의 흐름을 확인했어요.",
          sections: definition.positions.map((position) => ({
            position: position.id,
            heading: "마음의 흐름",
            body: "천천히 살펴보세요.",
          })),
          disclaimer: "자기 성찰을 위한 참고 정보입니다.",
        }}
        spreadType="mind_three_card"
      />,
    );

    expect(screen.getByRole("button", { name: "이 카드 공개" })).toBeInTheDocument();
    expect(document.querySelectorAll(".card-face img")).toHaveLength(0);
    expect(requested).toEqual(
      cards.map((card) => `/images/tarot/major-arcana/${card.id}-480.webp`),
    );
    srcSetter.mockRestore();
  });

  it("opens a saved record with every card turned and the record's own frame", () => {
    const definition = TAROT_SPREADS.mind_three_card;
    const { container } = render(
      <TarotReadingResult
        cardIds={MAJOR_ARCANA.slice(0, 3).map((card) => card.id)}
        record={{
          backHref: "/records",
          backLabel: "내 기록",
          dateLabel: "2026. 9. 15.",
          footer: <button type="button">기록 삭제</button>,
        }}
        result={{
          readingMode: "standard",
          questionRedirected: false,
          title: "오늘의 리딩",
          summary: "오늘의 흐름을 확인했어요.",
          sections: definition.positions.map((position) => ({
            position: position.id,
            heading: "마음의 흐름",
            body: "천천히 살펴보세요.",
          })),
          disclaimer: "자기 성찰을 위한 참고 정보입니다.",
        }}
        spreadType="mind_three_card"
      />,
    );

    expect(screen.queryByRole("button", { name: "이 카드 공개" })).not.toBeInTheDocument();
    expect(container.querySelectorAll(".card-flip-inner.flipped")).toHaveLength(3);
    expect(container.querySelectorAll(".tarot-card-caption.shown")).toHaveLength(3);
    expect(screen.getByRole("link", { name: "내 기록" })).toHaveAttribute("href", "/records");
    expect(screen.getByText("2026. 9. 15.")).toBeInTheDocument();
    expect(screen.getByText("고민 리딩")).toBeInTheDocument();
    for (const position of definition.positions) {
      expect(screen.getByText(position.label)).toBeInTheDocument();
    }
    expect(screen.getAllByText("천천히 살펴보세요.")).toHaveLength(3);
    expect(container.querySelector(".progress-track")).toBeNull();
    expect(screen.getByText("오늘의 리딩")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "기록 삭제" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "새로운 리딩 시작" })).not.toBeInTheDocument();
    // A reopened record still offers AI saju, above the record's own delete action.
    const crossLink = screen.getByRole("link", { name: /AI 사주 리딩 보기/ });
    expect(crossLink).toHaveAttribute("href", "/saju");
    expect(crossLink.compareDocumentPosition(screen.getByRole("button", { name: "기록 삭제" })))
      .toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it("explains a redirected reading above the first card, before anything is revealed", () => {
    const definition = TAROT_SPREADS.choice_five_card;
    render(
      <TarotReadingResult
        cardIds={MAJOR_ARCANA.slice(0, 5).map((card) => card.id)}
        result={{
          readingMode: "money_fortune",
          questionRedirected: true,
          title: "금전운의 방향",
          summary: "지금은 지키는 쪽이 좋아요.",
          sections: definition.positions.map((position) => ({
            position: position.id,
            heading: "흐름",
            body: "카드 해석",
          })),
          disclaimer: "오락과 자기 성찰을 위한 참고입니다.",
        }}
        spreadType="choice_five_card"
      />,
    );

    const notice = screen.getByRole("note");
    expect(notice).toHaveTextContent("질문 대신 금전운을 읽었어요");
    expect(notice).toHaveTextContent("중대한 결정이 걸린 질문은 명로가 대신 답할 수 없어요.");
    const reveal = screen.getByRole("button", { name: "이 카드 공개" });
    expect(notice.compareDocumentPosition(reveal) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("shows redirected fortune copy and neutral choice labels", () => {
    const definition = TAROT_SPREADS.choice_five_card;
    render(
      <TarotReadingResult
        cardIds={MAJOR_ARCANA.slice(0, 5).map((card) => card.id)}
        result={{
          readingMode: "money_fortune",
          questionRedirected: true,
          title: "금전운의 방향",
          summary: "지금은 지키는 쪽이 좋아요.",
          sections: definition.positions.map((position) => ({
            position: position.id,
            heading: "흐름",
            body: "카드 해석",
          })),
          disclaimer: "오락과 자기 성찰을 위한 참고입니다.",
        }}
        spreadType="choice_five_card"
      />,
    );

    revealAll(5);

    expect(screen.getByText(/명로가 대신 답할 수 없어요\./)).toBeInTheDocument();
    expect(screen.getByText("첫 번째 조건")).toBeInTheDocument();
    expect(screen.getByText("두 번째 조건")).toBeInTheDocument();
    expect(screen.queryByText("운을 돕는 요소")).not.toBeInTheDocument();
    expect(screen.queryByText("운을 막는 요소")).not.toBeInTheDocument();
    expect(screen.queryByText("선택 A")).not.toBeInTheDocument();
  });

  it.each([
    ["mind_three_card", "health_fortune", "현재의 운", "지금의 상황"],
    ["relationship_three_card", "money_fortune", "현재의 운", "내가 바라는 관계"],
  ] as const)("uses fortune labels for redirected %s readings", (spreadType, readingMode, label, oldLabel) => {
    const definition = TAROT_SPREADS[spreadType];
    render(
      <TarotReadingResult
        cardIds={MAJOR_ARCANA.slice(0, 3).map((card) => card.id)}
        result={{
          readingMode,
          questionRedirected: false,
          title: "운세의 방향",
          summary: "지금 흐름을 분명하게 읽었어요.",
          sections: definition.positions.map((position) => ({
            position: position.id,
            heading: "흐름",
            body: "카드 해석",
          })),
          disclaimer: "오락과 자기 성찰을 위한 참고입니다.",
        }}
        spreadType={spreadType}
      />,
    );

    revealAll(3);
    expect(screen.getByText(label)).toBeInTheDocument();
    expect(screen.getByText("운에 영향을 주는 요인")).toBeInTheDocument();
    expect(screen.getByText("앞으로의 운")).toBeInTheDocument();
    expect(screen.queryByText(oldLabel)).not.toBeInTheDocument();
  });
});
