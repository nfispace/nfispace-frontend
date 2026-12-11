export const hideText = (text: string | undefined, length = 4, frontLength = 6) => {
    if (!text) return ''
    const textLength = text.length
    if (length * 2 >= textLength) {
        return text
    }
    return `${text?.substring(0, length !== 4 ? length : frontLength)}...${text?.substring(textLength - length)}`
}
