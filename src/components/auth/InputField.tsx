type InputFieldProps = {
  label: string
  name: string
  value: string
  placeholder?: string
  type?: string
  error?: string
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export function InputField({ label, name, value, placeholder, type = 'text', error, onChange }: InputFieldProps) {
  return (
    <label className="block text-sm font-medium text-glow">
      <span className="mb-2 block text-slate-300">{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full rounded-2xl border border-slate-700 bg-slate-900/95 px-4 py-3 text-sm text-white outline-none transition focus:border-ember focus:ring-2 focus:ring-ember/20"
      />
      {error ? <p className="mt-2 text-xs text-amber-300">{error}</p> : null}
    </label>
  )
}
