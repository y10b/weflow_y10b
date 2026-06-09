"use client";

import { useMemo, useState } from "react";
import InquiryForm from "@/components/InquiryForm";

/* ───── Calendar helpers ───── */

const WEEK_LABELS = ["일", "월", "화", "수", "목", "금", "토"];

function formatISO(d: Date) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function startOfMonth(year: number, month0: number) {
  return new Date(year, month0, 1);
}

function lastDayOfMonth(year: number, month0: number) {
  return new Date(year, month0 + 1, 0).getDate();
}

/** Build 30 minute slots from 09:00 to 18:30 — 20 slots. */
const TIME_SLOTS = (() => {
  const slots: string[] = [];
  for (let h = 9; h <= 18; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
    slots.push(`${String(h).padStart(2, "0")}:30`);
  }
  return slots.slice(0, 20);
})();

/* ───── Component ───── */

export default function ReserveClient() {
  const today = useMemo(() => new Date(), []);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<Date>(today);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [customTime, setCustomTime] = useState<string>("");

  const monthLabel = `${viewYear}년 ${viewMonth + 1}월`;

  const cells = useMemo(() => {
    const first = startOfMonth(viewYear, viewMonth);
    const lead = first.getDay();
    const days = lastDayOfMonth(viewYear, viewMonth);
    const arr: (Date | null)[] = [];
    for (let i = 0; i < lead; i++) arr.push(null);
    for (let d = 1; d <= days; d++) arr.push(new Date(viewYear, viewMonth, d));
    while (arr.length % 7 !== 0) arr.push(null);
    return arr;
  }, [viewYear, viewMonth]);

  function gotoPrev() {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  }
  function gotoNext() {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  }

  function isPastDate(d: Date) {
    const a = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const b = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return a.getTime() < b.getTime();
  }

  const isToday = (d: Date) => isSameDay(d, today);

  function isTimeDisabled(slot: string) {
    if (!isToday(selectedDate)) return false;
    const [h, m] = slot.split(":").map(Number);
    const slotMinutes = h * 60 + m;
    const nowMinutes = today.getHours() * 60 + today.getMinutes();
    return slotMinutes <= nowMinutes;
  }

  const effectiveTime =
    customTime.trim() !== "" ? customTime.trim() : selectedTime;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Calendar + time picker */}
      <div className="lg:col-span-7">
        <div className="bg-white border border-[color:var(--brand-border)] rounded-lg">
          {/* Calendar header */}
          <div className="flex items-center justify-between p-4 border-b border-[color:var(--brand-border)]">
            <button
              type="button"
              onClick={gotoPrev}
              aria-label="이전 달"
              className="w-9 h-9 inline-flex items-center justify-center border border-[color:var(--brand-border)] rounded-lg text-[color:var(--brand-charcoal)] hover:border-[color:var(--brand-primary)] hover:text-[color:var(--brand-primary)]"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M15 18l-6-6 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              </svg>
            </button>
            <p className="text-[14px] font-extrabold text-[color:var(--brand-charcoal)]">
              {monthLabel}
            </p>
            <button
              type="button"
              onClick={gotoNext}
              aria-label="다음 달"
              className="w-9 h-9 inline-flex items-center justify-center border border-[color:var(--brand-border)] rounded-lg text-[color:var(--brand-charcoal)] hover:border-[color:var(--brand-primary)] hover:text-[color:var(--brand-primary)]"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>

          {/* Week header */}
          <div className="grid grid-cols-7 border-b border-[color:var(--brand-border)]">
            {WEEK_LABELS.map((w, i) => (
              <div
                key={w}
                className={`text-center text-[11px] font-bold py-2 ${
                  i === 0
                    ? "text-[color:var(--brand-sale)]"
                    : "text-[color:var(--muted)]"
                }`}
              >
                {w}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7">
            {cells.map((d, idx) => {
              if (!d) {
                return (
                  <div
                    key={idx}
                    className="aspect-square border-r border-b border-[color:var(--brand-border)] last:border-r-0 bg-[color:var(--muted-soft)]"
                  />
                );
              }
              const past = isPastDate(d);
              const selected = isSameDay(d, selectedDate);
              const sunday = d.getDay() === 0;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={past}
                  onClick={() => {
                    setSelectedDate(d);
                    setSelectedTime("");
                    setCustomTime("");
                  }}
                  className={[
                    "aspect-square border-r border-b border-[color:var(--brand-border)] last:border-r-0 flex flex-col items-center justify-center text-[12px] transition-colors",
                    past
                      ? "text-[#cbd5e1] cursor-not-allowed bg-[color:var(--muted-soft)]"
                      : selected
                      ? "bg-[color:var(--brand-primary)] text-white font-bold"
                      : sunday
                      ? "text-[color:var(--brand-sale)] hover:bg-[color:var(--muted-soft)]"
                      : "text-[color:var(--brand-charcoal)] hover:bg-[color:var(--muted-soft)]",
                  ].join(" ")}
                  aria-label={`${d.getMonth() + 1}월 ${d.getDate()}일`}
                  aria-pressed={selected}
                >
                  <span>{d.getDate()}</span>
                  {isToday(d) && !selected && (
                    <span className="text-[9px] font-bold text-[color:var(--brand-primary)] mt-0.5">
                      오늘
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time grid */}
        <div className="mt-6 bg-white border border-[color:var(--brand-border)] rounded-lg p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[13px] font-bold text-[color:var(--brand-charcoal)]">
              시간대 선택{" "}
              <span className="text-[color:var(--muted)] font-medium">
                ({formatISO(selectedDate)})
              </span>
            </p>
            <p className="text-[11px] text-[color:var(--muted)]">
              30분 간격 · 09:00 ~ 18:30
            </p>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {TIME_SLOTS.map((slot) => {
              const disabled = isTimeDisabled(slot);
              const active = selectedTime === slot && customTime.trim() === "";
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    setSelectedTime(slot);
                    setCustomTime("");
                  }}
                  className={[
                    "py-2 text-[12px] font-semibold border transition-colors",
                    disabled
                      ? "border-[color:var(--brand-border)] text-[#cbd5e1] bg-[color:var(--muted-soft)] cursor-not-allowed"
                      : active
                      ? "border-[color:var(--brand-primary)] bg-[color:var(--brand-primary)] text-white"
                      : "border-[color:var(--brand-border)] text-[color:var(--brand-charcoal)] hover:border-[color:var(--brand-primary)] hover:text-[color:var(--brand-primary)]",
                  ].join(" ")}
                >
                  {slot}
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <label className="label" htmlFor="customTime">
              원하시는 시간대 (직접 입력)
            </label>
            <input
              id="customTime"
              type="text"
              value={customTime}
              onChange={(e) => {
                setCustomTime(e.target.value);
                if (e.target.value.trim() !== "") setSelectedTime("");
              }}
              className="input"
              placeholder="예) 19:30, 또는 자유 입력"
            />
            <p className="mt-2 text-[11px] text-[color:var(--muted)]">
              위 시간대 외에 원하시는 시간이 있다면 직접 입력해주세요.
            </p>
          </div>
        </div>
      </div>

      {/* Form on right */}
      <div className="lg:col-span-5">
        <div className="bg-white border border-[color:var(--brand-border)] rounded-lg p-6 md:p-8 lg:sticky lg:top-[80px]">
          <h2 className="text-[18px] font-extrabold text-[color:var(--brand-charcoal)]">
            예약 신청
          </h2>
          <p className="mt-1 text-[12px] text-[color:var(--muted)]">
            선택하신 일정으로 상담 예약을 신청합니다.
          </p>

          <div className="mt-4 bg-[color:var(--muted-soft)] border border-[color:var(--brand-border)] rounded-lg p-3 text-[12px] text-[color:var(--brand-charcoal)]">
            <p>
              <span className="font-bold">희망 일정 ·</span>{" "}
              {formatISO(selectedDate)}{" "}
              {effectiveTime ? (
                <span className="text-[color:var(--brand-primary)] font-bold">
                  {effectiveTime}
                </span>
              ) : (
                <span className="text-[color:var(--muted)]">
                  (시간대 선택 필요)
                </span>
              )}
            </p>
          </div>

          <div className="mt-6">
            <InquiryForm
              mode="reserve"
              endpoint="/api/reserve"
              date={formatISO(selectedDate)}
              time={effectiveTime}
              submitLabel="상담 예약 신청"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
