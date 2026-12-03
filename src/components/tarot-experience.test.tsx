import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useEffect } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { MAJOR_ARCANA, TAROT_SPREADS, type TarotSpreadType } from "@/domain/tarot";

const navigation = vi.hoisted(() => ({ push: vi.fn(), replace: vi.fn() }));
const consent = vi.hoisted(() => ({ autoComplete: true, unauthenticated: false }));
const credits = vi.hoisted(() => ({
  state: {
    status: "ready",
    data: {
      dailyFreeGrant: 10,
      balance: { free: 10, paid: 0, total: 10 },
      nextResetAt: "2026-08-22T00:00:00+09:00",
      generationInProgress: false,
      costs: {
        tarot: {
          mind_three_card: 2,
          relationship_three_card: 2,
          choice_five_card: 3,
        },
        saju: 4,
      },
    },
  },
  refresh: vi.fn(),
  pricing: null as null | {
    dailyFreeGrant: number;
    costs: {
      tarot: { mind_three_card: number; relationship_three_card: number; choice_five_card: number };
      saju: number;
    };
  },
  requestPricing: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => navigation,
}));

vi.mock("./consent-gate", () => ({
  ConsentGate: ({
    onComplete,
    onUnauthenticated,
  }: {
    onComplete: () => void;
    onUnauthenticated?: () => void;
  }) => {
    useEffect(() => {
      if (consent.unauthenticated) onUnauthenticated?.();
      else if (consent.autoComplete) onComplete();
    }, [onComplete, onUnauthenticated]);
    return consent.autoComplete
      ? null
      : <button onClick={onComplete} type="button">동의 완료</button>;
  },
}));

vi.mock("./reading-credit-provider", () => ({
  useReadingCredits: () => credits,
}));

import { TarotExperience } from "./tarot-experience";
import styles from "./tarot-experience.module.css";

function readingResponse(spreadType: TarotSpreadType) {
  const definition = TAROT_SPREADS[spreadType];
  const cards = definition.positions.map((position, index) => ({
    position: position.id,
    cardId: MAJOR_ARCANA[index].id,
    reversed: false,
  }));
  return Response.json({
    reading: {
      id: "reading-1",
      kind: "tarot",
      spreadType,
      schemaVersion: 2,
      status: "completed",
      title: "완성된 리딩",
      input: { cards },
      result: {
        readingMode: "standard",
        questionRedirected: false,
        title: "완성된 리딩",
        summary: "카드의 흐름을 연결한 요약입니다.",
        sections: definition.positions.map((position) => ({
          position: position.id,
          heading: `${position.label} 해석`,
          body: `${position.id} 본문`,
        })),
        guidance: ["작은 행동을 시도해 보세요."],
        disclaimer: "자기 성찰과 오락을 위한 참고 정보입니다.",
      },
    },
  });
}

async function chooseSpreadAndStart(spreadType: TarotSpreadType) {
  const definition = TAROT_SPREADS[spreadType];
  render(<TarotExperience />);
  fireEvent.click(await screen.findByRole("radio", { name: new RegExp(definition.name) }));
  fireEvent.click(screen.getByRole("button", { name: "이 유형으로 시작" }));

  if (definition.inputMode !== "fixed") {
    fireEvent.change(await screen.findByRole("textbox", { name: "카드에게 묻고 싶은 질문" }), {
      target: { value: "지금 제 마음에서 살펴볼 흐름이 궁금해요." },
    });
  }
  if (definition.inputMode === "choice") {
    fireEvent.change(screen.getByRole("textbox", { name: "선택 A" }), {
      target: { value: "현재를 유지한다" },
    });
    fireEvent.change(screen.getByRole("textbox", { name: "선택 B" }), {
      target: { value: "새로운 기회를 준비한다" },
    });
  }

  fireEvent.click(screen.getByRole("button", { name: "카드 고르러 가기" }));
  await screen.findByText(`카드 1 / ${definition.cardCount}`);
}

// The last card opens the confirm step; the reading is requested from its button.
async function confirmAndCreate() {
  fireEvent.click(await screen.findByRole("button", { name: "고른 카드 확인하기" }));
  fireEvent.click(await screen.findByRole("button", { name: /크레딧으로 리딩 생성/ }));
}

