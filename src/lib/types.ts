/**
 * Form input types — shared by client form components and API route handlers.
 */

export type ProductType =
  | "랜딩페이지 제작"
  | "홈페이지 제작"
  | "랜딩 & 홈페이지 제작"
  | "기타(WEFLOW 케어플랜)";

export type RecordStatus = "대기" | "진행중" | "완료";

/** 폼에서 함께 전송되는 UTM/유입 정보. 클라이언트가 sessionStorage 에서 읽어 보낸다. */
export interface UtmPayload {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  referrer?: string;
  landingPath?: string;
}

export interface DiagnosisInput extends UtmPayload {
  name: string;
  phone: string;
  productType: ProductType | "";
  industry: string;
  notes: string;
  agree: boolean;
}

export interface ReserveInput extends DiagnosisInput {
  /** ISO date "YYYY-MM-DD" */
  date: string;
  /** "HH:MM" or 직접 입력 텍스트 */
  time: string;
}

export interface SheetRow {
  /** Row index in the sheet (header is row 1, data starts at row 2) */
  rowIndex: number;
  createdAt: string;
  name: string;
  phone: string;
  productType: string;
  industry: string;
  notes: string;
  /** ISO date */
  date?: string;
  /** Time string */
  time?: string;
  status: RecordStatus;
  /** 유입 채널 한 줄 요약. (예: "source=naver / medium=ad / campaign=spring") */
  source?: string;
}

/**
 * 성공사례 시트의 한 행.
 * 시트 컬럼:
 *   A 슬러그 / B 업종 / C 카테고리 / D 페이지유형 / E 슬로건
 *   F 기능1 / G 기능2 / H 기능3 / I 노출
 *   J 등록일시
 */
export interface CaseSheetRow {
  /** Row index in the sheet (header is row 1, data starts at row 2) */
  rowIndex: number;
  slug: string;
  industry: string;
  category: string;
  pageType: string;
  slogan: string;
  feature1: string;
  feature2: string;
  feature3: string;
  /** "true" / "false" — 화면 노출 여부 */
  visible: boolean;
  createdAt: string;
}
