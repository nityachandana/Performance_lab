import { Outlet } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'

export function MainLayout() {
  return (
    <div className="min-h-screen bg-charcoal text-slate">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pt-24 pb-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
