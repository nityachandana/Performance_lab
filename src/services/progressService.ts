export type WeeklyProgress = {
  week: number
  weightChange: number
  workoutCompletion: number
  muscleGainPercentage: number
  caloriesBurned: number
  waterIntake: number
  streak: number
}

export type ProgressData = {
  current: WeeklyProgress
  previousWeek: WeeklyProgress
  previousMonth: WeeklyProgress[]
}

const mockProgress: ProgressData = {
  current: {
    week: 1,
    weightChange: -1.2,
    workoutCompletion: 75,
    muscleGainPercentage: 2.5,
    caloriesBurned: 2840,
    waterIntake: 2.5,
    streak: 5,
  },
  previousWeek: {
    week: 0,
    weightChange: -0.8,
    workoutCompletion: 60,
    muscleGainPercentage: 1.8,
    caloriesBurned: 2450,
    waterIntake: 2.0,
    streak: 3,
  },
  previousMonth: [
    { week: -3, weightChange: -2.4, workoutCompletion: 55, muscleGainPercentage: 1.2, caloriesBurned: 2100, waterIntake: 1.8, streak: 2 },
    { week: -2, weightChange: -1.8, workoutCompletion: 70, muscleGainPercentage: 2.1, caloriesBurned: 2600, waterIntake: 2.2, streak: 4 },
    { week: -1, weightChange: -1.5, workoutCompletion: 65, muscleGainPercentage: 1.9, caloriesBurned: 2500, waterIntake: 2.1, streak: 3 },
  ],
}

export async function getProgressData(): Promise<ProgressData> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return mockProgress
}
