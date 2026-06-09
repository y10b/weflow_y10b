import { NextResponse } from "next/server";
import { listRows, checkAdminPassword, type SheetKind } from "@/lib/sheets";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const kind = url.searchParams.get("kind") as SheetKind | null;
  const pw = url.searchParams.get("pw");

  if (!checkAdminPassword(pw)) {
    return new NextResponse("관리자 인증 실패", { status: 401 });
  }
  if (kind !== "reserve" && kind !== "diagnosis") {
    return new NextResponse("kind 파라미터가 잘못되었습니다.", { status: 400 });
  }

  try {
    const rows = await listRows(kind);
    return NextResponse.json({ rows });
  } catch (err) {
    console.error("[/api/admin/list] error", err);
    const msg =
      err instanceof Error ? err.message : "시트 읽기 중 오류가 발생했습니다.";
    return new NextResponse(msg, { status: 500 });
  }
}
