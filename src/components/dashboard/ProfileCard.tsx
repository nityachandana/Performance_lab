type AnalyticsCardProps = {
  label: string
  value: string | number
  unit?: string
  percentage?: number
  trend?: 'up' | 'down' | 'neutral'
}

export function AnalyticsCard({ label, value, unit, percentage, trend }: AnalyticsCardProps) {
  return (
    <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
      <p className="text-sm text-glow">{label}</p>
      <div className="mt-3 flex items-baseline gap-2">
        <p className="text-3xl font-semibold text-white">{value}</p>
        {unit ? <p className="text-sm text-glow">{unit}</p> : null}
      </div>
      {percentage !== undefined ? (
        <div className="mt-4 h-2 w-full rounded-full bg-slate-800">
          <div className="h-full rounded-full bg-ember transition-all" style={{ width: `${Math.min(percentage, 100)}%` }} />
        </div>
      ) : null}
      {trend ? (
        <p className={`mt-3 text-sm font-medium ${trend === 'up' ? 'text-green-400' : trend === 'down' ? 'text-rose-400' : 'text-glow'}`}>
          {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trend !== 'neutral' ? 'vs last week' : 'steady'}
        </p>
      ) : null}
    </div>
  )
}
