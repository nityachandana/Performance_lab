import { Link } from 'react-router-dom'

type DashboardHeaderProps = {
  userName: string
}

export function DashboardHeader({ userName }: DashboardHeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl">
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-lg font-semibold text-white">
            Performance Lab
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-white">{userName}</p>
            <p className="text-xs text-glow">Athlete</p>
          </div>
          <Link
            to="/login"
            className="rounded-2xl border border-ember/50 px-4 py-2 text-sm text-ember transition hover:bg-ember hover:text-slate-950"
          >
            Logout
          </Link>
        </div>
      </div>
    </header>
  )
}
