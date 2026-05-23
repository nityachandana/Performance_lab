import { useEffect, useState } from 'react'
import { DashboardCard } from '../../../components/dashboard/DashboardCard'
import { SectionTitle } from '../../../components/dashboard/SectionTitle'
import { getUserProfile } from '../../../services/userService'
import type { UserData } from '../../../services/userService'

export function ProfilePage() {
  const [profile, setProfile] = useState<UserData | null>(null)

  useEffect(() => {
    getUserProfile().then(setProfile)
  }, [])

  if (!profile) return <div>Loading...</div>

  return (
    <div className="space-y-8">
      <SectionTitle title="Your Profile" />

      <div className="grid gap-6 lg:grid-cols-3">
        <DashboardCard title="Basic Info" className="lg:col-span-1">
          <div className="space-y-4 text-sm">
            <div>
              <p className="text-xs uppercase text-ember">Name</p>
              <p className="mt-1 font-semibold text-white">{profile.profile.fullName}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-ember">Age</p>
              <p className="mt-1 font-semibold text-white">{profile.profile.age} years</p>
            </div>
            <div>
              <p className="text-xs uppercase text-ember">Gender</p>
              <p className="mt-1 font-semibold text-white capitalize">{profile.profile.gender}</p>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard title="Contact" className="lg:col-span-1">
          <div className="space-y-4 text-sm">
            <div>
              <p className="text-xs uppercase text-ember">Email</p>
              <p className="mt-1 font-semibold text-white">{profile.profile.email}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-ember">Phone</p>
              <p className="mt-1 font-semibold text-white">{profile.profile.phone}</p>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard title="Body Metrics" className="lg:col-span-1">
          <div className="space-y-4 text-sm">
            <div>
              <p className="text-xs uppercase text-ember">Current Weight</p>
              <p className="mt-1 font-semibold text-white">{profile.bodyMetrics.currentWeight} kg</p>
            </div>
            <div>
              <p className="text-xs uppercase text-ember">Target Weight</p>
              <p className="mt-1 font-semibold text-white">{profile.bodyMetrics.targetWeight} kg</p>
            </div>
            <div>
              <p className="text-xs uppercase text-ember">BMI</p>
              <p className="mt-1 font-semibold text-white">{profile.bodyMetrics.bmi}</p>
            </div>
          </div>
        </DashboardCard>
      </div>

      <DashboardCard title="Fitness Goals">
        <div className="flex flex-wrap gap-2">
          {profile.goals.map((goal) => (
            <span key={goal} className="inline-flex items-center rounded-full bg-ember/20 px-4 py-2 text-sm text-ember">
              {goal.replace('_', ' ')}
            </span>
          ))}
        </div>
      </DashboardCard>

      <DashboardCard title="Fitness Level & Preferences">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs uppercase text-ember">Experience</p>
            <p className="mt-2 font-semibold text-white capitalize">{profile.experienceLevel}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-ember">Workout Frequency</p>
            <p className="mt-2 font-semibold text-white">{profile.workoutFrequency}x/week</p>
          </div>
          <div>
            <p className="text-xs uppercase text-ember">Diet Preference</p>
            <p className="mt-2 font-semibold text-white capitalize">{profile.dietaryPreference.replace('_', ' ')}</p>
          </div>
        </div>
      </DashboardCard>

      <DashboardCard title="Health Information">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase text-ember">Sleep Hours</p>
            <p className="mt-2 font-semibold text-white">{profile.healthInfo.sleepHours} hours</p>
          </div>
          <div>
            <p className="text-xs uppercase text-ember">Stress Level</p>
            <p className="mt-2 font-semibold text-white capitalize">{profile.healthInfo.stressLevel}</p>
          </div>
        </div>
      </DashboardCard>
    </div>
  )
}
