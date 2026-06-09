/**
 * UTM 트래킹 유틸리티.
 *
 * 동작 방식:
 *   1) 사용자가 광고/검색에서 ?utm_source=...&utm_medium=... 형태로 사이트에 처음 들어옴
 *   2) sessionStorage 에 UTM 값과 첫 진입 URL/referrer 를 저장
 *   3) 폼 제출 시 InquiryForm 이 이 값을 자동으로 hidden 필드처럼 함께 전송
 *   4) 서버는 받은 값을 시트에 함께 기록 + Slack 알림에도 포함
 *
 * sessionStorage 를 쓰는 이유:
 *   - 페이지 이동을 해도 같은 탭에서 유지됨
 *   - 다음 세션(다음 방문)에서는 새로 캡쳐 → 마지막 광고 채널 추적이 가능
 */

const STORAGE_KEY = "weflow_utm_v1";

export interface UtmData {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
  referrer: string;
  landingPath: string;
}

const EMPTY: UtmData = {
  utmSource: "",
  utmMedium: "",
  utmCampaign: "",
  utmTerm: "",
  utmContent: "",
  referrer: "",
  landingPath: "",
};

/** 현재 URL의 utm_* 파라미터를 캡쳐해서 세션에 저장. 한 번 저장되면 재방문 시까지 유지. */
export function captureUtm(): void {
  if (typeof window === "undefined") return;

  // 이미 저장된 값이 있으면 덮어쓰지 않는다. (첫 진입 채널 보존)
  const existing = readUtm();
  const hasExisting = Object.values(existing).some((v) => v);

  const url = new URL(window.location.href);
  const fromQuery = (k: string) => url.searchParams.get(k) ?? "";

  const fresh: UtmData = {
    utmSource: fromQuery("utm_source"),
    utmMedium: fromQuery("utm_medium"),
    utmCampaign: fromQuery("utm_campaign"),
    utmTerm: fromQuery("utm_term"),
    utmContent: fromQuery("utm_content"),
    referrer: document.referrer || "",
    landingPath: window.location.pathname + window.location.search,
  };

  const hasFresh = Object.values(fresh).some((v) => v);

  // 케이스 1: 첫 진입에 utm 가 붙어 있음 → 무조건 저장 (덮어쓰기)
  // 케이스 2: 첫 진입에 utm 없음 + 이미 저장값 있음 → 유지
  // 케이스 3: 첫 진입에 utm 없음 + 저장값 없음 → fresh 저장 (referrer 만 남음)
  if (!hasFresh && hasExisting) return;

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  } catch {
    /* sessionStorage 가 막혀 있어도 폼 동작에는 영향 없음 */
  }
}

/** 저장된 UTM 값 읽기. */
export function readUtm(): UtmData {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<UtmData>;
    return {
      utmSource: parsed.utmSource ?? "",
      utmMedium: parsed.utmMedium ?? "",
      utmCampaign: parsed.utmCampaign ?? "",
      utmTerm: parsed.utmTerm ?? "",
      utmContent: parsed.utmContent ?? "",
      referrer: parsed.referrer ?? "",
      landingPath: parsed.landingPath ?? "",
    };
  } catch {
    return EMPTY;
  }
}

/** 한 줄 요약 텍스트. 시트의 "유입" 컬럼이나 슬랙 알림용. */
export function summarizeUtm(u: UtmData): string {
  const pairs: string[] = [];
  if (u.utmSource) pairs.push(`source=${u.utmSource}`);
  if (u.utmMedium) pairs.push(`medium=${u.utmMedium}`);
  if (u.utmCampaign) pairs.push(`campaign=${u.utmCampaign}`);
  if (u.utmTerm) pairs.push(`term=${u.utmTerm}`);
  if (u.utmContent) pairs.push(`content=${u.utmContent}`);
  if (!pairs.length && u.referrer) pairs.push(`ref=${u.referrer}`);
  return pairs.join(" / ");
}
