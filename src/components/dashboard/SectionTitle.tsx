type SectionTitleProps = {
  title: string
  subtitle?: string
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-6 space-y-2">
      <p className="text-sm uppercase tracking-[0.3em] text-ember">Section</p>
      <h2 className="text-3xl font-semibold text-white">{title}</h2>
      {subtitle ? <p className="text-sm leading-6 text-glow">{subtitle}</p> : null}
    </div>
  )
}
