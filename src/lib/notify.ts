/**
 * Slack Incoming Webhook 알림.
 *
 * 환경변수:
 *   SLACK_WEBHOOK_URL — https://hooks.slack.com/services/...
 *
 * 누락 시 조용히 패스 (개발 환경 / 미설정 환경에서도 폼 동작에는 영향 X).
 */

import type { SheetRow } from "./types";
import type { UtmFields } from "./utm";
import { summarizeUtm } from "./utm";

interface NotifyArgs {
  kind: "diagnosis" | "reserve";
  row: SheetRow;
  utm: UtmFields;
}

export async function notifySlack({ kind, row, utm }: NotifyArgs): Promise<void> {
  const url = process.env.SLACK_WEBHOOK_URL;
  if (!url) return;

  const title =
    kind === "reserve" ? "📅 새 상담 예약" : "📨 새 무료진단 신청";

  const fields: { label: string; value: string }[] = [
    { label: "이름", value: row.name },
    { label: "연락처", value: row.phone },
    { label: "제작종류", value: row.productType },
    { label: "업종", value: row.industry || "—" },
  ];
  if (kind === "reserve") {
    fields.push({
      label: "희망 일정",
      value: `${row.date ?? ""} ${row.time ?? ""}`.trim() || "—",
    });
  }
  if (row.notes) fields.push({ label: "추가요청", value: row.notes });

  const utmSummary = summarizeUtm(utm);
  if (utmSummary) fields.push({ label: "유입", value: utmSummary });

  // Slack Block Kit
  const payload = {
    text: title,
    blocks: [
      {
        type: "header",
        text: { type: "plain_text", text: title, emoji: true },
      },
      {
        type: "section",
        fields: fields.flatMap((f) => [
          { type: "mrkdwn", text: `*${f.label}*` },
          { type: "mrkdwn", text: f.value.replace(/[*_`]/g, "") },
        ]),
      },
      {
        type: "context",
        elements: [
          {
            type: "mrkdwn",
            text: `접수: ${row.createdAt}`,
          },
        ],
      },
    ],
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.warn(
        `[notify/slack] webhook responded ${res.status}: ${text.slice(0, 200)}`
      );
    }
  } catch (err) {
    console.warn("[notify/slack] failed:", err);
  }
}
