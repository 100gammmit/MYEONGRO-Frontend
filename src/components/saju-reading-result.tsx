import Link from "next/link";
import type { ReactNode } from "react";

import {
  calculationBasisText,
  type SajuCalculationSnapshot,
  type SajuEvidenceKey,
  type SajuReadingView,
} from "@/domain/saju/result";
import {
  fortuneReadingModeLabel,
  redirectedReadingNotice,
  sajuFocusAreaLabel,
  sajuReadingModeNotice,
} from "@/domain/reading/reading-mode";

import { ReadingCrossLink } from "./reading-cross-link";
import { ReadingModeNotice } from "./reading-mode-notice";
import { ReadingResultHeader } from "./reading-result-header";
import { SajuCalculationExplorer } from "./saju-calculation-explorer";

const ELEMENT_LABELS: Record<string, string> = {
  wood: "목",
  fire: "화",
  earth: "토",
  metal: "금",
  water: "수",
};

const ELEMENT_ORDER = ["wood", "fire", "earth", "metal", "water"] as const;

// The snapshot keeps relation kinds as codes; these are the names the interpretation prompt uses too.
const RELATION_LABELS: Record<string, string> = {
  stem_combination: "천간의 합",
  stem_clash: "천간의 충",
  branch_combination: "지지의 합",
  branch_clash: "지지의 충",
  branch_harm: "지지의 해",
  branch_break: "지지의 파",
  branch_punishment: "지지의 형",
};

const FLOW_COUNT_WORDS: Readonly<Record<number, string>> = { 3: "세", 4: "네", 5: "다섯", 6: "여섯" };

export const LIMITATION_COPY: Record<string, { title: string; body: string }> = {
  BIRTH_TIME_UNKNOWN: {
    title: "출생 시각 미상",
    body: "시주와 시간에 따라 달라질 수 있는 해석은 확정하지 않았어요.",
  },
  APPROXIMATE_BIRTH_TIME: {
    title: "대략적인 출생 시각",
    body: "입력 시각의 앞뒤 60분 후보에서 공통된 계산만 사용했어요.",
  },
  YEAR_PILLAR_UNCERTAIN: { title: "연주 경계 가능성", body: "후보 시각에 따라 연주가 달라져 확정하지 않았어요." },
  MONTH_PILLAR_UNCERTAIN: { title: "월주 경계 가능성", body: "후보 시각에 따라 월주가 달라져 확정하지 않았어요." },
  DAY_PILLAR_UNCERTAIN: { title: "일주 경계 가능성", body: "후보 시각에 따라 일주가 달라져 확정하지 않았어요." },
  TIME_PILLAR_UNCERTAIN: { title: "시주 불확실", body: "후보 시각에 따라 시주가 달라져 결과에서 제외했어요." },
  LUCK_CYCLE_UNCERTAIN: { title: "대운 불확실", body: "후보 시각에 따라 대운이 달라져 하나로 확정하지 않았어요." },
  LUCK_DIRECTION_UNSPECIFIED: { title: "대운 계산 기준 미지정", body: "대운은 제외하고 원국과 해당 연도 흐름만 해석했어요." },
  DST_GAP_SKIPPED: { title: "과거 표준시 공백", body: "당시 존재하지 않았던 민간시각 후보는 계산에서 제외했어요." },
  DST_OVERLAP_AMBIGUOUS: { title: "과거 표준시 중복", body: "두 번 존재했던 민간시각 후보를 모두 비교해 공통된 계산만 사용했어요." },
};

