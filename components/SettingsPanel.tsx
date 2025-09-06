'use client'

import { X, ToggleLeft, Bell, Palette, Globe, Shield, Download } from 'lucide-react'
import { useState } from 'react'

interface SettingsPanelProps {
  onClose: () => void
}

export function SettingsPanel({ onClose }: SettingsPanelProps) {
  const [settings, setSettings] = useState({
    notifications: true,
    autoRefresh: true,
    darkMode: true,
    soundEffects: false,
    priceAlerts: true,
    portfolioSync: true,
  })

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const settingsGroups = [
    {
      title: 'General',
      icon: Globe,
      settings: [
        { key: 'notifications', label: 'Push Notifications', description: 'Receive alerts for price changes' },
        { key: 'autoRefresh', label: 'Auto Refresh', description: 'Automatically update data every 30s' },
        { key: 'soundEffects', label: 'Sound Effects', description: 'Play sounds for notifications' },
      ]
    },
    {
      title: 'Trading',
      icon: Shield,
      settings: [
        { key: 'priceAlerts', label: 'Price Alerts', description: 'Get notified of significant price movements' },
        { key: 'portfolioSync', label: 'Portfolio Sync', description: 'Sync portfolio across devices' },
      ]
    },
    {
      title: 'Appearance',
      icon: Palette,
      settings: [
        { key: 'darkMode', label: 'Dark Mode', description: 'Use dark theme interface' },
      ]
    }
  ]

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Settings</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors duration-200"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6 space-y-6">
        {/* Portfolio Value */}
        <div className="metric-card">
          <div className="text-sm text-gray-400 mb-1">Total Portfolio Value</div>
          <div className="text-2xl font-bold text-white">$3,556</div>
          <div className="text-sm text-green-400">+2.4% today</div>
        </div>

        {/* Settings Groups */}
        {settingsGroups.map((group, groupIndex) => {
          const GroupIcon = group.icon
          return (
            <div key={groupIndex} className="space-y-4">
              <div className="flex items-center space-x-2">
                <GroupIcon className="w-5 h-5 text-blue-400" />
                <h3 className="font-medium text-white">{group.title}</h3>
              </div>
              
              <div className="space-y-3">
                {group.settings.map((setting) => (
                  <div key={setting.key} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-700/30 transition-colors duration-200">
                    <div className="flex-1">
                      <div className="text-white font-medium">{setting.label}</div>
                      <div className="text-sm text-gray-400">{setting.description}</div>
                    </div>
                    <button
                      onClick={() => toggleSetting(setting.key as keyof typeof settings)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                        settings[setting.key as keyof typeof settings] 
                          ? 'bg-blue-600' 
                          : 'bg-gray-600'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                          settings[setting.key as keyof typeof settings] 
                            ? 'translate-x-6' 
                            : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )
        })}

        {/* Quick Actions */}
        <div className="space-y-4">
          <h3 className="font-medium text-white flex items-center space-x-2">
            <Download className="w-5 h-5 text-blue-400" />
            <span>Quick Actions</span>
          </h3>
          
          <div className="space-y-2">
            <button className="w-full btn-secondary text-left">
              Export Portfolio Data
            </button>
            <button className="w-full btn-secondary text-left">
              Backup Settings
            </button>
            <button className="w-full btn-secondary text-left">
              Clear Cache
            </button>
          </div>
        </div>

        {/* Platform Connections */}
        <div className="space-y-4">
          <h3 className="font-medium text-white">Connected Platforms</h3>
          
          <div className="space-y-3">
            {[
              { name: 'Uniswap', status: 'Connected', color: 'text-green-400' },
              { name: 'Coinbase', status: 'Connected', color: 'text-green-400' },
              { name: 'Binance', status: 'Disconnected', color: 'text-red-400' },
              { name: 'Curve', status: 'Connected', color: 'text-green-400' },
            ].map((platform, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-700/30">
                <span className="text-white">{platform.name}</span>
                <span className={`text-sm ${platform.color}`}>{platform.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
