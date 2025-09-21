import {
  ServerUnaryCall,
  sendUnaryData,
  status,
} from '@grpc/grpc-js';
import {
  Hash,
  getContract,
  zeroAddress,
  parseUnits,
  hexToBigInt,
  Address,
} from "viem"
import { In, Repository } from 'typeorm';
import {
  Pool,
  FeeAmount,
  maxLiquidityForAmounts,
  Position,
  TickMath,
  NonfungiblePositionManager,
  nonfungiblePositionManagerABI,
  pancakeV3PoolABI,
} from "@pancakeswap/v3-sdk";
import { Percent } from "@pancakeswap/swap-sdk-core";

import {
  AddLiquidityRequest,
  AddLiquidityResponse
} from 'src/proto/pancake_swap_pb';
import { Config } from '@shared/config';
import { PancakeFactoryV3ABI } from "@web3/abi";
import { chain, publicClient, walletClient } from '@web3/client';
import { LiquidityPoolPair, Token } from '@entities/';
import { toSwapToken } from "@shared/utils/to-swap-token";

const InvalidTokenPairError = {
  code: status.INVALID_ARGUMENT,
  message: "Invalid token pair"
}

export class PancakeSwapService {
  constructor(
    private readonly tokenRepository: Repository<Token>,
    private readonly lpPairRepository: Repository<LiquidityPoolPair>,
  ) { }

  private readonly nftPositionManager = getContract({
    address: Config.requireEnv<Hash>("PANCAKE_V3_NFT_POSITION_MANAGER_ADDRESS"),
    abi: nonfungiblePositionManagerABI,
    client: { wallet: walletClient },
  });

  private readonly pancakeV3Factory = getContract({
    address: Config.requireEnv<Hash>("PANCAKE_V3_FACTORY_ADDRESS"),
    abi: PancakeFactoryV3ABI,
    client: { public: publicClient },
  });

  public async addLiquidity(call: ServerUnaryCall<AddLiquidityRequest, AddLiquidityResponse>, callback: sendUnaryData<AddLiquidityResponse>): Promise<void> {
    const request = call.request.toObject();

    const tokensInfo: Record<string, { amount: string }> = {
      [request.token0]: { amount: request.amount0 },
      [request.token1]: { amount: request.amount1 },
    };

    const tokens = await this.tokenRepository.find({
      where: {
        chain_id: chain.id,
        authorized: true,
        symbol: In(Object.keys(tokensInfo))
      },
      order: { symbol: 'ASC' },
    });

    if (tokens.length !== 2) {
      return callback(InvalidTokenPairError, null)
    }

    const token0 = toSwapToken(tokens[0]);
    const token1 = toSwapToken(tokens[1]);

    const lpPair = await this.lpPairRepository.findOne({
      where: [
        { active: true, token0: token0.address, token1: token1.address },
        { active: true, token0: token1.address, token1: token0.address },
      ],
    });

    let poolAddress = lpPair?.address;

    if (!poolAddress) {
      poolAddress = await this.pancakeV3Factory.read.getPool([
        token0.address,
        token1.address,
        FeeAmount.LOWEST,
      ]);
    }

    if (!poolAddress || poolAddress === zeroAddress) {
      return callback(InvalidTokenPairError, null)
    }

    console.log("poolAddress", poolAddress);

    const poolContract = getContract({
      address: poolAddress as Address,
      abi: pancakeV3PoolABI,
      client: { public: publicClient },
    });

    const poolLiquidity = await poolContract.read.liquidity();
    const poolFee = await poolContract.read.fee();
    const tickSpacing = await poolContract.read.tickSpacing();

    const [
      sqrtRatioX96,
      currentTick,
    ] = await poolContract.read.slot0();

    const pool = new Pool(
      token0, token1, poolFee, sqrtRatioX96, poolLiquidity, currentTick,
    );

    let lowerTick: number, upperTick: number;

    if (!lpPair) {
      [lowerTick, upperTick] = this.calculateTicks(currentTick, tickSpacing, 0.01);
    } else {
      lowerTick = lpPair.tickerLower;
      upperTick = lpPair.tickerUpper;
    }

    const position = Position.fromAmounts({
      pool,
      tickLower: lowerTick,
      tickUpper: upperTick,
      amount0: parseUnits(tokensInfo[token0.symbol].amount, token0.decimals),
      amount1: parseUnits(tokensInfo[token1.symbol].amount, token1.decimals),
      useFullPrecision: true,
    })

    const deadline = Math.floor(Date.now() / 1000) + 60 * 30;

    const { calldata, value } = NonfungiblePositionManager.addCallParameters(
      position,
      {
        recipient: walletClient.account.address,
        deadline: deadline,
        slippageTolerance: new Percent(20, 100),
        createPool: false,
      }
    );

    try {
      const tx = await walletClient.sendTransaction({
        data: calldata,
        value: hexToBigInt(value),
        to: this.nftPositionManager.address,
        account: walletClient.account,
      });

      const res = new AddLiquidityResponse();

      res.setTxHash(tx);

      return callback(null, res);
    } catch (err) {
      console.error(err);
      return callback({
        code: status.INTERNAL,
        message: 'Internal server error',
      }, null);
    }
  }

  private calculateTicks(currentTick: number, tickSpacing: number, rangePercentage: number): [number, number] {
    // TODO: Improve this in case i want to use other pools in the future
    if (rangePercentage <= 0) {
      throw new Error('rangePercentage must be a positive number.');
    }

    const rangeInTicks = Math.round((Math.abs(currentTick) * rangePercentage));

    let lowerTick = Math.floor((currentTick - rangeInTicks) / tickSpacing) * tickSpacing;
    let upperTick = Math.ceil((currentTick + rangeInTicks) / tickSpacing) * tickSpacing;

    if (lowerTick > upperTick) {
      [lowerTick, upperTick] = [upperTick, lowerTick];
    }

    if (lowerTick === upperTick) {
      lowerTick = lowerTick - tickSpacing;
      upperTick = upperTick + tickSpacing;
    }

    return [lowerTick, upperTick];
  }
}
