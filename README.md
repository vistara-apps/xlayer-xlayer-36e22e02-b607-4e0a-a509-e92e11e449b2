# XLayer TradeFlow

Automate your DeFi strategies on X Layer with minimal fees and maximum efficiency.

## Features

- **Cross-Chain Auto-Swap Engine**: Automated token swaps on X Layer DEXs with custom conditions
- **Real-Time Price Monitoring**: Instant price updates and on-chain event monitoring
- **Secure Wallet Management**: OKX Wallet integration with secure strategy management
- **Advanced Analytics**: Comprehensive trading analytics and performance metrics
- **App Insights Dashboard**: Website analytics-inspired dashboard with:
  - Real-time user activity tracking
  - Feature usage statistics
  - Conversion funnel analysis
  - Session duration monitoring
  - Device distribution analytics
  - User retention metrics
  - Popular trading pairs analysis

## Tech Stack

- Next.js 15 with App Router
- React 19
- Wagmi v2 for wallet connection
- Viem for blockchain interactions
- Tailwind CSS for styling
- TypeScript
- Recharts for data visualization
- Client-side analytics tracking system

## X Layer Integration

- Chain ID: 196
- Native Token: OKB
- RPC: https://rpc.xlayer.tech
- Explorer: https://www.okx.com/explorer/xlayer

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your WalletConnect Project ID to `.env.local`

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Deployment

Build for production:
```bash
npm run build
npm start
```

## Network Configuration

The app is configured for X Layer mainnet:
- Automatic network switching
- OKB balance display
- Low gas fee optimization
- Fast transaction finality

## Security

- Non-custodial design
- Private keys never stored
- Secure transaction signing
- Token approval management

## App Insights

The app includes a comprehensive analytics dashboard inspired by modern website analytics platforms. This feature provides:

- **User Metrics**: Track total users, active users, sessions, and page views
- **Feature Usage**: Monitor which features are most popular and how users interact with them
- **Conversion Tracking**: Analyze the user journey from wallet connection to trade execution
- **Activity Timeline**: View user activity patterns across different times of day
- **Device Analytics**: Understand device distribution (desktop, mobile, tablet)
- **Trading Insights**: Analyze popular trading pairs and volumes
- **Retention Analysis**: Track user retention over time

All analytics are collected client-side and stored locally in the browser for privacy.

## License

MIT
