import { CompletionCheckbox } from './CompletionCheckbox'

type DietTableProps = {
  meals: Array<{
    id: string
    name: string
    ingredients: string
    macros: { calories: number; protein: number; carbs: number; fat: number }
    benefits: string
    recipeLink?: string
    completed: boolean
  }>
  onToggle: (id: string) => void
}

export function DietTable({ meals, onToggle }: DietTableProps) {
  if (!meals.length) {
    return <p className="py-8 text-center text-glow">No meals scheduled for this day.</p>
  }

  const completed = meals.filter((m) => m.completed).length
  const percentage = Math.round((completed / meals.length) * 100)
  const totalMacros = meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.macros.calories,
      protein: acc.protein + meal.macros.protein,
      carbs: acc.carbs + meal.macros.carbs,
      fat: acc.fat + meal.macros.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  )

  return (
    <div className="space-y-6">
      <div className="grid gap-4 rounded-2xl bg-slate-900/50 p-4 sm:grid-cols-4">
        <div className="rounded-xl bg-slate-800/50 p-3 text-center">
          <p className="text-xs text-glow">Calories</p>
          <p className="mt-1 text-lg font-semibold text-white">{totalMacros.calories}</p>
        </div>
        <div className="rounded-xl bg-slate-800/50 p-3 text-center">
          <p className="text-xs text-glow">Protein</p>
          <p className="mt-1 text-lg font-semibold text-white">{totalMacros.protein}g</p>
        </div>
        <div className="rounded-xl bg-slate-800/50 p-3 text-center">
          <p className="text-xs text-glow">Carbs</p>
          <p className="mt-1 text-lg font-semibold text-white">{totalMacros.carbs}g</p>
        </div>
        <div className="rounded-xl bg-slate-800/50 p-3 text-center">
          <p className="text-xs text-glow">Fat</p>
          <p className="mt-1 text-lg font-semibold text-white">{totalMacros.fat}g</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-glow">Meals: {percentage}%</span>
        <div className="h-2 w-32 rounded-full bg-slate-800">
          <div className="h-full rounded-full bg-ember transition-all" style={{ width: `${percentage}%` }} />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800 text-left text-sm text-glow">
              <th className="py-3 px-4">Meal</th>
              <th className="py-3 px-4">Ingredients</th>
              <th className="py-3 px-4">Benefits</th>
              <th className="py-3 px-4">Done</th>
            </tr>
          </thead>
          <tbody>
            {meals.map((meal) => (
              <tr key={meal.id} className={`border-b border-slate-800 transition ${meal.completed ? 'opacity-60' : ''}`}>
                <td className="py-4 px-4">
                  <p className={`text-sm font-medium ${meal.completed ? 'line-through text-glow' : 'text-white'}`}>{meal.name}</p>
                </td>
                <td className="py-4 px-4 text-sm text-glow">{meal.ingredients}</td>
                <td className="py-4 px-4 text-sm text-glow">{meal.benefits}</td>
                <td className="py-4 px-4">
                  <CompletionCheckbox checked={meal.completed} onChange={() => onToggle(meal.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
