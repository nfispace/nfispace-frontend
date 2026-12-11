import { faMinus, faPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export interface ISweepInput {
    currentValue: number
    maxValue: number
    enabled: boolean
    onIncreaseNumber: () => void
    onDecreaseNumber: () => void
    onProgressChange: (value: number) => void
}

export const SweepInput = (props: ISweepInput) => {
    const { currentValue, maxValue, enabled, onIncreaseNumber, onDecreaseNumber, onProgressChange } = props

    return (
        <div className='flex h-6 w-max gap-spacing-2xl'>
            <button
                className={`h-6 w-3.5`}
                data-input-counter-decrement='sweep-input'
                disabled={!enabled}
                id='decrement-button'
                onClick={() => onDecreaseNumber()}
                type='button'
            >
                <FontAwesomeIcon
                    className={`w-[14px] ${
                        !enabled || currentValue === 0 ? `text-colors-foreground-disabled` : `text-colors-text-primary`
                    }`}
                    fontWeight={900}
                    icon={faMinus}
                />
            </button>
            <input
                className={`${
                    enabled ? (currentValue > 0 ? `text-colors-text-primary` : `text-colors-text-secondary`) : `text-[#535352]`
                }  typo-body3-reg w-5 bg-inherit text-center desktop:typo-body2-reg`}
                onChange={(e) => {
                    let newValue = Number(e?.target?.value)
                    // Regex for matching positive integers and zero
                    const regex = /^\d*$/
                    if (newValue >= maxValue) {
                        newValue = maxValue
                    }
                    if ((newValue >= 0 || newValue <= maxValue) && regex.test(newValue.toString())) onProgressChange(newValue)
                }}
                type='text'
                value={currentValue}
            ></input>
            <button
                className={`h-6 w-3.5`}
                data-input-counter-increment='sweep-input'
                disabled={!enabled}
                id='increment-button'
                onClick={() => onIncreaseNumber()}
                type='button'
            >
                <FontAwesomeIcon
                    className={`w-[14px] ${
                        !enabled || currentValue === maxValue ? `text-colors-foreground-disabled` : `text-colors-text-primary`
                    }`}
                    fontWeight={900}
                    icon={faPlus}
                />
            </button>
        </div>
    )
}

export default SweepInput
