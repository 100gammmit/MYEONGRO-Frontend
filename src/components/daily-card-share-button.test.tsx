import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getDailyCardContent } from "@/domain/daily-card-free";

import { DailyCardShareButton } from "./daily-card-share-button";

const content = getDailyCardContent("major-17-star", 2)!;
const SHARE_PATH = "/tarot/daily/AbCdEf1234";

const cardButton = <DailyCardShareButton cardId="major-17-star" content={content} variantIndex={2} />;

async function renderReadyButton() {
  render(cardButton);
  return screen.findByRole("button", { name: "오늘의 카드 공유하기" });
}

function mockShareApi(response: Response = Response.json({ path: SHARE_PATH })) {
  return vi.spyOn(globalThis, "fetch").mockResolvedValue(response);
}

function setNavigator(key: "share" | "clipboard", value: unknown) {
  Object.defineProperty(navigator, key, { configurable: true, value });
}

// Touch-first screens match "(pointer: coarse)"; a mouse-driven desktop does not.
function setTouchDevice(touch: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: query === "(pointer: coarse)" && touch }));
}

describe("DailyCardShareButton", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    setNavigator("share", undefined);
    setNavigator("clipboard", undefined);
    setTouchDevice(true);
    window.gtag = vi.fn();
  });

  afterEach(() => {
    setNavigator("share", undefined);
    setNavigator("clipboard", undefined);
    vi.unstubAllGlobals();
    delete window.gtag;
  });

  it("copies the link on a desktop even when the browser offers a share sheet", async () => {
    setTouchDevice(false);
    mockShareApi();
    const share = vi.fn().mockResolvedValue(undefined);
    setNavigator("share", share);
    const writeText = vi.fn().mockResolvedValue(undefined);
    setNavigator("clipboard", { writeText });

    fireEvent.click(await renderReadyButton());

    expect(await screen.findByText("링크를 복사했어요")).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(`${window.location.origin}${SHARE_PATH}`);
    expect(share).not.toHaveBeenCalled();
    expect(window.gtag).toHaveBeenCalledWith("event", "share", { method: "copy_link", content_type: "daily_card" });
  });

  it("asks for this result's link and opens the phone's share sheet", async () => {
    const fetchMock = mockShareApi();
    const share = vi.fn().mockResolvedValue(undefined);
    setNavigator("share", share);

    fireEvent.click(await renderReadyButton());

    await waitFor(() => expect(share).toHaveBeenCalledTimes(1));
    expect(JSON.parse(String(fetchMock.mock.calls[0][1]?.body))).toEqual({ cardId: "major-17-star", variantIndex: 2 });
    expect(share).toHaveBeenCalledWith({
      title: "오늘의 카드: 별",
      text: `오늘의 카드: 별 · ${content.title}`,
      url: `${window.location.origin}${SHARE_PATH}`,
    });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    await waitFor(() => expect(window.gtag).toHaveBeenCalledWith(
      "event", "share", { method: "share_sheet", content_type: "daily_card" },
    ));
  });

  it("fetches the link as the result shows, so the click opens the sheet at once", async () => {
    const fetchMock = mockShareApi();
    const share = vi.fn().mockResolvedValue(undefined);
    setNavigator("share", share);

    const button = await renderReadyButton();
    await act(async () => {
      fireEvent.click(button);
      expect(share).toHaveBeenCalledTimes(1);
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
  });

  it("offers a separate copy action after the share sheet is refused", async () => {
    mockShareApi();
    setNavigator("share", vi.fn().mockRejectedValue(new DOMException("no gesture", "NotAllowedError")));
    const writeText = vi.fn().mockResolvedValue(undefined);
    setNavigator("clipboard", { writeText });

    const button = await renderReadyButton();
    button.focus();
    fireEvent.click(button);

    const copy = await screen.findByRole("button", { name: "링크 복사" });
    expect(button).toHaveFocus();
    expect(screen.getByRole("textbox", { name: "공유 링크" })).toHaveValue(`${window.location.origin}${SHARE_PATH}`);
    expect(writeText).not.toHaveBeenCalled();
    expect(window.gtag).not.toHaveBeenCalled();
    copy.focus();
    fireEvent.click(copy);
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(await screen.findByText("링크를 복사했어요")).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(`${window.location.origin}${SHARE_PATH}`);
    expect(copy).toHaveFocus();
    expect(window.gtag).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it.each(["denied", "unavailable"])("keeps a selectable URL when clipboard access is %s", async (access) => {
    mockShareApi();
    if (access === "denied") {
      setNavigator("clipboard", { writeText: vi.fn().mockRejectedValue(new DOMException("denied", "NotAllowedError")) });
    }
    fireEvent.click(await renderReadyButton());

    expect(await screen.findByRole("alert")).toHaveTextContent("아래 링크를 직접 복사해 주세요.");
    const url = screen.getByRole<HTMLInputElement>("textbox", { name: "공유 링크" });
    expect(url).toHaveAttribute("readonly");
    url.focus();
    expect(url.selectionStart).toBe(0);
    expect(url.selectionEnd).toBe(url.value.length);
    expect(window.gtag).not.toHaveBeenCalled();
  });

  it("treats closing the share sheet as no error", async () => {
    mockShareApi();
    setNavigator("share", vi.fn().mockRejectedValue(new DOMException("closed", "AbortError")));

    const button = await renderReadyButton();
    button.focus();
    fireEvent.click(button);

    await waitFor(() => expect(button).not.toHaveAttribute("aria-disabled"));
    expect(button).toHaveFocus();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.queryByRole("textbox", { name: "공유 링크" })).not.toBeInTheDocument();
    expect(window.gtag).not.toHaveBeenCalled();
  });

  it("copies the link where there is no share sheet", async () => {
    mockShareApi();
    const writeText = vi.fn().mockResolvedValue(undefined);
    setNavigator("clipboard", { writeText });

    fireEvent.click(await renderReadyButton());

    expect(await screen.findByText("링크를 복사했어요")).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(`${window.location.origin}${SHARE_PATH}`);
    await waitFor(() => expect(screen.queryByText("링크를 복사했어요")).not.toBeInTheDocument(), { timeout: 4000 });
  });

  it("retries a failed lookup and waits for a fresh sharing click", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(Response.json({ path: SHARE_PATH }));
    const share = vi.fn().mockResolvedValue(undefined);
    setNavigator("share", share);
    render(cardButton);

    const retry = await screen.findByRole("button", { name: "공유 링크 다시 불러오기" });
    expect(screen.getByRole("alert")).toHaveTextContent("공유 링크를 만들지 못했어요.");
    retry.focus();
    fireEvent.click(retry);
    const ready = await screen.findByRole("button", { name: "오늘의 카드 공유하기" });
    expect(ready).toBe(retry);
    expect(ready).toHaveFocus();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(share).not.toHaveBeenCalled();
    await act(async () => {
      fireEvent.click(ready);
      expect(share).toHaveBeenCalledTimes(1);
    });
  });

  it("keeps focus and does not queue sharing while the link is loading", async () => {
    let resolve!: (response: Response) => void;
    const fetchMock = vi.spyOn(globalThis, "fetch").mockReturnValue(new Promise((done) => { resolve = done; }));
    const share = vi.fn().mockResolvedValue(undefined);
    setNavigator("share", share);
    render(cardButton);

    const button = screen.getByRole("button", { name: "공유 링크 준비 중" });
    button.focus();
    fireEvent.click(button);
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-disabled", "true");
    expect(button).toHaveFocus();
    resolve(Response.json({ path: SHARE_PATH }));

    expect(await screen.findByRole("button", { name: "오늘의 카드 공유하기" })).toBe(button);
    expect(button).toHaveFocus();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(share).not.toHaveBeenCalled();
  });

  it("aborts obsolete lookups and ignores their late responses", async () => {
    let resolveOld!: (response: Response) => void;
    const fetchMock = vi.spyOn(globalThis, "fetch")
      .mockReturnValueOnce(new Promise((resolve) => { resolveOld = resolve; }))
      .mockResolvedValueOnce(Response.json({ path: "/tarot/daily/NewCard1234" }));
    const share = vi.fn().mockResolvedValue(undefined);
    setNavigator("share", share);
    const { rerender, unmount } = render(cardButton);
    rerender(<DailyCardShareButton cardId="major-17-star" content={getDailyCardContent("major-17-star", 1)!} variantIndex={1} />);

    expect(fetchMock.mock.calls[0][1]?.signal?.aborted).toBe(true);
    const button = await screen.findByRole("button", { name: "오늘의 카드 공유하기" });
    await act(async () => resolveOld(Response.json({ path: SHARE_PATH })));
    await act(async () => fireEvent.click(button));
    expect(share).toHaveBeenCalledWith(expect.objectContaining({ url: `${window.location.origin}/tarot/daily/NewCard1234` }));
    unmount();
    expect(fetchMock.mock.calls[1][1]?.signal?.aborted).toBe(true);
  });
});
