import type { Meta, StoryFn } from '@storybook/react'

import type { ITosAndPrivacyNoticeModalProps } from './TosAndPrivacyNoticeModal'
import TosAndPrivacyNoticeModal from './TosAndPrivacyNoticeModal'

export default {
    title: 'organisms/ConsentModal/TosAndPrivacyNoticeModal',
    component: TosAndPrivacyNoticeModal,
} as Meta

const Template: StoryFn<ITosAndPrivacyNoticeModalProps> = (args) => <TosAndPrivacyNoticeModal {...args} />
const Templates: StoryFn<ITosAndPrivacyNoticeModalProps> = (args) => {
    const firstArgs = { ...args, ...{ wordings: { ...args.wordings, ...{ title: 'Privacy Notice' } } } }
    const SecondArgs = { ...args, ...{ wordings: { ...args.wordings, ...{ title: 'Term Of Service' } } } }
    return (
        <>
            <TosAndPrivacyNoticeModal {...firstArgs} />
            <TosAndPrivacyNoticeModal {...SecondArgs} />
        </>
    )
}
const detailData = `<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Placeholder terms of service.</p>`

export const DefaultTosAndPrivacyNoticeModal = Template.bind({})
DefaultTosAndPrivacyNoticeModal.storyName = 'Default'
DefaultTosAndPrivacyNoticeModal.args = {
    wordings: {
        title: 'Terms of Service',
        latestDateEdit: 'Last Updated',
        submitButton: 'I Accept',
        checkboxText: 'I confirm that the above information is accurate & follows the submission conditions',
    },
    detail: detailData,
    latestDateEdit: '16 June 2023',
    onClickSubmit: () => {
        alert('click button')
    },
    visible: true,
}

export const MultipleTosAndPrivacyNoticeModal = Templates.bind({})
MultipleTosAndPrivacyNoticeModal.storyName = 'Multiple Modal'
MultipleTosAndPrivacyNoticeModal.args = {
    wordings: {
        title: '',
        latestDateEdit: 'Last Updated',
        submitButton: 'I Accept',
        checkboxText: 'I confirm that the above information is accurate & follows the submission conditions',
    },
    detail: detailData,
    latestDateEdit: '16 June 2023',
    onClickSubmit: () => {
        alert('click button')
    },
    visible: true,
}
