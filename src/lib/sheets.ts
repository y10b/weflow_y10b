import { google, sheets_v4 } from "googleapis";
import type { CaseSheetRow, RecordStatus, SheetRow } from "./types";

/**
 * Google Sheets 데이터 액세스 레이어.
 *
 * 시트 3개:
 *  - "예약" : 접수일시 / 이름 / 연락처 / 제작종류 / 업종 / 추가요청 / 희망날짜 / 희망시간 / 상태
 *  - "문의" : 접수일시 / 이름 / 연락처 / 제작종류 / 업종 / 추가요청 / 상태
 *  - "사례" : 슬러그 / 업종 / 카테고리 / 페이지유형 / 슬로건 /
 *           기능1 / 기능2 / 기능3 / 노출 / 등록일시
 *
 * 모든 시트는 1행이 헤더, 데이터는 2행부터.
 */

export const SHEET_NAMES = {
  reserve: "예약",
  diagnosis: "문의",
} as const;

export type SheetKind = keyof typeof SHEET_NAMES;

export const CASES_SHEET_NAME = "사례";

const RESERVE_HEADER = [
  "접수일시",
  "이름",
  "연락처",
  "제작종류",
  "업종",
  "추가요청",
  "희망날짜",
  "희망시간",
  "상태",
  "유입",
];

const DIAGNOSIS_HEADER = [
  "접수일시",
  "이름",
  "연락처",
  "제작종류",
  "업종",
  "추가요청",
  "상태",
  "유입",
];

const CASES_HEADER = [
  "슬러그",
  "업종",
  "카테고리",
  "페이지유형",
  "슬로건",
  "기능1",
  "기능2",
  "기능3",
  "노출",
  "등록일시",
];

function getEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`환경변수 ${name} 가 설정되지 않았습니다.`);
  return v;
}

function getOptionalEnv(name: string): string | undefined {
  return process.env[name];
}

/** Service Account 기반 JWT 클라이언트 생성. */
function getAuth() {
  const email = getEnv("GOOGLE_SERVICE_ACCOUNT_EMAIL");
  const rawKey = getEnv("GOOGLE_SERVICE_ACCOUNT_KEY");
  const key = rawKey.replace(/\\n/g, "\n");
  return new google.auth.JWT({
    email,
    key,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
}

function getSheetId(): string {
  return getEnv("GOOGLE_SHEET_ID");
}

let cachedClient: sheets_v4.Sheets | null = null;
function getClient(): sheets_v4.Sheets {
  if (cachedClient) return cachedClient;
  cachedClient = google.sheets({ version: "v4", auth: getAuth() });
  return cachedClient;
}

function getHeader(kind: SheetKind) {
  return kind === "reserve" ? RESERVE_HEADER : DIAGNOSIS_HEADER;
}

/* ───── Public API ───── */

/** 시트의 모든 데이터 행 (헤더 제외) 을 SheetRow 로 반환. */
export async function listRows(kind: SheetKind): Promise<SheetRow[]> {
  const sheets = getClient();
  const sheetName = SHEET_NAMES[kind];
  // 예약: A~J (10 columns), 문의: A~H (8 columns) — 안전하게 J 까지 읽음
  const range = `${sheetName}!A2:J10000`;

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: getSheetId(),
    range,
  });

  const values = res.data.values ?? [];
  return values.map((row, idx) => parseRow(kind, row, idx + 2));
}

/** 행 1건 추가. (Append) */
export async function appendRow(
  kind: SheetKind,
  row: SheetRow
): Promise<void> {
  const sheets = getClient();
  const sheetName = SHEET_NAMES[kind];
  const values = serializeRow(kind, row);
  await sheets.spreadsheets.values.append({
    spreadsheetId: getSheetId(),
    range: `${sheetName}!A2`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [values],
    },
  });
}

/** 특정 행의 상태값을 변경. (예약: I 열, 문의: G 열) */
export async function updateRowStatus(
  kind: SheetKind,
  rowIndex: number,
  status: RecordStatus
): Promise<void> {
  const sheets = getClient();
  const sheetName = SHEET_NAMES[kind];
  const statusCol = kind === "reserve" ? "I" : "G";
  await sheets.spreadsheets.values.update({
    spreadsheetId: getSheetId(),
    range: `${sheetName}!${statusCol}${rowIndex}`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [[status]] },
  });
}

/** 특정 행 삭제. (실제 row 삭제, 위 행들이 한 칸씩 위로 올라옴) */
export async function deleteRow(
  kind: SheetKind,
  rowIndex: number
): Promise<void> {
  const sheets = getClient();
  const sheetName = SHEET_NAMES[kind];
  // We need numeric sheetId to use deleteDimension
  const meta = await sheets.spreadsheets.get({
    spreadsheetId: getSheetId(),
    fields: "sheets(properties(sheetId,title))",
  });
  const sheet = meta.data.sheets?.find(
    (s) => s.properties?.title === sheetName
  );
  if (!sheet?.properties?.sheetId && sheet?.properties?.sheetId !== 0) {
    throw new Error(`시트 "${sheetName}" 을 찾을 수 없습니다.`);
  }
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId: getSheetId(),
    requestBody: {
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId: sheet.properties.sheetId,
              dimension: "ROWS",
              startIndex: rowIndex - 1,
              endIndex: rowIndex,
            },
          },
        },
      ],
    },
  });
}

/** 시트가 비어있다면 헤더 행을 보장. (관리 페이지에서 호출 가능) */
export async function ensureHeader(kind: SheetKind): Promise<void> {
  const sheets = getClient();
  const sheetName = SHEET_NAMES[kind];
  const header = getHeader(kind);
  await sheets.spreadsheets.values.update({
    spreadsheetId: getSheetId(),
    range: `${sheetName}!A1:${columnLetter(header.length)}1`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [header] },
  });
}

