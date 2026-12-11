import Image from 'next/image'

import { IconProps } from '../types/Icon.interface'

export const RabbyIcon = (props: IconProps) => {
    const { size = 24 } = props
    return <Image alt='rabby-wallet-icon' height={size} loading='lazy' src={'/wallet-icon/rabby-wallet.png'} width={size} />
}

export default RabbyIcon
