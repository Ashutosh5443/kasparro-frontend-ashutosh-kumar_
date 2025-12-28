export default function PlatformPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20 space-y-20">
      <div className="space-y-6 text-center sm:text-left">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          The Kasparro Reasoning Engine
        </h1>
        <p className="max-w-3xl text-xl text-slate-600 leading-relaxed">
          Traditional SEO tools look at keywords and backlinks. Kasparro looks at 
          <strong> vectors, embeddings, and entities</strong>. We simulate how Large Language Models (LLMs) 
          construct answers to reverse-engineer brand visibility.
        </p>
      </div>

      <div className="grid gap-12 relative before:absolute before:left-8 before:top-4 before:h-full before:w-0.5 before:bg-slate-200 hidden sm:grid">
        <PlatformSection 
          number="01" 
          title="Input Ingestion Layer" 
          text="We ingest your brand's digital footprint—website, documentation, press releases, and third-party reviews. We then parallel-process this data against live LLM retrieval windows."
        />
        <PlatformSection 
          number="02" 
          title="Semantic Gap Analysis" 
          text="Our engine compares your brand's content vector against the 'Ideal Answer' vector. We identify where your content is too shallow, too technical, or missing the semantic hooks AI needs."
        />
        <PlatformSection 
          number="03" 
          title="RAG Optimization" 
          text="Retrieval-Augmented Generation (RAG) is how modern search works. Kasparro structures your data into 'knowledge graphs' that are easily digestible by RAG pipelines."
        />
      </div>
    </main>
  );
}

function PlatformSection({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <div className="flex gap-8 items-start relative bg-white p-6 rounded-2xl border border-slate-200 shadow-sm z-10">
      <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-2xl font-bold text-white shadow-lg">
        {number}
      </span>
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
        <p className="text-lg text-slate-600 leading-relaxed">{text}</p>
      </div>
    </div>
  );
}