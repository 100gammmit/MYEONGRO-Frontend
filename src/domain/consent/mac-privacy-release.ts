export type MacPrivacyRelease = Readonly<{
  effectiveDate: string;
  cloudflare: Readonly<{
    recipient: string;
    contact: string;
    processingCountries: string;
    transferBasis: string;
    retention: string;
  }>;
}>;

type MacPrivacyPublication = Readonly<{
  release: MacPrivacyRelease;
  awsPrivacyEffectiveUntil: string;
}>;

/*
 * Cloudflare API 개정안 — 발행 검토용 후보. 공개 설정이 아니다.
 *
 * recipient: Cloudflare, Inc.(미국)
 * contact: 101 Townsend Street, San Francisco, CA 94107, USA · legal@cloudflare.com
 *   출처: https://www.cloudflare.com/cloudflare-customer-dpa/#annex-1
 * processingCountries: API 요청은 접속 위치와 네트워크 경로에 따라 선택되는
 *   Cloudflare 엣지 데이터센터에서 처리됩니다. 접속 IP 등 일부 요청 메타데이터는
 *   미국·유럽의 데이터센터에서 처리될 수 있습니다.
 *   출처: https://developers.cloudflare.com/tunnel/concepts/routing/
 *   https://www.cloudflare.com/trust-hub/south-korea-pipa/
 * retention: Cloudflare는 API 요청·응답을 중계합니다. Cloudflare는 접속 IP 등
 *   일부 요청 메타데이터를 제한된 기간 동안 처리한다고 안내하며, 해당 안내에는
 *   구체적인 기간이 명시되어 있지 않습니다.
 *   캐시·로그 내보내기 미사용 및 지정 보안 데이터의 31일 이력 설명은
 *   consent-document-content.tsx에 있으므로 이 필드에 중복해 넣지 않는다.
 * transferBasis (후보): 개인정보 보호법 제28조의8 제1항 제3호 가목에 따른
 *   서비스 계약 이행에 필요한 국외 처리위탁으로서 이 처리방침에 공개합니다.
 *
 * 처리 국가·보유 조건에 관한 고지의 충분성과 이전 근거·보호조치를 확인한 뒤
 * 운영자가 최종 문구·시행일을 승인해야 한다. 그 전에는 approvedRelease를 채우지 않는다.
 */
// Do not configure this release until the operator approves the verified
// account-specific information and effective date after specialist review.
// Null keeps the current AWS document. No environment flag enables a draft.
// Record the first Mac publication here. Once set, do not rewrite its archive end date
// for a subsequent policy; record later publications separately.
const publication: { readonly approvedRelease: MacPrivacyPublication | null } = {
  approvedRelease: null,
};

export function assertMacPrivacyRelease(
  release: MacPrivacyRelease,
  priorEffectiveDate: string,
) {
  const date = new Date(`${release.effectiveDate}T00:00:00Z`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(release.effectiveDate) ||
    !Number.isFinite(date.getTime()) ||
    date.toISOString().slice(0, 10) !== release.effectiveDate ||
    release.effectiveDate <= priorEffectiveDate
  ) {
    throw new Error("Mac privacy release requires a valid new effective date.");
  }
  const { recipient, contact, processingCountries, transferBasis, retention } = release.cloudflare;
  if ([recipient, contact, processingCountries, transferBasis, retention].some(
    (value) => !value?.trim() || /^(?:\[.*\]|draft\b|tbd\b|미확인|미정)/i.test(value.trim()),
  )) {
    throw new Error("Mac privacy release requires verified Cloudflare processing details.");
  }
}

export function getPublishedMacPrivacyRelease(priorEffectiveDate: string): MacPrivacyRelease | null {
  const { approvedRelease } = publication;
  if (approvedRelease !== null) {
    assertMacPrivacyRelease(approvedRelease.release, priorEffectiveDate);
    if (approvedRelease.awsPrivacyEffectiveUntil !== approvedRelease.release.effectiveDate) {
      throw new Error("The AWS privacy archive must end when the first Mac policy takes effect.");
    }
  }
  return approvedRelease?.release ?? null;
}

export function getPublishedAwsPrivacyArchiveEnd(): string | null {
  return publication.approvedRelease?.awsPrivacyEffectiveUntil ?? null;
}
