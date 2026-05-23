export function Footer() {
  return (
    <footer className="border-t border-slate-900 bg-slate-950/95 px-6 py-10 text-slate-300 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-ember">Contact</p>
          <h3 className="text-2xl font-semibold text-white">Ready to level up your performance?</h3>
          <p className="max-w-xl text-sm leading-7 text-glow">
            Reach out for a consultation, questions about coaching, or to book your first session with a premium gym consultant.
          </p>
        </div>

        <div className="grid gap-4 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6 shadow-glow">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="transition hover:text-white">
            📸 Instagram: @performance_lab
          </a>
          <a href="mailto:hello@performancelab.com" className="transition hover:text-white">
            ✉️ hello@performancelab.com
          </a>
          <a href="tel:+1234567890" className="transition hover:text-white">
            📞 +1 (234) 567-890
          </a>
          <p className="text-sm text-slate-500">Enquiries are typically answered within 24 hours.</p>
        </div>
      </div>

      <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Performance Lab. All rights reserved.
      </div>
    </footer>
  )
}
