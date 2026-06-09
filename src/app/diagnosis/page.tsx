import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";
import { DIAGNOSIS_CHECKS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "무료진단 받기 | WEFLOW",
  description:
    "사이트의 숨겨진 잠재력을 무료로 진단해드립니다. 문의 구조 진단·디자인 점검·검색 노출 분석·문의 개선 제안 4가지 항목.",
};

export default function DiagnosisPage() {
  return (
    <section className="bg-[color:var(--muted-soft)]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* 좌측: 소개 + 체크 */}
          <div className="md:col-span-5">
            <p className="text-[12px] font-medium text-[color:var(--muted)]">
              DIAGNOSIS
            </p>
            <h1 className="mt-2 text-[28px] md:text-[34px] font-extrabold tracking-tight text-[color:var(--brand-charcoal)] leading-tight">
              무료진단 받기
            </h1>
            <p className="mt-3 text-[14px] text-[color:var(--muted)] leading-relaxed">
              지금 바로 무료 진단받고, 사이트의 숨겨진 잠재력을 발견하세요.
              4가지 진단 항목으로 현재 사이트의 문의 구조와 개선 포인트를 정리해드립니다.
            </p>

            <div className="mt-6 bg-white border border-[color:var(--brand-border)] rounded-lg p-5">
              <p className="text-[13px] font-bold text-[color:var(--brand-charcoal)] mb-3">
                무료진단에서 확인 가능한 항목
              </p>
              <ul className="space-y-2">
                {DIAGNOSIS_CHECKS.map((c) => (
                  <li
                    key={c}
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
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 bg-[color:var(--brand-charcoal)] text-white rounded-xl p-5">
              <p className="text-[12px] font-semibold text-[color:var(--brand-primary)] mb-1">
                안내
              </p>
              <p className="text-[13px] leading-relaxed text-white/85">
                신청 후 영업일 기준 24시간 이내에 담당자가 연락드리며, 진단 결과와 함께
                견적도 함께 제공합니다.
              </p>
            </div>
          </div>

          {/* 우측: 폼 */}
          <div className="md:col-span-7">
            <div className="bg-white border border-[color:var(--brand-border)] rounded-lg p-6 md:p-8">
              <h2 className="text-[18px] font-extrabold text-[color:var(--brand-charcoal)]">
                무료진단 후 견적받기
              </h2>
              <p className="mt-1 text-[12px] text-[color:var(--muted)]">
                * 표시는 필수 입력 항목입니다.
              </p>
              <div className="mt-6">
                <InquiryForm mode="diagnosis" endpoint="/api/diagnosis" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
