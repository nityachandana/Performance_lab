export function AboutSection() {
  return (
    <section id="about" className="space-y-10 py-16">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-ember">About Us</p>
        <h2 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">Premium coaching for every athlete</h2>
        <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-glow">
          Performance Lab is a professional gym consultancy built around personalized coaching, scientific planning, and a no-nonsense mindset. We help athletes, consultants, and fitness professionals achieve meaningful progress in strength, endurance, and confidence.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-glow backdrop-blur-xl">
          <p className="text-lg font-semibold text-white">Training philosophy</p>
          <p className="text-base leading-8 text-glow">
            Our approach blends mobility, power, and recovery with personalized programming that respects your goals, schedule, and athletic identity. Every session is designed to feel hard, rewarding, and sustainable.
          </p>
          <ul className="space-y-3 text-glow">
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-ember" />
              Personalized coaching for long-term gains.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-ember" />
              Performance-focused programming and mindset support.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-ember" />
              Data-driven recovery, nutrition, and accountability.
            </li>
          </ul>
        </div>

        <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
          <div className="mb-4 rounded-3xl bg-slate-900/80 p-5 text-white shadow-inner">
            <p className="text-sm uppercase tracking-[0.3em] text-ember">Meet our founder</p>
            <h3 className="mt-3 text-2xl font-semibold">Coach Avery Lane</h3>
            <p className="mt-2 text-sm leading-6 text-glow">
              A former elite athlete and certified strength coach who helps clients turn goals into real progress.
            </p>
          </div>
          <div className="aspect-[16/9] overflow-hidden rounded-3xl border border-slate-800 bg-black">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Performance Lab overview"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}
