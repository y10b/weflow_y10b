// 회사 정보
export const COMPANY = {
  name: "WEFLOW",
  nameKo: "위플로우",
  ceo: "신서준",
  bizNo: "884-07-03480",
  email: "contact@weflowlab.kr",
  phone: "010-2971-7280",
  hours: "연중무휴 24시간 상담가능",
  tagline: "제작부터 관리까지 비즈니스 성장을 함께합니다.",
  year: 2026,
} as const;

// 외부 링크
export const LINKS = {
  kakao: "http://pf.kakao.com/_xntCbX",
  blog: "https://m.blog.naver.com/weflowlab",
  instagram:
    "https://www.instagram.com/weflowlab.kr?igsh=b2c1eTdwbHo2bWRt",
  facebook:
    "https://www.facebook.com/profile.php?fb_profile_edit_entry_point=%7B%22click_point%22%3A%22edit_profile_button%22%2C%22feature%22%3A%22profile_header%22%7D&id=61590187124682&sk=about",
  phoneHref: "tel:010-2971-7280",
} as const;

// 네비게이션
export const NAV_ITEMS = [
  { label: "홈", href: "/" },
  { label: "서비스", href: "/service" },
  { label: "제작플랜&가격안내", href: "/pricing" },
  { label: "성공사례", href: "/cases" },
  { label: "예약", href: "/reserve" },
  { label: "무료진단받기", href: "/diagnosis" },
] as const;

// 제작 종류
export const PRODUCT_TYPES = [
  "랜딩페이지 제작",
  "홈페이지 제작",
  "랜딩 & 홈페이지 제작",
  "기타(WEFLOW 케어플랜)",
] as const;

// 성공사례 카테고리 (카드 칩 색상 키)
export const CASE_CATEGORIES = [
  "피트니스",
  "전문직",
  "뷰티",
  "반려동물",
  "교육",
  "외식·카페",
  "생활서비스",
  "자동차",
  "기타",
] as const;

export type CaseCategory = (typeof CASE_CATEGORIES)[number];

export type PageType = "홈페이지" | "랜딩페이지";

export interface CaseItem {
  slug: string;
  industry: string;
  category: CaseCategory;
  pageType: PageType;
  slogan: string;
  features: [string, string] | [string, string, string];
}

/**
 * 30개 업종 성공사례 (참조: https://weflow-ten.vercel.app/cases 구조).
 * 카드에는 카테고리 칩 + 페이지 유형 칩 + 업종명 + 슬로건 + 기능 태그가 표시됩니다.
 */
