import { PrimaryButton } from '../ui/PrimaryButton'

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden rounded-[2rem] bg-slate-950/90 shadow-glow">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&q=75&fit=crop&w=1600')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/70 to-slate-950/95" />
      <div className="relative mx-auto flex min-h-[80vh] max-w-6xl flex-col justify-center px-6 py-24 text-center text-white sm:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl space-y-6">
          <span className="inline-flex rounded-full bg-ember/15 px-4 py-1 text-sm font-semibold uppercase tracking-[0.3em] text-ember shadow-[0_0_30px_rgba(255,111,97,0.18)]">
            Elevate your training
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-6xl">
            Train smarter, move stronger, become legendary.
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Performance Lab combines elite coaching, cutting-edge programming, and premium support to help consultants and athletes exceed their goals.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <PrimaryButton href="#about">Start Your Journey</PrimaryButton>
            <a
              href="#testimonials"
              className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-200 transition hover:text-white"
            >
              Explore Testimonials
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
