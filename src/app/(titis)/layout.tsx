import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "TITIS — Integrated Business Website",
  description: "TITIS is an integrated business website that combines a premium company profile with one client-specific operational feature."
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
