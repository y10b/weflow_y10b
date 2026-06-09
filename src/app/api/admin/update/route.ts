import { NextResponse } from "next/server";
import {
  updateRowStatus,
  deleteRow,
  checkAdminPassword,
  type SheetKind,
} from "@/lib/sheets";
import type { RecordStatus } from "@/lib/types";

interface UpdateBody {
  kind: SheetKind;
  rowIndex: number;
  status?: RecordStatus;
  action?: "delete";
  pw: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as UpdateBody;
    if (!checkAdminPassword(body.pw)) {
      return new NextResponse("관리자 인증 실패", { status: 401 });
    }
    if (body.kind !== "reserve" && body.kind !== "diagnosis") {
      return new NextResponse("kind 파라미터가 잘못되었습니다.", { status: 400 });
    }
    if (!Number.isInteger(body.rowIndex) || body.rowIndex < 2) {
      return new NextResponse("rowIndex 값이 잘못되었습니다.", { status: 400 });
    }

    if (body.action === "delete") {
      await deleteRow(body.kind, body.rowIndex);
      return NextResponse.json({ ok: true });
    }

    if (body.status === "대기" || body.status === "진행중" || body.status === "완료") {
      await updateRowStatus(body.kind, body.rowIndex, body.status);
      return NextResponse.json({ ok: true });
    }

    return new NextResponse("status 또는 action 이 필요합니다.", { status: 400 });
  } catch (err) {
    console.error("[/api/admin/update] error", err);
    const msg =
      err instanceof Error ? err.message : "시트 업데이트 중 오류가 발생했습니다.";
    return new NextResponse(msg, { status: 500 });
  }
}
