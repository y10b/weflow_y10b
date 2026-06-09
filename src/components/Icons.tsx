/**
 * 단순 SVG 아이콘 컬렉션.
 * 모든 아이콘은 stroke-current 또는 fill-current 로 동작해서
 * 부모 className 의 `text-...` 색상을 그대로 따른다.
 *
 * 사용 예:
 *   <Icon.Rocket className="w-6 h-6 text-[color:var(--brand-primary)]" />
 */

import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

/* ───── 케어 6칸용 ───── */

export function ShieldCheck(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function Rocket(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M14 4c4 0 6 2 6 6l-7 7-3-3 4-10z" />
      <path d="M10 14l-4 4" />
      <path d="M7 17l-2 2" />
      <circle cx="15" cy="9" r="1.4" />
    </svg>
  );
}

export function Coin(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8" />
      <path d="M9 9.5c0-1 1.3-1.5 3-1.5s3 .5 3 1.5-1 1.4-3 1.8-3 .8-3 1.8.5 1.4 3 1.4 3-.5 3-1.5" />
      <path d="M12 6.5v1M12 16.5v1" />
    </svg>
  );
}

export function Clock(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function ChartBar(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 20V4" />
      <path d="M4 20h16" />
      <rect x="7" y="11" width="3" height="6" />
      <rect x="12" y="7" width="3" height="10" />
      <rect x="17" y="14" width="3" height="3" />
    </svg>
  );
}

export function Funnel(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 5h16l-6 8v6l-4-2v-4L4 5z" />
    </svg>
  );
}

/* ───── 푸터 컬럼 제목용 ───── */

export function Grid(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="4" width="7" height="7" />
      <rect x="13" y="4" width="7" height="7" />
      <rect x="4" y="13" width="7" height="7" />
      <rect x="13" y="13" width="7" height="7" />
    </svg>
  );
}

export function Heart(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 20s-7-4.5-7-10c0-2.8 2.2-5 5-5 1.8 0 2.8 1 2.8 1S14 5 16 5c2.8 0 5 2.2 5 5 0 5.5-7 10-7 10z" />
    </svg>
  );
}

export function Chat(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M21 12c0 4.5-4 7.5-9 7.5-1.2 0-2.3-.2-3.3-.5L4 21l1.2-4C4.4 15.8 4 14 4 12c0-4.5 4-7.5 8.5-7.5S21 7.5 21 12z" />
    </svg>
  );
}

/* ───── SNS 로고 ───── */

export function KakaoLogo(props: IconProps) {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M12 4C6.8 4 2.5 7.2 2.5 11.1c0 2.5 1.7 4.6 4.3 5.9-.2.6-.7 2.5-.8 2.9-.1.4.2.4.4.3.2-.1 2.6-1.7 3.6-2.4.6.1 1.3.1 2 .1 5.2 0 9.5-3.2 9.5-7.1S17.2 4 12 4z" />
    </svg>
  );
}

export function InstagramLogo(props: IconProps) {
  return (
    <svg {...base({ ...props, strokeWidth: 1.7 })}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

export function FacebookLogo(props: IconProps) {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M13.5 21v-7H16l.5-3h-3V9c0-.9.3-1.5 1.6-1.5h1.5V5c-.3 0-1.4-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7v3h3v7h3.5z" />
    </svg>
  );
}

export function NaverBlogLogo(props: IconProps) {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path
        d="M8 8v8h2v-4.5L12.5 16h2V8h-2v4.5L10 8H8z"
        fill="#fff"
      />
    </svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 4h3l2 5-2 1c.8 2.2 2.8 4.2 5 5l1-2 5 2v3a2 2 0 01-2 2C9.4 20 4 14.6 4 6a2 2 0 011-2z" />
    </svg>
  );
}

export function Mail(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}
