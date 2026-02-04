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
  title: "年华 - 个人主页",
  description: "东北大学机器人工程专业学生，专注于AI编程产品研发与技术。创新创业团队负责人，致力于推动AI与技术融合发展。",
  keywords: ["年华", "东北大学", "AI", "机器人工程", "个人主页", "编程", "创新创业"],
  authors: [{ name: "年华" }],
  openGraph: {
    title: "年华 - AI技术爱好者",
    description: "东北大学机器人工程专业学生，专注AI编程产品研发",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 dark:bg-gray-900`}
      >
        {children}
      </body>
    </html>
  );
}
