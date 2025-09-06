# ChronoFilter - Universal Liquidity Aggregator

A Base Mini App that aggregates fragmented market liquidity by providing universal asset search and a unified portfolio dashboard for users managing assets across multiple platforms.

## Features

- **Universal Asset Search**: Search and discover assets across multiple DeFi platforms
- **Unified Portfolio Dashboard**: View all your assets in one place with real-time updates
- **Multi-Platform Integration**: Connect to Uniswap, Coinbase, Curve, and more
- **Real-time Analytics**: Track portfolio performance with interactive charts
- **Social Integration**: Built for Base App with MiniKit integration

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base network integration via MiniKit
- **UI Components**: OnchainKit for Web3 components
- **Styling**: Tailwind CSS with custom gradient themes
- **Charts**: Recharts for data visualization
- **TypeScript**: Full type safety throughout

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.local.example .env.local
# Add your OnchainKit API key
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main dashboard page
│   ├── providers.tsx      # MiniKit and OnchainKit providers
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Dashboard.tsx      # Main dashboard component
│   ├── Header.tsx         # App header with portfolio summary
│   ├── Sidebar.tsx        # Navigation sidebar
│   ├── SearchBar.tsx      # Universal asset search
│   ├── PortfolioOverview.tsx # Portfolio metrics and charts
│   ├── AssetList.tsx      # Asset table with trading actions
│   └── SettingsPanel.tsx  # Settings and platform connections
└── lib/                   # Utilities and types
    ├── types.ts           # TypeScript interfaces
    └── constants.ts       # Mock data and constants
```

## Key Features

### Universal Asset Search
- Search across multiple DeFi platforms simultaneously
- Real-time price data and market metrics
- Filter by platform, asset type, and performance

### Portfolio Dashboard
- Unified view of assets across all connected platforms
- Real-time portfolio value tracking
- Performance analytics with interactive charts
- Platform allocation breakdown

### Multi-Platform Integration
- Connect to major DeFi platforms
- Secure authentication via MiniKit
- Real-time balance synchronization
- Cross-platform trading capabilities

## Base Mini App Integration

This app is built specifically for Base App using:
- **MiniKit Provider**: For Base network integration and wallet connectivity
- **OnchainKit Components**: For identity and wallet management
- **Social Features**: Optimized for social sharing and discovery within Base App

## Development

### Adding New Platforms
1. Update the `Platform` interface in `lib/types.ts`
2. Add platform configuration to `lib/constants.ts`
3. Implement platform-specific API integration
4. Update the settings panel for connection management

### Customizing Charts
Charts are built with Recharts and can be customized in:
- `components/PortfolioOverview.tsx` for portfolio charts
- Update `lib/constants.ts` for chart data structure

## Deployment

This app is optimized for deployment on Vercel or similar platforms that support Next.js 15.

```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
