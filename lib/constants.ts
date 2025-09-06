import { Asset, Platform } from './types'

export const MOCK_ASSETS: Asset[] = [
  {
    id: '1',
    symbol: 'ETH',
    name: 'Ethereum',
    price: 2456.78,
    change24h: 3.2,
    volume: 15600000000,
    marketCap: 295000000000,
    platform: 'Ethereum',
  },
  {
    id: '2',
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 43250.50,
    change24h: -1.5,
    volume: 28400000000,
    marketCap: 847000000000,
    platform: 'Bitcoin',
  },
  {
    id: '3',
    symbol: 'USDC',
    name: 'USD Coin',
    price: 1.00,
    change24h: 0.1,
    volume: 4200000000,
    marketCap: 32000000000,
    platform: 'Ethereum',
  },
  {
    id: '4',
    symbol: 'UNI',
    name: 'Uniswap',
    price: 8.45,
    change24h: 5.7,
    volume: 180000000,
    marketCap: 5100000000,
    platform: 'Ethereum',
  },
]

export const MOCK_PLATFORMS: Platform[] = [
  {
    id: '1',
    name: 'Uniswap',
    logo: '🦄',
    connected: true,
    balance: 12450.67,
  },
  {
    id: '2',
    name: 'Coinbase',
    logo: '🔵',
    connected: true,
    balance: 8920.34,
  },
  {
    id: '3',
    name: 'Binance',
    logo: '🟡',
    connected: false,
    balance: 0,
  },
  {
    id: '4',
    name: 'Curve',
    logo: '🌊',
    connected: true,
    balance: 3456.78,
  },
]

export const CHART_DATA = [
  { name: 'Jan', value: 15000 },
  { name: 'Feb', value: 18000 },
  { name: 'Mar', value: 16500 },
  { name: 'Apr', value: 22000 },
  { name: 'May', value: 19800 },
  { name: 'Jun', value: 25600 },
  { name: 'Jul', value: 28900 },
  { name: 'Aug', value: 31200 },
  { name: 'Sep', value: 29800 },
  { name: 'Oct', value: 35400 },
  { name: 'Nov', value: 38200 },
  { name: 'Dec', value: 42100 },
]
