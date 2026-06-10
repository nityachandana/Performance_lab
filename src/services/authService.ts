type UserRole = 'admin' | 'user'

type MockAuthUser = {
  email: string
  password: string
  role: UserRole
}

const MOCK_USERS: MockAuthUser[] = [
  { email: 'admin@performance.com', password: 'AdminPass123', role: 'admin' },
  { email: 'coach@performance.com', password: 'StrongPass123', role: 'user' },
]

const MOCK_OTP = '123456'

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function mockLogin(email: string, password: string): Promise<{ success: true; role: UserRole }> {
  await wait(600)

  const user = MOCK_USERS.find((item) => item.email === email && item.password === password)
  if (user) {
    return { success: true, role: user.role }
  }

  throw new Error('Check your email or password. If you are a new user, please register.')
}

export async function mockRegister(payload: { fullName: string; phone: string; email: string; password: string }) {
  await wait(700)
  return { success: true }
}

export async function mockSendResetLink(email: string) {
  await wait(600)
  return { success: true }
}

export async function mockVerifyOtp(otp: string) {
  await wait(500)
  if (otp === MOCK_OTP) {
    return { success: true }
  }
  throw new Error('Invalid OTP. Please try again.')
}

export async function mockResendOtp() {
  await wait(500)
  return { success: true }
}
