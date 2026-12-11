import { sanitizeHtml } from '../../../helpers/sanitizeHtml'

export interface IDescriptionProps {
    title: string
    descriptions: string[]
    height?: string
    width?: string
}

const Description = (props: IDescriptionProps) => {
    const { descriptions, title, height, width } = props
    return (
        <div
            className={`${height ? height : `h-full`} ${
                width ? width : `w-full`
            } flex flex-col gap-spacing-xl mobile:gap-spacing-md `}
        >
            <p className='typo-h3-med text-[#858584] mobile:typo-h4-med'>{title}</p>
            {descriptions &&
                descriptions?.map((description, index) => {
                    return (
                        <div
                            className='typo-body3-reg text-[#E3E3E0] mobile:typo-small-reg desktop:typo-body2-reg'
                            dangerouslySetInnerHTML={{ __html: sanitizeHtml(description) }}
                            key={`description-` + index}
                        />
                    )
                })}
        </div>
    )
}

export default Description
