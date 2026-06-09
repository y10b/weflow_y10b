"use client";

import { useState, FormEvent } from "react";
import { PRODUCT_TYPES } from "@/lib/constants";
import type { DiagnosisInput, ReserveInput } from "@/lib/types";
import { readUtm } from "@/lib/tracking";
import Toast from "@/components/Toast";

interface BaseProps {
  mode: "diagnosis" | "reserve";
  /** When mode === "reserve" */
  date?: string;
  time?: string;
  submitLabel?: string;
  /** Server endpoint */
  endpoint: string;
  /** Layout: vertical (default) | compact (sidebar) */
  variant?: "default" | "compact";
}

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "ok" }
  | { kind: "error"; message: string };

export default function InquiryForm({
  mode,
  date,
  time,
  endpoint,
  submitLabel = "무료진단 후 견적 받기",
  variant = "default",
}: BaseProps) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [toastOpen, setToastOpen] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // `e.currentTarget` 은 async await 이후 null 이 되므로 시작 시점에 참조를 잡아둔다.
    const formEl = e.currentTarget;
    const fd = new FormData(formEl);
    const agreeRaw = fd.get("agree");
    if (!agreeRaw) {
      setStatus({
        kind: "error",
        message: "개인정보 수집 및 상담 동의가 필요합니다.",
      });
      return;
    }

    const utm = readUtm();
    const base: DiagnosisInput = {
      name: String(fd.get("name") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      productType: (String(fd.get("productType") || "") as DiagnosisInput["productType"]),
      industry: String(fd.get("industry") || "").trim(),
      notes: String(fd.get("notes") || "").trim(),
      agree: true,
      utmSource: utm.utmSource,
      utmMedium: utm.utmMedium,
      utmCampaign: utm.utmCampaign,
      utmTerm: utm.utmTerm,
      utmContent: utm.utmContent,
      referrer: utm.referrer,
      landingPath: utm.landingPath,
    };

    if (!base.name || !base.phone) {
      setStatus({ kind: "error", message: "이름과 연락처를 입력해주세요." });
      return;
    }
    if (!base.productType) {
      setStatus({ kind: "error", message: "제작종류를 선택해주세요." });
      return;
    }

    let payload: DiagnosisInput | ReserveInput = base;
    if (mode === "reserve") {
      payload = {
        ...base,
        date: date ?? "",
        time: time ?? "",
      };
    }

    setStatus({ kind: "loading" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        setStatus({
          kind: "error",
          message: text || "전송 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
        });
        return;
      }
      setStatus({ kind: "ok" });
      setToastOpen(true);
      formEl.reset();
    } catch (err) {
      setStatus({
        kind: "error",
        message:
          err instanceof Error
            ? err.message
            : "네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
      });
    }
  }

  const labelGap = variant === "compact" ? "gap-3" : "gap-4";

  const toastTitle =
    mode === "reserve" ? "예약 신청이 접수되었습니다" : "무료진단 신청이 접수되었습니다";
  const toastDesc =
    mode === "reserve"
      ? "선택하신 일정에 맞춰 빠르게 연락드리겠습니다."
      : "빠른 시일 내에 진단 결과와 견적을 드리겠습니다.";

  return (
    <>
      <Toast
        open={toastOpen}
        kind="success"
        title={toastTitle}
        description={toastDesc}
        onClose={() => setToastOpen(false)}
      />
      <form onSubmit={onSubmit} className={`flex flex-col ${labelGap}`}>
      <Field label="이름" htmlFor="name">
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          className="input"
          placeholder="홍길동"
        />
      </Field>

      <Field label="연락처" htmlFor="phone">
        <input
          id="phone"
          name="phone"
          required
          inputMode="tel"
          autoComplete="tel"
          className="input"
          placeholder="010-0000-0000"
        />
      </Field>

      <Field label="제작종류" htmlFor="productType">
        <select id="productType" name="productType" required className="select">
          <option value="">선택하세요</option>
          {PRODUCT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field label="업종" htmlFor="industry">
        <input
          id="industry"
          name="industry"
          required
          className="input"
          placeholder="예) 필라테스, 카페, 보험 설계"
        />
      </Field>

      <Field label="추가요청사항" htmlFor="notes">
        <textarea
          id="notes"
          name="notes"
          rows={4}
          className="textarea"
          placeholder="원하시는 디자인 톤, 문의 구조, 기존 사이트 URL 등 자유롭게 적어주세요."
        />
      </Field>

      <label className="flex items-start gap-2 text-[13px] text-[color:var(--brand-charcoal)] mt-1">
        <input
          type="checkbox"
          name="agree"
          required
          className="mt-[3px] w-[14px] h-[14px] accent-[color:var(--brand-primary)]"
        />
        <span>
          <strong>개인정보 수집 및 상담 동의 (필수)</strong>
          <br />
          <span className="text-[12px] text-[color:var(--muted)]">
            상담 응대 외 다른 용도로 사용되지 않으며, 보관 기간은 최대 6개월입니다.
          </span>
        </span>
      </label>

      <button
        type="submit"
        disabled={status.kind === "loading"}
        className="btn-primary mt-2 w-full disabled:opacity-60"
      >
        {status.kind === "loading" ? "전송 중..." : submitLabel}
      </button>

      {status.kind === "ok" && (
        <p
          role="status"
          className="text-[13px] font-semibold text-[color:var(--brand-primary)] mt-1"
        >
          신청이 정상 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.
        </p>
      )}
      {status.kind === "error" && (
        <p
          role="alert"
          className="text-[13px] font-semibold text-[color:var(--brand-sale)] mt-1"
        >
          {status.message}
        </p>
      )}
      </form>
    </>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="label" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
    </div>
  );
}
