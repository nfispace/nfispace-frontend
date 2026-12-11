import dynamic from 'next/dynamic'

import { IDescriptionProps } from '@marketplace/secondary-nft-uikit/src/components/molecules/Description/Description'

const Description = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Description/Description'), {
    ssr: false
})

// Example using on page
{
    /* <div className='largeDesktop:h-[678px] flex h-[528px] w-full flex-row items-center justify-between'>
<DescriptionSection />
<GridImage detail={'XRB Spiritual is an exclusive NFT collection featuring 3,333 uniquely designed'} />
</div> */
}

const DescriptionSection = (props: IDescriptionProps) => {
    return (
        <div className='fhdDesktop:max-w-[904px] relative w-full max-w-[674px]'>
            <div className='mobile:hidden tablet:hidden absolute -left-[40px] -top-[85px] z-0 w-[549px] bg-[radial-gradient(50%_50%_at_50%_50%,_rgba(49,49,49,0.5)_0%,_rgba(12,14,12,0.5)_100%)] blur-sm'></div>
            <div className='mobile:relative tablet:relative z-10 flex w-full'>
                <Description descriptions={props?.descriptions} title={props?.title} width={props?.width} />
            </div>
        </div>
    )
}

export default DescriptionSection
