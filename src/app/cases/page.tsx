import type { Metadata } from "next";
import CasesClient from "./CasesClient";
import {
  CASE_ITEMS,
  CASE_CATEGORIES,
  type CaseItem,
  type CaseCategory,
  type PageType,
} from "@/lib/constants";
import { listCases } from "@/lib/sheets";

export const metadata: Metadata = {
  title: "성공사례 | WEFLOW",
  description:
    "PT샵·필라테스·헬스장·보험 설계·법률 사무소 등 다양한 업종의 전환 최적화 사례를 확인하세요.",
};

/**
 * 매 요청마다 시트에서 사례를 읽어온다. 실패하거나 비어있으면 코드 안의 30개 기본 사례 사용.
 * (운영팀이 관리자 페이지에서 직접 추가/수정 가능)
 */
export const revalidate = 0;

export default async function CasesPage() {
  const items = await loadItems();

  return (
    <>
      {/* Hero */}
      <section className="bg-white border-b border-[color:var(--brand-border)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
          <p className="text-[12px] font-medium text-[color:var(--muted)]">
            CASES
          </p>
          <h1 className="mt-2 text-[28px] md:text-[36px] font-extrabold tracking-tight text-[color:var(--brand-charcoal)]">
            업종별 제작 예시
          </h1>
          <p className="mt-3 text-[14px] text-[color:var(--muted)] leading-relaxed max-w-2xl">
            업종 특성에 맞춰서 위플로우가 어떤 방향으로 페이지를 구성하는지 확인하세요.
            카테고리 필터로 원하는 업종 그룹만 골라 볼 수 있습니다.
          </p>
        </div>
      </section>

      {/* Filter + grid */}
      <section className="bg-[color:var(--muted-soft)] border-b border-[color:var(--brand-border)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
          <CasesClient items={items} categories={[...CASE_CATEGORIES]} />
        </div>
      </section>
    </>
  );
}

/**
 * 시트에서 우선 읽고, 실패 또는 비어있으면 코드 안의 기본 사례 반환.
 */
async function loadItems(): Promise<CaseItem[]> {
  try {
    const rows = await listCases();
    if (!rows || rows.length === 0) return CASE_ITEMS;
    const visible = rows.filter((r) => r.visible);
    if (visible.length === 0) return CASE_ITEMS;
    return visible.map(toItem).filter(Boolean) as CaseItem[];
  } catch (err) {
    console.warn("[cases] sheet read failed, fallback to defaults:", err);
    return CASE_ITEMS;
  }
}

function toItem(r: {
  slug: string;
  industry: string;
  category: string;
  pageType: string;
  slogan: string;
  feature1: string;
  feature2: string;
  feature3: string;
}): CaseItem | null {
  if (!r.slug || !r.industry) return null;
  const cat = (CASE_CATEGORIES as readonly string[]).includes(r.category)
    ? (r.category as CaseCategory)
    : "기타";
  const page: PageType =
    r.pageType === "랜딩페이지" ? "랜딩페이지" : "홈페이지";
  const features = [r.feature1, r.feature2, r.feature3]
    .map((f) => f.trim())
    .filter(Boolean);
  // 최소 2개 보장 (디자인 안정성)
  while (features.length < 2) features.push("반응형");
  const f = features.slice(0, 3) as
    | [string, string]
    | [string, string, string];
  return {
    slug: r.slug,
    industry: r.industry,
    category: cat,
    pageType: page,
    slogan: r.slogan || `${r.industry} 맞춤 제작 예시`,
    features: f,
  };
}
