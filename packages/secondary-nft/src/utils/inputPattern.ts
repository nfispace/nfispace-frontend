interface IPatternResponse {
    pricePattern: RegExp
}
const inputPattern = (): IPatternResponse => {
    const flags = 'gm'
    const pattern = '^[0-9]{0,7}([.][0-9]{0,2})?$'
    const pricePattern = new RegExp(pattern, flags)

    return { pricePattern } as unknown as IPatternResponse
}

export default inputPattern
