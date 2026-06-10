import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { DashboardHeader } from '../../components/dashboard/DashboardHeader'
import { Sidebar } from '../../components/dashboard/Sidebar'

export function UserDashboardLayout() {
  const [activeSection, setActiveSection] = useState('home')

  return (
    <div className="min-h-screen bg-charcoal">
      <DashboardHeader userName="Alex Rivera" />
      <div className="flex pt-20">
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default UserDashboardLayout
