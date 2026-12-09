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

// This release is prepared on a dedicated branch; merging and publishing are separate.
// Public sources describe the processing scope and contact, not account-specific DPA applicability:
// https://www.cloudflare.com/cloudflare-customer-dpa/#annex-1
// https://developers.cloudflare.com/tunnel/concepts/routing/
// https://www.cloudflare.com/trust-hub/south-korea-pipa/
// If publication slips before the first release, confirm both dates together.
// Once published, keep this archive end fixed for later revisions.
const publication: { readonly approvedRelease: MacPrivacyPublication | null } = {
  approvedRelease: {
    release: {
      effectiveDate: "2026-12-09",
      cloudflare: {
        recipient: "Cloudflare, Inc.(미국)",
        contact: "101 Townsend Street, San Francisco, CA 94107, USA · legal@cloudflare.com",
        processingCountries:
          "API 요청은 접속 위치와 네트워크 경로에 따라 선택되는 Cloudflare 엣지 데이터센터에서 처리됩니다. 접속 IP 등 일부 요청 메타데이터는 미국·유럽의 데이터센터에서 처리될 수 있습니다.",
        transferBasis:
          "개인정보 보호법 제28조의8 제1항 제3호 가목에 따라, 서비스 이용계약 이행에 필요한 국외 처리위탁에 관한 사항을 이 처리방침에 공개합니다.",
        retention:
          "Cloudflare는 API 요청·응답을 중계합니다. 접속 IP 등 일부 요청 메타데이터를 제한된 기간 동안 처리한다고 안내하며, 해당 안내에는 구체적인 기간이 명시되어 있지 않습니다.",
      },
    },
    awsPrivacyEffectiveUntil: "2026-12-09",
  },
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
