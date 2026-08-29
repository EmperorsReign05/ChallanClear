import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";

import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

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
      <body className={`${outfit.className} flex min-h-screen flex-col bg-mist`}>
        <div className="bg-[#172554] text-white py-1">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 text-xs font-medium tracking-wide">
             <div className="flex items-center gap-4">
                <span>Citizen Portal Prototype</span>
                <span className="hidden sm:inline">|</span>
                <span className="hidden sm:inline text-slate-300">An Initiative for BuildWhatMovesIndia</span>
             </div>
             <div className="flex items-center gap-4">
                <span className="hidden sm:inline">Skip to Main Content</span>
                <span>English</span>
             </div>
          </div>
        </div>
        <header className="sticky top-0 z-50 border-b border-line bg-white shadow-sm">
          <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/logo.png" alt="ChallanClear Logo" width={44} height={44} className="rounded-xl shadow-md object-cover" />
              <div className="flex flex-col">
                 <span className="text-xl font-bold text-ink leading-tight">ChallanClear</span>
                 <span className="text-xs text-slate-500 font-medium">Digital Resolution System</span>
              </div>
            </Link>
            <nav>
              <Link href={"/dashboard" as any} className="inline-flex items-center justify-center rounded-full border border-line px-5 py-2 text-sm font-semibold text-slate-700 hover:border-primary-500 hover:text-primary-600 transition-colors shadow-sm">
                Dashboard
              </Link>
            </nav>
          </div>
        </header>
        <div className="flex-1">{children}</div>
        
        <footer className="mt-20 border-t border-line bg-[#172554] text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                   <div className="flex items-center gap-2 mb-4">
                      <Image src="/logo.png" alt="ChallanClear Logo" width={32} height={32} className="rounded-lg object-cover" />
                      <span className="text-xl font-bold">ChallanClear</span>
                   </div>
                   <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
                      Empowering citizens with a seamless, AI-assisted platform to verify and resolve traffic violations.
                   </p>
                </div>
                
                <div>
                   <h4 className="font-semibold text-lg mb-4 text-white">Important Links</h4>
                   <ul className="space-y-2 text-sm text-slate-300">
                      <li><Link href="/dashboard" className="hover:text-primary-400 transition-colors">eChallan Grievance</Link></li>
                      <li><Link href="/" className="hover:text-primary-400 transition-colors">Check Pending Transaction</Link></li>
                      <li><Link href="/" className="hover:text-primary-400 transition-colors">Challan Status Enquiry</Link></li>
                   </ul>
                </div>

                <div>
                   <h4 className="font-semibold text-lg mb-4 text-white">Legal</h4>
                   <ul className="space-y-2 text-sm text-slate-300">
                      <li><Link href="/privacy" className="hover:text-primary-400 transition-colors">Privacy Policy</Link></li>
                      <li><Link href="/terms" className="hover:text-primary-400 transition-colors">Terms of Service</Link></li>
                      <li><a href="https://github.com/EmperorsReign05" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition-colors flex items-center gap-2">Contact Us <span className="text-[10px] uppercase bg-slate-800 px-1.5 py-0.5 rounded">GitHub</span></a></li>
                   </ul>
                </div>
             </div>
             
             <div className="mt-12 pt-8 border-t border-slate-700/50 flex flex-col md:flex-row items-center justify-between text-sm text-slate-400">
                <p>Made for BuildWhatMovesIndia Hackathon by Mohammad Alman Farooqui.</p>
                <p className="mt-2 md:mt-0">© 2026 ChallanClear Prototype. All rights reserved.</p>
             </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
