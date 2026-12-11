import type { ContractTransaction, PayableOverrides , Contract } from 'ethers'

export interface IFailedNfts {
    tokenId: string
    collectionAddress: string
}

export interface ISpaceportGatewayContract extends Contract {
    trade721(item: IGatewayTradeItem, overrides?: PayableOverrides): Promise<ContractTransaction>
    trade1155(item: IGatewayTradeItem, overrides?: PayableOverrides): Promise<ContractTransaction>
    batchTrade(items: IGatewayTradeItem[], overrides?: PayableOverrides): Promise<ContractTransaction>
}

export interface IGatewayTradeItem {
    marketplace: string
    message: {
        owner: string
        nftType: string
        nftTokenAddress: string
        nftTokenId: string
        amount: string
        kap20TokenAddress: string
        price: string
        startTime: string
        endTime: string
    }
    signature: string
    buyAmount: string
    payNative: boolean
}
