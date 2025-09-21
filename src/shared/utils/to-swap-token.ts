import { Hex } from "viem";
import { Token as SwapToken } from "@pancakeswap/swap-sdk-core";

import { Token } from "@entities/token";
import { chain } from "@web3/client";

export function toSwapToken(token: Token): SwapToken {
  return new SwapToken(
    chain.id,
    token.address as Hex,
    token.decimals,
    token.symbol,
    token.name,
  );
}
