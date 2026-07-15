import type { Metadata, Viewport } from "next";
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
  title: {
    default: "Vào Giấc | Tìm phiên nghe phù hợp cho tối nay",
    template: "%s | Vào Giấc",
  },
  description:
    "Trả lời vài câu hỏi ngắn để tìm phiên nghe phù hợp với trạng thái của bạn tối nay.",
  applicationName: "Vào Giấc",
  keywords: [
    "khó ngủ",
    "thư giãn trước khi ngủ",
    "phiên nghe vào giấc",
    "ngủ ngon",
  ],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Vào Giấc",
    title: "Vào Giấc | Tìm phiên nghe phù hợp cho tối nay",
    description:
      "Trả lời vài câu hỏi ngắn để tìm phiên nghe phù hợp với trạng thái của bạn tối nay.",
  },
  twitter: {
    card: "summary",
    title: "Vào Giấc | Tìm phiên nghe phù hợp cho tối nay",
    description:
      "Trả lời vài câu hỏi ngắn để tìm phiên nghe phù hợp với trạng thái của bạn tối nay.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#080a18",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}