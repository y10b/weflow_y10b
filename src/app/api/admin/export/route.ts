import { NextResponse } from "next/server";
import * as XLSX from "xlsx";
import { listRows, checkAdminPassword } from "@/lib/sheets";

/**
 * 예약 + 문의 + 전체 시트를 하나의 .xlsx 파일로 묶어 반환.
 *
 * 쿼리: ?pw=관리자비밀번호
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const pw = url.searchParams.get("pw");
  if (!checkAdminPassword(pw)) {
    return new NextResponse("관리자 인증 실패", { status: 401 });
  }

  try {
    const [reserve, diagnosis] = await Promise.all([
      listRows("reserve"),
      listRows("diagnosis"),
    ]);

    const wb = XLSX.utils.book_new();

    const reserveRows = reserve.map((r) => ({
      접수일시: r.createdAt,
      이름: r.name,
      연락처: r.phone,
      제작종류: r.productType,
      업종: r.industry,
      추가요청: r.notes,
      희망날짜: r.date ?? "",
      희망시간: r.time ?? "",
      상태: r.status,
    }));
    const reserveSheet = XLSX.utils.json_to_sheet(reserveRows);
    XLSX.utils.book_append_sheet(wb, reserveSheet, "예약");

    const diagnosisRows = diagnosis.map((r) => ({
      접수일시: r.createdAt,
      이름: r.name,
      연락처: r.phone,
      제작종류: r.productType,
      업종: r.industry,
      추가요청: r.notes,
      상태: r.status,
    }));
    const diagnosisSheet = XLSX.utils.json_to_sheet(diagnosisRows);
    XLSX.utils.book_append_sheet(wb, diagnosisSheet, "문의");

    const buf = XLSX.write(wb, { type: "array", bookType: "xlsx" }) as ArrayBuffer;

    const today = new Date();
    const fileName = `weflow_${today.getFullYear()}${String(
      today.getMonth() + 1
    ).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}.xlsx`;

    return new NextResponse(buf, {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[/api/admin/export] error", err);
    const msg =
      err instanceof Error ? err.message : "엑셀 생성 중 오류가 발생했습니다.";
    return new NextResponse(msg, { status: 500 });
  }
}