export const CASE_ITEMS: CaseItem[] = [
  // 피트니스 (3)
  { slug: "pt", industry: "PT샵", category: "피트니스", pageType: "홈페이지", slogan: "1:1 맞춤 트레이닝, 지금 시작하세요", features: ["반응형", "카카오 연동", "문의 전환"] },
  { slug: "pilates", industry: "필라테스", category: "피트니스", pageType: "랜딩페이지", slogan: "체형 교정부터 재활까지, 검증된 필라테스", features: ["예약 시스템", "체험 신청"] },
  { slug: "gym", industry: "헬스장", category: "피트니스", pageType: "홈페이지", slogan: "지역 1등 헬스장의 시설과 가격을 한 번에", features: ["반응형", "시설 갤러리", "결제 안내"] },

  // 전문직 (4)
  { slug: "insurance", industry: "보험 설계", category: "전문직", pageType: "랜딩페이지", slogan: "보험 비교부터 가입까지 30초 진단", features: ["진단 폼", "상담 예약"] },
  { slug: "law", industry: "법률 사무소", category: "전문직", pageType: "홈페이지", slogan: "분야별 전문 변호사 무료 상담", features: ["반응형", "사례 페이지", "전화 연동"] },
  { slug: "tax", industry: "세무사 사무소", category: "전문직", pageType: "홈페이지", slogan: "사업자 절세, 처음 상담은 무료", features: ["문의 폼", "공지 게시판"] },
  { slug: "realestate", industry: "공인중개사", category: "전문직", pageType: "랜딩페이지", slogan: "동네 매물부터 사옥까지, 정확한 시세 안내", features: ["지역 노출", "카카오 채널"] },

  // 외식·카페 (2)
  { slug: "cafe", industry: "카페", category: "외식·카페", pageType: "홈페이지", slogan: "메뉴·위치·예약을 한 페이지에", features: ["메뉴판", "지도 임베드"] },
  { slug: "kidscafe", industry: "키즈카페", category: "외식·카페", pageType: "랜딩페이지", slogan: "주말 예약은 빠르게, 안전한 키즈카페", features: ["예약 폼", "후기 노출"] },

  // 뷰티 (5)
  { slug: "hair", industry: "미용실", category: "뷰티", pageType: "랜딩페이지", slogan: "디자이너별 시술 사진과 예약을 한 번에", features: ["디자이너 소개", "카카오 예약"] },
  { slug: "nail", industry: "네일샵", category: "뷰티", pageType: "랜딩페이지", slogan: "시즌별 디자인, 자세히 보고 바로 예약", features: ["인스타 연동", "예약 폼"] },
  { slug: "skin", industry: "피부관리샵", category: "뷰티", pageType: "홈페이지", slogan: "프로그램별 가격을 투명하게", features: ["가격표", "체험 신청"] },
  { slug: "waxing", industry: "왁싱샵", category: "뷰티", pageType: "랜딩페이지", slogan: "1인 1실 청결, 첫 방문 할인", features: ["할인 쿠폰", "예약 폼"] },
  { slug: "semi", industry: "반영구샵", category: "뷰티", pageType: "랜딩페이지", slogan: "자연스러운 라인, 작가 포트폴리오로 확인", features: ["포트폴리오", "카카오 채널"] },

  // 반려동물 (2)
  { slug: "petgroom", industry: "애견미용", category: "반려동물", pageType: "랜딩페이지", slogan: "견종별 맞춤 미용과 사진 후기", features: ["견종 안내", "예약 폼"] },
  { slug: "petshop", industry: "반려동물 용품점", category: "반려동물", pageType: "홈페이지", slogan: "오프라인 매장 정보 + 카카오 주문", features: ["메뉴 노출", "카카오 주문"] },

  // 교육 (5)
  { slug: "study-cafe", industry: "스터디카페", category: "교육", pageType: "랜딩페이지", slogan: "정기권 안내와 좌석 예약을 한 화면에", features: ["요금제 표", "공지 알림"] },
  { slug: "eng-academy", industry: "영어학원", category: "교육", pageType: "홈페이지", slogan: "레벨별 커리큘럼과 무료 레벨테스트", features: ["커리큘럼", "레벨테스트 신청"] },
  { slug: "math-academy", industry: "수학학원", category: "교육", pageType: "홈페이지", slogan: "학년별 결과로 보여드리는 수업 후기", features: ["성적 사례", "상담 예약"] },
  { slug: "test-academy", industry: "입시학원", category: "교육", pageType: "홈페이지", slogan: "최근 합격 사례와 정시·수시 안내", features: ["합격 안내", "상담 폼"] },
  { slug: "tutoring", industry: "개인과외", category: "교육", pageType: "랜딩페이지", slogan: "선생님 프로필과 첫 수업 신청", features: ["프로필 카드", "예약 폼"] },

  // 생활서비스 (3)
  { slug: "cleaning", industry: "청소업체", category: "생활서비스", pageType: "랜딩페이지", slogan: "평수 입력만으로 견적 즉시 확인", features: ["견적 계산기", "예약 폼"] },
  { slug: "interior", industry: "인테리어 업체", category: "생활서비스", pageType: "홈페이지", slogan: "시공 전후 사진과 후기를 한 페이지에", features: ["시공 갤러리", "상담 신청"] },
  { slug: "moving", industry: "이사 업체", category: "생활서비스", pageType: "랜딩페이지", slogan: "이사 종류별 빠른 견적 비교", features: ["견적 폼", "통화 연결"] },

  // 자동차 (2)
  { slug: "detailing", industry: "자동차 디테일링", category: "자동차", pageType: "랜딩페이지", slogan: "패키지별 가격과 예약을 한 페이지에", features: ["패키지 표", "예약 폼"] },
  { slug: "rental", industry: "렌터카 업체", category: "자동차", pageType: "홈페이지", slogan: "차량 보기 → 카카오 문의가 가장 쉬운 흐름", features: ["차량 리스트", "카카오 문의"] },

  // 기타 (2)
  { slug: "wedding", industry: "웨딩/스냅 업체", category: "기타", pageType: "홈페이지", slogan: "패키지·작가별 포트폴리오 노출", features: ["포트폴리오", "예약 폼"] },
  { slug: "smb-corp", industry: "소상공인 기업형 홈페이지", category: "기타", pageType: "홈페이지", slogan: "회사소개·서비스·연락처 3분 만에 완성", features: ["반응형", "문의 폼"] },
];

