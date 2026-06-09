import Link from "next/link";
import type { Metadata } from "next";
import {
  PRODUCT_PLANS,
  CARE_PLANS,
  AD_PLANS,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "제작플랜 & 가격안내 | WEFLOW",
  description:
    "랜딩페이지부터 케어플랜·광고 세팅까지, 합리적인 비용으로 한 번에 진행하는 위플로우 가격 안내.",
};

const FOOTNOTES = [
  "표기 가격은 VAT 포함입니다.",
  "도메인은 고객님 명의로 등록되며 비용은 별도입니다. 위플로우에서 등록 및 연결 세팅은 무료로 지원해 드립니다.",
  "광고비는 고객 계정에서 고객 결제수단으로 직접 결제되며, 위플로우는 운영 및 세팅만 진행합니다.",
  "유지보수는 텍스트·이미지·링크 등 경미한 수정 기준이며, 페이지 추가 및 기능 개발은 별도 비용이 발생할 수 있습니다.",
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white border-b border-[color:var(--brand-border)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
          <p className="text-[12px] font-medium text-[color:var(--muted)]">PRICING</p>
          <h1 className="mt-2 text-[28px] md:text-[36px] font-extrabold tracking-tight text-[color:var(--brand-charcoal)]">
            제작플랜 &amp; 가격안내
          </h1>
          <p className="mt-3 text-[14px] text-[color:var(--muted)] leading-relaxed max-w-2xl">
            제작 — 케어 — 광고 세 가지 영역의 플랜을 한눈에 확인하세요.<br />
            각 영역은 필요한 만큼만 선택해 조합할 수 있습니다.
          </p>
        </div>
      </section>

      {/* 제작 플랜 (3중 택1) */}
      <PlanGroup
        eyebrow="제작 플랜"
        title="START / GROW / MASTER"
        subtitle="필수 선택형 (3중 택1)"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PRODUCT_PLANS.map((p) => (
            <PlanCard
              key={p.id}
              name={p.name}
              features={[...p.features]}
              priceOrigin={p.priceOrigin}
              priceSale={p.priceSale}
              highlight={p.highlight}
            />
          ))}
        </div>
      </PlanGroup>

      {/* 케어 플랜 */}
      <PlanGroup
        eyebrow="케어 플랜"
        title="WE / FLOW / WEFLOW CARE"
        subtitle="제작 후 운영·광고·관리까지 월 단위로"
        muted
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CARE_PLANS.map((p) => (
            <PlanCard
              key={p.id}
              id={`${p.id}-care`}
              name={p.name}
              subtitle={p.subtitle}
              features={[...p.features]}
              priceOrigin={p.priceOrigin}
              priceSale={p.priceSale}
              highlight={p.highlight}
            />
          ))}
        </div>
      </PlanGroup>

      {/* 광고 플랜 */}
      <PlanGroup
        eyebrow="광고 플랜"
        title="네이버 광고 / 당근 플레이스 광고"
        subtitle="키워드 셋팅부터 성과 최적화까지"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {AD_PLANS.map((p) => (
            <PlanCard
              key={p.id}
              name={p.name}
              features={[...p.features]}
              priceOrigin={p.priceOrigin}
              priceSale={p.priceSale}
            />
          ))}
        </div>
      </PlanGroup>

      {/* Footnotes */}
      <section className="bg-[color:var(--muted-soft)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-10 md:py-14">
          <h3 className="text-[14px] font-bold text-[color:var(--brand-charcoal)] mb-3">
            결제 · 도메인 · 광고비 안내
          </h3>
          <ul className="space-y-2">
            {FOOTNOTES.map((f) => (
              <li
                key={f}
                className="flex gap-2 text-[12px] text-[color:var(--muted)] leading-relaxed"
              >
                <span className="text-[color:var(--brand-primary)] mt-[3px] shrink-0">·</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/diagnosis" className="btn-primary">
              무료 진단 후 견적 받기
            </Link>
            <Link href="/reserve" className="btn-outline">
              상담 예약하기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* ───── Section group wrapper ───── */
function PlanGroup({
  eyebrow,
  title,
  subtitle,
  children,
  muted,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <section
      className={`border-b border-[color:var(--brand-border)] ${
        muted ? "bg-[color:var(--muted-soft)]" : "bg-white"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
        <p className="text-[12px] font-bold text-[color:var(--brand-primary)] tracking-tight">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-[24px] md:text-[28px] font-extrabold tracking-tight text-[color:var(--brand-charcoal)]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 mb-8 text-[13px] text-[color:var(--muted)]">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

/* ───── Plan card ───── */
function PlanCard({
  id,
  name,
  subtitle,
  features,
  priceOrigin,
  priceSale,
  highlight,
}: {
  id?: string;
  name: string;
  subtitle?: string;
  features: string[];
  priceOrigin: string;
  priceSale: string;
  highlight?: boolean;
}) {
  return (
    <article
      id={id}
      className={`bg-white border rounded-xl overflow-hidden flex flex-col h-full ${
        highlight
          ? "border-[color:var(--brand-primary)] outline outline-1 outline-[color:var(--brand-primary)]"
          : "border-[color:var(--brand-border)]"
      }`}
    >
      <header
        className={`p-6 border-b border-[color:var(--brand-border)] ${
          highlight ? "bg-[color:var(--brand-charcoal)] text-white" : "bg-white"
        }`}
      >
        <div className="flex items-center gap-2">
          {highlight && (
            <span
              aria-label="추천"
              className="inline-flex items-center justify-center w-5 h-5 text-[color:var(--brand-primary)]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 16l2-7 4 3 1-5 4 4 2-2 1 7H5z" />
              </svg>
            </span>
          )}
          <h3 className="text-[16px] font-extrabold tracking-tight">{name}</h3>
        </div>
        {subtitle && (
          <p
            className={`mt-1 text-[12px] ${
              highlight ? "text-white/70" : "text-[color:var(--muted)]"
            }`}
          >
            {subtitle}
          </p>
        )}
      </header>
      <ul className="flex-1 p-6 space-y-2">
        {features.map((f) => (
          <li
            key={f}
            className="flex items-start gap-2 text-[13px] text-[color:var(--brand-charcoal)]"
          >
            <span className="mt-[3px] inline-flex w-3.5 h-3.5 items-center justify-center text-[color:var(--brand-primary)] shrink-0">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12l4 4L19 7"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                />
              </svg>
            </span>
            <span className="leading-relaxed">{f}</span>
          </li>
        ))}
      </ul>
      <div className="px-6 pb-6 pt-2 border-t border-[color:var(--brand-border)]">
        <p className="text-[12px] text-[color:var(--brand-sale)] line-through font-medium">
          {priceOrigin}
        </p>
        <p
          className={`mt-1 text-[22px] font-extrabold tracking-tight ${
            highlight
              ? "text-[color:var(--brand-primary)]"
              : "text-[color:var(--brand-charcoal)]"
          }`}
        >
          {priceSale}
          <span className="ml-1 text-[11px] font-medium text-[color:var(--muted)]">
            (VAT 포함)
          </span>
        </p>
      </div>
    </article>
  );
}
