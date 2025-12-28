import Sidebar from "../../components/layout/Sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen pt-16">
      <Sidebar />
      <main className="flex-1 px-8 py-10 md:ml-64 bg-slate-50">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}