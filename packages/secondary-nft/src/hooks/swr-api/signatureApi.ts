import useSWRMutation from 'swr/mutation'

import {
    SignatureApiAPIGetMultipleListingSignatureResponse,
    SignatureApiAPIGetSignatureResponse
} from '@services/secondary/data-contracts'
import { api } from '@lib/api'

interface IGetSignaturePayload {
    listing_id?: string
    offer_id?: string
}

interface IGetSignatureListPayload {
    listing_id?: string[]
}

/** The market's signature for one listing or offer, fetched right before the wallet call. */
export const useGetSignature = () => {
    const {
        data: signatureData,
        trigger: signatureTrigger,
        isMutating: signatureMutating,
        error: signatureError
    } = useSWRMutation('/signature', (path: string, { arg }: { arg: IGetSignaturePayload }) =>
        api.get<SignatureApiAPIGetSignatureResponse>(path, { query: arg, auth: false, apiKey: true })
    )

    return { signatureData, signatureTrigger, signatureMutating, signatureError }
}

/** Signatures for several listings at once (cart checkout). Ids go comma-joined in one param. */
export const useGetSignatureList = () => {
    const {
        data: signaturesData,
        trigger: signaturesTrigger,
        isMutating: signaturesMutating,
        error: signaturesError
    } = useSWRMutation('/signature/list', (path: string, { arg }: { arg: IGetSignatureListPayload }) =>
        api.get<SignatureApiAPIGetMultipleListingSignatureResponse>(path, {
            query: { listing_id: arg.listing_id?.join(',') },
            auth: false,
            apiKey: true
        })
    )

    return { signaturesData, signaturesTrigger, signaturesMutating, signaturesError }
}
