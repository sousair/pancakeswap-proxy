import { Token } from "@pancakeswap/swap-sdk-core";
import { Address } from "viem";
import { chain } from "./client";
import { Config } from "@shared/config";

export const USDT = new Token(
  chain.id,
  Config.requireEnv<Address>("USDT_ADDRESS"),
  Number(Config.requireEnv<string>("USDT_DECIMALS")),
  "USDT",
  "Tether USD"
);
