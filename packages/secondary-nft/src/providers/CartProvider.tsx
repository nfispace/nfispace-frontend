import { createContext } from 'react'

import useCart from '@hooks/useCart'

export const CartContext = createContext<ReturnType<typeof useCart>>(null)

const CartProvider = ({ children }: { children: JSX.Element[] }) => {
    const cartVal = useCart()

    return <CartContext.Provider value={cartVal}>{children}</CartContext.Provider>
}

export default CartProvider
