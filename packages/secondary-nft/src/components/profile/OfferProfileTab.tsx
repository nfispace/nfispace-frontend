import dynamic from 'next/dynamic'

import OfferFlowModals from '@components/profile/offer/OfferFlowModals'
import OfferTable from '@components/profile/offer/OfferTable'
import useOfferActions from '@hooks/profile/useOfferActions'
import useProfileOffers from '@hooks/profile/useProfileOffers'
import { LoginTypeEnum } from '@utils/get-login-info'

const ButtonGroup = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/ButtonGroup/ButtonGroup'))

export interface IOfferProfileTabProps {
    loginType?: LoginTypeEnum
    page?: number
    address: string
    type?: string
}

const OfferProfileTab = (props: IOfferProfileTabProps) => {
    const { page } = props
    const { offerTabs, filter, myOffers, receivedOffers, changeTab, changePage } = useProfileOffers(props)
    const actions = useOfferActions()

    const isMyOffers = filter?.type === 'nft'
    const activeList = isMyOffers ? myOffers : receivedOffers

    return (
        <>
            <div className='flex w-full flex-col items-start justify-center gap-6'>
                <ButtonGroup activeTab={filter.type} onChange={changeTab} tabs={offerTabs} />
                <div className='flex w-full'>
                    <div className='no-scrollbar rounded-radius-2xl p-spacing-3xl bg-colors-background-primary border-colors-border-primary relative w-full border'>
                        <OfferTable
                            currentPage={page}
                            isMyOffers={isMyOffers}
                            loading={activeList.isLoading}
                            myOffers={myOffers.data?.offers}
                            onAccept={actions.openAccept}
                            onCancel={actions.openCancel}
                            onPaginate={changePage}
                            receivedOffers={receivedOffers.data?.offers}
                            totalData={activeList.data?.pagination?.total}
                        />
                    </div>
                </div>
            </div>
            <OfferFlowModals
                actions={actions}
                onAcceptDone={() => receivedOffers.mutate()}
                onCancelDone={() => myOffers.mutate()}
            />
        </>
    )
}

export default OfferProfileTab
