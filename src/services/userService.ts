export type UserProfile = {
  id: string
  fullName: string
  email: string
  phone: string
  age: number
  gender: 'male' | 'female' | 'other'
  profilePhoto?: string
  isProfileComplete: boolean
}

export type BodyMetrics = {
  currentWeight: number
  targetWeight: number
  height: number
  bmi: number
  bodyFat?: number
}

export type FitnessGoals = ('weight_loss' | 'muscle_gain' | 'strength' | 'endurance' | 'fat_loss' | 'general')[]

export type UserData = {
  profile: UserProfile
  bodyMetrics: BodyMetrics
  goals: FitnessGoals
  experienceLevel: 'beginner' | 'intermediate' | 'advanced'
  workoutFrequency: number
  dietaryPreference: 'vegetarian' | 'non_vegetarian' | 'vegan'
  healthInfo: {
    medicalConditions: string[]
    injuries: string[]
    allergies: string[]
    medications: string[]
    sleepHours: number
    stressLevel: 'low' | 'medium' | 'high'
  }
  emergencyContact: {
    name: string
    phone: string
  }
}

const mockUserData: UserData = {
  profile: {
    id: '1',
    fullName: 'Alex Rivera',
    email: 'coach@performance.com',
    phone: '+1 (555) 123-4567',
    age: 28,
    gender: 'male',
    isProfileComplete: true,
  },
  bodyMetrics: {
    currentWeight: 82,
    targetWeight: 75,
    height: 180,
    bmi: 25.3,
    bodyFat: 18,
  },
  goals: ['muscle_gain', 'strength', 'general'],
  experienceLevel: 'advanced',
  workoutFrequency: 5,
  dietaryPreference: 'non_vegetarian',
  healthInfo: {
    medicalConditions: [],
    injuries: [],
    allergies: [],
    medications: [],
    sleepHours: 7,
    stressLevel: 'medium',
  },
  emergencyContact: {
    name: 'Sarah Rivera',
    phone: '+1 (555) 123-4568',
  },
}

export async function getUserProfile(): Promise<UserData> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return mockUserData
}

export async function updateUserProfile(data: Partial<UserData>): Promise<UserData> {
  await new Promise((resolve) => setTimeout(resolve, 400))
  return { ...mockUserData, ...data, profile: { ...mockUserData.profile, isProfileComplete: true } }
}

export function calculateBMI(weight: number, height: number): number {
  return Math.round((weight / (height * height)) * 100) / 100
}
