import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { AdminHeader } from '../../components/admin/AdminHeader'
import { AdminSidebar } from '../../components/admin/AdminSidebar'

export function AdminDashboardLayout() {
  const [activeSection, setActiveSection] = useState('home')

  return (
    <div className="min-h-screen bg-charcoal">
      <AdminHeader adminName="Admin User" />
      <div className="flex pt-20">
        <AdminSidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
