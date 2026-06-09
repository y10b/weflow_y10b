"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CaseCategory, CaseItem } from "@/lib/constants";
import { CATEGORY_COLORS } from "@/lib/constants";

interface Props {
  items: CaseItem[];
  categories: CaseCategory[];
}

type Filter = "전체" | CaseCategory;

export default function CasesClient({ items, categories }: Props) {
  const [filter, setFilter] = useState<Filter>("전체");

  const counts = useMemo(() => {
    const m = new Map<Filter, number>();
    m.set("전체", items.length);
    for (const c of categories) {
      m.set(c, items.filter((it) => it.category === c).length);
    }
    return m;
  }, [items, categories]);

  const visible = useMemo(() => {
    if (filter === "전체") return items;
    return items.filter((it) => it.category === filter);
  }, [items, filter]);

  return (
    <div>
      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-8">
        {(["전체", ...categories] as Filter[]).map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={[
                "px-3.5 py-1.5 text-[12px] font-semibold border rounded-full transition-colors",
                active
                  ? "border-[color:var(--brand-primary)] bg-[color:var(--brand-primary)] text-white"
                  : "border-[color:var(--brand-border)] text-[color:var(--brand-charcoal)] bg-white hover:border-[color:var(--brand-primary)] hover:text-[color:var(--brand-primary)]",
              ].join(" ")}
            >
              {f}
              <span className={`ml-1 ${active ? "opacity-90" : "opacity-60"}`}>
                {counts.get(f) ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {visible.map((it) => (
          <CaseCard key={it.slug} item={it} />
        ))}
      </div>

      {visible.length === 0 && (
        <div className="text-center py-16 text-[13px] text-[color:var(--muted)]">
          해당 카테고리의 사례가 아직 준비되지 않았습니다.
        </div>
      )}

      <div className="mt-12 text-center">
        <Link href="/diagnosis" className="btn-primary">
          내 업종에 맞는 진단 받기 →
        </Link>
      </div>
    </div>
  );
}

function CaseCard({ item }: { item: CaseItem }) {
  const colors = CATEGORY_COLORS[item.category];
  return (
    <Link
      href={`/cases/${item.slug}`}
      className="group block bg-white border border-[color:var(--brand-border)] rounded-xl overflow-hidden hover:border-[color:var(--brand-primary)] hover:shadow-md transition-all"
    >
      {/* Image-like header: gradient + industry name */}
      <div
        className="relative aspect-[4/3] overflow-hidden flex items-center justify-center"
        style={{
          background: `linear-gradient(135deg, ${colors.from} 0%, ${colors.to} 100%)`,
        }}
      >
        {/* subtle pattern */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.5) 0px, rgba(255,255,255,0) 60%)",
          }}
        />
        <div className="relative text-center text-white px-4">
          <p className="text-[10px] font-semibold tracking-widest opacity-80">
            {item.category.toUpperCase?.() ?? item.category}
          </p>
          <p className="mt-2 text-[20px] md:text-[22px] font-extrabold tracking-tight leading-tight">
            {item.industry}
          </p>
        </div>
        <div className="absolute top-2 right-2 text-[10px] font-semibold text-white bg-black/35 backdrop-blur-sm rounded-sm px-1.5 py-0.5">
          {item.pageType}
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="flex items-center gap-1.5">
          <Chip>{item.category}</Chip>
          <Chip variant="outline">{item.pageType}</Chip>
        </div>
        <p className="mt-3 text-[13px] font-semibold text-[color:var(--brand-charcoal)] leading-snug min-h-[34px]">
          {item.slogan}
        </p>

        <div className="mt-3 flex flex-wrap gap-1">
          {item.features.map((f) => (
            <span
              key={f}
              className="text-[10px] font-semibold text-[color:var(--brand-charcoal)] bg-[color:var(--muted-soft)] border border-[color:var(--brand-border)] rounded-md px-1.5 py-0.5"
            >
              {f}
            </span>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-[color:var(--brand-border)] flex items-center justify-between">
          <span className="text-[12px] font-bold text-[color:var(--brand-charcoal)]">
            {item.industry}
          </span>
          <span className="text-[11px] font-semibold text-[color:var(--brand-primary)] group-hover:underline">
            자세히 보기 →
          </span>
        </div>
      </div>
    </Link>
  );
}

function Chip({
  children,
  variant = "solid",
}: {
  children: React.ReactNode;
  variant?: "solid" | "outline";
}) {
  if (variant === "outline") {
    return (
      <span className="text-[10px] font-semibold text-[color:var(--brand-charcoal)] bg-white border border-[color:var(--brand-border)] rounded-full px-2 py-0.5">
        {children}
      </span>
    );
  }
  return (
    <span className="text-[10px] font-semibold text-white bg-[color:var(--brand-primary)] rounded-full px-2 py-0.5">
      {children}
    </span>
  );
}
