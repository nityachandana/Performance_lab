export type WorkoutExercise = {
  id: string
  name: string
  sets: number
  reps: number
  benefit: string
  videoLink?: string
  completed: boolean
}

export type DailyWorkoutPlan = {
  day: string
  exercises: WorkoutExercise[]
}

export type WeeklyWorkoutPlan = {
  week: number
  plans: DailyWorkoutPlan[]
}

const mockWeeklyWorkout: WeeklyWorkoutPlan = {
  week: 1,
  plans: [
    {
      day: 'Monday',
      exercises: [
        {
          id: '1',
          name: 'Bench Press',
          sets: 3,
          reps: 10,
          benefit: 'Improves chest strength and endurance',
          videoLink: 'https://youtube.com/embed/example',
          completed: true,
        },
        {
          id: '2',
          name: 'Dumbbell Flyes',
          sets: 3,
          reps: 12,
          benefit: 'Chest isolation and stretching',
          completed: false,
        },
        {
          id: '3',
          name: 'Tricep Dips',
          sets: 3,
          reps: 8,
          benefit: 'Tricep strength and definition',
          completed: false,
        },
      ],
    },
    {
      day: 'Tuesday',
      exercises: [
        {
          id: '4',
          name: 'Deadlifts',
          sets: 4,
          reps: 6,
          benefit: 'Full body compound strength',
          completed: false,
        },
        {
          id: '5',
          name: 'Barbell Rows',
          sets: 3,
          reps: 8,
          benefit: 'Back strength and power',
          completed: false,
        },
      ],
    },
    { day: 'Wednesday', exercises: [] },
    {
      day: 'Thursday',
      exercises: [
        {
          id: '6',
          name: 'Squats',
          sets: 4,
          reps: 8,
          benefit: 'Leg strength and size',
          completed: false,
        },
        {
          id: '7',
          name: 'Leg Press',
          sets: 3,
          reps: 10,
          benefit: 'Quadricep isolation',
          completed: false,
        },
      ],
    },
    { day: 'Friday', exercises: [] },
    { day: 'Saturday', exercises: [] },
    { day: 'Sunday', exercises: [] },
  ],
}

export async function getWeeklyWorkoutPlan(): Promise<WeeklyWorkoutPlan> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return mockWeeklyWorkout
}

export async function toggleExerciseCompletion(exerciseId: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 200))
}
