import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "全面查 - 专业背景调查与信息存证平台",
  description: "提供个人与企业多维背景调查，是领先的第三方背景调查和信息存证网站",
  keywords: "背景调查,信息存证,企业背景调查,个人背景调查,尽职调查",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

