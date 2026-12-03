import Link from "next/link";

const TARGETS = {
  tarot: { href: "/tarot", label: "AI 타로 리딩 보기" },
  saju: { href: "/saju", label: "AI 사주 리딩 보기" },
} as const;

// A quiet link under a finished reading's actions, toward the other kind of AI reading.
export function ReadingCrossLink({ to }: { to: keyof typeof TARGETS }) {
  const target = TARGETS[to];
  return (
    <p className="reading-cross-link">
      <Link href={target.href}>
        {target.label} <span aria-hidden="true">→</span>
      </Link>
    </p>
  );
}
