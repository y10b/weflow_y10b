import Link from "next/link";
import Image from "next/image";
import { COMPANY, LINKS } from "@/lib/constants";
import {
  Grid,
  Heart,
  Chat,
  KakaoLogo,
  InstagramLogo,
  FacebookLogo,
  NaverBlogLogo,
  Phone,
  Mail,
} from "@/components/Icons";
import type { ReactElement } from "react";

interface ColItem {
  label: string;
  href: string;
  external?: boolean;
  Icon?: (p: { className?: string }) => ReactElement;
}

const COL_SERVICE: ColItem[] = [
  { label: "홈페이지 제작 과정", href: "/service" },
  { label: "랜딩페이지 제작 과정", href: "/landing" },
  { label: "광고 운영 · 관리 안내", href: "/service#ads" },
];

const COL_CARE: ColItem[] = [
  { label: "WE 케어", href: "/pricing#we-care" },
  { label: "FLOW 케어", href: "/pricing#flow-care" },
  { label: "WEFLOW 케어", href: "/pricing#weflow-care" },
];

const COL_INQUIRY: ColItem[] = [
  { label: "전화문의", href: LINKS.phoneHref, external: true, Icon: Phone },
  { label: "이메일 문의", href: `mailto:${COMPANY.email}`, external: true, Icon: Mail },
  { label: "카카오 채널 문의", href: LINKS.kakao, external: true, Icon: KakaoLogo },
  { label: "네이버 블로그", href: LINKS.blog, external: true, Icon: NaverBlogLogo },
  { label: "인스타 문의", href: LINKS.instagram, external: true, Icon: InstagramLogo },
  { label: "페이스북 문의", href: LINKS.facebook, external: true, Icon: FacebookLogo },
];

export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--brand-border)] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-10 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          {/* Brand block */}
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.webp" alt={COMPANY.name} width={28} height={28} />
              <span className="font-extrabold text-[18px] tracking-tight text-[color:var(--brand-charcoal)]">
                {COMPANY.name}
              </span>
            </Link>
            <p className="mt-3 text-[13px] text-[color:var(--muted)] leading-relaxed">
              {COMPANY.tagline}
            </p>
            <ul className="mt-4 space-y-1 text-[12px] text-[color:var(--muted)] leading-relaxed">
              <li>대표 : {COMPANY.ceo}</li>
              <li>사업자등록번호 : {COMPANY.bizNo}</li>
              <li>
                이메일 :{" "}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="hover:text-[color:var(--brand-primary)]"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li>운영시간 : {COMPANY.hours}</li>
            </ul>

            {/* SNS logos */}
            <div className="mt-5 flex items-center gap-2">
              <SocialLink
                href={LINKS.kakao}
                label="카카오톡 채널"
                bgClass="bg-[#FEE500] text-[#3C1E1E] hover:opacity-90"
              >
                <KakaoLogo />
              </SocialLink>
              <SocialLink
                href={LINKS.blog}
                label="네이버 블로그"
                bgClass="bg-[#03C75A] text-white hover:opacity-90"
              >
                <NaverBlogLogo />
              </SocialLink>
              <SocialLink
                href={LINKS.instagram}
                label="인스타그램"
                bgClass="bg-[linear-gradient(135deg,#FEDA75,#FA7E1E_25%,#D62976_50%,#962FBF_75%,#4F5BD5)] text-white hover:opacity-90"
              >
                <InstagramLogo />
              </SocialLink>
              <SocialLink
                href={LINKS.facebook}
                label="페이스북"
                bgClass="bg-[#1877F2] text-white hover:opacity-90"
              >
                <FacebookLogo />
              </SocialLink>
              <SocialLink
                href={LINKS.phoneHref}
                label="전화"
                bgClass="bg-[color:var(--brand-charcoal)] text-white hover:opacity-90"
              >
                <Phone className="w-4 h-4" />
              </SocialLink>
            </div>

            <div className="mt-5 flex items-center gap-3 text-[12px] text-[color:var(--muted)]">
              <Link href="/privacy" className="hover:text-[color:var(--brand-charcoal)]">
                개인정보처리방침
              </Link>
              <span aria-hidden="true">|</span>
              <Link href="/terms" className="hover:text-[color:var(--brand-charcoal)]">
                이용약관
              </Link>
            </div>
            <p className="mt-3 text-[11px] text-[color:var(--muted)]">
              © {COMPANY.year} {COMPANY.name}. All rights reserved.
            </p>
          </div>

          {/* Service */}
          <FooterCol title="서비스" items={COL_SERVICE} ColIcon={Grid} />
          {/* Care plan */}
          <FooterCol title="WEFLOW 케어플랜" items={COL_CARE} ColIcon={Heart} />
          {/* Inquiry */}
          <FooterCol title="상담문의" items={COL_INQUIRY} ColIcon={Chat} />
        </div>
      </div>

      {/* Spacer so fixed bottom bar doesn't overlap content */}
      <div className="h-[64px] md:h-0" />
    </footer>
  );
}

function FooterCol({
  title,
  items,
  ColIcon,
}: {
  title: string;
  items: ColItem[];
  ColIcon?: (p: { className?: string }) => ReactElement;
}) {
  return (
    <div className="md:col-span-2">
      <h3 className="flex items-center gap-1.5 text-[13px] font-bold text-[color:var(--brand-charcoal)] mb-3">
        {ColIcon && (
          <span className="inline-flex w-4 h-4 text-[color:var(--brand-primary)]">
            <ColIcon className="w-4 h-4" />
          </span>
        )}
        {title}
      </h3>
      <ul className="space-y-2 text-[13px] text-[color:var(--muted)]">
        {items.map((it) => {
          const Icon = it.Icon;
          const inner = (
            <span className="inline-flex items-center gap-1.5 hover:text-[color:var(--brand-primary)]">
              {Icon ? (
                <span className="inline-flex w-3.5 h-3.5 text-[color:var(--muted-2)] shrink-0">
                  <Icon className="w-3.5 h-3.5" />
                </span>
              ) : null}
              {it.label}
            </span>
          );
          return it.external ? (
            <li key={it.label}>
              <a
                href={it.href}
                target={it.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex"
              >
                {inner}
              </a>
            </li>
          ) : (
            <li key={it.label}>
              <Link href={it.href} className="inline-flex">
                {inner}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SocialLink({
  href,
  label,
  bgClass,
  children,
}: {
  href: string;
  label: string;
  bgClass: string;
  children: React.ReactNode;
}) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel");
  return isExternal ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className={`w-9 h-9 inline-flex items-center justify-center rounded-full transition-opacity ${bgClass}`}
    >
      <span className="w-5 h-5 inline-flex items-center justify-center">
        {children}
      </span>
    </a>
  ) : (
    <Link
      href={href}
      aria-label={label}
      title={label}
      className={`w-9 h-9 inline-flex items-center justify-center rounded-full transition-opacity ${bgClass}`}
    >
      <span className="w-5 h-5 inline-flex items-center justify-center">
        {children}
      </span>
    </Link>
  );
}
