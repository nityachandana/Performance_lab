import { FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthButton } from '../../components/auth/AuthButton'
import { ErrorMessage } from '../../components/auth/ErrorMessage'
import { InputField } from '../../components/auth/InputField'
import { mockSendResetLink } from '../../services/authService'
import { validateEmail } from '../../utils/auth'

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [fieldError, setFieldError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSuccess('')
    setFieldError('')

    if (!validateEmail(email)) {
      setFieldError('Please enter a valid email address.')
      return
    }

    setLoading(true)

    try {
      await mockSendResetLink(email)
      setSuccess('A reset link has been sent to your email.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        {fieldError ? <ErrorMessage message={fieldError} /> : null}
        {success ? (
          <div className="rounded-2xl border border-emer-500/20 bg-emer-500/10 px-4 py-3 text-sm text-emer-100">
            {success}
          </div>
        ) : null}

        <InputField
          label="Email"
          name="email"
          type="email"
          value={email}
          placeholder="coach@performance.com"
          onChange={(event) => setEmail(event.target.value)}
          error=""
        />
        <AuthButton label="Send reset link" loading={loading} disabled={loading} />
      </form>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center text-sm text-glow">
        <p>
          Remember your password?{' '}
          <Link to="/login" className="text-ember transition hover:text-white">
            Return to login
          </Link>
        </p>
      </div>
    </div>
  )
}
