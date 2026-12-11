import { useContext } from 'react'

import { CartContext } from '@providers/CartProvider'

export const useCartContext = () => {
    const context = useContext(CartContext)

    if (!context) {
        throw new Error('useCart must be used within CartProvider')
    }

    return context
}
