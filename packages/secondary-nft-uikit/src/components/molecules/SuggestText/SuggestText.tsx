import { useEffect, useState } from 'react'

import { TooltipIcon } from '../../atoms/Icons/TooltipIcon'

export interface ISuggestTextProps {
    type: ISuggestType
    listText: string[]
}

export enum ISuggestType {
    Warning = 'warning',
    Error = 'error',
    Success = 'success',
}

const SuggestText = (props: ISuggestTextProps) => {
    const { type, listText } = props
    const [textSuggest, setTextSuggest] = useState<JSX.Element>()

    useEffect(() => {
        if (type) {
            switch (type) {
                case ISuggestType.Success:
                    setTextSuggest(
                        <div
                            className='flex w-full flex-col gap-spacing-md rounded-radius-md border border-success-300 bg-colors-background-success-primary p-4 text-colors-text-success'
                            data-testid='suggest-success'
                        >
                            {listText?.map((e, i) => (
                                <p
                                    className='flex items-start justify-start gap-1 break-words text-sm font-normal'
                                    key={`suggest-${i}`}
                                >
                                    <span>
                                        <TooltipIcon color='#1c9d51' data-testid='tooltip-icon' size={20} />
                                    </span>
                                    {e}
                                </p>
                            ))}
                        </div>,
                    )
                    break
                case ISuggestType.Warning:
                    setTextSuggest(
                        <div
                            className='flex w-full flex-col gap-spacing-md rounded-radius-md border border-warning-300 bg-colors-background-warning-primary p-4 text-colors-text-warning'
                            data-testid='suggest-warning'
                        >
                            {listText?.map((e, i) => (
                                <p
                                    className='flex items-start justify-start gap-1 break-words text-sm font-normal'
                                    key={`suggest-${i}`}
                                >
                                    <span>
                                        <TooltipIcon color='#EAB308' data-testid='tooltip-icon' size={20} />
                                    </span>
                                    {e}
                                </p>
                            ))}
                        </div>,
                    )
                    break
                default:
                    setTextSuggest(
                        <div
                            className='colors-border-error-300 flex w-full flex-col gap-spacing-md rounded-radius-md border bg-colors-background-error-primary p-4 text-colors-text-error'
                            data-testid='suggest-error'
                        >
                            {listText?.map((e, i) => (
                                <p
                                    className='flex items-start justify-start gap-1 break-words text-sm font-normal'
                                    key={`suggest-${i}`}
                                >
                                    <span>
                                        <TooltipIcon color='#dc2626' data-testid='tooltip-icon' size={20} />
                                    </span>
                                    {e}
                                </p>
                            ))}
                        </div>,
                    )
                    break
            }
        }
    }, [type])

    return textSuggest ?? null
}

export default SuggestText
