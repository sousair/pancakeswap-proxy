import "reflect-metadata";
import "dotenv/config";

import { DataSource } from "typeorm";
import { Server, ServerCredentials } from "@grpc/grpc-js";
import { PancakeSwapService } from "./proto/pancake_swap_grpc_pb";
import {
  PancakeSwapService as PancakeSwapServiceImpl
} from "./services/PancakeSwapService";
import { Config } from "@shared/";
import { LiquidityPoolPair, Token } from "@entities/";

async function main() {
  const dataSource = await (
    new DataSource({
      type: "mysql",
      database: Config.requireEnv<string>("DB_NAME"),
      username: Config.requireEnv<string>("DB_USER"),
      password: Config.requireEnv<string>("DB_PASS"),
      host: Config.requireEnv<string>("DB_HOST"),
      port: Config.requireEnv<number>("DB_PORT"),
      migrations: [__dirname + "/migrations/*.{js,ts}"],
      entities: [Token, LiquidityPoolPair],
      logging: true,
      migrationsRun: Config.requireEnv<boolean>("DB_MIGRATIONS_RUN") || Config.isDev(),
    })
  ).initialize();

  const tokenRepository = dataSource.getRepository(Token);
  const lpPairRepository = dataSource.getRepository(LiquidityPoolPair);

  const pancakeSwapService = new PancakeSwapServiceImpl(
    tokenRepository,
    lpPairRepository,
  );

  const server = new Server();

  server.addService(
    PancakeSwapService,
    pancakeSwapService as any,
  );

  server.bindAsync(
    "0.0.0.0:50051",
    ServerCredentials.createInsecure(),
    (err, port) => {
      if (err) {
        console.error(err);
        return;
      }
      console.log(`Server listening on ${port}`);
    }
  );
}

main();

