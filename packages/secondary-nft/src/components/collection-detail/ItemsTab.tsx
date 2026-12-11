import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'

import {
    type CollectionServiceCollection,
    type CurrencyApiResponseCurrency
} from '@services/secondary/data-contracts'
import { ITEMS_PAGE_SIZE } from '@hooks/collection-detail/collectionItemsFilter.utils'
import { useBuyerBalances } from '@hooks/collection-detail/useBuyerBalances'
import { useCollectionItemsFilterControls } from '@hooks/collection-detail/useCollectionItemsFilterControls'
import { useCollectionItemsQuery } from '@hooks/collection-detail/useCollectionItemsQuery'
import { useSweepFloorSelection } from '@hooks/collection-detail/useSweepFloorSelection'
import { type TUseCollectionDetailFlow, useBuyNft, useSweepFloor } from '@hooks/useCollectionDetailFlow'
import useScreenSizeTailwind from '@hooks/useScreenSizeTailwind'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'

import ItemsGrid from './items/ItemsGrid'
import CheckoutModal from './items/modals/CheckoutModal'
import CheckoutSuccessModal from './items/modals/CheckoutSuccessModal'
import FlowStatusModals from './items/modals/FlowStatusModals'
import SweepSummaryModal from './items/modals/SweepSummaryModal'

const SweepFloorFooter = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/SweepFloorFooter/SweepFloorFooter'),
    { ssr: false }
)
const SweepFloorSuccessModal = dynamic(
    () =>
        import('@marketplace/secondary-nft-uikit/src/components/organisms/SweepFloorSuccessModal/SweepFloorSuccessModal').then(
            (mod) => mod.SweepFloorSuccessModal
        ),
    { ssr: false }
)
const Pagination = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Pagination/Pagination'))
const CollectionFilter = dynamic(() => import('@components/collection-detail/CollectionFilter'))
const SidebarFilter = dynamic(() => import('@components/collection-detail/SidebarFilter'))

interface IItemsTab {
    metaData: CollectionServiceCollection
    currencyListData: CurrencyApiResponseCurrency[]
}