/** 카테고리별 카드 헤더 색상 (브랜드 5색 안에서 분기) */
export const CATEGORY_COLORS: Record<CaseCategory, { from: string; to: string }> = {
  "피트니스":     { from: "#0EA5E9", to: "#1E40AF" },
  "전문직":       { from: "#0F172A", to: "#1E40AF" },
  "뷰티":         { from: "#DC2626", to: "#1E40AF" },
  "반려동물":     { from: "#0EA5E9", to: "#0F172A" },
  "교육":         { from: "#1E40AF", to: "#0F172A" },
  "외식·카페":    { from: "#DC2626", to: "#0F172A" },
  "생활서비스":   { from: "#0F172A", to: "#0EA5E9" },
  "자동차":       { from: "#1E40AF", to: "#DC2626" },
  "기타":         { from: "#0EA5E9", to: "#1E40AF" },
};

/** 기존 INDUSTRIES — 다른 페이지에서 단순 리스트가 필요할 때 사용. */
export const INDUSTRIES = CASE_ITEMS.map((c) => c.industry) as readonly string[];

// 후기 24개
export const TESTIMONIALS = [
  { stars: 5, name: "OO pt샵 대표", text: "문의 버튼 위치 바꾸고 상담 문의가 확실히 늘었어요." },
  { stars: 5, name: "OO 필라테스 대표", text: "수정 요청도 빠르게 처리해주셔서 만족합니다." },
  { stars: 5, name: "OO 헬스장 대표", text: "디자인보다 문의 구조를 신경 써주는 게 좋았습니다." },
  { stars: 5, name: "OO 보험설계 대표", text: "랜딩페이지 제작 후 상담 문의가 늘었어요." },
  { stars: 5, name: "OO 법률 사무소 대표", text: "설명도 쉽게 해주셔서 진행하기 편했습니다." },
  { stars: 5, name: "OO 세무사 사무소 대표", text: "광고 연결까지 한 번에 진행돼서 편했어요." },
  { stars: 5, name: "OO 공인중개사 대표", text: "피드백 속도가 진짜 빨랐습니다." },
  { stars: 5, name: "OO 카페 대표", text: "모바일 화면이 훨씬 보기 좋아졌어요." },
  { stars: 5, name: "OO 미용실 대표", text: "생각보다 제작 기간이 빨라 놀랐습니다." },
  { stars: 5, name: "OO 네일샵 대표", text: "업종 특성에 맞게 잘 만들어주셨어요." },
  { stars: 5, name: "OO 피부관리샵 대표", text: "기획부터 같이 잡아줘서 부담이 없었습니다." },
  { stars: 5, name: "OO 왁싱샵 대표", text: "광고 세팅 방향도 알려줘서 도움됐어요." },
  { stars: 5, name: "OO 반영구샵 대표", text: "예약 문의가 전보다 더 잘 들어옵니다." },
  { stars: 5, name: "OO 피부관리샵 대표", text: "PT샵 구조를 잘 이해하고 계시더라고요." },
  { stars: 5, name: "OO 애견미용 대표", text: "필라테스 문의 동선이 훨씬 좋아졌어요." },
  { stars: 5, name: "OO 반려동물 용품점 대표", text: "보험 상담 페이지가 깔끔하게 정리됐어요." },
  { stars: 5, name: "OO 키즈카페 대표", text: "수정 요청해도 응답이 빨라 좋았습니다." },
  { stars: 5, name: "OO 스터디카페 대표", text: "홈페이지 만들고 끝이 아니라 관리도 해줘요." },
  { stars: 5, name: "OO 영어학원 대표", text: "SEO 부분까지 신경 써줘서 만족합니다." },
  { stars: 5, name: "OO 입시학원 대표", text: "카카오 문의 연결이 편하게 바뀌었어요." },
  { stars: 5, name: "OO 개인과외 대표", text: "문의하기 버튼 위치가 확실히 효과 있네요." },
  { stars: 5, name: "OO 청소업체 대표", text: "초보라 아무것도 몰랐는데 쉽게 설명해줬어요." },
  { stars: 5, name: "OO 인테리어 업체 대표", text: "비용 부담이 생각보다 적었습니다." },
  { stars: 5, name: "OO 이사 업체 대표", text: "랜딩페이지 하나로 상담률이 올라갔어요." },
  { stars: 5, name: "OO 자동차 디테일링 대표", text: "다음 프로젝트도 위플로우랑 진행할 예정입니다." },
] as const;

