import type { ReactNode } from 'react'

type DashboardCardProps = {
  title: string
  children: ReactNode
  className?: string
}

export function DashboardCard({ title, children, className }: DashboardCardProps) {
  return (
    <div className={`rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl ${className || ''}`}>
      {title ? <h3 className="mb-4 text-lg font-semibold text-white">{title}</h3> : null}
      {children}
    </div>
  )
}
