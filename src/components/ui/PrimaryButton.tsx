import type { ReactNode } from 'react'

type PrimaryButtonProps = {
  href: string
  children: ReactNode
}

export function PrimaryButton({ href, children }: PrimaryButtonProps) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full bg-ember px-6 py-3 text-sm font-semibold uppercase tracking-[0.28em] text-white shadow-glow transition duration-300 hover:bg-[#ff5e53]"
    >
      {children}
    </a>
  )
}
