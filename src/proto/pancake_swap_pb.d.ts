// package: 
// file: proto/pancake_swap.proto

import * as jspb from "google-protobuf";

export class AddLiquidityRequest extends jspb.Message {
  getToken0(): string;
  setToken0(value: string): void;

  getToken1(): string;
  setToken1(value: string): void;

  getAmount0(): string;
  setAmount0(value: string): void;

  getAmount1(): string;
  setAmount1(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AddLiquidityRequest.AsObject;
  static toObject(includeInstance: boolean, msg: AddLiquidityRequest): AddLiquidityRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AddLiquidityRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AddLiquidityRequest;
  static deserializeBinaryFromReader(message: AddLiquidityRequest, reader: jspb.BinaryReader): AddLiquidityRequest;
}

export namespace AddLiquidityRequest {
  export type AsObject = {
    token0: string,
    token1: string,
    amount0: string,
    amount1: string,
  }
}

export class AddLiquidityResponse extends jspb.Message {
  getMetadata(): Uint8Array | string;
  getMetadata_asU8(): Uint8Array;
  getMetadata_asB64(): string;
  setMetadata(value: Uint8Array | string): void;

  getTxHash(): string;
  setTxHash(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AddLiquidityResponse.AsObject;
  static toObject(includeInstance: boolean, msg: AddLiquidityResponse): AddLiquidityResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AddLiquidityResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AddLiquidityResponse;
  static deserializeBinaryFromReader(message: AddLiquidityResponse, reader: jspb.BinaryReader): AddLiquidityResponse;
}

export namespace AddLiquidityResponse {
  export type AsObject = {
    metadata: Uint8Array | string,
    txHash: string,
  }
}

