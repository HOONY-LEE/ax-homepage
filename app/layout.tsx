import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getUser } from "@/lib/auth";

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3100";

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: {
    default: "AX경영전략연구소 | 지속가능연구소",
    template: "%s | AX경영전략연구소",
  },
  description:
    "기업과 지역 사회의 지속가능한 성장을 연구합니다. 대학의 연구 역량과 현장의 실무적 요구를 연결하여 지역사회와 기업이 공생할 수 있는 실질적 솔루션을 도출합니다.",
  openGraph: {
    title: "AX경영전략연구소 | 지속가능연구소",
    description: "기업과 지역 사회의 지속가능한 성장을 연구합니다.",
    images: ["/img/hero.jpg"],
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07346b",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getUser();
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:shadow"
        >
          본문 바로가기
        </a>
        <Header user={user ? { name: user.name, role: user.role } : null} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
