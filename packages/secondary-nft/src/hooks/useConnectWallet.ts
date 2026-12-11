import { v4 as uuidv4 } from 'uuid'

import { connectWalletFlowState, updateConnectWalletData } from '@redux/slice/auth/connectWalletFlowSlice'
import { closeModal, openModal, toggleModal as toggleSelect } from '@redux/slice/auth/selectWalletModalSlice'
import { useAppDispatch } from '@redux/store'
import { CONNECT_WALLET_TRANSACTION_ID } from '@constants/session-storage'

const useConnectWallet = () => {
    const dispatch = useAppDispatch()

    const toggleSelectWalletModal = () => {
        dispatch(toggleSelect())
    }

    const closeSelectWalletModal = () => {
        dispatch(closeModal())
    }

    const openSelectWalletModal = () => {
        dispatch(openModal())
    }

    const updateConnectWalletFlow = (newState: connectWalletFlowState) => {
        dispatch(updateConnectWalletData(newState))
    }

    const createNewTransactionID = () => {
        const uuid = uuidv4()
        sessionStorage.setItem(CONNECT_WALLET_TRANSACTION_ID, uuid)
        return uuid
    }

    const getCurrentTransactionID = () => {
        return sessionStorage.getItem(CONNECT_WALLET_TRANSACTION_ID) || ''
    }

    const deleteCurrenctTransactionID = () => {
        sessionStorage.removeItem(CONNECT_WALLET_TRANSACTION_ID)
    }

    const isCurrentTransaction = (transactionID: string) => {
        const currentTransactionID = sessionStorage.getItem(CONNECT_WALLET_TRANSACTION_ID)

        if (transactionID === currentTransactionID) {
            return true
        } else {
            return false
        }
    }

    return {
        toggleSelectWalletModal,
        updateConnectWalletFlow,
        createNewTransactionID,
        isCurrentTransaction,
        getCurrentTransactionID,
        deleteCurrenctTransactionID,
        closeSelectWalletModal,
        openSelectWalletModal
    }
}

export default useConnectWallet
