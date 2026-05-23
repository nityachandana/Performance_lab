import { useState } from 'react'

type PasswordInputProps = {
  label: string
  name: string
  value: string
  placeholder?: string
  error?: string
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export function PasswordInput({ label, name, value, placeholder, error, onChange }: PasswordInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <label className="block text-sm font-medium text-glow">
      <div className="mb-2 flex items-center justify-between text-slate-300">
        <span>{label}</span>
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          className="text-xs text-ember transition hover:text-white"
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
      <input
        name={name}
        type={visible ? 'text' : 'password'}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full rounded-2xl border border-slate-700 bg-slate-900/95 px-4 py-3 text-sm text-white outline-none transition focus:border-ember focus:ring-2 focus:ring-ember/20"
      />
      {error ? <p className="mt-2 text-xs text-amber-300">{error}</p> : null}
    </label>
  )
}