// 제작플랜 (세일 가격 포함)
export const PRODUCT_PLANS = [
  {
    id: "start",
    name: "START 랜딩페이지",
    features: [
      "랜딩페이지 1페이지",
      "3~4일 빠른 제작기간",
      "반응형 제작 (PC/모바일)",
      "문의폼 연동",
      "기본 SEO 설정",
    ],
    priceOrigin: "498,000원",
    priceSale: "249,000원",
    highlight: false,
  },
  {
    id: "grow",
    name: "GROW 홈페이지",
    features: [
      "홈페이지 5페이지",
      "1주 빠른 제작기간",
      "반응형 제작 (PC/모바일)",
      "문의폼 연동",
      "카카오톡 상담연동",
      "기본 SEO 설정",
    ],
    priceOrigin: "1,980,000원",
    priceSale: "990,000원",
    highlight: false,
  },
  {
    id: "master",
    name: "MASTER 프리미엄",
    features: [
      "홈페이지 + 랜딩페이지",
      "1~2주 빠른 제작기간",
      "반응형 제작 (PC/모바일)",
      "프리미엄 디자인",
      "예약·문의 시스템",
      "SEO 최적화",
      "광고 전환 구조 설계",
    ],
    priceOrigin: "2,980,000원",
    priceSale: "1,490,000원",
    highlight: true,
  },
] as const;

// 케어플랜
export const CARE_PLANS = [
  {
    id: "we",
    name: "WE CARE",
    subtitle: "기본 관리 플랜",
    features: [
      "유지보수(월 수정) 월 1회",
      "블로그 : 월 1개",
      "인스타 : 월 4회 (주 1회)",
      "스레드 : 월 4회 (주 1회)",
      "SEO 상단등록",
    ],
    priceOrigin: "월 170,000원",
    priceSale: "월 89,000원~",
    highlight: false,
  },
  {
    id: "flow",
    name: "FLOW CARE",
    subtitle: "성장 관리 플랜",
    features: [
      "유지보수 : 월 3회",
      "인스타 : 월 8회 (주 2회)",
      "스레드 : 월 8회 (주 2회)",
      "블로그 : 월 2회",
      "네이버 키워드 세팅 할인(149,000 → 79,000원)",
      "당근 키워드 광고 세팅 50% 할인(79,000원 → 39,000원)",
      "문의 개선",
      "SEO 상단 등록",
    ],
    priceOrigin: "월 378,000원~",
    priceSale: "월 189,000원~",
    highlight: false,
  },
  {
    id: "weflow",
    name: "WEFLOW CARE",
    subtitle: "올인원 관리 플랜",
    features: [
      "유지보수 : 무제한",
      "블로그 : 월 4회 (주 1회)",
      "인스타 : 월 12회 (주 3회)",
      "스레드 : 월 12회 (주 3회)",
      "네이버 키워드/당근 플레이스 광고 세팅 무료",
      "월 성과 체크",
      "랜딩 개선",
      "광고관리",
      "SEO 최적화",
    ],
    priceOrigin: "월 678,000원~",
    priceSale: "월 339,000원~",
    highlight: true,
  },
] as const;

// 광고 플랜
export const AD_PLANS = [
  {
    id: "naver",
    name: "네이버 광고 (키워드 셋팅)",
    features: [
      "키워드 분석",
      "광고 세팅 지원",
      "광고 문구 제작",
      "문의 구조 연결",
      "채널 연동 지원",
      "성과 최적화",
    ],
    priceOrigin: "298,000원",
    priceSale: "149,000원~",
  },
  {
    id: "danggn",
    name: "당근 플레이스 광고 (키워드 셋팅)",
    features: [
      "지역 키워드 분석",
      "광고 세팅 지원",
      "광고 문구 제작",
      "지역 타겟 설정",
      "랜딩 연결 지원",
      "성과 최적화",
    ],
    priceOrigin: "158,000원",
    priceSale: "79,000원~",
  },
] as const;

