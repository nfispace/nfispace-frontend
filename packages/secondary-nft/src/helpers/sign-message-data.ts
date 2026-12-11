import { domain, messageType } from '@constants/domain-data'
import { env } from '@lib/env'

export interface ISignMessageProps {
    signMessageType: 'offer' | 'listing'
    acceptAmount?: string
    owner: string
    nftType: string
    nftTokenAddress: string
    nftTokenId: string
    amount: string
    kap20TokenAddress: string
    price: string
    startTime: string
    endTime: string
    isV2?: boolean
}

export const getSignMessageData = async (messageData: ISignMessageProps) => {
    const { getAddress } = await import('@ethersproject/address')
    const { parseEther, formatUnits } = await import('@ethersproject/units')
    let domainData
    let data

    const message = {
        owner: getAddress(messageData?.owner),
        nftType: messageData?.nftType, // 721 => 0 , 1155 => 1
        nftTokenAddress: getAddress(messageData?.nftTokenAddress),
        nftTokenId: messageData?.nftTokenId,
        amount: messageData?.amount,
        kap20TokenAddress: getAddress(messageData?.kap20TokenAddress), // wrapped native token address
        price: formatUnits(parseEther(messageData?.price), 0),
        startTime: messageData?.startTime,
        endTime: messageData?.endTime
    }

    switch (messageData.signMessageType) {
        case 'offer':
            // SpaceportOfferV2's EIP-712 domain name/version are literal
            // constants baked into the contract bytecode ("SpaceportOfferV2"/
            // "2.0.0"), not configurable -- must match exactly or the signed
            // digest silently diverges from what the contract verifies on
            // accept.
            domainData = {
                name: messageData?.isV2
                    ? 'SpaceportOfferV2'
                    : env.SIGN_MESSAGE_OFFER_NAME,
                version: messageData?.isV2 ? '2.0.0' : '1.0.0',
                chainId: env.CHAIN_ID,
                verifyingContract: messageData?.isV2
                    ? env.NFT_OFFER_CONTRACT_V2
                    : env.NFT_OFFER_CONTRACT,
                salt: env.NFT_OFFER_SALT
            }

            data = {
                types: {
                    EIP712Domain: domain,
                    OfferMessage: messageType
                },
                domain: domainData,
                primaryType: 'OfferMessage',
                message: message
            }

            return data
        case 'listing':
            // SpaceportV2's EIP-712 domain name/version are literal constants
            // baked into the contract bytecode ("SpaceportV2"/"2.0.0"), not
            // configurable -- must match exactly or the signed digest silently
            // diverges from what the contract verifies on trade.
            domainData = {
                name: messageData?.isV2
                    ? 'SpaceportV2'
                    : env.SIGN_MESSAGE_MARKET_NAME,
                version: messageData?.isV2 ? '2.0.0' : '1.0.0',
                chainId: env.CHAIN_ID,
                verifyingContract: messageData?.isV2
                    ? env.NFT_SECONDARY_MARKET_V2_CONTRACT
                    : env.NFT_SECONDARY_MARKET_CONTRACT,
                salt: env.NFT_OFFER_SALT
            }
            data = {
                types: {
                    EIP712Domain: domain,
                    ListTradeMessage: messageType
                },
                domain: domainData,
                primaryType: 'ListTradeMessage',
                message: message
            }

            return data

        default:
            break
    }
}
