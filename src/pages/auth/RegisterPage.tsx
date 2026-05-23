import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthButton } from '../../components/auth/AuthButton'
import { ErrorMessage } from '../../components/auth/ErrorMessage'
import { InputField } from '../../components/auth/InputField'
import { PasswordInput } from '../../components/auth/PasswordInput'
import { mockRegister } from '../../services/authService'
import { validateEmail, validatePassword } from '../../utils/auth'

export function RegisterPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({ fullName: '', phone: '', email: '', password: '', confirmPassword: '' })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const errors = {
      fullName: fullName.trim() ? '' : 'Full name is required.',
      phone: phone.trim() ? '' : 'Phone number is required.',
      email: validateEmail(email) ? '' : 'Please enter a valid email address.',
      password: validatePassword(password) ? '' : 'Password must be at least 8 characters.',
      confirmPassword: password === confirmPassword ? '' : 'Passwords must match.',
    }

    setFieldErrors(errors)

    if (Object.values(errors).some((value) => value)) {
      return
    }

    setLoading(true)

    try {
      await mockRegister({ fullName, phone, email, password })
      navigate('/verify-otp')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <InputField
          label="Full Name"
          name="fullName"
          value={fullName}
          placeholder="Your full name"
          onChange={(event) => setFullName(event.target.value)}
          error={fieldErrors.fullName}
        />
        <InputField
          label="Phone Number"
          name="phone"
          type="tel"
          value={phone}
          placeholder="+1 555 010 2020"
          onChange={(event) => setPhone(event.target.value)}
          error={fieldErrors.phone}
        />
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
          placeholder="Create a password"
          onChange={(event) => setPassword(event.target.value)}
          error={fieldErrors.password}
        />
        <PasswordInput
          label="Confirm Password"
          name="confirmPassword"
          value={confirmPassword}
          placeholder="Repeat your password"
          onChange={(event) => setConfirmPassword(event.target.value)}
          error={fieldErrors.confirmPassword}
        />
        <AuthButton label="Register" loading={loading} disabled={loading} />
      </form>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center text-sm text-glow">
        <p>
          Already have an account?{' '}
          <Link to="/login" className="text-ember transition hover:text-white">
            Login now
          </Link>
        </p>
      </div>
    </div>
  )
}
