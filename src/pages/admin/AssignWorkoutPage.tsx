import React, { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAdmin, Day, Exercise } from '../../services/admin/adminService'
import { WorkoutTable } from '../../components/dashboard/WorkoutTable'

const days: Day[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']

export function AssignWorkoutPage() {
  const { users, addExercise, getUserPlans, savePlans } = useAdmin()
  const [searchParams] = useSearchParams()
  const preUser = searchParams.get('user') || users[0]?.id

  const [userId, setUserId] = useState<string>(preUser || '')
  const [day, setDay] = useState<Day>('monday')

  const [name, setName] = useState('')
  const [sets, setSets] = useState(3)
  const [reps, setReps] = useState(10)
  const [benefit, setBenefit] = useState('')
  const [videoLink, setVideoLink] = useState('')

  const userPlan = useMemo(() => (userId ? getUserPlans(userId) : undefined), [userId, getUserPlans])

  const [pending, setPending] = useState<Exercise[]>([])

  function handleAdd() {
    if (!userId || !name) return
    const ex = { name, sets, reps, benefit, videoLink }
    // add to local pending list; will be persisted on Save
    setPending((p) => [...p, { ...ex, id: `${Date.now()}`, completed: false } as Exercise])
    setName('')
    setBenefit('')
    setVideoLink('')
  }

  function handleSave() {
    if (!userId) return
    pending.forEach((p) => addExercise(userId, day, { name: p.name, sets: p.sets, reps: p.reps, benefit: p.benefit, videoLink: p.videoLink }))
    savePlans(userId)
    setPending([])
  }

  const currentExercises = (userPlan?.workouts?.[day] || []).concat(pending)

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-semibold text-white">Assign Workout Plan</h2>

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
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Workout Name" className="rounded-md bg-slate-900 p-2 text-white" />
        <input type="number" value={sets} onChange={(e) => setSets(Number(e.target.value))} placeholder="Sets" className="rounded-md bg-slate-900 p-2 text-white" />
        <input type="number" value={reps} onChange={(e) => setReps(Number(e.target.value))} placeholder="Reps" className="rounded-md bg-slate-900 p-2 text-white" />
      </div>

      <input value={benefit} onChange={(e) => setBenefit(e.target.value)} placeholder="Benefit" className="w-full rounded-md bg-slate-900 p-2 text-white" />
      <input value={videoLink} onChange={(e) => setVideoLink(e.target.value)} placeholder="YouTube Video Link" className="w-full rounded-md bg-slate-900 p-2 text-white" />

      <div className="space-x-2">
        <button className="rounded-md bg-ember px-4 py-2 text-white" onClick={handleAdd}>
          Add Workout
        </button>
        <button className="rounded-md bg-amber-600 px-4 py-2 text-white" onClick={handleSave}>
          Save Plan
        </button>
      </div>

      <div>
        <h3 className="text-lg font-medium text-white">Workouts for {day}</h3>
        <div className="mt-4">
          <WorkoutTable exercises={currentExercises} onToggle={() => {}} />
        </div>
      </div>
    </div>
  )
}

export default AssignWorkoutPage
