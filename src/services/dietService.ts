export type MealItem = {
  id: string
  name: string
  ingredients: string
  macros: {
    calories: number
    protein: number
    carbs: number
    fat: number
  }
  benefits: string
  recipeLink?: string
  completed: boolean
}

export type DailyDietPlan = {
  day: string
  meals: MealItem[]
}

export type WeeklyDietPlan = {
  week: number
  plans: DailyDietPlan[]
}

const mockWeeklyDiet: WeeklyDietPlan = {
  week: 1,
  plans: [
    {
      day: 'Monday',
      meals: [
        {
          id: '1',
          name: 'Oats Protein Bowl',
          ingredients: 'oats 50g + milk 200ml + banana + honey 10g',
          macros: { calories: 350, protein: 15, carbs: 60, fat: 8 },
          benefits: 'Rich in protein and fiber, good pre-workout meal',
          recipeLink: 'https://youtube.com/embed/example',
          completed: true,
        },
        {
          id: '2',
          name: 'Grilled Chicken with Rice',
          ingredients: 'chicken 150g + brown rice 100g + broccoli 100g',
          macros: { calories: 550, protein: 45, carbs: 55, fat: 12 },
          benefits: 'Lean protein and complex carbs for muscle building',
          completed: false,
        },
      ],
    },
    {
      day: 'Tuesday',
      meals: [
        {
          id: '3',
          name: 'Greek Yogurt with Berries',
          ingredients: 'greek yogurt 200g + mixed berries 100g + granola 30g',
          macros: { calories: 280, protein: 20, carbs: 35, fat: 6 },
          benefits: 'Probiotics and antioxidants for recovery',
          completed: false,
        },
      ],
    },
    { day: 'Wednesday', meals: [] },
    {
      day: 'Thursday',
      meals: [
        {
          id: '4',
          name: 'Salmon with Vegetables',
          ingredients: 'salmon 150g + sweet potato 150g + asparagus 100g',
          macros: { calories: 520, protein: 40, carbs: 45, fat: 18 },
          benefits: 'Omega-3 fatty acids and lean protein',
          completed: false,
        },
      ],
    },
    { day: 'Friday', meals: [] },
    { day: 'Saturday', meals: [] },
    { day: 'Sunday', meals: [] },
  ],
}

export async function getWeeklyDietPlan(): Promise<WeeklyDietPlan> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return mockWeeklyDiet
}

export async function toggleMealCompletion(mealId: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 200))
}
