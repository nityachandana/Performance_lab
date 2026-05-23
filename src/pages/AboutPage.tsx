export function AboutPage() {
  return (
    <section className="space-y-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-8 shadow-glow backdrop-blur-xl">
      <div className="space-y-3">
        <h2 className="text-3xl font-semibold text-white">About Performance Lab</h2>
        <p className="text-base leading-7 text-glow">
          This starter frontend is designed for growth, with a clean folder structure, React Router navigation,
          Tailwind styling, and ready-to-use Axios service configuration.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-900 p-5">
          <p className="text-sm uppercase tracking-[0.24em] text-ember">Foundation</p>
          <p className="mt-3 text-sm text-glow">Simple layout and routing to keep onboarding fast for beginners.</p>
        </div>
        <div className="rounded-2xl bg-slate-900 p-5">
          <p className="text-sm uppercase tracking-[0.24em] text-ember">Scalable</p>
          <p className="mt-3 text-sm text-glow">Clear folders for pages, components, services, utils, and assets.</p>
        </div>
      </div>
    </section>
  )
}
