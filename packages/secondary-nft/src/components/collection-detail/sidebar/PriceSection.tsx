import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import { type IDropdownItem } from '@marketplace/secondary-nft-uikit/src/components/molecules/Dropdown/Dropdown'

import { type IPrice } from '../types'
import FilterAccordion, { FilterDivider } from './FilterAccordion'

const Dropdown = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Dropdown/Dropdown'), {
    ssr: false
})

const INPUT_CLASS =
    'focus:border-colors-border-brand-solid focus:shadow-focus-ring-ring-brand placeholder:text-colors-text-secondary text-colors-text-secondary bg-colors-background-primary border-colors-border-primary w-full rounded-md border px-2 py-1 outline-none'

interface IPriceSection {
    label?: string
    toLabel?: string
    currencyOptions?: IDropdownItem[]
    selectedCurrency?: string
    onChangeCurrency?: (option: IDropdownItem) => void
    price?: IPrice
    onChangePrice: (value: string, type: 'min' | 'max') => void
}

/** Currency dropdown plus min/max price inputs. */
const PriceSection = ({
    label,
    toLabel,
    currencyOptions,
    selectedCurrency,
    onChangeCurrency,
    price,
    onChangePrice
}: IPriceSection) => {
    const { t } = useTranslation()

    return (
        <div className='w-full'>
            <FilterAccordion label={label}>
                <div className='flex flex-col items-start justify-start'>
                    <div className='mb-4 flex w-full items-center justify-start'>
                        <Dropdown
                            arrowSize={13}
                            arrowType='chevron'
                            defaultValue={currencyOptions?.find((option) => option?.name === selectedCurrency)}
                            heightClass='h-[36px] rounded-radius-md py-[10px]'
                            iconColor='var(--colors-text-primary)'
                            onChange={onChangeCurrency}
                            optionContainerClassName='!py-[16px] bg-colors-background-tertiary gap-[16px]'
                            optionSubContainerClassName='!px-[16px] !py-0 h-auto'
                            optionValueContainerClassName='bg-colors-background-tertiary py-[0px]'
                            options={currencyOptions}
                            placeHolder='Currency'
                            valueTextClassName='typo-body3-reg overflow-hidden'
                            widthClass='w-full'
                        />
                    </div>
                    <div className='flex w-full items-center justify-start gap-2'>
                        <input
                            className={INPUT_CLASS}
                            onChange={(e) => onChangePrice(e.target.value, 'min')}
                            placeholder={t('secondary:FILTER_MIN')}
                            value={price?.min}
                        />
                        <p className='typo-body3-reg text-colors-text-secondary'>{toLabel}</p>
                        <input
                            className={INPUT_CLASS}
                            onChange={(e) => onChangePrice(e.target.value, 'max')}
                            placeholder={t('secondary:FILTER_MAX')}
                            value={price?.max}
                        />
                    </div>
                </div>
            </FilterAccordion>
            <FilterDivider />
        </div>
    )
}

export default PriceSection
