import { useEffect, useState } from 'react'
import { AnalyticsCard } from '../../../components/dashboard/ProfileCard'
import { DashboardCard } from '../../../components/dashboard/DashboardCard'
import { SectionTitle } from '../../../components/dashboard/SectionTitle'
import { getProgressData } from '../../../services/progressService'
import type { ProgressData } from '../../../services/progressService'

export function ProgressPage() {
  const [progress, setProgress] = useState<ProgressData | null>(null)

  useEffect(() => {
    getProgressData().then(setProgress)
  }, [])

  if (!progress) return <div>Loading...</div>

  return (
    <div className="space-y-8">
      <SectionTitle title="Your Progress" subtitle="Track your fitness journey week by week." />

      <DashboardCard title="Current Week">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnalyticsCard label="Weight Change" value={progress.current.weightChange} unit="kg" trend="down" percentage={75} />
          <AnalyticsCard label="Workout Completion" value={progress.current.workoutCompletion} unit="%" percentage={progress.current.workoutCompletion} />
          <AnalyticsCard label="Muscle Gain" value={progress.current.muscleGainPercentage} unit="%" percentage={progress.current.muscleGainPercentage * 10} />
          <AnalyticsCard label="Calories Burned" value={progress.current.caloriesBurned} unit="kcal" percentage={85} />
          <AnalyticsCard label="Water Intake" value={progress.current.waterIntake} unit="L" percentage={75} />
          <AnalyticsCard label="Streak" value={progress.current.streak} unit="days" trend="up" />
        </div>
      </DashboardCard>

      <div className="grid gap-6 lg:grid-cols-2">
        <DashboardCard title="Previous Week Comparison">
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-glow">Weight Change</span>
              <span className="font-semibold text-white">
                {progress.previousWeek.weightChange}kg{' '}
                <span className={progress.current.weightChange < progress.previousWeek.weightChange ? 'text-green-400' : 'text-rose-400'}>
                  {progress.current.weightChange < progress.previousWeek.weightChange ? '↓' : '↑'}
                </span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-glow">Workout Completion</span>
              <span className="font-semibold text-white">
                {progress.previousWeek.workoutCompletion}%{' '}
                <span className={progress.current.workoutCompletion > progress.previousWeek.workoutCompletion ? 'text-green-400' : 'text-rose-400'}>
                  {progress.current.workoutCompletion > progress.previousWeek.workoutCompletion ? '↑' : '↓'}
                </span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-glow">Streak</span>
              <span className="font-semibold text-white">
                {progress.previousWeek.streak} days{' '}
                <span className={progress.current.streak > progress.previousWeek.streak ? 'text-green-400' : 'text-rose-400'}>
                  {progress.current.streak > progress.previousWeek.streak ? '↑' : '↓'}
                </span>
              </span>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard title="Monthly History">
          <div className="space-y-3">
            {progress.previousMonth.map((week) => (
              <div key={week.week} className="flex items-center justify-between rounded-2xl bg-slate-900/50 p-3 text-sm">
                <span className="text-glow">Week {Math.abs(week.week)}</span>
                <div className="flex items-center gap-4">
                  <span className="font-semibold text-white">{week.workoutCompletion}%</span>
                  <div className="h-2 w-24 rounded-full bg-slate-800">
                    <div className="h-full rounded-full bg-ember transition-all" style={{ width: `${week.workoutCompletion}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>

      <DashboardCard title="Achievement Badges">
        <div className="flex flex-wrap gap-4">
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-slate-900/50 p-4 text-center">
            <span className="text-4xl">🏆</span>
            <p className="text-sm text-glow">5-Day Streak</p>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-slate-900/50 p-4 text-center">
            <span className="text-4xl">💪</span>
            <p className="text-sm text-glow">75% Completion</p>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-slate-900/50 p-4 text-center">
            <span className="text-4xl">⚡</span>
            <p className="text-sm text-glow">2,800 kcal Burned</p>
          </div>
        </div>
      </DashboardCard>
    </div>
  )
}
