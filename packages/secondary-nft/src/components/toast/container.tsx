import dynamic from 'next/dynamic'
import { useMemo } from 'react'
import { useSelector } from 'react-redux'

import { appSelectorToast, removeToastItem } from '@redux/slice/toast/notificationSlice'
import { useAppDispatch } from '@redux/store'
const Toast = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Toast/Toast'), { ssr: false })

const ToastContainer = () => {
    const dispatch = useAppDispatch()

    const toastNotificationItems = useSelector(appSelectorToast)

    const toasts = useMemo(() => {
        return toastNotificationItems?.map((v) => (
            <Toast
                context={`${v?.context}`}
                dataTestID={v?.dataTestID}
                isOpen={true}
                key={`toast-${v?.type}-${v.id}`}
                onClose={() => {
                    dispatch(removeToastItem(v?.id))
                }}
                type={v?.type}
            />
        ))
    }, [toastNotificationItems])

    // Note : Example for use toast
    // const addToastItem = (currentItems: IToastNotificationState[]) => {
    //     const prepareItem = [
    //         {
    //             context: 'success toast',
    //             type: 'success',
    //         },
    //         {
    //             context: 'warning toast',
    //             type: 'warning',
    //         },
    //         {
    //             context: 'delete toast',
    //             type: 'delete',
    //         },
    //     ] as IToastNotificationState[]

    //     let createNewItem = prepareItem[Math.floor(Math.random() * prepareItem.length)] as unknown as IToastNotificationState
    //     // Note : if convert flex, not convert items
    //     let newArray = currentItems?.concat([createNewItem])
    //     dispatch(setToastNotificationItems(newArray))
    // }

    return (
        <div className='no-scrollbar pointer-events-none fixed top-0 z-[50] mt-12 flex h-full  max-h-full w-full flex-col-reverse items-end justify-end gap-[16px] overflow-y-auto p-12'>
            {toasts}

            {/* Note : Example for use toast */}
            {/* <button
                className='pointer-events-auto fixed bottom-0 left-10 mb-2 me-2 rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:outline-none focus:ring-4 focus:ring-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-colors-text-white dark:focus:ring-gray-700'
                onClick={() => {
                    addToastItem(items)
                }}
                type='button'
            >
                showToast
            </button> */}
        </div>
    )
}

export default ToastContainer
