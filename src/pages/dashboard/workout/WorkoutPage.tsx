import { useEffect, useState } from 'react'
import { SectionTitle } from '../../../components/dashboard/SectionTitle'
import { WeeklyTabs } from '../../../components/dashboard/WeeklyTabs'
import { WorkoutTable } from '../../../components/dashboard/WorkoutTable'
import { getWeeklyWorkoutPlan, toggleExerciseCompletion } from '../../../services/workoutService'
import type { WeeklyWorkoutPlan } from '../../../services/workoutService'

export function WorkoutPage() {
  const [workout, setWorkout] = useState<WeeklyWorkoutPlan | null>(null)

  useEffect(() => {
    getWeeklyWorkoutPlan().then(setWorkout)
  }, [])

  const handleToggleExercise = async (exerciseId: string) => {
    await toggleExerciseCompletion(exerciseId)
    setWorkout((current) =>
      current
        ? {
            ...current,
            plans: current.plans.map((plan) => ({
              ...plan,
              exercises: plan.exercises.map((exercise) =>
                exercise.id === exerciseId ? { ...exercise, completed: !exercise.completed } : exercise,
              ),
            })),
          }
        : current,
    )
  }

  if (!workout) return <div>Loading...</div>

  const tabs = workout.plans.map((plan) => ({
    day: plan.day,
    content: <WorkoutTable exercises={plan.exercises} onToggle={handleToggleExercise} />,
  }))

  return (
    <div className="space-y-8">
      <SectionTitle title="Weekly Workout Plan" subtitle="Track your exercises and mark them as complete." />
      <WeeklyTabs tabs={tabs} />
    </div>
  )
}
