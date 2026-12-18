import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "taskcardz — Task Builder & Student Player",
  description: "Accessible manual task builder, 3-animal login, and IEP reports",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAF9F6] text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
