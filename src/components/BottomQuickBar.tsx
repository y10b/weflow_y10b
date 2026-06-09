"use client";

import Link from "next/link";
import { LINKS } from "@/lib/constants";

/**
 * 모든 페이지 하단에 고정되는 4개 1열 가로 빠른 액션 바.
 * 24시간 상담 → 전화번호로 연결
 * 카카오톡 문의 → 카카오 채널
 * 블로그 → 네이버 블로그
 * 무료진단 → /diagnosis
 */
const ITEMS = [
  { label: "24시간 상담", href: LINKS.phoneHref, external: true },
  { label: "카카오톡 문의", href: LINKS.kakao, external: true },
  { label: "블로그", href: LINKS.blog, external: true },
  { label: "무료진단", href: "/diagnosis", external: false },
];

export default function BottomQuickBar() {
  return (
    <div
      role="navigation"
      aria-label="빠른 액션 바"
      className="fixed left-0 right-0 bottom-0 z-40 bg-white border-t border-[color:var(--brand-border)] md:hidden"
    >
      <ul className="grid grid-cols-4">
        {ITEMS.map((it) =>
          it.external ? (
            <li key={it.label}>
              <a
                href={it.href}
                target={it.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center justify-center h-14 text-[12px] font-semibold text-[color:var(--brand-charcoal)] border-r border-[color:var(--brand-border)] last:border-r-0 active:bg-[color:var(--muted-soft)]"
              >
                {it.label}
              </a>
            </li>
          ) : (
            <li key={it.label}>
              <Link
                href={it.href}
                className="flex items-center justify-center h-14 text-[12px] font-semibold text-[color:var(--brand-charcoal)] border-r border-[color:var(--brand-border)] last:border-r-0 active:bg-[color:var(--muted-soft)]"
              >
                {it.label}
              </Link>
            </li>
          )
        )}
      </ul>
    </div>
  );
}
