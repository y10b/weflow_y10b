import Link from "next/link";
import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";
import {
  LANDING_BENEFITS,
  PRODUCT_PLANS,
  CARE_PLANS,
  AD_PLANS,
  PROCESS_STEPS,
  DIAGNOSIS_CHECKS,
  TESTIMONIALS,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "WEFLOW 랜딩페이지 | 문의로 이어지는 홈페이지를 만듭니다",
  description:
    "기획부터 제작·광고 연동·운영 관리까지. 위플로우가 함께합니다. 무료 진단 후 견적 신청.",
};

const ALL_PLANS = [
  ...PRODUCT_PLANS.map((p) => ({ ...p, group: "제작" })),
  ...CARE_PLANS.map((p) => ({ ...p, group: "케어" })),
  ...AD_PLANS.map((p) => ({
    ...p,
    group: "광고",
    highlight: false,
  })),
];

export default function LandingPage() {
  return (
    <div className="bg-[color:var(--muted-soft)]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: content */}
          <div className="lg:col-span-8 space-y-12">
            {/* Hero */}
            <section className="bg-white border border-[color:var(--brand-border)] rounded-lg p-6 md:p-10">
              <p className="text-[12px] font-medium text-[color:var(--muted)]">
                LANDING
              </p>
              <h1 className="mt-2 text-[28px] md:text-[40px] font-extrabold tracking-tight text-[color:var(--brand-charcoal)] leading-tight">
                문의로 이어지는<br className="hidden md:inline" /> 홈페이지를 만듭니다
              </h1>
              <p className="mt-4 text-[14px] md:text-[15px] text-[color:var(--muted)] leading-relaxed">
                기획부터 제작, 광고 연동, 운영 관리까지 WEFLOW가 함께합니다.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/diagnosis" className="btn-primary">
                  무료 진단 후 견적받기 →
                </Link>
                <Link href="/cases" className="btn-outline">
                  실제 제작 성공 보기 →
                </Link>
              </div>
            </section>

            {/* Why story */}
            <section className="bg-white border border-[color:var(--brand-border)] rounded-lg p-6 md:p-10">
              <h2 className="section-title">
                인스타, 스레드, 블로그, 카카오톡, 당근 플레이스 등
              </h2>
              <p className="text-[14px] text-[color:var(--brand-charcoal)] leading-relaxed">
                사람들은 검색하고 비교한 뒤 문의합니다.<br />
                홈페이지만 필요한 시대는 지났습니다.
              </p>
              <p className="mt-4 text-[14px] text-[color:var(--muted)] leading-relaxed">
                어디에 맡길지, 광고는 어떻게 해야 할지 고민되셨나요?
              </p>
              <p className="mt-5 text-[15px] font-bold text-[color:var(--brand-charcoal)] leading-relaxed">
                WEFLOW는<br />
                랜딩페이지 + 홈페이지 + 광고 + 사후관리까지<br />
                저렴한 비용과 높은 퀄리티로 한 번에 해결합니다.
              </p>
            </section>

            {/* 8칸 장점 */}
            <section>
              <h2 className="section-title">WEFLOW 케어플랜의 8가지 장점</h2>
              <p className="section-sub">
                제작 후에도 운영을 함께 책임지는 위플로우만의 강점.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {LANDING_BENEFITS.map((b, i) => (
                  <article
                    key={b.title}
                    className="bg-white border border-[color:var(--brand-border)] rounded-lg p-6"
                  >
                    <span className="text-[12px] font-bold text-[color:var(--brand-primary)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 text-[17px] font-extrabold text-[color:var(--brand-charcoal)]">
                      {b.title}
                    </h3>
                    <p className="mt-3 text-[13px] text-[color:var(--muted)] leading-relaxed whitespace-pre-line">
                      {b.body}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* 문의 증가 구조 설계 */}
            <section className="bg-[color:var(--brand-charcoal)] text-white rounded-xl p-6 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-extrabold tracking-tight">
                문의 증가 구조 설계
              </h2>
              <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  "업종별 고객 흐름 분석",
                  "상담 버튼 위치 최적화",
                  "모바일 문의 동선 구성",
                  "유입 채널 별 랜딩 분기",
                ].map((it) => (
                  <li
                    key={it}
                    className="flex items-start gap-2 text-[13px] text-white/90"
                  >
                    <span className="mt-[3px] text-[color:var(--brand-primary)]">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 12l4 4L19 7"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="square"
                        />
                      </svg>
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
            </section>

            {/* 가격표 펼치기 */}
            <section>
              <h2 className="section-title">제작 / 케어 / 광고 가격</h2>
              <p className="section-sub">
                필요한 만큼만 골라 조합하는 8개 카드형 가격표.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {ALL_PLANS.map((p) => (
                  <article
                    key={p.id}
                    className={`bg-white border ${
                      p.highlight
                        ? "border-[color:var(--brand-primary)]"
                        : "border-[color:var(--brand-border)]"
                    } p-5`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[color:var(--brand-primary)]">
                        {p.group}
                      </span>
                      <span className="text-[10px] font-semibold text-[color:var(--muted)]">
                        VAT 포함
                      </span>
                    </div>
                    <h3 className="mt-1 text-[15px] font-extrabold text-[color:var(--brand-charcoal)]">
                      {p.name}
                    </h3>
                    <p className="mt-2 text-[11px] text-[color:var(--brand-sale)] line-through">
                      {p.priceOrigin}
                    </p>
                    <p
                      className={`text-[18px] font-extrabold tracking-tight ${
                        p.highlight
                          ? "text-[color:var(--brand-primary)]"
                          : "text-[color:var(--brand-charcoal)]"
                      }`}
                    >
                      {p.priceSale}
                    </p>
                  </article>
                ))}
              </div>
              <div className="mt-6">
                <Link href="/pricing" className="btn-outline">
                  자세한 가격 안내 보기
                </Link>
              </div>
            </section>

            {/* 제작 진행과정 */}
            <section>
              <h2 className="section-title">6단계 제작 프로세스</h2>
              <p className="section-sub">
                상담부터 광고 사후관리까지의 표준 단계.
              </p>
              <div className="bg-white border border-[color:var(--brand-border)] rounded-lg">
                {PROCESS_STEPS.map((s, i) => (
                  <div
                    key={s.no}
                    className={`flex items-start gap-4 p-5 ${
                      i < PROCESS_STEPS.length - 1
                        ? "border-b border-[color:var(--brand-border)]"
                        : ""
                    }`}
                  >
                    <span className="inline-flex shrink-0 w-8 h-8 items-center justify-center rounded-md bg-[color:var(--brand-charcoal)] text-white text-[12px] font-bold">
                      {s.no}
                    </span>
                    <div>
                      <p className="text-[14px] font-bold text-[color:var(--brand-charcoal)]">
                        {s.title}
                      </p>
                      <p className="mt-1 text-[12px] text-[color:var(--muted)]">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 무료진단 체크 */}
            <section className="bg-white border border-[color:var(--brand-border)] rounded-lg p-6 md:p-10">
              <h2 className="section-title">무료진단에서 이런 걸 확인해드립니다</h2>
              <ul className="mt-2 space-y-2">
                {DIAGNOSIS_CHECKS.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-2 text-[14px] text-[color:var(--brand-charcoal)]"
                  >
                    <span className="mt-[3px] text-[color:var(--brand-primary)]">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 12l4 4L19 7"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="square"
                        />
                      </svg>
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
              <Link href="/diagnosis" className="btn-primary mt-6">
                무료진단 후 견적받기 →
              </Link>
            </section>

            {/* 후기 전체 */}
            <section>
              <h2 className="section-title">고객 후기 모음</h2>
              <p className="section-sub">
                실제 진행 사장님들의 별 다섯 후기를 모두 모아두었습니다.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {TESTIMONIALS.map((t, i) => (
                  <article
                    key={`${t.name}-${i}`}
                    className="bg-white border border-[color:var(--brand-border)] rounded-lg p-5"
                  >
                    <div className="flex gap-0.5 text-[color:var(--brand-primary)]">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <svg
                          key={j}
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                    <p className="mt-2 text-[13px] text-[color:var(--brand-charcoal)] leading-relaxed">
                      {t.text}
                    </p>
                    <p className="mt-2 text-[12px] font-semibold text-[color:var(--muted)]">
                      — {t.name}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* Right: sticky inquiry sidebar */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-[80px]">
              <div className="bg-white border border-[color:var(--brand-border)] rounded-lg p-6 md:p-8">
                <p className="text-[12px] font-bold text-[color:var(--brand-primary)]">
                  무료진단 받기
                </p>
                <h3 className="mt-1 text-[18px] font-extrabold text-[color:var(--brand-charcoal)]">
                  무료진단 후 견적받기
                </h3>
                <p className="mt-1 text-[12px] text-[color:var(--muted)]">
                  스크롤해도 따라옵니다. 지금 바로 신청하세요.
                </p>
                <div className="mt-5">
                  <InquiryForm
                    mode="diagnosis"
                    endpoint="/api/diagnosis"
                    variant="compact"
                  />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
