import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  DAILY_CARD_CONTENT_VERSION,
  getDailyCardStorageKey,
  getDailyCardContent,
  getKoreanDate,
} from "@/domain/daily-card-free";
import { DailyCardExperience } from "./daily-card-experience";

// The share button fetches its link on its own (covered in its tests); here only the draw API counts.
vi.mock("./daily-card-share-button", () => ({
  DailyCardShareButton: () => <button type="button">오늘의 카드 공유하기</button>,
}));

const drawId = "82ed11d5-2269-438c-9815-42e6f13735f4";
const guestStorageKey = getDailyCardStorageKey("guest");

describe("DailyCardExperience", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    vi.spyOn(globalThis.crypto, "randomUUID").mockReturnValue(drawId);
    window.gtag = vi.fn();
  });

  afterEach(() => {
    vi.useRealTimers();
    delete window.gtag;
  });

  it("calls the lightweight API once only after confirmation and saves the result", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({
      selection: {
        dateKst: getKoreanDate(),
        cardId: "major-17-star",
        variantIndex: 3,
      },
    }));
    render(<DailyCardExperience storageScope="guest" />);

    fireEvent.click(await screen.findByRole("button", { name: "숨은 카드 3" }));
    expect(fetchMock).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "이 카드로 확인" }));

    expect(await screen.findByText("오늘의 카드 · 별")).toBeInTheDocument();
    expect(document.querySelector(".card-face img"))
      .toHaveAttribute("src", "/images/tarot/major-arcana/major-17-star-480.webp");
    expect(screen.queryByText("이 결과는 생성형 AI를 활용해 생성되었습니다."))
      .not.toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(JSON.parse(String(fetchMock.mock.calls[0][1]?.body))).toEqual({
      drawId,
      selectedSlot: 3,
    });
    expect(localStorage.getItem(guestStorageKey)).toContain("major-17-star");
    expect(localStorage.getItem(guestStorageKey)).toContain(DAILY_CARD_CONTENT_VERSION);
    const expectedContent = getDailyCardContent("major-17-star", 3);
    if (!expectedContent) {
      throw new Error("Expected fixture content to exist.");
    }
    expect(screen.getByRole("heading", { name: expectedContent.today.heading })).toHaveFocus();
    expect(window.gtag).toHaveBeenCalledWith("event", "daily_card_draw", {});
    // The free card stands apart from AI tarot: back goes home, and AI tarot is the next step.
    expect(screen.getByRole("link", { name: /홈/ })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "AI 타로 리딩 보기" })).toHaveAttribute("href", "/tarot");
  });

  it("leads back home, not to AI tarot, while choosing a card", async () => {
    render(<DailyCardExperience storageScope="guest" />);

    expect(await screen.findByRole("button", { name: "숨은 카드 1" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /홈/ })).toHaveAttribute("href", "/");
  });

  it("restores today's result without another API call", async () => {
    localStorage.setItem(guestStorageKey, JSON.stringify({
      schemaVersion: 1,
      contentVersion: DAILY_CARD_CONTENT_VERSION,
      dateKst: getKoreanDate(),
      drawId,
      cardId: "major-19-sun",
      variantIndex: 0,
    }));
    const fetchMock = vi.spyOn(globalThis, "fetch");

    render(<DailyCardExperience storageScope="guest" />);

    expect(await screen.findByText("오늘의 카드 · 태양")).toBeInTheDocument();
    await waitFor(() => expect(fetchMock).not.toHaveBeenCalled());
    expect(screen.getByRole("button", { name: "오늘의 카드 공유하기" })).toBeInTheDocument();
    expect(window.gtag).not.toHaveBeenCalled();
  });

  it("does not restore a guest result for an authenticated user", async () => {
    localStorage.setItem(guestStorageKey, JSON.stringify({
      schemaVersion: 1,
      contentVersion: DAILY_CARD_CONTENT_VERSION,
      dateKst: getKoreanDate(),
      drawId,
      cardId: "major-19-sun",
      variantIndex: 0,
    }));

    render(<DailyCardExperience
      storageScope="user:11111111-1111-4111-8111-111111111111"
    />);

    expect(await screen.findByRole("button", { name: "숨은 카드 1" })).toBeInTheDocument();
    expect(screen.queryByText("오늘의 카드 · 태양")).not.toBeInTheDocument();
    expect(localStorage.getItem(guestStorageKey)).not.toBeNull();
  });

  it("cleans stale cards for every account without removing another account's current card", async () => {
    const currentOtherAccountKey = getDailyCardStorageKey(`user:${"a".repeat(64)}`);
    const staleOtherAccountKey = getDailyCardStorageKey(`user:${"b".repeat(64)}`);
    localStorage.setItem(currentOtherAccountKey, JSON.stringify({
      schemaVersion: 1,
      contentVersion: DAILY_CARD_CONTENT_VERSION,
      dateKst: getKoreanDate(),
      drawId,
      cardId: "major-19-sun",
      variantIndex: 0,
    }));
    localStorage.setItem(staleOtherAccountKey, JSON.stringify({
      schemaVersion: 1,
      contentVersion: DAILY_CARD_CONTENT_VERSION,
      dateKst: "2000-01-01",
      drawId,
      cardId: "major-17-star",
      variantIndex: 3,
    }));

    render(<DailyCardExperience storageScope="guest" />);

    await screen.findByRole("button", { name: "숨은 카드 1" });
    expect(localStorage.getItem(currentOtherAccountKey)).not.toBeNull();
    expect(localStorage.getItem(staleOtherAccountKey)).toBeNull();
  });

  it("does not persist or restore a result when the viewer identity is unavailable", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({
      selection: {
        dateKst: getKoreanDate(),
        cardId: "major-17-star",
        variantIndex: 3,
      },
    }));
    const firstView = render(<DailyCardExperience storageScope={null} />);

    fireEvent.click(await screen.findByRole("button", { name: "숨은 카드 3" }));
    fireEvent.click(screen.getByRole("button", { name: "이 카드로 확인" }));
    expect(await screen.findByText("오늘의 카드 · 별")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(localStorage.length).toBe(0);

    firstView.unmount();
    render(<DailyCardExperience storageScope={null} />);

    expect(await screen.findByRole("button", { name: "숨은 카드 1" })).toBeInTheDocument();
    expect(screen.queryByText("오늘의 카드 · 별")).not.toBeInTheDocument();
  });

  it("keeps an unavailable viewer result on same-day visibility changes until Korean midnight", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-25T14:59:58.000Z"));
    vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({
      selection: {
        dateKst: "2026-08-25",
        cardId: "major-17-star",
        variantIndex: 3,
      },
    }));
    render(<DailyCardExperience storageScope={null} />);

    fireEvent.click(screen.getByRole("button", { name: "숨은 카드 3" }));
    fireEvent.click(screen.getByRole("button", { name: "이 카드로 확인" }));
    await act(() => Promise.resolve());
    expect(screen.getByText("오늘의 카드 · 별")).toBeInTheDocument();

    act(() => document.dispatchEvent(new Event("visibilitychange")));
    expect(screen.getByText("오늘의 카드 · 별")).toBeInTheDocument();

    await act(() => vi.advanceTimersByTimeAsync(2_000));
    expect(screen.getByRole("button", { name: "숨은 카드 1" })).toBeInTheDocument();
    expect(screen.queryByText("오늘의 카드 · 별")).not.toBeInTheDocument();
  });

  it("reuses the same draw id when the selection response is lost", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch")
      .mockRejectedValueOnce(new TypeError("response lost"))
      .mockResolvedValueOnce(Response.json({
        selection: {
          dateKst: getKoreanDate(),
          cardId: "major-19-sun",
          variantIndex: 0,
        },
      }));
    render(<DailyCardExperience storageScope="guest" />);

    fireEvent.click(await screen.findByRole("button", { name: "숨은 카드 2" }));
    fireEvent.click(screen.getByRole("button", { name: "이 카드로 확인" }));
    fireEvent.click(await screen.findByRole("button", { name: "이 카드로 확인" }));

    expect(await screen.findByText("오늘의 카드 · 태양")).toBeInTheDocument();
    const first = JSON.parse(String(fetchMock.mock.calls[0][1]?.body));
    const second = JSON.parse(String(fetchMock.mock.calls[1][1]?.body));
    expect(first.drawId).toBe(drawId);
    expect(second.drawId).toBe(drawId);
  });

  it("reschedules expiration across consecutive Korean midnights", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-25T14:59:59.000Z"));
    localStorage.setItem(guestStorageKey, JSON.stringify({
      schemaVersion: 1,
      contentVersion: DAILY_CARD_CONTENT_VERSION,
      dateKst: "2026-08-25",
      drawId,
      cardId: "major-19-sun",
      variantIndex: 0,
    }));
    vi.spyOn(globalThis, "fetch").mockImplementation(async () => Response.json({
      selection: {
        dateKst: getKoreanDate(),
        cardId: "major-17-star",
        variantIndex: 3,
      },
    }));
    render(<DailyCardExperience storageScope="guest" />);

    expect(screen.getByText("오늘의 카드 · 태양")).toBeInTheDocument();
    await act(() => vi.advanceTimersByTimeAsync(1_000));
    expect(screen.getByRole("button", { name: "숨은 카드 1" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "숨은 카드 2" }));
    fireEvent.click(screen.getByRole("button", { name: "이 카드로 확인" }));
    await act(async () => undefined);
    expect(screen.getByText("오늘의 카드 · 별")).toBeInTheDocument();

    await act(() => vi.advanceTimersByTimeAsync(24 * 60 * 60 * 1_000));
    expect(screen.getByRole("button", { name: "숨은 카드 1" })).toBeInTheDocument();
    expect(screen.queryByText("오늘의 카드 · 별")).not.toBeInTheDocument();
  });

  it("discards a previous-day response that arrives after Korean midnight", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-25T14:59:59.500Z"));
    let resolveFetch!: (response: Response) => void;
    vi.spyOn(globalThis, "fetch").mockReturnValue(new Promise((resolve) => {
      resolveFetch = resolve;
    }));
    render(<DailyCardExperience storageScope="guest" />);

    fireEvent.click(screen.getByRole("button", { name: "숨은 카드 3" }));
    fireEvent.click(screen.getByRole("button", { name: "이 카드로 확인" }));
    await act(() => vi.advanceTimersByTimeAsync(1_000));
    await act(async () => resolveFetch(Response.json({
      selection: {
        dateKst: "2026-08-25",
        cardId: "major-17-star",
        variantIndex: 3,
      },
    })));

    expect(screen.getByRole("button", { name: "숨은 카드 1" })).toBeInTheDocument();
    expect(screen.queryByText("오늘의 카드 · 별")).not.toBeInTheDocument();
    expect(localStorage.getItem(guestStorageKey)).toBeNull();
  });
});
