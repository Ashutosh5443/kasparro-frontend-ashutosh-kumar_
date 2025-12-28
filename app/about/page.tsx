export default function AboutPage() {
  return (
    <main className="px-6 py-20 sm:px-10 max-w-4xl mx-auto space-y-12">
      <div className="space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
          Built for the Post-Google Era
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed">
          For 20 years, the internet was an index of blue links. Today, it is becoming 
          a synthesis of knowledge. Kasparro was founded by engineers and data scientists 
          who realized that <strong>SEO as we know it is dying.</strong>
        </p>
      </div>

      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-6">
        <h2 className="text-2xl font-bold">Our Manifesto</h2>
        <ul className="space-y-4 text-slate-700">
          <li className="flex gap-3">
            <span className="text-indigo-600 font-bold">1.</span>
            <span>Answers &gt; Links. Users want solutions, not search results.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-indigo-600 font-bold">2.</span>
            <span>Trust is the new Keyword. EEAT (Experience, Expertise, Authoritativeness, Trust) is the ranking factor.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-indigo-600 font-bold">3.</span>
            <span>Data must be structured. If an AI can't read your schema, you don't exist.</span>
          </li>
        </ul>
      </div>
    </main>
  );
}