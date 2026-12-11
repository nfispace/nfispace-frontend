export function hideText(text: string | undefined, frontLength = 6, backLength = 4) {
    if (!text) return ''
    const textLength = text.length
    if (textLength <= frontLength + backLength) {
        return text
    }
    return `${text?.substring(0, frontLength)}...${text?.substring(textLength - backLength)}`
}
