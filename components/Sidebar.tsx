'use client'

import { 
  LayoutDashboard, 
  Wallet, 
  BarChart3, 
  Search, 
  Settings,
  TrendingUp,
  PieChart,
  Activity
} from 'lucide-react'

interface SidebarProps {
  selectedView: string
  onViewChange: (view: string) => void
}

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'portfolio', label: 'Portfolio', icon: Wallet },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'trending', label: 'Trending', icon: TrendingUp },
  { id: 'charts', label: 'Charts', icon: PieChart },
  { id: 'activity', label: 'Activity', icon: Activity },
]

export function Sidebar({ selectedView, onViewChange }: SidebarProps) {
  return (
    <div className="w-64 bg-gray-800/50 backdrop-blur-sm border-r border-gray-700 p-4">
      <div className="flex items-center space-x-3 mb-8 px-4">
        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
          <Activity className="w-4 h-4 text-white" />
        </div>
        <span className="font-semibold text-white">ChronoFilter</span>
      </div>

      <nav className="space-y-2">
        {sidebarItems.map((item) => {
          const Icon = item.icon
          const isSelected = selectedView === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`sidebar-item w-full text-left ${
                isSelected 
                  ? 'bg-blue-600/20 text-blue-400 border-r-2 border-blue-400' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="mt-8 px-4">
        <div className="metric-card">
          <div className="text-sm text-gray-400 mb-1">Total Balance</div>
          <div className="text-lg font-semibold text-white">$24,827.45</div>
          <div className="text-xs text-green-400">+5.2% this week</div>
        </div>
      </div>
    </div>
  )
}
