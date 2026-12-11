import type { NftDropServiceNftDropResponse, NftDropServicePriceCurrency } from './data-contracts'

/** Types derived from the API contracts in ./data-contracts.ts. */

/** A drop event as the collection page normalises it: every round has explicit limit and end-time flags. */
export type TFormattedNftDropServiceNftDropResponse = Omit<NftDropServiceNftDropResponse, 'drop_event_round'> & {
    drop_event_round: Array<{
        end_time?: number | null
        is_public_round?: boolean
        limit?: number
        minting_price?: NftDropServicePriceCurrency
        round_id?: string
        round_name?: string
        start_time?: number
        is_limit?: boolean
        has_end_time?: boolean
    }>
}
