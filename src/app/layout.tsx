import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Groundi 需求與協作訪談表單",
  description: "在數位轉型與 ESG 浪潮下，探索企業與學生實踐協作的可能性。Groundi 媒合企業真實需求與學生社會實踐的協作平台調查問卷。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="h-full font-primary antialiased">
        {children}
      </body>
    </html>
  );
}
