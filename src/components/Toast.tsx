"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface Props {
  open: boolean;
  kind?: "success" | "error";
  title: string;
  description?: string;
  /** 자동 닫힘 ms. 기본 4500ms */
  duration?: number;
  onClose: () => void;
}

/**
 * 화면 우상단(데스크탑) / 상단 가운데(모바일) 에 뜨는 토스트.
 *
 * createPortal 로 document.body 에 렌더링 — 부모 컨테이너의 transform/overflow 가
 * fixed 자식을 잘라먹는 케이스(예: sticky 사이드바 안)에서도 항상 viewport 기준으로 뜬다.
 */
export default function Toast({
  open,
  kind = "success",
  title,
  description,
  duration = 4500,
  onClose,
}: Props) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // createPortal 은 클라이언트에서만 document.body 에 마운트해야 한다 — 의도된 1회 sync.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [open, duration, onClose]);

  if (!mounted) return null;

  const node = (
    <div
      aria-live="polite"
      aria-atomic="true"
      className={[
        "fixed z-[100] transition-all duration-200",
        // 모바일: 상단 중앙. 데스크탑: 우상단. 네비 높이 + 안전영역 감안해 top 충분히 띄움.
        "left-1/2 -translate-x-1/2 top-[80px] md:left-auto md:translate-x-0 md:right-6 md:top-[80px]",
        "max-w-[calc(100vw-32px)]",
        open
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-1 pointer-events-none",
      ].join(" ")}
    >
      <div
        role="status"
        className={[
          "min-w-[280px] max-w-[420px] bg-white border rounded-xl shadow-lg px-4 py-3 flex items-start gap-3",
          kind === "success"
            ? "border-[color:var(--brand-primary)]"
            : "border-[color:var(--brand-sale)]",
        ].join(" ")}
      >
        <span
          className={[
            "inline-flex w-7 h-7 rounded-full items-center justify-center shrink-0",
            kind === "success"
              ? "bg-[color:var(--brand-primary)] text-white"
              : "bg-[color:var(--brand-sale)] text-white",
          ].join(" ")}
        >
          {kind === "success" ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12l4 4L19 7"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6l12 12M6 18L18 6"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-extrabold text-[color:var(--brand-charcoal)] leading-tight">
            {title}
          </p>
          {description && (
            <p className="mt-1 text-[12px] text-[color:var(--muted)] leading-relaxed">
              {description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="닫기"
          className="text-[color:var(--muted)] hover:text-[color:var(--brand-charcoal)] -mr-1"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M6 6l12 12M6 18L18 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );

  return createPortal(node, document.body);
}
