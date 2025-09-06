import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ChronoFilter - Universal Liquidity Aggregator',
  description: 'Aggregate fragmented market liquidity with universal asset search and unified portfolio management',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-cyber-gradient">
            <div className="min-h-screen bg-gray-900/80 backdrop-blur-sm">
              {children}
            </div>
          </div>
        </Providers>
      </body>
    </html>
  )
}
