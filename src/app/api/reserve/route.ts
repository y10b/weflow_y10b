import { NextResponse } from "next/server";
import { appendRow } from "@/lib/sheets";
import { notifySlack } from "@/lib/notify";
import { utmFromPayload, summarizeUtm } from "@/lib/utm";
import type { ReserveInput, SheetRow } from "@/lib/types";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ReserveInput;

    if (!body?.name || !body?.phone || !body?.productType) {
      return new NextResponse(
        "필수 입력값(이름·연락처·제작종류)이 누락되었습니다.",
        { status: 400 }
      );
    }
    if (!body.agree) {
      return new NextResponse("개인정보 수집 및 상담 동의가 필요합니다.", {
        status: 400,
      });
    }
    if (!body.date) {
      return new NextResponse("희망 날짜를 선택해주세요.", { status: 400 });
    }

    const utm = utmFromPayload(body);
    const source = summarizeUtm(utm);

    const row: SheetRow = {
      rowIndex: 0,
      createdAt: formatNow(),
      name: body.name.trim(),
      phone: body.phone.trim(),
      productType: body.productType,
      industry: body.industry?.trim() ?? "",
      notes: body.notes?.trim() ?? "",
      date: body.date,
      time: body.time?.trim() ?? "",
      status: "대기",
      source,
    };

    await appendRow("reserve", row);

    void notifySlack({
      kind: "reserve",
      row,
      utm,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/reserve] error", err);
    const msg =
      err instanceof Error ? err.message : "서버 처리 중 오류가 발생했습니다.";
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
