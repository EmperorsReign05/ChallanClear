import type { Metadata } from "next";
import { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: "ChallanClear",
  description:
    "A citizen-side verification and resolution layer for understanding, disputing, and tracking eChallans with synthetic data."
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#F3F4F6]">
        <div className="flex-1">{children}</div>
        <footer className="mt-auto border-t border-line py-8 text-center text-sm text-slate-500">
          Made for BuildWhatMovesIndia Hackathon by Mohammad Alman Farooqui
        </footer>
      </body>
    </html>
  );
}
