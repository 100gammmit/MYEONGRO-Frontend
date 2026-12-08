import type { Metadata } from "next";
import Link from "next/link";
import { PrivacyDocument } from "@/components/consent-document-content";
import { AWS_PRIVACY_EFFECTIVE_DATE, MAC_PRIVACY_RELEASE } from "@/domain/consent/documents";
import { getPublishedAwsPrivacyArchiveEnd } from "@/domain/consent/mac-privacy-release";
import { publicPageMetadata } from "@/infrastructure/site-metadata";
import { AwsPrivacy20261204 } from "./aws-2026-12-04";

const currentMetadata = publicPageMetadata(
  "/privacy",
  "개인정보 처리방침 | 명로",
  "명로의 개인정보 처리 항목과 보유기간, 외부 처리, 삭제·동의 철회 및 권리행사 방법을 확인하세요.",
);

type PrivacyPageProps = { searchParams: Promise<{ version?: string | string[] }> };

const awsArchiveEnd = getPublishedAwsPrivacyArchiveEnd();

function isPreviousVersion(version: string | string[] | undefined) {
  return awsArchiveEnd !== null && version === AWS_PRIVACY_EFFECTIVE_DATE;
}

export async function generateMetadata({ searchParams }: PrivacyPageProps): Promise<Metadata> {
  if (!isPreviousVersion((await searchParams).version)) return currentMetadata;
  return {
    ...currentMetadata,
    title: `이전 개인정보 처리방침 (${AWS_PRIVACY_EFFECTIVE_DATE}판) | 명로`,
  };
}

export default async function PrivacyPage({ searchParams }: PrivacyPageProps) {
  const showingPrevious = isPreviousVersion((await searchParams).version);
  return (
    <article className="flow-page page-width legal">
      <h1>{showingPrevious ? `이전 개인정보 처리방침 (${AWS_PRIVACY_EFFECTIVE_DATE}판)` : "개인정보 처리방침"}</h1>
      {showingPrevious && <p><Link href="/privacy">최신 개인정보 처리방침 보기</Link></p>}
      {awsArchiveEnd && (
        <section>
          <h2>{showingPrevious ? "이전판 적용기간" : "이전 개인정보 처리방침"}</h2>
          {!showingPrevious && (
            <p><Link href={`/privacy?version=${AWS_PRIVACY_EFFECTIVE_DATE}`}>개인정보 처리방침 {AWS_PRIVACY_EFFECTIVE_DATE}판 전문 보기</Link></p>
          )}
          <p>적용기간: <time dateTime={AWS_PRIVACY_EFFECTIVE_DATE}>{AWS_PRIVACY_EFFECTIVE_DATE}</time>부터{" "}
            <time dateTime={awsArchiveEnd}>{awsArchiveEnd}</time> 시행 직전까지 (한국 시간)</p>
        </section>
      )}
      {showingPrevious ? <AwsPrivacy20261204 /> : <PrivacyDocument macRelease={MAC_PRIVACY_RELEASE} />}
    </article>
  );
}
