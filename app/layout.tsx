import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "我的OI成长日志",
  description: "记录算法竞赛学习之路 - 每日刷题日志与比赛复盘",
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