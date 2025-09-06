'use client'

import { TrendingUp, TrendingDown, ExternalLink } from 'lucide-react'
import { Asset } from '../lib/types'

interface AssetListProps {
  assets: Asset[]
}

export function AssetList({ assets }: AssetListProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 6,
    }).format(price)
  }

  const formatVolume = (volume: number) => {
    if (volume >= 1e9) {
      return `$${(volume / 1e9).toFixed(1)}B`
    } else if (volume >= 1e6) {
      return `$${(volume / 1e6).toFixed(1)}M`
    } else if (volume >= 1e3) {
      return `$${(volume / 1e3).toFixed(1)}K`
    }
    return `$${volume.toFixed(0)}`
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="text-left py-3 px-4 text-gray-400 font-medium">Asset</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">Price</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">24h Change</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">Volume</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">Platform</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((asset) => (
            <tr key={asset.id} className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors duration-200">
              <td className="py-4 px-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {asset.symbol.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium text-white">{asset.symbol}</div>
                    <div className="text-sm text-gray-400">{asset.name}</div>
                  </div>
                </div>
              </td>
              <td className="py-4 px-4 text-right">
                <div className="font-medium text-white">{formatPrice(asset.price)}</div>
              </td>
              <td className="py-4 px-4 text-right">
                <div className={`flex items-center justify-end space-x-1 ${
                  asset.change24h >= 0 ? 'text-green-400' : 'text-red-400'
                }`}>
                  {asset.change24h >= 0 ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span>{Math.abs(asset.change24h).toFixed(1)}%</span>
                </div>
              </td>
              <td className="py-4 px-4 text-right">
                <div className="text-gray-300">{formatVolume(asset.volume)}</div>
              </td>
              <td className="py-4 px-4 text-right">
                <div className="text-gray-400 text-sm">{asset.platform}</div>
              </td>
              <td className="py-4 px-4 text-right">
                <button className="btn-primary text-sm flex items-center space-x-1">
                  <span>Trade</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
