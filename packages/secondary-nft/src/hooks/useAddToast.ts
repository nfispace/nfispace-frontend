import { IToastProps } from '@marketplace/secondary-nft-uikit/src/components/atoms/Toast/Toast'

import { addToastItem } from '@redux/slice/toast/notificationSlice'
import { useAppDispatch } from '@redux/store'

type TUseAddToast = {
    context: string
    type: 'success' | 'warning' | 'delete'
    dataTestID?: IToastProps['dataTestID']
}

const useAddToast = () => {
    const dispatch = useAppDispatch()

    const addToast = ({ context, type, dataTestID }: TUseAddToast) => {
        let newItem = {
            id: `${Date.now() + Math.random()}`,
            context: context,
            type: type,
            dataTestID
        }

        dispatch(addToastItem(newItem))
    }

    return addToast
}

export default useAddToast
