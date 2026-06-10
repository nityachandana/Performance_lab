import React from 'react'
import { useAdmin } from '../../services/admin/adminService'
import { useNavigate } from 'react-router-dom'

export function UsersPage() {
  const { users } = useAdmin()
  const navigate = useNavigate()

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-white">Users</h2>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800 text-left text-sm text-glow">
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Goal</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-slate-800">
                <td className="py-4 px-4 text-white">{u.name}</td>
                <td className="py-4 px-4 text-glow">{u.email}</td>
                <td className="py-4 px-4 text-glow">{u.goal}</td>
                <td className="py-4 px-4 text-glow">{u.status}</td>
                <td className="py-4 px-4">
                  <div className="flex gap-2">
                    <button className="rounded-md bg-slate-800 px-3 py-1 text-sm text-white">View</button>
                    <button
                      className="rounded-md bg-amber-600 px-3 py-1 text-sm text-white"
                      onClick={() => navigate(`/admin/assign-workout?user=${u.id}`)}
                    >
                      Assign Workout
                    </button>
                    <button
                      className="rounded-md bg-ember px-3 py-1 text-sm text-white"
                      onClick={() => navigate(`/admin/assign-diet?user=${u.id}`)}
                    >
                      Assign Diet
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default UsersPage
