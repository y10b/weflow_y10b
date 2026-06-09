"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { RecordStatus, SheetRow } from "@/lib/types";
import CasesAdmin from "./CasesAdmin";
import {
  isSoundEnabled,
  setSoundEnabled,
  playDing,
  requestDesktop,
  pushDesktop,
} from "@/lib/notifications";

type Tab = "reserve" | "diagnosis" | "cases";
type RecordTab = Exclude<Tab, "cases">;
type Filter = "all" | RecordStatus;

const TABS: { id: Tab; label: string }[] = [
  { id: "reserve", label: "예약 관리" },
  { id: "diagnosis", label: "문의 관리" },
  { id: "cases", label: "사례 관리" },
];

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "대기", label: "대기" },
  { id: "진행중", label: "진행중" },
  { id: "완료", label: "완료" },
];

const STORAGE_KEY = "weflow_admin_pw";
const LAST_SEEN_KEY = "weflow_admin_last_seen_at"; // 마지막으로 "확인" 한 접수일시
const POLL_INTERVAL_MS = 20_000; // 20 초마다 자동 폴링

export default function AdminDashboard() {
  const [pw, setPw] = useState<string>("");
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState<string>("");

  // Load saved password from localStorage on mount.
  // SSR + localStorage 조합상 useEffect 외에 방법이 없어 의도된 패턴이며,
  // React 19 신규 규칙 (set-state-in-effect) 은 여기서는 의도된 sync 작업.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      /* eslint-disable react-hooks/set-state-in-effect */
      setPw(saved);
      setAuthed(true);
      /* eslint-enable react-hooks/set-state-in-effect */
    }
  }, []);

  if (!authed) {
    return (
      <LoginCard
        pw={pw}
        setPw={setPw}
        error={authError}
        onSubmit={async () => {
          // Try to fetch one row list to validate password
          const res = await fetch(`/api/admin/list?kind=reserve&pw=${encodeURIComponent(pw)}`);
          if (res.ok) {
            window.localStorage.setItem(STORAGE_KEY, pw);
            setAuthed(true);
            setAuthError("");
          } else {
            setAuthError("비밀번호가 일치하지 않거나 시트 연결에 실패했습니다.");
          }
        }}
      />
    );
  }

  return (
    <Authenticated
      pw={pw}
      onLogout={() => {
        window.localStorage.removeItem(STORAGE_KEY);
        setAuthed(false);
        setPw("");
      }}
    />
  );
}

/* ──────────────────────────────  Login  ────────────────────────────── */

