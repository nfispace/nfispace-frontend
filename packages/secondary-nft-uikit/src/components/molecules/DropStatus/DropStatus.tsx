import { LiveSign } from '../../atoms/LiveSign'

export interface IDropStatusProps {
    wordings: {
        mintingNow: string
        mintEnded: string
        upcoming: string
    }
    dropStatus: 'MINTING_NOW' | 'MINT_ENDED' | 'UPCOMING' | 'SOLD_OUT'
}

const DropStatus = (props: IDropStatusProps) => {
    const { wordings, dropStatus } = props

    return (
        <div className='flex w-fit flex-row items-center gap-1 rounded-3xl bg-[#FFFFFF14] p-2 mobile:hidden'>
            {dropStatus === 'MINTING_NOW' && (
                <>
                    <LiveSign size={12} type='live-now' />
                    <p className='typo-body3-med text-colors-text-secondary'>{wordings?.mintingNow}</p>
                </>
            )}
            {(dropStatus === 'MINT_ENDED' || dropStatus === 'SOLD_OUT') && (
                <>
                    <LiveSign size={8} type='mint-end' />
                    <p className='typo-body3-med text-colors-text-disable'>{wordings?.mintEnded}</p>
                </>
            )}
            {dropStatus === 'UPCOMING' && (
                <>
                    <LiveSign size={8} type='upcoming' />
                    <p className='typo-body3-med text-colors-text-secondary'>{wordings?.upcoming}</p>
                </>
            )}
        </div>
    )
}

export default DropStatus