export function SajuReadingResult({
  view,
  backHref = "/",
  backLabel = "홈으로",
  footer,
}: {
  view: SajuReadingView;
  backHref?: string;
  backLabel?: string;
  footer?: ReactNode;
}) {
  const snapshot = view.input.calculationSnapshot;
  const basisText = calculationBasisText(snapshot.calculationBasis);
  const isVersionFive = view.schemaVersion === 5 || view.schemaVersion === 6;
  const currentLuck = "currentLuckCycle" in snapshot
    ? snapshot.currentLuckCycle
    : "luckCycle" in snapshot ? snapshot.luckCycle?.periods.find(
      (period) => period.startYear <= snapshot.targetYear && snapshot.targetYear <= period.endYear,
    ) : undefined;
  // What kind of saju reading this is, read left to right in the header beside the year.
  const resultMeta = view.result.readingMode === "standard"
    ? isVersionFive ? ["AI 사주"] : ["AI 사주", sajuFocusAreaLabel(view.input.focusArea)]
    : ["AI 사주", fortuneReadingModeLabel(view.result.readingMode)];
  const modeNotice = isVersionFive
    ? redirectedReadingNotice(view.result.readingMode, view.result.questionRedirected)
    : sajuReadingModeNotice(
        view.input.focusArea,
        view.result.readingMode,
        view.result.questionRedirected,
      );

  const flows = [
    ...view.result.natalSections.map((section) => ({ ...section, id: `saju-${section.id}` })),
    { ...view.result.annualReading, id: "saju-annual" },
  ];
  const flowsTitle = FLOW_COUNT_WORDS[flows.length] ? `${FLOW_COUNT_WORDS[flows.length]} 가지 흐름` : "흐름 해석";

  return (
    <article className="saju-result page-width">
      <ReadingResultHeader
        backHref={backHref}
        backLabel={backLabel}
        meta={[...resultMeta, `${snapshot.targetYear}년`]}
        title={view.result.title}
      >
        <ReadingModeNotice notice={modeNotice} />
      </ReadingResultHeader>

      <nav aria-label="사주 리딩 목차" className="saju-result-toc">
        <a href="#saju-answer">질문 해석과 요약</a>
        <a href="#saju-flows">{flowsTitle}</a>
        <a href="#saju-calculation">명식과 계산 기준</a>
        <a href="#saju-limitations">계산 제한사항</a>
      </nav>

      {/* The answer to the question and the summary come first; how they were read follows. */}
      <section className="result-answer saju-answer" id="saju-answer" aria-label="질문 해석과 리딩 요약">
        <div id="saju-question" tabIndex={-1}>
          <p className="result-answer-label">질문 해석</p>
          <h2>{view.result.questionReading.heading}</h2>
          <p>{view.result.questionReading.body}</p>
          <EvidenceDetails evidenceKeys={view.result.questionReading.evidenceKeys} snapshot={snapshot} />
        </div>
        <div className="saju-answer-summary" id="saju-summary">
          <h2 className="result-answer-label">리딩 요약</h2>
          <p>{view.result.summary}</p>
        </div>
      </section>

      {snapshot.limitations.length > 0 ? (
        <aside className="saju-limitation-summary">
          <div>
            <strong>확정할 수 있는 범위만 읽었어요</strong>
            <span>{snapshot.limitations.map((code) => LIMITATION_COPY[code]?.title ?? "추가 계산 제한사항").join(", ")}</span>
          </div>
          <a href="#saju-limitations">계산 제한사항</a>
        </aside>
      ) : null}

      <section className="saju-flows" id="saju-flows" aria-labelledby="saju-flows-title">
        <h2 id="saju-flows-title">{flowsTitle}</h2>
        <p className="saju-flows-lead">명식에서 읽은 성향과 {snapshot.targetYear}년의 흐름이에요.</p>
        {flows.map((flow) => (
          <section id={flow.id} key={flow.id} tabIndex={-1}>
            <h3>{flow.heading}</h3>
            <p>{flow.body}</p>
            <EvidenceDetails evidenceKeys={flow.evidenceKeys} snapshot={snapshot} />
          </section>
        ))}
      </section>

      <section className="saju-calculation" id="saju-calculation">
        <div className="saju-section-heading">
          <h2>명식과 계산 기준</h2>
          <p>가능한 출생 시각 후보에서 공통으로 확인된 계산만 표시합니다.</p>
        </div>
        <SajuCalculationExplorer key={view.id} snapshot={snapshot} links={[
          ...flows,
          { ...view.result.questionReading, id: "saju-question" },
        ]} />
        <dl className="saju-calculation-facts">
          {snapshot.dayMaster ? <div><dt>일간</dt><dd>{snapshot.dayMaster}</dd></div> : null}
          <div><dt>오행 분포</dt><dd>{elementBalanceText(snapshot)}</dd></div>
          <div><dt>{snapshot.targetYear}년 세운</dt><dd>{annualFortuneText(snapshot)}</dd></div>
          {currentLuck ? <div><dt>현재 대운</dt><dd>{currentLuck.ganZhi} ({currentLuck.startYear}-{currentLuck.endYear})</dd></div> : null}
        </dl>
        <details className="saju-calculation-meta">
          <summary>계산 버전과 시간 기준 보기</summary>
          <dl>
            {basisText ? <div><dt>계산 기준</dt><dd>{basisText}</dd></div> : null}
            <div><dt>계산 규칙</dt><dd>{snapshot.calculationVersion}</dd></div>
            <div><dt>계산 엔진</dt><dd>{snapshot.engine} {snapshot.engineVersion}</dd></div>
            {!isVersionFive && "precision" in snapshot.uncertainty ? (
              <div><dt>출생 시각 정확도</dt><dd>{legacyUncertaintyText(snapshot.uncertainty)}</dd></div>
            ) : null}
          </dl>
        </details>
      </section>

      <section className="saju-limitations" id="saju-limitations">
        <h2>계산 제한사항</h2>
        {snapshot.limitations.length > 0 ? (
          <ul>
            {snapshot.limitations.map((code) => {
              const copy = LIMITATION_COPY[code] ?? {
                title: "추가 계산 제한사항",
                body: "일부 계산은 확정할 수 있는 범위만 결과에 반영했어요.",
              };
              return <li key={code}><strong>{copy.title}</strong><span>{copy.body}</span></li>;
            })}
          </ul>
        ) : <p>현재 기록에는 별도의 계산 제한사항이 없습니다.</p>}
      </section>

      <p className="reading-disclaimer">{view.result.disclaimer}</p>
      <div className="result-actions saju-result-actions">
        <Link className="primary-button" href="/saju">새 사주 리딩</Link>
        <Link className="secondary-button" href="/records">내 기록 보기</Link>
      </div>
      <ReadingCrossLink to="tarot" />
      {footer}
    </article>
  );
}

