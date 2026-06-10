import { useState } from 'react'
import type { ReactNode } from 'react'

type WeeklyTabsProps = {
  tabs: { day: string; content: ReactNode }[]
  defaultTab?: string
}

export function WeeklyTabs({ tabs, defaultTab = 'Monday' }: WeeklyTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.day}
            type="button"
            onClick={() => setActiveTab(tab.day)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeTab === tab.day
                ? 'bg-ember/20 text-white shadow-[0_0_30px_rgba(255,111,97,0.15)]'
                : 'text-glow hover:text-white'
            }`}
          >
            {tab.day}
          </button>
        ))}
      </div>
      <div className="rounded-2xl bg-slate-900/50 p-4">
        {tabs.find((tab) => tab.day === activeTab)?.content}
      </div>
    </div>
  )
}
