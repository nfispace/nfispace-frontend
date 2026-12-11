import Trans from 'next-translate/Trans'
import Link from 'next/link'
import { useRef } from 'react'

import { Logo } from '../../atoms/Icons/Logo'
import InstallBadge from '../../atoms/InstallBadge/InstallBadge'
import MainModal from '../../molecules/MainModal/MainModal'

export interface IConnectWalletModalProps {
    wallets: {
        name: string
        isInstalled: boolean
        onClick: () => void
        icon: JSX.Element
        wording: string
    }[]
    isOpen: boolean
    /* width of modal container */
    wordings: {
        title: string
        conditionLogin: string
        install: string
    }
    onClose: () => void
}

export const ConnectWalletModal = (props: IConnectWalletModalProps) => {
    const { wallets, wordings, onClose, isOpen } = props
    const mainModalRef = useRef<HTMLDivElement>(null)

    const onCloseWithResetScroll = () => {
        if (mainModalRef.current) {
            mainModalRef.current.scroll({
                top: 0,
                behavior: 'auto',
            })
        }
        onClose()
    }

    return (
        <MainModal
            closeIconClassName='!text-colors-text-primary !w-[13px] justify-end'
            containerClassName='!w-[430px] !h-[440px] mobile:w-screen mobile:max-w-[430px] mobile:!h-[416px] py-[20px] px-[32px] !bg-colors-component-buttons-secondary-foreground-hover mobile:!w-[calc(100%-36px)] !rounded-lg !flex !flex-col'
            isShowBorderTitle={false}
            isShowCloseButton={true}
            isTransform={true}
            onClose={onCloseWithResetScroll}
            title={
                <div className='flex w-full flex-row justify-center self-end'>
                    <Logo className='min-h-[66px] min-w-[186px]' />
                </div>
            }
            titleContainerClassName={'h-[80px]'}
            titleCss='typo-h3-semi text-colors-text-primary'
            visible={isOpen}
            wrapperClassName='flex items-center justify-center'
        >
            <div
                className={`mt-10 flex h-fit max-h-[200px] w-full min-w-[344px] flex-col gap-spacing-xl overflow-y-auto ${
                    wallets?.length > 3 && 'pr-[11px]'
                } mobile:min-w-[0px]`}
                ref={mainModalRef}
            >
                {wallets.map((wallet, i) => {
                    return (
                        <button
                            className='flex h-[56px] w-full items-center justify-between rounded-[999px] border border-colors-border-primary p-4 hover:bg-colors-background-tertiary mobile:h-[48px] mobile:p-[12px]'
                            key={`${wallet?.name}-${i}`}
                            onClick={wallet?.onClick}
                        >
                            <div className='flex h-6 w-max flex-row items-center gap-2'>
                                {wallet?.icon}
                                <div className='typo-body2-semi text-colors-text-primary mobile:typo-body3-semi'>
                                    {wallet?.wording}
                                </div>
                            </div>
                            {wallet?.isInstalled && <InstallBadge wordings={{ install: wordings.install }} />}
                        </button>
                    )
                })}
            </div>
            <div className='typo-body3-reg mt-10 text-center text-colors-text-primary'>
                <Trans
                    components={{
                        terms: (
                            <Link
                                className='typo-body3-reg text-center text-colors-text-brand'
                                href={'/terms'}
                                rel='noreferrer'
                                target='_blank'
                            />
                        ),
                        privacy: (
                            <Link
                                className='typo-body3-reg text-center text-colors-text-brand'
                                href={'/privacy-notice'}
                                rel='noreferrer'
                                target='_blank'
                            />
                        ),
                    }}
                    i18nKey={wordings.conditionLogin}
                />
            </div>
        </MainModal>
    )
}

export default ConnectWalletModal
