import React, { createContext, useContext, useState } from 'react'

const generateId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.floor(Math.random() * 100000)}`

export type Day = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'

export type Exercise = {
  id: string
  name: string
  sets: number
  reps: number
  benefit: string
  videoLink?: string
  completed: boolean
}

export type Meal = {
  id: string
  name: string
  ingredients: string
  macros: { calories: number; protein: number; carbs: number; fat: number }
  benefits: string
  recipeLink?: string
  completed: boolean
}

export type MockUser = {
  id: string
  name: string
  email: string
  goal: string
  status: 'active' | 'inactive'
}

type UserPlans = {
  workouts: Record<Day, Exercise[]>
  diets: Record<Day, Meal[]>
}

type AdminContextValue = {
  users: MockUser[]
  getUserPlans: (userId: string) => UserPlans | undefined
  addExercise: (userId: string, day: Day, ex: Omit<Exercise, 'id' | 'completed'>) => Exercise
  addMeal: (userId: string, day: Day, meal: Omit<Meal, 'id' | 'completed'>) => Meal
  savePlans: (userId: string) => void
}

const AdminContext = createContext<AdminContextValue | undefined>(undefined)

const mockUsers: MockUser[] = [
  { id: 'u1', name: 'Jamie Lee', email: 'jamie@example.com', goal: 'muscle_gain', status: 'active' },
  { id: 'u2', name: 'Morgan Fox', email: 'morgan@example.com', goal: 'weight_loss', status: 'active' },
  { id: 'u3', name: 'Taylor Reed', email: 'taylor@example.com', goal: 'endurance', status: 'inactive' },
]

function emptyPlans(): UserPlans {
  const days: Day[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
  const emptyWorkouts = days.reduce((acc, d) => ({ ...acc, [d]: [] }), {} as Record<Day, Exercise[]>)
  const emptyDiets = days.reduce((acc, d) => ({ ...acc, [d]: [] }), {} as Record<Day, Meal[]>)
  return {
    workouts: emptyWorkouts,
    diets: emptyDiets,
  }
}

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [users] = useState<MockUser[]>(mockUsers)
  const [plans, setPlans] = useState<Record<string, UserPlans>>(() => {
    const map: Record<string, UserPlans> = {}
    mockUsers.forEach((u) => (map[u.id] = emptyPlans()))
    return map
  })

  function getUserPlans(userId: string) {
    return plans[userId]
  }

  function addExercise(userId: string, day: Day, ex: Omit<Exercise, 'id' | 'completed'>) {
    const newEx: Exercise = { ...ex, id: generateId(), completed: false }
    setPlans((prev) => {
      const copy = { ...prev }
      if (!copy[userId]) copy[userId] = emptyPlans()
      copy[userId] = { ...copy[userId], workouts: { ...copy[userId].workouts, [day]: [...copy[userId].workouts[day], newEx] } }
      return copy
    })
    return newEx
  }

  function addMeal(userId: string, day: Day, meal: Omit<Meal, 'id' | 'completed'>) {
    const newMeal: Meal = { ...meal, id: generateId(), completed: false }
    setPlans((prev) => {
      const copy = { ...prev }
      if (!copy[userId]) copy[userId] = emptyPlans()
      copy[userId] = { ...copy[userId], diets: { ...copy[userId].diets, [day]: [...copy[userId].diets[day], newMeal] } }
      return copy
    })
    return newMeal
  }

  function savePlans(userId: string) {
    // no-op for mock; could show toast
    // kept for API parity
    // console.log('Saved plans for', userId, plans[userId])
  }

  return (
    <AdminContext.Provider value={{ users, getUserPlans, addExercise, addMeal, savePlans }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const ctx = useContext(AdminContext)
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider')
  return ctx
}

export default AdminProvider
