// GENERATED CODE -- DO NOT EDIT!

'use strict';
var grpc = require('@grpc/grpc-js');
var proto_pancake_swap_pb = require('../proto/pancake_swap_pb.js');

function serialize_AddLiquidityRequest(arg) {
  if (!(arg instanceof proto_pancake_swap_pb.AddLiquidityRequest)) {
    throw new Error('Expected argument of type AddLiquidityRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_AddLiquidityRequest(buffer_arg) {
  return proto_pancake_swap_pb.AddLiquidityRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_AddLiquidityResponse(arg) {
  if (!(arg instanceof proto_pancake_swap_pb.AddLiquidityResponse)) {
    throw new Error('Expected argument of type AddLiquidityResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_AddLiquidityResponse(buffer_arg) {
  return proto_pancake_swap_pb.AddLiquidityResponse.deserializeBinary(new Uint8Array(buffer_arg));
}


var PancakeSwapService = exports.PancakeSwapService = {
  addLiquidity: {
    path: '/PancakeSwap/AddLiquidity',
    requestStream: false,
    responseStream: false,
    requestType: proto_pancake_swap_pb.AddLiquidityRequest,
    responseType: proto_pancake_swap_pb.AddLiquidityResponse,
    requestSerialize: serialize_AddLiquidityRequest,
    requestDeserialize: deserialize_AddLiquidityRequest,
    responseSerialize: serialize_AddLiquidityResponse,
    responseDeserialize: deserialize_AddLiquidityResponse,
  },
};

exports.PancakeSwapClient = grpc.makeGenericClientConstructor(PancakeSwapService);
