import Link from "next/link";
import {
  CARE_BENEFITS,
  FLOW_STEPS,
  PROCESS_STEPS,
  DIAGNOSIS_CHECKS,
  TESTIMONIALS,
  type CareBenefitIcon,
} from "@/lib/constants";
import {
  ShieldCheck,
  Rocket,
  Coin,
  Clock,
  ChartBar,
  Funnel,
} from "@/components/Icons";

const CARE_ICON_MAP: Record<CareBenefitIcon, (p: { className?: string }) => React.ReactElement> = {
  ShieldCheck,
  Rocket,
  Coin,
  Clock,
  ChartBar,
  Funnel,
};

const HERO_SUB = "랜딩&홈페이지 제작 · 광고 운영 · 검색 상단 노출 · 맞춤형 웹 솔루션";
const HERO_BOXES = [
  { title: "케어 플랜", desc: "제작·광고·운영" },
  { title: "빠른제작", desc: "3일~7일" },
  { title: "합리적 비용", desc: "가성비+퀄리티" },
];

const CASE_PREVIEW = [
  { label: "PT샵" },
  { label: "필라테스" },
  { label: "보험 설계" },
  { label: "자동차 디테일링" },
  { label: "법률 사무소" },
];

export default function Home() {
  return (
    <>
      {/* ─────────────────  Hero  ───────────────── */}
      <section className="bg-white border-b border-[color:var(--brand-border)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-16 md:py-24">
          <p className="text-[12px] md:text-[13px] font-medium tracking-tight text-[color:var(--muted)]">
            {HERO_SUB}
          </p>
          <h1 className="mt-4 text-[28px] md:text-[44px] leading-[1.25] md:leading-[1.2] font-extrabold tracking-tight text-[color:var(--brand-charcoal)] whitespace-pre-line">
            {`문의로 이어지는\n홈페이지를 만듭니다`}
          </h1>
          <p className="mt-5 text-[14px] md:text-[15px] leading-relaxed text-[color:var(--muted)]">
            홈페이지 제작부터 광고 연동·운영 관리까지
            <br />
            단순 제작이 아닌 문의 구조까지 설계합니다
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/diagnosis" className="btn-primary">
              무료 진단 신청
            </Link>
            <Link href="/cases" className="btn-outline">
              성공 사례 보기
            </Link>
            <Link href="/landing" className="btn-outline">
              WEFLOW 랜딩 페이지
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
            {HERO_BOXES.map((b) => (
              <div
                key={b.title}
                className="border border-[color:var(--brand-border)] rounded-lg px-4 py-3 bg-white"
              >
                <p className="text-[13px] font-bold text-[color:var(--brand-charcoal)]">
                  {b.title}
                </p>
                <p className="text-[12px] text-[color:var(--muted)] mt-0.5">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────  WEFLOW 케어 플랜 혜택  ───────────────── */}
      <section className="bg-[color:var(--muted-soft)] border-b border-[color:var(--brand-border)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
          <h2 className="section-title">WEFLOW만의 케어 플랜 혜택</h2>
          <p className="section-sub">
            제작, 운영, 광고, 관리까지 한 번에 책임지는 위플로우 케어플랜
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border border-[color:var(--brand-border)] rounded-xl overflow-hidden bg-white">
            {CARE_BENEFITS.map((b) => {
              const Icon = CARE_ICON_MAP[b.icon as CareBenefitIcon];
              return (
                <div
                  key={b.title}
                  className="border-r border-b border-[color:var(--brand-border)] p-5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[color:var(--muted-soft)] inline-flex items-center justify-center text-[color:var(--brand-primary)]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="mt-3 text-[13px] font-bold text-[color:var(--brand-charcoal)] leading-tight">
                    {b.title}
                  </p>
                  <p className="mt-1.5 text-[12px] text-[color:var(--muted)] leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Flow indicator */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-3">
            {[
              { title: "고객 의뢰", desc: "상담 신청 접수" },
              { title: "접수 후 제작", desc: "협의 후 디자인 시작" },
              { title: "3~7일 배송 완료", desc: "오픈 및 검수" },
              { title: "광고 및 운영 사후 관리", desc: "지속 케어" },
            ].map((s, i, arr) => (
              <div key={s.title} className="relative">
                <div className="bg-white border border-[color:var(--brand-border)] rounded-lg p-4 h-full">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex w-6 h-6 items-center justify-center rounded-md bg-[color:var(--brand-charcoal)] text-white text-[11px] font-bold">
                      {i + 1}
                    </span>
                    <p className="text-[13px] font-bold text-[color:var(--brand-charcoal)]">
                      {s.title}
                    </p>
                  </div>
                  <p className="mt-2 text-[12px] text-[color:var(--muted)]">
                    {s.desc}
                  </p>
                </div>
                {i < arr.length - 1 && (
                  <div
                    aria-hidden
                    className="hidden md:flex absolute top-1/2 -right-2 -translate-y-1/2 w-4 h-4 items-center justify-center text-[color:var(--brand-primary)]"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M9 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="square"
                      />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────  성공사례  ───────────────── */}
      <section className="bg-white border-b border-[color:var(--brand-border)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-4">
              <h2 className="text-[24px] md:text-[28px] font-extrabold tracking-tight text-[color:var(--brand-charcoal)] leading-tight">
                다양한 업종의 성공 사례를
                <br />
                확인 하세요.
              </h2>
              <p className="mt-3 text-[13px] text-[color:var(--muted)] leading-relaxed">
                어디서도 볼 수 없는 업종별 전환 최적화 사례를 직접 확인하세요.
              </p>
              <Link
                href="/diagnosis"
                className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[color:var(--brand-primary)] hover:text-[color:var(--brand-dark)]"
              >
                살펴보기
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="square"
                  />
                </svg>
              </Link>
            </div>
            <div className="md:col-span-8">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {CASE_PREVIEW.map((c) => (
                  <Link
                    key={c.label}
                    href="/cases"
                    className="group block bg-white border border-[color:var(--brand-border)] rounded-lg hover:border-[color:var(--brand-primary)] transition-colors"
                  >
                    <div className="relative aspect-square bg-[color:var(--muted-soft)] overflow-hidden rounded-t-lg">
                      <div className="absolute top-2 right-2 text-[10px] font-semibold text-white bg-[color:var(--brand-charcoal)] rounded-sm px-1.5 py-0.5">
                        더보기
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center text-[color:var(--muted)] text-[12px] font-semibold">
                        {c.label}
                      </div>
                    </div>
                    <div className="px-3 py-2 border-t border-[color:var(--brand-border)]">
                      <p className="text-[12px] font-bold text-[color:var(--brand-charcoal)]">
                        {c.label}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────  제작 진행 과정 + 6단계 프로세스  ───────────── */}
      <section className="bg-[color:var(--muted-soft)] border-b border-[color:var(--brand-border)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* 4단계 진행과정 */}
            <div className="md:col-span-5">
              <h2 className="section-title">제작 진행 과정</h2>
              <p className="section-sub">
                의뢰부터 사후관리까지 4단계로 끝까지 책임집니다.
              </p>
              <div className="bg-white border border-[color:var(--brand-border)] rounded-lg">
                {FLOW_STEPS.map((s, i) => (
                  <div
                    key={s.no}
                    className={`flex items-start gap-4 p-5 ${
                      i < FLOW_STEPS.length - 1
                        ? "border-b border-[color:var(--brand-border)]"
                        : ""
                    }`}
                  >
                    <span className="inline-flex shrink-0 w-8 h-8 items-center justify-center rounded-md bg-[color:var(--brand-primary)] text-white text-[12px] font-bold">
                      {s.no}
                    </span>
                    <p className="text-[14px] font-bold text-[color:var(--brand-charcoal)] mt-1.5">
                      {s.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 6단계 프로세스 */}
            <div className="md:col-span-7">
              <h2 className="section-title">6단계 제작 프로세스</h2>
              <p className="section-sub">
                상담부터 광고 사후관리까지의 표준 제작 단계입니다.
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
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────  무료진단 받기 박스  ───────────── */}
      <section className="bg-white border-b border-[color:var(--brand-border)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="bg-[color:var(--brand-charcoal)] text-white rounded-xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7">
                <h2 className="text-[24px] md:text-[28px] font-extrabold tracking-tight">
                  무료진단 받기
                </h2>
                <p className="mt-3 text-[14px] text-[#cbd5e1] leading-relaxed">
                  지금 바로 무료 진단받고, 사이트의 숨겨진 잠재력을 발견하세요.
                </p>
                <ul className="mt-5 grid grid-cols-2 gap-2 text-[13px]">
                  {DIAGNOSIS_CHECKS.map((c) => (
                    <li key={c} className="flex items-center gap-2 text-white/90">
                      <span className="inline-flex w-4 h-4 items-center justify-center text-[color:var(--brand-primary)]">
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
              </div>
              <div className="md:col-span-5 md:text-right">
                <Link
                  href="/diagnosis"
                  className="inline-flex items-center justify-center bg-[color:var(--brand-primary)] hover:bg-[color:var(--brand-dark)] text-white px-7 py-4 font-bold text-[15px] transition-colors"
                >
                  무료진단 후 견적 받기
                  <span aria-hidden className="ml-2">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────  후기 (가로 슬라이드)  ───────────── */}
      <section className="bg-[color:var(--muted-soft)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="section-title mb-0">고객 후기</h2>
              <p className="text-[13px] text-[color:var(--muted)] mt-1">
                실제 진행 사장님들의 별 다섯 후기
              </p>
            </div>
            <Link
              href="/diagnosis"
              className="text-[13px] font-semibold text-[color:var(--brand-primary)] hover:text-[color:var(--brand-dark)]"
            >
              후기 더보기 →
            </Link>
          </div>

          <TestimonialMarquee />
        </div>
      </section>
    </>
  );
}

/* ───── Helpers ───── */

function StarLine() {
  return (
    <div className="flex gap-0.5 text-[color:var(--brand-primary)]">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ name, text }: { name: string; text: string }) {
  return (
    <div className="shrink-0 w-[280px] md:w-[320px] mr-3 bg-white border border-[color:var(--brand-border)] rounded-xl p-5 shadow-sm">
      <StarLine />
      <p className="mt-3 text-[13px] text-[color:var(--brand-charcoal)] leading-relaxed line-clamp-3">
        {text}
      </p>
      <p className="mt-3 text-[12px] font-semibold text-[color:var(--muted)]">
        — {name}
      </p>
    </div>
  );
}

function TestimonialMarquee() {
  const half = Math.ceil(TESTIMONIALS.length / 2);
  const row1 = TESTIMONIALS.slice(0, half);
  const row2 = TESTIMONIALS.slice(half);
  return (
    <div className="space-y-3 overflow-hidden">
      <div className="overflow-hidden">
        <div className="marquee-track">
          {[...row1, ...row1].map((t, i) => (
            <TestimonialCard key={`r1-${i}`} name={t.name} text={t.text} />
          ))}
        </div>
      </div>
      <div className="overflow-hidden">
        <div className="marquee-track" style={{ animationDirection: "reverse" }}>
          {[...row2, ...row2].map((t, i) => (
            <TestimonialCard key={`r2-${i}`} name={t.name} text={t.text} />
          ))}
        </div>
      </div>
    </div>
  );
}
