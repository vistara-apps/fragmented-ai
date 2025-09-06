'use client'

import { Settings, Bell, User } from 'lucide-react'

interface HeaderProps {
  onSettingsClick: () => void
  showSettings: boolean
}

export function Header({ onSettingsClick, showSettings }: HeaderProps) {
  return (
    <header className="h-16 border-b border-gray-700 bg-gray-800/50 backdrop-blur-sm px-6 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-bold gradient-text">ChronoFilter</h1>
        <span className="text-sm text-gray-400">Universal Liquidity Aggregator</span>
      </div>

      <div className="flex items-center space-x-4">
        <div className="text-right">
          <div className="text-2xl font-bold text-white">$3,556</div>
          <div className="text-sm text-green-400">+2.4% today</div>
        </div>

        <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors duration-200">
          <Bell className="w-5 h-5 text-gray-400" />
        </button>

        <button 
          onClick={onSettingsClick}
          className={`p-2 rounded-lg transition-colors duration-200 ${
            showSettings ? 'bg-gray-700' : 'hover:bg-gray-700'
          }`}
        >
          <Settings className="w-5 h-5 text-gray-400" />
        </button>

        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
          <User className="w-4 h-4 text-white" />
        </div>
      </div>
    </header>
  )
}
