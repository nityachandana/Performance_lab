import { useState } from 'react'
import { NavLink } from 'react-router-dom'

type SidebarProps = {
  activeSection: string
  onSectionChange: (section: string) => void
}

const sections = [
  { id: 'home', label: 'Dashboard', icon: '📊' },
  { id: 'profile', label: 'Profile', icon: '👤' },
  { id: 'workout', label: 'Workout Plan', icon: '💪' },
  { id: 'diet', label: 'Diet Plan', icon: '🍎' },
  { id: 'progress', label: 'Progress', icon: '📈' },
]

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        className="fixed left-4 top-24 z-40 rounded-2xl border border-slate-700 bg-slate-900/80 p-2 text-white transition lg:hidden"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>

      <aside
        className={`fixed left-0 top-20 h-screen w-64 transform border-r border-slate-800 bg-slate-950/95 p-6 transition-transform duration-300 lg:relative lg:top-0 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav className="space-y-3">
          {sections.map((section) => {
            const to = section.id === 'home' ? '/dashboard' : `/dashboard/${section.id}`
            return (
              <NavLink
                key={section.id}
                to={to}
                end={section.id === 'home'}
                onClick={() => {
                  onSectionChange(section.id)
                  setMobileOpen(false)
                }}
                className={({ isActive }) =>
                  `w-full block rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                    isActive
                      ? 'bg-ember/20 text-white shadow-[0_0_30px_rgba(255,111,97,0.15)]'
                      : 'text-glow hover:bg-slate-900/80 hover:text-white'
                  }`
                }
              >
                <span className="mr-3">{section.icon}</span>
                {section.label}
              </NavLink>
            )
          })}
        </nav>
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 top-20 z-30 bg-black/50 lg:hidden" onClick={() => setMobileOpen(false)} />
      ) : null}
    </>
  )
}
