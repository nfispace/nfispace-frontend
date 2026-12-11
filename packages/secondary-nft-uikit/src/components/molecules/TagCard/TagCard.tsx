import { CardIcon } from '../../atoms/Icons/CardIcon'
import { StoreIcon } from '../../atoms/Icons/StoreIcon'

export enum ITagCardType {
    EDITION = 'EDITION',
    SUPPLY = 'SUPPLY',
    PRIMARY = 'PRIMARY',
}

export interface ITagCard {
    text?: number | string
    type: ITagCardType
}

export const TagCard = (props: ITagCard) => {
    const { text, type = false } = props
    return (
        <div
            className={`z-10 flex items-center justify-center gap-spacing-xs ${
                type === ITagCardType.PRIMARY
                    ? 'flex h-6 w-6 items-center justify-center rounded-full'
                    : 'rounded-radius-xs px-spacing-md py-spacing-xs'
            } max-w-[120px] border border-[#FFFFFF1A] bg-[#16161A52] text-[#FFFFFF] backdrop-blur-[5px] mobile:max-w-[80px]`}
        >
            {type === ITagCardType.PRIMARY && <StoreIcon color='#ffffff' size={14} />}
            {type === ITagCardType.EDITION && <p className='typo-small-reg truncate'>#{text}</p>}
            {type === ITagCardType.SUPPLY && (
                <>
                    <CardIcon color='#ffffff' size={12} />
                    <p className={`typo-small-reg truncate`}>{text}</p>
                </>
            )}
        </div>
    )
}

export default TagCard
