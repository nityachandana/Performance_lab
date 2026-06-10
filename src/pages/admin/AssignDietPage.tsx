import React, { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAdmin, Day, Meal } from '../../services/admin/adminService'
import { DietTable } from '../../components/dashboard/DietTable'

const days: Day[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']

export function AssignDietPage() {
  const { users, addMeal, getUserPlans, savePlans } = useAdmin()
  const [searchParams] = useSearchParams()
  const preUser = searchParams.get('user') || users[0]?.id

  const [userId, setUserId] = useState<string>(preUser || '')
  const [day, setDay] = useState<Day>('monday')

  const [name, setName] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [calories, setCalories] = useState(0)
  const [protein, setProtein] = useState(0)
  const [carbs, setCarbs] = useState(0)
  const [fat, setFat] = useState(0)
  const [benefits, setBenefits] = useState('')
  const [recipeLink, setRecipeLink] = useState('')

  const userPlan = useMemo(() => (userId ? getUserPlans(userId) : undefined), [userId, getUserPlans])

  const [pending, setPending] = useState<Meal[]>([])

  function handleAdd() {
    if (!userId || !name) return
    const meal = { name, ingredients, macros: { calories, protein, carbs, fat }, benefits, recipeLink }
    setPending((p) => [...p, { ...meal, id: `${Date.now()}`, completed: false } as Meal])
    setName('')
    setIngredients('')
    setBenefits('')
    setRecipeLink('')
  }

  function handleSave() {
    if (!userId) return
    pending.forEach((m) => addMeal(userId, day, { name: m.name, ingredients: m.ingredients, macros: m.macros, benefits: m.benefits, recipeLink: m.recipeLink }))
    savePlans(userId)
    setPending([])
  }

  const currentMeals = (userPlan?.diets?.[day] || []).concat(pending)

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-semibold text-white">Assign Diet Plan</h2>

      <div className="grid gap-4 sm:grid-cols-3">
        <select value={userId} onChange={(e) => setUserId(e.target.value)} className="rounded-md bg-slate-900 p-2 text-white">
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name} - {u.email}
            </option>
          ))}
        </select>

        <select value={day} onChange={(e) => setDay(e.target.value as Day)} className="rounded-md bg-slate-900 p-2 text-white">
          {days.map((d) => (
            <option key={d} value={d}>
              {d[0].toUpperCase() + d.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Meal Name" className="rounded-md bg-slate-900 p-2 text-white" />
        <input value={ingredients} onChange={(e) => setIngredients(e.target.value)} placeholder="Ingredients" className="rounded-md bg-slate-900 p-2 text-white" />
        <input type="number" value={calories} onChange={(e) => setCalories(Number(e.target.value))} placeholder="Calories" className="rounded-md bg-slate-900 p-2 text-white" />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <input type="number" value={protein} onChange={(e) => setProtein(Number(e.target.value))} placeholder="Protein" className="rounded-md bg-slate-900 p-2 text-white" />
        <input type="number" value={carbs} onChange={(e) => setCarbs(Number(e.target.value))} placeholder="Carbs" className="rounded-md bg-slate-900 p-2 text-white" />
        <input type="number" value={fat} onChange={(e) => setFat(Number(e.target.value))} placeholder="Fat" className="rounded-md bg-slate-900 p-2 text-white" />
      </div>

      <input value={benefits} onChange={(e) => setBenefits(e.target.value)} placeholder="Benefits" className="w-full rounded-md bg-slate-900 p-2 text-white" />
      <input value={recipeLink} onChange={(e) => setRecipeLink(e.target.value)} placeholder="Recipe Video Link" className="w-full rounded-md bg-slate-900 p-2 text-white" />

      <div className="space-x-2">
        <button className="rounded-md bg-ember px-4 py-2 text-white" onClick={handleAdd}>
          Add Meal
        </button>
        <button className="rounded-md bg-amber-600 px-4 py-2 text-white" onClick={handleSave}>
          Save Diet Plan
        </button>
      </div>

      <div>
        <h3 className="text-lg font-medium text-white">Meals for {day}</h3>
        <div className="mt-4">
          <DietTable meals={currentMeals} onToggle={() => {}} />
        </div>
      </div>
    </div>
  )
}

export default AssignDietPage
