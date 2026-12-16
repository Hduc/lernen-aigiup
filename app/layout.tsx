import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Deutsch Lernen — Học tiếng Đức từ A0 đến B2", template: "%s · Deutsch Lernen" },
  description: "Lộ trình tiếng Đức cho người Việt, từng bước từ A0 đến B2.",
  icons: { icon: "/logo-mark.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}
