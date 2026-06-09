import Link from "next/link";
import type { Metadata } from "next";
import { PROCESS_STEPS, AD_OPS_ITEMS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "서비스 | WEFLOW",
  description: "WEFLOW의 6단계 제작 프로세스와 광고 운영·사후관리 시스템 안내.",
};

export default function ServicePage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-white border-b border-[color:var(--brand-border)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
          <p className="text-[12px] font-medium text-[color:var(--muted)]">
            SERVICE
          </p>
          <h1 className="mt-2 text-[28px] md:text-[36px] font-extrabold tracking-tight text-[color:var(--brand-charcoal)]">
            제작 진행 과정
          </h1>
          <p className="mt-3 text-[14px] text-[color:var(--muted)] leading-relaxed max-w-2xl">
            상담부터 광고 사후관리까지 6단계로 끝까지 책임집니다.
            카드형 단계 카드로 각 단계의 의도와 산출물을 확인하세요.
          </p>
        </div>
      </section>

      {/* 6단계 프로세스 - card grid */}
      <section className="bg-[color:var(--muted-soft)] border-b border-[color:var(--brand-border)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROCESS_STEPS.map((s) => (
              <article
                key={s.no}
                className="bg-white border border-[color:var(--brand-border)] rounded-lg p-6 flex flex-col h-full"
              >
                <span className="text-[12px] font-bold text-[color:var(--brand-primary)] tracking-tight">
                  STEP {s.no}
                </span>
                <h2 className="mt-2 text-[18px] font-extrabold text-[color:var(--brand-charcoal)]">
                  {s.title}
                </h2>
                <p className="mt-3 text-[13px] text-[color:var(--muted)] leading-relaxed">
                  {s.desc}
                </p>
                <div className="mt-auto pt-5 border-t border-[color:var(--brand-border)] mt-6">
                  <span className="text-[11px] text-[color:var(--muted)]">
                    소요 시간 / 산출물 안내는 무료진단 신청 시 자세히 확인 가능합니다.
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 광고운영·사후관리 시스템 */}
      <section id="ads" className="bg-white border-b border-[color:var(--brand-border)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
          <h2 className="section-title">광고 운영 · 사후관리 시스템</h2>
          <p className="section-sub">
            인스타 · 블로그 · 스레드 · 네이버 키워드 · 당근 플레이스 등<br />
            검색 노출과 콘텐츠 운영을 한 번에 묶어 관리합니다.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 border border-[color:var(--brand-border)] rounded-xl overflow-hidden bg-white">
            {AD_OPS_ITEMS.map((item) => (
              <div
                key={item}
                className="border-r border-b border-[color:var(--brand-border)] p-5"
              >
                <p className="text-[13px] font-bold text-[color:var(--brand-charcoal)] leading-tight">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/diagnosis" className="btn-primary">
              무료 진단 신청
            </Link>
            <Link href="/pricing" className="btn-outline">
              가격 안내 보기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
