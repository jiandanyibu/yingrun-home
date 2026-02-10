import type { Metadata } from "next";
import { Noto_Sans_SC } from "next/font/google";
import "./globals.css";

const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sans-sc",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "楹润全屋定制工厂 | 专注淄博改善型住宅 | 10000㎡工厂直营 | 实景案例可参观",
  description: "淄博本地全屋定制工厂，服务绿城、万科等高端小区。透明投影报价，无隐藏增项。10000㎡自有工厂欢迎参观，预约免费量尺出效果图。",
  keywords: "淄博全屋定制,淄博定制衣柜,淄博定制橱柜,淄博装修,淄博整屋定制,淄博爱格板",
  authors: [{ name: "楹润全屋定制工厂" }],
  openGraph: {
    title: "楹润全屋定制工厂 | 专注淄博改善型住宅",
    description: "淄博本地全屋定制工厂，透明投影报价，10000㎡自有工厂欢迎参观",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <body
        className={`${notoSansSC.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
