import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Testimonials', id: 'testimonials' },
]

export function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  const isHomePath = useMemo(() => location.pathname === '/', [location.pathname])

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => ({
        id: item.id,
        top: document.getElementById(item.id)?.getBoundingClientRect().top ?? Infinity,
      }))
      const visible = sections
        .filter((section) => section.top <= 120)
        .sort((a, b) => a.top - b.top)
        .pop()
      setActiveSection(visible?.id ?? 'home')
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    setMenuOpen(false)
    if (!isHomePath) {
      navigate(`/#${id}`)
      return
    }

    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800 bg-slate-950/90 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold text-white">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-ember/20 text-ember shadow-glow">PL</span>
          Performance Lab
        </Link>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-200 transition hover:border-ember hover:text-white lg:hidden"
          onClick={() => setMenuOpen((current) => !current)}
          aria-label="Toggle navigation menu"
        >
          <span className="block h-0.5 w-5 bg-current" />
          <span className="block h-0.5 w-5 bg-current" />
          <span className="block h-0.5 w-5 bg-current" />
        </button>

        <nav className="hidden items-center gap-6 text-sm text-glow lg:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`rounded-full px-4 py-2 transition ${
                activeSection === item.id
                  ? 'bg-ember text-white shadow-glow'
                  : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <Link
            to="/login"
            className="rounded-full border border-ember px-4 py-2 text-sm font-semibold text-ember transition hover:bg-ember hover:text-slate-950 hover:shadow-glow"
          >
            Login
          </Link>
        </nav>
      </div>

      {menuOpen ? (
        <div className="border-t border-slate-800 bg-slate-950/95 px-4 py-5 text-sm text-glow lg:hidden">
          <div className="space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="w-full rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-left transition hover:border-ember hover:text-white"
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-2xl border border-ember bg-ember/10 px-4 py-3 font-semibold text-ember transition hover:bg-ember hover:text-slate-950"
            >
              Login
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  )
}
