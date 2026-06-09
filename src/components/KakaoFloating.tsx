import Link from "next/link";
import { LINKS } from "@/lib/constants";
import { KakaoLogo } from "@/components/Icons";

/**
 * 화면 우하단에 고정되는 카카오 채널 플로팅 버튼.
 *
 * - 모바일에서는 하단 4개 1열 고정바(BottomQuickBar) 위쪽에 떠 있게 `bottom-[72px]`.
 * - 데스크탑은 `bottom-6`.
 * - 관리자 페이지(/admin) 에서는 layout 에서 노출 제어 가능 (현재는 모든 페이지에 노출).
 */
export default function KakaoFloating() {
  return (
    <Link
      href={LINKS.kakao}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="카카오톡 채널로 상담 신청"
      title="카카오톡 채널 상담"
      className="fixed right-4 bottom-[72px] md:bottom-6 z-40 inline-flex items-center gap-2 bg-[#FEE500] text-[#3C1E1E] pl-3 pr-4 py-3 rounded-full shadow-lg hover:shadow-xl active:scale-[0.98] transition-all"
    >
      <span className="w-7 h-7 inline-flex items-center justify-center rounded-full bg-white/40">
        <KakaoLogo className="w-5 h-5" />
      </span>
      <span className="text-[13px] font-extrabold tracking-tight whitespace-nowrap hidden sm:inline">
        카카오톡 상담
      </span>
    </Link>
  );
}
