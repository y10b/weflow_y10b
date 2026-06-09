/**
 * 서버 사이드 UTM 유틸. (lib/tracking.ts 는 브라우저 전용 모듈이라 분리)
 */

import type { UtmPayload } from "./types";

export interface UtmFields {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
  referrer: string;
  landingPath: string;
}

export function utmFromPayload(p: UtmPayload): UtmFields {
  return {
    utmSource: p.utmSource ?? "",
    utmMedium: p.utmMedium ?? "",
    utmCampaign: p.utmCampaign ?? "",
    utmTerm: p.utmTerm ?? "",
    utmContent: p.utmContent ?? "",
    referrer: p.referrer ?? "",
    landingPath: p.landingPath ?? "",
  };
}

/** 시트의 "유입" 컬럼에 들어갈 한 줄 요약. */
export function summarizeUtm(u: UtmFields): string {
  const pairs: string[] = [];
  if (u.utmSource) pairs.push(`source=${u.utmSource}`);
  if (u.utmMedium) pairs.push(`medium=${u.utmMedium}`);
  if (u.utmCampaign) pairs.push(`campaign=${u.utmCampaign}`);
  if (u.utmTerm) pairs.push(`term=${u.utmTerm}`);
  if (u.utmContent) pairs.push(`content=${u.utmContent}`);
  if (!pairs.length && u.referrer) pairs.push(`ref=${shorten(u.referrer, 60)}`);
  if (u.landingPath) pairs.push(`landing=${shorten(u.landingPath, 40)}`);
  return pairs.join(" / ");
}

function shorten(s: string, max: number) {
  return s.length > max ? s.slice(0, max - 1) + "…" : s;
}
