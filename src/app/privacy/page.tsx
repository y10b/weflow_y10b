import type { Metadata } from "next";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "개인정보처리방침 | WEFLOW",
  robots: { index: true, follow: true },
};

const LAST_REVISED = "2026-06-09";

export default function PrivacyPage() {
  return (
    <section className="bg-white">
      <div className="max-w-[860px] mx-auto px-4 md:px-6 py-14 md:py-20">
        <p className="text-[12px] font-medium text-[color:var(--muted)]">PRIVACY</p>
        <h1 className="mt-2 text-[28px] md:text-[34px] font-extrabold tracking-tight text-[color:var(--brand-charcoal)]">
          개인정보처리방침
        </h1>
        <p className="mt-3 text-[13px] text-[color:var(--muted)]">
          최종 개정일 : {LAST_REVISED}
        </p>

        <Legal>
          <Section title="제1조 (목적)">
            {COMPANY.name}(이하 “회사”)는 「개인정보 보호법」제30조에 따라 정보주체의
            개인정보를 보호하고 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 하기
            위하여 다음과 같이 개인정보처리방침을 수립·공개합니다.
          </Section>

          <Section title="제2조 (수집하는 개인정보 항목 및 수집 방법)">
            <p>회사는 무료진단·예약·상담 신청을 위하여 다음과 같은 항목을 수집합니다.</p>
            <ul className="legal-list">
              <li><strong>필수 항목</strong> : 이름, 연락처, 제작 종류, 업종, 추가 요청 사항</li>
              <li><strong>예약 시 추가 항목</strong> : 희망 날짜, 희망 시간</li>
              <li><strong>자동 수집 항목</strong> : 접속 시 유입 채널(UTM 파라미터·Referrer), 접속 페이지 경로, 접속 시간</li>
            </ul>
            <p>수집 방법 : 사이트 내 폼 직접 입력 / 접속 시 자동 수집.</p>
          </Section>

          <Section title="제3조 (개인정보의 처리 목적)">
            <ul className="legal-list">
              <li>홈페이지·랜딩페이지 제작 상담 및 견적 응대</li>
              <li>예약 응대 및 상담 일정 안내</li>
              <li>고객별 맞춤 서비스 제안 및 사후 관리</li>
              <li>광고 채널별 효과 분석 및 서비스 개선</li>
            </ul>
          </Section>

          <Section title="제4조 (개인정보의 보유 및 이용기간)">
            <p>
              회사는 정보주체로부터 개인정보를 수집할 때 동의받은 보유 기간 동안 개인정보를 처리·보유합니다.
              상담 응대 목적이 달성된 후에는 즉시 파기하며, 별도 보존이 필요한 경우 관계 법령에 따라 보관합니다.
            </p>
            <ul className="legal-list">
              <li>무료진단·문의 응대 기록 : 수집일로부터 <strong>최대 6개월</strong></li>
              <li>예약 신청 기록 : 수집일로부터 <strong>최대 6개월</strong></li>
              <li>전자상거래법 등 관련 법령에 따른 보존이 필요한 경우 해당 기간</li>
            </ul>
          </Section>

          <Section title="제5조 (개인정보의 제3자 제공)">
            <p>
              회사는 정보주체의 개인정보를 제3조에서 명시한 범위 내에서만 처리하며, 정보주체의
              사전 동의 없이 외부에 제공하지 않습니다. 다만 법령에 특별한 규정이 있거나 수사기관의
              요청이 있는 경우에는 예외로 합니다.
            </p>
          </Section>

          <Section title="제6조 (개인정보 처리의 위탁)">
            <p>
              회사는 서비스 운영을 위해 아래와 같이 개인정보 처리를 위탁하고 있으며,
              관련 법령에 따라 수탁자가 개인정보를 안전하게 처리하도록 관리·감독하고 있습니다.
            </p>
            <ul className="legal-list">
              <li><strong>Google LLC</strong> — 수집된 신청 내역의 저장 (Google Workspace · Google Sheets)</li>
              <li><strong>Vercel Inc.</strong> — 웹사이트 호스팅 및 트래픽 처리</li>
            </ul>
          </Section>

          <Section title="제7조 (정보주체의 권리·의무 및 행사 방법)">
            <p>정보주체는 회사에 대해 언제든지 다음과 같은 권리를 행사할 수 있습니다.</p>
            <ul className="legal-list">
              <li>개인정보 열람·정정·삭제·처리정지 요구</li>
              <li>처리정지 요구 시 즉시 처리</li>
            </ul>
            <p>
              권리 행사는 회사 대표 이메일({COMPANY.email}) 또는 대표 전화({COMPANY.phone})를 통해 가능합니다.
            </p>
          </Section>

          <Section title="제8조 (개인정보의 안전성 확보 조치)">
            <ul className="legal-list">
              <li>개인정보 취급자 최소화 및 권한 분리</li>
              <li>관리자 페이지 접근 비밀번호 설정 및 변경</li>
              <li>HTTPS 전송 구간 암호화</li>
              <li>접근 기록 보관 및 위·변조 방지</li>
            </ul>
          </Section>

          <Section title="제9조 (개인정보 보호책임자)">
            <ul className="legal-list">
              <li><strong>책임자</strong> : {COMPANY.ceo} (대표)</li>
              <li><strong>이메일</strong> : {COMPANY.email}</li>
              <li><strong>연락처</strong> : {COMPANY.phone}</li>
            </ul>
          </Section>

          <Section title="제10조 (방침의 변경)">
            <p>
              이 개인정보처리방침은 시행일로부터 적용되며, 법령 및 방침에 따른 변경 사항이
              발생하는 경우 시행 7일 전 본 페이지를 통해 공지합니다.
            </p>
            <p className="text-[color:var(--muted)] text-[12px] mt-4">
              ※ 본 문서는 표준 양식을 기반으로 작성된 초안입니다. 실 운영 전 변호사 검토를 권장합니다.
            </p>
          </Section>
        </Legal>
      </div>
    </section>
  );
}

function Legal({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-10 prose-legal space-y-8 text-[14px] text-[color:var(--brand-charcoal)] leading-relaxed">
      <style>{`
        .prose-legal h2 { font-size: 16px; font-weight: 800; color: var(--brand-charcoal); margin-bottom: 8px; letter-spacing: -0.01em; }
        .prose-legal p + p { margin-top: 6px; }
        .prose-legal strong { color: var(--brand-charcoal); font-weight: 700; }
        .legal-list { list-style: disc; padding-left: 22px; margin: 6px 0; color: var(--text); }
        .legal-list li { margin: 2px 0; }
      `}</style>
      {children}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="space-y-2">{children}</div>
    </section>
  );
}
