"use client";

import { brands } from "../../../data/brands";
import { useBrandStore } from "../../../store/brandStore";
import { TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";

export default function DashboardPage() {
  const { selectedBrand, setBrand } = useBrandStore();

  // Initialize default brand if needed
  const current = selectedBrand || brands[0];
  if (!selectedBrand && brands.length > 0) setBrand(brands[0]);

  return (
    <div className="space-y-8">
      {/* Header & Selector */}
      <div className="flex flex-col sm:flex-row justify-between items-end gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
          <p className="text-slate-500 mt-1">Real-time visibility metrics across AI surfaces.</p>
        </div>
        
        <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
          {brands.map((brand) => (
            <button
              key={brand.id}
              onClick={() => setBrand(brand)}
              className={`text-sm font-medium px-4 py-2 rounded-lg transition-all ${
                current.id === brand.id
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {brand.name}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <MetricCard 
          label="Share of Model (SoM)" 
          value={`${current.aiVisibilityScore}%`}
          trend="+4.2%" 
          status="good"
          desc="Frequency of brand citation in top 3 answers."
        />
        <MetricCard 
          label="Trust & Credibility (EEAT)" 
          value={current.eeatScore} 
          trend="-1.5%" 
          status="warning"
          desc="Algorithmic trust score based on citations."
        />
        <MetricCard 
          label="Semantic Coverage" 
          value={`${current.keywordCoverage}%`} 
          trend="+12%" 
          status="good"
          desc="Percentage of brand entities found in Knowledge Graph."
        />
      </div>

      {/* Activity Feed */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="font-bold text-lg text-slate-900 mb-4">Latest System Insights</h3>
        <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100">
                <div className="p-2 bg-indigo-100 rounded-lg text-indigo-700">
                    <TrendingUp size={18} />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-indigo-900">Opportunity Detected</h4>
                    <p className="text-sm text-indigo-700 mt-1">
                        Competitor "Amazon" is losing visibility on queries related to "Fast Delivery" in ChatGPT. Update your shipping policy schema to capture this gap.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, trend, status, desc }: any) {
  const trendColor = status === "good" ? "text-emerald-700 bg-emerald-50" : "text-amber-700 bg-amber-50";
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between h-full hover:border-indigo-100 transition-colors">
      <div>
        <div className="flex justify-between items-start mb-2">
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${trendColor}`}>
                {trend}
            </span>
        </div>
        <p className="text-4xl font-extrabold text-slate-900 tracking-tight my-2">{value}</p>
      </div>
      {desc && <p className="text-xs text-slate-400 mt-2 leading-relaxed">{desc}</p>}
    </div>
  );
}