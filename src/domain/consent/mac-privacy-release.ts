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
