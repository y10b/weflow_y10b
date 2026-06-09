"use client";

import { useCallback, useEffect, useState } from "react";
import type { CaseSheetRow } from "@/lib/types";
import { CASE_CATEGORIES } from "@/lib/constants";

interface Props {
  pw: string;
}

const PAGE_TYPES = ["홈페이지", "랜딩페이지"] as const;

type Mode =
  | { kind: "idle" }
  | { kind: "create" }
  | { kind: "edit"; row: CaseSheetRow };

export default function CasesAdmin({ pw }: Props) {
  const [rows, setRows] = useState<CaseSheetRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [mode, setMode] = useState<Mode>({ kind: "idle" });
  const [refreshTick, setRefreshTick] = useState(0);

  const fetchRows = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `/api/admin/cases?pw=${encodeURIComponent(pw)}`,
        { cache: "no-store" }
      );
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || "데이터 불러오기 실패");
      }
      const data = (await res.json()) as { rows: CaseSheetRow[] };
      setRows(data.rows ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "오류");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [pw]);

  useEffect(() => {
    /* eslint-disable-next-line react-hooks/set-state-in-effect */
    fetchRows();
  }, [fetchRows, refreshTick]);

  async function toggleVisible(row: CaseSheetRow) {
    setRows((prev) =>
      prev.map((r) =>
        r.rowIndex === row.rowIndex ? { ...r, visible: !r.visible } : r
      )
    );
    await fetch("/api/admin/cases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "visible",
        pw,
        rowIndex: row.rowIndex,
        visible: !row.visible,
      }),
    });
  }

  async function removeRow(row: CaseSheetRow) {
    if (!confirm(`사례 "${row.industry}" 를 삭제하시겠습니까?`)) return;
    await fetch("/api/admin/cases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "delete",
        pw,
        rowIndex: row.rowIndex,
      }),
    });
    setRefreshTick((t) => t + 1);
  }

  async function ensureHeader() {
    if (!confirm("사례 시트 1행에 헤더를 강제로 다시 씁니다. 진행할까요?")) return;
    const res = await fetch("/api/admin/cases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "ensure-header", pw }),
    });
    if (res.ok) {
      alert("헤더 적용 완료");
      setRefreshTick((t) => t + 1);
    } else {
      alert(await res.text().catch(() => "실패"));
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <p className="text-[12px] font-medium text-[color:var(--muted)]">
            성공사례 시트 관리
          </p>
          <p className="text-[14px] font-bold text-[color:var(--brand-charcoal)]">
            노출되는 카드를 직접 추가·수정·삭제할 수 있습니다.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={ensureHeader}
            className="btn-outline text-[13px]"
            title="사례 시트 1행 헤더가 비어 있을 때 한 번만 누르세요."
          >
            헤더 자동 입력
          </button>
          <button
            type="button"
            onClick={() => setMode({ kind: "create" })}
            className="btn-primary text-[13px]"
          >
            + 사례 추가
          </button>
        </div>
      </div>

      {error && (
        <p className="mb-3 text-[13px] font-semibold text-[color:var(--brand-sale)]">
          {error}
        </p>
      )}

      {/* Editor */}
      {mode.kind !== "idle" && (
        <CaseEditor
          pw={pw}
          initial={mode.kind === "edit" ? mode.row : undefined}
          onCancel={() => setMode({ kind: "idle" })}
          onSaved={() => {
            setMode({ kind: "idle" });
            setRefreshTick((t) => t + 1);
          }}
        />
      )}

      {/* Table */}
      <div className="bg-white border border-[color:var(--brand-border)] rounded-lg overflow-x-auto">
        {loading ? (
          <p className="p-6 text-[13px] text-[color:var(--muted)]">
            데이터 불러오는 중...
          </p>
        ) : rows.length === 0 ? (
          <p className="p-6 text-[13px] text-[color:var(--muted)]">
            아직 사례가 등록되지 않았습니다. 우측 상단 [+ 사례 추가] 로 첫 사례를 등록해주세요.
            (홈페이지에는 코드 내 기본 30개 사례가 자동으로 표시됩니다)
          </p>
        ) : (
          <table className="w-full text-[13px]">
            <thead className="bg-[color:var(--muted-soft)] border-b border-[color:var(--brand-border)]">
              <tr className="text-left text-[color:var(--brand-charcoal)]">
                <th className="px-3 py-3 font-bold whitespace-nowrap">노출</th>
                <th className="px-3 py-3 font-bold whitespace-nowrap">업종</th>
                <th className="px-3 py-3 font-bold whitespace-nowrap">카테고리</th>
                <th className="px-3 py-3 font-bold whitespace-nowrap">페이지</th>
                <th className="px-3 py-3 font-bold">슬로건</th>
                <th className="px-3 py-3 font-bold whitespace-nowrap">기능 태그</th>
                <th className="px-3 py-3 font-bold whitespace-nowrap">관리</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr
                  key={r.rowIndex}
                  className="border-b border-[color:var(--brand-border)] hover:bg-[color:var(--muted-soft)]"
                >
                  <td className="px-3 py-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleVisible(r)}
                      className={`px-2 py-1 text-[11px] font-bold border rounded-md ${
                        r.visible
                          ? "border-[color:var(--brand-primary)] bg-[color:var(--brand-primary)] text-white"
                          : "border-[color:var(--brand-border)] text-[color:var(--muted)] bg-white"
                      }`}
                    >
                      {r.visible ? "ON" : "OFF"}
                    </button>
                  </td>
                  <td className="px-3 py-3 font-semibold text-[color:var(--brand-charcoal)] whitespace-nowrap">
                    {r.industry}
                  </td>
                  <td className="px-3 py-3 text-[color:var(--brand-charcoal)] whitespace-nowrap">
                    {r.category}
                  </td>
                  <td className="px-3 py-3 text-[color:var(--muted)] whitespace-nowrap">
                    {r.pageType}
                  </td>
                  <td className="px-3 py-3 text-[color:var(--brand-charcoal)] max-w-[320px] truncate">
                    {r.slogan}
                  </td>
                  <td className="px-3 py-3 text-[color:var(--muted)] whitespace-nowrap">
                    {[r.feature1, r.feature2, r.feature3]
                      .filter(Boolean)
                      .join(" / ")}
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setMode({ kind: "edit", row: r })}
                        className="px-2 py-1 text-[11px] font-semibold border border-[color:var(--brand-border)] rounded-md text-[color:var(--brand-charcoal)] hover:border-[color:var(--brand-primary)] hover:text-[color:var(--brand-primary)]"
                      >
                        수정
                      </button>
                      <button
                        type="button"
                        onClick={() => removeRow(r)}
                        className="px-2 py-1 text-[11px] font-semibold border border-[color:var(--brand-sale)] rounded-md text-[color:var(--brand-sale)] hover:bg-[color:var(--brand-sale)] hover:text-white"
                      >
                        삭제
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* ───── Editor ───── */

interface FormState {
  slug: string;
  industry: string;
  category: string;
  pageType: string;
  slogan: string;
  feature1: string;
  feature2: string;
  feature3: string;
  visible: boolean;
}

function emptyForm(): FormState {
  return {
    slug: "",
    industry: "",
    category: CASE_CATEGORIES[0],
    pageType: PAGE_TYPES[0],
    slogan: "",
    feature1: "",
    feature2: "",
    feature3: "",
    visible: true,
  };
}

function CaseEditor({
  pw,
  initial,
  onCancel,
  onSaved,
}: {
  pw: string;
  initial?: CaseSheetRow;
  onCancel: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState<FormState>(() =>
    initial
      ? {
          slug: initial.slug,
          industry: initial.industry,
          category: initial.category || CASE_CATEGORIES[0],
          pageType: initial.pageType || PAGE_TYPES[0],
          slogan: initial.slogan,
          feature1: initial.feature1,
          feature2: initial.feature2,
          feature3: initial.feature3,
          visible: initial.visible,
        }
      : emptyForm()
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isEdit = !!initial;

  const update = useCallback(<K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((prev) => ({ ...prev, [k]: v }));
  }, []);

  async function save() {
    if (!form.slug.trim() || !form.industry.trim()) {
      setError("슬러그와 업종은 필수입니다.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/admin/cases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: isEdit ? "update" : "append",
          pw,
          rowIndex: initial?.rowIndex,
          row: form,
        }),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || "저장 실패");
      }
      onSaved();
    } catch (e) {
      setError(e instanceof Error ? e.message : "오류");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-white border border-[color:var(--brand-primary)] rounded-lg p-5 mb-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-[14px] font-bold text-[color:var(--brand-charcoal)]">
          {isEdit ? `사례 수정 — ${initial?.industry}` : "새 사례 추가"}
        </p>
        <button
          type="button"
          onClick={onCancel}
          className="btn-ghost text-[12px]"
        >
          취소
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="label">슬러그 (영문, URL 용)</label>
          <input
            className="input"
            value={form.slug}
            onChange={(e) => update("slug", e.target.value)}
            placeholder="pt-studio"
          />
        </div>
        <div>
          <label className="label">업종</label>
          <input
            className="input"
            value={form.industry}
            onChange={(e) => update("industry", e.target.value)}
            placeholder="PT샵"
          />
        </div>
        <div>
          <label className="label">카테고리</label>
          <select
            className="select"
            value={form.category}
            onChange={(e) => update("category", e.target.value)}
          >
            {CASE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">페이지 유형</label>
          <select
            className="select"
            value={form.pageType}
            onChange={(e) => update("pageType", e.target.value)}
          >
            {PAGE_TYPES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="label">슬로건</label>
          <input
            className="input"
            value={form.slogan}
            onChange={(e) => update("slogan", e.target.value)}
            placeholder="1:1 맞춤 트레이닝, 지금 시작하세요"
          />
        </div>
        <FeatureField
          label="기능 태그 1"
          value={form.feature1}
          onChange={(v) => update("feature1", v)}
        />
        <FeatureField
          label="기능 태그 2"
          value={form.feature2}
          onChange={(v) => update("feature2", v)}
        />
        <FeatureField
          label="기능 태그 3"
          value={form.feature3}
          onChange={(v) => update("feature3", v)}
        />
      </div>

      <label className="mt-4 flex items-center gap-2 text-[13px] text-[color:var(--brand-charcoal)]">
        <input
          type="checkbox"
          checked={form.visible}
          onChange={(e) => update("visible", e.target.checked)}
          className="w-[14px] h-[14px] accent-[color:var(--brand-primary)]"
        />
        <span>이 사례를 성공사례 페이지에 노출합니다.</span>
      </label>

      {error && (
        <p className="mt-3 text-[13px] font-semibold text-[color:var(--brand-sale)]">
          {error}
        </p>
      )}

      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="btn-primary text-[13px] disabled:opacity-60"
        >
          {saving ? "저장 중..." : isEdit ? "변경 저장" : "사례 추가"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="btn-outline text-[13px]"
        >
          취소
        </button>
      </div>
    </div>
  );
}

function FeatureField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      <input
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="예약 시스템"
      />
    </div>
  );
}

/* SuppressedUnusedWarning: PAGE_TYPES imported above; kept for clarity. */
export const __PAGE_TYPES = PAGE_TYPES;