/** 관리자 비밀번호 확인. (없으면 항상 통과 ─ 개발 편의) */
export function checkAdminPassword(input: string | null | undefined) {
  const required = getOptionalEnv("ADMIN_PASSWORD");
  if (!required) return true;
  return typeof input === "string" && input === required;
}

/* ───── Row (de)serialization ───── */

function serializeRow(kind: SheetKind, row: SheetRow): string[] {
  if (kind === "reserve") {
    return [
      row.createdAt,
      row.name,
      row.phone,
      row.productType,
      row.industry,
      row.notes,
      row.date ?? "",
      row.time ?? "",
      row.status,
      row.source ?? "",
    ];
  }
  return [
    row.createdAt,
    row.name,
    row.phone,
    row.productType,
    row.industry,
    row.notes,
    row.status,
    row.source ?? "",
  ];
}

function parseRow(kind: SheetKind, values: string[], rowIndex: number): SheetRow {
  const get = (i: number) => values[i] ?? "";
  if (kind === "reserve") {
    return {
      rowIndex,
      createdAt: get(0),
      name: get(1),
      phone: get(2),
      productType: get(3),
      industry: get(4),
      notes: get(5),
      date: get(6),
      time: get(7),
      status: (get(8) as RecordStatus) || "대기",
      source: get(9),
    };
  }
  return {
    rowIndex,
    createdAt: get(0),
    name: get(1),
    phone: get(2),
    productType: get(3),
    industry: get(4),
    notes: get(5),
    status: (get(6) as RecordStatus) || "대기",
    source: get(7),
  };
}

function columnLetter(n: number): string {
  let s = "";
  let x = n;
  while (x > 0) {
    const r = (x - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    x = Math.floor((x - 1) / 26);
  }
  return s;
}

/* ───────────────────────  사례 시트 ─────────────────────── */

/** "사례" 시트의 모든 데이터 행을 읽어온다. */
export async function listCases(): Promise<CaseSheetRow[]> {
  const sheets = getClient();
  const range = `${CASES_SHEET_NAME}!A2:J10000`;
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: getSheetId(),
    range,
  });
  const values = res.data.values ?? [];
  return values.map((row, idx) => parseCaseRow(row, idx + 2));
}

/** 새 사례 한 건을 시트 마지막에 추가. */
export async function appendCase(row: Omit<CaseSheetRow, "rowIndex">): Promise<void> {
  const sheets = getClient();
  const values = serializeCaseRow(row);
  await sheets.spreadsheets.values.append({
    spreadsheetId: getSheetId(),
    range: `${CASES_SHEET_NAME}!A2`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: [values] },
  });
}

/** 특정 행의 모든 컬럼을 업데이트. */
export async function updateCase(
  rowIndex: number,
  row: Omit<CaseSheetRow, "rowIndex">
): Promise<void> {
  const sheets = getClient();
  const values = serializeCaseRow(row);
  await sheets.spreadsheets.values.update({
    spreadsheetId: getSheetId(),
    range: `${CASES_SHEET_NAME}!A${rowIndex}:J${rowIndex}`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [values] },
  });
}

/** "노출" 컬럼만 토글. */
export async function setCaseVisible(
  rowIndex: number,
  visible: boolean
): Promise<void> {
  const sheets = getClient();
  await sheets.spreadsheets.values.update({
    spreadsheetId: getSheetId(),
    range: `${CASES_SHEET_NAME}!I${rowIndex}`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [[visible ? "true" : "false"]] },
  });
}

/** 사례 행 삭제. */
export async function deleteCase(rowIndex: number): Promise<void> {
  const sheets = getClient();
  const meta = await sheets.spreadsheets.get({
    spreadsheetId: getSheetId(),
    fields: "sheets(properties(sheetId,title))",
  });
  const sheet = meta.data.sheets?.find(
    (s) => s.properties?.title === CASES_SHEET_NAME
  );
  if (!sheet?.properties?.sheetId && sheet?.properties?.sheetId !== 0) {
    throw new Error(`시트 "${CASES_SHEET_NAME}" 을 찾을 수 없습니다.`);
  }
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId: getSheetId(),
    requestBody: {
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId: sheet.properties.sheetId,
              dimension: "ROWS",
              startIndex: rowIndex - 1,
              endIndex: rowIndex,
            },
          },
        },
      ],
    },
  });
}

/** "사례" 시트의 헤더를 보장. (초기 세팅 시 호출) */
export async function ensureCasesHeader(): Promise<void> {
  const sheets = getClient();
  await sheets.spreadsheets.values.update({
    spreadsheetId: getSheetId(),
    range: `${CASES_SHEET_NAME}!A1:${columnLetter(CASES_HEADER.length)}1`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [CASES_HEADER] },
  });
}

function serializeCaseRow(row: Omit<CaseSheetRow, "rowIndex">): string[] {
  return [
    row.slug,
    row.industry,
    row.category,
    row.pageType,
    row.slogan,
    row.feature1,
    row.feature2,
    row.feature3,
    row.visible ? "true" : "false",
    row.createdAt,
  ];
}

function parseCaseRow(values: string[], rowIndex: number): CaseSheetRow {
  const get = (i: number) => values[i] ?? "";
  return {
    rowIndex,
    slug: get(0),
    industry: get(1),
    category: get(2),
    pageType: get(3),
    slogan: get(4),
    feature1: get(5),
    feature2: get(6),
    feature3: get(7),
    visible: get(8).toLowerCase() !== "false",
    createdAt: get(9),
  };
}
