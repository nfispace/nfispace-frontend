import { TProfileNftActions } from '@hooks/profile/useProfileNftActions'

import CancelListingModal from './CancelListingModal'
import CheckoutModal from './CheckoutModal'
import FlowStatusModals from './FlowStatusModals'
import ListingFlowModals from './ListingFlowModals'
import TransferFlowModals from './TransferFlowModals'

interface IProfileNftFlowModalsProps {
    actions: TProfileNftActions
    /** Called when a flow's success modal is closed, to refetch the grid */
    onDone: () => void
}

const ProfileNftFlowModals = ({ actions, onDone }: IProfileNftFlowModalsProps) => (
    <>
        <TransferFlowModals actions={actions} onDone={onDone} />
        <ListingFlowModals actions={actions} onDone={onDone} />
        <CancelListingModal actions={actions} onDone={onDone} />
        <CheckoutModal actions={actions} onDone={onDone} />
        <FlowStatusModals actions={actions} />
    </>
)

export default ProfileNftFlowModals