function selectSlots(slots: readonly number[]) {
  for (const slot of slots) {
    fireEvent.click(screen.getByRole("button", { name: `숨은 카드 ${slot}` }));
    const nextButton = screen.queryByRole("button", { name: "다음 카드 고르러 가기" });
    if (nextButton) fireEvent.click(nextButton);
  }
}

describe("TarotExperience", () => {
  it("keeps a drafted question when opening the guide in a new tab", async () => {
    render(<TarotExperience />);
    fireEvent.click(await screen.findByRole("radio", { name: /고민 리딩/ }));
    fireEvent.click(screen.getByRole("button", { name: "이 유형으로 시작" }));
    const question = await screen.findByRole("textbox", { name: "카드에게 묻고 싶은 질문" });
    fireEvent.change(question, { target: { value: "새 프로젝트의 흐름이 궁금합니다." } });
    const help = screen.getByRole("link", { name: "타로 사용 가이드 (새 탭)" });
    expect(help).toHaveAttribute("target", "_blank");
    expect(help).toHaveAttribute("href", "/guide/tarot");
    fireEvent.click(help);
    expect(question).toHaveValue("새 프로젝트의 흐름이 궁금합니다.");
    expect(navigation.push).not.toHaveBeenCalled();
  });

  beforeEach(() => {
    vi.restoreAllMocks();
    navigation.push.mockReset();
    navigation.replace.mockReset();
    window.gtag = vi.fn();
    consent.autoComplete = true;
    consent.unauthenticated = false;
    window.history.replaceState(null, "", "/tarot");
    // jsdom has no scrollIntoView; a spread passed in from the address scrolls itself into view.
    Element.prototype.scrollIntoView = vi.fn();
    credits.state.status = "ready";
    credits.state.data.balance = { free: 10, paid: 0, total: 10 };
    credits.state.data.generationInProgress = false;
    credits.refresh.mockReset();
    credits.pricing = null;
    credits.requestPricing.mockReset();
    sessionStorage.clear();
    localStorage.clear();
  });

  it("shows spread choices before consent and checks consent only for AI readings", async () => {
    consent.autoComplete = false;

    render(<TarotExperience />);

    expect(screen.getByText("어떤 고민을 살펴볼까요?")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /고민 리딩/ }));
    fireEvent.click(screen.getByRole("button", { name: "이 유형으로 시작" }));
    expect(screen.getByText("리딩 전 필수 동의를 확인해요")).toBeInTheDocument();
    expect(screen.getByText("시작하기 전에")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "동의 완료" }));
    expect(await screen.findByText("상황을 들려주세요")).toBeInTheDocument();
  });

  it("warns about storage, external transfer, and the limited identifier check", async () => {
    render(<TarotExperience />);
    fireEvent.click(await screen.findByRole("radio", { name: /관계 리딩/ }));
    fireEvent.click(screen.getByRole("button", { name: "이 유형으로 시작" }));

    const question = await screen.findByRole("textbox", { name: "카드에게 묻고 싶은 질문" });
    expect(question).toHaveAccessibleDescription(/개인정보는 제외.*OpenAI API로 전송.*일부 식별정보 형식만 확인/);
    expect(question).toHaveAccessibleDescription(/리딩 기록에는 저장되지 않습니다/);
    expect(question).toHaveAccessibleDescription(/상대방의 실명 대신.*관계로 적어주세요/);
  });

  it("blocks a verifiable identifier in the browser before the draw or API request", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch");
    render(<TarotExperience />);
    fireEvent.click(await screen.findByRole("radio", { name: /고민 리딩/ }));
    fireEvent.click(screen.getByRole("button", { name: "이 유형으로 시작" }));

    const question = await screen.findByRole("textbox", { name: "카드에게 묻고 싶은 질문" });
    fireEvent.change(question, { target: { value: "연락처는 010-1234-5678이에요" } });
    fireEvent.click(screen.getByRole("button", { name: "카드 고르러 가기" }));

    expect(question).toHaveFocus();
    expect(question).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("형식이 확인되는 개인정보");
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: /숨은 카드/ })).not.toBeInTheDocument();
  });

  it("checks both choice fields before the draw or API request", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch");
    render(<TarotExperience />);
    fireEvent.click(await screen.findByRole("radio", { name: /선택 리딩/ }));
    fireEvent.click(screen.getByRole("button", { name: "이 유형으로 시작" }));
    fireEvent.change(await screen.findByRole("textbox", { name: "카드에게 묻고 싶은 질문" }), {
      target: { value: "두 선택지 중 무엇이 나을까요?" },
    });
    const choiceA = screen.getByRole("textbox", { name: "선택 A" });
    fireEvent.change(choiceA, { target: { value: "reader@example.com에 연락한다" } });
    fireEvent.change(screen.getByRole("textbox", { name: "선택 B" }), {
      target: { value: "조금 더 기다린다" },
    });
    fireEvent.click(screen.getByRole("button", { name: "카드 고르러 가기" }));

    expect(choiceA).toHaveFocus();
    expect(choiceA).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("형식이 확인되는 개인정보");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("offers only the AI spreads and opens on the worry reading", () => {
    render(<TarotExperience />);

    const choices = screen.getAllByRole("radio");
    expect(choices.map((choice) => choice.closest("label")?.querySelector("strong")?.textContent))
      .toEqual(["고민 리딩", "관계 리딩", "선택 리딩"]);
    expect(screen.getByRole("radio", { name: /고민 리딩/ })).toBeChecked();
    expect(screen.queryByRole("radio", { name: /오늘의 운세/ })).not.toBeInTheDocument();
    expect(screen.queryByText("무료")).not.toBeInTheDocument();
  });

  it("lets a guest enter the consent boundary for an AI spread", () => {
    consent.autoComplete = false;
    credits.state.status = "idle";
    render(<TarotExperience />);

    fireEvent.click(screen.getByRole("radio", { name: /고민 리딩/ }));
    const start = screen.getByRole("button", { name: "이 유형으로 시작" });
    expect(start).toBeEnabled();
    fireEvent.click(start);

    expect(screen.getByText("리딩 전 필수 동의를 확인해요")).toBeInTheDocument();
  });

  it("asks for the public price list and shows its costs to a guest", () => {
    credits.state.status = "idle";
    credits.pricing = {
      dailyFreeGrant: 10,
      costs: {
        tarot: { mind_three_card: 2, relationship_three_card: 2, choice_five_card: 3 },
        saju: 4,
      },
    };
    render(<TarotExperience />);

    expect(credits.requestPricing).toHaveBeenCalled();
    expect(screen.getByRole("radio", { name: /고민 리딩/ }).closest("label")).toHaveTextContent(/카드 3장\s*2크레딧/);
    expect(screen.getByRole("radio", { name: /선택 리딩/ }).closest("label")).toHaveTextContent(/카드 5장\s*3크레딧/);
    expect(screen.queryByText("…크레딧")).not.toBeInTheDocument();
  });

  it("keeps a guest's costs unknown until the price list arrives", () => {
    credits.state.status = "idle";
    render(<TarotExperience />);

    expect(screen.getAllByText("…크레딧")).toHaveLength(3);
  });

  it("does not show a credit balance notice to a guest", () => {
    credits.state.status = "idle";
    render(<TarotExperience initialSpread="mind_three_card" />);

    expect(screen.queryByText(/크레딧 사용/)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "이 유형으로 시작" })).toBeEnabled();
  });

  it("sends a guest to login with the chosen spread as the return path", async () => {
    consent.unauthenticated = true;
    credits.state.status = "idle";
    render(<TarotExperience />);

    fireEvent.click(screen.getByRole("radio", { name: /관계 리딩/ }));
    fireEvent.click(screen.getByRole("button", { name: "이 유형으로 시작" }));

    await waitFor(() => expect(navigation.push).toHaveBeenCalledWith(
      "/login?next=%2Ftarot%3Fspread%3Drelationship_three_card",
    ));
  });

  it("opens with the spread chosen before login already selected and scrolled into view", () => {
    const scrollIntoView = vi.mocked(Element.prototype.scrollIntoView);
    render(<TarotExperience initialSpread="choice_five_card" />);

    const chosen = screen.getByRole("radio", { name: /선택 리딩/ });
    expect(chosen).toBeChecked();
    expect(screen.getByRole("radio", { name: /고민 리딩/ })).not.toBeChecked();
    expect(screen.queryByText(/크레딧 사용/)).not.toBeInTheDocument();
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    expect(scrollIntoView.mock.contexts[0]).toBe(chosen.closest("label"));
  });

  it("keeps the chosen spread in the address so other login links and reloads return to it", () => {
    render(<TarotExperience />);

    fireEvent.click(screen.getByRole("radio", { name: /관계 리딩/ }));
    expect(`${window.location.pathname}${window.location.search}`)
      .toBe("/tarot?spread=relationship_three_card");

    fireEvent.click(screen.getByRole("radio", { name: /고민 리딩/ }));
    expect(`${window.location.pathname}${window.location.search}`).toBe("/tarot?spread=mind_three_card");
  });

  it("shows configured spread costs and blocks an unaffordable spread before input", async () => {
    credits.state.data.balance = { free: 2, paid: 0, total: 2 };
    render(<TarotExperience />);
    fireEvent.click(await screen.findByRole("radio", { name: /선택 리딩/ }));

    expect(screen.getByRole("radio", { name: /선택 리딩/ }).closest("label")).toHaveTextContent(/카드 5장\s*3크레딧/);
    expect(screen.getByRole("button", { name: "이 유형으로 시작" })).toBeDisabled();
    expect(screen.getByRole("alert")).toHaveTextContent("크레딧이 부족합니다. 내일 다시 시도해 주세요.");
  });

  it("blocks a new spread while another reading is generating", async () => {
    credits.state.data.generationInProgress = true;
    render(<TarotExperience />);
    fireEvent.click(screen.getByRole("radio", { name: /고민 리딩/ }));

    expect(await screen.findByRole("button", { name: "이 유형으로 시작" })).toBeDisabled();
    expect(screen.getByRole("alert")).toHaveTextContent("이미 생성 중인 리딩");
  });

  it("keeps costs and spread entry available while credits refresh", () => {
    credits.state.status = "loading";
    render(<TarotExperience />);
    fireEvent.click(screen.getByRole("radio", { name: /고민 리딩/ }));

    expect(screen.getByRole("radio", { name: /고민 리딩/ }).closest("label")).toHaveTextContent(/카드 3장\s*2크레딧/);
    expect(screen.queryByText(/…크레딧/)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "이 유형으로 시작" })).toBeEnabled();
  });

  it("blocks spread entry and offers retry when credit refresh fails after prior data", async () => {
    credits.state.status = "error";
    render(<TarotExperience />);
    fireEvent.click(screen.getByRole("radio", { name: /고민 리딩/ }));

    expect(await screen.findByRole("button", { name: "이 유형으로 시작" })).toBeDisabled();
    expect(screen.getByRole("alert")).toHaveTextContent("크레딧을 확인하지 못했어요");
    fireEvent.click(screen.getByRole("button", { name: "다시 확인" }));
    expect(credits.refresh).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["mind_three_card", [5, 1, 3]],
    ["relationship_three_card", [2, 4, 1]],
    ["choice_five_card", [5, 4, 3, 2, 1]],
  ] as const)(
    "keeps %s selection local and renders five anonymous backs per position",
    async (spreadType, slots) => {
      const fetchMock = vi.spyOn(globalThis, "fetch");
      await chooseSpreadAndStart(spreadType);

      expect(screen.getAllByRole("button", { name: /숨은 카드/ })).toHaveLength(5);
      selectSlots(slots);

      expect(await screen.findByRole("button", { name: "고른 카드 확인하기" })).toBeEnabled();
      const completedCardBacks = screen.getAllByRole("button", { name: /숨은 카드/ });
      expect(completedCardBacks).toHaveLength(5);
      for (const button of completedCardBacks) {
        expect(button).toBeEnabled();
      }
      const selectedCard = screen.getByRole("button", {
        name: `숨은 카드 ${slots.at(-1)}`,
      });
      expect(selectedCard).toHaveAttribute("aria-pressed", "true");
      expect(selectedCard).toHaveClass(styles.selectedCard);
      for (const card of MAJOR_ARCANA) {
        expect(screen.queryByText(card.name)).not.toBeInTheDocument();
      }
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  it("submits ordered selectedSlots once without draw-session or card data", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      readingResponse("relationship_three_card"),
    );
    await chooseSpreadAndStart("relationship_three_card");
    selectSlots([5, 1, 3]);

    await confirmAndCreate();

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(fetchMock.mock.calls[0][0]).toBe("/api/tarot/readings");
    const body = JSON.parse(String(fetchMock.mock.calls[0][1]?.body)) as Record<string, unknown>;
    expect(body).toMatchObject({
      spreadType: "relationship_three_card",
      selectedSlots: [5, 1, 3],
    });
    expect(body).not.toHaveProperty("drawSessionId");
    expect(body).not.toHaveProperty("cardIds");
    expect(body).not.toHaveProperty("candidateSets");
    expect(navigation.push).toHaveBeenCalledWith("/tarot/results/reading-1");
    const analyticsParams = { reading_type: "tarot", spread_type: "relationship_three_card" };
    expect(window.gtag).toHaveBeenCalledWith("event", "reading_start", analyticsParams);
    expect(window.gtag).toHaveBeenCalledWith("event", "reading_complete", analyticsParams);
  });

  it("waits on the same brand-mark loading screen as saju", async () => {
    vi.spyOn(globalThis, "fetch").mockImplementationOnce(() => new Promise<Response>(() => {}));
    await chooseSpreadAndStart("mind_three_card");
    selectSlots([2, 3, 4]);

    await confirmAndCreate();

    expect(await screen.findByRole("heading", { name: "선택한 카드의 흐름을 읽고 있어요" }))
      .toBeInTheDocument();
    expect(screen.getByText("선택한 카드를 확인하고 있어요.")).toBeInTheDocument();
    expect(document.querySelector(".reading-loading .mark-glyph")).not.toBeNull();
  });

  it("does not show or trigger reading generation before the last card", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch");
    await chooseSpreadAndStart("mind_three_card");

    selectSlots([5, 1]);

    expect(screen.getByRole("button", { name: "고른 카드 확인하기" })).toBeDisabled();
    expect(fetchMock).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "숨은 카드 3" }));

    const submitButton = await screen.findByRole("button", { name: "고른 카드 확인하기" });
    expect(submitButton).toBeEnabled();
    expect(screen.getByRole("button", { name: "숨은 카드 3" })).toHaveAttribute("aria-pressed", "true");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("creates a fresh request from in-memory input after generation fails", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(Response.json({
        code: "OPENAI_READING_GENERATION_FAILED",
        message: "provider failed",
        readingId: "failed-reading-1",
      }, { status: 502 }))
      .mockResolvedValueOnce(readingResponse("mind_three_card"));
    await chooseSpreadAndStart("mind_three_card");
    selectSlots([2, 3, 4]);

    await confirmAndCreate();
    fireEvent.click(await screen.findByRole("button", { name: "같은 질문으로 다시 시도" }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    const first = JSON.parse(String(fetchMock.mock.calls[0][1]?.body));
    expect(first.selectedSlots).toEqual([2, 3, 4]);
    expect(fetchMock.mock.calls[1][0]).toBe("/api/tarot/readings");
    expect(fetchMock.mock.calls[1][1]).toMatchObject({ method: "POST" });
    const second = JSON.parse(String(fetchMock.mock.calls[1][1]?.body));
    expect(second.selectedSlots).toEqual([2, 3, 4]);
    expect(second.question).toBe(first.question);
    expect(second.requestId).not.toBe(first.requestId);
  });

  it("creates a fresh request after the generation expired", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(Response.json({
        code: "READING_GENERATION_EXPIRED",
        message: "리딩 생성이 만료되었습니다. 다시 시도해 주세요.",
      }, { status: 409 }))
      .mockResolvedValueOnce(readingResponse("mind_three_card"));
    await chooseSpreadAndStart("mind_three_card");
    selectSlots([2, 3, 4]);

    await confirmAndCreate();
    expect(await screen.findByRole("alert")).toHaveTextContent("리딩 생성 시간이 초과됐어요.");
    fireEvent.click(screen.getByRole("button", { name: "같은 질문으로 다시 시도" }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    const first = JSON.parse(String(fetchMock.mock.calls[0][1]?.body));
    const second = JSON.parse(String(fetchMock.mock.calls[1][1]?.body));
    expect(second.requestId).not.toBe(first.requestId);
  });

  it("keeps the request id when the daily capacity is reached", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(Response.json({
        code: "READING_DAILY_CAPACITY_REACHED",
        message: "오늘 준비된 리딩 생성량을 모두 사용했습니다.",
      }, { status: 429 }))
      .mockResolvedValueOnce(readingResponse("mind_three_card"));
    await chooseSpreadAndStart("mind_three_card");
    selectSlots([2, 3, 4]);

    await confirmAndCreate();
    expect(await screen.findByRole("alert")).toHaveTextContent("오늘은 새 리딩을 더 만들 수 없어요.");
    fireEvent.click(screen.getByRole("button", { name: "같은 질문으로 다시 시도" }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    const first = JSON.parse(String(fetchMock.mock.calls[0][1]?.body));
    const second = JSON.parse(String(fetchMock.mock.calls[1][1]?.body));
    expect(second.requestId).toBe(first.requestId);
    // The retry continues the same reading, so it counts as one start.
    const starts = vi.mocked(window.gtag!).mock.calls.filter((call) => call[1] === "reading_start");
    expect(starts).toHaveLength(1);
  });

  it("falls back to a generic message when the error response has no message", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(new Response("gateway error", { status: 500 }));
    await chooseSpreadAndStart("mind_three_card");
    selectSlots([2, 3, 4]);

    await confirmAndCreate();

    expect(await screen.findByRole("alert")).toHaveTextContent("리딩 요청을 처리하지 못했어요.");
  });

  it("checks again with the same request id when the edge times out, then opens the finished reading", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(new Response("<html>504 Gateway Timeout</html>", { status: 504 }))
      .mockResolvedValueOnce(Response.json({ code: "READING_GENERATION_IN_PROGRESS", message: "생성 중" }, { status: 409 }))
      .mockResolvedValueOnce(readingResponse("relationship_three_card"));
    await chooseSpreadAndStart("relationship_three_card");
    selectSlots([5, 1, 3]);

    vi.useFakeTimers({ shouldAdvanceTime: true, toFake: ["setTimeout"] });
    await confirmAndCreate();

    expect(await screen.findByText(/생성이 평소보다 오래 걸려 결과를 확인하고 있어요/)).toBeInTheDocument();
    await act(async () => { await vi.advanceTimersByTimeAsync(3_000); });
    await act(async () => { await vi.advanceTimersByTimeAsync(3_000); });
    await waitFor(() => expect(navigation.push).toHaveBeenCalledWith("/tarot/results/reading-1"));
    vi.useRealTimers();
    expect(fetchMock).toHaveBeenCalledTimes(3);
    const bodies = fetchMock.mock.calls.map((call) => String(call[1]?.body));
    expect(new Set(bodies).size).toBe(1);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("shows the stable credit error and refreshes shared status after a 429", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(Response.json({
      code: "INSUFFICIENT_READING_CREDITS",
      message: "리딩 크레딧이 부족합니다.",
      required: 1,
      balance: { free: 0, paid: 0, total: 0 },
      nextResetAt: "2026-08-22T00:00:00+09:00",
    }, { status: 429 }));
    await chooseSpreadAndStart("mind_three_card");
    selectSlots([2, 3, 4]);

    await confirmAndCreate();

    expect(await screen.findByRole("alert")).toHaveTextContent("크레딧이 부족");
    expect(credits.refresh).toHaveBeenCalledTimes(1);
    expect(credits.refresh).toHaveBeenCalledWith({ discardCurrent: true });
  });

  it.each([
    ["mind_three_card", "question", "카드에게 묻고 싶은 질문"],
    ["choice_five_card", "choiceOptions.a", "선택 A"],
  ] as const)(
    "returns a blocked %s reading to editable field %s",
    async (spreadType, field, accessibleName) => {
      vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(Response.json({
        code: "DIRECT_IDENTIFIER_NOT_ALLOWED",
        field,
        message: "형식이 확인되는 개인정보를 지우고 다시 시도해 주세요.",
      }, { status: 400 }));
      await chooseSpreadAndStart(spreadType);
      selectSlots(spreadType === "choice_five_card" ? [5, 4, 3, 2, 1] : [2, 3, 4]);

      await confirmAndCreate();

      const editable = await screen.findByRole("textbox", { name: accessibleName });
      expect(editable).toHaveFocus();
      expect(editable).toHaveAttribute("aria-invalid", "true");
      expect(screen.getByRole("alert")).toHaveTextContent("형식이 확인되는 개인정보를 지우고 다시 시도");

      fireEvent.change(editable, { target: { value: "민감정보를 지운 질문" } });
      expect(editable).toHaveAttribute("aria-invalid", "false");
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    },
  );

  it("shows the active-generation conflict and refreshes shared status after a 409", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(Response.json({
      code: "READING_GENERATION_IN_PROGRESS",
      message: "이미 생성 중인 리딩이 있습니다.",
    }, { status: 409 }));
    await chooseSpreadAndStart("mind_three_card");
    selectSlots([3, 2, 1]);

    await confirmAndCreate();

    expect(await screen.findByRole("alert")).toHaveTextContent("이미 생성 중인 리딩");
    expect(credits.refresh).toHaveBeenCalledTimes(1);
    expect(credits.refresh).toHaveBeenCalledWith({ discardCurrent: true });
  });

  it("shows an actionable message instead of an internal result-contract error", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(Response.json({
      reading: {
        id: "reading-1",
        kind: "tarot",
        spreadType: "choice_five_card",
        schemaVersion: 2,
        status: "completed",
        input: { cards: [] },
        result: { title: "잘못된 결과", sections: [] },
      },
    }));
    await chooseSpreadAndStart("mind_three_card");
    selectSlots([3, 2, 1]);

    await confirmAndCreate();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "리딩 결과를 확인하는 중 문제가 생겼어요. 같은 질문으로 다시 시도해 주세요.",
    );
    expect(screen.queryByText(/리딩 결과 계약/)).not.toBeInTheDocument();
  });

  it("recovers the failed reading id when the first 502 response is lost", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch")
      .mockRejectedValueOnce(new TypeError("network response lost"))
      .mockResolvedValueOnce(Response.json({
        code: "OPENAI_READING_GENERATION_FAILED",
        message: "provider failed",
        readingId: "failed-reading-2",
      }, { status: 502 }))
      .mockResolvedValueOnce(readingResponse("mind_three_card"));
    await chooseSpreadAndStart("mind_three_card");
    selectSlots([4, 2, 5]);

    await confirmAndCreate();
    fireEvent.click(await screen.findByRole("button", { name: "같은 질문으로 다시 시도" }));
    fireEvent.click(await screen.findByRole("button", { name: "같은 질문으로 다시 시도" }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(3));
    expect(fetchMock.mock.calls[0][0]).toBe("/api/tarot/readings");
    expect(fetchMock.mock.calls[1][0]).toBe("/api/tarot/readings");
    expect(fetchMock.mock.calls[2][0]).toBe("/api/tarot/readings");
    expect(navigation.push).toHaveBeenCalledWith("/tarot/results/reading-1");
  });

  it("reuses the fresh request id when its success response is lost", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(Response.json({
        code: "OPENAI_READING_GENERATION_FAILED",
        message: "provider failed",
        readingId: "failed-reading-3",
      }, { status: 502 }))
      .mockRejectedValueOnce(new TypeError("retry response lost"))
      .mockResolvedValueOnce(readingResponse("mind_three_card"));
    await chooseSpreadAndStart("mind_three_card");
    selectSlots([1, 2, 3]);

    await confirmAndCreate();
    fireEvent.click(await screen.findByRole("button", { name: "같은 질문으로 다시 시도" }));
    fireEvent.click(await screen.findByRole("button", { name: "같은 질문으로 다시 시도" }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(3));
    expect(fetchMock.mock.calls[1][0]).toBe("/api/tarot/readings");
    expect(fetchMock.mock.calls[2][0]).toBe("/api/tarot/readings");
    const second = JSON.parse(String(fetchMock.mock.calls[1][1]?.body));
    const third = JSON.parse(String(fetchMock.mock.calls[2][1]?.body));
    expect(third.requestId).toBe(second.requestId);
    expect(navigation.push).toHaveBeenCalledWith("/tarot/results/reading-1");
  });

  it("does not confirm or advance until the focused card is confirmed", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch");
    await chooseSpreadAndStart("mind_three_card");
    const nextButton = screen.getByRole("button", { name: "다음 카드 고르러 가기" });
    expect(nextButton).toBeDisabled();

    const focusedCard = screen.getByRole("button", { name: "숨은 카드 3" });
    focusedCard.focus();
    fireEvent.click(focusedCard);

    expect(focusedCard).toHaveFocus();
    expect(focusedCard).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("카드 1 / 3")).toBeInTheDocument();
    expect(nextButton).toBeEnabled();

    fireEvent.click(nextButton);

    expect(await screen.findByText("카드 2 / 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "다음 카드 고르러 가기" })).toBeDisabled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each(["Enter", " "])(
    "moves keyboard focus to the next position after confirming with %s",
    async (key) => {
      await chooseSpreadAndStart("mind_three_card");
      const card = screen.getByRole("button", { name: "숨은 카드 3" });
      card.focus();

      fireEvent.keyDown(card, { key });

      expect(card).toHaveAttribute("aria-pressed", "true");
      const nextButton = screen.getByRole("button", { name: "다음 카드 고르러 가기" });
      nextButton.focus();
      fireEvent.click(nextButton, { detail: 0 });

      expect(await screen.findByText("카드 2 / 3")).toBeInTheDocument();
      await waitFor(() => {
        expect(screen.getByRole("button", { name: "숨은 카드 1" })).toHaveFocus();
      });
    },
  );

  it("keeps repeated card clicks in the current position until confirmation", async () => {
    await chooseSpreadAndStart("mind_three_card");
    const first = screen.getByRole("button", { name: "숨은 카드 2" });

    fireEvent.click(first);
    fireEvent.click(first);

    expect(screen.getByText("카드 1 / 3")).toBeInTheDocument();
    expect(first).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "다음 카드 고르러 가기" }));
    expect(await screen.findByText("카드 2 / 3")).toBeInTheDocument();
  });
  it("asks for a confirm step after the last card and requests the reading only from its button", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(readingResponse("mind_three_card"));
    await chooseSpreadAndStart("mind_three_card");
    selectSlots([1, 2, 3]);

    fireEvent.click(await screen.findByRole("button", { name: "고른 카드 확인하기" }));

    expect(await screen.findByRole("heading", { level: 1, name: "이대로 리딩을 만들까요?" })).toHaveFocus();
    expect(screen.getByText("지금 제 마음에서 살펴볼 흐름이 궁금해요.")).toBeInTheDocument();
    for (const position of TAROT_SPREADS.mind_three_card.positions) {
      expect(screen.getByText(position.label)).toBeInTheDocument();
    }
    expect(fetchMock).not.toHaveBeenCalled();

    const create = screen.getByRole("button", { name: "2크레딧으로 리딩 생성" });
    fireEvent.click(create);
    fireEvent.click(create);

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(navigation.push).toHaveBeenCalledWith("/tarot/results/reading-1");
  });

  it("keeps the question and the chosen cards when editing from the confirm step", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch");
    await chooseSpreadAndStart("mind_three_card");
    selectSlots([1, 2, 3]);
    fireEvent.click(await screen.findByRole("button", { name: "고른 카드 확인하기" }));

    fireEvent.click(screen.getByRole("button", { name: "질문 고치기" }));

    const question = await screen.findByRole("textbox", { name: "카드에게 묻고 싶은 질문" });
    expect(question).toHaveValue("지금 제 마음에서 살펴볼 흐름이 궁금해요.");
    fireEvent.change(question, { target: { value: "다음 달의 흐름이 궁금해요." } });
    fireEvent.click(screen.getByRole("button", { name: "확인 화면으로 돌아가기" }));

    expect(await screen.findByRole("heading", { level: 1, name: "이대로 리딩을 만들까요?" })).toBeInTheDocument();
    expect(screen.getByText("다음 달의 흐름이 궁금해요.")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("goes back from the confirm step to the last card with that card still chosen", async () => {
    await chooseSpreadAndStart("mind_three_card");
    selectSlots([4, 2, 5]);
    fireEvent.click(await screen.findByRole("button", { name: "고른 카드 확인하기" }));

    fireEvent.click(screen.getByRole("button", { name: "이전" }));

    expect(await screen.findByText("카드 3 / 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "숨은 카드 5" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "고른 카드 확인하기" })).toBeEnabled();
  });

  it("names the typed option on the cards for option A and B", async () => {
    await chooseSpreadAndStart("choice_five_card");
    selectSlots([1, 2, 3]);

    expect(await screen.findByText("현재를 유지한다")).toBeInTheDocument();
    selectSlots([4]);
    expect(await screen.findByText("새로운 기회를 준비한다")).toBeInTheDocument();
  });
});
