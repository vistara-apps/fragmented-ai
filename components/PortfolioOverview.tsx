'use client'

import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { CHART_DATA } from '../lib/constants'

export function PortfolioOverview() {
  const metrics = [
    {
      title: 'Total Portfolio',
      value: '$19,608',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
    },
    {
      title: 'Today\'s P&L',
      value: '+$1,247',
      change: '+6.8%',
      trend: 'up',
      icon: TrendingUp,
    },
    {
      title: 'Active Positions',
      value: '24',
      change: '+3',
      trend: 'up',
      icon: Activity,
    },
    {
      title: 'Best Performer',
      value: 'UNI',
      change: '+32.1%',
      trend: 'up',
      icon: TrendingUp,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Main Portfolio Card */}
      <div className="card bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-blue-500/20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold gradient-text">ChronoFilter</h2>
            <p className="text-gray-400">Coordinate Assets on Universe</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">$19,608</div>
            <div className="text-green-400 flex items-center space-x-1">
              <TrendingUp className="w-4 h-4" />
              <span>+12.5% this month</span>
            </div>
          </div>
        </div>

        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={CHART_DATA}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#3b82f6" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorValue)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <div key={index} className="metric-card">
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-5 h-5 text-blue-400" />
                <span className={`text-sm ${
                  metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {metric.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{metric.value}</div>
              <div className="text-sm text-gray-400">{metric.title}</div>
            </div>
          )
        })}
      </div>

      {/* Content Filterers Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Content Filterers</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CHART_DATA.slice(-6)}>
                <XAxis dataKey="name" />
                <YAxis hide />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Platform Distribution</h3>
          <div className="space-y-4">
            {[
              { name: 'Uniswap', value: 45, color: 'bg-pink-500' },
              { name: 'Coinbase', value: 30, color: 'bg-blue-500' },
              { name: 'Curve', value: 15, color: 'bg-green-500' },
              { name: 'Others', value: 10, color: 'bg-gray-500' },
            ].map((platform, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${platform.color}`} />
                  <span className="text-gray-300">{platform.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${platform.color}`}
                      style={{ width: `${platform.value}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-400 w-8">{platform.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
