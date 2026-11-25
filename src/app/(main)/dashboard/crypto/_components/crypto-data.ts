import type { SimpleIcon } from "simple-icons";
import { siBitcoin, siChainlink, siEthereum, siPolygon, siSolana, siTether } from "simple-icons";

// Custom SimpleIcon definitions conforming to SimpleIcon interface
export const siUsdCoin: SimpleIcon = {
  title: "USD Coin",
  slug: "usd-coin",
  hex: "2775CA",
  source: "https://www.circle.com/en/usdc",
  svg: '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>USD Coin</title><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8zm1.5-12.5V6h-3v1.5a3.25 3.25 0 0 0-2.25 3.08h2.04a1.25 1.25 0 0 1 1.21-1h1.5a1.25 1.25 0 0 1 0 2.5h-1.5a3.25 3.25 0 0 0 0 6.5V18h3v-1.5a3.25 3.25 0 0 0 2.25-3.08h-2.04a1.25 1.25 0 0 1-1.21 1h-1.5a1.25 1.25 0 0 1 0-2.5h1.5a3.25 3.25 0 0 0 0-6.5z"/></svg>',
  path: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8zm1.5-12.5V6h-3v1.5a3.25 3.25 0 0 0-2.25 3.08h2.04a1.25 1.25 0 0 1 1.21-1h1.5a1.25 1.25 0 0 1 0 2.5h-1.5a3.25 3.25 0 0 0 0 6.5V18h3v-1.5a3.25 3.25 0 0 0 2.25-3.08h-2.04a1.25 1.25 0 0 1-1.21 1h-1.5a1.25 1.25 0 0 1 0-2.5h1.5a3.25 3.25 0 0 0 0-6.5z",
};

export const siAvalanche: SimpleIcon = {
  title: "Avalanche",
  slug: "avalanche",
  hex: "E84142",
  source: "https://avax.network",
  svg: '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Avalanche</title><path d="M7.517 19.875H4.491c-.635 0-.95 0-1.142-.119a.75.75 0 0 1-.348-.596c-.012-.225.146-.495.46-1.04l7.47-12.982c.321-.551.484-.827.687-.928a.76.76 0 0 1 .697 0c.202.101.36.377.675.928l1.541 2.644l.006.01c.253.375.454.782.596 1.21c.084.338.084.703 0 1.046a5 5 0 0 1-.596 1.22l-4.148 7.195l-3.35 5.819c-.198.344-.343.528-.488.618-.146.09-.345.09-.743.09zm.412-4.125h3.026l-1.513-2.625z"/></svg>',
  path: "M7.517 19.875H4.491c-.635 0-.95 0-1.142-.119a.75.75 0 0 1-.348-.596c-.012-.225.146-.495.46-1.04l7.47-12.982c.321-.551.484-.827.687-.928a.76.76 0 0 1 .697 0c.202.101.36.377.675.928l1.541 2.644l.006.01c.253.375.454.782.596 1.21c.084.338.084.703 0 1.046a5 5 0 0 1-.596 1.22l-4.148 7.195l-3.35 5.819c-.198.344-.343.528-.488.618-.146.09-.345.09-.743.09zm.412-4.125h3.026l-1.513-2.625z",
};

export interface CryptoAsset {
  symbol: string;
  name: string;
  network: string;
  price: number;
  change24h: number;
  balance: number;
  usdValue: number;
  allocationPercentage: number;
  icon: SimpleIcon;
  colorClass: string;
  chartColorVar: string;
}

export const cryptoAssets: CryptoAsset[] = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    network: "Bitcoin Core",
    price: 68450.0,
    change24h: 3.42,
    balance: 24.5,
    usdValue: 1677025.0,
    allocationPercentage: 48.2,
    icon: siBitcoin,
    colorClass: "bg-amber-500",
    chartColorVar: "var(--chart-1)",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    network: "Ethereum Mainnet",
    price: 3480.0,
    change24h: 5.18,
    balance: 320.0,
    usdValue: 1113600.0,
    allocationPercentage: 32.0,
    icon: siEthereum,
    colorClass: "bg-indigo-500",
    chartColorVar: "var(--chart-2)",
  },
  {
    symbol: "SOL",
    name: "Solana",
    network: "Solana Cluster",
    price: 182.5,
    change24h: -1.45,
    balance: 1850.0,
    usdValue: 337625.0,
    allocationPercentage: 9.7,
    icon: siSolana,
    colorClass: "bg-emerald-500",
    chartColorVar: "var(--chart-3)",
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    network: "Multi-Chain",
    price: 1.0,
    change24h: 0.01,
    balance: 250000.0,
    usdValue: 250000.0,
    allocationPercentage: 7.2,
    icon: siUsdCoin,
    colorClass: "bg-sky-500",
    chartColorVar: "var(--chart-4)",
  },
  {
    symbol: "LINK",
    name: "Chainlink",
    network: "Ethereum Mainnet",
    price: 18.6,
    change24h: 8.74,
    balance: 3100.0,
    usdValue: 57660.0,
    allocationPercentage: 1.6,
    icon: siChainlink,
    colorClass: "bg-blue-600",
    chartColorVar: "var(--chart-5)",
  },
  {
    symbol: "AVAX",
    name: "Avalanche",
    network: "Avalanche C-Chain",
    price: 35.8,
    change24h: 4.12,
    balance: 1310.0,
    usdValue: 46898.0,
    allocationPercentage: 1.3,
    icon: siAvalanche,
    colorClass: "bg-rose-500",
    chartColorVar: "var(--muted-foreground)",
  },
];