// 6단계 제작 프로세스
export const PROCESS_STEPS = [
  { no: "01", title: "상담 · 진단", desc: "업종 및 제작 방향 확인" },
  { no: "02", title: "기획 · 설계", desc: "문의 구조 및 전략 설계" },
  { no: "03", title: "디자인", desc: "브랜드 맞춤 화면 구성" },
  { no: "04", title: "개발 · 테스트", desc: "기능구현 최적화 검수 및 수정 진행" },
  { no: "05", title: "SEO 상단등록", desc: "네이버 · 구글 · 사이트맵 등록" },
  { no: "06", title: "광고운영 · 사후관리", desc: "인스타 · 블로그 · 네이버키워드 광고 운영관리" },
] as const;

// 4단계 진행과정
export const FLOW_STEPS = [
  { no: "01", title: "고객 상담" },
  { no: "02", title: "협의 후 제작" },
  { no: "03", title: "3~7일 완료" },
  { no: "04", title: "광고 및 운영 사후 관리" },
] as const;

// 케어 플랜 6칸 혜택 (icon key 는 components/Icons.tsx 의 export 이름과 매핑됨)
export const CARE_BENEFITS = [
  { title: "WEFLOW 케어플랜", desc: "제작+운영+광고+관리 원터치", icon: "ShieldCheck" },
  { title: "빠른 제작", desc: "3~7일 로켓배송", icon: "Rocket" },
  { title: "합리적인 가성비", desc: "필요한 기능만 구성", icon: "Coin" },
  { title: "24시간 상담대기", desc: "빠른 상담 및 피드백", icon: "Clock" },
  { title: "운영 · 광고 지원", desc: "사후관리 서비스", icon: "ChartBar" },
  { title: "문의 구조 설계", desc: "전환까지 책임지는 구조", icon: "Funnel" },
] as const;

export type CareBenefitIcon =
  | "ShieldCheck"
  | "Rocket"
  | "Coin"
  | "Clock"
  | "ChartBar"
  | "Funnel";

// 광고 운영·사후관리 시스템 항목
export const AD_OPS_ITEMS = [
  "블로그 업로드",
  "인스타 업로드",
  "스레드 업로드",
  "네이버 키워드 업로드",
  "당근플레이스 키워드 업로드",
  "네이버 서치어드바이저 상단등록",
  "구글 콘솔 상단등록",
  "사이트맵 등록",
] as const;

// 랜딩 페이지 8칸 장점
export const LANDING_BENEFITS = [
  {
    title: "빠른 제작 진행",
    body: "랜딩페이지 3~4일\n홈페이지 약 1주일\n빠르게 제작하고 빠르게 운영 시작합니다.",
  },
  {
    title: "합리적인 비용",
    body: "불필요한 비용 없이\n필요한 기능만 구성하여\n가성비 + 실속 + 퀄리티를 함께 제공합니다.",
  },
  {
    title: "24시간 상담 가능",
    body: "정해진 시간만 기다리지 마세요.\n문의가 생길 때 언제든\n빠른 상담 및 피드백 가능합니다.",
  },
  {
    title: "제작 후 운영 관리",
    body: "홈페이지 만들고 끝이 아닙니다.\n검색 등록, 수정, 유지보수,\n운영 관리까지 함께합니다.",
  },
  {
    title: "광고 연동 지원",
    body: "홈페이지 + 랜딩페이지 + 광고\n한 번에 연결하여\n문의가 들어오는 구조를 만듭니다.",
  },
  {
    title: "문의 증가 구조 설계",
    body: "업종별 고객 흐름 분석\n상담 버튼 위치 최적화\n모바일 문의 동선 구성",
  },
  {
    title: "케어 플랜",
    body: "제작 후에도 운영·광고·관리까지\n월 단위로 케어합니다.\n사업 성장 사이클 함께.",
  },
  {
    title: "검색 노출 최적화",
    body: "네이버·구글 상단 등록\n사이트맵·서치어드바이저 등록\nSEO 우선 설계로 검색에 닿습니다.",
  },
] as const;

// 진단 항목 4개 체크
export const DIAGNOSIS_CHECKS = [
  "문의 구조 진단",
  "디자인 점검",
  "검색 노출 분석",
  "문의 개선 제안",
] as const;
