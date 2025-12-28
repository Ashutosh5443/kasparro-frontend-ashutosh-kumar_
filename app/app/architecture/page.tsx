export default function ArchitecturePage() {
  return (
    <div className="space-y-10 max-w-4xl">
      <h1 className="text-3xl font-bold text-slate-900">System Architecture</h1>
      <p className="text-lg text-slate-600">
        Kasparro uses a modular <strong>Chain-of-Thought (CoT)</strong> processing architecture.
      </p>

      <div className="grid gap-6">
        <ArchCard 
            step="01" 
            title="InputAssembler" 
            desc="Ingests brand documentation, G2 reviews, and Wikipedia entries to build the 'Ground Truth' corpus." 
        />
        <ArchCard 
            step="02" 
            title="ContextPack" 
            desc="Generates embedding vectors and maps brand content against 1,000 topically relevant queries." 
        />
        <ArchCard 
            step="03" 
            title="Audit Modules" 
            desc="7 independent reasoning agents critique the content for Trust, Sentiment, and Semantic Authority." 
        />
        <ArchCard 
            step="04" 
            title="Output Surfaces" 
            desc="Synthesizes agent scores into the Dashboard and generates actionable JSON recommendations." 
        />
      </div>
    </div>
  );
}

function ArchCard({ step, title, desc }: { step: string; title: string; desc: string }) {
    return (
        <div className="flex gap-6 p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <span className="text-slate-200 font-black text-4xl select-none">{step}</span>
            <div>
                <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                <p className="text-slate-600 mt-1">{desc}</p>
            </div>
        </div>
    );
}