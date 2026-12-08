import { createHash } from "node:crypto";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import PrivacyPage, { generateMetadata } from "./page";

// Exercise the actual route with a synthetic approval, without changing the source release value.
vi.mock("@/domain/consent/mac-privacy-release", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domain/consent/mac-privacy-release")>();
  return {
    ...actual,
    getPublishedAwsPrivacyArchiveEnd: () => "2099-01-01",
    getPublishedMacPrivacyRelease: () => ({
      // The current date may move forward; the archived range must not move with it.
      effectiveDate: "2099-02-01",
      cloudflare: {
        recipient: "이력 검증용 합성 수탁자",
        contact: "history@example.test",
        processingCountries: "합성 처리 국가",
        transferBasis: "합성 이전 근거",
        retention: "합성 보유 조건",
      },
    }),
  };
});

describe("published privacy policy history", () => {
  it("links the latest public version to the prior full text and its period", async () => {
    render(await PrivacyPage({ searchParams: Promise.resolve({}) }));
    expect(screen.getByRole("heading", { name: "Cloudflare를 통한 API 요청 처리" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "개인정보 처리방침 2026-12-04판 전문 보기" }))
      .toHaveAttribute("href", "/privacy?version=2026-12-04");
    expect(screen.getByText(/적용기간:/))
      .toHaveTextContent("2026-12-04부터 2099-01-01 시행 직전까지");
  });

  it("serves the prior AWS policy with a distinct title and a path back", async () => {
    const props = { searchParams: Promise.resolve({ version: "2026-12-04" }) };
    const { container } = render(await PrivacyPage(props));
    expect((await generateMetadata(props)).title).toBe("이전 개인정보 처리방침 (2026-12-04판) | 명로");
    expect(screen.getByRole("heading", { level: 1, name: "이전 개인정보 처리방침 (2026-12-04판)" }))
      .toBeInTheDocument();
    expect(screen.getByText(/적용기간:/))
      .toHaveTextContent("2026-12-04부터 2099-01-01 시행 직전까지");
    expect(screen.getByRole("link", { name: "최신 개인정보 처리방침 보기" })).toHaveAttribute("href", "/privacy");
    expect(screen.getByText("문서 버전 2026-12-04 · 시행일 2026-12-04")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "AWS 인프라의 국외 처리" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Cloudflare를 통한 API 요청 처리" })).not.toBeInTheDocument();
    // The frozen archive's text must remain identical to the built 2026-12-04 policy.
    const archive = container.querySelector(".consent-document-content")!;
    expect(createHash("sha256").update(archive.textContent!).digest("hex"))
      .toBe("a77623e0453edae8f80d5d69cf05a9c762963a70ba4bfddc3d4485d6d4592c1b");
  });

  it("does not select the archived version for a repeated parameter", async () => {
    const props = { searchParams: Promise.resolve({ version: ["2026-12-04", "2099-01-01"] }) };
    render(await PrivacyPage(props));
    expect(screen.getByRole("heading", { level: 1, name: "개인정보 처리방침" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "최신 개인정보 처리방침 보기" })).not.toBeInTheDocument();
  });
});
