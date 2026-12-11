export interface IButtonGroupProps {
    disabled?: boolean
    tabs: { name: string; key: string }[]
    activeTab: string
    type?: 'BUTTON' | 'TAB' | 'DEFAULT'
    onChange: (e: { name: string; key: string }) => void
    /** set width to tabs */
    tabsWidthClassName?: string
}
const ButtonGroup = (props: IButtonGroupProps) => {
    const { activeTab, tabs, disabled, type = 'DEFAULT', onChange, tabsWidthClassName } = props

    const handleChangeTab = (e: { name: string; key: string }) => {
        onChange(e)
    }

    return (
        <div
            className={`${
                type === 'DEFAULT'
                    ? 'flex w-max gap-spacing-xs rounded-radius-lg border border-colors-component-buttons-secondary-border bg-colors-component-buttons-primary-foreground p-[3px]'
                    : type === 'TAB'
                    ? `z-10 flex w-full flex-1 flex-nowrap items-start justify-start gap-4 border-b border-b-colors-border-primary`
                    : 'flex items-center justify-start gap-2'
            } flex-wrap`}
        >
            {type === 'DEFAULT' &&
                tabs.map((tab) => {
                    return (
                        <button
                            className={`${
                                tabsWidthClassName ? tabsWidthClassName : `w-fit min-w-[80px]`
                            } typo-body3-med flex h-9  items-center justify-center rounded-radius-sm px-spacing-lg py-spacing-md hover:bg-colors-foreground-white hover:shadow-shadow-sm focus:bg-colors-foreground-white
                        ${
                            activeTab === tab.key
                                ? `bg-colors-foreground-white text-colors-text-primary shadow-[0_0_0_4px_#98A2B324,0_1px_2px_0_#1018280F,0_1px_3px_0_#1018281A] focus:shadow-[0_0_0_4px_#98A2B324,0_1px_2px_0_#1018280F,0_1px_3px_0_#1018281A]`
                                : `text-colors-text-secondary`
                        }`}
                            disabled={disabled}
                            key={tab.key}
                            onClick={() => handleChangeTab(tab)}
                            value={tab.key}
                        >
                            {tab.name}
                        </button>
                    )
                })}

            {type === 'TAB' &&
                tabs.map((tab) => {
                    return (
                        <button
                            className={`typo-body3-semi relative flex h-8 ${
                                tabsWidthClassName ? tabsWidthClassName : `w-[150px]`
                            } items-start justify-center mobile:w-full ${
                                activeTab === tab.key ? `text-colors-text-primary` : `text-colors-text-secondary`
                            }`}
                            disabled={disabled}
                            key={tab.key}
                            onClick={() => handleChangeTab(tab)}
                            value={tab.key}
                        >
                            {tab.name}
                            {activeTab === tab.key && <div className='gradient-02 absolute -bottom-[1px] h-[2px] w-full'></div>}
                        </button>
                    )
                })}
            {type === 'BUTTON' &&
                tabs.map((tab, i) => {
                    return (
                        <button
                            className={`${
                                activeTab === tab.key
                                    ? 'bg-colors-component-buttons-primary-background text-colors-text-on-brand'
                                    : `bg-colors-background-secondary text-colors-text-primary`
                            }  typo-body3-med h-8 min-w-16 rounded-full px-2 py-1 ${
                                disabled ? 'cursor-default opacity-50' : 'cursor-pointer'
                            }`}
                            disabled={disabled}
                            key={`btn_sec_${i}`}
                            onClick={
                                disabled
                                    ? () => {}
                                    : () => {
                                          handleChangeTab(tab)
                                      }
                            }
                            value={tab.key}
                        >
                            {tab.name}
                        </button>
                    )
                })}
        </div>
    )
}

export default ButtonGroup
