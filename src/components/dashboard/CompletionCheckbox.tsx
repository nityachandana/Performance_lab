import { useState } from 'react'

type CompletionCheckboxProps = {
  checked: boolean
  onChange: () => void
  label?: string
}

export function CompletionCheckbox({ checked, onChange, label }: CompletionCheckboxProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  const handleClick = () => {
    setIsAnimating(true)
    onChange()
    setTimeout(() => setIsAnimating(false), 300)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center gap-2 rounded-full transition"
      aria-label={label || 'Toggle completion'}
    >
      <div
        className={`inline-flex h-6 w-6 items-center justify-center rounded-lg border-2 transition duration-300 ${
          checked
            ? 'border-ember bg-ember/20 shadow-[0_0_20px_rgba(255,111,97,0.2)]'
            : 'border-slate-600 hover:border-ember'
        } ${isAnimating ? 'scale-110' : 'scale-100'}`}
      >
        {checked ? <span className="text-sm text-ember">✓</span> : null}
      </div>
      {label ? <span className={`text-sm ${checked ? 'text-glow line-through' : 'text-white'}`}>{label}</span> : null}
    </button>
  )
}
