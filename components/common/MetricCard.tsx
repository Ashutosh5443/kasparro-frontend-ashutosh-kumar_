export default function MetricCard({
  label,
  value,
  trend,
  status,
  desc
}: {
  label: string
  value: string | number
  trend: string
  status: "good" | "warning" | "bad"
  desc?: string
}) {
  const trendColor = status === "good" ? "text-green-600 bg-green-50" : "text-amber-600 bg-amber-50"

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between h-full">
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
  )
}