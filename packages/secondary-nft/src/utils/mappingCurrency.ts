import camelCase from 'lodash/camelCase'

import { NATIVE_SYMBOL, WRAPPED_NATIVE_SYMBOL } from '@constants/chain'

/** Native-priced and wrapped-priced listings settle in the wrapped token. */
export const mappingCurrency = (currency: string) => {
    switch (camelCase(currency).toLowerCase()) {
        case NATIVE_SYMBOL.toLowerCase():
        case WRAPPED_NATIVE_SYMBOL.toLowerCase():
            return WRAPPED_NATIVE_SYMBOL
        case 'usd':
            return 'USD'
        default:
            return currency?.toUpperCase()
    }
}