export interface NetworkGasMetric {
  chainId: string;
  name: string;
  badge: string;
  standardGwei: number;
  fastGwei: number;
  slowGwei: number;
  tpsOrLatency: string;
  avgFeeUsd: string;
  status: "optimal" | "moderate" | "congested";
  trend: "falling" | "stable" | "rising";
}

export const networkGasMetrics: NetworkGasMetric[] = [
  {
    chainId: "ethereum",
    name: "Ethereum Mainnet",
    badge: "L1 Base",
    standardGwei: 14,
    fastGwei: 18,
    slowGwei: 11,
    tpsOrLatency: "15.4 TPS",
    avgFeeUsd: "$1.45",
    status: "optimal",
    trend: "falling",
  },
  {
    chainId: "solana",
    name: "Solana High-Speed",
    badge: "L1 PoH",
    standardGwei: 1,
    fastGwei: 2,
    slowGwei: 1,
    tpsOrLatency: "2,840 TPS",
    avgFeeUsd: "$0.00025",
    status: "optimal",
    trend: "stable",
  },
  {
    chainId: "arbitrum",
    name: "Arbitrum One",
    badge: "L2 Rollup",
    standardGwei: 0.1,
    fastGwei: 0.2,
    slowGwei: 0.1,
    tpsOrLatency: "92 TPS",
    avgFeeUsd: "$0.018",
    status: "optimal",
    trend: "falling",
  },
  {
    chainId: "base",
    name: "Base Mainnet",
    badge: "OP Stack",
    standardGwei: 0.08,
    fastGwei: 0.15,
    slowGwei: 0.05,
    tpsOrLatency: "114 TPS",
    avgFeeUsd: "$0.012",
    status: "optimal",
    trend: "falling",
  },
];

export interface StakingPosition {
  id: string;
  protocol: string;
  asset: string;
  stakedAmount: string;
  usdValue: number;
  apy: number;
  rewardsPending: string;
  rewardsPendingUsd: number;
  lockPeriod: string;
  status: "Active" | "Compounding";
}

export const stakingPositions: StakingPosition[] = [
  {
    id: "pos-1",
    protocol: "Lido Liquid Staking",
    asset: "stETH",
    stakedAmount: "340.00 stETH",
    usdValue: 1183200.0,
    apy: 3.4,
    rewardsPending: "11.56 stETH",
    rewardsPendingUsd: 40228.8,
    lockPeriod: "Liquid (No Lock)",
    status: "Compounding",
  },
  {
    id: "pos-2",
    protocol: "Solana Native Validator",
    asset: "SOL",
    stakedAmount: "2,100.00 SOL",
    usdValue: 383250.0,
    apy: 6.8,
    rewardsPending: "142.80 SOL",
    rewardsPendingUsd: 26061.0,
    lockPeriod: "Warm-up (2 Epochs)",
    status: "Active",
  },
  {
    id: "pos-3",
    protocol: "Aave V3 Liquidity Pool",
    asset: "USDC",
    stakedAmount: "250,000.00 USDC",
    usdValue: 250000.0,
    apy: 5.2,
    rewardsPending: "12,067.20 USDC",
    rewardsPendingUsd: 12067.2,
    lockPeriod: "Instant Withdrawal",
    status: "Compounding",
  },
];

export interface PortfolioPoint {
  date: string;
  valuation: number;
  netInflow: number;
}

export const portfolioGrowthData: PortfolioPoint[] = [
  { date: "2026-01-01", valuation: 2850000, netInflow: 50000 },
  { date: "2026-01-05", valuation: 2920000, netInflow: 60000 },
  { date: "2026-01-10", valuation: 2890000, netInflow: 65000 },
  { date: "2026-01-15", valuation: 3040000, netInflow: 85000 },
  { date: "2026-01-20", valuation: 3120000, netInflow: 90000 },
  { date: "2026-01-25", valuation: 3260000, netInflow: 110000 },
  { date: "2026-01-30", valuation: 3190000, netInflow: 115000 },
  { date: "2026-02-04", valuation: 3340000, netInflow: 130000 },
  { date: "2026-02-09", valuation: 3410000, netInflow: 135000 },
  { date: "2026-02-14", valuation: 3380000, netInflow: 138000 },
  { date: "2026-02-19", valuation: 3450000, netInflow: 140000 },
  { date: "2026-02-23", valuation: 3482910, netInflow: 142650 },
];
