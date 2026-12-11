import dynamic from 'next/dynamic'

const Accordion = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Accordion/Accordion'))

export const FilterDivider = () => <div className='bg-colors-border-primary my-4 h-[1px] w-full'></div>

/** Always-open accordion used for each sidebar section. */
const FilterAccordion = ({ label, children }: { label?: string; children: JSX.Element }) => (
    <Accordion isBorder={false} isShow label={String(label)} labelClass='typo-body2-semi text-colors-text-primary'>
        {children}
    </Accordion>
)

export default FilterAccordion