function LoginCard({
  pw,
  setPw,
  error,
  onSubmit,
}: {
  pw: string;
  setPw: (v: string) => void;
  error: string;
  onSubmit: () => void | Promise<void>;
}) {
  return (
    <div className="max-w-[400px] mx-auto bg-white border border-[color:var(--brand-border)] rounded-lg p-7 mt-12">
      <h1 className="text-[20px] font-extrabold text-[color:var(--brand-charcoal)]">
        관리자 로그인
      </h1>
      <p className="mt-1 text-[12px] text-[color:var(--muted)]">
        관리자 비밀번호를 입력하세요.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="mt-5 flex flex-col gap-3"
      >
        <input
          type="password"
          autoComplete="current-password"
          placeholder="비밀번호"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          className="input"
          autoFocus
        />
        <button type="submit" className="btn-primary">
          로그인
        </button>
        {error && (
          <p className="text-[13px] font-semibold text-[color:var(--brand-sale)]">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}

/* ─────────────────────  Authenticated dashboard  ───────────────────── */

function Authenticated({ pw, onLogout }: { pw: string; onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("reserve");
  const [filter, setFilter] = useState<Filter>("all");
  const [rows, setRows] = useState<SheetRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [expanded, setExpanded] = useState<number | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);

  // 미확인 새 신청 추적용
  const [lastSeenAt, setLastSeenAt] = useState<string>("");
  const [reserveRows, setReserveRows] = useState<SheetRow[]>([]);
  const [diagnosisRows, setDiagnosisRows] = useState<SheetRow[]>([]);
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [desktopState, setDesktopState] =
    useState<NotificationPermission | "unsupported" | "default">("default");

  // 이전 폴링 결과의 "가장 최신 접수일시" — 새 행 감지용
  const prevMaxRef = useRef<string>("");
  // 첫 폴링 (= 페이지 진입 직후) 에서는 알림 안 띄움
  const firstPollRef = useRef(true);

  // 초기 lastSeenAt + 사운드 설정 로딩
  useEffect(() => {
    if (typeof window === "undefined") return;
    /* eslint-disable react-hooks/set-state-in-effect */
    setLastSeenAt(window.localStorage.getItem(LAST_SEEN_KEY) ?? "");
    setSoundOn(isSoundEnabled());
    if ("Notification" in window) {
      setDesktopState(Notification.permission);
    } else {
      setDesktopState("unsupported");
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const fetchRows = useCallback(async () => {
    // 활성 탭의 행만 화면용으로 set 하되, 폴링을 위해 reserve/diagnosis 둘 다 가져온다.
    setError("");
    try {
      const [resReserve, resDiagnosis] = await Promise.all([
        fetch(`/api/admin/list?kind=reserve&pw=${encodeURIComponent(pw)}`, {
          cache: "no-store",
        }),
        fetch(`/api/admin/list?kind=diagnosis&pw=${encodeURIComponent(pw)}`, {
          cache: "no-store",
        }),
      ]);
      if (!resReserve.ok || !resDiagnosis.ok) {
        const text =
          (await (resReserve.ok ? resDiagnosis : resReserve).text().catch(() => "")) ||
          "데이터 불러오기 실패";
        throw new Error(text);
      }
      const rRes = (await resReserve.json()) as { rows: SheetRow[] };
      const dRes = (await resDiagnosis.json()) as { rows: SheetRow[] };
      const sortDesc = (arr: SheetRow[]) =>
        [...arr].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      const r = sortDesc(rRes.rows ?? []);
      const d = sortDesc(dRes.rows ?? []);
      setReserveRows(r);
      setDiagnosisRows(d);

      const all = [...r, ...d];
      const currentMax = all.reduce(
        (m, x) => (x.createdAt > m ? x.createdAt : m),
        ""
      );

      // 첫 진입 이후 폴링에서만 알림 띄움
      if (!firstPollRef.current && currentMax && currentMax > prevMaxRef.current) {
        const newReserve = r.filter((x) => x.createdAt > prevMaxRef.current);
        const newDiag = d.filter((x) => x.createdAt > prevMaxRef.current);
        const titleParts: string[] = [];
        if (newReserve.length > 0) titleParts.push(`예약 ${newReserve.length}건`);
        if (newDiag.length > 0) titleParts.push(`문의 ${newDiag.length}건`);
        const total = newReserve.length + newDiag.length;
        const headline = `새 신청 ${titleParts.join(" · ") || `${total}건`}`;
        const latest = [...newReserve, ...newDiag].sort((a, b) =>
          b.createdAt.localeCompare(a.createdAt)
        )[0];
        playDing();
        pushDesktop(
          headline,
          latest
            ? `${latest.name} · ${latest.phone} (${latest.productType})`
            : undefined
        );
      }
      prevMaxRef.current = currentMax;
      firstPollRef.current = false;
    } catch (e) {
      setError(e instanceof Error ? e.message : "오류");
    }
  }, [pw]);

  // 활성 탭 변경 시 단순 표시용 동기화
  useEffect(() => {
    /* eslint-disable-next-line react-hooks/set-state-in-effect */
    setRows(tab === "reserve" ? reserveRows : tab === "diagnosis" ? diagnosisRows : []);
  }, [tab, reserveRows, diagnosisRows]);

  // 초기 + 새로고침 + 폴링
  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      setLoading(true);
      await fetchRows();
      if (!cancelled) setLoading(false);
    };
    run();
    const id = window.setInterval(() => {
      if (document.hidden) return; // 백그라운드 탭에서는 폴링 X (불필요)
      fetchRows();
    }, POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, [fetchRows, refreshTick]);

  const filtered = useMemo(() => {
    if (filter === "all") return rows;
    return rows.filter((r) => r.status === filter);
  }, [rows, filter]);

  async function patchStatus(rowIndex: number, status: RecordStatus) {
    if (tab === "cases") return;
    await fetch("/api/admin/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: tab, rowIndex, status, pw }),
    });
    // optimistic local update
    setRows((prev) =>
      prev.map((r) => (r.rowIndex === rowIndex ? { ...r, status } : r))
    );
  }

  async function removeRow(rowIndex: number) {
    if (tab === "cases") return;
    if (!confirm("정말로 이 행을 삭제하시겠습니까?")) return;
    await fetch("/api/admin/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: tab, rowIndex, action: "delete", pw }),
    });
    setRefreshTick((t) => t + 1);
  }

  function downloadExcel() {
    window.location.href = `/api/admin/export?pw=${encodeURIComponent(pw)}`;
  }

  const counts = useMemo(
    () => ({
      all: rows.length,
      대기: rows.filter((r) => r.status === "대기").length,
      진행중: rows.filter((r) => r.status === "진행중").length,
      완료: rows.filter((r) => r.status === "완료").length,
    }),
    [rows]
  );

  // 탭별 미확인 신청 수 (lastSeenAt 보다 늦은 createdAt)
  const unseen = useMemo(() => {
    const r = lastSeenAt
      ? reserveRows.filter((x) => x.createdAt > lastSeenAt).length
      : 0;
    const d = lastSeenAt
      ? diagnosisRows.filter((x) => x.createdAt > lastSeenAt).length
      : 0;
    return { reserve: r, diagnosis: d, total: r + d };
  }, [reserveRows, diagnosisRows, lastSeenAt]);

  const isRowFresh = useCallback(
    (createdAt: string) => !!lastSeenAt && createdAt > lastSeenAt,
    [lastSeenAt]
  );

  // 탭 타이틀에 미확인 카운트 표시 (B)
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.title =
      unseen.total > 0
        ? `(${unseen.total}) 관리자 대시보드 | WEFLOW`
        : "관리자 대시보드 | WEFLOW";
    return () => {
      document.title = "관리자 대시보드 | WEFLOW";
    };
  }, [unseen.total]);

  function markAllSeen() {
    const latest = [...reserveRows, ...diagnosisRows].reduce(
      (m, x) => (x.createdAt > m ? x.createdAt : m),
      ""
    );
    if (!latest) return;
    window.localStorage.setItem(LAST_SEEN_KEY, latest);
    setLastSeenAt(latest);
  }

  async function onAskDesktop() {
    const result = await requestDesktop();
    setDesktopState(result);
    if (result === "granted") {
      pushDesktop("WEFLOW 알림 켜짐", "새 신청이 들어오면 이 자리에 표시됩니다.");
    }
  }

  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playDing();
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[12px] font-medium text-[color:var(--muted)]">
            ADMIN
          </p>
          <h1 className="text-[24px] md:text-[28px] font-extrabold tracking-tight text-[color:var(--brand-charcoal)]">
            관리자 대시보드
          </h1>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          {/* 사운드 토글 */}
          <button
            type="button"
            onClick={toggleSound}
            title="새 신청 사운드 알림"
            className={[
              "w-9 h-9 inline-flex items-center justify-center border rounded-lg transition-colors",
              soundOn
                ? "border-[color:var(--brand-primary)] text-[color:var(--brand-primary)] bg-white"
                : "border-[color:var(--brand-border)] text-[color:var(--muted)] bg-white",
            ].join(" ")}
            aria-label={soundOn ? "사운드 끄기" : "사운드 켜기"}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 9v6h4l5 4V5L8 9H4z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {soundOn && (
                <path
                  d="M16 8c1.5 1.5 1.5 6.5 0 8M18.5 6c2.5 2.5 2.5 9.5 0 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
              {!soundOn && (
                <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>

          {/* 데스크탑 알림 권한 */}
          {desktopState !== "unsupported" && (
            <button
              type="button"
              onClick={onAskDesktop}
              title={
                desktopState === "granted"
                  ? "데스크탑 알림 켜짐"
                  : desktopState === "denied"
                  ? "브라우저 설정에서 알림 권한을 켜주세요"
                  : "데스크탑 알림 권한 요청"
              }
              className={[
                "h-9 inline-flex items-center gap-1.5 border rounded-lg px-3 text-[12px] font-semibold transition-colors",
                desktopState === "granted"
                  ? "border-[color:var(--brand-primary)] text-[color:var(--brand-primary)] bg-white"
                  : desktopState === "denied"
                  ? "border-[color:var(--brand-sale)] text-[color:var(--brand-sale)] bg-white"
                  : "border-[color:var(--brand-border)] text-[color:var(--brand-charcoal)] bg-white",
              ].join(" ")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 8a6 6 0 1112 0v5l1.5 2.5h-15L6 13V8z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path d="M10 19a2 2 0 004 0" stroke="currentColor" strokeWidth="2" />
              </svg>
              {desktopState === "granted"
                ? "알림 켜짐"
                : desktopState === "denied"
                ? "알림 차단됨"
                : "알림 허용"}
            </button>
          )}

          {/* 모두 확인 */}
          {unseen.total > 0 && (
            <button
              type="button"
              onClick={markAllSeen}
              className="h-9 inline-flex items-center gap-1.5 border border-[color:var(--brand-primary)] bg-[color:var(--brand-primary)] text-white rounded-lg px-3 text-[12px] font-bold"
            >
              {unseen.total}건 모두 확인
            </button>
          )}

          <button
            type="button"
            onClick={() => setRefreshTick((t) => t + 1)}
            className="btn-outline text-[13px]"
          >
            새로고침
          </button>
          <button
            type="button"
            onClick={downloadExcel}
            className="btn-primary text-[13px]"
          >
            전체 엑셀 다운로드
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="btn-ghost text-[13px]"
          >
            로그아웃
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 border-b border-[color:var(--brand-border)] flex">
        {TABS.map((t) => {
          const badge =
            t.id === "reserve"
              ? unseen.reserve
              : t.id === "diagnosis"
              ? unseen.diagnosis
              : 0;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setFilter("all");
                setExpanded(null);
              }}
              className={`px-5 py-3 text-[14px] font-bold inline-flex items-center gap-2 ${
                tab === t.id
                  ? "text-[color:var(--brand-charcoal)] border-b-2 border-[color:var(--brand-primary)] -mb-px"
                  : "text-[color:var(--muted)]"
              }`}
            >
              {t.label}
              {badge > 0 && (
                <span className="inline-flex min-w-[18px] h-[18px] items-center justify-center px-1 rounded-full bg-[color:var(--brand-sale)] text-white text-[10px] font-bold">
                  {badge > 99 ? "99+" : badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Cases tab uses its own component */}
      {tab === "cases" ? (
        <div className="mt-6">
          <CasesAdmin pw={pw} />
        </div>
      ) : (
        <>
          {/* Filter chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 text-[12px] font-semibold border ${
                  filter === f.id
                    ? "border-[color:var(--brand-primary)] bg-[color:var(--brand-primary)] text-white"
                    : "border-[color:var(--brand-border)] text-[color:var(--brand-charcoal)] bg-white hover:border-[color:var(--brand-primary)] hover:text-[color:var(--brand-primary)]"
                }`}
              >
                {f.label}{" "}
                <span className="opacity-70">
                  ({counts[f.id as keyof typeof counts]})
                </span>
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="mt-6 bg-white border border-[color:var(--brand-border)] rounded-lg overflow-x-auto">
            {error && (
              <p className="p-4 text-[13px] font-semibold text-[color:var(--brand-sale)]">
                {error}
              </p>
            )}
            {loading ? (
              <p className="p-6 text-[13px] text-[color:var(--muted)]">
                데이터 불러오는 중...
              </p>
            ) : filtered.length === 0 ? (
              <p className="p-6 text-[13px] text-[color:var(--muted)]">
                표시할 항목이 없습니다.
              </p>
            ) : (
              <table className="w-full text-[13px]">
                <thead className="bg-[color:var(--muted-soft)] border-b border-[color:var(--brand-border)]">
                  <tr className="text-left text-[color:var(--brand-charcoal)]">
                    <th className="px-3 py-3 font-bold whitespace-nowrap">상태</th>
                    <th className="px-3 py-3 font-bold whitespace-nowrap">이름</th>
                    <th className="px-3 py-3 font-bold whitespace-nowrap">연락처</th>
                    <th className="px-3 py-3 font-bold whitespace-nowrap">접수일시</th>
                    {tab === "reserve" && (
                      <th className="px-3 py-3 font-bold whitespace-nowrap">희망 일정</th>
                    )}
                    <th className="px-3 py-3 font-bold whitespace-nowrap">관리</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r) => (
                    <RowItem
                      key={r.rowIndex}
                      row={r}
                      tab={tab as RecordTab}
                      isFresh={isRowFresh(r.createdAt)}
                      expanded={expanded === r.rowIndex}
                      onToggle={() =>
                        setExpanded(expanded === r.rowIndex ? null : r.rowIndex)
                      }
                      onStatus={(s) => patchStatus(r.rowIndex, s)}
                      onDelete={() => removeRow(r.rowIndex)}
                    />
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
}

/* ────────────────────────────  Row item  ──────────────────────────── */

function RowItem({
  row,
  tab,
  isFresh,
  expanded,
  onToggle,
  onStatus,
  onDelete,
}: {
  row: SheetRow;
  tab: RecordTab;
  isFresh: boolean;
  expanded: boolean;
  onToggle: () => void;
  onStatus: (s: RecordStatus) => void;
  onDelete: () => void;
}) {
  return (
    <>
      <tr
        className={[
          "border-b border-[color:var(--brand-border)] transition-colors",
          isFresh
            ? "bg-[color:var(--brand-primary)]/5 hover:bg-[color:var(--brand-primary)]/10"
            : "hover:bg-[color:var(--muted-soft)]",
        ].join(" ")}
      >
        <td className="px-3 py-3 whitespace-nowrap">
          <div className="flex items-center gap-2">
            <StatusBadge status={row.status} />
            {isFresh && (
              <span className="inline-flex items-center text-[10px] font-bold text-white bg-[color:var(--brand-sale)] rounded-md px-1.5 py-0.5">
                NEW
              </span>
            )}
          </div>
        </td>
        <td className="px-3 py-3 font-semibold text-[color:var(--brand-charcoal)] whitespace-nowrap">
          {row.name}
        </td>
        <td className="px-3 py-3 text-[color:var(--brand-charcoal)] whitespace-nowrap">
          <a
            href={`tel:${row.phone.replace(/[^0-9+]/g, "")}`}
            className="hover:text-[color:var(--brand-primary)] hover:underline"
          >
            {row.phone}
          </a>
        </td>
        <td className="px-3 py-3 text-[color:var(--muted)] whitespace-nowrap">
          {row.createdAt}
        </td>
        {tab === "reserve" && (
          <td className="px-3 py-3 text-[color:var(--brand-charcoal)] whitespace-nowrap">
            {row.date ?? "—"}
            {row.time ? (
              <span className="ml-1 text-[color:var(--brand-primary)] font-semibold">
                {row.time}
              </span>
            ) : null}
          </td>
        )}
        <td className="px-3 py-3 whitespace-nowrap">
          <div className="flex items-center gap-1">
            <ActionButton
              label="진행중"
              active={row.status === "진행중"}
              onClick={() => onStatus("진행중")}
            />
            <ActionButton
              label="완료"
              active={row.status === "완료"}
              onClick={() => onStatus("완료")}
            />
            <ActionButton
              label="삭제"
              danger
              onClick={onDelete}
            />
            <button
              type="button"
              onClick={onToggle}
              aria-label={expanded ? "상세 닫기" : "상세 열기"}
              className="ml-1 w-7 h-7 inline-flex items-center justify-center border border-[color:var(--brand-border)] rounded-lg text-[color:var(--brand-charcoal)] hover:border-[color:var(--brand-primary)] hover:text-[color:var(--brand-primary)]"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                style={{ transform: expanded ? "rotate(180deg)" : "none" }}
              >
                <path
                  d="M6 9l6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>
        </td>
      </tr>
      {expanded && (
        <tr className="border-b border-[color:var(--brand-border)] bg-[color:var(--muted-soft)]">
          <td colSpan={tab === "reserve" ? 6 : 5} className="px-3 py-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[12px]">
              <Detail label="제작종류" value={row.productType} />
              <Detail label="업종" value={row.industry || "—"} />
              <Detail
                label="추가요청"
                value={row.notes || "—"}
                wrap
              />
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

function ActionButton({
  label,
  active,
  danger,
  onClick,
}: {
  label: string;
  active?: boolean;
  danger?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "px-2 py-1 text-[11px] font-semibold border transition-colors",
        danger
          ? "border-[color:var(--brand-sale)] text-[color:var(--brand-sale)] hover:bg-[color:var(--brand-sale)] hover:text-white"
          : active
          ? "border-[color:var(--brand-primary)] bg-[color:var(--brand-primary)] text-white"
          : "border-[color:var(--brand-border)] text-[color:var(--brand-charcoal)] hover:border-[color:var(--brand-primary)] hover:text-[color:var(--brand-primary)]",
      ].join(" ")}
    >
      {label}
    </button>
  );
}

function StatusBadge({ status }: { status: RecordStatus }) {
  const cls =
    status === "완료"
      ? "border-[color:var(--brand-primary)] text-[color:var(--brand-primary)]"
      : status === "진행중"
      ? "border-[color:var(--brand-charcoal)] text-[color:var(--brand-charcoal)]"
      : "border-[color:var(--brand-border)] text-[color:var(--muted)]";
  return (
    <span
      className={`inline-flex px-2 py-1 text-[11px] font-bold border ${cls}`}
    >
      {status}
    </span>
  );
}

function Detail({
  label,
  value,
  wrap,
}: {
  label: string;
  value: string;
  wrap?: boolean;
}) {
  return (
    <div className="bg-white border border-[color:var(--brand-border)] rounded-lg p-3">
      <p className="text-[10px] font-bold text-[color:var(--muted)]">{label}</p>
      <p
        className={`mt-1 text-[12px] text-[color:var(--brand-charcoal)] ${
          wrap ? "whitespace-pre-wrap" : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
}