function EvidenceDetails({
  evidenceKeys,
  snapshot,
}: {
  evidenceKeys: SajuEvidenceKey[];
  snapshot: SajuCalculationSnapshot;
}) {
  return (
    <details className="saju-evidence">
      <summary>계산 근거 보기</summary>
      <ul>{evidenceKeys.map((key) => <li key={key}>{evidenceText(key, snapshot)}</li>)}</ul>
    </details>
  );
}

function evidenceText(key: SajuEvidenceKey, snapshot: SajuCalculationSnapshot): string {
  const confirmed = Object.values(snapshot.pillars).filter((pillar) => pillar !== null);
  switch (key) {
    case "pillars": return `확정된 기둥 ${confirmed.map((pillar) => pillar?.ganZhi).join(" · ")}`;
    case "dayMaster": return snapshot.dayMaster
      ? `일간 ${snapshot.dayMaster}`
      : "일간 미확정 · 출생 시각 후보에 따라 달라져요";
    case "elementBalance": return `오행 분포 ${elementBalanceText(snapshot)}`;
    case "tenGods": return "확정된 기둥에 연결된 십성 관계";
    case "interactions": return snapshot.relations.length > 0
      ? `합·충 관계 ${snapshot.relations.map((relation) => (
        `${RELATION_LABELS[relation.type] ?? relation.type}(${relation.members.join("·")})`
      )).join(", ")}`
      : "확정된 합·충 관계 없음";
    case "currentLuckCycle": return "현재 연도에 해당하는 대운 흐름";
    case "annualFlow": return `${snapshot.targetYear}년 세운 ${annualFortuneText(snapshot)}`;
    case "limitations": return "계산에서 확정하지 않은 항목과 적용 한계";
    case "uncertainty": return "계산에서 값이 달라진 항목은 확정하지 않음";
  }
}

// Elements are counted from the fixed pillars only, so a missing pillar makes the balance partial.
function elementBalanceText(snapshot: SajuCalculationSnapshot): string {
  const counts = ELEMENT_ORDER
    .filter((element) => element in snapshot.fiveElements)
    .map((element) => `${ELEMENT_LABELS[element]} ${snapshot.fiveElements[element]}`)
    .join(" · ");
  const fixedPillars = Object.values(snapshot.pillars).filter((pillar) => pillar !== null).length;
  return fixedPillars < 4 ? `${counts} (확정된 기둥 기준)` : counts;
}

function annualFortuneText(snapshot: SajuCalculationSnapshot): string {
  const annual = snapshot.annualFortune;
  if (!annual) return "후보에서 공통된 연간 흐름";
  // Without a fixed day master the ten god of the year differs across birth-time candidates.
  return annual.stemTenGod ? `${annual.ganZhi} · ${annual.stemTenGod}` : annual.ganZhi;
}

function legacyUncertaintyText(uncertainty: { precision: string; candidateCount: number }): string {
  const precision = uncertainty.precision === "exact"
    ? "정확한 시각"
    : uncertainty.precision === "approximate"
      ? "대략적인 시각"
      : "시간 미상";
  return `${precision} · 후보 ${uncertainty.candidateCount.toLocaleString("ko-KR")}개`;
}
