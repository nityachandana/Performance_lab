type SectionCardProps = {
  title: string
  description: string
}

export function SectionCard({ title, description }: SectionCardProps) {
  return (
    <article className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6 shadow-glow transition hover:-translate-y-1 hover:border-ember/50">
      <h3 className="text-2xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-glow">{description}</p>
    </article>
  )
}
