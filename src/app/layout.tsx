import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TITIS — Integrated Business Website",
  description: "Website company profile dengan satu solusi operasional berbasis web yang menghubungkan perusahaan dengan pelanggannya.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}