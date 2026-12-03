import { publicPageMetadata } from "@/infrastructure/site-metadata";
import { TarotExperience } from "@/components/tarot-experience";
import { parseAiTarotSpreadType } from "@/domain/tarot";

export const metadata = publicPageMetadata(
  "/tarot",
  "AI 타로 리딩: 고민·관계·선택 | 명로",
  "연애·일·인간관계 고민을 적고 카드를 고르면, 고민·관계 3장과 선택 5장으로 지금과 다음 전개를 읽어요.",
);

interface TarotPageProps {
  searchParams: Promise<{ spread?: string | string[] }>;
}

// `spread` brings back the AI spread a guest picked before being sent to log in.
export default async function TarotPage({ searchParams }: TarotPageProps) {
  const { spread } = await searchParams;
  const initialSpread = parseAiTarotSpreadType(Array.isArray(spread) ? spread[0] : spread);
  return <TarotExperience initialSpread={initialSpread ?? undefined} />;
}
