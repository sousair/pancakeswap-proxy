// GENERATED CODE -- DO NOT EDIT!

// package: 
// file: proto/pancake_swap.proto

import * as proto_pancake_swap_pb from "../proto/pancake_swap_pb";
import * as grpc from "@grpc/grpc-js";

interface IPancakeSwapService extends grpc.ServiceDefinition<grpc.UntypedServiceImplementation> {
  addLiquidity: grpc.MethodDefinition<proto_pancake_swap_pb.AddLiquidityRequest, proto_pancake_swap_pb.AddLiquidityResponse>;
}

export const PancakeSwapService: IPancakeSwapService;

export interface IPancakeSwapServer extends grpc.UntypedServiceImplementation {
  addLiquidity: grpc.handleUnaryCall<proto_pancake_swap_pb.AddLiquidityRequest, proto_pancake_swap_pb.AddLiquidityResponse>;
}

export class PancakeSwapClient extends grpc.Client {
  constructor(address: string, credentials: grpc.ChannelCredentials, options?: object);
  addLiquidity(argument: proto_pancake_swap_pb.AddLiquidityRequest, callback: grpc.requestCallback<proto_pancake_swap_pb.AddLiquidityResponse>): grpc.ClientUnaryCall;
  addLiquidity(argument: proto_pancake_swap_pb.AddLiquidityRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<proto_pancake_swap_pb.AddLiquidityResponse>): grpc.ClientUnaryCall;
  addLiquidity(argument: proto_pancake_swap_pb.AddLiquidityRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<proto_pancake_swap_pb.AddLiquidityResponse>): grpc.ClientUnaryCall;
}
