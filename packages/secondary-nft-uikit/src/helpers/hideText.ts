export function hideText(text: string | undefined, length = 4) {
    if (!text) return ''
    const textLength = text.length
    if (length * 2 >= textLength) {
        return text
    }
    return `${text?.substring(0, length + 2)}...${text?.substring(textLength - length)}`
}
