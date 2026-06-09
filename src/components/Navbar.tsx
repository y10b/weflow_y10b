"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { NAV_ITEMS, COMPANY } from "@/lib/constants";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[color:var(--brand-border)]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-[60px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.webp"
            alt={COMPANY.name}
            width={28}
            height={28}
            priority
          />
          <span className="font-extrabold text-[color:var(--brand-charcoal)] text-[17px] tracking-tight">
            {COMPANY.name}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-[14px] font-medium text-[color:var(--brand-charcoal)] hover:text-[color:var(--brand-primary)] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label="메뉴 열기"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[color:var(--brand-charcoal)]"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
            ) : (
              <>
                <path d="M4 7h16" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
                <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
                <path d="M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[color:var(--brand-border)] bg-white">
          <nav className="max-w-[1200px] mx-auto px-4 py-2 flex flex-col">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[14px] font-medium text-[color:var(--brand-charcoal)] border-b border-[color:var(--brand-border)] last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
