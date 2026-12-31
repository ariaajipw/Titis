import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import "@/styles/local-demo.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ruang Teduh — Functional Demo Lokal",
  robots: { index: false, follow: false },
};

export default function LocalDemoLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body data-demo-shell="">
        <main className="mx-auto max-w-2xl space-y-6 px-5 py-10">{children}</main>
      </body>
    </html>
  );
}
