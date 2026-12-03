import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ZodiacShareButton, zodiacShareUrl } from "./zodiac-share-button";

const SUMMARY = "눈치와 재치로 미묘한 자리도 부드럽게 풀어 가는 해예요.";
const SHARE_URL = `${window.location.origin}/zodiac/rat?utm_source=share&utm_medium=zodiac&utm_campaign=2027_zodiac&utm_content=rat`;

function renderButton() {
  render(<ZodiacShareButton name="쥐띠" slug="rat" summary={SUMMARY} year={2027} />);
  return screen.getByRole("button", { name: "쥐띠 운세 공유하기" });
}

function setNavigator(key: "share" | "clipboard", value: unknown) {
  Object.defineProperty(navigator, key, { configurable: true, value });
}

function setTouchDevice(touch: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: query === "(pointer: coarse)" && touch }));
}

describe("ZodiacShareButton", () => {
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

  it("tags the sign's address with the share campaign", () => {
    expect(zodiacShareUrl("https://www.myeongro.com", "tiger", 2027)).toBe(
      "https://www.myeongro.com/zodiac/tiger?utm_source=share&utm_medium=zodiac&utm_campaign=2027_zodiac&utm_content=tiger",
    );
  });

  it("opens the phone's share sheet with the year, sign and summary", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    setNavigator("share", share);

    fireEvent.click(renderButton());

    await waitFor(() => expect(window.gtag).toHaveBeenCalled());
    expect(share).toHaveBeenCalledWith({ title: "2027 쥐띠 신년운세", text: `2027 쥐띠 신년운세: ${SUMMARY}`, url: SHARE_URL });
    expect(window.gtag).toHaveBeenCalledWith("event", "share", { method: "share_sheet", content_type: "zodiac_fortune", zodiac_sign: "rat" });
  });

  it("copies the tagged link on a desktop", async () => {
    setTouchDevice(false);
    const share = vi.fn();
    setNavigator("share", share);
    const writeText = vi.fn().mockResolvedValue(undefined);
    setNavigator("clipboard", { writeText });

    fireEvent.click(renderButton());

    expect(await screen.findByText("링크를 복사했어요")).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(SHARE_URL);
    expect(share).not.toHaveBeenCalled();
    expect(window.gtag).toHaveBeenCalledWith("event", "share", { method: "copy_link", content_type: "zodiac_fortune", zodiac_sign: "rat" });
  });

  it("treats closing the share sheet as no error", async () => {
    const share = vi.fn().mockRejectedValue(new DOMException("closed", "AbortError"));
    setNavigator("share", share);

    const button = renderButton();
    fireEvent.click(button);

    await waitFor(() => expect(button).not.toHaveAttribute("aria-disabled"));
    expect(share).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(window.gtag).not.toHaveBeenCalled();
  });

  it("shows the tagged link to copy by hand when copying fails", async () => {
    setTouchDevice(false);
    setNavigator("clipboard", { writeText: vi.fn().mockRejectedValue(new Error("denied")) });

    fireEvent.click(renderButton());

    expect(await screen.findByRole("alert")).toHaveTextContent("자동으로 복사하지 못했어요");
    expect(screen.getByLabelText("공유 링크")).toHaveValue(SHARE_URL);
    expect(screen.getByRole("button", { name: "링크 복사" })).toBeInTheDocument();
  });
});
