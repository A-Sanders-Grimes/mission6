import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "APEX OS · Garage Car Build & Telemetry (Next.js 16)",
  description:
    "Server-rendered car build registry, dynamic [slug] spec sheets, and Route Handler API built with Next.js 16 App Router.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#070b14] text-slate-100 antialiased">
        <header className="border-b border-slate-800 bg-slate-950/90">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="flex items-center gap-2.5 font-mono text-sm font-bold tracking-wider text-white">
              <span className="rounded bg-red-600 px-2 py-1 text-xs text-white">AX</span>
              <span>APEX GARAGE // NEXT 16</span>
            </Link>
            <nav aria-label="Main navigation" className="flex items-center gap-5 text-sm text-slate-300">
              <Link href="/" className="hover:text-cyan-400">
                Builds
              </Link>
              <Link href="/builds/civic-type-r-fl5" className="hover:text-cyan-400">
                Sample Spec
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>

        <footer className="mt-16 border-t border-slate-900 py-6 text-center font-mono text-xs text-slate-500">
          M6 · FINAL BOSS: NEXT.JS APP ROUTER · GARAGE &amp; TELEMETRY THEME
        </footer>
      </body>
    </html>
  );
}
