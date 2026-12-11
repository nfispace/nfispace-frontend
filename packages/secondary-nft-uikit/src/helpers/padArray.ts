export const padArray = (arr: string[], targetLength: number) => {
    if (!arr?.length || arr?.length < 1) {
        return []
    }

    if (arr.length === targetLength) {
        return arr // No padding needed
    }

    if (arr.length > targetLength) {
        return arr.slice(0, targetLength)
    }

    const result = []
    let i = 0
    while (result.length < targetLength) {
        result.push(arr[i % arr.length])
        i++
    }

    return result
}
