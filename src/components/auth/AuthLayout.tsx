import { Outlet } from 'react-router-dom'

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-charcoal px-4 py-10 text-slate sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-xl rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-glow backdrop-blur-xl sm:p-10">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-ember">Performance Lab</p>
          <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Gym Consultant Access</h1>
          <p className="mt-2 text-sm leading-6 text-glow">Secure access for consultants, athletes, and training staff.</p>
        </div>
        <Outlet />
      </div>
    </div>
  )
}
