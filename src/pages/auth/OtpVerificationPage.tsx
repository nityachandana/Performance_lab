import { FormEvent, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthButton } from '../../components/auth/AuthButton'
import { ErrorMessage } from '../../components/auth/ErrorMessage'
import { InputField } from '../../components/auth/InputField'
import { mockResendOtp, mockVerifyOtp } from '../../services/authService'

export function OtpVerificationPage() {
  const navigate = useNavigate()
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [countdown, setCountdown] = useState(30)

  useEffect(() => {
    if (countdown <= 0) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setCountdown((current) => current - 1)
    }, 1000)

    return () => window.clearInterval(timer)
  }, [countdown])

  const handleVerify = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!otp.trim()) {
      setError('Please enter the OTP code.')
      return
    }

    setLoading(true)

    try {
      await mockVerifyOtp(otp)
      setSuccess('OTP verified successfully. Redirecting to login...')
      setTimeout(() => navigate('/login'), 800)
    } catch (verifyError) {
      setError(verifyError instanceof Error ? verifyError.message : 'Invalid OTP.')
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      await mockResendOtp()
      setSuccess('A new OTP has been sent to your email.')
      setCountdown(30)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleVerify} className="space-y-6">
        {error ? <ErrorMessage message={error} /> : null}
        {success ? (
          <div className="rounded-2xl border border-emer-500/20 bg-emer-500/10 px-4 py-3 text-sm text-emer-100">
            {success}
          </div>
        ) : null}

        <InputField
          label="One-time password"
          name="otp"
          value={otp}
          placeholder="Enter 6-digit code"
          onChange={(event) => setOtp(event.target.value)}
          error=""
        />
        <AuthButton label="Verify OTP" loading={loading} disabled={loading} />
      </form>

      <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-4 text-sm text-glow">
        <span>{countdown > 0 ? `Resend available in 00:${countdown.toString().padStart(2, '0')}` : 'You can resend the code now.'}</span>
        <button
          type="button"
          disabled={countdown > 0 || loading}
          onClick={handleResend}
          className="rounded-full border border-ember px-4 py-2 text-sm text-ember transition hover:bg-ember/10 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Resend OTP
        </button>
      </div>
    </div>
  )
}
