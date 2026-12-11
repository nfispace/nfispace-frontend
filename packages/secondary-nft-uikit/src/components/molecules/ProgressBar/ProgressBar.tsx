import React, { FC, useMemo } from 'react'

import { type IDropStatusProps } from '../DropStatus'

export interface IProgressBar {
    minted: number
    total: number
    wordings?: {
        of: string
        minted: string
        mintEnded: string
        itemMinted: string
        availableItem: string
    }
    dropStatus: IDropStatusProps['dropStatus']
}

const ProgressBar: FC<IProgressBar> = (props: IProgressBar) => {
    const { minted, total, wordings, dropStatus } = props

    const progress = useMemo(() => Math.round((minted / total) * 100), [minted, total])

    const Bar = ({ progress }: { progress: number }) => {
        return (
            <div className='h-2 w-full rounded-lg bg-colors-background-secondary'>
                <div
                    className='h-full rounded-full'
                    style={{
                        width: `${progress}%`,
                        background: 'linear-gradient(135deg, #00B359 0%, #1596E4 100%)',
                    }}
                />
            </div>
        )
    }

    return (
        <div className='flex w-full flex-col items-start justify-center gap-2 mobile:mb-[-24px] mobile:py-[10px] tablet:px-[16px] tablet:py-[10px]'>
            <div className='typo-body2-med text-white mobile:typo-body3-med tablet:typo-body3-med'>
                {dropStatus === 'MINTING_NOW' && `${minted} ${wordings?.of} ${total} ${wordings?.minted}`}
                {dropStatus === 'MINT_ENDED' && `${wordings?.mintEnded} ${minted} ${wordings?.of} ${total}`}
                {dropStatus === 'SOLD_OUT' && `${wordings?.itemMinted} ${minted}`}
                {dropStatus === 'UPCOMING' && `${wordings?.availableItem} ${total}`}
            </div>
            <Bar progress={progress || 0} />
        </div>
    )
}

export default React.memo(ProgressBar)
