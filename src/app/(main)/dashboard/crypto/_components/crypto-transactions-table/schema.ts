import { z } from "zod";

export const transactionTypeOptions = ["receive", "send", "swap", "reward"] as const;
export const transactionStatusOptions = ["confirmed", "pending", "failed"] as const;
export const cryptoAssetOptions = ["BTC", "ETH", "SOL", "USDC", "LINK", "AVAX"] as const;
export const cryptoNetworkOptions = ["Bitcoin", "Ethereum", "Solana", "Arbitrum", "Polygon", "Avalanche"] as const;

export const transactionSchema = z.object({
  id: z.string(),
  hash: z.string(),
  type: z.enum(transactionTypeOptions),
  asset: z.enum(cryptoAssetOptions),
  network: z.enum(cryptoNetworkOptions),
  amount: z.number(),
  valueUsd: z.number(),
  address: z.string(),
  status: z.enum(transactionStatusOptions),
  timestamp: z.string(),
  feeUsd: z.number().optional(),
});

export const transactionsSchema = z.array(transactionSchema);

export type TransactionRow = z.infer<typeof transactionSchema>;
export type TransactionType = (typeof transactionTypeOptions)[number];
export type TransactionStatus = (typeof transactionStatusOptions)[number];
export type CryptoAsset = (typeof cryptoAssetOptions)[number];
export type CryptoNetwork = (typeof cryptoNetworkOptions)[number];
