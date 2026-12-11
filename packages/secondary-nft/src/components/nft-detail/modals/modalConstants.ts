export const MODAL_TITLE_CSS = 'typo-body1-semi text-colors-text-primary'

export const DURATION_OPTIONS = [
    { key: '1D', name: '1 Day' },
    { key: '3D', name: '3 Days' },
    { key: '7D', name: '7 Days' },
    { key: '14D', name: '14 Days' },
    { key: '30D', name: '30 Days' }
]

export const DEFAULT_LISTING_DURATION = DURATION_OPTIONS[1]

export const DURATION_DEFINITIONS: Record<string, { value: number; type: 'day' }> = {
    '1D': { value: 1, type: 'day' },
    '3D': { value: 3, type: 'day' },
    '7D': { value: 7, type: 'day' },
    '14D': { value: 14, type: 'day' },
    '30D': { value: 30, type: 'day' }
}
