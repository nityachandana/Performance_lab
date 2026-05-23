import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthButton } from '../../components/auth/AuthButton'
import { InputField } from '../../components/auth/InputField'
import { PasswordInput } from '../../components/auth/PasswordInput'
import { DashboardCard } from '../../components/dashboard/DashboardCard'
import { updateUserProfile } from '../../services/userService'
import type { UserData } from '../../services/userService'

export function ProfileSetupPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<Partial<UserData>>({
    profile: { fullName: '', email: '', phone: '', age: 0, gender: 'male', isProfileComplete: false, id: '' },
    bodyMetrics: { currentWeight: 0, targetWeight: 0, height: 0, bmi: 0 },
    goals: [],
    experienceLevel: 'beginner',
    workoutFrequency: 3,
    dietaryPreference: 'non_vegetarian',
    healthInfo: { medicalConditions: [], injuries: [], allergies: [], medications: [], sleepHours: 7, stressLevel: 'medium' },
    emergencyContact: { name: '', phone: '' },
  })

  const updateForm = (updates: Partial<UserData>) => {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      await updateUserProfile(formData)
      navigate('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-charcoal px-4 py-10 text-slate sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-semibold text-white">Complete Your Profile</h1>
          <p className="mt-2 text-glow">Help us personalize your fitness journey.</p>
        </div>

        <div className="mb-6 flex justify-between">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1 flex-1 rounded-full transition ${s <= step ? 'bg-ember shadow-glow' : 'bg-slate-800'} ${s < step ? '' : ''}`}
              style={{ marginRight: s < 3 ? 8 : 0 }}
            />
          ))}
        </div>

        <div className="space-y-6">
          {step === 1 ? (
            <DashboardCard title="Basic Information">
              <div className="space-y-4">
                <InputField
                  label="Full Name"
                  name="fullName"
                  value={formData.profile?.fullName || ''}
                  placeholder="Your full name"
                  onChange={(e) => updateForm({ profile: { ...formData.profile!, fullName: e.target.value } })}
                />
                <InputField
                  label="Age"
                  name="age"
                  type="number"
                  value={formData.profile?.age || ''}
                  onChange={(e) => updateForm({ profile: { ...formData.profile!, age: parseInt(e.target.value) } })}
                />
                <div>
                  <label className="block text-sm font-medium text-glow">
                    <span className="mb-2 block text-slate-300">Gender</span>
                    <select
                      value={formData.profile?.gender || 'male'}
                      onChange={(e) => updateForm({ profile: { ...formData.profile!, gender: e.target.value as 'male' | 'female' | 'other' } })}
                      className="w-full rounded-2xl border border-slate-700 bg-slate-900/95 px-4 py-3 text-white outline-none transition focus:border-ember"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </label>
                </div>
                <InputField
                  label="Phone"
                  name="phone"
                  type="tel"
                  value={formData.profile?.phone || ''}
                  onChange={(e) => updateForm({ profile: { ...formData.profile!, phone: e.target.value } })}
                />
                <InputField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.profile?.email || ''}
                  onChange={(e) => updateForm({ profile: { ...formData.profile!, email: e.target.value } })}
                />
              </div>
            </DashboardCard>
          ) : step === 2 ? (
            <DashboardCard title="Body Metrics">
              <div className="space-y-4">
                <InputField
                  label="Height (cm)"
                  name="height"
                  type="number"
                  value={formData.bodyMetrics?.height || ''}
                  onChange={(e) => updateForm({ bodyMetrics: { ...formData.bodyMetrics!, height: parseInt(e.target.value) } })}
                />
                <InputField
                  label="Current Weight (kg)"
                  name="currentWeight"
                  type="number"
                  value={formData.bodyMetrics?.currentWeight || ''}
                  onChange={(e) => updateForm({ bodyMetrics: { ...formData.bodyMetrics!, currentWeight: parseInt(e.target.value) } })}
                />
                <InputField
                  label="Target Weight (kg)"
                  name="targetWeight"
                  type="number"
                  value={formData.bodyMetrics?.targetWeight || ''}
                  onChange={(e) => updateForm({ bodyMetrics: { ...formData.bodyMetrics!, targetWeight: parseInt(e.target.value) } })}
                />
                <InputField
                  label="Body Fat % (optional)"
                  name="bodyFat"
                  type="number"
                  value={formData.bodyMetrics?.bodyFat || ''}
                  onChange={(e) => updateForm({ bodyMetrics: { ...formData.bodyMetrics!, bodyFat: parseInt(e.target.value) } })}
                />
                <div>
                  <label className="block text-sm font-medium text-glow">
                    <span className="mb-2 block text-slate-300">Fitness Level</span>
                    <select
                      value={formData.experienceLevel || 'beginner'}
                      onChange={(e) => updateForm({ experienceLevel: e.target.value as 'beginner' | 'intermediate' | 'advanced' })}
                      className="w-full rounded-2xl border border-slate-700 bg-slate-900/95 px-4 py-3 text-white outline-none focus:border-ember"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </label>
                </div>
                <div>
                  <label className="block text-sm font-medium text-glow">
                    <span className="mb-2 block text-slate-300">Dietary Preference</span>
                    <select
                      value={formData.dietaryPreference || 'non_vegetarian'}
                      onChange={(e) => updateForm({ dietaryPreference: e.target.value as 'vegetarian' | 'non_vegetarian' | 'vegan' })}
                      className="w-full rounded-2xl border border-slate-700 bg-slate-900/95 px-4 py-3 text-white outline-none focus:border-ember"
                    >
                      <option value="vegetarian">Vegetarian</option>
                      <option value="non_vegetarian">Non-Vegetarian</option>
                      <option value="vegan">Vegan</option>
                    </select>
                  </label>
                </div>
              </div>
            </DashboardCard>
          ) : (
            <DashboardCard title="Goals & Health">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-glow">
                    <span className="mb-3 block text-slate-300">Fitness Goals</span>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {['weight_loss', 'muscle_gain', 'strength', 'endurance', 'fat_loss', 'general'].map((goal) => (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => {
                            const goals = formData.goals || []
                            if (goals.includes(goal as any)) {
                              updateForm({ goals: goals.filter((g) => g !== goal) })
                            } else {
                              updateForm({ goals: [...goals, goal as any] })
                            }
                          }}
                          className={`rounded-2xl border px-4 py-2 text-sm transition ${
                            (formData.goals || []).includes(goal as any)
                              ? 'border-ember bg-ember/20 text-white'
                              : 'border-slate-700 bg-slate-900/80 text-glow hover:border-ember'
                          }`}
                        >
                          {goal.replace('_', ' ')}
                        </button>
                      ))}
                    </div>
                  </label>
                </div>
                <InputField
                  label="Sleep Hours per Night"
                  name="sleepHours"
                  type="number"
                  value={formData.healthInfo?.sleepHours || ''}
                  onChange={(e) => updateForm({ healthInfo: { ...formData.healthInfo!, sleepHours: parseInt(e.target.value) } })}
                />
                <div>
                  <label className="block text-sm font-medium text-glow">
                    <span className="mb-2 block text-slate-300">Stress Level</span>
                    <select
                      value={formData.healthInfo?.stressLevel || 'medium'}
                      onChange={(e) => updateForm({ healthInfo: { ...formData.healthInfo!, stressLevel: e.target.value as 'low' | 'medium' | 'high' } })}
                      className="w-full rounded-2xl border border-slate-700 bg-slate-900/95 px-4 py-3 text-white outline-none focus:border-ember"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </label>
                </div>
                <InputField
                  label="Emergency Contact Name"
                  name="emergencyName"
                  value={formData.emergencyContact?.name || ''}
                  onChange={(e) => updateForm({ emergencyContact: { ...formData.emergencyContact!, name: e.target.value } })}
                />
                <InputField
                  label="Emergency Contact Phone"
                  name="emergencyPhone"
                  type="tel"
                  value={formData.emergencyContact?.phone || ''}
                  onChange={(e) => updateForm({ emergencyContact: { ...formData.emergencyContact!, phone: e.target.value } })}
                />
              </div>
            </DashboardCard>
          )}

          <div className="flex gap-4">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="flex-1 rounded-2xl border border-slate-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-900"
              >
                Back
              </button>
            ) : null}
            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="flex-1 rounded-2xl bg-ember px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#ff5e53]"
              >
                Next
              </button>
            ) : (
              <AuthButton label="Complete Setup" loading={loading} disabled={loading} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
