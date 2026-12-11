import { useEffect, useState } from 'react'

import { CartActiveIcon } from '../../atoms/Icons/CartActiveIcon'
import { CartIcon } from '../../atoms/Icons/CartIcon'

export interface ICartsProps {
    numberActive: number
    onClick: () => void
}

const Carts = (props: ICartsProps) => {
    const { numberActive, onClick } = props

    const [numberShow, setNumberShow] = useState(0)
    useEffect(() => {
        if (numberActive !== undefined) {
            setNumberShow(numberActive)
        }
    }, [numberActive])

    return numberShow <= 0 ? (
        <>
            <div className='cursor-pointer desktop:hidden' onClick={onClick}>
                <CartIcon size={40} />
            </div>
            <div className='cursor-pointer mobile:hidden tablet:hidden' onClick={onClick}>
                <CartIcon height={24} width={24} />
            </div>
        </>
    ) : (
        <div className='relative h-max w-max cursor-pointer' onClick={onClick}>
            <CartActiveIcon size={44} />
            <div className='absolute right-[8px] top-[6px] flex h-[14px] w-[14px] items-center justify-center text-[6.5px] text-colors-text-white'>
                {numberActive}
            </div>
        </div>
    )
}

export default Carts
