import type { Metadata } from "next";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "이용약관 | WEFLOW",
  robots: { index: true, follow: true },
};

const LAST_REVISED = "2026-06-09";

export default function TermsPage() {
  return (
    <section className="bg-white">
      <div className="max-w-[860px] mx-auto px-4 md:px-6 py-14 md:py-20">
        <p className="text-[12px] font-medium text-[color:var(--muted)]">TERMS</p>
        <h1 className="mt-2 text-[28px] md:text-[34px] font-extrabold tracking-tight text-[color:var(--brand-charcoal)]">
          이용약관
        </h1>
        <p className="mt-3 text-[13px] text-[color:var(--muted)]">
          최종 개정일 : {LAST_REVISED}
        </p>

        <Legal>
          <Section title="제1조 (목적)">
            본 약관은 {COMPANY.name}(이하 “회사”)가 제공하는 홈페이지·랜딩페이지 제작,
            광고 운영 대행 및 사후 관리 서비스(이하 “서비스”)의 이용 조건 및 절차,
            회사와 이용자의 권리·의무·책임 사항을 규정함을 목적으로 합니다.
          </Section>

          <Section title="제2조 (용어의 정의)">
            <ul className="legal-list">
              <li><strong>이용자</strong> : 회사가 제공하는 서비스를 신청·이용하는 자</li>
              <li><strong>케어플랜</strong> : 제작 후 운영·광고·유지보수를 정기 결제 기반으로 제공하는 패키지</li>
              <li><strong>광고비</strong> : 네이버·카카오·당근 등 외부 매체에 직접 지급되는 광고 노출 비용</li>
            </ul>
          </Section>

          <Section title="제3조 (약관의 명시·효력 및 변경)">
            <p>
              본 약관의 내용은 서비스 화면 또는 별도 안내를 통해 게시함으로써 효력이 발생합니다.
              회사는 관련 법령을 위배하지 않는 범위에서 약관을 개정할 수 있으며, 개정 시 시행일자
              7일 전부터 본 페이지를 통해 공지합니다.
            </p>
          </Section>

          <Section title="제4조 (서비스의 제공)">
            <ul className="legal-list">
              <li>홈페이지·랜딩페이지 기획, 디자인, 개발 및 배포</li>
              <li>네이버·당근 플레이스 키워드 광고 세팅 및 운영</li>
              <li>SEO 상단 등록 및 사이트맵 등록</li>
              <li>유지보수 및 콘텐츠 업로드 (선택 케어플랜에 따른 횟수 제한)</li>
            </ul>
          </Section>

          <Section title="제5조 (요금 및 결제)">
            <ul className="legal-list">
              <li>제작 비용은 계약 시점의 위플로우 공지 가격을 기준으로 합니다 (VAT 포함).</li>
              <li>케어플랜은 월 정기 결제 형태이며 가입 후 즉시 효력이 발생합니다.</li>
              <li>광고비는 이용자 본인의 결제수단을 사용해 매체에 직접 지급되며, 회사는 운영·세팅만 수행합니다.</li>
              <li>도메인은 이용자 본인 명의로 등록되며 도메인 비용은 별도입니다.</li>
            </ul>
          </Section>

          <Section title="제6조 (제작물 권리·소유)">
            <p>
              제작 완료된 결과물(소스 코드·디자인 시안·콘텐츠)의 저작권은 별도 합의가 없는 한
              잔금 결제 완료 시 이용자에게 귀속됩니다. 회사는 포트폴리오 노출 목적의
              제3자 제공 권한을 보유합니다.
            </p>
          </Section>

          <Section title="제7조 (유지보수 범위)">
            <p>
              케어플랜 내 “유지보수”는 텍스트·이미지·링크 등 경미한 수정에 한정합니다.
              페이지 추가, 신규 기능 개발, 외부 시스템 연동 등은 별도 견적이 발생할 수 있습니다.
            </p>
          </Section>

          <Section title="제8조 (서비스 이용 제한)">
            <p>
              회사는 다음 각 호의 사유가 발생한 경우 서비스 제공을 제한할 수 있습니다.
            </p>
            <ul className="legal-list">
              <li>법령 또는 공공질서·미풍양속에 위반되는 콘텐츠를 의뢰하는 경우</li>
              <li>의료법 등 광고가 제한되는 분야의 사이트 제작을 별도 합의 없이 의뢰하는 경우</li>
              <li>요금 미납 또는 부정한 결제 수단의 이용이 확인되는 경우</li>
            </ul>
          </Section>

          <Section title="제9조 (해지 및 환불)">
            <ul className="legal-list">
              <li>제작 중단을 원할 경우 진행 단계에 따라 비례 환불됩니다.</li>
              <li>케어플랜은 다음 결제일 이전 해지 신청 시 다음 회차 결제부터 중단됩니다.</li>
              <li>광고비는 외부 매체에 직접 결제되므로 매체의 정책에 따라 환불됩니다.</li>
            </ul>
          </Section>

          <Section title="제10조 (책임의 한계)">
            <p>
              회사는 천재지변, 외부 서비스 장애, 이용자 귀책 사유로 인한 손해에 대해
              책임을 지지 않습니다. 회사의 책임이 인정되는 경우에도 최대 손해 배상 금액은
              해당 이용자가 지급한 직전 1회 결제 금액을 한도로 합니다.
            </p>
          </Section>

          <Section title="제11조 (관할 법원)">
            <p>
              본 약관과 관련하여 발생한 분쟁은 회사의 주된 사업장 소재지를 관할하는 법원을
              제1심 관할 법원으로 합니다.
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
