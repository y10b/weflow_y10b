import type { Metadata } from "next";
import ReserveClient from "./ReserveClient";

export const metadata: Metadata = {
  title: "상담 예약 | WEFLOW",
  description:
    "원하는 날짜와 시간을 선택해 상담을 예약하세요. 09:00 ~ 18:30 30분 간격, 직접 입력도 가능합니다.",
};

export default function ReservePage() {
  return (
    <section className="bg-[color:var(--muted-soft)]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
        <p className="text-[12px] font-medium text-[color:var(--muted)]">RESERVE</p>
        <h1 className="mt-2 text-[28px] md:text-[34px] font-extrabold tracking-tight text-[color:var(--brand-charcoal)]">
          상담 예약
        </h1>
        <p className="mt-3 text-[14px] text-[color:var(--muted)] leading-relaxed max-w-2xl">
          원하시는 날짜를 먼저 선택한 뒤, 가능한 시간대를 골라주세요.<br />
          시간대는 오전 9시 ~ 오후 18시 30분 사이, 30분 간격으로 제공됩니다.
        </p>

        <div className="mt-8">
          <ReserveClient />
        </div>
      </div>
    </section>
  );
}
