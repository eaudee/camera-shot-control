import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Camera Shot Control",
  description:
    "카메라 용어를 선택하고 조합해 AI 이미지 프롬프트를 자동 생성하는 웹앱. 샷 사이즈, 앵글, 렌즈, 구도, Rotation/Tilt/Zoom 파라미터를 지원합니다.",
  openGraph: {
    title: "Camera Shot Control",
    description:
      "카메라 용어 레퍼런스 & AI 이미지 프롬프트 빌더",
    type: "website",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Camera Shot Control",
    description:
      "카메라 용어 레퍼런스 & AI 이미지 프롬프트 빌더",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-gray-50 font-sans text-gray-900">
        {children}
      </body>
    </html>
  );
}
