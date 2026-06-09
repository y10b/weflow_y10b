import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomQuickBar from "@/components/BottomQuickBar";
import KakaoFloating from "@/components/KakaoFloating";
import UtmCapture from "@/components/UtmCapture";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${COMPANY.name} | 문의로 이어지는 홈페이지를 만듭니다`,
  description:
    "WEFLOW는 홈페이지 제작부터 광고 연동·운영 관리까지, 단순 제작이 아닌 문의 구조까지 설계합니다. 랜딩페이지 3~4일, 홈페이지 1주 빠른 제작.",
  metadataBase: new URL("https://weflowlab.kr"),
  openGraph: {
    title: `${COMPANY.name} | 문의로 이어지는 홈페이지를 만듭니다`,
    description:
      "제작부터 운영·광고·관리까지 한 번에, 24시간 상담 가능. 위플로우 케어플랜.",
    url: "/",
    siteName: COMPANY.name,
    locale: "ko_KR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased min-h-full flex flex-col">
        <UtmCapture />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <KakaoFloating />
        <BottomQuickBar />
      </body>
    </html>
  );
}
