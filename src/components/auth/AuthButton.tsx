type AuthButtonProps = {
  label: string
  loading?: boolean
  disabled?: boolean
}

export function AuthButton({ label, loading, disabled }: AuthButtonProps) {
  return (
    <button
      type="submit"
      disabled={disabled || loading}
      className="inline-flex w-full items-center justify-center rounded-2xl bg-ember px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#ff5e53] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? 'Loading...' : label}
    </button>
  )
}
