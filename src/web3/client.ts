import {
  http,
  createWalletClient,
  createPublicClient,
} from 'viem'
import { bsc, bscTestnet } from 'viem/chains'
import { mnemonicToAccount } from 'viem/accounts';

import { Config } from "@shared/config";

export const chain = Config.isDev() ? bscTestnet : bsc;

export const account = mnemonicToAccount(
  Config.requireEnv<string>("ADDRESS_MNEMONIC")
);

export const publicClient = createPublicClient({
  chain,
  transport: http(),
});

export const publicClientWithEvents = createPublicClient({
  chain,
  transport: http(`https://chainlist.org/chain/${chain.id}`),
});

export const walletClient = createWalletClient({
  chain,
  transport: http(),
  account,
});
