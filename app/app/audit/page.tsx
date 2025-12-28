"use client";

import { auditModules } from "../../../data/auditModules";
import { useAuditStore } from "../../../store/auditStore";
import { AlertCircle, Zap, Check } from "lucide-react";

export default function AuditPage() {
  const { selectedModuleId, setModule } = useAuditStore();
  const module = auditModules.find((m) => m.id === selectedModuleId) || auditModules[0];

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      {/* Module Selector (Sidebar for Audit) */}
      <aside className="w-full lg:w-72 flex-shrink-0 space-y-2">
        <h2 className="font-bold text-slate-900 px-2 pb-2">Audit Modules</h2>
        <div className="space-y-1">
        {auditModules.map((m) => (
          <button
            key={m.id}
            onClick={() => setModule(m.id)}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              selectedModuleId === m.id
                ? "bg-slate-900 text-white shadow-md scale-[1.02]"
                : "text-slate-600 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <div className="flex justify-between items-center">
              <span>{m.name}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                  m.score >= 80 ? 'bg-emerald-500/20 text-emerald-100' : 
                  selectedModuleId === m.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
              }`}>
                {m.score}
              </span>
            </div>
          </button>
        ))}
        </div>
      </aside>

      {/* Main Content */}
      <section className="flex-1 w-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="border-b border-slate-100 p-8 bg-slate-50/50 flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{module.name}</h1>
              <p className="text-slate-500 mt-1">Deep analysis of AI perception layers.</p>
            </div>
            <div className="flex flex-col items-center justify-center bg-white border border-slate-200 rounded-xl p-4 min-w-[100px]">
              <span className="text-3xl font-black text-slate-900 leading-none">{module.score}</span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">Score</span>
            </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Insights */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Key Insights</h3>
            <div className="grid gap-3">
                {module.insights.map((insight, idx) => (
                  <div key={idx} className="flex gap-3 text-slate-700 text-sm p-4 bg-blue-50/50 rounded-xl border border-blue-100 items-center">
                    <Check size={18} className="text-blue-600" /> 
                    {insight}
                  </div>
                ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
             {/* Issues */}
            <div>
              <h3 className="text-xs font-bold text-red-500 uppercase tracking-wider mb-4">Critical Issues</h3>
              <ul className="space-y-3">
                {module.issues.map((issue, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-slate-700 items-start p-3 bg-red-50/30 rounded-lg">
                    <AlertCircle size={16} className="text-red-500 mt-0.5 shrink-0" /> 
                    {issue}
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommendations */}
            <div>
              <h3 className="text-xs font-bold text-indigo-500 uppercase tracking-wider mb-4">Recommendations</h3>
              <ul className="space-y-3">
                {module.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-slate-700 items-start p-3 bg-indigo-50/30 rounded-lg">
                     <Zap size={16} className="text-indigo-500 mt-0.5 shrink-0" /> 
                     {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}