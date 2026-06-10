import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthButton } from '../../components/auth/AuthButton'
import { ErrorMessage } from '../../components/auth/ErrorMessage'
import { InputField } from '../../components/auth/InputField'
import { PasswordInput } from '../../components/auth/PasswordInput'
import { mockLogin } from '../../services/authService'
import { validateEmail, validatePassword } from '../../utils/auth'

export function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({ email: '', password: '' })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    const emailError = !validateEmail(email) ? 'Please enter a valid email address.' : ''
    const passwordError = !validatePassword(password) ? 'Password must be at least 8 characters.' : ''
    setFieldErrors({ email: emailError, password: passwordError })

    if (emailError || passwordError) {
      return
    }

    setLoading(true)

    try {
      const result = await mockLogin(email, password)
      navigate(result.role === 'admin' ? '/admin' : '/dashboard')
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Unable to login.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        {error ? <ErrorMessage message={error} /> : null}
        <InputField
          label="Email"
          name="email"
          type="email"
          value={email}
          placeholder="coach@performance.com"
          onChange={(event) => setEmail(event.target.value)}
          error={fieldErrors.email}
        />
        <PasswordInput
          label="Password"
          name="password"
          value={password}
          placeholder="Enter your password"
          onChange={(event) => setPassword(event.target.value)}
          error={fieldErrors.password}
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/forgot-password" className="text-sm text-glow transition hover:text-white">
            Forgot password?
          </Link>
        </div>
        <AuthButton label="Login" loading={loading} disabled={loading} />
      </form>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center text-sm text-glow">
        <p className="font-semibold">Mock credentials</p>
        <p className="mt-2 text-left text-xs leading-6 text-slate-300">
          Admin: <span className="text-white">admin@performance.com</span> / <span className="text-white">AdminPass123</span>
          <br />
          Coach: <span className="text-white">coach@performance.com</span> / <span className="text-white">StrongPass123</span>
        </p>
        <p className="mt-4">
          New to Performance Lab?{' '}
          <Link to="/register" className="text-ember transition hover:text-white">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  )
}
