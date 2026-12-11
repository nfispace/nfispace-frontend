export const isBurnAddress = (address: string) => {
    const lowerCaseAddress = address.toLowerCase()
    if (
        lowerCaseAddress === '0x0000000000000000000000000000000000000000' ||
        lowerCaseAddress === '0x000000000000000000000000000000000000dead'
    ) {
        return true
    }

    return false
}
