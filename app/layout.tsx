import "./globals.css";
import Navbar from "../components/layout/Navbar";

export const metadata = {
  title: "Kasparro | AI-Native SEO Platform",
  description: "Optimize your brand for the age of Answer Engines.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
        <Navbar />
        {children}
      </body>
    </html>
  );
}