import Link from "next/link";
import { ArrowRight, Bot, Search, BarChart3 } from "lucide-react";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center px-6 py-24 sm:px-10 space-y-24 text-center max-w-7xl mx-auto">
      {/* Hero */}
      <section className="space-y-8 max-w-4xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700">
          <Bot size={16} /> The future of search is conversational
        </div>
        
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-7xl leading-[1.1]">
          Optimize for <span className="text-indigo-600">Answers</span>,<br />
          Not Just Links.
        </h1>

        <p className="mx-auto max-w-2xl text-xl text-slate-600 leading-relaxed text-balance">
          Kasparro is the first <strong>Answer Engine Optimization (AEO)</strong> platform. 
          Measure how your brand is perceived by AI models like ChatGPT, Gemini, and Perplexity.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link
            href="/app/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-8 py-4 text-base font-semibold text-white shadow-lg transition hover:bg-slate-800 hover:-translate-y-1"
          >
            Launch Dashboard <ArrowRight size={18} />
          </Link>
          <Link
            href="/platform"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-8 py-4 text-base font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
          >
            How it Works
          </Link>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="grid md:grid-cols-3 gap-8 w-full text-left">
        <FeatureCard 
          icon={<BarChart3 className="text-indigo-600" />}
          title="Share of Model (SoM)" 
          desc="Forget Share of Voice. Measure how often your brand is cited as the primary answer in generative responses."
        />
        <FeatureCard 
          icon={<Search className="text-purple-600" />}
          title="Semantic Gap Analysis" 
          desc="Identify where your content is too shallow for LLMs to confidently cite as a source of truth."
        />
        <FeatureCard 
          icon={<Bot className="text-emerald-600" />}
          title="Trust & EEAT Scoring" 
          desc="Evaluate your brand's authority signals against the specific guidelines used to train modern AI models."
        />
      </section>
    </main>
  );
}

function FeatureCard({ title, desc, icon }: { title: string; desc: string; icon: React.ReactNode }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md hover:border-indigo-100">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 group-hover:bg-white group-hover:shadow-sm transition">
        {icon}
      </div>
      <h3 className="font-bold text-xl text-slate-900">{title}</h3>
      <p className="text-slate-600 mt-3 leading-relaxed">{desc}</p>
    </div>
  );
}