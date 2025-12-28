import Link from "next/link";
import { LayoutDashboard, ShieldCheck, Network } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-slate-200 bg-white hidden md:flex flex-col p-6 h-[calc(100vh-64px)] fixed top-16 left-0 overflow-y-auto">
      <div className="space-y-6">
        <div>
          <h3 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Analytics
          </h3>
          <nav className="space-y-1">
            <NavLink href="/app/dashboard" label="Overview" icon={<LayoutDashboard size={18} />} />
            <NavLink href="/app/audit" label="AI Audits" icon={<ShieldCheck size={18} />} />
            <NavLink href="/app/architecture" label="System Logic" icon={<Network size={18} />} />
          </nav>
        </div>
      </div>
    </aside>
  );
}

function NavLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors"
    >
      {icon}
      {label}
    </Link>
  );
}