const ItemsTab = ({ metaData, currencyListData }: IItemsTab) => {
    const { t } = useTranslation()
    const router = useRouter()
    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const screenSize = useScreenSizeTailwind()
    const balances = useBuyerBalances(walletAddress)

    const [currentFlow, setCurrentFlow] = useState<TUseCollectionDetailFlow>(undefined)
    const [showFilter, setShowFilter] = useState<boolean>(false)

    const query = useCollectionItemsQuery(metaData?.address)
    const { filter, nftData, nftTrigger, countTrigger, currentPage } = query
    const isGridLoading = (!nftData && !query.nftError) || query.isLoading

    const sweep = useSweepFloorSelection({
        nfts: nftData?.nfts,
        currencyListData,
        walletAddress,
        filterCurrency: filter?.currency
    })
    const { sweepNfts, sweepAmount, sweepCurrency, resetSweepFloorFooter } = sweep

    const buy = useBuyNft({ currentFlow, setCurrentFlow, currencyListData, nftTrigger, countTrigger, resetSweepFloorFooter })
    const { flowBuy } = buy
    const sweepFlow = useSweepFloor({ currentFlow, setCurrentFlow, nftTrigger, countTrigger, resetSweepFloorFooter })
    const { flowSweepFloor } = sweepFlow

    const controls = useCollectionItemsFilterControls({
        initialFilter: query.initialFilter,
        defaultFilter: query.defaultFilter,
        filter,
        changeFilter: query.changeFilter,
        screenSize,
        onFiltersApplied: () => sweep.setSweepAmount(0)
    })
    const { attributes } = controls

    const isFlowModal = (flow: { process?: string; isVisibleModal?: boolean }, process: string) =>
        flow?.process === process && flow?.isVisibleModal

    return (
        <>
            <div
                className='mobile:mb-[124px] mb-[72px] flex w-full flex-col items-center justify-center'
                ref={sweep.nftListTopRef}
            >
                <CollectionFilter
                    active={showFilter}
                    defaultFilter={query.defaultFilter}
                    defaultSearchText={query.initialFilter?.name}
                    filter={filter}
                    filterCount={controls.appliedFilterCount}
                    filterList={controls.appliedFilterList}
                    itemLength={query.total}
                    onChangeDropdown={controls.handleChangeSortDropdown}
                    onClearFilter={controls.handleClearFilter}
                    onClickFilter={() => setShowFilter(!showFilter)}
                    onRemoveFilter={controls.handleRemoveFilter}
                    onSearch={controls.handleSearch}
                    wordings={{ clearAll: t('secondary:COMMON_CLEAR_ALL') }}
                />
                <div className='gap-spacing-xl mobile:grid-cols-2 tablet:grid-cols-4 grid w-full grid-cols-5 py-6'>
                    <div className={showFilter ? 'col-span-1' : 'hidden'}>
                        {showFilter && (
                            <SidebarFilter
                                activeStatus={controls.activeStatus}
                                allAttributes={attributes.allFilterAttributes}
                                currencyListData={currencyListData}
                                filterAttributes={attributes.filterAttributes}
                                filterList={controls.filterList}
                                isItemsTab={true}
                                key='collection-side-bar-filter'
                                loading={query.isLoading}
                                onActiveStatus={controls.setActiveStatus}
                                onApply={controls.handleApply}
                                onChange={(list) => controls.setFilterList(list)}
                                onChangeDropdown={controls.handleChangeCurrency}
                                onChangeSort={controls.handleChangeSort}
                                onCheckList={(list, allList) => {
                                    attributes.setFilterAttributes(list)
                                    attributes.setAllFilterAttributes(allList)
                                }}
                                onClearFilter={controls.handleClearFilter}
                                onCloseFilter={() => setShowFilter(false)}
                                onPriceChange={(price) => controls.setPrice((p) => ({ ...p, ...price }))}
                                price={controls.price}
                                screenSize={screenSize}
                                searchTexts={attributes.searchTexts}
                                setAllFilterAttributes={attributes.setAllFilterAttributes}
                                setFilterAttributes={attributes.setFilterAttributes}
                                setSearchTexts={attributes.setSearchTexts}
                                sortItem={controls.sortList}
                                statusList={controls.statusList}
                                visible={showFilter}
                                wordings={{
                                    status: t('secondary:FILTER_STATUS'),
                                    price: t('secondary:FILTER_PRICE'),
                                    to: t('secondary:FILTER_TO'),
                                    attribute: t('secondary:FILTER_ATTRIBUTE'),
                                    clearAll: t('secondary:COMMON_CLEAR_ALL'),
                                    searchAttribute: t('secondary:SEARCH_PLACEHOLDER_ATTRIBUTE'),
                                    nodata: t('secondary:FILTER_NO_DATA'),
                                    apply: t('secondary:FILTER_APPLY'),
                                    sort: t('secondary:COMMON_SORT')
                                }}
                            />
                        )}
                    </div>
                    <div className={`mobile:grid-span-2 tablet:grid-span-4 ${showFilter ? 'col-span-4' : 'col-span-5'}`}>
                        <ItemsGrid
                            isLoading={isGridLoading}
                            isOwnedByViewer={sweep.isOwnedByViewer}
                            isSearch={controls.isSearch}
                            isSweepSelected={(nft) => sweep.sweepNftIds.includes(nft.id) && sweepAmount > 0}
                            nfts={nftData?.nfts}
                            onClickCard={buy.handleClickNftCard}
                            showFilter={showFilter}
                        />
                    </div>
                </div>
                {/* Also shown on an empty page past page one: a stale cursor or a row that left
                    the result between requests would otherwise leave no way back. */}
                {!query.isLoading && (nftData?.nfts?.length > 0 || currentPage > 1) && (
                    <Pagination
                        hasNextPage={!!nftData?.pagination?.next_cursor}
                        hideEdgeButtons
                        onPageChange={query.goToPage}
                        page={currentPage}
                        pageSize={ITEMS_PAGE_SIZE}
                    />
                )}
            </div>

            {isFlowModal(flowSweepFloor, 'summary') && (
                <SweepSummaryModal
                    balances={balances}
                    onChangePayWithNative={sweepFlow.setSweepPayWithNative}
                    onClose={sweepFlow.closeSweepFloorSummaryModal}
                    onSubmit={sweepFlow.submitSweepSummaryModal}
                    payWithNativeRequested={flowSweepFloor?.payWithNative}
                    selectedNfts={sweepNfts?.selected}
                    sweepCurrency={sweepCurrency}
                    totalPrice={sweepNfts?.totalPrice}
                />
            )}
            {isFlowModal(flowBuy, 'checkout') && (
                <CheckoutModal
                    balances={balances}
                    collectionName={metaData?.name}
                    flowBuy={flowBuy}
                    onClickPrimaryButton={buy.handleClickCheckoutPrimaryButton}
                    onClose={buy.handleCloseCheckout}
                    setFlowBuy={buy.setFlowBuy}
                />
            )}
            <FlowStatusModals
                currentFlow={currentFlow}
                flowBuy={flowBuy}
                flowSweepFloor={flowSweepFloor}
                onCloseBuyError={buy.handleCloseSomethingWentWrongModal}
                onCloseSweepError={sweepFlow.closeErrorModal}
            />
            {isFlowModal(flowBuy, 'checkoutSuccessful') && (
                <CheckoutSuccessModal
                    collectionName={metaData?.name}
                    flowBuy={flowBuy}
                    onClickPrimaryButton={buy.handleClickCheckoutSuccessPrimaryButton}
                    onClose={buy.handleOnCloseCheckoutSuccess}
                />
            )}

            <SweepFloorFooter
                currencyDropdownProps={{
                    currencyList: sweep.sweepCurrencyList,
                    onSelectCurrency: sweep.selectSweepCurrency,
                    selectedCurrency: sweepCurrency
                }}
                isFilterOpen={showFilter}
                maxNFTListing={sweepNfts?.maxSweep}
                onAmountChange={sweep.setSweepAmount}
                onClickBuyFloor={() => sweepFlow.openSweepFloorSummaryModal(sweepNfts?.selected)}
                sweepAmount={sweepAmount}
                totalPrice={sweepNfts?.totalPrice}
                wordings={{
                    sweep: t('secondary:COMMON_SWEEP'),
                    buyFloor: t('secondary:SWEEP_BUY_FLOOR'),
                    buy: t('secondary:COMMON_BUY'),
                    items: t('secondary:COMMON_ITEMS')?.toLowerCase(),
                    item: t('secondary:COMMON_ITEM')?.toLowerCase(),
                    changeCurrency: t('secondary:SWEEP_CHANGE_CURRENCY')
                }}
            />

            {isFlowModal(flowSweepFloor, 'success') && (
                <SweepFloorSuccessModal
                    failTokenIDs={flowSweepFloor?.failedNfts?.map((n) => n.tokenId) || []}
                    nftList={flowSweepFloor?.nfts || []}
                    onClose={sweepFlow.closeSweepFloorSuccessModal}
                    onViewItem={() => router.push(`/profile/${walletAddress}`)}
                    txHash={flowSweepFloor?.txHash || ''}
                    visible
                    wordings={{
                        close: t('secondary:COMMON_CLOSE'),
                        transaction: t('secondary:COMMON_TRANSACTION'),
                        viewMyNft: t('secondary:COMMON_VIEW_MY_NFT'),
                        youReceived: t('secondary:RECEIVED_MODAL_YOU_RECEIVED'),
                        buyNftPartialFail: t('secondary:ERROR_BUY_NFT_PARTIAL_FAIL')
                    }}
                />
            )}
        </>
    )
}

export default React.memo(ItemsTab)
