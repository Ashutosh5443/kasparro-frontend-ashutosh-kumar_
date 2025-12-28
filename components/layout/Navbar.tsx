import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 transition hover:opacity-80">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <Sparkles size={18} fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">Kasparro</span>
        </Link>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <Link href="/platform" className="hover:text-indigo-600 transition-colors">Platform</Link>
          <Link href="/about" className="hover:text-indigo-600 transition-colors">About</Link>
          <Link href="/app/dashboard" className="text-slate-900 hover:text-indigo-600 transition-colors">
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  );
}