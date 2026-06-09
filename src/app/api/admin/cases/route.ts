import { NextResponse } from "next/server";
import {
  listCases,
  appendCase,
  updateCase,
  setCaseVisible,
  deleteCase,
  ensureCasesHeader,
  checkAdminPassword,
} from "@/lib/sheets";
import type { CaseSheetRow } from "@/lib/types";

/* ───── GET : list ───── */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const pw = url.searchParams.get("pw");
  if (!checkAdminPassword(pw)) {
    return new NextResponse("관리자 인증 실패", { status: 401 });
  }
  try {
    const rows = await listCases();
    return NextResponse.json({ rows });
  } catch (err) {
    console.error("[/api/admin/cases GET] error", err);
    const msg =
      err instanceof Error ? err.message : "시트 읽기 중 오류가 발생했습니다.";
    return new NextResponse(msg, { status: 500 });
  }
}

/* ───── POST : append / update / toggle visible / delete / ensure header ───── */
interface CasesActionBody {
  action: "append" | "update" | "visible" | "delete" | "ensure-header";
  pw: string;
  rowIndex?: number;
  visible?: boolean;
  row?: Omit<CaseSheetRow, "rowIndex" | "createdAt">;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as CasesActionBody;
    if (!checkAdminPassword(body.pw)) {
      return new NextResponse("관리자 인증 실패", { status: 401 });
    }

    switch (body.action) {
      case "ensure-header":
        await ensureCasesHeader();
        return NextResponse.json({ ok: true });

      case "append": {
        if (!body.row) return new NextResponse("row 누락", { status: 400 });
        const r = body.row;
        if (!r.slug || !r.industry || !r.category) {
          return new NextResponse(
            "슬러그·업종·카테고리는 필수 입력입니다.",
            { status: 400 }
          );
        }
        await appendCase({
          slug: r.slug.trim(),
          industry: r.industry.trim(),
          category: r.category.trim(),
          pageType: r.pageType?.trim() || "홈페이지",
          slogan: r.slogan?.trim() || "",
          feature1: r.feature1?.trim() || "",
          feature2: r.feature2?.trim() || "",
          feature3: r.feature3?.trim() || "",
          visible: r.visible ?? true,
          createdAt: formatNow(),
        });
        return NextResponse.json({ ok: true });
      }

      case "update": {
        if (!Number.isInteger(body.rowIndex) || (body.rowIndex ?? 0) < 2) {
          return new NextResponse("rowIndex 값이 잘못되었습니다.", { status: 400 });
        }
        if (!body.row) return new NextResponse("row 누락", { status: 400 });
        const r = body.row;
        await updateCase(body.rowIndex!, {
          slug: r.slug.trim(),
          industry: r.industry.trim(),
          category: r.category.trim(),
          pageType: r.pageType?.trim() || "홈페이지",
          slogan: r.slogan?.trim() || "",
          feature1: r.feature1?.trim() || "",
          feature2: r.feature2?.trim() || "",
          feature3: r.feature3?.trim() || "",
          visible: r.visible ?? true,
          createdAt: formatNow(),
        });
        return NextResponse.json({ ok: true });
      }

      case "visible": {
        if (!Number.isInteger(body.rowIndex) || (body.rowIndex ?? 0) < 2) {
          return new NextResponse("rowIndex 값이 잘못되었습니다.", { status: 400 });
        }
        if (typeof body.visible !== "boolean") {
          return new NextResponse("visible 값이 잘못되었습니다.", { status: 400 });
        }
        await setCaseVisible(body.rowIndex!, body.visible);
        return NextResponse.json({ ok: true });
      }

      case "delete": {
        if (!Number.isInteger(body.rowIndex) || (body.rowIndex ?? 0) < 2) {
          return new NextResponse("rowIndex 값이 잘못되었습니다.", { status: 400 });
        }
        await deleteCase(body.rowIndex!);
        return NextResponse.json({ ok: true });
      }

      default:
        return new NextResponse("알 수 없는 action 입니다.", { status: 400 });
    }
  } catch (err) {
    console.error("[/api/admin/cases POST] error", err);
    const msg =
      err instanceof Error ? err.message : "사례 시트 작업 중 오류가 발생했습니다.";
    return new NextResponse(msg, { status: 500 });
  }
}

function formatNow() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
