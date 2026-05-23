import { useEffect, useState } from 'react'
import { SectionTitle } from '../../../components/dashboard/SectionTitle'
import { WeeklyTabs } from '../../../components/dashboard/WeeklyTabs'
import { DietTable } from '../../../components/dashboard/DietTable'
import { getWeeklyDietPlan } from '../../../services/dietService'
import type { WeeklyDietPlan } from '../../../services/dietService'

export function DietPage() {
  const [diet, setDiet] = useState<WeeklyDietPlan | null>(null)

  useEffect(() => {
    getWeeklyDietPlan().then(setDiet)
  }, [])

  if (!diet) return <div>Loading...</div>

  const tabs = diet.plans.map((plan) => ({
    day: plan.day,
    content: <DietTable meals={plan.meals} onToggle={(id) => console.log('Toggled:', id)} />,
  }))

  return (
    <div className="space-y-8">
      <SectionTitle title="Weekly Diet Plan" subtitle="Track your meals and stay on top of your nutrition." />
      <WeeklyTabs tabs={tabs} />
    </div>
  )
}
