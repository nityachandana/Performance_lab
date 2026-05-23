import { CompletionCheckbox } from './CompletionCheckbox'

type WorkoutTableProps = {
  exercises: Array<{
    id: string
    name: string
    sets: number
    reps: number
    benefit: string
    videoLink?: string
    completed: boolean
  }>
  onToggle: (id: string) => void
}

export function WorkoutTable({ exercises, onToggle }: WorkoutTableProps) {
  if (!exercises.length) {
    return <p className="py-8 text-center text-glow">Rest day!</p>
  }

  const completed = exercises.filter((e) => e.completed).length
  const percentage = Math.round((completed / exercises.length) * 100)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-glow">Progress: {percentage}%</span>
        <div className="h-2 w-32 rounded-full bg-slate-800">
          <div className="h-full rounded-full bg-ember transition-all" style={{ width: `${percentage}%` }} />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800 text-left text-sm text-glow">
              <th className="py-3 px-4">Exercise</th>
              <th className="py-3 px-4">Sets × Reps</th>
              <th className="py-3 px-4">Benefit</th>
              <th className="py-3 px-4">Done</th>
            </tr>
          </thead>
          <tbody>
            {exercises.map((exercise) => (
              <tr key={exercise.id} className={`border-b border-slate-800 transition ${exercise.completed ? 'opacity-60' : ''}`}>
                <td className="py-4 px-4">
                  <p className={`text-sm font-medium ${exercise.completed ? 'line-through text-glow' : 'text-white'}`}>
                    {exercise.name}
                  </p>
                </td>
                <td className="py-4 px-4 text-sm text-glow">
                  {exercise.sets} × {exercise.reps}
                </td>
                <td className="py-4 px-4 text-sm text-glow">{exercise.benefit}</td>
                <td className="py-4 px-4">
                  <CompletionCheckbox checked={exercise.completed} onChange={() => onToggle(exercise.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
