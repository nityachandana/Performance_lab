import { Link } from 'react-router-dom'
import { AnalyticsCard } from '../../components/dashboard/ProfileCard'
import { DashboardCard } from '../../components/dashboard/DashboardCard'
import { MotivationalQuoteCard } from '../../components/dashboard/MotivationalQuoteCard'
import { SectionTitle } from '../../components/dashboard/SectionTitle'

export function DashboardHomePage() {
  return (
    <div className="space-y-8">
      <SectionTitle title="Welcome back, Alex!" subtitle="Track your progress and stay motivated." />

      <MotivationalQuoteCard />

      <div className="grid gap-6 lg:grid-cols-2">
        <DashboardCard title="Today's Workout">
          <div className="space-y-4">
            <p className="text-sm text-glow">Monday - Chest & Triceps</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-semibold text-white">1/3 Done</span>
              <span className="text-sm text-ember">33%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-800">
              <div className="h-full w-1/3 rounded-full bg-ember transition-all" />
            </div>
            <Link
              to="/dashboard/workout"
              className="inline-flex items-center gap-2 rounded-full border border-ember px-4 py-2 text-sm text-ember transition hover:bg-ember hover:text-slate-950"
            >
              View Plan →
            </Link>
          </div>
        </DashboardCard>

        <DashboardCard title="Today's Diet">
          <div className="space-y-4">
            <p className="text-sm text-glow">2,840 kcal target</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-800/50 p-3 text-center">
                <p className="text-xs text-glow">Protein</p>
                <p className="mt-1 font-semibold text-white">180g</p>
              </div>
              <div className="rounded-xl bg-slate-800/50 p-3 text-center">
                <p className="text-xs text-glow">Carbs</p>
                <p className="mt-1 font-semibold text-white">320g</p>
              </div>
            </div>
            <Link
              to="/dashboard/diet"
              className="inline-flex items-center gap-2 rounded-full border border-ember px-4 py-2 text-sm text-ember transition hover:bg-ember hover:text-slate-950"
            >
              View Plan →
            </Link>
          </div>
        </DashboardCard>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Quick Stats</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnalyticsCard label="Workout Streak" value="5" unit="days" trend="up" />
          <AnalyticsCard label="Weight Change" value="-1.2" unit="kg" percentage={60} trend="down" />
          <AnalyticsCard label="Calories Burned" value="2,840" unit="kcal" percentage={85} trend="up" />
          <AnalyticsCard label="Water Intake" value="2.5" unit="L" percentage={75} trend="neutral" />
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-[2rem] border border-ember/20 bg-ember/5 p-6 sm:flex-row">
        <div className="flex-1">
          <h3 className="font-semibold text-white">Ready for today's challenge?</h3>
          <p className="mt-1 text-sm text-glow">Complete your workout and stay on track!</p>
        </div>
        <Link
          to="/dashboard/progress"
          className="inline-flex items-center justify-center rounded-full bg-ember px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff5e53]"
        >
          Check Progress
        </Link>
      </div>
    </div>
  )
}
