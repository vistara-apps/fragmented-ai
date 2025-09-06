'use client'

import { useState } from 'react'
import { SearchBar } from './SearchBar'
import { PortfolioOverview } from './PortfolioOverview'
import { AssetList } from './AssetList'
import { SettingsPanel } from './SettingsPanel'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { MOCK_ASSETS, MOCK_PLATFORMS } from '../lib/constants'

export function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedView, setSelectedView] = useState('dashboard')
  const [showSettings, setShowSettings] = useState(false)

  const filteredAssets = MOCK_ASSETS.filter(asset =>
    asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    asset.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex h-screen bg-gray-900">
      {/* Sidebar */}
      <Sidebar 
        selectedView={selectedView}
        onViewChange={setSelectedView}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header 
          onSettingsClick={() => setShowSettings(!showSettings)}
          showSettings={showSettings}
        />

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Main Dashboard */}
          <div className="flex-1 overflow-auto p-6 space-y-6">
            {/* Search Bar */}
            <SearchBar 
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search assets across all platforms..."
            />

            {selectedView === 'dashboard' && (
              <>
                {/* Portfolio Overview */}
                <PortfolioOverview />

                {/* Asset List */}
                <div className="card">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold">Market Overview</h2>
                    <div className="flex space-x-2">
                      <button className="btn-secondary text-sm">24H</button>
                      <button className="btn-primary text-sm">7D</button>
                      <button className="btn-secondary text-sm">30D</button>
                    </div>
                  </div>
                  <AssetList assets={filteredAssets} />
                </div>
              </>
            )}

            {selectedView === 'portfolio' && (
              <div className="card">
                <h2 className="text-xl font-semibold mb-6">Portfolio Details</h2>
                <div className="text-gray-400">
                  Detailed portfolio analytics coming soon...
                </div>
              </div>
            )}

            {selectedView === 'analytics' && (
              <div className="card">
                <h2 className="text-xl font-semibold mb-6">Analytics</h2>
                <div className="text-gray-400">
                  Advanced analytics and insights coming soon...
                </div>
              </div>
            )}
          </div>

          {/* Settings Panel */}
          {showSettings && (
            <div className="w-80 border-l border-gray-700 bg-gray-800/50 backdrop-blur-sm">
              <SettingsPanel onClose={() => setShowSettings(false)} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
