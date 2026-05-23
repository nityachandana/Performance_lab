import { useEffect, useState } from 'react'
import { SectionTitle } from '../../../components/dashboard/SectionTitle'
import { WeeklyTabs } from '../../../components/dashboard/WeeklyTabs'
import { WorkoutTable } from '../../../components/dashboard/WorkoutTable'
import { getWeeklyWorkoutPlan } from '../../../services/workoutService'
import type { WeeklyWorkoutPlan } from '../../../services/workoutService'

export function WorkoutPage() {
  const [workout, setWorkout] = useState<WeeklyWorkoutPlan | null>(null)

  useEffect(() => {
    getWeeklyWorkoutPlan().then(setWorkout)
  }, [])

  if (!workout) return <div>Loading...</div>

  const tabs = workout.plans.map((plan) => ({
    day: plan.day,
    content: <WorkoutTable exercises={plan.exercises} onToggle={(id) => console.log('Toggled:', id)} />,
  }))

  return (
    <div className="space-y-8">
      <SectionTitle title="Weekly Workout Plan" subtitle="Track your exercises and mark them as complete." />
      <WeeklyTabs tabs={tabs} />
    </div>
  )
}
