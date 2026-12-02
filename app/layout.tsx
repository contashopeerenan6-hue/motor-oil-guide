import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — Exact Motor Oil Type, Capacity & Filter Specs`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased">
        <header className="bg-slate-900 text-white shadow-sm">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold tracking-tight">
              MotorOil<span className="text-amber-400">Guide</span>
            </Link>
            <nav className="flex items-center gap-4 text-sm text-slate-300">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
          {children}
        </main>

        <footer className="bg-slate-900 text-slate-300 mt-12">
          <div className="max-w-5xl mx-auto px-4 py-8 space-y-4 text-sm">
            <div className="flex flex-wrap gap-6">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-white transition-colors"
              >
                Terms of Use
              </Link>
              <Link
                href="/affiliate-disclosure"
                className="hover:text-white transition-colors"
              >
                Affiliate Disclosure
              </Link>
            </div>
            <p className="text-slate-400 text-xs">
              As an Amazon Associate I earn from qualifying purchases.
            </p>
            <p className="text-slate-500 text-xs">
              © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
              reserved. Always verify oil specifications in your vehicle&apos;s
              owner&apos;s manual.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
